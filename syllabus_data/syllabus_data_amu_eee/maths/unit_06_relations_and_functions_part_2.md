# Unit 06: Relations and Functions — Part 2 (Class 12)

> **AMUEEE B.Tech 2027 Prep Note:** This is one of the highest-yield Class 12 units in AMUEEE Mathematics (53 genuine PYQs appeared across 2015–2026!). Mastery boils down to two visual habits: checking **(reflexive, symmetric, transitive)** & **(one-one, onto)** systematically without guessing, and locking every inverse trigonometric angle strictly inside its **principal value branch**.

## Complete List of AMUEEE Topics

- **Topic 6.1: Relations and Functions** — Types of relations (empty, universal, reflexive, symmetric, transitive, equivalence relations and equivalence classes); types of functions (one-one/injective, many-one, onto/surjective, into, bijective); counting relations and functions; composite functions ($g \circ f$); invertible functions and finding $f^{-1}$.
- **Topic 6.2: Inverse Trigonometric Functions** — Definition, domain, range, principal value branches, graphs of $\sin^{-1} x$, $\cos^{-1} x$, $\tan^{-1} x$, and other inverse circular functions, and elementary properties & identities (including quadrant-shift rules for $\tan^{-1} x + \tan^{-1} y$).

---

## Topic 6.1: Relations and Functions

### Concept Explanation

#### Everyday Intuition

Think of a **relation** $R$ on a set of students $A$ as a rule for connecting students with arrows:
- **Reflexive:** Everyone is connected to *themselves* (every student has the same birthday as themselves!).
- **Symmetric:** Every arrow goes *both ways* ("is a sibling of" or "lives in the same city as"). By contrast, "is taller than" is *not* symmetric.
- **Transitive:** Shortcuts always exist! If arrow $a \to b$ and arrow $b \to c$ are present, the direct arrow $a \to c$ must also be present ("is a friend of" fails this; "has the same surname as" passes!).

An **equivalence relation** passes all three checks—it cleanly slices the whole set into non-overlapping **teams (equivalence classes)**, like grouping integers by their remainder mod $n$!

Now think of a **function** $f : A \to B$ as assigning each *student* ($A$) to exactly one *seat* ($B$):
- **One-One (Injective):** No two students share a seat (every seat holds at most one student).
- **Onto (Surjective):** No empty seats are left over in $B$ (every seat holds at least one student).
- **Bijective (One-One AND Onto):** A *perfect pairing*—every student has their own unique seat and every seat is filled. **Only bijective functions can run in reverse ($f^{-1}$ exists)!**

#### Step-by-Step Concept Mechanism

1. **Relations on a Set $A$:** Any subset $R \subseteq A \times A$. If $|A| = n$, then $|A \times A| = n^2$, so total possible relations $= 2^{n^2}$.
   - **Diagonal / Identity relation:** $\Delta = \{(a, a) : a \in A\}$.
   - **Reflexive:** $(a, a) \in R$ for **every** $a \in A$ (equivalently, $\Delta \subseteq R$). Hence $R$ must have at least $n$ pairs.
   - **Symmetric:** $(a, b) \in R \implies (b, a) \in R$ for all $a, b \in A$ (equivalently, $R = R^{-1}$).
   - **Transitive:** $(a, b) \in R$ and $(b, c) \in R \implies (a, c) \in R$. *(Watch out: if no pair $(a, b), (b, c)$ chains together, the implication is vacuously True!)*
   - **Equivalence Relation:** Reflexive **AND** Symmetric **AND** Transitive.
   - **Equivalence Class $[a]$:** $\{x \in A : (x, a) \in R\}$. Two equivalence classes are either **identical** or **disjoint**, and together they partition $A$.
2. **Types of Functions $f : A \to B$:**
   - **One-One (Injective):** $f(x_1) = f(x_2) \implies x_1 = x_2$ (equivalently, $x_1 \ne x_2 \implies f(x_1) \ne f(x_2)$).
     - *Graphical check:* **Horizontal Line Test** — no horizontal line cuts the graph more than once.
     - *Calculus check (differentiable $f$ on an interval):* Strictly monotonic ($f'(x) \ge 0$ or $f'(x) \le 0$, not identically zero on any subinterval) $\implies$ one-one.
   - **Onto (Surjective):** **Range$(f)$ = Codomain$(B)$**. Every $y \in B$ has at least one preimage $x \in A$ with $f(x) = y$.
   - **Bijective:** Both one-one and onto. Necessary condition for finite sets: $|A| = |B|$.
3. **Composite Functions:** Given $f : A \to B$ and $g : B \to C$, the composition $(g \circ f) : A \to C$ is defined by $(g \circ f)(x) = g(f(x))$ ("apply $f$ first, then $g$").
   - Composition is **associative**: $h \circ (g \circ f) = (h \circ g) \circ f$.
   - Composition is **not commutative** in general: $g \circ f \ne f \circ g$.
4. **Inverse Function ($f^{-1}$):** $f : A \to B$ is invertible **iff $f$ is bijective**.
   - **How to find $f^{-1}(x)$:** Set $y = f(x)$, solve algebraically for $x$ in terms of $y$ (choosing the branch inside domain $A$!), then swap $y \to x$.
   - **Key properties:** $(f^{-1} \circ f)(x) = x$ on $A$, $(f \circ f^{-1})(y) = y$ on $B$, and **socks-and-shoes rule:** $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.
   - **Graph mirror:** The graph of $y = f^{-1}(x)$ is the reflection of $y = f(x)$ across the line $y = x$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 278" width="100%">
  <defs>
    <marker id="u06t1-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="u06t1-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/>
    </marker>
    <marker id="u06t1-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
    <marker id="u06t1-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="2" y="2" width="836" height="274" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="420" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Function Mapping Types: Injectivity, Surjectivity &amp; Invertibility</text>

  <!-- Panel 1: One-One, Into -->
  <rect x="18" y="46" width="192" height="212" rx="9" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
  <text x="114" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1e40af">One-One &amp; Into</text>
  <text x="114" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">(Injective, Not Onto)</text>
  <ellipse cx="62" cy="155" rx="28" ry="60" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <ellipse cx="166" cy="155" rx="28" ry="64" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="62" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#1e3a8a">A</text>
  <text x="166" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#334155">B</text>
  <circle cx="62" cy="122" r="4.5" fill="#1d4ed8"/>
  <circle cx="62" cy="155" r="4.5" fill="#1d4ed8"/>
  <circle cx="62" cy="188" r="4.5" fill="#1d4ed8"/>
  <circle cx="166" cy="112" r="4.5" fill="#1d4ed8"/>
  <circle cx="166" cy="142" r="4.5" fill="#1d4ed8"/>
  <circle cx="166" cy="172" r="4.5" fill="#1d4ed8"/>
  <circle cx="166" cy="202" r="4.5" fill="#ffffff" stroke="#b91c1c" stroke-width="1.8"/>
  <line x1="67" y1="122" x2="159" y2="112" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#u06t1-arrow-blue)"/>
  <line x1="67" y1="155" x2="159" y2="142" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#u06t1-arrow-blue)"/>
  <line x1="67" y1="188" x2="159" y2="172" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#u06t1-arrow-blue)"/>
  <text x="114" y="249" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#b91c1c">Hollow dot = unused element</text>

  <!-- Panel 2: Many-One, Onto -->
  <rect x="222" y="46" width="192" height="212" rx="9" fill="#ffffff" stroke="#fcd34d" stroke-width="1.5"/>
  <text x="318" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#92400e">Many-One &amp; Onto</text>
  <text x="318" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">(Surjective, Not Injective)</text>
  <ellipse cx="266" cy="155" rx="28" ry="60" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>
  <ellipse cx="370" cy="155" rx="28" ry="52" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="266" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#92400e">A</text>
  <text x="370" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#334155">B</text>
  <circle cx="266" cy="122" r="4.5" fill="#b45309"/>
  <circle cx="266" cy="155" r="4.5" fill="#b45309"/>
  <circle cx="266" cy="188" r="4.5" fill="#b45309"/>
  <circle cx="370" cy="135" r="4.5" fill="#b45309"/>
  <circle cx="370" cy="175" r="4.5" fill="#b45309"/>
  <line x1="271" y1="122" x2="363" y2="134" stroke="#b45309" stroke-width="1.6" marker-end="url(#u06t1-arrow-amber)"/>
  <line x1="271" y1="155" x2="363" y2="137" stroke="#b45309" stroke-width="1.6" marker-end="url(#u06t1-arrow-amber)"/>
  <line x1="271" y1="188" x2="363" y2="175" stroke="#b45309" stroke-width="1.6" marker-end="url(#u06t1-arrow-amber)"/>
  <text x="318" y="249" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#92400e">2 inputs collide; all B covered</text>

  <!-- Panel 3: Bijective -->
  <rect x="426" y="46" width="192" height="212" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
  <text x="522" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#065f46">Bijective (1-1 &amp; Onto)</text>
  <text x="522" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#047857">INVERTIBLE (f&#8315;&#185; exists!)</text>
  <ellipse cx="470" cy="155" rx="28" ry="60" fill="#d1fae5" stroke="#047857" stroke-width="1.6"/>
  <ellipse cx="574" cy="155" rx="28" ry="60" fill="#d1fae5" stroke="#047857" stroke-width="1.6"/>
  <text x="470" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#065f46">A</text>
  <text x="574" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#065f46">B</text>
  <circle cx="470" cy="122" r="4.5" fill="#047857"/>
  <circle cx="470" cy="155" r="4.5" fill="#047857"/>
  <circle cx="470" cy="188" r="4.5" fill="#047857"/>
  <circle cx="574" cy="122" r="4.5" fill="#047857"/>
  <circle cx="574" cy="155" r="4.5" fill="#047857"/>
  <circle cx="574" cy="188" r="4.5" fill="#047857"/>
  <line x1="475" y1="122" x2="567" y2="122" stroke="#047857" stroke-width="1.8" marker-end="url(#u06t1-arrow-green)"/>
  <line x1="475" y1="155" x2="567" y2="155" stroke="#047857" stroke-width="1.8" marker-end="url(#u06t1-arrow-green)"/>
  <line x1="475" y1="188" x2="567" y2="188" stroke="#047857" stroke-width="1.8" marker-end="url(#u06t1-arrow-green)"/>
  <text x="522" y="249" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#065f46">Perfect 1-to-1 pairing; |A|=|B|</text>

  <!-- Panel 4: Neither -->
  <rect x="630" y="46" width="192" height="212" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5"/>
  <text x="726" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#991b1b">Many-One &amp; Into</text>
  <text x="726" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">(Neither 1-1 nor Onto)</text>
  <ellipse cx="674" cy="155" rx="28" ry="60" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.5"/>
  <ellipse cx="778" cy="155" rx="28" ry="60" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="674" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#991b1b">A</text>
  <text x="778" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#334155">B</text>
  <circle cx="674" cy="122" r="4.5" fill="#b91c1c"/>
  <circle cx="674" cy="155" r="4.5" fill="#b91c1c"/>
  <circle cx="674" cy="188" r="4.5" fill="#b91c1c"/>
  <circle cx="778" cy="125" r="4.5" fill="#b91c1c"/>
  <circle cx="778" cy="160" r="4.5" fill="#b91c1c"/>
  <circle cx="778" cy="195" r="4.5" fill="#ffffff" stroke="#b91c1c" stroke-width="1.8"/>
  <line x1="679" y1="122" x2="771" y2="125" stroke="#b91c1c" stroke-width="1.6" marker-end="url(#u06t1-arrow-red)"/>
  <line x1="679" y1="155" x2="771" y2="128" stroke="#b91c1c" stroke-width="1.6" marker-end="url(#u06t1-arrow-red)"/>
  <line x1="679" y1="188" x2="771" y2="160" stroke="#b91c1c" stroke-width="1.6" marker-end="url(#u06t1-arrow-red)"/>
  <text x="726" y="249" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#991b1b">Collision + unused element</text>
</svg>

#### Formulas, Symbols & Conditions

Let $|A| = m$ and $|B| = n$ (for counting relations on $A$, let $|A| = n$):

- **Relation Counts on an $n$-element set $A$:**
  - Total relations $= 2^{n^2}$.
  - Reflexive relations $= 2^{n^2 - n} = 2^{n(n-1)}$ (diagonal fixed, $n^2 - n$ off-diagonal pairs free).
  - Symmetric relations $= 2^{n(n+1)/2}$.
  - Reflexive AND Symmetric relations $= 2^{n(n-1)/2}$.
  - Equivalence relations $= B_n$ (Bell numbers): $B_1 = 1,\ B_2 = 2,\ B_3 = 5,\ B_4 = 15,\ B_5 = 52$.
- **Function Counts from $A$ ($|A| = m$) to $B$ ($|B| = n$):**
  - Total functions $= n^m$.
  - One-one (injective) functions $= {}^nP_m = \dfrac{n!}{(n-m)!}$ if $m \le n$, and $0$ if $m > n$.
  - Onto (surjective) functions (for $m \ge n$):
    $$\sum_{k=0}^{n} (-1)^k \binom{n}{k} (n - k)^m \quad \bigl(\text{for } n = 2:\ 2^m - 2\bigr)$$
    and $0$ if $m < n$.
  - Bijective functions $= n!$ if $m = n$, and $0$ if $m \ne n$.
- **Operations on Equivalence Relations $R, S$ on $X$:**
  - $R^{-1} = R$ is **always** an equivalence relation.
  - $R \cap S$ is **always** an equivalence relation.
  - $R \cup S$ is reflexive and symmetric, **but NOT necessarily transitive**!
- **Self-Inverse (Involution) Functions:** $f(x) = f^{-1}(x) \iff (f \circ f)(x) = x$. For linear $f(x) = ax + b$, this holds when $a = 1, b = 0$ OR $a = -1$ (for any $b$).
- **Intersection of $f$ and $f^{-1}$:** For a **strictly increasing** function, solutions to $f(x) = f^{-1}(x)$ coincide with solutions to $f(x) = x$.

#### Common Mistakes & Traps

1. **Saying $R = \{(1, 2)\}$ is NOT transitive:** No chain $(a, b), (b, c)$ exists in $R$, so transitivity holds *vacuously*! Only fail transitivity when you can exhibit an actual pair $(a, b), (b, c) \in R$ with $(a, c) \notin R$.
2. **Assuming Symmetric Implies Reflexive ($\Delta \subseteq R$):** False! $R = \emptyset$ and $R = \{(1, 2), (2, 1)\}$ are both symmetric yet contain **zero** diagonal pairs!
3. **Confusing Union with Intersection of Equivalence Relations:** $R \cap S$ is *always* an equivalence relation, whereas $R \cup S$ usually breaks transitivity.
4. **Checking Only the Formula, Not Domain & Codomain:** $f(x) = x^2$ is *neither* one-one nor onto on $\mathbb{R} \to \mathbb{R}$, **bijective** on $[0, \infty) \to [0, \infty)$, and *onto only* on $\mathbb{R} \to [0, \infty)$! Always read domain and codomain first.
5. **Picking the Wrong Sign in Quadratic Inverses:** When inverting $f(x) = x + \frac{1}{x}$ or $x^2 - x + 1$, solving the quadratic gives $\pm\sqrt{\cdot s}$. Pick $+$ or $-$ so the output lands inside the original **domain** $A$!

#### AMUEEE Speed Shortcuts

- **Quick Equivalence Check for $ax + by \equiv 0 \pmod{p}$:** Check if $a + b$ is divisible by $p$! If $p \mid (a + b)$, then $ax + by \equiv a(x - y) \pmod{p}$, which is instantly an equivalence relation whenever $\gcd(a, p) = 1$ (e.g., $2x + 5y \equiv 0 \pmod{7}$ since $2 + 5 = 7$!).
- **Bell Number Flash:** Memorize $B_1 = 1, B_2 = 2, B_3 = 5, B_4 = 15$ to count equivalence relations on small sets in 2 seconds.
- **Range Trick for $f(x) = a\sin x + b\cos x + c$:** Range $= \left[c - \sqrt{a^2 + b^2},\, c + \sqrt{a^2 + b^2}\right]$—instant codomain for surjectivity!
- **Remainder-Function Trick:** To find the quadratic remainder of a huge-degree polynomial divided by $x^3 - x = x(x-1)(x+1)$, plug $x = 0, 1, -1$ into $g(x) = ax^2 + bx + c$. Three linear equations finish in 15 seconds.

---

### Solved Examples

#### Example 1 (Basic)
Let $A = \{1, 2, 3\}$ and $R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)\}$. Verify whether $R$ is an equivalence relation and list all equivalence classes.

**Solution:**
- **Reflexive:** $(1, 1), (2, 2), (3, 3) \in R$. Yes!
- **Symmetric:** $(1, 2) \in R$ and $(2, 1) \in R$ (diagonal pairs are self-symmetric). Yes!
- **Transitive:** $(1, 2)$ and $(2, 1)$ give $(1, 1) \in R$; $(2, 1)$ and $(1, 2)$ give $(2, 2) \in R$. No other non-trivial chains exist. Yes!
- Hence $R$ is an **equivalence relation**.
- Equivalence classes: $[1] = [2] = \{1, 2\}$ and $[3] = \{3\}$. Notice they partition $A$ cleanly.

#### Example 2 (Intermediate)
Show that $f : \mathbb{R} - \{2\} \to \mathbb{R} - \{3\}$ defined by $f(x) = \dfrac{3x + 4}{x - 2}$ is bijective, and find $f^{-1}(x)$.

**Solution:**
- **One-one:** Suppose $f(x_1) = f(x_2)$:
  $$\frac{3x_1 + 4}{x_1 - 2} = \frac{3x_2 + 4}{x_2 - 2} \implies 3x_1x_2 - 6x_1 + 4x_2 - 8 = 3x_1x_2 - 6x_2 + 4x_1 - 8$$
  $$\implies 10x_2 = 10x_1 \implies x_1 = x_2$$
- **Onto & Inverse:** Set $y = \dfrac{3x + 4}{x - 2} \implies yx - 2y = 3x + 4 \implies x(y - 3) = 2y + 4 \implies x = \dfrac{2y + 4}{y - 3}$.
  - This is well-defined for every $y \in \mathbb{R} - \{3\}$, and $x \ne 2$ (otherwise $2y + 4 = 2y - 6$, impossible!). So $f$ is onto.
- Hence $f$ is bijective and $f^{-1}(x) = \dfrac{2x + 4}{x - 3}$.

#### Example 3 (Intermediate)
If $f(x) = x^2 - 1$ and $g(x) = 2x + 3$ (both $\mathbb{R} \to \mathbb{R}$), compute $(g \circ f)(x)$ and $(f \circ g)(x)$, and check if they are equal.

**Solution:**
- $(g \circ f)(x) = g(f(x)) = g(x^2 - 1) = 2(x^2 - 1) + 3 = 2x^2 + 1$.
- $(f \circ g)(x) = f(g(x)) = f(2x + 3) = (2x + 3)^2 - 1 = 4x^2 + 12x + 8$.
- Clearly $2x^2 + 1 \ne 4x^2 + 12x + 8$ (e.g., at $x = 0$: $1 \ne 8$), confirming composition is **not commutative**.

#### Example 4 (Advanced)
Find the number of **onto** functions from $X = \{1, 2, 3, 4, 5\}$ to $Y = \{a, b, c\}$.

**Solution:**
- Using the inclusion-exclusion formula for $|X| = m = 5$ and $|Y| = n = 3$:
  $$\text{Total surjections} = 3^5 - \binom{3}{1} 2^5 + \binom{3}{2} 1^5 - \binom{3}{3} 0^5$$
  $$= 243 - 3(32) + 3(1) = 243 - 96 + 3 = 150$$
- Quick check by preimage sizes: $(3, 1, 1)$ gives $3 \times \frac{5!}{3!1!1!} = 60$; $(2, 2, 1)$ gives $3 \times \frac{5!}{2!2!1!} = 90$; total $= 60 + 90 = 150$.

#### Example 5 (AMUEEE Entrance Level)
Let $f : \left[\frac{1}{2}, \infty\right) \to \left[\frac{3}{4}, \infty\right)$ be defined by $f(x) = x^2 - x + 1$. Find the inverse $f^{-1}(x)$ and solve the equation $f(x) = f^{-1}(x)$.

**Solution:**
- Complete the square: $f(x) = \left(x - \frac{1}{2}\right)^2 + \frac{3}{4}$. Since $x \ge \frac{1}{2}$, $f$ is strictly increasing and maps $\left[\frac{1}{2}, \infty\right)$ onto $\left[\frac{3}{4}, \infty\right)$, hence bijective.
- Solve for $x$: $y = \left(x - \frac{1}{2}\right)^2 + \frac{3}{4} \implies x - \frac{1}{2} = +\sqrt{y - \frac{3}{4}}$ (pick $+$ because $x \ge \frac{1}{2}$).
  $$f^{-1}(x) = \frac{1}{2} + \sqrt{x - \frac{3}{4}}$$
- Because $f$ is strictly increasing, $f(x) = f^{-1}(x) \iff f(x) = x$:
  $$x^2 - x + 1 = x \implies x^2 - 2x + 1 = 0 \implies (x - 1)^2 = 0 \implies x = 1$$
  Since $1 \in \left[\frac{1}{2}, \infty\right)$, the solution set is $\{1\}$.

---

### "Try These" (15 Questions — 5 AMUEEE PYQs & 10 Practice)

1. **[AMUEEE 2015]** If $R$ is a relation on a finite set $A$ having $n$ elements, then the total number of relations on $A$ is:
   a) $2^n$
   b) $2^{n^2}$
   c) $n^2$
   d) $n^n$

2. **[AMUEEE 2016]** Let $R$ be a reflexive relation on a finite set $A$ having $n$ elements and let there be $m$ ordered pairs in $R$; then:
   a) $m \ge n$
   b) $m \le n$
   c) $m = n$
   d) None of these

3. **[AMUEEE 2020]** Let $R = \{(1, 3), (4, 2), (2, 4), (2, 3), (3, 1)\}$ be a relation on the set $A = \{1, 2, 3, 4\}$. The relation $R$ is:
   a) reflexive
   b) transitive
   c) not symmetric
   d) a function

4. **[AMUEEE 2023]** The relation $R$ on $\mathbb{R}$ defined as $R = \{(a, b) : a \le b\}$ is:
   a) an equivalence relation
   b) reflexive, symmetric but not transitive
   c) reflexive, transitive but not symmetric
   d) neither reflexive nor symmetric but transitive

5. **[AMUEEE 2024]** The relation $R$ in the set $\{1, 2, 3\}$ given by $R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)\}$ is:
   a) reflexive but neither symmetric nor transitive
   b) symmetric but neither reflexive nor transitive
   c) transitive but neither reflexive nor symmetric
   d) none of the above

6. **[Practice Question]** How many **reflexive** relations can be defined on a set $A$ with $3$ elements?
   a) $8$
   b) $64$
   c) $512$
   d) $32$

7. **[Practice Question]** How many **symmetric** relations can be defined on a set $A$ with $3$ elements?
   a) $16$
   b) $32$
   c) $64$
   d) $128$

8. **[Practice Question]** Which of the following relations on $A = \{1, 2, 3, 4\}$ is an **equivalence relation**?
   a) $\{(1, 1), (2, 2), (3, 3), (4, 4), (1, 2), (2, 1)\}$
   b) $\{(1, 1), (2, 2), (3, 3), (4, 4), (1, 2), (2, 3)\}$
   c) $\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)\}$
   d) $\{(1, 2), (2, 1), (1, 1), (2, 2)\}$

9. **[Practice Question]** The function $f : \mathbb{N} \to \mathbb{N}$ defined by $f(n) = 2n$ is:
   a) neither one-one nor onto
   b) onto but not one-one
   c) bijective
   d) one-one but not onto

10. **[Practice Question]** The total number of **bijective** functions from $A = \{1, 2, 3, 4\}$ to $B = \{p, q, r, s\}$ is:
    a) $16$
    b) $24$
    c) $256$
    d) $12$

11. **[Practice Question]** The number of **onto** functions from a set of $4$ elements to a set of $2$ elements is:
    a) $16$
    b) $12$
    c) $14$
    d) $8$

12. **[Practice Question]** If $f(x) = 3x - 5$ and $g(x) = x^2 + 1$, then $(f \circ g)(2)$ equals:
    a) $10$
    b) $2$
    c) $11$
    d) $5$

13. **[Practice Question]** If $f(x) = \dfrac{2x + 1}{x - 3}$ ($x \ne 3$), then $f^{-1}(x)$ equals (for $x \ne 2$):
    a) $\frac{x - 3}{2x + 1}$
    b) $\frac{3x - 1}{x + 2}$
    c) $\frac{2x - 1}{x + 3}$
    d) $\frac{3x + 1}{x - 2}$

14. **[Practice Question]** The function $f : \mathbb{R} \to \mathbb{R}$ defined by $f(x) = x^3 + 5$ is:
    a) one-one but not onto
    b) bijective
    c) onto but not one-one
    d) neither one-one nor onto

15. **[Practice Question]** On $\mathbb{Z}$, let $aRb \iff a - b$ is divisible by $4$. The equivalence class $[2]$ is:
    a) $\{2, 4, 6, 8, \dots\}$
    b) $\{\dots, -4, 0, 4, 8, \dots\}$
    c) $\{\dots, -6, -2, 2, 6, 10, \dots\}$
    d) $\{\dots, -5, -1, 3, 7, \dots\}$

#### Answer Key (Topic 6.1)
1. b
2. a
3. c
4. c
5. a
6. b
7. c
8. a
9. d
10. b
11. c
12. a
13. d
14. b
15. c

#### Step-by-Step Solutions (Topic 6.1)
1. **b:** The Cartesian product $A \times A$ contains $n^2$ ordered pairs. Each subset of $A \times A$ is a relation, so the total count is $2^{n^2}$.
2. **a:** Reflexivity forces all $n$ diagonal pairs $(a, a)$ for $a \in A$ to belong to $R$, so $m = |R| \ge n$.
3. **c:** Since $(2, 3) \in R$ but $(3, 2) \notin R$, $R$ is not symmetric. It also lacks $(1, 1)$ (not reflexive), lacks $(1, 1)$ from $(1, 3), (3, 1)$ (not transitive), and assigns two outputs ($3, 4$) to $2$ (not a function).
4. **c:** Reflexive ($a \le a$ for all $a$), transitive ($a \le b$ and $b \le c \implies a \le c$), but **not** symmetric ($1 \le 2$ while $2 \not\le 1$).
5. **a:** Contains $(1,1), (2,2), (3,3)$ (reflexive); contains $(1,2)$ without $(2,1)$ (not symmetric); contains $(1,2)$ and $(2,3)$ without $(1,3)$ (not transitive).
6. **b:** Number of reflexive relations on an $n$-element set $= 2^{n^2 - n} = 2^{9 - 3} = 2^6 = 64$.
7. **c:** Number of symmetric relations on an $n$-element set $= 2^{n(n+1)/2} = 2^{3(4)/2} = 2^6 = 64$.
8. **a:** Option (a) includes all $4$ diagonal pairs, both $(1,2)$ and $(2,1)$, and satisfies transitivity cleanly (partition $\{1,2\}, \{3\}, \{4\}$). Options (b)–(d) fail symmetry, reflexivity, or both.
9. **d:** $2n_1 = 2n_2 \implies n_1 = n_2$ (one-one). However, odd natural numbers like $1, 3, 5$ have no preimage in $\mathbb{N}$ (not onto).
10. **b:** Bijections between two $4$-element sets are permutations, counting $4! = 24$.
11. **c:** Onto functions from a $4$-element set to a $2$-element set $= 2^4 - 2 = 16 - 2 = 14$ (subtract the $2$ constant functions).
12. **a:** First evaluate $g(2) = 2^2 + 1 = 5$. Then $(f \circ g)(2) = f(5) = 3(5) - 5 = 10$.
13. **d:** Let $y = \frac{2x + 1}{x - 3} \implies xy - 3y = 2x + 1 \implies x(y - 2) = 3y + 1 \implies x = \frac{3y + 1}{y - 2}$. Swapping variables gives $f^{-1}(x) = \frac{3x + 1}{x - 2}$.
14. **b:** $f'(x) = 3x^2 \ge 0$ (zero only at $x = 0$), so $f$ is strictly increasing (one-one). For every $y \in \mathbb{R}$, $x = (y - 5)^{1/3} \in \mathbb{R}$ gives $f(x) = y$ (onto). Hence bijective.
15. **c:** $[2] = \{x \in \mathbb{Z} : 4 \mid (x - 2)\} = \{4k + 2 : k \in \mathbb{Z}\} = \{\dots, -6, -2, 2, 6, 10, \dots\}$.

---

## Topic 6.2: Inverse Trigonometric Functions

### Concept Explanation

#### Everyday Intuition

A regular trig function like $\sin x$ is a **wave** that repeats every $2\pi$—so $\sin(\pi/6) = \sin(5\pi/6) = \sin(13\pi/6) = \frac{1}{2}$. That makes $\sin x$ **many-one**, so by itself it has *no* inverse!

How do mathematicians fix that? They simply **trim the wave** to one clean monotonic strip that hits every output value **exactly once** (making it bijective!). That chosen strip is the **principal value branch**.

Think of the principal value ranges as two friendly "parking zones" on the unit circle:
- **Right half-circle $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$** (Quadrants IV & I): home to **$\sin^{-1} x$, $\tan^{-1} x$, $\csc^{-1} x$** (odd functions: minus signs pop right out!).
- **Top half-circle $[0, \pi]$** (Quadrants I & II): home to **$\cos^{-1} x$, $\cot^{-1} x$, $\sec^{-1} x$** (minus signs flip across $\pi$: $\cos^{-1}(-x) = \pi - \cos^{-1} x$!).

#### Step-by-Step Concept Mechanism

1. **Domains & Principal Value Branches (Memorize the Two Families!):**
   - **Odd Family (Right Half-Circle — Quadrants IV & I):**
     - $y = \sin^{-1} x$: Domain $[-1, 1]$, Range $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$
     - $y = \tan^{-1} x$: Domain $\mathbb{R}$, Range $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ *(open brackets!)*
     - $y = \csc^{-1} x$: Domain $\mathbb{R} - (-1, 1)$, Range $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right] - \{0\}$
   - **$\pi$-Shift Family (Top Half-Circle — Quadrants I & II):**
     - $y = \cos^{-1} x$: Domain $[-1, 1]$, Range $[0, \pi]$
     - $y = \cot^{-1} x$: Domain $\mathbb{R}$, Range $(0, \pi)$ *(open brackets!)*
     - $y = \sec^{-1} x$: Domain $\mathbb{R} - (-1, 1)$, Range $[0, \pi] - \left\{\dfrac{\pi}{2}\right\}$
2. **Reading $f^{-1}(f(\theta))$ Safely:**
   - $f(f^{-1}(x)) = x$ **always holds** for every $x$ in the domain of $f^{-1}$.
   - **TRAP:** $f^{-1}(f(\theta)) = \theta$ holds **ONLY when $\theta$ is already inside the principal value branch**! Otherwise fold $\theta$ back into the principal branch using allied angles (e.g., $\cos\frac{7\pi}{6} = \cos\left(2\pi - \frac{7\pi}{6}\right) = \cos\frac{5\pi}{6}$).
3. **Triangle Conversion Method:** To evaluate $\sin(\cos^{-1} x)$, $\tan(\sin^{-1} x)$, etc., draw a right triangle with angle $\theta$, mark the two known sides, compute the third by Pythagoras, and read off the outer trig ratio—checking the sign if $x < 0$!
4. **Adding $\tan^{-1} x + \tan^{-1} y$ (Quadrant Check!):**
   - For $xy < 1$: $\tan^{-1} x + \tan^{-1} y = \tan^{-1}\!\left(\dfrac{x + y}{1 - xy}\right)$.
   - For $x > 0, y > 0, xy > 1$: the true sum exceeds $\dfrac{\pi}{2}$, while $\tan^{-1}$ of the negative fraction is negative—so **add $\pi$**: $\pi + \tan^{-1}\!\left(\dfrac{x + y}{1 - xy}\right)$!
   - For $x < 0, y < 0, xy > 1$: **subtract $\pi$**: $-\pi + \tan^{-1}\!\left(\dfrac{x + y}{1 - xy}\right)$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 315" width="100%">
  <rect x="2" y="2" width="836" height="311" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="420" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Principal Value Branch Graphs: sin&#8315;&#185;x, cos&#8315;&#185;x, and tan&#8315;&#185;x</text>

  <!-- Panel 1: y = sin^-1(x) -->
  <rect x="18" y="46" width="256" height="252" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="146" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#1e40af">y = sin&#8315;&#185;x</text>
  <!-- Bounding box dashes -->
  <rect x="65" y="76.5" width="150" height="157" fill="#eff6ff" fill-opacity="0.45" stroke="#93c5fd" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- Axes -->
  <line x1="40" y1="155" x2="255" y2="155" stroke="#334155" stroke-width="1.4"/>
  <line x1="140" y1="70" x2="140" y2="246" stroke="#334155" stroke-width="1.4"/>
  <text x="257" y="159" font-family="Arial, sans-serif" font-size="10" fill="#334155">x</text>
  <text x="145" y="76" font-family="Arial, sans-serif" font-size="10" fill="#334155">y</text>
  <!-- Ticks -->
  <text x="65" y="168" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">&#8722;1</text>
  <text x="215" y="168" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">1</text>
  <text x="134" y="81" text-anchor="end" font-family="Arial, sans-serif" font-size="9.5" fill="#1e40af">&#960;/2</text>
  <text x="134" y="237" text-anchor="end" font-family="Arial, sans-serif" font-size="9.5" fill="#1e40af">&#8722;&#960;/2</text>
  <!-- Curve -->
  <polyline fill="none" stroke="#1d4ed8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"
    points="65.0,233.5 67.6,220.5 75.0,207.4 87.0,194.3 102.5,181.2 120.6,168.1 140.0,155.0 159.4,141.9 177.5,128.8 193.0,115.7 205.0,102.6 212.4,89.5 215.0,76.5"/>
  <circle cx="65.0" cy="233.5" r="4" fill="#1d4ed8"/>
  <circle cx="140.0" cy="155.0" r="3" fill="#1d4ed8"/>
  <circle cx="215.0" cy="76.5" r="4" fill="#1d4ed8"/>
  <text x="146" y="268" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" fill="#334155">Domain: [&#8722;1, 1] &#8226; Strictly Increasing</text>
  <text x="146" y="284" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" font-weight="bold" fill="#1e40af">Range: [&#8722;&#960;/2, &#960;/2] (Odd)</text>

  <!-- Panel 2: y = cos^-1(x) -->
  <rect x="292" y="46" width="256" height="252" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="420" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#047857">y = cos&#8315;&#185;x</text>
  <!-- Bounding box dashes -->
  <rect x="345" y="77.9" width="150" height="157.1" fill="#ecfdf5" fill-opacity="0.55" stroke="#6ee7b7" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- Axes -->
  <line x1="316" y1="235" x2="528" y2="235" stroke="#334155" stroke-width="1.4"/>
  <line x1="420" y1="70" x2="420" y2="250" stroke="#334155" stroke-width="1.4"/>
  <text x="531" y="239" font-family="Arial, sans-serif" font-size="10" fill="#334155">x</text>
  <text x="425" y="76" font-family="Arial, sans-serif" font-size="10" fill="#334155">y</text>
  <!-- Ticks -->
  <text x="345" y="248" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">&#8722;1</text>
  <text x="495" y="248" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">1</text>
  <text x="415" y="82" text-anchor="end" font-family="Arial, sans-serif" font-size="9.5" fill="#047857">&#960;</text>
  <text x="415" y="160" text-anchor="end" font-family="Arial, sans-serif" font-size="9.5" fill="#047857">&#960;/2</text>
  <text x="415" y="233" text-anchor="end" font-family="Arial, sans-serif" font-size="9" fill="#475569">0</text>
  <!-- Curve -->
  <polyline fill="none" stroke="#047857" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"
    points="345.0,77.9 347.6,91.0 355.0,104.1 367.0,117.2 382.5,130.3 400.6,143.4 420.0,156.5 439.4,169.5 457.5,182.6 473.0,195.7 485.0,208.8 492.4,221.9 495.0,235.0"/>
  <circle cx="345.0" cy="77.9" r="4" fill="#047857"/>
  <circle cx="420.0" cy="156.5" r="3" fill="#047857"/>
  <circle cx="495.0" cy="235.0" r="4" fill="#047857"/>
  <text x="420" y="268" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" fill="#334155">Domain: [&#8722;1, 1] &#8226; Strictly Decreasing</text>
  <text x="420" y="284" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" font-weight="bold" fill="#047857">Range: [0, &#960;] (&#960;-shift)</text>

  <!-- Panel 3: y = tan^-1(x) -->
  <rect x="566" y="46" width="256" height="252" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="694" y="66" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#b45309">y = tan&#8315;&#185;x</text>
  <!-- Horizontal asymptotes -->
  <rect x="588" y="76.5" width="212" height="157" fill="#fffbeb" fill-opacity="0.45"/>
  <line x1="588" y1="76.5" x2="800" y2="76.5" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5,4"/>
  <line x1="588" y1="233.5" x2="800" y2="233.5" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5,4"/>
  <!-- Axes -->
  <line x1="588" y1="155" x2="804" y2="155" stroke="#334155" stroke-width="1.4"/>
  <line x1="694" y1="70" x2="694" y2="246" stroke="#334155" stroke-width="1.4"/>
  <text x="807" y="159" font-family="Arial, sans-serif" font-size="10" fill="#334155">x</text>
  <text x="699" y="74" font-family="Arial, sans-serif" font-size="10" fill="#334155">y</text>
  <!-- Asymptote labels -->
  <text x="593" y="88" font-family="Arial, sans-serif" font-size="9.5" fill="#b45309">y = +&#960;/2</text>
  <text x="593" y="229" font-family="Arial, sans-serif" font-size="9.5" fill="#b45309">y = &#8722;&#960;/2</text>
  <text x="722" y="168" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#475569">1</text>
  <text x="666" y="168" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#475569">&#8722;1</text>
  <!-- Curve centered at x=694 -->
  <polyline fill="none" stroke="#b45309" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"
    points="596.0,219.6 610.0,217.5 638.0,210.4 652.0,204.1 666.0,194.3 680.0,178.2 694.0,155.0 708.0,131.8 722.0,115.7 736.0,105.9 750.0,99.6 778.0,92.5 792.0,90.4"/>
  <circle cx="666.0" cy="194.3" r="3.2" fill="#b45309"/>
  <circle cx="694.0" cy="155.0" r="3" fill="#b45309"/>
  <circle cx="722.0" cy="115.7" r="3.2" fill="#b45309"/>
  <text x="694" y="268" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" fill="#334155">Domain: &#8477; &#8226; Asymptotes &#177;&#960;/2</text>
  <text x="694" y="284" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" font-weight="bold" fill="#b45309">Range: (&#8722;&#960;/2, &#960;/2) (Open, Odd)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Negative-Argument Identities:**
  - Odd family: $\sin^{-1}(-x) = -\sin^{-1} x$, $\tan^{-1}(-x) = -\tan^{-1} x$, $\csc^{-1}(-x) = -\csc^{-1} x$.
  - $\pi$-shift family: $\cos^{-1}(-x) = \pi - \cos^{-1} x$, $\cot^{-1}(-x) = \pi - \cot^{-1} x$, $\sec^{-1}(-x) = \pi - \sec^{-1} x$.
- **Reciprocal Identities:**
  - $\sin^{-1}(1/x) = \csc^{-1} x$ ($|x| \ge 1$), $\cos^{-1}(1/x) = \sec^{-1} x$ ($|x| \ge 1$).
  - $\tan^{-1}(1/x) = \cot^{-1} x$ for **$x > 0$**, and $\tan^{-1}(1/x) = \cot^{-1} x - \pi$ for **$x < 0$**!
- **Complementary Pair Identities (Always $= \pi/2$ on shared domain!):**
  - $\sin^{-1} x + \cos^{-1} x = \dfrac{\pi}{2}$, for all $x \in [-1, 1]$.
  - $\tan^{-1} x + \cot^{-1} x = \dfrac{\pi}{2}$, for all $x \in \mathbb{R}$.
  - $\sec^{-1} x + \csc^{-1} x = \dfrac{\pi}{2}$, for all $|x| \ge 1$.
- **Sum / Difference Formulas (with domain checks):**
  - $\tan^{-1} x + \tan^{-1} y = \tan^{-1}\!\left(\dfrac{x + y}{1 - xy}\right)$ if $xy < 1$; add $\pi$ if $x, y > 0, xy > 1$; subtract $\pi$ if $x, y < 0, xy > 1$.
  - $\tan^{-1} x - \tan^{-1} y = \tan^{-1}\!\left(\dfrac{x - y}{1 + xy}\right)$ if $xy > -1$.
  - $\sin^{-1} x \pm \sin^{-1} y = \sin^{-1}\!\left(x\sqrt{1 - y^2} \pm y\sqrt{1 - x^2}\right)$ (for sum when $x^2 + y^2 \le 1$ or $xy < 0$).
  - $\cos^{-1} x \pm \cos^{-1} y = \cos^{-1}\!\left(xy \mp \sqrt{1 - x^2}\sqrt{1 - y^2}\right)$ (for $x, y \in [0, 1]$; note $+$ gives $-$ inside, and $x \le y$ for $\cos^{-1} x - \cos^{-1} y \ge 0$).
- **Double-Angle Conversions (valid on standard principal domains):**
  - $2\tan^{-1} x = \tan^{-1}\!\left(\dfrac{2x}{1 - x^2}\right)$ ($|x| < 1$) $= \sin^{-1}\!\left(\dfrac{2x}{1 + x^2}\right)$ ($|x| \le 1$) $= \cos^{-1}\!\left(\dfrac{1 - x^2}{1 + x^2}\right)$ ($x \ge 0$).
  - $\sin(2\sin^{-1} x) = 2x\sqrt{1 - x^2}$ for all $|x| \le 1$.
- **Trig-Squared Shortcuts:**
  - $\sec^2(\tan^{-1} x) = 1 + x^2$, $\quad \csc^2(\cot^{-1} x) = 1 + x^2$.

#### Common Mistakes & Traps

1. **Cancelling $\cos^{-1}(\cos \theta) = \theta$ Blindly:** $\cos^{-1}\left(\cos\frac{7\pi}{6}\right) \ne \frac{7\pi}{6}$ because $\frac{7\pi}{6} \notin [0, \pi]$! Fold into $[0, \pi]$: $\frac{5\pi}{6}$.
2. **Writing $\cos^{-1}(-x) = -\cos^{-1} x$:** Wrong! $\cos^{-1} x$ is never negative—its range is $[0, \pi]$, so $\cos^{-1}(-x) = \pi - \cos^{-1} x$.
3. **Forgetting the $+\pi$ Correction in $\tan^{-1} x + \tan^{-1} y$:** Adding $\tan^{-1}(2) + \tan^{-1}(3)$ blindly gives $\tan^{-1}(-1) = -\frac{\pi}{4}$ (absurd since both angles are positive!). Because $xy = 6 > 1$, add $\pi$: $\frac{3\pi}{4}$!
4. **Skipping Domain Checks After Solving Equations:** When solving $\tan^{-1}\sqrt{x^2 + x} + \sin^{-1}\sqrt{x^2 + x + 1} = \frac{\pi}{2}$, extraneous roots often push a square root past $1$ (outside $[-1, 1]$). Always plug candidate roots back into the **original** equation!
5. **Confusing $\sin^{-1} x$ with $(\sin x)^{-1}$:** $\sin^{-1} x$ is the inverse *function* ($\arcsin x$), NOT the reciprocal $\frac{1}{\sin x} = \csc x$.

#### AMUEEE Speed Shortcuts

- **Pythagorean Triples Bank:** Memorize $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$, $(20,21,29)$! AMUEEE loves mixing $\frac{8}{17}$, $\frac{15}{17}$, $\frac{3}{5}$, $\frac{4}{5}$, $\frac{12}{13}$—converting every term to $\tan^{-1}$ takes 3 seconds!
- **Golden Pair $\tan^{-1}(1/2) + \tan^{-1}(1/3) = \pi/4$:** Also $\tan^{-1}(1) + \tan^{-1}(2) + \tan^{-1}(3) = \pi$ and $\tan^{-1}(1/2) + \tan^{-1}(1/3) + \tan^{-1}(1) = \pi/2$!
- **Linear System with $\pi/2$:** Given $\sin^{-1} x - \cos^{-1} x = c$, instantly pair it with $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$, add them to get $2\sin^{-1} x = \frac{\pi}{2} + c$, and solve for $x$ in 5 seconds!
- **Comparison Cutoff:** $\sin^{-1} x = \cos^{-1} x$ happens uniquely at $x = \frac{1}{\sqrt{2}}$ ($\frac{\pi}{4}$). Since $\sin^{-1}$ rises and $\cos^{-1}$ falls, $\cos^{-1} x > \sin^{-1} x \iff x \in \left[-1, \frac{1}{\sqrt{2}}\right)$!

---

### Solved Examples

#### Example 1 (Basic)
Find the principal value of $\sin^{-1}\left(-\frac{1}{2}\right) + \cos^{-1}\left(-\frac{1}{\sqrt{2}}\right) + \tan^{-1}(-1)$.

**Solution:**
- $\sin^{-1}\left(-\frac{1}{2}\right) = -\sin^{-1}\left(\frac{1}{2}\right) = -\frac{\pi}{6}$ (inside $[-\pi/2, \pi/2]$).
- $\cos^{-1}\left(-\frac{1}{\sqrt{2}}\right) = \pi - \cos^{-1}\left(\frac{1}{\sqrt{2}}\right) = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$ (inside $[0, \pi]$).
- $\tan^{-1}(-1) = -\frac{\pi}{4}$ (inside $(-\pi/2, \pi/2)$).
- Sum $= -\frac{\pi}{6} + \frac{3\pi}{4} - \frac{\pi}{4} = -\frac{\pi}{6} + \frac{\pi}{2} = \frac{\pi}{3}$.

#### Example 2 (Intermediate)
Evaluate $\tan^{-1}\left(\tan\frac{7\pi}{6}\right) + \sin^{-1}\left(\sin\frac{4\pi}{3}\right)$.

**Solution:**
- For $\tan^{-1}\left(\tan\frac{7\pi}{6}\right)$: $\frac{7\pi}{6} \notin (-\pi/2, \pi/2)$, so subtract $\pi$: $\tan\frac{7\pi}{6} = \tan\left(\pi + \frac{\pi}{6}\right) = \tan\frac{\pi}{6}$. Thus $\tan^{-1}\left(\tan\frac{7\pi}{6}\right) = \frac{\pi}{6}$.
- For $\sin^{-1}\left(\sin\frac{4\pi}{3}\right)$: $\sin\frac{4\pi}{3} = \sin\left(\pi + \frac{\pi}{3}\right) = -\sin\frac{\pi}{3} = \sin\left(-\frac{\pi}{3}\right)$, and $-\frac{\pi}{3} \in [-\pi/2, \pi/2]$. Thus $\sin^{-1}\left(\sin\frac{4\pi}{3}\right) = -\frac{\pi}{3}$.
- Total $= \frac{\pi}{6} - \frac{\pi}{3} = -\frac{\pi}{6}$.

#### Example 3 (Intermediate)
Find the domain of the function $f(x) = \sin^{-1}\!\left(\dfrac{x - 1}{2}\right) + \cos^{-1}(x)$.

**Solution:**
- First term requires $-1 \le \dfrac{x - 1}{2} \le 1 \implies -2 \le x - 1 \le 2 \implies -1 \le x \le 3$.
- Second term requires $-1 \le x \le 1$.
- Intersect both domains: $[-1, 3] \cap [-1, 1] = [-1, 1]$.

#### Example 4 (Advanced)
Prove and compute the exact value of $\tan^{-1}\left(\frac{1}{5}\right) + \tan^{-1}\left(\frac{1}{7}\right) + \tan^{-1}\left(\frac{1}{3}\right) + \tan^{-1}\left(\frac{1}{8}\right)$.

**Solution:**
- Pair the first two ($xy = 1/35 < 1$):
  $$\tan^{-1}\frac{1}{5} + \tan^{-1}\frac{1}{7} = \tan^{-1}\!\left(\frac{\frac{1}{5} + \frac{1}{7}}{1 - \frac{1}{35}}\right) = \tan^{-1}\!\left(\frac{12}{34}\right) = \tan^{-1}\!\left(\frac{6}{17}\right)$$
- Pair the last two ($xy = 1/24 < 1$):
  $$\tan^{-1}\frac{1}{3} + \tan^{-1}\frac{1}{8} = \tan^{-1}\!\left(\frac{\frac{1}{3} + \frac{1}{8}}{1 - \frac{1}{24}}\right) = \tan^{-1}\!\left(\frac{11}{23}\right)$$
- Add the two results ($xy = \frac{66}{391} < 1$):
  $$\tan^{-1}\!\left(\frac{\frac{6}{17} + \frac{11}{23}}{1 - \frac{66}{391}}\right) = \tan^{-1}\!\left(\frac{138 + 187}{391 - 66}\right) = \tan^{-1}\!\left(\frac{325}{325}\right) = \tan^{-1}(1) = \frac{\pi}{4}$$

#### Example 5 (AMUEEE Entrance Level)
Find the exact value of $\tan\!\left(2\tan^{-1}\frac{1}{5} - \frac{\pi}{4}\right)$.

**Solution:**
- First compute $2\tan^{-1}\frac{1}{5} = \tan^{-1}\!\left(\dfrac{2(1/5)}{1 - 1/25}\right) = \tan^{-1}\!\left(\dfrac{2/5}{24/25}\right) = \tan^{-1}\!\left(\dfrac{5}{12}\right)$.
- Now apply $\tan(A - B) = \dfrac{\tan A - \tan B}{1 + \tan A \tan B}$ with $\tan A = \frac{5}{12}$ and $\tan B = \tan\frac{\pi}{4} = 1$:
  $$\tan\!\left(2\tan^{-1}\frac{1}{5} - \frac{\pi}{4}\right) = \frac{\frac{5}{12} - 1}{1 + \frac{5}{12}} = \frac{-7/12}{17/12} = -\frac{7}{17}$$
  *(Notice this exact expression appears in AMUEEE 2016 Q49, yielding $17x^2 - 7x - 10 = 0 \implies x = 1$ or $-10/17$!)*

---

### "Try These" (15 Questions — 5 AMUEEE PYQs & 10 Practice)

1. **[AMUEEE 2015]** If $\cos^{-1} x > \sin^{-1} x$, then $x$ belongs to the interval:
   a) $(-\infty, 0)$
   b) $(-1, 0)$
   c) $\left[0, \frac{1}{\sqrt{2}}\right)$
   d) $\left[-1, \frac{1}{\sqrt{2}}\right)$

2. **[AMUEEE 2017]** If $\sin^{-1} x - \cos^{-1} x = \frac{\pi}{6}$, then the value of $x$ is:
   a) $\frac{\sqrt{3}}{2}$
   b) $\frac{1}{2}$
   c) $-\frac{1}{2}$
   d) $-\frac{\sqrt{3}}{2}$

3. **[AMUEEE 2018]** The value of $\sin(2\sin^{-1} 0.8)$ is:
   a) $0.96$
   b) $0.80$
   c) $0.64$
   d) $0.18$

4. **[AMUEEE 2022]** The value of $\sin^{-1}\!\left(\frac{\sin x + \cos x}{\sqrt{2}}\right)$, for $-\frac{\pi}{4} < x < \frac{\pi}{4}$, is:
   a) $\frac{\pi}{4}$
   b) $x + \frac{\pi}{4}$
   c) $\frac{\pi}{4} - x$
   d) $x$

5. **[AMUEEE 2024]** The value of $\cos^{-1}\!\left(\cos\frac{7\pi}{6}\right)$ is:
   a) $\frac{7\pi}{6}$
   b) $\frac{3\pi}{6}$
   c) $\frac{5\pi}{6}$
   d) $\frac{\pi}{6}$

6. **[Practice Question]** The principal value of $\sin^{-1}\!\left(-\frac{\sqrt{3}}{2}\right)$ is:
   a) $\frac{2\pi}{3}$
   b) $-\frac{\pi}{3}$
   c) $\frac{4\pi}{3}$
   d) $-\frac{\pi}{6}$

7. **[Practice Question]** The principal value of $\cos^{-1}\!\left(-\frac{1}{2}\right)$ is:
   a) $-\frac{\pi}{3}$
   b) $\frac{\pi}{3}$
   c) $\frac{4\pi}{3}$
   d) $\frac{2\pi}{3}$

8. **[Practice Question]** The value of $\tan^{-1}(-\sqrt{3}) + \cot^{-1}(-\sqrt{3})$ is:
   a) $\frac{\pi}{2}$
   b) $\frac{7\pi}{6}$
   c) $-\frac{\pi}{2}$
   d) $\frac{\pi}{6}$

9. **[Practice Question]** The domain of the function $f(x) = \sin^{-1}(2x - 3)$ is:
   a) $[-1, 1]$
   b) $[0, 2]$
   c) $[1, 2]$
   d) $[-2, 2]$

10. **[Practice Question]** The value of $\sin^{-1}\!\left(\sin\frac{5\pi}{6}\right)$ is:
    a) $\frac{\pi}{6}$
    b) $\frac{5\pi}{6}$
    c) $-\frac{\pi}{6}$
    d) $\frac{\pi}{3}$

11. **[Practice Question]** The value of $\tan^{-1}\!\left(\tan\frac{3\pi}{4}\right)$ is:
    a) $\frac{3\pi}{4}$
    b) $\frac{\pi}{4}$
    c) $-\frac{3\pi}{4}$
    d) $-\frac{\pi}{4}$

12. **[Practice Question]** The exact value of $\cos\!\left(\sin^{-1}\frac{3}{5}\right)$ is:
    a) $\frac{3}{4}$
    b) $\frac{4}{5}$
    c) $\frac{5}{4}$
    d) $-\frac{4}{5}$

13. **[Practice Question]** The value of $\tan^{-1}\!\left(\frac{1}{2}\right) + \tan^{-1}\!\left(\frac{1}{3}\right)$ is:
    a) $\frac{\pi}{6}$
    b) $\frac{\pi}{3}$
    c) $\frac{\pi}{4}$
    d) $\frac{\pi}{2}$

14. **[Practice Question]** The principal value branch (range) of $y = \sec^{-1} x$ is:
    a) $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right] - \{0\}$
    b) $[0, \pi] - \left\{\frac{\pi}{2}\right\}$
    c) $(0, \pi)$
    d) $[0, \pi]$

15. **[Practice Question]** The value of $\sec^2(\tan^{-1} 2) + \csc^2(\cot^{-1} 3)$ is:
    a) $13$
    b) $14$
    c) $12$
    d) $15$

#### Answer Key (Topic 6.2)
1. d
2. a
3. a
4. b
5. c
6. b
7. d
8. a
9. c
10. a
11. d
12. b
13. c
14. b
15. d

#### Step-by-Step Solutions (Topic 6.2)
1. **d:** Domain of both functions is $[-1, 1]$. Using $\cos^{-1} x = \frac{\pi}{2} - \sin^{-1} x$, the inequality gives $\frac{\pi}{2} - 2\sin^{-1} x > 0 \implies \sin^{-1} x < \frac{\pi}{4} \implies x < \frac{1}{\sqrt{2}}$. Intersecting with $[-1, 1]$ yields $\left[-1, \frac{1}{\sqrt{2}}\right)$.
2. **a:** Add $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ to $\sin^{-1} x - \cos^{-1} x = \frac{\pi}{6}$: $2\sin^{-1} x = \frac{2\pi}{3} \implies \sin^{-1} x = \frac{\pi}{3} \implies x = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$.
3. **a:** Let $\theta = \sin^{-1}(0.8) \in (0, \pi/2)$. Then $\cos\theta = \sqrt{1 - 0.64} = 0.6$. Hence $\sin(2\theta) = 2\sin\theta\cos\theta = 2(0.8)(0.6) = 0.96$.
4. **b:** $\frac{\sin x + \cos x}{\sqrt{2}} = \sin x \cos\frac{\pi}{4} + \cos x \sin\frac{\pi}{4} = \sin\!\left(x + \frac{\pi}{4}\right)$. Since $-\frac{\pi}{4} < x < \frac{\pi}{4}$, we have $0 < x + \frac{\pi}{4} < \frac{\pi}{2}$, strictly inside $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, so the value is $x + \frac{\pi}{4}$.
5. **c:** Principal range of $\cos^{-1}$ is $[0, \pi]$. Since $\cos\frac{7\pi}{6} = \cos\!\left(2\pi - \frac{7\pi}{6}\right) = \cos\frac{5\pi}{6}$ and $\frac{5\pi}{6} \in [0, \pi]$, the answer is $\frac{5\pi}{6}$.
6. **b:** $\sin^{-1}\!\left(-\frac{\sqrt{3}}{2}\right) = -\sin^{-1}\!\left(\frac{\sqrt{3}}{2}\right) = -\frac{\pi}{3} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
7. **d:** $\cos^{-1}\!\left(-\frac{1}{2}\right) = \pi - \cos^{-1}\!\left(\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3} \in [0, \pi]$.
8. **a:** By the complementary identity $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ for all $x \in \mathbb{R}$, we get $\frac{\pi}{2}$. (Direct check: $-\frac{\pi}{3} + \frac{5\pi}{6} = \frac{\pi}{2}$.)
9. **c:** $-1 \le 2x - 3 \le 1 \implies 2 \le 2x \le 4 \implies 1 \le x \le 2$, i.e. $[1, 2]$.
10. **a:** $\sin\frac{5\pi}{6} = \sin\!\left(\pi - \frac{5\pi}{6}\right) = \sin\frac{\pi}{6}$, and $\frac{\pi}{6} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, so the answer is $\frac{\pi}{6}$.
11. **d:** $\tan\frac{3\pi}{4} = \tan\!\left(\frac{3\pi}{4} - \pi\right) = \tan\!\left(-\frac{\pi}{4}\right)$, and $-\frac{\pi}{4} \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.
12. **b:** Let $\theta = \sin^{-1}\frac{3}{5} \in (0, \pi/2)$. Then $\cos\theta = \sqrt{1 - \frac{9}{25}} = \sqrt{\frac{16}{25}} = \frac{4}{5}$.
13. **c:** Since $\frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6} < 1$, $\tan^{-1}\frac{1}{2} + \tan^{-1}\frac{1}{3} = \tan^{-1}\!\left(\frac{1/2 + 1/3}{1 - 1/6}\right) = \tan^{-1}\!\left(\frac{5/6}{5/6}\right) = \tan^{-1}(1) = \frac{\pi}{4}$.
14. **b:** $\sec^{-1} x$ mirrors $\cos^{-1} x$ (range $[0, \pi]$) with $\frac{\pi}{2}$ excluded because $\sec(\pi/2)$ is undefined, giving $[0, \pi] - \left\{\frac{\pi}{2}\right\}$.
15. **d:** $\sec^2(\tan^{-1} 2) = 1 + \tan^2(\tan^{-1} 2) = 1 + 4 = 5$, and $\csc^2(\cot^{-1} 3) = 1 + \cot^2(\cot^{-1} 3) = 1 + 9 = 10$. Sum $= 5 + 10 = 15$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** The number of equivalence relations on the set $\{1, 2, 3\}$ containing $(1, 2)$ and $(2, 1)$ is:
   a) $3$
   b) $1$
   c) $2$
   d) None of these

2. **[AMUEEE 2019]** Let $A = \{2, 3, 4, 5, \ldots, 16, 17, 18\}$. Let $\approx$ be the equivalence relation on $A \times A$ defined by $(a, b) \approx (c, d)$ if $ad = bc$. Then the number of ordered pairs in the equivalence class of $(3, 2)$ is:
   a) $4$
   b) $5$
   c) $6$
   d) $7$

3. **[AMUEEE 2021]** Which of the following functions is an injective map?
   a) $f(x) = x^2 + 2,\ x \in (-\infty, \infty)$
   b) $f(x) = |x + 2|,\ x \in [-2, \infty)$
   c) $f(x) = (x - 4)(x - 5),\ x \in (-\infty, \infty)$
   d) $f(x) = \frac{4x^2 + 3x - 5}{4 + 3x - 5x^2},\ x \in (-\infty, \infty)$

4. **[AMUEEE 2022]** If $f(x) = 1 + \alpha x$, $\alpha \ne 0$, is the inverse of itself, then the value of $\alpha$ is:
   a) $-1$
   b) $1$
   c) $0$
   d) $2$

5. **[AMUEEE 2022]** The relation $R$ on the set of all integers defined as $xRy$ if and only if $2x + 5y$ is a multiple of $7$ is:
   a) only reflexive
   b) reflexive and symmetric but not transitive
   c) reflexive and transitive but not symmetric
   d) an equivalence relation

6. **[AMUEEE 2023]** If $f : [1, \infty) \to [2, \infty)$ is given by $f(x) = x + \frac{1}{x}$, then $f^{-1}(x)$ equals:
   a) $\frac{x + \sqrt{x^2 - 4}}{2}$
   b) $\frac{x}{1 + x^2}$
   c) $\frac{x - \sqrt{x^2 - 4}}{2}$
   d) $1 + \sqrt{x^2 - 4}$

7. **[AMUEEE 2024]** Let $X = \{a_1, a_2, \dots, a_6\}$ and $Y = \{b_1, b_2, b_3\}$. The number of functions $f$ from $X$ to $Y$ such that $f$ is onto and there are exactly three elements $x$ in $X$ with $f(x) = b_1$ is:
   a) $20$
   b) $90$
   c) $120$
   d) $180$

8. **[AMUEEE 2025]** Let $f(x) = 3^{15} \cdot x + 1$ and $g(x) = 2^{15} \cdot x - 1$. If $(f \circ g)(x) = x$, then $x$ is equal to:
   a) $\frac{2^{15} - 1}{2^{15} - 3^{-15}}$
   b) $\frac{3^{15} - 1}{3^{15} - 2^{-15}}$
   c) $\frac{1 - 3^{-15}}{2^{15} - 3^{-15}}$
   d) $\frac{1 - 2^{-15}}{3^{15} - 2^{-15}}$

9. **[AMUEEE 2026]** Let $\Delta$ be the relation of equality on $\mathbb{R}$, i.e., $\Delta = \{(a, a) : a \in \mathbb{R}\}$, and let $R$ be any arbitrary relation on $\mathbb{R}$. Which one of the following statements is **incorrect**?
   a) $\Delta$ is an equivalence relation.
   b) $\Delta \subseteq R$ if $R$ is a reflexive relation.
   c) $\Delta \subseteq R$ if $R$ is a symmetric relation.
   d) $\Delta$ is also a function from $\mathbb{R}$ to $\mathbb{R}$.

10. **[AMUEEE 2026]** Let $f(x) = x^{135} + x^{125} - x^{115} + x^5 + 1$. When $f(x)$ is divided by $x^3 - x$, let the remainder be $g(x)$. Then $g(x) : \mathbb{R} \to \mathbb{R}$ is:
    a) surjective but not injective
    b) injective but not surjective
    c) neither injective nor surjective
    d) invertible

11. **[AMUEEE 2016]** The solution set of the equation $\sin^{-1} x = 2\tan^{-1} x$ is:
    a) $\{1, 2\}$
    b) $\{-1, 2\}$
    c) $\{-1, 1, 0\}$
    d) $\{1, 1/2, 0\}$

12. **[AMUEEE 2017]** $\sin^{-1}\frac{8}{17} + \sin^{-1}\frac{3}{5}$ is equal to:
    a) $\sin^{-1}\!\left(\frac{77}{85}\right)$
    b) $\tan^{-1}\!\left(\frac{77}{36}\right)$
    c) $\cos^{-1}\!\left(\frac{1}{36}\right)$
    d) Both (a) and (b)

13. **[AMUEEE 2017]** If $\cos^{-1}\sqrt{p} + \cos^{-1}\sqrt{1 - p} + \cos^{-1}\sqrt{1 - q} = \frac{3\pi}{4}$, then the value of $q$ is:
    a) $\frac{1}{\sqrt{2}}$
    b) $1$
    c) $\frac{1}{2}$
    d) $\frac{1}{3}$

14. **[AMUEEE 2020]** The solution set of the equation $\cos^{-1} x - \sin^{-1} x = \sin^{-1}(1 - x)$ is:
    a) $\{-1, 1\}$
    b) $\{0, 1/2\}$
    c) $\{-1, 0\}$
    d) None of these

15. **[AMUEEE 2021]** For $x \in (0, 1]$, the value of $\sin\!\left[\cot^{-1}\{\tan(\cos^{-1} x)\}\right]$ is:
    a) $\frac{\sqrt{1 - x^2}}{x}$
    b) $\frac{x}{\sqrt{1 - x^2}}$
    c) $x$
    d) $\frac{1}{\sqrt{1 - x^2}}$

16. **[AMUEEE 2023]** The value(s) of $x$ satisfying $\tan^{-1}\sqrt{x^2 + x} + \sin^{-1}\sqrt{x^2 + x + 1} = \frac{\pi}{2}$ are:
    a) $0, -1$
    b) $1, -1$
    c) $1, 0$
    d) both (a) and (c)

17. **[AMUEEE 2024]** If $x, y$, and $z$ are in A.P. and $\tan^{-1} x, \tan^{-1} y$, and $\tan^{-1} z$ are also in A.P., then:
    a) $x = y = z$
    b) $2x = 3y = 6z$
    c) $6x = 3y = 2z$
    d) $6x = 4y = 3z$

18. **[AMUEEE 2024]** If $\cos^{-1}\!\left(\frac{2}{3x}\right) + \cos^{-1}\!\left(\frac{3}{4x}\right) = \frac{\pi}{2}$ with $x > \frac{3}{4}$, then $x$ equals:
    a) $\frac{\sqrt{145}}{12}$
    b) $\frac{\sqrt{145}}{10}$
    c) $\frac{\sqrt{146}}{12}$
    d) $\frac{\sqrt{145}}{11}$

19. **[AMUEEE 2025]** The value of $\sin^{-1}\!\left(\frac{15}{17}\right) - \sin^{-1}\!\left(\frac{3}{5}\right)$ is equal to:
    a) $\frac{\pi}{2} - \cos^{-1}\!\left(\frac{36}{85}\right)$
    b) $\frac{\pi}{2} - \sin^{-1}\!\left(\frac{36}{85}\right)$
    c) $\pi - \sin^{-1}\!\left(\frac{77}{85}\right)$
    d) $\pi - \cos^{-1}\!\left(\frac{77}{85}\right)$

20. **[AMUEEE 2026]** The value of $\sin^{-1}\!\left(\frac{12}{13}\right) + \cos^{-1}\!\left(\frac{4}{5}\right) + \tan^{-1}\!\left(\frac{63}{16}\right)$ is equal to:
    a) $\frac{4\pi}{3}$
    b) $\frac{\pi}{2}$
    c) $\pi$
    d) $\frac{\pi}{3}$

21. **[Practice Question]** The total number of distinct **equivalence relations** on a $3$-element set $\{a, b, c\}$ is:
    a) $3$
    b) $5$
    c) $6$
    d) $8$

22. **[Practice Question]** The relation $R$ on $\mathbb{Z}$ given by $aRb \iff |a - b| < 2$ is:
    a) reflexive and symmetric, but not transitive
    b) an equivalence relation
    c) reflexive and transitive, but not symmetric
    d) symmetric only

23. **[Practice Question]** On $A = \{1, 2, 3\}$, the relation $R = \{(1, 2), (2, 1), (1, 1)\}$ is:
    a) reflexive and symmetric
    b) equivalence relation
    c) symmetric and transitive
    d) symmetric only

24. **[Practice Question]** The number of **one-one** functions from a $3$-element set $A$ to a $5$-element set $B$ is:
    a) $125$
    b) $10$
    c) $60$
    d) $243$

25. **[Practice Question]** The number of **onto** functions from a $3$-element set $A$ to a $4$-element set $B$ is:
    a) $0$
    b) $6$
    c) $24$
    d) $64$

26. **[Practice Question]** If $f(x) = \dfrac{1}{1 - x}$ (for $x \ne 0, 1$), then $(f \circ f \circ f)(x)$ equals:
    a) $\frac{1}{1 - x}$
    b) $x$
    c) $\frac{x - 1}{x}$
    d) $1 - x$

27. **[Practice Question]** If $f(x) = 2x + 3$ and $g(x) = x - 1$ on $\mathbb{R} \to \mathbb{R}$, then $(f \circ g)^{-1}(x)$ equals:
    a) $\frac{x - 3}{2}$
    b) $\frac{x + 1}{2}$
    c) $2x + 1$
    d) $\frac{x - 1}{2}$

28. **[Practice Question]** The function $f : \mathbb{R} \to \mathbb{R}$ defined by $f(x) = e^{2x} - e^{-2x}$ is:
    a) one-one but not onto
    b) onto but not one-one
    c) bijective
    d) neither one-one nor onto

29. **[Practice Question]** For $f(x) = x^2$ with codomain $[0, \infty)$ to be **invertible**, which of the following domains works?
    a) $(-\infty, \infty)$
    b) $[0, \infty)$
    c) $[-1, 1]$
    d) $[-2, 2]$

30. **[Practice Question]** If $f(x) = \dfrac{x}{x + 1}$ ($x \ne -1$) and $g(x) = \dfrac{x}{1 - x}$ ($x \ne 1$), then $(f \circ g)(x)$ simplifies to:
    a) $x$
    b) $-x$
    c) $\frac{1}{x}$
    d) $x^2$

31. **[Practice Question]** The exact value of $\tan^{-1}(2) + \tan^{-1}(3)$ is:
    a) $-\frac{\pi}{4}$
    b) $\frac{\pi}{4}$
    c) $\frac{3\pi}{4}$
    d) $\frac{\pi}{2}$

32. **[Practice Question]** The value of $\cos^{-1}\!\left(\frac{1}{2}\right) + 2\sin^{-1}\!\left(\frac{1}{2}\right)$ is:
    a) $\frac{\pi}{2}$
    b) $\frac{2\pi}{3}$
    c) $\frac{\pi}{3}$
    d) $\pi$

33. **[Practice Question]** If $\tan^{-1} x + \tan^{-1} y = \frac{\pi}{4}$ with $xy < 1$, then $x + y + xy$ equals:
    a) $0$
    b) $-1$
    c) $2$
    d) $1$

34. **[Practice Question]** The value of $\cos\!\left(\cos^{-1}\!\left(-\frac{\sqrt{3}}{2}\right) + \frac{\pi}{6}\right)$ is:
    a) $-1$
    b) $0$
    c) $1$
    d) $\frac{1}{2}$

35. **[Practice Question]** The domain of the function $g(x) = \cos^{-1}(x^2 - 2)$ is:
    a) $[-1, 1]$
    b) $[-\sqrt{3}, \sqrt{3}]$
    c) $[-\sqrt{3}, -1] \cup [1, \sqrt{3}]$
    d) $[1, \sqrt{3}]$

36. **[Practice Question]** The value of $2\tan^{-1}\!\left(\frac{1}{2}\right) + \tan^{-1}\!\left(\frac{1}{7}\right)$ is:
    a) $\frac{\pi}{4}$
    b) $\tan^{-1}\!\left(\frac{31}{17}\right)$
    c) $\tan^{-1}\!\left(\frac{17}{31}\right)$
    d) $\tan^{-1}\!\left(\frac{23}{17}\right)$

37. **[Practice Question]** If $\sin^{-1} x + \sin^{-1} y = \frac{2\pi}{3}$, then $\cos^{-1} x + \cos^{-1} y$ equals:
    a) $\frac{2\pi}{3}$
    b) $\frac{\pi}{2}$
    c) $\frac{\pi}{6}$
    d) $\frac{\pi}{3}$

38. **[Practice Question]** The principal value of $\csc^{-1}(-\sqrt{2})$ is:
    a) $-\frac{\pi}{4}$
    b) $\frac{3\pi}{4}$
    c) $\frac{5\pi}{4}$
    d) $-\frac{3\pi}{4}$

39. **[Practice Question]** For any real number $a$, the value of $\cot\!\left(\tan^{-1} a + \cot^{-1} a\right)$ is:
    a) $1$
    b) undefined
    c) $0$
    d) $-1$

40. **[Practice Question]** The value of $\sin^{-1}\!\left(\sin\frac{3\pi}{5}\right)$ is:
    a) $\frac{3\pi}{5}$
    b) $\frac{2\pi}{5}$
    c) $-\frac{2\pi}{5}$
    d) $\frac{\pi}{5}$

### Answer Key (Unit-End Practice Set)
1. c
2. c
3. b
4. a
5. d
6. a
7. c
8. c
9. c
10. d
11. c
12. d
13. c
14. b
15. c
16. a
17. a
18. a
19. a
20. c
21. b
22. a
23. d
24. c
25. a
26. b
27. d
28. c
29. b
30. a
31. c
32. b
33. d
34. a
35. c
36. b
37. d
38. a
39. c
40. b

### Detailed Explanations (Unit-End Practice Set)
1. **c:** Any equivalence relation on $\{1, 2, 3\}$ containing $(1, 2)$ and $(2, 1)$ must group $1$ and $2$ in the same class. Either $3$ stays separate—partition $\{\{1, 2\}, \{3\}\}$—or joins them—partition $\{\{1, 2, 3\}\}$. So there are exactly **$2$** such equivalence relations.
2. **c:** $(a, b) \approx (3, 2) \iff 2a = 3b \iff \frac{a}{b} = \frac{3}{2}$ with $a, b \in \{2, 3, \dots, 18\}$. Thus $(a, b) = (3k, 2k)$ for $k \in \{1, 2, 3, 4, 5, 6\}$ (giving $(3,2), (6,4), (9,6), (12,8), (15,10), (18,12)$): **$6$** ordered pairs.
3. **b:** On $[-2, \infty)$, $x + 2 \ge 0$, so $f(x) = |x + 2| = x + 2$ is strictly increasing and hence **injective**. Options (a), (c) are quadratics symmetric about a vertex on $\mathbb{R}$, and (d) is non-monotonic on $\mathbb{R}$.
4. **a:** Self-inverse means $f(f(x)) = x$: $1 + \alpha(1 + \alpha x) = x \implies \alpha^2 x + (1 + \alpha) = x$ for all $x$. Comparing coefficients gives $\alpha^2 = 1$ and $1 + \alpha = 0 \implies \alpha = -1$.
5. **d:** **Reflexive:** $2x + 5x = 7x$ is a multiple of $7$. **Symmetric:** if $7 \mid (2x + 5y)$, then $2y + 5x = 7(x + y) - (2x + 5y)$ is a multiple of $7$. **Transitive:** if $7 \mid (2x + 5y)$ and $7 \mid (2y + 5z)$, their sum $2x + 7y + 5z$ is divisible by $7$, so $7 \mid (2x + 5z)$. Thus $R$ is an equivalence relation.
6. **a:** Set $y = x + \frac{1}{x} \implies x^2 - yx + 1 = 0 \implies x = \frac{y \pm \sqrt{y^2 - 4}}{2}$. Because the roots have product $1$ and domain is $[1, \infty)$, choose the larger root ($+$ sign). Swapping variables gives $f^{-1}(x) = \frac{x + \sqrt{x^2 - 4}}{2}$.
7. **c:** Pick the $3$ elements mapping to $b_1$ in $\binom{6}{3} = 20$ ways. The remaining $3$ elements must map **onto** $\{b_2, b_3\}$, giving $2^3 - 2 = 6$ surjections. Total $= 20 \times 6 = 120$.
8. **c:** $(f \circ g)(x) = 3^{15}(2^{15}x - 1) + 1 = x \implies (3^{15} \cdot 2^{15} - 1)x = 3^{15} - 1 \implies x = \frac{3^{15} - 1}{3^{15} \cdot 2^{15} - 1}$. Dividing numerator and denominator by $3^{15}$ gives $x = \frac{1 - 3^{-15}}{2^{15} - 3^{-15}}$.
9. **c:** $\Delta$ is an equivalence relation (a is true) and the identity function (d is true); reflexivity means $\Delta \subseteq R$ by definition (b is true). However, a symmetric relation need *not* contain diagonal pairs (e.g., $R = \emptyset$ or $R = \{(1, 2), (2, 1)\}$), so **(c)** is incorrect.
10. **d:** Since the divisor $x^3 - x = x(x - 1)(x + 1)$ has degree $3$, write remainder $g(x) = ax^2 + bx + c$. Evaluating at the roots: $g(0) = f(0) = 1 \implies c = 1$; $g(1) = f(1) = 3 \implies a + b = 2$; $g(-1) = f(-1) = -1 \implies a - b = -2$. Solving gives $a = 0, b = 2, c = 1$, so $g(x) = 2x + 1$, which is linear and bijective on $\mathbb{R} \to \mathbb{R}$, hence **invertible**.
11. **c:** Test $x = 0, 1, -1$: all three satisfy ($\sin^{-1} 0 = 0$; $\sin^{-1}(\pm 1) = \pm \frac{\pi}{2} = 2(\pm \frac{\pi}{4})$). For $x \in (-1, 1) \setminus \{0\}$, taking $\sin$ gives $x = \sin(2\tan^{-1} x) = \frac{2x}{1 + x^2} \implies 1 + x^2 = 2 \implies x^2 = 1$, contradiction. Thus $\{-1, 1, 0\}$.
12. **d:** Let $\alpha = \sin^{-1}\frac{8}{17}$ ($\cos\alpha = \frac{15}{17}$) and $\beta = \sin^{-1}\frac{3}{5}$ ($\cos\beta = \frac{4}{5}$). Then $\sin(\alpha + \beta) = \frac{8}{17}\cdot\frac{4}{5} + \frac{15}{17}\cdot\frac{3}{5} = \frac{77}{85}$ and $\cos(\alpha + \beta) = \frac{60 - 24}{85} = \frac{36}{85} > 0$. So $\alpha + \beta = \sin^{-1}\!\left(\frac{77}{85}\right) = \tan^{-1}\!\left(\frac{77}{36}\right)$ — both (a) and (b).
13. **c:** For $0 \le p \le 1$, $\cos^{-1}\sqrt{1 - p} = \sin^{-1}\sqrt{p}$, so $\cos^{-1}\sqrt{p} + \sin^{-1}\sqrt{p} = \frac{\pi}{2}$. Hence $\cos^{-1}\sqrt{1 - q} = \frac{3\pi}{4} - \frac{\pi}{2} = \frac{\pi}{4} \implies 1 - q = \frac{1}{2} \implies q = \frac{1}{2}$.
14. **b:** Rewrite as $\frac{\pi}{2} - 2\sin^{-1} x = \sin^{-1}(1 - x)$. Taking $\sin$: $\cos(2\sin^{-1} x) = 1 - x \implies 1 - 2x^2 = 1 - x \implies x(2x - 1) = 0 \implies x = 0, \frac{1}{2}$. Checking both in the original equation: $x = 0$ gives $\frac{\pi}{2} = \frac{\pi}{2}$; $x = \frac{1}{2}$ gives $\frac{\pi}{3} - \frac{\pi}{6} = \frac{\pi}{6}$. Both valid!
15. **c:** For $x \in (0, 1]$, let $\theta = \cos^{-1} x \in [0, \pi/2)$. Then $\tan\theta = \frac{\sqrt{1 - x^2}}{x} \ge 0$, so $\phi = \cot^{-1}\!\left(\frac{\sqrt{1 - x^2}}{x}\right) \in (0, \pi/2]$ gives $\cot\phi = \frac{\sqrt{1 - x^2}}{x}$. Thus $\sin\phi = \frac{x}{\sqrt{x^2 + (1 - x^2)}} = x$. *(Note: for $x \in [-1, 0)$, the result is $|x|$.)*
16. **a:** Domain requires $x^2 + x \ge 0$ AND $0 \le x^2 + x + 1 \le 1 \implies -1 \le x^2 + x \le 0$. Together they force $x^2 + x = 0 \implies x = 0$ or $x = -1$. Checking both: $\tan^{-1}(0) + \sin^{-1}(1) = 0 + \frac{\pi}{2} = \frac{\pi}{2}$.
17. **a:** $2y = x + z$ and $2\tan^{-1} y = \tan^{-1} x + \tan^{-1} z$. Taking $\tan$ yields $\frac{2y}{1 - y^2} = \frac{x + z}{1 - xz}$. Using $2y = x + z$, for $y \ne 0$ cancelling gives $1 - y^2 = 1 - xz \implies y^2 = xz$ (and for $y = 1$, $\tan^{-1} x + \tan^{-1} z = \frac{\pi}{2} \implies xz = 1 = y^2$ as well). Thus $(x - z)^2 = (x + z)^2 - 4xz = 4y^2 - 4y^2 = 0 \implies x = y = z$. *(Options (b)–(d) fail even for the degenerate AP triple $(-1, 0, 1)$, so option (a) is the unambiguous key.)*
18. **a:** Since $x > \frac{3}{4}$, both arguments lie in $(0, 1)$. Rewrite as $\cos^{-1}\!\left(\frac{2}{3x}\right) = \sin^{-1}\!\left(\frac{3}{4x}\right)$. Taking $\cos$: $\frac{2}{3x} = \sqrt{1 - \frac{9}{16x^2}} \implies \frac{4}{9x^2} + \frac{9}{16x^2} = 1 \implies \frac{64 + 81}{144x^2} = 1 \implies x^2 = \frac{145}{144} \implies x = \frac{\sqrt{145}}{12}$.
19. **a:** Let $A = \sin^{-1}\frac{15}{17}$ ($\cos A = \frac{8}{17}$) and $B = \sin^{-1}\frac{3}{5}$ ($\cos B = \frac{4}{5}$). Since $\frac{15}{17} > \frac{3}{5}$, $A - B \in (0, \pi/2)$ and $\sin(A - B) = \frac{15}{17}\cdot\frac{4}{5} - \frac{8}{17}\cdot\frac{3}{5} = \frac{36}{85}$. Thus $A - B = \sin^{-1}\!\left(\frac{36}{85}\right) = \frac{\pi}{2} - \cos^{-1}\!\left(\frac{36}{85}\right)$.
20. **c:** Convert to $\tan^{-1}$: $\sin^{-1}\frac{12}{13} = \tan^{-1}\frac{12}{5}$ and $\cos^{-1}\frac{4}{5} = \tan^{-1}\frac{3}{4}$. Since $\frac{12}{5}\cdot\frac{3}{4} = \frac{9}{5} > 1$, add $\pi$: $\pi + \tan^{-1}\!\left(\frac{12/5 + 3/4}{1 - 9/5}\right) = \pi + \tan^{-1}\!\left(-\frac{63}{16}\right) = \pi - \tan^{-1}\frac{63}{16}$. Adding $\tan^{-1}\frac{63}{16}$ gives $\pi$.
21. **b:** Equivalence relations correspond to partitions of a $3$-element set, counted by Bell number $B_3 = 5$: $1$ partition of sizes $(3)$, $3$ partitions of $(2, 1)$, and $1$ partition of $(1, 1, 1)$.
22. **a:** $|a - a| = 0 < 2$ (reflexive); $|a - b| = |b - a|$ (symmetric); but $1R2$ and $2R3$ hold while $|1 - 3| = 2 \not< 2$ (not transitive).
23. **d:** Missing $(2,2)$ and $(3,3)$ (not reflexive). $(2,1)$ and $(1,2)$ are in $R$, yet $(2,2) \notin R$ (not transitive). Every pair $(a,b) \in R$ has its reverse $(b,a) \in R$ (symmetric only).
24. **c:** One-one functions from $3$ elements to $5$ elements $= {}^5P_3 = 5 \times 4 \times 3 = 60$.
25. **a:** Because $|A| = 3 < 4 = |B|$, no function can cover all $4$ elements of $B$. Hence there are **$0$** onto functions.
26. **b:** $(f \circ f)(x) = \frac{1}{1 - \frac{1}{1-x}} = \frac{1 - x}{-x} = \frac{x - 1}{x}$. Applying $f$ again: $(f \circ f \circ f)(x) = \frac{1}{1 - \frac{x-1}{x}} = \frac{x}{1} = x$.
27. **d:** Compute $(f \circ g)(x) = 2(x - 1) + 3 = 2x + 1$. Inverting $y = 2x + 1$ gives $x = \frac{y - 1}{2}$, so $(f \circ g)^{-1}(x) = \frac{x - 1}{2}$.
28. **c:** $f'(x) = 2e^{2x} + 2e^{-2x} > 0$ for all $x \in \mathbb{R}$ (strictly increasing $\implies$ one-one). Also $f(x) \to +\infty$ as $x \to +\infty$ and $f(x) \to -\infty$ as $x \to -\infty$, with continuity giving range $\mathbb{R}$ (onto). Hence bijective.
29. **b:** On $[0, \infty)$, $f(x) = x^2$ is strictly increasing and hits every value in $[0, \infty)$ uniquely, making it bijective and invertible.
30. **a:** $(f \circ g)(x) = \frac{x/(1 - x)}{x/(1 - x) + 1} = \frac{x}{x + (1 - x)} = \frac{x}{1} = x$ (so $f$ and $g$ are mutual inverses!).
31. **c:** Both terms are positive and $xy = 2 \times 3 = 6 > 1$, so add $\pi$: $\pi + \tan^{-1}\!\left(\frac{2 + 3}{1 - 6}\right) = \pi + \tan^{-1}(-1) = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$.
32. **b:** $\cos^{-1}\!\left(\frac{1}{2}\right) = \frac{\pi}{3}$ and $\sin^{-1}\!\left(\frac{1}{2}\right) = \frac{\pi}{6}$. Thus $\frac{\pi}{3} + 2\left(\frac{\pi}{6}\right) = \frac{2\pi}{3}$.
33. **d:** For $xy < 1$, $\tan^{-1}\!\left(\frac{x + y}{1 - xy}\right) = \frac{\pi}{4} \implies \frac{x + y}{1 - xy} = 1 \implies x + y = 1 - xy \implies x + y + xy = 1$.
34. **a:** $\cos^{-1}\!\left(-\frac{\sqrt{3}}{2}\right) = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$. Then $\cos\!\left(\frac{5\pi}{6} + \frac{\pi}{6}\right) = \cos\pi = -1$.
35. **c:** Require $-1 \le x^2 - 2 \le 1 \implies 1 \le x^2 \le 3 \implies 1 \le |x| \le \sqrt{3}$, i.e., $x \in [-\sqrt{3}, -1] \cup [1, \sqrt{3}]$.
36. **b:** First compute $2\tan^{-1}\!\left(\frac{1}{2}\right) = \tan^{-1}\!\left(\frac{1}{1 - 1/4}\right) = \tan^{-1}\!\left(\frac{4}{3}\right)$. Then with $xy = \frac{4}{21} < 1$: $\tan^{-1}\!\left(\frac{4/3 + 1/7}{1 - 4/21}\right) = \tan^{-1}\!\left(\frac{28 + 3}{21 - 4}\right) = \tan^{-1}\!\left(\frac{31}{17}\right)$.
37. **d:** Using $\cos^{-1} u = \frac{\pi}{2} - \sin^{-1} u$: $\cos^{-1} x + \cos^{-1} y = \pi - (\sin^{-1} x + \sin^{-1} y) = \pi - \frac{2\pi}{3} = \frac{\pi}{3}$.
38. **a:** Principal range of $\csc^{-1}$ is $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right] - \{0\}$, and $\csc^{-1}(-x) = -\csc^{-1} x$. Thus $\csc^{-1}(-\sqrt{2}) = -\csc^{-1}(\sqrt{2}) = -\frac{\pi}{4}$.
39. **c:** Since $\tan^{-1} a + \cot^{-1} a = \frac{\pi}{2}$ for all $a \in \mathbb{R}$, $\cot\!\left(\frac{\pi}{2}\right) = 0$.
40. **b:** $\frac{3\pi}{5} \notin \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Fold using $\sin\frac{3\pi}{5} = \sin\!\left(\pi - \frac{3\pi}{5}\right) = \sin\frac{2\pi}{5}$, and $\frac{2\pi}{5} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, giving $\frac{2\pi}{5}$.
