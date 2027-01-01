# JEE (Main) 2027 Mathematics — Complete 14-Unit Prerequisite Sequence

- Sequence 01 — Official Unit 01: Sets, Relations and Functions (foundation of mathematical language, sets, domain, range, mappings, and functions)
- Sequence 02 — Official Unit 14: Trigonometry (identities, graphs, and inverse trig functions needed for complex numbers, calculus, and vectors)
- Sequence 03 — Official Unit 02: Complex Numbers and Quadratic Equations (extends Class 10 quadratics using algebra and Argand plane geometry)
- Sequence 04 — Official Unit 06: Sequence and Series (extends Class 10 AP into GP, means, and AM–GM inequality)
- Sequence 05 — Official Unit 04: Permutations and Combinations (systematic counting required for Binomial Theorem and Probability)
- Sequence 06 — Official Unit 05: Binomial Theorem and Its Simple Applications (directly uses $C(n,r)$ from Permutations and Combinations)
- Sequence 07 — Official Unit 03: Matrices and Determinants (organized arrays, determinants, inverses, and linear systems)
- Sequence 08 — Official Unit 10: Co-ordinate Geometry (extends Class 10 distance/section formulas to straight lines, circles, and conics)
- Sequence 09 — Official Unit 07: Limit, Continuity and Differentiability (uses Functions, Trigonometry, and Coordinate slopes)
- Sequence 10 — Official Unit 08: Integral Calculus (anti-derivatives, definite integrals, and areas bounded by curves)
- Sequence 11 — Official Unit 09: Differential Equations (combines Differentiation and Integration)
- Sequence 12 — Official Unit 12: Vector Algebra (builds on Coordinate Geometry and Trigonometry to power 3D Geometry)
- Sequence 13 — Official Unit 11: Three Dimensional Geometry (directly applies Vector Algebra to lines and skew lines in space)
- Sequence 14 — Official Unit 13: Statistics and Probability (extends Class 10 statistics and applies Sets and P&C to probability)

---

# Unit 13: Statistics and Probability (Sequence 14 of 14 — Official Unit 13)

> **Prerequisite Note:** This unit builds directly from Class 10 Mathematics (mean, median, and mode of data, plus basic coin, die, and card probability). Every Class 11/12 concept—dispersion, mean deviation, variance, standard deviation, set-based probability, conditional probability, independence, Bayes' theorem, and discrete random variables—is introduced from scratch with simple English, zero skipped steps, and complete visual intuition. Out-of-syllabus topics such as Binomial Distribution, Bernoulli trials, and Poisson Distribution are intentionally excluded to stay strictly aligned with the official JEE (Main) 2027 syllabus.

## Complete List of JEE Main Topics in Unit 13

- Measures of dispersion
- Calculation of mean, median, and mode of grouped and ungrouped data
- Calculation of standard deviation, variance, and mean deviation for grouped and ungrouped data
- Probability of an event
- Addition and multiplication theorems of probability
- Bayes' theorem
- Probability distribution of a random variable

*(Note: For a smooth transition from Class 10 Mathematics with zero prior Class 11/12 background, these official syllabus items are organized into 5 clear, progressive topics: Topic 13.1 through Topic 13.5.)*

---

## Topic 13.1: Measures of Central Tendency (Mean, Median, Mode) & Mean Deviation (Ungrouped and Grouped Data)

### Full Detailed Explanation

#### Everyday Intuition
Suppose two cricket batsmen both have a batting average (mean) of $40$ runs across their last five innings.
- Batsman A scored: $38, 39, 40, 41, 42$.
- Batsman B scored: $0, 5, 40, 75, 80$.

Both have the exact same **mean** of $40$, yet they behave completely differently! Batsman A is super reliable—almost every innings sits near $40$. Batsman B is wildly unpredictable—scores swing far above and far below $40$.

In Class 10, you learned **measures of central tendency** (mean, median, mode), which find a single "center" number summarizing a dataset. In JEE Main, we go one step further and measure **dispersion** (spread)—how far the individual data points scatter away from that center. The simplest measure of spread is the **mean deviation**: take the positive distance of every data point from the center (mean or median), and average those distances!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Dot plot showing mean, median, mode, and absolute deviations from the mean" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="29" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Center &amp; Mean Deviation for Data {2, 4, 4, 6, 9}</text>

  <!-- Number line -->
  <line x1="60" y1="158" x2="580" y2="158" stroke="currentColor" stroke-width="2"/>
  <!-- Ticks from 1 to 10: x = 80 + (v - 1)*53.33 -> let's use x = 80 + v*48 (0..10: 80..560) -->
  <g font-family="system-ui,sans-serif" font-size="11" text-anchor="middle" fill="#64748B">
    <line x1="128" y1="153" x2="128" y2="163" stroke="currentColor" stroke-width="1.3"/><text x="128" y="179">1</text>
    <line x1="176" y1="153" x2="176" y2="163" stroke="currentColor" stroke-width="1.3"/><text x="176" y="179">2</text>
    <line x1="224" y1="153" x2="224" y2="163" stroke="currentColor" stroke-width="1.3"/><text x="224" y="179">3</text>
    <line x1="272" y1="153" x2="272" y2="163" stroke="currentColor" stroke-width="1.3"/><text x="272" y="179">4</text>
    <line x1="320" y1="153" x2="320" y2="163" stroke="currentColor" stroke-width="1.3"/><text x="320" y="179">5</text>
    <line x1="368" y1="153" x2="368" y2="163" stroke="currentColor" stroke-width="1.3"/><text x="368" y="179">6</text>
    <line x1="416" y1="153" x2="416" y2="163" stroke="currentColor" stroke-width="1.3"/><text x="416" y="179">7</text>
    <line x1="464" y1="153" x2="464" y2="163" stroke="currentColor" stroke-width="1.3"/><text x="464" y="179">8</text>
    <line x1="512" y1="153" x2="512" y2="163" stroke="currentColor" stroke-width="1.3"/><text x="512" y="179">9</text>
    <line x1="560" y1="153" x2="560" y2="163" stroke="currentColor" stroke-width="1.3"/><text x="560" y="179">10</text>
  </g>

  <!-- Mean vertical dashed line at x = 5 (320) -->
  <line x1="320" y1="54" x2="320" y2="158" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,4"/>
  <rect x="255" y="42" width="130" height="22" rx="5" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="1.2"/>
  <text x="320" y="57" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">Mean = 5 (balance)</text>

  <!-- Deviation arrows above dots toward mean=320 -->
  <line x1="176" y1="108" x2="320" y2="108" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="248" y="102" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">|2 - 5| = 3</text>

  <line x1="272" y1="128" x2="320" y2="128" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="294" y="123" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">1 (x2)</text>

  <line x1="320" y1="128" x2="368" y2="128" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="344" y="123" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">1</text>

  <line x1="320" y1="108" x2="512" y2="108" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="416" y="102" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">|9 - 5| = 4</text>

  <!-- Data dots -->
  <circle cx="176" cy="146" r="6" fill="#2563EB"/>
  <circle cx="272" cy="146" r="6" fill="#0F9D58"/>
  <circle cx="272" cy="133" r="6" fill="#0F9D58"/>
  <circle cx="368" cy="146" r="6" fill="#2563EB"/>
  <circle cx="512" cy="146" r="6" fill="#2563EB"/>

  <!-- Median & Mode tag under 4 -->
  <text x="272" y="194" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">Median = 4, Mode = 4</text>

  <!-- Summary pill -->
  <rect x="64" y="200" width="512" height="19" rx="5" fill="#B8860B" fill-opacity="0.12"/>
  <text x="320" y="213" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">MD(mean) = (3 + 1 + 1 + 1 + 4) / 5 = 10 / 5 = 2.0  |  MD(median) = (2 + 0 + 0 + 2 + 5) / 5 = 9 / 5 = 1.8 (smaller!)</text>
</svg>

1. **Three Types of Data Presentation:**
   - **Ungrouped (raw) data:** A plain list of $n$ observations, such as $x_1, x_2, \dots, x_n$.
   - **Discrete frequency distribution:** Distinct values $x_i$ paired with how many times each appears (frequency $f_i$). Total count is $N = \sum f_i$.
   - **Continuous (grouped) frequency distribution:** Data placed into class intervals such as $0\text{--}10$ (frequency $f_1$), $10\text{--}20$ (frequency $f_2$), and so on. We represent each class by its **class mark (midpoint)** $x_i = \frac{\text{lower limit} + \text{upper limit}}{2}$.
   - **Inclusive vs Exclusive classes:** In exclusive classes ($0\text{--}10$, $10\text{--}20$), the upper boundary is NOT included in that class (it belongs to the next class). If a dataset has **inclusive classes** like $1\text{--}10$, $11\text{--}20$, there is a gap of $1$ between $10$ and $11$. Before applying median or mode formulas, convert to continuous (exclusive) boundaries by subtracting $0.5$ from every lower limit and adding $0.5$ to every upper limit: $0.5\text{--}10.5$, $10.5\text{--}20.5$.

2. **Mean ($\bar{x}$ or $\mu$) — The Balance Point:**
   - Add all values together and divide by how many values there are.
   - If you think of data points as equal weights on a ruler, the **mean** is the exact pivot point where the ruler balances! That is why the sum of signed deviations is always zero: $\sum (x_i - \bar{x}) = 0$.
   - For large numbers, pick an **assumed mean** $A$ (usually a middle value) and define $d_i = x_i - A$ (or step-deviation $u_i = \frac{x_i - A}{h}$ for equal class width $h$). Computing the mean of tiny numbers $d_i$ or $u_i$ prevents arithmetic slips.

3. **Median ($M$) — The Middle Value:**
   - **Ungrouped data:** First arrange the $n$ values in **ascending (increasing) order**.
     - If $n$ is **odd**, there is one exact middle value at position $\frac{n + 1}{2}$.
     - If $n$ is **even**, there are two middle values at positions $\frac{n}{2}$ and $\frac{n}{2} + 1$; average them!
   - **Discrete frequency data:** Compute **cumulative frequency** ($CF$) by adding frequencies running down from the smallest $x_i$ to the largest. Find $\frac{N}{2}$:
     - If $N$ is odd, take the $x_i$ whose $CF$ first reaches or exceeds $\frac{N + 1}{2}$.
     - If $N$ is even, average the values at positions $\frac{N}{2}$ and $\frac{N}{2} + 1$.
   - **Continuous grouped data:** Find $N = \sum f_i$ and compute $\frac{N}{2}$. Locate the **median class**—the first class whose cumulative frequency is $\ge \frac{N}{2}$. Inside that class, we assume observations are spread evenly across the class width $h$, so we move proportionally from its lower boundary $l$:
     $$M = l + \left(\frac{\frac{N}{2} - CF}{f}\right) \times h$$
     Here $CF$ is the cumulative frequency of the class **immediately BEFORE** the median class, and $f$ is the frequency of the median class itself.

4. **Mode ($M_0$) — The Most Frequent Value:**
   - For ungrouped or discrete data, the **mode** is simply the observation with the highest frequency.
   - For continuous grouped data (equal class width $h$), locate the **modal class** (highest frequency $f_1$). Let $f_0$ be the frequency of the preceding class and $f_2$ be the frequency of the succeeding class. The mode sits closer to whichever neighbor has the bigger frequency:
     $$M_0 = l + \left(\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\right) \times h$$
   - For moderately skewed distributions, remember the **empirical relation**: $\text{Mode} \approx 3\,\text{Median} - 2\,\text{Mean}$.

5. **Why Signed Deviations Fail — Introducing Mean Deviation (MD):**
   - If you try to measure spread by averaging $(x_i - \bar{x})$, positive and negative deviations cancel out and give $0$ every single time!
   - To stop cancellation, take the **absolute value** $|x_i - A|$ (meaning ignore the minus sign—only measure distance!).
   - Averaging $|x_i - A|$ across all observations gives the **Mean Deviation about $A$**. In JEE Main, $A$ is almost always either the **mean ($\bar{x}$)** or the **median ($M$)**.
   - **Crucial theorem:** For any dataset, the sum of absolute deviations $\sum f_i |x_i - A|$ is **minimum** when $A$ is the **median ($M$)**! Look at the SVG above: $\text{MD}(\text{median}) = 1.8 < 2.0 = \text{MD}(\text{mean})$.

6. **Basic Measures of Dispersion You Should Recognize:**
   - **Range** $= \text{Max value} - \text{Min value}$ (quick, rough spread, heavily affected by a single extreme outlier).
   - **Coefficient of Mean Deviation** $= \frac{\text{MD about } A}{A}$ (a unitless ratio used to compare two datasets with different units, like height vs weight).

#### Formulas, Symbols & Conditions
- **Ungrouped mean ($n$ observations):**
$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$$
- **Discrete or grouped mean (using midpoints $x_i$ for grouped data, $N = \sum f_i$):**
$$\bar{x} = \frac{\sum f_i x_i}{N} = A + \frac{\sum f_i d_i}{N} = A + h \cdot \frac{\sum f_i u_i}{N}$$
  where $A$ is assumed mean, $d_i = x_i - A$, and $u_i = \frac{x_i - A}{h}$ (equal class width $h > 0$).
- **Median (ungrouped, sorted ascending):**
  - Odd $n$: $x_{\frac{n+1}{2}}$
  - Even $n$: $\frac{x_{\frac{n}{2}} + x_{\frac{n}{2}+1}}{2}$
- **Median (continuous grouped data, exclusive boundaries):**
$$M = l + \left(\frac{\frac{N}{2} - CF}{f}\right) h$$
  where $l =$ lower boundary of median class, $N = \sum f_i$, $CF =$ cumulative frequency strictly before median class, $f =$ frequency of median class, $h =$ width of median class.
- **Mode (continuous grouped data, equal class width $h$):**
$$M_0 = l + \left(\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\right) h$$
  where $l =$ lower boundary of modal class, $f_1 =$ frequency of modal class, $f_0 =$ frequency of previous class, $f_2 =$ frequency of next class.
- **Empirical relation (moderately skewed data):**
$$\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$$
- **Mean Deviation about any point $A$ (ungrouped):**
$$\text{MD}(A) = \frac{1}{n}\sum_{i=1}^{n} |x_i - A|$$
- **Mean Deviation about $A$ (discrete or grouped, using class midpoints $x_i$):**
$$\text{MD}(A) = \frac{1}{N}\sum_{i=1}^{k} f_i |x_i - A|, \quad N = \sum_{i=1}^{k} f_i$$
- **Minimum property:** $\text{MD}(A)$ is smallest when $A = \text{Median}$.
- **Effect of linear transformation ($y_i = ax_i + b$):**
  - $\bar{y} = a\bar{x} + b$, $\quad M_y = aM_x + b$ (if $a > 0$, or even if $a < 0$ since reversing order preserves the middle!), $\quad \text{Mode}_y = a\,\text{Mode}_x + b$.
  - $\text{MD}(y) = |a|\,\text{MD}(x)$ (shifting by $+b$ does NOT change spread; scaling by $a$ multiplies spread by $|a|$!).
- **Condition check:** Always use **absolute value** $|a|$, never signed $a$, when scaling mean deviation!

#### Common Mistakes & Traps
- **Trap 1 (Forgetting to sort before finding median):** Picking the middle number from an unsorted list is the #1 careless error. Always sort ascending first!
- **Trap 2 (Wrong $CF$ in grouped median):** Students often plug the cumulative frequency of the median class itself instead of the class **just before** it. Remember $\frac{N}{2} - CF$ must be $\ge 0$!
- **Trap 3 (Skipping inclusive-to-exclusive conversion):** If classes are $1\text{--}5, 6\text{--}10, 11\text{--}15$, the true lower boundary of $6\text{--}10$ is $5.5$ (not $6$), and the width is $5$ (not $4$)!
- **Trap 4 (Dividing by number of rows $k$ instead of $N = \sum f_i$):** In frequency data, there are $N$ total observations, not $k$ classes!
- **Trap 5 (Ignoring negative $k$ when $|k|$ comes out of MD):** If $\text{MD}(k, 2k, \dots, nk) = 500$, you get $|k| \cdot c = 500$, so $k = \pm \frac{500}{c}$ (both signs work!).

#### JEE Main Speed Shortcuts
- **MD about median of first $n$ consecutive integers (AP with common difference $d$):**
  - If $n = 2m$ (even): $\text{MD}(\text{median}) = \frac{m}{2}|d| = \frac{n}{4}|d|$! Check for $\{1, 2, 3, 4\}$ ($n=4, d=1$): median $= 2.5$, deviations $= 1.5, 0.5, 0.5, 1.5$, mean $= 4/4 = 1 = \frac{4}{4}(1)$! Check for $k, 2k, \dots, 1000k$: $\text{MD} = \frac{1000}{4}|k| = 250|k|$! Saves 3 full minutes!
  - If $n = 2m + 1$ (odd): $\text{MD}(\text{median}) = \frac{m(m + 1)}{2m + 1}|d| = \frac{n^2 - 1}{4n}|d|$!
- **Pairing unknown observations around the median:** If the median of $2m+1$ numbers is already one of the listed numbers, count how many known values sit strictly below it and strictly above it—this instantly tells you which side the unknown values $a, b$ must lie on, removing the absolute-value bars in one second!
- **Weighted mean shortcut (balancing deviations):** Guess a round mean $A$, check the sum of deviations $\sum (x_i - A)$, and add $\frac{\sum (x_i - A)}{n}$ to $A$.

---

### Solved Examples (Topic 13.1)

#### Example 1 (Basic Foundation)
**Question:** Find the mean, median, mode, and mean deviation about the mean for the ungrouped data: $4, 7, 8, 9, 10, 12, 13, 17$.
**Solution:**
- Step 1: Total count $n = 8$. Data is already sorted ascending.
- Step 2: Mean: $\bar{x} = \frac{4 + 7 + 8 + 9 + 10 + 12 + 13 + 17}{8} = \frac{80}{8} = 10$.
- Step 3: Median ($n = 8$ is even): average of 4th and 5th terms $= \frac{9 + 10}{2} = 9.5$.
- Step 4: Mode: every value occurs exactly once, so there is no unique mode (data is non-modal).
- Step 5: Absolute deviations $|x_i - 10|$:
  $|4 - 10| = 6$, $|7 - 10| = 3$, $|8 - 10| = 2$, $|9 - 10| = 1$, $|10 - 10| = 0$, $|12 - 10| = 2$, $|13 - 10| = 3$, $|17 - 10| = 7$.
- Step 6: Sum of deviations $= 6 + 3 + 2 + 1 + 0 + 2 + 3 + 7 = 24$.
- Step 7: $\text{MD}(\bar{x}) = \frac{24}{8} = 3$.

#### Example 2 (Basic Foundation)
**Question:** Find the mean deviation about the median for the data: $13, 17, 16, 14, 11, 13, 10, 16, 11, 18, 12, 17$.
**Solution:**
- Step 1: Count $n = 12$. Sort in ascending order:
  $10, 11, 11, 12, 13, 13, 14, 16, 16, 17, 17, 18$.
- Step 2: Since $n = 12$ (even), the median is the average of the 6th and 7th terms: $M = \frac{13 + 14}{2} = 13.5$.
- Step 3: Compute $|x_i - 13.5|$ for all 12 values:
  $3.5, 2.5, 2.5, 1.5, 0.5, 0.5, 0.5, 2.5, 2.5, 3.5, 3.5, 4.5$.
- Step 4: Sum $= 3.5 + 2.5 + 2.5 + 1.5 + 0.5 + 0.5 + 0.5 + 2.5 + 2.5 + 3.5 + 3.5 + 4.5 = 28$.
- Step 5: $\text{MD}(M) = \frac{28}{12} = \frac{7}{3} \approx 2.33$.

#### Example 3 (Application)
**Question:** Find the **mode** of the following continuous frequency distribution:
- Class $10\text{--}20$: frequency $4$
- Class $20\text{--}30$: frequency $9$
- Class $30\text{--}40$: frequency $16$
- Class $40\text{--}50$: frequency $11$
- Class $50\text{--}60$: frequency $5$
**Solution:**
- Step 1: Highest frequency is $16$, so the modal class is $30\text{--}40$.
- Step 2: Identify values: $l = 30$, $h = 10$, $f_1 = 16$, $f_0 = 9$ (previous class), $f_2 = 11$ (next class).
- Step 3: Substitute into the mode formula:
  $$M_0 = l + \left(\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\right) h = 30 + \left(\frac{16 - 9}{32 - 9 - 11}\right) \times 10$$
- Step 4: Simplify: $M_0 = 30 + \frac{7}{12} \times 10 = 30 + \frac{70}{12} = 30 + \frac{35}{6} = \frac{215}{6} \approx 35.83$.

#### Example 4 (Application)
**Question:** Calculate the mean deviation about the mean for the grouped distribution:
- Class $0\text{--}10$: frequency $4$
- Class $10\text{--}20$: frequency $6$
- Class $20\text{--}30$: frequency $10$
- Class $30\text{--}40$: frequency $6$
- Class $40\text{--}50$: frequency $4$
**Solution:**
- Step 1: Midpoints $x_i$: $5, 15, 25, 35, 45$. Total frequency $N = 4 + 6 + 10 + 6 + 4 = 30$.
- Step 2: By exact symmetry around $25$, the mean is $\bar{x} = 25$. Let's confirm: $\sum f_i x_i = 20 + 90 + 250 + 210 + 180 = 750$, and $\frac{750}{30} = 25$.
- Step 3: Compute $f_i |x_i - 25|$ for each class:
  - $0\text{--}10$: $4 \times |5 - 25| = 4 \times 20 = 80$
  - $10\text{--}20$: $6 \times |15 - 25| = 6 \times 10 = 60$
  - $20\text{--}30$: $10 \times |25 - 25| = 0$
  - $30\text{--}40$: $6 \times |35 - 25| = 6 \times 10 = 60$
  - $40\text{--}50$: $4 \times |45 - 25| = 4 \times 20 = 80$
- Step 4: Total $= 80 + 60 + 0 + 60 + 80 = 280$.
- Step 5: $\text{MD}(\bar{x}) = \frac{280}{30} = \frac{28}{3} \approx 9.33$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the mean deviation about the mean for the arithmetic progression $a, a + d, a + 2d, \dots, a + 2nd$ ($d > 0$).
**Solution:**
- Step 1: Count terms: from $0d$ to $2nd$, there are $2n + 1$ terms.
- Step 2: Since an AP is symmetric, the mean equals the middle term: $\bar{x} = a + nd$.
- Step 3: Deviations from the mean are $-nd, -(n-1)d, \dots, -d, 0, d, \dots, (n-1)d, nd$.
- Step 4: Absolute deviations add up as:
  $$\sum |x_i - \bar{x}| = 2d(1 + 2 + \dots + n) = 2d \cdot \frac{n(n + 1)}{2} = n(n + 1)d$$
- Step 5: Divide by the total number of terms $(2n + 1)$:
  $$\text{MD}(\bar{x}) = \frac{n(n + 1)}{2n + 1}\,d$$
  *(Notice this famous JEE identity is independent of the starting term $a$!)*

---

### Try These (Topic 13.1)

1. **[Conceptual]** The sum of signed deviations $(x_i - \bar{x})$ of any dataset from its arithmetic mean $\bar{x}$ is always equal to:
a) $1$
b) $\bar{x}$
c) $0$
d) $n\bar{x}$

2. **[Conceptual]** For a given set of observations, the mean deviation $\frac{1}{n}\sum |x_i - A|$ takes its **minimum** possible value when $A$ is chosen as the:
a) Mean
b) Median
c) Mode
d) Range

3. **[Conceptual]** What is the median of the observations $18, 9, 24, 15, 31, 12, 20$?
a) $15$
b) $18$
c) $20$
d) $19$

4. **[Conceptual]** Find the mean deviation about the mean for the numbers $3, 5, 7, 9, 11$.
a) $2$
b) $2.4$
c) $3$
d) $1.6$

5. **[Conceptual]** If the mean of $x_1, x_2, \dots, x_n$ is $15$ and the mean deviation about the mean is $4$, what is the mean deviation about the mean of $3x_1 - 5, 3x_2 - 5, \dots, 3x_n - 5$?
a) $7$
b) $12$
c) $17$
d) $4$

6. **[Conceptual]** In a moderately skewed distribution, the mean is $24$ and the median is $26$. Using the empirical relation, the mode is approximately:
a) $28$
b) $30$
c) $22$
d) $25$

7. **[Conceptual]** Consider the grouped data with inclusive classes: $1\text{--}10$ (freq $3$), $11\text{--}20$ (freq $7$), $21\text{--}30$ (freq $6$), $31\text{--}40$ (freq $4$). What is the true median class after converting to continuous boundaries?
a) $10.5\text{--}20.5$
b) $20.5\text{--}30.5$
c) $1\text{--}10$
d) $30.5\text{--}40.5$

8. **[Conceptual]** What is the **mode** of the continuous data: Class $0\text{--}10$ (freq $5$), Class $10\text{--}20$ (freq $12$), Class $20\text{--}30$ (freq $8$), Class $30\text{--}40$ (freq $5$)?
a) $15.0$
b) $16.36$
c) $17.5$
d) $14.2$

9. **[Conceptual]** What is the mean deviation about the median of the first $20$ natural numbers $1, 2, 3, \dots, 20$?
a) $4.5$
b) $5$
c) $5.5$
d) $10$

10. **[Conceptual]** If every observation in a dataset is multiplied by $-2$ and then $7$ is added, the mean deviation about the median of the new dataset becomes:
a) $-2$ times the old MD
b) $-2$ times the old MD plus $7$
c) $2$ times the old MD
d) Unchanged

11. **[JEE Main 2026 Jan — 22 Jan Shift 2]** If the mean deviation about the median of the numbers $k, 2k, 3k, \dots, 1000k$ is $500$, then $k^2$ is equal to:
a) $9$
b) $1$
c) $4$
d) $16$

12. **[JEE Main 2025 Jan]** Marks obtained by all the students of class 12 are presented in a frequency distribution with classes of equal width. Let the median of this grouped data be $14$ with median class interval $12\text{--}18$ and median class frequency $12$. If the number of students whose marks are less than $12$ is $18$, then the total number of students is:
a) $52$
b) $48$
c) $44$
d) $40$

13. **[JEE Main 2024 Jan — 30 Jan Shift 1]** Let $M$ denote the median of the following frequency distribution:
    - Class $0\text{--}4$: frequency $3$
    - Class $4\text{--}8$: frequency $9$
    - Class $8\text{--}12$: frequency $10$
    - Class $12\text{--}16$: frequency $8$
    - Class $16\text{--}20$: frequency $6$
    Then $20M$ is equal to:
a) $416$
b) $104$
c) $52$
d) $208$

14. **[JEE Main 2024 Apr — 09 Apr Shift 1]** The frequency distribution of the age of students in a class of $40$ students is given below:
    - Age $15$: $5$ students
    - Age $16$: $8$ students
    - Age $17$: $5$ students
    - Age $18$: $12$ students
    - Age $19$: $x$ students
    - Age $20$: $y$ students
    If the mean deviation about the median is $1.25$, then $4x + 5y$ is equal to:
a) $46$
b) $43$
c) $44$
d) $47$

15. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Let the median and the mean deviation about the median of $7$ observations $170, 125, 230, 190, 210, a, b$ be $170$ and $\frac{205}{7}$ respectively. Then the mean deviation about the mean of these $7$ observations is:
a) $31$
b) $28$
c) $30$
d) $32$

### Answer Key (Topic 13.1)

1. c
2. b
3. b
4. b
5. b
6. b
7. a
8. b
9. b
10. c
11. c
12. c
13. d
14. c
15. c

### Step-by-Step Solutions (Topic 13.1)

1. **c:** By definition of mean, $\sum_{i=1}^{n} (x_i - \bar{x}) = \sum x_i - n\bar{x} = n\bar{x} - n\bar{x} = 0$.
2. **b:** A fundamental theorem of statistics states that the sum of absolute deviations $\sum |x_i - A|$ is minimized when $A$ is the median.
3. **b:** First sort ascending: $9, 12, 15, 18, 20, 24, 31$. Since $n = 7$ (odd), the median is the 4th value, which is $18$.
4. **b:** Mean $= \frac{3 + 5 + 7 + 9 + 11}{5} = 7$. Absolute deviations: $4, 2, 0, 2, 4$. Sum $= 12$. So $\text{MD} = \frac{12}{5} = 2.4$.
5. **b:** Subtracting $5$ shifts every point equally and leaves all distances unchanged; multiplying by $3$ scales every distance by $|3| = 3$. Hence new $\text{MD} = 3 \times 4 = 12$.
6. **b:** $\text{Mode} \approx 3\,\text{Median} - 2\,\text{Mean} = 3(26) - 2(24) = 78 - 48 = 30$.
7. **a:** Convert inclusive classes to exclusive boundaries: $0.5\text{--}10.5$ ($CF = 3$), $10.5\text{--}20.5$ ($CF = 10$), $20.5\text{--}30.5$ ($CF = 16$), $30.5\text{--}40.5$ ($CF = 20$). Here $\frac{N}{2} = \frac{20}{2} = 10$, which first appears in class $10.5\text{--}20.5$.
8. **b:** Highest frequency is $f_1 = 12$ in class $10\text{--}20$, with $l = 10$, $h = 10$, $f_0 = 5$, $f_2 = 8$. Mode $= 10 + \frac{12 - 5}{2(12) - 5 - 8} \times 10 = 10 + \frac{70}{11} \approx 16.36$.
9. **b:** Using the AP even-term shortcut ($n = 20, d = 1$): $\text{MD}(\text{median}) = \frac{n}{4}d = \frac{20}{4}(1) = 5$. (Direct check: median $= 10.5$, deviations are $0.5, 1.5, \dots, 9.5$ twice; sum $= 2 \times 50 = 100$; $\frac{100}{20} = 5$.)
10. **c:** Under $y = ax + b$, $\text{MD}(y) = |a|\,\text{MD}(x)$. Here $a = -2$, so $|a| = 2$, and adding $7$ has zero effect on spread.
11. **c:** This is an AP with $n = 1000$ (even) terms and common difference $k$. By the shortcut, $\text{MD}(\text{median}) = \frac{1000}{4}|k| = 250|k|$. Given $250|k| = 500 \implies |k| = 2 \implies k^2 = 4$. (Direct verification: median $= 500.5k$; sum for $i \le 500$ is $|k|\sum_{i=1}^{500}(500.5 - i) = 125000|k|$; both halves give $250000|k|$; dividing by $1000$ gives $250|k| = 500$.)
12. **c:** Using the grouped median formula with $M = 14$, $l = 12$, $h = 6$, $f = 12$, $CF = 18$:
    $14 = 12 + \left(\frac{\frac{N}{2} - 18}{12}\right) \times 6 \implies 2 = \frac{\frac{N}{2} - 18}{2} \implies \frac{N}{2} - 18 = 4 \implies \frac{N}{2} = 22 \implies N = 44$.
13. **d:** Compute cumulative frequencies: $0\text{--}4$: $3$; $4\text{--}8$: $12$; $8\text{--}12$: $22$; $12\text{--}16$: $30$; $16\text{--}20$: $36$. Thus $N = 36$ and $\frac{N}{2} = 18$. The median class is $8\text{--}12$ ($l = 8, h = 4, f = 10, CF = 12$).
    $M = 8 + \frac{18 - 12}{10} \times 4 = 8 + 2.4 = 10.4$. Therefore $20M = 20 \times 10.4 = 208$.
14. **c:** Total students $= 5 + 8 + 5 + 12 + x + y = 40 \implies x + y = 10$. Cumulative frequencies: up to age $17$ is $18$, up to age $18$ is $30$. Since $N = 40$, the 20th and 21st students both have age $18$, so the median is $M = 18$ (independent of $x, y$!). Now compute $\sum f_i |x_i - 18|$:
    $5(3) + 8(2) + 5(1) + 12(0) + x(1) + y(2) = 15 + 16 + 5 + x + 2y = 36 + x + 2y$.
    Given $\text{MD} = 1.25 = \frac{36 + x + 2y}{40} \implies 36 + x + 2y = 50 \implies x + 2y = 14$. Subtracting $x + y = 10$ gives $y = 4$ and $x = 6$. Thus $4x + 5y = 24 + 20 = 44$.
15. **c:** Sort the 5 known values: $125, 170, 190, 210, 230$. Since there are $7$ values and the median (4th value) is $170$, while $3$ known values ($190, 210, 230$) are already strictly greater than $170$, both $a$ and $b$ must satisfy $a \le 170$ and $b \le 170$. Thus the sorted order has $125, a, b$ on the left of $170$ (in some order).
    Absolute deviations from $170$: $(170 - 125) + (170 - a) + (170 - b) + 0 + 20 + 40 + 60 = 505 - (a + b)$.
    Given $\frac{505 - (a + b)}{7} = \frac{205}{7} \implies a + b = 300$.
    Now compute the mean: $\bar{x} = \frac{125 + 170 + 190 + 210 + 230 + 300}{7} = \frac{1225}{7} = 175$.
    Since $a \le 170 < 175$ and $b \le 170 < 175$, we have $|175 - a| + |175 - b| = 350 - (a + b) = 50$.
    Sum of all absolute deviations from $175$: $(175 - 125) + 50 + (175 - 170) + (190 - 175) + (210 - 175) + (230 - 175) = 50 + 50 + 5 + 15 + 35 + 55 = 210$.
    Therefore $\text{MD}(\bar{x}) = \frac{210}{7} = 30$.

---
## Topic 13.2: Variance and Standard Deviation (Ungrouped, Grouped, Change of Origin/Scale & Combined Variance)

### Full Detailed Explanation

#### Everyday Intuition
Mean deviation worked well using absolute value bars $|x_i - \bar{x}|$, yet absolute value bars have sharp corners that make algebra hard (you cannot easily expand or combine $|a - b|$!). Mathematicians found an even cleaner way to kill minus signs: **square every deviation** $(x_i - \bar{x})^2$!

Think of two things that happen when you square deviations:
1. Minus signs vanish automatically: $(-3)^2 = 9$ and $(+3)^2 = 9$.
2. Big errors get penalized much harder than tiny errors (a miss of $10$ counts $100$, while a miss of $1$ counts only $1$), which is why scientists and engineers love **variance**!

The average of these squared deviations is called **variance ($\sigma^2$)**. Because squaring changed the units (for example, runs became $\text{runs}^2$, or cm became $\text{cm}^2$), we take the positive square root at the end to bring the units back to normal. That square root is the **standard deviation ($\sigma$)**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Comparison of change of origin shifting a dataset without altering spread versus change of scale stretching spread" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ar-u13t2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="#2563EB"/></marker>
    <marker id="ao-u13t2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Change of Origin vs Change of Scale on Data {1, 2, 3}</text>

  <!-- Left panel: Shift of Origin -->
  <rect x="24" y="42" width="286" height="178" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="167" y="62" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">Shift of Origin: y = x + 3</text>
  <line x1="46" y1="108" x2="288" y2="108" stroke="currentColor" stroke-width="1.4"/>
  <!-- Original {1,2,3} -->
  <circle cx="80" cy="108" r="5" fill="#64748B"/>
  <circle cx="110" cy="108" r="5" fill="#64748B"/>
  <circle cx="140" cy="108" r="5" fill="#64748B"/>
  <text x="110" y="96" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Old {1, 2, 3}</text>
  <!-- Shift arrows -->
  <line x1="110" y1="118" x2="196" y2="144" stroke="#B8860B" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#ao-u13t2)"/>
  <text x="168" y="128" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">+3 slide</text>
  <!-- Shifted {4,5,6} -->
  <line x1="46" y1="154" x2="288" y2="154" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="170" cy="154" r="5.5" fill="#0F9D58"/>
  <circle cx="200" cy="154" r="5.5" fill="#0F9D58"/>
  <circle cx="230" cy="154" r="5.5" fill="#0F9D58"/>
  <text x="200" y="172" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">New {4, 5, 6}</text>
  <!-- Span brackets -->
  <line x1="80" y1="81" x2="140" y2="81" stroke="#64748B" stroke-width="1.5"/>
  <text x="110" y="77" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">gap = 1</text>
  <line x1="170" y1="184" x2="230" y2="184" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="200" y="197" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">Same gap = 1!</text>
  <text x="167" y="212" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Mean: +3  |  SD &amp; Variance: UNCHANGED</text>

  <!-- Right panel: Change of Scale -->
  <rect x="330" y="42" width="286" height="178" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.2"/>
  <text x="473" y="62" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">Change of Scale: y = 2x</text>
  <line x1="352" y1="108" x2="594" y2="108" stroke="currentColor" stroke-width="1.4"/>
  <!-- Original {1,2,3} -->
  <circle cx="390" cy="108" r="5" fill="#64748B"/>
  <circle cx="420" cy="108" r="5" fill="#64748B"/>
  <circle cx="450" cy="108" r="5" fill="#64748B"/>
  <text x="420" y="96" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Old {1, 2, 3}</text>
  <!-- Stretch arrow -->
  <line x1="420" y1="118" x2="478" y2="144" stroke="#2563EB" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#ar-u13t2)"/>
  <text x="476" y="128" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">x2 stretch</text>
  <!-- Scaled {2,4,6} -->
  <line x1="352" y1="154" x2="594" y2="154" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="420" cy="154" r="5.5" fill="#2563EB"/>
  <circle cx="480" cy="154" r="5.5" fill="#2563EB"/>
  <circle cx="540" cy="154" r="5.5" fill="#2563EB"/>
  <text x="480" y="172" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">New {2, 4, 6}</text>
  <!-- Span brackets -->
  <line x1="390" y1="81" x2="450" y2="81" stroke="#64748B" stroke-width="1.5"/>
  <text x="420" y="77" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">gap = 1</text>
  <line x1="420" y1="184" x2="540" y2="184" stroke="#2563EB" stroke-width="1.8"/>
  <text x="480" y="197" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">Gap DOUBLED = 2!</text>
  <text x="473" y="212" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">SD: x|a|  |  Variance: x a² (x4 here!)</text>
</svg>

1. **Definition of Variance ($\sigma^2$) and Standard Deviation ($\sigma$):**
   - For ungrouped data $x_1, \dots, x_n$ with mean $\bar{x}$, variance is the average of squared deviations:
     $$\sigma^2 = \frac{1}{n}\sum_{i=1}^{n} (x_i - \bar{x})^2$$
   - Standard deviation is simply $\sigma = \sqrt{\sigma^2} \ge 0$.
   - Notice $\sigma^2 = 0$ if and only if **every single observation is identical** ($x_1 = x_2 = \dots = x_n$).

2. **The Algebraic Shortcut Formula (Expand the Square!):**
   - Watch what happens when we expand $(x_i - \bar{x})^2 = x_i^2 - 2\bar{x}x_i + \bar{x}^2$:
     $$\frac{1}{n}\sum x_i^2 - 2\bar{x}\underbrace{\left(\frac{1}{n}\sum x_i\right)}_{\bar{x}} + \frac{1}{n}\sum \bar{x}^2 = \frac{1}{n}\sum x_i^2 - 2\bar{x}^2 + \bar{x}^2 = \frac{1}{n}\sum x_i^2 - (\bar{x})^2$$
   - Memorize this as a plain English sentence: **Variance = (Mean of squares) $-$ (Square of the mean)**.
   - Since variance is always $\ge 0$, this instantly proves $\frac{1}{n}\sum x_i^2 \ge \left(\frac{1}{n}\sum x_i\right)^2$!
   - Also, for ANY fixed dataset, $\sum (x_i - A)^2$ is **minimum** when $A = \bar{x}$ (the mean)! Compare that with Topic 13.1, where $\sum |x_i - A|$ was minimum at the **median**.

3. **Discrete & Continuous Grouped Data:**
   - Replace $\frac{1}{n}$ by $\frac{1}{N}$ (where $N = \sum f_i$) and multiply each term by its frequency $f_i$. For continuous classes like $0\text{--}10$, use the **class mark (midpoint)** $x_i = 5$.
   - With assumed mean $A$ and step size $h > 0$, define $u_i = \frac{x_i - A}{h}$. Because $x_i = A + h u_i$, we get:
     $$\sigma_x^2 = h^2 \left[\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2\right]$$
   - This **step-deviation formula** turns ugly 3-digit class marks (like $105, 115, 125$) into tiny integers ($-1, 0, 1$)!

4. **Change of Origin and Scale ($y_i = ax_i + b$):**
   - **Adding/subtracting $b$ (change of origin):** Everyone moves right or left by the exact same amount, so gaps between points do not change! Thus $\bar{y} = \bar{x} + b$, $\sigma_y = \sigma_x$, and $\sigma_y^2 = \sigma_x^2$.
   - **Multiplying by $a$ (change of scale):** Every gap scales by $|a|$ (even if $a$ is negative, distances stay positive!). So squared gaps scale by $a^2$!
   - Combined rule for $y_i = ax_i + b$:
     $$\bar{y} = a\bar{x} + b, \qquad \sigma_y = |a|\,\sigma_x, \qquad \text{Var}(y) = a^2\,\text{Var}(x)$$

5. **Correcting Wrong Observations (Huge JEE Main Favorite!):**
   - Suppose a student accidentally recorded $x_{\text{wrong}}$ instead of $x_{\text{correct}}$ (one or two items). Never panic! Simply recover the two totals:
     - Old sum: $\sum x_{\text{old}} = n \cdot \bar{x}_{\text{old}}$
     - Old sum of squares: $\sum x_{\text{old}}^2 = n \cdot (\sigma_{\text{old}}^2 + \bar{x}_{\text{old}}^2)$
   - Swap out the wrong term(s) and add in the right term(s):
     - $\sum x_{\text{new}} = \sum x_{\text{old}} - x_{\text{wrong}} + x_{\text{correct}}$
     - $\sum x_{\text{new}}^2 = \sum x_{\text{old}}^2 - x_{\text{wrong}}^2 + x_{\text{correct}}^2$
   - Finally plug both into $\sigma_{\text{new}}^2 = \frac{\sum x_{\text{new}}^2}{n} - \left(\frac{\sum x_{\text{new}}}{n}\right)^2$!

6. **Combined Mean and Combined Variance of Two Groups:**
   - Group 1 has size $n_1$, mean $\bar{x}_1$, variance $\sigma_1^2$.
   - Group 2 has size $n_2$, mean $\bar{x}_2$, variance $\sigma_2^2$.
   - Combined mean: $\bar{x} = \frac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}$.
   - Define mean shifts $d_1 = \bar{x}_1 - \bar{x}$ and $d_2 = \bar{x}_2 - \bar{x}$.
   - Combined variance adds the **within-group spread** ($\sigma_1^2, \sigma_2^2$) AND the **between-group shift** ($d_1^2, d_2^2$):
     $$\sigma^2 = \frac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1 + n_2}$$

7. **Coefficient of Variation (CV) — Comparing Consistency:**
   - $\text{CV} = \frac{\sigma}{\bar{x}} \times 100\%$ (defined when $\bar{x} \neq 0$, usually $\bar{x} > 0$).
   - **Smaller CV** means **more consistent / less variable / more reliable** data!

#### Formulas, Symbols & Conditions
- **Ungrouped variance & standard deviation ($n$ observations):**
$$\sigma^2 = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2 = \frac{1}{n}\sum_{i=1}^{n} x_i^2 - (\bar{x})^2, \qquad \sigma = \sqrt{\sigma^2}$$
  *(In JEE Main, variance always uses denominator $n$, NOT $n - 1$.)*
- **Grouped / discrete variance ($N = \sum f_i$):**
$$\sigma^2 = \frac{1}{N}\sum f_i(x_i - \bar{x})^2 = \frac{1}{N}\sum f_i x_i^2 - \left(\frac{1}{N}\sum f_i x_i\right)^2$$
- **Step-deviation variance ($u_i = \frac{x_i - A}{h}$):**
$$\sigma^2 = h^2\left[\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2\right]$$
- **Linear transformation ($y_i = ax_i + b$):**
$$\bar{y} = a\bar{x} + b, \qquad \sigma_y = |a|\,\sigma_x, \qquad \sigma_y^2 = a^2\sigma_x^2$$
- **Combined variance of two groups:**
$$\sigma^2 = \frac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1 + n_2} = \frac{n_1\sigma_1^2 + n_2\sigma_2^2}{n_1 + n_2} + \frac{n_1 n_2}{(n_1 + n_2)^2}(\bar{x}_1 - \bar{x}_2)^2$$
  where $d_1 = \bar{x}_1 - \bar{x}$, $d_2 = \bar{x}_2 - \bar{x}$, and $\bar{x} = \frac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}$.
- **Famous Standard AP Variance Formula (MUST MEMORIZE!):**
  - First $n$ natural numbers $\{1, 2, \dots, n\}$:
    $$\bar{x} = \frac{n + 1}{2}, \qquad \sigma^2 = \frac{n^2 - 1}{12}$$
  - Any AP of $n$ terms $a, a+d, \dots, a+(n-1)d$:
    $$\bar{x} = a + \frac{(n - 1)d}{2}, \qquad \sigma^2 = \frac{n^2 - 1}{12}\,d^2$$
- **Useful identity for pairwise products:**
$$\sum_{i=1}^{n} x_i^2 = \left(\sum_{i=1}^{n} x_i\right)^2 - 2\sum_{1 \le i < j \le n} x_i x_j$$
- **Coefficient of variation:**
$$\text{CV} = \frac{\sigma}{\bar{x}} \times 100\%$$

#### Common Mistakes & Traps
- **Trap 1 (Confusing variance with standard deviation):** Always underline whether the question asks for $\sigma^2$ (variance) or $\sigma$ (SD)!
- **Trap 2 (Writing $\text{Var}(ax + b) = a\text{Var}(x) + b$):** Completely wrong! Variance **ignores $+b$** and multiplies by **$a^2$** (not $a$ and not $|a|$!).
- **Trap 3 (Forgetting the $d_1^2, d_2^2$ terms in combined variance):** Combined variance is NOT simply the average of $\sigma_1^2$ and $\sigma_2^2$ unless $\bar{x}_1 = \bar{x}_2$!
- **Trap 4 (Wrong recovery of $\sum x^2$):** When correcting a misread value, $\sum x^2 = n(\sigma^2 + \bar{x}^2)$—do NOT forget to add $\bar{x}^2$, and remember to square the wrong/right values when subtracting/adding!
- **Trap 5 (Using $n - 1$ sample variance):** JEE Main uses population variance denominator $n$ unless explicitly told otherwise.

#### JEE Main Speed Shortcuts
- **Variance of any AP in 2 seconds:** Count the terms $n$, spot the common difference $d$, and plug into $\frac{n^2 - 1}{12}d^2$! (Example: $1, 3, 5, 7, 9$ has $n = 5, d = 2 \implies \sigma^2 = \frac{24}{12}(4) = 8$.)
- **Centered shift trick for unknown pairs $(x, y)$:** When given mean $\bar{x}$ and variance $\sigma^2$ with two unknowns $x, y$, work with $u = x - \bar{x}$ and $v = y - \bar{x}$! Then $u + v = -\sum_{\text{known}}(x_i - \bar{x})$ and $u^2 + v^2 = n\sigma^2 - \sum_{\text{known}}(x_i - \bar{x})^2$. Numbers shrink from 4 digits to 1–2 digits!
- **Equal-size combined variance ($n_1 = n_2$):** Simplifies immediately to $\sigma^2 = \frac{\sigma_1^2 + \sigma_2^2}{2} + \left(\frac{\bar{x}_1 - \bar{x}_2}{2}\right)^2$!
- **$\sigma^2$ invariant under $\sum(x_i - \beta)^2$:** Writing $y_i = x_i - \beta$ immediately gives $\sigma_x^2 = \frac{1}{n}\sum (x_i - \beta)^2 - (\bar{x} - \beta)^2$!

---

### Solved Examples (Topic 13.2)

#### Example 1 (Basic Foundation)
**Question:** Find the variance and standard deviation of the dataset: $6, 8, 10, 12, 14$.
**Solution:**
- Step 1: Total count $n = 5$. Mean $\bar{x} = \frac{6 + 8 + 10 + 12 + 14}{5} = 10$.
- Step 2: Deviations from mean: $-4, -2, 0, 2, 4$.
- Step 3: Squared deviations: $16, 4, 0, 4, 16$. Sum $= 40$.
- Step 4: Variance $\sigma^2 = \frac{40}{5} = 8$. Standard deviation $\sigma = \sqrt{8} = 2\sqrt{2}$.
- *(Speed check with AP formula: $n = 5, d = 2 \implies \sigma^2 = \frac{25 - 1}{12}(2^2) = 2 \times 4 = 8$. Matches!)*

#### Example 2 (Basic Foundation)
**Question:** The variance of $20$ observations is $5$. If each observation is multiplied by $3$ and then $4$ is subtracted, find the new variance and new standard deviation.
**Solution:**
- Step 1: Transformation is $y_i = 3x_i - 4$, so $a = 3$ and $b = -4$.
- Step 2: Variance ignores shift $b = -4$ and multiplies by $a^2 = 3^2 = 9$.
- Step 3: New variance $= 9 \times 5 = 45$.
- Step 4: New standard deviation $= \sqrt{45} = 3\sqrt{5}$. (Check: $|a|\sigma_x = 3\sqrt{5}$.)

#### Example 3 (Application)
**Question:** Find the mean and variance of the discrete distribution:
- $x = 4$: frequency $3$
- $x = 8$: frequency $5$
- $x = 11$: frequency $9$
- $x = 17$: frequency $5$
- $x = 20$: frequency $4$
- $x = 24$: frequency $3$
- $x = 32$: frequency $1$
**Solution:**
- Step 1: Total frequency $N = 3 + 5 + 9 + 5 + 4 + 3 + 1 = 30$.
- Step 2: Compute $\sum f_i x_i = 3(4) + 5(8) + 9(11) + 5(17) + 4(20) + 3(24) + 1(32) = 12 + 40 + 99 + 85 + 80 + 72 + 32 = 420$.
- Step 3: Mean $\bar{x} = \frac{420}{30} = 14$.
- Step 4: Deviations $(x_i - 14)$: $-10, -6, -3, 3, 6, 10, 18$.
- Step 5: Compute $\sum f_i (x_i - 14)^2$:
  $3(100) + 5(36) + 9(9) + 5(9) + 4(36) + 3(100) + 1(324) = 300 + 180 + 81 + 45 + 144 + 300 + 324 = 1374$.
- Step 6: Variance $\sigma^2 = \frac{1374}{30} = 45.8$.

#### Example 4 (Application)
**Question:** Group 1 has $100$ students with mean marks $60$ and variance $25$. Group 2 has $150$ students with mean marks $70$ and variance $36$. Find the combined mean and combined variance of all $250$ students.
**Solution:**
- Step 1: Combined mean: $\bar{x} = \frac{100(60) + 150(70)}{250} = \frac{6000 + 10500}{250} = \frac{16500}{250} = 66$.
- Step 2: Mean shifts: $d_1 = 60 - 66 = -6$ ($d_1^2 = 36$), $d_2 = 70 - 66 = 4$ ($d_2^2 = 16$).
- Step 3: Combined variance:
  $$\sigma^2 = \frac{100(25 + 36) + 150(36 + 16)}{250} = \frac{100(61) + 150(52)}{250} = \frac{6100 + 7800}{250} = \frac{13900}{250} = 55.6$$

#### Example 5 (JEE Main Entrance Level)
**Question:** The mean and variance of $10$ observations are $15$ and $9$ respectively. Later it was discovered that an observation $12$ was wrongly recorded as $22$. Find the correct variance.
**Solution:**
- Step 1: Old sum: $\sum x_{\text{old}} = 10 \times 15 = 150$.
- Step 2: Correct sum: $\sum x_{\text{new}} = 150 - 22 + 12 = 140 \implies \bar{x}_{\text{new}} = \frac{140}{10} = 14$.
- Step 3: Old sum of squares: $\sum x_{\text{old}}^2 = n(\sigma_{\text{old}}^2 + \bar{x}_{\text{old}}^2) = 10(9 + 225) = 2340$.
- Step 4: Correct sum of squares: $\sum x_{\text{new}}^2 = 2340 - 22^2 + 12^2 = 2340 - 484 + 144 = 2000$.
- Step 5: Correct variance: $\sigma_{\text{new}}^2 = \frac{2000}{10} - 14^2 = 200 - 196 = 4$.

---

### Try These (Topic 13.2)

1. **[Conceptual]** What is the variance of the observations $7, 7, 7, 7, 7$?
a) $7$
b) $1$
c) $0$
d) $49$

2. **[Conceptual]** If the variance of a dataset is $16$, then its standard deviation is:
a) $256$
b) $4$
c) $\pm 4$
d) $8$

3. **[Conceptual]** The variance of the numbers $2, 4, 6, 8, 10$ is:
a) $4$
b) $6$
c) $8$
d) $10$

4. **[Conceptual]** The variance of the first $7$ natural numbers $1, 2, 3, 4, 5, 6, 7$ is:
a) $3$
b) $4$
c) $5$
d) $\frac{49}{12}$

5. **[Conceptual]** If $10$ is added to every observation of a dataset whose variance is $12$, the new variance is:
a) $22$
b) $112$
c) $12$
d) $120$

6. **[Conceptual]** If $\text{Var}(X) = 4$, then $\text{Var}(-3X + 5)$ is equal to:
a) $-12$
b) $12$
c) $36$
d) $41$

7. **[Conceptual]** A dataset has mean $15$ and variance $9$. Its coefficient of variation (CV) is:
a) $60\%$
b) $20\%$
c) $15\%$
d) $30\%$

8. **[Conceptual]** Two groups of $10$ observations each have means $5$ and $9$, and both have variance $4$. The variance of the combined $20$ observations is:
a) $4$
b) $6$
c) $8$
d) $12$

9. **[Conceptual]** For $10$ observations $x_1, \dots, x_{10}$, if $\sum_{i=1}^{10}(x_i - 5) = 20$ and $\sum_{i=1}^{10}(x_i - 5)^2 = 100$, then the variance of $x_1, \dots, x_{10}$ is:
a) $10$
b) $6$
c) $8$
d) $4$

10. **[Conceptual]** Factory A produces bulbs with mean life $50$ months and SD $5$ months. Factory B produces bulbs with mean life $100$ months and SD $8$ months. Which factory is more consistent?
a) Factory A
b) Factory B
c) Both are equally consistent
d) Cannot be determined

11. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let $X = \{x \in \mathbb{N} : 1 \le x \le 19\}$ and for some $a, b \in \mathbb{R}$, $Y = \{ax + b : x \in X\}$. If the mean and variance of the elements of $Y$ are $30$ and $750$, respectively, then the sum of all possible values of $b$ is:
a) $60$
b) $100$
c) $80$
d) $20$

12. **[JEE Main 2025 Apr]** The mean and standard deviation of $100$ observations are $40$ and $5.1$, respectively. By mistake one observation is taken as $50$ instead of $40$. If the correct mean and the correct standard deviation are $\mu$ and $\sigma$ respectively, then $10(\mu + \sigma)$ is equal to:
a) $445$
b) $451$
c) $447$
d) $449$

13. **[JEE Main 2024 Jan — 27 Jan Shift 1]** Let $a_1, a_2, \dots, a_{10}$ be $10$ observations such that $\sum_{k=1}^{10} a_k = 50$ and $\sum_{1 \le k < j \le 10} a_k a_j = 1100$. Then the standard deviation of $a_1, a_2, \dots, a_{10}$ is equal to:
a) $5$
b) $\sqrt{5}$
c) $10$
d) $\sqrt{115}$

14. **[JEE Main 2023 Apr — 06 Apr Shift 1]** The mean and variance of a set of $15$ numbers are $12$ and $14$ respectively. The mean and variance of another set of $15$ numbers are $14$ and $\sigma^2$ respectively. If the variance of all the $30$ numbers in the two sets is $13$, then $\sigma^2$ is equal to:
a) $10$
b) $11$
c) $9$
d) $12$

15. **[JEE Main 2026 Jan — 23 Jan Shift 2]** If the mean and the variance of the data:
    - Class $4\text{--}8$: frequency $3$
    - Class $8\text{--}12$: frequency $\lambda$
    - Class $12\text{--}16$: frequency $4$
    - Class $16\text{--}20$: frequency $7$
    are $\mu$ and $19$ respectively, then the value of $\lambda + \mu$ is:
a) $21$
b) $19$
c) $20$
d) $18$

### Answer Key (Topic 13.2)

1. c
2. b
3. c
4. b
5. c
6. c
7. b
8. c
9. b
10. b
11. a
12. d
13. b
14. a
15. b

### Step-by-Step Solutions (Topic 13.2)

1. **c:** Every observation equals the mean $7$, so every deviation $(x_i - 7) = 0$. Variance $= 0$.
2. **b:** Standard deviation is the **non-negative** square root of variance: $\sigma = \sqrt{16} = 4$ (never negative!).
3. **c:** This is an AP with $n = 5$ and $d = 2$. Variance $= \frac{n^2 - 1}{12}d^2 = \frac{24}{12}(4) = 8$.
4. **b:** First $n$ natural numbers have variance $\frac{n^2 - 1}{12}$. For $n = 7$: $\frac{49 - 1}{12} = \frac{48}{12} = 4$.
5. **c:** Adding a constant (shift of origin) slides every point equally and leaves variance completely unchanged: $12$.
6. **c:** Under $y = ax + b$, $\text{Var}(y) = a^2\text{Var}(x)$. Here $a = -3$, so $\text{Var}(-3X + 5) = (-3)^2 \times 4 = 9 \times 4 = 36$.
7. **b:** Standard deviation $\sigma = \sqrt{9} = 3$. $\text{CV} = \frac{\sigma}{\bar{x}} \times 100\% = \frac{3}{15} \times 100\% = 20\%$.
8. **c:** Combined mean $\bar{x} = \frac{5 + 9}{2} = 7$. Equal-size shortcut: $\sigma^2 = \frac{\sigma_1^2 + \sigma_2^2}{2} + \left(\frac{\bar{x}_1 - \bar{x}_2}{2}\right)^2 = \frac{4 + 4}{2} + \left(\frac{4}{2}\right)^2 = 4 + 4 = 8$.
9. **b:** Shift to $y_i = x_i - 5$. Shifting origin does not change variance! $\bar{y} = \frac{20}{10} = 2$, so $\text{Var}(x) = \text{Var}(y) = \frac{100}{10} - 2^2 = 10 - 4 = 6$.
10. **b:** $\text{CV}_A = \frac{5}{50} \times 100\% = 10\%$. $\text{CV}_B = \frac{8}{100} \times 100\% = 8\%$. Smaller CV means more consistent, so Factory B is more consistent!
11. **a:** $X = \{1, 2, \dots, 19\}$ has $n = 19$, mean $\bar{x} = \frac{19 + 1}{2} = 10$, and variance $\sigma_x^2 = \frac{19^2 - 1}{12} = \frac{360}{12} = 30$.
    For $Y = aX + b$: $\sigma_y^2 = a^2 \sigma_x^2 \implies 30a^2 = 750 \implies a^2 = 25 \implies a = 5$ or $a = -5$.
    Also $\bar{y} = 10a + b = 30$:
    - If $a = 5$: $b = 30 - 50 = -20$.
    - If $a = -5$: $b = 30 + 50 = 80$.
    Sum of all possible values of $b = -20 + 80 = 60$.
12. **d:** Correct mean $\mu = \frac{100(40) - 50 + 40}{100} = \frac{3990}{100} = 39.9$.
    Old $\sum x_i^2 = 100(40^2 + 5.1^2) = 100(1600 + 26.01) = 162601$.
    Correct $\sum x_i^2 = 162601 - 50^2 + 40^2 = 162601 - 2500 + 1600 = 161701$.
    Correct variance $\sigma^2 = \frac{161701}{100} - (39.9)^2 = 1617.01 - 1592.01 = 25 \implies \sigma = 5$.
    Therefore $10(\mu + \sigma) = 10(39.9 + 5) = 449$.
13. **b:** Use $\left(\sum a_k\right)^2 = \sum a_k^2 + 2\sum_{k < j} a_k a_j$.
    Thus $50^2 = \sum a_k^2 + 2(1100) \implies \sum a_k^2 = 2500 - 2200 = 300$.
    Mean $\bar{a} = \frac{50}{10} = 5$.
    Variance $\sigma^2 = \frac{300}{10} - 5^2 = 30 - 25 = 5$. Hence standard deviation $\sigma = \sqrt{5}$.
14. **a:** Both sets have size $n_1 = n_2 = 15$, so the combined mean is $\bar{x} = \frac{12 + 14}{2} = 13$.
    Shifts: $d_1 = 12 - 13 = -1$, $d_2 = 14 - 13 = 1$.
    Combined variance shortcut: $13 = \frac{14 + \sigma^2}{2} + \left(\frac{14 - 12}{2}\right)^2 = \frac{14 + \sigma^2}{2} + 1$.
    So $\frac{14 + \sigma^2}{2} = 12 \implies 14 + \sigma^2 = 24 \implies \sigma^2 = 10$.
15. **b:** Class midpoints are $6, 10, 14, 18$ with frequencies $3, \lambda, 4, 7$. Let $N = 14 + \lambda$.
    $\sum f_i x_i = 3(6) + 10\lambda + 4(14) + 7(18) = 18 + 10\lambda + 56 + 126 = 200 + 10\lambda$.
    Since $\lambda = N - 14$, rewrite $\sum f_i x_i = 200 + 10(N - 14) = 60 + 10N$.
    $\sum f_i x_i^2 = 3(36) + 100\lambda + 4(196) + 7(324) = 108 + 100\lambda + 784 + 2268 = 3160 + 100\lambda = 1760 + 100N$.
    Plug into variance $= 19$:
    $$19 = \frac{1760 + 100N}{N} - \left(\frac{60 + 10N}{N}\right)^2$$
    Multiply by $N^2$: $19N^2 = 1760N + 100N^2 - (3600 + 1200N + 100N^2) = 560N - 3600$.
    So $19N^2 - 560N + 3600 = 0 \implies (N - 20)(19N - 180) = 0$.
    Since $N$ must be a positive integer, $N = 20 \implies \lambda = 20 - 14 = 6$.
    Mean $\mu = \frac{60 + 10(20)}{20} = \frac{260}{20} = 13$. Therefore $\lambda + \mu = 6 + 13 = 19$.

---


## Topic 13.3: Probability Basics, Sample Space, Addition Theorem and Complements

### Full Detailed Explanation

#### Everyday Intuition
When you roll a fair six-sided die, there are $6$ equally likely faces—that complete list of outcomes $\{1, 2, 3, 4, 5, 6\}$ is the **sample space** $S$. If you ask for the chance of getting an even number ($\{2, 4, 6\}$), you simply divide *favorable outcomes* by *total outcomes*: $\frac{3}{6} = \frac{1}{2}$. Now suppose you ask: "What is the chance of drawing a card that is a **Heart OR a King**?" If you blindly add $\frac{13}{52} + \frac{4}{52}$, you accidentally count the **King of Hearts twice**! Subtracting that overlap ($\frac{1}{52}$) gives $\frac{16}{52}$. That exact overlap rule is the **Addition Theorem of Probability**. And when "at least one" feels messy to count directly, counting the opposite (**none**) and subtracting from $1$ solves it in seconds!

#### Step-by-Step Concept Mechanism
1. **Classical Probability (Equally Likely Outcomes):**
   If a random experiment has $n(S)$ equally likely outcomes and event $E$ contains $n(E)$ of them:
   $$P(E) = \frac{n(E)}{n(S)}, \qquad 0 \le P(E) \le 1$$
   - Impossible event: $P(\emptyset) = 0$. Sure event: $P(S) = 1$.
2. **Complement Rule ("NOT $E$" / "At Least One"):**
   The complement $E'$ (or $\bar{E}$) consists of all outcomes *not* in $E$. Since $E$ and $E'$ partition $S$:
   $$P(E) + P(E') = 1 \implies P(E) = 1 - P(E')$$
   Whenever a question says **"at least one"**, **"non-zero"**, or **"divisible by 3"**, check whether the complement ("none", "zero", "neither divisible by 3") is far simpler to count!
3. **Mutually Exclusive vs Exhaustive Events:**
   - **Mutually exclusive (disjoint):** $A \cap B = \emptyset$ (cannot happen together), so $P(A \cap B) = 0$.
   - **Exhaustive:** $A \cup B = S$ (together cover every outcome), so $P(A \cup B) = 1$.
4. **Addition Theorem (Inclusion–Exclusion):**
   - For **any two events** $A, B$:
     $$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
     ("At least one of $A, B$".) If $A, B$ are mutually exclusive, $P(A \cup B) = P(A) + P(B)$.
   - For **exactly one** of $A, B$:
     $$P(A \cap B') + P(A' \cap B) = P(A) + P(B) - 2P(A \cap B)$$
   - For **three events** $A, B, C$:
     $$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(C \cap A) + P(A \cap B \cap C)$$
5. **De Morgan's Laws (turning "neither" into union):**
   - $P(A' \cap B') = P\bigl((A \cup B)'\bigr) = 1 - P(A \cup B)$ ("neither $A$ nor $B$").
   - $P(A' \cup B') = P\bigl((A \cap B)'\bigr) = 1 - P(A \cap B)$ ("not both $A$ and $B$").
6. **Counting Shortcuts with P&C:** When choosing $r$ items from $n$ *without replacement*, use combinations $\binom{n}{r}$; when choosing ordered pairs or *with replacement*, multiply choices ($n \times (n-1)$ or $n^r$). Notice: for symmetric problems like "product/sum", combinations and ordered permutations give the exact same probability as long as numerator and denominator match!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Venn Diagram: Addition Theorem, Overlap &amp; Complement</text>
  <!-- Sample space S -->
  <rect x="34" y="44" width="350" height="178" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.6"/>
  <text x="48" y="64" font-size="12" font-weight="bold" fill="currentColor">Sample Space S  (P(S) = 1)</text>
  <!-- Circle A -->
  <circle cx="164" cy="136" r="64" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="2.2"/>
  <!-- Circle B -->
  <circle cx="246" cy="136" r="64" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="2.2"/>
  <!-- Labels inside Venn -->
  <text x="130" y="128" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">A only</text>
  <text x="130" y="146" text-anchor="middle" font-size="10.5" fill="currentColor">A &#x2229; B'</text>
  <text x="205" y="131" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#DC2626">A &#x2229; B</text>
  <text x="205" y="148" text-anchor="middle" font-size="10" fill="#DC2626">(Both)</text>
  <text x="280" y="128" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">B only</text>
  <text x="280" y="146" text-anchor="middle" font-size="10.5" fill="currentColor">A' &#x2229; B</text>
  <text x="320" y="206" text-anchor="middle" font-size="10.5" fill="#64748B">Outside: A' &#x2229; B' = (A &#x222A; B)'</text>
  <!-- Formula panel -->
  <rect x="404" y="44" width="214" height="178" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="416" y="68" font-size="12" font-weight="bold" fill="#B8860B">Key Probability Laws</text>
  <text x="416" y="92" font-size="10.8" fill="currentColor">P(A&#x222A;B) = P(A)+P(B)-P(A&#x2229;B)</text>
  <text x="416" y="116" font-size="10.8" fill="currentColor">P(A') = 1 - P(A)</text>
  <text x="416" y="140" font-size="10.8" fill="#2563EB">P(A only) = P(A) - P(A&#x2229;B)</text>
  <text x="416" y="164" font-size="10.8" fill="#0F9D58">P(exact 1) = P(A)+P(B)-2P(A&#x2229;B)</text>
  <text x="416" y="188" font-size="10.8" fill="#DC2626">P(A'&#x2229;B') = 1 - P(A&#x222A;B)</text>
  <text x="416" y="210" font-size="10" fill="#64748B">Disjoint &#x21D2; P(A&#x2229;B) = 0</text>
</svg>

#### Formulas, Symbols & Conditions
- $P(E) = \dfrac{n(E)}{n(S)}$, valid when outcomes in $S$ are finite and equally likely; always $0 \le P(E) \le 1$.
- $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ (holds for **all** events $A, B$, whether independent or not).
- $P(A \cap B') = P(A) - P(A \cap B)$ ("$A$ occurs and $B$ does not").
- $P(\text{at least one of } A, B, C) = \sum P(A) - \sum P(A \cap B) + P(A \cap B \cap C)$.
- **Odds in favor of $E$:** $a : b$ means $n(E) : n(E') = a : b \implies P(E) = \dfrac{a}{a + b}$. **Odds against $E$:** $a : b$ means $P(E') : P(E) = a : b \implies P(E) = \dfrac{b}{a + b}$.
- **Power-set disjoint pairs:** For a set $S$ with $n$ elements, the number of ordered pairs $(A, B) \in P(S)\times P(S)$ with $A \cap B = \emptyset$ is $3^n$, out of $(2^n)^2 = 4^n$ total ordered pairs, giving probability $\left(\dfrac{3}{4}\right)^n$.

#### Common Mistakes & Traps
- **Counting $A \cap B$ twice:** Adding $P(A) + P(B)$ without subtracting $P(A \cap B)$ when events overlap.
- **Confusing "exactly one" with "at least one":** "At least one" subtracts $P(A \cap B)$ *once*; "exactly one" subtracts $2P(A \cap B)$!
- **Mixing ordered and unordered counting:** If denominator is $\binom{n}{2}$ (unordered pairs), numerator MUST count unordered pairs too! Don't use $\binom{50}{2}$ in denominator and $16 \times 34$... wait: for one multiple of 3 and one non-multiple, unordered IS $16 \times 34$, whereas for *both* multiples of 3, unordered is $\binom{16}{2}$ (NOT $16 \times 15$).
- **Treating sums of two dice as equally likely:** Sums $2$ to $12$ are NOT equally likely! Always count over the $36$ ordered pairs $(d_1, d_2)$.
- **Forgetting non-negative vs natural numbers:** Check whether $0$ is included in the sample space!

#### JEE Main Speed Shortcuts
- **Element-by-element choice trick for subsets:** Whenever picking subsets $(A, B)$ of an $n$-element set with a constraint (like $A \cap B = \emptyset$ or $A \subseteq B$), count how many states each element can be in ($3$ choices here!), then raise to the $n$-th power: $3^n / 4^n$.
- **Two-dice sum frequencies (memorize the pyramid!):** Sum $2,3,4,5,6,7,8,9,10,11,12$ has counts $1,2,3,4,5,6,5,4,3,2,1$ (out of $36$).
- **"At least one" = $1 -$ "none":** Almost always cuts 4 cases down to 1 single fraction.

### Solved Examples (Topic 13.3)

#### Example 1 (Basic: Addition Theorem on Cards)
One card is drawn from a standard deck of $52$ cards. Find the probability that it is either a Spade or a Face card (J, Q, K).
- **Solution:**
  $P(S) = \dfrac{13}{52}$, $P(F) = \dfrac{12}{52}$, and $P(S \cap F) = \dfrac{3}{52}$ (J, Q, K of Spades).
  $$P(S \cup F) = \frac{13 + 12 - 3}{52} = \frac{22}{52} = \frac{11}{26}$$

#### Example 2 (Basic-Intermediate: Two-Dice Sum Probability)
Two fair dice are rolled together. Find the probability that the sum is either a multiple of $3$ or a multiple of $4$.
- **Solution:**
  Use the frequency pyramid (total $= 36$):
  - Multiples of $3$ (sums $3, 6, 9, 12$): $2 + 5 + 4 + 1 = 12$.
  - Multiples of $4$ (sums $4, 8, 12$): $3 + 5 + 1 = 9$.
  - Overlap (multiple of $12$, sum $12$): $1$.
  $$P = \frac{12 + 9 - 1}{36} = \frac{20}{36} = \frac{5}{9}$$

#### Example 3 (Intermediate: De Morgan's Law & Exactly One)
Given $P(A) = 0.5$, $P(B) = 0.4$, and $P(A \cup B) = 0.7$, find (i) $P(A \cap B)$, (ii) $P(\text{exactly one of } A, B)$, and (iii) $P(\text{neither } A \text{ nor } B)$.
- **Solution:**
  - (i) $P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0.5 + 0.4 - 0.7 = 0.2$.
  - (ii) $P(\text{exactly one}) = 0.5 + 0.4 - 2(0.2) = 0.5$.
  - (iii) $P(A' \cap B') = 1 - P(A \cup B) = 1 - 0.7 = 0.3$.

#### Example 4 (Intermediate: Counting with Combinations — Different Digits on Dice)
Three fair dice are rolled simultaneously. Find the probability of getting three distinct numbers.
- **Solution:**
  Total ordered triples $= 6^3 = 216$.
  Favorable triples $= 6 \times 5 \times 4 = 120$.
  $$P = \frac{120}{216} = \frac{5}{9}$$

#### Example 5 (JEE Main Level: Quadratic Roots Probability)
The coefficients $a, b, c$ in $ax^2 + bx + c = 0$ are chosen independently with replacement from $\{1, 2, 3, 4, 5, 6, 7, 8\}$. Find the probability that the quadratic has repeated real roots.
- **Solution:**
  Total choices $= 8^3 = 512$.
  Repeated roots require $D = b^2 - 4ac = 0 \implies ac = \left(\dfrac{b}{2}\right)^2$, so $b$ must be even:
  - $b = 2 \implies ac = 1$: $(1, 1)$ [$1$ case].
  - $b = 4 \implies ac = 4$: $(1, 4), (2, 2), (4, 1)$ [$3$ cases].
  - $b = 6 \implies ac = 9$: $(3, 3)$ [$1$ case; $(1, 9)$ out of range].
  - $b = 8 \implies ac = 16$: $(2, 8), (4, 4), (8, 2)$ [$3$ cases].
  Total favorable $= 1 + 3 + 1 + 3 = 8$.
  $$P = \frac{8}{512} = \frac{1}{64}$$

### Try These (Topic 13.3)

1. **[Conceptual]** If $P(A) = \dfrac{3}{5}$, $P(B) = \dfrac{1}{5}$, and $A, B$ are mutually exclusive, then $P(A \cup B)$ is:
   a) $\dfrac{2}{5}$
   b) $\dfrac{4}{5}$
   c) $\dfrac{3}{25}$
   d) $1$

2. **[Conceptual]** If $P(A) = 0.6$, $P(B) = 0.3$, and $P(A \cap B) = 0.2$, then $P(A' \cap B')$ is:
   a) $0.1$
   b) $0.2$
   c) $0.3$
   d) $0.7$

3. **[Conceptual]** Two fair dice are thrown. The probability of obtaining a sum of $9$ is:
   a) $\dfrac{1}{12}$
   b) $\dfrac{1}{9}$
   c) $\dfrac{5}{36}$
   d) $\dfrac{1}{6}$

4. **[Conceptual]** A single letter is selected at random from the word `MATHEMATICS`. The probability that it is a vowel is:
   a) $\dfrac{3}{11}$
   b) $\dfrac{4}{11}$
   c) $\dfrac{5}{11}$
   d) $\dfrac{2}{11}$

5. **[Conceptual]** If $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \cap B) = 0.1$, the probability that *exactly one* of $A$ or $B$ occurs is:
   a) $0.6$
   b) $0.7$
   c) $0.8$
   d) $0.9$

6. **[Conceptual]** A leap year is selected at random. The probability that it contains $53$ Sundays is:
   a) $\dfrac{1}{7}$
   b) $\dfrac{2}{7}$
   c) $\dfrac{3}{7}$
   d) $\dfrac{1}{2}$

7. **[Conceptual]** Three fair coins are tossed once. The probability of getting at least one head is:
   a) $\dfrac{1}{8}$
   b) $\dfrac{3}{8}$
   c) $\dfrac{7}{8}$
   d) $\dfrac{5}{8}$

8. **[Conceptual]** From $\{1, 2, \dots, 20\}$, one integer is chosen at random. The probability that it is divisible by $3$ or $5$ is:
   a) $\dfrac{9}{20}$
   b) $\dfrac{10}{20}$
   c) $\dfrac{11}{20}$
   d) $\dfrac{8}{20}$

9. **[Conceptual]** If odds in favor of an event $E$ are $3 : 5$, then $P(E')$ equals:
   a) $\dfrac{3}{8}$
   b) $\dfrac{5}{8}$
   c) $\dfrac{3}{5}$
   d) $\dfrac{2}{5}$

10. **[Conceptual]** Two cards are drawn together from a $52$-card deck. The probability that both are Aces is:
    a) $\dfrac{1}{221}$
    b) $\dfrac{1}{169}$
    c) $\dfrac{1}{13}$
    d) $\dfrac{4}{221}$

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Two distinct numbers $a$ and $b$ are selected at random from $1, 2, 3, \dots, 50$. The probability that their product $ab$ is divisible by $3$ is:
    a) $\dfrac{272}{1225}$
    b) $\dfrac{561}{1225}$
    c) $\dfrac{664}{1225}$
    d) $\dfrac{8}{25}$

12. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let $S$ be a set of $5$ elements and $P(S)$ denote its power set. Let $E$ be the event of choosing an ordered pair $(A, B)$ from $P(S) \times P(S)$ such that $A \cap B = \emptyset$. If $P(E) = \dfrac{3^p}{2^q}$ where $p, q \in \mathbb{N}$, then $p + q$ is equal to:
    a) $12$
    b) $14$
    c) $15$
    d) $16$

13. **[JEE Main 2024 Jan — 29 Jan Shift 2]** An integer is chosen at random from $\{1, 2, 3, \dots, 50\}$. The probability that the chosen integer is a multiple of at least one of $4, 6$, and $7$ is:
    a) $\dfrac{8}{25}$
    b) $\dfrac{21}{50}$
    c) $\dfrac{9}{25}$
    d) $\dfrac{14}{25}$

14. **[JEE Main 2025 Jan]** A square board is divided into $16$ congruent unit squares ($4 \times 4$ grid). Out of these $16$ squares, two squares are chosen at random. The probability that they have no side in common is:
    a) $\dfrac{7}{10}$
    b) $\dfrac{4}{5}$
    c) $\dfrac{23}{30}$
    d) $\dfrac{3}{5}$

15. **[JEE Main 2025 Apr]** The probability of forming a $12$-person committee from $4$ engineers, $2$ doctors, and $10$ professors containing at least $3$ engineers and at least $1$ doctor is:
    a) $\dfrac{129}{182}$
    b) $\dfrac{103}{182}$
    c) $\dfrac{17}{26}$
    d) $\dfrac{19}{26}$

### Answer Key (Topic 13.3)
1. b
2. c
3. b
4. b
5. b
6. b
7. c
8. a
9. b
10. a
11. c
12. c
13. b
14. b
15. a

### Step-by-Step Solutions (Topic 13.3)
1. **b:** Mutually exclusive means $P(A \cap B) = 0$, so $P(A \cup B) = \dfrac{3}{5} + \dfrac{1}{5} = \dfrac{4}{5}$.
2. **c:** $P(A \cup B) = 0.6 + 0.3 - 0.2 = 0.7$, so $P(A' \cap B') = 1 - 0.7 = 0.3$.
3. **b:** Favorable pairs for sum $9$: $(3,6), (4,5), (5,4), (6,3)$ — total $4$ out of $36$, giving $\dfrac{1}{9}$.
4. **b:** `MATHEMATICS` has $11$ letters; vowels are `A, E, A, I` ($4$ vowels). Probability $= \dfrac{4}{11}$.
5. **b:** $P(\text{exactly one}) = P(A) + P(B) - 2P(A \cap B) = 0.4 + 0.5 - 0.2 = 0.7$.
6. **b:** A leap year has $366 = 52 \times 7 + 2$ days ($52$ full weeks + $2$ consecutive extra days). Out of $7$ possible pairs of extra days, $2$ contain Sunday (`Sat-Sun`, `Sun-Mon`). Probability $= \dfrac{2}{7}$.
7. **c:** $P(\text{at least one H}) = 1 - P(\text{TTT}) = 1 - \dfrac{1}{8} = \dfrac{7}{8}$.
8. **a:** Multiples of $3$: $6$; multiples of $5$: $4$; multiples of $15$: $1$. Total $= 6 + 4 - 1 = 9$. Probability $= \dfrac{9}{20}$.
9. **b:** Odds in favor $3 : 5$ mean $P(E) = \dfrac{3}{8}$, so $P(E') = \dfrac{5}{8}$.
10. **a:** $\dfrac{\binom{4}{2}}{\binom{52}{2}} = \dfrac{6}{1326} = \dfrac{1}{221}$.
11. **c:** Total unordered pairs $= \binom{50}{2} = 1225$.
    Multiples of $3$ in $\{1, \dots, 50\}$ are $3, 6, \dots, 48$ ($16$ numbers), leaving $34$ non-multiples of $3$.
    By the complement rule, $ab$ is divisible by $3$ unless *neither* $a$ nor $b$ is divisible by $3$:
    $$P(3 \mid ab) = 1 - \frac{\binom{34}{2}}{\binom{50}{2}} = 1 - \frac{561}{1225} = \frac{664}{1225}$$
12. **c:** Since $\lvert S \rvert = 5$, $\lvert P(S) \rvert = 2^5 = 32$, so total ordered pairs $(A, B) \in P(S) \times P(S)$ is $32^2 = 2^{10}$.
    For $A \cap B = \emptyset$, each of the $5$ elements independently has $3$ valid placements: in $A$ only, in $B$ only, or in neither.
    Thus favorable pairs $= 3^5$, giving $P(E) = \dfrac{3^5}{2^{10}}$. So $p = 5$, $q = 10$, and $p + q = 15$.
13. **b:** Let $A, B, C$ be multiples of $4, 6, 7$ in $\{1, \dots, 50\}$:
    - $\lvert A \rvert = \lfloor 50/4 \rfloor = 12$, $\lvert B \rvert = \lfloor 50/6 \rfloor = 8$, $\lvert C \rvert = \lfloor 50/7 \rfloor = 7$.
    - $\lvert A \cap B \rvert = \lfloor 50/12 \rfloor = 4$, $\lvert B \cap C \rvert = \lfloor 50/42 \rfloor = 1$, $\lvert A \cap C \rvert = \lfloor 50/28 \rfloor = 1$.
    - $\lvert A \cap B \cap C \rvert = \lfloor 50/84 \rfloor = 0$.
    By inclusion–exclusion: $\lvert A \cup B \cup C \rvert = 12 + 8 + 7 - 4 - 1 - 1 + 0 = 21$.
    Probability $= \dfrac{21}{50}$.
14. **b:** Total ways to choose $2$ squares $= \binom{16}{2} = 120$.
    Each of the $4$ rows has $3$ adjacent horizontal pairs ($4 \times 3 = 12$), and each of the $4$ columns has $3$ adjacent vertical pairs ($4 \times 3 = 12$), giving $24$ pairs sharing a side.
    Favorable pairs $= 120 - 24 = 96$, so $P = \dfrac{96}{120} = \dfrac{4}{5}$.
15. **a:** Total committees $= \binom{16}{12} = \binom{16}{4} = 1820$.
    Valid `(Engineers, Doctors, Professors)` splits:
    - `(3, 1, 8)`: $\binom{4}{3}\binom{2}{1}\binom{10}{8} = 4 \times 2 \times 45 = 360$.
    - `(3, 2, 7)`: $\binom{4}{3}\binom{2}{2}\binom{10}{7} = 4 \times 1 \times 120 = 480$.
    - `(4, 1, 7)`: $\binom{4}{4}\binom{2}{1}\binom{10}{7} = 1 \times 2 \times 120 = 240$.
    - `(4, 2, 6)`: $\binom{4}{4}\binom{2}{2}\binom{10}{6} = 1 \times 1 \times 210 = 210$.
    Sum $= 360 + 480 + 240 + 210 = 1290$, so $P = \dfrac{1290}{1820} = \dfrac{129}{182}$.


---

## Topic 13.4: Conditional Probability, Multiplication Theorem and Independence

### Full Detailed Explanation

#### Everyday Intuition
Suppose you pick a student at random from a school. What is the chance they wear glasses? Say $30\%$. Now someone whispers a clue: *"The student I picked is a girl."* Suddenly you stop looking at the whole school and zoom in **only on the girls**—your sample space shrinks! That updated probability ("chance of $A$, **given that** $B$ has already happened") is called **conditional probability**, written $P(A \mid B)$. And when knowing $B$ does *not* change the odds of $A$ at all (like rolling a die after flipping a coin), the two events are **independent**!

#### Step-by-Step Concept Mechanism
1. **Conditional Probability $P(A \mid B)$:**
   When you know $B$ occurred (assuming $P(B) > 0$), $B$ becomes your new denominator, and the favorable part is the overlap $A \cap B$:
   $$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{n(A \cap B)}{n(B)}$$
   Similarly, $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$ (for $P(A) > 0$).
2. **Multiplication Theorem (Chain Rule):**
   Rearrange the conditional probability formula to find the probability of **both $A$ and $B$ happening**:
   $$P(A \cap B) = P(A) \cdot P(B \mid A) = P(B) \cdot P(A \mid B)$$
   For three events in sequence (like drawing $3$ cards *without replacement*):
   $$P(A \cap B \cap C) = P(A) \cdot P(B \mid A) \cdot P(C \mid A \cap B)$$
3. **Independent Events:**
   Events $A$ and $B$ are **independent** if knowing one tells you nothing about the other: $P(A \mid B) = P(A)$, which simplifies the multiplication rule to:
   $$P(A \cap B) = P(A) \cdot P(B)$$
   **Bonus property:** If $A$ and $B$ are independent, then $(A, B')$, $(A', B)$, and $(A', B')$ are **all independent too**!
   Therefore, for independent events:
   $$P(\text{at least one of } A, B, C) = 1 - P(A')P(B')P(C')$$
4. **With Replacement vs Without Replacement:**
   - **With replacement:** Each draw sees the exact same bag $\implies$ draws are **independent**.
   - **Without replacement:** Each draw changes the remaining counts $\implies$ draws are **dependent** (use conditional fractions!).
   - **Cool symmetry fact:** If you draw balls one by one *without replacement* from a bag of $w$ white and $b$ black balls, the unconditional probability that the $k$-th ball is black is STILL $\dfrac{b}{w + b}$!
5. **Infinite Alternating Games (Geometric Series Trick):**
   When $A$ and $B$ take turns until someone wins (with independent throw probabilities $p = P(A)$ and $q = P(B)$, $A$ starting first):
   $$P(A \text{ wins}) = p + (1-p)(1-q)p + \bigl[(1-p)(1-q)\bigr]^2 p + \dots = \frac{p}{1 - (1-p)(1-q)}$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Probability Tree: Multiplication Rule &amp; Conditional Shrinking</text>
  <!-- Root -->
  <circle cx="72" cy="128" r="8" fill="#B8860B"/>
  <text x="58" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">Start</text>
  <!-- Level 1 branches -->
  <line x1="80" y1="124" x2="205" y2="74" stroke="#2563EB" stroke-width="2.3"/>
  <line x1="80" y1="132" x2="205" y2="182" stroke="#64748B" stroke-width="2"/>
  <circle cx="212" cy="72" r="14" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>
  <text x="212" y="77" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">A</text>
  <circle cx="212" cy="184" r="14" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
  <text x="212" y="189" text-anchor="middle" font-size="12" font-weight="bold" fill="#64748B">A'</text>
  <text x="135" y="88" font-size="11" font-weight="bold" fill="#2563EB">P(A)</text>
  <text x="135" y="175" font-size="11" fill="#64748B">P(A')</text>
  <!-- Level 2 branches from A -->
  <line x1="226" y1="68" x2="358" y2="54" stroke="#0F9D58" stroke-width="2.3"/>
  <line x1="226" y1="76" x2="358" y2="106" stroke="#DC2626" stroke-width="1.8"/>
  <text x="292" y="54" text-anchor="middle" font-size="10.8" font-weight="bold" fill="#0F9D58">P(B | A)</text>
  <text x="292" y="106" text-anchor="middle" font-size="10.8" fill="#DC2626">P(B' | A)</text>
  <text x="368" y="58" font-size="11" font-weight="bold" fill="#0F9D58">B &#x2192; P(A&#x2229;B) = P(A)&#x00B7;P(B|A)</text>
  <text x="368" y="110" font-size="11" fill="#DC2626">B' &#x2192; P(A&#x2229;B') = P(A)&#x00B7;P(B'|A)</text>
  <!-- Level 2 branches from A' -->
  <line x1="226" y1="180" x2="358" y2="156" stroke="#0F9D58" stroke-width="1.8" stroke-dasharray="4,3"/>
  <line x1="226" y1="188" x2="358" y2="208" stroke="#64748B" stroke-width="1.8" stroke-dasharray="4,3"/>
  <text x="292" y="159" text-anchor="middle" font-size="10.5" fill="#0F9D58">P(B | A')</text>
  <text x="292" y="213" text-anchor="middle" font-size="10.5" fill="#64748B">P(B' | A')</text>
  <text x="368" y="160" font-size="11" fill="currentColor">B &#x2192; P(A'&#x2229;B) = P(A')&#x00B7;P(B|A')</text>
  <text x="368" y="212" font-size="11" fill="#64748B">B' &#x2192; P(A'&#x2229;B') = P(A')&#x00B7;P(B'|A')</text>
  <text x="320" y="232" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">If independent: P(B | A) = P(B | A') = P(B)  &#x21D2;  P(A &#x2229; B) = P(A)&#x00B7;P(B)</text>
</svg>

#### Formulas, Symbols & Conditions
- $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$, valid only when $P(B) > 0$.
- $P(A \mid B) + P(A' \mid B) = 1$ (complement rule holds *inside* the same condition $B$!).
- Multiplication theorem: $P(A \cap B) = P(A)P(B \mid A) = P(B)P(A \mid B)$.
- Independence: $P(A \cap B) = P(A)P(B)$.
  - For 3 events $A, B, C$ to be **mutually independent**, ALL FOUR conditions must hold: pairwise $P(A\cap B)=P(A)P(B)$, $P(B\cap C)=P(B)P(C)$, $P(C\cap A)=P(C)P(A)$, AND triple $P(A\cap B\cap C)=P(A)P(B)P(C)$.
- **Independent vs Mutually Exclusive:** Two events with $P(A) > 0$ and $P(B) > 0$ can **never** be both mutually exclusive and independent! (If disjoint, $P(A\cap B)=0 \neq P(A)P(B) > 0$.)
- **Memoryless property (geometric waiting time):** Waiting for the first success with constant probability $p$ each trial satisfies $P(X \ge m + k \mid X > m) = P(X \ge k) = (1 - p)^{k - 1}$.

#### Common Mistakes & Traps
- **Confusing $P(A \mid B)$ with $P(B \mid A)$:** $P(\text{Rain} \mid \text{Cloudy})$ is NOT $P(\text{Cloudy} \mid \text{Rain})$! Always check which event is after the vertical bar `|`.
- **Confusing mutually exclusive with independent:** Disjoint events are maximally *dependent* (if $A$ occurs, $B$ definitely cannot).
- **Forgetting to decrement the bag count without replacement:** Drawing a second black ball from $6$ black + $4$ white gives $\frac{5}{9}$, not $\frac{6}{10}$.
- **Using $P(A' \mid B') = 1 - P(A \mid B)$:** FALSE! Complement works only when the condition stays fixed: $P(A' \mid B) = 1 - P(A \mid B)$.
- **Forgetting $P(A\cup B')$ expansion:** Use Venn diagram or $P(A \cup B') = P(A) + P(B') - P(A \cap B') = 1 - P(A' \cap B)$.

#### JEE Main Speed Shortcuts
- **Two-ball draw symmetry:** Given $4$W, $6$B drawn without replacement, $P(B_1 \mid B_2) = P(B_2 \mid B_1) = \dfrac{5}{9}$ instantly (by order symmetry)!
- **Quadratic root shortcut for $P(A\mid B)$ and $P(B\mid A)$:** Remember their *product* is $\dfrac{P(A\cap B)^2}{P(A)P(B)}$ and their *sum* is $P(A\cap B)\dfrac{P(A)+P(B)}{P(A)P(B)}$ — find $P(A)P(B)$ first, then $P(A)+P(B)$ in 2 lines!
- **Geometric series alternating win:** $A$ starts with win chance $p$, $B$ has $q$: $P(A\text{ wins}) = \dfrac{p}{1 - (1-p)(1-q)} = \dfrac{p}{p + q - pq}$.

### Solved Examples (Topic 13.4)

#### Example 1 (Basic: Conditional Probability on Dice)
A fair die is rolled twice. Find the probability that the sum is $8$, given that the first roll is an even number.
- **Solution:**
  Condition $B$ ("first roll even"): $3 \times 6 = 18$ equally likely pairs.
  $A \cap B$ ("first even and sum $= 8$"): $(2, 6), (4, 4), (6, 2)$ — $3$ pairs.
  $$P(A \mid B) = \frac{3}{18} = \frac{1}{6}$$

#### Example 2 (Basic-Intermediate: Multiplication Without Replacement)
Three cards are drawn successively without replacement from a $52$-card deck. Find the probability that the first two are Kings and the third is an Ace.
- **Solution:**
  $$P = \frac{4}{52} \times \frac{3}{51} \times \frac{4}{50} = \frac{48}{132600} = \frac{2}{5525}$$

#### Example 3 (Intermediate: Independent Problem Solvers)
$A$ and $B$ try to solve a problem independently with probabilities $\frac{1}{2}$ and $\frac{1}{3}$. Find the probability that (i) the problem is solved, and (ii) exactly one of them solves it.
- **Solution:**
  - (i) $P(\text{solved}) = 1 - P(A')P(B') = 1 - \dfrac{1}{2}\cdot\dfrac{2}{3} = 1 - \dfrac{1}{3} = \dfrac{2}{3}$.
  - (ii) $P(\text{exact 1}) = P(A)P(B') + P(A')P(B) = \dfrac{1}{2}\cdot\dfrac{2}{3} + \dfrac{1}{2}\cdot\dfrac{1}{3} = \dfrac{1}{2}$.

#### Example 4 (Intermediate: Infinite Alternating Game)
$A$ and $B$ alternately toss a pair of fair dice ($A$ starts first). $A$ wins on a sum of $5$, and $B$ wins on a sum of $8$. Find the probability that $A$ wins.
- **Solution:**
  $p = P(\text{sum } 5) = \dfrac{4}{36} = \dfrac{1}{9}$ and $q = P(\text{sum } 8) = \dfrac{5}{36}$.
  Using $P(A\text{ wins}) = \dfrac{p}{p + q - pq}$ (or $\dfrac{p}{1 - (1-p)(1-q)}$):
  $$P(A\text{ wins}) = \frac{4/36}{1 - (32/36)(31/36)} = \frac{4 \times 36}{1296 - 992} = \frac{144}{304} = \frac{9}{19}$$

#### Example 5 (JEE Main Level: Checking Conditional Ratios via Venn Diagram)
If $A$ and $B$ are independent events with $P(A') = \frac{2}{5}$ and $P(A \cap B) = \frac{1}{5}$, find $P(A \cap B')$ and $P(B \mid A \cup B)$.
- **Solution:**
  $P(A) = 1 - \dfrac{2}{5} = \dfrac{3}{5}$.
  By independence, $P(B) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{1/5}{3/5} = \dfrac{1}{3}$.
  - $P(A \cap B') = P(A) - P(A \cap B) = \dfrac{3}{5} - \dfrac{1}{5} = \dfrac{2}{5}$.
  - $P(A \cup B) = \dfrac{3}{5} + \dfrac{1}{3} - \dfrac{1}{5} = \dfrac{11}{15}$.
  Since $B \subseteq A \cup B$, $P(B \mid A \cup B) = \dfrac{P(B)}{P(A \cup B)} = \dfrac{1/3}{11/15} = \dfrac{5}{11}$.

### Try These (Topic 13.4)

1. **[Conceptual]** If $P(A) = 0.6$, $P(B) = 0.5$, and $P(A \cap B) = 0.3$, then $P(A \mid B)$ is:
   a) $0.5$
   b) $0.6$
   c) $0.3$
   d) $0.2$

2. **[Conceptual]** If $A$ and $B$ are independent events with $P(A) = 0.3$ and $P(B) = 0.4$, then $P(A \cup B)$ is:
   a) $0.70$
   b) $0.58$
   c) $0.12$
   d) $0.68$

3. **[Conceptual]** If $P(A) = \dfrac{1}{2}$ and $P(B) = 0$, then $P(A \mid B)$ is:
   a) $0$
   b) $\dfrac{1}{2}$
   c) $1$
   d) not defined

4. **[Conceptual]** Two fair coins are tossed. The probability of getting two heads given that at least one coin shows head is:
   a) $\dfrac{1}{4}$
   b) $\dfrac{1}{3}$
   c) $\dfrac{1}{2}$
   d) $\dfrac{2}{3}$

5. **[Conceptual]** If $A$ and $B$ are independent events, then $P(A' \cap B')$ equals:
   a) $1 - P(A) - P(B)$
   b) $(1 - P(A))(1 - P(B))$
   c) $1 - P(A)P(B)$
   d) $P(A)P(B)$

6. **[Conceptual]** Two events $A, B$ with $P(A) > 0, P(B) > 0$ are mutually exclusive. Then they are:
   a) always independent
   b) never independent
   c) independent if $P(A) = P(B)$
   d) independent if $P(A) + P(B) = 1$

7. **[Conceptual]** A card is drawn from a $52$-card deck. Given it is a face card (J, Q, K), the probability it is a King is:
   a) $\dfrac{1}{13}$
   b) $\dfrac{1}{4}$
   c) $\dfrac{1}{3}$
   d) $\dfrac{1}{12}$

8. **[Conceptual]** A die is rolled and a coin is tossed. The probability of getting an odd number and a head is:
   a) $\dfrac{1}{2}$
   b) $\dfrac{1}{3}$
   c) $\dfrac{1}{4}$
   d) $\dfrac{1}{6}$

9. **[Conceptual]** If $P(B) = 0.5$ and $P(A \cap B) = 0.32$, then $P(A' \mid B)$ equals:
   a) $0.64$
   b) $0.36$
   c) $0.18$
   d) $0.50$

10. **[Conceptual]** A bag has $3$ red and $5$ black balls. Two balls are drawn without replacement. The probability that both are red is:
    a) $\dfrac{9}{64}$
    b) $\dfrac{3}{28}$
    c) $\dfrac{3}{14}$
    d) $\dfrac{6}{64}$

11. **[JEE Main 2025 Apr]** If $A$ and $B$ are two events such that $P(A) = 0.7$, $P(B) = 0.4$, and $P(A \cap B') = 0.5$, where $B'$ denotes the complement of $B$, then $P\bigl(B \mid (A \cup B')\bigr)$ is equal to:
    a) $\dfrac{1}{4}$
    b) $\dfrac{1}{3}$
    c) $\dfrac{1}{2}$
    d) $\dfrac{1}{6}$

12. **[JEE Main 2025 Jan]** Two balls are selected at random one by one without replacement from a bag containing $4$ white and $6$ black balls. If the probability that the first selected ball is black, given that the second selected ball is also black, is $\dfrac{m}{n}$, where $\gcd(m, n) = 1$, then $m + n$ is equal to:
    a) $4$
    b) $14$
    c) $13$
    d) $11$

13. **[JEE Main 2025 Jan]** If $A$ and $B$ are two events such that $P(A \cap B) = 0.1$, and $P(A \mid B)$ and $P(B \mid A)$ are the roots of $12x^2 - 7x + 1 = 0$, then the value of $\dfrac{P(A' \cup B')}{P(A' \cap B')}$ is:
    a) $4$
    b) $\dfrac{7}{4}$
    c) $\dfrac{5}{4}$
    d) $\dfrac{9}{4}$

14. **[JEE Main 2024 Jan — 27 Jan Shift 1]** A fair die is tossed repeatedly until a six is obtained. Let $X$ denote the number of tosses required and let $a = P(X = 3)$, $b = P(X \ge 3)$, and $c = P(X \ge 6 \mid X > 3)$. Then $\dfrac{b + c}{a}$ is equal to:
    a) $6$
    b) $10$
    c) $12$
    d) $18$

15. **[JEE Main 2024 Jan — 31 Jan Shift 1]** Two marbles are drawn in succession from a box containing $10$ red, $30$ white, $20$ blue, and $15$ orange marbles, with replacement after each drawing. Then the probability that the first drawn marble is red and the second drawn marble is white is:
    a) $\dfrac{2}{25}$
    b) $\dfrac{4}{25}$
    c) $\dfrac{2}{75}$
    d) $\dfrac{4}{75}$

### Answer Key (Topic 13.4)
1. b
2. b
3. d
4. b
5. b
6. b
7. c
8. c
9. b
10. b
11. a
12. b
13. d
14. c
15. d

### Step-by-Step Solutions (Topic 13.4)
1. **b:** $P(A \mid B) = \dfrac{0.3}{0.5} = 0.6$.
2. **b:** $P(A \cap B) = 0.3 \times 0.4 = 0.12$, so $P(A \cup B) = 0.3 + 0.4 - 0.12 = 0.58$.
3. **d:** Conditional probability divides by $P(B)$; since $P(B) = 0$, $P(A \mid B)$ is undefined.
4. **b:** Condition reduces $\{HH, HT, TH, TT\}$ to $\{HH, HT, TH\}$ ($3$ outcomes); only $HH$ is favorable $\implies \dfrac{1}{3}$.
5. **b:** Complements of independent events are independent, so $P(A' \cap B') = P(A')P(B') = (1 - P(A))(1 - P(B))$.
6. **b:** Mutually exclusive implies $P(A \cap B) = 0$, whereas $P(A)P(B) > 0$, so they can never be independent.
7. **c:** There are $12$ face cards, of which $4$ are Kings: $\dfrac{4}{12} = \dfrac{1}{3}$.
8. **c:** Independent events: $P(\text{odd}) \times P(H) = \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$.
9. **b:** $P(A \mid B) = \dfrac{0.32}{0.5} = 0.64$, so $P(A' \mid B) = 1 - 0.64 = 0.36$.
10. **b:** $\dfrac{3}{8} \times \dfrac{2}{7} = \dfrac{6}{56} = \dfrac{3}{28}$.
11. **a:** First find $P(A \cap B) = P(A) - P(A \cap B') = 0.7 - 0.5 = 0.2$, and $P(B') = 1 - 0.4 = 0.6$.
    Then:
    $$P\bigl(B \cap (A \cup B')\bigr) = P\bigl((B \cap A) \cup (B \cap B')\bigr) = P(A \cap B) = 0.2$$
    $$P(A \cup B') = P(A) + P(B') - P(A \cap B') = 0.7 + 0.6 - 0.5 = 0.8$$
    Therefore $P\bigl(B \mid (A \cup B')\bigr) = \dfrac{0.2}{0.8} = \dfrac{1}{4}$.
12. **b:** Let $B_1$ and $B_2$ be the events that the 1st and 2nd balls are black:
    $$P(B_1 \cap B_2) = \frac{6}{10} \times \frac{5}{9} = \frac{30}{90}$$
    $$P(B_2) = P(W_1 \cap B_2) + P(B_1 \cap B_2) = \frac{4}{10}\cdot\frac{6}{9} + \frac{6}{10}\cdot\frac{5}{9} = \frac{54}{90}$$
    Hence $P(B_1 \mid B_2) = \dfrac{30}{54} = \dfrac{5}{9}$, giving $m = 5, n = 9$, and $m + n = 14$.
13. **d:** By Vieta's formulas on $12x^2 - 7x + 1 = 0$:
    - Product of roots: $P(A \mid B)P(B \mid A) = \dfrac{P(A \cap B)^2}{P(A)P(B)} = \dfrac{1}{12} \implies P(A)P(B) = 12(0.1)^2 = 0.12$.
    - Sum of roots: $P(A \mid B) + P(B \mid A) = P(A \cap B)\dfrac{P(A) + P(B)}{P(A)P(B)} = \dfrac{7}{12} \implies P(A) + P(B) = \dfrac{7}{12}\cdot\dfrac{0.12}{0.1} = 0.7$.
    So $P(A \cup B) = 0.7 - 0.1 = 0.6$. By De Morgan's laws:
    $$\frac{P(A' \cup B')}{P(A' \cap B')} = \frac{1 - P(A \cap B)}{1 - P(A \cup B)} = \frac{1 - 0.1}{1 - 0.6} = \frac{0.9}{0.4} = \frac{9}{4}$$
14. **c:** Probability of rolling a six is $\dfrac{1}{6}$, not a six is $\dfrac{5}{6}$:
    - $a = P(X = 3) = \left(\dfrac{5}{6}\right)^2\left(\dfrac{1}{6}\right) = \dfrac{25}{216}$.
    - $b = P(X \ge 3) = \left(\dfrac{5}{6}\right)^2 = \dfrac{25}{36}$ (first two tosses are not six).
    - $c = P(X \ge 6 \mid X > 3) = \dfrac{P(X \ge 6)}{P(X > 3)} = \dfrac{(5/6)^5}{(5/6)^3} = \left(\dfrac{5}{6}\right)^2 = \dfrac{25}{36}$.
    Therefore $\dfrac{b + c}{a} = \dfrac{2(25/36)}{25/216} = 2 \times 6 = 12$.
15. **d:** Total marbles $= 10 + 30 + 20 + 15 = 75$. With replacement, the two draws are independent:
    $$P = \frac{10}{75} \times \frac{30}{75} = \frac{2}{15} \times \frac{2}{5} = \frac{4}{75}$$


---

## Topic 13.5: Law of Total Probability, Bayes' Theorem & Random Variable Probability Distribution

### Full Detailed Explanation

#### Everyday Intuition
Imagine a factory with two machines: Machine A makes $60\%$ of the bolts (with $3\%$ defective), and Machine B makes $40\%$ of the bolts (with $5\%$ defective).
- **Forward question (Total Probability):** "If I pick one bolt at random, what is the chance it is defective?" Just add the weighted defect rates from both machines!
- **Backward / Detective question (Bayes' Theorem):** "I already picked a bolt and **it IS defective**. What is the chance it came from Machine B?" Bayes' theorem simply divides **Machine B's defective share** by the **total defective share**!
And a **random variable** $X$ simply assigns a numerical score to every outcome (like "number of defective oranges in a draw of 2"), letting us summarize its average (**mean** $E(X)$) and spread (**variance** $\operatorname{Var}(X)$) exactly like Statistics!

#### Step-by-Step Concept Mechanism
1. **Partition of a Sample Space:** Events $E_1, E_2, \dots, E_n$ form a **partition** of $S$ if they are pairwise mutually exclusive ($E_i \cap E_j = \emptyset$), exhaustive ($\bigcup E_i = S$), and each $P(E_i) > 0$.
2. **Law of Total Probability:** For any event $A$:
   $$P(A) = P(E_1)P(A \mid E_1) + P(E_2)P(A \mid E_2) + \dots + P(E_n)P(A \mid E_n) = \sum_{i=1}^{n} P(E_i)P(A \mid E_i)$$
3. **Bayes' Theorem (Reverse Conditional Probability):** Given that $A$ has occurred ($P(A) > 0$), the probability it came from cause $E_k$ is:
   $$P(E_k \mid A) = \frac{P(E_k)P(A \mid E_k)}{\displaystyle\sum_{i=1}^{n} P(E_i)P(A \mid E_i)}$$
   **Golden memory phrase:** $\dfrac{\text{Favorable Branch}}{\text{Sum of All Branches Ending in } A}$.
4. **Probability Distribution of a Discrete Random Variable $X$:**
   Suppose $X$ takes values $x_1, x_2, \dots, x_n$ with probabilities $p_1, p_2, \dots, p_n$. Every valid probability distribution satisfies:
   - $p_i \ge 0$ for every $i$
   - $\displaystyle\sum_{i=1}^{n} p_i = 1$ (always use this first to solve for unknown constants $k$ or $a$!)
5. **Mean (Expected Value) & Variance of $X$:**
   - **Mean ($\mu$):** $\mu = E(X) = \displaystyle\sum_{i=1}^{n} x_i p_i$
   - **Second Moment:** $E(X^2) = \displaystyle\sum_{i=1}^{n} x_i^2 p_i$
   - **Variance ($\sigma^2$):**
     $$\sigma^2 = \operatorname{Var}(X) = E(X^2) - \bigl[E(X)\bigr]^2 = \sum x_i^2 p_i - \mu^2$$
   - **Standard deviation:** $\sigma = \sqrt{\operatorname{Var}(X)}$.
   - Notice the super handy identity: $\sigma^2 + \mu^2 = E(X^2)$!

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="242" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Bayes&#x2019; Theorem: Forward Branches &#x2192; Reverse Detective Ratio</text>
  <!-- Root -->
  <circle cx="66" cy="126" r="8" fill="#B8860B"/>
  <!-- 3 causes E1, E2, E3 -->
  <line x1="74" y1="120" x2="188" y2="68" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="74" y1="126" x2="188" y2="126" stroke="#0F9D58" stroke-width="2.2"/>
  <line x1="74" y1="132" x2="188" y2="184" stroke="#64748B" stroke-width="2.2"/>
  <rect x="190" y="52" width="76" height="32" rx="6" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.8"/>
  <text x="228" y="73" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">Cause E&#x2081;</text>
  <rect x="190" y="110" width="76" height="32" rx="6" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="228" y="131" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">Cause E&#x2082;</text>
  <rect x="190" y="168" width="76" height="32" rx="6" fill="#64748B" fill-opacity="0.12" stroke="#64748B" stroke-width="1.8"/>
  <text x="228" y="189" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Cause E&#x2083;</text>
  <text x="122" y="84" font-size="10.5" fill="#2563EB">P(E&#x2081;)</text>
  <text x="128" y="120" font-size="10.5" fill="#0F9D58">P(E&#x2082;)</text>
  <text x="122" y="172" font-size="10.5" fill="#64748B">P(E&#x2083;)</text>
  <!-- Arrows to Observed A -->
  <line x1="266" y1="68" x2="386" y2="118" stroke="#2563EB" stroke-width="2"/>
  <line x1="266" y1="126" x2="386" y2="126" stroke="#0F9D58" stroke-width="2.6"/>
  <line x1="266" y1="184" x2="386" y2="134" stroke="#64748B" stroke-width="2"/>
  <text x="328" y="82" text-anchor="middle" font-size="10" fill="#2563EB">P(A|E&#x2081;)</text>
  <text x="328" y="119" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">P(A|E&#x2082;)</text>
  <text x="328" y="174" text-anchor="middle" font-size="10" fill="#64748B">P(A|E&#x2083;)</text>
  <circle cx="412" cy="126" r="24" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="2.2"/>
  <text x="412" y="123" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#DC2626">Event</text>
  <text x="412" y="138" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">A</text>
  <!-- Ratio box -->
  <rect x="452" y="54" width="168" height="148" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="536" y="76" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#B8860B">P(E&#x2082; | A) =</text>
  <text x="536" y="102" text-anchor="middle" font-size="10.8" font-weight="bold" fill="#0F9D58">Green branch</text>
  <line x1="468" y1="112" x2="604" y2="112" stroke="currentColor" stroke-width="1.2"/>
  <text x="536" y="131" text-anchor="middle" font-size="10.8" fill="currentColor">Blue + Green + Gray</text>
  <line x1="468" y1="148" x2="604" y2="148" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="536" y="168" text-anchor="middle" font-size="10.5" fill="currentColor">Random Var: &#x03A3; p&#x1D62; = 1</text>
  <text x="536" y="187" text-anchor="middle" font-size="10.5" fill="#2563EB">&#x03C3;&#x00B2; = E(X&#x00B2;) - [E(X)]&#x00B2;</text>
  <text x="320" y="230" text-anchor="middle" font-size="10.5" fill="#64748B">Tip: Equal priors P(E&#x1D62;) cancel cleanly from top and bottom in Bayes&#x2019; Theorem!</text>
</svg>

#### Formulas, Symbols & Conditions
- **Total Probability:** $P(A) = \sum_{i=1}^n P(E_i)P(A \mid E_i)$.
- **Bayes' Theorem:** $P(E_k \mid A) = \dfrac{P(E_k)P(A \mid E_k)}{\sum_{i=1}^n P(E_i)P(A \mid E_i)}$, valid for $P(A) > 0$.
- **Discrete Random Variable:** $p_i \ge 0$, $\sum p_i = 1$.
  - Mean: $\mu = E(X) = \sum x_i p_i$.
  - Variance: $\sigma^2 = E(X^2) - \mu^2 = \sum (x_i - \mu)^2 p_i$.
  - Scaling & shifting: $E(aX + b) = aE(X) + b$ and $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$.
- **Arithmetico-Geometric Series (for infinite distributions):** $1 + 2r + 3r^2 + \dots = \dfrac{1}{(1 - r)^2}$ for $\lvert r \rvert < 1$.

#### Common Mistakes & Traps
- **Not rejecting negative roots of $k$:** When $\sum p_i = 1$ gives a quadratic like $10k^2 + 9k - 1 = 0$, ALWAYS discard $k = -1$ because every probability must satisfy $p_i \ge 0$!
- **Forgetting to include the transfer/updated denominator in ball-transfer problems:** Moving 1 ball from Bag B into Bag A (which had 9W + 8B = 17 balls) makes Bag A hold **18** balls, not 17!
- **Forgetting to square the mean in variance:** $\operatorname{Var}(X) = E(X^2) - \mu^2$, NOT $E(X^2) - \mu$!
- **Ignoring unequal bag totals in Bayes' Theorem:** If Bag 1 has $10$ balls and Bag 2 has $20$ balls, do NOT cancel denominators—compute exact fractions $P(A \mid E_i)$ first.
- **Confusing $P(X \le k)$ with $P(X < k)$:** Watch strict vs inclusive inequalities (`3 < x <= 6` includes $4, 5, 6$, NOT $3$!).

#### JEE Main Speed Shortcuts
- **Cancel equal priors and equal bag sizes:** If $n$ bags are equally likely and all hold the same total count $T$, then $P(E_k \mid A) = \dfrac{\text{favorable balls in bag } k}{\text{total favorable balls across all bags}}$ in 2 seconds!
- **Spot $\sigma^2 + \mu^2$ immediately:** Whenever a problem writes $\sigma^2 + \mu^2 = c$, replace it straight with $E(X^2) = c$!
- **Binomial coefficient sum for Bayes with unknown $k$:** Use the hockey-stick identity $\sum_{r=m}^{n} \binom{r}{m} = \binom{n+1}{m+1}$ to sum all numerator terms in one step!

### Solved Examples (Topic 13.5)

#### Example 1 (Basic: Bayes' Theorem with Equal Bag Sizes)
Three urns $A, B, C$ contain `(7R, 5B)`, `(5R, 7B)`, and `(6R, 6B)` balls respectively. One urn is chosen at random and a ball drawn is found to be black. Find the probability it came from urn $A$.
- **Solution:**
  All three urns are equally likely ($\frac{1}{3}$) and all contain $12$ balls, so cancel $\frac{1}{3}$ and $\frac{1}{12}$:
  $$P(A \mid \text{Black}) = \frac{5}{5 + 7 + 6} = \frac{5}{18}$$

#### Example 2 (Basic-Intermediate: Law of Total Probability)
Bag I holds $3$ white and $2$ black balls; Bag II holds $5$ white and $3$ black balls. A fair coin is tossed: Heads selects Bag I, Tails selects Bag II. Find the probability that a randomly drawn ball is white.
- **Solution:**
  $$P(W) = \frac{1}{2}\cdot\frac{3}{5} + \frac{1}{2}\cdot\frac{5}{8} = \frac{3}{10} + \frac{5}{16} = \frac{24 + 25}{80} = \frac{49}{80}$$

#### Example 3 (Intermediate: Probability Distribution — Finding $k$ and Probability)
A random variable $X$ takes values $0, 1, 2, 3, 4, 5, 6, 7$ with probabilities $0, 2k, k, 3k, 2k^2, 2k, k^2 + k, 7k^2$ respectively. Find $P(3 < X \le 6)$.
- **Solution:**
  Sum all probabilities to $1$:
  $$(2k + k + 3k + 2k + k) + (2k^2 + k^2 + 7k^2) = 1 \implies 10k^2 + 9k - 1 = 0$$
  Factor: $(10k - 1)(k + 1) = 0$. Since probabilities must be non-negative, $k = \dfrac{1}{10} = 0.1$.
  $$P(3 < X \le 6) = P(4) + P(5) + P(6) = 2k^2 + 2k + (k^2 + k) = 3k^2 + 3k = 0.03 + 0.30 = 0.33$$

#### Example 4 (Intermediate: Variance of Number of Defective Items Without Replacement)
A box contains $10$ pens of which $3$ are defective. Two pens are drawn at random without replacement. Let $X$ be the number of defective pens drawn. Find $\operatorname{Var}(X)$.
- **Solution:**
  Total ways $= \binom{10}{2} = 45$.
  - $P(X = 0) = \dfrac{\binom{7}{2}}{45} = \dfrac{21}{45} = \dfrac{7}{15}$.
  - $P(X = 1) = \dfrac{\binom{3}{1}\binom{7}{1}}{45} = \dfrac{21}{45} = \dfrac{7}{15}$.
  - $P(X = 2) = \dfrac{\binom{3}{2}}{45} = \dfrac{3}{45} = \dfrac{1}{15}$.
  Mean: $\mu = 0 + 1\cdot\dfrac{7}{15} + 2\cdot\dfrac{1}{15} = \dfrac{9}{15} = \dfrac{3}{5}$.
  $E(X^2) = 0 + 1\cdot\dfrac{7}{15} + 4\cdot\dfrac{1}{15} = \dfrac{11}{15}$.
  Variance: $\sigma^2 = \dfrac{11}{15} - \left(\dfrac{3}{5}\right)^2 = \dfrac{11}{15} - \dfrac{9}{25} = \dfrac{55 - 27}{75} = \dfrac{28}{75}$.

#### Example 5 (JEE Main Level: Bayes' Theorem with Hockey-Stick Identity)
A bag contains $10$ balls, of which $k$ are red and $10 - k$ are black, with each $k \in \{0, 1, \dots, 10\}$ equally likely. Three balls drawn without replacement are all black. Find the probability that $k = 1$.
- **Solution:**
  Priors $P(k) = \dfrac{1}{11}$ cancel out. For $k$ red balls, $P(\text{3 black} \mid k) = \dfrac{\binom{10 - k}{3}}{\binom{10}{3}}$ (zero if $10 - k < 3$).
  By the hockey-stick identity:
  $$\sum_{k=0}^{7} \binom{10 - k}{3} = \sum_{r=3}^{10} \binom{r}{3} = \binom{11}{4} = 330$$
  For $k = 1$, $\binom{9}{3} = 84$.
  $$P(k = 1 \mid \text{3 black}) = \frac{84}{330} = \frac{14}{55}$$

### Try These (Topic 13.5)

1. **[Conceptual]** For a valid discrete probability distribution, the sum of all probabilities $\sum p_i$ must equal:
   a) $0$
   b) $0.5$
   c) $1$
   d) $n$

2. **[Conceptual]** If $X$ takes values $0, 1, 2$ with probabilities $\dfrac{1}{4}, \dfrac{1}{2}, \dfrac{1}{4}$, then $E(X)$ is:
   a) $0.5$
   b) $1$
   c) $1.5$
   d) $2$

3. **[Conceptual]** For the distribution in Q2 ($X = 0, 1, 2$ with $p = \frac{1}{4}, \frac{1}{2}, \frac{1}{4}$), $\operatorname{Var}(X)$ equals:
   a) $\dfrac{1}{4}$
   b) $\dfrac{1}{2}$
   c) $1$
   d) $\dfrac{3}{2}$

4. **[Conceptual]** If $E(X) = 3$ and $E(X^2) = 13$, then the standard deviation $\sigma$ of $X$ is:
   a) $4$
   b) $2$
   c) $\sqrt{10}$
   d) $3$

5. **[Conceptual]** Bag I has $2$R, $3$B balls and Bag II has $4$R, $1$B balls. A bag is chosen at random and a ball drawn. The probability it is red is:
   a) $\dfrac{2}{5}$
   b) $\dfrac{3}{5}$
   c) $\dfrac{4}{5}$
   d) $\dfrac{1}{2}$

6. **[Conceptual]** In Q5, given that the drawn ball is red, the probability it came from Bag II is:
   a) $\dfrac{1}{3}$
   b) $\dfrac{2}{3}$
   c) $\dfrac{4}{5}$
   d) $\dfrac{1}{2}$

7. **[Conceptual]** If $P(X = x) = \dfrac{x}{10}$ for $x = 1, 2, 3, 4$, then $P(X \ge 3)$ is:
   a) $0.3$
   b) $0.4$
   c) $0.6$
   d) $0.7$

8. **[Conceptual]** If $X$ has mean $\mu = 4$ and variance $\sigma^2 = 5$, then $E(X^2)$ equals:
   a) $9$
   b) $11$
   c) $21$
   d) $25$

9. **[Conceptual]** Two events $E_1, E_2$ form a partition of $S$ with $P(E_1) = 0.3$, $P(A \mid E_1) = 0.2$, $P(A \mid E_2) = 0.5$. Then $P(A)$ is:
   a) $0.35$
   b) $0.41$
   c) $0.44$
   d) $0.50$

10. **[Conceptual]** If $E(X) = 2$ and $\operatorname{Var}(X) = 3$, then $\operatorname{Var}(4X - 7)$ equals:
    a) $5$
    b) $12$
    c) $41$
    d) $48$

11. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Bag $A$ contains $9$ white and $8$ black balls, while Bag $B$ contains $6$ white and $4$ black balls. One ball is randomly picked from Bag $B$ and mixed into Bag $A$. Then a ball is randomly drawn from Bag $A$. If the probability that the drawn ball is white is $\dfrac{p}{q}$ with $\gcd(p, q) = 1$, then $p + q$ is equal to:
    a) $23$
    b) $24$
    c) $21$
    d) $22$

12. **[JEE Main 2025 Apr]** A bag contains $19$ unbiased coins and one coin with heads on both sides. One coin drawn at random is tossed and a head turns up. If the probability that the drawn coin was unbiased is $\dfrac{m}{n}$ with $\gcd(m, n) = 1$, then $n^2 - m^2$ is equal to:
    a) $80$
    b) $60$
    c) $72$
    d) $64$

13. **[JEE Main 2024 Apr — 06 Apr Shift 1]** A company has two plants $A$ and $B$ to manufacture motorcycles. $60\%$ are made at plant $A$ and $40\%$ at plant $B$. $80\%$ at plant $A$ and $90\%$ at plant $B$ are rated standard quality. A motorcycle picked randomly is found to be standard quality. If $p$ is the probability it was made at plant $B$, then $126p$ is:
    a) $54$
    b) $66$
    c) $64$
    d) $56$

14. **[JEE Main 2026 Jan — 21 Jan Shift 2]** A random variable $X$ takes values $0, 1, 2, 3$ with probabilities $\dfrac{2a + 1}{30}, \dfrac{8a - 1}{30}, \dfrac{4a + 1}{30}, b$ respectively, where $a, b \in \mathbb{R}$. If $\mu$ and $\sigma$ are the mean and standard deviation of $X$ such that $\sigma^2 + \mu^2 = 2$, then $\dfrac{a}{b}$ is equal to:
    a) $12$
    b) $30$
    c) $60$
    d) $3$

15. **[JEE Main 2025 Apr]** Let a random variable $X$ take values $0, 1, 2, 3$ with $P(X = 0) = P(X = 1) = p$, $P(X = 2) = P(X = 3) = q$, and $E(X^2) = 2E(X)$. Then the value of $8p - 1$ is:
    a) $0$
    b) $2$
    c) $1$
    d) $3$

### Answer Key (Topic 13.5)
1. c
2. b
3. b
4. b
5. b
6. b
7. d
8. c
9. b
10. d
11. a
12. a
13. a
14. c
15. b

### Step-by-Step Solutions (Topic 13.5)
1. **c:** Total probability over all mutually exclusive values of $X$ must be $1$.
2. **b:** $E(X) = 0\left(\dfrac{1}{4}\right) + 1\left(\dfrac{1}{2}\right) + 2\left(\dfrac{1}{4}\right) = 1$.
3. **b:** $E(X^2) = 0 + \dfrac{1}{2} + 4\left(\dfrac{1}{4}\right) = \dfrac{3}{2}$, so $\operatorname{Var}(X) = \dfrac{3}{2} - 1^2 = \dfrac{1}{2}$.
4. **b:** $\sigma^2 = 13 - 3^2 = 4 \implies \sigma = 2$.
5. **b:** $P(R) = \dfrac{1}{2}\left(\dfrac{2}{5}\right) + \dfrac{1}{2}\left(\dfrac{4}{5}\right) = \dfrac{6}{10} = \dfrac{3}{5}$.
6. **b:** Equal priors and equal bag sizes: $P(\text{Bag II} \mid R) = \dfrac{4}{2 + 4} = \dfrac{2}{3}$.
7. **d:** $P(X \ge 3) = P(3) + P(4) = \dfrac{3}{10} + \dfrac{4}{10} = 0.7$.
8. **c:** $E(X^2) = \sigma^2 + \mu^2 = 5 + 16 = 21$.
9. **b:** $P(E_2) = 0.7$. By total probability: $P(A) = 0.3(0.2) + 0.7(0.5) = 0.06 + 0.35 = 0.41$.
10. **d:** $\operatorname{Var}(4X - 7) = 4^2 \operatorname{Var}(X) = 16 \times 3 = 48$.
11. **a:** Two cases for the ball transferred from Bag $B$ ($6$W, $4$B) into Bag $A$ ($9$W, $8$B):
    - White transferred (prob $\frac{6}{10}$): Bag $A$ becomes $10$W, $8$B $\implies P(W) = \frac{10}{18}$.
    - Black transferred (prob $\frac{4}{10}$): Bag $A$ becomes $9$W, $9$B $\implies P(W) = \frac{9}{18}$.
    By Total Probability:
    $$P(W) = \frac{6}{10}\cdot\frac{10}{18} + \frac{4}{10}\cdot\frac{9}{18} = \frac{60 + 36}{180} = \frac{96}{180} = \frac{8}{15}$$
    Since $\gcd(8, 15) = 1$, $p = 8, q = 15$, and $p + q = 23$.
12. **a:** Let $U$ = unbiased coin ($P(U) = \frac{19}{20}$, $P(H \mid U) = \frac{1}{2}$) and $T$ = two-headed coin ($P(T) = \frac{1}{20}$, $P(H \mid T) = 1$).
    By Bayes' Theorem:
    $$P(U \mid H) = \frac{\frac{19}{20}\cdot\frac{1}{2}}{\frac{19}{20}\cdot\frac{1}{2} + \frac{1}{20}\cdot 1} = \frac{19}{19 + 2} = \frac{19}{21}$$
    So $m = 19, n = 21$, giving $n^2 - m^2 = 441 - 361 = 80$.
13. **a:** By Bayes' Theorem:
    $$p = P(B \mid \text{Std}) = \frac{0.40 \times 0.90}{0.60 \times 0.80 + 0.40 \times 0.90} = \frac{0.36}{0.48 + 0.36} = \frac{36}{84} = \frac{3}{7}$$
    Therefore $126p = 126 \times \dfrac{3}{7} = 54$.
14. **c:** Sum of probabilities equals $1$:
    $$\frac{(2a + 1) + (8a - 1) + (4a + 1)}{30} + b = 1 \implies b = \frac{29 - 14a}{30}$$
    Use $\sigma^2 + \mu^2 = E(X^2) = 2$:
    $$0 + 1\cdot\frac{8a - 1}{30} + 4\cdot\frac{4a + 1}{30} + 9\cdot\frac{29 - 14a}{30} = 2 \implies \frac{264 - 102a}{30} = 2$$
    So $102a = 204 \implies a = 2$, and $b = \dfrac{29 - 28}{30} = \dfrac{1}{30}$.
    Therefore $\dfrac{a}{b} = \dfrac{2}{1/30} = 60$.
15. **b:** From $\sum p_i = 1$: $2p + 2q = 1 \implies p + q = \dfrac{1}{2}$.
    Compute $E(X) = 0p + 1p + 2q + 3q = p + 5q$ and $E(X^2) = 0p + 1p + 4q + 9q = p + 13q$.
    From $E(X^2) = 2E(X)$: $p + 13q = 2p + 10q \implies p = 3q$.
    Substituting into $p + q = \dfrac{1}{2}$ gives $4q = \dfrac{1}{2} \implies q = \dfrac{1}{8}$, $p = \dfrac{3}{8}$.
    Hence $8p - 1 = 3 - 1 = 2$.


---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 23 Jan Shift 1]** From the first $100$ natural numbers, two numbers first $a$ and then $b$ are selected randomly without replacement. If the probability that $a - b \ge 10$ is $\dfrac{m}{n}$, where $\gcd(m, n) = 1$, then $m + n$ is equal to:
   a) $311$
   b) $309$
   c) $313$
   d) $317$

2. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Let the mean and variance of the $8$ numbers $-10, -7, -1, x, y, 9, 2, 16$ be $\dfrac{7}{2}$ and $\dfrac{293}{4}$ respectively. Then the mean of the $4$ numbers $x, y, x + y + 1, \lvert x - y \rvert$ is:
   a) $11$
   b) $12$
   c) $10$
   d) $9$

3. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Let the mean and variance of the $7$ observations $2, 4, 10, x, 12, 14, y$ ($x > y$) be $8$ and $16$ respectively. Two numbers are chosen from $\{1, 2, 3, x - 4, y, 5\}$ one after another without replacement. The probability that the smaller number among the two chosen numbers is less than $4$ is:
   a) $\dfrac{3}{5}$
   b) $\dfrac{1}{3}$
   c) $\dfrac{2}{5}$
   d) $\dfrac{4}{5}$

4. **[JEE Main 2026 Jan — 28 Jan Shift 1]** The mean and variance of $10$ observations are $9$ and $34.2$ respectively. If $8$ of these observations are $2, 3, 5, 10, 11, 13, 15, 21$, then the mean deviation about the median of all $10$ observations is:
   a) $4$
   b) $7$
   c) $5$
   d) $6$

5. **[JEE Main 2026 Jan — 24 Jan Shift 1]** The mean and variance of $10$ observations are $10$ and $2$ respectively. If an observation $\alpha$ in this data is replaced by $\beta$, then the mean and variance become $10.1$ and $1.99$ respectively. Then $\alpha + \beta$ equals:
   a) $15$
   b) $5$
   c) $10$
   d) $20$

6. **[JEE Main 2025 Apr]** Let the mean and variance of five observations $x_1 = 1, x_2 = 3, x_3 = a, x_4 = 7, x_5 = b$ ($a > b$) be $5$ and $10$ respectively. Then the variance of the observations $n + x_n$, $n = 1, 2, 3, 4, 5$, is:
   a) $17$
   b) $16.4$
   c) $17.4$
   d) $16$

7. **[JEE Main 2025 Apr]** If the mean and variance of $6, 4, a, 8, b, 12, 10, 13$ are $9$ and $9.25$ respectively, then $a + b + ab$ is equal to:
   a) $105$
   b) $103$
   c) $100$
   d) $106$

8. **[JEE Main 2025 Jan]** The variance of the numbers $8, 21, 34, 47, \dots, 320$ is:
   a) $8788$
   b) $8640$
   c) $8450$
   d) $8912$

9. **[JEE Main 2025 Jan]** For $10$ values $x_1, \dots, x_{10}$, a student obtained mean $5.5$ and $\sum x_i^2 = 371$. He later found that two values were incorrectly recorded as $4$ and $5$ instead of $6$ and $8$. The variance of the corrected data is:
   a) $9$
   b) $5$
   c) $7$
   d) $4$

10. **[JEE Main 2025 Jan]** Let $A = [a_{ij}]$ be a square matrix of order $2$ with each entry either $0$ or $1$. Let $E$ be the event that $A$ is invertible. Then $P(E)$ is:
    a) $\dfrac{3}{4}$
    b) $\dfrac{5}{16}$
    c) $\dfrac{3}{8}$
    d) $\dfrac{1}{2}$

11. **[JEE Main 2025 Jan]** Two natural numbers $k_1$ and $k_2$ are chosen randomly. The probability that $i^{k_1} + i^{k_2}$ ($i = \sqrt{-1}$) is non-zero equals:
    a) $\dfrac{1}{2}$
    b) $\dfrac{3}{4}$
    c) $\dfrac{1}{4}$
    d) $\dfrac{2}{3}$

12. **[JEE Main 2025 Jan]** Let $S$ be the set of all words formed by arranging all the letters of `GARDEN`. One word is selected at random from $S$. The probability that the selected word will NOT have its vowels in alphabetical order is:
    a) $\dfrac{1}{2}$
    b) $\dfrac{1}{3}$
    c) $\dfrac{2}{3}$
    d) $\dfrac{1}{6}$

13. **[JEE Main 2025 Jan]** Bag $1$ contains $4$ white and $5$ black balls, and Bag $2$ contains $n$ white and $3$ black balls. One ball is transferred randomly from Bag $1$ to Bag $2$, and then one ball is drawn from Bag $2$. If the probability that this drawn ball is white is $\dfrac{29}{45}$, then $n$ is equal to:
    a) $6$
    b) $3$
    c) $5$
    d) $4$

14. **[JEE Main 2025 Jan]** Bag $B_1$ contains $6$ white and $4$ blue balls, Bag $B_2$ contains $4$ white and $6$ blue balls, and Bag $B_3$ contains $5$ white and $5$ blue balls. One bag is selected at random and a ball is drawn from it. If the ball is white, the probability that it was drawn from Bag $B_2$ is:
    a) $\dfrac{4}{15}$
    b) $\dfrac{1}{3}$
    c) $\dfrac{2}{5}$
    d) $\dfrac{2}{15}$

15. **[JEE Main 2025 Jan]** Let $A = [a_{ij}]$ be a $2 \times 2$ matrix with $a_{ij} \in \{0, 1\}$. Let the random variable $X$ denote the determinant of $A$. Then the variance of $X$ is:
    a) $\dfrac{3}{16}$
    b) $\dfrac{5}{16}$
    c) $\dfrac{3}{8}$
    d) $\dfrac{1}{4}$

16. **[JEE Main 2024 Apr — 04 Apr Shift 1]** Let $\alpha, \beta \in \mathbb{R}$. If the mean and variance of the $6$ observations $-3, 4, 7, -6, \alpha, \beta$ are $2$ and $23$ respectively, then the mean deviation about the mean of these $6$ observations is:
    a) $\dfrac{13}{3}$
    b) $\dfrac{16}{3}$
    c) $\dfrac{11}{3}$
    d) $\dfrac{14}{3}$

17. **[JEE Main 2024 Apr — 06 Apr Shift 1]** The mean and standard deviation of $20$ observations are found to be $10$ and $2$ respectively. On rechecking, it was found that one observation was mistakenly recorded as $8$ instead of $12$. The correct standard deviation is:
    a) $1.8$
    b) $1.94$
    c) $\sqrt{3.96}$
    d) $\sqrt{3.86}$

18. **[JEE Main 2024 Jan — 30 Jan Shift 2]** Bag $A$ contains $3$ white and $7$ red balls, and Bag $B$ contains $3$ white and $2$ red balls. One bag is selected at random and a ball is drawn from it. The probability that the ball came from Bag $A$, given that it is white, is:
    a) $\dfrac{1}{9}$
    b) $\dfrac{1}{4}$
    c) $\dfrac{1}{3}$
    d) $\dfrac{3}{5}$

19. **[JEE Main 2024 Jan — 31 Jan Shift 1]** Three rotten apples are accidentally mixed with fifteen good apples. Letting $X$ denote the number of rotten apples in a random draw of two apples without replacement, the variance of $X$ is:
    a) $\dfrac{37}{153}$
    b) $\dfrac{57}{153}$
    c) $\dfrac{47}{153}$
    d) $\dfrac{40}{153}$

20. **[JEE Main 2023 Apr — 08 Apr Shift 1]** In a bolt factory, machines $A, B, C$ manufacture $20\%, 30\%, 50\%$ of total bolts respectively, with defective rates $3\%, 4\%, 2\%$ respectively. If a randomly drawn bolt is found defective, the probability it was manufactured by machine $C$ is:
    a) $\dfrac{5}{14}$
    b) $\dfrac{2}{7}$
    c) $\dfrac{3}{14}$
    d) $\dfrac{5}{28}$

21. **[Practice]** The mean of the first $n$ natural numbers is:
    a) $\dfrac{n}{2}$
    b) $\dfrac{n + 1}{2}$
    c) $\dfrac{n - 1}{2}$
    d) $n$

22. **[Practice]** The variance of the first $5$ natural numbers $\{1, 2, 3, 4, 5\}$ is:
    a) $1$
    b) $2$
    c) $2.5$
    d) $3$

23. **[Practice]** If every observation in a data set is multiplied by $3$ and then increased by $5$, the new standard deviation becomes:
    a) $3\sigma + 5$
    b) $3\sigma$
    c) $9\sigma$
    d) $\sigma + 5$

24. **[Practice]** The median of the ordered data $2, 5, 7, 10, 14, 18$ is:
    a) $7$
    b) $8.5$
    c) $10$
    d) $9$

25. **[Practice]** The mean deviation about the mean for $\{4, 7, 8, 9, 10, 12, 13, 17\}$ is:
    a) $2.5$
    b) $3$
    c) $3.5$
    d) $4$

26. **[Practice]** If the variance of a data set is $0$, then all observations must be:
    a) zero
    b) negative
    c) equal to each other
    d) consecutive integers

27. **[Practice]** If $\operatorname{Var}(X) = 4$, then $\operatorname{Var}(5 - 2X)$ equals:
    a) $-8$
    b) $8$
    c) $16$
    d) $21$

28. **[Practice]** The mode of $\{3, 5, 2, 5, 7, 3, 5, 9\}$ is:
    a) $3$
    b) $5$
    c) $7$
    d) $2$

29. **[Practice]** A card is drawn from a $52$-card deck. The probability that it is neither a King nor a Heart is:
    a) $\dfrac{9}{13}$
    b) $\dfrac{10}{13}$
    c) $\dfrac{3}{4}$
    d) $\dfrac{35}{52}$

30. **[Practice]** If $P(A) = \dfrac{1}{3}$ and $P(B) = \dfrac{1}{4}$ are independent events, then $P(A \mid B')$ equals:
    a) $\dfrac{1}{3}$
    b) $\dfrac{1}{4}$
    c) $\dfrac{2}{3}$
    d) $\dfrac{1}{12}$

31. **[Practice]** Two fair dice are thrown. The probability that the sum is a prime number is:
    a) $\dfrac{5}{12}$
    b) $\dfrac{1}{2}$
    c) $\dfrac{1}{3}$
    d) $\dfrac{7}{12}$

32. **[Practice]** A coin is tossed twice. Let $X$ be the number of heads. Then $E(X)$ equals:
    a) $0.5$
    b) $1$
    c) $1.5$
    d) $2$

33. **[Practice]** If $P(A \cup B) = 0.8$, $P(A) = 0.5$, and $P(B) = 0.5$, then $P(A \mid B)$ equals:
    a) $0.2$
    b) $0.4$
    c) $0.6$
    d) $0.8$

34. **[Practice]** Two events $A, B$ satisfy $P(A) = 0.4$, $P(B) = p$, and $P(A \cup B) = 0.6$. If $A$ and $B$ are independent, then $p$ equals:
    a) $\dfrac{1}{3}$
    b) $\dfrac{1}{2}$
    c) $\dfrac{1}{4}$
    d) $\dfrac{2}{5}$

35. **[Practice]** If $P(X = x) = k x$ for $x = 1, 2, 3, 4, 5$, then $k$ equals:
    a) $\dfrac{1}{10}$
    b) $\dfrac{1}{12}$
    c) $\dfrac{1}{15}$
    d) $\dfrac{1}{20}$

36. **[Practice]** The coefficient of variation (CV) of data with mean $20$ and standard deviation $4$ is:
    a) $5\%$
    b) $20\%$
    c) $25\%$
    d) $80\%$

37. **[Practice]** A non-leap year is chosen at random. The probability it has $53$ Mondays is:
    a) $\dfrac{1}{7}$
    b) $\dfrac{2}{7}$
    c) $\dfrac{3}{7}$
    d) $\dfrac{5}{7}$

38. **[Practice]** If $A$ and $B$ are mutually exclusive with $P(A) = 0.25$ and $P(B) = 0.45$, then $P(A' \cap B')$ is:
    a) $0.20$
    b) $0.30$
    c) $0.70$
    d) $0.55$

39. **[Practice]** Two integers are picked one after another without replacement from $\{1, 2, 3, 4, 5\}$. The probability both are odd is:
    a) $\dfrac{3}{10}$
    b) $\dfrac{9}{25}$
    c) $\dfrac{2}{5}$
    d) $\dfrac{1}{2}$

40. **[Practice]** If $E(X) = 5$ and $E(X^2) = 34$, then $\operatorname{Var}(X)$ equals:
    a) $3$
    b) $9$
    c) $29$
    d) $59$

### Answer Key (Unit-End Practice Set)
1. a
2. a
3. d
4. c
5. d
6. d
7. b
8. a
9. c
10. c
11. b
12. a
13. a
14. a
15. c
16. a
17. c
18. c
19. d
20. a
21. b
22. b
23. b
24. b
25. b
26. c
27. c
28. b
29. a
30. a
31. a
32. b
33. b
34. a
35. c
36. b
37. a
38. b
39. a
40. b

### Detailed Explanations (Unit-End Practice Set)
1. **a:** Total ordered selections $(a, b)$ without replacement $= 100 \times 99 = 9900$.
   For each $b \in \{1, 2, \dots, 90\}$, valid $a$ runs from $b + 10$ to $100$, giving $91 - b$ choices.
   Favorable count $= \sum_{b=1}^{90} (91 - b) = \sum_{k=1}^{90} k = \dfrac{90 \times 91}{2} = 4095$.
   Probability $= \dfrac{4095}{9900} = \dfrac{91}{220}$ (dividing by $45$). Since $\gcd(91, 220) = 1$, $m + n = 91 + 220 = 311$.
2. **a:** Mean $\dfrac{7}{2}$ gives $-10 - 7 - 1 + x + y + 9 + 2 + 16 = 28 \implies x + y = 19$.
   Variance $\dfrac{293}{4}$ gives $\sum x_i^2 = 8\left(\dfrac{293}{4} + \dfrac{49}{4}\right) = 2(342) = 684$.
   Known squares sum to $100 + 49 + 1 + 81 + 4 + 256 = 491$, so $x^2 + y^2 = 193$.
   Then $2xy = (x + y)^2 - (x^2 + y^2) = 361 - 193 = 168$, so $(x - y)^2 = 193 - 168 = 25 \implies \lvert x - y \rvert = 5$.
   Mean of $x, y, x + y + 1, \lvert x - y \rvert = \dfrac{19 + 20 + 5}{4} = \dfrac{44}{4} = 11$.
3. **d:** Mean $8$ gives $42 + x + y = 56 \implies x + y = 14$.
   Variance $16$ gives $\sum (x_i - 8)^2 = 7(16) = 112$. Known squared deviations: $36 + 16 + 4 + 16 + 36 = 108$.
   So $(x - 8)^2 + (y - 8)^2 = 4$ with $(x - 8) + (y - 8) = -2$, yielding $x = 8, y = 6$ (since $x > y$).
   The set becomes $\{1, 2, 3, 4, 6, 5\} = \{1, 2, 3, 4, 5, 6\}$.
   By complement, both chosen numbers are $\ge 4$ in $\binom{3}{2} = 3$ ways out of $\binom{6}{2} = 15$.
   Hence $P(\text{smaller} < 4) = 1 - \dfrac{3}{15} = \dfrac{4}{5}$.
4. **c:** Sum of all $10$ is $90$; sum of the $8$ known is $80$, so $x_9 + x_{10} = 10$.
   From variance: $\sum x_i^2 = 10(34.2 + 81) = 1152$. Known squares sum to $1094$, so $x_9^2 + x_{10}^2 = 58$.
   Thus $x_9 x_{10} = \dfrac{100 - 58}{2} = 21$, giving $x_9, x_{10} = 3, 7$.
   All $10$ sorted observations: $2, 3, 3, 5, 7, 10, 11, 13, 15, 21$.
   Median $= \dfrac{7 + 10}{2} = 8.5$.
   Mean deviation $= \dfrac{6.5 + 5.5 + 5.5 + 3.5 + 1.5 + 1.5 + 2.5 + 4.5 + 6.5 + 12.5}{10} = \dfrac{50}{10} = 5$.
5. **d:** Old sum $= 100$; new sum $= 101 \implies \beta - \alpha = 1$.
   Old $\sum x_i^2 = 10(2 + 100) = 1020$; new $\sum x_i^2 = 10(1.99 + 10.1^2) = 10(104) = 1040$.
   So $\beta^2 - \alpha^2 = 20 \implies (\beta - \alpha)(\alpha + \beta) = 20 \implies \alpha + \beta = 20$.
6. **d:** $1 + 3 + a + 7 + b = 25 \implies a + b = 14$.
   $\sum x_i^2 = 5(10 + 25) = 175 \implies a^2 + b^2 = 175 - (1 + 9 + 49) = 116$.
   Thus $2ab = 196 - 116 = 80 \implies (a - b)^2 = 116 - 80 = 36 \implies a = 10, b = 4$ ($a > b$).
   The sequence $n + x_n$ is $(1+1), (2+3), (3+10), (4+7), (5+4) = 2, 5, 13, 11, 9$, with mean $8$.
   Variance $= \dfrac{(-6)^2 + (-3)^2 + 5^2 + 3^2 + 1^2}{5} = \dfrac{36 + 9 + 25 + 9 + 1}{5} = \dfrac{80}{5} = 16$.
7. **b:** $53 + a + b = 72 \implies a + b = 19$.
   $\sum x_i^2 = 8(81 + 9.25) = 722$. Known squares: $36 + 16 + 64 + 144 + 100 + 169 = 529$.
   So $a^2 + b^2 = 193 \implies 2ab = 19^2 - 193 = 168 \implies ab = 84$.
   Hence $a + b + ab = 19 + 84 = 103$.
8. **a:** This is an AP with $a = 8$, common difference $d = 13$, and last term $320$.
   Number of terms: $n = \dfrac{320 - 8}{13} + 1 = 25$.
   Using the AP variance formula $\sigma^2 = d^2\dfrac{n^2 - 1}{12} = 169 \times \dfrac{624}{12} = 169 \times 52 = 8788$.
9. **c:** Corrected sum $= 55 - (4 + 5) + (6 + 8) = 60 \implies$ corrected mean $= 6$.
   Corrected $\sum x_i^2 = 371 - (16 + 25) + (36 + 64) = 430$.
   Corrected variance $= \dfrac{430}{10} - 6^2 = 43 - 36 = 7$.
10. **c:** Total $2 \times 2$ binary matrices $= 2^4 = 16$.
    For $\det(A) = ad - bc \neq 0$, either ($ad = 1, bc = 0$: $1 \times 3 = 3$ ways) or ($ad = 0, bc = 1$: $3 \times 1 = 3$ ways).
    Favorable $= 6$, so $P(E) = \dfrac{6}{16} = \dfrac{3}{8}$.
11. **b:** Powers of $i$ take the four values $\{1, i, -1, -i\}$ equally often mod $4$, giving $16$ equally likely pairs.
    Sum is $0$ only for $(1, -1), (-1, 1), (i, -i), (-i, i)$ ($4$ pairs).
    Hence $P(\text{non-zero}) = 1 - \dfrac{4}{16} = \dfrac{3}{4}$.
12. **a:** `GARDEN` has $6$ distinct letters with $2$ vowels (`A, E`). In half of all arrangements `A` precedes `E`, and in the other half `E` precedes `A`. Probability $= \dfrac{1}{2}$.
13. **a:** Total probability of drawing white from Bag $2$:
    $$\frac{4}{9}\cdot\frac{n + 1}{n + 4} + \frac{5}{9}\cdot\frac{n}{n + 4} = \frac{9n + 4}{9(n + 4)} = \frac{29}{45}$$
    Cross-multiply (cancelling $9$): $5(9n + 4) = 29(n + 4) \implies 45n + 20 = 29n + 116 \implies 16n = 96 \implies n = 6$.
14. **a:** All three bags are equally likely and each holds $10$ balls:
    $$P(B_2 \mid W) = \frac{4}{6 + 4 + 5} = \frac{4}{15}$$
15. **c:** From the $16$ binary $2 \times 2$ matrices, $X = \det(A)$ takes values $1$ ($3$ cases), $-1$ ($3$ cases), and $0$ ($10$ cases).
    Mean $E(X) = \dfrac{3 - 3}{16} = 0$.
    Variance $= E(X^2) = \dfrac{3(1) + 3(1) + 10(0)}{16} = \dfrac{6}{16} = \dfrac{3}{8}$.
16. **a:** Mean $2$ gives $2 + \alpha + \beta = 12 \implies \alpha + \beta = 10$.
    Variance $23$ gives $\sum x_i^2 = 6(23 + 4) = 162$. Known squares: $9 + 16 + 49 + 36 = 110$, so $\alpha^2 + \beta^2 = 52$.
    Solving gives $\{\alpha, \beta\} = \{4, 6\}$.
    Mean deviation about mean $2$: $\dfrac{\lvert -5 \rvert + \lvert 2 \rvert + \lvert 5 \rvert + \lvert -8 \rvert + \lvert 2 \rvert + \lvert 4 \rvert}{6} = \dfrac{26}{6} = \dfrac{13}{3}$.
17. **c:** Corrected sum $= 200 - 8 + 12 = 204 \implies$ corrected mean $= 10.2$.
    Old $\sum x_i^2 = 20(4 + 100) = 2080$; corrected $\sum x_i^2 = 2080 - 64 + 144 = 2160$.
    Corrected variance $= \dfrac{2160}{20} - (10.2)^2 = 108 - 104.04 = 3.96$, so $\sigma = \sqrt{3.96}$.
18. **c:** By Bayes' Theorem (equal priors cancel):
    $$P(A \mid W) = \frac{3/10}{3/10 + 3/5} = \frac{3}{3 + 6} = \frac{1}{3}$$
19. **d:** Total ways $= \binom{18}{2} = 153$.
    - $P(X = 0) = \dfrac{\binom{15}{2}}{153} = \dfrac{105}{153}$, $P(X = 1) = \dfrac{3 \times 15}{153} = \dfrac{45}{153}$, $P(X = 2) = \dfrac{\binom{3}{2}}{153} = \dfrac{3}{153}$.
    $E(X) = \dfrac{45 + 6}{153} = \dfrac{1}{3}$, $E(X^2) = \dfrac{45 + 12}{153} = \dfrac{57}{153}$.
    $\operatorname{Var}(X) = \dfrac{57}{153} - \dfrac{1}{9} = \dfrac{57 - 17}{153} = \dfrac{40}{153}$.
20. **a:** By Bayes' Theorem:
    $$P(C \mid \text{Defective}) = \frac{50 \times 2}{20 \times 3 + 30 \times 4 + 50 \times 2} = \frac{100}{280} = \frac{5}{14}$$
21. **b:** $\dfrac{1 + 2 + \dots + n}{n} = \dfrac{n(n + 1)}{2n} = \dfrac{n + 1}{2}$.
22. **b:** $\sigma^2 = \dfrac{n^2 - 1}{12} = \dfrac{25 - 1}{12} = 2$.
23. **b:** Shifting by $+5$ does not change spread; scaling by $3$ multiplies $\sigma$ by $\lvert 3 \rvert = 3$.
24. **b:** Average of the two middle values ($7$ and $10$): $\dfrac{7 + 10}{2} = 8.5$.
25. **b:** Mean $= \dfrac{80}{8} = 10$. Abs deviations: $6 + 3 + 2 + 1 + 0 + 2 + 3 + 7 = 24$. MD $= \dfrac{24}{8} = 3$.
26. **c:** $\sum (x_i - \bar{x})^2 = 0 \implies x_i = \bar{x}$ for every $i$.
27. **c:** $\operatorname{Var}(5 - 2X) = (-2)^2 \operatorname{Var}(X) = 4 \times 4 = 16$.
28. **b:** Value $5$ appears $3$ times (more than any other value).
29. **a:** Kings + Hearts $= 4 + 13 - 1 = 16$. Neither $= 52 - 16 = 36$. Prob $= \dfrac{36}{52} = \dfrac{9}{13}$.
30. **a:** Independence implies $P(A \mid B') = P(A) = \dfrac{1}{3}$.
31. **a:** Prime sums $\{2, 3, 5, 7, 11\}$ have counts $1 + 2 + 4 + 6 + 2 = 15$ out of $36$, giving $\dfrac{5}{12}$.
32. **b:** $X = 0, 1, 2$ with $p = \dfrac{1}{4}, \dfrac{1}{2}, \dfrac{1}{4}$, so $E(X) = 1$.
33. **b:** $P(A \cap B) = 0.5 + 0.5 - 0.8 = 0.2$, so $P(A \mid B) = \dfrac{0.2}{0.5} = 0.4$.
34. **a:** $0.6 = 0.4 + p - 0.4p = 0.4 + 0.6p \implies 0.6p = 0.2 \implies p = \dfrac{1}{3}$.
35. **c:** $k(1 + 2 + 3 + 4 + 5) = 15k = 1 \implies k = \dfrac{1}{15}$.
36. **b:** $CV = \dfrac{\sigma}{\bar{x}} \times 100\% = \dfrac{4}{20} \times 100\% = 20\%$.
37. **a:** $365 = 52 \times 7 + 1$ day; $1$ chance in $7$ that the extra day is Monday.
38. **b:** $P(A \cup B) = 0.25 + 0.45 = 0.70$, so $P(A' \cap B') = 1 - 0.70 = 0.30$.
39. **a:** Three odd numbers $\{1, 3, 5\}$: $\dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{3}{10}$.
40. **b:** $\operatorname{Var}(X) = E(X^2) - [E(X)]^2 = 34 - 25 = 9$.
