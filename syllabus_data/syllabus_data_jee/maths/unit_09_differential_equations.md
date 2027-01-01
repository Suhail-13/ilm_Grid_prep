# Unit 9: Differential Equations (Sequence 11 of 14 — Official Unit 09)

*(Prerequisite Note: No prior Class 11 or Class 12 exposure is assumed beyond the basic differentiation rules from Unit 07 and basic integration rules from Unit 08. Every idea in this unit is built step by step directly from simple rate-of-change intuition in plain English.)*

## Complete List of JEE Main Topics in Unit 9

- Ordinary differential equations, their order and degree
- General and particular solutions of a differential equation (and verifying solutions)
- Solution of a differential equation by the method of separation of variables (including reducible-to-separable forms)
- Solution of a homogeneous differential equation
- Solution of a first-order linear differential equation of the type $\frac{dy}{dx} + p(x)y = q(x)$ (and the symmetric type $\frac{dx}{dy} + p(y)x = q(y)$)
- Speed-solving extensions frequently tested in JEE Main: Bernoulli reduction, exact-differential inspection shortcuts, and initial-value / curve applications

*(Note: For a smooth, zero-gap progression from basic calculus to JEE Main level, the official syllabus items are organized into 5 progressive topics: Topic 9.1 through Topic 9.5. In line with the updated official syllabus, formation of differential equations by eliminating arbitrary constants is excluded from exam drill focus; instead, we emphasize reading, classifying, verifying, and solving ordinary differential equations.)*

---

## Topic 9.1: Ordinary Differential Equations — Order, Degree & General vs Particular Solutions

### Full Detailed Explanation

#### Everyday Intuition
In ordinary algebra, an equation like $2x + 3 = 11$ hides an unknown **number** $x$. You solve it and get a number: $x = 4$.

Now imagine you are tracking a moving scooter. You are not told its position directly; instead, the speedometer tells you: *"at every instant, your speed equals twice the time elapsed."* Written in calculus language, that says $\frac{dy}{dx} = 2x$. Here, the unknown is no longer a number—it is an entire **function** (curve) $y(x)$! Such an equation connecting an unknown function $y$ and its derivatives ($\frac{dy}{dx}, \frac{d^2y}{dx^2}, \dots$) is called a **differential equation**.

Notice one subtle thing: if you integrate $\frac{dy}{dx} = 2x$, you get $y = x^2 + C$. Because the derivative of any constant $C$ is $0$, **infinitely many** parallel curves ($y = x^2$, $y = x^2 + 3$, $y = x^2 - 5$, ...) obey the same speed rule! That entire family is the **general solution**. The moment someone pins down a starting point—say *"at $x = 0$, position is $y = 3$"*—the constant locks to $C = 3$, giving one unique curve $y = x^2 + 3$, the **particular solution**.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Anatomy of an Ordinary Differential Equation showing Order, Degree, and General vs Particular Solution curves" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ar-u9t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#64748B"/></marker>
    <marker id="ag-u9t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="233" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Order vs Degree &amp; General Family vs Particular Curve</text>

  <!-- Left panel: Order & Degree anatomy -->
  <rect x="22" y="46" width="318" height="176" rx="8" fill="#64748B" fill-opacity="0.07" stroke="#64748B" stroke-opacity="0.4" stroke-width="1.2"/>
  <text x="181" y="66" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Equation Anatomy Check</text>

  <rect x="38" y="80" width="286" height="44" rx="6" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="181" y="108" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="currentColor">(y&#8243;)&#178;  +  3(y&#8242;)&#8309;  +  y  =  0</text>

  <!-- Highlights -->
  <line x1="100" y1="124" x2="86" y2="146" stroke="#2563EB" stroke-width="1.6" marker-end="url(#ar-u9t1)"/>
  <text x="86" y="160" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">ORDER = 2</text>
  <text x="86" y="173" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Highest derivative is y&#8243;</text>

  <line x1="117" y1="80" x2="117" y2="146" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="117" y1="146" x2="195" y2="146" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="200" y="160" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">DEGREE = 2</text>
  <text x="200" y="173" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Power of y&#8243; (NOT 5!)</text>

  <rect x="38" y="186" width="286" height="26" rx="5" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-opacity="0.5" stroke-width="1"/>
  <text x="181" y="203" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="#DC2626">Degree exists ONLY if polynomial in y&#8242;, y&#8243;, ...</text>

  <!-- Right panel: General vs Particular solution curves -->
  <rect x="358" y="46" width="260" height="176" rx="8" fill="#64748B" fill-opacity="0.07" stroke="#64748B" stroke-opacity="0.4" stroke-width="1.2"/>
  <text x="488" y="66" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Solving y&#8242; = 2x</text>

  <!-- Axes -->
  <line x1="382" y1="168" x2="594" y2="168" stroke="#64748B" stroke-width="1.2" marker-end="url(#ar-u9t1)"/>
  <line x1="488" y1="208" x2="488" y2="78" stroke="#64748B" stroke-width="1.2" marker-end="url(#ar-u9t1)"/>
  <text x="600" y="172" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">x</text>
  <text x="494" y="83" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">y</text>

  <!-- Parabolas y = x^2 + C -->
  <path d="M 418 112 Q 488 260 558 112" fill="none" stroke="#2563EB" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="4,3"/>
  <path d="M 418 90 Q 488 238 558 90" fill="none" stroke="#2563EB" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="4,3"/>
  <path d="M 418 68 Q 488 216 558 68" fill="none" stroke="#0F9D58" stroke-width="2.4"/>

  <!-- Particular point (0, 3) -->
  <circle cx="488" cy="142" r="4" fill="#0F9D58" stroke="#B8860B" stroke-width="1"/>
  <line x1="492" y1="142" x2="540" y2="128" stroke="#0F9D58" stroke-width="1.2" marker-end="url(#ag-u9t1)"/>
  <text x="543" y="127" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">y = x&#178; + 3</text>
  <text x="543" y="138" font-family="system-ui,sans-serif" font-size="8.8" fill="#0F9D58">Particular (C = 3)</text>

  <text x="424" y="198" font-family="system-ui,sans-serif" font-size="9.2" fill="#2563EB">Family: y = x&#178; + C</text>
  <text x="488" y="216" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Dashed = General | Solid = Locked by y(0)=3</text>
</svg>

1. **Ordinary Differential Equation (ODE):**
   - An equation involving an independent variable (usually $x$), a dependent variable (usually $y$), and one or more derivatives of $y$ with respect to $x$ ($y' = \frac{dy}{dx}$, $y'' = \frac{d^2y}{dx^2}$, $y''' = \frac{d^3y}{dx^3}$, ...).
   - It is called **ordinary** because there is only **one** independent variable $x$ (no partial derivatives).

2. **Order of an ODE:**
   - Look at all derivative terms present in the equation.
   - The **order** is simply the order of the **highest derivative** appearing in the equation.
   - Example: $y''' + 5(y')^{10} - y = x^2$. The derivatives present are $y'''$ (3rd order) and $y'$ (1st order). Highest is $3$, so **order $= 3$**.
   - Order is **always** a positive integer ($1, 2, 3, \dots$). Note: even a non-polynomial derivative like $\sin(y'')$ still counts when finding the **order**!

3. **Degree of an ODE (Two Mandatory Checks):**
   - **Check 1 (Clear radicals and fractions in derivatives):** Rewrite the equation so that every derivative ($y', y'', \dots$) has only **non-negative whole-number exponents** (no $\sqrt{y'}$, no $(y'')^{1/3}$, no $\frac{1}{y'}$).
   - **Check 2 (Polynomial test):** Ask: *"After clearing fractions and radicals, is the equation a polynomial in the derivatives $y', y'', y''', \dots$?"*
     - Look for forbidden wrappers around derivatives: $\sin(y')$, $\cos(y'')$, $e^{y'}$, $\log_e(y')$, $\tan^{-1}(y')$, etc.
     - Note that wrappers around $x$ or $y$ alone—such as $\sin x$, $e^y$, or $\log_e y$—are **completely fine**! Only derivatives inside such functions break the polynomial rule.
   - If it **is** a polynomial in the derivatives, the **degree** is the **highest positive integer exponent** of the **highest-order derivative**.
   - If it **cannot** be rewritten as a polynomial in the derivatives, the degree is **not defined**.

4. **General Solution vs Particular Solution:**
   - A **solution** of an ODE is any function $y = f(x)$ (or implicit relation $F(x, y) = 0$) whose substitution makes Left-Hand Side $=$ Right-Hand Side identically over an interval.
   - **General Solution:** Contains a number of independent **arbitrary constants** equal to the **order** of the ODE.
     - A 1st-order ODE has $1$ arbitrary constant ($C$).
     - A 2nd-order ODE has $2$ arbitrary constants ($C_1, C_2$).
   - **Particular Solution:** Obtained from the general solution by plugging in given values (called **initial conditions**, like $y(x_0) = y_0$) to replace every arbitrary constant with a fixed number. A particular solution has **$0$ arbitrary constants**.

5. **Turning Integral Equations & Limit Expressions into ODEs (Modern JEE Favorite!):**
   - Frequently, JEE hides an ODE inside an integral equation like $f(x) = a + \int_c^x g(t, f(t))\,dt$.
   - Use the Fundamental Theorem of Calculus (Leibniz rule):
     $$\frac{d}{dx}\left(\int_c^x h(t)\,dt\right) = h(x)$$
   - Also plug $x = c$ into the original integral equation to immediately extract the **initial condition** $f(c)$ (since $\int_c^c h(t)\,dt = 0$)!
   - Similarly, a limit of $\frac{0}{0}$ form involving $y(x)$ and $y(t)$ as $t \to x$ yields an ODE via L'Hôpital's rule (differentiating with respect to $t$, treating $x$ as constant).

#### Formulas, Symbols & Conditions
- Standard derivative notations:
$$y' = \frac{dy}{dx}, \qquad y'' = \frac{d^2y}{dx^2}, \qquad y^{(n)} = \frac{d^n y}{dx^n}$$
- Order of an ODE: highest $n$ such that $y^{(n)}$ appears (always an integer $n \ge 1$).
- Degree of an ODE: highest power of $y^{(n)}$ **after** clearing all fractional/negative powers of derivatives, provided the equation is a polynomial in $y', y'', \dots, y^{(n)}$.
- Count of independent arbitrary constants:
  - General solution of an $n$-th order ODE $\implies n$ independent constants.
  - Particular solution of an $n$-th order ODE $\implies 0$ arbitrary constants.
- Leibniz differentiation rule for constant lower limit $c$:
$$\frac{d}{dx}\int_c^x h(t)\,dt = h(x), \qquad \text{with initial condition from setting } x = c: \int_c^c h(t)\,dt = 0$$
- Product & quotient check shortcuts (for verifying solutions rapidly):
$$\frac{d}{dx}(xy) = xy' + y, \qquad \frac{d}{dx}\left(\frac{y}{x}\right) = \frac{xy' - y}{x^2}$$

#### Common Mistakes & Traps
- **Trap 1 (Picking the largest exponent anywhere):** In $(y'')^2 + (y')^5 = 0$, students often pick degree $5$. Wrong! Degree is the exponent of the **highest-order derivative** ($y''$), so degree $= 2$.
- **Trap 2 (Forgetting to clear fractional powers before reading degree):** In $\left[1 + (y')^2\right]^{3/2} = y''$, reading degree as $1$ is wrong. Square both sides to get $[1 + (y')^2]^3 = (y'')^2$, so **degree $= 2$**.
- **Trap 3 (Mixing up functions of $y$ with functions of $y'$):** In $y'' + \sin y = 0$, $\sin y$ contains $y$ (NOT a derivative!), so it **is** a polynomial in derivatives $\implies$ order $= 2$, degree $= 1$. Only $\sin(y')$, $e^{y'}$, $\log_e(y'')$, etc. make degree undefined!
- **Trap 4 (Hidden cancellation or redundant constant):** In $y = C_1 e^{x + C_2} = (C_1 e^{C_2})e^x = K e^x$, there is only **1** independent arbitrary constant ($K$), not $2$!
- **Trap 5 (Forgetting the initial value from an integral equation):** When given $6\int_1^x f(t)\,dt = 3xf(x) + x^3 - 4$, always plug $x = 1$ right away to get $f(1) = 1$.

#### JEE Main Speed Shortcuts
- **LCM Power Trick for Radicals:** If an ODE has derivative radicals of denominators $p$ and $q$ (like $1/2$ and $1/3$), raise both sides to $\text{lcm}(p, q)$ (here $6$) **only on the isolated radical terms**, then read the power of the highest derivative.
- **Hidden `d(y/x^k)` Spotter:** Whenever you see $x^2 y' - kxy$ in a limit or integral equation, immediately divide by $x^{k+2}$—it collapses into $\frac{d}{dx}\left(\frac{y}{x^k}\right)$ in 5 seconds!
- **Constant-Count Sanity Check:** Before choosing an option for *"solution of a 1st-order ODE"*, make sure it contains at most $1$ constant (general) or $0$ constants (particular), and plug in the initial condition $(x_0, y_0)$ first to eliminate wrong options instantaneously.

---

### Solved Examples (Topic 9.1)

#### Example 1 (Basic Foundation)
**Question:** Find the order and degree of the differential equation $\left(\frac{d^2y}{dx^2}\right)^3 + 5\left(\frac{dy}{dx}\right)^4 + \sin y = 0$.
**Solution:**
- Step 1: List the derivatives appearing in the equation: $\frac{d^2y}{dx^2}$ (order $2$) and $\frac{dy}{dx}$ (order $1$).
- Step 2: The highest derivative is $\frac{d^2y}{dx^2}$, so **order $= 2$**.
- Step 3: Check if the equation is a polynomial in derivatives. Here $\sin y$ involves $y$, NOT a derivative. All derivative exponents ($3$ and $4$) are positive integers.
- Step 4: The exponent on the highest derivative $\frac{d^2y}{dx^2}$ is $3$ (ignore the $4$ on $\frac{dy}{dx}$).
- Final Answer: Order $= 2$, Degree $= 3$.

#### Example 2 (Basic Foundation)
**Question:** Find the order and degree of $\left[1 + \left(\frac{dy}{dx}\right)^2\right]^{3/2} = k\frac{d^2y}{dx^2}$ ($k \neq 0$).
**Solution:**
- Step 1: The highest derivative is $\frac{d^2y}{dx^2}$, so **order $= 2$**.
- Step 2: The left side has a fractional exponent $\frac{3}{2}$ involving $\frac{dy}{dx}$. Clear it by squaring both sides:
$$\left[1 + \left(\frac{dy}{dx}\right)^2\right]^3 = k^2\left(\frac{d^2y}{dx^2}\right)^2$$
- Step 3: Now every derivative appears with a whole-number exponent (it is a polynomial in $y'$ and $y''$).
- Step 4: The exponent of the highest derivative $\frac{d^2y}{dx^2}$ is $2$.
- Final Answer: Order $= 2$, Degree $= 2$.

#### Example 3 (Application)
**Question:** Determine the order and degree of $\frac{d^3y}{dx^3} + \sin\left(\frac{dy}{dx}\right) = x^2$.
**Solution:**
- Step 1: The highest derivative present is $\frac{d^3y}{dx^3}$, so **order $= 3$**.
- Step 2: Notice $\sin\left(\frac{dy}{dx}\right)$ traps a derivative inside a sine function. No algebraic operation can convert $\sin\left(\frac{dy}{dx}\right)$ into a finite polynomial in $\frac{dy}{dx}$.
- Step 3: Hence the equation is **not** a polynomial in its derivatives, so the degree is **not defined**.
- Final Answer: Order $= 3$, Degree $=$ not defined.

#### Example 4 (Application)
**Question:** Verify that $y = A\cos x + B\sin x$ is the general solution of $\frac{d^2y}{dx^2} + y = 0$, and find the particular solution satisfying $y(0) = 2$ and $y'(0) = 3$.
**Solution:**
- Step 1: Differentiate once: $y' = -A\sin x + B\cos x$.
- Step 2: Differentiate again: $y'' = -A\cos x - B\sin x = -(A\cos x + B\sin x) = -y$.
- Step 3: Therefore $y'' + y = 0$ holds identically. Since the ODE has order $2$ and $y$ contains $2$ independent arbitrary constants ($A, B$), it is the **general solution**.
- Step 4: Apply $y(0) = 2$: $A\cos 0 + B\sin 0 = A = 2$.
- Step 5: Apply $y'(0) = 3$: $-A\sin 0 + B\cos 0 = B = 3$.
- Final Answer: Particular solution is $y = 2\cos x + 3\sin x$.

#### Example 5 (JEE Main Entrance Level)
**Question:** A differentiable function $f : \mathbb{R} \to \mathbb{R}$ satisfies $f(x) = 3 + \int_0^x 2f(t)\,dt$ for all $x \in \mathbb{R}$. Find $f(x)$ and evaluate $f(2)$.
**Solution:**
- Step 1: First extract the initial condition by putting $x = 0$:
$$f(0) = 3 + \int_0^0 2f(t)\,dt = 3 + 0 = 3$$
- Step 2: Differentiate both sides with respect to $x$ using the Fundamental Theorem of Calculus:
$$f'(x) = 2f(x)$$
- Step 3: Check what function has derivative equal to twice itself: $f(x) = Ce^{2x}$. (Verify: $f'(x) = 2Ce^{2x} = 2f(x)$!)
- Step 4: Apply $f(0) = 3$: $Ce^0 = 3 \implies C = 3$. Thus $f(x) = 3e^{2x}$.
- Step 5: Check back inside the original integral equation: $3 + \int_0^x 6e^{2t}\,dt = 3 + [3e^{2t}]_0^x = 3 + 3e^{2x} - 3 = 3e^{2x} = f(x)$. Exact match!
- Final Answer: $f(x) = 3e^{2x}$ and $f(2) = 3e^4$.

---

### Try These (Topic 9.1)

1. **[Conceptual]** What are the order and degree of $\frac{d^2y}{dx^2} + 3\left(\frac{dy}{dx}\right)^4 + y = 0$?
a) Order $2$, Degree $4$
b) Order $2$, Degree $1$
c) Order $4$, Degree $2$
d) Order $1$, Degree $4$

2. **[Conceptual]** The degree of the differential equation $\frac{d^2y}{dx^2} + e^{dy/dx} = x^3$ is:
a) $1$
b) $2$
c) $3$
d) Not defined

3. **[Conceptual]** What are the order and degree of $\sqrt{\frac{d^2y}{dx^2}} = \sqrt[3]{\frac{dy}{dx} + x}$?
a) Order $2$, Degree $3$
b) Order $2$, Degree $2$
c) Order $2$, Degree $6$
d) Order $3$, Degree $2$

4. **[Conceptual]** The sum of the order and degree of $\left(\frac{d^3y}{dx^3}\right)^2 + y\left(\frac{dy}{dx}\right)^5 = \cos x$ is:
a) $8$
b) $5$
c) $7$
d) $6$

5. **[Conceptual]** The number of arbitrary constants in the **particular** solution of a fourth-order ordinary differential equation is:
a) $4$
b) $2$
c) $1$
d) $0$

6. **[Conceptual]** For the differential equation $\frac{dy}{dx} + \sin\left(\frac{d^2y}{dx^2}\right) = 0$, which statement is true?
a) Order $2$, Degree $1$
b) Order $1$, Degree $1$
c) Order $2$, Degree not defined
d) Order not defined, Degree not defined

7. **[Conceptual]** Which of the following functions is a solution of $\frac{dy}{dx} + 2y = 0$?
a) $y = 5e^{2x}$
b) $y = 5e^{-2x}$
c) $y = 2x + 5$
d) $y = \sin 2x$

8. **[Conceptual]** What are the order and degree of $y = x\frac{dy}{dx} + \frac{a}{dy/dx}$ ($a \neq 0$ constant)?
a) Order $1$, Degree $1$
b) Order $1$, Degree $2$
c) Order $2$, Degree $1$
d) Order $1$, Degree not defined

9. **[Conceptual]** The sum of the order and degree of $\left[1 + \left(\frac{dy}{dx}\right)^2\right]^{3/4} = \left(\frac{d^2y}{dx^2}\right)^{1/2}$ is:
a) $3$
b) $4$
c) $5$
d) $6$

10. **[Conceptual]** If a differentiable function $f : \mathbb{R} \to \mathbb{R}$ satisfies $f(x) = 2 + \int_0^x f(t)\,dt$ for all $x \in \mathbb{R}$, then $f(1)$ equals:
a) $2$
b) $e^2$
c) $2e$
d) $2e - 2$

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Let $f : [1, \infty) \to \mathbb{R}$ be a differentiable function. If $6\int_1^x f(t)\,dt = 3xf(x) + x^3 - 4$ for all $x \ge 1$, then the value of $f(2) - f(3)$ is:
a) $-4$
b) $3$
c) $4$
d) $-3$

12. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let $y = y(x)$ be a differentiable function in $(0, \infty)$ such that $y(1) = 2$ and $\lim_{t \to x}\left(\frac{t^2 y(x) - x^2 y(t)}{x - t}\right) = 3$ for each $x > 0$. Then $2y(2)$ is equal to:
a) $23$
b) $27$
c) $12$
d) $18$

13. **[JEE Main 2023 Apr — 13 Apr Shift 1]** Let $y = y_1(x)$ and $y = y_2(x)$ be the solution curves of the differential equation $\frac{dy}{dx} = y + 7$ with initial conditions $y_1(0) = 0$ and $y_2(0) = 1$ respectively. Then the curves $y = y_1(x)$ and $y = y_2(x)$ intersect at:
a) no point
b) two points
c) one point
d) infinite number of points

14. **[JEE Main 2021 Feb — 24 Feb Shift 2]** Let $f$ be a twice differentiable function defined on $\mathbb{R}$ such that $f(0) = 1$, $f'(0) = 2$, and $f'(x) \neq 0$ for all $x \in \mathbb{R}$. If $\det\begin{pmatrix} f(x) & f'(x) \\ f'(x) & f''(x) \end{pmatrix} = 0$ for all $x \in \mathbb{R}$, then the value of $f(1)$ lies in the interval:
a) $(9, 12)$
b) $(6, 9)$
c) $(3, 6)$
d) $(0, 3)$

15. **[JEE Main 2024 Apr — 09 Apr Shift 1]** The solution curve of the differential equation $2y\frac{dy}{dx} + 3 = 5\frac{dy}{dx}$, passing through the point $(0, 1)$, is a conic whose vertex lies on the line:
a) $2x + 3y = 9$
b) $2x + 3y = -9$
c) $2x + 3y = -6$
d) $2x + 3y = 6$

### Answer Key (Topic 9.1)

1. b
2. d
3. a
4. b
5. d
6. c
7. b
8. b
9. b
10. c
11. b
12. a
13. a
14. b
15. a

### Step-by-Step Solutions (Topic 9.1)

1. **b:** The highest derivative is $\frac{d^2y}{dx^2}$ (order $= 2$). The equation is already a polynomial in derivatives, and the power on $\frac{d^2y}{dx^2}$ is $1$ (ignore the power $4$ on $\frac{dy}{dx}$). So Order $= 2$, Degree $= 1$.
2. **d:** The term $e^{dy/dx}$ contains a derivative inside an exponential function, so the ODE cannot be written as a polynomial in derivatives. Hence its degree is not defined.
3. **a:** Raise both sides to power $\text{lcm}(2, 3) = 6$: $\left(\frac{d^2y}{dx^2}\right)^3 = \left(\frac{dy}{dx} + x\right)^2$. Highest derivative is $\frac{d^2y}{dx^2}$ (order $= 2$) raised to power $3$ (degree $= 3$).
4. **b:** Highest derivative is $\frac{d^3y}{dx^3}$ (order $= 3$), and its exponent is $2$ (degree $= 2$; $\cos x$ depends only on $x$). Sum $= 3 + 2 = 5$.
5. **d:** A **general** solution of a 4th-order ODE has $4$ arbitrary constants, whereas a **particular** solution fixes every constant to a specific number, leaving $0$ arbitrary constants.
6. **c:** The highest derivative present is $\frac{d^2y}{dx^2}$, so order $= 2$. Because $\frac{d^2y}{dx^2}$ sits inside $\sin(\cdot)$, the equation is not a polynomial in derivatives, so degree is not defined.
7. **b:** For $y = 5e^{-2x}$, $\frac{dy}{dx} = -10e^{-2x}$. Then $\frac{dy}{dx} + 2y = -10e^{-2x} + 10e^{-2x} = 0$. All other options fail this check.
8. **b:** Multiply both sides by $\frac{dy}{dx}$ to clear the derivative from the denominator: $y\frac{dy}{dx} = x\left(\frac{dy}{dx}\right)^2 + a$. Highest derivative is $\frac{dy}{dx}$ (order $= 1$) with highest power $2$ (degree $= 2$).
9. **b:** Raise both sides to power $\text{lcm}(4, 2) = 4$: $\left[1 + \left(\frac{dy}{dx}\right)^2\right]^3 = \left(\frac{d^2y}{dx^2}\right)^2$. Order $= 2$, Degree $= 2$, so sum $= 2 + 2 = 4$.
10. **c:** Set $x = 0$: $f(0) = 2 + 0 = 2$. Differentiate both sides: $f'(x) = f(x)$, whose solution with $f(0) = 2$ is $f(x) = 2e^x$. Verify: $2 + \int_0^x 2e^t\,dt = 2 + 2(e^x - 1) = 2e^x$. Hence $f(1) = 2e$.
11. **b:** First put $x = 1$: $0 = 3f(1) + 1 - 4 \implies f(1) = 1$. Now differentiate both sides with respect to $x$:
$$6f(x) = 3f(x) + 3xf'(x) + 3x^2 \implies f(x) - xf'(x) = x^2$$
Divide by $-x^2$: $\frac{xf'(x) - f(x)}{x^2} = -1$, which is $\frac{d}{dx}\left(\frac{f(x)}{x}\right) = -1$. Integrate: $\frac{f(x)}{x} = -x + C \implies f(x) = -x^2 + Cx$. Using $f(1) = 1$: $-1 + C = 1 \implies C = 2$. Thus $f(x) = -x^2 + 2x$ (check: $6\int_1^x (-t^2+2t)\,dt = -2x^3 + 6x^2 - 4 = 3x(-x^2+2x) + x^3 - 4$). Finally, $f(2) = 0$ and $f(3) = -3$, so $f(2) - f(3) = 0 - (-3) = 3$.
12. **a:** The limit has the $\frac{0}{0}$ form as $t \to x$. Apply L'Hôpital's rule with respect to $t$ (holding $x$ constant):
$$\lim_{t \to x}\frac{2ty(x) - x^2 y'(t)}{-1} = 3 \implies x^2 y'(x) - 2xy(x) = 3$$
Divide by $x^4$: $\frac{x^2 y'(x) - 2xy(x)}{x^4} = \frac{3}{x^4}$, i.e., $\frac{d}{dx}\left(\frac{y(x)}{x^2}\right) = 3x^{-4}$. Integrate: $\frac{y(x)}{x^2} = -x^{-3} + C \implies y(x) = Cx^2 - \frac{1}{x}$. Using $y(1) = 2$: $C - 1 = 2 \implies C = 3$. Check: $x^2(6x + x^{-2}) - 2x(3x^2 - x^{-1}) = 3$. Thus $y(2) = 12 - \frac{1}{2} = \frac{23}{2}$, so $2y(2) = 23$.
13. **a:** Solve $\frac{dy}{y + 7} = dx$ to get $\ln\lvert y + 7 \rvert = x + C$, so $y = Ke^x - 7$. For $y_1(0) = 0$: $K = 7 \implies y_1(x) = 7e^x - 7$. For $y_2(0) = 1$: $K = 8 \implies y_2(x) = 8e^x - 7$. Check intersection: $7e^x - 7 = 8e^x - 7 \implies e^x = 0$, which has no real solution. Hence the curves intersect at **no point**.
14. **b:** Expanding the determinant gives $f(x)f''(x) - (f'(x))^2 = 0$. Since $f'(x) \neq 0$, divide by $(f'(x))^2$ to recognize $\frac{d}{dx}\left(\frac{f(x)}{f'(x)}\right) = \frac{(f')^2 - ff''}{(f')^2} = 0$. So $\frac{f(x)}{f'(x)} = k$ (constant). Using $f(0) = 1, f'(0) = 2$ gives $k = \frac{1}{2}$, hence $\frac{f'(x)}{f(x)} = 2$. Integrating gives $\ln\lvert f(x) \rvert = 2x + C$, and $f(0) = 1$ gives $C = 0$, so $f(x) = e^{2x}$. Check: $f(1) = e^2 \approx (2.718)^2 \approx 7.39 \in (6, 9)$.
15. **a:** Rewrite as $(2y - 5)\,dy = -3\,dx$. Integrate both sides: $y^2 - 5y = -3x + C$. Since it passes through $(0, 1)$: $1 - 5 = C \implies C = -4$. Thus $y^2 - 5y + 4 = -3x$. Complete the square:
$$\left(y - \frac{5}{2}\right)^2 = -3x + \frac{25}{4} - 4 = -3x + \frac{9}{4} = -3\left(x - \frac{3}{4}\right)$$
This is a parabola with vertex $\left(\frac{3}{4}, \frac{5}{2}\right)$. Plugging into option **a**: $2\left(\frac{3}{4}\right) + 3\left(\frac{5}{2}\right) = \frac{3}{2} + \frac{15}{2} = 9$.

---

## Topic 9.2: Method of Separation of Variables & Reducible-to-Separable Forms ($dy/dx = f(ax + by + c)$)

### Full Detailed Explanation

#### Everyday Intuition
Imagine sorting mixed coins—silver coins ($x$-terms) and gold coins ($y$-terms)—into two separate bowls before counting them. Right now, in a differential equation like $\frac{dy}{dx} = \frac{2x}{3y^2}$, the variables $x$ and $y$ are mixed across the fraction bar, so you cannot integrate directly with respect to either one.

The moment you cross-multiply to push **every $y$ (together with $dy$)** onto the left bowl and **every $x$ (together with $dx$)** onto the right bowl—getting $3y^2\,dy = 2x\,dx$—each side depends on only **one** variable! Then you simply slap an integral sign $\int$ on both sides and add a single constant $+C$.

And what if $x$ and $y$ are glued together inside a linear package like $(x + y + 2)^2$ or $\cos(2x - y)$? Just rename that whole glued bundle as one letter, $v = ax + by + c$. Immediately the bundle un-glues and separates cleanly!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 232" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Separation of variables 3-step pipeline and reducible substitution branch" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u9t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ao-u9t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ag-u9t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="220" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Separation of Variables Pipeline &amp; Reducible Shortcut</text>

  <!-- Main 4-box horizontal pipeline -->
  <rect x="20" y="48" width="132" height="62" rx="8" fill="#64748B" fill-opacity="0.10" stroke="#64748B" stroke-width="1.3"/>
  <text x="86" y="68" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">1. Factor Form</text>
  <text x="86" y="88" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">dy/dx = f(x) &#183; h(y)</text>
  <text x="86" y="102" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="#64748B">Note where h(y) = 0</text>

  <line x1="152" y1="79" x2="174" y2="79" stroke="#2563EB" stroke-width="1.8" marker-end="url(#ab-u9t2)"/>

  <rect x="178" y="48" width="132" height="62" rx="8" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.5"/>
  <text x="244" y="68" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">2. Separate Bowls</text>
  <text x="244" y="88" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">g(y) dy = f(x) dx</text>
  <text x="244" y="102" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="#64748B">Here g(y) = 1 / h(y)</text>

  <line x1="310" y1="79" x2="332" y2="79" stroke="#2563EB" stroke-width="1.8" marker-end="url(#ab-u9t2)"/>

  <rect x="336" y="48" width="132" height="62" rx="8" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="402" y="68" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">3. Integrate Both</text>
  <text x="402" y="88" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">&#8747; g(y) dy = &#8747; f(x) dx + C</text>
  <text x="402" y="102" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="#64748B">One constant C only</text>

  <line x1="468" y1="79" x2="490" y2="79" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#ag-u9t2)"/>

  <rect x="494" y="48" width="126" height="62" rx="8" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.5"/>
  <text x="557" y="68" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">4. Lock Constant</text>
  <text x="557" y="88" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="currentColor">Plug (x&#8320;, y&#8320;) &#8594; find C</text>
  <text x="557" y="102" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="#DC2626">Verify by diff. back</text>

  <!-- Reducible branch -->
  <rect x="20" y="136" width="600" height="76" rx="8" fill="#B8860B" fill-opacity="0.06" stroke="#B8860B" stroke-dasharray="5,3" stroke-width="1.3"/>
  <text x="36" y="156" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" fill="#B8860B">Stuck with a glued linear block? Reducible-to-Separable Form:</text>

  <rect x="36" y="166" width="154" height="34" rx="6" fill="#64748B" fill-opacity="0.12" stroke="#64748B" stroke-width="1"/>
  <text x="113" y="187" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" text-anchor="middle" fill="currentColor">dy/dx = f(ax + by + c)</text>

  <line x1="190" y1="183" x2="218" y2="183" stroke="#B8860B" stroke-width="1.6" marker-end="url(#ao-u9t2)"/>

  <rect x="222" y="166" width="174" height="34" rx="6" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1"/>
  <text x="309" y="180" font-family="system-ui,sans-serif" font-size="9.6" font-weight="700" text-anchor="middle" fill="#2563EB">Let v = ax + by + c</text>
  <text x="309" y="193" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">dv/dx = a + b(dy/dx)</text>

  <line x1="396" y1="183" x2="424" y2="183" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u9t2)"/>

  <rect x="428" y="166" width="176" height="34" rx="6" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1"/>
  <text x="516" y="180" font-family="system-ui,sans-serif" font-size="9.6" font-weight="700" text-anchor="middle" fill="#0F9D58">Separable in v and x!</text>
  <text x="516" y="193" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">dv / (a + b f(v)) = dx</text>
</svg>

1. **Direct Separation of Variables:**
   - First check if $\frac{dy}{dx}$ can be **factored** into (a function of $x$ alone) $\times$ (a function of $y$ alone):
     $$\frac{dy}{dx} = f(x) \cdot h(y)$$
   - Also check for **sum/difference factoring**! Example: $xy - y + x - 1 = (x - 1)(y + 1)$, or $e^{x + y} = e^x \cdot e^y$, or $2^{x + y} - 2^x = 2^x(2^y - 1)$.
   - Divide by $h(y)$ (keeping note of any constant values $y = k$ where $h(k) = 0$, because those constant lines are also solutions!) and multiply by $dx$:
     $$\frac{dy}{h(y)} = f(x)\,dx$$
   - Integrate both sides with respect to their own variables and place **one** arbitrary constant $C$ on either side (usually the $x$-side):
     $$\int \frac{dy}{h(y)} = \int f(x)\,dx + C$$

2. **Keeping Logarithmic Constants Clean:**
   - If every term after integrating is a logarithm, write the constant as $\ln C$ (or $\log_e K$ with $K > 0$). Then $\ln\lvert y \rvert = \ln\lvert x \rvert + \ln C$ collapses immediately into $y = Ax$ (where $A = \pm C$).
   - **Careful with absolute value bars!** When removing $\ln\lvert u \rvert$, always check the sign of $u$ at the given initial condition $(x_0, y_0)$ so you choose the right branch ($+u$ or $-u$).

3. **Reducible-to-Separable Form ($\frac{dy}{dx} = f(ax + by + c)$):**
   - When $x$ and $y$ appear together strictly as a linear combination $ax + by + c$ (with $b \neq 0$):
   - **Step 1:** Substitute $v = ax + by + c$.
   - **Step 2:** Differentiate both sides with respect to $x$:
     $$\frac{dv}{dx} = a + b\frac{dy}{dx} \implies \frac{dy}{dx} = \frac{1}{b}\left(\frac{dv}{dx} - a\right)$$
   - **Step 3:** Replace $\frac{dy}{dx}$ and $ax + by + c$:
     $$\frac{dv}{dx} = a + b\,f(v) \implies \frac{dv}{a + b\,f(v)} = dx$$
   - **Step 4:** Integrate both sides, then replace $v$ back with $ax + by + c$!

4. **General Substitution Tip (Beyond Linear Blocks):**
   - Even if the ODE is $\frac{dy}{dx} = g(x)\cdot f(ax+by+c) - \frac{a}{b}$ (a very popular JEE Main pattern!), setting $v = ax + by + c$ cancels the constant $-\frac{a}{b}$ and turns the equation into $\frac{dv}{b\,f(v)} = g(x)\,dx$, which separates in one line!

#### Formulas, Symbols & Conditions
- Separable ODE standard form (valid wherever $h(y) \neq 0$):
$$\frac{dy}{dx} = f(x)h(y) \implies \int \frac{dy}{h(y)} = \int f(x)\,dx + C$$
- Separable equation in differential form:
$$M_1(x)N_1(y)\,dx + M_2(x)N_2(y)\,dy = 0 \implies \int \frac{M_1(x)}{M_2(x)}\,dx + \int \frac{N_2(y)}{N_1(y)}\,dy = C$$
- Reducible-to-separable substitution (for $b \neq 0$):
$$\frac{dy}{dx} = f(ax + by + c) \xrightarrow{v = ax + by + c} \int \frac{dv}{a + b\,f(v)} = x + C$$
- Common standard integrals used right after separating:
$$\int \frac{du}{u^2 + a^2} = \frac{1}{a}\tan^{-1}\left(\frac{u}{a}\right), \qquad \int \frac{du}{u^2 - a^2} = \frac{1}{2a}\ln\left\lvert\frac{u - a}{u + a}\right\rvert$$
$$\int \frac{f'(u)}{f(u)}\,du = \ln\lvert f(u) \rvert, \qquad \tan^{-1} A + \tan^{-1} B = \frac{\pi}{2} \implies AB = 1 \text{ (for } A, B > 0\text{)}$$
- Constant (equilibrium) solutions lost when dividing by $h(y)$: every root $y_0$ of $h(y_0) = 0$ solves $y(x) \equiv y_0$.

#### Common Mistakes & Traps
- **Trap 1 (Dropping $dx$ or $dy$ in the denominator):** Never write $g(y)\,\frac{1}{dy} = f(x)\,dx$! Both $dy$ and $dx$ must sit in the **numerator**, never in the denominator.
- **Trap 2 (Adding two independent constants):** Putting $+C_1$ on the left and $+C_2$ on the right does not create two constants—$C_2 - C_1$ is just one constant $C$.
- **Trap 3 (Losing the sign when dropping $\lvert \cdot \rvert$):** For $\ln\lvert y - 3 \rvert$, if the initial condition gives $y(4) = \frac{3}{2}$, then $y - 3 < 0$, so $\lvert y - 3 \rvert = 3 - y$, NOT $y - 3$! Picking the wrong sign flips your final answer completely.
- **Trap 4 (Forgetting the coefficient $a$ or $b$ in $v = ax + by + c$):** If $v = 4x + y + 1$, then $\frac{dv}{dx} = 4 + \frac{dy}{dx}$ (don't forget the $+4$!). If $v = x + 2y$, then $\frac{dv}{dx} = 1 + 2\frac{dy}{dx}$ (don't forget the factor of $2$!).
- **Trap 5 (Forgetting lost constant solutions):** When dividing by $h(y)$, check if $h(y_0) = 0$ happens to satisfy the initial condition.

#### JEE Main Speed Shortcuts
- **Definite-Integral Evaluation Trick:** When the question only asks for $y(x_1)$ given $y(x_0) = y_0$ (and does NOT ask for the full curve equation), integrate **with limits directly**:
$$\int_{y_0}^{y_1} g(y)\,dy = \int_{x_0}^{x_1} f(x)\,dx$$
This eliminates finding and substituting $C$ completely!
- **Complementary $\tan^{-1}$ Shortcut:** Whenever you get $\tan^{-1}(u) + \tan^{-1}(v) = \frac{\pi}{2}$ (with $u, v > 0$), jump straight to $uv = 1$ (since $\cot^{-1} u = \tan^{-1}(1/u)$).
- **Spotting $d(x+y)$ Immediately:** In $\frac{dy}{dx} = f(x+y) - 1$, add $1$ to both sides first: $\frac{d(x+y)}{dx} = f(x+y)$, skipping two lines of algebra!

---

### Solved Examples (Topic 9.2)

#### Example 1 (Basic Foundation)
**Question:** Solve $\frac{dy}{dx} = \frac{1 + y^2}{1 + x^2}$ given $y(0) = 1$, and express $y$ explicitly in terms of $x$.
**Solution:**
- Step 1: Separate variables (note $1 + y^2 > 0$ never vanishes):
$$\frac{dy}{1 + y^2} = \frac{dx}{1 + x^2}$$
- Step 2: Integrate both sides: $\tan^{-1} y = \tan^{-1} x + C$.
- Step 3: Plug in $x = 0, y = 1$: $\tan^{-1}(1) = \tan^{-1}(0) + C \implies C = \frac{\pi}{4}$.
- Step 4: Take $\tan$ of both sides (for $\lvert x \rvert < 1$):
$$y = \tan\left(\tan^{-1} x + \frac{\pi}{4}\right) = \frac{x + 1}{1 - x}$$
- Step 5: Verify by differentiating: $y' = \frac{(1-x)(1) - (1+x)(-1)}{(1-x)^2} = \frac{2}{(1-x)^2}$. Also $\frac{1 + y^2}{1 + x^2} = \frac{(1-x)^2 + (1+x)^2}{(1-x)^2(1+x^2)} = \frac{2(1+x^2)}{(1-x)^2(1+x^2)} = \frac{2}{(1-x)^2}$. Exact match!
- Final Answer: $y = \frac{1 + x}{1 - x}$.

#### Example 2 (Basic Foundation)
**Question:** Find the general solution of $\frac{dy}{dx} = e^{x - y} + x^2 e^{-y}$.
**Solution:**
- Step 1: Factor out $e^{-y}$ on the right-hand side:
$$\frac{dy}{dx} = e^{-y}(e^x + x^2)$$
- Step 2: Separate variables by multiplying both sides by $e^y\,dx$:
$$e^y\,dy = (e^x + x^2)\,dx$$
- Step 3: Integrate both sides:
$$e^y = e^x + \frac{x^3}{3} + C$$
- Step 4: Verify by differentiating: $e^y \frac{dy}{dx} = e^x + x^2 \implies \frac{dy}{dx} = e^{x-y} + x^2 e^{-y}$. Exact match!
- Final Answer: $e^y = e^x + \frac{x^3}{3} + C$.

#### Example 3 (Application)
**Question:** Find the particular solution of $(1 + e^{2x})\,dy + (1 + y^2)e^x\,dx = 0$ passing through $(0, 1)$.
**Solution:**
- Step 1: Separate variables (both $1 + y^2 > 0$ and $1 + e^{2x} > 0$):
$$\frac{dy}{1 + y^2} + \frac{e^x}{1 + e^{2x}}\,dx = 0$$
- Step 2: In the second integral, put $t = e^x \implies dt = e^x\,dx$, giving $\int \frac{dt}{1 + t^2} = \tan^{-1}(e^x)$.
- Step 3: Integrate both terms: $\tan^{-1} y + \tan^{-1}(e^x) = C$.
- Step 4: Plug in $(0, 1)$: $\tan^{-1}(1) + \tan^{-1}(1) = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2} = C$.
- Step 5: Since $e^x > 0$, $\tan^{-1} y = \frac{\pi}{2} - \tan^{-1}(e^x) = \cot^{-1}(e^x) = \tan^{-1}(e^{-x})$, so $y = e^{-x}$.
- Step 6: Check: $y' = -e^{-x}$, so $(1+e^{2x})(-e^{-x}) + (1+e^{-2x})e^x = -(e^{-x}+e^x) + (e^x+e^{-x}) = 0$.
- Final Answer: $y = e^{-x}$.

#### Example 4 (Application)
**Question:** Solve $\frac{dy}{dx} = (4x + y + 1)^2$ with $y(0) = -1$.
**Solution:**
- Step 1: The block $4x + y + 1$ repeats cleanly, so set $v = 4x + y + 1$.
- Step 2: Differentiate with respect to $x$: $\frac{dv}{dx} = 4 + \frac{dy}{dx} \implies \frac{dy}{dx} = \frac{dv}{dx} - 4$.
- Step 3: Substitute into the ODE: $\frac{dv}{dx} - 4 = v^2 \implies \frac{dv}{dx} = v^2 + 4$.
- Step 4: Separate and integrate: $\int \frac{dv}{v^2 + 2^2} = \int dx \implies \frac{1}{2}\tan^{-1}\left(\frac{v}{2}\right) = x + C$.
- Step 5: Plug in $x = 0, y = -1 \implies v = 0$, so $C = 0$. Thus $\tan^{-1}\left(\frac{v}{2}\right) = 2x \implies v = 2\tan(2x)$.
- Step 6: Replace $v = 4x + y + 1$: $y = 2\tan(2x) - 4x - 1$. Check: $y' = 4\sec^2(2x) - 4 = 4\tan^2(2x) = (4x + y + 1)^2$.
- Final Answer: $y = 2\tan(2x) - 4x - 1$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the general solution of $\frac{dy}{dx} = \frac{x + y + 1}{2x + 2y + 3}$.
**Solution:**
- Step 1: Notice $2x + 2y = 2(x + y)$! So let $v = x + y$, which gives $\frac{dy}{dx} = \frac{dv}{dx} - 1$.
- Step 2: Substitute into the ODE:
$$\frac{dv}{dx} - 1 = \frac{v + 1}{2v + 3} \implies \frac{dv}{dx} = \frac{v + 1 + 2v + 3}{2v + 3} = \frac{3v + 4}{2v + 3}$$
- Step 3: Separate variables: $\frac{2v + 3}{3v + 4}\,dv = dx$.
- Step 4: Split the improper fraction by matching the denominator $3v + 4$:
$$\frac{2v + 3}{3v + 4} = \frac{\frac{2}{3}(3v + 4) + \frac{1}{3}}{3v + 4} = \frac{2}{3} + \frac{1}{3}\cdot\frac{1}{3v + 4}$$
- Step 5: Integrate both sides: $\frac{2}{3}v + \frac{1}{9}\ln\lvert 3v + 4 \rvert = x + C$.
- Step 6: Multiply by $9$ and substitute $v = x + y$:
$$6(x + y) + \ln\lvert 3x + 3y + 4 \rvert = 9x + K \implies 6y - 3x + \ln\lvert 3x + 3y + 4 \rvert = K$$
- Final Answer: $6y - 3x + \log_e\lvert 3x + 3y + 4 \rvert = K$.

---

### Try These (Topic 9.2)

1. **[Conceptual]** The general solution of $\frac{dy}{dx} = \frac{y}{x}$ (for $x > 0, y > 0$) is:
a) $y = Cx$
b) $xy = C$
c) $y = x + C$
d) $y = C e^x$

2. **[Conceptual]** The family of curves represented by the general solution of $\frac{dy}{dx} = -\frac{x}{y}$ is:
a) $x^2 - y^2 = C$
b) $x^2 + y^2 = C$
c) $y^2 = Cx$
d) $xy = C$

3. **[Conceptual]** The particular solution of $\frac{dy}{dx} = (1 + x)(1 + y^2)$ with $y(0) = 0$ is:
a) $y = \sin\left(x + \frac{x^2}{2}\right)$
b) $y = \tan^{-1}\left(x + \frac{x^2}{2}\right)$
c) $y = \tan\left(x + \frac{x^2}{2}\right)$
d) $y = e^{x + x^2/2} - 1$

4. **[Conceptual]** The general solution of $\sec^2 x \tan y\,dx + \sec^2 y \tan x\,dy = 0$ is:
a) $\tan x \tan y = C$
b) $\tan x + \tan y = C$
c) $\sec x \sec y = C$
d) $\frac{\tan x}{\tan y} = C$

5. **[Conceptual]** Using the substitution $v = x + y$, the equation $\frac{dy}{dx} = \cos(x + y)$ reduces to:
a) $\frac{dv}{\cos v} = dx$
b) $\frac{dv}{1 + \cos v} = dx$
c) $\frac{dv}{\cos v - 1} = dx$
d) $(1 + \cos v)\,dv = dx$

6. **[Conceptual]** If $\frac{dy}{dx} = 2y$ and $y(0) = 3$, then $y(\log_e 2)$ equals:
a) $6$
b) $8$
c) $9$
d) $12$

7. **[Conceptual]** The general solution of $\frac{dy}{dx} = \frac{1 + y^2}{1 - x^2}$ for $\lvert x \rvert < 1$ is:
a) $\tan^{-1} y = \frac{1}{2}\log_e\left(\frac{1 + x}{1 - x}\right) + C$
b) $\tan^{-1} y = \frac{1}{2}\log_e\left(\frac{1 - x}{1 + x}\right) + C$
c) $\tan^{-1} y = \tan^{-1} x + C$
d) $\log_e(1 + y^2) = \log_e(1 - x^2) + C$

8. **[Conceptual]** If $\frac{dy}{dx} = (x + y)^2$ with $y(0) = 0$, then $y\left(\frac{\pi}{4}\right)$ equals:
a) $1 + \frac{\pi}{4}$
b) $\frac{\pi}{4} - 1$
c) $1 - \frac{\pi}{4}$
d) $\frac{\pi}{4}$

9. **[Conceptual]** When solving $\frac{dy}{dx} = y(1 - y)$ by separating variables, which constant solutions are lost during division and must be checked separately?
a) $y = 1$ and $y = -1$
b) $y = 0$ and $y = 1$
c) $y = 0$ and $y = -1$
d) Only $y = 0$

10. **[Conceptual]** If $\frac{dy}{dx} = e^{x + y}$ with $y(0) = 0$, then $y\left(\log_e \frac{3}{2}\right)$ equals:
a) $\log_e 2$
b) $-\log_e 2$
c) $\log_e \frac{3}{2}$
d) $\log_e 3$

11. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Let $y = y(x)$ be the solution of the differential equation $\frac{dy}{dx} = 2x(x + y)^3 - x(x + y) - 1$, $y(0) = 1$. Then $\left(\frac{1}{\sqrt{2}} + y\left(\frac{1}{\sqrt{2}}\right)\right)^2$ equals:
a) $\frac{4}{4 + \sqrt{e}}$
b) $\frac{3}{3 - \sqrt{e}}$
c) $\frac{2}{1 + \sqrt{e}}$
d) $\frac{1}{2 - \sqrt{e}}$

12. **[JEE Main 2024 Apr — 08 Apr Shift 1]** Let $y = y(x)$ be the solution of the differential equation $(1 + y^2)e^{\tan x}\,dx + \cos^2 x(1 + e^{2\tan x})\,dy = 0$, $y(0) = 1$. Then $y\left(\frac{\pi}{4}\right)$ is equal to:
a) $\frac{2}{e}$
b) $\frac{2}{e^2}$
c) $\frac{1}{e}$
d) $\frac{1}{e^2}$

13. **[JEE Main 2024 Jan — 27 Jan Shift 2]** If $y = y(x)$ is the solution curve of the differential equation $(x^2 - 4)\,dy - (y^2 - 3y)\,dx = 0$, $x > 2$, $y(4) = \frac{3}{2}$, and the slope of the curve is never zero, then the value of $y(10)$ equals:
a) $\frac{3}{1 + 8^{1/4}}$
b) $\frac{3}{1 + 2\sqrt{2}}$
c) $\frac{3}{1 - 2\sqrt{2}}$
d) $\frac{3}{1 - 8^{1/4}}$

14. **[JEE Main 2021 Aug — 31 Aug Shift 1]** If $\frac{dy}{dx} = \frac{2^{x + y} - 2^x}{2^y}$, $y(0) = 1$, then $y(1)$ is equal to:
a) $\log_2(2 + e)$
b) $\log_2(1 + e)$
c) $\log_2(2e)$
d) $\log_2(1 + e^2)$

15. **[JEE Main 2021 Jul — 25 July Shift 1]** Let $y = y(x)$ be the solution of the differential equation $\frac{dy}{dx} = 1 + xe^{y - x}$, $-\sqrt{2} < x < \sqrt{2}$, $y(0) = 0$. Then the minimum value of $y(x)$ for $x \in (-\sqrt{2}, \sqrt{2})$ is equal to:
a) $(2 - \sqrt{3}) - \log_e 2$
b) $(2 + \sqrt{3}) + \log_e 2$
c) $(1 + \sqrt{3}) - \log_e(\sqrt{3} - 1)$
d) $(1 - \sqrt{3}) - \log_e(\sqrt{3} - 1)$

### Answer Key (Topic 9.2)

1. a
2. b
3. c
4. a
5. b
6. d
7. a
8. c
9. b
10. a
11. d
12. c
13. a
14. b
15. d

### Step-by-Step Solutions (Topic 9.2)

1. **a:** Separate: $\frac{dy}{y} = \frac{dx}{x}$. Integrate: $\ln y = \ln x + \ln C = \ln(Cx) \implies y = Cx$. Check: $y' = C = \frac{y}{x}$.
2. **b:** Separate: $y\,dy = -x\,dx$. Integrate: $\frac{y^2}{2} = -\frac{x^2}{2} + C_1 \implies x^2 + y^2 = C$ (where $C = 2C_1$).
3. **c:** Separate: $\frac{dy}{1 + y^2} = (1 + x)\,dx$. Integrate: $\tan^{-1} y = x + \frac{x^2}{2} + C$. Using $y(0) = 0 \implies C = 0$. Thus $y = \tan\left(x + \frac{x^2}{2}\right)$.
4. **a:** Divide by $\tan x \tan y$: $\frac{\sec^2 x}{\tan x}\,dx + \frac{\sec^2 y}{\tan y}\,dy = 0$. Since $\frac{d}{du}(\tan u) = \sec^2 u$, integrating gives $\ln\lvert\tan x\rvert + \ln\lvert\tan y\rvert = \ln K \implies \tan x \tan y = C$.
5. **b:** Put $v = x + y \implies \frac{dv}{dx} = 1 + \frac{dy}{dx} = 1 + \cos v$. Separating gives $\frac{dv}{1 + \cos v} = dx$.
6. **d:** Separate: $\frac{dy}{y} = 2\,dx \implies \ln\lvert y \rvert = 2x + C \implies y = Ke^{2x}$. Using $y(0) = 3 \implies K = 3$, so $y = 3e^{2x}$. Hence $y(\log_e 2) = 3e^{2\log_e 2} = 3 \times 4 = 12$.
7. **a:** Separate: $\frac{dy}{1 + y^2} = \frac{dx}{1 - x^2}$. Recall $\int \frac{dx}{1 - x^2} = \frac{1}{2}\int\left(\frac{1}{1 + x} + \frac{1}{1 - x}\right)dx = \frac{1}{2}\ln\left\lvert\frac{1 + x}{1 - x}\right\rvert + C$. For $\lvert x \rvert < 1$, $\frac{1+x}{1-x} > 0$, giving $\tan^{-1} y = \frac{1}{2}\log_e\left(\frac{1 + x}{1 - x}\right) + C$.
8. **c:** Put $v = x + y \implies \frac{dv}{dx} - 1 = v^2 \implies \frac{dv}{1 + v^2} = dx$. Integrate: $\tan^{-1}(x + y) = x + C$. From $y(0) = 0 \implies C = 0$. Thus $x + y = \tan x \implies y = \tan x - x$. At $x = \frac{\pi}{4}$: $y\left(\frac{\pi}{4}\right) = 1 - \frac{\pi}{4}$.
9. **b:** Dividing by $y(1 - y)$ assumes $y(1 - y) \neq 0$. Setting $y(1 - y) = 0$ gives the two constant functions $y = 0$ and $y = 1$, both of which satisfy $y' = 0 = y(1 - y)$.
10. **a:** Write $e^{x + y} = e^x e^y$, so $e^{-y}\,dy = e^x\,dx$. Integrate: $-e^{-y} = e^x + C$. From $y(0) = 0$: $-1 = 1 + C \implies C = -2$. Thus $e^{-y} = 2 - e^x$. At $x = \log_e\frac{3}{2}$, $e^{-y} = 2 - \frac{3}{2} = \frac{1}{2} \implies e^y = 2 \implies y = \log_e 2$.
11. **d:** Substitute $t = x + y$, so $\frac{dt}{dx} - 1 = \frac{dy}{dx}$. The ODE simplifies cleanly:
$$\frac{dt}{dx} - 1 = 2xt^3 - xt - 1 \implies \frac{dt}{dx} = xt(2t^2 - 1)$$
Separate: $\frac{dt}{t(2t^2 - 1)} = x\,dx$. Multiply numerator and denominator by $t$, then put $z = t^2$ ($dz = 2t\,dt$):
$$\frac{dz}{2z(2z - 1)} = x\,dx \implies \frac{1}{2}\left(\frac{2}{2z - 1} - \frac{1}{z}\right)dz = x\,dx$$
Integrate: $\frac{1}{2}\ln\left\lvert\frac{2z - 1}{z}\right\rvert = \frac{x^2}{2} + C \implies \ln\left\lvert 2 - \frac{1}{z}\right\rvert = x^2 + K$. At $(0, 1)$, $t = 1, z = 1 \implies \ln(1) = K \implies K = 0$. Keeping the positive branch around $z = 1$: $2 - \frac{1}{z} = e^{x^2} \implies z = \frac{1}{2 - e^{x^2}}$. At $x = \frac{1}{\sqrt{2}}$, $x^2 = \frac{1}{2}$, so $\left(\frac{1}{\sqrt{2}} + y\left(\frac{1}{\sqrt{2}}\right)\right)^2 = z = \frac{1}{2 - \sqrt{e}}$.
12. **c:** Divide by $(1 + y^2)(1 + e^{2\tan x})\cos^2 x$:
$$\frac{\sec^2 x\,e^{\tan x}}{1 + e^{2\tan x}}\,dx + \frac{dy}{1 + y^2} = 0$$
Let $u = e^{\tan x} \implies du = \sec^2 x\,e^{\tan x}\,dx$. Integrate: $\tan^{-1}(e^{\tan x}) + \tan^{-1} y = C$. Plug in $(0, 1)$: $\tan^{-1}(1) + \tan^{-1}(1) = \frac{\pi}{2} = C$. At $x = \frac{\pi}{4}$, $\tan x = 1$: $\tan^{-1}(e) + \tan^{-1} y = \frac{\pi}{2} \implies \tan^{-1} y = \cot^{-1}(e) = \tan^{-1}\left(\frac{1}{e}\right) \implies y\left(\frac{\pi}{4}\right) = \frac{1}{e}$.
13. **a:** Separate variables (note $y' = 0$ when $y = 0$ or $y = 3$, and since slope is never zero, $y(x)$ stays in $(0, 3)$ because $y(4) = \frac{3}{2} \in (0, 3)$):
$$\frac{dy}{y(y - 3)} = \frac{dx}{x^2 - 4}$$
Partial fractions: $\frac{1}{3}\int\left(\frac{1}{y - 3} - \frac{1}{y}\right)dy = \frac{1}{4}\int\left(\frac{1}{x - 2} - \frac{1}{x + 2}\right)dx$, giving
$$\frac{1}{3}\ln\left\lvert\frac{y - 3}{y}\right\rvert = \frac{1}{4}\ln\left\lvert\frac{x - 2}{x + 2}\right\rvert + C$$
At $x = 4, y = \frac{3}{2}$: $\frac{1}{3}\ln\lvert -1 \rvert = 0 = \frac{1}{4}\ln\left(\frac{2}{6}\right) + C \implies C = \frac{1}{4}\ln 3$.
At $x = 10$ (with $y \in (0, 3)$ so $\left\lvert\frac{y-3}{y}\right\rvert = \frac{3 - y}{y}$):
$$\frac{1}{3}\ln\left(\frac{3 - y}{y}\right) = \frac{1}{4}\ln\left(\frac{8}{12}\right) + \frac{1}{4}\ln 3 = \frac{1}{4}\ln 2 \implies \frac{3 - y}{y} = 2^{3/4} = 8^{1/4}$$
Solve for $y$: $3 = y(1 + 8^{1/4}) \implies y(10) = \frac{3}{1 + 8^{1/4}}$.
14. **b:** Factor the numerator: $2^{x + y} - 2^x = 2^x(2^y - 1)$. Separate:
$$\frac{2^y}{2^y - 1}\,dy = 2^x\,dx$$
Integrate both sides (noting $\frac{d}{dy}(2^y - 1) = 2^y \ln 2$):
$$\frac{\ln\lvert 2^y - 1 \rvert}{\ln 2} = \frac{2^x}{\ln 2} + C \implies \ln\lvert 2^y - 1 \rvert = 2^x + K$$
Using $y(0) = 1$: $\ln(2 - 1) = 0 = 1 + K \implies K = -1$. Near $(0, 1)$, $2^y - 1 > 0$, so $2^y - 1 = e^{2^x - 1}$. At $x = 1$: $2^y - 1 = e^{2 - 1} = e \implies 2^y = 1 + e \implies y(1) = \log_2(1 + e)$.
15. **d:** Rewrite as $\frac{dy}{dx} - 1 = xe^{y - x}$ and set $u = y - x$, so $\frac{du}{dx} = xe^u$. Separate: $e^{-u}\,du = x\,dx$. Integrate: $-e^{-u} = \frac{x^2}{2} + C$. At $(0, 0)$, $u = 0 \implies C = -1$. So $e^{x - y} = 1 - \frac{x^2}{2} = \frac{2 - x^2}{2}$, hence
$$y(x) = x - \log_e\left(\frac{2 - x^2}{2}\right)$$
Differentiate to locate critical points: $y'(x) = 1 + \frac{2x}{2 - x^2} = \frac{2 + 2x - x^2}{2 - x^2} = 0 \implies x^2 - 2x - 2 = 0 \implies x = 1 \pm \sqrt{3}$. Inside $(-\sqrt{2}, \sqrt{2})$, only $x = 1 - \sqrt{3} \approx -0.732$ lies in the domain. Since $2 - x^2 > 0$, $y'(x)$ changes sign from $-$ to $+$ across $x = 1 - \sqrt{3}$, confirming a minimum! Compute $\frac{2 - (1 - \sqrt{3})^2}{2} = \frac{2 - (4 - 2\sqrt{3})}{2} = \sqrt{3} - 1$. Thus minimum value is $(1 - \sqrt{3}) - \log_e(\sqrt{3} - 1)$.

---

## Topic 9.3: Homogeneous Differential Equations ($y = vx$ & $x = vy$ Forms)

### Full Detailed Explanation

#### Everyday Intuition
Imagine zooming in or out on a photograph of a straight staircase drawn from the origin $(0, 0)$. If you double both $x$ and $y$—moving from $(2, 1)$ to $(4, 2)$ to $(6, 3)$—the steepness (slope $\frac{dy}{dx}$) of the staircase **does not change at all**, because the slope only depends on the **ratio** $\frac{y}{x}$, never on the actual size of $x$ or $y$!

A **homogeneous** first-order differential equation captures that exact "zoom-invariant" property. Every ray starting from the origin carries the same slope at every point along that ray! Because the right-hand side depends only on the single ratio $v = \frac{y}{x}$ (or $v = \frac{x}{y}$), renaming that ratio as $v$ instantly turns a hopeless-looking equation into a plain **separable** equation from Topic 9.2!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 238" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Homogeneous ODE rays of constant slope and y=vx vs x=vy decision guide" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ar-u9t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#64748B"/></marker>
    <marker id="ab-u9t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="226" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Homogeneous DE: Constant Slope Along Every Ray &amp; Substitution Choice</text>

  <!-- Left panel: Rays from origin with identical slope ticks -->
  <rect x="22" y="46" width="248" height="170" rx="8" fill="#64748B" fill-opacity="0.07" stroke="#64748B" stroke-opacity="0.4" stroke-width="1.2"/>
  <text x="146" y="65" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Same Ratio y/x &#8658; Same Slope!</text>
  <!-- Axes -->
  <line x1="46" y1="186" x2="246" y2="186" stroke="#64748B" stroke-width="1.2" marker-end="url(#ar-u9t3)"/>
  <line x1="56" y1="196" x2="56" y2="78" stroke="#64748B" stroke-width="1.2" marker-end="url(#ar-u9t3)"/>
  <text x="251" y="190" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">x</text>
  <text x="61" y="82" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">y</text>

  <!-- Ray y = x (blue) -->
  <line x1="56" y1="186" x2="174" y2="82" stroke="#2563EB" stroke-opacity="0.45" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="178" y="84" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" fill="#2563EB">y = x (v=1)</text>
  <!-- Identical parallel slope ticks along ray y = x -->
  <line x1="87" y1="158" x2="103" y2="152" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="118" y1="131" x2="134" y2="125" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="149" y1="104" x2="165" y2="98" stroke="#2563EB" stroke-width="2.2"/>

  <!-- Ray y = x/2 (green) -->
  <line x1="56" y1="186" x2="232" y2="124" stroke="#0F9D58" stroke-opacity="0.45" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="202" y="116" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" fill="#0F9D58">y = 0.5x</text>
  <line x1="102" y1="162" x2="112" y2="176" stroke="#0F9D58" stroke-width="2.2"/>
  <line x1="150" y1="145" x2="160" y2="159" stroke="#0F9D58" stroke-width="2.2"/>
  <line x1="198" y1="128" x2="208" y2="142" stroke="#0F9D58" stroke-width="2.2"/>

  <text x="146" y="206" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#64748B">Scaling (x, y) &#8594; (&#955;x, &#955;y) leaves dy/dx unchanged</text>

  <!-- Right panel: Two substitution paths -->
  <rect x="288" y="46" width="330" height="78" rx="8" fill="#2563EB" fill-opacity="0.09" stroke="#2563EB" stroke-width="1.4"/>
  <text x="302" y="65" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">Path A: Use y = vx  (when you see y/x)</text>
  <text x="302" y="83" font-family="system-ui,sans-serif" font-size="10" fill="currentColor">dy/dx = F(y/x)   &#8658;   dy/dx = v + x (dv/dx)</text>
  <text x="302" y="100" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="#0F9D58">Separates to:  dv / (F(v) &#8722; v) = dx / x</text>
  <text x="302" y="114" font-family="system-ui,sans-serif" font-size="9" fill="#64748B">After integrating, substitute back v = y/x</text>

  <rect x="288" y="138" width="330" height="78" rx="8" fill="#B8860B" fill-opacity="0.09" stroke="#B8860B" stroke-width="1.4"/>
  <text x="302" y="157" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">Path B: Use x = vy  (when you see x/y)</text>
  <text x="302" y="175" font-family="system-ui,sans-serif" font-size="10" fill="currentColor">dx/dy = G(x/y)   &#8658;   dx/dy = v + y (dv/dy)</text>
  <text x="302" y="192" font-family="system-ui,sans-serif" font-size="10" font-weight="600" fill="#0F9D58">Separates to:  dv / (G(v) &#8722; v) = dy / y</text>
  <text x="302" y="206" font-family="system-ui,sans-serif" font-size="9" fill="#64748B">Best for e^(x/y), sin(x/y), log(x/y) terms!</text>
</svg>

1. **How to Test if an Equation Is Homogeneous (The $\lambda$-Scaling Test):**
   - Rewrite the ODE as $\frac{dy}{dx} = f(x, y)$.
   - Replace every $x$ with $\lambda x$ and every $y$ with $\lambda y$ (for any non-zero $\lambda$).
   - If **every $\lambda$ cancels out completely**—i.e., $f(\lambda x, \lambda y) = \lambda^0 f(x, y) = f(x, y)$—the equation is **homogeneous of degree $0$**!
   - Quick visual check for polynomials: sum the powers of $x$ and $y$ in **every single term** of numerator and denominator. Example: in $\frac{x^2 + xy - y^2}{x\sqrt{x^2 + y^2}}$, every term has total degree $2$ ($x^2$: $2$; $xy$: $1+1=2$; $y^2$: $2$; $x\sqrt{x^2+y^2}$: $1+1=2$). Zero stray constants!

2. **Standard Method — Path A ($y = vx$):**
   - Set $y = vx$ (so $v = \frac{y}{x}$).
   - Differentiate using the product rule:
     $$\frac{dy}{dx} = v + x\frac{dv}{dx}$$
   - Replace every $y/x$ with $v$, giving $v + x\frac{dv}{dx} = F(v)$, hence $x\frac{dv}{dx} = F(v) - v$.
   - Separate variables (checking $F(v) = v$ separately for straight-line solutions $y = v_0 x$!):
     $$\int \frac{dv}{F(v) - v} = \int \frac{dx}{x} + C = \ln\lvert x \rvert + C$$
   - Substitute back $v = \frac{y}{x}$ and lock $C$ using the initial condition.

3. **Smart Mirror Method — Path B ($x = vy$):**
   - Whenever you spot $\frac{x}{y}$ trapped inside $e^{x/y}$, $\sin\left(\frac{x}{y}\right)$, $\cos\left(\frac{x}{y}\right)$, or $\log_e\left(\frac{x}{y}\right)$, **do not** force $y = vx$ (which creates messy $e^{1/v}$!).
   - Instead solve for $\frac{dx}{dy} = G\left(\frac{x}{y}\right)$, put $x = vy$, use $\frac{dx}{dy} = v + y\frac{dv}{dy}$, separate to $\frac{dv}{G(v) - v} = \frac{dy}{y}$, integrate, and replace $v = \frac{x}{y}$.

4. **Bonus — Equations Reducible to Homogeneous (Shifting the Origin):**
   - For $\frac{dy}{dx} = \frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$:
     - **Case 1 (Parallel lines, $\frac{a_1}{a_2} = \frac{b_1}{b_2}$):** This is actually **Topic 9.2**! Substitute $v = a_2 x + b_2 y$ directly.
     - **Case 2 (Intersecting lines, $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$):** Solve $a_1 h + b_1 k + c_1 = 0$ and $a_2 h + b_2 k + c_2 = 0$ for the intersection $(h, k)$. Shift axes via $x = X + h$, $y = Y + k$ (so $dx = dX$, $dy = dY$). The constants vanish, leaving a pure homogeneous ODE $\frac{dY}{dX} = \frac{a_1 X + b_1 Y}{a_2 X + b_2 Y}$!

#### Formulas, Symbols & Conditions
- Definition of homogeneous function of degree $n$:
$$g(\lambda x, \lambda y) = \lambda^n g(x, y) \quad (\lambda \neq 0)$$
- Homogeneous ODE condition: $\frac{dy}{dx} = \frac{M(x, y)}{N(x, y)}$ where $M$ and $N$ are homogeneous of the **same** degree $n$, so $\frac{dy}{dx} = F\left(\frac{y}{x}\right)$.
- Path A formula ($y = vx$, valid for $x \neq 0$ and $F(v) \neq v$):
$$\frac{dy}{dx} = v + x\frac{dv}{dx} \implies \int \frac{dv}{F(v) - v} = \log_e\lvert x \rvert + C$$
- Path B formula ($x = vy$, valid for $y \neq 0$ and $G(v) \neq v$):
$$\frac{dx}{dy} = v + y\frac{dv}{dy} \implies \int \frac{dv}{G(v) - v} = \log_e\lvert y \rvert + C$$
- Quick-check standard integrals often appearing in homogeneous ODEs:
$$\int \frac{dv}{\sqrt{1 + v^2}} = \log_e\left\lvert v + \sqrt{1 + v^2}\right\rvert, \qquad \int \frac{dv}{\sqrt{v^2 - 1}} = \log_e\left\lvert v + \sqrt{v^2 - 1}\right\rvert$$
$$\int \frac{dv}{v\log_e v} = \log_e\lvert\log_e v\rvert$$

#### Common Mistakes & Traps
- **Trap 1 (Stray constant breaks homogeneity):** $\frac{x + y + 1}{x - y}$ is **NOT** homogeneous because $+1$ has degree $0$ while $x, y$ have degree $1$! Shift the origin first.
- **Trap 2 (Writing $\frac{dy}{dx} = x\frac{dv}{dx}$ instead of $v + x\frac{dv}{dx}$):** Forgetting the product-rule term $v$ destroys every single step that follows.
- **Trap 3 (Using $y = vx$ on $e^{x/y}$ or $\cos(x/y)$):** Always switch to $\frac{dx}{dy}$ and $x = vy$ when $x/y$ is inside a transcendental function!
- **Trap 4 (Forgetting to replace $v$ back before plugging initial point — or mismatching $v_0$):** If $y(1) = 0$, then $v = \frac{0}{1} = 0$; if $x(1) = \frac{\pi}{2}$ in Path B, then $v = \frac{x}{y} = \frac{\pi}{2}$.
- **Trap 5 (Dropping the sign in $\ln\lvert x \rvert$):** When $x > 0$ is given, $\lvert x \rvert = x$; when $x < 0$, $\lvert x \rvert = -x$. Also check $\lvert 1 - v^2 \rvert$ at the initial condition!

#### JEE Main Speed Shortcuts
- **Divide-by-Highest-Power Scan:** For rational ODEs, mentally divide top and bottom by $x^n$ (largest power of $x$). Every term must become a pure power of $v = y/x$ with no leftover $x$ or $y$—if so, homogeneous!
- **Instant $d(y/x)$ / $d(x/y)$ Spotter:** Whenever you see $x\,dy - y\,dx$ sitting next to $f(y/x)$, divide by $x^2$ to get $d\left(\frac{y}{x}\right)$ immediately—you skip substituting $y = vx$ altogether!
- **Verify Degree-0 Symmetry:** If $y(x)$ solves a homogeneous ODE with $y(x_0) = y_0$, scaling both $x_0$ and $y_0$ shifts $C$ by $\ln\lvert\lambda\rvert$; write the constant as $\ln K$ so everything turns algebraic without logs!

---

### Solved Examples (Topic 9.3)

#### Example 1 (Basic Foundation)
**Question:** Solve $\frac{dy}{dx} = \frac{x + y}{x}$ for $x > 0$, given $y(1) = 0$.
**Solution:**
- Step 1: Divide numerator and denominator by $x$: $\frac{dy}{dx} = 1 + \frac{y}{x}$ (homogeneous!).
- Step 2: Substitute $y = vx \implies \frac{dy}{dx} = v + x\frac{dv}{dx}$.
- Step 3: Plug in: $v + x\frac{dv}{dx} = 1 + v \implies x\frac{dv}{dx} = 1 \implies dv = \frac{dx}{x}$.
- Step 4: Integrate: $v = \log_e x + C \implies \frac{y}{x} = \log_e x + C \implies y = x\log_e x + Cx$.
- Step 5: Plug in $x = 1, y = 0$: $0 = 0 + C \implies C = 0$. Check: $y' = \log_e x + 1 = \frac{y}{x} + 1$.
- Final Answer: $y = x\log_e x$ ($x > 0$).

#### Example 2 (Basic Foundation)
**Question:** Check whether $\frac{dy}{dx} = \frac{x^2 + y^2}{xy}$ is homogeneous, and find its general solution.
**Solution:**
- Step 1: Replace $(x, y) \to (\lambda x, \lambda y)$: $\frac{\lambda^2 x^2 + \lambda^2 y^2}{\lambda x \cdot \lambda y} = \frac{x^2 + y^2}{xy}$. Every $\lambda$ cancels $\implies$ homogeneous!
- Step 2: Set $y = vx \implies v + x\frac{dv}{dx} = \frac{1 + v^2}{v} = \frac{1}{v} + v$.
- Step 3: Subtract $v$: $x\frac{dv}{dx} = \frac{1}{v} \implies v\,dv = \frac{dx}{x}$.
- Step 4: Integrate: $\frac{v^2}{2} = \log_e\lvert x \rvert + C \implies \frac{y^2}{2x^2} = \log_e\lvert x \rvert + C \implies y^2 = x^2(2\log_e\lvert x \rvert + K)$ (where $K = 2C$).
- Step 5: Verify by differentiating: $2yy' = 2x(2\ln\lvert x \rvert + K) + 2x = \frac{2y^2}{x} + 2x = \frac{2(x^2 + y^2)}{x} \implies y' = \frac{x^2 + y^2}{xy}$. Exact match!
- Final Answer: $y^2 = x^2(2\log_e\lvert x \rvert + K)$.

#### Example 3 (Application)
**Question:** Solve $x\frac{dy}{dx} = y + x\sin\left(\frac{y}{x}\right)$ for $x > 0$, given $y(1) = \frac{\pi}{2}$.
**Solution:**
- Step 1: Divide by $x$: $\frac{dy}{dx} = \frac{y}{x} + \sin\left(\frac{y}{x}\right)$.
- Step 2: Put $y = vx$: $v + x\frac{dv}{dx} = v + \sin v \implies \csc v\,dv = \frac{dx}{x}$.
- Step 3: Recall $\int \csc v\,dv = \log_e\left\lvert\tan\frac{v}{2}\right\rvert$. Integrating gives:
$$\log_e\left\lvert\tan\frac{v}{2}\right\rvert = \log_e x + \log_e K \implies \tan\left(\frac{y}{2x}\right) = Cx$$
- Step 4: Apply $y(1) = \frac{\pi}{2}$: $\tan\left(\frac{\pi}{4}\right) = 1 = C(1) \implies C = 1$.
- Step 5: Verify: differentiate $\tan\left(\frac{y}{2x}\right) = x$: $\sec^2\left(\frac{v}{2}\right)\frac{v'}{2} = 1 = \frac{\tan(v/2)}{x} \implies xv' = 2\sin\frac{v}{2}\cos\frac{v}{2} = \sin v$. Exact!
- Final Answer: $\tan\left(\frac{y}{2x}\right) = x$.

#### Example 4 (Application)
**Question:** Find the general solution of $\left(1 + e^{x/y}\right)dx + e^{x/y}\left(1 - \frac{x}{y}\right)dy = 0$.
**Solution:**
- Step 1: Notice $\frac{x}{y}$ sits inside the exponential, so use **Path B**: $x = vy$, giving $dx = v\,dy + y\,dv$.
- Step 2: Substitute directly into the differential form:
$$(1 + e^v)(v\,dy + y\,dv) + e^v(1 - v)\,dy = 0$$
- Step 3: Group $dy$ terms and $dv$ terms:
$$\big(v + ve^v + e^v - ve^v\big)\,dy + y(1 + e^v)\,dv = 0 \implies (v + e^v)\,dy + y(1 + e^v)\,dv = 0$$
- Step 4: Separate variables: $\frac{1 + e^v}{v + e^v}\,dv + \frac{dy}{y} = 0$. Notice $\frac{d}{dv}(v + e^v) = 1 + e^v$!
- Step 5: Integrate: $\log_e\lvert v + e^v \rvert + \log_e\lvert y \rvert = \log_e K \implies y(v + e^v) = C$.
- Step 6: Replace $v = \frac{x}{y}$: $x + ye^{x/y} = C$.
- Final Answer: $x + ye^{x/y} = C$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the solution curve of $\frac{dy}{dx} = \frac{x + y - 1}{x - y - 1}$ passing through $(2, 0)$.
**Solution:**
- Step 1: Constants $-1$ prevent this from being homogeneous directly. Check ratio of coefficients: $\frac{1}{1} \neq \frac{1}{-1}$, so lines intersect!
- Step 2: Solve $h + k - 1 = 0$ and $h - k - 1 = 0$. Adding gives $2h = 2 \implies h = 1$, so $k = 0$.
- Step 3: Shift variables: $X = x - 1$, $Y = y$, with $dX = dx$ and $dY = dy$:
$$\frac{dY}{dX} = \frac{X + Y}{X - Y}$$
- Step 4: Put $Y = vX$: $v + X\frac{dv}{dX} = \frac{1 + v}{1 - v} \implies X\frac{dv}{dX} = \frac{1 + v - v + v^2}{1 - v} = \frac{1 + v^2}{1 - v}$.
- Step 5: Separate and integrate:
$$\int \left(\frac{1}{1 + v^2} - \frac{v}{1 + v^2}\right)dv = \int \frac{dX}{X} \implies \tan^{-1} v - \frac{1}{2}\log_e(1 + v^2) = \log_e\lvert X \rvert + C$$
- Step 6: Combine logs: $\tan^{-1} v = \frac{1}{2}\log_e\big(X^2(1 + v^2)\big) + C = \frac{1}{2}\log_e(X^2 + Y^2) + C$. Replace $X = x - 1, Y = y$:
$$\tan^{-1}\left(\frac{y}{x - 1}\right) = \frac{1}{2}\log_e\big((x - 1)^2 + y^2\big) + C$$
- Step 7: Plug in $(2, 0)$: $\tan^{-1}(0) = \frac{1}{2}\log_e(1 + 0) + C \implies C = 0$.
- Final Answer: $\tan^{-1}\left(\frac{y}{x - 1}\right) = \frac{1}{2}\log_e\big((x - 1)^2 + y^2\big)$.

---

### Try These (Topic 9.3)

1. **[Conceptual]** Which of the following is **NOT** a homogeneous differential equation?
a) $\frac{dy}{dx} = \frac{x + y}{x}$
b) $\frac{dy}{dx} = \frac{x^2 + y^2}{xy}$
c) $\frac{dy}{dx} = \frac{x^2 + y}{x^2}$
d) $\frac{dy}{dx} = \sin\left(\frac{y}{x}\right)$

2. **[Conceptual]** Under the substitution $y = vx$, the derivative $\frac{dy}{dx}$ becomes:
a) $x\frac{dv}{dx}$
b) $v + x\frac{dv}{dx}$
c) $v - x\frac{dv}{dx}$
d) $v + y\frac{dv}{dx}$

3. **[Conceptual]** The function $f(x, y) = \frac{x^3 + y^3}{x + y}$ is homogeneous of degree:
a) $0$
b) $1$
c) $2$
d) $3$

4. **[Conceptual]** To solve $y\frac{dx}{dy} = x\left(1 + e^{x/y}\right)$ in the cleanest possible way, the best substitution is:
a) $x = vy$
b) $y = vx$
c) $v = x + y$
d) $v = e^x$

5. **[Conceptual]** The general solution of $x\,dy - y\,dx = 0$ (for $x > 0$) is:
a) $y = Cx$
b) $xy = C$
c) $y^2 + x^2 = C$
d) $y = Ce^x$

6. **[Conceptual]** The general solution of $x\frac{dy}{dx} = y + \sqrt{x^2 + y^2}$ (for $x > 0$) is:
a) $y + \sqrt{x^2 + y^2} = C$
b) $y - \sqrt{x^2 + y^2} = Cx$
c) $x^2 + y^2 = Cx$
d) $y + \sqrt{x^2 + y^2} = Cx^2$

7. **[Conceptual]** The general solution of $\frac{dy}{dx} = \frac{y}{x} + \tan\left(\frac{y}{x}\right)$ is:
a) $\cos\left(\frac{y}{x}\right) = Cx$
b) $\sin\left(\frac{y}{x}\right) = Cx$
c) $\tan\left(\frac{y}{x}\right) = Cx$
d) $\sin\left(\frac{y}{x}\right) = \frac{C}{x}$

8. **[Conceptual]** The general solution of $(x^2 - y^2)\,dx + 2xy\,dy = 0$ is:
a) $x^2 + y^2 = Cx$
b) $x^2 - y^2 = Cx$
c) $x^2 + y^2 = Cy$
d) $xy = C(x^2 + y^2)$

9. **[Conceptual]** If $y = y(x)$ satisfies $\frac{dy}{dx} = \frac{y}{x} + \frac{y^2}{x^2}$ ($x > 0$) with $y(1) = -1$, then $y(e)$ equals:
a) $\frac{e}{2}$
b) $-e$
c) $-\frac{e}{2}$
d) $-\frac{1}{e}$

10. **[Conceptual]** To reduce $\frac{dy}{dx} = \frac{2x + y - 3}{x - y}$ to a homogeneous equation, we shift the origin to $(h, k)$ equal to:
a) $(2, 1)$
b) $(1, 1)$
c) $(1, -1)$
d) $(-1, 1)$

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Let the solution curve of the differential equation $x\,dy - y\,dx = \sqrt{x^2 + y^2}\,dx$, $x > 0$, $y(1) = 0$, be $y = y(x)$. Then $y(3)$ is equal to:
a) $1$
b) $4$
c) $2$
d) $6$

12. **[JEE Main 2025 Jan]** Let $x = x(y)$ be the solution of the differential equation $y = \left(x - y\frac{dx}{dy}\right)\sin\left(\frac{x}{y}\right)$, $y > 0$, and $x(1) = \frac{\pi}{2}$. Then $\cos(x(2))$ is equal to:
a) $1 - 2(\log_e 2)^2$
b) $1 - 2\log_e 2$
c) $2\log_e 2 - 1$
d) $2(\log_e 2)^2 - 1$

13. **[JEE Main 2024 Apr — 09 Apr Shift 1]** The solution of the differential equation $(x^2 + y^2)\,dx - 5xy\,dy = 0$, $y(1) = 0$, is:
a) $\lvert x^2 - 2y^2 \rvert^6 = x$
b) $\lvert x^2 - 4y^2 \rvert^6 = x$
c) $\lvert x^2 - 4y^2 \rvert^5 = x^2$
d) $\lvert x^2 - 2y^2 \rvert^5 = x^2$

14. **[JEE Main 2024 Jan — 31 Jan Shift 1]** The solution curve of the differential equation $y\frac{dx}{dy} = x(\log_e x - \log_e y + 1)$, $x > 0, y > 0$, passing through the point $(e, 1)$ is:
a) $\left\lvert\log_e\frac{y}{x}\right\rvert = x$
b) $\left\lvert\log_e\frac{y}{x}\right\rvert = y^2$
c) $\left\lvert\log_e\frac{x}{y}\right\rvert = y$
d) $2\left\lvert\log_e\frac{x}{y}\right\rvert = y + 1$

15. **[JEE Main 2023 Apr — 10 Apr Shift 1]** The slope of the tangent at any point $(x, y)$ on a curve $y = y(x)$ is $\frac{x^2 + y^2}{2xy}$, $x > 0$. If $y(2) = 0$, then a value of $y(8)$ is:
a) $-4\sqrt{2}$
b) $2\sqrt{3}$
c) $-2\sqrt{3}$
d) $4\sqrt{3}$

### Answer Key (Topic 9.3)

1. c
2. b
3. c
4. a
5. a
6. d
7. b
8. a
9. c
10. b
11. b
12. d
13. c
14. c
15. d

### Step-by-Step Solutions (Topic 9.3)

1. **c:** Test scaling $(x, y) \to (\lambda x, \lambda y)$ in option **c**: $\frac{\lambda^2 x^2 + \lambda y}{\lambda^2 x^2} = 1 + \frac{y}{\lambda x^2}$. Since $\lambda$ does not cancel, it is NOT homogeneous. Options a, b, d all depend purely on $y/x$.
2. **b:** Differentiating $y = vx$ by the product rule with respect to $x$ gives $\frac{dy}{dx} = v\cdot 1 + x\frac{dv}{dx} = v + x\frac{dv}{dx}$.
3. **c:** Compute $f(\lambda x, \lambda y) = \frac{\lambda^3(x^3 + y^3)}{\lambda(x + y)} = \lambda^2 f(x, y)$. Hence degree of homogeneity is $2$.
4. **a:** Because $\frac{x}{y}$ appears inside the exponential $e^{x/y}$, setting $x = vy$ (with $\frac{dx}{dy} = v + y\frac{dv}{dy}$) immediately reduces the equation to $v + y\frac{dv}{dy} = v(1 + e^v)$, i.e., $y\frac{dv}{dy} = ve^v$.
5. **a:** Separate: $\frac{dy}{y} = \frac{dx}{x}$ (also $y = 0$ corresponds to $C = 0$). Integrating gives $y = Cx$.
6. **d:** Divide by $x$ ($x > 0$): $\frac{dy}{dx} = \frac{y}{x} + \sqrt{1 + (y/x)^2}$. Put $y = vx$: $x\frac{dv}{dx} = \sqrt{1 + v^2} \implies \frac{dv}{\sqrt{1 + v^2}} = \frac{dx}{x}$. Integrate: $\log_e(v + \sqrt{1 + v^2}) = \log_e x + \log_e C \implies v + \sqrt{1 + v^2} = Cx$. Replace $v = y/x$ and multiply by $x$: $y + \sqrt{x^2 + y^2} = Cx^2$.
7. **b:** Put $y = vx$: $v + x\frac{dv}{dx} = v + \tan v \implies \cot v\,dv = \frac{dx}{x}$. Integrate: $\log_e\lvert\sin v\rvert = \log_e\lvert x \rvert + \log_e K \implies \sin\left(\frac{y}{x}\right) = Cx$.
8. **a:** Rewrite as $\frac{dy}{dx} = \frac{y^2 - x^2}{2xy}$. Put $y = vx$: $v + x\frac{dv}{dx} = \frac{v^2 - 1}{2v} \implies x\frac{dv}{dx} = -\frac{v^2 + 1}{2v}$. Separate: $\frac{2v}{v^2 + 1}\,dv = -\frac{dx}{x}$. Integrate: $\log_e(1 + v^2) = -\log_e\lvert x \rvert + \log_e K \implies \lvert x \rvert(1 + y^2/x^2) = K \implies x^2 + y^2 = Cx$ (absorbing the sign of $x$ into $C$).
9. **c:** Put $y = vx$: $v + x\frac{dv}{dx} = v + v^2 \implies \frac{dv}{v^2} = \frac{dx}{x}$. Integrate: $-\frac{1}{v} = \log_e x + C$, i.e., $-\frac{x}{y} = \log_e x + C$. Use $y(1) = -1$: $1 = 0 + C \implies C = 1$. So $y = -\frac{x}{1 + \log_e x}$. At $x = e$: $y(e) = -\frac{e}{1 + 1} = -\frac{e}{2}$.
10. **b:** Solve $2h + k - 3 = 0$ and $h - k = 0$. Substituting $k = h$ into the first gives $3h = 3 \implies h = 1, k = 1$. So $(h, k) = (1, 1)$.
11. **b:** Divide by $x$ ($x > 0$): $\frac{dy}{dx} = \frac{y}{x} + \sqrt{1 + \left(\frac{y}{x}\right)^2}$. Set $y = vx$: $x\frac{dv}{dx} = \sqrt{1 + v^2} \implies \frac{dv}{\sqrt{1 + v^2}} = \frac{dx}{x}$. Integrate: $\log_e(v + \sqrt{1 + v^2}) = \log_e x + C$. Using $y(1) = 0 \implies v = 0$ at $x = 1$, so $C = 0$. Hence $\frac{y + \sqrt{x^2 + y^2}}{x} = x \implies y + \sqrt{x^2 + y^2} = x^2$. At $x = 3$: $y + \sqrt{9 + y^2} = 9 \implies \sqrt{9 + y^2} = 9 - y$. Square (checking $y \le 9$): $9 + y^2 = 81 - 18y + y^2 \implies 18y = 72 \implies y = 4$ (valid since $4 \le 9$ and $4 + 5 = 9$).
12. **d:** Multiply by $dy$: $y\,dy = (x\,dy - y\,dx)\sin\left(\frac{x}{y}\right)$. Divide by $y^2$ (note $y > 0$):
$$\frac{dy}{y} = \sin\left(\frac{x}{y}\right)\cdot\frac{x\,dy - y\,dx}{y^2} = -\sin\left(\frac{x}{y}\right)\,d\left(\frac{x}{y}\right)$$
(Equivalently, put $x = vy$ to get $y\,dy = -y^2\sin v\,dv \implies \frac{dy}{y} = -\sin v\,dv$.) Integrate: $\log_e y = \cos\left(\frac{x}{y}\right) + C$. At $y = 1, x = \frac{\pi}{2}$: $0 = \cos\left(\frac{\pi}{2}\right) + C \implies C = 0$. Thus $\cos\left(\frac{x}{y}\right) = \log_e y$. At $y = 2$: $\cos\left(\frac{x(2)}{2}\right) = \log_e 2$. By double-angle identity:
$$\cos(x(2)) = 2\cos^2\left(\frac{x(2)}{2}\right) - 1 = 2(\log_e 2)^2 - 1$$
13. **c:** Rewrite as $\frac{dy}{dx} = \frac{x^2 + y^2}{5xy}$. Put $y = vx$: $v + x\frac{dv}{dx} = \frac{1 + v^2}{5v} \implies x\frac{dv}{dx} = \frac{1 - 4v^2}{5v}$. Separate:
$$\frac{5v}{1 - 4v^2}\,dv = \frac{dx}{x}$$
Let $u = 1 - 4v^2 \implies du = -8v\,dv$: $-\frac{5}{8}\log_e\lvert 1 - 4v^2 \rvert = \log_e\lvert x \rvert + C$. Multiply by $8$: $\log_e\left(x^8 \lvert 1 - 4v^2 \rvert^5\right) = K \implies x^8 \left\lvert\frac{x^2 - 4y^2}{x^2}\right\rvert^5 = A \implies \lvert x^2 - 4y^2 \rvert^5 = A x^2$. Plug in $(1, 0)$: $1 = A \implies \lvert x^2 - 4y^2 \rvert^5 = x^2$.
14. **c:** Rewrite as $\frac{dx}{dy} = \frac{x}{y}\left(\log_e\frac{x}{y} + 1\right)$. Put $x = vy$ (so $\frac{dx}{dy} = v + y\frac{dv}{dy}$):
$$v + y\frac{dv}{dy} = v(\log_e v + 1) \implies y\frac{dv}{dy} = v\log_e v \implies \frac{dv}{v\log_e v} = \frac{dy}{y}$$
Put $t = \log_e v \implies dt = \frac{dv}{v}$: $\log_e\lvert\log_e v\rvert = \log_e y + \log_e K \implies \left\lvert\log_e\frac{x}{y}\right\rvert = Ky$ (since $y > 0$). Plug in $(e, 1)$: $\lvert\log_e e\rvert = 1 = K(1) \implies K = 1$. Hence $\left\lvert\log_e\frac{x}{y}\right\rvert = y$.
15. **d:** Given $\frac{dy}{dx} = \frac{x^2 + y^2}{2xy}$. Put $y = vx$: $v + x\frac{dv}{dx} = \frac{1 + v^2}{2v} \implies x\frac{dv}{dx} = \frac{1 - v^2}{2v}$. Separate:
$$\frac{2v}{1 - v^2}\,dv = \frac{dx}{x}$$
Integrate: $-\log_e\lvert 1 - v^2 \rvert = \log_e x + C \implies x\lvert 1 - v^2 \rvert = K \implies \lvert x^2 - y^2 \rvert = Kx$. Plug in $(2, 0)$: $4 = 2K \implies K = 2$. At $(2, 0)$, $x^2 - y^2 > 0$, so $x^2 - y^2 = 2x \implies y^2 = x^2 - 2x$. Check: $2yy' = 2x - 2 = \frac{x^2 + (x^2 - 2x)}{x} = \frac{x^2 + y^2}{x}$. At $x = 8$: $y^2 = 64 - 16 = 48 \implies y = \pm 4\sqrt{3}$. Matching options gives $4\sqrt{3}$.

---

## Topic 9.4: First-Order Linear Differential Equations & Integrating Factor

### Full Detailed Explanation

#### Everyday Intuition
Imagine pouring tea into a cup that is slowly cooling down while a tiny heater keeps adding warmth. The rate of change of temperature depends on **two** things at once:
1. A term proportional to the current amount itself ($+ p(x)y$), and
2. An outside driving term that depends only on $x$ ($= q(x)$).

That is a **first-order linear differential equation**: $\frac{dy}{dx} + p(x)y = q(x)$. You cannot separate $x$ and $y$ directly because they are added together! Instead, you multiply the whole equation by a "magic multiplier" called the **Integrating Factor ($\text{IF}$)**. The moment you multiply by $\text{IF}$, the entire left-hand side snaps shut into the exact product-rule derivative $\frac{d}{dx}(y \cdot \text{IF})$—and one single integration finishes the problem!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="4-Step Pipeline for Solving a First-Order Linear Differential Equation using Integrating Factor" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u9t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u9t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="203" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">4-Step Integrating Factor Pipeline (Linear ODE)</text>

  <rect x="20" y="54" width="132" height="72" rx="7" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.5"/>
  <text x="86" y="75" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Step 1: Standard</text>
  <text x="86" y="94" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">dy/dx + P(x)y = Q(x)</text>
  <text x="86" y="112" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Coeff of dy/dx = 1</text>

  <line x1="152" y1="90" x2="173" y2="90" stroke="#2563EB" stroke-width="1.7" marker-end="url(#ab-u9t4)"/>

  <rect x="176" y="54" width="132" height="72" rx="7" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.5"/>
  <text x="242" y="75" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">Step 2: Find IF</text>
  <text x="242" y="94" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">IF = e^(∫ P(x) dx)</text>
  <text x="242" y="112" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Drop + C in ∫P dx</text>

  <line x1="308" y1="90" x2="329" y2="90" stroke="#2563EB" stroke-width="1.7" marker-end="url(#ab-u9t4)"/>

  <rect x="332" y="54" width="132" height="72" rx="7" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="398" y="75" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Step 3: Collapse</text>
  <text x="398" y="94" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">d(y · IF) = Q · IF dx</text>
  <text x="398" y="112" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Exact product rule</text>

  <line x1="464" y1="90" x2="485" y2="90" stroke="#0F9D58" stroke-width="1.7" marker-end="url(#ag-u9t4)"/>

  <rect x="488" y="54" width="132" height="72" rx="7" fill="#DC2626" fill-opacity="0.11" stroke="#DC2626" stroke-width="1.5"/>
  <text x="554" y="75" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">Step 4: Integrate</text>
  <text x="554" y="94" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">y·IF = ∫ Q·IF dx + C</text>
  <text x="554" y="112" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Plug initial condition</text>

  <rect x="28" y="144" width="584" height="46" rx="7" fill="#64748B" fill-opacity="0.08" stroke="#64748B" stroke-opacity="0.4" stroke-width="1.1"/>
  <text x="320" y="164" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="currentColor">Symmetric Form: If x appears linearly, flip it to  dx/dy + P(y)x = Q(y)</text>
  <text x="320" y="180" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Then IF = e^(∫ P(y) dy) and x · IF = ∫ Q(y) · IF dy + C</text>
</svg>

1. **Why the Integrating Factor Works (Zero Magic!):**
   - Start with $\frac{dy}{dx} + p(x)y = q(x)$. Multiply by an unknown positive function $\mu(x)$:
     $$\mu(x)\frac{dy}{dx} + \mu(x)p(x)y = \mu(x)q(x)$$
   - Recall the product rule from Unit 07: $\frac{d}{dx}(\mu y) = \mu\frac{dy}{dx} + \mu' y$.
   - Compare terms: we simply need $\mu' = \mu p(x) \implies \frac{\mu'}{\mu} = p(x) \implies \ln \mu = \int p(x)\,dx \implies \mu(x) = e^{\int p(x)\,dx}$!
   - Once you multiply by $\text{IF} = e^{\int p(x)\,dx}$, the left side is **guaranteed** to equal $\frac{d}{dx}(y \cdot \text{IF})$.

2. **Standard Form Rule:**
   - **ALWAYS** divide through so that the coefficient of $\frac{dy}{dx}$ is **strictly $+1$** before reading $p(x)$ and $q(x)$!
   - Watch the sign of $p(x)$: in $\frac{dy}{dx} - \frac{2}{x}y = x$, we have $p(x) = -\frac{2}{x}$, NOT $+\frac{2}{x}$!

3. **Simplifying $e^{k\ln f(x)}$:**
   - Use $e^{k\ln f(x)} = (f(x))^k$!
   - Examples: $e^{-\ln x} = \frac{1}{x}$, $e^{2\ln(\sec x)} = \sec^2 x$, $e^{\frac{1}{2}\ln(1+x^2)} = \sqrt{1+x^2}$, $e^{-\ln(x^2-4)} = \frac{1}{x^2-4}$.

4. **When to Flip to Linear in $x$:**
   - If you see terms like $y^2$, $\sin y$, or $\tan^{-1} y$ mixed with a single linear $x$, rewrite it as $\frac{dx}{dy} + p(y)x = q(y)$!

#### Formulas, Symbols & Conditions
- Linear ODE in $y$ (standard form):
$$\frac{dy}{dx} + p(x)y = q(x)$$
- Integrating Factor ($\text{IF}$):
$$\text{IF} = e^{\int p(x)\,dx}$$
- General solution:
$$y \cdot (\text{IF}) = \int q(x) \cdot (\text{IF})\,dx + C$$
- Linear ODE in $x$:
$$\frac{dx}{dy} + p(y)x = q(y), \qquad \text{IF} = e^{\int p(y)\,dy}, \qquad x \cdot (\text{IF}) = \int q(y) \cdot (\text{IF})\,dy + C$$
- Key restriction: $p(x), q(x)$ must be continuous on the interval containing the initial condition (do not cross zeros of the denominator of $p(x)$).

#### Common Mistakes & Traps
- **Trap 1 (Reading $p(x)$ before dividing by the coefficient of $\frac{dy}{dx}$):** In $x\frac{dy}{dx} + 2y = x^3$, $p(x) = \frac{2}{x}$, NOT $2$!
- **Trap 2 (Dropping the minus sign inside $p(x)$):** In $\frac{dy}{dx} - y\tan x = \sec x$, $p(x) = -\tan x \implies \int (-\tan x)\,dx = \ln|\cos x| \implies \text{IF} = \cos x$ (NOT $\sec x$!).
- **Trap 3 (Forgetting to multiply $q(x)$ by $\text{IF}$ or forgetting $+C$ before solving for $y$):** Always write $y \cdot \text{IF} = \int q \cdot \text{IF}\,dx + C$, and plug the initial condition **right there** before dividing by $\text{IF}$!
- **Trap 4 (Wrong sign in $e^{-\ln f(x)}$):** $e^{-\ln x} = x^{-1} = \frac{1}{x}$, NOT $-x$!

#### JEE Main Speed Shortcuts
- **Immediate $\text{IF}$ recognition:** $p = -\frac{n}{x} \Rightarrow \text{IF} = \frac{1}{x^n}$; $p = \frac{2x}{1+x^2} \Rightarrow \text{IF} = 1 + x^2$; $p = \frac{x}{1+x^2} \Rightarrow \text{IF} = \sqrt{1+x^2}$; $p = \tan x \Rightarrow \text{IF} = \sec x$; $p = -\tan x \Rightarrow \text{IF} = \cos x$.
- **Integral-equation Leibniz trick:** When given $a(x)f(x) + b(x) = c\int_k^x g(t, f(t))\,dt$, plug $x = k$ first to get the hidden initial condition $f(k)$, then differentiate both sides to turn it into a linear ODE!
- **Check your final answer by plugging back** at $x_0$ (does $y(x_0) = y_0$?) and computing $y'(x_0) + p(x_0)y(x_0) \stackrel{?}{=} q(x_0)$!

---

### Solved Examples (Topic 9.4)

#### Example 1 (Basic Foundation)
**Question:** Solve $\frac{dy}{dx} + 2y = 6e^x$ given $y(0) = 1$.
**Solution:**
- Step 1: Standard form with $p(x) = 2$, $q(x) = 6e^x$.
- Step 2: $\text{IF} = e^{\int 2\,dx} = e^{2x}$.
- Step 3: $y e^{2x} = \int 6e^x \cdot e^{2x}\,dx = \int 6e^{3x}\,dx = 2e^{3x} + C$.
- Step 4: Plug $x = 0, y = 1$: $1(1) = 2(1) + C \implies C = -1$.
- Step 5: Divide by $e^{2x}$: $y = 2e^x - e^{-2x}$.

#### Example 2 (Basic Foundation)
**Question:** Solve $x\frac{dy}{dx} + 2y = x^2$ ($x > 0$) with $y(1) = 1$.
**Solution:**
- Step 1: Divide by $x$: $\frac{dy}{dx} + \frac{2}{x}y = x$. Here $p(x) = \frac{2}{x}$, $q(x) = x$.
- Step 2: $\text{IF} = e^{\int \frac{2}{x}\,dx} = e^{2\ln x} = x^2$.
- Step 3: $y x^2 = \int x \cdot x^2\,dx = \frac{x^4}{4} + C$.
- Step 4: Plug $x = 1, y = 1$: $1 = \frac{1}{4} + C \implies C = \frac{3}{4}$.
- Step 5: $y = \frac{x^2}{4} + \frac{3}{4x^2}$.

#### Example 3 (Application)
**Question:** Solve $\frac{dy}{dx} + y\cot x = 2\cos x$ for $x \in (0, \pi)$ with $y\left(\frac{\pi}{2}\right) = 1$.
**Solution:**
- Step 1: $p(x) = \cot x \implies \int \cot x\,dx = \ln(\sin x) \implies \text{IF} = \sin x$ (since $\sin x > 0$ on $(0, \pi)$).
- Step 2: $y\sin x = \int 2\cos x \sin x\,dx = \int \sin 2x\,dx$? Wait: even simpler, $\int 2\sin x\cos x\,dx = \sin^2 x + C$!
- Step 3: Plug $x = \frac{\pi}{2}, y = 1$: $1(1) = 1^2 + C \implies C = 0$.
- Step 4: $y\sin x = \sin^2 x \implies y = \sin x$.

#### Example 4 (Application)
**Question:** Solve $(1 + y^2)\,dx = (\tan^{-1} y - x)\,dy$ with $x(0) = 0$.
**Solution:**
- Step 1: Recognize $x$ appears linearly! Rewrite as $\frac{dx}{dy} + \frac{1}{1 + y^2}x = \frac{\tan^{-1} y}{1 + y^2}$.
- Step 2: $\text{IF} = e^{\int \frac{dy}{1+y^2}} = e^{\tan^{-1} y}$.
- Step 3: $x e^{\tan^{-1} y} = \int \frac{\tan^{-1} y}{1+y^2} e^{\tan^{-1} y}\,dy$. Put $t = \tan^{-1} y$: $\int t e^t\,dt = e^t(t - 1) + C$.
- Step 4: Plug $y = 0, x = 0$ ($t = 0$): $0 = 1(-1) + C \implies C = 1$.
- Step 5: $x = \tan^{-1} y - 1 + e^{-\tan^{-1} y}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Solve $(x^2 + 1)\frac{dy}{dx} + 2xy = 4x^2$ with $y(0) = 0$, and find $y(1)$.
**Solution:**
- Step 1: Divide by $x^2 + 1$: $\frac{dy}{dx} + \frac{2x}{x^2+1}y = \frac{4x^2}{x^2+1}$.
- Step 2: $\text{IF} = e^{\ln(x^2+1)} = x^2 + 1$.
- Step 3: $y(x^2 + 1) = \int 4x^2\,dx = \frac{4}{3}x^3 + C$.
- Step 4: Plug $x = 0, y = 0$: $C = 0$. Thus $y = \frac{4x^3}{3(x^2 + 1)}$.
- Step 5: At $x = 1$: $y(1) = \frac{4}{6} = \frac{2}{3}$.

---

### Try These (Topic 9.4)

1. **[Conceptual]** The integrating factor of $\frac{dy}{dx} + \frac{3}{x}y = x^2$ ($x > 0$) is:
a) $x^2$
b) $x^3$
c) $\frac{1}{x^3}$
d) $e^{3x}$

2. **[Conceptual]** The integrating factor of $\frac{dy}{dx} - y\tan x = \cos x$ on $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ is:
a) $\sec x$
b) $\cos x$
c) $\sin x$
d) $e^{\tan x}$

3. **[Conceptual]** The integrating factor of $(1 + x^2)\frac{dy}{dx} - 2xy = (1 + x^2)^2$ is:
a) $1 + x^2$
b) $\frac{1}{1 + x^2}$
c) $\sqrt{1 + x^2}$
d) $\frac{1}{(1 + x^2)^2}$

4. **[Conceptual]** The solution of $\frac{dy}{dx} + y = 1$ with $y(0) = 2$ is:
a) $y = 1 + e^{-x}$
b) $y = 1 + e^x$
c) $y = 2e^{-x}$
d) $y = 1 - e^{-x}$

5. **[Conceptual]** For the linear ODE $\frac{dx}{dy} + \frac{x}{y} = 2y$ ($y > 0$), the integrating factor is:
a) $e^y$
b) $\frac{1}{y}$
c) $y$
d) $y^2$

6. **[Conceptual]** If $\frac{dy}{dx} + y = e^{-x}$ and $y(0) = 0$, then $y(1)$ equals:
a) $e^{-1}$
b) $2e^{-1}$
c) $1 - e^{-1}$
d) $e$

7. **[Conceptual]** The integrating factor of $x\log_e x \frac{dy}{dx} + y = 2\log_e x$ ($x > 1$) is:
a) $x$
b) $\frac{1}{x}$
c) $\log_e x$
d) $e^x$

8. **[Conceptual]** If $x\frac{dy}{dx} - y = x^2$ ($x > 0$) and $y(1) = 0$, then $y(2)$ equals:
a) $1$
b) $2$
c) $3$
d) $4$

9. **[Conceptual]** The integrating factor of $\frac{dy}{dx} + (\sec^2 x)y = \tan x\sec^2 x$ is:
a) $\sec x$
b) $e^{\tan x}$
c) $e^{\sec x}$
d) $\tan x$

10. **[Conceptual]** If $\frac{dx}{dy} + 2x = 4$ and $x(0) = 3$, then $x(\ln 2)$ equals:
a) $\frac{9}{4}$
b) $\frac{5}{2}$
c) $\frac{3}{2}$
d) $2$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Let $y = y(x)$ be the solution of the differential equation $\sec x\frac{dy}{dx} - 2y = 2 + 3\sin x$, $x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, $y(0) = -\frac{7}{4}$. Then $y\left(\frac{\pi}{6}\right)$ is equal to:
a) $-\frac{5}{4}$
b) $-\frac{5}{2}$
c) $-3\sqrt{3} - \frac{7}{4}$
d) $-3\sqrt{2} - \frac{7}{4}$

12. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Let $y = y(x)$ be the solution of the differential equation $x\frac{dy}{dx} - y = x^2\cot x$, $x \in (0, \pi)$. If $y\left(\frac{\pi}{2}\right) = \frac{\pi}{2}$, then $6y\left(\frac{\pi}{6}\right) - 8y\left(\frac{\pi}{4}\right)$ is equal to:
a) $3\pi$
b) $\pi$
c) $-\pi$
d) $-3\pi$

13. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Let $y = y(x)$ be the solution curve of the differential equation $(1 + x^2)\,dy + (y - \tan^{-1} x)\,dx = 0$, $y(0) = 1$. Then the value of $y(1)$ is:
a) $\frac{4}{e^{\pi/4}} + \frac{\pi}{2} - 1$
b) $\frac{2}{e^{\pi/4}} + \frac{\pi}{4} - 1$
c) $\frac{2}{e^{\pi/4}} - \frac{\pi}{4} - 1$
d) $\frac{4}{e^{\pi/4}} - \frac{\pi}{2} - 1$

14. **[JEE Main 2025 Apr]** Let $g$ be a differentiable function such that $\int_0^x g(t)\,dt = x - \int_0^x t g(t)\,dt$, $x \ge 0$, and let $y = y(x)$ satisfy the differential equation $\frac{dy}{dx} - y\tan x = 2(x + 1)\sec x\,g(x)$, $x \in \left[0, \frac{\pi}{2}\right)$. If $y(0) = 0$, then $y\left(\frac{\pi}{3}\right)$ is equal to:
a) $\frac{2\pi}{3\sqrt{3}}$
b) $\frac{4\pi}{3}$
c) $\frac{2\pi}{3}$
d) $\frac{4\pi}{3\sqrt{3}}$

15. **[JEE Main 2025 Apr]** Let $y = y(x)$ be the solution of the differential equation $(x^2 + 1)y' - 2xy = (x^4 + 2x^2 + 1)\cos x$, $y(0) = 1$. Then $\int_{-3}^{3} y(x)\,dx$ is:
a) $24$
b) $36$
c) $30$
d) $18$

### Answer Key (Topic 9.4)

1. b
2. b
3. b
4. a
5. c
6. a
7. c
8. b
9. b
10. a
11. b
12. c
13. b
14. b
15. a

### Step-by-Step Solutions (Topic 9.4)

1. **b:** $\text{IF} = e^{\int (3/x)\,dx} = e^{3\ln x} = x^3$.
2. **b:** $p(x) = -\tan x \implies \int (-\tan x)\,dx = \ln(\cos x) \implies \text{IF} = \cos x$.
3. **b:** Divide by $1 + x^2$: $p(x) = -\frac{2x}{1 + x^2} \implies \text{IF} = e^{-\ln(1+x^2)} = \frac{1}{1 + x^2}$.
4. **a:** $y e^x = \int e^x\,dx = e^x + C$. At $x = 0, y = 2$: $C = 1$, so $y = 1 + e^{-x}$.
5. **c:** $p(y) = \frac{1}{y} \implies \text{IF} = e^{\int (1/y)\,dy} = e^{\ln y} = y$.
6. **a:** $\text{IF} = e^x$. $y e^x = \int e^{-x} \cdot e^x\,dx = x + C$. Since $y(0) = 0$, $C = 0 \implies y = x e^{-x} \implies y(1) = e^{-1}$.
7. **c:** Divide by $x\ln x$: $p(x) = \frac{1}{x\ln x}$. Substitute $u = \ln x$: $\int \frac{du}{u} = \ln(\ln x) \implies \text{IF} = \ln x$.
8. **b:** Divide by $x$: $\frac{dy}{dx} - \frac{y}{x} = x \implies \text{IF} = \frac{1}{x}$. Then $\frac{y}{x} = x + C$. From $y(1) = 0$: $C = -1 \implies y = x^2 - x \implies y(2) = 4 - 2 = 2$.
9. **b:** $\text{IF} = e^{\int \sec^2 x\,dx} = e^{\tan x}$.
10. **a:** $\text{IF} = e^{2y} \implies x e^{2y} = 2e^{2y} + C$. At $y = 0, x = 3$: $C = 1 \implies x = 2 + e^{-2y}$. At $y = \ln 2$: $e^{-2\ln 2} = \frac{1}{4} \implies x = \frac{9}{4}$.
11. **b:** Divide by $\sec x$: $\frac{dy}{dx} - 2\cos x\,y = (2 + 3\sin x)\cos x$. $\text{IF} = e^{-2\sin x}$. Put $t = \sin x$ ($dt = \cos x\,dx$): $y e^{-2t} = \int (2 + 3t)e^{-2t}\,dt = -e^{-2t} + 3\left[\frac{t e^{-2t}}{-2} - \frac{e^{-2t}}{4}\right] + C = e^{-2t}\left(-\frac{7}{4} - \frac{3}{2}t\right) + C$. Thus $y = -\frac{7}{4} - \frac{3}{2}\sin x + C e^{2\sin x}$. Plug $y(0) = -\frac{7}{4}$: $C = 0$. Therefore $y\left(\frac{\pi}{6}\right) = -\frac{7}{4} - \frac{3}{2}\left(\frac{1}{2}\right) = -\frac{7}{4} - \frac{3}{4} = -\frac{5}{2}$.
12. **c:** Divide by $x$: $\frac{dy}{dx} - \frac{y}{x} = x\cot x$. $\text{IF} = \frac{1}{x}$. Then $\frac{y}{x} = \int \cot x\,dx = \ln(\sin x) + C$. From $y\left(\frac{\pi}{2}\right) = \frac{\pi}{2}$: $1 = 0 + C \implies C = 1$. Hence $y(x) = x(1 + \ln(\sin x))$. Compute: $6y\left(\frac{\pi}{6}\right) = \pi(1 - \ln 2)$ and $8y\left(\frac{\pi}{4}\right) = 2\pi\left(1 - \frac{1}{2}\ln 2\right) = \pi(2 - \ln 2)$. Subtracting: $\pi(1 - \ln 2) - \pi(2 - \ln 2) = -\pi$.
13. **b:** Rewrite: $\frac{dy}{dx} + \frac{y}{1 + x^2} = \frac{\tan^{-1} x}{1 + x^2}$. $\text{IF} = e^{\tan^{-1} x}$. Setting $t = \tan^{-1} x$: $y e^t = \int t e^t\,dt = e^t(t - 1) + C \implies y = \tan^{-1} x - 1 + C e^{-\tan^{-1} x}$. Plug $y(0) = 1$: $1 = -1 + C \implies C = 2$. At $x = 1$ ($t = \frac{\pi}{4}$): $y(1) = \frac{\pi}{4} - 1 + \frac{2}{e^{\pi/4}}$.
14. **b:** Differentiate $\int_0^x g(t)\,dt = x - \int_0^x t g(t)\,dt$: $g(x) = 1 - xg(x) \implies g(x) = \frac{1}{1 + x}$. Substitute into the ODE: $\frac{dy}{dx} - y\tan x = 2\sec x$. $\text{IF} = \cos x$. Then $y\cos x = \int 2\,dx = 2x + C$. From $y(0) = 0$: $C = 0 \implies y(x) = 2x\sec x$. At $x = \frac{\pi}{3}$: $y\left(\frac{\pi}{3}\right) = 2\left(\frac{\pi}{3}\right)(2) = \frac{4\pi}{3}$.
15. **a:** Divide by $x^2 + 1$: $y' - \frac{2x}{x^2 + 1}y = (x^2 + 1)\cos x$. $\text{IF} = \frac{1}{x^2 + 1}$. Thus $\frac{y}{x^2 + 1} = \int \cos x\,dx = \sin x + C$. From $y(0) = 1$: $C = 1 \implies y(x) = (x^2 + 1)(\sin x + 1)$. On symmetric $[-3, 3]$, odd term $(x^2 + 1)\sin x$ integrates to $0$! Only even part remains: $\int_{-3}^{3}(x^2 + 1)\,dx = 2\left[\frac{x^3}{3} + x\right]_0^3 = 2(9 + 3) = 24$.

---

## Topic 9.5: Bernoulli Equations, Exact-Differential Shortcuts & Curve Applications

### Full Detailed Explanation

#### Everyday Intuition
Sometimes a differential equation looks scary—it has $y^n$, $\sin y$, or $\cos^2 y$ sitting in the way, so it is neither separable nor linear. Two clever "disguise-busters" turn almost every remaining JEE Main problem into a 3-line linear ODE:
1. **Bernoulli Substitution:** Divide by $y^n$ (or $\cos^2 y$) and let $v = y^{1-n}$ (or $\tan y$). Instantly, it becomes a textbook linear ODE in $v$!
2. **Exact-Differential Recognition:** Spot famous product/quotient patterns directly! For example, $x\,dy + y\,dx$ is literally $d(xy)$—no integrating factor needed at all!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 210" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Exact Differential Patterns and Bernoulli Linearization Guide" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="198" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Speed Toolkit: Exact Differentials &amp; Bernoulli Substitution</text>

  <rect x="22" y="46" width="290" height="142" rx="8" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-opacity="0.55" stroke-width="1.3"/>
  <text x="167" y="66" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Exact-Differential Patterns</text>
  <text x="36" y="88" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">• x dy + y dx  =  d(xy)</text>
  <text x="36" y="108" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">• (x dy − y dx) / x²  =  d(y / x)</text>
  <text x="36" y="128" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">• (y dx − x dy) / y²  =  d(x / y)</text>
  <text x="36" y="148" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">• (x dy − y dx) / (x² + y²)  =  d(tan⁻¹(y/x))</text>
  <text x="36" y="168" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">• (x dx + y dy) / (x² + y²)  =  ½ d(ln(x²+y²))</text>

  <rect x="328" y="46" width="290" height="142" rx="8" fill="#0F9D58" fill-opacity="0.08" stroke="#0F9D58" stroke-opacity="0.55" stroke-width="1.3"/>
  <text x="473" y="66" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Bernoulli Linearization</text>
  <text x="342" y="90" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">dy/dx + P(x)y = Q(x) · yⁿ</text>
  <text x="342" y="112" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">1. Divide by yⁿ → y⁻ⁿ y′ + P y¹⁻ⁿ = Q</text>
  <text x="342" y="132" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">2. Let v = y¹⁻ⁿ → dv/dx = (1−n) y⁻ⁿ y′</text>
  <text x="342" y="152" font-family="system-ui,sans-serif" font-size="10" fill="#0F9D58" font-weight="700">3. Linear: dv/dx + (1−n)Pv = (1−n)Q</text>
  <text x="342" y="172" font-family="system-ui,sans-serif" font-size="9.5" fill="#B8860B">General form: f′(y)y′ + P(x)f(y) = Q(x) → let v = f(y)</text>
</svg>

1. **Generalized Bernoulli Form ($f'(y)\frac{dy}{dx} + p(x)f(y) = q(x)$):**
   - Look right next to $\frac{dy}{dx}$: if you see $\sec^2 y\frac{dy}{dx}$ alongside $\tan y$, immediately put $v = \tan y$!
   - If you see $\sin y\frac{dy}{dx}$ alongside $\cos y$, put $v = -\cos y$!
   - If you see $\frac{1}{y}\frac{dy}{dx}$ alongside $\ln y$, put $v = \ln y$!
   - If you see $y^{-2}\frac{dy}{dx}$ alongside $y^{-1}$, put $v = y^{-1}$!

2. **Exact Differential Form ($d(F(x, y)) = g(x)\,dx$):**
   - Anytime you see $x^4\,dy + 4x^3 y\,dx$, recognize $\frac{d}{dx}(x^4 y) = x^4 y' + 4x^3 y$!
   - Anytime you see $x\,dy - y\,dx$ paired with $xy$ or $x^2 + y^2$, divide by $x^2, y^2$, or $xy$ to turn it into a clean total derivative $d(\text{something})$!

3. **Newton's Cooling & Growth/Decay Curves:**
   - $\frac{dT}{dt} = -k(T - T_s)$ integrates immediately to $T(t) = T_s + (T_0 - T_s)e^{-kt}$!
   - Equal time gaps multiply the excess temperature $(T - T_s)$ by the **same constant ratio**!

#### Formulas, Symbols & Conditions
- Bernoulli equation ($n \neq 0, 1$):
$$\frac{dy}{dx} + p(x)y = q(x)y^n \xrightarrow{v = y^{1-n}} \frac{dv}{dx} + (1 - n)p(x)v = (1 - n)q(x)$$
- Core exact differentials:
  - $d(xy) = x\,dy + y\,dx$
  - $d\left(\frac{y}{x}\right) = \frac{x\,dy - y\,dx}{x^2}$
  - $d\left(\frac{x}{y}\right) = \frac{y\,dx - x\,dy}{y^2}$
  - $d(\ln|xy|) = \frac{x\,dy + y\,dx}{xy}$
  - $d\left(\ln\left|\frac{y}{x}\right|\right) = \frac{x\,dy - y\,dx}{xy}$
- Note: When dividing by $y^n$, remember to check if $y \equiv 0$ is a trivial extra solution when no initial condition rules it out.

#### Common Mistakes & Traps
- **Trap 1 (Sign mistake in $\frac{dv}{dx}$):** For $v = \frac{1}{y}$, $\frac{dv}{dx} = -\frac{1}{y^2}\frac{dy}{dx}$ — never drop the minus sign!
- **Trap 2 (Mixing up $\frac{x\,dy - y\,dx}{x^2}$ vs $\frac{y\,dx - x\,dy}{x^2}$):** Numerator matches the quotient rule $(\text{bottom}\cdot d(\text{top}) - \text{top}\cdot d(\text{bottom}))/\text{bottom}^2$.
- **Trap 3 (Forgetting the constant $(1 - n)$ on BOTH $p(x)$ and $q(x)$):** When $v = y^{1-n}$, multiply **both** terms by $(1 - n)$.

#### JEE Main Speed Shortcuts
- **Spot $f'(y)\frac{dy}{dx}$ next to $f(y)$ in 2 seconds:** For $\sec y\frac{dy}{dx} + 2x\sin y = x^3\cos y$, divide by $\cos y$ to get $\sec^2 y\frac{dy}{dx} + 2x\tan y = x^3 \implies v = \tan y$!
- **Equal-interval decay ratio:** For $\frac{dT}{dt} = -k(T - T_s)$, if excess drops by factor $\frac{1}{2}$ in $15\text{ min}$, in $45\text{ min}$ ($3$ steps) it drops by $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$!

---

### Solved Examples (Topic 9.5)

#### Example 1 (Basic Foundation)
**Question:** Solve $x\,dy + y\,dx = 2x\,dx$ with $y(1) = 3$.
**Solution:**
- Step 1: Recognize $x\,dy + y\,dx = d(xy)$.
- Step 2: Integrate: $xy = x^2 + C$.
- Step 3: Plug $(1, 3)$: $3 = 1 + C \implies C = 2$.
- Step 4: $y = x + \frac{2}{x}$.

#### Example 2 (Basic Foundation)
**Question:** Solve $\frac{dy}{dx} + \frac{y}{x} = y^2$ ($x > 0, y > 0$) with $y(1) = 1$.
**Solution:**
- Step 1: Divide by $y^2$: $y^{-2}\frac{dy}{dx} + \frac{1}{x}y^{-1} = 1$.
- Step 2: Put $v = y^{-1} \implies \frac{dv}{dx} = -y^{-2}\frac{dy}{dx}$. Equation becomes $-\frac{dv}{dx} + \frac{v}{x} = 1 \implies \frac{dv}{dx} - \frac{v}{x} = -1$.
- Step 3: $\text{IF} = \frac{1}{x}$. Thus $\frac{v}{x} = -\ln x + C$.
- Step 4: Plug $x = 1, y = 1$ ($v = 1$): $C = 1 \implies \frac{1}{xy} = 1 - \ln x \implies y = \frac{1}{x(1 - \ln x)}$.

#### Example 3 (Application)
**Question:** Solve $\frac{x\,dy - y\,dx}{x^2 + y^2} = 2x\,dx$ passing through $(1, 1)$.
**Solution:**
- Step 1: Recognize $\frac{x\,dy - y\,dx}{x^2 + y^2} = d\left(\tan^{-1}\frac{y}{x}\right)$.
- Step 2: Integrate: $\tan^{-1}\left(\frac{y}{x}\right) = x^2 + C$.
- Step 3: Plug $(1, 1)$: $\frac{\pi}{4} = 1 + C \implies C = \frac{\pi}{4} - 1$.
- Step 4: $\frac{y}{x} = \tan\left(x^2 + \frac{\pi}{4} - 1\right)$.

#### Example 4 (Application)
**Question:** A body cools from $100^\circ\text{C}$ to $70^\circ\text{C}$ in $10$ minutes in room air at $40^\circ\text{C}$, following $\frac{dT}{dt} = -k(T - 40)$. Find its temperature after $20$ minutes.
**Solution:**
- Step 1: Excess temperature $E = T - 40$. Initially $E(0) = 60$.
- Step 2: At $t = 10$: $E(10) = 70 - 40 = 30 = \frac{1}{2}E(0)$.
- Step 3: By the equal-interval ratio shortcut, at $t = 20$ ($10$ more minutes): $E(20) = \frac{1}{2}(30) = 15$.
- Step 4: $T(20) = 40 + 15 = 55^\circ\text{C}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Solve $x^3\,dy + (3x^2 y - \cos x)\,dx = 0$ with $y\left(\frac{\pi}{2}\right) = 0$, and find $y(\pi)$.
**Solution:**
- Step 1: Group exact differential: $(x^3\,dy + 3x^2 y\,dx) - \cos x\,dx = 0 \implies d(x^3 y) = \cos x\,dx$.
- Step 2: Integrate: $x^3 y = \sin x + C$.
- Step 3: Plug $x = \frac{\pi}{2}, y = 0$: $0 = 1 + C \implies C = -1$.
- Step 4: At $x = \pi$: $\pi^3 y(\pi) = 0 - 1 = -1 \implies y(\pi) = -\frac{1}{\pi^3}$.

---

### Try These (Topic 9.5)

1. **[Conceptual]** The exact differential $x\,dy + y\,dx$ equals:
a) $d\left(\frac{y}{x}\right)$
b) $d(xy)$
c) $d(x^2 + y^2)$
d) $d\left(\frac{x}{y}\right)$

2. **[Conceptual]** To reduce $\frac{dy}{dx} + p(x)y = q(x)y^3$ to a linear ODE, substitute:
a) $v = y^2$
b) $v = y^{-2}$
c) $v = y^3$
d) $v = y^{-1}$

3. **[Conceptual]** The general solution of $x\,dy - y\,dx = 0$ ($x \neq 0$) is:
a) $xy = C$
b) $y = Cx$
c) $x^2 + y^2 = C$
d) $x + y = C$

4. **[Conceptual]** The differential equation $\frac{dy}{dx} + (\tan x)y = y^2\sec x$ becomes linear when you substitute:
a) $v = y$
b) $v = y^2$
c) $v = \frac{1}{y}$
d) $v = \sec y$

5. **[Conceptual]** The solution of $\frac{x\,dy + y\,dx}{xy} = dx$ ($x, y > 0$) passing through $(1, 1)$ is:
a) $xy = e^{x - 1}$
b) $xy = e^x$
c) $\frac{y}{x} = e^{x - 1}$
d) $x + y = 2e^x$

6. **[Conceptual]** A curve satisfies $2xy\,dy + y^2\,dx = 0$ ($x > 0$) and passes through $(1, 2)$. The value of $y(4)$ (for $y > 0$) is:
a) $1$
b) $2$
c) $4$
d) $\frac{1}{2}$

7. **[Conceptual]** To linearize $\cos y\frac{dy}{dx} + x\sin y = x$, put:
a) $v = \cos y$
b) $v = \sin y$
c) $v = \tan y$
d) $v = e^y$

8. **[Conceptual]** The solution of $e^y\,dy + 2x\,dx = 0$ with $y(0) = 0$ satisfies:
a) $e^y = 1 - x^2$
b) $e^y = 1 + x^2$
c) $e^y = x^2$
d) $y = -x^2$

9. **[Conceptual]** The solution of $x^2\,dy + 2xy\,dx = 3x^2\,dx$ with $y(1) = 2$ is:
a) $y = x + \frac{1}{x^2}$
b) $y = x^3 + 1$
c) $y = x + \frac{2}{x^2}$
d) $y = \frac{x^3 + 1}{x}$

10. **[Conceptual]** A cooling body obeys $\frac{dT}{dt} = -k(T - 25)$. If $T(0) = 105^\circ\text{C}$ and $T(10) = 65^\circ\text{C}$, then $T(30)$ equals:
a) $35^\circ\text{C}$
b) $45^\circ\text{C}$
c) $30^\circ\text{C}$
d) $40^\circ\text{C}$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Let $y = y(x)$ be the solution of the differential equation $x^4\,dy + (4x^3 y + 2\sin x)\,dx = 0$, $x > 0$, $y\left(\frac{\pi}{2}\right) = 0$. Then $\pi^4 y\left(\frac{\pi}{3}\right)$ is equal to:
a) $72$
b) $92$
c) $64$
d) $81$

12. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Let $y = y(x)$ be the solution of the differential equation $x\frac{dy}{dx} - \sin 2y = x^3(2 - x^3)\cos^2 y$, $x \neq 0$. If $y(2) = 0$, then $\tan(y(1))$ is equal to:
a) $-\frac{3}{4}$
b) $\frac{3}{4}$
c) $-\frac{7}{4}$
d) $\frac{7}{4}$

13. **[JEE Main 2024 Apr — 08 Apr Shift 2]** Let $y = y(x)$ be the solution curve of the differential equation $\sec y\frac{dy}{dx} + 2x\sin y = x^3\cos y$, $y(1) = 0$. Then $y(\sqrt{3})$ is equal to:
a) $\frac{\pi}{6}$
b) $\frac{\pi}{3}$
c) $\frac{\pi}{2}$
d) $\frac{\pi}{4}$

14. **[JEE Main 2024 Jan — 31 Jan Shift 2]** Let $y = y(x)$ be the solution of the differential equation $\sec^2 x\,dx + (e^{2y}\tan^2 x + \tan x)\,dy = 0$, $0 < x < \frac{\pi}{2}$, $y\left(\frac{\pi}{4}\right) = 0$. If $y\left(\frac{\pi}{6}\right) = \alpha$, then $e^{8\alpha}$ is equal to:
a) $3$
b) $6$
c) $9$
d) $27$

15. **[JEE Main 2024 Apr — 08 Apr Shift 2]** Let $\alpha|x| = |y|e^{xy - \beta}$, $\alpha, \beta \in \mathbb{N}$, be the solution of the differential equation $x\,dy - y\,dx + xy(x\,dy + y\,dx) = 0$, $y(1) = 2$. Then $\alpha + \beta$ is equal to:
a) $3$
b) $4$
c) $5$
d) $6$

### Answer Key (Topic 9.5)

1. b
2. b
3. b
4. c
5. a
6. a
7. b
8. a
9. a
10. a
11. d
12. d
13. d
14. c
15. b

### Step-by-Step Solutions (Topic 9.5)

1. **b:** Product rule gives $d(xy) = x\,dy + y\,dx$.
2. **b:** For $n = 3$, substitute $v = y^{1 - 3} = y^{-2}$.
3. **b:** Divide by $x^2$: $d\left(\frac{y}{x}\right) = 0 \implies y = Cx$.
4. **c:** Bernoulli with $n = 2$: substitute $v = y^{1 - 2} = \frac{1}{y}$.
5. **a:** Recognize $d(\ln|xy|) = dx \implies \ln(xy) = x + C$. Plug $(1, 1)$: $C = -1 \implies xy = e^{x - 1}$.
6. **a:** Recognize $d(xy^2) = x(2y\,dy) + y^2\,dx = 0 \implies xy^2 = C$. At $(1, 2)$: $C = 4$. At $x = 4$: $y^2 = 1 \implies y = 1$.
7. **b:** Since $\frac{d}{dx}(\sin y) = \cos y\frac{dy}{dx}$, putting $v = \sin y$ yields $\frac{dv}{dx} + xv = x$.
8. **a:** Integrate $d(e^y + x^2) = 0 \implies e^y + x^2 = C$. At $(0, 0)$: $C = 1 \implies e^y = 1 - x^2$.
9. **a:** Recognize $d(x^2 y) = 3x^2\,dx = d(x^3) \implies x^2 y = x^3 + C$. Plug $(1, 2)$: $C = 1 \implies y = x + \frac{1}{x^2}$.
10. **a:** Excess $E(0) = 105 - 25 = 80$, $E(10) = 65 - 25 = 40 = \frac{1}{2}E(0)$. After $3$ intervals of $10$ min ($t = 30$), $E(30) = 80 \times \left(\frac{1}{2}\right)^3 = 10 \implies T(30) = 25 + 10 = 35^\circ\text{C}$.
11. **d:** Group exact derivative: $d(x^4 y) + 2\sin x\,dx = 0 \implies x^4 y - 2\cos x = C$. Plug $x = \frac{\pi}{2}, y = 0$: $0 - 0 = C \implies C = 0$. Hence $x^4 y = 2\cos x$. At $x = \frac{\pi}{3}$: $\left(\frac{\pi}{3}\right)^4 y\left(\frac{\pi}{3}\right) = 2\left(\frac{1}{2}\right) = 1 \implies \pi^4 y\left(\frac{\pi}{3}\right) = 3^4 = 81$.
12. **d:** Divide by $\cos^2 y$ (using $\frac{\sin 2y}{\cos^2 y} = 2\tan y$): $x\sec^2 y\frac{dy}{dx} - 2\tan y = x^3(2 - x^3)$. Put $v = \tan y$: $\frac{dv}{dx} - \frac{2}{x}v = x^2(2 - x^3)$. $\text{IF} = x^{-2}$. Thus $x^{-2}v = \int (2 - x^3)\,dx = 2x - \frac{x^4}{4} + C$. Plug $x = 2, y = 0$ ($v = 0$): $0 = 4 - 4 + C \implies C = 0$. Therefore $\tan y = 2x^3 - \frac{x^6}{4}$. At $x = 1$: $\tan(y(1)) = 2 - \frac{1}{4} = \frac{7}{4}$.
13. **d:** Divide by $\cos y$: $\sec^2 y\frac{dy}{dx} + 2x\tan y = x^3$. Put $v = \tan y$: $\frac{dv}{dx} + 2xv = x^3$. $\text{IF} = e^{x^2}$. Setting $z = x^2$ ($dz = 2x\,dx$): $v e^z = \frac{1}{2}\int z e^z\,dz = \frac{1}{2}e^z(z - 1) + C$. Plug $x = 1, y = 0$ ($z = 1, v = 0$): $C = 0$. Hence $\tan y = \frac{x^2 - 1}{2}$. At $x = \sqrt{3}$: $\tan y = \frac{3 - 1}{2} = 1 \implies y = \frac{\pi}{4}$.
14. **c:** Divide by $\tan^2 x$ and let $u = \cot x$ ($du = -\operatorname{cosec}^2 x\,dx$): $-\frac{du}{dy} + e^{2y} + u = 0 \implies \frac{du}{dy} - u = e^{2y}$. $\text{IF} = e^{-y}$. Thus $u e^{-y} = \int e^y\,dy = e^y + C \implies e^{-y}\cot x = e^y + C$. Plug $x = \frac{\pi}{4}, y = 0$: $1 = 1 + C \implies C = 0$. So $e^{2y} = \cot x$. At $x = \frac{\pi}{6}$: $e^{2\alpha} = \sqrt{3} \implies e^{8\alpha} = (\sqrt{3})^4 = 9$.
15. **b:** Divide by $xy$: $\frac{x\,dy - y\,dx}{xy} + (x\,dy + y\,dx) = 0 \implies d(\ln|y| - \ln|x| + xy) = 0$. Integrate: $\ln|y| - \ln|x| + xy = C$. Plug $(1, 2)$: $\ln 2 - 0 + 2 = C$. Rearranging: $\ln|y| + xy - 2 = \ln(2|x|) \implies |y|e^{xy - 2} = 2|x|$. Comparing with $\alpha|x| = |y|e^{xy - \beta}$ gives $\alpha = 2, \beta = 2 \implies \alpha + \beta = 4$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

*(Questions 1–20 are authentic JEE Main 2024–2026 PYQs from `sample_papers_jee` with zero overlap against any Try These section above. Questions 21–40 are JEE Main-level conceptual and speed practice questions.)*

1. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Let $f$ be a twice differentiable non-negative function such that $(f(x))^2 = 25 + \int_0^x ((f(t))^2 + (f'(t))^2)\,dt$. Then the mean of $f(\log_e 1), f(\log_e 2), \dots, f(\log_e 625)$ is equal to:
a) $1560$
b) $1565$
c) $1570$
d) $1555$

2. **[JEE Main 2026 Jan — 23 Jan Shift 2]** If the solution curve $y = f(x)$ of the differential equation $(x^2 - 4)y' - 2xy + 2x(4 - x^2)^2 = 0$, $x > 2$, passes through the point $(3, 15)$, then the local maximum value of $f$ is:
a) $12$
b) $14$
c) $16$
d) $18$

3. **[JEE Main 2025 Apr]** Let $y = y(x)$ be the solution of the differential equation $\frac{dy}{dx} + 3(\tan^2 x)y + 3y = \sec^2 x$, $y(0) = \frac{1}{3} + e^3$. Then $y\left(\frac{\pi}{4}\right)$ is equal to:
a) $\frac{2}{3}$
b) $\frac{4}{3}$
c) $\frac{4}{3} + e^3$
d) $\frac{2}{3} + e^3$

4. **[JEE Main 2025 Apr]** Let $f : [0, \infty) \to \mathbb{R}$ be a differentiable function such that $f(x) = 1 - 2x + \int_0^x e^{x - t}f(t)\,dt$ for all $x \ge 0$. Then the area of the region bounded by $y = f(x)$ and the coordinate axes is:
a) $\sqrt{5}$
b) $\frac{1}{2}$
c) $\sqrt{2}$
d) $2$

5. **[JEE Main 2025 Apr]** Let $f(x) = x - 1$ and $g(x) = e^x$ for $x \in \mathbb{R}$. If $\frac{dy}{dx} = \frac{e^{-2\sqrt{x}}g(f(f(x))) - y}{\sqrt{x}}$, $y(0) = 0$, then $y(1)$ is:
a) $\frac{1 - e^2}{e^4}$
b) $\frac{2e - 1}{e^3}$
c) $\frac{e - 1}{e^4}$
d) $\frac{1 - e^3}{e^4}$

6. **[JEE Main 2025 Apr]** Let $f : [1, \infty) \to [2, \infty)$ be a differentiable function. If $10\int_1^x f(t)\,dt = 5xf(x) - x^5 - 9$ for all $x \ge 1$, then the value of $f(3)$ is:
a) $18$
b) $32$
c) $22$
d) $26$

7. **[JEE Main 2025 Apr]** Let $y = y(x)$ be the solution of the differential equation $\frac{dy}{dx} + 2y\sec^2 x = 2\sec^2 x + 3\tan x\sec^2 x$ such that $y(0) = \frac{5}{4}$. Then $12\left(y\left(\frac{\pi}{4}\right) - e^{-2}\right)$ is equal to:
a) $15$
b) $18$
c) $21$
d) $24$

8. **[JEE Main 2025 Apr]** Let $y = y(x)$ be the solution curve of the differential equation $x(x^2 + e^x)\,dy + (e^x(x - 2)y - x^3)\,dx = 0$, $x > 0$, passing through the point $(1, 0)$. Then $y(2)$ is equal to:
a) $\frac{4}{4 - e^2}$
b) $\frac{2}{2 + e^2}$
c) $\frac{2}{2 - e^2}$
d) $\frac{4}{4 + e^2}$

9. **[JEE Main 2025 Jan]** Let $y = y(x)$ be the solution of the differential equation $2\cos x\frac{dy}{dx} = \sin 2x - 4y\sin x$, $x \in \left(0, \frac{\pi}{2}\right)$. If $y\left(\frac{\pi}{3}\right) = 0$, then $y'\left(\frac{\pi}{4}\right) + y\left(\frac{\pi}{4}\right)$ is equal to:
a) $0$
b) $1$
c) $2$
d) $-1$

10. **[JEE Main 2025 Jan]** Let $x = x(y)$ be the solution of the differential equation $y^2\,dx + \left(x - \frac{1}{y}\right)\,dy = 0$. If $x(1) = 1$, then $x\left(\frac{1}{2}\right)$ is:
a) $1 + e$
b) $3 + e$
c) $3 - e$
d) $1 - e$

11. **[JEE Main 2025 Jan]** If $x = f(y)$ is the solution of the differential equation $(1 + y^2)\frac{dx}{dy} + (x - 2e^{\tan^{-1} y}) = 0$, $y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, with $f(0) = 1$, then $f\left(\frac{1}{\sqrt{3}}\right)$ is equal to:
a) $e^{\pi/12}$
b) $e^{\pi/4}$
c) $e^{\pi/3}$
d) $e^{\pi/6}$

12. **[JEE Main 2025 Jan]** Let a curve $y = f(x)$ pass through the points $(0, 5)$ and $(\log_e 2, k)$. If the curve satisfies the differential equation $2(3 + y)e^{2x}\,dx - (7 + e^{2x})\,dy = 0$, then $k$ is equal to:
a) $4$
b) $32$
c) $8$
d) $16$

13. **[JEE Main 2025 Jan]** Let $y = y(x)$ be the solution of the differential equation $(xy - 5x^2\sqrt{1 + x^2})\,dx + (1 + x^2)\,dy = 0$, $y(0) = 0$. Then $y(\sqrt{3})$ is equal to:
a) $\sqrt{\frac{15}{2}}$
b) $\frac{5\sqrt{3}}{2}$
c) $2\sqrt{2}$
d) $\sqrt{\frac{14}{3}}$

14. **[JEE Main 2025 Jan]** Let $f : (0, \infty) \to \mathbb{R}$ be a differentiable function satisfying $x^2 f'(x) = 2xf(x) + 3$, with $f(1) = 4$. Then $2f(2)$ is equal to:
a) $39$
b) $19$
c) $29$
d) $23$

15. **[JEE Main 2024 Apr — 04 Apr Shift 1]** If the solution $y = y(x)$ of the differential equation $(x^4 + 2x^3 + 3x^2 + 2x + 2)\,dy - (2x^2 + 2x + 3)\,dx = 0$ satisfies $y(-1) = -\frac{\pi}{4}$, then $y(0)$ is equal to:
a) $\frac{\pi}{2}$
b) $-\frac{\pi}{4}$
c) $0$
d) $\frac{\pi}{4}$

16. **[JEE Main 2024 Apr — 04 Apr Shift 1]** Let the solution $y = y(x)$ of the differential equation $\frac{dy}{dx} - y = 1 + 4\sin x$ satisfy $y(\pi) = 1$. Then $y\left(\frac{\pi}{2}\right) + 10$ is equal to:
a) $5$
b) $7$
c) $9$
d) $11$

17. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Let $y = y(x)$ be the solution of the differential equation $(x^2 + 4)^2\,dy + (2x^3 y + 8xy - 2)\,dx = 0$. If $y(0) = 0$, then $y(2)$ is equal to:
a) $\frac{\pi}{32}$
b) $\frac{\pi}{16}$
c) $\frac{\pi}{8}$
d) $\frac{\pi}{4}$

18. **[JEE Main 2024 Jan — 01 Feb Shift 1]** If $x = x(t)$ is the solution of the differential equation $(t + 1)\,dx = (2x + (t + 1)^4)\,dt$, $x(0) = 2$, then $x(1)$ equals:
a) $10$
b) $12$
c) $14$
d) $16$

19. **[JEE Main 2024 Jan — 31 Jan Shift 2]** The temperature $T(t)$ of a body at time $t = 0$ is $160^\circ\text{F}$ and it decreases continuously as per the differential equation $\frac{dT}{dt} = -K(T - 80)$, where $K$ is a positive constant. If $T(15) = 120^\circ\text{F}$, then $T(45)$ is equal to:
a) $85^\circ\text{F}$
b) $95^\circ\text{F}$
c) $90^\circ\text{F}$
d) $80^\circ\text{F}$

20. **[JEE Main 2024 Apr — 06 Apr Shift 2]** If the solution $y(x)$ of the differential equation $(e^y + 1)\cos x\,dx + e^y\sin x\,dy = 0$ passes through the point $\left(\frac{\pi}{2}, 0\right)$, then the value of $e^{y(\pi/6)}$ is equal to:
a) $1$
b) $2$
c) $3$
d) $4$

21. **[Practice]** The order and degree of $\left(\frac{d^3 y}{dx^3}\right)^2 + \left(\frac{dy}{dx}\right)^4 + y = 0$ are respectively:
a) $3, 2$
b) $3, 4$
c) $2, 3$
d) $4, 3$

22. **[Practice]** The degree of $\frac{d^2 y}{dx^2} + \sin\left(\frac{dy}{dx}\right) = 0$ is:
a) $1$
b) $2$
c) $0$
d) Not defined

23. **[Practice]** The order of $\sqrt{1 + \left(\frac{dy}{dx}\right)^2} = \left(\frac{d^2 y}{dx^2}\right)^{1/3}$ is $m$ and its degree (after clearing radicals) is $n$. Then $m + n$ equals:
a) $3$
b) $4$
c) $5$
d) $6$

24. **[Practice]** The general solution of $\frac{dy}{dx} = e^{x - y}$ is:
a) $e^y = e^x + C$
b) $e^{-y} = e^x + C$
c) $e^{x + y} = C$
d) $y = x + C$

25. **[Practice]** The solution of $\frac{dy}{dx} = \frac{1 + y^2}{1 + x^2}$ passing through $(0, 0)$ is:
a) $y = x$
b) $y = -x$
c) $y = x^2$
d) $xy = 1$

26. **[Practice]** Solving $\frac{dy}{dx} = (x + y)^2$ with $y(0) = 0$ gives:
a) $x + y = \tan x$
b) $x + y = \sin x$
c) $y = x\tan x$
d) $x + y = e^x - 1$

27. **[Practice]** The general solution of $\frac{dy}{dx} = \frac{y}{x} + \tan\left(\frac{y}{x}\right)$ ($x > 0$) is:
a) $\sin\left(\frac{y}{x}\right) = Cx$
b) $\cos\left(\frac{y}{x}\right) = Cx$
c) $\tan\left(\frac{y}{x}\right) = Cx$
d) $\sin\left(\frac{y}{x}\right) = \frac{C}{x}$

28. **[Practice]** The integrating factor of $\frac{dy}{dx} - \frac{y}{x} = 2x^2$ ($x > 0$) is:
a) $x$
b) $\frac{1}{x}$
c) $x^2$
d) $e^{-x}$

29. **[Practice]** The integrating factor of $\frac{dy}{dx} + y = \sin x$ is:
a) $e^x$
b) $e^{-x}$
c) $\sin x$
d) $\cos x$

30. **[Practice]** Solving $\frac{dy}{dx} + \frac{y}{x} = 3x^2$ ($x > 0$) with $y(1) = 1$ gives $y(2)$ equal to:
a) $\frac{49}{8}$
b) $\frac{47}{8}$
c) $\frac{51}{8}$
d) $\frac{45}{8}$

31. **[Practice]** The general solution of $y\,dx - x\,dy = y^3\,dy$ ($y > 0$) simplifies (dividing by $y^2$) to:
a) $\frac{x}{y} = \frac{y^2}{2} + C$
b) $\frac{x}{y} = -\frac{y^2}{2} + C$
c) $\frac{y}{x} = \frac{y^2}{2} + C$
d) $xy = \frac{y^2}{2} + C$

32. **[Practice]** Which of the following differential equations is homogeneous?
a) $\frac{dy}{dx} = \frac{x + y}{x^2 + 1}$
b) $\frac{dy}{dx} = \frac{x^2 + y^2}{xy}$
c) $\frac{dy}{dx} = \frac{x + 1}{y}$
d) $\frac{dy}{dx} = x + y^2$

33. **[Practice]** The number of arbitrary constants in the general solution of a 4th-order ODE is:
a) $1$
b) $2$
c) $3$
d) $4$

34. **[Practice]** The solution of $\frac{dy}{dx} = 2y$ with $y(0) = 3$ gives $y(\ln 2)$ equal to:
a) $6$
b) $9$
c) $12$
d) $15$

35. **[Practice]** The solution of $\frac{dy}{dx} + (\sec^2 x)y = \sec^2 x$ with $y(0) = 2$ gives $y\left(\frac{\pi}{4}\right)$ equal to:
a) $1 + \frac{1}{e}$
b) $1 + e$
c) $2e$
d) $1 - \frac{1}{e}$

36. **[Practice]** The integrating factor of $(x + 2y^3)\frac{dy}{dx} = y$ (rewritten as linear in $x$) is:
a) $y$
b) $\frac{1}{y}$
c) $y^2$
d) $e^y$

37. **[Practice]** If $x^2 y' + 2xy = 1$ and $y(1) = 2$, then $y(2)$ equals:
a) $\frac{3}{4}$
b) $\frac{5}{4}$
c) $\frac{1}{2}$
d) $\frac{3}{2}$

38. **[Practice]** The solution of $\frac{dy}{dx} = \frac{y}{x}$ passing through $(2, 6)$ also passes through:
a) $(3, 9)$
b) $(3, 6)$
c) $(4, 8)$
d) $(1, 4)$

39. **[Practice]** If $y = Ae^{2x} + Be^{-2x}$, which ODE does it satisfy?
a) $y'' + 4y = 0$
b) $y'' - 4y = 0$
c) $y'' - 2y = 0$
d) $y' - 4y = 0$

40. **[Practice]** Solving $\frac{dy}{dx} = \cos(x + y)$ by putting $v = x + y$ gives:
a) $\tan\left(\frac{x + y}{2}\right) = x + C$
b) $\cot\left(\frac{x + y}{2}\right) = x + C$
c) $\sin(x + y) = x + C$
d) $\ln|\sec(x + y)| = x + C$

### Answer Key (Unit-End Practice Set)

1. b
2. c
3. b
4. b
5. c
6. b
7. c
8. d
9. b
10. c
11. d
12. c
13. b
14. a
15. d
16. b
17. a
18. c
19. c
20. c
21. a
22. d
23. b
24. a
25. a
26. a
27. a
28. b
29. a
30. a
31. a
32. b
33. d
34. c
35. a
36. b
37. a
38. a
39. b
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **b:** Differentiate both sides: $2f f' = f^2 + (f')^2 \implies (f - f')^2 = 0 \implies f' = f$. Thus $f(x) = Ce^x$. At $x = 0$: $(f(0))^2 = 25$ and $f \ge 0 \implies f(0) = 5 \implies f(x) = 5e^x$. Hence $f(\ln k) = 5k$. Mean for $k = 1..625$ is $\frac{5(625 \times 626)/2}{625} = 5 \times 313 = 1565$.
2. **c:** Divide by $x^2 - 4$: $y' - \frac{2x}{x^2 - 4}y = -2x(x^2 - 4)$. $\text{IF} = \frac{1}{x^2 - 4}$. Thus $\frac{y}{x^2 - 4} = \int (-2x)\,dx = -x^2 + C \implies y = (x^2 - 4)(C - x^2)$. Pass through $(3, 15)$: $15 = 5(C - 9) \implies C = 12$. So $f(x) = (x^2 - 4)(12 - x^2)$. By AM–GM (since $x^2 - 4 > 0$ and $12 - x^2 > 0$ have fixed sum $8$), max is $\left(\frac{8}{2}\right)^2 = 16$ at $x = 2\sqrt{2}$.
3. **b:** Notice $3\tan^2 x + 3 = 3\sec^2 x$. So $\frac{dy}{dx} + 3(\sec^2 x)y = \sec^2 x$. $\text{IF} = e^{3\tan x}$. Thus $y e^{3\tan x} = \frac{1}{3}e^{3\tan x} + C$. At $x = 0$: $\frac{1}{3} + e^3 = \frac{1}{3} + C \implies C = e^3$. At $x = \frac{\pi}{4}$: $y e^3 = \frac{1}{3}e^3 + e^3 \implies y\left(\frac{\pi}{4}\right) = \frac{4}{3}$.
4. **b:** Rewrite $y = 1 - 2x + e^x\int_0^x e^{-t}y(t)\,dt$. Differentiate: $y' = -2 + y + (y + 2x - 1) = 2y + 2x - 3$. Linear ODE: $y' - 2y = 2x - 3$. $\text{IF} = e^{-2x}$. Integrate by parts: $y e^{-2x} = e^{-2x}(1 - x) + C$. At $x = 0$, $y(0) = 1 \implies C = 0$. Thus $y = 1 - x$. Triangle bounded by $y = 1 - x$ and axes has base $1$, height $1$, area $= \frac{1}{2}$.
5. **c:** Compute $f(f(x)) = x - 2$, so $g(f(f(x))) = e^{x - 2}$. Rewrite: $\frac{dy}{dx} + \frac{1}{\sqrt{x}}y = \frac{e^{x - 2 - 2\sqrt{x}}}{\sqrt{x}}$. $\text{IF} = e^{2\sqrt{x}}$. With the standard JEE Main form $y' + \frac{y}{\sqrt{x}} = e^{x - 2 - 2\sqrt{x}}$, multiplying by $\text{IF}$ yields $y e^{2\sqrt{x}} = \int e^{x - 2}\,dx = e^{x - 2} + C$. At $x = 0, y = 0$: $C = -e^{-2}$. At $x = 1$: $y e^2 = e^{-1} - e^{-2} = \frac{e - 1}{e^2} \implies y(1) = \frac{e - 1}{e^4}$.
6. **b:** Differentiate: $10f(x) = 5f(x) + 5xf'(x) - 5x^4 \implies xf' - f = x^4$. Divide by $x^2$: $\frac{d}{dx}\left(\frac{f}{x}\right) = x^2 \implies \frac{f(x)}{x} = \frac{x^3}{3} + C$. Plug $x = 1$ in original equation: $0 = 5f(1) - 10 \implies f(1) = 2 \implies 2 = \frac{1}{3} + C \implies C = \frac{5}{3}$. At $x = 3$: $\frac{f(3)}{3} = 9 + \frac{5}{3} = \frac{32}{3} \implies f(3) = 32$.
7. **c:** $\text{IF} = e^{2\tan x}$. Set $t = \tan x$ ($dt = \sec^2 x\,dx$): $y e^{2t} = \int (2 + 3t)e^{2t}\,dt = e^{2t}\left(1 + \frac{3t}{2} - \frac{3}{4}\right) + C = e^{2t}\left(\frac{3t}{2} + \frac{1}{4}\right) + C$. At $x = 0$ ($t = 0$): $\frac{5}{4} = \frac{1}{4} + C \implies C = 1$. At $x = \frac{\pi}{4}$ ($t = 1$): $y = \frac{7}{4} + e^{-2}$. Thus $12\left(y\left(\frac{\pi}{4}\right) - e^{-2}\right) = 12 \times \frac{7}{4} = 21$.
8. **d:** Rewrite: $\frac{dy}{dx} + \frac{e^x(x - 2)}{x(x^2 + e^x)}y = \frac{x^2}{x^2 + e^x}$. Notice $\frac{d}{dx}\left(1 + \frac{e^x}{x^2}\right) = \frac{e^x(x - 2)}{x^3}$, so $\frac{p(x)}{1} = \frac{d/dx(1 + e^x/x^2)}{1 + e^x/x^2} \implies \text{IF} = 1 + \frac{e^x}{x^2} = \frac{x^2 + e^x}{x^2}$. Thus $y\left(1 + \frac{e^x}{x^2}\right) = \int 1\,dx = x + C$. Plug $(1, 0)$: $C = -1$. At $x = 2$: $y\left(1 + \frac{e^2}{4}\right) = 1 \implies y(2) = \frac{4}{4 + e^2}$.
9. **b:** Divide by $2\cos x$: $\frac{dy}{dx} + 2(\tan x)y = \sin x$. $\text{IF} = \sec^2 x$. Then $y\sec^2 x = \int \sec x\tan x\,dx = \sec x + C$. At $x = \frac{\pi}{3}, y = 0$: $0 = 2 + C \implies C = -2$. Thus $y = \cos x - 2\cos^2 x$, $y' = -\sin x + 4\sin x\cos x$. At $x = \frac{\pi}{4}$: $y = \frac{1}{\sqrt{2}} - 1$, $y' = -\frac{1}{\sqrt{2}} + 2$. Sum $= 1$.
10. **c:** Rewrite: $\frac{dx}{dy} + \frac{x}{y^2} = \frac{1}{y^3}$. $\text{IF} = e^{-1/y}$. Let $t = -\frac{1}{y}$ ($dt = \frac{dy}{y^2}$): $x e^t = -\int t e^t\,dt = -e^t(t - 1) + C = e^{-1/y}\left(\frac{1}{y} + 1\right) + C$. At $y = 1, x = 1$: $e^{-1} = 2e^{-1} + C \implies C = -e^{-1}$. So $x = \frac{1}{y} + 1 - e^{\frac{1}{y} - 1}$. At $y = \frac{1}{2}$: $x = 2 + 1 - e = 3 - e$.
11. **d:** Divide by $1 + y^2$: $\frac{dx}{dy} + \frac{x}{1 + y^2} = \frac{2e^{\tan^{-1} y}}{1 + y^2}$. $\text{IF} = e^{\tan^{-1} y}$. With $t = \tan^{-1} y$: $x e^t = \int 2e^{2t}\,dt = e^{2t} + C$. At $y = 0, x = 1$: $C = 0 \implies x = e^{\tan^{-1} y}$. At $y = \frac{1}{\sqrt{3}}$: $x = e^{\pi/6}$.
12. **c:** Separate variables: $\frac{dy}{3 + y} = \frac{2e^{2x}}{7 + e^{2x}}\,dx$. Integrate: $\ln|3 + y| = \ln(7 + e^{2x}) + \ln C \implies 3 + y = C(7 + e^{2x})$. Pass through $(0, 5)$: $8 = 8C \implies C = 1 \implies y = e^{2x} + 4$. At $x = \ln 2$: $k = 4 + 4 = 8$.
13. **b:** Divide by $1 + x^2$: $\frac{dy}{dx} + \frac{x}{1 + x^2}y = \frac{5x^2}{\sqrt{1 + x^2}}$. $\text{IF} = \sqrt{1 + x^2}$. Thus $y\sqrt{1 + x^2} = \int 5x^2\,dx = \frac{5x^3}{3} + C$. At $(0, 0)$: $C = 0$. At $x = \sqrt{3}$: $2y = \frac{5(3\sqrt{3})}{3} = 5\sqrt{3} \implies y = \frac{5\sqrt{3}}{2}$.
14. **a:** Divide by $x^4$: $\frac{x^2 f' - 2xf}{x^4} = \frac{3}{x^4} \implies \frac{d}{dx}\left(\frac{f(x)}{x^2}\right) = 3x^{-4}$. Integrate: $\frac{f(x)}{x^2} = -\frac{1}{x^3} + C$. At $x = 1$: $4 = -1 + C \implies C = 5$. Thus $f(x) = 5x^2 - \frac{1}{x}$. Hence $2f(2) = 2\left(20 - \frac{1}{2}\right) = 39$.
15. **d:** Factor denominator: $x^4 + 2x^3 + 3x^2 + 2x + 2 = (x^2 + 1)(x^2 + 2x + 2)$. Split numerator: $\frac{2x^2 + 2x + 3}{(x^2+1)(x^2+2x+2)} = \frac{1}{x^2 + 1} + \frac{1}{x^2 + 2x + 2}$. Integrate: $y = \tan^{-1} x + \tan^{-1}(x + 1) + C$. At $x = -1$: $-\frac{\pi}{4} = -\frac{\pi}{4} + 0 + C \implies C = 0$. Thus $y(0) = 0 + \tan^{-1}(1) = \frac{\pi}{4}$.
16. **b:** $\text{IF} = e^{-x}$. Integrate: $y e^{-x} = -e^{-x} - 2e^{-x}(\sin x + \cos x) + C \implies y = -1 - 2(\sin x + \cos x) + Ce^x$. At $x = \pi, y = 1$: $1 = -1 + 2 + Ce^{\pi} \implies C = 0$. Thus $y\left(\frac{\pi}{2}\right) = -1 - 2 = -3 \implies y\left(\frac{\pi}{2}\right) + 10 = 7$.
17. **a:** Divide by $(x^2 + 4)^2$: $\frac{dy}{dx} + \frac{2x}{x^2 + 4}y = \frac{2}{(x^2 + 4)^2}$. $\text{IF} = x^2 + 4$. Thus $y(x^2 + 4) = \int \frac{2}{x^2 + 4}\,dx = \tan^{-1}\left(\frac{x}{2}\right) + C$. At $(0, 0)$: $C = 0$. At $x = 2$: $8y(2) = \frac{\pi}{4} \implies y(2) = \frac{\pi}{32}$.
18. **c:** Divide by $t + 1$: $\frac{dx}{dt} - \frac{2}{t + 1}x = (t + 1)^3$. $\text{IF} = \frac{1}{(t + 1)^2}$. Thus $\frac{x}{(t + 1)^2} = \int (t + 1)\,dt = \frac{(t + 1)^2}{2} + C$. At $t = 0, x = 2$: $2 = \frac{1}{2} + C \implies C = \frac{3}{2}$. At $t = 1$: $\frac{x}{4} = 2 + \frac{3}{2} = \frac{7}{2} \implies x(1) = 14$.
19. **c:** Excess $E(0) = 160 - 80 = 80$, $E(15) = 120 - 80 = 40 = \frac{1}{2}E(0)$. At $t = 45$ ($3$ gaps of $15$ min), $E(45) = 80 \times \left(\frac{1}{2}\right)^3 = 10 \implies T(45) = 80 + 10 = 90^\circ\text{F}$.
20. **c:** Recognize exact differential: $d\big((e^y + 1)\sin x\big) = 0 \implies (e^y + 1)\sin x = C$. At $\left(\frac{\pi}{2}, 0\right)$: $(1 + 1)(1) = 2 = C$. At $x = \frac{\pi}{6}$: $(e^y + 1)\left(\frac{1}{2}\right) = 2 \implies e^y = 3$.
21. **a:** Highest derivative is $y'''$ (order $3$), and its exponent is $2$ (degree $2$). Ignore the lower derivative's power $4$.
22. **d:** Because $\frac{dy}{dx}$ sits inside $\sin(\cdot)$, the ODE is not a polynomial in derivatives; degree is not defined.
23. **b:** Cube both sides then square to clear both radicals: $\left(1 + (y')^2\right)^3 = (y'')^2$. Order $m = 2$, degree $n = 2 \implies m + n = 4$.
24. **a:** Separate: $e^y\,dy = e^x\,dx \implies e^y = e^x + C$.
25. **a:** Separate: $\frac{dy}{1 + y^2} = \frac{dx}{1 + x^2} \implies \tan^{-1} y = \tan^{-1} x + C$. Through $(0, 0)$: $C = 0 \implies y = x$.
26. **a:** Let $v = x + y \implies \frac{dv}{dx} = 1 + v^2 \implies \tan^{-1} v = x + C$. At $(0, 0)$: $C = 0 \implies x + y = \tan x$.
27. **a:** Put $y = vx$: $x\frac{dv}{dx} = \tan v \implies \cot v\,dv = \frac{dx}{x} \implies \ln|\sin v| = \ln|x| + \ln C \implies \sin\left(\frac{y}{x}\right) = Cx$.
28. **b:** $\text{IF} = e^{-\int (1/x)\,dx} = \frac{1}{x}$.
29. **a:** $\text{IF} = e^{\int 1\,dx} = e^x$.
30. **a:** $\text{IF} = x \implies xy = \int 3x^3\,dx = \frac{3}{4}x^4 + C$. Plug $(1, 1)$: $1 = \frac{3}{4} + C \implies C = \frac{1}{4}$. Thus $y = \frac{3x^3}{4} + \frac{1}{4x}$. At $x = 2$: $y(2) = \frac{24}{4} + \frac{1}{8} = 6 + \frac{1}{8} = \frac{49}{8}$.
31. **a:** Divide by $y^2$: $\frac{y\,dx - x\,dy}{y^2} = y\,dy \implies d\left(\frac{x}{y}\right) = y\,dy$. Integrate: $\frac{x}{y} = \frac{y^2}{2} + C$.
32. **b:** Every term in numerator ($x^2, y^2$) and denominator ($xy$) has total degree $2$.
33. **d:** A 4th-order ODE's general solution contains exactly $4$ independent arbitrary constants.
34. **c:** $y = 3e^{2x} \implies y(\ln 2) = 3e^{2\ln 2} = 3(4) = 12$.
35. **a:** $\text{IF} = e^{\tan x} \implies y e^{\tan x} = e^{\tan x} + C$. At $x = 0, y = 2$: $C = 1 \implies y = 1 + e^{-\tan x} \implies y\left(\frac{\pi}{4}\right) = 1 + \frac{1}{e}$.
36. **b:** Rewrite: $\frac{dx}{dy} - \frac{x}{y} = 2y^2$. $\text{IF} = e^{-\int (1/y)\,dy} = \frac{1}{y}$.
37. **a:** Exact derivative: $d(x^2 y) = dx \implies x^2 y = x + C$. Plug $(1, 2)$: $C = 1 \implies y = \frac{x + 1}{x^2}$. At $x = 2$: $y(2) = \frac{3}{4}$.
38. **a:** $y = Cx$. Through $(2, 6) \implies C = 3 \implies y = 3x$, which passes through $(3, 9)$.
39. **b:** $y' = 2Ae^{2x} - 2Be^{-2x}$, $y'' = 4Ae^{2x} + 4Be^{-2x} = 4y \implies y'' - 4y = 0$.
40. **a:** Let $v = x + y \implies \frac{dv}{dx} = 1 + \cos v = 2\cos^2\left(\frac{v}{2}\right) \implies \frac{1}{2}\sec^2\left(\frac{v}{2}\right)\,dv = dx \implies \tan\left(\frac{x + y}{2}\right) = x + C$.
