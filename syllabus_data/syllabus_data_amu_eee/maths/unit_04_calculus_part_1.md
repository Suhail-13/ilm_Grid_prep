# Unit 04: Calculus — Part 1 (Class 11)

## Complete List of AMUEEE Topics

- **Topic 4.1: Limits and Derivatives** — Derivative introduced as rate of change (distance-time intuition and geometric meaning as slope of a tangent), intuitive idea of limit, standard algebraic, trigonometric, exponential, and logarithmic limits, definition of derivative (first principle), and algebra of derivatives (sum, difference, product, and quotient rules) for polynomial and trigonometric functions.

---

## Topic 4.1: Limits and Derivatives

### Full Detailed Explanation

#### Everyday Intuition
Imagine driving from Aligarh to Delhi and looking at your car's speedometer. Your **average speed** over the whole 2-hour trip might be $65\text{ km/h}$, yet at the exact instant you pass a toll booth the speedometer reads $40\text{ km/h}$. How can you measure speed at a single "frozen instant" when time elapsed is zero? You shrink the time window smaller and smaller: $1$ minute, $1$ second, $0.001$ second—watching what value the average speed **closes in on** (the **limit**). That target value is the **instantaneous rate of change**—the **derivative**. Geometrically, shrinking the gap between two points on a curve turns a **secant line** (cutting two points) into the **tangent line** (just kissing one point).

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 270" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Secant line approaching the tangent line on a curve as h approaches zero" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u04t1-ax" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="u04t1-bl" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="u04t1-gn" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="262" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="25" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Geometric Meaning of Derivative: Secant → Tangent as h → 0</text>

  <!-- Axes -->
  <line x1="70" y1="222" x2="575" y2="222" stroke="currentColor" stroke-width="1.6" marker-end="url(#u04t1-ax)"/>
  <line x1="95" y1="242" x2="95" y2="44" stroke="currentColor" stroke-width="1.6" marker-end="url(#u04t1-ax)"/>
  <text x="582" y="226" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">x</text>
  <text x="95" y="39" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">y</text>

  <!-- Curve y = 212 - 0.00085*(x-95)^2 ... let's pick exact quadratic through P(210,180) and Q(410,80): -->
  <!-- y = 216 - 0.0009*(x-100)^2 ? At x=210 (dx=110): 216-10.9=205. Better: y = 210 - 0.0014*(x-95)^2 -->
  <!-- Check x=95: 210. x=210 (dx=115): 210-18.5=191.5. x=310 (dx=215): 210-64.7=145.3. x=410 (dx=315): 210-138.9=71.1. x=430 (dx=335): 210-157.1=52.9 -->
  <!-- Slope at P(210,191.5): dy/dx = -0.0028*(115) = -0.322 -->
  <!-- Better cubic/quadratic bezier: M 120 206 Q 315 190 455 56 -> in SVG quadratic B(t) = (1-t)^2 P0 + 2t(1-t) P1 + t^2 P2 -->
  <!-- P0=(120,206), P1=(315,196), P2=(455,56): -->
  <!-- At t=0.3: x = 0.49*120 + 0.42*315 + 0.09*455 = 58.8+132.3+40.95 = 232.05; y = 0.49*206+0.42*196+0.09*56 = 100.94+82.32+5.04 = 188.3 -->
  <!-- Tangent at t=0.3: B'(0.3) = 1.4*(195,-10) + 0.6*(140,-140) = (273+84, -14-84) = (357, -98). Slope = -98/357 = -0.2745 -->
  <!-- At t=0.82: x = 0.0324*120 + 0.2952*315 + 0.6724*455 = 3.89+92.99+305.94 = 402.8; y = 0.0324*206+0.2952*196+0.6724*56 = 6.67+57.86+37.65 = 102.2 -->
  <path d="M 120 206 Q 315 196 455 56" fill="none" stroke="currentColor" stroke-width="2.4"/>
  <text x="462" y="56" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">y = f(x)</text>

  <!-- Tangent line at P(232, 188.3), slope -0.2745: from x=130 (y=188.3+28=216.3) to x=480 (y=188.3-68.1=120.2) -->
  <line x1="130" y1="216.3" x2="480" y2="120.2" stroke="#DC2626" stroke-width="2.2"/>
  <text x="486" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">Tangent (slope f'(x))</text>

  <!-- Secant line through P(232, 188.3) and Q(402.8, 102.2): slope = -86.1/170.8 = -0.504 -->
  <!-- Extend slightly: from x=190 (y=209.5) to x=440 (y=83.4) -->
  <line x1="190" y1="209.5" x2="440" y2="83.4" stroke="#2563EB" stroke-width="1.9" stroke-dasharray="6,4"/>
  <text x="444" y="84" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">Secant line</text>

  <!-- Rise/run right triangle -->
  <line x1="232" y1="188.3" x2="402.8" y2="188.3" stroke="#0F9D58" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="402.8" y1="188.3" x2="402.8" y2="102.2" stroke="#0F9D58" stroke-width="1.5" stroke-dasharray="4,3"/>
  <polyline points="393,188.3 393,178.5 402.8,178.5" fill="none" stroke="#0F9D58" stroke-width="1.3"/>

  <!-- Projection ticks to x-axis -->
  <line x1="232" y1="188.3" x2="232" y2="222" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="402.8" y1="188.3" x2="402.8" y2="222" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="232" y="236" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">x</text>
  <text x="402.8" y="236" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">x + h</text>

  <!-- Points P and Q -->
  <circle cx="232" cy="188.3" r="4.5" fill="#DC2626"/>
  <text x="220" y="177" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#DC2626">P(x, f(x))</text>
  <circle cx="402.8" cy="102.2" r="4.5" fill="#2563EB"/>
  <text x="394" y="92" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#2563EB">Q(x+h, f(x+h))</text>

  <!-- Arrow indicating Q sliding along curve toward P -->
  <path d="M 380 120 Q 330 156 268 180" fill="none" stroke="#2563EB" stroke-width="1.6" marker-end="url(#u04t1-bl)"/>
  <text x="322" y="150" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#2563EB">h → 0</text>

  <!-- Labels for run and rise -->
  <text x="318" y="203" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">run = h</text>
  <text x="411" y="148" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">rise = f(x+h) − f(x)</text>

  <text x="320" y="255" font-family="system-ui,sans-serif" font-size="10.4" text-anchor="middle" fill="#64748B">f'(x) = lim (h → 0) [f(x + h) − f(x)] / h    ·    Tangent exists iff Left-Hand Limit = Right-Hand Limit (finite)</text>
</svg>

1. **Intuitive Idea of a Limit:**
   - Writing $\lim_{x \to a} f(x) = L$ means: as $x$ gets arbitrarily close to $a$ (from **either** side, without ever setting $x = a$), $f(x)$ gets arbitrarily close to $L$.
   - **Left-Hand Limit (LHL):** $\lim_{x \to a^-} f(x)$ approaches $a$ through values $x < a$.
   - **Right-Hand Limit (RHL):** $\lim_{x \to a^+} f(x)$ approaches $a$ through values $x > a$.
   - **Existence condition:** $\lim_{x \to a} f(x)$ exists if and only if **both LHL and RHL exist, are finite, and are equal** ($\text{LHL} = \text{RHL} = L$).

2. **Algebra of Limits & Indeterminate Forms:**
   - If $\lim_{x \to a} f(x) = L$ and $\lim_{x \to a} g(x) = M$ (both finite): sum/difference limit is $L \pm M$, product limit is $LM$, quotient limit is $\frac{L}{M}$ (provided $M \ne 0$).
   - Direct substitution works unless it yields an **indeterminate form** such as $\frac{0}{0}, \frac{\infty}{\infty}, 0 \cdot \infty, \infty - \infty, 1^\infty, 0^0, \infty^0$.
   - **Algebraic remedies:** factorization and cancellation, rationalization (multiply by conjugate), dividing top and bottom by the highest power of $x$ (for $x \to \infty$), or applying standard limits.

3. **Standard Limits (Memorize Cold for AMUEEE):**
   - **Polynomial/power:** $\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n - 1}$ ($n$ rational, $a > 0$ if fractional).
   - **Trigonometric ($x$ in radians!):** $\lim_{x \to 0} \frac{\sin x}{x} = 1$, $\lim_{x \to 0} \frac{\tan x}{x} = 1$, $\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}$, $\lim_{x \to 0} \frac{\sin(kx)}{x} = k$.
   - **Exponential & logarithmic (natural log):** $\lim_{x \to 0} \frac{e^x - 1}{x} = 1$, $\lim_{x \to 0} \frac{a^x - 1}{x} = \ln a$ ($a > 0$), $\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1$.
   - **Euler's limit ($1^\infty$ form):** $\lim_{x \to 0} (1 + x)^{1/x} = e$; more generally, if $f(x) \to 1$ and $g(x) \to \infty$, then $\lim [f(x)]^{g(x)} = e^{\lim [f(x) - 1] g(x)}$.

4. **Derivative — Definition, Rate of Change & Tangent Slope:**
   - **First principle:** $f'(x) = \frac{dy}{dx} = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$, provided the limit exists and is finite.
   - At a point $x = a$: $f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}$.
   - **Rate of change:** If $s(t)$ is displacement, $s'(t)$ is instantaneous velocity; if $A(r) = \pi r^2$, $\frac{dA}{dr} = 2\pi r$ is how fast area grows with radius.
   - **Slope of tangent:** $f'(a)$ is the slope of the tangent line to $y = f(x)$ at $(a, f(a))$.

5. **Algebra of Derivatives & Basic Rules:**
   - Constant: $\frac{d}{dx}(c) = 0$. Scalar multiple: $\frac{d}{dx}(cf) = c f'$.
   - Sum / difference: $(f \pm g)' = f' \pm g'$.
   - **Product rule (Leibniz):** $(fg)' = f'g + fg'$.
   - **Quotient rule:** $\left(\frac{f}{g}\right)' = \frac{gf' - fg'}{g^2}$ ($g(x) \ne 0$).
   - **Power rule:** $\frac{d}{dx}(x^n) = n x^{n - 1}$.
   - **Six trigonometric derivatives ($x$ in radians):**
     - $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$, $(\tan x)' = \sec^2 x$,
     - $(\cot x)' = -\csc^2 x$, $(\sec x)' = \sec x \tan x$, $(\csc x)' = -\csc x \cot x$.

#### Formulas, Symbols & Conditions
- Limit existence: $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L$ (finite).
- Algebraic standard limit: $\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n - 1}$.
- Trig limits ($x$ in **radians**): $\lim_{x \to 0} \frac{\sin x}{x} = \lim_{x \to 0} \frac{\tan x}{x} = 1$; $\lim_{x \to 0} \frac{1 - \cos(kx)}{x^2} = \frac{k^2}{2}$.
- Exp/log limits: $\lim_{x \to 0} \frac{e^{kx} - 1}{x} = k$; $\lim_{x \to 0} \frac{a^x - 1}{x} = \ln a$ ($a > 0$); $\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1$.
- First principle: $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$.
- Product rule: $(uv)' = u'v + uv'$. Quotient rule: $(u/v)' = \frac{vu' - uv'}{v^2}$ ($v \ne 0$).
- Power rule: $(x^n)' = n x^{n - 1}$.
- Extra AMUEEE helper tools: **L'Hôpital's rule** (for $\frac{0}{0}$ or $\frac{\infty}{\infty}$, differentiate top and bottom separately: $\lim \frac{f}{g} = \lim \frac{f'}{g'}$); small-angle expansions near $x = 0$: $\sin x \approx x - \frac{x^3}{6}$, $\cos x \approx 1 - \frac{x^2}{2}$, $e^x \approx 1 + x + \frac{x^2}{2}$, $\ln(1 + x) \approx x - \frac{x^2}{2}$.
- Symbols: $h$ small increment; $L, M$ finite limits; $a, c, k, n$ real constants; $\ln x$ natural logarithm ($\log_e x$).

#### Common Mistakes & Traps
- **Trap 1 (Degrees instead of radians!):** Writing $\lim_{x \to 0} \frac{\sin x^\circ}{x} = 1$! Wrong: convert first, $x^\circ = \frac{\pi x}{180}$ radians, so the limit is $\frac{\pi}{180}$.
- **Trap 2 (Treating $|x|$ or $[x]$ blindly):** For $\lim_{x \to 0} |x|^{[\cos x]}$, as $x \to 0$ ($x \ne 0$), $\cos x$ is strictly slightly **less than $1$** (say $0.9999$), so $[\cos x] = 0$, NOT $1$! Thus $|x|^0 = 1$. Always evaluate **near** $a$, never **at** $a$.
- **Trap 3 (Reversing the quotient rule numerator):** Writing $\frac{uv' - vu'}{v^2}$ instead of $\frac{vu' - uv'}{v^2}$. Remember the minus sign is attached to differentiating the **bottom** ($v'$).
- **Trap 4 (Wrong signs in trig derivatives):** Forgetting that every **co-** function ($\cos x, \cot x, \csc x$) has a **minus sign** in its derivative!
- **Trap 5 (Applying L'Hôpital when form is NOT $\frac{0}{0}$ or $\frac{\infty}{\infty}$):** Always verify direct substitution produces $\frac{0}{0}$ or $\frac{\infty}{\infty}$ before differentiating top and bottom.

#### AMUEEE Speed Shortcuts
- **Trig derivative sign rule:** All three "**co-**" functions ($\cos, \cot, \csc$) differentiate with a **negative** sign; the other three ($\sin, \tan, \sec$) are **positive**.
- **Polynomial-limit-at-$\infty$ rule:** For $\lim_{x \to \infty} \frac{P(x)}{Q(x)}$: if $\deg P < \deg Q \implies 0$; if $\deg P > \deg Q \implies \pm\infty$; if equal $\implies$ ratio of leading coefficients!
- **Series substitution for $\frac{0}{0}$ limits near $0$:** Replacing $e^{kx} - 1 \approx kx + \frac{k^2 x^2}{2}$, $\sin x \approx x - \frac{x^3}{6}$, $1 - \cos x \approx \frac{x^2}{2}$ solves AMUEEE parameter limits (like finding $\alpha, \beta$) in 10 seconds without double L'Hôpital!
- **$\log(a + x) - \log(a - x)$ over $x$:** Always equals $\frac{2}{a}$ as $x \to 0$ (since $\frac{1}{a} + \frac{1}{a} = \frac{2}{a}$).
- **Recognize hidden derivatives:** $\lim_{x \to a} \frac{f(x) - f(a)}{x - a}$ is literally $f'(a)$—differentiate once and plug in $a$!

---

### Solved Examples (Topic 4.1)

#### Example 1 (Basic)
**Question:** Evaluate $\lim_{x \to 2} \frac{x^2 - 5x + 6}{x^2 - 4}$.
**Solution:**
- Step 1: Direct substitution gives $\frac{4 - 10 + 6}{4 - 4} = \frac{0}{0}$ (indeterminate).
- Step 2: Factorize: $\frac{(x - 2)(x - 3)}{(x - 2)(x + 2)}$.
- Step 3: Since $x \to 2$ means $x \ne 2$, cancel $(x - 2)$: $\lim_{x \to 2} \frac{x - 3}{x + 2} = \frac{2 - 3}{2 + 2} = -\frac{1}{4}$.
- **Answer:** $-\frac{1}{4}$.

#### Example 2 (Intermediate)
**Question:** Evaluate (i) $\lim_{x \to 0} \frac{\sqrt{1 + x} - 1}{x}$ and (ii) $\lim_{x \to 0} \frac{\sin 5x}{\tan 3x}$.
**Solution:**
- Step 1 (i): Rationalize the numerator: $\frac{(\sqrt{1 + x} - 1)(\sqrt{1 + x} + 1)}{x(\sqrt{1 + x} + 1)} = \frac{x}{x(\sqrt{1 + x} + 1)} = \frac{1}{\sqrt{1 + x} + 1}$. Taking $x \to 0$ gives $\frac{1}{1 + 1} = \frac{1}{2}$.
- Step 2 (ii): Rewrite using standard trig limits: $\frac{\sin 5x}{5x} \cdot \frac{3x}{\tan 3x} \cdot \frac{5}{3} \to 1 \cdot 1 \cdot \frac{5}{3} = \frac{5}{3}$.
- **Answer:** (i) $\frac{1}{2}$; (ii) $\frac{5}{3}$.

#### Example 3 (Intermediate)
**Question:** Differentiate $f(x) = x^2$ from first principles, and find the slope of the tangent to $y = x^2$ at $x = 3$.
**Solution:**
- Step 1: Apply the definition: $f'(x) = \lim_{h \to 0} \frac{(x + h)^2 - x^2}{h} = \lim_{h \to 0} \frac{2xh + h^2}{h}$.
- Step 2: Cancel $h$ (since $h \ne 0$): $f'(x) = \lim_{h \to 0} (2x + h) = 2x$.
- Step 3: Slope of the tangent at $x = 3$ is $f'(3) = 2(3) = 6$.
- **Answer:** $f'(x) = 2x$; tangent slope at $x = 3$ is $6$.

#### Example 4 (Standard)
**Question:** Find the derivative of $y = \frac{\sin x + \cos x}{\sin x - \cos x}$ with respect to $x$.
**Solution:**
- Step 1: Apply the quotient rule with $u = \sin x + \cos x$ and $v = \sin x - \cos x$.
- Step 2: $u' = \cos x - \sin x$ and $v' = \cos x + \sin x$.
- Step 3: Numerator $vu' - uv' = (\sin x - \cos x)(\cos x - \sin x) - (\sin x + \cos x)^2 = -(\sin x - \cos x)^2 - (\sin x + \cos x)^2$.
- Step 4: Expand using $(a - b)^2 + (a + b)^2 = 2(a^2 + b^2)$: numerator $= -2(\sin^2 x + \cos^2 x) = -2$.
- Step 5: Divide by $v^2$: $\frac{dy}{dx} = \frac{-2}{(\sin x - \cos x)^2}$.
- **Answer:** $\frac{-2}{(\sin x - \cos x)^2}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** If $f(x) = \begin{cases} ax + 1, & x \le 3 \\ bx + 3, & x > 3 \end{cases}$ and $\lim_{x \to 3} f(x)$ exists, find the relation between $a$ and $b$. Also evaluate $\lim_{x \to 0} \frac{1 - \cos 4x}{x\sin 2x}$.
**Solution:**
- Step 1 (Part 1): $\text{LHL} = \lim_{x \to 3^-} (ax + 1) = 3a + 1$; $\text{RHL} = \lim_{x \to 3^+} (bx + 3) = 3b + 3$.
- Step 2: For the limit to exist, $3a + 1 = 3b + 3 \implies 3(a - b) = 2 \implies a - b = \frac{2}{3}$.
- Step 3 (Part 2): Use $1 - \cos 4x = 2\sin^2(2x)$: $\lim_{x \to 0} \frac{2\sin^2(2x)}{x\sin 2x} = \lim_{x \to 0} 2 \cdot \frac{\sin 2x}{x} = 2(2) = 4$.
- **Answer:** $a - b = \frac{2}{3}$; limit value $= 4$.

---

### "Try These" (Topic 4.1)

1. **[AMUEEE 2016]** If $\lim_{x \to 0} \frac{\log(3 + x) - \log(3 - x)}{x} = K$, then $K$ is equal to:
   a) $\frac{2}{5}$
   b) $\frac{2}{3}$
   c) $\frac{1}{2}$
   d) $\frac{5}{2}$

2. **[AMUEEE 2017]** Let $f(x) = \begin{cases} 4x - 5, & \text{if } x \le 2 \\ x - \lambda, & \text{if } x > 2 \end{cases}$. If $\lim_{x \to 2} f(x)$ exists, then the value of $\lambda$ is:
   a) $-2$
   b) $-1$
   c) $0$
   d) $1$

3. **[AMUEEE 2015 / 2018]** If $[x]$ denotes the greatest integer $\le x$, then $\lim_{x \to 0} |x|^{[\cos x]}$ is equal to:
   a) $0$
   b) $1$
   c) $-1$
   d) Does not exist

4. **[AMUEEE 2019]** $\lim_{x \to 0} \frac{\cos(\sin x) - 1}{x^2}$ equals:
   a) $1$
   b) $-1$
   c) $\frac{1}{2}$
   d) $-\frac{1}{2}$

5. **[AMUEEE 2025]** If $\lim_{x \to 0} \frac{\log(4 + x) - \log(4 - x)}{x} = K$, then the value of $K$ is:
   a) $0$
   b) $-\frac{1}{2}$
   c) $\frac{1}{2}$
   d) $1$

6. **[Practice Question]** The value of $\lim_{x \to 1} \frac{x^{15} - 1}{x^{10} - 1}$ is:
   a) $\frac{2}{3}$
   b) $\frac{3}{2}$
   c) $1$
   d) $\frac{3}{2}$

7. **[Practice Question]** The value of $\lim_{x \to \infty} \frac{3x^2 - 5x + 1}{6x^2 + 2x - 7}$ is:
   a) $0$
   b) $\frac{1}{2}$
   c) $\frac{1}{2}$
   d) $-\frac{1}{7}$

8. **[Practice Question]** The value of $\lim_{x \to 0} \frac{1 - \cos x}{x^2}$ is:
   a) $0$
   b) $1$
   c) $\frac{1}{2}$
   d) $-\frac{1}{2}$

9. **[Practice Question]** The value of $\lim_{x \to 0} \frac{\sin x^\circ}{x}$ (where $x^\circ$ is in degrees) is:
   a) $1$
   b) $\frac{\pi}{180}$
   c) $\frac{180}{\pi}$
   d) $\frac{\pi}{180}$

10. **[Practice Question]** The derivative of $f(x) = x^3 - 27$ at $x = 2$ is:
    a) $12$
    b) $-15$
    c) $6$
    d) $8$

11. **[Practice Question]** If $y = x^2 \sin x$, then $\frac{dy}{dx}$ is:
    a) $2x\cos x$
    b) $2x\sin x + x^2\cos x$
    c) $2x\sin x + x^2\cos x$
    d) $x^2\cos x - 2x\sin x$

12. **[Practice Question]** The derivative of $\frac{x}{\sin x}$ with respect to $x$ is:
    a) $\frac{\sin x - x\cos x}{\sin^2 x}$
    b) $\frac{x\cos x - \sin x}{\sin^2 x}$
    c) $\frac{\sin x + x\cos x}{\sin^2 x}$
    d) $\sec x$

13. **[Practice Question]** If $y = \sec x + \tan x$, then $\frac{dy}{dx}$ is equal to:
    a) $\sec x(\sec x + \tan x)$
    b) $\tan x(\sec x + \tan x)$
    c) $\sec^2 x - \sec x\tan x$
    d) $\cos x + \sec^2 x$

14. **[Practice Question]** The slope of the tangent to the curve $y = 2x^3 - 5x + 1$ at $x = 1$ is:
    a) $-2$
    b) $1$
    c) $6$
    d) $1$

15. **[Practice Question]** If $s(t) = 5t^2 + 3t + 2$ gives the position (in metres) of a particle at time $t$ (in seconds), then its instantaneous velocity at $t = 2\text{ s}$ is:
    a) $20\text{ m/s}$
    b) $23\text{ m/s}$
    c) $28\text{ m/s}$
    d) $13\text{ m/s}$

#### Answer Key (Topic 4.1)
1. b
2. b
3. b
4. d
5. c
6. d
7. c
8. c
9. d
10. a
11. c
12. a
13. a
14. d
15. b

#### Step-by-Step Solutions (Topic 4.1)
1. **b:** Taking $\log$ as natural logarithm, direct substitution gives $\frac{0}{0}$. By L'Hôpital's rule (or the shortcut $\frac{2}{a}$ with $a = 3$), $K = \lim_{x \to 0} \left(\frac{1}{3 + x} + \frac{1}{3 - x}\right) = \frac{1}{3} + \frac{1}{3} = \frac{2}{3}$.
2. **b:** $\text{LHL} = \lim_{x \to 2^-}(4x - 5) = 3$; $\text{RHL} = \lim_{x \to 2^+}(x - \lambda) = 2 - \lambda$. Setting $\text{LHL} = \text{RHL}$ yields $3 = 2 - \lambda \implies \lambda = -1$.
3. **b:** For $0 < |x| < \frac{\pi}{2}$, we have $0 < \cos x < 1$, so the greatest integer $[\cos x] = 0$. Hence $|x|^{[\cos x]} = |x|^0 = 1$ for all $x$ sufficiently close to $0$ ($x \ne 0$), giving limit $1$.
4. **d:** Using $\cos\theta - 1 = -2\sin^2\left(\frac{\theta}{2}\right)$ with $\theta = \sin x$, we get $\lim_{x \to 0} \frac{-2\sin^2(\frac{1}{2}\sin x)}{(\frac{1}{2}\sin x)^2} \cdot \frac{1}{4}\left(\frac{\sin x}{x}\right)^2 = -2 \cdot 1 \cdot \frac{1}{4} \cdot 1 = -\frac{1}{2}$.
5. **c:** Using natural log, $\lim_{x \to 0} \frac{\log(4 + x) - \log(4 - x)}{x} = \lim_{x \to 0}\left(\frac{1}{4 + x} + \frac{1}{4 - x}\right) = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}$.
6. **d:** Divide numerator and denominator by $(x - 1)$: $\frac{(x^{15} - 1)/(x - 1)}{(x^{10} - 1)/(x - 1)} \to \frac{15(1)^{14}}{10(1)^9} = \frac{15}{10} = \frac{3}{2}$.
7. **c:** Divide top and bottom by $x^2$: $\lim_{x \to \infty} \frac{3 - \frac{5}{x} + \frac{1}{x^2}}{6 + \frac{2}{x} - \frac{7}{x^2}} = \frac{3}{6} = \frac{1}{2}$.
8. **c:** $1 - \cos x = 2\sin^2\left(\frac{x}{2}\right)$, so $\lim_{x \to 0} 2\left(\frac{\sin(x/2)}{x/2}\right)^2 \cdot \frac{1}{4} = \frac{1}{2}$.
9. **d:** Convert degrees to radians: $x^\circ = \frac{\pi x}{180}$. Then $\lim_{x \to 0} \frac{\sin(\pi x/180)}{\pi x/180} \cdot \frac{\pi}{180} = \frac{\pi}{180}$.
10. **a:** $f'(x) = 3x^2$, so $f'(2) = 3(4) = 12$.
11. **c:** Product rule: $\frac{d}{dx}(x^2)\sin x + x^2\frac{d}{dx}(\sin x) = 2x\sin x + x^2\cos x$.
12. **a:** Quotient rule ($u = x, v = \sin x$): $\frac{\sin x(1) - x\cos x}{\sin^2 x} = \frac{\sin x - x\cos x}{\sin^2 x}$.
13. **a:** $(\sec x + \tan x)' = \sec x\tan x + \sec^2 x = \sec x(\sec x + \tan x)$.
14. **d:** $\frac{dy}{dx} = 6x^2 - 5$. At $x = 1$, slope $= 6(1) - 5 = 1$.
15. **b:** Instantaneous velocity $v(t) = s'(t) = 10t + 3$. At $t = 2$, $v(2) = 10(2) + 3 = 23\text{ m/s}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** $\lim_{n \to \infty} \frac{(n!)^{1/n}}{n}$ equals:
   a) $e$
   b) $e^{-1}$
   c) $1$
   d) None of these

2. **[AMUEEE 2015]** If $\lim_{x \to a} \frac{a^x - x^a}{x^x - a^a} = -1$ ($a > 0$), then $a$ is equal to:
   a) $0$
   b) $e$
   c) $2$
   d) None of the above

3. **[AMUEEE Pattern Practice]** The value of $\lim_{x \to 0} \frac{\tan x - \sin x}{x^3}$ is:
    a) $\frac{1}{2}$
    b) $1$
    c) $\frac{1}{3}$
    d) $0$

4. **[AMUEEE 2020]** The value of $\lim_{x \to 0} \frac{\int_0^{x^2} \sec^2 t\,dt}{x\sin x}$ is:
   a) $0$
   b) $3$
   c) $2$
   d) $1$

5. **[AMUEEE 2020]** $\lim_{x \to \infty} \frac{\cot^{-1}(\sqrt{x + 1} - \sqrt{x})}{\sec^{-1}\left\{\left(\frac{2x + 1}{x - 1}\right)^x\right\}}$ is equal to:
   a) $1$
   b) $0$
   c) $\frac{\pi}{2}$
   d) Non-existent

6. **[AMUEEE 2021]** If $\lim_{x \to 0} \frac{\alpha x - (e^{4x} - 1)}{\alpha x(e^{4x} - 1)} = \beta$ exists finitely, then $2(\alpha + \beta)$ equals:
   a) $-1$
   b) $-7$
   c) $1$
   d) $7$

7. **[AMUEEE 2023]** $\lim_{n \to \infty} \left(\cos\frac{x}{2}\cos\frac{x}{2^2}\cos\frac{x}{2^3}\cdot s\cos\frac{x}{2^n}\right)$ is equal to:
   a) $\frac{\cos x}{x}$
   b) $\frac{\tan x}{x}$
   c) $\frac{x}{\cos x}$
   d) $\frac{\sin x}{x}$

8. **[AMUEEE Pattern Practice]** The value of $\lim_{x \to 0} \frac{e^{3x} - 1}{x}$ is:
   a) $1$
   b) $3$
   c) $3$
   d) $0$

9. **[AMUEEE Pattern Practice]** The value of $\lim_{x \to 0} \frac{a^x - b^x}{x}$ ($a, b > 0$) is:
   a) $\ln(ab)$
   b) $\ln\left(\frac{a}{b}\right)$
   c) $\ln\left(\frac{a}{b}\right)$
   d) $\ln\left(\frac{b}{a}\right)$

10. **[AMUEEE Pattern Practice]** The value of $\lim_{x \to 0} \frac{\tan 2x - x}{3x - \sin x}$ is:
    a) $\frac{1}{2}$
    b) $1$
    c) $\frac{2}{3}$
    d) $-\frac{1}{2}$

11. **[AMUEEE Pattern Practice]** The value of $\lim_{x \to \infty} \left(\frac{x + 3}{x - 1}\right)^x$ is:
    a) $e^2$
    b) $e^3$
    c) $e^4$
    d) $e$

12. **[AMUEEE Pattern Practice]** The value of $\lim_{x \to 0} \frac{\sqrt{1 + 2x} - \sqrt{1 - 2x}}{x}$ is:
    a) $1$
    b) $2$
    c) $2$
    d) $0$

13. **[AMUEEE Pattern Practice]** If $f(x) = \begin{cases} k x^2, & x \le 2 \\ 3x + 2, & x > 2 \end{cases}$ and $\lim_{x \to 2} f(x)$ exists, then $k$ equals:
    a) $2$
    b) $1$
    c) $4$
    d) $-2$

14. **[AMUEEE Pattern Practice]** If $f(x) = \frac{|x - 3|}{x - 3}$ for $x \ne 3$, then $\lim_{x \to 3} f(x)$ is:
    a) $1$
    b) $-1$
    c) $0$
    d) Does not exist

15. **[AMUEEE Pattern Practice]** The value of $\lim_{x \to 0} \frac{\sin x - x}{x^3}$ is:
    a) $\frac{1}{6}$
    b) $-\frac{1}{6}$
    c) $-\frac{1}{3}$
    d) $0$

16. **[AMUEEE Pattern Practice]** The derivative of $f(x) = \frac{1}{x}$ from first principles is:
    a) $\frac{1}{x^2}$
    b) $-\frac{1}{x^2}$
    c) $-\frac{1}{x^2}$
    d) $-\frac{2}{x^3}$

17. **[AMUEEE Pattern Practice]** If $y = \frac{x + \cos x}{\tan x}$, then $\frac{dy}{dx}$ is:
    a) $\frac{(1 - \sin x)\tan x - (x + \cos x)\sec^2 x}{\tan^2 x}$
    b) $\frac{(1 + \sin x)\tan x - (x + \cos x)\sec^2 x}{\tan^2 x}$
    c) $\frac{(x + \cos x)\sec^2 x - (1 - \sin x)\tan x}{\tan^2 x}$
    d) $\frac{1 - \sin x}{\sec^2 x}$

18. **[AMUEEE Pattern Practice]** If $f(x) = x^{100}/100 + x^{99}/99 + \cdot s + x^2/2 + x + 1$, then $f'(1)$ equals:
    a) $99$
    b) $100$
    c) $100$
    d) $5050$

19. **[AMUEEE Pattern Practice]** If $y = (ax + b)(cx + d)$, then $\frac{dy}{dx}$ equals:
    a) $ac$
    b) $2acx + ad + bc$
    c) $2acx + ab + cd$
    d) $2acx + ad + bc$

20. **[AMUEEE Pattern Practice]** The derivative of $y = \sin x \cos x$ with respect to $x$ is:
    a) $\cos 2x$
    b) $\sin 2x$
    c) $-\cos 2x$
    d) $\cos 2x$

21. **[Practice Question]** Evaluate $\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$:
    a) $3$
    b) $6$
    c) $0$
    d) $6$

22. **[Practice Question]** Evaluate $\lim_{x \to 0} \frac{(x + 1)^5 - 1}{x}$:
    a) $1$
    b) $4$
    c) $5$
    d) $0$

23. **[Practice Question]** Evaluate $\lim_{x \to \pi} \frac{\sin(\pi - x)}{\pi(\pi - x)}$:
    a) $\pi$
    b) $\frac{1}{\pi}$
    c) $1$
    d) $-\frac{1}{\pi}$

24. **[Practice Question]** Evaluate $\lim_{x \to 0} \frac{x\cos x + \sin x}{x}$:
    a) $0$
    b) $1$
    c) $2$
    d) $-1$

25. **[Practice Question]** Evaluate $\lim_{x \to 2} \frac{x^3 - 8}{x^2 - 4}$:
    a) $2$
    b) $3$
    c) $4$
    d) $3$

26. **[Practice Question]** Evaluate $\lim_{x \to 0} \frac{\sin 4x}{\sin 2x}$:
    a) $\frac{1}{2}$
    b) $1$
    c) $2$
    d) $4$

27. **[Practice Question]** Evaluate $\lim_{x \to 0} \frac{\cos 2x - 1}{\cos x - 1}$:
    a) $2$
    b) $4$
    c) $\frac{1}{2}$
    d) $4$

28. **[Practice Question]** Evaluate $\lim_{x \to 0} \frac{\ln(1 + 5x)}{x}$:
    a) $1$
    b) $5$
    c) $\frac{1}{5}$
    d) $0$

29. **[Practice Question]** Evaluate $\lim_{x \to \infty} \frac{4x + 7}{2x^2 - 3x + 1}$:
    a) $2$
    b) $0$
    c) $7$
    d) $\infty$

30. **[Practice Question]** Evaluate $\lim_{x \to 0} \frac{\sqrt{4 + x} - 2}{x}$:
    a) $\frac{1}{2}$
    b) $\frac{1}{4}$
    c) $4$
    d) $2$

31. **[Practice Question]** The derivative of $f(x) = 4x^5 - 3x^2 + 7x - 9$ with respect to $x$ is:
    a) $20x^4 - 6x + 7$
    b) $20x^5 - 6x + 7$
    c) $4x^4 - 3x + 7$
    d) $20x^4 + 6x - 7$

32. **[Practice Question]** The derivative of $f(x) = \sqrt{x} + \frac{1}{\sqrt{x}}$ at $x = 1$ is:
    a) $1$
    b) $0$
    c) $2$
    d) $-1$

33. **[Practice Question]** The derivative of $y = \cot x - 3\csc x$ is:
    a) $-\csc^2 x + 3\csc x\cot x$
    b) $\csc^2 x - 3\csc x\cot x$
    c) $-\csc^2 x - 3\csc x\cot x$
    d) $\csc^2 x + 3\csc x\cot x$

34. **[Practice Question]** The derivative of $y = x^3 \cos x$ with respect to $x$ is:
    a) $3x^2\cos x - x^3\sin x$
    b) $3x^2\cos x + x^3\sin x$
    c) $-3x^2\sin x$
    d) $x^3\sin x - 3x^2\cos x$

35. **[Practice Question]** The derivative of $y = \frac{x^2 + 1}{x - 1}$ at $x = 2$ is:
    a) $3$
    b) $-1$
    c) $4$
    d) $5$

36. **[Practice Question]** The rate of change of the area of a circle $A = \pi r^2$ with respect to its radius $r$ when $r = 5\text{ cm}$ is:
    a) $5\pi\text{ cm}^2/\text{cm}$
    b) $10\pi\text{ cm}^2/\text{cm}$
    c) $25\pi\text{ cm}^2/\text{cm}$
    d) $2\pi\text{ cm}^2/\text{cm}$

37. **[Practice Question]** The derivative of $f(x) = 2\sin x - 5\cos x$ at $x = 0$ is:
    a) $2$
    b) $-5$
    c) $5$
    d) $-2$

38. **[Practice Question]** Evaluate $\lim_{x \to 0} \frac{1 - \cos 6x}{x^2}$:
    a) $6$
    b) $12$
    c) $18$
    d) $36$

39. **[Practice Question]** If $f(x) = x\tan x$, then $f'\left(\frac{\pi}{4}\right)$ equals:
    a) $1 + \frac{\pi}{2}$
    b) $1 + \frac{\pi}{4}$
    c) $\frac{\pi}{2}$
    d) $2 + \frac{\pi}{4}$

40. **[Practice Question]** Evaluate $\lim_{x \to 5} \frac{x - 5}{x^2 - 25}$:
    a) $10$
    b) $\frac{1}{10}$
    c) $-\frac{1}{10}$
    d) $0$

### Answer Key (Unit-End Practice Set)
1. b
2. d
3. a
4. d
5. a
6. d
7. d
8. c
9. c
10. a
11. c
12. c
13. a
14. d
15. b
16. c
17. a
18. c
19. d
20. d
21. d
22. c
23. b
24. c
25. d
26. c
27. d
28. b
29. b
30. b
31. a
32. b
33. a
34. a
35. b
36. b
37. a
38. c
39. a
40. b

### Detailed Explanations (Unit-End Practice Set)
1. **b:** Let $L = \lim_{n \to \infty} \frac{(n!)^{1/n}}{n}$. Taking natural log gives $\ln L = \lim_{n \to \infty} \frac{1}{n}\sum_{k=1}^n \ln\left(\frac{k}{n}\right) = \int_0^1 \ln x\,dx = [x\ln x - x]_0^1 = -1$. Hence $L = e^{-1}$.
2. **d:** Direct substitution at $x = a$ gives $\frac{0}{0}$. By L'Hôpital's rule: $\lim_{x \to a} \frac{a^x\ln a - a x^{a - 1}}{x^x(1 + \ln x)} = \frac{a^a(\ln a - 1)}{a^a(\ln a + 1)} = -1$. Solving gives $\ln a - 1 = -\ln a - 1 \implies 2\ln a = 0 \implies a = 1$. Since $1$ is not listed among (a)–(c), the answer is (d) None of the above.
3. **a:** Factor $\tan x - \sin x = \sin x\left(\frac{1}{\cos x} - 1\right) = \frac{\sin x(1 - \cos x)}{\cos x}$. Dividing by $x^3$ gives $\frac{\sin x}{x} \cdot \frac{1 - \cos x}{x^2} \cdot \frac{1}{\cos x} \to 1 \cdot \frac{1}{2} \cdot 1 = \frac{1}{2}$.
4. **d:** Evaluating the integral gives $\int_0^{x^2} \sec^2 t\,dt = [\tan t]_0^{x^2} = \tan(x^2)$. Thus $\lim_{x \to 0} \frac{\tan(x^2)}{x\sin x} = \lim_{x \to 0} \frac{\tan(x^2)}{x^2} \cdot \frac{x}{\sin x} = 1 \cdot 1 = 1$.
5. **a:** As $x \to \infty$, $\sqrt{x + 1} - \sqrt{x} = \frac{1}{\sqrt{x + 1} + \sqrt{x}} \to 0^+$, so numerator $\to \cot^{-1}(0^+) = \frac{\pi}{2}$. In the denominator, $\frac{2x + 1}{x - 1} \to 2 > 1$, so $\left(\frac{2x + 1}{x - 1}\right)^x \to \infty$, giving $\sec^{-1}(\infty) = \frac{\pi}{2}$. Ratio $= \frac{\pi/2}{\pi/2} = 1$.
6. **d:** Expand $e^{4x} - 1 = 4x + 8x^2 + O(x^3)$. Numerator becomes $(\alpha - 4)x - 8x^2 + O(x^3)$ and denominator is $4\alpha x^2 + O(x^3)$. For a finite limit, the $x$-coefficient must vanish: $\alpha = 4$. Then $\beta = \frac{-8}{4(4)} = -\frac{1}{2}$, so $2(\alpha + \beta) = 2\left(4 - \frac{1}{2}\right) = 7$.
7. **d:** Multiply numerator and denominator of $P_n = \prod_{k=1}^n \cos\left(\frac{x}{2^k}\right)$ by $2^n \sin\left(\frac{x}{2^n}\right)$ and apply $2\sin\theta\cos\theta = \sin 2\theta$ repeatedly to collapse the numerator to $\sin x$. Thus $P_n = \frac{\sin x}{x} \cdot \frac{x/2^n}{\sin(x/2^n)} \to \frac{\sin x}{x}$ as $n \to \infty$ (and equals $1$ at $x = 0$). *(Note: Original 2023 scan misprinted $\lim_{x \to \infty}$ for $\lim_{n \to \infty}$ and "tax x" for $\tan x$.)*
8. **c:** Write $\lim_{x \to 0} \frac{e^{3x} - 1}{3x} \cdot 3 = 1 \cdot 3 = 3$.
9. **c:** Split as $\lim_{x \to 0} \left(\frac{a^x - 1}{x} - \frac{b^x - 1}{x}\right) = \ln a - \ln b = \ln\left(\frac{a}{b}\right)$.
10. **a:** Divide top and bottom by $x$: $\lim_{x \to 0} \frac{2\frac{\tan 2x}{2x} - 1}{3 - \frac{\sin x}{x}} = \frac{2(1) - 1}{3 - 1} = \frac{1}{2}$.
11. **c:** This is a $1^\infty$ form with $f(x) - 1 = \frac{4}{x - 1}$ and $g(x) = x$. Exponent $= \lim_{x \to \infty} \frac{4x}{x - 1} = 4$, so limit $= e^4$.
12. **c:** Rationalize: $\lim_{x \to 0} \frac{(1 + 2x) - (1 - 2x)}{x(\sqrt{1 + 2x} + \sqrt{1 - 2x})} = \lim_{x \to 0} \frac{4}{\sqrt{1 + 2x} + \sqrt{1 - 2x}} = \frac{4}{2} = 2$.
13. **a:** $\text{LHL} = k(2)^2 = 4k$ and $\text{RHL} = 3(2) + 2 = 8$. Equating gives $4k = 8 \implies k = 2$.
14. **d:** $\text{RHL} = \lim_{x \to 3^+} \frac{x - 3}{x - 3} = +1$ and $\text{LHL} = \lim_{x \to 3^-} \frac{-(x - 3)}{x - 3} = -1$. Since $\text{LHL} \ne \text{RHL}$, the limit does not exist.
15. **b:** Using $\sin x = x - \frac{x^3}{6} + \cdot s$, we get $\lim_{x \to 0} \frac{-x^3/6 + \cdot s}{x^3} = -\frac{1}{6}$.
16. **c:** $f'(x) = \lim_{h \to 0} \frac{\frac{1}{x + h} - \frac{1}{x}}{h} = \lim_{h \to 0} \frac{-h}{h x(x + h)} = -\frac{1}{x^2}$.
17. **a:** Quotient rule with $u = x + \cos x$ ($u' = 1 - \sin x$) and $v = \tan x$ ($v' = \sec^2 x$) gives $\frac{(1 - \sin x)\tan x - (x + \cos x)\sec^2 x}{\tan^2 x}$.
18. **c:** Differentiating term by term gives $f'(x) = x^{99} + x^{98} + \cdot s + x + 1 + 0$ (there are $100$ terms, from $x^0$ to $x^{99}$, since the constant term $1$ differentiates to $0$). Therefore $f'(1) = 1 + 1 + \cdot s + 1 = 100$.
19. **d:** Expand $y = acx^2 + (ad + bc)x + bd$, then differentiate: $\frac{dy}{dx} = 2acx + ad + bc$.
20. **d:** Product rule: $\cos x\cos x + \sin x(-\sin x) = \cos^2 x - \sin^2 x = \cos 2x$.
21. **d:** $\lim_{x \to 3} \frac{(x - 3)(x + 3)}{x - 3} = \lim_{x \to 3} (x + 3) = 6$.
22. **c:** Put $t = x + 1$. As $x \to 0$, $t \to 1$: $\lim_{t \to 1} \frac{t^5 - 1}{t - 1} = 5(1)^4 = 5$.
23. **b:** Put $u = \pi - x$. As $x \to \pi$, $u \to 0$: $\lim_{u \to 0} \frac{1}{\pi}\cdot\frac{\sin u}{u} = \frac{1}{\pi}$.
24. **c:** Split: $\lim_{x \to 0}\left(\cos x + \frac{\sin x}{x}\right) = 1 + 1 = 2$.
25. **d:** Factorize: $\lim_{x \to 2} \frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} = \frac{4 + 4 + 4}{4} = 3$.
26. **c:** $\lim_{x \to 0} \frac{\sin 4x}{4x}\cdot\frac{2x}{\sin 2x}\cdot\frac{4}{2} = 1 \cdot 1 \cdot 2 = 2$.
27. **d:** $\frac{\cos 2x - 1}{\cos x - 1} = \frac{-2\sin^2 x}{-2\sin^2(x/2)} = \frac{4\sin^2(x/2)\cos^2(x/2)}{\sin^2(x/2)} = 4\cos^2(x/2) \to 4$.
28. **b:** $\lim_{x \to 0} \frac{\ln(1 + 5x)}{5x} \cdot 5 = 5$.
29. **b:** Degree of numerator ($1$) is less than degree of denominator ($2$), so limit as $x \to \infty$ is $0$.
30. **b:** Rationalize: $\lim_{x \to 0} \frac{(4 + x) - 4}{x(\sqrt{4 + x} + 2)} = \frac{1}{2 + 2} = \frac{1}{4}$.
31. **a:** Power rule term by term: $20x^4 - 6x + 7$.
32. **b:** $f(x) = x^{1/2} + x^{-1/2} \implies f'(x) = \frac{1}{2}x^{-1/2} - \frac{1}{2}x^{-3/2}$. At $x = 1$: $\frac{1}{2} - \frac{1}{2} = 0$.
33. **a:** $(\cot x)' = -\csc^2 x$ and $(\csc x)' = -\csc x\cot x$, so $(\cot x - 3\csc x)' = -\csc^2 x + 3\csc x\cot x$.
34. **a:** Product rule: $3x^2\cos x + x^3(-\sin x) = 3x^2\cos x - x^3\sin x$.
35. **b:** Quotient rule: $y' = \frac{(x - 1)(2x) - (x^2 + 1)(1)}{(x - 1)^2}$. At $x = 2$: $\frac{1(4) - 5(1)}{1^2} = -1$.
36. **b:** $\frac{dA}{dr} = 2\pi r$. At $r = 5\text{ cm}$, rate $= 10\pi\text{ cm}^2/\text{cm}$.
37. **a:** $f'(x) = 2\cos x + 5\sin x$. At $x = 0$, $f'(0) = 2(1) + 5(0) = 2$.
38. **c:** Shortcut $\frac{k^2}{2}$ with $k = 6$ gives $\frac{36}{2} = 18$.
39. **a:** $f'(x) = \tan x + x\sec^2 x$. At $x = \frac{\pi}{4}$, $\tan\frac{\pi}{4} = 1$ and $\sec^2\frac{\pi}{4} = 2$, so $f'\left(\frac{\pi}{4}\right) = 1 + \frac{\pi}{4}(2) = 1 + \frac{\pi}{2}$.
40. **b:** $\lim_{x \to 5} \frac{x - 5}{(x - 5)(x + 5)} = \lim_{x \to 5} \frac{1}{x + 5} = \frac{1}{10}$.
