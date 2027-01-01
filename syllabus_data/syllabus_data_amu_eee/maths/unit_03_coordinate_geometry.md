# Unit 03: Coordinate Geometry (Class 11)

## Complete List of AMUEEE Topics

- **Topic 3.1: Straight Lines** — Brief recall of 2D geometry from earlier classes, slope of a line and angle between two lines, various forms of equations of a line (parallel to axes, point-slope form, slope-intercept form, two-point form, intercept form, normal form), general equation of a line, distance of a point from a line (plus parallel-line distance, concurrency, foot of perpendicular, and parametric form for AMUEEE).
- **Topic 3.2: Conic Sections** — Sections of a cone (circle, ellipse, parabola, hyperbola, and degenerated cases: a point, a straight line, and a pair of intersecting lines), standard equations and simple properties of circle, parabola, ellipse, and hyperbola (plus tangency, chord length, normals, and shifted conics for AMUEEE).
- **Topic 3.3: Introduction to Three-Dimensional Geometry** — Coordinate axes and coordinate planes in three dimensions, octants, coordinates of a point, distance between two points, and section formula (internal, external, midpoint, and centroid).

---

## Topic 3.1: Straight Lines

### Full Detailed Explanation

#### Everyday Intuition
Imagine laying a straight wooden ruler on graph paper. Two simple questions describe that ruler completely: **how steep is it?** (its **slope**) and **where does it sit?** (a point it passes through, or where it hits the axes). When you walk up a staircase, the ratio of "rise over run" measures the steepness—exactly like the slope of a line. Once you know the steepness and one landmark, every single point on the road is locked in by one linear equation. And if a second road crosses the first, comparing their slopes immediately tells you whether they are parallel, perpendicular, or meet at a sharp angle.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 280" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Straight lines showing intercepts, slope angle, angle between two lines, and perpendicular distance from a point" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u03t1-ax" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="u03t1-bl" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="u03t1-rd" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="u03t1-gn" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="272" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="25" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Straight Lines: Intercepts, Angle Between Two Lines &amp; Perpendicular Distance</text>
  <!-- Axes -->
  <line x1="65" y1="225" x2="575" y2="225" stroke="currentColor" stroke-width="1.5" marker-end="url(#u03t1-ax)"/>
  <line x1="150" y1="258" x2="150" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#u03t1-ax)"/>
  <text x="582" y="229" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">x</text>
  <text x="150" y="37" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">y</text>
  <text x="139" y="240" font-family="system-ui,sans-serif" font-size="10.5" fill="#64748B">O</text>
    <line x1="90" y1="242" x2="490" y2="72" stroke="#2563EB" stroke-width="2.2" marker-end="url(#u03t1-bl)"/>
  <text x="498" y="72" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">L1: y = m1x + c1</text>
  <!-- Line L2: steeper or negative slope intersecting L1 at (310,148.5) -->
  <!-- Wait L1 passes through (90,242) to (490,72): slope = -170/400 = -0.425 in SVG coords -->
  <!-- At x=150: y = 242 - 0.425*60 = 216.5; at x=310: y = 242 - 0.425*220 = 148.5 -->
  <line x1="175" y1="62" x2="465" y2="255" stroke="#0F9D58" stroke-width="2.1" marker-end="url(#u03t1-gn)"/>
  <!-- L2 passes through (310,148.5)? Check y at x=310: 62 + (193/290)*135 = 62 + 89.8 = 151.8. Adjust endpoints: (182,64) to (460,248): slope = 184/278 = 0.662; at x=310: y = 64 + 0.662*128 = 148.7 -->
  <text x="466" y="254" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">L2: x/a + y/b = 1</text>
  <!-- Intercept dots for L2: y-int at x=150 -> let's mark (425,225) for L2 x-intercept: 64 + 0.662*(425-182)=224.8 -->
  <circle cx="425" cy="225" r="3.5" fill="#0F9D58"/>
  <text x="425" y="241" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#0F9D58">(a, 0)</text>
  <circle cx="150" cy="216.5" r="3.5" fill="#2563EB"/>
  <text x="122" y="212" font-family="system-ui,sans-serif" font-size="10" text-anchor="end" fill="#2563EB">(0, c1)</text>
  <!-- Inclination theta1 of L1 at x-axis (x = 130): 242 - 0.425*40 = 225 -->
  <path d="M 156 225 A 26 26 0 0 0 154 215" fill="none" stroke="#2563EB" stroke-width="1.5"/>
  <text x="167" y="219" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="#2563EB">θ1</text>
  <!-- Intersection point I(310,148.5) -->
  <circle cx="310" cy="148.5" r="3.8" fill="#B8860B"/>
  <path d="M 338 136.6 A 30 30 0 0 1 335 165" fill="none" stroke="#B8860B" stroke-width="1.6"/>
  <text x="348" y="156" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#B8860B">θ</text>
  <!-- External point P(345, 72) and foot M on L1 -->
  <!-- Normal vector to L1 (400, -170) is (170, 400). From P(370, 62) project onto L1: line eq 0.425x + y - 280.25 = 0 -->
  <!-- Check P(370,62): 157.25+62-280.25 = -61. Unit n = (0.391, 0.920). Wait d = 61/sqrt(0.425^2+1) = 61/1.0866 = 56.14 -->
  <!-- Foot M = (370 + 0.391*56.14, 62 + 0.920*56.14) = (391.95, 113.65). Verify on L1: 242 - 0.425*(391.95-90)=242-128.33=113.67 -->
  <line x1="370" y1="62" x2="391.95" y2="113.65" stroke="#DC2626" stroke-width="1.9" stroke-dasharray="5,3"/>
  <circle cx="370" cy="62" r="4" fill="#DC2626"/>
  <text x="370" y="53" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">P(x1, y1)</text>
  <circle cx="392" cy="113.65" r="3.5" fill="#DC2626"/>
  <text x="405" y="124" font-family="system-ui,sans-serif" font-size="10" fill="#DC2626">M (foot)</text>
  <!-- Right angle symbol at M -->
  <polyline points="384,117 380,108 388.5,104.5" fill="none" stroke="#DC2626" stroke-width="1.4"/>
  <text x="364" y="92" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#DC2626">d</text>
  <!-- Bottom summary bar -->
  <text x="320" y="266" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">tan θ = |(m1 − m2) / (1 + m1 m2)|   ·   d = |Ax1 + By1 + C| / √(A² + B²)   ·   Normal form: x cos ω + y sin ω = p</text>
</svg>

1. **Class 10 2D Recall:**
   - Distance between $A(x_1, y_1)$ and $B(x_2, y_2)$: $AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.
   - Section formula dividing $AB$ in ratio $m : n$: internal $\left(\frac{mx_2 + nx_1}{m + n}, \frac{my_2 + ny_1}{m + n}\right)$; external $\left(\frac{mx_2 - nx_1}{m - n}, \frac{my_2 - ny_1}{m - n}\right)$. Midpoint: $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$.
   - Area of triangle with vertices $(x_1, y_1), (x_2, y_2), (x_3, y_3)$: $\frac{1}{2}|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|$. Zero area means the three points are **collinear**.

2. **Inclination and Slope:**
   - The **inclination** $\theta$ ($0^\circ \le \theta < 180^\circ$) is the angle the line makes with the positive $x$-axis measured anticlockwise.
   - **Slope** $m = \tan\theta$ (for $\theta \ne 90^\circ$). For a vertical line ($\theta = 90^\circ$), slope is undefined.
   - Through two points $(x_1, y_1)$ and $(x_2, y_2)$ with $x_1 \ne x_2$: $m = \frac{y_2 - y_1}{x_2 - x_1}$.
   - Collinearity of $A, B, C$ can also be checked quickly via $m_{AB} = m_{BC}$.

3. **Angle Between Two Lines:**
   - For non-vertical lines with slopes $m_1$ and $m_2$ (with $1 + m_1 m_2 \ne 0$), the acute angle $\theta$ satisfies $\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$.
   - **Parallel:** $m_1 = m_2$ (or both vertical). **Perpendicular:** $m_1 m_2 = -1$ (or one horizontal, one vertical).

4. **All Standard Forms of a Straight Line:**
   - **Horizontal / vertical (parallel to axes):** $y = k$ (parallel to $x$-axis), $x = h$ (parallel to $y$-axis).
   - **Point-slope form:** $y - y_1 = m(x - x_1)$.
   - **Slope-intercept form:** $y = mx + c$ ($y$-intercept $c$), or $y = m(x - d)$ ($x$-intercept $d$).
   - **Two-point form:** $y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)$.
   - **Intercept form:** $\frac{x}{a} + \frac{y}{b} = 1$ ($x$-intercept $a \ne 0$, $y$-intercept $b \ne 0$).
   - **Normal form:** $x\cos\omega + y\sin\omega = p$, where $p > 0$ is the perpendicular distance from the origin and $\omega \in [0^\circ, 360^\circ)$ is the angle that the normal makes with the positive $x$-axis.
   - **Parametric (symmetric) form (AMUEEE favourite):** $\frac{x - x_1}{\cos\theta} = \frac{y - y_1}{\sin\theta} = r$, where $|r|$ is the distance along the line from $(x_1, y_1)$ to $(x, y)$.

5. **General Equation $Ax + By + C = 0$ ($A, B$ not both zero):**
   - If $B \ne 0$: slope $m = -\frac{A}{B}$, $y$-intercept $-\frac{C}{B}$.
   - If $A \ne 0$: $x$-intercept $-\frac{C}{A}$.
   - Converting to normal form: divide by $\pm\sqrt{A^2 + B^2}$ chosen so the RHS becomes positive.
   - **Position of two points relative to a line:** Substitute both into $L(x, y) = Ax + By + C$. Same sign means **same side**; opposite signs mean **opposite sides**.

6. **Distances, Foot of Perpendicular, and Concurrency:**
   - Perpendicular distance of $(x_1, y_1)$ from $Ax + By + C = 0$: $d = \frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}}$.
   - Distance between parallel lines $Ax + By + C_1 = 0$ and $Ax + By + C_2 = 0$: $d = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}$ (make $A, B$ identical first!).
   - Foot of perpendicular $(\alpha, \beta)$ from $(x_1, y_1)$ to $Ax + By + C = 0$: $\frac{\alpha - x_1}{A} = \frac{\beta - y_1}{B} = -\frac{Ax_1 + By_1 + C}{A^2 + B^2}$ (for the **image**, replace $-1$ by $-2$).
   - Three lines $a_i x + b_i y + c_i = 0$ ($i = 1, 2, 3$) are **concurrent** if $\det\begin{pmatrix}a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3\end{pmatrix} = 0$ (assuming no two are parallel).

#### Formulas, Symbols & Conditions
- Slope: $m = \tan\theta = \frac{y_2 - y_1}{x_2 - x_1}$ ($x_1 \ne x_2$, $\theta \ne 90^\circ$).
- Acute angle between lines: $\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$ ($1 + m_1 m_2 \ne 0$).
- Parallel: $m_1 = m_2$; Perpendicular: $m_1 m_2 = -1$.
- Point-slope: $y - y_1 = m(x - x_1)$; Slope-intercept: $y = mx + c$.
- Intercept form: $\frac{x}{a} + \frac{y}{b} = 1$ ($a, b \ne 0$).
- Normal form: $x\cos\omega + y\sin\omega = p$ ($p > 0$).
- Parametric form: $x = x_1 + r\cos\theta$, $y = y_1 + r\sin\theta$ ($r$ is signed distance).
- Distance from point to line: $d = \frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}}$.
- Distance between parallel lines: $d = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}$ (same $A, B$).
- Foot / image: $\frac{\alpha - x_1}{A} = \frac{\beta - y_1}{B} = -\frac{k(Ax_1 + By_1 + C)}{A^2 + B^2}$ ($k = 1$ foot, $k = 2$ image).
- Area of parallelogram between $a_1x + b_1y + c_1 = 0, c_2 = 0$ and $a_2x + b_2y + d_1 = 0, d_2 = 0$: $\frac{|c_1 - c_2|\,|d_1 - d_2|}{|a_1 b_2 - a_2 b_1|}$.
- Symbols: $m, m_1, m_2$ slopes; $\theta$ inclination or acute angle; $a, b$ intercepts; $p$ perpendicular distance from origin; $\omega$ normal angle; $A, B, C$ real constants with $A^2 + B^2 > 0$.

#### Common Mistakes & Traps
- **Trap 1 (Sign error in slope from $Ax + By + C = 0$):** Writing $m = A/B$ instead of $-A/B$. Always isolate $y = -\frac{A}{B}x - \frac{C}{B}$.
- **Trap 2 (Parallel lines with scaled coefficients):** Applying $\frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}$ to $4x + 2y = 9$ and $2x + y = -6$ directly! First divide the first equation by $2$ so both have $2x + y$.
- **Trap 3 (Negative $p$ in normal form):** Normal form requires $p > 0$. If $x + \sqrt{3}y = -4$, multiply by $-1$ first to get $-\frac{1}{2}x - \frac{\sqrt{3}}{2}y = 2$, so $\omega = 240^\circ$ (not $60^\circ$).
- **Trap 4 (Distance along a line vs perpendicular distance):** When a question says "distance measured along a line making angle $\theta$", use parametric form $(x_1 + r\cos\theta, y_1 + r\sin\theta)$, NOT $\frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}}$.
- **Trap 5 (Forgetting the $\pm$ sign in angle problems):** Finding a line making angle $\alpha$ with a given line of slope $m$ produces **two** lines: $m' = \frac{m \pm \tan\alpha}{1 \mp m\tan\alpha}$, unless the rotation direction (clockwise vs anticlockwise) is specified.

#### AMUEEE Speed Shortcuts
- **Parallel & perpendicular line templates:** Line parallel to $Ax + By + C = 0$ is $Ax + By + k = 0$; perpendicular is $Bx - Ay + k = 0$. Plug in the given point to get $k$ in 3 seconds.
- **Reflection across $x$-axis / $y$-axis / $y = x$:** For light reflecting off the $x$-axis from $A(x_1, y_1)$ to $B(x_2, y_2)$, reflect $A$ to $A'(x_1, -y_1)$; the bounce point is simply where segment $A'B$ crosses the $x$-axis!
- **Rotation clockwise vs anticlockwise:** Clockwise by $\phi$ gives $m_{\text{new}} = \tan(\theta - \phi) = \frac{m - \tan\phi}{1 + m\tan\phi}$; anticlockwise gives $m_{\text{new}} = \tan(\theta + \phi) = \frac{m + \tan\phi}{1 - m\tan\phi}$.
- **Ratio in which origin splits two parallel lines:** For $Ax + By = c_1$ and $Ax + By = c_2$, if $c_1, c_2$ have opposite signs, the origin divides any transversal between them **internally** in the ratio $|c_1| : |c_2|$.
- **Foot of perpendicular quick check:** In MCQs, simply plug each option into $Ax + By + C = 0$ AND check whether its slope to $(x_1, y_1)$ equals $B/A$.

---

### Solved Examples (Topic 3.1)

#### Example 1 (Basic)
**Question:** Find the slope of the line passing through $A(-2, 3)$ and $B(4, -3)$, and hence determine its inclination with the positive $x$-axis.
**Solution:**
- Step 1: Apply the slope formula: $m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{-3 - 3}{4 - (-2)} = \frac{-6}{6} = -1$.
- Step 2: Set $\tan\theta = -1$ with $0^\circ \le \theta < 180^\circ$.
- Step 3: Since $\tan 135^\circ = -1$, the inclination is $\theta = 135^\circ$ (or $\frac{3\pi}{4}$ radians).
- **Answer:** Slope $m = -1$, inclination $\theta = 135^\circ$.

#### Example 2 (Intermediate)
**Question:** Reduce the line $\sqrt{3}\,x + y + 6 = 0$ to (i) intercept form and (ii) normal form, identifying its intercepts, $p$, and $\omega$.
**Solution:**
- Step 1 (Intercept form): Move constant to RHS: $\sqrt{3}\,x + y = -6$. Divide by $-6$: $\frac{x}{-2\sqrt{3}} + \frac{y}{-6} = 1$. So $x$-intercept $= -2\sqrt{3}$ and $y$-intercept $= -6$.
- Step 2 (Normal form): Rewrite with positive RHS: $-\sqrt{3}\,x - y = 6$.
- Step 3: Compute $\sqrt{(-\sqrt{3})^2 + (-1)^2} = \sqrt{4} = 2$ and divide through: $\left(-\frac{\sqrt{3}}{2}\right)x + \left(-\frac{1}{2}\right)y = 3$.
- Step 4: Match with $x\cos\omega + y\sin\omega = p$: $p = 3$, and both $\cos\omega = -\frac{\sqrt{3}}{2} < 0$, $\sin\omega = -\frac{1}{2} < 0$ place $\omega$ in Quadrant III, so $\omega = 180^\circ + 30^\circ = 210^\circ$.
- **Answer:** (i) $\frac{x}{-2\sqrt{3}} + \frac{y}{-6} = 1$; (ii) $x\cos 210^\circ + y\sin 210^\circ = 3$ with $p = 3, \omega = 210^\circ$.

#### Example 3 (Intermediate)
**Question:** Find the equations of the two lines passing through $(1, 2)$ that make an angle of $45^\circ$ with the line $2x - y + 3 = 0$.
**Solution:**
- Step 1: Slope of $2x - y + 3 = 0$ is $m_1 = 2$. Let required slope be $m$.
- Step 2: Use $\left|\frac{m - 2}{1 + 2m}\right| = \tan 45^\circ = 1$, which gives two cases.
- Step 3 (Case 1): $m - 2 = 1 + 2m \implies m = -3$. Line: $y - 2 = -3(x - 1) \implies 3x + y - 5 = 0$.
- Step 4 (Case 2): $m - 2 = -(1 + 2m) \implies 3m = 1 \implies m = \frac{1}{3}$. Line: $y - 2 = \frac{1}{3}(x - 1) \implies x - 3y + 5 = 0$.
- **Answer:** $3x + y - 5 = 0$ and $x - 3y + 5 = 0$.

#### Example 4 (Standard)
**Question:** Find the distance between the parallel lines $6x - 8y + 15 = 0$ and $3x - 4y - 10 = 0$. Also find the distance of the point $(2, -1)$ from the second line.
**Solution:**
- Step 1: Match coefficients of $x$ and $y$ by dividing the first equation by $2$: $3x - 4y + \frac{15}{2} = 0$.
- Step 2: Parallel-line distance: $d = \frac{\left|\frac{15}{2} - (-10)\right|}{\sqrt{3^2 + (-4)^2}} = \frac{35/2}{5} = \frac{7}{2} = 3.5$ units.
- Step 3: Distance of $(2, -1)$ from $3x - 4y - 10 = 0$: $\frac{|3(2) - 4(-1) - 10|}{\sqrt{9 + 16}} = \frac{|6 + 4 - 10|}{5} = 0$ (so $(2, -1)$ lies on the line!).
- **Answer:** Distance between lines $= \frac{7}{2}$ units; distance from $(2, -1)$ to the second line $= 0$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** Find the image of the point $P(3, 8)$ in the line $x + 3y = 7$.
**Solution:**
- Step 1: Rewrite line as $x + 3y - 7 = 0$ ($A = 1, B = 3, C = -7$).
- Step 2: Apply the image formula ($k = 2$): $\frac{\alpha - 3}{1} = \frac{\beta - 8}{3} = -2\cdot\frac{3 + 3(8) - 7}{1^2 + 3^2} = -2\cdot\frac{20}{10} = -4$.
- Step 3: Solve: $\alpha = 3 - 4 = -1$ and $\beta = 8 - 12 = -4$.
- Step 4 (Quick check): Midpoint $\left(\frac{3 - 1}{2}, \frac{8 - 4}{2}\right) = (1, 2)$ satisfies $1 + 3(2) = 7$. Slope of joining line is $\frac{-4 - 8}{-1 - 3} = 3$, perpendicular to $-\frac{1}{3}$.
- **Answer:** Image is $(-1, -4)$.

---

### "Try These" (Topic 3.1)

1. **[AMUEEE 2016]** A line perpendicular to the line segment joining the points $(1, 0)$ and $(2, 3)$ divides it in the ratio $1 : n$. The equation of the line is:
   a) $3y + x = \frac{n + 11}{n + 1}$
   b) $3y - x = \frac{n + 11}{n + 1}$
   c) $3y + x = \frac{n - 11}{n + 1}$
   d) $3y - x = \frac{n + 11}{n - 1}$

2. **[AMUEEE 2017]** The tangent of the angle between the lines whose intercepts on the axes are respectively $a, -b$ and $b, -a$ is:
   a) $\pm \frac{2ab}{b^2 - a^2}$
   b) $\pm \frac{ab}{2(b^2 - a^2)}$
   c) $\pm \frac{b^2 + a^2}{2ab}$
   d) $\pm \frac{b^2 - a^2}{2ab}$

3. **[AMUEEE 2020]** A straight line through the origin meets the parallel lines $4x + 2y = 9$ and $2x + y + 6 = 0$ at points $P$ and $Q$ respectively. Then, the point $O$ divides the segment $PQ$ in the ratio:
   a) $1 : 2$
   b) $3 : 4$
   c) $2 : 1$
   d) $4 : 3$

4. **[AMUEEE 2023]** If $(\alpha, \beta)$ is the foot of the perpendicular from $(x_1, y_1)$ to the line $lx + my + n = 0$, then:
   a) $\frac{x_1 - \alpha}{l} = \frac{y_1 - \beta}{m} = \frac{lx_1 + my_1 + n}{l^2 + m^2}$
   b) $\frac{x_1 - \alpha}{m} = \frac{y_1 - \beta}{n} = \frac{lx_1 + my_1 + n}{m^2 + n^2}$
   c) $\frac{x_1 - \alpha}{n} = \frac{y_1 - \beta}{l} = \frac{lx_1 + my_1 + n}{n^2 + l^2}$
   d) $\frac{x_1 - \alpha}{l^2} = \frac{y_1 - \beta}{m^2} = \frac{lx_1 + my_1 + n}{l^2 + m^2}$

5. **[AMUEEE 2024]** Let the points $(3, 5)$ and $(\sin\theta, \cos\theta)$ lie on the same side of the line $x + y - 1 = 0$. Then a value of $\theta$ satisfies:
   a) $0 < \theta < \frac{5\pi}{4}$
   b) $0 < \theta < \frac{\pi}{2}$
   c) $0 < \theta < \pi$
   d) $\frac{\pi}{4} < \theta < \frac{3\pi}{4}$

6. **[Practice Question]** The slope of the line passing through $(3, -2)$ and $(-1, 6)$ is:
   a) $2$
   b) $-\frac{1}{2}$
   c) $-2$
   d) $\frac{1}{2}$

7. **[Practice Question]** The equation of the line passing through $(-4, 3)$ with slope $\frac{1}{2}$ is:
   a) $x - 2y - 10 = 0$
   b) $x + 2y - 2 = 0$
   c) $2x - y + 11 = 0$
   d) $x - 2y + 10 = 0$

8. **[Practice Question]** The equation of a line parallel to the $y$-axis and passing through $(-5, 7)$ is:
   a) $y = 7$
   b) $x = 7$
   c) $x = -5$
   d) $y = -5$

9. **[Practice Question]** The acute angle between the lines $y = \sqrt{3}\,x + 5$ and $y = \frac{1}{\sqrt{3}}\,x - 2$ is:
   a) $60^\circ$
   b) $45^\circ$
   c) $15^\circ$
   d) $30^\circ$

10. **[Practice Question]** If the lines $3x + 2ky - 2 = 0$ and $2x + 5y + 1 = 0$ are parallel, then the value of $k$ is:
    a) $\frac{15}{4}$
    b) $\frac{4}{15}$
    c) $-\frac{15}{4}$
    d) $\frac{5}{4}$

11. **[Practice Question]** The perpendicular distance from the origin to the line $5x - 12y + 26 = 0$ is:
    a) $1$
    b) $\frac{26}{17}$
    c) $2$
    d) $3$

12. **[Practice Question]** The equation of the line cutting off equal intercepts on the axes and passing through $(2, 3)$ is:
    a) $x - y + 1 = 0$
    b) $x + y + 5 = 0$
    c) $2x + 3y - 13 = 0$
    d) $x + y - 5 = 0$

13. **[Practice Question]** The normal form of the line $x - y + 2\sqrt{2} = 0$ has $(p, \omega)$ equal to:
    a) $(2, 45^\circ)$
    b) $(2, 135^\circ)$
    c) $(2, 315^\circ)$
    d) $(2\sqrt{2}, 135^\circ)$

14. **[Practice Question]** The value of $k$ so that the line $2x + ky = 5$ is perpendicular to $3x - 4y + 7 = 0$ is:
    a) $\frac{3}{2}$
    b) $-\frac{3}{2}$
    c) $\frac{8}{3}$
    d) $-\frac{8}{3}$

15. **[Practice Question]** The distance between the parallel lines $15x + 8y - 34 = 0$ and $15x + 8y + 51 = 0$ is:
    a) $1$
    b) $3$
    c) $5$
    d) $17$

#### Answer Key (Topic 3.1)
1. a
2. d
3. b
4. a
5. b
6. c
7. d
8. c
9. d
10. a
11. c
12. d
13. b
14. a
15. c

#### Step-by-Step Solutions (Topic 3.1)
1. **a:** The point dividing $(1, 0)$ and $(2, 3)$ internally in ratio $1 : n$ is $\left(\frac{n + 2}{n + 1}, \frac{3}{n + 1}\right)$. The segment's slope is $\frac{3 - 0}{2 - 1} = 3$, so the perpendicular line has slope $-\frac{1}{3}$. Its equation is $y - \frac{3}{n + 1} = -\frac{1}{3}\left(x - \frac{n + 2}{n + 1}\right) \implies 3y + x = \frac{9 + n + 2}{n + 1} = \frac{n + 11}{n + 1}$.
2. **d:** Intercept forms are $\frac{x}{a} + \frac{y}{-b} = 1$ (slope $m_1 = \frac{b}{a}$) and $\frac{x}{b} + \frac{y}{-a} = 1$ (slope $m_2 = \frac{a}{b}$). Thus $\tan\theta = \pm\frac{m_1 - m_2}{1 + m_1 m_2} = \pm\frac{\frac{b}{a} - \frac{a}{b}}{1 + 1} = \pm\frac{b^2 - a^2}{2ab}$.
3. **b:** Rewrite the first line as $2x + y = \frac{9}{2}$ and the second as $2x + y = -6$. Since the constants $\frac{9}{2}$ and $-6$ have opposite signs, the origin lies between the two parallel lines. By similar triangles, $OP : OQ$ equals the ratio of perpendicular distances from $O$: $\frac{9/2}{\sqrt{5}} : \frac{6}{\sqrt{5}} = \frac{9}{12} = 3 : 4$.
4. **a:** The segment joining $(\alpha, \beta)$ and $(x_1, y_1)$ is parallel to the normal vector $(l, m)$, so $\frac{x_1 - \alpha}{l} = \frac{y_1 - \beta}{m} = k$. Substituting $\alpha = x_1 - kl$ and $\beta = y_1 - km$ into $lx + my + n = 0$ yields $k(l^2 + m^2) = lx_1 + my_1 + n \implies k = \frac{lx_1 + my_1 + n}{l^2 + m^2}$.
5. **b:** Put $L(x, y) = x + y - 1$. At $(3, 5)$, $L(3, 5) = 7 > 0$. For the same side, $L(\sin\theta, \cos\theta) = \sin\theta + \cos\theta - 1 > 0 \implies \sqrt{2}\sin\left(\theta + \frac{\pi}{4}\right) > 1 \implies \sin\left(\theta + \frac{\pi}{4}\right) > \frac{1}{\sqrt{2}}$. On $[0, 2\pi)$, this gives $\frac{\pi}{4} < \theta + \frac{\pi}{4} < \frac{3\pi}{4}$, i.e., $0 < \theta < \frac{\pi}{2}$.
6. **c:** $m = \frac{6 - (-2)}{-1 - 3} = \frac{8}{-4} = -2$.
7. **d:** Point-slope form: $y - 3 = \frac{1}{2}(x + 4) \implies 2y - 6 = x + 4 \implies x - 2y + 10 = 0$.
8. **c:** A line parallel to the $y$-axis has constant $x$-coordinate $x = h$; passing through $(-5, 7)$ gives $x = -5$.
9. **d:** Inclinations are $\theta_1 = \tan^{-1}(\sqrt{3}) = 60^\circ$ and $\theta_2 = \tan^{-1}\left(\frac{1}{\sqrt{3}}\right) = 30^\circ$. Acute angle between them is $60^\circ - 30^\circ = 30^\circ$.
10. **a:** Equal slopes give $-\frac{3}{2k} = -\frac{2}{5} \implies 4k = 15 \implies k = \frac{15}{4}$.
11. **c:** $d = \frac{|5(0) - 12(0) + 26|}{\sqrt{5^2 + (-12)^2}} = \frac{26}{13} = 2$.
12. **d:** Equal intercepts means $\frac{x}{a} + \frac{y}{a} = 1 \implies x + y = a$. Passing through $(2, 3)$ gives $a = 5$, so $x + y - 5 = 0$.
13. **b:** Rewrite with positive RHS: $-x + y = 2\sqrt{2}$. Divide by $\sqrt{(-1)^2 + 1^2} = \sqrt{2}$: $-\frac{1}{\sqrt{2}}x + \frac{1}{\sqrt{2}}y = 2$. Thus $p = 2$, $\cos\omega < 0$, $\sin\omega > 0$ (Quadrant II), so $\omega = 135^\circ$.
14. **a:** Slopes are $m_1 = -\frac{2}{k}$ and $m_2 = \frac{3}{4}$. Perpendicularity requires $\left(-\frac{2}{k}\right)\left(\frac{3}{4}\right) = -1 \implies k = \frac{3}{2}$.
15. **c:** Coefficients match ($15, 8$), so $d = \frac{|51 - (-34)|}{\sqrt{15^2 + 8^2}} = \frac{85}{17} = 5$.

---

## Topic 3.2: Conic Sections

### Full Detailed Explanation

#### Everyday Intuition
Shine a torchlight straight down onto a flat floor: the bright spot is a **circle**. Tilt the torch slightly and the circle stretches into an **ellipse** (like Earth's orbit around the Sun). Tilt it until the edge of the light beam runs parallel to the slant of the cone itself, and the spot opens up forever into a **parabola** (like a satellite dish or headlight mirror). Tilt it even further and a double cone creates two opposite open branches—a **hyperbola** (like cooling towers of power plants). All four curves come from slicing the **exact same double cone** with a flat plane!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Four conic sections side by side: circle, parabola, ellipse, and hyperbola with eccentricity and foci" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u03t2-ax" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#64748B"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="242" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="25" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">The Four Non-Degenerate Conic Sections (Classified by Eccentricity e)</text>

  <!-- Panel 1: Circle -->
  <rect x="18" y="40" width="140" height="174" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-opacity="0.35" stroke-width="1.1"/>
  <text x="88" y="58" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Circle (e = 0)</text>
  <line x1="32" y1="126" x2="144" y2="126" stroke="#64748B" stroke-width="1" marker-end="url(#u03t2-ax)"/>
  <line x1="88" y1="176" x2="88" y2="74" stroke="#64748B" stroke-width="1" marker-end="url(#u03t2-ax)"/>
  <circle cx="88" cy="126" r="36" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="88" y1="126" x2="114" y2="101" stroke="#DC2626" stroke-width="1.5"/>
  <circle cx="88" cy="126" r="2.8" fill="#DC2626"/>
  <text x="104" y="109" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">r</text>
  <text x="88" y="191" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">x² + y² = r²</text>
  <text x="88" y="205" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="#64748B">β = 90°</text>

  <!-- Panel 2: Parabola -->
  <rect x="172" y="40" width="140" height="174" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-opacity="0.35" stroke-width="1.1"/>
  <text x="242" y="58" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Parabola (e = 1)</text>
  <line x1="186" y1="126" x2="298" y2="126" stroke="#64748B" stroke-width="1" marker-end="url(#u03t2-ax)"/>
  <line x1="230" y1="176" x2="230" y2="74" stroke="#64748B" stroke-width="1" marker-end="url(#u03t2-ax)"/>
  <!-- Directrix x = -a at 208 -->
  <line x1="208" y1="78" x2="208" y2="174" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="4,3"/>
  <!-- y^2 = 4ax with a=22 in SVG -> at x=230+dx, y=126 +- sqrt(88*dx); dx=56 -> y=+-70, too tall; use a=11 -> dx=52 => y=+-48 -->
  <path d="M 282 78 Q 178 126 282 174" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <circle cx="252" cy="126" r="3" fill="#DC2626"/>
  <text x="252" y="140" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#DC2626">F(a,0)</text>
  <text x="204" y="88" font-family="system-ui,sans-serif" font-size="8" text-anchor="end" fill="#DC2626">x=−a</text>
  <text x="242" y="191" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">y² = 4ax</text>
  <text x="242" y="205" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="#64748B">β = α (one sheet)</text>

  <!-- Panel 3: Ellipse -->
  <rect x="326" y="40" width="140" height="174" rx="8" fill="#B8860B" fill-opacity="0.06" stroke="#B8860B" stroke-opacity="0.35" stroke-width="1.1"/>
  <text x="396" y="58" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">Ellipse (0 &lt; e &lt; 1)</text>
  <line x1="338" y1="126" x2="454" y2="126" stroke="#64748B" stroke-width="1" marker-end="url(#u03t2-ax)"/>
  <line x1="396" y1="176" x2="396" y2="74" stroke="#64748B" stroke-width="1" marker-end="url(#u03t2-ax)"/>
  <ellipse cx="396" cy="126" rx="46" ry="29" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <circle cx="360" cy="126" r="2.8" fill="#DC2626"/>
  <circle cx="432" cy="126" r="2.8" fill="#DC2626"/>
  <text x="360" y="140" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" text-anchor="middle" fill="#DC2626">F1</text>
  <text x="432" y="140" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" text-anchor="middle" fill="#DC2626">F2</text>
  <text x="396" y="191" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">x²/a² + y²/b² = 1</text>
  <text x="396" y="205" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="#64748B">α &lt; β &lt; 90°</text>

  <!-- Panel 4: Hyperbola -->
  <rect x="480" y="40" width="142" height="174" rx="8" fill="#DC2626" fill-opacity="0.06" stroke="#DC2626" stroke-opacity="0.35" stroke-width="1.1"/>
  <text x="551" y="58" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">Hyperbola (e &gt; 1)</text>
  <line x1="493" y1="126" x2="609" y2="126" stroke="#64748B" stroke-width="1" marker-end="url(#u03t2-ax)"/>
  <line x1="551" y1="176" x2="551" y2="74" stroke="#64748B" stroke-width="1" marker-end="url(#u03t2-ax)"/>
  <!-- Asymptotes -->
  <line x1="505" y1="84" x2="597" y2="168" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="505" y1="168" x2="597" y2="84" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <!-- Left & right branches -->
  <path d="M 505 88 Q 554 126 505 164" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <path d="M 597 88 Q 548 126 597 164" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <circle cx="515" cy="126" r="2.8" fill="#2563EB"/>
  <circle cx="587" cy="126" r="2.8" fill="#2563EB"/>
  <text x="515" y="140" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" text-anchor="middle" fill="#2563EB">F1</text>
  <text x="587" y="140" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" text-anchor="middle" fill="#2563EB">F2</text>
  <text x="551" y="191" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">x²/a² − y²/b² = 1</text>
  <text x="551" y="205" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="#64748B">0 ≤ β &lt; α (both nappes)</text>

  <text x="320" y="236" font-family="system-ui,sans-serif" font-size="10.2" text-anchor="middle" fill="#64748B">Plane passes through cone vertex → degenerated conics: point (α &lt; β ≤ 90°), straight line (β = α), pair of intersecting lines (0 ≤ β &lt; α)</text>
</svg>

1. **Sections of a Double-Napped Right Circular Cone:**
   - Let $\alpha$ be the semi-vertical angle of the cone and $\beta$ be the angle the cutting plane makes with the cone's axis.
   - **Plane NOT passing through vertex:** $\beta = 90^\circ$ gives a **circle**; $\alpha < \beta < 90^\circ$ gives an **ellipse**; $\beta = \alpha$ gives a **parabola**; $0 \le \beta < \alpha$ gives a **hyperbola** (cuts both nappes).
   - **Plane passing through vertex (degenerated conics):** $\alpha < \beta \le 90^\circ$ gives a **point**; $\beta = \alpha$ gives a **single straight line** (a generator of the cone); $0 \le \beta < \alpha$ gives a **pair of intersecting straight lines**.

2. **Circle:**
   - Locus of points equidistant from centre $(h, k)$ at radius $r$: $(x - h)^2 + (y - k)^2 = r^2$.
   - General form: $x^2 + y^2 + 2gx + 2fy + c = 0$, with centre $(-g, -f)$ and radius $r = \sqrt{g^2 + f^2 - c}$ (real circle if $g^2 + f^2 - c > 0$; **point circle** if $= 0$; imaginary if $< 0$).
   - **Condition to touch / chord length:** Line distance $d$ from centre gives chord length $L = 2\sqrt{r^2 - d^2}$ (tangent when $d = r$). Two circles with centres $C_1, C_2$ and radii $r_1, r_2$ touch **externally** if $C_1 C_2 = r_1 + r_2$ and **internally** if $C_1 C_2 = |r_1 - r_2|$.

3. **Parabola ($e = 1$):**
   - Set of points equidistant from a fixed **focus** $F$ and a fixed **directrix** line.
   - Standard right-opening form $y^2 = 4ax$ ($a > 0$): vertex $(0, 0)$, focus $(a, 0)$, directrix $x = -a$, axis $y = 0$, latus rectum length $= 4a$.
   - Other 3 orientations: $y^2 = -4ax$ (left, focus $(-a, 0)$, directrix $x = a$), $x^2 = 4ay$ (up, focus $(0, a)$, directrix $y = -a$), $x^2 = -4ay$ (down, focus $(0, -a)$, directrix $y = a$).
   - **Parametric point** on $y^2 = 4ax$: $(at^2, 2at)$. Tangent slope $m$ is $y = mx + \frac{a}{m}$. A normal at $t_1$ meets the parabola again at $t_2 = -t_1 - \frac{2}{t_1}$.
   - **Shifted parabola:** $(y - k)^2 = 4a(x - h)$ shifts vertex to $(h, k)$, focus to $(h + a, k)$, directrix to $x = h - a$.

4. **Ellipse ($0 < e < 1$):**
   - Set of points whose **sum** of distances from two foci $F_1, F_2$ is constant ($PF_1 + PF_2 = 2a$).
   - Horizontal standard form $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b > 0$): $c = \sqrt{a^2 - b^2}$, eccentricity $e = \frac{c}{a} = \sqrt{1 - \frac{b^2}{a^2}}$, foci $(\pm ae, 0)$, vertices $(\pm a, 0)$, directrices $x = \pm \frac{a}{e}$, major axis $2a$, minor axis $2b$, latus rectum $\frac{2b^2}{a}$.
   - Vertical form $\frac{x^2}{b^2} + \frac{y^2}{a^2} = 1$ ($a > b$) swaps $x$ and $y$ roles (foci $(0, \pm ae)$).
   - **Parametric point:** $(a\cos\theta, b\sin\theta)$. Tangent condition for $y = mx + c$: $c^2 = a^2 m^2 + b^2$.

5. **Hyperbola ($e > 1$):**
   - Set of points whose **difference** of distances from two foci is constant ($|PF_1 - PF_2| = 2a$).
   - Horizontal standard form $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$: $c = \sqrt{a^2 + b^2}$, eccentricity $e = \frac{c}{a} = \sqrt{1 + \frac{b^2}{a^2}}$, foci $(\pm ae, 0)$, vertices $(\pm a, 0)$, directrices $x = \pm \frac{a}{e}$, transverse axis $2a$, conjugate axis $2b$, latus rectum $\frac{2b^2}{a}$, asymptotes $y = \pm \frac{b}{a}x$.
   - Vertical form $\frac{y^2}{a^2} - \frac{x^2}{b^2} = 1$ has foci $(0, \pm ae)$, transverse axis $2a$ along $y$-axis.
   - **Conjugate hyperbola:** $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$ (i.e., $\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1$). Its eccentricity $e_2$ satisfies $\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1$.
   - Tangent condition for $y = mx + c$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$: $c^2 = a^2 m^2 - b^2$.
   - **Rectangular hyperbola:** $a = b \implies x^2 - y^2 = a^2$ has $e = \sqrt{2}$ (rotated by $45^\circ$, it becomes $xy = k$).

#### Formulas, Symbols & Conditions
- Circle: $(x - h)^2 + (y - k)^2 = r^2$; $x^2 + y^2 + 2gx + 2fy + c = 0$, centre $(-g, -f)$, $r = \sqrt{g^2 + f^2 - c}$ ($g^2 + f^2 \ge c$).
- Chord length of circle: $2\sqrt{r^2 - d^2}$ ($d \le r$).
- Parabola $y^2 = 4ax$: focus $(a, 0)$, directrix $x = -a$, LR $= 4a$, parametric $(at^2, 2at)$, normal re-intersection $t_2 = -t_1 - \frac{2}{t_1}$.
- Ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$): $b^2 = a^2(1 - e^2)$, $e = \sqrt{1 - \frac{b^2}{a^2}}$, foci $(\pm ae, 0)$, LR $= \frac{2b^2}{a}$, tangency $c^2 = a^2 m^2 + b^2$.
- Hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$: $b^2 = a^2(e^2 - 1)$, $e = \sqrt{1 + \frac{b^2}{a^2}}$, foci $(\pm ae, 0)$, LR $= \frac{2b^2}{a}$, tangency $c^2 = a^2 m^2 - b^2$, conjugate relation $\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1$.
- Pair of homogeneous lines $ax^2 + 2hxy + by^2 = 0$: real & distinct through origin if $h^2 > ab$; perpendicular if $a + b = 0$.
- Symbols: $a$ semi-major / semi-transverse / focal parameter; $b$ semi-minor / semi-conjugate; $c$ focal distance from centre ($c = ae$); $e$ eccentricity; LR latus rectum.

#### Common Mistakes & Traps
- **Trap 1 (Ellipse vs Hyperbola sign in $e$):** Writing $e = \sqrt{1 + b^2/a^2}$ for an ellipse! Remember: an ellipse always has $0 < e < 1$ (minus sign), a hyperbola always has $e > 1$ (plus sign).
- **Trap 2 (Vertical ellipse $a < b$):** In $\frac{x^2}{9} + \frac{y^2}{25} = 1$, the major axis lies along the **$y$-axis**! Always divide the **smaller** denominator by the **larger** denominator: $e = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$.
- **Trap 3 (Hyperbola $a^2$ is under the POSITIVE term):** In $\frac{y^2}{9} - \frac{x^2}{16} = 1$, the transverse axis is along $y$ with $a^2 = 9$ (even though $9 < 16$!). So $e = \sqrt{1 + \frac{16}{9}} = \frac{5}{3}$, NOT $\sqrt{1 + \frac{9}{16}}$.
- **Trap 4 (Point circle vs no real locus):** $x^2 + y^2 + 4x + 6y + 13 = 0$ gives $r^2 = 0$ (a **point circle**), NOT an empty set; $r^2 < 0$ gives an imaginary circle.
- **Trap 5 (Forgetting parameter domain constraints):** $x = a\cos^2\theta$, $y = 2a\sin\theta$ satisfies $y^2 = -4a(x - a)$, yet $0 \le \cos^2\theta \le 1$ restricts it to only a **part of the parabola**, not the entire unbounded curve!

#### AMUEEE Speed Shortcuts
- **Ellipse eccentricity in 2 seconds:** $e = \sqrt{1 - \frac{\text{smaller denom}}{\text{larger denom}}}$. For $5x^2 + 9y^2 = 1$, denoms are $\frac{1}{5}$ and $\frac{1}{9}$, so ratio is $\frac{5}{9} \implies e = \sqrt{1 - \frac{5}{9}} = \frac{2}{3}$! (No need to invert fractions!)
- **Hyperbola eccentricity shortcut:** $e = \sqrt{1 + \frac{\text{denom of } (-)\text{ term}}{\text{denom of } (+)\text{ term}}}$.
- **Homogenization for perpendicular chord pairs:** To make lines from origin to the intersections of $y = mx + c$ and $x^2 + y^2 = a^2$ perpendicular, write $x^2 + y^2 = a^2\left(\frac{y - mx}{c}\right)^2$ and just set `coeff(x²) + coeff(y²) = 0`.
- **Two circles touching externally with equal radii:** The point of contact is simply the **midpoint** of the two centres—find the new centre by doubling the contact point and subtracting the old centre!
- **Normal to $y^2 = 4ax$ meeting again:** Remember $t_2 = -t_1 - \frac{2}{t_1}$; minimum length of normal chord occurs at $t_1 = \pm\sqrt{2}$.

---

### Solved Examples (Topic 3.2)

#### Example 1 (Basic)
**Question:** Identify the conic section formed when a plane not passing through the vertex cuts a right circular double cone (semi-vertical angle $\alpha = 35^\circ$) at angle $\beta = 50^\circ$ to the axis. Also find the centre and radius of the circle $x^2 + y^2 - 6x + 8y - 11 = 0$.
**Solution:**
- Step 1: Compare $\beta$ and $\alpha$: since $35^\circ < 50^\circ < 90^\circ$ (i.e., $\alpha < \beta < 90^\circ$) and the plane misses the vertex, the section is an **ellipse**.
- Step 2: For the circle, $2g = -6 \implies g = -3$, $2f = 8 \implies f = 4$, $c = -11$.
- Step 3: Centre $= (-g, -f) = (3, -4)$; radius $r = \sqrt{(-3)^2 + 4^2 - (-11)} = \sqrt{9 + 16 + 11} = \sqrt{36} = 6$.
- **Answer:** Ellipse; centre $(3, -4)$, radius $6$.

#### Example 2 (Intermediate)
**Question:** Find the length of the chord cut off by the line $3x + 4y - 10 = 0$ from the circle $(x - 1)^2 + (y + 2)^2 = 25$.
**Solution:**
- Step 1: Centre is $C(1, -2)$ and radius is $r = 5$.
- Step 2: Distance from $C$ to the line: $d = \frac{|3(1) + 4(-2) - 10|}{\sqrt{3^2 + 4^2}} = \frac{|3 - 8 - 10|}{5} = \frac{15}{5} = 3$.
- Step 3: Chord length $L = 2\sqrt{r^2 - d^2} = 2\sqrt{25 - 9} = 2(4) = 8$ units.
- **Answer:** $8$ units.

#### Example 3 (Intermediate)
**Question:** Find the vertex, focus, directrix, and length of latus rectum of the parabola $x^2 - 4x - 8y + 12 = 0$.
**Solution:**
- Step 1: Complete the square in $x$: $(x - 2)^2 - 4 - 8y + 12 = 0 \implies (x - 2)^2 = 8(y - 1)$.
- Step 2: Compare with $(x - h)^2 = 4a(y - k)$: vertex $(h, k) = (2, 1)$, $4a = 8 \implies a = 2$ (opens upward).
- Step 3: Focus $= (h, k + a) = (2, 3)$; directrix is $y = k - a = 1 - 2 = -1$ (i.e., $y + 1 = 0$); latus rectum $= 4a = 8$.
- **Answer:** Vertex $(2, 1)$, focus $(2, 3)$, directrix $y + 1 = 0$, latus rectum $8$.

#### Example 4 (Standard)
**Question:** Find the eccentricity, foci, and latus rectum of the ellipse $25x^2 + 9y^2 = 225$.
**Solution:**
- Step 1: Divide by $225$: $\frac{x^2}{9} + \frac{y^2}{25} = 1$. Since $25 > 9$, major axis is along the **$y$-axis** ($a = 5, b = 3$).
- Step 2: Eccentricity $e = \sqrt{1 - \frac{b^2}{a^2}} = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$.
- Step 3: $c = ae = 5 \cdot \frac{4}{5} = 4$, so foci are $(0, \pm 4)$.
- Step 4: Latus rectum $= \frac{2b^2}{a} = \frac{2(9)}{5} = \frac{18}{5}$.
- **Answer:** $e = \frac{4}{5}$, foci $(0, \pm 4)$, latus rectum $\frac{18}{5}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** Find the equation of the hyperbola with foci $(0, \pm 13)$ and conjugate axis of length $24$, and find the values of $c$ for which $y = 2x + c$ touches the horizontal hyperbola $\frac{x^2}{16} - \frac{y^2}{9} = 1$.
**Solution:**
- Step 1 (Part 1): Foci on $y$-axis imply $\frac{y^2}{a^2} - \frac{x^2}{b^2} = 1$ with $c_0 = 13$. Conjugate axis $2b = 24 \implies b = 12$.
- Step 2: $a^2 = c_0^2 - b^2 = 169 - 144 = 25$. So hyperbola is $\frac{y^2}{25} - \frac{x^2}{144} = 1$.
- Step 3 (Part 2): Tangency condition for $\frac{x^2}{16} - \frac{y^2}{9} = 1$ with $m = 2$ is $c^2 = a^2 m^2 - b^2 = 16(4) - 9 = 55 \implies c = \pm\sqrt{55}$.
- **Answer:** $\frac{y^2}{25} - \frac{x^2}{144} = 1$; $c = \pm\sqrt{55}$.

---

### "Try These" (Topic 3.2)

1. **[AMUEEE 2016]** The equation $x^2 + y^2 + 4x + 6y + 13 = 0$ represents:
   a) a pair of coincident lines
   b) a pair of concurrent straight lines
   c) a parabola
   d) a point circle

2. **[AMUEEE 2016]** The directrix of the parabola $4y^2 + 12x - 12y + 39 = 0$ is:
   a) $x = \frac{3}{4}$
   b) $x = \frac{-7}{4}$
   c) $x = \frac{-5}{2}$
   d) $x = \frac{3}{2}$

3. **[AMUEEE 2022]** The eccentricity of the ellipse $5x^2 + 9y^2 = 1$ is:
   a) $\frac{1}{2}$
   b) $\frac{4}{5}$
   c) $\frac{3}{4}$
   d) $\frac{2}{3}$

4. **[AMUEEE 2024]** If the line $x - 2 = 0$ is the directrix of the parabola $y^2 - \alpha x - 4 = 0$, then one of the values of $\alpha$ is:
   a) $4$
   b) $-4$
   c) $3$
   d) $2$

5. **[AMUEEE 2025]** The eccentricity of the ellipse $4x^2 + 9y^2 - 8x - 36y + 4 = 0$ is:
   a) $\frac{1}{2}$
   b) $\frac{\sqrt{3}}{2}$
   c) $\frac{\sqrt{5}}{3}$
   d) $\frac{\sqrt{3}}{7}$

6. **[Practice Question]** When a plane passes through the vertex of a double right circular cone of semi-vertical angle $\alpha$ at angle $\beta$ to its axis with $0 \le \beta < \alpha$, the section obtained is:
   a) a single straight line
   b) a point
   c) a pair of intersecting straight lines
   d) a hyperbola

7. **[Practice Question]** The centre and radius of the circle $2x^2 + 2y^2 - 4x + 8y - 12 = 0$ are:
   a) $(1, -2)$ and $\sqrt{11}$
   b) $(2, -4)$ and $\sqrt{32}$
   c) $(-1, 2)$ and $\sqrt{11}$
   d) $(1, -2)$ and $\sqrt{5}$

8. **[Practice Question]** The focus and length of latus rectum of the parabola $x^2 = -16y$ are:
   a) $(4, 0)$ and $16$
   b) $(0, -4)$ and $16$
   c) $(0, 4)$ and $16$
   d) $(0, -4)$ and $8$

9. **[Practice Question]** The equation of the ellipse with vertices $(\pm 5, 0)$ and foci $(\pm 4, 0)$ is:
   a) $\frac{x^2}{25} + \frac{y^2}{16} = 1$
   b) $\frac{x^2}{16} + \frac{y^2}{25} = 1$
   c) $\frac{x^2}{25} + \frac{y^2}{9} = 1$
   d) $\frac{x^2}{9} + \frac{y^2}{25} = 1$

10. **[Practice Question]** The eccentricity and length of latus rectum of the hyperbola $\frac{x^2}{9} - \frac{y^2}{16} = 1$ are respectively:
    a) $\frac{5}{3}$ and $\frac{32}{3}$
    b) $\frac{5}{4}$ and $\frac{9}{2}$
    c) $\frac{5}{3}$ and $\frac{16}{3}$
    d) $\frac{\sqrt{7}}{3}$ and $\frac{32}{3}$

11. **[Practice Question]** The equation of the circle having endpoints of a diameter at $(2, -3)$ and $(-4, 5)$ is:
    a) $x^2 + y^2 + 2x - 2y - 23 = 0$
    b) $x^2 + y^2 - 2x + 2y - 23 = 0$
    c) $x^2 + y^2 + 2x - 2y + 23 = 0$
    d) $x^2 + y^2 + 2x + 2y - 23 = 0$

12. **[Practice Question]** A parabola has its vertex at $(0, 0)$, passes through $(2, 3)$, and is symmetric about the $x$-axis. Its equation is:
    a) $y^2 = \frac{9}{2}x$
    b) $y^2 = \frac{4}{3}x$
    c) $x^2 = \frac{4}{3}y$
    d) $y^2 = 9x$

13. **[Practice Question]** For a point $P$ on the ellipse $\frac{x^2}{169} + \frac{y^2}{25} = 1$ with foci $S$ and $S'$, the sum $SP + S'P$ equals:
    a) $10$
    b) $13$
    c) $24$
    d) $26$

14. **[Practice Question]** The eccentricity of a rectangular hyperbola $x^2 - y^2 = a^2$ is:
    a) $1$
    b) $\sqrt{2}$
    c) $2$
    d) $\frac{1}{\sqrt{2}}$

15. **[Practice Question]** The circle $x^2 + y^2 - 6x - 8y + k = 0$ touches the $x$-axis if $k$ equals:
    a) $16$
    b) $25$
    c) $9$
    d) $0$

#### Answer Key (Topic 3.2)
1. d
2. b
3. d
4. b
5. c
6. c
7. a
8. b
9. c
10. a
11. a
12. a
13. d
14. b
15. c

#### Step-by-Step Solutions (Topic 3.2)
1. **d:** Completing squares: $(x + 2)^2 + (y + 3)^2 = 4 + 9 - 13 = 0$. Since radius $r = 0$, it represents a single point $(-2, -3)$, i.e., a point circle.
2. **b:** Divide by $4$: $y^2 - 3y = -3x - \frac{39}{4}$. Complete the square: $\left(y - \frac{3}{2}\right)^2 = -3x - \frac{39}{4} + \frac{9}{4} = -3\left(x + \frac{5}{2}\right)$. Here $4a = -3 \implies a = -\frac{3}{4}$ (vertex $\left(-\frac{5}{2}, \frac{3}{2}\right)$, opens left). Directrix: $x + \frac{5}{2} = \frac{3}{4} \implies x = -\frac{7}{4}$.
3. **d:** Write as $\frac{x^2}{1/5} + \frac{y^2}{1/9} = 1$. Larger denominator is $a^2 = \frac{1}{5}$ and smaller is $b^2 = \frac{1}{9}$. Hence $e = \sqrt{1 - \frac{1/9}{1/5}} = \sqrt{1 - \frac{5}{9}} = \frac{2}{3}$.
4. **b:** Write $y^2 = \alpha\left(x + \frac{4}{\alpha}\right)$ with $A = \frac{\alpha}{4}$ ($\alpha \ne 0$). Directrix is $x + \frac{4}{\alpha} = -\frac{\alpha}{4}$, i.e., $x = -\frac{\alpha}{4} - \frac{4}{\alpha} = 2 \implies \alpha^2 + 8\alpha + 16 = 0 \implies (\alpha + 4)^2 = 0 \implies \alpha = -4$.
5. **c:** Group and complete squares: $4(x - 1)^2 + 9(y - 2)^2 = -4 + 4 + 36 = 36 \implies \frac{(x - 1)^2}{9} + \frac{(y - 2)^2}{4} = 1$. Thus $a^2 = 9, b^2 = 4$, giving $e = \sqrt{1 - \frac{4}{9}} = \frac{\sqrt{5}}{3}$.
6. **c:** When the cutting plane passes through the vertex, the conic degenerates. Since $0 \le \beta < \alpha$, the plane cuts both nappes through the vertex, yielding a pair of intersecting straight lines.
7. **a:** Divide by $2$: $x^2 + y^2 - 2x + 4y - 6 = 0$. Thus $g = -1, f = 2, c = -6$. Centre is $(1, -2)$ and $r = \sqrt{1 + 4 + 6} = \sqrt{11}$.
8. **b:** Comparing $x^2 = -16y$ with $x^2 = -4ay$ gives $4a = 16 \implies a = 4$. The parabola opens downward with focus $(0, -4)$ and latus rectum $4a = 16$.
9. **c:** Here $a = 5, c = 4$, so $b^2 = a^2 - c^2 = 25 - 16 = 9$. Equation is $\frac{x^2}{25} + \frac{y^2}{9} = 1$.
10. **a:** Here $a^2 = 9 \implies a = 3$ and $b^2 = 16$. Eccentricity $e = \sqrt{1 + \frac{16}{9}} = \frac{5}{3}$, and latus rectum $= \frac{2b^2}{a} = \frac{32}{3}$.
11. **a:** Diameter form: $(x - 2)(x + 4) + (y + 3)(y - 5) = 0 \implies x^2 + 2x - 8 + y^2 - 2y - 15 = 0 \implies x^2 + y^2 + 2x - 2y - 23 = 0$.
12. **a:** Symmetric about the $x$-axis and passing through $(2, 3)$ (first quadrant) gives $y^2 = 4ax$. Substituting $(2, 3)$: $9 = 8a \implies 4a = \frac{9}{2}$, so $y^2 = \frac{9}{2}x$.
13. **d:** Here $a^2 = 169 \implies a = 13$. By definition of an ellipse, $SP + S'P = 2a = 26$.
14. **b:** For $x^2 - y^2 = a^2$, $b = a$, so $e = \sqrt{1 + \frac{a^2}{a^2}} = \sqrt{2}$.
15. **c:** A circle touches the $x$-axis when $r = |k_0| = |f|$ (equivalently $g^2 = c$). Here $g = -3$, so $k = g^2 = 9$ (check: centre $(3, 4)$, $r = \sqrt{9 + 16 - 9} = 4 = |y\text{-coord}|$).

---

## Topic 3.3: Introduction to Three-Dimensional Geometry

### Full Detailed Explanation

#### Everyday Intuition
Look at one bottom corner of your bedroom and call it the origin $O(0, 0, 0)$. The two floor edges meeting at that corner are the $x$-axis and $y$-axis, and the vertical wall edge rising up to the ceiling is the $z$-axis. To locate a hanging ceiling fan, you simply walk $x$ metres along the first wall, $y$ metres parallel to the second wall, and climb $z$ metres straight up: that triple $(x, y, z)$ pins down the fan in space. And just as the floor splits up from down, the three flat walls ($xy$-, $yz$-, and $zx$-planes) slice all of 3D space into **8 corner rooms**, called **octants**.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 270" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Three-dimensional Cartesian axes showing point P(x, y, z), rectangular box projections, and space diagonal OP" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u03t3-ax" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="u03t3-rd" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="262" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="25" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">3D Coordinate Axes, Projections &amp; Space Diagonal OP = √(x² + y² + z²)</text>

  <!-- Right-handed axes projected: O=(220,180), +X down-left (-90,50), +Y right (160,0), +Z up (0,-125) -->
  <!-- Box dimensions: x_vec = (-58, 34), y_vec = (135, 0), z_vec = (0, -96) -->
  <!-- Vertices: O=(220,180), A(x,0,0)=(162,214), B(0,y,0)=(355,180), C(0,0,z)=(220,84) -->
  <!-- M(x,y,0)=(297,214), D(x,0,z)=(162,118), E(0,y,z)=(355,84), P(x,y,z)=(297,118) -->

  <!-- Shaded XY-plane base -->
  <polygon points="220,180 162,214 297,214 355,180" fill="#2563EB" fill-opacity="0.10" stroke="none"/>
  <!-- Shaded vertical side -->
  <polygon points="220,180 220,84 355,84 355,180" fill="#0F9D58" fill-opacity="0.06" stroke="none"/>

  <!-- Main Axes -->
  <line x1="220" y1="180" x2="112" y2="243" stroke="currentColor" stroke-width="1.7" marker-end="url(#u03t3-ax)"/>
  <line x1="220" y1="180" x2="415" y2="180" stroke="currentColor" stroke-width="1.7" marker-end="url(#u03t3-ax)"/>
  <line x1="220" y1="180" x2="220" y2="48" stroke="currentColor" stroke-width="1.7" marker-end="url(#u03t3-ax)"/>
  <text x="101" y="250" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+X</text>
  <text x="423" y="184" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+Y</text>
  <text x="220" y="42" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">+Z</text>
  <text x="206" y="176" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" fill="#64748B">O(0,0,0)</text>

  <!-- Cuboid dashed edges -->
  <line x1="162" y1="214" x2="297" y2="214" stroke="#2563EB" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="355" y1="180" x2="297" y2="214" stroke="#2563EB" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="162" y1="214" x2="162" y2="118" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="355" y1="180" x2="355" y2="84" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="220" y1="84" x2="162" y2="118" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="220" y1="84" x2="355" y2="84" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="162" y1="118" x2="297" y2="118" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="355" y1="84" x2="297" y2="118" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,3"/>
  <!-- Vertical drop P to M -->
  <line x1="297" y1="118" x2="297" y2="214" stroke="#0F9D58" stroke-width="1.8" stroke-dasharray="5,3"/>
  <!-- Floor diagonal O to M -->
  <line x1="220" y1="180" x2="297" y2="214" stroke="#2563EB" stroke-width="1.4" stroke-dasharray="4,3"/>
  <!-- Space diagonal O to P -->
  <line x1="220" y1="180" x2="297" y2="118" stroke="#DC2626" stroke-width="2.4" marker-end="url(#u03t3-rd)"/>

  <!-- Highlight dots -->
  <circle cx="297" cy="118" r="4.2" fill="#DC2626"/>
  <circle cx="297" cy="214" r="3.4" fill="#2563EB"/>
  <circle cx="162" cy="214" r="3" fill="#64748B"/>
  <circle cx="355" cy="180" r="3" fill="#64748B"/>
  <circle cx="220" cy="84" r="3" fill="#64748B"/>

  <!-- Labels -->
  <text x="306" y="114" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#DC2626">P(x, y, z)</text>
  <text x="303" y="229" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="#2563EB">M(x, y, 0)</text>
  <text x="155" y="205" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">A(x,0,0)</text>
  <text x="360" y="195" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">B(0,y,0)</text>
  <text x="212" y="81" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">C(0,0,z)</text>
  <text x="303" y="166" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">z</text>
  <text x="260" y="142" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">OP</text>

  <!-- Octant sign quick card on right -->
  <rect x="462" y="48" width="156" height="174" rx="7" fill="#B8860B" fill-opacity="0.06" stroke="#B8860B" stroke-opacity="0.4" stroke-width="1"/>
  <text x="540" y="66" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">8 Octant Signs (x, y, z)</text>
  <text x="476" y="86" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">I:   (+, +, +)    V:   (+, +, −)</text>
  <text x="476" y="106" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">II:  (−, +, +)    VI:  (−, +, −)</text>
  <text x="476" y="126" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">III: (−, −, +)    VII: (−, −, −)</text>
  <text x="476" y="146" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">IV:  (+, −, +)    VIII:(+, −, −)</text>
  <line x1="474" y1="160" x2="606" y2="160" stroke="#B8860B" stroke-opacity="0.35"/>
  <text x="540" y="177" font-family="system-ui,sans-serif" font-size="9.2" font-weight="600" text-anchor="middle" fill="#2563EB">Dist to XY-plane = |z|</text>
  <text x="540" y="193" font-family="system-ui,sans-serif" font-size="9.2" font-weight="600" text-anchor="middle" fill="#0F9D58">Dist to X-axis = √(y² + z²)</text>
  <text x="540" y="209" font-family="system-ui,sans-serif" font-size="9.2" font-weight="600" text-anchor="middle" fill="#DC2626">OM = √(x² + y²)</text>

  <text x="320" y="253" font-family="system-ui,sans-serif" font-size="10.2" text-anchor="middle" fill="#64748B">Notice: Octants V–VIII mirror I–IV with negative z · Distance formula simply adds (z2 − z1)² inside the square root</text>
</svg>

1. **Axes, Coordinate Planes, and Octants:**
   - Three mutually perpendicular lines $X'OX$, $Y'OY$, $Z'OZ$ intersect at the origin $O(0, 0, 0)$.
   - They form three **coordinate planes**:
     - **$xy$-plane:** equation $z = 0$; points look like $(x, y, 0)$.
     - **$yz$-plane:** equation $x = 0$; points look like $(0, y, z)$.
     - **$zx$-plane:** equation $y = 0$; points look like $(x, 0, z)$.
   - **Coordinate axes:** $x$-axis has $y = 0, z = 0$; $y$-axis has $x = 0, z = 0$; $z$-axis has $x = 0, y = 0$.
   - The three planes divide space into **8 octants**. Octants I–IV have $z > 0$ with $(x, y)$ following Quadrants I–IV; Octants V–VIII repeat the exact same $(x, y)$ signs with $z < 0$.

2. **Coordinates and Projection Distances:**
   - For $P(x, y, z)$, the perpendicular distance to:
     - **$xy$-plane** is $|z|$, **$yz$-plane** is $|x|$, **$zx$-plane** is $|y|$ (always use the **missing** coordinate!).
     - **$x$-axis** is $\sqrt{y^2 + z^2}$, **$y$-axis** is $\sqrt{x^2 + z^2}$, **$z$-axis** is $\sqrt{x^2 + y^2}$ (always use the **two missing** coordinates!).

3. **Distance Between Two Points:**
   - Applying Pythagoras twice (first on the floor diagonal $OM$, then vertically) yields:
   $$PQ = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$$
   - Distance from origin: $OP = \sqrt{x^2 + y^2 + z^2}$.
   - **Collinearity test:** Three points $A, B, C$ are collinear if the sum of the two smaller distances equals the largest distance (e.g., $AB + BC = AC$).

4. **Section Formula, Midpoint, and Centroid:**
   - Point $R(x, y, z)$ dividing $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ in ratio $m : n$:
     - **Internal:** $\left(\frac{mx_2 + nx_1}{m + n},\; \frac{my_2 + ny_1}{m + n},\; \frac{mz_2 + nz_1}{m + n}\right)$.
     - **External** ($m \ne n$): $\left(\frac{mx_2 - nx_1}{m - n},\; \frac{my_2 - ny_1}{m - n},\; \frac{mz_2 - nz_1}{m - n}\right)$.
   - **Midpoint:** $\left(\frac{x_1 + x_2}{2},\; \frac{y_1 + y_2}{2},\; \frac{z_1 + z_2}{2}\right)$.
   - **Centroid of $\triangle ABC$:** $G = \left(\frac{x_1 + x_2 + x_3}{3},\; \frac{y_1 + y_2 + y_3}{3},\; \frac{z_1 + z_2 + z_3}{3}\right)$.

#### Formulas, Symbols & Conditions
- Distance in 3D: $PQ = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$.
- Distance to coordinate planes: $|x|$ ($yz$-plane), $|y|$ ($zx$-plane), $|z|$ ($xy$-plane).
- Distance to coordinate axes: $\sqrt{y^2 + z^2}$ ($x$-axis), $\sqrt{x^2 + z^2}$ ($y$-axis), $\sqrt{x^2 + y^2}$ ($z$-axis).
- Internal division ($m : n$): $R = \left(\frac{mx_2 + nx_1}{m + n}, \frac{my_2 + ny_1}{m + n}, \frac{mz_2 + nz_1}{m + n}\right)$ ($m + n \ne 0$).
- External division ($m : n$): $R = \left(\frac{mx_2 - nx_1}{m - n}, \frac{my_2 - ny_1}{m - n}, \frac{mz_2 - nz_1}{m - n}\right)$ ($m \ne n$).
- Centroid of triangle: $\left(\frac{\sum x_i}{3}, \frac{\sum y_i}{3}, \frac{\sum z_i}{3}\right)$.
- Ratio in which a coordinate plane splits $PQ$: $xy$-plane splits in $-z_1 : z_2$; $yz$-plane in $-x_1 : x_2$; $zx$-plane in $-y_1 : y_2$ (positive ratio means internal, negative means external).

#### Common Mistakes & Traps
- **Trap 1 (Distance from axis vs plane):** Taking the distance of $(3, -4, 12)$ from the $x$-axis as $|3| = 3$! That is the distance from the **$yz$-plane**. The distance from the **$x$-axis** is $\sqrt{(-4)^2 + 12^2} = \sqrt{160} = 4\sqrt{10}$.
- **Trap 2 (Swapping $m$ and $n$ in section formula):** $m$ always multiplies the **second** point $(x_2, y_2, z_2)$, and $n$ multiplies the **first** point $(x_1, y_1, z_1)$.
- **Trap 3 (Internal vs external ratio sign):** If solving $\frac{kx_2 + x_1}{k + 1} = x$ yields a **negative** $k$ (say $k = -\frac{2}{3}$), the division is **external** in the ratio $2 : 3$.
- **Trap 4 (Mixing up Octants V–VIII):** Remember Octant V is $(+, +, -)$, VI is $(-, +, -)$, VII is $(-, -, -)$, VIII is $(+, -, -)$ — add $4$ to the 2D quadrant number whenever $z < 0$.
- **Trap 5 (Forgetting to check collinearity using all three coordinates):** Checking only the $x$-ratio isn't enough! For $R$ to divide $PQ$ in ratio $k : 1$, the **same** $k$ must satisfy the $x$-, $y$-, AND $z$-equations.

#### AMUEEE Speed Shortcuts
- **Plane-division ratio in 2 seconds:** For the ratio in which the $yz$-plane cuts $PQ$, just take $-\frac{x_1}{x_2}$ (no algebra needed!). Same for $zx$ ($-\frac{y_1}{y_2}$) and $xy$ ($-\frac{z_1}{z_2}$).
- **Centroid missing-vertex trick:** $A + B + C = 3G$ componentwise. If $G = (0, 0, 0)$, simply set $\sum x = 0, \sum y = 0, \sum z = 0$ immediately!
- **Parallelogram 4th vertex:** In parallelogram $ABCD$ (in order), $D = A + C - B$ componentwise (because midpoints of $AC$ and $BD$ coincide).
- **Equidistant locus:** Set $PA^2 = PB^2$; the $x^2, y^2, z^2$ terms cancel instantly, leaving a single linear equation in $x, y, z$.

---

### Solved Examples (Topic 3.3)

#### Example 1 (Basic)
**Question:** Name the octant in which the point $P(-3, -4, 12)$ lies, and find its perpendicular distance from (i) the $xy$-plane, (ii) the $yz$-plane, and (iii) the $x$-axis.
**Solution:**
- Step 1: Signs of $(-3, -4, 12)$ are $(-, -, +)$. Since $(-, -)$ is Quadrant III and $z > 0$, $P$ lies in **Octant III**.
- Step 2: Distance from $xy$-plane $= |z| = |12| = 12$.
- Step 3: Distance from $yz$-plane $= |x| = |-3| = 3$.
- Step 4: Distance from $x$-axis $= \sqrt{y^2 + z^2} = \sqrt{(-4)^2 + 12^2} = \sqrt{16 + 144} = 4\sqrt{10}$.
- **Answer:** Octant III; distances $12$, $3$, and $4\sqrt{10}$.

#### Example 2 (Intermediate)
**Question:** Verify that the points $A(0, 7, -10)$, $B(1, 6, -6)$, and $C(4, 9, -6)$ are the vertices of an isosceles triangle.
**Solution:**
- Step 1: $AB = \sqrt{(1 - 0)^2 + (6 - 7)^2 + (-6 + 10)^2} = \sqrt{1 + 1 + 16} = \sqrt{18} = 3\sqrt{2}$.
- Step 2: $BC = \sqrt{(4 - 1)^2 + (9 - 6)^2 + (-6 + 6)^2} = \sqrt{9 + 9 + 0} = \sqrt{18} = 3\sqrt{2}$.
- Step 3: $AC = \sqrt{(4 - 0)^2 + (9 - 7)^2 + (-6 + 10)^2} = \sqrt{16 + 4 + 16} = \sqrt{36} = 6$.
- Step 4: Since $AB = BC = 3\sqrt{2}$ and $AB^2 + BC^2 = 18 + 18 = 36 = AC^2$, $\triangle ABC$ is in fact a **right-angled isosceles triangle** (right-angled at $B$).
- **Answer:** Verified ($AB = BC = 3\sqrt{2}$, $AC = 6$).

#### Example 3 (Intermediate)
**Question:** Find the coordinates of the point which divides the line segment joining $P(1, -2, 3)$ and $Q(3, 4, -5)$ in the ratio $2 : 3$ (i) internally and (ii) externally.
**Solution:**
- Step 1 (Internal): $x = \frac{2(3) + 3(1)}{2 + 3} = \frac{9}{5}$, $y = \frac{2(4) + 3(-2)}{5} = \frac{2}{5}$, $z = \frac{2(-5) + 3(3)}{5} = -\frac{1}{5}$.
- Step 2 (External): $x = \frac{2(3) - 3(1)}{2 - 3} = -3$, $y = \frac{2(4) - 3(-2)}{-1} = -14$, $z = \frac{2(-5) - 3(3)}{-1} = 19$.
- **Answer:** (i) $\left(\frac{9}{5}, \frac{2}{5}, -\frac{1}{5}\right)$; (ii) $(-3, -14, 19)$.

#### Example 4 (Standard)
**Question:** Find the ratio in which the $yz$-plane divides the line segment formed by joining the points $A(-2, 4, 7)$ and $B(3, -5, 8)$, and find the point of intersection.
**Solution:**
- Step 1: On the $yz$-plane, $x = 0$. Let the ratio be $k : 1$.
- Step 2: $\frac{3k + (-2)}{k + 1} = 0 \implies 3k = 2 \implies k = \frac{2}{3}$. Since $k > 0$, division is **internal** in the ratio $2 : 3$.
- Step 3: Compute $y = \frac{2(-5) + 3(4)}{5} = \frac{2}{5}$ and $z = \frac{2(8) + 3(7)}{5} = \frac{37}{5}$.
- **Answer:** Ratio $2 : 3$ internally; intersection point $\left(0, \frac{2}{5}, \frac{37}{5}\right)$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** Find the equation of the set of points $P(x, y, z)$ such that $PA^2 + PB^2 = 2k^2$, where $A = (3, 4, 5)$ and $B = (-1, 3, -7)$.
**Solution:**
- Step 1: Write $PA^2 = (x - 3)^2 + (y - 4)^2 + (z - 5)^2 = x^2 + y^2 + z^2 - 6x - 8y - 10z + 50$.
- Step 2: Write $PB^2 = (x + 1)^2 + (y - 3)^2 + (z + 7)^2 = x^2 + y^2 + z^2 + 2x - 6y + 14z + 59$.
- Step 3: Add and set equal to $2k^2$: $2(x^2 + y^2 + z^2) - 4x - 14y + 4z + 109 = 2k^2$.
- Step 4: Rearrange: $2x^2 + 2y^2 + 2z^2 - 4x - 14y + 4z + 109 - 2k^2 = 0$ (which represents a sphere when $2k^2 > \frac{AB^2}{2}$).
- **Answer:** $2x^2 + 2y^2 + 2z^2 - 4x - 14y + 4z + 109 - 2k^2 = 0$.

---

### "Try These" (Topic 3.3)

1. **[AMUEEE 2016]** If the origin is the centroid of a $\triangle PQR$ with vertices $P(2a, 2, 6)$, $Q(-4, 3b, -10)$, and $R(8, 14, 2c)$, then the values of $a, b,$ and $c$ are respectively:
   a) $-2, 2, 2$
   b) $-2, 2, -\frac{16}{3}$
   c) $-2, -\frac{16}{3}, 2$
   d) $-\frac{16}{3}, -2, 2$

2. **[AMUEEE 2016]** Given that the points $P(3, 2, -4)$, $Q(5, 4, -6)$, and $R(9, 8, -10)$ are collinear, the ratio in which $Q$ divides $PR$ internally is:
   a) $1 : 2$
   b) $2 : 1$
   c) $1 : 1$
   d) $2 : 2$

3. **[AMUEEE Pattern Practice]** The ratio in which the $zx$-plane divides the line segment joining $(2, -3, 4)$ and $(4, 6, -2)$ is:
   a) $1 : 2$ internally
   b) $1 : 2$ externally
   c) $2 : 1$ internally
   d) $2 : 1$ externally

4. **[AMUEEE Pattern Practice]** If the distance between the points $(a, 0, 1)$ and $(0, 1, 2)$ is $\sqrt{27}$, then the value of $a$ is:
   a) $\pm 3$
   b) $\pm 4$
   c) $\pm 5$
   d) $\pm 6$

5. **[AMUEEE Pattern Practice]** Three consecutive vertices of a parallelogram $ABCD$ are $A(3, -1, 2)$, $B(1, 2, -4)$, and $C(-1, 1, 2)$. The coordinates of the fourth vertex $D$ are:
   a) $(5, 0, -4)$
   b) $(-1, -2, 8)$
   c) $(1, 2, -8)$
   d) $(1, -2, 8)$

6. **[Practice Question]** The point $(-4, 2, -5)$ lies in which octant?
   a) II
   b) IV
   c) VI
   d) VIII

7. **[Practice Question]** The perpendicular distance of the point $P(6, 7, 8)$ from the $xy$-plane is:
   a) $6$
   b) $7$
   c) $8$
   d) $10$

8. **[Practice Question]** The perpendicular distance of the point $P(3, 4, 12)$ from the $z$-axis is:
   a) $12$
   b) $5$
   c) $13$
   d) $\sqrt{153}$

9. **[Practice Question]** The distance between the points $(2, -1, 3)$ and $(-2, 1, 3)$ is:
   a) $2\sqrt{5}$
   b) $4$
   c) $\sqrt{29}$
   d) $6$

10. **[Practice Question]** The midpoint of the segment joining $(5, -3, 7)$ and $(-1, 9, -3)$ is:
    a) $(3, 6, 5)$
    b) $(2, 3, 2)$
    c) $(2, -3, 2)$
    d) $(4, 6, 4)$

11. **[Practice Question]** The centroid of the triangle with vertices $(2, 3, -1)$, $(5, -2, 4)$, and $(-1, 5, 6)$ is:
    a) $(6, 6, 9)$
    b) $(3, 2, 3)$
    c) $(2, 3, 2)$
    d) $(2, 2, 3)$

12. **[Practice Question]** The foot of the perpendicular drawn from the point $P(3, -5, 7)$ to the $xz$-plane is:
    a) $(0, -5, 7)$
    b) $(0, -5, 0)$
    c) $(3, -5, 0)$
    d) $(3, 0, 7)$

13. **[Practice Question]** A point on the $x$-axis which is equidistant from $(2, -1, 3)$ and $(1, 2, 1)$ is:
    a) $\left(-\frac{5}{2}, 0, 0\right)$
    b) $\left(\frac{5}{2}, 0, 0\right)$
    c) $(4, 0, 0)$
    d) $(2, 0, 0)$

14. **[Practice Question]** The coordinates of the point dividing the join of $(1, 2, 3)$ and $(4, 5, 6)$ externally in the ratio $2 : 1$ are:
    a) $(2, 3, 4)$
    b) $(3, 4, 5)$
    c) $(-2, -1, 0)$
    d) $(7, 8, 9)$

15. **[Practice Question]** The image of the point $(-2, 3, 5)$ in the $yz$-plane is:
    a) $(-2, -3, 5)$
    b) $(2, 3, 5)$
    c) $(-2, 3, -5)$
    d) $(2, -3, -5)$

#### Answer Key (Topic 3.3)
1. c
2. a
3. a
4. c
5. d
6. c
7. c
8. b
9. a
10. b
11. d
12. d
13. c
14. d
15. b

#### Step-by-Step Solutions (Topic 3.3)
1. **c:** Centroid at $(0, 0, 0)$ gives $\frac{2a - 4 + 8}{3} = 0 \implies a = -2$; $\frac{2 + 3b + 14}{3} = 0 \implies b = -\frac{16}{3}$; $\frac{6 - 10 + 2c}{3} = 0 \implies c = 2$.
2. **a:** Let $Q$ divide $PR$ in ratio $k : 1$. From the $x$-coordinate: $\frac{9k + 3}{k + 1} = 5 \implies 4k = 2 \implies k = \frac{1}{2}$, i.e., $1 : 2$ internally. (Check: $y = \frac{8(1) + 2(2)}{3} = 4$, $z = \frac{-10(1) - 4(2)}{3} = -6$.) *(Note: The original AMUEEE 2016 paper misprinted "externally", though $Q$ strictly lies between $P$ and $R$ giving internal division $1 : 2$; official key is a.)*
3. **a:** On the $zx$-plane, $y = 0$. Using the shortcut, ratio is $-y_1 : y_2 = -(-3) : 6 = 3 : 6 = 1 : 2$ internally (positive ratio confirms internal division).
4. **c:** $\sqrt{(a - 0)^2 + (0 - 1)^2 + (1 - 2)^2} = \sqrt{27} \implies a^2 + 1 + 1 = 27 \implies a^2 = 25 \implies a = \pm 5$.
5. **d:** Midpoint of diagonal $AC$ equals midpoint of $BD$, so $D = A + C - B = (3 - 1 - 1,\; -1 + 1 - 2,\; 2 + 2 - (-4)) = (1, -2, 8)$.
6. **c:** Signs are $(-, +, -)$. In 2D, $(-, +)$ is Quadrant II; adding $4$ for $z < 0$ places it in **Octant VI**.
7. **c:** Distance from the $xy$-plane ($z = 0$) is $|z| = |8| = 8$.
8. **b:** Distance from the $z$-axis is $\sqrt{x^2 + y^2} = \sqrt{3^2 + 4^2} = 5$.
9. **a:** $\sqrt{(-2 - 2)^2 + (1 + 1)^2 + (3 - 3)^2} = \sqrt{16 + 4 + 0} = \sqrt{20} = 2\sqrt{5}$.
10. **b:** $\left(\frac{5 - 1}{2}, \frac{-3 + 9}{2}, \frac{7 - 3}{2}\right) = (2, 3, 2)$.
11. **d:** $\left(\frac{2 + 5 - 1}{3}, \frac{3 - 2 + 5}{3}, \frac{-1 + 4 + 6}{3}\right) = (2, 2, 3)$.
12. **d:** Projecting onto the $xz$-plane simply sets $y = 0$, giving $(3, 0, 7)$.
13. **c:** Take $P(x, 0, 0)$. Equate squared distances: $(x - 2)^2 + 1 + 9 = (x - 1)^2 + 4 + 1 \implies x^2 - 4x + 14 = x^2 - 2x + 6 \implies 2x = 8 \implies x = 4$. Thus $(4, 0, 0)$.
14. **d:** External section formula ($m = 2, n = 1$): $\left(\frac{2(4) - 1(1)}{2 - 1}, \frac{2(5) - 1(2)}{1}, \frac{2(6) - 1(3)}{1}\right) = (7, 8, 9)$.
15. **b:** Reflecting across the $yz$-plane ($x = 0$) negates only the $x$-coordinate, giving $(2, 3, 5)$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** The locus of the middle points of the chords of the circle $x^2 + y^2 = a^2$, which subtend a right angle at the centre, is:
   a) $x^2 + y^2 = \frac{a^2}{2}$
   b) $x^2 + y^2 = 2a^2$
   c) $x^2 + y^2 = \frac{a^2}{4}$
   d) None of the above

2. **[AMUEEE 2016]** The two lines $ty = x + t^2$ and $y + tx = 2t + t^3$ intersect at a point lying on the curve whose equation is:
   a) $y^2 = 4x$
   b) $y^2 = -4x$
   c) $x^2 = 4y$
   d) $x^2 = -4y$

3. **[AMUEEE 2017]** The equation of the circle whose radius is $5$ and which touches the circle $x^2 + y^2 - 2x - 4y - 20 = 0$ externally at the point $(5, 5)$ is:
   a) $(x - 9)^2 + (y - 8)^2 = 5^2$
   b) $(x - 5)^2 + (y - 5)^2 = 5^2$
   c) $(x - 0)^2 + (y - 0)^2 = 5^2$
   d) None of the above

4. **[AMUEEE 2018]** A ray of light passing through the point $(1, 2)$ reflects on the $x$-axis at point $A$ and the reflected ray passes through the point $(5, 3)$. The coordinate of $A$ is:
   a) $\left(\frac{5}{13}, 0\right)$
   b) $\left(\frac{13}{5}, 0\right)$
   c) $\left(\frac{-5}{13}, 0\right)$
   d) $\left(\frac{-13}{5}, 0\right)$

5. **[AMUEEE 2019]** The equation $4x^2 - 24xy + 11y^2 = 0$ represents:
   a) two parallel lines
   b) two perpendicular lines
   c) two lines through the origin
   d) a circle

6. **[AMUEEE 2019]** The length of the chord joining the points in which the straight line $\frac{x}{3} + \frac{y}{4} = 1$ cuts the circle $x^2 + y^2 = \frac{169}{25}$ is:
   a) $1$
   b) $2$
   c) $4$
   d) $8$

7. **[AMUEEE 2019]** The normal to the parabola $y^2 = 8x$ at the point $(2, 4)$ meets the parabola again at the point:
   a) $(-18, -12)$
   b) $(-18, 12)$
   c) $(18, 12)$
   d) $(18, -12)$

8. **[AMUEEE 2019]** If a bar of given length moves with its extremities on two fixed straight lines at right angles, then the locus of any point marked on the bar describes a/an:
   a) circle
   b) parabola
   c) ellipse
   d) hyperbola

9. **[AMUEEE 2019]** The straight line $x + y = \sqrt{2}\,p$ will touch the hyperbola $4x^2 - 9y^2 = 36$ if:
   a) $p^2 = 2$
   b) $p^2 = 5$
   c) $5p^2 = 2$
   d) $2p^2 = 5$

10. **[AMUEEE 2020]** The eccentricity of the ellipse, if the distance between the foci is equal to the length of the latus rectum, is:
    a) $\frac{\sqrt{5} - 1}{2}$
    b) $\frac{\sqrt{5} + 1}{4}$
    c) $\frac{\sqrt{5} - 1}{4}$
    d) $\frac{\sqrt{5} + 1}{2}$

11. **[AMUEEE 2021]** A hyperbola passes through the foci of the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ and its transverse and conjugate axes coincide with the major and minor axes of the ellipse. If the product of the eccentricities of the ellipse and hyperbola is $1$, then the equation of the hyperbola is:
    a) $x^2 - y^2 = 9$
    b) $\frac{x^2}{9} - \frac{y^2}{16} = 1$
    c) $\frac{x^2}{9} - \frac{y^2}{25} = 1$
    d) $\frac{x^2}{16} - \frac{y^2}{25} = 1$

12. **[AMUEEE 2022]** A point $P(x, y)$ moves in the $xy$-plane such that $x = a\cos^2\theta$ and $y = 2a\sin\theta$, where $\theta$ is a parameter. The locus of the point $P$ is:
    a) circle
    b) ellipse
    c) unbounded parabola
    d) part of the parabola

13. **[AMUEEE 2023]** A line through the point $A(3, 4)$ makes an angle $\frac{\pi}{3}$ with the positive $x$-axis and meets the line $12x + 5y = 10$ at $B$. The length of $AB$ is:
    a) $\frac{132}{12\sqrt{3} + 5}$
    b) $\frac{132}{12 + 5\sqrt{3}}$
    c) $\frac{92}{12\sqrt{3} + 5}$
    d) $\frac{92}{12 + 5\sqrt{3}}$

14. **[AMUEEE 2023]** If $e_1$ and $e_2$ are the eccentricities of the two hyperbolas $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ and $\frac{x^2}{b^2} - \frac{y^2}{a^2} = 1$, then:
    a) $e_1 = e_2$
    b) $e_1 e_2 = 1$
    c) $e_1 = -e_2$
    d) $\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1$

15. **[AMUEEE 2024]** The pair of straight lines joining the origin to the points of intersection of the straight line $y = mx + c$ and the curve $x^2 + y^2 = a^2$ are at right angles if:
    a) $c^2 = 2a^2(1 + m^2)$
    b) $a^2 = 2c^2(1 + m^2)$
    c) $c^2 = a^2(1 + m^2)$
    d) $2c^2 = a^2(1 + m^2)$

16. **[AMUEEE 2024]** The line $3x - 4y + 8 = 0$ is rotated through an angle $\frac{\pi}{4}$ in the clockwise sense about the point $(0, 2)$. The equation of the line in the new position is:
    a) $x + 7y - 2 = 0$
    b) $x - 7y + 14 = 0$
    c) $x + 7y - 14 = 0$
    d) $7x - y + 2 = 0$

17. **[AMUEEE 2024]** The four straight lines $\frac{x}{a} + \frac{y}{b} = 1$, $\frac{x}{a} + \frac{y}{b} = 2$, $\frac{x}{b} + \frac{y}{a} = 1$, and $\frac{x}{b} + \frac{y}{a} = 2$ form a rhombus. Then its area is:
    a) $\frac{a^2 b^2}{|b^2 - a^2|}$
    b) $\frac{a^2}{|1 - b^2|}$
    c) $\frac{b^2}{|1 - a^2|}$
    d) none of these

18. **[AMUEEE 2025]** The distance of the line $4x - y = 0$ from the point $P(4, 1)$ measured along the line making an angle of $135^\circ$ with the positive $x$-axis will be:
    a) $3\sqrt{3}$ units
    b) $\sqrt{2}$ units
    c) $2\sqrt{2}$ units
    d) $3\sqrt{2}$ units

19. **[AMUEEE 2026]** If the lines $ax + y + 1 = 0$, $x + by + 1 = 0$, and $x + y + c = 0$ are concurrent, where $a, b, c$ are distinct and different from $1$, then $\frac{1}{1 - a} + \frac{1}{1 - b} + \frac{1}{1 - c}$ equals:
    a) $-1$
    b) $1$
    c) $\frac{1}{2}$
    d) $-\frac{1}{2}$

20. **[AMUEEE 2026]** The locus of a point which moves such that the sum of the squares of its distances from the vertices of a triangle is constant, is a/an:
    a) Circle
    b) Parabola
    c) Ellipse
    d) Hyperbola

21. **[Practice Question]** The equation of the line passing through $(2, 5)$ and perpendicular to the line $x - 3y + 4 = 0$ is:
    a) $3x - y - 1 = 0$
    b) $x + 3y - 17 = 0$
    c) $3x + y - 11 = 0$
    d) $3x + y + 11 = 0$

22. **[Practice Question]** If the points $(k, 2 - 2k)$, $(-k + 1, 2k)$, and $(-4 - k, 6 - 2k)$ are collinear, then the value of $k$ can be:
    a) $2$
    b) $1$
    c) $-2$
    d) $\frac{1}{2}$

23. **[Practice Question]** The coordinates of the foot of the perpendicular from the point $(-1, 3)$ to the line $3x - 4y - 16 = 0$ are:
    a) $\left(-\frac{68}{25}, -\frac{49}{25}\right)$
    b) $\left(\frac{68}{25}, \frac{49}{25}\right)$
    c) $\left(\frac{68}{25}, -\frac{49}{25}\right)$
    d) $\left(\frac{49}{25}, -\frac{68}{25}\right)$

24. **[Practice Question]** The intercept form of the line passing through $(3, 0)$ and $(0, -4)$ is:
    a) $\frac{x}{3} + \frac{y}{4} = 1$
    b) $-\frac{x}{3} + \frac{y}{4} = 1$
    c) $\frac{x}{3} - \frac{y}{4} = 1$
    d) $\frac{x}{-4} + \frac{y}{3} = 1$

25. **[Practice Question]** The area of the triangle formed by the line $4x + 3y = 12$ and the coordinate axes is:
    a) $12$ sq units
    b) $10$ sq units
    c) $8$ sq units
    d) $6$ sq units

26. **[Practice Question]** The condition for the line $y = mx + c$ to be tangent to the circle $x^2 + y^2 = r^2$ is:
    a) $c = rm$
    b) $c^2 = r^2(1 - m^2)$
    c) $r^2 = c^2(1 + m^2)$
    d) $c^2 = r^2(1 + m^2)$

27. **[Practice Question]** The equation of the circle with centre $(2, -3)$ that passes through the point $(5, 1)$ is:
    a) $(x - 2)^2 + (y + 3)^2 = 16$
    b) $(x + 2)^2 + (y - 3)^2 = 25$
    c) $(x - 2)^2 + (y + 3)^2 = 25$
    d) $(x - 2)^2 + (y - 3)^2 = 25$

28. **[Practice Question]** The line $y = 2x + c$ touches the parabola $y^2 = 16x$ when $c$ equals:
    a) $1$
    b) $2$
    c) $4$
    d) $8$

29. **[Practice Question]** The coordinates of the vertex and focus of the parabola $y^2 - 4y - 8x + 12 = 0$ are:
    a) $(1, 2)$ and $(-1, 2)$
    b) $(2, 1)$ and $(4, 1)$
    c) $(1, 2)$ and $(3, 2)$
    d) $(1, -2)$ and $(3, -2)$

30. **[Practice Question]** For the ellipse $\frac{x^2}{36} + \frac{y^2}{100} = 1$, the coordinates of the foci are:
    a) $(\pm 8, 0)$
    b) $(0, \pm 8)$
    c) $(\pm 6, 0)$
    d) $(0, \pm 6)$

31. **[Practice Question]** The length of the major axis of an ellipse whose foci are $(\pm 3, 0)$ and eccentricity is $\frac{3}{5}$ is:
    a) $5$
    b) $8$
    c) $10$
    d) $6$

32. **[Practice Question]** The length of the latus rectum of the ellipse $9x^2 + 16y^2 = 144$ is:
    a) $\frac{9}{2}$
    b) $\frac{16}{3}$
    c) $3$
    d) $4$

33. **[Practice Question]** The vertices of the hyperbola $9y^2 - 4x^2 = 36$ are:
    a) $(\pm 2, 0)$
    b) $(0, \pm 2)$
    c) $(\pm 3, 0)$
    d) $(0, \pm 3)$

34. **[Practice Question]** The equation of the hyperbola with vertices $(\pm 4, 0)$ and eccentricity $\frac{5}{4}$ is:
    a) $\frac{x^2}{16} - \frac{y^2}{9} = 1$
    b) $\frac{x^2}{9} - \frac{y^2}{16} = 1$
    c) $\frac{x^2}{16} - \frac{y^2}{25} = 1$
    d) $\frac{y^2}{16} - \frac{x^2}{9} = 1$

35. **[Practice Question]** The degenerated conic obtained by cutting a double cone with a plane passing through its vertex at angle $\beta = \alpha$ (where $\alpha$ is the semi-vertical angle) is:
    a) a point
    b) a single straight line
    c) a circle
    d) a pair of intersecting lines

36. **[Practice Question]** A point $P(x, y, z)$ lies on the $y$-axis. Its coordinates must be of the form:
    a) $(x, 0, z)$
    b) $(0, y, 0)$
    c) $(x, y, 0)$
    d) $(0, y, z)$

37. **[Practice Question]** The distance between the origin and the point $(-6, 2, 3)$ is:
    a) $5$
    b) $6$
    c) $7$
    d) $11$

38. **[Practice Question]** The ratio in which the $xy$-plane divides the segment joining $(1, 3, -4)$ and $(5, -2, 8)$ is:
    a) $1 : 2$ internally
    b) $1 : 2$ externally
    c) $2 : 1$ internally
    d) $2 : 1$ externally

39. **[Practice Question]** If the midpoint of $A(2a, 4, -6)$ and $B(4, 2b, 2)$ is $(5, 3, -2)$, then $(a, b)$ equals:
    a) $(3, 1)$
    b) $(1, 3)$
    c) $(3, -1)$
    d) $(6, 2)$

40. **[Practice Question]** Which of the following triples of 3D points is collinear?
    a) $(1, 1, 1), (2, 3, 4), (3, 5, 6)$
    b) $(-2, 3, 5), (1, 2, 3), (7, 0, -1)$
    c) $(0, 0, 0), (1, 2, 3), (2, 4, 5)$
    d) $(1, 0, 0), (0, 1, 0), (0, 0, 1)$

### Answer Key (Unit-End Practice Set)
1. a
2. a
3. a
4. b
5. c
6. b
7. d
8. c
9. d
10. a
11. b
12. d
13. d
14. d
15. d
16. c
17. a
18. d
19. b
20. a
21. c
22. d
23. c
24. c
25. d
26. d
27. c
28. b
29. c
30. b
31. c
32. a
33. b
34. a
35. b
36. b
37. c
38. a
39. a
40. b

### Detailed Explanations (Unit-End Practice Set)
1. **a:** If a chord $AB$ subtends $90^\circ$ at the origin $O$, the right triangle $OAB$ is isosceles ($OA = OB = a$), so the perpendicular distance $OM$ from $O$ to midpoint $M(h, k)$ equals $a\cos 45^\circ = \frac{a}{\sqrt{2}}$. Hence $h^2 + k^2 = \frac{a^2}{2}$, i.e., $x^2 + y^2 = \frac{a^2}{2}$.
2. **a:** From the first equation, $x = ty - t^2$. Substitute into the second: $y + t(ty - t^2) = 2t + t^3 \implies y(1 + t^2) = 2t(1 + t^2)$. Since $1 + t^2 > 0$, $y = 2t$, and thus $x = 2t^2 - t^2 = t^2$. Eliminating $t$ gives $y^2 = 4x$.
3. **a:** The given circle has centre $C_1(1, 2)$ and radius $r_1 = \sqrt{1 + 4 + 20} = 5$. Since the new circle also has radius $r_2 = 5$ and touches externally at $P(5, 5)$, $P$ is the midpoint of $C_1 C_2$. Thus $C_2 = (2(5) - 1, 2(5) - 2) = (9, 8)$, giving $(x - 9)^2 + (y - 8)^2 = 5^2$.
4. **b:** Reflecting $(1, 2)$ across the $x$-axis gives $(1, -2)$. The reflected ray lies on the line joining $(1, -2)$ and $(5, 3)$. Setting $A = (x, 0)$ and equating slopes gives $\frac{0 - (-2)}{x - 1} = \frac{3 - (-2)}{5 - 1} = \frac{5}{4} \implies 8 = 5x - 5 \implies x = \frac{13}{5}$.
5. **c:** Factorizing $4x^2 - 24xy + 11y^2 = (2x - y)(2x - 11y) = 0$ gives two distinct non-parallel, non-perpendicular lines passing through the origin ($h^2 - ab = 144 - 44 = 100 > 0$, $a + b = 15 \ne 0$).
6. **b:** The line is $4x + 3y - 12 = 0$, at distance $d = \frac{12}{5}$ from $(0, 0)$. The circle has radius $r = \frac{13}{5}$. Chord length $= 2\sqrt{r^2 - d^2} = 2\sqrt{\frac{169 - 144}{25}} = 2(1) = 2$.
7. **d:** Comparing $y^2 = 8x$ with $y^2 = 4ax$ gives $a = 2$, and $(2, 4) = (2t_1^2, 4t_1)$ gives $t_1 = 1$. The normal intersects again at $t_2 = -t_1 - \frac{2}{t_1} = -3$, yielding $(2(-3)^2, 4(-3)) = (18, -12)$.
8. **c:** Taking the two perpendicular lines as axes, let a point $P(x, y)$ divide the bar of length $a + b$ into segments $a$ and $b$ from the $y$- and $x$-axis ends respectively. By similar triangles, $\cos\theta = \frac{x}{a}$ and $\sin\theta = \frac{y}{b}$, so $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, which is an ellipse (a circle only at the midpoint).
9. **d:** Rewrite the hyperbola as $\frac{x^2}{9} - \frac{y^2}{4} = 1$ ($a^2 = 9, b^2 = 4$) and the line as $y = -x + \sqrt{2}\,p$ ($m = -1, c = \sqrt{2}\,p$). Tangency $c^2 = a^2 m^2 - b^2$ yields $2p^2 = 9(1) - 4 = 5$.
10. **a:** Setting $2ae = \frac{2b^2}{a}$ gives $e = \frac{b^2}{a^2} = 1 - e^2 \implies e^2 + e - 1 = 0$. Since $0 < e < 1$, we get $e = \frac{\sqrt{5} - 1}{2}$.
11. **b:** For $\frac{x^2}{25} + \frac{y^2}{16} = 1$, $c = \sqrt{25 - 16} = 3$ and $e_1 = \frac{3}{5}$, so foci are $(\pm 3, 0)$. The hyperbola passes through $(\pm 3, 0) \implies A = 3$, and $e_2 = \frac{1}{e_1} = \frac{5}{3} \implies B^2 = A^2(e_2^2 - 1) = 9\left(\frac{25}{9} - 1\right) = 16$. Equation: $\frac{x^2}{9} - \frac{y^2}{16} = 1$.
12. **d:** Substituting $\cos^2\theta = 1 - \sin^2\theta = 1 - \frac{y^2}{4a^2}$ into $x = a\cos^2\theta$ gives $y^2 = -4a(x - a)$. However, $0 \le \cos^2\theta \le 1$ and $-1 \le \sin\theta \le 1$ restrict the moving point to a bounded arc—only part of the parabola.
13. **d:** Parametric point $B$ at signed distance $r$ from $A(3, 4)$ along $\theta = \frac{\pi}{3}$ is $\left(3 + \frac{r}{2}, 4 + \frac{r\sqrt{3}}{2}\right)$. Plugging into $12x + 5y = 10$ gives $36 + 6r + 20 + \frac{5\sqrt{3}}{2}r = 10 \implies \frac{12 + 5\sqrt{3}}{2}r = -46 \implies AB = |r| = \frac{92}{12 + 5\sqrt{3}}$.
14. **d:** For the first hyperbola, $e_1^2 = 1 + \frac{b^2}{a^2} = \frac{a^2 + b^2}{a^2}$; for the second, $e_2^2 = 1 + \frac{a^2}{b^2} = \frac{a^2 + b^2}{b^2}$. Taking reciprocals and adding gives $\frac{1}{e_1^2} + \frac{1}{e_2^2} = \frac{a^2 + b^2}{a^2 + b^2} = 1$.
15. **d:** Homogenizing $x^2 + y^2 = a^2$ with $\frac{y - mx}{c} = 1$ yields $(c^2 - a^2 m^2)x^2 + 2a^2 mxy + (c^2 - a^2)y^2 = 0$. Lines are perpendicular iff the sum of $x^2$ and $y^2$ coefficients vanishes: $2c^2 - a^2(1 + m^2) = 0 \implies 2c^2 = a^2(1 + m^2)$.
16. **c:** Point $(0, 2)$ lies on $3x - 4y + 8 = 0$, which has slope $m_1 = \frac{3}{4}$. Rotating clockwise by $\frac{\pi}{4}$ gives new slope $m_2 = \frac{\frac{3}{4} - 1}{1 + \frac{3}{4}} = -\frac{1}{7}$. Equation through $(0, 2)$: $y - 2 = -\frac{1}{7}x \implies x + 7y - 14 = 0$.
17. **a:** Using area $= \frac{|c_1 - c_2|\,|d_1 - d_2|}{|a_1 b_2 - a_2 b_1|}$ with $|c_1 - c_2| = 1$, $|d_1 - d_2| = 1$, and $|a_1 b_2 - a_2 b_1| = \left|\frac{1}{a^2} - \frac{1}{b^2}\right| = \frac{|b^2 - a^2|}{a^2 b^2}$ yields $\frac{a^2 b^2}{|b^2 - a^2|}$.
18. **d:** Parametric coordinates along $\theta = 135^\circ$ from $P(4, 1)$ are $\left(4 - \frac{r}{\sqrt{2}}, 1 + \frac{r}{\sqrt{2}}\right)$. Substituting into $4x - y = 0$ gives $16 - \frac{4r}{\sqrt{2}} - 1 - \frac{r}{\sqrt{2}} = 0 \implies \frac{5r}{\sqrt{2}} = 15 \implies r = 3\sqrt{2}$ units.
19. **b:** Concurrency implies $\det\begin{pmatrix}a & 1 & 1 \\ 1 & b & 1 \\ 1 & 1 & c\end{pmatrix} = 0$. Put $u = 1 - a, v = 1 - b, w = 1 - c$ (all nonzero) and do $R_1 \to R_1 - R_3$, $R_2 \to R_2 - R_3$: $\det\begin{pmatrix}-u & 0 & w \\ 0 & -v & w \\ 1 & 1 & 1 - w\end{pmatrix} = 0 \implies uv - uvw + uw + vw = 0$. Dividing by $uvw$ gives $\frac{1}{u} + \frac{1}{v} + \frac{1}{w} = 1$.
20. **a:** For vertices $(x_i, y_i)$ ($i = 1, 2, 3$), $\sum_{i=1}^3 [(x - x_i)^2 + (y - y_i)^2] = k \implies 3(x^2 + y^2) - 2x\sum x_i - 2y\sum y_i + \sum(x_i^2 + y_i^2) - k = 0$. Equal coefficients of $x^2$ and $y^2$ with no $xy$ term give a circle (centred at the centroid).
21. **c:** Perpendicular template to $x - 3y + 4 = 0$ is $3x + y + k = 0$. Plugging in $(2, 5)$ gives $6 + 5 + k = 0 \implies k = -11$, so $3x + y - 11 = 0$.
22. **d:** Equate slopes of first two and first-and-third pairs: $\frac{4k - 2}{1 - 2k} = \frac{4}{-4 - 2k}$. Note $4k - 2 = -2(1 - 2k)$, so for $k \ne \frac{1}{2}$ the LHS is $-2$, giving $-2(-4 - 2k) = 4 \implies k = -1$. At $k = \frac{1}{2}$, the first two points coincide at $\left(\frac{1}{2}, 1\right)$, so all three points are automatically collinear! Among the options, $k = \frac{1}{2}$ works.
23. **c:** Foot formula: $\frac{\alpha + 1}{3} = \frac{\beta - 3}{-4} = -\frac{3(-1) - 4(3) - 16}{9 + 16} = \frac{31}{25}$. Thus $\alpha = \frac{93}{25} - 1 = \frac{68}{25}$ and $\beta = 3 - \frac{124}{25} = -\frac{49}{25}$.
24. **c:** $x$-intercept is $a = 3$, $y$-intercept is $b = -4$, so $\frac{x}{3} + \frac{y}{-4} = 1$, i.e., $\frac{x}{3} - \frac{y}{4} = 1$.
25. **d:** Intercepts are $(3, 0)$ and $(0, 4)$. Area $= \frac{1}{2} \times 3 \times 4 = 6$ sq units.
26. **d:** Perpendicular distance from $(0, 0)$ to $mx - y + c = 0$ equals radius $r$: $\frac{|c|}{\sqrt{m^2 + 1}} = r \implies c^2 = r^2(1 + m^2)$.
27. **c:** Radius squared $= (5 - 2)^2 + (1 + 3)^2 = 9 + 16 = 25$. Equation: $(x - 2)^2 + (y + 3)^2 = 25$.
28. **b:** For $y^2 = 4ax$, $a = 4$. Tangency condition $c = \frac{a}{m}$ with $m = 2$ gives $c = \frac{4}{2} = 2$.
29. **c:** Complete square: $(y - 2)^2 = 8x - 12 + 4 = 8(x - 1)$. Vertex is $(1, 2)$ and $a = 2$ (opens right), so focus is $(1 + 2, 2) = (3, 2)$.
30. **b:** Larger denominator is under $y^2$, so major axis is vertical with $a^2 = 100, b^2 = 36$. $c = \sqrt{100 - 36} = 8$, giving foci $(0, \pm 8)$.
31. **c:** Given $c = ae = 3$ and $e = \frac{3}{5}$, we find $a = 5$. Length of major axis $= 2a = 10$.
32. **a:** Divide by $144$: $\frac{x^2}{16} + \frac{y^2}{9} = 1$. Thus $a = 4, b^2 = 9$. Latus rectum $= \frac{2b^2}{a} = \frac{18}{4} = \frac{9}{2}$.
33. **b:** Divide by $36$: $\frac{y^2}{4} - \frac{x^2}{9} = 1$. Positive term is $y^2$ with $a = 2$, so vertices are $(0, \pm 2)$.
34. **a:** Horizontal hyperbola with $a = 4, e = \frac{5}{4}$. $b^2 = a^2(e^2 - 1) = 16\left(\frac{25}{16} - 1\right) = 9$. Equation: $\frac{x^2}{16} - \frac{y^2}{9} = 1$.
35. **b:** When the cutting plane passes through the vertex with $\beta = \alpha$, it touches the cone along a single generator, producing a single straight line.
36. **b:** Every point on the $y$-axis satisfies $x = 0$ and $z = 0$, so its form is $(0, y, 0)$.
37. **c:** $OP = \sqrt{(-6)^2 + 2^2 + 3^2} = \sqrt{36 + 4 + 9} = \sqrt{49} = 7$.
38. **a:** $xy$-plane divides in ratio $-z_1 : z_2 = -(-4) : 8 = 4 : 8 = 1 : 2$ internally.
39. **a:** Midpoint equations: $\frac{2a + 4}{2} = 5 \implies a = 3$, and $\frac{4 + 2b}{2} = 3 \implies b = 1$. (Check $z$: $\frac{-6 + 2}{2} = -2$.)
40. **b:** Let $P(-2, 3, 5), Q(1, 2, 3), R(7, 0, -1)$. Vectors $\overrightarrow{PQ} = (3, -1, -2)$ and $\overrightarrow{QR} = (6, -2, -4) = 2\overrightarrow{PQ}$. Equivalently, $PQ = \sqrt{14}$, $QR = 2\sqrt{14}$, $PR = 3\sqrt{14}$, so $PQ + QR = PR$.
