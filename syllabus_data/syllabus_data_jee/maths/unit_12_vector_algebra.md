# Unit 12: Vector Algebra (Sequence 12 of 14 — Official Unit 12)

*(Prerequisite note: This unit is Sequence 12 of 14 in the JEE (Main) 2027 Mathematics prerequisite sequence. It builds directly on basic Class 10 geometry, coordinate pairs, Pythagoras' theorem, and basic trigonometry — and directly powers Unit 11: Three Dimensional Geometry. Zero prior Class 11/12 vector background is assumed; every idea is introduced from everyday arrows, motion, and forces.)*

## Complete List of JEE Main Topics in Unit 12

- Vectors and scalars
- The addition of vectors
- Components of a vector in two dimensions and three-dimensional spaces
- Scalar product (dot product)
- Vector product (cross product)

*(Note: For a smooth transition with zero prior Class 11/12 background, these official syllabus items are organized into 5 clear, progressive topics: Topic 12.1 through Topic 12.5. Out-of-syllabus scalar triple product and vector triple product formulas are intentionally avoided; every result here rests strictly on vector addition, components, dot product, and cross product.)*

---

## Topic 12.1: Vectors & Scalars, Types of Vectors, Triangle/Parallelogram Laws of Addition & Section Formula

### Full Detailed Explanation

#### Everyday Intuition
Suppose a friend texts you: "Walk $5\text{ km}$ from your house." Where do you go? North? East? Toward the station? The number "$5\text{ km}$" tells you **how much** (magnitude), but it leaves out **which way** (direction). Now suppose your friend says: "Walk $5\text{ km}$ due East." Suddenly the instruction is complete!

Mathematics separates quantities into these two everyday families:
- **Scalars** have **only size (magnitude)** — a single real number with a unit. Examples: temperature ($30^\circ\text{C}$), mass ($4\text{ kg}$), distance ($5\text{ km}$), time ($10\text{ s}$), speed ($60\text{ km/h}$), area.
- **Vectors** have **both size (magnitude) AND direction**. Examples: displacement ("$5\text{ km}$ East"), velocity ("$60\text{ km/h}$ North"), force ("push $20\text{ N}$ downward").

Picture a vector as a **straight arrow** drawn on paper or floating in room space:
- The **length** of the arrow shows its **magnitude** (size, always $\ge 0$).
- The **arrowhead** shows its **direction**.
- The start point is called the **initial point (tail)**, and the arrow tip is called the **terminal point (head)**.

If you slide an arrow across the page **without stretching it and without rotating it**, it represents the **exact same vector**! Think of pushing a wooden box with a force of $10\text{ N}$ East: the instruction "$10\text{ N}$ East" is the same arrow whether you draw it on the left or right side of the box. Such freely movable arrows are called **free vectors**.

Now imagine walking from your home $A$ to a shop $B$ (arrow $\vec{AB}$), and then from the shop $B$ to your school $C$ (arrow $\vec{BC}$). What is your **single straight-line shortcut** from home $A$ to school $C$? It is the arrow $\vec{AC}$! That single shortcut is literally **vector addition**:
$$\vec{AB} + \vec{BC} = \vec{AC}$$

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Triangle Law, Parallelogram Law of Vector Addition, and Section Formula" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u12t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u12t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ar-u12t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ao-u12t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="233" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Triangle Law, Parallelogram Law &amp; Section Formula</text>

  <!-- Panel 1: Triangle Law -->
  <rect x="18" y="42" width="192" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="114" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Triangle Law (Head-to-Tail)</text>
  <line x1="38" y1="168" x2="132" y2="168" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u12t1)"/>
  <line x1="136" y1="168" x2="180" y2="96" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ag-u12t1)"/>
  <line x1="38" y1="168" x2="178" y2="95" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-u12t1)"/>
  <circle cx="38" cy="168" r="3" fill="currentColor"/>
  <circle cx="136" cy="168" r="3" fill="currentColor"/>
  <circle cx="182" cy="92" r="3" fill="currentColor"/>
  <text x="32" y="183" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">A</text>
  <text x="135" y="184" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">B</text>
  <text x="186" y="88" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">C</text>
  <text x="86" y="184" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">a</text>
  <text x="172" y="138" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">b</text>
  <text x="98" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">a + b</text>
  <text x="114" y="198" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">AB + BC = AC</text>

  <!-- Panel 2: Parallelogram Law -->
  <rect x="224" y="42" width="192" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="320" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Parallelogram Law (Tail-to-Tail)</text>
  <line x1="244" y1="168" x2="338" y2="168" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u12t1)"/>
  <line x1="244" y1="168" x2="288" y2="96" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ag-u12t1)"/>
  <line x1="342" y1="168" x2="388" y2="92" stroke="#0F9D58" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="290" y1="92" x2="388" y2="92" stroke="#2563EB" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="244" y1="168" x2="384" y2="95" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-u12t1)"/>
  <circle cx="244" cy="168" r="3" fill="currentColor"/>
  <text x="236" y="182" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">O</text>
  <text x="292" y="184" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">a</text>
  <text x="253" y="128" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">b</text>
  <text x="330" y="114" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">a + b</text>
  <line x1="340" y1="166" x2="293" y2="96" stroke="#B8860B" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#ao-u12t1)"/>
  <text x="320" y="198" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Gold diagonal: b − a</text>

  <!-- Panel 3: Section Formula -->
  <rect x="430" y="42" width="192" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="526" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Internal Section Formula</text>
  <line x1="454" y1="176" x2="480" y2="98" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u12t1)"/>
  <line x1="454" y1="176" x2="594" y2="128" stroke="#0F9D58" stroke-width="2" marker-end="url(#ag-u12t1)"/>
  <line x1="454" y1="176" x2="546" y2="116" stroke="#DC2626" stroke-width="2.2" marker-end="url(#ar-u12t1)"/>
  <line x1="482" y1="94" x2="598" y2="126" stroke="#B8860B" stroke-width="2"/>
  <circle cx="454" cy="176" r="3" fill="currentColor"/>
  <circle cx="482" cy="94" r="3.2" fill="#2563EB"/>
  <circle cx="598" cy="126" r="3.2" fill="#0F9D58"/>
  <circle cx="550" cy="113" r="3.8" fill="#DC2626"/>
  <text x="444" y="188" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">O</text>
  <text x="476" y="86" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">A(a)</text>
  <text x="588" y="144" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">B(b)</text>
  <text x="546" y="102" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">P(r)</text>
  <text x="514" y="96" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">m</text>
  <text x="576" y="114" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">n</text>
  <text x="526" y="198" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">r = (mb + na) / (m + n)</text>

  <text x="320" y="226" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">Notice: opposite weights! m multiplies B(b) and n multiplies A(a) — closer end gets the bigger weight.</text>
</svg>

1. **Notation and Position Vector:**
   - A vector is written with an arrow overhead, such as $\vec{a}$, $\vec{b}$, or $\vec{AB}$ (from tail $A$ to head $B$). Its length (magnitude) is written $|\vec{a}|$ or simply $a$ (always a non-negative real number: $|\vec{a}| \ge 0$).
   - Pick any fixed reference point $O$ called the **origin**. For any point $P$ in space, the arrow $\vec{OP}$ from $O$ to $P$ is called the **position vector** of $P$, often denoted $\vec{p}$ or $\vec{r}$.
   - **Displacement rule (Head minus Tail):** If point $A$ has position vector $\vec{a}$ and point $B$ has position vector $\vec{b}$, then walking $O \to A \to B$ gives $\vec{OA} + \vec{AB} = \vec{OB}$, so:
     $$\vec{AB} = \vec{OB} - \vec{OA} = \vec{b} - \vec{a}$$
     Remember this as **Head $-$ Tail**!

2. **Essential Types of Vectors:**
   - **Zero (Null) Vector ($\vec{0}$):** Magnitude $0$, initial and terminal points coincide ($|\vec{0}| = 0$, e.g., $\vec{AA} = \vec{0}$). Its direction is **undefined** (arbitrary).
   - **Unit Vector ($\hat{a}$):** Magnitude equal to $1$ ($|\hat{a}| = 1$). Read "$\hat{a}$" as "$a$-cap" or "$a$-hat". For any non-zero vector $\vec{a}$, dividing it by its own length shrinks or stretches it to length $1$ without changing direction: $\hat{a} = \frac{\vec{a}}{|\vec{a}|}$.
   - **Equal Vectors ($\vec{a} = \vec{b}$):** Same magnitude AND same direction (parallel in the same sense), regardless of where their tails sit.
   - **Negative (Opposite) Vector ($-\vec{a}$):** Same magnitude as $\vec{a}$, exact opposite direction ($180^\circ$ flipped). Thus $\vec{BA} = -\vec{AB}$ and $\vec{a} + (-\vec{a}) = \vec{0}$.
   - **Coinitial Vectors:** Vectors sharing the **same starting point (tail)**, such as $\vec{OA}, \vec{OB}, \vec{OC}$.
   - **Collinear (Parallel) Vectors:** Two or more vectors lying along the same straight line or parallel lines — they may point in the **same** OR *opposite* direction, and may have *different* lengths. Algebraically, non-zero vectors $\vec{a}$ and $\vec{b}$ are collinear if and only if $\vec{b} = \lambda\vec{a}$ for some non-zero real scalar $\lambda$.
   - **Coplanar Vectors:** Vectors that can be slid (keeping directions intact) to lie in the **same flat plane**. Note that **any two** vectors are always coplanar!

3. **Scalar Multiplication ($\lambda\vec{a}$):**
   - Multiplying vector $\vec{a}$ by a real number $\lambda$ multiplies its length by $|\lambda|$: $|\lambda\vec{a}| = |\lambda|\,|\vec{a}|$.
   - If $\lambda > 0$, direction stays the **same**.
   - If $\lambda < 0$, direction **reverses** by $180^\circ$.
   - If $\lambda = 0$, you get the zero vector $\vec{0}$.

4. **Triangle Law, Parallelogram Law & Polygon Law of Addition:**
   - **Triangle Law (Head-to-Tail):** Place the tail of $\vec{b}$ at the head of $\vec{a}$. The arrow from the free tail of $\vec{a}$ to the free head of $\vec{b}$ is $\vec{a} + \vec{b}$. Thus $\vec{AB} + \vec{BC} = \vec{AC}$.
   - **Parallelogram Law (Tail-to-Tail):** Draw $\vec{a}$ and $\vec{b}$ from the **same** tail $O$ as adjacent sides of a parallelogram. The diagonal starting at $O$ is $\vec{a} + \vec{b}$, and the **other** diagonal from the head of $\vec{a}$ to the head of $\vec{b}$ is $\vec{b} - \vec{a}$.
   - **Vector Subtraction:** Define $\vec{a} - \vec{b} = \vec{a} + (-\vec{b})$ — simply flip $\vec{b}$ backwards and add it to $\vec{a}$.
   - **Polygon Law (Chain Rule):** Adding arrows head-to-tail around a closed loop brings you right back to the start: $\vec{AB} + \vec{BC} + \vec{CD} + \dots + \vec{ZA} = \vec{0}$. In particular, for any triangle $ABC$, $\vec{AB} + \vec{BC} + \vec{CA} = \vec{0}$.
   - **Properties of Addition:** Commutative ($\vec{a} + \vec{b} = \vec{b} + \vec{a}$), associative ($(\vec{a} + \vec{b}) + \vec{c} = \vec{a} + (\vec{b} + \vec{c})$), additive identity ($\vec{a} + \vec{0} = \vec{a}$), and distributive over scalars ($\lambda(\vec{a} + \vec{b}) = \lambda\vec{a} + \lambda\vec{b}$ and $(\lambda + \mu)\vec{a} = \lambda\vec{a} + \mu\vec{a}$).

5. **Magnitude Bounds (Triangle Inequality):**
   - Just like the shortest path between two points is a straight line, taking a detour $\vec{a}$ then $\vec{b}$ is at least as long as going straight along $\vec{a} + \vec{b}$:
     $$\bigl||\vec{a}| - |\vec{b}|\bigr| \le |\vec{a} + \vec{b}| \le |\vec{a}| + |\vec{b}|$$
   - Equality on the right ($|\vec{a}+\vec{b}| = |\vec{a}|+|\vec{b}|$) happens when $\vec{a}$ and $\vec{b}$ point in the **same direction** (angle $0^\circ$).
   - Equality on the left happens when they point in **opposite directions** (angle $180^\circ$).

6. **Section Formula & Centroid (Direct Vector Proof):**
   - Let $A$ and $B$ have position vectors $\vec{a}$ and $\vec{b}$. Suppose $P$ (position vector $\vec{r}$) divides segment $AB$ **internally** in the ratio $m : n$ (so $\frac{AP}{PB} = \frac{m}{n}$, $m, n > 0$).
   - Because $\vec{AP}$ and $\vec{PB}$ point in the same direction with ratio $m : n$, we have $n\,\vec{AP} = m\,\vec{PB}$.
   - Substitute Head $-$ Tail: $n(\vec{r} - \vec{a}) = m(\vec{b} - \vec{r})$.
   - Expand and collect $\vec{r}$: $(m + n)\vec{r} = m\vec{b} + n\vec{a}$, giving:
     $$\vec{r} = \frac{m\vec{b} + n\vec{a}}{m + n}$$
   - **External division** in ratio $m : n$ ($m \neq n$, $P$ lies outside segment $AB$): replace $n$ by $-n$ to get $\vec{r} = \frac{m\vec{b} - n\vec{a}}{m - n}$.
   - **Midpoint** ($m = n = 1$): $\vec{r} = \frac{\vec{a} + \vec{b}}{2}$.
   - **Centroid $G$ of $\triangle ABC$:** The median from $A$ meets midpoint $M\left(\frac{\vec{b}+\vec{c}}{2}\right)$ of $BC$, and $G$ divides $AM$ in ratio $2 : 1$. Applying internal section formula gives $\vec{g} = \frac{2\left(\frac{\vec{b}+\vec{c}}{2}\right) + 1(\vec{a})}{2 + 1} = \frac{\vec{a} + \vec{b} + \vec{c}}{3}$!

7. **Collinearity of Three Points & Linear Independence:**
   - Three distinct points $A(\vec{a}), B(\vec{b}), C(\vec{c})$ are **collinear** if and only if $\vec{AB} = \lambda\vec{AC}$ for some real $\lambda \neq 0$. Equivalently, there exist scalars $x, y, z$ (not all zero) such that $x\vec{a} + y\vec{b} + z\vec{c} = \vec{0}$ and $x + y + z = 0$.
   - **Fundamental Lemma:** If $\vec{a}$ and $\vec{b}$ are two **non-zero, non-collinear** vectors, and $x\vec{a} + y\vec{b} = \vec{0}$ (with real scalars $x, y$), then **necessarily $x = 0$ and $y = 0$**! (Why? If $x \neq 0$, then $\vec{a} = -\frac{y}{x}\vec{b}$, which forces $\vec{a}$ and $\vec{b}$ to be collinear — a contradiction!) Therefore, $x_1\vec{a} + y_1\vec{b} = x_2\vec{a} + y_2\vec{b}$ implies $x_1 = x_2$ and $y_1 = y_2$.

#### Formulas, Symbols & Conditions
- **Position-vector difference (Head $-$ Tail):**
$$\vec{AB} = \vec{b} - \vec{a}$$
- **Unit vector in the direction of $\vec{a}$ ($\vec{a} \neq \vec{0}$):**
$$\hat{a} = \frac{\vec{a}}{|\vec{a}|}$$
- **Collinearity test (non-zero $\vec{a}, \vec{b}$):** $\vec{a} \parallel \vec{b} \iff \vec{b} = \lambda\vec{a}$ for some $\lambda \in \mathbb{R} \setminus \{0\}$.
- **Triangle inequality (valid for all vectors $\vec{a}, \vec{b}$):**
$$\bigl||\vec{a}| - |\vec{b}|\bigr| \le |\vec{a} \pm \vec{b}| \le |\vec{a}| + |\vec{b}|$$
- **Internal section formula ($AP : PB = m : n$, $m, n > 0$):**
$$\vec{r} = \frac{m\vec{b} + n\vec{a}}{m + n}$$
- **External section formula ($AP : PB = m : n$, $m \neq n$):**
$$\vec{r} = \frac{m\vec{b} - n\vec{a}}{m - n}$$
- **Midpoint of $AB$:** $\vec{m} = \frac{\vec{a} + \vec{b}}{2}$.
- **Centroid of $\triangle ABC$:** $\vec{g} = \frac{\vec{a} + \vec{b} + \vec{c}}{3}$.
- **Sum of squared distances from centroid to vertices** (with side lengths $a, b, c$):
$$GA^2 + GB^2 + GC^2 = \frac{1}{3}(a^2 + b^2 + c^2)$$
- **Euler line relation in any triangle** (Orthocenter $H$, Centroid $G$, Circumcenter $O$):
$$\vec{OH} = 3\vec{OG} - 2\vec{OO}_{\text{c}} \quad \text{i.e.,} \quad G \text{ divides } H O_{\text{c}} \text{ internally in ratio } 2 : 1$$

#### Common Mistakes & Traps
- **Trap 1 (Reversing Head and Tail):** Writing $\vec{AB} = \vec{a} - \vec{b}$ instead of $\vec{b} - \vec{a}$ flips every single sign in the solution! Always say aloud: "Head minus Tail."
- **Trap 2 (Weight Swap in Section Formula):** Writing $\frac{m\vec{a} + n\vec{b}}{m + n}$ instead of $\frac{m\vec{b} + n\vec{a}}{m + n}$. Sanity check: if $m = 9, n = 1$, $P$ is very close to $B$, so $\vec{b}$ MUST carry the larger weight $9$!
- **Trap 3 (Assuming $|\vec{a} + \vec{b}| = |\vec{a}| + |\vec{b}|$):** Vector lengths do **NOT** simply add unless the arrows point in the exact same direction! For example, walking $3\text{ m}$ East then $4\text{ m}$ North leaves you $5\text{ m}$ away, not $7\text{ m}$.
- **Trap 4 (Triangle Closure Direction):** In $\triangle ABC$, $\vec{AB} + \vec{BC} + \vec{CA} = \vec{0}$ (cyclic order), whereas $\vec{AB} + \vec{BC} = \vec{AC}$ (NOT $\vec{CA}$!). Check that the middle letter matches ($B$ meets $B$) and the result goes from first letter to last letter ($A \to C$).
- **Trap 5 (Forgetting Negative Ratio for "Parallel/Collinear"):** "$\vec{b}$ is collinear with $\vec{a}$" allows $\lambda < 0$ (opposite direction), not just $\lambda > 0$! That means a unit vector *parallel* to $\vec{a}$ has **two** answers: $\pm\frac{\vec{a}}{|\vec{a}|}$.

#### JEE Main Speed Shortcuts
- **Origin-shifting trick:** In geometry problems involving only vectors along sides of a triangle or parallelogram (with no fixed origin given), freely **set vertex $A$ as the origin $\vec{0}$**! Half the position vectors vanish immediately.
- **Matching coefficients of non-collinear vectors:** Whenever you see two collinearity conditions like "$\vec{a} + p\vec{b}$ is collinear with $\vec{c}$" and "$\vec{b} + q\vec{c}$ is collinear with $\vec{a}$", introduce $\lambda$ and $\mu$, eliminate one vector, and equate coefficients of the remaining two non-collinear vectors — you get the scalars in 15 seconds!
- **Centroid distance sum shortcut:** Never compute coordinates of $G$ if you only need $AG^2 + BG^2 + CG^2$ — just compute $\frac{1}{3}(AB^2 + BC^2 + CA^2)$ directly from the side lengths!

---

### Solved Examples (Topic 12.1)

#### Example 1 (Basic Foundation)
**Question:** In a triangle $ABC$, points $D, E, F$ are the midpoints of sides $BC, CA, AB$ respectively. Simplify the vector sum $\vec{AD} + \vec{BE} + \vec{CF}$.
**Solution:**
- Step 1: Assign position vectors $\vec{a}, \vec{b}, \vec{c}$ to vertices $A, B, C$ relative to an arbitrary origin $O$.
- Step 2: By the midpoint formula, the position vectors of $D, E, F$ are:
  $$\vec{d} = \frac{\vec{b}+\vec{c}}{2}, \qquad \vec{e} = \frac{\vec{c}+\vec{a}}{2}, \qquad \vec{f} = \frac{\vec{a}+\vec{b}}{2}$$
- Step 3: Using Head $-$ Tail ($\vec{AD} = \vec{d} - \vec{a}$, etc.), add all three vectors:
  $$\vec{AD} + \vec{BE} + \vec{CF} = \left(\frac{\vec{b}+\vec{c}}{2} - \vec{a}\right) + \left(\frac{\vec{c}+\vec{a}}{2} - \vec{b}\right) + \left(\frac{\vec{a}+\vec{b}}{2} - \vec{c}\right)$$
- Step 4: Collect coefficients of $\vec{a}$: $\frac{1}{2} + \frac{1}{2} - 1 = 0$. Similarly, coefficients of $\vec{b}$ and $\vec{c}$ are both $0$.
- Final Answer: $\vec{0}$.

#### Example 2 (Basic Foundation)
**Question:** Points $A$ and $B$ have position vectors $2\vec{p} - \vec{q}$ and $3\vec{p} + 5\vec{q}$ respectively. Find the position vector of the point $R$ dividing $AB$ (i) internally in the ratio $1 : 2$, and (ii) externally in the ratio $3 : 1$.
**Solution:**
- Step 1: Internal division ($m = 1, n = 2$; $m$ multiplies $\vec{b}$ and $n$ multiplies $\vec{a}$):
  $$\vec{r}_{\text{int}} = \frac{1(3\vec{p} + 5\vec{q}) + 2(2\vec{p} - \vec{q})}{1 + 2} = \frac{7\vec{p} + 3\vec{q}}{3} = \frac{7}{3}\vec{p} + \vec{q}$$
- Step 2: External division ($m = 3, n = 1$):
  $$\vec{r}_{\text{ext}} = \frac{3(3\vec{p} + 5\vec{q}) - 1(2\vec{p} - \vec{q})}{3 - 1} = \frac{7\vec{p} + 16\vec{q}}{2} = \frac{7}{2}\vec{p} + 8\vec{q}$$
- Final Answer: Internal: $\frac{7}{3}\vec{p} + \vec{q}$; External: $\frac{7}{2}\vec{p} + 8\vec{q}$.

#### Example 3 (Application)
**Question:** Show that the three points with position vectors $\vec{a} - 2\vec{b} + 3\vec{c}$, $2\vec{a} + 3\vec{b} - 4\vec{c}$, and $-7\vec{b} + 10\vec{c}$ are collinear (here $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar, or more simply check if $\vec{AB}$ is a scalar multiple of $\vec{AC}$).
**Solution:**
- Step 1: Name the points $A, B, C$ and compute $\vec{AB} = \vec{b}_B - \vec{a}_A$:
  $$\vec{AB} = (2\vec{a} + 3\vec{b} - 4\vec{c}) - (\vec{a} - 2\vec{b} + 3\vec{c}) = \vec{a} + 5\vec{b} - 7\vec{c}$$
- Step 2: Compute $\vec{AC} = \vec{c}_C - \vec{a}_A$:
  $$\vec{AC} = (-7\vec{b} + 10\vec{c}) - (\vec{a} - 2\vec{b} + 3\vec{c}) = -\vec{a} - 5\vec{b} + 7\vec{c}$$
- Step 3: Compare directly: $\vec{AC} = -1 \cdot (\vec{a} + 5\vec{b} - 7\vec{c}) = -\vec{AB}$.
- Step 4: Since $\vec{AC}$ is a scalar multiple of $\vec{AB}$ and both share point $A$, the points $A, B, C$ lie on the same straight line! (Notice $A$ is actually the midpoint of $BC$ since $\vec{AB} = -\vec{AC}$.)

#### Example 4 (Application)
**Question:** In a regular hexagon $ABCDEF$, express $\vec{AB} + \vec{AC} + \vec{AD} + \vec{AE} + \vec{AF}$ as a single scalar multiple of $\vec{AD}$.
**Solution:**
- Step 1: Use the symmetry of a regular hexagon: opposite sides are equal and parallel, so $\vec{AF} = \vec{CD}$ and $\vec{AB} = \vec{ED}$.
- Step 2: Pair up the terms:
  $$(\vec{AB} + \vec{AE}) + (\vec{AC} + \vec{AF}) + \vec{AD} = (\vec{AE} + \vec{ED}) + (\vec{AC} + \vec{CD}) + \vec{AD}$$
- Step 3: Apply the triangle law twice: $\vec{AE} + \vec{ED} = \vec{AD}$ and $\vec{AC} + \vec{CD} = \vec{AD}$.
- Step 4: Sum them up: $\vec{AD} + \vec{AD} + \vec{AD} = 3\vec{AD}$.
- Final Answer: $3\vec{AD}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $\vec{u}$ and $\vec{v}$ be two non-zero, non-collinear vectors. Find the real values of $x$ and $y$ such that $(x - 2)\vec{u} + (y + 3)\vec{v} = (2x + y)\vec{u} + (x - 4)\vec{v}$.
**Solution:**
- Step 1: Move all terms to one side so the right side is $\vec{0}$:
  $$\bigl[(x - 2) - (2x + y)\bigr]\vec{u} + \bigl[(y + 3) - (x - 4)\bigr]\vec{v} = \vec{0}$$
- Step 2: Simplify both scalar brackets:
  $$(-x - y - 2)\vec{u} + (-x + y + 7)\vec{v} = \vec{0}$$
- Step 3: Because $\vec{u}$ and $\vec{v}$ are non-zero and non-collinear, BOTH scalar coefficients must vanish simultaneously:
  $$x + y = -2 \qquad \text{and} \qquad -x + y = -7$$
- Step 4: Add the two equations: $2y = -9 \implies y = -\frac{9}{2}$.
- Step 5: Substitute back: $x = -2 - \left(-\frac{9}{2}\right) = \frac{5}{2}$.
- Final Answer: $x = \frac{5}{2}$, $y = -\frac{9}{2}$.

---

### Try These (Topic 12.1)

1. **[Conceptual]** Which of the following is a **vector** quantity?
a) Distance covered by a train
b) Mass of a cricket ball
c) Displacement of a runner from start to finish
d) Temperature of boiling water

2. **[Conceptual]** If $\vec{a}$ and $\vec{b}$ are two vectors with $|\vec{a}| = 6$ and $|\vec{b}| = 8$, what is the **maximum** possible value of $|\vec{a} - \vec{b}|$?
a) $2$
b) $10$
c) $14$
d) $48$

3. **[Conceptual]** In a triangle $ABC$, which of the following vector equations is **FALSE**?
a) $\vec{AB} + \vec{BC} + \vec{CA} = \vec{0}$
b) $\vec{AB} + \vec{BC} - \vec{AC} = \vec{0}$
c) $\vec{AB} + \vec{BC} - \vec{CA} = \vec{0}$
d) $\vec{AB} - \vec{CB} + \vec{CA} = \vec{0}$

4. **[Conceptual]** If point $P$ divides the line segment joining $A(\vec{a})$ and $B(\vec{b})$ internally in the ratio $3 : 2$, then the position vector of $P$ is:
a) $\frac{3\vec{a} + 2\vec{b}}{5}$
b) $\frac{2\vec{a} + 3\vec{b}}{5}$
c) $\frac{3\vec{b} - 2\vec{a}}{1}$
d) $\frac{\vec{a} + \vec{b}}{5}$

5. **[Conceptual]** If $\vec{a}$ and $\vec{b}$ are non-zero, non-collinear vectors and $(k - 3)\vec{a} + (2k + m)\vec{b} = \vec{0}$, then $(k, m)$ equals:
a) $(3, -6)$
b) $(-3, 6)$
c) $(3, 6)$
d) $(0, 0)$

6. **[Conceptual]** The centroid of $\triangle ABC$ has position vector $\vec{g}$. If the position vectors of $A$ and $B$ are $\vec{a}$ and $\vec{b}$, then the position vector of $C$ is:
a) $3\vec{g} + \vec{a} + \vec{b}$
b) $3\vec{g} - \vec{a} - \vec{b}$
c) $\frac{\vec{g} - \vec{a} - \vec{b}}{3}$
d) $2\vec{g} - \vec{a} - \vec{b}$

7. **[Conceptual]** If $OABC$ is a parallelogram with $\vec{OA} = \vec{a}$ and $\vec{OC} = \vec{c}$, then the diagonal vector $\vec{CA}$ is equal to:
a) $\vec{a} + \vec{c}$
b) $\vec{c} - \vec{a}$
c) $\vec{a} - \vec{c}$
d) $-\vec{a} - \vec{c}$

8. **[Conceptual]** If $\vec{a} \neq \vec{0}$ and $\lambda \in \mathbb{R}$ with $\lambda < 0$, which statement about $\lambda\vec{a}$ is true?
a) It has the same direction as $\vec{a}$ and magnitude $\lambda|\vec{a}|$
b) It has the opposite direction to $\vec{a}$ and magnitude $|\lambda|\,|\vec{a}|$
c) It is perpendicular to $\vec{a}$
d) It equals the zero vector

9. **[Conceptual]** For a regular hexagon $ABCDEF$, if $\vec{AB} = \vec{p}$ and $\vec{BC} = \vec{q}$, then $\vec{CD}$ equals:
a) $\vec{q} - \vec{p}$
b) $\vec{p} - \vec{q}$
c) $\vec{p} + \vec{q}$
d) $-\vec{p} - \vec{q}$

10. **[Conceptual]** In a quadrilateral $PQRS$, the midpoints of sides $PQ, QR, RS, SP$ are $A, B, C, D$ respectively. Which statement is always true?
a) $\vec{AB} = \vec{CD}$
b) $\vec{AB} = \vec{DC}$
c) $\vec{AB} + \vec{DC} = \vec{0}$
d) $\vec{AB} = 2\vec{DC}$

11. **[JEE Main 2023 Apr — 15 Apr Shift 1]** Let $ABCD$ be a quadrilateral. If $E$ and $F$ are the midpoints of the diagonals $AC$ and $BD$ respectively and $(\vec{AB} - \vec{BC}) + (\vec{AD} - \vec{DC}) = k\vec{FE}$, then $k$ is equal to:
a) $4$
b) $-2$
c) $2$
d) $-4$

12. **[JEE Main 2023 Apr — 08 Apr Shift 1]** If the points with position vectors $\alpha\hat{i} + 10\hat{j} + 13\hat{k}$, $6\hat{i} + 11\hat{j} + 11\hat{k}$, and $\frac{9}{2}\hat{i} + \beta\hat{j} - 8\hat{k}$ are collinear, then $(19\alpha - 6\beta)^2$ is equal to:
a) $36$
b) $25$
c) $49$
d) $16$

13. **[JEE Main 2024 Jan — 29 Jan Shift 1]** Let $\vec{a}, \vec{b}$ and $\vec{c}$ be three non-zero vectors such that $\vec{b}$ and $\vec{c}$ are non-collinear. If $\vec{a} + 5\vec{b}$ is collinear with $\vec{c}$, $\vec{b} + 6\vec{c}$ is collinear with $\vec{a}$, and $\vec{a} + \alpha\vec{b} + \beta\vec{c} = \vec{0}$, then $\alpha + \beta$ is equal to:
a) $35$
b) $30$
c) $-30$
d) $-25$

14. **[JEE Main 2025 Apr]** Let the three sides of a triangle $ABC$ be given by the vectors $2\hat{i} - \hat{j} + \hat{k}$, $\hat{i} - 3\hat{j} - 5\hat{k}$ and $3\hat{i} - 4\hat{j} - 4\hat{k}$. Let $G$ be the centroid of the triangle $ABC$. Then $6\bigl(|\vec{AG}|^2 + |\vec{BG}|^2 + |\vec{CG}|^2\bigr)$ is equal to:
a) $156$
b) $164$
c) $172$
d) $148$

15. **[JEE Main 2021 Feb — 26 Feb Shift 2]** If vectors $\vec{a}_1 = x\hat{i} - \hat{j} + \hat{k}$ and $\vec{a}_2 = \hat{i} + y\hat{j} + z\hat{k}$ are collinear, then a possible unit vector parallel to the vector $x\hat{i} + y\hat{j} + z\hat{k}$ is:
a) $\frac{1}{\sqrt{2}}(-\hat{j} + \hat{k})$
b) $\frac{1}{\sqrt{2}}(\hat{i} - \hat{j})$
c) $\frac{1}{\sqrt{3}}(\hat{i} - \hat{j} + \hat{k})$
d) $\frac{1}{\sqrt{3}}(\hat{i} + \hat{j} - \hat{k})$

### Answer Key (Topic 12.1)

1. c
2. c
3. c
4. b
5. a
6. b
7. c
8. b
9. a
10. b
11. d
12. a
13. a
14. b
15. c

### Step-by-Step Solutions (Topic 12.1)

1. **c:** Displacement specifies both how far and in which direction the runner moved, making it a vector. Distance, mass, and temperature have magnitude only (scalars).
2. **c:** By the triangle inequality, $|\vec{a} - \vec{b}| = |\vec{a} + (-\vec{b})| \le |\vec{a}| + |-\vec{b}| = 6 + 8 = 14$. This maximum occurs when $\vec{a}$ and $\vec{b}$ point in opposite directions.
3. **c:** By the triangle law, $\vec{AB} + \vec{BC} = \vec{AC} = -\vec{CA}$. So $\vec{AB} + \vec{BC} - \vec{CA} = \vec{AC} - (-\vec{AC}) = 2\vec{AC} \neq \vec{0}$ (for a non-degenerate triangle). Options (a), (b), and (d) all equal $\vec{0}$ (note $-\vec{CB} = \vec{BC}$).
4. **b:** Internal section formula for $AP : PB = m : n = 3 : 2$ gives $\frac{m\vec{b} + n\vec{a}}{m + n} = \frac{3\vec{b} + 2\vec{a}}{3 + 2} = \frac{2\vec{a} + 3\vec{b}}{5}$. Notice $P$ is closer to $B$, so $\vec{b}$ gets the bigger weight $3$.
5. **a:** Since $\vec{a}$ and $\vec{b}$ are non-zero and non-collinear, both scalar coefficients must equal $0$: $k - 3 = 0 \implies k = 3$, and $2k + m = 0 \implies 6 + m = 0 \implies m = -6$.
6. **b:** Centroid satisfies $\vec{g} = \frac{\vec{a} + \vec{b} + \vec{c}}{3}$. Multiply by $3$ and solve for $\vec{c}$: $\vec{c} = 3\vec{g} - \vec{a} - \vec{b}$.
7. **c:** Use Head $-$ Tail: $\vec{CA} = \vec{OA} - \vec{OC} = \vec{a} - \vec{c}$.
8. **b:** Multiplying by a negative scalar $\lambda < 0$ reverses the arrow's direction and scales its length by $|\lambda| = -\lambda$ (remember magnitude is always positive, never negative!).
9. **a:** In a regular hexagon, opposite-half diagonals parallel the sides: $\vec{AD} = 2\vec{BC} = 2\vec{q}$. Walk $A \to B \to C \to D$: $\vec{AB} + \vec{BC} + \vec{CD} = \vec{AD}$, so $\vec{p} + \vec{q} + \vec{CD} = 2\vec{q} \implies \vec{CD} = \vec{q} - \vec{p}$.
10. **b:** Let vertices have position vectors $\vec{p}, \vec{q}, \vec{r}, \vec{s}$. Then $\vec{AB} = \frac{\vec{q}+\vec{r}}{2} - \frac{\vec{p}+\vec{q}}{2} = \frac{\vec{r}-\vec{p}}{2} = \frac{1}{2}\vec{PR}$. Similarly, $\vec{DC} = \frac{\vec{r}+\vec{s}}{2} - \frac{\vec{p}+\vec{s}}{2} = \frac{\vec{r}-\vec{p}}{2} = \frac{1}{2}\vec{PR}$. Hence $\vec{AB} = \vec{DC}$ ($ABCD$ is always a parallelogram!).
11. **d:** Let position vectors of $A, B, C, D$ be $\vec{a}, \vec{b}, \vec{c}, \vec{d}$. Midpoints are $\vec{e} = \frac{\vec{a}+\vec{c}}{2}$ and $\vec{f} = \frac{\vec{b}+\vec{d}}{2}$. Compute the left-hand side using Head $-$ Tail:
    $$(\vec{b}-\vec{a}) - (\vec{c}-\vec{b}) + (\vec{d}-\vec{a}) - (\vec{c}-\vec{d}) = 2(\vec{b}+\vec{d}) - 2(\vec{a}+\vec{c}) = 4\left(\frac{\vec{b}+\vec{d}}{2} - \frac{\vec{a}+\vec{c}}{2}\right) = 4(\vec{f} - \vec{e}) = 4\vec{EF} = -4\vec{FE}$$
    Comparing with $k\vec{FE}$ gives $k = -4$.
12. **a:** Name the points $A(\alpha, 10, 13)$, $B(6, 11, 11)$, $C\left(\frac{9}{2}, \beta, -8\right)$. For collinearity, the component ratios of $\vec{AB}$ and $\vec{BC}$ must be equal (equivalently, apply section formula with ratio $k : 1$ at $B$):
    $$\frac{6 - \alpha}{\frac{9}{2} - 6} = \frac{11 - 10}{\beta - 11} = \frac{11 - 13}{-8 - 11} = \frac{-2}{-19} = \frac{2}{19}$$
    From the first and third fractions: $\frac{6 - \alpha}{-3/2} = \frac{2}{19} \implies 6 - \alpha = -\frac{3}{19} \implies \alpha = \frac{117}{19}$, so $19\alpha = 117$.
    From the second and third fractions: $\frac{1}{\beta - 11} = \frac{2}{19} \implies \beta - 11 = \frac{19}{2} \implies \beta = \frac{41}{2}$, so $6\beta = 123$.
    Therefore $(19\alpha - 6\beta)^2 = (117 - 123)^2 = (-6)^2 = 36$.
13. **a:** From collinearity, $\vec{a} + 5\vec{b} = \lambda\vec{c}$ and $\vec{b} + 6\vec{c} = \mu\vec{a}$ for non-zero scalars $\lambda, \mu$. From the first equation, $\vec{a} = \lambda\vec{c} - 5\vec{b}$. Substitute into the second equation:
    $$\vec{b} + 6\vec{c} = \mu(\lambda\vec{c} - 5\vec{b}) \implies (1 + 5\mu)\vec{b} + (6 - \lambda\mu)\vec{c} = \vec{0}$$
    Because $\vec{b}$ and $\vec{c}$ are non-collinear, both coefficients vanish: $1 + 5\mu = 0 \implies \mu = -\frac{1}{5}$, and $6 - \lambda\mu = 0 \implies \lambda = -30$. Substituting $\lambda = -30$ back into $\vec{a} + 5\vec{b} = \lambda\vec{c}$ gives $\vec{a} + 5\vec{b} + 30\vec{c} = \vec{0}$. Comparing with $\vec{a} + \alpha\vec{b} + \beta\vec{c} = \vec{0}$ gives $\alpha = 5$, $\beta = 30$, so $\alpha + \beta = 35$.
14. **b:** Check the sum of the first two side vectors: $(2\hat{i} - \hat{j} + \hat{k}) + (\hat{i} - 3\hat{j} - 5\hat{k}) = 3\hat{i} - 4\hat{j} - 4\hat{k}$, which equals the third! Set $A$ at the origin $(0,0,0)$, so $B = (2, -1, 1)$ and $C = (3, -4, -4)$. Then the squared side lengths are:
    $$AB^2 = 4 + 1 + 1 = 6, \qquad BC^2 = 1 + 9 + 25 = 35, \qquad AC^2 = 9 + 16 + 16 = 41$$
    By the centroid identity, $AG^2 + BG^2 + CG^2 = \frac{1}{3}(AB^2 + BC^2 + AC^2) = \frac{6 + 35 + 41}{3} = \frac{82}{3}$.
    Hence $6(AG^2 + BG^2 + CG^2) = 6 \times \frac{82}{3} = 164$. (Direct check: $G = \left(\frac{5}{3}, -\frac{5}{3}, -1\right)$ gives $AG^2 = \frac{59}{9}$, $BG^2 = \frac{41}{9}$, $CG^2 = \frac{146}{9}$, sum $= \frac{246}{9}$, times $6 = 164$.)
15. **c:** Because $\vec{a}_1 = x\hat{i} - \hat{j} + \hat{k}$ and $\vec{a}_2 = \hat{i} + y\hat{j} + z\hat{k}$ are collinear, their corresponding components are proportional:
    $$\frac{x}{1} = \frac{-1}{y} = \frac{1}{z} = \lambda \quad (\lambda \neq 0)$$
    This gives $x = \lambda$, $y = -\frac{1}{\lambda}$, $z = \frac{1}{\lambda}$, so the vector is $\lambda\hat{i} - \frac{1}{\lambda}\hat{j} + \frac{1}{\lambda}\hat{k}$. Testing $\lambda = 1$ gives $\hat{i} - \hat{j} + \hat{k}$ (magnitude $\sqrt{1 + 1 + 1} = \sqrt{3}$), so a possible unit vector parallel to it is $\frac{1}{\sqrt{3}}(\hat{i} - \hat{j} + \hat{k})$.


---

## Topic 12.2: Components of a Vector in 2D and 3D, Magnitude, Unit Vectors and Direction Cosines

### Full Detailed Explanation

#### Everyday Intuition
Imagine giving directions inside a multi-storey building from the main entrance (origin $O$) to a room $P$. Instead of pointing diagonally through walls and ceilings, you say: "Walk $3\text{ m}$ east, $4\text{ m}$ north, and climb $12\text{ m}$ up." Those three straight-line steps along the three perpendicular directions (east, north, up) are the **components** of your displacement vector. The actual straight-line distance from the entrance to the room is its **magnitude**. If you shrink that vector so its length becomes exactly $1$ meter while keeping the exact same direction, you get a **unit vector**—like a pure compass arrow that tells you *where* to point without changing *how far* you step.

#### Step-by-Step Concept Mechanism
In Class 10, you found the distance between $(0,0)$ and $(x,y)$ using the Pythagoras theorem: $r = \sqrt{x^2 + y^2}$. Vectors simply attach the standard unit arrows $\hat{i}$, $\hat{j}$, and $\hat{k}$ (each of length $1$) along the positive $x$-, $y$-, and $z$-axes respectively:

1. **Position vector of a point $P(x, y, z)$:**
   $$\vec{r} = \vec{OP} = x\hat{i} + y\hat{j} + z\hat{k}$$
   Here $x, y, z$ are the **scalar components**, and $x\hat{i}, y\hat{j}, z\hat{k}$ are the **vector components**. In 2D, simply drop the $z\hat{k}$ term.
2. **Vector joining $A(x_1, y_1, z_1)$ to $B(x_2, y_2, z_2)$:**
   $$\vec{AB} = \vec{OB} - \vec{OA} = (x_2 - x_1)\hat{i} + (y_2 - y_1)\hat{j} + (z_2 - z_1)\hat{k}$$
   Always remember: **Head minus Tail**.
3. **Magnitude (Length) in 3D:** Apply Pythagoras twice. First, the diagonal on the $xy$-floor has squared length $x^2 + y^2$. Then the vertical height $z$ is perpendicular to that floor, so:
   $$\lvert \vec{r} \rvert = \sqrt{(x^2 + y^2) + z^2} = \sqrt{x^2 + y^2 + z^2}$$
4. **Unit vector along $\vec{a}$ ($\vec{a} \neq \vec{0}$):** Divide every component by the length $\lvert \vec{a} \rvert$:
   $$\hat{a} = \frac{\vec{a}}{\lvert \vec{a} \rvert} = \frac{a_1\hat{i} + a_2\hat{j} + a_3\hat{k}}{\sqrt{a_1^2 + a_2^2 + a_3^2}}$$
   A vector of desired magnitude $m$ in the same direction as $\vec{a}$ is $m\hat{a}$; in the opposite direction it is $-m\hat{a}$.
5. **Direction angles and Direction cosines (DCs):** Suppose $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$ makes angles $\alpha, \beta, \gamma \in [0, \pi]$ with the positive $x$-, $y$-, and $z$-axes. Dropping a perpendicular from $P$ to the $x$-axis forms a right triangle with adjacent side $x$ and hypotenuse $r = \lvert \vec{r} \rvert$, so:
   $$l = \cos\alpha = \frac{x}{r}, \qquad m = \cos\beta = \frac{y}{r}, \qquad n = \cos\gamma = \frac{z}{r}$$
   Squaring and adding gives the golden identity:
   $$l^2 + m^2 + n^2 = \cos^2\alpha + \cos^2\beta + \cos^2\gamma = \frac{x^2 + y^2 + z^2}{r^2} = 1$$
   Notice that $\hat{r} = l\hat{i} + m\hat{j} + n\hat{k}$! Any triple $(a, b, c)$ proportional to $(l, m, n)$ is called **direction ratios (DRs)** of the vector.
6. **Algebra in component form:** If $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ and $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$, then:
   - $\vec{a} \pm \vec{b} = (a_1 \pm b_1)\hat{i} + (a_2 \pm b_2)\hat{j} + (a_3 \pm b_3)\hat{k}$
   - $\lambda\vec{a} = (\lambda a_1)\hat{i} + (\lambda a_2)\hat{j} + (\lambda a_3)\hat{k}$
   - $\vec{a} = \vec{b} \iff a_1 = b_1,\ a_2 = b_2,\ a_3 = b_3$

<svg viewBox="0 0 640 270" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrV122B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrV122G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrV122S" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748B"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="262" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">3D Rectangular Components, Magnitude &amp; Direction Angles</text>
  <!-- Axes -->
  <line x1="210" y1="205" x2="210" y2="55" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrV122S)"/>
  <text x="200" y="52" font-size="12" fill="currentColor" font-weight="bold">z (k)</text>
  <line x1="210" y1="205" x2="415" y2="205" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrV122S)"/>
  <text x="422" y="210" font-size="12" fill="currentColor" font-weight="bold">y (j)</text>
  <line x1="210" y1="205" x2="115" y2="245" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrV122S)"/>
  <text x="95" y="252" font-size="12" fill="currentColor" font-weight="bold">x (i)</text>
  <!-- Box wireframe -->
  <polygon points="210,205 160,226 300,226 350,205" fill="#2563EB" fill-opacity="0.06" stroke="#64748B" stroke-dasharray="4,3" stroke-width="1"/>
  <line x1="300" y1="226" x2="300" y2="108" stroke="#0F9D58" stroke-width="2" stroke-dasharray="5,3"/>
  <line x1="210" y1="205" x2="300" y2="226" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="210" y1="87" x2="300" y2="108" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <!-- Main vector r -->
  <line x1="210" y1="205" x2="298" y2="110" stroke="#2563EB" stroke-width="2.6" marker-end="url(#arrV122B)"/>
  <circle cx="210" cy="205" r="3.5" fill="#B8860B"/>
  <circle cx="300" cy="108" r="4" fill="#DC2626"/>
  <!-- Unit vector -->
  <line x1="210" y1="205" x2="242" y2="170" stroke="#0F9D58" stroke-width="3" marker-end="url(#arrV122G)"/>
  <text x="195" y="198" font-size="11" fill="currentColor">O</text>
  <text x="308" y="106" font-size="12" font-weight="bold" fill="#DC2626">P(x, y, z)</text>
  <text x="307" y="172" font-size="11" fill="#0F9D58">z k</text>
  <text x="232" y="242" font-size="11" fill="#64748B">y j</text>
  <text x="155" y="218" font-size="11" fill="#64748B">x i</text>
  <text x="246" y="140" font-size="12" font-weight="bold" fill="#2563EB">r</text>
  <text x="242" y="185" font-size="11" font-weight="bold" fill="#0F9D58">unit r&#x0302;</text>
  <!-- Summary panel -->
  <rect x="448" y="54" width="174" height="178" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="460" y="76" font-size="12" font-weight="bold" fill="#B8860B">Key Relations</text>
  <text x="460" y="99" font-size="11" fill="currentColor">|r| = sqrt(x&#x00B2; + y&#x00B2; + z&#x00B2;)</text>
  <text x="460" y="122" font-size="11" fill="currentColor">r&#x0302; = r / |r| = li + mj + nk</text>
  <text x="460" y="145" font-size="11" fill="currentColor">l = cos &#x03B1; = x / |r|</text>
  <text x="460" y="165" font-size="11" fill="currentColor">m = cos &#x03B2; = y / |r|</text>
  <text x="460" y="185" font-size="11" fill="currentColor">n = cos &#x03B3; = z / |r|</text>
  <text x="460" y="212" font-size="11" font-weight="bold" fill="#0F9D58">l&#x00B2; + m&#x00B2; + n&#x00B2; = 1</text>
</svg>

#### Formulas, Symbols & Conditions
- $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$
  - $\hat{i}, \hat{j}, \hat{k}$: mutually perpendicular unit vectors along positive $x$-, $y$-, $z$-axes.
  - $x, y, z \in \mathbb{R}$: scalar components of $\vec{r}$.
- $\lvert \vec{r} \rvert = \sqrt{x^2 + y^2 + z^2}$
  - Condition: $\lvert \vec{r} \rvert \ge 0$, with equality if and only if $x = y = z = 0$.
- $\hat{a} = \dfrac{\vec{a}}{\lvert \vec{a} \rvert}$
  - Condition: $\vec{a} \neq \vec{0}$ (cannot normalize the zero vector).
- $\cos\alpha = \dfrac{x}{\lvert \vec{r} \rvert},\ \cos\beta = \dfrac{y}{\lvert \vec{r} \rvert},\ \cos\gamma = \dfrac{z}{\lvert \vec{r} \rvert}$
  - $\alpha, \beta, \gamma \in [0, \pi]$: angles made with positive $x$-, $y$-, $z$-axes.
  - Identity: $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$, and $\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2$.
- Vector along or parallel to $\vec{a}$ of magnitude $k$ ($k > 0$): $\pm k\hat{a}$ (use $+$ for **same** direction, $\pm$ for *parallel*).
- Component bounds: $\max\{\lvert a_1 \rvert, \lvert a_2 \rvert, \lvert a_3 \rvert\} \le \lvert \vec{a} \rvert \le \lvert a_1 \rvert + \lvert a_2 \rvert + \lvert a_3 \rvert \le 3\max\{\lvert a_1 \rvert, \lvert a_2 \rvert, \lvert a_3 \rvert\}$.

#### Common Mistakes & Traps
- **Confusing scalar component with vector component:** The $y$-scalar component of $3\hat{i} - 5\hat{j} + 2\hat{k}$ is $-5$, while the vector component along the $y$-axis is $-5\hat{j}$.
- **Forgetting the $\pm$ sign for "parallel":** A vector *parallel* to $\vec{a}$ can point in the opposite direction too ($-\hat{a}$). Check whether the question says *same direction* ($+$) or *parallel* ($\pm$).
- **Computing $\vec{AB}$ backwards:** $\vec{AB} = \vec{B} - \vec{A}$, never $\vec{A} - \vec{B}$.
- **Mixing up $\cos^2$ sum and $\sin^2$ sum:** $\sum \cos^2\alpha = 1$, whereas $\sum \sin^2\alpha = 3 - 1 = 2$.
- **Assuming $\lvert \vec{a} + \vec{b} \rvert = \lvert \vec{a} \rvert + \lvert \vec{b} \rvert$:** That holds only when $\vec{a}$ and $\vec{b}$ point in the same direction (or one is $\vec{0}$). Always add components first, then take magnitude.

#### JEE Main Speed Shortcuts
- **Unit-sum shortcut:** If $\vec{a}, \vec{b}, \vec{c}$ are unit vectors and $\lvert \vec{a} - \vec{b} \rvert^2 + \lvert \vec{b} - \vec{c} \rvert^2 + \lvert \vec{c} - \vec{a} \rvert^2 = 9$, then $\lvert \vec{a} + \vec{b} + \vec{c} \rvert^2 = 3(\lvert\vec{a}\rvert^2 + \lvert\vec{b}\rvert^2 + \lvert\vec{c}\rvert^2) - 9 = 0$, so immediately $\vec{a} + \vec{b} + \vec{c} = \vec{0}$!
- **Componendo-dividendo:** When given $\dfrac{p + q}{p - q} = \dfrac{u + v}{u - v}$, write $\dfrac{p}{q} = \dfrac{u}{v}$ in one step.
- **Equal angles with all 3 axes:** If $\alpha = \beta = \gamma$, then $3\cos^2\alpha = 1 \implies \cos\alpha = \pm\dfrac{1}{\sqrt{3}}$.
- **Instant magnitude check:** Memorize Pythagorean 3D quadruples $(1,2,2; 3)$, $(2,3,6; 7)$, $(1,4,8; 9)$, $(3,4,12; 13)$.

### Solved Examples (Topic 12.2)

#### Example 1 (Basic: Components, Magnitude & Unit Vector)
For $\vec{a} = 2\hat{i} - 3\hat{j} + 6\hat{k}$, find its magnitude and a vector of magnitude $21$ in the direction of $\vec{a}$.
- **Solution:**
  $$\lvert \vec{a} \rvert = \sqrt{2^2 + (-3)^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$$
  The unit vector along $\vec{a}$ is $\hat{a} = \dfrac{2\hat{i} - 3\hat{j} + 6\hat{k}}{7}$.
  Multiply by $21$:
  $$21\hat{a} = 3(2\hat{i} - 3\hat{j} + 6\hat{k}) = 6\hat{i} - 9\hat{j} + 18\hat{k}$$

#### Example 2 (Basic-Intermediate: Vector Joining Two Points & DCs)
Find the direction cosines of the vector $\vec{PQ}$ where $P(1, 2, -3)$ and $Q(-1, -2, 1)$.
- **Solution:**
  $$\vec{PQ} = (-1 - 1)\hat{i} + (-2 - 2)\hat{j} + (1 - (-3))\hat{k} = -2\hat{i} - 4\hat{j} + 4\hat{k}$$
  Magnitude: $\lvert \vec{PQ} \rvert = \sqrt{(-2)^2 + (-4)^2 + 4^2} = \sqrt{4 + 16 + 16} = \sqrt{36} = 6$.
  Direction cosines:
  $$(l, m, n) = \left(\frac{-2}{6}, \frac{-4}{6}, \frac{4}{6}\right) = \left(-\frac{1}{3}, -\frac{2}{3}, \frac{2}{3}\right)$$
  Check: $\frac{1}{9} + \frac{4}{9} + \frac{4}{9} = 1$.

#### Example 3 (Intermediate: Direction Angle Condition)
A vector $\vec{r}$ has magnitude $8$ and makes angles $\frac{\pi}{3}$ with the positive $x$-axis and $\frac{\pi}{4}$ with the positive $y$-axis, and an obtuse angle with the positive $z$-axis. Find $\vec{r}$.
- **Solution:**
  We have $l = \cos\frac{\pi}{3} = \frac{1}{2}$ and $m = \cos\frac{\pi}{4} = \frac{1}{\sqrt{2}}$.
  From $l^2 + m^2 + n^2 = 1$:
  $$\frac{1}{4} + \frac{1}{2} + n^2 = 1 \implies n^2 = \frac{1}{4} \implies n = \pm\frac{1}{2}$$
  Because the angle with the positive $z$-axis is obtuse, $n = \cos\gamma < 0$, so $n = -\frac{1}{2}$.
  Thus:
  $$\vec{r} = 8(l\hat{i} + m\hat{j} + n\hat{k}) = 8\left(\frac{1}{2}\hat{i} + \frac{1}{\sqrt{2}}\hat{j} - \frac{1}{2}\hat{k}\right) = 4\hat{i} + 4\sqrt{2}\hat{j} - 4\hat{k}$$

#### Example 4 (Intermediate: Recovering a Vector from Orthogonal Decomposition)
If a vector $\vec{v}$ is written as the sum of two vectors $\vec{v}_1 = \frac{3}{5}(2\hat{i} - \hat{j} + 2\hat{k})$ and $\vec{v}_2 = \frac{1}{5}(4\hat{i} + 13\hat{j} - 11\hat{k})$, find $\vec{v}$ and $\lvert \vec{v} \rvert$.
- **Solution:**
  Combine corresponding components:
  $$\vec{v} = \vec{v}_1 + \vec{v}_2 = \frac{(6 + 4)\hat{i} + (-3 + 13)\hat{j} + (6 - 11)\hat{k}}{5} = \frac{10\hat{i} + 10\hat{j} - 5\hat{k}}{5} = 2\hat{i} + 2\hat{j} - \hat{k}$$
  Therefore $\lvert \vec{v} \rvert = \sqrt{2^2 + 2^2 + (-1)^2} = \sqrt{9} = 3$.

#### Example 5 (JEE Main Level: Finding Unknowns Using $\hat{u} \cdot \vec{a}$ and Unit Length)
Find all values of $k$ such that the vector $\vec{u} = k(\hat{i} - 2\hat{j} + 2\hat{k})$ is a unit vector, and also compute the angle $\vec{u}$ makes with the positive $x$-axis when $k > 0$.
- **Solution:**
  $$\lvert \vec{u} \rvert = \lvert k \rvert \sqrt{1^2 + (-2)^2 + 2^2} = 3\lvert k \rvert = 1 \implies k = \pm\frac{1}{3}$$
  When $k = \frac{1}{3}$, $\vec{u} = \frac{1}{3}\hat{i} - \frac{2}{3}\hat{j} + \frac{2}{3}\hat{k}$, so $l = \cos\alpha = \frac{1}{3}$, hence $\alpha = \cos^{-1}\left(\frac{1}{3}\right)$.

### Try These (Topic 12.2)

1. **[Conceptual]** The magnitude of the vector $\vec{a} = 6\hat{i} - 2\hat{j} + 3\hat{k}$ is:
   a) $5$
   b) $7$
   c) $11$
   d) $\sqrt{41}$

2. **[Conceptual]** The unit vector in the direction of $\vec{a} = \hat{i} + \hat{j} + 2\hat{k}$ is:
   a) $\dfrac{\hat{i} + \hat{j} + 2\hat{k}}{\sqrt{6}}$
   b) $\dfrac{\hat{i} + \hat{j} + 2\hat{k}}{4}$
   c) $\dfrac{\hat{i} + \hat{j} + 2\hat{k}}{\sqrt{4}}$
   d) $\dfrac{\hat{i} + \hat{j} + 2\hat{k}}{6}$

3. **[Conceptual]** For a vector making angles $\alpha, \beta, \gamma$ with the positive $x$-, $y$-, and $z$-axes, the value of $\sin^2\alpha + \sin^2\beta + \sin^2\gamma$ is:
   a) $0$
   b) $1$
   c) $2$
   d) $3$

4. **[Conceptual]** A vector of magnitude $10$ in the opposite direction of $3\hat{i} - 4\hat{j}$ is:
   a) $6\hat{i} - 8\hat{j}$
   b) $-6\hat{i} + 8\hat{j}$
   c) $-3\hat{i} + 4\hat{j}$
   d) $6\hat{i} + 8\hat{j}$

5. **[Conceptual]** If $\vec{a} = (p - 1)\hat{i} + 2\hat{j} + q\hat{k}$ equals $\vec{b} = 3\hat{i} + (r + 1)\hat{j} - 4\hat{k}$, then $p + q + r$ is:
   a) $-1$
   b) $0$
   c) $1$
   d) $2$

6. **[Conceptual]** The vector $\vec{PQ}$ for $P(2, -1, 3)$ and $Q(5, 3, 3)$ has length:
   a) $3$
   b) $4$
   c) $5$
   d) $7$

7. **[Conceptual]** If $\lambda(\hat{i} + 2\hat{j} + 2\hat{k})$ is a unit vector, then the possible values of $\lambda$ are:
   a) $\pm \dfrac{1}{9}$
   b) $\pm \dfrac{1}{3}$
   c) $\dfrac{1}{3}$ only
   d) $\pm 3$

8. **[Conceptual]** A vector equally inclined to the positive $x$-, $y$-, and $z$-axes has direction cosines:
   a) $\left(\dfrac{1}{3}, \dfrac{1}{3}, \dfrac{1}{3}\right)$
   b) $\left(\dfrac{1}{\sqrt{3}}, \dfrac{1}{\sqrt{3}}, \dfrac{1}{\sqrt{3}}\right)$
   c) $\left(\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)$
   d) $(1, 1, 1)$

9. **[Conceptual]** If $\vec{a} = 3\hat{i} - 2\hat{j} + 6\hat{k}$, what is the value of $\lvert 2\vec{a} - \vec{b} \rvert$ when $\vec{b} = 4\hat{i} - 4\hat{j} + 6\hat{k}$?
   a) $2\sqrt{10}$
   b) $\sqrt{40}$
   c) $2\sqrt{13}$
   d) Both (a) and (b)

10. **[Conceptual]** For a non-zero vector $\vec{r}$ with direction cosines $l, m, n$, which of the following triples can be direction cosines?
    a) $(1, 1, 0)$
    b) $\left(\dfrac{1}{2}, \dfrac{1}{2}, \dfrac{1}{\sqrt{2}}\right)$
    c) $\left(\dfrac{1}{2}, \dfrac{1}{2}, \dfrac{1}{2}\right)$
    d) $\left(\dfrac{3}{5}, \dfrac{4}{5}, \dfrac{1}{5}\right)$

11. **[JEE Main 2023 Apr — 11 Apr Shift 1]** For any vector $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$, with $10\lvert a_i \rvert < 1$, $i = 1, 2, 3$, consider the following statements:
    (A): $\max\{\lvert a_1 \rvert, \lvert a_2 \rvert, \lvert a_3 \rvert\} \le \lvert \vec{a} \rvert$
    (B): $\lvert \vec{a} \rvert \le 3\max\{\lvert a_1 \rvert, \lvert a_2 \rvert, \lvert a_3 \rvert\}$
    Then:
    a) Only (B) is true
    b) Only (A) is true
    c) Both (A) and (B) are true
    d) Neither (A) nor (B) is true

12. **[JEE Main 2025 Jan]** If the components of $\vec{a} = \alpha\hat{i} + \beta\hat{j} + \gamma\hat{k}$ along and perpendicular to $\vec{b} = 3\hat{i} + \hat{j} - \hat{k}$ respectively are $\dfrac{16}{11}(3\hat{i} + \hat{j} - \hat{k})$ and $\dfrac{1}{11}(-4\hat{i} - 5\hat{j} - 17\hat{k})$, then $\alpha^2 + \beta^2 + \gamma^2$ is equal to:
    a) $26$
    b) $18$
    c) $23$
    d) $16$

13. **[JEE Main 2024 Apr — 08 Apr Shift 2]** Let $\vec{a} = \hat{i} + 2\hat{j} + 3\hat{k}$, $\vec{b} = 2\hat{i} + 3\hat{j} - 5\hat{k}$, and $\vec{c} = 3\hat{i} - \hat{j} + \lambda\hat{k}$ be three vectors. Let $\vec{r}$ be a unit vector along $\vec{b} + \vec{c}$. If $\vec{r} \cdot \vec{a} = 3$, then $3\lambda$ is equal to:
    a) $21$
    b) $30$
    c) $25$
    d) $27$

14. **[JEE Main 2026 Jan — 28 Jan Shift 1]** For three unit vectors $\vec{a}, \vec{b}, \vec{c}$ satisfying $\lvert \vec{a} - \vec{b} \rvert^2 + \lvert \vec{b} - \vec{c} \rvert^2 + \lvert \vec{c} - \vec{a} \rvert^2 = 9$ and $\lvert 2\vec{a} + k\vec{b} + k\vec{c} \rvert = 3$, the positive value of $k$ is:
    a) $4$
    b) $3$
    c) $5$
    d) $6$

15. **[JEE Main 2025 Apr]** Let $\vec{a}$ and $\vec{b}$ be vectors of the same magnitude such that $\dfrac{\lvert \vec{a} + \vec{b} \rvert + \lvert \vec{a} - \vec{b} \rvert}{\lvert \vec{a} + \vec{b} \rvert - \lvert \vec{a} - \vec{b} \rvert} = \sqrt{2} + 1$. Then $\dfrac{\lvert \vec{a} + \vec{b} \rvert^2}{\lvert \vec{a} \rvert^2}$ is:
    a) $2 + 4\sqrt{2}$
    b) $1 + \sqrt{2}$
    c) $2 + \sqrt{2}$
    d) $4 + 2\sqrt{2}$

### Answer Key (Topic 12.2)
1. b
2. a
3. c
4. b
5. c
6. c
7. b
8. b
9. d
10. b
11. c
12. a
13. c
14. c
15. c

### Step-by-Step Solutions (Topic 12.2)
1. **b:** $\lvert \vec{a} \rvert = \sqrt{6^2 + (-2)^2 + 3^2} = \sqrt{36 + 4 + 9} = \sqrt{49} = 7$.
2. **a:** $\lvert \vec{a} \rvert = \sqrt{1^2 + 1^2 + 2^2} = \sqrt{6}$, so $\hat{a} = \dfrac{\hat{i} + \hat{j} + 2\hat{k}}{\sqrt{6}}$.
3. **c:** $\sin^2\alpha + \sin^2\beta + \sin^2\gamma = (1 - \cos^2\alpha) + (1 - \cos^2\beta) + (1 - \cos^2\gamma) = 3 - 1 = 2$.
4. **b:** $\lvert 3\hat{i} - 4\hat{j} \rvert = \sqrt{9 + 16} = 5$. Opposite unit vector is $-\dfrac{3\hat{i} - 4\hat{j}}{5}$. Multiply by $10$: $-2(3\hat{i} - 4\hat{j}) = -6\hat{i} + 8\hat{j}$.
5. **c:** Equate components: $p - 1 = 3 \implies p = 4$; $r + 1 = 2 \implies r = 1$; $q = -4$. Sum: $p + q + r = 4 - 4 + 1 = 1$.
6. **c:** $\vec{PQ} = (5 - 2)\hat{i} + (3 - (-1))\hat{j} + (3 - 3)\hat{k} = 3\hat{i} + 4\hat{j} + 0\hat{k}$, so $\lvert \vec{PQ} \rvert = \sqrt{9 + 16} = 5$.
7. **b:** $\lvert \lambda \rvert \sqrt{1^2 + 2^2 + 2^2} = 3\lvert \lambda \rvert = 1 \implies \lambda = \pm\dfrac{1}{3}$.
8. **b:** Since $l = m = n > 0$ and $l^2 + m^2 + n^2 = 1$, $3l^2 = 1 \implies l = m = n = \dfrac{1}{\sqrt{3}}$.
9. **d:** $2\vec{a} - \vec{b} = (6 - 4)\hat{i} + (-4 + 4)\hat{j} + (12 - 6)\hat{k} = 2\hat{i} + 6\hat{k}$, so $\lvert 2\vec{a} - \vec{b} \rvert = \sqrt{4 + 36} = \sqrt{40} = 2\sqrt{10}$. Both (a) and (b) represent this value.
10. **b:** Check $l^2 + m^2 + n^2 = 1$: $\left(\dfrac{1}{2}\right)^2 + \left(\dfrac{1}{2}\right)^2 + \left(\dfrac{1}{\sqrt{2}}\right)^2 = \dfrac{1}{4} + \dfrac{1}{4} + \dfrac{1}{2} = 1$. The other triples sum to $2$, $\dfrac{3}{4}$, and $\dfrac{26}{25}$.
11. **c:** Let $M = \max\{\lvert a_1 \rvert, \lvert a_2 \rvert, \lvert a_3 \rvert\}$. Then $M^2 \le a_1^2 + a_2^2 + a_3^2 \le M^2 + M^2 + M^2 = 3M^2$, so $M \le \lvert \vec{a} \rvert \le \sqrt{3}\,M \le 3M$. Both (A) and (B) are true.
12. **a:** The vector $\vec{a}$ equals the sum of its parallel and perpendicular components:
    $$\vec{a} = \frac{16(3\hat{i} + \hat{j} - \hat{k}) + (-4\hat{i} - 5\hat{j} - 17\hat{k})}{11} = \frac{44\hat{i} + 11\hat{j} - 33\hat{k}}{11} = 4\hat{i} + \hat{j} - 3\hat{k}$$
    Thus $\alpha = 4, \beta = 1, \gamma = -3$, giving $\alpha^2 + \beta^2 + \gamma^2 = 16 + 1 + 9 = 26$.
13. **c:** First find $\vec{b} + \vec{c} = 5\hat{i} + 2\hat{j} + (\lambda - 5)\hat{k}$. Write $\vec{r} = k(\vec{b} + \vec{c})$ with $k > 0$. From $\vec{r} \cdot \vec{a} = 3$:
    $$k(5 + 4 + 3\lambda - 15) = 3 \implies k(3\lambda - 6) = 3 \implies k = \frac{1}{\lambda - 2}$$
    Since $\lvert \vec{r} \rvert = 1$, we have $k^2(25 + 4 + (\lambda - 5)^2) = 1$, so:
    $$\lambda^2 - 10\lambda + 54 = (\lambda - 2)^2 = \lambda^2 - 4\lambda + 4 \implies 6\lambda = 50 \implies 3\lambda = 25$$
    Since $\lambda = \frac{25}{3} > 2$, $k > 0$ is valid.
14. **c:** Use the identity $\lvert \vec{a} + \vec{b} + \vec{c} \rvert^2 + \lvert \vec{a} - \vec{b} \rvert^2 + \lvert \vec{b} - \vec{c} \rvert^2 + \lvert \vec{c} - \vec{a} \rvert^2 = 3(\lvert \vec{a} \rvert^2 + \lvert \vec{b} \rvert^2 + \lvert \vec{c} \rvert^2) = 3(3) = 9$.
    Since the last three terms already sum to $9$, we get $\lvert \vec{a} + \vec{b} + \vec{c} \rvert^2 = 0$, hence $\vec{a} + \vec{b} + \vec{c} = \vec{0}$, so $\vec{b} + \vec{c} = -\vec{a}$.
    Then $\lvert 2\vec{a} + k(\vec{b} + \vec{c}) \rvert = \lvert (2 - k)\vec{a} \rvert = \lvert 2 - k \rvert = 3$.
    So $2 - k = \pm 3$, giving $k = 5$ or $k = -1$. The positive value is $k = 5$.
15. **c:** Apply componendo-dividendo to $\dfrac{\lvert \vec{a} + \vec{b} \rvert + \lvert \vec{a} - \vec{b} \rvert}{\lvert \vec{a} + \vec{b} \rvert - \lvert \vec{a} - \vec{b} \rvert} = \dfrac{\sqrt{2} + 1}{1}$:
    $$\frac{\lvert \vec{a} + \vec{b} \rvert}{\lvert \vec{a} - \vec{b} \rvert} = \frac{\sqrt{2} + 2}{\sqrt{2}} = 1 + \sqrt{2}$$
    Square both sides using $\lvert \vec{a} \rvert = \lvert \vec{b} \rvert = a$:
    $$\frac{2a^2 + 2\vec{a}\cdot\vec{b}}{2a^2 - 2\vec{a}\cdot\vec{b}} = 3 + 2\sqrt{2} \implies \frac{\vec{a}\cdot\vec{b}}{a^2} = \frac{(3 + 2\sqrt{2}) - 1}{(3 + 2\sqrt{2}) + 1} = \frac{2 + 2\sqrt{2}}{4 + 2\sqrt{2}} = \frac{1}{\sqrt{2}}$$
    Hence $\dfrac{\lvert \vec{a} + \vec{b} \rvert^2}{\lvert \vec{a} \rvert^2} = 1 + 1 + \dfrac{2\vec{a}\cdot\vec{b}}{a^2} = 2 + \sqrt{2}$.


---

## Topic 12.3: Scalar (Dot) Product, Angle Between Vectors, Orthogonality and Projection

### Full Detailed Explanation

#### Everyday Intuition
Imagine pulling a heavy suitcase across an airport floor with a handle angled at $\theta$ above the horizontal. Only the horizontal part of your pull, $F\cos\theta$, actually moves the suitcase forward along displacement $d$; the upward pull just lifts it slightly without moving it horizontally. Physics defines **work done** as $W = (F\cos\theta)d = Fd\cos\theta$. That exact "how much two vectors work *together* along the same line" is the **scalar (dot) product** $\vec{a} \cdot \vec{b}$. Notice the result is a single ordinary number (scalar), never an arrow!

#### Step-by-Step Concept Mechanism
Suppose $\vec{a}$ and $\vec{b}$ are two non-zero vectors placed tail-to-tail with angle $\theta \in [0, \pi]$ between them (always the *smaller* angle, never the reflex angle):

1. **Geometric definition:**
   $$\vec{a} \cdot \vec{b} = \lvert \vec{a} \rvert \lvert \vec{b} \rvert \cos\theta$$
   If either vector is $\vec{0}$, define $\vec{a} \cdot \vec{b} = 0$.
2. **Sign of the dot product tells you the angle instantly:**
   - $\vec{a} \cdot \vec{b} > 0 \iff \cos\theta > 0 \iff \theta$ is **acute** ($0 \le \theta < \frac{\pi}{2}$).
   - $\vec{a} \cdot \vec{b} = 0 \iff \cos\theta = 0 \iff \theta = \frac{\pi}{2}$ (**orthogonal / perpendicular** vectors, assuming both are non-zero).
   - $\vec{a} \cdot \vec{b} < 0 \iff \cos\theta < 0 \iff \theta$ is **obtuse** ($\frac{\pi}{2} < \theta \le \pi$).
3. **Dot products of standard unit vectors $\hat{i}, \hat{j}, \hat{k}$:**
   - Same axis ($\theta = 0^\circ$, $\cos 0^\circ = 1$): $\hat{i}\cdot\hat{i} = \hat{j}\cdot\hat{j} = \hat{k}\cdot\hat{k} = 1$.
   - Different axes ($\theta = 90^\circ$, $\cos 90^\circ = 0$): $\hat{i}\cdot\hat{j} = \hat{j}\cdot\hat{k} = \hat{k}\cdot\hat{i} = 0$.
4. **Component formula (using distributivity):** Expand $(a_1\hat{i} + a_2\hat{j} + a_3\hat{k}) \cdot (b_1\hat{i} + b_2\hat{j} + b_3\hat{k})$. All 6 cross terms vanish, leaving:
   $$\vec{a} \cdot \vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3$$
   In particular, $\vec{a} \cdot \vec{a} = \lvert \vec{a} \rvert^2 = a_1^2 + a_2^2 + a_3^2$.
5. **Angle between two vectors:** Rearrange the definition:
   $$\cos\theta = \frac{\vec{a} \cdot \vec{b}}{\lvert \vec{a} \rvert \lvert \vec{b} \rvert} = \frac{a_1 b_1 + a_2 b_2 + a_3 b_3}{\sqrt{a_1^2 + a_2^2 + a_3^2}\sqrt{b_1^2 + b_2^2 + b_3^2}}$$
6. **Projection (shadow) of $\vec{a}$ onto $\vec{b}$ ($\vec{b} \neq \vec{0}$):** Drop a perpendicular from the head of $\vec{a}$ onto the line of $\vec{b}$:
   - **Signed scalar projection:** $\dfrac{\vec{a} \cdot \vec{b}}{\lvert \vec{b} \rvert} = \vec{a} \cdot \hat{b}$ (length of projection is $\dfrac{\lvert \vec{a} \cdot \vec{b} \rvert}{\lvert \vec{b} \rvert}$).
   - **Vector projection (component of $\vec{a}$ along $\vec{b}$):** $\vec{a}_\parallel = (\vec{a} \cdot \hat{b})\hat{b} = \dfrac{\vec{a} \cdot \vec{b}}{\lvert \vec{b} \rvert^2}\vec{b}$.
   - **Component of $\vec{a}$ perpendicular to $\vec{b}$:** $\vec{a}_\perp = \vec{a} - \vec{a}_\parallel$.
   Because $\vec{a}_\parallel \perp \vec{a}_\perp$, Pythagoras holds automatically: $\lvert \vec{a} \rvert^2 = \lvert \vec{a}_\parallel \rvert^2 + \lvert \vec{a}_\perp \rvert^2$.

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrV123B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrV123G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrV123R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="242" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Dot Product &amp; Orthogonal Projection of a onto b</text>
  <!-- Base vector b -->
  <line x1="70" y1="185" x2="380" y2="185" stroke="#64748B" stroke-width="2.2" marker-end="url(#arrV123B)"/>
  <text x="386" y="190" font-size="13" font-weight="bold" fill="currentColor">b</text>
  <!-- Vector a -->
  <line x1="70" y1="185" x2="256" y2="75" stroke="#2563EB" stroke-width="2.6" marker-end="url(#arrV123B)"/>
  <text x="150" y="116" font-size="13" font-weight="bold" fill="#2563EB">a</text>
  <!-- Perpendicular component a_perp -->
  <line x1="258" y1="185" x2="258" y2="79" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arrV123R)"/>
  <text x="268" y="132" font-size="12" font-weight="bold" fill="#DC2626">a&#x22A5; = a - a&#x2016;</text>
  <!-- Right angle mark -->
  <polyline points="246,185 246,173 258,173" fill="none" stroke="#DC2626" stroke-width="1.4"/>
  <!-- Projection vector a_par -->
  <line x1="70" y1="185" x2="254" y2="185" stroke="#0F9D58" stroke-width="4" marker-end="url(#arrV123G)"/>
  <text x="160" y="210" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">a&#x2016; = (a &#x00B7; b&#x0302;) b&#x0302;  (|a| cos &#x03B8;)</text>
  <!-- Angle arc -->
  <path d="M 118 185 A 48 48 0 0 0 111 161" fill="none" stroke="#B8860B" stroke-width="2"/>
  <text x="126" y="172" font-size="12" font-weight="bold" fill="#B8860B">&#x03B8;</text>
  <circle cx="70" cy="185" r="3.5" fill="#B8860B"/>
  <!-- Summary panel -->
  <rect x="424" y="54" width="198" height="162" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="436" y="76" font-size="12" font-weight="bold" fill="#B8860B">Angle Sign Guide</text>
  <text x="436" y="100" font-size="11" fill="#0F9D58">a &#x00B7; b &gt; 0  &#x21D2;  acute &#x03B8;</text>
  <text x="436" y="122" font-size="11" fill="#2563EB">a &#x00B7; b = 0  &#x21D2;  &#x03B8; = 90&#x00B0; (perp.)</text>
  <text x="436" y="144" font-size="11" fill="#DC2626">a &#x00B7; b &lt; 0  &#x21D2;  obtuse &#x03B8;</text>
  <line x1="436" y1="158" x2="610" y2="158" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="436" y="178" font-size="11" fill="currentColor">Cauchy-Schwarz:</text>
  <text x="436" y="198" font-size="11" fill="currentColor">|a &#x00B7; b| &#x2264; |a| |b|</text>
</svg>

#### Formulas, Symbols & Conditions
- $\vec{a} \cdot \vec{b} = \lvert \vec{a} \rvert \lvert \vec{b} \rvert \cos\theta = a_1 b_1 + a_2 b_2 + a_3 b_3$
  - $\theta \in [0, \pi]$: angle between tails of $\vec{a}$ and $\vec{b}$.
  - Properties: Commutative ($\vec{a}\cdot\vec{b} = \vec{b}\cdot\vec{a}$), Distributive ($\vec{a}\cdot(\vec{b}+\vec{c}) = \vec{a}\cdot\vec{b} + \vec{a}\cdot\vec{c}$), Bilinear ($(\lambda\vec{a})\cdot\vec{b} = \lambda(\vec{a}\cdot\vec{b})$).
- Expansion identities:
  - $\lvert \vec{a} \pm \vec{b} \rvert^2 = \lvert \vec{a} \rvert^2 + \lvert \vec{b} \rvert^2 \pm 2\vec{a}\cdot\vec{b}$
  - $(\vec{a} + \vec{b}) \cdot (\vec{a} - \vec{b}) = \lvert \vec{a} \rvert^2 - \lvert \vec{b} \rvert^2$
  - $\lvert \vec{a} + \vec{b} + \vec{c} \rvert^2 = \lvert \vec{a} \rvert^2 + \lvert \vec{b} \rvert^2 + \lvert \vec{c} \rvert^2 + 2(\vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{c} + \vec{c}\cdot\vec{a})$
- Projection of $\vec{a}$ on $\vec{b}$ ($\vec{b} \neq \vec{0}$):
  - Scalar projection: $\dfrac{\vec{a}\cdot\vec{b}}{\lvert \vec{b} \rvert}$; Length of projection: $\dfrac{\lvert \vec{a}\cdot\vec{b} \rvert}{\lvert \vec{b} \rvert}$.
  - Vector projection: $\dfrac{\vec{a}\cdot\vec{b}}{\lvert \vec{b} \rvert^2}\vec{b}$.
- Cauchy–Schwarz inequality: $\lvert \vec{a}\cdot\vec{b} \rvert \le \lvert \vec{a} \rvert \lvert \vec{b} \rvert$ (maximum of $\vec{a}\cdot\vec{b}$ occurs when $\vec{b}$ points in the same direction as $\vec{a}$).

#### Common Mistakes & Traps
- **Head-to-tail angle trap:** In an equilateral triangle $ABC$, the angle between $\vec{AB}$ and $\vec{BC}$ is $120^\circ$ (NOT $60^\circ$), because you must shift them tail-to-tail!
- **Wrong denominator in projection:** Projection of $\vec{a}$ *on* $\vec{b}$ divides by $\lvert \vec{b} \rvert$ (the vector you project **onto**), not $\lvert \vec{a} \rvert$.
- **Forgetting the absolute value for "length of projection":** Scalar projection can be negative (when $\theta$ is obtuse), while *length* of projection is always $\ge 0$.
- **Forgetting $\alpha = 0$ in quadratic-for-all-$t$ traps:** When a condition gives $At^2 + Bt + C < 0$ for all $t \in \mathbb{R}$, check $A = 0$ separately in addition to ($A < 0$ and $D < 0$)!
- **Wrong cancellation rule:** $\vec{a}\cdot\vec{b} = \vec{a}\cdot\vec{c}$ does **not** imply $\vec{b} = \vec{c}$; it only implies $\vec{a} \perp (\vec{b} - \vec{c})$.

#### JEE Main Speed Shortcuts
- **Rhombus test:** $(\vec{a} + \vec{b}) \perp (\vec{a} - \vec{b}) \iff \lvert \vec{a} \rvert = \lvert \vec{b} \rvert$ immediately (diagonals of a parallelogram are perpendicular iff adjacent sides are equal).
- **Rectangle test:** $\lvert \vec{a} + \vec{b} \rvert = \lvert \vec{a} - \vec{b} \rvert \iff \vec{a} \perp \vec{b}$.
- **Cauchy–Schwarz max/min:** To maximize $(\vec{c}\cdot\vec{d})^2$ subject to $\lvert \vec{d} \rvert = r$ in a given plane, project $\vec{c}$ onto that plane first to get $\vec{c}_p$; max is $\lvert \vec{c}_p \rvert^2 r^2$.
- **Zero-sum angle:** If $\vec{a}+\vec{b}+\vec{c}=\vec{0}$ with known lengths $a, b, c$, find $\vec{a}\cdot\vec{b}$ in one line via $\lvert \vec{a}+\vec{b}\rvert^2 = \lvert -\vec{c}\rvert^2 \implies \vec{a}\cdot\vec{b} = \dfrac{c^2 - a^2 - b^2}{2}$.

### Solved Examples (Topic 12.3)

#### Example 1 (Basic: Angle Between Two Vectors)
Find the angle between $\vec{a} = \hat{i} - 2\hat{j} + 3\hat{k}$ and $\vec{b} = 3\hat{i} - 2\hat{j} + \hat{k}$.
- **Solution:**
  $$\vec{a}\cdot\vec{b} = 1(3) + (-2)(-2) + 3(1) = 3 + 4 + 3 = 10$$
  $$\lvert \vec{a} \rvert = \sqrt{1 + 4 + 9} = \sqrt{14}, \qquad \lvert \vec{b} \rvert = \sqrt{9 + 4 + 1} = \sqrt{14}$$
  $$\cos\theta = \frac{10}{\sqrt{14}\sqrt{14}} = \frac{10}{14} = \frac{5}{7} \implies \theta = \cos^{-1}\left(\frac{5}{7}\right)$$

#### Example 2 (Basic-Intermediate: Scalar and Vector Projection)
Find the scalar projection and vector projection of $\vec{a} = 2\hat{i} + 3\hat{j} + 2\hat{k}$ onto $\vec{b} = \hat{i} + 2\hat{j} + \hat{k}$.
- **Solution:**
  $$\vec{a}\cdot\vec{b} = 2(1) + 3(2) + 2(1) = 10, \qquad \lvert \vec{b} \rvert^2 = 1 + 4 + 1 = 6$$
  Scalar projection $= \dfrac{\vec{a}\cdot\vec{b}}{\lvert \vec{b} \rvert} = \dfrac{10}{\sqrt{6}} = \dfrac{5\sqrt{6}}{3}$.
  Vector projection $= \dfrac{10}{6}(\hat{i} + 2\hat{j} + \hat{k}) = \dfrac{5}{3}(\hat{i} + 2\hat{j} + \hat{k})$.

#### Example 3 (Intermediate: Three Vectors Summing to Zero)
If $\vec{a} + \vec{b} + \vec{c} = \vec{0}$ with $\lvert \vec{a} \rvert = 3$, $\lvert \vec{b} \rvert = 5$, and $\lvert \vec{c} \rvert = 7$, find the angle between $\vec{a}$ and $\vec{b}$.
- **Solution:**
  Rearrange as $\vec{a} + \vec{b} = -\vec{c}$ and square both sides:
  $$\lvert \vec{a} \rvert^2 + \lvert \vec{b} \rvert^2 + 2\lvert \vec{a} \rvert\lvert \vec{b} \rvert\cos\theta = \lvert \vec{c} \rvert^2$$
  $$9 + 25 + 30\cos\theta = 49 \implies 30\cos\theta = 15 \implies \cos\theta = \frac{1}{2} \implies \theta = \frac{\pi}{3}$$

#### Example 4 (Intermediate: Orthogonal Decomposition)
Split $\vec{v} = 3\hat{i} - \hat{j} + 4\hat{k}$ into $\vec{v}_1$ parallel to $\vec{u} = \hat{i} + \hat{j}$ and $\vec{v}_2$ perpendicular to $\vec{u}$.
- **Solution:**
  $$\vec{v}_1 = \frac{\vec{v}\cdot\vec{u}}{\lvert \vec{u} \rvert^2}\vec{u} = \frac{3 - 1 + 0}{1 + 1}(\hat{i} + \hat{j}) = \hat{i} + \hat{j}$$
  $$\vec{v}_2 = \vec{v} - \vec{v}_1 = (3\hat{i} - \hat{j} + 4\hat{k}) - (\hat{i} + \hat{j}) = 2\hat{i} - 2\hat{j} + 4\hat{k}$$
  Check orthogonality: $\vec{v}_2 \cdot \vec{u} = 2 - 2 + 0 = 0$.

#### Example 5 (JEE Main Level: Maximum Value via Cauchy–Schwarz)
Let $\vec{c} = \hat{i} - 4\hat{j} - 6\hat{k}$ and let $\vec{d}$ be any vector in the $yz$-plane with $\lvert \vec{d} \rvert = 2$. Find the maximum possible value of $(\vec{c}\cdot\vec{d})^2$.
- **Solution:**
  Write $\vec{d} = y\hat{j} + z\hat{k}$ with $y^2 + z^2 = 4$. Then $\vec{c}\cdot\vec{d} = -4y - 6z$.
  By Cauchy–Schwarz:
  $$(\vec{c}\cdot\vec{d})^2 = (4y + 6z)^2 \le (4^2 + 6^2)(y^2 + z^2) = (16 + 36)(4) = 52 \times 4 = 208$$
  Equality holds when $(y, z)$ is proportional to $(4, 6)$, i.e., $(y, z) = \pm\frac{2}{\sqrt{52}}(4, 6)$. Thus the maximum value is $208$.

### Try These (Topic 12.3)

1. **[Conceptual]** The dot product of $\vec{a} = 2\hat{i} - \hat{j} + 3\hat{k}$ and $\vec{b} = \hat{i} + 5\hat{j} + \hat{k}$ is:
   a) $-2$
   b) $0$
   c) $2$
   d) $10$

2. **[Conceptual]** For what value of $\lambda$ are the vectors $2\hat{i} + \lambda\hat{j} + \hat{k}$ and $4\hat{i} - 2\hat{j} - 2\hat{k}$ perpendicular?
   a) $2$
   b) $3$
   c) $4$
   d) $-3$

3. **[Conceptual]** The scalar projection of $\vec{a} = \hat{i} + 3\hat{j} + 7\hat{k}$ on $\vec{b} = 7\hat{i} - \hat{j} + 8\hat{k}$ is:
   a) $\dfrac{60}{\sqrt{114}}$
   b) $\dfrac{60}{\sqrt{59}}$
   c) $\dfrac{52}{\sqrt{114}}$
   d) $\dfrac{60}{114}$

4. **[Conceptual]** If $\hat{a}$ and $\hat{b}$ are unit vectors and $\lvert \hat{a} + \hat{b} \rvert = \sqrt{3}$, then the angle between $\hat{a}$ and $\hat{b}$ is:
   a) $\dfrac{\pi}{6}$
   b) $\dfrac{\pi}{4}$
   c) $\dfrac{\pi}{3}$
   d) $\dfrac{\pi}{2}$

5. **[Conceptual]** If $\vec{a}, \vec{b}, \vec{c}$ are unit vectors with $\vec{a} + \vec{b} + \vec{c} = \vec{0}$, then $\vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{c} + \vec{c}\cdot\vec{a}$ equals:
   a) $-\dfrac{3}{2}$
   b) $\dfrac{3}{2}$
   c) $-3$
   d) $0$

6. **[Conceptual]** The angle between $\vec{a} + \vec{b}$ and $\vec{a} - \vec{b}$ is $90^\circ$ whenever:
   a) $\vec{a} \perp \vec{b}$
   b) $\lvert \vec{a} \rvert = \lvert \vec{b} \rvert$
   c) $\vec{a} \parallel \vec{b}$
   d) $\lvert \vec{a} \rvert = 2\lvert \vec{b} \rvert$

7. **[Conceptual]** In an equilateral triangle $ABC$ with side $a$, the value of $\vec{AB}\cdot\vec{BC}$ is:
   a) $\dfrac{a^2}{2}$
   b) $-\dfrac{a^2}{2}$
   c) $a^2$
   d) $-\dfrac{\sqrt{3}a^2}{2}$

8. **[Conceptual]** If $\lvert \vec{a} \rvert = 2$, $\lvert \vec{b} \rvert = 3$, and $\vec{a}\cdot\vec{b} = 3$, then $\lvert \vec{a} - 2\vec{b} \rvert$ equals:
   a) $2\sqrt{7}$
   b) $\sqrt{34}$
   c) $4\sqrt{2}$
   d) $6$

9. **[Conceptual]** The vector projection of $2\hat{i} - \hat{j} + \hat{k}$ on $\hat{i} - 2\hat{j} + \hat{k}$ is:
   a) $\dfrac{5}{6}(\hat{i} - 2\hat{j} + \hat{k})$
   b) $\dfrac{1}{2}(\hat{i} - 2\hat{j} + \hat{k})$
   c) $\dfrac{5}{\sqrt{6}}(\hat{i} - 2\hat{j} + \hat{k})$
   d) $\dfrac{2}{3}(\hat{i} - 2\hat{j} + \hat{k})$

10. **[Conceptual]** If $\theta$ is the angle between two vectors $\vec{a}$ and $\vec{b}$, then $\vec{a}\cdot\vec{b} \ge 0$ only when:
    a) $0 < \theta < \dfrac{\pi}{2}$
    b) $0 \le \theta \le \dfrac{\pi}{2}$
    c) $0 < \theta < \pi$
    d) $\dfrac{\pi}{2} \le \theta \le \pi$

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Let $\vec{AB} = 2\hat{i} + 4\hat{j} - 5\hat{k}$ and $\vec{AD} = \hat{i} + 2\hat{j} + \lambda\hat{k}$, $\lambda \in \mathbb{R}$. Let the projection of the vector $\vec{v} = \hat{i} + \hat{j} + \hat{k}$ on the diagonal $\vec{AC}$ of the parallelogram $ABCD$ be of length one unit. If $\alpha, \beta$, where $\alpha > \beta$, are the roots of $\lambda^2 x^2 - 6\lambda x + 5 = 0$, then $2\alpha - \beta$ is equal to:
    a) $3$
    b) $4$
    c) $1$
    d) $6$

12. **[JEE Main 2025 Apr]** Consider two vectors $\vec{u} = 3\hat{i} - \hat{j}$ and $\vec{v} = 2\hat{i} + \hat{j} - \lambda\hat{k}$, $\lambda > 0$. The angle between them is $\cos^{-1}\!\left(\dfrac{\sqrt{5}}{2\sqrt{7}}\right)$. Let $\vec{v} = \vec{v}_1 + \vec{v}_2$, where $\vec{v}_1$ is parallel to $\vec{u}$ and $\vec{v}_2$ is perpendicular to $\vec{u}$. Then $\lvert \vec{v}_1 \rvert^2 + \lvert \vec{v}_2 \rvert^2$ is equal to:
    a) $23$
    b) $14$
    c) $25$
    d) $10$

13. **[JEE Main 2024 Apr — 04 Apr Shift 2]** For $\lambda > 0$, let $\theta$ be the angle between $\vec{a} = \hat{i} + \lambda\hat{j} - 3\hat{k}$ and $\vec{b} = 3\hat{i} - \hat{j} + 2\hat{k}$. If $\vec{a} + \vec{b}$ and $\vec{a} - \vec{b}$ are mutually perpendicular, then $(14\cos\theta)^2$ is equal to:
    a) $50$
    b) $40$
    c) $25$
    d) $20$

14. **[JEE Main 2024 Jan — 27 Jan Shift 1]** The least positive integral value of $\alpha$, for which the angle between the vectors $\alpha\hat{i} - 2\hat{j} + 2\hat{k}$ and $\alpha\hat{i} + 2\alpha\hat{j} - 2\hat{k}$ is acute, is:
    a) $3$
    b) $4$
    c) $5$
    d) $6$

15. **[JEE Main 2024 Apr — 08 Apr Shift 1]** The set of all $\alpha$, for which the vectors $\vec{a} = \alpha t\hat{i} + 6\hat{j} - 3\hat{k}$ and $\vec{b} = t\hat{i} - 2\hat{j} - 2\alpha t\hat{k}$ are inclined at an obtuse angle for all $t \in \mathbb{R}$, is:
    a) $\left(-\dfrac{4}{3}, 1\right)$
    b) $[0, 1)$
    c) $\left(-\dfrac{4}{3}, 0\right]$
    d) $(-2, 0]$

### Answer Key (Topic 12.3)
1. b
2. b
3. a
4. c
5. a
6. b
7. b
8. a
9. a
10. b
11. a
12. b
13. c
14. c
15. c

### Step-by-Step Solutions (Topic 12.3)
1. **b:** $\vec{a}\cdot\vec{b} = 2(1) + (-1)(5) + 3(1) = 2 - 5 + 3 = 0$.
2. **b:** Set dot product to $0$: $2(4) + \lambda(-2) + 1(-2) = 0 \implies 6 - 2\lambda = 0 \implies \lambda = 3$.
3. **a:** $\vec{a}\cdot\vec{b} = 7 - 3 + 56 = 60$, and $\lvert \vec{b} \rvert = \sqrt{49 + 1 + 64} = \sqrt{114}$. Projection $= \dfrac{60}{\sqrt{114}}$.
4. **c:** $\lvert \hat{a} + \hat{b} \rvert^2 = 1 + 1 + 2\cos\theta = 3 \implies \cos\theta = \dfrac{1}{2} \implies \theta = \dfrac{\pi}{3}$.
5. **a:** $0 = \lvert \vec{a} + \vec{b} + \vec{c} \rvert^2 = 3 + 2(\vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{c} + \vec{c}\cdot\vec{a}) \implies \vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{c} + \vec{c}\cdot\vec{a} = -\dfrac{3}{2}$.
6. **b:** $(\vec{a}+\vec{b})\cdot(\vec{a}-\vec{b}) = 0 \iff \lvert \vec{a} \rvert^2 - \lvert \vec{b} \rvert^2 = 0 \iff \lvert \vec{a} \rvert = \lvert \vec{b} \rvert$.
7. **b:** Shifting $\vec{AB}$ and $\vec{BC}$ tail-to-tail gives the exterior angle $180^\circ - 60^\circ = 120^\circ$. Thus $\vec{AB}\cdot\vec{BC} = a\cdot a\cdot\cos 120^\circ = -\dfrac{a^2}{2}$.
8. **a:** $\lvert \vec{a} - 2\vec{b} \rvert^2 = \lvert \vec{a} \rvert^2 + 4\lvert \vec{b} \rvert^2 - 4(\vec{a}\cdot\vec{b}) = 4 + 36 - 12 = 28$, so $\lvert \vec{a} - 2\vec{b} \rvert = \sqrt{28} = 2\sqrt{7}$.
9. **a:** $\vec{a}\cdot\vec{b} = 2 + 2 + 1 = 5$, $\lvert \vec{b} \rvert^2 = 1 + 4 + 1 = 6$. Vector projection $= \dfrac{5}{6}(\hat{i} - 2\hat{j} + \hat{k})$.
10. **b:** $\vec{a}\cdot\vec{b} = \lvert\vec{a}\rvert\lvert\vec{b}\rvert\cos\theta \ge 0 \iff \cos\theta \ge 0$ for $\theta \in [0, \pi]$, which gives $0 \le \theta \le \dfrac{\pi}{2}$.
11. **a:** Diagonal $\vec{AC} = \vec{AB} + \vec{AD} = 3\hat{i} + 6\hat{j} + (\lambda - 5)\hat{k}$. Projection length of $\vec{v} = \hat{i} + \hat{j} + \hat{k}$ on $\vec{AC}$ equals $1$:
    $$\frac{\lvert 3 + 6 + (\lambda - 5) \rvert}{\sqrt{9 + 36 + (\lambda - 5)^2}} = 1 \implies (\lambda + 4)^2 = 45 + (\lambda - 5)^2$$
    Expand: $\lambda^2 + 8\lambda + 16 = \lambda^2 - 10\lambda + 70 \implies 18\lambda = 54 \implies \lambda = 3$.
    Substitute into $\lambda^2 x^2 - 6\lambda x + 5 = 0$: $9x^2 - 18x + 5 = 0 \implies (3x - 5)(3x - 1) = 0$.
    So $\alpha = \dfrac{5}{3}$, $\beta = \dfrac{1}{3}$, and $2\alpha - \beta = \dfrac{10}{3} - \dfrac{1}{3} = 3$.
12. **b:** Compute $\vec{u}\cdot\vec{v} = 6 - 1 = 5$, $\lvert \vec{u} \rvert = \sqrt{10}$, $\lvert \vec{v} \rvert = \sqrt{5 + \lambda^2}$. Use $\cos\theta = \dfrac{\sqrt{5}}{2\sqrt{7}}$:
    $$\frac{5}{\sqrt{10}\sqrt{5 + \lambda^2}} = \frac{\sqrt{5}}{2\sqrt{7}} \implies \frac{25}{10(5 + \lambda^2)} = \frac{5}{28} \implies 5 + \lambda^2 = 14 \implies \lambda = 3$$
    Since $\vec{v} = \vec{v}_1 + \vec{v}_2$ with $\vec{v}_1 \perp \vec{v}_2$, we have $\vec{v}_1 \cdot \vec{v}_2 = 0$, so $\lvert \vec{v}_1 \rvert^2 + \lvert \vec{v}_2 \rvert^2 = \lvert \vec{v} \rvert^2 = 5 + 9 = 14$.
13. **c:** Because $(\vec{a}+\vec{b}) \perp (\vec{a}-\vec{b})$, we get $\lvert \vec{a} \rvert^2 = \lvert \vec{b} \rvert^2$:
    $$1 + \lambda^2 + 9 = 9 + 1 + 4 \implies \lambda^2 = 4 \implies \lambda = 2 \quad (\lambda > 0)$$
    Now $\vec{a}\cdot\vec{b} = 3 - \lambda - 6 = 3 - 2 - 6 = -5$, and $\lvert \vec{a} \rvert = \lvert \vec{b} \rvert = \sqrt{14}$.
    Thus $\cos\theta = \dfrac{-5}{14} \implies 14\cos\theta = -5 \implies (14\cos\theta)^2 = 25$.
14. **c:** For an acute angle, the dot product must be strictly positive:
    $$\alpha^2 - 4\alpha - 4 > 0 \implies (\alpha - 2)^2 > 8 \implies \alpha > 2 + 2\sqrt{2} \text{ or } \alpha < 2 - 2\sqrt{2}$$
    Since $2 + 2\sqrt{2} \approx 4.83$, the least positive integral value is $\alpha = 5$.
15. **c:** For an obtuse angle for all $t \in \mathbb{R}$, we need $\vec{a}\cdot\vec{b} < 0$ for all $t \in \mathbb{R}$:
    $$\alpha t^2 + 6\alpha t - 12 < 0 \quad \forall t \in \mathbb{R}$$
    - Case $\alpha = 0$: gives $-12 < 0$, which is true for all $t \in \mathbb{R}$. So $\alpha = 0$ is included!
    - Case $\alpha \neq 0$: we need leading coefficient $\alpha < 0$ and discriminant $D < 0$:
      $$D = (6\alpha)^2 - 4(\alpha)(-12) = 12\alpha(3\alpha + 4) < 0 \implies -\frac{4}{3} < \alpha < 0$$
    Combining both cases gives $\alpha \in \left(-\dfrac{4}{3}, 0\right]$.


---

## Topic 12.4: Vector (Cross) Product, Right-Hand Rule, Determinant Form and Area

### Full Detailed Explanation

#### Everyday Intuition
When you open a tight jar lid or spin a bicycle pedal with a wrench, pushing straight *along* the wrench handle does zero turning. You turn the bolt most effectively when you push **perpendicular** to the wrench. The turning effect (torque) has a size given by $rF\sin\theta$ and a direction pointing straight *out* along the screw axis (the direction the bolt moves inward or outward). That operation—combining two vectors in 3D space to produce a **new vector perpendicular to both**—is the **vector (cross) product** $\vec{a} \times \vec{b}$.

#### Step-by-Step Concept Mechanism
For two non-zero vectors $\vec{a}$ and $\vec{b}$ with angle $\theta \in [0, \pi]$ between them:

1. **Geometric definition:**
   $$\vec{a} \times \vec{b} = \bigl(\lvert \vec{a} \rvert \lvert \vec{b} \rvert \sin\theta\bigr)\hat{n}$$
   Here $\hat{n}$ is the **unit vector perpendicular to both $\vec{a}$ and $\vec{b}$** chosen by the **right-hand thumb rule**: curl the fingers of your right hand from $\vec{a}$ to $\vec{b}$ through the smaller angle $\theta$; your thumb points in the direction of $\hat{n}$.
2. **Order matters! (Anti-commutative):** Curling from $\vec{b}$ to $\vec{a}$ flips your thumb opposite:
   $$\vec{b} \times \vec{a} = -(\vec{a} \times \vec{b})$$
   Also, $\vec{a} \times \vec{a} = \vec{0}$ because $\sin 0^\circ = 0$.
3. **Collinearity test:** For non-zero $\vec{a}, \vec{b}$:
   $$\vec{a} \times \vec{b} = \vec{0} \iff \sin\theta = 0 \iff \theta = 0 \text{ or } \pi \iff \vec{a} \parallel \vec{b}$$
4. **Cyclic cross products of $\hat{i}, \hat{j}, \hat{k}$:**
   - Self products: $\hat{i}\times\hat{i} = \hat{j}\times\hat{j} = \hat{k}\times\hat{k} = \vec{0}$.
   - Cyclic forward ($\hat{i} \to \hat{j} \to \hat{k} \to \hat{i}$): $\hat{i}\times\hat{j} = \hat{k}$, $\hat{j}\times\hat{k} = \hat{i}$, $\hat{k}\times\hat{i} = \hat{j}$.
   - Reverse: $\hat{j}\times\hat{i} = -\hat{k}$, $\hat{k}\times\hat{j} = -\hat{i}$, $\hat{i}\times\hat{k} = -\hat{j}$.
5. **Determinant formula:** Expanding $(a_1\hat{i} + a_2\hat{j} + a_3\hat{k}) \times (b_1\hat{i} + b_2\hat{j} + b_3\hat{k})$ produces the compact $3\times 3$ determinant:
   $$\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix} = (a_2 b_3 - a_3 b_2)\hat{i} - (a_1 b_3 - a_3 b_1)\hat{j} + (a_1 b_2 - a_2 b_1)\hat{k}$$
6. **Geometric Area Formulas:** Because the height of a parallelogram with adjacent sides $\vec{a}$ and $\vec{b}$ is $\lvert \vec{b} \rvert \sin\theta$:
   - **Area of parallelogram** with adjacent sides $\vec{a}, \vec{b}$: $\lvert \vec{a} \times \vec{b} \rvert$.
   - **Area of triangle $ABC$**: $\dfrac{1}{2}\lvert \vec{AB} \times \vec{AC} \rvert$.
   - **Area of any convex quadrilateral** with diagonals $\vec{d}_1, \vec{d}_2$: $\dfrac{1}{2}\lvert \vec{d}_1 \times \vec{d}_2 \rvert$ (this works for parallelograms too!).
7. **Unit vectors perpendicular to both $\vec{a}$ and $\vec{b}$:**
   $$\hat{n} = \pm\frac{\vec{a} \times \vec{b}}{\lvert \vec{a} \times \vec{b} \rvert}$$
   (assuming $\vec{a}$ and $\vec{b}$ are non-collinear).

<svg viewBox="0 0 640 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrV124B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrV124G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrV124R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="257" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Cross Product a &#x00D7; b: Normal Direction &amp; Parallelogram Area</text>
  <!-- Parallelogram base in perspective -->
  <polygon points="105,195 295,195 360,135 170,135" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.4" stroke-dasharray="4,3"/>
  <!-- Adjacent vectors a and b -->
  <line x1="105" y1="195" x2="292" y2="195" stroke="#2563EB" stroke-width="2.6" marker-end="url(#arrV124B)"/>
  <line x1="105" y1="195" x2="168" y2="137" stroke="#0F9D58" stroke-width="2.6" marker-end="url(#arrV124G)"/>
  <!-- Normal cross product vector -->
  <line x1="105" y1="195" x2="105" y2="62" stroke="#DC2626" stroke-width="2.8" marker-end="url(#arrV124R)"/>
  <!-- Right-angle markers -->
  <polyline points="105,181 119,181 119,195" fill="none" stroke="#DC2626" stroke-width="1.2"/>
  <!-- Labels -->
  <circle cx="105" cy="195" r="3.5" fill="#B8860B"/>
  <text x="200" y="216" text-anchor="middle" font-size="13" font-weight="bold" fill="#2563EB">a</text>
  <text x="122" y="156" font-size="13" font-weight="bold" fill="#0F9D58">b</text>
  <text x="115" y="72" font-size="12" font-weight="bold" fill="#DC2626">a &#x00D7; b (&#x22A5; to both)</text>
  <text x="232" y="170" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F9D58">Area = |a &#x00D7; b|</text>
  <path d="M 142 195 A 36 36 0 0 0 131 171" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <text x="148" y="182" font-size="11" font-weight="bold" fill="#B8860B">&#x03B8;</text>
  <!-- Opposite vector dashed -->
  <line x1="105" y1="195" x2="105" y2="238" stroke="#64748B" stroke-width="1.6" stroke-dasharray="4,3"/>
  <text x="114" y="241" font-size="10.5" fill="#64748B">b &#x00D7; a = -(a &#x00D7; b)</text>
  <!-- Cyclic circle on right -->
  <rect x="424" y="52" width="198" height="190" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="523" y="74" text-anchor="middle" font-size="12" font-weight="bold" fill="#B8860B">Cyclic Rule (+ / -)</text>
  <circle cx="523" cy="148" r="46" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,3"/>
  <circle cx="523" cy="102" r="14" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.8"/>
  <text x="523" y="107" text-anchor="middle" font-size="13" font-weight="bold" fill="#2563EB">i</text>
  <circle cx="563" cy="171" r="14" fill="#FFFFFF" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="563" y="176" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F9D58">j</text>
  <circle cx="483" cy="171" r="14" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.8"/>
  <text x="483" y="176" text-anchor="middle" font-size="13" font-weight="bold" fill="#DC2626">k</text>
  <text x="523" y="218" text-anchor="middle" font-size="10.5" fill="currentColor">Clockwise: i&#x00D7;j = k, j&#x00D7;k = i, k&#x00D7;i = j</text>
  <text x="523" y="233" text-anchor="middle" font-size="10.5" fill="#DC2626">Anti-clockwise: flip sign (-)</text>
</svg>

#### Formulas, Symbols & Conditions
- $\vec{a} \times \vec{b} = (\lvert \vec{a} \rvert \lvert \vec{b} \rvert \sin\theta)\hat{n}$
  - $\theta \in [0, \pi]$: angle between $\vec{a}$ and $\vec{b}$.
  - $\hat{n}$: unit vector perpendicular to the plane of $\vec{a}$ and $\vec{b}$ by the right-hand rule.
- $\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$ (NOT commutative; also NOT associative!).
- Distributive: $\vec{a} \times (\vec{b} + \vec{c}) = \vec{a} \times \vec{b} + \vec{a} \times \vec{c}$.
- Area formulas:
  - Parallelogram with adjacent sides $\vec{a}, \vec{b}$: $\lvert \vec{a} \times \vec{b} \rvert$.
  - Triangle with adjacent sides $\vec{a}, \vec{b}$: $\dfrac{1}{2}\lvert \vec{a} \times \vec{b} \rvert$.
  - Quadrilateral (or parallelogram) with diagonals $\vec{d}_1, \vec{d}_2$: $\dfrac{1}{2}\lvert \vec{d}_1 \times \vec{d}_2 \rvert$.
- Perpendicularity bonus: $(\vec{a} \times \vec{b}) \cdot \vec{a} = 0$ and $(\vec{a} \times \vec{b}) \cdot \vec{b} = 0$ always.
- $\vec{a} \times \vec{b} = \vec{a} \times \vec{c} \iff \vec{a} \times (\vec{b} - \vec{c}) = \vec{0} \iff \vec{b} - \vec{c} = \lambda\vec{a}$ (for $\vec{a} \neq \vec{0}$).

#### Common Mistakes & Traps
- **Forgetting the minus sign on the $\hat{j}$ cofactor:** In the $3\times 3$ determinant, the middle term is $-(a_1 b_3 - a_3 b_1)\hat{j} = (a_3 b_1 - a_1 b_3)\hat{j}$.
- **Missing the factor $\dfrac{1}{2}$ when given diagonals:** For adjacent sides of a parallelogram, Area $= \lvert \vec{a} \times \vec{b} \rvert$; for **diagonals**, Area $= \dfrac{1}{2}\lvert \vec{d}_1 \times \vec{d}_2 \rvert$!
- **Forgetting $\pm$ on "a unit vector perpendicular to both $\vec{a}$ and $\vec{b}$":** There are always **two** opposite unit normals, $+\hat{n}$ and $-\hat{n}$. Use any given angle condition to select the right sign.
- **Wrong order in $\vec{a} \times \vec{b} = \vec{c} \times \vec{b}$:** Rearrange to $(\vec{a} - \vec{c}) \times \vec{b} = \vec{0} \implies \vec{a} = \vec{c} + \lambda\vec{b}$ (NEVER cancel $\vec{b}$ to write $\vec{a} = \vec{c}$!).
- **Assuming associativity:** $(\hat{i}\times\hat{i})\times\hat{j} = \vec{0}$, whereas $\hat{i}\times(\hat{i}\times\hat{j}) = \hat{i}\times\hat{k} = -\hat{j}$.

#### JEE Main Speed Shortcuts
- **Linear cross-product expansion:** $(p\vec{a} + q\vec{b}) \times (r\vec{a} + s\vec{b}) = (ps - qr)(\vec{a} \times \vec{b})$ immediately (just a $2\times 2$ determinant!).
- **Instant Pythagoras with cross product:** Since $(\vec{b}\times\vec{a}) \perp \vec{b}$, we always have $\lvert (\vec{b}\times\vec{a}) \pm \vec{b} \rvert^2 = \lvert \vec{b}\times\vec{a} \rvert^2 + \lvert \vec{b} \rvert^2$.
- **Quick sign check on cross product:** After computing $\vec{c} = \vec{a}\times\vec{b}$, spend 2 seconds checking $\vec{c}\cdot\vec{a} = 0$ and $\vec{c}\cdot\vec{b} = 0$. It catches 99% of arithmetic errors!
- **Area of triangle with position vectors $\vec{a}, \vec{b}, \vec{c}$:** $\dfrac{1}{2}\lvert \vec{a}\times\vec{b} + \vec{b}\times\vec{c} + \vec{c}\times\vec{a} \rvert$; vanishes iff $A, B, C$ are collinear.

### Solved Examples (Topic 12.4)

#### Example 1 (Basic: Determinant Cross Product & Check)
Find $\vec{a} \times \vec{b}$ and $\lvert \vec{a} \times \vec{b} \rvert$ for $\vec{a} = 2\hat{i} + \hat{j} + 3\hat{k}$ and $\vec{b} = 3\hat{i} + 5\hat{j} - 2\hat{k}$.
- **Solution:**
  $$\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 1 & 3 \\ 3 & 5 & -2 \end{vmatrix} = (-2 - 15)\hat{i} - (-4 - 9)\hat{j} + (10 - 3)\hat{k} = -17\hat{i} + 13\hat{j} + 7\hat{k}$$
  Check: $\vec{a}\cdot(\vec{a}\times\vec{b}) = -34 + 13 + 21 = 0$.
  Magnitude: $\lvert \vec{a} \times \vec{b} \rvert = \sqrt{289 + 169 + 49} = \sqrt{507}$.

#### Example 2 (Basic-Intermediate: Area of a Triangle)
Find the area of $\triangle ABC$ with vertices $A(1, 1, 2)$, $B(2, 3, 5)$, and $C(1, 5, 5)$.
- **Solution:**
  Compute two sides starting from $A$:
  $$\vec{AB} = \hat{i} + 2\hat{j} + 3\hat{k}, \qquad \vec{AC} = 0\hat{i} + 4\hat{j} + 3\hat{k}$$
  $$\vec{AB} \times \vec{AC} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 2 & 3 \\ 0 & 4 & 3 \end{vmatrix} = (6 - 12)\hat{i} - (3 - 0)\hat{j} + (4 - 0)\hat{k} = -6\hat{i} - 3\hat{j} + 4\hat{k}$$
  Area $= \dfrac{1}{2}\sqrt{36 + 9 + 16} = \dfrac{\sqrt{61}}{2}$ sq. units.

#### Example 3 (Intermediate: Unit Vector Perpendicular to Two Vectors)
Find a unit vector perpendicular to both $\vec{a} = \hat{i} + \hat{j} + \hat{k}$ and $\vec{b} = \hat{i} + 2\hat{j} + 3\hat{k}$ that has a positive $\hat{i}$-component.
- **Solution:**
  $$\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 1 & 1 \\ 1 & 2 & 3 \end{vmatrix} = (3 - 2)\hat{i} - (3 - 1)\hat{j} + (2 - 1)\hat{k} = \hat{i} - 2\hat{j} + \hat{k}$$
  Its magnitude is $\sqrt{1 + 4 + 1} = \sqrt{6}$. Since its $\hat{i}$-component is $+1 > 0$, we choose the $+$ sign:
  $$\hat{n} = \frac{\hat{i} - 2\hat{j} + \hat{k}}{\sqrt{6}}$$

#### Example 4 (Intermediate: Simplifying Cross-Product Expressions)
Evaluate $(3\vec{a} - 5\vec{b}) \times (2\vec{a} + 7\vec{b})$ in terms of $\vec{a} \times \vec{b}$.
- **Solution:**
  Use the $2\times 2$ determinant shortcut $(ps - qr)(\vec{a}\times\vec{b})$:
  $$\bigl(3(7) - (-5)(2)\bigr)(\vec{a} \times \vec{b}) = (21 + 10)(\vec{a} \times \vec{b}) = 31(\vec{a} \times \vec{b})$$

#### Example 5 (JEE Main Level: Solving $\vec{d} \times \vec{b} = \vec{c} \times \vec{b}$)
Let $\vec{a} = \hat{i} + 4\hat{j} + 2\hat{k}$, $\vec{b} = 3\hat{i} - 2\hat{j} + 7\hat{k}$, $\vec{c} = 2\hat{i} - \hat{j} + 4\hat{k}$. Find $\vec{d}$ such that $\vec{d} \times \vec{b} = \vec{c} \times \vec{b}$ and $\vec{d} \cdot \vec{a} = 24$.
- **Solution:**
  Rewrite as $(\vec{d} - \vec{c}) \times \vec{b} = \vec{0} \implies \vec{d} = \vec{c} + \lambda\vec{b}$.
  Take dot product with $\vec{a}$:
  $$\vec{c}\cdot\vec{a} + \lambda(\vec{b}\cdot\vec{a}) = 24 \implies (2 - 4 + 8) + \lambda(3 - 8 + 14) = 24 \implies 6 + 9\lambda = 24 \implies \lambda = 2$$
  Therefore $\vec{d} = \vec{c} + 2\vec{b} = (2 + 6)\hat{i} + (-1 - 4)\hat{j} + (4 + 14)\hat{k} = 8\hat{i} - 5\hat{j} + 18\hat{k}$.

### Try These (Topic 12.4)

1. **[Conceptual]** The value of $\hat{i}\cdot(\hat{j}\times\hat{k}) + \hat{j}\cdot(\hat{i}\times\hat{k}) + \hat{k}\cdot(\hat{i}\times\hat{j})$ is:
   a) $0$
   b) $-1$
   c) $1$
   d) $3$

2. **[Conceptual]** If $\lvert \vec{a} \rvert = 8$, $\lvert \vec{b} \rvert = 3$, and $\lvert \vec{a} \times \vec{b} \rvert = 12$, then the acute angle between $\vec{a}$ and $\vec{b}$ is:
   a) $\dfrac{\pi}{6}$
   b) $\dfrac{\pi}{4}$
   c) $\dfrac{\pi}{3}$
   d) $\dfrac{\pi}{2}$

3. **[Conceptual]** The area of the parallelogram with adjacent sides $\vec{a} = \hat{i} - \hat{j} + 3\hat{k}$ and $\vec{b} = 2\hat{i} - 7\hat{j} + \hat{k}$ is:
   a) $15\sqrt{2}$
   b) $\dfrac{15\sqrt{2}}{2}$
   c) $15$
   d) $30$

4. **[Conceptual]** If $\vec{a} = 2\hat{i} + 6\hat{j} + 27\hat{k}$ and $\vec{b} = \hat{i} + \lambda\hat{j} + \mu\hat{k}$ satisfy $\vec{a} \times \vec{b} = \vec{0}$, then $(\lambda, \mu)$ is:
   a) $\left(3, \dfrac{27}{2}\right)$
   b) $(3, 27)$
   c) $(6, 27)$
   d) $\left(2, \dfrac{27}{2}\right)$

5. **[Conceptual]** The vector $\vec{a} \times \vec{b}$ is equal to $\vec{0}$ for non-zero $\vec{a}, \vec{b}$ if and only if:
   a) $\vec{a} \perp \vec{b}$
   b) $\vec{a} \parallel \vec{b}$
   c) $\lvert \vec{a} \rvert = \lvert \vec{b} \rvert$
   d) $\theta = \dfrac{\pi}{4}$

6. **[Conceptual]** The simplified value of $(\vec{a} - \vec{b}) \times (\vec{a} + \vec{b})$ is:
   a) $\vec{0}$
   b) $\vec{a} \times \vec{b}$
   c) $2(\vec{a} \times \vec{b})$
   d) $-2(\vec{a} \times \vec{b})$

7. **[Conceptual]** The magnitude of $(2\hat{i} + \hat{j}) \times (3\hat{j} - \hat{k})$ is:
   a) $\sqrt{35}$
   b) $\sqrt{41}$
   c) $\sqrt{29}$
   d) $\sqrt{14}$

8. **[Conceptual]** The area of a triangle with adjacent side vectors $\vec{a} = 3\hat{i} + 4\hat{j}$ and $\vec{b} = -5\hat{i} + 7\hat{j}$ is:
   a) $41$
   b) $\dfrac{41}{2}$
   c) $\dfrac{1}{2}$
   d) $21$

9. **[Conceptual]** If $\lvert \vec{a} \rvert = 3$, $\lvert \vec{b} \rvert = 4$, and $\vec{a} \perp \vec{b}$, then $\lvert \vec{a} \times \vec{b} \rvert$ is:
   a) $0$
   b) $7$
   c) $12$
   d) $24$

10. **[Conceptual]** If $\vec{c} = \vec{a} \times \vec{b}$ with $\vec{a}, \vec{b}$ non-collinear, which statement is ALWAYS true?
    a) $\vec{c}\cdot\vec{a} = \lvert\vec{a}\rvert^2$
    b) $\vec{c}\cdot(\vec{a} + \vec{b}) = 0$
    c) $\vec{c} \times \vec{a} = \vec{0}$
    d) $\lvert \vec{c} \rvert = \vec{a}\cdot\vec{b}$

11. **[JEE Main 2023 Apr — 13 Apr Shift 2]** Let $\lvert \vec{a} \rvert = 2$, $\lvert \vec{b} \rvert = 3$, and the angle between $\vec{a}$ and $\vec{b}$ be $\dfrac{\pi}{4}$. Then $\lvert (\vec{a} + 2\vec{b}) \times (2\vec{a} - 3\vec{b}) \rvert^2$ is equal to:
    a) $441$
    b) $482$
    c) $841$
    d) $882$

12. **[JEE Main 2024 Jan — 30 Jan Shift 1]** Let $A(2, 3, 5)$ and $C(-3, 4, -2)$ be opposite vertices of a parallelogram $ABCD$. If the diagonal $\vec{BD} = \hat{i} + 2\hat{j} + 3\hat{k}$, then the area of the parallelogram is equal to:
    a) $\dfrac{1}{2}\sqrt{410}$
    b) $\dfrac{1}{2}\sqrt{474}$
    c) $\dfrac{1}{2}\sqrt{586}$
    d) $\dfrac{1}{2}\sqrt{306}$

13. **[JEE Main 2024 Apr — 09 Apr Shift 1]** Let $\vec{OA} = 2\vec{a}$, $\vec{OB} = 6\vec{a} + 5\vec{b}$, and $\vec{OC} = 3\vec{b}$, where $O$ is the origin. If the area of the parallelogram with adjacent sides $\vec{OA}$ and $\vec{OC}$ is $15$ sq. units, then the area (in sq. units) of the quadrilateral $OABC$ is equal to:
    a) $32$
    b) $40$
    c) $38$
    d) $35$

14. **[JEE Main 2024 Jan — 30 Jan Shift 2]** Let $\vec{a}$ and $\vec{b}$ be two vectors such that $\lvert \vec{b} \rvert = 1$ and $\lvert \vec{b} \times \vec{a} \rvert = 2$. Then $\lvert (\vec{b} \times \vec{a}) - \vec{b} \rvert^2$ is equal to:
    a) $3$
    b) $5$
    c) $1$
    d) $4$

15. **[JEE Main 2025 Jan]** Let $\hat{a}$ be a unit vector perpendicular to the vectors $\vec{b} = \hat{i} - 2\hat{j} + 3\hat{k}$ and $\vec{c} = 2\hat{i} + 3\hat{j} - \hat{k}$, and making an angle of $\cos^{-1}\!\left(-\dfrac{1}{3}\right)$ with $\hat{i} + \hat{j} + \hat{k}$. If $\hat{a}$ makes an angle of $\dfrac{\pi}{3}$ with $\hat{i} + \alpha\hat{j} + \hat{k}$, then the value of $\alpha$ is:
    a) $\sqrt{6}$
    b) $-\sqrt{6}$
    c) $-\sqrt{3}$
    d) $\sqrt{3}$

### Answer Key (Topic 12.4)
1. c
2. a
3. a
4. a
5. b
6. c
7. b
8. b
9. c
10. b
11. d
12. b
13. d
14. b
15. b

### Step-by-Step Solutions (Topic 12.4)
1. **c:** $\hat{j}\times\hat{k} = \hat{i} \implies \hat{i}\cdot\hat{i} = 1$; $\hat{i}\times\hat{k} = -\hat{j} \implies \hat{j}\cdot(-\hat{j}) = -1$; $\hat{i}\times\hat{j} = \hat{k} \implies \hat{k}\cdot\hat{k} = 1$. Total $= 1 - 1 + 1 = 1$.
2. **a:** $\sin\theta = \dfrac{\lvert \vec{a} \times \vec{b} \rvert}{\lvert \vec{a} \rvert \lvert \vec{b} \rvert} = \dfrac{12}{8 \times 3} = \dfrac{1}{2}$, so the acute angle is $\theta = \dfrac{\pi}{6}$.
3. **a:** $\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -1 & 3 \\ 2 & -7 & 1 \end{vmatrix} = (-1 + 21)\hat{i} - (1 - 6)\hat{j} + (-7 + 2)\hat{k} = 20\hat{i} + 5\hat{j} - 5\hat{k}$.
   Area $= \sqrt{400 + 25 + 25} = \sqrt{450} = 15\sqrt{2}$.
4. **a:** $\vec{a} \times \vec{b} = \vec{0}$ implies proportional components: $\dfrac{2}{1} = \dfrac{6}{\lambda} = \dfrac{27}{\mu} \implies \lambda = 3,\ \mu = \dfrac{27}{2}$.
5. **b:** $\lvert \vec{a}\rvert\lvert\vec{b}\rvert\sin\theta = 0$ with non-zero vectors gives $\sin\theta = 0 \implies \theta = 0$ or $\pi$, so $\vec{a} \parallel \vec{b}$.
6. **c:** $(\vec{a} - \vec{b}) \times (\vec{a} + \vec{b}) = \vec{a}\times\vec{a} + \vec{a}\times\vec{b} - \vec{b}\times\vec{a} - \vec{b}\times\vec{b} = 2(\vec{a} \times \vec{b})$.
7. **b:** $\begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 1 & 0 \\ 0 & 3 & -1 \end{vmatrix} = -\hat{i} + 2\hat{j} + 6\hat{k}$. Magnitude $= \sqrt{1 + 4 + 36} = \sqrt{41}$.
8. **b:** $(3\hat{i} + 4\hat{j}) \times (-5\hat{i} + 7\hat{j}) = (21 - (-20))\hat{k} = 41\hat{k}$. Triangle area $= \dfrac{1}{2}(41) = \dfrac{41}{2}$.
9. **c:** Since $\theta = 90^\circ$, $\sin 90^\circ = 1$, so $\lvert \vec{a} \times \vec{b} \rvert = 3 \times 4 \times 1 = 12$.
10. **b:** Since $\vec{c}$ is perpendicular to both $\vec{a}$ and $\vec{b}$, we have $\vec{c}\cdot(\vec{a} + \vec{b}) = \vec{c}\cdot\vec{a} + \vec{c}\cdot\vec{b} = 0 + 0 = 0$.
11. **d:** Expand using the $2\times 2$ determinant rule:
    $$(\vec{a} + 2\vec{b}) \times (2\vec{a} - 3\vec{b}) = \bigl(1(-3) - 2(2)\bigr)(\vec{a} \times \vec{b}) = -7(\vec{a} \times \vec{b})$$
    Square its magnitude:
    $$\lvert -7(\vec{a} \times \vec{b}) \rvert^2 = 49\lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2 \sin^2\frac{\pi}{4} = 49 \times 4 \times 9 \times \frac{1}{2} = 49 \times 18 = 882$$
12. **b:** First diagonal: $\vec{AC} = (-3 - 2)\hat{i} + (4 - 3)\hat{j} + (-2 - 5)\hat{k} = -5\hat{i} + \hat{j} - 7\hat{k}$.
    Second diagonal: $\vec{BD} = \hat{i} + 2\hat{j} + 3\hat{k}$.
    $$\vec{AC} \times \vec{BD} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ -5 & 1 & -7 \\ 1 & 2 & 3 \end{vmatrix} = (3 + 14)\hat{i} - (-15 + 7)\hat{j} + (-10 - 1)\hat{k} = 17\hat{i} + 8\hat{j} - 11\hat{k}$$
    Area $= \dfrac{1}{2}\lvert \vec{AC} \times \vec{BD} \rvert = \dfrac{1}{2}\sqrt{289 + 64 + 121} = \dfrac{1}{2}\sqrt{474}$.
13. **d:** Given area of parallelogram with adjacent sides $\vec{OA} = 2\vec{a}$ and $\vec{OC} = 3\vec{b}$ is $15$:
    $$\lvert 2\vec{a} \times 3\vec{b} \rvert = 6\lvert \vec{a} \times \vec{b} \rvert = 15 \implies \lvert \vec{a} \times \vec{b} \rvert = \frac{5}{2}$$
    The diagonals of quadrilateral $OABC$ are $\vec{OB} = 6\vec{a} + 5\vec{b}$ and $\vec{AC} = \vec{OC} - \vec{OA} = 3\vec{b} - 2\vec{a}$.
    $$\text{Area}(OABC) = \frac{1}{2}\lvert \vec{OB} \times \vec{AC} \rvert = \frac{1}{2}\lvert (6\vec{a} + 5\vec{b}) \times (-2\vec{a} + 3\vec{b}) \rvert = \frac{1}{2}\lvert (18 - (-10))(\vec{a} \times \vec{b}) \rvert = 14\lvert \vec{a} \times \vec{b} \rvert$$
    Substitute $\lvert \vec{a} \times \vec{b} \rvert = \dfrac{5}{2}$: $\text{Area}(OABC) = 14 \times \dfrac{5}{2} = 35$ sq. units.
14. **b:** Because $\vec{b} \times \vec{a}$ is perpendicular to $\vec{b}$, their dot product is $0$:
    $$\lvert (\vec{b} \times \vec{a}) - \vec{b} \rvert^2 = \lvert \vec{b} \times \vec{a} \rvert^2 + \lvert \vec{b} \rvert^2 - 0 = 2^2 + 1^2 = 5$$
15. **b:** Compute $\vec{b} \times \vec{c}$:
    $$\vec{b} \times \vec{c} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -2 & 3 \\ 2 & 3 & -1 \end{vmatrix} = (2 - 9)\hat{i} - (-1 - 6)\hat{j} + (3 + 4)\hat{k} = -7\hat{i} + 7\hat{j} + 7\hat{k}$$
    So $\hat{a} = \pm\dfrac{-\hat{i} + \hat{j} + \hat{k}}{\sqrt{3}}$.
    Take dot product with $\vec{u} = \hat{i} + \hat{j} + \hat{k}$ (magnitude $\sqrt{3}$):
    $$\cos\theta = \frac{\hat{a}\cdot\vec{u}}{\sqrt{3}} = \pm\frac{-1 + 1 + 1}{3} = \pm\frac{1}{3}$$
    To match $\cos\theta = -\dfrac{1}{3}$, choose the negative sign: $\hat{a} = \dfrac{\hat{i} - \hat{j} - \hat{k}}{\sqrt{3}}$.
    Now use the angle $\dfrac{\pi}{3}$ with $\vec{w} = \hat{i} + \alpha\hat{j} + \hat{k}$:
    $$\cos\frac{\pi}{3} = \frac{1 - \alpha - 1}{\sqrt{3}\sqrt{\alpha^2 + 2}} \implies \frac{1}{2} = \frac{-\alpha}{\sqrt{3(\alpha^2 + 2)}}$$
    This requires $\alpha < 0$. Square both sides: $3(\alpha^2 + 2) = 4\alpha^2 \implies \alpha^2 = 6 \implies \alpha = -\sqrt{6}$.


---

## Topic 12.5: Lagrange's Identity, Vector Equations and Linear Combinations

### Full Detailed Explanation

#### Everyday Intuition
Think of two gears working together on a machine shaft: the dot product measures how much two vectors *align* ($\cos\theta$), while the cross product measures how much they *stand perpendicular* ($\sin\theta$). Just as $\sin^2\theta + \cos^2\theta = 1$ lets you instantly find $\sin\theta$ from $\cos\theta$ without drawing a triangle, **Lagrange's identity** links $\lvert \vec{a} \times \vec{b} \rvert^2$ directly to $\vec{a} \cdot \vec{b}$ without ever computing a $3\times 3$ determinant! Meanwhile, **vector equations** like $\vec{r} \times \vec{b} = \vec{c} \times \vec{b}$ work like solving a puzzle using parallel directions: instead of brute-forcing $x, y, z$, you immediately deduce $\vec{r} = \vec{c} + \lambda\vec{b}$ and find one single number $\lambda$ using a dot product!

#### Step-by-Step Concept Mechanism
1. **Lagrange's Identity (connecting Dot and Cross products):**
   Start with the Class 10 identity $\sin^2\theta + \cos^2\theta = 1$ and multiply both sides by $\lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2$:
   $$\lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2 \sin^2\theta + \lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2 \cos^2\theta = \lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2$$
   Replace the two terms by their vector names:
   $$\lvert \vec{a} \times \vec{b} \rvert^2 + (\vec{a} \cdot \vec{b})^2 = \lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2$$
   Use this whenever a question gives magnitudes and a dot product and asks for $\lvert \vec{a} \times \vec{b} \rvert^2$ (or vice versa). Notice that $\lvert \vec{a} \times \hat{k} \rvert^2 = a_1^2 + a_2^2$ immediately!
2. **Solving $\vec{r} \times \vec{b} = \vec{c} \times \vec{b}$ with a dot condition $\vec{r} \cdot \vec{a} = k$:**
   - **Step 1:** Move everything to the left: $(\vec{r} - \vec{c}) \times \vec{b} = \vec{0}$.
   - **Step 2:** Since a zero cross product means parallel vectors (for $\vec{b} \neq \vec{0}$), write $\vec{r} - \vec{c} = \lambda\vec{b}$, so $\vec{r} = \vec{c} + \lambda\vec{b}$.
   - **Step 3:** Dot both sides with $\vec{a}$: $\vec{c}\cdot\vec{a} + \lambda(\vec{b}\cdot\vec{a}) = k$. Solve for the single scalar $\lambda = \dfrac{k - \vec{c}\cdot\vec{a}}{\vec{b}\cdot\vec{a}}$ (valid if $\vec{b}\cdot\vec{a} \neq 0$).
   - **Step 4:** Plug $\lambda$ back into $\vec{r} = \vec{c} + \lambda\vec{b}$. No $3\times 3$ linear system needed!
3. **Solving $p(\vec{a} \times \vec{c}) + q(\vec{b} \times \vec{c}) = \vec{0}$:**
   Factor $\vec{c}$ on the right using distributivity: $(p\vec{a} + q\vec{b}) \times \vec{c} = \vec{0}$.
   So $\vec{c} = \lambda(p\vec{a} + q\vec{b})$ immediately (provided $p\vec{a} + q\vec{b} \neq \vec{0}$). Watch the sign if one term is written as $\vec{c} \times \vec{a}$: rewrite $\vec{c} \times \vec{a} = -(\vec{a} \times \vec{c})$ first!
4. **Vector in the plane of $\vec{a}$ and $\vec{b}$ (Linear Combination):**
   Any vector $\vec{v}$ lying in the same plane as two non-collinear vectors $\vec{a}$ and $\vec{b}$ can be written **uniquely** as:
   $$\vec{v} = \lambda\vec{a} + \mu\vec{b} \qquad (\lambda, \mu \in \mathbb{R})$$
   To find a vector in the plane of $\vec{a}, \vec{b}$ that is **perpendicular to $\vec{a}$**: set $\vec{v} = k(\vec{b} + \mu\vec{a})$ and enforce $\vec{v}\cdot\vec{a} = 0 \implies \vec{b}\cdot\vec{a} + \mu\lvert\vec{a}\rvert^2 = 0 \implies \mu = -\dfrac{\vec{a}\cdot\vec{b}}{\lvert\vec{a}\rvert^2}$! (And normalize if a unit vector is asked.)
5. **Solving $\vec{a} \times \vec{c} = \vec{b}$ with $\vec{a}\cdot\vec{c} = k$ (Component Method):**
   First check consistency: $\vec{a}\cdot\vec{b} = 0$ must hold (because $\vec{a}\times\vec{c} \perp \vec{a}$). Let $\vec{c} = x\hat{i} + y\hat{j} + z\hat{k}$, equate the three components of $\vec{a}\times\vec{c} = \vec{b}$ (which gives two independent equations), and pair them with $a_1 x + a_2 y + a_3 z = k$ to find $(x, y, z)$ uniquely.
6. **Angle Bisector Direction of two vectors $\vec{a}$ and $\vec{b}$:**
   Just like adding two equal-length sides of a rhombus splits its angle in half, the **internal angle bisector** direction is $\hat{a} + \hat{b} = \dfrac{\vec{a}}{\lvert\vec{a}\rvert} + \dfrac{\vec{b}}{\lvert\vec{b}\rvert}$, and the **external angle bisector** direction is $\hat{a} - \hat{b}$.

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrV125B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrV125G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrV125R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="242" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Lagrange&#x2019;s Right Triangle &amp; Linear Combination in Plane(a, b)</text>
  <!-- Left: Right triangle for Lagrange's identity -->
  <text x="158" y="54" text-anchor="middle" font-size="12" font-weight="bold" fill="#B8860B">Lagrange&#x2019;s Identity</text>
  <polygon points="58,192 252,192 252,82" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.8"/>
  <polyline points="238,192 238,178 252,178" fill="none" stroke="#DC2626" stroke-width="1.4"/>
  <text x="155" y="212" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">|a &#x00B7; b|</text>
  <text x="260" y="142" font-size="12" font-weight="bold" fill="#DC2626">|a &#x00D7; b|</text>
  <text x="132" y="128" font-size="12" font-weight="bold" fill="#2563EB">|a| |b|</text>
  <text x="158" y="232" text-anchor="middle" font-size="10.5" fill="currentColor">|a&#x00D7;b|&#x00B2; + (a&#x00B7;b)&#x00B2; = |a|&#x00B2;|b|&#x00B2;</text>
  <!-- Divider -->
  <line x1="322" y1="48" x2="322" y2="232" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Linear combination & angle bisector -->
  <text x="480" y="54" text-anchor="middle" font-size="12" font-weight="bold" fill="#B8860B">Plane of a, b &amp; Bisector</text>
  <polygon points="365,198 520,198 575,112 420,112" fill="#0F9D58" fill-opacity="0.08" stroke="#64748B" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="365" y1="198" x2="495" y2="198" stroke="#2563EB" stroke-width="2.4" marker-end="url(#arrV125B)"/>
  <line x1="365" y1="198" x2="418" y2="122" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arrV125G)"/>
  <line x1="365" y1="198" x2="546" y2="124" stroke="#DC2626" stroke-width="2.3" stroke-dasharray="5,3" marker-end="url(#arrV125R)"/>
  <circle cx="365" cy="198" r="3.5" fill="#B8860B"/>
  <text x="434" y="216" font-size="11.5" font-weight="bold" fill="#2563EB">a</text>
  <text x="378" y="154" font-size="11.5" font-weight="bold" fill="#0F9D58">b</text>
  <text x="478" y="138" font-size="11.5" font-weight="bold" fill="#DC2626">v = &#x03BB;a + &#x03BC;b</text>
  <text x="480" y="232" text-anchor="middle" font-size="10.5" fill="currentColor">Internal bisector &#x2225; (a&#x0302; + b&#x0302;)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Lagrange's Identity:**
  $$\lvert \vec{a} \times \vec{b} \rvert^2 + (\vec{a} \cdot \vec{b})^2 = \lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2$$
- **Axis-cross identity:** For $\vec{c} = c_1\hat{i} + c_2\hat{j} + c_3\hat{k}$:
  $$\lvert \vec{c} \times \hat{i} \rvert^2 = c_2^2 + c_3^2, \quad \lvert \vec{c} \times \hat{j} \rvert^2 = c_1^2 + c_3^2, \quad \lvert \vec{c} \times \hat{k} \rvert^2 = c_1^2 + c_2^2$$
  Adding all three gives $\lvert \vec{c} \times \hat{i} \rvert^2 + \lvert \vec{c} \times \hat{j} \rvert^2 + \lvert \vec{c} \times \hat{k} \rvert^2 = 2\lvert \vec{c} \rvert^2$.
- **Cross-product cancellation:** $\vec{r} \times \vec{b} = \vec{c} \times \vec{b}$ ($\vec{b} \neq \vec{0}$) $\iff \vec{r} = \vec{c} + \lambda\vec{b}$ for some $\lambda \in \mathbb{R}$.
- **Vector in plane of $\vec{a}, \vec{b}$ perpendicular to $\vec{a}$:** $\vec{v} = k\bigl(\lvert \vec{a} \rvert^2 \vec{b} - (\vec{a}\cdot\vec{b})\vec{a}\bigr)$, where $k \in \mathbb{R}\setminus\{0\}$.
- **Linear independence:** Non-collinear vectors $\vec{a}, \vec{b}$ satisfy $\lambda\vec{a} + \mu\vec{b} = \vec{0} \implies \lambda = 0$ and $\mu = 0$.
- **Internal & external angle bisectors:** $\vec{r} = t(\hat{a} + \hat{b})$ and $\vec{r} = t(\hat{a} - \hat{b})$ respectively (for $\vec{a}, \vec{b} \neq \vec{0}$).

#### Common Mistakes & Traps
- **Forgetting to flip $\vec{c} \times \vec{a} = -(\vec{a} \times \vec{c})$:** In $(\vec{a} + 2\vec{b}) \times \vec{c} = 3(\vec{c} \times \vec{a})$, moving RHS to LHS gives $+3(\vec{a} \times \vec{c})$, NOT $-3(\vec{a} \times \vec{c})$!
- **Adding $\vec{a} + \vec{b}$ directly for angle bisector:** You **must normalize first** ($\hat{a} + \hat{b}$)! $\vec{a} + \vec{b}$ only bisects the angle when $\lvert \vec{a} \rvert = \lvert \vec{b} \rvert$.
- **Forgetting to square $\lvert \vec{a} \rvert \lvert \vec{b} \rvert$ in Lagrange's identity:** It is $\lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2 - (\vec{a}\cdot\vec{b})^2$, not $\lvert \vec{a} \rvert \lvert \vec{b} \rvert - (\vec{a}\cdot\vec{b})^2$.
- **Trying to compute $\lvert \vec{a} \times \vec{d} \rvert$ explicitly when Lagrange does it in 2 seconds:** Whenever $\vec{a}\cdot\vec{d}$, $\lvert\vec{a}\rvert$, and $\lvert\vec{d}\rvert$ are already known, never waste time expanding a determinant.
- **Ignoring the $\vec{a}\cdot\vec{b} = 0$ consistency condition:** The equation $\vec{a}\times\vec{c} = \vec{b}$ has solutions *only* if $\vec{a}\cdot\vec{b} = 0$.

#### JEE Main Speed Shortcuts
- **One-line $\lvert \vec{c} \times \hat{k} \rvert^2$:** Just drop the $z$-component and add $c_x^2 + c_y^2$!
- **Sum of squares of cross products with axes:** $\sum_{\hat{e} \in \{\hat{i},\hat{j},\hat{k}\}} \lvert \vec{a} \times \hat{e} \rvert^2 = 2\lvert \vec{a} \rvert^2$.
- **Immediate perpendicular-in-plane recipe:** To get a vector in $\text{plane}(\vec{a}, \vec{b})$ perpendicular to $\vec{a}$, compute $\vec{b} + \mu\vec{a}$ where $\mu = -\dfrac{\vec{a}\cdot\vec{b}}{\lvert\vec{a}\rvert^2}$ — it skips computing two cross products!
- **Fast $\lambda$ extraction:** Given $\vec{r} = \vec{c} + \lambda\vec{b}$ and $\vec{r}\cdot\vec{a} = k$, write $\lambda = \dfrac{k - \vec{c}\cdot\vec{a}}{\vec{b}\cdot\vec{a}}$ directly.

### Solved Examples (Topic 12.5)

#### Example 1 (Basic: Lagrange's Identity)
If $\lvert \vec{a} \rvert = 5$, $\lvert \vec{b} \rvert = 13$, and $\lvert \vec{a} \times \vec{b} \rvert = 25$, find the possible values of $\vec{a} \cdot \vec{b}$.
- **Solution:**
  $$(\vec{a} \cdot \vec{b})^2 = \lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2 - \lvert \vec{a} \times \vec{b} \rvert^2 = 25 \times 169 - 625 = 4225 - 625 = 3600$$
  Hence $\vec{a} \cdot \vec{b} = \pm 60$.

#### Example 2 (Basic-Intermediate: Cross Products with Coordinate Axes)
Find $\lvert \vec{v} \times \hat{i} \rvert^2 + \lvert \vec{v} \times \hat{j} \rvert^2 + \lvert \vec{v} \times \hat{k} \rvert^2$ for $\vec{v} = 3\hat{i} - 4\hat{j} + 5\hat{k}$.
- **Solution:**
  By the axis-cross identity, this equals $2\lvert \vec{v} \rvert^2$:
  $$2(3^2 + (-4)^2 + 5^2) = 2(9 + 16 + 25) = 2(50) = 100$$

#### Example 3 (Intermediate: Solving $\vec{r} \times \vec{b} = \vec{c} \times \vec{b}$)
Let $\vec{a} = \hat{i} + \hat{j} + \hat{k}$, $\vec{b} = \hat{i} - \hat{j} + 2\hat{k}$, and $\vec{c} = 2\hat{i} + \hat{j} - \hat{k}$. Find $\vec{r}$ such that $\vec{r} \times \vec{b} = \vec{c} \times \vec{b}$ and $\vec{r} \cdot \vec{a} = 6$.
- **Solution:**
  $(\vec{r} - \vec{c}) \times \vec{b} = \vec{0} \implies \vec{r} = \vec{c} + \lambda\vec{b}$.
  Take dot product with $\vec{a}$:
  $$\vec{c}\cdot\vec{a} + \lambda(\vec{b}\cdot\vec{a}) = 6 \implies (2 + 1 - 1) + \lambda(1 - 1 + 2) = 6 \implies 2 + 2\lambda = 6 \implies \lambda = 2$$
  Thus $\vec{r} = (2, 1, -1) + 2(1, -1, 2) = 4\hat{i} - \hat{j} + 3\hat{k}$.

#### Example 4 (Intermediate: Vector in Plane of $\vec{a}, \vec{b}$ Perpendicular to $\vec{a}$)
Find a vector in the plane of $\vec{a} = 2\hat{i} + \hat{j} - \hat{k}$ and $\vec{b} = \hat{i} + 2\hat{j} + \hat{k}$ that is perpendicular to $\vec{a}$, with magnitude $\sqrt{26}$.
- **Solution:**
  Let $\vec{v} = \vec{b} + \mu\vec{a}$. Enforce $\vec{v}\cdot\vec{a} = 0$:
  $$\mu = -\frac{\vec{a}\cdot\vec{b}}{\lvert \vec{a} \rvert^2} = -\frac{2 + 2 - 1}{4 + 1 + 1} = -\frac{3}{6} = -\frac{1}{2}$$
  So $\vec{v} = \vec{b} - \frac{1}{2}\vec{a} = \left(0, \frac{3}{2}, \frac{3}{2}\right)$, parallel to $\hat{j} + \hat{k}$.
  Its magnitude is $\sqrt{2}$, so scaling to $\sqrt{26}$ gives $\pm\sqrt{13}(\hat{j} + \hat{k})$.
  Check: $\vec{a}\cdot(\hat{j}+\hat{k}) = 1 - 1 = 0$.

#### Example 5 (JEE Main Level: Angle Bisector Vector & Triangle Area)
Let $\vec{AB} = 3\hat{i} + \hat{j} - \hat{k}$ and $\vec{AC} = \hat{i} - \hat{j} + 3\hat{k}$. A point $P$ in the plane of $\triangle ABC$ is equidistant from lines $AB$ and $AC$ (lying in the internal angle), with $\lvert \vec{AP} \rvert = \frac{\sqrt{5}}{2}$. Find the area of $\triangle ABP$.
- **Solution:**
  Note $\lvert \vec{AB} \rvert = \lvert \vec{AC} \rvert = \sqrt{9 + 1 + 1} = \sqrt{11}$, so the internal angle bisector is parallel to $\vec{AB} + \vec{AC} = 4\hat{i} + 0\hat{j} + 2\hat{k} = 2(2\hat{i} + \hat{k})$.
  Set $\vec{AP} = \lambda(2\hat{i} + \hat{k})$ with $\lambda > 0$. From $\lvert \vec{AP} \rvert = \dfrac{\sqrt{5}}{2}$:
  $$\lambda\sqrt{4 + 1} = \frac{\sqrt{5}}{2} \implies \lambda = \frac{1}{2} \implies \vec{AP} = \hat{i} + \frac{1}{2}\hat{k}$$
  Compute $\vec{AB} \times \vec{AP}$:
  $$\begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & 1 & -1 \\ 1 & 0 & \frac{1}{2} \end{vmatrix} = \frac{1}{2}\hat{i} - \frac{5}{2}\hat{j} - \hat{k}$$
  Area $= \dfrac{1}{2}\sqrt{\dfrac{1}{4} + \dfrac{25}{4} + 1} = \dfrac{1}{2}\sqrt{\dfrac{30}{4}} = \dfrac{\sqrt{30}}{4}$ sq. units.

### Try These (Topic 12.5)

1. **[Conceptual]** If $\lvert \vec{a} \rvert = 3$, $\lvert \vec{b} \rvert = 4$, and $\vec{a}\cdot\vec{b} = 5$, then $\lvert \vec{a} \times \vec{b} \rvert^2$ equals:
   a) $119$
   b) $144$
   c) $169$
   d) $121$

2. **[Conceptual]** For any vector $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$, the value of $\lvert \vec{r} \times \hat{i} \rvert^2 + \lvert \vec{r} \times \hat{j} \rvert^2 + \lvert \vec{r} \times \hat{k} \rvert^2$ is:
   a) $\lvert \vec{r} \rvert^2$
   b) $2\lvert \vec{r} \rvert^2$
   c) $3\lvert \vec{r} \rvert^2$
   d) $0$

3. **[Conceptual]** For $\vec{c} = 4\hat{i} - 3\hat{j} + 12\hat{k}$, the value of $\lvert \vec{c} \times \hat{k} \rvert$ is:
   a) $5$
   b) $12$
   c) $13$
   d) $\sqrt{153}$

4. **[Conceptual]** If $\vec{a}$ and $\vec{b}$ are non-zero, non-collinear vectors and $(x - 2)\vec{a} + (y + 3)\vec{b} = \vec{0}$, then $(x, y)$ is:
   a) $(-2, 3)$
   b) $(2, -3)$
   c) $(2, 3)$
   d) $(-2, -3)$

5. **[Conceptual]** If $\vec{r} \times \vec{b} = \vec{c} \times \vec{b}$ where $\vec{b} \neq \vec{0}$, then $\vec{r}$ must be of the form:
   a) $\vec{c} + \lambda\vec{b}$
   b) $\vec{b} + \lambda\vec{c}$
   c) $\lambda(\vec{b} \times \vec{c})$
   d) $\vec{c}$ only

6. **[Conceptual]** If $3(\vec{a}\times\vec{c}) = 2(\vec{c}\times\vec{b})$ for non-zero vectors, then $\vec{c}$ is parallel to:
   a) $3\vec{a} - 2\vec{b}$
   b) $3\vec{a} + 2\vec{b}$
   c) $2\vec{a} + 3\vec{b}$
   d) $\vec{a} \times \vec{b}$

7. **[Conceptual]** A unit vector along the internal angle bisector of $\vec{a} = 3\hat{i} + 4\hat{j}$ and $\vec{b} = 5\hat{j}$ is:
   a) $\dfrac{3\hat{i} + 9\hat{j}}{\sqrt{90}}$
   b) $\dfrac{\hat{i} + 3\hat{j}}{\sqrt{10}}$
   c) $\dfrac{3\hat{i} + 5\hat{j}}{\sqrt{34}}$
   d) $\dfrac{3\hat{i} + 4\hat{j}}{5}$

8. **[Conceptual]** For a vector $\vec{v}$ to satisfy $\vec{a} \times \vec{v} = \vec{b}$ (with $\vec{a} \neq \vec{0}$), a necessary condition is:
   a) $\vec{a} \parallel \vec{b}$
   b) $\vec{a} \cdot \vec{b} = 0$
   c) $\lvert \vec{a} \rvert = \lvert \vec{b} \rvert$
   d) $\vec{a} + \vec{b} = \vec{0}$

9. **[Conceptual]** If $\lvert \vec{a} \rvert = \lvert \vec{b} \rvert = 1$ and $\lvert \vec{a} \times \vec{b} \rvert = \vec{a}\cdot\vec{b}$, then the angle between $\vec{a}$ and $\vec{b}$ is:
   a) $\dfrac{\pi}{6}$
   b) $\dfrac{\pi}{4}$
   c) $\dfrac{\pi}{3}$
   d) $\dfrac{\pi}{2}$

10. **[Conceptual]** If $\vec{v}$ lies in the plane of $\vec{a} = \hat{i} + \hat{j}$ and $\vec{b} = \hat{j} + \hat{k}$ and is perpendicular to $\vec{a}$, then $\vec{v}$ is parallel to:
    a) $\hat{i} - \hat{j} + 2\hat{k}$
    b) $-\hat{i} + \hat{j} + 2\hat{k}$
    c) $\hat{i} + \hat{j} + 2\hat{k}$
    d) $\hat{i} - \hat{j} - 2\hat{k}$

11. **[JEE Main 2023 Apr — 06 Apr Shift 1]** Let $\vec{a} = 2\hat{i} + 3\hat{j} + 4\hat{k}$, $\vec{b} = \hat{i} - 2\hat{j} - 2\hat{k}$, and $\vec{c} = -\hat{i} + 4\hat{j} + 3\hat{k}$. If $\vec{d}$ is a vector perpendicular to both $\vec{b}$ and $\vec{c}$, and $\vec{a}\cdot\vec{d} = 18$, then $\lvert \vec{a} \times \vec{d} \rvert^2$ is equal to:
    a) $640$
    b) $680$
    c) $720$
    d) $760$

12. **[JEE Main 2025 Apr]** Let $\vec{a} = \hat{i} + 2\hat{j} + \hat{k}$, $\vec{b} = 3\hat{i} - 3\hat{j} + 3\hat{k}$, $\vec{c} = 2\hat{i} - \hat{j} + 2\hat{k}$, and $\vec{d}$ be a vector such that $\vec{b} \times \vec{d} = \vec{c} \times \vec{d}$ and $\vec{a}\cdot\vec{d} = 4$. Then $\lvert \vec{a} \times \vec{d} \rvert^2$ is equal to:
    a) $124$
    b) $128$
    c) $132$
    d) $144$

13. **[JEE Main 2024 Apr — 05 Apr Shift 1]** Let $\vec{a} = \hat{i} - 3\hat{j} + 7\hat{k}$, $\vec{b} = 2\hat{i} - \hat{j} + \hat{k}$, and $\vec{c}$ be a vector such that $(\vec{a} + 2\vec{b}) \times \vec{c} = 3(\vec{c} \times \vec{a})$. If $\vec{a}\cdot\vec{c} = 130$, then $\vec{b}\cdot\vec{c}$ is equal to:
    a) $24$
    b) $28$
    c) $30$
    d) $32$

14. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let $\vec{a} = 2\hat{i} - 5\hat{j} + 5\hat{k}$ and $\vec{b} = \hat{i} - \hat{j} + 3\hat{k}$. If $\vec{c}$ is a vector such that $2(\vec{a} \times \vec{c}) + 3(\vec{b} \times \vec{c}) = \vec{0}$ and $(\vec{a} - \vec{b})\cdot\vec{c} = -97$, then $\lvert \vec{c} \times \hat{k} \rvert^2$ is equal to:
    a) $233$
    b) $218$
    c) $193$
    d) $205$

15. **[JEE Main 2025 Apr]** Let $\vec{a} = \hat{i} + 2\hat{j} + \hat{k}$ and $\vec{b} = 2\hat{i} + \hat{j} - \hat{k}$. Let $\hat{c}$ be a unit vector in the plane of $\vec{a}$ and $\vec{b}$ that is perpendicular to $\vec{a}$. Then such a vector $\hat{c}$ is:
    a) $\dfrac{1}{\sqrt{5}}(\hat{j} - 2\hat{k})$
    b) $\dfrac{1}{\sqrt{3}}(-\hat{i} + \hat{j} - \hat{k})$
    c) $\dfrac{1}{\sqrt{3}}(\hat{i} - \hat{j} + \hat{k})$
    d) $\dfrac{1}{\sqrt{2}}(-\hat{i} + \hat{k})$

### Answer Key (Topic 12.5)
1. a
2. b
3. a
4. b
5. a
6. b
7. b
8. b
9. b
10. b
11. c
12. b
13. c
14. b
15. d

### Step-by-Step Solutions (Topic 12.5)
1. **a:** By Lagrange's identity, $\lvert \vec{a}\times\vec{b} \rvert^2 = \lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2 - (\vec{a}\cdot\vec{b})^2 = 9(16) - 25 = 144 - 25 = 119$.
2. **b:** $(y^2 + z^2) + (x^2 + z^2) + (x^2 + y^2) = 2(x^2 + y^2 + z^2) = 2\lvert \vec{r} \rvert^2$.
3. **a:** $\lvert \vec{c} \times \hat{k} \rvert = \sqrt{c_x^2 + c_y^2} = \sqrt{4^2 + (-3)^2} = \sqrt{25} = 5$.
4. **b:** By linear independence of non-collinear vectors, $x - 2 = 0$ and $y + 3 = 0$, giving $(x, y) = (2, -3)$.
5. **a:** $(\vec{r} - \vec{c}) \times \vec{b} = \vec{0} \implies \vec{r} - \vec{c} = \lambda\vec{b} \implies \vec{r} = \vec{c} + \lambda\vec{b}$.
6. **b:** Rewrite $3(\vec{a}\times\vec{c}) - 2(\vec{c}\times\vec{b}) = \vec{0}$ as $(3\vec{a} + 2\vec{b}) \times \vec{c} = \vec{0}$, so $\vec{c} \parallel (3\vec{a} + 2\vec{b})$.
7. **b:** Unit vectors are $\hat{a} = \dfrac{3\hat{i} + 4\hat{j}}{5}$ and $\hat{b} = \hat{j} = \dfrac{5\hat{j}}{5}$. Their sum is $\dfrac{3\hat{i} + 9\hat{j}}{5} = \dfrac{3}{5}(\hat{i} + 3\hat{j})$. Normalizing gives $\dfrac{\hat{i} + 3\hat{j}}{\sqrt{10}}$.
8. **b:** Taking dot product of $\vec{a} \times \vec{v} = \vec{b}$ with $\vec{a}$ gives $0 = \vec{a}\cdot\vec{b}$.
9. **b:** $\sin\theta = \cos\theta$ for $\theta \in [0, \pi]$ gives $\tan\theta = 1 \implies \theta = \dfrac{\pi}{4}$.
10. **b:** Write $\vec{v} = \vec{b} + \mu\vec{a}$. Then $\vec{v}\cdot\vec{a} = 0 \implies (0 + 1 + 0) + \mu(1 + 1 + 0) = 0 \implies \mu = -\dfrac{1}{2}$. So $\vec{v} = -\dfrac{1}{2}\hat{i} + \dfrac{1}{2}\hat{j} + \hat{k} = \dfrac{1}{2}(-\hat{i} + \hat{j} + 2\hat{k})$.
11. **c:** Since $\vec{d}$ is perpendicular to both $\vec{b}$ and $\vec{c}$, find $\vec{b} \times \vec{c}$:
    $$\vec{b} \times \vec{c} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -2 & -2 \\ -1 & 4 & 3 \end{vmatrix} = (-6 + 8)\hat{i} - (3 - 2)\hat{j} + (4 - 2)\hat{k} = 2\hat{i} - \hat{j} + 2\hat{k}$$
    Write $\vec{d} = \lambda(2\hat{i} - \hat{j} + 2\hat{k})$. From $\vec{a}\cdot\vec{d} = 18$:
    $$\lambda(4 - 3 + 8) = 18 \implies 9\lambda = 18 \implies \lambda = 2 \implies \vec{d} = 4\hat{i} - 2\hat{j} + 4\hat{k}$$
    Apply Lagrange's identity with $\lvert \vec{a} \rvert^2 = 4 + 9 + 16 = 29$ and $\lvert \vec{d} \rvert^2 = 16 + 4 + 16 = 36$:
    $$\lvert \vec{a} \times \vec{d} \rvert^2 = 29 \times 36 - 18^2 = 1044 - 324 = 720$$
12. **b:** From $\vec{b} \times \vec{d} = \vec{c} \times \vec{d}$, we get $(\vec{b} - \vec{c}) \times \vec{d} = \vec{0}$, so $\vec{d} = \lambda(\vec{b} - \vec{c}) = \lambda(\hat{i} - 2\hat{j} + \hat{k})$.
    Use $\vec{a}\cdot\vec{d} = 4$: $\lambda(1 - 4 + 1) = 4 \implies -2\lambda = 4 \implies \lambda = -2$.
    So $\lvert \vec{d} \rvert^2 = 4(1 + 4 + 1) = 24$, and $\lvert \vec{a} \rvert^2 = 1 + 4 + 1 = 6$.
    By Lagrange's identity: $\lvert \vec{a} \times \vec{d} \rvert^2 = 6 \times 24 - 4^2 = 144 - 16 = 128$.
13. **c:** Move RHS to LHS using $\vec{c} \times \vec{a} = -(\vec{a} \times \vec{c})$:
    $$(\vec{a} + 2\vec{b}) \times \vec{c} + 3(\vec{a} \times \vec{c}) = \vec{0} \implies (4\vec{a} + 2\vec{b}) \times \vec{c} = \vec{0}$$
    Compute $4\vec{a} + 2\vec{b} = (4 + 4)\hat{i} + (-12 - 2)\hat{j} + (28 + 2)\hat{k} = 8\hat{i} - 14\hat{j} + 30\hat{k}$.
    So $\vec{c} = \lambda(8\hat{i} - 14\hat{j} + 30\hat{k})$. From $\vec{a}\cdot\vec{c} = 130$:
    $$\lambda(8 + 42 + 210) = 130 \implies 260\lambda = 130 \implies \lambda = \frac{1}{2} \implies \vec{c} = 4\hat{i} - 7\hat{j} + 15\hat{k}$$
    Therefore $\vec{b}\cdot\vec{c} = 2(4) + (-1)(-7) + 1(15) = 8 + 7 + 15 = 30$.
14. **b:** Factor: $(2\vec{a} + 3\vec{b}) \times \vec{c} = \vec{0} \implies \vec{c} = t(2\vec{a} + 3\vec{b}) = t(7\hat{i} - 13\hat{j} + 19\hat{k})$.
    Also $\vec{a} - \vec{b} = \hat{i} - 4\hat{j} + 2\hat{k}$. Using $(\vec{a} - \vec{b})\cdot\vec{c} = -97$:
    $$t(7 + 52 + 38) = -97 \implies 97t = -97 \implies t = -1 \implies \vec{c} = -7\hat{i} + 13\hat{j} - 19\hat{k}$$
    Therefore $\lvert \vec{c} \times \hat{k} \rvert^2 = c_x^2 + c_y^2 = (-7)^2 + 13^2 = 49 + 169 = 218$.
15. **d:** Any vector in the plane of $\vec{a}, \vec{b}$ perpendicular to $\vec{a}$ has the form $\vec{p} = k(\vec{a} + \mu\vec{b})$ with $\vec{p}\cdot\vec{a} = 0$:
    $$\lvert \vec{a} \rvert^2 + \mu(\vec{b}\cdot\vec{a}) = 0 \implies 6 + \mu(2 + 2 - 1) = 0 \implies 6 + 3\mu = 0 \implies \mu = -2$$
    So $\vec{a} - 2\vec{b} = (1 - 4)\hat{i} + (2 - 2)\hat{j} + (1 + 2)\hat{k} = -3\hat{i} + 3\hat{k}$.
    Normalizing gives $\hat{c} = \pm\dfrac{1}{\sqrt{2}}(-\hat{i} + \hat{k})$, which matches option (d).


---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 21 Jan Shift 2]** For a triangle $ABC$, let $\vec{p} = \vec{BC}$, $\vec{q} = \vec{CA}$, and $\vec{r} = \vec{BA}$. If $\lvert \vec{p} \rvert = 2\sqrt{3}$, $\lvert \vec{q} \rvert = 2$, and $\cos\theta = \dfrac{1}{\sqrt{3}}$, where $\theta$ is the angle between $\vec{p}$ and $\vec{q}$, then $\lvert \vec{p} \times (\vec{q} - 3\vec{r}) \rvert^2 + 3\lvert \vec{r} \rvert^2$ is equal to:
   a) $410$
   b) $340$
   c) $200$
   d) $220$

2. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Let $\vec{a} = -\hat{i} + \hat{j} + 2\hat{k}$, $\vec{b} = \hat{i} - \hat{j} - 3\hat{k}$, $\vec{c} = \vec{a} \times \vec{b}$, and $\vec{d} = \vec{c} \times \vec{a}$. Then $(\vec{a} - \vec{b}) \cdot \vec{d}$ is equal to:
   a) $-4$
   b) $4$
   c) $2$
   d) $-2$

3. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Let $\vec{a} = \hat{i} - 2\hat{j} + 3\hat{k}$, $\vec{b} = 2\hat{i} + \hat{j} - \hat{k}$, $\vec{c} = \lambda\hat{i} + \hat{j} + \hat{k}$, and $\vec{v} = \vec{a} \times \vec{b}$. If $\vec{v}\cdot\vec{c} = 11$ and the length of the projection of $\vec{b}$ on $\vec{c}$ is $p$, then $9p^2$ is equal to:
   a) $12$
   b) $6$
   c) $4$
   d) $9$

4. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Let $\vec{a}, \vec{b}, \vec{c}$ be three vectors such that $\vec{a} \times \vec{b} = 2(\vec{a} \times \vec{c})$. If $\lvert \vec{a} \rvert = 1$, $\lvert \vec{b} \rvert = 4$, $\lvert \vec{c} \rvert = 2$, and the angle between $\vec{b}$ and $\vec{c}$ is $60^\circ$, then $\lvert \vec{a}\cdot\vec{c} \rvert$ is equal to:
   a) $1$
   b) $2$
   c) $0$
   d) $4$

5. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Let $\vec{a} = -\hat{i} + 2\hat{j} + 2\hat{k}$, $\vec{b} = 8\hat{i} + 7\hat{j} - 3\hat{k}$, and let $\vec{c}$ be a vector such that $\vec{a} \times \vec{c} = \vec{b}$. If $\vec{c}\cdot(\hat{i} + \hat{j} + \hat{k}) = 4$, then $\lvert \vec{a} + \vec{c} \rvert^2$ is equal to:
   a) $27$
   b) $33$
   c) $35$
   d) $30$

6. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Let $\vec{a} = 2\hat{i} + \hat{j} - 2\hat{k}$, $\vec{b} = \hat{i} + \hat{j}$, and $\vec{c} = \vec{a} \times \vec{b}$. Let $\vec{d}$ be a vector such that $\lvert \vec{d} - \vec{a} \rvert = \sqrt{11}$, $\lvert \vec{c} \times \vec{d} \rvert = 3$, and the angle between $\vec{c}$ and $\vec{d}$ is $\dfrac{\pi}{4}$. Then $\vec{a}\cdot\vec{d}$ is equal to:
   a) $3$
   b) $11$
   c) $0$
   d) $1$

7. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Let a vector $\vec{a} = \sqrt{2}\hat{i} - \hat{j} + \lambda\hat{k}$, $\lambda > 0$, make an obtuse angle with $\vec{b} = -\lambda^2\hat{i} + 4\sqrt{2}\hat{j} + 4\sqrt{2}\hat{k}$ and an angle $\theta \in \left(\dfrac{\pi}{6}, \dfrac{\pi}{2}\right)$ with the positive $z$-axis. If the set of all possible values of $\lambda$ is $(\alpha, \beta) - \{\gamma\}$, then $\alpha + \beta + \gamma$ is equal to:
   a) $4$
   b) $5$
   c) $6$
   d) $7$

8. **[JEE Main 2025 Apr]** Let the angle $\theta$, $0 < \theta < \dfrac{\pi}{2}$, between two unit vectors $\hat{a}$ and $\hat{b}$ be $\sin^{-1}\!\left(\dfrac{\sqrt{65}}{9}\right)$. If $\vec{c} = 3\hat{a} + 6\hat{b} + 9(\hat{a} \times \hat{b})$, then the value of $9(\vec{c}\cdot\hat{a}) - 3(\vec{c}\cdot\hat{b})$ is:
   a) $31$
   b) $27$
   c) $29$
   d) $24$

9. **[JEE Main 2025 Apr]** If $\vec{a}$ is a non-zero vector such that its scalar projections on $2\hat{i} - \hat{j} + 2\hat{k}$, $\hat{i} + 2\hat{j} - 2\hat{k}$, and $\hat{k}$ are equal, then a unit vector along $\vec{a}$ is:
   a) $\dfrac{1}{\sqrt{155}}(-7\hat{i} + 9\hat{j} + 5\hat{k})$
   b) $\dfrac{1}{\sqrt{155}}(-7\hat{i} + 9\hat{j} - 5\hat{k})$
   c) $\dfrac{1}{\sqrt{155}}(7\hat{i} + 9\hat{j} + 5\hat{k})$
   d) $\dfrac{1}{\sqrt{155}}(7\hat{i} + 9\hat{j} - 5\hat{k})$

10. **[JEE Main 2025 Apr]** Let $\vec{a} = 2\hat{i} - 3\hat{j} + \hat{k}$, $\vec{b} = 3\hat{i} + 2\hat{j} + 5\hat{k}$, and let $\vec{c}$ be a vector such that $(\vec{a} - \vec{c}) \times \vec{b} = -18\hat{i} - 3\hat{j} + 12\hat{k}$ and $\vec{a}\cdot\vec{c} = 3$. If $\vec{b} \times \vec{c} = \vec{d}$, then $\lvert \vec{a}\cdot\vec{d} \rvert$ is equal to:
    a) $18$
    b) $12$
    c) $9$
    d) $15$

11. **[JEE Main 2025 Apr]** Let $\vec{a} = \hat{i} + \hat{j} + \hat{k}$, $\vec{b} = 3\hat{i} + 2\hat{j} - \hat{k}$, $\vec{c} = \lambda\hat{j} + \mu\hat{k}$, and let $\hat{d}$ be a unit vector such that $\vec{a} \times \hat{d} = \vec{b} \times \hat{d}$ and $\vec{c}\cdot\hat{d} = 1$. If $\vec{c}$ is perpendicular to $\vec{a}$, then $\lvert 3\lambda\hat{d} + \mu\vec{c} \rvert^2$ is equal to:
    a) $3$
    b) $5$
    c) $7$
    d) $9$

12. **[JEE Main 2025 Jan]** Let $\vec{a}$ and $\vec{b}$ be two unit vectors such that the angle between them is $\dfrac{\pi}{3}$. If $\lambda\vec{a} + 2\vec{b}$ and $3\vec{a} - \lambda\vec{b}$ are perpendicular to each other, then the number of values of $\lambda$ in $[-1, 3]$ is:
    a) $2$
    b) $1$
    c) $0$
    d) $3$

13. **[JEE Main 2025 Jan]** Let $\vec{a} = 2\hat{i} - \hat{j} + 3\hat{k}$, $\vec{b} = 3\hat{i} - 5\hat{j} + \hat{k}$, and let $\vec{c}$ be a vector such that $\vec{a} \times \vec{c} = \vec{c} \times \vec{b}$ and $(\vec{a} + \vec{c})\cdot(\vec{b} + \vec{c}) = 168$. Then the maximum value of $\lvert \vec{c} \rvert^2$ is:
    a) $462$
    b) $77$
    c) $154$
    d) $308$

14. **[JEE Main 2025 Jan]** Let $\vec{a} = 3\hat{i} - \hat{j} + 2\hat{k}$, $\vec{b} = \vec{a} \times (\hat{i} - 2\hat{k})$, and $\vec{c} = \vec{b} \times \hat{k}$. Then the projection of $\vec{c} - 2\hat{j}$ on $\vec{a}$ is:
    a) $2\sqrt{14}$
    b) $\sqrt{14}$
    c) $3\sqrt{7}$
    d) $2\sqrt{7}$

15. **[JEE Main 2024 Apr — 05 Apr Shift 2]** Consider three vectors $\vec{a}, \vec{b}, \vec{c}$. Let $\lvert \vec{a} \rvert = 2$, $\lvert \vec{b} \rvert = 3$, and $\vec{a} = \vec{b} \times \vec{c}$. If $\alpha \in \left[0, \dfrac{\pi}{3}\right]$ is the angle between $\vec{b}$ and $\vec{c}$, then the minimum value of $27\lvert \vec{c} - \vec{a} \rvert^2$ is equal to:
    a) $110$
    b) $124$
    c) $121$
    d) $105$

16. **[JEE Main 2024 Apr — 08 Apr Shift 2]** Let $\vec{a} = 4\hat{i} - \hat{j} + \hat{k}$, $\vec{b} = 11\hat{i} - \hat{j} + \hat{k}$, and let $\vec{c}$ be a vector such that $(\vec{a} + \vec{b}) \times \vec{c} = \vec{c} \times (-2\vec{a} + 3\vec{b})$. If $(2\vec{a} + 3\vec{b})\cdot\vec{c} = 1670$, then $\lvert \vec{c} \rvert^2$ is equal to:
    a) $1609$
    b) $1618$
    c) $1600$
    d) $1627$

17. **[JEE Main 2024 Apr — 09 Apr Shift 1]** Let three vectors $\vec{a} = \alpha\hat{i} + 4\hat{j} + 2\hat{k}$, $\vec{b} = 5\hat{i} + 3\hat{j} + 4\hat{k}$, and $\vec{c} = x\hat{i} + y\hat{j} + z\hat{k}$ form a triangle such that $\vec{c} = \vec{a} - \vec{b}$ and the area of the triangle is $5\sqrt{6}$. If $\alpha > 0$, then $\lvert \vec{c} \rvert^2$ is equal to:
    a) $16$
    b) $14$
    c) $12$
    d) $10$

18. **[JEE Main 2024 Jan — 31 Jan Shift 1]** Let $\vec{a} = 3\hat{i} + \hat{j} - 2\hat{k}$, $\vec{b} = 4\hat{i} + \hat{j} + 7\hat{k}$, and $\vec{c} = \hat{i} - 3\hat{j} + 4\hat{k}$. If a vector $\vec{p}$ satisfies $\vec{p} \times \vec{b} = \vec{c} \times \vec{b}$ and $\vec{p}\cdot\vec{a} = 0$, then $\vec{p}\cdot(\hat{i} - \hat{j} - \hat{k})$ is equal to:
    a) $24$
    b) $36$
    c) $28$
    d) $32$

19. **[JEE Main 2024 Jan — 31 Jan Shift 1]** Let $\vec{a}$ and $\vec{b}$ be two vectors such that $\lvert \vec{a} \rvert = 1$, $\lvert \vec{b} \rvert = 4$, and $\vec{a}\cdot\vec{b} = 2$. If $\vec{c} = (2\vec{a} \times \vec{b}) - 3\vec{b}$ and the angle between $\vec{b}$ and $\vec{c}$ is $\alpha$, then $192\sin^2\alpha$ is equal to:
    a) $36$
    b) $48$
    c) $64$
    d) $96$

20. **[JEE Main 2023 Apr — 08 Apr Shift 1]** Let $\vec{a} = 6\hat{i} + 9\hat{j} + 12\hat{k}$, $\vec{b} = \alpha\hat{i} + 11\hat{j} - 2\hat{k}$, and $\vec{c}$ be vectors such that $\vec{a} \times \vec{c} = \vec{a} \times \vec{b}$. If $\vec{a}\cdot\vec{c} = -12$ and $\vec{c}\cdot(\hat{i} - 2\hat{j} + \hat{k}) = 5$, then $\vec{c}\cdot(\hat{i} + \hat{j} + \hat{k})$ is equal to:
    a) $9$
    b) $10$
    c) $11$
    d) $13$

21. **[Practice]** If $P(2, 3, -1)$ and $Q(4, 1, 3)$, the midpoint of segment $PQ$ has position vector:
    a) $3\hat{i} + 2\hat{j} + \hat{k}$
    b) $6\hat{i} + 4\hat{j} + 2\hat{k}$
    c) $2\hat{i} - 2\hat{j} + 4\hat{k}$
    d) $\hat{i} - \hat{j} + 2\hat{k}$

22. **[Practice]** If $\vec{a} = \hat{i} + \hat{j} + \hat{k}$ and $\vec{b} = \hat{j} - \hat{k}$, then $\lvert \vec{a} \rvert^2 + \lvert \vec{b} \rvert^2$ equals:
    a) $3$
    b) $4$
    c) $5$
    d) $6$

23. **[Practice]** A point $R$ divides the join of $A(\vec{a})$ and $B(\vec{b})$ externally in the ratio $3 : 1$. Its position vector is:
    a) $\dfrac{3\vec{b} + \vec{a}}{4}$
    b) $\dfrac{3\vec{b} - \vec{a}}{2}$
    c) $\dfrac{3\vec{a} - \vec{b}}{2}$
    d) $\dfrac{\vec{b} - 3\vec{a}}{2}$

24. **[Practice]** If $\vec{a}$ makes angles $60^\circ$ and $60^\circ$ with the positive $x$- and $y$-axes, then the acute angle it makes with the positive $z$-axis is:
    a) $30^\circ$
    b) $45^\circ$
    c) $60^\circ$
    d) $90^\circ$

25. **[Practice]** The value of $\lvert \vec{a} + \vec{b} \rvert^2 + \lvert \vec{a} - \vec{b} \rvert^2$ when $\lvert \vec{a} \rvert = 3$ and $\lvert \vec{b} \rvert = 4$ is:
    a) $25$
    b) $50$
    c) $14$
    d) $48$

26. **[Practice]** If $\hat{a}$ and $\hat{b}$ are unit vectors inclined at angle $\theta$, then $\lvert \hat{a} - \hat{b} \rvert$ equals:
    a) $2\cos\dfrac{\theta}{2}$
    b) $2\sin\dfrac{\theta}{2}$
    c) $\sin\theta$
    d) $\sqrt{2}\sin\theta$

27. **[Practice]** For what value of $k$ are $\vec{a} = 3\hat{i} + k\hat{j} - \hat{k}$ and $\vec{b} = 2\hat{i} - \hat{j} + 4\hat{k}$ orthogonal?
    a) $1$
    b) $2$
    c) $3$
    d) $-2$

28. **[Practice]** The scalar projection of $\hat{i} - \hat{j} + 2\hat{k}$ on $2\hat{i} + 2\hat{j} + \hat{k}$ is:
    a) $\dfrac{2}{3}$
    b) $\dfrac{4}{3}$
    c) $2$
    d) $1$

29. **[Practice]** If $\lvert \vec{a} \rvert = 2$, $\lvert \vec{b} \rvert = 5$, and $\lvert \vec{a} \times \vec{b} \rvert = 6$, then $\lvert \vec{a}\cdot\vec{b} \rvert$ is:
    a) $6$
    b) $8$
    c) $10$
    d) $4$

30. **[Practice]** The area of a triangle with vertices $A(1, 0, 0)$, $B(0, 2, 0)$, and $C(0, 0, 2)$ is:
    a) $2$
    b) $3$
    c) $4$
    d) $\sqrt{6}$

31. **[Practice]** The maximum value of $\vec{a}\cdot\vec{b}$ if $\lvert \vec{a} \rvert = 4$ and $\lvert \vec{b} \rvert = 7$ is:
    a) $11$
    b) $28$
    c) $14$
    d) $56$

32. **[Practice]** If $\vec{a} = 2\hat{i} - 3\hat{j} + \hat{k}$, then $\lvert \vec{a} \times \hat{j} \rvert^2$ equals:
    a) $5$
    b) $10$
    c) $13$
    d) $14$

33. **[Practice]** The vectors $2\hat{i} - 3\hat{j} + 4\hat{k}$ and $-4\hat{i} + 6\hat{j} - 8\hat{k}$ are:
    a) perpendicular
    b) collinear (opposite directions)
    c) unit vectors
    d) collinear (same direction)

34. **[Practice]** If $\vec{a} + \vec{b} + \vec{c} = \vec{0}$, $\lvert \vec{a} \rvert = 3$, $\lvert \vec{b} \rvert = 4$, and $\lvert \vec{c} \rvert = 5$, then $\vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{c} + \vec{c}\cdot\vec{a}$ is:
    a) $-25$
    b) $25$
    c) $-50$
    d) $0$

35. **[Practice]** The area of the parallelogram whose diagonals are $\vec{d}_1 = 3\hat{i} + \hat{j} - 2\hat{k}$ and $\vec{d}_2 = \hat{i} - 3\hat{j} + 4\hat{k}$ is:
    a) $5\sqrt{3}$
    b) $10\sqrt{3}$
    c) $5\sqrt{6}$
    d) $10$

36. **[Practice]** For any non-zero vector $\vec{a}$, the value of $(\vec{a}\cdot\hat{i})\hat{i} + (\vec{a}\cdot\hat{j})\hat{j} + (\vec{a}\cdot\hat{k})\hat{k}$ is:
    a) $\vec{0}$
    b) $\vec{a}$
    c) $3\vec{a}$
    d) $\lvert \vec{a} \rvert$

37. **[Practice]** If $\vec{a}\cdot\vec{b} = \vec{a}\cdot\vec{c}$ and $\vec{a} \neq \vec{0}$, then:
    a) $\vec{b} = \vec{c}$ always
    b) $\vec{a} \perp (\vec{b} - \vec{c})$
    c) $\vec{b} \parallel \vec{c}$
    d) $\vec{a} \parallel (\vec{b} - \vec{c})$

38. **[Practice]** The magnitude of the vector joining $A(1, -2, 3)$ to $B(3, 0, 2)$ is:
    a) $2$
    b) $3$
    c) $\sqrt{5}$
    d) $\sqrt{14}$

39. **[Practice]** If $\lvert \vec{a} \rvert = 1$, $\lvert \vec{b} \rvert = 2$, and $\vec{a}\cdot\vec{b} = 1$, then $\lvert 2\vec{a} - \vec{b} \rvert$ is:
    a) $0$
    b) $2$
    c) $\sqrt{2}$
    d) $4$

40. **[Practice]** The unit vector perpendicular to both $\hat{i} + \hat{j}$ and $\hat{j} + \hat{k}$ with positive $\hat{i}$-component is:
    a) $\dfrac{\hat{i} - \hat{j} + \hat{k}}{\sqrt{3}}$
    b) $\dfrac{\hat{i} + \hat{j} - \hat{k}}{\sqrt{3}}$
    c) $\dfrac{\hat{i} - \hat{j} - \hat{k}}{\sqrt{3}}$
    d) $\dfrac{\hat{i} + \hat{j} + \hat{k}}{\sqrt{3}}$

### Answer Key (Unit-End Practice Set)
1. c
2. d
3. a
4. a
5. a
6. c
7. b
8. c
9. c
10. d
11. b
12. c
13. d
14. a
15. b
16. b
17. b
18. d
19. b
20. c
21. a
22. c
23. b
24. b
25. b
26. b
27. b
28. a
29. b
30. d
31. b
32. a
33. b
34. a
35. a
36. b
37. b
38. b
39. b
40. a

### Detailed Explanations (Unit-End Practice Set)
1. **c:** By triangle addition, $\vec{r} = \vec{BA} = \vec{BC} + \vec{CA} = \vec{p} + \vec{q}$.
   Compute $\vec{p}\cdot\vec{q} = (2\sqrt{3})(2)\!\left(\dfrac{1}{\sqrt{3}}\right) = 4$.
   So $\lvert \vec{r} \rvert^2 = \lvert \vec{p} \rvert^2 + \lvert \vec{q} \rvert^2 + 2\vec{p}\cdot\vec{q} = 12 + 4 + 8 = 24$.
   Also $\vec{q} - 3\vec{r} = \vec{q} - 3(\vec{p} + \vec{q}) = -3\vec{p} - 2\vec{q}$, so $\vec{p} \times (\vec{q} - 3\vec{r}) = -2(\vec{p} \times \vec{q})$.
   By Lagrange's identity, $\lvert \vec{p} \times \vec{q} \rvert^2 = 12(4) - 4^2 = 48 - 16 = 32$.
   Therefore $\lvert \vec{p} \times (\vec{q} - 3\vec{r}) \rvert^2 + 3\lvert \vec{r} \rvert^2 = 4(32) + 3(24) = 128 + 72 = 200$.
2. **d:** Compute $\vec{c} = \vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ -1 & 1 & 2 \\ 1 & -1 & -3 \end{vmatrix} = -\hat{i} - \hat{j}$.
   Next $\vec{d} = \vec{c} \times \vec{a} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ -1 & -1 & 0 \\ -1 & 1 & 2 \end{vmatrix} = -2\hat{i} + 2\hat{j} - 2\hat{k}$.
   With $\vec{a} - \vec{b} = -2\hat{i} + 2\hat{j} + 5\hat{k}$, we get $(\vec{a} - \vec{b})\cdot\vec{d} = 4 + 4 - 10 = -2$.
3. **a:** Compute $\vec{v} = \vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -2 & 3 \\ 2 & 1 & -1 \end{vmatrix} = -\hat{i} + 7\hat{j} + 5\hat{k}$.
   From $\vec{v}\cdot\vec{c} = 11$: $-\lambda + 7 + 5 = 11 \implies \lambda = 1$, so $\vec{c} = \hat{i} + \hat{j} + \hat{k}$.
   Then $p = \dfrac{\lvert \vec{b}\cdot\vec{c} \rvert}{\lvert \vec{c} \rvert} = \dfrac{\lvert 2 + 1 - 1 \rvert}{\sqrt{3}} = \dfrac{2}{\sqrt{3}} \implies 9p^2 = 9\left(\dfrac{4}{3}\right) = 12$.
4. **a:** Rewrite as $\vec{a} \times (\vec{b} - 2\vec{c}) = \vec{0} \implies \vec{b} - 2\vec{c} = k\vec{a}$.
   Take squared magnitude (since $\lvert \vec{a} \rvert = 1$ and $\vec{b}\cdot\vec{c} = 4(2)\cos 60^\circ = 4$):
   $$k^2 = \lvert \vec{b} - 2\vec{c} \rvert^2 = \lvert \vec{b} \rvert^2 + 4\lvert \vec{c} \rvert^2 - 4(\vec{b}\cdot\vec{c}) = 16 + 16 - 16 = 16 \implies \lvert k \rvert = 4$$
   Dot $\vec{b} - 2\vec{c} = k\vec{a}$ with $\vec{c}$: $4 - 2(4) = k(\vec{a}\cdot\vec{c}) \implies \lvert \vec{a}\cdot\vec{c} \rvert = \dfrac{4}{\lvert k \rvert} = 1$.
5. **a:** Let $\vec{c} = x\hat{i} + y\hat{j} + z\hat{k}$. From $\vec{a} \times \vec{c} = \vec{b}$:
   $$\begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ -1 & 2 & 2 \\ x & y & z \end{vmatrix} = (2z - 2y)\hat{i} + (2x + z)\hat{j} + (-y - 2x)\hat{k} = 8\hat{i} + 7\hat{j} - 3\hat{k}$$
   So $z - y = 4$, $2x + z = 7$, $2x + y = 3$. Paired with $x + y + z = 4$, replace $y = z - 4$ to get $x + 2z = 8$.
   Solving $2x + z = 7$ and $x + 2z = 8$ gives $x = 2$, $z = 3$, and $y = -1$.
   Thus $\vec{a} + \vec{c} = \hat{i} + \hat{j} + 5\hat{k}$, so $\lvert \vec{a} + \vec{c} \rvert^2 = 1 + 1 + 25 = 27$.
6. **c:** $\vec{c} = \vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 1 & -2 \\ 1 & 1 & 0 \end{vmatrix} = 2\hat{i} - 2\hat{j} + \hat{k}$, so $\lvert \vec{c} \rvert = 3 = \lvert \vec{a} \rvert$.
   From $\lvert \vec{c} \times \vec{d} \rvert = 3$: $3\lvert \vec{d} \rvert\sin\frac{\pi}{4} = 3 \implies \lvert \vec{d} \rvert = \sqrt{2}$.
   Expand $\lvert \vec{d} - \vec{a} \rvert^2 = 11$: $2 + 9 - 2(\vec{a}\cdot\vec{d}) = 11 \implies \vec{a}\cdot\vec{d} = 0$.
7. **b:** Angle $\theta \in \left(\frac{\pi}{6}, \frac{\pi}{2}\right)$ with positive $z$-axis means $0 < \cos\theta < \dfrac{\sqrt{3}}{2}$:
   $$0 < \frac{\lambda}{\sqrt{3 + \lambda^2}} < \frac{\sqrt{3}}{2} \implies 4\lambda^2 < 9 + 3\lambda^2 \implies \lambda^2 < 9 \implies \lambda \in (0, 3)$$
   Obtuse angle with $\vec{b}$ means $\vec{a}\cdot\vec{b} < 0$:
   $$-\sqrt{2}\lambda^2 - 4\sqrt{2} + 4\sqrt{2}\lambda < 0 \implies \lambda^2 - 4\lambda + 4 > 0 \implies (\lambda - 2)^2 > 0 \implies \lambda \neq 2$$
   So $\lambda \in (0, 3) - \{2\}$, giving $\alpha = 0, \beta = 3, \gamma = 2$, and $\alpha + \beta + \gamma = 5$.
8. **c:** Since $0 < \theta < \dfrac{\pi}{2}$ and $\sin\theta = \dfrac{\sqrt{65}}{9}$, we get $\cos\theta = \sqrt{1 - \dfrac{65}{81}} = \dfrac{4}{9}$.
   Use $(\hat{a}\times\hat{b})\cdot\hat{a} = 0$ and $(\hat{a}\times\hat{b})\cdot\hat{b} = 0$:
   $$\vec{c}\cdot\hat{a} = 3 + 6\left(\frac{4}{9}\right) = \frac{17}{3} \implies 9(\vec{c}\cdot\hat{a}) = 51$$
   $$\vec{c}\cdot\hat{b} = 3\left(\frac{4}{9}\right) + 6 = \frac{22}{3} \implies 3(\vec{c}\cdot\hat{b}) = 22$$
   Difference $= 51 - 22 = 29$.
9. **c:** Let $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$. The three vectors have magnitudes $3, 3, 1$. Equal scalar projections give:
   $$\frac{2a_1 - a_2 + 2a_3}{3} = \frac{a_1 + 2a_2 - 2a_3}{3} = a_3$$
   So $2a_1 - a_2 = a_3$ and $a_1 + 2a_2 = 5a_3$. Solving gives $a_1 = \dfrac{7}{5}a_3$ and $a_2 = \dfrac{9}{5}a_3$.
   Thus $\vec{a}$ is proportional to $7\hat{i} + 9\hat{j} + 5\hat{k}$, whose length is $\sqrt{49 + 81 + 25} = \sqrt{155}$.
10. **d:** Compute $\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & -3 & 1 \\ 3 & 2 & 5 \end{vmatrix} = -17\hat{i} - 7\hat{j} + 13\hat{k}$.
    Notice $(\vec{a} - \vec{c}) \times \vec{b} = (\vec{a} \times \vec{b}) + (\vec{b} \times \vec{c}) = (\vec{a} \times \vec{b}) + \vec{d}$.
    So $\vec{d} = (-18\hat{i} - 3\hat{j} + 12\hat{k}) - (-17\hat{i} - 7\hat{j} + 13\hat{k}) = -\hat{i} + 4\hat{j} - \hat{k}$.
    Therefore $\vec{a}\cdot\vec{d} = -2 - 12 - 1 = -15 \implies \lvert \vec{a}\cdot\vec{d} \rvert = 15$.
11. **b:** From $(\vec{a} - \vec{b}) \times \hat{d} = \vec{0}$, we get $\hat{d} = t(-2\hat{i} - \hat{j} + 2\hat{k})$. Unit length gives $\lvert t \rvert = \dfrac{1}{3}$, so $t^2 = \dfrac{1}{9}$.
    From $\vec{c}\cdot\vec{a} = 0$: $\lambda + \mu = 0 \implies \mu = -\lambda$, so $\vec{c} = \lambda(\hat{j} - \hat{k})$ and $\lvert \vec{c} \rvert^2 = 2\lambda^2$.
    From $\vec{c}\cdot\hat{d} = 1$: $t\lambda(-1 - 2) = 1 \implies -3t\lambda = 1 \implies \lambda^2 = \dfrac{1}{9t^2} = 1$.
    Now expand: $\lvert 3\lambda\hat{d} + \mu\vec{c} \rvert^2 = 9\lambda^2(1) + (-\lambda)^2(2\lambda^2) + 6\lambda(-\lambda)(1) = 3\lambda^2 + 2\lambda^4 = 3 + 2 = 5$.
12. **c:** Use $\vec{a}\cdot\vec{b} = \cos\dfrac{\pi}{3} = \dfrac{1}{2}$:
    $$(\lambda\vec{a} + 2\vec{b})\cdot(3\vec{a} - \lambda\vec{b}) = 3\lambda + (6 - \lambda^2)\left(\frac{1}{2}\right) - 2\lambda = 0 \implies \lambda^2 - 2\lambda - 6 = 0$$
    Roots are $\lambda = 1 \pm \sqrt{7} \approx 3.65$ and $-1.65$. Neither lies in $[-1, 3]$, so the count is $0$.
13. **d:** Rewrite as $(\vec{a} + \vec{b}) \times \vec{c} = \vec{0} \implies \vec{c} = \lambda(\vec{a} + \vec{b}) = \lambda(5\hat{i} - 6\hat{j} + 4\hat{k})$, so $\lvert \vec{c} \rvert^2 = 77\lambda^2$.
    Expand $(\vec{a}+\vec{c})\cdot(\vec{b}+\vec{c}) = 168$:
    $$\vec{a}\cdot\vec{b} + \vec{c}\cdot(\vec{a}+\vec{b}) + \lvert \vec{c} \rvert^2 = 168 \implies 14 + 77\lambda + 77\lambda^2 = 168 \implies \lambda^2 + \lambda - 2 = 0$$
    So $\lambda = -2$ or $\lambda = 1$. The maximum value of $\lvert \vec{c} \rvert^2 = 77\lambda^2$ occurs at $\lambda = -2$, giving $77 \times 4 = 308$.
14. **a:** Compute $\vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & -1 & 2 \\ 1 & 0 & -2 \end{vmatrix} = 2\hat{i} + 8\hat{j} + \hat{k}$.
    Then $\vec{c} = \vec{b} \times \hat{k} = 8\hat{i} - 2\hat{j}$, so $\vec{c} - 2\hat{j} = 8\hat{i} - 4\hat{j}$.
    Projection on $\vec{a}$: $\dfrac{(8)(3) + (-4)(-1) + 0}{\sqrt{9 + 1 + 4}} = \dfrac{28}{\sqrt{14}} = 2\sqrt{14}$.
15. **b:** Since $\vec{a} = \vec{b} \times \vec{c}$, we have $\vec{a} \perp \vec{c}$, so $\lvert \vec{c} - \vec{a} \rvert^2 = \lvert \vec{c} \rvert^2 + \lvert \vec{a} \rvert^2 = \lvert \vec{c} \rvert^2 + 4$.
    Also $2 = \lvert \vec{a} \rvert = 3\lvert \vec{c} \rvert\sin\alpha \implies \lvert \vec{c} \rvert = \dfrac{2}{3\sin\alpha}$.
    For $\alpha \in \left(0, \dfrac{\pi}{3}\right]$, maximum $\sin\alpha = \dfrac{\sqrt{3}}{2}$, so minimum $\lvert \vec{c} \rvert = \dfrac{4}{3\sqrt{3}}$, hence minimum $\lvert \vec{c} \rvert^2 = \dfrac{16}{27}$.
    Thus minimum $27\lvert \vec{c} - \vec{a} \rvert^2 = 27\left(\dfrac{16}{27} + 4\right) = 16 + 108 = 124$.
16. **b:** Move RHS to LHS: $\bigl((\vec{a} + \vec{b}) + (-2\vec{a} + 3\vec{b})\bigr) \times \vec{c} = \vec{0} \implies (4\vec{b} - \vec{a}) \times \vec{c} = \vec{0}$.
    Compute $4\vec{b} - \vec{a} = 40\hat{i} - 3\hat{j} + 3\hat{k}$, so $\vec{c} = \lambda(40\hat{i} - 3\hat{j} + 3\hat{k})$.
    With $2\vec{a} + 3\vec{b} = 41\hat{i} - 5\hat{j} + 5\hat{k}$: $\lambda(1640 + 15 + 15) = 1670 \implies \lambda = 1$.
    Hence $\lvert \vec{c} \rvert^2 = 40^2 + (-3)^2 + 3^2 = 1618$.
17. **b:** $\vec{c} = \vec{a} - \vec{b} = (\alpha - 5)\hat{i} + \hat{j} - 2\hat{k}$.
    Area $= \dfrac{1}{2}\lvert \vec{a} \times \vec{c} \rvert = 5\sqrt{6} \implies \lvert \vec{a} \times \vec{c} \rvert^2 = 600$.
    $$\vec{a} \times \vec{c} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ \alpha & 4 & 2 \\ \alpha - 5 & 1 & -2 \end{vmatrix} = -10\hat{i} + (4\alpha - 10)\hat{j} + (20 - 3\alpha)\hat{k}$$
    So $100 + (4\alpha - 10)^2 + (20 - 3\alpha)^2 = 600 \implies 25\alpha^2 - 200\alpha = 0 \implies \alpha = 8$ (as $\alpha > 0$).
    Thus $\vec{c} = 3\hat{i} + \hat{j} - 2\hat{k}$, and $\lvert \vec{c} \rvert^2 = 9 + 1 + 4 = 14$.
18. **d:** $(\vec{p} - \vec{c}) \times \vec{b} = \vec{0} \implies \vec{p} = \vec{c} + \lambda\vec{b}$.
    Use $\vec{p}\cdot\vec{a} = 0$: $(3 - 3 - 8) + \lambda(12 + 1 - 14) = 0 \implies -8 - \lambda = 0 \implies \lambda = -8$.
    So $\vec{p} = (1 - 32)\hat{i} + (-3 - 8)\hat{j} + (4 - 56)\hat{k} = -31\hat{i} - 11\hat{j} - 52\hat{k}$.
    Hence $\vec{p}\cdot(\hat{i} - \hat{j} - \hat{k}) = -31 + 11 + 52 = 32$.
19. **b:** Since $(\vec{a}\times\vec{b}) \perp \vec{b}$, we have $\vec{b}\cdot\vec{c} = -3\lvert \vec{b} \rvert^2 = -48$.
    By Lagrange's identity, $\lvert \vec{a}\times\vec{b} \rvert^2 = 1(16) - 2^2 = 12$.
    So $\lvert \vec{c} \rvert^2 = 4\lvert \vec{a}\times\vec{b} \rvert^2 + 9\lvert \vec{b} \rvert^2 = 48 + 144 = 192$.
    Thus $\cos^2\alpha = \dfrac{(-48)^2}{16 \times 192} = \dfrac{3}{4} \implies \sin^2\alpha = \dfrac{1}{4} \implies 192\sin^2\alpha = 48$.
20. **c:** $\vec{a}\times(\vec{c} - \vec{b}) = \vec{0} \implies \vec{c} = \vec{b} + \lambda\vec{a} = (\alpha + 6\lambda)\hat{i} + (11 + 9\lambda)\hat{j} + (-2 + 12\lambda)\hat{k}$.
    Dot with $\hat{i} - 2\hat{j} + \hat{k}$: $(\alpha + 6\lambda) - 2(11 + 9\lambda) + (-2 + 12\lambda) = 5 \implies \alpha - 24 = 5 \implies \alpha = 29$.
    Dot with $\vec{a}$: $(6(29) + 99 - 24) + \lambda(36 + 81 + 144) = -12 \implies 249 + 261\lambda = -12 \implies \lambda = -1$.
    So $\vec{c} = 23\hat{i} + 2\hat{j} - 14\hat{k}$, giving $\vec{c}\cdot(\hat{i} + \hat{j} + \hat{k}) = 23 + 2 - 14 = 11$.
21. **a:** Midpoint $= \left(\dfrac{2+4}{2}, \dfrac{3+1}{2}, \dfrac{-1+3}{2}\right) = (3, 2, 1) \implies 3\hat{i} + 2\hat{j} + \hat{k}$.
22. **c:** $\lvert \vec{a} \rvert^2 = 1 + 1 + 1 = 3$ and $\lvert \vec{b} \rvert^2 = 1 + 1 = 2$, so sum $= 5$.
23. **b:** External section formula for ratio $m : n = 3 : 1$: $\dfrac{3\vec{b} - 1\vec{a}}{3 - 1} = \dfrac{3\vec{b} - \vec{a}}{2}$.
24. **b:** $\cos^2 60^\circ + \cos^2 60^\circ + \cos^2\gamma = 1 \implies \dfrac{1}{4} + \dfrac{1}{4} + \cos^2\gamma = 1 \implies \cos\gamma = \dfrac{1}{\sqrt{2}} \implies \gamma = 45^\circ$.
25. **b:** Parallelogram law: $\lvert \vec{a} + \vec{b} \rvert^2 + \lvert \vec{a} - \vec{b} \rvert^2 = 2(\lvert \vec{a} \rvert^2 + \lvert \vec{b} \rvert^2) = 2(9 + 16) = 50$.
26. **b:** $\lvert \hat{a} - \hat{b} \rvert^2 = 2 - 2\cos\theta = 4\sin^2\dfrac{\theta}{2} \implies \lvert \hat{a} - \hat{b} \rvert = 2\sin\dfrac{\theta}{2}$ (for $\theta \in [0, \pi]$).
27. **b:** $3(2) + k(-1) + (-1)(4) = 0 \implies 2 - k = 0 \implies k = 2$.
28. **a:** $\dfrac{2 - 2 + 2}{\sqrt{4 + 4 + 1}} = \dfrac{2}{3}$.
29. **b:** By Lagrange's identity, $(\vec{a}\cdot\vec{b})^2 = 4(25) - 36 = 64 \implies \lvert \vec{a}\cdot\vec{b} \rvert = 8$.
30. **d:** $\vec{AB} = (-1, 2, 0)$, $\vec{AC} = (-1, 0, 2)$. $\vec{AB} \times \vec{AC} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ -1 & 2 & 0 \\ -1 & 0 & 2 \end{vmatrix} = 4\hat{i} + 2\hat{j} + 2\hat{k}$.
    Area $= \dfrac{1}{2}\sqrt{16 + 4 + 4} = \dfrac{1}{2}\sqrt{24} = \sqrt{6}$.
31. **b:** By Cauchy–Schwarz, max $(\vec{a}\cdot\vec{b}) = \lvert \vec{a} \rvert \lvert \vec{b} \rvert = 4 \times 7 = 28$.
32. **a:** $\lvert \vec{a} \times \hat{j} \rvert^2 = a_x^2 + a_z^2 = 2^2 + 1^2 = 5$.
33. **b:** Second vector $= -2 \times$ first vector (negative scalar multiple), so collinear with opposite directions.
34. **a:** $0 = \lvert \vec{a}+\vec{b}+\vec{c}\rvert^2 = 9 + 16 + 25 + 2(\vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{c} + \vec{c}\cdot\vec{a}) \implies$ sum $= -25$.
35. **a:** $\vec{d}_1 \times \vec{d}_2 = (4 - 6)\hat{i} - (12 + 2)\hat{j} + (-9 - 1)\hat{k} = -2\hat{i} - 14\hat{j} - 10\hat{k}$.
    Area $= \dfrac{1}{2}\sqrt{4 + 196 + 100} = \dfrac{1}{2}\sqrt{300} = 5\sqrt{3}$.
36. **b:** Writing $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$, the dot products give $a_1, a_2, a_3$, so the sum recovers $\vec{a}$.
37. **b:** $\vec{a}\cdot(\vec{b} - \vec{c}) = 0 \implies \vec{a} \perp (\vec{b} - \vec{c})$ (assuming $\vec{b} \neq \vec{c}$).
38. **b:** $\vec{AB} = (2, 2, -1)$, so $\lvert \vec{AB} \rvert = \sqrt{4 + 4 + 1} = \sqrt{9} = 3$.
39. **b:** $\lvert 2\vec{a} - \vec{b} \rvert^2 = 4(1) + 4 - 4(1) = 4 \implies \lvert 2\vec{a} - \vec{b} \rvert = 2$.
40. **a:** $(\hat{i} + \hat{j}) \times (\hat{j} + \hat{k}) = \hat{i} - \hat{j} + \hat{k}$. Dividing by $\sqrt{3}$ gives $\dfrac{\hat{i} - \hat{j} + \hat{k}}{\sqrt{3}}$.
