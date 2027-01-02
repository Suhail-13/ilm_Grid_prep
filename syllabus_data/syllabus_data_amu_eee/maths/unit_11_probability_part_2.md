# Unit 11: Probability — Part 2 (Class 12)

## Complete List of AMUEEE Topics

- **Topic 11.1: Probability** — Multiplication theorem on probability, conditional probability, independent events, law of total probability, Bayes' theorem, random variable and its probability distribution, mean (expected value) and variance of a random variable, repeated independent (Bernoulli) trials, and Binomial distribution (including mode of a Binomial distribution and linear transformations of variance as tested in AMUEEE).

---

## Topic 11.1: Probability

### Concept Deep Dive

#### Everyday Intuition

In Class 10, you found simple chances like rolling a $6$ on a fair die ($\frac{1}{6}$). Real life — and AMUEEE questions — rarely stay that simple.

- **Conditional probability** shrinks your sample space after you receive a *clue*. If someone peeks at a rolled die and tells you "it's even," the only live possibilities are $\{2, 4, 6\}$, so the chance of a $6$ instantly jumps from $\frac{1}{6}$ to $\frac{1}{3}$!
- **Independent events** are events whose clues do *not* change each other's odds — tossing a fair coin does not remember the previous toss.
- **Total probability** adds up all possible paths to an outcome (say, getting a defective bulb from Factory A, Factory B, or Factory C). **Bayes' theorem** flips that story backward: *"You already hold a defective bulb — what is the chance it came from Factory B?"*
- A **random variable** assigns a scorecard number to every outcome (like rupees won in a dice game). The **mean** is your long-run average score, and the **variance** measures how wildly scores swing around that average.
- A **Binomial distribution** simply counts how many "heads" (successes) happen in $n$ identical, independent yes/no flips!

#### Step-by-Step Concept Mechanism

1. **Conditional Probability & Multiplication Theorem:**
   For events $A$ and $B$ with $P(B) > 0$, the probability of $A$ *given* that $B$ has already occurred is $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$. Cross-multiplying gives the **multiplication theorem**: $P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)$. For three events: $P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B)$ (the "without-replacement" chain rule).

2. **Independent Events:**
   Events $A$ and $B$ are **independent** iff $P(A \cap B) = P(A)\,P(B)$ (equivalently $P(A \mid B) = P(A)$ whenever $P(B) > 0$). If $A$ and $B$ are independent, then $(A, B')$, $(A', B)$, and $(A', B')$ are all independent too! Thus $P(\text{at least one occurs}) = 1 - P(A_1')P(A_2')\cdot s P(A_n')$.

3. **Law of Total Probability & Bayes' Theorem:**
   Let $E_1, E_2, \dots, E_n$ be a **partition** of the sample space (pairwise disjoint, union $= S$, all $P(E_i) > 0$). Any event $A$ splits cleanly along those branches:
   $$P(A) = \sum_{i=1}^{n} P(E_i)\,P(A \mid E_i).$$
   Once $A$ actually happens, **Bayes' theorem** weights branch $k$'s share of the total chance of $A$:
   $$P(E_k \mid A) = \frac{P(E_k)\,P(A \mid E_k)}{\sum_{i=1}^{n} P(E_i)\,P(A \mid E_i)}.$$

4. **Random Variable, Mean & Variance:**
   A discrete random variable $X$ takes values $x_1, x_2, \dots, x_m$ with probabilities $p_i \ge 0$ satisfying $\sum_{i} p_i = 1$.
   - **Mean (Expectation):** $\mu = E(X) = \sum x_i p_i$.
   - **Variance:** $\sigma^2 = \operatorname{Var}(X) = E[(X - \mu)^2] = \sum x_i^2 p_i - \mu^2 = E(X^2) - [E(X)]^2$.
   - **Linear shift/scale:** For constants $a, b$, $E(aX + b) = aE(X) + b$ and $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$ (shifting by $b$ slides the whole curve without changing its spread!).

5. **Bernoulli Trials & Binomial Distribution:**
   If you run $n$ **independent** yes/no trials, each with constant success probability $p$ and failure probability $q = 1 - p$, the number of successes $X$ follows $B(n, p)$:
   $$P(X = r) = \binom{n}{r} p^r q^{n - r}, \qquad r = 0, 1, 2, \dots, n.$$
   Its mean is $\mu = np$, variance is $\sigma^2 = npq$, and standard deviation is $\sigma = \sqrt{npq}$. Its most probable value (the **mode**) comes from $(n + 1)p$: if $(n + 1)p$ is non-integer, the unique mode is $\lfloor (n + 1)p \rfloor$; if $(n + 1)p = m$ is an integer, the distribution is bimodal at $r = m - 1$ and $r = m$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 320" width="820" height="320" role="img" aria-label="Bayes theorem probability tree and Binomial distribution bar chart">
  <defs>
    <marker id="u11t1-arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
    <marker id="u11t1-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#047857"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="320" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <!-- Left Panel: Bayes Probability Tree -->
  <rect x="16" y="16" width="400" height="288" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="216" y="42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0f172a">Total Probability &amp; Bayes' Theorem Tree</text>
  <!-- Root -->
  <circle cx="52" cy="146" r="14" fill="#1e293b"/>
  <text x="52" y="150" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#ffffff">Start</text>
  <!-- First-stage branches -->
  <line x1="66" y1="140" x2="148" y2="84" stroke="#475569" stroke-width="2" marker-end="url(#u11t1-arr-dark)"/>
  <line x1="66" y1="146" x2="148" y2="146" stroke="#475569" stroke-width="2" marker-end="url(#u11t1-arr-dark)"/>
  <line x1="66" y1="152" x2="148" y2="208" stroke="#475569" stroke-width="2" marker-end="url(#u11t1-arr-dark)"/>
  <text x="97" y="102" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">P(E₁)</text>
  <text x="108" y="140" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">P(E₂)</text>
  <text x="96" y="198" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">P(E₃)</text>
  <!-- Stage-1 nodes -->
  <rect x="152" y="69" width="32" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="168" y="87" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e40af">E₁</text>
  <rect x="152" y="132" width="32" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="168" y="150" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e40af">E₂</text>
  <rect x="152" y="195" width="32" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="168" y="213" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e40af">E₃</text>
  <!-- Stage-2 branches (A highlighted green, A' muted gray) -->
  <line x1="184" y1="77" x2="278" y2="66" stroke="#047857" stroke-width="2.2" marker-end="url(#u11t1-arr-green)"/>
  <line x1="184" y1="89" x2="278" y2="100" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="184" y1="140" x2="278" y2="129" stroke="#047857" stroke-width="2.2" marker-end="url(#u11t1-arr-green)"/>
  <line x1="184" y1="152" x2="278" y2="163" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="184" y1="203" x2="278" y2="192" stroke="#047857" stroke-width="2.2" marker-end="url(#u11t1-arr-green)"/>
  <line x1="184" y1="215" x2="278" y2="226" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,2"/>
  <!-- Conditional labels -->
  <text x="230" y="64" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#065f46">P(A|E₁)</text>
  <text x="230" y="128" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#065f46">P(A|E₂)</text>
  <text x="230" y="191" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="600" fill="#065f46">P(A|E₃)</text>
  <!-- Outcome pills -->
  <rect x="282" y="54" width="118" height="22" rx="4" fill="#d1fae5" stroke="#10b981"/>
  <text x="341" y="69" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#065f46">A : P(E₁)P(A|E₁)</text>
  <text x="292" y="103" font-family="system-ui, sans-serif" font-size="10" fill="#64748b">Aᶜ</text>
  <rect x="282" y="117" width="118" height="22" rx="4" fill="#d1fae5" stroke="#10b981"/>
  <text x="341" y="132" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#065f46">A : P(E₂)P(A|E₂)</text>
  <text x="292" y="166" font-family="system-ui, sans-serif" font-size="10" fill="#64748b">Aᶜ</text>
  <rect x="282" y="180" width="118" height="22" rx="4" fill="#d1fae5" stroke="#10b981"/>
  <text x="341" y="195" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#065f46">A : P(E₃)P(A|E₃)</text>
  <text x="292" y="229" font-family="system-ui, sans-serif" font-size="10" fill="#64748b">Aᶜ</text>
  <!-- Bottom formula pill -->
  <rect x="30" y="244" width="372" height="46" rx="6" fill="#eff6ff" stroke="#bfdbfe"/>
  <text x="216" y="263" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.2" font-weight="700" fill="#1e3a8a">P(Eₖ | A) = [ P(Eₖ) P(A|Eₖ) ] / Σᵢ P(Eᵢ) P(A|Eᵢ)</text>
  <text x="216" y="281" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.2" fill="#475569">One green path ÷ Sum of all green paths</text>
  <!-- Right Panel: Binomial Distribution Bar Chart B(n=6, p=0.5) -->
  <rect x="430" y="16" width="374" height="288" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
  <text x="617" y="42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0f172a">Binomial Distribution B(n = 6, p = 0.5)</text>
  <!-- Grid lines -->
  <line x1="478" y1="226" x2="778" y2="226" stroke="#334155" stroke-width="1.5"/>
  <line x1="478" y1="74" x2="478" y2="226" stroke="#334155" stroke-width="1.5"/>
  <line x1="478" y1="150" x2="778" y2="150" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="478" y1="90" x2="778" y2="90" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3"/>
  <!-- Y-axis ticks (max 20/64 = 136px -> 1/64 = 6.8px) -->
  <text x="470" y="230" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">0</text>
  <text x="470" y="154" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">11/64</text>
  <text x="470" y="94" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">20/64</text>
  <!-- Bars: centers 506, 548, 590, 632, 674, 716, 758; width 30 -->
  <!-- k=0: 1/64 = 7px -->
  <rect x="491" y="219" width="30" height="7" rx="2" fill="#93c5fd" stroke="#3b82f6"/>
  <text x="506" y="214" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#334155">1/64</text>
  <!-- k=1: 6/64 = 41px -->
  <rect x="533" y="185" width="30" height="41" rx="2" fill="#60a5fa" stroke="#2563eb"/>
  <text x="548" y="180" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#334155">6/64</text>
  <!-- k=2: 15/64 = 102px -->
  <rect x="575" y="124" width="30" height="102" rx="2" fill="#3b82f6" stroke="#1d4ed8"/>
  <text x="590" y="119" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#1e3a8a">15/64</text>
  <!-- k=3 (mode/mean): 20/64 = 136px -->
  <rect x="617" y="90" width="30" height="136" rx="2" fill="#1d4ed8" stroke="#1e3a8a"/>
  <text x="632" y="83" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#1e3a8a">20/64</text>
  <!-- k=4: 15/64 = 102px -->
  <rect x="659" y="124" width="30" height="102" rx="2" fill="#3b82f6" stroke="#1d4ed8"/>
  <text x="674" y="119" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#1e3a8a">15/64</text>
  <!-- k=5: 6/64 = 41px -->
  <rect x="701" y="185" width="30" height="41" rx="2" fill="#60a5fa" stroke="#2563eb"/>
  <text x="716" y="180" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#334155">6/64</text>
  <!-- k=6: 1/64 = 7px -->
  <rect x="743" y="219" width="30" height="7" rx="2" fill="#93c5fd" stroke="#3b82f6"/>
  <text x="758" y="214" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#334155">1/64</text>
  <!-- Mean dashed line -->
  <line x1="632" y1="62" x2="632" y2="232" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="4,3"/>
  <text x="632" y="59" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#b91c1c">μ = np = 3</text>
  <!-- X-axis labels -->
  <text x="506" y="241" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">0</text>
  <text x="548" y="241" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">1</text>
  <text x="590" y="241" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">2</text>
  <text x="632" y="241" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">3</text>
  <text x="674" y="241" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">4</text>
  <text x="716" y="241" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">5</text>
  <text x="758" y="241" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#334155">6</text>
  <!-- Bottom summary pill -->
  <rect x="448" y="252" width="338" height="38" rx="6" fill="#fef2f2" stroke="#fecaca"/>
  <text x="617" y="275" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.2" font-weight="700" fill="#991b1b">P(X = r) = C(n, r) pʳ qⁿ⁻ʳ   |   σ = √(npq) = √1.5 ≈ 1.22</text>
</svg>

#### Formulas, Symbols & Conditions

- **Conditional Probability:** $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ (requires $P(B) > 0$). Also $P(A^c \mid B^c) = \frac{1 - P(A \cup B)}{1 - P(B)}$.
- **Multiplication Theorem:** $P(A \cap B) = P(A)\,P(B \mid A) = P(B)\,P(A \mid B)$.
- **Independent Events:** $P(A \cap B) = P(A)\,P(B)$. Pairwise independence of $A, B, C$ is weaker than mutual independence (which also needs $P(A \cap B \cap C) = P(A)P(B)P(C)$).
- **Odds Conversion:** Odds *against* an event are $a : b \implies P(E) = \frac{b}{a + b}$, $P(E') = \frac{a}{a + b}$. Odds *in favour* are $a : b \implies P(E) = \frac{a}{a + b}$.
- **Total Probability & Bayes' Theorem:** $P(A) = \sum_{i=1}^n P(E_i)P(A \mid E_i)$; $P(E_k \mid A) = \frac{P(E_k)P(A \mid E_k)}{P(A)}$ ($E_1, \dots, E_n$ mutually exclusive and exhaustive with $P(E_i) > 0$).
- **Random Variable:** $\sum p_i = 1$, $p_i \ge 0$. Mean $\mu = E(X) = \sum x_i p_i$. Variance $\sigma^2 = \operatorname{Var}(X) = E(X^2) - [E(X)]^2 = \sum x_i^2 p_i - \mu^2 \ge 0$.
- **Linear Transformation:** $E(aX + b) = aE(X) + b$; $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$ (constant $b$ vanishes in variance!).
- **Binomial Distribution $B(n, p)$:** $n$ independent Bernoulli trials, $q = 1 - p$. $P(X = r) = \binom{n}{r} p^r q^{n - r}$. Mean $= np$; Variance $= npq$ (always strictly less than mean when $p, q \in (0, 1)$); SD $= \sqrt{npq}$.
- **Mode of $B(n, p)$:** Compute $M = (n + 1)p$. Non-integer $M \implies$ unique mode $\lfloor M \rfloor$; integer $M \implies$ bimodal at $M - 1$ and $M$.

#### Common Mistakes & Traps

- **Confusing "independent" with "mutually exclusive":** For events with positive probability, mutually exclusive means $P(A \cap B) = 0 \neq P(A)P(B)$, so they are actually *maximally dependent*!
- **Swapping $P(A \mid B)$ and $P(B \mid A)$:** Knowing a positive test ($P(\text{Test}+ \mid \text{Disease}) = 0.95$) does **not** mean $P(\text{Disease} \mid \text{Test}+) = 0.95$ — for rare diseases, false positives dominate Bayes' denominator!
- **Adding $b^2$ in $\operatorname{Var}(aX + b)$:** Variance measures spread, not location; shifting every value by $+b$ leaves spread unchanged, so $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$, **not** $a^2\operatorname{Var}(X) + b^2$.
- **Forgetting "with replacement" vs. "without replacement":** Binomial distribution requires constant $p$ (independent trials). Drawing cards *without* replacement changes $p$ at every step — use multiplication theorem / combinations instead!
- **Treating $1$ as a prime number:** In card/number probability problems, $1$ is *neither* prime nor composite (so it counts as a **non-prime**).
- **Forgetting to check $n \ge r$ when solving binomial quadratics:** E.g., if $P(X = 3)$ is referenced, reject roots with $n < 3$.

#### AMUEEE Speed Shortcuts

- **Bayes' ratio cancellation:** When all prior probabilities $P(E_i)$ are equal (e.g., choosing a box or urn at random) or all likelihoods share the same denominator (e.g., $\binom{51}{2}$), **cancel them immediately** before adding — write $P(E_k \mid A) = \frac{\text{numerator}_k}{\sum \text{numerator}_i}$!
- **Alternating-turns infinite GP shortcut:** Two players $A$ and $B$ alternate independent trials with success probability $p$ and failure probability $q = 1 - p$. If $A$ starts first: $P(A \text{ wins}) = \frac{1}{1 + q}$ and $P(B \text{ wins}) = \frac{q}{1 + q}$ (sum $= 1$!).
- **Binomial parameters from mean & variance:** Given $\mu$ and $\sigma^2$, instantly get $q = \frac{\sigma^2}{\mu}$, $p = 1 - q$, and $n = \frac{\mu}{p}$!
- **At-least-one complement trick:** Whenever you see "at least one" with independent events, immediately compute $1 - P(\text{none}) = 1 - \prod q_i$.
- **Pólya's urn invariance:** Start with $b$ blue and $y$ yellow balls; draw a ball, return it plus $k$ extra balls of the same color. On the 2nd (or any future!) draw, the unconditional probability of blue stays $\frac{b}{b + y}$!

---

### Solved Examples

#### Example 1 (Basic)
A pair of fair dice is thrown. Given that the sum of the numbers appearing is $8$, find the probability that at least one die shows $4$.

**Solution:**
Let $B$ be the event "sum is $8$" and $A$ be the event "at least one die shows $4$."
1. Reduced sample space: $B = \{(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)\}$, so $|B| = 5$.
2. Favorable overlap: $A \cap B = \{(4, 4)\}$, so $|A \cap B| = 1$.
3. Conditional probability: $P(A \mid B) = \frac{|A \cap B|}{|B|} = \frac{1}{5}$.

#### Example 2 (Basic–Intermediate)
A bag contains $5$ red and $3$ black balls. Two balls are drawn one after another without replacement. Find the probability of (i) both being red, and (ii) at least one being red.

**Solution:**
1. By the multiplication theorem (without replacement):
   $$P(R_1 \cap R_2) = P(R_1)\,P(R_2 \mid R_1) = \frac{5}{8} \times \frac{4}{7} = \frac{20}{56} = \frac{5}{14}.$$
2. For "at least one red," use the complement "both black":
   $$P(\text{at least one red}) = 1 - P(B_1 \cap B_2) = 1 - \left(\frac{3}{8} \times \frac{2}{7}\right) = 1 - \frac{3}{28} = \frac{25}{28}.$$

#### Example 3 (Intermediate)
In a factory, machines $M_1, M_2, M_3$ manufacture $25\%$, $35\%$, and $40\%$ of the total bolts respectively. Of their outputs, $5\%$, $4\%$, and $2\%$ are defective. One bolt is drawn at random from the combined output. Find (i) the probability that it is defective, and (ii) given that it is defective, the probability that it was manufactured by $M_2$.

**Solution:**
Here $P(M_1) = 0.25$, $P(M_2) = 0.35$, $P(M_3) = 0.40$, and $P(D \mid M_1) = 0.05$, $P(D \mid M_2) = 0.04$, $P(D \mid M_3) = 0.02$.
1. Law of total probability:
   $$P(D) = (0.25)(0.05) + (0.35)(0.04) + (0.40)(0.02) = 0.0125 + 0.0140 + 0.0080 = 0.0345 = \frac{69}{2000}.$$
2. Bayes' theorem:
   $$P(M_2 \mid D) = \frac{P(M_2)\,P(D \mid M_2)}{P(D)} = \frac{0.0140}{0.0345} = \frac{140}{345} = \frac{28}{69}.$$

#### Example 4 (Challenging)
Two cards are drawn successively *with replacement* from a well-shuffled pack of $52$ cards. Let $X$ denote the number of aces drawn. Find the probability distribution, mean $E(X)$, and variance $\operatorname{Var}(X)$.

**Solution:**
On each draw, $P(\text{ace}) = \frac{4}{52} = \frac{1}{13}$ and $P(\text{not ace}) = \frac{12}{13}$.
1. Probabilities:
   - $P(X = 0) = \left(\frac{12}{13}\right)^2 = \frac{144}{169}$.
   - $P(X = 1) = 2\left(\frac{1}{13}\right)\left(\frac{12}{13}\right) = \frac{24}{169}$.
   - $P(X = 2) = \left(\frac{1}{13}\right)^2 = \frac{1}{169}$.
   (Check sum: $\frac{144 + 24 + 1}{169} = 1$.)
2. Mean: $E(X) = 0\cdot\frac{144}{169} + 1\cdot\frac{24}{169} + 2\cdot\frac{1}{169} = \frac{26}{169} = \frac{2}{13}$.
3. Second moment: $E(X^2) = 0 + 1\cdot\frac{24}{169} + 4\cdot\frac{1}{169} = \frac{28}{169}$.
4. Variance: $\operatorname{Var}(X) = E(X^2) - [E(X)]^2 = \frac{28}{169} - \frac{4}{169} = \frac{24}{169}$. (Matches $npq = 2\cdot\frac{1}{13}\cdot\frac{12}{13}$.)

#### Example 5 (AMUEEE Entrance Level)
A fair die is thrown $6$ times. Getting a multiple of $3$ is considered a success. Find (i) the probability of getting at least $5$ successes, and (ii) the most likely number of successes (mode).

**Solution:**
The multiples of $3$ on a die are $\{3, 6\}$, so $p = \frac{2}{6} = \frac{1}{3}$, $q = \frac{2}{3}$, and $n = 6$.
1. At least $5$ successes means $X = 5$ or $X = 6$:
   $$P(X \ge 5) = \binom{6}{5}\left(\frac{1}{3}\right)^5\left(\frac{2}{3}\right)^1 + \binom{6}{6}\left(\frac{1}{3}\right)^6 = \frac{6 \times 2 + 1}{3^6} = \frac{13}{729}.$$
2. Mode: compute $(n + 1)p = \frac{7}{3} = 2.\overline{3}$ (non-integer). Therefore the unique mode is $r = \lfloor 2.\overline{3} \rfloor = 2$.

---

### "Try These" Practice Questions

1. **[AMUEEE 2015]** A fair die is rolled. Consider the events $A = \{1, 3, 5\}$, $B = \{2, 3\}$ and $C = \{2, 3, 4, 5\}$. Then, the conditional probability $P(A \cup B / C)$ is
a) $\frac{1}{4}$
b) $\frac{5}{4}$
c) $\frac{1}{2}$
d) $\frac{3}{4}$

2. **[AMUEEE 2018]** Let $A$ be an event that a family has children of both sexes and $B$ be the event that the family has atmost one boy. If the family has $3$ children then the events $A$ and $B$ are
a) dependent
b) independent
c) mutually exclusive
d) None of these

3. **[AMUEEE 2021]** A bag contains $4$ blue and $6$ yellow balls. A ball is drawn at random from the bag, its colour is observed and this ball along with two additional balls of the same colour are returned to the bag. If now a ball is drawn at random from the bag, then the probability that the drawn ball is blue is
a) $\frac{1}{5}$
b) $\frac{3}{4}$
c) $\frac{3}{10}$
d) $\frac{2}{5}$

4. **[AMUEEE 2023]** If $X$ is a random variable and its mean square value is finite and $a$ and $b$ are constants. Variance of $(aX + b)$ will be equal to :
a) $a^2 \operatorname{variance}[X]$
b) $a^2 \operatorname{variance}[X] + b^2$
c) $aE[X^2] + b$
d) same as the variance of $X$

5. **[AMUEEE 2017]** If $X$ follows a binomial distribution with parameters $n = 100$, $p = \frac{1}{3}$, then $P(X = r)$ is maximum, when $r$ is equal to
a) $32$
b) $34$
c) $33$
d) $31$

6. **[Practice Question]** Given $P(A) = 0.4$, $P(B) = 0.5$, and $P(B \mid A) = 0.6$, the value of $P(A \mid B)$ is
a) $0.30$
b) $0.48$
c) $0.50$
d) $0.75$

7. **[Practice Question]** If $A$ and $B$ are independent events with $P(A) = \frac{1}{3}$ and $P(B) = \frac{1}{4}$, then $P(A \cup B)$ equals
a) $\frac{7}{12}$
b) $\frac{1}{12}$
c) $\frac{1}{2}$
d) $\frac{2}{3}$

8. **[Practice Question]** A discrete random variable $X$ takes values $1, 2, 3$ with probabilities $k, 2k, 3k$ respectively. The expected value $E(X)$ is
a) $\frac{7}{3}$
b) $2$
c) $\frac{5}{3}$
d) $\frac{4}{3}$

9. **[Practice Question]** The mean and variance of a Binomial distribution $B(n, p)$ are $8$ and $4$ respectively. The value of $n$ is
a) $8$
b) $10$
c) $12$
d) $16$

10. **[Practice Question]** Bag I contains $3$ red and $4$ black balls, while Bag II contains $5$ red and $6$ black balls. One bag is chosen at random and a ball drawn from it is found to be red. The probability that it came from Bag II is
a) $\frac{33}{68}$
b) $\frac{5}{11}$
c) $\frac{35}{68}$
d) $\frac{1}{2}$

11. **[Practice Question]** A card is drawn from a well-shuffled pack of $52$ playing cards. Given that it is a face card (Jack, Queen, or King), the probability that it is a King is
a) $\frac{1}{3}$
b) $\frac{1}{13}$
c) $\frac{1}{4}$
d) $\frac{3}{13}$

12. **[Practice Question]** A fair die is rolled $4$ times and getting an odd number is counted as a success. The probability of obtaining at least $3$ successes is
a) $\frac{1}{4}$
b) $\frac{5}{16}$
c) $\frac{3}{8}$
d) $\frac{1}{16}$

13. **[Practice Question]** A discrete random variable $X$ takes values $0, 1, 2$ with $P(X = 0) = 0.2$, $P(X = 1) = 0.5$, and $P(X = 2) = 0.3$. Its variance $\operatorname{Var}(X)$ is
a) $0.29$
b) $1.10$
c) $1.70$
d) $0.49$

14. **[Practice Question]** Three balls are drawn one by one without replacement from an urn containing $4$ white and $6$ red balls. The probability that all three drawn balls are white is
a) $\frac{8}{125}$
b) $\frac{1}{30}$
c) $\frac{1}{15}$
d) $\frac{2}{15}$

15. **[Practice Question]** For a random variable $X$ with finite mean square, if $E(X) = 5$ and $\operatorname{Var}(X) = 4$, then $E(X^2)$ equals
a) $9$
b) $21$
c) $29$
d) $41$

#### Answer Key (Topic 11.1)

1. d
2. b
3. d
4. a
5. c
6. b
7. c
8. a
9. d
10. c
11. a
12. b
13. d
14. b
15. c

#### Step-by-Step Solutions (Topic 11.1)

1. **d:** $A \cup B = \{1, 2, 3, 5\}$, so $(A \cup B) \cap C = \{2, 3, 5\}$ ($3$ outcomes) while $C = \{2, 3, 4, 5\}$ ($4$ outcomes). Thus $P(A \cup B \mid C) = \frac{3}{4}$.
2. **b:** Out of $8$ equally likely outcomes for $3$ children, $A$ (both sexes) excludes $BBB, GGG$, so $P(A) = \frac{6}{8} = \frac{3}{4}$. Event $B$ (at most one boy) is $\{BGG, GBG, GGB, GGG\}$, so $P(B) = \frac{4}{8} = \frac{1}{2}$. Their overlap is $\{BGG, GBG, GGB\}$, so $P(A \cap B) = \frac{3}{8} = P(A)P(B)$, hence independent.
3. **d:** By the law of total probability, $P(B_2) = P(B_1)P(B_2 \mid B_1) + P(Y_1)P(B_2 \mid Y_1) = \frac{4}{10}\cdot\frac{6}{12} + \frac{6}{10}\cdot\frac{4}{12} = \frac{48}{120} = \frac{2}{5}$.
4. **a:** $E[aX + b] = aE[X] + b$, so $\operatorname{Var}(aX + b) = E[(aX + b - aE[X] - b)^2] = a^2 E[(X - E[X])^2] = a^2\operatorname{Var}(X)$.
5. **c:** $(n + 1)p = \frac{101}{3} = 33.\overline{6}$ (non-integer). Hence $P(X = r)$ attains its unique maximum at $r = \lfloor 33.\overline{6} \rfloor = 33$.
6. **b:** By multiplication theorem, $P(A \cap B) = P(A)P(B \mid A) = (0.4)(0.6) = 0.24$. Therefore $P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{0.24}{0.5} = 0.48$.
7. **c:** Using independence, $P(A \cup B) = 1 - P(A')P(B') = 1 - \left(\frac{2}{3}\right)\left(\frac{3}{4}\right) = 1 - \frac{1}{2} = \frac{1}{2}$.
8. **a:** Total probability $k + 2k + 3k = 1 \implies k = \frac{1}{6}$. Hence $E(X) = 1\left(\frac{1}{6}\right) + 2\left(\frac{2}{6}\right) + 3\left(\frac{3}{6}\right) = \frac{14}{6} = \frac{7}{3}$.
9. **d:** Given $np = 8$ and $npq = 4$, dividing gives $q = \frac{4}{8} = \frac{1}{2}$, so $p = \frac{1}{2}$ and $n = \frac{8}{1/2} = 16$.
10. **c:** Equal bag priors cancel in Bayes' theorem: $P(\text{II} \mid R) = \frac{5/11}{3/7 + 5/11} = \frac{35}{33 + 35} = \frac{35}{68}$.
11. **a:** There are $12$ face cards in a standard deck ($4$ each of J, Q, K), of which $4$ are Kings. Thus $P(\text{King} \mid \text{Face}) = \frac{4}{12} = \frac{1}{3}$.
12. **b:** Here $n = 4$ and $p = q = \frac{1}{2}$. Thus $P(X \ge 3) = \binom{4}{3}\left(\frac{1}{2}\right)^4 + \binom{4}{4}\left(\frac{1}{2}\right)^4 = \frac{4 + 1}{16} = \frac{5}{16}$.
13. **d:** $E(X) = 0 + 0.5 + 0.6 = 1.1$, and $E(X^2) = 0 + 0.5 + 4(0.3) = 1.7$. Thus $\operatorname{Var}(X) = 1.7 - (1.1)^2 = 1.7 - 1.21 = 0.49$.
14. **b:** By the multiplication chain rule without replacement, $P(W_1 \cap W_2 \cap W_3) = \frac{4}{10}\cdot\frac{3}{9}\cdot\frac{2}{8} = \frac{24}{720} = \frac{1}{30}$.
15. **c:** Rearranging $\operatorname{Var}(X) = E(X^2) - [E(X)]^2$ gives $E(X^2) = 4 + 5^2 = 29$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** India plays two matches each with West Indies and Australia. In any match, the probabilities of India getting $0, 1$ and $2$ points are $0.45, 0.05$ and $0.50$, respectively. Assuming that the outcomes are independent, the probability of India getting atleast $7$ points is
a) $0.0875$
b) $\frac{1}{16}$
c) $0.1125$
d) None of these

2. **[AMUEEE 2016]** A certain item is manufactured by machine $M_1$ and $M_2$. It is known that machine $M_1$ turns out twice as many items as machine $M_2$. It is also known that $4\%$ of the items produced by machine $M_1$ and $3\%$ of the items produced by machine $M_2$ are defective. All the items produced are put into one stock pile and then one item is selected at random. The probability that the selected item is defective is equal to
a) $\frac{10}{300}$
b) $\frac{11}{300}$
c) $\frac{10}{200}$
d) $\frac{11}{200}$

3. **[AMUEEE 2016]** If $A$ and $B$ are independent events such that $P(B) = \frac{2}{7}$, $P(A \cup \bar{B}) = 0.8$, then $P(A) =$
a) $0.4$
b) $0.3$
c) $0.2$
d) $0.1$

4. **[AMUEEE 2016]** If $A$ and $B$ are independent events associated to some experiment $E$ such that $P(A^C \cap B) = \frac{2}{15}$ and $P(A \cap B^C) = \frac{1}{6}$, then $P(B)$ is equal to
a) $\frac{1}{6}, \frac{1}{5}$
b) $\frac{1}{6}, \frac{4}{5}$
c) $\frac{4}{5}, \frac{1}{5}$
d) $\frac{4}{5}, \frac{5}{6}$

5. **[AMUEEE 2017]** If $A$ and $B$ are two events associated to some experiment $E$ such that $P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.3$, then $P\left(\frac{A^C}{B^C}\right)$ is equal to
a) $\frac{1}{3}$
b) $\frac{1}{2}$
c) $\frac{2}{3}$
d) $\frac{3}{4}$

6. **[AMUEEE 2018]** If $A_i$ $(i = 1, 2, \dots, n)$ are $n$ independent events, with $P(A_i) = 1 - \frac{1}{2^i}$, then the probability that atleast one of the $n$ events occurs, is
a) $\frac{1}{2^{n(n+1)/2}}$
b) $\frac{1}{2^{(n+1)/2}}$
c) $1 - \frac{1}{2^{n(n+1)/2}}$
d) $1 - \frac{1}{2^{(n+1)/2}}$

7. **[AMUEEE 2018]** A fair coin is tossed $n$ times. Let the random variable $X$ denote the number of times the head occurs. If $P[X = 1]$, $P[X = 2]$ and $P[X = 3]$ are in arithmetic progression (AP), then the number $n$ of independent trials is
a) $7$
b) $10$
c) $12$
d) $14$

8. **[AMUEEE 2019]** Two persons $A$ and $B$ take turns in throwing a pair of dice. The first person to throw $9$ from both dice will be awarded the prize. If $A$ throws first, then the probability that $B$ wins is
a) $\frac{9}{17}$
b) $\frac{8}{17}$
c) $\frac{8}{9}$
d) $\frac{1}{9}$

9. **[AMUEEE 2021]** When a missile is launched from a ship, the probability that it is intercepted is $\frac{1}{3}$ and probability of hitting the target given it is not intercepted is $\frac{3}{4}$. If three missiles are launched independently then the probability all three missiles launched will hit is
a) $\frac{1}{27}$
b) $\frac{1}{8}$
c) $\frac{1}{4}$
d) $\frac{1}{2}$

10. **[AMUEEE 2022]** A person throws two fair dice. He wins Rs. $15$ for throwing a doublet (same number on the two dice), wins Rs. $12$ when the throw results in the sum of $9$, and loses Rs. $6$ for any other outcome on the throw. Then the expected gain/loss (in Rs.) of the person is :
a) $\frac{1}{2}$ gain
b) $\frac{1}{4}$ loss
c) $\frac{1}{2}$ loss
d) $2$ gain

11. **[AMUEEE 2022]** Suppose that it is $9$ to $7$ against a person $A$ who is now $35$ years of age living till he is $65$; and $3$ to $2$ against a person $B$ now $45$ living till he is $75$; the chance, that one at least of these two will be alive $30$ years hence, is :
a) $\frac{53}{80}$
b) $\frac{27}{80}$
c) $\frac{15}{16}$
d) $\frac{14}{27}$

12. **[AMUEEE 2023]** You have a blood test for a certain disease that occurs by chance in $1$ in every $1{,}00{,}000$ people. The test is fairly reliable; if you have the disease, it will correctly say so with probability $0.95$; if you do not have the disease, the test will wrongly say you do with probability $0.005$. If the test says you do have the disease, the probability that this is a correct diagnosis, is :
a) $0.001$
b) $0.002$
c) $0.005$
d) $0.05$

13. **[AMUEEE 2023]** Box A contains $30$ cards numbered $1$ to $30$ and Box B contains $20$ cards numbered $31$ to $50$. A box is selected at random and a card is drawn from it. The number on the card is found to be a non-prime number. The probability that the card was drawn from Box A is :
a) $\frac{2}{3}$
b) $\frac{8}{17}$
c) $\frac{4}{17}$
d) $\frac{2}{5}$

14. **[AMUEEE 2024]** The probabilities of $A, B, C$ solving a problem are $\frac{1}{3}, \frac{2}{7}$ and $\frac{3}{8}$ respectively. If all the three try to solve the problem simultaneously, then the probability that exactly one of them will solve it, will be equal to :
a) $\frac{23}{56}$
b) $\frac{11}{23}$
c) $\frac{7}{23}$
d) $\frac{25}{56}$

15. **[AMUEEE 2024]** An unbiased coin is tossed. If the outcome is a head then a pair of unbiased dice is rolled and the sum of the numbers obtained on them is noted. If the toss of the coin results in tail, then a card from a well-shuffled pack of nine cards numbered $1, 2, 3, \dots, 9$ is randomly picked and the number of the card is noted. The probability that the noted number is either $7$ or $8$ is :
a) $\frac{13}{36}$
b) $\frac{19}{36}$
c) $\frac{19}{72}$
d) $\frac{15}{72}$

16. **[AMUEEE 2024]** A pack of cards has one card missing. Two cards are drawn randomly and are found to be spades. The probability that the missing card is not a spade, is :
a) $\frac{3}{4}$
b) $\frac{52}{867}$
c) $\frac{39}{50}$
d) $\frac{22}{425}$

17. **[AMUEEE 2025]** From a group of $10$ teachers and $5$ students, four member committees are to be formed each of which must contain at least one student. Then the probability for these committees to have more students than teachers is :
a) $\frac{3}{11}$
b) $\frac{1}{11}$
c) $\frac{2}{23}$
d) $\frac{21}{220}$

18. **[AMUEEE 2026]** Four persons independently solve a certain problem correctly with probabilities $\frac{1}{2}, \frac{3}{4}, \frac{1}{4}, \frac{1}{8}$. Then the probability that the problem is solved correctly by at least one of them is :
a) $\frac{235}{256}$
b) $\frac{21}{256}$
c) $\frac{3}{256}$
d) $\frac{253}{256}$

19. **[AMUEEE Pattern Practice]** For a binomial random variable $X \sim B(n, p)$, if the mean is $4$ and the variance is $3$, then $P(X \le 1)$ equals
a) $\frac{3^{15}}{4^{15}}$
b) $\frac{16 \cdot 3^{15}}{4^{16}}$
c) $\frac{19 \cdot 3^{15}}{4^{16}}$
d) $\frac{17 \cdot 3^{15}}{4^{16}}$

20. **[AMUEEE Pattern Practice]** A bag contains $3$ coins: one fair coin, one two-headed coin, and one biased coin that shows heads with probability $\frac{3}{4}$. A coin is selected at random and tossed twice independently, showing heads both times. The probability that it is the two-headed coin is
a) $\frac{16}{29}$
b) $\frac{12}{29}$
c) $\frac{9}{29}$
d) $\frac{4}{9}$

21. **[Practice Question]** Two events $A$ and $B$ satisfy $P(A) = 0.6$, $P(B) = 0.3$, and $P(A \cap B) = 0.2$. Then $P(A \mid B) + P(B \mid A)$ equals
a) $\frac{1}{2}$
b) $1$
c) $\frac{5}{6}$
d) $\frac{4}{3}$

22. **[Practice Question]** If $A$ and $B$ are independent events with $P(A) = p$ and $P(B) = 2p$ ($0 < p < \frac{1}{2}$), and the probability that *exactly one* of them occurs is $\frac{5}{9}$, then the possible values of $p$ are
a) $\frac{1}{3}, \frac{1}{4}$
b) $\frac{2}{5}, \frac{1}{3}$
c) $\frac{5}{12}, \frac{1}{4}$
d) $\frac{1}{3}, \frac{5}{12}$

23. **[Practice Question]** A man is known to speak the truth $3$ out of $4$ times. He throws a fair die and reports that it is a six. The probability that it is actually a six is
a) $\frac{3}{8}$
b) $\frac{3}{4}$
c) $\frac{1}{6}$
d) $\frac{5}{8}$

24. **[Practice Question]** A discrete random variable $X$ takes values $k = 1, 2, 3, \dots$ with probabilities $P(X = k) = \frac{c}{2^k}$. The value of the constant $c$ is
a) $\frac{1}{2}$
b) $2$
c) $1$
d) $\frac{1}{4}$

25. **[Practice Question]** In a binomial distribution $B(n, p)$ with $n = 6$, if $9\,P(X = 4) = P(X = 2)$, then $p$ is
a) $\frac{1}{3}$
b) $\frac{1}{4}$
c) $\frac{1}{2}$
d) $\frac{3}{4}$

26. **[Practice Question]** Three urns contain $(2\text{ white}, 3\text{ black})$, $(3\text{ white}, 2\text{ black})$, and $(4\text{ white}, 1\text{ black})$ balls respectively. One urn is selected at random and a ball drawn from it is white. The probability that it came from the third urn is
a) $\frac{2}{9}$
b) $\frac{1}{3}$
c) $\frac{4}{9}$
d) $\frac{4}{5}$

27. **[Practice Question]** If $A$ and $B$ are independent events with $P(A) = \frac{2}{5}$ and $P(B) = \frac{1}{3}$, then $P(A' \cap B')$ equals
a) $\frac{2}{5}$
b) $\frac{3}{5}$
c) $\frac{2}{15}$
d) $\frac{11}{15}$

28. **[Practice Question]** Two cards are drawn successively without replacement from a standard pack of $52$ cards. The probability that both cards are Kings is
a) $\frac{1}{169}$
b) $\frac{1}{17}$
c) $\frac{4}{663}$
d) $\frac{1}{221}$

29. **[Practice Question]** A random variable $X$ takes values $-1, 0, 1, 2$ with probabilities $0.1, 0.4, 0.3, 0.2$ respectively. Then $E(3X + 2)$ equals
a) $2.6$
b) $3.8$
c) $4.4$
d) $1.8$

30. **[Practice Question]** If $X$ follows a binomial distribution with $n = 15$ and $p = \frac{1}{4}$, then $P(X = r)$ attains its maximum value at
a) $r = 3$ only
b) $r = 4$ only
c) $r = 3$ and $r = 4$
d) $r = 4$ and $r = 5$

31. **[Practice Question]** The probability of a marksman hitting a target in a single shot is $\frac{1}{5}$. The minimum number of independent shots he must fire so that the probability of hitting the target at least once exceeds $\frac{1}{2}$ is
a) $3$
b) $4$
c) $5$
d) $6$

32. **[Practice Question]** In an examination, $70\%$ of students pass in Mathematics, $60\%$ pass in Physics, and $50\%$ pass in both subjects. If a randomly selected student has passed in Physics, the probability that the student also passed in Mathematics is
a) $\frac{5}{7}$
b) $\frac{1}{2}$
c) $\frac{2}{3}$
d) $\frac{5}{6}$

33. **[Practice Question]** A fair coin is tossed $5$ times. The probability of obtaining strictly more heads than tails is
a) $\frac{1}{2}$
b) $\frac{5}{16}$
c) $\frac{11}{32}$
d) $\frac{3}{8}$

34. **[Practice Question]** If a random variable $X$ has variance $\operatorname{Var}(X) = 5$, then $\operatorname{Var}(4 - 2X)$ equals
a) $-20$
b) $10$
c) $20$
d) $24$

35. **[Practice Question]** A bag contains $3$ white and $2$ black balls. Two balls are drawn simultaneously (without replacement) and $X$ denotes the number of white balls drawn. Then $E(X)$ equals
a) $1$
b) $\frac{6}{5}$
c) $\frac{3}{5}$
d) $\frac{4}{5}$

36. **[Practice Question]** If $A$ and $B$ are mutually exclusive events with $P(A) = 0.3$ and $P(B) = 0.4$, then $P(A \mid B)$ is
a) $0$
b) $0.3$
c) $0.4$
d) $0.75$

37. **[Practice Question]** A fair die is rolled twice. Let $A$ be the event that the sum is $7$, and $B$ be the event that the first die shows $4$. Which statement is correct?
a) $A$ and $B$ are dependent, and $P(A \mid B) = \frac{1}{6}$
b) $A$ and $B$ are independent, and $P(A \mid B) = \frac{1}{3}$
c) $A$ and $B$ are mutually exclusive, and $P(A \mid B) = 0$
d) $A$ and $B$ are independent, and $P(A \mid B) = \frac{1}{6}$

38. **[Practice Question]** The probability that a bolt produced by a machine is defective is $0.1$. In a random sample of $4$ independent bolts, the probability that at most $1$ bolt is defective is
a) $0.6561$
b) $0.9185$
c) $0.9477$
d) $0.9963$

39. **[Practice Question]** If $P(A) = 0.5$, $P(B) = 0.6$, and $P(A \cup B) = 0.8$, then $P(A \mid B')$ is
a) $\frac{1}{3}$
b) $\frac{1}{2}$
c) $\frac{2}{5}$
d) $\frac{3}{4}$

40. **[Practice Question]** A box contains $10$ bulbs of which $3$ are defective. Two bulbs are chosen at random without replacement. Given that at least one of the two bulbs is defective, the probability that both are defective is
a) $\frac{1}{8}$
b) $\frac{1}{15}$
c) $\frac{3}{10}$
d) $\frac{1}{7}$

### Answer Key (Unit-End Practice Set)

1. a
2. b
3. b
4. b
5. c
6. c
7. a
8. b
9. b
10. c
11. a
12. b
13. b
14. d
15. c
16. c
17. b
18. a
19. c
20. a
21. b
22. d
23. a
24. c
25. b
26. c
27. a
28. d
29. b
30. c
31. b
32. d
33. a
34. c
35. b
36. a
37. d
38. c
39. b
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **a:** There are $4$ independent matches in total. Getting at least $7$ points happens via either $(2, 2, 2, 2)$ (sum $8$) or three $2$s and one $1$ (sum $7$): $P = (0.50)^4 + \binom{4}{1}(0.50)^3(0.05) = 0.0625 + 0.0250 = 0.0875$.
2. **b:** $P(M_1) = \frac{2}{3}$, $P(M_2) = \frac{1}{3}$. By total probability, $P(D) = \frac{2}{3}(0.04) + \frac{1}{3}(0.03) = \frac{8 + 3}{300} = \frac{11}{300}$.
3. **b:** $P(A \cup \bar{B}) = 1 - P(\bar{A} \cap B) = 1 - [1 - P(A)]P(B) = 0.8$. Thus $[1 - P(A)]\left(\frac{2}{7}\right) = 0.2 \implies 1 - P(A) = 0.7 \implies P(A) = 0.3$.
4. **b:** Let $p = P(A)$, $q = P(B)$. Then $(1 - p)q = \frac{2}{15}$ and $p(1 - q) = \frac{1}{6}$. Subtracting gives $p - q = \frac{1}{6} - \frac{2}{15} = \frac{1}{30}$, so $p = q + \frac{1}{30}$. Substituting yields $\left(\frac{29}{30} - q\right)q = \frac{4}{30} \implies 30q^2 - 29q + 4 = (6q - 1)(5q - 4) = 0$, giving $q = \frac{1}{6}$ or $\frac{4}{5}$. (Corresponding $p = \frac{1}{5}, \frac{5}{6}$, both valid.)
5. **c:** $P(A \cup B) = 0.5 + 0.4 - 0.3 = 0.6$, so $P(A^C \cap B^C) = 1 - 0.6 = 0.4$ and $P(B^C) = 0.6$. Hence $P(A^C \mid B^C) = \frac{0.4}{0.6} = \frac{2}{3}$.
6. **c:** $P(\text{at least one}) = 1 - \prod_{i=1}^n P(A_i') = 1 - \prod_{i=1}^n \frac{1}{2^i} = 1 - \frac{1}{2^{1 + 2 + \dots + n}} = 1 - \frac{1}{2^{n(n+1)/2}}$.
7. **a:** Since $p = q = \frac{1}{2}$, the common factor $\left(\frac{1}{2}\right)^n$ cancels, leaving $2\binom{n}{2} = \binom{n}{1} + \binom{n}{3} \implies n(n - 1) = n + \frac{n(n - 1)(n - 2)}{6}$. Dividing by $n$ and multiplying by $6$ gives $n^2 - 9n + 14 = 0 \implies (n - 7)(n - 2) = 0$. Since $P(X = 3)$ requires $n \ge 3$, $n = 7$.
8. **b:** $p = P(\text{sum } 9) = \frac{4}{36} = \frac{1}{9}$ and $q = \frac{8}{9}$. $B$ wins on roll $2, 4, 6, \dots$: $P(B \text{ wins}) = qp + q^3p + \dots = \frac{qp}{1 - q^2} = \frac{q}{1 + q} = \frac{8/9}{17/9} = \frac{8}{17}$.
9. **b:** Probability a single missile hits $= P(\text{not intercepted}) \cdot P(\text{hits} \mid \text{not intercepted}) = \left(\frac{2}{3}\right)\left(\frac{3}{4}\right) = \frac{1}{2}$. For three independent missiles all hitting: $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$.
10. **c:** Out of $36$ outcomes: $6$ doublets (win $15$), $4$ sums of $9$ (win $12$; no doublet sums to $9$), and $26$ others (lose $6$). Expected value $= \frac{6(15) + 4(12) + 26(-6)}{36} = \frac{90 + 48 - 156}{36} = -\frac{18}{36} = -\frac{1}{2}$, i.e., Rs. $\frac{1}{2}$ loss.
11. **a:** $P(A') = \frac{9}{16}$ and $P(B') = \frac{3}{5}$. Probability at least one is alive $= 1 - P(A')P(B') = 1 - \frac{9}{16}\cdot\frac{3}{5} = 1 - \frac{27}{80} = \frac{53}{80}$.
12. **b:** Let $D$ = disease ($P(D) = 10^{-5}$, $P(D^c) = 0.99999$), $T$ = positive test. By Bayes' theorem, $P(D \mid T) = \frac{10^{-5}(0.95)}{10^{-5}(0.95) + 0.99999(0.005)} = \frac{0.95}{0.95 + 499.995} = \frac{0.95}{500.945} \approx 0.001896 \approx 0.002$.
13. **b:** Primes in $1$–$30$: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$ ($10$ primes), so Box A has $20$ non-primes (including $1$), giving $P(\text{NP} \mid A) = \frac{20}{30} = \frac{2}{3}$. Primes in $31$–$50$: $31, 37, 41, 43, 47$ ($5$ primes), so Box B has $15$ non-primes, giving $P(\text{NP} \mid B) = \frac{15}{20} = \frac{3}{4}$. Equal box priors cancel: $P(A \mid \text{NP}) = \frac{2/3}{2/3 + 3/4} = \frac{8}{8 + 9} = \frac{8}{17}$.
14. **d:** $P(\bar{A}) = \frac{2}{3}$, $P(\bar{B}) = \frac{5}{7}$, $P(\bar{C}) = \frac{5}{8}$. Probability exactly one solves $= \frac{1\cdot 5\cdot 5 + 2\cdot 2\cdot 5 + 2\cdot 5\cdot 3}{3\cdot 7\cdot 8} = \frac{25 + 20 + 30}{168} = \frac{75}{168} = \frac{25}{56}$.
15. **c:** On heads, sum $7$ has $6$ ways and sum $8$ has $5$ ways, so $P(E \mid H) = \frac{11}{36}$. On tails, picking $7$ or $8$ from $1$–$9$ has $P(E \mid T) = \frac{2}{9} = \frac{8}{36}$. By total probability, $P(E) = \frac{1}{2}\left(\frac{11}{36}\right) + \frac{1}{2}\left(\frac{8}{36}\right) = \frac{19}{72}$.
16. **c:** $P(\text{missing spade}) = \frac{1}{4}$ leaves $12$ spades in $51$; $P(\text{missing non-spade}) = \frac{3}{4}$ leaves $13$ spades in $51$. Bayes' theorem (cancelling $\binom{51}{2}$): $P(\text{non-spade} \mid SS) = \frac{\frac{3}{4}(13\cdot 12)}{\frac{1}{4}(12\cdot 11) + \frac{3}{4}(13\cdot 12)} = \frac{39}{11 + 39} = \frac{39}{50}$.
17. **b:** Committees with at least one student $= \binom{15}{4} - \binom{10}{4} = 1365 - 210 = 1155$. More students than teachers means $3\text{S}1\text{T}$ or $4\text{S}0\text{T}$: $\binom{5}{3}\binom{10}{1} + \binom{5}{4}\binom{10}{0} = 100 + 5 = 105$. Thus $P = \frac{105}{1155} = \frac{1}{11}$.
18. **a:** $P(\text{at least one}) = 1 - \left(\frac{1}{2}\right)\left(\frac{1}{4}\right)\left(\frac{3}{4}\right)\left(\frac{7}{8}\right) = 1 - \frac{21}{256} = \frac{235}{256}$.
19. **c:** Mean $np = 4$, variance $npq = 3 \implies q = \frac{3}{4}$, $p = \frac{1}{4}$, and $n = \frac{4}{1/4} = 16$. Then $P(X \le 1) = P(X = 0) + P(X = 1) = \left(\frac{3}{4}\right)^{16} + 16\left(\frac{1}{4}\right)\left(\frac{3}{4}\right)^{15} = \frac{3\cdot 3^{15} + 16\cdot 3^{15}}{4^{16}} = \frac{19\cdot 3^{15}}{4^{16}}$.
20. **a:** Likelihoods of $HH$: fair coin $\frac{1}{4}$, two-headed coin $1$, biased coin $\left(\frac{3}{4}\right)^2 = \frac{9}{16}$. Equal priors cancel: $P(\text{two-headed} \mid HH) = \frac{1}{1/4 + 1 + 9/16} = \frac{16}{4 + 16 + 9} = \frac{16}{29}$.
21. **b:** $P(A \mid B) + P(B \mid A) = \frac{0.2}{0.3} + \frac{0.2}{0.6} = \frac{2}{3} + \frac{1}{3} = 1$.
22. **d:** $p(1 - 2p) + 2p(1 - p) = 3p - 4p^2 = \frac{5}{9} \implies 36p^2 - 27p + 5 = 0 \implies (3p - 1)(12p - 5) = 0$. Hence $p = \frac{1}{3}$ or $\frac{5}{12}$ (both lie in $(0, \frac{1}{2})$).
23. **a:** Let $S$ = actually six ($P = \frac{1}{6}$), $R$ = reports six. $P(R \mid S) = \frac{3}{4}$ and $P(R \mid S') = \frac{1}{4}$ (lies). By Bayes' theorem, $P(S \mid R) = \frac{\frac{1}{6}\cdot\frac{3}{4}}{\frac{1}{6}\cdot\frac{3}{4} + \frac{5}{6}\cdot\frac{1}{4}} = \frac{3}{3 + 5} = \frac{3}{8}$.
24. **c:** $\sum_{k=1}^{\infty} \frac{c}{2^k} = c\cdot\frac{1/2}{1 - 1/2} = c = 1$.
25. **b:** $9\binom{6}{4}p^4 q^2 = \binom{6}{2}p^2 q^4$. Since $\binom{6}{4} = \binom{6}{2} = 15$, cancelling gives $9p^2 = (1 - p)^2 \implies 3p = 1 - p$ (as $p, q > 0$) $\implies p = \frac{1}{4}$.
26. **c:** Equal urn priors cancel: $P(U_3 \mid W) = \frac{4/5}{2/5 + 3/5 + 4/5} = \frac{4}{9}$.
27. **a:** Independence passes to complements: $P(A' \cap B') = P(A')P(B') = \left(\frac{3}{5}\right)\left(\frac{2}{3}\right) = \frac{2}{5}$.
28. **d:** Without replacement: $P(K_1 \cap K_2) = \frac{4}{52}\cdot\frac{3}{51} = \frac{1}{13}\cdot\frac{1}{17} = \frac{1}{221}$.
29. **b:** $E(X) = (-1)(0.1) + 0(0.4) + 1(0.3) + 2(0.2) = 0.6$. Hence $E(3X + 2) = 3(0.6) + 2 = 3.8$.
30. **c:** Compute $(n + 1)p = 16\left(\frac{1}{4}\right) = 4$, which is an **integer**. Therefore $B(15, \frac{1}{4})$ is bimodal at $r = 4 - 1 = 3$ and $r = 4$.
31. **b:** $P(\text{at least one hit}) = 1 - (0.8)^n > 0.5 \iff (0.8)^n < 0.5$. Testing powers: $(0.8)^3 = 0.512 > 0.5$, while $(0.8)^4 = 0.4096 < 0.5$. Minimum $n = 4$.
32. **d:** $P(M \mid P) = \frac{P(M \cap P)}{P(P)} = \frac{0.50}{0.60} = \frac{5}{6}$.
33. **a:** For $n = 5$ (odd), a tie between heads and tails is impossible. By symmetry, $P(H > T) = P(T > H) = \frac{1}{2}$.
34. **c:** $\operatorname{Var}(4 - 2X) = (-2)^2\operatorname{Var}(X) = 4 \times 5 = 20$.
35. **b:** Total pairs $= \binom{5}{2} = 10$. $P(X = 0) = \frac{1}{10}$, $P(X = 1) = \frac{6}{10}$, $P(X = 2) = \frac{3}{10}$. Thus $E(X) = \frac{0 + 6 + 6}{10} = \frac{12}{10} = \frac{6}{5}$.
36. **a:** Mutually exclusive means $A \cap B = \emptyset$, so $P(A \cap B) = 0 \implies P(A \mid B) = \frac{0}{0.4} = 0$.
37. **d:** $P(A) = \frac{6}{36} = \frac{1}{6}$, $P(B) = \frac{6}{36} = \frac{1}{6}$, and $A \cap B = \{(4, 3)\}$ gives $P(A \cap B) = \frac{1}{36} = P(A)P(B)$. Thus $A$ and $B$ are independent and $P(A \mid B) = P(A) = \frac{1}{6}$.
38. **c:** With $n = 4$, $p = 0.1$, $q = 0.9$: $P(X \le 1) = (0.9)^4 + \binom{4}{1}(0.1)(0.9)^3 = 0.6561 + 0.2916 = 0.9477$.
39. **b:** $P(A \cap B) = 0.5 + 0.6 - 0.8 = 0.3$, so $P(A \cap B') = P(A) - P(A \cap B) = 0.2$ and $P(B') = 0.4$. Hence $P(A \mid B') = \frac{0.2}{0.4} = \frac{1}{2}$.
40. **a:** Total pairs $= \binom{10}{2} = 45$. Pairs with at least one defective $= 45 - \binom{7}{2} = 45 - 21 = 24$. Pairs with both defective $= \binom{3}{2} = 3$. Hence $P = \frac{3}{24} = \frac{1}{8}$.
