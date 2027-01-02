# Mathematics Unit 13 Summary — JEE (Main) 2027 Mathematics — Complete 14-Unit Prerequisite Sequence

Subject: Mathematics · Unit 13 (M13) · Estimated Recall: 10 min · Weightage: High (257 PYQs 2019–2026) · Try These: 85 (+10 PYQs)

• Core Concepts & Definitions:
Topic 13.1 — Measures of Central Tendency (Mean, Median, Mode) & Mean Deviation (Ungrouped and Grouped Data)
Suppose two cricket batsmen both have a batting average (mean) of $40$ runs across their last five innings.
**Ungrouped (raw) data:** A plain list of $n$ observations, such as $x_1, x_2, \dots, x_n$.
**Discrete frequency distribution:** Distinct values $x_i$ paired with how many times each appears (frequency $f_i$). Total count is $N = \sum f_i$.

Topic 13.2 — Variance and Standard Deviation (Ungrouped, Grouped, Change of Origin/Scale & Combined Variance)
Mean deviation worked well using absolute value bars $|x_i - \bar{x}|$, yet absolute value bars have sharp corners that make algebra hard (you cannot easily expand or combine $|a - b|$!).
For ungrouped data $x_1, \dots, x_n$ with mean $\bar{x}$, variance is the average of squared deviations:
$$\sigma^2 = \frac{1}{n}\sum_{i=1}^{n} (x_i - \bar{x})^2$$

Topic 13.3 — Probability Basics, Sample Space, Addition Theorem and Complements
When you roll a fair six-sided die, there are $6$ equally likely faces—that complete list of outcomes $\{1, 2, 3, 4, 5, 6\}$ is the **sample space** $S$.
If a random experiment has $n(S)$ equally likely outcomes and event $E$ contains $n(E)$ of them:
$$P(E) = \frac{n(E)}{n(S)}, \qquad 0 \le P(E) \le 1$$

Topic 13.4 — Conditional Probability, Multiplication Theorem and Independence
Suppose you pick a student at random from a school. What is the chance they wear glasses? Say $30\%$. Now someone whispers a clue: *"The student I picked is a girl."* Suddenly you stop looking at the whole school and zoom in **only on the...
When you know $B$ occurred (assuming $P(B) > 0$), $B$ becomes your new denominator, and the favorable part is the overlap $A \cap B$:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{n(A \cap B)}{n(B)}$$

Topic 13.5 — Law of Total Probability, Bayes' Theorem & Random Variable Probability Distribution
Imagine a factory with two machines: Machine A makes $60\%$ of the bolts (with $3\%$ defective), and Machine B makes $40\%$ of the bolts (with $5\%$ defective).
**Partition of a Sample Space:** Events $E_1, E_2, \dots, E_n$ form a **partition** of $S$ if they are pairwise mutually exclusive ($E_i \cap E_j = \emptyset$), exhaustive ($\bigcup E_i = S$), and each $P(E_i) > 0$.
**Law of Total Probability:** For any event $A$:

• Key Formulas & Conditions:
Topic 13.1: $$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$$
Topic 13.1: $$\bar{x} = \frac{\sum f_i x_i}{N} = A + \frac{\sum f_i d_i}{N} = A + h \cdot \frac{\sum f_i u_i}{N}$$
Topic 13.1: where $A$ is assumed mean, $d_i = x_i - A$, and $u_i = \frac{x_i - A}{h}$ (equal class width $h > 0$).
Topic 13.1: Odd $n$: $x_{\frac{n+1}{2}}$
Topic 13.2: $$\sigma^2 = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2 = \frac{1}{n}\sum_{i=1}^{n} x_i^2 - (\bar{x})^2, \qquad \sigma = \sqrt{\sigma^2}$$
Topic 13.2: *(In JEE Main, variance always uses denominator $n$, NOT $n - 1$.)*
Topic 13.2: $$\sigma^2 = \frac{1}{N}\sum f_i(x_i - \bar{x})^2 = \frac{1}{N}\sum f_i x_i^2 - \left(\frac{1}{N}\sum f_i x_i\right)^2$$
Topic 13.2: $$\sigma^2 = h^2\left[\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2\right]$$
Topic 13.3: $P(E) = \dfrac{n(E)}{n(S)}$, valid when outcomes in $S$ are finite and equally likely; always $0 \le P(E) \le 1$.
Topic 13.3: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ (holds for **all** events $A, B$, whether independent or not).
Topic 13.3: $P(A \cap B') = P(A) - P(A \cap B)$ ("$A$ occurs and $B$ does not").
Topic 13.3: $P(\text{at least one of } A, B, C) = \sum P(A) - \sum P(A \cap B) + P(A \cap B \cap C)$.

• Common Mistakes / Exam Traps:
Topic 13.1: **Trap 1 (Forgetting to sort before finding median):** Picking the middle number from an unsorted list is the #1 careless error. Always sort ascending first!
Topic 13.1: **Trap 2 (Wrong $CF$ in grouped median):** Students often plug the cumulative frequency of the median class itself instead of the class **just before** it. Remember $\frac{N}{2} - CF$ must be $\ge 0$!
Topic 13.2: **Trap 1 (Confusing variance with standard deviation):** Always underline whether the question asks for $\sigma^2$ (variance) or $\sigma$ (SD)!
Topic 13.2: **Trap 2 (Writing $\text{Var}(ax + b) = a\text{Var}(x) + b$):** Completely wrong! Variance **ignores $+b$** and multiplies by **$a^2$** (not $a$ and not $|a|$!).
Topic 13.3: **Counting $A \cap B$ twice:** Adding $P(A) + P(B)$ without subtracting $P(A \cap B)$ when events overlap.
Topic 13.3: **Confusing "exactly one" with "at least one":** "At least one" subtracts $P(A \cap B)$ **once**; "exactly one" subtracts $2P(A \cap B)$!
Topic 13.4: **Confusing $P(A \mid B)$ with $P(B \mid A)$:** $P(\text{Rain} \mid \text{Cloudy})$ is NOT $P(\text{Cloudy} \mid \text{Rain})$! Always check which event is after the vertical bar `|`.
Topic 13.4: **Confusing mutually exclusive with independent:** Disjoint events are maximally **dependent** (if $A$ occurs, $B$ definitely cannot).

• Quick Shortcuts:
Topic 13.1: If $n = 2m$ (even): $\text{MD}(\text{median}) = \frac{m}{2}|d| = \frac{n}{4}|d|$! Check for $\{1, 2, 3, 4\}$ ($n=4, d=1$): median $= 2.5$, deviations $= 1.5, 0.5, 0.5, 1.5$, mean $= 4/4 = 1 = \frac{4}{4}(1)$! Check for...
Topic 13.1: If $n = 2m + 1$ (odd): $\text{MD}(\text{median}) = \frac{m(m + 1)}{2m + 1}|d| = \frac{n^2 - 1}{4n}|d|$!
Topic 13.2: **Variance of any AP in 2 seconds:** Count the terms $n$, spot the common difference $d$, and plug into $\frac{n^2 - 1}{12}d^2$! (Example: $1, 3, 5, 7, 9$ has $n = 5, d = 2 \implies \sigma^2 = \frac{24}{12}(4) = 8$.)
Topic 13.2: **Centered shift trick for unknown pairs $(x, y)$:** When given mean $\bar{x}$ and variance $\sigma^2$ with two unknowns $x, y$, work with $u = x - \bar{x}$ and $v = y - \bar{x}$!
Topic 13.3: **Element-by-element choice trick for subsets:** Whenever picking subsets $(A, B)$ of an $n$-element set with a constraint (like $A \cap B = \emptyset$ or $A \subseteq B$), count how many states each element can be in...
Topic 13.3: **Two-dice sum frequencies (memorize the pyramid!):** Sum $2,3,4,5,6,7,8,9,10,11,12$ has counts $1,2,3,4,5,6,5,4,3,2,1$ (out of $36$).
Topic 13.4: **Two-ball draw symmetry:** Given $4$W, $6$B drawn without replacement, $P(B_1 \mid B_2) = P(B_2 \mid B_1) = \dfrac{5}{9}$ instantly (by order symmetry)!
Topic 13.4: **Quadratic root shortcut for $P(A\mid B)$ and $P(B\mid A)$:** Remember their **product** is $\dfrac{P(A\cap B)^2}{P(A)P(B)}$ and their **sum** is $P(A\cap B)\dfrac{P(A)+P(B)}{P(A)P(B)}$ — find $P(A)P(B)$ first, then...

• Key Diagrams / Takeaways:
Diagram 13.1 — Measures of Central Tendency (Mean, Median, Mode) & Mean Deviation (Ungrouped and Grouped Data)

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

Diagram 13.2 — Variance and Standard Deviation (Ungrouped, Grouped, Change of Origin/Scale & Combined Variance)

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

Diagram 13.3 — Probability Basics, Sample Space, Addition Theorem and Complements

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

Diagram 13.4 — Conditional Probability, Multiplication Theorem and Independence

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

Diagram 13.5 — Law of Total Probability, Bayes' Theorem & Random Variable Probability Distribution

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

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 10 min.
