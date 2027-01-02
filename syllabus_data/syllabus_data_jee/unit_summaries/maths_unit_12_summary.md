# Mathematics Unit 12 Summary — Unit 12: Vector Algebra (Sequence 12 of 14 — Official Unit 12)

Subject: Mathematics · Unit 12 (M12) · Estimated Recall: 12 min · Weightage: High (190 PYQs 2019–2026) · Try These: 79 (+4 PYQs)

• Core Concepts & Definitions:
Topic 12.1 — Vectors & Scalars, Types of Vectors, Triangle/Parallelogram Laws of Addition & Section Formula
Suppose a friend texts you: "Walk $5\text{ km}$ from your house." Where do you go? North? East? Toward the station? The number "$5\text{ km}$" tells you **how much** (magnitude), but it leaves out **which way** (direction). Now suppose...
A vector is written with an arrow overhead, such as $\vec{a}$, $\vec{b}$, or $\vec{AB}$ (from tail $A$ to head $B$). Its length (magnitude) is written $|\vec{a}|$ or simply $a$ (always a non-negative real number: $|\vec{a}| \ge 0$).
Pick any fixed reference point $O$ called the **origin**. For any point $P$ in space, the arrow $\vec{OP}$ from $O$ to $P$ is called the **position vector** of $P$, often denoted $\vec{p}$ or $\vec{r}$.

Topic 12.2 — Components of a Vector in 2D and 3D, Magnitude, Unit Vectors and Direction Cosines
Imagine giving directions inside a multi-storey building from the main entrance (origin $O$) to a room $P$.
In Class 10, you found the distance between $(0,0)$ and $(x,y)$ using the Pythagoras theorem: $r = \sqrt{x^2 + y^2}$.
$$\vec{r} = \vec{OP} = x\hat{i} + y\hat{j} + z\hat{k}$$

Topic 12.3 — Scalar (Dot) Product, Angle Between Vectors, Orthogonality and Projection
Imagine pulling a heavy suitcase across an airport floor with a handle angled at $\theta$ above the horizontal.
Suppose $\vec{a}$ and $\vec{b}$ are two non-zero vectors placed tail-to-tail with angle $\theta \in [0, \pi]$ between them (always the **smaller** angle, never the reflex angle):
$$\vec{a} \cdot \vec{b} = \lvert \vec{a} \rvert \lvert \vec{b} \rvert \cos\theta$$

Topic 12.4 — Vector (Cross) Product, Right-Hand Rule, Determinant Form and Area
When you open a tight jar lid or spin a bicycle pedal with a wrench, pushing straight **along** the wrench handle does zero turning.
For two non-zero vectors $\vec{a}$ and $\vec{b}$ with angle $\theta \in [0, \pi]$ between them:
$$\vec{a} \times \vec{b} = \bigl(\lvert \vec{a} \rvert \lvert \vec{b} \rvert \sin\theta\bigr)\hat{n}$$

Topic 12.5 — Lagrange's Identity, Vector Equations and Linear Combinations
Think of two gears working together on a machine shaft: the dot product measures how much two vectors **align** ($\cos\theta$), while the cross product measures how much they **stand perpendicular** ($\sin\theta$).
Start with the Class 10 identity $\sin^2\theta + \cos^2\theta = 1$ and multiply both sides by $\lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2$:
$$\lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2 \sin^2\theta + \lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2 \cos^2\theta = \lvert \vec{a} \rvert^2 \lvert \vec{b} \rvert^2$$

• Key Formulas & Conditions:
Topic 12.1: $$\vec{AB} = \vec{b} - \vec{a}$$
Topic 12.1: $$\hat{a} = \frac{\vec{a}}{|\vec{a}|}$$
Topic 12.1: **Collinearity test (non-zero $\vec{a}, \vec{b}$):** $\vec{a} \parallel \vec{b} \iff \vec{b} = \lambda\vec{a}$ for some $\lambda \in \mathbb{R} \setminus \{0\}$.
Topic 12.1: $$\bigl||\vec{a}| - |\vec{b}|\bigr| \le |\vec{a} \pm \vec{b}| \le |\vec{a}| + |\vec{b}|$$
Topic 12.2: $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$
Topic 12.2: $\hat{i}, \hat{j}, \hat{k}$: mutually perpendicular unit vectors along positive $x$-, $y$-, $z$-axes.
Topic 12.2: $x, y, z \in \mathbb{R}$: scalar components of $\vec{r}$.
Topic 12.2: $\lvert \vec{r} \rvert = \sqrt{x^2 + y^2 + z^2}$
Topic 12.3: $\vec{a} \cdot \vec{b} = \lvert \vec{a} \rvert \lvert \vec{b} \rvert \cos\theta = a_1 b_1 + a_2 b_2 + a_3 b_3$
Topic 12.3: $\theta \in [0, \pi]$: angle between tails of $\vec{a}$ and $\vec{b}$.
Topic 12.3: Properties: Commutative ($\vec{a}\cdot\vec{b} = \vec{b}\cdot\vec{a}$), Distributive ($\vec{a}\cdot(\vec{b}+\vec{c}) = \vec{a}\cdot\vec{b} + \vec{a}\cdot\vec{c}$), Bilinear ($(\lambda\vec{a})\cdot\vec{b} =...
Topic 12.3: Expansion identities:

• Common Mistakes / Exam Traps:
Topic 12.1: **Trap 1 (Reversing Head and Tail):** Writing $\vec{AB} = \vec{a} - \vec{b}$ instead of $\vec{b} - \vec{a}$ flips every single sign in the solution! Always say aloud: "Head minus Tail."
Topic 12.1: **Trap 2 (Weight Swap in Section Formula):** Writing $\frac{m\vec{a} + n\vec{b}}{m + n}$ instead of $\frac{m\vec{b} + n\vec{a}}{m + n}$.
Topic 12.2: **Confusing scalar component with vector component:** The $y$-scalar component of $3\hat{i} - 5\hat{j} + 2\hat{k}$ is $-5$, while the vector component along the $y$-axis is $-5\hat{j}$.
Topic 12.2: **Forgetting the $\pm$ sign for "parallel":** A vector **parallel** to $\vec{a}$ can point in the opposite direction too ($-\hat{a}$). Check whether the question says **same direction** ($+$) or **parallel** ($\pm$).
Topic 12.3: **Head-to-tail angle trap:** In an equilateral triangle $ABC$, the angle between $\vec{AB}$ and $\vec{BC}$ is $120^\circ$ (NOT $60^\circ$), because you must shift them tail-to-tail!
Topic 12.3: **Wrong denominator in projection:** Projection of $\vec{a}$ **on** $\vec{b}$ divides by $\lvert \vec{b} \rvert$ (the vector you project **onto**), not $\lvert \vec{a} \rvert$.
Topic 12.4: **Forgetting the minus sign on the $\hat{j}$ cofactor:** In the $3\times 3$ determinant, the middle term is $-(a_1 b_3 - a_3 b_1)\hat{j} = (a_3 b_1 - a_1 b_3)\hat{j}$.
Topic 12.4: **Missing the factor $\dfrac{1}{2}$ when given diagonals:** For adjacent sides of a parallelogram, Area $= \lvert \vec{a} \times \vec{b} \rvert$; for **diagonals**, Area $= \dfrac{1}{2}\lvert \vec{d}_1 \times \vec{d}_2...

• Quick Shortcuts:
Topic 12.1: **Origin-shifting trick:** In geometry problems involving only vectors along sides of a triangle or parallelogram (with no fixed origin given), freely **set vertex $A$ as the origin $\vec{0}$**!
Topic 12.1: **Matching coefficients of non-collinear vectors:** Whenever you see two collinearity conditions like "$\vec{a} + p\vec{b}$ is collinear with $\vec{c}$" and "$\vec{b} + q\vec{c}$ is collinear with $\vec{a}$", introduce...
Topic 12.2: **Unit-sum shortcut:** If $\vec{a}, \vec{b}, \vec{c}$ are unit vectors and $\lvert \vec{a} - \vec{b} \rvert^2 + \lvert \vec{b} - \vec{c} \rvert^2 + \lvert \vec{c} - \vec{a} \rvert^2 = 9$, then $\lvert \vec{a} + \vec{b}...
Topic 12.2: **Componendo-dividendo:** When given $\dfrac{p + q}{p - q} = \dfrac{u + v}{u - v}$, write $\dfrac{p}{q} = \dfrac{u}{v}$ in one step.
Topic 12.3: **Rhombus test:** $(\vec{a} + \vec{b}) \perp (\vec{a} - \vec{b}) \iff \lvert \vec{a} \rvert = \lvert \vec{b} \rvert$ immediately (diagonals of a parallelogram are perpendicular iff adjacent sides are equal).
Topic 12.3: **Rectangle test:** $\lvert \vec{a} + \vec{b} \rvert = \lvert \vec{a} - \vec{b} \rvert \iff \vec{a} \perp \vec{b}$.
Topic 12.4: **Linear cross-product expansion:** $(p\vec{a} + q\vec{b}) \times (r\vec{a} + s\vec{b}) = (ps - qr)(\vec{a} \times \vec{b})$ immediately (just a $2\times 2$ determinant!).
Topic 12.4: **Instant Pythagoras with cross product:** Since $(\vec{b}\times\vec{a}) \perp \vec{b}$, we always have $\lvert (\vec{b}\times\vec{a}) \pm \vec{b} \rvert^2 = \lvert \vec{b}\times\vec{a} \rvert^2 + \lvert \vec{b}...

• Key Diagrams / Takeaways:
Diagram 12.1 — Vectors & Scalars, Types of Vectors, Triangle/Parallelogram Laws of Addition & Section Formula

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

Diagram 12.2 — Components of a Vector in 2D and 3D, Magnitude, Unit Vectors and Direction Cosines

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

Diagram 12.3 — Scalar (Dot) Product, Angle Between Vectors, Orthogonality and Projection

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

Diagram 12.4 — Vector (Cross) Product, Right-Hand Rule, Determinant Form and Area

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

Diagram 12.5 — Lagrange's Identity, Vector Equations and Linear Combinations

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

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
