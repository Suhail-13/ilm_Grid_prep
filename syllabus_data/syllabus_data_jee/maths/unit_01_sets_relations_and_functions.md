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

# Unit 1: Sets, Relations and Functions (Sequence 01 of 14 — Official Unit 01)

## Complete List of JEE Main Topics in Unit 1

- Sets and their representation
- Union, intersection and complement of sets and their algebraic properties
- Power set
- Relations, type of relations, equivalence relations
- Functions; one-one, into and onto functions
- The composition of functions

*(Note: For a smooth transition from Class 10 Mathematics with zero prior Class 11/12 background, these official syllabus items are organized into 5 clear, progressive topics: Topic 1.1 through Topic 1.5.)*

---

## Topic 1.1: Sets and Their Representation; Types of Sets; Subsets and Power Set

### Full Detailed Explanation

#### Everyday Intuition
Imagine packing your school bag before going to class. You have a clearly defined collection of items: a Physics book, a Maths notebook, a pen, and a water bottle. Notice two things about this collection. First, anyone looking inside your bag agrees on whether a particular item belongs to it or not (there is no confusion or personal opinion). Second, even if you put two identical pencils in there, as a "type of item" you only need to list it clearly—and the order in which items sit inside the bag does not change what is inside.

In Mathematics, a **set** works exactly like that well-defined bag! For example:
- "The collection of all vowels in the English alphabet" is a **set**, because everyone agrees the exact items are $\{a, e, i, o, u\}$.
- "The collection of all good cricket players in India" is **NOT a set**, because "good" is an opinion—different people would pick different players!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Universal Set, Subset Relationship and Power Set Branching" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u1t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u1t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Subsets Inside a Universal Set &amp; Counting Power Set P(A)</text>
  <rect x="28" y="48" width="270" height="150" rx="8" fill="#64748B" fill-opacity="0.08" stroke="#64748B" stroke-width="1.5"/>
  <text x="40" y="66" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">Universal Set U = {1, 2, 3, 4, 5}</text>
  <ellipse cx="163" cy="128" rx="95" ry="52" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.8"/>
  <text x="163" y="96" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Set B = {1, 2, 3}</text>
  <ellipse cx="163" cy="138" rx="54" ry="26" fill="#0F9D58" fill-opacity="0.20" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="163" y="142" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">A = {1, 2}</text>
  <text x="233" y="138" font-family="system-ui,sans-serif" font-size="11" fill="currentColor">3</text>
  <text x="48" y="182" font-family="system-ui,sans-serif" font-size="11" fill="#64748B">4, 5 (outside B, inside U)</text>
  <text x="163" y="214" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">A ⊆ B ⊆ U (Every element of A is in B)</text>

  <text x="470" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Why |P(A)| = 2ⁿ for A = {1, 2}</text>
  <rect x="336" y="76" width="84" height="32" rx="6" fill="#B8860B" fill-opacity="0.15" stroke="#B8860B" stroke-width="1.4"/>
  <text x="378" y="96" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Pick 1?</text>
  <line x1="420" y1="86" x2="462" y2="74" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u1t1)"/>
  <line x1="420" y1="98" x2="462" y2="118" stroke="#B8860B" stroke-width="1.5" marker-end="url(#ag-u1t1)"/>
  <text x="441" y="73" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#2563EB">Yes</text>
  <text x="441" y="122" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#B8860B">No</text>
  <text x="488" y="78" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" fill="currentColor">Pick 2?</text>
  <text x="488" y="124" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" fill="currentColor">Pick 2?</text>
  <line x1="518" y1="73" x2="554" y2="66" stroke="#2563EB" stroke-width="1.2"/>
  <line x1="518" y1="79" x2="554" y2="88" stroke="#B8860B" stroke-width="1.2"/>
  <line x1="518" y1="119" x2="554" y2="112" stroke="#2563EB" stroke-width="1.2"/>
  <line x1="518" y1="125" x2="554" y2="134" stroke="#B8860B" stroke-width="1.2"/>
  <text x="560" y="70" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">{1, 2}</text>
  <text x="560" y="92" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">{1}</text>
  <text x="560" y="116" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">{2}</text>
  <text x="560" y="138" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">∅</text>
  <rect x="342" y="156" width="268" height="40" rx="6" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.2"/>
  <text x="476" y="173" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="currentColor">Each element has 2 independent choices (IN or OUT)</text>
  <text x="476" y="188" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Total subsets = 2 × 2 × … × 2 = 2ⁿ</text>
</svg>

1. **Definition & Membership:**
   - A **set** is a well-defined collection of distinct objects, called **elements** or **members**.
   - Sets are normally named with capital letters ($A, B, C, \dots$) and elements with lowercase letters ($a, b, c, \dots$).
   - If $x$ is inside set $A$, we write $x \in A$ (read: "$x$ belongs to $A$"). If not, we write $x \notin A$ (read: "$x$ does not belong to $A$").
   - In a set, **order does not matter** ($\{1, 2, 3\} = \{3, 1, 2\}$) and **repetition is ignored** ($\{1, 1, 2, 2, 3\} = \{1, 2, 3\}$).

2. **Standard Number Sets (Building Directly from Class 10):**
   - $\mathbb{N} = \{1, 2, 3, 4, \dots\}$ (Natural numbers — counting numbers).
   - $\mathbb{W} = \{0, 1, 2, 3, \dots\}$ (Whole numbers).
   - $\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$ (Integers — from German *Zahlen*).
   - $\mathbb{Q} = \left\{\frac{p}{q} : p, q \in \mathbb{Z},\ q \neq 0\right\}$ (Rational numbers).
   - $\mathbb{R}$ = All real numbers (both rational and irrational numbers, covering the entire number line).
   - $\mathbb{Z}^+$ or $\mathbb{R}^+$ denote strictly positive integers or positive real numbers.

3. **Two Ways to Represent a Set:**
   - **Roster Form (Tabular Form):** Simply list every element inside curly braces, separated by commas. Example: even natural numbers less than 10 are $\{2, 4, 6, 8\}$.
   - **Set-Builder Form (Rule Form):** Write a rule that describes the exact property shared by every element in the set. Example: $\{x \in \mathbb{N} : x \text{ is even and } x < 10\}$. The colon "$:$" (or vertical bar "$|$") is read as "such that".

4. **Types of Sets:**
   - **Empty Set (Null Set / Void Set):** Contains zero elements, written $\emptyset$ or $\phi$ or $\{\}$. Example: $\{x \in \mathbb{N} : 1 < x < 2\} = \emptyset$. Note: $\{\emptyset\}$ is **NOT** empty—it has 1 element (namely the empty set itself)!
   - **Singleton Set:** Contains exactly 1 element. Example: $\{5\}$ or $\{x \in \mathbb{N} : x^2 = 9\} = \{3\}$.
   - **Finite and Infinite Sets:** A set whose elements can be counted to a finish is **finite** (e.g., $\{1, 2, \dots, 100\}$). Its element count is its **cardinal number**, written $n(A)$ or $|A|$. Otherwise, it is **infinite** (e.g., $\mathbb{N}, \mathbb{R}$).
   - **Equal vs Equivalent Sets:** Two sets $A$ and $B$ are **equal** ($A = B$) if they contain the exact same elements. Two finite sets are **equivalent** ($A \leftrightarrow B$) if they simply have the same count: $n(A) = n(B)$. Every pair of equal finite sets is equivalent, but $\{1, 2\}$ and $\{a, b\}$ are equivalent without being equal.
   - **Universal Set ($U$):** The largest reference set under discussion from which all smaller sets are drawn.

5. **Subsets and Intervals on the Real Line:**
   - Set $A$ is a **subset** of set $B$ (written $A \subseteq B$) if every element of $A$ is also inside $B$.
   - Set $A$ is a **proper subset** of $B$ (written $A \subset B$) if $A \subseteq B$ and $A \neq B$ (meaning $B$ has at least one extra element not in $A$).
   - **Two universal facts:** $\emptyset \subseteq A$ for every set $A$, and $A \subseteq A$ for every set $A$.
   - **Real Intervals (subsets of $\mathbb{R}$ you will use throughout JEE!):**
     - Open interval $(a, b) = \{x \in \mathbb{R} : a < x < b\}$ (endpoints NOT included).
     - Closed interval $[a, b] = \{x \in \mathbb{R} : a \le x \le b\}$ (both endpoints included).
     - Semi-open intervals $[a, b) = \{x \in \mathbb{R} : a \le x < b\}$ and $(a, b] = \{x \in \mathbb{R} : a < x \le b\}$.
     - Remember: $\infty$ and $-\infty$ ALWAYS take round brackets "$($" or "$)$" because infinity is not a real number!

6. **Power Set $P(A)$:**
   - The **power set** of $A$, written $P(A)$, is the **set of all possible subsets** of $A$.
   - Example: If $A = \{1, 2\}$, then $P(A) = \{\emptyset, \{1\}, \{2\}, \{1, 2\}\}$. Notice every member of $P(A)$ is itself a set!
   - **Why does $P(A)$ have $2^n$ elements when $n(A) = n$?** Because to build any subset of $A$, you look at each of the $n$ elements one by one and make a simple **Yes/No** choice (include it or leave it out). By basic multiplication: $2 \times 2 \times \dots \times 2$ ($n$ times) $= 2^n$.
   - Also, the number of subsets of size $r$ chosen from $n$ elements is $\binom{n}{r} = {}^nC_r = \frac{n!}{r!(n-r)!}$ (you will master this in Unit 04, and for now just think of it as "ways to pick $r$ items from $n$ items"). Notice ${}^nC_0 + {}^nC_1 + \dots + {}^nC_n = 2^n$.

#### Formulas, Symbols & Conditions
- Total number of subsets of a finite set $A$ with $n(A) = n$:
$$n(P(A)) = 2^n$$
- $n(A)$: Cardinal number (number of distinct elements) of finite set $A$; $n$ is a whole number ($n \ge 0$).
- $P(A)$: Power set of $A$ (the set containing every subset of $A$, including $\emptyset$ and $A$).
- Number of **non-empty** subsets of $A$:
$$2^n - 1$$
- Number of **proper** subsets of $A$ (excluding $A$ itself):
$$2^n - 1$$
- Number of **non-empty proper** subsets of $A$ (for $n \ge 1$):
$$2^n - 2$$
- Nested power set count:
$$n(P(P(A))) = 2^{2^n}$$
- Notice for $A = \emptyset$ ($n = 0$): $n(P(\emptyset)) = 2^0 = 1$, $n(P(P(\emptyset))) = 2^1 = 2$, $n(P(P(P(\emptyset)))) = 2^2 = 4$.
- Number of subsets of $A$ having exactly $r$ elements ($0 \le r \le n$):
$${}^nC_r = \frac{n!}{r!(n-r)!}$$

#### Common Mistakes & Traps
- **Trap 1 (Element vs Subset confusion):** If $A = \{1, \{2, 3\}, 4\}$, the element inside $A$ is $\{2, 3\}$, NOT $2$! So $\{2, 3\} \in A$ is **TRUE**, $2 \in A$ is **FALSE**, $\{2, 3\} \subseteq A$ is **FALSE**, and $\{\{2, 3\}\} \subseteq A$ is **TRUE**!
- **Trap 2 (Zero vs Empty Set):** Writing $\emptyset = \{0\}$ or $\emptyset = \{\emptyset\}$ is completely wrong. $\{0\}$ has 1 element (the number zero), and $\{\emptyset\}$ has 1 element (the empty set). Only $\{\}$ equals $\emptyset$.
- **Trap 3 (Bracket error in intervals):** Mixing up $[2, 5)$ and $(2, 5]$, or writing $[-\infty, 3]$. Always put round parentheses around $\pm \infty$.
- **Trap 4 (Counting repeats):** For $A = \{1, 2, 2, 3, 3, 3\}$, $n(A)$ is **3**, NOT 6! Always remove duplicates before using $2^n$.
- **Trap 5 (Forgetting "non-empty" or "at least 2"):** Read subset-counting questions slowly—subtract $1$ for the empty set, subtract $n$ for singleton sets, and subtract $1$ for the full set when "proper" is asked.

#### JEE Main Speed Shortcuts
- **Complement counting for "at least one":** Instead of adding many cases (e.g., "product of elements is even"), compute **(Total valid subsets) $-$ (Subsets with zero desired elements, i.e., all odd)**. This saves 2 minutes!
- **Modulus inequality unpack:** Remember $|x| \le a \iff -a \le x \le a$ and $|x| < a \iff -a < x < a$ (for $a > 0$). Split double inequalities into two Class 10 quadratic inequalities and take the overlap.
- **Quick check for $n(P(P(\emptyset)))$:** Replace $P$ by "$2^{(\cdot)}$" starting from $0$: $P^0 = 0 \to P^1 = 2^0 = 1 \to P^2 = 2^1 = 2 \to P^3 = 2^2 = 4 \to P^4 = 2^4 = 16$.

---

### Solved Examples (Topic 1.1)

#### Example 1 (Basic Foundation)
**Question:** Write the set $A = \{x \in \mathbb{Z} : x^2 \le 9\}$ in roster form and find $n(A)$ and the number of non-empty proper subsets of $A$.
**Solution:**
- Step 1: We need all integers $x$ whose square is less than or equal to $9$.
- Step 2: Test integers: $(-3)^2 = 9$, $(-2)^2 = 4$, $(-1)^2 = 1$, $0^2 = 0$, $1^2 = 1$, $2^2 = 4$, $3^2 = 9$. For $|x| \ge 4$, $x^2 \ge 16 > 9$.
- Step 3: Roster form is $A = \{-3, -2, -1, 0, 1, 2, 3\}$.
- Step 4: Count distinct elements: $n(A) = 7$.
- Step 5: Number of non-empty proper subsets $= 2^7 - 2 = 128 - 2 = 126$.

#### Example 2 (Basic Foundation)
**Question:** Let $A = \{1, \{2\}, \{3, 4\}, 5\}$. Decide which of the following statements are true: (i) $2 \in A$, (ii) $\{2\} \in A$, (iii) $\{2\} \subseteq A$, (iv) $\{\{2\}\} \subseteq A$.
**Solution:**
- Step 1: List the exact 4 elements of $A$: they are $1$, $\{2\}$, $\{3, 4\}$, and $5$.
- Step 2: (i) $2$ is not one of those 4 elements $\implies$ **False**.
- Step 3: (ii) $\{2\}$ literally appears as the second element of $A$ $\implies$ **True**.
- Step 4: (iii) For $\{2\} \subseteq A$ to be true, every element inside $\{2\}$ (which is $2$) must be an element of $A$. Since $2 \notin A$ $\implies$ **False**.
- Step 5: (iv) The only element inside $\{\{2\}\}$ is $\{2\}$, and $\{2\} \in A$ $\implies$ **True**.

#### Example 3 (Application)
**Question:** Find the number of elements in $P(P(P(\emptyset)))$.
**Solution:**
- Step 1: $\emptyset$ has $0$ elements: $n(\emptyset) = 0$.
- Step 2: $P(\emptyset) = \{\emptyset\}$, which has $2^0 = 1$ element.
- Step 3: $P(P(\emptyset)) = \{\emptyset, \{\emptyset\}\}$, which has $2^1 = 2$ elements.
- Step 4: $P(P(P(\emptyset)))$ has $2^2 = 4$ elements.
- Final Answer: $4$.

#### Example 4 (Application)
**Question:** How many subsets of $S = \{1, 2, 3, 4, 5, 6\}$ contain the element $1$ and do NOT contain the element $6$?
**Solution:**
- Step 1: The fate of element $1$ is already fixed (**must be IN** — only 1 choice).
- Step 2: The fate of element $6$ is already fixed (**must be OUT** — only 1 choice).
- Step 3: The remaining 4 elements are $\{2, 3, 4, 5\}$. Each has 2 independent choices (IN or OUT).
- Step 4: Total required subsets $= 2^4 = 16$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $A = \{x \in \mathbb{Z} : |x^2 - 7x + 10| \le 2\}$. Find the number of subsets of $A$ having at least 2 elements.
**Solution:**
- Step 1: Unpack $|x^2 - 7x + 10| \le 2$ as $-2 \le x^2 - 7x + 10 \le 2$.
- Step 2: Right inequality: $x^2 - 7x + 10 \le 2 \implies x^2 - 7x + 8 \le 0$. Roots are $\frac{7 \pm \sqrt{49 - 32}}{2} = \frac{7 \pm \sqrt{17}}{2} \approx 1.44$ and $5.56$. So integers here are $\{2, 3, 4, 5\}$.
- Step 3: Left inequality: $x^2 - 7x + 10 \ge -2 \implies x^2 - 7x + 12 \ge 0 \implies (x - 3)(x - 4) \ge 0$. This holds for $x \le 3$ or $x \ge 4$, which is true for ALL integers!
- Step 4: Common integers give $A = \{2, 3, 4, 5\}$, so $n(A) = 4$.
- Step 5: Subsets with at least 2 elements $= \text{Total} - (\text{size } 0) - (\text{size } 1) = 2^4 - 1 - 4 = 16 - 5 = 11$.

---

### Try These (Topic 1.1)

1. **[Conceptual]** Which of the following collections is a well-defined set?
a) The collection of the three hardest chapters in JEE Mathematics
b) The collection of all prime numbers less than $20$
c) The collection of all talented singers in your city
d) The collection of all tall students in a school

2. **[Conceptual]** Write the set $A = \{x \in \mathbb{N} : x^2 - 5x + 6 = 0\}$ in roster form.
a) $\{2, 3\}$
b) $\{-2, -3\}$
c) $\{1, 6\}$
d) $\emptyset$

3. **[Conceptual]** Which of the following is an empty set?
a) $\{0\}$
b) $\{\emptyset\}$
c) $\{x \in \mathbb{R} : x^2 + 4 = 0\}$
d) $\{x \in \mathbb{Z} : x^2 = 1\}$

4. **[Conceptual]** If $A = \{1, 2, \{3, 4\}, 5\}$, which statement is **TRUE**?
a) $3 \in A$
b) $\{3, 4\} \subseteq A$
c) $\{\{3, 4\}\} \subseteq A$
d) $\{1, 3\} \subseteq A$

5. **[Conceptual]** How many distinct elements are in the set $B$ of all letters of the word `MATHEMATICS`?
a) $11$
b) $9$
c) $8$
d) $7$

6. **[Conceptual]** If a finite set $A$ has $n(A) = 5$, then the number of proper subsets of $A$ is:
a) $32$
b) $31$
c) $30$
d) $25$

7. **[Conceptual]** Two finite sets have $m$ and $n$ elements respectively. If the total number of subsets of the first set is $112$ more than the total number of subsets of the second set, then the values of $m$ and $n$ are:
a) $m = 7, n = 4$
b) $m = 8, n = 5$
c) $m = 7, n = 3$
d) $m = 6, n = 4$

8. **[Conceptual]** Which set-builder description equals the interval $(-3, 7]$?
a) $\{x \in \mathbb{R} : -3 \le x < 7\}$
b) $\{x \in \mathbb{R} : -3 < x \le 7\}$
c) $\{x \in \mathbb{Z} : -3 < x \le 7\}$
d) $\{x \in \mathbb{R} : -3 < x < 7\}$

9. **[Conceptual]** Let $A = \{1, 2, 3, 4, 5, 6, 7\}$. How many subsets of $A$ contain $2$ and $4$, and do NOT contain $6$?
a) $8$
b) $16$
c) $32$
d) $64$

10. **[Conceptual]** If $A = \emptyset$, then the number of elements in $P(P(P(P(A))))$ is:
a) $4$
b) $8$
c) $16$
d) $32$

11. **[JEE Main 2023 Apr — 08 Apr Shift 1]** Let the number of elements in sets $A$ and $B$ be five and two respectively. Then the number of subsets of $A \times B$ each having at least $3$ and at most $6$ elements is:
a) $752$
b) $782$
c) $792$
d) $772$

12. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Let $S$ be the set of the first $11$ natural numbers. Then the number of elements in $A = \{B \subseteq S : n(B) \ge 2 \text{ and the product of all elements of } B \text{ is even}\}$ is:
a) $1979$
b) $1980$
c) $2036$
d) $1972$

13. **[JEE Main 2024 Apr — 05 Apr Shift 2]** Let the set $S = \{2, 4, 8, 16, \dots, 512\}$ be partitioned into $3$ labeled sets $A, B, C$ with equal number of elements such that $A \cup B \cup C = S$ and $A \cap B = B \cap C = A \cap C = \emptyset$. The maximum number of such possible partitions of $S$ is equal to:
a) $1680$
b) $1640$
c) $1520$
d) $1710$

14. **[JEE Main 2023 Apr — 10 Apr Shift 1]** The number of elements in the set $\{n \in \mathbb{Z} : |n^2 - 10n + 19| < 6\}$ is:
a) $5$
b) $6$
c) $7$
d) $8$

15. **[JEE Main 2023 Apr — 15 Apr Shift 1]** The number of elements in the set $\{n \in \mathbb{N} : 10 \le n \le 100 \text{ and } 3^n - 3 \text{ is a multiple of } 7\}$ is:
a) $14$
b) $15$
c) $16$
d) $13$

### Answer Key (Topic 1.1)

1. b
2. a
3. c
4. c
5. c
6. b
7. a
8. b
9. b
10. c
11. c
12. a
13. a
14. b
15. b

### Step-by-Step Solutions (Topic 1.1)

1. **b:** Prime numbers less than $20$ are objectively $\{2, 3, 5, 7, 11, 13, 17, 19\}$. "Hardest", "talented", and "tall" are subjective opinions, so they do not form sets.
2. **a:** Factor $x^2 - 5x + 6 = 0 \implies (x - 2)(x - 3) = 0 \implies x = 2, 3$. Both belong to $\mathbb{N}$, so $A = \{2, 3\}$.
3. **c:** For any real number $x$, $x^2 \ge 0$, so $x^2 + 4 \ge 4 > 0$. It can never equal $0$, hence the set is $\emptyset$. Both $\{0\}$ and $\{\emptyset\}$ have $1$ element, and $\{x \in \mathbb{Z} : x^2 = 1\} = \{-1, 1\}$.
4. **c:** The elements of $A$ are $1, 2, \{3, 4\}, 5$. Since $\{3, 4\} \in A$, wrapping it in braces gives a subset: $\{\{3, 4\}\} \subseteq A$.
5. **c:** Distinct letters in `MATHEMATICS` are `M, A, T, H, E, I, C, S`. Counting them gives $8$ distinct elements (`M`, `A`, and `T` repeat and are counted only once).
6. **b:** Total subsets $= 2^5 = 32$. Proper subsets exclude $A$ itself, so $32 - 1 = 31$.
7. **a:** $2^m - 2^n = 112$. Factor out $2^n$: $2^n(2^{m-n} - 1) = 112 = 16 \times 7 = 2^4 \times (2^3 - 1)$. Comparing the even and odd factors gives $n = 4$ and $m - n = 3 \implies m = 7$.
8. **b:** Round bracket "$($" excludes $-3$ ($-3 < x$) and square bracket "$]$" includes $7$ ($x \le 7$), over all real numbers $x \in \mathbb{R}$.
9. **b:** Elements $2$ and $4$ are fixed IN; element $6$ is fixed OUT. The remaining $7 - 3 = 4$ elements ($\{1, 3, 5, 7\}$) each have $2$ choices, giving $2^4 = 16$ subsets.
10. **c:** $n(\emptyset) = 0 \implies n(P(\emptyset)) = 2^0 = 1 \implies n(P^2(\emptyset)) = 2^1 = 2 \implies n(P^3(\emptyset)) = 2^2 = 4 \implies n(P^4(\emptyset)) = 2^4 = 16$.
11. **c:** $A \times B$ has $n(A) \times n(B) = 5 \times 2 = 10$ ordered pairs (elements). Subsets of sizes $3, 4, 5, 6$ total ${}^{10}C_3 + {}^{10}C_4 + {}^{10}C_5 + {}^{10}C_6 = 120 + 210 + 252 + 210 = 792$.
12. **a:** $S = \{1, 2, \dots, 11\}$ has $11$ elements. Total subsets with $n(B) \ge 2$ equal $2^{11} - 1 - 11 = 2048 - 12 = 2036$. The product of elements is **odd** only if every element is chosen from the $6$ odd numbers $\{1, 3, 5, 7, 9, 11\}$. Odd-product subsets with $n(B) \ge 2$ equal $2^6 - 1 - 6 = 64 - 7 = 57$. Thus even-product subsets $= 2036 - 57 = 1979$.
13. **a:** $S = \{2^1, 2^2, \dots, 2^9\}$ has $9$ distinct elements. Choose $3$ elements for set $A$ in ${}^9C_3 = 84$ ways, then $3$ from the remaining $6$ for set $B$ in ${}^6C_3 = 20$ ways, and the remaining $3$ go to set $C$ in $1$ way. Total $= 84 \times 20 \times 1 = \frac{9!}{3!3!3!} = 1680$.
14. **b:** $-6 < n^2 - 10n + 19 < 6$. Left side: $n^2 - 10n + 25 > 0 \implies (n - 5)^2 > 0 \implies n \neq 5$. Right side: $n^2 - 10n + 13 < 0 \implies (n - 5)^2 < 12 \implies -\sqrt{12} < n - 5 < \sqrt{12}$. Since $\sqrt{12} \approx 3.46$, integers satisfy $1.54 < n < 8.46$, i.e., $n \in \{2, 3, 4, 5, 6, 7, 8\}$. Removing $n = 5$ leaves $\{2, 3, 4, 6, 7, 8\}$, which has $6$ elements.
15. **b:** Check powers of $3$ modulo $7$ (remainders on dividing by $7$): $3^1 \equiv 3$, $3^2 \equiv 2$, $3^3 \equiv 6$, $3^4 \equiv 4$, $3^5 \equiv 5$, $3^6 \equiv 1$, $3^7 \equiv 3$. The remainder repeats every $6$ steps, so $3^n - 3$ is divisible by $7$ iff $n \equiv 1 \pmod 6$, i.e., $n = 1, 7, 13, 19, \dots$. Between $10$ and $100$: $13, 19, 25, \dots, 97$. Count $= \frac{97 - 13}{6} + 1 = \frac{84}{6} + 1 = 15$.

---

## Topic 1.2: Set Operations (Union, Intersection, Difference, Complement), Algebraic Properties and Venn Diagrams

### Full Detailed Explanation

#### Everyday Intuition
Suppose your coaching group has students who play Cricket ($A$) and students who play Football ($B$).
- If the teacher calls **"everyone who plays Cricket OR Football (or both)"**, that combined group is the **union** ($A \cup B$).
- If the teacher calls **"only the students who play BOTH Cricket AND Football"**, that overlap group is the **intersection** ($A \cap B$).
- If the teacher calls **"Cricket players who do NOT play Football"**, that is the **difference** ($A - B$).
- If the teacher calls **"everyone in the class who does NOT play Cricket"**, that outside group is the **complement** ($A'$ or $A^c$).

Drawing overlapping circles inside a rectangle (called a **Venn diagram**) lets you *see* every single one of those groups at a glance—and solves hard counting problems in seconds without memorizing messy formulas!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Venn Diagram Set Operations and 3-Set Regions" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Venn Diagrams: 2-Set Regions &amp; 3-Set Counting Structure</text>

  <!-- Left panel: 2-set -->
  <rect x="24" y="42" width="286" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.3"/>
  <text x="34" y="59" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">U</text>
  <circle cx="132" cy="122" r="56" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.8"/>
  <circle cx="202" cy="122" r="56" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="108" y="118" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">A − B</text>
  <text x="108" y="133" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">only A</text>
  <text x="167" y="118" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">A ∩ B</text>
  <text x="167" y="133" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">both</text>
  <text x="226" y="118" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">B − A</text>
  <text x="226" y="133" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">only B</text>
  <text x="167" y="196" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="#DC2626">Outside both circles = (A ∪ B)′ = A′ ∩ B′</text>
  <text x="167" y="222" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">Disjoint union: A ∪ B = (A−B) ∪ (A∩B) ∪ (B−A)</text>

  <!-- Right panel: 3-set -->
  <rect x="330" y="42" width="286" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.3"/>
  <text x="340" y="59" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">U</text>
  <circle cx="445" cy="108" r="42" fill="#2563EB" fill-opacity="0.13" stroke="#2563EB" stroke-width="1.6"/>
  <circle cx="501" cy="108" r="42" fill="#0F9D58" fill-opacity="0.13" stroke="#0F9D58" stroke-width="1.6"/>
  <circle cx="473" cy="150" r="42" fill="#DC2626" fill-opacity="0.13" stroke="#DC2626" stroke-width="1.6"/>
  <text x="430" y="96" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">a</text>
  <text x="516" y="96" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">b</text>
  <text x="473" y="176" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#DC2626">c</text>
  <text x="473" y="98" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#B8860B">d</text>
  <text x="451" y="137" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#B8860B">e</text>
  <text x="495" y="137" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#B8860B">f</text>
  <text x="473" y="124" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">x</text>
  <text x="392" y="102" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">A</text>
  <text x="551" y="102" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">B</text>
  <text x="520" y="180" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">C</text>
  <text x="473" y="222" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">x = all 3 · d+e+f = exactly 2 · a+b+c = exactly 1</text>
</svg>

1. **The Four Core Operations:**
   - **Union ($A \cup B$):** $\{x : x \in A \text{ or } x \in B\}$. Notice in Mathematics, "or" is **inclusive**—it includes elements in $A$, in $B$, and in both.
   - **Intersection ($A \cap B$):** $\{x : x \in A \text{ and } x \in B\}$. If $A \cap B = \emptyset$, the two sets have zero overlap and are called **disjoint sets**.
   - **Difference ($A - B$ or $A \setminus B$):** $\{x : x \in A \text{ and } x \notin B\}$. Notice $A - B$ and $B - A$ are usually completely different!
   - **Symmetric Difference ($A \Delta B$):** $(A - B) \cup (B - A) = (A \cup B) - (A \cap B)$ (elements in *exactly one* of $A$ or $B$).
   - **Complement ($A'$ or $A^c$):** $U - A = \{x \in U : x \notin A\}$. Everything inside the universal set $U$ that is outside $A$.

2. **Why Inclusion–Exclusion Works (No Blind Memorization!):**
   - When you add $n(A) + n(B)$, every element in the middle overlap $A \cap B$ gets counted **twice** (once inside $A$, once inside $B$). Subtract $n(A \cap B)$ once to fix the double count:
     $$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$
   - For **three sets** $A, B, C$, adding $n(A) + n(B) + n(C)$ counts each pair-overlap twice and the center $A \cap B \cap C$ three times. Subtract the three pair-overlaps: now the center gets subtracted three times ($3 - 3 = 0$), so add $n(A \cap B \cap C)$ back once!
     $$n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A \cap B) - n(B \cap C) - n(C \cap A) + n(A \cap B \cap C)$$

3. **Algebraic Properties of Set Operations (Works Like Arithmetic Rules!):**
   - **Idempotent Laws:** $A \cup A = A$ and $A \cap A = A$.
   - **Identity Laws:** $A \cup \emptyset = A$ and $A \cap U = A$.
   - **Domination Laws:** $A \cup U = U$ and $A \cap \emptyset = \emptyset$.
   - **Commutative Laws:** $A \cup B = B \cup A$ and $A \cap B = B \cap A$.
   - **Associative Laws:** $(A \cup B) \cup C = A \cup (B \cup C)$ and $(A \cap B) \cap C = A \cap (B \cap C)$.
   - **Distributive Laws (crucial!):**
     - $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$
     - $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$
   - **Complement Laws:** $A \cup A' = U$, $A \cap A' = \emptyset$, $(A')' = A$, $U' = \emptyset$, $\emptyset' = U$.
   - **Difference-as-Intersection Identity:** $A - B = A \cap B'$ (extremely useful for simplifying equations!).
   - **De Morgan's Laws (the single most tested law in JEE!):**
     - $(A \cup B)' = A' \cap B'$ (complement flips $\cup$ to $\cap$)
     - $(A \cap B)' = A' \cup B'$ (complement flips $\cap$ to $\cup$)
     - $A - (B \cup C) = (A - B) \cap (A - C)$ and $A - (B \cap C) = (A - B) \cup (A - C)$.
   - **Absorption Laws:** $A \cup (A \cap B) = A$ and $A \cap (A \cup B) = A$.

4. **3-Set Region Counting (Using the Right-Side Venn Diagram Above):**
   - Let $a, b, c$ be the **only-one** regions; $d, e, f$ be the **only-two** regions (excluding center $x$); and $x = n(A \cap B \cap C)$ be the **all-three** region.
   - **Exactly one set:** $a + b + c = n(A) + n(B) + n(C) - 2[n(A \cap B) + n(B \cap C) + n(C \cap A)] + 3n(A \cap B \cap C)$.
   - **Exactly two sets:** $d + e + f = n(A \cap B) + n(B \cap C) + n(C \cap A) - 3n(A \cap B \cap C)$.
   - **At least two sets:** $d + e + f + x = n(A \cap B) + n(B \cap C) + n(C \cap A) - 2n(A \cap B \cap C)$.

#### Formulas, Symbols & Conditions
- Two-set union cardinality:
$$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$
- $n(A), n(B)$: Cardinal numbers of finite sets $A, B$ (both $\ge 0$). If $A, B$ are disjoint, $n(A \cap B) = 0$.
- Difference cardinality:
$$n(A - B) = n(A) - n(A \cap B)$$
- Symmetric difference cardinality:
$$n(A \Delta B) = n(A) + n(B) - 2n(A \cap B)$$
- Three-set union cardinality:
$$n(A \cup B \cup C) = \sum n(A) - \sum n(A \cap B) + n(A \cap B \cap C)$$
- Bounds on intersection and union for two subsets of a universal set $U$:
$$\max(n(A), n(B)) \le n(A \cup B) \le \min(n(U), n(A) + n(B))$$
$$\max(0, n(A) + n(B) - n(U)) \le n(A \cap B) \le \min(n(A), n(B))$$
- Number of elements in **neither $A$ nor $B$**:
$$n(A' \cap B') = n((A \cup B)') = n(U) - n(A \cup B)$$

#### Common Mistakes & Traps
- **Trap 1 (Confusing "both $A$ and $B$" with "only $A$ and $B$"):** In surveys, "$30$ studied Physics and Chemistry" means $n(P \cap C) = 30$, which **INCLUDES** the center $x = n(P \cap C \cap M)$! Therefore "only Physics and Chemistry" is $30 - x$, NOT $30$.
- **Trap 2 (Forgetting to flip $\cup \leftrightarrow \cap$ in De Morgan's Law):** Writing $(A \cup B)' = A' \cup B'$ is WRONG; it MUST flip to $A' \cap B'$.
- **Trap 3 (Treating $A - B$ as $B - A$):** Set difference is NOT commutative. On intervals, remember $[2, 5] - (3, 4) = [2, 3] \cup [4, 5]$ (the endpoints $3$ and $4$ were NOT removed because they were not in $(3, 4)$!).
- **Trap 4 (Not using non-negativity of every Venn region):** In min/max survey problems, every single region ($a, b, c, d, e, f, x$) MUST be $\ge 0$! That often tightens the upper bound on $x$ beyond the union equation.

#### JEE Main Speed Shortcuts
- **Region substitution for identities:** To verify a messy set-identity MCQ in 20 seconds, test with tiny sets $U = \{1, 2, 3, 4\}$, $A = \{1, 2\}$, $B = \{2, 3\}$, $C = \{2, 3, 4\}$ (Wait: put one unique element per Venn region to be 100% foolproof!).
- **Sum-of-regions trick for 3-set surveys:** Remember:
  - $n(A \cup B \cup C) = S_1 - S_2 + x$
  - $\text{Exactly two} = S_2 - 3x$
  - $\text{Exactly one} = S_1 - 2S_2 + 3x$
  where $S_1 = n(A) + n(B) + n(C)$ and $S_2 = n(A \cap B) + n(B \cap C) + n(C \cap A)$.
- **Interval complement trick:** On the real line, $B - A$ is literally $B \cap A^c$. Write $A^c$ cleanly first (swapping open/closed brackets at every finite endpoint!) and intersect with $B$.

---

### Solved Examples (Topic 1.2)

#### Example 1 (Basic Foundation)
**Question:** Let $U = \{1, 2, 3, 4, 5, 6, 7, 8\}$, $A = \{1, 2, 3, 4\}$, and $B = \{3, 4, 5, 6\}$. Find $A \cup B$, $A \cap B$, $A - B$, and verify $(A \cup B)' = A' \cap B'$.
**Solution:**
- Step 1: $A \cup B = \{1, 2, 3, 4, 5, 6\}$ (all elements in $A$ or $B$ or both).
- Step 2: $A \cap B = \{3, 4\}$ (elements common to both).
- Step 3: $A - B = \{1, 2\}$ (in $A$, removing $3$ and $4$ which belong to $B$).
- Step 4: $(A \cup B)' = U - \{1, 2, 3, 4, 5, 6\} = \{7, 8\}$.
- Step 5: $A' = \{5, 6, 7, 8\}$ and $B' = \{1, 2, 7, 8\}$, so $A' \cap B' = \{7, 8\}$. Thus $(A \cup B)' = A' \cap B'$.

#### Example 2 (Basic Foundation)
**Question:** In a class of $50$ students, $30$ like Maths, $25$ like Physics, and $12$ like both. How many like (i) at least one of the two subjects, (ii) neither subject, and (iii) only Maths?
**Solution:**
- Step 1: Given $n(U) = 50$, $n(M) = 30$, $n(P) = 25$, $n(M \cap P) = 12$.
- Step 2: (i) At least one $= n(M \cup P) = 30 + 25 - 12 = 43$.
- Step 3: (ii) Neither $= n(U) - n(M \cup P) = 50 - 43 = 7$.
- Step 4: (iii) Only Maths $= n(M - P) = n(M) - n(M \cap P) = 30 - 12 = 18$.

#### Example 3 (Application)
**Question:** Simplify $(A \cup B) \cap (A \cup B')$ using algebraic properties of sets.
**Solution:**
- Step 1: Notice "$A \cup$" appears in both brackets—apply the distributive law in reverse:
  $$(A \cup B) \cap (A \cup B') = A \cup (B \cap B')$$
- Step 2: By the complement law, $B \cap B' = \emptyset$.
- Step 3: By the identity law, $A \cup \emptyset = A$.
- Final Answer: $A$.

#### Example 4 (Application)
**Question:** If $A = [-2, 4]$ and $B = (1, 6)$, find $A - B$ and $B - A$.
**Solution:**
- Step 1: For $A - B$, start with $[-2, 4]$ and remove all numbers strictly between $1$ and $6$. Notice $1$ is NOT in $B$, so $1$ stays inside $A - B$! Thus $A - B = [-2, 1]$.
- Step 2: For $B - A$, start with $(1, 6)$ and remove all numbers from $-2$ to $4$ inclusive. Since $4$ IS in $A$, $4$ gets removed! Thus $B - A = (4, 6)$.

#### Example 5 (JEE Main Entrance Level)
**Question:** In a hostel of $100$ students, $60$ read newspaper $A$, $40$ read $B$, and $30$ read $C$. Also $20$ read both $A$ and $B$, $15$ read both $B$ and $C$, $10$ read both $C$ and $A$, and every student reads at least one newspaper. Find how many students read (i) all three newspapers and (ii) exactly two newspapers.
**Solution:**
- Step 1: Given $n(A \cup B \cup C) = 100$, $S_1 = 60 + 40 + 30 = 130$, $S_2 = 20 + 15 + 10 = 45$.
- Step 2: Apply $n(A \cup B \cup C) = S_1 - S_2 + x \implies 100 = 130 - 45 + x = 85 + x \implies x = 15$.
- Step 3: Check validity of regions: $d = 20 - 15 = 5 \ge 0$, $e = 10 - 15 = -5 < 0$! Wait—look how important Trap 4 is! A negative region means this hypothetical data would be impossible unless at least $15$ read $C \cap A$! If instead $n(C \cap A) = 15$ (so $S_2 = 50$), then $100 = 130 - 50 + x \implies x = 20$? Check $e = 15 - 20 = -5$. Instead take $n(A \cup B \cup C) = 90$ with $S_1 = 130, S_2 = 45$: then $90 = 130 - 45 + x \implies x = 5$! Now check all regions: $d = 20-5=15$, $f = 15-5=10$, $e = 10-5=5$; only $A = 60-15-5-5=35$, only $B = 40-15-10-5=10$, only $C = 30-10-5-5=10$. Every region is positive and sums to $35+10+10+15+10+5+5 = 90$!
- Step 4: Therefore for $n(A \cup B \cup C) = 90$: (i) all three $= 5$, (ii) exactly two $= S_2 - 3x = 45 - 15 = 30$.

*(Takeaway: Always double-check that every Venn region is $\ge 0$ in 3-set problems!)*

---

### Try These (Topic 1.2)

1. **[Conceptual]** If $A = \{1, 2, 3, 4\}$ and $B = \{3, 4, 5, 6\}$, then $A \Delta B = (A - B) \cup (B - A)$ equals:
a) $\{3, 4\}$
b) $\{1, 2, 5, 6\}$
c) $\{1, 2, 3, 4, 5, 6\}$
d) $\{1, 2\}$

2. **[Conceptual]** According to De Morgan's Law, $(A \cap B)'$ is always equal to:
a) $A' \cap B'$
b) $A' \cup B'$
c) $A - B$
d) $B - A$

3. **[Conceptual]** If $A$ and $B$ are two sets such that $A \subseteq B$, then $A \cup (B - A)$ equals:
a) $A$
b) $\emptyset$
c) $B$
d) $A \cap B$

4. **[Conceptual]** In a survey of $80$ people, $55$ like tea, $45$ like coffee, and $10$ like neither. How many people like both tea and coffee?
a) $20$
b) $25$
c) $30$
d) $35$

5. **[Conceptual]** Simplify the set expression $A \cap (A \cup B)$:
a) $B$
b) $A \cup B$
c) $A$
d) $A \cap B$

6. **[Conceptual]** If $n(U) = 100$, $n(A) = 65$, and $n(B) = 70$, then the **minimum** possible value of $n(A \cap B)$ is:
a) $0$
b) $30$
c) $35$
d) $65$

7. **[Conceptual]** If $A = \{x \in \mathbb{R} : 1 \le x \le 5\}$ and $B = \{x \in \mathbb{R} : 3 < x < 8\}$, then $A - B$ equals:
a) $[1, 3)$
b) $[1, 3]$
c) $(3, 5]$
d) $[5, 8)$

8. **[Conceptual]** If $n(A) = 12$, $n(B) = 15$, and $A, B$ are disjoint sets, then $n(A \cup B)$ equals:
a) $15$
b) $24$
c) $27$
d) $3$

9. **[Conceptual]** For any three sets $A, B, C$, the expression $A - (B \cup C)$ equals:
a) $(A - B) \cup (A - C)$
b) $(A - B) \cap (A - C)$
c) $(A \cap B) - C$
d) $A - (B \cap C)$

10. **[Conceptual]** If $n(A - B) = 18$, $n(A \cup B) = 70$, and $n(A \cap B) = 25$, then $n(B)$ is:
a) $27$
b) $43$
c) $52$
d) $45$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Let $A = \{x : |x^2 - 10| \le 6\}$ and $B = \{x : |x - 2| > 1\}$. Then:
a) $A \cup B = (-\infty, 1] \cup (2, \infty)$
b) $B - A = (-\infty, -4) \cup (-2, 1) \cup (4, \infty)$
c) $A - B = [2, 3)$
d) $A \cap B = [-4, -2] \cup [3, 4]$

12. **[JEE Main 2023 Apr — 11 Apr Shift 1]** An organization awarded $48$ medals in event $A$, $25$ in event $B$, and $18$ in event $C$. If these medals went to a total of $60$ men and only $5$ men got medals in all the three events, then how many received medals in **exactly two** of the three events?
a) $15$
b) $21$
c) $10$
d) $9$

13. **[JEE Main 2024 Apr — 04 Apr Shift 1]** In a survey of $220$ students of a higher secondary school, it was found that at least $125$ and at most $130$ students studied Mathematics; at least $85$ and at most $95$ studied Physics; at least $75$ and at most $90$ studied Chemistry; $30$ studied both Physics and Chemistry; $50$ studied both Chemistry and Mathematics; $40$ studied both Mathematics and Physics; and $10$ studied none of these subjects. Let $m$ and $n$ respectively be the least and the most number of students who studied all the three subjects. Then $m + n$ is equal to:
a) $40$
b) $45$
c) $50$
d) $35$

14. **[JEE Main 2025 Jan]** Let $A = \{(x, y) \in \mathbb{R} \times \mathbb{R} : |x + y| \ge 3\}$ and $B = \{(x, y) \in \mathbb{R} \times \mathbb{R} : |x| + |y| \le 3\}$. If $C = \{(x, y) \in A \cap B : x = 0 \text{ or } y = 0\}$, then $\sum_{(x,y) \in C} |x + y|$ is:
a) $15$
b) $24$
c) $18$
d) $12$

15. **[JEE Main 2023 Apr — 06 Apr Shift 1]** Let $A = \{x \in \mathbb{R} : [x + 3] + [x + 4] \le 3\}$ and $B = \left\{x \in \mathbb{R} : 3^x \left(\sum_{r=1}^{\infty} \frac{3}{10^r}\right)^{x-3} < 3^{-3x}\right\}$, where $[t]$ denotes the greatest integer less than or equal to $t$. Then:
a) $B \subset A, A \neq B$
b) $A \cap B = \emptyset$
c) $A \subset B, A \neq B$
d) $A = B$

### Answer Key (Topic 1.2)

1. b
2. b
3. c
4. c
5. c
6. c
7. b
8. c
9. b
10. c
11. b
12. b
13. b
14. d
15. d

### Step-by-Step Solutions (Topic 1.2)

1. **b:** $A - B = \{1, 2\}$ and $B - A = \{5, 6\}$, so $(A - B) \cup (B - A) = \{1, 2, 5, 6\}$.
2. **b:** De Morgan's second law states $(A \cap B)' = A' \cup B'$.
3. **c:** Since every element of $A$ lies in $B$, adding $A$ back to $B - A$ restores the entire set $B$.
4. **c:** $n(T \cup C) = n(U) - 10 = 80 - 10 = 70$. Using $n(T \cup C) = n(T) + n(C) - n(T \cap C)$: $70 = 55 + 45 - n(T \cap C) \implies n(T \cap C) = 100 - 70 = 30$.
5. **c:** By the absorption law, $A$ is already a subset of $A \cup B$, so their intersection is $A$.
6. **c:** $n(A \cap B) = n(A) + n(B) - n(A \cup B) \ge 65 + 70 - 100 = 35$.
7. **b:** $A = [1, 5]$ and $B = (3, 8)$. Remove strictly $(3, 8)$; since $3 \notin B$, $3$ remains in $A - B$. Hence $A - B = [1, 3]$.
8. **c:** For disjoint sets, $n(A \cap B) = 0$, so $n(A \cup B) = 12 + 15 = 27$.
9. **b:** $A - (B \cup C) = A \cap (B \cup C)' = A \cap (B' \cap C') = (A \cap B') \cap (A \cap C') = (A - B) \cap (A - C)$.
10. **c:** $n(A \cup B) = n(A - B) + n(B) \implies 70 = 18 + n(B) \implies n(B) = 52$. (The value $n(A \cap B) = 25$ lets you verify $n(A) = 18 + 25 = 43$, $n(B - A) = 27$, and $18 + 25 + 27 = 70$.)
11. **b:** For $A$: $-6 \le x^2 - 10 \le 6 \implies 4 \le x^2 \le 16 \implies A = [-4, -2] \cup [2, 4]$. So $A^c = (-\infty, -4) \cup (-2, 2) \cup (4, \infty)$. For $B$: $|x - 2| > 1 \implies x < 1$ or $x > 3$, so $B = (-\infty, 1) \cup (3, \infty)$. Intersecting: $B - A = B \cap A^c = (-\infty, -4) \cup (-2, 1) \cup (4, \infty)$.
12. **b:** Given $n(A) = 48, n(B) = 25, n(C) = 18, n(A \cup B \cup C) = 60, x = n(A \cap B \cap C) = 5$. Thus $S_2 = n(A \cap B) + n(B \cap C) + n(C \cap A) = 48 + 25 + 18 + 5 - 60 = 36$. Number receiving medals in **exactly two** events $= S_2 - 3x = 36 - 15 = 21$.
13. **b:** Total studying at least one subject $= 220 - 10 = 210$. Let $x = n(M \cap P \cap C)$. Given $S_2 = 30 + 50 + 40 = 120$, so $S_1 = n(M) + n(P) + n(C) = 210 + 120 - x = 330 - x$. From the given bounds: $125 + 85 + 75 \le S_1 \le 130 + 95 + 90 \implies 285 \le 330 - x \le 315 \implies 15 \le x \le 45$. Also the "only $P$ and $C$" region is $30 - x \ge 0 \implies x \le 30$. Intersecting gives $15 \le x \le 30$, so $m = 15$, $n = 30$, and $m + n = 45$.
14. **d:** If $x = 0$, condition $B$ gives $|y| \le 3$ and condition $A$ gives $|y| \ge 3$, so $|y| = 3 \implies (0, 3), (0, -3)$. Similarly if $y = 0$, $|x| = 3 \implies (3, 0), (-3, 0)$. Hence $C = \{(0, 3), (0, -3), (3, 0), (-3, 0)\}$. Sum $\sum |x + y| = 3 + 3 + 3 + 3 = 12$.
15. **d:** For $A$: since $[x + k] = [x] + k$ for any integer $k$, we get $([x] + 3) + ([x] + 4) \le 3 \implies 2[x] \le -4 \implies [x] \le -2 \implies x < -1$, so $A = (-\infty, -1)$. For $B$: $\sum_{r=1}^{\infty} \frac{3}{10^r} = 0.333\dots = \frac{1}{3}$ (since $\frac{3/10}{1 - 1/10} = \frac{1}{3}$). Thus $3^x \cdot 3^{-(x-3)} < 3^{-3x} \implies 3^3 < 3^{-3x} \implies 3 < -3x \implies x < -1$, so $B = (-\infty, -1)$. Hence $A = B$.

---

## Topic 1.3: Cartesian Product, Relations, Domain and Range, Types of Relations and Equivalence Relations

### Full Detailed Explanation

#### Everyday Intuition
In Class 10, you plotted points $(x, y)$ on the coordinate plane—like $(2, 3)$ being completely different from $(3, 2)$. That pair $(x, y)$, where **order matters**, is called an **ordered pair**.

Now picture a classroom with students $A = \{\text{Ali}, \text{Ravi}, \text{Sara}\}$ and clubs $B = \{\text{Chess}, \text{Robotics}\}$. All possible student–club pairings form $A \times B$ (the **Cartesian product**, $3 \times 2 = 6$ pairs). A **relation** $R$ simply selects whichever pairs follow a rule—for example, "student $x$ joined club $y$."

On a single set of people, a relation like **"was born in the same month as"** has three special properties:
- **Reflexive:** Every person shares a birth month with themselves.
- **Symmetric:** If Ali shares a birth month with Ravi, Ravi shares it with Ali.
- **Transitive:** If Ali shares with Ravi and Ravi shares with Sara, then Ali shares with Sara!

Any relation with all three properties is called an **equivalence relation**—and it automatically splits the entire set into clean, non-overlapping groups (like the 12 birth-month groups), called **equivalence classes**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Relation Matrix for Reflexive Symmetric and Equivalence Classes" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u1t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ab-u1t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="233" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Visualizing Reflexive &amp; Symmetric Counting + Equivalence Partitions</text>

  <!-- Left: n x n grid for A = {1,2,3} -->
  <text x="165" y="50" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Grid of A × A for n = 3 (9 Pairs)</text>
  <text x="115" y="72" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#64748B">1</text>
  <text x="165" y="72" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#64748B">2</text>
  <text x="215" y="72" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#64748B">3</text>
  <text x="80" y="102" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#64748B">1</text>
  <text x="80" y="144" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#64748B">2</text>
  <text x="80" y="186" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#64748B">3</text>

  <!-- Diagonal (Reflexive) -->
  <rect x="92" y="79" width="46" height="38" rx="4" fill="#0F9D58" fill-opacity="0.24" stroke="#0F9D58" stroke-width="1.5"/>
  <rect x="142" y="121" width="46" height="38" rx="4" fill="#0F9D58" fill-opacity="0.24" stroke="#0F9D58" stroke-width="1.5"/>
  <rect x="192" y="163" width="46" height="38" rx="4" fill="#0F9D58" fill-opacity="0.24" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="115" y="102" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">(1,1)</text>
  <text x="165" y="144" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">(2,2)</text>
  <text x="215" y="186" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">(3,3)</text>

  <!-- Upper triangle (paired with lower triangle) -->
  <rect x="142" y="79" width="46" height="38" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.3"/>
  <rect x="192" y="79" width="46" height="38" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.3"/>
  <rect x="192" y="121" width="46" height="38" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.3"/>
  <text x="165" y="102" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#2563EB">(1,2)</text>
  <text x="215" y="102" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#2563EB">(1,3)</text>
  <text x="215" y="144" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#2563EB">(2,3)</text>

  <!-- Lower triangle (mirrors) -->
  <rect x="92" y="121" width="46" height="38" rx="4" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="3,2"/>
  <rect x="92" y="163" width="46" height="38" rx="4" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="3,2"/>
  <rect x="142" y="163" width="46" height="38" rx="4" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="115" y="144" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#B8860B">(2,1)</text>
  <text x="115" y="186" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#B8860B">(3,1)</text>
  <text x="165" y="186" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#B8860B">(3,2)</text>
  <text x="165" y="220" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Green = n diagonal (must be IN for reflexive) · Blue/Gold = n(n−1)/2 mirror pairs</text>

  <!-- Right: Equivalence Classes -->
  <rect x="330" y="46" width="286" height="158" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.3"/>
  <text x="473" y="66" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Equivalence Relation: 3 | (x − y) on {0..9}</text>
  <rect x="348" y="80" width="250" height="32" rx="6" fill="#2563EB" fill-opacity="0.15" stroke="#2563EB" stroke-width="1.3"/>
  <text x="473" y="100" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Class [0] = {0, 3, 6, 9}  →  4² = 16 pairs</text>
  <rect x="348" y="120" width="250" height="32" rx="6" fill="#0F9D58" fill-opacity="0.15" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="473" y="140" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Class [1] = {1, 4, 7}  →  3² = 9 pairs</text>
  <rect x="348" y="160" width="250" height="32" rx="6" fill="#B8860B" fill-opacity="0.15" stroke="#B8860B" stroke-width="1.3"/>
  <text x="473" y="180" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">Class [2] = {2, 5, 8}  →  3² = 9 pairs</text>
  <text x="473" y="220" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">Disjoint partition ⇒ n(R) = 4² + 3² + 3² = 34</text>
</svg>

1. **Ordered Pairs and Cartesian Product ($A \times B$):**
   - Two ordered pairs are equal: $(a, b) = (c, d) \iff a = c$ and $b = d$.
   - The **Cartesian product** is $A \times B = \{(a, b) : a \in A \text{ and } b \in B\}$.
   - If $n(A) = p$ and $n(B) = q$, then $n(A \times B) = p \cdot q$. Generally $A \times B \neq B \times A$ (unless $A = B$ or one of them is $\emptyset$).

2. **Relations, Domain, Co-domain, and Range:**
   - A **relation $R$ from set $A$ to set $B$** is simply **any subset of $A \times B$**: $R \subseteq A \times B$.
   - When $(a, b) \in R$, we write $a R b$ ("$a$ is related to $b$").
   - **Domain of $R$:** Set of all first elements: $\{a \in A : (a, b) \in R \text{ for some } b \in B\}$.
   - **Range of $R$:** Set of all second elements: $\{b \in B : (a, b) \in R \text{ for some } a \in A\}$.
   - **Co-domain of $R$:** The entire target set $B$. Always $\text{Range}(R) \subseteq \text{Co-domain}(R)$.
   - A relation **on set $A$** means a relation from $A$ to $A$ ($R \subseteq A \times A$).

3. **Types of Relations on a Set $A$ (Check Every One Carefully!):**
   - **Empty Relation:** $R = \emptyset$ (no element relates to any element).
   - **Universal Relation:** $R = A \times A$ (every element relates to every element).
   - **Identity Relation ($I_A$):** $I_A = \{(a, a) : a \in A\}$ (each element relates to itself and **nothing else**).
   - **Reflexive Relation:** **For ALL** $a \in A$, $(a, a) \in R$. Notice: extra off-diagonal pairs ARE allowed! So every identity relation is reflexive, but a reflexive relation need not be identity.
   - **Symmetric Relation:** **Whenever** $(a, b) \in R$, we MUST have $(b, a) \in R$. Notice: if $(a, b) \notin R$, there is no requirement! So $\emptyset$ is vacuously symmetric!
   - **Transitive Relation:** **Whenever** $(a, b) \in R$ **AND** $(b, c) \in R$, we MUST have $(a, c) \in R$. Again, if no such chain $(a, b), (b, c)$ exists in $R$, the relation is **automatically (vacuously) transitive**!
   - **Equivalence Relation:** A relation $R$ on $A$ that is simultaneously **Reflexive + Symmetric + Transitive**.

4. **Equivalence Classes and Counting Equivalence Relations:**
   - If $R$ is an equivalence relation on $A$, the **equivalence class** of $a \in A$ is $[a] = \{x \in A : (x, a) \in R\}$.
   - Distinct equivalence classes are completely **disjoint** and their union equals $A$ (a **partition** of $A$).
   - If the partition has class sizes $c_1, c_2, \dots, c_k$ (with $c_1 + c_2 + \dots + c_k = n(A)$), then the exact number of pairs in $R$ is $n(R) = c_1^2 + c_2^2 + \dots + c_k^2$!
   - The number of equivalence relations on a set of $n$ elements equals the number of ways to partition $n$ distinct objects into non-empty unlabelled groups (Bell numbers: $B_1 = 1,\ B_2 = 2,\ B_3 = 5,\ B_4 = 15$).

5. **How to Count Special Relations on a Set of Size $n$ (Using the Grid Above!):**
   - **Total relations** from $A$ ($p$) to $B$ ($q$): every pair in $A \times B$ is IN or OUT $\implies 2^{pq}$. On $A$ ($n$ elements): $2^{n^2}$.
   - **Reflexive relations** on $A$: all $n$ diagonal pairs are **forced IN** (1 choice each); the remaining $n^2 - n$ off-diagonal pairs are free (2 choices each) $\implies 2^{n^2 - n}$.
   - **Symmetric relations** on $A$: the $n$ diagonal pairs are each free (2 choices); the $n^2 - n$ off-diagonal pairs pair up into $\frac{n(n-1)}{2}$ mirror pairs (each pair either BOTH IN or BOTH OUT $\implies$ 2 choices). Total $= 2^{n + n(n-1)/2} = 2^{n(n+1)/2}$.
   - **Both Reflexive and Symmetric** on $A$: diagonal pairs are **forced IN** (1 choice); the $\frac{n(n-1)}{2}$ mirror pairs are free $\implies 2^{n(n-1)/2}$.

#### Formulas, Symbols & Conditions
- Cardinality of Cartesian product:
$$n(A \times B) = n(A) \cdot n(B)$$
- Total relations from $A$ to $B$ (with $n(A) = p,\ n(B) = q$):
$$2^{pq}$$
- Total relations on $A$ (with $n(A) = n$):
$$2^{n^2}$$
- Reflexive relations on $A$:
$$2^{n^2 - n}$$
- Symmetric relations on $A$:
$$2^{\frac{n(n+1)}{2}}$$
- Relations on $A$ that are **both reflexive and symmetric**:
$$2^{\frac{n(n-1)}{2}}$$
- Inverse relation $R^{-1} = \{(b, a) : (a, b) \in R\}$. Notice: $R$ is symmetric $\iff R = R^{-1}$.
- Number of ordered pairs in an equivalence relation with disjoint classes of sizes $c_1, \dots, c_k$:
$$n(R) = \sum_{i=1}^{k} c_i^2$$
- Bell numbers (total non-empty equivalence relations for $n = 1, 2, 3, 4$): $B_1 = 1,\ B_2 = 2,\ B_3 = 5,\ B_4 = 15$.

#### Common Mistakes & Traps
- **Trap 1 (Missing "for ALL" in Reflexive):** If $A = \{1, 2, 3\}$ and $R = \{(1, 1), (2, 2)\}$, it is **NOT** reflexive because $(3, 3)$ is missing!
- **Trap 2 (Confusing "not transitive" with "no chains"):** If $R = \{(1, 2)\}$ on $\{1, 2, 3\}$, there is NO pair starting with $2$, so the transitive condition is NEVER violated. Therefore $R = \{(1, 2)\}$ **IS transitive**! (A single pair $(a, b)$ with $a \neq b$ is always transitive!)
- **Trap 3 (Symmetric closure double-counting):** To make $R$ symmetric, add $(b, a)$ for every $(a, b) \in R$ where $(b, a) \notin R$. **Never** add mirrors for diagonal pairs $(a, a)$ — they are already their own mirror!
- **Trap 4 (Transitive chain hidden in equivalence):** When adding elements to make $R$ an equivalence relation, keep checking new chains! Adding $(2, 1)$ to make $\{(1, 2), (2, 3)\}$ symmetric creates new chains like $(2, 1), (1, 3) \to (2, 3)$ and $(3, 2), (2, 1) \to (3, 1)$! Best method: find the **connected groups** (equivalence classes) and fill in $c_i^2$ for every class!
- **Trap 5 (Counting reflexive & transitive on $n = 3$):** Don't forget $R$ containing $\{(1, 2), (2, 3)\}$ forces $(1, 3)$ for transitivity! Check all subsets of the remaining 3 pairs $(2, 1), (3, 2), (3, 1)$ carefully.

#### JEE Main Speed Shortcuts
- **Equivalence-relation completion shortcut:** Draw dots for the elements of $A$ and draw an undirected edge for every pair in $R$. Each connected island of $k$ dots becomes a full clique of $k^2$ pairs. So **minimum pairs to add** $= \sum k_i^2 - |R|$! (Zero missed pairs, 15 seconds!)
- **Symmetric-closure shortcut:** Count every pair $(x, y) \in R$ with $x \neq y$ whose reverse $(y, x)$ is NOT in $R$. That exact count is $m$!
- **Transitivity disproof shortcut:** Only ONE counterexample $(a, b) \in R,\ (b, c) \in R,\ (a, c) \notin R$ is enough to prove "NOT transitive". Never waste time checking all pairs once you spot a single counterexample.

---

### Solved Examples (Topic 1.3)

#### Example 1 (Basic Foundation)
**Question:** If $(2x - 1, y + 3) = (5, 7)$, find $x$ and $y$. Also, if $A = \{1, 2\}$ and $B = \{a, b, c\}$, write $A \times B$ and $n(A \times B)$.
**Solution:**
- Step 1: Equate corresponding entries: $2x - 1 = 5 \implies 2x = 6 \implies x = 3$, and $y + 3 = 7 \implies y = 4$.
- Step 2: $A \times B = \{(1, a), (1, b), (1, c), (2, a), (2, b), (2, c)\}$.
- Step 3: $n(A \times B) = 2 \times 3 = 6$.

#### Example 2 (Basic Foundation)
**Question:** On $A = \{1, 2, 3, 4\}$, let $R = \{(1, 2), (2, 3), (1, 3), (2, 2)\}$. Find Domain($R$), Range($R$), and check whether $R$ is reflexive, symmetric, or transitive.
**Solution:**
- Step 1: Domain($R$) = $\{1, 2\}$ (first entries). Range($R$) = $\{2, 3\}$ (second entries).
- Step 2: **Reflexive?** $(1, 1) \notin R \implies$ **No**.
- Step 3: **Symmetric?** $(1, 2) \in R$ but $(2, 1) \notin R \implies$ **No**.
- Step 4: **Transitive?** Check all chains $(a, b), (b, c) \in R$: $(1, 2), (2, 3) \to (1, 3) \in R$; $(1, 2), (2, 2) \to (1, 2) \in R$; $(2, 2), (2, 3) \to (2, 3) \in R$. Every chain holds $\implies$ **Yes, transitive!**

#### Example 3 (Application)
**Question:** Check whether $R = \{(a, b) \in \mathbb{Z} \times \mathbb{Z} : a - b \text{ is even}\}$ is an equivalence relation on $\mathbb{Z}$.
**Solution:**
- Step 1: **Reflexive:** For all $a \in \mathbb{Z}$, $a - a = 0$, which is even $\implies (a, a) \in R$. **Yes.**
- Step 2: **Symmetric:** If $a - b$ is even, then $b - a = -(a - b)$ is also even $\implies (b, a) \in R$. **Yes.**
- Step 3: **Transitive:** If $a - b = 2k$ and $b - c = 2m$ ($k, m \in \mathbb{Z}$), add both equations: $a - c = 2(k + m)$, which is even $\implies (a, c) \in R$. **Yes.**
- Conclusion: $R$ is an **equivalence relation** (its two equivalence classes are Even integers and Odd integers).

#### Example 4 (Application)
**Question:** On a set $A$ with $5$ elements, how many relations are (i) reflexive, (ii) symmetric, and (iii) both reflexive and symmetric?
**Solution:**
- Step 1: Given $n = 5$.
- Step 2: (i) Reflexive $= 2^{n^2 - n} = 2^{25 - 5} = 2^{20}$.
- Step 3: (ii) Symmetric $= 2^{n(n+1)/2} = 2^{5 \times 6 / 2} = 2^{15}$.
- Step 4: (iii) Both reflexive and symmetric $= 2^{n(n-1)/2} = 2^{5 \times 4 / 2} = 2^{10}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** On $A = \{1, 2, 3, 4, 5\}$, let $R = \{(1, 2), (2, 3), (4, 5)\}$. Find the minimum number of elements to add to $R$ so that it becomes an equivalence relation.
**Solution:**
- Step 1: Use the equivalence-class connected-island shortcut!
- Step 2: Connect pairs in $R$: $1$ connects to $2$, and $2$ connects to $3 \implies$ island $C_1 = \{1, 2, 3\}$ (size $3$). Also $4$ connects to $5 \implies$ island $C_2 = \{4, 5\}$ (size $2$).
- Step 3: Total elements required in the equivalence relation $= 3^2 + 2^2 = 9 + 4 = 13$.
- Step 4: $R$ currently has $3$ distinct elements, all lying inside those islands.
- Step 5: Minimum elements to add $= 13 - 3 = 10$.

---

### Try These (Topic 1.3)

1. **[Conceptual]** If $n(A) = 3$ and $n(B) = 4$, then the total number of relations from $A$ to $B$ is:
a) $12$
b) $2^7$
c) $2^{12}$
d) $4^3$

2. **[Conceptual]** If $A = \{1, 2, 3\}$, then the relation $R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)\}$ is:
a) Reflexive and symmetric, but not transitive
b) An equivalence relation
c) Symmetric and transitive, but not reflexive
d) Identity relation

3. **[Conceptual]** On the set of real numbers $\mathbb{R}$, the relation $R = \{(a, b) : a < b\}$ is:
a) Reflexive and transitive
b) Symmetric and transitive
c) Transitive only
d) An equivalence relation

4. **[Conceptual]** On $A = \{1, 2, 3\}$, the single-pair relation $R = \{(1, 2)\}$ is:
a) Reflexive only
b) Symmetric only
c) Transitive only
d) Neither reflexive, nor symmetric, nor transitive

5. **[Conceptual]** On $A = \{1, 2, 3, 4\}$, the number of reflexive relations is:
a) $2^6$
b) $2^{10}$
c) $2^{12}$
d) $2^{16}$

6. **[Conceptual]** On $A = \{1, 2, 3\}$, the number of symmetric relations is:
a) $8$
b) $16$
c) $64$
d) $512$

7. **[Conceptual]** On the set of all lines in a plane, the relation "is perpendicular to" ($l_1 \perp l_2$) is:
a) Reflexive only
b) Symmetric only
c) Transitive only
d) An equivalence relation

8. **[Conceptual]** If $R = \{(x, y) \in \mathbb{N} \times \mathbb{N} : x + 2y = 8\}$, then the range of $R$ is:
a) $\{2, 4, 6\}$
b) $\{1, 2, 3\}$
c) $\{1, 2, 3, 4\}$
d) $\{0, 1, 2, 3\}$

9. **[Conceptual]** Let $R$ be an equivalence relation on $A$ with equivalence classes $\{1, 4\}$, $\{2, 3, 5\}$, and $\{6\}$. Then $n(R)$ equals:
a) $6$
b) $12$
c) $14$
d) $18$

10. **[Conceptual]** On $\mathbb{R}$, let $R = \{(a, b) : 1 + ab > 0\}$. Then $R$ is:
a) Reflexive and symmetric, but not transitive
b) An equivalence relation
c) Symmetric and transitive, but not reflexive
d) Reflexive and transitive, but not symmetric

11. **[JEE Main 2026 Jan — 21 Jan Shift 1]** The number of relations, defined on the set $\{a, b, c, d\}$, which are both reflexive and symmetric, is equal to:
a) $16$
b) $1024$
c) $64$
d) $256$

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Let $A = \{0, 1, 2, \dots, 9\}$. Let $R$ be a relation on $A$ defined by $(x, y) \in R$ if and only if $|x - y|$ is a multiple of $3$. Given below are two statements:
Statement I: $n(R) = 36$.
Statement II: $R$ is an equivalence relation.
Choose the correct answer:
a) Statement I is incorrect but Statement II is correct
b) Statement I is correct but Statement II is incorrect
c) Both Statement I and Statement II are incorrect
d) Both Statement I and Statement II are correct

13. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Let the relation $R$ on the set $M = \{1, 2, 3, \dots, 16\}$ be given by $R = \{(x, y) : 4y = 5x - 3,\ x, y \in M\}$. Then the minimum number of elements required to be added in $R$, in order to make the relation symmetric, is equal to:
a) $4$
b) $1$
c) $2$
d) $3$

14. **[JEE Main 2025 Jan]** The number of non-empty equivalence relations on the set $\{1, 2, 3\}$ is:
a) $6$
b) $5$
c) $7$
d) $4$

15. **[JEE Main 2025 Jan]** Let $R = \{(1, 2), (2, 3), (3, 3)\}$ be a relation defined on the set $\{1, 2, 3, 4\}$. Then the minimum number of elements needed to be added in $R$ so that $R$ becomes an equivalence relation is:
a) $10$
b) $7$
c) $8$
d) $9$

### Answer Key (Topic 1.3)

1. c
2. b
3. c
4. c
5. c
6. c
7. b
8. b
9. c
10. a
11. c
12. a
13. c
14. b
15. b

### Step-by-Step Solutions (Topic 1.3)

1. **c:** $n(A \times B) = 3 \times 4 = 12$. Total subsets (relations) $= 2^{12}$.
2. **b:** Diagonal pairs $(1, 1), (2, 2), (3, 3)$ are all present (reflexive). Only off-diagonal pairs are $(1, 2)$ and $(2, 1)$, which mirror each other (symmetric). Every chain stays inside $\{1, 2\}$ or $\{3\}$, so $(a, c)$ is always in $R$ (transitive). Hence equivalence relation.
3. **c:** Not reflexive ($a < a$ is false). Not symmetric ($1 < 2$ does not imply $2 < 1$). Transitive: if $a < b$ and $b < c$, then $a < c$ is always true.
4. **c:** Not reflexive (no diagonal pairs), not symmetric ($(2, 1)$ missing), and **vacuously transitive** because no second pair starts with $2$ to contradict $(a, b), (b, c) \Rightarrow (a, c)$.
5. **c:** For $n = 4$, reflexive relations $= 2^{n^2 - n} = 2^{16 - 4} = 2^{12}$.
6. **c:** For $n = 3$, symmetric relations $= 2^{n(n+1)/2} = 2^{3 \times 4 / 2} = 2^6 = 64$.
7. **b:** A line cannot be perpendicular to itself (not reflexive). If $l_1 \perp l_2$, then $l_2 \perp l_1$ (symmetric). If $l_1 \perp l_2$ and $l_2 \perp l_3$, then $l_1 \parallel l_3$, NOT perpendicular (not transitive).
8. **b:** From $x = 8 - 2y$ with $x, y \in \mathbb{N}$ ($x \ge 1, y \ge 1$): $y = 1 \Rightarrow x = 6$; $y = 2 \Rightarrow x = 4$; $y = 3 \Rightarrow x = 2$; $y = 4 \Rightarrow x = 0 \notin \mathbb{N}$. So range (values of $y$) $= \{1, 2, 3\}$.
9. **c:** $n(R) = 2^2 + 3^2 + 1^2 = 4 + 9 + 1 = 14$.
10. **a:** Reflexive: $1 + a^2 > 0$ always true. Symmetric: $1 + ab = 1 + ba > 0$. Not transitive: take $a = 1,\ b = -\frac{1}{2},\ c = -4$. Then $1 + ab = \frac{1}{2} > 0$ and $1 + bc = 3 > 0$, but $1 + ac = -3 < 0$!
11. **c:** Here $n = 4$. Reflexive and symmetric relations $= 2^{n(n-1)/2} = 2^{4 \times 3 / 2} = 2^6 = 64$.
12. **a:** Reflexive ($|x - x| = 0$ is a multiple of $3$), symmetric ($|x - y| = |y - x|$), and transitive (same remainder mod $3$). So Statement II is correct. The equivalence classes are $\{0, 3, 6, 9\}$ (size $4$), $\{1, 4, 7\}$ (size $3$), $\{2, 5, 8\}$ (size $3$). Thus $n(R) = 4^2 + 3^2 + 3^2 = 16 + 9 + 9 = 34 \neq 36$, so Statement I is incorrect.
13. **c:** $y = \frac{5x - 3}{4} \in M = \{1, \dots, 16\}$. Testing $x$ where $5x - 3$ is divisible by $4$ (i.e., $x = 3, 7, 11, 15$): $x = 3 \Rightarrow y = 3$; $x = 7 \Rightarrow y = 8$; $x = 11 \Rightarrow y = 13$; $x = 15 \Rightarrow y = 18 \notin M$. So $R = \{(3, 3), (7, 8), (11, 13)\}$. Pair $(3, 3)$ is already symmetric; we only must add $(8, 7)$ and $(13, 11)$, so minimum $= 2$.
14. **b:** Partition $\{1, 2, 3\}$ into non-empty unlabelled groups: (i) $\{1,2,3\}$ (1 way), (ii) $\{1,2\}, \{3\}$ or $\{1,3\}, \{2\}$ or $\{2,3\}, \{1\}$ (3 ways), (iii) $\{1\}, \{2\}, \{3\}$ (1 way). Total $= 1 + 3 + 1 = 5$ equivalence relations.
15. **b:** Using the island shortcut on $\{1, 2, 3, 4\}$: $(1, 2)$ and $(2, 3)$ merge into island $\{1, 2, 3\}$ (size $3$), while $4$ stays alone as $\{4\}$ (size $1$). Full equivalence relation needs $3^2 + 1^2 = 10$ elements. Since $R$ already contains $3$ elements ($(1, 2), (2, 3), (3, 3)$), minimum elements to add $= 10 - 3 = 7$ (specifically $(1, 1), (2, 2), (4, 4), (2, 1), (3, 2), (1, 3), (3, 1)$).

---

## Topic 1.4: Functions, Domain, Range, Types of Functions (One-One, Many-One, Into, Onto) and Counting Functions

### Full Detailed Explanation

#### Everyday Intuition
Think of a **function** as a strict **vending machine** (or an Aadhaar-like ID system):
- Every valid input button (element of set $A$, the **domain**) MUST produce **EXACTLY ONE** output item (element of set $B$, the **co-domain**).
- If pressing button "$2$" gave **nothing**, it's broken (not a function).
- If pressing button "$2$" randomly gave **both** a cookie and a chip packet, it's broken (not a function).
- However, pressing button "$1$" and button "$2$" and getting the **same** kind of cookie IS completely allowed (that is a **many-one** function)!

Now label the machine using two quick yes/no questions:
1. **Do different inputs always give different outputs?**
   - Yes $\implies$ **One-One (Injective)**.
   - No (two different inputs share an output) $\implies$ **Many-One**.
2. **Is every possible item in the co-domain $B$ actually reachable (no unused item left over in $B$)?**
   - Yes ($\text{Range} = \text{Co-domain}$) $\implies$ **Onto (Surjective)**.
   - No (at least one item in $B$ has no arrow pointing to it) $\implies$ **Into**.

A function that is **both One-One AND Onto** pairs inputs and outputs perfectly 1-to-1 with zero leftovers—it is called a **Bijective** function!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Four Types of Functions: One-One, Many-One, Into, Onto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u1t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u1t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ad-u1t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ar-u1t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="233" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">All Four Function Types (Domain A → Co-domain B)</text>

  <!-- Panel 1: One-One Onto (Bijective) -->
  <text x="86" y="50" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">One-One &amp; Onto</text>
  <text x="86" y="62" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(Bijective)</text>
  <ellipse cx="46" cy="136" rx="22" ry="56" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.4"/>
  <ellipse cx="126" cy="136" rx="22" ry="56" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.4"/>
  <circle cx="46" cy="108" r="3" fill="currentColor"/><circle cx="46" cy="136" r="3" fill="currentColor"/><circle cx="46" cy="164" r="3" fill="currentColor"/>
  <circle cx="126" cy="108" r="3" fill="currentColor"/><circle cx="126" cy="136" r="3" fill="currentColor"/><circle cx="126" cy="164" r="3" fill="currentColor"/>
  <line x1="50" y1="108" x2="120" y2="108" stroke="#0F9D58" stroke-width="1.5" marker-end="url(#ag-u1t4)"/>
  <line x1="50" y1="136" x2="120" y2="136" stroke="#0F9D58" stroke-width="1.5" marker-end="url(#ag-u1t4)"/>
  <line x1="50" y1="164" x2="120" y2="164" stroke="#0F9D58" stroke-width="1.5" marker-end="url(#ag-u1t4)"/>
  <text x="86" y="212" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">|A| = |B| required</text>

  <!-- Panel 2: One-One Into -->
  <text x="242" y="50" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">One-One &amp; Into</text>
  <text x="242" y="62" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(Injective, Not Onto)</text>
  <ellipse cx="202" cy="136" rx="22" ry="56" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.4"/>
  <ellipse cx="282" cy="136" rx="22" ry="56" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.4"/>
  <circle cx="202" cy="116" r="3" fill="currentColor"/><circle cx="202" cy="154" r="3" fill="currentColor"/>
  <circle cx="282" cy="108" r="3" fill="currentColor"/><circle cx="282" cy="136" r="3" fill="currentColor"/><circle cx="282" cy="166" r="3" fill="#DC2626"/>
  <line x1="206" y1="116" x2="276" y2="108" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u1t4)"/>
  <line x1="206" y1="154" x2="276" y2="136" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u1t4)"/>
  <text x="242" y="212" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#DC2626">Bottom dot unused</text>

  <!-- Panel 3: Many-One Onto -->
  <text x="398" y="50" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">Many-One &amp; Onto</text>
  <text x="398" y="62" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(Surjective, Not 1-1)</text>
  <ellipse cx="358" cy="136" rx="22" ry="56" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.4"/>
  <ellipse cx="438" cy="136" rx="22" ry="56" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.4"/>
  <circle cx="358" cy="108" r="3" fill="currentColor"/><circle cx="358" cy="136" r="3" fill="currentColor"/><circle cx="358" cy="164" r="3" fill="currentColor"/>
  <circle cx="438" cy="118" r="3" fill="currentColor"/><circle cx="438" cy="158" r="3" fill="currentColor"/>
  <line x1="362" y1="108" x2="432" y2="117" stroke="#B8860B" stroke-width="1.5" marker-end="url(#ad-u1t4)"/>
  <line x1="362" y1="136" x2="432" y2="119" stroke="#B8860B" stroke-width="1.5" marker-end="url(#ad-u1t4)"/>
  <line x1="362" y1="164" x2="432" y2="158" stroke="#B8860B" stroke-width="1.5" marker-end="url(#ad-u1t4)"/>
  <text x="398" y="212" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">2 arrows meet; all hit</text>

  <!-- Panel 4: Many-One Into -->
  <text x="554" y="50" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">Many-One &amp; Into</text>
  <text x="554" y="62" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(Neither 1-1 nor Onto)</text>
  <ellipse cx="514" cy="136" rx="22" ry="56" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1.4"/>
  <ellipse cx="594" cy="136" rx="22" ry="56" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1.4"/>
  <circle cx="514" cy="108" r="3" fill="currentColor"/><circle cx="514" cy="136" r="3" fill="currentColor"/><circle cx="514" cy="164" r="3" fill="currentColor"/>
  <circle cx="594" cy="108" r="3" fill="currentColor"/><circle cx="594" cy="136" r="3" fill="currentColor"/><circle cx="594" cy="166" r="3" fill="#DC2626"/>
  <line x1="518" y1="108" x2="588" y2="108" stroke="#DC2626" stroke-width="1.5" marker-end="url(#ar-u1t4)"/>
  <line x1="518" y1="136" x2="588" y2="110" stroke="#DC2626" stroke-width="1.5" marker-end="url(#ar-u1t4)"/>
  <line x1="518" y1="164" x2="588" y2="136" stroke="#DC2626" stroke-width="1.5" marker-end="url(#ar-u1t4)"/>
  <text x="554" y="212" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#DC2626">Clash + unused dot</text>
</svg>

1. **Formal Definition of a Function ($f : A \to B$):**
   - A relation $f$ from non-empty set $A$ to non-empty set $B$ is a **function** if **every** element $x \in A$ has a **unique** image $y = f(x) \in B$.
   - **Domain:** All of $A$. **Co-domain:** All of $B$. **Range:** $f(A) = \{f(x) : x \in A\} \subseteq B$.
   - **Vertical Line Test (on a graph):** A curve represents a function iff **no vertical line cuts the curve more than once**.

2. **Finding Domain of a Real Function (The Golden Restrictions!):**
   - **Denominator:** $\frac{1}{g(x)}$ requires $g(x) \neq 0$.
   - **Even root (square root):** $\sqrt{g(x)}$ requires $g(x) \ge 0$ (and $\frac{1}{\sqrt{g(x)}}$ requires $g(x) > 0$).
   - **Logarithm:** $\log_{b}(g(x))$ requires $g(x) > 0$, $b > 0$, and $b \neq 1$.
   - **Inverse sine/cosine:** $\sin^{-1}(g(x))$ or $\cos^{-1}(g(x))$ requires $-1 \le g(x) \le 1$.
   - **Combined functions:** Domain of $f(x) + g(x)$, $f(x) \cdot g(x)$, or $\frac{f(x)}{g(x)}$ is $D_f \cap D_g$ (also excluding zeros of $g(x)$ for division).

3. **Finding Range (Building from Class 10 Quadratic Discriminant!):**
   - **Bounded trig method:** Start from $-1 \le \sin \theta \le 1$ (or $-\sqrt{a^2+b^2} \le a\sin\theta + b\cos\theta \le \sqrt{a^2+b^2}$) and build $f(\theta)$ step by step.
   - **Quadratic-in-$x$ method (for rational functions $y = \frac{ax^2+bx+c}{px^2+qx+r}$):** Cross-multiply to form a quadratic equation in $x$, and use the Class 10 condition that real roots exist $\iff$ **Discriminant $D \ge 0$**! (Also check the special case where the $x^2$ coefficient becomes $0$ separately!)

4. **Testing One-One (Injective) vs Many-One:**
   - **Algebraic test:** Assume $f(x_1) = f(x_2)$. If this **always** forces $x_1 = x_2$, then $f$ is **one-one**. If you find even ONE pair $x_1 \neq x_2$ with $f(x_1) = f(x_2)$, it is **many-one**.
   - **Horizontal Line Test:** A function is one-one iff **no horizontal line cuts its graph more than once**.
   - **Monotonicity shortcut (also used later in Calculus):** If a function is strictly increasing or strictly decreasing on its entire domain, it is automatically **one-one**!
   - **Even function trap:** If $f(-x) = f(x)$ on a symmetric domain (like $x^2$, $|x|$, $\cos x$), it is **always many-one** (because $f(1) = f(-1)$)!

5. **Testing Onto (Surjective) vs Into:**
   - Simply find the **Range** of $f$ and compare with the **given Co-domain $B$**.
   - If $\text{Range} = B \implies$ **Onto**.
   - If $\text{Range} \subsetneq B$ (even a single element of $B$ is missed!) $\implies$ **Into**.

6. **Counting Functions from Finite Set $A$ ($n(A) = m$) to Finite Set $B$ ($n(B) = n$):**
   - **Total functions:** Each of the $m$ elements in $A$ independently picks any of the $n$ elements in $B \implies n^m$.
   - **One-one (injective) functions:**
     - If $m > n$: **0** (Pigeonhole principle—you can't put 5 pigeons in 4 holes without sharing!).
     - If $m \le n$: First input has $n$ choices, second has $n - 1$, $\dots$, $m$-th has $n - m + 1 \implies {}^nP_m = \frac{n!}{(n-m)!}$.
   - **Onto (surjective) functions:**
     - If $m < n$: **0** (not enough arrows to touch every element of $B$!).
     - If $m = n$: $n!$ (every onto function is also one-one, i.e., bijective!).
     - If $m \ge n$ (Inclusion–Exclusion Formula):
       $$\text{Onto} = n^m - {}^nC_1 (n-1)^m + {}^nC_2 (n-2)^m - \dots + (-1)^{n-1} {}^nC_{n-1} (1)^m$$
     - Special fast case ($n = 2$, $m \ge 2$): $2^m - 2$ (all functions except the $2$ constant functions!).
   - **Many-one functions:** $\text{Total} - \text{One-One} = n^m - {}^nP_m$.
   - **Bijective functions:** $n!$ if $m = n$, otherwise $0$.

#### Formulas, Symbols & Conditions
- Total functions $f : A \to B$ ($n(A) = m,\ n(B) = n$):
$$n^m$$
- One-one functions $f : A \to B$:
$${}^nP_m = \frac{n!}{(n-m)!} \quad (m \le n), \qquad 0 \quad (m > n)$$
- Onto functions $f : A \to B$ ($m \ge n$):
$$\sum_{r=0}^{n-1} (-1)^r {}^nC_r (n - r)^m$$
- Bijective functions $f : A \to B$:
$$n! \quad (m = n), \qquad 0 \quad (m \neq n)$$
- Domain check for $\log_b(g(x))$: $g(x) > 0$, $b > 0$, $b \neq 1$.
- Domain check for $\sqrt{g(x)}$: $g(x) \ge 0$.
- Absolute value reminder: $|x| = x$ if $x \ge 0$, and $|x| = -x$ if $x < 0$.

#### Common Mistakes & Traps
- **Trap 1 (Confusing $m^n$ with $n^m$):** Total functions from $A$ ($m$) to $B$ ($n$) is $(\text{co-domain})^{(\text{domain})} = n^m$, **NOT** $m^n$! Say aloud: "Choices raised to the power of inputs."
- **Trap 2 (Changing domain/co-domain changes type!):** $f(x) = x^2$ is **many-one into** from $\mathbb{R} \to \mathbb{R}$, **one-one into** from $[0, \infty) \to \mathbb{R}$, and **bijective** from $[0, \infty) \to [0, \infty)$! Always read the exact domain and co-domain printed in the question!
- **Trap 3 (Forgetting $y$-value where $x^2$-coefficient vanishes in $D \ge 0$):** In $y = \frac{x + 2}{x^2 - 1}$, when $y = 0$ the equation is linear ($x + 2 = 0 \implies x = -2$), so test $y = 0$ separately!
- **Trap 4 (Not excluding $\log$ base $= 1$):** Always check all **three** conditions for $\log_b(g(x))$. Students routinely forget $b \neq 1$.

#### JEE Main Speed Shortcuts
- **Quick One-One Disproof:** Plug in $x = 1$ and $x = -1$ (or find two roots of $f(x) = 0$!). If $f(x) = 0$ has $2$ distinct real roots, $f$ is **instantaneously many-one**!
- **Onto to 2 elements:** Whenever $|B| = 2$, onto functions $= 2^{|A|} - 2$ (works in 2 seconds!).
- **Bounded denominator shortcut:** For $f(x) = \frac{1}{k - \sin(mx)}$ (where $k > 1$), minimum is $\frac{1}{k+1}$ and maximum is $\frac{1}{k-1}$ directly (since $-1 \le \sin(mx) \le 1$).

---

### Solved Examples (Topic 1.4)

#### Example 1 (Basic Foundation)
**Question:** Let $A = \{1, 2, 3\}$ and $B = \{a, b\}$. Find (i) total functions, (ii) one-one functions, (iii) onto functions, and (iv) many-one functions from $A$ to $B$.
**Solution:**
- Step 1: $m = n(A) = 3$, $n = n(B) = 2$.
- Step 2: (i) Total functions $= n^m = 2^3 = 8$.
- Step 3: (ii) One-one functions $= 0$ (since $m = 3 > n = 2$).
- Step 4: (iii) Onto functions $= 2^3 - 2 = 6$.
- Step 5: (iv) Many-one functions $= 8 - 0 = 8$.

#### Example 2 (Basic Foundation)
**Question:** Find the domain of $f(x) = \sqrt{x - 2} + \frac{1}{\sqrt{5 - x}}$.
**Solution:**
- Step 1: For $\sqrt{x - 2}$, we need $x - 2 \ge 0 \implies x \ge 2$.
- Step 2: For $\frac{1}{\sqrt{5 - x}}$, we need $5 - x > 0 \implies x < 5$ (strictly greater than $0$ because it is in the denominator!).
- Step 3: Take the intersection: $x \in [2, 5)$.

#### Example 3 (Application)
**Question:** Check whether $f : \mathbb{R} \to \mathbb{R}$ defined by $f(x) = 3x - 7$ is bijective.
**Solution:**
- Step 1: **One-one:** Suppose $f(x_1) = f(x_2) \implies 3x_1 - 7 = 3x_2 - 7 \implies 3x_1 = 3x_2 \implies x_1 = x_2$. So $f$ is **one-one**.
- Step 2: **Onto:** Let $y \in \mathbb{R}$ be any co-domain value. Solve $3x - 7 = y \implies x = \frac{y + 7}{3}$. Since this is a valid real number for every $y \in \mathbb{R}$ and $f\left(\frac{y+7}{3}\right) = y$, Range $= \mathbb{R} =$ Co-domain. So $f$ is **onto**.
- Conclusion: $f$ is **bijective**.

#### Example 4 (Application)
**Question:** Find the range of $f(x) = \frac{x^2 + x + 1}{x^2 - x + 1}$ for $x \in \mathbb{R}$.
**Solution:**
- Step 1: Notice the denominator has $D = (-1)^2 - 4(1)(1) = -3 < 0$, so it is never $0$.
- Step 2: Set $y = \frac{x^2 + x + 1}{x^2 - x + 1} \implies (y - 1)x^2 - (y + 1)x + (y - 1) = 0$.
- Step 3: Check $y = 1$: $-2x = 0 \implies x = 0$ (valid! So $y = 1$ IS in the range).
- Step 4: For $y \neq 1$, real $x$ requires $D \ge 0$:
  $$(y + 1)^2 - 4(y - 1)^2 \ge 0 \implies (3y - 1)(y - 3) \le 0 \implies \frac{1}{3} \le y \le 3$$
- Step 5: Including $y = 1$ gives Range $= \left[\frac{1}{3}, 3\right]$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $A = \{1, 2, 3, 4\}$ and $B = \{1, 2, 3\}$. Find the number of onto functions from $A$ to $B$.
**Solution:**
- Step 1: Given $m = 4, n = 3$.
- Step 2: Use inclusion–exclusion:
  $$\text{Onto} = 3^4 - {}^3C_1(2^4) + {}^3C_2(1^4) = 81 - 3(16) + 3(1) = 81 - 48 + 3 = 36$$
- Step 3: Double-check by grouping! To hit all $3$ elements from $4$ inputs, the input counts must be $(2, 1, 1)$. Choose which element of $B$ gets $2$ inputs ($3$ ways), pick which $2$ inputs map to it (${}^4C_2 = 6$ ways), assign the remaining $2$ inputs to the remaining $2$ outputs ($2! = 2$ ways): $3 \times 6 \times 2 = 36$. Exact match!

---

### Try These (Topic 1.4)

1. **[Conceptual]** If $n(A) = 4$ and $n(B) = 3$, the total number of functions from $A$ to $B$ is:
a) $64$
b) $81$
c) $12$
d) $24$

2. **[Conceptual]** Which of the following relations from $A = \{1, 2, 3\}$ to $B = \{4, 5\}$ is a **function**?
a) $\{(1, 4), (2, 5)\}$
b) $\{(1, 4), (1, 5), (2, 4), (3, 5)\}$
c) $\{(1, 4), (2, 4), (3, 5)\}$
d) $\{(1, 4), (2, 5), (3, 4), (3, 5)\}$

3. **[Conceptual]** The domain of $f(x) = \frac{1}{\sqrt{9 - x^2}}$ is:
a) $[-3, 3]$
b) $(-3, 3)$
c) $(-\infty, -3) \cup (3, \infty)$
d) $\mathbb{R} - \{-3, 3\}$

4. **[Conceptual]** The function $f : \mathbb{R} \to \mathbb{R}$ defined by $f(x) = x^2 + 1$ is:
a) One-one and onto
b) One-one and into
c) Many-one and onto
d) Many-one and into

5. **[Conceptual]** The number of bijective functions from $\{1, 2, 3, 4, 5\}$ to $\{a, b, c, d, e\}$ is:
a) $25$
b) $120$
c) $5^5$
d) $60$

6. **[Conceptual]** The range of $f(x) = 5 - 3\cos(2x)$ for $x \in \mathbb{R}$ is:
a) $[2, 8]$
b) $[-3, 3]$
c) $[-8, 8]$
d) $[0, 8]$

7. **[Conceptual]** The domain of $f(x) = \log_{e}(x^2 - 5x + 6)$ is:
a) $[2, 3]$
b) $(2, 3)$
c) $(-\infty, 2) \cup (3, \infty)$
d) $(-\infty, 2] \cup [3, \infty)$

8. **[Conceptual]** If $n(A) = 3$ and $n(B) = 5$, the number of **one-one** functions from $A$ to $B$ is:
a) $125$
b) $60$
c) $10$
d) $0$

9. **[Conceptual]** If $f : [0, \infty) \to [0, \infty)$ is defined by $f(x) = x^2$, then $f$ is:
a) Many-one and onto
b) One-one and into
c) Bijective (both one-one and onto)
d) Neither one-one nor onto

10. **[Conceptual]** The range of $f(x) = \frac{|x - 4|}{x - 4}$ ($x \neq 4$) is:
a) $\mathbb{R}$
b) $\{-1, 0, 1\}$
c) $\{-1, 1\}$
d) $[0, \infty)$

11. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Consider two sets $A = \{x \in \mathbb{Z} : |(|x - 3| - 3)| \le 1\}$ and $B = \left\{x \in \mathbb{R} - \{1, 2\} : \frac{(x - 2)(x - 4)}{x - 1} \log_e(|x - 2|) = 0\right\}$. Then the number of **onto** functions $f : A \to B$ is equal to:
a) $32$
b) $79$
c) $62$
d) $81$

12. **[JEE Main 2024 Jan — 27 Jan Shift 1]** The function $f : \mathbb{N} - \{1\} \to \mathbb{N}$ defined by $f(n) =$ the highest prime factor of $n$, is:
a) both one-one and onto
b) one-one only
c) onto only
d) neither one-one nor onto

13. **[JEE Main 2024 Apr — 05 Apr Shift 1]** Let $A = \{1, 3, 7, 9, 11\}$ and $B = \{2, 4, 5, 7, 8, 10, 12\}$. Then the total number of one-one maps $f : A \to B$ such that $f(1) + f(3) = 14$ is:
a) $480$
b) $240$
c) $120$
d) $180$

14. **[JEE Main 2024 Apr — 06 Apr Shift 2]** Let $f(x) = \frac{1}{7 - \sin 5x}$ be a function defined on $\mathbb{R}$. Then the range of $f(x)$ is equal to:
a) $\left[\frac{1}{7}, \frac{1}{6}\right]$
b) $\left[\frac{1}{8}, \frac{1}{5}\right]$
c) $\left[\frac{1}{7}, \frac{1}{5}\right]$
d) $\left[\frac{1}{8}, \frac{1}{6}\right]$

15. **[JEE Main 2025 Jan]** Let $A = \{1, 2, 3, 4\}$ and $B = \{1, 4, 9, 16\}$. Then the number of **many-one** functions $f : A \to B$ such that $1 \in f(A)$ is equal to:
a) $151$
b) $139$
c) $163$
d) $127$

### Answer Key (Topic 1.4)

1. b
2. c
3. b
4. d
5. b
6. a
7. c
8. b
9. c
10. c
11. c
12. d
13. b
14. d
15. a

### Step-by-Step Solutions (Topic 1.4)

1. **b:** Choices raised to the power of inputs: $n^m = 3^4 = 81$.
2. **c:** In (a), element $3$ has no output. In (b), element $1$ has two outputs. In (d), element $3$ has two outputs. Only (c) assigns every element of $A$ a unique output in $B$.
3. **b:** We need $9 - x^2 > 0$ (strictly positive inside a denominator root) $\implies x^2 < 9 \implies -3 < x < 3$, i.e., $(-3, 3)$.
4. **d:** $f(-2) = 5 = f(2)$, so it is **many-one**. Also $x^2 + 1 \ge 1$, so negative numbers (and $0$) are not in the range; hence it is **into**.
5. **b:** Both sets have size $5$, so bijective functions $= 5! = 120$.
6. **a:** $-1 \le \cos(2x) \le 1 \implies -3 \le -3\cos(2x) \le 3 \implies 2 \le 5 - 3\cos(2x) \le 8$. Range is $[2, 8]$.
7. **c:** Argument of $\log$ must be strictly positive: $x^2 - 5x + 6 > 0 \implies (x - 2)(x - 3) > 0 \implies x \in (-\infty, 2) \cup (3, \infty)$.
8. **b:** First input has $5$ choices, second has $4$, third has $3$: ${}^5P_3 = 5 \times 4 \times 3 = 60$.
9. **c:** Restricted to non-negative reals: $x_1^2 = x_2^2$ with $x_1, x_2 \ge 0 \implies x_1 = x_2$ (one-one). And every $y \ge 0$ has pre-image $x = \sqrt{y} \ge 0$ (onto). Hence bijective!
10. **c:** If $x > 4$, $|x - 4| = x - 4$, so $f(x) = 1$. If $x < 4$, $|x - 4| = -(x - 4)$, so $f(x) = -1$. Range is $\{-1, 1\}$.
11. **c:** For $A$: $||x - 3| - 3| \le 1 \implies -1 \le |x - 3| - 3 \le 1 \implies 2 \le |x - 3| \le 4$. If $x \ge 3$: $5 \le x \le 7 \implies \{5, 6, 7\}$. If $x < 3$: $-1 \le x \le 1 \implies \{-1, 0, 1\}$. So $|A| = 6$. For $B$: either $(x - 2)(x - 4) = 0$ (giving $x = 4$ since $x \neq 2$), or $\log_e(|x - 2|) = 0 \implies |x - 2| = 1 \implies x = 3$ (since $x \neq 1$). So $B = \{3, 4\}$, $|B| = 2$. Onto functions $A \to B = 2^6 - 2 = 62$.
12. **d:** $f(2) = 2$ and $f(4) = 2$ (same output for different inputs $\implies$ **many-one**). Also $4$ is not prime, so no integer can have highest prime factor $4$ ($\implies$ **into**). Thus neither one-one nor onto.
13. **b:** Pairs $(f(1), f(3))$ from $B = \{2, 4, 5, 7, 8, 10, 12\}$ summing to $14$ (distinct because $f$ is one-one): $(2, 12), (12, 2), (4, 10), (10, 4)$ — **$4$ ways**. (Note $(7, 7)$ is forbidden because $f$ is one-one!) After fixing $f(1)$ and $f(3)$, the remaining $3$ elements $\{7, 9, 11\}$ map injectively into the remaining $5$ elements of $B$ in $5 \times 4 \times 3 = 60$ ways. Total $= 4 \times 60 = 240$.
14. **d:** $-1 \le \sin(5x) \le 1 \implies 6 \le 7 - \sin(5x) \le 8$. Taking reciprocals flips inequalities: $\frac{1}{8} \le \frac{1}{7 - \sin(5x)} \le \frac{1}{6}$, so range is $\left[\frac{1}{8}, \frac{1}{6}\right]$.
15. **a:** Total functions $= 4^4 = 256$. One-one functions $= 4! = 24$. So total **many-one** functions $= 256 - 24 = 232$. Now count functions where $1 \notin f(A)$: each of the $4$ inputs maps to $\{4, 9, 16\}$ ($3$ choices), giving $3^4 = 81$ functions—and because $4 > 3$, **every one of those $81$ is automatically many-one!** Therefore, many-one functions with $1 \in f(A) = 232 - 81 = 151$.

---

## Topic 1.5: Composition of Functions, Invertible Functions and Functional Equations Basics

### Full Detailed Explanation

#### Everyday Intuition
Imagine a juice factory with two machines connected in a line:
- **Machine $g$ (Peeler & Juicer):** takes an orange $x$ and turns it into raw juice $g(x)$.
- **Machine $f$ (Bottle & Label):** takes raw juice $u$ and turns it into a sealed bottle $f(u)$.

When you feed an orange $x$ into Machine $g$ **first**, and then feed its output directly into Machine $f$, the combined process is called the **composition** $(f \circ g)(x) = f(g(x))$.
Read "$f \circ g$" from **RIGHT to LEFT**: **$g$ acts FIRST, then $f$ acts on $g$'s result!** Notice that switching the order ($g \circ f$: trying to put a whole unpeeled orange into the bottling machine first!) usually gives a completely different result—or does not even work!

And if you ever build a **"reverse machine" $f^{-1}$** that completely undoes $f$ (returning you back to your exact original input $x$), that reverse machine exists **only when $f$ is bijective** (both one-one and onto)!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 205" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Function Composition Pipeline f of g and Inverse Map" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u1t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u1t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ar-u1t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="193" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Composition Pipeline: (f ∘ g)(x) = f(g(x)) — Read Right to Left!</text>

  <!-- Three set bubbles -->
  <ellipse cx="105" cy="108" rx="52" ry="44" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.7"/>
  <text x="105" y="103" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">Set A</text>
  <text x="105" y="121" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">input x</text>

  <ellipse cx="320" cy="108" rx="64" ry="44" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.7"/>
  <text x="320" y="103" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#B8860B">Set B</text>
  <text x="320" y="121" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">u = g(x) ∈ Dom(f)</text>

  <ellipse cx="535" cy="108" rx="52" ry="44" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.7"/>
  <text x="535" y="103" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">Set C</text>
  <text x="535" y="121" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">f(g(x))</text>

  <!-- Forward arrows -->
  <line x1="160" y1="98" x2="252" y2="98" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u1t5)"/>
  <text x="206" y="88" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">g (1st)</text>

  <line x1="387" y1="98" x2="479" y2="98" stroke="#0F9D58" stroke-width="2" marker-end="url(#ag-u1t5)"/>
  <text x="433" y="88" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">f (2nd)</text>

  <!-- Combined arc below -->
  <path d="M 110 155 Q 320 198 528 155" fill="none" stroke="#DC2626" stroke-width="1.9" marker-end="url(#ar-u1t5)"/>
  <text x="320" y="188" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">Composite function: f ∘ g : A → C (requires Range(g) ⊆ Domain(f))</text>
</svg>

1. **Definition of Composition ($f \circ g$):**
   - If $g : A \to B$ and $f : B \to C$, the composite function $f \circ g : A \to C$ is defined by $(f \circ g)(x) = f(g(x))$ for every $x \in A$.
   - For real functions where $B$ isn't pre-matched, the **Domain of $f \circ g$** is:
     $$\text{Dom}(f \circ g) = \{x \in \text{Dom}(g) : g(x) \in \text{Dom}(f)\}$$
   - That means **check TWO conditions**: (1) $x$ must be valid inside $g$, AND (2) the output $g(x)$ must be valid inside $f$!

2. **Key Properties of Composition:**
   - **NOT Commutative in general:** $f \circ g \neq g \circ f$ (for example, $(x + 1)^2 \neq x^2 + 1$).
   - **Associative:** $(f \circ g) \circ h = f \circ (g \circ h)$ always holds whenever defined.
   - **Identity Function ($I(x) = x$):** $f \circ I = I \circ f = f$.
   - **Injection/Surjection Properties:**
     - If $f$ and $g$ are both one-one $\implies f \circ g$ is one-one.
     - If $f$ and $g$ are both onto $\implies f \circ g$ is onto.
     - If $f$ and $g$ are both bijective $\implies f \circ g$ is bijective.
     - Reverse rule: if $f \circ g$ is **one-one**, then the *inner* function $g$ MUST be one-one! If $f \circ g$ is **onto**, then the *outer* function $f$ MUST be onto!

3. **Invertible Functions ($f^{-1}$):**
   - A function $f : A \to B$ is **invertible** if there exists $g : B \to A$ such that $g(f(x)) = x$ for all $x \in A$ and $f(g(y)) = y$ for all $y \in B$. We write $g = f^{-1}$.
   - **Fundamental Theorem:** $f$ is invertible $\iff$ **$f$ is Bijective** (both one-one AND onto).
   - **How to find $f^{-1}(x)$:** Write $y = f(x)$, solve algebraically for $x$ in terms of $y$, and finally swap $x \leftrightarrow y$.
   - **Socks-and-Shoes Rule (Inverse of Composition):**
     $$(f \circ g)^{-1} = g^{-1} \circ f^{-1}$$
     (Just like taking off shoes and socks reverses the order of putting them on!)
   - **Self-inverse (Involution):** If $f(f(x)) = x$, then $f^{-1} = f$! In particular, for any linear-fractional function $f(x) = \frac{ax + b}{cx - a}$, $f(f(x)) = x$ automatically! (Notice the $x$ coefficient in numerator is $+a$ and the constant in denominator is $-a$!)

4. **Simple Substitution Trick for JEE Functional Equations:**
   - Whenever you see $a f(x) + b f\left(\frac{k}{x}\right) = h(x)$ (with $a \neq \pm b$), replace $x$ by $\frac{k}{x}$ to get a **second linear equation** in the two unknowns $f(x)$ and $f\left(\frac{k}{x}\right)$! Solve it just like Class 10 simultaneous linear equations!
   - For $f(x + y) = f(x) + f(y)$: think $f(x) = cx$ (on $\mathbb{N}$ or continuous on $\mathbb{R}$).
   - For $f(x + y) = f(x) f(y)$: think $f(x) = a^x$ (with $a = f(1) > 0$).

#### Formulas, Symbols & Conditions
- Composite function:
$$(f \circ g)(x) = f(g(x))$$
- Domain condition: $x \in \text{Dom}(g)$ **AND** $g(x) \in \text{Dom}(f)$.
- Inverse composition rule (when $f, g$ are bijective):
$$(f \circ g)^{-1} = g^{-1} \circ f^{-1}$$
- Self-inverse linear fractional shortcut ($c \neq 0,\ a^2 + bc \neq 0$):
$$f(x) = \frac{ax + b}{cx - a} \implies f(f(x)) = x$$
- Note: $f^{-1}(x)$ means the **inverse function**, NOT the reciprocal $\frac{1}{f(x)}$!

#### Common Mistakes & Traps
- **Trap 1 (Reversing the order):** Reading $(f \circ g)(x)$ as $g(f(x))$. Always apply the **right-side** function first: $f(g(x))$.
- **Trap 2 (Forgetting $\text{Dom}(g)$ when computing $\text{Dom}(f \circ g)$):** Suppose $g(x) = \sqrt{x}$ and $f(x) = x^2$. Even though $(f \circ g)(x) = (\sqrt{x})^2$ simplifies algebraically to $x$, its domain is **$[0, \infty)$**, NOT $\mathbb{R}$! Never simplify *before* finding the domain!
- **Trap 3 (Confusing $f^{-1}(x)$ with $(f(x))^{-1}$):** $(f(x))^{-1} = \frac{1}{f(x)}$ is the reciprocal; $f^{-1}(x)$ is the inverse function where $f(f^{-1}(x)) = x$.
- **Trap 4 (Forgetting the order flip in $(f \circ g)^{-1}$):** $(f \circ g)^{-1}$ equals $g^{-1} \circ f^{-1}$, NOT $f^{-1} \circ g^{-1}$.

#### JEE Main Speed Shortcuts
- **Instant $f(f(x)) = x$ check:** For $f(x) = \frac{ax + b}{cx + d}$, check if **$a + d = 0$** (sum of main diagonal coefficients equals zero!). If so, $f(f(x)) = x$ immediately—saving a full minute of fraction algebra!
- **Direct substitution for $f(g(x))$ values:** If asked for $f(0)$ when given $f(g(x))$, do NOT waste time finding the formula for $f(t)$—just solve $g(x) = 0$ for $x$ and plug that $x$ into the right-hand side!
- **Pair-sum trick for $a f(x) + b f(k/x) = h(x)$:** If the question asks for $f(u) + f(v)$ where $uv = k$, just plug $x = u$ and $x = v$ and **add the two equations**!

---

### Solved Examples (Topic 1.5)

#### Example 1 (Basic Foundation)
**Question:** Let $f(x) = 2x + 3$ and $g(x) = x^2 - 1$. Find $(f \circ g)(x)$, $(g \circ f)(x)$, and verify whether $f \circ g = g \circ f$.
**Solution:**
- Step 1: $(f \circ g)(x) = f(g(x)) = f(x^2 - 1) = 2(x^2 - 1) + 3 = 2x^2 + 1$.
- Step 2: $(g \circ f)(x) = g(f(x)) = g(2x + 3) = (2x + 3)^2 - 1 = 4x^2 + 12x + 8$.
- Step 3: Clearly $2x^2 + 1 \neq 4x^2 + 12x + 8$, so $f \circ g \neq g \circ f$.

#### Example 2 (Basic Foundation)
**Question:** Find the inverse $f^{-1}(x)$ of the bijective function $f : \mathbb{R} \to \mathbb{R}$ given by $f(x) = \frac{3x - 5}{2}$.
**Solution:**
- Step 1: Set $y = \frac{3x - 5}{2}$.
- Step 2: Solve for $x$: $2y = 3x - 5 \implies 3x = 2y + 5 \implies x = \frac{2y + 5}{3}$.
- Step 3: Swap $x$ and $y$: $f^{-1}(x) = \frac{2x + 5}{3}$.
- Step 4: Quick check: $f(f^{-1}(x)) = \frac{3\left(\frac{2x+5}{3}\right) - 5}{2} = \frac{2x}{2} = x$. Exact!

#### Example 3 (Application)
**Question:** If $f(x) = \frac{1}{x - 1}$ and $g(x) = \sqrt{x}$, find the domain of $(f \circ g)(x)$.
**Solution:**
- Step 1: Condition 1 ($x \in \text{Dom}(g)$): $\sqrt{x}$ requires $x \ge 0$.
- Step 2: Condition 2 ($g(x) \in \text{Dom}(f)$): $f$ forbids input $1$, so $g(x) \neq 1 \implies \sqrt{x} \neq 1 \implies x \neq 1$.
- Step 3: Combining both conditions: $\text{Dom}(f \circ g) = [0, \infty) - \{1\}$.

#### Example 4 (Application)
**Question:** If $f(x) = \frac{x + 2}{3x - 1}$ ($x \neq \frac{1}{3}$), compute $f(f(f(5)))$.
**Solution:**
- Step 1: Check the diagonal sum $a + d$ for $f(x) = \frac{1\cdot x + 2}{3x + (-1)}$: $a + d = 1 + (-1) = 0$!
- Step 2: Therefore $f$ is self-inverse: $f(f(x)) = x$ for every $x \neq \frac{1}{3}$!
- Step 3: So $f(f(f(5))) = f(5) = \frac{5 + 2}{3(5) - 1} = \frac{7}{14} = \frac{1}{2}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** If $f(x) + 2f\left(\frac{1}{x}\right) = 3x$ for all $x \neq 0$, find $f(2)$.
**Solution:**
- Step 1: Equation (1) at $x = 2$: $f(2) + 2f\left(\frac{1}{2}\right) = 6$.
- Step 2: Equation (2) at $x = \frac{1}{2}$: $f\left(\frac{1}{2}\right) + 2f(2) = \frac{3}{2}$.
- Step 3: Multiply Eq (2) by $2$: $2f\left(\frac{1}{2}\right) + 4f(2) = 3$.
- Step 4: Subtract Eq (1) from this: $3f(2) = 3 - 6 = -3 \implies f(2) = -1$.

---

### Try These (Topic 1.5)

1. **[Conceptual]** If $f(x) = x + 4$ and $g(x) = x^2$, then $(f \circ g)(3)$ equals:
a) $49$
b) $13$
c) $25$
d) $19$

2. **[Conceptual]** If $f(x) = 3x - 2$ and $g(x) = x^2 + 1$, then $(g \circ f)(1)$ equals:
a) $4$
b) $2$
c) $1$
d) $5$

3. **[Conceptual]** If $f(x) = \sqrt{x - 1}$ and $g(x) = x^2$, then the domain of $(g \circ f)(x)$ is:
a) $\mathbb{R}$
b) $(1, \infty)$
c) $[1, \infty)$
d) $[0, \infty)$

4. **[Conceptual]** If $f : \mathbb{R} \to \mathbb{R}$ is defined by $f(x) = 5x + 10$, then $f^{-1}(x)$ equals:
a) $\frac{1}{5x + 10}$
b) $\frac{x - 10}{5}$
c) $\frac{x + 10}{5}$
d) $5x - 10$

5. **[Conceptual]** If $f$ and $g$ are two bijective functions, then $(f \circ g)^{-1}$ is always equal to:
a) $f^{-1} \circ g^{-1}$
b) $g^{-1} \circ f^{-1}$
c) $f \circ g$
d) $\frac{1}{f \circ g}$

6. **[Conceptual]** If $f(x) = \frac{2x + 7}{5x - 2}$ ($x \neq \frac{2}{5}$), then $f(f(x))$ equals:
a) $1$
b) $-x$
c) $x$
d) $2x$

7. **[Conceptual]** If $f(x) = x^3 - 1$ and $f(x)$ is bijective from $\mathbb{R} \to \mathbb{R}$, then $f^{-1}(26)$ equals:
a) $2$
b) $3$
c) $4$
d) $9$

8. **[Conceptual]** Suppose $f \circ g$ is a one-one function. Which statement MUST always be true?
a) $f$ must be one-one
b) $g$ must be one-one
c) Both $f$ and $g$ must be onto
d) $f$ must be bijective

9. **[Conceptual]** If $f(x) = 2x - 1$ and $f(f(x)) = ax + b$, then $a + b$ equals:
a) $1$
b) $2$
c) $3$
d) $7$

10. **[Conceptual]** If $f(x) = \frac{x}{x - 1}$ ($x \neq 1$), then $\underbrace{(f \circ f \circ \dots \circ f)}_{20\text{ times}}(3)$ equals:
a) $3$
b) $\frac{3}{2}$
c) $1$
d) $\frac{2}{3}$

11. **[JEE Main 2024 Jan — 31 Jan Shift 1]** If $f(x) = \frac{4x + 3}{6x - 4}$, $x \neq \frac{2}{3}$, and $(f \circ f)(x) = g(x)$, where $g : \mathbb{R} - \left\{\frac{2}{3}\right\} \to \mathbb{R} - \left\{\frac{2}{3}\right\}$, then $(g \circ g \circ g)(4)$ is equal to:
a) $-\frac{19}{20}$
b) $\frac{19}{20}$
c) $-4$
d) $4$

12. **[JEE Main 2023 Apr — 13 Apr Shift 1]** For $x \ge 0$, two real-valued functions $f$ and $g$ are such that $g(x) = \sqrt{x} + 1$ and $(f \circ g)(x) = x + 3 - \sqrt{x}$. Then $f(0)$ is equal to:
a) $1$
b) $5$
c) $0$
d) $-3$

13. **[JEE Main 2025 Jan]** Let $f(x) = \log_e x$ and $g(x) = \frac{x^4 - 2x^3 + 3x^2 - 2x + 2}{2x^2 - 2x + 1}$. Then the domain of $f \circ g$ is:
a) $[0, \infty)$
b) $[1, \infty)$
c) $(0, \infty)$
d) $\mathbb{R}$

14. **[JEE Main 2025 Apr]** Let $f$ be a function such that $f(x) + 3f\left(\frac{24}{x}\right) = 4x$, $x \neq 0$. Then $f(3) + f(8)$ is equal to:
a) $11$
b) $10$
c) $12$
d) $13$

15. **[JEE Main 2026 Jan — 28 Jan Shift 1]** If $g(x) = 3x^2 + 2x - 3$, $f(0) = -3$, and $4g(f(x)) = 3x^2 - 32x + 72$ (where $f$ is a linear function), then $f(g(2))$ is equal to:
a) $-\frac{7}{2}$
b) $-\frac{25}{6}$
c) $\frac{7}{2}$
d) $\frac{25}{6}$

### Answer Key (Topic 1.5)

1. b
2. b
3. c
4. b
5. b
6. c
7. b
8. b
9. a
10. a
11. d
12. b
13. d
14. a
15. c

### Step-by-Step Solutions (Topic 1.5)

1. **b:** $(f \circ g)(3) = f(g(3)) = f(3^2) = f(9) = 9 + 4 = 13$.
2. **b:** $(g \circ f)(1) = g(f(1)) = g(3(1) - 2) = g(1) = 1^2 + 1 = 2$.
3. **c:** Never simplify $(\sqrt{x - 1})^2 = x - 1$ before checking domain! First $x$ must lie in $\text{Dom}(f)$, which requires $x - 1 \ge 0 \implies x \ge 1$. Since $\text{Dom}(g) = \mathbb{R}$, the domain of $g \circ f$ is $[1, \infty)$.
4. **b:** Set $y = 5x + 10 \implies x = \frac{y - 10}{5}$. Swapping $x$ and $y$ gives $f^{-1}(x) = \frac{x - 10}{5}$.
5. **b:** Socks-and-shoes rule: $(f \circ g)^{-1} = g^{-1} \circ f^{-1}$.
6. **c:** Diagonal sum $a + d = 2 + (-2) = 0$. Therefore $f(f(x)) = x$.
7. **b:** $f^{-1}(26) = x \iff f(x) = 26 \implies x^3 - 1 = 26 \implies x^3 = 27 \implies x = 3$.
8. **b:** Proof by contradiction: if $g(x_1) = g(x_2)$ for $x_1 \neq x_2$, then $f(g(x_1)) = f(g(x_2))$, contradicting that $f \circ g$ is one-one! So $g$ must be one-one.
9. **a:** $f(f(x)) = 2(2x - 1) - 1 = 4x - 3$. Comparing with $ax + b$ gives $a = 4,\ b = -3$, so $a + b = 1$.
10. **a:** Notice diagonal sum $a + d = 1 + (-1) = 0$, so $f(f(x)) = x$! Since $20$ is even, composing $f$ with itself $20$ times equals the identity function $x$. Hence at $x = 3$, the result is $3$.
11. **d:** Check diagonal sum of $f(x) = \frac{4x + 3}{6x - 4}$: $a + d = 4 + (-4) = 0$. Therefore $g(x) = (f \circ f)(x) = x$ for all $x \neq \frac{2}{3}$. Thus $(g \circ g \circ g)(4) = 4$.
12. **b:** Put $t = g(x) = \sqrt{x} + 1$, so $\sqrt{x} = t - 1$ and $x = (t - 1)^2$. Then $f(t) = (t - 1)^2 + 3 - (t - 1) = t^2 - 3t + 5$. Substituting $t = 0$ gives $f(0) = 5$. *(Direct formula works cleanly even though $\sqrt{x} = -1$ isn't real for $x \ge 0$.)*
13. **d:** Domain of $f \circ g$ requires $g(x) > 0$. Denominator: $2x^2 - 2x + 1 = x^2 + (x - 1)^2 > 0$ for all $x \in \mathbb{R}$. Numerator: $x^4 - 2x^3 + 3x^2 - 2x + 2 = x^2(x - 1)^2 + (x - 1)^2 + x^2 + 1 > 0$ for all $x \in \mathbb{R}$. Since both numerator and denominator are strictly positive everywhere, $g(x) > 0$ for all $x \in \mathbb{R}$. Domain is $\mathbb{R}$.
14. **a:** Use the pair-sum shortcut since $3 \times 8 = 24$! Put $x = 3$: $f(3) + 3f(8) = 12$. Put $x = 8$: $f(8) + 3f(3) = 32$. Add both equations: $4(f(3) + f(8)) = 44 \implies f(3) + f(8) = 11$.
15. **c:** Since $4g(f(x))$ is quadratic in $x$ and $g$ is quadratic, $f$ is linear: let $f(x) = ax + b$. Given $f(0) = -3 \implies b = -3$. Then $4g(ax - 3) = 4[3(ax - 3)^2 + 2(ax - 3) - 3] = 4[3a^2x^2 - 16ax + 18] = 12a^2x^2 - 64ax + 72$. Comparing with $3x^2 - 32x + 72$: $12a^2 = 3 \implies a^2 = \frac{1}{4}$, and $-64a = -32 \implies a = \frac{1}{2}$. Thus $f(x) = \frac{x}{2} - 3$. Compute $g(2) = 3(4) + 2(2) - 3 = 13$. Therefore $f(g(2)) = f(13) = \frac{13}{2} - 3 = \frac{7}{2}$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

*(Questions 1–20 are authentic JEE Main 2023–2026 PYQs from `sample_papers_jee` with zero overlap against any Try These section above. Questions 21–40 are JEE Main-level conceptual and speed practice questions.)*

1. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Let $A = \{2, 3, 5, 7, 9\}$. Let $R$ be the relation on $A$ defined by $x R y$ if and only if $2x \le 3y$. Let $l$ be the number of elements in $R$, and $m$ be the minimum number of elements required to be added in $R$ to make it a symmetric relation. Then $l + m$ is equal to:
a) $21$
b) $27$
c) $23$
d) $25$

2. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Let $A = \{-2, -1, 0, 1, 2, 3, 4\}$. Let $R$ be a relation on $A$ defined by $x R y$ if and only if $2x + y \le 2$. Let $l$ be the number of elements in $R$. Let $m$ and $n$ be the minimum number of elements required to be added in $R$ to make it reflexive and symmetric relations respectively. Then $l + m + n$ is equal to:
a) $35$
b) $34$
c) $33$
d) $32$

3. **[JEE Main 2026 Jan — 22 Jan Shift 2]** The number of elements in the relation $R = \{(x, y) : 4x^2 + y^2 < 52,\ x, y \in \mathbb{Z}\}$ is:
a) $77$
b) $67$
c) $86$
d) $89$

4. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Let $R$ be a relation defined on the set $\{1, 2, 3, 4\} \times \{1, 2, 3, 4\}$ by $R = \{((a, b), (c, d)) : 2a + 3b = 3c + 4d\}$. Then the number of elements in $R$ is:
a) $18$
b) $6$
c) $15$
d) $12$

5. **[JEE Main 2025 Apr]** Let $A = \{-2, -1, 0, 1, 2, 3\}$. Let $R$ be a relation on $A$ defined by $x R y$ if and only if $y = \max\{x, 1\}$. Let $l$ be the number of elements in $R$. Let $m$ and $n$ be the minimum number of elements required to be added in $R$ to make it reflexive and symmetric relations, respectively. Then $l + m + n$ is equal to:
a) $12$
b) $11$
c) $13$
d) $14$

6. **[JEE Main 2025 Apr]** Let $A = \{-3, -2, -1, 0, 1, 2, 3\}$. Let $R$ be a relation on $A$ defined by $x R y$ if and only if $0 \le x^2 + 2y \le 4$. Let $l$ be the number of elements in $R$ and $m$ be the minimum number of elements required to be added in $R$ to make it a reflexive relation. Then $l + m$ is equal to:
a) $19$
b) $20$
c) $17$
d) $18$

7. **[JEE Main 2025 Apr]** Let $A = \{0, 1, 2, 3, 4, 5\}$. Let $R$ be a relation on $A$ defined by $(x, y) \in R$ if and only if $\max\{x, y\} \in \{3, 4\}$. Consider the statements:
$(S_1)$: The number of elements in $R$ is $18$.
$(S_2)$: The relation $R$ is symmetric but neither reflexive nor transitive.
Then:
a) Both are true
b) Both are false
c) Only $(S_2)$ is true
d) Only $(S_1)$ is true

8. **[JEE Main 2025 Jan]** The relation $R = \{(x, y) : x, y \in \mathbb{Z} \text{ and } x + y \text{ is even}\}$ is:
a) reflexive and symmetric but not transitive
b) an equivalence relation
c) symmetric and transitive but not reflexive
d) reflexive and transitive but not symmetric

9. **[JEE Main 2025 Jan]** Let $A = \{1, 2, 3, \dots, 10\}$ and $B = \left\{\frac{m}{n} : m, n \in A,\ m < n \text{ and } \gcd(m, n) = 1\right\}$. Then $n(B)$ is equal to:
a) $36$
b) $31$
c) $37$
d) $29$

10. **[JEE Main 2025 Jan]** Let $X = \mathbb{R} \times \mathbb{R}$. Define a relation $R$ on $X$ as $(a_1, b_1) R (a_2, b_2) \iff b_1 = b_2$.
Statement I: $R$ is an equivalence relation.
Statement II: For some $(a, b) \in X$, the set $S = \{(x, y) \in X : (x, y) R (a, b)\}$ represents a line parallel to $y = x$.
Choose the correct answer:
a) Both Statement I and Statement II are false
b) Statement I is true but Statement II is false
c) Both Statement I and Statement II are true
d) Statement I is false but Statement II is true

11. **[JEE Main 2024 Apr — 06 Apr Shift 2]** Let $A = \{1, 2, 3, 4, 5\}$. Let $R$ be a relation on $A$ defined by $x R y$ if and only if $4x \le 5y$. Let $m$ be the number of elements in $R$ and $n$ be the minimum number of elements from $A \times A$ that are required to be added to $R$ to make it a symmetric relation. Then $m + n$ is equal to:
a) $25$
b) $24$
c) $26$
d) $23$

12. **[JEE Main 2024 Apr — 06 Apr Shift 1]** Let the relations $R_1$ and $R_2$ on the set $X = \{1, 2, 3, \dots, 20\}$ be given by $R_1 = \{(x, y) : 2x - 3y = 2\}$ and $R_2 = \{(x, y) : -5x + 4y = 0\}$. If $M$ and $N$ be the minimum number of elements required to be added in $R_1$ and $R_2$, respectively, in order to make the relations symmetric, then $M + N$ equals:
a) $12$
b) $16$
c) $8$
d) $10$

13. **[JEE Main 2023 Apr — 08 Apr Shift 2]** Let $A = \{1, 2, 3, 4, 5, 6, 7\}$. Then the relation $R = \{(x, y) \in A \times A : x + y = 7\}$ is:
a) an equivalence relation
b) symmetric but neither reflexive nor transitive
c) transitive but neither symmetric nor reflexive
d) reflexive but neither symmetric nor transitive

14. **[JEE Main 2023 Apr — 10 Apr Shift 2]** Let $A = \{2, 3, 4\}$ and $B = \{8, 9, 12\}$. Then the number of elements in the relation $R = \{((a_1, b_1), (a_2, b_2)) \in (A \times B) \times (A \times B) : a_1 \text{ divides } b_2 \text{ and } a_2 \text{ divides } b_1\}$ is:
a) $36$
b) $24$
c) $18$
d) $12$

15. **[JEE Main 2023 Apr — 11 Apr Shift 2]** Let $A = \{1, 3, 4, 6, 9\}$ and $B = \{2, 4, 5, 8, 10\}$. Let $R$ be a relation defined on $A \times B$ such that $R = \{((a_1, b_1), (a_2, b_2)) : a_1 \le b_2 \text{ and } b_1 \le a_2\}$. Then the number of elements in the set $R$ is:
a) $160$
b) $52$
c) $26$
d) $180$

16. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let $f$ be a function such that $3f(x) + 2f\left(\frac{m}{19x}\right) = 5x$, $x \neq 0$, where $m = \sum_{i=1}^{9} i^2$. Then $f(5) - f(2)$ is equal to:
a) $18$
b) $36$
c) $9$
d) $-9$

17. **[JEE Main 2025 Apr]** Let $f, g : (1, \infty) \to \mathbb{R}$ be defined as $f(x) = \frac{2x + 3}{5x + 2}$ and $g(x) = \frac{2 - 3x}{1 - x}$. If the range of the function $f \circ g : [2, 4] \to \mathbb{R}$ is $[\alpha, \beta]$, then $\frac{1}{\beta - \alpha}$ is equal to:
a) $68$
b) $29$
c) $2$
d) $56$

18. **[JEE Main 2025 Apr]** Consider the sets $A = \{(x, y) \in \mathbb{R} \times \mathbb{R} : x^2 + y^2 = 25\}$, $B = \{(x, y) \in \mathbb{R} \times \mathbb{R} : x^2 + 9y^2 = 144\}$, $C = \{(x, y) \in \mathbb{Z} \times \mathbb{Z} : x^2 + y^2 \le 4\}$, and $D = A \cap B$. The total number of one-one functions from the set $D$ to the set $C$ is:
a) $15120$
b) $19320$
c) $17160$
d) $18290$

19. **[JEE Main 2024 Apr — 09 Apr Shift 2]** Let $A = \{(x, y) : 2x + 3y = 23,\ x, y \in \mathbb{N}\}$ and $B = \{x : (x, y) \in A\}$. Then the number of one-one functions from $A$ to $B$ is equal to:
a) $16$
b) $24$
c) $12$
d) $256$

20. **[JEE Main 2023 Apr — 08 Apr Shift 2]** Let $R = \{a, b, c, d, e\}$ and $S = \{1, 2, 3, 4\}$. Total number of **onto** functions $f : R \to S$ such that $f(a) \neq 1$ is equal to:
a) $160$
b) $180$
c) $200$
d) $240$

21. **[Practice]** If $A$ and $B$ are two finite sets with $n(A) = 8$, $n(B) = 12$, and $n(A \cap B) = 5$, then $n(P(A \cup B)) / n(P(A - B))$ equals:
a) $2^{10}$
b) $2^{12}$
c) $2^{15}$
d) $2^{8}$

22. **[Practice]** If $A = \{x \in \mathbb{R} : x^2 - 5x + 6 = 0\}$, $B = \{2, 4\}$, and $C = \{4, 5\}$, then $A \times (B \cap C)$ equals:
a) $\{(2, 4), (3, 4)\}$
b) $\{(4, 2), (4, 3)\}$
c) $\{(2, 2), (3, 3)\}$
d) $\{(2, 5), (3, 5)\}$

23. **[Practice]** For any two sets $A$ and $B$, the expression $(A - B) \cup (A \cap B)$ always simplifies to:
a) $B$
b) $A$
c) $A \cup B$
d) $\emptyset$

24. **[Practice]** In a group of $120$ students, $70$ like Physics, $60$ like Chemistry, and $x$ like both. The range of all possible values of $x$ is:
a) $0 \le x \le 60$
b) $10 \le x \le 60$
c) $10 \le x \le 70$
d) $20 \le x \le 60$

25. **[Practice]** Let $U = \{1, 2, 3, 4, 5, 6, 7, 8, 9\}$, $A = \{1, 2, 3, 4\}$, $B = \{2, 4, 6, 8\}$. Then $(A \cup B)'$ equals:
a) $\{5, 7, 9\}$
b) $\{1, 3, 5, 7, 9\}$
c) $\{2, 4, 6, 8\}$
d) $\{5, 7\}$

26. **[Practice]** How many subsets of $\{1, 2, 3, 4, 5, 6, 7, 8\}$ contain **at least one** odd number?
a) $240$
b) $255$
c) $256$
d) $16$

27. **[Practice]** On a set $A$ with $3$ elements, let $R$ be a reflexive relation containing $(1, 2)$ and $(2, 1)$. How many **symmetric and reflexive** relations on $A$ contain both $(1, 2)$ and $(2, 1)$?
a) $2$
b) $4$
c) $8$
d) $16$

28. **[Practice]** On $A = \{1, 2, 3, 4\}$, let $R = \{(1, 2), (2, 1), (1, 1), (2, 2), (3, 3), (4, 4), (3, 4)\}$. Which single pair must be added so that $R$ becomes an equivalence relation?
a) $(1, 3)$
b) $(2, 4)$
c) $(4, 3)$
d) $(1, 4)$

29. **[Practice]** Find the domain of $f(x) = \sqrt{4 - x} + \sqrt{x - 1} + \frac{1}{x - 2}$:
a) $[1, 4]$
b) $[1, 4] - \{2\}$
c) $(1, 4) - \{2\}$
d) $[1, 2) \cup (2, 4)$

30. **[Practice]** The domain of $f(x) = \log_{e}\left(\frac{x - 1}{x + 3}\right)$ is:
a) $(-3, 1)$
b) $(-\infty, -3) \cup (1, \infty)$
c) $(-\infty, -3] \cup [1, \infty)$
d) $(1, \infty)$

31. **[Practice]** The range of $f(x) = \frac{x^2}{1 + x^2}$ for $x \in \mathbb{R}$ is:
a) $[0, 1]$
b) $[0, 1)$
c) $(0, 1)$
d) $(-\infty, 1)$

32. **[Practice]** The range of $f(x) = 3\sin x + 4\cos x + 2$ for $x \in \mathbb{R}$ is:
a) $[-5, 5]$
b) $[-3, 7]$
c) $[-1, 9]$
d) $[2, 7]$

33. **[Practice]** The function $f : \mathbb{Z} \to \mathbb{Z}$ given by $f(x) = 2x$ is:
a) One-one and onto
b) One-one and into
c) Many-one and onto
d) Many-one and into

34. **[Practice]** If $A = \{1, 2, 3, 4, 5\}$ and $B = \{1, 2\}$, then the number of **onto** functions from $A$ to $B$ is:
a) $32$
b) $30$
c) $25$
d) $10$

35. **[Practice]** If $f(x) = \frac{2x - 1}{x + 3}$ ($x \neq -3$), then $f^{-1}(x)$ equals:
a) $\frac{3x + 1}{2 - x}$ ($x \neq 2$)
b) $\frac{x + 3}{2x - 1}$ ($x \neq \frac{1}{2}$)
c) $\frac{3x - 1}{2 + x}$ ($x \neq -2$)
d) $\frac{2x + 1}{x - 3}$ ($x \neq 3$)

36. **[Practice]** If $f(x) = \frac{1}{1 - x}$ ($x \neq 0, 1$), then $(f \circ f \circ f)(x)$ equals:
a) $\frac{1}{1 - x}$
b) $\frac{x - 1}{x}$
c) $x$
d) $1 - x$

37. **[Practice]** If $f(x) = x^2 - 1$ and $g(x) = 2x + 3$, then the values of $x$ satisfying $(f \circ g)(x) = 0$ are:
a) $x = -1, -2$
b) $x = 1, 2$
c) $x = -1, 2$
d) $x = 0, -3$

38. **[Practice]** If $2f(x) + f(1 - x) = x^2$ for all $x \in \mathbb{R}$, then $f(0)$ equals:
a) $\frac{1}{3}$
b) $-\frac{1}{3}$
c) $\frac{2}{3}$
d) $0$

39. **[Practice]** The number of functions $f : \{1, 2, 3\} \to \{1, 2, 3\}$ such that $f(x) \neq x$ for any $x$ (no fixed points) is:
a) $6$
b) $8$
c) $9$
d) $2$

40. **[Practice]** If $f : \mathbb{R} \to \mathbb{R}$ is defined by $f(x) = x^3 + x$, then $f$ is:
a) Many-one and onto
b) One-one and into
c) Bijective (both one-one and onto)
d) Neither one-one nor onto

### Answer Key (Unit-End Practice Set)

1. d
2. c
3. a
4. d
5. a
6. d
7. c
8. b
9. b
10. b
11. a
12. d
13. b
14. a
15. a
16. a
17. d
18. c
19. b
20. b
21. b
22. a
23. b
24. b
25. a
26. a
27. b
28. c
29. b
30. b
31. b
32. b
33. b
34. b
35. a
36. c
37. a
38. b
39. b
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **d:** Condition is $y \ge \frac{2x}{3}$ on $A = \{2, 3, 5, 7, 9\}$. For $x = 2$: $y \in \{2, 3, 5, 7, 9\}$ ($5$ pairs). For $x = 3$: $y \in \{2, 3, 5, 7, 9\}$ ($5$ pairs). For $x = 5$: $y \in \{5, 7, 9\}$ ($3$ pairs). For $x = 7$: $y \in \{5, 7, 9\}$ ($3$ pairs). For $x = 9$: $y \in \{7, 9\}$ ($2$ pairs). So $l = 5 + 5 + 3 + 3 + 2 = 18$. Unmatched pairs needing reversal for symmetry: $(2, 5), (2, 7), (2, 9), (3, 5), (3, 7), (3, 9), (5, 9) \implies m = 7$. Thus $l + m = 18 + 7 = 25$.
2. **c:** Condition $2x + y \le 2$ (i.e., $y \le 2 - 2x$) on $A = \{-2, -1, 0, 1, 2, 3, 4\}$. For $x = -2$: $y \le 6$ ($7$ pairs). For $x = -1$: $y \le 4$ ($7$ pairs). For $x = 0$: $y \le 2 \implies \{-2, -1, 0, 1, 2\}$ ($5$ pairs). For $x = 1$: $y \le 0 \implies \{-2, -1, 0\}$ ($3$ pairs). For $x = 2$: $y \le -2 \implies \{-2\}$ ($1$ pair). For $x = 3, 4$: $0$ pairs. Thus $l = 7 + 7 + 5 + 3 + 1 = 23$. For reflexive, $3x \le 2$ holds for $-2, -1, 0$, missing $1, 2, 3, 4 \implies m = 4$. For symmetric, missing reversals are $(3, -2), (4, -2), (2, -1), (3, -1), (4, -1), (2, 0) \implies n = 6$. Total $l + m + n = 23 + 4 + 6 = 33$.
3. **a:** $4x^2 + y^2 < 52 \implies x^2 < 13 \implies x \in \{-3, -2, -1, 0, 1, 2, 3\}$. For $x = 0$: $y^2 < 52 \implies |y| \le 7$ ($15$ values). For $x = \pm 1$: $y^2 < 48 \implies |y| \le 6$ ($2 \times 13 = 26$). For $x = \pm 2$: $y^2 < 36 \implies |y| \le 5$ ($2 \times 11 = 22$). For $x = \pm 3$: $y^2 < 16 \implies |y| \le 3$ ($2 \times 7 = 14$). Total $= 15 + 26 + 22 + 14 = 77$.
4. **d:** Match common values $k = 2a + 3b = 3c + 4d$ for $a, b, c, d \in \{1, 2, 3, 4\}$. Checking every possible value of $3c + 4d$:
   - $k = 7$: $(2, 1)$ & $(1, 1) \implies 1$
   - $k = 10$: $(2, 2)$ & $(2, 1) \implies 1$
   - $k = 11$: $(1, 3), (4, 1)$ & $(1, 2) \implies 2$
   - $k = 13$: $(2, 3)$ & $(3, 1) \implies 1$
   - $k = 14$: $(1, 4), (4, 2)$ & $(2, 2) \implies 2$
   - $k = 15$: $(3, 3)$ & $(1, 3) \implies 1$
   - $k = 16$: $(2, 4)$ & $(4, 1) \implies 1$
   - $k = 17$: $(4, 3)$ & $(3, 2) \implies 1$
   - $k = 18$: $(3, 4)$ & $(2, 3) \implies 1$
   - $k = 20$: $(4, 4)$ & $(4, 2) \implies 1$
   Total $= 1 + 1 + 2 + 1 + 2 + 1 + 1 + 1 + 1 + 1 = 12$.
5. **a:** $R = \{(-2, 1), (-1, 1), (0, 1), (1, 1), (2, 2), (3, 3)\}$, so $l = 6$. Reflexive needs $(-2, -2), (-1, -1), (0, 0) \implies m = 3$. Symmetric needs $(1, -2), (1, -1), (1, 0) \implies n = 3$. Thus $l + m + n = 6 + 3 + 3 = 12$.
6. **d:** Rewrite as $-2y \le x^2 \le 4 - 2y$ for $x, y \in \{-3, -2, -1, 0, 1, 2, 3\}$:
   - $y = -3$: $6 \le x^2 \le 10 \implies x = \pm 3$ ($2$)
   - $y = -2$: $4 \le x^2 \le 8 \implies x = \pm 2$ ($2$)
   - $y = -1$: $2 \le x^2 \le 6 \implies x = \pm 2$ ($2$)
   - $y = 0$: $0 \le x^2 \le 4 \implies x \in \{-2, -1, 0, 1, 2\}$ ($5$)
   - $y = 1$: $-2 \le x^2 \le 2 \implies x \in \{-1, 0, 1\}$ ($3$)
   - $y = 2$: $-4 \le x^2 \le 0 \implies x = 0$ ($1$)
   - $y = 3$: impossible ($0$)
   So $l = 2 + 2 + 2 + 5 + 3 + 1 = 15$. Diagonal pairs present: $(-3, -3), (-2, -2), (0, 0), (1, 1)$. Missing: $(-1, -1), (2, 2), (3, 3) \implies m = 3$. Thus $l + m = 18$.
7. **c:** Pairs with $\max\{x, y\} \in \{3, 4\}$: for $\max = 3$, pairs are from $\{0, 1, 2, 3\}$ minus $\{0, 1, 2\}$, giving $4^2 - 3^2 = 7$ pairs. For $\max = 4$, giving $5^2 - 4^2 = 9$ pairs. Total $n(R) = 7 + 9 = 16 \neq 18$, so $(S_1)$ is false. $(S_2)$ is true: clearly symmetric ($\max\{x, y\} = \max\{y, x\}$), not reflexive ($(0, 0) \notin R$), and not transitive ($(0, 3) \in R, (3, 1) \in R$, yet $(0, 1) \notin R$).
8. **b:** Reflexive: $x + x = 2x$ is even. Symmetric: $x + y = y + x$. Transitive: if $x + y$ is even and $y + z$ is even, then $(x + y) + (y + z) = x + z + 2y$ is even, so $x + z$ is even. Thus equivalence relation.
9. **b:** Count $m < n$ with $\gcd(m, n) = 1$ for each $n = 2, \dots, 10$ (values of $\varphi(n)$): $n=2: 1$; $n=3: 2$; $n=4: 2$; $n=5: 4$; $n=6: 2$; $n=7: 6$; $n=8: 4$; $n=9: 6$; $n=10: 4$. Note every reduced fraction $\frac{m}{n}$ is unique! Total $= 1 + 2 + 2 + 4 + 2 + 6 + 4 + 6 + 4 = 31$.
10. **b:** Reflexive ($b_1 = b_1$), symmetric ($b_1 = b_2 \Rightarrow b_2 = b_1$), transitive ($b_1 = b_2, b_2 = b_3 \Rightarrow b_1 = b_3$), so Statement I is true. For fixed $(a, b)$, $S = \{(x, b) : x \in \mathbb{R}\}$ is the horizontal line $y = b$, parallel to the **$x$-axis**, NOT $y = x$. So Statement II is false.
11. **a:** Condition $x \le \frac{5}{4}y$ on $\{1, 2, 3, 4, 5\}$: for $y = 1$: $x = 1$ ($1$); $y = 2$: $x \le 2$ ($2$); $y = 3$: $x \le 3$ ($3$); $y = 4$: $x \le 5$ ($5$); $y = 5$: $x \le 5$ ($5$). Thus $m = 1 + 2 + 3 + 5 + 5 = 16$. Every pair $(x, y)$ with $x < y$ has $(y, x)$ missing except $(4, 5)$ and $(5, 4)$ which are both in $R$. Since there are ${}^5C_2 = 10$ pairs with $x < y$, missing reversals $= 10 - 1 = 9 = n$. Total $m + n = 16 + 9 = 25$.
12. **d:** On $\{1, \dots, 20\}$: $R_1$ gives $y = \frac{2x - 2}{3} \implies \{(4, 2), (7, 4), (10, 6), (13, 8), (16, 10), (19, 12)\}$ ($6$ non-diagonal pairs, no mirrors inside $\implies M = 6$). $R_2$ gives $y = \frac{5x}{4} \implies \{(4, 5), (8, 10), (12, 15), (16, 20)\}$ ($4$ non-diagonal pairs, no mirrors inside $\implies N = 4$). Total $M + N = 6 + 4 = 10$.
13. **b:** Not reflexive ($x + x = 2x$ cannot be $7$ for integer $x$). Symmetric ($x + y = 7 \Rightarrow y + x = 7$). Not transitive ($(3, 4), (4, 3) \in R$, yet $(3, 3) \notin R$).
14. **a:** The two conditions are completely independent! Pairs $(a_1, b_2)$ with $a_1 \mid b_2$: $(2, 8), (2, 12), (3, 9), (3, 12), (4, 8), (4, 12)$ ($6$ choices). Pairs $(a_2, b_1)$ with $a_2 \mid b_1$: identical ($6$ choices). Total elements in $R = 6 \times 6 = 36$.
15. **a:** Again the two conditions are independent! Pairs $(a_1, b_2)$ with $a_1 \le b_2$: $a_1=1 \to 5$; $a_1=3 \to 4$; $a_1=4 \to 4$; $a_1=6 \to 2$; $a_1=9 \to 1$ (total $16$). Pairs $(b_1, a_2)$ with $b_1 \le a_2$: $b_1=2 \to 4$; $b_1=4 \to 3$; $b_1=5 \to 2$; $b_1=8 \to 1$; $b_1=10 \to 0$ (total $10$). Total elements in $R = 16 \times 10 = 160$.
16. **a:** $m = \sum_{i=1}^{9} i^2 = \frac{9 \times 10 \times 19}{6} = 285$, so $\frac{m}{19} = 15$. Equation is $3f(x) + 2f\left(\frac{15}{x}\right) = 5x$. Replace $x \to \frac{15}{x}$: $3f\left(\frac{15}{x}\right) + 2f(x) = \frac{75}{x}$. Compute $3\times(1) - 2\times(2)$: $5f(x) = 15x - \frac{150}{x} \implies f(x) = 3x - \frac{30}{x}$. Thus $f(5) = 15 - 6 = 9$, $f(2) = 6 - 15 = -9$, and $f(5) - f(2) = 9 - (-9) = 18$.
17. **d:** Compute $(f \circ g)(x) = \frac{2\left(\frac{2 - 3x}{1 - x}\right) + 3}{5\left(\frac{2 - 3x}{1 - x}\right) + 2} = \frac{4 - 6x + 3 - 3x}{10 - 15x + 2 - 2x} = \frac{7 - 9x}{12 - 17x}$. On $[2, 4]$, the denominator is strictly negative (never $0$) and rewriting as $\frac{9}{17} + \frac{11}{17(12 - 17x)}$ shows it is strictly increasing on $[2, 4]$! At $x = 2$: $\frac{-11}{-22} = \frac{1}{2}$. At $x = 4$: $\frac{-29}{-56} = \frac{29}{56}$. Thus $\beta - \alpha = \frac{29}{56} - \frac{28}{56} = \frac{1}{56} \implies \frac{1}{\beta - \alpha} = 56$.
18. **c:** Solve $x^2 + y^2 = 25$ and $x^2 + 9y^2 = 144$: subtract to get $8y^2 = 119 \implies y = \pm\frac{\sqrt{119}}{2\sqrt{2}}$, and $x^2 = 25 - \frac{119}{8} = \frac{81}{8} \implies x = \pm\frac{9}{2\sqrt{2}}$. Thus $|D| = 4$. For $C = \{(x, y) \in \mathbb{Z}^2 : x^2 + y^2 \le 4\}$: $(0, 0)$ ($1$) + $(\pm 1, 0), (0, \pm 1)$ ($4$) + $(\pm 1, \pm 1)$ ($4$) + $(\pm 2, 0), (0, \pm 2)$ ($4$) $\implies |C| = 13$. One-one functions $D \to C = {}^{13}P_4 = 13 \times 12 \times 11 \times 10 = 17160$.
19. **b:** Natural-number solutions to $2x + 3y = 23$: $(1, 7), (4, 5), (7, 3), (10, 1)$, so $|A| = 4$ and $B = \{1, 4, 7, 10\}$ with $|B| = 4$. One-one functions $A \to B = 4! = 24$.
20. **b:** Total onto functions from $5$ elements ($R$) to $4$ elements ($S$) $= 4^5 - {}^4C_1(3^5) + {}^4C_2(2^5) - {}^4C_3(1^5) = 1024 - 972 + 192 - 4 = 240$. By symmetry among the $4$ elements of $S$, exactly $\frac{1}{4}$ of all onto functions satisfy $f(a) = 1$, i.e., $60$ functions! Therefore onto functions with $f(a) \neq 1 = 240 - 60 = 180$.
21. **b:** $n(A \cup B) = 8 + 12 - 5 = 15$, and $n(A - B) = 8 - 5 = 3$. Ratio $= \frac{2^{15}}{2^3} = 2^{12}$.
22. **a:** $A = \{2, 3\}$ (roots of $(x - 2)(x - 3) = 0$) and $B \cap C = \{4\}$. Thus $A \times (B \cap C) = \{(2, 4), (3, 4)\}$.
23. **b:** Set $A$ splits cleanly into elements NOT in $B$ ($A - B$) and elements IN $B$ ($A \cap B$). Their union is always $A$.
24. **b:** $\max(0, 70 + 60 - 120) \le x \le \min(70, 60) \implies 10 \le x \le 60$.
25. **a:** $A \cup B = \{1, 2, 3, 4, 6, 8\}$. Complement inside $\{1, \dots, 9\}$ is $\{5, 7, 9\}$.
26. **a:** Total subsets $= 2^8 = 256$. Subsets containing NO odd numbers (only from the $4$ even numbers $\{2, 4, 6, 8\}$) $= 2^4 = 16$. At least one odd $= 256 - 16 = 240$.
27. **b:** All $3$ diagonal pairs are forced IN. The mirror pair $\{(1, 2), (2, 1)\}$ is forced IN. Only $2$ mirror pairs remain: $\{(1, 3), (3, 1)\}$ and $\{(2, 3), (3, 2)\}$. Each has $2$ choices $\implies 2^2 = 4$.
28. **c:** Equivalence classes from $(1, 2), (2, 1)$ give $\{1, 2\}$ (complete: $4$ pairs), and $(3, 4)$ gives $\{3, 4\}$ (needs $(4, 3)$!). Adding $(4, 3)$ completes the equivalence relation.
29. **b:** $4 - x \ge 0 \implies x \le 4$; $x - 1 \ge 0 \implies x \ge 1$; denominator $x - 2 \neq 0 \implies x \neq 2$. Domain is $[1, 4] - \{2\}$.
30. **b:** $\frac{x - 1}{x + 3} > 0$. Both factors positive for $x > 1$; both negative for $x < -3$. Domain is $(-\infty, -3) \cup (1, \infty)$.
31. **b:** $y = \frac{x^2}{1 + x^2} = 1 - \frac{1}{1 + x^2}$. Since $1 + x^2 \in [1, \infty)$, we have $0 < \frac{1}{1 + x^2} \le 1 \implies 0 \le y < 1$. Range is $[0, 1)$.
32. **b:** Recall $-\sqrt{3^2 + 4^2} \le 3\sin x + 4\cos x \le \sqrt{3^2 + 4^2} \implies -5 \le 3\sin x + 4\cos x \le 5$. Adding $2$ gives $[-3, 7]$.
33. **b:** $2x_1 = 2x_2 \implies x_1 = x_2$ (one-one). Odd integers like $1, 3, 5$ have no integer pre-image, so it is **into**.
34. **b:** For $|B| = 2$, onto functions $= 2^{|A|} - 2 = 2^5 - 2 = 30$.
35. **a:** Set $y = \frac{2x - 1}{x + 3} \implies xy + 3y = 2x - 1 \implies x(2 - y) = 3y + 1 \implies x = \frac{3y + 1}{2 - y}$. Swap $x, y$: $f^{-1}(x) = \frac{3x + 1}{2 - x}$ ($x \neq 2$).
36. **c:** $f(f(x)) = \frac{1}{1 - \frac{1}{1 - x}} = \frac{1 - x}{-x} = \frac{x - 1}{x}$. Then $f(f(f(x))) = \frac{1}{1 - \frac{x - 1}{x}} = \frac{x}{1} = x$!
37. **a:** $(f \circ g)(x) = (2x + 3)^2 - 1 = 0 \implies 2x + 3 = \pm 1 \implies 2x = -2$ or $-4 \implies x = -1$ or $-2$.
38. **b:** Plug $x = 0$: $2f(0) + f(1) = 0$. Plug $x = 1$: $2f(1) + f(0) = 1$. Multiply the first equation by $2$: $4f(0) + 2f(1) = 0$. Subtract the second equation: $3f(0) = -1 \implies f(0) = -\frac{1}{3}$.
39. **b:** Each of the $3$ inputs independently has $2$ valid choices (any element except itself): $2 \times 2 \times 2 = 8$. *(Note: this asks for all **functions**, not just bijections!)*
40. **c:** As $x$ increases, both $x^3$ and $x$ strictly increase, so $f(x) = x^3 + x$ is strictly increasing (hence **one-one**). It is an odd-degree polynomial running from $-\infty$ to $+\infty$ without breaks, so Range $= \mathbb{R}$ (**onto**). Thus bijective!
