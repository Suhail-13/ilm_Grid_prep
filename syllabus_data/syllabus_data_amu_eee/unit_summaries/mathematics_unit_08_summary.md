# Mathematics Unit 08 Summary — Unit 08: Calculus — Part 2

Subject: Mathematics · Unit 08 (M08) · Day 21 · Weightage: High (45 PYQs) · Try These: 75 · Est Recall: 20 min

• Core Concepts & Definitions:
Topic 8.1 — Continuity and Differentiability
Think about drawing the graph of a function on graph paper with a pencil.
Continuity at a Point and on an Interval:
A real function f(x) is continuous at x = c if the left-hand limit, right-hand limit, and function value all exist as finite real numbers and agree:

Topic 8.2 — Applications of Derivatives
Suppose you are riding a bicycle uphill, over a smooth crest, and down into a valley.
Rate of Change of Quantities:
(dy)/(dx) measures the instantaneous rate of change of y with respect to x.

Topic 8.3 — Integrals
Differentiation breaks a motion down into tiny pieces: given distance s(t), find speed v(t) = (ds)/(dt).
Integration as Inverse of Differentiation (Antiderivative):
If (d)/(dx)[F(x)] = f(x), then ∫ f(x) dx = F(x) + C, where C is the arbitrary constant of integration.

Topic 8.4 — Applications of the Integrals
In Class 10, finding areas of rectangles, triangles, circles, and trapeziums was easy because their boundaries were straight lines or circular arcs.
Vertical Strips (dx) vs. Horizontal Strips (dy):
Vertical strip (best when curves are written as y = f(x)):

Topic 8.5 — Differential Equations
Most equations in algebra ask you to find an unknown number (like 2x + 3 = 7 ⇒ x = 2).
Order and Degree:
Order: The order of the highest-order derivative present in the differential equation (always a positive integer for a DE containing derivatives).

• Key Formulas & Conditions:
Continuity at x = c: lim_x → c^- f(x) = lim_x → c^+ f(x) = f(c) (all finite).
Differentiability at x = c: f'(c) = lim_h → 0 (f(c + h) - f(c))/(h) exists finitely (LHD = RHD).
Rate of change: Instantaneous rate of y w.r.t. t is (dy)/(dt) = (dy)/(dx) · (dx)/(dt).
Monotonicity on (a, b): f'(x) > 0 ⇒ strictly increasing; f'(x) < 0 ⇒ strictly decreasing.
All 9 Standard Integral Forms (a > 0):
∫ (dx)/(x^2 - a^2) = (1)/(2a)ln |(x - a)/(x + a) | + C; ∫ (dx)/(a^2 - x^2) = (1)/(2a)ln |(a + x)/(a - x) | + C; ∫ (dx)/(x^2 + a^2) = (1)/(a)tan^-1 ((x)/(a) ) + C
Area under y = f(x) between x = a and x = b: A = ∫_a^b |f(x)| dx.
Area under x = g(y) between y = c and y = d: A = ∫_c^d |g(y)| dy.
Linear 1st-Order DE (in y): (dy)/(dx) + P(x)y = Q(x)
IF = e^∫ P(x) dx

• Common Mistakes / Exam Traps:
Wrong parametric second derivative: Writing (d^2y)/(dx^2) = (d^2y/dt^2)/(d^2x/dt^2) is completely wrong! Always divide (d)/(dt) ((dy)/(dx) ) by (dx)/(dt).
Substituting numbers before differentiating in related rates: If you plug r = 15 into V = (4)/(3)π r^3 first, differentiating gives 0! Differentiate symbols first, plug values last.
Swapping signs in (1)/(x^2 - a^2) vs (1)/(a^2 - x^2): Remember: ln |(x-a)/(x+a) | for x^2 - a^2, and ln |(a+x)/(a-x) | for a^2 - x^2. Differentiate quickly to double-check sign!
Forgetting to split where a curve crosses the x-axis: Integrating ∫_0^2π sin x dx gives 0, NOT the bounded area 4!
Finding degree before clearing fractional powers: In P = ((1 + (y')^2)^3/2)/(y''), the degree is 2 (after squaring to clear the 3/2 power), NOT 1 and NOT 3!

• Quick Shortcuts:
L'Hôpital's Rule for continuity constants: When finding f(a) for a (0)/(0) form (like (1 - tan x)/(4x - π) as x → π/4), differentiate numerator and denominator separately once instead of lengthy trig identities!
Classic optimization benchmarks to memorize:
Classic King's Rule shortcut: Whenever you see ∫_a^b (f(x))/(f(x) + f(a + b - x)) dx, the answer is instantly (b - a)/(2)!
Quadratic–line (|a|(β - α)^3)/(6) formula: Saves 60–90 seconds on almost every parabola–line area question! Works for x = ay^2 + by + c vs x = my + k too: A = (|a|(y_2 - y_1)^3)/(6).
Verify a candidate solution by plugging in! In formation/solution MCQs, differentiate the given curve (or substitute x = 1, y = 1) to eliminate 3 options in seconds.
