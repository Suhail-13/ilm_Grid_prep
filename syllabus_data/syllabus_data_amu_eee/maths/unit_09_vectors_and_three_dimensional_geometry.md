# Unit 09: Vectors and Three-Dimensional Geometry (Class 12)

## Complete List of AMUEEE Topics

- **Topic 9.1: Vectors** — Vectors and scalars, magnitude and direction of a vector, direction cosines and direction ratios, types of vectors (equal, unit, zero, parallel, and collinear vectors), position vector of a point, negative of a vector, components of a vector, addition of vectors, multiplication of a vector by a scalar, position vector of a point dividing a line segment in a given ratio (section formula), dot (scalar) product of vectors, projection of a vector on a line/vector, cross (vector) product of vectors (and scalar triple product / coplanarity as tested in AMUEEE).
- **Topic 9.2: Three-Dimensional Geometry** — Direction cosines and direction ratios of a line joining two points, Cartesian equation and vector equation of a line, coplanar and skew lines, shortest distance between two lines (skew and parallel), Cartesian and vector equation of a plane (normal, point-normal, intercept, and family of planes as tested in AMUEEE), angle between (i) two lines, (ii) two planes, and (iii) a line and a plane, distance of a point from a plane (and perpendicular distance from a point to a line).

---

## Topic 9.1: Vectors

### Concept Deep Dive

#### Everyday Intuition

Think about giving directions to a friend from your school gate to the canteen. Saying "walk $50\text{ m}$" (just a size) is a **scalar** — like temperature ($30^\circ\text{C}$), mass ($5\text{ kg}$), or time ($20\text{ s}$). Saying "walk $50\text{ m}$ east" (size **and** direction) is a **vector** — like displacement, velocity, or force.

In Class 10 coordinate geometry you plotted flat points $(x, y)$ and found lengths with Pythagoras' theorem. Class 12 simply adds height $z$ and puts an arrow from the origin $O(0, 0, 0)$ to $P(x, y, z)$. That arrow is the **position vector** $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$, where $\hat{i}, \hat{j}, \hat{k}$ are unit step-arrows along the $x$-, $y$-, and $z$-axes.

- **Dot product** ($\vec{a}\cdot\vec{b}$) asks: *"How much does arrow $\vec{a}$ pull along arrow $\vec{b}$?"* Just like work done by a force pushing a cart horizontally along the ground — only the forward shadow (projection) counts!
- **Cross product** ($\vec{a}\times\vec{b}$) asks: *"How hard do two arrows twist, and what area do they enclose?"* Like tightening a bolt with a wrench — the push and handle create a turning axis sticking straight **out** perpendicular to both, following your right-hand fingers.

#### Step-by-Step Concept Mechanism

1. **Position Vector, Magnitude, Unit Vector & Direction Cosines:**
   For $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$, the displacement vector is $\overrightarrow{AB} = (x_2 - x_1)\hat{i} + (y_2 - y_1)\hat{j} + (z_2 - z_1)\hat{k}$. For $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$, its length is $|\vec{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}$. Dividing by length shrinks/stretches it to length $1$: $\hat{a} = \frac{\vec{a}}{|\vec{a}|}$ (a **unit vector**). Its components $(l, m, n) = \left(\frac{a_1}{|\vec{a}|}, \frac{a_2}{|\vec{a}|}, \frac{a_3}{|\vec{a}|}\right)$ are the **direction cosines** $(\cos\alpha, \cos\beta, \cos\gamma)$, where $\alpha, \beta, \gamma$ are the angles with $+x, +y, +z$ axes, so $l^2 + m^2 + n^2 = 1$. Any numbers $(a, b, c)$ proportional to $(l, m, n)$ are **direction ratios**.

2. **Types of Vectors & Basic Operations:**
   - **Zero vector** $\vec{0}$: length $0$, indeterminate direction.
   - **Equal vectors**: same magnitude **and** same direction (same components, even if drawn at different starting points).
   - **Negative vector** $-\vec{a}$: same length, exact opposite direction.
   - **Parallel / collinear vectors**: $\vec{b} = \lambda\vec{a}$ for some nonzero scalar $\lambda$ (same line or parallel lines). Three points $A, B, C$ are collinear iff $\overrightarrow{AB} = \lambda\overrightarrow{BC}$.
   - **Addition & scalar multiplication**: Add/subtract component-wise ($\vec{a} \pm \vec{b} = (a_1 \pm b_1)\hat{i} + (a_2 \pm b_2)\hat{j} + (a_3 \pm b_3)\hat{k}$). Geometrically, tip-to-tail gives the triangle law; same-tail gives the parallelogram diagonal. Multiplying by $\lambda$ scales length by $|\lambda|$ (and reverses direction if $\lambda < 0$).

3. **Section Formula:**
   If $A(\vec{a})$ and $B(\vec{b})$ are joined by a segment, the point $P$ dividing $AB$ **internally** in ratio $m:n$ has position vector $\vec{p} = \frac{m\vec{b} + n\vec{a}}{m + n}$ (cross-multiply ratio with the **opposite** endpoint!). For **external** division in ratio $m:n$ ($m \neq n$), change $+$ to $-$: $\vec{p} = \frac{m\vec{b} - n\vec{a}}{m - n}$. The midpoint is $\frac{\vec{a} + \vec{b}}{2}$.

4. **Dot (Scalar) Product & Projection:**
   $\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta = a_1 b_1 + a_2 b_2 + a_3 b_3$ (output is a **number**). If $\vec{a}\cdot\vec{b} = 0$ (for nonzero vectors), $\vec{a} \perp \vec{b}$. Dropping a perpendicular from the tip of $\vec{a}$ onto $\vec{b}$ gives the **scalar projection** $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}$ and the **projection vector** $\left(\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\right)\vec{b}$.

5. **Cross (Vector) Product & Coplanarity:**
   $\vec{a}\times\vec{b} = (|\vec{a}||\vec{b}|\sin\theta)\hat{n}$ (output is a **vector** perpendicular to both $\vec{a}$ and $\vec{b}$ via the right-hand rule). In components, expand the $3 \times 3$ determinant $\det\bigl[(\hat{i},\hat{j},\hat{k});\,(a_1,a_2,a_3);\,(b_1,b_2,b_3)\bigr] = (a_2b_3 - a_3b_2)\hat{i} - (a_1b_3 - a_3b_1)\hat{j} + (a_1b_2 - a_2b_1)\hat{k}$. It is **anti-commutative** ($\vec{b}\times\vec{a} = -\vec{a}\times\vec{b}$), and $|\vec{a}\times\vec{b}|$ equals the area of the parallelogram with adjacent sides $\vec{a}, \vec{b}$ (half that for a triangle). For three vectors $\vec{a}, \vec{b}, \vec{c}$, the **scalar triple product** $[\vec{a}\ \vec{b}\ \vec{c}] = \vec{a}\cdot(\vec{b}\times\vec{c})$ equals the $3\times 3$ determinant of their components; they are **coplanar** (linearly dependent) iff $[\vec{a}\ \vec{b}\ \vec{c}] = 0$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 310" width="820" height="310" role="img" aria-label="Dot product projection and cross product right-hand rule">
  <defs>
    <marker id="u09t1-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="u09t1-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#047857"/>
    </marker>
    <marker id="u09t1-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#b91c1c"/>
    </marker>
    <marker id="u09t1-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="310" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Left Panel: Dot Product & Projection -->
  <rect x="16" y="16" width="388" height="278" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="210" y="42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0f172a">Dot Product &amp; Projection of a on b</text>
  <!-- b vector -->
  <line x1="60" y1="205" x2="360" y2="205" stroke="#047857" stroke-width="3" marker-end="url(#u09t1-arr-green)"/>
  <text x="368" y="210" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#047857">b</text>
  <!-- a vector -->
  <line x1="60" y1="205" x2="232" y2="85" stroke="#1d4ed8" stroke-width="3" marker-end="url(#u09t1-arr-blue)"/>
  <text x="220" y="75" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#1d4ed8">a</text>
  <!-- perpendicular drop -->
  <line x1="232" y1="85" x2="232" y2="205" stroke="#64748b" stroke-width="2" stroke-dasharray="5,4"/>
  <!-- right angle mark -->
  <polyline points="220,205 220,193 232,193" fill="none" stroke="#475569" stroke-width="1.5"/>
  <!-- highlighted projection segment -->
  <line x1="60" y1="205" x2="226" y2="205" stroke="#b91c1c" stroke-width="5" opacity="0.85"/>
  <circle cx="60" cy="205" r="4" fill="#0f172a"/>
  <text x="48" y="223" font-family="system-ui, sans-serif" font-size="12" fill="#334155">O</text>
  <circle cx="232" cy="205" r="3.5" fill="#b91c1c"/>
  <text x="236" y="223" font-family="system-ui, sans-serif" font-size="12" fill="#334155">M</text>
  <!-- angle arc -->
  <path d="M106,205 A46,46 0 0,0 98,179" fill="none" stroke="#d97706" stroke-width="2"/>
  <text x="114" y="191" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#b45309">θ</text>
  <!-- projection bracket -->
  <line x1="60" y1="232" x2="60" y2="244" stroke="#b91c1c" stroke-width="1.5"/>
  <line x1="232" y1="232" x2="232" y2="244" stroke="#b91c1c" stroke-width="1.5"/>
  <line x1="60" y1="238" x2="232" y2="238" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="146" y="257" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#991b1b">Scalar proj = |a|cosθ = (a·b) / |b|</text>
  <text x="210" y="278" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" fill="#475569">Projection vector = ((a·b) / |b|²) b</text>
  <!-- Right Panel: Cross Product & Right-Hand Rule -->
  <rect x="416" y="16" width="388" height="278" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="610" y="42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0f172a">Cross Product &amp; Right-Hand Rule</text>
  <!-- parallelogram -->
  <polygon points="480,225 650,225 735,155 565,155" fill="#dbeafe" fill-opacity="0.55" stroke="#93c5fd" stroke-width="1.5"/>
  <!-- height dashed -->
  <line x1="565" y1="155" x2="565" y2="225" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
  <polyline points="555,225 555,215 565,215" fill="none" stroke="#475569" stroke-width="1.3"/>
  <text x="571" y="196" font-family="system-ui, sans-serif" font-size="11" fill="#475569">h = |b|sinθ</text>
  <!-- vector a -->
  <line x1="480" y1="225" x2="646" y2="225" stroke="#1d4ed8" stroke-width="3" marker-end="url(#u09t1-arr-blue)"/>
  <text x="655" y="230" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#1d4ed8">a</text>
  <!-- vector b -->
  <line x1="480" y1="225" x2="562" y2="158" stroke="#047857" stroke-width="3" marker-end="url(#u09t1-arr-green)"/>
  <text x="546" y="149" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#047857">b</text>
  <!-- a x b normal pointing up -->
  <line x1="480" y1="225" x2="480" y2="75" stroke="#7c3aed" stroke-width="3.5" marker-end="url(#u09t1-arr-purple)"/>
  <text x="492" y="84" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#6d28d9">a × b (⊥ to both)</text>
  <!-- right angle markers at origin -->
  <polyline points="480,209 496,209 496,225" fill="none" stroke="#7c3aed" stroke-width="1.4"/>
  <!-- curl hint (right-hand rule) -->
  <path d="M518,225 A38,38 0 0,0 508,200" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#u09t1-arr-red)"/>
  <text x="526" y="213" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#b45309">θ</text>
  <text x="645" y="185" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#1e40af">Area = |a × b|</text>
  <circle cx="480" cy="225" r="4" fill="#0f172a"/>
  <text x="466" y="238" font-family="system-ui, sans-serif" font-size="12" fill="#334155">O</text>
  <!-- curl direction note -->
  <text x="610" y="257" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#5b21b6">Curl fingers from a to b → thumb gives a × b</text>
  <text x="610" y="278" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" fill="#475569">b × a = −(a × b)   |   Triangle area = ½|a × b|</text>
</svg>

#### Formulas, Symbols & Conditions

- **Magnitude & Unit Vector:** $|\vec{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}$; $\hat{a} = \frac{\vec{a}}{|\vec{a}|}$ (valid only for $\vec{a} \neq \vec{0}$). A vector of magnitude $k$ along $\vec{a}$ is $k\hat{a}$.
- **Direction Cosines:** $l = \cos\alpha = \frac{a_1}{|\vec{a}|}$, $m = \cos\beta = \frac{a_2}{|\vec{a}|}$, $n = \cos\gamma = \frac{a_3}{|\vec{a}|}$; identities $l^2 + m^2 + n^2 = 1$ and $\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2$.
- **Section Formula:** Internal ratio $m:n$: $\vec{p} = \frac{m\vec{b} + n\vec{a}}{m + n}$ (coefficients sum to $1$). External ratio $m:n$ ($m \neq n$): $\vec{p} = \frac{m\vec{b} - n\vec{a}}{m - n}$. Centroid of $\triangle ABC$: $\frac{\vec{a} + \vec{b} + \vec{c}}{3}$.
- **Dot Product:** $\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta = a_1b_1 + a_2b_2 + a_3b_3$; $\cos\theta = \frac{\vec{a}\cdot\vec{b}}{|\vec{a}||\vec{b}|}$. Commutative: $\vec{a}\cdot\vec{b} = \vec{b}\cdot\vec{a}$. Perpendicularity ($\vec{a}, \vec{b} \neq \vec{0}$): $\vec{a}\cdot\vec{b} = 0$. Note $\vec{a}\cdot\vec{a} = |\vec{a}|^2$ and $\hat{i}\cdot\hat{i}=\hat{j}\cdot\hat{j}=\hat{k}\cdot\hat{k}=1$, distinct pairs $= 0$.
- **Projections:** Scalar projection of $\vec{a}$ on $\vec{b}$ is $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}$ (signed; magnitude is $\frac{|\vec{a}\cdot\vec{b}|}{|\vec{b}|}$). Vector projection (component of $\vec{a}$ along $\vec{b}$) is $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\vec{b}$. Orthogonal part is $\vec{a} - \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\vec{b}$.
- **Cross Product:** $\vec{a}\times\vec{b} = (|\vec{a}||\vec{b}|\sin\theta)\hat{n}$; unit normals to both $\vec{a}$ and $\vec{b}$ are $\pm\frac{\vec{a}\times\vec{b}}{|\vec{a}\times\vec{b}|}$ (when non-parallel). Parallelism: $\vec{a}\times\vec{b} = \vec{0}$. Cyclic triad: $\hat{i}\times\hat{j}=\hat{k}$, $\hat{j}\times\hat{k}=\hat{i}$, $\hat{k}\times\hat{i}=\hat{j}$; self-cross $= \vec{0}$.
- **Area & Lagrange Identity:** Parallelogram area $= |\vec{a}\times\vec{b}|$ (sides) or $\frac{1}{2}|\vec{d}_1\times\vec{d}_2|$ (diagonals). Triangle area $= \frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|$. Identity: $|\vec{a}\times\vec{b}|^2 + (\vec{a}\cdot\vec{b})^2 = |\vec{a}|^2|\vec{b}|^2$.
- **Parallelogram Norm Identity:** $|\vec{a} + \vec{b}|^2 + |\vec{a} - \vec{b}|^2 = 2(|\vec{a}|^2 + |\vec{b}|^2)$.
- **Scalar & Vector Triple Products:** $[\vec{a}\ \vec{b}\ \vec{c}] = \vec{a}\cdot(\vec{b}\times\vec{c}) = \det[\vec{a}, \vec{b}, \vec{c}]$ (cyclic invariant; $= 0$ iff coplanar). BAC–CAB rule: $\vec{a}\times(\vec{b}\times\vec{c}) = (\vec{a}\cdot\vec{c})\vec{b} - (\vec{a}\cdot\vec{b})\vec{c}$.
- **Symbols:** $\vec{a}$ vector; $|\vec{a}|$ magnitude; $\hat{a}$ unit vector; $\theta \in [0, \pi]$ angle between tail-to-tail vectors.

#### Common Mistakes & Traps

- **Forgetting the minus sign in the $\hat{j}$ cofactor** of $\vec{a}\times\vec{b}$: it is $-(a_1b_3 - a_3b_1)\hat{j} = (a_3b_1 - a_1b_3)\hat{j}$.
- **Mixing up "projection of $\vec{a}$ on $\vec{b}$" with "projection of $\vec{b}$ on $\vec{a}$"**: always divide by the magnitude of the vector **on/along** which you project ($\vec{b}$).
- **Dividing by $|\vec{b}|$ instead of $|\vec{b}|^2$** when asked for the **vector** projection $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\vec{b}$.
- **Swapping ratios in the section formula**: for $AP:PB = m:n$, $m$ multiplies $\vec{b}$ and $n$ multiplies $\vec{a}$.
- **Taking $\vec{a}\cdot\vec{b} = \vec{a}\cdot\vec{c}$ to imply $\vec{b} = \vec{c}$**: cancellation fails for dot and cross products; it only means $\vec{a}\perp(\vec{b}-\vec{c})$ (or $\vec{a}\parallel(\vec{b}-\vec{c})$ for cross product).
- **Missing the factor $\frac{1}{2}$ for triangle area** (or forgetting that diagonal formula for parallelogram area also carries $\frac{1}{2}$).

#### AMUEEE Speed Shortcuts

- **Unit-vector sum/difference shortcut:** For unit vectors $\hat{a}, \hat{b}$ with angle $\theta$, $|\hat{a}+\hat{b}| = 2\cos(\theta/2)$ and $|\hat{a}-\hat{b}| = 2\sin(\theta/2)$. If $|\hat{a}+\hat{b}|=1$, then $\theta=120^\circ$ and $|\hat{a}-\hat{b}|=\sqrt{3}$ instantly!
- **Orthogonal decomposition Pythagoras:** Whenever $\vec{w} = \vec{u} + \vec{v}$ with $\vec{u}\parallel\vec{d}$ and $\vec{v}\perp\vec{d}$, immediately use $|\vec{u}|^2 + |\vec{v}|^2 = |\vec{w}|^2$ — no need to compute $\vec{u}$ or $\vec{v}$!
- **Check cross-product options by dot product:** To find a vector perpendicular to $\vec{a}$ and $\vec{b}$, simply dot each option with $\vec{a}$ and $\vec{b}$ — the unique option giving $0$ both times (with norm $1$ if unit vector) wins in seconds!
- **Identity for $|\hat{i}\times\vec{a}|^2 + |\hat{j}\times\vec{a}|^2 + |\hat{k}\times\vec{a}|^2$:** Always equals $2|\vec{a}|^2$ (test with $\vec{a} = \hat{i}$: $0 + 1 + 1 = 2$).
- **Three-vector sum zero ($\vec{a}+\vec{b}+\vec{c}=\vec{0}$):** Square $\vec{a}+\vec{b}=-\vec{c}$ directly to get $\cos\theta_{ab} = \frac{c^2 - a^2 - b^2}{2ab}$, and remember $\vec{a}\cdot\vec{b}+\vec{b}\cdot\vec{c}+\vec{c}\cdot\vec{a} = -\frac{a^2+b^2+c^2}{2}$.

---

### Solved Examples

#### Example 1 (Basic)
Find the magnitude, unit vector, and direction cosines of $\vec{a} = 2\hat{i} - 3\hat{j} + 6\hat{k}$.

**Solution:**
1. Magnitude: $|\vec{a}| = \sqrt{2^2 + (-3)^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$.
2. Unit vector: $\hat{a} = \frac{\vec{a}}{|\vec{a}|} = \frac{2}{7}\hat{i} - \frac{3}{7}\hat{j} + \frac{6}{7}\hat{k}$.
3. Direction cosines: $l = \frac{2}{7}$, $m = -\frac{3}{7}$, $n = \frac{6}{7}$.
4. Quick check: $l^2 + m^2 + n^2 = \frac{4 + 9 + 36}{49} = 1$.

#### Example 2 (Basic–Intermediate)
Find the coordinates of the point dividing the line segment joining $A(2, -1, 4)$ and $B(7, 4, -6)$ in the ratio $2:3$ (i) internally and (ii) externally.

**Solution:**
Let $\vec{a} = (2, -1, 4)$ and $\vec{b} = (7, 4, -6)$, with $m = 2$, $n = 3$.
1. Internal division:
   $$\vec{p} = \frac{2\vec{b} + 3\vec{a}}{2 + 3} = \frac{2(7, 4, -6) + 3(2, -1, 4)}{5} = \frac{(14+6,\ 8-3,\ -12+12)}{5} = \frac{(20, 5, 0)}{5} = (4, 1, 0).$$
2. External division:
   $$\vec{q} = \frac{2\vec{b} - 3\vec{a}}{2 - 3} = \frac{(14-6,\ 8+3,\ -12-12)}{-1} = -(8, 11, -24) = (-8, -11, 24).$$

#### Example 3 (Intermediate)
Let $\vec{a} = 2\hat{i} + 3\hat{j} + 2\hat{k}$ and $\vec{b} = \hat{i} + 2\hat{j} + \hat{k}$. Find the scalar projection and vector projection of $\vec{a}$ on $\vec{b}$, and decompose $\vec{a} = \vec{a}_{\parallel} + \vec{a}_{\perp}$ where $\vec{a}_{\parallel} \parallel \vec{b}$ and $\vec{a}_{\perp} \perp \vec{b}$.

**Solution:**
1. $\vec{a}\cdot\vec{b} = (2)(1) + (3)(2) + (2)(1) = 10$.
2. $|\vec{b}| = \sqrt{1^2 + 2^2 + 1^2} = \sqrt{6}$, so $|\vec{b}|^2 = 6$.
3. Scalar projection $= \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|} = \frac{10}{\sqrt{6}} = \frac{5\sqrt{6}}{3}$.
4. Vector projection $\vec{a}_{\parallel} = \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\vec{b} = \frac{10}{6}(\hat{i} + 2\hat{j} + \hat{k}) = \frac{5}{3}\hat{i} + \frac{10}{3}\hat{j} + \frac{5}{3}\hat{k}$.
5. Orthogonal part $\vec{a}_{\perp} = \vec{a} - \vec{a}_{\parallel} = \frac{1}{3}\hat{i} - \frac{1}{3}\hat{j} + \frac{1}{3}\hat{k}$.
6. Check: $\vec{a}_{\perp}\cdot\vec{b} = \frac{1}{3}(1 - 2 + 1) = 0$.

#### Example 4 (Challenging)
Find the area of $\triangle ABC$ with vertices $A(1, 1, 2)$, $B(2, 3, 5)$, and $C(1, 5, 5)$, and determine the two unit vectors perpendicular to the plane of $\triangle ABC$.

**Solution:**
1. Edge vectors from $A$: $\overrightarrow{AB} = (1, 2, 3)$ and $\overrightarrow{AC} = (0, 4, 3)$.
2. Cross product:
   $$\overrightarrow{AB}\times\overrightarrow{AC} = (2\cdot 3 - 3\cdot 4)\hat{i} - (1\cdot 3 - 3\cdot 0)\hat{j} + (1\cdot 4 - 2\cdot 0)\hat{k} = -6\hat{i} - 3\hat{j} + 4\hat{k}.$$
3. Magnitude: $|\overrightarrow{AB}\times\overrightarrow{AC}| = \sqrt{(-6)^2 + (-3)^2 + 4^2} = \sqrt{36 + 9 + 16} = \sqrt{61}$.
4. Area of $\triangle ABC = \frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}| = \frac{\sqrt{61}}{2}\text{ sq. units}$.
5. Unit normals: $\pm\frac{-6\hat{i} - 3\hat{j} + 4\hat{k}}{\sqrt{61}}$.

#### Example 5 (AMUEEE Entrance Level)
If $\vec{a}, \vec{b}, \vec{c}$ are three vectors such that $\vec{a} + \vec{b} + \vec{c} = \vec{0}$ and $|\vec{a}| = 3$, $|\vec{b}| = 5$, $|\vec{c}| = 7$, find the angle between $\vec{a}$ and $\vec{b}$.

**Solution:**
Isolate $\vec{c}$ so that only $\vec{a}$ and $\vec{b}$ appear in the dot product:
$$\vec{a} + \vec{b} = -\vec{c}.$$
Take the squared magnitude of both sides:
$$|\vec{a}|^2 + |\vec{b}|^2 + 2(\vec{a}\cdot\vec{b}) = |\vec{c}|^2.$$
Substitute $|\vec{a}| = 3$, $|\vec{b}| = 5$, $|\vec{c}| = 7$:
$$9 + 25 + 2(3)(5)\cos\theta = 49 \implies 30\cos\theta = 15 \implies \cos\theta = \frac{1}{2}.$$
Hence the angle between $\vec{a}$ and $\vec{b}$ is $\theta = \frac{\pi}{3}$ ($60^\circ$).

---

### "Try These" Practice Questions

1. **[AMUEEE 2015]** If $\mathbf{a} = 4\hat{\mathbf{i}} + 6\hat{\mathbf{j}}$ and $\mathbf{b} = 3\hat{\mathbf{j}} + 4\hat{\mathbf{k}}$, then the vector form of component of $\mathbf{a}$ along $\mathbf{b}$ is
a) $\frac{18}{10\sqrt{3}}(3\hat{\mathbf{j}} + 4\hat{\mathbf{k}})$
b) $\frac{18}{25}(3\hat{\mathbf{j}} + 4\hat{\mathbf{k}})$
c) $\frac{18}{\sqrt{3}}(3\hat{\mathbf{j}} + 4\hat{\mathbf{k}})$
d) $\frac{18}{25}(4\hat{\mathbf{i}} + 6\hat{\mathbf{j}})$

2. **[AMUEEE 2017]** If the sum of two unit vectors is again a unit vector, then magnitude of their difference is
a) $0$
b) $1$
c) $\sqrt{3}$
d) $2$

3. **[AMUEEE 2017]** Let $A$ and $B$ be two points with position vectors $\vec{a}$ and $\vec{b}$ respectively and let $C$ be a point dividing $AB$ internally and the position vector of $C$ on $AB$ is $\vec{c} = \lambda\vec{a} + \mu\vec{b}$, then
a) $\lambda + \mu = 0$
b) $\lambda + \mu = 1$
c) $\lambda + \mu < 1$
d) $\lambda + \mu > 1$

4. **[AMUEEE 2023]** Projection of the vector $\hat{i} - 2\hat{j} + \hat{k}$ on $4\hat{i} - 4\hat{j} + 7\hat{k}$ is :
a) $\frac{\sqrt{6}}{10}$
b) $\frac{19}{9}$
c) $\frac{9}{19}$
d) $\frac{9}{\sqrt{6}}$

5. **[AMUEEE 2024]** A unit vector $\vec{a}_{AB}$ in the direction of vector $A(1, 0, 1)$ to $B(3, 2, 0)$ is :
a) $2\hat{i} + 2\hat{j} - \hat{k}$
b) $\frac{1}{3}(\hat{i} - \hat{k})$
c) $\frac{1}{3}(3\hat{i} + 2\hat{j})$
d) $\frac{2}{3}\hat{i} + \frac{2}{3}\hat{j} - \frac{1}{3}\hat{k}$

6. **[Practice Question]** What is the magnitude of the vector $\vec{v} = 3\hat{i} - 4\hat{j} + 12\hat{k}$?
a) $11$
b) $12$
c) $13$
d) $19$

7. **[Practice Question]** For what value of $k$ are the vectors $\vec{a} = 2\hat{i} + k\hat{j} + \hat{k}$ and $\vec{b} = 4\hat{i} - 2\hat{j} - 2\hat{k}$ perpendicular?
a) $3$
b) $-3$
c) $5$
d) $-5$

8. **[Practice Question]** If the vectors $\vec{a} = 2\hat{i} + 3\hat{j} - \hat{k}$ and $\vec{b} = 4\hat{i} + 6\hat{j} + p\hat{k}$ are parallel, then the value of $p$ is
a) $2$
b) $1$
c) $-1$
d) $-2$

9. **[Practice Question]** The position vector of the point dividing the join of $A(1, 2, -1)$ and $B(4, -1, 5)$ internally in the ratio $1 : 2$ is
a) $3\hat{i} + \hat{j} + \hat{k}$
b) $2\hat{i} + \hat{j} + \hat{k}$
c) $2\hat{i} - \hat{j} + 3\hat{k}$
d) $3\hat{i} + 2\hat{j} + \hat{k}$

10. **[Practice Question]** If $|\vec{a}| = 2$, $|\vec{b}| = 3$ and $\vec{a}\cdot\vec{b} = 3\sqrt{2}$, then the acute angle between $\vec{a}$ and $\vec{b}$ is
a) $\frac{\pi}{6}$
b) $\frac{\pi}{3}$
c) $\frac{\pi}{4}$
d) $\frac{\pi}{2}$

11. **[Practice Question]** The direction cosines of the vector $-2\hat{i} + \hat{j} - 2\hat{k}$ are
a) $-\frac{2}{3}, \frac{1}{3}, -\frac{2}{3}$
b) $\frac{2}{3}, \frac{1}{3}, \frac{2}{3}$
c) $-\frac{2}{\sqrt{5}}, \frac{1}{\sqrt{5}}, -\frac{2}{\sqrt{5}}$
d) $-\frac{2}{9}, \frac{1}{9}, -\frac{2}{9}$

12. **[Practice Question]** The area of the parallelogram whose adjacent sides are $\vec{a} = \hat{i} - \hat{j} + 3\hat{k}$ and $\vec{b} = 2\hat{i} - 7\hat{j} + \hat{k}$ is
a) $15\text{ sq. units}$
b) $\frac{15\sqrt{2}}{2}\text{ sq. units}$
c) $30\text{ sq. units}$
d) $15\sqrt{2}\text{ sq. units}$

13. **[Practice Question]** If $\vec{a}$ and $\vec{b}$ are nonzero vectors satisfying $|\vec{a}\cdot\vec{b}| = |\vec{a}\times\vec{b}|$, then the acute angle between them is
a) $\frac{\pi}{6}$
b) $\frac{\pi}{4}$
c) $\frac{\pi}{3}$
d) $\frac{\pi}{2}$

14. **[Practice Question]** If $\hat{a}$ and $\hat{b}$ are unit vectors inclined at an angle $\theta \in [0, \pi]$, then $|\hat{a} - \hat{b}|$ equals
a) $2\cos\left(\frac{\theta}{2}\right)$
b) $\sin\left(\frac{\theta}{2}\right)$
c) $2\sin\left(\frac{\theta}{2}\right)$
d) $\cos\left(\frac{\theta}{2}\right)$

15. **[Practice Question]** The collinear points $A(1, 2, 3)$, $B(3, 4, 7)$, and $C(-3, -2, -5)$ satisfy which division relation?
a) $B$ divides $AC$ externally in the ratio $1 : 3$
b) $B$ divides $AC$ internally in the ratio $1 : 3$
c) $B$ divides $AC$ internally in the ratio $1 : 2$
d) $B$ divides $AC$ externally in the ratio $2 : 3$

#### Answer Key (Topic 9.1)

1. b
2. c
3. b
4. b
5. d
6. c
7. a
8. d
9. b
10. c
11. a
12. d
13. b
14. c
15. a

#### Step-by-Step Solutions (Topic 9.1)

1. **b:** $\mathbf{a}\cdot\mathbf{b} = (4)(0) + (6)(3) + (0)(4) = 18$ and $|\mathbf{b}|^2 = 3^2 + 4^2 = 25$. Hence the vector projection of $\mathbf{a}$ along $\mathbf{b}$ is $\frac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{b}|^2}\mathbf{b} = \frac{18}{25}(3\hat{\mathbf{j}} + 4\hat{\mathbf{k}})$.
2. **c:** Let $|\vec{a}| = |\vec{b}| = 1$ and $|\vec{a} + \vec{b}| = 1$. By the parallelogram identity, $|\vec{a} + \vec{b}|^2 + |\vec{a} - \vec{b}|^2 = 2(|\vec{a}|^2 + |\vec{b}|^2) \implies 1 + |\vec{a} - \vec{b}|^2 = 4 \implies |\vec{a} - \vec{b}| = \sqrt{3}$.
3. **b:** If $C$ divides $AB$ internally in ratio $m : n$ ($m, n > 0$), then $\vec{c} = \frac{n}{m+n}\vec{a} + \frac{m}{m+n}\vec{b}$, so $\lambda + \mu = \frac{n + m}{m + n} = 1$.
4. **b:** Scalar projection $= \frac{(1)(4) + (-2)(-4) + (1)(7)}{\sqrt{4^2 + (-4)^2 + 7^2}} = \frac{4 + 8 + 7}{\sqrt{81}} = \frac{19}{9}$.
5. **d:** $\overrightarrow{AB} = (3 - 1)\hat{i} + (2 - 0)\hat{j} + (0 - 1)\hat{k} = 2\hat{i} + 2\hat{j} - \hat{k}$, with $|\overrightarrow{AB}| = \sqrt{4 + 4 + 1} = 3$. Thus $\vec{a}_{AB} = \frac{2}{3}\hat{i} + \frac{2}{3}\hat{j} - \frac{1}{3}\hat{k}$.
6. **c:** $|\vec{v}| = \sqrt{3^2 + (-4)^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$.
7. **a:** Perpendicularity gives $\vec{a}\cdot\vec{b} = 0 \implies (2)(4) + (k)(-2) + (1)(-2) = 0 \implies 6 - 2k = 0 \implies k = 3$.
8. **d:** For parallel vectors, component ratios are equal: $\frac{4}{2} = \frac{6}{3} = \frac{p}{-1} \implies 2 = -p \implies p = -2$.
9. **b:** Using the internal section formula with $m = 1, n = 2$: $\vec{p} = \frac{1(4, -1, 5) + 2(1, 2, -1)}{1 + 2} = \frac{(6, 3, 3)}{3} = (2, 1, 1) = 2\hat{i} + \hat{j} + \hat{k}$.
10. **c:** $\cos\theta = \frac{\vec{a}\cdot\vec{b}}{|\vec{a}||\vec{b}|} = \frac{3\sqrt{2}}{2 \times 3} = \frac{1}{\sqrt{2}} \implies \theta = \frac{\pi}{4}$.
11. **a:** Length $= \sqrt{(-2)^2 + 1^2 + (-2)^2} = \sqrt{9} = 3$. Dividing each component by $3$ gives $-\frac{2}{3}, \frac{1}{3}, -\frac{2}{3}$.
12. **d:** $\vec{a}\times\vec{b} = (-1 + 21)\hat{i} - (1 - 6)\hat{j} + (-7 + 2)\hat{k} = 20\hat{i} + 5\hat{j} - 5\hat{k}$. Area $= |\vec{a}\times\vec{b}| = \sqrt{400 + 25 + 25} = \sqrt{450} = 15\sqrt{2}\text{ sq. units}$.
13. **b:** $|\vec{a}||\vec{b}||\cos\theta| = |\vec{a}||\vec{b}|\sin\theta \implies \tan\theta = 1$ (since $\vec{a}, \vec{b} \neq \vec{0}$ and $\theta \in [0, \pi/2]$) $\implies \theta = \frac{\pi}{4}$.
14. **c:** $|\hat{a} - \hat{b}|^2 = |\hat{a}|^2 + |\hat{b}|^2 - 2\cos\theta = 2(1 - \cos\theta) = 4\sin^2\left(\frac{\theta}{2}\right)$. Since $\frac{\theta}{2} \in [0, \pi/2]$, taking the positive square root gives $2\sin\left(\frac{\theta}{2}\right)$.
15. **a:** We have $\overrightarrow{AB} = (2, 2, 4)$ and $\overrightarrow{BC} = (-6, -6, -12) = -3\overrightarrow{AB}$. Checking external division in ratio $1 : 3$: $\frac{1(-3, -2, -5) - 3(1, 2, 3)}{1 - 3} = \frac{(-6, -8, -14)}{-2} = (3, 4, 7) = B$.

---

## Topic 9.2: Three-Dimensional Geometry

### Concept Deep Dive

#### Everyday Intuition

Picture the room you are sitting in. The straight edge of a laser beam from a pointer $(x_1, y_1, z_1)$ aimed in direction $(a, b, c)$ is a **3D line**. A flat wall, ceiling, or glass sheet is a **plane**.

In 2D (Class 10), two lines that are not parallel *must* cross. In 3D space, think of two straight airplane contrails flying at different heights in different directions — they are **not parallel**, yet they **never collide**! Those are **skew lines**, and the shortest distance between them is the unique vertical ladder that meets both paths at right angles.

And how do you pin down a flat wall (plane) in 3D? You only need one point on it and one rod sticking straight out at $90^\circ$ to it — the **normal vector** $\vec{n}$. Every point on the wall forms an arrow perpendicular to $\vec{n}$!

#### Step-by-Step Concept Mechanism

1. **Direction Ratios & Cosines of a Line Joining Two Points:**
   For $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$, the direction ratios are $(x_2 - x_1, y_2 - y_1, z_2 - z_1)$, and dividing by $AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$ yields the direction cosines (with $\pm$ depending on orientation).

2. **Equation of a Line (Vector & Cartesian):**
   Start at point $A(\vec{a}) = (x_1, y_1, z_1)$ and march $\lambda$ steps along direction $\vec{b} = a\hat{i} + b\hat{j} + c\hat{k}$:
   $$\vec{r} = \vec{a} + \lambda\vec{b} \iff \frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c} = \lambda.$$
   The general point on the line is $(x_1 + a\lambda, y_1 + b\lambda, z_1 + c\lambda)$. Note: to find the **foot of perpendicular** from an external point $P$ to a line, drop this general point $Q(\lambda)$ and enforce $\overrightarrow{PQ}\cdot\vec{b} = 0$. (For a line given as the intersection of two planes, its direction vector is $\vec{n}_1 \times \vec{n}_2$!)

3. **Coplanar vs. Skew Lines & Shortest Distance:**
   Given $L_1: \vec{r} = \vec{a}_1 + \lambda\vec{b}_1$ and $L_2: \vec{r} = \vec{a}_2 + \mu\vec{b}_2$:
   - If $\vec{b}_1 \times \vec{b}_2 \neq \vec{0}$ (non-parallel): project the connector $\vec{a}_2 - \vec{a}_1$ onto the common perpendicular $\vec{b}_1 \times \vec{b}_2$ to get $d = \frac{|(\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2)|}{|\vec{b}_1 \times \vec{b}_2|}$. If $d = 0$, the lines **intersect** (hence are **coplanar**); if $d > 0$, they are **skew**.
   - If $\vec{b}_1 \parallel \vec{b}_2$ (parallel lines, share direction $\vec{b}$): $d = \frac{|(\vec{a}_2 - \vec{a}_1)\times\vec{b}|}{|\vec{b}|}$.

4. **Equation of a Plane & Distance of a Point from a Plane:**
   A plane through $\vec{a}(x_1, y_1, z_1)$ with normal $\vec{n} = A\hat{i} + B\hat{j} + C\hat{k}$ obeys $(\vec{r} - \vec{a})\cdot\vec{n} = 0$, or $Ax + By + Cz + D = 0$ (normal vector is literally the coefficient triple $(A, B, C)$!).
   - **Normal form:** $\vec{r}\cdot\hat{n} = p$ ($p \ge 0$ is distance from origin).
   - **Intercept form:** $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$ (cuts axes at $(a,0,0), (0,b,0), (0,0,c)$).
   - **Family of planes through intersection** of $P_1 = 0$ and $P_2 = 0$: $P_1 + \lambda P_2 = 0$.
   - **Perpendicular distance** from $P(x_1, y_1, z_1)$ to $Ax + By + Cz + D = 0$ is $d = \frac{|Ax_1 + By_1 + Cz_1 + D|}{\sqrt{A^2 + B^2 + C^2}}$.

5. **Three Angle Formulas:**
   - **Two lines** ($\vec{b}_1, \vec{b}_2$): $\cos\theta = \frac{|\vec{b}_1\cdot\vec{b}_2|}{|\vec{b}_1||\vec{b}_2|}$ (acute angle).
   - **Two planes** ($\vec{n}_1, \vec{n}_2$): $\cos\theta = \frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1||\vec{n}_2|}$ (same as angle between normals!).
   - **Line and plane** ($\vec{b}$ and $\vec{n}$): the angle $\phi$ between $\vec{b}$ and $\vec{n}$ is the *complement* of the angle $\theta$ between the line and plane ($\theta = 90^\circ - \phi$), so **use sine**: $\sin\theta = \frac{|\vec{b}\cdot\vec{n}|}{|\vec{b}||\vec{n}|}$!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 320" width="820" height="320" role="img" aria-label="Skew lines shortest distance and plane normal geometry">
  <defs>
    <marker id="u09t2-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="u09t2-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/>
    </marker>
    <marker id="u09t2-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#b91c1c"/>
    </marker>
    <marker id="u09t2-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="320" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Left Panel: Skew Lines & Shortest Distance -->
  <rect x="16" y="16" width="388" height="288" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="210" y="42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0f172a">Skew Lines &amp; Shortest Distance</text>
  <!-- Lower Line L2 -->
  <line x1="48" y1="226" x2="365" y2="180" stroke="#0f766e" stroke-width="3"/>
  <text x="372" y="182" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f766e">L₂</text>
  <text x="308" y="210" font-family="system-ui, sans-serif" font-size="11.5" fill="#0f766e">dir: b₂</text>
  <!-- White halo gap so L1 clearly passes in front of L2 -->
  <line x1="62" y1="95" x2="356" y2="155" stroke="#ffffff" stroke-width="10"/>
  <!-- Upper Line L1 -->
  <line x1="62" y1="95" x2="356" y2="155" stroke="#1d4ed8" stroke-width="3"/>
  <text x="364" y="158" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">L₁</text>
  <text x="295" y="128" font-family="system-ui, sans-serif" font-size="11.5" fill="#1d4ed8">dir: b₁</text>
  <!-- Points a1 and a2 and connector -->
  <circle cx="110" cy="105" r="4" fill="#1d4ed8"/>
  <text x="98" y="92" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#1e3a8a">A₁(a₁)</text>
  <circle cx="122" cy="215" r="4" fill="#0f766e"/>
  <text x="100" y="236" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#115e59">A₂(a₂)</text>
  <line x1="110" y1="105" x2="122" y2="215" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5,4"/>
  <text x="72" y="168" font-family="system-ui, sans-serif" font-size="11" fill="#475569">a₂ − a₁</text>
  <!-- Common perpendicular PQ -->
  <line x1="210" y1="125" x2="210" y2="202" stroke="#b91c1c" stroke-width="3"/>
  <circle cx="210" cy="125" r="4" fill="#b91c1c"/>
  <circle cx="210" cy="202" r="4" fill="#b91c1c"/>
  <text x="218" y="120" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#991b1b">P</text>
  <text x="218" y="218" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#991b1b">Q</text>
  <!-- Right angle boxes -->
  <polyline points="210,137 222,140 222,128" fill="none" stroke="#b91c1c" stroke-width="1.5"/>
  <polyline points="210,190 222,188 222,200" fill="none" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="220" y="169" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#b91c1c">d (⊥ b₁ &amp; b₂)</text>
  <!-- Formula box -->
  <rect x="34" y="250" width="352" height="38" rx="6" fill="#fef2f2" stroke="#fecaca"/>
  <text x="210" y="274" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#991b1b">d = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|</text>
  <!-- Right Panel: Plane Normal, Line Angle & Point Distance -->
  <rect x="416" y="16" width="388" height="288" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="610" y="42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0f172a">Plane Normal, Line Angle &amp; Distance</text>
  <!-- Plane polygon -->
  <polygon points="445,212 695,212 775,148 525,148" fill="#e0f2fe" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.8"/>
  <text x="720" y="198" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0369a1">π: r·n = d</text>
  <!-- Normal vector n from M -->
  <circle cx="570" cy="182" r="3.5" fill="#0f172a"/>
  <line x1="570" y1="182" x2="570" y2="78" stroke="#7c3aed" stroke-width="3" marker-end="url(#u09t2-arr-purple)"/>
  <text x="580" y="88" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#6d28d9">n (A, B, C)</text>
  <polyline points="570,170 582,170 582,182" fill="none" stroke="#7c3aed" stroke-width="1.4"/>
  <!-- Oblique line L piercing at M -->
  <line x1="482" y1="196" x2="652" y2="108" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#u09t2-arr-blue)"/>
  <text x="658" y="106" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">L (dir b)</text>
  <!-- Projection of L on plane -->
  <line x1="570" y1="182" x2="660" y2="182" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
  <!-- Angles phi and theta -->
  <path d="M570,136 A46,46 0 0,1 609,161" fill="none" stroke="#d97706" stroke-width="1.8"/>
  <text x="588" y="138" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#b45309">φ</text>
  <path d="M622,182 A52,52 0 0,0 615,157" fill="none" stroke="#0f766e" stroke-width="1.8"/>
  <text x="627" y="175" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0f766e">θ</text>
  <!-- Point P and perpendicular distance F -->
  <circle cx="715" cy="82" r="4" fill="#b91c1c"/>
  <text x="723" y="86" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#991b1b">P(x₁,y₁,z₁)</text>
  <line x1="715" y1="82" x2="715" y2="176" stroke="#b91c1c" stroke-width="2" stroke-dasharray="4,3"/>
  <circle cx="715" cy="176" r="3" fill="#b91c1c"/>
  <polyline points="703,176 703,164 715,164" fill="none" stroke="#b91c1c" stroke-width="1.4"/>
  <text x="722" y="133" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#991b1b">d</text>
  <!-- Bottom summary box -->
  <rect x="434" y="232" width="352" height="56" rx="6" fill="#f0fdf4" stroke="#bbf7d0"/>
  <text x="610" y="253" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.8" font-weight="700" fill="#166534">Line–Plane:  sin θ = cos φ = |b · n| / (|b| |n|)</text>
  <text x="610" y="276" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.8" font-weight="700" fill="#991b1b">Point–Plane:  d = |Ax₁ + By₁ + Cz₁ + D| / √(A² + B² + C²)</text>
</svg>

#### Formulas, Symbols & Conditions

- **DRs & DCs of $AB$:** DRs $(x_2 - x_1, y_2 - y_1, z_2 - z_1)$; DCs $\pm\frac{(x_2-x_1,\, y_2-y_1,\, z_2-z_1)}{AB}$.
- **Line Equations:** Vector $\vec{r} = \vec{a} + \lambda\vec{b}$; Cartesian $\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}$ (coefficients of $x, y, z$ in numerators **must** be $+1$!). Two-point form: $\frac{x - x_1}{x_2 - x_1} = \frac{y - y_1}{y_2 - y_1} = \frac{z - z_1}{z_2 - z_1}$.
- **Shortest Distance:** Skew lines ($\vec{b}_1 \times \vec{b}_2 \neq \vec{0}$): $d = \frac{|(\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2)|}{|\vec{b}_1 \times \vec{b}_2|}$. Parallel lines ($\vec{b}_1 \parallel \vec{b}_2 = \vec{b}$): $d = \frac{|(\vec{a}_2 - \vec{a}_1)\times\vec{b}|}{|\vec{b}|}$. Coplanarity condition: $(\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2) = 0$.
- **Plane Equations:** Vector $(\vec{r} - \vec{a})\cdot\vec{n} = 0$ or $\vec{r}\cdot\vec{n} = q$; Normal form $\vec{r}\cdot\hat{n} = p$ ($p \ge 0$); Cartesian $Ax + By + Cz + D = 0$ (normal is $(A, B, C)$); Intercept form $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$; Family through intersection $P_1 + \lambda P_2 = 0$.
- **Angles:** Two lines: $\cos\theta = \frac{|\vec{b}_1\cdot\vec{b}_2|}{|\vec{b}_1||\vec{b}_2|}$. Two planes: $\cos\theta = \frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1||\vec{n}_2|}$. Line & plane: $\sin\theta = \frac{|\vec{b}\cdot\vec{n}|}{|\vec{b}||\vec{n}|}$.
- **Parallel / Perpendicular (Line & Plane):** Line $\parallel$ plane iff $\vec{b}\cdot\vec{n} = 0$ (and lies *in* the plane if point $\vec{a}$ also satisfies the plane equation!). Line $\perp$ plane iff $\vec{b} \parallel \vec{n}$.
- **Distances:** Point $(x_1, y_1, z_1)$ to plane $Ax+By+Cz+D=0$: $\frac{|Ax_1+By_1+Cz_1+D|}{\sqrt{A^2+B^2+C^2}}$. Parallel planes $Ax+By+Cz+D_1=0$ and $Ax+By+Cz+D_2=0$: $\frac{|D_1 - D_2|}{\sqrt{A^2+B^2+C^2}}$ (**match coefficients** $A, B, C$ first!). Point $(x_1, y_1, z_1)$ to $x$-axis is $\sqrt{y_1^2 + z_1^2}$, to $XY$-plane is $|z_1|$.

#### Common Mistakes & Traps

- **Reading DRs without normalizing numerator coefficients to $+1$:** In $\frac{2x - 4}{4} = \frac{3 - y}{3}$, DRs are **not** $(4, 3)$ — rewrite as $\frac{x - 2}{2} = \frac{y - 3}{-3}$ to get $(2, -3)$!
- **Using $\cos\theta$ instead of $\sin\theta$ for the line–plane angle:** Because $\vec{n}$ is *perpendicular* to the plane, $\frac{|\vec{b}\cdot\vec{n}|}{|\vec{b}||\vec{n}|}$ equals $\sin\theta$, not $\cos\theta$.
- **Plugging parallel lines into the skew-line formula:** That gives $\frac{0}{0}$! Always check if $\vec{b}_1$ and $\vec{b}_2$ are proportional first; if so, use the parallel-line formula $\frac{|(\vec{a}_2 - \vec{a}_1)\times\vec{b}|}{|\vec{b}|}$.
- **Subtracting $D_1 - D_2$ for parallel planes with unequal $(A, B, C)$:** E.g., $2x - 2y + z + 3 = 0$ and $4x - 4y + 2z + 5 = 0$ must first be scaled to the same $(2, -2, 1)$ before subtracting constants.
- **Confusing "line parallel to plane" with "line lies in plane":** Checking $\vec{b}\cdot\vec{n} = 0$ alone only proves parallelism; always test the line's base point $\vec{a}$ in the plane equation too!

#### AMUEEE Speed Shortcuts

- **Line-of-intersection direction:** For two planes $P_1, P_2$ with normals $\vec{n}_1, \vec{n}_2$, the direction of their intersection line is $\vec{n}_1 \times \vec{n}_2$, and to grab a quick point set $z = 0$ (or $x = 0$) and solve the $2 \times 2$ linear pair.
- **Unsymmetrical line $ax + b = cy + d = ez + f$:** Divide through by $\operatorname{LCM}(a, c, e)$ immediately to convert straight into standard form with integer denominators!
- **Centroid–intercept plane shortcut:** If a plane cuts axes at $A, B, C$ and the centroid of $\triangle ABC$ is $(\alpha, \beta, \gamma)$, the plane is instantaneously $\frac{x}{\alpha} + \frac{y}{\beta} + \frac{z}{\gamma} = 3$.
- **Distance measured parallel to a line:** Substitute $(x_1 + l s, y_1 + m s, z_1 + n s)$ using the **unit** direction vector $(l, m, n)$ straight into the plane equation and solve for $|s|$ in one line!
- **Coordinate-plane ratio shortcut:** The $YZ$-plane ($x = 0$) divides the segment from $x_1$ to $x_2$ in ratio $-x_1 : x_2$ (same for $ZX$ using $y$, $XY$ using $z$). Negative means external, positive means internal!

---

### Solved Examples

#### Example 1 (Basic)
Find the direction ratios and direction cosines of the line joining $A(2, -1, 3)$ and $B(4, 2, -3)$.

**Solution:**
1. Direction ratios: $(x_2 - x_1, y_2 - y_1, z_2 - z_1) = (4 - 2, 2 - (-1), -3 - 3) = (2, 3, -6)$.
2. Distance $AB = \sqrt{2^2 + 3^2 + (-6)^2} = \sqrt{4 + 9 + 36} = 7$.
3. Direction cosines (directed from $A$ to $B$): $\frac{2}{7}, \frac{3}{7}, -\frac{6}{7}$ (or opposite signs if directed from $B$ to $A$).

#### Example 2 (Basic–Intermediate)
Convert the line $\frac{2x - 4}{4} = \frac{3 - y}{3} = \frac{z + 1}{2}$ into standard Cartesian and vector forms.

**Solution:**
Make every numerator coefficient $+1$:
$$\frac{2(x - 2)}{4} = \frac{-(y - 3)}{3} = \frac{z - (-1)}{2} \implies \frac{x - 2}{2} = \frac{y - 3}{-3} = \frac{z + 1}{2} = \lambda.$$
Thus the line passes through $(2, 3, -1)$ and has direction vector $\vec{b} = 2\hat{i} - 3\hat{j} + 2\hat{k}$. Its vector equation is:
$$\vec{r} = (2\hat{i} + 3\hat{j} - \hat{k}) + \lambda(2\hat{i} - 3\hat{j} + 2\hat{k}), \quad \lambda \in \mathbb{R}.$$

#### Example 3 (Intermediate)
Find the shortest distance between the lines $\vec{r} = (\hat{i} + 2\hat{j} + \hat{k}) + \lambda(\hat{i} - \hat{j} + \hat{k})$ and $\vec{r} = (2\hat{i} - \hat{j} - \hat{k}) + \mu(2\hat{i} + \hat{j} + 2\hat{k})$.

**Solution:**
Here $\vec{a}_1 = (1, 2, 1)$, $\vec{b}_1 = (1, -1, 1)$, $\vec{a}_2 = (2, -1, -1)$, $\vec{b}_2 = (2, 1, 2)$.
1. Since $\vec{b}_1$ and $\vec{b}_2$ are not proportional, compute $\vec{b}_1 \times \vec{b}_2$:
   $$\vec{b}_1 \times \vec{b}_2 = (-2 - 1)\hat{i} - (2 - 2)\hat{j} + (1 + 2)\hat{k} = -3\hat{i} + 3\hat{k}.$$
2. $|\vec{b}_1 \times \vec{b}_2| = \sqrt{(-3)^2 + 0^2 + 3^2} = 3\sqrt{2}$.
3. $\vec{a}_2 - \vec{a}_1 = (1, -3, -2)$.
4. Dot product: $(\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2) = (1)(-3) + (-3)(0) + (-2)(3) = -9$.
5. Shortest distance: $d = \frac{|-9|}{3\sqrt{2}} = \frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}\text{ units}$.

#### Example 4 (Challenging)
Find the Cartesian equation of the plane passing through $(1, -1, 2)$ and perpendicular to each of the planes $2x + 3y - 2z = 5$ and $x + 2y - 3z = 8$.

**Solution:**
The required plane's normal $\vec{n}$ is perpendicular to both $\vec{n}_1 = (2, 3, -2)$ and $\vec{n}_2 = (1, 2, -3)$, so:
$$\vec{n} = \vec{n}_1 \times \vec{n}_2 = (-9 + 4)\hat{i} - (-6 + 2)\hat{j} + (4 - 3)\hat{k} = -5\hat{i} + 4\hat{j} + \hat{k}.$$
Using the point-normal form through $(1, -1, 2)$:
$$-5(x - 1) + 4(y + 1) + 1(z - 2) = 0 \implies -5x + 4y + z + 7 = 0 \implies 5x - 4y - z - 7 = 0.$$
Check: $(1, -1, 2)$ gives $5 + 4 - 2 - 7 = 0$, and $(5, -4, -1)$ is orthogonal to both $(2, 3, -2)$ and $(1, 2, -3)$.

#### Example 5 (AMUEEE Entrance Level)
Find (i) the perpendicular distance of the point $(2, 5, -3)$ from the plane $\vec{r}\cdot(6\hat{i} - 3\hat{j} + 2\hat{k}) = 4$, and (ii) the acute angle between the line $\frac{x - 1}{2} = \frac{y + 2}{1} = \frac{z}{-2}$ and this plane.

**Solution:**
1. Plane equation: $6x - 3y + 2z - 4 = 0$, with normal $\vec{n} = (6, -3, 2)$ and $|\vec{n}| = \sqrt{36 + 9 + 4} = 7$.
2. Distance: $d = \frac{|6(2) - 3(5) + 2(-3) - 4|}{7} = \frac{|12 - 15 - 6 - 4|}{7} = \frac{13}{7}\text{ units}$.
3. Line direction: $\vec{b} = (2, 1, -2)$, with $|\vec{b}| = \sqrt{4 + 1 + 4} = 3$.
4. Acute line–plane angle $\theta$:
   $$\sin\theta = \frac{|\vec{b}\cdot\vec{n}|}{|\vec{b}||\vec{n}|} = \frac{|(2)(6) + (1)(-3) + (-2)(2)|}{3 \times 7} = \frac{|12 - 3 - 4|}{21} = \frac{5}{21} \implies \theta = \sin^{-1}\left(\frac{5}{21}\right).$$

---

### "Try These" Practice Questions

1. **[AMUEEE 2016]** The angle between the lines with direction ratios $4, -3, 5$ and $3, 4, 5$ is
a) $\frac{\pi}{3}$
b) $\frac{\pi}{4}$
c) $\frac{\pi}{6}$
d) $\frac{\pi}{2}$

2. **[AMUEEE 2020]** If $\alpha, \beta, \gamma$ are the angles which a directed line makes with the positive directions of the coordinate axes, then $\sin^2 \alpha + \sin^2 \beta + \sin^2 \gamma$ is equal to
a) $1$
b) $4$
c) $3$
d) $2$

3. **[AMUEEE 2019]** If $A, B, C, D$ are the points $(2, 3, -1)$, $(3, 5, -3)$, $(1, 2, 3)$, $(3, 5, 7)$ respectively, then the angle between $AB$ and $CD$ is
a) $\frac{\pi}{2}$
b) $\frac{\pi}{3}$
c) $\frac{\pi}{4}$
d) $\frac{\pi}{6}$

4. **[AMUEEE 2024]** The vector equation of the line $6x - 2 = 3y + 1 = 2z - 2$ is :
a) $\vec{r} = (\hat{i} - \hat{j} + \hat{k}) + \lambda(\hat{i} + 2\hat{j} + 3\hat{k})$
b) $\vec{r} = \left(\frac{\hat{i}}{3} - \frac{\hat{j}}{3} + \frac{\hat{k}}{3}\right) + \lambda(\hat{i} - 2\hat{j} - 3\hat{k})$
c) $\vec{r} = \left(\frac{\hat{i}}{3} - \frac{\hat{j}}{3} + \hat{k}\right) + \lambda(\hat{i} + 2\hat{j} + 3\hat{k})$
d) none of these

5. **[AMUEEE 2017]** The shortest distance between the lines $\vec{r} = (4\hat{i} - \hat{j}) + \lambda(\hat{i} + 2\hat{j} - 3\hat{k})$ and $\vec{r} = (\hat{i} - \hat{j} + 2\hat{k}) + \mu(2\hat{i} + 4\hat{j} - 5\hat{k})$ is
a) $\frac{2}{\sqrt{5}}$
b) $\frac{2}{5}$
c) $\frac{6}{\sqrt{5}}$
d) $\frac{1}{\sqrt{5}}$

6. **[Practice Question]** A line makes angles $45^\circ$ with the positive $x$-axis and $60^\circ$ with the positive $y$-axis. What acute angle does it make with the $z$-axis?
a) $30^\circ$
b) $60^\circ$
c) $45^\circ$
d) $90^\circ$

7. **[Practice Question]** The direction cosines of the line directed from $(1, 2, -3)$ to $(-1, 3, 1)$ are
a) $\frac{2}{\sqrt{21}}, \frac{1}{\sqrt{21}}, \frac{4}{\sqrt{21}}$
b) $\frac{-2}{21}, \frac{1}{21}, \frac{4}{21}$
c) $\frac{-1}{\sqrt{14}}, \frac{2}{\sqrt{14}}, \frac{3}{\sqrt{14}}$
d) $\frac{-2}{\sqrt{21}}, \frac{1}{\sqrt{21}}, \frac{4}{\sqrt{21}}$

8. **[Practice Question]** The perpendicular distance of the point $(3, -2, 1)$ from the plane $2x - y + 2z + 3 = 0$ is
a) $\frac{13}{3}$
b) $\frac{7}{3}$
c) $\frac{11}{3}$
d) $3$

9. **[Practice Question]** The acute angle between the planes $2x - y + z = 6$ and $x + y + 2z = 7$ is
a) $30^\circ$
b) $45^\circ$
c) $60^\circ$
d) $90^\circ$

10. **[Practice Question]** The distance between the parallel planes $2x - 2y + z + 3 = 0$ and $4x - 4y + 2z + 5 = 0$ is
a) $\frac{2}{3}$
b) $\frac{1}{6}$
c) $\frac{1}{3}$
d) $\frac{5}{6}$

11. **[Practice Question]** The Cartesian equation of the line passing through $(5, -2, 4)$ and parallel to the vector $3\hat{i} + 2\hat{j} - 8\hat{k}$ is
a) $\frac{x + 5}{3} = \frac{y - 2}{2} = \frac{z + 4}{-8}$
b) $\frac{x - 3}{5} = \frac{y - 2}{-2} = \frac{z + 8}{4}$
c) $\frac{x - 5}{3} = \frac{y + 2}{2} = \frac{z - 4}{8}$
d) $\frac{x - 5}{3} = \frac{y + 2}{2} = \frac{z - 4}{-8}$

12. **[Practice Question]** If the lines $\frac{x - 1}{-3} = \frac{y - 2}{2k} = \frac{z - 3}{2}$ and $\frac{x - 1}{3k} = \frac{y - 1}{1} = \frac{z - 6}{-5}$ are perpendicular, then the value of $k$ is
a) $-\frac{10}{7}$
b) $\frac{10}{7}$
c) $-\frac{7}{10}$
d) $\frac{7}{10}$

13. **[Practice Question]** The equation of the plane making intercepts $2$, $3$, and $-4$ on the $x$-, $y$-, and $z$-axes respectively is
a) $6x + 4y + 3z = 12$
b) $2x + 3y - 4z = 12$
c) $6x + 4y - 3z = 12$
d) $6x - 4y + 3z = 12$

14. **[Practice Question]** The acute angle between the line $\vec{r} = (\hat{i} + \hat{j}) + \lambda(2\hat{i} - \hat{j} + 2\hat{k})$ and the plane $\vec{r}\cdot(3\hat{i} + 4\hat{j}) = 7$ is
a) $\cos^{-1}\left(\frac{2}{15}\right)$
b) $\sin^{-1}\left(\frac{2}{15}\right)$
c) $\sin^{-1}\left(\frac{10}{15}\right)$
d) $\cos^{-1}\left(\frac{1}{5}\right)$

15. **[Practice Question]** The perpendicular distance of the point $(2, 3, -5)$ from the $XY$-plane is
a) $5$
b) $-5$
c) $\sqrt{13}$
d) $\sqrt{38}$

#### Answer Key (Topic 9.2)

1. a
2. d
3. a
4. c
5. c
6. b
7. d
8. a
9. c
10. b
11. d
12. a
13. c
14. b
15. a

#### Step-by-Step Solutions (Topic 9.2)

1. **a:** $\cos\theta = \frac{|(4)(3) + (-3)(4) + (5)(5)|}{\sqrt{16+9+25}\sqrt{9+16+25}} = \frac{25}{50} = \frac{1}{2} \implies \theta = \frac{\pi}{3}$.
2. **d:** Since $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$, we get $\sum \sin^2\alpha = \sum(1 - \cos^2\alpha) = 3 - 1 = 2$.
3. **a:** DRs of $AB = (3-2, 5-3, -3+1) = (1, 2, -2)$; DRs of $CD = (3-1, 5-2, 7-3) = (2, 3, 4)$. Dot product $= 2 + 6 - 8 = 0$, so $\theta = \frac{\pi}{2}$.
4. **c:** Divide by $\operatorname{LCM}(6, 3, 2) = 6$: $\frac{x - 1/3}{1} = \frac{y + 1/3}{2} = \frac{z - 1}{3} = \lambda$, giving $\vec{r} = \left(\frac{\hat{i}}{3} - \frac{\hat{j}}{3} + \hat{k}\right) + \lambda(\hat{i} + 2\hat{j} + 3\hat{k})$.
5. **c:** $\vec{a}_2 - \vec{a}_1 = (-3, 0, 2)$ and $\vec{b}_1 \times \vec{b}_2 = (1, 2, -3) \times (2, 4, -5) = (2, -1, 0)$ with norm $\sqrt{5}$. Thus $d = \frac{|(-3)(2) + 0 + 0|}{\sqrt{5}} = \frac{6}{\sqrt{5}}$.
6. **b:** $\cos^2 45^\circ + \cos^2 60^\circ + \cos^2\gamma = 1 \implies \frac{1}{2} + \frac{1}{4} + \cos^2\gamma = 1 \implies \cos^2\gamma = \frac{1}{4}$. For acute $\gamma$, $\cos\gamma = \frac{1}{2} \implies \gamma = 60^\circ$.
7. **d:** DRs $= (-1 - 1, 3 - 2, 1 - (-3)) = (-2, 1, 4)$. Norm $= \sqrt{4 + 1 + 16} = \sqrt{21}$. DCs $= \left(\frac{-2}{\sqrt{21}}, \frac{1}{\sqrt{21}}, \frac{4}{\sqrt{21}}\right)$.
8. **a:** $d = \frac{|2(3) - (-2) + 2(1) + 3|}{\sqrt{4 + 1 + 4}} = \frac{|6 + 2 + 2 + 3|}{3} = \frac{13}{3}$.
9. **c:** Normals are $(2, -1, 1)$ and $(1, 1, 2)$, each of norm $\sqrt{6}$. $\cos\theta = \frac{|2 - 1 + 2|}{\sqrt{6}\sqrt{6}} = \frac{3}{6} = \frac{1}{2} \implies \theta = 60^\circ$.
10. **b:** Divide the second plane by $2$: $2x - 2y + z + \frac{5}{2} = 0$. Now both share $(2, -2, 1)$ (norm $3$), so $d = \frac{|3 - 5/2|}{3} = \frac{1/2}{3} = \frac{1}{6}$.
11. **d:** Using $\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}$ with $(5, -2, 4)$ and $(3, 2, -8)$ gives $\frac{x - 5}{3} = \frac{y + 2}{2} = \frac{z - 4}{-8}$.
12. **a:** Perpendicularity gives $\vec{b}_1\cdot\vec{b}_2 = 0 \implies (-3)(3k) + (2k)(1) + (2)(-5) = 0 \implies -7k - 10 = 0 \implies k = -\frac{10}{7}$.
13. **c:** Intercept form $\frac{x}{2} + \frac{y}{3} + \frac{z}{-4} = 1$. Multiplying through by $12$ gives $6x + 4y - 3z = 12$.
14. **b:** Here $\vec{b} = (2, -1, 2)$ ($|\vec{b}| = 3$) and $\vec{n} = (3, 4, 0)$ ($|\vec{n}| = 5$). Thus $\sin\theta = \frac{|6 - 4 + 0|}{3 \times 5} = \frac{2}{15} \implies \theta = \sin^{-1}\left(\frac{2}{15}\right)$.
15. **a:** The $XY$-plane is $z = 0$, so the perpendicular distance is $|z| = |-5| = 5$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** Let $\mathbf{a}, \mathbf{b}$ and $\mathbf{c}$ be three vectors such that $\mathbf{a} \times \mathbf{b} = \mathbf{c}$ and $\mathbf{c} \times \mathbf{a} = \mathbf{b}$, then
a) $\mathbf{a} \cdot \mathbf{b} = |\mathbf{c}|^2$
b) $\mathbf{c} \cdot \mathbf{a} = |\mathbf{b}|^2$
c) $\mathbf{b} \cdot \mathbf{c} = |\mathbf{a}|^2$
d) $\mathbf{a} \parallel \mathbf{b} \times \mathbf{c}$

2. **[AMUEEE 2016]** The value of $\lambda$ so that the vectors $\mathbf{a} = 2\hat{\mathbf{i}} - \hat{\mathbf{j}} + \hat{\mathbf{k}}$, $\mathbf{b} = \hat{\mathbf{i}} + 2\hat{\mathbf{j}} - 3\hat{\mathbf{k}}$ and $\mathbf{c} = 3\hat{\mathbf{i}} + \lambda\hat{\mathbf{j}} + 5\hat{\mathbf{k}}$ are coplanar is
a) $-1$
b) $-2$
c) $-3$
d) $-4$

3. **[AMUEEE 2018 / 2025]** The unit vector which is orthogonal to the vector $\hat{i} + \hat{j} + \hat{k}$ and is coplanar with vectors $\hat{i} + 2\hat{j} - \hat{k}$ and $2\hat{i} + \hat{j} + 3\hat{k}$, is
a) $\frac{\hat{i} + 5\hat{j} - 6\hat{k}}{\sqrt{62}}$
b) $\frac{\hat{i} + 3\hat{j} - \hat{k}}{\sqrt{11}}$
c) $\frac{\hat{i} + 7\hat{j}}{\sqrt{50}}$
d) $\frac{\hat{i} + 2\hat{j} + \hat{k}}{\sqrt{6}}$

4. **[AMUEEE 2019]** If $\hat{\mathbf{i}}, \hat{\mathbf{j}}, \hat{\mathbf{k}}$ are unit vectors and $|\mathbf{a}| = a$, then the value of $|\hat{\mathbf{i}} \times \mathbf{a}|^2 + |\hat{\mathbf{j}} \times \mathbf{a}|^2 + |\hat{\mathbf{k}} \times \mathbf{a}|^2$ is
a) $a^2$
b) $3a^2$
c) $2a^2$
d) $4a^2$

5. **[AMUEEE 2020]** Let $\mathbf{a} = \hat{\mathbf{i}} + \hat{\mathbf{j}} + \hat{\mathbf{k}}$, $\mathbf{c} = \hat{\mathbf{j}} - \hat{\mathbf{k}}$. If $\mathbf{b}$ is a vector satisfying $\mathbf{a} \times \mathbf{b} = \mathbf{c}$ and $\mathbf{a} \cdot \mathbf{b} = 3$, then $\mathbf{b}$ is
a) $\frac{1}{3}(5\hat{\mathbf{i}} + 2\hat{\mathbf{j}} + 2\hat{\mathbf{k}})$
b) $\frac{1}{3}(5\hat{\mathbf{i}} - 2\hat{\mathbf{j}} - 2\hat{\mathbf{k}})$
c) $3\hat{\mathbf{i}} - \hat{\mathbf{j}} - \hat{\mathbf{k}}$
d) None of these

6. **[AMUEEE 2022]** If $\vec{a}, \vec{b}, \vec{c}$ are unit vectors such that $\vec{a}$ is perpendicular to the plane of $\vec{b}, \vec{c}$ and the angle between $\vec{b}, \vec{c}$ is $\frac{\pi}{3}$, then $|\vec{a} + \vec{b} + \vec{c}|$ is :
a) $0$
b) $1$
c) $2$
d) $3$

7. **[AMUEEE 2024]** If $A = 3\hat{i} + 4\hat{j}$ and $B = 7\hat{i} + 24\hat{j}$, then the vector having the same magnitude as $B$ and parallel to $A$ is :
a) $5\hat{i} + 20\hat{j}$
b) $20\hat{i} + 5\hat{j}$
c) $20\hat{i} + 15\hat{j}$
d) $15\hat{i} + 20\hat{j}$

8. **[AMUEEE 2024]** The unit vector perpendicular to both $\hat{i} + \hat{j}$ and $\hat{j} + \hat{k}$ is :
a) $\hat{i} - \hat{j} + \hat{k}$
b) $\hat{i} + \hat{j} + \hat{k}$
c) $\frac{\hat{i} + \hat{j} - \hat{k}}{\sqrt{3}}$
d) $\frac{\hat{i} - \hat{j} + \hat{k}}{\sqrt{3}}$

9. **[AMUEEE 2026]** If the vector $5\hat{i} + 4\hat{k}$ is decomposed into the vectors $\vec{u}$ and $\vec{v}$, where $\vec{u}$ and $\vec{v}$ are respectively parallel and perpendicular to the vector $\hat{i} - \hat{j} + \hat{k}$, then $|\vec{u}|^2 + |\vec{v}|^2$ equals :
a) $41$
b) $42$
c) $43$
d) $44$

10. **[AMUEEE 2026]** Consider the vectors $\vec{u} = 2\hat{i} - \hat{j} + \hat{k}$, $\vec{v} = \hat{i} - 2\hat{j} + \hat{k}$ and $\vec{w} = \hat{i} - \hat{j} + 2\hat{k}$. Then which one of the following statements is correct regarding $\vec{u}$, $\vec{v}$ and $\vec{w}$ ?
a) There exist scalars $\alpha, \beta, \gamma$, not all zero such that $\alpha\vec{u} + \beta\vec{v} + \gamma\vec{w} = \vec{0}$.
b) Each one of these vectors can be written as a linear combination of the remaining two.
c) The projection vector of $\vec{u}$ on the vector $\vec{v}$ is $\frac{1}{6}(\hat{i} - 2\hat{j} + \hat{k})$.
d) If $a\vec{u} + b\vec{v} + c\vec{w} = \vec{0}$, for some scalars $a, b, c$, then $a = b = c = 0$.

11. **[AMUEEE 2015]** The length of the perpendicular drawn from $(1, 2, 3)$ to the line $\frac{x - 6}{3} = \frac{y - 7}{2} = \frac{z - 7}{-2}$ is
a) $4\text{ units}$
b) $5\text{ units}$
c) $6\text{ units}$
d) $7\text{ units}$

12. **[AMUEEE 2018]** Which statement is true for the line $\frac{x - 4}{8} = \frac{y - 2}{2} = \frac{z - 3}{3}$ and plane having intercepts $-4, 2$ and $3$ of the following
a) line is orthogonal to the plane
b) line lies in the plane
c) line makes an acute angle ($\neq 0^\circ$) with the plane
d) None of the above

13. **[AMUEEE 2018]** The angle between the line $x - 2y + z = 0 = x + 2y - 2z$ and the plane $5x - 2y - z + 17 = 0$ is
a) $30^\circ$
b) $60^\circ$
c) $90^\circ$
d) $0^\circ$

14. **[AMUEEE 2019]** The equation of the plane through the intersection of the planes $x + y + z = 1$ and $2x + 3y - z + 4 = 0$ and parallel to $X$-axis is
a) $y - 3z + 6 = 0$
b) $3y - z + 6 = 0$
c) $y + 3z + 6 = 0$
d) $3y - 2z + 6 = 0$

15. **[AMUEEE 2020]** The acute angle between the lines whose direction ratios are given by $l + m - n = 0$ and $l^2 + m^2 - n^2 = 0$, is
a) $0$
b) $\pi/6$
c) $\pi/4$
d) $\pi/3$

16. **[AMUEEE 2021]** The distance of the point $(1, -2, 3)$ from the plane $x - y + z = 5$ measured parallel to the line $\vec{r} = (2\hat{i} + 3\hat{j} + 4\hat{k}) + t(2\hat{i} + 3\hat{j} - 6\hat{k})$ will be
a) $1$
b) $\frac{1}{7}$
c) $\frac{2}{7}$
d) $\frac{3}{7}$

17. **[AMUEEE 2023]** The shortest distance between the lines $\frac{x - 5}{3} = \frac{y - 7}{-16} = \frac{z - 3}{7}$, $\frac{x - 6}{3} = \frac{y - 5}{8} = \frac{z - 20}{-5}$ is :
a) $10$
b) $12$
c) $14$
d) $24$

18. **[AMUEEE 2024]** The shortest distance between the lines $2x + y + z = 1$, $3x + y + 2z = 2$ and $x = y = z$ is :
a) $\frac{1}{\sqrt{2}}$
b) $\sqrt{2}$
c) $\frac{3}{\sqrt{2}}$
d) $\frac{\sqrt{3}}{2}$

19. **[AMUEEE 2025]** The distance between the lines $\frac{x - 3}{2} = \frac{y - 3}{3} = \frac{z + 5}{6}$ and $\vec{r} = (\hat{i} + 2\hat{j} - 4\hat{k}) + \lambda(2\hat{i} + 3\hat{j} + 6\hat{k})$, where $\lambda \in \mathbb{R}$, is :
a) $\sqrt{293}$
b) $\frac{\sqrt{293}}{7}$
c) $\frac{\sqrt{3925}}{7}$
d) $\frac{\sqrt{39}}{5}$

20. **[AMUEEE 2026]** Let $P_1 : \vec{r}\cdot(2\hat{i} + \hat{j} - \hat{k}) - 3 = 0$ and $P_2 : \vec{r}\cdot(\hat{i} + 2\hat{j} + \hat{k}) - 2 = 0$ be two planes. Then, which one of the following statements is incorrect ?
a) The vector equation of the line of intersection of $P_1$ and $P_2$ is $\vec{r} = \frac{4}{3}\hat{i} + \frac{1}{3}\hat{j} + \lambda(\hat{i} - \hat{j} + \hat{k})$, where $\lambda \in \mathbb{R}$.
b) The acute angle between $P_1$ and $P_2$ is $60^\circ$.
c) The line $\frac{x - 4}{1} = \frac{y - 5}{-1} = \frac{z - 6}{-2}$ is perpendicular to the line of intersection of $P_1$ and $P_2$.
d) If $P_3$ is the plane passing through the point $(4, 2, -2)$ and perpendicular to the line of intersection of $P_1$ and $P_2$, then the distance of the point $(2, 1, 1)$ from the plane $P_3$ is $\sqrt{3}$.

21. **[Practice Question]** If $|\vec{a}| = 3$, $|\vec{b}| = 4$, and $|\vec{a} + \vec{b}| = 5$, then $|\vec{a} - \vec{b}|$ equals
a) $3$
b) $5$
c) $7$
d) $\sqrt{41}$

22. **[Practice Question]** The scalar projection of $\vec{a} = 3\hat{i} + 4\hat{j} - \hat{k}$ on $\vec{b} = \hat{i} + 2\hat{j} + 2\hat{k}$ is
a) $2$
b) $\frac{9}{\sqrt{26}}$
c) $3$
d) $9$

23. **[Practice Question]** If $|\vec{a}| = 10$, $|\vec{b}| = 2$, and $\vec{a}\cdot\vec{b} = 12$, then $|\vec{a}\times\vec{b}|$ is
a) $8$
b) $12$
c) $14$
d) $16$

24. **[Practice Question]** The value of $\hat{i}\cdot(\hat{j}\times\hat{k}) + \hat{j}\cdot(\hat{i}\times\hat{k}) + \hat{k}\cdot(\hat{i}\times\hat{j})$ is
a) $1$
b) $3$
c) $-1$
d) $0$

25. **[Practice Question]** For any vector $\vec{a} \in \mathbb{R}^3$, the sum $(\vec{a}\cdot\hat{i})\hat{i} + (\vec{a}\cdot\hat{j})\hat{j} + (\vec{a}\cdot\hat{k})\hat{k}$ is equal to
a) $\vec{0}$
b) $\vec{a}$
c) $3\vec{a}$
d) $|\vec{a}|$

26. **[Practice Question]** If $\vec{a} + \vec{b} + \vec{c} = \vec{0}$ with $|\vec{a}| = 2$, $|\vec{b}| = 3$, and $|\vec{c}| = 4$, then $\vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{c} + \vec{c}\cdot\vec{a}$ equals
a) $\frac{29}{2}$
b) $-\frac{25}{2}$
c) $-\frac{29}{2}$
d) $-29$

27. **[Practice Question]** A vector of magnitude $15$ perpendicular to both $\vec{a} = 3\hat{i} + \hat{j} - 2\hat{k}$ and $\vec{b} = \hat{i} - 3\hat{j} + 4\hat{k}$ is
a) $\sqrt{3}(\hat{i} + 7\hat{j} + 5\hat{k})$
b) $\sqrt{3}(\hat{i} - 7\hat{j} + 5\hat{k})$
c) $3(\hat{i} + 7\hat{j} + 5\hat{k})$
d) $\sqrt{5}(\hat{i} + 7\hat{j} + 5\hat{k})$

28. **[Practice Question]** The scalar triple product $[\vec{a}\ \vec{b}\ \vec{c}]$ for $\vec{a} = \hat{i} - 2\hat{j} + 3\hat{k}$, $\vec{b} = 2\hat{i} + \hat{j} - \hat{k}$, and $\vec{c} = \hat{i} + \hat{j} + \hat{k}$ is
a) $5$
b) $7$
c) $9$
d) $11$

29. **[Practice Question]** If $\theta \in [0, \pi/2]$ is the angle between nonzero vectors $\vec{a}$ and $\vec{b}$ such that $|\vec{a}\times\vec{b}| = \sqrt{3}(\vec{a}\cdot\vec{b})$, then $\theta$ is
a) $\frac{\pi}{6}$
b) $\frac{\pi}{3}$
c) $\frac{\pi}{4}$
d) $\frac{\pi}{2}$

30. **[Practice Question]** The position vector of the centroid of the triangle with vertices $A(1, -2, 3)$, $B(4, 5, -1)$, and $C(-2, 3, 4)$ is
a) $3\hat{i} + 6\hat{j} + 6\hat{k}$
b) $2\hat{i} + \hat{j} + 2\hat{k}$
c) $\hat{i} + 2\hat{j} + 2\hat{k}$
d) $\hat{i} + 2\hat{j} - 2\hat{k}$

31. **[Practice Question]** The necessary and sufficient condition for two non-parallel lines $\vec{r} = \vec{a}_1 + \lambda\vec{b}_1$ and $\vec{r} = \vec{a}_2 + \mu\vec{b}_2$ to be coplanar is
a) $(\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2) = 0$
b) $(\vec{a}_2 - \vec{a}_1)\times(\vec{b}_1 \times \vec{b}_2) = \vec{0}$
c) $(\vec{a}_1 + \vec{a}_2)\cdot(\vec{b}_1 + \vec{b}_2) = 0$
d) $\vec{b}_1\cdot\vec{b}_2 = 0$

32. **[Practice Question]** The value of $\lambda$ for which the lines $\frac{x - 1}{2} = \frac{y - 2}{3} = \frac{z - 3}{4}$ and $\frac{x - 2}{3} = \frac{y - 3}{4} = \frac{z - 4}{\lambda}$ are coplanar is
a) $2$
b) $3$
c) $4$
d) $5$

33. **[Practice Question]** The perpendicular distance of the point $(2, -1, 5)$ from the $x$-axis is
a) $2$
b) $\sqrt{26}$
c) $\sqrt{29}$
d) $\sqrt{5}$

34. **[Practice Question]** The equation of the plane passing through $(1, 2, 3)$ and parallel to the plane $3x + 4y - 5z = 0$ is
a) $3x + 4y - 5z - 4 = 0$
b) $3x + 4y + 5z + 4 = 0$
c) $3x + 4y - 5z + 4 = 0$
d) $3x - 4y - 5z + 4 = 0$

35. **[Practice Question]** The angle between a line with direction ratios $(1, 1, 1)$ and a line with direction ratios $(1, -1, 0)$ is
a) $\frac{\pi}{2}$
b) $\frac{\pi}{3}$
c) $\frac{\pi}{4}$
d) $\frac{\pi}{6}$

36. **[Practice Question]** The perpendicular distance of the origin from the plane $2x - 3y + 6z - 21 = 0$ is
a) $7$
b) $3$
c) $21$
d) $\frac{21}{11}$

37. **[Practice Question]** The coordinates of the point of intersection of the line $\frac{x - 1}{2} = \frac{y + 1}{1} = \frac{z - 2}{3}$ with the plane $2x + y - z = 3$ are
a) $(1, -1, 2)$
b) $(3, 0, 5)$
c) $(-1, -2, -1)$
d) $(5, 1, 8)$

38. **[Practice Question]** The ratio in which the $YZ$-plane divides the line segment joining $(-2, 4, 7)$ and $(3, -5, 8)$ is
a) $2 : 3$ internally
b) $2 : 3$ externally
c) $3 : 2$ internally
d) $4 : 5$ internally

39. **[Practice Question]** If the line $\frac{x - 2}{m} = \frac{y + 1}{-2} = \frac{z - 3}{1}$ is parallel to the plane $3x + y - 2z = 7$, then $m$ equals
a) $\frac{2}{3}$
b) $-\frac{4}{3}$
c) $\frac{4}{3}$
d) $4$

40. **[Practice Question]** The shortest distance between the parallel lines $\vec{r} = (2\hat{i} - \hat{j} + 3\hat{k}) + \lambda(2\hat{i} + 3\hat{j} + 6\hat{k})$ and $\vec{r} = (3\hat{i} + 2\hat{j} + \hat{k}) + \mu(4\hat{i} + 6\hat{j} + 12\hat{k})$ is
a) $\frac{\sqrt{685}}{14}$
b) $\frac{\sqrt{685}}{7}$
c) $\frac{14}{\sqrt{685}}$
d) $\sqrt{14}$

### Answer Key (Unit-End Practice Set)

1. d
2. d
3. a
4. c
5. a
6. c
7. d
8. d
9. a
10. d
11. d
12. b
13. d
14. a
15. d
16. a
17. c
18. a
19. b
20. d
21. b
22. c
23. d
24. a
25. b
26. c
27. a
28. d
29. b
30. c
31. a
32. d
33. b
34. c
35. a
36. b
37. d
38. a
39. c
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **d:** From $\mathbf{a} \times \mathbf{b} = \mathbf{c}$, $\mathbf{c}$ is perpendicular to both $\mathbf{a}$ and $\mathbf{b}$. From $\mathbf{c} \times \mathbf{a} = \mathbf{b}$, $\mathbf{b}$ is perpendicular to both $\mathbf{c}$ and $\mathbf{a}$. Thus $\mathbf{a}$ is perpendicular to both $\mathbf{b}$ and $\mathbf{c}$, so $\mathbf{a} \parallel \mathbf{b} \times \mathbf{c}$. (Also $\mathbf{a}\cdot\mathbf{b} = \mathbf{c}\cdot\mathbf{a} = \mathbf{b}\cdot\mathbf{c} = 0$.)
2. **d:** Coplanarity requires $[\mathbf{a}\ \mathbf{b}\ \mathbf{c}] = 0$: expanding along row 1 gives $2(10 + 3\lambda) + 1(5 + 9) + 1(\lambda - 6) = 7\lambda + 28 = 0 \implies \lambda = -4$.
3. **a:** Any vector coplanar with $\vec{p} = (1, 2, -1)$ and $\vec{q} = (2, 1, 3)$ is $\vec{v} = \lambda\vec{p} + \mu\vec{q}$. Requiring $\vec{v}\cdot(1, 1, 1) = 0$ gives $2\lambda + 6\mu = 0 \implies \lambda = -3\mu$. Thus $\vec{v} = -\mu(1, 5, -6)$; normalizing gives $\pm\frac{\hat{i} + 5\hat{j} - 6\hat{k}}{\sqrt{62}}$.
4. **c:** Write $\mathbf{a} = a_1\hat{\mathbf{i}} + a_2\hat{\mathbf{j}} + a_3\hat{\mathbf{k}}$. Then $|\hat{\mathbf{i}}\times\mathbf{a}|^2 = a_2^2 + a_3^2$, $|\hat{\mathbf{j}}\times\mathbf{a}|^2 = a_1^2 + a_3^2$, $|\hat{\mathbf{k}}\times\mathbf{a}|^2 = a_1^2 + a_2^2$. Summing gives $2(a_1^2 + a_2^2 + a_3^2) = 2a^2$.
5. **a:** Cross $\mathbf{a}\times\mathbf{b} = \mathbf{c}$ on the left with $\mathbf{a}$: $(\mathbf{a}\cdot\mathbf{b})\mathbf{a} - |\mathbf{a}|^2\mathbf{b} = \mathbf{a}\times\mathbf{c}$. Here $|\mathbf{a}|^2 = 3$, $\mathbf{a}\cdot\mathbf{b} = 3$, and $\mathbf{a}\times\mathbf{c} = (1,1,1)\times(0,1,-1) = (-2, 1, 1)$. Thus $3\mathbf{b} = (3,3,3) - (-2,1,1) = (5, 2, 2)$, giving $\mathbf{b} = \frac{1}{3}(5\hat{\mathbf{i}} + 2\hat{\mathbf{j}} + 2\hat{\mathbf{k}})$.
6. **c:** Since $\vec{a}\perp\vec{b}$ and $\vec{a}\perp\vec{c}$, we have $\vec{a}\cdot\vec{b} = \vec{a}\cdot\vec{c} = 0$, while $\vec{b}\cdot\vec{c} = \cos\frac{\pi}{3} = \frac{1}{2}$. Therefore $|\vec{a}+\vec{b}+\vec{c}|^2 = 1 + 1 + 1 + 2(0 + 0 + \frac{1}{2}) = 4 \implies |\vec{a}+\vec{b}+\vec{c}| = 2$.
7. **d:** $|B| = \sqrt{7^2 + 24^2} = 25$ and $|A| = \sqrt{3^2 + 4^2} = 5$. Required vector $= |B|\frac{A}{|A|} = 25\cdot\frac{3\hat{i} + 4\hat{j}}{5} = 15\hat{i} + 20\hat{j}$.
8. **d:** $(\hat{i} + \hat{j}) \times (\hat{j} + \hat{k}) = (1 - 0)\hat{i} - (1 - 0)\hat{j} + (1 - 0)\hat{k} = \hat{i} - \hat{j} + \hat{k}$, with magnitude $\sqrt{3}$. Dividing by $\sqrt{3}$ gives $\frac{\hat{i} - \hat{j} + \hat{k}}{\sqrt{3}}$.
9. **a:** Because $\vec{u} \perp \vec{v}$ and $\vec{u} + \vec{v} = 5\hat{i} + 4\hat{k}$, Pythagoras gives $|\vec{u}|^2 + |\vec{v}|^2 = |5\hat{i} + 4\hat{k}|^2 = 5^2 + 0^2 + 4^2 = 41$.
10. **d:** Evaluating $[\vec{u}\ \vec{v}\ \vec{w}] = 2(-4 + 1) + 1(2 - 1) + 1(-1 + 2) = -6 + 1 + 1 = -4 \neq 0$. Thus $\vec{u}, \vec{v}, \vec{w}$ are linearly independent, so $a\vec{u} + b\vec{v} + c\vec{w} = \vec{0} \implies a = b = c = 0$. (In c, the projection vector is actually $\frac{5}{6}\vec{v}$.)
11. **d:** A general point on the line is $Q(3\lambda + 6, 2\lambda + 7, -2\lambda + 7)$, so $\overrightarrow{PQ} = (3\lambda + 5, 2\lambda + 5, -2\lambda + 4)$. Setting $\overrightarrow{PQ}\cdot(3, 2, -2) = 0$ gives $17\lambda + 17 = 0 \implies \lambda = -1$, so $Q = (3, 5, 9)$ and $PQ = \sqrt{4 + 9 + 36} = 7\text{ units}$.
12. **b:** Plane is $\frac{x}{-4} + \frac{y}{2} + \frac{z}{3} = 1 \implies 3x - 6y - 4z + 12 = 0$ with normal $(3, -6, -4)$. Dot with line direction $(8, 2, 3)$ gives $24 - 12 - 12 = 0$, and point $(4, 2, 3)$ gives $12 - 12 - 12 + 12 = 0$, so the line lies in the plane.
13. **d:** Line direction is $(1, -2, 1) \times (1, 2, -2) = (2, 3, 4)$. Dot with plane normal $(5, -2, -1)$ is $10 - 6 - 4 = 0$, so $\sin\theta = 0 \implies \theta = 0^\circ$.
14. **a:** Family is $(x + y + z - 1) + \lambda(2x + 3y - z + 4) = 0$. Parallel to $X$-axis requires the $x$-coefficient to vanish: $1 + 2\lambda = 0 \implies \lambda = -\frac{1}{2}$. Substituting gives $-\frac{1}{2}y + \frac{3}{2}z - 3 = 0 \implies y - 3z + 6 = 0$.
15. **d:** Substitute $n = l + m$ into $l^2 + m^2 - n^2 = 0$ to obtain $-2lm = 0 \implies l = 0$ or $m = 0$. The two direction-ratio triples are $(0, 1, 1)$ and $(1, 0, 1)$, so $\cos\theta = \frac{1}{\sqrt{2}\sqrt{2}} = \frac{1}{2} \implies \theta = \frac{\pi}{3}$.
16. **a:** Unit direction vector of the line is $\hat{d} = \frac{1}{7}(2, 3, -6)$. Move distance $s$ from $(1, -2, 3)$: $\left(1 + \frac{2s}{7}, -2 + \frac{3s}{7}, 3 - \frac{6s}{7}\right)$. Plugging into $x - y + z = 5$ gives $6 + \frac{2 - 3 - 6}{7}s = 5 \implies 6 - s = 5 \implies s = 1$.
17. **c:** $\vec{a}_2 - \vec{a}_1 = (1, -2, 17)$, and $\vec{b}_1 \times \vec{b}_2 = (3, -16, 7) \times (3, 8, -5) = (24, 36, 72) = 12(2, 3, 6)$. Since $|(2, 3, 6)| = 7$, $d = \frac{|(1, -2, 17)\cdot(2, 3, 6)|}{7} = \frac{|2 - 6 + 102|}{7} = \frac{98}{7} = 14$.
18. **a:** For Line 1, setting $x = 0$ gives $(0, 0, 1)$ ($\vec{a}_1$) and direction $\vec{b}_1 = (2, 1, 1) \times (3, 1, 2) = (1, -1, -1)$. For Line 2, $\vec{a}_2 = (0, 0, 0)$ and $\vec{b}_2 = (1, 1, 1)$. Then $\vec{b}_1 \times \vec{b}_2 = (0, -2, 2)$ (norm $2\sqrt{2}$) and $d = \frac{|(0, 0, 1)\cdot(0, -2, 2)|}{2\sqrt{2}} = \frac{2}{2\sqrt{2}} = \frac{1}{\sqrt{2}}$.
19. **b:** Both lines share direction $\vec{b} = (2, 3, 6)$ (norm $7$), so they are parallel. With $\vec{a}_1 - \vec{a}_2 = (2, 1, -1)$, we get $(\vec{a}_1 - \vec{a}_2)\times\vec{b} = (9, -14, 4)$, so $d = \frac{\sqrt{81 + 196 + 16}}{7} = \frac{\sqrt{293}}{7}$.
20. **d:** Normals are $\vec{n}_1 = (2, 1, -1)$ and $\vec{n}_2 = (1, 2, 1)$, so $\vec{n}_1 \times \vec{n}_2 = 3(1, -1, 1)$. Statements (a), (b), and (c) all hold (angle: $\cos\theta = \frac{3}{6} = \frac{1}{2} \implies 60^\circ$; $(1,-1,-2)\cdot(1,-1,1)=0$). For (d), $P_3$ is $x - y + z = 0$; distance from $(2, 1, 1)$ is $\frac{|2 - 1 + 1|}{\sqrt{3}} = \frac{2}{\sqrt{3}} \neq \sqrt{3}$. Hence (d) is incorrect.
21. **b:** $|\vec{a} + \vec{b}|^2 + |\vec{a} - \vec{b}|^2 = 2(|\vec{a}|^2 + |\vec{b}|^2) \implies 25 + |\vec{a} - \vec{b}|^2 = 2(9 + 16) = 50 \implies |\vec{a} - \vec{b}| = 5$.
22. **c:** Scalar projection $= \frac{(3)(1) + (4)(2) + (-1)(2)}{\sqrt{1 + 4 + 4}} = \frac{3 + 8 - 2}{3} = \frac{9}{3} = 3$.
23. **d:** By Lagrange's identity, $|\vec{a}\times\vec{b}|^2 = |\vec{a}|^2|\vec{b}|^2 - (\vec{a}\cdot\vec{b})^2 = (100)(4) - 144 = 256 \implies |\vec{a}\times\vec{b}| = 16$.
24. **a:** $\hat{i}\cdot\hat{i} + \hat{j}\cdot(-\hat{j}) + \hat{k}\cdot\hat{k} = 1 - 1 + 1 = 1$.
25. **b:** Writing $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$, the dot products give $a_1, a_2, a_3$, so the sum recovers $a_1\hat{i} + a_2\hat{j} + a_3\hat{k} = \vec{a}$.
26. **c:** Squaring $\vec{a} + \vec{b} + \vec{c} = \vec{0}$ gives $|\vec{a}|^2 + |\vec{b}|^2 + |\vec{c}|^2 + 2(\vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{c} + \vec{c}\cdot\vec{a}) = 0 \implies \vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{c} + \vec{c}\cdot\vec{a} = -\frac{4 + 9 + 16}{2} = -\frac{29}{2}$.
27. **a:** $\vec{a}\times\vec{b} = (4 - 6)\hat{i} - (12 + 2)\hat{j} + (-9 - 1)\hat{k} = -2(\hat{i} + 7\hat{j} + 5\hat{k})$. Its magnitude is $2\sqrt{1 + 49 + 25} = 2\sqrt{75} = 10\sqrt{3}$. Scaling to length $15$ gives $\pm 15\frac{\hat{i} + 7\hat{j} + 5\hat{k}}{5\sqrt{3}} = \pm\sqrt{3}(\hat{i} + 7\hat{j} + 5\hat{k})$; option (a) matches.
28. **d:** $[\vec{a}\ \vec{b}\ \vec{c}] = 1(1 + 1) - (-2)(2 + 1) + 3(2 - 1) = 2 + 6 + 3 = 11$.
29. **b:** $|\vec{a}||\vec{b}|\sin\theta = \sqrt{3}|\vec{a}||\vec{b}|\cos\theta \implies \tan\theta = \sqrt{3} \implies \theta = \frac{\pi}{3}$.
30. **c:** Centroid $= \left(\frac{1 + 4 - 2}{3}, \frac{-2 + 5 + 3}{3}, \frac{3 - 1 + 4}{3}\right) = (1, 2, 2)$, giving $\hat{i} + 2\hat{j} + 2\hat{k}$.
31. **a:** For non-parallel lines ($\vec{b}_1 \times \vec{b}_2 \neq \vec{0}$), the shortest distance vanishes — meaning they intersect and are coplanar — iff $(\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2) = 0$.
32. **d:** With $\vec{a}_2 - \vec{a}_1 = (1, 1, 1)$, $\vec{b}_1 = (2, 3, 4)$, $\vec{b}_2 = (3, 4, \lambda)$, coplanarity gives $1(3\lambda - 16) - 1(2\lambda - 12) + 1(8 - 9) = \lambda - 5 = 0 \implies \lambda = 5$.
33. **b:** The foot of perpendicular from $(2, -1, 5)$ to the $x$-axis is $(2, 0, 0)$, so the distance is $\sqrt{(-1)^2 + 5^2} = \sqrt{26}$.
34. **c:** A parallel plane has the same normal $(3, 4, -5)$, so $3(x - 1) + 4(y - 2) - 5(z - 3) = 0 \implies 3x + 4y - 5z + 4 = 0$.
35. **a:** Dot product $= (1)(1) + (1)(-1) + (1)(0) = 0$, so the lines are perpendicular ($\theta = \frac{\pi}{2}$).
36. **b:** $d = \frac{|0 - 0 + 0 - 21|}{\sqrt{2^2 + (-3)^2 + 6^2}} = \frac{21}{7} = 3$.
37. **d:** General point on the line is $(2t + 1, t - 1, 3t + 2)$. Substituting into $2x + y - z = 3$ gives $4t + 2 + t - 1 - 3t - 2 = 3 \implies 2t = 4 \implies t = 2$. Hence the point is $(5, 1, 8)$.
38. **a:** The $YZ$-plane is $x = 0$. Ratio $k : 1$ satisfies $\frac{3k - 2}{k + 1} = 0 \implies k = \frac{2}{3} > 0$, so $2 : 3$ internally.
39. **c:** Line parallel to plane requires $\vec{b}\cdot\vec{n} = 0 \implies 3m + (-2)(1) + (1)(-2) = 0 \implies 3m = 4 \implies m = \frac{4}{3}$.
40. **b:** Since $(4, 6, 12) = 2(2, 3, 6)$, the lines are parallel with common direction $\vec{b} = (2, 3, 6)$ ($|\vec{b}| = 7$). Here $\vec{a}_2 - \vec{a}_1 = (1, 3, -2)$, so $(\vec{a}_2 - \vec{a}_1)\times\vec{b} = (18 + 6, -(6 + 4), 3 - 6) = (24, -10, -3)$. Thus $d = \frac{\sqrt{576 + 100 + 9}}{7} = \frac{\sqrt{685}}{7}$.
