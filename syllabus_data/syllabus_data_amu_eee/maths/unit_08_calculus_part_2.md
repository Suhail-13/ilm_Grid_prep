# Unit 08: Calculus — Part 2 (Class 12)

## Complete List of AMUEEE Topics

* **Topic 8.1: Continuity and Differentiability** — Continuity, differentiability, chain rule, derivatives of inverse trigonometric functions, implicit functions, exponential and logarithmic functions, logarithmic differentiation, parametric differentiation, second-order derivatives, Rolle's theorem and Lagrange's Mean Value Theorem (with geometric interpretation).
* **Topic 8.2: Applications of Derivatives** — Rate of change of bodies, increasing and decreasing functions, tangents and normals, linear approximation and differentials, maxima and minima (first and second derivative tests), and simple optimization problems.
* **Topic 8.3: Integrals** — Integration as the inverse process of differentiation (antiderivative), integration by substitution, partial fractions, integration by parts, all 9 standard integral forms ($\int \frac{dx}{x^2 \pm a^2}$, $\int \frac{dx}{\sqrt{x^2 \pm a^2}}$, $\int \frac{dx}{\sqrt{a^2 - x^2}}$, $\int \frac{dx}{ax^2 + bx + c}$, $\int \frac{dx}{\sqrt{ax^2 + bx + c}}$, $\int \frac{px + q}{ax^2 + bx + c}\,dx$, $\int \frac{px + q}{\sqrt{ax^2 + bx + c}}\,dx$, $\int \sqrt{a^2 \pm x^2}\,dx$, $\int \sqrt{x^2 - a^2}\,dx$), definite integral as a limit of a sum, Fundamental Theorem of Calculus (FTC), and definite integral properties (King's, Queen's, even-odd, and periodic properties).
* **Topic 8.4: Applications of the Integrals** — Area under simple curves (lines, circles, parabolas, and ellipses in standard form), and area bounded between two curves.
* **Topic 8.5: Differential Equations** — Definition, order and degree, general and particular solutions, formation of differential equations, variable separable method, homogeneous first-order first-degree differential equations, and linear differential equations of the form $\frac{dy}{dx} + py = q$ (and $\frac{dx}{dy} + px = q$).

---

## Topic 8.1: Continuity and Differentiability

### Full Detailed Explanation

#### Everyday Intuition

Think about drawing the graph of a function on graph paper with a pencil. In Class 10, you plotted straight lines and smooth parabolas without ever lifting your pencil — that is **continuity**: no jumps, no gaps, and no missing holes at any point. Now imagine your pencil hits a sharp V-shaped corner (like $|x|$ at the origin): you did **not** lift the pencil (so it is continuous), yet your hand suddenly jerked to a new direction (no single tangent slope exists — so it is **not differentiable** there). Class 12 calculus simply turns these two visual ideas into exact limit checks and builds fast rules for differentiating every kind of curve — nested, inverse-trig, implicit, exponential, logarithmic, and parametric — plus Rolle's and Lagrange's Mean Value Theorems, which connect a journey's average speed to its instantaneous speed at some moment.

#### Step-by-Step Concept Mechanism

1. **Continuity at a Point and on an Interval:**
   * A real function $f(x)$ is **continuous at $x = c$** if the left-hand limit, right-hand limit, and function value all exist as finite real numbers and agree:
     $$\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = f(c)$$
   * **Types of discontinuity:** (i) *Removable* (limit exists but $\neq f(c)$ or $f(c)$ is undefined); (ii) *Jump* (LHL and RHL exist and are finite, but $\text{LHL} \neq \text{RHL}$, e.g. $[x]$ at integers); (iii) *Infinite / essential* (at least one side diverges or oscillates without settling, e.g. $\frac{1}{x}$ or $\sin\frac{1}{x}$ at $0$).
   * **Algebra of continuous functions:** If $f$ and $g$ are continuous at $c$, then $f \pm g$, $fg$, $kf$, $f/g$ (for $g(c) \neq 0$), and composition $f(g(x))$ (when $g$ is continuous at $c$ and $f$ is continuous at $g(c)$) are continuous at $c$.
   * **Continuity on $[a, b]$:** Continuous at every $x \in (a, b)$, right-continuous at $a$ ($\lim_{x\to a^+} f(x) = f(a)$), and left-continuous at $b$ ($\lim_{x\to b^-} f(x) = f(b)$).

2. **Differentiability at a Point:**
   * $f$ is **differentiable at $x = c$** if the left-hand derivative (LHD) and right-hand derivative (RHD) both exist finitely and are equal:
     $$L f'(c) = \lim_{h \to 0^-} \frac{f(c + h) - f(c)}{h} = \lim_{h \to 0^+} \frac{f(c + h) - f(c)}{h} = R f'(c)$$
   * **Fundamental link:** Every differentiable function at $c$ is automatically continuous at $c$. The converse is **false** — e.g. $f(x) = |x|$ is continuous at $x = 0$ but has $L f'(0) = -1 \neq +1 = R f'(0)$.
   * **Vertical tangent failure:** $f(x) = x^{1/3}$ is continuous at $0$ and has no sharp corner, yet $f'(0) = \infty$ (vertical tangent), so it is not differentiable at $0$.

3. **Chain Rule & Inverse Trigonometric Derivatives:**
   * If $y = f(u)$ and $u = g(x)$, then $\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}$. Think of it as peeling an onion layer by layer from the outside in.
   * Inverse trig derivatives come directly by writing $x = \sin y$ (etc.), differentiating implicitly, and choosing the principal-branch sign (so $\sqrt{1 - x^2} \ge 0$ for $\sin^{-1}, \cos^{-1}$). For complicated algebraic inputs like $\frac{2x}{1+x^2}$, substitute $x = \tan\theta$ first while **checking the quadrant/range** of $\theta$!

4. **Implicit, Exponential, Logarithmic & Logarithmic Differentiation:**
   * **Implicit functions** ($F(x, y) = 0$): Differentiate both sides with respect to $x$, attaching $\frac{dy}{dx}$ whenever differentiating a $y$-term via the chain rule, then collect $\frac{dy}{dx}$ terms on one side.
   * **Exponential & Logarithmic:** $\frac{d}{dx}(e^x) = e^x$, $\frac{d}{dx}(a^x) = a^x \ln a$, $\frac{d}{dx}(\ln |x|) = \frac{1}{x}$, $\frac{d}{dx}(\log_a x) = \frac{1}{x \ln a}$ (change base to natural log $\frac{\ln x}{\ln a}$ first).
   * **Logarithmic differentiation:** Whenever the variable appears in **both base and exponent** ($y = u(x)^{v(x)}$) or in a large product/quotient of powers and roots, take $\ln$ on both sides first. Never apply it to a sum $y = u + v$ directly — split as $y = y_1 + y_2$, differentiate $y_1$ and $y_2$ separately by logs, and add $\frac{dy}{dx} = \frac{dy_1}{dx} + \frac{dy_2}{dx}$.

5. **Parametric & Second-Order Derivatives:**
   * If $x = f(t)$ and $y = g(t)$ with $f'(t) \neq 0$, then:
     $$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{g'(t)}{f'(t)}$$
   * **Critical step for second-order parametric derivative:** Differentiate $\frac{dy}{dx}$ with respect to $x$ by applying the chain rule in $t$:
     $$\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{dy}{dx}\right) \cdot \frac{dt}{dx} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}$$
   * **Derivative of $f(x)$ with respect to $g(x)$:** Treat $u = f(x)$ and $v = g(x)$ as parametric functions of $x$, giving $\frac{du}{dv} = \frac{f'(x)}{g'(x)}$.

6. **Rolle's Theorem & Lagrange's Mean Value Theorem (LMVT):**
   * **Rolle's Theorem:** If $f$ is (i) continuous on $[a, b]$, (ii) differentiable on $(a, b)$, and (iii) $f(a) = f(b)$, then there exists at least one $c \in (a, b)$ such that $f'(c) = 0$. *Geometric meaning:* At least one point between $a$ and $b$ has a **horizontal tangent** (parallel to the $x$-axis).
   * **Lagrange's MVT:** If $f$ is (i) continuous on $[a, b]$ and (ii) differentiable on $(a, b)$, then there exists at least one $c \in (a, b)$ such that:
     $$f'(c) = \frac{f(b) - f(a)}{b - a}$$
     *Geometric meaning:* At least one point between $a$ and $b$ has a **tangent parallel to the secant chord** joining $A(a, f(a))$ and $B(b, f(b))$. Note that Rolle's theorem is simply the special case of LMVT when $f(a) = f(b)$.

<svg width="100%" style="max-width:740px; height:auto; display:block; margin:14px auto;" viewBox="0 0 740 270" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u08t1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="740" height="270" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <!-- Panel 1: Rolle's Theorem -->
  <text x="180" y="26" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">Rolle's Theorem: f(a) = f(b)</text>
  <line x1="35" y1="215" x2="330" y2="215" stroke="#334155" stroke-width="1.5" marker-end="url(#u08t1-arr)"/>
  <line x1="55" y1="230" x2="55" y2="45" stroke="#334155" stroke-width="1.5" marker-end="url(#u08t1-arr)"/>
  <text x="336" y="219" font-family="sans-serif" font-size="12" fill="#334155">x</text>
  <text x="44" y="47" font-family="sans-serif" font-size="12" fill="#334155">y</text>
  <!-- Horizontal line f(a) = f(b) -->
  <line x1="90" y1="155" x2="285" y2="155" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>
  <!-- Curve -->
  <path d="M 90 155 C 125 60, 240 60, 285 155" fill="none" stroke="#2563eb" stroke-width="2.8"/>
  <!-- Horizontal tangent at c -->
  <line x1="130" y1="84" x2="245" y2="84" stroke="#dc2626" stroke-width="2.2"/>
  <text x="188" y="75" font-family="sans-serif" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#dc2626">Horizontal tangent: f'(c) = 0</text>
  <!-- Drop lines -->
  <line x1="90" y1="155" x2="90" y2="215" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="186" y1="84" x2="186" y2="215" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="285" y1="155" x2="285" y2="215" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Points -->
  <circle cx="90" cy="155" r="4.5" fill="#2563eb"/>
  <circle cx="186" cy="84" r="4.5" fill="#dc2626"/>
  <circle cx="285" cy="155" r="4.5" fill="#2563eb"/>
  <text x="90" y="232" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#0f172a">a</text>
  <text x="186" y="232" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#dc2626">c</text>
  <text x="285" y="232" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#0f172a">b</text>
  <text x="180" y="253" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#475569">Tangent parallel to x-axis at some c in (a, b)</text>
  <!-- Divider -->
  <line x1="370" y1="22" x2="370" y2="250" stroke="#cbd5e1" stroke-width="1.2"/>
  <!-- Panel 2: Lagrange MVT -->
  <text x="555" y="26" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">Lagrange's MVT: Secant || Tangent</text>
  <line x1="400" y1="215" x2="705" y2="215" stroke="#334155" stroke-width="1.5" marker-end="url(#u08t1-arr)"/>
  <line x1="420" y1="230" x2="420" y2="45" stroke="#334155" stroke-width="1.5" marker-end="url(#u08t1-arr)"/>
  <text x="711" y="219" font-family="sans-serif" font-size="12" fill="#334155">x</text>
  <text x="409" y="47" font-family="sans-serif" font-size="12" fill="#334155">y</text>
  <!-- Secant chord from (455,180) to (655,100), slope = -80/200 = -0.4 -->
  <line x1="455" y1="180" x2="655" y2="100" stroke="#16a34a" stroke-width="2" stroke-dasharray="6,4"/>
  <!-- Smooth concave-down curve above chord -->
  <path d="M 455 180 C 490 70, 595 55, 655 100" fill="none" stroke="#2563eb" stroke-width="2.8"/>
  <!-- Parallel tangent line with slope -0.4 touching curve near (562, 79) -->
  <line x1="490" y1="108" x2="640" y2="48" stroke="#dc2626" stroke-width="2.2"/>
  <!-- Drop lines -->
  <line x1="455" y1="180" x2="455" y2="215" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="562" y1="79" x2="562" y2="215" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="655" y1="100" x2="655" y2="215" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Points -->
  <circle cx="455" cy="180" r="4.5" fill="#2563eb"/>
  <circle cx="562" cy="79" r="4.5" fill="#dc2626"/>
  <circle cx="655" cy="100" r="4.5" fill="#2563eb"/>
  <text x="455" y="232" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#0f172a">a</text>
  <text x="562" y="232" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#dc2626">c</text>
  <text x="655" y="232" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#0f172a">b</text>
  <text x="444" y="194" font-family="sans-serif" font-size="10.5" fill="#0f172a">A</text>
  <text x="665" y="102" font-family="sans-serif" font-size="10.5" fill="#0f172a">B</text>
  <text x="556" y="64" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#dc2626">f'(c) = (f(b)-f(a))/(b-a)</text>
  <text x="580" y="156" font-family="sans-serif" font-size="11" fill="#15803d">Secant AB</text>
  <text x="555" y="253" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#475569">Tangent at c is parallel to chord AB</text>
</svg>

#### Formulas, Symbols & Conditions

* **Continuity at $x = c$:** $\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = f(c)$ (all finite).
* **Differentiability at $x = c$:** $f'(c) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}$ exists finitely (LHD $=$ RHD).
* **Chain Rule:** $\frac{d}{dx}[f(g(x))] = f'(g(x)) \cdot g'(x)$.
* **Standard Inverse Trigonometric Derivatives:**
  * $\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}$, for $x \in (-1, 1)$
  * $\frac{d}{dx}(\cos^{-1} x) = -\frac{1}{\sqrt{1 - x^2}}$, for $x \in (-1, 1)$
  * $\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}$, for $x \in \mathbb{R}$
  * $\frac{d}{dx}(\cot^{-1} x) = -\frac{1}{1 + x^2}$, for $x \in \mathbb{R}$
  * $\frac{d}{dx}(\sec^{-1} x) = \frac{1}{|x|\sqrt{x^2 - 1}}$, for $|x| > 1$
  * $\frac{d}{dx}(\operatorname{cosec}^{-1} x) = -\frac{1}{|x|\sqrt{x^2 - 1}}$, for $|x| > 1$
* **Exponential & Logarithmic Derivatives:**
  * $\frac{d}{dx}(e^x) = e^x$, $\frac{d}{dx}(a^x) = a^x \ln a$ ($a > 0, a \neq 1$)
  * $\frac{d}{dx}(\ln |x|) = \frac{1}{x}$ ($x \neq 0$), $\frac{d}{dx}(\log_a x) = \frac{1}{x \ln a}$ ($x > 0, a > 0, a \neq 1$)
* **Logarithmic Differentiation Formula ($u(x) > 0$):**
  $$\frac{d}{dx}\left[u(x)^{v(x)}\right] = u(x)^{v(x)}\left[v'(x)\ln u(x) + \frac{v(x) u'(x)}{u(x)}\right]$$
* **Parametric Derivatives ($x = f(t), y = g(t)$):**
  $$\frac{dy}{dx} = \frac{g'(t)}{f'(t)}, \qquad \frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{f'(t)} = \frac{f'(t)g''(t) - g'(t)f''(t)}{[f'(t)]^3}$$
* **Rolle's Theorem:** $f$ continuous on $[a, b]$, differentiable on $(a, b)$, $f(a) = f(b) \implies \exists\, c \in (a, b)$ with $f'(c) = 0$.
* **Lagrange's MVT:** $f$ continuous on $[a, b]$, differentiable on $(a, b) \implies \exists\, c \in (a, b)$ with $f'(c) = \frac{f(b) - f(a)}{b - a}$.
* **Derivative of an inverse function:** If $g = f^{-1}$ and $f'(c) \neq 0$, then $g'(f(c)) = \frac{1}{f'(c)}$.

#### Common Mistakes & Traps

1. **Wrong parametric second derivative:** Writing $\frac{d^2y}{dx^2} = \frac{d^2y/dt^2}{d^2x/dt^2}$ is completely wrong! Always divide $\frac{d}{dt}\left(\frac{dy}{dx}\right)$ by $\frac{dx}{dt}$.
2. **Taking $\ln$ of a sum:** Writing $\ln(x^x + (\sin x)^x) = x\ln x + x\ln\sin x$ is a fatal algebra error. Separate into $u + v$ and differentiate each term individually.
3. **Ignoring principal branches in inverse trig:** $\cos^{-1}(\cos x)$ is NOT always $x$; on $(\pi, 2\pi)$ it equals $2\pi - x$, so its derivative is $-1$, not $+1$! Similarly $\sin^{-1}(\sin x)$ flips slope between $+1$ and $-1$.
4. **Assuming $|x - a| \cdot g(x)$ is always non-differentiable at $x = a$:** If $g(a) = 0$ and $g$ is continuous at $a$, then $h(x) = (x - a)|x - a|$ or $|x - a|g(x)$ **is differentiable** at $x = a$ with $h'(a) = 0$!
5. **Forgetting endpoint continuity in Rolle's/LMVT:** A function like $f(x) = [x]$ or $|x|$ fails one condition on $[-1, 1]$, so $f'(c) = 0$ is not guaranteed.

#### AMUEEE Speed Shortcuts

* **L'Hôpital's Rule for continuity constants:** When finding $f(a)$ for a $\frac{0}{0}$ form (like $\frac{1 - \tan x}{4x - \pi}$ as $x \to \pi/4$), differentiate numerator and denominator separately once instead of lengthy trig identities!
* **Infinite tower / nested expression trick:** For $y = f(x)^{f(x)^{\cdot s}}$ or $y = e^{x + y}$, replace the repeating tail with $y$, take logs, and differentiate implicitly in 2 lines.
* **Non-differentiability count for $|g(x)|$:** For a polynomial $g(x)$, $|g(x)|$ is non-differentiable **only at simple (odd-multiplicity) real roots** of $g(x) = 0$; even-multiplicity roots like $(x-3)^2$ or $(x-3)|x-3|$ remain smooth!
* **Homogeneous implicit relation shortcut:** If a relation reduces to $\frac{y}{x} = \text{constant}$ (e.g. $x^p y^q = (x + y)^{p+q}$ or $\cos^{-1}\frac{x^2 - y^2}{x^2 + y^2} = c$), then $\frac{dy}{dx} = \frac{y}{x}$ immediately!
* **Repeated factor check for $f(x) = x^p \sin(1/x)$ or $x^p \cos(1/x)$ at $0$:** Continuous iff $p > 0$; differentiable iff $p > 1$; continuous derivative ($f'$) iff $p > 2$. Memorize `0, 1, 2`!
* **Rolle's antiderivative trick:** To prove a polynomial $P(x) = 0$ has a root in $(a, b)$, integrate $P(x)$ to construct $F(x)$ and check if $F(a) = F(b)$.

### Solved Examples

#### Example 1 (Basic)
Find the value of $k$ so that the function
$$f(x) = \begin{cases} kx + 1, & x \le 3 \\ 3x - 5, & x > 3 \end{cases}$$
is continuous at $x = 3$.

**Solution:**
1. Compute the left-hand limit and value at $x = 3$:
   $$\text{LHL} = \lim_{x \to 3^-} (kx + 1) = 3k + 1 = f(3)$$
2. Compute the right-hand limit at $x = 3$:
   $$\text{RHL} = \lim_{x \to 3^+} (3x - 5) = 3(3) - 5 = 4$$
3. For continuity at $x = 3$, set $\text{LHL} = \text{RHL}$:
   $$3k + 1 = 4 \implies 3k = 3 \implies k = 1$$

**Answer:** $k = 1$.

#### Example 2 (Elementary)
Differentiate $y = \tan^{-1}\!\left(\frac{\sin x}{1 + \cos x}\right)$ with respect to $x$, for $x \in (-\pi, \pi)$.

**Solution:**
1. Apply the half-angle identities $\sin x = 2\sin\frac{x}{2}\cos\frac{x}{2}$ and $1 + \cos x = 2\cos^2\frac{x}{2}$:
   $$\frac{\sin x}{1 + \cos x} = \frac{2\sin(x/2)\cos(x/2)}{2\cos^2(x/2)} = \tan\frac{x}{2}$$
2. Since $x \in (-\pi, \pi)$, we have $\frac{x}{2} \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, which lies strictly inside the principal range of $\tan^{-1}$. Thus:
   $$y = \tan^{-1}\!\left(\tan\frac{x}{2}\right) = \frac{x}{2}$$
3. Differentiating with respect to $x$ gives:
   $$\frac{dy}{dx} = \frac{1}{2}$$

**Answer:** $\frac{1}{2}$.

#### Example 3 (Moderate)
Find $\frac{dy}{dx}$ if $y = x^{\sin x} + (\sin x)^x$ for $x \in (0, \pi)$.

**Solution:**
1. Split into two parts: let $u = x^{\sin x}$ and $v = (\sin x)^x$, so $y = u + v$ and $\frac{dy}{dx} = \frac{du}{dx} + \frac{dv}{dx}$.
2. For $u$: $\ln u = \sin x \cdot \ln x$. Differentiating implicitly:
   $$\frac{1}{u}\frac{du}{dx} = \cos x \ln x + \frac{\sin x}{x} \implies \frac{du}{dx} = x^{\sin x}\left(\cos x \ln x + \frac{\sin x}{x}\right)$$
3. For $v$: $\ln v = x \ln(\sin x)$. Differentiating implicitly:
   $$\frac{1}{v}\frac{dv}{dx} = \ln(\sin x) + x\cdot\frac{\cos x}{\sin x} \implies \frac{dv}{dx} = (\sin x)^x\left(\ln(\sin x) + x\cot x\right)$$
4. Add both derivatives:
   $$\frac{dy}{dx} = x^{\sin x}\left(\cos x \ln x + \frac{\sin x}{x}\right) + (\sin x)^x\left(\ln(\sin x) + x\cot x\right)$$

**Answer:** $x^{\sin x}\left(\cos x \ln x + \frac{\sin x}{x}\right) + (\sin x)^x\left(\ln(\sin x) + x\cot x\right)$.

#### Example 4 (Hard)
If $x = a(\theta - \sin\theta)$ and $y = a(1 - \cos\theta)$ ($a > 0$, $\theta \in (0, 2\pi)$), find $\frac{d^2y}{dx^2}$.

**Solution:**
1. Find the first derivatives with respect to $\theta$:
   $$\frac{dx}{d\theta} = a(1 - \cos\theta) = 2a\sin^2\frac{\theta}{2}, \qquad \frac{dy}{d\theta} = a\sin\theta = 2a\sin\frac{\theta}{2}\cos\frac{\theta}{2}$$
2. Compute $\frac{dy}{dx}$:
   $$\frac{dy}{dx} = \frac{2a\sin(\theta/2)\cos(\theta/2)}{2a\sin^2(\theta/2)} = \cot\frac{\theta}{2}$$
3. Differentiate $\frac{dy}{dx}$ with respect to $x$ using the parametric chain rule:
   $$\frac{d^2y}{dx^2} = \frac{\frac{d}{d\theta}\left(\cot\frac{\theta}{2}\right)}{dx/d\theta} = \frac{-\frac{1}{2}\operatorname{cosec}^2\frac{\theta}{2}}{2a\sin^2\frac{\theta}{2}} = -\frac{1}{4a}\operatorname{cosec}^4\frac{\theta}{2}$$

**Answer:** $-\frac{1}{4a}\operatorname{cosec}^4\frac{\theta}{2}$.

#### Example 5 (AMUEEE Entrance Level)
Verify Lagrange's Mean Value Theorem for $f(x) = x(x - 1)(x - 2)$ on $\left[0, \frac{1}{2}\right]$ and find the exact value of $c \in \left(0, \frac{1}{2}\right)$.

**Solution:**
1. $f(x) = x^3 - 3x^2 + 2x$ is a polynomial, so it is continuous on $\left[0, \frac{1}{2}\right]$ and differentiable on $\left(0, \frac{1}{2}\right)$. Thus LMVT applies.
2. Evaluate the endpoint values:
   $$f(0) = 0, \qquad f\!\left(\frac{1}{2}\right) = \frac{1}{2}\left(-\frac{1}{2}\right)\left(-\frac{3}{2}\right) = \frac{3}{8}$$
3. Mean secant slope:
   $$\frac{f(1/2) - f(0)}{1/2 - 0} = \frac{3/8}{1/2} = \frac{3}{4}$$
4. Set $f'(c) = \frac{3}{4}$ where $f'(x) = 3x^2 - 6x + 2$:
   $$3c^2 - 6c + 2 = \frac{3}{4} \implies 12c^2 - 24c + 5 = 0$$
5. Solve using the quadratic formula:
   $$c = \frac{24 \pm \sqrt{576 - 240}}{24} = 1 \pm \frac{\sqrt{336}}{24} = 1 \pm \frac{\sqrt{21}}{6}$$
6. Since $\sqrt{21} \approx 4.58$, $\frac{\sqrt{21}}{6} \approx 0.764$, so $1 + \frac{\sqrt{21}}{6} \approx 1.764 \notin \left(0, \frac{1}{2}\right)$ and $c = 1 - \frac{\sqrt{21}}{6} \approx 0.236 \in \left(0, \frac{1}{2}\right)$.

**Answer:** $c = 1 - \frac{\sqrt{21}}{6}$.

### "Try These" — Practice Questions (Topic 8.1)

1. **[AMUEEE 2015]** Let $f(x) = \sin x$, $g(x) = x^2$ and $h(x) = \log_e x$. If $G(x) = (h \circ g \circ f)(x)$, then $G''(x)$ is equal to
a) $2\operatorname{cosec}^2 x \cot x$
b) $-2\operatorname{cosec}^2 x \cot x$
c) $2\operatorname{cosec}^2 x$
d) $-2\operatorname{cosec}^2 x$

2. **[AMUEEE 2016]** If $x^y = e^{x - y}$, then $\frac{dy}{dx}$ is equal to
a) $\frac{1}{1 + \log x}$
b) $\frac{1}{(1 + \log x)^2}$
c) $\frac{\log x}{1 + \log x}$
d) $\frac{\log x}{(1 + \log x)^2}$

3. **[AMUEEE 2020]** If $f(x) = \frac{1 - \sqrt{2}\sin x}{\pi - 4x}$ for $x \neq \pi/4$, and $f(x) = a$ for $x = \pi/4$, is continuous at $x = \pi/4$, then $a =$
a) $4$
b) $2$
c) $1$
d) $1/4$

4. **[AMUEEE 2021]** If $f(x) = \begin{cases} x^p \cos \frac{1}{x}, & x \neq 0 \\ 0, & x = 0 \end{cases}$, then at $x = 0$, $f(x)$ is
a) continuous if $p > 0$ and differentiable if $p > 1$
b) continuous if $p > 1$ and differentiable if $p > 0$
c) continuous and differentiable if $p > 0$
d) none of these

5. **[AMUEEE 2024]** If $3(a + 2c) = 4(b + 3d)$, then the equation $ax^3 + bx^2 + cx + d = 0$ will have :
a) no real solution
b) at least one real root in $(-1, 0)$
c) at least one real root in $(0, 1)$
d) none of these

6. **[Practice Question]** The number of points at which the function $f(x) = |x - 1| + |x - 2| + |x - 3|$ fails to be differentiable is
a) $0$
b) $1$
c) $2$
d) $3$

7. **[Practice Question]** If $y = \sin^{-1}\!\left(2x\sqrt{1 - x^2}\right)$ for $-\frac{1}{\sqrt{2}} < x < \frac{1}{\sqrt{2}}$, then $\frac{dy}{dx}$ is
a) $\frac{1}{\sqrt{1 - x^2}}$
b) $\frac{2}{\sqrt{1 - x^2}}$
c) $\frac{-2}{\sqrt{1 - x^2}}$
d) $\frac{2}{1 + x^2}$

8. **[Practice Question]** If $x\sqrt{1 + y} + y\sqrt{1 + x} = 0$ for $-1 < x, y < 1$ and $x \neq y$, then $\frac{dy}{dx}$ equals
a) $\frac{1}{(1 + x)^2}$
b) $-\frac{1}{1 + x}$
c) $-\frac{1}{(1 + x)^2}$
d) $\frac{1}{1 + x^2}$

9. **[Practice Question]** If $y = \sin(m\sin^{-1} x)$, then $(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx}$ equals
a) $m^2 y$
b) $-m^2 y$
c) $m y$
d) $-m y$

10. **[Practice Question]** If $x = a\cos^3\theta$ and $y = a\sin^3\theta$, then the value of $\frac{dy}{dx}$ at $\theta = \frac{\pi}{3}$ is
a) $\sqrt{3}$
b) $-\sqrt{3}$
c) $\frac{1}{\sqrt{3}}$
d) $-\frac{1}{\sqrt{3}}$

11. **[Practice Question]** The derivative of $e^{x^2}$ with respect to $x^3$ at $x = 1$ is
a) $\frac{2e}{3}$
b) $\frac{3e}{2}$
c) $2e$
d) $\frac{e}{3}$

12. **[Practice Question]** The value of $c$ in Rolle's theorem for $f(x) = e^x(\sin x - \cos x)$ on $\left[\frac{\pi}{4}, \frac{5\pi}{4}\right]$ is
a) $\frac{\pi}{2}$
b) $\frac{3\pi}{4}$
c) $\pi$
d) $\frac{5\pi}{6}$

13. **[Practice Question]** The value of $c$ guaranteed by Lagrange's Mean Value Theorem for $f(x) = x^2 - 4x - 3$ on $[1, 4]$ is
a) $2$
b) $\frac{5}{2}$
c) $3$
d) $\frac{7}{2}$

14. **[Practice Question]** If $f(x) = \begin{cases} \frac{1 - \cos 4x}{x^2}, & x < 0 \\ a, & x = 0 \\ \frac{\sqrt{x}}{\sqrt{16 + \sqrt{x}} - 4}, & x > 0 \end{cases}$ is continuous at $x = 0$, then $a$ equals
a) $2$
b) $4$
c) $8$
d) $16$

15. **[Practice Question]** If $y = \ln(\sec x + \tan x)$, then $\frac{d^2y}{dx^2}$ is equal to
a) $\sec x$
b) $\sec^2 x$
c) $\sec x \tan x$
d) $\tan^2 x$

#### Answer Key (Topic 8.1)
1. d
2. d
3. d
4. a
5. b
6. d
7. b
8. c
9. b
10. b
11. a
12. c
13. b
14. c
15. c

#### Step-by-Step Solutions (Topic 8.1)
1. **d:** $G(x) = h(g(f(x))) = \log_e(\sin^2 x) = 2\log_e|\sin x|$. Then $G'(x) = 2\cot x$, and differentiating again yields $G''(x) = -2\operatorname{cosec}^2 x$.
2. **d:** Taking natural logs gives $y\log x = x - y \implies y(1 + \log x) = x \implies y = \frac{x}{1 + \log x}$. By the quotient rule, $\frac{dy}{dx} = \frac{(1 + \log x)\cdot 1 - x\cdot(1/x)}{(1 + \log x)^2} = \frac{\log x}{(1 + \log x)^2}$.
3. **d:** For continuity, $a = \lim_{x \to \pi/4}\frac{1 - \sqrt{2}\sin x}{\pi - 4x}$ ($\frac{0}{0}$ form). Applying L'Hôpital's rule gives $a = \lim_{x \to \pi/4}\frac{-\sqrt{2}\cos x}{-4} = \frac{\sqrt{2}(1/\sqrt{2})}{4} = \frac{1}{4}$.
4. **a:** $|x^p\cos(1/x)| \le |x|^p \to 0$ as $x \to 0$ iff $p > 0$ (continuity). For differentiability, $\frac{f(h)-f(0)}{h} = h^{p-1}\cos(1/h) \to 0$ iff $p - 1 > 0$, i.e. $p > 1$.
5. **b:** Define $f(x) = \frac{a}{4}x^4 + \frac{b}{3}x^3 + \frac{c}{2}x^2 + dx$. Clearly $f(0) = 0$ and $f(-1) = \frac{3a - 4b + 6c - 12d}{12} = \frac{3(a+2c) - 4(b+3d)}{12} = 0$. By Rolle's theorem on $[-1, 0]$, $f'(x) = ax^3 + bx^2 + cx + d = 0$ has at least one real root in $(-1, 0)$.
6. **d:** Each absolute-value term $|x - k|$ has a sharp corner at $x = k$ where the remaining two terms are linear (smooth). Thus $f$ is non-differentiable at $x = 1, 2, 3$ — a total of $3$ points.
7. **b:** Put $x = \sin\theta$ with $\theta \in (-\pi/4, \pi/4)$, so $2\theta \in (-\pi/2, \pi/2)$. Then $y = \sin^{-1}(\sin 2\theta) = 2\theta = 2\sin^{-1} x$, hence $\frac{dy}{dx} = \frac{2}{\sqrt{1 - x^2}}$.
8. **c:** Rewrite as $x\sqrt{1+y} = -y\sqrt{1+x}$ and square: $x^2(1+y) = y^2(1+x) \implies (x-y)(x+y+xy) = 0$. Since $x \neq y$, $y(1+x) = -x \implies y = \frac{-x}{1+x}$. Differentiating gives $\frac{dy}{dx} = -\frac{(1+x)-x}{(1+x)^2} = -\frac{1}{(1+x)^2}$.
9. **b:** $y' = \frac{m\cos(m\sin^{-1}x)}{\sqrt{1-x^2}}$. Squaring gives $(1-x^2)(y')^2 = m^2(1 - y^2)$. Differentiating once more gives $(1-x^2)\cdot 2y'y'' - 2x(y')^2 = -2m^2 yy'$. Dividing by $2y'$ gives $(1-x^2)y'' - xy' = -m^2 y$.
10. **b:** $\frac{dx}{d\theta} = -3a\cos^2\theta\sin\theta$ and $\frac{dy}{d\theta} = 3a\sin^2\theta\cos\theta$, so $\frac{dy}{dx} = -\tan\theta$. At $\theta = \frac{\pi}{3}$, $\frac{dy}{dx} = -\sqrt{3}$.
11. **a:** Let $u = e^{x^2}$ and $v = x^3$. Then $\frac{du}{dv} = \frac{du/dx}{dv/dx} = \frac{2xe^{x^2}}{3x^2} = \frac{2e^{x^2}}{3x}$. At $x = 1$, this equals $\frac{2e}{3}$.
12. **c:** $f(\pi/4) = 0 = f(5\pi/4)$, and $f$ is smooth on $[\pi/4, 5\pi/4]$. Compute $f'(x) = e^x(\sin x - \cos x) + e^x(\cos x + \sin x) = 2e^x\sin x = 0 \implies \sin c = 0 \implies c = \pi \in (\pi/4, 5\pi/4)$.
13. **b:** $f(1) = -6$ and $f(4) = -3$, so mean slope $= \frac{-3 - (-6)}{4 - 1} = 1$. Setting $f'(c) = 2c - 4 = 1$ gives $c = \frac{5}{2} \in (1, 4)$.
14. **c:** $\text{LHL} = \lim_{x \to 0^-}\frac{2\sin^2 2x}{x^2} = 2(2)^2 = 8$. For $x > 0$, rationalize the denominator: $\frac{\sqrt{x}(\sqrt{16+\sqrt{x}}+4)}{(16+\sqrt{x})-16} = \sqrt{16+\sqrt{x}} + 4 \to 4 + 4 = 8$. Hence $a = 8$.
15. **c:** $y' = \frac{\sec x\tan x + \sec^2 x}{\sec x + \tan x} = \sec x$. Differentiating once more gives $y'' = \sec x \tan x$.

---
## Topic 8.2: Applications of Derivatives

### Full Detailed Explanation

#### Everyday Intuition

Suppose you are riding a bicycle uphill, over a smooth crest, and down into a valley. Your speedometer gives the **rate of change** of position with time. While you are climbing, your height is **increasing** (upward slope, positive derivative); at the exact top of the crest, your bicycle is briefly level (zero slope — a **local maximum**); while rolling downhill, your height is **decreasing** (negative derivative); at the bottom of the valley, your path levels out again (**local minimum**). And if you momentarily aim a straight wooden plank flush against the curved hill at any spot, that plank is the **tangent**, while a flagpole standing perpendicular to it is the **normal**. Even linear **approximation** is simple: zoom far enough into any smooth curve and it looks like its straight tangent line!

#### Step-by-Step Concept Mechanism

1. **Rate of Change of Quantities:**
   * $\frac{dy}{dx}$ measures the instantaneous rate of change of $y$ with respect to $x$.
   * For **related rates** (two quantities changing with time $t$), write the geometric equation linking them (e.g. $V = \frac{4}{3}\pi r^3$, $A = xy$, $V = \frac{1}{3}\pi r^2 h$), use similar triangles or constraints to eliminate extra variables, differentiate both sides with respect to $t$, and **only then** substitute the instant's numerical values.
   * Economics terms: **Marginal Cost** $= \frac{dC}{dx}$ and **Marginal Revenue** $= \frac{dR}{dx}$.

2. **Increasing and Decreasing Functions:**
   * **Strictly increasing** on $I$: $x_1 < x_2 \implies f(x_1) < f(x_2)$. Guaranteed if $f'(x) > 0$ on open interval $I$ (or $f'(x) \ge 0$ with $f'(x) = 0$ only at isolated points, like $x^3$ at $0$).
   * **Strictly decreasing** on $I$: $x_1 < x_2 \implies f(x_1) > f(x_2)$. Guaranteed if $f'(x) < 0$ on open interval $I$.
   * **Wavy-curve workflow:** Compute $f'(x)$, factor completely, mark critical points (zeros and undefined points of $f'$) on the number line, and test the sign of $f'(x)$ in each interval.

3. **Tangents, Normals & Angle of Intersection:**
   * At a point $(x_1, y_1)$ on $y = f(x)$, the tangent slope is $m_T = \left.\frac{dy}{dx}\right|_{(x_1, y_1)}$.
   * **Tangent:** $y - y_1 = m_T(x - x_1)$. (If $m_T$ is infinite / vertical tangent, equation is $x = x_1$.)
   * **Normal** (perpendicular to tangent): slope $m_N = -\frac{1}{m_T}$, equation $y - y_1 = -\frac{1}{m_T}(x - x_1)$ (if $m_T = 0$, normal is $x = x_1$).
   * **Angle between two curves** meeting at $(x_1, y_1)$ with slopes $m_1, m_2$: $\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$. They cut **orthogonally** (at right angles) iff $m_1 m_2 = -1$.

4. **Approximation (Differentials):**
   * For a small change $\Delta x$ around an easy base point $x$:
     $$\Delta y = f(x + \Delta x) - f(x) \approx dy = f'(x)\,\Delta x \implies f(x + \Delta x) \approx f(x) + f'(x)\,\Delta x$$
   * **Errors:** Absolute error $\approx dx$; Relative error $\approx \frac{dx}{x}$; Percentage error $\approx \frac{dx}{x} \times 100\%$.

5. **Maxima and Minima (First & Second Derivative Tests):**
   * **Critical points:** Points $c$ in the domain where $f'(c) = 0$ or $f'(c)$ does not exist. Every local extremum of a function occurs at a critical point (or an endpoint).
   * **First Derivative Test (works even for corners!):** Move left to right across critical point $c$:
     * $f'$ changes sign **$+ \to -$**: **Local Maximum** at $c$.
     * $f'$ changes sign **$- \to +$**: **Local Minimum** at $c$.
     * $f'$ does **not** change sign ($+ \to +$ or $- \to -$): **Point of Inflection** (neither max nor min).
   * **Second Derivative Test (fast for smooth curves):** If $f'(c) = 0$ and $f''(c)$ exists:
     * $f''(c) < 0$: concave down $\implies$ **Local Maximum**.
     * $f''(c) > 0$: concave up $\implies$ **Local Minimum**.
     * $f''(c) = 0$: **Test fails** — fall back to the First Derivative Test!
   * **Absolute (Global) Max/Min on $[a, b]$:** Evaluate $f$ at **all critical points in $(a, b)$ AND both endpoints $a, b$**. Pick the largest and smallest values.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:14px auto;" viewBox="0 0 720 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u08t2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="720" height="280" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="360" y="25" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">Local Maximum, Point of Inflection, and Local Minimum</text>
  <!-- Axes -->
  <line x1="65" y1="220" x2="660" y2="220" stroke="#334155" stroke-width="1.6" marker-end="url(#u08t2-arr)"/>
  <line x1="95" y1="245" x2="95" y2="42" stroke="#334155" stroke-width="1.6" marker-end="url(#u08t2-arr)"/>
  <text x="668" y="224" font-family="sans-serif" font-size="12" fill="#334155">x</text>
  <text x="83" y="46" font-family="sans-serif" font-size="12" fill="#334155">y</text>
  <!-- Shaded increasing/decreasing bands -->
  <rect x="115" y="222" width="115" height="8" fill="#bbf7d0"/>
  <rect x="230" y="222" width="250" height="8" fill="#fecaca"/>
  <rect x="480" y="222" width="145" height="8" fill="#bbf7d0"/>
  <!-- Cubic curve: local max at (230, 82), inflection at (355, 136), local min at (480, 190) -->
  <path d="M 120 205 C 160 115, 190 82, 230 82 C 275 82, 315 110, 355 136 C 395 162, 435 190, 480 190 C 525 190, 565 140, 610 60" fill="none" stroke="#2563eb" stroke-width="3"/>
  <!-- Horizontal tangent at local max -->
  <line x1="175" y1="82" x2="285" y2="82" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Horizontal tangent at local min -->
  <line x1="425" y1="190" x2="535" y2="190" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Inflection tangent crossing curve -->
  <line x1="305" y1="104" x2="405" y2="168" stroke="#9333ea" stroke-width="1.8" stroke-dasharray="4,3"/>
  <!-- Vertical guides -->
  <line x1="230" y1="82" x2="230" y2="220" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="355" y1="136" x2="355" y2="220" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="480" y1="190" x2="480" y2="220" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Key points -->
  <circle cx="230" cy="82" r="5" fill="#16a34a"/>
  <circle cx="355" cy="136" r="5" fill="#9333ea"/>
  <circle cx="480" cy="190" r="5" fill="#dc2626"/>
  <!-- Labels -->
  <text x="230" y="60" font-family="sans-serif" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#15803d">Local Max</text>
  <text x="230" y="73" font-family="sans-serif" font-size="10.5" text-anchor="middle" fill="#15803d">f'(c) = 0, f''(c) &lt; 0</text>
  <text x="355" y="96" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#7e22ce">Inflection Point</text>
  <text x="355" y="109" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#7e22ce">f'' = 0 (concavity flips)</text>
  <text x="480" y="210" font-family="sans-serif" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#b91c1c">Local Min: f''(c) &gt; 0</text>
  <!-- Slope sign labels -->
  <text x="172" y="246" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#15803d">f' &gt; 0 (inc)</text>
  <text x="355" y="246" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#b91c1c">f' &lt; 0 (decreasing)</text>
  <text x="552" y="246" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#15803d">f' &gt; 0 (inc)</text>
  <!-- x ticks -->
  <text x="230" y="264" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#475569">x = c1 (+ to -)</text>
  <text x="355" y="264" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#475569">x = c2</text>
  <text x="480" y="264" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#475569">x = c3 (- to +)</text>
</svg>

#### Formulas, Symbols & Conditions

* **Rate of change:** Instantaneous rate of $y$ w.r.t. $t$ is $\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$.
* **Monotonicity on $(a, b)$:** $f'(x) > 0 \implies$ strictly increasing; $f'(x) < 0 \implies$ strictly decreasing.
* **Tangent at $(x_1, y_1)$:** $y - y_1 = m(x - x_1)$, where $m = f'(x_1)$.
* **Normal at $(x_1, y_1)$:** $y - y_1 = -\frac{1}{m}(x - x_1)$ ($m \neq 0$).
* **Lengths (subtangent, subnormal, tangent, normal at $(x_1, y_1)$):**
  * Length of tangent $= \left|\frac{y_1\sqrt{1 + m^2}}{m}\right|$, subtangent $= \left|\frac{y_1}{m}\right|$
  * Length of normal $= |y_1\sqrt{1 + m^2}|$, subnormal $= |y_1 m|$
* **Linear Approximation:** $f(x + \Delta x) \approx f(x) + f'(x)\,\Delta x$.
* **Power-law percentage error:** If $Q = k x^n$, then $\frac{\Delta Q}{Q} \approx n\,\frac{\Delta x}{x}$.
* **Second Derivative Test ($f'(c) = 0$):** $f''(c) < 0 \implies$ local max; $f''(c) > 0 \implies$ local min; $f''(c) = 0 \implies$ use 1st derivative test.
* **Concavity:** Tangent lies **below** curve when $f''(x) > 0$ (concave up); tangent lies **above** curve when $f''(x) < 0$ (concave down).

#### Common Mistakes & Traps

1. **Substituting numbers before differentiating in related rates:** If you plug $r = 15$ into $V = \frac{4}{3}\pi r^3$ first, differentiating gives $0$! Differentiate symbols first, plug values last.
2. **Wrong sign for decreasing rates:** If a length is decreasing at $6\text{ cm/min}$, write $\frac{dx}{dt} = -6$, not $+6$.
3. **Mixing up Second Derivative Test signs:** $f'' < 0$ means **maximum** (sad curve, opening down), NOT minimum!
4. **Forgetting boundary endpoints in closed-interval maxima/minima:** On $[a, b]$, the greatest/least value can occur at $x = a$ or $x = b$ where $f' \neq 0$.
5. **Assuming $f''(c) = 0$ guarantees an inflection point:** For $f(x) = x^4$, $f''(0) = 0$ yet $x = 0$ is a local **minimum** (since $f'$ flips $- \to +$).

#### AMUEEE Speed Shortcuts

* **Classic optimization benchmarks to memorize:**
  * Fixed sum $x + y = S \implies$ maximum product $xy$ at $x = y = S/2$.
  * Fixed perimeter rectangle $\implies$ maximum area is a **square**.
  * Maximum value of $\frac{\ln x}{x}$ is $\frac{1}{e}$ (at $x = e$); minimum value of $x^x$ ($x > 0$) is $e^{-1/e}$ (at $x = 1/e$).
  * Minimum value of $a\sec x + b\operatorname{cosec} x$ in $(0, \pi/2)$ is $(a^{2/3} + b^{2/3})^{3/2}$.
  * Minimum value of $a^2\tan^2 x + b^2\cot^2 x$ is $2ab$ (by AM–GM, no derivative needed!).
  * Least perimeter of a triangle circumscribed about a circle of radius $r$ is $6\sqrt{3}\,r$ (equilateral triangle).
* **Normal through origin / fixed point:** Write slope equality $\frac{y_1 - y_0}{x_1 - x_0} = -\frac{1}{f'(x_1)}$ directly instead of expanding the full normal equation.
* **AM–GM beats calculus:** Whenever optimizing a sum of positive reciprocals like $x + \frac{9}{x}$ ($x > 0$), AM–GM gives min $= 2\sqrt{9} = 6$ in 2 seconds.
* **Cubic curve check:** A cubic $f(x) = ax^3 + bx^2 + cx + d$ is strictly monotonic on all of $\mathbb{R}$ iff the discriminant of $f'(x) = 3ax^2 + 2bx + c$ satisfies $\Delta = 4(b^2 - 3ac) \le 0$.

### Solved Examples

#### Example 1 (Basic)
The radius of a circular ripple is increasing at the rate of $0.7\text{ cm/s}$. Find the rate of increase of its area when the radius is $10\text{ cm}$.

**Solution:**
1. Area of a circle: $A = \pi r^2$.
2. Differentiate both sides with respect to time $t$:
   $$\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}$$
3. Substitute $r = 10\text{ cm}$ and $\frac{dr}{dt} = 0.7\text{ cm/s}$:
   $$\frac{dA}{dt} = 2\pi(10)(0.7) = 14\pi\text{ cm}^2/\text{s}$$

**Answer:** $14\pi\text{ cm}^2/\text{s}$.

#### Example 2 (Elementary)
Use differentials to find the approximate value of $\sqrt{25.2}$.

**Solution:**
1. Let $f(x) = \sqrt{x}$. Choose the nearest perfect square $x = 25$ and $\Delta x = 0.2$.
2. Compute $f(25) = \sqrt{25} = 5$ and $f'(x) = \frac{1}{2\sqrt{x}} \implies f'(25) = \frac{1}{10} = 0.1$.
3. Apply linear approximation:
   $$\sqrt{25.2} \approx f(25) + f'(25)\,\Delta x = 5 + (0.1)(0.2) = 5.02$$

**Answer:** $5.02$.

#### Example 3 (Moderate)
Find the intervals in which $f(x) = 2x^3 - 9x^2 + 12x + 15$ is (i) strictly increasing, and (ii) strictly decreasing.

**Solution:**
1. Differentiate and factor:
   $$f'(x) = 6x^2 - 18x + 12 = 6(x^2 - 3x + 2) = 6(x - 1)(x - 2)$$
2. Critical points: $f'(x) = 0 \implies x = 1, 2$.
3. Check the sign of $f'(x)$ on the three intervals:
   * For $x < 1$: $(-)(-) = + \implies f'(x) > 0$ (strictly increasing).
   * For $1 < x < 2$: $(+)(-) = - \implies f'(x) < 0$ (strictly decreasing).
   * For $x > 2$: $(+)(+) = + \implies f'(x) > 0$ (strictly increasing).

**Answer:** Strictly increasing on $(-\infty, 1) \cup (2, \infty)$; strictly decreasing on $(1, 2)$.

#### Example 4 (Hard)
Find the equations of the tangent and normal to the curve $x^{2/3} + y^{2/3} = 2$ at the point $(1, 1)$.

**Solution:**
1. Differentiate implicitly with respect to $x$:
   $$\frac{2}{3}x^{-1/3} + \frac{2}{3}y^{-1/3}\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\left(\frac{y}{x}\right)^{1/3}$$
2. Evaluate slope at $(1, 1)$: $m_T = -\left(\frac{1}{1}\right)^{1/3} = -1$.
3. Tangent equation: $y - 1 = -1(x - 1) \implies x + y = 2$.
4. Normal slope: $m_N = -\frac{1}{-1} = 1$. Normal equation: $y - 1 = 1(x - 1) \implies y = x$.

**Answer:** Tangent: $x + y = 2$; Normal: $y = x$.

#### Example 5 (AMUEEE Entrance Level)
Prove that the height of the right circular cylinder of maximum volume that can be inscribed in a sphere of radius $R$ is $\frac{2R}{\sqrt{3}}$, and find its maximum volume.

**Solution:**
1. Let the cylinder have base radius $r$ and height $h$. By Pythagoras on the half-height, radius, and sphere radius:
   $$r^2 + \left(\frac{h}{2}\right)^2 = R^2 \implies r^2 = R^2 - \frac{h^2}{4}$$
2. Express volume purely in terms of $h$ ($0 < h < 2R$):
   $$V(h) = \pi r^2 h = \pi R^2 h - \frac{\pi}{4}h^3$$
3. Set $V'(h) = 0$:
   $$V'(h) = \pi R^2 - \frac{3\pi}{4}h^2 = 0 \implies h^2 = \frac{4R^2}{3} \implies h = \frac{2R}{\sqrt{3}}$$
4. Second derivative test: $V''(h) = -\frac{3\pi}{2}h < 0$ for all $h > 0$, confirming a **maximum**.
5. Maximum volume:
   $$V_{\max} = \pi\left(\frac{2R}{\sqrt{3}}\right)\left(R^2 - \frac{R^2}{3}\right) = \frac{4\pi R^3}{3\sqrt{3}}$$

**Answer:** $h = \frac{2R}{\sqrt{3}}$ and $V_{\max} = \frac{4\pi R^3}{3\sqrt{3}}$.

### "Try These" — Practice Questions (Topic 8.2)

1. **[AMUEEE 2016]** The maximum value of $\frac{\log x}{x}$ is
a) $1$
b) $\frac{2}{e}$
c) $e$
d) $\frac{1}{e}$

2. **[AMUEEE 2017]** The length '$x$' of a rectangle is decreasing at the rate of $6\text{ cm/min}$ and the width $y$ is increasing at the rate of $4\text{ cm/min}$. When $x = 8\text{ cm}$ and $y = 4\text{ cm}$, the rate of change of the area of the rectangle is
a) $8$
b) $16$
c) $24$
d) $32$

3. **[AMUEEE 2023]** Consider $f(x) = \tan^{-1}\!\left(\sqrt{\frac{1 + \sin x}{1 - \sin x}}\right)$, $x \in \left(0, \frac{\pi}{2}\right)$. A normal to $y = f(x)$ at $x = \frac{\pi}{6}$ also passes through the point :
a) $(0, 0)$
b) $\left(0, \frac{2\pi}{3}\right)$
c) $\left(\frac{\pi}{6}, 0\right)$
d) $\left(\frac{\pi}{4}, 0\right)$

4. **[AMUEEE 2024]** For the curve $y = xe^x$, the point :
a) $x = -1$ is a minimum
b) $x = 0$ is a minimum
c) $x = -1$ is a maximum
d) $x = 0$ is a maximum

5. **[AMUEEE 2025]** If the tangent to the curve $y = \frac{x}{x^2 - 3}$, $x \in \mathbb{R}$ ($x \ne \pm\sqrt{3}$) at a point $(\alpha, \beta) \ne (0, 0)$ on it is parallel to the line $3x + 9y - 17 = 0$, then :
a) $|6\alpha + 2\beta| = 9$
b) $|6\alpha + 2\beta| = 19$
c) $|2\alpha + 6\beta| = 19$
d) $|2\alpha + 6\beta| = 17$

6. **[Practice Question]** Using differentials, the approximate value of $(26)^{1/3}$ is
a) $\frac{80}{27}$
b) $\frac{82}{27}$
c) $\frac{28}{9}$
d) $\frac{26}{9}$

7. **[Practice Question]** The approximate increase in the volume of a cube of side $x\text{ m}$ caused by increasing its side by $2\%$ is
a) $0.02\,x^3\text{ m}^3$
b) $0.04\,x^3\text{ m}^3$
c) $0.06\,x^3\text{ m}^3$
d) $0.08\,x^3\text{ m}^3$

8. **[Practice Question]** On $\mathbb{R}$, the function $f(x) = x^3 - 3x^2 + 3x - 100$ is
a) strictly decreasing
b) strictly increasing
c) increasing on $(1, \infty)$ and decreasing on $(-\infty, 1)$
d) constant

9. **[Practice Question]** The point on the curve $y = x^2$ where the tangent is parallel to the chord joining $(0, 0)$ and $(2, 4)$ is
a) $(1, 1)$
b) $(2, 4)$
c) $\left(\frac{1}{2}, \frac{1}{4}\right)$
d) $(0, 0)$

10. **[Practice Question]** The acute angle of intersection between the curves $y = x^2$ and $x = y^2$ at $(1, 1)$ is
a) $\tan^{-1}\!\left(\frac{1}{2}\right)$
b) $\tan^{-1}\!\left(\frac{3}{4}\right)$
c) $\frac{\pi}{4}$
d) $\tan^{-1}(2)$

11. **[Practice Question]** The maximum value of $f(x) = \sin x + \cos x$ on $\left[0, \frac{\pi}{2}\right]$ is
a) $1$
b) $\sqrt{2}$
c) $2$
d) $\frac{1}{\sqrt{2}}$

12. **[Practice Question]** The minimum value of $f(x) = e^x + e^{-x}$ for $x \in \mathbb{R}$ is
a) $0$
b) $1$
c) $2$
d) $e$

13. **[Practice Question]** Among all rectangles with a fixed perimeter of $40\text{ cm}$, the maximum possible area is
a) $80\text{ cm}^2$
b) $96\text{ cm}^2$
c) $100\text{ cm}^2$
d) $120\text{ cm}^2$

14. **[Practice Question]** The equation of the tangent to the curve $y = x^3 - 3x + 2$ at the point where it crosses the $y$-axis is
a) $3x + y = 2$
b) $3x - y = 2$
c) $x + 3y = 6$
d) $y = 2$

15. **[Practice Question]** For $f(x) = x^3 - 6x^2 + 9x + 15$, the local maximum and local minimum values are respectively
a) $15$ and $19$
b) $19$ and $15$
c) $17$ and $15$
d) $19$ and $13$

#### Answer Key (Topic 8.2)
1. d
2. a
3. b
4. a
5. b
6. a
7. c
8. b
9. a
10. b
11. b
12. c
13. c
14. a
15. b

#### Step-by-Step Solutions (Topic 8.2)
1. **d:** Let $f(x) = \frac{\log x}{x}$ ($x > 0$). Then $f'(x) = \frac{1 - \log x}{x^2} = 0 \implies x = e$. For $x < e$, $f' > 0$; for $x > e$, $f' < 0$. Hence max value is $f(e) = \frac{1}{e}$.
2. **a:** $A = xy \implies \frac{dA}{dt} = x\frac{dy}{dt} + y\frac{dx}{dt} = 8(4) + 4(-6) = 32 - 24 = 8\text{ cm}^2/\text{min}$.
3. **b:** On $(0, \pi/2)$, $\sqrt{\frac{1+\sin x}{1-\sin x}} = \frac{\cos(x/2)+\sin(x/2)}{\cos(x/2)-\sin(x/2)} = \tan\!\left(\frac{\pi}{4}+\frac{x}{2}\right)$, so $f(x) = \frac{\pi}{4}+\frac{x}{2}$. At $x = \frac{\pi}{6}$, $y = \frac{\pi}{3}$ and $m_T = \frac{1}{2} \implies m_N = -2$. Normal: $y - \frac{\pi}{3} = -2\left(x - \frac{\pi}{6}\right) \implies y = -2x + \frac{2\pi}{3}$, which passes through $\left(0, \frac{2\pi}{3}\right)$.
4. **a:** $y' = (x + 1)e^x = 0 \implies x = -1$. Since $y'' = (x + 2)e^x$, we have $y''(-1) = e^{-1} > 0$, so $x = -1$ is a minimum.
5. **b:** Slope of $3x + 9y - 17 = 0$ is $-\frac{1}{3}$. Differentiating gives $y' = \frac{-(x^2 + 3)}{(x^2 - 3)^2}$. Setting $y'(\alpha) = -\frac{1}{3}$ yields $3(\alpha^2 + 3) = (\alpha^2 - 3)^2 \implies \alpha^4 - 9\alpha^2 = 0$. Since $(\alpha, \beta) \neq (0, 0)$, $\alpha = \pm 3$ and $\beta = \pm\frac{1}{2}$. In both cases $|6\alpha + 2\beta| = |18 + 1| = 19$.
6. **a:** Let $f(x) = x^{1/3}$ with $x = 27$ and $\Delta x = -1$. Then $f(27) = 3$ and $f'(27) = \frac{1}{3(27)^{2/3}} = \frac{1}{27}$. So $(26)^{1/3} \approx 3 - \frac{1}{27} = \frac{80}{27}$.
7. **c:** $V = x^3 \implies dV = 3x^2\,dx$. With $dx = 0.02x$, we get $dV = 3x^2(0.02x) = 0.06x^3\text{ m}^3$.
8. **b:** $f'(x) = 3x^2 - 6x + 3 = 3(x - 1)^2 \ge 0$ for all $x \in \mathbb{R}$, vanishing only at the single isolated point $x = 1$. Hence $f$ is strictly increasing on $\mathbb{R}$.
9. **a:** Slope of chord joining $(0, 0)$ and $(2, 4)$ is $\frac{4 - 0}{2 - 0} = 2$. Setting $y' = 2x = 2$ gives $x = 1$, hence the point is $(1, 1)$.
10. **b:** At $(1, 1)$, $m_1 = \left.\frac{dy}{dx}\right|_{y=x^2} = 2x = 2$ and $m_2 = \left.\frac{dy}{dx}\right|_{x=y^2} = \frac{1}{2y} = \frac{1}{2}$. Thus $\tan\theta = \left|\frac{2 - 1/2}{1 + 2(1/2)}\right| = \frac{3/2}{2} = \frac{3}{4} \implies \theta = \tan^{-1}\!\left(\frac{3}{4}\right)$.
11. **b:** $f'(x) = \cos x - \sin x = 0 \implies x = \frac{\pi}{4}$. Checking endpoints and critical point: $f(0) = 1$, $f(\pi/4) = \sqrt{2}$, $f(\pi/2) = 1$. Max value is $\sqrt{2}$.
12. **c:** $f'(x) = e^x - e^{-x} = 0 \implies x = 0$. Since $f''(x) = e^x + e^{-x} > 0$ everywhere, $x = 0$ gives the global minimum $f(0) = 1 + 1 = 2$.
13. **c:** $2(l + b) = 40 \implies b = 20 - l$, so $A(l) = l(20 - l) = 20l - l^2$. $A'(l) = 20 - 2l = 0 \implies l = 10, b = 10$ ($A'' = -2 < 0$). Max area $= 10 \times 10 = 100\text{ cm}^2$.
14. **a:** On the $y$-axis, $x = 0 \implies y = 2$, so the point is $(0, 2)$. Slope $y'(0) = 3(0)^2 - 3 = -3$. Tangent: $y - 2 = -3x \implies 3x + y = 2$.
15. **b:** $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0 \implies x = 1, 3$. Since $f''(x) = 6x - 12$: $f''(1) = -6 < 0 \implies$ local max $f(1) = 1 - 6 + 9 + 15 = 19$; $f''(3) = 6 > 0 \implies$ local min $f(3) = 27 - 54 + 27 + 15 = 15$.

---
## Topic 8.3: Integrals

### Full Detailed Explanation

#### Everyday Intuition

Differentiation breaks a motion down into tiny pieces: given distance $s(t)$, find speed $v(t) = \frac{ds}{dt}$. **Integration** runs that movie backward! Given your car's speedometer reading $v(t)$ every second, integration reconstructs the total distance travelled by adding up thousands of tiny rectangles of width $\Delta t$ and height $v(t)$. An **indefinite integral** finds the general antiderivative family $F(x) + C$ (remember that constants vanish when differentiated, so shifting a curve vertically keeps the same slope), while a **definite integral** $\int_a^b f(x)\,dx$ computes the exact net signed area between $x = a$ and $x = b$ by letting the rectangle widths shrink to zero.

#### Step-by-Step Concept Mechanism

1. **Integration as Inverse of Differentiation (Antiderivative):**
   * If $\frac{d}{dx}[F(x)] = f(x)$, then $\int f(x)\,dx = F(x) + C$, where $C$ is the arbitrary constant of integration.
   * Linearity holds: $\int [a f(x) + b g(x)]\,dx = a\int f(x)\,dx + b\int g(x)\,dx$. Never split products or quotients directly inside an integral!

2. **Three Core Integration Methods:**
   * **Substitution:** Spot an inner function $g(x)$ and its derivative $g'(x)\,dx$ sitting in the integrand. Set $t = g(x) \implies dt = g'(x)\,dx$. Always change the limits too when doing a definite integral so you never need to substitute back.
     * Key corollary: $\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C$ and $\int [f(x)]^n f'(x)\,dx = \frac{[f(x)]^{n+1}}{n+1} + C$ ($n \neq -1$).
   * **Partial Fractions** (for proper rational functions $\frac{P(x)}{Q(x)}$ with $\deg P < \deg Q$; if $\deg P \ge \deg Q$, do polynomial long division first!):
     * Distinct linear factors: $\frac{px + q}{(x - a)(x - b)} = \frac{A}{x - a} + \frac{B}{x - b}$.
     * Repeated linear factors: $\frac{px + q}{(x - a)^2} = \frac{A}{x - a} + \frac{B}{(x - a)^2}$.
     * Irreducible quadratic factor: $\frac{px^2 + qx + r}{(x - a)(x^2 + bx + c)} = \frac{A}{x - a} + \frac{Bx + C}{x^2 + bx + c}$.
   * **Integration by Parts (Product Rule Reversed):**
     $$\int u\,v\,dx = u\int v\,dx - \int \left[u' \left(\int v\,dx\right)\right]dx$$
     Choose the first function $u$ using **ILATE** priority: **I**nverse trig, **L**ogarithmic, **A**lgebraic, **T**rigonometric, **E**xponential.
     * **Special Cancellation Form:** $\int e^x\,[f(x) + f'(x)]\,dx = e^x f(x) + C$.

3. **All 9 Standard Integral Forms (AMUEEE Must-Know Toolkit):**
   * Forms 1–3 handle pure sums/differences of squares $x^2 \pm a^2$ and $a^2 - x^2$ (with or without square root).
   * Forms 4–5 handle any quadratic $ax^2 + bx + c$ by completing the square: $ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 + \frac{4ac - b^2}{4a^2}\right]$, then applying Forms 1–3.
   * Forms 6–7 handle linear-over-quadratic $\frac{px + q}{ax^2 + bx + c}$ (and square root): rewrite the numerator as $px + q = A \cdot \frac{d}{dx}(ax^2 + bx + c) + B = A(2ax + b) + B$, splitting into a trivial log/root integral plus Form 4 or Form 5!
   * Forms 8–9 handle $\sqrt{a^2 \pm x^2}$ and $\sqrt{x^2 - a^2}$ directly via integration by parts (taking $1$ as the second function $v$).

4. **Definite Integral as a Limit of a Sum (Riemann Sum):**
   * Divide $[a, b]$ into $n$ equal subintervals of width $h = \frac{b - a}{n}$:
     $$\int_a^b f(x)\,dx = \lim_{n \to \infty} h \sum_{r=1}^{n} f(a + rh), \qquad h = \frac{b - a}{n}$$
   * On $[0, 1]$: $\lim_{n \to \infty} \frac{1}{n}\sum_{r=1}^{n} f\!\left(\frac{r}{n}\right) = \int_0^1 f(x)\,dx$. (Replace $\frac{r}{n} \to x$, $\frac{1}{n} \to dx$, and match the upper/lower values of $\frac{r}{n}$ as $n \to \infty$!)

5. **Fundamental Theorem of Calculus (FTC) & Key Properties:**
   * **First FTC:** If $A(x) = \int_a^x f(t)\,dt$ for continuous $f$, then $A'(x) = f(x)$.
   * **Second FTC:** If $F'(x) = f(x)$ on $[a, b]$, then $\int_a^b f(x)\,dx = F(b) - F(a)$.
   * **King's, Queen's, Even–Odd, and Periodic properties** (listed in Formulas below) allow you to evaluate huge definite integrals without ever finding an antiderivative!

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:14px auto;" viewBox="0 0 720 275" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u08t3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="720" height="275" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="360" y="25" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">Definite Integral as Limit of Riemann Sum</text>
  <!-- Axes -->
  <line x1="65" y1="220" x2="650" y2="220" stroke="#334155" stroke-width="1.6" marker-end="url(#u08t3-arr)"/>
  <line x1="95" y1="242" x2="95" y2="42" stroke="#334155" stroke-width="1.6" marker-end="url(#u08t3-arr)"/>
  <text x="658" y="224" font-family="sans-serif" font-size="12" fill="#334155">x</text>
  <text x="83" y="46" font-family="sans-serif" font-size="12" fill="#334155">y</text>
  <!-- 8 Riemann Rectangles between a=140 and b=540 (width 50 each) -->
  <rect x="140" y="168" width="50" height="52" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <rect x="190" y="142" width="50" height="78" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <rect x="240" y="114" width="50" height="106" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <rect x="290" y="96" width="50" height="124" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <rect x="340" y="92" width="50" height="128" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
  <rect x="390" y="102" width="50" height="118" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <rect x="440" y="118" width="50" height="102" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <rect x="490" y="124" width="50" height="96" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>
  <!-- Smooth curve y = f(x) passing through rectangle right corners -->
  <path d="M 110 192 C 165 155, 225 112, 290 96 C 345 83, 395 100, 440 118 C 485 135, 535 120, 585 78" fill="none" stroke="#dc2626" stroke-width="2.8"/>
  <text x="588" y="72" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">y = f(x)</text>
  <!-- Highlighted strip labels -->
  <line x1="340" y1="227" x2="390" y2="227" stroke="#ca8a04" stroke-width="2"/>
  <text x="365" y="242" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#a16207">h = dx</text>
  <line x1="365" y1="92" x2="365" y2="220" stroke="#a16207" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="365" y="79" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#a16207">Height f(x_i)</text>
  <!-- Interval labels -->
  <text x="140" y="238" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">a</text>
  <text x="540" y="238" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">b</text>
  <!-- Caption formula -->
  <text x="360" y="262" font-family="sans-serif" font-size="11.5" text-anchor="middle" fill="#334155">As n -&gt; infinity (dx -&gt; 0), sum of f(x_i) * dx approaches exact area = Integral from a to b of f(x) dx</text>
</svg>

#### Formulas, Symbols & Conditions

* **All 9 Standard Integral Forms ($a > 0$):**
  1. $\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x - a}{x + a}\right| + C$; $\quad \int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\ln\left|\frac{a + x}{a - x}\right| + C$; $\quad \int \frac{dx}{x^2 + a^2} = \frac{1}{a}\tan^{-1}\!\left(\frac{x}{a}\right) + C$
  2. $\int \frac{dx}{\sqrt{x^2 - a^2}} = \ln\left|x + \sqrt{x^2 - a^2}\right| + C$; $\quad \int \frac{dx}{\sqrt{x^2 + a^2}} = \ln\left|x + \sqrt{x^2 + a^2}\right| + C$
  3. $\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\!\left(\frac{x}{a}\right) + C$ (for $|x| < a$)
  4. $\int \frac{dx}{ax^2 + bx + c}$ — factor out $a$, complete the square, apply Form 1.
  5. $\int \frac{dx}{\sqrt{ax^2 + bx + c}}$ — factor out $\sqrt{|a|}$, complete the square, apply Form 2 or Form 3.
  6. $\int \frac{px + q}{ax^2 + bx + c}\,dx$ — write $px + q = A(2ax + b) + B$; yields $A\ln|ax^2 + bx + c| + B \cdot (\text{Form 4})$.
  7. $\int \frac{px + q}{\sqrt{ax^2 + bx + c}}\,dx$ — write $px + q = A(2ax + b) + B$; yields $2A\sqrt{ax^2 + bx + c} + B \cdot (\text{Form 5})$.
  8. $\int \sqrt{a^2 - x^2}\,dx = \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\!\left(\frac{x}{a}\right) + C$; $\quad \int \sqrt{a^2 + x^2}\,dx = \frac{x}{2}\sqrt{a^2 + x^2} + \frac{a^2}{2}\ln\left|x + \sqrt{a^2 + x^2}\right| + C$
  9. $\int \sqrt{x^2 - a^2}\,dx = \frac{x}{2}\sqrt{x^2 - a^2} - \frac{a^2}{2}\ln\left|x + \sqrt{x^2 - a^2}\right| + C$

* **Trigonometric & Exponential Essentials:**
  * $\int \tan x\,dx = \ln|\sec x| + C$, $\int \cot x\,dx = \ln|\sin x| + C$
  * $\int \sec x\,dx = \ln|\sec x + \tan x| + C$, $\int \operatorname{cosec} x\,dx = \ln|\operatorname{cosec} x - \cot x| + C$
  * $\int e^x[f(x) + f'(x)]\,dx = e^x f(x) + C$
  * Weierstrass substitution for $\frac{dx}{a\sin x + b\cos x + c}$: put $t = \tan\frac{x}{2}$, $\sin x = \frac{2t}{1+t^2}$, $\cos x = \frac{1-t^2}{1+t^2}$, $dx = \frac{2\,dt}{1+t^2}$.

* **Definite Integral Properties:**
  * **King's Rule:** $\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx$; especially $\int_0^a f(x)\,dx = \int_0^a f(a - x)\,dx$.
  * **Queen's Rule:** $\int_0^{2a} f(x)\,dx = \int_0^a [f(x) + f(2a - x)]\,dx$. In particular, it equals $2\int_0^a f(x)\,dx$ if $f(2a - x) = f(x)$, and $0$ if $f(2a - x) = -f(x)$.
  * **Even–Odd Property:** $\int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx$ if $f(-x) = f(x)$ (even); equals $0$ if $f(-x) = -f(x)$ (odd).
  * **Periodic Property** ($f(x + T) = f(x)$): $\int_0^{nT} f(x)\,dx = n\int_0^T f(x)\,dx$ and $\int_a^{a+T} f(x)\,dx = \int_0^T f(x)\,dx$.
  * **Summation formulas for limit of a sum:** $\sum_{r=1}^n r = \frac{n(n+1)}{2}$, $\sum_{r=1}^n r^2 = \frac{n(n+1)(2n+1)}{6}$, $\sum_{r=1}^n r^3 = \left[\frac{n(n+1)}{2}\right]^2$.

#### Common Mistakes & Traps

1. **Swapping signs in $\frac{1}{x^2 - a^2}$ vs $\frac{1}{a^2 - x^2}$:** Remember: $\ln\left|\frac{x-a}{x+a}\right|$ for $x^2 - a^2$, and $\ln\left|\frac{a+x}{a-x}\right|$ for $a^2 - x^2$. Differentiate quickly to double-check sign!
2. **Forgetting the coefficient of $x$ inside $\sqrt{a^2 - k^2 x^2}$:** In $\int \sqrt{16 - 9x^2}\,dx$, you MUST divide by $k = 3$ (the chain-rule factor) or factor out $3$ first — don't forget the $\frac{1}{3}$ on $\sin^{-1}$!
3. **Forgetting to change limits after substitution:** In definite integrals, changing $x \to t$ without transforming $[a, b]$ produces a completely wrong answer.
4. **Misapplying King's/Even–Odd blindly on $|x|$ or $[x]$:** Always split the integral at every corner or jump point ($x$ where the expression inside $|\cdot|$ changes sign or inside $[\cdot]$ crosses an integer).
5. **Forgetting $+C$ in indefinite integrals** or **missing the minus sign in $\int \sqrt{x^2 - a^2}\,dx$** (only Form 9 has $-\frac{a^2}{2}\ln|\cdot|$!).

#### AMUEEE Speed Shortcuts

* **Classic King's Rule shortcut:** Whenever you see $\int_a^b \frac{f(x)}{f(x) + f(a + b - x)}\,dx$, the answer is **instantly $\frac{b - a}{2}$**!
* **Symmetric exponential denominator:** For any even function $g(x)$ and any $a > 0$, $\int_{-L}^{L} \frac{g(x)}{1 + a^x}\,dx = \int_0^L g(x)\,dx$ (pairing $x$ and $-x$ wipes out $1 + a^x$!).
* **Cover-up rule (Heaviside) for partial fractions:** To find $A$ in $\frac{P(x)}{(x - r)Q(x)}$, simply cover up $(x - r)$ and plug $x = r$ into the rest!
* **Differentiating options:** For tough indefinite integrals in MCQs, differentiating each option and matching the integrand (or testing $x = 0, 1$) often takes 15 seconds.
* **Wallis's quick formula** ($n \ge 1$ integer): $\int_0^{\pi/2} \sin^n x\,dx = \int_0^{\pi/2} \cos^n x\,dx = \frac{(n-1)(n-3)\cdot s}{n(n-2)\cdot s} \times \left(\frac{\pi}{2}\text{ if }n\text{ even, }1\text{ if }n\text{ odd}\right)$.
* **Log-trig classic:** $\int_0^{\pi/2} \ln(\sin x)\,dx = \int_0^{\pi/2} \ln(\cos x)\,dx = -\frac{\pi}{2}\ln 2$, and $\int_0^{\pi/2} \ln(\tan x)\,dx = 0$.

### Solved Examples

#### Example 1 (Basic)
Evaluate $\int \frac{\sec^2(\ln x)}{x}\,dx$ ($x > 0$).

**Solution:**
1. Notice that $\frac{d}{dx}(\ln x) = \frac{1}{x}$. Substitute $t = \ln x \implies dt = \frac{dx}{x}$.
2. The integral becomes:
   $$\int \sec^2 t\,dt = \tan t + C$$
3. Substitute back $t = \ln x$:
   $$\tan(\ln x) + C$$

**Answer:** $\tan(\ln x) + C$.

#### Example 2 (Elementary)
Evaluate $\int \frac{x}{(x - 1)(x - 2)}\,dx$.

**Solution:**
1. Apply partial fractions: $\frac{x}{(x - 1)(x - 2)} = \frac{A}{x - 1} + \frac{B}{x - 2}$.
2. By the cover-up rule: $A = \frac{1}{1 - 2} = -1$ and $B = \frac{2}{2 - 1} = 2$.
3. Integrate term by term:
   $$\int \left(\frac{-1}{x - 1} + \frac{2}{x - 2}\right)dx = -\ln|x - 1| + 2\ln|x - 2| + C = \ln\left|\frac{(x - 2)^2}{x - 1}\right| + C$$

**Answer:** $\ln\left|\frac{(x - 2)^2}{x - 1}\right| + C$.

#### Example 3 (Moderate)
Evaluate $\int \frac{3x + 5}{x^2 + 2x + 5}\,dx$.

**Solution:**
1. Express numerator using $\frac{d}{dx}(x^2 + 2x + 5) = 2x + 2$:
   $$3x + 5 = \frac{3}{2}(2x + 2) + 2$$
2. Split into two integrals:
   $$I = \frac{3}{2}\int \frac{2x + 2}{x^2 + 2x + 5}\,dx + 2\int \frac{dx}{(x + 1)^2 + 2^2}$$
3. Evaluate both using $\int \frac{f'}{f}\,dx$ and Form 1 ($\tan^{-1}$):
   $$I = \frac{3}{2}\ln(x^2 + 2x + 5) + 2\cdot\frac{1}{2}\tan^{-1}\!\left(\frac{x + 1}{2}\right) + C$$

**Answer:** $\frac{3}{2}\ln(x^2 + 2x + 5) + \tan^{-1}\!\left(\frac{x + 1}{2}\right) + C$.

#### Example 4 (Hard)
Evaluate $\int_0^2 (x^2 + 1)\,dx$ directly as the limit of a Riemann sum.

**Solution:**
1. Here $a = 0$, $b = 2$, so $h = \frac{2 - 0}{n} = \frac{2}{n}$ and $x_r = a + rh = \frac{2r}{n}$.
2. Set up the Riemann sum:
   $$I = \lim_{n \to \infty} \frac{2}{n}\sum_{r=1}^{n}\left(\frac{4r^2}{n^2} + 1\right) = \lim_{n \to \infty} \frac{2}{n}\left[\frac{4}{n^2}\cdot\frac{n(n+1)(2n+1)}{6} + n\right]$$
3. Simplify inside the brackets:
   $$I = \lim_{n \to \infty} 2\left[\frac{2}{3}\left(1 + \frac{1}{n}\right)\left(2 + \frac{1}{n}\right) + 1\right]$$
4. Let $n \to \infty$:
   $$I = 2\left[\frac{2}{3}(1)(2) + 1\right] = 2\left(\frac{7}{3}\right) = \frac{14}{3}$$

**Answer:** $\frac{14}{3}$.

#### Example 5 (AMUEEE Entrance Level)
Evaluate $I = \int_0^\pi \frac{x\sin x}{1 + \cos^2 x}\,dx$.

**Solution:**
1. Apply King's rule $x \mapsto \pi - x$:
   $$I = \int_0^\pi \frac{(\pi - x)\sin(\pi - x)}{1 + \cos^2(\pi - x)}\,dx = \int_0^\pi \frac{(\pi - x)\sin x}{1 + \cos^2 x}\,dx$$
2. Add the original and transformed integrals:
   $$2I = \pi\int_0^\pi \frac{\sin x}{1 + \cos^2 x}\,dx \implies I = \frac{\pi}{2}\int_0^\pi \frac{\sin x}{1 + \cos^2 x}\,dx$$
3. Substitute $t = \cos x \implies dt = -\sin x\,dx$. As $x: 0 \to \pi$, $t: 1 \to -1$:
   $$I = \frac{\pi}{2}\int_1^{-1} \frac{-dt}{1 + t^2} = \frac{\pi}{2}\int_{-1}^{1} \frac{dt}{1 + t^2} = \frac{\pi}{2}\left[\tan^{-1} t\right]_{-1}^{1} = \frac{\pi}{2}\left(\frac{\pi}{4} + \frac{\pi}{4}\right) = \frac{\pi^2}{4}$$

**Answer:** $\frac{\pi^2}{4}$.

### "Try These" — Practice Questions (Topic 8.3)

1. **[AMUEEE 2016]** The value of the integral $\int_{-2}^0 \frac{dx}{\sqrt{12 - x^2 - 4x}}$ is
a) $\frac{\pi}{2}$
b) $\frac{\pi}{6}$
c) $\frac{\pi}{3}$
d) $-\frac{\pi}{6}$

2. **[AMUEEE 2017]** The integral $\int e^x(1 + \tan x)\sec x\,dx$ equals
a) $e^x\cot x + C$
b) $e^x\tan x + C$
c) $e^x\sec x + C$
d) $e^x\cos x + C$

3. **[AMUEEE 2022]** The value of $\int \frac{e^x(1 + x)}{\cos^2(xe^x)}\,dx$ is :
a) $\tan(xe^x) + c$
b) $-\tan(xe^x) + c$
c) $\operatorname{cosec}(xe^x) + c$
d) $\sec(xe^x) + c$

4. **[AMUEEE 2024]** $\int_{0}^{2\pi} \cos^5 x\,dx$ is equal to :
a) $1$
b) $0$
c) $\pi$
d) $\frac{\pi}{2}$

5. **[AMUEEE 2025]** The value of $\int_{-\pi}^{\pi} \frac{\cos^2 x}{1 + a^x}\,dx$, $a > 0$ is :
a) $a\pi$
b) $\frac{\pi}{2}$
c) $\frac{\pi}{a}$
d) $2\pi$

6. **[Practice Question]** $\int \frac{dx}{x^2 - 16}$ equals
a) $\frac{1}{4}\ln\left|\frac{x - 4}{x + 4}\right| + C$
b) $\frac{1}{8}\ln\left|\frac{x - 4}{x + 4}\right| + C$
c) $\frac{1}{8}\ln\left|\frac{x + 4}{x - 4}\right| + C$
d) $\frac{1}{4}\tan^{-1}\!\left(\frac{x}{4}\right) + C$

7. **[Practice Question]** $\int \frac{dx}{\sqrt{x^2 + 9}}$ is equal to
a) $\sin^{-1}\!\left(\frac{x}{3}\right) + C$
b) $\ln\left|x + \sqrt{x^2 + 9}\right| + C$
c) $\frac{1}{3}\tan^{-1}\!\left(\frac{x}{3}\right) + C$
d) $\ln\left|x - \sqrt{x^2 + 9}\right| + C$

8. **[Practice Question]** $\int \frac{dx}{x^2 + 6x + 13}$ equals
a) $\frac{1}{2}\tan^{-1}\!\left(\frac{x + 3}{2}\right) + C$
b) $\tan^{-1}\!\left(\frac{x + 3}{2}\right) + C$
c) $\frac{1}{4}\ln\left|\frac{x + 1}{x + 5}\right| + C$
d) $\frac{1}{2}\tan^{-1}\!\left(\frac{x - 3}{2}\right) + C$

9. **[Practice Question]** $\int \sqrt{x^2 + 4}\,dx$ equals
a) $\frac{x}{2}\sqrt{x^2 + 4} - 2\ln\left|x + \sqrt{x^2 + 4}\right| + C$
b) $\frac{x}{2}\sqrt{x^2 + 4} + 2\ln\left|x + \sqrt{x^2 + 4}\right| + C$
c) $\frac{x}{2}\sqrt{x^2 + 4} + 4\ln\left|x + \sqrt{x^2 + 4}\right| + C$
d) $x\sqrt{x^2 + 4} + 2\ln\left|x + \sqrt{x^2 + 4}\right| + C$

10. **[Practice Question]** $\int x e^{2x}\,dx$ is equal to
a) $\frac{e^{2x}}{2}(2x - 1) + C$
b) $\frac{e^{2x}}{4}(2x + 1) + C$
c) $\frac{e^{2x}}{4}(2x - 1) + C$
d) $\frac{e^{2x}}{2}(x - 1) + C$

11. **[Practice Question]** The value of $\int_0^1 \frac{dx}{(x + 1)(x + 2)}$ is
a) $\ln\frac{3}{2}$
b) $\ln\frac{4}{3}$
c) $\ln\frac{2}{3}$
d) $\ln 2$

12. **[Practice Question]** The value of $\int_{-1}^{1} \left(x^7\cos^4 x + x^3 + 3\right)\,dx$ is
a) $0$
b) $3$
c) $6$
d) $9$

13. **[Practice Question]** $\lim_{n \to \infty} \sum_{r=1}^{n} \frac{n}{n^2 + r^2}$ is equal to
a) $\frac{\pi}{2}$
b) $\frac{\pi}{4}$
c) $\ln 2$
d) $1$

14. **[Practice Question]** $\int \frac{2x + 3}{\sqrt{x^2 + 2x + 5}}\,dx$ equals
a) $\sqrt{x^2 + 2x + 5} + \ln\left|(x + 1) + \sqrt{x^2 + 2x + 5}\right| + C$
b) $2\sqrt{x^2 + 2x + 5} + \ln\left|(x + 1) + \sqrt{x^2 + 2x + 5}\right| + C$
c) $2\sqrt{x^2 + 2x + 5} + \sin^{-1}\!\left(\frac{x + 1}{2}\right) + C$
d) $2\sqrt{x^2 + 2x + 5} - \ln\left|(x + 1) + \sqrt{x^2 + 2x + 5}\right| + C$

15. **[Practice Question]** The value of $\int_0^{\pi/2} \ln(\tan x)\,dx$ is
a) $\frac{\pi}{2}\ln 2$
b) $-\frac{\pi}{2}\ln 2$
c) $0$
d) $1$

#### Answer Key (Topic 8.3)
1. b
2. c
3. a
4. b
5. b
6. b
7. b
8. a
9. b
10. c
11. b
12. c
13. b
14. b
15. c

#### Step-by-Step Solutions (Topic 8.3)
1. **b:** Complete the square: $12 - x^2 - 4x = 16 - (x + 2)^2$. Using Form 3, $\left[\sin^{-1}\!\left(\frac{x + 2}{4}\right)\right]_{-2}^{0} = \sin^{-1}\!\left(\frac{1}{2}\right) - \sin^{-1}(0) = \frac{\pi}{6}$.
2. **c:** Rewrite as $\int e^x(\sec x + \sec x\tan x)\,dx$. With $f(x) = \sec x$, $f'(x) = \sec x\tan x$, so the result is $e^x\sec x + C$.
3. **a:** Put $t = xe^x \implies dt = e^x(1 + x)\,dx$. The integral reduces to $\int \sec^2 t\,dt = \tan t + c = \tan(xe^x) + c$.
4. **b:** By Queen's rule, $\cos^5(2\pi - x) = \cos^5 x$, so $I = 2\int_0^\pi \cos^5 x\,dx$. Applying Queen's rule again, $\cos^5(\pi - x) = -\cos^5 x$, giving $I = 0$.
5. **b:** Substituting $x \mapsto -x$ gives $I = \int_{-\pi}^{\pi} \frac{a^x\cos^2 x}{1 + a^x}\,dx$. Adding both yields $2I = \int_{-\pi}^{\pi} \cos^2 x\,dx = 2\int_0^\pi \frac{1 + \cos 2x}{2}\,dx = \pi \implies I = \frac{\pi}{2}$.
6. **b:** Using Form 1 with $a = 4$: $\int \frac{dx}{x^2 - 4^2} = \frac{1}{2(4)}\ln\left|\frac{x - 4}{x + 4}\right| + C = \frac{1}{8}\ln\left|\frac{x - 4}{x + 4}\right| + C$.
7. **b:** Directly from Form 2 with $a = 3$: $\int \frac{dx}{\sqrt{x^2 + 3^2}} = \ln\left|x + \sqrt{x^2 + 9}\right| + C$.
8. **a:** Complete the square: $x^2 + 6x + 13 = (x + 3)^2 + 2^2$. By Form 1/4, $\frac{1}{2}\tan^{-1}\!\left(\frac{x + 3}{2}\right) + C$.
9. **b:** Directly from Form 8 with $a = 2$: $\frac{x}{2}\sqrt{x^2 + 4} + \frac{4}{2}\ln\left|x + \sqrt{x^2 + 4}\right| + C = \frac{x}{2}\sqrt{x^2 + 4} + 2\ln\left|x + \sqrt{x^2 + 4}\right| + C$.
10. **c:** By parts with $u = x$ and $v = e^{2x}$: $x\frac{e^{2x}}{2} - \int 1\cdot\frac{e^{2x}}{2}\,dx = \frac{xe^{2x}}{2} - \frac{e^{2x}}{4} + C = \frac{e^{2x}}{4}(2x - 1) + C$.
11. **b:** Partial fractions give $\frac{1}{(x + 1)(x + 2)} = \frac{1}{x + 1} - \frac{1}{x + 2}$. Evaluating: $\left[\ln\left|\frac{x + 1}{x + 2}\right|\right]_0^1 = \ln\frac{2}{3} - \ln\frac{1}{2} = \ln\frac{4}{3}$.
12. **c:** Both $x^7\cos^4 x$ and $x^3$ are odd functions, so their integrals over $[-1, 1]$ vanish. Only $\int_{-1}^{1} 3\,dx = 3[1 - (-1)] = 6$ remains.
13. **b:** Factor out $\frac{1}{n}$: $\lim_{n\to\infty}\frac{1}{n}\sum_{r=1}^n \frac{1}{1 + (r/n)^2} = \int_0^1 \frac{dx}{1 + x^2} = [\tan^{-1} x]_0^1 = \frac{\pi}{4}$.
14. **b:** Write $2x + 3 = (2x + 2) + 1$. Then $\int \frac{2x + 2}{\sqrt{x^2 + 2x + 5}}\,dx = 2\sqrt{x^2 + 2x + 5}$ and $\int \frac{dx}{\sqrt{(x + 1)^2 + 2^2}} = \ln\left|(x + 1) + \sqrt{x^2 + 2x + 5}\right|$. Sum plus $C$ matches (b).
15. **c:** Let $I = \int_0^{\pi/2}\ln(\tan x)\,dx$. By King's rule, $I = \int_0^{\pi/2}\ln(\cot x)\,dx = -\int_0^{\pi/2}\ln(\tan x)\,dx = -I \implies 2I = 0 \implies I = 0$.

---
## Topic 8.4: Applications of the Integrals

### Full Detailed Explanation

#### Everyday Intuition

In Class 10, finding areas of rectangles, triangles, circles, and trapeziums was easy because their boundaries were straight lines or circular arcs. Real shapes — parabolic arches, elliptical windows, or the slice cut between a line and a curve — have curved boundaries. Integration solves all of them with one simple idea: **slice the region into paper-thin strips** (either vertical strips of width $dx$ or horizontal strips of thickness $dy$), write the area of one thin rectangle as `length × thickness`, and add them all up with a definite integral. Because **geometric area is always non-negative**, any piece dipping below the $x$-axis (or left of the $y$-axis) must be counted with a minus sign (or absolute value).

#### Step-by-Step Concept Mechanism

1. **Vertical Strips ($dx$) vs. Horizontal Strips ($dy$):**
   * **Vertical strip** (best when curves are written as $y = f(x)$):
     $$\text{Area} = \int_a^b |f(x)|\,dx$$
     If the curve crosses the $x$-axis at $c \in (a, b)$, **split the integral at $c$**: $\text{Area} = \int_a^c |f(x)|\,dx + \int_c^b |f(x)|\,dx$.
   * **Horizontal strip** (best when curves are written as $x = g(y)$, e.g. $y^2 = 4ax$):
     $$\text{Area} = \int_c^d |g(y)|\,dy$$

2. **Area Under Standard Curves (Lines, Circles, Parabolas, Ellipses):**
   * **Lines:** Use geometry (triangle/trapezium) as a quick cross-check!
   * **Circle $x^2 + y^2 = r^2$:** Use symmetry across both axes: $\text{Area} = 4\int_0^r \sqrt{r^2 - x^2}\,dx = \pi r^2$. (Watch for "in the first quadrant", "smaller region", or "above $x$-axis"!)
   * **Ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$:** $\text{Area} = 4\int_0^a \frac{b}{a}\sqrt{a^2 - x^2}\,dx = \pi ab$.
   * **Parabola $y^2 = 4ax$:** Symmetric about the $x$-axis; area bounded by $x = c$ is $2\int_0^c 2\sqrt{ax}\,dx = \frac{8}{3}\sqrt{a}\,c^{3/2}$.

3. **Area Bounded Between Two Curves:**
   * **Step 1:** Sketch a rough diagram of both curves and identify **which curve is on top** (or on the right for $dy$ strips).
   * **Step 2:** Solve the two equations simultaneously to find exact **points of intersection** (these give the limits of integration).
   * **Step 3:** Integrate `(upper − lower) dx` (or `(right − left) dy`):
     $$\text{Area} = \int_a^b \left[y_{\text{upper}}(x) - y_{\text{lower}}(x)\right]dx \quad \text{or} \quad \int_c^d \left[x_{\text{right}}(y) - x_{\text{left}}(y)\right]dy$$
   * **Step 4:** If the curves swap top/bottom roles inside $[a, b]$, split at every crossing point so each piece stays positive.

4. **Symmetry & Inequality Regions:**
   * For regions like $|x - h| + |y - k| \le r$, you immediately get a **square (diamond)** rotated by $45^\circ$ with diagonals $2r$ and $2r$ and area $2r^2$!
   * For $y_1(x) \le y \le y_2(x)$, the inequality automatically tells you which curve is upper ($y_2$) and which is lower ($y_1$); solve $y_1 = y_2$ for limits.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:14px auto;" viewBox="0 0 720 295" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u08t4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="720" height="295" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="360" y="25" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">Area Between Parabola y = x^2 and Line y = x + 2</text>
  <!-- Coordinate system: origin at (260, 235), scale: 1 x-unit = 90px, 1 y-unit = 42px -->
  <!-- Axes -->
  <line x1="80" y1="235" x2="545" y2="235" stroke="#334155" stroke-width="1.6" marker-end="url(#u08t4-arr)"/>
  <line x1="260" y1="265" x2="260" y2="42" stroke="#334155" stroke-width="1.6" marker-end="url(#u08t4-arr)"/>
  <text x="553" y="239" font-family="sans-serif" font-size="12" fill="#334155">x</text>
  <text x="247" y="45" font-family="sans-serif" font-size="12" fill="#334155">y</text>
  <!-- Shaded exact region between y = x + 2 and y = x^2 on [-1, 2] -->
  <polygon points="170,193 440,67 417.5,107.9 395,140.5 372.5,169 350,193 327.5,211.4 305,224.5 282.5,232.4 260,235 237.5,232.4 215,224.5 192.5,211.4 170,193" fill="#bfdbfe" fill-opacity="0.55" stroke="none"/>
  <!-- Highlighted vertical strip at x = 1 (px 350), width 18px: top y = 3 (109), bot y = 1 (193) -->
  <rect x="341" y="109" width="18" height="84" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
  <!-- Parabola y = x^2 (x from -1.5 to 2.2) -->
  <polyline points="125,140.5 147.5,169 170,193 192.5,211.4 215,224.5 237.5,232.4 260,235 282.5,232.4 305,224.5 327.5,211.4 350,193 372.5,169 395,140.5 417.5,107.9 440,67 453.5,42" fill="none" stroke="#2563eb" stroke-width="2.8"/>
  <!-- Line y = x + 2 (x from -1.6 to 2.4) -->
  <line x1="116" y1="218" x2="476" y2="50" stroke="#dc2626" stroke-width="2.6"/>
  <!-- Drop lines from intersections -->
  <line x1="170" y1="193" x2="170" y2="235" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="440" y1="67" x2="440" y2="235" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Intersection points -->
  <circle cx="170" cy="193" r="4.8" fill="#0f172a"/>
  <circle cx="440" cy="67" r="4.8" fill="#0f172a"/>
  <!-- Labels -->
  <text x="148" y="182" font-family="sans-serif" font-size="11.5" font-weight="bold" text-anchor="end" fill="#0f172a">(-1, 1)</text>
  <text x="452" y="64" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a">(2, 4)</text>
  <text x="170" y="252" font-family="sans-serif" font-size="11.5" text-anchor="middle" fill="#0f172a">x = -1</text>
  <text x="440" y="252" font-family="sans-serif" font-size="11.5" text-anchor="middle" fill="#0f172a">x = 2</text>
  <text x="330" y="96" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">y_upper = x + 2</text>
  <text x="422" y="176" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb">y_lower = x^2</text>
  <!-- Strip annotation box on right -->
  <rect x="520" y="102" width="178" height="90" rx="6" fill="#ffffff" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="609" y="122" font-family="sans-serif" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#a16207">Vertical Strip</text>
  <text x="609" y="141" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#334155">width = dx</text>
  <text x="609" y="158" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#334155">height = y_upper - y_lower</text>
  <text x="609" y="178" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">Area = 9/2 sq. units</text>
  <line x1="520" y1="148" x2="362" y2="148" stroke="#ca8a04" stroke-width="1.3" stroke-dasharray="3,3"/>
  <text x="360" y="281" font-family="sans-serif" font-size="11.5" text-anchor="middle" fill="#475569">Area = Integral from -1 to 2 of [(x + 2) - x^2] dx = 27/6 = 9/2</text>
</svg>

#### Formulas, Symbols & Conditions

* **Area under $y = f(x)$ between $x = a$ and $x = b$:** $A = \int_a^b |f(x)|\,dx$.
* **Area under $x = g(y)$ between $y = c$ and $y = d$:** $A = \int_c^d |g(y)|\,dy$.
* **Area between $y = f(x)$ and $y = g(x)$:** $A = \int_a^b |f(x) - g(x)|\,dx$.
* **Area of circle $x^2 + y^2 = r^2$:** $\pi r^2$ (semicircle $= \frac{\pi r^2}{2}$, quadrant $= \frac{\pi r^2}{4}$).
* **Area of ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$:** $\pi ab$.
* **Standard Parabola Area Shortcuts:**
  * Area bounded by $y^2 = 4ax$ and its latus rectum $x = a$: $\frac{8a^2}{3}$.
  * Area between $y^2 = 4ax$ and line $y = mx$: $\frac{8a^2}{3m^3}$ (for $m > 0$).
  * Area between $y^2 = 4ax$ and $x^2 = 4by$ ($a, b > 0$): $\frac{16ab}{3}$ (for $y^2 = 4ax$ and $x^2 = 4ay$: $\frac{16a^2}{3}$).
  * Area enclosed by quadratic $y = ax^2 + bx + c$ and line $y = mx + k$ meeting at $x = \alpha, \beta$ ($\alpha < \beta$):
    $$A = \frac{|a|(\beta - \alpha)^3}{6}$$
* **Area of diamond $|x - h| + |y - k| \le r$:** $2r^2$ (so area of annulus $r_1 \le |x-h| + |y-k| \le r_2$ is $2(r_2^2 - r_1^2)$).
* **Archimedes' Parabolic Segment Rule:** Area of a parabola segment cut off by a line parallel to the directrix is $\frac{2}{3} \times (\text{base}) \times (\text{height})$.

#### Common Mistakes & Traps

1. **Forgetting to split where a curve crosses the $x$-axis:** Integrating $\int_0^{2\pi} \sin x\,dx$ gives $0$, NOT the bounded area $4$!
2. **Missing the factor of $2$ or $4$ from symmetry:** When computing a full circle, ellipse, or symmetric parabola loop using first-quadrant integration, multiply by $2$ (one axis of symmetry) or $4$ (both axes).
3. **Subtracting in the wrong order:** Writing $\int (y_{\text{lower}} - y_{\text{upper}})\,dx$ yields a negative number — if your area comes out negative, check your sketch!
4. **Wrong variable in limits:** When using $dx$, limits must be **$x$-coordinates** of intersections; when using $dy$, limits must be **$y$-coordinates**.
5. **Confusing "smaller region" with "entire region":** Always read words like *"first quadrant"*, *"smaller part"*, *"positive $x$-axis"*, or *"above the line"* carefully.

#### AMUEEE Speed Shortcuts

* **Quadratic–line $\frac{|a|(\beta - \alpha)^3}{6}$ formula:** Saves 60–90 seconds on almost every parabola–line area question! Works for $x = ay^2 + by + c$ vs $x = my + k$ too: $A = \frac{|a|(y_2 - y_1)^3}{6}$.
* **Two parabolas $y = a_1 x^2 + \dots$ and $y = a_2 x^2 + \dots$:** Just replace $|a|$ with $|a_1 - a_2|$: $A = \frac{|a_1 - a_2|(\beta - \alpha)^3}{6}$!
* **Circle sector shortcut:** For a circle $x^2 + y^2 = R^2$ cut by a radial line $y = (\tan\theta)x$ through the origin, use the sector area formula $\frac{1}{2}R^2\theta$ directly instead of integrating $\sqrt{R^2 - x^2}$!
* **One arch of $y = a\sin(bx)$ or $y = a\cos(bx)$:** Area of one arch is always $\frac{2|a|}{|b|}$ (so one arch of $\sin x$ has area $2$).
* **Area enclosed by $|x| + |y| = c$:** Instant area $= 2c^2$.

### Solved Examples

#### Example 1 (Basic)
Find the area bounded by the line $y = 2x + 1$, the $x$-axis, and the vertical lines $x = 1$ and $x = 3$.

**Solution:**
1. On $[1, 3]$, $y = 2x + 1 > 0$, so the region lies strictly above the $x$-axis.
2. Integrate with respect to $x$:
   $$A = \int_1^3 (2x + 1)\,dx = \left[x^2 + x\right]_1^3 = (9 + 3) - (1 + 1) = 12 - 2 = 10$$
   *(Geometric check: trapezium of parallel sides $3, 7$ and width $2$ has area $\frac{1}{2}(3 + 7)(2) = 10$.)*

**Answer:** $10$ sq. units.

#### Example 2 (Elementary)
Find the total area enclosed by the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$ using integration.

**Solution:**
1. The ellipse is symmetric about both axes with $a = 4, b = 3$, so total area $= 4 \times (\text{first-quadrant area})$.
2. In the first quadrant, $y = \frac{3}{4}\sqrt{16 - x^2}$ for $0 \le x \le 4$:
   $$A = 4\int_0^4 \frac{3}{4}\sqrt{4^2 - x^2}\,dx = 3\left[\frac{x}{2}\sqrt{16 - x^2} + \frac{16}{2}\sin^{-1}\!\left(\frac{x}{4}\right)\right]_0^4$$
3. Evaluate limits:
   $$A = 3\left[\left(0 + 8\cdot\frac{\pi}{2}\right) - 0\right] = 3(4\pi) = 12\pi$$

**Answer:** $12\pi$ sq. units.

#### Example 3 (Moderate)
Find the area of the region bounded by the parabola $y^2 = 4x$ and its latus rectum $x = 1$.

**Solution:**
1. The parabola $y^2 = 4x$ opens rightward with vertex $(0, 0)$ and is symmetric about the $x$-axis.
2. Double the first-quadrant area ($y = 2\sqrt{x}$, $0 \le x \le 1$):
   $$A = 2\int_0^1 2\sqrt{x}\,dx = 4\left[\frac{x^{3/2}}{3/2}\right]_0^1 = \frac{8}{3}(1 - 0) = \frac{8}{3}$$

**Answer:** $\frac{8}{3}$ sq. units.

#### Example 4 (Hard)
Find the area of the region bounded by the parabola $y = x^2$ and the line $y = x + 2$.

**Solution:**
1. Find intersections: $x^2 = x + 2 \implies x^2 - x - 2 = 0 \implies (x - 2)(x + 1) = 0 \implies x = -1, 2$. Points are $(-1, 1)$ and $(2, 4)$.
2. On $[-1, 2]$, test $x = 0$: line gives $y = 2$, parabola gives $y = 0$, so $y_{\text{upper}} = x + 2$ and $y_{\text{lower}} = x^2$.
3. Integrate:
   $$A = \int_{-1}^{2} (x + 2 - x^2)\,dx = \left[\frac{x^2}{2} + 2x - \frac{x^3}{3}\right]_{-1}^{2} = \left(2 + 4 - \frac{8}{3}\right) - \left(\frac{1}{2} - 2 + \frac{1}{3}\right) = \frac{10}{3} + \frac{7}{6} = \frac{27}{6} = \frac{9}{2}$$

**Answer:** $\frac{9}{2}$ sq. units.

#### Example 5 (AMUEEE Entrance Level)
Find the area of the region lying inside both the circle $x^2 + y^2 = 16$ and the parabola $y^2 = 6x$.

**Solution:**
1. Find intersections: substitute $y^2 = 6x$ into $x^2 + y^2 = 16$:
   $$x^2 + 6x - 16 = 0 \implies (x + 8)(x - 2) = 0 \implies x = 2 \quad (\text{since } x = y^2/6 \ge 0)$$
   Thus the curves meet at $(2, \pm 2\sqrt{3})$.
2. By symmetry about the $x$-axis, double the upper-half area. The upper boundary switches from parabola ($0 \le x \le 2$) to circle ($2 \le x \le 4$):
   $$A = 2\left[\int_0^2 \sqrt{6x}\,dx + \int_2^4 \sqrt{16 - x^2}\,dx\right]$$
3. Compute the first part:
   $$2\sqrt{6}\left[\frac{2}{3}x^{3/2}\right]_0^2 = \frac{4\sqrt{6}}{3}(2\sqrt{2}) = \frac{16\sqrt{3}}{3}$$
4. Compute the second part using Form 8:
   $$2\left[\frac{x}{2}\sqrt{16 - x^2} + 8\sin^{-1}\!\left(\frac{x}{4}\right)\right]_2^4 = 2\left[8\cdot\frac{\pi}{2} - \left(2\sqrt{3} + 8\cdot\frac{\pi}{6}\right)\right] = \frac{16\pi}{3} - 4\sqrt{3}$$
5. Add both pieces:
   $$A = \frac{16\pi}{3} + \frac{16\sqrt{3}}{3} - \frac{12\sqrt{3}}{3} = \frac{4}{3}(4\pi + \sqrt{3})$$

**Answer:** $\frac{4}{3}(4\pi + \sqrt{3})$ sq. units.

### "Try These" — Practice Questions (Topic 8.4)

1. **[AMUEEE 2016]** The area bounded by the circle $x^2 + y^2 = 4$ and the line $x = y\sqrt{3}$ in the first quadrant (in sq units) is
a) $\pi$
b) $\frac{\pi}{2}$
c) $\frac{\pi}{3}$
d) None of these

2. **[AMUEEE 2017]** The area bounded by the curve $y = 2x - x^2$ and the straight line $y = -x$ is given by
a) $\frac{9}{2}$
b) $\frac{43}{6}$
c) $\frac{35}{6}$
d) $\frac{23}{5}$

3. **[AMUEEE 2021]** The area bounded by $5x^2 \le y \le 2x^2 + 9$ is
a) $6\sqrt{3}$
b) $4\sqrt{3}$
c) $12\sqrt{3}$
d) $16\sqrt{3}$

4. **[AMUEEE 2025]** The area of the region enclosed by the curves $y = x$, $x = e$, $y = \frac{1}{x}$ and the positive $x$-axis is :
a) $\frac{1}{2}$ sq. units
b) $1$ sq. unit
c) $\frac{3}{2}$ sq. units
d) $\frac{5}{2}$ sq. units

5. **[AMUEEE 2026]** The area of the segment cut off from the parabola $y^2 = 2x$ by the straight line $y = 4x - 1$, is :
a) $\frac{7}{32}$
b) $\frac{9}{32}$
c) $\frac{11}{32}$
d) $\frac{13}{32}$

6. **[Practice Question]** The total area bounded by the curve $y = \sin x$ and the $x$-axis between $x = 0$ and $x = 2\pi$ (in sq. units) is
a) $0$
b) $2$
c) $4$
d) $2\pi$

7. **[Practice Question]** The area enclosed by the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ (in sq. units) is
a) $9\pi$
b) $20\pi$
c) $25\pi$
d) $40\pi$

8. **[Practice Question]** The area bounded between the two parabolas $y^2 = 4ax$ and $x^2 = 4ay$ ($a > 0$) is
a) $\frac{8a^2}{3}$
b) $\frac{16a^2}{3}$
c) $\frac{32a^2}{3}$
d) $4a^2$

9. **[Practice Question]** The area bounded by $y = |x - 2|$, the $x$-axis, and the lines $x = 0$ and $x = 4$ (in sq. units) is
a) $2$
b) $4$
c) $6$
d) $8$

10. **[Practice Question]** The area bounded by the curve $y^2 = 9x$, $x = 2$, $x = 4$, and the $x$-axis in the first quadrant is
a) $16 - 4\sqrt{2}$
b) $16 + 4\sqrt{2}$
c) $8 - 2\sqrt{2}$
d) $12 - 4\sqrt{2}$

11. **[Practice Question]** The area enclosed by the curve $|x| + |y| = 3$ (in sq. units) is
a) $9$
b) $12$
c) $18$
d) $36$

12. **[Practice Question]** The total area bounded by $y = x^3$, the $x$-axis, and the ordinates $x = -2$ and $x = 1$ (in sq. units) is
a) $\frac{15}{4}$
b) $\frac{17}{4}$
c) $\frac{13}{4}$
d) $4$

13. **[Practice Question]** The area of the smaller region bounded by the circle $x^2 + y^2 = a^2$ and the line $x = \frac{a}{\sqrt{2}}$ is
a) $\frac{a^2}{4}(\pi - 2)$
b) $\frac{a^2}{2}(\pi - 2)$
c) $\frac{a^2}{4}(\pi + 2)$
d) $\frac{a^2}{2}(\pi - 1)$

14. **[Practice Question]** The area bounded by the parabola $y = 4 - x^2$ and the $x$-axis (in sq. units) is
a) $\frac{16}{3}$
b) $\frac{32}{3}$
c) $8$
d) $\frac{64}{3}$

15. **[Practice Question]** The area bounded by the curve $y = \cos x$ and the $x$-axis from $x = 0$ to $x = \pi$ (in sq. units) is
a) $0$
b) $1$
c) $2$
d) $\pi$

#### Answer Key (Topic 8.4)
1. c
2. a
3. c
4. c
5. b
6. c
7. b
8. b
9. b
10. a
11. c
12. b
13. a
14. b
15. c

#### Step-by-Step Solutions (Topic 8.4)
1. **c:** Circle has radius $r = 2$ and the line $y = \frac{x}{\sqrt{3}}$ makes angle $\theta = \frac{\pi}{6}$ with the positive $x$-axis. Sector area in the first quadrant $= \frac{1}{2}r^2\theta = \frac{1}{2}(4)\left(\frac{\pi}{6}\right) = \frac{\pi}{3}$.
2. **a:** Intersections: $2x - x^2 = -x \implies x^2 - 3x = 0 \implies x = 0, 3$. Area $= \int_0^3 (2x - x^2 - (-x))\,dx = \int_0^3 (3x - x^2)\,dx = \left[\frac{3x^2}{2} - \frac{x^3}{3}\right]_0^3 = \frac{27}{2} - 9 = \frac{9}{2}$.
3. **c:** Intersections: $5x^2 = 2x^2 + 9 \implies x^2 = 3 \implies x = \pm\sqrt{3}$. Area $= \int_{-\sqrt{3}}^{\sqrt{3}}(9 - 3x^2)\,dx = 2\left[9x - x^3\right]_0^{\sqrt{3}} = 2(9\sqrt{3} - 3\sqrt{3}) = 12\sqrt{3}$.
4. **c:** In the first quadrant, $y = x$ and $y = \frac{1}{x}$ meet at $(1, 1)$. Area $= \int_0^1 x\,dx + \int_1^e \frac{1}{x}\,dx = \frac{1}{2} + (\ln e - \ln 1) = \frac{1}{2} + 1 = \frac{3}{2}$ sq. units.
5. **b:** Use horizontal strips ($dy$): substitute $x = \frac{y + 1}{4}$ into $y^2 = 2x \implies 2y^2 - y - 1 = 0 \implies (2y + 1)(y - 1) = 0$, so $y = -\frac{1}{2}, 1$. Area $= \int_{-1/2}^{1}\left(\frac{y + 1}{4} - \frac{y^2}{2}\right)dy = \frac{1}{2}\cdot\frac{(1 - (-1/2))^3}{6} = \frac{1}{12}\cdot\frac{27}{8} = \frac{9}{32}$.
6. **c:** Split at $x = \pi$ where $\sin x$ changes sign: $\int_0^\pi \sin x\,dx + \int_\pi^{2\pi}(-\sin x)\,dx = 2 + 2 = 4$ sq. units.
7. **b:** Here $a = 5$ and $b = 4$, so area of ellipse $= \pi ab = 20\pi$ sq. units.
8. **b:** Intersections: $(x^2/4a)^2 = 4ax \implies x^4 = 64a^3 x \implies x = 0, 4a$. Area $= \int_0^{4a}\left(2\sqrt{ax} - \frac{x^2}{4a}\right)dx = \frac{4\sqrt{a}}{3}(8a^{3/2}) - \frac{64a^3}{12a} = \frac{32a^2}{3} - \frac{16a^2}{3} = \frac{16a^2}{3}$.
9. **b:** Split at $x = 2$: $\int_0^2 (2 - x)\,dx + \int_2^4 (x - 2)\,dx = 2 + 2 = 4$ sq. units.
10. **a:** In the first quadrant, $y = 3\sqrt{x}$. Area $= \int_2^4 3x^{1/2}\,dx = 3\cdot\frac{2}{3}\left[x^{3/2}\right]_2^4 = 2(8 - 2\sqrt{2}) = 16 - 4\sqrt{2}$.
11. **c:** $|x| + |y| = 3$ is a square (diamond) with vertices $(\pm 3, 0)$ and $(0, \pm 3)$ and both diagonals equal to $6$. Area $= \frac{1}{2}\times 6 \times 6 = 18$ sq. units.
12. **b:** Split at $x = 0$: $\int_{-2}^0 (-x^3)\,dx + \int_0^1 x^3\,dx = \left[-\frac{x^4}{4}\right]_{-2}^0 + \left[\frac{x^4}{4}\right]_0^1 = 4 + \frac{1}{4} = \frac{17}{4}$ sq. units.
13. **a:** The chord $x = \frac{a}{\sqrt{2}}$ subtends central angle $2\cos^{-1}\!\left(\frac{1}{\sqrt{2}}\right) = \frac{\pi}{2}$. Smaller circular segment area $= \text{sector} - \text{triangle} = \frac{1}{2}a^2\left(\frac{\pi}{2}\right) - \frac{1}{2}a^2\sin\frac{\pi}{2} = \frac{a^2}{4}(\pi - 2)$.
14. **b:** Meets $x$-axis at $x = \pm 2$. Area $= \int_{-2}^2 (4 - x^2)\,dx = 2\left[4x - \frac{x^3}{3}\right]_0^2 = 2\left(8 - \frac{8}{3}\right) = \frac{32}{3}$ sq. units.
15. **c:** Split at $x = \frac{\pi}{2}$: $\int_0^{\pi/2}\cos x\,dx + \int_{\pi/2}^{\pi}(-\cos x)\,dx = 1 + 1 = 2$ sq. units.

---
## Topic 8.5: Differential Equations

### Full Detailed Explanation

#### Everyday Intuition

Most equations in algebra ask you to find an unknown **number** (like $2x + 3 = 7 \implies x = 2$). A **differential equation** asks you to find an unknown **function** $y(x)$ given a rule about its rate of change — for instance, *"a cup of hot tea cools at a rate proportional to how much hotter it is than the room"* ($\frac{dT}{dt} = -k(T - T_0)$). Think of a **slope field**: at every point $(x, y)$ in the plane, the differential equation tells you a tiny line-segment slope $\frac{dy}{dx}$. Solving the differential equation means threading smooth curves that hug those tiny arrows everywhere! Leaving the arbitrary constant $C$ free gives the entire family of parallel-shifted curves (**general solution**); pinning one curve down through an initial point $(x_0, y_0)$ gives a single **particular solution**.

#### Step-by-Step Concept Mechanism

1. **Order and Degree:**
   * **Order:** The order of the **highest-order derivative** present in the differential equation (always a positive integer for a DE containing derivatives).
   * **Degree:** The highest power (positive integer exponent) of the **highest-order derivative**, *after* the differential equation has been cleared of radicals and fractions in its derivatives **and** expressed as a polynomial in $y', y'', y''', \dots$.
   * If any derivative appears inside $\sin(y')$, $e^{y'}$, $\log(y')$, etc., the equation is NOT a polynomial in derivatives, so its **degree is NOT defined** (even though its order IS defined!).

2. **General & Particular Solutions:**
   * A **general solution** of an $n$-th order differential equation contains exactly **$n$ essential independent arbitrary constants**.
   * A **particular solution** assigns specific numerical values to those constants using given initial/boundary conditions (so it contains **$0$ arbitrary constants**).

3. **Formation of Differential Equations:**
   * Count the number $n$ of **essential independent arbitrary constants** (watch for disguises like $y = a e^{x + b} = (ae^b)e^x = A e^x$, which actually has only **$1$** essential constant, not $2$!).
   * Differentiate the family equation **$n$ times** with respect to $x$.
   * Eliminate all $n$ constants algebraically between the original equation and its $n$ derivatives. The resulting equation always has order $n$.

4. **Method 1 — Variable Separable:**
   * If the DE can be rearranged as $g(y)\,dy = f(x)\,dx$, integrate both sides directly:
     $$\int g(y)\,dy = \int f(x)\,dx + C$$
   * **Exact differential recognition** saves time: $x\,dy + y\,dx = d(xy)$, $\frac{x\,dy - y\,dx}{x^2} = d\!\left(\frac{y}{x}\right)$, $\frac{x\,dy - y\,dx}{x^2 + y^2} = d\!\left(\tan^{-1}\frac{y}{x}\right)$, $x\,dx + y\,dy = \frac{1}{2}d(x^2 + y^2)$.

5. **Method 2 — Homogeneous 1st-Order, 1st-Degree DE:**
   * Form: $\frac{dy}{dx} = F\!\left(\frac{y}{x}\right)$ (every term in numerator and denominator has the same total degree in $x$ and $y$, i.e. $f(\lambda x, \lambda y) = \lambda^0 f(x, y)$).
   * **Standard substitution:** Put $y = vx \implies \frac{dy}{dx} = v + x\frac{dv}{dx}$. The equation immediately becomes variable separable in $v$ and $x$:
     $$\frac{dv}{F(v) - v} = \frac{dx}{x}$$
   * Integrate both sides and replace $v = \frac{y}{x}$ at the end. (If written as $\frac{dx}{dy} = G\!\left(\frac{x}{y}\right)$, put $x = vy$.)

6. **Method 3 — Linear 1st-Order DE:**
   * **Standard form I:** $\frac{dy}{dx} + P(x)\,y = Q(x)$ (make sure coefficient of $\frac{dy}{dx}$ is strictly **$1$**!).
     * **Integrating Factor:** $\text{IF} = e^{\int P(x)\,dx}$
     * **General Solution:** $y \cdot (\text{IF}) = \int Q(x) \cdot (\text{IF})\,dx + C$
   * **Standard form II** (when non-linear in $y$ but linear in $x$!): $\frac{dx}{dy} + P(y)\,x = Q(y)$
     * **Integrating Factor:** $\text{IF} = e^{\int P(y)\,dy}$
     * **General Solution:** $x \cdot (\text{IF}) = \int Q(y) \cdot (\text{IF})\,dy + C$

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:14px auto;" viewBox="0 0 720 285" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u08t5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="720" height="285" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="360" y="25" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">Slope Field &amp; Integral Curve Family for dy/dx = x</text>
  <!-- Axes: origin at (290, 175), x scale: 1 unit = 75px, y scale: 1 unit = 45px -->
  <line x1="75" y1="175" x2="505" y2="175" stroke="#334155" stroke-width="1.5" marker-end="url(#u08t5-arr)"/>
  <line x1="290" y1="255" x2="290" y2="42" stroke="#334155" stroke-width="1.5" marker-end="url(#u08t5-arr)"/>
  <text x="513" y="179" font-family="sans-serif" font-size="12" fill="#334155">x</text>
  <text x="278" y="45" font-family="sans-serif" font-size="12" fill="#334155">y</text>
  <!-- Slope field ticks for dy/dx = x (note screen y inverted: dy_px/dx_px = -x * 45/75 = -0.6*x) -->
  <!-- x = -2 (140): slope = +1.2 in screen => dx=10, dy=+12 -->
  <g stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round">
    <line x1="132" y1="76" x2="148" y2="94"/><line x1="132" y1="121" x2="148" y2="139"/><line x1="132" y1="166" x2="148" y2="184"/><line x1="132" y1="211" x2="148" y2="229"/>
    <!-- x = -1 (215): screen dy/dx = +0.6 => dx=9, dy=+5.4 -->
    <line x1="206" y1="80" x2="224" y2="90"/><line x1="206" y1="125" x2="224" y2="135"/><line x1="206" y1="170" x2="224" y2="180"/><line x1="206" y1="215" x2="224" y2="225"/>
    <!-- x = 0 (290): slope = 0 -->
    <line x1="280" y1="85" x2="300" y2="85"/><line x1="280" y1="130" x2="300" y2="130"/><line x1="280" y1="175" x2="300" y2="175"/><line x1="280" y1="220" x2="300" y2="220"/>
    <!-- x = 1 (365): screen dy/dx = -0.6 => dx=9, dy=-5.4 -->
    <line x1="356" y1="90" x2="374" y2="80"/><line x1="356" y1="135" x2="374" y2="125"/><line x1="356" y1="180" x2="374" y2="170"/><line x1="356" y1="225" x2="374" y2="215"/>
    <!-- x = 2 (440): screen dy/dx = -1.2 => dx=8, dy=-9.6 -->
    <line x1="432" y1="94" x2="448" y2="76"/><line x1="432" y1="139" x2="448" y2="121"/><line x1="432" y1="184" x2="448" y2="166"/><line x1="432" y1="229" x2="448" y2="211"/>
  </g>
  <!-- Parabola y = x^2/2 - 1 (C = -1): x=-2 -> y=1 (130), x=-1 -> -0.5 (197.5), x=0 -> -1 (220), x=1 -> -0.5, x=2 -> 1 (130) -->
  <polyline points="140,130 177.5,169.4 215,197.5 252.5,214.4 290,220 327.5,214.4 365,197.5 402.5,169.4 440,130" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Parabola y = x^2/2 (C = 0): x=-2 -> y=2 (85), x=0 -> 0 (175), x=2 -> 2 (85) -->
  <polyline points="140,85 177.5,124.4 215,152.5 252.5,169.4 290,175 327.5,169.4 365,152.5 402.5,124.4 440,85" fill="none" stroke="#2563eb" stroke-width="2.3"/>
  <!-- Particular solution y = x^2/2 + 1 (C = +1): x=-1.8 -> y=2.62 (57.1), x=-1 -> 1.5 (107.5), x=0 -> 1 (130), x=1 -> 1.5, x=1.8 -> 2.62 -->
  <polyline points="155,57.1 177.5,79.4 215,107.5 252.5,124.4 290,130 327.5,124.4 365,107.5 402.5,79.4 425,57.1" fill="none" stroke="#dc2626" stroke-width="3"/>
  <!-- Initial condition point (0, 1) -->
  <circle cx="290" cy="130" r="5" fill="#dc2626"/>
  <text x="299" y="124" font-family="sans-serif" font-size="11" font-weight="bold" fill="#dc2626">(0, 1)</text>
  <!-- Legend card on right -->
  <rect x="528" y="68" width="174" height="145" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="615" y="90" font-family="sans-serif" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0f172a">General: y = x^2/2 + C</text>
  <line x1="542" y1="112" x2="572" y2="112" stroke="#dc2626" stroke-width="3"/>
  <text x="580" y="116" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">C = 1 (Particular)</text>
  <line x1="542" y1="138" x2="572" y2="138" stroke="#2563eb" stroke-width="2.3"/>
  <text x="580" y="142" font-family="sans-serif" font-size="10.5" fill="#2563eb">C = 0</text>
  <line x1="542" y1="164" x2="572" y2="164" stroke="#64748b" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="580" y="168" font-family="sans-serif" font-size="10.5" fill="#475569">C = -1</text>
  <line x1="545" y1="190" x2="569" y2="190" stroke="#94a3b8" stroke-width="2"/>
  <text x="580" y="194" font-family="sans-serif" font-size="10.5" fill="#475569">Slope tick (m = x)</text>
  <text x="360" y="272" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#475569">Changing C shifts the solution vertically; fixing (0, 1) picks one unique curve</text>
</svg>

#### Formulas, Symbols & Conditions

* **Linear 1st-Order DE (in $y$):** $\frac{dy}{dx} + P(x)y = Q(x)$
  * $\text{IF} = e^{\int P(x)\,dx}$
  * Solution: $y\cdot(\text{IF}) = \int Q(x)\cdot(\text{IF})\,dx + C$
* **Linear 1st-Order DE (in $x$):** $\frac{dx}{dy} + P(y)x = Q(y)$
  * $\text{IF} = e^{\int P(y)\,dy}$
  * Solution: $x\cdot(\text{IF}) = \int Q(y)\cdot(\text{IF})\,dy + C$
* **Common Integrating Factor Simplifications:**
  * $e^{\int \frac{k}{x}\,dx} = x^k$ (for $x > 0$); $\quad e^{-\int \frac{dx}{x}} = \frac{1}{x}$
  * $e^{\int \tan x\,dx} = \sec x$; $\quad e^{\int \cot x\,dx} = \sin x$
  * $e^{\int \frac{dx}{x\ln x}} = \ln x$; $\quad e^{\int \frac{dx}{1 + x^2}} = e^{\tan^{-1} x}$
* **Homogeneous Substitution:** $y = vx \implies \frac{dy}{dx} = v + x\frac{dv}{dx}$.
* **Standard Geometric Family Orders:**
  * Lines through origin ($y = mx$): order $1$.
  * All circles of fixed radius $r$: $(x - h)^2 + (y - k)^2 = r^2$ $\implies$ order $2$, DE is $[1 + (y')^2]^3 = r^2 (y'')^2$.
  * All circles (any center, any radius): order $3$.
  * Parabolas with axis parallel to $x$-axis ($x = ay^2 + by + c$): order $3$.
  * Ellipses centered at origin with axes along coordinate axes ($\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$): order $2$.

#### Common Mistakes & Traps

1. **Finding degree before clearing fractional powers:** In $P = \frac{(1 + (y')^2)^{3/2}}{y''}$, the degree is **$2$** (after squaring to clear the $3/2$ power), NOT $1$ and NOT $3$!
2. **Assigning a degree to non-polynomial DEs:** In $y'' + \sin(y') = 0$ or $y' + e^{y''} = x$, degree is **not defined**!
3. **Forgetting to divide by the leading coefficient in linear DEs:** In $x\frac{dy}{dx} + 2y = x^2$, $P(x)$ is $\frac{2}{x}$, NOT $2$! Always isolate $\frac{dy}{dx}$ first.
4. **Adding an extra constant inside $\text{IF}$:** You only need ONE integrating factor, so omit $+C$ inside $e^{\int P\,dx}$, and put $+C$ at the end when integrating $Q \cdot \text{IF}$.
5. **Double-counting combined constants:** $y = c_1 e^{x + c_2}$ collapses to $y = C e^x$ ($1$ constant, order $1$, NOT order $2$).

#### AMUEEE Speed Shortcuts

* **Verify a candidate solution by plugging in!** In formation/solution MCQs, differentiate the given curve (or substitute $x = 1, y = 1$) to eliminate 3 options in seconds.
* **Recognize $\frac{dx}{dy} + P(y)x = Q(y)$ immediately:** Whenever $x$ appears **only linearly** (to power $1$) while $y$ sits inside messy functions like $e^{\tan^{-1} y}$, $\sin^{-1} y$, or $y\ln y$, flip the derivative to $\frac{dx}{dy}$!
* **Exact derivative check for linear DEs:** Always confirm $\frac{d}{dx}[y\cdot\text{IF}] = \text{IF}\cdot y' + (\text{IF})'y$ reproduces the LHS before integrating the RHS.
* **Exponential–trig DE shortcut:** $y = A\cos(\omega x) + B\sin(\omega x) \iff y'' + \omega^2 y = 0$; Cauchy–Euler form $y = A\cos(\ln x) + B\sin(\ln x) \iff x^2 y'' + xy' + y = 0$.

### Solved Examples

#### Example 1 (Basic)
Determine the order and degree (if defined) of the differential equation $\left(\frac{d^2y}{dx^2}\right)^2 + \cos\!\left(\frac{dy}{dx}\right) = 0$.

**Solution:**
1. The highest-order derivative present is $\frac{d^2y}{dx^2}$, so **order $= 2$**.
2. Because $\frac{dy}{dx}$ appears inside the cosine function $\cos\!\left(\frac{dy}{dx}\right)$, the equation cannot be written as a polynomial in its derivatives. Therefore, the **degree is not defined**.

**Answer:** Order $= 2$; Degree $=$ not defined.

#### Example 2 (Elementary)
Form the differential equation representing the family of all circles touching the $y$-axis at the origin.

**Solution:**
1. Any circle touching the $y$-axis at $(0, 0)$ has center $(a, 0)$ and radius $|a|$, giving:
   $$(x - a)^2 + y^2 = a^2 \implies x^2 + y^2 = 2ax$$
   There is $1$ arbitrary constant ($a$), so differentiate once with respect to $x$:
   $$2x + 2y\frac{dy}{dx} = 2a \implies a = x + y\frac{dy}{dx}$$
2. Eliminate $a$ by substituting into $x^2 + y^2 = 2ax$:
   $$x^2 + y^2 = 2x\left(x + y\frac{dy}{dx}\right) \implies 2xy\frac{dy}{dx} + x^2 - y^2 = 0$$

**Answer:** $2xy\frac{dy}{dx} + x^2 - y^2 = 0$.

#### Example 3 (Moderate)
Find the particular solution of $\frac{dy}{dx} = (1 + x^2)(1 + y^2)$ given that $y(0) = 0$.

**Solution:**
1. Separate variables:
   $$\frac{dy}{1 + y^2} = (1 + x^2)\,dx$$
2. Integrate both sides:
   $$\tan^{-1} y = x + \frac{x^3}{3} + C$$
3. Apply $x = 0, y = 0$: $\tan^{-1}(0) = 0 + 0 + C \implies C = 0$.
4. Solve for $y$: $y = \tan\!\left(x + \frac{x^3}{3}\right)$.

**Answer:** $y = \tan\!\left(x + \frac{x^3}{3}\right)$.

#### Example 4 (Hard)
Solve the homogeneous differential equation $(x^2 - y^2)\,dx + 2xy\,dy = 0$.

**Solution:**
1. Rewrite in derivative form: $\frac{dy}{dx} = \frac{y^2 - x^2}{2xy}$ (homogeneous of degree $0$).
2. Substitute $y = vx \implies \frac{dy}{dx} = v + x\frac{dv}{dx}$:
   $$v + x\frac{dv}{dx} = \frac{v^2 - 1}{2v} \implies x\frac{dv}{dx} = \frac{v^2 - 1 - 2v^2}{2v} = -\frac{v^2 + 1}{2v}$$
3. Separate variables and integrate:
   $$\int \frac{2v}{v^2 + 1}\,dv = -\int \frac{dx}{x} \implies \ln(v^2 + 1) = -\ln|x| + \ln C_1$$
   $$(v^2 + 1)|x| = C_1$$
4. Substitute $v = \frac{y}{x}$ (absorbing sign into constant $C$):
   $$\left(\frac{y^2}{x^2} + 1\right)x = C \implies x^2 + y^2 = Cx$$

**Answer:** $x^2 + y^2 = Cx$.

#### Example 5 (AMUEEE Entrance Level)
Find the particular solution of $\frac{dy}{dx} + y\cot x = 4x\operatorname{cosec} x$ ($x \neq 0$), given that $y\!\left(\frac{\pi}{2}\right) = 0$.

**Solution:**
1. This is linear in $y$ with $P(x) = \cot x$ and $Q(x) = 4x\operatorname{cosec} x$.
2. Integrating factor (on $(0, \pi)$ where $\sin x > 0$):
   $$\text{IF} = e^{\int \cot x\,dx} = e^{\ln(\sin x)} = \sin x$$
3. Multiply through and integrate:
   $$y\sin x = \int 4x\operatorname{cosec} x \cdot \sin x\,dx = \int 4x\,dx = 2x^2 + C$$
4. Apply the initial condition $x = \frac{\pi}{2}, y = 0$:
   $$0 = 2\left(\frac{\pi^2}{4}\right) + C \implies C = -\frac{\pi^2}{2}$$
5. Therefore $y\sin x = 2x^2 - \frac{\pi^2}{2}$.

**Answer:** $y\sin x = 2x^2 - \frac{\pi^2}{2}$.

### "Try These" — Practice Questions (Topic 8.5)

1. **[AMUEEE 2017]** The integrating factor of the D.E. $(x\log x)\frac{dy}{dx} + y = 2\log x$ is
a) $\log(\log x)$
b) $e^x$
c) $\log x$
d) $x$

2. **[AMUEEE 2018]** The solution of the differential equation $\frac{dy}{dx} = \frac{2xy - y^2}{2xy - x^2}$, is
a) $xy(x + y) = C$
b) $xy(x - y) = C$
c) $x^2 y(x - y) = C$
d) $x^3 y(x - y) = C$

3. **[AMUEEE 2020]** The order and degree of the differential equation $P = \frac{\left(1 + \left(\frac{dy}{dx}\right)^2\right)^{3/2}}{\frac{d^2 y}{dx^2}}$ are respectively
a) $2, 2$
b) $2, 3$
c) $2, 1$
d) None of these

4. **[AMUEEE 2021 / 2025]** The solution of the differential equation $(1 + y^2) + \left(x - e^{\tan^{-1} y}\right)\frac{dy}{dx} = 0$, is
a) $(x - 2) = ke^{-\tan^{-1} y}$
b) $2xe^{\tan^{-1} y} = e^{2\tan^{-1} y} + k$
c) $xe^{\tan^{-1} y} = \tan^{-1} y + k$
d) $xe^{2\tan^{-1} y} = e^{\tan^{-1} y} + k$

5. **[AMUEEE 2024]** The general solution of the differential equation $\log\left(\frac{dy}{dx}\right) = ax + by$, is ($C$ being an arbitrary constant) :
a) $-\frac{1}{b}e^{by} = \frac{1}{a}e^{ax} + C$
b) $-\frac{1}{b}e^{by} = \frac{1}{a}e^{-ax} + C$
c) $-\frac{1}{b}e^{-by} = -\frac{1}{a}e^{-ax} + C$
d) $-\frac{1}{b}e^{-by} = \frac{1}{a}e^{ax} + C$

6. **[Practice Question]** The order and degree of the differential equation $\left(\frac{d^3y}{dx^3}\right)^2 + x^2\left(\frac{dy}{dx}\right)^5 = e^x$ are respectively
a) $3, 5$
b) $3, 2$
c) $2, 3$
d) $5, 3$

7. **[Practice Question]** The number of arbitrary constants in the general solution and in a particular solution of a differential equation of fourth order are respectively
a) $4$ and $4$
b) $4$ and $1$
c) $4$ and $0$
d) $0$ and $4$

8. **[Practice Question]** The differential equation representing the family of curves $y = a e^{2x} + b e^{-2x}$, where $a$ and $b$ are arbitrary constants, is
a) $\frac{d^2y}{dx^2} + 4y = 0$
b) $\frac{d^2y}{dx^2} - 4y = 0$
c) $\frac{d^2y}{dx^2} - 2y = 0$
d) $\frac{dy}{dx} - 2y = 0$

9. **[Practice Question]** The order of the differential equation of all ellipses centered at the origin with their axes along the coordinate axes is
a) $1$
b) $2$
c) $3$
d) $4$

10. **[Practice Question]** The general solution of $\frac{dy}{dx} = \sqrt{4 - y^2}$ ($-2 < y < 2$) is
a) $y = 2\sin(x + C)$
b) $y = 2\cos(x + C)$
c) $y = 4\sin(x + C)$
d) $y = \sin(2x + C)$

11. **[Practice Question]** The general solution of the differential equation $y\log y\,dx - x\,dy = 0$ is
a) $y = e^{Cx}$
b) $y = C e^x$
c) $x = e^{Cy}$
d) $xy = C$

12. **[Practice Question]** The integrating factor of $\frac{dy}{dx} + y\sec x = \tan x$ is
a) $\sec x$
b) $\sec x \tan x$
c) $\sec x + \tan x$
d) $\ln|\sec x + \tan x|$

13. **[Practice Question]** The particular solution of $\frac{dy}{dx} + 2y\tan x = \sin x$, given $y\!\left(\frac{\pi}{3}\right) = 0$, is
a) $y = \cos x - 2\cos^2 x$
b) $y = 2\cos^2 x - \cos x$
c) $y = \cos x + 2\cos^2 x$
d) $y = \sec x - 2\cos x$

14. **[Practice Question]** The general solution of the homogeneous differential equation $x\frac{dy}{dx} = y + x\tan\!\left(\frac{y}{x}\right)$ is
a) $\cos\!\left(\frac{y}{x}\right) = Cx$
b) $\sin\!\left(\frac{y}{x}\right) = Cx$
c) $\tan\!\left(\frac{y}{x}\right) = Cx$
d) $\sin\!\left(\frac{y}{x}\right) = \frac{C}{x}$

15. **[Practice Question]** The general solution of $(1 + x^2)\frac{dy}{dx} + 2xy = \frac{1}{1 + x^2}$ is
a) $y(1 + x^2) = \tan^{-1} x + C$
b) $y(1 + x^2) = \ln(1 + x^2) + C$
c) $y = (1 + x^2)\tan^{-1} x + C$
d) $y\sqrt{1 + x^2} = \tan^{-1} x + C$

#### Answer Key (Topic 8.5)
1. c
2. b
3. a
4. b
5. d
6. b
7. c
8. b
9. b
10. a
11. a
12. c
13. a
14. b
15. a

#### Step-by-Step Solutions (Topic 8.5)
1. **c:** Divide by $x\log x$: $\frac{dy}{dx} + \frac{1}{x\log x}y = \frac{2}{x}$. Thus $\text{IF} = e^{\int \frac{dx}{x\log x}} = e^{\log(\log x)} = \log x$.
2. **b:** Put $y = vx$: $v + x\frac{dv}{dx} = \frac{2v - v^2}{2v - 1} \implies x\frac{dv}{dx} = \frac{3v(1 - v)}{2v - 1}$. Separate: $\frac{2v - 1}{v(1 - v)}\,dv = \left(-\frac{1}{v} + \frac{1}{1 - v}\right)dv = \frac{3}{x}\,dx$. Integrating yields $-\ln|v| - \ln|1 - v| = 3\ln|x| + c \implies x^3 v(1 - v) = C \implies xy(x - y) = C$.
3. **a:** Square both sides to remove the fractional power $3/2$: $P^2\left(\frac{d^2y}{dx^2}\right)^2 = \left[1 + \left(\frac{dy}{dx}\right)^2\right]^3$. Highest derivative is $y''$ (order $2$) raised to power $2$ (degree $2$).
4. **b:** Rewrite as linear in $x$: $\frac{dx}{dy} + \frac{x}{1 + y^2} = \frac{e^{\tan^{-1} y}}{1 + y^2}$. Here $\text{IF} = e^{\int \frac{dy}{1 + y^2}} = e^{\tan^{-1} y}$. Then $xe^{\tan^{-1} y} = \int \frac{e^{2\tan^{-1} y}}{1 + y^2}\,dy = \frac{1}{2}e^{2\tan^{-1} y} + c$, so $2xe^{\tan^{-1} y} = e^{2\tan^{-1} y} + k$.
5. **d:** Exponentiate: $\frac{dy}{dx} = e^{ax + by} = e^{ax}e^{by}$. Separate: $e^{-by}\,dy = e^{ax}\,dx$. Integrate: $-\frac{1}{b}e^{-by} = \frac{1}{a}e^{ax} + C$.
6. **b:** The highest-order derivative is $\frac{d^3y}{dx^3}$ (order $3$), and its exponent in polynomial form is $2$ (degree $2$). The power $5$ on $y'$ does not determine degree.
7. **c:** A general solution of an $n$-th order DE has $n = 4$ arbitrary constants; a particular solution has $0$ arbitrary constants.
8. **b:** Differentiating twice gives $y' = 2ae^{2x} - 2be^{-2x}$ and $y'' = 4ae^{2x} + 4be^{-2x} = 4y$, so $\frac{d^2y}{dx^2} - 4y = 0$.
9. **b:** The family $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ has $2$ independent arbitrary constants ($a, b$), so its differential equation has order $2$.
10. **a:** Separate variables: $\frac{dy}{\sqrt{4 - y^2}} = dx$. Integrating gives $\sin^{-1}\!\left(\frac{y}{2}\right) = x + C \implies y = 2\sin(x + C)$.
11. **a:** Separate variables: $\frac{dx}{x} = \frac{dy}{y\log y}$. Integrating gives $\ln|x| = \ln|\log y| + \ln C_1 \implies \log y = Cx \implies y = e^{Cx}$.
12. **c:** Here $P(x) = \sec x$, so $\text{IF} = e^{\int \sec x\,dx} = e^{\ln|\sec x + \tan x|} = \sec x + \tan x$.
13. **a:** Here $\text{IF} = e^{\int 2\tan x\,dx} = e^{2\ln|\sec x|} = \sec^2 x$. Thus $y\sec^2 x = \int \sin x\sec^2 x\,dx = \int \sec x\tan x\,dx = \sec x + C$. Using $y(\pi/3) = 0$: $0 = 2 + C \implies C = -2$. Hence $y = \cos x - 2\cos^2 x$.
14. **b:** Put $y = vx$: $v + x\frac{dv}{dx} = v + \tan v \implies \cot v\,dv = \frac{dx}{x}$. Integrating gives $\ln|\sin v| = \ln|x| + \ln C_1 \implies \sin\!\left(\frac{y}{x}\right) = Cx$.
15. **a:** Divide by $1 + x^2$: $\frac{dy}{dx} + \frac{2x}{1 + x^2}y = \frac{1}{(1 + x^2)^2}$. Then $\text{IF} = e^{\int \frac{2x}{1 + x^2}\,dx} = 1 + x^2$, so $y(1 + x^2) = \int \frac{dx}{1 + x^2} = \tan^{-1} x + C$.

---
## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** Let $f(x) = \begin{cases} \frac{x^3 + x^2 - 16x + 20}{(x - 2)^2}, & \text{if } x \ne 2 \\ b, & \text{if } x = 2 \end{cases}$. If $f(x)$ is continuous for all $x$, then $b$ is equal to
a) $7$
b) $3$
c) $2$
d) $5$

2. **[AMUEEE 2017]** If $y = e^{x + e^{x + e^{x + \dots\infty}}}$, then $\frac{dy}{dx}$ is equal to
a) $\frac{y}{1 - y}$
b) $\frac{x}{1 - y}$
c) $\frac{x}{1 - x}$
d) $\frac{y}{1 - x}$

3. **[AMUEEE 2022]** If $e^y(x + 1) = 1$, then $\left(\frac{dy}{dx}\right)^2$ is equal to :
a) $\frac{d^2 y}{dx^2}$
b) $\frac{1}{2}\frac{dy}{dx}$
c) $0$
d) $1$

4. **[AMUEEE 2023]** The function $f(x) = \begin{cases} x \sin\frac{1}{x}, & \text{when } x \ne 0 \\ 0, & \text{when } x = 0 \end{cases}$ is :
a) differentiable at $x = 0$
b) neither differentiable nor continuous at $x = 0$
c) continuous but not differentiable at $x = 0$
d) differentiable but not continuous

5. **[AMUEEE 2017]** If $f(x) = x e^{x(1 - x)}$, then $f(x)$ is
a) increasing on $\left[-\frac{1}{2}, 1\right]$
b) decreasing on $R$
c) increasing on $R$
d) decreasing on $\left[-\frac{1}{2}, 1\right]$

6. **[AMUEEE 2024]** Water runs into a conical tank at the rate $3\text{ m}^3/\text{min}$. The tank stands point down and has a height of $4\text{ m}$ and a base radius of $2\text{ m}$. How fast is the water level rising when the water is $2\text{ m}$ deep ?
a) $3\text{ m/min}$
b) $\frac{3}{\pi}\text{ m/min}$
c) $\frac{12}{\pi}\text{ m/min}$
d) $12\text{ m/min}$

7. **[AMUEEE 2025]** The greatest value of $f(x) = (x + 1)^{1/3} - (x - 1)^{1/3}$ on $[0, 1]$ is :
a) $1$
b) $2$
c) $3$
d) $\frac{1}{3}$

8. **[AMUEEE 2026]** The least perimeter of an isosceles triangle circumscribed about a circle of radius $r$ is :
a) $5\sqrt{3}\,r$
b) $6\sqrt{3}\,r$
c) $7\sqrt{3}\,r$
d) $8\sqrt{3}\,r$

9. **[AMUEEE 2024]** Solving $I = \int \sqrt{2x - x^2}\,dx$, we get :
a) $I = \frac{1}{2}\sin^{-1}(x - 1) + \frac{1}{2}(x - 1) + C$
b) $I = \sin^{-1}(x - 1) + (x - 1)\sqrt{2x - x^2} + C$
c) $I = \frac{1}{2}\sin^{-1}(x - 1) + \frac{1}{2}(x - 1)\sqrt{2x - x^2} + C$
d) $I = \frac{1}{2}(x - 1)\sqrt{2x - x^2} + C$

10. **[AMUEEE 2025]** The value of the integral $\int_0^{400\pi} \sqrt{1 - \cos 2x}\,dx$, is :
a) $200\sqrt{2}$
b) $400\sqrt{2}$
c) $800\sqrt{2}$
d) None of these

11. **[AMUEEE 2026]** $\int \frac{dx}{3\sin x + 4\cos x}$ equals :
a) $\ln\left|\frac{2 + \tan\frac{x}{2}}{4 - \tan\frac{x}{2}}\right| + C$
b) $\frac{1}{5}\ln\left|\frac{2 + \tan\frac{x}{2}}{4 + 2\tan\frac{x}{2}}\right| + C$
c) $\frac{3}{5}\ln\left|\frac{1 + 2\tan\frac{x}{2}}{4 - 2\tan\frac{x}{2}}\right| + C$
d) $\frac{1}{5}\ln\left|\frac{1 + 2\tan\frac{x}{2}}{4 - 2\tan\frac{x}{2}}\right| + C$

12. **[AMUEEE 2026]** The value of the integral $\int_0^{\pi/4} \frac{x\,dx}{\sin^4(2x) + \cos^4(2x)}$ equals :
a) $\frac{\sqrt{2}\,\pi^2}{8}$
b) $\frac{\sqrt{2}\,\pi^2}{16}$
c) $\frac{\sqrt{2}\,\pi^2}{32}$
d) $\frac{\sqrt{2}\,\pi^2}{64}$

13. **[AMUEEE 2019]** Area of the figure bounded by the curves $y = |x - 1|$ and $y = 3 - |x|$ is
a) $1$ sq units
b) $2$ sq units
c) $3$ sq units
d) $4$ sq units

14. **[AMUEEE 2020]** Area of the region bounded by the curves $y = 2^x$, $y = 2x - x^2$, $x = 0$ and $x = 2$ is given by
a) $\frac{3}{\log 2} - \frac{4}{3}$
b) $\frac{3}{\log 2} + \frac{4}{3}$
c) $3\log 2 - \frac{4}{3}$
d) $3\log 2 + \frac{4}{3}$

15. **[AMUEEE 2022]** The area bounded by the curves $y = \cos x$ and $y = \sin x$ between the ordinates $x = 0$ and $x = \frac{3\pi}{2}$ is :
a) $4\sqrt{2} + 2$
b) $4\sqrt{2} - 2$
c) $4\sqrt{2} + 1$
d) $4\sqrt{2} - 1$

16. **[AMUEEE 2025]** The area bounded between the parabolas $x^2 = \frac{y}{4}$ and $x^2 = 9y$ and the straight line $y = 2$ is :
a) $20\sqrt{2}$
b) $\frac{20\sqrt{2}}{3}$
c) $10\sqrt{2}$
d) $\frac{10\sqrt{2}}{3}$

17. **[AMUEEE 2018]** $y = a\cos(\log x) + b\sin(\log x)$ is a solution of the differential equation
a) $x^2\frac{d^2 y}{dx^2} + x\frac{dy}{dx} + y = 0$
b) $x\frac{d^2 y}{dx^2} + \frac{dy}{dx} + y = 0$
c) $\frac{d^2 y}{dx^2} + \frac{dy}{dx} + y = 0$
d) $x\frac{d^2 y}{dx^2} + x^2\frac{dy}{dx} + y = 0$

18. **[AMUEEE 2022]** The general solution of the D.E. $x\frac{dy}{dx} + 2y = x^2$, $(x \ne 0)$ is :
a) $4x^2 y = x^4 + c$
b) $4xy^2 = y^4 + c$
c) $4xy = y^4 + c$
d) $xy = x^2 + cy^3$

19. **[AMUEEE 2023]** The solution of the differential equation $\frac{dy}{dx} = \frac{1 + y^2}{1 + x^2}$ is :
a) $e^x + e^y = C$
b) $\log x + \log y = C$
c) $\frac{x - y}{1 + xy} = C$
d) none of these

20. **[AMUEEE 2026]** The differential equation of all circles of radius $5$ units is :
a) $25\left[1 + \left(\frac{dy}{dx}\right)^2\right]^3 = \left[\frac{d^2 y}{dx^2}\right]^2$
b) $\left[1 + \left(\frac{dy}{dx}\right)^2\right]^3 = 25\left[\frac{d^2 y}{dx^2}\right]^2$
c) $25\left[1 + \left(\frac{dy}{dx}\right)^3\right]^2 = \left[\frac{d^2 y}{dx^2}\right]^3$
d) $\left[1 + \left(\frac{dy}{dx}\right)^2\right]^3 = \left[\frac{d^2 y}{dx^2}\right]^2$

21. **[Practice Question]** If $y = (\cos x)^x$ (for $\cos x > 0$), then $\frac{dy}{dx}$ equals
a) $(\cos x)^x(\ln\cos x + x\tan x)$
b) $(\cos x)^x(\ln\cos x - x\tan x)$
c) $x(\cos x)^{x - 1}$
d) $(\cos x)^x(\ln\cos x - x\cot x)$

22. **[Practice Question]** If $x = a(\cos t + t\sin t)$ and $y = a(\sin t - t\cos t)$ ($a > 0$), then $\frac{d^2y}{dx^2}$ at $t = \frac{\pi}{4}$ is
a) $\frac{4\sqrt{2}}{\pi a}$
b) $\frac{8\sqrt{2}}{\pi a}$
c) $\frac{2\sqrt{2}}{\pi a}$
d) $\frac{8}{\pi a}$

23. **[Practice Question]** If $y = \tan^{-1}\!\left(\frac{3x - x^3}{1 - 3x^2}\right)$ for $|x| < \frac{1}{\sqrt{3}}$, then $\frac{dy}{dx}$ equals
a) $\frac{1}{1 + x^2}$
b) $\frac{2}{1 + x^2}$
c) $\frac{3}{1 + x^2}$
d) $\frac{-3}{1 + x^2}$

24. **[Practice Question]** For $f(x) = \sqrt{x^2 - 4}$ on $[2, 4]$, the value of $c \in (2, 4)$ satisfying Lagrange's Mean Value Theorem is
a) $\sqrt{5}$
b) $\sqrt{6}$
c) $3$
d) $\sqrt{10}$

25. **[Practice Question]** The minimum value of $f(x) = \sec^2 x + 9\operatorname{cosec}^2 x$ for $x \in \left(0, \frac{\pi}{2}\right)$ is
a) $10$
b) $12$
c) $16$
d) $18$

26. **[Practice Question]** A particle moves along the curve $y = \frac{2}{3}x^3 + 1$. The points on the curve at which the $y$-coordinate is changing twice as fast as the $x$-coordinate are
a) $\left(1, \frac{5}{3}\right)$ and $\left(-1, \frac{1}{3}\right)$
b) $(1, 1)$ and $(-1, -1)$
c) $\left(2, \frac{19}{3}\right)$ and $\left(-2, -\frac{13}{3}\right)$
d) $(0, 1)$ and $(1, 2)$

27. **[Practice Question]** Using linear approximation at $30^\circ = \frac{\pi}{6}$, the approximate value of $\sin(31^\circ)$ is
a) $\frac{1}{2} + \frac{\pi}{360}$
b) $\frac{1}{2} + \frac{\pi\sqrt{3}}{360}$
c) $\frac{1}{2} + \frac{\pi\sqrt{3}}{180}$
d) $\frac{1}{2} - \frac{\pi\sqrt{3}}{360}$

28. **[Practice Question]** On $[0, 2\pi]$, the function $f(x) = \sin x - \cos x$ is strictly decreasing on
a) $\left(0, \frac{\pi}{4}\right)$
b) $\left(\frac{\pi}{4}, \frac{5\pi}{4}\right)$
c) $\left(\frac{3\pi}{4}, \frac{7\pi}{4}\right)$
d) $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$

29. **[Practice Question]** $\int \frac{dx}{\sqrt{x^2 - 4x + 8}}$ equals
a) $\sin^{-1}\!\left(\frac{x - 2}{2}\right) + C$
b) $\frac{1}{2}\tan^{-1}\!\left(\frac{x - 2}{2}\right) + C$
c) $\ln\left|(x - 2) + \sqrt{x^2 - 4x + 8}\right| + C$
d) $\ln\left|(x + 2) + \sqrt{x^2 - 4x + 8}\right| + C$

30. **[Practice Question]** The value of $\int_0^{\pi/2} \frac{\sin^{3/2} x}{\sin^{3/2} x + \cos^{3/2} x}\,dx$ is
a) $0$
b) $\frac{\pi}{4}$
c) $\frac{\pi}{2}$
d) $\pi$

31. **[Practice Question]** $\int x\tan^{-1} x\,dx$ is equal to
a) $\frac{x^2 + 1}{2}\tan^{-1} x - \frac{x}{2} + C$
b) $\frac{x^2 - 1}{2}\tan^{-1} x - \frac{x}{2} + C$
c) $\frac{x^2 + 1}{2}\tan^{-1} x + \frac{x}{2} + C$
d) $x^2\tan^{-1} x - x + C$

32. **[Practice Question]** The value of $\int_0^3 |x - 2|\,dx$ is
a) $\frac{3}{2}$
b) $2$
c) $\frac{5}{2}$
d) $3$

33. **[Practice Question]** The area enclosed between the curves $y = \sqrt{x}$ and $y = x^2$ in the first quadrant (in sq. units) is
a) $\frac{1}{6}$
b) $\frac{1}{3}$
c) $\frac{2}{3}$
d) $\frac{1}{2}$

34. **[Practice Question]** The area of the smaller region bounded by the ellipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$ and the line $\frac{x}{3} + \frac{y}{2} = 1$ is
a) $\frac{3}{2}(\pi - 2)$
b) $3(\pi - 2)$
c) $\frac{3}{4}(\pi - 2)$
d) $6(\pi - 1)$

35. **[Practice Question]** The area bounded by the parabola $y^2 = 8x$ and the line $x = 2$ (in sq. units) is
a) $\frac{16}{3}$
b) $\frac{32}{3}$
c) $8$
d) $\frac{64}{3}$

36. **[Practice Question]** The area enclosed by the curves $y = e^x$, $y = e^{-x}$, and the line $x = 1$ (in sq. units) is
a) $e + \frac{1}{e}$
b) $e - \frac{1}{e}$
c) $e + \frac{1}{e} - 2$
d) $e - \frac{1}{e} - 2$

37. **[Practice Question]** The order and degree of the differential equation $\left(\frac{d^2y}{dx^2}\right)^3 + y\left(\frac{dy}{dx}\right)^4 + \sin y = 0$ are respectively
a) $2, 3$
b) $2, 4$
c) $2$, not defined
d) $3, 2$

38. **[Practice Question]** The integrating factor of the differential equation $\cos^2 x\,\frac{dy}{dx} + y = \tan x$ ($x \in (-\pi/2, \pi/2)$) is
a) $e^{\sec^2 x}$
b) $e^{\tan x}$
c) $\tan x$
d) $\sec^2 x$

39. **[Practice Question]** The general solution of $\frac{dy}{dx} = e^{x - y} + x^2 e^{-y}$ is
a) $e^y = e^x + \frac{x^3}{3} + C$
b) $e^{-y} = e^x + \frac{x^3}{3} + C$
c) $e^y = e^x + x^3 + C$
d) $e^y = e^{-x} + \frac{x^3}{3} + C$

40. **[Practice Question]** The differential equation of all straight lines lying at a unit distance from the origin is
a) $\left(y - x\frac{dy}{dx}\right)^2 = 1 + \left(\frac{dy}{dx}\right)^2$
b) $\left(y + x\frac{dy}{dx}\right)^2 = 1 + \left(\frac{dy}{dx}\right)^2$
c) $\left(y - x\frac{dy}{dx}\right)^2 = 1 - \left(\frac{dy}{dx}\right)^2$
d) $y^2 = 1 + \left(\frac{dy}{dx}\right)^2$

### Answer Key (Unit-End Practice Set)
1. a
2. a
3. a
4. c
5. a
6. b
7. b
8. b
9. c
10. c
11. d
12. c
13. d
14. a
15. b
16. b
17. a
18. a
19. c
20. b
21. b
22. b
23. c
24. b
25. c
26. a
27. b
28. c
29. c
30. b
31. a
32. c
33. b
34. a
35. b
36. c
37. a
38. b
39. a
40. a

### Detailed Explanations (Unit-End Practice Set)
1. **a:** Factor the numerator: $x^3 + x^2 - 16x + 20 = (x - 2)^2(x + 5)$. Thus for $x \neq 2$, $f(x) = x + 5$. By continuity, $b = \lim_{x \to 2}(x + 5) = 7$.
2. **a:** Replace the infinite exponent tail by $y$: $y = e^{x + y} \implies \ln y = x + y$. Differentiating gives $\frac{1}{y}y' = 1 + y' \implies y'\left(\frac{1 - y}{y}\right) = 1 \implies y' = \frac{y}{1 - y}$.
3. **a:** Rewrite as $e^{-y} = x + 1$. Differentiating once: $-e^{-y}y' = 1 \implies y' = -e^y$. Differentiating again: $y'' = -e^y y' = (y')(-e^y) = (y')^2$.
4. **c:** $|x\sin(1/x)| \le |x| \to 0 = f(0)$ as $x \to 0$, so $f$ is continuous at $0$. However, $\frac{f(h) - f(0)}{h} = \sin(1/h)$ oscillates between $-1$ and $1$ with no limit as $h \to 0$, so $f$ is not differentiable at $0$.
5. **a:** $f'(x) = e^{x(1 - x)}[1 + x(1 - 2x)] = e^{x(1 - x)}(1 + x - 2x^2) = -e^{x(1 - x)}(2x + 1)(x - 1)$. Since $e^{x(1-x)} > 0$, we have $f'(x) \ge 0$ precisely when $x \in \left[-\frac{1}{2}, 1\right]$.
6. **b:** By similar triangles, $\frac{r}{h} = \frac{2}{4} = \frac{1}{2} \implies r = \frac{h}{2}$. Thus $V = \frac{1}{3}\pi r^2 h = \frac{\pi}{12}h^3 \implies \frac{dV}{dt} = \frac{\pi}{4}h^2\frac{dh}{dt}$. At $\frac{dV}{dt} = 3$ and $h = 2$, $3 = \pi\frac{dh}{dt} \implies \frac{dh}{dt} = \frac{3}{\pi}\text{ m/min}$.
7. **b:** On $[0, 1]$, real cube roots give $f(x) = (x + 1)^{1/3} + (1 - x)^{1/3}$. For $x \in (0, 1)$, $f'(x) = \frac{1}{3}[(x + 1)^{-2/3} - (1 - x)^{-2/3}] < 0$ because $x + 1 > 1 - x > 0$. Thus $f$ decreases on $[0, 1]$ and attains its maximum at $x = 0$: $f(0) = 1 - (-1) = 2$.
8. **b:** With base angle $\phi \in (0, \pi/2)$ and $t = \cot(\phi/2) > 1$, the tangent segments give $P = 2r(2\cot(\phi/2) + \tan\phi) = 4r\frac{t^3}{t^2 - 1}$. Setting $P'(t) = 4r\frac{t^2(t^2 - 3)}{(t^2 - 1)^2} = 0$ gives $t = \sqrt{3}$ ($\phi = 60^\circ$, equilateral triangle), so $P_{\min} = 4r\frac{3\sqrt{3}}{2} = 6\sqrt{3}\,r$.
9. **c:** Complete the square: $2x - x^2 = 1 - (x - 1)^2$. By Form 8 with $a = 1$ and $u = x - 1$: $I = \frac{1}{2}(x - 1)\sqrt{2x - x^2} + \frac{1}{2}\sin^{-1}(x - 1) + C$.
10. **c:** $\sqrt{1 - \cos 2x} = \sqrt{2}|\sin x|$, which has period $\pi$. Hence $\int_0^{400\pi}\sqrt{2}|\sin x|\,dx = 400\sqrt{2}\int_0^\pi \sin x\,dx = 400\sqrt{2}(2) = 800\sqrt{2}$.
11. **d:** Put $t = \tan\frac{x}{2}$, giving $\int \frac{2\,dt}{6t + 4 - 4t^2} = \int \frac{dt}{(1 + 2t)(2 - t)} = \frac{1}{5}\int\left(\frac{2}{1 + 2t} + \frac{1}{2 - t}\right)dt = \frac{1}{5}\ln\left|\frac{1 + 2t}{2 - t}\right| + C_1 = \frac{1}{5}\ln\left|\frac{1 + 2\tan(x/2)}{4 - 2\tan(x/2)}\right| + C$ (absorbing $\frac{1}{5}\ln 2$ into $C$).
12. **c:** King's rule ($x \mapsto \frac{\pi}{4} - x$) leaves the denominator unchanged, giving $2I = \frac{\pi}{4}\int_0^{\pi/4}\frac{dx}{\sin^4(2x) + \cos^4(2x)}$. Letting $u = 2x$ gives $I = \frac{\pi}{16}\int_0^{\pi/2}\frac{du}{\sin^4 u + \cos^4 u}$. Put $t = \tan u$: $\int_0^\infty\frac{t^2 + 1}{t^4 + 1}\,dt = \int_0^\infty\frac{1 + t^{-2}}{(t - t^{-1})^2 + 2}\,dt = \int_{-\infty}^{\infty}\frac{dw}{w^2 + 2} = \frac{\pi}{\sqrt{2}}$. Thus $I = \frac{\pi^2}{16\sqrt{2}} = \frac{\sqrt{2}\,\pi^2}{32}$.
13. **d:** Intersections occur at $x = -1$ ($y = 2$) and $x = 2$ ($y = 1$). The region is a rectangle with vertices $(-1, 2)$, $(0, 3)$, $(2, 1)$, and $(1, 0)$ having side lengths $\sqrt{2}$ and $2\sqrt{2}$, so area $= \sqrt{2}\times 2\sqrt{2} = 4$ sq. units.
14. **a:** On $[0, 2]$, $2^x \ge 2x - x^2$ (since $\max(2x - x^2) = 1 \le 2^x$). Area $= \int_0^2 (2^x - 2x + x^2)\,dx = \left[\frac{2^x}{\log 2} - x^2 + \frac{x^3}{3}\right]_0^2 = \frac{4 - 1}{\log 2} - 4 + \frac{8}{3} = \frac{3}{\log 2} - \frac{4}{3}$.
15. **b:** $\cos x = \sin x$ at $x = \frac{\pi}{4}, \frac{5\pi}{4}$ in $[0, \frac{3\pi}{2}]$. Splitting: $\int_0^{\pi/4}(\cos x - \sin x)\,dx + \int_{\pi/4}^{5\pi/4}(\sin x - \cos x)\,dx + \int_{5\pi/4}^{3\pi/2}(\cos x - \sin x)\,dx = (\sqrt{2} - 1) + 2\sqrt{2} + (\sqrt{2} - 1) = 4\sqrt{2} - 2$.
16. **b:** Both parabolas lie in $y \ge 0$ and are symmetric about the $y$-axis, with $x = \pm 3\sqrt{y}$ outside $x = \pm\frac{\sqrt{y}}{2}$. Using $dy$ strips: $A = 2\int_0^2\left(3\sqrt{y} - \frac{\sqrt{y}}{2}\right)dy = 5\int_0^2 y^{1/2}\,dy = \frac{10}{3}\left[y^{3/2}\right]_0^2 = \frac{20\sqrt{2}}{3}$.
17. **a:** Differentiating gives $xy' = -a\sin(\log x) + b\cos(\log x)$. Differentiating again gives $xy'' + y' = -\frac{1}{x}[a\cos(\log x) + b\sin(\log x)] = -\frac{y}{x}$, so $x^2 y'' + xy' + y = 0$.
18. **a:** Divide by $x$: $\frac{dy}{dx} + \frac{2}{x}y = x$. Here $\text{IF} = e^{\int \frac{2}{x}\,dx} = x^2$. Thus $x^2 y = \int x^3\,dx = \frac{x^4}{4} + C_1 \implies 4x^2 y = x^4 + c$.
19. **c:** Separate: $\frac{dx}{1 + x^2} - \frac{dy}{1 + y^2} = 0$. Integrating yields $\tan^{-1} x - \tan^{-1} y = K \implies \tan^{-1}\!\left(\frac{x - y}{1 + xy}\right) = K \implies \frac{x - y}{1 + xy} = \tan K = C$.
20. **b:** From $(x - h)^2 + (y - k)^2 = 25$, differentiating twice gives $x - h = -(y - k)y'$ and $y - k = -\frac{1 + (y')^2}{y''}$. Substituting back gives $\frac{[1 + (y')^2]^3}{(y'')^2} = 25 \implies \left[1 + \left(\frac{dy}{dx}\right)^2\right]^3 = 25\left[\frac{d^2y}{dx^2}\right]^2$.
21. **b:** Taking logs: $\ln y = x\ln(\cos x)$. Differentiating gives $\frac{1}{y}\frac{dy}{dx} = \ln(\cos x) + x\left(\frac{-\sin x}{\cos x}\right) = \ln\cos x - x\tan x$. Multiply by $y = (\cos x)^x$.
22. **b:** $\frac{dx}{dt} = a(-\sin t + \sin t + t\cos t) = at\cos t$ and $\frac{dy}{dt} = a(\cos t - \cos t + t\sin t) = at\sin t$, so $\frac{dy}{dx} = \tan t$. Then $\frac{d^2y}{dx^2} = \frac{\sec^2 t}{at\cos t} = \frac{\sec^3 t}{at}$. At $t = \frac{\pi}{4}$: $\frac{(\sqrt{2})^3}{a(\pi/4)} = \frac{8\sqrt{2}}{\pi a}$.
23. **c:** Substitute $x = \tan\theta$ with $\theta \in \left(-\frac{\pi}{6}, \frac{\pi}{6}\right)$, so $3\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$. Then $y = \tan^{-1}(\tan 3\theta) = 3\theta = 3\tan^{-1} x \implies \frac{dy}{dx} = \frac{3}{1 + x^2}$.
24. **b:** $f$ is continuous on $[2, 4]$ and differentiable on $(2, 4)$. Mean slope $= \frac{f(4) - f(2)}{4 - 2} = \frac{2\sqrt{3} - 0}{2} = \sqrt{3}$. Setting $f'(c) = \frac{c}{\sqrt{c^2 - 4}} = \sqrt{3}$ gives $c^2 = 3(c^2 - 4) \implies 2c^2 = 12 \implies c = \sqrt{6} \in (2, 4)$.
25. **c:** Use identities $\sec^2 x = 1 + \tan^2 x$ and $\operatorname{cosec}^2 x = 1 + \cot^2 x$: $f(x) = 10 + \tan^2 x + 9\cot^2 x$. By AM–GM, $\tan^2 x + 9\cot^2 x \ge 2\sqrt{9} = 6$ (attained when $\tan x = \sqrt{3}$). Thus $f_{\min} = 10 + 6 = 16$.
26. **a:** Given $\frac{dy}{dt} = 2\frac{dx}{dt}$, differentiating $y = \frac{2}{3}x^3 + 1$ yields $\frac{dy}{dt} = 2x^2\frac{dx}{dt}$. Hence $2x^2 = 2 \implies x = \pm 1$. Corresponding $y$-values are $\frac{5}{3}$ and $\frac{1}{3}$, giving $\left(1, \frac{5}{3}\right)$ and $\left(-1, \frac{1}{3}\right)$.
27. **b:** Let $f(x) = \sin x$ with $x = \frac{\pi}{6}$ and $\Delta x = 1^\circ = \frac{\pi}{180}\text{ rad}$. Then $\sin(31^\circ) \approx \sin\frac{\pi}{6} + \cos\frac{\pi}{6}\cdot\frac{\pi}{180} = \frac{1}{2} + \frac{\sqrt{3}}{2}\cdot\frac{\pi}{180} = \frac{1}{2} + \frac{\pi\sqrt{3}}{360}$.
28. **c:** $f'(x) = \cos x + \sin x = \sqrt{2}\sin\!\left(x + \frac{\pi}{4}\right) < 0$ when $x + \frac{\pi}{4} \in (\pi, 2\pi)$, i.e. $x \in \left(\frac{3\pi}{4}, \frac{7\pi}{4}\right)$.
29. **c:** Complete the square: $x^2 - 4x + 8 = (x - 2)^2 + 2^2$. Applying Form 2/5 yields $\ln\left|(x - 2) + \sqrt{x^2 - 4x + 8}\right| + C$.
30. **b:** Applying King's rule $x \mapsto \frac{\pi}{2} - x$ swaps $\sin$ and $\cos$, so $2I = \int_0^{\pi/2} 1\,dx = \frac{\pi}{2} \implies I = \frac{\pi}{4}$.
31. **a:** By parts with $u = \tan^{-1} x$ and $v = x$: $\frac{x^2}{2}\tan^{-1} x - \frac{1}{2}\int\frac{x^2}{1 + x^2}\,dx = \frac{x^2}{2}\tan^{-1} x - \frac{1}{2}\int\left(1 - \frac{1}{1 + x^2}\right)dx = \frac{x^2 + 1}{2}\tan^{-1} x - \frac{x}{2} + C$.
32. **c:** Split at $x = 2$: $\int_0^2 (2 - x)\,dx + \int_2^3 (x - 2)\,dx = \left[2x - \frac{x^2}{2}\right]_0^2 + \left[\frac{x^2}{2} - 2x\right]_2^3 = 2 + \frac{1}{2} = \frac{5}{2}$.
33. **b:** Intersections in the first quadrant are $(0, 0)$ and $(1, 1)$, with $\sqrt{x} \ge x^2$ on $[0, 1]$. Area $= \int_0^1 (x^{1/2} - x^2)\,dx = \frac{2}{3} - \frac{1}{3} = \frac{1}{3}$ sq. units.
34. **a:** In the first quadrant, subtract the right triangle (legs $a = 3, b = 2$) from the quarter-ellipse: $\frac{\pi(3)(2)}{4} - \frac{1}{2}(3)(2) = \frac{3\pi}{2} - 3 = \frac{3}{2}(\pi - 2)$.
35. **b:** By symmetry about the $x$-axis, $A = 2\int_0^2 \sqrt{8x}\,dx = 4\sqrt{2}\cdot\frac{2}{3}\left[x^{3/2}\right]_0^2 = \frac{8\sqrt{2}}{3}(2\sqrt{2}) = \frac{32}{3}$ sq. units.
36. **c:** $y = e^x$ and $y = e^{-x}$ meet at $(0, 1)$, with $e^x \ge e^{-x}$ on $[0, 1]$. Area $= \int_0^1 (e^x - e^{-x})\,dx = \left[e^x + e^{-x}\right]_0^1 = \left(e + \frac{1}{e}\right) - 2 = e + \frac{1}{e} - 2$.
37. **a:** The equation is a polynomial in all derivatives (note $\sin y$ involves $y$, NOT a derivative). Highest derivative is $\frac{d^2y}{dx^2}$ (order $2$), raised to power $3$ (degree $3$).
38. **b:** Divide by $\cos^2 x$: $\frac{dy}{dx} + (\sec^2 x)y = \tan x\sec^2 x$. Thus $\text{IF} = e^{\int \sec^2 x\,dx} = e^{\tan x}$.
39. **a:** Factor out $e^{-y}$: $\frac{dy}{dx} = e^{-y}(e^x + x^2) \implies e^y\,dy = (e^x + x^2)\,dx$. Integrating gives $e^y = e^x + \frac{x^3}{3} + C$.
40. **a:** Normal form of lines at distance $1$ from origin: $x\cos\alpha + y\sin\alpha = 1$. Differentiating gives $\cos\alpha + y'\sin\alpha = 0 \implies \tan\alpha = -\frac{1}{y'}$, so $\cos\alpha = \frac{\mp y'}{\sqrt{1 + (y')^2}}$ and $\sin\alpha = \frac{\pm 1}{\sqrt{1 + (y')^2}}$. Substituting and squaring gives $\left(y - x\frac{dy}{dx}\right)^2 = 1 + \left(\frac{dy}{dx}\right)^2$.
