# Unit 7: Limit, Continuity and Differentiability (Sequence 09 of 14 — Official Unit 07)

*(Prerequisite Bridge: Everything in this unit is built directly from Class 10 Mathematics — polynomials, factoring, fractions, basic graphs, straight-line slopes, and $\sin, \cos, \tan$ — with zero prior Class 11 or Class 12 calculus assumed. Any new tool, such as radians, logarithms, modulus, or the greatest integer function, is explained from scratch right where it is needed.)*

## Complete List of JEE Main Topics in Unit 7

- Real-valued functions and algebra of functions
- Polynomial, rational, trigonometric, logarithmic and exponential functions; inverse functions
- Graphs of simple functions
- Limits, continuity and differentiability
- Differentiation of the sum, difference, product and quotient of two functions
- Differentiation of trigonometric, inverse trigonometric, logarithmic, exponential, composite and implicit functions
- Derivatives of order up to two
- Applications of derivatives: Rate of change of quantities
- Monotonic — increasing and decreasing functions
- Maxima and minima of functions of one variable

*(Note: For a smooth transition from Class 10 Mathematics with zero prior Class 11/12 background, these official syllabus items are organized into 5 progressive topics: Topic 7.1 through Topic 7.5.)*

---

## Topic 7.1: Real-Valued Functions, Algebra of Functions & Graphs of Simple Functions (Polynomial, Rational, Trig, Log, Exp, Modulus, GIF)

### Full Detailed Explanation

#### Everyday Intuition
Think of a **real-valued function** like a digital juice machine with clear rules written on the side:
- You drop a real number $x$ into the input slot (the allowed inputs form the **domain**).
- The machine follows one fixed recipe — never giving two conflicting outputs for the same input — and spits out exactly one real number $y = f(x)$ (the collection of all outputs you actually get is the **range**).
- If you drop an illegal number (like asking $\frac{1}{x}$ to divide by $0$, or asking $\sqrt{x}$ for the real square root of $-4$), the machine flashes an error and refuses that input.

And what is a **graph**? It is simply a photograph of every valid `(input, output)` pair $(x, f(x))$ plotted on the Class 10 Cartesian $xy$-plane. Once you recognize the shapes of 7–8 standard graphs (lines, parabolas, hyperbolas, waves, V-shapes, staircases, exponential ramps, and log curves), calculus becomes visual and remarkably easy!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 270" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Core Graphs: Modulus, Greatest Integer Function, Exponential and Logarithm" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="258" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Four Essential Function Graphs You Must Recognize Instantly</text>

  <!-- Panel 1: |x| -->
  <rect x="20" y="42" width="142" height="196" rx="7" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1"/>
  <text x="91" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Modulus: y = |x|</text>
  <line x1="34" y1="168" x2="148" y2="168" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="91" y1="74" x2="91" y2="196" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <polyline points="42,119 91,168 140,119" fill="none" stroke="#2563EB" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="91" cy="168" r="3" fill="#2563EB"/>
  <text x="91" y="213" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">D = ℝ, R = [0, ∞)</text>
  <text x="91" y="227" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#DC2626">Sharp V-corner at x = 0</text>

  <!-- Panel 2: [x] -->
  <rect x="172" y="42" width="142" height="196" rx="7" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1"/>
  <text x="243" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Step / GIF: y = [x]</text>
  <line x1="186" y1="145" x2="300" y2="145" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="243" y1="74" x2="243" y2="196" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="199" y1="183" x2="221" y2="183" stroke="#0F9D58" stroke-width="2.4"/>
  <circle cx="199" cy="183" r="2.8" fill="#0F9D58"/>
  <circle cx="221" cy="183" r="2.8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <line x1="221" y1="164" x2="243" y2="164" stroke="#0F9D58" stroke-width="2.4"/>
  <circle cx="221" cy="164" r="2.8" fill="#0F9D58"/>
  <circle cx="243" cy="164" r="2.8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <line x1="243" y1="145" x2="265" y2="145" stroke="#0F9D58" stroke-width="2.4"/>
  <circle cx="243" cy="145" r="2.8" fill="#0F9D58"/>
  <circle cx="265" cy="145" r="2.8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <line x1="265" y1="126" x2="287" y2="126" stroke="#0F9D58" stroke-width="2.4"/>
  <circle cx="265" cy="126" r="2.8" fill="#0F9D58"/>
  <circle cx="287" cy="126" r="2.8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <line x1="287" y1="107" x2="302" y2="107" stroke="#0F9D58" stroke-width="2.4"/>
  <circle cx="287" cy="107" r="2.8" fill="#0F9D58"/>
  <text x="243" y="213" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">D = ℝ, R = ℤ</text>
  <text x="243" y="227" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#DC2626">Jumps at every integer</text>

  <!-- Panel 3: e^x and ln x mirror -->
  <rect x="324" y="42" width="146" height="196" rx="7" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1"/>
  <text x="397" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Inverse Mirror: eˣ &amp; ln x</text>
  <line x1="338" y1="150" x2="458" y2="150" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="382" y1="74" x2="382" y2="196" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="344" y1="188" x2="448" y2="84" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <path d="M 342 146 Q 372 144 382 132 Q 395 116 406 80" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <path d="M 386 190 Q 388 160 400 150 Q 416 137 452 126" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="382" cy="132" r="2.7" fill="#DC2626"/>
  <circle cx="400" cy="150" r="2.7" fill="#2563EB"/>
  <text x="424" y="92" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">eˣ</text>
  <text x="444" y="139" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">ln x</text>
  <text x="440" y="79" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">y=x</text>
  <text x="397" y="213" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">eˣ hits (0,1); ln x hits (1,0)</text>
  <text x="397" y="227" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#0F9D58">Mirror across line y = x</text>

  <!-- Panel 4: sin x and 1/x -->
  <rect x="480" y="42" width="140" height="196" rx="7" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1"/>
  <text x="550" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">Wave: y = sin x</text>
  <line x1="490" y1="138" x2="610" y2="138" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="516" y1="78" x2="516" y2="196" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="492" y1="104" x2="608" y2="104" stroke="#64748B" stroke-opacity="0.35" stroke-dasharray="3 3"/>
  <line x1="492" y1="172" x2="608" y2="172" stroke="#64748B" stroke-opacity="0.35" stroke-dasharray="3 3"/>
  <path d="M 492 162 Q 504 176 516 138 Q 528 100 540 104 Q 552 108 564 138 Q 576 168 588 172 Q 600 176 610 144" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="509" y="102" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">1</text>
  <text x="505" y="177" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">−1</text>
  <text x="564" y="152" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">π</text>
  <text x="604" y="132" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">2π</text>
  <text x="550" y="213" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">D = ℝ, R = [−1, 1]</text>
  <text x="550" y="227" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#0F9D58">Smooth wave, period 2π</text>

  <text x="320" y="255" font-family="system-ui,sans-serif" font-size="10.2" text-anchor="middle" fill="#64748B">Filled dot (●) = point included in graph · Open circle (○) = point excluded (hole)</text>
</svg>

1. **Real-Valued Functions & How to Find Domain Quickly:**
   - A function $f : D \to \mathbb{R}$ is called **real-valued** if every output $f(x)$ is a real number, and a **real function** if both input $x$ and output $f(x)$ are real numbers.
   - To find the **domain** (all valid real inputs), guard against just three illegal moves:
     - **Denominator $\neq 0$:** For $\frac{p(x)}{q(x)}$, enforce $q(x) \neq 0$.
     - **Even root $\ge 0$:** For $\sqrt{g(x)}$, enforce $g(x) \ge 0$. (Odd roots like $\sqrt[3]{x}$ allow all real numbers!)
     - **Logarithm argument $> 0$:** For $\log_b(g(x))$, enforce $g(x) > 0$, base $b > 0$, and $b \neq 1$.
   - If several restrictions appear together, take their **intersection** (only those $x$ that satisfy ALL rules simultaneously).

2. **Algebra of Functions (Combining Two Machines):**
   Let $f$ have domain $D_1$ and $g$ have domain $D_2$, and let $c \in \mathbb{R}$ be a constant:
   - **Sum:** $(f + g)(x) = f(x) + g(x)$, domain $D_1 \cap D_2$.
   - **Difference:** $(f - g)(x) = f(x) - g(x)$, domain $D_1 \cap D_2$.
   - **Scalar multiple:** $(cf)(x) = c \cdot f(x)$, domain $D_1$.
   - **Product:** $(fg)(x) = f(x)g(x)$, domain $D_1 \cap D_2$.
   - **Quotient:** $\left(\frac{f}{g}\right)(x) = \frac{f(x)}{g(x)}$, domain $(D_1 \cap D_2) - \{x : g(x) = 0\}$.
   - **Composition ($f \circ g$):** $(f \circ g)(x) = f(g(x))$ (feed $x$ into $g$ first, then feed $g(x)$ into $f$). You also have $\min\{f(x), g(x)\}$ and $\max\{f(x), g(x)\}$, which pick the smaller or larger output at each $x$.

3. **Essential Families of Functions & Their Graphs:**
   - **Polynomial functions:** $p(x) = a_n x^n + \dots + a_1 x + a_0$. Domain $\mathbb{R}$, smooth everywhere with no breaks or corners. Constant $y=c$ is horizontal; linear $y=mx+c$ is a straight line with slope $m$; quadratic $y=ax^2+bx+c$ is a U-shaped parabola (opens up if $a>0$, down if $a<0$); cubic $y=x^3$ rises smoothly from $-\infty$ to $+\infty$.
   - **Rational functions:** $f(x) = \frac{p(x)}{q(x)}$. Domain $\mathbb{R} - \{x : q(x)=0\}$. Simplest example: $y = \frac{1}{x}$ (rectangular hyperbola in Quadrants I and III, blowing up to $\pm\infty$ at $x=0$, flattening to $0$ as $x \to \pm\infty$).
   - **Trigonometric functions (in radians!):** Always use **radians** in calculus! Remember $\pi\text{ rad} = 180^\circ$ (so $90^\circ = \frac{\pi}{2}$, $60^\circ = \frac{\pi}{3}$, $45^\circ = \frac{\pi}{4}$, $30^\circ = \frac{\pi}{6}$).
     - $\sin x$: Domain $\mathbb{R}$, Range $[-1, 1]$, period $2\pi$, passes through $(0, 0)$, odd ($\sin(-x) = -\sin x$).
     - $\cos x$: Domain $\mathbb{R}$, Range $[-1, 1]$, period $2\pi$, passes through $(0, 1)$, even ($\cos(-x) = \cos x$).
     - $\tan x = \frac{\sin x}{\cos x}$: Domain $\mathbb{R} - \{(2n+1)\frac{\pi}{2} : n \in \mathbb{Z}\}$, Range $\mathbb{R}$, period $\pi$, vertical blow-up lines at odd multiples of $\frac{\pi}{2}$.
   - **Exponential function $y = a^x$ ($a > 0, a \neq 1$):** Domain $\mathbb{R}$, Range $(0, \infty)$ (ALWAYS strictly positive!). Crosses $(0, 1)$. If $a > 1$ (especially the magic number $e \approx 2.71828$, giving $y = e^x$), it strictly increases from $0$ (at $-\infty$) to $+\infty$ (at $+\infty$). If $0 < a < 1$, it strictly decreases from $+\infty$ to $0$.
   - **Logarithmic function $y = \log_a x$ ($a > 0, a \neq 1$):** Just the **inverse question** of exponent: $y = \log_a x \iff a^y = x$. In calculus, $\log_e x$ (written $\ln x$) is the **natural logarithm**. Domain $(0, \infty)$, Range $\mathbb{R}$, crosses $(1, 0)$. For $a > 1$: negative on $(0, 1)$, zero at $x = 1$, positive on $(1, \infty)$, strictly increasing.
   - **Modulus (Absolute Value) function $y = |x|$:** Measures distance from $0$ on the number line:
     $$|x| = \begin{cases} x, & x \ge 0 \\ -x, & x < 0 \end{cases}$$
     Domain $\mathbb{R}$, Range $[0, \infty)$. V-shaped graph with a sharp corner at $(0, 0)$. More generally, $|x - a|$ shifts the corner to $x = a$. Note $|x| = \sqrt{x^2}$, and $|x - y|$ is the distance between $x$ and $y$.
   - **Greatest Integer Function (Step/Floor Function) $y = [x]$ (also written $\lfloor x \rfloor$):** Gives the greatest integer **less than or equal to** $x$ (always round **down/left** on the number line!).
     - Examples: $[2.9] = 2$, $[3] = 3$, $[0.1] = 0$, $[-0.1] = -1$, $[-2.3] = -3$!
     - Domain $\mathbb{R}$, Range $\mathbb{Z}$. Staircase graph with flat horizontal pieces on $[n, n+1)$ jumping up by $1$ at every integer $n$.
     - **Fractional part function:** $\{x\} = x - [x]$. Always lies in $[0, 1)$, repeats every $1$ unit, and equals $0$ at every integer. Example: $\{-0.3\} = -0.3 - (-1) = 0.7$.
   - **Signum function:** $\text{sgn}(x) = \frac{|x|}{x}$ for $x \neq 0$ and $0$ for $x = 0$ (equals $+1$ for $x>0$, $0$ for $x=0$, $-1$ for $x<0$).

4. **Inverse Functions (Undoing the Machine):**
   - A function $f$ has an **inverse** $f^{-1}$ only if it is **one-one** (different inputs never give the same output — passes the horizontal line test) and **onto** its codomain.
   - Rule: $y = f(x) \iff x = f^{-1}(y)$, so $(f^{-1} \circ f)(x) = x$ and $(f \circ f^{-1})(y) = y$.
   - Graphically, $y = f^{-1}(x)$ is the **exact mirror image** of $y = f(x)$ across the line $y = x$.
   - Key inverse pairs: $e^x \leftrightarrow \ln x$, $x^3 \leftrightarrow x^{1/3}$, and (on restricted one-one intervals) $\sin^{-1} x \in [-\frac{\pi}{2}, \frac{\pi}{2}]$, $\cos^{-1} x \in [0, \pi]$, $\tan^{-1} x \in (-\frac{\pi}{2}, \frac{\pi}{2})$ with domain $[-1, 1]$ for $\sin^{-1}, \cos^{-1}$ and $\mathbb{R}$ for $\tan^{-1}$.

#### Formulas, Symbols & Conditions
- Domain intersection rule: $D_{f\pm g} = D_{fg} = D_f \cap D_g$; $D_{f/g} = (D_f \cap D_g) - \{x : g(x)=0\}$.
- Logarithm laws (for $x, y > 0$ and base $a, b > 0, \neq 1$):
$$\log_a(xy) = \log_a x + \log_a y, \qquad \log_a\left(\frac{x}{y}\right) = \log_a x - \log_a y, \qquad \log_a(x^k) = k\log_a x$$
$$\log_a x = \frac{\ln x}{\ln a}, \qquad e^{\ln x} = x \ (x > 0), \qquad \ln(e^x) = x \ (x \in \mathbb{R})$$
- Modulus & GIF identities:
$$|x| = \begin{cases} x, & x \ge 0 \\ -x, & x < 0 \end{cases}, \qquad x = [x] + \{x\}, \qquad 0 \le \{x\} < 1$$
$$[x + n] = [x] + n \quad (\text{for any integer } n \in \mathbb{Z})$$
$$[-x] = \begin{cases} -[x], & x \in \mathbb{Z} \\ -[x] - 1, & x \notin \mathbb{Z} \end{cases}$$
- Even & odd symmetry: $f(-x) = f(x)$ is **even** (symmetric about $y$-axis); $f(-x) = -f(x)$ is **odd** (symmetric about origin).
- Inverse finding recipe: Write $y = f(x)$, solve algebraically for $x$ in terms of $y$, then swap $x$ and $y$.

#### Common Mistakes & Traps
- **Trap 1 (Rounding negative decimals with GIF):** Writing $[-1.2] = -1$ is WRONG! Move LEFT on the number line: $-2 < -1.2 < -1$, so $[-1.2] = -2$ and $\{-1.2\} = -1.2 - (-2) = 0.8$.
- **Trap 2 (Canceling factors before checking domain):** Simplifying $\frac{x^2 - 4}{x - 2} = x + 2$ hides the hole at $x = 2$! The function $\frac{x^2 - 4}{x - 2}$ is still **undefined** at $x = 2$.
- **Trap 3 (Thinking $\sqrt{x^2} = x$):** For negative $x$ (say $x = -3$), $\sqrt{(-3)^2} = \sqrt{9} = +3 = |-3|$. Always write $\sqrt{x^2} = |x|$!
- **Trap 4 (Assuming $\ln(x^2) = 2\ln x$ without domain care):** Domain of $\ln(x^2)$ is $\mathbb{R} - \{0\}$, whereas domain of $2\ln x$ is $(0, \infty)$. In general $\ln(x^2) = 2\ln|x|$!
- **Trap 5 (Confusing $f^{-1}(x)$ with $\frac{1}{f(x)}$):** $f^{-1}(x)$ is the **inverse function** (undoes $f$), NOT the reciprocal $\frac{1}{f(x)} = (f(x))^{-1}$! For example, $\sin^{-1} x \neq \frac{1}{\sin x}$.

#### JEE Main Speed Shortcuts
- **Split modulus & GIF by critical points first:** For any sum of $|x - a_i|$ or $[x]$, mark all zeros of expressions inside $|\cdot|$ and all integer boundaries of $[\cdot]$ on a number line, then write the plain polynomial on each interval — errors drop to zero!
- **For $\min\{f(x), g(x)\}$ or $\max\{f(x), g(x)\}$:** Solve $f(x) = g(x)$ to find crossing points, test one number in each interval, and keep the lower curve (for $\min$) or upper curve (for $\max$).
- **Quick check for $f(x) = [a + g(x)]$:** Pull any integer constant $a$ straight outside: $[a + g(x)] = a + [g(x)]$.
- **Spot $e^{|\ln x|}$ and $e^{-|\ln x|}$ instantly:** For $x \ge 1$, $e^{|\ln x|} = x$; for $0 < x < 1$, $e^{|\ln x|} = \frac{1}{x}$. Thus $e^{|\ln x|} = \max\{x, 1/x\}$ and $e^{-|\ln x|} = \min\{x, 1/x\}$!

---

### Solved Examples (Topic 7.1)

#### Example 1 (Basic Foundation)
**Question:** Find the domain of $f(x) = \frac{\sqrt{5 - x}}{x^2 - 9} + \ln(x - 1)$.
**Solution:**
- Step 1: From $\sqrt{5 - x}$, we need $5 - x \ge 0 \implies x \le 5$.
- Step 2: From $\frac{1}{x^2 - 9}$, we need $x^2 - 9 \neq 0 \implies x \neq 3$ and $x \neq -3$.
- Step 3: From $\ln(x - 1)$, we need $x - 1 > 0 \implies x > 1$.
- Step 4: Take the overlap of $x \le 5$ and $x > 1$: we get $(1, 5]$.
- Step 5: Remove forbidden points in $(1, 5]$: only $3$ lies inside $(1, 5]$ ($-3$ is already outside).
- Final Answer: $(1, 5] - \{3\}$.

#### Example 2 (Basic Foundation)
**Question:** Evaluate $[-3.4] + [2.9] + \{-3.4\} + [4]$.
**Solution:**
- Step 1: Move left on the number line: $[-3.4] = -4$, $[2.9] = 2$, and $[4] = 4$.
- Step 2: Use $\{x\} = x - [x]$: $\{-3.4\} = -3.4 - (-4) = 0.6$.
- Step 3: Notice a shortcut: $[-3.4] + \{-3.4\} = -3.4$ directly!
- Step 4: Total $= -3.4 + 2 + 4 = 2.6$.

#### Example 3 (Application)
**Question:** Sketch/split $f(x) = |x - 1| + |x - 3|$ piecewise and find its exact range.
**Solution:**
- Step 1: Critical points where the insides hit $0$ are $x = 1$ and $x = 3$.
- Step 2: For $x < 1$: both insides negative $\implies -(x - 1) - (x - 3) = 4 - 2x$ (strictly decreasing down to $2$).
- Step 3: For $1 \le x \le 3$: first $\ge 0$, second $\le 0 \implies (x - 1) - (x - 3) = 2$ (flat horizontal segment at height $2$!).
- Step 4: For $x > 3$: both positive $\implies (x - 1) + (x - 3) = 2x - 4$ (strictly increasing up from $2$ to $\infty$).
- Step 5: Thus $f(x)$ drops from $+\infty$ to $2$, stays flat at $2$ on $[1, 3]$, and rises to $+\infty$. Range is $[2, \infty)$.

#### Example 4 (Application)
**Question:** If $f(x) = \frac{3x + 2}{x - 4}$ ($x \neq 4$), find its inverse $f^{-1}(x)$ and state the domain of $f^{-1}$.
**Solution:**
- Step 1: Set $y = \frac{3x + 2}{x - 4}$.
- Step 2: Cross-multiply: $y(x - 4) = 3x + 2 \implies xy - 4y = 3x + 2$.
- Step 3: Collect $x$ terms: $x(y - 3) = 4y + 2 \implies x = \frac{4y + 2}{y - 3}$.
- Step 4: Swap $x$ and $y$: $f^{-1}(x) = \frac{4x + 2}{x - 3}$.
- Step 5: Denominator cannot be $0$, so domain of $f^{-1}$ is $\mathbb{R} - \{3\}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Define $f(x) = \min\{2x, x^2\}$ for $x \in \mathbb{R}$. Write $f(x)$ piecewise and evaluate $f(-1) + f(1) + f(3)$.
**Solution:**
- Step 1: Find crossings: $x^2 = 2x \implies x(x - 2) = 0 \implies x = 0$ and $x = 2$.
- Step 2: Test each interval:
  - $x < 0$ (test $x = -1$): $2(-1) = -2 < (-1)^2 = 1 \implies f(x) = 2x$.
  - $0 \le x \le 2$ (test $x = 1$): $1^2 = 1 < 2(1) = 2 \implies f(x) = x^2$.
  - $x > 2$ (test $x = 3$): $2(3) = 6 < 3^2 = 9 \implies f(x) = 2x$.
- Step 3: Evaluate: $f(-1) = -2$, $f(1) = 1$, $f(3) = 6$.
- Step 4: Sum $= -2 + 1 + 6 = 5$.

---

### Try These (Topic 7.1)

1. **[Conceptual]** The domain of the real function $f(x) = \frac{1}{\sqrt{x^2 - 9}}$ is:
a) $(-\infty, -3] \cup [3, \infty)$
b) $(-\infty, -3) \cup (3, \infty)$
c) $(-3, 3)$
d) $\mathbb{R} - \{-3, 3\}$

2. **[Conceptual]** The domain of $f(x) = \log_e(4 - x) + \sqrt{x - 1}$ is:
a) $[1, 4]$
b) $(1, 4)$
c) $[1, 4)$
d) $(1, 4]$

3. **[Conceptual]** The exact value of $[-2.1] + [1.9] + \{-0.4\}$ is:
a) $-1.4$
b) $-0.4$
c) $-2.4$
d) $0.6$

4. **[Conceptual]** Which of the following statements about $f(x) = \sqrt{x^2}$ is TRUE for all $x \in \mathbb{R}$?
a) $f(x) = x$
b) $f(x) = -x$
c) $f(x) = |x|$
d) $f(x)$ is undefined for $x < 0$

5. **[Conceptual]** If $f(x) = \ln x$ and $g(x) = \frac{1}{x - 2}$, then the domain of $(f + g)(x)$ is:
a) $(0, \infty)$
b) $(0, \infty) - \{2\}$
c) $(2, \infty)$
d) $\mathbb{R} - \{2\}$

6. **[Conceptual]** The range of $f(x) = |x - 2| + 3$ for $x \in \mathbb{R}$ is:
a) $[0, \infty)$
b) $[2, \infty)$
c) $[3, \infty)$
d) $(3, \infty)$

7. **[Conceptual]** If $f(x) = 2x + 5$, then the inverse function $f^{-1}(x)$ is:
a) $\frac{1}{2x + 5}$
b) $\frac{x - 5}{2}$
c) $\frac{x + 5}{2}$
d) $2x - 5$

8. **[Conceptual]** Which of the following functions is **odd**?
a) $f(x) = \cos x + x^2$
b) $f(x) = |x|$
c) $f(x) = x^3 + \sin x$
d) $f(x) = e^x$

9. **[Conceptual]** What is the graph relationship between $y = e^x$ and $y = \ln x$?
a) They are reflections of each other across the $x$-axis
b) They are reflections of each other across the $y$-axis
c) They are reflections of each other across the line $y = x$
d) One is shifted $1$ unit upward from the other

10. **[Conceptual]** The number of solutions of $e^x = -x$ for $x \in \mathbb{R}$ is (think by plotting graphs!):
a) $0$
b) $1$
c) $2$
d) Infinitely many

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Let $f(x) = \frac{ax^2 + 2ax + 3}{4x^2 + 4x - 3}$ for $x \neq -\frac{3}{2}, \frac{1}{2}$, and $f(x) = b$ for $x = -\frac{3}{2}, \frac{1}{2}$, be continuous at $x = -\frac{3}{2}$. If $(f \circ f)(x) = \frac{7}{5}$, then $x$ is equal to:
a) $4$
b) $0$
c) $2$
d) $1$

12. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Let $[\cdot]$ denote the greatest integer function, and let $f(x) = \min\{\sqrt{2}\,x, x^2\}$. Let $S = \{x \in (-2, 2) : g(x) = |x|[x^2] \text{ is discontinuous at } x\}$. Then $\sum_{x \in S} f(x)$ equals:
a) $\sqrt{6} - 2\sqrt{2}$
b) $1 - \sqrt{2}$
c) $2 - \sqrt{2}$
d) $2\sqrt{6} - 3\sqrt{2}$

13. **[JEE Main 2024 Jan — 01 Feb Shift 2]** Let $f(x) = \begin{cases} x - 1, & x \text{ is even} \\ 2x, & x \text{ is odd} \end{cases}$ for $x \in \mathbb{N}$. If for some $a \in \mathbb{N}$, $f(f(f(a))) = 21$, then $\lim_{x \to a^-}\left(\frac{|x|^3}{a} - \left[\frac{x}{a}\right]\right)$, where $[t]$ denotes the greatest integer less than or equal to $t$, is equal to:
a) $121$
b) $144$
c) $169$
d) $225$

14. **[JEE Main 2025 Apr]** Let $f : \mathbb{R} \to \mathbb{R}$ be a function defined by $f(x) = \bigl||x + 2| - 2|x|\bigr|$. If $m$ is the number of points of local minima and $n$ is the number of points of local maxima of $f$, then $m + n$ is:
a) $5$
b) $3$
c) $2$
d) $4$

15. **[JEE Main 2023 Apr — 15 Apr Shift 1]** Let $[x]$ denote the greatest integer function and $f(x) = \max\{1 + x + [x],\, 2 + x,\, x + 2[x]\}$, $0 \le x \le 2$. Let $m$ be the number of points in $[0, 2]$ where $f$ is not continuous and $n$ be the number of points in $(0, 2)$ where $f$ is not differentiable. Then $(m + n)^2 + 2$ is equal to:
a) $2$
b) $11$
c) $6$
d) $3$

### Answer Key (Topic 7.1)

1. b
2. c
3. a
4. c
5. b
6. c
7. b
8. c
9. c
10. b
11. d
12. b
13. b
14. b
15. d

### Step-by-Step Solutions (Topic 7.1)

1. **b:** We need the inside of the square root to be strictly positive (because it is in the denominator): $x^2 - 9 > 0 \implies (x - 3)(x + 3) > 0$. Both factors are positive for $x > 3$, and both negative for $x < -3$. Domain is $(-\infty, -3) \cup (3, \infty)$.
2. **c:** $\log_e(4 - x)$ requires $4 - x > 0 \implies x < 4$. $\sqrt{x - 1}$ requires $x - 1 \ge 0 \implies x \ge 1$. Overlap is $[1, 4)$.
3. **a:** $[-2.1] = -3$ (round down/left), $[1.9] = 1$, and $\{-0.4\} = -0.4 - [-0.4] = -0.4 - (-1) = 0.6$. Sum $= -3 + 1 + 0.6 = -1.4$.
4. **c:** The principal square root $\sqrt{\cdot}$ is always non-negative. For any real $x$ (positive, zero, or negative), $\sqrt{x^2} = |x|$.
5. **b:** Domain of $\ln x$ is $(0, \infty)$. Domain of $\frac{1}{x - 2}$ is $\mathbb{R} - \{2\}$. Their intersection is $(0, \infty) - \{2\}$.
6. **c:** Since $|x - 2| \ge 0$ for all $x \in \mathbb{R}$ (hitting $0$ at $x = 2$), adding $3$ gives $f(x) \ge 3$. Range is $[3, \infty)$.
7. **b:** Set $y = 2x + 5 \implies x = \frac{y - 5}{2}$. Swap $x$ and $y$: $f^{-1}(x) = \frac{x - 5}{2}$.
8. **c:** Test $f(-x)$: $(-x)^3 + \sin(-x) = -x^3 - \sin x = -(x^3 + \sin x) = -f(x)$, so it is odd. Both $\cos x + x^2$ and $|x|$ are even, while $e^x$ is neither even nor odd.
9. **c:** Since $e^x$ and $\ln x$ are inverse functions of each other, swapping $(x, y) \leftrightarrow (y, x)$ reflects one graph directly across the line $y = x$.
10. **b:** Plot $y = e^x$ (strictly increasing from $0$ at $-\infty$, hitting $(0, 1)$, rising to $+\infty$) and $y = -x$ (straight line strictly decreasing from $+\infty$ at $-\infty$, hitting $(0, 0)$, falling to $-\infty$). They must cross **exactly once** (at some $x \in (-1, 0)$).
11. **d:** Factor denominator: $4x^2 + 4x - 3 = (2x + 3)(2x - 1)$. For $f$ to be continuous at $x = -\frac{3}{2}$ (where denominator is $0$), the numerator must also be $0$ at $x = -\frac{3}{2}$: $a\left(\frac{9}{4}\right) + 2a\left(-\frac{3}{2}\right) + 3 = 0 \implies -\frac{3}{4}a + 3 = 0 \implies a = 4$. Thus numerator is $4x^2 + 8x + 3 = (2x + 3)(2x + 1)$, so $f(x) = \frac{2x + 1}{2x - 1}$ for $x \neq -\frac{3}{2}, \frac{1}{2}$. Now compute $(f \circ f)(x) = \frac{2\left(\frac{2x + 1}{2x - 1}\right) + 1}{2\left(\frac{2x + 1}{2x - 1}\right) - 1} = \frac{4x + 2 + 2x - 1}{4x + 2 - 2x + 1} = \frac{6x + 1}{2x + 3}$. Setting $\frac{6x + 1}{2x + 3} = \frac{7}{5} \implies 30x + 5 = 14x + 21 \implies 16x = 16 \implies x = 1$. (Check: $f(1) = 3$, $f(3) = \frac{7}{5}$.)
12. **b:** On $(-2, 2)$, $x^2 \in [0, 4)$, so $[x^2]$ jumps at $x^2 = 1, 2, 3$, i.e., $x = \pm 1, \pm\sqrt{2}, \pm\sqrt{3}$. At $x = 0$, $g(x) = |x|[x^2] = 0$ on $(-1, 1)$, so $g$ is continuous at $0$. At the other $6$ points $|x| > 0$, so the jump in $[x^2]$ makes $g$ discontinuous: $S = \{-1, 1, -\sqrt{2}, \sqrt{2}, -\sqrt{3}, \sqrt{3}\}$. Evaluate $f(x) = \min\{\sqrt{2}\,x, x^2\}$:
    - $x = -1$: $\min\{-\sqrt{2}, 1\} = -\sqrt{2}$
    - $x = 1$: $\min\{\sqrt{2}, 1\} = 1$
    - $x = -\sqrt{2}$: $\min\{-2, 2\} = -2$
    - $x = \sqrt{2}$: $\min\{2, 2\} = 2$
    - $x = -\sqrt{3}$: $\min\{-\sqrt{6}, 3\} = -\sqrt{6}$
    - $x = \sqrt{3}$: $\min\{\sqrt{6}, 3\} = \sqrt{6}$ (since $6 < 9$)
    Sum $= -\sqrt{2} + 1 - 2 + 2 - \sqrt{6} + \sqrt{6} = 1 - \sqrt{2}$.
13. **b:** Test parity of $a \in \mathbb{N}$:
    - If $a$ is odd: $f(a) = 2a$ (even) $\implies f(f(a)) = 2a - 1$ (odd) $\implies f(f(f(a))) = 4a - 2 = 21 \implies 4a = 23$ (impossible for $a \in \mathbb{N}$).
    - If $a$ is even: $f(a) = a - 1$ (odd) $\implies f(f(a)) = 2a - 2$ (even) $\implies f(f(f(a))) = 2a - 3 = 21 \implies a = 12$.
    As $x \to 12^-$, $0 < \frac{x}{12} < 1$ so $\left[\frac{x}{12}\right] = 0$. Therefore $\lim_{x \to 12^-}\left(\frac{|x|^3}{12} - \left[\frac{x}{12}\right]\right) = \frac{12^3}{12} - 0 = 144$.
14. **b:** Split $f(x) = \bigl||x + 2| - 2|x|\bigr|$ at $x = -2$ and $x = 0$:
    - $x < -2$: $|{-x - 2 + 2x}| = |x - 2| = 2 - x$ (decreases from $+\infty$ to $4$).
    - $-2 \le x < 0$: $|x + 2 + 2x| = |3x + 2|$, which drops from $4$ (at $x = -2$) to $0$ (at $x = -\frac{2}{3}$, **local min**), then rises from $0$ to $2$ (at $x = 0$, **local max**).
    - $x \ge 0$: $|x + 2 - 2x| = |2 - x|$, which drops from $2$ (at $x = 0$) to $0$ (at $x = 2$, **local min**), then rises from $0$ to $+\infty$.
    Thus there are $m = 2$ local minima ($x = -\frac{2}{3}, 2$) and $n = 1$ local maximum ($x = 0$), so $m + n = 3$.
15. **d:** Split $[0, 2]$ by the value of $[x]$:
    - $0 \le x < 1$ ($[x] = 0$): $f(x) = \max\{1 + x, 2 + x, x\} = x + 2$.
    - $1 \le x < 2$ ($[x] = 1$): $f(x) = \max\{2 + x, 2 + x, 2 + x\} = x + 2$.
    - $x = 2$ ($[x] = 2$): $f(2) = \max\{5, 4, 6\} = 6$.
    So $f(x) = x + 2$ on $[0, 2)$ and $f(2) = 6$. It is discontinuous only at $x = 2$ ($f(2^-) = 4 \neq 6$), so $m = 1$. On $(0, 2)$ it is the straight line $x + 2$, differentiable everywhere, so $n = 0$. Therefore $(m + n)^2 + 2 = (1 + 0)^2 + 2 = 3$.

---

## Topic 7.2: Limits — Intuition, Left/Right Limits, Indeterminate Forms, Standard Trig/Exp/Log Limits & L'Hôpital's Rule

### Full Detailed Explanation

#### Everyday Intuition
Imagine walking along a road toward a bridge located at $x = 2$, except one single plank right at $x = 2$ has fallen out — leaving a tiny hole! If someone asks *"where is the road heading as you get closer and closer to $x = 2$ from the left side and from the right side?"*, you can see immediately: both sides point straight toward the same height, say $y = 4$.

That target height is the **limit**, written $\lim_{x \to 2} f(x) = 4$. Notice the golden idea of limits: **a limit cares ONLY about what $f(x)$ approaches *near* $x = a$, NOT what happens *exactly at* $x = a$!** That is why $\frac{x^2 - 4}{x - 2}$ is undefined at $x = 2$, yet for every $x \neq 2$ it equals $x + 2$, so its limit as $x \to 2$ is cleanly $4$.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 248" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Left-Hand Limit, Right-Hand Limit and Squeeze Idea" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u7t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u7t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="236" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Limit Exists Only When Left-Hand Approach = Right-Hand Approach</text>

  <!-- Left panel: Limit exists with removable hole -->
  <rect x="22" y="42" width="286" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="165" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Limit EXISTS (Hole Does Not Matter!)</text>
  <line x1="42" y1="184" x2="290" y2="184" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>
  <line x1="72" y1="74" x2="72" y2="198" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>
  <line x1="72" y1="116" x2="168" y2="116" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="168" y1="116" x2="168" y2="184" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <path d="M 86 170 Q 126 144 164 118" fill="none" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ab-u7t2)"/>
  <path d="M 262 86 Q 214 96 172 114" fill="none" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#ag-u7t2)"/>
  <circle cx="168" cy="116" r="5" fill="#FFFFFF" stroke="#DC2626" stroke-width="2.2"/>
  <circle cx="168" cy="152" r="3.8" fill="#DC2626"/>
  <text x="64" y="120" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#B8860B">L</text>
  <text x="168" y="198" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <text x="108" y="132" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#2563EB">LHL → L</text>
  <text x="208" y="92" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#0F9D58">RHL → L</text>
  <text x="176" y="156" font-family="system-ui,sans-serif" font-size="9" fill="#DC2626">f(a) ≠ L (still OK!)</text>

  <!-- Right panel: Limit does not exist (jump) -->
  <rect x="332" y="42" width="286" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="475" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">Limit DOES NOT EXIST (Jump Gap)</text>
  <line x1="352" y1="184" x2="600" y2="184" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>
  <line x1="382" y1="74" x2="382" y2="198" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>
  <line x1="478" y1="88" x2="478" y2="184" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <path d="M 392 156 Q 434 150 473 142" fill="none" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ab-u7t2)"/>
  <circle cx="478" cy="142" r="4.5" fill="#2563EB"/>
  <path d="M 576 92 Q 526 98 483 102" fill="none" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#ag-u7t2)"/>
  <circle cx="478" cy="102" r="4.5" fill="#FFFFFF" stroke="#0F9D58" stroke-width="2"/>
  <text x="478" y="198" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <text x="424" y="138" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#2563EB">LHL = L₁</text>
  <text x="524" y="88" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#0F9D58">RHL = L₂</text>
  <text x="492" y="126" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">L₁ ≠ L₂ ⇒ DNE</text>

  <text x="320" y="233" font-family="system-ui,sans-serif" font-size="10.2" text-anchor="middle" fill="#64748B">LHL = lim (x → a⁻) f(x) = lim (h → 0⁺) f(a − h)  ·  RHL = lim (x → a⁺) f(x) = lim (h → 0⁺) f(a + h)</text>
</svg>

1. **Left-Hand Limit (LHL) and Right-Hand Limit (RHL):**
   - **LHL:** Approach $a$ from values slightly **less** than $a$ ($x = a - h$, $h \to 0^+$): $\lim_{x \to a^-} f(x)$.
   - **RHL:** Approach $a$ from values slightly **greater** than $a$ ($x = a + h$, $h \to 0^+$): $\lim_{x \to a^+} f(x)$.
   - **Existence Rule:** $\lim_{x \to a} f(x) = L$ exists if and only if **LHL $= L$**, **RHL $= L$**, and $L$ is a **finite** real number.
   - Always check LHL and RHL separately whenever you see a **piecewise boundary**, **$|x - a|$**, **$[x]$**, **$\{x\}$**, **$\frac{1}{x - a}$**, or **$e^{1/(x - a)}$**!

2. **Direct Substitution & the 7 Indeterminate Forms:**
   - Step 1 in every limit problem: **plug in $x = a$ first!** If you get a clean finite number (like $\frac{5}{2}$ or $0$), you are DONE!
   - If you get $\frac{\text{nonzero}}{0}$, the expression blows up to $\pm\infty$ (finite limit does not exist).
   - Sometimes plugging in gives a "mystery tug-of-war" whose answer depends on which part wins. There are **exactly 7 indeterminate forms**:
     $$\frac{0}{0}, \quad \frac{\infty}{\infty}, \quad 0 \times \infty, \quad \infty - \infty, \quad 1^\infty, \quad 0^0, \quad \infty^0$$
   - These do **NOT** mean "undefined" or "0" or "1" — they tell you to simplify further using algebra, standard limits, series, or L'Hôpital's Rule!

3. **Algebraic Limit Laws (When Both Limits Are Finite):**
   If $\lim_{x \to a} f(x) = L$ and $\lim_{x \to a} g(x) = M$, then:
   - $\lim(f \pm g) = L \pm M$, $\lim(cf) = cL$, $\lim(fg) = LM$, and $\lim\frac{f}{g} = \frac{L}{M}$ (provided $M \neq 0$).
   - **Factoring & Canceling ($\frac{0}{0}$):** If a polynomial gives $0$ at $x = a$, then $(x - a)$ is a factor! Factor and cancel $(x - a)$ before substituting.
   - **Rationalization:** If square roots create $0 - 0$ or $\infty - \infty$, multiply top and bottom by the **conjugate** ($\sqrt{A} + \sqrt{B}$).
   - **Limits as $x \to \infty$ (Rational Functions):** Divide numerator and denominator by the **highest power of $x$** in the denominator (remember $\frac{1}{x^k} \to 0$ for $k > 0$). So if degrees match, the limit is simply **(leading coeff of top) $\div$ (leading coeff of bottom)**!

4. **Sandwich (Squeeze) Theorem:**
   - If $g(x) \le f(x) \le h(x)$ near $a$, and $\lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L$, then $f(x)$ is trapped in the middle and MUST satisfy $\lim_{x \to a} f(x) = L$!
   - Classic example: $-x^2 \le x^2\sin\frac{1}{x} \le x^2 \implies \lim_{x \to 0} x^2\sin\frac{1}{x} = 0$.

5. **L'Hôpital's Rule (When $\frac{0}{0}$ or $\frac{\infty}{\infty}$ Appears!):**
   - If $\lim_{x \to a} \frac{f(x)}{g(x)}$ gives strictly **$\frac{0}{0}$** or **$\frac{\infty}{\infty}$**, and $f, g$ are differentiable near $a$ with $g'(x) \neq 0$, then:
     $$\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$$
     *(Differentiate numerator and denominator **separately** — do NOT use the quotient rule!)*
   - If it is still $\frac{0}{0}$ or $\frac{\infty}{\infty}$, you may apply L'Hôpital's Rule again. (We will master every derivative rule in Topic 7.4; for now you only need basic ones like $(x^n)' = nx^{n-1}$, $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$, $(e^x)' = e^x$, $(\ln x)' = \frac{1}{x}$.)

6. **Handling the $1^\infty$ Form (A JEE Main Favorite!):**
   - Whenever $\lim_{x \to a} f(x) = 1$ and $\lim_{x \to a} g(x) = \pm\infty$:
     $$\lim_{x \to a} [f(x)]^{g(x)} = \exp\left(\lim_{x \to a} g(x)\,[f(x) - 1]\right)$$
   - Quick proof: write $f(x) = 1 + u(x)$ with $u(x) \to 0$. Then $[1 + u]^{g} = e^{g \ln(1 + u)} \approx e^{g \cdot u} = e^{g(f - 1)}$!

#### Formulas, Symbols & Conditions
- **Standard Trigonometric Limits** ($x$ strictly in **radians**!):
$$\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \lim_{x \to 0} \frac{\tan x}{x} = 1, \qquad \lim_{x \to 0} \frac{\sin^{-1} x}{x} = 1, \qquad \lim_{x \to 0} \frac{\tan^{-1} x}{x} = 1$$
$$\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}, \qquad \lim_{x \to 0} \frac{\tan x - \sin x}{x^3} = \frac{1}{2}$$
- **Standard Exponential, Logarithmic & Power Limits:**
$$\lim_{x \to 0} \frac{e^x - 1}{x} = 1, \qquad \lim_{x \to 0} \frac{a^x - 1}{x} = \ln a \ (a > 0), \qquad \lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1$$
$$\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n - 1} \ (a > 0,\ n \in \mathbb{R})$$
$$\lim_{x \to 0} (1 + x)^{1/x} = e, \qquad \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e, \qquad \lim_{x \to a} [f(x)]^{g(x)} = e^{\lim g(x)(f(x)-1)} \ \ (\text{for } 1^\infty)$$
- **Power-Saving Series Expansions (valid near $x = 0$, $O(x^k)$ = higher powers of $x$):**
$$\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots, \qquad \cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots, \qquad \tan x = x + \frac{x^3}{3} + \frac{2x^5}{15} + \cdots$$
$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots, \qquad \ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$$
$$\sin^{-1} x = x + \frac{x^3}{6} + \cdots, \qquad \tan^{-1} x = x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots$$

#### Common Mistakes & Traps
- **Trap 1 (Applying L'Hôpital when it is NOT $\frac{0}{0}$ or $\frac{\infty}{\infty}$):** Always re-verify the form after EVERY step! Applying L'Hôpital to $\frac{x + 1}{x + 2}$ at $x = 0$ gives $\frac{1}{1} = 1$, which is completely wrong (the real answer is $\frac{1}{2}$!).
- **Trap 2 (Using degrees instead of radians):** $\lim_{x \to 0} \frac{\sin x^\circ}{x} = \lim_{x \to 0} \frac{\sin(\pi x/180)}{x} = \frac{\pi}{180}$, NOT $1$!
- **Trap 3 (Blindly cancelling $\sin u \approx u$ in differences!):** Replacing $\tan x - \sin x$ by $x - x = 0$ destroys the leading $x^3$ term! Never use first-order approximations when terms **cancel out** — keep terms up to the first non-canceling power (using the series list above)!
- **Trap 4 (Assuming $1^\infty = 1$):** $(1 + \frac{1}{n})^n$ is a classic $1^\infty$ form and equals $e \approx 2.718$, NOT $1$!
- **Trap 5 (Forgetting $\sqrt{x^2} = |x| = -x$ as $x \to -\infty$):** For $x \to -\infty$, pulling $x^2$ out of $\sqrt{x^2 + 1}$ gives $-x$, NOT $+x$!

#### JEE Main Speed Shortcuts
- **Small-$u$ replacement cheat sheet (only for *products/quotients* where no cancellation occurs!):** As $u \to 0$, replace $\sin u \to u$, $\tan u \to u$, $\sin^{-1} u \to u$, $\tan^{-1} u \to u$, $1 - \cos u \to \frac{u^2}{2}$, $e^u - 1 \to u$, $a^u - 1 \to u\ln a$, $\ln(1 + u) \to u$. A 5-line limit drops to **10 seconds**!
- **Zero-coefficient trick for finite limits:** If $\lim_{x \to 0} \frac{N(x)}{x^k}$ is finite, expand $N(x)$ up to $x^k$: EVERY coefficient of $x^0, x^1, \dots, x^{k-1}$ MUST equal $0$, and the answer equals the coefficient of $x^k$!
- **For $\lim_{x \to 0} \frac{e^u - e^v}{u - v}$:** Factor out $e^v$: $e^v \cdot \frac{e^{u-v} - 1}{u - v} \to e^{v_0} \cdot 1$!

---

### Solved Examples (Topic 7.2)

#### Example 1 (Basic Foundation)
**Question:** Evaluate $\lim_{x \to 3} \frac{x^2 - 9}{x^2 - x - 6}$.
**Solution:**
- Step 1: Plug in $x = 3$: $\frac{9 - 9}{9 - 3 - 6} = \frac{0}{0}$ (indeterminate form).
- Step 2: Factor top and bottom: $\frac{(x - 3)(x + 3)}{(x - 3)(x + 2)}$.
- Step 3: Since $x \to 3$ means $x \neq 3$, cancel $(x - 3)$: $\lim_{x \to 3} \frac{x + 3}{x + 2}$.
- Step 4: Substitute $x = 3$: $\frac{3 + 3}{3 + 2} = \frac{6}{5}$.

#### Example 2 (Basic Foundation)
**Question:** Evaluate $\lim_{x \to 0} \frac{\sin 5x - \sin 3x}{x}$.
**Solution:**
- Step 1: Split into two standard limits: $\lim_{x \to 0}\left(\frac{\sin 5x}{x} - \frac{\sin 3x}{x}\right)$.
- Step 2: Match arguments: $5 \cdot \frac{\sin 5x}{5x} - 3 \cdot \frac{\sin 3x}{3x}$.
- Step 3: Apply $\lim_{u \to 0}\frac{\sin u}{u} = 1$: $5(1) - 3(1) = 2$.

#### Example 3 (Application)
**Question:** Evaluate $\lim_{x \to 0} \frac{\sqrt{4 + x} - 2}{x}$.
**Solution:**
- Step 1: Plug in $x = 0$: $\frac{2 - 2}{0} = \frac{0}{0}$.
- Step 2: Multiply top and bottom by the conjugate $\sqrt{4 + x} + 2$:
  $$\frac{(4 + x) - 4}{x(\sqrt{4 + x} + 2)} = \frac{x}{x(\sqrt{4 + x} + 2)} = \frac{1}{\sqrt{4 + x} + 2}$$
- Step 3: Substitute $x = 0$: $\frac{1}{\sqrt{4} + 2} = \frac{1}{4}$.

#### Example 4 (Application)
**Question:** Evaluate $\lim_{x \to \infty} \left(\frac{x + 3}{x - 1}\right)^{2x}$.
**Solution:**
- Step 1: As $x \to \infty$, base $\frac{x + 3}{x - 1} \to 1$ and exponent $2x \to \infty$, so this is a $1^\infty$ form.
- Step 2: Apply $e^{\lim g(x)(f(x) - 1)}$:
  $$g(x)(f(x) - 1) = 2x \left(\frac{x + 3}{x - 1} - 1\right) = 2x \left(\frac{4}{x - 1}\right) = \frac{8x}{x - 1}$$
- Step 3: As $x \to \infty$, $\frac{8x}{x - 1} \to 8$.
- Final Answer: $e^8$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Evaluate $\lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$ using both L'Hôpital's Rule and series expansion.
**Solution:**
- **Method 1 (L'Hôpital's Rule):** At $x = 0$, $\frac{1 - 1 - 0}{0} = \frac{0}{0}$. Differentiate top and bottom separately: $\lim_{x \to 0} \frac{e^x - 1}{2x}$ (still $\frac{0}{0}$). Differentiate again: $\lim_{x \to 0} \frac{e^x}{2} = \frac{1}{2}$.
- **Method 2 (Series Expansion):** Plug $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots$:
  $$\frac{(1 + x + \frac{x^2}{2} + \cdots) - 1 - x}{x^2} = \frac{\frac{x^2}{2} + \frac{x^3}{6} + \cdots}{x^2} = \frac{1}{2} + \frac{x}{6} + \cdots \xrightarrow{x \to 0} \frac{1}{2}$$

---

### Try These (Topic 7.2)

1. **[Conceptual]** The value of $\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$ is:
a) $0$
b) $4$
c) $2$
d) Does not exist

2. **[Conceptual]** The value of $\lim_{x \to 0} \frac{\sin 5x}{\sin 3x}$ is:
a) $\frac{5}{3}$
b) $\frac{3}{5}$
c) $1$
d) $0$

3. **[Conceptual]** The value of $\lim_{x \to 0} \frac{1 - \cos 4x}{x^2}$ is:
a) $2$
b) $4$
c) $8$
d) $16$

4. **[Conceptual]** The limit $\lim_{x \to 0} \frac{|x|}{x}$ is equal to:
a) $1$
b) $-1$
c) $0$
d) Does not exist

5. **[Conceptual]** The value of $\lim_{x \to 0} \frac{e^{3x} - 1}{x}$ is:
a) $1$
b) $3$
c) $e^3$
d) $\frac{1}{3}$

6. **[Conceptual]** The value of $\lim_{x \to 0} \frac{\log_e(1 + 4x)}{2x}$ is:
a) $2$
b) $4$
c) $\frac{1}{2}$
d) $1$

7. **[Conceptual]** The value of $\lim_{x \to \infty} \frac{3x^2 - 5x + 1}{6x^2 + 2x - 7}$ is:
a) $3$
b) $0$
c) $\frac{1}{2}$
d) $2$

8. **[Conceptual]** The value of $\lim_{x \to 0} \frac{\sqrt{1 + x} - 1}{x}$ is:
a) $1$
b) $\frac{1}{2}$
c) $0$
d) $2$

9. **[Conceptual]** The value of $\lim_{x \to 0} (1 + 3x)^{2/x}$ is:
a) $e^2$
b) $e^3$
c) $e^5$
d) $e^6$

10. **[Conceptual]** The value of $\lim_{x \to 0} \frac{\tan x - x}{x^3}$ is:
a) $\frac{1}{3}$
b) $\frac{1}{2}$
c) $1$
d) $0$

11. **[JEE Main 2026 Jan — 22 Jan Shift 2]** If $\lim_{x \to 0} \frac{e^{(a - 1)x} + 2\cos bx + (c - 2)e^{-x}}{x\cos x - \log_e(1 + x)} = 2$, then $a^2 + b^2 + c^2$ is equal to:
a) $5$
b) $9$
c) $3$
d) $7$

12. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Let $f : \mathbb{R} \to (0, \infty)$ be a twice differentiable function such that $f(3) = 18$, $f'(3) = 0$ and $f''(3) = 4$. Then $\lim_{x \to 1} \log_e\left(\left(\frac{f(2 + x)}{f(3)}\right)^{\frac{18}{(x - 1)^2}}\right)$ is equal to:
a) $1$
b) $18$
c) $2$
d) $9$

13. **[JEE Main 2025 Jan]** $\lim_{x \to 0} \csc x\left(\sqrt{2\cos^2 x + 3\cos x} - \sqrt{\cos^2 x + \sin x + 4}\right)$ is:
a) $0$
b) $\frac{1}{\sqrt{15}}$
c) $\frac{1}{2\sqrt{5}}$
d) $-\frac{1}{2\sqrt{5}}$

14. **[JEE Main 2024 Apr — 09 Apr Shift 2]** $\lim_{x \to 0} \frac{e - (1 + 2x)^{\frac{1}{2x}}}{x}$ is equal to:
a) $0$
b) $-2$
c) $e$
d) $e - e^2$

15. **[JEE Main 2023 Apr — 08 Apr Shift 1]** $\lim_{x \to 0}\left(\frac{1 - \cos^2(3x)}{\cos^3(4x)}\right)\left(\frac{\sin^3(4x)}{(\log_e(2x + 1))^5}\right)$ is equal to:
a) $15$
b) $9$
c) $18$
d) $24$

### Answer Key (Topic 7.2)

1. b
2. a
3. c
4. d
5. b
6. a
7. c
8. b
9. d
10. a
11. d
12. c
13. d
14. c
15. c

### Step-by-Step Solutions (Topic 7.2)

1. **b:** Factor numerator: $\frac{(x - 2)(x + 2)}{x - 2} = x + 2$ for $x \neq 2$. Taking $x \to 2$ gives $2 + 2 = 4$.
2. **a:** Rewrite as $\frac{\frac{\sin 5x}{5x} \cdot 5}{\frac{\sin 3x}{3x} \cdot 3} \to \frac{1 \cdot 5}{1 \cdot 3} = \frac{5}{3}$.
3. **c:** Use $\lim_{u \to 0}\frac{1 - \cos u}{u^2} = \frac{1}{2}$ with $u = 4x$: $16 \cdot \frac{1 - \cos 4x}{(4x)^2} \to 16 \cdot \frac{1}{2} = 8$.
4. **d:** RHL $= \lim_{x \to 0^+} \frac{x}{x} = +1$, while LHL $= \lim_{x \to 0^-} \frac{-x}{x} = -1$. Since $+1 \neq -1$, the limit does not exist.
5. **b:** Write $3 \cdot \frac{e^{3x} - 1}{3x} \to 3 \cdot 1 = 3$.
6. **a:** Write $2 \cdot \frac{\ln(1 + 4x)}{4x} \to 2 \cdot 1 = 2$.
7. **c:** Divide top and bottom by $x^2$: $\frac{3 - \frac{5}{x} + \frac{1}{x^2}}{6 + \frac{2}{x} - \frac{7}{x^2}} \to \frac{3}{6} = \frac{1}{2}$.
8. **b:** Multiply top and bottom by $\sqrt{1 + x} + 1$: $\frac{(1 + x) - 1}{x(\sqrt{1 + x} + 1)} = \frac{1}{\sqrt{1 + x} + 1} \to \frac{1}{1 + 1} = \frac{1}{2}$.
9. **d:** This is a $1^\infty$ form. Compute $\lim_{x \to 0} \frac{2}{x} \cdot (1 + 3x - 1) = 6$. Limit $= e^6$.
10. **a:** Expand $\tan x = x + \frac{x^3}{3} + O(x^5)$. Thus $\frac{\tan x - x}{x^3} = \frac{\frac{x^3}{3} + O(x^5)}{x^3} \to \frac{1}{3}$.
11. **d:** Expand numerator and denominator around $x = 0$:
    - Denominator: $x\left(1 - \frac{x^2}{2} + \cdots\right) - \left(x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots\right) = \frac{x^2}{2} + O(x^3)$.
    - Numerator:
      $$\left(1 + (a - 1)x + \frac{(a - 1)^2}{2}x^2\right) + 2\left(1 - \frac{b^2}{2}x^2\right) + (c - 2)\left(1 - x + \frac{x^2}{2}\right) + O(x^3)$$
      Constant term: $1 + 2 + c - 2 = c + 1$. Set to $0 \implies c = -1$.
      Coefficient of $x$: $(a - 1) - (c - 2) = a - c + 1 = a + 2$. Set to $0 \implies a = -2$.
      Coefficient of $x^2$: $\frac{(-3)^2}{2} - b^2 + \frac{-3}{2} = \frac{9 - 3}{2} - b^2 = 3 - b^2$.
    - The limit equals $\frac{3 - b^2}{1/2} = 6 - 2b^2 = 2 \implies 2b^2 = 4 \implies b^2 = 2$.
    - Thus $a^2 + b^2 + c^2 = (-2)^2 + 2 + (-1)^2 = 4 + 2 + 1 = 7$.
12. **c:** Pull the exponent out using logarithm rules:
    $$L = \lim_{x \to 1} \frac{18}{(x - 1)^2}\ln\left(\frac{f(2 + x)}{18}\right)$$
    As $x \to 1$, $\frac{f(2 + x)}{18} \to \frac{f(3)}{18} = 1$, so write $\frac{f(2 + x)}{18} = 1 + \frac{f(2 + x) - f(3)}{18}$. Using $\lim_{u \to 0}\frac{\ln(1 + u)}{u} = 1$:
    $$L = \lim_{x \to 1} \frac{18}{(x - 1)^2} \cdot \frac{f(2 + x) - f(3)}{18} = \lim_{x \to 1} \frac{f(2 + x) - f(3)}{(x - 1)^2}$$
    This is $\frac{0}{0}$. Apply L'Hôpital's Rule twice: $\lim_{x \to 1} \frac{f'(2 + x)}{2(x - 1)}$ (still $\frac{0}{0}$ since $f'(3) = 0$), then $\lim_{x \to 1} \frac{f''(2 + x)}{2} = \frac{f''(3)}{2} = \frac{4}{2} = 2$.
13. **d:** Rationalize the numerator:
    $$\frac{(2\cos^2 x + 3\cos x) - (\cos^2 x + \sin x + 4)}{\sin x\left(\sqrt{2\cos^2 x + 3\cos x} + \sqrt{\cos^2 x + \sin x + 4}\right)}$$
    Simplify numerator: $\cos^2 x + 3\cos x - 4 - \sin x = (\cos x - 1)(\cos x + 4) - \sin x$. Divide numerator by $\sin x$:
    $$\frac{\cos x - 1}{\sin x}(\cos x + 4) - 1 = \frac{\cos x - 1}{x^2}\cdot\frac{x}{\sin x}\cdot x(\cos x + 4) - 1 \xrightarrow{x \to 0} \left(-\frac{1}{2}\right)(1)(0)(5) - 1 = -1$$
    The radical sum in the denominator approaches $\sqrt{2 + 3} + \sqrt{1 + 0 + 4} = 2\sqrt{5}$. Hence the limit is $-\frac{1}{2\sqrt{5}}$.
14. **c:** Rewrite $(1 + 2x)^{\frac{1}{2x}} = \exp\left(\frac{\ln(1 + 2x)}{2x}\right)$. Using $\ln(1 + 2x) = 2x - \frac{(2x)^2}{2} + O(x^3) = 2x - 2x^2 + O(x^3)$, we get:
    $$\frac{\ln(1 + 2x)}{2x} = 1 - x + O(x^2) \implies (1 + 2x)^{\frac{1}{2x}} = e \cdot e^{-x + O(x^2)} = e(1 - x + O(x^2))$$
    Therefore $\lim_{x \to 0}\frac{e - e(1 - x + O(x^2))}{x} = \lim_{x \to 0}\frac{ex + O(x^2)}{x} = e$.
15. **c:** Note $1 - \cos^2(3x) = \sin^2(3x)$. Group into standard limits:
    $$\left(\frac{\sin 3x}{3x}\right)^2 \cdot 9x^2 \cdot \frac{1}{\cos^3(4x)} \cdot \left(\frac{\sin 4x}{4x}\right)^3 \cdot 64x^3 \cdot \left(\frac{2x}{\ln(1 + 2x)}\right)^5 \cdot \frac{1}{32x^5}$$
    All $x^5$ cancel ($x^2 \cdot x^3 / x^5 = 1$), every standard limit approaches $1$, leaving $\frac{9 \times 64}{32} = 9 \times 2 = 18$.

---

## Topic 7.3: Continuity & Differentiability (LHD/RHD, Corners/Jumps, Piecewise Functions & Relation Between Continuity and Differentiability)

### Full Detailed Explanation

#### Everyday Intuition
Imagine drawing a curve on graph paper with a pencil:
- **Continuous at $x = a$:** You can draw right through $x = a$ **without lifting your pencil** — no gap, no jump, no hole, no break!
- **Differentiable at $x = a$:** Not only do you keep your pencil down, the curve is also **perfectly smooth** at $x = a$ — no sharp V-corner, no kink, no vertical wall! If you zoom in 1,000 times on a differentiable point, the curve looks just like a single straight line with one definite slope.

Think of a bicycle ramp: a **broken bridge** is discontinuous (and obviously not smooth). A **sharp pointed roof peak** is continuous (no gap), yet you cannot ride smoothly across it — so it is **continuous, NOT differentiable**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 242" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Jump Discontinuity vs Sharp Corner vs Smooth Differentiable Point" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="230" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Three Visual Cases at x = a: Jump, Sharp Corner &amp; Smooth Tangent</text>

  <!-- Panel 1: Jump -->
  <rect x="20" y="42" width="188" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="114" y="60" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#DC2626">1. Jump (Discontinuous)</text>
  <line x1="34" y1="166" x2="194" y2="166" stroke="currentColor" stroke-opacity="0.4" stroke-width="1"/>
  <line x1="114" y1="74" x2="114" y2="176" stroke="#64748B" stroke-dasharray="3 3" stroke-width="1"/>
  <line x1="42" y1="142" x2="114" y2="142" stroke="#DC2626" stroke-width="2.4"/>
  <circle cx="114" cy="142" r="3.8" fill="#DC2626"/>
  <line x1="114" y1="100" x2="186" y2="100" stroke="#DC2626" stroke-width="2.4"/>
  <circle cx="114" cy="100" r="3.8" fill="#FFFFFF" stroke="#DC2626" stroke-width="2"/>
  <text x="114" y="186" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">LHL ≠ RHL</text>
  <text x="114" y="198" font-family="system-ui,sans-serif" font-size="9.3" font-weight="700" text-anchor="middle" fill="#DC2626">Neither Cont. nor Diff.</text>

  <!-- Panel 2: Sharp Corner -->
  <rect x="226" y="42" width="188" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="320" y="60" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#B8860B">2. Corner (No Unique Slope)</text>
  <line x1="240" y1="166" x2="400" y2="166" stroke="currentColor" stroke-opacity="0.4" stroke-width="1"/>
  <line x1="320" y1="74" x2="320" y2="176" stroke="#64748B" stroke-dasharray="3 3" stroke-width="1"/>
  <polyline points="256,88 320,152 384,88" fill="none" stroke="#B8860B" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="320" cy="152" r="3.8" fill="#B8860B"/>
  <text x="275" y="132" font-family="system-ui,sans-serif" font-size="9" font-weight="600" fill="#2563EB">LHD = −1</text>
  <text x="330" y="132" font-family="system-ui,sans-serif" font-size="9" font-weight="600" fill="#0F9D58">RHD = +1</text>
  <text x="320" y="186" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">LHL = RHL = f(a), LHD ≠ RHD</text>
  <text x="320" y="198" font-family="system-ui,sans-serif" font-size="9.3" font-weight="700" text-anchor="middle" fill="#B8860B">Continuous, NOT Diff.</text>

  <!-- Panel 3: Smooth -->
  <rect x="432" y="42" width="188" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="526" y="60" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#0F9D58">3. Smooth (Single Tangent)</text>
  <line x1="446" y1="166" x2="606" y2="166" stroke="currentColor" stroke-opacity="0.4" stroke-width="1"/>
  <line x1="526" y1="74" x2="526" y2="176" stroke="#64748B" stroke-dasharray="3 3" stroke-width="1"/>
  <path d="M 454 150 Q 492 100 526 116 Q 560 132 598 84" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <line x1="484" y1="98" x2="568" y2="134" stroke="#2563EB" stroke-width="1.6" stroke-dasharray="5 3"/>
  <circle cx="526" cy="116" r="4" fill="#0F9D58"/>
  <text x="526" y="186" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">LHD = RHD = finite slope</text>
  <text x="526" y="198" font-family="system-ui,sans-serif" font-size="9.3" font-weight="700" text-anchor="middle" fill="#0F9D58">Continuous AND Diff.</text>

  <text x="320" y="226" font-family="system-ui,sans-serif" font-size="10.4" font-weight="600" text-anchor="middle" fill="currentColor">Logic Chain:  Differentiable  ⇒  Continuous  ⇒  Limit Exists   (Reverse arrows are FALSE in general!)</text>
</svg>

1. **Exact Definition of Continuity at a Point $x = a$:**
   A function $f$ is **continuous at $x = a$** if and only if ALL three match as a finite real number:
   $$\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)$$
   - If any of these fails (missing $f(a)$, infinite blow-up, hole where $\lim \neq f(a)$, or jump where LHL $\neq$ RHL), $f$ is **discontinuous** at $x = a$.
   - **Always continuous on their entire domains:** All polynomials, rational functions, $\sin x, \cos x, \tan x, e^x, a^x, \ln x, |x|$, and inverse trig functions ($\sin^{-1} x, \cos^{-1} x, \tan^{-1} x$).
   - **Algebra of continuous functions:** If $f$ and $g$ are continuous at $a$, then $f \pm g$, $cf$, $fg$, $|f|$, and $f/g$ (when $g(a) \neq 0$) are all continuous at $a$, and composition $f(g(x))$ is continuous at $a$ if $g$ is continuous at $a$ and $f$ is continuous at $g(a)$.

2. **Exact Definition of Differentiability at $x = a$ (From Class 10 Slope!):**
   Remember from Class 10: the slope of a line joining two points $(a, f(a))$ and $(a + h, f(a + h))$ is $\frac{f(a + h) - f(a)}{h}$. As the second point slides super close to $a$ ($h \to 0$), we get the **instantaneous slope (derivative)** $f'(a)$:
   - **Left-Hand Derivative (LHD) at $x = a$:**
     $$f'(a^-) = \lim_{h \to 0^+} \frac{f(a - h) - f(a)}{-h}$$
   - **Right-Hand Derivative (RHD) at $x = a$:**
     $$f'(a^+) = \lim_{h \to 0^+} \frac{f(a + h) - f(a)}{h}$$
   - **Differentiability Rule:** $f$ is **differentiable at $x = a$** if and only if **LHD and RHD both exist, are finite, and LHD $=$ RHD**!
   - *(Note: If you write a piecewise derivative $f'(x)$ on the left and right of $a$, checking $\lim_{x\to a^-} f'(x) = \lim_{x\to a^+} f'(x)$ is super fast — just confirm **continuity at $x = a$ first**!)*

3. **Three Reasons a Function Fails to Be Differentiable at $x = a$:**
   - **Discontinuity:** Any gap, hole, or jump immediately destroys differentiability.
   - **Sharp Corner / Kink:** LHD and RHD are finite but unequal (e.g., $|x|$ at $x = 0$ has LHD $= -1 \neq +1 =$ RHD).
   - **Vertical Tangent:** Slope shoots to $+\infty$ or $-\infty$ (e.g., $x^{1/3}$ at $x = 0$ is continuous, yet $f'(x) = \frac{1}{3x^{2/3}} \to +\infty$, so NOT differentiable!).

4. **The Golden Relationship: Differentiability $\implies$ Continuity:**
   - **Theorem:** If $f$ is differentiable at $x = a$, then $f$ **MUST** be continuous at $x = a$.
     *Simple 2-line proof:* $f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a) \xrightarrow{x \to a} f'(a) \cdot 0 = 0 \implies \lim_{x \to a} f(x) = f(a)$!
   - **Contrapositive (huge exam shortcut!):** If $f$ is **discontinuous** at $a$, it is **automatically NOT differentiable** at $a$ — no need to compute LHD/RHD!
   - **Converse is FALSE:** Continuous does **NOT** imply differentiable (classic counterexample: $f(x) = |x|$ at $x = 0$).

5. **Checking Piecewise Functions, Modulus & GIF:**
   - **Piecewise boundary $x = a$:** To test differentiability, ALWAYS solve **two equations**: (1) Continuity ($\text{LHL} = \text{RHL} = f(a)$), and (2) Differentiability ($\text{LHD} = \text{RHD}$).
   - **Modulus product trick — $g(x) \cdot |x - a|$:** If $g$ is differentiable at $a$:
     - If $g(a) \neq 0$, then $g(x)|x - a|$ has a sharp corner and is **NOT differentiable** at $x = a$!
     - If $g(a) = 0$ (example: $(x - a)|x - a|$ or $x|x|$ at $0$), the corner gets **flattened to slope $0$** — so $g(x)|x - a|$ **IS differentiable** at $x = a$!
   - **Double-check $|P(x)|$ for a polynomial $P(x)$:** Simple roots (multiplicity $1$, where $P$ crosses the $x$-axis) become sharp corners (NOT differentiable). Repeated roots (multiplicity $\ge 2$, where $P$ merely touches the $x$-axis) stay flat and smooth (**ARE differentiable**)!
   - **Continuity of $f(x) = [g(x)]$:** Check every point where $g(x)$ equals an **integer** (except flat local extrema if $g$ touches an integer from one side without crossing!).

#### Formulas, Symbols & Conditions
- Continuity at $x = a$:
$$\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a) \quad (\text{finite real number})$$
- Left-hand and right-hand derivatives at $x = a$:
$$L f'(a) = \lim_{h \to 0^+} \frac{f(a - h) - f(a)}{-h}, \qquad R f'(a) = \lim_{h \to 0^+} \frac{f(a + h) - f(a)}{h}$$
- Differentiability at $x = a$:
$$L f'(a) = R f'(a) \quad (\text{finite real number})$$
- Continuity of $f$ on a closed interval $[a, b]$: continuous at every $x \in (a, b)$, right-continuous at $a$ ($\lim_{x\to a^+} f(x) = f(a)$), and left-continuous at $b$ ($\lim_{x\to b^-} f(x) = f(b)$).
- **Important smoothness fact:** $\cos|x| = \cos x$ (because cosine is even!), so $\cos|x|$ is **differentiable everywhere on $\mathbb{R}$** — even at $x = 0$!

#### Common Mistakes & Traps
- **Trap 1 (Checking only $f'(a^-) = f'(a^+)$ without continuity!):** Consider $f(x) = x$ for $x < 0$ and $x + 5$ for $x \ge 0$. Both slopes are $1$, yet $f$ jumps by $5$ at $x = 0$, so it is **NOT** differentiable at $x = 0$! Always check continuity FIRST.
- **Trap 2 (Thinking $\sin|x|$ is smooth like $\cos|x|$):** $\cos|x| = \cos x$ IS smooth at $0$, whereas $\sin|x|$ equals $|\sin x|$ near $0$ (left slope $-1$, right slope $+1$) — sharp corner at $x = 0$!
- **Trap 3 (Counting a point twice when combining $[x]$ and $|x - a|$):** If $f(x) = [x] + |x - 2|$, at $x = 2$ both $[x]$ jumps and $|x - 2|$ has a corner — $x = 2$ is still only **ONE** point of non-differentiability!
- **Trap 4 (Assuming $f + g$ is discontinuous if both $f$ and $g$ are discontinuous):** Two jumps can cancel! Example: $f(x) = [x]$ and $g(x) = -[x]$ are each discontinuous at integers, yet $f(x) + g(x) = 0$ is continuous everywhere!
- **Trap 5 (Ignoring $\text{sgn}(x)$ or $[x]$ sign changes):** For $x \to 0^-$, $[x] = -1$ and $|x| = -x$; for $x \to 0^+$, $[x] = 0$ and $|x| = x$. Never plug $x = 0$ directly inside $[x]$!

#### JEE Main Speed Shortcuts
- **For "$f(x) = \text{continuous factor} \times |x - a|$":** Simply plug $x = a$ into the continuous factor! Zero $\implies$ smooth/differentiable; nonzero $\implies$ sharp corner/non-differentiable!
- **For "$f(x) = \text{piecewise polynomial}$ differentiable everywhere":** Write two quick equations: (1) plug $x = a$ into both pieces and equate; (2) differentiate both pieces, plug $x = a$, and equate! Solve the $2 \times 2$ linear system in 20 seconds.
- **For counting discontinuities of $[x^2]$ on $(p, q)$:** List every integer value of $x^2$ strictly inside the range of $x^2$; solve for $x$ (exclude $x = 0$ where $x^2$ touches $0$ from above without crossing below!).

---

### Solved Examples (Topic 7.3)

#### Example 1 (Basic Foundation)
**Question:** Find the value of $k$ so that $f(x) = \begin{cases} kx + 1, & x \le 5 \\ 3x - 5, & x > 5 \end{cases}$ is continuous at $x = 5$.
**Solution:**
- Step 1: $f(5) = \text{LHL} = 5k + 1$.
- Step 2: $\text{RHL} = \lim_{x \to 5^+}(3x - 5) = 3(5) - 5 = 10$.
- Step 3: For continuity, $\text{LHL} = \text{RHL} = f(5) \implies 5k + 1 = 10 \implies 5k = 9 \implies k = \frac{9}{5}$.

#### Example 2 (Basic Foundation)
**Question:** If $f(x) = \begin{cases} \frac{\sin 3x}{x}, & x \neq 0 \\ k, & x = 0 \end{cases}$ is continuous at $x = 0$, find $k$.
**Solution:**
- Step 1: Compute $\lim_{x \to 0} f(x) = \lim_{x \to 0} 3 \cdot \frac{\sin 3x}{3x} = 3(1) = 3$.
- Step 2: For continuity at $x = 0$, we need $f(0) = \lim_{x \to 0} f(x) \implies k = 3$.

#### Example 3 (Application)
**Question:** Test the continuity and differentiability of $f(x) = |x - 2|$ at $x = 2$ using the definitions.
**Solution:**
- Step 1 (Continuity): $\text{LHL} = \lim_{h \to 0^+} |2 - h - 2| = 0$, $\text{RHL} = \lim_{h \to 0^+} |2 + h - 2| = 0$, and $f(2) = 0$. Hence **continuous** at $x = 2$.
- Step 2 (LHD): $L f'(2) = \lim_{h \to 0^+} \frac{|(2 - h) - 2| - 0}{-h} = \lim_{h \to 0^+} \frac{h}{-h} = -1$.
- Step 3 (RHD): $R f'(2) = \lim_{h \to 0^+} \frac{|(2 + h) - 2| - 0}{h} = \lim_{h \to 0^+} \frac{h}{h} = +1$.
- Step 4: Since $-1 \neq +1$, $f$ is **NOT differentiable** at $x = 2$ (sharp V-corner).

#### Example 4 (Application)
**Question:** Find constants $a$ and $b$ such that $f(x) = \begin{cases} x^2 + ax + b, & x < 2 \\ 3x + 2, & x \ge 2 \end{cases}$ is differentiable at $x = 2$.
**Solution:**
- Step 1: Differentiability requires continuity first: $\text{LHL} = \text{RHL} \implies 4 + 2a + b = 3(2) + 2 = 8 \implies 2a + b = 4$.
- Step 2: Match left and right slopes at $x = 2$:
  - For $x < 2$: $f'(x) = 2x + a \implies \text{LHD} = 4 + a$.
  - For $x > 2$: $f'(x) = 3 \implies \text{RHD} = 3$.
- Step 3: Set $4 + a = 3 \implies a = -1$.
- Step 4: Substitute into $2a + b = 4$: $-2 + b = 4 \implies b = 6$.
- Final Answer: $a = -1, b = 6$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Prove whether $f(x) = x|x|$ is differentiable at $x = 0$.
**Solution:**
- Step 1: Write piecewise: $f(x) = \begin{cases} x^2, & x \ge 0 \\ -x^2, & x < 0 \end{cases}$. Notice $f(0) = 0$ and $\text{LHL} = \text{RHL} = 0$, so $f$ is continuous at $x = 0$.
- Step 2: Compute LHD: $L f'(0) = \lim_{h \to 0^+} \frac{-(-h)^2 - 0}{-h} = \lim_{h \to 0^+} h = 0$.
- Step 3: Compute RHD: $R f'(0) = \lim_{h \to 0^+} \frac{h^2 - 0}{h} = \lim_{h \to 0^+} h = 0$.
- Step 4: Since $L f'(0) = R f'(0) = 0$ (finite and equal), $f(x) = x|x|$ **IS differentiable** at $x = 0$ with $f'(0) = 0$! (The factor $x$ vanishes at $0$ and flattens the corner of $|x|$.)

---

### Try These (Topic 7.3)

1. **[Conceptual]** A function $f$ is continuous at $x = a$ if and only if:
a) $\lim_{x \to a} f(x)$ exists
b) $f(a)$ is defined
c) $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)$ (finite)
d) $f'(a)$ exists

2. **[Conceptual]** If $f(x) = \begin{cases} 2x + 3, & x \le 1 \\ ax + 5, & x > 1 \end{cases}$ is continuous at $x = 1$, then $a$ equals:
a) $1$
b) $0$
c) $-1$
d) $2$

3. **[Conceptual]** If $f(x) = \begin{cases} \frac{x^2 - 16}{x - 4}, & x \neq 4 \\ k, & x = 4 \end{cases}$ is continuous at $x = 4$, then $k$ equals:
a) $0$
b) $4$
c) $16$
d) $8$

4. **[Conceptual]** The number of points of discontinuity of $f(x) = [x]$ in the open interval $(0, 5)$ is:
a) $6$
b) $5$
c) $4$
d) $3$

5. **[Conceptual]** At $x = 3$, the function $f(x) = |x - 3|$ is:
a) Neither continuous nor differentiable
b) Continuous but not differentiable
c) Differentiable but not continuous
d) Both continuous and differentiable

6. **[Conceptual]** Which statement is ALWAYS true at a point $x = a$?
a) Differentiability implies continuity, but continuity does not imply differentiability
b) Continuity implies differentiability, but differentiability does not imply continuity
c) Continuity and differentiability are identical conditions
d) Neither implies the other

7. **[Conceptual]** The number of points in $\mathbb{R}$ where $f(x) = |x - 1| + |x - 4|$ is NOT differentiable is:
a) $0$
b) $1$
c) $2$
d) $4$

8. **[Conceptual]** At $x = 0$, the function $f(x) = x^{1/3}$ is:
a) Discontinuous
b) Continuous but not differentiable (vertical tangent)
c) Differentiable with $f'(0) = 0$
d) Differentiable with $f'(0) = 1$

9. **[Conceptual]** If $f(x) = \begin{cases} ax^2, & x \le 1 \\ 4x - 2, & x > 1 \end{cases}$ is differentiable at $x = 1$, then $a$ equals:
a) $4$
b) $1$
c) $-2$
d) $2$

10. **[Conceptual]** The number of points in $\mathbb{R}$ where $f(x) = |x^2 - 4|$ is NOT differentiable is:
a) $1$
b) $2$
c) $3$
d) $0$

11. **[JEE Main 2026 Jan — 23 Jan Shift 2]** If $f(x) = \begin{cases} \frac{a|x| + x^2 - 2(\sin|x|)(\cos|x|)}{x}, & x \neq 0 \\ b, & x = 0 \end{cases}$ is continuous at $x = 0$, then $a + b$ is equal to:
a) $4$
b) $1$
c) $2$
d) $0$

12. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Let $\alpha, \beta \in \mathbb{R}$ be such that the function $f(x) = \begin{cases} 2\alpha(x^2 - 2) + 2\beta x, & x < 1 \\ (\alpha + 3)x + (\alpha - \beta), & x \ge 1 \end{cases}$ is differentiable at all $x \in \mathbb{R}$. Then $34(\alpha + \beta)$ is equal to:
a) $36$
b) $24$
c) $84$
d) $48$

13. **[JEE Main 2024 Apr — 04 Apr Shift 1]** Let $f : \mathbb{R} \to \mathbb{R}$ be given by $f(x) = \begin{cases} \frac{1 - \cos 2x}{x^2}, & x < 0 \\ \alpha, & x = 0 \\ \frac{\beta\sqrt{1 - \cos x}}{x}, & x > 0 \end{cases}$, where $\alpha, \beta \in \mathbb{R}$. If $f$ is continuous at $x = 0$, then $\alpha^2 + \beta^2$ is equal to:
a) $3$
b) $12$
c) $48$
d) $6$

14. **[JEE Main 2024 Jan — 01 Feb Shift 2]** Let $f(x) = \bigl|2x^2 + 5|x| - 3\bigr|$, $x \in \mathbb{R}$. If $m$ and $n$ denote the number of points where $f$ is not continuous and not differentiable respectively, then $m + n$ is equal to:
a) $5$
b) $2$
c) $0$
d) $3$

15. **[JEE Main 2021 Mar — 18 Mar Shift 1]** If $f(x) = \begin{cases} \frac{1}{|x|}, & |x| \ge 1 \\ ax^2 + b, & |x| < 1 \end{cases}$ is differentiable at every point of its domain, then the values of $a$ and $b$ are respectively:
a) $\frac{1}{2}, \frac{1}{2}$
b) $\frac{1}{2}, -\frac{3}{2}$
c) $\frac{5}{2}, -\frac{3}{2}$
d) $-\frac{1}{2}, \frac{3}{2}$

### Answer Key (Topic 7.3)

1. c
2. b
3. d
4. c
5. b
6. a
7. c
8. b
9. d
10. b
11. c
12. d
13. b
14. d
15. d

### Step-by-Step Solutions (Topic 7.3)

1. **c:** Continuity at $x = a$ requires the left-hand limit, right-hand limit, and actual function value $f(a)$ to all be equal to the same finite real number.
2. **b:** $f(1) = \text{LHL} = 2(1) + 3 = 5$, and $\text{RHL} = a(1) + 5 = a + 5$. Equating gives $a + 5 = 5 \implies a = 0$.
3. **d:** $\lim_{x \to 4} \frac{(x - 4)(x + 4)}{x - 4} = 4 + 4 = 8$. Continuity requires $k = f(4) = 8$.
4. **c:** The greatest integer function $[x]$ jumps at every integer. Inside the open interval $(0, 5)$, the integers are $1, 2, 3, 4$ — exactly $4$ points.
5. **b:** $\text{LHL} = \text{RHL} = f(3) = 0$ (continuous), while $\text{LHD} = -1$ and $\text{RHD} = +1$ (unequal, sharp V-corner), so it is not differentiable at $x = 3$.
6. **a:** Differentiability at $a$ forces $\lim_{x \to a}(f(x) - f(a)) = f'(a) \cdot 0 = 0$ (continuity). However, $f(x) = |x|$ at $x = 0$ is continuous yet not differentiable.
7. **c:** It is a sum of linear functions with sharp slope changes only at $x = 1$ (slope goes $-2 \to 0$) and $x = 4$ (slope goes $0 \to +2$). Total $= 2$ points.
8. **b:** $f(x) = x^{1/3}$ is defined and continuous at $x = 0$ ($f(0) = 0$), but $\frac{f(h) - 0}{h} = \frac{1}{h^{2/3}} \to +\infty$ as $h \to 0$ (infinite vertical slope, not finite), so it is not differentiable.
9. **d:** Continuity at $x = 1$: $a(1)^2 = 4(1) - 2 \implies a = 2$. Check differentiability: $\text{LHD} = 2a(1) = 4$ and $\text{RHD} = 4$. Since both match, $a = 2$ works!
10. **b:** Factor $x^2 - 4 = (x - 2)(x + 2)$. Both $x = 2$ and $x = -2$ are simple roots where the parabola crosses the $x$-axis; taking modulus reflects the negative part upward, producing sharp corners at $x = -2$ and $x = 2$ ($2$ points).
11. **c:** Notice $2(\sin|x|)(\cos|x|) = \sin(2|x|)$.
    - For $x > 0$: $f(x) = a + x - \frac{\sin 2x}{x} \xrightarrow{x \to 0^+} a + 0 - 2 = a - 2$.
    - For $x < 0$: $|x| = -x$, so $f(x) = -a + x - \frac{\sin(-2x)}{x} = -a + x + \frac{\sin 2x}{x} \xrightarrow{x \to 0^-} -a + 0 + 2 = -a + 2$.
    Continuity requires $a - 2 = -a + 2 = b \implies 2a = 4 \implies a = 2$, and $b = 2 - 2 = 0$. Therefore $a + b = 2 + 0 = 2$.
12. **d:** Expand left piece: $2\alpha x^2 + 2\beta x - 4\alpha$ ($x < 1$). Right piece: $(\alpha + 3)x + (\alpha - \beta)$ ($x \ge 1$).
    - Continuity at $x = 1$: $-2\alpha + 2\beta = 2\alpha - \beta + 3 \implies 4\alpha - 3\beta = -3$ ...(1)
    - Differentiability at $x = 1$: $4\alpha(1) + 2\beta = \alpha + 3 \implies 3\alpha + 2\beta = 3$ ...(2)
    Compute $2 \times (1) + 3 \times (2)$: $(8\alpha - 6\beta) + (9\alpha + 6\beta) = -6 + 9 \implies 17\alpha = 3 \implies \alpha = \frac{3}{17}$.
    From (2): $2\beta = 3 - \frac{9}{17} = \frac{42}{17} \implies \beta = \frac{21}{17}$.
    Hence $34(\alpha + \beta) = 34 \times \frac{3 + 21}{17} = 2 \times 24 = 48$.
13. **b:** Compute left and right limits at $x = 0$:
    - $f(0^-) = \lim_{x \to 0^-} \frac{1 - \cos 2x}{x^2} = \lim_{x \to 0^-} \frac{2\sin^2 x}{x^2} = 2$.
    - $f(0^+) = \lim_{x \to 0^+} \frac{\beta\sqrt{2\sin^2(x/2)}}{x} = \lim_{x \to 0^+} \frac{\beta\sqrt{2}\sin(x/2)}{x} = \frac{\beta}{\sqrt{2}}$ (since $x > 0 \implies \sin(x/2) > 0$).
    Continuity gives $\alpha = 2$ and $\frac{\beta}{\sqrt{2}} = 2 \implies \beta = 2\sqrt{2}$. Thus $\alpha^2 + \beta^2 = 4 + 8 = 12$.
14. **d:** $f(x) = \bigl|2x^2 + 5|x| - 3\bigr|$ is a composition of continuous functions, so it is continuous everywhere: $m = 0$. Factor inside: $2|x|^2 + 5|x| - 3 = (2|x| - 1)(|x| + 3)$. Since $|x| + 3 > 0$ always, the inside vanishes only at $|x| = \frac{1}{2}$, i.e., $x = \pm\frac{1}{2}$ (simple crossings $\implies$ sharp corners at $x = -\frac{1}{2}$ and $x = \frac{1}{2}$). Also check $x = 0$: for $|x| < \frac{1}{2}$, $f(x) = 3 - 5|x| - 2x^2$, which has $\text{LHD} = +5$ and $\text{RHD} = -5$ (sharp corner at $x = 0$!). So $n = 3$ ($x = -\frac{1}{2}, 0, \frac{1}{2}$), and $m + n = 0 + 3 = 3$.
15. **d:** Since both pieces are even functions, checking $x = 1$ automatically checks $x = -1$.
    - For $x \ge 1$: $f(x) = \frac{1}{x} \implies f(1) = 1$, and $f'(x) = -\frac{1}{x^2} \implies \text{RHD} = -1$.
    - For $-1 < x < 1$: $f(x) = ax^2 + b \implies \text{LHL} = a + b$, and $f'(x) = 2ax \implies \text{LHD} = 2a$.
    Equate derivatives: $2a = -1 \implies a = -\frac{1}{2}$. Equate values: $a + b = 1 \implies b = 1 + \frac{1}{2} = \frac{3}{2}$.

---

## Topic 7.4: Differentiation Rules — Sum/Product/Quotient, Chain Rule, Trig/ITF/Log/Exp, Implicit Functions & Second-Order Derivatives

### Full Detailed Explanation

#### Everyday Intuition
Imagine driving a scooter from home to school. Your speedometer tells you **how fast your position is changing right now** (rate of change = **first derivative**, $\frac{dy}{dx}$). If you twist the throttle and press the brake, the **second derivative** ($\frac{d^2y}{dx^2}$) tells you **how fast your speedometer needle is changing** (your acceleration!).

Instead of computing a messy limit $\lim_{h \to 0}\frac{f(x+h)-f(x)}{h}$ every single time, mathematicians proved a small toolkit of reliable shortcuts — called **differentiation rules** — that let you differentiate almost any function in seconds!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 236" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Chain Rule Nested Machines Diagram and Second Derivative Flow" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u7t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u7t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="224" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">How the Chain Rule Multiplies Rates Across Nested Functions</text>

  <!-- Chain diagram -->
  <rect x="34" y="60" width="90" height="50" rx="8" fill="#64748B" fill-opacity="0.10" stroke="#64748B" stroke-width="1.5"/>
  <text x="79" y="83" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">Input: x</text>
  <text x="79" y="99" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(nudge by dx)</text>

  <line x1="124" y1="85" x2="188" y2="85" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u7t4)"/>
  <text x="156" y="75" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">× g′(x)</text>

  <rect x="194" y="54" width="142" height="62" rx="8" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.8"/>
  <text x="265" y="77" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Inner: u = g(x)</text>
  <text x="265" y="94" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">e.g. u = 3x² + 1</text>
  <text x="265" y="108" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#64748B">du/dx = 6x</text>

  <line x1="336" y1="85" x2="400" y2="85" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ag-u7t4)"/>
  <text x="368" y="75" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">× f′(u)</text>

  <rect x="406" y="54" width="200" height="62" rx="8" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="506" y="77" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Outer: y = f(u)</text>
  <text x="506" y="94" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">e.g. y = sin(u) = sin(3x² + 1)</text>
  <text x="506" y="108" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#64748B">dy/du = cos(u)</text>

  <!-- Result bar -->
  <rect x="42" y="138" width="556" height="44" rx="7" fill="#B8860B" fill-opacity="0.11" stroke="#B8860B" stroke-width="1.4"/>
  <text x="320" y="157" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">dy/dx = (dy/du) · (du/dx) = f′(g(x)) · g′(x)</text>
  <text x="320" y="174" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Example:  d/dx [sin(3x² + 1)] = cos(3x² + 1) × 6x = 6x cos(3x² + 1)</text>

  <!-- Derivative ladder -->
  <rect x="110" y="192" width="420" height="28" rx="6" fill="#DC2626" fill-opacity="0.08" stroke="#DC2626" stroke-width="1.1"/>
  <text x="320" y="210" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" text-anchor="middle" fill="#DC2626">Order Ladder:   y  → (d/dx) →  y′ = dy/dx  → (d/dx) →  y″ = d²y/dx²</text>
</svg>

1. **Notation & First Principles:**
   - The derivative of $y = f(x)$ with respect to $x$ is written $f'(x)$, $y'$, $\frac{dy}{dx}$, or $\frac{d}{dx}[f(x)]$.
   - Defined as $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$. (Notice: derivative of any constant $c$ is $0$, because a flat horizontal line has slope $0$!)

2. **The Four Core Combination Rules (Sum, Difference, Product, Quotient):**
   Let $u = f(x)$ and $v = g(x)$ be differentiable functions, and $c$ a constant:
   - **Constant multiple:** $(cu)' = c u'$.
   - **Sum & Difference:** $(u \pm v)' = u' \pm v'$ (differentiate term by term).
   - **Product Rule:** $(uv)' = u'v + uv'$ ("first times derivative of second, plus second times derivative of first").
   - **Quotient Rule:** $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ for $v \neq 0$ ("bottom times derivative of top, **minus** top times derivative of bottom, all over bottom squared").

3. **The Chain Rule (Composite Functions — Peel the Onion!):**
   - For $y = f(g(x))$: differentiate the **outer** function while leaving the **inner** untouched, then **multiply** by the derivative of the inner function:
     $$\frac{d}{dx}[f(g(x))] = f'(g(x)) \cdot g'(x)$$
   - Works for any number of layers: $\frac{d}{dx}\bigl[\sin(\ln(x^2 + 1))\bigr] = \cos(\ln(x^2 + 1)) \cdot \frac{1}{x^2 + 1} \cdot 2x$.
   - **Inverse Function Derivative Shortcut:** If $(g \circ f)(x) = x$, differentiate both sides using the chain rule: $g'(f(x)) \cdot f'(x) = 1 \implies g'(f(x)) = \frac{1}{f'(x)}$! (This solves JEE Main inverse derivative questions without ever finding $g(x)$ explicitly!)

4. **Logarithmic Differentiation (For Variable Bases & Variable Powers like $x^x$!):**
   - Power rule $(x^n)' = nx^{n-1}$ works ONLY when the exponent $n$ is **constant**. Exponential rule $(a^x)' = a^x \ln a$ works ONLY when the base $a$ is **constant**.
   - When **both** base and exponent contain $x$ (e.g., $y = [f(x)]^{g(x)}$), **take $\ln$ on both sides first** (assuming $f(x) > 0$):
     $$\ln y = g(x)\ln f(x) \implies \frac{1}{y}\frac{dy}{dx} = g'(x)\ln f(x) + g(x)\frac{f'(x)}{f(x)}$$
     Multiply both sides by $y$ to get $\frac{dy}{dx}$! (Also great for giant products/quotients of powers.)

5. **Implicit Differentiation (When You Cannot Isolate $y$!):**
   - Equations like $x^2 + y^2 = 25$ or $2x^y + 3y^x = 20$ mix $x$ and $y$ together.
   - Simply differentiate **both sides with respect to $x$**! Every time you differentiate a term containing $y$, treat $y$ as a function of $x$ and multiply by $\frac{dy}{dx}$ (via the Chain Rule): e.g., $\frac{d}{dx}(y^3) = 3y^2 \frac{dy}{dx}$, $\frac{d}{dx}(\sin y) = \cos y \frac{dy}{dx}$.
   - Finally, collect all $\frac{dy}{dx}$ terms on one side and solve algebraically!

6. **Second-Order Derivatives ($\frac{d^2y}{dx^2}$):**
   - Differentiate the first derivative $y'$ **once more** with respect to $x$:
     $$y'' = \frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)$$
   - Remember: $y''$ is NOT $(y')^2$!
   - If you are asked to prove/evaluate an expression like $(1 - x^2)y'' - xy'$ (super common in JEE!), **clear square roots and fractions immediately after taking $y'$**, then differentiate the cleaner product equation!

#### Formulas, Symbols & Conditions
- **Algebraic, Exponential & Logarithmic Derivatives:**
$$\frac{d}{dx}(c) = 0, \qquad \frac{d}{dx}(x^n) = nx^{n-1}, \qquad \frac{d}{dx}(\sqrt{x}) = \frac{1}{2\sqrt{x}}, \qquad \frac{d}{dx}\left(\frac{1}{x}\right) = -\frac{1}{x^2}$$
$$\frac{d}{dx}(e^x) = e^x, \qquad \frac{d}{dx}(a^x) = a^x \ln a \ (a > 0), \qquad \frac{d}{dx}(\ln x) = \frac{1}{x} \ (x > 0), \qquad \frac{d}{dx}(\log_a x) = \frac{1}{x \ln a}$$
- **Trigonometric Derivatives** ($x$ strictly in **radians**!):
$$\frac{d}{dx}(\sin x) = \cos x, \qquad \frac{d}{dx}(\cos x) = -\sin x, \qquad \frac{d}{dx}(\tan x) = \sec^2 x$$
$$\frac{d}{dx}(\cot x) = -\csc^2 x, \qquad \frac{d}{dx}(\sec x) = \sec x \tan x, \qquad \frac{d}{dx}(\csc x) = -\csc x \cot x$$
*(Easy sign memory: every "**co-**" trig function — $\cos, \cot, \csc$ — carries a **minus sign**!)*
- **Inverse Trigonometric Derivatives:**
$$\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}, \qquad \frac{d}{dx}(\cos^{-1} x) = -\frac{1}{\sqrt{1 - x^2}} \qquad (|x| < 1)$$
$$\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}, \qquad \frac{d}{dx}(\cot^{-1} x) = -\frac{1}{1 + x^2} \qquad (x \in \mathbb{R})$$
$$\frac{d}{dx}(\sec^{-1} x) = \frac{1}{|x|\sqrt{x^2 - 1}}, \qquad \frac{d}{dx}(\csc^{-1} x) = -\frac{1}{|x|\sqrt{x^2 - 1}} \qquad (|x| > 1)$$
- **Four Combination Rules:**
$$(u \pm v)' = u' \pm v', \qquad (uv)' = u'v + uv', \qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}, \qquad [f(g(x))]' = f'(g(x))g'(x)$$
- **Quick Variable-Power Formula:** For $u(x) > 0$,
$$\frac{d}{dx}\bigl(u^v\bigr) = u^v\left(v'\ln u + \frac{v u'}{u}\right)$$

#### Common Mistakes & Traps
- **Trap 1 (Differentiating $x^x$ as $x \cdot x^{x-1}$ or $x^x \ln x$):** BOTH are half-right! You need BOTH pieces: $\frac{d}{dx}(x^x) = x^x(1 + \ln x)$!
- **Trap 2 (Forgetting $\frac{dy}{dx}$ in implicit differentiation):** Writing $\frac{d}{dx}(y^2) = 2y$ instead of $2y\frac{dy}{dx}$ ruins the entire problem!
- **Trap 3 (Reversing the quotient rule numerator):** Always start with $u'v - uv'$ (derivative of **TOP** first!), never $uv' - u'v$.
- **Trap 4 (Skipping the sign of $\cos(x/2)$ or $\sin(x/2)$ in $\sqrt{1 \pm \sin x}$):** Remember $\sqrt{1 + \sin x} = \bigl|\sin\frac{x}{2} + \cos\frac{x}{2}\bigr|$ and $\sqrt{1 - \sin x} = \bigl|\sin\frac{x}{2} - \cos\frac{x}{2}\bigr|$. Check the given quadrant of $\frac{x}{2}$ before dropping the absolute value!
- **Trap 5 (Forgetting to take $\ln$ properly for sums like $u^v + v^u$):** Never write $\ln(A + B) = \ln A + \ln B$! Differentiate each term $A$ and $B$ separately (using $u^v = e^{v\ln u}$), then add!

#### JEE Main Speed Shortcuts
- **Simplify trig/ITF *before* differentiating!** Recognizing $\tan^{-1}\frac{2x}{1-x^2} = 2\tan^{-1} x$ or $\sqrt{1 \pm \sin x}$ turns a 2-page chain-rule nightmare into a 1-line derivative!
- **Clear denominators before taking $y''$:** From $y' = \frac{3y}{\sqrt{1 - x^2}}$, multiply by $\sqrt{1 - x^2}$ to get $\sqrt{1 - x^2}\,y' = 3y$, then differentiate once and multiply by $\sqrt{1 - x^2}$ again — the exact target equation $(1 - x^2)y'' - xy' = 9y$ drops right out!
- **Plug numbers early in implicit $y'$ questions:** As soon as you differentiate $2x^y + 3y^x = 20$ implicitly, plug $(x, y) = (2, 2)$ right away before simplifying algebraically!
- **Self-referential polynomials like $f(x) = x^3 + x^2 f'(1) + \dots$:** Name the constants $a = f'(1)$, $b = f''(2)$, $c = f'''(3)$ right on line 1, differentiate repeatedly, and solve the tiny linear system!

---

### Solved Examples (Topic 7.4)

#### Example 1 (Basic Foundation)
**Question:** Differentiate $y = 3x^4 - 5\sqrt{x} + \frac{2}{x^2} + 7$ with respect to $x$.
**Solution:**
- Step 1: Rewrite using fractional and negative powers: $y = 3x^4 - 5x^{1/2} + 2x^{-2} + 7$.
- Step 2: Apply power rule term by term:
  $$y' = 3(4x^3) - 5\left(\frac{1}{2}x^{-1/2}\right) + 2(-2x^{-3}) + 0 = 12x^3 - \frac{5}{2\sqrt{x}} - \frac{4}{x^3}$$

#### Example 2 (Basic Foundation)
**Question:** Find $\frac{dy}{dx}$ for (a) $y = x^2 \sin x$, and (b) $y = \frac{e^x}{x^2 + 1}$.
**Solution:**
- **(a) Product Rule:** $u = x^2$ ($u' = 2x$), $v = \sin x$ ($v' = \cos x$).
  $$y' = u'v + uv' = 2x\sin x + x^2\cos x$$
- **(b) Quotient Rule:** $u = e^x$ ($u' = e^x$), $v = x^2 + 1$ ($v' = 2x$).
  $$y' = \frac{e^x(x^2 + 1) - e^x(2x)}{(x^2 + 1)^2} = \frac{e^x(x^2 - 2x + 1)}{(x^2 + 1)^2} = \frac{e^x(x - 1)^2}{(x^2 + 1)^2}$$

#### Example 3 (Application)
**Question:** Differentiate $y = \sin^3(2x + 1)$ using the Chain Rule.
**Solution:**
- Step 1: Identify 3 layers from outside to inside: $(\cdot)^3 \to \sin(\cdot) \to (2x + 1)$.
- Step 2: Differentiate outer $(\cdot)^3$: $3\sin^2(2x + 1)$.
- Step 3: Multiply by derivative of $\sin(\cdot)$: $\cos(2x + 1)$.
- Step 4: Multiply by derivative of $(2x + 1)$: $2$.
- Final Answer: $y' = 6\sin^2(2x + 1)\cos(2x + 1)$.

#### Example 4 (Application)
**Question:** Find $\frac{dy}{dx}$ for $y = \tan^{-1}\left(\frac{2x}{1 - x^2}\right)$ when $-1 < x < 1$.
**Solution:**
- Step 1: Substitute $x = \tan\theta$ with $\theta \in (-\frac{\pi}{4}, \frac{\pi}{4})$.
- Step 2: Then $\frac{2x}{1 - x^2} = \frac{2\tan\theta}{1 - \tan^2\theta} = \tan 2\theta$.
- Step 3: Since $2\theta \in (-\frac{\pi}{2}, \frac{\pi}{2})$ (inside the principal range of $\tan^{-1}$), $y = \tan^{-1}(\tan 2\theta) = 2\theta = 2\tan^{-1} x$.
- Step 4: Differentiate: $\frac{dy}{dx} = \frac{2}{1 + x^2}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Given the circle $x^2 + y^2 = 25$ ($y \neq 0$), find both $\frac{dy}{dx}$ and $\frac{d^2y}{dx^2}$ in terms of $y$ (and $x$).
**Solution:**
- Step 1: Differentiate implicitly: $2x + 2y\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{x}{y}$.
- Step 2: Differentiate $\frac{dy}{dx} = -\frac{x}{y}$ using the Quotient Rule:
  $$\frac{d^2y}{dx^2} = -\frac{(1)y - x\frac{dy}{dx}}{y^2}$$
- Step 3: Substitute $\frac{dy}{dx} = -\frac{x}{y}$:
  $$\frac{d^2y}{dx^2} = -\frac{y + \frac{x^2}{y}}{y^2} = -\frac{x^2 + y^2}{y^3} = -\frac{25}{y^3}$$

---

### Try These (Topic 7.4)

1. **[Conceptual]** The derivative of $f(x) = x^5 - 3x^2 + 8$ is:
a) $5x^4 - 6x$
b) $5x^4 - 3x + 8$
c) $4x^4 - 6x$
d) $5x^5 - 6x$

2. **[Conceptual]** The derivative of $y = x e^x$ with respect to $x$ is:
a) $e^x$
b) $x e^x$
c) $e^x(x + 1)$
d) $e^x(x - 1)$

3. **[Conceptual]** The derivative of $y = \cos(3x)$ with respect to $x$ is:
a) $3\sin(3x)$
b) $-3\sin(3x)$
c) $-\sin(3x)$
d) $-3\cos(3x)$

4. **[Conceptual]** The derivative of $y = \log_e(x^2 + 1)$ with respect to $x$ is:
a) $\frac{1}{x^2 + 1}$
b) $\frac{1}{2x}$
c) $\frac{x}{x^2 + 1}$
d) $\frac{2x}{x^2 + 1}$

5. **[Conceptual]** The derivative of $y = \tan^{-1} x$ is:
a) $\frac{1}{\sqrt{1 - x^2}}$
b) $\frac{1}{1 + x^2}$
c) $-\frac{1}{1 + x^2}$
d) $\frac{1}{1 - x^2}$

6. **[Conceptual]** The derivative of $y = \frac{\sin x}{x}$ ($x \neq 0$) is:
a) $\frac{x\cos x - \sin x}{x^2}$
b) $\frac{\sin x - x\cos x}{x^2}$
c) $\cos x$
d) $\frac{x\cos x + \sin x}{x^2}$

7. **[Conceptual]** If $y = \sin^{-1}(2x)$ for $|x| < \frac{1}{2}$, then $\frac{dy}{dx}$ is:
a) $\frac{1}{\sqrt{1 - 4x^2}}$
b) $\frac{2}{\sqrt{1 - 2x^2}}$
c) $\frac{2}{\sqrt{1 - 4x^2}}$
d) $-\frac{2}{\sqrt{1 - 4x^2}}$

8. **[Conceptual]** If $y = x^x$ ($x > 0$), then $\frac{dy}{dx}$ equals:
a) $x \cdot x^{x - 1}$
b) $x^x \log_e x$
c) $x^x(\log_e x - 1)$
d) $x^x(1 + \log_e x)$

9. **[Conceptual]** If $x^2 + xy + y^2 = 7$, then $\frac{dy}{dx}$ at the point $(1, 2)$ is:
a) $\frac{4}{5}$
b) $-\frac{4}{5}$
c) $-\frac{5}{4}$
d) $-\frac{3}{5}$

10. **[Conceptual]** If $y = e^{2x} + \sin x$, then $\frac{d^2y}{dx^2}$ at $x = 0$ is:
a) $2$
b) $3$
c) $4$
d) $5$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Let $f(x) = x^3 + x^2 f'(1) + 2x f''(2) + f'''(3)$, $x \in \mathbb{R}$. Then the value of $f'(5)$ is:
a) $\frac{117}{5}$
b) $\frac{657}{5}$
c) $\frac{2}{5}$
d) $\frac{62}{5}$

12. **[JEE Main 2024 Apr — 04 Apr Shift 1]** Let $f(x) = x^5 + 2e^{x/4}$ for all $x \in \mathbb{R}$. Consider a function $g(x)$ such that $(g \circ f)(x) = x$ for all $x \in \mathbb{R}$. Then the value of $8g'(2)$ is:
a) $2$
b) $8$
c) $4$
d) $16$

13. **[JEE Main 2024 Apr — 06 Apr Shift 2]** Suppose for a differentiable function $h$, $h(0) = 0$, $h(1) = 1$, and $h'(0) = h'(1) = 2$. If $g(x) = h(e^x)e^{h(x)}$, then $g'(0)$ is equal to:
a) $5$
b) $4$
c) $8$
d) $3$

14. **[JEE Main 2024 Apr — 09 Apr Shift 2]** If $\log_e y = 3\sin^{-1} x$, then $(1 - x^2)y'' - xy'$ at $x = \frac{1}{2}$ is equal to:
a) $3e^{\pi/6}$
b) $9e^{\pi/2}$
c) $3e^{\pi/2}$
d) $9e^{\pi/6}$

15. **[JEE Main 2023 Apr — 06 Apr Shift 1]** If $2x^y + 3y^x = 20$, then $\frac{dy}{dx}$ at $(2, 2)$ is equal to:
a) $-\left(\frac{2 + \log_e 8}{3 + \log_e 4}\right)$
b) $-\left(\frac{3 + \log_e 16}{4 + \log_e 8}\right)$
c) $-\left(\frac{3 + \log_e 8}{2 + \log_e 4}\right)$
d) $-\left(\frac{3 + \log_e 4}{2 + \log_e 8}\right)$

### Answer Key (Topic 7.4)

1. a
2. c
3. b
4. d
5. b
6. a
7. c
8. d
9. b
10. c
11. a
12. d
13. b
14. b
15. a

### Step-by-Step Solutions (Topic 7.4)

1. **a:** Apply power rule term by term: $5x^4 - 3(2x) + 0 = 5x^4 - 6x$.
2. **c:** Product rule: $(x)'e^x + x(e^x)' = 1 \cdot e^x + xe^x = e^x(x + 1)$.
3. **b:** Chain rule: $(-\sin 3x) \cdot (3x)' = -3\sin 3x$.
4. **d:** Chain rule: $\frac{1}{x^2 + 1} \cdot \frac{d}{dx}(x^2 + 1) = \frac{2x}{x^2 + 1}$.
5. **b:** Standard inverse trigonometric derivative: $\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}$.
6. **a:** Quotient rule: $\frac{(\sin x)' \cdot x - \sin x \cdot (x)'}{x^2} = \frac{x\cos x - \sin x}{x^2}$.
7. **c:** Chain rule: $\frac{1}{\sqrt{1 - (2x)^2}} \cdot 2 = \frac{2}{\sqrt{1 - 4x^2}}$.
8. **d:** Take $\ln$: $\ln y = x\ln x$. Differentiate: $\frac{1}{y}y' = 1 \cdot \ln x + x \cdot \frac{1}{x} = 1 + \ln x$. Multiply by $y = x^x$: $y' = x^x(1 + \ln x)$.
9. **b:** Differentiate implicitly: $2x + (1 \cdot y + x y') + 2yy' = 0$. Plug in $(x, y) = (1, 2)$: $2 + 2 + y' + 4y' = 0 \implies 5y' = -4 \implies y' = -\frac{4}{5}$.
10. **c:** First derivative: $y' = 2e^{2x} + \cos x$. Second derivative: $y'' = 4e^{2x} - \sin x$. At $x = 0$: $y''(0) = 4e^0 - \sin 0 = 4$.
11. **a:** Notice $f'(1), f''(2), f'''(3)$ are just **constants**! Put $a = f'(1)$, $b = f''(2)$, $c = f'''(3)$, so $f(x) = x^3 + ax^2 + 2bx + c$.
    - $f'(x) = 3x^2 + 2ax + 2b \implies a = f'(1) = 3 + 2a + 2b \implies a = -3 - 2b$.
    - $f''(x) = 6x + 2a \implies b = f''(2) = 12 + 2a$.
    - $f'''(x) = 6 \implies c = 6$.
    Substitute $a = -3 - 2b$ into $b = 12 + 2a$: $b = 12 - 6 - 4b = 6 - 4b \implies 5b = 6 \implies b = \frac{6}{5}$.
    Then $a = -3 - \frac{12}{5} = -\frac{27}{5}$.
    Now $f'(5) = 3(25) + 2a(5) + 2b = 75 + 10\left(-\frac{27}{5}\right) + 2\left(\frac{6}{5}\right) = 75 - 54 + \frac{12}{5} = 21 + \frac{12}{5} = \frac{117}{5}$.
12. **d:** Differentiate $(g \circ f)(x) = x$ via Chain Rule: $g'(f(x)) \cdot f'(x) = 1$. To get $g'(2)$, solve $f(x) = 2$: try $x = 0 \implies f(0) = 0 + 2e^0 = 2$! (Since $f'(x) = 5x^4 + \frac{1}{2}e^{x/4} > 0$, $x = 0$ is unique.) Evaluate $f'(0) = 0 + \frac{1}{2}e^0 = \frac{1}{2}$. Therefore $g'(2) = \frac{1}{f'(0)} = 2$, so $8g'(2) = 16$.
13. **b:** Apply Product Rule and Chain Rule to $g(x) = h(e^x) e^{h(x)}$:
    $$g'(x) = h'(e^x) \cdot e^x \cdot e^{h(x)} + h(e^x) \cdot e^{h(x)} \cdot h'(x)$$
    Substitute $x = 0$ (using $e^0 = 1$, $h(0) = 0$, $h(1) = 1$, $h'(0) = h'(1) = 2$):
    $$g'(0) = h'(1) \cdot 1 \cdot e^{h(0)} + h(1) \cdot e^{h(0)} \cdot h'(0) = 2(1)(1) + 1(1)(2) = 4$$
14. **b:** Differentiate $\ln y = 3\sin^{-1} x$:
    $$\frac{y'}{y} = \frac{3}{\sqrt{1 - x^2}} \implies \sqrt{1 - x^2}\,y' = 3y$$
    Differentiate both sides again:
    $$\sqrt{1 - x^2}\,y'' + y'\cdot\frac{-x}{\sqrt{1 - x^2}} = 3y'$$
    Multiply throughout by $\sqrt{1 - x^2}$:
    $$(1 - x^2)y'' - xy' = 3\sqrt{1 - x^2}\,y' = 3(3y) = 9y$$
    At $x = \frac{1}{2}$: $\sin^{-1}\left(\frac{1}{2}\right) = \frac{\pi}{6}$, so $\ln y = 3\left(\frac{\pi}{6}\right) = \frac{\pi}{2} \implies y = e^{\pi/2}$. Thus $(1 - x^2)y'' - xy' = 9e^{\pi/2}$.
15. **a:** Differentiate $2x^y + 3y^x = 20$ term by term using $(u^v)' = u^v(v'\ln u + \frac{vu'}{u})$:
    $$2x^y\left(y'\ln x + \frac{y}{x}\right) + 3y^x\left(\ln y + \frac{x}{y}y'\right) = 0$$
    Substitute $(x, y) = (2, 2)$ immediately (note $2^2 = 4$):
    $$8(y'\ln 2 + 1) + 12(\ln 2 + y') = 0 \implies y'(8\ln 2 + 12) = -(8 + 12\ln 2)$$
    Divide top and bottom by $4$:
    $$y' = -\frac{2 + 3\ln 2}{3 + 2\ln 2} = -\left(\frac{2 + \log_e 8}{3 + \log_e 4}\right)$$

---

## Topic 7.5: Applications of Derivatives — Rate of Change, Monotonicity (Increasing/Decreasing) & Maxima/Minima of One Variable

### Full Detailed Explanation

#### Everyday Intuition
Now comes the real payoff of calculus! Think of hiking over a hilly trail described by height $y = f(x)$:
- **Rate of change ($\frac{dy}{dt}$):** Tells you how fast something grows or shrinks every second — like how fast a balloon's volume grows as you pump air in, or how fast a puddle shrinks in the sun.
- **Monotonicity (sign of $f'(x)$):** When the slope is **positive** ($f'(x) > 0$), you are climbing **uphill** (increasing). When the slope is **negative** ($f'(x) < 0$), you are walking **downhill** (decreasing).
- **Maxima and Minima (tops & bottoms):** At every smooth **hilltop** (local maximum) and every smooth **valley bottom** (local minimum), the trail is momentarily **flat** ($f'(x) = 0$)! Checking which side slopes up and which slopes down — or checking the curve's bend ($f''(x)$) — tells you immediately whether you found a peak, a valley, or just a flat resting ledge!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 246" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Increasing, Decreasing, Local Maximum, Local Minimum and Sign Chart" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="234" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Reading Peaks, Valleys &amp; Slope Signs Directly From f′(x)</text>

  <!-- Axes -->
  <line x1="48" y1="158" x2="592" y2="158" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.1"/>
  <line x1="68" y1="46" x2="68" y2="168" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.1"/>

  <!-- Smooth cubic-like wave: rising (68->220), falling (220->410), rising (410->570) -->
  <path d="M 88 152 C 138 148, 165 68, 220 68 C 280 68, 345 142, 410 142 C 470 142, 515 74, 565 54" fill="none" stroke="#2563EB" stroke-width="2.8"/>

  <!-- Flat tangents at max and min -->
  <line x1="176" y1="68" x2="264" y2="68" stroke="#0F9D58" stroke-width="1.8" stroke-dasharray="5 3"/>
  <line x1="366" y1="142" x2="454" y2="142" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="5 3"/>
  <circle cx="220" cy="68" r="5" fill="#0F9D58"/>
  <circle cx="410" cy="142" r="5" fill="#DC2626"/>

  <!-- Drop lines to x-axis -->
  <line x1="220" y1="73" x2="220" y2="158" stroke="#64748B" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="410" y1="147" x2="410" y2="158" stroke="#64748B" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Peak/valley labels -->
  <text x="220" y="57" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Local Max (f′ = 0, f″ &lt; 0)</text>
  <text x="410" y="131" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">Local Min (f′ = 0, f″ &gt; 0)</text>
  <text x="128" y="106" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" fill="#0F9D58">Increasing ↗</text>
  <text x="315" y="106" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#DC2626">Decreasing ↘</text>
  <text x="530" y="104" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#0F9D58">Increasing ↗</text>

  <!-- Sign chart strip -->
  <text x="58" y="191" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="end" fill="currentColor">f′(x)</text>
  <line x1="72" y1="187" x2="584" y2="187" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/>
  <rect x="76" y="175" width="140" height="24" rx="4" fill="#0F9D58" fill-opacity="0.16"/>
  <text x="146" y="191" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">+  (up)</text>
  <rect x="224" y="175" width="182" height="24" rx="4" fill="#DC2626" fill-opacity="0.15"/>
  <text x="315" y="191" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">−  (down)</text>
  <rect x="414" y="175" width="166" height="24" rx="4" fill="#0F9D58" fill-opacity="0.16"/>
  <text x="497" y="191" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">+  (up)</text>
  <circle cx="220" cy="187" r="4" fill="#B8860B"/>
  <circle cx="410" cy="187" r="4" fill="#B8860B"/>
  <text x="220" y="213" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#B8860B">x₁ (+ → −)</text>
  <text x="410" y="213" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#B8860B">x₂ (− → +)</text>

  <text x="320" y="231" font-family="system-ui,sans-serif" font-size="10.2" text-anchor="middle" fill="#64748B">Always test closed-interval endpoints a and b alongside critical points when finding Global Max / Min!</text>
</svg>

1. **Rate of Change of Quantities (Related Rates):**
   - If $y = f(x)$, then $\frac{dy}{dx}$ is the instantaneous rate of change of $y$ with respect to $x$.
   - When both $x$ and $y$ change with time $t$, use the **Chain Rule**:
     $$\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}$$
   - **Sign convention:** **Positive** rate means the quantity is **increasing**; **negative** rate means the quantity is **decreasing** (e.g., leaking water or melting ice gives $\frac{dV}{dt} < 0$).
   - **4-Step Recipe:** (1) Name variables and list known/wanted rates; (2) Write the geometry formula linking them (e.g., $V = \frac{4}{3}\pi r^3$, $A = \pi r^2$, $x^2 + y^2 = L^2$); (3) Differentiate both sides with respect to $t$; (4) Plug in the snapshot numbers **only AFTER differentiating**!

2. **Monotonic Functions (Increasing & Decreasing):**
   - **Strictly increasing** on interval $I$: $x_1 < x_2 \implies f(x_1) < f(x_2)$. Test: $f'(x) > 0$ on $I$ (or $f'(x) \ge 0$ with $f'(x) = 0$ only at isolated points, like $x^3$ at $x = 0$).
   - **Strictly decreasing** on interval $I$: $x_1 < x_2 \implies f(x_1) > f(x_2)$. Test: $f'(x) < 0$ on $I$ (or $f'(x) \le 0$ with only isolated zeros).
   - **Wavy-Curve Sign-Chart Method (Fastest!):**
     1. Compute $f'(x)$ and factor it completely (numerator AND denominator!).
     2. Mark all **critical points** (where $f'(x) = 0$ or $f'(x)$ is undefined) on the number line.
     3. Pick a simple test value in each interval (or use sign-flip rule: sign **flips** across odd-power factors and **stays same** across even-power factors!).
     4. `$+$` regions $\implies$ increasing; `$-$` regions $\implies$ decreasing!

3. **Local Maxima & Local Minima (Two Reliable Tests):**
   - First find all **critical points** inside the domain: points $c$ where either **$f'(c) = 0$** OR **$f'(c)$ does not exist** (like sharp corners of $|x|$!).
   - **First Derivative Test (works every single time — even at sharp corners!):** Move left-to-right across $c$:
     - $f'$ flips **`$+$` $\to$ `$-$`** (up then down) $\implies$ **Local Maximum** at $x = c$.
     - $f'$ flips **`$-$` $\to$ `$+$`** (down then up) $\implies$ **Local Minimum** at $x = c$.
     - $f'$ keeps **same sign** (`$+$` $\to$ `$+$` or `$-$` $\to$ `$-$`) $\implies$ **Neither** (called a **point of inflection**, e.g., $x^3$ at $x = 0$).
   - **Second Derivative Test (super quick when $f'(c) = 0$ and $f''$ is easy!):**
     - $f'(c) = 0$ and **$f''(c) < 0$** (curves downward like $\cap$) $\implies$ **Local Maximum**!
     - $f'(c) = 0$ and **$f''(c) > 0$** (curves upward like $\cup$) $\implies$ **Local Minimum**!
     - $f'(c) = 0$ and **$f''(c) = 0$** $\implies$ **Test fails** (inconclusive — go back to the First Derivative Test!).

4. **Absolute (Global) Maximum & Minimum on a Closed Interval $[a, b]$:**
   A continuous function on $[a, b]$ ALWAYS attains both a global maximum and a global minimum. Just evaluate $f(x)$ at:
   1. Every critical point $c \in (a, b)$, **AND**
   2. Both **endpoints** $x = a$ and $x = b$!
   The **largest** number is the absolute maximum ($M$), and the **smallest** is the absolute minimum ($m$).

5. **Word-Problem Optimization Recipe:**
   Write the quantity to maximize/minimize (volume, area, cost, product) in terms of **one single variable** using the given constraint, find its valid domain, solve $f'(x) = 0$, confirm max/min via $f''$ or First Derivative Test, and read carefully what the question asks (value of $x$, surface area, max volume, etc.!).

#### Formulas, Symbols & Conditions
- Chain rule for time rates: $\frac{dQ}{dt} = \frac{dQ}{dx}\cdot\frac{dx}{dt}$.
- Common Class 10 mensuration formulas for rate/optimization problems:
  - Circle: $A = \pi r^2$, $C = 2\pi r$.
  - Sphere: $V = \frac{4}{3}\pi r^3$, $S = 4\pi r^2$.
  - Cylinder (radius $r$, height $h$): $V = \pi r^2 h$, curved area $= 2\pi r h$.
  - Cone (radius $r$, height $h$, slant $l$): $V = \frac{1}{3}\pi r^2 h$, $l = \sqrt{r^2 + h^2}$.
  - Cube (edge $a$): $V = a^3$, $S = 6a^2$. Open cuboid box ($l, b, h$): $V = lbh$, $S = lb + 2(l + b)h$.
- Monotonicity tests on open interval $(a, b)$:
$$f'(x) > 0 \implies \text{strictly increasing}, \qquad f'(x) < 0 \implies \text{strictly decreasing}$$
- Second derivative test at stationary point $c$ ($f'(c) = 0$):
$$f''(c) < 0 \implies \text{local max}, \qquad f''(c) > 0 \implies \text{local min}, \qquad f''(c) = 0 \implies \text{use 1st derivative test}$$

#### Common Mistakes & Traps
- **Trap 1 (Substituting constant numbers *before* differentiating!):** If $r = 7$ at the instant asked, plugging $r = 7$ into $A = \pi r^2$ gives $A = 49\pi$, whose derivative is $0$! Always differentiate the formula first, then substitute $r = 7$.
- **Trap 2 (Opposite sign intuition in Second Derivative Test):** Students often think $f''(c) > 0$ means "maximum". Remember: **$f'' > 0$ means smiling cup $\cup$ (bottom = minimum)**; **$f'' < 0$ means frowning cap $\cap$ (top = maximum)**!
- **Trap 3 (Forgetting endpoints on $[a, b]$):** The highest or lowest point of a curve on $[a, b]$ very often sits at the boundary $x = a$ or $x = b$ rather than where $f'(x) = 0$!
- **Trap 4 (Joining intervals across a discontinuity!):** For $f(x) = \frac{1}{x}$, $f'(x) = -\frac{1}{x^2} < 0$ on $(-\infty, 0)$ and $(0, \infty)$. It is **NOT** decreasing on all of $\mathbb{R} - \{0\}$ combined (since $f(-1) = -1 < 1 = f(1)$!). Always write separate intervals with "$\cup$" as the union of disjoint intervals.
- **Trap 5 (Ignoring non-differentiable critical points):** At $x = 0$, $f(x) = |x|$ has a clear local minimum even though $f'(0)$ does not exist!

#### JEE Main Speed Shortcuts
- **Don't ignore even powers in wavy curve:** Factors like $(x - 2)^2$ or $(x - 4)^6$ are always $\ge 0$, so they do **NOT** flip the sign of $f'(x)$ (meaning $x = 2$ or $x = 4$ is NOT a local max or min!).
- **Composite monotonicity using $f''(x) > 0$:** Given $f''(x) > 0$, immediately conclude **$f'(x)$ is strictly increasing** (so $f'(u) > f'(v) \iff u > v$!). This kills JEE Main 2024–2026 abstract monotonicity questions in 30 seconds!
- **AM–GM backup for positive variables:** When maximizing $x^m y^n$ with fixed sum $x + y = S$ ($x, y > 0$), the maximum always occurs when $\frac{x}{m} = \frac{y}{n}$! (Example: maximize $x^2 y$ with $x + y = 20 \implies \frac{x}{2} = \frac{y}{1} \implies x = \frac{40}{3}, y = \frac{20}{3}$!)
- **Open box from square sheet of side $a$:** Maximum volume ALWAYS happens when the cut corner has side $x = \frac{a}{6}$! (For $a = 30$, $x = \frac{30}{6} = 5\text{ cm}$ in 2 seconds!)

---

### Solved Examples (Topic 7.5)

#### Example 1 (Basic Foundation)
**Question:** The radius of a circle increases uniformly at $3\text{ cm/s}$. Find the rate at which its area increases when the radius is $7\text{ cm}$.
**Solution:**
- Step 1: Area formula: $A = \pi r^2$. Given $\frac{dr}{dt} = 3\text{ cm/s}$.
- Step 2: Differentiate both sides with respect to $t$: $\frac{dA}{dt} = 2\pi r \frac{dr}{dt}$.
- Step 3: Plug in $r = 7$ and $\frac{dr}{dt} = 3$: $\frac{dA}{dt} = 2\pi(7)(3) = 42\pi\text{ cm}^2/\text{s}$.

#### Example 2 (Basic Foundation)
**Question:** A $10\text{ m}$ long ladder leans against a vertical wall. If the bottom slides away horizontally at $1.5\text{ m/s}$, how fast is the top sliding down the wall when the bottom is $6\text{ m}$ from the wall?
**Solution:**
- Step 1: Let bottom distance $= x$ and wall height $= y$. By Pythagoras: $x^2 + y^2 = 10^2 = 100$.
- Step 2: At $x = 6$: $36 + y^2 = 100 \implies y^2 = 64 \implies y = 8\text{ m}$.
- Step 3: Differentiate with respect to $t$: $2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0 \implies \frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}$.
- Step 4: Plug in $x = 6, y = 8, \frac{dx}{dt} = 1.5$: $\frac{dy}{dt} = -\frac{6}{8}(1.5) = -1.125\text{ m/s}$.
- Final Answer: The top slides **downward** at $1.125\text{ m/s}$.

#### Example 3 (Application)
**Question:** Find the intervals where $f(x) = 2x^3 - 9x^2 + 12x + 5$ is strictly increasing and strictly decreasing.
**Solution:**
- Step 1: Differentiate: $f'(x) = 6x^2 - 18x + 12 = 6(x^2 - 3x + 2) = 6(x - 1)(x - 2)$.
- Step 2: Critical points: $x = 1$ and $x = 2$.
- Step 3: Sign chart of $f'(x)$:
  - $x < 1$ (test $0$): $6(-1)(-2) = +12 > 0$ (increasing).
  - $1 < x < 2$ (test $1.5$): $6(0.5)(-0.5) < 0$ (decreasing).
  - $x > 2$ (test $3$): $6(2)(1) = +12 > 0$ (increasing).
- Final Answer: Strictly increasing on $(-\infty, 1) \cup (2, \infty)$; strictly decreasing on $(1, 2)$.

#### Example 4 (Application)
**Question:** Find the absolute maximum and absolute minimum values of $f(x) = x^3 - 6x^2 + 9x + 2$ on $[0, 4]$.
**Solution:**
- Step 1: $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0 \implies x = 1, 3$ (both lie inside $[0, 4]$).
- Step 2: Evaluate $f$ at critical points **and** both endpoints:
  - $f(0) = 2$
  - $f(1) = 1 - 6 + 9 + 2 = 6$
  - $f(3) = 27 - 54 + 27 + 2 = 2$
  - $f(4) = 64 - 96 + 36 + 2 = 6$
- Final Answer: Absolute maximum $= 6$ (at $x = 1, 4$); absolute minimum $= 2$ (at $x = 0, 3$).

#### Example 5 (JEE Main Entrance Level)
**Question:** Divide $20$ into two positive parts $x$ and $y$ such that $x^2 y$ is maximum. Find the parts and the maximum value.
**Solution:**
- Step 1: Constraint $x + y = 20 \implies y = 20 - x$, with $0 < x < 20$.
- Step 2: Objective function: $P(x) = x^2(20 - x) = 20x^2 - x^3$.
- Step 3: Differentiate: $P'(x) = 40x - 3x^2 = x(40 - 3x) = 0$. Since $x > 0$, $x = \frac{40}{3}$.
- Step 4: Check Second Derivative: $P''(x) = 40 - 6x \implies P''\left(\frac{40}{3}\right) = 40 - 80 = -40 < 0$ (confirmed **maximum**!).
- Step 5: Then $y = 20 - \frac{40}{3} = \frac{20}{3}$, and $P_{\max} = \left(\frac{40}{3}\right)^2\left(\frac{20}{3}\right) = \frac{32000}{27}$.

---

### Try These (Topic 7.5)

1. **[Conceptual]** The side of a square is increasing at $2\text{ cm/s}$. The rate at which its area increases when its side is $5\text{ cm}$ is:
a) $10\text{ cm}^2/\text{s}$
b) $15\text{ cm}^2/\text{s}$
c) $20\text{ cm}^2/\text{s}$
d) $25\text{ cm}^2/\text{s}$

2. **[Conceptual]** The function $f(x) = x^2 - 4x + 7$ is strictly decreasing on:
a) $(-\infty, 2)$
b) $(2, \infty)$
c) $(-\infty, 4)$
d) $(0, \infty)$

3. **[Conceptual]** The function $f(x) = x^3 - 3x + 2$ has a local **minimum** at:
a) $x = -1$
b) $x = 1$
c) $x = 0$
d) $x = 2$

4. **[Conceptual]** If $f'(c) = 0$ and $f''(c) < 0$, then $x = c$ is a point of:
a) Local maximum
b) Local minimum
c) Inflection (neither max nor min)
d) Discontinuity

5. **[Conceptual]** At $x = 0$, the function $f(x) = x^3$ has:
a) A local maximum
b) A local minimum
c) Both maximum and minimum
d) Neither a local maximum nor a local minimum

6. **[Conceptual]** The minimum value of $f(x) = x + \frac{1}{x}$ for $x > 0$ is:
a) $1$
b) $2$
c) $\frac{1}{2}$
d) $0$

7. **[Conceptual]** The function $f(x) = x^3 + x$ on $\mathbb{R}$ is:
a) Strictly decreasing everywhere
b) Increasing for $x > 0$ and decreasing for $x < 0$
c) Strictly increasing everywhere
d) Constant

8. **[Conceptual]** The absolute maximum value of $f(x) = 2x^3 - 3x^2$ on the closed interval $[-1, 2]$ is:
a) $0$
b) $2$
c) $3$
d) $4$

9. **[Conceptual]** Two non-negative numbers whose sum is $12$ and whose product is maximum are:
a) $8$ and $4$
b) $6$ and $6$
c) $10$ and $2$
d) $9$ and $3$

10. **[Conceptual]** The volume of a sphere is increasing at $4\pi\text{ cm}^3/\text{s}$. At the instant when the radius is $1\text{ cm}$, the rate of increase of the radius is:
a) $1\text{ cm/s}$
b) $2\text{ cm/s}$
c) $4\text{ cm/s}$
d) $\frac{1}{2}\text{ cm/s}$

11. **[JEE Main 2025 Jan]** A spherical chocolate ball has a layer of ice-cream of uniform thickness around it. When the thickness of the ice-cream layer is $1\text{ cm}$, the ice-cream melts at the rate of $81\text{ cm}^3/\text{min}$ and the thickness of the ice-cream layer decreases at the rate of $\frac{1}{4\pi}\text{ cm/min}$. The surface area (in $\text{cm}^2$) of the chocolate ball (without the ice-cream layer) is:
a) $196\pi$
b) $256\pi$
c) $225\pi$
d) $128\pi$

12. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Let $f(x) = x^{2025} - x^{2000}$, $x \in [0, 1]$, and let the minimum value of $f(x)$ in $[0, 1]$ be $(80)^{80}(n)^{-81}$. Then $n$ is equal to:
a) $-40$
b) $-41$
c) $-80$
d) $-81$

13. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Consider the following three statements for the function $f : (0, \infty) \to \mathbb{R}$ defined by $f(x) = |\log_e x| - |x - 1|$:
(I) $f$ is differentiable at all $x > 0$.
(II) $f$ is increasing in $(0, 1)$.
(III) $f$ is decreasing in $(1, \infty)$.
Then:
a) All (I), (II) and (III) are TRUE
b) Only (II) and (III) are TRUE
c) Only (I) is TRUE
d) Only (I) and (III) are TRUE

14. **[JEE Main 2025 Apr]** If the function $f(x) = 2x^3 - 9ax^2 + 12a^2 x + 1$, where $a > 0$, attains its local maximum and local minimum values at $p$ and $q$, respectively, such that $p^2 = q$, then $f(3)$ is equal to:
a) $55$
b) $10$
c) $23$
d) $37$

15. **[JEE Main 2023 Apr — 10 Apr Shift 1]** A square piece of tin of side $30\text{ cm}$ is to be made into a box without top by cutting a square from each corner and folding up the flaps to form a box. If the volume of the box is maximum, then its surface area (in $\text{cm}^2$) is equal to:
a) $800$
b) $675$
c) $1025$
d) $900$

### Answer Key (Topic 7.5)

1. c
2. a
3. b
4. a
5. d
6. b
7. c
8. d
9. b
10. a
11. b
12. d
13. d
14. d
15. a

### Step-by-Step Solutions (Topic 7.5)

1. **c:** Area $A = s^2 \implies \frac{dA}{dt} = 2s\frac{ds}{dt} = 2(5)(2) = 20\text{ cm}^2/\text{s}$.
2. **a:** $f'(x) = 2x - 4 < 0 \iff x < 2$, so strictly decreasing on $(-\infty, 2)$.
3. **b:** $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1) = 0 \implies x = \pm 1$. Now $f''(x) = 6x$. At $x = 1$, $f''(1) = 6 > 0$, confirming a local minimum.
4. **a:** $f''(c) < 0$ means the graph bends downward (concave down like $\cap$) around the flat point $c$, so $x = c$ is a local maximum.
5. **d:** $f'(x) = 3x^2 \ge 0$ for all $x \in \mathbb{R}$. It is positive on both sides of $0$, so $f$ keeps strictly increasing right through $0$ — neither a local max nor a local min.
6. **b:** $f'(x) = 1 - \frac{1}{x^2} = 0 \implies x = 1$ (since $x > 0$). Also $f''(x) = \frac{2}{x^3} > 0$, confirming minimum. Minimum value $= f(1) = 1 + 1 = 2$.
7. **c:** $f'(x) = 3x^2 + 1 \ge 1 > 0$ for all $x \in \mathbb{R}$, so $f$ is strictly increasing everywhere on $\mathbb{R}$.
8. **d:** $f'(x) = 6x^2 - 6x = 6x(x - 1) = 0 \implies x = 0, 1$. Test critical points and endpoints: $f(-1) = -2 - 3 = -5$, $f(0) = 0$, $f(1) = 2 - 3 = -1$, $f(2) = 16 - 12 = 4$. Absolute maximum $= 4$.
9. **b:** Let parts be $x$ and $12 - x$. Product $P(x) = 12x - x^2 \implies P'(x) = 12 - 2x = 0 \implies x = 6$, and $P''(x) = -2 < 0$ (max). Parts are $6$ and $6$.
10. **a:** $V = \frac{4}{3}\pi r^3 \implies \frac{dV}{dt} = 4\pi r^2 \frac{dr}{dt}$. Plug in $\frac{dV}{dt} = 4\pi$ and $r = 1$: $4\pi = 4\pi(1)^2\frac{dr}{dt} \implies \frac{dr}{dt} = 1\text{ cm/s}$.
11. **b:** Let $r$ be the fixed radius of the chocolate ball and $x(t)$ the ice-cream thickness, so total outer radius is $R = r + x$ and $\frac{dR}{dt} = \frac{dx}{dt} = -\frac{1}{4\pi}\text{ cm/min}$. Total volume is $V = \frac{4}{3}\pi R^3$, so:
    $$\frac{dV}{dt} = 4\pi R^2 \frac{dR}{dt} \implies -81 = 4\pi R^2\left(-\frac{1}{4\pi}\right) \implies R^2 = 81 \implies R = 9\text{ cm}$$
    When thickness $x = 1\text{ cm}$, the chocolate ball radius is $r = R - 1 = 8\text{ cm}$. Its surface area is $4\pi r^2 = 4\pi(64) = 256\pi\text{ cm}^2$.
12. **d:** Differentiate: $f'(x) = 2025x^{2024} - 2000x^{1999} = 25x^{1999}(81x^{25} - 80)$. Setting $f'(x) = 0$ on $(0, 1)$ gives $x^{25} = \frac{80}{81}$. Since $f'(x) < 0$ for $0 < x < \left(\frac{80}{81}\right)^{1/25}$ and $f'(x) > 0$ after it, and $f(0) = f(1) = 0$, the minimum occurs at $x^{25} = \frac{80}{81}$. Note $2000 = 25 \times 80$:
    $$f_{\min} = x^{2000}(x^{25} - 1) = \left(\frac{80}{81}\right)^{80}\left(\frac{80}{81} - 1\right) = -\frac{(80)^{80}}{(81)^{81}} = (80)^{80}(-81)^{-81}$$
    (since $81$ is odd, $(-81)^{-81} = -(81)^{-81}$). Comparing gives $n = -81$.
13. **d:** Split $f(x) = |\log_e x| - |x - 1|$ at $x = 1$:
    - For $0 < x < 1$: $\log_e x < 0$ and $x - 1 < 0$, so $f(x) = -\log_e x + (x - 1)$. Differentiate: $f'(x) = -\frac{1}{x} + 1 = \frac{x - 1}{x} < 0$ (**decreasing** on $(0, 1)$ $\implies$ (II) is **FALSE**).
    - For $x > 1$: $\log_e x > 0$ and $x - 1 > 0$, so $f(x) = \log_e x - (x - 1)$. Differentiate: $f'(x) = \frac{1}{x} - 1 = \frac{1 - x}{x} < 0$ (**decreasing** on $(1, \infty)$ $\implies$ (III) is **TRUE**).
    - At $x = 1$: $f(1) = 0$, $\text{LHL} = \text{RHL} = 0$ (continuous), $\text{LHD} = \lim_{x \to 1^-} \frac{x - 1}{x} = 0$, and $\text{RHD} = \lim_{x \to 1^+} \frac{1 - x}{x} = 0$. Since $\text{LHD} = \text{RHD} = 0$, $f$ is differentiable at $x = 1$ too, hence differentiable for all $x > 0$ ((I) is **TRUE**).
    Therefore only (I) and (III) are TRUE.
14. **d:** $f'(x) = 6x^2 - 18ax + 12a^2 = 6(x - a)(x - 2a)$. Since $a > 0$, $a < 2a$. Sign chart of $f'$ is `$+$` on $(-\infty, a)$, `$-$` on $(a, 2a)$, `$+$` on $(2a, \infty)$. Thus local max is at $p = a$ and local min is at $q = 2a$. Condition $p^2 = q$ gives $a^2 = 2a \implies a = 2$ (as $a > 0$). So $f(x) = 2x^3 - 18x^2 + 48x + 1$, giving $f(3) = 2(27) - 18(9) + 48(3) + 1 = 54 - 162 + 144 + 1 = 37$.
15. **a:** Let each cut corner square have side $x\text{ cm}$ ($0 < x < 15$). Box dimensions are $(30 - 2x) \times (30 - 2x) \times x$. Volume is $V(x) = x(30 - 2x)^2$. Differentiate:
    $$V'(x) = (30 - 2x)^2 + x \cdot 2(30 - 2x)(-2) = (30 - 2x)(30 - 6x) = 0$$
    Valid root is $x = 5\text{ cm}$ (since $x = 15$ gives zero box). Surface area of the open box $= \text{base} + 4 \text{ side walls} = (20)^2 + 4(20)(5) = 400 + 400 = 800\text{ cm}^2$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2025 Apr]** If $\lim_{x \to 0} \frac{\cos(2x) + a\cos(4x) - b}{x^4}$ is finite, then $(a + b)$ is equal to:
a) $\frac{1}{2}$
b) $0$
c) $3$
d) $-1$

2. **[JEE Main 2025 Apr]** For $\alpha, \beta, \gamma \in \mathbb{R}$, if $\lim_{x \to 0} \frac{x^2\sin\alpha x + (\gamma - 1)e^{x^2}}{\sin 2x - \beta x} = 3$, then $\beta + \gamma - \alpha$ is equal to:
a) $7$
b) $4$
c) $6$
d) $-1$

3. **[JEE Main 2025 Apr]** Given below are two statements:
Statement I: $\lim_{x \to 0}\left(\frac{\tan^{-1} x + \log_e\sqrt{\frac{1 + x}{1 - x}} - 2x}{x^5}\right) = \frac{2}{5}$.
Statement II: $\lim_{x \to 1}\left(x^{\frac{2}{1 - x}}\right) = \frac{1}{e^2}$.
In the light of the above statements, choose the correct answer from the options given below:
a) Statement I is false but Statement II is true
b) Statement I is true but Statement II is false
c) Both Statement I and Statement II are false
d) Both Statement I and Statement II are true

4. **[JEE Main 2025 Apr]** If $\lim_{x \to 1^+} \frac{(x - 1)(6 + \lambda\cos(x - 1)) + \mu\sin(1 - x)}{(x - 1)^3} = -1$, where $\lambda, \mu \in \mathbb{R}$, then $\lambda + \mu$ is equal to:
a) $18$
b) $20$
c) $19$
d) $17$

5. **[JEE Main 2025 Jan]** $\lim_{x \to \infty} \frac{(2x^2 - 3x + 5)(3x - 1)^{x/2}}{(3x^2 + 5x + 4)\sqrt{(3x + 2)^x}}$ is equal to:
a) $\frac{2}{\sqrt{3e}}$
b) $\frac{2e}{\sqrt{3}}$
c) $\frac{2}{3\sqrt{e}}$
d) $2e$

6. **[JEE Main 2024 Jan — 27 Jan Shift 2]** If $\lim_{x \to 0} \frac{3 + \alpha\sin x + \beta\cos x + \log_e(1 - x)}{3\tan^2 x} = \frac{1}{3}$, then $2\alpha - \beta$ is equal to:
a) $2$
b) $7$
c) $5$
d) $1$

7. **[JEE Main 2024 Jan — 27 Jan Shift 1]** If $a = \lim_{x \to 0} \frac{\sqrt{1 + \sqrt{1 + x^4}} - \sqrt{2}}{x^4}$ and $b = \lim_{x \to 0} \frac{\sin^2 x}{\sqrt{2} - \sqrt{1 + \cos x}}$, then the value of $ab^3$ is:
a) $36$
b) $32$
c) $25$
d) $30$

8. **[JEE Main 2021 Aug — 31 Aug Shift 2]** If $\alpha = \lim_{x \to \pi/4} \frac{\tan^3 x - \tan x}{\cos\left(x + \frac{\pi}{4}\right)}$ and $\beta = \lim_{x \to 0} (\cos x)^{\cot x}$ are the roots of the equation $ax^2 + bx - 4 = 0$, then the ordered pair $(a, b)$ is:
a) $(1, -3)$
b) $(-1, 3)$
c) $(-1, -3)$
d) $(1, 3)$

9. **[JEE Main 2021 Aug — 27 Aug Shift 2]** If $\lim_{x \to \infty}\left(\sqrt{x^2 - x + 1} - ax\right) = b$, then the ordered pair $(a, b)$ is:
a) $(1, 1)$
b) $\left(1, -\frac{1}{2}\right)$
c) $\left(-1, \frac{1}{2}\right)$
d) $\left(-1, -\frac{1}{2}\right)$

10. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let $[t]$ denote the greatest integer less than or equal to $t$. If the function
$$f(x) = \begin{cases} b^2\sin\left(\frac{\pi}{2}\left[\frac{\pi}{2}(\cos x + \sin x)\cos x\right]\right), & x < 0 \\ a, & x = 0 \\ \frac{\sin x - \frac{1}{2}\sin 2x}{x^3}, & x > 0 \end{cases}$$
is continuous at $x = 0$, then $a^2 + b^2$ is equal to:
a) $\frac{5}{8}$
b) $\frac{1}{2}$
c) $\frac{9}{16}$
d) $\frac{3}{4}$

11. **[JEE Main 2025 Jan]** If the function
$$f(x) = \begin{cases} \frac{2\bigl(\sin(k_1 + 1)x + \sin(k_2 - 1)x\bigr)}{x}, & x < 0 \\ 4, & x = 0 \\ \frac{2}{x}\log_e\left(\frac{2 + k_1 x}{2 + k_2 x}\right), & x > 0 \end{cases}$$
is continuous at $x = 0$, then $k_1^2 + k_2^2$ is equal to:
a) $20$
b) $5$
c) $8$
d) $10$

12. **[JEE Main 2025 Jan]** Let $[x]$ denote the greatest integer function, and let $m$ and $n$ respectively be the numbers of points where the function $f(x) = [x] + |x - 2|$, $-2 < x < 3$, is not continuous and not differentiable. Then $m + n$ is equal to:
a) $6$
b) $8$
c) $9$
d) $7$

13. **[JEE Main 2024 Apr — 05 Apr Shift 1]** If the function $f(x) = \frac{\sin 3x + \alpha\sin x - \beta\cos 3x}{x^3}$, $x \in \mathbb{R}$, is continuous at $x = 0$, then $f(0)$ is equal to:
a) $2$
b) $-2$
c) $4$
d) $-4$

14. **[JEE Main 2025 Jan]** Let the function $f(x) = (x^2 + 1)|x^2 - ax + 2| + \cos|x|$ be not differentiable at the two points $x = \alpha = 2$ and $x = \beta$. Then the distance of the point $(\alpha, \beta)$ from the line $12x + 5y + 10 = 0$ is equal to:
a) $5$
b) $4$
c) $3$
d) $2$

15. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Let $f : \mathbb{R} \to \mathbb{R}$ be defined as
$$f(x) = \begin{cases} \frac{a - b\cos 2x}{x^2}, & x < 0 \\ x^2 + cx + 2, & 0 \le x \le 1 \\ 2x + 1, & x > 1 \end{cases}$$
If $f$ is continuous everywhere in $\mathbb{R}$ and $m$ is the number of points where $f$ is NOT differentiable, then $m + a + b + c$ equals:
a) $1$
b) $4$
c) $3$
d) $2$

16. **[JEE Main 2024 Apr — 09 Apr Shift 1]** Let $f(x) = ax^3 + bx^2 + cx + 41$ be such that $f(1) = 40$, $f'(1) = 2$ and $f''(1) = 4$. Then $a^2 + b^2 + c^2$ is equal to:
a) $73$
b) $62$
c) $51$
d) $54$

17. **[JEE Main 2021 Aug — 27 Aug Shift 2]** If $y(x) = \cot^{-1}\left(\frac{\sqrt{1 + \sin x} + \sqrt{1 - \sin x}}{\sqrt{1 + \sin x} - \sqrt{1 - \sin x}}\right)$, $x \in \left(\frac{\pi}{2}, \pi\right)$, then $\frac{dy}{dx}$ at $x = \frac{5\pi}{6}$ is:
a) $-\frac{1}{2}$
b) $-1$
c) $\frac{1}{2}$
d) $0$

18. **[JEE Main 2025 Apr]** Let the function $f(x) = \frac{x}{3} + \frac{3}{x} + 3$, $x \neq 0$, be strictly increasing in $(-\infty, \alpha_1) \cup (\alpha_2, \infty)$ and strictly decreasing in $(\alpha_3, \alpha_4) \cup (\alpha_4, \alpha_5)$. Then $\sum_{i=1}^{5} \alpha_i^2$ is equal to:
a) $48$
b) $28$
c) $40$
d) $36$

19. **[JEE Main 2025 Apr]** Let $a > 0$. If the function $f(x) = 6x^3 - 45ax^2 + 108a^2 x + 1$ attains its local maximum and local minimum values at the points $x_1$ and $x_2$ respectively such that $x_1 x_2 = 54$, then $a + x_1 + x_2$ is equal to:
a) $15$
b) $18$
c) $24$
d) $13$

20. **[JEE Main 2024 Jan — 30 Jan Shift 2]** Let $f(x) = (x + 3)^2(x - 2)^3$, $x \in [-4, 4]$. If $M$ and $m$ are the maximum and minimum values of $f$, respectively, in $[-4, 4]$, then the value of $M - m$ is:
a) $600$
b) $392$
c) $608$
d) $108$

21. **[Practice]** The domain of the real function $f(x) = \sqrt{\frac{x - 2}{5 - x}}$ is:
a) $[2, 5]$
b) $[2, 5)$
c) $(2, 5)$
d) $(-\infty, 2] \cup (5, \infty)$

22. **[Practice]** The exact value of $[-1.7] + [2.3] + \{-1.7\}$ is:
a) $0.3$
b) $1.3$
c) $-0.3$
d) $0.6$

23. **[Practice]** If $f(x) = \frac{x + 1}{x - 2}$ ($x \neq 2$), then the inverse function $f^{-1}(x)$ is:
a) $\frac{x - 2}{x + 1}$ ($x \neq -1$)
b) $\frac{2x + 1}{x - 1}$ ($x \neq 1$)
c) $\frac{2x - 1}{x + 1}$ ($x \neq -1$)
d) $\frac{x + 2}{x - 1}$ ($x \neq 1$)

24. **[Practice]** The value of $\lim_{x \to 0} \frac{1 - \cos 6x}{1 - \cos 2x}$ is:
a) $3$
b) $6$
c) $9$
d) $12$

25. **[Practice]** The value of $\lim_{x \to 0} \frac{e^{5x} - e^{2x}}{x}$ is:
a) $2$
b) $3$
c) $5$
d) $7$

26. **[Practice]** The value of $\lim_{x \to 0} \frac{\sin^2(3x)}{x\tan(2x)}$ is:
a) $\frac{9}{2}$
b) $\frac{3}{2}$
c) $3$
d) $\frac{9}{4}$

27. **[Practice]** The value of $\lim_{x \to 0} (1 - 2x)^{3/x}$ is:
a) $e^6$
b) $e^{-2}$
c) $e^{-3}$
d) $e^{-6}$

28. **[Practice]** The value of $\lim_{x \to \infty} \frac{5x^3 - 2x + 1}{2x^3 + 7x^2 - 4}$ is:
a) $0$
b) $\frac{5}{2}$
c) $\frac{2}{5}$
d) $\infty$

29. **[Practice]** The value of $\lim_{x \to 1} \frac{x^4 - 1}{x - 1}$ is:
a) $1$
b) $2$
c) $4$
d) $0$

30. **[Practice]** If $f(x) = \begin{cases} 3x + k, & x \le 2 \\ x^2 + 1, & x > 2 \end{cases}$ is continuous at $x = 2$, then $k$ equals:
a) $-1$
b) $1$
c) $5$
d) $-5$

31. **[Practice]** The number of points in $(-1, 3)$ where $f(x) = |x| + |x - 2| + [x]$ is discontinuous is:
a) $1$
b) $2$
c) $3$
d) $4$

32. **[Practice]** The number of points in $\mathbb{R}$ where $f(x) = (x - 1)|x - 1| + |x + 2|$ is NOT differentiable is:
a) $0$
b) $1$
c) $2$
d) $3$

33. **[Practice]** For $0 < x < \pi$, the derivative of $f(x) = \log_e(\sin x)$ is:
a) $\cot x$
b) $\tan x$
c) $\sec x$
d) $-\cot x$

34. **[Practice]** For $0 < x < \pi$, if $y = \tan^{-1}\left(\frac{1 - \cos x}{\sin x}\right)$, then $\frac{dy}{dx}$ is:
a) $1$
b) $\frac{1}{2}$
c) $-\frac{1}{2}$
d) $2$

35. **[Practice]** If $y = x^2 e^{-x}$, then $\frac{d^2y}{dx^2}$ at $x = 0$ equals:
a) $0$
b) $1$
c) $2$
d) $-2$

36. **[Practice]** If $x^3 + y^3 = 6xy$, then $\frac{dy}{dx}$ at the point $(3, 3)$ is:
a) $1$
b) $0$
c) $-2$
d) $-1$

37. **[Practice]** The edge of a cube is increasing at $2\text{ cm/s}$. When the edge is $4\text{ cm}$, the rate of increase of its total surface area is:
a) $48\text{ cm}^2/\text{s}$
b) $96\text{ cm}^2/\text{s}$
c) $64\text{ cm}^2/\text{s}$
d) $32\text{ cm}^2/\text{s}$

38. **[Practice]** The function $f(x) = x^3 - 6x^2 + 9x + 1$ is strictly decreasing on:
a) $(1, 3)$
b) $(-\infty, 1)$
c) $(3, \infty)$
d) $(0, 3)$

39. **[Practice]** The absolute minimum value of $f(x) = x^4 - 2x^2 + 3$ on $[-2, 2]$ is:
a) $3$
b) $2$
c) $1$
d) $11$

40. **[Practice]** Among all rectangles having a fixed perimeter of $40\text{ cm}$, the maximum possible area is:
a) $80\text{ cm}^2$
b) $96\text{ cm}^2$
c) $100\text{ cm}^2$
d) $120\text{ cm}^2$

### Answer Key (Unit-End Practice Set)

1. a
2. a
3. d
4. a
5. c
6. c
7. b
8. d
9. b
10. d
11. d
12. b
13. d
14. c
15. d
16. c
17. a
18. d
19. b
20. c
21. b
22. a
23. b
24. c
25. b
26. a
27. d
28. b
29. c
30. a
31. c
32. b
33. a
34. b
35. c
36. d
37. b
38. a
39. b
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **a:** Expand numerator up to $x^2$: $\left(1 - \frac{4x^2}{2} + \cdots\right) + a\left(1 - \frac{16x^2}{2} + \cdots\right) - b = (1 + a - b) - (2 + 8a)x^2 + O(x^4)$. For the limit divided by $x^4$ to be finite, lower powers vanish: $2 + 8a = 0 \implies a = -\frac{1}{4}$, and $1 + a - b = 0 \implies b = 1 - \frac{1}{4} = \frac{3}{4}$. Thus $a + b = -\frac{1}{4} + \frac{3}{4} = \frac{1}{2}$.
2. **a:** Expand numerator and denominator near $x = 0$:
   - Numerator: $(\gamma - 1)(1 + x^2 + \cdots) + x^2(\alpha x + \cdots) = (\gamma - 1) + (\gamma - 1)x^2 + \alpha x^3 + O(x^4)$.
   - Denominator: $\left(2x - \frac{8x^3}{6} + \cdots\right) - \beta x = (2 - \beta)x - \frac{4}{3}x^3 + O(x^5)$.
   For a finite nonzero limit: $\gamma - 1 = 0 \implies \gamma = 1$, $2 - \beta = 0 \implies \beta = 2$, and $\frac{\alpha}{-4/3} = 3 \implies \alpha = -4$. Therefore $\beta + \gamma - \alpha = 2 + 1 - (-4) = 7$.
3. **d:**
   - **Statement I:** Note $\log_e\sqrt{\frac{1 + x}{1 - x}} = \frac{1}{2}\bigl(\ln(1 + x) - \ln(1 - x)\bigr) = \frac{1}{2}\left[\left(x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \frac{x^5}{5}\right) - \left(-x - \frac{x^2}{2} - \frac{x^3}{3} - \frac{x^4}{4} - \frac{x^5}{5}\right)\right] + O(x^6) = x + \frac{x^3}{3} + \frac{x^5}{5} + O(x^7)$. Add $\tan^{-1} x = x - \frac{x^3}{3} + \frac{x^5}{5} + O(x^7)$: sum is $2x + \frac{2}{5}x^5 + O(x^7)$. Subtracting $2x$ and dividing by $x^5$ gives $\frac{2}{5}$. **TRUE.**
   - **Statement II:** This is a $1^\infty$ form. Using $e^{\lim g(f - 1)}$: $\exp\left(\lim_{x \to 1} \frac{2}{1 - x}(x - 1)\right) = e^{-2} = \frac{1}{e^2}$. **TRUE.**
   Both statements are true.
4. **a:** Put $h = x - 1 \to 0^+$. Notice $\sin(1 - x) = -\sin h$. The expression becomes:
   $$\frac{h\left(6 + \lambda\left(1 - \frac{h^2}{2} + \cdots\right)\right) - \mu\left(h - \frac{h^3}{6} + \cdots\right)}{h^3} = \frac{(6 + \lambda - \mu)h + \left(-\frac{\lambda}{2} + \frac{\mu}{6}\right)h^3 + O(h^5)}{h^3}$$
   For limit $-1$: $6 + \lambda - \mu = 0 \implies \mu - \lambda = 6$, and $-\frac{\lambda}{2} + \frac{\mu}{6} = -1 \implies -3\lambda + \mu = -6$. Subtracting the two gives $2\lambda = 12 \implies \lambda = 6$, so $\mu = 12$. Hence $\lambda + \mu = 18$.
5. **c:** Split into two factors:
   - Rational factor: $\lim_{x \to \infty} \frac{2x^2 - 3x + 5}{3x^2 + 5x + 4} = \frac{2}{3}$.
   - Exponential ($1^\infty$) factor: $\lim_{x \to \infty} \left(\frac{3x - 1}{3x + 2}\right)^{x/2} = \exp\left(\lim_{x \to \infty} \frac{x}{2}\left(\frac{-3}{3x + 2}\right)\right) = e^{-1/2} = \frac{1}{\sqrt{e}}$.
   Multiplying gives $\frac{2}{3\sqrt{e}}$.
6. **c:** Expand numerator up to $x^2$:
   $$3 + \alpha x + \beta\left(1 - \frac{x^2}{2}\right) + \left(-x - \frac{x^2}{2}\right) + O(x^3) = (3 + \beta) + (\alpha - 1)x - \frac{\beta + 1}{2}x^2 + O(x^3)$$
   Denominator is $3\tan^2 x = 3x^2 + O(x^4)$. For limit $\frac{1}{3}$: $\beta + 3 = 0 \implies \beta = -3$, and $\alpha - 1 = 0 \implies \alpha = 1$. Check $x^2$ ratio: $\frac{-(-3 + 1)/2}{3} = \frac{1}{3}$ (matches!). Thus $2\alpha - \beta = 2(1) - (-3) = 5$.
7. **b:**
   - Rationalize $a$ twice:
     $$a = \lim_{x \to 0} \frac{\sqrt{1 + x^4} - 1}{x^4(\sqrt{1 + \sqrt{1 + x^4}} + \sqrt{2})} = \lim_{x \to 0} \frac{1}{(\sqrt{1 + \sqrt{1 + x^4}} + \sqrt{2})(\sqrt{1 + x^4} + 1)} = \frac{1}{(2\sqrt{2})(2)} = \frac{1}{4\sqrt{2}}$$
   - For $b$, rationalize denominator and write $\sin^2 x = (1 - \cos x)(1 + \cos x)$:
     $$b = \lim_{x \to 0} \frac{(1 - \cos x)(1 + \cos x)(\sqrt{2} + \sqrt{1 + \cos x})}{1 - \cos x} = (2)(2\sqrt{2}) = 4\sqrt{2}$$
   - Compute $ab^3 = \frac{1}{4\sqrt{2}}(4\sqrt{2})^3 = (4\sqrt{2})^2 = 32$.
8. **d:**
   - $\alpha$: $\frac{0}{0}$ form at $x = \frac{\pi}{4}$. By L'Hôpital's Rule:
     $$\alpha = \lim_{x \to \pi/4} \frac{(3\tan^2 x - 1)\sec^2 x}{-\sin\left(x + \frac{\pi}{4}\right)} = \frac{(3 - 1)(2)}{-\sin(\pi/2)} = -4$$
   - $\beta$: $1^\infty$ form. $\beta = \exp\left(\lim_{x \to 0} \cot x(\cos x - 1)\right) = \exp\left(\lim_{x \to 0} \frac{\cos x - 1}{x^2}\cdot\frac{x}{\tan x}\cdot x\right) = e^0 = 1$.
   Quadratic with roots $-4$ and $1$: $(x + 4)(x - 1) = x^2 + 3x - 4 = 0$. Matching $ax^2 + bx - 4 = 0$ gives $(a, b) = (1, 3)$.
9. **b:** For a finite limit as $x \to \infty$, we need $a > 0$. Rationalize:
   $$\lim_{x \to \infty} \frac{(1 - a^2)x^2 - x + 1}{\sqrt{x^2 - x + 1} + ax} = b$$
   Degree of numerator cannot exceed degree of denominator ($1$), so $1 - a^2 = 0 \implies a = 1$. Divide top and bottom by $x$: $\frac{-1 + 1/x}{\sqrt{1 - 1/x + 1/x^2} + 1} \to -\frac{1}{2} = b$. Thus $(a, b) = \left(1, -\frac{1}{2}\right)$.
10. **d:**
    - For $x > 0$: $\sin x - \frac{1}{2}\sin 2x = \sin x - \sin x\cos x = \sin x(1 - \cos x)$. Hence
      $$f(0^+) = \lim_{x \to 0^+} \frac{\sin x}{x} \cdot \frac{1 - \cos x}{x^2} = 1 \cdot \frac{1}{2} = \frac{1}{2} \implies a = \frac{1}{2}$$
    - For $x < 0$ close to $0$: $\cos x < 1$ and $\sin x < 0$, so $(\cos x + \sin x)\cos x$ is slightly less than $1$. Multiplying by $\frac{\pi}{2} \approx 1.57$ gives a number slightly below $\frac{\pi}{2}$ (strictly inside $(1, \frac{\pi}{2})$), so its greatest integer is $1$. Thus $f(0^-) = b^2\sin\left(\frac{\pi}{2} \cdot 1\right) = b^2$.
    Continuity gives $b^2 = a = \frac{1}{2}$. Therefore $a^2 + b^2 = \frac{1}{4} + \frac{1}{2} = \frac{3}{4}$.
11. **d:** Continuity at $x = 0$ gives $\text{LHL} = \text{RHL} = 4$:
    - $\text{LHL} = 2\bigl((k_1 + 1) + (k_2 - 1)\bigr) = 2(k_1 + k_2) = 4 \implies k_1 + k_2 = 2$.
    - $\text{RHL} = \lim_{x \to 0^+} \frac{2}{x}\ln\left(1 + \frac{(k_1 - k_2)x}{2 + k_2 x}\right) = \lim_{x \to 0^+} \frac{2(k_1 - k_2)}{2 + k_2 x} = k_1 - k_2 = 4$.
    Solving gives $k_1 = 3$ and $k_2 = -1$. Thus $k_1^2 + k_2^2 = 9 + 1 = 10$.
12. **b:** Inside $(-2, 3)$, $|x - 2|$ is continuous everywhere, while $[x]$ jumps by $1$ at the $4$ integers $\{-1, 0, 1, 2\}$. Thus $m = 4$. At all $4$ discontinuity points, $f$ is automatically NOT differentiable. On every open unit subinterval between integers, $f$ is a straight line (differentiable everywhere!). Note $x = 2$ is already counted once (it's both the corner of $|x - 2|$ and a jump of $[x]$). Thus $n = 4$, and $m + n = 4 + 4 = 8$.
13. **d:** Expand numerator around $x = 0$:
    $$\left(3x - \frac{27x^3}{6}\right) + \alpha\left(x - \frac{x^3}{6}\right) - \beta\left(1 - \frac{9x^2}{2}\right) + O(x^4)$$
    Group powers: $-\beta + (3 + \alpha)x + \frac{9\beta}{2}x^2 - \frac{27 + \alpha}{6}x^3 + O(x^4)$. For the limit divided by $x^3$ to exist: $\beta = 0$ and $\alpha = -3$. Then $f(0) = -\frac{27 - 3}{6} = -\frac{24}{6} = -4$.
14. **c:** Since $\cos|x| = \cos x$ is differentiable everywhere on $\mathbb{R}$ and $x^2 + 1 > 0$ always, non-differentiability comes strictly from the simple roots of $x^2 - ax + 2 = 0$. Plugging $x = \alpha = 2$: $4 - 2a + 2 = 0 \implies a = 3$. Factor $x^2 - 3x + 2 = (x - 1)(x - 2)$, so $\beta = 1$. Distance from $(2, 1)$ to $12x + 5y + 10 = 0$:
    $$d = \frac{|12(2) + 5(1) + 10|}{\sqrt{12^2 + 5^2}} = \frac{39}{13} = 3$$
15. **d:**
    - Continuity at $x = 1$: $1 + c + 2 = 2(1) + 1 = 3 \implies c = 0$.
    - Continuity at $x = 0$: $f(0) = 2$, and $\lim_{x \to 0^-} \frac{a - b(1 - 2x^2 + \frac{2}{3}x^4 - \cdots)}{x^2} = 2$. Thus $a - b = 0$ and $2b = 2 \implies a = b = 1$.
    - Check differentiability at $x = 0$: for $x < 0$, $f(x) = \frac{1 - \cos 2x}{x^2} = 2 - \frac{2}{3}x^2 + O(x^4) \implies \text{LHD} = 0$; for $x > 0$, $f(x) = x^2 + 2 \implies \text{RHD} = 0$. Differentiable at $x = 0$!
    - Check differentiability at $x = 1$: $\text{LHD} = 2(1) + 0 = 2$ and $\text{RHD} = 2$. Differentiable at $x = 1$!
    So $m = 0$, and $m + a + b + c = 0 + 1 + 1 + 0 = 2$.
16. **c:** Differentiate: $f'(x) = 3ax^2 + 2bx + c$ and $f''(x) = 6ax + 2b$.
    - $f''(1) = 6a + 2b = 4 \implies 3a + b = 2$.
    - $f'(1) = 3a + 2b + c = 2$. Subtracting $3a + b = 2$ gives $b + c = 0 \implies c = -b$.
    - $f(1) = a + b + c + 41 = 40 \implies a + 0 = -1 \implies a = -1$.
    Then $b = 2 - 3(-1) = 5$ and $c = -5$. Thus $a^2 + b^2 + c^2 = 1 + 25 + 25 = 51$.
17. **a:** Note $1 \pm \sin x = \left(\sin\frac{x}{2} \pm \cos\frac{x}{2}\right)^2$. Since $x \in \left(\frac{\pi}{2}, \pi\right)$, we have $\frac{x}{2} \in \left(\frac{\pi}{4}, \frac{\pi}{2}\right)$, where $\sin\frac{x}{2} > \cos\frac{x}{2} > 0$. Therefore:
    $$\sqrt{1 + \sin x} = \sin\frac{x}{2} + \cos\frac{x}{2}, \qquad \sqrt{1 - \sin x} = \sin\frac{x}{2} - \cos\frac{x}{2}$$
    Thus $\frac{\sqrt{1 + \sin x} + \sqrt{1 - \sin x}}{\sqrt{1 + \sin x} - \sqrt{1 - \sin x}} = \frac{2\sin(x/2)}{2\cos(x/2)} = \tan\frac{x}{2}$, so $y(x) = \cot^{-1}\left(\tan\frac{x}{2}\right) = \frac{\pi}{2} - \frac{x}{2}$. Differentiating gives $\frac{dy}{dx} = -\frac{1}{2}$ (constant for all $x \in (\frac{\pi}{2}, \pi)$, including $x = \frac{5\pi}{6}$).
18. **d:** $f'(x) = \frac{1}{3} - \frac{3}{x^2} = \frac{x^2 - 9}{3x^2} = \frac{(x - 3)(x + 3)}{3x^2}$. Critical points (including discontinuity): $x = -3, 0, 3$. Since $3x^2 > 0$, $f'(x) > 0$ on $(-\infty, -3) \cup (3, \infty)$ and $f'(x) < 0$ on $(-3, 0) \cup (0, 3)$. Thus $\alpha_1 = -3, \alpha_2 = 3, \alpha_3 = -3, \alpha_4 = 0, \alpha_5 = 3$. Sum of squares $= 9 + 9 + 9 + 0 + 9 = 36$.
19. **b:** $f'(x) = 18x^2 - 90ax + 108a^2 = 18(x^2 - 5ax + 6a^2) = 18(x - 2a)(x - 3a)$. Since $a > 0$, local max is at $x_1 = 2a$ and local min is at $x_2 = 3a$. Given $x_1 x_2 = 54 \implies 6a^2 = 54 \implies a^2 = 9 \implies a = 3$. Hence $a + x_1 + x_2 = a + 2a + 3a = 6a = 18$.
20. **c:** Differentiate using Product Rule:
    $$f'(x) = 2(x + 3)(x - 2)^3 + 3(x + 3)^2(x - 2)^2 = (x + 3)(x - 2)^2(2x - 4 + 3x + 9) = 5(x + 3)(x + 1)(x - 2)^2$$
    Critical points in $[-4, 4]$: $x = -3, -1, 2$. Evaluate at critical points and endpoints:
    - $f(-4) = (-1)^2(-6)^3 = -216$
    - $f(-3) = 0$
    - $f(-1) = (2)^2(-3)^3 = -108$
    - $f(2) = 0$
    - $f(4) = (7)^2(2)^3 = 392$
    Thus $M = 392$ and $m = -216$, so $M - m = 392 - (-216) = 608$.
21. **b:** We need $\frac{x - 2}{5 - x} \ge 0$ and denominator $5 - x \neq 0$. Numerator is zero at $x = 2$; denominator at $x = 5$. Sign of ratio is $\ge 0$ on $[2, 5)$.
22. **a:** By definition, $x = [x] + \{x\}$, so $[-1.7] + \{-1.7\} = -1.7$. Adding $[2.3] = 2$ gives $-1.7 + 2 = 0.3$.
23. **b:** Set $y = \frac{x + 1}{x - 2} \implies xy - 2y = x + 1 \implies x(y - 1) = 2y + 1 \implies x = \frac{2y + 1}{y - 1}$. Swap $x, y$: $f^{-1}(x) = \frac{2x + 1}{x - 1}$ ($x \neq 1$).
24. **c:** Divide top and bottom by $x^2$: $\frac{\frac{1 - \cos 6x}{(6x)^2} \cdot 36}{\frac{1 - \cos 2x}{(2x)^2} \cdot 4} \to \frac{\frac{1}{2} \cdot 36}{\frac{1}{2} \cdot 4} = 9$.
25. **b:** Rewrite as $\frac{e^{5x} - 1}{x} - \frac{e^{2x} - 1}{x} = 5\frac{e^{5x} - 1}{5x} - 2\frac{e^{2x} - 1}{2x} \to 5 - 2 = 3$.
26. **a:** Group standard limits: $\left(\frac{\sin 3x}{3x}\right)^2 \cdot \frac{2x}{\tan 2x} \cdot \frac{9x^2}{2x^2} \to 1 \cdot 1 \cdot \frac{9}{2} = \frac{9}{2}$.
27. **d:** $1^\infty$ form: $\exp\left(\lim_{x \to 0} \frac{3}{x}(1 - 2x - 1)\right) = e^{-6}$.
28. **b:** Divide top and bottom by $x^3$: $\frac{5 - \frac{2}{x^2} + \frac{1}{x^3}}{2 + \frac{7}{x} - \frac{4}{x^3}} \to \frac{5}{2}$.
29. **c:** Use standard formula $\lim_{x \to a}\frac{x^n - a^n}{x - a} = na^{n - 1}$ with $n = 4, a = 1$: $4(1)^3 = 4$.
30. **a:** $\text{LHL} = f(2) = 3(2) + k = 6 + k$, and $\text{RHL} = 2^2 + 1 = 5$. Setting $6 + k = 5$ gives $k = -1$.
31. **c:** Both $|x|$ and $|x - 2|$ are continuous everywhere. Only $[x]$ jumps at integers inside $(-1, 3)$: $x = 0, 1, 2$ — exactly $3$ points.
32. **b:** Since $g(x) = (x - 1)|x - 1|$ equals $(x - 1)^2$ for $x \ge 1$ and $-(x - 1)^2$ for $x < 1$, both left and right derivatives at $x = 1$ equal $0$, so it is differentiable everywhere! Meanwhile $|x + 2|$ has a sharp corner at $x = -2$. Hence $f$ fails to be differentiable at only $1$ point ($x = -2$).
33. **a:** By Chain Rule: $\frac{d}{dx}[\ln(\sin x)] = \frac{1}{\sin x}\cdot\cos x = \cot x$.
34. **b:** Recall $\frac{1 - \cos x}{\sin x} = \frac{2\sin^2(x/2)}{2\sin(x/2)\cos(x/2)} = \tan\frac{x}{2}$. For $0 < x < \pi$, $\frac{x}{2} \in \left(0, \frac{\pi}{2}\right)$, so $y = \tan^{-1}\left(\tan\frac{x}{2}\right) = \frac{x}{2}$, giving $\frac{dy}{dx} = \frac{1}{2}$.
35. **c:** $y' = 2xe^{-x} - x^2 e^{-x} = (2x - x^2)e^{-x}$. Differentiate again: $y'' = (2 - 2x)e^{-x} - (2x - x^2)e^{-x} = (x^2 - 4x + 2)e^{-x}$. At $x = 0$: $y''(0) = 2e^0 = 2$.
36. **d:** Differentiate implicitly: $3x^2 + 3y^2 y' = 6(y + xy')$. Divide by $3$: $x^2 + y^2 y' = 2y + 2xy'$. Substitute $(3, 3)$: $9 + 9y' = 6 + 6y' \implies 3y' = -3 \implies y' = -1$.
37. **b:** Surface area of a cube is $S = 6a^2$. Differentiate w.r.t. $t$: $\frac{dS}{dt} = 12a\frac{da}{dt} = 12(4)(2) = 96\text{ cm}^2/\text{s}$.
38. **a:** $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$. We have $f'(x) < 0$ strictly between the roots $1$ and $3$, i.e., on $(1, 3)$.
39. **b:** $f'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1) = 0 \implies x = -1, 0, 1$. Evaluate at critical points and endpoints: $f(-2) = 11$, $f(-1) = 2$, $f(0) = 3$, $f(1) = 2$, $f(2) = 11$. Absolute minimum $= 2$.
40. **c:** $2(l + b) = 40 \implies b = 20 - l$. Area $A(l) = 20l - l^2 \implies A'(l) = 20 - 2l = 0 \implies l = 10\text{ cm}$ (with $A'' = -2 < 0$, confirmed max). Then $b = 10\text{ cm}$ and maximum area $= 10 \times 10 = 100\text{ cm}^2$.
