# Unit 10: Linear Programming (Class 12)

## Complete List of AMUEEE Topics

- Topic 10.1: Linear Programming — introduction, related terminology such as constraints, objective function, optimization, different types of linear programming (L.P.) problems, mathematical formulation of L.P. problems, graphical method of solution for problems in two variables, feasible and infeasible regions (bounded and unbounded), feasible and infeasible solutions, optimal feasible solutions (up to three non-trivial constraints).

---

## Topic 10.1: Linear Programming

### Full Detailed Explanation

#### Everyday Intuition
Imagine you run a small bakery that makes two items: **cakes** and **cookies**. Each cake earns a profit of ₹50 and each box of cookies earns ₹30. You only have a limited amount of flour ($20\text{ kg}$) and limited oven time ($8$ hours) each day. How many cakes and how many cookie boxes should you bake to earn the **maximum possible profit** without running out of flour or oven time?

In Class 10, you learned how to plot straight lines like $2x + y = 8$ on graph paper. In **Linear Programming (LPP)**, you simply turn those real-life limits into straight-line inequalities (like $2x + y \le 8$), shade the allowed zone on graph paper, and check its sharp **corner points** to pick the very best plan! No calculus, no guesswork—just Class 10 lines working together to solve real engineering, business, diet, and transport decisions.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 680 285" width="100%" style="max-width:740px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Comparison of bounded and unbounded linear programming feasible regions with corner points, iso-profit line, and open half-plane check" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u10t1-arr-k" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="u10t1-arr-gold" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="4" y="4" width="672" height="277" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="340" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Graphical LPP: Bounded vs Unbounded Feasible Regions</text>

  <!-- LEFT PANEL: Bounded Region -->
  <rect x="18" y="40" width="314" height="226" rx="8" fill="#0F9D58" fill-opacity="0.04" stroke="#0F9D58" stroke-opacity="0.35" stroke-width="1.1"/>
  <text x="175" y="60" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">Case 1: Bounded Region (Max &amp; Min ALWAYS Exist)</text>
  <!-- Axes -->
  <line x1="56" y1="224" x2="306" y2="224" stroke="currentColor" stroke-width="1.5" marker-end="url(#u10t1-arr-k)"/>
  <line x1="56" y1="224" x2="56" y2="74" stroke="currentColor" stroke-width="1.5" marker-end="url(#u10t1-arr-k)"/>
  <text x="309" y="228" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="currentColor">x</text>
  <text x="56" y="69" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">y</text>
  <!-- Shaded bounded polygon: O(56,224), A(192,224), B(144,148), C(56,112) -->
  <polygon points="56,224 192,224 144,148 56,112" fill="#0F9D58" fill-opacity="0.22" stroke="#0F9D58" stroke-width="1.8"/>
  <!-- Constraint lines slightly extended -->
  <line x1="56" y1="112" x2="228" y2="182" stroke="#2563EB" stroke-width="1.4" stroke-opacity="0.75"/>
  <line x1="116" y1="104" x2="192" y2="224" stroke="#2563EB" stroke-width="1.4" stroke-opacity="0.75"/>
  <!-- Iso-profit line dashed gold through optimal corner B(144,148) -->
  <line x1="72" y1="90" x2="236" y2="222" stroke="#B8860B" stroke-width="2" stroke-dasharray="6,4"/>
  <!-- Arrow showing Z increasing -->
  <line x1="118" y1="168" x2="146" y2="136" stroke="#B8860B" stroke-width="1.5" marker-end="url(#u10t1-arr-gold)"/>
  <text x="208" y="122" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">Iso-profit line</text>
  <text x="208" y="134" font-family="system-ui,sans-serif" font-size="9.5" fill="#B8860B">Z = ax + by = M</text>
  <!-- Corner points -->
  <circle cx="56" cy="224" r="4" fill="#0F9D58"/>
  <text x="45" y="238" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">O(0,0)</text>
  <circle cx="192" cy="224" r="4" fill="#0F9D58"/>
  <text x="192" y="239" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">A</text>
  <circle cx="144" cy="148" r="5" fill="#B8860B" stroke="#FFFFFF" stroke-width="1.2"/>
  <text x="155" y="144" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#B8860B">B (Opt!)</text>
  <circle cx="56" cy="112" r="4" fill="#0F9D58"/>
  <text x="47" y="115" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="end" fill="currentColor">C</text>
  <text x="108" y="192" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="#0F9D58">Feasible</text>
  <text x="108" y="204" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="#0F9D58">Region</text>
  <text x="175" y="256" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Evaluate Z at O, A, B, C &#8594; pick largest / smallest</text>

  <!-- RIGHT PANEL: Unbounded Region -->
  <rect x="348" y="40" width="314" height="226" rx="8" fill="#DC2626" fill-opacity="0.03" stroke="#DC2626" stroke-opacity="0.35" stroke-width="1.1"/>
  <text x="505" y="60" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">Case 2: Unbounded Region (Half-Plane Check!)</text>
  <!-- Axes -->
  <line x1="386" y1="224" x2="638" y2="224" stroke="currentColor" stroke-width="1.5" marker-end="url(#u10t1-arr-k)"/>
  <line x1="386" y1="224" x2="386" y2="74" stroke="currentColor" stroke-width="1.5" marker-end="url(#u10t1-arr-k)"/>
  <text x="641" y="228" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="currentColor">x</text>
  <text x="386" y="69" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">y</text>
  <!-- Unbounded feasible region: above C(386,96) -> B(452,162) -> A(538,224) extending to right/top -->
  <polygon points="386,96 452,162 538,224 628,224 628,84 386,84" fill="#2563EB" fill-opacity="0.16" stroke="none"/>
  <!-- Boundary segments -->
  <polyline points="386,96 452,162 538,224" fill="none" stroke="#2563EB" stroke-width="2"/>
  <!-- Open half-plane ax + by < m (red tinted area BELOW dashed gold line passing through B(452,162)) -->
  <polygon points="386,120 554,224 386,224" fill="#DC2626" fill-opacity="0.14" stroke="none"/>
  <line x1="386" y1="120" x2="554" y2="224" stroke="#DC2626" stroke-width="1.9" stroke-dasharray="6,4"/>
  <!-- Corner points -->
  <circle cx="386" cy="96" r="4" fill="#2563EB"/>
  <text x="378" y="99" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="end" fill="currentColor">C</text>
  <circle cx="452" cy="162" r="5" fill="#B8860B" stroke="#FFFFFF" stroke-width="1.2"/>
  <text x="458" y="156" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">B (min = m)</text>
  <circle cx="538" cy="224" r="4" fill="#2563EB"/>
  <text x="538" y="239" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">A</text>
  <text x="556" y="128" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Unbounded</text>
  <text x="556" y="142" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#2563EB">Feasible Region &#8599;</text>
  <text x="434" y="198" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">ax + by &lt; m</text>
  <text x="434" y="210" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#DC2626">(no overlap!)</text>
  <text x="505" y="256" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">No common point with open half-plane &#8658; min = m exists</text>
</svg>

1. **Core Terminology of Linear Programming:**
   - **Decision variables ($x, y$):** The non-negative quantities we need to decide (e.g., number of chairs and tables to produce, or grams of Food A and Food B).
   - **Objective function ($Z = ax + by$):** The linear expression we want to **optimize** (either **maximize**, such as profit/revenue, or **minimize**, such as cost/time). Here $a, b$ are constants.
   - **Constraints:** Linear inequalities or equations (like $2x + 3y \le 12$ or $x + 2y \ge 8$) representing limits on resources, budgets, labor hours, or minimum nutrient requirements.
   - **Non-negativity restrictions:** $x \ge 0, y \ge 0$ (you cannot bake $-3$ cakes!). Geometrically, this keeps the solution inside the **first quadrant**.
   - **Why "Linear"?** Every variable appears only to power $1$—no $x^2$, $xy$, $\sin x$, or $\frac{1}{x}$ terms anywhere in $Z$ or in the constraints.

2. **Common Types of LP Problems:**
   - **Manufacturing / Production Problems:** Maximize profit subject to raw-material, machine-time, and labor-hour limits ($\le$ constraints).
   - **Diet Problems:** Minimize total cost of food items subject to minimum daily protein, vitamin, and calorie requirements ($\ge$ constraints).
   - **Transportation Problems:** Minimize total shipping cost from factories/depots to markets subject to supply ($\le$) and demand ($\ge$) limits.
   - **Blending / Allocation Problems:** Mix ingredients or invest funds across options to optimize return or minimize cost under ratio/budget constraints.

3. **Mathematical Formulation (Turning a Word Problem into Equations):**
   - Step 1: Identify and name the decision variables ($x, y$).
   - Step 2: Write the objective function $Z = ax + by$ and note whether to **Maximize** or **Minimize**.
   - Step 3: Translate every sentence containing words like *"at most"*, *"maximum available"*, *"cannot exceed"* into $\le$, and *"at least"*, *"minimum required"*, *"no fewer than"* into $\ge$.
   - Step 4: Always append the non-negativity restrictions $x \ge 0, y \ge 0$.

4. **Feasible, Infeasible, Bounded, and Unbounded Regions:**
   - **Feasible Solution:** Any point $(x, y)$ that satisfies **all** constraints simultaneously (including $x \ge 0, y \ge 0$).
   - **Infeasible Solution:** Any point that violates at least one constraint.
   - **Feasible Region:** The shaded common region determined by all constraints together. It is always a **convex polygon** (possibly unbounded): if two points lie in the region, the entire straight line segment joining them also lies in it.
   - **Infeasible Region (Infeasible LPP):** When the constraints contradict each other and share **no common point** (empty feasible region), there is **no solution**!
   - **Bounded Feasible Region:** Can be completely enclosed inside a large circle of finite radius.
   - **Unbounded Feasible Region:** Extends infinitely far in at least one direction and cannot be enclosed in any circle.
   - **Optimal Feasible Solution (Optimal Solution):** A feasible point $(x^*, y^*)$ at which the objective function $Z$ attains its best (maximum or minimum) value.
   - **Basic Feasible Solution (BFS):** Every **corner point (vertex)** of the feasible region!

5. **Fundamental Theorems of LPP (Corner Point Method):**
   - **Theorem 1 (Existence at a Corner Point):** If the feasible region $R$ is **bounded**, the objective function $Z = ax + by$ has **both a maximum and a minimum** on $R$, and each occurs at a **corner point** of $R$. (More generally, if an optimal solution exists at all, at least one optimal solution is a basic feasible solution / corner point!)
   - **Theorem 2 (Unbounded Region Test — Mandatory!):** If the feasible region $R$ is **unbounded**, a maximum or minimum **may or may not exist**! Let $M$ be the largest value and $m$ be the smallest value of $Z$ among the corner points:
     - To check for **Maximum $M$:** Graph the **open** half-plane $ax + by > M$ (dashed line, excluding the boundary!). If it shares **no point** with $R$, then $M$ **is** the maximum. If it overlaps $R$ (even one point!), then **no maximum exists**.
     - To check for **Minimum $m$:** Graph the **open** half-plane $ax + by < m$ (dashed line). If it shares **no point** with $R$, then $m$ **is** the minimum. If it overlaps $R$, then **no minimum exists**.

6. **Step-by-Step Graphical Method (Up to 3 Non-Trivial Constraints):**
   - **Step 1:** Replace each inequality by an equality ($=$) and draw the boundary line using its $x$-intercept $(c/a, 0)$ and $y$-intercept $(0, c/b)$.
   - **Step 2:** Pick a test point **not** on the line (usually $(0, 0)$ if $c \neq 0$; or $(1, 0)$ if the line passes through the origin!). Shade the side where the inequality holds **true**.
   - **Step 3:** Find the common intersection region $R$ of all half-planes (with $x \ge 0, y \ge 0$). Note whether $R$ is bounded or unbounded.
   - **Step 4:** Compute the exact coordinates of every **corner point** by solving pairs of active boundary lines simultaneously.
   - **Step 5:** Evaluate $Z = ax + by$ at every corner point.
   - **Step 6:** If $R$ is bounded, directly read off Max / Min. If $R$ is unbounded, **perform the open half-plane test**!
   - **Multiple Optimal Solutions:** If two **adjacent** corner points $P$ and $Q$ give the same optimal value $Z_{\text{opt}}$, then **every point on the line segment $PQ$** is also an optimal solution (infinitely many optimal solutions!).

#### Formulas, Symbols & Conditions
- Standard 2-variable LPP:
  $$\text{Optimize } Z = ax + by \quad \text{subject to } c_i x + d_i y \; (\le, =, \ge) \; e_i, \;\; x \ge 0, \; y \ge 0$$
- Intercept form of a constraint line $cx + dy = e$ ($c, d, e \neq 0$): $\frac{x}{e/c} + \frac{y}{e/d} = 1$, crossing axes at $(e/c, 0)$ and $(0, e/d)$.
- Slope of iso-profit / iso-cost line $Z = ax + by$: $m_{\text{obj}} = -\frac{a}{b}$ (when $b \neq 0$). Shifting the line parallel to itself keeps the slope fixed; moving in the direction of $(a, b)$ increases $Z$.
- Redundant constraint: A constraint whose boundary does not shrink or touch the interior of the feasible region formed by the other constraints (removing it does not change the feasible region).
- Note on strict inequalities ($<$ or $>$): Standard LPP uses non-strict inequalities ($\le$ or $\ge$) so the boundary belongs to the feasible region and corner points exist.

#### Common Mistakes & Traps
- **Trap 1:** Stopping at corner points on an **unbounded** region and declaring the smallest/largest value as the answer without running the open half-plane check! **Fix:** Always test $ax + by > M$ (for Max) or $ax + by < m$ (for Min) — or test a far-away feasible point like $(100, 100)$!
- **Trap 2:** Forgetting the **line-through-origin test point rule**. **Fix:** For $x \le y$ (line $x - y = 0$), $(0, 0)$ lies **on** the line, so it cannot tell you which side to shade! Pick $(1, 0)$ instead: $1 \le 0$ is false, so shade the side containing $(0, 1)$.
- **Trap 3:** Including a line-intersection point that violates another constraint! **Fix:** Every candidate corner point **must** be plugged back into **every single constraint** (including $x \ge 0, y \ge 0$) before evaluating $Z$.
- **Trap 4:** Thinking "if two corners give the same maximum $M$, there are only $2$ optimal solutions." **Fix:** By convexity, **all infinitely many points** along the connecting boundary segment give $Z = M$!
- **Trap 5:** Mixing up *"at least"* ($\ge$) and *"at most"* ($\le$) during word-problem formulation. **Fix:** *"At least $10$"* means $10$ or more ($\ge 10$); *"at most $10$"* means $10$ or less ($\le 10$).

#### AMUEEE Speed Shortcuts
- **MCQs asking "which point is in the solution set?":** Do NOT draw the graph! Just plug options `(a)` through `(d)` straight into each inequality and stop the instant a single inequality fails (takes $< 15$ seconds!).
- **Fast unbounded Max/Min check:** If all constraints are $\ge$ with positive coefficients and $x, y \ge 0$, the feasible region is unbounded toward $(+\infty, +\infty)$. Then if $a > 0, b > 0$ in $Z = ax + by$, **no maximum exists**, while a **minimum always exists** at a corner point!
- **Fast intersection test:** You don't need to plot to exact scale! Solve every pair of boundary lines algebraically, discard any point failing **any** inequality, and evaluate $Z$ at the surviving vertices (checking boundedness via extreme axes intercepts or direction rays).
- **Duplicate-objective trap:** If $Z = ax + by$ is parallel to an active boundary edge (same slope $-\frac{a}{b}$), expect **multiple (infinitely many) optimal solutions** along that edge—or verify both endpoint vertices!
- **Convexity quick filter:** A feasible region in LPP is **always convex** (never L-shaped, star-shaped, or disconnected into two islands!).

---

### Solved Examples (Topic 10.1)

#### Example 1 (Basic)
**Question:** A furniture dealer sells only tables and chairs. He has ₹50,000 to invest and storage space for at most $60$ pieces. A table costs ₹2,500 and a chair costs ₹500. He makes a profit of ₹250 per table and ₹75 per chair. Formulate the LPP to maximize profit.
**Solution:**
- Step 1: Let $x =$ number of tables and $y =$ number of chairs bought.
- Step 2: Objective function (total profit in ₹): Maximize $Z = 250x + 75y$.
- Step 3: Investment constraint: $2500x + 500y \le 50000$, which simplifies (dividing by $500$) to $5x + y \le 100$.
- Step 4: Storage constraint: $x + y \le 60$.
- Step 5: Non-negativity: $x \ge 0, y \ge 0$.

#### Example 2 (Foundation)
**Question:** Maximize $Z = 3x + 4y$ subject to $x + y \le 4$, $x \ge 0$, $y \ge 0$.
**Solution:**
- Step 1: The line $x + y = 4$ cuts the axes at $(4, 0)$ and $(0, 4)$. Testing $(0, 0)$: $0 + 0 \le 4$ is true, so shade toward the origin.
- Step 2: The feasible region is a **bounded triangle** with corner points $O(0, 0)$, $A(4, 0)$, and $B(0, 4)$.
- Step 3: Evaluate $Z = 3x + 4y$: at $(0, 0)$, $Z = 0$; at $(4, 0)$, $Z = 12$; at $(0, 4)$, $Z = 16$.
- Step 4: Maximum value is $Z = 16$ at $(0, 4)$.

#### Example 3 (Application)
**Question:** Minimize $Z = -3x + 4y$ subject to $x + 2y \le 8$, $3x + 2y \le 12$, $x \ge 0$, $y \ge 0$.
**Solution:**
- Step 1: Intercepts: $x + 2y = 8$ gives $(8, 0), (0, 4)$; $3x + 2y = 12$ gives $(4, 0), (0, 6)$.
- Step 2: Subtract the two equations: $2x = 4 \implies x = 2$, and $2y = 6 \implies y = 3$. Intersection is $B(2, 3)$.
- Step 3: The bounded feasible region has corner points $(0, 0)$, $(4, 0)$, $(2, 3)$, and $(0, 4)$.
- Step 4: Evaluate $Z = -3x + 4y$: at $(0, 0) \to 0$; at $(4, 0) \to -12$; at $(2, 3) \to 6$; at $(0, 4) \to 16$.
- Step 5: Minimum value is $Z = -12$ at $(4, 0)$.

#### Example 4 (Intermediate)
**Question:** Minimize $Z = x + y$ subject to $2x + y \ge 6$, $x + 2y \ge 6$, $x \ge 0$, $y \ge 0$, and verify whether a minimum exists even though the region is unbounded.
**Solution:**
- Step 1: Both lines shade **away** from the origin, so the feasible region is **unbounded** in the first quadrant.
- Step 2: Intersection of $2x + y = 6$ and $x + 2y = 6$ gives $x = 2, y = 2$, i.e., $(2, 2)$.
- Step 3: Corner points are $(0, 6)$, $(2, 2)$, and $(6, 0)$.
- Step 4: Evaluate $Z = x + y$: at $(0, 6) \to 6$; at $(2, 2) \to 4$; at $(6, 0) \to 6$. Smallest corner value is $m = 4$.
- Step 5: **Unbounded check:** Draw the open half-plane $x + y < 4$ (passes through $(4, 0)$ and $(0, 4)$, strictly below $(2, 2)$). It shares **no point** with the feasible region (since adding $2x + y \ge 6$ and $x + 2y \ge 6$ gives $3(x + y) \ge 12 \implies x + y \ge 4$ everywhere!). Therefore, the minimum value $Z = 4$ **exists** at $(2, 2)$. (Note: no **maximum** exists since $x, y$ can grow arbitrarily large.)

#### Example 5 (AMUEEE Entrance Level)
**Question:** Maximize $Z = 5x + 4y$ subject to the three non-trivial constraints $x + 2y \le 10$, $x + y \le 6$, $3x + y \le 12$, and $x \ge 0, y \ge 0$.
**Solution:**
- Step 1: Find intercepts: $L_1: x+2y=10$ at $(10,0),(0,5)$; $L_2: x+y=6$ at $(6,0),(0,6)$; $L_3: 3x+y=12$ at $(4,0),(0,12)$.
- Step 2: Pairwise intersections inside the feasible region:
  - $L_1 \cap L_2$: $y = 4, x = 2 \to (2, 4)$. Check $L_3$: $3(2)+4 = 10 \le 12$ (valid!).
  - $L_2 \cap L_3$: $2x = 6 \implies x = 3, y = 3 \to (3, 3)$. Check $L_1$: $3+6 = 9 \le 10$ (valid!).
  - $L_1 \cap L_3$: $5x = 14 \implies x = 2.8, y = 3.6$. Check $L_2$: $2.8+3.6 = 6.4 \not\le 6$ (discard!).
- Step 3: Bounded polygon corner points: $(0, 0)$, $(4, 0)$, $(3, 3)$, $(2, 4)$, and $(0, 5)$.
- Step 4: Evaluate $Z = 5x + 4y$: $(0, 0) \to 0$; $(4, 0) \to 20$; $(3, 3) \to 27$; $(2, 4) \to 26$; $(0, 5) \to 20$.
- Step 5: Maximum value is $Z = 27$ at $(3, 3)$.

---

### "Try These" Questions (Topic 10.1)

1. **[AMUEEE 2015]** The region represented by the inequation system $x, y \ge 0$, $y \le 6$, $x + y \le 3$ is
a) unbounded in first quadrant
b) unbounded in first and second quadrants
c) bounded in first quadrant
d) None of the above

2. **[AMUEEE 2016]** An $n$-tuple $(x_1, x_2, x_3, \ldots, x_n)$ which satisfies all the constraints of a linear programming problem and for which the objective function is maximum (compared to all $n$-tuples which satisfy all the constraints) is called
a) a solution
b) a feasible solution
c) an optimal solution
d) an actual solution

3. **[AMUEEE 2017]** The most correct statement is
a) Some optimal solution of a linear programming problem (LPP) is also a feasible solution of LPP
b) Some optimal solution of a LPP is also a basic feasible solution of LPP
c) No optimal solution of a LPP is a basic feasible solution of LPP
d) No basic feasible solution is an optimal solution of LPP

4. **[AMUEEE 2021]** Which of the following points is in the solution set of constraints $x + 2y \ge 11$, $3x + 4y \le 30$, $2x + 5y \le 30$, $x \ge 0$, $y \ge 0$ of an LPP?
a) $(3, 4)$
b) $(4, 3)$
c) $(2, 3)$
d) $(3, 2)$

5. **[AMUEEE 2024]** The maximum value of $P = 5x + 7y$ subject to the constraints $3x + 2y \le 12$, $2x + 3y \le 13$, $x \ge 0$, $y \ge 0$ is:
a) $\frac{91}{3}$
b) $31$
c) $91$
d) $20$

6. **[Practice Question]** The objective function of a Linear Programming Problem is always:
a) a quadratic expression in decision variables
b) a linear function to be maximized or minimized
c) a system of inequalities
d) a constant number independent of $x$ and $y$

7. **[Practice Question]** The maximum value of $Z = 5x + 3y$ subject to $x + y \le 6$, $x \ge 0$, $y \ge 0$ is:
a) $18$
b) $24$
c) $30$
d) $48$

8. **[Practice Question]** For a bounded feasible region, the optimal value (maximum or minimum) of the objective function $Z = ax + by$ always occurs at:
a) the interior centroid of the feasible region
b) a corner point (vertex) of the feasible region
c) the origin $(0, 0)$ only
d) a point outside the feasible region

9. **[Practice Question]** The feasible region of any Linear Programming Problem is always a:
a) concave polygon
b) circle
c) convex set
d) disconnected pair of triangles

10. **[Practice Question]** Maximize $Z = 3x + 2y$ subject to $2x + y \le 8$, $x + y \le 5$, $x \ge 0$, $y \ge 0$. The maximum value is:
a) $10$
b) $12$
c) $13$
d) $15$

11. **[Practice Question]** In an unbounded feasible region, if $M$ is the largest value of $Z = ax + by$ among all corner points, then $M$ is the **true** maximum if and only if the open half-plane $ax + by > M$ has:
a) at least one point in common with the feasible region
b) infinitely many points in common with the feasible region
c) no point in common with the feasible region
d) the origin $(0, 0)$ inside it

12. **[Practice Question]** Minimize $Z = 2x + 5y$ subject to $x + 2y \ge 10$, $x + y \ge 6$, $x \ge 0$, $y \ge 0$. The minimum value is:
a) $30$
b) $24$
c) $20$
d) $12$

13. **[Practice Question]** If the maximum value of $Z = 7x + 4y$ is sought over the rectangle $0 \le x \le 3$, $0 \le y \le 4$, it is attained at:
a) $(0, 4)$
b) $(3, 0)$
c) $(3, 4)$
d) $(0, 0)$

14. **[Practice Question]** The corner points of a bounded feasible region are $(0, 0)$, $(2, 0)$, $(0, 3)$, and $(3, 5/2)$. Which constraint among the following is violated by $(0, 3)$?
a) $x + 2y \le 6$
b) $x + y \le 4$
c) $2x + y \le 2$
d) $x \ge 0$

15. **[Practice Question]** Maximize $Z = 5x + 3y$ subject to $3x + 5y \le 15$, $5x + 2y \le 10$, $x \ge 0$, $y \ge 0$. The maximum value of $Z$ is:
a) $10$
b) $9$
c) $\frac{235}{19}$
d) $\frac{190}{19}$

#### Answer Key (Topic 10.1)
1. c
2. c
3. b
4. a
5. b
6. b
7. c
8. b
9. c
10. c
11. c
12. c
13. c
14. c
15. c

#### Step-by-Step Solutions (Topic 10.1)
1. **c:** Since $x \ge 0, y \ge 0$, we stay in the first quadrant. The condition $x + y \le 3$ forces $y \le 3$ (making $y \le 6$ redundant), enclosing the triangle with vertices $(0, 0), (3, 0), (0, 3)$, which is **bounded** in the first quadrant.
2. **c:** A point satisfying all constraints is a feasible solution; the feasible solution that maximizes (or minimizes) the objective function is called an **optimal solution**.
3. **b:** By the Fundamental Theorem of LPP, if an optimal solution exists, at least one optimal solution occurs at a corner point (a **basic feasible solution**). While every optimal solution is feasible, statement (b) precisely captures the corner-point property.
4. **a:** Test $(3, 4)$: $3 + 2(4) = 11 \ge 11$ (true), $3(3) + 4(4) = 25 \le 30$ (true), $2(3) + 5(4) = 26 \le 30$ (true), $3, 4 \ge 0$ (true). Check the others: $(4, 3)$ gives $4+6 = 10 < 11$; $(2, 3)$ gives $2+6 = 8 < 11$; $(3, 2)$ gives $3+4 = 7 < 11$.
5. **b:** Solving $3x + 2y = 12$ and $2x + 3y = 13$ gives $(x, y) = (2, 3)$. The bounded corner points are $(0, 0) \to 0$, $(4, 0) \to 20$, $(2, 3) \to 10 + 21 = 31$, and $(0, \frac{13}{3}) \to \frac{91}{3} \approx 30.33$. Maximum is $31$.
6. **b:** By definition, the objective function $Z = ax + by$ is a linear function of the decision variables that is either maximized or minimized.
7. **c:** Corner points of $x + y \le 6, x, y \ge 0$ are $(0, 0) \to 0$, $(0, 6) \to 18$, and $(6, 0) \to 30$. Maximum is $30$.
8. **b:** By the Corner Point Theorem, for a bounded feasible region, both maximum and minimum occur at corner points (vertices) of the region.
9. **c:** The intersection of closed half-planes is always a **convex set** (every line segment connecting two feasible points stays entirely inside the region).
10. **c:** Intersection of $2x + y = 8$ and $x + y = 5$ gives $x = 3, y = 2$. Bounded corner points: $(0, 0) \to 0$, $(4, 0) \to 12$, $(3, 2) \to 9 + 4 = 13$, $(0, 5) \to 10$. Maximum is $13$.
11. **c:** For an unbounded region, $M$ is the true maximum iff no feasible point produces $ax + by > M$, meaning the open half-plane $ax + by > M$ has **no point** in common with the feasible region.
12. **c:** Intersection of $x + 2y = 10$ and $x + y = 6$ is $(2, 4)$. Unbounded corner points: $(0, 6) \to 30$, $(2, 4) \to 24$, $(10, 0) \to 20$. Check open half-plane $2x + 5y < 20$: at $(10, 0)$ it equals $20$, and along $x + 2y \ge 10$ we have $2x + 5y = 2(x + 2y) + y \ge 20 + 0 = 20$ everywhere! Thus no point lies in $2x + 5y < 20$, so minimum is $20$.
13. **c:** Corner points: $(0, 0) \to 0$, $(3, 0) \to 21$, $(0, 4) \to 16$, $(3, 4) \to 21 + 16 = 37$. Maximum is attained at $(3, 4)$.
14. **c:** Plug $(0, 3)$ into option (c): $2(0) + 3 = 3 \not\le 2$, so $(0, 3)$ violates $2x + y \le 2$. (It satisfies $0+6 \le 6$, $0+3 \le 4$, and $0 \ge 0$.)
15. **c:** Solve $3x + 5y = 15$ and $5x + 2y = 10$: $19y = 45 \implies y = \frac{45}{19}$, and $x = \frac{20}{19}$. Corner points: $(0, 0) \to 0$, $(0, 3) \to 9$, $(2, 0) \to 10$, and $(\frac{20}{19}, \frac{45}{19}) \to \frac{100 + 135}{19} = \frac{235}{19} \approx 12.37$. Maximum is $\frac{235}{19}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2016]** Given the LPP: Minimize $f = 2x_1 - x_2$ subject to $x_1 \ge 0, x_2 \ge 0$, $x_1 + x_2 \ge 5$, $-x_1 + x_2 \le 1$, $5x_1 + 4x_2 \le 40$. The optimal value is
a) $1$
b) $-1$
c) $2$
d) $-2$

2. **[AMUEEE 2018 / 2026]** The minimum value of $z = 2x_1 + 3x_2$ subject to the constraints $2x_1 + 7x_2 \ge 22$, $x_1 + x_2 \ge 6$, $5x_1 + x_2 \ge 10$ and $x_1, x_2 \ge 0$ is
a) $14$
b) $20$
c) $10$
d) $16$

3. **[AMUEEE 2024]** The minimum value of $Z = 3x + 9y$ subject to the constraints $x + 3y \le 60$, $x + y \ge 10$, $x \le y$, $x \ge 0, y \ge 0$ is:
a) $60$
b) $80$
c) $180$
d) $160$

4. **[AMUEEE Pattern Practice]** The maximum value of $Z = 4x + y$ subject to $x + y \le 50$, $3x + y \le 90$, $x \ge 0$, $y \ge 0$ is:
a) $50$
b) $110$
c) $120$
d) $150$

5. **[AMUEEE Pattern Practice]** The minimum value of $Z = 3x + 2y$ subject to $x + 2y \ge 10$, $3x + y \ge 15$, $x \ge 0$, $y \ge 0$ is:
a) $15$
b) $18$
c) $24$
d) $30$

6. **[AMUEEE Pattern Practice]** Maximize $Z = 4x + 3y$ subject to $2x + y \le 104$, $x + 2y \le 76$, $x \ge 0$, $y \ge 0$. The maximum value is:
a) $208$
b) $114$
c) $224$
d) $240$

7. **[AMUEEE Pattern Practice]** For the LPP: Maximize $Z = 3x + 2y$ subject to $x - y \ge -1$, $x + y \ge 4$, $x \ge 0$, $y \ge 0$, which statement is true?
a) Maximum value is $12$ at $(4, 0)$
b) Maximum value is $\frac{19}{2}$ at $\left(\frac{3}{2}, \frac{5}{2}\right)$
c) No maximum value exists (unbounded above)
d) The feasible region is empty

8. **[AMUEEE Pattern Practice]** Minimize $Z = x + 2y$ subject to $2x + y \ge 3$, $x + 2y \ge 6$, $x \ge 0$, $y \ge 0$. The minimum value is achieved at:
a) $(0, 3)$ only
b) $(6, 0)$ only
c) every point on the line segment joining $(0, 3)$ and $(6, 0)$
d) no point (no minimum exists)

9. **[AMUEEE Pattern Practice]** Maximize $Z = 2x + 4y$ subject to $x + 2y \le 12$, $2x + y \le 12$, $5x + 4y \ge 20$, $x \ge 0$, $y \ge 0$. The number of optimal solutions is:
a) zero
b) exactly one
c) exactly two
d) infinitely many

10. **[AMUEEE Pattern Practice]** A dietitian mixes two foods $F_1$ (cost ₹50/kg) and $F_2$ (cost ₹70/kg). Each kg of $F_1$ supplies $1$ unit of vitamin A and $2$ units of vitamin C; each kg of $F_2$ supplies $2$ units of vitamin A and $1$ unit of vitamin C. At least $8$ units of vitamin A and $10$ units of vitamin C are required. The minimum cost is:
a) ₹340
b) ₹400
c) ₹700
d) ₹320

11. **[AMUEEE Pattern Practice]** Consider the LPP: Maximize $Z = 3x + 2y$ subject to $x + y \le 2$, $x + y \ge 6$, $x \ge 0$, $y \ge 0$. This problem has:
a) a unique optimal solution
b) infinitely many optimal solutions
c) no feasible solution (infeasible LPP)
d) an unbounded feasible region

12. **[AMUEEE Pattern Practice]** Maximize $Z = 6x + 5y$ subject to $x + y \le 8$, $2x + y \le 12$, $y \le 5$, $x \ge 0$, $y \ge 0$. The maximum value is:
a) $43$
b) $44$
c) $36$
d) $48$

13. **[AMUEEE Pattern Practice]** Minimize $Z = 5x + 4y$ subject to $x + 2y \ge 10$, $x + y \ge 7$, $3x + y \ge 11$, $x \ge 0$, $y \ge 0$. The minimum value is:
a) $32$
b) $30$
c) $44$
d) $50$

14. **[AMUEEE Pattern Practice]** Maximize $Z = x - 2y$ subject to $x + y \le 4$, $x + 2y \le 6$, $x \ge 0$, $y \ge 0$. The maximum value is attained at:
a) $(0, 3)$
b) $(2, 2)$
c) $(4, 0)$
d) $(0, 0)$

15. **[AMUEEE Pattern Practice]** Minimize $Z = 3x + 5y$ subject to $x + 2y \ge 12$, $2x + y \ge 12$, $x + y \le 10$, $x \ge 0$, $y \ge 0$. The minimum value is:
a) $34$
b) $32$
c) $46$
d) $24$

16. **[AMUEEE Pattern Practice]** A workshop makes items A and B with profits ₹30 and ₹20 respectively. Making an item A needs $2$ hr cutting and $1$ hr finishing; item B needs $1$ hr cutting and $2$ hr finishing. Available time is $10$ hr cutting and $8$ hr finishing. The maximum profit is:
a) ₹120
b) ₹150
c) ₹160
d) ₹180

17. **[AMUEEE Pattern Practice]** Minimize $Z = 2x + 5y$ subject to $x + 2y \le 10$, $3x + y \le 15$, $x + y \ge 4$, $x \ge 0$, $y \ge 0$. The minimum value is:
a) $10$
b) $8$
c) $20$
d) $23$

18. **[AMUEEE Pattern Practice]** Maximize $Z = 5x + 3y$ subject to $x + y \le 6$, $2x + y \le 10$, $y \le 4$, $x \ge 0$, $y \ge 0$. The maximum value is:
a) $25$
b) $22$
c) $26$
d) $28$

19. **[AMUEEE Pattern Practice]** Minimize $Z = 2x + 4y$ subject to $x + 2y \ge 10$, $x + y \le 8$, $x \ge 0$, $y \ge 0$. The minimum value is:
a) $16$
b) $20$
c) $24$
d) $32$

20. **[AMUEEE Pattern Practice]** Minimize $Z = 4x + 3y$ subject to $x + y \ge 6$, $x + y \le 12$, $x \le 4$, $x \ge 0$, $y \ge 0$. The minimum value is:
a) $18$
b) $22$
c) $24$
d) $36$

21. **[Practice Question]** The corner points of a bounded feasible region are $(0, 0)$, $(0, 20)$, $(20, 10)$, and $(30, 0)$. For $Z = 3x + 2y$, the maximum value occurs at:
a) $(0, 20)$
b) $(20, 10)$
c) $(30, 0)$
d) $(0, 0)$

22. **[Practice Question]** Which inequality corresponds to the phrase "the total number of hours of machine A ($2$ hr per unit of $x$, $3$ hr per unit of $y$) cannot exceed $18$ hours"?
a) $2x + 3y \ge 18$
b) $2x + 3y \le 18$
c) $3x + 2y \le 18$
d) $2x + 3y = 18$

23. **[Practice Question]** In the graphical method, to decide which side of the line $2x - 3y = 0$ satisfies $2x - 3y \ge 0$, which test point is valid?
a) $(0, 0)$
b) $(3, 2)$
c) $(1, 0)$
d) $(-3, -2)$

24. **[Practice Question]** Which of the following is NOT a linear constraint?
a) $3x - 5y \le 10$
b) $x \ge 4$
c) $xy \le 12$
d) $x + y = 7$

25. **[Practice Question]** The non-negativity constraints $x \ge 0, y \ge 0$ restrict the feasible region to which quadrant?
a) First quadrant
b) Second quadrant
c) Third quadrant
d) Fourth quadrant

26. **[Practice Question]** Maximize $Z = 25x + 15y$ subject to $2x + y \le 60$, $x + y \le 40$, $x \ge 0$, $y \ge 0$. The maximum value is:
a) $600$
b) $750$
c) $800$
d) $900$

27. **[Practice Question]** Maximize $Z = 3x + 5y$ subject to $x + y \le 8$, $x + 2y \le 10$, $x \le 6$, $x \ge 0$, $y \ge 0$. The maximum value is:
a) $25$
b) $28$
c) $30$
d) $18$

28. **[Practice Question]** Minimize $Z = x + y$ subject to $x + 2y \le 12$, $2x + y \le 12$, $x + y \ge 5$, $x \ge 0$, $y \ge 0$. The minimum value is:
a) $5$
b) $6$
c) $8$
d) $4$

29. **[Practice Question]** Maximize $Z = 4x + 5y$ subject to $x + y \le 10$, $x \le 7$, $y \le 6$, $x \ge 0$, $y \ge 0$. The maximum value is:
a) $43$
b) $46$
c) $50$
d) $40$

30. **[Practice Question]** Minimize $Z = 5x + 4y$ subject to $2x + y \ge 8$, $x + 2y \ge 7$, $x \ge 0$, $y \ge 0$. The minimum value is:
a) $32$
b) $35$
c) $23$
d) $20$

31. **[Practice Question]** Minimize $Z = 2x - y$ subject to $x + y \le 6$, $x + y \ge 3$, $x \ge 0$, $y \ge 0$. The minimum value is:
a) $-3$
b) $-6$
c) $6$
d) $0$

32. **[Practice Question]** Minimize $Z = 60x + 80y$ subject to $x + 3y \ge 12$, $3x + y \ge 12$, $x \ge 0$, $y \ge 0$. The minimum value is:
a) $420$
b) $720$
c) $960$
d) $360$

33. **[Practice Question]** Maximize $Z = 3x + 4y$ subject to $x + 2y \le 10$, $2x + y \le 14$, $x + y \le 8$, $x \ge 0$, $y \ge 0$. The maximum value is:
a) $20$
b) $21$
c) $26$
d) $28$

34. **[Practice Question]** The shaded region bounded by $x \ge 0$, $y \ge 0$, $x \le 5$, and $y \le 4$ has how many corner points?
a) $2$
b) $3$
c) $4$
d) $5$

35. **[Practice Question]** In an LPP, a constraint whose removal does NOT alter the feasible region at all is called a:
a) binding constraint
b) redundant constraint
c) tight constraint
d) non-negativity constraint

36. **[Practice Question]** Which point is NOT feasible for the constraints $x + y \le 8$, $2x - y \ge 0$, $x \ge 0$, $y \ge 0$?
a) $(3, 4)$
b) $(2, 4)$
c) $(1, 5)$
d) $(4, 2)$

37. **[Practice Question]** If the objective function $Z = 4x + 6y$ achieves its maximum at the two adjacent corners $(0, 4)$ and $(3, 2)$, what is the value of $Z$ at the midpoint $\left(\frac{3}{2}, 3\right)$?
a) $12$
b) $18$
c) $24$
d) $30$

38. **[Practice Question]** The constraints $x \ge 2$ and $y \ge 3$ together define a feasible region that is:
a) bounded
b) unbounded
c) empty (infeasible)
d) a single point

39. **[Practice Question]** For a manufacturing problem with profit $Z = 50x + 40y$, if the constraint line $5x + 4y = 200$ forms the outer upper boundary edge of a bounded feasible region, then the iso-profit line is:
a) perpendicular to $5x + 4y = 200$
b) parallel to $5x + 4y = 200$, giving multiple optimal solutions
c) intersecting the origin only
d) unable to achieve any maximum

40. **[Practice Question]** In an LPP with feasible region having corner points $(1, 5)$, $(4, 2)$, $(6, 0)$, and $(0, 8)$, the minimum value of $Z = 3x + 2y$ is attained at:
a) $(1, 5)$
b) $(4, 2)$
c) $(6, 0)$
d) $(0, 8)$

### Answer Key (Unit-End Practice Set)
1. a
2. a
3. a
4. c
5. b
6. c
7. c
8. c
9. d
10. a
11. c
12. b
13. b
14. c
15. b
16. c
17. b
18. c
19. b
20. a
21. c
22. b
23. c
24. c
25. a
26. c
27. b
28. a
29. b
30. c
31. b
32. a
33. c
34. c
35. b
36. c
37. c
38. b
39. b
40. a

### Detailed Explanations (Unit-End Practice Set)
1. **a:** Find vertices of the bounded polygon given by $x_1, x_2 \ge 0$, $x_1 + x_2 \ge 5$, $-x_1 + x_2 \le 1$, $5x_1 + 4x_2 \le 40$:
   - $(x_1 + x_2 = 5) \cap (-x_1 + x_2 = 1) \implies (2, 3)$, giving $f = 2(2) - 3 = 1$.
   - $(-x_1 + x_2 = 1) \cap (5x_1 + 4x_2 = 40) \implies (4, 5)$, giving $f = 8 - 5 = 3$.
   - On $x_2 = 0$: $(5, 0) \to 10$ and $(8, 0) \to 16$.
   The minimum value is $1$ at $(2, 3)$.
2. **a:** Corner points of the unbounded region $2x_1 + 7x_2 \ge 22$, $x_1 + x_2 \ge 6$, $5x_1 + x_2 \ge 10$, $x_1, x_2 \ge 0$: $(11, 0) \to 22$, $(4, 2) \to 14$, $(1, 5) \to 17$, $(0, 10) \to 30$. Since the open half-plane $2x_1 + 3x_2 < 14$ does not intersect the feasible region (all constraints have positive coefficients and $\ge$ signs), the minimum is $14$ at $(4, 2)$.
3. **a:** The bounded quadrilateral has vertices $(0, 10)$, $(0, 20)$, $(5, 5)$ (intersection of $x = y$ and $x + y = 10$), and $(15, 15)$ (intersection of $x = y$ and $x + 3y = 60$). Values of $Z = 3x + 9y$: $(0, 10) \to 90$, $(0, 20) \to 180$, $(5, 5) \to 60$, $(15, 15) \to 180$. Minimum is $60$.
4. **c:** Intersection of $x + y = 50$ and $3x + y = 90$ is $(20, 30)$. Bounded corner points: $(0, 0) \to 0$, $(0, 50) \to 50$, $(20, 30) \to 110$, $(30, 0) \to 120$. Maximum is $120$ at $(30, 0)$.
5. **b:** Intersection of $x + 2y = 10$ and $3x + y = 15$ is $(4, 3)$. Unbounded corner points: $(0, 15) \to 30$, $(4, 3) \to 18$, $(10, 0) \to 30$. The open half-plane $3x + 2y < 18$ has no point in the feasible region because $3x + 2y = \frac{3}{5}(x + 2y) + \frac{4}{5}(3x + y) \ge \frac{3}{5}(10) + \frac{4}{5}(15) = 18$ for every feasible point. Hence the minimum is $18$.
6. **c:** Solving $2x + y = 104$ and $x + 2y = 76$ gives $x = 44, y = 16$. Bounded corner points: $(0, 0) \to 0$, $(0, 38) \to 114$, $(44, 16) \to 176 + 48 = 224$, $(52, 0) \to 208$. Maximum is $224$.
7. **c:** The region is unbounded toward $(+\infty, +\infty)$ (for instance, $(100, 100)$ satisfies $100 - 100 = 0 \ge -1$ and $100 + 100 = 200 \ge 4$). Hence $Z = 3x + 2y$ can grow arbitrarily large, so **no maximum value exists**.
8. **c:** Note $2x + y = 3$ lies below $x + 2y = 6$ for $x \ge 0$ except at $(0, 3)$, so the active boundary is the segment between $(0, 3)$ and $(6, 0)$ along $x + 2y = 6$. Both $(0, 3)$ and $(6, 0)$ give $Z = 6$, and $Z = x + 2y$ is identical to the boundary line! Therefore every point on that segment (and indeed the entire line $x + 2y = 6$ in the first quadrant) attains the minimum $6$.
9. **d:** Intersection of $x + 2y = 12$ and $2x + y = 12$ is $(4, 4)$. Bounded corner points: $(0, 5) \to 20$, $(4, 0) \to 8$, $(6, 0) \to 12$, $(0, 6) \to 24$, and $(4, 4) \to 24$. Two adjacent corners $(0, 6)$ and $(4, 4)$ share the maximum $24$, so there are **infinitely many** optimal solutions along the edge joining them.
10. **a:** Formulate: Minimize $Z = 50x + 70y$ subject to $x + 2y \ge 8$, $2x + y \ge 10$, $x, y \ge 0$. Intersection is $(4, 2)$. Unbounded corner points: $(0, 10) \to 700$, $(4, 2) \to 200 + 140 = 340$, $(8, 0) \to 400$. The open half-plane $50x + 70y < 340$ does not meet the feasible region, so minimum cost is ₹340.
11. **c:** No point $(x, y)$ can satisfy both $x + y \le 2$ and $x + y \ge 6$ simultaneously. Hence the feasible region is empty (**infeasible LPP**).
12. **b:** Bounded corner points: $(0, 0) \to 0$, $(0, 5) \to 25$, $(3, 5) \to 43$, $(4, 4) \to 24 + 20 = 44$, and $(6, 0) \to 36$. Maximum is $44$ at $(4, 4)$.
13. **b:** Unbounded corner points: $(0, 11) \to 44$, $(2, 5) \to 10 + 20 = 30$, $(4, 3) \to 20 + 12 = 32$, $(10, 0) \to 50$. Checking the open half-plane $5x + 4y < 30$: it crosses $(6, 0)$ and $(0, 7.5)$, lying strictly below all three boundary segments in the first quadrant, so no overlap occurs. Minimum is $30$ at $(2, 5)$.
14. **c:** Bounded corner points: $(0, 0) \to 0$, $(0, 3) \to -6$, $(2, 2) \to -2$, $(4, 0) \to 4$. Maximum value $4$ is attained at $(4, 0)$.
15. **b:** Bounded triangle with corner points $(2, 8) \to 46$, $(4, 4) \to 12 + 20 = 32$, and $(8, 2) \to 34$. Minimum is $32$ at $(4, 4)$.
16. **c:** Maximize $Z = 30x + 20y$ subject to $2x + y \le 10$, $x + 2y \le 8$, $x, y \ge 0$. Intersection is $(4, 2)$. Bounded corner points: $(0, 0) \to 0$, $(0, 4) \to 80$, $(4, 2) \to 120 + 40 = 160$, $(5, 0) \to 150$. Maximum profit is ₹160.
17. **b:** Bounded corner points: $(0, 4) \to 20$, $(0, 5) \to 25$, $(4, 0) \to 8$, $(4, 3) \to 23$, $(5, 0) \to 10$. Minimum value is $8$ at $(4, 0)$.
18. **c:** Bounded corner points: $(0, 0) \to 0$, $(0, 4) \to 12$, $(2, 4) \to 22$, $(4, 2) \to 20 + 6 = 26$, $(5, 0) \to 25$. Maximum is $26$ at $(4, 2)$.
19. **b:** Bounded triangle with vertices $(0, 5)$, $(0, 8)$, and $(6, 2)$. Values of $Z = 2x + 4y$: $(0, 5) \to 20$, $(0, 8) \to 32$, $(6, 2) \to 20$. Minimum value is $20$.
20. **a:** Bounded corner points: $(0, 6) \to 18$, $(0, 12) \to 36$, $(4, 2) \to 22$, $(4, 8) \to 40$. Minimum is $18$ at $(0, 6)$.
21. **c:** Evaluate $Z = 3x + 2y$: $(0, 0) \to 0$, $(0, 20) \to 40$, $(20, 10) \to 80$, $(30, 0) \to 90$. Maximum is at $(30, 0)$.
22. **b:** *"Cannot exceed $18$"* means less than or equal to $18$, so $2x + 3y \le 18$.
23. **c:** The points $(0, 0)$, $(3, 2)$, and $(-3, -2)$ all lie **on** the line $2x - 3y = 0$, so they cannot decide the side. Point $(1, 0)$ does not lie on the line ($2(1) - 0 = 2 \neq 0$), making it valid.
24. **c:** The product term $xy$ is nonlinear (degree $2$), so $xy \le 12$ is not a linear constraint.
25. **a:** Points with both $x \ge 0$ and $y \ge 0$ lie exclusively in the **first quadrant** (including the positive axes and origin).
26. **c:** Intersection of $2x + y = 60$ and $x + y = 40$ is $(20, 20)$. Bounded corner points: $(0, 0) \to 0$, $(0, 40) \to 600$, $(20, 20) \to 500 + 300 = 800$, $(30, 0) \to 750$. Maximum is $800$.
27. **b:** Intersection of $x + 2y = 10$ and $x = 6$ is $(6, 2)$ (which satisfies $6 + 2 = 8 \le 8$). Bounded corner points: $(0, 0) \to 0$, $(0, 5) \to 25$, $(6, 0) \to 18$, $(6, 2) \to 18 + 10 = 28$. Maximum is $28$.
28. **a:** Bounded corner points: $(0, 5) \to 5$, $(0, 6) \to 6$, $(4, 4) \to 8$, $(5, 0) \to 5$, $(6, 0) \to 6$. Minimum is $5$.
29. **b:** Bounded corner points: $(0, 0) \to 0$, $(0, 6) \to 30$, $(4, 6) \to 16 + 30 = 46$, $(7, 3) \to 43$, $(7, 0) \to 28$. Maximum is $46$ at $(4, 6)$.
30. **c:** Intersection of $2x + y = 8$ and $x + 2y = 7$ is $(3, 2)$. Unbounded corner points: $(0, 8) \to 32$, $(3, 2) \to 15 + 8 = 23$, $(7, 0) \to 35$. Open half-plane $5x + 4y < 23$ does not meet the feasible region, so minimum is $23$.
31. **b:** Bounded corner points: $(0, 3) \to -3$, $(0, 6) \to -6$, $(3, 0) \to 6$, $(6, 0) \to 12$. Minimum value is $-6$ at $(0, 6)$.
32. **a:** Intersection of $x + 3y = 12$ and $3x + y = 12$ is $(3, 3)$. Unbounded corner points: $(0, 12) \to 960$, $(3, 3) \to 180 + 240 = 420$, $(12, 0) \to 720$. Open half-plane $60x + 80y < 420$ does not intersect the region, so minimum is $420$.
33. **c:** Intersection of $x + 2y = 10$ and $2x + y = 14$ is $(6, 2)$ (note $6 + 2 = 8 \le 8$, so $x + y \le 8$ just touches it!). Bounded corner points: $(0, 0) \to 0$, $(0, 5) \to 20$, $(6, 2) \to 18 + 8 = 26$, $(7, 0) \to 21$. Maximum is $26$.
34. **c:** It is a rectangle with the $4$ corner points $(0, 0)$, $(5, 0)$, $(5, 4)$, and $(0, 4)$.
35. **b:** A constraint that does not restrict or touch the interior of the feasible region (removing it leaves the feasible region unchanged) is called a **redundant constraint**.
36. **c:** Check $(1, 5)$ in $2x - y \ge 0$: $2(1) - 5 = -3 \not\ge 0$. All other points satisfy both constraints: $(3, 4) \to 7 \le 8, 2 \ge 0$; $(2, 4) \to 6 \le 8, 0 \ge 0$; $(4, 2) \to 6 \le 8, 6 \ge 0$.
37. **c:** At $(0, 4)$, $Z = 24$; at $(3, 2)$, $Z = 12 + 12 = 24$. By linearity, every point on the connecting segment—including $(\frac{3}{2}, 3)$—gives $Z = 4(\frac{3}{2}) + 6(3) = 6 + 18 = 24$.
38. **b:** The region consists of all points in the upper-right quarter-plane $\{x \ge 2, y \ge 3\}$, which extends to infinity in both $x$ and $y$, so it is **unbounded**.
39. **b:** Both $Z = 50x + 40y$ and $5x + 4y = 200$ have slope $-\frac{5}{4}$, so they are **parallel**. Since this edge forms the outer upper boundary, every point on that edge maximizes $Z$, producing multiple optimal solutions.
40. **a:** Evaluate $Z = 3x + 2y$: $(1, 5) \to 3 + 10 = 13$, $(4, 2) \to 12 + 4 = 16$, $(6, 0) \to 18$, $(0, 8) \to 16$. Minimum value $13$ is attained at $(1, 5)$.
