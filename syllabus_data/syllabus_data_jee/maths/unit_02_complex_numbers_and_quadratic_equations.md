# Unit 2: Complex Numbers and Quadratic Equations (Sequence 03 of 14 — Official Unit 02)

*(Prerequisite note: This unit builds directly from strong Class 10 Mathematics — linear equations, factoring, completing the square, the quadratic formula, basic coordinate geometry, and basic trigonometry — with zero prior Class 11 or Class 12 background assumed.)*

## Complete List of JEE Main Topics in Unit 2

- Complex numbers as ordered pairs of reals
- Representation of complex numbers in the form $a + ib$ and their representation in a plane
- Argand diagram
- Algebra of complex numbers
- Modulus and argument (or amplitude) of a complex number
- Quadratic equations in real and complex number systems and their solutions
- Relations between roots and coefficients, nature of roots, and the formation of quadratic equations with given roots

*(Note: For a smooth transition from Class 10 Mathematics, these official syllabus items are organized into 5 clear, progressive topics: Topic 2.1 through Topic 2.5. Out-of-syllabus items such as cube roots of unity $\omega$ are intentionally excluded so your preparation stays laser-focused on the official JEE Main 2027 syllabus.)*

---

## Topic 2.1: Imaginary Unit $i$, Complex Numbers as Ordered Pairs, Algebra & Conjugate

### Full Detailed Explanation

#### Everyday Intuition
In Class 10, whenever you tried to solve $x^2 + 1 = 0$, you wrote "$x^2 = -1$, so no real solution exists" and stopped there. That makes complete sense on the ordinary number line because squaring any positive number gives a positive number, squaring $0$ gives $0$, and squaring any negative number *also* gives a positive number!

Imagine instead that numbers are allowed to live on a flat sheet of paper instead of a single line. Multiplying a number by $-1$ turns an arrow by $180^\circ$ (from $+1$ to $-1$). What if there were a magic **half-turn** operator that turns an arrow by $90^\circ$? Turning by $90^\circ$ *twice* gives a $180^\circ$ turn, which equals multiplying by $-1$! Mathematicians named that $90^\circ$-turn number **$i$** (called **iota**, the imaginary unit), defined by $i^2 = -1$. Once you add $i$ to ordinary real numbers, every quadratic equation in the universe gains exact solutions, and numbers neatly become pairs $(a, b)$ — just like coordinates on graph paper!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Cyclic Powers of Imaginary Unit i and Complex Conjugate Reflection" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u2t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u2t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ar-u2t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Cyclic Powers of i (Period 4) &amp; Mirror Reflection of Conjugate</text>

  <!-- Left panel: Powers of i wheel -->
  <rect x="24" y="42" width="286" height="176" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="167" y="59" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Multiply by i = Rotate 90° Anticlockwise</text>
  <circle cx="167" cy="130" r="52" fill="none" stroke="#64748B" stroke-dasharray="4 3" stroke-width="1.2"/>
  <line x1="94" y1="130" x2="240" y2="130" stroke="#64748B" stroke-opacity="0.5" stroke-width="1"/>
  <line x1="167" y1="68" x2="167" y2="192" stroke="#64748B" stroke-opacity="0.5" stroke-width="1"/>
  <!-- Curved step arrows -->
  <path d="M 213 112 A 52 52 0 0 0 185 83" fill="none" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t1)"/>
  <path d="M 149 83 A 52 52 0 0 0 121 112" fill="none" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t1)"/>
  <path d="M 121 148 A 52 52 0 0 0 149 177" fill="none" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t1)"/>
  <path d="M 185 177 A 52 52 0 0 0 213 148" fill="none" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t1)"/>
  <circle cx="219" cy="130" r="5" fill="#0F9D58"/>
  <circle cx="167" cy="78" r="5" fill="#2563EB"/>
  <circle cx="115" cy="130" r="5" fill="#DC2626"/>
  <circle cx="167" cy="182" r="5" fill="#B8860B"/>
  <text x="231" y="134" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F9D58">1 (i⁴)</text>
  <text x="176" y="74" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#2563EB">i (i¹)</text>
  <text x="80" y="134" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#DC2626">−1 (i²)</text>
  <text x="176" y="191" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#B8860B">−i (i³)</text>
  <text x="210" y="88" font-family="system-ui,sans-serif" font-size="9.5" fill="#2563EB">×i</text>
  <text x="118" y="88" font-family="system-ui,sans-serif" font-size="9.5" fill="#2563EB">×i</text>
  <text x="118" y="177" font-family="system-ui,sans-serif" font-size="9.5" fill="#2563EB">×i</text>
  <text x="210" y="177" font-family="system-ui,sans-serif" font-size="9.5" fill="#2563EB">×i</text>
  <text x="167" y="210" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">iⁿ + iⁿ⁺¹ + iⁿ⁺² + iⁿ⁺³ = 0 (always!)</text>

  <!-- Right panel: Conjugate mirror reflection -->
  <rect x="330" y="42" width="286" height="176" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="473" y="59" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Conjugate z̄ = Mirror Image in Real Axis</text>
  <line x1="365" y1="130" x2="585" y2="130" stroke="currentColor" stroke-width="1.4" marker-end="url(#ag-u2t1)"/>
  <line x1="395" y1="196" x2="395" y2="70" stroke="currentColor" stroke-width="1.4" marker-end="url(#ag-u2t1)"/>
  <text x="580" y="145" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">Re</text>
  <text x="380" y="79" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">Im</text>
  <line x1="395" y1="130" x2="515" y2="88" stroke="#2563EB" stroke-width="2"/>
  <line x1="395" y1="130" x2="515" y2="172" stroke="#DC2626" stroke-width="2"/>
  <line x1="515" y1="93" x2="515" y2="166" stroke="#B8860B" stroke-dasharray="4 3" stroke-width="1.5" marker-end="url(#ar-u2t1)"/>
  <circle cx="515" cy="88" r="5" fill="#2563EB"/>
  <circle cx="515" cy="172" r="5" fill="#DC2626"/>
  <text x="524" y="87" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">z = (a, b)</text>
  <text x="524" y="101" font-family="system-ui,sans-serif" font-size="10" fill="#2563EB">= a + ib</text>
  <text x="524" y="172" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">z̄ = (a, −b)</text>
  <text x="524" y="186" font-family="system-ui,sans-serif" font-size="10" fill="#DC2626">= a − ib</text>
  <text x="480" y="124" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">Flip sign of b</text>
  <text x="473" y="210" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">z + z̄ = 2a (real), z − z̄ = 2ib, z·z̄ = a² + b²</text>
</svg>

1. **The Imaginary Unit $i$ and Its Powers:**
   - We define $i = \sqrt{-1}$, so $i^2 = -1$.
   - Compute successive powers step by step:
     - $i^0 = 1$
     - $i^1 = i$
     - $i^2 = -1$
     - $i^3 = i^2 \cdot i = (-1) \cdot i = -i$
     - $i^4 = i^2 \cdot i^2 = (-1)(-1) = 1$
   - After every $4$ steps, the pattern repeats! So for any integer $n$, divide $n$ by $4$ to write $n = 4q + r$ where remainder $r \in \{0, 1, 2, 3\}$. Then:
     $$i^n = (i^4)^q \cdot i^r = 1^q \cdot i^r = i^r$$
   - Negative powers also work cleanly:
     $$\frac{1}{i} = \frac{1}{i} \cdot \frac{i}{i} = \frac{i}{i^2} = \frac{i}{-1} = -i$$
   - Any **four consecutive integer powers** add to zero: $1 + i + (-1) + (-i) = 0$.

2. **Complex Numbers as Ordered Pairs and Standard Form $a + ib$:**
   - Formally, a **complex number** $z$ is an **ordered pair** of real numbers $(a, b)$, written in standard (rectangular) form as:
     $$z = a + ib, \qquad a, b \in \mathbb{R}$$
   - The first number $a$ is called the **real part**, written $\operatorname{Re}(z) = a$.
   - The second number $b$ is called the **imaginary part**, written $\operatorname{Im}(z) = b$. Notice $\operatorname{Im}(z)$ is a **real number** ($b$, **NOT** $ib$)!
   - The set of all complex numbers is denoted by $\mathbb{C}$.
   - Special cases:
     - If $b = 0$, $z = a + 0i = a$ is **purely real** (so every real number is a complex number: $\mathbb{R} \subset \mathbb{C}$!).
     - If $a = 0$ and $b \neq 0$, $z = ib$ is **purely imaginary**. (Zero, $0 = 0 + 0i$, is treated as both real and purely imaginary in standard school definitions, though JEE questions usually explicitly check $z \neq 0$ or say $\operatorname{Re}(z) = 0, \operatorname{Im}(z) \neq 0$.)
   - **Order matters:** $(2, 3) = 2 + 3i$ is NOT equal to $(3, 2) = 3 + 2i$.
   - **Equality rule:** Two complex numbers are equal if and only if *both* parts match separately:
     $$a + ib = c + id \iff a = c \text{ and } b = d$$
   - **No "<" or ">" order in $\mathbb{C}$:** Inequalities like $2 + 3i > 1 + 5i$ are **meaningless**! You can only compare real numbers (like $\operatorname{Re}(z)$, $\operatorname{Im}(z)$, or length $|z|$).

3. **Algebra of Complex Numbers (Both Ordered-Pair and $a + ib$ Forms):**
   Let $z_1 = (a, b) = a + ib$ and $z_2 = (c, d) = c + id$.
   - **Addition:** Combine real with real, imaginary with imaginary:
     $$(a, b) + (c, d) = (a + c, b + d) \quad \Longleftrightarrow \quad (a + ib) + (c + id) = (a + c) + i(b + d)$$
   - **Subtraction:**
     $$(a, b) - (c, d) = (a - c, b - d) \quad \Longleftrightarrow \quad (a + ib) - (c + id) = (a - c) + i(b - d)$$
   - **Multiplication:** Just expand using normal Class 10 brackets and replace $i^2$ by $-1$:
     $$(a + ib)(c + id) = ac + iad + ibc + i^2 bd = (ac - bd) + i(ad + bc)$$
     In ordered-pair form: $(a, b) \cdot (c, d) = (ac - bd, ad + bc)$.
     Notice how $(0, 1) \cdot (0, 1) = (0 - 1, 0 + 0) = (-1, 0) = -1$! That matches $i^2 = -1$ seamlessly!
   - **Algebraic Laws:** Addition and multiplication in $\mathbb{C}$ obey commutative, associative, and distributive laws just like real numbers.
     - Additive identity: $0 = (0, 0)$. Additive inverse of $z = a + ib$ is $-z = -a - ib$.
     - Multiplicative identity: $1 = (1, 0)$.
   - **Complex Conjugate ($\bar{z}$):** Flip the sign of the imaginary part **only**:
     $$\overline{a + ib} = a - ib$$
     Look at what happens when you multiply $z$ by $\bar{z}$:
     $$z \cdot \bar{z} = (a + ib)(a - ib) = a^2 - (ib)^2 = a^2 - i^2 b^2 = a^2 + b^2$$
     The $i$ vanishes completely and you get a non-negative real number!
   - **Division & Multiplicative Inverse (Rationalizing the Denominator):**
     To divide $\frac{a + ib}{c + id}$ (with $c + id \neq 0$), multiply top and bottom by the conjugate $c - id$ of the denominator:
     $$\frac{a + ib}{c + id} = \frac{(a + ib)(c - id)}{(c + id)(c - id)} = \frac{(ac + bd) + i(bc - ad)}{c^2 + d^2} = \frac{ac + bd}{c^2 + d^2} + i\,\frac{bc - ad}{c^2 + d^2}$$
     Putting $a = 1, b = 0$ gives the **multiplicative inverse** of $z = c + id \neq 0$:
     $$z^{-1} = \frac{1}{c + id} = \frac{c - id}{c^2 + d^2} = \frac{\bar{z}}{|z|^2}$$

4. **Using Conjugates to Test "Purely Real" and "Purely Imaginary":**
   - Since $z + \bar{z} = 2\operatorname{Re}(z)$ and $z - \bar{z} = 2i\operatorname{Im}(z)$:
     - $z$ is **purely real** $\iff \operatorname{Im}(z) = 0 \iff z = \bar{z}$.
     - $z$ is **purely imaginary** (with $z \neq 0$) $\iff \operatorname{Re}(z) = 0 \text{ and } \operatorname{Im}(z) \neq 0 \iff z + \bar{z} = 0$ (and $z \neq 0$).

#### Formulas, Symbols & Conditions
- Fundamental definition:
$$i = \sqrt{-1}, \qquad i^2 = -1, \qquad i^3 = -i, \qquad i^4 = 1$$
- Sum of any $4$ consecutive powers ($n \in \mathbb{Z}$):
$$i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$$
- Ordered-pair arithmetic for $z_1 = (a, b)$, $z_2 = (c, d)$:
$$(a, b) + (c, d) = (a + c, b + d), \qquad (a, b)(c, d) = (ac - bd, ad + bc)$$
- Conjugate properties (valid for all $z, z_1, z_2 \in \mathbb{C}$, with denominator $\neq 0$ in division):
$$\overline{\bar{z}} = z, \qquad \overline{z_1 \pm z_2} = \bar{z}_1 \pm \bar{z}_2, \qquad \overline{z_1 z_2} = \bar{z}_1 \bar{z}_2, \qquad \overline{\left(\frac{z_1}{z_2}\right)} = \frac{\bar{z}_1}{\bar{z}_2}, \qquad \overline{z^n} = (\bar{z})^n$$
- Real and imaginary part extraction:
$$\operatorname{Re}(z) = \frac{z + \bar{z}}{2}, \qquad \operatorname{Im}(z) = \frac{z - \bar{z}}{2i}, \qquad z\bar{z} = (\operatorname{Re}(z))^2 + (\operatorname{Im}(z))^2$$
- Useful fast squares & quotients:
$$(1 + i)^2 = 2i, \qquad (1 - i)^2 = -2i, \qquad \frac{1 + i}{1 - i} = i, \qquad \frac{1 - i}{1 + i} = -i$$
- Note on square roots of negative reals: for positive real numbers $p, q > 0$,
$$\sqrt{-p} \cdot \sqrt{-q} = (i\sqrt{p})(i\sqrt{q}) = i^2 \sqrt{pq} = -\sqrt{pq}$$

#### Common Mistakes & Traps
- **Trap 1 ($\sqrt{a}\sqrt{b} = \sqrt{ab}$ fails when both are negative!):** Writing $\sqrt{-4} \times \sqrt{-9} = \sqrt{(-4)(-9)} = \sqrt{36} = 6$ is **WRONG**! The identity $\sqrt{a}\sqrt{b} = \sqrt{ab}$ only works when *at least one* of $a, b$ is non-negative. Convert to $i$ first: $(2i)(3i) = 6i^2 = -6$.
- **Trap 2 (Writing $\operatorname{Im}(3 - 5i) = -5i$):** Wrong! $\operatorname{Im}(3 - 5i) = -5$, a real number without $i$.
- **Trap 3 (Forgetting the minus sign in $i^2 = -1$ when dividing):** $(a + ib)(a - ib) = a^2 + b^2$, **NOT** $a^2 - b^2$!
- **Trap 4 (Assuming $a = b$ from $a^2 + b^2 = 0$ when $a, b \in \mathbb{C}$):** If $z_1, z_2$ are complex, $z_1^2 + z_2^2 = 0$ does NOT force $z_1 = z_2 = 0$ (example: $1^2 + i^2 = 0$). It only works when $z_1, z_2$ are **real**!
- **Trap 5 (Comparing complex numbers with $<$ or $>$):** Never write $2 + i < 3 + i$; only real quantities (like $x, y$, or $|z|$) can be ordered.
- **Trap 6 (Checking purely imaginary without denominator $\neq 0$ or numerator imag $\neq 0$):** In $\frac{f(\theta)}{g(\theta)}$, always ensure $g(\theta) \neq 0$, and verify the imaginary part is non-zero when "purely imaginary" is asked strictly.

#### JEE Main Speed Shortcuts
- **Instant simplification of $\frac{1 + i}{1 - i}$:** Memorize $\frac{1 + i}{1 - i} = i$ and $\frac{1 - i}{1 + i} = -i$ — they appear constantly in exams and turn ugly powers like $\left(\frac{1 + i}{1 - i}\right)^{99}$ into $i^{99} = -i$ in 2 seconds!
- **Fast $(1 \pm i)^n$:** Group pairs using $(1 + i)^2 = 2i$ and $(1 - i)^2 = -2i$. Example: $(1 + i)^8 = ((1 + i)^2)^4 = (2i)^4 = 16$.
- **Solving equations with both $z$ and $\bar{z}$:** Whenever you see $az^2 + b\bar{z} = 0$ or similar, substitute $z = x + iy$, separate Real $= 0$ and Imag $= 0$, and **factor the imaginary equation first** (usually $y(\dots) = 0$ splits into two instant cases!).
- **Purely imaginary shortcut for $\frac{a + ib}{c + id}$:** Without even writing the denominator, the real part of the numerator after multiplying by $(c - id)$ is simply $ac + bd$. So purely imaginary $\iff ac + bd = 0$ (provided $c + id \neq 0$ and $bc - ad \neq 0$), and purely real $\iff bc - ad = 0$!

---

### Solved Examples (Topic 2.1)

#### Example 1 (Basic Foundation)
**Question:** Evaluate $i^{53} + i^{102} + i^{207} + i^{400}$.
**Solution:**
- Step 1: Divide each exponent by $4$ and keep only the remainder.
- Step 2: $53 = 4(13) + 1 \implies i^{53} = i^1 = i$.
- Step 3: $102 = 4(25) + 2 \implies i^{102} = i^2 = -1$.
- Step 4: $207 = 4(51) + 3 \implies i^{207} = i^3 = -i$.
- Step 5: $400 = 4(100) + 0 \implies i^{400} = i^0 = 1$.
- Step 6: Add them: $i + (-1) + (-i) + 1 = 0$.

#### Example 2 (Basic Foundation)
**Question:** Compute the product of the ordered pairs $(2, -3)$ and $(4, 1)$, and express the answer both as an ordered pair and in the form $a + ib$.
**Solution:**
- Step 1: Rewrite in standard form: $(2, -3) = 2 - 3i$ and $(4, 1) = 4 + i$.
- Step 2: Expand: $(2 - 3i)(4 + i) = 2(4) + 2(i) - 3i(4) - 3i(i) = 8 + 2i - 12i - 3i^2$.
- Step 3: Replace $i^2 = -1$: $8 - 10i - 3(-1) = 8 + 3 - 10i = 11 - 10i$.
- Step 4: Ordered-pair form is $(11, -10)$, and $a + ib$ form is $11 - 10i$.

#### Example 3 (Application)
**Question:** Express $z = \frac{3 - 2i}{2 + 5i}$ in the form $a + ib$, and write its conjugate $\bar{z}$.
**Solution:**
- Step 1: Multiply numerator and denominator by the conjugate of the denominator, $2 - 5i$:
  $$z = \frac{(3 - 2i)(2 - 5i)}{(2 + 5i)(2 - 5i)}$$
- Step 2: Numerator: $6 - 15i - 4i + 10i^2 = 6 - 19i - 10 = -4 - 19i$.
- Step 3: Denominator: $2^2 + 5^2 = 4 + 25 = 29$.
- Step 4: So $z = -\frac{4}{29} - \frac{19}{29}i$.
- Step 5: Flip the sign of the imaginary part to get the conjugate: $\bar{z} = -\frac{4}{29} + \frac{19}{29}i$.

#### Example 4 (Application)
**Question:** Find real numbers $x$ and $y$ such that $(x - 2y) + i(2x + y) = 4 - 2i$.
**Solution:**
- Step 1: Equate real parts: $x - 2y = 4$.
- Step 2: Equate imaginary parts: $2x + y = -2$.
- Step 3: Multiply the second equation by $2$: $4x + 2y = -4$.
- Step 4: Add to the first equation: $(x - 2y) + (4x + 2y) = 4 + (-4) \implies 5x = 0 \implies x = 0$.
- Step 5: Substitute $x = 0$ into $x - 2y = 4 \implies -2y = 4 \implies y = -2$.
- Final check: $(0 - 2(-2)) + i(0 + (-2)) = 4 - 2i$. Exact!

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the complex number $z$ satisfying $z + 2\bar{z} = 6 - 3i$, and also evaluate $z\bar{z}$.
**Solution:**
- Step 1: Let $z = x + iy$ with $x, y \in \mathbb{R}$. Then $\bar{z} = x - iy$.
- Step 2: Substitute into the equation: $(x + iy) + 2(x - iy) = 6 - 3i$.
- Step 3: Group real and imaginary parts: $3x - iy = 6 - 3i$.
- Step 4: Equate parts: $3x = 6 \implies x = 2$, and $-y = -3 \implies y = 3$.
- Step 5: Thus $z = 2 + 3i$, and $z\bar{z} = x^2 + y^2 = 2^2 + 3^2 = 4 + 9 = 13$.

---

### Try These (Topic 2.1)

1. **[Conceptual]** The value of $i^{2027}$ is:
a) $1$
b) $i$
c) $-i$
d) $-1$

2. **[Conceptual]** In ordered-pair notation, the sum $(3, -4) + (-5, 7)$ corresponds to:
a) $-2 + 3i$
b) $2 - 3i$
c) $-8 + 11i$
d) $-2 - 3i$

3. **[Conceptual]** If $z = (2 - 3i)(1 + 4i)$, then $\operatorname{Re}(z)$ and $\operatorname{Im}(z)$ are respectively:
a) $14$ and $5i$
b) $14$ and $5$
c) $-10$ and $5$
d) $14$ and $-5$

4. **[Conceptual]** The multiplicative inverse of $3 + 4i$ is:
a) $\frac{3}{25} + \frac{4}{25}i$
b) $\frac{3}{7} - \frac{4}{7}i$
c) $3 - 4i$
d) $\frac{3}{25} - \frac{4}{25}i$

5. **[Conceptual]** The conjugate of $\frac{1 + i}{1 - i}$ is:
a) $i$
b) $-i$
c) $1$
d) $-1$

6. **[Conceptual]** If $(x + iy)(2 - 3i) = 4 + i$ for $x, y \in \mathbb{R}$, then $(x, y)$ equals:
a) $\left(\frac{5}{13}, \frac{14}{13}\right)$
b) $\left(\frac{11}{13}, \frac{14}{13}\right)$
c) $\left(\frac{5}{13}, -\frac{10}{13}\right)$
d) $\left(\frac{11}{13}, -\frac{10}{13}\right)$

7. **[Conceptual]** The value of the sum $i + i^2 + i^3 + \dots + i^{102}$ is:
a) $0$
b) $1 + i$
c) $-1 + i$
d) $-1 - i$

8. **[Conceptual]** The value of $\sqrt{-9} \times \sqrt{-16}$ is:
a) $12$
b) $-12$
c) $12i$
d) $-12i$

9. **[Conceptual]** If $z = 5 - 2i$, then the value of $z\bar{z} - (z + \bar{z})$ is:
a) $11$
b) $29$
c) $21$
d) $19$

10. **[Conceptual]** The real value of $k$ for which $\frac{2 + ki}{1 + i}$ is purely real is:
a) $2$
b) $-2$
c) $1$
d) $-1$

11. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Let $S = \{z \in \mathbb{C} : 4z^2 + \bar{z} = 0\}$. Then $\sum_{z \in S} |z|^2$ is equal to:
a) $\frac{5}{64}$
b) $\frac{1}{16}$
c) $\frac{3}{16}$
d) $\frac{7}{64}$

12. **[JEE Main 2025 Apr]** Let $z \in \mathbb{C}$ be such that $\frac{z^2 + 3i}{z - 2 + i} = 2 + 3i$. Then the sum of all possible values of $z^2$ is:
a) $19 - 2i$
b) $-19 - 2i$
c) $19 + 2i$
d) $-19 + 2i$

13. **[JEE Main 2024 Apr — 04 Apr Shift 1]** Let $\alpha$ and $\beta$ be the sum and the product of all the non-zero solutions of the equation $(\bar{z})^2 + |z| = 0$, $z \in \mathbb{C}$. Then $4(\alpha^2 + \beta^2)$ is equal to:
a) $6$
b) $8$
c) $2$
d) $4$

14. **[JEE Main 2023 Apr — 08 Apr Shift 2]** Let $A = \left\{\theta \in (0, 2\pi) : \frac{1 + 2i\sin\theta}{1 - i\sin\theta} \text{ is purely imaginary}\right\}$. Then the sum of the elements in $A$ is:
a) $4\pi$
b) $3\pi$
c) $\pi$
d) $2\pi$

15. **[JEE Main 2024 Apr — 08 Apr Shift 2]** The sum of all possible values of $\theta \in [-\pi, 2\pi]$, for which $\frac{1 + i\cos\theta}{1 - 2i\cos\theta}$ is purely imaginary, is equal to:
a) $3\pi$
b) $2\pi$
c) $5\pi$
d) $4\pi$

### Answer Key (Topic 2.1)

1. c
2. a
3. b
4. d
5. b
6. a
7. c
8. b
9. d
10. a
11. c
12. b
13. d
14. a
15. a

### Step-by-Step Solutions (Topic 2.1)

1. **c:** Divide $2027$ by $4$: $2027 = 4 \times 506 + 3$. Therefore $i^{2027} = (i^4)^{506} \cdot i^3 = 1 \cdot (-i) = -i$.
2. **a:** Add component by component: $(3 + (-5), -4 + 7) = (-2, 3)$, which in $a + ib$ form is $-2 + 3i$.
3. **b:** Expand: $(2 - 3i)(1 + 4i) = 2 + 8i - 3i - 12i^2 = 2 + 5i + 12 = 14 + 5i$. So $\operatorname{Re}(z) = 14$ and $\operatorname{Im}(z) = 5$ (without the $i$).
4. **d:** Multiplicative inverse is $\frac{1}{3 + 4i} = \frac{3 - 4i}{(3 + 4i)(3 - 4i)} = \frac{3 - 4i}{9 + 16} = \frac{3}{25} - \frac{4}{25}i$.
5. **b:** Simplify first: $\frac{1 + i}{1 - i} = \frac{(1 + i)^2}{(1 - i)(1 + i)} = \frac{1 + 2i - 1}{2} = \frac{2i}{2} = i$. Its conjugate is $\bar{i} = -i$.
6. **a:** Divide by $2 - 3i$: $x + iy = \frac{4 + i}{2 - 3i} = \frac{(4 + i)(2 + 3i)}{2^2 + 3^2} = \frac{8 + 12i + 2i - 3}{13} = \frac{5 + 14i}{13}$. Thus $(x, y) = \left(\frac{5}{13}, \frac{14}{13}\right)$.
7. **c:** There are $102$ consecutive powers. The first $100$ form $25$ complete groups of $4$ consecutive powers, each summing to $0$. Only the last two terms remain: $i^{101} + i^{102} = i^1 + i^2 = i - 1 = -1 + i$.
8. **b:** Convert negative square roots using $i$ first: $\sqrt{-9} = 3i$ and $\sqrt{-16} = 4i$. Multiply: $(3i)(4i) = 12i^2 = 12(-1) = -12$.
9. **d:** We have $z\bar{z} = 5^2 + (-2)^2 = 25 + 4 = 29$, and $z + \bar{z} = 2\operatorname{Re}(z) = 2(5) = 10$. Hence $z\bar{z} - (z + \bar{z}) = 29 - 10 = 19$.
10. **a:** Rationalize: $\frac{(2 + ki)(1 - i)}{1^2 + 1^2} = \frac{(2 + k) + (k - 2)i}{2}$. For purely real, the imaginary part must vanish: $k - 2 = 0 \implies k = 2$. (Check: $\frac{2 + 2i}{1 + i} = 2$.)
11. **c:** Put $z = x + iy$ ($x, y \in \mathbb{R}$) into $4z^2 + \bar{z} = 0$: $4(x^2 - y^2 + 2ixy) + (x - iy) = 0$. Separating real and imaginary parts gives $4x^2 - 4y^2 + x = 0$ and $y(8x - 1) = 0$.
    - Case 1 ($y = 0$): $4x^2 + x = 0 \implies x(4x + 1) = 0 \implies z = 0$ or $z = -\frac{1}{4}$. Their $|z|^2$ values are $0$ and $\frac{1}{16}$.
    - Case 2 ($x = \frac{1}{8}$): $4\left(\frac{1}{64}\right) - 4y^2 + \frac{1}{8} = 0 \implies 4y^2 = \frac{3}{16} \implies y^2 = \frac{3}{64}$, giving two conjugate roots with $y = \pm\frac{\sqrt{3}}{8}$. For each, $|z|^2 = x^2 + y^2 = \frac{1}{64} + \frac{3}{64} = \frac{1}{16}$.
    - Total sum: $0 + \frac{1}{16} + \frac{1}{16} + \frac{1}{16} = \frac{3}{16}$.
12. **b:** Cross-multiply: $z^2 + 3i = (2 + 3i)(z - 2 + i) = (2 + 3i)z + (-4 + 2i - 6i - 3) = (2 + 3i)z - 7 - 4i$. Rearrange into a quadratic: $z^2 - (2 + 3i)z + (7 + 7i) = 0$. For its two roots $z_1, z_2$, we have $z_1 + z_2 = 2 + 3i$ and $z_1 z_2 = 7 + 7i$ (also check: this holds for any quadratic over $\mathbb{C}$). Thus $z_1^2 + z_2^2 = (z_1 + z_2)^2 - 2z_1 z_2 = (4 - 9 + 12i) - (14 + 14i) = -19 - 2i$.
13. **d:** Put $z = x + iy$ into $(\bar{z})^2 + |z| = 0$: $(x^2 - y^2 + \sqrt{x^2 + y^2}) - 2ixy = 0$. From the imaginary part, $xy = 0$.
    - If $y = 0$: $x^2 + |x| = 0 \implies |x|(|x| + 1) = 0 \implies x = 0$ (no non-zero solution).
    - If $x = 0$: $-y^2 + |y| = 0 \implies |y|(1 - |y|) = 0$. Non-zero solutions are $|y| = 1 \implies y = \pm 1$, i.e., $z = i$ and $z = -i$.
    - Thus $\alpha = i + (-i) = 0$ and $\beta = i(-i) = -i^2 = 1$, giving $4(\alpha^2 + \beta^2) = 4(0 + 1) = 4$.
14. **a:** Multiply numerator and denominator by $1 + i\sin\theta$: $\frac{(1 + 2i\sin\theta)(1 + i\sin\theta)}{1 + \sin^2\theta} = \frac{(1 - 2\sin^2\theta) + 3i\sin\theta}{1 + \sin^2\theta}$. For purely imaginary, real part $= 0$ and imaginary part $\neq 0$: $1 - 2\sin^2\theta = 0 \implies \sin^2\theta = \frac{1}{2}$ (which guarantees $\sin\theta \neq 0$). For $\theta \in (0, 2\pi)$, the solutions are $\frac{\pi}{4}, \frac{3\pi}{4}, \frac{5\pi}{4}, \frac{7\pi}{4}$. Their sum is $\frac{16\pi}{4} = 4\pi$.
15. **a:** Multiply numerator and denominator by $1 + 2i\cos\theta$: $\frac{(1 + i\cos\theta)(1 + 2i\cos\theta)}{1 + 4\cos^2\theta} = \frac{(1 - 2\cos^2\theta) + 3i\cos\theta}{1 + 4\cos^2\theta}$. Setting real part $= 0$ gives $\cos^2\theta = \frac{1}{2} \implies \cos\theta = \pm\frac{1}{\sqrt{2}}$ (so $\cos\theta \neq 0$, ensuring imaginary part $\neq 0$). On $[-\pi, 2\pi]$, the solutions are $-\frac{3\pi}{4}, -\frac{\pi}{4}, \frac{\pi}{4}, \frac{3\pi}{4}, \frac{5\pi}{4}, \frac{7\pi}{4}$. Their sum is $\frac{(-3 - 1 + 1 + 3 + 5 + 7)\pi}{4} = \frac{12\pi}{4} = 3\pi$.

---
## Topic 2.2: Argand Diagram, Modulus, Argument (Amplitude) & Polar Representation Basics

### Full Detailed Explanation

#### Everyday Intuition
Think of a city map where the center of town is the origin $O(0, 0)$. East–West streets represent the real number line, and North–South avenues represent the imaginary direction. To tell a delivery rider where $z = 3 + 4i$ lives, you have **two natural ways**:
- **Rectangular directions:** "Go $3$ km East and $4$ km North" — that is $(3, 4)$, or $3 + 4i$.
- **Compass & straight-line directions:** "Walk $5$ km straight along a line tilted at angle $\theta \approx 53^\circ$ North of East" — that distance $r = 5$ is the **modulus**, and that angle $\theta$ is the **argument** (or **amplitude**)!

Because complex numbers live on a 2D plane (called the **Argand plane** or **complex plane**), you can literally *see* distances, circles, perpendicular bisectors, and angles — turning tough-looking algebra into simple Class 10 circle and right-triangle geometry!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Argand Plane with Modulus, Argument, Polar Form and 4-Quadrant Principal Argument" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u2t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="ab-u2t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="238" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Argand Plane, Polar Coordinates &amp; Principal Argument (−π, π]</text>

  <!-- Left panel: Argand triangle -->
  <rect x="24" y="42" width="290" height="186" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="169" y="59" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Modulus r &amp; Argument θ</text>
  <line x1="56" y1="184" x2="290" y2="184" stroke="currentColor" stroke-width="1.3" marker-end="url(#ag-u2t2)"/>
  <line x1="90" y1="204" x2="90" y2="70" stroke="currentColor" stroke-width="1.3" marker-end="url(#ag-u2t2)"/>
  <text x="275" y="199" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="currentColor">Re (x)</text>
  <text x="60" y="79" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="currentColor">Im (y)</text>
  <!-- Right triangle -->
  <polygon points="90,184 226,184 226,96" fill="#2563EB" fill-opacity="0.12" stroke="none"/>
  <line x1="90" y1="184" x2="226" y2="96" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u2t2)"/>
  <line x1="226" y1="96" x2="226" y2="184" stroke="#0F9D58" stroke-dasharray="4 3" stroke-width="1.6"/>
  <rect x="216" y="174" width="10" height="10" fill="none" stroke="#0F9D58" stroke-width="1.2"/>
  <path d="M 128 184 A 38 38 0 0 0 122 163" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="135" y="175" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">θ</text>
  <text x="158" y="199" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">a = r cos θ</text>
  <text x="234" y="144" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">b = r sin θ</text>
  <text x="136" y="128" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">r = √(a² + b²)</text>
  <circle cx="226" cy="96" r="4.5" fill="#2563EB"/>
  <text x="228" y="88" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">P(a, b) : z = a + ib</text>
  <text x="77" y="197" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">O</text>
  <text x="169" y="218" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">z = r(cos θ + i sin θ)</text>

  <!-- Right panel: 4-Quadrant Principal Argument -->
  <rect x="330" y="42" width="286" height="186" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="473" y="59" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Principal Argument Formula by Quadrant</text>
  <text x="473" y="73" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(Let acute angle α = tan⁻¹|b / a|)</text>
  <line x1="352" y1="142" x2="594" y2="142" stroke="currentColor" stroke-width="1.3"/>
  <line x1="473" y1="82" x2="473" y2="202" stroke="currentColor" stroke-width="1.3"/>
  <!-- Q1 -->
  <rect x="483" y="88" width="104" height="44" rx="6" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="535" y="106" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">Q I (+, +)</text>
  <text x="535" y="122" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">θ = α</text>
  <!-- Q2 -->
  <rect x="359" y="88" width="104" height="44" rx="6" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.2"/>
  <text x="411" y="106" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">Q II (−, +)</text>
  <text x="411" y="122" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">θ = π − α</text>
  <!-- Q3 -->
  <rect x="359" y="152" width="104" height="44" rx="6" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="1.2"/>
  <text x="411" y="170" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#DC2626">Q III (−, −)</text>
  <text x="411" y="186" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">θ = −(π − α)</text>
  <!-- Q4 -->
  <rect x="483" y="152" width="104" height="44" rx="6" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.2"/>
  <text x="535" y="170" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#B8860B">Q IV (+, −)</text>
  <text x="535" y="186" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">θ = −α</text>
  <text x="473" y="218" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Axes: +Re → 0, +Im → π/2, −Re → π, −Im → −π/2</text>
</svg>

1. **The Argand Diagram:**
   - Every complex number $z = a + ib$ maps uniquely to the point $P(a, b)$ on the 2D coordinate plane.
   - The horizontal axis ($x$-axis) is called the **real axis**.
   - The vertical axis ($y$-axis) is called the **imaginary axis**.
   - Distance between two complex numbers $z_1 = a + ib$ and $z_2 = c + id$ is simply the Class 10 distance formula:
     $$|z_1 - z_2| = \sqrt{(a - c)^2 + (b - d)^2}$$

2. **Modulus ($|z|$):**
   - The **modulus** of $z = a + ib$ is the straight-line distance from the origin $O(0, 0)$ to $P(a, b)$ (by Pythagoras theorem):
     $$|z| = r = \sqrt{a^2 + b^2} \ge 0$$
   - Key connection to the conjugate: $|z|^2 = z\bar{z}$! Memorize this identity — it is the single most useful identity in all of JEE complex-number geometry.

3. **Argument (Amplitude) and Principal Argument:**
   - For a non-zero complex number $z = a + ib$, the **argument** (or **amplitude**) is the angle $\theta$ that the ray $OP$ makes with the **positive real axis** (measured anticlockwise as positive, clockwise as negative).
   - Because adding full circles ($2n\pi$, $n \in \mathbb{Z}$) lands on the same ray, $z$ has infinitely many arguments: $\theta + 2n\pi$.
   - The unique angle lying in the half-open interval $(-\pi, \pi]$ (i.e., $-180^\circ < \theta \le 180^\circ$) is called the **principal argument**, denoted $\arg(z)$ or $\operatorname{Arg}(z)$.
   - **Zero has NO defined argument** ($\arg(0)$ is undefined, because the origin has no direction!).
   - **Reliable 4-step recipe for principal argument:**
     - Step 1: Check the **axes first**: $+a \to 0$; $+ib \to \frac{\pi}{2}$; $-a \to \pi$ (NOT $-\pi$!); $-ib \to -\frac{\pi}{2}$ (for $a, b > 0$).
     - Step 2: Otherwise find the acute angle $\alpha = \tan^{-1}\left|\frac{b}{a}\right| \in \left(0, \frac{\pi}{2}\right)$.
     - Step 3: Identify the **quadrant** of $(a, b)$.
     - Step 4: Output $\theta = \alpha$ (QI), $\pi - \alpha$ (QII), $-(\pi - \alpha) = \alpha - \pi$ (QIII), or $-\alpha$ (QIV).

4. **Polar Representation Basics:**
   - From the right triangle in the diagram, $a = r\cos\theta$ and $b = r\sin\theta$. Substituting into $z = a + ib$ gives the **polar (trigonometric) form**:
     $$z = r(\cos\theta + i\sin\theta)$$
   - When you multiply two numbers in polar form, using Unit 14 angle-addition identities $\cos(A + B)$ and $\sin(A + B)$:
     - **Moduli multiply:** $|z_1 z_2| = r_1 r_2$.
     - **Arguments add** (up to multiples of $2\pi$): $\arg(z_1 z_2) = \arg(z_1) + \arg(z_2) + 2k\pi$ (choose $k \in \{-1, 0, 1\}$ to keep it inside $(-\pi, \pi]$).
   - For division ($z_2 \neq 0$): **moduli divide** and **arguments subtract** (again adjusted by $2k\pi$ into $(-\pi, \pi]$).
   - Similarly, squaring doubles the angle, cubing triples it, and raising to integer power $n$ multiplies the angle by $n$ (and raises $r$ to $r^n$).

5. **Fundamental Loci in the Argand Plane (Super High-Yield in JEE Main!):**
   - **Circle:** $|z - z_0| = r$ ($r > 0$) means "distance from $z$ to fixed center $z_0$ equals $r$". Inside disk: $|z - z_0| \le r$.
   - **Perpendicular Bisector (Straight Line):** $|z - z_1| = |z - z_2|$ means "$z$ is equidistant from $z_1$ and $z_2$".
   - **Linear Half-Plane:** Inequalities like $z(1 + i) + \bar{z}(1 - i) \le c$ simplify immediately when you plug in $z = x + iy$ (here $2x - 2y \le c$).
   - **Constant Angle Locus:** $\arg\left(\frac{z - z_1}{z - z_2}\right) = \theta$ ($\theta \neq 0, \pi$) represents an open circular arc joining $z_1$ and $z_2$ (by Class 10 "angles in the same segment"!). For $\theta = \frac{\pi}{2}$ or $-\frac{\pi}{2}$, it is a semicircle with diameter $z_1 z_2$. Plugging $z = x + iy$ and equating $\tan\theta = \frac{\operatorname{Im}}{\operatorname{Re}}$ always gives the exact circle equation!

#### Formulas, Symbols & Conditions
- Modulus and distance ($z = a + ib$, $z_1, z_2 \in \mathbb{C}$):
$$|z| = \sqrt{a^2 + b^2}, \qquad |z|^2 = z\bar{z}, \qquad |\bar{z}| = |-z| = |z|$$
- Multiplicative & quotient modulus laws ($z_2 \neq 0$ for division, $n \in \mathbb{Z}$):
$$|z_1 z_2| = |z_1||z_2|, \qquad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}, \qquad |z^n| = |z|^n$$
- Parallelogram Law (very handy for eliminating cross terms!):
$$|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2\left(|z_1|^2 + |z_2|^2\right)$$
- Expansion of $|z_1 \pm z_2|^2$:
$$|z_1 \pm z_2|^2 = |z_1|^2 + |z_2|^2 \pm 2\operatorname{Re}(z_1 \bar{z}_2)$$
- Triangle Inequality (for minimum and maximum distances):
$$\big||z_1| - |z_2|\big| \le |z_1 + z_2| \le |z_1| + |z_2|$$
$$\big||z_1| - |z_2|\big| \le |z_1 - z_2| \le |z_1| + |z_2|$$
- Polar form ($r = |z| > 0$, $\theta = \arg(z) \in (-\pi, \pi]$):
$$z = r(\cos\theta + i\sin\theta), \qquad r\cos\theta = a, \qquad r\sin\theta = b$$
- Multiplication & division of arguments (adjusted by $2k\pi$, $k \in \{-1, 0, 1\}$, to lie in $(-\pi, \pi]$):
$$\arg(z_1 z_2) = \arg(z_1) + \arg(z_2) + 2k\pi, \qquad \arg\left(\frac{z_1}{z_2}\right) = \arg(z_1) - \arg(z_2) + 2k\pi$$
- Distance from a fixed point $P$ to a circle with center $C$ and radius $r$ ($d = PC$):
  - Maximum distance $= d + r$ (whether $P$ is inside or outside!).
  - Minimum distance $= |d - r|$ (equals $d - r$ if $P$ is outside, $r - d$ if $P$ is inside, $0$ if $P$ is on the circle).
- Distance between two disjoint disks $(C_1, r_1)$ and $(C_2, r_2)$ with $d = C_1 C_2 > r_1 + r_2$:
  - Minimum distance $= d - (r_1 + r_2)$, maximum distance $= d + (r_1 + r_2)$.

#### Common Mistakes & Traps
- **Trap 1 (Blindly using $\theta = \tan^{-1}(b/a)$!):** For $z = -1 - i$, $\frac{b}{a} = \frac{-1}{-1} = 1$, so naive $\tan^{-1}(1) = \frac{\pi}{4}$ gives Quadrant I — completely wrong! Always check the **signs of $a$ and $b$** first!
- **Trap 2 (Writing $|z_1 + z_2| = |z_1| + |z_2|$):** False in general (equality holds only when $z_1$ and $z_2$ point in the same direction!).
- **Trap 3 (Mixing up $|z|^2$ and $z^2$):** $|z|^2 = a^2 + b^2$ (real), whereas $z^2 = (a^2 - b^2) + 2iab$ (complex!).
- **Trap 4 (Sign of angle in polar form):** $r(\cos\theta - i\sin\theta)$ is NOT in standard polar form; rewrite it as $r(\cos(-\theta) + i\sin(-\theta))$ so the argument is $-\theta$.
- **Trap 5 (Forgetting $\arg$ range when multiplying/dividing):** If $\theta_1 = \frac{2\pi}{3}$ and $\theta_2 = \frac{2\pi}{3}$, their sum $\frac{4\pi}{3}$ lies outside $(-\pi, \pi]$; subtract $2\pi$ to get the principal argument $-\frac{2\pi}{3}$!
- **Trap 6 (Checking denominator zero in loci):** For $\frac{z - 2i}{z + 2i}$ to be purely imaginary, the point $z = -2i$ is excluded even though it lies on the circle $x^2 + y^2 = 4$.

#### JEE Main Speed Shortcuts
- **Instant circle distance trick:** Never solve calculus or equations to maximize/minimize $|z - p|$ over $|z - c| \le r$. Just plot the two centers $c$ and $p$, compute straight-line distance $d = |p - c|$, and answer $d + r$ (max) or $d - r$ (min, if outside)!
- **Spot Pythagorean triples:** JEE loves $3\text{–}4\text{–}5$, $6\text{–}8\text{–}10$, and $5\text{–}12\text{–}13$ distances between circle centers. Always compute $(\Delta x)^2 + (\Delta y)^2$ before expanding squares!
- **Check $\operatorname{Re}(z) = 0$ via circle with diameter:** $\operatorname{Re}\left(\frac{z - z_1}{z - z_2}\right) = 0$ ALWAYS represents the circle with $z_1$ and $z_2$ as endpoints of a **diameter** (excluding $z_2$)! Center $= \frac{z_1 + z_2}{2}$, radius $= \frac{|z_1 - z_2|}{2}$.
- **Check $\left|\frac{z - z_1}{z - z_2}\right| = 1$:** Instantly recognize it as the perpendicular bisector of $z_1$ and $z_2$ without expanding!
- **Check $\tan$ inside $z = a - ia\tan\phi$:** Remember the sign of $\tan\phi$ in Quadrant II/III/IV before reading off the quadrant and modulus $|\sec\phi|$!

---

### Solved Examples (Topic 2.2)

#### Example 1 (Basic Foundation)
**Question:** Find the modulus, principal argument, and polar form of $z = -1 + i\sqrt{3}$.
**Solution:**
- Step 1: Identify $a = -1$ and $b = \sqrt{3}$.
- Step 2: Modulus: $r = |z| = \sqrt{(-1)^2 + (\sqrt{3})^2} = \sqrt{1 + 3} = \sqrt{4} = 2$.
- Step 3: Acute angle: $\alpha = \tan^{-1}\left|\frac{\sqrt{3}}{-1}\right| = \tan^{-1}(\sqrt{3}) = \frac{\pi}{3}$.
- Step 4: Since $a < 0$ and $b > 0$, $z$ lies in **Quadrant II**. Thus $\theta = \pi - \alpha = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$.
- Step 5: Polar form: $z = 2\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right)$.

#### Example 2 (Basic Foundation)
**Question:** Convert $z = 4\left(\cos\left(-\frac{5\pi}{6}\right) + i\sin\left(-\frac{5\pi}{6}\right)\right)$ into rectangular form $a + ib$.
**Solution:**
- Step 1: Evaluate the trigonometric values: $\cos\left(-\frac{5\pi}{6}\right) = \cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2}$ and $\sin\left(-\frac{5\pi}{6}\right) = -\sin\frac{5\pi}{6} = -\frac{1}{2}$.
- Step 2: Multiply by $r = 4$: $z = 4\left(-\frac{\sqrt{3}}{2} - \frac{i}{2}\right) = -2\sqrt{3} - 2i$.

#### Example 3 (Application)
**Question:** If $z$ satisfies $|z - 3 - 4i| = 2$, find the maximum and minimum values of $|z|$.
**Solution:**
- Step 1: The equation $|z - (3 + 4i)| = 2$ represents a circle with center $C(3, 4)$ and radius $r = 2$.
- Step 2: Distance of center $C$ from origin $O(0, 0)$ is $d = OC = \sqrt{3^2 + 4^2} = 5$.
- Step 3: Since $d = 5 > 2 = r$, the origin lies strictly outside the circle.
- Step 4: Minimum value of $|z| = d - r = 5 - 2 = 3$.
- Step 5: Maximum value of $|z| = d + r = 5 + 2 = 7$.

#### Example 4 (Application)
**Question:** Find the Cartesian equation of the locus of $z = x + iy$ satisfying $|z - 1| = |z - i|$.
**Solution:**
- Step 1: Rewrite using distances: $|(x - 1) + iy| = |x + i(y - 1)|$.
- Step 2: Square both sides (both sides are non-negative): $(x - 1)^2 + y^2 = x^2 + (y - 1)^2$.
- Step 3: Expand: $x^2 - 2x + 1 + y^2 = x^2 + y^2 - 2y + 1$.
- Step 4: Cancel $x^2 + y^2 + 1$ from both sides: $-2x = -2y \implies y = x$.
- Geometric check: $y = x$ is the exact perpendicular bisector of $A(1, 0)$ and $B(0, 1)$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the modulus and principal argument of $z = \frac{(1 + i)^3}{1 - i\sqrt{3}}$.
**Solution:**
- Step 1: For $w_1 = 1 + i$: $|w_1| = \sqrt{1^2 + 1^2} = \sqrt{2}$ and $\arg(w_1) = \frac{\pi}{4}$ (Quadrant I).
- Step 2: For $w_2 = 1 - i\sqrt{3}$: $|w_2| = \sqrt{1^2 + (-\sqrt{3})^2} = 2$ and $\arg(w_2) = -\frac{\pi}{3}$ (Quadrant IV).
- Step 3: Modulus of $z$: $|z| = \frac{|w_1|^3}{|w_2|} = \frac{(\sqrt{2})^3}{2} = \frac{2\sqrt{2}}{2} = \sqrt{2}$.
- Step 4: Raw argument: $3\arg(w_1) - \arg(w_2) = \frac{3\pi}{4} - \left(-\frac{\pi}{3}\right) = \frac{9\pi + 4\pi}{12} = \frac{13\pi}{12}$.
- Step 5: Since $\frac{13\pi}{12} > \pi$, subtract $2\pi$ to bring it into $(-\pi, \pi]$: $\arg(z) = \frac{13\pi}{12} - 2\pi = -\frac{11\pi}{12}$.

---

### Try These (Topic 2.2)

1. **[Conceptual]** The modulus of $z = 3 - 4i$ is:
a) $1$
b) $5$
c) $7$
d) $25$

2. **[Conceptual]** The principal argument of $z = -1 - i$ is:
a) $\frac{\pi}{4}$
b) $\frac{3\pi}{4}$
c) $-\frac{3\pi}{4}$
d) $-\frac{\pi}{4}$

3. **[Conceptual]** The principal argument of the complex number $z = -5$ is:
a) $0$
b) $\frac{\pi}{2}$
c) $-\pi$
d) $\pi$

4. **[Conceptual]** The polar form of $z = 1 + i$ is:
a) $\sqrt{2}\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$
b) $2\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$
c) $\sqrt{2}\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right)$
d) $\sqrt{2}\left(\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right)$

5. **[Conceptual]** The distance between the points representing $z_1 = 2 + 3i$ and $z_2 = -1 + 7i$ on the Argand plane is:
a) $4$
b) $5$
c) $7$
d) $\sqrt{101}$

6. **[Conceptual]** If $|z_1| = 3$ and $|z_2| = 4$, then $\left|\frac{z_1^2}{z_2}\right|$ equals:
a) $\frac{3}{4}$
b) $\frac{9}{16}$
c) $\frac{9}{4}$
d) $\frac{3}{2}$

7. **[Conceptual]** The locus $\{z \in \mathbb{C} : |z - 3 - 4i| = 2\}$ represents:
a) A circle with centre $(3, 4)$ and radius $2$
b) A circle with centre $(-3, -4)$ and radius $2$
c) A circle with centre $(3, 4)$ and radius $4$
d) A straight line passing through $(3, 4)$

8. **[Conceptual]** For any complex number $z$, the minimum value of $|z| + |z - 6|$ is:
a) $0$
b) $3$
c) $12$
d) $6$

9. **[Conceptual]** The locus of $z \in \mathbb{C}$ satisfying $|z - 2| = |z + 2|$ is:
a) The real axis ($\operatorname{Im}(z) = 0$)
b) The imaginary axis ($\operatorname{Re}(z) = 0$)
c) The circle $|z| = 2$
d) The line $y = x$

10. **[Conceptual]** If $|z + 4| \le 3$, then the maximum value of $|z + 1|$ is:
a) $3$
b) $4$
c) $6$
d) $7$

11. **[JEE Main 2026 Jan — 23 Jan Shift 2]** If $z = \frac{\sqrt{3}}{2} + \frac{i}{2}$, $i = \sqrt{-1}$, then $(z^{201} - i)^8$ is equal to:
a) $1$
b) $256$
c) $-1$
d) $0$

12. **[JEE Main 2025 Jan]** Let $|z_1 - 8 - 2i| \le 1$ and $|z_2 - 2 + 6i| \le 2$, $z_1, z_2 \in \mathbb{C}$. Then the minimum value of $|z_1 - z_2|$ is:
a) $13$
b) $10$
c) $3$
d) $7$

13. **[JEE Main 2024 Apr — 09 Apr Shift 2]** Let $z$ be a complex number such that the real part of $\frac{z - 2i}{z + 2i}$ is zero. Then, the maximum value of $|z - (6 + 8i)|$ is equal to:
a) $12$
b) $10$
c) $8$
d) $\infty$

14. **[JEE Main 2021 Aug — 26 Aug Shift 1]** The equation $\arg\left(\frac{z - 1}{z + 1}\right) = \frac{\pi}{4}$ represents a circle with:
a) centre at $(0, -1)$ and radius $\sqrt{2}$
b) centre at $(0, 1)$ and radius $\sqrt{2}$
c) centre at $(0, 0)$ and radius $\sqrt{2}$
d) centre at $(0, 1)$ and radius $2$

15. **[JEE Main 2024 Jan — 29 Jan Shift 2]** Let $r$ and $\theta$ respectively be the modulus and amplitude of the complex number $z = 2 - i\left(2\tan\frac{5\pi}{8}\right)$, then $(r, \theta)$ is equal to:
a) $\left(2\sec\frac{3\pi}{8}, \frac{3\pi}{8}\right)$
b) $\left(2\sec\frac{3\pi}{8}, \frac{5\pi}{8}\right)$
c) $\left(2\sec\frac{5\pi}{8}, \frac{3\pi}{8}\right)$
d) $\left(2\sec\frac{11\pi}{8}, \frac{11\pi}{8}\right)$

### Answer Key (Topic 2.2)

1. b
2. c
3. d
4. a
5. b
6. c
7. a
8. d
9. b
10. c
11. b
12. d
13. a
14. b
15. a

### Step-by-Step Solutions (Topic 2.2)

1. **b:** $|3 - 4i| = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5$.
2. **c:** Acute angle $\alpha = \tan^{-1}\left|\frac{-1}{-1}\right| = \frac{\pi}{4}$. Since $(-1, -1)$ lies in Quadrant III, principal argument is $-(\pi - \alpha) = -\left(\pi - \frac{\pi}{4}\right) = -\frac{3\pi}{4}$.
3. **d:** $z = -5 + 0i$ lies on the negative real axis. Because the principal argument lies in $(-\pi, \pi]$, $-\pi$ is excluded and $\arg(-5) = \pi$.
4. **a:** $r = \sqrt{1^2 + 1^2} = \sqrt{2}$, and $(1, 1)$ is in Quadrant I with $\theta = \tan^{-1}(1) = \frac{\pi}{4}$. Hence $1 + i = \sqrt{2}\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$.
5. **b:** $|z_1 - z_2| = |(2 - (-1)) + i(3 - 7)| = |3 - 4i| = \sqrt{9 + 16} = 5$.
6. **c:** By modulus properties, $\left|\frac{z_1^2}{z_2}\right| = \frac{|z_1|^2}{|z_2|} = \frac{3^2}{4} = \frac{9}{4}$.
7. **a:** Rewrite as $|z - (3 + 4i)| = 2$. This is the set of all points at constant distance $2$ from $(3, 4)$, which is a circle with centre $(3, 4)$ and radius $2$.
8. **d:** Geometrically, $|z| + |z - 6|$ is the sum of distances from $z$ to $(0, 0)$ and $(6, 0)$. By the triangle inequality, $|z| + |6 - z| \ge |z + (6 - z)| = 6$, achieved anywhere on the segment $[0, 6]$.
9. **b:** $|z - 2| = |z + 2|$ means $z$ is equidistant from $(2, 0)$ and $(-2, 0)$. The perpendicular bisector of those two points is the $y$-axis (imaginary axis), where $\operatorname{Re}(z) = 0$.
10. **c:** Write $z + 1 = (z + 4) + (-3)$. By the triangle inequality, $|z + 1| \le |z + 4| + |-3| \le 3 + 3 = 6$, attained at $z = -7$ (since $|-7 + 4| = 3$ and $|-7 + 1| = 6$).
11. **b:** In polar form, $z = \cos\frac{\pi}{6} + i\sin\frac{\pi}{6}$ (since $|z| = \sqrt{\frac{3}{4} + \frac{1}{4}} = 1$ and $\arg(z) = \frac{\pi}{6}$). Raising to the 3rd power gives $z^3 = \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} = i$ (check directly: $z^2 = \frac{1}{2} + \frac{i\sqrt{3}}{2}$, then $z^3 = \left(\frac{1}{2} + \frac{i\sqrt{3}}{2}\right)\left(\frac{\sqrt{3}}{2} + \frac{i}{2}\right) = i$). Since $201 = 3 \times 67$, $z^{201} = (z^3)^{67} = i^{67} = i^3 = -i$. Therefore $(z^{201} - i)^8 = (-i - i)^8 = (-2i)^8 = 2^8 i^8 = 256 \times 1 = 256$.
12. **d:** The first disk has centre $C_1(8, 2)$ and radius $r_1 = 1$. The second disk has centre $C_2(2, -6)$ and radius $r_2 = 2$. Distance between centres is $C_1 C_2 = \sqrt{(8 - 2)^2 + (2 - (-6))^2} = \sqrt{36 + 64} = 10$. Since $10 > r_1 + r_2 = 3$, the disks do not overlap, so $\min|z_1 - z_2| = 10 - (1 + 2) = 7$.
13. **a:** Put $z = x + iy$: $\frac{x + i(y - 2)}{x + i(y + 2)} = \frac{[x^2 + (y - 2)(y + 2)] + i[x(y + 2) - x(y - 2)]}{x^2 + (y + 2)^2}$. Real part $= 0$ (with $z \neq -2i$) gives $x^2 + y^2 - 4 = 0$, i.e., a circle centred at $(0, 0)$ of radius $r = 2$. The point $P(6, 8)$ lies at distance $d = \sqrt{6^2 + 8^2} = 10$ from the origin. Hence $\max|z - (6 + 8i)| = d + r = 10 + 2 = 12$ (attained at $z = -\frac{6 + 8i}{5} \neq -2i$).
14. **b:** Put $z = x + iy$: $\frac{(x - 1) + iy}{(x + 1) + iy} = \frac{(x^2 + y^2 - 1) + 2iy}{(x + 1)^2 + y^2}$. For principal argument $\frac{\pi}{4}$ (Quadrant I), we need imaginary part $> 0$ (so $y > 0$) and real part $=$ imaginary part: $x^2 + y^2 - 1 = 2y \implies x^2 + (y - 1)^2 = 2$. Thus $z$ lies on the upper arc of the circle with centre $(0, 1)$ and radius $\sqrt{2}$.
15. **a:** Notice $\frac{5\pi}{8} = \pi - \frac{3\pi}{8}$ is in Quadrant II, so $\tan\frac{5\pi}{8} = -\tan\frac{3\pi}{8} < 0$. Substitute into $z$: $z = 2 - i\left(-2\tan\frac{3\pi}{8}\right) = 2 + i\left(2\tan\frac{3\pi}{8}\right)$. Both real and imaginary parts are strictly positive (since $\frac{3\pi}{8} \in (0, \frac{\pi}{2})$), so $z$ lies in **Quadrant I**! Modulus $r = \sqrt{2^2 + 4\tan^2\frac{3\pi}{8}} = 2\sqrt{1 + \tan^2\frac{3\pi}{8}} = 2\sec\frac{3\pi}{8}$, and principal argument $\theta = \tan^{-1}\left(\frac{2\tan(3\pi/8)}{2}\right) = \frac{3\pi}{8}$.

---
## Topic 2.3: Quadratic Equations in Real & Complex Number Systems; Discriminant & Nature of Roots

### Full Detailed Explanation

#### Everyday Intuition
In Class 10, you learned to draw the U-shaped curve (parabola) $y = ax^2 + bx + c$ and look at where it crosses the $x$-axis — those crossing points are the **real roots** of $ax^2 + bx + c = 0$.
There are only three pictures a U-shaped curve can make relative to the $x$-axis:
- It dips **below** the $x$-axis and cuts it **twice** $\implies 2$ distinct real roots.
- Its lowest tip **barely kisses** the $x$-axis once $\implies 1$ repeated (equal) real root.
- It **floats completely above** the $x$-axis and never touches it $\implies 0$ real roots — and thanks to $i = \sqrt{-1}$ from Topic 2.1, instead of giving up, we find **2 non-real complex conjugate roots**!

The single number $D = b^2 - 4ac$ (the **discriminant**) acts like a microscope that tells you which picture you have *before* you even solve the equation!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Three Discriminant Cases for Quadratic Parabola" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="213" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">How Discriminant D = b² − 4ac Controls Roots (Shown for a &gt; 0)</text>

  <!-- Panel 1: D > 0 -->
  <rect x="22" y="42" width="188" height="162" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="116" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Case 1: D &gt; 0</text>
  <line x1="38" y1="132" x2="194" y2="132" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 52 76 Q 116 206 180 76" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <circle cx="80" cy="132" r="4.5" fill="#DC2626"/>
  <circle cx="152" cy="132" r="4.5" fill="#DC2626"/>
  <text x="72" y="124" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">α</text>
  <text x="155" y="124" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">β</text>
  <text x="116" y="172" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">Cuts x-axis at 2 points</text>
  <text x="116" y="187" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">2 distinct real roots</text>

  <!-- Panel 2: D = 0 -->
  <rect x="226" y="42" width="188" height="162" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.2"/>
  <text x="320" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Case 2: D = 0</text>
  <line x1="242" y1="132" x2="398" y2="132" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 256 76 Q 320 188 384 76" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="320" cy="132" r="4.8" fill="#B8860B"/>
  <text x="320" y="150" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#B8860B">x = −b / (2a)</text>
  <text x="320" y="172" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">Touches x-axis at 1 point</text>
  <text x="320" y="187" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Real &amp; equal roots (α = β)</text>

  <!-- Panel 3: D < 0 -->
  <rect x="430" y="42" width="188" height="162" rx="8" fill="#DC2626" fill-opacity="0.06" stroke="#DC2626" stroke-width="1.2"/>
  <text x="524" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">Case 3: D &lt; 0</text>
  <line x1="446" y1="132" x2="602" y2="132" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 460 72 Q 524 162 588 72" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="524" y="152" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">No x-intercept!</text>
  <text x="524" y="172" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">Complex conjugate pair</text>
  <text x="524" y="187" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">p + iq and p − iq (q ≠ 0)</text>
</svg>

1. **Standard Form & Completing the Square (Works in BOTH $\mathbb{R}$ and $\mathbb{C}$!):**
   - A **quadratic equation** has the form $ax^2 + bx + c = 0$ with leading coefficient $a \neq 0$.
   - Why does the quadratic formula work even when $a, b, c$ are complex numbers? Look at completing the square:
     $$ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a^2}\right] = 0$$
   - Setting this to zero and taking the square root gives the universal **quadratic formula**:
     $$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}, \qquad D = b^2 - 4ac$$
   - When $a, b, c \in \mathbb{R}$ and $D < 0$, write $D = -|D|$, so $\sqrt{D} = i\sqrt{|D|}$. Then the two roots are:
     $$x = \frac{-b \pm i\sqrt{4ac - b^2}}{2a}$$
   - When $a, b, c \in \mathbb{C}$ (complex coefficients), $D$ is itself a complex number $u + iv$, so you first find a complex square root $p + iq$ satisfying $(p + iq)^2 = u + iv$ (step 3 below), then plug it straight into $\frac{-b \pm (p + iq)}{2a}$!

2. **How to Find the Square Root of a Complex Number $u + iv$ ($v \neq 0$):**
   - Set $\sqrt{u + iv} = p + iq$ with $p, q \in \mathbb{R}$.
   - Square both sides: $(p^2 - q^2) + 2ipq = u + iv$.
   - Equate parts: $p^2 - q^2 = u$ and $2pq = v$.
   - Fast third equation (take modulus of both sides): $p^2 + q^2 = \sqrt{u^2 + v^2}$.
   - Now add and subtract $p^2 + q^2$ and $p^2 - q^2$ to get $p^2$ and $q^2$ instantly!
   - Pick the **relative sign** of $p$ and $q$ from $2pq = v$: if $v > 0$, $p$ and $q$ have the **same sign**; if $v < 0$, they have **opposite signs**. Always write $\pm(p + iq)$!

3. **Complete Nature-of-Roots Classification (for $a, b, c \in \mathbb{R}$, $a \neq 0$):**
   - **$D > 0$:** Two **real and distinct** roots.
     - *Extra sharpening when $a, b, c \in \mathbb{Q}$ (rational):* If $D$ is a **perfect square** of a rational number, both roots are **rational**. If $D$ is NOT a perfect square, both roots are **irrational** and appear in a **surd conjugate pair** $p + \sqrt{q}$ and $p - \sqrt{q}$!
     - *Extra sharpening when $a = 1, b, c \in \mathbb{Z}$ (integers):* Roots are **integers** $\iff D$ is a perfect square of an integer! (Check: if $D = m^2$, parity of $m^2$ matches $b^2$, hence matches $b$, so $-b \pm m$ is automatically even!)
   - **$D = 0$:** Two **real and equal** roots: $\alpha = \beta = -\frac{b}{2a}$. Also, the quadratic expression $ax^2 + bx + c$ becomes a perfect square $a\left(x + \frac{b}{2a}\right)^2$.
   - **$D < 0$:** Two **non-real complex conjugate** roots: $p + iq$ and $p - iq$ ($q \neq 0$).
   - **Real vs Complex Coefficient Warning:** If coefficients are **NOT real** (e.g., $x^2 - (3 - 2i)x + (2 - 2i) = 0$), the discriminant test does NOT apply, and complex roots do **NOT** have to occur in conjugate pairs!

4. **Identity vs Equation (Classic JEE Check):**
   - A quadratic equation $ax^2 + bx + c = 0$ can have **at most 2 roots** (Fundamental Theorem of Algebra for degree 2).
   - If it is satisfied by **more than 2 distinct values** of $x$, it is NOT a quadratic equation — it is an **identity** ($0 = 0$), forcing $a = 0$, $b = 0$, and $c = 0$ simultaneously!

5. **Modulus & Reducible Equations:**
   - Many JEE Main questions disguise a quadratic using $|x|$, $|x - c|$, $e^x$, or $2^x$.
   - **Trick A (Substitution):** If only $|x - c|$ and $(x - c)^2 = |x - c|^2$ appear, put $t = |x - c| \ge 0$, solve for $t$, **reject any $t < 0$**, then unpack $|x - c| = t \implies x = c \pm t$!
   - **Trick B (Case Splitting):** When different absolute-value bars like $|x - 2|$ and $|x - 3|$ appear, split the number line at the breakpoints ($x < 2$, $2 \le x < 3$, $x \ge 3$), solve each quadratic, and **keep only roots lying inside that case's interval**!

#### Formulas, Symbols & Conditions
- Quadratic formula ($a \neq 0$; valid for all $a, b, c \in \mathbb{C}$):
$$x = \frac{-b \pm \sqrt{D}}{2a}, \qquad D = b^2 - 4ac$$
- Vertex of the parabola $y = ax^2 + bx + c$ ($a, b, c \in \mathbb{R}$, $a \neq 0$):
$$\left(-\frac{b}{2a},\ -\frac{D}{4a}\right)$$
- Discriminant rules ($a, b, c \in \mathbb{R}$, $a \neq 0$):
  - $D > 0 \iff$ real and distinct roots
  - $D \ge 0 \iff$ real roots (distinct or equal)
  - $D = 0 \iff$ equal real roots $\left(-\frac{b}{2a}\right)$
  - $D < 0 \iff$ non-real complex conjugate roots ($p \pm iq$, $q \neq 0$)
- Conjugate-pair theorems:
  - Real coefficients ($a, b, c \in \mathbb{R}$): $p + iq$ is a root $\implies p - iq$ is also a root.
  - Rational coefficients ($a, b, c \in \mathbb{Q}$): $p + \sqrt{q}$ ($p, q \in \mathbb{Q}$, $\sqrt{q} \notin \mathbb{Q}$) is a root $\implies p - \sqrt{q}$ is also a root.
- Condition for identity ($ax^2 + bx + c = 0$ has $> 2$ distinct roots):
$$a = b = c = 0$$
- Complex square root equations for $\sqrt{u + iv} = \pm(p + iq)$ ($u, v, p, q \in \mathbb{R}$):
$$p^2 - q^2 = u, \qquad p^2 + q^2 = \sqrt{u^2 + v^2}, \qquad 2pq = v$$

#### Common Mistakes & Traps
- **Trap 1 (Forgetting $a \neq 0$!):** In $(m - 2)x^2 + 2(m - 2)x + 2 = 0$, ALWAYS check $m = 2$ separately! If $m = 2$, the equation collapses to $2 = 0$ (no real roots!), which might belong in your answer interval!
- **Trap 2 (Applying conjugate root pairs when coefficients aren't real/rational):** In $x^2 - (2 + \sqrt{3})x + 2\sqrt{3} = 0$, $2$ and $\sqrt{3}$ are roots — the conjugate $-\sqrt{3}$ is NOT a root! Similarly, in $x^2 - (3 - 2i)x + (2 - 2i) = 0$, the roots are $1$ and $2 - 2i$, NOT conjugates!
- **Trap 3 (Forgetting to check case boundaries in modulus equations):** Solving the quadratic in $x < 2$ might spit out $x = 3$ — if you forget to reject $x = 3$ because it fails $x < 2$, you get a wrong root count!
- **Trap 4 (Accepting negative values of $t = |x - c|$ or $t = a^x$):** Remember $|x - c| \ge 0$ and $a^x > 0$!
- **Trap 5 (Missing the $\pm$ sign in square roots):** Every non-zero complex number has **two** opposite square roots, though in the quadratic formula $\frac{-b \pm \sqrt{D}}{2a}$, the $\pm$ already accounts for both!

#### JEE Main Speed Shortcuts
- **Guestimate small integer complex square roots:** For $D = -3 - 4i$ or $-8 - 6i$ or $5 + 12i$, test tiny pairs $(1, 2)$, $(1, 3)$, $(2, 3)$ by checking $p^2 - q^2 = u$ and $2pq = v$ — takes 5 seconds instead of a whole page!
- **Complete the square for "integral roots" problems:** Turn $x^2 + 4x - n = 0$ directly into $(x + 2)^2 = n + 4$. You immediately see $n + 4$ must be a perfect square — no discriminant algebra needed!
- **Even $b$ shortcut ($b = 2B$):** Use $x = \frac{-B \pm \sqrt{B^2 - ac}}{a}$ and check $D/4 = B^2 - ac$ to cut arithmetic errors in half!
- **Zero-effort identity recognition:** Notice when $a, b, c$ are expressions in $x$ or $p$ and you are told "3 distinct roots exist" — set every single coefficient to $0$ immediately!

---

### Solved Examples (Topic 2.3)

#### Example 1 (Basic Foundation)
**Question:** Solve the quadratic equation $2x^2 - 4x + 5 = 0$ in the complex number system.
**Solution:**
- Step 1: Compare with $ax^2 + bx + c = 0$: $a = 2$, $b = -4$, $c = 5$.
- Step 2: Compute the discriminant: $D = b^2 - 4ac = (-4)^2 - 4(2)(5) = 16 - 40 = -24$.
- Step 3: Since $D < 0$, write $\sqrt{D} = \sqrt{-24} = i\sqrt{24} = 2i\sqrt{6}$.
- Step 4: Plug into the quadratic formula: $x = \frac{-(-4) \pm 2i\sqrt{6}}{2(2)} = \frac{4 \pm 2i\sqrt{6}}{4} = 1 \pm \frac{\sqrt{6}}{2}i$.

#### Example 2 (Basic Foundation)
**Question:** Find all real values of $k$ for which the equation $x^2 + 2(k - 1)x + (k + 5) = 0$ has real and equal roots.
**Solution:**
- Step 1: Identify $a = 1$, $b = 2(k - 1)$, $c = k + 5$. (Since $a = 1 \neq 0$, it is always quadratic.)
- Step 2: Equal real roots $\iff D = 0$: $[2(k - 1)]^2 - 4(1)(k + 5) = 0$.
- Step 3: Divide by $4$: $(k - 1)^2 - (k + 5) = 0 \implies (k^2 - 2k + 1) - k - 5 = 0 \implies k^2 - 3k - 4 = 0$.
- Step 4: Factor: $(k - 4)(k + 1) = 0 \implies k = 4$ or $k = -1$.

#### Example 3 (Application)
**Question:** Solve the quadratic equation $z^2 - (5 - i)z + (8 - i) = 0$ over $\mathbb{C}$.
**Solution:**
- Step 1: Here $a = 1$, $b = -(5 - i)$, $c = 8 - i$.
- Step 2: Compute $D = (5 - i)^2 - 4(8 - i) = (25 - 1 - 10i) - 32 + 4i = -8 - 6i$.
- Step 3: Find $\sqrt{-8 - 6i} = p + iq$: we need $p^2 - q^2 = -8$, $2pq = -6$, and $p^2 + q^2 = \sqrt{(-8)^2 + (-6)^2} = \sqrt{100} = 10$.
- Step 4: Add and subtract: $2p^2 = 2 \implies p^2 = 1 \implies p = \pm 1$; $2q^2 = 18 \implies q^2 = 9 \implies q = \pm 3$. Since $2pq = -6 < 0$, $p$ and $q$ have opposite signs: $\sqrt{-8 - 6i} = \pm(1 - 3i)$.
- Step 5: Substitute into the quadratic formula:
  $$z = \frac{(5 - i) \pm (1 - 3i)}{2}$$
  - With $+$ sign: $z = \frac{6 - 4i}{2} = 3 - 2i$.
  - With $-$ sign: $z = \frac{4 + 2i}{2} = 2 + i$.
- Final check: $(3 - 2i) + (2 + i) = 5 - i$ and $(3 - 2i)(2 + i) = 8 - i$. Exact!

#### Example 4 (Application)
**Question:** (a) If $2 + \sqrt{3}$ is a root of $x^2 + px + q = 0$ with $p, q \in \mathbb{Q}$, find $p$ and $q$. (b) Solve $x^2 - (3 + \sqrt{3})x + 3\sqrt{3} = 0$ and explain why $3 - \sqrt{3}$ is not a root.
**Solution:**
- Step 1 (a): Because $p, q \in \mathbb{Q}$ and $2 + \sqrt{3}$ is irrational, its conjugate $2 - \sqrt{3}$ must also be a root.
- Step 2 (a): Sum $= (2 + \sqrt{3}) + (2 - \sqrt{3}) = 4 = -p \implies p = -4$. Product $= (2 + \sqrt{3})(2 - \sqrt{3}) = 4 - 3 = 1 = q \implies q = 1$.
- Step 3 (b): Factor directly: $x^2 - 3x - \sqrt{3}x + 3\sqrt{3} = (x - 3)(x - \sqrt{3}) = 0 \implies x = 3$ or $x = \sqrt{3}$.
- Step 4 (b): The conjugate-root theorem fails here because the coefficients $-(3 + \sqrt{3})$ and $3\sqrt{3}$ are **irrational** (not in $\mathbb{Q}$).

#### Example 5 (JEE Main Entrance Level)
**Question:** Find all real solutions of the equation $x^2 + |x - 2| - 4 = 0$.
**Solution:**
- Step 1: The expression inside the modulus vanishes at $x = 2$. Split into two cases.
- Step 2 (Case 1: $x \ge 2$): Here $|x - 2| = x - 2$, so $x^2 + (x - 2) - 4 = 0 \implies x^2 + x - 6 = 0 \implies (x + 3)(x - 2) = 0$. Roots are $x = 2$ and $x = -3$. Only $x = 2$ satisfies $x \ge 2$ (reject $-3$).
- Step 3 (Case 2: $x < 2$): Here $|x - 2| = 2 - x$, so $x^2 + (2 - x) - 4 = 0 \implies x^2 - x - 2 = 0 \implies (x - 2)(x + 1) = 0$. Roots are $x = 2$ and $x = -1$. Only $x = -1$ satisfies $x < 2$ (reject $2$ from this branch).
- Step 4: Combine valid roots: $x = -1$ and $x = 2$. (Check: $(-1)^2 + |-3| - 4 = 0$ and $2^2 + |0| - 4 = 0$.)

---

### Try These (Topic 2.3)

1. **[Conceptual]** The solutions of $x^2 + 9 = 0$ in $\mathbb{C}$ are:
a) $3, -3$
b) $3i, -3i$
c) $9i, -9i$
d) $3, 3i$

2. **[Conceptual]** The roots of the quadratic equation $3x^2 - 2x + 1 = 0$ are:
a) Real and distinct
b) Real and equal
c) Non-real complex conjugates
d) Rational and distinct

3. **[Conceptual]** The value of $k$ for which $kx^2 + 6x + 9 = 0$ is a quadratic equation with equal real roots is:
a) $1$
b) $0$
c) $-1$
d) $0$ or $1$

4. **[Conceptual]** The quadratic equation $x^2 - 4x + c = 0$ ($c \in \mathbb{R}$) has real and distinct roots if and only if:
a) $c > 4$
b) $c = 4$
c) $c \le 4$
d) $c < 4$

5. **[Conceptual]** If a quadratic equation with real coefficients has $3 + 2i$ as one of its roots, then the equation is:
a) $x^2 + 6x + 13 = 0$
b) $x^2 - 6x + 13 = 0$
c) $x^2 - 6x + 5 = 0$
d) $x^2 + 6x - 13 = 0$

6. **[Conceptual]** If $1 - \sqrt{5}$ is a root of a quadratic equation with rational coefficients, then the other root is:
a) $-1 + \sqrt{5}$
b) $-1 - \sqrt{5}$
c) $1 + \sqrt{5}$
d) $\sqrt{5} - 1$

7. **[Conceptual]** A real quadratic polynomial $ax^2 + bx + c$ ($a \neq 0$) is a constant multiple of the square of a real linear polynomial if and only if:
a) $b^2 - 4ac = 0$
b) $b^2 - 4ac > 0$
c) $b^2 - 4ac < 0$
d) $b = 0$

8. **[Conceptual]** The number of real roots of the equation $x^2 + 5|x| + 4 = 0$ is:
a) $4$
b) $2$
c) $1$
d) $0$

9. **[Conceptual]** The set of all real values of $m$ for which $(m - 2)x^2 + 2(m - 2)x + 2 = 0$ has **no real roots** is:
a) $(2, 4)$
b) $(2, 4]$
c) $[2, 4)$
d) $(-\infty, 2) \cup (4, \infty)$

10. **[Conceptual]** The square roots of the complex number $5 + 12i$ are:
a) $\pm(2 + 3i)$
b) $\pm(3 + 2i)$
c) $\pm(3 - 2i)$
d) $\pm(2 - 3i)$

11. **[JEE Main 2026 Jan — 21 Jan Shift 1]** The sum of all the roots of the equation $(x - 1)^2 - 5|x - 1| + 6 = 0$ is:
a) $1$
b) $5$
c) $3$
d) $4$

12. **[JEE Main 2025 Jan]** If the set of all $a \in \mathbb{R}$, for which the equation $2x^2 + (a - 5)x + 15 = 3a$ has no real root, is the interval $(\alpha, \beta)$, and $X = \{x \in \mathbb{Z} : \alpha < x < \beta\}$, then $\sum_{x \in X} x^2$ is equal to:
a) $2109$
b) $2129$
c) $2119$
d) $2139$

13. **[JEE Main 2025 Jan]** If $\alpha + i\beta$ and $\gamma + i\delta$ are the roots of $x^2 - (3 - 2i)x - (2i - 2) = 0$, $i = \sqrt{-1}$, then $\alpha\gamma + \beta\delta$ is equal to:
a) $-2$
b) $6$
c) $-6$
d) $2$

14. **[JEE Main 2025 Apr]** Consider the equation $x^2 + 4x - n = 0$, where $n \in [20, 100]$ is a natural number. Then the number of all distinct values of $n$, for which the given equation has integral roots, is equal to:
a) $7$
b) $8$
c) $6$
d) $5$

15. **[JEE Main 2021 Feb — 25 Feb Shift 2]** If $\alpha, \beta \in \mathbb{R}$ are such that $1 - 2i$ (here $i^2 = -1$) is a root of $z^2 + \alpha z + \beta = 0$, then $(\alpha - \beta)$ is equal to:
a) $7$
b) $-3$
c) $3$
d) $-7$

### Answer Key (Topic 2.3)

1. b
2. c
3. a
4. d
5. b
6. c
7. a
8. d
9. c
10. b
11. d
12. d
13. d
14. c
15. d

### Step-by-Step Solutions (Topic 2.3)

1. **b:** $x^2 = -9 \implies x = \pm\sqrt{-9} = \pm 3i$.
2. **c:** Discriminant $D = (-2)^2 - 4(3)(1) = 4 - 12 = -8 < 0$. With real coefficients and $D < 0$, roots are non-real complex conjugates.
3. **a:** Equal real roots require $D = 6^2 - 4(k)(9) = 36 - 36k = 0 \implies k = 1$ (which also satisfies $k \neq 0$, keeping it quadratic).
4. **d:** Real and distinct roots $\iff D > 0 \implies (-4)^2 - 4(1)(c) > 0 \implies 16 - 4c > 0 \implies c < 4$.
5. **b:** Real coefficients force the conjugate $3 - 2i$ to be the other root. Sum $= (3 + 2i) + (3 - 2i) = 6$; product $= (3 + 2i)(3 - 2i) = 9 + 4 = 13$. Equation: $x^2 - 6x + 13 = 0$.
6. **c:** Rational coefficients force irrational surds to appear in conjugate pairs, so the other root is $1 + \sqrt{5}$.
7. **a:** Writing $ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a^2}\right]$, it becomes $a\left(x + \frac{b}{2a}\right)^2$ if and only if $D = b^2 - 4ac = 0$.
8. **d:** Let $t = |x| \ge 0$. The equation is $t^2 + 5t + 4 = (t + 1)(t + 4) = 0 \implies t = -1$ or $-4$. Both are negative, impossible since $|x| \ge 0$. Hence $0$ real roots.
9. **c:** First check $m = 2$: the equation collapses to $2 = 0$, which has **no real roots**, so $m = 2$ IS included! For $m \neq 2$, it is quadratic and has no real roots iff $D < 0$: $4(m - 2)^2 - 8(m - 2) < 0 \implies 4(m - 2)(m - 4) < 0 \implies 2 < m < 4$. Combining both gives $m \in [2, 4)$.
10. **b:** Check $(3 + 2i)^2 = 9 + 12i + 4i^2 = 5 + 12i$. Hence the two square roots of $5 + 12i$ are $\pm(3 + 2i)$. (Using formulas: $p^2 + q^2 = 13$, $p^2 - q^2 = 5 \implies p^2 = 9, q^2 = 4$, same sign since $12 > 0$.)
11. **d:** Write $(x - 1)^2 = |x - 1|^2$ and let $t = |x - 1| \ge 0$. Then $t^2 - 5t + 6 = 0 \implies (t - 2)(t - 3) = 0 \implies t = 2$ or $t = 3$ (both valid).
    - $|x - 1| = 2 \implies x - 1 = \pm 2 \implies x = 3$ or $x = -1$.
    - $|x - 1| = 3 \implies x - 1 = \pm 3 \implies x = 4$ or $x = -2$.
    - Sum of all four roots $= 3 + (-1) + 4 + (-2) = 4$.
12. **d:** Rewrite as $2x^2 + (a - 5)x + (15 - 3a) = 0$. No real root $\iff D < 0$:
    $$(a - 5)^2 - 4(2)(15 - 3a) < 0 \implies a^2 - 10a + 25 - 120 + 24a < 0 \implies a^2 + 14a - 95 < 0$$
    Factor: $(a + 19)(a - 5) < 0 \implies a \in (-19, 5)$. Thus integers in $X$ are $\{-18, -17, \dots, -1, 0, 1, 2, 3, 4\}$. Sum of squares:
    $$\sum_{k=1}^{18} k^2 + \sum_{k=1}^{4} k^2 = \frac{18 \times 19 \times 37}{6} + \frac{4 \times 5 \times 9}{6} = 2109 + 30 = 2139$$
13. **d:** Rewrite as $x^2 - (3 - 2i)x + (2 - 2i) = 0$. Compute $D = (3 - 2i)^2 - 4(2 - 2i) = (9 - 4 - 12i) - 8 + 8i = -3 - 4i$. Notice $(1 - 2i)^2 = 1 - 4 - 4i = -3 - 4i$, so $\sqrt{D} = \pm(1 - 2i)$. The quadratic formula gives:
    $$x = \frac{(3 - 2i) \pm (1 - 2i)}{2} \implies x = 2 - 2i \text{ or } x = 1 + 0i$$
    Thus $(\alpha, \beta) = (2, -2)$ and $(\gamma, \delta) = (1, 0)$, so $\alpha\gamma + \beta\delta = 2(1) + (-2)(0) = 2$.
14. **c:** Complete the square: $x^2 + 4x + 4 = n + 4 \implies (x + 2)^2 = n + 4 \implies x = -2 \pm \sqrt{n + 4}$. For $x$ to be an integer, $n + 4$ must be a perfect square. Since $20 \le n \le 100$, we have $24 \le n + 4 \le 104$. The perfect squares in $[24, 104]$ are $25, 36, 49, 64, 81, 100$ (i.e., $5^2$ through $10^2$), giving exactly $6$ distinct values of $n$ ($21, 32, 45, 60, 77, 96$).
15. **d:** Since $\alpha, \beta \in \mathbb{R}$, the coefficients of $z^2 + \alpha z + \beta = 0$ are real, so the conjugate $1 + 2i$ is also a root. By sum and product of roots:
    - Sum $= (1 - 2i) + (1 + 2i) = 2 = -\alpha \implies \alpha = -2$.
    - Product $= (1 - 2i)(1 + 2i) = 1 + 4 = 5 = \beta$.
    - Therefore $\alpha - \beta = -2 - 5 = -7$.

---
## Topic 2.4: Relations Between Roots and Coefficients & Formation of Quadratic Equations

### Full Detailed Explanation

#### Everyday Intuition
Suppose someone hides two secret numbers $\alpha$ and $\beta$ in an envelope, and refuses to tell you either number directly — instead they hand you the quadratic equation $ax^2 + bx + c = 0$ whose roots are $\alpha$ and $\beta$. Do you have to crack open the quadratic formula (with messy square roots!) just to calculate $\alpha^2 + \beta^2$ or $\frac{1}{\alpha} + \frac{1}{\beta}$?

**Never!** By simply multiplying out $(x - \alpha)(x - \beta) = x^2 - (\alpha + \beta)x + \alpha\beta$, the coefficients instantly reveal the **sum** $\alpha + \beta$ and the **product** $\alpha\beta$! Think of Sum and Product as two master keys that unlock *every* symmetric expression in $\alpha$ and $\beta$ without ever computing $\alpha$ or $\beta$ individually.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Bridge Between Roots, Sum/Product Coefficients, and Equation Formation" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u2t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u2t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="208" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">The Root–Coefficient Bridge (Vieta's Relations)</text>

  <!-- Left box: Equation -->
  <rect x="24" y="54" width="166" height="90" rx="8" fill="#2563EB" fill-opacity="0.11" stroke="#2563EB" stroke-width="1.5"/>
  <text x="107" y="77" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Quadratic Equation</text>
  <text x="107" y="102" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">ax² + bx + c = 0</text>
  <text x="107" y="124" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">(a ≠ 0; valid in ℝ &amp; ℂ)</text>

  <!-- Arrow left -> center -->
  <line x1="194" y1="99" x2="234" y2="99" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t4)"/>

  <!-- Center box: S & P master keys -->
  <rect x="238" y="48" width="164" height="102" rx="8" fill="#B8860B" fill-opacity="0.13" stroke="#B8860B" stroke-width="1.6"/>
  <text x="320" y="70" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Master Keys (S &amp; P)</text>
  <text x="320" y="96" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">S = α + β = −b / a</text>
  <text x="320" y="120" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">P = α · β = c / a</text>
  <text x="320" y="139" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">α² + β² = S² − 2P</text>

  <!-- Arrow center -> right -->
  <line x1="406" y1="99" x2="446" y2="99" stroke="#0F9D58" stroke-width="2" marker-end="url(#ag-u2t4)"/>

  <!-- Right box: Form new equation -->
  <rect x="450" y="54" width="166" height="90" rx="8" fill="#0F9D58" fill-opacity="0.11" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="533" y="77" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Build New Equation</text>
  <text x="533" y="102" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">x² − S′x + P′ = 0</text>
  <text x="533" y="124" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">for any new roots α′, β′</text>

  <!-- Bottom strip: Transformation shortcuts -->
  <rect x="24" y="164" width="592" height="36" rx="6" fill="#64748B" fill-opacity="0.08" stroke="#64748B" stroke-width="1"/>
  <text x="320" y="186" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="currentColor">Fast Root Transformations:   1/α, 1/β → replace x by 1/x   |   α+k, β+k → replace x by x−k   |   −α, −β → replace x by −x</text>
</svg>

1. **Deriving Vieta's Relations (Works Over BOTH $\mathbb{R}$ and $\mathbb{C}$!):**
   - If $\alpha$ and $\beta$ are the two roots of $ax^2 + bx + c = 0$ ($a \neq 0$), then the quadratic factors as:
     $$ax^2 + bx + c = a(x - \alpha)(x - \beta) = a\left[x^2 - (\alpha + \beta)x + \alpha\beta\right]$$
   - Expand and match the coefficients of $x$ and the constant term:
     - $b = -a(\alpha + \beta) \implies \alpha + \beta = -\frac{b}{a}$ (**Sum of roots**)
     - $c = a(\alpha\beta) \implies \alpha\beta = \frac{c}{a}$ (**Product of roots**)
   - Also compute the **difference of roots** (using the Class 10 identity $(\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta$):
     $$(\alpha - \beta)^2 = \frac{b^2}{a^2} - \frac{4c}{a} = \frac{b^2 - 4ac}{a^2} = \frac{D}{a^2}$$
     When roots are real ($D \ge 0$), taking the square root gives $|\alpha - \beta| = \frac{\sqrt{D}}{|a|}$.

2. **Expressing Symmetric Functions of Roots in Terms of $S = \alpha + \beta$ and $P = \alpha\beta$:**
   - Start from basic Class 10 identities — zero memorizing needed once you see the pattern!
     - $\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = S^2 - 2P$.
     - $\alpha^3 + \beta^3 = (\alpha + \beta)^3 - 3\alpha\beta(\alpha + \beta) = S^3 - 3SP$.
     - $\alpha^4 + \beta^4 = (\alpha^2 + \beta^2)^2 - 2\alpha^2\beta^2 = (S^2 - 2P)^2 - 2P^2$.
     - $\alpha^6 + \beta^6 = (\alpha^2 + \beta^2)^3 - 3\alpha^2\beta^2(\alpha^2 + \beta^2)$ (or $(\alpha^3 + \beta^3)^2 - 2P^3$ — whichever is faster!).
     - $\frac{1}{\alpha} + \frac{1}{\beta} = \frac{\alpha + \beta}{\alpha\beta} = \frac{S}{P}$.
     - $\frac{1}{\alpha} - \frac{1}{\beta} = \frac{\beta - \alpha}{\alpha\beta}$.

3. **Newton's Sum Recurrence (JEE Main Super-Weapon!):**
   - Suppose $\alpha$ and $\beta$ are roots of $ax^2 + bx + c = 0$. By definition of a root:
     $$a\alpha^2 + b\alpha + c = 0 \qquad \text{and} \qquad a\beta^2 + b\beta + c = 0$$
   - Multiply the first by $\alpha^{n-2}$ and the second by $\beta^{n-2}$, then **add** (or **subtract**)!
     - For $P_n = \alpha^n + \beta^n$: $aP_n + bP_{n-1} + cP_{n-2} = 0$.
     - For $Q_n = \alpha^n - \beta^n$ (or ANY linear combination $k_1\alpha^n + k_2\beta^n$): $aQ_n + bQ_{n-1} + cQ_{n-2} = 0$!
   - This turns terrifying powers like $\alpha^{25} + \beta^{25}$ into 10-second cancellations!

4. **Formation of Quadratic Equations with Given Roots:**
   - Given two new roots $\alpha'$ and $\beta'$, compute $S' = \alpha' + \beta'$ and $P' = \alpha'\beta'$. The required quadratic equation is:
     $$x^2 - S'x + P' = 0$$
   - **Shortcut — Transformation of Roots:** When both new roots are the **same simple function** of the old roots (say $y = g(x)$), just solve for $x$ in terms of $y$ and substitute into the original equation!
     - Reciprocal roots $\frac{1}{\alpha}, \frac{1}{\beta}$: replace $x \to \frac{1}{x} \implies cx^2 + bx + a = 0$ (assuming $c \neq 0$, just **reverse coefficients**!).
     - Opposite roots $-\alpha, -\beta$: replace $x \to -x \implies ax^2 - bx + c = 0$ (flip sign of $b$ only!).
     - Shifted roots $\alpha + k, \beta + k$: replace $x \to x - k$!
     - Scaled roots $k\alpha, k\beta$ ($k \neq 0$): replace $x \to \frac{x}{k}$!

5. **Special Root Patterns (Instant Coefficient Conditions for $ax^2 + bx + c = 0$):**
   - **One root is $0$:** $c = 0$.
   - **Both roots are $0$:** $b = 0$ and $c = 0$.
   - **Equal in magnitude, opposite in sign ($\beta = -\alpha$):** $S = 0 \implies b = 0$ (and $ac < 0$ for real roots).
   - **Reciprocals of each other ($\beta = \frac{1}{\alpha}$):** $P = 1 \implies c = a$.
   - **Sum of coefficients $a + b + c = 0$:** **$x = 1$ is guaranteed to be a root**, and the other root is $\frac{c}{a}$!
   - **Alternating sum $a - b + c = 0$:** **$x = -1$ is guaranteed to be a root**, and the other root is $-\frac{c}{a}$!

#### Formulas, Symbols & Conditions
- Vieta's formulas for $ax^2 + bx + c = 0$ ($a \neq 0$, valid over $\mathbb{R}$ and $\mathbb{C}$):
$$S = \alpha + \beta = -\frac{b}{a}, \qquad P = \alpha\beta = \frac{c}{a}, \qquad (\alpha - \beta)^2 = S^2 - 4P = \frac{D}{a^2}$$
- Symmetric power identities:
$$\alpha^2 + \beta^2 = S^2 - 2P, \qquad \alpha^3 + \beta^3 = S^3 - 3SP, \qquad \alpha^4 + \beta^4 = (S^2 - 2P)^2 - 2P^2$$
- Newton's recurrence for $S_n = k_1\alpha^n + k_2\beta^n$ (any constants $k_1, k_2$, any integer $n \ge 2$):
$$aS_n + bS_{n-1} + cS_{n-2} = 0$$
- Forming a quadratic from roots $\alpha', \beta'$:
$$x^2 - (\alpha' + \beta')x + \alpha'\beta' = 0$$

#### Common Mistakes & Traps
- **Trap 1 (Sign mistake in $S = -\frac{b}{a}$ and $x^2 - Sx + P = 0$):** Both have a **minus** sign! Forgetting the minus sign in $x^2 - Sx + P = 0$ turns the right answer into its exact distractor!
- **Trap 2 (Sign of $\alpha - \beta$ vs $|\alpha - \beta|$):** If a question states $\alpha < \beta$, then $\beta - \alpha > 0$ and $\alpha - \beta < 0$. Pay close attention to the order of subtraction in $\frac{1}{\alpha} - \frac{1}{\beta} = \frac{\beta - \alpha}{\alpha\beta}$!
- **Trap 3 (Forgetting to divide by $a$):** For $2x^2 - 5x + 6 = 0$, the sum of roots is $\frac{5}{2}$ (NOT $5$!) and product is $3$ (NOT $6$!).
- **Trap 4 (Wrong direction in shifting roots):** To get roots $\alpha + 2, \beta + 2$, you substitute $x \to x - 2$ (**minus**, NOT plus!), because setting $y = x + 2$ gives $x = y - 2$.
- **Trap 5 (Applying $a = c$ for reciprocal roots without checking $D \ge 0$ if real roots are specified):** Always verify realness if required!

#### JEE Main Speed Shortcuts
- **Check $x = 1$ and $x = -1$ immediately** whenever coefficients contain letters like $a(b - c)x^2 + b(c - a)x + c(a - b) = 0$! Here $a(b - c) + b(c - a) + c(a - b) = 0$, so $x = 1$ is instantly one root, and the other root is simply $\frac{c(a - b)}{a(b - c)}$!
- **Recurrence shortcut for $x^2 - x - 1 = 0$:** Notice the golden-ratio quadratic produces the Fibonacci recurrence $S_n = S_{n-1} + S_{n-2}$! (And $P_1 = 1, P_2 = 3, P_3 = 4, P_4 = 7, P_5 = 11, \dots$ are Lucas numbers — appears almost every year in JEE Main!)
- **Reverse-read reciprocal equations:** To form an equation with roots $\frac{1}{\alpha}, \frac{1}{\beta}$, simply swap the coefficients of $x^2$ and the constant term in one second!

---

### Solved Examples (Topic 2.4)

#### Example 1 (Basic Foundation)
**Question:** If $\alpha$ and $\beta$ are the roots of $2x^2 - 5x + 6 = 0$, find $\alpha^2 + \beta^2$ and $\frac{1}{\alpha} + \frac{1}{\beta}$.
**Solution:**
- Step 1: Identify $a = 2, b = -5, c = 6$.
- Step 2: Sum $S = \alpha + \beta = -\frac{-5}{2} = \frac{5}{2}$; Product $P = \alpha\beta = \frac{6}{2} = 3$.
- Step 3: $\alpha^2 + \beta^2 = S^2 - 2P = \left(\frac{5}{2}\right)^2 - 2(3) = \frac{25}{4} - 6 = \frac{1}{4}$.
- Step 4: $\frac{1}{\alpha} + \frac{1}{\beta} = \frac{\alpha + \beta}{\alpha\beta} = \frac{5/2}{3} = \frac{5}{6}$.

#### Example 2 (Basic Foundation)
**Question:** Form a quadratic equation with real coefficients whose roots are $3 + \sqrt{2}$ and $3 - \sqrt{2}$.
**Solution:**
- Step 1: Sum of roots: $S = (3 + \sqrt{2}) + (3 - \sqrt{2}) = 6$.
- Step 2: Product of roots: $P = (3 + \sqrt{2})(3 - \sqrt{2}) = 3^2 - (\sqrt{2})^2 = 9 - 2 = 7$.
- Step 3: Equation is $x^2 - Sx + P = 0 \implies x^2 - 6x + 7 = 0$.

#### Example 3 (Application)
**Question:** If $\alpha$ and $\beta$ are the roots of $x^2 - 4x + 2 = 0$, form the quadratic equation whose roots are $\alpha + \frac{1}{\beta}$ and $\beta + \frac{1}{\alpha}$.
**Solution:**
- Step 1: From $x^2 - 4x + 2 = 0$, we have $\alpha + \beta = 4$ and $\alpha\beta = 2$.
- Step 2: Simplify the new roots using $\alpha\beta = 2$:
  $$\alpha + \frac{1}{\beta} = \frac{\alpha\beta + 1}{\beta} = \frac{3}{\beta}, \qquad \beta + \frac{1}{\alpha} = \frac{\alpha\beta + 1}{\alpha} = \frac{3}{\alpha}$$
- Step 3: New sum: $S' = \frac{3}{\beta} + \frac{3}{\alpha} = 3 \cdot \frac{\alpha + \beta}{\alpha\beta} = 3 \cdot \frac{4}{2} = 6$.
- Step 4: New product: $P' = \left(\frac{3}{\beta}\right)\left(\frac{3}{\alpha}\right) = \frac{9}{\alpha\beta} = \frac{9}{2}$.
- Step 5: Required equation: $x^2 - 6x + \frac{9}{2} = 0$, or multiplying by $2$: $2x^2 - 12x + 9 = 0$.

#### Example 4 (Application)
**Question:** In solving $x^2 + bx + c = 0$, student A copied $b$ wrongly and obtained roots $2$ and $6$. Student B copied $c$ wrongly and obtained roots $2$ and $-9$. Find the correct roots of the equation.
**Solution:**
- Step 1: Student A used the **correct** $c$, so the true product of roots is $c = 2 \times 6 = 12$.
- Step 2: Student B used the **correct** $b$, so the true sum of roots is $-b = 2 + (-9) = -7 \implies b = 7$.
- Step 3: The true equation is $x^2 + 7x + 12 = 0$.
- Step 4: Factor: $(x + 3)(x + 4) = 0 \implies$ true roots are $-3$ and $-4$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $\alpha$ and $\beta$ be the roots of $x^2 - 6x - 2 = 0$. If $a_n = \alpha^n - \beta^n$ for $n \ge 1$, evaluate $\frac{a_{10} - 2a_8}{3a_9}$.
**Solution:**
- Step 1: Since $\alpha$ satisfies $x^2 - 6x - 2 = 0$, we have $\alpha^2 - 2 = 6\alpha$.
- Step 2: Multiply both sides by $\alpha^8$: $\alpha^{10} - 2\alpha^8 = 6\alpha^9$.
- Step 3: Similarly, for root $\beta$: $\beta^{10} - 2\beta^8 = 6\beta^9$.
- Step 4: Subtract the second equation from the first:
  $$(\alpha^{10} - \beta^{10}) - 2(\alpha^8 - \beta^8) = 6(\alpha^9 - \beta^9) \implies a_{10} - 2a_8 = 6a_9$$
- Step 5: Since $\alpha, \beta$ are distinct real roots with $\alpha + \beta = 6 \neq 0$, we have $\alpha \neq \pm\beta$, so $a_9 \neq 0$. Divide by $3a_9$:
  $$\frac{a_{10} - 2a_8}{3a_9} = \frac{6a_9}{3a_9} = 2$$

---

### Try These (Topic 2.4)

1. **[Conceptual]** The sum and product of the roots of $3x^2 + 7x - 10 = 0$ are respectively:
a) $\frac{7}{3}$ and $-\frac{10}{3}$
b) $-\frac{7}{3}$ and $-\frac{10}{3}$
c) $-\frac{7}{3}$ and $\frac{10}{3}$
d) $-7$ and $-10$

2. **[Conceptual]** The quadratic equation whose roots are $4$ and $-7$ is:
a) $x^2 + 3x - 28 = 0$
b) $x^2 - 3x - 28 = 0$
c) $x^2 + 3x + 28 = 0$
d) $x^2 - 11x - 28 = 0$

3. **[Conceptual]** If $\alpha, \beta$ are the roots of $x^2 - 5x + 3 = 0$, then $\alpha^2 + \beta^2$ equals:
a) $25$
b) $22$
c) $19$
d) $13$

4. **[Conceptual]** If $\alpha, \beta$ are the roots of $x^2 - 7x + 10 = 0$, then $|\alpha - \beta|$ equals:
a) $2$
b) $3$
c) $4$
d) $5$

5. **[Conceptual]** If one root of $ax^2 + bx + c = 0$ ($a \neq 0$) is the reciprocal of the other, then:
a) $b = 0$
b) $a = -c$
c) $b = c$
d) $c = a$

6. **[Conceptual]** If one root of $x^2 - kx + 27 = 0$ is $3$ times the other root, then $|k|$ equals:
a) $6$
b) $9$
c) $12$
d) $18$

7. **[Conceptual]** If $\alpha, \beta$ are the roots of $x^2 - 3x + 2 = 0$, then the quadratic equation whose roots are $\frac{1}{\alpha}$ and $\frac{1}{\beta}$ is:
a) $2x^2 - 3x + 1 = 0$
b) $2x^2 + 3x + 1 = 0$
c) $x^2 + 3x + 2 = 0$
d) $2x^2 - 3x - 1 = 0$

8. **[Conceptual]** If $\alpha, \beta$ are the roots of $x^2 - 2x + 5 = 0$, then $\alpha^3 + \beta^3$ equals:
a) $38$
b) $22$
c) $-8$
d) $-22$

9. **[Conceptual]** If the roots of $2x^2 + px + q = 0$ are equal in magnitude and opposite in sign, then $p$ equals:
a) $2$
b) $0$
c) $-2$
d) $q$

10. **[Conceptual]** If $\alpha, \beta$ are the roots of $x^2 - px + q = 0$, then the quadratic equation whose roots are $\alpha + 2$ and $\beta + 2$ is:
a) $x^2 - (p - 4)x + (q - 2p + 4) = 0$
b) $x^2 + (p + 4)x + (q + 2p + 4) = 0$
c) $x^2 - (p + 4)x + (q + 2p + 4) = 0$
d) $x^2 - (p + 2)x + (q + 2) = 0$

11. **[JEE Main 2026 Jan — 28 Jan Shift 1]** If $\alpha, \beta$, where $\alpha < \beta$, are the roots of the equation $\lambda x^2 - (\lambda + 3)x + 3 = 0$ such that $\frac{1}{\alpha} - \frac{1}{\beta} = \frac{1}{3}$, then the sum of all possible values of $\lambda$ is:
a) $8$
b) $6$
c) $2$
d) $4$

12. **[JEE Main 2024 Apr — 04 Apr Shift 1]** If $2$ and $6$ are the roots of the equation $ax^2 + bx + 1 = 0$, then the quadratic equation, whose roots are $\frac{1}{2a + b}$ and $\frac{1}{6a + b}$, is:
a) $2x^2 + 11x + 12 = 0$
b) $x^2 + 8x + 12 = 0$
c) $4x^2 + 14x + 12 = 0$
d) $x^2 + 10x + 16 = 0$

13. **[JEE Main 2024 Apr — 09 Apr Shift 1]** Let $\alpha, \beta$ be the roots of the equation $x^2 + 2\sqrt{2}x - 1 = 0$. The quadratic equation, whose roots are $\alpha^4 + \beta^4$ and $\frac{1}{10}(\alpha^6 + \beta^6)$, is:
a) $x^2 - 190x + 9466 = 0$
b) $x^2 - 180x + 9506 = 0$
c) $x^2 - 195x + 9506 = 0$
d) $x^2 - 195x + 9466 = 0$

14. **[JEE Main 2025 Apr]** Let $P_n = \alpha^n + \beta^n$, $n \in \mathbb{N}$. If $P_{10} = 123$, $P_9 = 76$, $P_8 = 47$ and $P_1 = 1$, then the quadratic equation having roots $\frac{1}{\alpha}$ and $\frac{1}{\beta}$ is:
a) $x^2 - x + 1 = 0$
b) $x^2 + x - 1 = 0$
c) $x^2 - x - 1 = 0$
d) $x^2 + x + 1 = 0$

15. **[JEE Main 2024 Jan — 27 Jan Shift 2]** If $\alpha, \beta$ are the roots of the equation $x^2 - x - 1 = 0$ and $S_n = 2023\alpha^n + 2024\beta^n$, then:
a) $2S_{12} = S_{11} + S_{10}$
b) $S_{12} = S_{11} + S_{10}$
c) $2S_{11} = S_{12} + S_{10}$
d) $S_{11} = S_{10} + S_{12}$

### Answer Key (Topic 2.4)

1. b
2. a
3. c
4. b
5. d
6. c
7. a
8. d
9. b
10. c
11. b
12. b
13. c
14. b
15. b

### Step-by-Step Solutions (Topic 2.4)

1. **b:** Comparing with $ax^2 + bx + c = 0$: $a = 3, b = 7, c = -10$. Sum $= -\frac{b}{a} = -\frac{7}{3}$; Product $= \frac{c}{a} = -\frac{10}{3}$.
2. **a:** Sum $S = 4 + (-7) = -3$; Product $P = 4(-7) = -28$. Equation: $x^2 - Sx + P = 0 \implies x^2 - (-3)x + (-28) = 0 \implies x^2 + 3x - 28 = 0$.
3. **c:** Here $S = 5$ and $P = 3$. Thus $\alpha^2 + \beta^2 = S^2 - 2P = 5^2 - 2(3) = 25 - 6 = 19$.
4. **b:** Here $S = 7$ and $P = 10$. Thus $|\alpha - \beta| = \sqrt{S^2 - 4P} = \sqrt{49 - 40} = \sqrt{9} = 3$.
5. **d:** If the roots are $\alpha$ and $\frac{1}{\alpha}$, their product is $P = \alpha \cdot \frac{1}{\alpha} = 1$. Since $P = \frac{c}{a}$, we get $\frac{c}{a} = 1 \implies c = a$.
6. **c:** Let the roots be $\alpha$ and $3\alpha$. Product: $3\alpha^2 = 27 \implies \alpha^2 = 9 \implies \alpha = \pm 3$. Sum: $k = \alpha + 3\alpha = 4\alpha = \pm 12$, so $|k| = 12$.
7. **a:** Replace $x$ by $\frac{1}{x}$ in $x^2 - 3x + 2 = 0$ (equivalently reverse coefficients): $\frac{1}{x^2} - \frac{3}{x} + 2 = 0 \implies 2x^2 - 3x + 1 = 0$.
8. **d:** Here $S = 2$ and $P = 5$. Thus $\alpha^3 + \beta^3 = S^3 - 3SP = 2^3 - 3(2)(5) = 8 - 30 = -22$.
9. **b:** Opposite roots satisfy $\beta = -\alpha$, so their sum is $0$: $-\frac{p}{2} = 0 \implies p = 0$.
10. **c:** Replace $x$ by $x - 2$: $(x - 2)^2 - p(x - 2) + q = 0 \implies x^2 - 4x + 4 - px + 2p + q = 0 \implies x^2 - (p + 4)x + (q + 2p + 4) = 0$.
11. **b:** Here $\lambda \neq 0$, $\alpha + \beta = \frac{\lambda + 3}{\lambda}$, and $\alpha\beta = \frac{3}{\lambda}$. From $\frac{1}{\alpha} - \frac{1}{\beta} = \frac{\beta - \alpha}{\alpha\beta} = \frac{1}{3}$, we get:
    $$\beta - \alpha = \frac{1}{3}\left(\frac{3}{\lambda}\right) = \frac{1}{\lambda}$$
    Since $\alpha < \beta$, $\beta - \alpha > 0 \implies \lambda > 0$. Now use $(\beta - \alpha)^2 = (\alpha + \beta)^2 - 4\alpha\beta$:
    $$\frac{1}{\lambda^2} = \frac{(\lambda + 3)^2}{\lambda^2} - \frac{12}{\lambda} \implies 1 = \lambda^2 + 6\lambda + 9 - 12\lambda \implies \lambda^2 - 6\lambda + 8 = 0$$
    Thus $(\lambda - 2)(\lambda - 4) = 0 \implies \lambda = 2$ or $\lambda = 4$ (both positive and satisfy $\alpha < \beta$: roots are $1, \frac{3}{2}$ for $\lambda = 2$, and $\frac{3}{4}, 1$ for $\lambda = 4$). Sum $= 2 + 4 = 6$.
12. **b:** By Vieta's relations for $ax^2 + bx + 1 = 0$: sum $2 + 6 = 8 = -\frac{b}{a}$, and product $2 \times 6 = 12 = \frac{1}{a} \implies a = \frac{1}{12}$. Then $b = -8a = -\frac{2}{3}$. Compute denominators:
    - $2a + b = \frac{2}{12} - \frac{8}{12} = -\frac{1}{2} \implies \frac{1}{2a + b} = -2$.
    - $6a + b = \frac{6}{12} - \frac{8}{12} = -\frac{1}{6} \implies \frac{1}{6a + b} = -6$.
    The quadratic with roots $-2$ and $-6$ is $(x + 2)(x + 6) = x^2 + 8x + 12 = 0$.
13. **c:** Here $S = \alpha + \beta = -2\sqrt{2}$ and $P = \alpha\beta = -1$. Compute:
    - $\alpha^2 + \beta^2 = S^2 - 2P = 8 - 2(-1) = 10$.
    - $\alpha^4 + \beta^4 = (\alpha^2 + \beta^2)^2 - 2P^2 = 10^2 - 2(-1)^2 = 100 - 2 = 98$.
    - $\alpha^6 + \beta^6 = (\alpha^2 + \beta^2)^3 - 3P^2(\alpha^2 + \beta^2) = 10^3 - 3(1)(10) = 1000 - 30 = 970$, so $\frac{1}{10}(\alpha^6 + \beta^6) = 97$.
    New sum $= 98 + 97 = 195$; new product $= 98 \times 97 = (100 - 2)(100 - 3) = 10000 - 500 + 6 = 9506$. Required equation: $x^2 - 195x + 9506 = 0$.
14. **b:** Observe that $P_9 + P_8 = 76 + 47 = 123 = P_{10}$! Thus $\alpha, \beta$ satisfy the recurrence $P_n = P_{n-1} + P_{n-2}$, matching the quadratic $x^2 - x - 1 = 0$ (check: $P_1 = 1 = \alpha + \beta$, $\alpha\beta = -1$, and generating $P_2 = 3, P_3 = 4, P_4 = 7, P_5 = 11, P_6 = 18, P_7 = 29, P_8 = 47, P_9 = 76, P_{10} = 123$ confirms uniquely!). For roots $\frac{1}{\alpha}$ and $\frac{1}{\beta}$, reverse coefficients (replace $x \to \frac{1}{x}$): $-x^2 - x + 1 = 0 \implies x^2 + x - 1 = 0$.
15. **b:** Since $\alpha$ and $\beta$ are roots of $x^2 - x - 1 = 0$, we have $\alpha^2 = \alpha + 1$ and $\beta^2 = \beta + 1$. Multiply by $\alpha^{10}$ and $\beta^{10}$ respectively: $\alpha^{12} = \alpha^{11} + \alpha^{10}$ and $\beta^{12} = \beta^{11} + \beta^{10}$. Multiply the first by $2023$, the second by $2024$, and add:
    $$(2023\alpha^{12} + 2024\beta^{12}) = (2023\alpha^{11} + 2024\beta^{11}) + (2023\alpha^{10} + 2024\beta^{10}) \implies S_{12} = S_{11} + S_{10}$$

---
## Topic 2.5: Common Roots, Location/Sign of Roots & Quadratic Inequalities/Range Connections

### Full Detailed Explanation

#### Everyday Intuition
Imagine hanging a U-shaped jumping rope ($y = ax^2 + bx + c$, $a > 0$) across a horizontal chalk line (the $x$-axis), and planting a wooden peg at some number $k$ on the $x$-axis.
- If the rope dips **strictly below** the chalk line right at peg $k$ ($f(k) < 0$), then because both ends of the rope rise forever to $+\infty$, it is **forced** to cross the chalk line once to the **left** of $k$ and once to the **right** of $k$! That means $\alpha < k < \beta$ holds automatically — you don't even have to check $D > 0$!
- On the other hand, if the rope stays **above** the chalk line at peg $k$ ($f(k) > 0$), then either both crossings sit to the left of $k$, both sit to the right of $k$, or the rope never touches the ground at all! Checking **which side the vertex** $-\frac{b}{2a}$ sits on, plus $D \ge 0$, completely pins down the picture!

Seeing parabolas in your head turns every scary "location of roots" and "quadratic inequality" problem into effortless visual logic!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Location of Roots and Always-Positive Quadratic Diagrams" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Visual Location of Roots &amp; Sign Conditions (Shown for a &gt; 0)</text>

  <!-- Panel 1: k between roots -->
  <rect x="20" y="42" width="190" height="168" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.2"/>
  <text x="115" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">α &lt; k &lt; β</text>
  <line x1="34" y1="122" x2="196" y2="122" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 48 69 Q 115 202 182 69" fill="none" stroke="#2563EB" stroke-width="2.1"/>
  <circle cx="77" cy="122" r="3.8" fill="#0F9D58"/>
  <circle cx="153" cy="122" r="3.8" fill="#0F9D58"/>
  <line x1="125" y1="122" x2="125" y2="135" stroke="#DC2626" stroke-width="1.8"/>
  <circle cx="125" cy="135" r="3.5" fill="#DC2626"/>
  <text x="125" y="114" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#DC2626">k</text>
  <text x="115" y="170" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">f(k) &lt; 0</text>
  <text x="115" y="185" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(D &gt; 0 is automatic!)</text>
  <text x="115" y="199" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">General: a·f(k) &lt; 0</text>

  <!-- Panel 2: Both roots > k -->
  <rect x="225" y="42" width="190" height="168" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="320" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Both Roots &gt; k</text>
  <line x1="239" y1="122" x2="401" y2="122" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 280 72 Q 336 184 392 72" fill="none" stroke="#0F9D58" stroke-width="2.1"/>
  <circle cx="305" cy="122" r="3.8" fill="#2563EB"/>
  <circle cx="367" cy="122" r="3.8" fill="#2563EB"/>
  <line x1="270" y1="122" x2="270" y2="79" stroke="#DC2626" stroke-dasharray="3 2" stroke-width="1.4"/>
  <circle cx="270" cy="122" r="3.2" fill="#DC2626"/>
  <text x="266" y="137" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#DC2626">k</text>
  <line x1="336" y1="122" x2="336" y2="132" stroke="#B8860B" stroke-width="1.5"/>
  <text x="336" y="145" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#B8860B">−b/2a</text>
  <text x="320" y="170" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">D ≥ 0,  −b/(2a) &gt; k</text>
  <text x="320" y="185" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">and  a·f(k) &gt; 0</text>
  <text x="320" y="199" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">(For both &lt; k: −b/2a &lt; k)</text>

  <!-- Panel 3: Always positive -->
  <rect x="430" y="42" width="190" height="168" rx="8" fill="#B8860B" fill-opacity="0.08" stroke="#B8860B" stroke-width="1.2"/>
  <text x="525" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">f(x) &gt; 0 for ALL x ∈ ℝ</text>
  <line x1="444" y1="138" x2="606" y2="138" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 462 72 Q 525 148 588 72" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="525" y="128" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Always above x-axis!</text>
  <text x="525" y="170" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">a &gt; 0  and  D &lt; 0</text>
  <text x="525" y="185" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(For f(x) &lt; 0 ∀x: a &lt; 0, D &lt; 0)</text>
  <text x="525" y="199" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Min value = −D/(4a) &gt; 0</text>
</svg>

1. **Quadratic Inequalities & Sign of $f(x) = ax^2 + bx + c$ ($a, b, c \in \mathbb{R}$, $a \neq 0$):**
   - **When $D > 0$ (roots $\alpha < \beta$):** The expression factors as $a(x - \alpha)(x - \beta)$.
     - **Outside** the roots ($x < \alpha$ or $x > \beta$): $f(x)$ has the **same sign as $a$**.
     - **Between** the roots ($\alpha < x < \beta$): $f(x)$ has the **opposite sign to $a$**.
     - *(Quick mental check with $a > 0$: $(x - \alpha)(x - \beta) < 0 \iff \alpha < x < \beta$; $(x - \alpha)(x - \beta) > 0 \iff x < \alpha$ or $x > \beta$!)*
   - **When $D = 0$ (repeated root $\alpha$):** $f(x) = a(x - \alpha)^2$. It keeps the sign of $a$ everywhere except at $x = \alpha$, where it equals $0$.
   - **When $D < 0$ (no real roots):** $f(x)$ **never changes sign** on $\mathbb{R}$!
     - $f(x) > 0$ for all $x \in \mathbb{R} \iff a > 0$ and $D < 0$.
     - $f(x) < 0$ for all $x \in \mathbb{R} \iff a < 0$ and $D < 0$.
     - *(For non-strict $f(x) \ge 0$ for all $x$: use $a > 0$ and $D \le 0$.)*
   - **Wavy-Curve Method for Rational Inequalities:** For $\frac{(x - r_1)}{(x - r_2)} \le 0$, plot all roots and poles on a number line, start with $+$ on the far right (when all leading $x$-terms are positive), alternate signs across odd-power factors, and **never include denominator zeros** in the final interval!

2. **Range of Quadratic & Rational-Quadratic Functions:**
   - Rewrite $f(x) = ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a}$.
     - If $a > 0$ (opens upward): minimum value is $-\frac{D}{4a}$ (at $x = -\frac{b}{2a}$), range is $\left[-\frac{D}{4a}, \infty\right)$.
     - If $a < 0$ (opens downward): maximum value is $-\frac{D}{4a}$ (at $x = -\frac{b}{2a}$), range is $\left(-\infty, -\frac{D}{4a}\right]$.
   - **Discriminant Method for Range of $y = \frac{p_1 x^2 + q_1 x + r_1}{p_2 x^2 + q_2 x + r_2}$ ($x \in \mathbb{R}$):**
     - Cross-multiply to get a quadratic in $x$ whose coefficients contain $y$: $A(y)x^2 + B(y)x + C(y) = 0$.
     - Since $x$ is **real**, force $D(y) = B(y)^2 - 4A(y)C(y) \ge 0$!
     - **Always check $A(y) = 0$ separately** (in case the equation becomes linear and still yields a real $x$), and cancel no common factors without checking domain holes!

3. **Sign of Roots (Special Case $k = 0$):**
   For real roots of $ax^2 + bx + c = 0$ ($a, b, c \in \mathbb{R}$, $a \neq 0$):
   - **Both roots strictly positive ($\alpha, \beta > 0$):** $D \ge 0$, Sum $-\frac{b}{a} > 0$, Product $\frac{c}{a} > 0$.
   - **Both roots strictly negative ($\alpha, \beta < 0$):** $D \ge 0$, Sum $-\frac{b}{a} < 0$, Product $\frac{c}{a} > 0$.
   - **Opposite signs ($\alpha < 0 < \beta$):** Simply $\frac{c}{a} < 0$ (i.e., $ac < 0$; here $D = b^2 - 4ac > 0$ is automatic!).

4. **General Location of Roots (Comparing with Any Real Number $k$):**
   Let $f(x) = ax^2 + bx + c$ ($a, b, c \in \mathbb{R}$, $a \neq 0$). Writing $a \cdot f(k)$ makes every condition work for **both $a > 0$ and $a < 0$**!
   - **One root $< k$ and one root $> k$ ($\alpha < k < \beta$):** $a \cdot f(k) < 0$ (one single condition!).
   - **Both roots strictly greater than $k$:** $D \ge 0$, vertex $-\frac{b}{2a} > k$, and $a \cdot f(k) > 0$.
   - **Both roots strictly less than $k$:** $D \ge 0$, vertex $-\frac{b}{2a} < k$, and $a \cdot f(k) > 0$.
   - **Both roots inside open interval $(k_1, k_2)$:** $D \ge 0$, $k_1 < -\frac{b}{2a} < k_2$, $a \cdot f(k_1) > 0$, and $a \cdot f(k_2) > 0$.
   - **Exactly one root in $(k_1, k_2)$ (strictly):** $f(k_1) \cdot f(k_2) < 0$ (also check endpoints $f(k_1) = 0$ or $f(k_2) = 0$ separately if the question allows boundary roots!).

5. **Common Roots of Two Quadratic Equations:**
   Let $a_1 x^2 + b_1 x + c_1 = 0$ and $a_2 x^2 + b_2 x + c_2 = 0$ ($a_1, a_2 \neq 0$).
   - **Both roots common:** Coefficients must be proportional:
     $$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$$
     *(Super useful corollary: If a quadratic with real coefficients has **non-real roots** — i.e., $D < 0$ — and shares **one** root with another real quadratic, then it automatically shares **both** roots, because complex roots come in conjugate pairs! The same holds for irrational surd pairs when both quadratics have rational coefficients!)*
   - **Exactly one common root ($\alpha$):** Eliminate $x^2$ by cross-multiplication (multiply the first by $a_2$, the second by $a_1$, and subtract):
     $$\alpha = \frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1} = \frac{b_1 c_2 - b_2 c_1}{c_1 a_2 - c_2 a_1}$$
     Cross-multiplying gives the necessary condition:
     $$(c_1 a_2 - c_2 a_1)^2 = (b_1 c_2 - b_2 c_1)(a_1 b_2 - a_2 b_1)$$
     *(Practical tip: Do NOT memorize the messy determinant formula — just eliminate $x^2$, solve the linear equation for $x$, and plug it back into either quadratic!)*

#### Formulas, Symbols & Conditions
- Sign-preserving universal quadratic conditions ($a, b, c \in \mathbb{R}$, $a \neq 0$):
  - $f(x) > 0\ \forall x \in \mathbb{R} \iff a > 0 \text{ and } D < 0$
  - $f(x) < 0\ \forall x \in \mathbb{R} \iff a < 0 \text{ and } D < 0$
- Location of roots relative to $k \in \mathbb{R}$ ($f(x) = ax^2 + bx + c$):
  - $\alpha < k < \beta \iff a \cdot f(k) < 0$
  - $\alpha, \beta > k \iff D \ge 0,\ -\frac{b}{2a} > k,\ a \cdot f(k) > 0$
  - $\alpha, \beta < k \iff D \ge 0,\ -\frac{b}{2a} < k,\ a \cdot f(k) > 0$
- Both roots common ($a_1 x^2 + b_1 x + c_1 = 0$ and $a_2 x^2 + b_2 x + c_2 = 0$, $a_1, a_2, b_2, c_2 \neq 0$):
$$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$$
- Range of $f(x) = ax^2 + bx + c$ on $\mathbb{R}$:
  - $a > 0$: $\left[-\frac{D}{4a}, \infty\right)$
  - $a < 0$: $\left(-\infty, -\frac{D}{4a}\right]$

#### Common Mistakes & Traps
- **Trap 1 (Cross-multiplying an inequality by an expression of unknown sign!):** Never write $\frac{x - 1}{x - 4} \le 0 \implies x - 1 \le 0$. You may only cross-multiply when the denominator is **proven strictly positive** for all $x$ (e.g., $x^2 - 8x + 32 = (x - 4)^2 + 16 > 0$!).
- **Trap 2 (Forgetting to check $a = 0$ in "$ax^2 + bx + c > 0$ for all $x$"!):** If $a = 0$ AND $b = 0$ AND $c > 0$, then $c > 0$ IS true for all $x \in \mathbb{R}$! Always test $a = 0$ separately whenever $a$ contains a parameter!
- **Trap 3 (Using $f(k) > 0$ without checking $D \ge 0$ and vertex side!):** $f(2) > 0$ alone allows complex roots OR both roots $< 2$! You need **all three** conditions when both roots are $> k$.
- **Trap 4 (Writing $D > 0$ when "roots are positive" doesn't say "distinct"!):** Two equal positive roots (e.g., $(x - 3)^2 = 0$) count as "both roots are positive", so use $D \ge 0$ unless the word **"distinct"** appears!
- **Trap 5 (Forgetting to verify the common-root value after using the condition):** The algebraic condition for one common root can also fire when *both* roots are common or when $a_1 b_2 = a_2 b_1$ — always plug the candidate parameter back into both equations to confirm!

#### JEE Main Speed Shortcuts
- **Spot always-positive denominators immediately:** Before solving $\frac{P(x)}{x^2 + px + q} < 0$, compute the denominator's $D$! If $D < 0$ (like $x^2 - 8x + 32$ or $x^2 + x + 1$), it is strictly positive everywhere — **drop it in 1 second!**
- **Single-condition trap for $\alpha < k < \beta$:** Students waste time solving $D > 0$ *and* $f(k) < 0$. When $a > 0$, $f(k) < 0$ automatically forces $D > 0$ — just solve $f(k) < 0$!
- **Biquadratic $x^4 - ax^2 + b = 0$ trick:** Set $t = x^2$. Four distinct real roots of $x$ exist **if and only if** the quadratic in $t$ has **both roots strictly positive and distinct** ($D > 0$, $a > 0$, $b > 0$)!
- **Spot non-real common root instantly:** Whenever one equation has $D < 0$ and real coefficients, jump straight to proportionality $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ — saves 3 minutes!

---

### Solved Examples (Topic 2.5)

#### Example 1 (Basic Foundation)
**Question:** Solve the inequalities: (a) $x^2 - 5x + 6 \le 0$, and (b) $2x^2 - x - 1 > 0$.
**Solution:**
- Step 1 (a): Factor: $(x - 2)(x - 3) \le 0$. Roots are $2$ and $3$ with $a = 1 > 0$.
- Step 2 (a): Expression is $\le 0$ **between** (and at) the roots: $x \in [2, 3]$.
- Step 3 (b): Factor: $(2x + 1)(x - 1) > 0$. Roots are $-\frac{1}{2}$ and $1$ with $a = 2 > 0$.
- Step 4 (b): Expression is $> 0$ strictly **outside** the roots: $x \in \left(-\infty, -\frac{1}{2}\right) \cup (1, \infty)$.

#### Example 2 (Basic Foundation)
**Question:** Find the range of (a) $f(x) = 2x^2 - 8x + 11$ and (b) $g(x) = -x^2 + 6x - 5$ for all $x \in \mathbb{R}$.
**Solution:**
- Step 1 (a): Complete the square: $f(x) = 2(x^2 - 4x + 4) + 3 = 2(x - 2)^2 + 3$. Since $(x - 2)^2 \ge 0$, $f(x) \ge 3$ (attained at $x = 2$). Range $= [3, \infty)$.
- Step 2 (b): Complete the square: $g(x) = -(x^2 - 6x + 9) + 4 = -(x - 3)^2 + 4$. Since $-(x - 3)^2 \le 0$, $g(x) \le 4$ (attained at $x = 3$). Range $= (-\infty, 4]$.

#### Example 3 (Application)
**Question:** Find all real values of $k$ for which the equations $x^2 - 5x + k = 0$ and $x^2 - 7x + 2k = 0$ have a common root.
**Solution:**
- Step 1: Let $\alpha$ be a common root. Then $\alpha^2 - 5\alpha + k = 0$ and $\alpha^2 - 7\alpha + 2k = 0$.
- Step 2: Subtract the second equation from the first to eliminate $\alpha^2$: $2\alpha - k = 0 \implies \alpha = \frac{k}{2}$.
- Step 3: Substitute $\alpha = \frac{k}{2}$ into the first equation:
  $$\frac{k^2}{4} - \frac{5k}{2} + k = 0 \implies \frac{k^2}{4} - \frac{3k}{2} = 0 \implies k^2 - 6k = 0 \implies k(k - 6) = 0$$
- Step 4: Thus $k = 0$ or $k = 6$.
- Final check: For $k = 0$, common root is $x = 0$; for $k = 6$, equations are $(x - 2)(x - 3) = 0$ and $(x - 3)(x - 4) = 0$, common root is $x = 3$. Both work!

#### Example 4 (Application)
**Question:** Find all real values of $m$ such that both roots of $x^2 - 2mx + (m^2 + m - 5) = 0$ are strictly greater than $2$.
**Solution:**
- Step 1: Here $a = 1 > 0$, $f(x) = x^2 - 2mx + (m^2 + m - 5)$, and $k = 2$. Apply all three conditions:
- Step 2 ($D \ge 0$): $(-2m)^2 - 4(1)(m^2 + m - 5) \ge 0 \implies 4(5 - m) \ge 0 \implies m \le 5$.
- Step 3 (Vertex $> 2$): $-\frac{b}{2a} = \frac{2m}{2} = m > 2$.
- Step 4 ($f(2) > 0$): $4 - 4m + m^2 + m - 5 > 0 \implies m^2 - 3m - 1 > 0$. Roots of $m^2 - 3m - 1 = 0$ are $\frac{3 \pm \sqrt{13}}{2}$ ($\approx -0.30$ and $3.30$). So $m < \frac{3 - \sqrt{13}}{2}$ or $m > \frac{3 + \sqrt{13}}{2}$.
- Step 5: Take the intersection of all three conditions: $m \in \left(\frac{3 + \sqrt{13}}{2}, 5\right]$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the range of the rational function $y = \frac{x^2 - x + 1}{x^2 + x + 1}$ for all $x \in \mathbb{R}$.
**Solution:**
- Step 1: Check the denominator: $x^2 + x + 1 = \left(x + \frac{1}{2}\right)^2 + \frac{3}{4} > 0$ for all $x \in \mathbb{R}$, so the domain is all of $\mathbb{R}$.
- Step 2: Cross-multiply: $y(x^2 + x + 1) = x^2 - x + 1 \implies (y - 1)x^2 + (y + 1)x + (y - 1) = 0$.
- Step 3 (Check $y = 1$): When $y = 1$, the equation becomes $2x = 0 \implies x = 0 \in \mathbb{R}$, so $y = 1$ **IS** in the range.
- Step 4 (For $y \neq 1$): Real $x$ exists $\iff D \ge 0$:
  $$(y + 1)^2 - 4(y - 1)^2 \ge 0 \implies [(y + 1) - 2(y - 1)][(y + 1) + 2(y - 1)] \ge 0$$
  $$(3 - y)(3y - 1) \ge 0 \implies (y - 3)(3y - 1) \le 0 \implies \frac{1}{3} \le y \le 3$$
- Step 5: Combining $y = 1$ gives the complete range $\left[\frac{1}{3}, 3\right]$. (Check: $x = 1 \implies y = \frac{1}{3}$; $x = -1 \implies y = 3$.)

---

### Try These (Topic 2.5)

1. **[Conceptual]** The solution set of the inequality $x^2 - 7x + 12 < 0$ is:
a) $(-\infty, 3) \cup (4, \infty)$
b) $(3, 4)$
c) $[3, 4]$
d) $(-4, -3)$

2. **[Conceptual]** The solution set of $x^2 - 9 \ge 0$ is:
a) $[-3, 3]$
b) $(-\infty, -3) \cup (3, \infty)$
c) $(-\infty, -3] \cup [3, \infty)$
d) $[3, \infty)$

3. **[Conceptual]** The minimum value of $f(x) = x^2 - 6x + 13$ for $x \in \mathbb{R}$ is:
a) $4$
b) $3$
c) $13$
d) $-4$

4. **[Conceptual]** The maximum value of $g(x) = -2x^2 + 8x - 3$ for $x \in \mathbb{R}$ is:
a) $2$
b) $-3$
c) $8$
d) $5$

5. **[Conceptual]** The quadratic expression $x^2 + kx + 16$ is strictly positive for **all** $x \in \mathbb{R}$ if and only if:
a) $k \in (-\infty, -8) \cup (8, \infty)$
b) $k \in (-8, 8)$
c) $k \in [-8, 8]$
d) $k > 8$

6. **[Conceptual]** If the equations $x^2 + 2x + 3 = 0$ and $ax^2 + bx + c = 0$ ($a, b, c \in \mathbb{R}$) have a common root, then $a : b : c$ equals:
a) $1 : 2 : 3$
b) $3 : 2 : 1$
c) $1 : 3 : 2$
d) $2 : 1 : 3$

7. **[Conceptual]** Both roots of the equation $x^2 - 4x + k = 0$ are real and strictly positive if and only if:
a) $k > 0$
b) $k \le 4$
c) $0 < k \le 4$
d) $0 \le k < 4$

8. **[Conceptual]** The roots of $x^2 - (m + 1)x + (m - 3) = 0$ are real and of **opposite signs** if and only if:
a) $m > 3$
b) $m > -1$
c) $m < -1$
d) $m < 3$

9. **[Conceptual]** The equation $x^2 - 3x + k = 0$ has one root strictly less than $2$ and the other root strictly greater than $2$ if and only if:
a) $k > 2$
b) $k < 2$
c) $k \le 2$
d) $k < \frac{9}{4}$

10. **[Conceptual]** The number of integer solutions of the inequality $\frac{x - 1}{x - 4} \le 0$ is:
a) $3$
b) $4$
c) $2$
d) $5$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Let $\alpha$ and $\beta$ be the roots of the equation $x^2 + 2ax + (3a + 10) = 0$ such that $\alpha < 1 < \beta$. Then the set of all possible values of $a$ is:
a) $\left(-\infty, -\frac{11}{5}\right)$
b) $(-\infty, -2) \cup (5, \infty)$
c) $(-\infty, -3)$
d) $\left(-\infty, -\frac{11}{5}\right) \cup (5, \infty)$

12. **[JEE Main 2025 Apr]** Let the set of all values of $p \in \mathbb{R}$, for which both the roots of the equation $x^2 - (p + 2)x + (2p + 9) = 0$ are negative real numbers, be the interval $(\alpha, \beta]$. Then $\beta - 2\alpha$ is equal to:
a) $0$
b) $9$
c) $5$
d) $20$

13. **[JEE Main 2024 Jan — 31 Jan Shift 1]** Let $S$ be the set of positive integral values of $a$ for which $\frac{ax^2 + 2(a + 1)x + 9a + 4}{x^2 - 8x + 32} < 0$, $\forall x \in \mathbb{R}$. Then, the number of elements in $S$ is:
a) $1$
b) $0$
c) $\infty$
d) $3$

14. **[JEE Main 2021 Feb — 25 Feb Shift 1]** The integer '$k$', for which the inequality $x^2 - 2(3k - 1)x + 8k^2 - 7 > 0$ is valid for every $x \in \mathbb{R}$, is:
a) $3$
b) $2$
c) $4$
d) $0$

15. **[JEE Main 2021 Aug — 27 Aug Shift 2]** The set of all values of $k > -1$, for which the equation $(3x^2 + 4x + 3)^2 - (k + 1)(3x^2 + 4x + 3)(3x^2 + 4x + 2) + k(3x^2 + 4x + 2)^2 = 0$ has real roots is:
a) $\left(1, \frac{5}{2}\right]$
b) $[2, 3)$
c) $\left[-\frac{1}{2}, 1\right)$
d) $\left(\frac{1}{2}, \frac{3}{2}\right] - \{1\}$

### Answer Key (Topic 2.5)

1. b
2. c
3. a
4. d
5. b
6. a
7. c
8. d
9. b
10. a
11. a
12. c
13. b
14. a
15. a

### Step-by-Step Solutions (Topic 2.5)

1. **b:** Factor: $(x - 3)(x - 4) < 0$. With $a = 1 > 0$, the quadratic is strictly negative strictly between its roots: $x \in (3, 4)$.
2. **c:** Factor: $(x - 3)(x + 3) \ge 0$. With $a = 1 > 0$, it is non-negative on and outside the roots: $x \in (-\infty, -3] \cup [3, \infty)$.
3. **a:** Complete the square: $f(x) = (x - 3)^2 + 4 \ge 4$ (minimum attained at $x = 3$).
4. **d:** Complete the square: $g(x) = -2(x^2 - 4x + 4) + 8 - 3 = -2(x - 2)^2 + 5 \le 5$ (maximum attained at $x = 2$).
5. **b:** Leading coefficient $a = 1 > 0$, so strictly positive for all $x \in \mathbb{R} \iff D < 0$: $k^2 - 64 < 0 \implies (k - 8)(k + 8) < 0 \implies k \in (-8, 8)$.
6. **a:** For $x^2 + 2x + 3 = 0$, $D = 2^2 - 4(1)(3) = -8 < 0$, so both roots are non-real complex conjugates. Since $ax^2 + bx + c = 0$ has real coefficients and shares one root with it, it must also share its conjugate root! Thus both roots are common, forcing $a : b : c = 1 : 2 : 3$.
7. **c:** Three conditions for both roots strictly positive: (i) $D = 16 - 4k \ge 0 \implies k \le 4$; (ii) Sum $= 4 > 0$ (always true); (iii) Product $= k > 0$. Intersection: $0 < k \le 4$.
8. **d:** Opposite-sign real roots $\iff$ product of roots $< 0$ (which automatically ensures $D > 0$): $m - 3 < 0 \implies m < 3$.
9. **b:** Let $f(x) = x^2 - 3x + k$ (here $a = 1 > 0$). Then $\alpha < 2 < \beta \iff f(2) < 0$ (automatic $D > 0$): $4 - 6 + k < 0 \implies k < 2$.
10. **a:** Critical points are $x = 1$ (numerator zero, **included**) and $x = 4$ (denominator zero, **excluded**). Sign check: negative on $(1, 4)$, zero at $x = 1$. Solution set is $[1, 4)$, whose integer elements are $1, 2, 3$ — count is $3$.
11. **a:** Let $f(x) = x^2 + 2ax + (3a + 10)$ (leading coefficient $1 > 0$). For $1$ to lie strictly between the roots ($\alpha < 1 < \beta$), the necessary and sufficient condition is simply $f(1) < 0$ (since $f(1) < 0$ automatically guarantees $D > 0$):
    $$1 + 2a + 3a + 10 < 0 \implies 5a + 11 < 0 \implies a < -\frac{11}{5}$$
    Hence $a \in \left(-\infty, -\frac{11}{5}\right)$.
12. **c:** Let $f(x) = x^2 - (p + 2)x + (2p + 9)$. Both roots are negative real numbers iff:
    - (i) $D \ge 0$: $(p + 2)^2 - 4(2p + 9) \ge 0 \implies p^2 - 4p - 32 \ge 0 \implies (p - 8)(p + 4) \ge 0 \implies p \le -4$ or $p \ge 8$.
    - (ii) Sum $< 0$: $p + 2 < 0 \implies p < -2$.
    - (iii) Product $> 0$: $2p + 9 > 0 \implies p > -\frac{9}{2}$.
    Taking the intersection gives $p \in \left(-\frac{9}{2}, -4\right]$, so $\alpha = -\frac{9}{2}$ and $\beta = -4$. Therefore $\beta - 2\alpha = -4 - 2\left(-\frac{9}{2}\right) = -4 + 9 = 5$.
13. **b:** Complete the square on the denominator: $x^2 - 8x + 32 = (x - 4)^2 + 16 > 0$ for ALL $x \in \mathbb{R}$. Multiplying both sides by this strictly positive denominator preserves the inequality: $ax^2 + 2(a + 1)x + 9a + 4 < 0$ for all $x \in \mathbb{R}$. This requires leading coefficient $a < 0$ (along with $D < 0$). Hence **no positive integer** $a$ can satisfy the condition, so $n(S) = 0$.
14. **a:** Leading coefficient $1 > 0$, so the inequality holds for all $x \in \mathbb{R} \iff D < 0$:
    $$4(3k - 1)^2 - 4(8k^2 - 7) < 0 \implies (9k^2 - 6k + 1) - (8k^2 - 7) < 0$$
    $$k^2 - 6k + 8 < 0 \implies (k - 2)(k - 4) < 0 \implies 2 < k < 4$$
    The only integer in $(2, 4)$ is $k = 3$.
15. **a:** Let $u = 3x^2 + 4x + 3$ and $v = 3x^2 + 4x + 2$. Note $u - v = 1 \neq 0$, so $u \neq v$. The equation becomes:
    $$u^2 - (k + 1)uv + kv^2 = 0 \implies (u - v)(u - kv) = 0$$
    Since $u - v = 1 \neq 0$, we must have $u = kv$, i.e., $3x^2 + 4x + 3 = k(3x^2 + 4x + 2)$, which rearranges to:
    $$3(k - 1)x^2 + 4(k - 1)x + (2k - 3) = 0$$
    - For $k = 1$: this collapses to $0 = -1$ (no solution).
    - For $k \neq 1$: real roots exist $\iff D \ge 0$:
      $$16(k - 1)^2 - 12(k - 1)(2k - 3) \ge 0 \implies 4(k - 1)[4(k - 1) - 3(2k - 3)] \ge 0$$
      $$4(k - 1)(5 - 2k) \ge 0 \implies (k - 1)(2k - 5) \le 0 \implies 1 \le k \le \frac{5}{2}$$
    Excluding $k = 1$ gives $k \in \left(1, \frac{5}{2}\right]$ (all satisfying $k > -1$).

---
## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

*(Questions 1–20 are authentic, verified JEE Main PYQs from `maths_unit_02_2019-2026.md` with zero overlap against any Try These section above. Questions 21–40 are JEE Main-level conceptual and speed practice questions covering all five topics of Unit 2.)*

1. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Let $z$ be the complex number satisfying $|z - 5| \le 3$ and having maximum positive principal argument. Then $34\left|\frac{5z - 12}{5iz + 16}\right|^2$ is equal to:
a) $26$
b) $12$
c) $20$
d) $16$

2. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Let $S = \{z \in \mathbb{C} : 3 \le |2z - 3(1 + i)| \le 7\}$ be a set of complex numbers. Then $\min_{z \in S} \left|z + \frac{1}{2}(5 + 3i)\right|$ is equal to:
a) $2$
b) $\frac{5}{2}$
c) $\frac{3}{2}$
d) $\frac{1}{2}$

3. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Let $z$ be a complex number such that $|z - 6| = 5$ and $|z + 2 - 6i| = 5$. Then the value of $z^3 + 3z^2 - 15z + 141$ is equal to:
a) $50$
b) $61$
c) $37$
d) $42$

4. **[JEE Main 2025 Jan]** The number of complex numbers $z$, satisfying $|z| = 1$ and $\left|\frac{z}{\bar{z}} + \frac{\bar{z}}{z}\right| = 1$, is:
a) $4$
b) $8$
c) $10$
d) $6$

5. **[JEE Main 2025 Jan]** Let $z_1, z_2$, and $z_3$ be three complex numbers on the circle $|z| = 1$ with $\arg(z_1) = -\frac{\pi}{4}$, $\arg(z_2) = 0$, and $\arg(z_3) = \frac{\pi}{4}$. If $|z_1\bar{z}_2 + z_2\bar{z}_3 + z_3\bar{z}_1|^2 = \alpha + \beta\sqrt{2}$, $\alpha, \beta \in \mathbb{Z}$, then the value of $\alpha^2 + \beta^2$ is:
a) $24$
b) $29$
c) $41$
d) $31$

6. **[JEE Main 2025 Jan]** Let $\left|\frac{\bar{z} - i}{2\bar{z} + i}\right| = \frac{1}{3}$, $z \in \mathbb{C}$, be the equation of a circle with center at $C$. If the area of the triangle whose vertices are at the points $(0, 0)$, $C$, and $(\alpha, 0)$ is $11$ square units, then $\alpha^2$ equals:
a) $50$
b) $100$
c) $81$
d) $121$

7. **[JEE Main 2025 Apr]** If the locus of $z \in \mathbb{C}$, such that $\operatorname{Re}\left(\frac{z - 1}{2z + i}\right) + \operatorname{Re}\left(\frac{\bar{z} - 1}{2\bar{z} - i}\right) = 2$, is a circle of radius $r$ and center $(a, b)$, then $\frac{15ab}{r^2}$ is equal to:
a) $24$
b) $12$
c) $18$
d) $16$

8. **[JEE Main 2024 Jan — 27 Jan Shift 1]** If $S = \{z \in \mathbb{C} : |z - i| = |z + i| = |z - 1|\}$, then $n(S)$ is:
a) $1$
b) $0$
c) $3$
d) $2$

9. **[JEE Main 2024 Jan — 29 Jan Shift 1]** If $z = \frac{1}{2} - 2i$ is such that $|z + 1| = \alpha z + \beta(1 + i)$, $i = \sqrt{-1}$ and $\alpha, \beta \in \mathbb{R}$, then $\alpha + \beta$ is equal to:
a) $-4$
b) $3$
c) $2$
d) $-1$

10. **[JEE Main 2023 Apr — 08 Apr Shift 1]** If for $z = \alpha + i\beta$, $|z + 2| = z + 4(1 + i)$, then $\alpha + \beta$ and $\alpha\beta$ are the roots of the equation:
a) $x^2 + 3x - 4 = 0$
b) $x^2 + 7x + 12 = 0$
c) $x^2 + x - 12 = 0$
d) $x^2 + 2x - 3 = 0$

11. **[JEE Main 2023 Apr — 13 Apr Shift 2]** Let $S = \{z \in \mathbb{C} : \bar{z} = i(z^2 + \operatorname{Re}(\bar{z}))\}$. Then $\sum_{z \in S} |z|^2$ is equal to:
a) $5$
b) $4$
c) $7$
d) $3$

12. **[JEE Main 2021 Mar — 16 Mar Shift 1]** Let a complex number $z$, $|z| \neq 1$, satisfy $\log_{1/\sqrt{2}}\left(\frac{|z| + 11}{(|z| - 1)^2}\right) \le 2$. Then, the largest value of $|z|$ is equal to:
a) $8$
b) $7$
c) $6$
d) $5$

13. **[JEE Main 2026 Jan — 24 Jan Shift 2]** The smallest positive integral value of $a$, for which all the roots of $x^4 - ax^2 + 9 = 0$ are real and distinct, is equal to:
a) $4$
b) $9$
c) $3$
d) $7$

14. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Let $S = \{x^3 + ax^2 + bx + c : a, b, c \in \mathbb{N} \text{ and } a, b, c \le 20\}$ be a set of polynomials. Then the number of polynomials in $S$ which are divisible by $x^2 + 2$ is:
a) $10$
b) $20$
c) $6$
d) $120$

15. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Let $\alpha, \beta$ be the roots of the quadratic equation $12x^2 - 20x + 3\lambda = 0$, $\lambda \in \mathbb{Z}$. If $\frac{1}{2} \le |\beta - \alpha| \le \frac{3}{2}$, then the sum of all possible values of $\lambda$ is:
a) $1$
b) $6$
c) $3$
d) $4$

16. **[JEE Main 2025 Apr]** The number of real roots of the equation $x|x - 2| + 3|x - 3| + 1 = 0$ is:
a) $4$
b) $2$
c) $1$
d) $3$

17. **[JEE Main 2025 Jan]** The product of all the rational roots of the equation $(x^2 - 9x + 11)^2 - (x - 4)(x - 5) = 3$ is equal to:
a) $14$
b) $21$
c) $28$
d) $7$

18. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Let $S = \{x \in \mathbb{R} : (\sqrt{3} + \sqrt{2})^x + (\sqrt{3} - \sqrt{2})^x = 10\}$. Then the number of elements in $S$ is:
a) $4$
b) $0$
c) $2$
d) $1$

19. **[JEE Main 2024 Jan — 31 Jan Shift 2]** The number of solutions of the equation $e^{\sin x} - 2e^{-\sin x} = 2$ is:
a) $2$
b) more than $2$
c) $1$
d) $0$

20. **[JEE Main 2023 Apr — 06 Apr Shift 1]** The sum of all the roots of the equation $|x^2 - 8x + 15| - 2x + 7 = 0$ is:
a) $9 - \sqrt{3}$
b) $9 + \sqrt{3}$
c) $11 - \sqrt{3}$
d) $11 + \sqrt{3}$

21. **[Practice]** For any integer $n$, the value of $i^{4n+3} + i^{4n+1} - 2i^{4n}$ is:
a) $2$
b) $-2$
c) $-2i$
d) $0$

22. **[Practice]** If $\frac{1 + i}{1 - i} = x + iy$ ($x, y \in \mathbb{R}$), then $x^2 + y^2$ equals:
a) $1$
b) $2$
c) $0$
d) $\frac{1}{2}$

23. **[Practice]** The complex conjugate of $(2 + 3i)(1 - i)$ is:
a) $-1 - i$
b) $5 + i$
c) $5 - i$
d) $-1 + i$

24. **[Practice]** The sum of all values of $\theta \in (0, \pi)$ for which $\frac{3 + 2i\sin\theta}{1 - 2i\sin\theta}$ is purely imaginary is:
a) $\frac{\pi}{3}$
b) $\frac{2\pi}{3}$
c) $\frac{\pi}{2}$
d) $\pi$

25. **[Practice]** The modulus and principal argument of $-\sqrt{3} - i$ are respectively:
a) $\left(2, \frac{5\pi}{6}\right)$
b) $\left(2, -\frac{5\pi}{6}\right)$
c) $\left(2, -\frac{\pi}{6}\right)$
d) $\left(2, \frac{7\pi}{6}\right)$

26. **[Practice]** If $z \in \mathbb{C}$ satisfies $|z - 2 - i| = 3$, then the minimum value of $|z + 2 + 2i|$ is:
a) $2$
b) $3$
c) $5$
d) $8$

27. **[Practice]** On the Argand plane, the equation $|z - 1| = |z + 3|$ represents the straight line:
a) $\operatorname{Re}(z) = 1$
b) $\operatorname{Im}(z) = -1$
c) $\operatorname{Re}(z) = -1$
d) $\operatorname{Re}(z) = 2$

28. **[Practice]** If $z_1, z_2 \in \mathbb{C}$ satisfy $|z_1| = 2$, $\arg(z_1) = \frac{\pi}{3}$, $|z_2| = 3$, and $\arg(z_2) = \frac{5\pi}{6}$, then the principal argument of $z_1 z_2$ is:
a) $\frac{7\pi}{6}$
b) $\frac{5\pi}{6}$
c) $-\frac{\pi}{6}$
d) $-\frac{5\pi}{6}$

29. **[Practice]** If $z \in \mathbb{C}$ satisfies $|z - 4| + |z + 4| = 10$, then the maximum value of $|z|$ is:
a) $4$
b) $5$
c) $8$
d) $10$

30. **[Practice]** The value of $(1 + i)^6 - (1 - i)^6$ is:
a) $-16i$
b) $16i$
c) $0$
d) $-16$

31. **[Practice]** The roots of the quadratic equation $z^2 - 4z + 13 = 0$ in $\mathbb{C}$ are:
a) $-2 \pm 3i$
b) $4 \pm 6i$
c) $2 \pm 3i$
d) $2 \pm 9i$

32. **[Practice]** The real value of $k$ for which $x^2 - 2kx + (k^2 - k - 3) = 0$ has equal real roots is:
a) $3$
b) $-3$
c) $0$
d) $1$

33. **[Practice]** If $2 - \sqrt{3}$ is a root of $x^2 + ax + b = 0$ with $a, b \in \mathbb{Q}$, then $a + b$ equals:
a) $-3$
b) $3$
c) $5$
d) $-5$

34. **[Practice]** The sum of all real roots of the equation $x^2 - 6|x| + 8 = 0$ is:
a) $6$
b) $12$
c) $-6$
d) $0$

35. **[Practice]** If $\alpha$ and $\beta$ are the roots of $x^2 - 3x - 2 = 0$, then $\frac{1}{\alpha^2} + \frac{1}{\beta^2}$ equals:
a) $\frac{5}{4}$
b) $\frac{9}{4}$
c) $\frac{13}{4}$
d) $\frac{13}{2}$

36. **[Practice]** If $\alpha$ and $\beta$ are the roots of $2x^2 - 6x + 3 = 0$, then the quadratic equation whose roots are $2\alpha$ and $2\beta$ is:
a) $x^2 - 3x + 6 = 0$
b) $x^2 - 6x + 6 = 0$
c) $x^2 - 6x + 3 = 0$
d) $2x^2 - 12x + 3 = 0$

37. **[Practice]** If $\alpha$ and $\beta$ are the roots of $x^2 + 3x + 1 = 0$, then $\alpha^4 + \beta^4$ equals:
a) $47$
b) $49$
c) $51$
d) $79$

38. **[Practice]** The number of integral values of $k$ for which $x^2 - kx + k + 3 > 0$ holds for every $x \in \mathbb{R}$ is:
a) $6$
b) $8$
c) $9$
d) $7$

39. **[Practice]** If the equations $x^2 - ax + 6 = 0$ and $x^2 - 6x + a = 0$ ($a \neq 6$) share a common root, then $a$ equals:
a) $7$
b) $-6$
c) $-7$
d) $1$

40. **[Practice]** The range of the function $y = \frac{x}{x^2 + 1}$ for all $x \in \mathbb{R}$ is:
a) $[-1, 1]$
b) $\left[-\frac{1}{2}, \frac{1}{2}\right]$
c) $\left(0, \frac{1}{2}\right]$
d) $\left(-\frac{1}{2}, \frac{1}{2}\right)$

### Answer Key (Unit-End Practice Set)

1. c
2. c
3. a
4. b
5. b
6. b
7. c
8. a
9. b
10. b
11. b
12. b
13. d
14. a
15. c
16. c
17. a
18. c
19. d
20. b
21. b
22. a
23. c
24. d
25. b
26. a
27. c
28. d
29. b
30. a
31. c
32. b
33. a
34. d
35. c
36. b
37. a
38. d
39. c
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **c:** The disk $|z - 5| \le 3$ has centre $C(5, 0)$ and radius $r = 3$. Maximum positive principal argument occurs at the upper tangent point $T$ from origin $O(0, 0)$ to the circle. Since $OC = 5$ and $CT = 3$, right triangle $OTC$ gives $OT = \sqrt{5^2 - 3^2} = 4$, $\cos\theta = \frac{4}{5}$, and $\sin\theta = \frac{3}{5}$. Thus $z = 4\left(\frac{4}{5} + \frac{3}{5}i\right) = \frac{16}{5} + \frac{12}{5}i$. Compute:
   - $5z - 12 = (16 + 12i) - 12 = 4 + 12i \implies |5z - 12|^2 = 16 + 144 = 160$.
   - $5iz + 16 = i(16 + 12i) + 16 = 4 + 16i \implies |5iz + 16|^2 = 16 + 256 = 272$.
   - Therefore $34\left|\frac{5z - 12}{5iz + 16}\right|^2 = 34 \times \frac{160}{272} = \frac{160}{8} = 20$.

2. **c:** Divide the inequality by $2$: $\frac{3}{2} \le \left|z - \left(\frac{3}{2} + \frac{3}{2}i\right)\right| \le \frac{7}{2}$. Thus $S$ is a ring (annulus) centred at $C\left(\frac{3}{2}, \frac{3}{2}\right)$ with inner radius $\frac{3}{2}$ and outer radius $\frac{7}{2}$. We want the minimum distance from $S$ to the point $P\left(-\frac{5}{2}, -\frac{3}{2}\right)$. Distance $PC = \sqrt{\left(\frac{3}{2} - \left(-\frac{5}{2}\right)\right)^2 + \left(\frac{3}{2} - \left(-\frac{3}{2}\right)\right)^2} = \sqrt{4^2 + 3^2} = 5$. Since $5 > \frac{7}{2}$, $P$ lies outside the outer circle, so minimum distance $= PC - r_{\text{outer}} = 5 - \frac{7}{2} = \frac{3}{2}$.

3. **a:** The two circles $|z - 6| = 5$ and $|z + 2 - 6i| = 5$ have centres $C_1(6, 0)$ and $C_2(-2, 6)$, each with radius $5$. Their centre distance is $C_1 C_2 = \sqrt{(6 - (-2))^2 + (0 - 6)^2} = \sqrt{64 + 36} = 10 = 5 + 5$! Thus the circles touch **externally** at the exact midpoint of $C_1 C_2$: $\left(\frac{6 - 2}{2}, \frac{0 + 6}{2}\right) = (2, 3)$, so $z = 2 + 3i$ uniquely. Compute:
   - $z^2 = (2 + 3i)^2 = 4 - 9 + 12i = -5 + 12i$.
   - $z^3 = (-5 + 12i)(2 + 3i) = -10 - 15i + 24i - 36 = -46 + 9i$.
   - $z^3 + 3z^2 - 15z + 141 = (-46 + 9i) + (-15 + 36i) + (-30 - 45i) + 141 = 50 + 0i = 50$.

4. **b:** Since $|z| = 1$, write $z = \cos\theta + i\sin\theta$ with $\theta \in [0, 2\pi)$ and $\bar{z} = \cos\theta - i\sin\theta = \frac{1}{z}$. Then $\frac{z}{\bar{z}} + \frac{\bar{z}}{z} = z^2 + \bar{z}^2 = 2\cos 2\theta$. The condition becomes $|2\cos 2\theta| = 1 \implies \cos 2\theta = \pm\frac{1}{2}$. As $\theta$ ranges over $[0, 2\pi)$, $\phi = 2\theta$ ranges over $[0, 4\pi)$: $\cos\phi = \frac{1}{2}$ has $4$ solutions and $\cos\phi = -\frac{1}{2}$ has $4$ solutions. Total $= 8$ distinct complex numbers.

5. **b:** In rectangular form: $z_1 = \frac{1 - i}{\sqrt{2}}$, $z_2 = 1$, and $z_3 = \frac{1 + i}{\sqrt{2}}$. Compute each term:
   - $z_1\bar{z}_2 = \frac{1 - i}{\sqrt{2}} \cdot 1 = \frac{1 - i}{\sqrt{2}}$.
   - $z_2\bar{z}_3 = 1 \cdot \frac{1 - i}{\sqrt{2}} = \frac{1 - i}{\sqrt{2}}$.
   - $z_3\bar{z}_1 = \frac{1 + i}{\sqrt{2}} \cdot \frac{1 + i}{\sqrt{2}} = \frac{2i}{2} = i$.
   - Sum $= \sqrt{2} + i(1 - \sqrt{2})$.
   Modulus squared $= (\sqrt{2})^2 + (1 - \sqrt{2})^2 = 2 + (3 - 2\sqrt{2}) = 5 - 2\sqrt{2}$. Thus $\alpha = 5$ and $\beta = -2$, so $\alpha^2 + \beta^2 = 25 + 4 = 29$.

6. **b:** Write $3|\bar{z} - i| = |2\bar{z} + i|$. Since $|w| = |\bar{w}|$, substitute $z = x + iy$ ($\bar{z} = x - iy$) and square both sides:
   $$9\left[x^2 + (y + 1)^2\right] = 4x^2 + (1 - 2y)^2 \implies 9x^2 + 9y^2 + 18y + 9 = 4x^2 + 4y^2 - 4y + 1$$
   $$5x^2 + 5y^2 + 22y + 8 = 0 \implies x^2 + y^2 + \frac{22}{5}y + \frac{8}{5} = 0$$
   The centre is $C\left(0, -\frac{11}{5}\right)$. Area of triangle with vertices $(0, 0)$, $(\alpha, 0)$, and $\left(0, -\frac{11}{5}\right)$ is $\frac{1}{2}|\alpha|\left(\frac{11}{5}\right) = 11 \implies |\alpha| = 10 \implies \alpha^2 = 100$.

7. **c:** Observe that $\frac{\bar{z} - 1}{2\bar{z} - i} = \overline{\left(\frac{z - 1}{2z + i}\right)}$, and $\operatorname{Re}(\bar{w}) = \operatorname{Re}(w)$. Thus $2\operatorname{Re}\left(\frac{z - 1}{2z + i}\right) = 2 \implies \operatorname{Re}\left(\frac{z - 1}{2z + i}\right) = 1$. Put $z = x + iy$:
   $$\frac{2x(x - 1) + y(2y + 1)}{4x^2 + (2y + 1)^2} = 1 \implies 2x^2 - 2x + 2y^2 + y = 4x^2 + 4y^2 + 4y + 1$$
   $$2x^2 + 2y^2 + 2x + 3y + 1 = 0 \implies x^2 + y^2 + x + \frac{3}{2}y + \frac{1}{2} = 0$$
   Centre $(a, b) = \left(-\frac{1}{2}, -\frac{3}{4}\right)$, and $r^2 = a^2 + b^2 - \frac{1}{2} = \frac{1}{4} + \frac{9}{16} - \frac{8}{16} = \frac{5}{16}$. Hence:
   $$\frac{15ab}{r^2} = \frac{15\left(-\frac{1}{2}\right)\left(-\frac{3}{4}\right)}{5/16} = 15 \cdot \frac{3}{8} \cdot \frac{16}{5} = 18$$

8. **a:** Set $z = x + iy$. From $|z - i| = |z + i|$, we get $x^2 + (y - 1)^2 = x^2 + (y + 1)^2 \implies y = 0$. From $|z - i| = |z - 1|$ with $y = 0$, we get $x^2 + 1 = (x - 1)^2 \implies 2x = 0 \implies x = 0$. Thus $z = 0$ is the unique point (the circumcentre of the triangle formed by $i, -i, 1$), so $n(S) = 1$.

9. **b:** Compute $|z + 1| = \left|\frac{3}{2} - 2i\right| = \sqrt{\frac{9}{4} + 4} = \sqrt{\frac{25}{4}} = \frac{5}{2}$. Expand the right-hand side:
   $$\alpha\left(\frac{1}{2} - 2i\right) + \beta(1 + i) = \left(\frac{\alpha}{2} + \beta\right) + (\beta - 2\alpha)i$$
   Equate imaginary parts: $\beta - 2\alpha = 0 \implies \beta = 2\alpha$. Equate real parts: $\frac{\alpha}{2} + 2\alpha = \frac{5}{2} \implies \frac{5\alpha}{2} = \frac{5}{2} \implies \alpha = 1$, hence $\beta = 2$. Therefore $\alpha + \beta = 3$.

10. **b:** Substitute $z = \alpha + i\beta$: $\sqrt{(\alpha + 2)^2 + \beta^2} = (\alpha + 4) + i(\beta + 4)$. Equate imaginary parts: $\beta + 4 = 0 \implies \beta = -4$. Equate real parts: $\sqrt{(\alpha + 2)^2 + 16} = \alpha + 4$ (needs $\alpha \ge -4$). Square both sides: $\alpha^2 + 4\alpha + 20 = \alpha^2 + 8\alpha + 16 \implies 4\alpha = 4 \implies \alpha = 1$ (valid). The two new roots are $\alpha + \beta = -3$ and $\alpha\beta = -4$, so the quadratic is $(x + 3)(x + 4) = x^2 + 7x + 12 = 0$.

11. **b:** Put $z = x + iy$ into $\bar{z} = i(z^2 + \operatorname{Re}(\bar{z}))$: $x - iy = i(x^2 - y^2 + x + 2ixy) = -2xy + i(x^2 - y^2 + x)$. Equating parts gives $x(2y + 1) = 0$ and $-y = x^2 - y^2 + x$.
    - Case 1 ($x = 0$): $-y = -y^2 \implies y(y - 1) = 0 \implies z = 0$ or $z = i$. Their $|z|^2$ values are $0$ and $1$.
    - Case 2 ($y = -\frac{1}{2}$): $\frac{1}{2} = x^2 - \frac{1}{4} + x \implies 4x^2 + 4x - 3 = 0 \implies (2x - 1)(2x + 3) = 0 \implies x = \frac{1}{2}$ or $x = -\frac{3}{2}$. Their $|z|^2$ values are $\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$ and $\frac{9}{4} + \frac{1}{4} = \frac{5}{2}$.
    - Total sum $= 0 + 1 + \frac{1}{2} + \frac{5}{2} = 4$.

12. **b:** Since the logarithm base $\frac{1}{\sqrt{2}}$ lies in $(0, 1)$, removing the log **reverses** the inequality:
    $$\frac{|z| + 11}{(|z| - 1)^2} \ge \left(\frac{1}{\sqrt{2}}\right)^2 = \frac{1}{2}$$
    Since $(|z| - 1)^2 > 0$ (given $|z| \neq 1$), multiply through: $2|z| + 22 \ge |z|^2 - 2|z| + 1 \implies |z|^2 - 4|z| - 21 \le 0 \implies (|z| - 7)(|z| + 3) \le 0$. Since $|z| \ge 0$, we get $0 \le |z| \le 7$ ($|z| \neq 1$). The largest value of $|z|$ is $7$.

13. **d:** Substitute $t = x^2$ to get $t^2 - at + 9 = 0$. For all four roots of $x^4 - ax^2 + 9 = 0$ to be real and distinct, both roots $t_1, t_2$ must be **real, distinct, and strictly positive**. Check the conditions:
    - $D = a^2 - 36 > 0 \implies a > 6$ (since $a > 0$).
    - Sum $= a > 0$ (satisfied for $a > 6$) and product $= 9 > 0$.
    The smallest positive integer greater than $6$ is $a = 7$.

14. **a:** If $x^2 + 2$ divides the monic cubic $x^3 + ax^2 + bx + c$, then $x^3 + ax^2 + bx + c = (x^2 + 2)(x + k) = x^3 + kx^2 + 2x + 2k$ for some $k$. Matching coefficients gives $a = k$, $b = 2$, and $c = 2a$. With $a, b, c \in \{1, 2, \dots, 20\}$, $b = 2$ is valid and $1 \le 2a \le 20 \implies a \in \{1, 2, \dots, 10\}$. Thus there are $10$ polynomials.

15. **c:** By Vieta's relations, $\alpha + \beta = \frac{20}{12} = \frac{5}{3}$ and $\alpha\beta = \frac{3\lambda}{12} = \frac{\lambda}{4}$. Thus $|\beta - \alpha|^2 = (\alpha + \beta)^2 - 4\alpha\beta = \frac{25}{9} - \lambda$. Squaring $\frac{1}{2} \le |\beta - \alpha| \le \frac{3}{2}$ gives:
    $$\frac{1}{4} \le \frac{25}{9} - \lambda \le \frac{9}{4} \implies \frac{25}{9} - \frac{9}{4} \le \lambda \le \frac{25}{9} - \frac{1}{4} \implies \frac{19}{36} \le \lambda \le \frac{91}{36}$$
    Since $\frac{19}{36} \approx 0.53$ and $\frac{91}{36} \approx 2.53$, the integer values of $\lambda$ are $1$ and $2$, whose sum is $3$.

16. **c:** Split at the breakpoints $x = 2$ and $x = 3$:
    - Case 1 ($x < 2$): $x(2 - x) + 3(3 - x) + 1 = 0 \implies x^2 + x - 10 = 0 \implies x = \frac{-1 \pm \sqrt{41}}{2}$. Since $\sqrt{41} \approx 6.40$, the roots are $\approx 2.70$ (rejected) and $\approx -3.70$ (accepted).
    - Case 2 ($2 \le x < 3$): $x(x - 2) + 3(3 - x) + 1 = 0 \implies x^2 - 5x + 10 = 0$. Here $D = 25 - 40 = -15 < 0$ (no real roots).
    - Case 3 ($x \ge 3$): $x(x - 2) + 3(x - 3) + 1 = 0 \implies x^2 + x - 8 = 0 \implies x = \frac{-1 \pm \sqrt{33}}{2}$. Since $\sqrt{33} \approx 5.74$, the roots are $\approx 2.37$ and $\approx -3.37$ (both $< 3$, rejected).
    Total real roots $= 1$.

17. **a:** Expand $(x - 4)(x - 5) = x^2 - 9x + 20$ and substitute $t = x^2 - 9x + 11$, so $x^2 - 9x + 20 = t + 9$:
    $$t^2 - (t + 9) = 3 \implies t^2 - t - 12 = 0 \implies (t - 4)(t + 3) = 0 \implies t = 4 \text{ or } t = -3$$
    - For $t = 4$: $x^2 - 9x + 7 = 0$ has $D = 81 - 28 = 53$ (not a perfect square $\implies$ irrational roots).
    - For $t = -3$: $x^2 - 9x + 14 = 0 \implies (x - 7)(x - 2) = 0 \implies x = 2, 7$ (rational roots).
    Product of rational roots $= 2 \times 7 = 14$.

18. **c:** Notice $(\sqrt{3} + \sqrt{2})(\sqrt{3} - \sqrt{2}) = 3 - 2 = 1$, so they are reciprocals. Put $t = (\sqrt{3} + \sqrt{2})^x > 0$:
    $$t + \frac{1}{t} = 10 \implies t^2 - 10t + 1 = 0 \implies t = \frac{10 \pm \sqrt{96}}{2} = 5 \pm 2\sqrt{6} = (\sqrt{3} \pm \sqrt{2})^2$$
    Since $(\sqrt{3} - \sqrt{2})^2 = (\sqrt{3} + \sqrt{2})^{-2}$, we obtain $x = 2$ or $x = -2$. Thus $n(S) = 2$.

19. **d:** Let $t = e^{\sin x} > 0$. The equation becomes $t - \frac{2}{t} = 2 \implies t^2 - 2t - 2 = 0 \implies t = 1 \pm \sqrt{3}$. Reject $1 - \sqrt{3} < 0$. The positive root is $t = 1 + \sqrt{3} \approx 2.732$. However, since $\sin x \le 1$, we must have $t = e^{\sin x} \le e \approx 2.718$. Because $1 + \sqrt{3} > e$, no real value of $x$ satisfies this equation! Total solutions $= 0$.

20. **b:** Factor $x^2 - 8x + 15 = (x - 3)(x - 5)$.
    - Case 1 ($x \le 3$ or $x \ge 5$): $(x^2 - 8x + 15) - 2x + 7 = 0 \implies x^2 - 10x + 22 = 0 \implies x = 5 \pm \sqrt{3}$. Since $\sqrt{3} \approx 1.73$, $5 + \sqrt{3} \approx 6.73 \ge 5$ (accepted), while $5 - \sqrt{3} \approx 3.27 \in (3, 5)$ (rejected).
    - Case 2 ($3 < x < 5$): $-(x^2 - 8x + 15) - 2x + 7 = 0 \implies x^2 - 6x + 8 = 0 \implies x = 2, 4$. Only $x = 4$ lies in $(3, 5)$ (accepted).
    Sum of accepted roots $= (5 + \sqrt{3}) + 4 = 9 + \sqrt{3}$.

21. **b:** Factor out $i^{4n} = 1$: $i^{4n}(i^3 + i - 2) = 1 \cdot (-i + i - 2) = -2$.

22. **a:** Simplify: $\frac{1 + i}{1 - i} = i = 0 + 1i$. Thus $x = 0, y = 1$, and $x^2 + y^2 = 0^2 + 1^2 = 1$.

23. **c:** Expand: $(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i$. Flip the sign of the imaginary part to get the conjugate: $5 - i$.

24. **d:** Multiply by $1 + 2i\sin\theta$: numerator is $(3 + 2i\sin\theta)(1 + 2i\sin\theta) = (3 - 4\sin^2\theta) + 8i\sin\theta$. Setting real part $= 0$ gives $\sin^2\theta = \frac{3}{4} \implies \sin\theta = \frac{\sqrt{3}}{2}$ on $(0, \pi)$ (imaginary part $8\sin\theta \neq 0$). Solutions are $\theta = \frac{\pi}{3}$ and $\frac{2\pi}{3}$, whose sum is $\pi$.

25. **b:** Modulus $r = \sqrt{(-\sqrt{3})^2 + (-1)^2} = 2$. Acute angle $\alpha = \tan^{-1}\left(\frac{1}{\sqrt{3}}\right) = \frac{\pi}{6}$. Because $(-\sqrt{3}, -1)$ is in Quadrant III, principal argument is $-(\pi - \alpha) = -\frac{5\pi}{6}$.

26. **a:** Circle centre $C(2, 1)$, radius $r = 3$, and target point $P(-2, -2)$. Distance $PC = \sqrt{(2 - (-2))^2 + (1 - (-2))^2} = \sqrt{16 + 9} = 5 > 3$. Minimum distance $= PC - r = 5 - 3 = 2$.

27. **c:** Square both sides with $z = x + iy$: $(x - 1)^2 + y^2 = (x + 3)^2 + y^2 \implies -2x + 1 = 6x + 9 \implies x = -1$, i.e., $\operatorname{Re}(z) = -1$.

28. **d:** Add arguments: $\frac{\pi}{3} + \frac{5\pi}{6} = \frac{7\pi}{6}$. Since $\frac{7\pi}{6} > \pi$, subtract $2\pi$ to bring it into $(-\pi, \pi]$: $\frac{7\pi}{6} - 2\pi = -\frac{5\pi}{6}$.

29. **b:** The equation $|z - 4| + |z + 4| = 10$ defines an ellipse with foci at $(\pm 4, 0)$ and major axis $2a = 10$ (semi-major axis $a = 5$, semi-minor axis $b = \sqrt{5^2 - 4^2} = 3$). The farthest points from the origin are the major-axis vertices $(\pm 5, 0)$, so $\max|z| = 5$.

30. **a:** Use $(1 + i)^2 = 2i$ and $(1 - i)^2 = -2i$: $(1 + i)^6 - (1 - i)^6 = (2i)^3 - (-2i)^3 = -8i - 8i = -16i$.

31. **c:** $D = (-4)^2 - 4(1)(13) = 16 - 52 = -36$, so $\sqrt{D} = 6i$. Hence $z = \frac{4 \pm 6i}{2} = 2 \pm 3i$.

32. **b:** Equal real roots $\iff D = 0$: $(-2k)^2 - 4(1)(k^2 - k - 3) = 0 \implies 4k^2 - 4k^2 + 4k + 12 = 0 \implies k = -3$.

33. **a:** Rational coefficients force the conjugate $2 + \sqrt{3}$ to be the other root. Sum $= 4 = -a \implies a = -4$; Product $= (2 - \sqrt{3})(2 + \sqrt{3}) = 1 = b \implies b = 1$. Thus $a + b = -4 + 1 = -3$.

34. **d:** Let $t = |x| \ge 0$: $t^2 - 6t + 8 = (t - 2)(t - 4) = 0 \implies t = 2, 4$. This gives four roots: $x = 2, -2, 4, -4$. Their sum is $0$.

35. **c:** Here $S = 3$ and $P = -2$. Thus $\frac{1}{\alpha^2} + \frac{1}{\beta^2} = \frac{\alpha^2 + \beta^2}{(\alpha\beta)^2} = \frac{S^2 - 2P}{P^2} = \frac{9 - 2(-2)}{(-2)^2} = \frac{13}{4}$.

36. **b:** Replace $x$ by $\frac{x}{2}$: $2\left(\frac{x}{2}\right)^2 - 6\left(\frac{x}{2}\right) + 3 = 0 \implies \frac{x^2}{2} - 3x + 3 = 0$. Multiply by $2$: $x^2 - 6x + 6 = 0$.

37. **a:** Here $S = -3$ and $P = 1$. Compute $\alpha^2 + \beta^2 = (-3)^2 - 2(1) = 7$, then $\alpha^4 + \beta^4 = 7^2 - 2(1)^2 = 49 - 2 = 47$.

38. **d:** Since leading coefficient $1 > 0$, we need $D < 0$: $k^2 - 4(k + 3) < 0 \implies k^2 - 4k - 12 < 0 \implies (k - 6)(k + 2) < 0 \implies k \in (-2, 6)$. The integers in $(-2, 6)$ are $-1, 0, 1, 2, 3, 4, 5$, giving $7$ values.

39. **c:** Subtract the second equation from the first at the common root $x$: $(6 - a)x + (6 - a) = 0$. Since $a \neq 6$, divide by $(6 - a)$ to get $x = -1$. Plug $x = -1$ into $x^2 - ax + 6 = 0$: $1 + a + 6 = 0 \implies a = -7$. (Check: $x^2 + 7x + 6 = 0$ and $x^2 - 6x - 7 = 0$ share $x = -1$.)

40. **b:** Cross-multiply: $yx^2 - x + y = 0$. For $y = 0$, we get $x = 0 \in \mathbb{R}$ (so $0$ is in the range). For $y \neq 0$, real $x$ exists $\iff D = (-1)^2 - 4y^2 \ge 0 \implies y^2 \le \frac{1}{4} \implies -\frac{1}{2} \le y \le \frac{1}{2}$. Combining $y = 0$ gives the range $\left[-\frac{1}{2}, \frac{1}{2}\right]$.
