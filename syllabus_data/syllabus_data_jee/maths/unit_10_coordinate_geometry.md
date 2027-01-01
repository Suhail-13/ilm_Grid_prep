# Unit 10: Co-ordinate Geometry (Sequence 08 of 14 — Official Unit 10)

*(Prerequisite Note: This unit builds directly from Class 10 Mathematics — plotting points $(x, y)$, the distance formula, the section formula, and drawing linear graphs. No prior Class 11 or Class 12 Coordinate Geometry background is assumed. Every concept, derivation, diagram, and shortcut is explained step by step from scratch.)*

## Complete List of JEE Main Topics in Unit 10

- Cartesian system of rectangular coordinates in a plane, distance formula, section formula, locus and its equation, the slope of a line, parallel and perpendicular lines, intercepts of a line on the co-ordinate axis
- Straight line: Various forms of equations of a line, intersection of lines, angles between two lines, conditions for concurrence of three lines, the distance of a point from a line, co-ordinates of the centroid, orthocentre and circumcentre of a triangle
- Circle: A standard form of equations of a circle, the general form of the equation of a circle, its radius and centre, equation of a circle when the endpoints of a diameter are given, points of intersection of a line and a circle with the centre at the origin
- Conic sections: Sections of conics, equations of conic sections (parabola, ellipse and hyperbola) in standard forms

*(Note: For a smooth transition from Class 10 Mathematics with zero prior Class 11/12 background, these official syllabus items are organized into 5 clear, progressive topics: Topic 10.1 through Topic 10.5. All content stays strictly inside the official JEE Main 2027 syllabus — no out-of-syllabus tangent or normal formulas for parabola, ellipse, or hyperbola are required.)*

---

## Topic 10.1: Rectangular Coordinates, Distance & Section Formulas, Locus, Slope, Parallel/Perpendicular Lines & Triangle Centres

### Full Detailed Explanation

#### Everyday Intuition
Think of a city built on a neat square grid of streets — East–West avenues ($x$-axis) crossing North–South streets ($y$-axis) at a central town square called the **origin** $O(0, 0)$. Every house gets a unique address $(x, y)$: walk $x$ blocks East (negative means West), then $y$ blocks North (negative means South).
- The **distance formula** is just a crow flying straight between two houses using Pythagoras' theorem on the grid triangle.
- The **section formula** finds the exact spot where you place a bus stop between two houses in a given ratio (for example, halfway for the midpoint, or twice as close to House A as to House B).
- A **locus** is simply the path traced by a moving point that obeys a strict rule — like a goat tied by a $5\text{ m}$ rope to a pole (its path is a circle of radius $5$), or a runner who always stays equally far from two trees (the perpendicular bisector line).
- **Slope** measures how steep a road is: how many steps you climb **up** for every step you walk **right**.
- Finally, every triangle has three famous balance/meeting points built from lines inside it: the **centroid** (balance point of medians), the **circumcentre** (centre of the circle touching all three corners), and the **orthocentre** (meeting point of the three heights/altitudes).

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Triangle Centres: Centroid, Circumcentre, Orthocentre and Euler Line" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ar-u10t1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="253" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Triangle Centres (G, O, H) &amp; the Euler Line (H – G – O in Ratio 2 : 1)</text>

  <!-- Left panel: Coordinate triangle with G, O, H -->
  <line x1="36" y1="215" x2="365" y2="215" stroke="#64748B" stroke-width="1.1" marker-end="url(#ar-u10t1)"/>
  <line x1="65" y1="232" x2="65" y2="42" stroke="#64748B" stroke-width="1.1" marker-end="url(#ar-u10t1)"/>
  <text x="372" y="219" font-family="system-ui,sans-serif" font-size="10.5" fill="#64748B">x</text>
  <text x="58" y="42" font-family="system-ui,sans-serif" font-size="10.5" fill="#64748B">y</text>

  <!-- Triangle A(100,195), B(315,195), C(155,68) -->
  <!-- Wait: compute exact centres in SVG coords:
       A=(105,195), B=(315,195), C=(160,65)
       Midpoint of AB = (210,195).
       G = ((105+315+160)/3, (195+195+65)/3) = (193.3, 151.7)
       Orthocentre H: altitude from C is x=160.
       Slope BC = (65-195)/(160-315) = -130/-155 = 26/31 -> perp slope = -31/26
       Altitude from A: y - 195 = -(31/26)(x - 105); at x=160: y = 195 - (31*55)/26 = 195 - 65.58 = 129.4
       So H = (160, 129.4)
       Circumcentre O: perp bisector of AB is x=210.
       O = (210, k), check OA=OC: (105)^2 + (k-195)^2 = (50)^2 + (k-65)^2
       11025 + k^2 - 390k + 38025 = 2500 + k^2 - 130k + 4225
       49050 - 6725 = 260k -> 42325 = 260k -> k = 162.8
       Check Euler line: (2*O + H)/3 = ((420+160)/3, (325.6+129.4)/3) = (193.3, 151.7) = G! Exact!
       Circumradius R = sqrt(105^2 + (162.8-195)^2) = sqrt(11025 + 1037) = 109.8 -->
  <circle cx="210" cy="162.8" r="109.8" fill="none" stroke="#2563EB" stroke-opacity="0.30" stroke-width="1.2" stroke-dasharray="4 3"/>
  <polygon points="105,195 315,195 160,65" fill="#B8860B" fill-opacity="0.06" stroke="currentColor" stroke-width="1.8"/>

  <!-- Altitude from C (green dashed) -->
  <line x1="160" y1="65" x2="160" y2="195" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <!-- Altitude from A to BC -->
  <line x1="105" y1="195" x2="213" y2="109" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <!-- Median from C to midpoint AB (210,195) -->
  <line x1="160" y1="65" x2="210" y2="195" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="4 3"/>
  <!-- Perp bisector of AB -->
  <line x1="210" y1="142" x2="210" y2="195" stroke="#2563EB" stroke-width="1.2" stroke-dasharray="3 3"/>
  <!-- Right angle mark at (160,195) -->
  <polyline points="160,187 168,187 168,195" fill="none" stroke="#DC2626" stroke-width="1.1"/>
  <!-- Right angle mark at (210,195) -->
  <polyline points="210,187 218,187 218,195" fill="none" stroke="#2563EB" stroke-width="1.1"/>

  <!-- Euler line segment H - G - O -->
  <line x1="160" y1="129.4" x2="210" y2="162.8" stroke="#B8860B" stroke-width="2.1"/>

  <!-- Points -->
  <circle cx="105" cy="195" r="3.5" fill="currentColor"/>
  <circle cx="315" cy="195" r="3.5" fill="currentColor"/>
  <circle cx="160" cy="65" r="3.5" fill="currentColor"/>
  <circle cx="160" cy="129.4" r="4.5" fill="#DC2626"/>
  <circle cx="193.3" cy="151.7" r="4.5" fill="#0F9D58"/>
  <circle cx="210" cy="162.8" r="4.5" fill="#2563EB"/>

  <text x="93" y="209" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="currentColor">A</text>
  <text x="319" y="209" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="currentColor">B</text>
  <text x="155" y="57" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="currentColor">C</text>
  <text x="142" y="128" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">H</text>
  <text x="195" y="143" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">G</text>
  <text x="218" y="167" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">O</text>
  <text x="206" y="209" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">M</text>

  <!-- Right panel: Legend & key relations -->
  <rect x="392" y="46" width="224" height="196" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-opacity="0.4" stroke-width="1"/>
  <text x="504" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">How Each Centre Is Built</text>

  <circle cx="410" cy="92" r="4.5" fill="#0F9D58"/>
  <text x="422" y="95" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">Centroid (G)</text>
  <text x="422" y="109" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">Meeting point of medians</text>
  <text x="422" y="122" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">Divides median CM in 2 : 1</text>

  <circle cx="410" cy="144" r="4.5" fill="#2563EB"/>
  <text x="422" y="147" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">Circumcentre (O)</text>
  <text x="422" y="161" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">Perpendicular bisectors meet</text>
  <text x="422" y="174" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">OA = OB = OC = R</text>

  <circle cx="410" cy="196" r="4.5" fill="#DC2626"/>
  <text x="422" y="199" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">Orthocentre (H)</text>
  <text x="422" y="213" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">Meeting point of altitudes</text>
  <text x="422" y="228" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">HG : GO = 2 : 1  (H, G, O collinear)</text>
</svg>

1. **Cartesian Rectangular Coordinate System:**
   - Two perpendicular number lines intersect at $O(0, 0)$: the horizontal **$x$-axis** and the vertical **$y$-axis**.
   - Every point $P(x, y)$ has an **$x$-coordinate (abscissa)** (signed horizontal distance from the $y$-axis) and a **$y$-coordinate (ordinate)** (signed vertical distance from the $x$-axis).
   - The plane splits into four quadrants:
     - Quadrant I: $(+, +)$
     - Quadrant II: $(-, +)$
     - Quadrant III: $(-, -)$
     - Quadrant IV: $(+, -)$
   - On the $x$-axis, $y = 0$. On the $y$-axis, $x = 0$.

2. **Distance Formula (Directly from Pythagoras' Theorem):**
   - Given $A(x_1, y_1)$ and $B(x_2, y_2)$, drop perpendiculars to form a right triangle with horizontal leg $|x_2 - x_1|$ and vertical leg $|y_2 - y_1|$.
   - By Pythagoras: $AB^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2$.
   - Taking the positive square root gives the distance $AB$. In particular, distance from the origin $O(0, 0)$ to $P(x, y)$ is $\sqrt{x^2 + y^2}$.
   - **Triangle & Quadrilateral Classification:** Use the distance formula to check:
     - Equilateral ($AB = BC = CA$), Isosceles (two equal sides), Right-angled ($a^2 + b^2 = c^2$).
     - Parallelogram (opposite sides equal, or better: diagonals share the same midpoint!).
     - Rhombus (parallelogram + adjacent sides equal, or diagonals perpendicular).
     - Rectangle (parallelogram + equal diagonals).
     - Square (rhombus + equal diagonals).

3. **Section Formula (Internal & External Division):**
   - Suppose point $P(x, y)$ divides the segment joining $A(x_1, y_1)$ and $B(x_2, y_2)$ in the ratio $m : n$ ($AP : PB = m : n$, with $m, n > 0$).
   - **Internal division** ($P$ lies *between* $A$ and $B$): by similar right triangles, $m$ multiplies the coordinates of the *far* point $B$, and $n$ multiplies the *far* point $A$. Think "cross-multiply":
     $$x = \frac{mx_2 + nx_1}{m + n}, \qquad y = \frac{my_2 + ny_1}{m + n}$$
   - **Midpoint** ($m = n = 1$): simply average the coordinates: $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$.
   - **External division** ($P$ lies on the line $AB$ *outside* segment $AB$, $m \neq n$): replace $+n$ with $-n$:
     $$x = \frac{mx_2 - nx_1}{m - n}, \qquad y = \frac{my_2 - ny_1}{m - n}$$
   - **Finding an unknown ratio:** Assume the ratio is $\lambda : 1$. If $\lambda > 0$, division is **internal**; if $\lambda < 0$, division is **external** in ratio $|\lambda| : 1$.

4. **Locus and Its Equation:**
   - A **locus** is the curve (or line) formed by all points that satisfy a given geometric rule.
   - **Four-step foolproof method to find any locus:**
     1. Let the moving point be $P(h, k)$ (using $(h, k)$ avoids mixing it up with other variables in the question).
     2. Translate the geometric condition directly into an algebra equation involving $h$ and $k$.
     3. Simplify cleanly and remove any extra parameter (such as $t$ or $\theta$) if one appears.
     4. At the very end, replace $h \to x$ and $k \to y$.
   - Example: "Point moves such that its distance from $A(2, 0)$ is always $5$." Step 2 gives $\sqrt{(h - 2)^2 + k^2} = 5$. Square both sides: $(h - 2)^2 + k^2 = 25$. Replace $(h, k) \to (x, y)$: $(x - 2)^2 + y^2 = 25$ (a circle!).

5. **Slope (Gradient) of a Line, Parallel & Perpendicular Lines:**
   - The **inclination** $\theta$ of a line is the anti-clockwise angle it makes with the **positive $x$-axis**, where $0^\circ \le \theta < 180^\circ$.
   - The **slope** is $m = \tan \theta$ (defined for $\theta \neq 90^\circ$).
     - Horizontal line ($\theta = 0^\circ$): $m = 0$.
     - Vertical line ($\theta = 90^\circ$): slope is **undefined** ($\infty$).
     - Rising from left to right ($0^\circ < \theta < 90^\circ$): $m > 0$.
     - Falling from left to right ($90^\circ < \theta < 180^\circ$): $m < 0$.
   - Given two points $A(x_1, y_1)$ and $B(x_2, y_2)$ with $x_1 \neq x_2$:
     $$m = \frac{\text{rise}}{\text{run}} = \frac{y_2 - y_1}{x_2 - x_1}$$
   - **Collinearity of three points $A, B, C$:** $m_{AB} = m_{BC}$ (or vertical if $x_1 = x_2 = x_3$). Equivalent area check: $\text{Area}(\triangle ABC) = 0$.
   - **Parallel lines** (neither vertical): $\theta_1 = \theta_2 \iff m_1 = m_2$. (Two vertical lines are also parallel.)
   - **Perpendicular lines** (neither vertical): $\theta_2 = \theta_1 + 90^\circ \implies \tan \theta_2 = -\cot \theta_1 = -\frac{1}{\tan \theta_1} \iff m_1 m_2 = -1$. (A horizontal line $m = 0$ is perpendicular to a vertical line with undefined slope.)

6. **Area of a Triangle & Polygon:**
   - For vertices $A(x_1, y_1), B(x_2, y_2), C(x_3, y_3)$, area is half the magnitude of the shoelace determinant:
     $$\Delta = \frac{1}{2} \left| x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) \right|$$
   - Keep the outer absolute value bars because swapping two vertices flips the sign, while area is always non-negative!

7. **The Three Required Triangle Centres (Centroid, Circumcentre, Orthocentre):**
   - **Centroid ($G$):** Intersection of the three **medians** (vertex to midpoint of opposite side). Always lies *inside* every triangle and divides each median in the ratio $2 : 1$ (vertex side : midpoint side).
     $$G = \left(\frac{x_1 + x_2 + x_3}{3}, \ \frac{y_1 + y_2 + y_3}{3}\right)$$
   - **Circumcentre ($O$):** Intersection of the three **perpendicular bisectors** of the sides. It is equally far from all three vertices ($OA = OB = OC = R$, the circumradius).
     - How to find $O(x, y)$: set $OA^2 = OB^2$ and $OB^2 = OC^2$. The $x^2$ and $y^2$ terms cancel out, leaving two easy linear equations! (Or intersect two perpendicular bisectors.)
     - *Location:* Acute triangle $\to$ inside; Right triangle $\to$ **midpoint of the hypotenuse**; Obtuse triangle $\to$ outside.
   - **Orthocentre ($H$):** Intersection of the three **altitudes** (perpendicular lines from each vertex to the opposite side).
     - How to find $H(x, y)$: pick two altitudes (using $m_{\text{alt}} = -\frac{1}{m_{\text{opp}}}$ and passing through the opposite vertex) and solve their two linear equations simultaneously!
     - *Location:* Acute triangle $\to$ inside; Right triangle $\to$ **the right-angled vertex itself**; Obtuse triangle $\to$ outside.
   - **Euler Line Relation (Huge JEE Main Shortcut!):** In *every* triangle, $H$, $G$, and $O$ are collinear, and $G$ divides the segment $HO$ internally in the ratio **$2 : 1$**:
     $$G = \frac{2O + H}{3} \iff H = 3G - 2O$$
     *(In an equilateral triangle, $G$, $O$, and $H$ all coincide at the exact same point!)*

#### Formulas, Symbols & Conditions
- Distance between $A(x_1, y_1)$ and $B(x_2, y_2)$:
$$AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$
- Internal division ($m : n$, $m + n \neq 0$) and External division ($m : n$, $m \neq n$):
$$P_{\text{int}} = \left(\frac{mx_2 + nx_1}{m + n}, \ \frac{my_2 + ny_1}{m + n}\right), \qquad P_{\text{ext}} = \left(\frac{mx_2 - nx_1}{m - n}, \ \frac{my_2 - ny_1}{m - n}\right)$$
- Slope of line joining $(x_1, y_1)$ and $(x_2, y_2)$ ($x_1 \neq x_2$):
$$m = \tan \theta = \frac{y_2 - y_1}{x_2 - x_1}, \qquad 0^\circ \le \theta < 180^\circ$$
- Parallel and perpendicular conditions (non-vertical lines):
$$L_1 \parallel L_2 \iff m_1 = m_2, \qquad L_1 \perp L_2 \iff m_1 m_2 = -1$$
- Area of $\triangle ABC$:
$$\Delta = \frac{1}{2}\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\right|$$
- Centroid and Euler line relation:
$$G = \left(\frac{x_1 + x_2 + x_3}{3}, \ \frac{y_1 + y_2 + y_3}{3}\right), \qquad G = \frac{2O + H}{3}$$
- Parallelogram vertex rule (for cyclic order $ABCD$):
$$A + C = B + D \iff (x_A + x_C, \ y_A + y_C) = (x_B + x_D, \ y_B + y_D)$$

#### Common Mistakes & Traps
- **Trap 1 (Mixing up $m$ and $n$ in section formula):** If $AP : PB = 2 : 3$, the weight $2$ attaches to **$B$** (not $A$!), and $3$ attaches to **$A$**. Always sanity-check: $2 < 3$, so $P$ must lie closer to $A$!
- **Trap 2 (Sign flip in slope):** Computing $\frac{y_2 - y_1}{x_1 - x_2}$ instead of $\frac{y_2 - y_1}{x_2 - x_1}$. Pick one point as "second" and stick to it for both numerator and denominator.
- **Trap 3 (Forgetting vertical/horizontal cases in $m_1 m_2 = -1$):** If a side has slope $0$ (horizontal, e.g., $y = 4$), its altitude is vertical ($x = x_{\text{vertex}}$) — do NOT divide by $0$!
- **Trap 4 (Wrong ratio order in Euler line):** $G$ is closer to **$O$** than to **$H$**! Remember: $HG : GO = 2 : 1$, so $G = \frac{2O + 1H}{3}$ (NOT $\frac{2H + O}{3}$). Memory hook: **O** gets the **2** because "**O** comes in tw**O**".
- **Trap 5 (Dropping $\pm$ or absolute value when solving area/distance equations):** If $\Delta = 10$, remove the absolute value as $\pm 10$ to get both sides of the line unless the question specifies "above" or "first quadrant".

#### JEE Main Speed Shortcuts
- **Right-triangle centre check takes 2 seconds:** Before finding $O$ or $H$, quickly test dot products of side vectors (or $m_1 m_2 = -1$). If $\triangle ABC$ is right-angled at $A$, then $H = A$ immediately and $O = \frac{B + C}{2}$ immediately — saves 3 minutes!
- **Shifting the origin for triangle centres:** If $H = (0, 0)$ or one vertex is $(0, 0)$, calculations become tiny. Even better, shift all three vertices by subtracting one vertex (say $A$), compute $G, O, H$, then add $A$ back!
- **Parallelogram / Rhombus sum of opposite vertices:** Since diagonals bisect each other, $x_A + x_C = x_B + x_D$ and $y_A + y_C = y_B + y_D$. You never need to solve for $B$ and $D$ individually if the question only asks for $\alpha + \beta + \gamma + \delta$!
- **Centroid of midpoint-triangle:** The centroid of the triangle formed by the midpoints of the sides of $\triangle ABC$ is **identical** to the centroid of $\triangle ABC$.

---

### Solved Examples (Topic 10.1)

#### Example 1 (Basic Foundation)
**Question:** Given $A(2, -1)$ and $B(10, 5)$, find (i) the distance $AB$, (ii) the midpoint $M$, (iii) the point $P$ dividing $AB$ internally in the ratio $1 : 3$, and (iv) the point $Q$ dividing $AB$ externally in the ratio $1 : 3$.
**Solution:**
- Step 1 (Distance): $AB = \sqrt{(10 - 2)^2 + (5 - (-1))^2} = \sqrt{8^2 + 6^2} = \sqrt{64 + 36} = \sqrt{100} = 10$.
- Step 2 (Midpoint): $M = \left(\frac{2 + 10}{2}, \frac{-1 + 5}{2}\right) = (6, 2)$.
- Step 3 (Internal $1 : 3$, $m = 1, n = 3$): $P = \left(\frac{1(10) + 3(2)}{1 + 3}, \frac{1(5) + 3(-1)}{1 + 3}\right) = \left(\frac{16}{4}, \frac{2}{4}\right) = \left(4, \frac{1}{2}\right)$.
- Step 4 (External $1 : 3$, $m = 1, n = 3$): $Q = \left(\frac{1(10) - 3(2)}{1 - 3}, \frac{1(5) - 3(-1)}{1 - 3}\right) = \left(\frac{4}{-2}, \frac{8}{-2}\right) = (-2, -4)$.
- Check: $AQ = \sqrt{16 + 9} = 5$ and $BQ = \sqrt{144 + 81} = 15$, so $AQ : QB = 5 : 15 = 1 : 3$.

#### Example 2 (Basic Foundation)
**Question:** Find the equation of the locus of a point $P$ that moves so that it is always equidistant from $A(2, 3)$ and $B(-4, 1)$.
**Solution:**
- Step 1: Let $P = (h, k)$.
- Step 2: Condition is $PA = PB \implies PA^2 = PB^2$.
- Step 3: $(h - 2)^2 + (k - 3)^2 = (h + 4)^2 + (k - 1)^2$.
- Step 4: Expand both sides: $h^2 - 4h + 4 + k^2 - 6k + 9 = h^2 + 8h + 16 + k^2 - 2k + 1$.
- Step 5: Cancel $h^2 + k^2$ and simplify: $-4h - 6k + 13 = 8h - 2k + 17 \implies 12h + 4k + 4 = 0 \implies 3h + k + 1 = 0$.
- Step 6: Replace $(h, k) \to (x, y)$: the locus is $3x + y + 1 = 0$ (the perpendicular bisector of $AB$).

#### Example 3 (Application)
**Question:** Given $A(1, 2)$, $B(4, 6)$, $C(k, 0)$, and $D(3, 3)$, find the value of $k$ if (i) $AB \parallel CD$, and (ii) $AB \perp CD$.
**Solution:**
- Step 1: Slope of $AB$: $m_{AB} = \frac{6 - 2}{4 - 1} = \frac{4}{3}$.
- Step 2: Slope of $CD$: $m_{CD} = \frac{3 - 0}{3 - k} = \frac{3}{3 - k}$ ($k \neq 3$).
- Step 3 (Parallel): $m_{CD} = m_{AB} \implies \frac{3}{3 - k} = \frac{4}{3} \implies 9 = 12 - 4k \implies 4k = 3 \implies k = \frac{3}{4}$.
- Step 4 (Perpendicular): $m_{AB} \cdot m_{CD} = -1 \implies \frac{4}{3} \cdot \frac{3}{3 - k} = -1 \implies \frac{4}{3 - k} = -1 \implies 3 - k = -4 \implies k = 7$.

#### Example 4 (Application)
**Question:** Find the centroid, circumcentre, and orthocentre of the triangle with vertices $A(0, 0)$, $B(6, 0)$, and $C(0, 8)$, and verify the Euler line relation.
**Solution:**
- Step 1: Notice $AB$ lies on the $x$-axis and $AC$ lies on the $y$-axis, so $\angle A = 90^\circ$.
- Step 2 (Centroid): $G = \left(\frac{0 + 6 + 0}{3}, \frac{0 + 0 + 8}{3}\right) = \left(2, \frac{8}{3}\right)$.
- Step 3 (Circumcentre): For a right triangle, $O$ is the midpoint of hypotenuse $BC$: $O = \left(\frac{6 + 0}{2}, \frac{0 + 8}{2}\right) = (3, 4)$.
- Step 4 (Orthocentre): For a right triangle, $H$ is the right-angled vertex: $H = A(0, 0)$.
- Step 5 (Verify Euler line): $\frac{2O + H}{3} = \left(\frac{2(3) + 0}{3}, \frac{2(4) + 0}{3}\right) = \left(2, \frac{8}{3}\right) = G$. Verified!

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the circumcentre $O$ and orthocentre $H$ of $\triangle ABC$ with vertices $A(1, 1)$, $B(5, 1)$, and $C(3, 5)$.
**Solution:**
- Step 1 (Find circumcentre $O$): Side $AB$ is horizontal with midpoint $(3, 1)$, so its perpendicular bisector is the vertical line $x = 3$. Thus $O = (3, k)$.
- Step 2: Set $OA^2 = OC^2$: $(3 - 1)^2 + (k - 1)^2 = (3 - 3)^2 + (k - 5)^2 \implies 4 + k^2 - 2k + 1 = k^2 - 10k + 25$.
- Step 3: Simplify: $8k = 20 \implies k = \frac{5}{2}$. So $O = \left(3, \frac{5}{2}\right)$.
- Step 4 (Find centroid $G$): $G = \left(\frac{1 + 5 + 3}{3}, \frac{1 + 1 + 5}{3}\right) = \left(3, \frac{7}{3}\right)$.
- Step 5 (Use Euler line for $H$): $H = 3G - 2O = \left(3(3) - 2(3), \ 3\left(\frac{7}{3}\right) - 2\left(\frac{5}{2}\right)\right) = (9 - 6, \ 7 - 5) = (3, 2)$.
- Check: Slope $AH = \frac{2 - 1}{3 - 1} = \frac{1}{2}$ and slope $BC = \frac{5 - 1}{3 - 5} = -2$; product is $-1$, so $AH \perp BC$!

---

### Try These (Topic 10.1)

1. **[Conceptual]** The distance between the points $(-3, 4)$ and $(5, -2)$ is:
a) $8$
b) $10$
c) $12$
d) $2\sqrt{13}$

2. **[Conceptual]** The coordinates of the point that divides the line segment joining $A(1, -4)$ and $B(6, 6)$ internally in the ratio $2 : 3$ are:
a) $(3, 0)$
b) $(4, 2)$
c) $(2, -2)$
d) $(3, 2)$

3. **[Conceptual]** In what ratio does the $x$-axis divide the line segment joining $(2, -3)$ and $(5, 6)$?
a) $2 : 1$ internally
b) $1 : 2$ externally
c) $1 : 2$ internally
d) $3 : 5$ internally

4. **[Conceptual]** The slope of any line perpendicular to the line joining $(-2, 5)$ and $(4, 1)$ is:
a) $-\frac{2}{3}$
b) $-\frac{3}{2}$
c) $\frac{2}{3}$
d) $\frac{3}{2}$

5. **[Conceptual]** If the three points $(1, 2)$, $(3, k)$, and $(5, 10)$ are collinear, then the value of $k$ is:
a) $5$
b) $6$
c) $7$
d) $8$

6. **[Conceptual]** A point $P$ moves so that its distance from the origin $(0, 0)$ is always twice its distance from $(3, 0)$. The equation of the locus of $P$ is:
a) $x^2 + y^2 - 8x + 12 = 0$
b) $x^2 + y^2 + 8x + 12 = 0$
c) $x^2 + y^2 - 4x + 3 = 0$
d) $3x^2 + 3y^2 - 6x + 9 = 0$

7. **[Conceptual]** The centroid of the triangle with vertices $(2, 3)$, $(-4, 5)$, and $(8, -2)$ is:
a) $(6, 6)$
b) $(3, 2)$
c) $(2, 2)$
d) $(2, 3)$

8. **[Conceptual]** The orthocentre of the triangle with vertices $(0, 0)$, $(4, 0)$, and $(0, 7)$ is:
a) $(0, 0)$
b) $\left(2, \frac{7}{2}\right)$
c) $\left(\frac{4}{3}, \frac{7}{3}\right)$
d) $(4, 7)$

9. **[Conceptual]** The circumcentre of the triangle with vertices $(2, 1)$, $(6, 1)$, and $(2, 5)$ is:
a) $(2, 1)$
b) $(3, 2)$
c) $\left(\frac{10}{3}, \frac{7}{3}\right)$
d) $(4, 3)$

10. **[Conceptual]** If the orthocentre and circumcentre of a triangle are $(1, 2)$ and $(4, 5)$ respectively, then its centroid is:
a) $(2, 3)$
b) $(3, 4)$
c) $\left(\frac{5}{2}, \frac{7}{2}\right)$
d) $(5, 7)$

11. **[JEE Main 2024 Jan — 27 Jan Shift 2]** Let $A$ and $B$ be two finite sets with $m$ and $n$ elements respectively. The total number of subsets of the set $A$ is $56$ more than the total number of subsets of $B$. Then the distance of the point $P(m, n)$ from the point $Q(-2, -3)$ is:
a) $10$
b) $6$
c) $4$
d) $8$

12. **[JEE Main 2024 Jan — 31 Jan Shift 1]** Let $\alpha, \beta, \gamma, \delta \in \mathbb{Z}$ and let $A(\alpha, \beta)$, $B(1, 0)$, $C(\gamma, \delta)$, and $D(1, 2)$ be the vertices of a parallelogram $ABCD$. If $AB = \sqrt{10}$ and the points $A$ and $C$ lie on the line $3y = 2x + 1$, then $2(\alpha + \beta + \gamma + \delta)$ is equal to:
a) $10$
b) $5$
c) $12$
d) $8$

13. **[JEE Main 2023 Apr — 13 Apr Shift 2]** Let $(\alpha, \beta)$ be the centroid of the triangle formed by the lines $15x - y = 82$, $6x - 5y = -4$, and $9x + 4y = 17$. Then $\alpha + 2\beta$ and $2\alpha - \beta$ are the roots of the equation:
a) $x^2 - 7x + 12 = 0$
b) $x^2 - 14x + 48 = 0$
c) $x^2 - 13x + 42 = 0$
d) $x^2 - 10x + 25 = 0$

14. **[JEE Main 2023 Apr — 15 Apr Shift 1]** If $(\alpha, \beta)$ is the orthocentre of the triangle $ABC$ with vertices $A(3, -7)$, $B(-1, 2)$, and $C(4, 5)$, then $9\alpha - 6\beta + 60$ is equal to:
a) $25$
b) $35$
c) $30$
d) $40$

15. **[JEE Main 2024 Apr — 06 Apr Shift 2]** If the locus of the point, whose distances from the points $(2, 1)$ and $(1, 3)$ are in the ratio $5 : 4$, is $ax^2 + by^2 + cxy + dx + ey + 170 = 0$, then the value of $a^2 + 2b + 3c + 4d + e$ is equal to:
a) $37$
b) $437$
c) $-27$
d) $5$

### Answer Key (Topic 10.1)

1. b
2. a
3. c
4. d
5. b
6. a
7. c
8. a
9. d
10. b
11. a
12. d
13. c
14. a
15. a

### Step-by-Step Solutions (Topic 10.1)

1. **b:** $d = \sqrt{(5 - (-3))^2 + (-2 - 4)^2} = \sqrt{8^2 + (-6)^2} = \sqrt{64 + 36} = \sqrt{100} = 10$.
2. **a:** $x = \frac{2(6) + 3(1)}{2 + 3} = \frac{15}{5} = 3$, and $y = \frac{2(6) + 3(-4)}{2 + 3} = \frac{0}{5} = 0$. So $P = (3, 0)$.
3. **c:** Assume the $x$-axis divides the segment in ratio $\lambda : 1$. At the $x$-axis, $y = 0$, so $\frac{6\lambda + (-3)(1)}{\lambda + 1} = 0 \implies 6\lambda = 3 \implies \lambda = \frac{1}{2}$. Since $\lambda > 0$, the ratio is $1 : 2$ internally.
4. **d:** Slope of the given line: $m_1 = \frac{1 - 5}{4 - (-2)} = \frac{-4}{6} = -\frac{2}{3}$. Perpendicular slope: $m_2 = -\frac{1}{m_1} = \frac{3}{2}$.
5. **b:** Collinearity gives $m_{AB} = m_{AC} \implies \frac{k - 2}{3 - 1} = \frac{10 - 2}{5 - 1} \implies \frac{k - 2}{2} = \frac{8}{4} = 2 \implies k - 2 = 4 \implies k = 6$.
6. **a:** Let $P = (h, k)$. Given $PO = 2 PA \implies PO^2 = 4 PA^2 \implies h^2 + k^2 = 4[(h - 3)^2 + k^2] = 4h^2 - 24h + 36 + 4k^2$. Rearranging: $3h^2 + 3k^2 - 24h + 36 = 0$. Divide by $3$ and replace $(h, k) \to (x, y)$: $x^2 + y^2 - 8x + 12 = 0$.
7. **c:** $G = \left(\frac{2 + (-4) + 8}{3}, \frac{3 + 5 + (-2)}{3}\right) = \left(\frac{6}{3}, \frac{6}{3}\right) = (2, 2)$.
8. **a:** The segments from $(0, 0)$ to $(4, 0)$ and $(0, 7)$ lie along the coordinate axes, so the triangle is right-angled at $(0, 0)$. Therefore the orthocentre is $(0, 0)$.
9. **d:** Side $(2, 1)$ to $(6, 1)$ is horizontal ($y = 1$) and side $(2, 1)$ to $(2, 5)$ is vertical ($x = 2$), so the right angle is at $(2, 1)$. The circumcentre is the midpoint of the hypotenuse joining $(6, 1)$ and $(2, 5)$: $\left(\frac{6 + 2}{2}, \frac{1 + 5}{2}\right) = (4, 3)$.
10. **b:** By the Euler line relation, $G = \frac{2O + H}{3} = \left(\frac{2(4) + 1}{3}, \frac{2(5) + 2}{3}\right) = \left(\frac{9}{3}, \frac{12}{3}\right) = (3, 4)$.
11. **a:** Number of subsets: $2^m - 2^n = 56 \implies 2^n(2^{m - n} - 1) = 8 \times 7 = 2^3(2^3 - 1)$. Equating the even and odd factors gives $n = 3$ and $m - n = 3 \implies m = 6$. So $P = (6, 3)$. Distance $PQ = \sqrt{(6 - (-2))^2 + (3 - (-3))^2} = \sqrt{8^2 + 6^2} = \sqrt{100} = 10$.
12. **d:** In parallelogram $ABCD$, diagonals $AC$ and $BD$ share the same midpoint. Midpoint of $BD$ is $\left(\frac{1 + 1}{2}, \frac{0 + 2}{2}\right) = (1, 1)$. Hence $\frac{\alpha + \gamma}{2} = 1 \implies \alpha + \gamma = 2$, and $\frac{\beta + \delta}{2} = 1 \implies \beta + \delta = 2$. (Indeed $A(-2, -1)$ and $C(4, 3)$ satisfy $3y = 2x + 1$ and $AB = \sqrt{9 + 1} = \sqrt{10}$.) Therefore $2(\alpha + \beta + \gamma + \delta) = 2(2 + 2) = 8$.
13. **c:** Solve the three pairs of lines for the vertices:
    - $15x - y = 82$ and $6x - 5y = -4$: multiply first by $5$ to get $75x - 5y = 410$; subtract second to get $69x = 414 \implies x = 6, y = 8$. Vertex $A(6, 8)$.
    - $15x - y = 82$ and $9x + 4y = 17$: multiply first by $4$ to get $60x - 4y = 328$; add second to get $69x = 345 \implies x = 5, y = -7$. Vertex $B(5, -7)$.
    - $6x - 5y = -4$ and $9x + 4y = 17$: $24x - 20y = -16$ and $45x + 20y = 85$; add to get $69x = 69 \implies x = 1, y = 2$. Vertex $C(1, 2)$.
    Centroid $(\alpha, \beta) = \left(\frac{6 + 5 + 1}{3}, \frac{8 - 7 + 2}{3}\right) = (4, 1)$. The roots are $\alpha + 2\beta = 4 + 2 = 6$ and $2\alpha - \beta = 8 - 1 = 7$. Equation: $(x - 6)(x - 7) = x^2 - 13x + 42 = 0$.
14. **a:** Find two altitudes:
    - Slope of $BC = \frac{5 - 2}{4 - (-1)} = \frac{3}{5}$, so altitude from $A(3, -7)$ has slope $-\frac{5}{3}$: $y + 7 = -\frac{5}{3}(x - 3) \implies 5x + 3y + 6 = 0$.
    - Slope of $AC = \frac{5 - (-7)}{4 - 3} = 12$, so altitude from $B(-1, 2)$ has slope $-\frac{1}{12}$: $y - 2 = -\frac{1}{12}(x + 1) \implies x + 12y - 23 = 0$.
    Substitute $x = 23 - 12y$ into the first: $5(23 - 12y) + 3y + 6 = 0 \implies 121 - 57y = 0 \implies \beta = \frac{121}{57}$. Then $\alpha = 23 - \frac{12 \times 121}{57} = 23 - \frac{484}{19} = -\frac{47}{19}$. Thus $9\alpha - 6\beta + 60 = -\frac{423}{19} - \frac{242}{19} + 60 = -\frac{665}{19} + 60 = -35 + 60 = 25$.
15. **a:** Let $P(h, k)$. Given $\frac{PA}{PB} = \frac{5}{4} \implies 16 PA^2 = 25 PB^2$:
    $$16\left[(h - 2)^2 + (k - 1)^2\right] = 25\left[(h - 1)^2 + (k - 3)^2\right]$$
    Expand: $16h^2 + 16k^2 - 64h - 32k + 80 = 25h^2 + 25k^2 - 50h - 150k + 250$. Move all terms to the right and replace $(h, k) \to (x, y)$: $9x^2 + 9y^2 + 14x - 118y + 170 = 0$. Comparing: $a = 9, b = 9, c = 0, d = 14, e = -118$. Hence $a^2 + 2b + 3c + 4d + e = 81 + 18 + 0 + 56 - 118 = 37$.

---

## Topic 10.2: Straight Lines — All Equation Forms, Intercepts, Angle Between Lines, Concurrence & Point-to-Line Distance

### Full Detailed Explanation

#### Everyday Intuition
A straight line is the simplest path in geometry: a road that never bends, meaning its steepness (slope $m$) stays identical between *any* two points along it. Because of that, you can describe the exact same line in several convenient "costumes" depending on what clue the question hands you:
- **Slope–Intercept form** ($y = mx + c$): you know how steep the road is and where it crosses the vertical $y$-axis.
- **Point–Slope form** ($y - y_1 = m(x - x_1)$): you know one house on the road and its steepness.
- **Intercept form** ($\frac{x}{a} + \frac{y}{b} = 1$): you know where the road cuts both axes (super fast for triangle area!).
- **Normal form** ($x\cos\omega + y\sin\omega = p$): you know the shortest leash length $p$ from the origin to the road and its direction angle $\omega$.

And whenever you want the **distance from a point to a line**, remember it ALWAYS means the **shortest (perpendicular)** distance — just like standing on a field and walking straight toward a highway at a $90^\circ$ angle.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 255" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Straight Line Intercept, Normal Form, Point-to-Line Distance and Angle Between Lines" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u10t2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748B"/></marker>
    <marker id="ab-u10t2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="243" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Straight Line Geometry: Intercepts, Normal p, Distance d &amp; Angle θ</text>

  <!-- Left panel: Intercept, Normal, Point-to-line distance -->
  <rect x="20" y="42" width="320" height="190" rx="8" fill="#64748B" fill-opacity="0.05" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
  <line x1="40" y1="200" x2="322" y2="200" stroke="#64748B" stroke-width="1.1" marker-end="url(#ag-u10t2)"/>
  <line x1="75" y1="220" x2="75" y2="52" stroke="#64748B" stroke-width="1.1" marker-end="url(#ag-u10t2)"/>
  <text x="326" y="204" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">x</text>
  <text x="64" y="55" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">y</text>

  <!-- Main line L passing through B(75,80) and A(245,200), extended -->
  <line x1="50" y1="62" x2="275" y2="221" stroke="#2563EB" stroke-width="2.1"/>
  <text x="278" y="220" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">L</text>

  <!-- Intercept dots -->
  <circle cx="245" cy="200" r="3.8" fill="#2563EB"/>
  <text x="242" y="216" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">(a, 0)</text>
  <circle cx="75" cy="80" r="3.8" fill="#2563EB"/>
  <text x="34" y="83" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">(0, b)</text>
  <text x="62" y="214" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">O</text>

  <!-- Normal from O(75,200) to N(131.5, 119.9) -->
  <line x1="75" y1="200" x2="131.5" y2="119.9" stroke="#0F9D58" stroke-width="1.8"/>
  <circle cx="131.5" cy="119.9" r="3" fill="#0F9D58"/>
  <text x="90" y="155" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">p</text>
  <!-- Angle omega arc -->
  <path d="M 99 200 A 24 24 0 0 0 88.8 180.4" fill="none" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="102" y="191" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">ω</text>

  <!-- Point P(235, 85) and perpendicular to M(184.1, 157.0) -->
  <line x1="235" y1="85" x2="184.1" y2="157.0" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4 3"/>
  <circle cx="235" cy="85" r="4" fill="#DC2626"/>
  <circle cx="184.1" cy="157.0" r="3.2" fill="#DC2626"/>
  <text x="242" y="84" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">P(x₁, y₁)</text>
  <text x="172" y="170" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">M</text>
  <text x="215" y="128" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">d</text>
  <!-- Small right angle box at M -->
  <polyline points="190,148.6 198.4,154.5 192.5,162.9" fill="none" stroke="#DC2626" stroke-width="1"/>
  <!-- Small right angle box at N -->
  <polyline points="125.7,128.1 133.9,133.9 139.7,125.7" fill="none" stroke="#0F9D58" stroke-width="1"/>

  <text x="180" y="242" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">x/a + y/b = 1  ·  x cos ω + y sin ω = p  ·  d = |ax₁+by₁+c|/√(a²+b²)</text>

  <!-- Right panel: Angle between two lines + Concurrence -->
  <rect x="356" y="42" width="264" height="190" rx="8" fill="#64748B" fill-opacity="0.05" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
  <text x="488" y="62" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Angle Between Two Lines &amp; Concurrence</text>

  <!-- Two intersecting lines at (450, 128) -->
  <line x1="382" y1="158" x2="528" y2="95" stroke="#2563EB" stroke-width="1.9"/>
  <line x1="395" y1="86" x2="515" y2="168" stroke="#0F9D58" stroke-width="1.9"/>
  <!-- Third concurrent line (gold dashed) -->
  <line x1="450" y1="74" x2="450" y2="178" stroke="#B8860B" stroke-width="1.6" stroke-dasharray="4 3"/>
  <circle cx="450" cy="128" r="4" fill="#DC2626"/>
  <!-- Acute angle arc between L1 and L2 -->
  <path d="M 476 117 A 28 28 0 0 1 473 144" fill="none" stroke="#DC2626" stroke-width="1.5"/>
  <text x="484" y="133" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">θ</text>
  <text x="532" y="96" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">L₁ (m₁)</text>
  <text x="518" y="172" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">L₂ (m₂)</text>
  <text x="455" y="81" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#B8860B">L₃ (concurrent)</text>

  <rect x="372" y="186" width="232" height="36" rx="5" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-opacity="0.5" stroke-width="1"/>
  <text x="488" y="201" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="currentColor">tan θ = |(m₁ − m₂) / (1 + m₁m₂)|</text>
  <text x="488" y="215" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#64748B">3 lines concurrent ⟺ det [aᵢ, bᵢ, cᵢ] = 0</text>
</svg>

1. **All Standard Forms of the Equation of a Straight Line:**
   - **Horizontal line:** $y = k$ (parallel to $x$-axis; $x$-axis itself is $y = 0$).
   - **Vertical line:** $x = h$ (parallel to $y$-axis; $y$-axis itself is $x = 0$).
   - **Point–Slope Form:** Line passing through $(x_1, y_1)$ with slope $m$:
     $$y - y_1 = m(x - x_1)$$
     *(Why? For any other point $(x, y)$ on the line, $\frac{y - y_1}{x - x_1} = m$.)*
   - **Two-Point Form:** Line through $(x_1, y_1)$ and $(x_2, y_2)$ ($x_1 \neq x_2$):
     $$y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)$$
   - **Slope–Intercept Form:** Slope $m$ and $y$-intercept $c$ (passes through $(0, c)$):
     $$y = mx + c$$
   - **Intercept Form:** Cuts $x$-axis at $(a, 0)$ and $y$-axis at $(0, b)$ ($a, b \neq 0$):
     $$\frac{x}{a} + \frac{y}{b} = 1$$
     *(Check: plug $(a, 0) \to 1 + 0 = 1$; plug $(0, b) \to 0 + 1 = 1$. Area of triangle with axes $= \frac{1}{2}|ab|$.)*
   - **Normal (Perpendicular) Form:** Shortest distance from origin to the line is $p > 0$, and that perpendicular ray makes angle $\omega \in [0^\circ, 360^\circ)$ with the positive $x$-axis:
     $$x\cos\omega + y\sin\omega = p$$
     *(How to convert $ax + by + c = 0$: move $c$ to the RHS so the constant is **positive**, then divide every term by $\sqrt{a^2 + b^2}$.)*
   - **Parametric (Distance) Form:** Line through $A(x_1, y_1)$ making inclination $\theta$ with positive $x$-axis; any point at signed distance $r$ from $A$ is:
     $$\frac{x - x_1}{\cos\theta} = \frac{y - y_1}{\sin\theta} = r \iff (x_1 + r\cos\theta, \ y_1 + r\sin\theta)$$
   - **General Form:** $ax + by + c = 0$ ($a, b$ not both zero). Here:
     - Slope $= -\frac{a}{b}$ (for $b \neq 0$).
     - $x$-intercept $= -\frac{c}{a}$ (for $a \neq 0$).
     - $y$-intercept $= -\frac{c}{b}$ (for $b \neq 0$).

2. **Point of Intersection & Family of Lines:**
   - Two lines $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$:
     - **Intersecting (unique point):** $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$ — solve simultaneously!
     - **Parallel (no intersection):** $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$.
     - **Coincident (same line):** $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$.
   - **Family of lines through intersection of $L_1 = 0$ and $L_2 = 0$:** $L_1 + \lambda L_2 = 0$ ($\lambda \in \mathbb{R}$). Notice how JEE questions write something like $x(3\lambda + 1) + y(7\lambda + 2) = 17\lambda + 5$ — just group the non-$\lambda$ part as $L_1$ and the $\lambda$ part as $L_2$, then solve $L_1 = 0$ and $L_2 = 0$ to find the fixed point $P$ instantly!
   - **Parallel & perpendicular line templates:**
     - Any line parallel to $ax + by + c = 0$ is $ax + by + \lambda = 0$.
     - Any line perpendicular to $ax + by + c = 0$ is $bx - ay + \lambda = 0$ (swap coefficients and flip one sign!).

3. **Angle Between Two Lines:**
   - Let $L_1$ and $L_2$ have inclinations $\theta_1, \theta_2$ and slopes $m_1, m_2$.
   - The acute angle $\theta$ between them satisfies (using $\tan(\theta_1 - \theta_2)$):
     $$\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right| \qquad (m_1 m_2 \neq -1)$$
   - If $m_1 m_2 = -1$, the lines are perpendicular ($\theta = 90^\circ$).
   - If one line is vertical (say $x = k$) and the other has slope $m$, then $\tan\theta = \left|\frac{1}{m}\right|$.
   - The obtuse angle is $180^\circ - \theta$.

4. **Conditions for Concurrence of Three Lines:**
   - Three distinct lines $L_1: a_1 x + b_1 y + c_1 = 0$, $L_2: a_2 x + b_2 y + c_2 = 0$, $L_3: a_3 x + b_3 y + c_3 = 0$ are **concurrent** (all pass through one common point) if:
     - **Method 1 (Fastest for numericals):** Solve $L_1 = 0$ and $L_2 = 0$ to get their meeting point $(x_0, y_0)$, then plug $(x_0, y_0)$ into $L_3 = 0$ and check it equals $0$!
     - **Method 2 (Determinant — great for symbolic parameters):**
       $$\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0$$
       *(Careful! Remember three **parallel** lines also make the determinant $0$, so check they are not parallel!)*
     - **Method 3 (Linear combination):** There exist non-zero constants $\lambda_1, \lambda_2, \lambda_3$ such that $\lambda_1 L_1 + \lambda_2 L_2 + \lambda_3 L_3 = 0$ identically. (For example, if $2a, b, c$ are in A.P., then $2b = 2a + c \implies 2a - 2b + c = 0$, so every line $ax + by + c = 0$ passes through $(2, -2)$!)

5. **Distance of a Point from a Line & Distance Between Parallel Lines:**
   - Perpendicular distance from $P(x_1, y_1)$ to $ax + by + c = 0$:
     $$d = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$$
   - Perpendicular distance from the origin $(0, 0)$: $d = \frac{|c|}{\sqrt{a^2 + b^2}}$.
   - **Distance between two parallel lines** $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$ (*MUST make coefficients $a, b$ identical first!*):
     $$d = \frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$$
   - **Position of two points relative to a line $L(x, y) = ax + by + c = 0$:**
     - If $L(x_1, y_1)$ and $L(x_2, y_2)$ have the **same sign** (product $> 0$), both points lie on the **same side** of the line.
     - If **opposite signs** (product $< 0$), the line separates the two points.

6. **Foot of the Perpendicular & Image (Reflection) of a Point in a Line:**
   - For point $P(x_1, y_1)$ and mirror line $ax + by + c = 0$:
     - **Foot of perpendicular $M(x, y)$:**
       $$\frac{x - x_1}{a} = \frac{y - y_1}{b} = -\frac{ax_1 + by_1 + c}{a^2 + b^2}$$
     - **Image / reflection $Q(x', y')$:** simply multiply the right-hand side by **$2$** (because $M$ is the midpoint of $PQ$!):
       $$\frac{x' - x_1}{a} = \frac{y' - y_1}{b} = -\frac{2(ax_1 + by_1 + c)}{a^2 + b^2}$$

#### Formulas, Symbols & Conditions
- Key line equations:
  - Point–slope: $y - y_1 = m(x - x_1)$
  - Slope–intercept: $y = mx + c$
  - Intercept form ($a, b \neq 0$): $\frac{x}{a} + \frac{y}{b} = 1$
  - Normal form ($p > 0$): $x\cos\omega + y\sin\omega = p$
- Acute angle between lines of slopes $m_1, m_2$ ($m_1 m_2 \neq -1$):
$$\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$$
- Distance of $P(x_1, y_1)$ from $ax + by + c = 0$:
$$d = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$$
- Distance between parallel lines $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$:
$$d = \frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$$
- Foot of perpendicular (factor $-1$) and mirror image (factor $-2$) of $(x_1, y_1)$ in $ax + by + c = 0$:
$$\frac{x - x_1}{a} = \frac{y - y_1}{b} = -\frac{k(ax_1 + by_1 + c)}{a^2 + b^2}, \qquad k = 1 \text{ (foot)}, \ k = 2 \text{ (image)}$$

#### Common Mistakes & Traps
- **Trap 1 (Unequal coefficients in parallel-line distance):** Finding distance between $3x - 4y + 7 = 0$ and $6x - 8y - 11 = 0$ using $|7 - (-11)|/5$ is WRONG! First divide the second equation by $2$ so both start with $3x - 4y$.
- **Trap 2 (Forgetting the minus sign in foot/image formula):** In $\frac{x - x_1}{a} = \frac{y - y_1}{b} = -\frac{k(ax_1 + by_1 + c)}{a^2 + b^2}$, dropping the leading minus sign pushes the point to the *wrong* side of the line! Always verify the foot $M$ satisfies $ax + by + c = 0$.
- **Trap 3 (Parallel lines in determinant test):** $\det = 0$ means either the three lines are concurrent **OR** they are parallel (or two coincide). If a problem says "do not form a triangle", you MUST include **both** concurrent AND parallel cases!
- **Trap 4 (Not putting all terms on one side before distance):** For $y = 2x + 5$, rewrite as $2x - y + 5 = 0$ before plugging into $\frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$.
- **Trap 5 (Forgetting "farthest line through $P$ from $O$"):** Among all lines passing through a fixed point $P$, the one **farthest** from the origin $O$ is the unique line through $P$ **perpendicular** to $OP$ (and its distance from $O$ equals $OP$).

#### JEE Main Speed Shortcuts
- **Instant concurrency point from an A.P./linear relation:** Given $la + mb + nc = 0$ with $n \neq 0$, divide by $n$: $a\left(\frac{l}{n}\right) + b\left(\frac{m}{n}\right) + c = 0$. Compare with $ax + by + c = 0$ — the fixed point is instantly $\left(\frac{l}{n}, \frac{m}{n}\right)$!
- **Rectangle/parallelogram area bisector:** ANY straight line that bisects the area of a parallelogram (including rectangles, rhombuses, squares) **must pass through its centre** (midpoint of a diagonal).
- **Reflection of a point in famous mirrors (instant zero-calculation):**
  - In $x$-axis ($y = 0$): $(x, y) \to (x, -y)$.
  - In $y$-axis ($x = 0$): $(x, y) \to (-x, y)$.
  - In $y = x$: $(x, y) \to (y, x)$.
  - In $y = -x$: $(x, y) \to (-y, -x)$.
- **Light-ray reflection trick:** To find the path of a ray from $A$ bouncing off mirror $L$ to $B$, reflect $A$ to $A'$ in mirror $L$. Then the straight line $A'B$ directly gives the reflected ray (and cuts $L$ at the exact bounce point)!

---

### Solved Examples (Topic 10.2)

#### Example 1 (Basic Foundation)
**Question:** Find the equation of the line passing through $(2, -3)$ with slope $4$. Rewrite it in slope–intercept form, general form, and intercept form.
**Solution:**
- Step 1 (Point–slope): $y - (-3) = 4(x - 2) \implies y + 3 = 4x - 8$.
- Step 2 (Slope–intercept): $y = 4x - 11$ (slope $m = 4$, $y$-intercept $c = -11$).
- Step 3 (General form): $4x - y - 11 = 0$.
- Step 4 (Intercept form): $4x - y = 11$. Divide by $11$: $\frac{x}{11/4} + \frac{y}{-11} = 1$. So $x$-intercept is $\frac{11}{4}$ and $y$-intercept is $-11$.

#### Example 2 (Basic Foundation)
**Question:** Convert $x + \sqrt{3}y - 8 = 0$ into normal form and state $(p, \omega)$. Also find the equation of the line through $(3, 2)$ that cuts off equal non-zero intercepts on both axes.
**Solution:**
- Step 1: Move the constant to the right so it is positive: $x + \sqrt{3}y = 8$.
- Step 2: Divide both sides by $\sqrt{1^2 + (\sqrt{3})^2} = \sqrt{4} = 2$: $\frac{1}{2}x + \frac{\sqrt{3}}{2}y = 4$.
- Step 3: Compare with $x\cos\omega + y\sin\omega = p$: $\cos\omega = \frac{1}{2}, \sin\omega = \frac{\sqrt{3}}{2} \implies \omega = 60^\circ$, and $p = 4$.
- Step 4 (Equal intercepts): Let $\frac{x}{a} + \frac{y}{a} = 1 \implies x + y = a$. Plug $(3, 2)$: $3 + 2 = a = 5$. Line: $x + y = 5$.

#### Example 3 (Application)
**Question:** Find the acute angle between the lines $x - 2y + 3 = 0$ and $3x + y - 5 = 0$.
**Solution:**
- Step 1: Find both slopes: $m_1 = -\frac{1}{-2} = \frac{1}{2}$, and $m_2 = -\frac{3}{1} = -3$.
- Step 2: Apply the angle formula:
  $$\tan\theta = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right| = \left|\frac{-3 - \frac{1}{2}}{1 + \left(\frac{1}{2}\right)(-3)}\right| = \left|\frac{-\frac{7}{2}}{-\frac{1}{2}}\right| = 7$$
- Step 3: Acute angle $\theta = \tan^{-1}(7)$.

#### Example 4 (Application)
**Question:** Find the value of $k$ such that the three lines $2x + 3y - 5 = 0$, $x - y = 0$, and $3x + ky - 11 = 0$ are concurrent.
**Solution:**
- Step 1: Solve the first two lines: from $x - y = 0$, we get $y = x$.
- Step 2: Substitute into $2x + 3y - 5 = 0$: $5x = 5 \implies x = 1, y = 1$. Intersection point is $(1, 1)$.
- Step 3: For concurrence, $(1, 1)$ must lie on the third line: $3(1) + k(1) - 11 = 0 \implies k = 8$.
- Quick determinant check: $\begin{vmatrix} 2 & 3 & -5 \\ 1 & -1 & 0 \\ 3 & 8 & -11 \end{vmatrix} = 2(11) - 3(-11) - 5(8 + 3) = 22 + 33 - 55 = 0$. Verified!

#### Example 5 (JEE Main Entrance Level)
**Question:** (i) Find the distance between the parallel lines $3x - 4y + 7 = 0$ and $6x - 8y - 11 = 0$. (ii) Find the foot of the perpendicular and mirror image of $P(1, 2)$ in the line $3x - 4y + 10 = 0$.
**Solution:**
- Step 1 (i — Parallel lines): Divide the second line by $2$ to match coefficients: $3x - 4y - \frac{11}{2} = 0$.
- Step 2: $d = \frac{\left|7 - \left(-\frac{11}{2}\right)\right|}{\sqrt{3^2 + (-4)^2}} = \frac{\frac{25}{2}}{5} = \frac{5}{2}$ units.
- Step 3 (ii — Foot $M$): Compute $\frac{ax_1 + by_1 + c}{a^2 + b^2} = \frac{3(1) - 4(2) + 10}{9 + 16} = \frac{5}{25} = \frac{1}{5}$.
- Step 4: Foot $M$: $\frac{x - 1}{3} = \frac{y - 2}{-4} = -\frac{1}{5} \implies x = 1 - \frac{3}{5} = \frac{2}{5}, \ y = 2 + \frac{4}{5} = \frac{14}{5}$. Check: $3\left(\frac{2}{5}\right) - 4\left(\frac{14}{5}\right) + 10 = -10 + 10 = 0$!
- Step 5 (ii — Image $Q$): Use factor $-2$: $\frac{x' - 1}{3} = \frac{y' - 2}{-4} = -\frac{2}{5} \implies x' = 1 - \frac{6}{5} = -\frac{1}{5}, \ y' = 2 + \frac{8}{5} = \frac{18}{5}$.

---

### Try These (Topic 10.2)

1. **[Conceptual]** The equation of the straight line passing through $(1, 4)$ and parallel to $2x - 3y + 5 = 0$ is:
a) $2x - 3y - 10 = 0$
b) $2x - 3y + 10 = 0$
c) $3x + 2y - 11 = 0$
d) $2x + 3y - 14 = 0$

2. **[Conceptual]** The $x$-intercept and $y$-intercept of the line $3x - 4y = 12$ are, respectively:
a) $(-4, 3)$
b) $(3, -4)$
c) $(4, -3)$
d) $(4, 3)$

3. **[Conceptual]** The equation of the line passing through $(2, 3)$ and perpendicular to $x + 2y - 7 = 0$ is:
a) $2x - y - 1 = 0$
b) $2x + y - 7 = 0$
c) $x - 2y + 4 = 0$
d) $2x - y + 1 = 0$

4. **[Conceptual]** The perpendicular distance of the point $(3, -2)$ from the line $5x + 12y - 4 = 0$ is:
a) $3$
b) $2$
c) $\frac{1}{2}$
d) $1$

5. **[Conceptual]** The distance between the parallel lines $3x + 4y - 5 = 0$ and $3x + 4y + 15 = 0$ is:
a) $2$
b) $4$
c) $5$
d) $20$

6. **[Conceptual]** The acute angle between the lines $y = \sqrt{3}x + 1$ and $y = \frac{1}{\sqrt{3}}x + 2$ is:
a) $30^\circ$
b) $45^\circ$
c) $60^\circ$
d) $15^\circ$

7. **[Conceptual]** If the lines $x + y - 3 = 0$, $2x - y = 0$, and $kx + 3y - 10 = 0$ are concurrent, then the value of $k$ is:
a) $2$
b) $3$
c) $4$
d) $5$

8. **[Conceptual]** When $\sqrt{3}x + y - 6 = 0$ is written in normal form $x\cos\omega + y\sin\omega = p$ ($p > 0$), the ordered pair $(p, \omega)$ is:
a) $(3, 60^\circ)$
b) $(3, 30^\circ)$
c) $(6, 30^\circ)$
d) $(2, 30^\circ)$

9. **[Conceptual]** The foot of the perpendicular drawn from $(2, 3)$ to the line $x + y - 1 = 0$ is:
a) $(0, 1)$
b) $(1, 0)$
c) $(-2, -1)$
d) $(1, 2)$

10. **[Conceptual]** The area (in sq. units) of the triangle formed by the line $4x + 3y = 24$ with the coordinate axes is:
a) $12$
b) $16$
c) $20$
d) $24$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** A rectangle is formed by the lines $x = 0$, $y = 0$, $x = 3$, and $y = 4$. Let the line $L$ be perpendicular to $3x + y + 6 = 0$ and divide the area of the rectangle into two equal parts. Then the distance of the point $\left(\frac{1}{2}, -5\right)$ from the line $L$ is equal to:
a) $\sqrt{10}$
b) $2\sqrt{5}$
c) $2\sqrt{10}$
d) $3\sqrt{10}$

12. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Among the statements:
$(S_1)$: If $A(5, -1)$ and $B(-2, 3)$ are two vertices of a triangle whose orthocentre is $(0, 0)$, then its third vertex is $(-4, -7)$.
$(S_2)$: If positive numbers $2a, b, c$ are three consecutive terms of an A.P., then the lines $ax + by + c = 0$ are concurrent at $(2, -2)$.
Which of the following is true?
a) Both are incorrect
b) Only $(S_2)$ is correct
c) Only $(S_1)$ is correct
d) Both are correct

13. **[JEE Main 2024 Jan — 29 Jan Shift 2]** Let $A$ be the point of intersection of the lines $3x + 2y = 14$ and $5x - y = 6$, and $B$ be the point of intersection of the lines $4x + 3y = 8$ and $6x + y = 5$. The distance of the point $P(5, -2)$ from the line $AB$ is:
a) $13$
b) $8$
c) $5$
d) $6$

14. **[JEE Main 2025 Jan]** Let the lines $3x - 4y - \alpha = 0$, $8x - 11y - 33 = 0$, and $2x - 3y + \lambda = 0$ be concurrent. If the image of the point $(1, 2)$ in the line $2x - 3y + \lambda = 0$ is $\left(\frac{57}{13}, -\frac{40}{13}\right)$, then $|\alpha\lambda|$ is equal to:
a) $84$
b) $113$
c) $91$
d) $101$

15. **[JEE Main 2025 Apr]** Let the area of the triangle formed by a straight line $L : x + by + c = 0$ with the coordinate axes be $48$ square units. If the perpendicular drawn from the origin to the line $L$ makes an angle of $45^\circ$ with the positive $x$-axis, then the value of $b^2 + c^2$ is:
a) $90$
b) $93$
c) $97$
d) $83$

### Answer Key (Topic 10.2)

1. b
2. c
3. a
4. d
5. b
6. a
7. c
8. b
9. a
10. d
11. c
12. d
13. d
14. c
15. c

### Step-by-Step Solutions (Topic 10.2)

1. **b:** A parallel line has the form $2x - 3y + \lambda = 0$. Plug in $(1, 4)$: $2(1) - 3(4) + \lambda = 0 \implies -10 + \lambda = 0 \implies \lambda = 10$. So $2x - 3y + 10 = 0$.
2. **c:** Divide by $12$: $\frac{x}{4} + \frac{y}{-3} = 1$. Hence $x$-intercept $= 4$ and $y$-intercept $= -3$.
3. **a:** Slope of $x + 2y - 7 = 0$ is $-\frac{1}{2}$, so the perpendicular slope is $2$. Line through $(2, 3)$: $y - 3 = 2(x - 2) \implies 2x - y - 1 = 0$.
4. **d:** $d = \frac{|5(3) + 12(-2) - 4|}{\sqrt{5^2 + 12^2}} = \frac{|15 - 24 - 4|}{13} = \frac{|-13|}{13} = 1$.
5. **b:** Both lines already share coefficients $(3, 4)$. Distance $= \frac{|15 - (-5)|}{\sqrt{3^2 + 4^2}} = \frac{20}{5} = 4$.
6. **a:** Slopes are $m_1 = \sqrt{3}$ ($\theta_1 = 60^\circ$) and $m_2 = \frac{1}{\sqrt{3}}$ ($\theta_2 = 30^\circ$). Angle between them is $60^\circ - 30^\circ = 30^\circ$.
7. **c:** Add the first two lines: $(x + y - 3) + (2x - y) = 0 \implies 3x = 3 \implies x = 1$, and then $y = 2$. Substitute $(1, 2)$ into $kx + 3y - 10 = 0$: $k + 6 - 10 = 0 \implies k = 4$.
8. **b:** Rewrite as $\sqrt{3}x + y = 6$. Divide by $\sqrt{(\sqrt{3})^2 + 1^2} = 2$: $\frac{\sqrt{3}}{2}x + \frac{1}{2}y = 3$. Thus $p = 3$ and $\omega = 30^\circ$.
9. **a:** Use the foot formula with $(x_1, y_1) = (2, 3)$ and $a = 1, b = 1, c = -1$:
   $$\frac{x - 2}{1} = \frac{y - 3}{1} = -\frac{2 + 3 - 1}{1^2 + 1^2} = -\frac{4}{2} = -2$$
   So $x = 0$ and $y = 1$, giving $(0, 1)$.
10. **d:** Intercepts: $x = 6$ (put $y = 0$) and $y = 8$ (put $x = 0$). Area $= \frac{1}{2} \times 6 \times 8 = 24$ sq. units.
11. **c:** The rectangle has corners $(0, 0), (3, 0), (3, 4), (0, 4)$, so its centre is $\left(\frac{3}{2}, 2\right)$. Any line bisecting the rectangle's area passes through this centre. Slope of $3x + y + 6 = 0$ is $-3$, so slope of $L$ is $\frac{1}{3}$. Equation of $L$: $y - 2 = \frac{1}{3}\left(x - \frac{3}{2}\right) \implies 3y - 6 = x - \frac{3}{2} \implies 2x - 6y + 9 = 0$. Distance of $\left(\frac{1}{2}, -5\right)$ from $L$:
    $$d = \frac{\left|2\left(\frac{1}{2}\right) - 6(-5) + 9\right|}{\sqrt{2^2 + (-6)^2}} = \frac{|1 + 30 + 9|}{\sqrt{40}} = \frac{40}{2\sqrt{10}} = 2\sqrt{10}$$
12. **d:** Check $(S_1)$: Let $C = (h, k)$ and $O = (0, 0)$ be the orthocentre. Slope $AO = -\frac{1}{5} \implies$ slope $BC = 5$: $\frac{k - 3}{h + 2} = 5 \implies 5h - k + 13 = 0$. Slope $AB = \frac{3 - (-1)}{-2 - 5} = -\frac{4}{7} \implies$ slope $OC = \frac{7}{4} \implies k = \frac{7h}{4}$. Substitute into the first: $5h - \frac{7h}{4} + 13 = 0 \implies \frac{13h}{4} = -13 \implies h = -4$, and $k = -7$. So $(S_1)$ is **correct**.
    Check $(S_2)$: Since $2a, b, c$ are in A.P., $2b = 2a + c \implies 2a - 2b + c = 0$. Comparing with $ax + by + c = 0$ shows every such line passes through $(2, -2)$. So $(S_2)$ is **correct**. Both are correct.
13. **d:** Solve $3x + 2y = 14$ and $5x - y = 6$: multiply second by $2$ to get $10x - 2y = 12$; add to first to get $13x = 26 \implies x = 2, y = 4$, so $A(2, 4)$. Solve $4x + 3y = 8$ and $6x + y = 5$: multiply second by $3$ to get $18x + 3y = 15$; subtract first to get $14x = 7 \implies x = \frac{1}{2}, y = 2$, so $B\left(\frac{1}{2}, 2\right)$. Slope of $AB = \frac{4 - 2}{2 - \frac{1}{2}} = \frac{4}{3}$. Line $AB$: $y - 4 = \frac{4}{3}(x - 2) \implies 4x - 3y + 4 = 0$. Distance from $P(5, -2)$: $\frac{|4(5) - 3(-2) + 4|}{\sqrt{4^2 + (-3)^2}} = \frac{30}{5} = 6$.
14. **c:** The midpoint of $(1, 2)$ and its image $\left(\frac{57}{13}, -\frac{40}{13}\right)$ must lie on the mirror $2x - 3y + \lambda = 0$. Midpoint $M = \left(\frac{1 + \frac{57}{13}}{2}, \frac{2 - \frac{40}{13}}{2}\right) = \left(\frac{35}{13}, -\frac{7}{13}\right)$. Substitute: $2\left(\frac{35}{13}\right) - 3\left(-\frac{7}{13}\right) + \lambda = 0 \implies \frac{91}{13} + \lambda = 0 \implies 7 + \lambda = 0 \implies \lambda = -7$. Now intersect $8x - 11y = 33$ and $2x - 3y = 7$: multiply second by $4$ to get $8x - 12y = 28$; subtract from first to get $y = 5$, and $2x = 22 \implies x = 11$. For concurrence, $(11, 5)$ lies on $3x - 4y - \alpha = 0$: $33 - 20 - \alpha = 0 \implies \alpha = 13$. Therefore $|\alpha\lambda| = |13 \times (-7)| = 91$.
15. **c:** Since the perpendicular from the origin makes angle $\omega = 45^\circ$ with the positive $x$-axis, the normal form of $L$ is $x\cos 45^\circ + y\sin 45^\circ = p \implies x + y - p\sqrt{2} = 0$. Comparing with $x + by + c = 0$ gives $b = 1$ (and $c = -p\sqrt{2}$). The intercepts of $x + y + c = 0$ are $-c$ and $-c$, so the triangle area is $\frac{1}{2}|(-c)(-c)| = \frac{c^2}{2} = 48 \implies c^2 = 96$. Therefore $b^2 + c^2 = 1 + 96 = 97$.

---

## Topic 10.3: Circles — Standard, General & Diameter Forms, Centre/Radius & Line–Circle Intersection (Centre at Origin)

### Full Detailed Explanation

#### Everyday Intuition
Tie a goat to a wooden peg $(h, k)$ using a tight rope of length $r$ metres. Walk the goat all the way around keeping the rope straight — the path it traces is a **circle**! Every single point $(x, y)$ on the circle obeys one simple distance rule: "my distance from the centre $(h, k)$ is always exactly $r$."
- If you hold the two ends of a **diameter** $A$ and $B$ and slide a $90^\circ$ carpenter's square so its two arms always touch $A$ and $B$, the right-angled corner traces the exact circle on diameter $AB$ (Thales' theorem from Class 9/10!).
- And when a straight rod (a line) sweeps toward a circular coin centred at the origin, only three things can happen: it slices through at **2 points** (secant), just kisses at **1 point** (tangent), or misses completely (**0 points**).

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Circle Chord, Diameter Right Angle and Line-Circle Intersection Cases" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u10t3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="253" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Circle Anatomy: Chord, Diameter Form &amp; Line–Circle Intersection (Centre at O)</text>

  <!-- Left panel: Chord + Diameter Form -->
  <rect x="20" y="42" width="300" height="202" rx="8" fill="#64748B" fill-opacity="0.05" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
  <line x1="56" y1="142" x2="288" y2="142" stroke="#64748B" stroke-width="1" marker-end="url(#ag-u10t3)"/>
  <line x1="170" y1="230" x2="170" y2="52" stroke="#64748B" stroke-width="1" marker-end="url(#ag-u10t3)"/>
  <text x="292" y="146" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">x</text>
  <text x="175" y="57" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">y</text>

  <!-- Circle O(170,142), r=70 -->
  <circle cx="170" cy="142" r="70" fill="#2563EB" fill-opacity="0.07" stroke="#2563EB" stroke-width="2"/>
  <circle cx="170" cy="142" r="3" fill="currentColor"/>
  <text x="155" y="156" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="currentColor">O</text>

  <!-- Chord AB: A at 120 deg (135, 81.4), B at 20 deg (235.8, 118.1), M(185.4, 99.7) -->
  <line x1="115" y1="74" x2="262" y2="128" stroke="#0F9D58" stroke-width="1.9"/>
  <circle cx="135" cy="81.4" r="3.6" fill="#0F9D58"/>
  <circle cx="235.8" cy="118.1" r="3.6" fill="#0F9D58"/>
  <circle cx="185.4" cy="99.7" r="3" fill="#DC2626"/>
  <!-- Perpendicular p = OM -->
  <line x1="170" y1="142" x2="185.4" y2="99.7" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="4 3"/>
  <!-- Radius OA -->
  <line x1="170" y1="142" x2="135" y2="81.4" stroke="#B8860B" stroke-width="1.5"/>
  <text x="122" y="75" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">A</text>
  <text x="241" y="116" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">B</text>
  <text x="188" y="95" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">M</text>
  <text x="182" y="127" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">p</text>
  <text x="142" y="117" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">r</text>

  <!-- Diameter PQ: P(100,142), Q(240,142), S at -50 deg (215, 195.6) -->
  <line x1="100" y1="142" x2="240" y2="142" stroke="#2563EB" stroke-width="1.7"/>
  <polyline points="100,142 215,195.6 240,142" fill="none" stroke="#B8860B" stroke-width="1.4" stroke-dasharray="3 2"/>
  <circle cx="100" cy="142" r="3.4" fill="#2563EB"/>
  <circle cx="240" cy="142" r="3.4" fill="#2563EB"/>
  <circle cx="215" cy="195.6" r="3.4" fill="#B8860B"/>
  <text x="86" y="138" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">P</text>
  <text x="245" y="138" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">Q</text>
  <text x="221" y="206" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">S (∠PSQ = 90°)</text>
  <text x="170" y="236" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Chord length AB = 2√(r² − p²)</text>

  <!-- Right panel: 3 Line-Circle Intersection Cases -->
  <rect x="336" y="42" width="284" height="202" rx="8" fill="#64748B" fill-opacity="0.05" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
  <text x="478" y="61" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">y = mx + c  vs  x² + y² = r²</text>

  <circle cx="465" cy="148" r="54" fill="#2563EB" fill-opacity="0.07" stroke="#2563EB" stroke-width="2"/>
  <circle cx="465" cy="148" r="3" fill="currentColor"/>
  <text x="453" y="160" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="currentColor">O</text>

  <!-- Case 1: Secant (green, passes inside circle) -->
  <line x1="365" y1="128" x2="565" y2="128" stroke="#0F9D58" stroke-width="2"/>
  <circle cx="414.8" cy="128" r="3.2" fill="#0F9D58"/>
  <circle cx="515.2" cy="128" r="3.2" fill="#0F9D58"/>
  <text x="530" y="122" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" fill="#0F9D58">p &lt; r (2 pts)</text>

  <!-- Case 2: Tangent (gold, touches top y = 94) -->
  <line x1="365" y1="94" x2="565" y2="94" stroke="#B8860B" stroke-width="2"/>
  <circle cx="465" cy="94" r="3.5" fill="#B8860B"/>
  <text x="520" y="88" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" fill="#B8860B">p = r (1 pt)</text>

  <!-- Case 3: No intersection (red, above y = 74) -->
  <line x1="365" y1="74" x2="565" y2="74" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="518" y="69" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" fill="#DC2626">p &gt; r (0 pts)</text>

  <rect x="352" y="210" width="252" height="26" rx="5" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-opacity="0.4" stroke-width="1"/>
  <text x="478" y="226" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" text-anchor="middle" fill="currentColor">p = |c| / √(1 + m²)  ·  Touch ⟺ c = ±r√(1 + m²)</text>
</svg>

1. **Standard Form of a Circle:**
   - A circle with centre $C(h, k)$ and radius $r$ ($r \ge 0$) is the set of all points $(x, y)$ at distance $r$ from $(h, k)$. Squaring the distance formula removes the square root:
     $$(x - h)^2 + (y - k)^2 = r^2$$
   - **Simplest case (centre at origin $O(0, 0)$):**
     $$x^2 + y^2 = r^2$$

2. **General Form of a Circle, Its Centre & Radius:**
   - Expand $(x - h)^2 + (y - k)^2 = r^2$:
     $$x^2 + y^2 - 2hx - 2ky + (h^2 + k^2 - r^2) = 0$$
   - Rename $-h = g$, $-k = f$, and $h^2 + k^2 - r^2 = c$ to get the **general form**:
     $$x^2 + y^2 + 2gx + 2fy + c = 0$$
   - **Instant centre & radius reading:**
     - **Centre:** $(-g, -f) = \left(-\frac{\text{coeff of } x}{2}, \ -\frac{\text{coeff of } y}{2}\right)$.
     - **Radius:** $r = \sqrt{g^2 + f^2 - c}$.
   - **Three possibilities for $g^2 + f^2 - c$:**
     - $g^2 + f^2 - c > 0$: **real circle** of positive radius.
     - $g^2 + f^2 - c = 0$: **point circle** (just the single point $(-g, -f)$).
     - $g^2 + f^2 - c < 0$: **imaginary circle** (no real points satisfy it).
   - **How to spot a circle in a general degree-2 equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$:**
     1. Coefficient of $x^2 =$ Coefficient of $y^2$ ($a = b \neq 0$).
     2. Coefficient of $xy$ is **zero** ($h = 0$).
     3. Divide the entire equation by $a$ *before* reading $g, f, c$!

3. **Equation of a Circle When Endpoints of a Diameter Are Given:**
   - Let $P(x_1, y_1)$ and $Q(x_2, y_2)$ be the two endpoints of a diameter. For any point $S(x, y)$ on the circle, $\angle PSQ = 90^\circ$ (angle in a semicircle!).
   - Therefore $m_{PS} \cdot m_{QS} = -1 \implies \frac{y - y_1}{x - x_1} \cdot \frac{y - y_2}{x - x_2} = -1$.
   - Cross-multiply to get the crisp **diameter form** (also automatically valid when $PS$ or $QS$ is vertical!):
     $$(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$$
   - Notice it also lets you detect cyclic right triangles instantly: if four points $A, B, C, D$ lie on a circle and $\angle ABC = 90^\circ$, then **$AC$ is immediately a diameter!**

4. **Intercepts Cut Off on the Coordinate Axes:**
   - Put $y = 0$ in $x^2 + y^2 + 2gx + 2fy + c = 0$: $x^2 + 2gx + c = 0$. The difference between its two roots is $|x_1 - x_2| = \sqrt{(x_1 + x_2)^2 - 4x_1 x_2} = \sqrt{4g^2 - 4c} = 2\sqrt{g^2 - c}$.
   - Similarly:
     - **$x$-intercept length:** $2\sqrt{g^2 - c}$ (touches $x$-axis $\iff g^2 = c$).
     - **$y$-intercept length:** $2\sqrt{f^2 - c}$ (touches $y$-axis $\iff f^2 = c$).
   - **Special circles touching coordinate axes:**
     - Touches $x$-axis at $(h, 0)$ with radius $r$: centre $(h, \pm r)$, eq $(x - h)^2 + (y \mp r)^2 = r^2$.
     - Touches **both** axes with radius $r$: centre $(\pm r, \pm r)$ (sign matches the quadrant!).

5. **Points of Intersection of a Line and a Circle with Centre at the Origin:**
   - Take circle $x^2 + y^2 = r^2$ and line $y = mx + c$.
   - **Algebraic method (gives exact coordinates!):** Substitute $y = mx + c$ into $x^2 + y^2 = r^2$:
     $$(1 + m^2)x^2 + 2mcx + (c^2 - r^2) = 0$$
     Solve this Class 10 quadratic for $x$ (then plug each $x$ into $y = mx + c$ to get the exact intersection point(s)!).
     Its discriminant is $D = 4m^2c^2 - 4(1 + m^2)(c^2 - r^2) = 4\left[r^2(1 + m^2) - c^2\right]$.
   - **Geometric method (ultra-fast!):** Compare perpendicular distance $p = \frac{|c|}{\sqrt{1 + m^2}}$ from centre $(0, 0)$ to the line against radius $r$:
     - $p < r \iff c^2 < r^2(1 + m^2) \iff D > 0$: **2 distinct intersection points** (secant). Chord length $= 2\sqrt{r^2 - p^2}$.
     - $p = r \iff c = \pm r\sqrt{1 + m^2} \iff D = 0$: **1 intersection point** (line **touches** the circle — tangent!).
     - $p > r \iff c^2 > r^2(1 + m^2) \iff D < 0$: **0 real intersection points** (line misses the circle).
   - **Point of contact shortcut** (when $p = r$): drop the perpendicular from $(0, 0)$ to $mx - y + c = 0$ (using Topic 10.2's foot formula!).
   - *(The same distance check $p = |ax_0 + by_0 + c|/\sqrt{a^2 + b^2}$ vs $r$ works for ANY circle centred at $(x_0, y_0)$!)*

6. **Two Circles — Relative Positions (Frequently Asked in JEE Main!):**
   - Let two circles have centres $C_1, C_2$, radii $r_1, r_2$, and centre distance $d = C_1 C_2$:
     - **Separate (0 common points):** $d > r_1 + r_2$.
     - **Touch externally (1 common point):** $d = r_1 + r_2$.
     - **Intersect at 2 distinct points:** $|r_1 - r_2| < d < r_1 + r_2$.
     - **Touch internally (1 common point):** $d = |r_1 - r_2|$.
     - **One strictly inside the other (0 common points):** $d < |r_1 - r_2|$.

7. **Shortest & Farthest Distance from a Point to a Circle:**
   - Given a point $P$ outside a circle of centre $C$ and radius $r$, let $d = CP$:
     - **Shortest distance:** $d - r$ (general formula for any $P$: $|d - r|$).
     - **Farthest distance:** $d + r$.

#### Formulas, Symbols & Conditions
- Standard form (centre $(h, k)$, radius $r$):
$$(x - h)^2 + (y - k)^2 = r^2$$
- General form (always make coefficients of $x^2, y^2$ equal to $1$ first!):
$$x^2 + y^2 + 2gx + 2fy + c = 0, \qquad \text{Centre} = (-g, -f), \qquad r = \sqrt{g^2 + f^2 - c}$$
- Diameter form (endpoints $(x_1, y_1)$ and $(x_2, y_2)$):
$$(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$$
- Chord length at perpendicular distance $p$ from centre ($p < r$):
$$L = 2\sqrt{r^2 - p^2}$$
- Line $y = mx + c$ touches circle $x^2 + y^2 = r^2$:
$$c = \pm r\sqrt{1 + m^2}$$
- Two circles intersect at **two distinct points**:
$$|r_1 - r_2| < C_1 C_2 < r_1 + r_2$$
- Axes intercepts of $x^2 + y^2 + 2gx + 2fy + c = 0$:
$$x\text{-int} = 2\sqrt{g^2 - c}, \qquad y\text{-int} = 2\sqrt{f^2 - c}$$

#### Common Mistakes & Traps
- **Trap 1 (Forgetting to divide by leading coefficient $a$):** For $2x^2 + 2y^2 - 8x + 12y - 10 = 0$, reading centre as $(4, -6)$ is WRONG! First divide by $2$ to get $x^2 + y^2 - 4x + 6y - 5 = 0$, then read centre $(2, -3)$.
- **Trap 2 (Sign mistake in centre $(-g, -f)$):** If the equation has $-6x + 4y$, then $2g = -6 \implies g = -3 \implies -g = +3$, and $2f = +4 \implies f = +2 \implies -f = -2$. Centre is $(3, -2)$ — always flip the signs of half the $x$- and $y$-coefficients!
- **Trap 3 (Missing the lower bound $|r_1 - r_2| < d$):** In "two circles intersect at 2 distinct points", checking only $d < r_1 + r_2$ misses the case where the smaller circle sits completely inside the larger one!
- **Trap 4 (Not squaring $r$):** Writing $(x - 2)^2 + (y + 3)^2 = 5$ for radius $5$ instead of $25$!
- **Trap 5 (Forgetting chord = $2 \times$ half-chord):** Pythagoras gives half the chord $\sqrt{r^2 - p^2}$. Always multiply by $2$!

#### JEE Main Speed Shortcuts
- **Farthest chord through an interior point $P$:** The chord through $P$ farthest from the centre $C$ is perpendicular to $CP$ (and it is also the **shortest** possible chord through $P$!).
- **Quadrilateral with perpendicular diagonals in a circle:** If $CD$ is a diameter and $AB \perp CD$, then $\text{Area}(ADBC) = \frac{1}{2} \times AB \times CD$ — saves full coordinate solving!
- **Distance-sum shortcut for inscribed square/rectangle:** If vertices $P_i(x_i, y_i)$ ($i = 1, \dots, 4$) form a rectangle/square inscribed in a circle of centre $(h, k)$ and radius $r$, then $\sum x_i = 4h$, $\sum y_i = 4k$, and $\sum (x_i^2 + y_i^2) = 4(h^2 + k^2 + r^2)$ — no need to find a single vertex!
- **Check if point is inside/on/outside circle:** Plug $(x_1, y_1)$ into $S(x, y) = x^2 + y^2 + 2gx + 2fy + c$. Result $< 0 \to$ inside; $= 0 \to$ on; $> 0 \to$ outside.

---

### Solved Examples (Topic 10.3)

#### Example 1 (Basic Foundation)
**Question:** Find the centre and radius of the circle $2x^2 + 2y^2 - 8x + 12y - 10 = 0$.
**Solution:**
- Step 1: Divide the entire equation by $2$ so coefficients of $x^2$ and $y^2$ become $1$:
  $$x^2 + y^2 - 4x + 6y - 5 = 0$$
- Step 2: Compare with $x^2 + y^2 + 2gx + 2fy + c = 0$: $g = -2$, $f = 3$, $c = -5$.
- Step 3: Centre $= (-g, -f) = (2, -3)$.
- Step 4: Radius $= \sqrt{g^2 + f^2 - c} = \sqrt{(-2)^2 + 3^2 - (-5)} = \sqrt{4 + 9 + 5} = \sqrt{18} = 3\sqrt{2}$.

#### Example 2 (Basic Foundation)
**Question:** Find the equation of the circle drawn on the line segment joining $A(-2, 3)$ and $B(4, 7)$ as diameter. Verify its centre and radius.
**Solution:**
- Step 1: Apply the diameter form $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$:
  $$(x + 2)(x - 4) + (y - 3)(y - 7) = 0$$
- Step 2: Expand: $(x^2 - 2x - 8) + (y^2 - 10y + 21) = 0 \implies x^2 + y^2 - 2x - 10y + 13 = 0$.
- Step 3 (Verify): Centre from general form is $(1, 5)$, which matches midpoint $\left(\frac{-2 + 4}{2}, \frac{3 + 7}{2}\right) = (1, 5)$. Radius $= \sqrt{1 + 25 - 13} = \sqrt{13}$, which equals $\frac{AB}{2} = \frac{\sqrt{6^2 + 4^2}}{2} = \frac{\sqrt{52}}{2} = \sqrt{13}$.

#### Example 3 (Application)
**Question:** Find the points of intersection of the line $x - y + 1 = 0$ and the circle $x^2 + y^2 = 25$, and find the length of the chord intercepted.
**Solution:**
- Step 1: Rewrite the line as $y = x + 1$.
- Step 2: Substitute into the circle: $x^2 + (x + 1)^2 = 25 \implies x^2 + x^2 + 2x + 1 = 25 \implies 2x^2 + 2x - 24 = 0$.
- Step 3: Divide by $2$ and factor: $x^2 + x - 12 = 0 \implies (x + 4)(x - 3) = 0 \implies x = -4$ or $x = 3$.
- Step 4: Find matching $y$-values from $y = x + 1$: points are $A(-4, -3)$ and $B(3, 4)$.
- Step 5: Chord length $= \sqrt{(3 - (-4))^2 + (4 - (-3))^2} = \sqrt{49 + 49} = 7\sqrt{2}$. *(Cross-check: $p = \frac{|1|}{\sqrt{2}}$, so $2\sqrt{25 - \frac{1}{2}} = 7\sqrt{2}$!)*

#### Example 4 (Application)
**Question:** Find the values of $c$ for which the line $y = 2x + c$ intersects the circle $x^2 + y^2 = 20$ at (i) two distinct points, (ii) exactly one point, and (iii) no real points.
**Solution:**
- Step 1: Rewrite the line as $2x - y + c = 0$. Centre is $(0, 0)$ and radius is $r = \sqrt{20} = 2\sqrt{5}$.
- Step 2: Perpendicular distance from $(0, 0)$ to the line: $p = \frac{|c|}{\sqrt{2^2 + (-1)^2}} = \frac{|c|}{\sqrt{5}}$.
- Step 3: Solve $p = r$: $\frac{|c|}{\sqrt{5}} = 2\sqrt{5} \implies |c| = 10 \implies c = \pm 10$.
- Step 4: Conclude: (i) Two distinct points: $p < r \implies -10 < c < 10$; (ii) Exactly one point (tangent): $c = 10$ or $c = -10$; (iii) No real points: $c < -10$ or $c > 10$.

#### Example 5 (JEE Main Entrance Level)
**Question:** (i) Find the equation of the circle passing through $(0, 0)$, $(6, 0)$, and $(0, 8)$. (ii) Find the lengths of the intercepts cut off on the $x$-axis and $y$-axis by the circle $x^2 + y^2 - 10x - 6y + 9 = 0$.
**Solution:**
- Step 1 (i): Notice the segments from $(0, 0)$ to $(6, 0)$ and $(0, 8)$ lie along the perpendicular axes! So the angle at $(0, 0)$ is $90^\circ$, meaning $(6, 0)$ and $(0, 8)$ are endpoints of a diameter.
- Step 2 (i): Apply diameter form: $(x - 6)(x - 0) + (y - 0)(y - 8) = 0 \implies x^2 + y^2 - 6x - 8y = 0$. (Centre $(3, 4)$, radius $5$.)
- Step 3 (ii): Read $g = -5$, $f = -3$, $c = 9$.
- Step 4 (ii): $x$-intercept $= 2\sqrt{g^2 - c} = 2\sqrt{25 - 9} = 2\sqrt{16} = 8$.
- Step 5 (ii): $y$-intercept $= 2\sqrt{f^2 - c} = 2\sqrt{9 - 9} = 0$ (meaning the circle touches the $y$-axis at a single point $(0, 3)$!).

---

### Try These (Topic 10.3)

1. **[Conceptual]** The centre and radius of the circle $x^2 + y^2 + 6x - 8y = 0$ are:
a) $(3, -4)$ and $5$
b) $(-3, 4)$ and $25$
c) $(-3, 4)$ and $5$
d) $(3, -4)$ and $25$

2. **[Conceptual]** The equation of the circle with centre $(2, -5)$ passing through the point $(5, -1)$ is:
a) $x^2 + y^2 - 4x + 10y + 4 = 0$
b) $x^2 + y^2 - 4x + 10y - 25 = 0$
c) $x^2 + y^2 + 4x - 10y + 4 = 0$
d) $x^2 + y^2 - 4x - 10y + 4 = 0$

3. **[Conceptual]** The equation of the circle having $(1, -2)$ and $(5, 4)$ as endpoints of a diameter is:
a) $x^2 + y^2 - 6x - 2y + 3 = 0$
b) $x^2 + y^2 - 6x - 2y - 3 = 0$
c) $x^2 + y^2 + 6x + 2y - 3 = 0$
d) $x^2 + y^2 - 6x + 2y - 3 = 0$

4. **[Conceptual]** The general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represents a real circle of positive radius if:
a) $a = b \neq 0$, $h = 0$, $g^2 + f^2 - c > 0$
b) $a = -b$, $h = 0$, $g^2 + f^2 - ac > 0$
c) $a = b = 0$, $h \neq 0$
d) $a = b \neq 0$, $h = 0$, $g^2 + f^2 - ac > 0$

5. **[Conceptual]** The line $x + y = 2$ intersects the circle $x^2 + y^2 = 2$ at:
a) Exactly one point $(1, 1)$
b) Two points $(1, 1)$ and $(2, 0)$
c) Two points $(0, 2)$ and $(2, 0)$
d) No real points

6. **[Conceptual]** The values of $c$ for which the line $y = x + c$ touches the circle $x^2 + y^2 = 8$ are:
a) $\pm 2\sqrt{2}$
b) $\pm 4$
c) $\pm 8$
d) $\pm 2$

7. **[Conceptual]** The length of the chord cut off by the line $3x + 4y = 10$ from the circle $x^2 + y^2 = 13$ is:
a) $3$
b) $4$
c) $6$
d) $2\sqrt{13}$

8. **[Conceptual]** The length of the intercept cut off by the circle $x^2 + y^2 - 8x + 6y + 7 = 0$ on the $x$-axis is:
a) $3$
b) $4$
c) $8$
d) $6$

9. **[Conceptual]** The number of common points of the circles $x^2 + y^2 = 4$ and $(x - 5)^2 + y^2 = 9$ is:
a) $0$
b) $1$
c) $2$
d) Infinitely many

10. **[Conceptual]** The equation $x^2 + y^2 - 4x - 6y + k = 0$ represents a point circle (radius $0$) when $k$ equals:
a) $10$
b) $5$
c) $13$
d) $-13$

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Let the set of all values of $r$, for which the circles $(x + 1)^2 + (y + 4)^2 = r^2$ and $x^2 + y^2 - 4x - 2y - 4 = 0$ intersect at two distinct points, be the interval $(\alpha, \beta)$. Then $\alpha\beta$ is equal to:
a) $21$
b) $24$
c) $20$
d) $25$

12. **[JEE Main 2025 Jan]** Let the line $x + y = 1$ meet the circle $x^2 + y^2 = 4$ at the points $A$ and $B$. If the line perpendicular to $AB$ and passing through the midpoint of the chord $AB$ intersects the circle at $C$ and $D$, then the area of the quadrilateral $ADBC$ is equal to:
a) $\sqrt{14}$
b) $3\sqrt{7}$
c) $2\sqrt{14}$
d) $5\sqrt{7}$

13. **[JEE Main 2025 Jan]** Let the equation of the circle, which touches the $x$-axis at the point $(a, 0)$, $a > 0$, and cuts off an intercept of length $b$ on the $y$-axis, be $x^2 + y^2 - \alpha x + \beta y + \gamma = 0$. If the circle lies below the $x$-axis, then the ordered pair $(2a, b^2)$ is equal to:
a) $(\gamma, \beta^2 - 4\alpha)$
b) $(\alpha, \beta^2 + 4\gamma)$
c) $(\gamma, \beta^2 + 4\alpha)$
d) $(\alpha, \beta^2 - 4\gamma)$

14. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Let $C$ be a circle with radius $\sqrt{10}$ units and centre at the origin. Let the line $x + y = 2$ intersect the circle $C$ at the points $P$ and $Q$. Let $MN$ be a chord of $C$ of length $2$ units and slope $-1$. Then, a distance (in units) between the chord $PQ$ and the chord $MN$ is:
a) $3 - \sqrt{2}$
b) $\sqrt{2} + 1$
c) $\sqrt{2} - 1$
d) $2 - \sqrt{3}$

15. **[JEE Main 2024 Apr — 05 Apr Shift 1]** Let a circle $C$ of radius $1$ and closer to the origin be such that the lines passing through the point $(3, 2)$ and parallel to the coordinate axes touch it. Then the shortest distance of the circle $C$ from the point $(5, 5)$ is:
a) $2\sqrt{2}$
b) $4\sqrt{2}$
c) $4$
d) $5$

### Answer Key (Topic 10.3)

1. c
2. a
3. b
4. d
5. a
6. b
7. c
8. d
9. b
10. c
11. d
12. c
13. d
14. a
15. c

### Step-by-Step Solutions (Topic 10.3)

1. **c:** Compare with $x^2 + y^2 + 2gx + 2fy + c = 0$: $g = 3$, $f = -4$, $c = 0$. Centre $= (-3, 4)$, radius $= \sqrt{3^2 + (-4)^2 - 0} = 5$.
2. **a:** $r^2 = (5 - 2)^2 + (-1 - (-5))^2 = 9 + 16 = 25$. Equation: $(x - 2)^2 + (y + 5)^2 = 25 \implies x^2 - 4x + 4 + y^2 + 10y + 25 = 25 \implies x^2 + y^2 - 4x + 10y + 4 = 0$.
3. **b:** Diameter form: $(x - 1)(x - 5) + (y + 2)(y - 4) = 0 \implies (x^2 - 6x + 5) + (y^2 - 2y - 8) = 0 \implies x^2 + y^2 - 6x - 2y - 3 = 0$.
4. **d:** Divide by $a$ (since $a = b \neq 0$ and $h = 0$): $x^2 + y^2 + \frac{2g}{a}x + \frac{2f}{a}y + \frac{c}{a} = 0$. Radius squared $= \frac{g^2}{a^2} + \frac{f^2}{a^2} - \frac{c}{a} = \frac{g^2 + f^2 - ac}{a^2} > 0 \iff g^2 + f^2 - ac > 0$.
5. **a:** Substitute $y = 2 - x$ into $x^2 + y^2 = 2$: $x^2 + (2 - x)^2 = 2 \implies 2x^2 - 4x + 2 = 0 \implies (x - 1)^2 = 0 \implies x = 1$, $y = 1$. Unique point $(1, 1)$.
6. **b:** For $y = mx + c$ to touch $x^2 + y^2 = r^2$, $c = \pm r\sqrt{1 + m^2}$. Here $m = 1$ and $r = \sqrt{8}$: $c = \pm \sqrt{8}\sqrt{2} = \pm \sqrt{16} = \pm 4$.
7. **c:** Perpendicular distance from $(0, 0)$ to $3x + 4y - 10 = 0$ is $p = \frac{|-10|}{\sqrt{9 + 16}} = \frac{10}{5} = 2$. Chord length $= 2\sqrt{r^2 - p^2} = 2\sqrt{13 - 4} = 2(3) = 6$.
8. **d:** Here $g = -4$, $c = 7$. $x$-intercept $= 2\sqrt{g^2 - c} = 2\sqrt{16 - 7} = 2(3) = 6$.
9. **b:** Centres are $C_1(0, 0)$ ($r_1 = 2$) and $C_2(5, 0)$ ($r_2 = 3$). Distance $d = 5 = r_1 + r_2$. The circles touch externally, so they share exactly $1$ common point.
10. **c:** For a point circle, $r^2 = g^2 + f^2 - c = 0$. With $g = -2$, $f = -3$, $c = k$: $(-2)^2 + (-3)^2 - k = 0 \implies 13 - k = 0 \implies k = 13$.
11. **d:** First circle: centre $C_1(-1, -4)$, radius $r$. Second circle: $x^2 + y^2 - 4x - 2y - 4 = 0$, centre $C_2(2, 1)$, radius $r_2 = \sqrt{4 + 1 - (-4)} = 3$. Distance $d = \sqrt{(2 + 1)^2 + (1 + 4)^2} = \sqrt{9 + 25} = \sqrt{34}$. For two distinct intersection points: $|r - 3| < \sqrt{34} < r + 3$. From $\sqrt{34} < r + 3$, $r > \sqrt{34} - 3$. From $r - 3 < \sqrt{34}$, $r < \sqrt{34} + 3$ (and clearly $\sqrt{34} - 3 > 0$, so $3 - r < \sqrt{34}$ holds automatically for all $r > \sqrt{34} - 3$). Thus $\alpha = \sqrt{34} - 3$, $\beta = \sqrt{34} + 3$, and $\alpha\beta = 34 - 9 = 25$.
12. **c:** Circle $x^2 + y^2 = 4$ has centre $O(0, 0)$ and radius $r = 2$. Distance of chord $AB$ ($x + y - 1 = 0$) from $O$ is $p = \frac{1}{\sqrt{2}}$. Chord length $AB = 2\sqrt{4 - \frac{1}{2}} = 2\sqrt{\frac{7}{2}} = \sqrt{14}$. The perpendicular bisector of any chord passes through the centre $O$, so $CD$ is a **diameter** of length $CD = 2r = 4$ with $CD \perp AB$. Since diagonals $AB$ and $CD$ of quadrilateral $ADBC$ are perpendicular, its area is $\frac{1}{2} \times AB \times CD = \frac{1}{2} \times \sqrt{14} \times 4 = 2\sqrt{14}$.
13. **d:** Since the circle touches the $x$-axis at $(a, 0)$ and lies below it, its centre is $(a, -r)$ with radius $r > 0$. Equation: $(x - a)^2 + (y + r)^2 = r^2 \implies x^2 + y^2 - 2ax + 2ry + a^2 = 0$. Comparing with $x^2 + y^2 - \alpha x + \beta y + \gamma = 0$ gives $\alpha = 2a$, $\beta = 2r$, and $\gamma = a^2$. Reading off the $y$-intercept length: $b = 2\sqrt{f^2 - c} = 2\sqrt{\left(\frac{\beta}{2}\right)^2 - \gamma} = \sqrt{\beta^2 - 4\gamma} \implies b^2 = \beta^2 - 4\gamma$. Hence $(2a, b^2) = (\alpha, \beta^2 - 4\gamma)$.
14. **a:** Circle $x^2 + y^2 = 10$ has centre $O(0, 0)$ and radius $r = \sqrt{10}$. Chord $PQ$ ($x + y - 2 = 0$) has slope $-1$ and distance $p_1 = \frac{|-2|}{\sqrt{2}} = \sqrt{2}$ from $O$. Chord $MN$ also has slope $-1$, so $MN \parallel PQ$. Since $MN = 2$, half-chord $= 1$, so its distance from $O$ is $p_2 = \sqrt{r^2 - 1^2} = \sqrt{10 - 1} = 3$. Distance between the parallel chords is $|p_2 - p_1| = 3 - \sqrt{2}$ (if on the same side of $O$) or $3 + \sqrt{2}$ (if on opposite sides). Matching options gives $3 - \sqrt{2}$.
15. **c:** The lines through $(3, 2)$ parallel to the coordinate axes are $x = 3$ and $y = 2$. A circle of radius $1$ touching both lines can have centre $(3 \pm 1, 2 \pm 1)$; the one **closer to the origin** has centre $C(3 - 1, 2 - 1) = (2, 1)$. Distance from $C(2, 1)$ to $P(5, 5)$ is $\sqrt{(5 - 2)^2 + (5 - 1)^2} = \sqrt{9 + 16} = 5$. Shortest distance from the circle to $P$ is $CP - r = 5 - 1 = 4$.

---

## Topic 10.4: Parabola — Conic Sections Definition, Eccentricity & Standard Forms ($y^2 = 4ax$, $x^2 = 4ay$, etc.), Focus, Directrix & Latus Rectum

### Full Detailed Explanation

#### Everyday Intuition
Imagine shining a flashlight or aiming a satellite dish at the sky. Every parallel ray bouncing off a **parabolic** dish meets at one single magic point called the **focus** $S$! Conversely, if you put a car headlight bulb right at the focus $S$, every ray reflects straight forward as a tight beam.
How do you draw a parabola using just a straight ruler and a fixed nail?
- Fix one nail (**focus** $S$) and lay down one straight ruler (**directrix** $L$) on a table.
- A moving point $P$ traces a **parabola** whenever its distance from the nail $S$ is **always exactly equal** to its perpendicular distance from the ruler $L$: $PS = PM$.

And zooming out to the big picture: **parabolas, ellipses, hyperbolas, and circles** are all called **conic sections** because every single one of them is simply a flat slice through a double ice-cream cone — and all of them obey the exact same master rule $PS = e \cdot PM$, where the single number $e$ (**eccentricity**) tells you which shape you get!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Standard Parabola y squared equals 4ax with Focus, Directrix, Latus Rectum and Four Standard Orientations" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u10t4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="253" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Conic Sections (PS = e·PM) &amp; Standard Parabola y² = 4ax (e = 1)</text>

  <!-- Left panel: Exact parabola y^2 = 4ax with a=38, V(135,142) -->
  <rect x="20" y="42" width="335" height="203" rx="8" fill="#64748B" fill-opacity="0.05" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
  <!-- Axes -->
  <line x1="42" y1="142" x2="340" y2="142" stroke="#64748B" stroke-width="1" marker-end="url(#ag-u10t4)"/>
  <line x1="135" y1="234" x2="135" y2="52" stroke="#64748B" stroke-width="1" marker-end="url(#ag-u10t4)"/>
  <text x="344" y="146" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">x</text>
  <text x="140" y="57" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">y</text>

  <!-- Directrix x = 97 -->
  <line x1="97" y1="52" x2="97" y2="232" stroke="#DC2626" stroke-width="1.7" stroke-dasharray="5 3"/>
  <text x="92" y="64" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" text-anchor="end" fill="#DC2626">Directrix</text>
  <text x="92" y="76" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="end" fill="#DC2626">x = −a</text>

  <!-- Exact parabola Bezier: u1=55.7, v1=92 -> (190.7, 50) Q (79.3, 142) (190.7, 234) -->
  <!-- Wait: extend further right to v1=88, u1=50.9 -> x1=185.9, y=54..230, xc=135-50.9=84.1 -->
  <!-- Better scale: keep a=32, V(145,142), x_dir=113, x_focus=177, LR=(177,78..206), v1=84 -> u1=84^2/128=55.1 -> x1=200.1; v1=90->u1=63.3->x1=208.3 -->
  <!-- Wait! Let's use a=38 above: already verified P(156.4, 85), M(97, 85), S(173, 142), L(173, 66), L'(173, 218), PM=59.4, PS=59.37! -->
  <path d="M 190.7 50 Q 79.3 142 190.7 234" fill="none" stroke="#2563EB" stroke-width="2.2"/>

  <!-- Latus rectum LL' at x = 173 from y=66 to y=218 -->
  <line x1="173" y1="66" x2="173" y2="218" stroke="#0F9D58" stroke-width="1.8" stroke-dasharray="4 2"/>
  <circle cx="173" cy="66" r="3.4" fill="#0F9D58"/>
  <circle cx="173" cy="218" r="3.4" fill="#0F9D58"/>
  <text x="196" y="69" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">L(a, 2a)</text>
  <text x="196" y="220" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">L′(a, −2a)</text>
  <text x="208" y="160" font-family="system-ui,sans-serif" font-size="9" font-weight="600" fill="#0F9D58">LR = 4a</text>

  <!-- Point P(156.4, 85), M(97, 85), S(173, 142) -->
  <line x1="97" y1="85" x2="156.4" y2="85" stroke="#B8860B" stroke-width="1.6"/>
  <line x1="156.4" y1="85" x2="173" y2="142" stroke="#B8860B" stroke-width="1.6"/>
  <polyline points="97,92 104,92 104,85" fill="none" stroke="#DC2626" stroke-width="1"/>
  <circle cx="156.4" cy="85" r="3.8" fill="#B8860B"/>
  <circle cx="97" cy="85" r="3.2" fill="#DC2626"/>
  <circle cx="173" cy="142" r="4" fill="#DC2626"/>
  <circle cx="135" cy="142" r="3.5" fill="currentColor"/>

  <text x="150" y="77" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">P(x, y)</text>
  <text x="84" y="88" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">M</text>
  <text x="180" y="138" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" fill="#DC2626">S(a, 0)</text>
  <text x="115" y="155" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" fill="currentColor">V(0,0)</text>
  <text x="236" y="114" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" fill="#B8860B">PS = PM = x + a</text>
  <text x="236" y="129" font-family="system-ui,sans-serif" font-size="9.2" fill="#64748B">(Eccentricity e = 1)</text>
  <text x="236" y="192" font-family="system-ui,sans-serif" font-size="9.2" fill="#2563EB">P(at², 2at)</text>

  <!-- Right panel: 4 standard orientations + conic table -->
  <rect x="370" y="42" width="250" height="203" rx="8" fill="#64748B" fill-opacity="0.05" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
  <text x="495" y="61" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="currentColor">Four Standard Parabolas (a &gt; 0)</text>

  <!-- Mini 1: y^2 = 4ax (right) -->
  <path d="M 426 77 Q 390 95 426 113" fill="none" stroke="#2563EB" stroke-width="1.8"/>
  <circle cx="417" cy="95" r="2.2" fill="#DC2626"/>
  <text x="417" y="127" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor">y² = 4ax</text>
  <text x="417" y="138" font-family="system-ui,sans-serif" font-size="8.2" text-anchor="middle" fill="#64748B">S(a, 0) · x = −a</text>

  <!-- Mini 2: y^2 = -4ax (left) -->
  <path d="M 544 77 Q 580 95 544 113" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <circle cx="553" cy="95" r="2.2" fill="#DC2626"/>
  <text x="553" y="127" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor">y² = −4ax</text>
  <text x="553" y="138" font-family="system-ui,sans-serif" font-size="8.2" text-anchor="middle" fill="#64748B">S(−a, 0) · x = a</text>

  <!-- Mini 3: x^2 = 4ay (up) -->
  <path d="M 399 156 Q 417 192 435 156" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <circle cx="417" cy="165" r="2.2" fill="#DC2626"/>
  <text x="417" y="189" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor">x² = 4ay</text>
  <text x="417" y="200" font-family="system-ui,sans-serif" font-size="8.2" text-anchor="middle" fill="#64748B">S(0, a) · y = −a</text>

  <!-- Mini 4: x^2 = -4ay (down) -->
  <path d="M 535 178 Q 553 142 571 178" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <circle cx="553" cy="169" r="2.2" fill="#DC2626"/>
  <text x="553" y="189" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor">x² = −4ay</text>
  <text x="553" y="200" font-family="system-ui,sans-serif" font-size="8.2" text-anchor="middle" fill="#64748B">S(0, −a) · y = a</text>

  <!-- Eccentricity bar -->
  <rect x="382" y="211" width="226" height="25" rx="5" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1"/>
  <text x="495" y="227" font-family="system-ui,sans-serif" font-size="8.8" font-weight="700" text-anchor="middle" fill="currentColor">e = 0 Circle · 0&lt;e&lt;1 Ellipse · e=1 Parabola · e&gt;1 Hyperbola</text>
</svg>

1. **What Are Conic Sections? (Plane Slicing a Double Cone):**
   - Take a double right-circular cone (two cones meeting tip-to-tip) and slice it with a flat plane that does NOT pass through the apex:
     - Plane **perpendicular** to the cone's axis $\to$ **Circle** ($e = 0$).
     - Plane **tilted** less steeply than the slant edge $\to$ **Ellipse** ($0 < e < 1$).
     - Plane **parallel** to the slant edge (generator) $\to$ **Parabola** ($e = 1$).
     - Plane **steeper** than the slant edge (cuts both cones) $\to$ **Hyperbola** ($e > 1$).
   - **Universal Focus–Directrix Definition:** Every conic (except a circle as a limiting case) is the locus of a point $P$ moving so that:
     $$\frac{PS}{PM} = e \qquad (e > 0, \text{ constant eccentricity})$$
     where $S$ is a fixed point (**focus**) and $PM$ is the perpendicular distance from $P$ to a fixed line (**directrix**, not passing through $S$).

2. **Deriving the Standard Equation $y^2 = 4ax$ (Zero Memorization!):**
   - Set $e = 1$, choose the focus at $S(a, 0)$ ($a > 0$), and choose the directrix as the vertical line $x = -a$.
   - Midpoint between $S(a, 0)$ and directrix $(-a, 0)$ is the origin $V(0, 0)$ — called the **vertex**.
   - Take any point $P(x, y)$ on the parabola. Set $PS = PM \implies PS^2 = PM^2$:
     $$(x - a)^2 + y^2 = (x + a)^2$$
   - Expand both sides: $x^2 - 2ax + a^2 + y^2 = x^2 + 2ax + a^2$.
   - Cancel $x^2 + a^2$ from both sides:
     $$y^2 = 4ax$$
   - Look at the geometry it gives you for free:
     - **Vertex:** $(0, 0)$ — turning point closest to the directrix.
     - **Focus:** $S(a, 0)$.
     - **Directrix:** $x + a = 0$ (i.e., $x = -a$).
     - **Axis of symmetry:** $y = 0$ ($x$-axis) — divides the curve into mirror halves.
     - **Latus Rectum (LR):** The chord passing through the focus $S(a, 0)$ perpendicular to the axis. Plug $x = a$ into $y^2 = 4ax \implies y^2 = 4a^2 \implies y = \pm 2a$.
       - Endpoints: $L(a, 2a)$ and $L'(a, -2a)$.
       - **Length of latus rectum:** $4a$ (always positive!).
     - **Focal distance** of any point $P(x_1, y_1)$ on $y^2 = 4ax$: $PS = PM = x_1 + a$ (no square root needed!).
     - **Parametric coordinates:** For any real $t$, $P(at^2, 2at)$ automatically satisfies $(2at)^2 = 4a(at^2)$!

3. **All Four Standard Parabolas (with $a > 0$):**
   - **Right-opening:** $y^2 = 4ax$ — Vertex $(0, 0)$, Focus $(a, 0)$, Directrix $x = -a$, Axis $y = 0$, LR $= 4a$, Focal distance $= x + a$, Parametric $(at^2, 2at)$.
   - **Left-opening:** $y^2 = -4ax$ — Vertex $(0, 0)$, Focus $(-a, 0)$, Directrix $x = a$, Axis $y = 0$, LR $= 4a$, Focal distance $= a - x$, Parametric $(-at^2, 2at)$.
   - **Upward-opening:** $x^2 = 4ay$ — Vertex $(0, 0)$, Focus $(0, a)$, Directrix $y = -a$, Axis $x = 0$, LR $= 4a$, Focal distance $= y + a$, Parametric $(2at, at^2)$.
   - **Downward-opening:** $x^2 = -4ay$ — Vertex $(0, 0)$, Focus $(0, -a)$, Directrix $y = a$, Axis $x = 0$, LR $= 4a$, Focal distance $= a - y$, Parametric $(2at, -at^2)$.

4. **Shifted Parabolas (Vertex at $(h, k)$):**
   - Simply replace $x \to (x - h)$ and $y \to (y - k)$!
   - Example: $(y - k)^2 = 4a(x - h)$ has Vertex $(h, k)$, Focus $(h + a, k)$, Directrix $x = h - a$, Axis $y = k$, and Latus Rectum $4a$.
   - Whenever you see $y^2 + \dots x + \dots y + \dots = 0$, **complete the square in $y$** to immediately reveal $(h, k)$ and $a$!

5. **Focal Chords & Vertex Right-Angle Chords (Pure Algebra from Parametric Points!):**
   - Let $P(at_1^2, 2at_1)$ and $Q(at_2^2, 2at_2)$ lie on $y^2 = 4ax$ ($t_1 \neq t_2$).
   - **Slope of chord $PQ$:**
     $$m_{PQ} = \frac{2a(t_2 - t_1)}{a(t_2^2 - t_1^2)} = \frac{2}{t_1 + t_2}$$
   - **When is $PQ$ a focal chord** (passes through focus $S(a, 0)$)? Set $m_{PS} = m_{QS}$:
     $$\frac{2at_1}{a(t_1^2 - 1)} = \frac{2at_2}{a(t_2^2 - 1)} \implies t_1 t_2 = -1$$
     So if one end has parameter $t$, the other end has parameter $-\frac{1}{t}$, and its length is:
     $$PQ = PS + SQ = (at^2 + a) + \left(\frac{a}{t^2} + a\right) = a\left(t + \frac{1}{t}\right)^2 \ge 4a$$
     *(Notice the **latus rectum** $4a$ is the **shortest** focal chord — achieved at $t = \pm 1$!)*
   - **When does chord $PQ$ subtend a right angle at vertex $O(0, 0)$?** Set $m_{OP} \cdot m_{OQ} = -1$:
     $$\frac{2}{t_1} \cdot \frac{2}{t_2} = -1 \implies t_1 t_2 = -4$$

#### Formulas, Symbols & Conditions
- Universal conic equation (focus $S$, directrix $L$, eccentricity $e > 0$):
$$PS = e \cdot PM$$
- Standard parabola ($a > 0$, $e = 1$):
$$y^2 = 4ax, \qquad \text{Focus } (a, 0), \qquad \text{Directrix } x = -a, \qquad \text{LR} = 4a$$
- Parametric point on $y^2 = 4ax$ and chord slope:
$$P(at^2, 2at), \qquad m_{PQ} = \frac{2}{t_1 + t_2}$$
- Focal chord condition and length ($t_1 = t, t_2 = -\frac{1}{t}$):
$$t_1 t_2 = -1, \qquad PQ = a\left(t + \frac{1}{t}\right)^2 \ge 4a$$
- Chord subtending $90^\circ$ at vertex $(0, 0)$ of $y^2 = 4ax$:
$$t_1 t_2 = -4$$
- Focal distance of $P(x_1, y_1)$ on $y^2 = 4ax$:
$$PS = x_1 + a$$

#### Common Mistakes & Traps
- **Trap 1 (Confusing $a$ and $4a$):** For $y^2 = 12x$, students often say $a = 12$ instead of $4a = 12 \implies a = 3$! Remember the coefficient of the linear term IS the latus rectum $4a$; divide by $4$ to get $a$.
- **Trap 2 (Sign of directrix vs focus):** If the parabola opens right ($+4ax$), the focus sits **inside** the curve at $(+a, 0)$ and the directrix sits **behind** the vertex at $x = -a$. Always sketch a tiny cup opening around the focus!
- **Trap 3 (Negative latus rectum):** Length is always positive! For $y^2 = -16x$, $a = 4 > 0$ (focus $(-4, 0)$), and LR $= 4a = +16$, NOT $-16$.
- **Trap 4 (Mixing up $t_1 t_2 = -1$ and $t_1 t_2 = -4$):** Passing through **focus** $\to t_1 t_2 = -1$; subtending $90^\circ$ at **vertex** $\to t_1 t_2 = -4$.
- **Trap 5 (Forgetting to divide by $x$-coefficient in shifted form):** $(y - 1)^2 = 4x - 12$ is $(y - 1)^2 = 4(x - 3)$, so the vertex is $(3, 1)$, NOT $(12, 1)$!

#### JEE Main Speed Shortcuts
- **Instant focal distance:** Never run the distance formula between $(x_1, y_1)$ and $(a, 0)$ — simply write $x_1 + a$ (for $y^2 = 4ax$) or $y_1 + a$ (for $x^2 = 4ay$)!
- **Harmonic mean of focal chord segments:** For ANY focal chord $PQ$ with focus $S$, $\frac{1}{PS} + \frac{1}{SQ} = \frac{1}{a}$ (so $2a$ is the harmonic mean of $PS$ and $SQ$, and $PS \cdot SQ = a \cdot PQ$!).
- **Reflection of a parabola in $x - y = c$:** Swap variables using $x' = y + c$ and $y' = x - c$ — takes 10 seconds to reflect an entire parabola!
- **Equilateral triangle inscribed in $y^2 = 4ax$ with one vertex at origin:** Always symmetric across the $x$-axis with $t = \pm 2\sqrt{3}$, giving vertices $(12a, \pm 4a\sqrt{3})$ and side length $8a\sqrt{3}$!

---

### Solved Examples (Topic 10.4)

#### Example 1 (Basic Foundation)
**Question:** Find the vertex, focus, directrix, axis, and length of the latus rectum of (i) $y^2 = -12x$ and (ii) $x^2 = 16y$.
**Solution:**
- Step 1 (i): Compare $y^2 = -12x$ with $y^2 = -4ax$: $4a = 12 \implies a = 3$. It opens **left**.
  - Vertex: $(0, 0)$, Focus: $(-3, 0)$, Directrix: $x = 3$, Axis: $y = 0$, LR length: $12$.
- Step 2 (ii): Compare $x^2 = 16y$ with $x^2 = 4ay$: $4a = 16 \implies a = 4$. It opens **up**.
  - Vertex: $(0, 0)$, Focus: $(0, 4)$, Directrix: $y = -4$, Axis: $x = 0$, LR length: $16$.

#### Example 2 (Basic Foundation)
**Question:** Find the equation of the parabola whose focus is $(2, 1)$ and directrix is $x + y - 1 = 0$.
**Solution:**
- Step 1: By definition ($e = 1$), $PS = PM \implies PS^2 = PM^2$ for any point $P(x, y)$ on the parabola.
- Step 2: $(x - 2)^2 + (y - 1)^2 = \left(\frac{|x + y - 1|}{\sqrt{1^2 + 1^2}}\right)^2 = \frac{(x + y - 1)^2}{2}$.
- Step 3: Multiply by $2$: $2(x^2 - 4x + 4 + y^2 - 2y + 1) = x^2 + y^2 + 1 + 2xy - 2x - 2y$.
- Step 4: Collect all terms on the left: $x^2 - 2xy + y^2 - 6x - 2y + 9 = 0$.

#### Example 3 (Application)
**Question:** Find the vertex, focus, directrix, and length of the latus rectum of the parabola $y^2 - 6y - 8x + 25 = 0$.
**Solution:**
- Step 1: Isolate $y$-terms on the left: $y^2 - 6y = 8x - 25$.
- Step 2: Complete the square (add $3^2 = 9$ to both sides): $(y - 3)^2 = 8x - 16 = 8(x - 2)$.
- Step 3: Compare with $(y - k)^2 = 4a(x - h)$: $h = 2$, $k = 3$, $4a = 8 \implies a = 2$.
- Step 4: Read results:
  - Vertex: $(2, 3)$
  - Focus: $(h + a, k) = (4, 3)$
  - Directrix: $x = h - a = 2 - 2 = 0$ (the $y$-axis)
  - Length of latus rectum: $4a = 8$.

#### Example 4 (Application)
**Question:** The point $P(9, 6)$ lies on the parabola $y^2 = 4x$. Find (i) its focal distance, (ii) the other endpoint $Q$ of the focal chord through $P$, and (iii) the length $PQ$.
**Solution:**
- Step 1: Here $4a = 4 \implies a = 1$, focus $S(1, 0)$.
- Step 2 (i): Focal distance $PS = x_1 + a = 9 + 1 = 10$.
- Step 3 (ii): Set $(t_1^2, 2t_1) = (9, 6) \implies t_1 = 3$. For a focal chord, $t_2 = -\frac{1}{t_1} = -\frac{1}{3}$.
  So $Q = (at_2^2, 2at_2) = \left(\frac{1}{9}, -\frac{2}{3}\right)$.
- Step 4 (iii): $PQ = a\left(t_1 + \frac{1}{t_1}\right)^2 = 1 \cdot \left(3 + \frac{1}{3}\right)^2 = \frac{100}{9}$. *(Check: $PS + SQ = 10 + \left(\frac{1}{9} + 1\right) = \frac{100}{9}$!)*

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the length of the chord cut off by the line $y = x - 3$ from the parabola $y^2 = 4x$.
**Solution:**
- Step 1: Substitute $y = x - 3$ into $y^2 = 4x$: $(x - 3)^2 = 4x \implies x^2 - 6x + 9 = 4x$.
- Step 2: Rearrange: $x^2 - 10x + 9 = 0 \implies (x - 1)(x - 9) = 0 \implies x = 1$ or $x = 9$.
- Step 3: Compute matching $y$-coordinates from $y = x - 3$: $A(1, -2)$ and $B(9, 6)$.
- Step 4: Length $AB = \sqrt{(9 - 1)^2 + (6 - (-2))^2} = \sqrt{64 + 64} = \sqrt{128} = 8\sqrt{2}$.

---

### Try These (Topic 10.4)

1. **[Conceptual]** The eccentricity of every parabola is:
a) $0$
b) $\frac{1}{2}$
c) $1$
d) $\sqrt{2}$

2. **[Conceptual]** The focus and directrix of the parabola $y^2 = 16x$ are:
a) $(4, 0)$ and $x = -4$
b) $(-4, 0)$ and $x = 4$
c) $(0, 4)$ and $y = -4$
d) $(8, 0)$ and $x = -8$

3. **[Conceptual]** The length of the latus rectum of the parabola $x^2 = -20y$ is:
a) $-20$
b) $5$
c) $10$
d) $20$

4. **[Conceptual]** The equation of the parabola with vertex at $(0, 0)$ and focus at $(0, -5)$ is:
a) $y^2 = -20x$
b) $x^2 = -20y$
c) $x^2 = 20y$
d) $x^2 = -10y$

5. **[Conceptual]** The focal distance of the point $(4, 8)$ on the parabola $y^2 = 16x$ is:
a) $4$
b) $8$
c) $12$
d) $16$

6. **[Conceptual]** The vertex of the parabola $x^2 - 4x - 8y + 20 = 0$ is:
a) $(2, 2)$
b) $(-2, 2)$
c) $(2, -2)$
d) $(4, 2)$

7. **[Conceptual]** If $(8, 8)$ is one endpoint of a focal chord of the parabola $y^2 = 8x$, then the other endpoint is:
a) $\left(\frac{1}{2}, 2\right)$
b) $(2, -4)$
c) $\left(\frac{1}{2}, -2\right)$
d) $(1, -2\sqrt{2})$

8. **[Conceptual]** The length of the focal chord of the parabola $y^2 = 4x$ passing through the point $(4, 4)$ is:
a) $5$
b) $\frac{9}{4}$
c) $8$
d) $\frac{25}{4}$

9. **[Conceptual]** When a plane intersects a double right-circular cone (avoiding the vertex) parallel to a generator (slant line) of the cone, the conic section formed is:
a) An ellipse
b) A parabola
c) A hyperbola
d) A circle

10. **[Conceptual]** The area (in sq. units) of the triangle formed by the vertex and the two endpoints of the latus rectum of the parabola $y^2 = 12x$ is:
a) $18$
b) $36$
c) $12$
d) $9$

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** If the chord joining the points $P_1(x_1, y_1)$ and $P_2(x_2, y_2)$ on the parabola $y^2 = 12x$ subtends a right angle at the vertex of the parabola, then $x_1 x_2 - y_1 y_2$ is equal to:
a) $284$
b) $280$
c) $288$
d) $292$

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** An equilateral triangle $OAB$ is inscribed in the parabola $y^2 = 4x$ with the vertex $O$ at the vertex of the parabola. Then the minimum distance of the circle having $AB$ as a diameter from the origin is:
a) $2(8 - 3\sqrt{3})$
b) $2(3 + \sqrt{3})$
c) $4(6 + \sqrt{3})$
d) $4(3 - \sqrt{3})$

13. **[JEE Main 2025 Jan]** If the equation of the parabola with vertex $V\left(\frac{3}{2}, 3\right)$ and directrix $x + 2y = 0$ is $\alpha x^2 + \beta y^2 - \gamma xy - 30x - 60y + 225 = 0$, then $\alpha + \beta + \gamma$ is equal to:
a) $7$
b) $9$
c) $8$
d) $6$

14. **[JEE Main 2025 Jan]** Two parabolas have the same focus $(4, 3)$ and their directrices are the $x$-axis and the $y$-axis, respectively. If these parabolas intersect at the points $A$ and $B$, then $(AB)^2$ is equal to:
a) $392$
b) $384$
c) $192$
d) $96$

15. **[JEE Main 2025 Apr]** Let the point $P$ of the focal chord $PQ$ of the parabola $y^2 = 16x$ be $(1, -4)$. If the focus of the parabola divides the chord $PQ$ in the ratio $m : n$, $\gcd(m, n) = 1$, then $m^2 + n^2$ is equal to:
a) $17$
b) $10$
c) $37$
d) $26$

### Answer Key (Topic 10.4)

1. c
2. a
3. d
4. b
5. b
6. a
7. c
8. d
9. b
10. a
11. c
12. d
13. b
14. c
15. a

### Step-by-Step Solutions (Topic 10.4)

1. **c:** By definition, a parabola is the conic with eccentricity $e = 1$.
2. **a:** $y^2 = 16x \implies 4a = 16 \implies a = 4$, opening right. Focus $= (4, 0)$, directrix $x = -4$.
3. **d:** $x^2 = -20y \implies 4a = 20$ ($a = 5$). Length of latus rectum is always positive: $4a = 20$.
4. **b:** Focus $(0, -5)$ lies on the negative $y$-axis, so the parabola opens downward with $a = 5$: $x^2 = -4(5)y = -20y$.
5. **b:** $y^2 = 16x \implies a = 4$. Focal distance $= x_1 + a = 4 + 4 = 8$.
6. **a:** Complete the square in $x$: $x^2 - 4x + 4 = 8y - 16 \implies (x - 2)^2 = 8(y - 2)$. Vertex is $(2, 2)$.
7. **c:** For $y^2 = 8x$, $a = 2$. At $(8, 8)$: $2at_1 = 8 \implies 4t_1 = 8 \implies t_1 = 2$. For a focal chord, $t_2 = -\frac{1}{t_1} = -\frac{1}{2}$. So $Q = \left(2\left(-\frac{1}{2}\right)^2, 4\left(-\frac{1}{2}\right)\right) = \left(\frac{1}{2}, -2\right)$.
8. **d:** For $y^2 = 4x$, $a = 1$. Point $(4, 4)$ gives $2t = 4 \implies t = 2$. Focal chord length $= a\left(t + \frac{1}{t}\right)^2 = 1\left(2 + \frac{1}{2}\right)^2 = \left(\frac{5}{2}\right)^2 = \frac{25}{4}$.
9. **b:** Slicing parallel to a generator yields a parabola ($e = 1$).
10. **a:** For $y^2 = 12x$, $a = 3$. Vertex is $(0, 0)$; endpoints of latus rectum are $(3, 6)$ and $(3, -6)$. Base $= 12$, height $= 3$. Area $= \frac{1}{2} \times 12 \times 3 = 18$ sq. units.
11. **c:** For $y^2 = 12x$, $a = 3$. Write $P_1(3t_1^2, 6t_1)$ and $P_2(3t_2^2, 6t_2)$. Since $\angle P_1 O P_2 = 90^\circ$, $m_{OP_1} \cdot m_{OP_2} = -1 \implies \frac{2}{t_1} \cdot \frac{2}{t_2} = -1 \implies t_1 t_2 = -4$. Therefore $x_1 x_2 = 9(t_1 t_2)^2 = 9(16) = 144$ and $y_1 y_2 = 36(t_1 t_2) = 36(-4) = -144$. Hence $x_1 x_2 - y_1 y_2 = 144 - (-144) = 288$.
12. **d:** For $y^2 = 4x$, $a = 1$. By symmetry about the $x$-axis, let $A(t^2, 2t)$ and $B(t^2, -2t)$ with $t > 0$. Since $\triangle OAB$ is equilateral, $OA = AB \implies OA^2 = AB^2 \implies t^4 + 4t^2 = (4t)^2 = 16t^2 \implies t^2 = 12 \implies t = 2\sqrt{3}$. Thus $A(12, 4\sqrt{3})$ and $B(12, -4\sqrt{3})$. The circle with $AB$ as diameter has centre $(12, 0)$ and radius $4\sqrt{3}$. Minimum distance from the origin $(0, 0)$ is $12 - 4\sqrt{3} = 4(3 - \sqrt{3})$.
13. **b:** Find the foot of perpendicular $M$ from vertex $V\left(\frac{3}{2}, 3\right)$ to directrix $x + 2y = 0$:
    $$\frac{x - \frac{3}{2}}{1} = \frac{y - 3}{2} = -\frac{\frac{3}{2} + 6}{1 + 4} = -\frac{3}{2} \implies M = (0, 0)$$
    Since $V$ is the midpoint of $M$ and the focus $S$, $S = (3, 6)$. Using $PS^2 = PM^2$: $(x - 3)^2 + (y - 6)^2 = \frac{(x + 2y)^2}{5}$. Multiply by $5$: $5x^2 - 30x + 45 + 5y^2 - 60y + 180 = x^2 + 4xy + 4y^2 \implies 4x^2 + y^2 - 4xy - 30x - 60y + 225 = 0$. Comparing gives $\alpha = 4, \beta = 1, \gamma = 4$, so $\alpha + \beta + \gamma = 9$.
14. **c:** Directrix $x$-axis ($y = 0$): $(x - 4)^2 + (y - 3)^2 = y^2$. Directrix $y$-axis ($x = 0$): $(x - 4)^2 + (y - 3)^2 = x^2$. Equating gives $x^2 = y^2 \implies y = x$ or $y = -x$. For $y = -x$: $(x - 4)^2 + (-x - 3)^2 = x^2 \implies x^2 - 2x + 25 = 0$, discriminant $D = 4 - 100 < 0$ (no real intersection). For $y = x$: $(x - 4)^2 + (x - 3)^2 = x^2 \implies x^2 - 14x + 25 = 0$. Its roots satisfy $x_1 + x_2 = 14$ and $x_1 x_2 = 25$, so $(x_1 - x_2)^2 = 14^2 - 4(25) = 96$. Since $y_1 = x_1$ and $y_2 = x_2$, $(AB)^2 = (x_1 - x_2)^2 + (y_1 - y_2)^2 = 2(96) = 192$.
15. **a:** For $y^2 = 16x$, $a = 4$ and focus $S = (4, 0)$. Point $P(1, -4)$ satisfies $2at_1 = -4 \implies 8t_1 = -4 \implies t_1 = -\frac{1}{2}$. The other end of the focal chord has $t_2 = -\frac{1}{t_1} = 2$, giving $Q(4 \cdot 4, 8 \cdot 2) = (16, 16)$. Using the focal distance shortcut: $PS = x_P + a = 1 + 4 = 5$ and $SQ = x_Q + a = 16 + 4 = 20$. Therefore $PS : SQ = 5 : 20 = 1 : 4$, so $m = 1, n = 4$ (coprime) and $m^2 + n^2 = 1 + 16 = 17$.

---

## Topic 10.5: Ellipse and Hyperbola — Standard Forms, Foci, Eccentricity, Directrices, Latus Rectum & Asymptotes Basics

### Full Detailed Explanation

#### Everyday Intuition
Imagine pinning **two thumbtacks** $S'$ and $S$ onto a cardboard sheet and looping a piece of string of fixed length $2a$ (longer than the gap $2c$ between the tacks) around them. Pull the string tight with a pencil tip $P$ and slide all the way around:
- Because the string length never changes, $PS + PS' = 2a$ at every point — you just drew an **ellipse** (the exact shape of Earth's orbit around the Sun!).
- Now swap "sum" for "difference": trace every point $P$ whose **difference** of distances to the two tacks stays constant, $|PS - PS'| = 2a$ (with $2c > 2a$). You get two mirror-image open arms called a **hyperbola** — and as those arms zoom out far from the centre, they hug two straight crossing guidelines called **asymptotes**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 272" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Standard Ellipse and Hyperbola with Foci, Directrices, Latus Rectum and Asymptotes" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u10t5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="260" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Ellipse (0 &lt; e &lt; 1) &amp; Hyperbola (e &gt; 1): Standard Geometry</text>

  <!-- Left panel: Ellipse x^2/a^2 + y^2/b^2 = 1 (a=80, b=48, c=64, e=0.8, a/e=100) -->
  <rect x="20" y="42" width="292" height="210" rx="8" fill="#64748B" fill-opacity="0.05" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
  <text x="166" y="60" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#2563EB">Ellipse: x²/a² + y²/b² = 1  (a &gt; b)</text>

  <!-- Axes -->
  <line x1="36" y1="138" x2="296" y2="138" stroke="#64748B" stroke-width="1" marker-end="url(#ag-u10t5)"/>
  <line x1="166" y1="210" x2="166" y2="68" stroke="#64748B" stroke-width="1" marker-end="url(#ag-u10t5)"/>

  <!-- Directrices x = 66 and x = 266 -->
  <line x1="66" y1="74" x2="66" y2="202" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="266" y1="74" x2="266" y2="202" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="63" y="84" font-family="system-ui,sans-serif" font-size="7.8" text-anchor="end" fill="#DC2626">−a/e</text>
  <text x="269" y="84" font-family="system-ui,sans-serif" font-size="7.8" fill="#DC2626">+a/e</text>

  <!-- Ellipse -->
  <ellipse cx="166" cy="138" rx="80" ry="48" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="2"/>

  <!-- Latus rectum at x = 230, y = 109.2..166.8 -->
  <line x1="230" y1="109.2" x2="230" y2="166.8" stroke="#0F9D58" stroke-width="1.7" stroke-dasharray="3 2"/>
  <text x="233" y="106" font-family="system-ui,sans-serif" font-size="8" font-weight="700" fill="#0F9D58">LR=2b²/a</text>

  <!-- Point P(214, 99.6) and focal radii to S'(102, 138) and S(230, 138) -->
  <line x1="102" y1="138" x2="214" y2="99.6" stroke="#B8860B" stroke-width="1.5"/>
  <line x1="230" y1="138" x2="214" y2="99.6" stroke="#B8860B" stroke-width="1.5"/>
  <circle cx="214" cy="99.6" r="3.4" fill="#B8860B"/>
  <circle cx="102" cy="138" r="3.5" fill="#DC2626"/>
  <circle cx="230" cy="138" r="3.5" fill="#DC2626"/>
  <circle cx="86" cy="138" r="2.6" fill="#2563EB"/>
  <circle cx="246" cy="138" r="2.6" fill="#2563EB"/>

  <text x="210" y="92" font-family="system-ui,sans-serif" font-size="8.8" font-weight="700" fill="#B8860B">P</text>
  <text x="97" y="152" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" fill="#DC2626">S′(−ae,0)</text>
  <text x="213" y="152" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" fill="#DC2626">S(ae,0)</text>
  <text x="170" y="84" font-family="system-ui,sans-serif" font-size="8.2" fill="currentColor">(0, b)</text>
  <text x="170" y="198" font-family="system-ui,sans-serif" font-size="8.2" fill="currentColor">(0, −b)</text>
  <text x="166" y="224" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#B8860B">PS + PS′ = 2a  ·  b² = a²(1 − e²)</text>
  <text x="166" y="239" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="#64748B">Major = 2a · Minor = 2b · c = ae &lt; a</text>

  <!-- Right panel: Hyperbola x^2/a^2 - y^2/b^2 = 1 (a=40, b=30, c=50, e=1.25, a/e=32) -->
  <rect x="328" y="42" width="292" height="210" rx="8" fill="#64748B" fill-opacity="0.05" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
  <text x="474" y="60" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#0F9D58">Hyperbola: x²/a² − y²/b² = 1  (e &gt; 1)</text>

  <!-- Axes -->
  <line x1="344" y1="138" x2="604" y2="138" stroke="#64748B" stroke-width="1" marker-end="url(#ag-u10t5)"/>
  <line x1="474" y1="210" x2="474" y2="68" stroke="#64748B" stroke-width="1" marker-end="url(#ag-u10t5)"/>

  <!-- Asymptotes y = +/-(3/4)x relative to (474, 138) -->
  <line x1="378" y1="66" x2="570" y2="210" stroke="#B8860B" stroke-width="1.3" stroke-dasharray="5 3"/>
  <line x1="378" y1="210" x2="570" y2="66" stroke="#B8860B" stroke-width="1.3" stroke-dasharray="5 3"/>
  <text x="572" y="72" font-family="system-ui,sans-serif" font-size="7.8" font-weight="700" fill="#B8860B">y=±(b/a)x</text>

  <!-- Directrices x = 442 and x = 506 -->
  <line x1="442" y1="78" x2="442" y2="198" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="506" y1="78" x2="506" y2="198" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="442" y="75" font-family="system-ui,sans-serif" font-size="7.5" text-anchor="middle" fill="#DC2626">−a/e</text>
  <text x="506" y="75" font-family="system-ui,sans-serif" font-size="7.5" text-anchor="middle" fill="#DC2626">+a/e</text>

  <!-- Right branch polyline (exact points) -->
  <polyline points="563.4,78 549.5,90 536.5,102 524,115.5 518.7,123 514,138 518.7,153 524,160.5 536.5,174 549.5,186 563.4,198" fill="none" stroke="#0F9D58" stroke-width="2.1"/>
  <!-- Left branch polyline (exact mirror) -->
  <polyline points="384.6,78 398.5,90 411.5,102 424,115.5 429.3,123 434,138 429.3,153 424,160.5 411.5,174 398.5,186 384.6,198" fill="none" stroke="#0F9D58" stroke-width="2.1"/>

  <!-- Latus rectum at right focus x = 524 -->
  <line x1="524" y1="115.5" x2="524" y2="160.5" stroke="#2563EB" stroke-width="1.6" stroke-dasharray="3 2"/>

  <!-- Vertices and foci -->
  <circle cx="434" cy="138" r="2.8" fill="#0F9D58"/>
  <circle cx="514" cy="138" r="2.8" fill="#0F9D58"/>
  <circle cx="424" cy="138" r="3.4" fill="#DC2626"/>
  <circle cx="524" cy="138" r="3.4" fill="#DC2626"/>

  <text x="419" y="152" font-family="system-ui,sans-serif" font-size="8" font-weight="700" text-anchor="end" fill="#DC2626">S′(−ae,0)</text>
  <text x="530" y="151" font-family="system-ui,sans-serif" font-size="8" font-weight="700" fill="#DC2626">S(ae,0)</text>
  <text x="498" y="131" font-family="system-ui,sans-serif" font-size="7.6" font-weight="700" fill="#0F9D58">A(a,0)</text>

  <text x="474" y="224" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">|PS − PS′| = 2a  ·  b² = a²(e² − 1)</text>
  <text x="474" y="239" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="#64748B">Transverse = 2a · Conjugate = 2b · c = ae &gt; a</text>
</svg>

1. **Ellipse — Standard Equation & Derivation ($0 < e < 1$):**
   - Place focus $S(ae, 0)$ and directrix $x = \frac{a}{e}$ (with $a > 0, 0 < e < 1$). Set $PS = e \cdot PM \implies PS^2 = e^2 PM^2$:
     $$(x - ae)^2 + y^2 = e^2\left(x - \frac{a}{e}\right)^2 = (ex - a)^2$$
   - Expand: $x^2 - 2aex + a^2e^2 + y^2 = e^2x^2 - 2aex + a^2$. Notice $-2aex$ cancels on both sides!
   - Collect terms: $(1 - e^2)x^2 + y^2 = a^2(1 - e^2)$. Divide by $a^2(1 - e^2)$ and define $b^2 = a^2(1 - e^2)$ (so $b < a$):
     $$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \qquad (a > b)$$
   - **By symmetry**, the ellipse has **two** foci and **two** directrices! Every feature of the **horizontal ellipse ($a > b$)**:
     - **Centre:** $(0, 0)$
     - **Vertices (ends of major axis):** $(\pm a, 0)$; **Major axis length** $= 2a$
     - **Co-vertices (ends of minor axis):** $(0, \pm b)$; **Minor axis length** $= 2b$
     - **Eccentricity:** $e = \sqrt{1 - \frac{b^2}{a^2}}$ (always $0 < e < 1$; closer to $0$ means rounder, closer to $1$ means flatter!)
     - **Foci:** $(\pm c, 0) = (\pm ae, 0)$, where $c^2 = a^2 - b^2$; distance between foci $= 2ae$
     - **Directrices:** $x = \pm \frac{a}{e}$
     - **Latus Rectum (LR):** chord through either focus perpendicular to the major axis; plug $x = ae$ to get $y = \pm \frac{b^2}{a}$, so **LR length** $= \frac{2b^2}{a}$
     - **Focal distances** of any point $P(x_1, y_1)$ on the ellipse: $PS = a - ex_1$ and $PS' = a + ex_1$! Notice:
       - **Sum:** $PS + PS' = 2a$ (constant!).
       - **Product:** $PS \cdot PS' = a^2 - e^2 x_1^2$.
     - **Parametric point:** $(a\cos\theta, b\sin\theta)$ (because $\cos^2\theta + \sin^2\theta = 1$!).
   - **Vertical Ellipse** ($\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with **$b > a$**, major axis along the $y$-axis): simply swap the roles of $a \leftrightarrow b$ and $x \leftrightarrow y$!
     - Major axis $= 2b$, Minor axis $= 2a$, $e = \sqrt{1 - \frac{a^2}{b^2}}$, Foci $= (0, \pm be)$, Directrices $y = \pm \frac{b}{e}$, LR $= \frac{2a^2}{b}$, Focal distances $= b \pm ey_1$.

2. **Hyperbola — Standard Equation & Derivation ($e > 1$):**
   - Exact same setup as the ellipse, except now **$e > 1$**! So $e^2 - 1 > 0$. Setting $PS^2 = e^2 PM^2$ yields $(e^2 - 1)x^2 - y^2 = a^2(e^2 - 1)$.
   - Define $b^2 = a^2(e^2 - 1)$ and divide through:
     $$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$$
   - Every feature of the **horizontal hyperbola** (transverse axis along $x$-axis):
     - **Centre:** $(0, 0)$
     - **Vertices:** $(\pm a, 0)$; **Transverse axis length** $= 2a$ (segment joining the two vertices!)
     - **Conjugate axis length** $= 2b$ (note: here $b$ can be smaller than, equal to, OR larger than $a$!)
     - **Eccentricity:** $e = \sqrt{1 + \frac{b^2}{a^2}}$ (always $e > 1$!)
     - **Foci:** $(\pm c, 0) = (\pm ae, 0)$, where $c^2 = a^2 + b^2$ (note the **PLUS** sign, opposite to ellipse!); distance between foci $= 2ae$
     - **Directrices:** $x = \pm \frac{a}{e}$
     - **Latus Rectum (LR):** $\frac{2b^2}{a}$
     - **Focal distances** of any point $P(x_1, y_1)$ on the hyperbola: $|ex_1 - a|$ and $|ex_1 + a|$! Notice:
       - **Difference:** $|PS - PS'| = 2a$ (constant!).
       - **Product:** $PS \cdot PS' = e^2 x_1^2 - a^2$ (for points on the hyperbola, $|ex_1| \ge ae > a$).
   - **Vertical (Conjugate) Hyperbola:** $\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1$ (equivalently $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$):
     - Transverse axis $= 2b$ (along $y$-axis), Conjugate axis $= 2a$, $e = \sqrt{1 + \frac{a^2}{b^2}}$, Foci $= (0, \pm be)$, Directrices $y = \pm \frac{b}{e}$, LR $= \frac{2a^2}{b}$.
     - **Golden relation between a hyperbola ($e_1$) and its conjugate hyperbola ($e_2$):**
       $$\frac{1}{e_1^2} + \frac{1}{e_2^2} = \frac{a^2}{a^2 + b^2} + \frac{b^2}{a^2 + b^2} = 1$$

3. **Asymptotes Basics & Rectangular Hyperbola:**
   - Rewrite $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ as $y = \pm \frac{b}{a}x\sqrt{1 - \frac{a^2}{x^2}}$.
   - As $|x| \to \infty$, $\frac{a^2}{x^2} \to 0$, so the branches get closer and closer to the pair of straight lines through the origin (without ever touching them!):
     $$y = \pm \frac{b}{a}x \qquad \Longleftrightarrow \qquad \frac{x^2}{a^2} - \frac{y^2}{b^2} = 0$$
   - These two lines are the **asymptotes** of the hyperbola. (Quick rule: just replace the `$1$` on the right-hand side by `$0$`!)
   - **Angle between the asymptotes:** since their slopes are $\pm \frac{b}{a}$, the angle with the transverse axis is $\tan^{-1}\left(\frac{b}{a}\right)$, and the full angle between the two asymptotes is $2\tan^{-1}\left(\frac{b}{a}\right)$.
   - **Rectangular (Equilateral) Hyperbola:** Occurs when **$a = b$**, so $x^2 - y^2 = a^2$!
     - Asymptotes are $y = \pm x$, which are **perpendicular** ($90^\circ$ — that's why it is called *rectangular*!).
     - Eccentricity is ALWAYS $e = \sqrt{1 + 1} = \sqrt{2}$.
     - Latus rectum $= 2a$.
     - Rotating the axes by $45^\circ$ (so the asymptotes become the $x$- and $y$-axes themselves!) gives the famous compact form $xy = c^2$ (also $e = \sqrt{2}$).

4. **Shifted Ellipse & Shifted Hyperbola (Centre at $(h, k)$):**
   - Replace $x \to (x - h)$ and $y \to (y - k)$ everywhere:
     - Ellipse: $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$ (same $a, b, e$, LR; centre shifts to $(h, k)$, foci to $(h \pm ae, k)$ if $a > b$).
     - Hyperbola: $\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1$ (same $a, b, e$, LR; centre shifts to $(h, k)$, foci to $(h \pm ae, k)$).

#### Formulas, Symbols & Conditions
- **Ellipse** ($\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, $a > b$):
$$b^2 = a^2(1 - e^2), \qquad e = \sqrt{1 - \frac{b^2}{a^2}} \in (0, 1), \qquad \text{Foci } (\pm ae, 0), \qquad x = \pm \frac{a}{e}, \qquad \text{LR} = \frac{2b^2}{a}$$
- **Ellipse focal sum** (and focal distances for $P(x_1, y_1)$):
$$PS + PS' = 2a, \qquad PS = a - ex_1, \qquad PS' = a + ex_1$$
- **Hyperbola** ($\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$):
$$b^2 = a^2(e^2 - 1), \qquad e = \sqrt{1 + \frac{b^2}{a^2}} > 1, \qquad \text{Foci } (\pm ae, 0), \qquad x = \pm \frac{a}{e}, \qquad \text{LR} = \frac{2b^2}{a}$$
- **Hyperbola focal difference** & **Asymptotes**:
$$|PS - PS'| = 2a, \qquad y = \pm \frac{b}{a}x \iff \frac{x^2}{a^2} - \frac{y^2}{b^2} = 0$$
- **Conjugate hyperbola eccentricity identity:**
$$\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1$$
- **Universal LR-in-terms-of-$e$ check:** Notice in **both** ellipse and hyperbola, $\text{LR} = \frac{2(\text{other semi-axis})^2}{\text{main semi-axis}}$!

#### Common Mistakes & Traps
- **Trap 1 (Sign flip in $c^2$ between ellipse and hyperbola):**
  - Ellipse: $c^2 = a^2 - b^2$ (so $c < a$ and $e < 1$).
  - Hyperbola: $c^2 = a^2 + b^2$ (so $c > a$ and $e > 1$).
  *Memory hook:* **Opposite** of the sign in the equation! Ellipse has `$+$` in its equation $\to$ `$-$` in $c^2$; Hyperbola has `$-$` in its equation $\to$ `$+$` in $c^2$.
- **Trap 2 (Assuming $a > b$ in a hyperbola!):** In an ellipse, whichever denominator is **larger** determines the major axis. In a **hyperbola**, whichever term has the **PLUS sign** determines the transverse axis — even if its denominator is smaller! For $\frac{x^2}{4} - \frac{y^2}{9} = 1$, the transverse axis is along the **$x$-axis** ($a = 2, b = 3$, foci $(\pm\sqrt{13}, 0)$).
- **Trap 3 (Forgetting to divide RHS to make it $+1$):** For $9x^2 + 25y^2 = 225$, divide by $225$ FIRST! For $\frac{x^2}{16} - \frac{y^2}{9} = -1$, multiply by $-1$ to get $\frac{y^2}{9} - \frac{x^2}{16} = 1$ (a **vertical** hyperbola!).
- **Trap 4 (Mixing up directrix and focus):** Focus is $ae$, directrix is $\frac{a}{e}$! For an ellipse ($e < 1$), focus is *closer* to centre than directrix ($ae < a < \frac{a}{e}$). For a hyperbola ($e > 1$), directrix is *closer* to centre than focus ($\frac{a}{e} < a < ae$).
- **Trap 5 (Confusing $a$ and $2a$):** "Length of major axis $= 10$" means $2a = 10 \implies a = 5$ (NOT $a = 10$).

#### JEE Main Speed Shortcuts
- **Find $a^2$ and $b^2$ from LR & $e$ in 2 lines:**
  - Ellipse: $\frac{b^2}{a^2} = 1 - e^2 \implies \text{LR} = \frac{2b^2}{a} = 2a(1 - e^2)$.
  - Hyperbola: $\frac{b^2}{a^2} = e^2 - 1 \implies \text{LR} = \frac{2b^2}{a} = 2a(e^2 - 1)$.
- **Focus & Directrix pair gives $a$ and $e$ instantly:** If focus is $(\pm c, 0)$ and directrix is $x = \pm d$, then:
  $$a = \sqrt{cd}, \qquad e = \sqrt{\frac{c}{d}}$$
  *(Proof: $(ae)(a/e) = a^2 = cd$ and $(ae)/(a/e) = e^2 = c/d$! Works for BOTH ellipse AND hyperbola!)*
- **Min/Max of $PS \cdot PS'$ on ellipse:** Since $PS \cdot PS' = a^2 - e^2 x^2$ with $0 \le x^2 \le a^2$, its **maximum** is $a^2$ (at co-vertices, $x = 0$) and its **minimum** is $a^2(1 - e^2) = b^2$ (at vertices, $x = \pm a$). So $\min + \max = a^2 + b^2$!
- **Area of $\triangle PSS'$:** Base is $SS' = 2c = 2ae$ and height is $|y_P|$, so $\text{Area} = c \cdot |y_P|$ — takes 3 seconds!

---

### Solved Examples (Topic 10.5)

#### Example 1 (Basic Foundation)
**Question:** For the ellipse $9x^2 + 25y^2 = 225$, find the lengths of the major and minor axes, eccentricity, foci, directrices, and length of the latus rectum.
**Solution:**
- Step 1: Divide by $225$ to get standard form: $\frac{x^2}{25} + \frac{y^2}{9} = 1$.
- Step 2: Since $25 > 9$, this is a horizontal ellipse with $a = 5$ and $b = 3$.
- Step 3: Major axis $= 2a = 10$; Minor axis $= 2b = 6$.
- Step 4: $c = \sqrt{a^2 - b^2} = \sqrt{25 - 9} = 4$. Eccentricity $e = \frac{c}{a} = \frac{4}{5}$.
- Step 5: Foci $= (\pm ae, 0) = (\pm 4, 0)$. Directrices: $x = \pm \frac{a}{e} = \pm \frac{25}{4}$.
- Step 6: Latus rectum $= \frac{2b^2}{a} = \frac{2(9)}{5} = \frac{18}{5}$.

#### Example 2 (Basic Foundation)
**Question:** For the vertical ellipse $\frac{x^2}{16} + \frac{y^2}{25} = 1$, find the eccentricity, foci, directrices, and length of the latus rectum.
**Solution:**
- Step 1: Here $b^2 = 25 > a^2 = 16$, so $b = 5$, $a = 4$, and the major axis lies along the **$y$-axis**.
- Step 2: $c = \sqrt{b^2 - a^2} = \sqrt{25 - 16} = 3$. Eccentricity $e = \frac{c}{b} = \frac{3}{5}$.
- Step 3: Foci $= (0, \pm be) = (0, \pm 3)$. Directrices: $y = \pm \frac{b}{e} = \pm \frac{25}{3}$.
- Step 4: Latus rectum $= \frac{2a^2}{b} = \frac{2(16)}{5} = \frac{32}{5}$.

#### Example 3 (Application)
**Question:** For the hyperbola $9x^2 - 16y^2 = 144$, find the vertices, foci, eccentricity, directrices, length of the latus rectum, and equations of the asymptotes.
**Solution:**
- Step 1: Divide by $144$: $\frac{x^2}{16} - \frac{y^2}{9} = 1$. Since $x^2$ is positive, transverse axis is along the $x$-axis with $a = 4$ and $b = 3$.
- Step 2: $c = \sqrt{a^2 + b^2} = \sqrt{16 + 9} = 5$. Eccentricity $e = \frac{c}{a} = \frac{5}{4}$.
- Step 3: Vertices $= (\pm 4, 0)$; Foci $= (\pm 5, 0)$; Directrices: $x = \pm \frac{a}{e} = \pm \frac{16}{5}$.
- Step 4: Latus rectum $= \frac{2b^2}{a} = \frac{2(9)}{4} = \frac{9}{2}$.
- Step 5: Asymptotes: set $\frac{x^2}{16} - \frac{y^2}{9} = 0 \implies y = \pm \frac{3}{4}x$.

#### Example 4 (Application)
**Question:** Find the standard equation, eccentricity, and latus rectum length of the hyperbola with foci $(0, \pm 13)$ and conjugate axis of length $24$.
**Solution:**
- Step 1: Foci lie on the $y$-axis, so the hyperbola is vertical: $\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1$.
- Step 2: Here $be = 13$ and conjugate axis $2a = 24 \implies a = 12$.
- Step 3: Using $b^2e^2 = b^2 + a^2$: $169 = b^2 + 144 \implies b^2 = 25 \implies b = 5$.
- Step 4: Standard equation: $\frac{y^2}{25} - \frac{x^2}{144} = 1$.
- Step 5: Eccentricity $e = \frac{be}{b} = \frac{13}{5}$, and LR $= \frac{2a^2}{b} = \frac{2(144)}{5} = \frac{288}{5}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** (i) Find the eccentricity, angle between asymptotes, and latus rectum of $x^2 - y^2 = 36$. (ii) A point $P$ lies on the ellipse $\frac{x^2}{100} + \frac{y^2}{36} = 1$ with foci $S, S'$; if $PS = 6$, find $PS'$. A point $Q$ lies on the hyperbola $\frac{x^2}{9} - \frac{y^2}{16} = 1$ with foci $F, F'$; if $QF = 11$, find $QF'$.
**Solution:**
- Step 1 (i): Write $\frac{x^2}{36} - \frac{y^2}{36} = 1$, so $a = b = 6$ (a **rectangular hyperbola**). Eccentricity $e = \sqrt{1 + 1} = \sqrt{2}$. Asymptotes are $y = \pm x$, which meet at $90^\circ$. LR $= \frac{2(36)}{6} = 12$.
- Step 2 (ii — Ellipse): Here $a = 10$, so $PS + PS' = 2a = 20$. Given $PS = 6 \implies PS' = 20 - 6 = 14$.
- Step 3 (ii — Hyperbola): Here $a = 3, b = 4 \implies c = 5$ ($e = \frac{5}{3}$). By definition $|QF - QF'| = 2a = 6$, so $QF' = 11 + 6 = 17$ or $11 - 6 = 5$. Check the minimum possible distance from $Q$ to either focus: for any point on a hyperbola, distance to the nearer focus is $\ge c - a = 2$ and to the **farther** focus is $\ge c + a = 8$! Since $QF = 11 > 8$, $QF' = 5$ IS possible too — Wait: let's check both! If $QF = 11$ and $QF' = 5$, then $Q$ is on the branch closer to $F'$, where $QF' = ex - a = 5 \implies ex = 8 \implies x = \frac{24}{5} > 3$ (valid point on the hyperbola!), and $QF = ex + a = 8 + 3 = 11$! And if $QF' = 17$, then $Q$ is on the branch closer to $F$, where $QF = ex - a = 11 \implies ex = 14 \implies x = \frac{42}{5} > 3$ (also valid!). Therefore **$QF' = 17$ or $5$** (both valid!).

---

### Try These (Topic 10.5)

1. **[Conceptual]** The eccentricity of the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ is:
a) $\frac{4}{5}$
b) $\frac{3}{5}$
c) $\frac{5}{3}$
d) $\frac{3}{4}$

2. **[Conceptual]** The length of the latus rectum of the ellipse $\frac{x^2}{36} + \frac{y^2}{9} = 1$ is:
a) $3$
b) $6$
c) $\frac{3}{2}$
d) $12$

3. **[Conceptual]** The equations of the directrices of the ellipse $\frac{x^2}{169} + \frac{y^2}{144} = 1$ are:
a) $x = \pm 5$
b) $x = \pm \frac{144}{5}$
c) $x = \pm \frac{13}{5}$
d) $x = \pm \frac{169}{5}$

4. **[Conceptual]** If $P$ is any point on the ellipse $4x^2 + 9y^2 = 36$ with foci $S$ and $S'$, then $PS + PS'$ equals:
a) $4$
b) $3$
c) $6$
d) $9$

5. **[Conceptual]** The coordinates of the foci of the ellipse $\frac{x^2}{4} + \frac{y^2}{25} = 1$ are:
a) $(\pm \sqrt{21}, 0)$
b) $(0, \pm \sqrt{21})$
c) $(0, \pm 3)$
d) $(0, \pm \sqrt{29})$

6. **[Conceptual]** The eccentricity of the hyperbola $\frac{x^2}{9} - \frac{y^2}{16} = 1$ is:
a) $\frac{3}{5}$
b) $\frac{4}{3}$
c) $\frac{5}{3}$
d) $\frac{5}{4}$

7. **[Conceptual]** The distance between the two foci of the hyperbola $\frac{x^2}{36} - \frac{y^2}{64} = 1$ is:
a) $10$
b) $12$
c) $16$
d) $20$

8. **[Conceptual]** The equations of the asymptotes of the hyperbola $4x^2 - 9y^2 = 36$ are:
a) $y = \pm \frac{2}{3}x$
b) $y = \pm \frac{3}{2}x$
c) $y = \pm \frac{4}{9}x$
d) $y = \pm x$

9. **[Conceptual]** The eccentricity of a rectangular hyperbola ($x^2 - y^2 = a^2$) is always:
a) $1$
b) $\sqrt{2}$
c) $2$
d) $\sqrt{3}$

10. **[Conceptual]** If $e_1$ and $e_2$ are the eccentricities of the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ and its conjugate hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$, then $\frac{1}{e_1^2} + \frac{1}{e_2^2}$ equals:
a) $1$
b) $2$
c) $\frac{1}{2}$
d) $4$

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** An ellipse has its centre at $(1, -2)$, one focus at $(3, -2)$, and one vertex at $(5, -2)$. Then the length of its latus rectum is:
a) $6$
b) $4\sqrt{3}$
c) $\frac{16}{\sqrt{3}}$
d) $6\sqrt{3}$

12. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Let the ellipse $E : \frac{x^2}{144} + \frac{y^2}{169} = 1$ and the hyperbola $H : \frac{x^2}{16} - \frac{y^2}{\lambda^2} = -1$ have the same foci. If $e$ and $L$ respectively denote the eccentricity and the length of the latus rectum of $H$, then the value of $24(e + L)$ is:
a) $148$
b) $126$
c) $67$
d) $296$

13. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Let $S$ and $S'$ be the foci of the ellipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$ and $P(\alpha, \beta)$ be a point on the ellipse in the first quadrant. If $(SP)^2 + (S'P)^2 - SP \cdot S'P = 37$, then $\alpha^2 + \beta^2$ is equal to:
a) $15$
b) $11$
c) $17$
d) $13$

14. **[JEE Main 2025 Apr]** Let one focus of the hyperbola $H : \frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ be at $(\sqrt{10}, 0)$ and the corresponding directrix be $x = \frac{9}{\sqrt{10}}$. If $e$ and $l$ respectively are the eccentricity and the length of the latus rectum of $H$, then $9(e^2 + l)$ is equal to:
a) $14$
b) $15$
c) $16$
d) $12$

15. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Let $P(10, 2\sqrt{15})$ be a point on the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, whose foci are $S$ and $S'$. If the length of its latus rectum is $8$, then the square of the area of $\triangle PSS'$ is equal to:
a) $900$
b) $4200$
c) $1462$
d) $2700$

### Answer Key (Topic 10.5)

1. b
2. a
3. d
4. c
5. b
6. c
7. d
8. a
9. b
10. a
11. a
12. d
13. d
14. c
15. d

### Step-by-Step Solutions (Topic 10.5)

1. **b:** $a^2 = 25, b^2 = 16$ ($a > b$). $e = \sqrt{1 - \frac{16}{25}} = \sqrt{\frac{9}{25}} = \frac{3}{5}$.
2. **a:** $a = 6, b^2 = 9$. LR $= \frac{2b^2}{a} = \frac{2(9)}{6} = 3$.
3. **d:** $a = 13, b = 12 \implies c = \sqrt{169 - 144} = 5 \implies e = \frac{5}{13}$. Directrices: $x = \pm \frac{a}{e} = \pm \frac{13}{5/13} = \pm \frac{169}{5}$.
4. **c:** Divide by $36$: $\frac{x^2}{9} + \frac{y^2}{4} = 1$, so $a = 3$. Constant sum $PS + PS' = 2a = 6$.
5. **b:** Here $b^2 = 25 > a^2 = 4$, so it is a vertical ellipse with foci on the $y$-axis. $c = \sqrt{25 - 4} = \sqrt{21}$, so foci are $(0, \pm \sqrt{21})$.
6. **c:** $a^2 = 9, b^2 = 16$. $e = \sqrt{1 + \frac{b^2}{a^2}} = \sqrt{1 + \frac{16}{9}} = \sqrt{\frac{25}{9}} = \frac{5}{3}$.
7. **d:** $a^2 = 36, b^2 = 64 \implies c = \sqrt{36 + 64} = 10$. Distance between foci $= 2c = 20$.
8. **a:** Replace $36$ by $0$: $4x^2 - 9y^2 = 0 \implies (2x - 3y)(2x + 3y) = 0 \implies y = \pm \frac{2}{3}x$.
9. **b:** Here $a = b$, so $e = \sqrt{1 + \frac{a^2}{a^2}} = \sqrt{2}$.
10. **a:** $e_1^2 = 1 + \frac{b^2}{a^2} = \frac{a^2 + b^2}{a^2}$ and $e_2^2 = 1 + \frac{a^2}{b^2} = \frac{a^2 + b^2}{b^2}$. Therefore $\frac{1}{e_1^2} + \frac{1}{e_2^2} = \frac{a^2}{a^2 + b^2} + \frac{b^2}{a^2 + b^2} = 1$.
11. **a:** The centre $(1, -2)$, focus $(3, -2)$, and vertex $(5, -2)$ all lie on the horizontal line $y = -2$, so the major axis is horizontal. Distance centre-to-focus: $c = 3 - 1 = 2$. Distance centre-to-vertex: $a = 5 - 1 = 4$. Thus $b^2 = a^2 - c^2 = 16 - 4 = 12$. Length of latus rectum $= \frac{2b^2}{a} = \frac{2(12)}{4} = 6$.
12. **d:** For ellipse $E$: $b^2 = 169 > a^2 = 144$, so $c = \sqrt{169 - 144} = 5$, and the foci are $(0, \pm 5)$. Rewrite hyperbola $H$ as $\frac{y^2}{\lambda^2} - \frac{x^2}{16} = 1$ (vertical hyperbola). Matching foci gives $\lambda^2 + 16 = 25 \implies \lambda^2 = 9 \implies \lambda = 3$. Therefore $e = \frac{c}{\lambda} = \frac{5}{3}$ and $L = \frac{2(16)}{\lambda} = \frac{32}{3}$. Hence $24(e + L) = 24\left(\frac{5}{3} + \frac{32}{3}\right) = 24 \times \frac{37}{3} = 8 \times 37 = 296$.
13. **d:** Here $a = 5, b = 3 \implies c = 4, e = \frac{4}{5}$. Let $r_1 = SP$ and $r_2 = S'P$. By the ellipse property, $r_1 + r_2 = 2a = 10 \implies r_1^2 + r_2^2 = 100 - 2r_1 r_2$. Substitute into the given equation: $(100 - 2r_1 r_2) - r_1 r_2 = 37 \implies 3r_1 r_2 = 63 \implies r_1 r_2 = 21$. Solving $r_1 + r_2 = 10$ and $r_1 r_2 = 21$ gives $\{r_1, r_2\} = \{3, 7\}$. Using focal distances $a \pm e\alpha = 5 \pm \frac{4}{5}\alpha$, we get $\frac{4}{5}\alpha = 2 \implies \alpha = \frac{5}{2}$ (first quadrant), so $\alpha^2 = \frac{25}{4}$. From the ellipse: $\frac{25/4}{25} + \frac{\beta^2}{9} = 1 \implies \frac{\beta^2}{9} = \frac{3}{4} \implies \beta^2 = \frac{27}{4}$. Thus $\alpha^2 + \beta^2 = \frac{25}{4} + \frac{27}{4} = \frac{52}{4} = 13$.
14. **c:** Given $ae = \sqrt{10}$ and $\frac{a}{e} = \frac{9}{\sqrt{10}}$. Multiply them: $a^2 = 9 \implies a = 3$. Divide them: $e^2 = \frac{10}{9}$. Then $b^2 = a^2(e^2 - 1) = 9\left(\frac{10}{9} - 1\right) = 1$. Thus $l = \frac{2b^2}{a} = \frac{2}{3}$. Therefore $9(e^2 + l) = 9\left(\frac{10}{9} + \frac{2}{3}\right) = 10 + 6 = 16$.
15. **d:** Length of latus rectum $\frac{2b^2}{a} = 8 \implies b^2 = 4a$. Substitute $P(10, 2\sqrt{15})$ into $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$: $\frac{100}{a^2} - \frac{60}{4a} = 1 \implies \frac{100}{a^2} - \frac{15}{a} = 1$. Multiply by $a^2$: $a^2 + 15a - 100 = 0 \implies (a + 20)(a - 5) = 0$. Since $a > 0$, $a = 5$ and $b^2 = 20$. Then $c^2 = a^2 + b^2 = 25 + 20 = 45 \implies c = 3\sqrt{5}$, so the base $SS' = 2c = 6\sqrt{5}$. Height of $\triangle PSS'$ is $|y_P| = 2\sqrt{15}$. Area $= \frac{1}{2}(6\sqrt{5})(2\sqrt{15}) = 6\sqrt{75} = 30\sqrt{3}$. Therefore $(\text{Area})^2 = 900 \times 3 = 2700$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Let $A(1, 2)$ and $C(-3, -6)$ be two diagonally opposite vertices of a rhombus, whose sides $AD$ and $BC$ are parallel to the line $7x - y = 14$. If $B(\alpha, \beta)$ and $D(\gamma, \delta)$ are the other two vertices, then $|\alpha + \beta + \gamma + \delta|$ is equal to:
a) $6$
b) $9$
c) $3$
d) $1$

2. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Let $ABC$ be an equilateral triangle with orthocentre at the origin and the side $BC$ on the line $x + 2\sqrt{2}y = 4$. If the coordinates of the vertex $A$ are $(\alpha, \beta)$, then the greatest integer less than or equal to $|\alpha + \sqrt{2}\beta|$ is:
a) $2$
b) $5$
c) $3$
d) $4$

3. **[JEE Main 2025 Apr]** Let the three sides of a triangle lie on the lines $4x - 7y + 10 = 0$, $x + y = 5$, and $7x + 4y = 15$. Then the distance of its orthocentre from the orthocentre of the triangle formed by the lines $x = 0$, $y = 0$, and $x + y = 1$ is:
a) $5$
b) $\sqrt{5}$
c) $\sqrt{20}$
d) $20$

4. **[JEE Main 2025 Apr]** Consider the lines $x(3\lambda + 1) + y(7\lambda + 2) = 17\lambda + 5$, $\lambda$ being a parameter, all passing through a point $P$. One of these lines (say $L$) is farthest from the origin. If the distance of $L$ from the point $(3, 6)$ is $d$, then the value of $d^2$ is:
a) $20$
b) $30$
c) $10$
d) $15$

5. **[JEE Main 2024 Apr — 08 Apr Shift 2]** If the image of the point $(-4, 5)$ in the line $x + 2y = 2$ lies on the circle $(x + 4)^2 + (y - 3)^2 = r^2$, then $r$ is equal to:
a) $2$
b) $3$
c) $1$
d) $4$

6. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Let $y = x$ be the equation of a chord of the circle $C_1$ (in the closed half-plane $x \ge 0$) of diameter $10$ passing through the origin. Let $C_2$ be another circle described on the given chord as its diameter. If the equation of the chord of the circle $C_2$, which passes through the point $(2, 3)$ and is farthest from the centre of $C_2$, is $x + ay + b = 0$, then $a - b$ is equal to:
a) $-2$
b) $10$
c) $-6$
d) $6$

7. **[JEE Main 2025 Apr]** If the four distinct points $(4, 6)$, $(-1, 5)$, $(0, 0)$, and $(k, 3k)$ lie on a circle of radius $r$, then $10k + r^2$ is equal to:
a) $32$
b) $33$
c) $34$
d) $35$

8. **[JEE Main 2025 Jan]** Let a circle $C$ pass through the points $(4, 2)$ and $(0, 2)$, and its centre lie on $3x + 2y + 2 = 0$. Then the length of the chord of the circle $C$, whose midpoint is $(1, 2)$, is:
a) $\sqrt{3}$
b) $2\sqrt{2}$
c) $2\sqrt{3}$
d) $4\sqrt{2}$

9. **[JEE Main 2025 Jan]** A circle $C$ of radius $2$ lies in the second quadrant and touches both the coordinate axes. Let $r$ be the radius of a circle that has centre at the point $(2, 5)$ and intersects the circle $C$ at exactly two points. If the set of all possible values of $r$ is the interval $(\alpha, \beta)$, then $3\beta - 2\alpha$ is equal to:
a) $10$
b) $15$
c) $12$
d) $14$

10. **[JEE Main 2024 Apr — 04 Apr Shift 1]** A square is inscribed in the circle $x^2 + y^2 - 10x - 6y + 30 = 0$. One side of this square is parallel to $y = x + 3$. If $(x_i, y_i)$ ($i = 1, 2, 3, 4$) are the vertices of the square, then $\sum_{i=1}^{4}(x_i^2 + y_i^2)$ is equal to:
a) $148$
b) $152$
c) $160$
d) $156$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Let $y^2 = 12x$ be the parabola with its vertex at $O$. Let $P$ be a point on the parabola and $A$ be a point on the $x$-axis such that $\angle OPA = 90^\circ$. Then the locus of the centroid of such triangles $OPA$ is:
a) $y^2 - 2x + 8 = 0$
b) $y^2 - 9x + 6 = 0$
c) $y^2 - 4x + 8 = 0$
d) $y^2 - 6x + 4 = 0$

12. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Let the locus of the midpoint of the chord through the origin $O$ of the parabola $y^2 = 4x$ be the curve $S$. Let $P$ be any point on $S$. Then the locus of the point, which internally divides $OP$ in the ratio $3 : 1$, is:
a) $2x^2 = 3y$
b) $3y^2 = 2x$
c) $2y^2 = 3x$
d) $3x^2 = 2y$

13. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let the image of the parabola $x^2 = 4y$ in the line $x - y = 1$ be $(y + a)^2 = b(x - c)$, where $a, b, c \in \mathbb{N}$. Then $a + b + c$ is equal to:
a) $8$
b) $6$
c) $12$
d) $4$

14. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Let $A$ be the focus of the parabola $y^2 = 8x$. Let the line $y = mx + c$ intersect the parabola at two distinct points $B$ and $C$. If the centroid of the triangle $ABC$ is $\left(\frac{7}{3}, \frac{4}{3}\right)$, then $(BC)^2$ is equal to:
a) $80$
b) $41$
c) $89$
d) $32$

15. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let the length of the latus rectum of an ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) be $30$. If its eccentricity is the maximum value of the function $f(t) = -\frac{3}{4} + 2t - t^2$, then $a^2 + b^2$ is equal to:
a) $276$
b) $256$
c) $516$
d) $496$

16. **[JEE Main 2025 Apr]** If $S$ and $S'$ are the foci of the ellipse $\frac{x^2}{18} + \frac{y^2}{9} = 1$ and $P$ be a point on the ellipse, then $\min(SP \cdot S'P) + \max(SP \cdot S'P)$ is equal to:
a) $3(1 + \sqrt{2})$
b) $3(6 + \sqrt{2})$
c) $9$
d) $27$

17. **[JEE Main 2024 Apr — 05 Apr Shift 1]** Let the line $2x + 3y - k = 0$, $k > 0$, intersect the $x$-axis and $y$-axis at the points $A$ and $B$, respectively. If the equation of the circle having the line segment $AB$ as a diameter is $x^2 + y^2 - 3x - 2y = 0$ and the length of the latus rectum of the ellipse $x^2 + 9y^2 = k^2$ is $\frac{m}{n}$, where $m$ and $n$ are coprime, then $2m + n$ is equal to:
a) $11$
b) $10$
c) $12$
d) $13$

18. **[JEE Main 2026 Jan — 22 Jan Shift 1]** If the line $\alpha x + 2y = 1$, where $\alpha \in \mathbb{R}$, does not meet the hyperbola $x^2 - 9y^2 = 9$, then a possible value of $\alpha$ is:
a) $0.5$
b) $0.6$
c) $0.7$
d) $0.8$

19. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Let $PQ$ be a chord of the hyperbola $\frac{x^2}{4} - \frac{y^2}{b^2} = 1$, perpendicular to the $x$-axis such that $\triangle OPQ$ is an equilateral triangle, $O$ being the centre of the hyperbola. If the eccentricity of the hyperbola is $\sqrt{3}$, then the area of the triangle $OPQ$ is:
a) $2\sqrt{3}$
b) $\frac{11}{5}$
c) $\frac{9}{5}$
d) $\frac{8\sqrt{3}}{5}$

20. **[JEE Main 2024 Apr — 09 Apr Shift 2]** Let the foci of a hyperbola $H$ coincide with the foci of the ellipse $E : \frac{(x - 1)^2}{100} + \frac{(y - 1)^2}{75} = 1$ and the eccentricity of the hyperbola $H$ be the reciprocal of the eccentricity of the ellipse $E$. If the length of the transverse axis of $H$ is $\alpha$ and the length of its conjugate axis is $\beta$, then $3\alpha^2 + 2\beta^2$ is equal to:
a) $237$
b) $242$
c) $205$
d) $225$

21. **[Practice]** If the distance between the points $(2, -3)$ and $(k, 5)$ is $10$ units, then the sum of all possible values of $k$ is:
a) $2$
b) $4$
c) $6$
d) $0$

22. **[Practice]** The coordinates of the point that divides the line segment joining $(3, -2)$ and $(-1, 6)$ externally in the ratio $3 : 1$ are:
a) $(0, 4)$
b) $(3, -10)$
c) $(-3, 10)$
d) $(-2, 8)$

23. **[Practice]** The centroid of a triangle is $(3, 4)$ and two of its vertices are $(1, 2)$ and $(5, 7)$. The third vertex of the triangle is:
a) $(3, 3)$
b) $(3, 5)$
c) $(2, 3)$
d) $(4, 3)$

24. **[Practice]** Given $A(-3, 0)$ and $B(3, 0)$, the locus of a point $P$ moving such that $PA^2 + PB^2 = 34$ is:
a) $x^2 + y^2 = 16$
b) $x^2 + y^2 = 25$
c) $x^2 + y^2 = 17$
d) $x^2 + y^2 = 8$

25. **[Practice]** The equation of the straight line passing through $(2, 3)$ whose $y$-intercept is twice its non-zero $x$-intercept is:
a) $x + 2y = 8$
b) $2x + y = 7$
c) $2x - y = 1$
d) $x + y = 5$

26. **[Practice]** The three lines $x - y + 1 = 0$, $2x + y - 4 = 0$, and $kx - 3y + 5 = 0$ are concurrent when $k$ equals:
a) $1$
b) $2$
c) $-1$
d) $3$

27. **[Practice]** The distance between the parallel lines $5x - 12y + 6 = 0$ and $10x - 24y - 40 = 0$ is:
a) $1$
b) $\frac{23}{13}$
c) $2$
d) $\frac{46}{13}$

28. **[Practice]** The mirror image of the point $(2, -1)$ in the line $x + y - 3 = 0$ is:
a) $(1, 4)$
b) $(4, 1)$
c) $(3, 0)$
d) $(0, 3)$

29. **[Practice]** The radius of the circle $3x^2 + 3y^2 - 12x + 18y - 9 = 0$ is:
a) $2$
b) $3$
c) $4$
d) $\sqrt{10}$

30. **[Practice]** The equation of the circle concentric with $x^2 + y^2 - 4x + 6y - 1 = 0$ and passing through the point $(5, 1)$ is:
a) $x^2 + y^2 - 4x + 6y - 12 = 0$
b) $x^2 + y^2 - 4x + 6y - 25 = 0$
c) $x^2 + y^2 + 4x - 6y - 12 = 0$
d) $x^2 + y^2 - 4x + 6y + 12 = 0$

31. **[Practice]** The values of $m$ for which the line $y = mx + 5$ touches the circle $x^2 + y^2 = 5$ are:
a) $\pm 1$
b) $\pm \sqrt{5}$
c) $\pm 3$
d) $\pm 2$

32. **[Practice]** The length of the intercept cut off by the circle $x^2 + y^2 + 6x - 10y + 9 = 0$ on the $y$-axis is:
a) $4$
b) $8$
c) $6$
d) $10$

33. **[Practice]** The focus of the parabola $(y + 2)^2 = 12(x - 1)$ is:
a) $(1, -2)$
b) $(3, -2)$
c) $(4, -2)$
d) $(-2, -2)$

34. **[Practice]** The equation of the directrix of the parabola $x^2 = -8y$ is:
a) $y = 2$
b) $y = -2$
c) $x = 2$
d) $x = -2$

35. **[Practice]** If a point $P(x, y)$ on the parabola $y^2 = 8x$ has focal distance $10$, then the possible values of $y$ are:
a) $\pm 4$
b) $\pm 6$
c) $\pm 4\sqrt{5}$
d) $\pm 8$

36. **[Practice]** The line $y = 2x$ intersects the parabola $y^2 = 8x$ at the origin $O$ and at another point $P$. The length $OP$ is:
a) $4$
b) $2\sqrt{5}$
c) $5$
d) $4\sqrt{2}$

37. **[Practice]** If the length of the latus rectum of an ellipse is equal to half of its minor axis, then the eccentricity of the ellipse is:
a) $\frac{1}{2}$
b) $\frac{1}{\sqrt{2}}$
c) $\frac{\sqrt{3}}{2}$
d) $\frac{\sqrt{3}}{4}$

38. **[Practice]** The standard equation of the ellipse with foci $(\pm 3, 0)$ and major axis of length $10$ is:
a) $\frac{x^2}{25} + \frac{y^2}{16} = 1$
b) $\frac{x^2}{16} + \frac{y^2}{25} = 1$
c) $\frac{x^2}{25} + \frac{y^2}{9} = 1$
d) $\frac{x^2}{100} + \frac{y^2}{91} = 1$

39. **[Practice]** The length of the latus rectum of the hyperbola $16x^2 - 9y^2 = 144$ is:
a) $\frac{9}{2}$
b) $\frac{32}{3}$
c) $\frac{16}{3}$
d) $6$

40. **[Practice]** If the two asymptotes of the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ make an angle of $60^\circ$ with each other (enclosing the transverse axis), then its eccentricity is:
a) $\sqrt{2}$
b) $\sqrt{3}$
c) $2$
d) $\frac{2}{\sqrt{3}}$

### Answer Key (Unit-End Practice Set)

1. a
2. d
3. b
4. a
5. a
6. a
7. d
8. c
9. b
10. b
11. a
12. c
13. b
14. a
15. d
16. d
17. a
18. d
19. d
20. d
21. b
22. c
23. a
24. d
25. b
26. a
27. c
28. b
29. c
30. a
31. d
32. b
33. c
34. a
35. d
36. b
37. c
38. a
39. b
40. d

### Detailed Explanations (Unit-End Practice Set)

1. **a:** In any rhombus, diagonals $AC$ and $BD$ bisect each other, so $B + D = A + C$. Therefore $\alpha + \gamma = 1 + (-3) = -2$ and $\beta + \delta = 2 + (-6) = -4$. (Since slope of $AC$ is $2$ and the perpendicular diagonal $BD$ has slope $-\frac{1}{2} \neq 7$, $B$ and $D$ uniquely form a valid rhombus.) Thus $|\alpha + \beta + \gamma + \delta| = |-2 + (-4)| = 6$.
2. **d:** In an equilateral triangle, the orthocentre $O(0, 0)$ coincides with the centroid. Altitude $AD \perp BC$: line $BC$ is $x + 2\sqrt{2}y - 4 = 0$, so distance $OD = \frac{|-4|}{\sqrt{1 + 8}} = \frac{4}{3}$. Since $O$ divides $AD$ in the ratio $AO : OD = 2 : 1$, we have $AO = \frac{8}{3}$ and $AD = 4$. The normal vector to $BC$ pointing from $O$ toward $BC$ is $(1, 2\sqrt{2})$; vertex $A$ lies on the **opposite** side of $O$ along this line, so $(\alpha, \beta) = -\frac{8}{3} \cdot \frac{(1, 2\sqrt{2})}{3} = \left(-\frac{8}{9}, -\frac{16\sqrt{2}}{9}\right)$. Therefore $|\alpha + \sqrt{2}\beta| = \left|-\frac{8}{9} - \frac{32}{9}\right| = \frac{40}{9} = 4.\overline{4}$, whose greatest integer part is $4$.
3. **b:** Check the slopes of $4x - 7y + 10 = 0$ and $7x + 4y = 15$: $4(7) + (-7)(4) = 0$, so these two sides are **perpendicular**! The orthocentre of a right triangle is the right-angled vertex itself. Solve $4x - 7y = -10$ and $7x + 4y = 15$: multiply first by $4$ ($16x - 28y = -40$) and second by $7$ ($49x + 28y = 105$); add to get $65x = 65 \implies x = 1, y = 2$. So $H_1 = (1, 2)$. The second triangle ($x = 0, y = 0, x + y = 1$) is right-angled at the origin, so $H_2 = (0, 0)$. Distance $H_1 H_2 = \sqrt{1^2 + 2^2} = \sqrt{5}$.
4. **a:** Group terms without $\lambda$ and with $\lambda$: $(x + 2y - 5) + \lambda(3x + 7y - 17) = 0$. All lines pass through the intersection of $x + 2y = 5$ and $3x + 7y = 17$: multiply the first by $3$ ($3x + 6y = 15$) and subtract from the second to get $y = 2$, and $x = 1$. So $P = (1, 2)$. The line $L$ through $P$ farthest from the origin is perpendicular to $OP$ (slope of $OP$ is $2$, so slope of $L$ is $-\frac{1}{2}$): $y - 2 = -\frac{1}{2}(x - 1) \implies x + 2y - 5 = 0$. Distance of $(3, 6)$ from $L$: $d = \frac{|3 + 12 - 5|}{\sqrt{1 + 4}} = \frac{10}{\sqrt{5}} = 2\sqrt{5} \implies d^2 = 20$.
5. **a:** Find the image $(x', y')$ of $(-4, 5)$ in $x + 2y - 2 = 0$:
   $$\frac{x' + 4}{1} = \frac{y' - 5}{2} = -\frac{2(-4 + 10 - 2)}{1^2 + 2^2} = -\frac{8}{5}$$
   So $x' + 4 = -\frac{8}{5}$ and $y' = 5 - \frac{16}{5} = \frac{9}{5} \implies y' - 3 = -\frac{6}{5}$. Since $(x', y')$ lies on $(x + 4)^2 + (y - 3)^2 = r^2$: $r^2 = \left(-\frac{8}{5}\right)^2 + \left(-\frac{6}{5}\right)^2 = \frac{64 + 36}{25} = 4 \implies r = 2$.
6. **a:** Circle $C_1$ has diameter $10$ (radius $5$), passes through $(0, 0)$, and lies in the closed half-plane $x \ge 0$. That forces the $y$-axis to be tangent to $C_1$ at $(0, 0)$, so the centre of $C_1$ is $(5, 0)$ and its equation is $(x - 5)^2 + y^2 = 25$. Intersect with $y = x$: $x^2 - 10x + x^2 = 0 \implies 2x(x - 5) = 0 \implies (0, 0)$ and $(5, 5)$. Circle $C_2$ has these as diameter endpoints, so its centre is $\left(\frac{5}{2}, \frac{5}{2}\right)$. The chord through $P(2, 3)$ farthest from this centre is perpendicular to the radius joining $\left(\frac{5}{2}, \frac{5}{2}\right)$ and $(2, 3)$. Slope of radius $= \frac{3 - \frac{5}{2}}{2 - \frac{5}{2}} = -1$, so chord slope $= +1$. Equation: $y - 3 = 1(x - 2) \implies x - y + 1 = 0$. Comparing with $x + ay + b = 0$ gives $a = -1$ and $b = 1$, so $a - b = -2$.
7. **d:** Check the slopes from $(-1, 5)$ to $(0, 0)$ and $(4, 6)$: $m_1 = \frac{0 - 5}{0 - (-1)} = -5$ and $m_2 = \frac{6 - 5}{4 - (-1)} = \frac{1}{5}$. Since $m_1 m_2 = -1$, there is a right angle at $(-1, 5)$, so $(0, 0)$ and $(4, 6)$ are endpoints of a diameter! Circle equation: $x(x - 4) + y(y - 6) = 0 \implies x^2 + y^2 - 4x - 6y = 0$. Centre is $(2, 3)$, so $r^2 = 2^2 + 3^2 = 13$. Substitute $(k, 3k)$: $k^2 + 9k^2 - 4k - 18k = 0 \implies 10k^2 - 22k = 0$. Since the points are distinct ($k \neq 0$), $k = \frac{11}{5}$. Thus $10k + r^2 = 22 + 13 = 35$.
8. **c:** The perpendicular bisector of the chord joining $(4, 2)$ and $(0, 2)$ is the vertical line $x = 2$, which must pass through the centre of $C$. Substitute $x = 2$ into $3x + 2y + 2 = 0$: $6 + 2y + 2 = 0 \implies y = -4$. So centre is $O(2, -4)$. Radius squared: $r^2 = (4 - 2)^2 + (2 - (-4))^2 = 4 + 36 = 40$. Distance from $O(2, -4)$ to chord midpoint $M(1, 2)$: $d^2 = (2 - 1)^2 + (-4 - 2)^2 = 1 + 36 = 37$. Chord length $= 2\sqrt{r^2 - d^2} = 2\sqrt{40 - 37} = 2\sqrt{3}$.
9. **b:** A circle of radius $2$ in the second quadrant touching both axes has centre $C_1(-2, 2)$ and radius $r_1 = 2$. Distance to $C_2(2, 5)$ is $d = \sqrt{(2 - (-2))^2 + (5 - 2)^2} = \sqrt{16 + 9} = 5$. For intersection at exactly two distinct points: $|r - 2| < 5 < r + 2 \implies 3 < r < 7$. Hence $\alpha = 3$, $\beta = 7$, and $3\beta - 2\alpha = 21 - 6 = 15$.
10. **b:** Complete the square: $(x - 5)^2 + (y - 3)^2 = 25 + 9 - 30 = 4$. Centre is $O(5, 3)$ and radius is $r = 2$. For ANY square inscribed in this circle, $O$ is the midpoint of both diagonals, so $\sum_{i=1}^4 x_i = 4(5) = 20$, $\sum_{i=1}^4 y_i = 4(3) = 12$, and $\sum_{i=1}^4 \left[(x_i - 5)^2 + (y_i - 3)^2\right] = 4r^2 = 16$. Expanding: $\sum(x_i^2 + y_i^2) - 10(20) - 6(12) + 4(34) = 16 \implies \sum(x_i^2 + y_i^2) = 16 + 200 + 72 - 136 = 152$.
11. **a:** For $y^2 = 12x$, $a = 3$. Let $P(3t^2, 6t)$ and $A(h, 0)$ (with $t \neq 0$). Since $\angle OPA = 90^\circ$, $m_{OP} \cdot m_{PA} = -1 \implies \frac{6t}{3t^2} \cdot \frac{-6t}{h - 3t^2} = -1 \implies \frac{-12}{h - 3t^2} = -1 \implies h = 3t^2 + 12$. (For $t = 0$, $P = O$ does not form a triangle.) Centroid $G(X, Y) = \left(\frac{0 + 3t^2 + 3t^2 + 12}{3}, \frac{0 + 6t + 0}{3}\right) = (2t^2 + 4, 2t)$. Eliminate $t = \frac{Y}{2}$: $X = 2\left(\frac{Y^2}{4}\right) + 4 = \frac{Y^2}{2} + 4 \implies Y^2 - 2X + 8 = 0$. Locus: $y^2 - 2x + 8 = 0$.
12. **c:** Take any point $Q(t^2, 2t)$ on $y^2 = 4x$. Midpoint $P$ of $OQ$ is $\left(\frac{t^2}{2}, t\right)$ (which traces $S : y^2 = 2x$). Now let $R(h, k)$ divide $OP$ internally in the ratio $3 : 1$: $h = \frac{3\left(\frac{t^2}{2}\right) + 1(0)}{4} = \frac{3t^2}{8}$ and $k = \frac{3t + 0}{4} = \frac{3t}{4}$. Substitute $t = \frac{4k}{3}$ into $h$: $h = \frac{3}{8} \cdot \frac{16k^2}{9} = \frac{2k^2}{3} \implies 2k^2 = 3h$. Locus: $2y^2 = 3x$.
13. **b:** Reflect an arbitrary point $(x, y)$ in the line $x - y - 1 = 0$:
    $$\frac{x' - x}{1} = \frac{y' - y}{-1} = -\frac{2(x - y - 1)}{1^2 + (-1)^2} = -(x - y - 1) = y - x + 1$$
    So $x' = y + 1$ and $y' = x - 1$, giving $x = y' + 1$ and $y = x' - 1$. Substitute into $x^2 = 4y$: $(y' + 1)^2 = 4(x' - 1)$, i.e., $(y + 1)^2 = 4(x - 1)$. Comparing with $(y + a)^2 = b(x - c)$ gives $a = 1, b = 4, c = 1$, so $a + b + c = 6$.
14. **a:** For $y^2 = 8x$, $a = 2$, so focus $A = (2, 0)$. Write $B(2t_1^2, 4t_1)$ and $C(2t_2^2, 4t_2)$. From the centroid $\left(\frac{7}{3}, \frac{4}{3}\right)$:
    $$\frac{2 + 2t_1^2 + 2t_2^2}{3} = \frac{7}{3} \implies t_1^2 + t_2^2 = \frac{5}{2}, \qquad \frac{4(t_1 + t_2)}{3} = \frac{4}{3} \implies t_1 + t_2 = 1$$
    Hence $2t_1 t_2 = (t_1 + t_2)^2 - (t_1^2 + t_2^2) = 1 - \frac{5}{2} = -\frac{3}{2}$, so $(t_1 - t_2)^2 = (t_1^2 + t_2^2) - 2t_1 t_2 = \frac{5}{2} + \frac{3}{2} = 4$. Therefore:
    $$(BC)^2 = 4(t_1^2 - t_2^2)^2 + 16(t_1 - t_2)^2 = 4(t_1 - t_2)^2\left[(t_1 + t_2)^2 + 4\right] = 4(4)(1 + 4) = 80$$
15. **d:** Complete the square: $f(t) = -t^2 + 2t - \frac{3}{4} = -(t - 1)^2 + 1 - \frac{3}{4} = \frac{1}{4} - (t - 1)^2$. Its maximum value is $\frac{1}{4}$, so $e = \frac{1}{4}$. Then $b^2 = a^2(1 - e^2) = a^2\left(1 - \frac{1}{16}\right) = \frac{15}{16}a^2$. Given LR $= \frac{2b^2}{a} = 30 \implies \frac{15}{8}a = 30 \implies a = 16$. So $a^2 = 256$ and $b^2 = \frac{15}{16}(256) = 240$. Therefore $a^2 + b^2 = 256 + 240 = 496$.
16. **d:** For $\frac{x^2}{18} + \frac{y^2}{9} = 1$, $a^2 = 18$, $b^2 = 9$, and $e^2 = 1 - \frac{9}{18} = \frac{1}{2}$. For any point $P(x, y)$ on the ellipse, $SP \cdot S'P = (a - ex)(a + ex) = a^2 - e^2 x^2 = 18 - \frac{x^2}{2}$. Since $0 \le x^2 \le 18$, the maximum value is $18$ (at $x = 0$) and the minimum value is $18 - 9 = 9$ (at $x^2 = 18$). Sum $= 9 + 18 = 27$.
17. **a:** The diameter $AB$ lies on $2x + 3y - k = 0$, so the centre of the circle must lie on this line. From $x^2 + y^2 - 3x - 2y = 0$, the centre is $\left(\frac{3}{2}, 1\right)$. Substitute: $2\left(\frac{3}{2}\right) + 3(1) - k = 0 \implies k = 6$. The ellipse becomes $x^2 + 9y^2 = 36 \implies \frac{x^2}{36} + \frac{y^2}{4} = 1$, with $a = 6$ and $b = 2$. Latus rectum $= \frac{2b^2}{a} = \frac{2(4)}{6} = \frac{4}{3}$, so $m = 4, n = 3$ (coprime). Thus $2m + n = 8 + 3 = 11$.
18. **d:** Substitute $y = \frac{1 - \alpha x}{2}$ into $x^2 - 9y^2 = 9$: $4x^2 - 9(1 - 2\alpha x + \alpha^2 x^2) = 36 \implies (4 - 9\alpha^2)x^2 + 18\alpha x - 45 = 0$. If $4 - 9\alpha^2 = 0$, the linear equation still has a root (so it meets the hyperbola). For no real intersection, require $D < 0$: $(18\alpha)^2 - 4(4 - 9\alpha^2)(-45) < 0 \implies 324\alpha^2 + 180(4 - 9\alpha^2) < 0 \implies 720 - 1296\alpha^2 < 0 \implies \alpha^2 > \frac{720}{1296} = \frac{5}{9} \approx 0.556$. Check the options squared: $0.5^2 = 0.25$, $0.6^2 = 0.36$, $0.7^2 = 0.49$, $0.8^2 = 0.64 > 0.556$. Only $\alpha = 0.8$ satisfies the condition.
19. **d:** Here $a^2 = 4$ and $e = \sqrt{3}$, so $e^2 = 1 + \frac{b^2}{4} = 3 \implies b^2 = 8$. By symmetry, let $P(x_0, y_0)$ and $Q(x_0, -y_0)$ with $y_0 > 0$. Since $\triangle OPQ$ is equilateral, $OP = PQ \implies x_0^2 + y_0^2 = (2y_0)^2 = 4y_0^2 \implies x_0^2 = 3y_0^2$. Substitute into the hyperbola: $\frac{3y_0^2}{4} - \frac{y_0^2}{8} = 1 \implies \frac{5y_0^2}{8} = 1 \implies y_0^2 = \frac{8}{5}$. Area of equilateral $\triangle OPQ = \frac{\sqrt{3}}{4}(2y_0)^2 = \sqrt{3}y_0^2 = \frac{8\sqrt{3}}{5}$.
20. **d:** For ellipse $E$: $a_E^2 = 100$, $b_E^2 = 75$, so $c = \sqrt{100 - 75} = 5$ and $e_E = \frac{5}{10} = \frac{1}{2}$. For hyperbola $H$: $e_H = \frac{1}{e_E} = 2$ and $a_H e_H = c = 5 \implies a_H = \frac{5}{2}$, so transverse axis $\alpha = 2a_H = 5$. Then $b_H^2 = a_H^2(e_H^2 - 1) = \frac{25}{4}(4 - 1) = \frac{75}{4}$, so conjugate axis $\beta = 2b_H = 5\sqrt{3}$. Therefore $3\alpha^2 + 2\beta^2 = 3(25) + 2(75) = 75 + 150 = 225$.
21. **b:** $(k - 2)^2 + (5 - (-3))^2 = 10^2 \implies (k - 2)^2 + 64 = 100 \implies (k - 2)^2 = 36 \implies k - 2 = \pm 6 \implies k = 8$ or $k = -4$. Sum $= 8 + (-4) = 4$.
22. **c:** External division formula ($m = 3, n = 1$): $x = \frac{3(-1) - 1(3)}{3 - 1} = \frac{-6}{2} = -3$ and $y = \frac{3(6) - 1(-2)}{3 - 1} = \frac{20}{2} = 10$. Point is $(-3, 10)$.
23. **a:** Let the third vertex be $(x_3, y_3)$. Then $\frac{1 + 5 + x_3}{3} = 3 \implies x_3 = 3$, and $\frac{2 + 7 + y_3}{3} = 4 \implies y_3 = 3$. Vertex is $(3, 3)$.
24. **d:** Let $P = (h, k)$. Then $[(h + 3)^2 + k^2] + [(h - 3)^2 + k^2] = 34 \implies 2h^2 + 2k^2 + 18 = 34 \implies 2(h^2 + k^2) = 16 \implies h^2 + k^2 = 8$. Locus: $x^2 + y^2 = 8$.
25. **b:** Let $x$-intercept $= a$ ($a \neq 0$) and $y$-intercept $= 2a$. Intercept form: $\frac{x}{a} + \frac{y}{2a} = 1 \implies 2x + y = 2a$. Plug $(2, 3)$: $2(2) + 3 = 7 = 2a$. Equation: $2x + y = 7$.
26. **a:** Add $x - y + 1 = 0$ and $2x + y - 4 = 0$: $3x - 3 = 0 \implies x = 1$, and $y = 2$. Substitute $(1, 2)$ into $kx - 3y + 5 = 0$: $k - 6 + 5 = 0 \implies k = 1$.
27. **c:** Divide the second equation by $2$ to match coefficients: $5x - 12y - 20 = 0$. Distance $= \frac{|6 - (-20)|}{\sqrt{5^2 + (-12)^2}} = \frac{26}{13} = 2$.
28. **b:** Image formula: $\frac{x' - 2}{1} = \frac{y' - (-1)}{1} = -\frac{2(2 + (-1) - 3)}{1^2 + 1^2} = -\frac{2(-2)}{2} = 2$. So $x' = 4$ and $y' = 1$, giving $(4, 1)$.
29. **c:** Divide by $3$: $x^2 + y^2 - 4x + 6y - 3 = 0$. Here $g = -2, f = 3, c = -3$, so $r = \sqrt{4 + 9 - (-3)} = \sqrt{16} = 4$.
30. **a:** Concentric circle shares the same centre $(2, -3)$. Radius squared $= (5 - 2)^2 + (1 - (-3))^2 = 9 + 16 = 25$. Equation: $(x - 2)^2 + (y + 3)^2 = 25 \implies x^2 + y^2 - 4x + 6y - 12 = 0$.
31. **d:** Tangency condition for $y = mx + c$ and $x^2 + y^2 = r^2$ is $c^2 = r^2(1 + m^2)$: $5^2 = 5(1 + m^2) \implies 5 = 1 + m^2 \implies m^2 = 4 \implies m = \pm 2$.
32. **b:** Here $f = -5$ and $c = 9$. Length of $y$-intercept $= 2\sqrt{f^2 - c} = 2\sqrt{25 - 9} = 2(4) = 8$.
33. **c:** Compare $(y + 2)^2 = 12(x - 1)$ with $(y - k)^2 = 4a(x - h)$: vertex $(1, -2)$, $a = 3$, opening right. Focus $= (h + a, k) = (1 + 3, -2) = (4, -2)$.
34. **a:** Compare $x^2 = -8y$ with $x^2 = -4ay$: $a = 2$, opening downward. Directrix is $y = a = 2$.
35. **d:** For $y^2 = 8x$, $a = 2$. Focal distance $= x + a = 10 \implies x + 2 = 10 \implies x = 8$. Then $y^2 = 8(8) = 64 \implies y = \pm 8$.
36. **b:** Substitute $y = 2x$ into $y^2 = 8x$: $4x^2 = 8x \implies 4x(x - 2) = 0 \implies x = 0$ or $x = 2$. At $x = 2$, $y = 4$, so $P = (2, 4)$. Distance $OP = \sqrt{2^2 + 4^2} = \sqrt{20} = 2\sqrt{5}$.
37. **c:** Given $\frac{2b^2}{a} = \frac{1}{2}(2b) = b \implies \frac{b}{a} = \frac{1}{2}$. Therefore $e = \sqrt{1 - \frac{b^2}{a^2}} = \sqrt{1 - \frac{1}{4}} = \frac{\sqrt{3}}{2}$.
38. **a:** Foci $(\pm 3, 0)$ give $c = 3$ along the $x$-axis; major axis $2a = 10 \implies a = 5$. Then $b^2 = a^2 - c^2 = 25 - 9 = 16$. Equation: $\frac{x^2}{25} + \frac{y^2}{16} = 1$.
39. **b:** Divide by $144$: $\frac{x^2}{9} - \frac{y^2}{16} = 1$. Here $a = 3$ and $b^2 = 16$. Latus rectum $= \frac{2b^2}{a} = \frac{2(16)}{3} = \frac{32}{3}$.
40. **d:** The asymptotes $y = \pm \frac{b}{a}x$ are symmetric about the $x$-axis, so each makes angle $30^\circ$ with the positive $x$-axis. Thus $\frac{b}{a} = \tan 30^\circ = \frac{1}{\sqrt{3}}$, and $e = \sqrt{1 + \frac{b^2}{a^2}} = \sqrt{1 + \frac{1}{3}} = \sqrt{\frac{4}{3}} = \frac{2}{\sqrt{3}}$.
