# Unit 8: Integral Calculus (Sequence 10 of 14 — Official Unit 08)

*(Prerequisite Note: This unit is Sequence 10 of 14 in the JEE (Main) 2027 Mathematics prerequisite sequence, building directly on Basic Trigonometry and Differentiation from Limit, Continuity and Differentiability. However, zero prior Class 11/12 mastery is assumed here: every idea is introduced from scratch starting with reverse arithmetic, slope-reversal, and adding thin rectangle areas, with every algebraic step shown explicitly in simple English.)*

## Complete List of JEE Main Topics in Unit 8

- Integral as an anti-derivative
- Fundamental integrals involving algebraic, trigonometric, exponential, and logarithmic functions
- Integration by substitution, by parts, and by partial fractions
- Integration using trigonometric identities
- Evaluation of simple integrals of the type:
  - $\int \frac{dx}{x^{2}+a^{2}}$, $\int \frac{dx}{a^{2}-x^{2}}$ (and $\int \frac{dx}{x^{2}-a^{2}}$)
  - $\int \frac{dx}{\sqrt{x^{2}\pm a^{2}}}$, $\int \frac{dx}{\sqrt{a^{2}-x^{2}}}$
  - $\int \frac{dx}{ax^{2}+bx+c}$, $\int \frac{dx}{\sqrt{ax^{2}+bx+c}}$
  - $\int \frac{(px+q)\,dx}{ax^{2}+bx+c}$, $\int \frac{(px+q)\,dx}{\sqrt{ax^{2}+bx+c}}$
  - $\int \sqrt{a^{2}\pm x^{2}}\,dx$, $\int \sqrt{x^{2}-a^{2}}\,dx$
- The fundamental theorem of calculus and properties of definite integrals
- Evaluation of definite integrals
- Determining areas of the regions bounded by simple curves in standard forms

*(Note: For smooth progression with zero prior Class 11/12 assumptions, these official syllabus items are organized into 5 clear, progressive topics: Topic 8.1 through Topic 8.5.)*

---

## Topic 8.1: Indefinite Integral as Anti-Derivative, Fundamental Integrals & Trigonometric Identities

### Full Detailed Explanation

#### Everyday Intuition
In everyday maths, almost every action has an **undo** button:
- Addition is undone by subtraction ($+5$ undone by $-5$).
- Multiplication is undone by division ($\times 3$ undone by $\div 3$).
- Squaring a positive number is undone by taking the square root.

Now think of **differentiation** as a machine that takes a height curve $F(x)$ (say, distance travelled by a scooter at time $x$) and outputs its **rate of change / slope** $f(x) = F'(x)$ (the speedometer reading at time $x$). **Integration** (finding an **anti-derivative**) is simply the **undo button** for differentiation: given the speedometer reading $f(x)$ at every moment, what was the original distance formula $F(x)$?

Notice one super important catch! Suppose Scooter A starts at marker $0\text{ km}$ and Scooter B starts at marker $10\text{ km}$, and both travel with the exact same speed $2x$ at every time $x$. Their distance formulas are $x^2$ and $x^2 + 10$. When you differentiate both, the constant ($0$ or $10$) vanishes to $0$, so both give the exact same speed $2x$! That is why every indefinite integral carries an unknown constant **$+ C$** (called the **constant of integration**): we can recover the exact *shape* of the curve, while $+ C$ remembers any vertical shift!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Differentiation vs Integration Reverse Machine and Family of Curves F(x)+C" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u8t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u8t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Integration as Reverse Differentiation &amp; the Family F(x) + C</text>

  <!-- Left panel: Undo loop -->
  <rect x="24" y="48" width="268" height="158" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="158" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">The Reverse-Machine Idea</text>

  <rect x="44" y="96" width="90" height="44" rx="7" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.6"/>
  <text x="89" y="115" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">F(x) + C</text>
  <text x="89" y="130" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">e.g. x² + C</text>

  <rect x="182" y="96" width="90" height="44" rx="7" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="227" y="115" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">f(x)</text>
  <text x="227" y="130" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">e.g. 2x</text>

  <path d="M 134 106 Q 158 76 180 103" fill="none" stroke="#2563EB" stroke-width="1.6" marker-end="url(#ab-u8t1)"/>
  <text x="158" y="85" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#2563EB">d/dx</text>

  <path d="M 182 132 Q 158 164 136 135" fill="none" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u8t1)"/>
  <text x="158" y="162" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">∫ f(x) dx</text>

  <rect x="40" y="172" width="236" height="24" rx="5" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1"/>
  <text x="158" y="188" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" text-anchor="middle" fill="#DC2626">Check any answer: differentiate it to get f(x)</text>

  <!-- Right panel: Parallel shifted parabolas -->
  <rect x="316" y="48" width="300" height="158" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="466" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Family ∫ 2x dx = x² + C (Same Slope at x = 1)</text>

  <!-- Axes -->
  <line x1="344" y1="168" x2="588" y2="168" stroke="#64748B" stroke-width="1.1"/>
  <line x1="458" y1="80" x2="458" y2="196" stroke="#64748B" stroke-width="1.1"/>
  <text x="593" y="171" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">x</text>
  <text x="458" y="76" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">y</text>

  <!-- Three shifted curves y = x^2 + C -->
  <path d="M 382 108 Q 458 190 534 108" fill="none" stroke="#B8860B" stroke-width="1.7"/>
  <path d="M 382 128 Q 458 210 534 128" fill="none" stroke="#2563EB" stroke-width="1.9"/>
  <path d="M 382 148 Q 458 230 534 148" fill="none" stroke="#0F9D58" stroke-width="1.7"/>

  <!-- Vertical line x = 1 showing equal slope -->
  <line x1="496" y1="88" x2="496" y2="188" stroke="#DC2626" stroke-dasharray="3,3" stroke-width="1.2"/>
  <text x="496" y="198" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">x = 1</text>

  <!-- Parallel tangent ticks at x = 1 -->
  <line x1="484" y1="146" x2="508" y2="128" stroke="#DC2626" stroke-width="1.5"/>
  <line x1="484" y1="166" x2="508" y2="148" stroke="#DC2626" stroke-width="1.5"/>
  <line x1="484" y1="186" x2="508" y2="168" stroke="#DC2626" stroke-width="1.5"/>

  <!-- Labels -->
  <text x="538" y="110" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">C = +2</text>
  <text x="538" y="131" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">C = 0</text>
  <text x="538" y="152" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">C = −2</text>
  <text x="342" y="96" font-family="system-ui,sans-serif" font-size="9" fill="#DC2626">Parallel tangents</text>
  <text x="342" y="107" font-family="system-ui,sans-serif" font-size="9" fill="#DC2626">(slope = 2 on all!)</text>
</svg>

1. **Exact Meaning of the Integral Symbol:**
   - If $\frac{d}{dx}[F(x)] = f(x)$, we call $F(x)$ an **anti-derivative** (or **primitive**) of $f(x)$, and write:
   $$\int f(x)\,dx = F(x) + C$$
   - The stretched-S sign $\int$ means "integrate", $f(x)$ is the **integrand**, $dx$ tells you the variable is $x$ (treat every other letter as a constant!), and $C \in \mathbb{R}$ is an arbitrary constant.
   - Because $\frac{d}{dx}[C] = 0$, every constant shifted version $F(x) + C$ has the exact same derivative $f(x)$.

2. **Two Basic Linearity Rules (Just Split Terms & Pull Constants Out):**
   - **Constant multiple:** $\int k \cdot f(x)\,dx = k \int f(x)\,dx$ (for any constant $k$ independent of $x$).
   - **Sum / difference:** $\int [f(x) \pm g(x)]\,dx = \int f(x)\,dx \pm \int g(x)\,dx$.
   - *Warning:* You **cannot** split a product $\int f(x)g(x)\,dx$ into $\left(\int f(x)\,dx\right)\left(\int g(x)\,dx\right)$, and you **cannot** split a quotient $\int \frac{f(x)}{g(x)}\,dx$ directly!

3. **Quick-Start Reminder of Derivative Facts We Reverse:**
   - $\frac{d}{dx}(x^m) = m x^{m-1}$. Setting $m = n + 1$ gives $\frac{d}{dx}\left(\frac{x^{n+1}}{n+1}\right) = x^n$ (works for every $n \neq -1$!).
   - What if $n = -1$? We need a function whose derivative is $\frac{1}{x}$. Recall $\frac{d}{dx}(\log_e |x|) = \frac{1}{x}$ for all $x \neq 0$ (absolute value $|x|$ keeps the logarithm defined even when $x < 0$!).
   - $\frac{d}{dx}(e^x) = e^x$ and $\frac{d}{dx}\left(\frac{a^x}{\log_e a}\right) = a^x$ ($a > 0, a \neq 1$).
   - $\frac{d}{dx}(\sin x) = \cos x$, $\frac{d}{dx}(-\cos x) = \sin x$, $\frac{d}{dx}(\tan x) = \sec^2 x$, $\frac{d}{dx}(-\cot x) = \csc^2 x$, $\frac{d}{dx}(\sec x) = \sec x \tan x$, $\frac{d}{dx}(-\csc x) = \csc x \cot x$.
   - Notice a super clean memory trick: every integral whose **answer starts with "co-"** ($\cos, \cot, \csc$) carries a **minus sign**!

4. **Linear Inside Rule (Replace $x$ by $ax + b$, Divide by $a$):**
   - If $\int f(x)\,dx = F(x) + C$, then for any constants $a \neq 0$ and $b$:
   $$\int f(ax + b)\,dx = \frac{1}{a} F(ax + b) + C$$
   - Why? Differentiate the right side by chain rule: $\frac{1}{a} F'(ax + b) \cdot a = f(ax + b)$! Example: $\int \cos(5x - 3)\,dx = \frac{\sin(5x - 3)}{5} + C$.

5. **Integrating $\tan x, \cot x, \sec x, \csc x$:**
   - $\int \tan x\,dx = \int \frac{\sin x}{\cos x}\,dx$. Notice the derivative of $\cos x$ is $-\sin x$! Multiply numerator by $-1$ twice: $-\int \frac{-\sin x}{\cos x}\,dx = -\log_e |\cos x| + C = \log_e |\sec x| + C$.
   - $\int \cot x\,dx = \int \frac{\cos x}{\sin x}\,dx = \log_e |\sin x| + C$.
   - $\int \sec x\,dx$: multiply top and bottom by $(\sec x + \tan x)$:
   $$\int \frac{\sec^2 x + \sec x\tan x}{\sec x + \tan x}\,dx = \log_e |\sec x + \tan x| + C = \log_e \left|\tan\left(\frac{\pi}{4} + \frac{x}{2}\right)\right| + C$$
   - $\int \csc x\,dx$: multiply top and bottom by $(\csc x - \cot x)$:
   $$\int \frac{\csc^2 x - \csc x\cot x}{\csc x - \cot x}\,dx = \log_e |\csc x - \cot x| + C = \log_e \left|\tan\left(\frac{x}{2}\right)\right| + C$$

6. **How Trigonometric Identities Turn "Hard" Integrals into Instant Ones:**
   - We do **not** have a direct rule for $\sin^2 x$, $\cos^2 x$, $\tan^2 x$, $\cot^2 x$, $\sin^3 x$, $\cos^3 x$, or products like $\sin 3x \cos 2x$. So rewrite them FIRST using these essential Class 10/11 identities:
     - **Squared trig (power-reduction):** $\sin^2 x = \frac{1 - \cos 2x}{2}$ and $\cos^2 x = \frac{1 + \cos 2x}{2}$.
     - **Pythagorean swaps:** $\tan^2 x = \sec^2 x - 1$ and $\cot^2 x = \csc^2 x - 1$.
     - **Half-angle swaps:** $1 - \cos x = 2\sin^2\frac{x}{2}$, $1 + \cos x = 2\cos^2\frac{x}{2}$, $1 \pm \sin x = \left(\cos\frac{x}{2} \pm \sin\frac{x}{2}\right)^2$.
     - **Cubed trig (triple-angle formulas):** $\sin^3 x = \frac{3\sin x - \sin 3x}{4}$ and $\cos^3 x = \frac{3\cos x + \cos 3x}{4}$.
     - **Product-to-sum formulas:**
       - $2\sin A \cos B = \sin(A+B) + \sin(A-B)$
       - $2\cos A \sin B = \sin(A+B) - \sin(A-B)$
       - $2\cos A \cos B = \cos(A+B) + \cos(A-B)$
       - $2\sin A \sin B = \cos(A-B) - \cos(A+B)$
     - **Special linear trig ratio:** To integrate $\frac{a\cos x + b\sin x}{c\cos x + d\sin x}$, write Numerator $= A(\text{Denominator}) + B\left(\frac{d}{dx}\text{Denominator}\right)$, solve for constants $A, B$, and get $Ax + B\log_e|c\cos x + d\sin x| + C$ immediately!

7. **Algebraic Long Division & Splitting Before Integrating:**
   - Whenever the numerator is a polynomial of degree $\ge$ the denominator degree (e.g., $\frac{x^3 + 1}{x + 1}$ or $\frac{x^2}{x^2 + 1}$), divide first! Example: $\frac{x^2}{x^2 + 1} = \frac{(x^2 + 1) - 1}{x^2 + 1} = 1 - \frac{1}{x^2 + 1}$, which integrates immediately to $x - \tan^{-1} x + C$!

#### Formulas, Symbols & Conditions
- Power rule ($n \neq -1$, valid on intervals where $x^n$ is defined):
$$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C, \qquad \int 1\,dx = x + C, \qquad \int 0\,dx = C$$
- Logarithmic and exponential rules ($x \neq 0$; $a > 0, a \neq 1$):
$$\int \frac{1}{x}\,dx = \log_e |x| + C, \qquad \int e^x\,dx = e^x + C, \qquad \int a^x\,dx = \frac{a^x}{\log_e a} + C$$
- Six direct reverse-derivative trig integrals:
$$\int \cos x\,dx = \sin x + C, \qquad \int \sin x\,dx = -\cos x + C$$
$$\int \sec^2 x\,dx = \tan x + C, \qquad \int \csc^2 x\,dx = -\cot x + C$$
$$\int \sec x \tan x\,dx = \sec x + C, \qquad \int \csc x \cot x\,dx = -\csc x + C$$
- Four derived basic trig integrals:
$$\int \tan x\,dx = \log_e |\sec x| + C = -\log_e |\cos x| + C$$
$$\int \cot x\,dx = \log_e |\sin x| + C$$
$$\int \sec x\,dx = \log_e |\sec x + \tan x| + C = \log_e \left|\tan\left(\frac{\pi}{4} + \frac{x}{2}\right)\right| + C$$
$$\int \csc x\,dx = \log_e |\csc x - \cot x| + C = \log_e \left|\tan\left(\frac{x}{2}\right)\right| + C$$
- Three inverse-trig derivative reversals (on $|x| < 1$ or all $x \in \mathbb{R}$):
$$\int \frac{dx}{\sqrt{1 - x^2}} = \sin^{-1} x + C = -\cos^{-1} x + C_1, \qquad \int \frac{dx}{1 + x^2} = \tan^{-1} x + C = -\cot^{-1} x + C_1$$
$$\int \frac{dx}{|x|\sqrt{x^2 - 1}} = \sec^{-1} |x| + C \quad (|x| > 1)$$
- Note on notation: In JEE Main, $\log_e x$ and $\ln x$ mean the exact same natural logarithm (base $e \approx 2.71828$).

#### Common Mistakes & Traps
- **Trap 1 (Using power rule on $x^{-1}$):** Writing $\int x^{-1}\,dx = \frac{x^0}{0}$ is division by zero! Always remember $\int \frac{1}{x}\,dx = \log_e |x| + C$.
- **Trap 2 (Forgetting to divide by $a$ in $f(ax + b)$):** Writing $\int \sin(3x)\,dx = -\cos(3x) + C$ instead of $-\frac{1}{3}\cos(3x) + C$. Also remember the linear-inside rule does **NOT** work for nonlinear insides like $\sin(x^2)$!
- **Trap 3 (Forgetting the constant $C$ or sign of $\sin x$):** Differentiating $\cos x$ gives $-\sin x$, so $\int \sin x\,dx = -\cos x + C$, NOT $+\cos x + C$!
- **Trap 4 (Integrating $\tan^2 x$ as $\frac{\tan^3 x}{3}$):** Wrong! Always rewrite $\tan^2 x = \sec^2 x - 1 \to \tan x - x + C$.
- **Trap 5 (Forgetting absolute value bars in $\log_e|x|$):** Strictly speaking $\int \frac{dx}{x} = \log_e|x| + C$, and dropping $| \cdot |$ can break sign checks when plugging negative $x$ values.
- **Trap 6 (Splitting $\frac{1}{f(x)+g(x)}$ as $\frac{1}{f(x)} + \frac{1}{g(x)}$):** Never allowed in algebra or calculus!

#### JEE Main Speed Shortcuts
- **Always differentiate the options back** when an indefinite integral looks ugly—sometimes checking $\frac{d}{dx}(\text{option})$ takes 15 seconds and guarantees 100% accuracy!
- **Numerator-over-Denominator quick check:** If the numerator is an exact constant multiple of the denominator's derivative, $\int \frac{f'(x)}{f(x)}\,dx = \log_e|f(x)| + C$ immediately!
- **For $e^{k\log_e u}$:** Simplify immediately using $e^{k\log_e u} = u^k$ (for $u > 0$) before doing any calculus!
- **For $\int \frac{a\cos x + b\sin x}{c\cos x + d\sin x}\,dx$:** Direct determinant formula!
  $$\int \frac{a\cos x + b\sin x}{c\cos x + d\sin x}\,dx = \frac{ac + bd}{c^2 + d^2}\,x + \frac{ad - bc}{c^2 + d^2}\log_e|c\cos x + d\sin x| + C$$
  *(Check on $\frac{2\cos x - \sin x}{3\cos x + \sin x}$: $a=2,b=-1,c=3,d=1 \implies \frac{6-1}{10}x + \frac{2-(-3)}{10}\log_e|3\cos x+\sin x| = \frac{1}{2}x + \frac{1}{2}\log_e|3\cos x+\sin x|$!)*

---

### Solved Examples (Topic 8.1)

#### Example 1 (Basic Foundation)
**Question:** Evaluate $\int \left(3x^4 - \frac{2}{\sqrt{x}} + \frac{5}{x} - 7e^x + 4\right)dx$ for $x > 0$.
**Solution:**
- Step 1: Rewrite $\frac{2}{\sqrt{x}} = 2x^{-1/2}$ so every algebraic term is in power form (except $\frac{5}{x}$).
- Step 2: Integrate term by term:
  - $\int 3x^4\,dx = 3 \cdot \frac{x^5}{5} = \frac{3}{5}x^5$.
  - $\int (-2x^{-1/2})\,dx = -2 \cdot \frac{x^{1/2}}{1/2} = -4\sqrt{x}$.
  - $\int \frac{5}{x}\,dx = 5\log_e x$ (since $x > 0$).
  - $\int (-7e^x)\,dx = -7e^x$.
  - $\int 4\,dx = 4x$.
- Step 3: Combine all terms with a single constant $+ C$:
  $$\frac{3}{5}x^5 - 4\sqrt{x} + 5\log_e x - 7e^x + 4x + C$$
- Quick check: differentiate term by term $\to 3x^4 - 2x^{-1/2} + \frac{5}{x} - 7e^x + 4$. Exact!

#### Example 2 (Basic Foundation)
**Question:** Evaluate $\int \frac{(x^3 - 1)(x + 2)}{x^2}\,dx$ and simplify.
**Solution:**
- Step 1: Expand the numerator first (never integrate a quotient term-by-term before dividing!):
  $$(x^3 - 1)(x + 2) = x^4 + 2x^3 - x - 2$$
- Step 2: Divide each term by $x^2$:
  $$x^2 + 2x - x^{-1} - 2x^{-2}$$
- Step 3: Integrate term by term:
  $$\frac{x^3}{3} + 2\left(\frac{x^2}{2}\right) - \log_e|x| - 2\left(\frac{x^{-1}}{-1}\right) + C = \frac{x^3}{3} + x^2 - \log_e|x| + \frac{2}{x} + C$$

#### Example 3 (Application)
**Question:** Evaluate $\int \left(\sin^2 3x + \tan^2 2x\right)dx$.
**Solution:**
- Step 1: Apply power-reduction and Pythagorean identities:
  $$\sin^2 3x = \frac{1 - \cos 6x}{2}, \qquad \tan^2 2x = \sec^2 2x - 1$$
- Step 2: Add them together:
  $$\frac{1}{2} - \frac{1}{2}\cos 6x + \sec^2 2x - 1 = -\frac{1}{2} - \frac{1}{2}\cos 6x + \sec^2 2x$$
- Step 3: Integrate using the linear-inside rule:
  $$-\frac{x}{2} - \frac{1}{2}\left(\frac{\sin 6x}{6}\right) + \frac{\tan 2x}{2} + C = \frac{\tan 2x}{2} - \frac{\sin 6x}{12} - \frac{x}{2} + C$$

#### Example 4 (Application)
**Question:** Evaluate $\int \sin 4x \cos 2x\,dx$.
**Solution:**
- Step 1: Use $2\sin A\cos B = \sin(A + B) + \sin(A - B)$ with $A = 4x, B = 2x$:
  $$\sin 4x \cos 2x = \frac{1}{2}[\sin(4x + 2x) + \sin(4x - 2x)] = \frac{1}{2}(\sin 6x + \sin 2x)$$
- Step 2: Integrate term by term:
  $$\frac{1}{2}\left(-\frac{\cos 6x}{6} - \frac{\cos 2x}{2}\right) + C = -\frac{\cos 6x}{12} - \frac{\cos 2x}{4} + C$$

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $f(x) = \int \frac{\sin^8 x - \cos^8 x}{1 - 2\sin^2 x\cos^2 x}\,dx$. If $f(0) = 0$, find $f\left(\frac{\pi}{4}\right)$.
**Solution:**
- Step 1: Factor the numerator using $a^2 - b^2 = (a - b)(a + b)$ twice:
  $$\sin^8 x - \cos^8 x = (\sin^4 x - \cos^4 x)(\sin^4 x + \cos^4 x) = (\sin^2 x - \cos^2 x)(\sin^2 x + \cos^2 x)(\sin^4 x + \cos^4 x)$$
- Step 2: Since $\sin^2 x + \cos^2 x = 1$, rewrite the last factor:
  $$\sin^4 x + \cos^4 x = (\sin^2 x + \cos^2 x)^2 - 2\sin^2 x\cos^2 x = 1 - 2\sin^2 x\cos^2 x$$
- Step 3: Cancel $(1 - 2\sin^2 x\cos^2 x)$ with the denominator! (It is strictly positive for all $x$, since $2\sin^2 x\cos^2 x = \frac{1}{2}\sin^2 2x \le \frac{1}{2}$.)
  $$f(x) = \int (\sin^2 x - \cos^2 x)\,dx = \int (-\cos 2x)\,dx = -\frac{\sin 2x}{2} + C$$
- Step 4: Use $f(0) = 0$: $-\frac{\sin 0}{2} + C = 0 \implies C = 0$.
- Step 5: Compute $f\left(\frac{\pi}{4}\right) = -\frac{\sin(\pi/2)}{2} = -\frac{1}{2}$.

---

### Try These (Topic 8.1)

1. **[Conceptual]** The integral $\int \left(6x^2 - \frac{3}{x} + 2\right)dx$ (for $x > 0$) equals:
a) $2x^3 - 3\log_e x + 2x + C$
b) $12x + \frac{3}{x^2} + C$
c) $3x^3 - 3\log_e x + 2x + C$
d) $2x^3 + 3\log_e x + 2x + C$

2. **[Conceptual]** Evaluate $\int \frac{(1 + x)^2}{\sqrt{x}}\,dx$ ($x > 0$):
a) $2\sqrt{x} + \frac{4}{3}x^{3/2} + \frac{2}{5}x^{5/2} + C$
b) $2\sqrt{x} + \frac{2}{3}x^{3/2} + \frac{2}{5}x^{5/2} + C$
c) $\frac{1}{2}\sqrt{x} + \frac{4}{3}x^{3/2} + \frac{5}{2}x^{5/2} + C$
d) $2\sqrt{x} + 2x^{3/2} + \frac{2}{5}x^{5/2} + C$

3. **[Conceptual]** If $f'(x) = 4x^3 - \frac{3}{x^4}$ and $f(1) = 2$, then $f(x)$ equals:
a) $x^4 + \frac{1}{x^3} + 1$
b) $x^4 + \frac{1}{x^3}$
c) $x^4 - \frac{1}{x^3} + 2$
d) $x^4 + \frac{3}{x^3} - 2$

4. **[Conceptual]** Evaluate $\int \cos^2 x\,dx$:
a) $\frac{\cos^3 x}{3} + C$
b) $\frac{x}{2} - \frac{\sin 2x}{4} + C$
c) $\frac{x}{2} + \frac{\sin 2x}{4} + C$
d) $\frac{x}{2} + \frac{\sin 2x}{2} + C$

5. **[Conceptual]** Evaluate $\int \cot^2(3x)\,dx$:
a) $-\frac{\cot 3x}{3} - x + C$
b) $\frac{\cot 3x}{3} - x + C$
c) $-\frac{\cot 3x}{3} + x + C$
d) $-\cot 3x - 3x + C$

6. **[Conceptual]** Evaluate $\int \frac{1}{1 - \sin x}\,dx$:
a) $\tan x - \sec x + C$
b) $\tan x + \sec x + C$
c) $\cot x + \csc x + C$
d) $-\tan x + \sec x + C$

7. **[Conceptual]** Evaluate $\int \sqrt{1 + \sin 2x}\,dx$ for $x \in \left(0, \frac{\pi}{4}\right)$:
a) $\sin x + \cos x + C$
b) $\sin x - \cos x + C$
c) $\cos x - \sin x + C$
d) $-\sin x - \cos x + C$

8. **[Conceptual]** Evaluate $\int \frac{x^2}{1 + x^2}\,dx$:
a) $\tan^{-1} x + C$
b) $x + \tan^{-1} x + C$
c) $x - \tan^{-1} x + C$
d) $\log_e(1 + x^2) + C$

9. **[Conceptual]** Evaluate $\int \left(e^{2x} + 3^x\right)dx$:
a) $2e^{2x} + 3^x \log_e 3 + C$
b) $\frac{e^{2x}}{2} + \frac{3^x}{\log_e 3} + C$
c) $\frac{e^{2x}}{2} + 3^x \log_e 3 + C$
d) $e^{2x} + \frac{3^x}{\log_e 3} + C$

10. **[Conceptual]** Evaluate $\int \frac{\cos 2x}{\sin^2 x \cos^2 x}\,dx$:
a) $-\cot x - \tan x + C$
b) $\cot x - \tan x + C$
c) $\tan x - \cot x + C$
d) $\tan x + \cot x + C$

11. **[JEE Main 2024 Apr — 09 Apr Shift 1]** Let $\int \frac{2 - \tan x}{3 + \tan x}\,dx = \frac{1}{2}\left(\alpha x + \log_e|\beta \sin x + \gamma \cos x|\right) + C$, where $C$ is the constant of integration. Then $\alpha + \frac{\gamma}{\beta}$ is equal to:
a) $7$
b) $4$
c) $1$
d) $3$

12. **[JEE Main 2021 Feb — 25 Feb Shift 2]** The integral $\int \frac{e^{3\log_e(2x)} + 5e^{2\log_e(2x)}}{e^{4\log_e x} + 5e^{3\log_e x} - 7e^{2\log_e x}}\,dx$, $x > 0$, is equal to (where $c$ is a constant of integration):
a) $\log_e|x^2 + 5x - 7| + c$
b) $\frac{1}{4}\log_e|x^2 + 5x - 7| + c$
c) $4\log_e|x^2 + 5x - 7| + c$
d) $\log_e\sqrt{x^2 + 5x - 7} + c$

13. **[JEE Main 2023 Apr — 10 Apr Shift 2]** For $\alpha, \beta, \gamma, \delta \in \mathbb{N}$, if $\int \left(\left(\frac{x}{e}\right)^{2x} + \left(\frac{e}{x}\right)^{2x}\right)\log_e x\,dx = \frac{1}{\alpha}\left(\frac{x}{e}\right)^{\beta x} - \frac{1}{\gamma}\left(\frac{e}{x}\right)^{\delta x} + C$, where $C$ is the constant of integration, then $\alpha + 2\beta + 3\gamma - 4\delta$ is equal to:
a) $1$
b) $4$
c) $-4$
d) $-8$

14. **[JEE Main 2024 Apr — 08 Apr Shift 1]** Let $I(x) = \int \frac{6}{\sin^2 x(1 - \cot x)^2}\,dx$. If $I(0) = 3$, then $I\left(\frac{\pi}{12}\right)$ is equal to:
a) $2\sqrt{3}$
b) $\sqrt{3}$
c) $3\sqrt{3}$
d) $6\sqrt{3}$

15. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Let $f(t) = \int \frac{1 - \sin(\log_e t)}{1 - \cos(\log_e t)}\,dt$, $t > 1$. If $f(e^{\pi/2}) = -e^{\pi/2}$ and $f(e^{\pi/4}) = \alpha e^{\pi/4}$, then $\alpha$ equals:
a) $1 + \sqrt{2}$
b) $-1 - \sqrt{2}$
c) $-1 - 2\sqrt{2}$
d) $-1 + \sqrt{2}$

### Answer Key (Topic 8.1)

1. a
2. a
3. b
4. c
5. a
6. b
7. b
8. c
9. b
10. a
11. b
12. c
13. b
14. c
15. b

### Step-by-Step Solutions (Topic 8.1)

1. **a:** Integrate term by term: $6\cdot\frac{x^3}{3} - 3\log_e x + 2x + C = 2x^3 - 3\log_e x + 2x + C$. (Option b differentiated instead of integrating!)
2. **a:** Expand numerator: $\frac{1 + 2x + x^2}{x^{1/2}} = x^{-1/2} + 2x^{1/2} + x^{3/2}$. Integrate: $\frac{x^{1/2}}{1/2} + 2\cdot\frac{x^{3/2}}{3/2} + \frac{x^{5/2}}{5/2} + C = 2\sqrt{x} + \frac{4}{3}x^{3/2} + \frac{2}{5}x^{5/2} + C$.
3. **b:** $f(x) = \int (4x^3 - 3x^{-4})\,dx = 4\cdot\frac{x^4}{4} - 3\cdot\frac{x^{-3}}{-3} + C = x^4 + \frac{1}{x^3} + C$. Put $x = 1$: $1 + 1 + C = 2 \implies C = 0$. So $f(x) = x^4 + \frac{1}{x^3}$.
4. **c:** Use $\cos^2 x = \frac{1 + \cos 2x}{2}$. Integrate: $\frac{1}{2}\left(x + \frac{\sin 2x}{2}\right) + C = \frac{x}{2} + \frac{\sin 2x}{4} + C$.
5. **a:** Use $\cot^2 3x = \csc^2 3x - 1$. Integrate: $-\frac{\cot 3x}{3} - x + C$.
6. **b:** Multiply top and bottom by $(1 + \sin x)$: $\frac{1 + \sin x}{1 - \sin^2 x} = \frac{1 + \sin x}{\cos^2 x} = \sec^2 x + \sec x\tan x$. Integrate: $\tan x + \sec x + C$.
7. **b:** Since $1 + \sin 2x = \sin^2 x + \cos^2 x + 2\sin x\cos x = (\sin x + \cos x)^2$ and both $\sin x, \cos x > 0$ on $(0, \frac{\pi}{4})$, $\sqrt{1 + \sin 2x} = \sin x + \cos x$. Integrate: $-\cos x + \sin x + C = \sin x - \cos x + C$.
8. **c:** Split numerator: $\frac{x^2}{1 + x^2} = \frac{(1 + x^2) - 1}{1 + x^2} = 1 - \frac{1}{1 + x^2}$. Integrate: $x - \tan^{-1} x + C$.
9. **b:** $\int e^{2x}\,dx = \frac{e^{2x}}{2}$ and $\int 3^x\,dx = \frac{3^x}{\log_e 3}$. Sum with $+ C$ gives $\frac{e^{2x}}{2} + \frac{3^x}{\log_e 3} + C$.
10. **a:** Use $\cos 2x = \cos^2 x - \sin^2 x$: $\frac{\cos^2 x - \sin^2 x}{\sin^2 x\cos^2 x} = \csc^2 x - \sec^2 x$. Integrate: $-\cot x - \tan x + C$.
11. **b:** Rewrite $\frac{2 - \tan x}{3 + \tan x} = \frac{2\cos x - \sin x}{3\cos x + \sin x}$. Write $2\cos x - \sin x = A(3\cos x + \sin x) + B(\cos x - 3\sin x)$. Matching coefficients: $3A + B = 2$ and $A - 3B = -1$. Solving gives $10A = 5 \implies A = \frac{1}{2}$ and $B = \frac{1}{2}$. Thus the integral is $\frac{1}{2}x + \frac{1}{2}\log_e|\sin x + 3\cos x| + C = \frac{1}{2}(x + \log_e|\sin x + 3\cos x|) + C$. Comparing: $\alpha = 1, \beta = 1, \gamma = 3 \implies \alpha + \frac{\gamma}{\beta} = 1 + 3 = 4$.
12. **c:** Using $e^{k\log_e u} = u^k$ (for $x > 0$): numerator $= (2x)^3 + 5(2x)^2 = 8x^3 + 20x^2$; denominator $= x^4 + 5x^3 - 7x^2$. Cancelling $x^2$: $\int \frac{8x + 20}{x^2 + 5x - 7}\,dx = 4\int \frac{2x + 5}{x^2 + 5x - 7}\,dx = 4\log_e|x^2 + 5x - 7| + c$ (since $\frac{d}{dx}(x^2+5x-7) = 2x+5$).
13. **b:** Let $u = \left(\frac{x}{e}\right)^{2x} = e^{2x(\log_e x - 1)}$. Differentiate: $\frac{du}{dx} = u \cdot 2\left[(\log_e x - 1) + x\cdot\frac{1}{x}\right] = 2u\log_e x \implies \log_e x\,dx = \frac{du}{2u}$. The integral becomes $\int \left(u + \frac{1}{u}\right)\frac{du}{2u} = \frac{1}{2}\int\left(1 + u^{-2}\right)du = \frac{1}{2}\left(u - \frac{1}{u}\right) + C = \frac{1}{2}\left(\frac{x}{e}\right)^{2x} - \frac{1}{2}\left(\frac{e}{x}\right)^{2x} + C$. Thus $\alpha = \beta = \gamma = \delta = 2$, giving $2 + 2(2) + 3(2) - 4(2) = 4$.
14. **c:** Rewrite $\frac{1}{\sin^2 x} = \csc^2 x$. Let $u = 1 - \cot x \implies du = \csc^2 x\,dx$. Then $I(x) = \int \frac{6}{u^2}\,du = -\frac{6}{u} + C = -\frac{6}{1 - \cot x} + C = \frac{6\sin x}{\cos x - \sin x} + C$. Setting $x = 0$: $I(0) = 0 + C = 3 \implies C = 3$. At $x = \frac{\pi}{12}$, $\cot\frac{\pi}{12} = 2 + \sqrt{3}$, so $I\left(\frac{\pi}{12}\right) = 3 - \frac{6}{1 - (2 + \sqrt{3})} = 3 + \frac{6}{\sqrt{3} + 1} = 3 + 3(\sqrt{3} - 1) = 3\sqrt{3}$.
15. **b:** Let $u = \log_e t$, so $t = e^u$ and $dt = e^u\,du$. Then $f(t) = \int e^u\frac{1 - \sin u}{1 - \cos u}\,du$. Using $1 - \cos u = 2\sin^2\frac{u}{2}$ and $\sin u = 2\sin\frac{u}{2}\cos\frac{u}{2}$: $\frac{1 - \sin u}{1 - \cos u} = \frac{1}{2}\csc^2\frac{u}{2} - \cot\frac{u}{2}$. Notice $\frac{d}{du}\left(-e^u\cot\frac{u}{2}\right) = -e^u\cot\frac{u}{2} + \frac{1}{2}e^u\csc^2\frac{u}{2} = e^u\left(\frac{1}{2}\csc^2\frac{u}{2} - \cot\frac{u}{2}\right)$! Hence $f(t) = -e^u\cot\frac{u}{2} + C = -t\cot\left(\frac{\log_e t}{2}\right) + C$. Using $f(e^{\pi/2}) = -e^{\pi/2}$: $-e^{\pi/2}\cot\frac{\pi}{4} + C = -e^{\pi/2} \implies C = 0$. Therefore $f(e^{\pi/4}) = -e^{\pi/4}\cot\frac{\pi}{8} = -e^{\pi/4}(1 + \sqrt{2})$ (since $\cot\frac{\pi}{8} = \frac{1 + \cos(\pi/4)}{\sin(\pi/4)} = \sqrt{2} + 1$). Thus $\alpha = -1 - \sqrt{2}$.

---

## Topic 8.2: Integration by Substitution, Integration by Parts (ILATE) & Cancellation Form $\int e^x(f(x)+f'(x))\,dx$

### Full Detailed Explanation

#### Everyday Intuition
Think of **Integration by Substitution** as **currency exchange** while travelling. Suppose a formula in rupees ($x$) looks messy and unfamiliar, like $\int 2x\cos(x^2)\,dx$. Notice that if you rename the "inside block" $t = x^2$, then $dt = 2x\,dx$ wraps up the messy $2x$ sitting outside! Suddenly the integral turns into $\int \cos t\,dt = \sin t + C$ — easy pocket money! Once done, just convert back from $t$ to $x$: $\sin(x^2) + C$.

Now think of **Integration by Parts** as **trading jobs inside a team of two functions** $u$ and $v$. You cannot integrate a product like $x e^x$ directly, so you say: *"Let me differentiate $x$ (it shrinks to $1$ and disappears!) while integrating $e^x$ (it stays $e^x$ forever!)."* That trade comes directly from reversing the product rule of differentiation!

And the **cancellation form** $\int e^x(f(x) + f'(x))\,dx$ is a built-in JEE gift: whenever $e^x$ multiplies a function **plus its own derivative**, integration by parts makes the second integral cancel out identically, leaving simply $e^x f(x) + C$!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Substitution Flow, ILATE Priority Ladder and Cancellation Form" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u8t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u8t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Three Core Integration Engines: Substitution, ILATE &amp; eˣ Cancellation</text>

  <!-- Left panel: ILATE ladder -->
  <rect x="24" y="44" width="232" height="178" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="140" y="62" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">ILATE Rule: Pick First Function (u)</text>

  <rect x="44" y="72" width="136" height="24" rx="5" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.3"/>
  <text x="112" y="88" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">I — Inverse Trig (sin⁻¹x)</text>

  <rect x="44" y="100" width="136" height="24" rx="5" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.3"/>
  <text x="112" y="116" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">L — Logarithmic (logₑ x)</text>

  <rect x="44" y="128" width="136" height="24" rx="5" fill="#2563EB" fill-opacity="0.15" stroke="#2563EB" stroke-width="1.3"/>
  <text x="112" y="144" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">A — Algebraic (x, x²)</text>

  <rect x="44" y="156" width="136" height="24" rx="5" fill="#0F9D58" fill-opacity="0.15" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="112" y="172" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">T — Trig (sin x, cos x)</text>

  <rect x="44" y="184" width="136" height="24" rx="5" fill="#64748B" fill-opacity="0.18" stroke="#64748B" stroke-width="1.3"/>
  <text x="112" y="200" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">E — Exponential (eˣ, aˣ)</text>

  <!-- Vertical priority arrow -->
  <line x1="204" y1="80" x2="204" y2="196" stroke="#2563EB" stroke-width="1.8" marker-end="url(#ab-u8t2)"/>
  <text x="214" y="88" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#DC2626">Pick</text>
  <text x="214" y="99" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#DC2626">as u</text>
  <text x="214" y="188" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#64748B">Pick</text>
  <text x="214" y="199" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#64748B">as v</text>

  <!-- Right top panel: Substitution pipeline -->
  <rect x="274" y="44" width="342" height="94" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="445" y="62" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Substitution Pipeline (Reverse Chain Rule)</text>

  <rect x="288" y="76" width="90" height="44" rx="6" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.3"/>
  <text x="333" y="95" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#2563EB">∫ f(g(x))g'(x)dx</text>
  <text x="333" y="110" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="currentColor">Set t = g(x)</text>

  <line x1="378" y1="98" x2="399" y2="98" stroke="#2563EB" stroke-width="1.6" marker-end="url(#ab-u8t2)"/>

  <rect x="401" y="76" width="84" height="44" rx="6" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="443" y="95" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#0F9D58">∫ f(t) dt</text>
  <text x="443" y="110" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="currentColor">Easy! = F(t) + C</text>

  <line x1="485" y1="98" x2="506" y2="98" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u8t2)"/>

  <rect x="508" y="76" width="94" height="44" rx="6" fill="#B8860B" fill-opacity="0.15" stroke="#B8860B" stroke-width="1.3"/>
  <text x="555" y="95" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#B8860B">F(g(x)) + C</text>
  <text x="555" y="110" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="currentColor">Swap back to x!</text>

  <!-- Right bottom panel: Cancellation form -->
  <rect x="274" y="150" width="342" height="72" rx="8" fill="#0F9D58" fill-opacity="0.09" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="445" y="170" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="#0F9D58">Magic Cancellation Form (High-Yield JEE Pattern)</text>
  <text x="445" y="191" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">∫ eˣ [ f(x) + f'(x) ] dx  =  eˣ · f(x) + C</text>
  <text x="445" y="210" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Wait: ∫ eˣ f'(x) dx cancels −∫ eˣ f'(x) dx from integrating eˣ f(x) by parts!</text>
</svg>

1. **Method 1: Integration by Substitution (Undoing the Chain Rule):**
   - Remember the chain rule: $\frac{d}{dx}[F(g(x))] = F'(g(x)) \cdot g'(x)$.
   - Reading that backwards: whenever you spot **some inside function $g(x)$ AND its derivative $g'(x)$ multiplying $dx$**, let $t = g(x)$ so that $dt = g'(x)\,dx$:
   $$\int f(g(x))\,g'(x)\,dx = \int f(t)\,dt = F(t) + C = F(g(x)) + C$$
   - **Four famous instant substitution patterns (save minutes every paper!):**
     - $\int \frac{f'(x)}{f(x)}\,dx = \log_e |f(x)| + C$ (put $t = f(x)$).
     - $\int [f(x)]^n f'(x)\,dx = \frac{[f(x)]^{n+1}}{n+1} + C$ (for $n \neq -1$, put $t = f(x)$).
     - $\int \frac{f'(x)}{\sqrt{f(x)}}\,dx = 2\sqrt{f(x)} + C$ (special case $n = -\frac{1}{2}$!).
     - $\int \sin^m x \cos^n x\,dx$: if $n$ is odd positive, save one $\cos x\,dx$ and put $t = \sin x$; if $m$ is odd positive, save one $\sin x\,dx$ and put $t = \cos x$; if both $m, n$ are even positive, use double-angle power reduction!
   - **Algebraic "clever factoring" substitution:** For $\int \frac{dx}{(x-a)^p(x-b)^q}$ with $p + q = 2$, rewrite numerator using $(x-b)^2$ and put $t = \frac{x - a}{x - b}$ (so $dt = \frac{a - b}{(x - b)^2}\,dx$). For expressions with $x^2 \pm 1$ over $x^4 + kx^2 + 1$, divide numerator and denominator by $x^2$ and put $t = x \mp \frac{1}{x}$!

2. **Method 2: Integration by Parts (Undoing the Product Rule):**
   - Start from the product rule: $\frac{d}{dx}[u(x) \cdot w(x)] = u'(x) w(x) + u(x) w'(x)$.
   - Rename $w'(x) = v(x)$, so $w(x) = \int v(x)\,dx$. Rearranging and integrating both sides gives:
   $$\int u(x)\,v(x)\,dx = u(x)\int v(x)\,dx - \int \left[u'(x)\left(\int v(x)\,dx\right)\right]dx$$
   - In words: **(First function) $\times$ (Integral of second) $-$ $\int$ [(Derivative of first) $\times$ (Integral of second)] $dx$**.
   - **How to choose First ($u$) and Second ($v$)? Follow ILATE!**
     - **I**nverse trigonometric ($\sin^{-1} x, \tan^{-1} x, \dots$)
     - **L**ogarithmic ($\log_e x, \log_a x, \dots$)
     - **A**lgebraic ($x, x^2, x^3, \dots$)
     - **T**rigonometric ($\sin x, \cos x, \sec^2 x, \dots$)
     - **E**xponential ($e^x, a^x, \dots$)
     - Whichever appears **earlier** in `I-L-A-T-E` is chosen as **$u$** (the one you differentiate). The later one is chosen as **$v$** (the one you integrate).
   - **The "Multiply by $1$" Trick:** To integrate a lone Inverse Trig or Log function (like $\int \log_e x\,dx$ or $\int \tan^{-1} x\,dx$), write it as $(\log_e x) \cdot 1$! Pick $u = \log_e x$ (L) and $v = 1$ (A)!
     $$\int \log_e x \cdot 1\,dx = x\log_e x - \int \frac{1}{x}\cdot x\,dx = x\log_e x - x + C$$
   - **Cyclic (Boomerang) By-Parts:** For $\int e^{ax}\sin(bx)\,dx$ or $\int e^{ax}\cos(bx)\,dx$, apply by-parts twice keeping the same choice ($u = e^{ax}$ or $u = \sin bx$ both times!). The original integral $I$ reappears on the right with a negative sign; move it to the left and divide!

3. **Method 3: Tabular (Shortcut) Method for $\int P(x) \cdot v(x)\,dx$:**
   - When $u = P(x)$ is a polynomial (like $x^3$) and $v(x)$ is easy to integrate repeatedly ($\sin x, \cos x, e^{ax}$), make alternating signs $+, -, +, -, \dots$, differentiate $u$ until it hits $0$, integrate $v$ alongside each step, and pair diagonally:
   $$\int x^3 \sin x\,dx = (+x^3)(-\cos x) + (-3x^2)(-\sin x) + (+6x)(\cos x) + (-6)(\sin x) + C$$
   $$= -x^3\cos x + 3x^2\sin x + 6x\cos x - 6\sin x + C$$
   - *(Always verify in 5 seconds by differentiating the final line!)*

4. **Method 4: The Cancellation Form $\int e^x[f(x) + f'(x)]\,dx$ (and its generalized twin!):**
   - Apply by-parts only to the FIRST piece $\int e^x f(x)\,dx$ (taking $u = f(x)$, $v = e^x$):
   $$\int e^x f(x)\,dx + \int e^x f'(x)\,dx = \left[e^x f(x) - \int e^x f'(x)\,dx\right] + \int e^x f'(x)\,dx = e^x f(x) + C$$
   - Look! The two remaining integrals annihilate each other!
   - **Twin form (when $e^x$ is missing!):**
   $$\int [f(x) + x f'(x)]\,dx = x f(x) + C$$
   *(Because $\frac{d}{dx}[x f(x)] = f(x) + x f'(x)$!)*
   - **Generalized exponential form:** For any constant $k \neq 0$,
   $$\int e^{kx}[k f(x) + f'(x)]\,dx = e^{kx} f(x) + C$$
   *(Or for any exponent $h(x)$: $\int e^{h(x)}[h'(x)f(x) + f'(x)]\,dx = e^{h(x)} f(x) + C$!)*

#### Formulas, Symbols & Conditions
- Substitution rule ($t = g(x)$, $dt = g'(x)\,dx$):
$$\int f(g(x))\,g'(x)\,dx = \int f(t)\,dt$$
- Derivative-over-function and power-chain shortcuts:
$$\int \frac{f'(x)}{f(x)}\,dx = \log_e|f(x)| + C, \qquad \int [f(x)]^n f'(x)\,dx = \frac{[f(x)]^{n+1}}{n+1} + C \;\; (n \neq -1)$$
- Integration by parts:
$$\int u\,v\,dx = u\int v\,dx - \int \left(u'\int v\,dx\right)dx$$
- Two classic cyclic exponential-trig formulas (valid for $a, b \in \mathbb{R}$, not both $0$):
$$\int e^{ax}\sin(bx)\,dx = \frac{e^{ax}}{a^2 + b^2}(a\sin bx - b\cos bx) + C$$
$$\int e^{ax}\cos(bx)\,dx = \frac{e^{ax}}{a^2 + b^2}(a\cos bx + b\sin bx) + C$$
- Cancellation forms:
$$\int e^x[f(x) + f'(x)]\,dx = e^x f(x) + C, \qquad \int [f(x) + x f'(x)]\,dx = x f(x) + C$$
- Standard lone-function by-parts results:
$$\int \log_e x\,dx = x(\log_e x - 1) + C \;\; (x > 0)$$
$$\int \sin^{-1} x\,dx = x\sin^{-1} x + \sqrt{1 - x^2} + C, \qquad \int \tan^{-1} x\,dx = x\tan^{-1} x - \frac{1}{2}\log_e(1 + x^2) + C$$

#### Common Mistakes & Traps
- **Trap 1 (Mixing $x$ and $t$ after substitution):** Never write $\int x \sin t\,dt$! Every single $x$ and $dx$ must vanish into $t$ and $dt$ before integrating, and every $t$ must return to $x$ at the end.
- **Trap 2 (Forgetting to adjust the constant factor in $dt$):** If $t = 3x^2 + 1$, then $dt = 6x\,dx$, so $x\,dx = \frac{1}{6}\,dt$ (do NOT forget the $\frac{1}{6}$!).
- **Trap 3 (Picking wrong $u$ in by-parts):** In $\int x\log_e x\,dx$, picking $u = x$ and $v = \log_e x$ gets stuck immediately! Always follow ILATE: $u = \log_e x$, $v = x$.
- **Trap 4 (Integrating both parts separately in the cancellation form):** If you apply by-parts to *both* $e^x f(x)$ and $e^x f'(x)$, you go in circles! Leave $e^x f'(x)$ untouched.
- **Trap 5 (Forgetting the sign in $\int e^{ax}\sin bx$ vs $\cos bx$):** Check by differentiating! Notice $\sin$ gets $(a\sin bx - b\cos bx)$ while $\cos$ gets $(a\cos bx + b\sin bx)$.

#### JEE Main Speed Shortcuts
- **Spot $\frac{x}{(1 + x)^2}$ with $e^x$:** Write $\frac{x}{(1+x)^2} = \frac{(x+1) - 1}{(1+x)^2} = \frac{1}{1+x} - \frac{1}{(1+x)^2}$. Here $f(x) = \frac{1}{1+x}$ and $f'(x) = -\frac{1}{(1+x)^2}$! Instant answer: $\frac{e^x}{1+x} + C$.
- **Spot $\frac{1 - \cos x}{1 + \cos x}$ or $\frac{x + \sin x}{1 + \cos x}$ with $e^x$:** Split into half-angles! $\frac{x + \sin x}{1 + \cos x} = \frac{x}{2}\sec^2\frac{x}{2} + \tan\frac{x}{2} = f(x) + f'(x)$ with $f(x) = \tan\frac{x}{2}$!
- **For $\int e^{\log_e(\dots)}$ or $t$-substitution on $e^u$:** Whenever you see $\log_e x$ inside a rational/trig function with no $x$ outside, put $t = \log_e x \implies x = e^t, dx = e^t\,dt$ — often reveals $e^t[f(t) + f'(t)]$ automatically!
- **For $\int \frac{(x^2 \pm 1)\,dx}{x^4 + kx^2 + 1}$:** Always divide top and bottom by $x^2$: numerator becomes $\left(1 \pm \frac{1}{x^2}\right)$, denominator becomes $\left(x \mp \frac{1}{x}\right)^2 + (k \pm 2)$, then put $t = x \mp \frac{1}{x}$!

---

### Solved Examples (Topic 8.2)

#### Example 1 (Basic Foundation)
**Question:** Evaluate $\int \frac{x^2}{\sqrt{x^3 + 5}}\,dx$.
**Solution:**
- Step 1: Spot the inside function $g(x) = x^3 + 5$; its derivative is $3x^2$, which matches the $x^2$ on top up to a constant factor of $3$.
- Step 2: Substitute $t = x^3 + 5 \implies dt = 3x^2\,dx \implies x^2\,dx = \frac{dt}{3}$.
- Step 3: Rewrite the integral in terms of $t$:
  $$\frac{1}{3}\int \frac{dt}{\sqrt{t}} = \frac{1}{3}\int t^{-1/2}\,dt = \frac{1}{3}\left(\frac{t^{1/2}}{1/2}\right) + C = \frac{2}{3}\sqrt{t} + C$$
- Step 4: Substitute back $t = x^3 + 5$:
  $$\frac{2}{3}\sqrt{x^3 + 5} + C$$

#### Example 2 (Basic Foundation)
**Question:** Evaluate $\int x e^{2x}\,dx$.
**Solution:**
- Step 1: Apply ILATE: $x$ is **A**lgebraic, $e^{2x}$ is **E**xponential. Since `A` comes before `E`, pick $u = x$ and $v = e^{2x}$.
- Step 2: Note $u' = 1$ and $\int v\,dx = \frac{e^{2x}}{2}$.
- Step 3: Plug into the by-parts formula:
  $$\int x e^{2x}\,dx = x\left(\frac{e^{2x}}{2}\right) - \int 1 \cdot \frac{e^{2x}}{2}\,dx = \frac{x e^{2x}}{2} - \frac{1}{2}\left(\frac{e^{2x}}{2}\right) + C$$
- Step 4: Simplify: $\frac{e^{2x}}{4}(2x - 1) + C$.

#### Example 3 (Application)
**Question:** Evaluate $\int x \tan^{-1} x\,dx$.
**Solution:**
- Step 1: By ILATE, pick $u = \tan^{-1} x$ (**I**) and $v = x$ (**A**). Then $u' = \frac{1}{1 + x^2}$ and $\int v\,dx = \frac{x^2}{2}$.
- Step 2: Apply by-parts:
  $$\int x\tan^{-1} x\,dx = \frac{x^2}{2}\tan^{-1} x - \frac{1}{2}\int \frac{x^2}{1 + x^2}\,dx$$
- Step 3: Rewrite $\frac{x^2}{1 + x^2} = 1 - \frac{1}{1 + x^2}$ and integrate:
  $$\frac{x^2}{2}\tan^{-1} x - \frac{1}{2}\left(x - \tan^{-1} x\right) + C = \frac{x^2 + 1}{2}\tan^{-1} x - \frac{x}{2} + C$$

#### Example 4 (Application)
**Question:** Evaluate $\int e^x \left(\frac{x - 1}{x^2}\right)dx$ (for $x \neq 0$).
**Solution:**
- Step 1: Split the fraction: $\frac{x - 1}{x^2} = \frac{1}{x} - \frac{1}{x^2}$.
- Step 2: Let $f(x) = \frac{1}{x}$. Differentiate: $f'(x) = -\frac{1}{x^2}$. Exact match!
- Step 3: By the cancellation formula $\int e^x[f(x) + f'(x)]\,dx = e^x f(x) + C$:
  $$\int e^x\left(\frac{1}{x} - \frac{1}{x^2}\right)dx = \frac{e^x}{x} + C$$

#### Example 5 (JEE Main Entrance Level)
**Question:** Evaluate $\int \frac{x^2 + 1}{x^4 + 1}\,dx$.
**Solution:**
- Step 1: Divide both numerator and denominator by $x^2$:
  $$\int \frac{1 + \frac{1}{x^2}}{x^2 + \frac{1}{x^2}}\,dx$$
- Step 2: Notice $1 + \frac{1}{x^2}$ is the exact derivative of $t = x - \frac{1}{x}$! Complete the denominator in terms of $x - \frac{1}{x}$:
  $$x^2 + \frac{1}{x^2} = \left(x - \frac{1}{x}\right)^2 + 2 = t^2 + (\sqrt{2})^2$$
- Step 3: Substitute $t = x - \frac{1}{x}$, $dt = \left(1 + \frac{1}{x^2}\right)dx$:
  $$\int \frac{dt}{t^2 + (\sqrt{2})^2} = \frac{1}{\sqrt{2}}\tan^{-1}\left(\frac{t}{\sqrt{2}}\right) + C$$
- Step 4: Replace $t = x - \frac{1}{x} = \frac{x^2 - 1}{x}$:
  $$\frac{1}{\sqrt{2}}\tan^{-1}\left(\frac{x^2 - 1}{\sqrt{2}x}\right) + C$$

---

### Try These (Topic 8.2)

1. **[Conceptual]** Evaluate $\int \frac{(\log_e x)^3}{x}\,dx$ ($x > 0$):
a) $\frac{(\log_e x)^4}{4} + C$
b) $\frac{(\log_e x)^3}{3} + C$
c) $3(\log_e x)^2 + C$
d) $\frac{1}{4}\log_e(x^4) + C$

2. **[Conceptual]** Evaluate $\int \frac{e^{\tan^{-1} x}}{1 + x^2}\,dx$:
a) $e^{\tan^{-1} x} + C$
b) $\frac{e^{\tan^{-1} x}}{1 + x^2} + C$
c) $\tan^{-1}(e^x) + C$
d) $\log_e(1 + e^{\tan^{-1} x}) + C$

3. **[Conceptual]** Evaluate $\int \sin^3 x \cos^2 x\,dx$:
a) $\frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C$
b) $\frac{\cos^3 x}{3} - \frac{\cos^5 x}{5} + C$
c) $\frac{\sin^4 x}{4} - \frac{\sin^6 x}{6} + C$
d) $-\frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C$

4. **[Conceptual]** In $\int x^2 \log_e x\,dx$, using ILATE, the correct choice of first function $u$ and the resulting integral ($x > 0$) are:
a) $u = x^2$; $\frac{x^3}{3}\log_e x - \frac{x^3}{9} + C$
b) $u = \log_e x$; $\frac{x^3}{3}\log_e x - \frac{x^3}{9} + C$
c) $u = \log_e x$; $\frac{x^3}{3}\log_e x + \frac{x^3}{9} + C$
d) $u = \log_e x$; $\frac{x^3}{3}\log_e x - \frac{x^2}{6} + C$

5. **[Conceptual]** Evaluate $\int x \cos x\,dx$:
a) $x\sin x - \cos x + C$
b) $x\sin x + \cos x + C$
c) $-x\sin x + \cos x + C$
d) $x\cos x + \sin x + C$

6. **[Conceptual]** Evaluate $\int \tan^{-1} x\,dx$:
a) $x\tan^{-1} x + \frac{1}{2}\log_e(1 + x^2) + C$
b) $x\tan^{-1} x - \log_e(1 + x^2) + C$
c) $x\tan^{-1} x - \frac{1}{2}\log_e(1 + x^2) + C$
d) $\frac{1}{1 + x^2} + C$

7. **[Conceptual]** Evaluate $\int e^x(\sin x + \cos x)\,dx$:
a) $e^x\cos x + C$
b) $-e^x\cos x + C$
c) $e^x\sin x + C$
d) $e^x(\sin x - \cos x) + C$

8. **[Conceptual]** Evaluate $\int e^x \frac{x}{(x + 1)^2}\,dx$:
a) $\frac{e^x}{x + 1} + C$
b) $-\frac{e^x}{x + 1} + C$
c) $\frac{x e^x}{x + 1} + C$
d) $e^x\log_e|x + 1| + C$

9. **[Conceptual]** Evaluate $\int e^{2x}\sin x\,dx$:
a) $\frac{e^{2x}}{5}(2\sin x + \cos x) + C$
b) $\frac{e^{2x}}{5}(2\sin x - \cos x) + C$
c) $\frac{e^{2x}}{3}(2\sin x - \cos x) + C$
d) $\frac{e^{2x}}{5}(\sin x - 2\cos x) + C$

10. **[Conceptual]** Evaluate $\int \left[\log_e(\log_e x) + \frac{1}{(\log_e x)^2}\right]dx$ ($x > 1$):
a) $x\log_e(\log_e x) - \frac{x}{\log_e x} + C$
b) $x\log_e(\log_e x) + \frac{x}{\log_e x} + C$
c) $\frac{x}{\log_e x} - x\log_e(\log_e x) + C$
d) $x\log_e x - \frac{x}{\log_e x} + C$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Let $f(x) = \int \frac{(2 - x^2)e^x}{\sqrt{1 + x}(1 - x)^{3/2}}\,dx$. If $f(0) = 0$, then $f\left(\frac{1}{2}\right)$ is equal to:
a) $\sqrt{3e} - 1$
b) $\sqrt{3e} + 1$
c) $\sqrt{2e} + 1$
d) $\sqrt{2e} - 1$

12. **[JEE Main 2025 Jan]** If $\int e^x\left(\frac{x\sin^{-1} x}{\sqrt{1 - x^2}} + \frac{\sin^{-1} x}{(1 - x^2)^{3/2}} + \frac{x}{1 - x^2}\right)dx = g(x) + C$, where $C$ is the constant of integration, then $g\left(\frac{1}{2}\right)$ equals:
a) $\frac{\pi}{4}\sqrt{\frac{e}{3}}$
b) $\frac{\pi}{6}\sqrt{\frac{e}{3}}$
c) $\frac{\pi}{4}\sqrt{\frac{e}{2}}$
d) $\frac{\pi}{6}\sqrt{\frac{e}{2}}$

13. **[JEE Main 2025 Jan]** Let $\int x^3\sin x\,dx = g(x) + C$, where $C$ is the constant of integration. If $8\left(g\left(\frac{\pi}{2}\right) + g'\left(\frac{\pi}{2}\right)\right) = \alpha\pi^3 + \beta\pi^2 + \gamma$, with $\alpha, \beta, \gamma \in \mathbb{Z}$, then $\alpha + \beta - \gamma$ equals:
a) $48$
b) $55$
c) $62$
d) $47$

14. **[JEE Main 2023 Apr — 10 Apr Shift 1]** If $I(x) = \int e^{\sin^2 x}(\cos x\sin 2x - \sin x)\,dx$ and $I(0) = 1$, then $I\left(\frac{\pi}{3}\right)$ is equal to:
a) $-\frac{1}{2}e^{3/4}$
b) $\frac{1}{2}e^{3/4}$
c) $-e^{3/4}$
d) $e^{3/4}$

15. **[JEE Main 2024 Jan — 27 Jan Shift 2]** The integral $\int \frac{(x^8 - x^2)\,dx}{(x^{12} + 3x^6 + 1)\tan^{-1}\left(x^3 + \frac{1}{x^3}\right)}$ is equal to:
a) $\log_e\left(\left|\tan^{-1}\left(x^3 + \frac{1}{x^3}\right)\right|\right)^{1/3} + C$
b) $\log_e\left(\left|\tan^{-1}\left(x^3 + \frac{1}{x^3}\right)\right|\right)^{1/2} + C$
c) $\log_e\left(\left|\tan^{-1}\left(x^3 + \frac{1}{x^3}\right)\right|\right) + C$
d) $\log_e\left(\left|\tan^{-1}\left(x^3 + \frac{1}{x^3}\right)\right|\right)^3 + C$

### Answer Key (Topic 8.2)

1. a
2. a
3. a
4. b
5. b
6. c
7. c
8. a
9. b
10. a
11. a
12. b
13. b
14. b
15. a

### Step-by-Step Solutions (Topic 8.2)

1. **a:** Put $t = \log_e x \implies dt = \frac{dx}{x}$. Integral becomes $\int t^3\,dt = \frac{t^4}{4} + C = \frac{(\log_e x)^4}{4} + C$.
2. **a:** Put $t = \tan^{-1} x \implies dt = \frac{dx}{1 + x^2}$. Integral becomes $\int e^t\,dt = e^t + C = e^{\tan^{-1} x} + C$.
3. **a:** Power of $\sin x$ is odd ($3$), so save one $\sin x\,dx$ and write $\sin^2 x = 1 - \cos^2 x$. Put $t = \cos x \implies dt = -\sin x\,dx$: $\int (1 - t^2)t^2(-dt) = \int (t^4 - t^2)\,dt = \frac{t^5}{5} - \frac{t^3}{3} + C = \frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C$.
4. **b:** In ILATE, **L** ($\log_e x$) beats **A** ($x^2$). So $u = \log_e x$, $v = x^2$. Then $\int x^2\log_e x\,dx = \frac{x^3}{3}\log_e x - \int \frac{1}{x}\cdot\frac{x^3}{3}\,dx = \frac{x^3}{3}\log_e x - \frac{1}{3}\int x^2\,dx = \frac{x^3}{3}\log_e x - \frac{x^3}{9} + C$.
5. **b:** By ILATE, $u = x$, $v = \cos x$. Then $\int x\cos x\,dx = x\sin x - \int (1)\sin x\,dx = x\sin x - (-\cos x) + C = x\sin x + \cos x + C$.
6. **c:** Write as $\int (\tan^{-1} x)\cdot 1\,dx$ with $u = \tan^{-1} x$, $v = 1$. Then $x\tan^{-1} x - \int \frac{x}{1 + x^2}\,dx$. Put $t = 1 + x^2 \implies x\,dx = \frac{dt}{2}$, giving $x\tan^{-1} x - \frac{1}{2}\log_e(1 + x^2) + C$.
7. **c:** Let $f(x) = \sin x$, so $f'(x) = \cos x$. By $\int e^x[f(x) + f'(x)]\,dx = e^x f(x) + C$, the answer is $e^x\sin x + C$.
8. **a:** Split $\frac{x}{(x+1)^2} = \frac{(x+1) - 1}{(x+1)^2} = \frac{1}{x+1} - \frac{1}{(x+1)^2}$. With $f(x) = \frac{1}{x+1}$, $f'(x) = -\frac{1}{(x+1)^2}$. Result: $\frac{e^x}{x + 1} + C$.
9. **b:** Use $\int e^{ax}\sin(bx)\,dx = \frac{e^{ax}}{a^2 + b^2}(a\sin bx - b\cos bx) + C$ with $a = 2, b = 1$: $\frac{e^{2x}}{4 + 1}(2\sin x - \cos x) + C = \frac{e^{2x}}{5}(2\sin x - \cos x) + C$.
10. **a:** Put $t = \log_e x \implies x = e^t, dx = e^t\,dt$. Integral becomes $\int e^t\left(\log_e t + \frac{1}{t^2}\right)dt$. Add and subtract $\frac{1}{t}$: $\int e^t\left[\left(\log_e t - \frac{1}{t}\right) + \left(\frac{1}{t} + \frac{1}{t^2}\right)\right]dt$! Wait: check the derivative of $\log_e t - \frac{1}{t}$: it is $\frac{1}{t} + \frac{1}{t^2}$! So by the cancellation form, the answer is $e^t\left(\log_e t - \frac{1}{t}\right) + C = x\log_e(\log_e x) - \frac{x}{\log_e x} + C$.
11. **a:** Rewrite $2 - x^2 = (1 - x^2) + 1 = (1 + x)(1 - x) + 1$. Dividing by $\sqrt{1 + x}(1 - x)^{3/2}$ gives:
    $$\frac{(1+x)(1-x)}{\sqrt{1+x}(1-x)^{3/2}} + \frac{1}{\sqrt{1+x}(1-x)^{3/2}} = \sqrt{\frac{1+x}{1-x}} + \frac{1}{\sqrt{1+x}(1-x)^{3/2}}$$
    Check $g(x) = \sqrt{\frac{1+x}{1-x}}$: $g'(x) = \frac{1}{2}\sqrt{\frac{1-x}{1+x}}\cdot\frac{(1-x)+(1+x)}{(1-x)^2} = \frac{1}{\sqrt{1+x}(1-x)^{3/2}}$! By the cancellation rule, $f(x) = e^x\sqrt{\frac{1+x}{1-x}} + C$. Since $f(0) = 1 + C = 0 \implies C = -1$. Therefore $f\left(\frac{1}{2}\right) = e^{1/2}\sqrt{\frac{3/2}{1/2}} - 1 = \sqrt{3e} - 1$.
12. **b:** Let $h(x) = \frac{x\sin^{-1} x}{\sqrt{1 - x^2}}$. Differentiate using quotient and product rules:
    $$h'(x) = \frac{\left(\sin^{-1} x + \frac{x}{\sqrt{1 - x^2}}\right)\sqrt{1 - x^2} - (x\sin^{-1} x)\left(\frac{-x}{\sqrt{1 - x^2}}\right)}{1 - x^2}$$
    $$= \frac{\sin^{-1} x(1 - x^2 + x^2)}{(1 - x^2)^{3/2}} + \frac{x}{1 - x^2} = \frac{\sin^{-1} x}{(1 - x^2)^{3/2}} + \frac{x}{1 - x^2}$$
    Exact match! So $g(x) = e^x h(x) = \frac{x e^x \sin^{-1} x}{\sqrt{1 - x^2}}$. At $x = \frac{1}{2}$: $g\left(\frac{1}{2}\right) = \frac{\frac{1}{2} \cdot e^{1/2} \cdot \frac{\pi}{6}}{\frac{\sqrt{3}}{2}} = \frac{\pi}{6}\sqrt{\frac{e}{3}}$.
13. **b:** Using the tabular by-parts method (differentiate $x^3$, integrate $\sin x$):
    - $(+x^3)(-\cos x) = -x^3\cos x$
    - $(-3x^2)(-\sin x) = +3x^2\sin x$
    - $(+6x)(\cos x) = +6x\cos x$
    - $(-6)(\sin x) = -6\sin x$
    Thus $g(x) = -x^3\cos x + 3x^2\sin x + 6x\cos x - 6\sin x$ (and $g'(x) = x^3\sin x$). At $x = \frac{\pi}{2}$: $g\left(\frac{\pi}{2}\right) = 0 + 3\left(\frac{\pi^2}{4}\right) + 0 - 6 = \frac{3\pi^2}{4} - 6$, and $g'\left(\frac{\pi}{2}\right) = \frac{\pi^3}{8}$. Therefore $8\left(g\left(\frac{\pi}{2}\right) + g'\left(\frac{\pi}{2}\right)\right) = \pi^3 + 6\pi^2 - 48$. Comparing: $\alpha = 1, \beta = 6, \gamma = -48 \implies \alpha + \beta - \gamma = 1 + 6 - (-48) = 55$.
14. **b:** Write $\cos x\sin 2x - \sin x = \sin 2x\left(\cos x - \frac{1}{2\cos x}\right)$ (since $\sin 2x = 2\sin x\cos x$). Put $t = \sin^2 x \implies dt = \sin 2x\,dx$, and $\cos x = \sqrt{1 - t}$ (for $x \in [0, \frac{\pi}{3}]$):
    $$I(x) = \int e^t\left(\sqrt{1 - t} - \frac{1}{2\sqrt{1 - t}}\right)dt$$
    Notice $\frac{d}{dt}\left(\sqrt{1 - t}\right) = -\frac{1}{2\sqrt{1 - t}}$! By the cancellation form, $I(x) = e^t\sqrt{1 - t} + C = e^{\sin^2 x}\cos x + C$. From $I(0) = 1 + C = 1 \implies C = 0$. At $x = \frac{\pi}{3}$: $I\left(\frac{\pi}{3}\right) = e^{3/4}\cdot\frac{1}{2} = \frac{1}{2}e^{3/4}$.
15. **a:** Put $t = \tan^{-1}\left(x^3 + \frac{1}{x^3}\right)$. Differentiate:
    $$dt = \frac{3x^2 - \frac{3}{x^4}}{1 + \left(x^3 + \frac{1}{x^3}\right)^2}\,dx = \frac{3\left(\frac{x^6 - 1}{x^4}\right)}{\frac{x^{12} + 3x^6 + 1}{x^6}}\,dx = \frac{3(x^8 - x^2)}{x^{12} + 3x^6 + 1}\,dx$$
    So the integral becomes $\frac{1}{3}\int \frac{dt}{t} = \frac{1}{3}\log_e|t| + C = \log_e\left(\left|\tan^{-1}\left(x^3 + \frac{1}{x^3}\right)\right|\right)^{1/3} + C$.

---

## Topic 8.3: Partial Fractions & All 10 Standard Quadratic / Square-Root Integrals

### Full Detailed Explanation

#### Everyday Intuition
Imagine you are handed a **mixed bill** of ₹$70$ from splitting a snack bill between two friends, and you only know how to record **one person's share at a time**. In fractions, adding two simple fractions gives one messy fraction:
$$\frac{1}{x - 1} - \frac{1}{x + 1} = \frac{2}{x^2 - 1}$$
**Partial fractions** is simply running that addition **in reverse**: you break a complicated fraction like $\frac{2}{x^2 - 1}$ back into simple pieces $\frac{1}{x - 1}$ and $-\frac{1}{x + 1}$, because each piece integrates straight to $\log_e|x \pm 1|$!

And what if the quadratic bottom does **not** factor cleanly (like $x^2 + 4x + 13$)? Think of it like sliding a furniture box slightly sideways until it sits centered at the origin: **completing the square** turns $x^2 + 4x + 13$ into $(x + 2)^2 + 3^2$, which matches one of our **standard quadratic / square-root templates** right away!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Decision Map for Partial Fractions and Standard Quadratic Square-Root Integrals" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u8t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u8t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="au-u8t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Roadmap: Rational Fractions &amp; Standard Quadratic / √Q Integrals</text>

  <!-- Root node -->
  <rect x="195" y="42" width="250" height="32" rx="7" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.5"/>
  <text x="320" y="62" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Identify Form of P(x)/Q(x) or √Q(x)</text>

  <!-- Three arrows down -->
  <line x1="250" y1="74" x2="114" y2="100" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u8t3)"/>
  <line x1="320" y1="74" x2="320" y2="100" stroke="#0F9D58" stroke-width="1.5" marker-end="url(#ag-u8t3)"/>
  <line x1="390" y1="74" x2="526" y2="100" stroke="#B8860B" stroke-width="1.5" marker-end="url(#au-u8t3)"/>

  <!-- Branch 1: Partial Fractions -->
  <rect x="20" y="102" width="188" height="118" rx="8" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.4"/>
  <text x="114" y="121" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#2563EB">1. Factorable P(x) / Q(x)</text>
  <text x="114" y="138" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">deg P ≥ deg Q → Divide first!</text>
  <text x="114" y="156" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Distinct (x−a)(x−b) → A/(x−a)+B/(x−b)</text>
  <text x="114" y="173" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Repeated (x−a)² → A/(x−a)+B/(x−a)²</text>
  <text x="114" y="190" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Irred. (x²+bx+c) → (Ax+B)/(x²+bx+c)</text>
  <text x="114" y="208" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#2563EB">→ logₑ|·| and tan⁻¹(·) terms</text>

  <!-- Branch 2: Linear / Quadratic or sqrt(Quadratic) -->
  <rect x="226" y="102" width="188" height="118" rx="8" fill="#0F9D58" fill-opacity="0.08" stroke="#0F9D58" stroke-width="1.4"/>
  <text x="320" y="121" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#0F9D58">2. (px+q)/Q  or  (px+q)/√Q</text>
  <text x="320" y="139" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Write px + q = A(2ax+b) + B</text>
  <text x="320" y="156" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Part A → Put t = Q (logₑ|Q| or 2√Q)</text>
  <text x="320" y="173" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Part B → Complete square:</text>
  <text x="320" y="189" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">a[(x + b/2a)² ± k²]</text>
  <text x="320" y="208" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#0F9D58">→ Match standard tan⁻¹, sin⁻¹, logₑ</text>

  <!-- Branch 3: Numerator sqrt(a^2 +- x^2) -->
  <rect x="432" y="102" width="188" height="118" rx="8" fill="#B8860B" fill-opacity="0.08" stroke="#B8860B" stroke-width="1.4"/>
  <text x="526" y="121" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#B8860B">3. Numerator √(a² ± x²), √(x²−a²)</text>
  <text x="526" y="139" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Memory Pattern (all start same!):</text>
  <text x="526" y="156" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">(x/2)·√(same)  ±  (a²/2)·(1/√same)</text>
  <text x="526" y="174" font-family="system-ui,sans-serif" font-size="9.1" text-anchor="middle" fill="#DC2626">√(a²−x²) → x = a sin θ (sin⁻¹)</text>
  <text x="526" y="190" font-family="system-ui,sans-serif" font-size="9.1" text-anchor="middle" fill="#2563EB">√(a²+x²) → x = a tan θ (+ logₑ)</text>
  <text x="526" y="206" font-family="system-ui,sans-serif" font-size="9.1" text-anchor="middle" fill="#0F9D58">√(x²−a²) → x = a sec θ (− logₑ)</text>
</svg>

1. **Integration by Partial Fractions (Step-by-Step Rules):**
   - First check degrees of $\frac{P(x)}{Q(x)}$!
     - If $\deg(P) \ge \deg(Q)$ (**improper**), perform polynomial long division first: $\frac{P(x)}{Q(x)} = \text{Quotient}(x) + \frac{\text{Remainder}(x)}{Q(x)}$, where $\deg(R) < \deg(Q)$.
   - Once **proper** ($\deg(P) < \deg(Q)$), factor $Q(x)$ over $\mathbb{R}$ and match these templates:
     - **Distinct linear factors:** $\frac{px + q}{(x - a)(x - b)} = \frac{A}{x - a} + \frac{B}{x - b}$.
     - **Repeated linear factor:** $\frac{px^2 + qx + r}{(x - a)^2(x - b)} = \frac{A}{x - a} + \frac{B}{(x - a)^2} + \frac{C}{x - b}$.
     - **Irreducible quadratic factor** ($b^2 - 4ac < 0$): $\frac{px^2 + qx + r}{(x - a)(x^2 + bx + c)} = \frac{A}{x - a} + \frac{Bx + C}{x^2 + bx + c}$.
   - **Find constants in 2 seconds (Cover-Up Method for distinct linear factors):** To find $A$ above $(x - a)$, cover $(x - a)$ in the original fraction and plug in $x = a$! Example: $\frac{3x + 1}{(x - 1)(x + 2)}$: $A = \frac{3(1)+1}{1+2} = \frac{4}{3}$; $B = \frac{3(-2)+1}{-2-1} = \frac{5}{3}$! (Check: $\frac{4(x+2)+5(x-1)}{3(x-1)(x+2)} = \frac{9x+3}{3(x-1)(x+2)} = \frac{3x+1}{(x-1)(x+2)}$. Exact!)

2. **Quick Proof of the Three Fundamental Rational Forms (Types 1–3):**
   - **$\int \frac{dx}{x^2 + a^2}$:** Put $x = a\tan\theta \implies dx = a\sec^2\theta\,d\theta$, $x^2 + a^2 = a^2\sec^2\theta$. Integral becomes $\int \frac{a\sec^2\theta}{a^2\sec^2\theta}\,d\theta = \frac{\theta}{a} + C = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$.
   - **$\int \frac{dx}{a^2 - x^2}$:** Partial fractions! $\frac{1}{(a - x)(a + x)} = \frac{1}{2a}\left(\frac{1}{a + x} + \frac{1}{a - x}\right)$. Integrating gives $\frac{1}{2a}[\log_e|a + x| - \log_e|a - x|] + C = \frac{1}{2a}\log_e\left|\frac{a + x}{a - x}\right| + C$. *(Watch the minus sign from differentiating $a - x$!)*
   - **$\int \frac{dx}{x^2 - a^2}$:** Just the negative of $\frac{1}{a^2 - x^2}$, giving $\frac{1}{2a}\log_e\left|\frac{x - a}{x + a}\right| + C$. *(Memory cue: numerator has the smaller/minus order $x - a$ when $x^2$ comes first, and $a + x$ when $a^2$ comes first!)*

3. **Quick Proof of the Three Square-Root Denominator Forms (Types 4–6):**
   - **$\int \frac{dx}{\sqrt{a^2 - x^2}}$:** Put $x = a\sin\theta \implies dx = a\cos\theta\,d\theta$, $\sqrt{a^2 - x^2} = a\cos\theta$ (for $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$). Integral becomes $\int d\theta = \theta + C = \sin^{-1}\left(\frac{x}{a}\right) + C$.
   - **$\int \frac{dx}{\sqrt{x^2 + a^2}}$:** Put $x = a\tan\theta \implies dx = a\sec^2\theta\,d\theta$, $\sqrt{x^2 + a^2} = a\sec\theta$. Integral becomes $\int \sec\theta\,d\theta = \log_e|\sec\theta + \tan\theta| + C = \log_e\left|\frac{\sqrt{x^2+a^2}}{a} + \frac{x}{a}\right| + C = \log_e\left|x + \sqrt{x^2 + a^2}\right| + C_1$ (absorbing $-\log_e a$ into $C_1$!).
   - **$\int \frac{dx}{\sqrt{x^2 - a^2}}$:** Put $x = a\sec\theta \implies dx = a\sec\theta\tan\theta\,d\theta$, $\sqrt{x^2 - a^2} = a\tan\theta$. Integral becomes $\int \sec\theta\,d\theta = \log_e|\sec\theta + \tan\theta| + C = \log_e\left|x + \sqrt{x^2 - a^2}\right| + C_1$ (absorbing $-\log_e a$!).

4. **Handling Any General Quadratic Denominator (Types 7–8):**
   - For $\int \frac{dx}{ax^2 + bx + c}$ or $\int \frac{dx}{\sqrt{ax^2 + bx + c}}$ ($a \neq 0$):
     1. Pull $a$ (or $\sqrt{|a|}$) outside so the coefficient of $x^2$ is $+1$ (or $-1$ if inside a root with $a < 0$!).
     2. Complete the square: $x^2 + \frac{b}{a}x + \frac{c}{a} = \left(x + \frac{b}{2a}\right)^2 + \left(\frac{c}{a} - \frac{b^2}{4a^2}\right)$.
     3. Put $t = x + \frac{b}{2a}$ ($dt = dx$) and apply the matching formula from Types 1–6!

5. **Handling Linear Over Quadratic (Types 9–10):**
   - For $\int \frac{(px + q)\,dx}{ax^2 + bx + c}$ or $\int \frac{(px + q)\,dx}{\sqrt{ax^2 + bx + c}}$:
     1. Write the numerator as a combination of the **derivative of the quadratic** ($2ax + b$) plus a constant:
        $$px + q = A(2ax + b) + B$$
     2. Match coefficients of $x$ and constants: $A = \frac{p}{2a}$ and $B = q - Ab = q - \frac{pb}{2a}$.
     3. Split into two easy integrals!
        - For denominator $ax^2 + bx + c$: $A\log_e|ax^2 + bx + c| + B\int\frac{dx}{ax^2 + bx + c}$.
        - For denominator $\sqrt{ax^2 + bx + c}$: $2A\sqrt{ax^2 + bx + c} + B\int\frac{dx}{\sqrt{ax^2 + bx + c}}$.

6. **The Three Numerator Square-Root Siblings (Types 11–13):**
   - How are they derived? **Integration by parts with $v = 1$!** Take $\int \sqrt{a^2 - x^2}\cdot 1\,dx$ with $u = \sqrt{a^2 - x^2}$:
     $$I = x\sqrt{a^2 - x^2} - \int x\cdot\frac{-x}{\sqrt{a^2 - x^2}}\,dx = x\sqrt{a^2 - x^2} + \int \frac{a^2 - (a^2 - x^2)}{\sqrt{a^2 - x^2}}\,dx$$
     $$I = x\sqrt{a^2 - x^2} + a^2\sin^{-1}\left(\frac{x}{a}\right) - I \implies 2I = x\sqrt{a^2 - x^2} + a^2\sin^{-1}\left(\frac{x}{a}\right)$$
     Dividing by $2$ gives the formula! The exact same trick derives $\sqrt{x^2 + a^2}$ and $\sqrt{x^2 - a^2}$!
   - **One-line memory rule:** Every sibling equals **$\frac{x}{2}\sqrt{\text{same}} + \left(\text{sign of } a^2\right)\frac{a^2}{2}\cdot\left(\text{integral of } \frac{1}{\sqrt{\text{same}}}\right)$**!
   - (And for $\int \sqrt{ax^2 + bx + c}\,dx$, complete the square first, then plug into the matching sibling!)

7. **Bonus Rational Trig Patterns (Appearing Often in JEE Main!):**
   - For $\int \frac{dx}{a\sin^2 x + b\cos^2 x}$ (or with $c\sin x\cos x$): divide top and bottom by $\cos^2 x$ and substitute $t = \tan x$ ($dt = \sec^2 x\,dx$) to get $\int \frac{dt}{at^2 + ct + b}$!
   - For $\int \frac{dx}{a + b\cos x}$ or $\int \frac{dx}{a + b\sin x}$: substitute $t = \tan\frac{x}{2}$ (Weierstrass substitution!), using $\sin x = \frac{2t}{1 + t^2}$, $\cos x = \frac{1 - t^2}{1 + t^2}$, and $dx = \frac{2\,dt}{1 + t^2}$!

#### Formulas, Symbols & Conditions
- **Standard Rational Denominator Integrals ($a > 0$):**
$$\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$$
$$\int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\log_e\left|\frac{a + x}{a - x}\right| + C \;\; (x \neq \pm a)$$
$$\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\log_e\left|\frac{x - a}{x + a}\right| + C \;\; (x \neq \pm a)$$
- **Standard Square-Root Denominator Integrals ($a > 0$):**
$$\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C \;\; (|x| < a)$$
$$\int \frac{dx}{\sqrt{x^2 + a^2}} = \log_e\left|x + \sqrt{x^2 + a^2}\right| + C \;\; (x \in \mathbb{R})$$
$$\int \frac{dx}{\sqrt{x^2 - a^2}} = \log_e\left|x + \sqrt{x^2 - a^2}\right| + C \;\; (|x| > a)$$
- **General Quadratic Reductions ($a \neq 0$):**
  - Complete the square for $\int \frac{dx}{ax^2 + bx + c}$ and $\int \frac{dx}{\sqrt{ax^2 + bx + c}}$.
  - Write $px + q = \frac{p}{2a}(2ax + b) + \left(q - \frac{pb}{2a}\right)$ for $\int \frac{(px + q)\,dx}{ax^2 + bx + c}$ and $\int \frac{(px + q)\,dx}{\sqrt{ax^2 + bx + c}}$.
- **Standard Numerator Square-Root Integrals ($a > 0$):**
$$\int \sqrt{a^2 - x^2}\,dx = \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{x}{a}\right) + C \;\; (|x| \le a)$$
$$\int \sqrt{a^2 + x^2}\,dx = \frac{x}{2}\sqrt{a^2 + x^2} + \frac{a^2}{2}\log_e\left|x + \sqrt{a^2 + x^2}\right| + C$$
$$\int \sqrt{x^2 - a^2}\,dx = \frac{x}{2}\sqrt{x^2 - a^2} - \frac{a^2}{2}\log_e\left|x + \sqrt{x^2 - a^2}\right| + C \;\; (|x| \ge a)$$

#### Common Mistakes & Traps
- **Trap 1 (Partial fractions on an improper fraction):** Applying $\frac{A}{x-1} + \frac{B}{x+1}$ to $\frac{x^2}{x^2 - 1}$ is completely wrong! Always divide first: $\frac{x^2}{x^2 - 1} = 1 + \frac{1}{x^2 - 1}$.
- **Trap 2 (Forgetting the $\frac{1}{a}$ factor in $\frac{1}{x^2+a^2}$ vs NO $\frac{1}{a}$ in $\frac{1}{\sqrt{a^2-x^2}}$):** Double-check by dimensions or differentiating! $\int\frac{dx}{x^2+9} = \frac{1}{3}\tan^{-1}\frac{x}{3} + C$, whereas $\int\frac{dx}{\sqrt{9-x^2}} = \sin^{-1}\frac{x}{3} + C$ (NO $\frac{1}{3}$!).
- **Trap 3 (Negative coefficient of $x^2$ inside a square root):** In $\int\frac{dx}{\sqrt{3 - 2x - x^2}}$, NEVER pull $\sqrt{-1}$ out! Pull minus out inside the root carefully: $3 - (x^2 + 2x) = 3 - [(x+1)^2 - 1] = 4 - (x+1)^2 = 2^2 - (x+1)^2$, giving $\sin^{-1}\left(\frac{x+1}{2}\right) + C$.
- **Trap 4 (Wrong sign on $\frac{a^2}{2}$ in $\int\sqrt{x^2 - a^2}\,dx$):** It is **minus** $\frac{a^2}{2}\log_e|x + \sqrt{x^2 - a^2}|$, matching the minus sign in front of $a^2$!
- **Trap 5 (Forgetting the coefficient of $x^2$ in $\frac{1}{a^2 + b^2 x^2}$):** In $\int\frac{dx}{4 + 9x^2}$, divide out $9$ (so $a = \frac{2}{3}$) or substitute $t = 3x$ ($dx = \frac{dt}{3}$): $\frac{1}{3}\cdot\frac{1}{2}\tan^{-1}\frac{3x}{2} + C = \frac{1}{6}\tan^{-1}\frac{3x}{2} + C$.

#### JEE Main Speed Shortcuts
- **Cover-up rule** finds coefficients of all distinct linear factors in under 10 seconds with zero simultaneous equations!
- **Quick check for $\frac{1}{x^2 - a^2}$ vs $\frac{1}{a^2 - x^2}$:** Plug a point to verify the sign of the derivative! For $\int\frac{dx}{x^2 - a^2}$, differentiate $\frac{1}{2a}\log_e\left|\frac{x-a}{x+a}\right|$: $\frac{1}{2a}\left(\frac{1}{x-a} - \frac{1}{x+a}\right) = \frac{1}{2a}\cdot\frac{2a}{x^2 - a^2} = \frac{1}{x^2 - a^2}$!
- **Rational powers like $x^{1/2}$ and $x^{1/3}$ in the same integral:** Substitute $x = u^L$ where $L = \text{LCM}$ of all denominators of fractional exponents! Example: for $x^{2/3}$ and $x^{1/2}$, $\text{LCM}(3, 2) = 6 \implies x = u^6, dx = 6u^5\,du$ kills every root at once!
- **Integrals of the form $\int \frac{dx}{(x^2+a^2)(x^2+b^2)}$:** Temporarily treat $y = x^2$ (NOT substituting $dy$!) just to split partial fractions: $\frac{1}{(y+a^2)(y+b^2)} = \frac{1}{b^2 - a^2}\left(\frac{1}{y+a^2} - \frac{1}{y+b^2}\right)$, then integrate straight into $\tan^{-1}$!

---

### Solved Examples (Topic 8.3)

#### Example 1 (Basic Foundation)
**Question:** Evaluate $\int \frac{5x - 1}{(x - 1)(x + 2)}\,dx$.
**Solution:**
- Step 1: Proper fraction ($\deg 1 < \deg 2$) with distinct linear factors. Write $\frac{5x - 1}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}$.
- Step 2: Cover-up method:
  - At $x = 1$: $A = \frac{5(1) - 1}{1 + 2} = \frac{4}{3}$.
  - At $x = -2$: $B = \frac{5(-2) - 1}{-2 - 1} = \frac{-11}{-3} = \frac{11}{3}$.
- Step 3: Integrate each simple fraction:
  $$\frac{4}{3}\log_e|x - 1| + \frac{11}{3}\log_e|x + 2| + C$$

#### Example 2 (Basic Foundation)
**Question:** Evaluate $\int \frac{dx}{2x^2 + 8x + 26}$.
**Solution:**
- Step 1: Factor out $a = 2$ from the denominator: $\frac{1}{2}\int \frac{dx}{x^2 + 4x + 13}$.
- Step 2: Complete the square: $x^2 + 4x + 13 = (x + 2)^2 - 4 + 13 = (x + 2)^2 + 3^2$.
- Step 3: Apply $\int \frac{dt}{t^2 + a^2} = \frac{1}{a}\tan^{-1}\left(\frac{t}{a}\right) + C$ with $t = x + 2, a = 3$:
  $$\frac{1}{2}\cdot\frac{1}{3}\tan^{-1}\left(\frac{x + 2}{3}\right) + C = \frac{1}{6}\tan^{-1}\left(\frac{x + 2}{3}\right) + C$$

#### Example 3 (Application)
**Question:** Evaluate $\int \frac{3x + 5}{\sqrt{7 - 6x - x^2}}\,dx$.
**Solution:**
- Step 1: Derivative of $Q(x) = 7 - 6x - x^2$ is $Q'(x) = -6 - 2x$. Write $3x + 5 = A(-2x - 6) + B$.
- Step 2: Match $x$-coefficients: $-2A = 3 \implies A = -\frac{3}{2}$. Match constants: $-6A + B = 5 \implies 9 + B = 5 \implies B = -4$.
- Step 3: Split into two integrals:
  $$-\frac{3}{2}\int \frac{-2x - 6}{\sqrt{7 - 6x - x^2}}\,dx - 4\int \frac{dx}{\sqrt{7 - 6x - x^2}}$$
- Step 4: First part uses $\int \frac{Q'}{\sqrt{Q}}\,dx = 2\sqrt{Q}$: $-\frac{3}{2}\cdot 2\sqrt{7 - 6x - x^2} = -3\sqrt{7 - 6x - x^2}$.
- Step 5: For the second part, complete the square: $7 - (x^2 + 6x) = 7 - [(x + 3)^2 - 9] = 16 - (x + 3)^2 = 4^2 - (x + 3)^2$.
  $$-4\int \frac{dx}{\sqrt{4^2 - (x + 3)^2}} = -4\sin^{-1}\left(\frac{x + 3}{4}\right)$$
- Step 6: Combine: $-3\sqrt{7 - 6x - x^2} - 4\sin^{-1}\left(\frac{x + 3}{4}\right) + C$.

#### Example 4 (Application)
**Question:** Evaluate $\int \sqrt{x^2 + 4x + 13}\,dx$.
**Solution:**
- Step 1: Complete the square: $x^2 + 4x + 13 = (x + 2)^2 + 3^2$. Put $t = x + 2$ ($dt = dx$).
- Step 2: Apply $\int \sqrt{t^2 + a^2}\,dt = \frac{t}{2}\sqrt{t^2 + a^2} + \frac{a^2}{2}\log_e\left|t + \sqrt{t^2 + a^2}\right| + C$ with $a = 3$:
  $$\frac{x + 2}{2}\sqrt{x^2 + 4x + 13} + \frac{9}{2}\log_e\left|x + 2 + \sqrt{x^2 + 4x + 13}\right| + C$$

#### Example 5 (JEE Main Entrance Level)
**Question:** Evaluate $\int \frac{2x + 3}{(x - 1)(x^2 + 4)}\,dx$.
**Solution:**
- Step 1: Since $x^2 + 4$ is irreducible over $\mathbb{R}$, write:
  $$\frac{2x + 3}{(x - 1)(x^2 + 4)} = \frac{A}{x - 1} + \frac{Bx + C}{x^2 + 4}$$
- Step 2: Clear denominators: $2x + 3 = A(x^2 + 4) + (Bx + C)(x - 1)$.
- Step 3: Put $x = 1$: $5 = 5A \implies A = 1$.
- Step 4: Match $x^2$-coefficient: $0 = A + B \implies B = -1$. Match constant term: $3 = 4A - C \implies 3 = 4 - C \implies C = 1$.
- Step 5: Split and integrate:
  $$\int \frac{dx}{x - 1} + \int \frac{-x + 1}{x^2 + 4}\,dx = \int \frac{dx}{x - 1} - \frac{1}{2}\int \frac{2x}{x^2 + 4}\,dx + \int \frac{dx}{x^2 + 2^2}$$
  $$= \log_e|x - 1| - \frac{1}{2}\log_e(x^2 + 4) + \frac{1}{2}\tan^{-1}\left(\frac{x}{2}\right) + K$$

---

### Try These (Topic 8.3)

1. **[Conceptual]** Evaluate $\int \frac{dx}{x^2 + 16}$:
a) $\tan^{-1}\left(\frac{x}{4}\right) + C$
b) $\frac{1}{4}\tan^{-1}\left(\frac{x}{4}\right) + C$
c) $\frac{1}{16}\tan^{-1}\left(\frac{x}{4}\right) + C$
d) $\frac{1}{8}\log_e\left|\frac{x - 4}{x + 4}\right| + C$

2. **[Conceptual]** Evaluate $\int \frac{dx}{25 - x^2}$ ($|x| < 5$):
a) $\frac{1}{10}\log_e\left|\frac{5 + x}{5 - x}\right| + C$
b) $\frac{1}{10}\log_e\left|\frac{5 - x}{5 + x}\right| + C$
c) $\frac{1}{5}\log_e\left|\frac{5 + x}{5 - x}\right| + C$
d) $\sin^{-1}\left(\frac{x}{5}\right) + C$

3. **[Conceptual]** Evaluate $\int \frac{dx}{\sqrt{9 - 4x^2}}$ ($|x| < \frac{3}{2}$):
a) $\sin^{-1}\left(\frac{2x}{3}\right) + C$
b) $\frac{1}{2}\sin^{-1}\left(\frac{2x}{3}\right) + C$
c) $\frac{1}{3}\sin^{-1}\left(\frac{2x}{3}\right) + C$
d) $\frac{1}{6}\sin^{-1}\left(\frac{2x}{3}\right) + C$

4. **[Conceptual]** Evaluate $\int \frac{dx}{\sqrt{x^2 - 9}}$ ($x > 3$):
a) $\sin^{-1}\left(\frac{x}{3}\right) + C$
b) $\log_e\left|x + \sqrt{x^2 - 9}\right| + C$
c) $\frac{1}{3}\log_e\left|x + \sqrt{x^2 - 9}\right| + C$
d) $\frac{1}{6}\log_e\left|\frac{x - 3}{x + 3}\right| + C$

5. **[Conceptual]** Evaluate $\int \frac{dx}{x^2 + 6x + 13}$:
a) $\frac{1}{2}\tan^{-1}\left(\frac{x + 3}{2}\right) + C$
b) $\tan^{-1}\left(\frac{x + 3}{2}\right) + C$
c) $\frac{1}{4}\tan^{-1}\left(\frac{x + 3}{2}\right) + C$
d) $\frac{1}{4}\log_e\left|\frac{x + 1}{x + 5}\right| + C$

6. **[Conceptual]** Evaluate $\int \frac{dx}{\sqrt{x^2 + 2x + 5}}$:
a) $\sin^{-1}\left(\frac{x + 1}{2}\right) + C$
b) $\log_e\left|x + 1 + \sqrt{x^2 + 2x + 5}\right| + C$
c) $\frac{1}{2}\tan^{-1}\left(\frac{x + 1}{2}\right) + C$
d) $2\sqrt{x^2 + 2x + 5} + C$

7. **[Conceptual]** Evaluate $\int \frac{2x + 5}{x^2 + 4x + 5}\,dx$:
a) $\log_e(x^2 + 4x + 5) + \tan^{-1}(x + 2) + C$
b) $\log_e(x^2 + 4x + 5) - \tan^{-1}(x + 2) + C$
c) $2\log_e(x^2 + 4x + 5) + \tan^{-1}(x + 2) + C$
d) $\log_e(x^2 + 4x + 5) + \frac{1}{2}\tan^{-1}(x + 2) + C$

8. **[Conceptual]** Evaluate $\int \sqrt{x^2 - 4}\,dx$ ($x \ge 2$):
a) $\frac{x}{2}\sqrt{x^2 - 4} + 2\log_e\left|x + \sqrt{x^2 - 4}\right| + C$
b) $\frac{x}{2}\sqrt{x^2 - 4} - 2\log_e\left|x + \sqrt{x^2 - 4}\right| + C$
c) $\frac{x}{2}\sqrt{x^2 - 4} - 4\log_e\left|x + \sqrt{x^2 - 4}\right| + C$
d) $\frac{x}{2}\sqrt{x^2 - 4} + 2\sin^{-1}\left(\frac{x}{2}\right) + C$

9. **[Conceptual]** Evaluate $\int \frac{x}{(x + 1)(x + 2)}\,dx$:
a) $\log_e\left|\frac{(x + 2)^2}{x + 1}\right| + C$
b) $\log_e\left|\frac{x + 1}{(x + 2)^2}\right| + C$
c) $\log_e\left|\frac{x + 2}{x + 1}\right| + C$
d) $\log_e|(x + 1)(x + 2)^2| + C$

10. **[Conceptual]** The definite value $\int_0^3 \sqrt{9 - x^2}\,dx$ (which represents a quarter-circle of radius $3$) equals:
a) $\frac{9\pi}{2}$
b) $\frac{9\pi}{4}$
c) $9\pi$
d) $\frac{3\pi}{4}$

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Let $f(x) = \int \frac{dx}{x^{2/3} + 2x^{1/2}}$ be such that $f(0) = -26 + 24\log_e(2)$. If $f(1) = a + b\log_e(3)$, where $a, b \in \mathbb{Z}$, then $a + b$ is equal to:
a) $-26$
b) $-11$
c) $-5$
d) $-18$

12. **[JEE Main 2025 Jan]** If $f(x) = \int \frac{1}{x^{1/4}(1 + x^{1/4})}\,dx$ and $f(0) = -6$, then $f(1)$ is equal to:
a) $4(\log_e 2 - 2)$
b) $2 - \log_e 2$
c) $\log_e 2 + 2$
d) $4(\log_e 2 + 2)$

13. **[JEE Main 2024 Apr — 06 Apr Shift 2]** If $\int \frac{1}{a^2\sin^2 x + b^2\cos^2 x}\,dx = \frac{1}{12}\tan^{-1}(3\tan x) + \text{constant}$ ($a, b > 0$), then the maximum value of $a\sin x + b\cos x$ is:
a) $\sqrt{40}$
b) $\sqrt{41}$
c) $\sqrt{39}$
d) $\sqrt{42}$

14. **[JEE Main 2023 Apr — 13 Apr Shift 1]** The value of $\int_0^\infty \frac{6}{e^{3x} + 6e^{2x} + 11e^x + 6}\,dx$ is equal to:
a) $\log_e\left(\frac{32}{27}\right)$
b) $\log_e\left(\frac{512}{81}\right)$
c) $\log_e\left(\frac{256}{81}\right)$
d) $\log_e\left(\frac{302}{27}\right)$

15. **[JEE Main 2021 Feb — 24 Feb Shift 1]** If $\int \frac{\cos x - \sin x}{\sqrt{8 - \sin 2x}}\,dx = a\sin^{-1}\left(\frac{\sin x + \cos x}{b}\right) + c$, where $c$ is a constant of integration, then the ordered pair $(a, b)$ is equal to:
a) $(1, -3)$
b) $(1, 3)$
c) $(-1, 3)$
d) $(3, 1)$

### Answer Key (Topic 8.3)

1. b
2. a
3. b
4. b
5. a
6. b
7. a
8. b
9. a
10. b
11. b
12. a
13. a
14. a
15. b

### Step-by-Step Solutions (Topic 8.3)

1. **b:** Match $\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$ with $a = 4$: $\frac{1}{4}\tan^{-1}\left(\frac{x}{4}\right) + C$.
2. **a:** Match $\int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\log_e\left|\frac{a + x}{a - x}\right| + C$ with $a = 5$: $\frac{1}{10}\log_e\left|\frac{5 + x}{5 - x}\right| + C$.
3. **b:** Put $t = 2x \implies dx = \frac{dt}{2}$. Integral $= \frac{1}{2}\int \frac{dt}{\sqrt{3^2 - t^2}} = \frac{1}{2}\sin^{-1}\left(\frac{2x}{3}\right) + C$.
4. **b:** Match $\int \frac{dx}{\sqrt{x^2 - a^2}} = \log_e\left|x + \sqrt{x^2 - a^2}\right| + C$ with $a = 3$ (no $\frac{1}{a}$ factor!).
5. **a:** Complete the square: $x^2 + 6x + 13 = (x + 3)^2 + 2^2$. Apply $\int \frac{dt}{t^2 + 2^2}$: $\frac{1}{2}\tan^{-1}\left(\frac{x + 3}{2}\right) + C$.
6. **b:** Complete the square: $x^2 + 2x + 5 = (x + 1)^2 + 2^2$. Apply $\int \frac{dt}{\sqrt{t^2 + 4}} = \log_e\left|t + \sqrt{t^2 + 4}\right| + C$, giving $\log_e\left|x + 1 + \sqrt{x^2 + 2x + 5}\right| + C$.
7. **a:** Derivative of denominator is $2x + 4$. Split $2x + 5 = (2x + 4) + 1$: $\int \frac{2x + 4}{x^2 + 4x + 5}\,dx + \int \frac{dx}{(x + 2)^2 + 1^2} = \log_e(x^2 + 4x + 5) + \tan^{-1}(x + 2) + C$.
8. **b:** Match $\int \sqrt{x^2 - a^2}\,dx = \frac{x}{2}\sqrt{x^2 - a^2} - \frac{a^2}{2}\log_e\left|x + \sqrt{x^2 - a^2}\right| + C$ with $a = 2$: $\frac{x}{2}\sqrt{x^2 - 4} - 2\log_e\left|x + \sqrt{x^2 - 4}\right| + C$.
9. **a:** Cover-up method: $\frac{x}{(x+1)(x+2)} = \frac{-1}{x+1} + \frac{2}{x+2}$. Integrate: $-\log_e|x + 1| + 2\log_e|x + 2| + C = \log_e\left|\frac{(x + 2)^2}{x + 1}\right| + C$.
10. **b:** Using $\int \sqrt{a^2 - x^2}\,dx = \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{x}{a}\right)$ with $a = 3$ from $0$ to $3$: $\left(0 + \frac{9}{2}\cdot\frac{\pi}{2}\right) - (0 + 0) = \frac{9\pi}{4}$.
11. **b:** $\text{LCM}(3, 2) = 6$, so substitute $u = x^{1/6}$ ($x = u^6$, $dx = 6u^5\,du$). Then $x^{2/3} = u^4$ and $x^{1/2} = u^3$:
    $$f(x) = \int \frac{6u^5\,du}{u^4 + 2u^3} = 6\int \frac{u^2}{u + 2}\,du$$
    Divide $u^2$ by $(u + 2)$: $u^2 = (u^2 - 4) + 4 = (u - 2)(u + 2) + 4$, so $\frac{u^2}{u + 2} = u - 2 + \frac{4}{u + 2}$. Integrate:
    $$f(x) = 6\left[\frac{u^2}{2} - 2u + 4\log_e|u + 2|\right] + C = 3x^{1/3} - 12x^{1/6} + 24\log_e(x^{1/6} + 2) + C$$
    At $x = 0$: $24\log_e 2 + C = -26 + 24\log_e 2 \implies C = -26$. At $x = 1$: $f(1) = 3 - 12 + 24\log_e 3 - 26 = -35 + 24\log_e 3$. Thus $a = -35, b = 24 \implies a + b = -11$.
12. **a:** Substitute $t = x^{1/4}$, so $x = t^4$ and $dx = 4t^3\,dt$:
    $$f(x) = \int \frac{4t^3\,dt}{t(1 + t)} = 4\int \frac{t^2}{t + 1}\,dt = 4\int \left(t - 1 + \frac{1}{t + 1}\right)dt$$
    $$= 4\left(\frac{t^2}{2} - t + \log_e|t + 1|\right) + C = 2x^{1/2} - 4x^{1/4} + 4\log_e(x^{1/4} + 1) + C$$
    From $f(0) = -6 \implies C = -6$. At $x = 1$: $f(1) = 2 - 4 + 4\log_e 2 - 6 = 4\log_e 2 - 8 = 4(\log_e 2 - 2)$.
13. **a:** Divide numerator and denominator by $\cos^2 x$, then put $t = \tan x$ ($dt = \sec^2 x\,dx$):
    $$\int \frac{dt}{a^2 t^2 + b^2} = \frac{1}{a^2}\int \frac{dt}{t^2 + (b/a)^2} = \frac{1}{a^2}\cdot\frac{a}{b}\tan^{-1}\left(\frac{a t}{b}\right) + C = \frac{1}{ab}\tan^{-1}\left(\frac{a\tan x}{b}\right) + C$$
    Comparing with $\frac{1}{12}\tan^{-1}(3\tan x) + C$: $\frac{a}{b} = 3$ and $ab = 12$. Multiplying gives $a^2 = 36 \implies a = 6$ and $b = 2$. The maximum value of $a\sin x + b\cos x$ is $\sqrt{a^2 + b^2} = \sqrt{36 + 4} = \sqrt{40}$.
14. **a:** Factor the cubic in $u = e^x$: $u^3 + 6u^2 + 11u + 6 = (u + 1)(u + 2)(u + 3)$. By the cover-up method:
    $$\frac{6}{(u + 1)(u + 2)(u + 3)} = \frac{3}{u + 1} - \frac{6}{u + 2} + \frac{3}{u + 3}$$
    Rewrite each fraction using $\frac{1}{e^x + k} = \frac{e^{-x}}{1 + k e^{-x}}$, whose integral from $0$ to $\infty$ is $\left[-\frac{1}{k}\log_e(1 + k e^{-x})\right]_0^\infty = \frac{1}{k}\log_e(1 + k)$:
    $$I = 3\left(\frac{1}{1}\log_e 2\right) - 6\left(\frac{1}{2}\log_e 3\right) + 3\left(\frac{1}{3}\log_e 4\right) = 3\log_e 2 - 3\log_e 3 + 2\log_e 2 = \log_e\left(\frac{2^5}{3^3}\right) = \log_e\left(\frac{32}{27}\right)$$
15. **b:** Put $t = \sin x + \cos x$. Then $dt = (\cos x - \sin x)\,dx$, and squaring gives $t^2 = \sin^2 x + \cos^2 x + 2\sin x\cos x = 1 + \sin 2x \implies \sin 2x = t^2 - 1$. Thus $8 - \sin 2x = 8 - (t^2 - 1) = 9 - t^2$. The integral becomes:
    $$\int \frac{dt}{\sqrt{3^2 - t^2}} = \sin^{-1}\left(\frac{t}{3}\right) + c = \sin^{-1}\left(\frac{\sin x + \cos x}{3}\right) + c$$
    Comparing with $a\sin^{-1}\left(\frac{\sin x + \cos x}{b}\right) + c$: $(a, b) = (1, 3)$.

---

## Topic 8.4: Definite Integrals, Fundamental Theorem of Calculus & Key Properties (King's Rule, Even/Odd, Periodic, Leibniz Rule Basics)

### Full Detailed Explanation

#### Everyday Intuition
Suppose you want to measure the exact distance a car travelled from $t = 2\text{ s}$ to $t = 5\text{ s}$ when its speed $v(t)$ keeps changing smoothly. If the speed were constant, distance would simply be **speed $\times$ time** (the area of a single rectangle!). When speed changes continuously, just slice the time interval $[2, 5]$ into thousands of razor-thin strips of width $\Delta x$, treat speed as almost constant inside each strip, compute each tiny rectangle's area $f(x_i)\,\Delta x$, and **add them all up**!

As the strip width shrinks toward $0$, the jagged staircase of rectangles hugs the curve perfectly — and that exact sum is the **definite integral** $\int_a^b f(x)\,dx$! Even better, the **Fundamental Theorem of Calculus** gives us a stunning shortcut: instead of adding infinitely many rectangles, just find **any** anti-derivative $F(x)$ and subtract: $F(b) - F(a)$! And notice the $+ C$ cancels completely because $(F(b) + C) - (F(a) + C) = F(b) - F(a)$!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Riemann Sum Rectangles for Signed Area and King's Rule Reflection Symmetry" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="223" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Definite Integral as Signed Area Sum &amp; King's Rule Symmetry</text>

  <!-- Left panel: Riemann Sum signed area -->
  <rect x="24" y="44" width="290" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="169" y="62" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="currentColor">Adding Thin Rectangles: Signed Area</text>

  <!-- Axes -->
  <line x1="40" y1="142" x2="298" y2="142" stroke="#64748B" stroke-width="1.2"/>
  <line x1="56" y1="74" x2="56" y2="196" stroke="#64748B" stroke-width="1.2"/>

  <!-- Positive rectangles (blue) -->
  <rect x="74" y="106" width="22" height="36" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="0.9"/>
  <rect x="96" y="88" width="22" height="54" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="0.9"/>
  <rect x="118" y="86" width="22" height="56" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="0.9"/>
  <rect x="140" y="102" width="22" height="40" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="0.9"/>
  <rect x="162" y="124" width="22" height="18" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="0.9"/>

  <!-- Negative rectangles (red) -->
  <rect x="184" y="142" width="22" height="22" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="0.9"/>
  <rect x="206" y="142" width="22" height="36" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="0.9"/>
  <rect x="228" y="142" width="22" height="30" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="0.9"/>
  <rect x="250" y="142" width="22" height="14" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="0.9"/>

  <!-- Smooth curve -->
  <path d="M 74 114 C 102 68, 148 72, 184 142 C 206 184, 240 192, 272 142" fill="none" stroke="currentColor" stroke-width="2"/>

  <text x="74" y="155" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <text x="272" y="137" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">b</text>
  <text x="129" y="114" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#2563EB">+ Area</text>
  <text x="226" y="162" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">− Area</text>
  <text x="169" y="208" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#64748B">Above x-axis adds (+); below x-axis subtracts (−)</text>

  <!-- Right panel: King's Rule reflection -->
  <rect x="330" y="44" width="286" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="473" y="62" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="currentColor">King's Rule: Flip Left ↔ Right Across Midpoint</text>

  <line x1="348" y1="158" x2="598" y2="158" stroke="#64748B" stroke-width="1.2"/>
  <!-- Midpoint mirror line -->
  <line x1="473" y1="74" x2="473" y2="170" stroke="#B8860B" stroke-dasharray="4,3" stroke-width="1.4"/>
  <text x="473" y="180" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#B8860B">(a+b)/2</text>

  <!-- Curve f(x) shaded blue -->
  <path d="M 378 158 L 378 136 Q 430 120 480 94 Q 530 72 568 106 L 568 158 Z" fill="#2563EB" fill-opacity="0.14" stroke="none"/>
  <path d="M 378 136 Q 430 120 480 94 Q 530 72 568 106" fill="none" stroke="#2563EB" stroke-width="2"/>

  <!-- Reflected curve f(a+b-x) dashed green -->
  <path d="M 378 106 Q 416 72 466 94 Q 516 120 568 136" fill="none" stroke="#0F9D58" stroke-width="2" stroke-dasharray="5,3"/>

  <text x="378" y="170" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <text x="568" y="170" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">b</text>
  <text x="530" y="79" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">f(x)</text>
  <text x="385" y="83" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">f(a+b−x)</text>

  <rect x="348" y="188" width="250" height="22" rx="5" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1"/>
  <text x="473" y="203" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Same shaded area! Add both → 2I cancels ugly terms</text>
</svg>

1. **Definite Integral as Limit of a Sum (Riemann Sum — Connects to JEE Series Limits!):**
   - Split $[a, b]$ into $n$ equal sub-intervals, each of width $h = \frac{b - a}{n}$. As $n \to \infty$ (so $h \to 0$):
   $$\int_a^b f(x)\,dx = \lim_{n \to \infty} \frac{b - a}{n} \sum_{k=1}^{n} f\left(a + \frac{k(b - a)}{n}\right)$$
   - Most JEE questions take $a = 0, b = 1$:
   $$\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} f\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx$$
   *(Memory rule: replace $\frac{k}{n} \to x$, replace $\frac{1}{n} \to dx$, and find limits as $\frac{k_{\min}}{n} \to a$ and $\frac{k_{\max}}{n} \to b$!)*

2. **Fundamental Theorem of Calculus (Both Parts!):**
   - **Evaluation Part (FTC-2):** If $f$ is continuous on $[a, b]$ and $F'(x) = f(x)$:
   $$\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$$
   - **Differentiation / Leibniz Rule Part (FTC-1):** What if the limits themselves depend on $x$?
   $$\frac{d}{dx}\left[\int_{g(x)}^{h(x)} f(t)\,dt\right] = f(h(x))\cdot h'(x) - f(g(x))\cdot g'(x)$$
   *(In words: plug the **upper limit** into $f$ and multiply by its derivative, MINUS plug the **lower limit** into $f$ and multiply by its derivative!)*
   - Special case ($g(x) = a$ constant, $h(x) = x$): $\frac{d}{dx}\int_a^x f(t)\,dt = f(x)$!

3. **Substitution in Definite Integrals (Change the Limits Immediately!):**
   - Whenever you put $t = g(x)$ in $\int_a^b f(g(x))g'(x)\,dx$, immediately compute the new limits $t_1 = g(a)$ and $t_2 = g(b)$:
   $$\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt$$
   - You **never** need to convert back to $x$!

4. **The Complete Toolkit of Definite Integral Properties:**
   - **P1 (Dummy variable):** $\int_a^b f(x)\,dx = \int_a^b f(t)\,dt$. (The letter name changes nothing!)
   - **P2 (Reversing limits flips sign):** $\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$, and $\int_a^a f(x)\,dx = 0$.
   - **P3 (Interval splitting):** $\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$ (essential for $|x - c|$, piecewise functions, and greatest integer function $[x]$!).
   - **P4 (King's Rule — the #1 JEE Main weapon!):**
   $$\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx$$
   *(Why? Put $t = a + b - x \implies dt = -dx$; limits $a \to b$ swap to $b \to a$, and the minus sign swaps them right back!)*
   - **P4b (Zero-to-$a$ form):** $\int_0^a f(x)\,dx = \int_0^a f(a - x)\,dx$.
   - **P5 (Even / Odd Symmetry on $[-a, a]$):**
     - If $f(-x) = f(x)$ (**even** function, like $x^2, \cos x, |x|$): $\int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx$.
     - If $f(-x) = -f(x)$ (**odd** function, like $x, x^3, \sin x, \tan x$): $\int_{-a}^a f(x)\,dx = 0$.
   - **P6 (Queen's Rule / Splitting $[0, 2a]$):**
   $$\int_0^{2a} f(x)\,dx = \int_0^a [f(x) + f(2a - x)]\,dx$$
     - If $f(2a - x) = f(x)$: equals **$2\int_0^a f(x)\,dx$**.
     - If $f(2a - x) = -f(x)$: equals **$0$**.
   - **P7 (Periodic functions with period $T$, i.e., $f(x + T) = f(x)$):**
     - $\int_0^{nT} f(x)\,dx = n\int_0^T f(x)\,dx$ ($n \in \mathbb{Z}$).
     - $\int_a^{a + T} f(x)\,dx = \int_0^T f(x)\,dx$ (any full period gives the exact same value!).
     - $\int_{a + nT}^{b + nT} f(x)\,dx = \int_a^b f(x)\,dx$.

5. **Handling Greatest Integer Function $[x]$ and Modulus $|x - c|$:**
   - Remember $[x]$ means the **largest integer $\le x$** (e.g., $[2.7] = 2$, $[-1.2] = -2$). It jumps at every integer! Split the integral at every integer (or every point where the expression inside $[ \cdot ]$ becomes an integer) so the integrand becomes a simple constant on each piece!
   - For $|g(x)|$, find where $g(x) = 0$, split the integral there, and drop the bars with $+$ where $g(x) \ge 0$ and $-$ where $g(x) < 0$.

#### Formulas, Symbols & Conditions
- Fundamental Theorem of Calculus (evaluation + Leibniz differentiation):
$$\int_a^b f(x)\,dx = F(b) - F(a), \qquad \frac{d}{dx}\int_{g(x)}^{h(x)} f(t)\,dt = f(h(x))h'(x) - f(g(x))g'(x)$$
- Universal King's Rule Identity (instant 10-second JEE solver!):
$$\int_a^b \frac{f(x)}{f(x) + f(a + b - x)}\,dx = \frac{b - a}{2}$$
  *(Special case: $\int_0^{\pi/2} \frac{\sin^n x}{\sin^n x + \cos^n x}\,dx = \frac{\pi}{4}$ for ALL real $n$!)*
- Classic "1 plus $e^x$" King's Rule Identity (when $g(x)$ is **even**!):
$$\int_{-a}^{a} \frac{g(x)}{1 + b^x}\,dx = \int_0^a g(x)\,dx \qquad (b > 0,\ g(-x) = g(x))$$
  *(Proof: replace $x \to -x$, add both: $2I = \int_{-a}^a g(x)\frac{1 + b^x}{1 + b^x}\,dx = \int_{-a}^a g(x)\,dx = 2\int_0^a g(x)\,dx$!)*
- Classic $\log_e(\sin x)$ benchmark integral (worth memorizing!):
$$\int_0^{\pi/2} \log_e(\sin x)\,dx = \int_0^{\pi/2} \log_e(\cos x)\,dx = -\frac{\pi}{2}\log_e 2$$
- Wallis' Formula (for non-negative integer $n \ge 2$):
$$\int_0^{\pi/2} \sin^n x\,dx = \int_0^{\pi/2} \cos^n x\,dx = \frac{(n - 1)(n - 3)\cdots}{n(n - 2)\cdots} \times K$$
  where $K = \frac{\pi}{2}$ if $n$ is **even**, and $K = 1$ if $n$ is **odd**.

#### Common Mistakes & Traps
- **Trap 1 (Forgetting to change limits on substitution):** Writing $\int_0^1 2x e^{x^2}\,dx = \int_0^1 e^t\,dt$ happens to match only because $0^2 = 0, 1^2 = 1$! For $\int_0^2 2x e^{x^2}\,dx$, the upper limit MUST change to $2^2 = 4$, giving $e^4 - 1$, NOT $e^2 - 1$!
- **Trap 2 (Blindly applying King's Rule and forgetting to divide by 2):** Adding $I + I$ gives **$2I$**, NOT $I$! Half of JEE errors on King's rule are forgetting that final $\div 2$!
- **Trap 3 (Using $\int_{-a}^a (\text{odd}) = 0$ when the interval is NOT symmetric or integrand blows up):** It only applies on $[-a, a]$ for integrable functions. Also check if $\frac{x^2}{1 + e^x}$ is odd — it is **neither** even nor odd! Use the "1 plus $e^x$" identity instead!
- **Trap 4 (Misreading $[-x]$ or $[x]$ for negative numbers):** For $x \in (-1, 0)$, $[x] = -1$ (NOT $0$!). For $x \in (-2, -1)$, $[x] = -2$.
- **Trap 5 (Forgetting the chain-rule derivative $h'(x)$ in Leibniz Rule):** $\frac{d}{dx}\int_0^{x^2} f(t)\,dt = f(x^2)\cdot 2x$, NOT $f(x^2)$!

#### JEE Main Speed Shortcuts
- **Spot $I = \int_a^b \frac{f(x)}{f(x) + f(a+b-x)}\,dx$:** Write $\frac{b - a}{2}$ instantly — verify denominator is strictly nonzero!
- **Spot $I = \int_0^\pi x \cdot g(\sin x)\,dx$:** By King's rule, $I = \frac{\pi}{2}\int_0^\pi g(\sin x)\,dx = \pi\int_0^{\pi/2} g(\sin x)\,dx$ (since $\sin(\pi - x) = \sin x$)!
- **Spot $I = \int_{-a}^a \frac{\text{even}(x)}{1 + k^x}\,dx$:** Immediately drop the denominator $1 + k^x$ and halve the interval to $\int_0^a \text{even}(x)\,dx$!
- **Spot $I = \int_{-a}^a \frac{\text{odd}(x)}{1 + k^x}\,dx$:** Be careful! This is **NOT** $0$! Replacing $x \to -x$ gives $2I = \int_{-a}^a \text{odd}(x)\,dx = 0$? WAIT — YES, $I = 0$ ONLY if $f(-x) = -f(x)$ *after* combining $1 + k^x$: check! $\frac{x}{1+e^x} + \frac{-x}{1+e^{-x}} = x\left(\frac{1}{1+e^x} - \frac{e^x}{1+e^x}\right) \neq 0$! So **DO NOT** assume $\int_{-a}^a \frac{\text{odd}(x)}{1+k^x}\,dx = 0$! (Always check explicitly by replacing $x \to -x$!)

---

### Solved Examples (Topic 8.4)

#### Example 1 (Basic Foundation)
**Question:** Evaluate $\int_0^1 \frac{x}{x^2 + 1}\,dx$.
**Solution:**
- Step 1: Substitute $t = x^2 + 1 \implies dt = 2x\,dx \implies x\,dx = \frac{dt}{2}$.
- Step 2: Update the limits! When $x = 0$, $t = 1$. When $x = 1$, $t = 2$.
- Step 3: Integrate directly in $t$:
  $$\frac{1}{2}\int_1^2 \frac{dt}{t} = \frac{1}{2}\Big[\log_e t\Big]_1^2 = \frac{1}{2}(\log_e 2 - \log_e 1) = \frac{1}{2}\log_e 2$$

#### Example 2 (Basic Foundation)
**Question:** Evaluate $\int_{-2}^{3} |x - 1|\,dx$.
**Solution:**
- Step 1: Find where $x - 1 = 0 \implies x = 1$. For $x < 1$, $|x - 1| = 1 - x$; for $x \ge 1$, $|x - 1| = x - 1$.
- Step 2: Split the integral at $x = 1$:
  $$\int_{-2}^1 (1 - x)\,dx + \int_1^3 (x - 1)\,dx$$
- Step 3: Evaluate both pieces:
  - First: $\left[x - \frac{x^2}{2}\right]_{-2}^1 = \left(1 - \frac{1}{2}\right) - (-2 - 2) = \frac{1}{2} + 4 = \frac{9}{2}$.
  - Second: $\left[\frac{x^2}{2} - x\right]_1^3 = \left(\frac{9}{2} - 3\right) - \left(\frac{1}{2} - 1\right) = \frac{3}{2} + \frac{1}{2} = 2$.
- Step 4: Add: $\frac{9}{2} + 2 = \frac{13}{2}$. *(Geometry check: two right triangles of bases $3$ and $2$ and heights $3$ and $2$: $\frac{9}{2} + \frac{4}{2} = \frac{13}{2}$!)*

#### Example 3 (Application)
**Question:** Evaluate $I = \int_0^{\pi/2} \frac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx$.
**Solution:**
- Step 1: Apply King's Rule: replace $x$ by $\frac{\pi}{2} - x$. Then $\sin(\frac{\pi}{2} - x) = \cos x$ and $\cos(\frac{\pi}{2} - x) = \sin x$.
  $$I = \int_0^{\pi/2} \frac{\sqrt{\cos x}}{\sqrt{\cos x} + \sqrt{\sin x}}\,dx$$
- Step 2: Add the original integral and the reflected integral:
  $$2I = \int_0^{\pi/2} \frac{\sqrt{\sin x} + \sqrt{\cos x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx = \int_0^{\pi/2} 1\,dx = \frac{\pi}{2}$$
- Step 3: Divide by $2$: $I = \frac{\pi}{4}$.

#### Example 4 (Application)
**Question:** Evaluate $\int_0^{3} [x^2]\,dx$, where $[ \cdot ]$ denotes the greatest integer function.
**Solution:**
- Step 1: For $x \in [0, 3]$, $x^2$ climbs from $0$ to $9$, passing through integers $1, 2, 3, 4, 5, 6, 7, 8, 9$ at $x = 1, \sqrt{2}, \sqrt{3}, 2, \sqrt{5}, \sqrt{6}, \sqrt{7}, \sqrt{8}, 3$.
- Step 2: On each sub-interval $[\sqrt{k}, \sqrt{k+1})$, $[x^2] = k$ is constant! Multiply value by interval width:
  $$0(1 - 0) + 1(\sqrt{2} - 1) + 2(\sqrt{3} - \sqrt{2}) + 3(2 - \sqrt{3}) + 4(\sqrt{5} - 2) + 5(\sqrt{6} - \sqrt{5}) + 6(\sqrt{7} - \sqrt{6}) + 7(\sqrt{8} - \sqrt{7}) + 8(3 - \sqrt{8})$$
- Step 3: Telescope! Each $\sqrt{k}$ ($k = 1, \dots, 8$) has coefficient $(k - 1) - k = -1$, and the last term gives $+8(3) = 24$:
  $$24 - 1 - \sqrt{2} - \sqrt{3} - 2 - \sqrt{5} - \sqrt{6} - \sqrt{7} - 2\sqrt{2} = 21 - 3\sqrt{2} - \sqrt{3} - \sqrt{5} - \sqrt{6} - \sqrt{7}$$

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $g(x) = \int_{x}^{x^2} \frac{t^2 - 1}{t^4 + 1}\,dt$ for $x > 0$. Find $g'(2)$.
**Solution:**
- Step 1: Apply Leibniz Rule with upper limit $h(x) = x^2$ ($h'(x) = 2x$) and lower limit $g_1(x) = x$ ($g_1'(x) = 1$):
  $$g'(x) = \frac{(x^2)^2 - 1}{(x^2)^4 + 1}\cdot (2x) - \frac{x^2 - 1}{x^4 + 1}\cdot (1) = \frac{2x(x^4 - 1)}{x^8 + 1} - \frac{x^2 - 1}{x^4 + 1}$$
- Step 2: Plug in $x = 2$:
  $$g'(2) = \frac{4(16 - 1)}{256 + 1} - \frac{4 - 1}{16 + 1} = \frac{60}{257} - \frac{3}{17} = \frac{1020 - 771}{4369} = \frac{249}{4369}$$

---

### Try These (Topic 8.4)

1. **[Conceptual]** The value of $\int_1^4 \frac{dx}{\sqrt{x}}$ is:
a) $1$
b) $2$
c) $3$
d) $4$

2. **[Conceptual]** The value of $\int_{-\pi/2}^{\pi/2} \sin^5 x \cos^4 x\,dx$ is:
a) $\frac{\pi}{8}$
b) $\frac{2}{15}$
c) $0$
d) $1$

3. **[Conceptual]** The value of $\int_0^{\pi/2} \frac{\cos^{100} x}{\sin^{100} x + \cos^{100} x}\,dx$ is:
a) $\frac{\pi}{2}$
b) $\frac{\pi}{4}$
c) $\frac{\pi}{8}$
d) $\pi$

4. **[Conceptual]** The value of $\int_0^{4} |x - 2|\,dx$ is:
a) $0$
b) $2$
c) $4$
d) $8$

5. **[Conceptual]** The value of $\int_0^{3} [x]\,dx$ (where $[ \cdot ]$ is the greatest integer function) is:
a) $3$
b) $4.5$
c) $6$
d) $2$

6. **[Conceptual]** The value of $\int_0^{\pi} x \sin x\,dx$ is:
a) $0$
b) $\frac{\pi}{2}$
c) $\pi$
d) $2\pi$

7. **[Conceptual]** If $F(x) = \int_1^{x^3} \sqrt{t^2 + 7}\,dt$, then $F'(1)$ equals:
a) $\sqrt{8}$
b) $3\sqrt{2}$
c) $6\sqrt{2}$
d) $9\sqrt{2}$

8. **[Conceptual]** The value of $\int_{-1}^{1} \frac{x^2}{1 + 5^x}\,dx$ is:
a) $\frac{1}{3}$
b) $\frac{2}{3}$
c) $0$
d) $\frac{1}{6}$

9. **[Conceptual]** The value of $\int_0^{10\pi} |\sin x|\,dx$ is:
a) $10$
b) $20$
c) $5\pi$
d) $0$

10. **[Conceptual]** The value of $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{n} \frac{1}{1 + \left(\frac{k}{n}\right)^2}$ is:
a) $\frac{\pi}{2}$
b) $\frac{\pi}{4}$
c) $\log_e 2$
d) $1$

11. **[JEE Main 2026 Jan — 21 Jan Shift 1]** The value of $\int_{-\pi/6}^{\pi/6} \frac{\pi + 4x^{11}}{1 - \sin\left(|x| + \frac{\pi}{6}\right)}\,dx$ is equal to:
a) $8\pi$
b) $6\pi$
c) $2\pi$
d) $4\pi$

12. **[JEE Main 2025 Apr]** The integral $\int_0^{\pi} \frac{8x\,dx}{4\cos^2 x + \sin^2 x}$ is equal to:
a) $2\pi^2$
b) $4\pi^2$
c) $\pi^2$
d) $\frac{3\pi^2}{2}$

13. **[JEE Main 2025 Apr]** The integral $\int_0^{\pi} \frac{(x + 3)\sin x}{1 + 3\cos^2 x}\,dx$ is equal to:
a) $\frac{\pi}{\sqrt{3}}(\pi + 1)$
b) $\frac{\pi}{\sqrt{3}}(\pi + 2)$
c) $\frac{\pi}{3\sqrt{3}}(\pi + 6)$
d) $\frac{\pi}{2\sqrt{3}}(\pi + 4)$

14. **[JEE Main 2024 Apr — 05 Apr Shift 1]** The value of $\int_{-\pi}^{\pi} \frac{2y(1 + \sin y)}{1 + \cos^2 y}\,dy$ is:
a) $2\pi^2$
b) $\frac{\pi^2}{2}$
c) $\pi$
d) $\pi^2$

15. **[JEE Main 2025 Jan]** Let for some positive differentiable function $y = f(x)$, $\int_0^x t f(t)\,dt = x^2 f(x)$ for $x > 0$ and $f(2) = 3$. Then $f(6)$ is equal to:
a) $1$
b) $3$
c) $6$
d) $2$

### Answer Key (Topic 8.4)

1. b
2. c
3. b
4. c
5. a
6. c
7. c
8. a
9. b
10. b
11. d
12. a
13. c
14. d
15. a

### Step-by-Step Solutions (Topic 8.4)

1. **b:** $\int_1^4 x^{-1/2}\,dx = \left[2\sqrt{x}\right]_1^4 = 2(2) - 2(1) = 4 - 2 = 2$.
2. **c:** Let $f(x) = \sin^5 x \cos^4 x$. Then $f(-x) = (-\sin x)^5(\cos x)^4 = -f(x)$ (odd!). Over symmetric interval $[-\frac{\pi}{2}, \frac{\pi}{2}]$, the integral is $0$.
3. **b:** Apply King's Rule $x \to \frac{\pi}{2} - x$ and add: $2I = \int_0^{\pi/2} 1\,dx = \frac{\pi}{2} \implies I = \frac{\pi}{4}$.
4. **c:** Split at $x = 2$: $\int_0^2 (2 - x)\,dx + \int_2^4 (x - 2)\,dx = \frac{1}{2}(2)(2) + \frac{1}{2}(2)(2) = 2 + 2 = 4$.
5. **a:** Split at integers: $\int_0^1 0\,dx + \int_1^2 1\,dx + \int_2^3 2\,dx = 0 + 1 + 2 = 3$.
6. **c:** King's Rule $x \to \pi - x$: $I = \int_0^\pi (\pi - x)\sin x\,dx$. Add: $2I = \pi\int_0^\pi \sin x\,dx = \pi[-\cos x]_0^\pi = \pi(1 - (-1)) = 2\pi \implies I = \pi$.
7. **c:** By Leibniz Rule: $F'(x) = \sqrt{(x^3)^2 + 7}\cdot 3x^2 = 3x^2\sqrt{x^6 + 7}$. At $x = 1$: $F'(1) = 3\sqrt{8} = 3(2\sqrt{2}) = 6\sqrt{2}$.
8. **a:** Apply the "1 plus $b^x$" identity since $x^2$ is even: $I = \int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1}{3}$.
9. **b:** $|\sin x|$ is periodic with period $T = \pi$. Thus $\int_0^{10\pi} |\sin x|\,dx = 10\int_0^\pi \sin x\,dx = 10 \times 2 = 20$.
10. **b:** Replace $\frac{k}{n} \to x$ and $\frac{1}{n} \to dx$ from $0$ to $1$: $\int_0^1 \frac{dx}{1 + x^2} = [\tan^{-1} x]_0^1 = \frac{\pi}{4} - 0 = \frac{\pi}{4}$.
11. **d:** Split the numerator: $\int_{-\pi/6}^{\pi/6} \frac{\pi}{1 - \sin(|x| + \pi/6)}\,dx + \int_{-\pi/6}^{\pi/6} \frac{4x^{11}}{1 - \sin(|x| + \pi/6)}\,dx$. Because the denominator is strictly positive and **even**, the second term is an **odd** integrand on a symmetric interval, so it equals $0$! The first term is even, so:
    $$I = 2\pi \int_0^{\pi/6} \frac{dx}{1 - \sin\left(x + \frac{\pi}{6}\right)}$$
    Put $u = x + \frac{\pi}{6}$ ($u$ goes from $\frac{\pi}{6}$ to $\frac{\pi}{3}$):
    $$I = 2\pi \int_{\pi/6}^{\pi/3} (\sec^2 u + \sec u\tan u)\,du = 2\pi\Big[\tan u + \sec u\Big]_{\pi/6}^{\pi/3}$$
    $$= 2\pi\left[(\sqrt{3} + 2) - \left(\frac{1}{\sqrt{3}} + \frac{2}{\sqrt{3}}\right)\right] = 2\pi\left[(\sqrt{3} + 2) - \sqrt{3}\right] = 4\pi$$
12. **a:** Apply King's Rule $x \to \pi - x$ (note $\cos^2(\pi - x) = \cos^2 x$ and $\sin^2(\pi - x) = \sin^2 x$):
    $$2I = 8\pi \int_0^{\pi} \frac{dx}{4\cos^2 x + \sin^2 x}$$
    By symmetry around $\frac{\pi}{2}$, $\int_0^\pi = 2\int_0^{\pi/2}$, so $I = 8\pi \int_0^{\pi/2} \frac{dx}{4\cos^2 x + \sin^2 x}$. Divide top and bottom by $\cos^2 x$ and substitute $t = \tan x$ ($t: 0 \to \infty$):
    $$I = 8\pi \int_0^\infty \frac{dt}{4 + t^2} = 8\pi\left[\frac{1}{2}\tan^{-1}\left(\frac{t}{2}\right)\right]_0^\infty = 4\pi\cdot\frac{\pi}{2} = 2\pi^2$$
13. **c:** Apply King's Rule $x \to \pi - x$: $I = \int_0^\pi \frac{(\pi - x + 3)\sin x}{1 + 3\cos^2 x}\,dx$. Add both:
    $$2I = (\pi + 6)\int_0^\pi \frac{\sin x}{1 + 3\cos^2 x}\,dx = 2(\pi + 6)\int_0^{\pi/2} \frac{\sin x}{1 + 3\cos^2 x}\,dx$$
    So $I = (\pi + 6)\int_0^{\pi/2} \frac{\sin x}{1 + 3\cos^2 x}\,dx$. Put $u = \cos x \implies du = -\sin x\,dx$ ($u: 1 \to 0$):
    $$I = (\pi + 6)\int_0^1 \frac{du}{1 + (\sqrt{3}u)^2} = \frac{\pi + 6}{\sqrt{3}}\Big[\tan^{-1}(\sqrt{3}u)\Big]_0^1 = \frac{\pi + 6}{\sqrt{3}}\cdot\frac{\pi}{3} = \frac{\pi}{3\sqrt{3}}(\pi + 6)$$
14. **d:** Split into two integrals: $\int_{-\pi}^\pi \frac{2y}{1 + \cos^2 y}\,dy + \int_{-\pi}^\pi \frac{2y\sin y}{1 + \cos^2 y}\,dy$. The first integrand is **odd** $\implies 0$. The second is **even** $\implies I = 4\int_0^\pi \frac{y\sin y}{1 + \cos^2 y}\,dy$. Apply King's Rule $y \to \pi - y$: $2I = 4\pi\int_0^\pi \frac{\sin y}{1 + \cos^2 y}\,dy \implies I = 2\pi\int_0^\pi \frac{\sin y}{1 + \cos^2 y}\,dy$. Put $u = \cos y$ ($u: 1 \to -1$, $-\sin y\,dy = du$):
    $$I = 2\pi\int_{-1}^1 \frac{du}{1 + u^2} = 2\pi\Big[\tan^{-1} u\Big]_{-1}^1 = 2\pi\left(\frac{\pi}{4} - \left(-\frac{\pi}{4}\right)\right) = \pi^2$$
15. **a:** Differentiate both sides of $\int_0^x t f(t)\,dt = x^2 f(x)$ using Leibniz Rule on the left and product rule on the right:
    $$x f(x) = 2x f(x) + x^2 f'(x) \implies x^2 f'(x) = -x f(x)$$
    Since $x > 0$ and $f(x) > 0$, divide by $x^2 f(x)$: $\frac{f'(x)}{f(x)} = -\frac{1}{x}$. Integrate: $\log_e f(x) = -\log_e x + C \implies x f(x) = K$. Using $f(2) = 3$: $K = 2 \times 3 = 6$, so $f(x) = \frac{6}{x}$. Therefore $f(6) = \frac{6}{6} = 1$.

---

## Topic 8.5: Area of Regions Bounded by Simple Curves in Standard Forms (Lines, Parabolas, Circles, Ellipses, Modulus & Trig Curves)

### Full Detailed Explanation

#### Everyday Intuition
Imagine you want to paint an unusually shaped wall between two wavy wooden borders. Instead of guessing the area, draw hundreds of thin **vertical stripes** of width $dx$. Each stripe is basically a tall, skinny rectangle whose height is simply **(Top border $-$ Bottom border)** $= y_{\text{top}} - y_{\text{bottom}}$! Add all stripes from left ($x = a$) to right ($x = b$):
$$\text{Area} = \int_a^b (y_{\text{top}} - y_{\text{bottom}})\,dx$$
And what if the left and right borders are simpler curves in terms of $y$ (like a sideways parabola $y^2 = 4x$ and a slanted line $y = 2x - 8$)? Just turn your head sideways and slice **horizontal stripes** of thickness $dy$! Each horizontal stripe has length **(Right border $-$ Left border)** $= x_{\text{right}} - x_{\text{left}}$! Adding from bottom ($y = c$) to top ($y = d$) solves in one clean integral what vertical slicing would split into two messy pieces!

Remember the #1 golden rule of Area Under Curves: **geometric area is ALWAYS positive ($\ge 0$)** — never negative!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Vertical dx Strip vs Horizontal dy Strip for Area Between Two Curves" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Two Ways to Slice Any Bounded Region: Vertical (dx) vs Horizontal (dy)</text>

  <!-- Left panel: Vertical strip dx -->
  <rect x="24" y="44" width="290" height="178" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="169" y="62" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="#2563EB">Vertical Strip: ∫ₐᵇ (y_top − y_bottom) dx</text>

  <line x1="42" y1="184" x2="298" y2="184" stroke="#64748B" stroke-width="1.1"/>
  <line x1="56" y1="74" x2="56" y2="196" stroke="#64748B" stroke-width="1.1"/>

  <!-- Shaded region between upper parabola & lower line -->
  <path d="M 88 156 Q 172 68 258 118 L 258 118 L 88 156 Z" fill="#2563EB" fill-opacity="0.14" stroke="none"/>
  <!-- Upper curve -->
  <path d="M 74 168 Q 172 66 274 126" fill="none" stroke="#2563EB" stroke-width="2"/>
  <!-- Lower line -->
  <line x1="72" y1="160" x2="274" y2="114" stroke="#0F9D58" stroke-width="2"/>

  <!-- Vertical strip -->
  <rect x="160" y="96" width="16" height="43" fill="#B8860B" fill-opacity="0.35" stroke="#B8860B" stroke-width="1.3"/>
  <text x="168" y="196" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#B8860B">dx</text>
  <line x1="88" y1="156" x2="88" y2="184" stroke="#64748B" stroke-dasharray="3,2" stroke-width="1"/>
  <line x1="258" y1="118" x2="258" y2="184" stroke="#64748B" stroke-dasharray="3,2" stroke-width="1"/>
  <text x="88" y="196" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <text x="258" y="196" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">b</text>
  <text x="200" y="87" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">y_top = f(x)</text>
  <text x="198" y="150" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">y_bottom = g(x)</text>
  <text x="169" y="213" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Best for y = f(x), parabolas x² = 4ay, trig curves</text>

  <!-- Right panel: Horizontal strip dy -->
  <rect x="330" y="44" width="286" height="178" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="473" y="62" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="#0F9D58">Horizontal Strip: ∫_c^d (x_right − x_left) dy</text>

  <line x1="350" y1="184" x2="598" y2="184" stroke="#64748B" stroke-width="1.1"/>
  <line x1="378" y1="74" x2="378" y2="196" stroke="#64748B" stroke-width="1.1"/>

  <!-- Shaded region between sideways parabola x = y^2/4 and line x = y + 3 -->
  <path d="M 412 168 Q 372 132 486 84 L 412 168 Z" fill="#0F9D58" fill-opacity="0.14" stroke="none"/>
  <!-- Sideways parabola -->
  <path d="M 434 180 Q 350 132 504 78" fill="none" stroke="#2563EB" stroke-width="2"/>
  <!-- Line -->
  <line x1="398" y1="184" x2="500" y2="68" stroke="#0F9D58" stroke-width="2"/>

  <!-- Horizontal strip -->
  <rect x="392" y="118" width="58" height="13" fill="#B8860B" fill-opacity="0.35" stroke="#B8860B" stroke-width="1.3"/>
  <text x="364" y="128" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#B8860B">dy</text>
  <line x1="378" y1="84" x2="486" y2="84" stroke="#64748B" stroke-dasharray="3,2" stroke-width="1"/>
  <line x1="378" y1="168" x2="412" y2="168" stroke="#64748B" stroke-dasharray="3,2" stroke-width="1"/>
  <text x="368" y="88" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="end" fill="currentColor">d</text>
  <text x="368" y="171" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="end" fill="currentColor">c</text>
  <text x="492" y="130" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" fill="#0F9D58">x_right</text>
  <text x="394" y="109" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" fill="#2563EB">x_left</text>
  <text x="473" y="213" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Best for sideways parabolas y² = 4ax + line</text>
</svg>

1. **The 4-Step Foolproof Procedure for Every Area Problem:**
   - **Step 1 (Rough Sketch):** Plot every curve accurately using intercepts, vertices, centers, radii, and symmetry! Never integrate blind.
   - **Step 2 (Find Intersections):** Solve curve equations pairwise to find exact corner points $(x, y)$.
   - **Step 3 (Shade & Spot Symmetry):** Shade the exact bounded region matching every inequality ($\le, \ge$). Use $x$-axis / $y$-axis / origin symmetry to compute one clean quadrant and multiply by $2$ or $4$!
   - **Step 4 (Slice & Integrate):** Pick vertical strips ($dx$) if top/bottom stay single formulas, or horizontal strips ($dy$) if left/right stay single formulas. If the top or bottom curve switches at $x = c$, split the integral into two parts at $x = c$!

2. **Quick Sketching Cheat-Guide for All Standard JEE Main Curves:**
   - **Straight Line:** $ax + by = c$. Just plot $x$-intercept $\left(\frac{c}{a}, 0\right)$ and $y$-intercept $\left(0, \frac{c}{b}\right)$ and join!
   - **Standard Parabolas:**
     - $y^2 = 4ax$ ($a > 0$): opens **right**, vertex $(0, 0)$, symmetric about $x$-axis.
     - $x^2 = 4ay$ ($a > 0$): opens **up**, vertex $(0, 0)$, symmetric about $y$-axis.
     - Shifted: $(y - k)^2 = 4a(x - h)$ has vertex $(h, k)$!
   - **Circle:** $(x - h)^2 + (y - k)^2 = r^2$, center $(h, k)$, radius $r$. Full area $= \pi r^2$. (Use $\int_0^r \sqrt{r^2 - x^2}\,dx = \frac{\pi r^2}{4}$ for a quarter circle!)
   - **Ellipse:** $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, intercepts $(\pm a, 0)$ and $(0, \pm b)$. Full area $= 4\int_0^a \frac{b}{a}\sqrt{a^2 - x^2}\,dx = 4\cdot\frac{b}{a}\cdot\frac{\pi a^2}{4} = \pi ab$.
   - **Modulus Curves:** $y = |x - h| + k$ is a sharp **V-shape** with corner $(h, k)$ and slopes $\pm 1$. And $\frac{|x|}{a} + \frac{|y|}{b} = 1$ (including $y = |x| - b$ and $y = b - |x|$) is a **rhombus** with vertices $(\pm a, 0), (0, \pm b)$ and area $\frac{1}{2}(2a)(2b) = 2ab$!
   - **Trig Curves:** $y = \sin x$ rises from $0$ to $1$ to $0$ on $[0, \pi]$ (area of one arch $= \int_0^\pi \sin x\,dx = 2$), and drops below $0$ on $[\pi, 2\pi]$ (area still $+2$, NOT $-2$!). Also $\sin x = \cos x$ crosses at $x = \frac{\pi}{4} + n\pi$.

3. **Subtracting Familiar Shapes (Saves Huge Time in JEE!):**
   - If a circle or ellipse contains a simple triangle, rectangle, trapezium, or rhombus inside it, **do NOT integrate the straight edges!** Compute Area $= (\text{Area of circle/ellipse}) - \frac{1}{2}\times\text{base}\times\text{height}$ (or $\frac{1}{2} d_1 d_2$ for a rhombus)!
   - For a **circular segment** (circle of radius $r$ cut by a chord subtending central angle $\theta$ in radians):
     $$\text{Segment Area} = \text{Sector} - \text{Triangle} = \frac{1}{2}r^2\theta - \frac{1}{2}r^2\sin\theta = \frac{r^2}{2}(\theta - \sin\theta)$$

4. **How to Handle $\max\{f(x), g(x)\}$ and $\min\{f(x), g(x)\}$:**
   - First find where $f(x) = g(x)$. Between intersections, whichever curve lies **higher** is $\max\{f, g\}$ and whichever lies **lower** is $\min\{f, g\}$. Test one midpoint on each interval!

#### Formulas, Symbols & Conditions
- Between curve $y = f(x)$ and $x$-axis on $[a, b]$:
$$\text{Area} = \int_a^b |f(x)|\,dx$$
- Between two curves $y = f(x)$ (top) and $y = g(x)$ (bottom) on $[a, b]$:
$$\text{Area} = \int_a^b [f(x) - g(x)]\,dx \quad (f(x) \ge g(x))$$
- Between two curves $x = f(y)$ (right) and $x = g(y)$ (left) on $[c, d]$:
$$\text{Area} = \int_c^d [f(y) - g(y)]\,dy \quad (f(y) \ge g(y))$$
- Standard conic areas:
$$\text{Circle } (r): \;\; \pi r^2, \qquad \text{Ellipse } \left(\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1\right): \;\; \pi ab$$
- **JEE Main Gold-Standard Parabola Shortcuts (memorize & double-check!):**
  - Between parabola $y^2 = 4ax$ and its latus rectum ($x = a$): **$\frac{8}{3}a^2$**
  - Between parabola $y^2 = 4ax$ and line $y = mx$ ($m > 0$): **$\frac{8a^2}{3m^3}$**
  - Between two perpendicular parabolas $y^2 = 4ax$ and $x^2 = 4by$ ($a, b > 0$): **$\frac{16ab}{3}$**
  - Between ANY two vertical parabolas $y = ax^2 + bx + c$ and $y = px^2 + qx + r$ (or parabola & line with $p = 0$!) intersecting at $x = \alpha, \beta$:
    $$\text{Area} = \frac{|a - p|}{6}\,|\beta - \alpha|^3$$
  *(Check: between $y = x^2$ and $y = 4$: $a=1, p=0, \alpha=-2, \beta=2 \implies \frac{1}{6}(4)^3 = \frac{64}{6} = \frac{32}{3}$! Check by integral: $2\int_0^2(4-x^2)\,dx = 2(8-\frac{8}{3}) = \frac{32}{3}$!)*
- One arch of $y = \sin x$ (or $y = \cos x$) with $x$-axis: **$2$ sq. units**.
- Rhombus $\frac{|x|}{a} + \frac{|y|}{b} \le 1$ ($a, b > 0$): **$2ab$ sq. units**.

#### Common Mistakes & Traps
- **Trap 1 (Computing $\int_0^{2\pi} \sin x\,dx = 0$ as area!):** Definite integral gives signed area ($+2 - 2 = 0$); true **area** is $\int_0^{2\pi} |\sin x|\,dx = 2 + 2 = 4$!
- **Trap 2 (Forgetting to multiply by 2 or 4 for symmetry):** For the ellipse or circle area, computing $\int_0^a \sqrt{a^2 - x^2}\,dx$ gives only the **first-quadrant** quarter! Always verify if the question says "in the first quadrant" or "whole region".
- **Trap 3 (Subtracting in the wrong order):** Always put **(Top $-$ Bottom)** or **(Right $-$ Left)**; if you accidentally get a negative number, stop and re-check which curve is actually higher on your sketch!
- **Trap 4 (Not reading strict inequality regions carefully):** In $\{(x, y) : x^2 + y^2 \le 8,\ y^2 \le 2x\}$, test a sample point like $(1, 0)$ to be 100% sure which side of each boundary is inside!
- **Trap 5 (Forgetting to divide by $\frac{3}{2}$ when integrating $x^{1/2}$):** $\int x^{1/2}\,dx = \frac{2}{3}x^{3/2}$, NOT $\frac{3}{2}x^{3/2}$!

#### JEE Main Speed Shortcuts
- **Archimedes' $\frac{2}{3}$ Rule for any parabolic arch:** The area bounded by a parabola and a chord perpendicular to its axis is **$\frac{2}{3} \times (\text{base}) \times (\text{height})$**!
- **Shortcut $\frac{|a - p|}{6}|\beta - \alpha|^3$:** Works for **two parabolas** AND **a parabola + a straight line** (just set $p = 0$!). Saves 2 full minutes on at least 1 question per shift!
- **For sideways parabola $x = ay^2 + by + c$ and line $x = py^2 + qy + r$ meeting at $y = \gamma, \delta$:** Exact same formula works in $y$: **$\frac{|a - p|}{6}|\delta - \gamma|^3$**!
- **Use sector minus triangle** whenever two equal circles overlap or a straight line cuts a circle — far faster than evaluating $\sin^{-1}$ antiderivatives!

---

### Solved Examples (Topic 8.5)

#### Example 1 (Basic Foundation)
**Question:** Find the area bounded by the curve $y = \sin x$, the $x$-axis, and the lines $x = 0$ and $x = 2\pi$.
**Solution:**
- Step 1: On $[0, \pi]$, $\sin x \ge 0$. On $[\pi, 2\pi]$, $\sin x \le 0$.
- Step 2: Take absolute value and split at $x = \pi$:
  $$\text{Area} = \int_0^\pi \sin x\,dx + \int_\pi^{2\pi} (-\sin x)\,dx$$
- Step 3: Evaluate:
  $$[-\cos x]_0^\pi + [\cos x]_\pi^{2\pi} = [(-(-1)) - (-1)] + [1 - (-1)] = 2 + 2 = 4\text{ sq. units}$$

#### Example 2 (Basic Foundation)
**Question:** Find the area of the region bounded by the parabola $y^2 = 4x$ and the line $x = 4$.
**Solution:**
- Step 1: The parabola opens right from vertex $(0, 0)$ and is symmetric about the $x$-axis. At $x = 4$, $y = \pm 4$.
- Step 2: Compute the upper half ($0 \le x \le 4$, $y = 2\sqrt{x}$) and multiply by $2$:
  $$\text{Area} = 2\int_0^4 2\sqrt{x}\,dx = 4\left[\frac{x^{3/2}}{3/2}\right]_0^4 = \frac{8}{3}\left(4^{3/2} - 0\right) = \frac{8}{3}(8) = \frac{64}{3}\text{ sq. units}$$
- *(Archimedes check: bounding rectangle is width $4$, height $8 \implies \frac{2}{3} \times 4 \times 8 = \frac{64}{3}$!)*

#### Example 3 (Application)
**Question:** Find the area enclosed between the parabolas $y^2 = 4x$ and $x^2 = 4y$.
**Solution:**
- Step 1: Find intersections: $y = \frac{x^2}{4} \implies \left(\frac{x^2}{4}\right)^2 = 4x \implies x^4 = 64x \implies x(x^3 - 64) = 0 \implies x = 0, 4$. Corners are $(0, 0)$ and $(4, 4)$.
- Step 2: Between $x = 0$ and $x = 4$, upper curve is $y = 2\sqrt{x}$ and lower curve is $y = \frac{x^2}{4}$ (test $x = 1$: $2 > \frac{1}{4}$!).
- Step 3: Integrate vertically:
  $$\text{Area} = \int_0^4 \left(2\sqrt{x} - \frac{x^2}{4}\right)dx = \left[\frac{4}{3}x^{3/2} - \frac{x^3}{12}\right]_0^4 = \frac{4}{3}(8) - \frac{64}{12} = \frac{32}{3} - \frac{16}{3} = \frac{16}{3}\text{ sq. units}$$
- *(Shortcut check: $\frac{16ab}{3}$ with $a = 1, b = 1$ gives $\frac{16}{3}$!)*

#### Example 4 (Application)
**Question:** Find the area bounded by the circle $x^2 + y^2 = 16$ and the line $x = 2$ (smaller segment).
**Solution:**
- Step 1: Circle has center $(0, 0)$, radius $r = 4$. The vertical line $x = 2$ cuts the circle at $(2, \pm 2\sqrt{3})$.
- Step 2: By $x$-axis symmetry, smaller area $= 2\int_2^4 \sqrt{16 - x^2}\,dx$:
  $$= 2\left[\frac{x}{2}\sqrt{16 - x^2} + 8\sin^{-1}\left(\frac{x}{4}\right)\right]_2^4$$
  $$= 2\left[\left(0 + 8\cdot\frac{\pi}{2}\right) - \left(1\cdot 2\sqrt{3} + 8\cdot\frac{\pi}{6}\right)\right] = 2\left(\frac{8\pi}{3} - 2\sqrt{3}\right) = \frac{16\pi}{3} - 4\sqrt{3}\text{ sq. units}$$
- *(Sector-minus-triangle check: half-angle $\cos\frac{\theta}{2} = \frac{2}{4} = \frac{1}{2} \implies \theta = \frac{2\pi}{3}$; $\frac{16}{2}\left(\frac{2\pi}{3} - \frac{\sqrt{3}}{2}\right) = \frac{16\pi}{3} - 4\sqrt{3}$!)*

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the area of the region $\{(x, y) : x^2 \le y \le |x|\}$.
**Solution:**
- Step 1: Both $y = x^2$ and $y = |x|$ are **even** functions (symmetric about the $y$-axis!), so find the first-quadrant area ($x \ge 0$) and double it!
- Step 2: In the first quadrant ($x \ge 0$), $|x| = x$. Solve $x^2 = x \implies x = 0, 1$. On $(0, 1)$, $x > x^2$ (test $x = 0.5$: $0.5 > 0.25$).
- Step 3: Integrate and double:
  $$\text{Area} = 2\int_0^1 (x - x^2)\,dx = 2\left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = 2\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{1}{3}\text{ sq. unit}$$

---

### Try These (Topic 8.5)

1. **[Conceptual]** The area bounded by $y = x^2$, the $x$-axis, and the lines $x = 1$ and $x = 3$ is:
a) $\frac{26}{3}$
b) $\frac{27}{3}$
c) $\frac{28}{3}$
d) $8$

2. **[Conceptual]** The area of the region enclosed by the ellipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$ is:
a) $36\pi$
b) $12\pi$
c) $6\pi$
d) $3\pi$

3. **[Conceptual]** The area of the region bounded by the line $y = 2x + 1$, the $x$-axis, and the lines $x = 0$ and $x = 2$ is:
a) $4$
b) $5$
c) $6$
d) $8$

4. **[Conceptual]** The area enclosed between the parabola $y = x^2$ and the line $y = 4$ is:
a) $\frac{16}{3}$
b) $\frac{32}{3}$
c) $\frac{8}{3}$
d) $16$

5. **[Conceptual]** The area bounded by $y = |x|$, the $x$-axis, and the lines $x = -2$ and $x = 3$ is:
a) $2.5$
b) $5$
c) $6.5$
d) $13$

6. **[Conceptual]** The area enclosed between the two parabolas $y = x^2$ and $y = 2x - x^2$ is:
a) $\frac{1}{3}$
b) $\frac{2}{3}$
c) $1$
d) $\frac{4}{3}$

7. **[Conceptual]** The area of the region $\{(x, y) : |x| + |y| \le 3\}$ is:
a) $9$
b) $12$
c) $18$
d) $36$

8. **[Conceptual]** The area of the region bounded by $y = \cos x$ and the $x$-axis between $x = 0$ and $x = \pi$ is:
a) $0$
b) $1$
c) $2$
d) $\pi$

9. **[Conceptual]** The area in the first quadrant bounded by the circle $x^2 + y^2 = 4$, the line $y = x$, and the $x$-axis is:
a) $\pi$
b) $\frac{\pi}{2}$
c) $\frac{\pi}{4}$
d) $2\pi$

10. **[Conceptual]** The area bounded by the parabola $y^2 = 8x$ and its latus rectum ($x = 2$) is:
a) $\frac{16}{3}$
b) $\frac{32}{3}$
c) $\frac{64}{3}$
d) $8$

11. **[JEE Main 2026 Jan — 21 Jan Shift 1]** The area of the region, inside the ellipse $x^2 + 4y^2 = 4$ and outside the region bounded by the curves $y = |x| - 1$ and $y = 1 - |x|$, is:
a) $2\pi - 1$
b) $3(\pi - 1)$
c) $2\pi + 1$
d) $2(\pi - 1)$

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** The area of the region enclosed between the circles $x^2 + y^2 = 4$ and $x^2 + (y - 2)^2 = 4$ is:
a) $\frac{4}{3}(2\pi - 3\sqrt{3})$
b) $\frac{2}{3}(2\pi - 3\sqrt{3})$
c) $\frac{2}{3}(4\pi - 3\sqrt{3})$
d) $\frac{4}{3}(2\pi - \sqrt{3})$

13. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Let $P_1 : y = 4x^2$ and $P_2 : y = x^2 + 27$ be two parabolas. If the area of the bounded region enclosed between $P_1$ and $P_2$ is six times the area of the bounded region enclosed between the line $y = \alpha x$ ($\alpha > 0$) and $P_1$, then $\alpha$ is equal to:
a) $12$
b) $6$
c) $15$
d) $8$

14. **[JEE Main 2024 Jan — 30 Jan Shift 1]** The area (in square units) of the region bounded by the parabola $y^2 = 4(x - 2)$ and the line $y = 2x - 8$ is:
a) $8$
b) $9$
c) $6$
d) $7$

15. **[JEE Main 2023 Apr — 06 Apr Shift 2]** The area bounded by the curves $y = |x - 1| + |x - 2|$ and $y = 3$ is equal to:
a) $4$
b) $6$
c) $3$
d) $5$

### Answer Key (Topic 8.5)

1. a
2. c
3. c
4. b
5. c
6. a
7. c
8. c
9. b
10. b
11. d
12. c
13. a
14. b
15. a

### Step-by-Step Solutions (Topic 8.5)

1. **a:** $\int_1^3 x^2\,dx = \left[\frac{x^3}{3}\right]_1^3 = \frac{27}{3} - \frac{1}{3} = \frac{26}{3}$.
2. **c:** Here $a^2 = 9 \implies a = 3$ and $b^2 = 4 \implies b = 2$. Area of ellipse $= \pi ab = \pi(3)(2) = 6\pi$.
3. **c:** Trapezium with parallel heights $y(0) = 1$ and $y(2) = 5$, width $2$: $\frac{1}{2}(1 + 5)(2) = 6$. (By integral: $[x^2 + x]_0^2 = 4 + 2 = 6$.)
4. **b:** Intersections: $x^2 = 4 \implies x = \pm 2$. Area $= \int_{-2}^2 (4 - x^2)\,dx = 2\left[4x - \frac{x^3}{3}\right]_0^2 = 2\left(8 - \frac{8}{3}\right) = \frac{32}{3}$.
5. **c:** Split at $x = 0$: $\int_{-2}^0 (-x)\,dx + \int_0^3 x\,dx = \frac{1}{2}(2)(2) + \frac{1}{2}(3)(3) = 2 + 4.5 = 6.5$.
6. **a:** Intersections: $x^2 = 2x - x^2 \implies 2x^2 - 2x = 0 \implies x = 0, 1$. Using $\frac{|a - p|}{6}|\beta - \alpha|^3$ with $a = 1, p = -1$: $\frac{|1 - (-1)|}{6}(1 - 0)^3 = \frac{2}{6} = \frac{1}{3}$.
7. **c:** $|x| + |y| \le 3$ is a rhombus with vertices $(\pm 3, 0)$ and $(0, \pm 3)$, so diagonals are $d_1 = 6, d_2 = 6$. Area $= \frac{1}{2} d_1 d_2 = \frac{1}{2}(6)(6) = 18$. (Or $2ab$ with $a = b = 3 \implies 18$.)
8. **c:** $\cos x \ge 0$ on $[0, \frac{\pi}{2}]$ and $\cos x \le 0$ on $[\frac{\pi}{2}, \pi]$. Area $= \int_0^{\pi/2} \cos x\,dx + \int_{\pi/2}^\pi (-\cos x)\,dx = 1 + 1 = 2$.
9. **b:** Circle has radius $r = 2$, area $4\pi$. Line $y = x$ bisects the first quadrant ($\theta = \frac{\pi}{4}$), so sector area $= \frac{1}{2}r^2\theta = \frac{1}{2}(4)\left(\frac{\pi}{4}\right) = \frac{\pi}{2}$.
10. **b:** Here $4a = 8 \implies a = 2$. Area $= 2\int_0^2 \sqrt{8x}\,dx = 4\sqrt{2}\left[\frac{2}{3}x^{3/2}\right]_0^2 = \frac{8\sqrt{2}}{3}(2\sqrt{2}) = \frac{32}{3}$. (Shortcut check: $\frac{8}{3}a^2 = \frac{8}{3}(4) = \frac{32}{3}$!)
11. **d:** Rewrite ellipse as $\frac{x^2}{4} + \frac{y^2}{1} = 1$, so $a = 2, b = 1$ and ellipse area $= \pi ab = 2\pi$. The region between $y = |x| - 1$ and $y = 1 - |x|$ is $|x| + |y| \le 1$, a rhombus with vertices $(1, 0), (0, 1), (-1, 0), (0, -1)$. Check: $(0, \pm 1)$ lie on the ellipse ($0 + 4 = 4$) and $(\pm 1, 0)$ lie inside ($1 + 0 < 4$), so the whole rhombus sits inside the ellipse! Its area is $\frac{1}{2}(2)(2) = 2$. Required area $= 2\pi - 2 = 2(\pi - 1)$.
12. **c:** Both circles have radius $r = 2$ with centres $(0, 0)$ and $(0, 2)$ (distance $d = 2$). Intersections: $y^2 = (y - 2)^2 \implies y = 1 \implies x = \pm\sqrt{3}$. The overlap splits symmetrically into two equal segments across chord $y = 1$. In the bottom circle, the triangle with $(0, 0)$ and $(\pm\sqrt{3}, 1)$ has $\cos(\frac{\theta}{2}) = \frac{1}{2} \implies \theta = \frac{2\pi}{3}$. One segment area $= \frac{r^2}{2}(\theta - \sin\theta) = 2\left(\frac{2\pi}{3} - \frac{\sqrt{3}}{2}\right) = \frac{4\pi}{3} - \sqrt{3}$. Doubling for both segments: $\frac{8\pi}{3} - 2\sqrt{3} = \frac{2}{3}(4\pi - 3\sqrt{3})$.
13. **a:** Intersections of $P_1$ and $P_2$: $4x^2 = x^2 + 27 \implies 3x^2 = 27 \implies x = \pm 3$. Using the parabola shortcut $\frac{|a - p|}{6}|\beta - \alpha|^3$:
    $$\text{Area}(P_1, P_2) = \frac{|4 - 1|}{6}|3 - (-3)|^3 = \frac{3}{6}(6)^3 = \frac{1}{2}(216) = 108$$
    Intersections of $P_1 : y = 4x^2$ and $y = \alpha x$: $4x^2 = \alpha x \implies x = 0, \frac{\alpha}{4}$. By the same shortcut ($p = 0$):
    $$\text{Area}(P_1, L) = \frac{4}{6}\left(\frac{\alpha}{4}\right)^3 = \frac{\alpha^3}{96}$$
    Given $108 = 6 \cdot \frac{\alpha^3}{96} = \frac{\alpha^3}{16} \implies \alpha^3 = 108 \times 16 = 1728 = 12^3 \implies \alpha = 12$.
14. **b:** Use horizontal strips ($dy$)! Write $x_{\text{parabola}} = \frac{y^2}{4} + 2$ and $x_{\text{line}} = \frac{y + 8}{2} = \frac{y}{2} + 4$. Find intersections:
    $$\frac{y^2}{4} + 2 = \frac{y}{2} + 4 \implies y^2 - 2y - 8 = 0 \implies (y - 4)(y + 2) = 0 \implies y = -2, 4$$
    For $y \in (-2, 4)$, the line is to the right (check $y = 0$: $x_{\text{line}} = 4 > x_{\text{parabola}} = 2$). Integrate:
    $$\text{Area} = \int_{-2}^4 \left[\left(\frac{y}{2} + 4\right) - \left(\frac{y^2}{4} + 2\right)\right]dy = \int_{-2}^4 \left(2 + \frac{y}{2} - \frac{y^2}{4}\right)dy = \left[2y + \frac{y^2}{4} - \frac{y^3}{12}\right]_{-2}^4$$
    $$= \left(8 + 4 - \frac{16}{3}\right) - \left(-4 + 1 + \frac{2}{3}\right) = \frac{20}{3} - \left(-\frac{7}{3}\right) = \frac{27}{3} = 9\text{ sq. units}$$
    *(Shortcut check: $\frac{1/4}{6}|4 - (-2)|^3 = \frac{216}{24} = 9$!)*
15. **a:** Rewrite $y = |x - 1| + |x - 2|$ piecewise:
    - For $x < 1$: $y = (1 - x) + (2 - x) = 3 - 2x$ (meets $y = 3$ at $x = 0$).
    - For $1 \le x \le 2$: $y = (x - 1) + (2 - x) = 1$ (flat bottom of width $1$).
    - For $x > 2$: $y = (x - 1) + (x - 2) = 2x - 3$ (meets $y = 3$ at $x = 3$).
    The bounded region is a trapezium with top parallel side $3 - 0 = 3$, bottom parallel side $2 - 1 = 1$, and height $3 - 1 = 2$. Area $= \frac{1}{2}(3 + 1) \times 2 = 4$ sq. units.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 22 Jan Shift 2]** The area of the region $A = \{(x, y) : 4x^2 + y^2 \le 8 \text{ and } y^2 \le 4x\}$ is:
a) $\pi + \frac{4}{3}$
b) $\pi + \frac{2}{3}$
c) $\frac{\pi}{2} + 2$
d) $\pi + \frac{1}{3}$

2. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Let the line $x = -1$ divide the area of the region $\{(x, y) : 1 + x^2 \le y \le 3 - x\}$ in the ratio $m : n$, with $\gcd(m, n) = 1$. Then $m + n$ is equal to:
a) $27$
b) $25$
c) $28$
d) $26$

3. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let $f(\alpha)$ denote the area of the region in the first quadrant bounded by $x = 0$, $x = 1$, $y^2 = x$, and $y = |\alpha x - 5| - |1 - \alpha x| + \alpha x^2$. Then $f(0) + f(1)$ is equal to:
a) $12$
b) $14$
c) $7$
d) $9$

4. **[JEE Main 2026 Jan — 28 Jan Shift 1]** The area of the region $R = \{(x, y) : xy \le 8,\ 1 \le y \le x^2,\ x \ge 0\}$ is:
a) $\frac{2}{3}(24\log_e 2 - 7)$
b) $\frac{1}{3}(40\log_e 2 + 27)$
c) $\frac{2}{3}(20\log_e 2 + 9)$
d) $\frac{1}{3}(49\log_e 2 - 15)$

5. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Let $f$ be a polynomial function such that $f(x^2 + 1) = x^4 + 5x^2 + 2$ for all $x \in \mathbb{R}$. Then $\int_0^3 f(x)\,dx$ is equal to:
a) $\frac{5}{3}$
b) $\frac{41}{3}$
c) $\frac{27}{2}$
d) $\frac{33}{2}$

6. **[JEE Main 2026 Jan — 22 Jan Shift 1]** The value of $\int_{-\pi/2}^{\pi/2} \frac{1}{[x] + 4}\,dx$, where $[\cdot]$ denotes the greatest integer function, is:
a) $\frac{1}{60}(21\pi - 1)$
b) $\frac{7}{60}(\pi - 3)$
c) $\frac{7}{60}(3\pi - 1)$
d) $\frac{1}{60}(\pi - 7)$

7. **[JEE Main 2025 Apr]** Let $f(x)$ be a positive function and $I_1 = \int_{-1/2}^{1} 2x f(2x(1 - 2x))\,dx$ and $I_2 = \int_{-1}^{2} f(x(1 - x))\,dx$. Then the value of $\frac{I_2}{I_1}$ is equal to:
a) $9$
b) $6$
c) $12$
d) $4$

8. **[JEE Main 2025 Apr]** Let $(a, b)$ be the point of intersection of the curve $x^2 = 2y$ and the straight line $y - 2x - 6 = 0$ in the second quadrant. Then the integral $I = \int_a^b \frac{9x^2}{1 + 5^x}\,dx$ is equal to:
a) $24$
b) $27$
c) $18$
d) $21$

9. **[JEE Main 2025 Apr]** The value of $4\int_0^1 \frac{dx}{\sqrt{3 + x^2} + \sqrt{1 + x^2}} - 3\log_e(\sqrt{3})$ is equal to:
a) $2 + \sqrt{2} + \log_e(1 + \sqrt{2})$
b) $2 - \sqrt{2} - \log_e(1 + \sqrt{2})$
c) $2 + \sqrt{2} - \log_e(1 + \sqrt{2})$
d) $2 - \sqrt{2} + \log_e(1 + \sqrt{2})$

10. **[JEE Main 2025 Jan]** The integral $80\int_0^{\pi/4} \frac{\sin\theta + \cos\theta}{9 + 16\sin 2\theta}\,d\theta$ is equal to:
a) $3\log_e 4$
b) $4\log_e 3$
c) $6\log_e 4$
d) $2\log_e 3$

11. **[JEE Main 2025 Jan]** Let $f(x) = \int_0^{x^2} \frac{t^2 - 8t + 15}{e^t}\,dt$, $x \in \mathbb{R}$. Then the numbers of local maximum and local minimum points of $f$, respectively, are:
a) $2$ and $3$
b) $2$ and $2$
c) $3$ and $2$
d) $1$ and $3$

12. **[JEE Main 2025 Jan]** If $\int_{-\pi/2}^{\pi/2} \frac{96x^2\cos^2 x}{1 + e^x}\,dx = \pi(\alpha\pi^2 + \beta)$, with $\alpha, \beta \in \mathbb{Z}$, then $(\alpha + \beta)^2$ equals:
a) $64$
b) $196$
c) $144$
d) $100$

13. **[JEE Main 2025 Jan]** If $I(m, n) = \int_0^1 x^{m-1}(1 - x)^{n-1}\,dx$ for $m, n > 0$, then $I(9, 14) + I(10, 13)$ is:
a) $I(19, 27)$
b) $I(9, 1)$
c) $I(1, 13)$
d) $I(9, 13)$

14. **[JEE Main 2024 Apr — 08 Apr Shift 2]** Let $\int_\alpha^{\log_e 4} \frac{dx}{\sqrt{e^x - 1}} = \frac{\pi}{6}$. Then $e^\alpha$ and $e^{-\alpha}$ are the roots of the equation:
a) $x^2 + 2x - 8 = 0$
b) $x^2 - 2x - 8 = 0$
c) $2x^2 - 5x + 2 = 0$
d) $2x^2 - 5x - 2 = 0$

15. **[JEE Main 2024 Apr — 05 Apr Shift 1]** The integral $\int_0^{\pi/4} \frac{136\sin x}{3\sin x + 5\cos x}\,dx$ is equal to:
a) $3\pi - 50\log_e 2 + 20\log_e 5$
b) $3\pi - 25\log_e 2 + 10\log_e 5$
c) $3\pi - 10\log_e(2\sqrt{2}) + 10\log_e 5$
d) $3\pi - 30\log_e 2 + 20\log_e 5$

16. **[JEE Main 2024 Apr — 09 Apr Shift 2]** The value of the integral $\int_{-1}^{2} \log_e\left(x + \sqrt{x^2 + 1}\right)dx$ is:
a) $\sqrt{5} - \sqrt{2} + \log_e\left(\frac{7 + 4\sqrt{5}}{1 + \sqrt{2}}\right)$
b) $\sqrt{5} - \sqrt{2} + \log_e\left(\frac{9 + 4\sqrt{5}}{1 + \sqrt{2}}\right)$
c) $\sqrt{2} - \sqrt{5} + \log_e\left(\frac{7 + 4\sqrt{5}}{1 + \sqrt{2}}\right)$
d) $\sqrt{2} - \sqrt{5} + \log_e\left(\frac{9 + 4\sqrt{5}}{1 + \sqrt{2}}\right)$

17. **[JEE Main 2024 Apr — 08 Apr Shift 1]** The value of $k \in \mathbb{N}$ for which the integral $I_n = \int_0^1 (1 - x^k)^n\,dx$ ($n \in \mathbb{N}$) satisfies $147 I_{20} = 148 I_{21}$ is:
a) $14$
b) $8$
c) $10$
d) $7$

18. **[JEE Main 2024 Jan — 27 Jan Shift 1]** If $\int_0^1 \frac{dx}{\sqrt{3 + x} + \sqrt{1 + x}} = a + b\sqrt{2} + c\sqrt{3}$, where $a, b, c$ are rational numbers, then $2a + 3b - 4c$ is equal to:
a) $4$
b) $10$
c) $7$
d) $8$

19. **[JEE Main 2024 Jan — 27 Jan Shift 2]** For $0 < a < 1$, the value of the integral $\int_0^\pi \frac{dx}{1 - 2a\cos x + a^2}$ is:
a) $\frac{\pi^2}{\pi + a^2}$
b) $\frac{\pi^2}{\pi - a^2}$
c) $\frac{\pi}{1 - a^2}$
d) $\frac{\pi}{1 + a^2}$

20. **[JEE Main 2024 Apr — 09 Apr Shift 2]** The area (in square units) of the region enclosed by the ellipse $x^2 + 3y^2 = 18$ in the first quadrant below the line $y = x$ is:
a) $\sqrt{3}\pi - 3$
b) $\sqrt{3}\pi + 1$
c) $\sqrt{3}\pi$
d) $\sqrt{3}\pi + 3$

21. **[Practice]** Evaluate $\int \left(\sec^2 x - \frac{2}{x} + e^{-x}\right)dx$ ($x > 0$):
a) $\tan x - 2\log_e x - e^{-x} + C$
b) $\tan x - 2\log_e x + e^{-x} + C$
c) $\sec x - 2\log_e x - e^{-x} + C$
d) $\tan x + \frac{2}{x^2} - e^{-x} + C$

22. **[Practice]** Evaluate $\int \sin^3 x\,dx$:
a) $-\cos x - \frac{\cos^3 x}{3} + C$
b) $-\cos x + \frac{\cos^3 x}{3} + C$
c) $\cos x - \frac{\cos^3 x}{3} + C$
d) $\frac{\sin^4 x}{4} + C$

23. **[Practice]** Evaluate $\int \frac{dx}{\sin^2 x\cos^2 x}$:
a) $\tan x + \cot x + C$
b) $-\tan x - \cot x + C$
c) $\tan x - \cot x + C$
d) $\cot x - \tan x + C$

24. **[Practice]** Evaluate $\int \frac{x}{x^2 + 3}\,dx$:
a) $\log_e(x^2 + 3) + C$
b) $\frac{1}{2}\log_e(x^2 + 3) + C$
c) $\frac{1}{\sqrt{3}}\tan^{-1}\left(\frac{x}{\sqrt{3}}\right) + C$
d) $2\log_e(x^2 + 3) + C$

25. **[Practice]** Evaluate $\int x e^{-x}\,dx$:
a) $-e^{-x}(x + 1) + C$
b) $e^{-x}(x + 1) + C$
c) $-e^{-x}(x - 1) + C$
d) $e^{-x}(1 - x) + C$

26. **[Practice]** Evaluate $\int e^x(\tan x + \sec^2 x)\,dx$:
a) $e^x\sec^2 x + C$
b) $e^x\sec x + C$
c) $e^x\tan x + C$
d) $e^x\cot x + C$

27. **[Practice]** Evaluate $\int e^x\left(\frac{x^2 + 1}{(x + 1)^2}\right)dx$:
a) $e^x\left(\frac{x + 1}{x - 1}\right) + C$
b) $e^x\left(\frac{x - 1}{x + 1}\right) + C$
c) $\frac{e^x}{x + 1} + C$
d) $-\frac{e^x}{x + 1} + C$

28. **[Practice]** Evaluate $\int \frac{dx}{x^2 - 4}$ ($|x| > 2$):
a) $\frac{1}{4}\log_e\left|\frac{x + 2}{x - 2}\right| + C$
b) $\frac{1}{2}\log_e\left|\frac{x - 2}{x + 2}\right| + C$
c) $\frac{1}{2}\tan^{-1}\left(\frac{x}{2}\right) + C$
d) $\frac{1}{4}\log_e\left|\frac{x - 2}{x + 2}\right| + C$

29. **[Practice]** Evaluate $\int \frac{dx}{\sqrt{16 - x^2}}$ ($|x| < 4$):
a) $\sin^{-1}\left(\frac{x}{4}\right) + C$
b) $\frac{1}{4}\sin^{-1}\left(\frac{x}{4}\right) + C$
c) $\log_e\left|x + \sqrt{16 - x^2}\right| + C$
d) $\frac{1}{8}\log_e\left|\frac{4 + x}{4 - x}\right| + C$

30. **[Practice]** Evaluate $\int \frac{dx}{\sqrt{4x^2 + 9}}$:
a) $\log_e\left|2x + \sqrt{4x^2 + 9}\right| + C$
b) $\frac{1}{2}\log_e\left|2x + \sqrt{4x^2 + 9}\right| + C$
c) $\frac{1}{6}\tan^{-1}\left(\frac{2x}{3}\right) + C$
d) $\frac{1}{2}\sin^{-1}\left(\frac{2x}{3}\right) + C$

31. **[Practice]** Evaluate $\int \frac{2x + 1}{x^2 + 1}\,dx$:
a) $\log_e(x^2 + 1) - \tan^{-1} x + C$
b) $\frac{1}{2}\log_e(x^2 + 1) + \tan^{-1} x + C$
c) $\log_e(x^2 + 1) + \tan^{-1} x + C$
d) $2\log_e(x^2 + 1) + \tan^{-1} x + C$

32. **[Practice]** Evaluate $\int \sqrt{4 - x^2}\,dx$ ($|x| \le 2$):
a) $\frac{x}{2}\sqrt{4 - x^2} + 2\sin^{-1}\left(\frac{x}{2}\right) + C$
b) $\frac{x}{2}\sqrt{4 - x^2} - 2\sin^{-1}\left(\frac{x}{2}\right) + C$
c) $\frac{x}{2}\sqrt{4 - x^2} + 4\sin^{-1}\left(\frac{x}{2}\right) + C$
d) $x\sqrt{4 - x^2} + 2\sin^{-1}\left(\frac{x}{2}\right) + C$

33. **[Practice]** Evaluate $\int \frac{dx}{(x - 2)(x - 5)}$:
a) $\frac{1}{3}\log_e\left|\frac{x - 2}{x - 5}\right| + C$
b) $\frac{1}{3}\log_e\left|\frac{x - 5}{x - 2}\right| + C$
c) $\log_e\left|\frac{x - 5}{x - 2}\right| + C$
d) $\frac{1}{7}\log_e\left|\frac{x - 5}{x - 2}\right| + C$

34. **[Practice]** The value of $\int_{-1}^{1} \sin^3 x \cos x\,dx$ is:
a) $\frac{1}{2}$
b) $\frac{1}{4}$
c) $0$
d) $1$

35. **[Practice]** The value of $\int_0^{\pi/2} \frac{\tan^7 x}{1 + \tan^7 x}\,dx$ is:
a) $\frac{\pi}{2}$
b) $\frac{\pi}{4}$
c) $\frac{\pi}{8}$
d) $1$

36. **[Practice]** The value of $\int_0^2 |2x - 1|\,dx$ is:
a) $\frac{5}{2}$
b) $2$
c) $3$
d) $\frac{9}{4}$

37. **[Practice]** If $H(x) = \int_0^{2x} \cos(t^2)\,dt$, then $H'(x)$ equals:
a) $\cos(4x^2)$
b) $\cos(2x^2)$
c) $2\cos(2x^2)$
d) $2\cos(4x^2)$

38. **[Practice]** The value of $\lim_{n \to \infty} \frac{1}{n}\sum_{k=1}^{n} \sqrt{\frac{k}{n}}$ is:
a) $\frac{1}{2}$
b) $\frac{1}{3}$
c) $\frac{2}{3}$
d) $1$

39. **[Practice]** The area of the region enclosed by the parabola $y = 3x^2$ and the line $y = 12$ is:
a) $16$
b) $32$
c) $24$
d) $48$

40. **[Practice]** The area of the region enclosed by the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$ lying strictly in the **first quadrant** is:
a) $3\pi$
b) $6\pi$
c) $12\pi$
d) $4\pi$

### Answer Key (Unit-End Practice Set)

1. b
2. a
3. c
4. a
5. d
6. c
7. d
8. a
9. b
10. b
11. a
12. d
13. d
14. c
15. a
16. d
17. d
18. d
19. c
20. c
21. a
22. b
23. c
24. b
25. a
26. c
27. b
28. d
29. a
30. b
31. c
32. a
33. b
34. c
35. b
36. a
37. d
38. c
39. b
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **b:** Intersect $4x^2 + y^2 = 8$ and $y^2 = 4x$: $4x^2 + 4x - 8 = 0 \implies (x + 2)(x - 1) = 0 \implies x = 1$ (since $x \ge 0$), $y = \pm 2$. The ellipse reaches $x = \sqrt{2}$. Using $x$-axis symmetry:
   $$A = 2\int_0^1 2\sqrt{x}\,dx + 2\int_1^{\sqrt{2}} \sqrt{8 - 4x^2}\,dx = 4\left[\frac{2}{3}x^{3/2}\right]_0^1 + 4\int_1^{\sqrt{2}} \sqrt{2 - x^2}\,dx$$
   $$= \frac{8}{3} + 4\left[\frac{x}{2}\sqrt{2 - x^2} + \sin^{-1}\left(\frac{x}{\sqrt{2}}\right)\right]_1^{\sqrt{2}} = \frac{8}{3} + 4\left[\frac{\pi}{2} - \left(\frac{1}{2} + \frac{\pi}{4}\right)\right] = \frac{8}{3} + \pi - 2 = \pi + \frac{2}{3}$$
2. **a:** Intersect $1 + x^2 = 3 - x \implies x^2 + x - 2 = 0 \implies x = -2, 1$. Line is above parabola on $[-2, 1]$. Let $F(x) = \int (2 - x - x^2)\,dx = 2x - \frac{x^2}{2} - \frac{x^3}{3}$. Compute $F(-2) = -\frac{10}{3}$, $F(-1) = -\frac{13}{6}$, $F(1) = \frac{7}{6}$. Thus right area $= F(1) - F(-1) = \frac{20}{6}$ and left area $= F(-1) - F(-2) = \frac{7}{6}$. Ratio $m : n = 20 : 7$ ($\gcd(20, 7) = 1$), so $m + n = 27$.
3. **c:** For $\alpha = 0$: $y = |-5| - |1| + 0 = 4$, so $f(0) = \int_0^1 (4 - \sqrt{x})\,dx = 4 - \frac{2}{3} = \frac{10}{3}$. For $\alpha = 1$ on $[0, 1]$: $|x - 5| = 5 - x$ and $|1 - x| = 1 - x$, so $y = (5 - x) - (1 - x) + x^2 = 4 + x^2$. Thus $f(1) = \int_0^1 (4 + x^2 - \sqrt{x})\,dx = 4 + \frac{1}{3} - \frac{2}{3} = \frac{11}{3}$. Sum $f(0) + f(1) = \frac{10}{3} + \frac{11}{3} = 7$.
4. **a:** Intersections in $x \ge 0$: $y = 1$ meets $y = x^2$ at $(1, 1)$; $y = x^2$ meets $xy = 8$ at $x^3 = 8 \implies (2, 4)$; $xy = 8$ meets $y = 1$ at $(8, 1)$. Lower border is $y = 1$ on $[1, 8]$; upper border switches at $x = 2$:
   $$A = \int_1^2 (x^2 - 1)\,dx + \int_2^8 \left(\frac{8}{x} - 1\right)dx = \left[\frac{x^3}{3} - x\right]_1^2 + \Big[8\log_e x - x\Big]_2^8$$
   $$= \left(\frac{2}{3} + \frac{2}{3}\right) + \left(8\log_e\frac{8}{2} - 6\right) = \frac{4}{3} + 16\log_e 2 - 6 = 16\log_e 2 - \frac{14}{3} = \frac{2}{3}(24\log_e 2 - 7)$$
5. **d:** Let $u = x^2 + 1$, so $x^2 = u - 1$. Then $f(u) = (u - 1)^2 + 5(u - 1) + 2 = u^2 + 3u - 2$. Hence $\int_0^3 (x^2 + 3x - 2)\,dx = \left[\frac{x^3}{3} + \frac{3x^2}{2} - 2x\right]_0^3 = 9 + \frac{27}{2} - 6 = \frac{33}{2}$.
6. **c:** Since $-\frac{\pi}{2} \approx -1.57$ and $\frac{\pi}{2} \approx 1.57$, split at integers $-1, 0, 1$:
   $$I = \int_{-\pi/2}^{-1} \frac{dx}{2} + \int_{-1}^{0} \frac{dx}{3} + \int_{0}^{1} \frac{dx}{4} + \int_{1}^{\pi/2} \frac{dx}{5}$$
   $$= \left(\frac{1}{2} + \frac{1}{5}\right)\left(\frac{\pi}{2} - 1\right) + \frac{1}{3} + \frac{1}{4} = \frac{7}{10}\left(\frac{\pi}{2} - 1\right) + \frac{7}{12} = \frac{7\pi}{20} - \frac{7}{60} = \frac{7}{60}(3\pi - 1)$$
7. **d:** In $I_1$, substitute $t = 2x$ ($dx = \frac{dt}{2}$, $t: -1 \to 2$): $I_1 = \frac{1}{2}\int_{-1}^{2} t f(t(1 - t))\,dt$. Apply King's Rule $t \to (-1 + 2 - t) = 1 - t$ (notice $(1 - t)t$ is unchanged!): $I_1 = \frac{1}{2}\int_{-1}^{2} (1 - t)f(t(1 - t))\,dt$. Add both: $2I_1 = \frac{1}{2}\int_{-1}^{2} f(t(1 - t))\,dt = \frac{1}{2}I_2 \implies \frac{I_2}{I_1} = 4$.
8. **a:** Solve $x^2 = 2(2x + 6) = 4x + 12 \implies (x - 6)(x + 2) = 0$. Second-quadrant intersection is $(-2, 2)$, so $a = -2, b = 2$. Using the "1 plus $5^x$" King's Rule identity (since $9x^2$ is even): $I = \int_0^2 9x^2\,dx = \left[3x^3\right]_0^2 = 24$.
9. **b:** Rationalize: $\frac{1}{\sqrt{3 + x^2} + \sqrt{1 + x^2}} = \frac{\sqrt{3 + x^2} - \sqrt{1 + x^2}}{2}$. Multiplying by $4$ gives:
   $$2\int_0^1 \left(\sqrt{3 + x^2} - \sqrt{1 + x^2}\right)dx - \frac{3}{2}\log_e 3$$
   Apply $\int \sqrt{x^2 + a^2}\,dx = \frac{x}{2}\sqrt{x^2 + a^2} + \frac{a^2}{2}\log_e(x + \sqrt{x^2 + a^2})$:
   - $\int_0^1 \sqrt{3 + x^2}\,dx = \left(1 + \frac{3}{2}\log_e 3\right) - \left(0 + \frac{3}{2}\log_e\sqrt{3}\right) = 1 + \frac{3}{4}\log_e 3$.
   - $\int_0^1 \sqrt{1 + x^2}\,dx = \left(\frac{\sqrt{2}}{2} + \frac{1}{2}\log_e(1 + \sqrt{2})\right) - 0$.
   Compute $2\left[1 + \frac{3}{4}\log_e 3 - \frac{\sqrt{2}}{2} - \frac{1}{2}\log_e(1 + \sqrt{2})\right] - \frac{3}{2}\log_e 3 = 2 - \sqrt{2} - \log_e(1 + \sqrt{2})$.
10. **b:** Substitute $t = \sin\theta - \cos\theta \implies dt = (\cos\theta + \sin\theta)\,d\theta$, and $t^2 = 1 - \sin 2\theta \implies \sin 2\theta = 1 - t^2$. Limits: $\theta = 0 \to t = -1$; $\theta = \frac{\pi}{4} \to t = 0$. Denominator becomes $9 + 16(1 - t^2) = 25 - 16t^2 = 16\left[\left(\frac{5}{4}\right)^2 - t^2\right]$. Thus:
    $$80\int_{-1}^{0} \frac{dt}{16\left[\left(\frac{5}{4}\right)^2 - t^2\right]} = 5 \cdot \frac{1}{2(5/4)}\left[\log_e\left|\frac{5 + 4t}{5 - 4t}\right|\right]_{-1}^{0} = 2\left[0 - \log_e\frac{1}{9}\right] = 2\log_e 9 = 4\log_e 3$$
11. **a:** By Leibniz Rule: $f'(x) = \frac{x^4 - 8x^2 + 15}{e^{x^2}}\cdot 2x = \frac{2x(x^2 - 3)(x^2 - 5)}{e^{x^2}}$. Five simple roots in order: $-\sqrt{5}, -\sqrt{3}, 0, \sqrt{3}, \sqrt{5}$. Since $e^{x^2} > 0$, signs of $f'(x)$ from left to right are $-, +, -, +, -, +$. Changes from $+$ to $-$ (local maxima) happen at $x = -\sqrt{3}, \sqrt{3}$ ($2$ points); changes from $-$ to $+$ (local minima) happen at $x = -\sqrt{5}, 0, \sqrt{5}$ ($3$ points).
12. **d:** Since $96x^2\cos^2 x$ is even, apply the "1 plus $e^x$" identity: $I = 96\int_0^{\pi/2} x^2\cos^2 x\,dx = 48\int_0^{\pi/2} x^2(1 + \cos 2x)\,dx$. Compute $\int_0^{\pi/2} x^2\,dx = \frac{\pi^3}{24}$, and by tabular by-parts $\int_0^{\pi/2} x^2\cos 2x\,dx = \left[\frac{x^2\sin 2x}{2} + \frac{x\cos 2x}{2} - \frac{\sin 2x}{4}\right]_0^{\pi/2} = -\frac{\pi}{4}$. Therefore $I = 48\left(\frac{\pi^3}{24} - \frac{\pi}{4}\right) = \pi(2\pi^2 - 12)$. Thus $\alpha = 2, \beta = -12 \implies (\alpha + \beta)^2 = (-10)^2 = 100$.
13. **d:** Combine under a single integral sign:
    $$I(9, 14) + I(10, 13) = \int_0^1 \left[x^8(1 - x)^{13} + x^9(1 - x)^{12}\right]dx = \int_0^1 x^8(1 - x)^{12}[(1 - x) + x]\,dx = \int_0^1 x^8(1 - x)^{12}\,dx = I(9, 13)$$
14. **c:** Substitute $t = \sqrt{e^x - 1} \implies e^x = t^2 + 1 \implies dx = \frac{2t\,dt}{t^2 + 1}$. Limits: $x = \log_e 4 \to t = \sqrt{3}$, $x = \alpha \to t = \sqrt{e^\alpha - 1}$:
    $$\int_{\sqrt{e^\alpha - 1}}^{\sqrt{3}} \frac{2\,dt}{t^2 + 1} = 2\left[\frac{\pi}{3} - \tan^{-1}\sqrt{e^\alpha - 1}\right] = \frac{\pi}{6} \implies \tan^{-1}\sqrt{e^\alpha - 1} = \frac{\pi}{4}$$
    Thus $\sqrt{e^\alpha - 1} = 1 \implies e^\alpha = 2$ and $e^{-\alpha} = \frac{1}{2}$. Quadratic with roots $2, \frac{1}{2}$: $x^2 - \frac{5}{2}x + 1 = 0 \implies 2x^2 - 5x + 2 = 0$.
15. **a:** Write $136\sin x = A(3\sin x + 5\cos x) + B(3\cos x - 5\sin x)$. Matching coefficients: $5A + 3B = 0$ and $3A - 5B = 136$. Solving gives $A = 12, B = -20$. Integrate:
    $$\Big[12x - 20\log_e(3\sin x + 5\cos x)\Big]_0^{\pi/4} = 3\pi - 20\log_e\left(\frac{8}{\sqrt{2}}\right) + 20\log_e 5 = 3\pi - 20\left(\frac{5}{2}\log_e 2\right) + 20\log_e 5 = 3\pi - 50\log_e 2 + 20\log_e 5$$
16. **d:** Integrate by parts taking $u = \log_e(x + \sqrt{x^2 + 1})$, $v = 1$ (note $u' = \frac{1}{\sqrt{x^2 + 1}}$!):
    $$I = \Big[x\log_e(x + \sqrt{x^2 + 1})\Big]_{-1}^{2} - \int_{-1}^{2} \frac{x}{\sqrt{x^2 + 1}}\,dx = \Big[x\log_e(x + \sqrt{x^2 + 1}) - \sqrt{x^2 + 1}\Big]_{-1}^{2}$$
    At $2$: $2\log_e(2 + \sqrt{5}) - \sqrt{5} = \log_e(9 + 4\sqrt{5}) - \sqrt{5}$. At $-1$: $-\log_e(\sqrt{2} - 1) - \sqrt{2} = \log_e(\sqrt{2} + 1) - \sqrt{2}$ (since $\frac{1}{\sqrt{2} - 1} = \sqrt{2} + 1$). Subtracting: $\sqrt{2} - \sqrt{5} + \log_e\left(\frac{9 + 4\sqrt{5}}{1 + \sqrt{2}}\right)$.
17. **d:** Integrate $I_n = \int_0^1 (1 - x^k)^n \cdot 1\,dx$ by parts:
    $$I_n = \Big[x(1 - x^k)^n\Big]_0^1 + nk\int_0^1 x^k(1 - x^k)^{n-1}\,dx = nk\int_0^1 [1 - (1 - x^k)](1 - x^k)^{n-1}\,dx = nk(I_{n-1} - I_n)$$
    Hence $(nk + 1)I_n = nk I_{n-1} \implies \frac{I_{21}}{I_{20}} = \frac{21k}{21k + 1} = \frac{147}{148} \implies 21k = 147 \implies k = 7$.
18. **d:** Rationalize the denominator: $\frac{1}{\sqrt{3 + x} + \sqrt{1 + x}} = \frac{\sqrt{3 + x} - \sqrt{1 + x}}{2}$. Integrate:
    $$\frac{1}{2}\cdot\frac{2}{3}\Big[(3 + x)^{3/2} - (1 + x)^{3/2}\Big]_0^1 = \frac{1}{3}\Big[(8 - 2\sqrt{2}) - (3\sqrt{3} - 1)\Big] = 3 - \frac{2}{3}\sqrt{2} - \sqrt{3}$$
    So $a = 3, b = -\frac{2}{3}, c = -1 \implies 2a + 3b - 4c = 6 - 2 + 4 = 8$.
19. **c:** Use Weierstrass substitution $t = \tan\frac{x}{2}$ ($\cos x = \frac{1 - t^2}{1 + t^2}$, $dx = \frac{2\,dt}{1 + t^2}$, limits $t: 0 \to \infty$):
    $$I = \int_0^\infty \frac{2\,dt}{(1 + a^2)(1 + t^2) - 2a(1 - t^2)} = \int_0^\infty \frac{2\,dt}{(1 - a)^2 + (1 + a)^2 t^2}$$
    Since $0 < a < 1$, both $1 - a > 0$ and $1 + a > 0$:
    $$I = \frac{2}{(1 + a)^2}\cdot\frac{1 + a}{1 - a}\left[\tan^{-1}\left(\frac{1 + a}{1 - a}t\right)\right]_0^\infty = \frac{2}{1 - a^2}\cdot\frac{\pi}{2} = \frac{\pi}{1 - a^2}$$
20. **c:** Rewrite ellipse as $\frac{x^2}{18} + \frac{y^2}{6} = 1$ ($x$-intercept $3\sqrt{2}$). Intersect with $y = x$: $4x^2 = 18 \implies x = \frac{3}{\sqrt{2}} = y$. Region splits into triangle on $\left[0, \frac{3}{\sqrt{2}}\right]$ plus ellipse tail on $\left[\frac{3}{\sqrt{2}}, 3\sqrt{2}\right]$:
    $$A = \frac{1}{2}\left(\frac{3}{\sqrt{2}}\right)\left(\frac{3}{\sqrt{2}}\right) + \frac{1}{\sqrt{3}}\int_{3/\sqrt{2}}^{3\sqrt{2}} \sqrt{18 - x^2}\,dx = \frac{9}{4} + \frac{1}{\sqrt{3}}\left[\frac{x}{2}\sqrt{18 - x^2} + 9\sin^{-1}\left(\frac{x}{3\sqrt{2}}\right)\right]_{3/\sqrt{2}}^{3\sqrt{2}}$$
    $$= \frac{9}{4} + \frac{1}{\sqrt{3}}\left[\frac{9\pi}{2} - \left(\frac{9\sqrt{3}}{4} + \frac{3\pi}{2}\right)\right] = \frac{9}{4} + \sqrt{3}\pi - \frac{9}{4} = \sqrt{3}\pi$$
21. **a:** Term by term: $\int \sec^2 x\,dx = \tan x$, $\int -\frac{2}{x}\,dx = -2\log_e x$ ($x > 0$), $\int e^{-x}\,dx = -e^{-x}$. Sum with $+ C$.
22. **b:** Write $\sin^3 x = (1 - \cos^2 x)\sin x$. Put $t = \cos x \implies dt = -\sin x\,dx$: $\int (t^2 - 1)\,dt = \frac{t^3}{3} - t + C = -\cos x + \frac{\cos^3 x}{3} + C$.
23. **c:** Replace $1 = \sin^2 x + \cos^2 x$ in numerator: $\int (\sec^2 x + \csc^2 x)\,dx = \tan x - \cot x + C$.
24. **b:** Put $t = x^2 + 3 \implies x\,dx = \frac{dt}{2}$. Result: $\frac{1}{2}\log_e(x^2 + 3) + C$.
25. **a:** By ILATE, $u = x$, $v = e^{-x}$: $x(-e^{-x}) - \int (1)(-e^{-x})\,dx = -x e^{-x} - e^{-x} + C = -e^{-x}(x + 1) + C$.
26. **c:** Here $f(x) = \tan x$ and $f'(x) = \sec^2 x$. By cancellation rule: $e^x\tan x + C$.
27. **b:** Rewrite $\frac{x^2 + 1}{(x + 1)^2} = \frac{(x^2 - 1) + 2}{(x + 1)^2} = \frac{x - 1}{x + 1} + \frac{2}{(x + 1)^2}$. Since $\frac{d}{dx}\left(\frac{x - 1}{x + 1}\right) = \frac{2}{(x + 1)^2}$, cancellation rule gives $e^x\left(\frac{x - 1}{x + 1}\right) + C$.
28. **d:** Match $\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\log_e\left|\frac{x - a}{x + a}\right| + C$ with $a = 2$: $\frac{1}{4}\log_e\left|\frac{x - 2}{x + 2}\right| + C$.
29. **a:** Match $\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C$ with $a = 4$: $\sin^{-1}\left(\frac{x}{4}\right) + C$.
30. **b:** Put $t = 2x \implies dx = \frac{dt}{2}$: $\frac{1}{2}\int \frac{dt}{\sqrt{t^2 + 9}} = \frac{1}{2}\log_e\left|2x + \sqrt{4x^2 + 9}\right| + C$.
31. **c:** Split: $\int \frac{2x}{x^2 + 1}\,dx + \int \frac{dx}{x^2 + 1} = \log_e(x^2 + 1) + \tan^{-1} x + C$.
32. **a:** Match $\int \sqrt{a^2 - x^2}\,dx = \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{x}{a}\right) + C$ with $a = 2$: $\frac{x}{2}\sqrt{4 - x^2} + 2\sin^{-1}\left(\frac{x}{2}\right) + C$.
33. **b:** Cover-up method: $\frac{1}{(x - 2)(x - 5)} = \frac{-1/3}{x - 2} + \frac{1/3}{x - 5}$. Integrating gives $\frac{1}{3}\log_e\left|\frac{x - 5}{x - 2}\right| + C$.
34. **c:** $\sin^3(-x)\cos(-x) = -\sin^3 x\cos x$ (odd function on symmetric interval $[-1, 1]$), so integral $= 0$.
35. **b:** Rewrite as $\int_0^{\pi/2} \frac{\sin^7 x}{\sin^7 x + \cos^7 x}\,dx$. By King's Rule ($x \to \frac{\pi}{2} - x$) and adding: $2I = \frac{\pi}{2} \implies I = \frac{\pi}{4}$.
36. **a:** Split at $x = \frac{1}{2}$: $\int_0^{1/2} (1 - 2x)\,dx + \int_{1/2}^{2} (2x - 1)\,dx = \left[x - x^2\right]_0^{1/2} + \left[x^2 - x\right]_{1/2}^{2} = \frac{1}{4} + \left(2 - \left(-\frac{1}{4}\right)\right) = \frac{5}{2}$.
37. **d:** By Leibniz Rule: $H'(x) = \cos((2x)^2)\cdot\frac{d}{dx}(2x) = 2\cos(4x^2)$.
38. **c:** Convert Riemann sum to definite integral: $\int_0^1 \sqrt{x}\,dx = \left[\frac{2}{3}x^{3/2}\right]_0^1 = \frac{2}{3}$.
39. **b:** Intersections: $3x^2 = 12 \implies x = \pm 2$. Using $\frac{|a - p|}{6}|\beta - \alpha|^3$: $\frac{3}{6}|2 - (-2)|^3 = \frac{1}{2}(64) = 32$.
40. **a:** Here $a = 4, b = 3$. Full ellipse area is $\pi ab = 12\pi$. First quadrant is $\frac{1}{4}$ of the ellipse: $\frac{12\pi}{4} = 3\pi$.
