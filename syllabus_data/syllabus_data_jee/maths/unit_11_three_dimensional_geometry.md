# Unit 11: Three Dimensional Geometry (Sequence 13 of 14 — Official Unit 11)

*(Prerequisite Note: This unit builds directly from everyday room corners and Class 10 Coordinate Geometry—no prior Class 11 or Class 12 background is assumed! Every 3D formula, dot product, and cross product used in this unit is introduced gently and step by step right where you need it, with zero skipped steps.)*

## Complete List of JEE Main Topics in Unit 11

- Coordinates of a point in space
- The distance between two points
- Section formula
- Direction ratios and direction cosines
- Angle between two intersecting lines
- Equation of a line in space (vector and Cartesian forms)
- Skew lines, the shortest distance between them, and its equation

*(Note: Strictly following the updated JEE Main 2024–2027 syllabus, **Planes are excluded** from this unit. All concepts, solved examples, conceptual drills, practice questions, and previous-year questions focus solely on points, lines, direction cosines/ratios, angles, distances, feet/images, and skew lines. These official syllabus items are organized into 5 clear, progressive topics: Topic 11.1 through Topic 11.5.)*

---

## Topic 11.1: Coordinates of a Point in 3D Space, Octants, Distance Formula & Section Formula

### Full Detailed Explanation

#### Everyday Intuition
In Class 10, you located a dot on a flat sheet of notebook paper using just **two numbers**: $(x, y)$ — how far right/left you walk, and how far forward/backward you walk. That works for a flat map, because everything lies on the floor.

Now look at a **mosquito hovering inside your bedroom**! If you only tell your friend "walk $3\text{ m}$ east from the corner and $4\text{ m}$ north," your friend still does not know whether the mosquito is hovering near the floor or up near the ceiling fan! You need a **third number**: height ($z$).

So choose one bottom corner of the room as your starting point — the **origin** $O(0, 0, 0)$. The two meeting edges along the floor are the **$x$-axis** and **$y$-axis**, and the vertical edge going up along the wall corner is the **$z$-axis**. All three edges meet each other at right angles ($90^\circ$). To reach any point $P(x, y, z)$ in space, you take three straight steps starting from $O$:
- $x$ steps along the $x$-axis (forward if $+$, backward if $-$),
- $y$ steps parallel to the $y$-axis (right if $+$, left if $-$),
- $z$ steps parallel to the $z$-axis (up if $+$, down if $-$).

And just as two perpendicular lines split a flat sheet into $4$ **quadrants**, extending the floor and two perpendicular walls indefinitely in both positive and negative directions splits all of 3D space into **$8$ rooms (regions)** called **octants**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 270" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="3D Coordinate Axes, Room Box Geometry for Distance Formula, and Point P(x, y, z)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax-u11t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="ab-u11t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="258" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">3D Room Box: Locating P(x, y, z) &amp; Double Pythagoras for Distance OP</text>

  <!-- Axes from Origin O(145, 195) -->
  <line x1="145" y1="195" x2="145" y2="52" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t1)"/>
  <line x1="145" y1="195" x2="345" y2="195" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t1)"/>
  <line x1="145" y1="195" x2="62" y2="246" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t1)"/>
  <text x="152" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+Z (Height)</text>
  <text x="348" y="199" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+Y</text>
  <text x="48" y="252" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+X</text>

  <!-- Cuboid representing (x=forward, y=right, z=up) -->
  <!-- A = (x,0,0) = (98, 224), B = (0,y,0) = (275, 195), M = (x,y,0) = (228, 224) -->
  <!-- P = (x,y,z) = (228, 108), C = (0,0,z) = (145, 79), D = (x,0,z) = (98, 108), E = (0,y,z) = (275, 79) -->
  <polygon points="145,195 275,195 228,224 98,224" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="98" y1="224" x2="98" y2="108" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="275" y1="195" x2="275" y2="79" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="145" y1="79" x2="98" y2="108" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="145" y1="79" x2="275" y2="79" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="98" y1="108" x2="228" y2="108" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="275" y1="79" x2="228" y2="108" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>

  <!-- Triangle 1 on floor: O-A-M -->
  <line x1="145" y1="195" x2="228" y2="224" stroke="#0F9D58" stroke-width="2"/>
  <text x="190" y="205" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">√(x²+y²)</text>
  <text x="115" y="209" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">x</text>
  <text x="163" y="236" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">y</text>

  <!-- Vertical height M to P -->
  <line x1="228" y1="224" x2="228" y2="108" stroke="#DC2626" stroke-width="2"/>
  <text x="234" y="168" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">z</text>

  <!-- Right angle mark at M -->
  <polyline points="218,220 218,210 228,214" fill="none" stroke="#DC2626" stroke-width="1.3"/>

  <!-- Space diagonal OP -->
  <line x1="145" y1="195" x2="225" y2="111" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ab-u11t1)"/>
  <text x="165" y="138" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">OP = √(x²+y²+z²)</text>

  <!-- Points -->
  <circle cx="145" cy="195" r="4" fill="currentColor"/>
  <text x="122" y="191" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">O(0,0,0)</text>
  <circle cx="228" cy="224" r="3.5" fill="#0F9D58"/>
  <text x="233" y="236" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">M(x,y,0)</text>
  <circle cx="228" cy="108" r="4.5" fill="#2563EB"/>
  <text x="234" y="106" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">P(x,y,z)</text>

  <!-- Right panel summary cards -->
  <rect x="382" y="48" width="234" height="60" rx="7" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="394" y="67" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">Step 1: Floor Right Triangle △OAM</text>
  <text x="394" y="84" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">By Class 10 Pythagoras on floor:</text>
  <text x="394" y="99" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" fill="currentColor">OM² = x² + y²</text>

  <rect x="382" y="118" width="234" height="60" rx="7" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.2"/>
  <text x="394" y="137" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">Step 2: Vertical Triangle △OMP</text>
  <text x="394" y="154" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">Height MP = z is perpendicular to OM:</text>
  <text x="394" y="169" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" fill="currentColor">OP² = OM² + MP² = x² + y² + z²</text>

  <rect x="382" y="188" width="234" height="62" rx="7" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.2"/>
  <text x="394" y="207" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">Distance to Coordinate Axes</text>
  <text x="394" y="223" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">From x-axis (keep y, z): √(y² + z²)</text>
  <text x="394" y="238" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">From y-axis: √(x²+z²) | From z-axis: √(x²+y²)</text>
</svg>

1. **Axes, Origin & Coordinates:**
   - Three mutually perpendicular number lines intersecting at the **origin** $O(0, 0, 0)$ form a **right-handed** 3D coordinate system: if you curl the fingers of your right hand from the $+x$-axis toward the $+y$-axis, your thumb points along the $+z$-axis.
   - Any point $P$ is written as an ordered triple $(x, y, z)$, where:
     - $x$ is the signed distance along the $x$-axis direction (measured from the $yz$-surface, where $x = 0$),
     - $y$ is the signed distance along the $y$-axis direction (measured from the $zx$-surface, where $y = 0$),
     - $z$ is the signed distance along the $z$-axis direction (measured from the $xy$-surface, where $z = 0$).
   - **Special points:**
     - On the **$x$-axis**: $y = 0$ and $z = 0$, so points look like $(a, 0, 0)$.
     - On the **$y$-axis**: $x = 0$ and $z = 0$, so points look like $(0, b, 0)$.
     - On the **$z$-axis**: $x = 0$ and $y = 0$, so points look like $(0, 0, c)$.
     - On the **floor ($xy$-surface)**: $z = 0$, so points look like $(x, y, 0)$.
     - On the **side wall ($yz$-surface)**: $x = 0$, so points look like $(0, y, z)$.
     - On the **front wall ($zx$-surface)**: $y = 0$, so points look like $(x, 0, z)$.

2. **The Eight Octants (Sign Patterns):**
   Each coordinate can be $+$ or $-$, giving $2 \times 2 \times 2 = 8$ sign combinations (just like the $4$ quadrants in 2D):
   - **Octant I:** $(+, +, +)$
   - **Octant II:** $(-, +, +)$
   - **Octant III:** $(-, -, +)$
   - **Octant IV:** $(+, -, +)$
   - **Octant V:** $(+, +, -)$
   - **Octant VI:** $(-, +, -)$
   - **Octant VII:** $(-, -, -)$
   - **Octant VIII:** $(+, -, -)$
   *(Easy memory rule: Octants I–IV repeat the exact 2D quadrant signs $(+,+), (-,+), (-,-), (+,-)$ with **$z > 0$** (above the floor); Octants V–VIII repeat the same four $(x, y)$ signs with **$z < 0$** (below the floor)!)*

3. **Distance Formula (Double Pythagoras!):**
   - Look at the room box above. Start at $O(0, 0, 0)$, drop a plumb line straight down from $P(x, y, z)$ to the floor point $M(x, y, 0)$.
   - On the floor, $\triangle OAM$ is right-angled, so by Class 10 Pythagoras: $OM^2 = x^2 + y^2$.
   - The vertical stick $MP$ of length $\lvert z \rvert$ stands straight up at $90^\circ$ to the floor, so $\triangle OMP$ is right-angled at $M$. Applying Pythagoras again:
     $$OP^2 = OM^2 + MP^2 = x^2 + y^2 + z^2 \implies OP = \sqrt{x^2 + y^2 + z^2}$$
   - Now place the box corner at $A(x_1, y_1, z_1)$ and the opposite corner at $B(x_2, y_2, z_2)$. The three box edge lengths are $\lvert x_2 - x_1 \rvert$, $\lvert y_2 - y_1 \rvert$, and $\lvert z_2 - z_1 \rvert$. So:
     $$AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$$
   - **Distance of $P(x, y, z)$ from each coordinate axis:** The closest point on the $x$-axis to $P(x, y, z)$ is $(x, 0, 0)$ (keep $x$, zero out the rest!). Using the distance formula:
     $$\text{Distance from } x\text{-axis} = \sqrt{(x - x)^2 + (y - 0)^2 + (z - 0)^2} = \sqrt{y^2 + z^2}$$
     Similarly, distance from the $y$-axis is $\sqrt{x^2 + z^2}$, and distance from the $z$-axis is $\sqrt{x^2 + y^2}$.

4. **Section Formula (Exact Same Pattern as Class 10!):**
   Suppose $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ are two points, and a point $P(x, y, z)$ lies on the line $AB$ dividing segment $AB$ in the ratio $m : n$ (so $AP : PB = m : n$, with $m, n > 0$).
   Drop vertical perpendiculars to the floor and onto the axes. By Class 10 **similar triangles**, each coordinate $(x, y, z)$ gets divided in the exact same ratio $m : n$ independently!
   - **Internal division** ($P$ lies strictly between $A$ and $B$):
     $$P = \left(\frac{mx_2 + nx_1}{m + n},\ \frac{my_2 + ny_1}{m + n},\ \frac{mz_2 + nz_1}{m + n}\right)$$
     *(Cross-multiply rule: $m$ multiplies the **far** point $B$, and $n$ multiplies the **far** point $A$!)*
   - **External division** ($P$ lies on the line $AB$ outside segment $AB$, so $m \neq n$):
     $$P = \left(\frac{mx_2 - nx_1}{m - n},\ \frac{my_2 - ny_1}{m - n},\ \frac{mz_2 - nz_1}{m - n}\right)$$
   - **Midpoint** ($m = n = 1$):
     $$M = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2},\ \frac{z_1 + z_2}{2}\right)$$
   - **Centroid of a triangle $\triangle ABC$** (where the three medians meet, dividing each median in the ratio $2 : 1$ from the vertex to the opposite midpoint):
     $$G = \left(\frac{x_1 + x_2 + x_3}{3},\ \frac{y_1 + y_2 + y_3}{3},\ \frac{z_1 + z_2 + z_3}{3}\right)$$
   - **Quick Collinearity Check:** Three points $A, B, C$ lie on one straight line iff the sum of the two smaller distances equals the largest distance (e.g., $AB + BC = AC$).

5. **Two Handy Vector-Free Reminders (Used in JEE Main 2024–2026 Questions):**
   - **Position vector** of $P(x, y, z)$ is simply the arrow $\vec{OP} = x\hat{i} + y\hat{j} + z\hat{k}$ from the origin to $P$. Its length is $\lvert \vec{OP} \rvert = \sqrt{x^2 + y^2 + z^2}$.
   - **Dot product** of $\vec{u} = (u_1, u_2, u_3)$ and $\vec{v} = (v_1, v_2, v_3)$ is the single number $\vec{u} \cdot \vec{v} = u_1v_1 + u_2v_2 + u_3v_3$. It equals $0$ iff $\vec{u} \perp \vec{v}$.
   - **Cross product** magnitude is $\lvert \vec{u} \times \vec{v} \rvert$, where $\vec{u} \times \vec{v} = (u_2v_3 - u_3v_2,\ u_3v_1 - u_1v_3,\ u_1v_2 - u_2v_1)$.
   - **Internal Angle Bisector Theorem (from Class 10!):** In $\triangle ABC$, the internal bisector of $\angle BAC$ meets side $BC$ at point $D$ such that:
     $$\frac{BD}{DC} = \frac{AB}{AC}$$
     So $D$ divides $BC$ internally in the ratio $AB : AC$! (And if $AB = AC$, $D$ is simply the midpoint of $BC$!)

#### Formulas, Symbols & Conditions
- Distance between $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$:
$$AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$$
- Distance from origin $O(0, 0, 0)$ to $P(x, y, z)$:
$$OP = \sqrt{x^2 + y^2 + z^2}$$
- Perpendicular distance from $P(x, y, z)$ to the coordinate axes:
$$d(P, x\text{-axis}) = \sqrt{y^2 + z^2}, \qquad d(P, y\text{-axis}) = \sqrt{x^2 + z^2}, \qquad d(P, z\text{-axis}) = \sqrt{x^2 + y^2}$$
- Internal division of $AB$ by $P$ in ratio $m : n$ ($m, n > 0$):
$$P = \left(\frac{mx_2 + nx_1}{m + n},\ \frac{my_2 + ny_1}{m + n},\ \frac{mz_2 + nz_1}{m + n}\right)$$
- External division of $AB$ by $P$ in ratio $m : n$ ($m \neq n$):
$$P = \left(\frac{mx_2 - nx_1}{m - n},\ \frac{my_2 - ny_1}{m - n},\ \frac{mz_2 - nz_1}{m - n}\right)$$
- Variable ratio trick ($k : 1$, where $k > 0$ means internal and $k < 0, k \neq -1$ means external):
$$P = \left(\frac{kx_2 + x_1}{k + 1},\ \frac{ky_2 + y_1}{k + 1},\ \frac{kz_2 + z_1}{k + 1}\right)$$
- Midpoint of $AB$ and centroid of $\triangle ABC$:
$$M = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2},\ \frac{z_1 + z_2}{2}\right), \qquad G = \left(\frac{x_1 + x_2 + x_3}{3},\ \frac{y_1 + y_2 + y_3}{3},\ \frac{z_1 + z_2 + z_3}{3}\right)$$
- Centroid of a tetrahedron with vertices $A, B, C, D$:
$$G_{\text{tet}} = \left(\frac{x_1 + x_2 + x_3 + x_4}{4},\ \frac{y_1 + y_2 + y_3 + y_4}{4},\ \frac{z_1 + z_2 + z_3 + z_4}{4}\right)$$
- Note: Using $k : 1$ automatically handles **both** internal and external division with a single formula—never forget to check the sign of $k$!

#### Common Mistakes & Traps
- **Trap 1 (Distance from $x$-axis equals $\lvert x \rvert$):** WRONG! People confuse distance from the $yz$-surface ($\lvert x \rvert$) with distance from the **$x$-axis** ($\sqrt{y^2 + z^2}$). Remember: drop the coordinate of the axis you are measuring to!
- **Trap 2 (Swapping $m$ and $n$ in section formula):** If $AP : PB = 2 : 3$, then $P$ is **closer to $A$**, so $A$ gets the larger weight ($3$) and $B$ gets the smaller weight ($2$). Always sanity-check which endpoint $P$ is closer to!
- **Trap 3 (Mixing up Octant numbers):** Octant IV is $(+, -, +)$ (above the floor), while Octant VI is $(-, +, -)$ (below the floor). Always recall: I–IV have $z > 0$; V–VIII have $z < 0$.
- **Trap 4 (Forgetting to check ratio sign for "line segment" vs "line"):** "Divides segment $AB$" means internal ($k > 0$). "Lies on line $AB$" can be external ($k < 0$).
- **Trap 5 (Triangle type check by squares):** Always compare **squares** of side lengths ($a^2 + b^2 = c^2$ for right-angled) to avoid rounding errors with square roots.

#### JEE Main Speed Shortcuts
- **Centroid split with midpoint:** If $M$ is the midpoint of $PQ$, you don't need $P$ and $Q$ separately! Since $x_P + x_Q = 2x_M$, the centroid of $\triangle PQR$ is simply $G = \frac{2M + R}{3}$.
- **Equilateral triangle shortcut:** In an equilateral triangle, the **orthocenter, centroid, circumcenter, and incenter are all the exact same point** $G = \frac{A + B + C}{3}$! And the distance from $G$ to each side equals $\frac{\text{side}}{2\sqrt{3}}$.
- **Parallelogram 4th vertex trick:** For parallelogram $ABCD$ (in order!), diagonals bisect each other, so $A + C = B + D \implies D = A + C - B$. No slopes or distances needed!
- **Coordinate-axis projection rule:** To project $P(x, y, z)$ onto the $x$-axis, simply erase $y$ and $z$: you get $(x, 0, 0)$.

---

### Solved Examples (Topic 11.1)

#### Example 1 (Basic Foundation)
**Question:** Identify the octant of each point: (i) $P(-3, 4, 5)$, (ii) $Q(2, -1, -7)$, (iii) $R(-2, -5, -3)$, and find the distance of $P(-3, 4, 5)$ from the $y$-axis.
**Solution:**
- Step 1: Check the sign pattern of $P(-3, 4, 5)$: $(-, +, +)$. Since $z > 0$ and $(x, y) = (-, +)$ is Quadrant II, $P$ lies in **Octant II**.
- Step 2: Check $Q(2, -1, -7)$: $(+, -, -)$. Since $z < 0$ and $(x, y) = (+, -)$ is Quadrant IV, $Q$ lies in **Octant VIII**.
- Step 3: Check $R(-2, -5, -3)$: $(-, -, -)$. Since $z < 0$ and $(x, y) = (-, -)$ is Quadrant III, $R$ lies in **Octant VII**.
- Step 4: Distance of $P(-3, 4, 5)$ from the $y$-axis drops the $y$-coordinate:
  $$d = \sqrt{x^2 + z^2} = \sqrt{(-3)^2 + 5^2} = \sqrt{9 + 25} = \sqrt{34}$$

#### Example 2 (Basic Foundation)
**Question:** Show that the points $A(1, 2, 3)$, $B(2, 3, 1)$, and $C(3, 1, 2)$ form an equilateral triangle, and find its centroid.
**Solution:**
- Step 1: Compute $AB^2 = (2 - 1)^2 + (3 - 2)^2 + (1 - 3)^2 = 1 + 1 + 4 = 6$.
- Step 2: Compute $BC^2 = (3 - 2)^2 + (1 - 3)^2 + (2 - 1)^2 = 1 + 4 + 1 = 6$.
- Step 3: Compute $CA^2 = (1 - 3)^2 + (2 - 1)^2 + (3 - 2)^2 = 4 + 1 + 1 = 6$.
- Step 4: Since $AB = BC = CA = \sqrt{6}$, $\triangle ABC$ is **equilateral**.
- Step 5: Centroid $G = \left(\frac{1 + 2 + 3}{3},\ \frac{2 + 3 + 1}{3},\ \frac{3 + 1 + 2}{3}\right) = (2, 2, 2)$.

#### Example 3 (Application)
**Question:** Find the coordinates of the point $P$ that divides the line segment joining $A(2, -3, 4)$ and $B(7, 2, -6)$ (i) internally in the ratio $2 : 3$, and (ii) externally in the ratio $2 : 3$.
**Solution:**
- Step 1: Internal division ($m = 2, n = 3$, closer to $A$ so $A$ gets weight $3$ and $B$ gets weight $2$):
  $$P_{\text{int}} = \left(\frac{2(7) + 3(2)}{2 + 3},\ \frac{2(2) + 3(-3)}{2 + 3},\ \frac{2(-6) + 3(4)}{2 + 3}\right) = \left(\frac{20}{5},\ \frac{-5}{5},\ \frac{0}{5}\right) = (4, -1, 0)$$
- Step 2: External division ($m = 2, n = 3$, denominator $m - n = -1$):
  $$P_{\text{ext}} = \left(\frac{2(7) - 3(2)}{2 - 3},\ \frac{2(2) - 3(-3)}{2 - 3},\ \frac{2(-6) - 3(4)}{2 - 3}\right) = \left(\frac{8}{-1},\ \frac{13}{-1},\ \frac{-24}{-1}\right) = (-8, -13, 24)$$

#### Example 4 (Application)
**Question:** Find the ratio in which the $xy$-surface ($z = 0$) divides the line segment joining $A(3, 5, -4)$ and $B(1, -2, 6)$, and find the coordinates of the dividing point.
**Solution:**
- Step 1: Let the point $P$ divide $AB$ in the ratio $k : 1$.
- Step 2: Its $z$-coordinate is $z_P = \frac{k(6) + 1(-4)}{k + 1} = \frac{6k - 4}{k + 1}$.
- Step 3: Since $P$ lies on the $xy$-surface, $z_P = 0 \implies 6k - 4 = 0 \implies k = \frac{2}{3}$. Since $k > 0$, the division is **internal** in the ratio $2 : 3$.
- Step 4: Substitute $k = \frac{2}{3}$ (or $m = 2, n = 3$):
  $$x_P = \frac{2(1) + 3(3)}{5} = \frac{11}{5}, \qquad y_P = \frac{2(-2) + 3(5)}{5} = \frac{11}{5}, \qquad z_P = 0$$
  So $P = \left(\frac{11}{5}, \frac{11}{5}, 0\right)$.

#### Example 5 (JEE Main Entrance Level)
**Question:** In a triangle $PQR$, the vertices are $P(2, 0, 1)$, $Q(2, 4, 1)$, and $R(-1, 3, 1)$. Find the length of the internal angle bisector $PD$ meeting side $QR$ at $D$.
**Solution:**
- Step 1: Compute side lengths adjacent to angle $P$:
  $$PQ = \sqrt{(2 - 2)^2 + (4 - 0)^2 + (1 - 1)^2} = \sqrt{16} = 4$$
  $$PR = \sqrt{(-1 - 2)^2 + (3 - 0)^2 + (1 - 1)^2} = \sqrt{9 + 9} = 3\sqrt{2}$$
- Step 2: By the Angle Bisector Theorem, $D$ divides $QR$ internally in the ratio $PQ : PR = 4 : 3\sqrt{2}$.
  *(To keep arithmetic tidy, notice we can divide both terms by $\sqrt{2}$: ratio $2\sqrt{2} : 3$.)*
- Step 3: Alternatively, write unit vectors along $\vec{PQ} = (0, 4, 0)$ and $\vec{PR} = (-3, 3, 0)$:
  $\hat{u} = (0, 1, 0)$ and $\hat{v} = \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\right)$.
- Step 4: Compute $D$ directly by section formula with $m = 4,\ n = 3\sqrt{2}$:
  $$D = \left(\frac{4(-1) + 3\sqrt{2}(2)}{4 + 3\sqrt{2}},\ \frac{4(3) + 3\sqrt{2}(4)}{4 + 3\sqrt{2}},\ 1\right) = \left(\frac{6\sqrt{2} - 4}{4 + 3\sqrt{2}},\ \frac{12 + 12\sqrt{2}}{4 + 3\sqrt{2}},\ 1\right)$$
- Step 5: Compute the vector $\vec{PD} = D - P$:
  $x_D - 2 = \frac{6\sqrt{2} - 4 - 8 - 6\sqrt{2}}{4 + 3\sqrt{2}} = \frac{-12}{4 + 3\sqrt{2}}$,
  $y_D - 0 = \frac{12(1 + \sqrt{2})}{4 + 3\sqrt{2}}$, $z_D - 1 = 0$.
- Step 6: Therefore:
  $$PD = \frac{12}{4 + 3\sqrt{2}}\sqrt{(-1)^2 + (1 + \sqrt{2})^2} = \frac{12\sqrt{4 + 2\sqrt{2}}}{4 + 3\sqrt{2}}$$
  *(Quick sanity check: when $PQ = PR$ in JEE problems like the 2024 PYQ below, $D$ is just the midpoint—always check if $PQ = PR$ FIRST before computing complicated ratios!)*

---

### Try These (Topic 11.1)

1. **[Conceptual]** In which octant does the point $(-4, -2, 7)$ lie?
a) Octant II
b) Octant III
c) Octant VI
d) Octant VII

2. **[Conceptual]** What is the perpendicular distance of the point $P(3, -4, 12)$ from the $x$-axis?
a) $3$
b) $5$
c) $\sqrt{160}$
d) $13$

3. **[Conceptual]** What is the distance between the points $A(2, -1, 3)$ and $B(-2, 1, 3)$?
a) $2\sqrt{5}$
b) $4$
c) $2\sqrt{3}$
d) $6$

4. **[Conceptual]** Which of the following points lies strictly on the $z$-axis?
a) $(0, 5, 0)$
b) $(5, 0, 5)$
c) $(0, 0, -9)$
d) $(-9, 0, 0)$

5. **[Conceptual]** The coordinates of the point dividing the line segment joining $A(1, -2, 3)$ and $B(4, 7, -6)$ internally in the ratio $1 : 2$ are:
a) $(2, 1, 0)$
b) $(3, 4, -3)$
c) $(2, -1, 0)$
d) $(5, 16, -15)$

6. **[Conceptual]** The midpoint of the segment joining $A(a, -3, 5)$ and $B(4, b, -1)$ is $(1, 2, c)$. The value of $a + b + c$ is:
a) $5$
b) $7$
c) $9$
d) $11$

7. **[Conceptual]** Three vertices of a parallelogram $ABCD$ (in order) are $A(1, 2, 3)$, $B(4, 0, 2)$, and $C(5, 3, 6)$. The fourth vertex $D$ is:
a) $(2, 5, 7)$
b) $(8, 1, 5)$
c) $(0, -1, -1)$
d) $(2, 5, 5)$

8. **[Conceptual]** The points $A(2, 3, 4)$, $B(-1, -2, 1)$, and $C(5, 8, 7)$ are:
a) vertices of a right-angled triangle
b) vertices of an equilateral triangle
c) collinear
d) vertices of an isosceles triangle with $AB = AC$

9. **[Conceptual]** What is the distance of the point $P(5, 12, -3)$ from the origin $O(0, 0, 0)$?
a) $\sqrt{178}$
b) $14$
c) $\sqrt{170}$
d) $13$

10. **[Conceptual]** If the centroid of $\triangle ABC$ with $A(2, 1, -3)$ and $B(-1, 4, 5)$ is $G(1, 2, 1)$, then the coordinates of $C$ are:
a) $(2, 1, 1)$
b) $(2, 1, -1)$
c) $(1, 2, 1)$
d) $(3, 1, 1)$

11. **[JEE Main 2025 Jan]** Let the point $A$ divide the line segment joining the points $P(-1, -1, 2)$ and $Q(5, 5, 10)$ internally in the ratio $r : 1$ ($r > 0$). If $O$ is the origin and $(\vec{OQ} \cdot \vec{OA}) - \frac{1}{5}\lvert \vec{OP} \times \vec{OA} \rvert^2 = 10$, then the value of $r$ is:
a) $\sqrt{7}$
b) $14$
c) $3$
d) $7$

12. **[JEE Main 2024 Jan — 01 Feb Shift 2]** Let $P$ and $Q$ be the points on the line $\frac{x + 3}{8} = \frac{y - 4}{2} = \frac{z + 1}{2}$ which are at a distance of $6$ units from the point $R(1, 2, 3)$. If the centroid of $\triangle PQR$ is $(\alpha, \beta, \gamma)$, then $\alpha^2 + \beta^2 + \gamma^2$ is:
a) $26$
b) $36$
c) $18$
d) $24$

13. **[JEE Main 2024 Jan — 27 Jan Shift 2]** The position vectors of the vertices $A, B,$ and $C$ of a triangle are $2\hat{i} - 3\hat{j} + 3\hat{k}$, $2\hat{i} + 2\hat{j} + 3\hat{k}$, and $-\hat{i} + \hat{j} + 3\hat{k}$ respectively. Let $l$ denote the length of the angle bisector $AD$ of $\angle BAC$ where $D$ is on the line segment $BC$. Then $2l^2$ equals:
a) $49$
b) $42$
c) $50$
d) $45$

14. **[JEE Main 2024 Jan — 27 Jan Shift 2]** Let the position vectors of the vertices $A, B,$ and $C$ of a triangle be $2\hat{i} + 2\hat{j} + \hat{k}$, $\hat{i} + 2\hat{j} + 2\hat{k}$, and $2\hat{i} + \hat{j} + 2\hat{k}$ respectively. Let $l_1, l_2,$ and $l_3$ be the lengths of perpendiculars drawn from the orthocenter of the triangle on the sides $AB, BC,$ and $CA$ respectively. Then $l_1^2 + l_2^2 + l_3^2$ equals:
a) $\frac{1}{3}$
b) $\frac{1}{2}$
c) $\frac{1}{4}$
d) $\frac{1}{5}$

15. **[JEE Main 2024 Jan — 29 Jan Shift 1]** Let $O$ be the origin and the position vectors of $A$ and $B$ be $2\hat{i} + 2\hat{j} + \hat{k}$ and $2\hat{i} + 4\hat{j} + 4\hat{k}$ respectively. If the internal bisector of $\angle AOB$ meets the line $AB$ at $C$, then the length of $OC$ is:
a) $\frac{2}{3}\sqrt{31}$
b) $\frac{2}{3}\sqrt{34}$
c) $\frac{3}{2}\sqrt{34}$
d) $\frac{3}{2}\sqrt{31}$

### Answer Key (Topic 11.1)

1. b
2. c
3. a
4. c
5. a
6. b
7. a
8. c
9. a
10. a
11. d
12. c
13. d
14. b
15. b

### Step-by-Step Solutions (Topic 11.1)

1. **b:** Signs are $(-, -, +)$. Here $z > 0$ (above the floor, so Octants I–IV) and $(x, y) = (-, -)$ corresponds to Quadrant III, giving **Octant III**.
2. **c:** Perpendicular distance from the $x$-axis ignores $x$: $\sqrt{y^2 + z^2} = \sqrt{(-4)^2 + 12^2} = \sqrt{16 + 144} = \sqrt{160}$. *(Notice $13$ is the distance from the origin, a common trap!)*
3. **a:** $AB = \sqrt{(-2 - 2)^2 + (1 - (-1))^2 + (3 - 3)^2} = \sqrt{(-4)^2 + 2^2 + 0^2} = \sqrt{16 + 4} = \sqrt{20} = 2\sqrt{5}$.
4. **c:** A point lies on the $z$-axis iff both $x = 0$ and $y = 0$. Only $(0, 0, -9)$ satisfies this.
5. **a:** Ratio $m : n = 1 : 2$:
   $$P = \left(\frac{1(4) + 2(1)}{3},\ \frac{1(7) + 2(-2)}{3},\ \frac{1(-6) + 2(3)}{3}\right) = \left(\frac{6}{3},\ \frac{3}{3},\ \frac{0}{3}\right) = (2, 1, 0)$$
6. **b:** Using midpoint formula: $\frac{a + 4}{2} = 1 \implies a = -2$; $\frac{-3 + b}{2} = 2 \implies b = 7$; $\frac{5 + (-1)}{2} = c \implies c = 2$. Hence $a + b + c = -2 + 7 + 2 = 7$.
7. **a:** In parallelogram $ABCD$, $D = A + C - B = (1 + 5 - 4,\ 2 + 3 - 0,\ 3 + 6 - 2) = (2, 5, 7)$.
8. **c:** Compute vectors/distances:
   - $AB = \sqrt{(-3)^2 + (-5)^2 + (-3)^2} = \sqrt{9 + 25 + 9} = \sqrt{43}$.
   - $AC = \sqrt{3^2 + 5^2 + 3^2} = \sqrt{9 + 25 + 9} = \sqrt{43}$.
   - $BC = \sqrt{6^2 + 10^2 + 6^2} = \sqrt{36 + 100 + 36} = \sqrt{172} = 2\sqrt{43}$.
   Since $AB + AC = \sqrt{43} + \sqrt{43} = 2\sqrt{43} = BC$, the three points are **collinear** ($A$ is the midpoint of $BC$).
9. **a:** $OP = \sqrt{5^2 + 12^2 + (-3)^2} = \sqrt{25 + 144 + 9} = \sqrt{178}$.
10. **a:** Centroid gives $\frac{2 + (-1) + x}{3} = 1 \implies x = 2$; $\frac{1 + 4 + y}{3} = 2 \implies y = 1$; $\frac{-3 + 5 + z}{3} = 1 \implies z = 1$. Thus $C = (2, 1, 1)$.
11. **d:** By section formula, $A = \left(\frac{5r - 1}{r + 1},\ \frac{5r - 1}{r + 1},\ \frac{10r + 2}{r + 1}\right)$.
    Compute $\vec{OQ} \cdot \vec{OA}$:
    $$\vec{OQ} \cdot \vec{OA} = \frac{5(5r - 1) + 5(5r - 1) + 10(10r + 2)}{r + 1} = \frac{150r + 10}{r + 1}$$
    Notice $\vec{OA} = \frac{r\vec{OQ} + \vec{OP}}{r + 1}$, so $\vec{OP} \times \vec{OA} = \frac{r}{r + 1}(\vec{OP} \times \vec{OQ})$! Compute $\vec{OP} \times \vec{OQ}$ for $(-1, -1, 2)$ and $(5, 5, 10)$:
    $$\vec{OP} \times \vec{OQ} = ((-1)(10) - 2(5),\ 2(5) - (-1)(10),\ (-1)(5) - (-1)(5)) = (-20, 20, 0)$$
    Its squared magnitude is $(-20)^2 + 20^2 + 0^2 = 800$. Therefore $\frac{1}{5}\lvert \vec{OP} \times \vec{OA} \rvert^2 = \frac{1}{5}\cdot\frac{800r^2}{(r + 1)^2} = \frac{160r^2}{(r + 1)^2}$.
    Plugging into the given equation:
    $$\frac{150r + 10}{r + 1} - \frac{160r^2}{(r + 1)^2} = 10$$
    Multiply both sides by $\frac{(r + 1)^2}{10}$:
    $$(15r + 1)(r + 1) - 16r^2 = (r + 1)^2 \implies 15r^2 + 16r + 1 - 16r^2 = r^2 + 2r + 1 \implies 2r^2 - 14r = 0$$
    Since $r > 0$, we get $r = 7$.
12. **c:** Any point on the line is $(8\lambda - 3,\ 2\lambda + 4,\ 2\lambda - 1)$. Setting its distance from $R(1, 2, 3)$ equal to $6$ (squaring both sides):
    $$(8\lambda - 4)^2 + (2\lambda + 2)^2 + (2\lambda - 4)^2 = 36$$
    $$(64\lambda^2 - 64\lambda + 16) + (4\lambda^2 + 8\lambda + 4) + (4\lambda^2 - 16\lambda + 16) = 36$$
    $$72\lambda^2 - 72\lambda + 36 = 36 \implies 72\lambda(\lambda - 1) = 0 \implies \lambda = 0 \text{ or } 1$$
    So $P = (-3, 4, -1)$ and $Q = (5, 6, 1)$. The centroid of $\triangle PQR$ is:
    $$G = \left(\frac{-3 + 5 + 1}{3},\ \frac{4 + 6 + 2}{3},\ \frac{-1 + 1 + 3}{3}\right) = (1, 4, 1)$$
    Hence $\alpha^2 + \beta^2 + \gamma^2 = 1^2 + 4^2 + 1^2 = 18$.
13. **d:** Compute $AB$ and $AC$:
    - $AB = \sqrt{(2 - 2)^2 + (2 - (-3))^2 + (3 - 3)^2} = \sqrt{25} = 5$.
    - $AC = \sqrt{(-1 - 2)^2 + (1 - (-3))^2 + (3 - 3)^2} = \sqrt{9 + 16} = 5$.
    Since $AB = AC = 5$, $\triangle ABC$ is **isosceles**, so the angle bisector $AD$ hits the **midpoint** $D$ of $BC$!
    $$D = \left(\frac{2 - 1}{2},\ \frac{2 + 1}{2},\ \frac{3 + 3}{2}\right) = \left(\frac{1}{2},\ \frac{3}{2},\ 3\right)$$
    Now compute $l^2 = AD^2 = \left(\frac{1}{2} - 2\right)^2 + \left(\frac{3}{2} - (-3)\right)^2 + (3 - 3)^2 = \frac{9}{4} + \frac{81}{4} = \frac{90}{4} = \frac{45}{2}$. Thus $2l^2 = 45$.
14. **b:** Compute side lengths:
    - $AB = \sqrt{(-1)^2 + 0^2 + 1^2} = \sqrt{2}$.
    - $BC = \sqrt{1^2 + (-1)^2 + 0^2} = \sqrt{2}$.
    - $CA = \sqrt{0^2 + 1^2 + (-1)^2} = \sqrt{2}$.
    So $\triangle ABC$ is **equilateral** of side $s = \sqrt{2}$! Thus its orthocenter equals its centroid $G = \left(\frac{5}{3}, \frac{5}{3}, \frac{5}{3}\right)$.
    The perpendicular distance from $G$ to each side equals $\frac{1}{3}$ of the altitude:
    $$l_1 = l_2 = l_3 = \frac{s}{2\sqrt{3}} = \frac{\sqrt{2}}{2\sqrt{3}} = \frac{1}{\sqrt{6}}$$
    Therefore $l_1^2 + l_2^2 + l_3^2 = \frac{1}{6} + \frac{1}{6} + \frac{1}{6} = \frac{1}{2}$.
15. **b:** Compute $OA$ and $OB$:
    - $OA = \sqrt{2^2 + 2^2 + 1^2} = \sqrt{9} = 3$.
    - $OB = \sqrt{2^2 + 4^2 + 4^2} = \sqrt{36} = 6$.
    By the internal angle bisector theorem, $C$ divides $AB$ internally in the ratio $OA : OB = 3 : 6 = 1 : 2$! (So $A$ gets weight $2$ and $B$ gets weight $1$.)
    $$C = \left(\frac{2(2) + 1(2)}{3},\ \frac{2(2) + 1(4)}{3},\ \frac{2(1) + 1(4)}{3}\right) = \left(2,\ \frac{8}{3},\ 2\right)$$
    Therefore:
    $$OC = \sqrt{2^2 + \left(\frac{8}{3}\right)^2 + 2^2} = \sqrt{4 + \frac{64}{9} + 4} = \sqrt{\frac{136}{9}} = \frac{2}{3}\sqrt{34}$$

---

## Topic 11.2: Direction Cosines (DCs), Direction Ratios (DRs) & Relation $l^2 + m^2 + n^2 = 1$

### Full Detailed Explanation

#### Everyday Intuition
In Class 10 (2D geometry), describing the direction of a straight road on a flat map takes just **one number**: its slope $m = \tan\theta$ (from the angle $\theta$ it makes with the $+x$-axis).

In 3D space, a laser beam flying across a room can tilt forward/backward, left/right, AND up/down — so **one angle is not enough**! Instead, you measure the **three angles** $\alpha, \beta, \gamma$ (each between $0^\circ$ and $180^\circ$) that the laser beam makes with the positive $x$-, $y$-, and $z$-axes respectively.
Take the **cosine** of each angle:
$$l = \cos\alpha, \qquad m = \cos\beta, \qquad n = \cos\gamma$$
Those three numbers $(l, m, n)$ are the **direction cosines (DCs)** of the directed line!

Think of a ruler of length $1\text{ m}$ starting at the room corner $O(0, 0, 0)$ pointing along the laser. Its tip sits at $(l, m, n)$ — literally the shadow lengths of that $1\text{ m}$ stick onto the $x$-, $y$-, and $z$-axes! Because the stick has length $1$, the Distance Formula from Topic 11.1 gives **immediately**:
$$l^2 + m^2 + n^2 = 1$$

Now suppose your stick is **longer** — say length $r = 7\text{ m}$, running from $O$ to $(2, -3, 6)$. Those three convenient whole numbers $(2, -3, 6)$ are simply scaled versions of the DCs! Any triple $(a, b, c)$ (not all zero) proportional to $(l, m, n)$ is called **direction ratios (DRs)** — like giving directions "walk 2 steps forward, 3 left, 6 up" instead of ugly fractions $\left(\frac{2}{7}, -\frac{3}{7}, \frac{6}{7}\right)$!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 262" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Direction Angles alpha beta gamma of a Unit Vector OP and Relationship Between DRs and DCs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax-u11t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="ab-u11t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="250" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Direction Angles (α, β, γ), Shadows (l, m, n) &amp; Scaling DRs ↔ DCs</text>

  <!-- Axes from O(145, 198) -->
  <line x1="145" y1="198" x2="145" y2="52" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t2)"/>
  <line x1="145" y1="198" x2="340" y2="198" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t2)"/>
  <line x1="145" y1="198" x2="58" y2="245" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t2)"/>
  <text x="152" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+Z</text>
  <text x="345" y="202" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+Y</text>
  <text x="41" y="248" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+X</text>

  <!-- Directed Line Segment OP (unit length representation) -->
  <line x1="145" y1="198" x2="255" y2="92" stroke="#2563EB" stroke-width="2.7" marker-end="url(#ab-u11t2)"/>
  <circle cx="258" cy="89" r="4" fill="#2563EB"/>
  <text x="266" y="88" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">P(l, m, n)</text>
  <text x="195" y="130" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">OP = 1</text>

  <!-- Drop perpendiculars to axes -->
  <line x1="258" y1="89" x2="108" y2="218" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="258" y1="89" x2="258" y2="198" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="258" y1="89" x2="145" y2="89" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4 3"/>

  <!-- Axis shadow highlights -->
  <line x1="145" y1="198" x2="108" y2="218" stroke="#0F9D58" stroke-width="3.2"/>
  <line x1="145" y1="198" x2="258" y2="198" stroke="#DC2626" stroke-width="3.2"/>
  <line x1="145" y1="198" x2="145" y2="89" stroke="#B8860B" stroke-width="3.2"/>

  <text x="115" y="232" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" fill="#0F9D58">l = cos α</text>
  <text x="202" y="214" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" fill="#DC2626">m = cos β</text>
  <text x="102" y="94" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" fill="#B8860B">n = cos γ</text>

  <!-- Angle arcs -->
  <path d="M 145 162 A 36 36 0 0 1 171 173" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <text x="160" y="157" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">γ</text>
  <path d="M 177 167 A 45 45 0 0 1 190 198" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="191" y="182" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">β</text>
  <path d="M 121 211 A 28 28 0 0 1 165 178" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="118" y="188" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">α</text>

  <!-- Right side formula flow -->
  <rect x="372" y="48" width="244" height="58" rx="7" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.3"/>
  <text x="494" y="67" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="#2563EB">Core Identity (Unit Stick Length = 1)</text>
  <text x="494" y="85" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">l² + m² + n² = 1</text>
  <text x="494" y="99" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Equivalently: sin²α + sin²β + sin²γ = 2</text>

  <rect x="372" y="116" width="244" height="62" rx="7" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="494" y="135" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="#0F9D58">DRs (a, b, c) → DCs (l, m, n)</text>
  <text x="494" y="153" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="currentColor">Divide each DR by ±√(a² + b² + c²)</text>
  <text x="494" y="169" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Two opposite senses: + for one ray, − for reverse</text>

  <rect x="372" y="188" width="244" height="54" rx="7" fill="#DC2626" fill-opacity="0.09" stroke="#DC2626" stroke-width="1.3"/>
  <text x="494" y="207" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">DRs of Line Through A(x₁,y₁,z₁), B(x₂,y₂,z₂)</text>
  <text x="494" y="226" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">(x₂ − x₁,  y₂ − y₁,  z₂ − z₁)</text>
</svg>

1. **Direction Angles & Direction Cosines (DCs):**
   - Let a **directed** line (with an arrow showing forward direction) pass through the origin $O$, making angles $\alpha, \beta, \gamma \in [0, \pi]$ with the positive $x$-, $y$-, and $z$-axes.
   - Its **direction cosines** are $l = \cos\alpha$, $m = \cos\beta$, $n = \cos\gamma$.
   - If you **reverse** the arrow on the line, each angle flips to its supplement ($\pi - \alpha, \pi - \beta, \pi - \gamma$), so the cosines flip sign to $(-l, -m, -n)$! Thus an undirected line always has **two** opposite sets of DCs: $(l, m, n)$ and $(-l, -m, -n)$.
   - Parallel lines point in the exact same (or exact opposite) direction, so they share the same DCs (up to a common $\pm$ sign).

2. **Proving $l^2 + m^2 + n^2 = 1$ (and Its Twin Identities):**
   - Pick point $P(x, y, z)$ on the ray from $O$ at distance $r = OP > 0$.
   - Dropping a perpendicular from $P$ to the $x$-axis gives a right triangle with hypotenuse $OP = r$ and adjacent leg $x$. Hence:
     $$\cos\alpha = \frac{x}{r} \implies x = lr$$
     Similarly, $y = mr$ and $z = nr$.
   - Plugging into $x^2 + y^2 + z^2 = r^2$ (Topic 11.1):
     $$l^2 r^2 + m^2 r^2 + n^2 r^2 = r^2 \implies l^2 + m^2 + n^2 = 1$$
   - Replacing $\cos^2\theta = 1 - \sin^2\theta$:
     $$(1 - \sin^2\alpha) + (1 - \sin^2\beta) + (1 - \sin^2\gamma) = 1 \implies \sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2$$
   - Replacing $\cos 2\theta = 2\cos^2\theta - 1$:
     $$\cos 2\alpha + \cos 2\beta + \cos 2\gamma = 2(l^2 + m^2 + n^2) - 3 = 2(1) - 3 = -1$$

3. **Direction Ratios (DRs):**
   - Any three real numbers $a, b, c$ (not all zero) proportional to the DCs — meaning $\frac{l}{a} = \frac{m}{b} = \frac{n}{c} = \lambda$ — are called **direction ratios** of the line.
   - To recover DCs from DRs, plug $l = \lambda a, m = \lambda b, n = \lambda c$ into $l^2 + m^2 + n^2 = 1$:
     $$\lambda^2(a^2 + b^2 + c^2) = 1 \implies \lambda = \pm\frac{1}{\sqrt{a^2 + b^2 + c^2}}$$
     Therefore:
     $$l = \pm\frac{a}{\sqrt{a^2 + b^2 + c^2}}, \qquad m = \pm\frac{b}{\sqrt{a^2 + b^2 + c^2}}, \qquad n = \pm\frac{c}{\sqrt{a^2 + b^2 + c^2}}$$
   - Notice: a line has **infinitely many** sets of DRs (e.g., $(1, 2, 3)$, $(2, 4, 6)$, $(-1, -2, -3)$ all represent the same direction), but **only two** sets of DCs (opposite signs)!
   - **DRs of the line joining two points** $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$: simply subtract coordinates, $(x_2 - x_1,\ y_2 - y_1,\ z_2 - z_1)$, and divide by distance $AB$ to get the DCs!

4. **Projection of a Line Segment on Another Line:**
   - Suppose segment $AB$ connects $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$, and a line $L$ has DCs $(l, m, n)$.
   - The length of the perpendicular shadow (projection) of segment $AB$ onto line $L$ is:
     $$\text{Projection} = \lvert l(x_2 - x_1) + m(y_2 - y_1) + n(z_2 - z_1) \rvert$$
   - *(Notice this is literally the absolute value of the dot product $\vec{AB} \cdot \hat{u}$, where $\hat{u} = (l, m, n)$ is the unit direction vector of $L$!)*

5. **Angle Between Two Lines Using DCs or DRs:**
   - If two lines have DCs $(l_1, m_1, n_1)$ and $(l_2, m_2, n_2)$, the angle $\theta$ between them satisfies:
     $$\cos\theta = l_1l_2 + m_1m_2 + n_1n_2$$
     For the **acute** angle between two undirected lines, take the absolute value: $\cos\theta = \lvert l_1l_2 + m_1m_2 + n_1n_2 \rvert$.
   - In terms of DRs $(a_1, b_1, c_1)$ and $(a_2, b_2, c_2)$:
     $$\cos\theta = \frac{\lvert a_1a_2 + b_1b_2 + c_1c_2 \rvert}{\sqrt{a_1^2 + b_1^2 + c_1^2}\,\sqrt{a_2^2 + b_2^2 + c_2^2}}$$
   - **Perpendicular lines** ($\theta = 90^\circ \implies \cos\theta = 0$): $a_1a_2 + b_1b_2 + c_1c_2 = 0$ (or $l_1l_2 + m_1m_2 + n_1n_2 = 0$).
   - **Parallel lines:** $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ (proportional DRs).

6. **How to Solve Two Simultaneous Equations in $l, m, n$ (A Classic JEE Main Question!):**
   - You are given one **linear** equation (e.g., $4l + m - n = 0$) and one **homogeneous quadratic** equation (e.g., $2mn + 10nl + 3lm = 0$).
   - Step 1: Isolate one variable from the linear equation (say $n = 4l + m$).
   - Step 2: Substitute it into the quadratic equation — you get a homogeneous quadratic in $(l, m)$ like $Al^2 + Blm + Cm^2 = 0$.
   - Step 3: Divide by $m^2$ and set $t = \frac{l}{m}$ (check separately if $m = 0$!). Solve the Class 10 quadratic $At^2 + Bt + C = 0$ to get two ratios $t_1, t_2$.
   - Step 4: Each ratio gives a set of **DRs** $(a_1, b_1, c_1)$ and $(a_2, b_2, c_2)$! You don't even have to divide by $\sqrt{a^2+b^2+c^2}$ unless exact DCs are requested — plug the DRs straight into the $\cos\theta$ formula!

#### Formulas, Symbols & Conditions
- Direction cosines of a directed line making angles $\alpha, \beta, \gamma \in [0, \pi]$ with $+x, +y, +z$ axes:
$$l = \cos\alpha, \qquad m = \cos\beta, \qquad n = \cos\gamma$$
- Fundamental DC identities:
$$l^2 + m^2 + n^2 = 1, \qquad \sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2, \qquad \cos 2\alpha + \cos 2\beta + \cos 2\gamma = -1$$
- Coordinate axes DCs:
  - $x$-axis: $(1, 0, 0)$ (or $(-1, 0, 0)$)
  - $y$-axis: $(0, 1, 0)$ (or $(0, -1, 0)$)
  - $z$-axis: $(0, 0, 1)$ (or $(0, 0, -1)$)
- Converting DRs $(a, b, c) \neq (0, 0, 0)$ to DCs:
$$(l, m, n) = \pm\left(\frac{a}{\sqrt{a^2 + b^2 + c^2}},\ \frac{b}{\sqrt{a^2 + b^2 + c^2}},\ \frac{c}{\sqrt{a^2 + b^2 + c^2}}\right)$$
- Acute angle $\theta$ between lines with DRs $(a_1, b_1, c_1)$ and $(a_2, b_2, c_2)$:
$$\cos\theta = \frac{\lvert a_1a_2 + b_1b_2 + c_1c_2 \rvert}{\sqrt{a_1^2 + b_1^2 + c_1^2}\,\sqrt{a_2^2 + b_2^2 + c_2^2}}$$
- Projection of segment $AB$ on a line with DCs $(l, m, n)$:
$$\text{Projection} = \lvert l(x_2 - x_1) + m(y_2 - y_1) + n(z_2 - z_1) \rvert$$
- Note: For **DRs**, $a^2 + b^2 + c^2$ does **NOT** need to equal $1$ — only DCs must satisfy $l^2 + m^2 + n^2 = 1$!

#### Common Mistakes & Traps
- **Trap 1 (Confusing DRs with DCs):** Writing $\cos\theta = a_1a_2 + b_1b_2 + c_1c_2$ without dividing by the magnitudes! That shortcut works **only** when both triples are unit DCs ($l^2+m^2+n^2=1$).
- **Trap 2 (Thinking $\alpha + \beta + \gamma = 180^\circ$):** False! The three direction angles do **not** lie in a single flat triangle, so they do **not** add to $180^\circ$. Only $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$ holds! (For example, $\alpha = \beta = \gamma \approx 54.7^\circ$ gives sum $\approx 164^\circ$.)
- **Trap 3 (Forgetting the "$-$" sign when a line makes equal angles with the axes):** "Equally inclined to coordinate axes" gives $\pm 1, \pm 1, \pm 1$ ($4$ distinct undirected lines!), whereas "equal angles with the **positive** coordinate axes" gives only $(1, 1, 1)$!
- **Trap 4 (Using DRs directly in the projection formula):** Forgetting to normalize $(a, b, c)$ to unit DCs $(l, m, n)$ before multiplying by $(x_2 - x_1, y_2 - y_1, z_2 - z_1)$.
- **Trap 5 (Losing the $m = 0$ solution when dividing by $m^2$):** In two-equation DC problems, always check whether $m = 0$ satisfies the quadratic equation before dividing by $m^2$.

#### JEE Main Speed Shortcuts
- **Sum of squares of DCs in projection:** Always spot Pythagorean quadruples to divide mentally without a calculator:
  - $(1, 2, 2) \to \sqrt{9} = 3$
  - $(2, 3, 6) \to \sqrt{49} = 7$
  - $(1, 4, 8) \to \sqrt{81} = 9$
  - $(2, 6, 9) \to \sqrt{121} = 11$
  - $(3, 4, 12) \to \sqrt{169} = 13$
- **Checking if a line is perpendicular to two given lines:** Just take the cross product of their DRs $(a_1, b_1, c_1) \times (a_2, b_2, c_2)$ to get the DRs of the perpendicular line in $10$ seconds!
- **Angle formula for equal angles:** When $\alpha = \beta = \gamma$, $\cos\alpha = \pm\frac{1}{\sqrt{3}}$ immediately.
- **Quartic identity shortcut:** Whenever a question asks for $\sin^4\theta + \cos^4\theta$, remember $\sin^4\theta + \cos^4\theta = 1 - 2\sin^2\theta\cos^2\theta$ — compute $\cos\theta$ and $\sin^2\theta = 1 - \cos^2\theta$ and finish in $5$ seconds!

---

### Solved Examples (Topic 11.2)

#### Example 1 (Basic Foundation)
**Question:** Find the direction cosines of a line whose direction ratios are $(2, -3, 6)$.
**Solution:**
- Step 1: Compute the magnitude $\sqrt{a^2 + b^2 + c^2} = \sqrt{2^2 + (-3)^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$.
- Step 2: Divide each DR by $\pm 7$:
  $$(l, m, n) = \left(\frac{2}{7},\ -\frac{3}{7},\ \frac{6}{7}\right) \quad \text{or} \quad \left(-\frac{2}{7},\ \frac{3}{7},\ -\frac{6}{7}\right)$$
- Step 3: Quick check: $\left(\frac{2}{7}\right)^2 + \left(-\frac{3}{7}\right)^2 + \left(\frac{6}{7}\right)^2 = \frac{4 + 9 + 36}{49} = 1$.

#### Example 2 (Basic Foundation)
**Question:** Find the direction ratios and direction cosines of the directed line segment from $A(1, 2, -3)$ to $B(4, -4, 3)$.
**Solution:**
- Step 1: Subtract coordinates ($B - A$): DRs are $(4 - 1,\ -4 - 2,\ 3 - (-3)) = (3, -6, 6)$.
- Step 2: Simplify by dividing out the common factor $3$: simplified DRs are $(1, -2, 2)$ (note: keep the sign positive since we want the **directed** ray from $A$ to $B$).
- Step 3: Magnitude of $(1, -2, 2)$ is $\sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{9} = 3$.
- Step 4: DCs from $A$ to $B$ are $\left(\frac{1}{3},\ -\frac{2}{3},\ \frac{2}{3}\right)$.

#### Example 3 (Application)
**Question:** A line makes angles $60^\circ$ and $45^\circ$ with the positive $x$- and $y$-axes respectively. If it makes an acute angle $\gamma$ with the positive $z$-axis, find $\gamma$.
**Solution:**
- Step 1: $l = \cos 60^\circ = \frac{1}{2}$ and $m = \cos 45^\circ = \frac{1}{\sqrt{2}}$.
- Step 2: Use $l^2 + m^2 + n^2 = 1$:
  $$\left(\frac{1}{2}\right)^2 + \left(\frac{1}{\sqrt{2}}\right)^2 + n^2 = 1 \implies \frac{1}{4} + \frac{1}{2} + n^2 = 1 \implies n^2 = \frac{1}{4}$$
- Step 3: Since $\gamma$ is acute, $\cos\gamma = n > 0$, so $n = +\frac{1}{2}$.
- Step 4: Therefore $\gamma = 60^\circ = \frac{\pi}{3}$.

#### Example 4 (Application)
**Question:** Find the projection of the line segment joining $A(2, -1, 3)$ and $B(5, 3, -1)$ onto the line whose direction ratios are $(2, -1, 2)$.
**Solution:**
- Step 1: Find the displacement vector $\vec{AB} = (5 - 2,\ 3 - (-1),\ -1 - 3) = (3, 4, -4)$.
- Step 2: Normalize the line's DRs $(2, -1, 2)$: magnitude $= \sqrt{4 + 1 + 4} = 3$, so unit DCs are $(l, m, n) = \left(\frac{2}{3},\ -\frac{1}{3},\ \frac{2}{3}\right)$.
- Step 3: Apply the projection formula:
  $$\text{Projection} = \left\lvert \frac{2}{3}(3) + \left(-\frac{1}{3}\right)(4) + \frac{2}{3}(-4) \right\rvert = \left\lvert 2 - \frac{4}{3} - \frac{8}{3} \right\rvert = \lvert 2 - 4 \rvert = 2$$

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the acute angle between the two lines whose direction cosines satisfy $l + m + n = 0$ and $l^2 + m^2 - n^2 = 0$.
**Solution:**
- Step 1: From the linear equation, $n = -(l + m)$.
- Step 2: Substitute into the quadratic equation:
  $$l^2 + m^2 - (-(l + m))^2 = 0 \implies l^2 + m^2 - (l^2 + 2lm + m^2) = 0 \implies -2lm = 0 \implies lm = 0$$
- Step 3: Case 1: $l = 0 \implies n = -m$. Taking $m = 1$ gives DRs $(0, 1, -1)$.
- Step 4: Case 2: $m = 0 \implies n = -l$. Taking $l = 1$ gives DRs $(1, 0, -1)$.
- Step 5: Compute the acute angle $\theta$:
  $$\cos\theta = \frac{\lvert 0(1) + 1(0) + (-1)(-1) \rvert}{\sqrt{0 + 1 + 1}\,\sqrt{1 + 0 + 1}} = \frac{1}{2} \implies \theta = \frac{\pi}{3} = 60^\circ$$

---

### Try These (Topic 11.2)

1. **[Conceptual]** The direction cosines of the positive $y$-axis are:
a) $(1, 0, 0)$
b) $(0, 1, 0)$
c) $(0, 0, 1)$
d) $(1, 0, 1)$

2. **[Conceptual]** A line has direction ratios $(1, -2, 2)$. One possible set of its direction cosines is:
a) $\left(\frac{1}{3}, -\frac{2}{3}, \frac{2}{3}\right)$
b) $\left(\frac{1}{9}, -\frac{2}{9}, \frac{2}{9}\right)$
c) $\left(\frac{1}{\sqrt{5}}, -\frac{2}{\sqrt{5}}, \frac{2}{\sqrt{5}}\right)$
d) $(1, -2, 2)$

3. **[Conceptual]** If a line makes angles $\alpha, \beta, \gamma$ with the positive $x$-, $y$-, and $z$-axes respectively, then $\sin^2\alpha + \sin^2\beta + \sin^2\gamma$ is always equal to:
a) $1$
b) $0$
c) $2$
d) $3$

4. **[Conceptual]** For any line making angles $\alpha, \beta, \gamma$ with the positive coordinate axes, the value of $\cos 2\alpha + \cos 2\beta + \cos 2\gamma$ equals:
a) $1$
b) $-1$
c) $0$
d) $-2$

5. **[Conceptual]** Which of the following triples of angles can be the direction angles $(\alpha, \beta, \gamma)$ of a straight line in 3D space?
a) $(45^\circ, 45^\circ, 45^\circ)$
b) $(60^\circ, 60^\circ, 60^\circ)$
c) $(30^\circ, 60^\circ, 90^\circ)$
d) $(30^\circ, 30^\circ, 60^\circ)$

6. **[Conceptual]** A line makes an angle of $\frac{\pi}{3}$ with both the positive $x$-axis and positive $y$-axis, and an acute angle $\gamma$ with the positive $z$-axis. Then $\gamma$ is:
a) $\frac{\pi}{4}$
b) $\frac{\pi}{3}$
c) $\frac{\pi}{6}$
d) $\frac{\pi}{2}$

7. **[Conceptual]** The direction cosines of the directed line segment from $A(2, -1, 3)$ to $B(5, 3, 3)$ are:
a) $(3, 4, 0)$
b) $\left(\frac{4}{5}, \frac{3}{5}, 0\right)$
c) $\left(\frac{3}{7}, \frac{4}{7}, 0\right)$
d) $\left(\frac{3}{5}, \frac{4}{5}, 0\right)$

8. **[Conceptual]** If $\left(\frac{1}{2}, \frac{1}{2}, n\right)$ are the direction cosines of a line, then $n$ equals:
a) $\pm\frac{1}{2}$
b) $\pm\frac{1}{\sqrt{2}}$
c) $0$
d) $\pm\frac{\sqrt{3}}{2}$

9. **[Conceptual]** If a line makes equal acute angles $\alpha$ with the positive $x$-, $y$-, and $z$-axes, then $\cos\alpha$ is equal to:
a) $\frac{1}{3}$
b) $\frac{1}{\sqrt{2}}$
c) $\frac{1}{\sqrt{3}}$
d) $\frac{\sqrt{3}}{2}$

10. **[Conceptual]** The length of the projection of the segment joining $A(1, 2, 3)$ and $B(4, 0, 5)$ onto a line with direction cosines $\left(\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}\right)$ is:
a) $2$
b) $\frac{8}{3}$
c) $3$
d) $4$

11. **[JEE Main 2025 Apr]** Each of the angles $\beta$ and $\gamma$ that a given line makes with the positive $y$- and $z$-axes, respectively, is half of the angle $\alpha$ that this line makes with the positive $x$-axis. Then the sum of all possible values of the angle $\beta$ is:
a) $\frac{3\pi}{4}$
b) $\frac{\pi}{2}$
c) $\pi$
d) $\frac{3\pi}{2}$

12. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Let the direction cosines of two lines satisfy the equations $4l + m - n = 0$ and $2mn + 10nl + 3lm = 0$. Then the cosine of the acute angle between these lines is:
a) $\frac{20}{3\sqrt{38}}$
b) $\frac{10}{3\sqrt{38}}$
c) $\frac{10}{7\sqrt{38}}$
d) $\frac{10}{\sqrt{38}}$

13. **[JEE Main 2021 Aug — 27 Aug Shift 2]** The angle between the straight lines whose direction cosines are given by the equations $2l + 2m - n = 0$ and $mn + nl + lm = 0$ is:
a) $\frac{\pi}{2}$
b) $\pi - \cos^{-1}\left(\frac{4}{9}\right)$
c) $\cos^{-1}\left(\frac{8}{9}\right)$
d) $\frac{\pi}{3}$

14. **[JEE Main 2021 Feb — 25 Feb Shift 1]** Let $\alpha$ be the angle between the lines whose direction cosines satisfy the equations $l + m - n = 0$ and $l^2 + m^2 - n^2 = 0$. Then the value of $\sin^4\alpha + \cos^4\alpha$ is:
a) $\frac{3}{4}$
b) $\frac{1}{2}$
c) $\frac{5}{8}$
d) $\frac{3}{8}$

15. **[JEE Main 2024 Jan — 29 Jan Shift 2]** Let $P(3, 2, 3)$, $Q(4, 6, 2)$, and $R(7, 3, 2)$ be the vertices of $\triangle PQR$. Then the angle $\angle QPR$ is:
a) $\frac{\pi}{6}$
b) $\cos^{-1}\left(\frac{7}{18}\right)$
c) $\cos^{-1}\left(\frac{1}{18}\right)$
d) $\frac{\pi}{3}$

### Answer Key (Topic 11.2)

1. b
2. a
3. c
4. b
5. c
6. a
7. d
8. b
9. c
10. d
11. a
12. b
13. a
14. c
15. d

### Step-by-Step Solutions (Topic 11.2)

1. **b:** The $+y$-axis makes angles $(90^\circ, 0^\circ, 90^\circ)$ with the $+x, +y, +z$ axes. Taking cosines gives $(0, 1, 0)$.
2. **a:** Magnitude is $\sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{9} = 3$. Dividing each DR by $3$ yields $\left(\frac{1}{3}, -\frac{2}{3}, \frac{2}{3}\right)$.
3. **c:** $\sin^2\alpha + \sin^2\beta + \sin^2\gamma = (1 - \cos^2\alpha) + (1 - \cos^2\beta) + (1 - \cos^2\gamma) = 3 - 1 = 2$.
4. **b:** Using $\cos 2\theta = 2\cos^2\theta - 1$: $\cos 2\alpha + \cos 2\beta + \cos 2\gamma = 2(\cos^2\alpha + \cos^2\beta + \cos^2\gamma) - 3 = 2(1) - 3 = -1$.
5. **c:** We need $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$. Checking $(30^\circ, 60^\circ, 90^\circ)$: $\left(\frac{\sqrt{3}}{2}\right)^2 + \left(\frac{1}{2}\right)^2 + 0^2 = \frac{3}{4} + \frac{1}{4} + 0 = 1$. All other triples fail to sum to $1$ ($\frac{3}{2}$, $\frac{3}{4}$, and $\frac{7}{4}$).
6. **a:** $\cos^2\frac{\pi}{3} + \cos^2\frac{\pi}{3} + \cos^2\gamma = 1 \implies \frac{1}{4} + \frac{1}{4} + \cos^2\gamma = 1 \implies \cos^2\gamma = \frac{1}{2}$. Since $\gamma$ is acute, $\cos\gamma = \frac{1}{\sqrt{2}} \implies \gamma = \frac{\pi}{4}$.
7. **d:** $\vec{AB} = (5 - 2,\ 3 - (-1),\ 3 - 3) = (3, 4, 0)$. Length $AB = \sqrt{3^2 + 4^2 + 0^2} = 5$. Thus DCs are $\left(\frac{3}{5}, \frac{4}{5}, 0\right)$.
8. **b:** $\left(\frac{1}{2}\right)^2 + \left(\frac{1}{2}\right)^2 + n^2 = 1 \implies \frac{1}{4} + \frac{1}{4} + n^2 = 1 \implies n^2 = \frac{1}{2} \implies n = \pm\frac{1}{\sqrt{2}}$.
9. **c:** $l = m = n = \cos\alpha > 0$. So $3\cos^2\alpha = 1 \implies \cos\alpha = \frac{1}{\sqrt{3}}$.
10. **d:** $\vec{AB} = (4 - 1,\ 0 - 2,\ 5 - 3) = (3, -2, 2)$. Projection $= \left\lvert 3\left(\frac{2}{3}\right) + (-2)\left(-\frac{1}{3}\right) + 2\left(\frac{2}{3}\right) \right\rvert = \left\lvert 2 + \frac{2}{3} + \frac{4}{3} \right\rvert = 4$.
11. **a:** Given $\beta = \gamma = \frac{\alpha}{2}$ (with $\alpha \in [0, \pi]$). Using $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$:
    $$\cos^2\alpha + 2\cos^2\frac{\alpha}{2} = 1$$
    Recall the trig identity $2\cos^2\frac{\alpha}{2} = 1 + \cos\alpha$. Substituting:
    $$\cos^2\alpha + (1 + \cos\alpha) = 1 \implies \cos^2\alpha + \cos\alpha = 0 \implies \cos\alpha(\cos\alpha + 1) = 0$$
    So $\cos\alpha = 0$ (giving $\alpha = \frac{\pi}{2}$) or $\cos\alpha = -1$ (giving $\alpha = \pi$). Thus $\beta = \frac{\alpha}{2}$ can be $\frac{\pi}{4}$ or $\frac{\pi}{2}$. Sum of all possible values of $\beta = \frac{\pi}{4} + \frac{\pi}{2} = \frac{3\pi}{4}$.
12. **b:** From $4l + m - n = 0$, we get $n = 4l + m$. Substitute into $2mn + 10nl + 3lm = 0$:
    $$2m(4l + m) + 10l(4l + m) + 3lm = 0$$
    $$(8lm + 2m^2) + (40l^2 + 10lm) + 3lm = 0 \implies 40l^2 + 21lm + 2m^2 = 0$$
    (Check $m = 0 \implies 40l^2 = 0 \implies l = n = 0$, impossible.) Divide by $m^2$ and put $t = \frac{l}{m}$:
    $$40t^2 + 21t + 2 = 0 \implies (8t + 1)(5t + 2) = 0 \implies t = -\frac{1}{8} \text{ or } -\frac{2}{5}$$
    - For $\frac{l}{m} = -\frac{1}{8}$: choose $l = -1, m = 8 \implies n = 4(-1) + 8 = 4$. DRs are $(-1, 8, 4)$ (magnitude $\sqrt{1 + 64 + 16} = \sqrt{81} = 9$).
    - For $\frac{l}{m} = -\frac{2}{5}$: choose $l = -2, m = 5 \implies n = 4(-2) + 5 = -3$. DRs are $(-2, 5, -3)$ (magnitude $\sqrt{4 + 25 + 9} = \sqrt{38}$).
    Acute angle cosine:
    $$\cos\theta = \frac{\lvert (-1)(-2) + 8(5) + 4(-3) \rvert}{9\sqrt{38}} = \frac{\lvert 2 + 40 - 12 \rvert}{9\sqrt{38}} = \frac{30}{9\sqrt{38}} = \frac{10}{3\sqrt{38}}$$
13. **a:** From $2l + 2m - n = 0$, we get $n = 2(l + m)$. Substitute into $lm + n(l + m) = 0$:
    $$lm + 2(l + m)^2 = 0 \implies 2l^2 + 5lm + 2m^2 = 0 \implies (2l + m)(l + 2m) = 0$$
    - Case 1: $m = -2l \implies n = 2(l - 2l) = -2l$. DRs are $(1, -2, -2)$.
    - Case 2: $l = -2m \implies n = 2(-2m + m) = -2m$. DRs are $(-2, 1, -2)$.
    Dot product of DRs: $1(-2) + (-2)(1) + (-2)(-2) = -2 - 2 + 4 = 0$. Therefore the lines are perpendicular: $\theta = \frac{\pi}{2}$.
14. **c:** From $l + m - n = 0$, we get $n = l + m$. Substitute into $l^2 + m^2 - n^2 = 0$:
    $$l^2 + m^2 - (l + m)^2 = 0 \implies -2lm = 0 \implies l = 0 \text{ or } m = 0$$
    - If $l = 0$: $n = m \implies$ DRs $(0, 1, 1)$.
    - If $m = 0$: $n = l \implies$ DRs $(1, 0, 1)$.
    Compute $\cos\alpha = \frac{\lvert 0(1) + 1(0) + 1(1) \rvert}{\sqrt{2}\sqrt{2}} = \frac{1}{2}$, so $\cos^2\alpha = \frac{1}{4}$ and $\sin^2\alpha = \frac{3}{4}$.
    Therefore $\sin^4\alpha + \cos^4\alpha = \left(\frac{3}{4}\right)^2 + \left(\frac{1}{4}\right)^2 = \frac{9}{16} + \frac{1}{16} = \frac{10}{16} = \frac{5}{8}$.
15. **d:** Compute the DRs of rays $\vec{PQ}$ and $\vec{PR}$:
    - $\vec{PQ} = (4 - 3,\ 6 - 2,\ 2 - 3) = (1, 4, -1)$, length $\sqrt{1 + 16 + 1} = \sqrt{18}$.
    - $\vec{PR} = (7 - 3,\ 3 - 2,\ 2 - 3) = (4, 1, -1)$, length $\sqrt{16 + 1 + 1} = \sqrt{18}$.
    Keep the exact directed signs (since we want the interior angle $\angle QPR$ at $P$):
    $$\cos(\angle QPR) = \frac{\vec{PQ} \cdot \vec{PR}}{\lvert \vec{PQ} \rvert\,\lvert \vec{PR} \rvert} = \frac{1(4) + 4(1) + (-1)(-1)}{\sqrt{18}\sqrt{18}} = \frac{9}{18} = \frac{1}{2} \implies \angle QPR = \frac{\pi}{3}$$

---



## Topic 11.3: Equation of a Line in Space (Vector, Cartesian and Two-Point Forms)

### Full Detailed Explanation

#### Everyday Intuition
Imagine a laser beam shooting straight across a dark room. To describe the exact path of that beam in 3D space, you only need two things: **one fixed point** $A$ that the beam passes through (where the laser pointer sits), and **one direction arrow** $\vec{b}$ telling you which way the beam aims. Starting at $A$, you can slide forward or backward along the arrow by any real number $\lambda$ steps ($\lambda > 0$ forward, $\lambda < 0$ backward, $\lambda = 0$ at $A$). Every single point on the laser beam is simply $A + \lambda\vec{b}$. That is literally the entire equation of a line in 3D!

#### Step-by-Step Concept Mechanism
In Class 10 (2D geometry), a single linear equation $ax + by + c = 0$ gave a line. In 3D space, a single linear equation gives a flat *sheet* (a plane), NOT a line! Instead, we describe a 3D line using a **parameter** $\lambda \in \mathbb{R}$:

1. **Vector Form (given point $\vec{a}$ and parallel direction $\vec{b} \neq \vec{0}$):**
   Let $P$ be any point on the line with position vector $\vec{r}$. Then $\vec{AP} = \vec{r} - \vec{a}$ is parallel to $\vec{b}$, so $\vec{r} - \vec{a} = \lambda\vec{b}$:
   $$\vec{r} = \vec{a} + \lambda\vec{b} \qquad (\lambda \in \mathbb{R})$$
2. **Cartesian (Symmetric) Form:** Put $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$, $\vec{a} = x_1\hat{i} + y_1\hat{j} + z_1\hat{k}$, and $\vec{b} = a\hat{i} + b\hat{j} + c\hat{k}$. Equate components:
   $$x = x_1 + a\lambda, \qquad y = y_1 + b\lambda, \qquad z = z_1 + c\lambda$$
   Eliminate $\lambda$ (solving each equation for $\lambda$):
   $$\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c} = \lambda$$
   **What if one direction ratio is $0$ (say $b = 0$)?** We still write $\dfrac{y - y_1}{0}$ as shorthand meaning $y - y_1 = 0$ (i.e., $y$ stays constant at $y_1$ for every point on the line!).
3. **General Point on a Line (your #1 JEE tool):** Always set the symmetric form equal to $\lambda$ and read off the general moving point:
   $$P(\lambda) = (x_1 + a\lambda,\ y_1 + b\lambda,\ z_1 + c\lambda)$$
4. **Two-Point Form (line joining $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$):** The direction vector is simply $\vec{b} = \vec{AB} = (x_2 - x_1, y_2 - y_1, z_2 - z_1)$, so:
   - Vector form: $\vec{r} = \vec{a} + \lambda(\vec{b} - \vec{a})$
   - Cartesian form: $\dfrac{x - x_1}{x_2 - x_1} = \dfrac{y - y_1}{y_2 - y_1} = \dfrac{z - z_1}{z_2 - z_1}$
5. **Standardizing a Messy Line Equation:** Before reading the point and DRs, ALWAYS make the coefficients of $x, y, z$ equal to **$+1$**!
   For example, rewrite $\dfrac{2 - x}{3} = \dfrac{3y - 6}{5} = \dfrac{z}{1}$ as:
   $$\frac{x - 2}{-3} = \frac{y - 2}{5/3} = \frac{z - 0}{1}$$
   Point is $(2, 2, 0)$ and DRs are $(-3, \frac{5}{3}, 1)$ (or multiplying by $3$: $(-9, 5, 3)$).
6. **Point at Distance $d$ from a Given Point $A$ on the Line:** Normalize the direction vector first to $\hat{b} = \dfrac{\vec{b}}{\lvert \vec{b} \rvert}$, then move $\pm d$ units:
   $$P = A \pm d\hat{b}$$
   (Always **two** points, one on each side of $A$!)

<svg viewBox="0 0 640 255" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrG113B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrG113G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrG113R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="247" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">3D Line Equation: r = a + &#x03BB;b (Sliding Along Direction b)</text>
  <!-- Origin O -->
  <circle cx="80" cy="205" r="4" fill="#B8860B"/>
  <text x="64" y="220" font-size="12" font-weight="bold" fill="currentColor">O</text>
  <!-- Infinite line L -->
  <line x1="125" y1="162" x2="555" y2="62" stroke="#64748B" stroke-width="2" stroke-dasharray="6,3"/>
  <text x="530" y="54" font-size="11.5" font-weight="bold" fill="#64748B">Line L</text>
  <!-- Fixed vector a -->
  <line x1="80" y1="205" x2="225" y2="140" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arrG113B)"/>
  <circle cx="228" cy="138" r="4.5" fill="#2563EB"/>
  <text x="142" y="162" font-size="12" font-weight="bold" fill="#2563EB">a</text>
  <text x="206" y="126" font-size="11.5" font-weight="bold" fill="#2563EB">A(x&#x2081;,y&#x2081;,z&#x2081;)</text>
  <!-- Vector r to P -->
  <line x1="80" y1="205" x2="418" y2="95" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arrG113R)"/>
  <circle cx="422" cy="93" r="4.5" fill="#DC2626"/>
  <text x="275" y="162" font-size="12" font-weight="bold" fill="#DC2626">r = a + &#x03BB;b</text>
  <text x="415" y="80" font-size="11.5" font-weight="bold" fill="#DC2626">P(x,y,z)</text>
  <!-- Step vector lambda b -->
  <line x1="228" y1="138" x2="418" y2="94" stroke="#0F9D58" stroke-width="3" marker-end="url(#arrG113G)"/>
  <text x="322" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">&#x03BB;b (&#x03BB; &gt; 0)</text>
  <!-- Reference direction vector b below -->
  <line x1="175" y1="214" x2="295" y2="186" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arrG113G)"/>
  <text x="242" y="216" font-size="11.5" font-weight="bold" fill="#0F9D58">direction b = (a, b, c)</text>
  <!-- Negative lambda point -->
  <circle cx="152" cy="156" r="3.5" fill="#64748B"/>
  <text x="128" y="148" font-size="10.5" fill="#64748B">&#x03BB; &lt; 0</text>
  <!-- Box on bottom right -->
  <rect x="404" y="156" width="218" height="82" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="416" y="177" font-size="11.5" font-weight="bold" fill="#B8860B">Distance d from A along L:</text>
  <text x="416" y="198" font-size="11" fill="currentColor">P = A &#x00B1; d &#x00B7; (b / |b|)</text>
  <text x="416" y="219" font-size="10.5" fill="#64748B">(Always two points: +d and -d)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Vector form:** $\vec{r} = \vec{a} + \lambda\vec{b}$, where $\lambda \in \mathbb{R}$, $\vec{a}$ is a known point's position vector, and $\vec{b} \neq \vec{0}$ is the direction vector.
- **Cartesian form:** $\dfrac{x - x_1}{a} = \dfrac{y - y_1}{b} = \dfrac{z - z_1}{c}$, where $(x_1, y_1, z_1)$ is a point on the line and $(a, b, c) \neq (0, 0, 0)$ are DRs.
- **Two-point Cartesian form:** $\dfrac{x - x_1}{x_2 - x_1} = \dfrac{y - y_1}{y_2 - y_1} = \dfrac{z - z_1}{z_2 - z_1}$ (for distinct points).
- **Special coordinate-plane intersections:**
  - Meets **$xy$-plane**: set $z = 0$ and solve for $\lambda$.
  - Meets **$yz$-plane**: set $x = 0$ and solve for $\lambda$.
  - Meets **$zx$-plane**: set $y = 0$ and solve for $\lambda$.
- **Testing intersection of two lines $L_1(\lambda)$ and $L_2(\mu)$:** Use **different** parameters $\lambda$ and $\mu$! Equate $x(\lambda) = x(\mu)$ and $y(\lambda) = y(\mu)$ to solve for $(\lambda, \mu)$, then **check** whether $z(\lambda) = z(\mu)$ holds too. If yes, they intersect; if no, they are skew (assuming non-parallel).

#### Common Mistakes & Traps
- **Reading DRs without making coefficients of $x, y, z$ equal to $+1$:** In $\dfrac{2 - x}{3} = \dfrac{3y - 1}{4} = \dfrac{z}{5}$, the DRs are $\left(-3, \dfrac{4}{3}, 5\right)$, NOT $(3, 4, 5)$!
- **Using the same parameter $\lambda$ on two different lines:** Always use $\lambda$ on $L_1$ and $\mu$ on $L_2$ when checking intersection!
- **Forgetting the third coordinate check for intersection:** Two non-parallel 3D lines almost always agree in $x$ and $y$ for some $(\lambda, \mu)$; they ONLY intersect if the **third** coordinate ($z$) matches simultaneously!
- **Assuming $0$ in a denominator means invalid:** $\dfrac{x - 1}{0} = \dfrac{y - 2}{3} = \dfrac{z + 1}{4}$ simply means $x = 1$ with DRs $(0, 3, 4)$ (so the general point is $(1, 2 + 3\lambda, -1 + 4\lambda)$).
- **Forgetting the $\pm$ sign when stepping distance $d$ from $A$:** Unless a condition specifies "farther from origin", "nearer to origin", or "non-negative coordinates", always consider both $+d\hat{b}$ and $-d\hat{b}$.

#### JEE Main Speed Shortcuts
- **Verify options by direct substitution:** If asked "which point lies on line $L$", plug each option $(x, y, z)$ into the three ratios $\dfrac{x-x_1}{a}, \dfrac{y-y_1}{b}, \dfrac{z-z_1}{c}$ — the right option makes all three ratios equal!
- **Distance along a line to a point $A$:** Using $P = (x_1 + a\lambda, y_1 + b\lambda, z_1 + c\lambda)$, distance $AP = \lvert \lambda \rvert \sqrt{a^2 + b^2 + c^2}$, so $\lambda = \pm\dfrac{d}{\sqrt{a^2 + b^2 + c^2}}$ directly.
- **Intersection of $x = y, z = 1$ style lines:** Rewrite $x = y, z = 1$ instantly as general point $(\lambda, \lambda, 1)$ with DRs $(1, 1, 0)$.

### Solved Examples (Topic 11.3)

#### Example 1 (Basic: Vector and Cartesian Equations)
Find the vector and Cartesian equations of the line passing through $(5, 2, -4)$ and parallel to $3\hat{i} + 2\hat{j} - 8\hat{k}$.
- **Solution:**
  Vector form: $\vec{r} = (5\hat{i} + 2\hat{j} - 4\hat{k}) + \lambda(3\hat{i} + 2\hat{j} - 8\hat{k})$.
  Cartesian form: $\dfrac{x - 5}{3} = \dfrac{y - 2}{2} = \dfrac{z + 4}{-8}$.

#### Example 2 (Basic-Intermediate: Standardizing a Non-Standard Line Equation)
Find a point on the line $\dfrac{2x - 4}{3} = \dfrac{1 - y}{2} = \dfrac{z + 5}{4}$ and its direction ratios, and find where it meets the $xy$-plane.
- **Solution:**
  Divide numerator and denominator of the first ratio by $2$ and the second by $-1$:
  $$\frac{x - 2}{3/2} = \frac{y - 1}{-2} = \frac{z + 5}{4} = \lambda$$
  Point: $(2, 1, -5)$. DRs: $\left(\frac{3}{2}, -2, 4\right)$, or multiplying by $2$: $(3, -4, 8)$.
  For the $xy$-plane, set $z = 0$: $4\lambda - 5 = 0 \implies \lambda = \frac{5}{4}$.
  So $x = 2 + \frac{15}{8} = \frac{31}{8}$, $y = 1 - \frac{5}{2} = -\frac{3}{2}$, giving $\left(\frac{31}{8}, -\frac{3}{2}, 0\right)$.

#### Example 3 (Intermediate: Checking Intersection of Two Lines)
Check whether the lines $\dfrac{x - 1}{2} = \dfrac{y - 2}{3} = \dfrac{z - 3}{4}$ and $\dfrac{x - 4}{5} = \dfrac{y - 1}{2} = z$ intersect; if so, find their point of intersection.
- **Solution:**
  General points: $P = (1 + 2\lambda, 2 + 3\lambda, 3 + 4\lambda)$ and $Q = (4 + 5\mu, 1 + 2\mu, \mu)$.
  Equate $x$ and $y$:
  $$1 + 2\lambda = 4 + 5\mu \implies 2\lambda - 5\mu = 3$$
  $$2 + 3\lambda = 1 + 2\mu \implies 3\lambda - 2\mu = -1$$
  Multiply the first by $3$ and second by $2$: $(6\lambda - 15\mu) - (6\lambda - 4\mu) = 9 - (-2) \implies -11\mu = 11 \implies \mu = -1$.
  Then $2\lambda + 5 = 3 \implies \lambda = -1$.
  Check $z$: $3 + 4(-1) = -1$ and $\mu = -1$. They match!
  Intersection point: $(-1, -1, -1)$.

#### Example 4 (Intermediate: Points at Fixed Distance Along a Line)
Find the points on $\dfrac{x - 1}{2} = \dfrac{y + 2}{-1} = \dfrac{z - 3}{2}$ at a distance of $6$ units from $A(1, -2, 3)$.
- **Solution:**
  DRs are $(2, -1, 2)$, whose magnitude is $\sqrt{4 + 1 + 4} = 3$.
  So $\lambda = \pm\dfrac{6}{3} = \pm 2$.
  - For $\lambda = 2$: $(1 + 4, -2 - 2, 3 + 4) = (5, -4, 7)$.
  - For $\lambda = -2$: $(1 - 4, -2 + 2, 3 - 4) = (-3, 0, -1)$.

#### Example 5 (JEE Main Level: Line Passing Through One Point & Parallel to Cross Product)
Find the point where the line through $P(2, -1, 3)$ perpendicular to both $\dfrac{x - 1}{2} = \dfrac{y + 1}{1} = \dfrac{z - 3}{-2}$ and $\dfrac{x - 3}{1} = \dfrac{y - 2}{3} = \dfrac{z + 2}{4}$ meets the $yz$-plane, and compute $PQ$.
- **Solution:**
  Direction of required line:
  $$(2, 1, -2) \times (1, 3, 4) = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 1 & -2 \\ 1 & 3 & 4 \end{vmatrix} = 10\hat{i} - 10\hat{j} + 5\hat{k} = 5(2\hat{i} - 2\hat{j} + \hat{k})$$
  Equation: $\dfrac{x - 2}{2} = \dfrac{y + 1}{-2} = \dfrac{z - 3}{1} = \lambda$.
  Meets $yz$-plane at $x = 0$: $2 + 2\lambda = 0 \implies \lambda = -1$, so $Q = (0, 1, 2)$.
  Distance $PQ = \sqrt{(0 - 2)^2 + (1 + 1)^2 + (2 - 3)^2} = \sqrt{4 + 4 + 1} = 3$.

### Try These (Topic 11.3)

1. **[Conceptual]** The Cartesian equation of the line passing through $(1, -2, 3)$ and parallel to $2\hat{i} + 3\hat{j} - 5\hat{k}$ is:
   a) $\dfrac{x - 1}{2} = \dfrac{y + 2}{3} = \dfrac{z - 3}{-5}$
   b) $\dfrac{x + 1}{2} = \dfrac{y - 2}{3} = \dfrac{z + 3}{-5}$
   c) $\dfrac{x - 2}{1} = \dfrac{y - 3}{-2} = \dfrac{z + 5}{3}$
   d) $\dfrac{x - 1}{2} = \dfrac{y - 2}{3} = \dfrac{z - 3}{5}$

2. **[Conceptual]** Direction ratios of the line $\dfrac{x - 1}{3} = \dfrac{2 - y}{4} = \dfrac{2z + 1}{6}$ are proportional to:
   a) $(3, 4, 6)$
   b) $(3, -4, 3)$
   c) $(3, -4, 6)$
   d) $(-3, 4, 3)$

3. **[Conceptual]** The equation of the $x$-axis in symmetric Cartesian form is:
   a) $\dfrac{x}{1} = \dfrac{y}{0} = \dfrac{z}{0}$
   b) $\dfrac{x}{0} = \dfrac{y}{1} = \dfrac{z}{1}$
   c) $\dfrac{x}{1} = \dfrac{y}{1} = \dfrac{z}{0}$
   d) $\dfrac{x}{0} = \dfrac{y}{1} = \dfrac{z}{0}$

4. **[Conceptual]** The line $\dfrac{x - 2}{1} = \dfrac{y + 1}{2} = \dfrac{z - 3}{-1}$ intersects the $xy$-plane at:
   a) $(5, 5, 0)$
   b) $(-1, -7, 0)$
   c) $(5, -5, 0)$
   d) $(2, -1, 0)$

5. **[Conceptual]** Which of the following points lies on the line $\dfrac{x + 1}{2} = \dfrac{y - 3}{-1} = \dfrac{z}{4}$?
   a) $(3, 1, 8)$
   b) $(1, 2, 2)$
   c) $(3, 2, 8)$
   d) $(1, 4, 4)$

6. **[Conceptual]** The Cartesian equation of the line passing through $(3, -2, -5)$ and $(3, -2, 6)$ is:
   a) $\dfrac{x - 3}{0} = \dfrac{y + 2}{0} = \dfrac{z + 5}{11}$
   b) $\dfrac{x - 3}{1} = \dfrac{y + 2}{1} = \dfrac{z + 5}{11}$
   c) $\dfrac{x - 3}{3} = \dfrac{y + 2}{-2} = \dfrac{z + 5}{11}$
   d) $\dfrac{x}{3} = \dfrac{y}{-2} = \dfrac{z}{1}$

7. **[Conceptual]** If $\dfrac{x - 1}{2} = \dfrac{y - 2}{3} = \dfrac{z - k}{4}$ passes through $(5, 8, 10)$, then $k$ equals:
   a) $1$
   b) $2$
   c) $3$
   d) $4$

8. **[Conceptual]** The line $\vec{r} = (2\hat{i} - \hat{j} + \hat{k}) + \lambda(\hat{i} + 2\hat{j} - 2\hat{k})$ meets the $yz$-plane at:
   a) $(0, -5, 5)$
   b) $(0, 3, -3)$
   c) $(0, -5, -3)$
   d) $(0, 5, -5)$

9. **[Conceptual]** A point on $\dfrac{x}{1} = \dfrac{y}{2} = \dfrac{z}{2}$ at a distance of $9$ units from the origin with positive coordinates is:
   a) $(1, 2, 2)$
   b) $(3, 6, 6)$
   c) $(2, 4, 4)$
   d) $(3, 3, 6)$

10. **[Conceptual]** The lines $\dfrac{x - 1}{1} = \dfrac{y - 2}{2} = \dfrac{z - 3}{3}$ and $\dfrac{x - 2}{2} = \dfrac{y - 4}{3} = \dfrac{z - 6}{4}$ intersect at:
    a) $(1, 2, 3)$
    b) $(2, 4, 6)$
    c) $(0, 0, 0)$
    d) They do not intersect

11. **[JEE Main 2024 Jan — 31 Jan Shift 2]** A line passes through $A(4, -6, -2)$ and $B(16, -2, 4)$. The point $P(a, b, c)$, where $a, b, c$ are non-negative integers, lies on the line $AB$ at a distance of $21$ units from $A$. The distance between $P(a, b, c)$ and $Q(4, -12, 3)$ is equal to:
    a) $20$
    b) $21$
    c) $22$
    d) $24$

12. **[JEE Main 2024 Apr — 04 Apr Shift 1]** Let the point, on the line passing through $P(1, -2, 3)$ and $Q(5, -4, 7)$, farther from the origin and at a distance of $9$ units from $P$, be $(\alpha, \beta, \gamma)$. Then $\alpha^2 + \beta^2 + \gamma^2$ is equal to:
    a) $165$
    b) $160$
    c) $155$
    d) $150$

13. **[JEE Main 2025 Jan]** Let $\vec{a} = \hat{i} + 2\hat{j} + \hat{k}$ and $\vec{b} = 2\hat{i} + 7\hat{j} + 3\hat{k}$. Let $L_1 : \vec{r} = (-\hat{i} + 2\hat{j} + \hat{k}) + \lambda\vec{a}$ and $L_2 : \vec{r} = (\hat{j} + \hat{k}) + \mu\vec{b}$ be two lines. If the line $L_3$ passes through the point of intersection of $L_1$ and $L_2$, and is parallel to $\vec{a} + \vec{b}$, then $L_3$ passes through the point:
    a) $(5, 17, 4)$
    b) $(2, 8, 5)$
    c) $(8, 26, 12)$
    d) $(-1, -1, 1)$

14. **[JEE Main 2025 Jan]** Let the line passing through $(-1, 2, 1)$ and parallel to $\dfrac{x - 1}{2} = \dfrac{y + 1}{3} = \dfrac{z}{4}$ intersect the line $\dfrac{x + 2}{3} = \dfrac{y - 3}{2} = \dfrac{z - 4}{1}$ at the point $P$. Then the distance of $P$ from $Q(4, -5, 1)$ is:
    a) $5$
    b) $5\sqrt{5}$
    c) $5\sqrt{6}$
    d) $10$

15. **[JEE Main 2024 Apr — 05 Apr Shift 1]** Let $d$ be the distance of the point of intersection of the lines $\dfrac{x + 6}{3} = \dfrac{y}{2} = \dfrac{z + 1}{1}$ and $\dfrac{x - 7}{4} = \dfrac{y - 9}{3} = \dfrac{z - 4}{2}$ from the point $(7, 8, 9)$. Then $d^2 + 6$ is equal to:
    a) $69$
    b) $78$
    c) $72$
    d) $75$

### Answer Key (Topic 11.3)
1. a
2. b
3. a
4. a
5. a
6. a
7. b
8. a
9. b
10. c
11. c
12. c
13. c
14. b
15. d

### Step-by-Step Solutions (Topic 11.3)
1. **a:** Direct substitution into $\dfrac{x - x_1}{a} = \dfrac{y - y_1}{b} = \dfrac{z - z_1}{c}$ gives $\dfrac{x - 1}{2} = \dfrac{y + 2}{3} = \dfrac{z - 3}{-5}$.
2. **b:** Standardize: $\dfrac{x - 1}{3} = \dfrac{y - 2}{-4} = \dfrac{z + 1/2}{3}$, so DRs are $(3, -4, 3)$.
3. **a:** The $x$-axis passes through $(0, 0, 0)$ with direction $(1, 0, 0)$, giving $\dfrac{x}{1} = \dfrac{y}{0} = \dfrac{z}{0}$ (meaning $y = 0, z = 0$).
4. **a:** Set $z = 0$: $\dfrac{0 - 3}{-1} = 3 = \lambda$. Then $x = 2 + 3 = 5$ and $y = -1 + 6 = 5$, giving $(5, 5, 0)$.
5. **a:** Check $(3, 1, 8)$: $\dfrac{3 + 1}{2} = 2$, $\dfrac{1 - 3}{-1} = 2$, $\dfrac{8}{4} = 2$ — all three equal $2$!
6. **a:** Direction vector is $(3 - 3, -2 - (-2), 6 - (-5)) = (0, 0, 11)$, so $\dfrac{x - 3}{0} = \dfrac{y + 2}{0} = \dfrac{z + 5}{11}$.
7. **b:** $\dfrac{5 - 1}{2} = 2 = \dfrac{8 - 2}{3}$, so $\dfrac{10 - k}{4} = 2 \implies 10 - k = 8 \implies k = 2$.
8. **a:** Set $x = 0$: $2 + \lambda = 0 \implies \lambda = -2$. Then $y = -1 + 2(-2) = -5$ and $z = 1 - 2(-2) = 5$, giving $(0, -5, 5)$.
9. **b:** DRs $(1, 2, 2)$ have magnitude $\sqrt{1 + 4 + 4} = 3$. Move $+9$ units: $\lambda = \dfrac{9}{3} = 3$, giving $(3, 6, 6)$.
10. **c:** General points are $(1 + \lambda, 2 + 2\lambda, 3 + 3\lambda)$ and $(2 + 2\mu, 4 + 3\mu, 6 + 4\mu)$. At $\lambda = -1, \mu = -1$, both give $(0, 0, 0)$!
11. **c:** Direction vector $\vec{AB} = (12, 4, 6) = 2(6, 2, 3)$, unit vector $= \dfrac{1}{7}(6, 2, 3)$.
    Moving $\pm 21$ units from $A(4, -6, -2)$ gives $P = (4, -6, -2) \pm 3(6, 2, 3)$, i.e., $(22, 0, 7)$ or $(-14, -12, -11)$.
    Since $a, b, c \ge 0$, we pick $P(22, 0, 7)$.
    Then $PQ = \sqrt{(22 - 4)^2 + (0 + 12)^2 + (7 - 3)^2} = \sqrt{324 + 144 + 16} = \sqrt{484} = 22$.
12. **c:** $\vec{PQ} = (4, -2, 4)$ has magnitude $\sqrt{16 + 4 + 16} = 6$, so unit vector $= \dfrac{1}{3}(2, -1, 2)$.
    Moving $\pm 9$ units from $P(1, -2, 3)$ gives $(1, -2, 3) \pm 3(2, -1, 2)$, i.e., $(7, -5, 9)$ or $(-5, 1, -3)$.
    Distances squared from origin: $7^2 + (-5)^2 + 9^2 = 155$ and $(-5)^2 + 1^2 + (-3)^2 = 35$.
    The farther point is $(7, -5, 9)$, so $\alpha^2 + \beta^2 + \gamma^2 = 155$.
13. **c:** Equate coordinates of $L_1$ and $L_2$:
    $$\lambda - 1 = 2\mu, \qquad 2\lambda + 2 = 1 + 7\mu, \qquad \lambda + 1 = 1 + 3\mu$$
    From the third equation, $\lambda = 3\mu$. Substitute into the first: $3\mu - 1 = 2\mu \implies \mu = 1, \lambda = 3$.
    Check the second: $2(3) + 2 = 8 = 1 + 7(1)$. Valid!
    Intersection point is $(2, 8, 4)$, and direction of $L_3$ is $\vec{a} + \vec{b} = (3, 9, 4)$.
    So $L_3 : \vec{r} = (2, 8, 4) + t(3, 9, 4)$. Putting $t = 2$ gives $(8, 26, 12)$.
14. **b:** Line $L_1$ is $\dfrac{x + 1}{2} = \dfrac{y - 2}{3} = \dfrac{z - 1}{4} = \lambda$, general point $(2\lambda - 1, 3\lambda + 2, 4\lambda + 1)$.
    Line $L_2$ has general point $(3\mu - 2, 2\mu + 3, \mu + 4)$.
    From $z$: $\mu = 4\lambda - 3$. Substitute into $x$: $2\lambda - 1 = 3(4\lambda - 3) - 2 \implies 10\lambda = 10 \implies \lambda = 1, \mu = 1$.
    Check $y$: $3(1) + 2 = 5 = 2(1) + 3$. Thus $P = (1, 5, 5)$.
    Distance $PQ = \sqrt{(1 - 4)^2 + (5 + 5)^2 + (5 - 1)^2} = \sqrt{9 + 100 + 16} = \sqrt{125} = 5\sqrt{5}$.
15. **d:** Equate $(3\lambda - 6, 2\lambda, \lambda - 1) = (4\mu + 7, 3\mu + 9, 2\mu + 4)$:
    $$3\lambda - 4\mu = 13, \qquad 2\lambda - 3\mu = 9$$
    Multiply the first by $2$ and second by $3$: $(6\lambda - 8\mu) - (6\lambda - 9\mu) = 26 - 27 \implies \mu = -1$, so $\lambda = 3$.
    Check $z$: $3 - 1 = 2 = 2(-1) + 4$. Intersection point is $(3, 6, 2)$.
    Thus $d^2 = (7 - 3)^2 + (8 - 6)^2 + (9 - 2)^2 = 16 + 4 + 49 = 69$, so $d^2 + 6 = 75$.


---

## Topic 11.4: Angle Between Two Lines, Foot of Perpendicular, Distance from a Point & Mirror Image

### Full Detailed Explanation

#### Everyday Intuition
Stand on the edge of a straight railway track and look across at a streetlight standing beside it. The **foot of the perpendicular** $M$ is the exact spot on the track closest to the streetlight—where a taut rope tied to the base of the pole hits the track at $90^\circ$. The length of that rope is the **perpendicular distance** from the point to the line. Now imagine the track is a giant mirror: the **mirror image** $Q$ sits directly across the track at the exact same distance behind $M$, so $M$ is simply the **midpoint** of $P$ and $Q$!

#### Step-by-Step Concept Mechanism
1. **Angle Between Two Lines:** If lines $L_1$ and $L_2$ have direction vectors $\vec{b}_1 = (a_1, b_1, c_1)$ and $\vec{b}_2 = (a_2, b_2, c_2)$, the **acute** angle $\theta \in [0, \frac{\pi}{2}]$ between them uses the dot product with an absolute value:
   $$\cos\theta = \frac{\lvert \vec{b}_1 \cdot \vec{b}_2 \rvert}{\lvert \vec{b}_1 \rvert \lvert \vec{b}_2 \rvert} = \frac{\lvert a_1 a_2 + b_1 b_2 + c_1 c_2 \rvert}{\sqrt{a_1^2 + b_1^2 + c_1^2}\sqrt{a_2^2 + b_2^2 + c_2^2}}$$
   - **Perpendicular lines:** $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0$.
   - **Parallel lines:** $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$ (or $\vec{b}_1 \times \vec{b}_2 = \vec{0}$).
2. **Foot of the Perpendicular $M$ from $P(x_0, y_0, z_0)$ onto $L : \dfrac{x-x_1}{a} = \dfrac{y-y_1}{b} = \dfrac{z-z_1}{c} = \lambda$:**
   - **Step 1:** Write the general point on $L$: $M(\lambda) = (x_1 + a\lambda,\ y_1 + b\lambda,\ z_1 + c\lambda)$.
   - **Step 2:** Compute vector $\vec{PM} = (x_1 + a\lambda - x_0,\ y_1 + b\lambda - y_0,\ z_1 + c\lambda - z_0)$.
   - **Step 3:** Enforce $\vec{PM} \perp \vec{b}$, i.e., $\vec{PM} \cdot (a, b, c) = 0$. Solve this single linear equation for $\lambda$.
   - **Step 4:** Plug $\lambda$ back into $M(\lambda)$ to get the exact foot of perpendicular $M$!
3. **Perpendicular Distance $d$ from $P$ to $L$ (Two ways!):**
   - **Method A (via foot $M$):** $d = PM = \sqrt{(x_M - x_0)^2 + (y_M - y_0)^2 + (z_M - z_0)^2}$.
   - **Method B (Cross-product shortcut — skips finding $M$!):** Pick any known point $A(x_1, y_1, z_1)$ on $L$:
     $$d = \frac{\lvert \vec{AP} \times \vec{b} \rvert}{\lvert \vec{b} \rvert}$$
4. **Mirror Image $Q(\alpha, \beta, \gamma)$ of $P$ in Line $L$:**
   Once you find foot $M$, $M$ is the midpoint of $PQ$, so:
   $$Q = 2M - P = (2x_M - x_0,\ 2y_M - y_0,\ 2z_M - z_0)$$
   Also, the perpendicular distance from $Q$ to $P$ is $2d$, and $\vec{PQ} \cdot \vec{b} = 0$ always!
5. **Distance of $P$ from Line $L_1$ *along* a Given Direction (Line $L_2$):**
   Draw a line through $P$ parallel to $L_2$'s direction $\vec{b}_2$, find the exact point $Q$ where this line intersects $L_1$, and compute the Euclidean distance $PQ$! (Do NOT use the perpendicular formula here!)

<svg viewBox="0 0 640 255" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrG114B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrG114R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="247" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Foot of Perpendicular M, Distance d &amp; Mirror Image Q in Line L</text>
  <!-- Line L -->
  <line x1="60" y1="140" x2="430" y2="140" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arrG114B)"/>
  <text x="438" y="144" font-size="12" font-weight="bold" fill="#2563EB">Line L (dir b)</text>
  <!-- Point A on line -->
  <circle cx="115" cy="140" r="4" fill="#B8860B"/>
  <text x="106" y="160" font-size="11.5" font-weight="bold" fill="#B8860B">A</text>
  <!-- Point P above, foot M, image Q below -->
  <circle cx="275" cy="58" r="5" fill="#DC2626"/>
  <text x="287" y="62" font-size="12" font-weight="bold" fill="#DC2626">P(x&#x2080;, y&#x2080;, z&#x2080;)</text>
  <circle cx="275" cy="140" r="5" fill="#0F9D58"/>
  <text x="285" y="131" font-size="12" font-weight="bold" fill="#0F9D58">M (Foot)</text>
  <circle cx="275" cy="222" r="5" fill="#2563EB"/>
  <text x="287" y="226" font-size="12" font-weight="bold" fill="#2563EB">Q = 2M - P (Image)</text>
  <!-- Perpendicular segment PMQ -->
  <line x1="275" y1="63" x2="275" y2="217" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Hypotenuse AP -->
  <line x1="115" y1="140" x2="271" y2="61" stroke="#64748B" stroke-width="1.8" marker-end="url(#arrG114R)"/>
  <text x="172" y="92" font-size="11.5" fill="#64748B">AP</text>
  <!-- Right angle symbol -->
  <polyline points="261,140 261,126 275,126" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <!-- Distance marks -->
  <text x="262" y="102" text-anchor="end" font-size="12" font-weight="bold" fill="#DC2626">d</text>
  <text x="262" y="185" text-anchor="end" font-size="12" font-weight="bold" fill="#DC2626">d</text>
  <!-- Formulas box -->
  <rect x="444" y="54" width="176" height="172" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="455" y="76" font-size="11.5" font-weight="bold" fill="#B8860B">3-Step Recipe</text>
  <text x="455" y="99" font-size="10.8" fill="currentColor">1. M = A + &#x03BB;b</text>
  <text x="455" y="121" font-size="10.8" fill="currentColor">2. PM &#x00B7; b = 0 &#x21D2; &#x03BB;</text>
  <text x="455" y="143" font-size="10.8" fill="currentColor">3. Image Q = 2M - P</text>
  <line x1="455" y1="158" x2="608" y2="158" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="455" y="179" font-size="10.8" font-weight="bold" fill="#0F9D58">Fast Distance:</text>
  <text x="455" y="201" font-size="10.8" fill="currentColor">d = |AP &#x00D7; b| / |b|</text>
  <text x="455" y="218" font-size="10" fill="#64748B">(Skips finding M!)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Acute angle between two lines:** $\cos\theta = \dfrac{\lvert \vec{b}_1 \cdot \vec{b}_2 \rvert}{\lvert \vec{b}_1 \rvert \lvert \vec{b}_2 \rvert}$, valid for non-zero direction vectors $\vec{b}_1, \vec{b}_2$.
- **Foot of perpendicular $M$:** $M = A + \lambda\vec{b}$ where $\lambda = \dfrac{\vec{AP}\cdot\vec{b}}{\lvert \vec{b} \rvert^2}$! (Super fast one-line formula!)
- **Perpendicular distance:** $d = \lvert \vec{PM} \rvert = \dfrac{\lvert \vec{AP} \times \vec{b} \rvert}{\lvert \vec{b} \rvert} = \sqrt{\lvert \vec{AP} \rvert^2 - \left(\dfrac{\vec{AP}\cdot\vec{b}}{\lvert \vec{b} \rvert}\right)^2}$.
- **Mirror image $Q$:** $Q = 2M - P$. Also satisfies $\vec{PQ}\cdot\vec{b} = 0$ (i.e., $a\alpha + b\beta + c\gamma = ax_0 + by_0 + cz_0$).

#### Common Mistakes & Traps
- **Returning $M$ instead of $Q$ (or forgetting $Q = 2M - P$):** Always re-read whether the question asks for *foot of perpendicular* ($M$) or *mirror image* ($Q$).
- **Using $P - 2M$ instead of $2M - P$:** Since $\dfrac{P + Q}{2} = M$, solving for $Q$ gives $Q = 2M - P$.
- **Forgetting to standardize non-unit coefficients of $x, y, z$ before testing right angle:** In $\dfrac{2 - x}{3} = \dfrac{3y - 2}{4\lambda + 1} = \dfrac{4 - z}{1}$, you must negate the $x$ and $z$ DRs and divide the $y$ DR by $3$!
- **Computing perpendicular distance when the question says "distance along line $L_2$":** "Along" means oblique distance parallel to $L_2$ — intersect the line through $P$ parallel to $L_2$ with $L_1$, then find $PQ$.
- **Forgetting $\lambda = \dfrac{\vec{AP}\cdot\vec{b}}{\lvert \vec{b} \rvert^2}$ sign check:** Always verify $\vec{PM}\cdot\vec{b} = 0$ mentally after finding $M$.

#### JEE Main Speed Shortcuts
- **Instant dot-value of the image:** If $Q(\alpha, \beta, \gamma)$ is the mirror image of $P(x_0, y_0, z_0)$ in a line with DRs $(a, b, c)$, then $a\alpha + b\beta + c\gamma = ax_0 + by_0 + cz_0$ **immediately**, without computing $\lambda$ or $M$! (Because $\vec{PQ} \perp \vec{b}$.)
- **One-line $\lambda$ for foot $M$:** $\lambda = \dfrac{\vec{AP}\cdot\vec{b}}{\lvert \vec{b} \rvert^2}$.
- **Pythagoras distance formula:** $d^2 = \lvert \vec{AP} \rvert^2 - \left(\dfrac{\vec{AP}\cdot\vec{b}}{\lvert \vec{b} \rvert}\right)^2$ avoids computing a $3\times 3$ cross product!
- **Distance of $P(x_0, y_0, z_0)$ from coordinate axes:** from $x$-axis $= \sqrt{y_0^2 + z_0^2}$; from $y$-axis $= \sqrt{x_0^2 + z_0^2}$; from $z$-axis $= \sqrt{x_0^2 + y_0^2}$.

### Solved Examples (Topic 11.4)

#### Example 1 (Basic: Acute Angle Between Two Lines)
Find the acute angle between $\dfrac{x - 1}{2} = \dfrac{y + 3}{-2} = \dfrac{z}{1}$ and $\dfrac{x + 2}{1} = \dfrac{y - 1}{2} = \dfrac{z + 1}{2}$.
- **Solution:**
  $\vec{b}_1 = (2, -2, 1)$ ($\lvert\vec{b}_1\rvert = 3$), $\vec{b}_2 = (1, 2, 2)$ ($\lvert\vec{b}_2\rvert = 3$).
  $$\cos\theta = \frac{\lvert 2(1) + (-2)(2) + 1(2) \rvert}{3 \times 3} = \frac{\lvert 2 - 4 + 2 \rvert}{9} = 0 \implies \theta = \frac{\pi}{2}$$

#### Example 2 (Basic-Intermediate: Foot of Perpendicular and Distance)
Find the foot of the perpendicular $M$ and distance $d$ from $P(1, 0, 2)$ to the line $\dfrac{x + 1}{1} = \dfrac{y - 2}{2} = \dfrac{z + 3}{2}$.
- **Solution:**
  Take $A(-1, 2, -3)$, $\vec{b} = (1, 2, 2)$, so $\vec{AP} = (2, -2, 5)$ and $\lvert \vec{b} \rvert^2 = 9$.
  $$\lambda = \frac{\vec{AP}\cdot\vec{b}}{\lvert \vec{b} \rvert^2} = \frac{2 - 4 + 10}{9} = \frac{8}{9}$$
  Wait: check $M = A + \frac{8}{9}(1, 2, 2) = \left(-\frac{1}{9}, \frac{34}{9}, -\frac{11}{9}\right)$.
  Check $\vec{PM}\cdot\vec{b} = \left(-\frac{10}{9}, \frac{34}{9}, -\frac{29}{9}\right)\cdot(1,2,2) = \frac{-10 + 68 - 58}{9} = 0$!
  Distance $d = \sqrt{\lvert \vec{AP} \rvert^2 - \frac{64}{9}} = \sqrt{33 - \frac{64}{9}} = \sqrt{\frac{233}{9}} = \frac{\sqrt{233}}{3}$.

#### Example 3 (Intermediate: Mirror Image in a Line)
Find the mirror image $Q$ of $P(1, 6, 3)$ in the line $\dfrac{x}{1} = \dfrac{y - 1}{2} = \dfrac{z - 2}{3}$.
- **Solution:**
  Take $A(0, 1, 2)$, $\vec{b} = (1, 2, 3)$, $\vec{AP} = (1, 5, 1)$, $\lvert \vec{b} \rvert^2 = 14$.
  $$\lambda = \frac{1(1) + 5(2) + 1(3)}{14} = \frac{14}{14} = 1$$
  So foot $M = (0 + 1, 1 + 2, 2 + 3) = (1, 3, 5)$.
  Image $Q = 2M - P = (2 - 1, 6 - 6, 10 - 3) = (1, 0, 7)$.

#### Example 4 (Intermediate: Distance Along a Given Line)
Find the distance of $P(7, -2, 11)$ from the line $L_1 : \dfrac{x - 6}{1} = \dfrac{y - 4}{0} = \dfrac{z - 8}{3}$ along the line $L_2 : \dfrac{x - 5}{2} = \dfrac{y - 1}{-3} = \dfrac{z - 5}{6}$.
- **Solution:**
  Line through $P$ parallel to $L_2$: $B(\lambda) = (7 + 2\lambda, -2 - 3\lambda, 11 + 6\lambda)$.
  For $B$ to lie on $L_1$, we need $y = 4$: $-2 - 3\lambda = 4 \implies \lambda = -2$.
  Plug $\lambda = -2$: $B = (3, 4, -1)$. Check $L_1$: $\frac{3-6}{1} = -3$ and $\frac{-1-8}{3} = -3$!
  Distance $PB = \sqrt{(7 - 3)^2 + (-2 - 4)^2 + (11 + 1)^2} = \sqrt{16 + 36 + 144} = \sqrt{196} = 14$.

#### Example 5 (JEE Main Level: Area of Triangle via Perpendicular Distance)
In $\triangle ABC$, $B = (1, 2, 3)$, and vertices $A, C$ lie on $L : \dfrac{x - 6}{3} = \dfrac{y - 7}{2} = \dfrac{z - 7}{-2}$ with $AC = 6$. Find the area of $\triangle ABC$.
- **Solution:**
  The height from $B$ to base $AC$ is the perpendicular distance from $B(1, 2, 3)$ to $L$.
  With $P_0(6, 7, 7)$ and $\vec{b} = (3, 2, -2)$, we get $\vec{P_0 B} = (-5, -5, -4)$ and $\lvert \vec{b} \rvert^2 = 17$.
  $$\lambda = \frac{-15 - 10 + 8}{17} = \frac{-17}{17} = -1$$
  So foot $M = (6 - 3, 7 - 2, 7 + 2) = (3, 5, 9)$.
  Height $BM = \sqrt{(3 - 1)^2 + (5 - 2)^2 + (9 - 3)^2} = \sqrt{4 + 9 + 36} = 7$.
  Area $= \dfrac{1}{2} \times AC \times BM = \dfrac{1}{2} \times 6 \times 7 = 21$ sq. units.

### Try These (Topic 11.4)

1. **[Conceptual]** The cosine of the acute angle between $\dfrac{x}{2} = \dfrac{y}{2} = \dfrac{z}{1}$ and $\dfrac{x}{6} = \dfrac{y}{-3} = \dfrac{z}{2}$ is:
   a) $\dfrac{8}{21}$
   b) $\dfrac{10}{21}$
   c) $\dfrac{14}{21}$
   d) $\dfrac{4}{7}$

2. **[Conceptual]** The lines $\dfrac{x - 1}{-3} = \dfrac{y - 2}{2k} = \dfrac{z - 3}{2}$ and $\dfrac{x - 1}{3k} = \dfrac{y - 1}{1} = \dfrac{z - 6}{-5}$ are perpendicular when $k$ equals:
   a) $-\dfrac{10}{7}$
   b) $\dfrac{10}{7}$
   c) $-\dfrac{7}{10}$
   d) $\dfrac{5}{7}$

3. **[Conceptual]** The perpendicular distance of the point $P(3, 4, 5)$ from the $z$-axis is:
   a) $3$
   b) $4$
   c) $5$
   d) $\sqrt{34}$

4. **[Conceptual]** The foot of the perpendicular from $(2, -1, 5)$ on the $x$-axis is:
   a) $(2, 0, 0)$
   b) $(0, -1, 0)$
   c) $(0, 0, 5)$
   d) $(2, -1, 0)$

5. **[Conceptual]** The mirror image of $(1, 3, -4)$ in the $y$-axis is:
   a) $(-1, 3, 4)$
   b) $(1, -3, -4)$
   c) $(-1, -3, 4)$
   d) $(1, 3, 4)$

6. **[Conceptual]** The perpendicular distance of $(0, 0, 0)$ from $\dfrac{x - 1}{0} = \dfrac{y - 2}{1} = \dfrac{z - 3}{0}$ is:
   a) $\sqrt{5}$
   b) $\sqrt{10}$
   c) $\sqrt{13}$
   d) $1$

7. **[Conceptual]** If $M(2, 3, 1)$ is the foot of the perpendicular from $P(4, 1, -2)$ to a line $L$, then the mirror image of $P$ in $L$ is:
   a) $(0, 5, 4)$
   b) $(3, 2, -1/2)$
   c) $(6, -1, -5)$
   d) $(0, 5, -4)$

8. **[Conceptual]** If the lines $\dfrac{x - 1}{2} = \dfrac{y + 1}{k} = \dfrac{z}{4}$ and $\dfrac{x}{1} = \dfrac{y - 2}{-3} = \dfrac{z + 1}{2}$ are parallel, then $k$ equals:
   a) $-6$
   b) $6$
   c) $-3$
   d) $-1.5$

9. **[Conceptual]** The perpendicular distance from $P(2, 1, 0)$ to $\vec{r} = \lambda(\hat{i} + \hat{j} + \hat{k})$ is:
   a) $\sqrt{2}$
   b) $2$
   c) $\sqrt{3}$
   d) $\sqrt{6}$

10. **[Conceptual]** If $Q(\alpha, \beta, \gamma)$ is the image of $P(1, 2, 3)$ in a line with direction ratios $(2, -1, 1)$, then $2\alpha - \beta + \gamma$ equals:
    a) $0$
    b) $3$
    c) $6$
    d) $7$

11. **[JEE Main 2024 Apr — 05 Apr Shift 1]** If the line $\dfrac{2 - x}{3} = \dfrac{3y - 2}{4\lambda + 1} = 4 - z$ makes a right angle with the line $\dfrac{x + 3}{3\mu} = \dfrac{1 - 2y}{6} = \dfrac{5 - z}{7}$, then $4\lambda + 9\mu$ is equal to:
    a) $4$
    b) $13$
    c) $5$
    d) $6$

12. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Let $(\alpha, \beta, \gamma)$ be the coordinates of the foot of the perpendicular drawn from $(5, 4, 2)$ on the line $\vec{r} = (-\hat{i} + 3\hat{j} + \hat{k}) + \lambda(2\hat{i} + 3\hat{j} - \hat{k})$. Then the length of the projection of $\alpha\hat{i} + \beta\hat{j} + \gamma\hat{k}$ on $6\hat{i} + 2\hat{j} + 3\hat{k}$ is:
    a) $\dfrac{15}{7}$
    b) $4$
    c) $\dfrac{18}{7}$
    d) $3$

13. **[JEE Main 2025 Jan]** If the image of the point $(4, 4, 3)$ in the line $\dfrac{x - 1}{2} = \dfrac{y - 2}{1} = \dfrac{z - 1}{3}$ is $(\alpha, \beta, \gamma)$, then $\alpha + \beta + \gamma$ is equal to:
    a) $9$
    b) $12$
    c) $7$
    d) $8$

14. **[JEE Main 2024 Jan — 31 Jan Shift 2]** Let $(\alpha, \beta, \gamma)$ be the mirror image of the point $(2, 3, 5)$ in the line $\dfrac{x - 1}{2} = \dfrac{y - 2}{3} = \dfrac{z - 3}{4}$. Then $2\alpha + 3\beta + 4\gamma$ is equal to:
    a) $32$
    b) $33$
    c) $31$
    d) $34$

15. **[JEE Main 2025 Jan]** The perpendicular distance of the line $\dfrac{x - 1}{2} = \dfrac{y + 2}{-1} = \dfrac{z + 3}{2}$ from the point $P(2, -10, 1)$ is:
    a) $6$
    b) $5\sqrt{2}$
    c) $4\sqrt{3}$
    d) $3\sqrt{5}$

### Answer Key (Topic 11.4)
1. a
2. a
3. c
4. a
5. a
6. b
7. a
8. a
9. a
10. b
11. d
12. c
13. a
14. b
15. d

### Step-by-Step Solutions (Topic 11.4)
1. **a:** $\cos\theta = \dfrac{\lvert 2(6) + 2(-3) + 1(2) \rvert}{\sqrt{4+4+1}\sqrt{36+9+4}} = \dfrac{\lvert 12 - 6 + 2 \rvert}{3 \times 7} = \dfrac{8}{21}$.
2. **a:** Dot product of DRs $= 0$: $-3(3k) + 2k(1) + 2(-5) = 0 \implies -7k - 10 = 0 \implies k = -\dfrac{10}{7}$.
3. **c:** Distance from $z$-axis $= \sqrt{x^2 + y^2} = \sqrt{3^2 + 4^2} = 5$.
4. **a:** Every point on the $x$-axis has $y = z = 0$; the closest to $(2, -1, 5)$ is $(2, 0, 0)$.
5. **a:** Foot on $y$-axis is $(0, 3, 0)$, so image $= 2(0, 3, 0) - (1, 3, -4) = (-1, 3, 4)$.
6. **b:** Line is $x = 1, z = 3$ (parallel to $y$-axis). Closest point to origin is $(1, 0, 3)$, distance $= \sqrt{1 + 0 + 9} = \sqrt{10}$.
7. **a:** Image $Q = 2M - P = (4 - 4, 6 - 1, 2 - (-2)) = (0, 5, 4)$.
8. **a:** Proportional DRs: $\dfrac{2}{1} = \dfrac{k}{-3} = \dfrac{4}{2} = 2 \implies k = -6$.
9. **a:** Take $A(0,0,0)$, $\vec{AP} = (2, 1, 0)$, $\vec{b} = (1, 1, 1)$. $\lambda = \dfrac{2+1+0}{3} = 1$, foot $M(1, 1, 1)$. $PM = \sqrt{1 + 0 + 1} = \sqrt{2}$.
10. **b:** Because $\vec{PQ} \perp (2, -1, 1)$, we have $2\alpha - \beta + \gamma = 2(1) - 2 + 3 = 3$.
11. **d:** Standardize both lines first so coefficients of $x, y, z$ are $+1$:
    - Line 1: $\dfrac{x - 2}{-3} = \dfrac{y - 2/3}{(4\lambda + 1)/3} = \dfrac{z - 4}{-1}$, DRs $= \left(-3,\ \dfrac{4\lambda + 1}{3},\ -1\right)$.
    - Line 2: $\dfrac{x + 3}{3\mu} = \dfrac{y - 1/2}{-3} = \dfrac{z - 5}{-7}$, DRs $= (3\mu,\ -3,\ -7)$.
    Enforce perpendicularity:
    $$(-3)(3\mu) + \left(\frac{4\lambda + 1}{3}\right)(-3) + (-1)(-7) = 0 \implies -9\mu - 4\lambda - 1 + 7 = 0 \implies 4\lambda + 9\mu = 6$$
12. **c:** General point on line: $M = (-1 + 2\lambda, 3 + 3\lambda, 1 - \lambda)$. With $P(5, 4, 2)$, $\vec{PM} = (2\lambda - 6, 3\lambda - 1, -\lambda - 1)$.
    Enforce $\vec{PM}\cdot(2, 3, -1) = 0$:
    $$2(2\lambda - 6) + 3(3\lambda - 1) - 1(-\lambda - 1) = 0 \implies 14\lambda - 14 = 0 \implies \lambda = 1$$
    So foot $(\alpha, \beta, \gamma) = (1, 6, 0)$.
    Length of projection on $(6, 2, 3)$: $\dfrac{\lvert 1(6) + 6(2) + 0(3) \rvert}{\sqrt{36 + 4 + 9}} = \dfrac{18}{7}$.
13. **a:** General point $M = (2r + 1, r + 2, 3r + 1)$. With $P(4, 4, 3)$, $\vec{PM} = (2r - 3, r - 2, 3r - 2)$.
    Enforce $\vec{PM}\cdot(2, 1, 3) = 0$:
    $$2(2r - 3) + (r - 2) + 3(3r - 2) = 0 \implies 14r - 14 = 0 \implies r = 1$$
    So $M = (3, 3, 4)$, and image $Q = 2M - P = (6 - 4, 6 - 4, 8 - 3) = (2, 2, 5)$.
    Thus $\alpha + \beta + \gamma = 2 + 2 + 5 = 9$.
14. **b:** Since $Q(\alpha, \beta, \gamma)$ is the mirror image of $P(2, 3, 5)$ in a line with DRs $(2, 3, 4)$, the segment $\vec{PQ}$ is perpendicular to $(2, 3, 4)$:
    $$(\alpha - 2, \beta - 3, \gamma - 5)\cdot(2, 3, 4) = 0 \implies 2\alpha + 3\beta + 4\gamma = 2(2) + 3(3) + 4(5) = 33$$
15. **d:** General point $M = (2\lambda + 1, -\lambda - 2, 2\lambda - 3)$. With $P(2, -10, 1)$, $\vec{PM} = (2\lambda - 1, -\lambda + 8, 2\lambda - 4)$.
    Enforce $\vec{PM}\cdot(2, -1, 2) = 0$:
    $$2(2\lambda - 1) - (-\lambda + 8) + 2(2\lambda - 4) = 0 \implies 9\lambda - 18 = 0 \implies \lambda = 2$$
    So $M = (5, -4, 1)$, and $PM = \sqrt{(5 - 2)^2 + (-4 + 10)^2 + (1 - 1)^2} = \sqrt{9 + 36} = 3\sqrt{5}$.


---

## Topic 11.5: Skew Lines, Shortest Distance, Parallel Lines & Line of Shortest Distance

### Full Detailed Explanation

#### Everyday Intuition
Look up at two high-flying airplanes crossing the sky at different heights—one heading north at $30{,}000\text{ ft}$ and the other heading east at $35{,}000\text{ ft}$. Their paths are **not parallel** (they point in different directions), yet they **never collide** (they do not intersect because they sit at different altitudes). In 3D space, two lines that are neither parallel nor intersecting are called **skew lines**! The vertical gap directly between the two paths ($5{,}000\text{ ft}$) is perpendicular to *both* flight paths simultaneously—it is the unique **shortest distance (SD)** between them.

#### Step-by-Step Concept Mechanism
1. **The Four Possible Relationships Between Two Lines in 3D:**
   - **Coincident:** same direction, share all points ($SD = 0$).
   - **Parallel (distinct):** $\vec{b}_2 = k\vec{b}_1$, do not intersect ($SD > 0$).
   - **Intersecting:** non-parallel, meet at one point ($SD = 0$, coplanar).
   - **Skew:** non-parallel, never meet ($SD > 0$, non-coplanar).
2. **Shortest Distance Between Skew Lines:**
   Let $L_1 : \vec{r} = \vec{a}_1 + \lambda\vec{b}_1$ and $L_2 : \vec{r} = \vec{a}_2 + \mu\vec{b}_2$ with $\vec{b}_1 \times \vec{b}_2 \neq \vec{0}$.
   The unique line perpendicular to both $L_1$ and $L_2$ has direction $\vec{n} = \vec{b}_1 \times \vec{b}_2$.
   Pick point $A_1(\vec{a}_1)$ on $L_1$ and $A_2(\vec{a}_2)$ on $L_2$. The shortest distance is simply the **length of projection** of $\vec{A_1 A_2} = \vec{a}_2 - \vec{a}_1$ onto $\vec{n}$:
   $$d = \frac{\bigl\lvert (\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2) \bigr\rvert}{\lvert \vec{b}_1 \times \vec{b}_2 \rvert}$$
   - **Cartesian determinant form:**
     $$d = \frac{\left\lvert \begin{vmatrix} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix} \right\rvert}{\sqrt{(b_1 c_2 - b_2 c_1)^2 + (c_1 a_2 - c_2 a_1)^2 + (a_1 b_2 - a_2 b_1)^2}}$$
   - **Coplanarity / Intersection test:** Two non-parallel lines intersect (are coplanar) if and only if $d = 0$, i.e., $(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2) = 0$.
3. **Shortest Distance Between Parallel Lines ($\vec{b}_1 \parallel \vec{b}_2 = \vec{b}$):**
   **WARNING:** For parallel lines, $\vec{b}_1 \times \vec{b}_2 = \vec{0}$, so the skew formula gives $\frac{0}{0}$!
   Instead, find the perpendicular distance from point $A_2(\vec{a}_2)$ on $L_2$ to line $L_1$:
   $$d = \frac{\bigl\lvert (\vec{a}_2 - \vec{a}_1) \times \vec{b} \bigr\rvert}{\lvert \vec{b} \rvert}$$
4. **Equation of the Line of Shortest Distance (and Points $P, Q$ where it meets $L_1, L_2$):**
   - **Step 1:** Take general points $P(\lambda) = \vec{a}_1 + \lambda\vec{b}_1$ on $L_1$ and $Q(\mu) = \vec{a}_2 + \mu\vec{b}_2$ on $L_2$.
   - **Step 2:** Compute $\vec{PQ} = Q(\mu) - P(\lambda)$.
   - **Step 3:** Enforce $\vec{PQ}\cdot\vec{b}_1 = 0$ and $\vec{PQ}\cdot\vec{b}_2 = 0$ (or equivalently, $\vec{PQ} = t(\vec{b}_1 \times \vec{b}_2)$).
   - **Step 4:** Solve the linear equations for $\lambda$ and $\mu$ to get the exact endpoints $P$ and $Q$!
   - **Step 5:** The line of shortest distance is the line passing through $P$ and $Q$ (direction $\vec{b}_1 \times \vec{b}_2$). And $PQ = d$!

<svg viewBox="0 0 640 255" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrG115B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrG115G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="247" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Skew Lines &amp; Shortest Distance Segment PQ (&#x22A5; to Both)</text>
  <!-- Upper translucent plane for L2 -->
  <polygon points="85,95 365,62 435,96 155,129" fill="#0F9D58" fill-opacity="0.08" stroke="#64748B" stroke-dasharray="4,3" stroke-width="0.9"/>
  <!-- Lower translucent plane for L1 -->
  <polygon points="75,185 375,165 445,205 145,225" fill="#2563EB" fill-opacity="0.08" stroke="#64748B" stroke-dasharray="4,3" stroke-width="0.9"/>
  <!-- Line L2 (upper) -->
  <line x1="115" y1="110" x2="395" y2="79" stroke="#0F9D58" stroke-width="2.6" marker-end="url(#arrG115G)"/>
  <text x="403" y="82" font-size="11.5" font-weight="bold" fill="#0F9D58">L&#x2082; (b&#x2082;)</text>
  <!-- Line L1 (lower) -->
  <line x1="100" y1="185" x2="410" y2="206" stroke="#2563EB" stroke-width="2.6" marker-end="url(#arrG115B)"/>
  <text x="416" y="210" font-size="11.5" font-weight="bold" fill="#2563EB">L&#x2081; (b&#x2081;)</text>
  <!-- Shortest distance segment PQ -->
  <line x1="252" y1="95" x2="252" y2="195" stroke="#DC2626" stroke-width="2.8"/>
  <circle cx="252" cy="95" r="4.5" fill="#DC2626"/>
  <circle cx="252" cy="195" r="4.5" fill="#DC2626"/>
  <!-- Right angle marks -->
  <polyline points="252,108 265,107 265,94" fill="none" stroke="#DC2626" stroke-width="1.3"/>
  <polyline points="252,182 265,183 265,196" fill="none" stroke="#DC2626" stroke-width="1.3"/>
  <!-- Labels -->
  <text x="242" y="86" text-anchor="end" font-size="11.5" font-weight="bold" fill="#DC2626">Q on L&#x2082;</text>
  <text x="242" y="214" text-anchor="end" font-size="11.5" font-weight="bold" fill="#DC2626">P on L&#x2081;</text>
  <text x="262" y="150" font-size="11.5" font-weight="bold" fill="#DC2626">SD = PQ &#x22A5; b&#x2081;, b&#x2082;</text>
  <!-- Formula box -->
  <rect x="448" y="54" width="174" height="174" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="460" y="76" font-size="11.5" font-weight="bold" fill="#B8860B">First Check b&#x2081; &#x2225; b&#x2082;!</text>
  <text x="460" y="100" font-size="10.8" font-weight="bold" fill="#2563EB">Skew (b&#x2081;&#x00D7;b&#x2082; &#x2260; 0):</text>
  <text x="460" y="120" font-size="10.5" fill="currentColor">|(a&#x2082;-a&#x2081;)&#x00B7;(b&#x2081;&#x00D7;b&#x2082;)|</text>
  <text x="460" y="136" font-size="10.5" fill="currentColor">d = ——————————</text>
  <text x="478" y="152" font-size="10.5" fill="currentColor">|b&#x2081; &#x00D7; b&#x2082;|</text>
  <line x1="460" y1="164" x2="610" y2="164" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="460" y="185" font-size="10.8" font-weight="bold" fill="#0F9D58">Parallel (b&#x2082; = kb&#x2081;):</text>
  <text x="460" y="206" font-size="10.5" fill="currentColor">d = |(a&#x2082;-a&#x2081;)&#x00D7;b| / |b|</text>
</svg>

#### Formulas, Symbols & Conditions
- **Skew lines SD ($\vec{b}_1 \times \vec{b}_2 \neq \vec{0}$):**
  $$d = \frac{\bigl\lvert (\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2) \bigr\rvert}{\lvert \vec{b}_1 \times \vec{b}_2 \rvert}$$
- **Parallel lines SD ($\vec{b}_1 \parallel \vec{b}_2 = \vec{b} \neq \vec{0}$):**
  $$d = \frac{\bigl\lvert (\vec{a}_2 - \vec{a}_1) \times \vec{b} \bigr\rvert}{\lvert \vec{b} \rvert}$$
- **Coplanarity / Intersection criterion:** For non-parallel lines, $(\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2) = 0 \iff$ the lines intersect.
- **Line of shortest distance endpoints:** $P(\lambda) \in L_1$, $Q(\mu) \in L_2$ satisfy $\vec{PQ}\cdot\vec{b}_1 = 0$ and $\vec{PQ}\cdot\vec{b}_2 = 0$.
- **Line through point $P$ intersecting two skew lines $L_1, L_2$:** Pick $A(\lambda) \in L_1$ and $B(\mu) \in L_2$, then enforce collinearity of $P, A, B$: $\vec{PA} = k\vec{PB}$ (equate ratios of DRs!).

#### Common Mistakes & Traps
- **Using the skew formula on parallel lines:** If $\vec{b}_2 = 2\vec{b}_1$ (like $(2,3,4)$ and $(4,6,8)$), $\vec{b}_1 \times \vec{b}_2 = \vec{0}$! Always check proportionality of DRs first!
- **Forgetting the absolute value bars $\lvert \cdots \rvert$:** Distance is never negative. And when solving $d = c$ for an unknown $\lambda$, $\lvert f(\lambda) \rvert = k$ gives **TWO** equations ($f(\lambda) = +k$ and $f(\lambda) = -k$)!
- **Not simplifying the common factor in $\vec{b}_1 \times \vec{b}_2$:** If $\vec{b}_1 \times \vec{b}_2 = (16, 16, 16)$, factor out $16$ and use $\vec{n} = (1, 1, 1)$ — the factor cancels out between numerator and denominator and cuts arithmetic drastically!
- **Reading $x_1, y_1, z_1$ with wrong signs:** In $\dfrac{x + 2}{3} = \dfrac{y - 5}{1} = \dfrac{z}{2}$, the point is $(-2, 5, 0)$, NOT $(2, -5, 0)$.

#### JEE Main Speed Shortcuts
- **Scale $\vec{n} = \vec{b}_1 \times \vec{b}_2$ freely:** In $d = \dfrac{\lvert (\vec{a}_2 - \vec{a}_1)\cdot\vec{n}\rvert}{\lvert\vec{n}\rvert}$, multiplying or dividing $\vec{n}$ by any non-zero constant leaves $d$ completely unchanged!
- **Coordinate-axis-parallel lines:** If $L_1$ is parallel to the $z$-axis through $(x_1, y_1, z_1)$ and $L_2$ is parallel to the $y$-axis through $(x_2, y_2, z_2)$, their common perpendicular is the $x$-axis, so $SD = \lvert x_2 - x_1 \rvert$ instantly!
- **Verify endpoints $P, Q$ of SD:** To test whether a candidate point lies on the line of shortest distance, compute $P, Q$, check $\vec{PQ}\cdot\vec{b}_1 = 0$ and $\vec{PQ}\cdot\vec{b}_2 = 0$, then check collinearity of the option with $P$ and $Q$.

### Solved Examples (Topic 11.5)

#### Example 1 (Basic: Shortest Distance Between Two Skew Lines)
Find the shortest distance between $\vec{r} = (\hat{i} + 2\hat{j} + \hat{k}) + \lambda(\hat{i} - \hat{j} + \hat{k})$ and $\vec{r} = (2\hat{i} - \hat{j} - \hat{k}) + \mu(2\hat{i} + \hat{j} + 2\hat{k})$.
- **Solution:**
  $\vec{a}_2 - \vec{a}_1 = \hat{i} - 3\hat{j} - 2\hat{k}$.
  $$\vec{n} = \vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -1 & 1 \\ 2 & 1 & 2 \end{vmatrix} = -3\hat{i} + 0\hat{j} + 3\hat{k} = 3(-\hat{i} + \hat{k})$$
  Use simplified normal $\vec{n}_0 = (-1, 0, 1)$, magnitude $\sqrt{2}$:
  $$d = \frac{\lvert 1(-1) + (-3)(0) + (-2)(1) \rvert}{\sqrt{2}} = \frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}$$

#### Example 2 (Basic-Intermediate: Shortest Distance Between Parallel Lines)
Find the shortest distance between $\vec{r} = (\hat{i} + 2\hat{j} - 4\hat{k}) + \lambda(2\hat{i} + 3\hat{j} + 6\hat{k})$ and $\vec{r} = (3\hat{i} + 3\hat{j} - 5\hat{k}) + \mu(2\hat{i} + 3\hat{j} + 6\hat{k})$.
- **Solution:**
  Both share direction $\vec{b} = (2, 3, 6)$ ($\lvert \vec{b} \rvert = 7$). Also $\vec{a}_2 - \vec{a}_1 = (2, 1, -1)$.
  $$(\vec{a}_2 - \vec{a}_1) \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 1 & -1 \\ 2 & 3 & 6 \end{vmatrix} = 9\hat{i} - 14\hat{j} + 4\hat{k}$$
  $$d = \frac{\sqrt{81 + 196 + 16}}{7} = \frac{\sqrt{293}}{7}$$

#### Example 3 (Intermediate: Checking Coplanarity of Two Lines)
Determine whether $\dfrac{x + 3}{-3} = \dfrac{y - 1}{1} = \dfrac{z - 5}{5}$ and $\dfrac{x + 1}{-1} = \dfrac{y - 2}{2} = \dfrac{z - 5}{5}$ are coplanar.
- **Solution:**
  $\vec{a}_2 - \vec{a}_1 = (2, 1, 0)$, $\vec{b}_1 = (-3, 1, 5)$, $\vec{b}_2 = (-1, 2, 5)$.
  $$\begin{vmatrix} 2 & 1 & 0 \\ -3 & 1 & 5 \\ -1 & 2 & 5 \end{vmatrix} = 2(5 - 10) - 1(-15 + 5) + 0 = -10 + 10 = 0$$
  Since the determinant is $0$ and the lines are not parallel, they are coplanar (and intersect!).

#### Example 4 (Intermediate: Finding Unknown $\lambda$ from Given SD)
Find the sum of all values of $\lambda$ for which the shortest distance between $\dfrac{x - 4}{1} = \dfrac{y + 1}{2} = \dfrac{z}{-3}$ and $\dfrac{x - \lambda}{2} = \dfrac{y + 1}{4} = \dfrac{z - 2}{-5}$ is $\dfrac{6}{\sqrt{5}}$.
- **Solution:**
  $\vec{a}_2 - \vec{a}_1 = (\lambda - 4, 0, 2)$.
  $$\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 2 & -3 \\ 2 & 4 & -5 \end{vmatrix} = 2\hat{i} - \hat{j} + 0\hat{k}$$
  Magnitude $= \sqrt{5}$. Dot product $= 2(\lambda - 4)$.
  $$d = \frac{\lvert 2(\lambda - 4) \rvert}{\sqrt{5}} = \frac{6}{\sqrt{5}} \implies \lvert \lambda - 4 \rvert = 3 \implies \lambda = 7 \text{ or } \lambda = 1$$
  Sum $= 7 + 1 = 8$.

#### Example 5 (JEE Main Level: Endpoints of the Shortest Distance Segment)
Find the points $P$ on $L_1 : \dfrac{x - 5}{4} = \dfrac{y - 4}{1} = \dfrac{z - 5}{3}$ and $Q$ on $L_2 : \dfrac{x + 8}{12} = \dfrac{y + 2}{5} = \dfrac{z + 11}{9}$ such that $PQ$ is the shortest distance segment, and find $\vec{OP}\cdot\vec{OQ}$.
- **Solution:**
  General points: $P(4\lambda + 5, \lambda + 4, 3\lambda + 5)$ and $Q(12\mu - 8, 5\mu - 2, 9\mu - 11)$.
  Common normal:
  $$\vec{n} = (4, 1, 3) \times (12, 5, 9) = (9 - 15,\ -(36 - 36),\ 20 - 12) = (-6, 0, 8) = 2(-3, 0, 4)$$
  Set $\vec{PQ} = (12\mu - 4\lambda - 13,\ 5\mu - \lambda - 6,\ 9\mu - 3\lambda - 16)$ proportional to $(-3, 0, 4)$:
  - $y$-component $= 0 \implies 5\mu - \lambda = 6$.
  - $\dfrac{12\mu - 4\lambda - 13}{-3} = \dfrac{9\mu - 3\lambda - 16}{4} \implies 48\mu - 16\lambda - 52 = -27\mu + 9\lambda + 48 \implies 75\mu - 25\lambda = 100 \implies 3\mu - \lambda = 4$.
  Subtract: $2\mu = 2 \implies \mu = 1$, and $\lambda = 3(1) - 4 = -1$.
  Thus $P = (1, 3, 2)$ and $Q = (4, 3, -2)$, giving $\vec{OP}\cdot\vec{OQ} = 4 + 9 - 4 = 9$.

### Try These (Topic 11.5)

1. **[Conceptual]** Two non-parallel lines in 3D space that do not intersect are called:
   a) perpendicular lines
   b) skew lines
   c) coincident lines
   d) concurrent lines

2. **[Conceptual]** The shortest distance between two intersecting lines is:
   a) $1$
   b) $\infty$
   c) $0$
   d) undefined

3. **[Conceptual]** For two parallel lines $\vec{r} = \vec{a}_1 + \lambda\vec{b}$ and $\vec{r} = \vec{a}_2 + \mu\vec{b}$, the shortest distance is:
   a) $\dfrac{\lvert (\vec{a}_2 - \vec{a}_1)\cdot\vec{b} \rvert}{\lvert \vec{b} \rvert}$
   b) $\dfrac{\lvert (\vec{a}_2 - \vec{a}_1) \times \vec{b} \rvert}{\lvert \vec{b} \rvert}$
   c) $\lvert \vec{a}_2 - \vec{a}_1 \rvert$
   d) $0$

4. **[Conceptual]** The line through $(1, 0, 0)$ parallel to the $z$-axis and the line through $(4, 5, 6)$ parallel to the $y$-axis have shortest distance:
   a) $3$
   b) $5$
   c) $6$
   d) $\sqrt{34}$

5. **[Conceptual]** The shortest distance between the parallel lines $\dfrac{x - 1}{1} = \dfrac{y - 2}{2} = \dfrac{z - 3}{2}$ and $\dfrac{x - 2}{1} = \dfrac{y - 4}{2} = \dfrac{z - 5}{2}$ is:
   a) $\dfrac{1}{3}$
   b) $0$
   c) $1$
   d) $\dfrac{2}{3}$

6. **[Conceptual]** Two lines $\vec{r} = \vec{a}_1 + \lambda\vec{b}_1$ and $\vec{r} = \vec{a}_2 + \mu\vec{b}_2$ (with $\vec{b}_1 \times \vec{b}_2 \neq \vec{0}$) are coplanar if and only if:
   a) $(\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2) = 0$
   b) $\vec{b}_1 \cdot \vec{b}_2 = 0$
   c) $(\vec{a}_2 - \vec{a}_1)\cdot\vec{b}_1 = 0$
   d) $\vec{a}_1 = \vec{a}_2$

7. **[Conceptual]** The direction of the line of shortest distance between two skew lines with directions $(1, 0, 0)$ and $(0, 1, 0)$ is:
   a) $(1, 1, 0)$
   b) $(0, 0, 1)$
   c) $(1, -1, 0)$
   d) $(1, 1, 1)$

8. **[Conceptual]** The shortest distance between the $x$-axis ($\dfrac{x}{1} = \dfrac{y}{0} = \dfrac{z}{0}$) and the line $\dfrac{x}{0} = \dfrac{y - 2}{0} = \dfrac{z}{1}$ is:
   a) $0$
   b) $1$
   c) $2$
   d) $\sqrt{2}$

9. **[Conceptual]** The lines $\dfrac{x - 1}{2} = \dfrac{y - 2}{3} = \dfrac{z - 3}{4}$ and $\dfrac{x - 4}{4} = \dfrac{y - 8}{6} = \dfrac{z - 12}{8}$ are:
   a) skew
   b) intersecting at one point
   c) parallel and distinct
   d) perpendicular

10. **[Conceptual]** The shortest distance between $\vec{r} = (0, 0, 0) + \lambda(1, 0, 0)$ and $\vec{r} = (0, 3, 4) + \mu(0, 0, 1)$ is:
    a) $3$
    b) $4$
    c) $5$
    d) $7$

11. **[JEE Main 2025 Apr]** The line $L_1$ is parallel to the vector $\vec{a} = -3\hat{i} + 2\hat{j} + 4\hat{k}$ and passes through $(7, 6, 2)$, and the line $L_2$ is parallel to $\vec{b} = 2\hat{i} + \hat{j} + 3\hat{k}$ and passes through $(5, 3, 4)$. The shortest distance between $L_1$ and $L_2$ is:
    a) $\dfrac{23}{\sqrt{38}}$
    b) $\dfrac{21}{\sqrt{57}}$
    c) $\dfrac{23}{\sqrt{57}}$
    d) $\dfrac{21}{\sqrt{38}}$

12. **[JEE Main 2024 Apr — 06 Apr Shift 1]** The shortest distance between the lines $\dfrac{x - 3}{2} = \dfrac{y + 15}{-7} = \dfrac{z - 9}{5}$ and $\dfrac{x + 1}{2} = \dfrac{y - 1}{1} = \dfrac{z - 9}{-3}$ is:
    a) $8\sqrt{3}$
    b) $4\sqrt{3}$
    c) $5\sqrt{3}$
    d) $6\sqrt{3}$

13. **[JEE Main 2025 Jan]** If the square of the shortest distance between the lines $\dfrac{x - 2}{1} = \dfrac{y - 1}{2} = \dfrac{z + 3}{-3}$ and $\dfrac{x + 1}{2} = \dfrac{y + 3}{4} = \dfrac{z + 5}{-5}$ is $\dfrac{m}{n}$, where $m, n$ are coprime positive integers, then $m + n$ is equal to:
    a) $21$
    b) $9$
    c) $14$
    d) $6$

14. **[JEE Main 2024 Apr — 08 Apr Shift 2]** If the shortest distance between the lines $\dfrac{x - \lambda}{2} = \dfrac{y - 4}{3} = \dfrac{z - 3}{4}$ and $\dfrac{x - 2}{4} = \dfrac{y - 4}{6} = \dfrac{z - 7}{8}$ is $\dfrac{13}{\sqrt{29}}$, then a value of $\lambda$ is:
    a) $-1$
    b) $-\dfrac{13}{25}$
    c) $\dfrac{13}{25}$
    d) $1$

15. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Let the line of the shortest distance between the lines $L_1 : \vec{r} = (\hat{i} + 2\hat{j} + 3\hat{k}) + \lambda(\hat{i} - \hat{j} + \hat{k})$ and $L_2 : \vec{r} = (4\hat{i} + 5\hat{j} + 6\hat{k}) + \mu(\hat{i} + \hat{j} - \hat{k})$ intersect $L_1$ and $L_2$ at $P$ and $Q$ respectively. If $(\alpha, \beta, \gamma)$ is the midpoint of segment $PQ$, then $2(\alpha + \beta + \gamma)$ is equal to:
    a) $19$
    b) $20$
    c) $21$
    d) $24$

### Answer Key (Topic 11.5)
1. b
2. c
3. b
4. a
5. b
6. a
7. b
8. c
9. c
10. a
11. a
12. b
13. b
14. d
15. c

### Step-by-Step Solutions (Topic 11.5)
1. **b:** By definition, non-parallel, non-intersecting lines in 3D are skew lines.
2. **c:** Intersecting lines share a common point, so the minimum distance is $0$.
3. **b:** Parallel lines use the point-to-line distance formula $\dfrac{\lvert (\vec{a}_2 - \vec{a}_1) \times \vec{b} \rvert}{\lvert \vec{b} \rvert}$.
4. **a:** Their common perpendicular direction is $(0,0,1) \times (0,1,0) = (-1, 0, 0)$ ($x$-axis), so $SD = \lvert 4 - 1 \rvert = 3$.
5. **b:** Check if $(2, 4, 5)$ lies on the first line: $\dfrac{2 - 1}{1} = 1$, $\dfrac{4 - 2}{2} = 1$, $\dfrac{5 - 3}{2} = 1$ — they are coincident! So $SD = 0$.
6. **a:** Non-parallel lines are coplanar iff they intersect iff $SD = 0 \iff (\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2) = 0$.
7. **b:** $(1, 0, 0) \times (0, 1, 0) = (0, 0, 1)$.
8. **c:** Common perpendicular is along the $y$-axis ($\hat{i}\times\hat{k} = -\hat{j}$), so $SD = \lvert 2 - 0 \rvert = 2$.
9. **c:** DRs $(4,6,8) = 2(2,3,4)$ are proportional. Check if $(4, 8, 12)$ lies on line 1: $\dfrac{4-1}{2} = 1.5$, $\dfrac{8-2}{3} = 2 \neq 1.5$, so distinct and parallel.
10. **a:** Normal is $\hat{i}\times\hat{k} = -\hat{j}$. Projection of $(0, 3, 4)$ onto $(0, -1, 0)$ has length $\lvert -3 \rvert = 3$.
11. **a:** $\vec{a}_2 - \vec{a}_1 = (5 - 7, 3 - 6, 4 - 2) = (-2, -3, 2)$.
    $$\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ -3 & 2 & 4 \\ 2 & 1 & 3 \end{vmatrix} = (6 - 4)\hat{i} - (-9 - 8)\hat{j} + (-3 - 4)\hat{k} = 2\hat{i} + 17\hat{j} - 7\hat{k}$$
    Magnitude $= \sqrt{4 + 289 + 49} = \sqrt{342} = 3\sqrt{38}$.
    Dot product $= (-2)(2) + (-3)(17) + (2)(-7) = -4 - 51 - 14 = -69$.
    So $d = \dfrac{69}{3\sqrt{38}} = \dfrac{23}{\sqrt{38}}$.
12. **b:** $\vec{a}_2 - \vec{a}_1 = (-4, 16, 0)$.
    $$\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & -7 & 5 \\ 2 & 1 & -3 \end{vmatrix} = (21 - 5)\hat{i} - (-6 - 10)\hat{j} + (2 + 14)\hat{k} = 16(\hat{i} + \hat{j} + \hat{k})$$
    Use simplified normal $(1, 1, 1)$ (magnitude $\sqrt{3}$):
    $$d = \frac{\lvert -4 + 16 + 0 \rvert}{\sqrt{3}} = \frac{12}{\sqrt{3}} = 4\sqrt{3}$$
13. **b:** $\vec{a}_2 - \vec{a}_1 = (-3, -4, -2)$.
    $$\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 2 & -3 \\ 2 & 4 & -5 \end{vmatrix} = 2\hat{i} - \hat{j} + 0\hat{k}$$
    Magnitude $= \sqrt{5}$. Dot product $= (-3)(2) + (-4)(-1) + 0 = -2$.
    So $d = \dfrac{2}{\sqrt{5}} \implies d^2 = \dfrac{4}{5}$, hence $m = 4, n = 5$ and $m + n = 9$.
14. **d:** Notice $(4, 6, 8) = 2(2, 3, 4)$, so the lines are **parallel** with direction $\vec{b} = (2, 3, 4)$ ($\lvert \vec{b} \rvert = \sqrt{29}$).
    Take $\vec{a}_2 - \vec{a}_1 = (2 - \lambda, 0, 4)$.
    $$(\vec{a}_2 - \vec{a}_1) \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 - \lambda & 0 & 4 \\ 2 & 3 & 4 \end{vmatrix} = -12\hat{i} + 4\lambda\hat{j} + (6 - 3\lambda)\hat{k}$$
    Set distance equal to $\dfrac{13}{\sqrt{29}}$:
    $$144 + 16\lambda^2 + (6 - 3\lambda)^2 = 169 \implies 25\lambda^2 - 36\lambda + 11 = 0 \implies (\lambda - 1)(25\lambda - 11) = 0$$
    Thus $\lambda = 1$ or $\lambda = \dfrac{11}{25}$. Option (d) gives $\lambda = 1$.
15. **c:** Direction of shortest distance line:
    $$\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -1 & 1 \\ 1 & 1 & -1 \end{vmatrix} = 0\hat{i} + 2\hat{j} + 2\hat{k} \parallel (0, 1, 1)$$
    General points: $P(1 + \lambda, 2 - \lambda, 3 + \lambda)$ and $Q(4 + \mu, 5 + \mu, 6 - \mu)$.
    Then $\vec{PQ} = (3 + \mu - \lambda,\ 3 + \mu + \lambda,\ 3 - \mu - \lambda)$ must be proportional to $(0, 1, 1)$:
    - $x$-component $= 0 \implies \mu - \lambda = -3$.
    - $y$-component $= z$-component $\implies 3 + \mu + \lambda = 3 - \mu - \lambda \implies \mu + \lambda = 0$.
    Solving gives $\lambda = \dfrac{3}{2}$, $\mu = -\dfrac{3}{2}$.
    Thus $P = \left(\dfrac{5}{2}, \dfrac{1}{2}, \dfrac{9}{2}\right)$ and $Q = \left(\dfrac{5}{2}, \dfrac{7}{2}, \dfrac{15}{2}\right)$.
    Midpoint $(\alpha, \beta, \gamma) = \left(\dfrac{5}{2}, 2, 6\right)$, so $2(\alpha + \beta + \gamma) = 5 + 4 + 12 = 21$.


---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Let the line $L$ pass through $(-3, 5, 2)$ and make equal angles with the positive coordinate axes. If the distance of $L$ from the point $(-2, r, 1)$ is $\sqrt{\dfrac{14}{3}}$, then the sum of all possible values of $r$ is:
   a) $10$
   b) $6$
   c) $12$
   d) $16$

2. **[JEE Main 2026 Jan — 23 Jan Shift 1]** The vertices $B$ and $C$ of a triangle $ABC$ lie on the line $\dfrac{x}{1} = \dfrac{y - 1}{2} = \dfrac{z - 2}{3}$. The coordinates of $A$ and $B$ are $(1, 6, 3)$ and $(4, 9, \alpha)$ respectively, and $C$ is at a distance of $10$ units from $B$. The area (in sq. units) of $\triangle ABC$ is:
   a) $20\sqrt{13}$
   b) $5\sqrt{13}$
   c) $15\sqrt{13}$
   d) $10\sqrt{13}$

3. **[JEE Main 2026 Jan — 24 Jan Shift 2]** The sum of all values of $\alpha$, for which the shortest distance between the lines $\dfrac{x + 1}{\alpha} = \dfrac{y - 2}{-1} = \dfrac{z - 4}{-\alpha}$ and $\dfrac{x}{\alpha} = \dfrac{y - 1}{2} = \dfrac{z - 1}{2\alpha}$ is $\sqrt{2}$, is:
   a) $6$
   b) $8$
   c) $-8$
   d) $-6$

4. **[JEE Main 2026 Jan — 22 Jan Shift 1]** If the image of the point $P(1, 2, a)$ in the line $\dfrac{x - 6}{3} = \dfrac{y - 7}{2} = \dfrac{7 - z}{2}$ is $Q(5, b, c)$, then $a^2 + b^2 + c^2$ is equal to:
   a) $298$
   b) $293$
   c) $264$
   d) $283$

5. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Let $P(\alpha, \beta, \gamma)$ be the point on the line $\dfrac{x - 1}{2} = \dfrac{y + 1}{-3} = \dfrac{z}{1}$ at a distance $4\sqrt{14}$ from $(1, -1, 0)$ and nearer to the origin. Then the shortest distance between the lines $\dfrac{x - \alpha}{1} = \dfrac{y - \beta}{2} = \dfrac{z - \gamma}{3}$ and $\dfrac{x + 5}{2} = \dfrac{y - 10}{1} = \dfrac{z - 3}{1}$ is equal to:
   a) $4\sqrt{\dfrac{7}{5}}$
   b) $2\sqrt{\dfrac{7}{4}}$
   c) $7\sqrt{\dfrac{5}{4}}$
   d) $4\sqrt{\dfrac{5}{7}}$

6. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Let a line $L$ passing through $P(1, 1, 1)$ be perpendicular to $\dfrac{x - 4}{4} = \dfrac{y - 1}{1} = \dfrac{z - 1}{1}$ and $\dfrac{x - 17}{1} = \dfrac{y - 71}{1} = \dfrac{z}{0}$. Let $L$ intersect the $yz$-plane at $Q$. Another line parallel to $L$ passing through $S(1, 0, -1)$ intersects the $yz$-plane at $R$. Then the square of the area of parallelogram $PQRS$ is:
   a) $4$
   b) $6$
   c) $9$
   d) $12$

7. **[JEE Main 2025 Apr]** Let the shortest distance between the lines $\dfrac{x - 3}{3} = \dfrac{y - \alpha}{-1} = \dfrac{z - 3}{1}$ and $\dfrac{x + 3}{-3} = \dfrac{y + 7}{2} = \dfrac{z - \beta}{4}$ be $3\sqrt{30}$. Then the positive value of $5\alpha + \beta$ is:
   a) $42$
   b) $46$
   c) $48$
   d) $40$

8. **[JEE Main 2025 Apr]** Line $L_1$ passes through $(1, 2, 3)$ and is parallel to the $z$-axis. Line $L_2$ passes through $(\lambda, 5, 6)$ and is parallel to the $y$-axis. Let $\lambda_1, \lambda_2$ ($\lambda_2 < \lambda_1$) be the values of $\lambda$ for which the shortest distance between $L_1$ and $L_2$ is $3$. Then the square of the distance of $(\lambda_1, \lambda_2, 7)$ from $L_1$ is:
   a) $40$
   b) $32$
   c) $25$
   d) $37$

9. **[JEE Main 2025 Apr]** The distance of the point $(7, 10, 11)$ from the line $\dfrac{x - 4}{1} = \dfrac{y - 4}{0} = \dfrac{z - 2}{3}$ along the line $\dfrac{x - 9}{2} = \dfrac{y - 13}{3} = \dfrac{z - 17}{6}$ is:
   a) $18$
   b) $14$
   c) $12$
   d) $16$

10. **[JEE Main 2025 Apr]** Let $A$ and $B$ be two distinct points on $L : \dfrac{x - 6}{3} = \dfrac{y - 7}{2} = \dfrac{z - 7}{-2}$, both at a distance $2\sqrt{17}$ from the foot of the perpendicular drawn from $(1, 2, 3)$ on $L$. If $O$ is the origin, then $\vec{OA}\cdot\vec{OB}$ is equal to:
    a) $49$
    b) $47$
    c) $21$
    d) $62$

11. **[JEE Main 2025 Apr]** Let the line $L$ pass through $(1, 1, 1)$ and intersect the lines $\dfrac{x - 1}{2} = \dfrac{y + 1}{3} = \dfrac{z - 1}{4}$ and $\dfrac{x - 3}{1} = \dfrac{y - 4}{2} = \dfrac{z}{1}$. Then which of the following points lies on $L$?
    a) $(4, 22, 7)$
    b) $(5, 4, 3)$
    c) $(10, -29, -50)$
    d) $(7, 15, 13)$

12. **[JEE Main 2025 Apr]** Consider the lines $L_1 : x - 1 = y - 2 = z$ and $L_2 : x - 2 = y = z - 1$. Let the feet of the perpendiculars from $P(5, 1, -3)$ on $L_1$ and $L_2$ be $Q$ and $R$ respectively. If the area of $\triangle PQR$ is $A$, then $4A^2$ is equal to:
    a) $139$
    b) $147$
    c) $151$
    d) $143$

13. **[JEE Main 2025 Jan]** The distance of the line $\dfrac{x - 2}{2} = \dfrac{y - 6}{3} = \dfrac{z - 3}{4}$ from the point $(1, 4, 0)$ along the line $\dfrac{x}{1} = \dfrac{y - 2}{2} = \dfrac{z + 3}{3}$ is:
    a) $\sqrt{17}$
    b) $\sqrt{15}$
    c) $\sqrt{14}$
    d) $\sqrt{13}$

14. **[JEE Main 2025 Jan]** Let $P$ be the foot of the perpendicular from $(1, 2, 2)$ on the line $L : \dfrac{x - 1}{1} = \dfrac{y + 1}{-1} = \dfrac{z - 2}{2}$. Let the line $\vec{r} = (-\hat{i} + \hat{j} - 2\hat{k}) + \lambda(\hat{i} - \hat{j} + \hat{k})$ intersect $L$ at $Q$. Then $2(PQ)^2$ is equal to:
    a) $25$
    b) $19$
    c) $29$
    d) $27$

15. **[JEE Main 2025 Jan]** The square of the distance of the point $\left(\dfrac{15}{7}, \dfrac{32}{7}, 7\right)$ from the line $\dfrac{x + 1}{3} = \dfrac{y + 3}{5} = \dfrac{z + 5}{7}$ in the direction of the vector $\hat{i} + 4\hat{j} + 7\hat{k}$ is:
    a) $54$
    b) $44$
    c) $41$
    d) $66$

16. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Let $P$ be the point of intersection of the lines $\dfrac{x - 2}{1} = \dfrac{y - 4}{5} = \dfrac{z - 2}{1}$ and $\dfrac{x - 3}{2} = \dfrac{y - 2}{3} = \dfrac{z - 3}{2}$. Then the shortest distance of $P$ from the line $4x = 2y = z$ is:
    a) $\dfrac{5\sqrt{14}}{7}$
    b) $\dfrac{3\sqrt{14}}{7}$
    c) $\dfrac{\sqrt{14}}{7}$
    d) $\dfrac{6\sqrt{14}}{7}$

17. **[JEE Main 2024 Apr — 06 Apr Shift 1]** Let $P$ be $(10, -2, -1)$ and $Q$ be the foot of the perpendicular drawn from $R(1, 7, 6)$ on the line passing through $(2, -5, 11)$ and $(-6, 7, -5)$. Then the length of segment $PQ$ is equal to:
    a) $11$
    b) $12$
    c) $13$
    d) $14$

18. **[JEE Main 2024 Apr — 06 Apr Shift 2]** If the shortest distance between the lines $\dfrac{x - \lambda}{3} = \dfrac{y - 2}{-1} = \dfrac{z - 1}{1}$ and $\dfrac{x + 2}{-3} = \dfrac{y + 5}{2} = \dfrac{z - 4}{4}$ is $\dfrac{44}{\sqrt{30}}$, then the largest possible value of $\lvert \lambda \rvert$ is equal to:
    a) $1$
    b) $22$
    c) $42$
    d) $43$

19. **[JEE Main 2024 Apr — 08 Apr Shift 1]** If the shortest distance between the lines $L_1 : \vec{r} = (2 + \lambda)\hat{i} + (1 - 3\lambda)\hat{j} + (3 + 4\lambda)\hat{k}$ and $L_2 : \vec{r} = 2(1 + \mu)\hat{i} + 3(1 + \mu)\hat{j} + (5 + \mu)\hat{k}$ is $\dfrac{m}{\sqrt{n}}$, where $\gcd(m, n) = 1$, then $m + n$ equals:
    a) $390$
    b) $384$
    c) $377$
    d) $387$

20. **[JEE Main 2024 Jan — 30 Jan Shift 1]** Let $(\alpha, \beta, \gamma)$ be the foot of the perpendicular from $(1, 2, 3)$ on the line $\dfrac{x + 3}{5} = \dfrac{y - 1}{2} = \dfrac{z + 4}{3}$. Then $19(\alpha + \beta + \gamma)$ is equal to:
    a) $102$
    b) $101$
    c) $99$
    d) $100$

21. **[Practice]** The distance between the points $(2, -1, 3)$ and $(-2, 1, 3)$ is:
    a) $2\sqrt{5}$
    b) $\sqrt{14}$
    c) $4$
    d) $2\sqrt{6}$

22. **[Practice]** The coordinates of the point dividing the join of $A(1, 2, 3)$ and $B(4, 5, 6)$ internally in the ratio $1 : 2$ are:
    a) $(2, 3, 4)$
    b) $(3, 4, 5)$
    c) $(2.5, 3.5, 4.5)$
    d) $(2, 4, 5)$

23. **[Practice]** The ratio in which the $yz$-plane divides the segment joining $(-2, 4, 7)$ and $(3, -5, 8)$ is:
    a) $2 : 3$ internally
    b) $3 : 2$ internally
    c) $2 : 3$ externally
    d) $4 : 5$ internally

24. **[Practice]** If a line makes angles $90^\circ, 135^\circ, 45^\circ$ with the positive $x$-, $y$-, and $z$-axes respectively, its direction cosines are:
    a) $\left(0, -\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)$
    b) $\left(1, -\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)$
    c) $\left(0, \dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)$
    d) $(0, -1, 1)$

25. **[Practice]** Direction ratios of a line joining $(2, 3, -4)$ and $(1, -2, 3)$ are:
    a) $(-1, -5, 7)$
    b) $(3, 1, -1)$
    c) $(1, 5, 7)$
    d) $(-1, 5, -7)$

26. **[Practice]** Which of the following triples CANNOT be direction cosines of any line in space?
    a) $(1, 0, 0)$
    b) $\left(\dfrac{1}{\sqrt{3}}, \dfrac{1}{\sqrt{3}}, \dfrac{1}{\sqrt{3}}\right)$
    c) $\left(\dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3}\right)$
    d) $\left(\dfrac{1}{2}, \dfrac{1}{2}, \dfrac{1}{2}\right)$

27. **[Practice]** The equation of the line through $(2, -1, 4)$ parallel to the $z$-axis is:
    a) $\dfrac{x - 2}{0} = \dfrac{y + 1}{0} = \dfrac{z - 4}{1}$
    b) $\dfrac{x - 2}{1} = \dfrac{y + 1}{1} = \dfrac{z - 4}{0}$
    c) $\dfrac{x + 2}{0} = \dfrac{y - 1}{0} = \dfrac{z + 4}{1}$
    d) $\dfrac{x}{2} = \dfrac{y}{-1} = \dfrac{z}{4}$

28. **[Practice]** The angle between the lines $\dfrac{x}{1} = \dfrac{y}{0} = \dfrac{z}{0}$ and $\dfrac{x}{0} = \dfrac{y}{1} = \dfrac{z}{0}$ is:
    a) $0^\circ$
    b) $45^\circ$
    c) $60^\circ$
    d) $90^\circ$

29. **[Practice]** The distance of the point $(3, -4, 12)$ from the origin is:
    a) $12$
    b) $13$
    c) $14$
    d) $15$

30. **[Practice]** The perpendicular distance of the point $(5, 12, 7)$ from the $z$-axis is:
    a) $7$
    b) $12$
    c) $13$
    d) $14$

31. **[Practice]** The centroid of the triangle with vertices $(1, 2, 3)$, $(4, -1, 2)$, and $(1, 5, -2)$ is:
    a) $(2, 2, 1)$
    b) $(3, 3, 1)$
    c) $(6, 6, 3)$
    d) $(2, 1, 1)$

32. **[Practice]** The lines $\dfrac{x - 1}{2} = \dfrac{y - 2}{3} = \dfrac{z - 3}{4}$ and $\dfrac{x - 2}{3} = \dfrac{y - 4}{4} = \dfrac{z - 5}{5}$ have:
    a) $SD = 0$ (intersecting)
    b) $SD = \dfrac{1}{\sqrt{6}}$
    c) $SD = \dfrac{2}{\sqrt{6}}$
    d) parallel direction ratios

33. **[Practice]** The point where $\dfrac{x - 1}{2} = \dfrac{y + 2}{3} = \dfrac{z - 3}{-1}$ meets the $zx$-plane is:
    a) $\left(\dfrac{7}{3}, 0, \dfrac{7}{3}\right)$
    b) $(1, 0, 3)$
    c) $(3, 0, 2)$
    d) $\left(\dfrac{5}{3}, 0, \dfrac{8}{3}\right)$

34. **[Practice]** If two lines have direction cosines $(l_1, m_1, n_1)$ and $(l_2, m_2, n_2)$ with $l_1 l_2 + m_1 m_2 + n_1 n_2 = 1$, then the lines are:
    a) perpendicular
    b) skew
    c) parallel (same direction)
    d) inclined at $60^\circ$

35. **[Practice]** The perpendicular distance between the parallel lines $\vec{r} = \hat{i} + \lambda\hat{j}$ and $\vec{r} = 4\hat{i} + \mu\hat{j}$ is:
    a) $1$
    b) $3$
    c) $4$
    d) $5$

36. **[Practice]** The image of the point $(2, 3, -5)$ in the $z$-axis is:
    a) $(-2, -3, -5)$
    b) $(2, 3, 5)$
    c) $(-2, 3, -5)$
    d) $(2, -3, -5)$

37. **[Practice]** If a line makes angles $\alpha, \beta, \gamma$ with the coordinate axes, then $\cos 2\alpha + \cos 2\beta + \cos 2\gamma$ equals:
    a) $1$
    b) $-1$
    c) $2$
    d) $-2$

38. **[Practice]** The foot of the perpendicular from $(1, 2, 3)$ to the line $\dfrac{x}{1} = \dfrac{y}{1} = \dfrac{z}{1}$ is:
    a) $(1, 1, 1)$
    b) $(2, 2, 2)$
    c) $(3, 3, 3)$
    d) $(0, 0, 0)$

39. **[Practice]** The shortest distance between the lines $\dfrac{x - 1}{2} = \dfrac{y - 2}{3} = \dfrac{z - 3}{4}$ and $\dfrac{x - 2}{4} = \dfrac{y - 3}{6} = \dfrac{z - 4}{8}$ is:
    a) $0$
    b) $\sqrt{\dfrac{2}{29}}$
    c) $\sqrt{\dfrac{3}{29}}$
    d) $\sqrt{\dfrac{6}{29}}$

40. **[Practice]** If the direction ratios of a line are $(2, -3, 6)$, then its direction cosines (with positive $x$-component) are:
    a) $\left(\dfrac{2}{7}, -\dfrac{3}{7}, \dfrac{6}{7}\right)$
    b) $\left(\dfrac{2}{5}, -\dfrac{3}{5}, \dfrac{6}{5}\right)$
    c) $\left(\dfrac{2}{11}, -\dfrac{3}{11}, \dfrac{6}{11}\right)$
    d) $\left(\dfrac{2}{\sqrt{7}}, -\dfrac{3}{\sqrt{7}}, \dfrac{6}{\sqrt{7}}\right)$

### Answer Key (Unit-End Practice Set)
1. a
2. b
3. d
4. a
5. a
6. b
7. b
8. c
9. b
10. b
11. d
12. b
13. c
14. d
15. d
16. b
17. c
18. d
19. d
20. b
21. a
22. a
23. a
24. a
25. a
26. d
27. a
28. d
29. b
30. c
31. a
32. b
33. a
34. c
35. b
36. a
37. b
38. b
39. d
40. a

### Detailed Explanations (Unit-End Practice Set)
1. **a:** Line $L$ passes through $P(-3, 5, 2)$ with direction $\vec{d} = (1, 1, 1)$ ($\lvert \vec{d} \rvert = \sqrt{3}$).
   With $Q(-2, r, 1)$, $\vec{PQ} = (1, r - 5, -1)$.
   $$\vec{PQ} \times \vec{d} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & r - 5 & -1 \\ 1 & 1 & 1 \end{vmatrix} = (r - 4)\hat{i} - 2\hat{j} + (6 - r)\hat{k}$$
   Distance squared $= \dfrac{(r - 4)^2 + 4 + (6 - r)^2}{3} = \dfrac{14}{3} \implies 2r^2 - 20r + 56 = 14 \implies r^2 - 10r + 21 = 0$.
   Sum of roots $= 10$ (roots are $3$ and $7$).
2. **b:** General point on line: $(\lambda, 2\lambda + 1, 3\lambda + 2)$. Since $B(4, 9, \alpha)$ lies on it, $\lambda = 4 \implies \alpha = 14$.
   Foot $M$ of $A(1, 6, 3)$ on the line satisfies $(\lambda - 1) + 2(2\lambda - 5) + 3(3\lambda - 1) = 0 \implies 14\lambda = 14 \implies \lambda = 1$, so $M = (1, 3, 5)$.
   Height $AM = \sqrt{0 + 9 + 4} = \sqrt{13}$. Area $= \dfrac{1}{2} \times BC \times AM = \dfrac{1}{2} \times 10 \times \sqrt{13} = 5\sqrt{13}$.
3. **d:** $\vec{a}_2 - \vec{a}_1 = (1, -1, -3)$.
   $$\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ \alpha & -1 & -\alpha \\ \alpha & 2 & 2\alpha \end{vmatrix} = 0\hat{i} - 3\alpha^2\hat{j} + 3\alpha\hat{k} = 3\alpha(0, -\alpha, 1)$$
   (Note $\alpha \neq 0$ for the denominators in the line equations.) Using simplified normal $(0, -\alpha, 1)$ (magnitude $\sqrt{\alpha^2 + 1}$) and dot product $(1)(0) + (-1)(-\alpha) + (-3)(1) = \alpha - 3$:
   $$\frac{\lvert \alpha - 3 \rvert}{\sqrt{\alpha^2 + 1}} = \sqrt{2} \implies (\alpha - 3)^2 = 2(\alpha^2 + 1) \implies \alpha^2 + 6\alpha - 7 = 0$$
   Sum of roots $= -6$ (roots are $1$ and $-7$).
4. **a:** Line passes through $(6, 7, 7)$ with direction $(3, 2, -2)$. General point $M = (6 + 3t, 7 + 2t, 7 - 2t)$.
   Image $Q = 2M - P = (11 + 6t, 12 + 4t, 14 - 4t - a)$.
   Equate $x$-coordinate: $11 + 6t = 5 \implies t = -1$, so $M = (3, 5, 9)$ and $b = 12 - 4 = 8$.
   From $\vec{PM}\cdot(3, 2, -2) = 0$: $3(2) + 2(3) - 2(9 - a) = 0 \implies 2a = 6 \implies a = 3$.
   Then $c = 14 - 4(-1) - 3 = 15$, so $a^2 + b^2 + c^2 = 9 + 64 + 225 = 298$.
5. **a:** DRs $(2, -3, 1)$ have magnitude $\sqrt{4 + 9 + 1} = \sqrt{14}$. At distance $4\sqrt{14}$, $\lambda = \pm 4$.
   - $\lambda = 4$: $(9, -13, 4)$, $d_O^2 = 266$.
   - $\lambda = -4$: $(-7, 11, -4)$, $d_O^2 = 186$ (nearer to origin!).
   So $P = (-7, 11, -4)$. Now $\vec{a}_2 - \vec{a}_1 = (2, -1, 7)$.
   $$\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 2 & 3 \\ 2 & 1 & 1 \end{vmatrix} = -\hat{i} + 5\hat{j} - 3\hat{k}$$
   Magnitude $= \sqrt{35}$. Dot $= \lvert -2 - 5 - 21 \rvert = 28$.
   So $SD = \dfrac{28}{\sqrt{35}} = \dfrac{28}{\sqrt{7}\sqrt{5}} = 4\sqrt{\dfrac{7}{5}}$.
6. **b:** Direction of $L$: $(4, 1, 1) \times (1, 1, 0) = (-1, 1, 3)$.
   Line through $P(1, 1, 1)$ meets $yz$-plane ($x = 0$) at $t = 1 \implies Q = (0, 2, 4)$.
   Parallel line through $S(1, 0, -1)$ meets $yz$-plane ($x = 0$) at $s = 1 \implies R = (0, 1, 2)$.
   Thus $\vec{PQ} = (-1, 1, 3)$ and $\vec{PS} = (0, -1, -2)$, giving $\vec{PQ} \times \vec{PS} = (1, -2, 1)$.
   Square of area $= \lvert \vec{PQ} \times \vec{PS} \rvert^2 = 1 + 4 + 1 = 6$.
7. **b:** $\vec{a}_1 - \vec{a}_2 = (6, \alpha + 7, 3 - \beta)$.
   $$\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & -1 & 1 \\ -3 & 2 & 4 \end{vmatrix} = -6\hat{i} - 15\hat{j} + 3\hat{k} = -3(2\hat{i} + 5\hat{j} - \hat{k})$$
   Using simplified normal $(2, 5, -1)$ (magnitude $\sqrt{30}$):
   $$d = \frac{\lvert 12 + 5(\alpha + 7) - (3 - \beta) \rvert}{\sqrt{30}} = \frac{\lvert 5\alpha + \beta + 44 \rvert}{\sqrt{30}} = 3\sqrt{30}$$
   So $\lvert 5\alpha + \beta + 44 \rvert = 90$, giving positive value $5\alpha + \beta = 46$.
8. **c:** Lines are parallel to the $z$- and $y$-axes respectively, so their common perpendicular is along the $x$-axis.
   Thus $SD = \lvert \lambda - 1 \rvert = 3 \implies \lambda = 4$ or $-2$. With $\lambda_2 < \lambda_1$, we get $\lambda_1 = 4, \lambda_2 = -2$.
   Line $L_1$ is $x = 1, y = 2$, so squared distance from $(4, -2, 7)$ to $L_1$ is $(4 - 1)^2 + (-2 - 2)^2 = 9 + 16 = 25$.
9. **b:** Line through $(7, 10, 11)$ parallel to $(2, 3, 6)$ has general point $(7 + 2\lambda, 10 + 3\lambda, 11 + 6\lambda)$.
   To meet $\dfrac{x - 4}{1} = \dfrac{y - 4}{0} = \dfrac{z - 2}{3}$, set $y = 4$: $10 + 3\lambda = 4 \implies \lambda = -2$.
   Point is $(3, 4, -1)$, which satisfies $\dfrac{3 - 4}{1} = -1 = \dfrac{-1 - 2}{3}$.
   Distance $= \lvert \lambda \rvert \sqrt{2^2 + 3^2 + 6^2} = 2 \times 7 = 14$.
10. **b:** Foot $M$ of $(1, 2, 3)$ on $L$ satisfies $(3\lambda + 5)(3) + (2\lambda + 5)(2) + (-2\lambda + 4)(-2) = 0 \implies 17\lambda = -17 \implies \lambda = -1$, so $M = (3, 5, 9)$.
    Since $\lvert (3, 2, -2) \rvert = \sqrt{17}$, stepping $\pm 2\sqrt{17}$ from $M$ uses $\mu = \pm 2$:
    $$A = (3 + 6, 5 + 4, 9 - 4) = (9, 9, 5), \qquad B = (3 - 6, 5 - 4, 9 + 4) = (-3, 1, 13)$$
    Thus $\vec{OA}\cdot\vec{OB} = -27 + 9 + 65 = 47$.
11. **d:** Take $A(2\lambda + 1, 3\lambda - 1, 4\lambda + 1)$ on $L_1$ and $B(\mu + 3, 2\mu + 4, \mu)$ on $L_2$.
    Since $P(1, 1, 1), A, B$ are collinear, $\vec{PA} = (2\lambda, 3\lambda - 2, 4\lambda)$ is proportional to $\vec{PB} = (\mu + 2, 2\mu + 3, \mu - 1)$.
    From $x$ and $z$ components: $\dfrac{\mu + 2}{\mu - 1} = \dfrac{2\lambda}{4\lambda} = \dfrac{1}{2} \implies 2\mu + 4 = \mu - 1 \implies \mu = -5$.
    So direction of $L$ is $\vec{PB} = (-3, -7, -6) \parallel (3, 7, 6)$.
    Equation: $\dfrac{x - 1}{3} = \dfrac{y - 1}{7} = \dfrac{z - 1}{6}$. Checking $(7, 15, 13)$: $\dfrac{6}{3} = \dfrac{14}{7} = \dfrac{12}{6} = 2$.
12. **b:** Foot $Q$ on $L_1 : (\lambda + 1, \lambda + 2, \lambda)$ satisfies $(\lambda - 4) + (\lambda + 1) + (\lambda + 3) = 0 \implies 3\lambda = 0 \implies Q = (1, 2, 0)$.
    Foot $R$ on $L_2 : (\mu + 2, \mu, \mu + 1)$ satisfies $(\mu - 3) + (\mu - 1) + (\mu + 4) = 0 \implies 3\mu = 0 \implies R = (2, 0, 1)$.
    Then $\vec{PQ} = (-4, 1, 3)$ and $\vec{PR} = (-3, -1, 4)$.
    $$\vec{PQ} \times \vec{PR} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ -4 & 1 & 3 \\ -3 & -1 & 4 \end{vmatrix} = 7\hat{i} + 7\hat{j} + 7\hat{k}$$
    Therefore $4A^2 = \lvert \vec{PQ} \times \vec{PR} \rvert^2 = 49 + 49 + 49 = 147$.
13. **c:** Point moving from $(1, 4, 0)$ parallel to $(1, 2, 3)$ is $(1 + \lambda, 4 + 2\lambda, 3\lambda)$.
    Equating to $(2 + 2\mu, 6 + 3\mu, 3 + 4\mu)$ gives $\lambda = 1, \mu = 0$, intersection point $(2, 6, 3)$.
    Distance $= \sqrt{(2 - 1)^2 + (6 - 4)^2 + (3 - 0)^2} = \sqrt{1 + 4 + 9} = \sqrt{14}$.
14. **d:** Foot $P(t + 1, -t - 1, 2t + 2)$ from $(1, 2, 2)$ satisfies $t - (-t - 3) + 2(2t) = 0 \implies 6t + 3 = 0 \implies t = -\dfrac{1}{2}$, so $P = \left(\dfrac{1}{2}, -\dfrac{1}{2}, 1\right)$.
    Intersect $L$ with $(s - 1, 1 - s, s - 2)$: $t + 1 = s - 1 \implies s - t = 2$, and $2t + 2 = s - 2 \implies s - 2t = 4$, giving $t = -2, s = 0$, so $Q = (-1, 1, -2)$.
    Thus $2(PQ)^2 = 2\left(\dfrac{9}{4} + \dfrac{9}{4} + 9\right) = 9 + 18 = 27$.
15. **d:** General point $Q = \left(\dfrac{15}{7} + \lambda, \dfrac{32}{7} + 4\lambda, 7 + 7\lambda\right)$.
    Substitute $x$ and $z$ into the line equation:
    $$\frac{22/7 + \lambda}{3} = \frac{12 + 7\lambda}{7} \implies 22 + 7\lambda = 36 + 21\lambda \implies 14\lambda = -14 \implies \lambda = -1$$
    Verify $y$: $\dfrac{32/7 - 4 + 3}{5} = \dfrac{25}{35} = \dfrac{5}{7} = \dfrac{15/7}{3}$.
    Squared distance $= \lambda^2(1^2 + 4^2 + 7^2) = 1(1 + 16 + 49) = 66$.
16. **b:** Intersect $(\lambda + 2, 5\lambda + 4, \lambda + 2) = (2\mu + 3, 3\mu + 2, 2\mu + 3)$: $\lambda = -1, \mu = -1$, so $P = (1, -1, 1)$.
    Rewrite $4x = 2y = z$ as $\dfrac{x}{1} = \dfrac{y}{2} = \dfrac{z}{4} = k$, foot $M(k, 2k, 4k)$.
    $(k - 1) + 2(2k + 1) + 4(4k - 1) = 0 \implies 21k = 3 \implies k = \dfrac{1}{7}$.
    Distance $= \sqrt{\left(\dfrac{6}{7}\right)^2 + \left(\dfrac{9}{7}\right)^2 + \left(\dfrac{3}{7}\right)^2} = \dfrac{\sqrt{126}}{7} = \dfrac{3\sqrt{14}}{7}$.
17. **c:** Direction of line joining $(2, -5, 11)$ and $(-6, 7, -5)$ is $(-8, 12, -16) = -4(2, -3, 4)$.
    General point $Q = (-6 + 2\lambda, 7 - 3\lambda, -5 + 4\lambda)$.
    Enforce $\vec{RQ}\cdot(2, -3, 4) = 0$ with $R(1, 7, 6)$: $2(2\lambda - 7) - 3(-3\lambda) + 4(4\lambda - 11) = 0 \implies 29\lambda = 58 \implies \lambda = 2$.
    So $Q = (-2, 1, 3)$, and $PQ = \sqrt{(10 + 2)^2 + (-2 - 1)^2 + (-1 - 3)^2} = \sqrt{144 + 9 + 16} = \sqrt{169} = 13$.
18. **d:** $\vec{a}_1 - \vec{a}_2 = (\lambda + 2, 7, -3)$.
    $$\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & -1 & 1 \\ -3 & 2 & 4 \end{vmatrix} = -6\hat{i} - 15\hat{j} + 3\hat{k} = -3(2\hat{i} + 5\hat{j} - \hat{k})$$
    So $\dfrac{\lvert 2(\lambda + 2) + 35 + 3 \rvert}{\sqrt{30}} = \dfrac{44}{\sqrt{30}} \implies \lvert 2\lambda + 42 \rvert = 44 \implies \lambda + 21 = \pm 22$, giving $\lambda = 1$ or $-43$.
    Largest value of $\lvert \lambda \rvert$ is $43$.
19. **d:** $\vec{a}_2 - \vec{a}_1 = (0, 2, 2)$, $\vec{b}_1 = (1, -3, 4)$, $\vec{b}_2 = (2, 3, 1)$.
    $$\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -3 & 4 \\ 2 & 3 & 1 \end{vmatrix} = -15\hat{i} + 7\hat{j} + 9\hat{k}$$
    Magnitude $= \sqrt{225 + 49 + 81} = \sqrt{355}$. Dot $= 0 + 14 + 18 = 32$.
    Since $\gcd(32, 355) = 1$, we get $m + n = 32 + 355 = 387$.
20. **b:** General point $M = (5k - 3, 2k + 1, 3k - 4)$. With $P(1, 2, 3)$, $\vec{PM} = (5k - 4, 2k - 1, 3k - 7)$.
    Enforce $\vec{PM}\cdot(5, 2, 3) = 0$: $38k - 43 = 0 \implies k = \dfrac{43}{38}$.
    Sum $\alpha + \beta + \gamma = (5k - 3) + (2k + 1) + (3k - 4) = 10k - 6 = \dfrac{215}{19} - \dfrac{114}{19} = \dfrac{101}{19}$.
    Thus $19(\alpha + \beta + \gamma) = 101$.
21. **a:** $d = \sqrt{(-4)^2 + 2^2 + 0^2} = \sqrt{20} = 2\sqrt{5}$.
22. **a:** $\left(\dfrac{1(4) + 2(1)}{3}, \dfrac{1(5) + 2(2)}{3}, \dfrac{1(6) + 2(3)}{3}\right) = (2, 3, 4)$.
23. **a:** At the $yz$-plane, $x = 0$: $\dfrac{3k - 2}{k + 1} = 0 \implies k = \dfrac{2}{3} > 0$, i.e., $2 : 3$ internally.
24. **a:** $(\cos 90^\circ, \cos 135^\circ, \cos 45^\circ) = \left(0, -\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)$.
25. **a:** $(1 - 2, -2 - 3, 3 - (-4)) = (-1, -5, 7)$.
26. **d:** $\dfrac{1}{4} + \dfrac{1}{4} + \dfrac{1}{4} = \dfrac{3}{4} \neq 1$.
27. **a:** Passes through $(2, -1, 4)$ with direction $(0, 0, 1)$, giving $\dfrac{x - 2}{0} = \dfrac{y + 1}{0} = \dfrac{z - 4}{1}$.
28. **d:** Dot product of $(1, 0, 0)$ and $(0, 1, 0)$ is $0$, so angle $= 90^\circ$.
29. **b:** $\sqrt{3^2 + (-4)^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$.
30. **c:** Distance from $z$-axis $= \sqrt{5^2 + 12^2} = \sqrt{169} = 13$.
31. **a:** $\left(\dfrac{1 + 4 + 1}{3}, \dfrac{2 - 1 + 5}{3}, \dfrac{3 + 2 - 2}{3}\right) = (2, 2, 1)$.
32. **b:** $\vec{a}_2 - \vec{a}_1 = (1, 2, 2)$, $(2, 3, 4) \times (3, 4, 5) = (-1, 2, -1)$ (magnitude $\sqrt{6}$). Dot $= \lvert -1 + 4 - 2 \rvert = 1$, so $SD = \dfrac{1}{\sqrt{6}}$.
33. **a:** Set $y = 0$: $\lambda = \dfrac{2}{3}$. Then $x = 1 + \dfrac{4}{3} = \dfrac{7}{3}$ and $z = 3 - \dfrac{2}{3} = \dfrac{7}{3}$.
34. **c:** $\cos\theta = l_1 l_2 + m_1 m_2 + n_1 n_2 = 1 \implies \theta = 0^\circ$, parallel in the same direction.
35. **b:** Parallel to $y$-axis through $(1, 0, 0)$ and $(4, 0, 0)$; distance $= \lvert 4 - 1 \rvert = 3$.
36. **a:** Foot on $z$-axis is $(0, 0, -5)$. Image $= 2(0, 0, -5) - (2, 3, -5) = (-2, -3, -5)$.
37. **b:** $\sum (2\cos^2\alpha - 1) = 2(1) - 3 = -1$.
38. **b:** $\lambda = \dfrac{1 + 2 + 3}{3} = 2$, so foot $= (2, 2, 2)$.
39. **d:** Parallel lines with $\vec{b} = (2, 3, 4)$, $\vec{a}_2 - \vec{a}_1 = (1, 1, 1)$. $(1, 1, 1) \times (2, 3, 4) = (1, -2, 1)$, so $SD = \dfrac{\sqrt{6}}{\sqrt{29}} = \sqrt{\dfrac{6}{29}}$.
40. **a:** Magnitude $= \sqrt{4 + 9 + 36} = 7$, so DCs are $\left(\dfrac{2}{7}, -\dfrac{3}{7}, \dfrac{6}{7}\right)$.
