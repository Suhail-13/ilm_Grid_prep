# Mathematics Unit 02 Summary — Unit 02: Algebra — Part 1

Subject: Mathematics · Unit 02 (M02) · Day 5 · Weightage: High (50 PYQs) · Try These: 90 · Est Recall: 24 min

• Core Concepts & Definitions:
Topic 2.1 — Principle of Mathematical Induction
Imagine lining up ten thousand dominoes on a long hallway floor. You want to be 100% sure that every single domino falls. Do you need to check each domino one by one with a camera? No! You only need to verify two simple facts:
To prove a mathematical statement P(n) holds for all natural numbers n ≥ n_0 (usually n_0 = 1):
Step 1 — Statement Formulation: Name the proposition P(n) clearly (equation, divisibility claim, or inequality involving n).

Topic 2.2 — Complex Numbers and Quadratic Equations
In Class 10, whenever you tried to solve x^2 + 1 = 0, you wrote x^2 = -1 and stopped with *"no real roots"* — because the square of every real number (positive, negative, or zero) is ≥ 0. Every number you knew lived along one flat straight line (the real number line).
Powers of i (Cycle of 4):
i^1 = i, i^2 = -1, i^3 = -i, i^4 = 1.

Topic 2.3 — Linear Inequalities
In Class 10, you mostly solved equations like 2x + 3 = 11, which pin down one exact value (x = 4). Real life rarely behaves like an exact balance scale! Think about your everyday rules:
A. One-Variable Linear Inequalities (Algebraic & Number Line)
Add or subtract the same real number on both sides — the inequality sign never changes.

Topic 2.4 — Permutations and Combinations
Suppose you have 3 shirts and 4 pairs of trousers. How many different outfits can you wear? For each of the 3 shirts, you can pair any of the 4 trousers, giving 3 × 4 = 12 outfits — no need to draw all 12! That is the Fundamental Principle of Counting (FPC).
Fundamental Principle of Counting (FPC):
Multiplication Rule ("AND"): If task 1 happens in m ways and (following it) task 2 happens in n ways, both happen together in m × n ways.

Topic 2.5 — Binomial Theorem
In Class 10, you memorized (a + b)^2 = a^2 + 2ab + b^2 and (a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3. What if someone asks for (a + b)^7 or the coefficient of x^5 in (2x - 3)^12? Multiplying brackets twelve times by hand would take an entire notebook page — and one tiny sign slip ruins everything!
Historical Note: Pingala's Meru-Prastara (in Chandaḥśāstra) gave the earliest combinatorial triangle; Halāyudha (10th century) explicitly linked it to binomial coefficients; Al-Karaji and Omar Khayyam stated expansions for higher integer powers; Blaise Pascal systematically analyzed the triangle's properties (1654); Isaac Newton established the general Binomial Theorem (1665).
Statement (for any positive integer n and real/complex a, b):

Topic 2.6 — Sequence and Series
Imagine two savings plans starting on Day 1:
A. Arithmetic Progression (AP)
Pattern: a, a + d, a + 2d, … (constant common difference d = a_n - a_n-1).

• Key Formulas & Conditions:
Inductive Subset of ℝ: S ⊆ ℝ such that (i) 1 ∈ S, and (ii) x ∈ S ⇒ x + 1 ∈ S.
Least Inductive Subset Theorem: ℕ ⊆ S for every inductive subset S of ℝ; hence ℕ is the smallest inductive subset of ℝ.
Imaginary Unit: i = √(-1), i^2 = -1, i^3 = -i, i^4 = 1; i^4k+r = i^r.
Modulus & Conjugate Properties (z, z_1, z_2 ∈ ℂ):
Sign-Flip Law: For c < 0, a < b ⇔ ac > bc and (a)/(c) > (b)/(c).
Interval Notations (a < b):
Factorials: 0! = 1, 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5040.
Core Formulas (0 ≤ r ≤ n):
Expansion with Minus Sign: (a - b)^n = ∑_r=0^n (-1)^r C(n, r) a^n-r b^r (alternating signs +, -, +, -, …).
Standard Expansion (1 + x)^n: 1 + C(n, 1) x + C(n, 2) x^2 + … + C(n, n) x^n.

• Common Mistakes / Exam Traps:
Trap 1 — Skipping the Base Step: Consider the false claim P(n): 1 + 2 + … + n = (n(n+1))/(2) + 10. Notice that adding (k+1) to both sides preserves +10, so P(k) ⇒ P(k+1) is mathematically valid! Yet P(n) is false for every n ∈ ℕ because P(1) fails (1 ≠ 11). Always verify the base step!
Trap 1 — √(a)√(b) = √(ab) fails when both a, b < 0! Writing √(-4)√(-9) = √(36) = 6 is wrong! Always pull out i first: (2i)(3i) = 6i^2 = -6.
Trap 1 — Cross-multiplying by an unknown variable! Writing (x - 1)/(x + 2) ≥ 2 ⇒ x - 1 ≥ 2(x + 2) is FATAL because x + 2 can be negative (flipping the sign) or zero (undefined)! Always subtract 2 to get (x-1)/(x+2) - 2 ≥ 0 and use the wavy-curve sign chart.
Trap 1 — Confusing "never ALL together" with "no two together": For 3 or more objects, `"total − (all together)"` allows two of them to still sit side by side! For "no two together", you must use the Gap Method.
Trap 1 — Confusing T_r with T_r+1: Asking for the "5th term" means T_5 = T_4+1, so r = 4, NOT r = 5!
Trap 1 — Applying AM–GM to negative numbers: Writing x + (1)/(x) ≥ 2 for all real x is wrong! It holds only for x > 0 (for x < 0, the maximum is -2).

• Quick Shortcuts:
MCQ Elimination by n = 1, 2, 3: In AMUEEE, you rarely have to write a full induction proof! To find a constant λ, a formula S_n, or a divisor d valid "for all n ∈ ℕ":
Golden Quotients (memorize!): (1 + i)/(1 - i) = i and (1 - i)/(1 + i) = -i. Also (1 + i)^2 = 2i and (1 - i)^2 = -2i.
Boundary Value Elimination: Test endpoint values (like x = 0, 1, -1, 2, 5) directly in the MCQ inequality to eliminate 2–3 wrong interval options in seconds — especially checking open `(` vs closed `[` endpoints!
Sum of All n-Digit Numbers (No Zero, No Repetition): With n distinct non-zero digits summing to S, total sum of all n! numbers is:
Sum of All Coefficients Trick: To find the sum of coefficients in ANY polynomial/binomial (ax + by)^n, simply plug x = y = 1! (For (x + y)^n, sum = 2^n; for (3x - y)^10, sum = (3-1)^10 = 2^10 = 1024.)
Ratio of Sums ⇔ Ratio of Terms (AP): If (S_p)/(S_q) is given as a function of p and q, immediately replace p → 2p - 1 and q → 2q - 1 to get (a_p)/(a_q)! (Example: S_p : S_q = p^2 : q^2 ⇒ a_p : a_q = (2p - 1) : (2q - 1) in 2 seconds!)
