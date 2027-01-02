# Mathematics Unit 01 Summary — JEE (Main) 2027 Mathematics — Complete 14-Unit Prerequisite Sequence

Subject: Mathematics · Unit 01 (M01) · Estimated Recall: 12 min · Weightage: High (258 PYQs 2019–2026) · Try These: 76 (+1 PYQs)

• Core Concepts & Definitions:
Topic 1.1 — Sets and Their Representation; Types of Sets; Subsets and Power Set
Imagine packing your school bag before going to class. You have a clearly defined collection of items: a Physics book, a Maths notebook, a pen, and a water bottle. Notice two things about this collection. First, anyone looking inside your...
A **set** is a well-defined collection of distinct objects, called **elements** or **members**.
Sets are normally named with capital letters ($A, B, C, \dots$) and elements with lowercase letters ($a, b, c, \dots$).

Topic 1.2 — Set Operations (Union, Intersection, Difference, Complement), Algebraic Properties and Venn Diagrams
Suppose your coaching group has students who play Cricket ($A$) and students who play Football ($B$).
**Union ($A \cup B$):** $\{x : x \in A \text{ or } x \in B\}$. Notice in Mathematics, "or" is **inclusive**—it includes elements in $A$, in $B$, and in both.
**Intersection ($A \cap B$):** $\{x : x \in A \text{ and } x \in B\}$. If $A \cap B = \emptyset$, the two sets have zero overlap and are called **disjoint sets**.

Topic 1.3 — Cartesian Product, Relations, Domain and Range, Types of Relations and Equivalence Relations
In Class 10, you plotted points $(x, y)$ on the coordinate plane—like $(2, 3)$ being completely different from $(3, 2)$. That pair $(x, y)$, where **order matters**, is called an **ordered pair**.
Two ordered pairs are equal: $(a, b) = (c, d) \iff a = c$ and $b = d$.
The **Cartesian product** is $A \times B = \{(a, b) : a \in A \text{ and } b \in B\}$.

Topic 1.4 — Functions, Domain, Range, Types of Functions (One-One, Many-One, Into, Onto) and Counting Functions
Think of a **function** as a strict **vending machine** (or an Aadhaar-like ID system):
A relation $f$ from non-empty set $A$ to non-empty set $B$ is a **function** if **every** element $x \in A$ has a **unique** image $y = f(x) \in B$.
**Domain:** All of $A$. **Co-domain:** All of $B$. **Range:** $f(A) = \{f(x) : x \in A\} \subseteq B$.

Topic 1.5 — Composition of Functions, Invertible Functions and Functional Equations Basics
Imagine a juice factory with two machines connected in a line:
If $g : A \to B$ and $f : B \to C$, the composite function $f \circ g : A \to C$ is defined by $(f \circ g)(x) = f(g(x))$ for every $x \in A$.
For real functions where $B$ isn't pre-matched, the **Domain of $f \circ g$** is:

• Key Formulas & Conditions:
Topic 1.1: Total number of subsets of a finite set $A$ with $n(A) = n$:
Topic 1.1: $$n(P(A)) = 2^n$$
Topic 1.1: $n(A)$: Cardinal number (number of distinct elements) of finite set $A$; $n$ is a whole number ($n \ge 0$).
Topic 1.1: $P(A)$: Power set of $A$ (the set containing every subset of $A$, including $\emptyset$ and $A$).
Topic 1.2: Two-set union cardinality:
Topic 1.2: $$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$
Topic 1.2: $n(A), n(B)$: Cardinal numbers of finite sets $A, B$ (both $\ge 0$). If $A, B$ are disjoint, $n(A \cap B) = 0$.
Topic 1.2: Difference cardinality:
Topic 1.3: Cardinality of Cartesian product:
Topic 1.3: $$n(A \times B) = n(A) \cdot n(B)$$
Topic 1.3: Total relations from $A$ to $B$ (with $n(A) = p,\ n(B) = q$):
Topic 1.3: $$2^{pq}$$

• Common Mistakes / Exam Traps:
Topic 1.1: **Trap 1 (Element vs Subset confusion):** If $A = \{1, \{2, 3\}, 4\}$, the element inside $A$ is $\{2, 3\}$, NOT $2$!
Topic 1.1: **Trap 2 (Zero vs Empty Set):** Writing $\emptyset = \{0\}$ or $\emptyset = \{\emptyset\}$ is completely wrong.
Topic 1.2: **Trap 1 (Confusing "both $A$ and $B$" with "only $A$ and $B$"):** In surveys, "$30$ studied Physics and Chemistry" means $n(P \cap C) = 30$, which **INCLUDES** the center $x = n(P \cap C \cap M)$!
Topic 1.2: **Trap 2 (Forgetting to flip $\cup \leftrightarrow \cap$ in De Morgan's Law):** Writing $(A \cup B)' = A' \cup B'$ is WRONG; it MUST flip to $A' \cap B'$.
Topic 1.3: **Trap 1 (Missing "for ALL" in Reflexive):** If $A = \{1, 2, 3\}$ and $R = \{(1, 1), (2, 2)\}$, it is **NOT** reflexive because $(3, 3)$ is missing!
Topic 1.3: **Trap 2 (Confusing "not transitive" with "no chains"):** If $R = \{(1, 2)\}$ on $\{1, 2, 3\}$, there is NO pair starting with $2$, so the transitive condition is NEVER violated.
Topic 1.4: **Trap 1 (Confusing $m^n$ with $n^m$):** Total functions from $A$ ($m$) to $B$ ($n$) is $(\text{co-domain})^{(\text{domain})} = n^m$, **NOT** $m^n$! Say aloud: "Choices raised to the power of inputs."
Topic 1.4: **Trap 2 (Changing domain/co-domain changes type!):** $f(x) = x^2$ is **many-one into** from $\mathbb{R} \to \mathbb{R}$, **one-one into** from $[0, \infty) \to \mathbb{R}$, and **bijective** from $[0, \infty) \to [0...

• Quick Shortcuts:
Topic 1.1: **Complement counting for "at least one":** Instead of adding many cases (e.g., "product of elements is even"), compute **(Total valid subsets) $-$ (Subsets with zero desired elements, i.e., all odd)**.
Topic 1.1: **Modulus inequality unpack:** Remember $|x| \le a \iff -a \le x \le a$ and $|x| < a \iff -a < x < a$ (for $a > 0$). Split double inequalities into two Class 10 quadratic inequalities and take the overlap.
Topic 1.2: **Region substitution for identities:** To verify a messy set-identity MCQ in 20 seconds, test with tiny sets $U = \{1, 2, 3, 4\}$, $A = \{1, 2\}$, $B = \{2, 3\}$, $C = \{2, 3, 4\}$ (Wait: put one unique element per...
Topic 1.2: **Sum-of-regions trick for 3-set surveys:** Remember:
Topic 1.3: **Equivalence-relation completion shortcut:** Draw dots for the elements of $A$ and draw an undirected edge for every pair in $R$.
Topic 1.3: **Symmetric-closure shortcut:** Count every pair $(x, y) \in R$ with $x \neq y$ whose reverse $(y, x)$ is NOT in $R$. That exact count is $m$!
Topic 1.4: **Quick One-One Disproof:** Plug in $x = 1$ and $x = -1$ (or find two roots of $f(x) = 0$!). If $f(x) = 0$ has $2$ distinct real roots, $f$ is **instantaneously many-one**!
Topic 1.4: **Onto to 2 elements:** Whenever $|B| = 2$, onto functions $= 2^{|A|} - 2$ (works in 2 seconds!).

• Key Diagrams / Takeaways:
Diagram 1.1 — Sets and Their Representation; Types of Sets; Subsets and Power Set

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

Diagram 1.2 — Set Operations (Union, Intersection, Difference, Complement), Algebraic Properties and Venn Diagrams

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

Diagram 1.3 — Cartesian Product, Relations, Domain and Range, Types of Relations and Equivalence Relations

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

Diagram 1.4 — Functions, Domain, Range, Types of Functions (One-One, Many-One, Into, Onto) and Counting Functions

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

Diagram 1.5 — Composition of Functions, Invertible Functions and Functional Equations Basics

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

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
