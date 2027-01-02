# Mathematics Unit 09 Summary — Unit 9: Differential Equations (Sequence 11 of 14 — Official Unit 09)

Subject: Mathematics · Unit 09 (M09) · Estimated Recall: 10 min · Weightage: Low (181 PYQs 2019–2026) · Try These: 63 (-12 Practice)

• Core Concepts & Definitions:
Topic 9.1 — Ordinary Differential Equations — Order, Degree & General vs Particular Solutions
In ordinary algebra, an equation like $2x + 3 = 11$ hides an unknown **number** $x$. You solve it and get a number: $x = 4$.
An equation involving an independent variable (usually $x$), a dependent variable (usually $y$), and one or more derivatives of $y$ with respect to $x$ ($y' = \frac{dy}{dx}$, $y'' = \frac{d^2y}{dx^2}$, $y''' = \frac{d^3y}{dx^3}$, ...).
It is called **ordinary** because there is only **one** independent variable $x$ (no partial derivatives).

Topic 9.2 — Method of Separation of Variables & Reducible-to-Separable Forms ($dy/dx = f(ax + by + c)$)
Imagine sorting mixed coins—silver coins ($x$-terms) and gold coins ($y$-terms)—into two separate bowls before counting them.
First check if $\frac{dy}{dx}$ can be **factored** into (a function of $x$ alone) $\times$ (a function of $y$ alone):
$$\frac{dy}{dx} = f(x) \cdot h(y)$$

Topic 9.3 — Homogeneous Differential Equations ($y = vx$ & $x = vy$ Forms)
Imagine zooming in or out on a photograph of a straight staircase drawn from the origin $(0, 0)$.
Rewrite the ODE as $\frac{dy}{dx} = f(x, y)$.
Replace every $x$ with $\lambda x$ and every $y$ with $\lambda y$ (for any non-zero $\lambda$).

Topic 9.4 — First-Order Linear Differential Equations & Integrating Factor
Imagine pouring tea into a cup that is slowly cooling down while a tiny heater keeps adding warmth. The rate of change of temperature depends on **two** things at once:
Start with $\frac{dy}{dx} + p(x)y = q(x)$. Multiply by an unknown positive function $\mu(x)$:
$$\mu(x)\frac{dy}{dx} + \mu(x)p(x)y = \mu(x)q(x)$$

Topic 9.5 — Bernoulli Equations, Exact-Differential Shortcuts & Curve Applications
Sometimes a differential equation looks scary—it has $y^n$, $\sin y$, or $\cos^2 y$ sitting in the way, so it is neither separable nor linear.
Look right next to $\frac{dy}{dx}$: if you see $\sec^2 y\frac{dy}{dx}$ alongside $\tan y$, immediately put $v = \tan y$!
If you see $\sin y\frac{dy}{dx}$ alongside $\cos y$, put $v = -\cos y$!

• Key Formulas & Conditions:
Topic 9.1: Standard derivative notations:
Topic 9.1: $$y' = \frac{dy}{dx}, \qquad y'' = \frac{d^2y}{dx^2}, \qquad y^{(n)} = \frac{d^n y}{dx^n}$$
Topic 9.1: Order of an ODE: highest $n$ such that $y^{(n)}$ appears (always an integer $n \ge 1$).
Topic 9.1: Degree of an ODE: highest power of $y^{(n)}$ **after** clearing all fractional/negative powers of derivatives, provided the equation is a polynomial in $y', y'', \dots, y^{(n)}$.
Topic 9.2: Separable ODE standard form (valid wherever $h(y) \neq 0$):
Topic 9.2: $$\frac{dy}{dx} = f(x)h(y) \implies \int \frac{dy}{h(y)} = \int f(x)\,dx + C$$
Topic 9.2: Separable equation in differential form:
Topic 9.2: $$M_1(x)N_1(y)\,dx + M_2(x)N_2(y)\,dy = 0 \implies \int \frac{M_1(x)}{M_2(x)}\,dx + \int \frac{N_2(y)}{N_1(y)}\,dy = C$$
Topic 9.3: Definition of homogeneous function of degree $n$:
Topic 9.3: $$g(\lambda x, \lambda y) = \lambda^n g(x, y) \quad (\lambda \neq 0)$$
Topic 9.3: Homogeneous ODE condition: $\frac{dy}{dx} = \frac{M(x, y)}{N(x, y)}$ where $M$ and $N$ are homogeneous of the **same** degree $n$, so $\frac{dy}{dx} = F\left(\frac{y}{x}\right)$.
Topic 9.3: Path A formula ($y = vx$, valid for $x \neq 0$ and $F(v) \neq v$):

• Common Mistakes / Exam Traps:
Topic 9.1: **Trap 1 (Picking the largest exponent anywhere):** In $(y'')^2 + (y')^5 = 0$, students often pick degree $5$. Wrong! Degree is the exponent of the **highest-order derivative** ($y''$), so degree $= 2$.
Topic 9.1: **Trap 2 (Forgetting to clear fractional powers before reading degree):** In $\left[1 + (y')^2\right]^{3/2} = y''$, reading degree as $1$ is wrong.
Topic 9.2: **Trap 1 (Dropping $dx$ or $dy$ in the denominator):** Never write $g(y)\,\frac{1}{dy} = f(x)\,dx$! Both $dy$ and $dx$ must sit in the **numerator**, never in the denominator.
Topic 9.2: **Trap 2 (Adding two independent constants):** Putting $+C_1$ on the left and $+C_2$ on the right does not create two constants—$C_2 - C_1$ is just one constant $C$.
Topic 9.3: **Trap 1 (Stray constant breaks homogeneity):** $\frac{x + y + 1}{x - y}$ is **NOT** homogeneous because $+1$ has degree $0$ while $x, y$ have degree $1$! Shift the origin first.
Topic 9.3: **Trap 2 (Writing $\frac{dy}{dx} = x\frac{dv}{dx}$ instead of $v + x\frac{dv}{dx}$):** Forgetting the product-rule term $v$ destroys every single step that follows.
Topic 9.4: **Trap 1 (Reading $p(x)$ before dividing by the coefficient of $\frac{dy}{dx}$):** In $x\frac{dy}{dx} + 2y = x^3$, $p(x) = \frac{2}{x}$, NOT $2$!
Topic 9.4: **Trap 2 (Dropping the minus sign inside $p(x)$):** In $\frac{dy}{dx} - y\tan x = \sec x$, $p(x) = -\tan x \implies \int (-\tan x)\,dx = \ln|\cos x| \implies \text{IF} = \cos x$ (NOT $\sec x$!).

• Quick Shortcuts:
Topic 9.1: **LCM Power Trick for Radicals:** If an ODE has derivative radicals of denominators $p$ and $q$ (like $1/2$ and $1/3$), raise both sides to $\text{lcm}(p, q)$ (here $6$) **only on the isolated radical terms**, then read...
Topic 9.1: **Hidden `d(y/x^k)` Spotter:** Whenever you see $x^2 y' - kxy$ in a limit or integral equation, immediately divide by $x^{k+2}$—it collapses into $\frac{d}{dx}\left(\frac{y}{x^k}\right)$ in 5 seconds!
Topic 9.2: **Definite-Integral Evaluation Trick:** When the question only asks for $y(x_1)$ given $y(x_0) = y_0$ (and does NOT ask for the full curve equation), integrate **with limits directly**:
Topic 9.2: $$\int_{y_0}^{y_1} g(y)\,dy = \int_{x_0}^{x_1} f(x)\,dx$$
Topic 9.3: **Divide-by-Highest-Power Scan:** For rational ODEs, mentally divide top and bottom by $x^n$ (largest power of $x$). Every term must become a pure power of $v = y/x$ with no leftover $x$ or $y$—if so, homogeneous!
Topic 9.3: **Instant $d(y/x)$ / $d(x/y)$ Spotter:** Whenever you see $x\,dy - y\,dx$ sitting next to $f(y/x)$, divide by $x^2$ to get $d\left(\frac{y}{x}\right)$ immediately—you skip substituting $y = vx$ altogether!
Topic 9.4: **Immediate $\text{IF}$ recognition:** $p = -\frac{n}{x} \Rightarrow \text{IF} = \frac{1}{x^n}$; $p = \frac{2x}{1+x^2} \Rightarrow \text{IF} = 1 + x^2$; $p = \frac{x}{1+x^2} \Rightarrow \text{IF} = \sqrt{1+x^2}$; $p =...
Topic 9.4: **Integral-equation Leibniz trick:** When given $a(x)f(x) + b(x) = c\int_k^x g(t, f(t))\,dt$, plug $x = k$ first to get the hidden initial condition $f(k)$, then differentiate both sides to turn it into a linear ODE!

• Key Diagrams / Takeaways:
Diagram 9.1 — Ordinary Differential Equations — Order, Degree & General vs Particular Solutions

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

Diagram 9.2 — Method of Separation of Variables & Reducible-to-Separable Forms ($dy/dx = f(ax + by + c)$)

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

Diagram 9.3 — Homogeneous Differential Equations ($y = vx$ & $x = vy$ Forms)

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

Diagram 9.4 — First-Order Linear Differential Equations & Integrating Factor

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

Diagram 9.5 — Bernoulli Equations, Exact-Differential Shortcuts & Curve Applications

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

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 10 min.
