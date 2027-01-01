# Unit 14: Trigonometry (Sequence 02 of 14 — Official Unit 14)

> **Prerequisite Position:** Sequence 02 of 14 (Follows Sequence 01: Unit 01 — Sets, Relations and Functions; directly unlocks Complex Numbers, Coordinate Geometry, Calculus, and Vectors)

## Complete List of JEE Main Topics in Unit 14

- Trigonometrical identities and trigonometrical functions
- Inverse trigonometrical functions and their properties

*(Note: For a smooth transition from Class 10 Trigonometry with zero prior Class 11/12 background, these official syllabus items are organized into 5 clear, progressive topics: Topic 14.1 through Topic 14.5.)*

---

## Topic 14.1: Angles, Radian Measure, Trigonometric Functions, Unit Circle, ASTC Signs and Allied Angles

### Full Detailed Explanation

#### Everyday Intuition
In Class 10, you learned $\sin \theta, \cos \theta, \tan \theta$ using a **right-angled triangle**—which trapped $\theta$ strictly between $0^\circ$ and $90^\circ$! Think about a **Ferris wheel** or the **minute hand of a clock**, though: it rotates smoothly past $90^\circ$, past $180^\circ$, past $360^\circ$, and can even turn backwards (negative angles)!

To define $\sin \theta$ and $\cos \theta$ for **ANY angle in the universe**, we place a circle of **radius $1$** (called the **unit circle**) at the origin $(0, 0)$. Start at $(1, 0)$ and rotate counterclockwise by angle $\theta$. Wherever you land on the circle:
- Your **$x$-coordinate** is $\cos \theta$!
- Your **$y$-coordinate** is $\sin \theta$!

Because you are always on a circle of radius $1$, Class 10's Pythagoras theorem $x^2 + y^2 = 1$ instantly becomes $\cos^2 \theta + \sin^2 \theta = 1$ for **every** real angle $\theta$, and both coordinates always stay trapped inside $[-1, 1]$!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Unit Circle and ASTC Quadrant Sign Rule" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ak-u14t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="ab-u14t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="238" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Unit Circle (r = 1): P(cos θ, sin θ) &amp; ASTC Quadrant Signs</text>

  <!-- Left: Unit Circle -->
  <line x1="45" y1="130" x2="295" y2="130" stroke="currentColor" stroke-width="1.4" marker-end="url(#ak-u14t1)"/>
  <line x1="170" y1="226" x2="170" y2="42" stroke="currentColor" stroke-width="1.4" marker-end="url(#ak-u14t1)"/>
  <circle cx="170" cy="130" r="74" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.8"/>
  <!-- Point P at ~40 deg -->
  <line x1="170" y1="130" x2="226" y2="82" stroke="#DC2626" stroke-width="2"/>
  <line x1="226" y1="82" x2="226" y2="130" stroke="#0F9D58" stroke-width="1.6" stroke-dasharray="4,2"/>
  <line x1="170" y1="130" x2="226" y2="130" stroke="#B8860B" stroke-width="2"/>
  <circle cx="226" cy="82" r="4" fill="#DC2626"/>
  <path d="M 194 130 A 24 24 0 0 0 188 114" fill="none" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u14t1)"/>
  <text x="200" y="120" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">θ</text>
  <text x="234" y="78" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">P(cos θ, sin θ)</text>
  <text x="198" y="143" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#B8860B">cos θ</text>
  <text x="232" y="110" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">sin θ</text>
  <text x="252" y="126" font-family="system-ui,sans-serif" font-size="9" fill="#64748B">(1, 0) · 0</text>
  <text x="174" y="51" font-family="system-ui,sans-serif" font-size="9" fill="#64748B">(0, 1) · π/2</text>
  <text x="90" y="126" font-family="system-ui,sans-serif" font-size="9" text-anchor="end" fill="#64748B">(−1, 0) · π</text>
  <text x="174" y="216" font-family="system-ui,sans-serif" font-size="9" fill="#64748B">(0, −1) · 3π/2</text>

  <!-- Right: ASTC Quadrants -->
  <rect x="348" y="50" width="128" height="82" rx="6" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.3"/>
  <rect x="480" y="50" width="128" height="82" rx="6" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.3"/>
  <rect x="348" y="136" width="128" height="82" rx="6" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.3"/>
  <rect x="480" y="136" width="128" height="82" rx="6" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1.3"/>

  <text x="412" y="75" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Q II (90°–180°)</text>
  <text x="412" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">S (sin, cosec +)</text>
  <text x="412" y="114" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">π − θ, π/2 + θ</text>

  <text x="544" y="75" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Q I (0°–90°)</text>
  <text x="544" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">A (All +)</text>
  <text x="544" y="114" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">θ, π/2 − θ</text>

  <text x="412" y="161" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Q III (180°–270°)</text>
  <text x="412" y="182" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">T (tan, cot +)</text>
  <text x="412" y="200" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">π + θ, 3π/2 − θ</text>

  <text x="544" y="161" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">Q IV (270°–360°)</text>
  <text x="544" y="182" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">C (cos, sec +)</text>
  <text x="544" y="200" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">2π − θ, −θ, 3π/2 + θ</text>

  <text x="478" y="234" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Memory aid: "Add Sugar To Coffee" (Q1 → Q2 → Q3 → Q4)</text>
</svg>

1. **Radian Measure (The Natural Angle Unit of JEE & Calculus):**
   - One **radian** ($1\text{ rad}$) is the angle at the center of a circle whose arc length $l$ equals its radius $r$: $\theta = \frac{l}{r}$.
   - A full circle has circumference $2\pi r$, so $360^\circ = 2\pi\text{ rad}$, and hence **$180^\circ = \pi\text{ rad}$**.
   - Key conversions to remember instantly:
     - $30^\circ = \frac{\pi}{6}$, $45^\circ = \frac{\pi}{4}$, $60^\circ = \frac{\pi}{3}$, $90^\circ = \frac{\pi}{2}$, $120^\circ = \frac{2\pi}{3}$, $135^\circ = \frac{3\pi}{4}$, $150^\circ = \frac{5\pi}{6}$, $180^\circ = \pi$, $270^\circ = \frac{3\pi}{2}$, $360^\circ = 2\pi$.
   - Approximate value: $1\text{ rad} \approx 57.3^\circ$ (so $1\text{ rad} > 1^\circ$!).

2. **All Six Trigonometric Functions — Domains, Ranges & Periods:**
   - **$\sin x$:** Domain $\mathbb{R}$, Range $[-1, 1]$, Period $2\pi$. Odd function: $\sin(-x) = -\sin x$.
   - **$\cos x$:** Domain $\mathbb{R}$, Range $[-1, 1]$, Period $2\pi$. Even function: $\cos(-x) = \cos x$.
   - **$\tan x = \frac{\sin x}{\cos x}$:** Domain $\mathbb{R} - \left\{(2n + 1)\frac{\pi}{2} : n \in \mathbb{Z}\right\}$, Range $\mathbb{R}$, Period $\pi$. Odd: $\tan(-x) = -\tan x$.
   - **$\cot x = \frac{\cos x}{\sin x}$:** Domain $\mathbb{R} - \{n\pi : n \in \mathbb{Z}\}$, Range $\mathbb{R}$, Period $\pi$. Odd: $\cot(-x) = -\cot x$.
   - **$\sec x = \frac{1}{\cos x}$:** Domain $\mathbb{R} - \left\{(2n + 1)\frac{\pi}{2}\right\}$, Range $(-\infty, -1] \cup [1, \infty)$, Period $2\pi$. Even: $\sec(-x) = \sec x$.
   - **$\operatorname{cosec} x = \frac{1}{\sin x}$:** Domain $\mathbb{R} - \{n\pi\}$, Range $(-\infty, -1] \cup [1, \infty)$, Period $2\pi$. Odd: $\operatorname{cosec}(-x) = -\operatorname{cosec} x$.

3. **Three Class 10 Pythagorean Identities (Valid Everywhere Defined!):**
   - $\sin^2 \theta + \cos^2 \theta = 1$ (always true for all $\theta \in \mathbb{R}$)
   - $1 + \tan^2 \theta = \sec^2 \theta \iff (\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1$ (for $\cos\theta \neq 0$)
   - $1 + \cot^2 \theta = \operatorname{cosec}^2 \theta \iff (\operatorname{cosec}\theta + \cot\theta)(\operatorname{cosec}\theta - \cot\theta) = 1$ (for $\sin\theta \neq 0$)

4. **The Universal 2-Step Allied Angle Rule (Works for ANY $n\frac{\pi}{2} \pm \theta$!):**
   - Treat $\theta$ as a tiny acute angle ($0 < \theta < 90^\circ$) to decide the sign—the formula stays algebraically valid for ALL $\theta$!
   - **Step A (Does the function change?):**
     - Horizontal axis multiples ($n\pi \pm \theta$, i.e., $180^\circ \pm \theta,\ 360^\circ \pm \theta,\ -\theta$): **NO change** ($\sin \to \sin,\ \cos \to \cos,\ \tan \to \tan$).
     - Vertical axis odd multiples ($(2n+1)\frac{\pi}{2} \pm \theta$, i.e., $90^\circ \pm \theta,\ 270^\circ \pm \theta$): **CO-FUNCTION change** ($\sin \leftrightarrow \cos,\ \tan \leftrightarrow \cot,\ \sec \leftrightarrow \operatorname{cosec}$).
   - **Step B (What is the sign?):**
     - Look at which quadrant the **original** angle sits in, and check the **ASTC** sign of the **ORIGINAL** function (NOT the new one!).
     - Example: $\cos\left(\frac{\pi}{2} + \theta\right)$ $\to$ vertical axis ($\cos \to \sin$); Q II where original $\cos$ is **negative** $\implies -\sin\theta$!

5. **Two High-Power Symmetric Identities Used Constantly in JEE:**
   - $\sin^4 \theta + \cos^4 \theta = (\sin^2 \theta + \cos^2 \theta)^2 - 2\sin^2 \theta \cos^2 \theta = 1 - 2\sin^2 \theta \cos^2 \theta = 1 - \frac{1}{2}\sin^2 2\theta$.
   - $\sin^6 \theta + \cos^6 \theta = (\sin^2 \theta + \cos^2 \theta)^3 - 3\sin^2 \theta \cos^2 \theta(\sin^2 \theta + \cos^2 \theta) = 1 - 3\sin^2 \theta \cos^2 \theta = 1 - \frac{3}{4}\sin^2 2\theta$.

#### Formulas, Symbols & Conditions
- Arc length relation ($\theta$ strictly in **radians**!):
$$\theta = \frac{l}{r}$$
- $l$: Arc length; $r$: Radius of circle ($r > 0$); $\theta$: Central angle in radians.
- Degree–radian conversion:
$$\text{Radians} = \text{Degrees} \times \frac{\pi}{180^\circ}, \qquad \text{Degrees} = \text{Radians} \times \frac{180^\circ}{\pi}$$
- Reciprocal power trick: if $\sec\theta + \tan\theta = p$ ($p \neq 0$), then $\sec\theta - \tan\theta = \frac{1}{p}$, so:
$$\sec\theta = \frac{1}{2}\left(p + \frac{1}{p}\right), \qquad \tan\theta = \frac{1}{2}\left(p - \frac{1}{p}\right)$$
- Period of $\sin(kx), \cos(kx)$ is $\frac{2\pi}{|k|}$; period of $\tan(kx), \cot(kx)$ is $\frac{\pi}{|k|}$ ($k \neq 0$).
- Fourth and sixth power identities:
$$\sin^4\theta + \cos^4\theta = 1 - 2\sin^2\theta\cos^2\theta, \qquad \sin^6\theta + \cos^6\theta = 1 - 3\sin^2\theta\cos^2\theta$$

#### Common Mistakes & Traps
- **Trap 1 (Checking ASTC on the NEW function instead of the ORIGINAL):** For $\sin(90^\circ + \theta)$, $\cos$ is negative in Q II, so students wrongly write $-\cos\theta$! **Check the ORIGINAL function ($\sin$)**, which is POSITIVE in Q II $\implies +\cos\theta$!
- **Trap 2 (Thinking $\sin 2 > \sin 2^\circ$ is wrong):** A bare number like "$2$" or "$5$" inside $\sin(5)$ ALWAYS means **$5$ radians** ($\approx 286.5^\circ$, Q IV, negative!), NOT $5^\circ$!
- **Trap 3 (Forgetting square-root sign in quadrants):** If $\sin\theta = -\frac{3}{5}$ in Q III, $\cos\theta = -\sqrt{1 - \frac{9}{25}} = -\frac{4}{5}$, NOT $+\frac{4}{5}$!
- **Trap 4 (Even powers erase minus signs):** $\sin^4(\frac{7\pi}{2} - \theta) = (-\cos\theta)^4 = +\cos^4\theta$. Don't carry minus signs out of even powers!

#### JEE Main Speed Shortcuts
- **Modulo $2\pi$ reduction:** Drop any whole multiple of $2\pi$ (or $360^\circ$) immediately! Example: $\sin(11\pi + \theta) = \sin(\pi + \theta) = -\sin\theta$ and $\sin\left(\frac{7\pi}{2} - \theta\right) = \sin\left(\frac{3\pi}{2} - \theta\right) = -\cos\theta$.
- **$\sin^4 + \cos^4$ and $\sin^6 + \cos^6$ combo:** Remember $3(\sin^4\theta + \cos^4\theta) - 2(\sin^6\theta + \cos^6\theta) = 3(1-2s^2c^2) - 2(1-3s^2c^2) = 1$ (constant, independent of $\theta$!).
- **Quadrant sanity check for $\sin x$ vs $\cos x$:** At $\frac{\pi}{4} = 45^\circ$, $\sin x = \cos x$. Between $45^\circ$ and $225^\circ$, **$\sin x > \cos x$** (so $\cos x - \sin x < 0$!).

---

### Solved Examples (Topic 14.1)

#### Example 1 (Basic Foundation)
**Question:** Convert $135^\circ$ and $210^\circ$ into radians, and evaluate $\sin 135^\circ + \cos 210^\circ$.
**Solution:**
- Step 1: $135^\circ = 135 \times \frac{\pi}{180} = \frac{3\pi}{4}$, and $210^\circ = 210 \times \frac{\pi}{180} = \frac{7\pi}{6}$.
- Step 2: $\sin 135^\circ = \sin(180^\circ - 45^\circ) = +\sin 45^\circ = \frac{1}{\sqrt{2}}$ (Q II, $\sin > 0$).
- Step 3: $\cos 210^\circ = \cos(180^\circ + 30^\circ) = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$ (Q III, $\cos < 0$).
- Step 4: Sum $= \frac{1}{\sqrt{2}} - \frac{\sqrt{3}}{2} = \frac{\sqrt{2} - \sqrt{3}}{2}$.

#### Example 2 (Basic Foundation)
**Question:** If $\tan \theta = -\frac{5}{12}$ and $\theta$ lies in the fourth quadrant, find $\sin \theta$ and $\sec \theta$.
**Solution:**
- Step 1: Ignore the sign first: right triangle with opposite $= 5$, adjacent $= 12 \implies$ hypotenuse $= \sqrt{25 + 144} = 13$.
- Step 2: In Q IV, $\sin < 0$ and $\cos, \sec > 0$.
- Step 3: Therefore $\sin\theta = -\frac{5}{13}$ and $\sec\theta = +\frac{13}{12}$.

#### Example 3 (Application)
**Question:** If $\sec\theta + \tan\theta = 3$, find $\sin\theta$ and $\cos\theta$.
**Solution:**
- Step 1: Use $(\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1 \implies \sec\theta - \tan\theta = \frac{1}{3}$.
- Step 2: Add both equations: $2\sec\theta = 3 + \frac{1}{3} = \frac{10}{3} \implies \sec\theta = \frac{5}{3} \implies \cos\theta = \frac{3}{5}$.
- Step 3: Subtract second from first: $2\tan\theta = 3 - \frac{1}{3} = \frac{8}{3} \implies \tan\theta = \frac{4}{3}$.
- Step 4: $\sin\theta = \tan\theta \cdot \cos\theta = \frac{4}{3} \cdot \frac{3}{5} = \frac{4}{5}$.

#### Example 4 (Application)
**Question:** Simplify $\frac{\sin(\pi + x)\cos\left(\frac{\pi}{2} + x\right)\tan\left(\frac{3\pi}{2} - x\right)}{\cos(2\pi - x)\sin\left(\frac{3\pi}{2} + x\right)\cot(\pi - x)}$.
**Solution:**
- Step 1: Numerator factors: $\sin(\pi + x) = -\sin x$; $\cos(\frac{\pi}{2} + x) = -\sin x$; $\tan(\frac{3\pi}{2} - x) = +\cot x$. Product $= +\sin^2 x \cot x = \sin x \cos x$.
- Step 2: Denominator factors: $\cos(2\pi - x) = +\cos x$; $\sin(\frac{3\pi}{2} + x) = -\cos x$; $\cot(\pi - x) = -\cot x$. Product $= +\cos^2 x \cot x = \frac{\cos^3 x}{\sin x}$.
- Step 3: Divide: $\frac{\sin x \cos x}{\cos^3 x / \sin x} = \frac{\sin^2 x}{\cos^2 x} = \tan^2 x$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the exact value of $\cos^2 10^\circ + \cos^2 20^\circ + \cos^2 30^\circ + \dots + \cos^2 80^\circ + \cos^2 90^\circ$.
**Solution:**
- Step 1: Pair complementary angles! Notice $\cos(90^\circ - \theta) = \sin\theta$, so $\cos^2\theta + \cos^2(90^\circ - \theta) = \cos^2\theta + \sin^2\theta = 1$!
- Step 2: Form pairs: $(10^\circ, 80^\circ),\ (20^\circ, 70^\circ),\ (30^\circ, 60^\circ),\ (40^\circ, 50^\circ)$ — that gives **$4$ pairs**, each summing to $1$.
- Step 3: Leftover term is $\cos^2 90^\circ = 0$.
- Step 4: Total sum $= 4(1) + 0 = 4$.

---

### Try These (Topic 14.1)

1. **[Conceptual]** The radian measure of $240^\circ$ is:
a) $\frac{2\pi}{3}$
b) $\frac{4\pi}{3}$
c) $\frac{5\pi}{6}$
d) $\frac{5\pi}{3}$

2. **[Conceptual]** The value of $\sin\left(-\frac{11\pi}{3}\right)$ is:
a) $-\frac{\sqrt{3}}{2}$
b) $\frac{\sqrt{3}}{2}$
c) $\frac{1}{2}$
d) $-\frac{1}{2}$

3. **[Conceptual]** If $\cos\theta = -\frac{1}{2}$ and $\theta$ lies in the third quadrant, then $\tan\theta$ equals:
a) $-\sqrt{3}$
b) $\sqrt{3}$
c) $\frac{1}{\sqrt{3}}$
d) $-\frac{1}{\sqrt{3}}$

4. **[Conceptual]** Which of the following values is **positive**?
a) $\cos 2$
b) $\sin 4$
c) $\tan 4$
d) $\sin 5$

5. **[Conceptual]** The expression $3(\sin^4 x + \cos^4 x) - 2(\sin^6 x + \cos^6 x)$ equals:
a) $0$
b) $1$
c) $-1$
d) $2$

6. **[Conceptual]** If $\operatorname{cosec}\theta - \cot\theta = \frac{1}{5}$, then $\operatorname{cosec}\theta + \cot\theta$ equals:
a) $\frac{1}{5}$
b) $-5$
c) $5$
d) $\frac{26}{5}$

7. **[Conceptual]** The value of $\cos 1^\circ \cos 2^\circ \cos 3^\circ \cdots \cos 180^\circ$ is:
a) $1$
b) $-1$
c) $0$
d) $\frac{1}{2}$

8. **[Conceptual]** The range of $f(x) = 3\sin^2 x + 4\cos^2 x$ for $x \in \mathbb{R}$ is:
a) $[0, 7]$
b) $[3, 4]$
c) $[1, 4]$
d) $[-3, 4]$

9. **[Conceptual]** In a circle of radius $14\text{ cm}$, an arc subtends an angle of $45^\circ$ at the center. The length of the arc (using $\pi = \frac{22}{7}$) is:
a) $11\text{ cm}$
b) $22\text{ cm}$
c) $7\text{ cm}$
d) $14\text{ cm}$

10. **[Conceptual]** The fundamental period of $f(x) = \tan(3x - 2)$ is:
a) $2\pi$
b) $\frac{2\pi}{3}$
c) $\pi$
d) $\frac{\pi}{3}$

11. **[JEE Main 2024 Apr — 08 Apr Shift 1]** If $\sin x = -\frac{3}{5}$, where $\pi < x < \frac{3\pi}{2}$, then $80(\tan^2 x - \cos x)$ is equal to:
a) $108$
b) $109$
c) $18$
d) $19$

12. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Let $\alpha$ and $\beta$ respectively be the maximum and the minimum values of the function $f(\theta) = 4\left(\sin^4\left(\frac{7\pi}{2} - \theta\right) + \sin^4(11\pi + \theta)\right) - 2\left(\sin^6\left(\frac{3\pi}{2} - \theta\right) + \sin^6(9\pi - \theta)\right)$, $\theta \in \mathbb{R}$. Then $\alpha + 2\beta$ is equal to:
a) $4$
b) $6$
c) $5$
d) $3$

13. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Let $\frac{\pi}{2} < \theta < \pi$ and $\cot\theta = -\frac{1}{2\sqrt{2}}$. Then the value of $\sin\left(\frac{15\theta}{2}\right)(\cos 8\theta + \sin 8\theta) + \cos\left(\frac{15\theta}{2}\right)(\cos 8\theta - \sin 8\theta)$ is equal to:
a) $-\frac{\sqrt{2}}{\sqrt{3}}$
b) $\frac{\sqrt{2} - 1}{\sqrt{3}}$
c) $\frac{\sqrt{2}}{\sqrt{3}}$
d) $\frac{1 - \sqrt{2}}{\sqrt{3}}$

14. **[JEE Main 2025 Jan]** If $\sin x + \sin^2 x = 1$, $x \in (0, \pi)$, then $(\cos^{12} x + \tan^{12} x) + 3(\cos^{10} x + \tan^{10} x + \cos^8 x + \tan^8 x) + (\cos^6 x + \tan^6 x)$ is equal to:
a) $4$
b) $1$
c) $3$
d) $2$

15. **[JEE Main 2021 Jul — 27 Jul Shift 1]** If $\sin\theta + \cos\theta = \frac{1}{2}$, then $16(\sin 2\theta + \cos 4\theta + \sin 6\theta)$ is equal to:
a) $23$
b) $-27$
c) $-23$
d) $27$

### Answer Key (Topic 14.1)

1. b
2. b
3. b
4. c
5. b
6. c
7. c
8. b
9. a
10. d
11. b
12. c
13. d
14. d
15. c

### Step-by-Step Solutions (Topic 14.1)

1. **b:** $240^\circ \times \frac{\pi}{180^\circ} = \frac{4\pi}{3}$.
2. **b:** $\sin\left(-\frac{11\pi}{3}\right) = -\sin\left(4\pi - \frac{\pi}{3}\right) = -\left(-\sin\frac{\pi}{3}\right) = +\frac{\sqrt{3}}{2}$.
3. **b:** In Q III, $\sin < 0$, so $\sin\theta = -\frac{\sqrt{3}}{2}$. Hence $\tan\theta = \frac{-\sqrt{3}/2}{-1/2} = +\sqrt{3}$.
4. **c:** Recall $\frac{\pi}{2} \approx 1.57,\ \pi \approx 3.14,\ \frac{3\pi}{2} \approx 4.71,\ 2\pi \approx 6.28$. So $4\text{ rad} \in (\pi, \frac{3\pi}{2})$ (Q III), where **$\tan 4 > 0$**! Meanwhile $2 \in$ Q II ($\cos 2 < 0$), $4 \in$ Q III ($\sin 4 < 0$), and $5 \in$ Q IV ($\sin 5 < 0$).
5. **b:** $3(1 - 2s^2c^2) - 2(1 - 3s^2c^2) = 3 - 6s^2c^2 - 2 + 6s^2c^2 = 1$.
6. **c:** $(\operatorname{cosec}\theta + \cot\theta)(\operatorname{cosec}\theta - \cot\theta) = 1 \implies \operatorname{cosec}\theta + \cot\theta = 5$.
7. **c:** The product includes $\cos 90^\circ = 0$, making the entire product $0$.
8. **b:** Rewrite $3\sin^2 x + 4\cos^2 x = 3(\sin^2 x + \cos^2 x) + \cos^2 x = 3 + \cos^2 x$. Since $0 \le \cos^2 x \le 1$, range is $[3, 4]$.
9. **a:** Convert $45^\circ = \frac{\pi}{4}\text{ rad}$. Then $l = r\theta = 14 \times \frac{22/7}{4} = 11\text{ cm}$.
10. **d:** Period of $\tan(kx + c)$ is $\frac{\pi}{|k|} = \frac{\pi}{3}$.
11. **b:** In Q III, $\sin x = -\frac{3}{5} \implies \cos x = -\frac{4}{5}$ and $\tan x = \frac{3}{4}$. Then $80(\tan^2 x - \cos x) = 80\left(\frac{9}{16} + \frac{4}{5}\right) = 45 + 64 = 109$.
12. **c:** Reduce allied angles: $\sin(\frac{7\pi}{2}-\theta) = -\cos\theta$, $\sin(11\pi+\theta) = -\sin\theta$, $\sin(\frac{3\pi}{2}-\theta) = -\cos\theta$, $\sin(9\pi-\theta) = \sin\theta$. Even powers remove minus signs: $f(\theta) = 4(\cos^4\theta + \sin^4\theta) - 2(\cos^6\theta + \sin^6\theta) = 4(1 - 2s^2c^2) - 2(1 - 3s^2c^2) = 2 - 2s^2c^2 = 2 - \frac{\sin^2 2\theta}{2}$. Since $0 \le \sin^2 2\theta \le 1$: $\alpha = 2$, $\beta = \frac{3}{2}$, so $\alpha + 2\beta = 2 + 3 = 5$.
13. **d:** Regroup terms: $\left(\cos\frac{15\theta}{2}\cos 8\theta + \sin\frac{15\theta}{2}\sin 8\theta\right) + \left(\sin\frac{15\theta}{2}\cos 8\theta - \cos\frac{15\theta}{2}\sin 8\theta\right) = \cos\left(8\theta - \frac{15\theta}{2}\right) + \sin\left(\frac{15\theta}{2} - 8\theta\right) = \cos\frac{\theta}{2} - \sin\frac{\theta}{2}$. Since $\theta \in (\frac{\pi}{2}, \pi)$, we have $\frac{\theta}{2} \in (\frac{\pi}{4}, \frac{\pi}{2})$, so $\sin\frac{\theta}{2} > \cos\frac{\theta}{2}$ (expression is **negative**). Also $\cot\theta = -\frac{1}{2\sqrt{2}}$ in Q II gives $\sin\theta = \frac{2\sqrt{2}}{3}$. Now $\left(\cos\frac{\theta}{2} - \sin\frac{\theta}{2}\right)^2 = 1 - \sin\theta = 1 - \frac{2\sqrt{2}}{3} = \frac{3 - 2\sqrt{2}}{3} = \frac{(\sqrt{2} - 1)^2}{3}$. Taking the negative root gives $\frac{1 - \sqrt{2}}{\sqrt{3}}$.
14. **d:** $\sin x + \sin^2 x = 1 \implies \sin x = 1 - \sin^2 x = \cos^2 x$. Also $\tan x = \frac{\sin x}{\cos x} = \frac{\cos^2 x}{\cos x} = \cos x$. So $\tan^{2k} x = \cos^{2k} x = \sin^k x$. The expression equals $2(\cos^{12}x + 3\cos^{10}x + 3\cos^8 x + \cos^6 x) = 2(\sin^6 x + 3\sin^5 x + 3\sin^4 x + \sin^3 x) = 2\sin^3 x(\sin x + 1)^3 = 2(\sin^2 x + \sin x)^3 = 2(1)^3 = 2$.
15. **c:** Squaring $\sin\theta + \cos\theta = \frac{1}{2}$ gives $1 + \sin 2\theta = \frac{1}{4} \implies \sin 2\theta = -\frac{3}{4}$. Then $\cos 4\theta = 1 - 2\sin^2 2\theta = 1 - 2\left(\frac{9}{16}\right) = -\frac{1}{8}$, and $\sin 6\theta = 3\sin 2\theta - 4\sin^3 2\theta = \sin 2\theta(3 - 4\sin^2 2\theta) = \left(-\frac{3}{4}\right)\left(3 - \frac{9}{4}\right) = -\frac{9}{16}$. Hence $16\left(-\frac{3}{4} - \frac{1}{8} - \frac{9}{16}\right) = -12 - 2 - 9 = -23$.

---

## Topic 14.2: Compound Angles, Transformation Formulas and Multiple / Sub-Multiple Angles

### Full Detailed Explanation

#### Everyday Intuition
In Class 10, students often make the mistake of thinking $\sin(30^\circ + 60^\circ) = \sin 30^\circ + \sin 60^\circ$! Test it right away: $\sin 90^\circ = 1$, while $\sin 30^\circ + \sin 60^\circ = \frac{1}{2} + \frac{\sqrt{3}}{2} \approx 1.366 \neq 1$!

Why? Because rotating a clock hand by angle $A$ and then by another angle $B$ does **not** just add the old $x$ and $y$ coordinates—it tilts the whole triangle! Every single formula in Class 11/12 Trigonometry—double angles ($2A$), half angles ($A/2$), triple angles ($3A$), and sum-to-product—grows directly out of just **two parent formulas**: $\sin(A + B)$ and $\cos(A + B)$!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Trigonometric Formula Family Tree from Compound Angles" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ad-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="203" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">How Every Formula Grows from sin(A ± B) &amp; cos(A ± B)</text>

  <!-- Root -->
  <rect x="185" y="42" width="270" height="44" rx="8" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.8"/>
  <text x="320" y="61" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">Parent Compound Formulas</text>
  <text x="320" y="77" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">sin(A ± B) and cos(A ± B)</text>

  <!-- Arrows down -->
  <line x1="230" y1="86" x2="115" y2="122" stroke="#2563EB" stroke-width="1.6" marker-end="url(#ab-u14t2)"/>
  <line x1="320" y1="86" x2="320" y2="122" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u14t2)"/>
  <line x1="410" y1="86" x2="525" y2="122" stroke="#B8860B" stroke-width="1.6" marker-end="url(#ad-u14t2)"/>
  <text x="150" y="102" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#2563EB">Put B = A</text>
  <text x="358" y="106" font-family="system-ui,sans-serif" font-size="9" fill="#0F9D58">Add / Subtract</text>
  <text x="490" y="102" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#B8860B">Divide sin ÷ cos</text>

  <!-- Child 1 -->
  <rect x="24" y="126" width="182" height="62" rx="7" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.5"/>
  <text x="115" y="146" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Multiple &amp; Half Angles</text>
  <text x="115" y="162" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">sin 2A, cos 2A, sin 3A, cos 3A</text>
  <text x="115" y="177" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">1 ± cos 2A = 2cos²A / 2sin²A</text>

  <!-- Child 2 -->
  <rect x="229" y="126" width="182" height="62" rx="7" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="320" y="146" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Product ↔ Sum (C–D)</text>
  <text x="320" y="162" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">2sin A cos B, 2cos A cos B</text>
  <text x="320" y="177" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">sin C ± sin D, cos C ± cos D</text>

  <!-- Child 3 -->
  <rect x="434" y="126" width="182" height="62" rx="7" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.5"/>
  <text x="525" y="146" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Tangent Formulas</text>
  <text x="525" y="162" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">tan(A ± B), tan 2A, tan 3A</text>
  <text x="525" y="177" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">tan(π/4 ± A) = (1 ± tan A)/(1 ∓ tan A)</text>
</svg>

1. **Compound Angle Formulas (Memorize Signs Carefully!):**
   - $\sin(A + B) = \sin A \cos B + \cos A \sin B$ *(same sign, mixed pair)*
   - $\sin(A - B) = \sin A \cos B - \cos A \sin B$
   - $\cos(A + B) = \cos A \cos B - \sin A \sin B$ *(opposite sign, same pair!)*
   - $\cos(A - B) = \cos A \cos B + \sin A \sin B$
   - $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A \tan B}$, $\qquad \tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A \tan B}$
   - $\cot(A + B) = \frac{\cot A \cot B - 1}{\cot B + \cot A}$, $\qquad \cot(A - B) = \frac{\cot A \cot B + 1}{\cot B - \cot A}$
   - **Golden difference-of-squares identities (huge JEE favorites!):**
     - $\sin(A + B)\sin(A - B) = \sin^2 A - \sin^2 B = \cos^2 B - \cos^2 A$
     - $\cos(A + B)\cos(A - B) = \cos^2 A - \sin^2 B = \cos^2 B - \sin^2 A$

2. **Double-Angle & Power-Reduction Formulas (Put $B = A$!):**
   - $\sin 2A = 2\sin A \cos A = \frac{2\tan A}{1 + \tan^2 A}$
   - $\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A = \frac{1 - \tan^2 A}{1 + \tan^2 A}$
   - $\tan 2A = \frac{2\tan A}{1 - \tan^2 A}$
   - **Rearrange $\cos 2A$ to get Power-Reduction (used in Calculus every single day!):**
     - $1 + \cos 2A = 2\cos^2 A \implies \cos^2 A = \frac{1 + \cos 2A}{2}$
     - $1 - \cos 2A = 2\sin^2 A \implies \sin^2 A = \frac{1 - \cos 2A}{2}$
     - $\frac{1 - \cos 2A}{1 + \cos 2A} = \tan^2 A$
   - **Half-Angle (Sub-Multiple) Version:** Simply replace $2A$ by $\theta$ and $A$ by $\frac{\theta}{2}$ (e.g., $\sin\theta = \frac{2\tan(\theta/2)}{1 + \tan^2(\theta/2)}$, $\cos\theta = \frac{1 - \tan^2(\theta/2)}{1 + \tan^2(\theta/2)}$).

3. **Triple-Angle Formulas ($3A = 2A + A$):**
   - $\sin 3A = 3\sin A - 4\sin^3 A$ *(remember: "34")*
   - $\cos 3A = 4\cos^3 A - 3\cos A$ *(remember: "43")*
   - $\tan 3A = \frac{3\tan A - \tan^3 A}{1 - 3\tan^2 A}$

4. **Product-to-Sum (Adding/Subtracting Compound Formulas):**
   - $2\sin A \cos B = \sin(A + B) + \sin(A - B)$
   - $2\cos A \sin B = \sin(A + B) - \sin(A - B)$
   - $2\cos A \cos B = \cos(A + B) + \cos(A - B)$
   - $2\sin A \sin B = \cos(A - B) - \cos(A + B)$ *(watch the order: $A - B$ FIRST!)*

5. **Sum-to-Product ($C\text{–}D$ Formulas — set $C = A + B,\ D = A - B$):**
   - $\sin C + \sin D = 2\sin\frac{C + D}{2}\cos\frac{C - D}{2}$
   - $\sin C - \sin D = 2\cos\frac{C + D}{2}\sin\frac{C - D}{2}$
   - $\cos C + \cos D = 2\cos\frac{C + D}{2}\cos\frac{C - D}{2}$
   - $\cos C - \cos D = 2\sin\frac{C + D}{2}\sin\frac{D - C}{2} = -2\sin\frac{C + D}{2}\sin\frac{C - D}{2}$ *(minus sign trap!)*

#### Formulas, Symbols & Conditions
- Tangent quarter-turn shortcut:
$$\tan\left(\frac{\pi}{4} + A\right) = \frac{1 + \tan A}{1 - \tan A}, \qquad \tan\left(\frac{\pi}{4} - A\right) = \frac{1 - \tan A}{1 + \tan A}$$
- Valid whenever denominators are non-zero (e.g., $\tan A \neq \pm 1$).
- Triple product identities (tested over and over in JEE!):
$$\sin\theta \sin(60^\circ - \theta) \sin(60^\circ + \theta) = \frac{1}{4}\sin 3\theta$$
$$\cos\theta \cos(60^\circ - \theta) \cos(60^\circ + \theta) = \frac{1}{4}\cos 3\theta$$
$$\tan\theta \tan(60^\circ - \theta) \tan(60^\circ + \theta) = \tan 3\theta$$
- Half-angle tangent substitution ($t = \tan\frac{\theta}{2}$, valid when $\theta \neq (2n + 1)\pi$):
$$\sin\theta = \frac{2t}{1 + t^2}, \qquad \cos\theta = \frac{1 - t^2}{1 + t^2}, \qquad \tan\theta = \frac{2t}{1 - t^2}$$

#### Common Mistakes & Traps
- **Trap 1 (Sign error in $\cos C - \cos D$):** $\cos C - \cos D = -2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$ (or $+2\sin\frac{C+D}{2}\sin\frac{D-C}{2}$). Forgetting the minus sign flips the entire answer!
- **Trap 2 (Writing $\cos^2 A - \cos^2 B$ as $\sin(A+B)\sin(A-B)$):** Wrong sign! $\sin(A+B)\sin(A-B) = \sin^2 A - \sin^2 B = \cos^2 B - \cos^2 A$.
- **Trap 3 (Mixing up $\sin 3A$ and $\cos 3A$):** Use the word **S-34** ($\sin 3A = 3s - 4s^3$) and **C-43** ($\cos 3A = 4c^3 - 3c$).
- **Trap 4 ($\sqrt{1 + \sin 2\theta} = |\sin\theta + \cos\theta|$):** Never drop the absolute value! Check the quadrant to decide whether $\sin\theta + \cos\theta$ is positive or negative.

#### JEE Main Speed Shortcuts
- **Angle-plugging test:** To verify a trigonometric identity MCQ, plug in a clean angle like $\theta = 0^\circ$, $30^\circ$, or $45^\circ$ (avoiding zero denominators). Options disagree immediately!
- **$\sqrt{3}$ recognition trick:** Whenever you see $\sqrt{3}\cos\theta \pm \sin\theta$ or $\cos\theta \pm \sqrt{3}\sin\theta$, immediately divide and multiply by **$2$** because $\frac{\sqrt{3}}{2} = \cos 30^\circ = \sin 60^\circ$ and $\frac{1}{2} = \sin 30^\circ = \cos 60^\circ$!
- **$\tan(A + B)$ check with $A = B = 45^\circ$:** For $x$-dependent identity questions like $A + B = C$, plug in a clean number like $x = 1$ (valid positive value) to verify immediately!

---

### Solved Examples (Topic 14.2)

#### Example 1 (Basic Foundation)
**Question:** Find the exact values of $\sin 75^\circ$ and $\cos 15^\circ$.
**Solution:**
- Step 1: Write $75^\circ = 45^\circ + 30^\circ$.
- Step 2: $\sin 75^\circ = \sin 45^\circ \cos 30^\circ + \cos 45^\circ \sin 30^\circ = \frac{1}{\sqrt{2}}\cdot\frac{\sqrt{3}}{2} + \frac{1}{\sqrt{2}}\cdot\frac{1}{2} = \frac{\sqrt{3} + 1}{2\sqrt{2}}$.
- Step 3: Since $15^\circ = 90^\circ - 75^\circ$, $\cos 15^\circ = \sin 75^\circ = \frac{\sqrt{3} + 1}{2\sqrt{2}}$. (And $\sin 15^\circ = \cos 75^\circ = \frac{\sqrt{3} - 1}{2\sqrt{2}}$.)

#### Example 2 (Basic Foundation)
**Question:** If $\tan A = \frac{1}{2}$ and $\tan B = \frac{1}{3}$ (with $A, B$ acute), find $A + B$.
**Solution:**
- Step 1: $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A \tan B} = \frac{\frac{1}{2} + \frac{1}{3}}{1 - \frac{1}{2}\cdot\frac{1}{3}} = \frac{5/6}{5/6} = 1$.
- Step 2: Since $A, B \in (0, \frac{\pi}{2})$, $A + B \in (0, \pi)$, so $A + B = \frac{\pi}{4} = 45^\circ$.

#### Example 3 (Application)
**Question:** Evaluate $\sin 20^\circ \sin 40^\circ \sin 60^\circ \sin 80^\circ$.
**Solution:**
- Step 1: Pull out $\sin 60^\circ = \frac{\sqrt{3}}{2}$.
- Step 2: Notice $40^\circ = 60^\circ - 20^\circ$ and $80^\circ = 60^\circ + 20^\circ$.
- Step 3: Use $\sin\theta \sin(60^\circ - \theta) \sin(60^\circ + \theta) = \frac{1}{4}\sin 3\theta$ with $\theta = 20^\circ$:
  $$\sin 20^\circ \sin 40^\circ \sin 80^\circ = \frac{1}{4}\sin 60^\circ = \frac{\sqrt{3}}{8}$$
- Step 4: Multiply by $\sin 60^\circ = \frac{\sqrt{3}}{2}$: $\frac{\sqrt{3}}{2} \times \frac{\sqrt{3}}{8} = \frac{3}{16}$.

#### Example 4 (Application)
**Question:** Simplify $\frac{\sin 5x + \sin 3x}{\cos 5x + \cos 3x}$.
**Solution:**
- Step 1: Apply $C\text{–}D$ formulas: $\sin 5x + \sin 3x = 2\sin 4x \cos x$, and $\cos 5x + \cos 3x = 2\cos 4x \cos x$.
- Step 2: Cancel $2\cos x$ (where $\cos x \neq 0$): $\frac{\sin 4x}{\cos 4x} = \tan 4x$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Prove and apply $\tan\alpha + \tan(60^\circ + \alpha) + \tan(120^\circ + \alpha) = 3\tan 3\alpha$ to evaluate $\tan 20^\circ + \tan 80^\circ + \tan 140^\circ$.
**Solution:**
- Step 1: Write $\tan(120^\circ + \alpha) = -\tan(60^\circ - \alpha)$ (since $120^\circ + \alpha = 180^\circ - (60^\circ - \alpha)$).
- Step 2: Group $\tan(60^\circ + \alpha) - \tan(60^\circ - \alpha) = \frac{\sqrt{3} + t}{1 - \sqrt{3}t} - \frac{\sqrt{3} - t}{1 + \sqrt{3}t}$ (where $t = \tan\alpha$).
- Step 3: Simplify numerator: $(\sqrt{3} + t)(1 + \sqrt{3}t) - (\sqrt{3} - t)(1 - \sqrt{3}t) = (\sqrt{3} + 4t + \sqrt{3}t^2) - (\sqrt{3} - 4t + \sqrt{3}t^2) = 8t$. Denominator: $1 - 3t^2$.
- Step 4: Add $t$: $t + \frac{8t}{1 - 3t^2} = \frac{9t - 3t^3}{1 - 3t^2} = 3 \cdot \frac{3t - t^3}{1 - 3t^2} = 3\tan 3\alpha$.
- Step 5: Plug $\alpha = 20^\circ$: $\tan 20^\circ + \tan 80^\circ + \tan 140^\circ = 3\tan 60^\circ = 3\sqrt{3}$.

---

### Try These (Topic 14.2)

1. **[Conceptual]** The exact value of $\cos 75^\circ$ is:
a) $\frac{\sqrt{3} + 1}{2\sqrt{2}}$
b) $\frac{\sqrt{3} - 1}{2\sqrt{2}}$
c) $\frac{\sqrt{3}}{2}$
d) $\frac{1}{2\sqrt{2}}$

2. **[Conceptual]** If $\sin A = \frac{3}{5}$ (acute), then $\sin 2A$ equals:
a) $\frac{6}{5}$
b) $\frac{24}{25}$
c) $\frac{7}{25}$
d) $\frac{12}{25}$

3. **[Conceptual]** The value of $\tan 20^\circ \tan 40^\circ \tan 80^\circ$ is:
a) $1$
b) $\frac{1}{\sqrt{3}}$
c) $\sqrt{3}$
d) $3$

4. **[Conceptual]** The expression $\frac{1 - \cos 2x}{1 + \cos 2x}$ simplifies to:
a) $\cot^2 x$
b) $\tan^2 x$
c) $\sin^2 x$
d) $\sec^2 x$

5. **[Conceptual]** The value of $\cos 20^\circ \cos 40^\circ \cos 60^\circ \cos 80^\circ$ is:
a) $\frac{1}{8}$
b) $\frac{1}{16}$
c) $\frac{1}{4}$
d) $\frac{\sqrt{3}}{16}$

6. **[Conceptual]** The expression $\frac{\sin 7x - \sin 5x}{\cos 7x + \cos 5x}$ equals:
a) $\tan 6x$
b) $\tan x$
c) $\cot x$
d) $-\tan x$

7. **[Conceptual]** If $\tan\theta = \frac{1}{3}$, then $\cos 2\theta$ equals:
a) $\frac{3}{5}$
b) $\frac{4}{5}$
c) $\frac{9}{10}$
d) $\frac{1}{5}$

8. **[Conceptual]** The value of $\frac{\cos 11^\circ + \sin 11^\circ}{\cos 11^\circ - \sin 11^\circ}$ is:
a) $\tan 34^\circ$
b) $\tan 56^\circ$
c) $\cot 56^\circ$
d) $\tan 22^\circ$

9. **[Conceptual]** For all valid angles $A, B$, $\cos(A + B)\cos(A - B)$ equals:
a) $\cos^2 A - \cos^2 B$
b) $\cos^2 A - \sin^2 B$
c) $\sin^2 A - \sin^2 B$
d) $\sin^2 A + \sin^2 B$

10. **[Conceptual]** If $\sin x = \frac{1}{3}$, then $\sin 3x$ equals:
a) $\frac{23}{27}$
b) $\frac{25}{27}$
c) $\frac{1}{27}$
d) $\frac{19}{27}$

11. **[JEE Main 2026 Jan — 21 Jan Shift 1]** The value of $\operatorname{cosec} 10^\circ - \sqrt{3}\sec 10^\circ$ is equal to:
a) $8$
b) $6$
c) $2$
d) $4$

12. **[JEE Main 2024 Jan — 30 Jan Shift 2]** For $\alpha, \beta \in \left(0, \frac{\pi}{2}\right)$, let $3\sin(\alpha + \beta) = 2\sin(\alpha - \beta)$ and a real number $k$ be such that $\tan\alpha = k\tan\beta$. Then the value of $k$ is equal to:
a) $-\frac{2}{5}$
b) $-5$
c) $\frac{2}{5}$
d) $5$

13. **[JEE Main 2025 Jan]** The value of $(\sin 70^\circ)(\cot 10^\circ \cot 70^\circ - 1)$ is:
a) $\frac{2}{3}$
b) $1$
c) $0$
d) $\frac{3}{2}$

14. **[JEE Main 2024 Jan — 01 Feb Shift 1]** If $\tan A = \frac{1}{\sqrt{x(x^2 + x + 1)}}$, $\tan B = \frac{\sqrt{x}}{\sqrt{x^2 + x + 1}}$, and $\tan C = \left(x^{-3} + x^{-2} + x^{-1}\right)^{1/2}$, where $0 < A, B, C < \frac{\pi}{2}$ and $x > 0$, then $A + B$ is equal to:
a) $C$
b) $\pi - C$
c) $2\pi - C$
d) $\frac{\pi}{2} - C$

15. **[JEE Main 2021 Jul — 25 Jul Shift 2]** The value of $\cot\frac{\pi}{24}$ is:
a) $\sqrt{2} + \sqrt{3} + 2 - \sqrt{6}$
b) $\sqrt{2} + \sqrt{3} + 2 + \sqrt{6}$
c) $\sqrt{2} - \sqrt{3} - 2 + \sqrt{6}$
d) $3\sqrt{2} - \sqrt{3} - \sqrt{6}$

### Answer Key (Topic 14.2)

1. b
2. b
3. c
4. b
5. b
6. b
7. b
8. b
9. b
10. a
11. d
12. b
13. b
14. a
15. b

### Step-by-Step Solutions (Topic 14.2)

1. **b:** $\cos 75^\circ = \cos(45^\circ + 30^\circ) = \frac{1}{\sqrt{2}}\cdot\frac{\sqrt{3}}{2} - \frac{1}{\sqrt{2}}\cdot\frac{1}{2} = \frac{\sqrt{3} - 1}{2\sqrt{2}}$.
2. **b:** $\cos A = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$, so $\sin 2A = 2\cdot\frac{3}{5}\cdot\frac{4}{5} = \frac{24}{25}$.
3. **c:** Use $\tan\theta\tan(60^\circ - \theta)\tan(60^\circ + \theta) = \tan 3\theta$ with $\theta = 20^\circ$: $\tan 60^\circ = \sqrt{3}$.
4. **b:** $\frac{2\sin^2 x}{2\cos^2 x} = \tan^2 x$.
5. **b:** Pull out $\cos 60^\circ = \frac{1}{2}$. Use $\cos\theta\cos(60^\circ - \theta)\cos(60^\circ + \theta) = \frac{1}{4}\cos 3\theta$ with $\theta = 20^\circ$: $\frac{1}{4}\cos 60^\circ = \frac{1}{8}$. Total $= \frac{1}{2} \times \frac{1}{8} = \frac{1}{16}$.
6. **b:** $\frac{2\cos 6x \sin x}{2\cos 6x \cos x} = \tan x$.
7. **b:** $\cos 2\theta = \frac{1 - \tan^2\theta}{1 + \tan^2\theta} = \frac{1 - 1/9}{1 + 1/9} = \frac{8}{10} = \frac{4}{5}$.
8. **b:** Divide top and bottom by $\cos 11^\circ$: $\frac{1 + \tan 11^\circ}{1 - \tan 11^\circ} = \tan(45^\circ + 11^\circ) = \tan 56^\circ$.
9. **b:** $(\cos A\cos B - \sin A\sin B)(\cos A\cos B + \sin A\sin B) = \cos^2 A\cos^2 B - \sin^2 A\sin^2 B = \cos^2 A(1 - \sin^2 B) - (1 - \cos^2 A)\sin^2 B = \cos^2 A - \sin^2 B$.
10. **a:** $\sin 3x = 3\sin x - 4\sin^3 x = 3\left(\frac{1}{3}\right) - 4\left(\frac{1}{27}\right) = 1 - \frac{4}{27} = \frac{23}{27}$.
11. **d:** $\frac{1}{\sin 10^\circ} - \frac{\sqrt{3}}{\cos 10^\circ} = \frac{\cos 10^\circ - \sqrt{3}\sin 10^\circ}{\sin 10^\circ \cos 10^\circ} = \frac{2\left(\frac{1}{2}\cos 10^\circ - \frac{\sqrt{3}}{2}\sin 10^\circ\right)}{\frac{1}{2}\sin 20^\circ} = \frac{2\sin(30^\circ - 10^\circ)}{\frac{1}{2}\sin 20^\circ} = \frac{2\sin 20^\circ}{\frac{1}{2}\sin 20^\circ} = 4$.
12. **b:** Expand both sides: $3(\sin\alpha\cos\beta + \cos\alpha\sin\beta) = 2(\sin\alpha\cos\beta - \cos\alpha\sin\beta) \implies \sin\alpha\cos\beta = -5\cos\alpha\sin\beta$. Divide both sides by $\cos\alpha\cos\beta$: $\tan\alpha = -5\tan\beta \implies k = -5$.
13. **b:** Distribute $\sin 70^\circ$: $\sin 70^\circ \cot 10^\circ \frac{\cos 70^\circ}{\sin 70^\circ} - \sin 70^\circ = \frac{\cos 10^\circ \cos 70^\circ - \sin 10^\circ \sin 70^\circ}{\sin 10^\circ} = \frac{\cos(10^\circ + 70^\circ)}{\sin 10^\circ} = \frac{\cos 80^\circ}{\sin 10^\circ} = 1$.
14. **a:** Compute $\tan A + \tan B = \frac{1 + x}{\sqrt{x(x^2 + x + 1)}}$, and $1 - \tan A\tan B = 1 - \frac{1}{x^2 + x + 1} = \frac{x(x + 1)}{x^2 + x + 1}$. Divide: $\tan(A + B) = \frac{\sqrt{x^2 + x + 1}}{x\sqrt{x}} = \sqrt{\frac{x^2 + x + 1}{x^3}} = (x^{-3} + x^{-2} + x^{-1})^{1/2} = \tan C$. Since $A, B \in (0, \frac{\pi}{2})$, $\tan A\tan B = \frac{1}{x^2+x+1} < 1$, so $A + B \in (0, \frac{\pi}{2})$ and hence $A + B = C$.
15. **b:** Notice $\frac{\pi}{24} = 7.5^\circ = \frac{15^\circ}{2}$. Use $\cot\theta = \frac{1 + \cos 2\theta}{\sin 2\theta}$ with $\theta = \frac{\pi}{24}$ ($2\theta = 15^\circ$): $\cot\frac{\pi}{24} = \frac{1 + \frac{\sqrt{3} + 1}{2\sqrt{2}}}{\frac{\sqrt{3} - 1}{2\sqrt{2}}} = \frac{2\sqrt{2} + \sqrt{3} + 1}{\sqrt{3} - 1}$. Rationalize by multiplying numerator and denominator by $(\sqrt{3} + 1)$: $\frac{2\sqrt{6} + 2\sqrt{2} + 3 + 2\sqrt{3} + 1}{2} = \sqrt{6} + \sqrt{2} + \sqrt{3} + 2$.

---

## Topic 14.3: Special Angles, Extreme Values, Conditional Identities and Trigonometric Series

### Full Detailed Explanation

#### Everyday Intuition
Have you ever wondered why the maximum height of a combined wave $3\sin\theta + 4\cos\theta$ is **$5$**, and **NOT** $3 + 4 = 7$? Because $\sin\theta$ and $\cos\theta$ **never reach their peak value $1$ at the same angle!** When $\sin\theta = 1$ ($\theta = 90^\circ$), $\cos\theta = 0$; when $\cos\theta = 1$ ($\theta = 0^\circ$), $\sin\theta = 0$.

Think of $a$ and $b$ as the two legs of a right-angled triangle! Its hypotenuse is $R = \sqrt{a^2 + b^2}$. Dividing by $R$ magically turns $a\sin\theta + b\cos\theta$ into a **single sine wave** $R\sin(\theta + \alpha)$—whose maximum is always $+R = \sqrt{a^2 + b^2}$ and minimum is always $-R = -\sqrt{a^2 + b^2}$!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Amplitude Triangle for a sin theta + b cos theta and Double Angle Chain" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u14t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ab-u14t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="213" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Converting a sin θ + b cos θ into R sin(θ + α) &amp; Domino Product Law</text>

  <!-- Left: Right Triangle -->
  <polygon points="56,174 236,174 236,68" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.8"/>
  <polyline points="222,174 222,160 236,160" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="146" y="191" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Base = a  (cos α = a/R)</text>
  <text x="244" y="124" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">b</text>
  <text x="244" y="139" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">(sin α = b/R)</text>
  <text x="128" y="110" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626" transform="rotate(-30.5 128 110)">R = √(a² + b²)</text>
  <text x="96" y="166" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">α</text>
  <text x="165" y="210" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="currentColor">Range: [ −√(a²+b²) , +√(a²+b²) ]</text>

  <!-- Right: Cosine Domino Chain -->
  <rect x="318" y="50" width="294" height="148" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="465" y="70" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Domino Chain: cos A · cos 2A · cos 4A · … · cos 2ⁿ⁻¹A</text>
  <rect x="334" y="84" width="76" height="30" rx="5" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.3"/>
  <text x="372" y="103" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#DC2626">2 sin A</text>
  <line x1="410" y1="99" x2="432" y2="99" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u14t3)"/>
  <rect x="436" y="84" width="72" height="30" rx="5" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.3"/>
  <text x="472" y="103" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">× cos A</text>
  <line x1="508" y1="99" x2="528" y2="99" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u14t3)"/>
  <rect x="532" y="84" width="66" height="30" rx="5" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="565" y="103" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">sin 2A</text>
  <text x="465" y="138" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Each step doubles the angle via 2 sin θ cos θ = sin 2θ!</text>
  <rect x="348" y="150" width="234" height="36" rx="6" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.3"/>
  <text x="465" y="172" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">Result = sin(2ⁿ A) / (2ⁿ sin A)</text>
</svg>

1. **Exact Values of $18^\circ, 36^\circ, 54^\circ, 72^\circ$ (Derived in 4 Lines!):**
   - Let $\theta = 18^\circ \implies 5\theta = 90^\circ \implies 2\theta = 90^\circ - 3\theta$.
   - Take $\sin$: $\sin 2\theta = \cos 3\theta \implies 2\sin\theta\cos\theta = 4\cos^3\theta - 3\cos\theta$.
   - Divide by $\cos\theta \neq 0$ and substitute $\cos^2\theta = 1 - \sin^2\theta$: $2s = 4(1 - s^2) - 3 \implies 4s^2 + 2s - 1 = 0$.
   - Quadratic formula (taking positive root since $18^\circ \in$ Q I):
     $$\sin 18^\circ = \cos 72^\circ = \frac{\sqrt{5} - 1}{4}$$
   - Now use $\cos 36^\circ = 1 - 2\sin^2 18^\circ = 1 - 2\cdot\frac{6 - 2\sqrt{5}}{16} = \frac{\sqrt{5} + 1}{4}$!
     $$\cos 36^\circ = \sin 54^\circ = \frac{\sqrt{5} + 1}{4}$$
   - Also $\cos 18^\circ = \sin 72^\circ = \frac{\sqrt{10 + 2\sqrt{5}}}{4}$ and $\sin 36^\circ = \cos 54^\circ = \frac{\sqrt{10 - 2\sqrt{5}}}{4}$.

2. **Minimum & Maximum Values of Trigonometric Expressions:**
   - **Linear wave:** $a\sin\theta + b\cos\theta + c$ has minimum $c - \sqrt{a^2 + b^2}$ and maximum $c + \sqrt{a^2 + b^2}$.
   - **Quadratic in $\sin\theta, \cos\theta$:** Convert $\sin^2\theta = \frac{1 - \cos 2\theta}{2}$, $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$, and $2\sin\theta\cos\theta = \sin 2\theta$ to turn it into a linear wave in $2\theta$!
   - **Reciprocal squares:** $a\tan^2\theta + b\cot^2\theta \ge 2\sqrt{ab}$ (for $a, b > 0$, from $(\sqrt{a}\tan\theta - \sqrt{b}\cot\theta)^2 \ge 0$!).
   - Also $a\sec^2\theta + b\operatorname{cosec}^2\theta = (a + b) + a\tan^2\theta + b\cot^2\theta \ge (\sqrt{a} + \sqrt{b})^2$.

3. **Cosine Doubling Product Series (Domino Effect):**
   - Multiply and divide by $2\sin A$ (when $\sin A \neq 0$):
     $$\cos A \cos 2A \cos 2^2 A \cdots \cos 2^{n-1} A = \frac{\sin(2^n A)}{2^n \sin A}$$
   - Count carefully: $n$ is the **exact number of cosine factors**!

4. **Conditional Identities (When $A + B + C = 180^\circ$):**
   - $\tan A + \tan B + \tan C = \tan A \tan B \tan C$
   - $\cot A \cot B + \cot B \cot C + \cot C \cot A = 1$
   - $\sin 2A + \sin 2B + \sin 2C = 4\sin A \sin B \sin C$

5. **Telescoping Sum Trick (For $\sum \frac{1}{\sin(\alpha + (r-1)d)\sin(\alpha + rd)}$):**
   - Multiply top and bottom by $\sin d$ (the constant angle jump!), rewrite $\sin d = \sin[(\alpha + rd) - (\alpha + (r-1)d)]$, expand $\sin(X - Y)$, and split the fraction!
   - Everything cancels like dominoes into **first term minus last term**!

#### Formulas, Symbols & Conditions
- Linear trigonometric range ($a, b, c \in \mathbb{R}$):
$$c - \sqrt{a^2 + b^2} \le a\sin\theta + b\cos\theta + c \le c + \sqrt{a^2 + b^2}$$
- Special exact values:
$$\sin 18^\circ = \cos 72^\circ = \frac{\sqrt{5} - 1}{4}, \qquad \cos 36^\circ = \sin 54^\circ = \frac{\sqrt{5} + 1}{4}$$
- Cosine doubling product ($\sin A \neq 0$, $n$ factors):
$$\prod_{k=0}^{n-1} \cos(2^k A) = \frac{\sin(2^n A)}{2^n \sin A}$$
- Telescoping identity (constant step $d$, $\sin d \neq 0$):
$$\frac{1}{\sin\theta \sin(\theta + d)} = \frac{\cot\theta - \cot(\theta + d)}{\sin d}$$

#### Common Mistakes & Traps
- **Trap 1 (Adding separate maximums):** Saying max of $3\sin\theta + 4\cos\theta$ is $7$ instead of $\sqrt{9 + 16} = 5$. Only add maximums if two expressions contain *independent* variables ($\sin x + \cos y$ has max $2$!).
- **Trap 2 (Wrong $n$ in cosine product):** In $\cos A \cos 2A \cos 4A \cos 8A \cos 16A$, the highest exponent is $2^4$, so there are **$n = 5$ factors**, NOT $4$! Divide by $2^5 = 32$ and put $\sin(32A)$ on top.
- **Trap 3 (Mixing up $\sin 18^\circ$ and $\cos 36^\circ$):** Remember $18^\circ$ is *smaller*, so $\sin 18^\circ$ uses **minus** ($\frac{\sqrt{5} - 1}{4} \approx 0.309$), while $\cos 36^\circ$ is *larger*, so it uses **plus** ($\frac{\sqrt{5} + 1}{4} \approx 0.809$)!

#### JEE Main Speed Shortcuts
- **$\tan x + \cot x = \frac{2}{\sin 2x}$:** Instantly collapse pairs like $\tan 9^\circ + \cot 9^\circ = \frac{2}{\sin 18^\circ} = \frac{8}{\sqrt{5}-1}$!
- **Symmetric sine products:** Pair $\sin(\pi - x) = \sin x$ to cut long products in half immediately (e.g., $\sin\frac{7\pi}{8} = \sin\frac{\pi}{8}$, $\sin\frac{6\pi}{8} = \sin\frac{2\pi}{8}$).
- **Double-angle collapse for $p\cos^2\theta + 2q\sin\theta\cos\theta + r\sin^2\theta$:** Average of $(p, r)$ is the center $\frac{p+r}{2}$, and radius is $\sqrt{\left(\frac{p-r}{2}\right)^2 + q^2}$!

---

### Solved Examples (Topic 14.3)

#### Example 1 (Basic Foundation)
**Question:** Find the maximum and minimum values of $f(x) = 5\sin x - 12\cos x + 7$.
**Solution:**
- Step 1: Compute $R = \sqrt{5^2 + (-12)^2} = \sqrt{25 + 144} = 13$.
- Step 2: Maximum $= 7 + 13 = 20$.
- Step 3: Minimum $= 7 - 13 = -6$.

#### Example 2 (Basic Foundation)
**Question:** Evaluate $\cos 36^\circ - \sin 18^\circ$ and $\cos 36^\circ \cdot \sin 18^\circ$.
**Solution:**
- Step 1: $\cos 36^\circ = \frac{\sqrt{5} + 1}{4}$ and $\sin 18^\circ = \frac{\sqrt{5} - 1}{4}$.
- Step 2: Difference $= \frac{(\sqrt{5} + 1) - (\sqrt{5} - 1)}{4} = \frac{2}{4} = \frac{1}{2}$.
- Step 3: Product $= \frac{(\sqrt{5} + 1)(\sqrt{5} - 1)}{16} = \frac{5 - 1}{16} = \frac{1}{4}$.

#### Example 3 (Application)
**Question:** Evaluate $\cos\frac{\pi}{15}\cos\frac{2\pi}{15}\cos\frac{4\pi}{15}\cos\frac{8\pi}{15}$.
**Solution:**
- Step 1: Here $A = \frac{\pi}{15}$ and there are $n = 4$ factors.
- Step 2: Apply the domino formula: $\frac{\sin(16\pi/15)}{2^4 \sin(\pi/15)} = \frac{\sin(\pi + \pi/15)}{16\sin(\pi/15)} = \frac{-\sin(\pi/15)}{16\sin(\pi/15)} = -\frac{1}{16}$.

#### Example 4 (Application)
**Question:** Find the minimum value of $9\tan^2\theta + 4\cot^2\theta$ (where $\tan\theta \neq 0$).
**Solution:**
- Step 1: Notice $(3\tan\theta - 2\cot\theta)^2 \ge 0 \implies 9\tan^2\theta + 4\cot^2\theta - 12 \ge 0$.
- Step 2: Therefore $9\tan^2\theta + 4\cot^2\theta \ge 12$.
- Step 3: Equality holds when $3\tan\theta = 2\cot\theta \implies \tan^2\theta = \frac{2}{3}$. Minimum $= 12$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the minimum value of $f(\theta) = 3\cos^2\theta + 8\sin\theta\cos\theta + 9\sin^2\theta$.
**Solution:**
- Step 1: Use the double-angle collapse shortcut: $p = 3$, $r = 9$, $q = 4$ (since $2q = 8$).
- Step 2: Center $= \frac{p + r}{2} = \frac{3 + 9}{2} = 6$.
- Step 3: Radius $= \sqrt{\left(\frac{p - r}{2}\right)^2 + q^2} = \sqrt{(-3)^2 + 4^2} = \sqrt{9 + 16} = 5$.
- Step 4: Minimum $= 6 - 5 = 1$ (and maximum $= 6 + 5 = 11$).

---

### Try These (Topic 14.3)

1. **[Conceptual]** The maximum value of $f(x) = 3\sin x + 4\cos x + 5$ is:
a) $12$
b) $10$
c) $8$
d) $9$

2. **[Conceptual]** The exact value of $\sin 18^\circ$ is:
a) $\frac{\sqrt{5} + 1}{4}$
b) $\frac{\sqrt{5} - 1}{4}$
c) $\frac{\sqrt{3} - 1}{2\sqrt{2}}$
d) $\frac{\sqrt{3} + 1}{2\sqrt{2}}$

3. **[Conceptual]** The value of $\cos\frac{\pi}{7}\cos\frac{2\pi}{7}\cos\frac{4\pi}{7}$ is:
a) $\frac{1}{8}$
b) $-\frac{1}{8}$
c) $\frac{1}{4}$
d) $-\frac{1}{4}$

4. **[Conceptual]** The minimum value of $4\sec^2\theta + 9\operatorname{cosec}^2\theta$ is:
a) $13$
b) $12$
c) $25$
d) $36$

5. **[Conceptual]** The value of $\cos^2 72^\circ - \sin^2 18^\circ$ is:
a) $\frac{1}{2}$
b) $0$
c) $\frac{\sqrt{5}}{4}$
d) $1$

6. **[Conceptual]** If $A + B + C = \pi$ (non-right triangle), then $\tan A + \tan B + \tan C$ equals:
a) $1$
b) $0$
c) $\tan A \tan B \tan C$
d) $\cot A \cot B \cot C$

7. **[Conceptual]** The minimum value of $\sin x \cos x$ for $x \in \mathbb{R}$ is:
a) $-1$
b) $-\frac{1}{2}$
c) $0$
d) $-\frac{1}{4}$

8. **[Conceptual]** The value of $\sin 36^\circ \sin 72^\circ \sin 108^\circ \sin 144^\circ$ is:
a) $\frac{5}{16}$
b) $\frac{3}{16}$
c) $\frac{1}{16}$
d) $\frac{5}{8}$

9. **[Conceptual]** The maximum value of $f(x) = 2\sin^2 x + 5\cos^2 x + 2$ is:
a) $4$
b) $5$
c) $7$
d) $9$

10. **[Conceptual]** The value of $\tan 9^\circ + \cot 9^\circ$ equals:
a) $\frac{8}{\sqrt{5} - 1}$
b) $\frac{4}{\sqrt{5} - 1}$
c) $\frac{8}{\sqrt{5} + 1}$
d) $2\sqrt{5}$

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** If $\frac{\cos^2 48^\circ - \sin^2 12^\circ}{\sin^2 24^\circ - \sin^2 6^\circ} = \frac{\alpha + \beta\sqrt{5}}{2}$, where $\alpha, \beta \in \mathbb{N}$, then $\alpha + \beta$ is equal to:
a) $3$
b) $4$
c) $5$
d) $6$

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** The least value of $(\cos^2\theta - 6\sin\theta\cos\theta + 3\sin^2\theta + 2)$ is:
a) $-1$
b) $1$
c) $4 - \sqrt{10}$
d) $4 + \sqrt{10}$

13. **[JEE Main 2023 Apr — 10 Apr Shift 1]** $96 \cos\frac{\pi}{33}\cos\frac{2\pi}{33}\cos\frac{4\pi}{33}\cos\frac{8\pi}{33}\cos\frac{16\pi}{33}$ is equal to:
a) $3$
b) $1$
c) $4$
d) $2$

14. **[JEE Main 2023 Apr — 06 Apr Shift 2]** The value of $\tan 9^\circ - \tan 27^\circ - \tan 63^\circ + \tan 81^\circ$ is:
a) $2$
b) $4$
c) $6$
d) $8$

15. **[JEE Main 2021 Aug — 26 Aug Shift 2]** The value of $2\sin\left(\frac{\pi}{8}\right)\sin\left(\frac{2\pi}{8}\right)\sin\left(\frac{3\pi}{8}\right)\sin\left(\frac{5\pi}{8}\right)\sin\left(\frac{6\pi}{8}\right)\sin\left(\frac{7\pi}{8}\right)$ is:
a) $\frac{1}{4\sqrt{2}}$
b) $\frac{1}{4}$
c) $\frac{1}{8}$
d) $\frac{1}{8\sqrt{2}}$

### Answer Key (Topic 14.3)

1. b
2. b
3. b
4. c
5. b
6. c
7. b
8. a
9. c
10. a
11. b
12. c
13. a
14. b
15. c

### Step-by-Step Solutions (Topic 14.3)

1. **b:** $5 + \sqrt{3^2 + 4^2} = 5 + 5 = 10$.
2. **b:** Derived from $4\sin^2 18^\circ + 2\sin 18^\circ - 1 = 0 \implies \sin 18^\circ = \frac{\sqrt{5} - 1}{4}$.
3. **b:** Apply cosine doubling formula with $A = \frac{\pi}{7}, n = 3$: $\frac{\sin(8\pi/7)}{8\sin(\pi/7)} = \frac{-\sin(\pi/7)}{8\sin(\pi/7)} = -\frac{1}{8}$.
4. **c:** Write $4(1 + \tan^2\theta) + 9(1 + \cot^2\theta) = 13 + 4\tan^2\theta + 9\cot^2\theta \ge 13 + 2\sqrt{4 \times 9} = 13 + 12 = 25$.
5. **b:** Since $72^\circ = 90^\circ - 18^\circ$, $\cos 72^\circ = \sin 18^\circ$, so the difference is $0$.
6. **c:** $A + B = \pi - C \implies \tan(A + B) = -\tan C \implies \frac{\tan A + \tan B}{1 - \tan A\tan B} = -\tan C \implies \tan A + \tan B + \tan C = \tan A\tan B\tan C$.
7. **b:** $\sin x\cos x = \frac{1}{2}\sin 2x \ge -\frac{1}{2}$.
8. **a:** Notice $\sin 144^\circ = \sin 36^\circ$ and $\sin 108^\circ = \sin 72^\circ$. Product $= \sin^2 36^\circ \sin^2 72^\circ = \frac{10 - 2\sqrt{5}}{16} \cdot \frac{10 + 2\sqrt{5}}{16} = \frac{100 - 20}{256} = \frac{80}{256} = \frac{5}{16}$.
9. **c:** $2\sin^2 x + 5\cos^2 x + 2 = 2 + 3\cos^2 x + 2 = 4 + 3\cos^2 x$. Max occurs at $\cos^2 x = 1 \implies 7$.
10. **a:** $\tan 9^\circ + \cot 9^\circ = \frac{1}{\sin 9^\circ \cos 9^\circ} = \frac{2}{\sin 18^\circ} = \frac{2}{(\sqrt{5} - 1)/4} = \frac{8}{\sqrt{5} - 1}$.
11. **b:** Numerator: $\cos^2 48^\circ - \sin^2 12^\circ = \cos(48^\circ + 12^\circ)\cos(48^\circ - 12^\circ) = \cos 60^\circ \cos 36^\circ = \frac{1}{2}\cos 36^\circ$. Denominator: $\sin^2 24^\circ - \sin^2 6^\circ = \sin(24^\circ + 6^\circ)\sin(24^\circ - 6^\circ) = \sin 30^\circ \sin 18^\circ = \frac{1}{2}\sin 18^\circ$. Ratio $= \frac{\cos 36^\circ}{\sin 18^\circ} = \frac{\sqrt{5} + 1}{\sqrt{5} - 1} = \frac{(\sqrt{5} + 1)^2}{4} = \frac{6 + 2\sqrt{5}}{4} = \frac{3 + \sqrt{5}}{2}$. Thus $\alpha = 3,\ \beta = 1 \implies \alpha + \beta = 4$.
12. **c:** Use double-angle collapse: $\cos^2\theta + 3\sin^2\theta + 2 - 3\sin 2\theta = 2 - \cos 2\theta + 2 - 3\sin 2\theta = 4 - (\cos 2\theta + 3\sin 2\theta)$. Least value $= 4 - \sqrt{1^2 + 3^2} = 4 - \sqrt{10}$.
13. **a:** Apply cosine doubling formula with $A = \frac{\pi}{33}$ and $n = 5$ factors: $96 \times \frac{\sin(32\pi/33)}{2^5 \sin(\pi/33)} = 96 \times \frac{\sin(\pi - \pi/33)}{32\sin(\pi/33)} = \frac{96}{32} = 3$.
14. **b:** Group complementary pairs: $(\tan 9^\circ + \tan 81^\circ) - (\tan 27^\circ + \tan 63^\circ) = (\tan 9^\circ + \cot 9^\circ) - (\tan 27^\circ + \cot 27^\circ) = \frac{2}{\sin 18^\circ} - \frac{2}{\sin 54^\circ} = \frac{8}{\sqrt{5} - 1} - \frac{8}{\sqrt{5} + 1} = 8 \cdot \frac{(\sqrt{5} + 1) - (\sqrt{5} - 1)}{5 - 1} = 8 \cdot \frac{2}{4} = 4$.
15. **c:** Pair symmetric angles: $\sin\frac{7\pi}{8} = \sin\frac{\pi}{8}$, $\sin\frac{6\pi}{8} = \sin\frac{2\pi}{8} = \frac{1}{\sqrt{2}}$, $\sin\frac{5\pi}{8} = \sin\frac{3\pi}{8} = \cos\frac{\pi}{8}$. Expression $= 2 \sin^2\frac{\pi}{8} \left(\frac{1}{\sqrt{2}}\right)^2 \cos^2\frac{\pi}{8} = \sin^2\frac{\pi}{8}\cos^2\frac{\pi}{8} = \frac{1}{4}\sin^2\frac{\pi}{4} = \frac{1}{4} \cdot \frac{1}{2} = \frac{1}{8}$.

---

## Topic 14.4: Trigonometric Equations (Principal and General Solutions)

### Full Detailed Explanation

#### Everyday Intuition
In Class 10, if someone asked "solve $\sin\theta = \frac{1}{2}$", you immediately answered $\theta = 30^\circ$ ($\frac{\pi}{6}$). Because a Ferris wheel keeps turning forever, though, it reaches **that exact same height** at $150^\circ$ ($\frac{5\pi}{6}$), $390^\circ$ ($\frac{13\pi}{6}$), $510^\circ$, $-210^\circ$, and **infinitely many** other angles!

So solving a trigonometric equation means writing a **single compact formula** (the **general solution**, using any integer $n \in \mathbb{Z}$) that catches *every* angle where the wave hits that height—and then counting how many of those angles fall inside the exam's given interval!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Sine Wave Crossing y = 1/2 Showing Repeated Solutions" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ak-u14t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="208" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Why sin x = 1/2 Has Infinitely Many Solutions: x = nπ + (−1)ⁿ(π/6)</text>

  <!-- Axes: x from -pi/2 to 5pi/2 mapped across 60..580 -->
  <line x1="48" y1="122" x2="600" y2="122" stroke="currentColor" stroke-width="1.4" marker-end="url(#ak-u14t4)"/>
  <line x1="145" y1="184" x2="145" y2="44" stroke="currentColor" stroke-width="1.4" marker-end="url(#ak-u14t4)"/>

  <!-- Horizontal line y = 1/2 (y=94) -->
  <line x1="56" y1="94" x2="588" y2="94" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="590" y="98" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">y = 1/2</text>

  <!-- Sine wave (1 pi = 140px; amplitude = 56px) -->
  <!-- x=0 at 145, pi/2 at 215, pi at 285, 3pi/2 at 355, 2pi at 425, 5pi/2 at 495, -pi/2 at 75 -->
  <path d="M 75 178 C 102 178 122 148 145 122 C 168 96 188 66 215 66 C 242 66 262 96 285 122 C 308 148 328 178 355 178 C 382 178 402 148 425 122 C 448 96 468 66 495 66 C 522 66 542 96 565 122" fill="none" stroke="#2563EB" stroke-width="2.2"/>

  <!-- Solution dots where y=1/2 (pi/6 = 23.3px from n*pi) -->
  <circle cx="168" cy="94" r="4.5" fill="#0F9D58"/>
  <circle cx="262" cy="94" r="4.5" fill="#0F9D58"/>
  <circle cx="448" cy="94" r="4.5" fill="#0F9D58"/>
  <circle cx="542" cy="94" r="4.5" fill="#0F9D58"/>

  <text x="168" y="81" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">π/6</text>
  <text x="262" y="81" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">5π/6</text>
  <text x="448" y="81" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">13π/6</text>
  <text x="542" y="81" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">17π/6</text>

  <!-- Axis ticks -->
  <text x="139" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">0</text>
  <text x="215" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">π/2</text>
  <text x="285" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">π</text>
  <text x="355" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">3π/2</text>
  <text x="425" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">2π</text>
  <text x="495" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">5π/2</text>
  <text x="138" y="70" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">+1</text>
  <text x="138" y="182" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">−1</text>

  <text x="320" y="201" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="currentColor">Count hits per 2π cycle: sin x = k (|k| &lt; 1) has 2 hits per full cycle [0, 2π)!</text>
</svg>

1. **Principal Solution vs General Solution:**
   - **Principal solutions:** All solutions lying inside $[0, 2\pi)$.
   - **General solution:** All solutions across the entire real line $\mathbb{R}$, parameterized by any integer $n \in \mathbb{Z}$.

2. **The Three Basic General Solutions (Plus Zero & Squared Cases!):**
   - **If $\sin x = 0$:** $x = n\pi$, $n \in \mathbb{Z}$.
   - **If $\cos x = 0$:** $x = (2n + 1)\frac{\pi}{2}$, $n \in \mathbb{Z}$.
   - **If $\tan x = 0$:** $x = n\pi$, $n \in \mathbb{Z}$.
   - **If $\sin x = \sin\alpha$:** $x = n\pi + (-1)^n \alpha$, $n \in \mathbb{Z}$ *(even $n$: $2k\pi + \alpha$; odd $n$: $(2k+1)\pi - \alpha$)*.
   - **If $\cos x = \cos\alpha$:** $x = 2n\pi \pm \alpha$, $n \in \mathbb{Z}$.
   - **If $\tan x = \tan\alpha$:** $x = n\pi + \alpha$, $n \in \mathbb{Z}$ *(remember period of $\tan$ is $\pi$, NOT $2\pi$!)*.
   - **Squared equations:** If $\sin^2 x = \sin^2\alpha$ OR $\cos^2 x = \cos^2\alpha$ OR $\tan^2 x = \tan^2\alpha$, all three share one formula: **$x = n\pi \pm \alpha$**, $n \in \mathbb{Z}$!

3. **Solving $a\cos x + b\sin x = c$:**
   - First check the **existence condition**: $|c| \le \sqrt{a^2 + b^2}$! If $|c| > \sqrt{a^2 + b^2}$, there are **ZERO real solutions** immediately!
   - Otherwise, divide by $R = \sqrt{a^2 + b^2}$ to write $\cos(x - \alpha) = \frac{c}{R}$, then apply $x - \alpha = 2n\pi \pm \cos^{-1}\left(\frac{c}{R}\right)$.

4. **Quadratic & Simultaneous Trigonometric Equations:**
   - Replace $\cos 2x$ with $2\cos^2 x - 1$ or $1 - 2\sin^2 x$ to get a single variable $t = \sin x$ or $\cos x$.
   - **Always filter roots by $[-1, 1]$!** Roots like $\cos x = -\sqrt{3}$ or $\sin x = 2$ are impossible and MUST be rejected immediately!
   - For **simultaneous equations** on $[0, 2\pi)$, solve each equation separately and take the **common values** ($\cap$).

5. **Bounding / Extremum Trick (No Algebra Needed!):**
   - If an equation looks impossible to factor (like $\sin^7 x + \cos^7 x = 1$ or $4\cos^3 x + 4\cos^2 x + 4\cos x = 13$), compare the **maximum possible value of LHS** with the **RHS**!
   - Remember: since $|\sin x| \le 1$, raising to a higher power **shrinks** its magnitude: $\sin^7 x \le \sin^2 x$ (strictly unless $\sin x \in \{0, 1\}$!).

#### Formulas, Symbols & Conditions
- Basic general solutions ($n \in \mathbb{Z}$):
$$\sin x = \sin\alpha \implies x = n\pi + (-1)^n \alpha$$
$$\cos x = \cos\alpha \implies x = 2n\pi \pm \alpha$$
$$\tan x = \tan\alpha \implies x = n\pi + \alpha$$
- Squared form (all three functions, $n \in \mathbb{Z}$):
$$\sin^2 x = \sin^2\alpha,\ \cos^2 x = \cos^2\alpha,\ \tan^2 x = \tan^2\alpha \implies x = n\pi \pm \alpha$$
- Existence condition for $a\cos x + b\sin x = c$:
$$c^2 \le a^2 + b^2$$
- Note: Always check that solutions do **not** make $\tan x, \sec x, \cot x, \operatorname{cosec} x$ or any denominator undefined!

#### Common Mistakes & Traps
- **Trap 1 (Accepting $|\sin x| > 1$ or $|\cos x| > 1$):** Always test every quadratic root $t$ against $-1 \le t \le 1$ before counting solutions!
- **Trap 2 (Domain restriction violations):** After solving an equation containing $\tan x$ or $\sec x$, reject any solution of the form $(2n + 1)\frac{\pi}{2}$!
- **Trap 3 (Double-counting endpoints on $[0, 2\pi]$):** Check whether brackets are closed "$[$", "$]$" or open "$($" , "$)$"! For example, $\sin x = 0$ has $3$ solutions in $[0, 2\pi]$ ($0, \pi, 2\pi$), but only $2$ in $[0, 2\pi)$, and $1$ in $(0, 2\pi)$!
- **Trap 4 (Squaring introduces fake/extraneous roots):** If you square $\sin x + \cos x = 1$, you also accidentally solve $\sin x + \cos x = -1$. Plug back into the original equation!

#### JEE Main Speed Shortcuts
- **Cycle-counting trick (saves 90 seconds):** When counting solutions of $\cos(kx) = c$ ($|c| < 1$) on $[0, L]$: first substitute $u = kx \in [0, kL]$, then count $2$ solutions per full $2\pi$ period and carefully check the leftover fractional tail!
- **Sum of roots in $[0, 2\pi]$:** For $\cos x = c$ ($|c| < 1$), the two roots in $[0, 2\pi]$ are $\alpha$ and $2\pi - \alpha$, so their **sum is always $2\pi$** without even finding $\alpha$! For $\sin x = c > 0$, the two roots $\alpha$ and $\pi - \alpha$ **sum to $\pi$**!
- **Boundary-check first for nasty polynomials in $\sin x, \cos x$:** Check the max value of every term at $\pm 1$ before touching algebra.

---

### Solved Examples (Topic 14.4)

#### Example 1 (Basic Foundation)
**Question:** Find the principal solutions and general solution of $\cos x = -\frac{1}{2}$.
**Solution:**
- Step 1: $\cos\frac{\pi}{3} = +\frac{1}{2}$. Since $\cos$ is negative in Q II and Q III, principal solutions are $\pi - \frac{\pi}{3} = \frac{2\pi}{3}$ and $\pi + \frac{\pi}{3} = \frac{4\pi}{3}$.
- Step 2: Taking $\alpha = \frac{2\pi}{3}$, the general solution is $x = 2n\pi \pm \frac{2\pi}{3}$, $n \in \mathbb{Z}$.

#### Example 2 (Basic Foundation)
**Question:** Find the number of solutions of $2\sin^2 x - 3\sin x + 1 = 0$ in $[0, 2\pi]$.
**Solution:**
- Step 1: Factor the quadratic in $s = \sin x$: $(2s - 1)(s - 1) = 0 \implies \sin x = \frac{1}{2}$ or $\sin x = 1$.
- Step 2: For $\sin x = \frac{1}{2}$ in $[0, 2\pi]$: $x = \frac{\pi}{6}, \frac{5\pi}{6}$ ($2$ solutions).
- Step 3: For $\sin x = 1$ in $[0, 2\pi]$: $x = \frac{\pi}{2}$ ($1$ solution).
- Step 4: Total $= 3$ distinct solutions.

#### Example 3 (Application)
**Question:** Solve $\sin 3x + \sin x = 0$ for $x \in [0, \pi]$.
**Solution:**
- Step 1: Apply $C\text{–}D$ formula: $2\sin 2x \cos x = 0$.
- Step 2: Case 1: $\sin 2x = 0 \implies 2x = n\pi \implies x = \frac{n\pi}{2}$. In $[0, \pi]$: $x = 0, \frac{\pi}{2}, \pi$.
- Step 3: Case 2: $\cos x = 0 \implies x = \frac{\pi}{2}$ (already listed!).
- Step 4: Distinct solutions in $[0, \pi]$ are $\left\{0, \frac{\pi}{2}, \pi\right\}$ ($3$ solutions).

#### Example 4 (Application)
**Question:** Does the equation $5\cos x + 12\sin x = 14$ have any real solution? Also find all $k$ such that $3\cos x - 4\sin x = k$ has a real solution.
**Solution:**
- Step 1: For $5\cos x + 12\sin x$, maximum value is $\sqrt{5^2 + 12^2} = 13 < 14$. Hence **ZERO real solutions**!
- Step 2: For $3\cos x - 4\sin x = k$, range is $[-\sqrt{9 + 16}, +\sqrt{9 + 16}] = [-5, 5]$. So $k \in [-5, 5]$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the number of solutions of $\cos 2x = 1 - \sin x$ in $[0, 2\pi)$.
**Solution:**
- Step 1: Replace $\cos 2x = 1 - 2\sin^2 x$: $1 - 2\sin^2 x = 1 - \sin x \implies 2\sin^2 x - \sin x = 0$.
- Step 2: Factor: $\sin x(2\sin x - 1) = 0 \implies \sin x = 0$ or $\sin x = \frac{1}{2}$.
- Step 3: In $[0, 2\pi)$: $\sin x = 0 \implies x = 0, \pi$ ($2$ solutions); $\sin x = \frac{1}{2} \implies x = \frac{\pi}{6}, \frac{5\pi}{6}$ ($2$ solutions).
- Step 4: Total $= 4$ solutions.

---

### Try These (Topic 14.4)

1. **[Conceptual]** The general solution of $\tan x = \sqrt{3}$ is ($n \in \mathbb{Z}$):
a) $2n\pi \pm \frac{\pi}{3}$
b) $n\pi + \frac{\pi}{3}$
c) $n\pi + (-1)^n \frac{\pi}{3}$
d) $n\pi \pm \frac{\pi}{3}$

2. **[Conceptual]** The number of solutions of $\cos 3x = \frac{1}{2}$ in $[0, 2\pi)$ is:
a) $2$
b) $4$
c) $6$
d) $3$

3. **[Conceptual]** The general solution of $\sin^2 x = \frac{1}{4}$ is ($n \in \mathbb{Z}$):
a) $2n\pi \pm \frac{\pi}{6}$
b) $n\pi \pm \frac{\pi}{6}$
c) $n\pi + (-1)^n \frac{\pi}{6}$
d) $n\pi + \frac{\pi}{6}$

4. **[Conceptual]** The number of real solutions of $3\sin x + 4\cos x = 6$ is:
a) $0$
b) $1$
c) $2$
d) Infinite

5. **[Conceptual]** The sum of all solutions of $\cos x = \frac{1}{3}$ in $[0, 2\pi]$ is:
a) $\pi$
b) $2\pi$
c) $3\pi$
d) $4\pi$

6. **[Conceptual]** The number of solutions of $\sin x = 0$ in $[-2\pi, 2\pi]$ is:
a) $3$
b) $4$
c) $5$
d) $6$

7. **[Conceptual]** The number of solutions of $\tan^2 x = 1$ in $[0, \pi]$ is:
a) $1$
b) $2$
c) $3$
d) $4$

8. **[Conceptual]** The principal solutions of $\sin x = -\frac{\sqrt{3}}{2}$ in $[0, 2\pi)$ are:
a) $\frac{\pi}{3}, \frac{2\pi}{3}$
b) $\frac{4\pi}{3}, \frac{5\pi}{3}$
c) $\frac{2\pi}{3}, \frac{4\pi}{3}$
d) $\frac{5\pi}{6}, \frac{7\pi}{6}$

9. **[Conceptual]** The number of solutions of $2\cos^2 x + 3\cos x - 2 = 0$ in $[0, 2\pi]$ is:
a) $1$
b) $2$
c) $3$
d) $4$

10. **[Conceptual]** The number of solutions of $\sin x + \cos x = \sqrt{2}$ in $[0, 4\pi)$ is:
a) $1$
b) $2$
c) $3$
d) $4$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Number of solutions of $\sqrt{3}\cos 2\theta + 8\cos\theta + 3\sqrt{3} = 0$, $\theta \in [-3\pi, 2\pi]$, is:
a) $0$
b) $5$
c) $3$
d) $4$

12. **[JEE Main 2025 Jan]** The sum of all values of $\theta \in [0, 2\pi]$ satisfying $2\sin^2\theta = \cos 2\theta$ and $2\cos^2\theta = 3\sin\theta$ is:
a) $4\pi$
b) $5\pi$
c) $\pi$
d) $\frac{\pi}{2}$

13. **[JEE Main 2023 Apr — 10 Apr Shift 2]** Let $S = \left\{x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) : 9^{1 - \tan^2 x} + 9^{\tan^2 x} = 10\right\}$ and $\beta = \sum_{x \in S} \tan^2\left(\frac{x}{3}\right)$. Then $\frac{1}{6}(\beta - 14)^2$ is equal to:
a) $16$
b) $8$
c) $64$
d) $32$

14. **[JEE Main 2021 Jul — 22 Jul Shift 1]** The number of solutions of $\sin^7 x + \cos^7 x = 1$, $x \in [0, 4\pi]$, is equal to:
a) $11$
b) $7$
c) $5$
d) $9$

15. **[JEE Main 2021 Aug — 27 Aug Shift 2]** Let $S$ be the sum of all solutions (in radians) of the equation $\sin^4\theta + \cos^4\theta - \sin\theta\cos\theta = 0$ in $[0, 4\pi]$. Then $\frac{8S}{\pi}$ is equal to:
a) $28$
b) $42$
c) $56$
d) $64$

### Answer Key (Topic 14.4)

1. b
2. c
3. b
4. a
5. b
6. c
7. b
8. b
9. b
10. b
11. b
12. c
13. d
14. c
15. c

### Step-by-Step Solutions (Topic 14.4)

1. **b:** $\tan\frac{\pi}{3} = \sqrt{3}$, so $x = n\pi + \frac{\pi}{3}$.
2. **c:** Let $u = 3x \in [0, 6\pi)$ ($3$ full cycles). Each cycle has $2$ solutions to $\cos u = \frac{1}{2}$, so total $= 3 \times 2 = 6$.
3. **b:** $\sin^2 x = \sin^2\frac{\pi}{6} \implies x = n\pi \pm \frac{\pi}{6}$.
4. **a:** Max of $3\sin x + 4\cos x$ is $\sqrt{9 + 16} = 5 < 6$, so $0$ solutions.
5. **b:** The two solutions in $[0, 2\pi]$ are $\alpha$ and $2\pi - \alpha$, summing to $2\pi$.
6. **c:** Solutions in $[-2\pi, 2\pi]$ are $-2\pi, -\pi, 0, \pi, 2\pi$ ($5$ solutions).
7. **b:** $\tan x = \pm 1$ in $[0, \pi]$ gives $x = \frac{\pi}{4}$ and $x = \frac{3\pi}{4}$ ($2$ solutions; $\frac{\pi}{2}$ is undefined).
8. **b:** Reference angle is $\frac{\pi}{3}$. $\sin$ is negative in Q III ($\pi + \frac{\pi}{3} = \frac{4\pi}{3}$) and Q IV ($2\pi - \frac{\pi}{3} = \frac{5\pi}{3}$).
9. **b:** Factor $(2\cos x - 1)(\cos x + 2) = 0$. Reject $\cos x = -2$. From $\cos x = \frac{1}{2}$ in $[0, 2\pi]$: $x = \frac{\pi}{3}, \frac{5\pi}{3}$ ($2$ solutions).
10. **b:** Divide by $\sqrt{2}$: $\sin\left(x + \frac{\pi}{4}\right) = 1 \implies x + \frac{\pi}{4} = 2n\pi + \frac{\pi}{2} \implies x = 2n\pi + \frac{\pi}{4}$. In $[0, 4\pi)$: $x = \frac{\pi}{4}, \frac{9\pi}{4}$ ($2$ solutions).
11. **b:** Replace $\cos 2\theta = 2\cos^2\theta - 1$: $2\sqrt{3}\cos^2\theta + 8\cos\theta + 2\sqrt{3} = 0 \implies \sqrt{3}\cos^2\theta + 4\cos\theta + \sqrt{3} = 0 \implies (\sqrt{3}\cos\theta + 1)(\cos\theta + \sqrt{3}) = 0$. Reject $\cos\theta = -\sqrt{3}$. For $\cos\theta = -\frac{1}{\sqrt{3}}$, let $\alpha = \cos^{-1}\left(-\frac{1}{\sqrt{3}}\right) \in \left(\frac{\pi}{2}, \pi\right)$ ($\approx 2.186$). In $[-3\pi, 2\pi]$: $\theta = -2\pi - \alpha,\ -2\pi + \alpha,\ -\alpha,\ \alpha,\ 2\pi - \alpha$ ($5$ solutions!).
12. **c:** First equation: $2\sin^2\theta = 1 - 2\sin^2\theta \implies \sin^2\theta = \frac{1}{4} \implies \sin\theta = \pm\frac{1}{2}$. Second equation: $2(1 - \sin^2\theta) = 3\sin\theta \implies 2\sin^2\theta + 3\sin\theta - 2 = 0 \implies (2\sin\theta - 1)(\sin\theta + 2) = 0 \implies \sin\theta = \frac{1}{2}$. Common condition is $\sin\theta = \frac{1}{2}$. In $[0, 2\pi]$, $\theta = \frac{\pi}{6}, \frac{5\pi}{6}$. Sum $= \pi$.
13. **d:** Put $t = 9^{\tan^2 x} > 0$: $\frac{9}{t} + t = 10 \implies t^2 - 10t + 9 = 0 \implies t = 1$ or $9$. So $\tan^2 x = 0$ or $1$. In $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$: $S = \left\{0, \frac{\pi}{4}, -\frac{\pi}{4}\right\}$. Since $\tan\frac{\pi}{12} = 2 - \sqrt{3}$, we get $\beta = 0 + 2(2 - \sqrt{3})^2 = 2(7 - 4\sqrt{3}) = 14 - 8\sqrt{3}$. Thus $\frac{1}{6}(\beta - 14)^2 = \frac{(-8\sqrt{3})^2}{6} = \frac{192}{6} = 32$.
14. **c:** Since $|\sin x| \le 1$ and $|\cos x| \le 1$, we have $\sin^7 x \le \sin^2 x$ and $\cos^7 x \le \cos^2 x$. Adding gives $\sin^7 x + \cos^7 x \le \sin^2 x + \cos^2 x = 1$. Equality holds iff $(\sin x = 0, \cos x = 1)$ or $(\sin x = 1, \cos x = 0)$. In $[0, 4\pi]$, these occur at $x = 0, \frac{\pi}{2}, 2\pi, \frac{5\pi}{2}, 4\pi$ ($5$ solutions).
15. **c:** Use $\sin^4\theta + \cos^4\theta = 1 - \frac{1}{2}\sin^2 2\theta$: $1 - \frac{1}{2}\sin^2 2\theta - \frac{1}{2}\sin 2\theta = 0 \implies \sin^2 2\theta + \sin 2\theta - 2 = 0 \implies (\sin 2\theta + 2)(\sin 2\theta - 1) = 0 \implies \sin 2\theta = 1$. For $2\theta \in [0, 8\pi]$: $2\theta = \frac{\pi}{2}, \frac{5\pi}{2}, \frac{9\pi}{2}, \frac{13\pi}{2} \implies \theta = \frac{\pi}{4}, \frac{5\pi}{4}, \frac{9\pi}{4}, \frac{13\pi}{4}$. Sum $S = \frac{28\pi}{4} = 7\pi$. Hence $\frac{8S}{\pi} = 56$.

---

## Topic 14.5: Inverse Trigonometric Functions and Their Properties

### Full Detailed Explanation

#### Everyday Intuition
In Unit 01, you learned that a function has an **inverse** $f^{-1}$ ONLY when it is **bijective** (one-one and onto). Look back at the sine wave in Topic 14.4: it hits $y = \frac{1}{2}$ infinitely many times—so $\sin x$ is wildly **many-one** on $\mathbb{R}$!

To give $\sin, \cos, \tan$ a clean, unique inverse function, mathematicians simply **cut each wave down to one tiny piece** where it covers its full range **exactly once** without repeating! That official slice is called the **principal value branch**. Think of it like your phone calculator: when you type $\sin^{-1}(0.5)$, it refuses to give 100 answers—it always returns the single agreed answer **$30^\circ$ ($\frac{\pi}{6}$)**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Principal Value Branch Semicircles for Inverse Trigonometric Functions" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ak-u14t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Two-Semicircle Memory Map for All 6 Principal Value Branches</text>

  <!-- Left: Right Semicircle [-pi/2, pi/2] -->
  <line x1="80" y1="126" x2="250" y2="126" stroke="currentColor" stroke-width="1.2" marker-end="url(#ak-u14t5)"/>
  <line x1="150" y1="196" x2="150" y2="54" stroke="currentColor" stroke-width="1.2" marker-end="url(#ak-u14t5)"/>
  <circle cx="150" cy="126" r="56" fill="none" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <path d="M 150 70 A 56 56 0 0 1 150 182" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="3.2"/>
  <circle cx="150" cy="70" r="4" fill="#2563EB"/>
  <circle cx="150" cy="182" r="4" fill="#2563EB"/>
  <text x="160" y="64" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">+π/2</text>
  <text x="160" y="192" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">−π/2</text>
  <text x="215" y="119" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">0</text>
  <text x="165" y="211" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Right Half: sin⁻¹, tan⁻¹, cosec⁻¹</text>
  <text x="165" y="222" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Odd functions: f(−x) = −f(x)</text>

  <!-- Right: Top Semicircle [0, pi] -->
  <line x1="395" y1="146" x2="570" y2="146" stroke="currentColor" stroke-width="1.2" marker-end="url(#ak-u14t5)"/>
  <line x1="480" y1="186" x2="480" y2="54" stroke="currentColor" stroke-width="1.2" marker-end="url(#ak-u14t5)"/>
  <circle cx="480" cy="146" r="56" fill="none" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <path d="M 424 146 A 56 56 0 0 1 536 146" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="3.2"/>
  <circle cx="424" cy="146" r="4" fill="#0F9D58"/>
  <circle cx="536" cy="146" r="4" fill="#0F9D58"/>
  <text x="543" y="140" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">0</text>
  <text x="415" y="140" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#0F9D58">π</text>
  <text x="488" y="84" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">π/2</text>
  <text x="480" y="211" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Top Half: cos⁻¹, cot⁻¹, sec⁻¹</text>
  <text x="480" y="222" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Supplement rule: f(−x) = π − f(x)</text>
</svg>

1. **Domains & Principal Value Ranges (Memorize via the Two Semicircles Above!):**
   - **$\sin^{-1} x$:** Domain $[-1, 1]$, Range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ *(closed endpoints)*
   - **$\tan^{-1} x$:** Domain $\mathbb{R}$, Range $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ *(open endpoints)*
   - **$\operatorname{cosec}^{-1} x$:** Domain $(-\infty, -1] \cup [1, \infty)$, Range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right] - \{0\}$
   - **$\cos^{-1} x$:** Domain $[-1, 1]$, Range $[0, \pi]$ *(closed endpoints)*
   - **$\cot^{-1} x$:** Domain $\mathbb{R}$, Range $(0, \pi)$ *(open endpoints)*
   - **$\sec^{-1} x$:** Domain $(-\infty, -1] \cup [1, \infty)$, Range $[0, \pi] - \left\{\frac{\pi}{2}\right\}$

2. **Negative-Argument Identities (Follows Directly from the Two Semicircles!):**
   - **Right-half group (minus pulls straight out!):**
     - $\sin^{-1}(-x) = -\sin^{-1} x$
     - $\tan^{-1}(-x) = -\tan^{-1} x$
     - $\operatorname{cosec}^{-1}(-x) = -\operatorname{cosec}^{-1} x$
   - **Top-half group ($\pi$ minus rule!):**
     - $\cos^{-1}(-x) = \pi - \cos^{-1} x$
     - $\cot^{-1}(-x) = \pi - \cot^{-1} x$
     - $\sec^{-1}(-x) = \pi - \sec^{-1} x$

3. **Complementary-Pair Identities (Sum is Always $\frac{\pi}{2}$!):**
   - $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$, for all $x \in [-1, 1]$.
   - $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$, for all $x \in \mathbb{R}$.
   - $\sec^{-1} x + \operatorname{cosec}^{-1} x = \frac{\pi}{2}$, for all $|x| \ge 1$.

4. **Reciprocal Identities (Careful with $x < 0$ for $\cot^{-1}$!):**
   - $\operatorname{cosec}^{-1} x = \sin^{-1}\left(\frac{1}{x}\right)$ and $\sec^{-1} x = \cos^{-1}\left(\frac{1}{x}\right)$ for all $|x| \ge 1$.
   - $\cot^{-1} x = \tan^{-1}\left(\frac{1}{x}\right)$ **for $x > 0$**, and $\cot^{-1} x = \pi + \tan^{-1}\left(\frac{1}{x}\right)$ **for $x < 0$**!

5. **Cancellation Property Trap — $f^{-1}(f(\theta))$ Does NOT Always Equal $\theta$!**
   - $f(f^{-1}(x)) = x$ is **always true** for every $x$ in the domain of $f^{-1}$ (e.g., $\sin(\sin^{-1} x) = x$ for $x \in [-1, 1]$).
   - **HOWEVER**, $\sin^{-1}(\sin\theta) = \theta$ ONLY when $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$! If $\theta$ lies outside, shift by $2k\pi$ or $\pi - \theta$ until it lands **inside the principal branch**!
     - Example: $\sin^{-1}(\sin 5)$: since $5 \in \left(\frac{3\pi}{2}, 2\pi\right)$, shift by $-2\pi$: $5 - 2\pi \approx -1.28 \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, and $\sin(5 - 2\pi) = \sin 5$ $\implies \sin^{-1}(\sin 5) = 5 - 2\pi$!
     - Example: $\cos^{-1}(\cos 5)$: $\cos(2\pi - 5) = \cos 5$, and $2\pi - 5 \approx 1.28 \in [0, \pi]$ $\implies \cos^{-1}(\cos 5) = 2\pi - 5$!

6. **Addition Formula for $\tan^{-1} x + \tan^{-1} y$ (All 3 Cases!):**
   - For $xy < 1$: $\tan^{-1} x + \tan^{-1} y = \tan^{-1}\left(\frac{x + y}{1 - xy}\right)$.
   - For $x > 0,\ y > 0,\ xy > 1$: $\tan^{-1} x + \tan^{-1} y = \pi + \tan^{-1}\left(\frac{x + y}{1 - xy}\right)$ *(add $\pi$ because sum is in $(\frac{\pi}{2}, \pi)$!)*.
   - For $x < 0,\ y < 0,\ xy > 1$: $\tan^{-1} x + \tan^{-1} y = -\pi + \tan^{-1}\left(\frac{x + y}{1 - xy}\right)$.
   - Difference (for $xy > -1$): $\tan^{-1} x - \tan^{-1} y = \tan^{-1}\left(\frac{x - y}{1 + xy}\right)$.

7. **Double-Angle Conversions (Used Heavily in Calculus & JEE!):**
   - $2\tan^{-1} x = \sin^{-1}\left(\frac{2x}{1 + x^2}\right)$ (for $|x| \le 1$) $= \cos^{-1}\left(\frac{1 - x^2}{1 + x^2}\right)$ (for $x \ge 0$) $= \tan^{-1}\left(\frac{2x}{1 - x^2}\right)$ (for $|x| < 1$).

#### Formulas, Symbols & Conditions
- Triangle conversion trick (for positive $x$): write $\sin^{-1}\left(\frac{p}{h}\right) = \cos^{-1}\left(\frac{b}{h}\right) = \tan^{-1}\left(\frac{p}{b}\right)$ where $b = \sqrt{h^2 - p^2}$ (Pythagorean triples save huge time: $3\text{–}4\text{–}5$, $5\text{–}12\text{–}13$, $33\text{–}56\text{–}65$!).
- Complementary identities:
$$\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2} \quad (|x| \le 1), \qquad \tan^{-1} x + \cot^{-1} x = \frac{\pi}{2} \quad (x \in \mathbb{R})$$
- Telescoping $\tan^{-1}$ identity ($a_r a_{r-1} > -1$):
$$\tan^{-1}\left(\frac{a_r - a_{r-1}}{1 + a_r a_{r-1}}\right) = \tan^{-1}(a_r) - \tan^{-1}(a_{r-1})$$
- Note: Always remember $\sin^{-1} x$ means **arcsine**, NOT $\frac{1}{\sin x}$!

#### Common Mistakes & Traps
- **Trap 1 (Writing $\sin^{-1}(\sin 5) = 5$):** WRONG! $5$ radians is way outside $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \approx [-1.57, 1.57]$! Always check the numeric interval!
- **Trap 2 (Writing $\cot^{-1}(-1) = -\frac{\pi}{4}$):** WRONG! Range of $\cot^{-1}$ is **$(0, \pi)$**, NOT $(-\frac{\pi}{2}, \frac{\pi}{2})$! So $\cot^{-1}(-1) = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$!
- **Trap 3 (Using $\tan^{-1} x + \tan^{-1} y = \tan^{-1}\frac{x+y}{1-xy}$ when $xy > 1$):** For $x = 2, y = 3$, the formula gives $\tan^{-1}(-1) = -\frac{\pi}{4}$, which is impossible for two positive angles! Add $\pi$ to get $\frac{3\pi}{4}$.
- **Trap 4 (Domain mismatch after algebraic rewriting):** When solving an equation involving $\sin^{-1}$ or $\cos^{-1}$, check every final root against the original domain AND the original principal-value sign!

#### JEE Main Speed Shortcuts
- **Convert everything to $\tan^{-1}$:** For sums of mixed $\sin^{-1}, \cos^{-1}, \cot^{-1}$ of positive fractions, convert every term to $\tan^{-1}$ using right triangles and combine with $\frac{x + y}{1 - xy}$!
- **Quadratic completion for $(\sin^{-1} x)^2 + (\cos^{-1} x)^2$:** Substitute $\alpha = \sin^{-1} x$ and $\cos^{-1} x = \frac{\pi}{2} - \alpha$: it always reduces to **$2\left(\alpha - \frac{\pi}{4}\right)^2 + \frac{\pi^2}{8}$**! Minimum is $\frac{\pi^2}{8}$ at $\alpha = \frac{\pi}{4}$; maximum occurs at the endpoint **furthest** from $\frac{\pi}{4}$!
- **$\sec^2(\tan^{-1}\alpha) = 1 + \alpha^2$ and $\operatorname{cosec}^2(\cot^{-1}\beta) = 1 + \beta^2$:** Instant algebraic conversion with zero triangles needed!

---

### Solved Examples (Topic 14.5)

#### Example 1 (Basic Foundation)
**Question:** Find the principal values of (i) $\sin^{-1}\left(-\frac{1}{2}\right)$, (ii) $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right)$, and (iii) $\cot^{-1}(-1)$.
**Solution:**
- Step 1: (i) Right-half group: $\sin^{-1}\left(-\frac{1}{2}\right) = -\sin^{-1}\left(\frac{1}{2}\right) = -\frac{\pi}{6} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
- Step 2: (ii) Top-half group: $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right) = \pi - \cos^{-1}\left(\frac{\sqrt{3}}{2}\right) = \pi - \frac{\pi}{6} = \frac{5\pi}{6} \in [0, \pi]$.
- Step 3: (iii) Top-half group: $\cot^{-1}(-1) = \pi - \cot^{-1}(1) = \pi - \frac{\pi}{4} = \frac{3\pi}{4} \in (0, \pi)$.

#### Example 2 (Basic Foundation)
**Question:** Evaluate $\sin^{-1}\left(\sin\frac{3\pi}{4}\right)$ and $\cos^{-1}\left(\cos\frac{7\pi}{6}\right)$.
**Solution:**
- Step 1: $\frac{3\pi}{4}$ is outside $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Use $\sin\frac{3\pi}{4} = \sin\left(\pi - \frac{\pi}{4}\right) = \sin\frac{\pi}{4}$. Since $\frac{\pi}{4} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, answer is $\frac{\pi}{4}$.
- Step 2: $\frac{7\pi}{6}$ is outside $[0, \pi]$. Use $\cos\frac{7\pi}{6} = \cos\left(2\pi - \frac{7\pi}{6}\right) = \cos\frac{5\pi}{6}$. Since $\frac{5\pi}{6} \in [0, \pi]$, answer is $\frac{5\pi}{6}$.

#### Example 3 (Application)
**Question:** Evaluate $\tan^{-1}(1) + \tan^{-1}(2) + \tan^{-1}(3)$.
**Solution:**
- Step 1: Check $xy$ for $\tan^{-1}(2) + \tan^{-1}(3)$: $2 \times 3 = 6 > 1$ (positive case, add $\pi$!).
- Step 2: $\tan^{-1}(2) + \tan^{-1}(3) = \pi + \tan^{-1}\left(\frac{2 + 3}{1 - 6}\right) = \pi + \tan^{-1}(-1) = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$.
- Step 3: Add $\tan^{-1}(1) = \frac{\pi}{4}$: $\frac{\pi}{4} + \frac{3\pi}{4} = \pi$.

#### Example 4 (Application)
**Question:** Find the value of $\sec^2(\tan^{-1} 2) + \operatorname{cosec}^2(\cot^{-1} 3)$.
**Solution:**
- Step 1: $\sec^2(\tan^{-1} 2) = 1 + \tan^2(\tan^{-1} 2) = 1 + 2^2 = 5$.
- Step 2: $\operatorname{cosec}^2(\cot^{-1} 3) = 1 + \cot^2(\cot^{-1} 3) = 1 + 3^2 = 10$.
- Step 3: Sum $= 5 + 10 = 15$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the domain of $f(x) = \sin^{-1}(2x - 3) + \cos^{-1}(x - 1)$.
**Solution:**
- Step 1: From $\sin^{-1}(2x - 3)$: $-1 \le 2x - 3 \le 1 \implies 2 \le 2x \le 4 \implies 1 \le x \le 2$.
- Step 2: From $\cos^{-1}(x - 1)$: $-1 \le x - 1 \le 1 \implies 0 \le x \le 2$.
- Step 3: Intersection of $[1, 2]$ and $[0, 2]$ is $[1, 2]$.

---

### Try These (Topic 14.5)

1. **[Conceptual]** The principal value of $\cos^{-1}\left(-\frac{1}{2}\right)$ is:
a) $-\frac{\pi}{3}$
b) $\frac{\pi}{3}$
c) $\frac{2\pi}{3}$
d) $\frac{4\pi}{3}$

2. **[Conceptual]** The principal value of $\tan^{-1}(-\sqrt{3})$ is:
a) $\frac{2\pi}{3}$
b) $-\frac{\pi}{3}$
c) $\frac{5\pi}{3}$
d) $-\frac{\pi}{6}$

3. **[Conceptual]** The value of $\sin^{-1}\left(\sin\frac{2\pi}{3}\right)$ is:
a) $\frac{2\pi}{3}$
b) $-\frac{\pi}{3}$
c) $\frac{\pi}{3}$
d) $\frac{\pi}{6}$

4. **[Conceptual]** If $\sin^{-1} x + \sin^{-1} y = \frac{2\pi}{3}$, then $\cos^{-1} x + \cos^{-1} y$ equals:
a) $\frac{\pi}{3}$
b) $\frac{2\pi}{3}$
c) $\frac{\pi}{6}$
d) $\frac{\pi}{2}$

5. **[Conceptual]** The value of $\tan^{-1}\left(\frac{1}{2}\right) + \tan^{-1}\left(\frac{1}{3}\right)$ is:
a) $\frac{\pi}{6}$
b) $\frac{\pi}{4}$
c) $\frac{\pi}{3}$
d) $\frac{\pi}{2}$

6. **[Conceptual]** The value of $\cos\left(\sin^{-1}\frac{3}{5}\right)$ is:
a) $\frac{3}{4}$
b) $\frac{4}{5}$
c) $\frac{5}{4}$
d) $\frac{3}{5}$

7. **[Conceptual]** The domain of $f(x) = \sin^{-1}(3x - 2)$ is:
a) $[-1, 1]$
b) $\left[\frac{1}{3}, 1\right]$
c) $\left[-\frac{1}{3}, 1\right]$
d) $[0, 1]$

8. **[Conceptual]** The value of $\sin\left(\frac{\pi}{3} - \sin^{-1}\left(-\frac{1}{2}\right)\right)$ is:
a) $\frac{1}{2}$
b) $\frac{\sqrt{3}}{2}$
c) $1$
d) $0$

9. **[Conceptual]** The value of $\cot^{-1}\left(-\frac{1}{\sqrt{3}}\right)$ is:
a) $-\frac{\pi}{3}$
b) $\frac{2\pi}{3}$
c) $\frac{5\pi}{6}$
d) $-\frac{\pi}{6}$

10. **[Conceptual]** If $\sin^{-1} x = \frac{\pi}{5}$ for some $x \in (-1, 1)$, then the value of $\cos^{-1} x$ is:
a) $\frac{3\pi}{10}$
b) $\frac{4\pi}{5}$
c) $\frac{2\pi}{5}$
d) $\frac{\pi}{10}$

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Considering the principal values of inverse trigonometric functions, the value of $\tan\left(2\sin^{-1}\left(\frac{2}{\sqrt{13}}\right) - 2\cos^{-1}\left(\frac{3}{\sqrt{10}}\right)\right)$ is equal to:
a) $\frac{16}{63}$
b) $-\frac{33}{56}$
c) $-\frac{16}{63}$
d) $\frac{33}{56}$

12. **[JEE Main 2026 Jan — 24 Jan Shift 2]** If the domain of the function $f(x) = \sin^{-1}\left(\frac{1}{x^2 - 2x - 2}\right)$ is $(-\infty, \alpha] \cup [\beta, \gamma] \cup [\delta, \infty)$, then $\alpha + \beta + \gamma + \delta$ is equal to:
a) $2$
b) $3$
c) $4$
d) $5$

13. **[JEE Main 2024 Jan — 31 Jan Shift 2]** If $a = \sin^{-1}(\sin 5)$ and $b = \cos^{-1}(\cos 5)$, then $a^2 + b^2$ is equal to:
a) $4\pi^2 + 25$
b) $8\pi^2 - 40\pi + 50$
c) $4\pi^2 - 20\pi + 50$
d) $25$

14. **[JEE Main 2025 Jan]** $\cos\left(\sin^{-1}\frac{3}{5} + \sin^{-1}\frac{5}{13} + \sin^{-1}\frac{33}{65}\right)$ is equal to:
a) $1$
b) $0$
c) $\frac{32}{65}$
d) $\frac{33}{65}$

15. **[JEE Main 2026 Jan — 22 Jan Shift 1]** The number of solutions of $\tan^{-1}(4x) + \tan^{-1}(6x) = \frac{\pi}{6}$, where $-\frac{1}{2\sqrt{6}} < x < \frac{1}{2\sqrt{6}}$, is equal to:
a) $3$
b) $0$
c) $2$
d) $1$

### Answer Key (Topic 14.5)

1. c
2. b
3. c
4. a
5. b
6. b
7. b
8. c
9. b
10. a
11. d
12. c
13. b
14. b
15. d

### Step-by-Step Solutions (Topic 14.5)

1. **c:** Top-half group: $\pi - \cos^{-1}\left(\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$.
2. **b:** Right-half group: $-\tan^{-1}(\sqrt{3}) = -\frac{\pi}{3}$.
3. **c:** $\sin\frac{2\pi}{3} = \sin\left(\pi - \frac{\pi}{3}\right) = \sin\frac{\pi}{3}$. Since $\frac{\pi}{3} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, answer is $\frac{\pi}{3}$.
4. **a:** $(\sin^{-1} x + \cos^{-1} x) + (\sin^{-1} y + \cos^{-1} y) = \frac{\pi}{2} + \frac{\pi}{2} = \pi$. Subtract $\frac{2\pi}{3}$: $\cos^{-1} x + \cos^{-1} y = \frac{\pi}{3}$.
5. **b:** Here $xy = \frac{1}{6} < 1$, so $\tan^{-1}\left(\frac{1/2 + 1/3}{1 - 1/6}\right) = \tan^{-1}\left(\frac{5/6}{5/6}\right) = \tan^{-1}(1) = \frac{\pi}{4}$.
6. **b:** Right triangle $3\text{–}4\text{–}5$: $\cos\theta = \frac{4}{5}$.
7. **b:** $-1 \le 3x - 2 \le 1 \implies 1 \le 3x \le 3 \implies \frac{1}{3} \le x \le 1$.
8. **c:** $\sin^{-1}\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$, so $\sin\left(\frac{\pi}{3} - \left(-\frac{\pi}{6}\right)\right) = \sin\left(\frac{\pi}{2}\right) = 1$.
9. **b:** Top-half group: $\pi - \cot^{-1}\left(\frac{1}{\sqrt{3}}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$.
10. **a:** $\cos^{-1} x = \frac{\pi}{2} - \frac{\pi}{5} = \frac{3\pi}{10}$.
11. **d:** Let $\alpha = \sin^{-1}\left(\frac{2}{\sqrt{13}}\right) \implies \tan\alpha = \frac{2}{3} \implies \tan 2\alpha = \frac{2(2/3)}{1 - 4/9} = \frac{4/3}{5/9} = \frac{12}{5}$. Let $\gamma = \cos^{-1}\left(\frac{3}{\sqrt{10}}\right) \implies \tan\gamma = \frac{1}{3} \implies \tan 2\gamma = \frac{2(1/3)}{1 - 1/9} = \frac{2/3}{8/9} = \frac{3}{4}$. Thus $\tan(2\alpha - 2\gamma) = \frac{12/5 - 3/4}{1 + (12/5)(3/4)} = \frac{(48 - 15)/20}{(20 + 36)/20} = \frac{33}{56}$.
12. **c:** We need $|x^2 - 2x - 2| \ge 1$. Case 1: $x^2 - 2x - 2 \ge 1 \implies (x - 3)(x + 1) \ge 0 \implies x \le -1$ or $x \ge 3$. Case 2: $x^2 - 2x - 2 \le -1 \implies (x - 1)^2 \le 2 \implies 1 - \sqrt{2} \le x \le 1 + \sqrt{2}$. Domain $= (-\infty, -1] \cup [1 - \sqrt{2}, 1 + \sqrt{2}] \cup [3, \infty)$. Thus $\alpha + \beta + \gamma + \delta = -1 + (1 - \sqrt{2}) + (1 + \sqrt{2}) + 3 = 4$.
13. **b:** Since $2\pi \approx 6.28$, $a = \sin^{-1}(\sin 5) = 5 - 2\pi$ ($\approx -1.28 \in [-\frac{\pi}{2}, \frac{\pi}{2}]$) and $b = \cos^{-1}(\cos 5) = 2\pi - 5$ ($\approx 1.28 \in [0, \pi]$). Therefore $a^2 + b^2 = (5 - 2\pi)^2 + (2\pi - 5)^2 = 2(2\pi - 5)^2 = 8\pi^2 - 40\pi + 50$.
14. **b:** Convert using Pythagorean triples ($3\text{–}4\text{–}5$, $5\text{–}12\text{–}13$, $33\text{–}56\text{–}65$): $\tan^{-1}\frac{3}{4} + \tan^{-1}\frac{5}{12} + \tan^{-1}\frac{33}{56}$. For the first two, $xy = \frac{15}{48} < 1$: $\tan^{-1}\left(\frac{3/4 + 5/12}{1 - 15/48}\right) = \tan^{-1}\left(\frac{14/12}{33/48}\right) = \tan^{-1}\left(\frac{56}{33}\right) = \cot^{-1}\left(\frac{33}{56}\right)$. Adding $\tan^{-1}\left(\frac{33}{56}\right)$ gives $\frac{\pi}{2}$. Hence $\cos\left(\frac{\pi}{2}\right) = 0$.
15. **d:** On $\left(-\frac{1}{2\sqrt{6}}, \frac{1}{2\sqrt{6}}\right)$, we have $24x^2 < 1$, so the direct $\tan^{-1}$ addition formula applies: $\tan^{-1}\left(\frac{10x}{1 - 24x^2}\right) = \frac{\pi}{6} \implies \frac{10x}{1 - 24x^2} = \frac{1}{\sqrt{3}} \implies 24x^2 + 10\sqrt{3}x - 1 = 0$. Roots: $x = \frac{-10\sqrt{3} \pm \sqrt{300 + 96}}{48} = \frac{-5\sqrt{3} \pm 3\sqrt{11}}{24}$. Check magnitudes against $\frac{1}{2\sqrt{6}} \approx 0.204$: $\frac{-5\sqrt{3} + 3\sqrt{11}}{24} \approx \frac{-8.66 + 9.95}{24} \approx 0.054$ (inside!), while $\frac{-5\sqrt{3} - 3\sqrt{11}}{24} \approx -0.776$ (outside!). Thus exactly **$1$ solution**.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

*(Questions 1–20 are authentic JEE Main 2021–2026 PYQs from `sample_papers_jee` with zero overlap against any Try These section above. Questions 21–40 are JEE Main-level conceptual and speed practice questions.)*

1. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Let the maximum value of $(\sin^{-1} x)^2 + (\cos^{-1} x)^2$ for $x \in \left[-\frac{\sqrt{3}}{2}, \frac{1}{\sqrt{2}}\right]$ be $\frac{m}{n}\pi^2$, where $\gcd(m, n) = 1$. Then $m + n$ is equal to:
a) $53$
b) $61$
c) $65$
d) $71$

2. **[JEE Main 2026 Jan — 21 Jan Shift 1]** If the domain of the function $f(x) = \cos^{-1}\left(\frac{2x - 5}{11 - 3x}\right) + \sin^{-1}(2x^2 - 3x + 1)$ is the interval $[\alpha, \beta]$, then $\alpha + 2\beta$ is equal to:
a) $3$
b) $5$
c) $1$
d) $2$

3. **[JEE Main 2026 Jan — 24 Jan Shift 1]** The value of $\frac{\sqrt{3}\operatorname{cosec} 20^\circ - \sec 20^\circ}{\cos 20^\circ \cos 40^\circ \cos 60^\circ \cos 80^\circ}$ is equal to:
a) $16$
b) $32$
c) $64$
d) $12$

4. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Let $\cos(\alpha + \beta) = -\frac{1}{10}$ and $\sin(\alpha - \beta) = \frac{3}{8}$, where $0 < \alpha < \frac{\pi}{3}$ and $0 < \beta < \frac{\pi}{4}$. If $\tan 2\alpha = \frac{3(1 - r\sqrt{5})}{\sqrt{11}(s + \sqrt{5})}$, $r, s \in \mathbb{N}$, then $r + s$ is equal to:
a) $18$
b) $20$
c) $22$
d) $24$

5. **[JEE Main 2025 Apr]** The value of $\cot^{-1}\left(\frac{\sqrt{1 + \tan^2(2)} - 1}{\tan(2)}\right) - \cot^{-1}\left(\frac{\sqrt{1 + \tan^2(1/2)} + 1}{\tan(1/2)}\right)$ is equal to:
a) $\pi - \frac{5}{4}$
b) $\pi - \frac{3}{4}$
c) $\pi + \frac{3}{4}$
d) $\pi + \frac{5}{4}$

6. **[JEE Main 2025 Apr]** If $y = \cos\left(\frac{\pi}{3} + \cos^{-1}\frac{x}{2}\right)$, then $(x - y)^2 + 3y^2$ is equal to:
a) $1$
b) $2$
c) $3$
d) $4$

7. **[JEE Main 2025 Apr]** Considering the principal values of the inverse trigonometric functions, $\sin^{-1}\left(\frac{\sqrt{3}}{2}x + \frac{1}{2}\sqrt{1 - x^2}\right)$ for $-\frac{1}{2} < x < \frac{1}{\sqrt{2}}$ is equal to:
a) $\frac{\pi}{3} + \sin^{-1} x$
b) $\frac{\pi}{6} + \sin^{-1} x$
c) $-\frac{5\pi}{6} - \sin^{-1} x$
d) $\frac{5\pi}{6} - \sin^{-1} x$

8. **[JEE Main 2025 Apr]** The sum of the infinite series $\cot^{-1}\left(\frac{7}{4}\right) + \cot^{-1}\left(\frac{19}{4}\right) + \cot^{-1}\left(\frac{39}{4}\right) + \cot^{-1}\left(\frac{67}{4}\right) + \dots$ is:
a) $\frac{\pi}{2} + \tan^{-1}\left(\frac{1}{2}\right)$
b) $\frac{\pi}{2} - \cot^{-1}\left(\frac{1}{2}\right)$
c) $\frac{\pi}{2} + \cot^{-1}\left(\frac{1}{2}\right)$
d) $\frac{\pi}{2} - \tan^{-1}\left(\frac{1}{2}\right)$

9. **[JEE Main 2025 Apr]** If $\theta \in [-2\pi, 2\pi]$, then the number of solutions of $2\sqrt{2}\cos^2\theta + (2 - \sqrt{6})\cos\theta - \sqrt{3} = 0$ is equal to:
a) $12$
b) $6$
c) $8$
d) $10$

10. **[JEE Main 2025 Apr]** If $10\sin^4\theta + 15\cos^4\theta = 6$, then the value of $\frac{27\operatorname{cosec}^6\theta + 8\sec^6\theta}{16\sec^8\theta}$ is:
a) $\frac{2}{5}$
b) $\frac{3}{5}$
c) $\frac{3}{4}$
d) $\frac{1}{5}$

11. **[JEE Main 2025 Jan]** If for some $\alpha, \beta$ with $\alpha \le \beta$, $\alpha + \beta = 8$ and $\sec^2(\tan^{-1}\alpha) + \operatorname{cosec}^2(\cot^{-1}\beta) = 36$, then $\alpha^2 + \beta$ is:
a) $12$
b) $14$
c) $18$
d) $28$

12. **[JEE Main 2025 Jan]** Using the principal values of the inverse trigonometric functions, the sum of the maximum and the minimum values of $16\left((\sec^{-1} x)^2 + (\operatorname{cosec}^{-1} x)^2\right)$ is:
a) $24\pi^2$
b) $22\pi^2$
c) $31\pi^2$
d) $18\pi^2$

13. **[JEE Main 2024 Apr — 08 Apr Shift 2]** If the value of $\frac{3\cos 36^\circ + 5\sin 18^\circ}{5\cos 36^\circ - 3\sin 18^\circ}$ is $\frac{a\sqrt{5} - b}{c}$, where $a, b, c$ are natural numbers and $\gcd(a, c) = 1$, then $a + b + c$ is equal to:
a) $40$
b) $52$
c) $50$
d) $54$

14. **[JEE Main 2024 Apr — 09 Apr Shift 1]** Let $|\cos\theta \cos(60^\circ - \theta) \cos(60^\circ + \theta)| \le \frac{1}{8}$, $\theta \in [0, 2\pi]$. Then the sum of all $\theta \in [0, 2\pi]$, where $\cos 3\theta$ attains its maximum value, is:
a) $15\pi$
b) $18\pi$
c) $6\pi$
d) $9\pi$

15. **[JEE Main 2024 Apr — 06 Apr Shift 1]** For $n \in \mathbb{N}$, if $\cot^{-1} 3 + \cot^{-1} 4 + \cot^{-1} 5 + \cot^{-1} n = \frac{\pi}{4}$, then $n$ is equal to:
a) $37$
b) $43$
c) $47$
d) $51$

16. **[JEE Main 2024 Jan — 27 Jan Shift 2]** Considering only the principal values of inverse trigonometric functions, the number of positive real values of $x$ satisfying $\tan^{-1}(x) + \tan^{-1}(2x) = \frac{\pi}{4}$ is:
a) More than $2$
b) $1$
c) $2$
d) $0$

17. **[JEE Main 2024 Jan — 01 Feb Shift 2]** The number of solutions of the equation $4\sin^2 x - 4\cos^3 x + 9 - 4\cos x = 0$, $x \in [-2\pi, 2\pi]$, is:
a) $1$
b) $3$
c) $2$
d) $0$

18. **[JEE Main 2021 Aug — 27 Aug Shift 2]** Let $M$ and $m$ respectively be the maximum and minimum values of the function $f(x) = \tan^{-1}(\sin x + \cos x)$ in $\left[0, \frac{\pi}{2}\right]$. Then the value of $\tan(M - m)$ is equal to:
a) $2 + \sqrt{3}$
b) $2 - \sqrt{3}$
c) $3 + 2\sqrt{2}$
d) $3 - 2\sqrt{2}$

19. **[JEE Main 2021 Aug — 26 Aug Shift 2]** If $\sum_{r=1}^{50} \tan^{-1}\left(\frac{1}{2r^2}\right) = p$, then the value of $\tan p$ is:
a) $\frac{101}{102}$
b) $\frac{50}{51}$
c) $\frac{100}{101}$
d) $\frac{51}{50}$

20. **[JEE Main 2021 Jul — 25 Jul Shift 1]** The sum of all values of $x$ in $[0, 2\pi]$ for which $\sin x + \sin 2x + \sin 3x + \sin 4x = 0$ is equal to:
a) $8\pi$
b) $11\pi$
c) $12\pi$
d) $9\pi$

21. **[Practice]** The value of $\cos 105^\circ + \sin 105^\circ$ is:
a) $\frac{1}{\sqrt{2}}$
b) $\frac{\sqrt{3}}{\sqrt{2}}$
c) $\frac{1}{2}$
d) $\sqrt{2}$

22. **[Practice]** If $\sin A + \cos A = \frac{7}{5}$ and $0 < A < \frac{\pi}{2}$, then $\sin 2A$ equals:
a) $\frac{12}{25}$
b) $\frac{24}{25}$
c) $\frac{7}{25}$
d) $\frac{49}{25}$

23. **[Practice]** The value of $\tan 15^\circ + \cot 15^\circ$ is:
a) $2$
b) $4$
c) $2\sqrt{3}$
d) $4\sqrt{3}$

24. **[Practice]** If $\sec\theta = -\frac{13}{5}$ and $\theta \in \left(\pi, \frac{3\pi}{2}\right)$, then $\sin\theta + \tan\theta$ equals:
a) $\frac{96}{65}$
b) $-\frac{96}{65}$
c) $\frac{216}{65}$
d) $-\frac{216}{65}$

25. **[Practice]** The value of $\sin 10^\circ \sin 50^\circ \sin 70^\circ$ is:
a) $\frac{1}{4}$
b) $\frac{1}{8}$
c) $\frac{1}{16}$
d) $\frac{\sqrt{3}}{8}$

26. **[Practice]** The minimum value of $25\cos^2 x + 9\sec^2 x$ (where $\cos x \neq 0$) is:
a) $34$
b) $30$
c) $15$
d) $64$

27. **[Practice]** The value of $\cos 36^\circ \cos 72^\circ$ is:
a) $\frac{1}{2}$
b) $\frac{1}{4}$
c) $\frac{1}{8}$
d) $\frac{\sqrt{5}}{4}$

28. **[Practice]** The general solution of $\cos 2x = \frac{1}{\sqrt{2}}$ is ($n \in \mathbb{Z}$):
a) $n\pi \pm \frac{\pi}{8}$
b) $2n\pi \pm \frac{\pi}{4}$
c) $n\pi \pm \frac{\pi}{4}$
d) $2n\pi \pm \frac{\pi}{8}$

29. **[Practice]** The number of solutions of $\sin 2x = \cos x$ in $[0, 2\pi)$ is:
a) $2$
b) $3$
c) $4$
d) $5$

30. **[Practice]** The number of solutions of $\tan x = 2\sin x$ in $[0, \pi]$ is:
a) $1$
b) $2$
c) $3$
d) $4$

31. **[Practice]** The principal value of $\sec^{-1}(-2)$ is:
a) $-\frac{\pi}{3}$
b) $\frac{2\pi}{3}$
c) $\frac{4\pi}{3}$
d) $\frac{5\pi}{6}$

32. **[Practice]** The value of $\cos^{-1}\left(\cos\frac{13\pi}{6}\right)$ is:
a) $\frac{13\pi}{6}$
b) $\frac{\pi}{6}$
c) $-\frac{\pi}{6}$
d) $\frac{5\pi}{6}$

33. **[Practice]** The value of $\tan^{-1}(2) + \tan^{-1}(3)$ is:
a) $-\frac{\pi}{4}$
b) $\frac{\pi}{4}$
c) $\frac{3\pi}{4}$
d) $\frac{5\pi}{4}$

34. **[Practice]** The value of $\sin\left(2\tan^{-1}\frac{3}{4}\right)$ is:
a) $\frac{3}{5}$
b) $\frac{6}{5}$
c) $\frac{24}{25}$
d) $\frac{7}{25}$

35. **[Practice]** The range of $f(x) = \cos^{-1}(x) - \sin^{-1}(x)$ for $x \in [-1, 1]$ is:
a) $[-\pi, \pi]$
b) $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$
c) $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$
d) $[0, \pi]$

36. **[Practice]** If $\sin^{-1} x - \cos^{-1} x = \frac{\pi}{6}$, then $x$ equals:
a) $\frac{1}{2}$
b) $\frac{\sqrt{3}}{2}$
c) $\frac{1}{\sqrt{2}}$
d) $1$

37. **[Practice]** The value of $\tan\left(\frac{1}{2}\cos^{-1}\frac{3}{5}\right)$ is:
a) $\frac{1}{2}$
b) $\frac{1}{3}$
c) $\frac{2}{3}$
d) $2$

38. **[Practice]** The value of $\frac{\sin 3x}{\sin x} - \frac{\cos 3x}{\cos x}$ (where defined) equals:
a) $0$
b) $1$
c) $2$
d) $4$

39. **[Practice]** The number of real solutions of $2\sin^2 x - 5\sin x + 2 = 0$ in $[0, 3\pi]$ is:
a) $2$
b) $3$
c) $4$
d) $6$

40. **[Practice]** The exact value of $\cot^{-1}\left(\frac{1}{2}\right) + \cot^{-1}\left(\frac{1}{3}\right)$ is:
a) $\frac{\pi}{4}$
b) $\frac{\pi}{2}$
c) $\frac{3\pi}{4}$
d) $\pi$

### Answer Key (Unit-End Practice Set)

1. c
2. a
3. c
4. b
5. a
6. c
7. b
8. d
9. c
10. a
11. b
12. b
13. b
14. c
15. c
16. b
17. d
18. d
19. b
20. d
21. a
22. b
23. b
24. a
25. b
26. b
27. b
28. a
29. c
30. c
31. b
32. b
33. c
34. c
35. b
36. b
37. a
38. c
39. c
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **c:** Let $\alpha = \sin^{-1} x$, so $\cos^{-1} x = \frac{\pi}{2} - \alpha$. Then $f(x) = \alpha^2 + \left(\frac{\pi}{2} - \alpha\right)^2 = 2\left(\alpha - \frac{\pi}{4}\right)^2 + \frac{\pi^2}{8}$. For $x \in \left[-\frac{\sqrt{3}}{2}, \frac{1}{\sqrt{2}}\right]$, $\alpha \in \left[-\frac{\pi}{3}, \frac{\pi}{4}\right]$. The endpoint furthest from $\frac{\pi}{4}$ is $\alpha = -\frac{\pi}{3}$. Maximum $= 2\left(-\frac{\pi}{3} - \frac{\pi}{4}\right)^2 + \frac{\pi^2}{8} = 2\left(\frac{7\pi}{12}\right)^2 + \frac{\pi^2}{8} = \frac{49\pi^2}{72} + \frac{9\pi^2}{72} = \frac{58\pi^2}{72} = \frac{29\pi^2}{36}$. Since $\gcd(29, 36) = 1$, $m + n = 29 + 36 = 65$.
2. **a:** For $\cos^{-1}\left(\frac{2x - 5}{11 - 3x}\right)$: $-1 \le \frac{2x - 5}{11 - 3x} \le 1$ gives $\frac{6 - x}{11 - 3x} \ge 0$ and $\frac{5x - 16}{11 - 3x} \le 0$. Combining yields $x \le \frac{16}{5}$ or $x \ge 6$. For $\sin^{-1}(2x^2 - 3x + 1)$: $2x^2 - 3x + 1 \ge -1 \iff 2x^2 - 3x + 2 \ge 0$ (always true since $D = 9 - 16 < 0$), and $2x^2 - 3x + 1 \le 1 \iff x(2x - 3) \le 0 \iff 0 \le x \le \frac{3}{2}$. Intersecting both gives $\left[0, \frac{3}{2}\right]$, so $\alpha = 0,\ \beta = \frac{3}{2} \implies \alpha + 2\beta = 3$.
3. **c:** Numerator: $\frac{\sqrt{3}\cos 20^\circ - \sin 20^\circ}{\sin 20^\circ \cos 20^\circ} = \frac{2\left(\frac{\sqrt{3}}{2}\cos 20^\circ - \frac{1}{2}\sin 20^\circ\right)}{\frac{1}{2}\sin 40^\circ} = \frac{4\cos 50^\circ}{\sin 40^\circ} = 4$. Denominator: $\cos 60^\circ (\cos 20^\circ \cos 40^\circ \cos 80^\circ) = \frac{1}{2} \cdot \frac{\sin 160^\circ}{2^3 \sin 20^\circ} = \frac{1}{16}$. Ratio $= \frac{4}{1/16} = 64$.
4. **b:** Note $\alpha + \beta \in (0, \frac{7\pi}{12})$ with $\cos(\alpha + \beta) = -\frac{1}{10} \implies \alpha + \beta \in$ Q II, so $\sin(\alpha + \beta) = \frac{\sqrt{99}}{10} = \frac{3\sqrt{11}}{10}$ and $\tan(\alpha + \beta) = -3\sqrt{11}$. Also $\alpha - \beta \in (-\frac{\pi}{4}, \frac{\pi}{3})$ with $\sin(\alpha - \beta) = \frac{3}{8} \implies \cos(\alpha - \beta) = \frac{\sqrt{55}}{8}$ and $\tan(\alpha - \beta) = \frac{3}{\sqrt{55}}$. Thus $\tan 2\alpha = \tan[(\alpha + \beta) + (\alpha - \beta)] = \frac{-3\sqrt{11} + \frac{3}{\sqrt{55}}}{1 + \frac{9\sqrt{11}}{\sqrt{55}}} = \frac{3(1 - 11\sqrt{5})}{\sqrt{11}(9 + \sqrt{5})}$. Hence $r = 11,\ s = 9 \implies r + s = 20$.
5. **a:** Since $2\text{ rad} \in (\frac{\pi}{2}, \pi)$, $\sec 2 < 0$, so $\sqrt{1 + \tan^2 2} = |\sec 2| = -\sec 2$. First fraction: $\frac{-\sec 2 - 1}{\tan 2} = \frac{-1 - \cos 2}{\sin 2} = \frac{-2\cos^2 1}{2\sin 1\cos 1} = -\cot 1 \implies \cot^{-1}(-\cot 1) = \pi - 1$. Since $\frac{1}{2}\text{ rad} \in (0, \frac{\pi}{2})$, $\sec\frac{1}{2} > 0$. Second fraction: $\frac{\sec(1/2) + 1}{\tan(1/2)} = \frac{1 + \cos(1/2)}{\sin(1/2)} = \cot\frac{1}{4} \implies \cot^{-1}(\cot\frac{1}{4}) = \frac{1}{4}$. Difference $= (\pi - 1) - \frac{1}{4} = \pi - \frac{5}{4}$.
6. **c:** Expand $\cos\left(\frac{\pi}{3} + \cos^{-1}\frac{x}{2}\right) = \frac{1}{2}\cdot\frac{x}{2} - \frac{\sqrt{3}}{2}\sqrt{1 - \frac{x^2}{4}} = \frac{x - \sqrt{3}\sqrt{4 - x^2}}{4}$. Thus $4y - x = -\sqrt{3}\sqrt{4 - x^2}$. Square both sides: $16y^2 - 8xy + x^2 = 12 - 3x^2 \implies 4x^2 - 8xy + 16y^2 = 12$. Divide by $4$: $x^2 - 2xy + 4y^2 = 3 \implies (x - y)^2 + 3y^2 = 3$.
7. **b:** Put $x = \sin\theta$. Since $-\frac{1}{2} < x < \frac{1}{\sqrt{2}}$, we have $-\frac{\pi}{6} < \theta < \frac{\pi}{4}$, so $\cos\theta = \sqrt{1 - x^2} > 0$. Expression becomes $\sin^{-1}\left(\sin\theta\cos\frac{\pi}{6} + \cos\theta\sin\frac{\pi}{6}\right) = \sin^{-1}\left(\sin\left(\theta + \frac{\pi}{6}\right)\right)$. Since $0 < \theta + \frac{\pi}{6} < \frac{5\pi}{12} < \frac{\pi}{2}$, it lies in the principal branch! Result $= \theta + \frac{\pi}{6} = \frac{\pi}{6} + \sin^{-1} x$.
8. **d:** Notice the $n$-th term ($n \ge 1$) is $\cot^{-1}\left(\frac{4n^2 + 3}{4}\right) = \tan^{-1}\left(\frac{1}{n^2 + \frac{3}{4}}\right) = \tan^{-1}\left(\frac{\left(n + \frac{1}{2}\right) - \left(n - \frac{1}{2}\right)}{1 + \left(n + \frac{1}{2}\right)\left(n - \frac{1}{2}\right)}\right) = \tan^{-1}\left(n + \frac{1}{2}\right) - \tan^{-1}\left(n - \frac{1}{2}\right)$. Summing $n = 1$ to $\infty$ telescopes to $\lim_{n\to\infty} \tan^{-1}\left(n + \frac{1}{2}\right) - \tan^{-1}\left(\frac{1}{2}\right) = \frac{\pi}{2} - \tan^{-1}\left(\frac{1}{2}\right)$.
9. **c:** Factor $(2\cos\theta - \sqrt{3})(\sqrt{2}\cos\theta + 1) = 0 \implies \cos\theta = \frac{\sqrt{3}}{2}$ or $\cos\theta = -\frac{1}{\sqrt{2}}$. On $[-2\pi, 2\pi]$ ($2$ full cycles), each equation has $4$ solutions. Total $= 4 + 4 = 8$.
10. **a:** Put $t = \sin^2\theta$: $10t^2 + 15(1 - t)^2 = 6 \implies 25t^2 - 30t + 9 = 0 \implies (5t - 3)^2 = 0 \implies \sin^2\theta = \frac{3}{5}$ and $\cos^2\theta = \frac{2}{5}$. Hence $\operatorname{cosec}^2\theta = \frac{5}{3}$ and $\sec^2\theta = \frac{5}{2}$. Substitute: $\frac{27(125/27) + 8(125/8)}{16(625/16)} = \frac{125 + 125}{625} = \frac{250}{625} = \frac{2}{5}$.
11. **b:** Use $\sec^2(\tan^{-1}\alpha) = 1 + \alpha^2$ and $\operatorname{cosec}^2(\cot^{-1}\beta) = 1 + \beta^2$: $(1 + \alpha^2) + (1 + \beta^2) = 36 \implies \alpha^2 + \beta^2 = 34$. With $\alpha + \beta = 8$: $64 = 34 + 2\alpha\beta \implies \alpha\beta = 15$. Thus $\{\alpha, \beta\} = \{3, 5\}$. Since $\alpha \le \beta$, $\alpha = 3,\ \beta = 5 \implies \alpha^2 + \beta = 9 + 5 = 14$.
12. **b:** Let $\alpha = \sec^{-1} x \in [0, \pi] - \left\{\frac{\pi}{2}\right\}$, so $\operatorname{cosec}^{-1} x = \frac{\pi}{2} - \alpha$. Then $f(x) = 16\left[2\left(\alpha - \frac{\pi}{4}\right)^2 + \frac{\pi^2}{8}\right]$. Minimum at $\alpha = \frac{\pi}{4}$: $16 \cdot \frac{\pi^2}{8} = 2\pi^2$. Maximum at $\alpha = \pi$ (furthest from $\frac{\pi}{4}$): $16\left[\pi^2 + \left(-\frac{\pi}{2}\right)^2\right] = 16 \cdot \frac{5\pi^2}{4} = 20\pi^2$. Sum $= 20\pi^2 + 2\pi^2 = 22\pi^2$.
13. **b:** Substitute $\cos 36^\circ = \frac{\sqrt{5} + 1}{4}$ and $\sin 18^\circ = \frac{\sqrt{5} - 1}{4}$: numerator $= \frac{3(\sqrt{5} + 1) + 5(\sqrt{5} - 1)}{4} = \frac{8\sqrt{5} - 2}{4}$; denominator $= \frac{5(\sqrt{5} + 1) - 3(\sqrt{5} - 1)}{4} = \frac{2\sqrt{5} + 8}{4}$. Cancel $4$ and $2$: $\frac{4\sqrt{5} - 1}{\sqrt{5} + 4} = \frac{(4\sqrt{5} - 1)(\sqrt{5} - 4)}{5 - 16} = \frac{24 - 17\sqrt{5}}{-11} = \frac{17\sqrt{5} - 24}{11}$. Thus $a = 17,\ b = 24,\ c = 11 \implies a + b + c = 52$.
14. **c:** Use triple cosine identity: $\left|\frac{1}{4}\cos 3\theta\right| \le \frac{1}{8} \implies |\cos 3\theta| \le \frac{1}{2}$. Maximum allowed value of $\cos 3\theta$ is $\frac{1}{2}$, occurring at $3\theta = 2n\pi \pm \frac{\pi}{3} \implies \theta = \frac{2n\pi}{3} \pm \frac{\pi}{9}$. In $[0, 2\pi]$: $\frac{\pi}{9}, \frac{5\pi}{9}, \frac{7\pi}{9}, \frac{11\pi}{9}, \frac{13\pi}{9}, \frac{17\pi}{9}$. Sum $= \frac{54\pi}{9} = 6\pi$.
15. **c:** Convert all terms to $\tan^{-1}$: $\tan^{-1}\frac{1}{3} + \tan^{-1}\frac{1}{4} = \tan^{-1}\frac{7/12}{11/12} = \tan^{-1}\frac{7}{11}$. Add $\tan^{-1}\frac{1}{5}$: $\tan^{-1}\frac{46/55}{48/55} = \tan^{-1}\frac{23}{24}$. Then $\tan^{-1}\frac{1}{n} = \tan^{-1}(1) - \tan^{-1}\frac{23}{24} = \tan^{-1}\frac{1/24}{47/24} = \tan^{-1}\frac{1}{47} \implies n = 47$.
16. **b:** $\tan^{-1}(x) + \tan^{-1}(2x) = \frac{\pi}{4}$ with $x > 0$ requires $2x^2 < 1$ (since if $2x^2 \ge 1$, the sum is $\ge \frac{\pi}{2}$!). Thus $\frac{3x}{1 - 2x^2} = 1 \implies 2x^2 + 3x - 1 = 0 \implies x = \frac{-3 + \sqrt{17}}{4} \approx 0.281$ (positive, and $2x^2 \approx 0.158 < 1$, valid!). Exactly $1$ positive solution.
17. **d:** Replace $\sin^2 x = 1 - \cos^2 x$: $4(1 - \cos^2 x) - 4\cos^3 x + 9 - 4\cos x = 0 \implies 4\cos^3 x + 4\cos^2 x + 4\cos x = 13$. Since $\cos x \le 1$, $\text{LHS} \le 4 + 4 + 4 = 12 < 13$. Hence $0$ solutions.
18. **d:** Write $\sin x + \cos x = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right)$. On $x \in \left[0, \frac{\pi}{2}\right]$, $x + \frac{\pi}{4} \in \left[\frac{\pi}{4}, \frac{3\pi}{4}\right]$, so $\sin x + \cos x \in [1, \sqrt{2}]$. Thus $m = \tan^{-1}(1) = \frac{\pi}{4}$ and $M = \tan^{-1}(\sqrt{2})$. Therefore $\tan(M - m) = \frac{\sqrt{2} - 1}{1 + \sqrt{2}} = \frac{(\sqrt{2} - 1)^2}{2 - 1} = 3 - 2\sqrt{2}$.
19. **b:** Rewrite $\frac{1}{2r^2} = \frac{2}{4r^2} = \frac{(2r + 1) - (2r - 1)}{1 + (2r + 1)(2r - 1)}$. Therefore $p = \sum_{r=1}^{50}[\tan^{-1}(2r + 1) - \tan^{-1}(2r - 1)] = \tan^{-1}(101) - \tan^{-1}(1) = \tan^{-1}\left(\frac{101 - 1}{1 + 101}\right) = \tan^{-1}\left(\frac{100}{102}\right) = \tan^{-1}\left(\frac{50}{51}\right)$. Thus $\tan p = \frac{50}{51}$.
20. **d:** Pair $(\sin x + \sin 4x) + (\sin 2x + \sin 3x) = 2\sin\frac{5x}{2}\left(\cos\frac{3x}{2} + \cos\frac{x}{2}\right) = 4\sin\frac{5x}{2}\cos x\cos\frac{x}{2} = 0$. In $[0, 2\pi]$: $\sin\frac{5x}{2} = 0 \implies x \in \left\{0, \frac{2\pi}{5}, \frac{4\pi}{5}, \frac{6\pi}{5}, \frac{8\pi}{5}, 2\pi\right\}$ (sum $= 6\pi$); $\cos x = 0 \implies x \in \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}$ (sum $= 2\pi$); $\cos\frac{x}{2} = 0 \implies x = \pi$ (sum $= \pi$). All distinct! Total sum $= 6\pi + 2\pi + \pi = 9\pi$.
21. **a:** $\cos 105^\circ + \sin 105^\circ = \sqrt{2}\sin(105^\circ + 45^\circ) = \sqrt{2}\sin 150^\circ = \sqrt{2} \cdot \frac{1}{2} = \frac{1}{\sqrt{2}}$.
22. **b:** Square both sides: $1 + \sin 2A = \frac{49}{25} \implies \sin 2A = \frac{24}{25}$.
23. **b:** $\tan 15^\circ + \cot 15^\circ = \frac{2}{\sin 30^\circ} = \frac{2}{1/2} = 4$.
24. **a:** In Q III, $\cos\theta = -\frac{5}{13}$, $\sin\theta = -\frac{12}{13}$, $\tan\theta = +\frac{12}{5}$. Sum $= -\frac{12}{13} + \frac{12}{5} = \frac{-60 + 156}{65} = \frac{96}{65}$.
25. **b:** Use $\sin\theta\sin(60^\circ - \theta)\sin(60^\circ + \theta) = \frac{1}{4}\sin 3\theta$ with $\theta = 10^\circ$: $\frac{1}{4}\sin 30^\circ = \frac{1}{8}$.
26. **b:** $(5\cos x - 3\sec x)^2 \ge 0 \implies 25\cos^2 x + 9\sec^2 x \ge 2(5)(3) = 30$. (Equality holds at $\cos^2 x = \frac{3}{5} \le 1$, which is valid!)
27. **b:** $\cos 36^\circ \cos 72^\circ = \cos 36^\circ \sin 18^\circ = \frac{\sqrt{5} + 1}{4} \cdot \frac{\sqrt{5} - 1}{4} = \frac{4}{16} = \frac{1}{4}$.
28. **a:** $\cos 2x = \cos\frac{\pi}{4} \implies 2x = 2n\pi \pm \frac{\pi}{4} \implies x = n\pi \pm \frac{\pi}{8}$.
29. **c:** $\sin 2x - \cos x = \cos x(2\sin x - 1) = 0$. In $[0, 2\pi)$: $\cos x = 0 \implies \frac{\pi}{2}, \frac{3\pi}{2}$; $\sin x = \frac{1}{2} \implies \frac{\pi}{6}, \frac{5\pi}{6}$. Total $= 4$.
30. **c:** $\sin x\left(\frac{1}{\cos x} - 2\right) = 0$ (with $\cos x \neq 0$). In $[0, \pi]$: $\sin x = 0 \implies x = 0, \pi$; $\cos x = \frac{1}{2} \implies x = \frac{\pi}{3}$. Total $= 3$.
31. **b:** Top-half group: $\pi - \sec^{-1}(2) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$.
32. **b:** $\cos\left(\frac{13\pi}{6}\right) = \cos\left(2\pi + \frac{\pi}{6}\right) = \cos\frac{\pi}{6}$, and $\frac{\pi}{6} \in [0, \pi]$.
33. **c:** Since $2 \times 3 = 6 > 1$ (both positive), add $\pi$: $\pi + \tan^{-1}\left(\frac{2 + 3}{1 - 6}\right) = \pi + \tan^{-1}(-1) = \frac{3\pi}{4}$.
34. **c:** Let $\theta = \tan^{-1}\frac{3}{4} \implies \tan\theta = \frac{3}{4}$. Then $\sin 2\theta = \frac{2\tan\theta}{1 + \tan^2\theta} = \frac{3/2}{25/16} = \frac{24}{25}$.
35. **b:** Rewrite $\cos^{-1} x - \sin^{-1} x = \frac{\pi}{2} - 2\sin^{-1} x$. Since $\sin^{-1} x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, multiplying by $-2$ gives $[-\pi, \pi]$ and adding $\frac{\pi}{2}$ gives the exact range $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$.
36. **b:** Add $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ and $\sin^{-1} x - \cos^{-1} x = \frac{\pi}{6}$: $2\sin^{-1} x = \frac{2\pi}{3} \implies \sin^{-1} x = \frac{\pi}{3} \implies x = \frac{\sqrt{3}}{2}$.
37. **a:** Let $\theta = \cos^{-1}\frac{3}{5} \implies \cos\theta = \frac{3}{5}$ ($\theta \in (0, \frac{\pi}{2})$). Then $\tan\frac{\theta}{2} = \sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}} = \sqrt{\frac{2/5}{8/5}} = \sqrt{\frac{1}{4}} = \frac{1}{2}$.
38. **c:** Common denominator: $\frac{\sin 3x\cos x - \cos 3x\sin x}{\sin x\cos x} = \frac{\sin(3x - x)}{\frac{1}{2}\sin 2x} = \frac{\sin 2x}{\frac{1}{2}\sin 2x} = 2$.
39. **c:** Factor $(2\sin x - 1)(\sin x - 2) = 0 \implies \sin x = \frac{1}{2}$. In $[0, 3\pi]$: $x = \frac{\pi}{6}, \frac{5\pi}{6}, \frac{13\pi}{6}, \frac{17\pi}{6}$ ($4$ solutions).
40. **c:** Since arguments are positive, $\cot^{-1}\left(\frac{1}{2}\right) + \cot^{-1}\left(\frac{1}{3}\right) = \tan^{-1}(2) + \tan^{-1}(3) = \pi + \tan^{-1}(-1) = \frac{3\pi}{4}$.
