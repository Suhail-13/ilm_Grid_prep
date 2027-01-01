# Unit 05: Mathematical Reasoning and Probability (Class 11)

> **AMUEEE B.Tech 2027 Prep Note:** This unit covers **Mathematical Reasoning** (retained in the AMUEEE B.Tech syllabus even though it was trimmed from rationalized NCERT Class 11) and **Class 11 Axiomatic Probability**. Both topics deliver fast, high-accuracy marks because questions rely on exact rules—truth-value flips, contrapositives, De Morgan's laws, complements, and counting with permutations and combinations.

## Complete List of AMUEEE Topics

- **Topic 5.1: Mathematical Reasoning** — Acceptable mathematical statements, negations, compound statements, connectives (`and`, `or`, `and/or`, `if...then` / implies, `only if` / implied by, `if and only if` / iff, quantifiers `for all` and `there exists`), validating statements, proof by contradiction, converse, inverse, and contrapositive.
- **Topic 5.2: Probability** — Random experiments, outcomes, sample spaces, events (`not`, `and`, `or`), mutually exclusive events, exhaustive events, equally likely outcomes, axiomatic approach to probability, addition rule, complementary events, and counting-based probability.

---

## Topic 5.1: Mathematical Reasoning

### Concept Explanation

#### Everyday Intuition

Imagine reading two sticky notes on your desk:

- Note 1: *"Water boils at $100^\circ\text{C}$ at sea level."* You can label this clearly **True (T)** (or check if it is False).
- Note 2: *"Did you finish your homework?"* or *"Math is awesome!"* You cannot label a question, command, or personal opinion universally True or False.

**Mathematical reasoning** is simply the exact grammar of truth. Instead of arguing in long paragraphs, we turn sentences into clean switches—$p$, $q$, $r$—each holding only two possible values: **T (True)** or **F (False)**, never both and never neither. Then we wire these switches together using **logical connectives** (`AND`, `OR`, `IF...THEN`, `IFF`) just like simple series/parallel electric switches you saw in Class 10 science!

#### Step-by-Step Concept Mechanism

1. **Statements (Propositions):** A declaratively phrased sentence is mathematically *acceptable* (a **statement**) only if it is definitely True or definitely False—never ambiguous. Open sentences like "$x + 2 = 5$" are **not** statements until $x$ is specified (or bound by a quantifier like *"there exists $x \in \mathbb{R}$"*).
2. **Negation ($\sim p$ or $\neg p$):** Flips the truth value: if $p$ is **T**, $\sim p$ is **F**; if $p$ is **F**, $\sim p$ is **T**.
3. **Compound Connectives (Truth Rules Without Ambiguity):**
   - **Conjunction — AND ($p \land q$):** True **only when both** $p$ and $q$ are True (series switch).
   - **Disjunction — OR ($p \lor q$):** In mathematics, "or" defaults to **inclusive OR** (*and/or*): False **only when both** $p$ and $q$ are False (parallel switch). (*Exclusive OR* means "one or the other, not both" and is flagged by context.)
   - **Conditional / Implication — IF $p$, THEN $q$ ($p \to q$ or $p \Rightarrow q$):**
     - Synonyms tested heavily in AMUEEE: *"$p$ implies $q$"*, *"$p$ only if $q$"*, *"$p$ is sufficient for $q$"*, *"$q$ is necessary for $p$"*, *"$q$ if $p$"*, *"$q$ is implied by $p$"*.
     - **Single False case:** $p \to q$ is **False ONLY when $p$ is T and $q$ is F** (a broken promise!). If the promise condition $p$ is already F, the implication is vacuously **True**.
   - **Biconditional — IF AND ONLY IF ($p \leftrightarrow q$ or $p \Leftrightarrow q$):**
     - True **when $p$ and $q$ have the SAME truth value** (both T or both F). It equals $(p \to q) \land (q \to p)$.
4. **Quantifiers:**
   - **Universal quantifier ($\forall$):** *"For all"*, *"For every"*, *"Each"*. Its negation becomes *"There exists at least one... such that NOT..."*.
   - **Existential quantifier ($\exists$):** *"There exists"*, *"Some"*, *"At least one"*. Its negation becomes *"For all... NOT..."*.
5. **Derived Implications from $p \to q$:**
   - **Converse:** Swap hypothesis and conclusion $\longrightarrow$ $q \to p$.
   - **Inverse:** Negate both without swapping $\longrightarrow$ $\sim p \to \sim q$.
   - **Contrapositive:** Swap **AND** negate both $\longrightarrow$ $\sim q \to \sim p$.
   - **Golden Equivalence:** An implication is *always* logically equivalent to its **contrapositive** ($p \to q \equiv \sim q \to \sim p$). Its converse and inverse are equivalent to *each other* ($q \to p \equiv \sim p \to \sim q$), NOT to the original statement!
6. **Validating Statements:**
   - **Direct method:** Assume $p$ is True and deduce $q$ is True.
   - **Contrapositive method:** Assume $\sim q$ is True and deduce $\sim p$ is True.
   - **Proof by contradiction:** To prove $p$, assume $\sim p$ is True and derive an impossible conflict (like $1 = 0$ or a fraction not in lowest terms).
   - **Disproof by counterexample:** To prove a *"for all"* statement false, produce **just one** example where $p$ is True and $q$ is False.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 355" width="100%">
  <defs>
    <marker id="u05t1-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="u05t1-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/>
    </marker>
    <marker id="u05t1-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="2" y="2" width="816" height="351" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Implication Equivalence Square &amp; Truth-Value Matrix</text>

  <!-- Left panel: Equivalence square -->
  <rect x="20" y="45" width="375" height="290" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="207" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#334155">Derived Statements from p &#8594; q</text>

  <!-- Top-left: Original -->
  <rect x="42" y="92" width="132" height="58" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <text x="108" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#1e3a8a">ORIGINAL</text>
  <text x="108" y="136" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#1e40af">p &#8594; q</text>

  <!-- Top-right: Converse -->
  <rect x="241" y="92" width="132" height="58" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
  <text x="307" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#92400e">CONVERSE</text>
  <text x="307" y="136" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#b45309">q &#8594; p</text>

  <!-- Bottom-left: Inverse -->
  <rect x="42" y="238" width="132" height="58" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
  <text x="108" y="260" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#92400e">INVERSE</text>
  <text x="108" y="282" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#b45309">~p &#8594; ~q</text>

  <!-- Bottom-right: Contrapositive -->
  <rect x="241" y="238" width="132" height="58" rx="8" fill="#d1fae5" stroke="#047857" stroke-width="2"/>
  <text x="307" y="260" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#065f46">CONTRAPOSITIVE</text>
  <text x="307" y="282" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#047857">~q &#8594; ~p</text>

  <!-- Horizontal / Vertical transform labels -->
  <line x1="176" y1="121" x2="239" y2="121" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#u05t1-arrow-blue)"/>
  <text x="207" y="113" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#1e3a8a">swap</text>

  <line x1="108" y1="152" x2="108" y2="236" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#u05t1-arrow-blue)"/>
  <text x="72" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#1e3a8a">negate both</text>

  <!-- Diagonal equivalences -->
  <line x1="168" y1="152" x2="248" y2="236" stroke="#047857" stroke-width="2.2" stroke-dasharray="6,3" marker-start="url(#u05t1-arrow-green)" marker-end="url(#u05t1-arrow-green)"/>
  <line x1="248" y1="152" x2="168" y2="236" stroke="#b45309" stroke-width="2" stroke-dasharray="5,4" marker-start="url(#u05t1-arrow-amber)" marker-end="url(#u05t1-arrow-amber)"/>

  <rect x="172" y="182" width="72" height="22" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="208" y="197" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#0f172a">&#8801; diagonals</text>

  <text x="207" y="319" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#047857">Green pair: p &#8594; q &#8801; ~q &#8594; ~p</text>
  <text x="207" y="331" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#b45309">Amber pair: q &#8594; p &#8801; ~p &#8594; ~q</text>

  <!-- Right panel: Visual Truth-Value Matrix SVG -->
  <rect x="412" y="45" width="388" height="290" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="606" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#334155">Truth-Value Matrix for Connectives</text>

  <!-- Header row -->
  <rect x="428" y="84" width="356" height="32" rx="4" fill="#1e293b"/>
  <text x="453" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">p</text>
  <text x="493" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">q</text>
  <text x="539" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">~p</text>
  <text x="592" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">p&#8743;q</text>
  <text x="647" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">p&#8744;q</text>
  <text x="703" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">p&#8594;q</text>
  <text x="757" y="105" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff">p&#8596;q</text>

  <!-- Row 1: T T -->
  <rect x="428" y="118" width="356" height="34" fill="#f1f5f9"/>
  <text x="453" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">T</text>
  <text x="493" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">T</text>
  <text x="539" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">F</text>
  <text x="592" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>
  <text x="647" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>
  <text x="703" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>
  <text x="757" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>

  <!-- Row 2: T F -->
  <rect x="428" y="152" width="356" height="34" fill="#fff1f2"/>
  <text x="453" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">T</text>
  <text x="493" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">F</text>
  <text x="539" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">F</text>
  <text x="592" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">F</text>
  <text x="647" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>
  <rect x="683" y="157" width="40" height="24" rx="4" fill="#fecaca" stroke="#dc2626"/>
  <text x="703" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#b91c1c">F</text>
  <text x="757" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">F</text>

  <!-- Row 3: F T -->
  <rect x="428" y="186" width="356" height="34" fill="#f1f5f9"/>
  <text x="453" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">F</text>
  <text x="493" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">T</text>
  <text x="539" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>
  <text x="592" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">F</text>
  <text x="647" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>
  <text x="703" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>
  <text x="757" y="208" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">F</text>

  <!-- Row 4: F F -->
  <rect x="428" y="220" width="356" height="34" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.6"/>
  <text x="453" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">F</text>
  <text x="493" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">F</text>
  <text x="539" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>
  <text x="592" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">F</text>
  <text x="647" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">F</text>
  <text x="703" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>
  <text x="757" y="242" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#059669">T</text>

  <!-- Callout notes -->
  <rect x="428" y="266" width="356" height="58" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="440" y="285" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1e40af">Key Memory Triggers:</text>
  <text x="440" y="301" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">&#8226; p&#8594;q is FALSE only in the boxed row (T &#8594; F).</text>
  <text x="440" y="316" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">&#8226; p&#8596;q is TRUE iff p and q match (TT or FF).</text>
</svg>

#### Formulas, Symbols & Conditions

- **Double negation:** $\sim(\sim p) \equiv p$
- **De Morgan's Laws:**
  - $\sim(p \land q) \equiv (\sim p) \lor (\sim q)$
  - $\sim(p \lor q) \equiv (\sim p) \land (\sim q)$
- **Implication Rewrite & Negation (CRITICAL):**
  - $p \to q \equiv (\sim p) \lor q$
  - $\sim(p \to q) \equiv p \land (\sim q)$  *(Notice: the negation of an "if-then" is NOT another "if-then"!)*
- **Contrapositive Law:** $p \to q \equiv (\sim q) \to (\sim p)$
- **Converse vs. Inverse:** $q \to p \equiv (\sim p) \to (\sim q)$
- **Biconditional Laws:**
  - $p \leftrightarrow q \equiv (p \to q) \land (q \to p) \equiv (p \land q) \lor (\sim p \land \sim q)$
  - $\sim(p \leftrightarrow q) \equiv (p \leftrightarrow \sim q) \equiv (\sim p \leftrightarrow q) \equiv (p \land \sim q) \lor (\sim p \land q)$
  - $\sim(p \leftrightarrow \sim q) \equiv (p \leftrightarrow q)$
- **Distributive Laws:**
  - $p \land (q \lor r) \equiv (p \land q) \lor (p \land r)$
  - $p \lor (q \land r) \equiv (p \lor q) \land (p \lor r)$
- **Tautology ($t$) vs. Contradiction / Fallacy ($c$):**
  - $p \lor (\sim p) \equiv t$ (always True)
  - $p \land (\sim p) \equiv c$ (always False)
- **Quantifier Negations:**
  - $\sim(\forall x,\, P(x)) \equiv \exists x,\, \sim P(x)$
  - $\sim(\exists x,\, P(x)) \equiv \forall x,\, \sim P(x)$

#### Common Mistakes & Traps

1. **Confusing Inverse with Contrapositive:** Writing $\sim p \to \sim q$ when asked for the *contrapositive*. Remember: *contrapositive* does **two** things—swap **and** negate ($\sim q \to \sim p$).
2. **Negating an Implication Wrongly:** Saying the negation of "If it rains, I carry an umbrella" is "If it does not rain, I do not carry an umbrella." That is the *inverse*! The true negation is: **"It rains AND I do not carry an umbrella"** ($p \land \sim q$).
3. **Over-negating "All" into "None":** The negation of *"All students passed"* is **not** *"No student passed"*; it is *"At least one student did not pass"* (i.e. *"Some students failed"*).
4. **Mixing up "only if" direction:** *"$p$ only if $q$"* means $p \to q$ (NOT $q \to p$). For example, *"You pass only if you score 33%"* means `Pass → Score ≥ 33%`.
5. **Treating an Open Sentence as a Statement:** "$x^2 - 4 = 0$" is *not* a statement because its truth depends on $x$. "$x^2 - 4 = 0$ has two real roots" *is* a statement.

#### AMUEEE Speed Shortcuts

- **Instant Contrapositive Rule:** Underline clause 1 ($p$) and clause 2 ($q$). Write *"If NOT [clause 2], then NOT [clause 1]."* Never pause to build a truth table.
- **Double-Flip Shortcut for $\leftrightarrow$:** Treat $\sim$ as a minus sign ($-1$) on biconditionals! $\sim(p \leftrightarrow \sim q)$ has two minus signs that cancel, leaving $p \leftrightarrow q$.
- **One-Row Check for Implication Negation:** Test all options against the unique breaking row ($p = T, q = F$). The true formula $\sim(p \to q)$ must evaluate to **T** only on row `(T, F)` and **F** on the other three rows.
- **Tautology Shortcut:** Plug $p = T, q = F$ and $p = F, q = T$ first—most false options die in 3 seconds!

---

### Solved Examples

#### Example 1 (Basic)
Identify which of the following sentences is a mathematically acceptable statement, and state its truth value: (i) *Every square is a rectangle.* (ii) *$x + 5 = 9$.* (iii) *Please submit your notebook.*

**Solution:**
- (i) *"Every square is a rectangle"* is a declarative sentence that is unambiguously **True** (all squares have four right angles). Hence it is a **statement** (truth value: **T**).
- (ii) *"$x + 5 = 9$"* depends on the unknown value of $x$ (True for $x=4$, False for $x=2$). Hence it is an open sentence, **not** a statement.
- (iii) *"Please submit your notebook"* is an imperative request/command, so it is **not** a statement.

#### Example 2 (Intermediate)
Write the negation of the statement: *"There exists a natural number $n$ such that $n^2 = n$."* Also state the truth value of both the original statement and its negation.

**Solution:**
- Let $P(n)$: $n^2 = n$ on $\mathbb{N}$. Original statement: $\exists n \in \mathbb{N},\, n^2 = n$.
- Replace $\exists$ with $\forall$ and negate $P(n)$:
  $$\forall n \in \mathbb{N},\, n^2 \ne n$$
  In words: *"For every natural number $n$, $n^2 \ne n$."*
- Truth values: Since $n = 1 \in \mathbb{N}$ gives $1^2 = 1$, the original statement is **True (T)**, so its negation is **False (F)**.

#### Example 3 (Intermediate)
Write the **converse**, **inverse**, and **contrapositive** of: *"If a number is a multiple of $9$, then it is a multiple of $3$."* Identify which pairs are logically equivalent.

**Solution:**
- Let $p$: a number is a multiple of $9$. Let $q$: a number is a multiple of $3$. Original: $p \to q$ (True).
- **Converse ($q \to p$):** *"If a number is a multiple of $3$, then it is a multiple of $9$."* (False; counterexample: $6$.)
- **Inverse ($\sim p \to \sim q$):** *"If a number is not a multiple of $9$, then it is not a multiple of $3$."* (False; counterexample: $6$.)
- **Contrapositive ($\sim q \to \sim p$):** *"If a number is not a multiple of $3$, then it is not a multiple of $9$."* (True.)
- Logically equivalent pairs: **Original $\equiv$ Contrapositive**, and **Converse $\equiv$ Inverse**.

#### Example 4 (Advanced)
Simplify the compound statement $\sim[p \lor (\sim p \land q)]$ using logical laws (no truth table needed).

**Solution:**
- Apply De Morgan's Law to the outer negation:
  $$\sim[p \lor (\sim p \land q)] \equiv (\sim p) \land \sim(\sim p \land q)$$
- Apply De Morgan's Law again inside:
  $$\equiv (\sim p) \land (p \lor \sim q)$$
- Distribute $(\sim p) \land$ over the bracket:
  $$\equiv (\sim p \land p) \lor (\sim p \land \sim q)$$
- Since $\sim p \land p \equiv c$ (contradiction), we get:
  $$\equiv c \lor (\sim p \land \sim q) \equiv \sim p \land \sim q \equiv \sim(p \lor q)$$
- Quick check: If $p = F, q = F$, original $= \sim[F \lor F] = T$ and $\sim p \land \sim q = T$. All other rows yield $F$.

#### Example 5 (AMUEEE Entrance Level)
Check whether the compound statement $S \equiv [(p \to q) \land (q \to r)] \to (p \to r)$ is a tautology, a contradiction, or neither, and name the reasoning principle it represents.

**Solution:**
- Try to make $S$ **False**. An implication $A \to B$ is False *only* when $A = T$ and $B = F$.
- Setting $B \equiv (p \to r) = F$ forces **$p = T$** and **$r = F$**.
- Now check the two cases for $q$ inside $A \equiv (p \to q) \land (q \to r)$:
  - If $q = T$: $q \to r$ becomes $T \to F = F$, so $A = F$.
  - If $q = F$: $p \to q$ becomes $T \to F = F$, so $A = F$.
- Therefore $A$ can **never** be True when $B$ is False. So $S$ is **never False**—it is a **tautology**!
- This famous rule is the **Law of Hypothetical Syllogism** (transitivity of implication).

---

### "Try These" (15 Questions — 5 AMUEEE PYQs & 10 Practice)

1. **[AMUEEE 2016]** Consider the following propositions:
   $p$: I take medicine
   $q$: I can sleep
   Then, the compound statement $\sim p \to \sim q$ means:
   a) If I do not take medicine, then I cannot sleep
   b) I take medicine if I can sleep
   c) If I do not take medicine, then I can sleep
   d) I take medicine iff I can sleep

2. **[AMUEEE 2020]** $\sim(p \Leftrightarrow \sim q)$ is equivalent to:
   a) $p \Leftrightarrow \sim q$
   b) $p \Rightarrow q$
   c) $p \Leftrightarrow q$
   d) None of these

3. **[AMUEEE 2021]** The contrapositive of the statement "If you go to work then you will earn money" (where $p$: you go to work, $q$: you will earn money) is:
   a) $q \to \sim p$
   b) $\sim q \to \sim p$
   c) $p \to \sim q$
   d) $\sim q \to p$

4. **[AMUEEE 2022]** Which of the following is the contrapositive of "If two triangles are identical, then these are similar"?
   a) If two triangles are not similar, then they are not identical.
   b) If two triangles are not identical, then these are not similar.
   c) If two triangles are not identical, then these are similar.
   d) If two triangles are not similar, then these are identical.

5. **[AMUEEE Pattern Practice]** The negation of the statement *"All prime numbers are odd"* is:
   a) No prime number is odd
   b) At least one prime number is not odd
   c) All prime numbers are even
   d) Every odd number is prime

6. **[Practice Question]** Which of the following is **not** a mathematically acceptable statement?
   a) $7$ is a prime number.
   b) Every equilateral triangle has equal angles.
   c) Close the window immediately.
   d) There are $30$ days in February of a non-leap year.

7. **[Practice Question]** The negation of the compound statement $p \land (\sim q)$ is logically equivalent to:
   a) $\sim p \lor q$
   b) $\sim p \land q$
   c) $p \lor (\sim q)$
   d) $\sim p \lor (\sim q)$

8. **[Practice Question]** The negation of *"If it rains, then the match is cancelled"* is:
   a) If it does not rain, then the match is not cancelled.
   b) If the match is cancelled, then it rains.
   c) It does not rain or the match is cancelled.
   d) It rains and the match is not cancelled.

9. **[Practice Question]** The converse of *"If a number $n$ is divisible by $6$, then $n$ is divisible by $3$"* is:
   a) If $n$ is not divisible by $3$, then $n$ is not divisible by $6$.
   b) If $n$ is divisible by $3$, then $n$ is divisible by $6$.
   c) If $n$ is not divisible by $6$, then $n$ is not divisible by $3$.
   d) $n$ is divisible by $6$ iff $n$ is divisible by $3$.

10. **[Practice Question]** The inverse of *"If $x = 2$, then $x^2 = 4$"* is:
    a) If $x^2 = 4$, then $x = 2$.
    b) If $x^2 \ne 4$, then $x \ne 2$.
    c) If $x \ne 2$, then $x^2 \ne 4$.
    d) $x = 2$ and $x^2 \ne 4$.

11. **[Practice Question]** The contrapositive of the implication $(\sim p) \to q$ is:
    a) $(\sim q) \to p$
    b) $p \to (\sim q)$
    c) $q \to (\sim p)$
    d) $(\sim q) \to (\sim p)$

12. **[Practice Question]** The compound statement $p \to (p \lor q)$ is always a:
    a) Contradiction
    b) Tautology
    c) Neither tautology nor contradiction
    d) Equivalent to $q$

13. **[Practice Question]** If $p$ is True and $q$ is False, which of the following compound statements is **True**?
    a) $p \land q$
    b) $p \to q$
    c) $p \leftrightarrow q$
    d) $q \to p$

14. **[Practice Question]** The negation of *"There exists a real number $x$ such that $x^2 < 0$"* is:
    a) For all real numbers $x$, $x^2 < 0$.
    b) There exists a real number $x$ such that $x^2 \ge 0$.
    c) For all real numbers $x$, $x^2 \ge 0$.
    d) No real number satisfies $x^2 = 0$.

15. **[Practice Question]** Which logical connective makes a compound statement of $p$ and $q$ **False ONLY** when $p$ is True and $q$ is False?
    a) $\land$ (and)
    b) $\to$ (if-then)
    c) $\lor$ (or)
    d) $\leftrightarrow$ (if and only if)

#### Answer Key (Topic 5.1)
1. a
2. c
3. b
4. a
5. b
6. c
7. a
8. d
9. b
10. c
11. a
12. b
13. d
14. c
15. b

#### Step-by-Step Solutions (Topic 5.1)
1. **a:** $\sim p$ means "I do not take medicine", $\sim q$ means "I cannot sleep", and $\to$ reads "If ..., then ...". Combining gives "If I do not take medicine, then I cannot sleep."
2. **c:** Two negations in a biconditional cancel out: $\sim(p \Leftrightarrow \sim q) \equiv p \Leftrightarrow \sim(\sim q) \equiv p \Leftrightarrow q$. (Verify: when $p = q = T$, $p \Leftrightarrow \sim q$ is $F$, so its negation is $T$.)
3. **b:** The contrapositive of $p \to q$ is obtained by swapping and negating both components, giving $\sim q \to \sim p$.
4. **a:** Let $p$: two triangles are identical, $q$: they are similar. Contrapositive $\sim q \to \sim p$ reads: "If two triangles are not similar, then they are not identical."
5. **b:** The negation of a universal statement $\forall x,\, P(x)$ is $\exists x,\, \sim P(x)$. Hence "At least one prime number is not odd" (and indeed $2$ is a counterexample, making option (b) true).
6. **c:** "Close the window immediately" is a command/imperative sentence and cannot be classified as True or False.
7. **a:** By De Morgan's law, $\sim(p \land \sim q) \equiv (\sim p) \lor \sim(\sim q) \equiv \sim p \lor q$.
8. **d:** Since $\sim(p \to q) \equiv p \land (\sim q)$, the negation is "It rains and the match is not cancelled."
9. **b:** The converse swaps hypothesis and conclusion ($q \to p$): "If $n$ is divisible by $3$, then $n$ is divisible by $6$."
10. **c:** The inverse negates both components without swapping ($\sim p \to \sim q$): "If $x \ne 2$, then $x^2 \ne 4$."
11. **a:** Swap and negate both sides of $(\sim p) \to q$: $(\sim q) \to \sim(\sim p) \equiv (\sim q) \to p$.
12. **b:** Rewrite $p \to (p \lor q) \equiv (\sim p) \lor (p \lor q) \equiv (\sim p \lor p) \lor q \equiv t \lor q \equiv t$, which is always True (tautology).
13. **d:** For $p = T, q = F$: $p \land q = F$, $p \to q = F$, $p \leftrightarrow q = F$, whereas $q \to p$ is $F \to T = T$.
14. **c:** Negating $\exists x \in \mathbb{R},\, x^2 < 0$ converts $\exists$ to $\forall$ and flips $< 0$ to $\ge 0$: "For all real numbers $x$, $x^2 \ge 0$."
15. **b:** The conditional $p \to q$ is False exclusively when $p$ is True and $q$ is False.

---

## Topic 5.2: Probability

### Concept Explanation

#### Everyday Intuition

Suppose you drop a standard six-sided die on the table. Before it stops, you cannot predict the exact top face, yet you know the complete menu of possible faces: $\{1, 2, 3, 4, 5, 6\}$. That menu is the **sample space** $S$.

Think of probability like painting a $1\text{-litre}$ wall:
- Every individual outcome gets some non-negative share of paint (never negative!).
- Together, *all* outcomes in the sample space use up **exactly $1$** whole unit of paint ($P(S) = 1$).
- If two events cannot happen at the same time (like rolling a `2` and rolling a `5` on one roll), their combined area is simply the **sum** of their areas. If they *do* overlap (like rolling an *even* number and rolling a *prime* number, which share `2`), you subtract the double-painted overlap once!

#### Step-by-Step Concept Mechanism

1. **Random Experiment & Sample Space ($S$):** An action whose exact outcome cannot be predicted in advance, even when repeated identically (e.g., tossing coins, rolling dice, drawing cards). Each possible result is a **sample point** $\omega$, and the set of all possible results is $S$.
2. **Events (Subsets of $S$):** Any subset $E \subseteq S$ is an **event**:
   - **Impossible event:** $\emptyset$ ($P(\emptyset) = 0$).
   - **Sure event:** $S$ ($P(S) = 1$).
   - **Simple (elementary) event:** A singleton $\{\omega\}$. **Compound event:** More than one outcome.
3. **Algebra of Events (Set Language $\leftrightarrow$ English):**
   - **Event "not $A$" ($A'$ or $A^c$ or $\overline{A}$):** $S - A$.
   - **Event "$A$ and $B$" ($A \cap B$):** Both happen simultaneously.
   - **Event "$A$ or $B$" ($A \cup B$):** At least one of $A, B$ happens.
   - **Event "$A$ but not $B$" ($A - B$):** $A \cap B'$ ("$A$ only").
   - **Neither $A$ nor $B$:** $A' \cap B' = (A \cup B)'$ (De Morgan's Law).
4. **Mutually Exclusive vs. Exhaustive Events:**
   - **Mutually exclusive (disjoint):** $A \cap B = \emptyset$ (they cannot occur together; e.g., head and tail on a single toss).
   - **Exhaustive:** $E_1 \cup E_2 \cup \dots \cup E_k = S$ (at least one of them *must* happen).
   - **Partition (mutually exclusive AND exhaustive):** No overlap, and they cover all of $S$, so $\sum P(E_i) = 1$.
5. **Kolmogorov's Axiomatic Definition of Probability:** For a finite sample space $S = \{\omega_1, \dots, \omega_n\}$, a function $P$ assigns a probability to each outcome such that:
   - **Axiom 1:** $0 \le P(\omega_i) \le 1$ for every $\omega_i \in S$.
   - **Axiom 2:** $\sum_{i=1}^n P(\omega_i) = P(S) = 1$.
   - **Axiom 3:** If $E_1 \cap E_2 = \emptyset$, then $P(E_1 \cup E_2) = P(E_1) + P(E_2)$.
6. **Equally Likely Outcomes (Classical Formula):** When every outcome in a finite $S$ has the same chance $1/|S|$,
   $$P(E) = \frac{n(E)}{n(S)} = \frac{\text{Number of favourable outcomes}}{\text{Total number of equally likely outcomes}}$$
7. **Odds in Favour & Odds Against:** If favourable outcomes = $m$ and unfavourable = $k$:
   - Odds in favour $= m : k \implies P(E) = \dfrac{m}{m + k}$.
   - Odds against $= k : m \implies P(E) = \dfrac{m}{m + k}$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 315" width="100%">
  <defs>
    <clipPath id="u05t2-clip-E">
      <circle cx="170" cy="168" r="76"/>
    </clipPath>
  </defs>
  <rect x="2" y="2" width="816" height="311" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Sample Space Venn Diagrams: Overlap vs. Partition</text>

  <!-- Left panel: General events E and F -->
  <rect x="22" y="46" width="420" height="248" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
  <text x="38" y="68" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">Sample Space S  (P(S) = 1)</text>
  <text x="355" y="274" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#475569">Neither: (E &#8746; F)'</text>
  <text x="355" y="287" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">= E' &#8745; F' = 1 &#8722; P(E&#8746;F)</text>

  <!-- Circle E -->
  <circle cx="170" cy="168" r="76" fill="#bfdbfe" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="2.2"/>
  <!-- Circle F -->
  <circle cx="268" cy="168" r="76" fill="#fde68a" fill-opacity="0.72" stroke="#b45309" stroke-width="2.2"/>
  <!-- Intersection highlight -->
  <circle cx="268" cy="168" r="76" fill="#86efac" fill-opacity="0.88" stroke="#047857" stroke-width="2" clip-path="url(#u05t2-clip-E)"/>
  <!-- Re-stroke outlines cleanly -->
  <circle cx="170" cy="168" r="76" fill="none" stroke="#1d4ed8" stroke-width="2"/>
  <circle cx="268" cy="168" r="76" fill="none" stroke="#b45309" stroke-width="2"/>

  <!-- Labels inside Venn -->
  <text x="142" y="160" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">E only</text>
  <text x="142" y="177" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1e40af">E &#8745; F'</text>
  <text x="142" y="193" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#1e40af">P(E)&#8722;P(E&#8745;F)</text>

  <text x="219" y="162" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#065f46">E &#8745; F</text>
  <text x="219" y="179" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#065f46">(E and F)</text>

  <text x="296" y="160" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#78350f">F only</text>
  <text x="296" y="177" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#92400e">E' &#8745; F</text>
  <text x="296" y="193" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#92400e">P(F)&#8722;P(E&#8745;F)</text>

  <text x="135" y="111" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1d4ed8">E</text>
  <text x="294" y="111" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#b45309">F</text>
  <text x="219" y="268" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0f172a">P(E &#8746; F) = P(E) + P(F) &#8722; P(E &#8745; F)</text>

  <!-- Right panel: Mutually exclusive and exhaustive partition -->
  <rect x="466" y="46" width="332" height="248" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
  <text x="632" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">Mutually Exclusive &amp; Exhaustive</text>
  <text x="632" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">No overlap (E&#7522; &#8745; E&#11388; = &#8709;), tiles all of S</text>

  <rect x="486" y="102" width="102" height="132" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
  <rect x="588" y="102" width="90" height="132" fill="#d1fae5" stroke="#047857" stroke-width="1.8"/>
  <rect x="678" y="102" width="100" height="132" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>

  <text x="537" y="165" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#1e40af">E&#8321;</text>
  <text x="537" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e3a8a">P(E&#8321;)</text>

  <text x="633" y="165" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#065f46">E&#8322;</text>
  <text x="633" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#065f46">P(E&#8322;)</text>

  <text x="728" y="165" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#92400e">E&#8323;</text>
  <text x="728" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#92400e">P(E&#8323;)</text>

  <text x="632" y="259" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a">E&#8321; &#8746; E&#8322; &#8746; E&#8323; = S</text>
  <text x="632" y="278" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#047857">P(E&#8321;) + P(E&#8322;) + P(E&#8323;) = 1</text>
</svg>

#### Formulas, Symbols & Conditions

- **Bounds:** $0 \le P(E) \le 1$, $P(\emptyset) = 0$, $P(S) = 1$.
- **Complement Rule:** $P(E') = 1 - P(E)$ (use for *"at least one"* problems: $P(\text{at least one}) = 1 - P(\text{none})$).
- **Addition Theorem (2 events):**
  $$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
  If $A, B$ are **mutually exclusive**, $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$.
- **Addition Theorem (3 events):**
  $$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(C \cap A) + P(A \cap B \cap C)$$
- **Difference / "Only $A$" Rule:** $P(A - B) = P(A \cap B') = P(A) - P(A \cap B)$.
- **Exactly One of $A, B$:** $P((A \cap B') \cup (A' \cap B)) = P(A) + P(B) - 2P(A \cap B)$.
- **De Morgan's Laws for Probability:**
  - $P(A' \cap B') = P((A \cup B)') = 1 - P(A \cup B)$ (*neither $A$ nor $B$*)
  - $P(A' \cup B') = P((A \cap B)') = 1 - P(A \cap B)$ (*at least one does not occur*)
- **Mutually Exclusive Inequality:** For any mutually exclusive $E_1, \dots, E_k$, each $0 \le P(E_i) \le 1$ AND $P(E_1) + \dots + P(E_k) \le 1$. (Equality holds iff they are also exhaustive!)
- **Fréchet Bounds:** $\max(0, P(A) + P(B) - 1) \le P(A \cap B) \le \min(P(A), P(B))$.
- **Deck of 52 Playing Cards:** $4$ suits (Spades $\spadesuit$, Clubs $\clubsuit$ — black; Hearts $\heartsuit$, Diamonds $\diamondsuit$ — red), $13$ cards each ($A, 2\text{--}10, J, Q, K$). Total face cards $= 12$ ($4J, 4Q, 4K$).
- **Calendar Fact:** Ordinary year $= 365 = 52 \times 7 + 1$ day ($P(53\text{ Sundays}) = 1/7$). Leap year $= 366 = 52 \times 7 + 2$ consecutive days ($P(53\text{ Sundays}) = 2/7$).

#### Common Mistakes & Traps

1. **Forgetting to Subtract the Overlap:** Adding $P(\text{red}) + P(\text{queen}) = \frac{26}{52} + \frac{4}{52} = \frac{30}{52}$ double-counts the 2 red queens! Always subtract $P(\text{red} \cap \text{queen}) = \frac{2}{52}$.
2. **Assuming Mutually Exclusive Means Exhaustive:** If $E_1, E_2, E_3$ are *only* stated as mutually exclusive, their sum is $\le 1$ (NOT necessarily $= 1$)! Combine $P(E_i) \in [0, 1]$ with $\sum P(E_i) \le 1$.
3. **Mixing Up "Odds Against" and "Odds in Favour":** Odds *against* $E$ being $a:b$ means unfavourable $= a$, favourable $= b$, so $P(E) = \frac{b}{a+b}$ (NOT $\frac{a}{a+b}$).
4. **Assuming Equal Probability for Non-Symmetric Sums:** Rolling two dice has $36$ equally likely *ordered pairs* $(i, j)$, NOT $11$ equally likely sums ($2$ through $12$). For example, sum $7$ has $6$ pairs, while sum $2$ has only $1$.
5. **Forgetting Both Extremes in "At Least One H and At Least One T":** The complement excludes **two** cases (all heads *and* all tails), not just one!

#### AMUEEE Speed Shortcuts

- **Complement Reflex:** Whenever you see *"at least one"*, *"not all"*, or *"neither"*, immediately compute $1 - P(\text{opposite})$—it saves 4–5 case counts!
- **Two-Dice Sum Triangle:** Count of pairs giving sum $s$ ($2 \le s \le 12$) is simply $6 - |s - 7|$! (Sum $2 \to 1$, $5 \to 4$, $7 \to 6$, $10 \to 3$, $12 \to 1$.)
- **Units-Digit Filter:** For products of random whole numbers, remember a product is coprime to $10$ (ends in $1, 3, 7,$ or $9$) *iff every factor* ends in $\{1, 3, 7, 9\}$ (probability $4/10 = 2/5$ each).
- **AP Triplets Shortcut:** Choosing 3 numbers in AP from $\{1, 2, \dots, m\}$ means choosing 2 distinct numbers of the **same parity** (because $a + c = 2b$ fixes $b$ uniquely!). For $m = 2n+1$, count $= \binom{n+1}{2} + \binom{n}{2} = n^2$.
- **Divisibility by 4 Shortcut:** Check only the last two digits! Count valid 2-digit endings and multiply by permutations of the remaining digits.

---

### Solved Examples

#### Example 1 (Basic)
A fair die is thrown once. Find the probability of getting (i) a number greater than $4$, and (ii) a number that is a multiple of $2$ or $3$.

**Solution:**
- Sample space $S = \{1, 2, 3, 4, 5, 6\}$, so $n(S) = 6$.
- (i) Event $E = \{5, 6\} \implies n(E) = 2 \implies P(E) = \dfrac{2}{6} = \dfrac{1}{3}$.
- (ii) Let $A = \{2, 4, 6\}$ (multiples of $2$), $B = \{3, 6\}$ (multiples of $3$). Notice $A \cap B = \{6\}$.
  $$P(A \cup B) = P(A) + P(B) - P(A \cap B) = \frac{3}{6} + \frac{2}{6} - \frac{1}{6} = \frac{4}{6} = \frac{2}{3}$$

#### Example 2 (Intermediate)
Check whether the probability assignments $P(\omega_1) = 0.1$, $P(\omega_2) = 0.25$, $P(\omega_3) = 0.3$, $P(\omega_4) = 0.35$ on $S = \{\omega_1, \omega_2, \omega_3, \omega_4\}$ are valid. If valid, find $P(\{\omega_1, \omega_4\})$.

**Solution:**
- Axiom 1 check: All four values lie in $[0, 1]$ ($0.1, 0.25, 0.3, 0.35 \ge 0$).
- Axiom 2 check: $0.1 + 0.25 + 0.3 + 0.35 = 1.00 = 1$. Both axioms hold, so the assignment is **valid**.
- Since elementary outcomes are mutually exclusive, $P(\{\omega_1, \omega_4\}) = 0.1 + 0.35 = 0.45$.

#### Example 3 (Intermediate)
Two events $A$ and $B$ have $P(A) = 0.42$, $P(B) = 0.48$, and $P(A \text{ and } B) = 0.16$. Find (i) $P(\text{not } A)$, (ii) $P(A \text{ or } B)$, and (iii) $P(\text{neither } A \text{ nor } B)$.

**Solution:**
- (i) $P(A') = 1 - P(A) = 1 - 0.42 = 0.58$.
- (ii) $P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.42 + 0.48 - 0.16 = 0.74$.
- (iii) By De Morgan's law, $P(A' \cap B') = P((A \cup B)') = 1 - P(A \cup B) = 1 - 0.74 = 0.26$.

#### Example 4 (Advanced)
Four letters are placed randomly into four addressed envelopes (one letter per envelope). Find the probability that **at least one** letter is placed in its wrong envelope.

**Solution:**
- Total ways to put $4$ distinct letters into $4$ distinct envelopes $= 4! = 24$.
- Instead of counting wrong arrangements, use the **complement**: *"all $4$ letters go into their correct envelopes."* There is exactly $1$ such arrangement!
- Therefore:
  $$P(\text{at least one wrong}) = 1 - P(\text{all right}) = 1 - \frac{1}{24} = \frac{23}{24}$$

#### Example 5 (AMUEEE Entrance Level)
A committee of $4$ students is selected at random from $5$ boys and $4$ girls. Find the probability that the committee contains **at least $2$ girls**.

**Solution:**
- Total students $= 5 + 4 = 9$, so total committees $= \binom{9}{4} = \frac{9 \times 8 \times 7 \times 6}{24} = 126$.
- Favourable cases for "at least $2$ girls":
  - $(2G, 2B)$: $\binom{4}{2}\binom{5}{2} = 6 \times 10 = 60$.
  - $(3G, 1B)$: $\binom{4}{3}\binom{5}{1} = 4 \times 5 = 20$.
  - $(4G, 0B)$: $\binom{4}{4}\binom{5}{0} = 1 \times 1 = 1$.
- Total favourable $= 60 + 20 + 1 = 81$.
- Required probability $= \dfrac{81}{126} = \dfrac{9}{14}$.

---

### "Try These" (15 Questions — 5 AMUEEE PYQs & 10 Practice)

1. **[AMUEEE 2018]** If four whole numbers taken at random are multiplied together, then the probability that the last digit in the product is $1, 3, 7$, or $9$ is:
   a) $\frac{81}{625}$
   b) $\frac{8}{625}$
   c) $\frac{32}{625}$
   d) $\frac{16}{625}$

2. **[AMUEEE 2019]** A five-digit number is formed by writing the digits $1, 2, 3, 4, 5$ in a random order without repetitions. Then the probability that the number is divisible by $4$ is:
   a) $3/5$
   b) $18/5$
   c) $1/5$
   d) $6/5$

3. **[AMUEEE 2022]** Let $n$ be a two-digit natural number. If $n$ is selected at random, then the probability that $2^n - 2$ is a multiple of $3$ is:
   a) $\frac{1}{4}$
   b) $\frac{1}{2}$
   c) $\frac{1}{3}$
   d) $0$

4. **[AMUEEE 2023]** If $E$ and $F$ are two events such that $P(E) = \frac{1}{4}$, $P(F) = \frac{1}{2}$, and $P(E \text{ and } F) = \frac{1}{8}$, then $P(\text{not } E \text{ and not } F)$ is:
   a) $\frac{3}{8}$
   b) $\frac{2}{8}$
   c) $\frac{4}{8}$
   d) $\frac{5}{8}$

5. **[AMUEEE 2025]** An unbiased coin is tossed six times. The probability of obtaining at least one head and at least one tail is:
   a) $\frac{1}{2}$
   b) $\frac{15}{16}$
   c) $\frac{31}{32}$
   d) $\frac{63}{64}$

6. **[Practice Question]** How many outcomes are in the sample space when three fair six-sided dice are rolled simultaneously?
   a) $18$
   b) $36$
   c) $108$
   d) $216$

7. **[Practice Question]** A fair die is rolled once. What is the probability of obtaining a number that is either **prime** or **even**?
   a) $\frac{2}{3}$
   b) $\frac{5}{6}$
   c) $\frac{1}{2}$
   d) $1$

8. **[Practice Question]** Events $A$ and $B$ are mutually exclusive with $P(A) = 0.35$ and $P(B) = 0.45$. What is $P(\text{neither } A \text{ nor } B)$?
   a) $0.20$
   b) $0.80$
   c) $0.15$
   d) $0.10$

9. **[Practice Question]** One card is drawn at random from a well-shuffled $52$-card deck. What is the probability that it is a **red card or a queen**?
   a) $\frac{15}{26}$
   b) $\frac{1}{2}$
   c) $\frac{7}{13}$
   d) $\frac{29}{52}$

10. **[Practice Question]** If $P(A) = 0.6$, $P(B) = 0.5$, and $P(A \cup B) = 0.8$, then the probability that **$A$ occurs but $B$ does not** is:
    a) $0.2$
    b) $0.3$
    c) $0.4$
    d) $0.5$

11. **[Practice Question]** Three events $E_1, E_2, E_3$ are mutually exclusive and exhaustive such that $P(E_1) = 2P(E_2) = 3P(E_3)$. Then $P(E_1)$ equals:
    a) $\frac{2}{11}$
    b) $\frac{3}{11}$
    c) $\frac{5}{11}$
    d) $\frac{6}{11}$

12. **[Practice Question]** Two fair dice are rolled together. What is the probability that the sum of the numbers on the top faces is $9$?
    a) $\frac{1}{9}$
    b) $\frac{1}{6}$
    c) $\frac{5}{36}$
    d) $\frac{1}{12}$

13. **[Practice Question]** The letters of the word `MATHS` are arranged randomly in a row. What is the probability that the vowel sits in the exact middle position?
    a) $\frac{1}{2}$
    b) $\frac{1}{4}$
    c) $\frac{1}{5}$
    d) $\frac{2}{5}$

14. **[Practice Question]** A bag contains $3$ red and $5$ blue marbles. Two marbles are drawn at random without replacement. What is the probability that both are blue?
    a) $\frac{25}{64}$
    b) $\frac{5}{14}$
    c) $\frac{3}{14}$
    d) $\frac{5}{8}$

15. **[Practice Question]** Which of the following **cannot** be a valid probability assignment to a sample space $S = \{\omega_1, \omega_2, \omega_3\}$?
    a) $(0.2, 0.3, 0.5)$
    b) $(0, 0.7, 0.3)$
    c) $(1, 0, 0)$
    d) $(0.4, 0.4, 0.3)$

#### Answer Key (Topic 5.2)
1. d
2. c
3. b
4. a
5. c
6. d
7. b
8. a
9. c
10. b
11. d
12. a
13. c
14. b
15. d

#### Step-by-Step Solutions (Topic 5.2)
1. **d:** The last digit of a product lies in $\{1, 3, 7, 9\}$ iff none of the factors is even or ends in $5$. Each factor has $4$ favourable last digits out of $10$, giving probability $\frac{4}{10} = \frac{2}{5}$. For $4$ independent numbers: $\left(\frac{2}{5}\right)^4 = \frac{16}{625}$.
2. **c:** Total $5$-digit numbers $= 5! = 120$. A number is divisible by $4$ iff its last two digits form a multiple of $4$. Using distinct digits from $\{1, 2, 3, 4, 5\}$, the valid endings are $12, 24, 32, 52$ ($4$ choices). The first $3$ digits fill in $3! = 6$ ways. So $P = \frac{4 \times 6}{120} = \frac{24}{120} = \frac{1}{5}$.
3. **b:** Modulo $3$, $2 \equiv -1$, so $2^n - 2 \equiv (-1)^n - (-1) = (-1)^n + 1 \pmod 3$. This is $0 \pmod 3$ iff $n$ is odd. Among the $90$ two-digit numbers ($10$ to $99$), exactly $45$ are odd. Hence $P = \frac{45}{90} = \frac{1}{2}$.
4. **a:** $P(E \cup F) = P(E) + P(F) - P(E \cap F) = \frac{1}{4} + \frac{1}{2} - \frac{1}{8} = \frac{5}{8}$. By De Morgan's law, $P(E' \cap F') = 1 - P(E \cup F) = 1 - \frac{5}{8} = \frac{3}{8}$.
5. **c:** Total outcomes $= 2^6 = 64$. The complementary event (all heads or all tails) has exactly $2$ outcomes. Therefore $P = 1 - \frac{2}{64} = \frac{62}{64} = \frac{31}{32}$.
6. **d:** By the multiplication principle, three independent dice give $6 \times 6 \times 6 = 216$ equally likely ordered triples.
7. **b:** Prime faces $= \{2, 3, 5\}$; even faces $= \{2, 4, 6\}$. Their union is $\{2, 3, 4, 5, 6\}$ ($5$ outcomes), giving $P = \frac{5}{6}$.
8. **a:** Since $A \cap B = \emptyset$, $P(A \cup B) = P(A) + P(B) = 0.35 + 0.45 = 0.80$. Thus $P(A' \cap B') = 1 - 0.80 = 0.20$.
9. **c:** There are $26$ red cards and $4$ queens, with $2$ red queens overlapping. Favourable $= 26 + 4 - 2 = 28$, so $P = \frac{28}{52} = \frac{7}{13}$.
10. **b:** First find $P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0.6 + 0.5 - 0.8 = 0.3$. Then $P(A \cap B') = P(A) - P(A \cap B) = 0.6 - 0.3 = 0.3$.
11. **d:** Let $P(E_1) = k$; then $P(E_2) = k/2$ and $P(E_3) = k/3$. Because the events are mutually exclusive and exhaustive, $k + \frac{k}{2} + \frac{k}{3} = 1 \implies \frac{11k}{6} = 1 \implies k = \frac{6}{11}$.
12. **a:** Using the sum triangle, count for sum $9$ is $6 - |9 - 7| = 4$: $(3,6), (4,5), (5,4), (6,3)$. So $P = \frac{4}{36} = \frac{1}{9}$.
13. **c:** There is only $1$ vowel (`A`). Fixing `A` in the middle leaves $4! = 24$ arrangements out of $5! = 120$ total, so $P = \frac{24}{120} = \frac{1}{5}$.
14. **b:** Without replacement, $P(\text{both blue}) = \frac{\binom{5}{2}}{\binom{8}{2}} = \frac{10}{28} = \frac{5}{14}$.
15. **d:** For $(0.4, 0.4, 0.3)$, the sum is $0.4 + 0.4 + 0.3 = 1.1 > 1$, violating the axiom $P(S) = 1$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2016]** Out of $(2n + 1)$ consecutively numbered tickets, three tickets are drawn at random. The probability that the numbers on them are in arithmetic progression is:
   a) $\frac{n}{4n^2 - 1}$
   b) $\frac{n^2}{4n^2 - 1}$
   c) $\frac{3n}{4n^2 - 1}$
   d) $\frac{3n^2}{4n^2 - 1}$

2. **[AMUEEE 2019]** The probability that in a year of the 22nd century chosen at random, there will be $53$ Sundays is:
   a) $3/28$
   b) $2/28$
   c) $7/28$
   d) $5/28$

3. **[AMUEEE 2021]** If $\frac{1 + 4p}{4}$, $\frac{1 - p}{2}$, and $\frac{1 - 2p}{2}$ are the probabilities of three mutually exclusive events, then the value of $p$ is:
   a) $\frac{1}{2}$
   b) $\frac{1}{3}$
   c) $\frac{1}{4}$
   d) $\frac{1}{5}$

4. **[AMUEEE 2022]** The probability that when a hand of $7$ cards is dealt from a well-shuffled deck of $52$ cards, it contains all $4$ kings is:
   a) $\frac{9}{1547}$
   b) $\frac{1}{1547}$
   c) $\frac{46}{7735}$
   d) $\frac{1}{7735}$

5. **[AMUEEE 2026]** A box contains $6$ red, $4$ white, and $5$ black balls. A person draws $4$ balls from the box at random. The probability that among the balls drawn there is at least one ball of each colour is:
   a) $\frac{48}{91}$
   b) $\frac{38}{91}$
   c) $\frac{28}{91}$
   d) $\frac{18}{91}$

6. **[AMUEEE Pattern Practice]** The negation of the implication $p \to q$ is logically equivalent to:
   a) $\sim p \to \sim q$
   b) $p \land (\sim q)$
   c) $\sim p \lor q$
   d) $(\sim p) \land q$

7. **[AMUEEE Pattern Practice]** Which of the following compound statements is logically equivalent to $p \to q$?
   a) $p \land (\sim q)$
   b) $q \to p$
   c) $(\sim p) \lor q$
   d) $p \lor (\sim q)$

8. **[AMUEEE Pattern Practice]** The contrapositive of *"If $x$ is prime and $x > 2$, then $x$ is odd"* is:
   a) If $x$ is even, then $x$ is not prime or $x \le 2$.
   b) If $x$ is even, then $x$ is not prime and $x \le 2$.
   c) If $x$ is not prime or $x \le 2$, then $x$ is even.
   d) If $x$ is odd, then $x$ is prime and $x > 2$.

9. **[AMUEEE Pattern Practice]** The negation of *"Both $p$ and $q$ are true"*, written symbolically as $\sim(p \land q)$, is logically equivalent to:
   a) $(\sim p) \land (\sim q)$
   b) $p \lor (\sim q)$
   c) $(\sim p) \land q$
   d) $(\sim p) \lor (\sim q)$

10. **[AMUEEE Pattern Practice]** The biconditional statement $p \leftrightarrow q$ is logically equivalent to:
    a) $(p \to q) \lor (q \to p)$
    b) $(p \to q) \land (q \to p)$
    c) $(p \land \sim q) \lor (\sim p \land q)$
    d) $\sim p \lor q$

11. **[AMUEEE Pattern Practice]** The compound statement $p \land (\sim p)$ is always a:
    a) Tautology
    b) Contingency
    c) Contradiction (fallacy)
    d) Equivalent to $p$

12. **[AMUEEE Pattern Practice]** The **converse of the contrapositive** of $p \to q$ is:
    a) $\sim p \to \sim q$
    b) $q \to p$
    c) $p \to q$
    d) $\sim q \to \sim p$

13. **[AMUEEE Pattern Practice]** If $P(A) = \frac{2}{5}$, $P(B) = \frac{3}{5}$, and $P(A \cup B) = \frac{4}{5}$, then $P(A' \cup B')$ equals:
    a) $\frac{1}{5}$
    b) $\frac{2}{5}$
    c) $\frac{3}{5}$
    d) $\frac{4}{5}$

14. **[AMUEEE Pattern Practice]** An integer is chosen at random from $1$ to $100$. What is the probability that it is divisible by $4$ or $6$?
    a) $\frac{41}{100}$
    b) $\frac{33}{100}$
    c) $\frac{25}{100}$
    d) $\frac{8}{25}$

15. **[AMUEEE Pattern Practice]** The probability that a randomly selected **leap year** contains $53$ Fridays is:
    a) $\frac{1}{7}$
    b) $\frac{5}{28}$
    c) $\frac{2}{7}$
    d) $\frac{3}{7}$

16. **[AMUEEE Pattern Practice]** Three unbiased coins are tossed simultaneously. What is the probability of getting **at most two heads**?
    a) $\frac{7}{8}$
    b) $\frac{3}{4}$
    c) $\frac{1}{2}$
    d) $\frac{3}{8}$

17. **[AMUEEE Pattern Practice]** Four friends, including $A$ and $B$, sit randomly in a straight row. What is the probability that $A$ and $B$ sit together?
    a) $\frac{1}{3}$
    b) $\frac{1}{2}$
    c) $\frac{1}{4}$
    d) $\frac{2}{3}$

18. **[AMUEEE Pattern Practice]** If $P(A) = 0.55$ and $P(B) = 0.65$, then the **minimum possible value** of $P(A \cap B)$ is:
    a) $0.10$
    b) $0.15$
    c) $0.20$
    d) $0.55$

19. **[AMUEEE Pattern Practice]** An experiment consists of rolling two dice and tossing one coin. The total number of sample points in the sample space is:
    a) $14$
    b) $24$
    c) $38$
    d) $72$

20. **[AMUEEE Pattern Practice]** The letters of the word `APPLE` are arranged randomly in a line. What is the probability that the two `P`s remain adjacent?
    a) $\frac{2}{5}$
    b) $\frac{1}{5}$
    c) $\frac{3}{5}$
    d) $\frac{1}{2}$

21. **[Practice Question]** Using De Morgan's law, $\sim(\sim p \lor q)$ is logically equivalent to:
    a) $p \lor (\sim q)$
    b) $(\sim p) \land q$
    c) $p \land (\sim q)$
    d) $(\sim p) \land (\sim q)$

22. **[Practice Question]** Consider the statement *"If triangle $ABC$ is equilateral, then triangle $ABC$ is isosceles."* The truth values of the original statement and its converse are, respectively:
    a) True, True
    b) True, False
    c) False, True
    d) False, False

23. **[Practice Question]** The negation of $p \leftrightarrow q$ is logically equivalent to:
    a) $(p \land \sim q) \lor (q \land \sim p)$
    b) $(p \land q) \lor (\sim p \land \sim q)$
    c) $p \to q$
    d) $\sim p \to \sim q$

24. **[Practice Question]** Proving that $\sqrt{5}$ is irrational by first assuming $\sqrt{5}$ is rational and arriving at an impossible conclusion is an example of:
    a) Direct proof
    b) Counterexample
    c) Converse method
    d) Proof by contradiction

25. **[Practice Question]** If $p$ is False and $q$ is True, what is the truth value of $(\sim p \land q) \to (p \lor \sim q)$?
    a) Always True
    b) True for this row
    c) False for this row
    d) Indeterminate

26. **[Practice Question]** Which of the following compound statements is a **tautology**?
    a) $(p \land q) \to p$
    b) $p \to (p \land q)$
    c) $(p \lor q) \to p$
    d) $p \leftrightarrow (\sim p)$

27. **[Practice Question]** Validating *"If $n^2$ is odd, then $n$ is odd"* (for $n \in \mathbb{Z}$) by proving *"If $n$ is even, then $n^2$ is even"* uses the:
    a) Direct method
    b) Contrapositive method
    c) Counterexample method
    d) Biconditional method

28. **[Practice Question]** Let $d$: "You get a discount" and $s$: "You are a student." Symbolically, *"You get a discount only if you are a student"* is written as:
    a) $s \to d$
    b) $\sim d \to s$
    c) $d \leftrightarrow s$
    d) $d \to s$

29. **[Practice Question]** Two cards are drawn simultaneously from a well-shuffled deck of $52$ cards. What is the probability that one is a spade and the other is a heart?
    a) $\frac{13}{51}$
    b) $\frac{13}{102}$
    c) $\frac{1}{16}$
    d) $\frac{13}{204}$

30. **[Practice Question]** A box contains $4$ white and $6$ black balls. Three balls are drawn at random. What is the probability that **at least one** ball is white?
    a) $\frac{1}{6}$
    b) $\frac{2}{3}$
    c) $\frac{5}{6}$
    d) $\frac{11}{12}$

31. **[Practice Question]** A ticket numbered from $1$ to $20$ is drawn at random. What is the probability that its number is a multiple of $3$ or $5$?
    a) $\frac{9}{20}$
    b) $\frac{1}{2}$
    c) $\frac{2}{5}$
    d) $\frac{11}{20}$

32. **[Practice Question]** If the **odds in favour** of an event $E$ are $3 : 7$, then $P(E)$ is:
    a) $\frac{3}{7}$
    b) $\frac{7}{10}$
    c) $\frac{4}{7}$
    d) $\frac{3}{10}$

33. **[Practice Question]** If the **odds against** an event $F$ are $5 : 2$, then $P(F)$ is:
    a) $\frac{5}{7}$
    b) $\frac{2}{7}$
    c) $\frac{2}{5}$
    d) $\frac{3}{7}$

34. **[Practice Question]** If $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \cap B) = 0.2$, what is the probability that **exactly one** of $A$ or $B$ occurs?
    a) $0.3$
    b) $0.7$
    c) $0.5$
    d) $0.2$

35. **[Practice Question]** A pair of fair dice is rolled once. What is the probability that the sum of the two faces is strictly greater than $9$?
    a) $\frac{1}{6}$
    b) $\frac{5}{18}$
    c) $\frac{1}{12}$
    d) $\frac{1}{9}$

36. **[Practice Question]** A natural number $x$ is chosen randomly from $\{1, 2, \dots, 30\}$. What is the probability that $x$ is a **perfect square or a perfect cube**?
    a) $\frac{8}{30}$
    b) $\frac{1}{5}$
    c) $\frac{3}{10}$
    d) $\frac{7}{30}$

37. **[Practice Question]** A month of the year is chosen at random. What is the probability that its name begins with the letter `J` or `M`?
    a) $\frac{1}{3}$
    b) $\frac{5}{12}$
    c) $\frac{1}{2}$
    d) $\frac{1}{4}$

38. **[Practice Question]** Six people sit randomly around a circular table. What is the probability that two particular friends sit next to each other?
    a) $\frac{1}{5}$
    b) $\frac{1}{3}$
    c) $\frac{2}{5}$
    d) $\frac{1}{2}$

39. **[Practice Question]** Three mutually exclusive events $A, B, C$ satisfy $P(A) = \frac{1}{4}$, $P(B) = \frac{1}{6}$, and $P(C) = \frac{1}{3}$. What is the probability that **none** of them occurs?
    a) $\frac{1}{4}$
    b) $\frac{3}{4}$
    c) $\frac{1}{3}$
    d) $\frac{5}{12}$

40. **[Practice Question]** A $3$-digit number is formed from the digits $\{1, 2, 3, 4, 5\}$ without repetition. What is the probability that the number is greater than $400$?
    a) $\frac{1}{5}$
    b) $\frac{3}{5}$
    c) $\frac{1}{2}$
    d) $\frac{2}{5}$

### Answer Key (Unit-End Practice Set)
1. c
2. d
3. a
4. d
5. a
6. b
7. c
8. a
9. d
10. b
11. c
12. a
13. d
14. b
15. c
16. a
17. b
18. c
19. d
20. a
21. c
22. b
23. a
24. d
25. c
26. a
27. b
28. d
29. b
30. c
31. a
32. d
33. b
34. c
35. a
36. d
37. b
38. c
39. a
40. d

### Detailed Explanations (Unit-End Practice Set)
1. **c:** Total ways to pick $3$ tickets $= \binom{2n+1}{3} = \frac{(2n+1)(2n)(2n-1)}{6} = \frac{n(4n^2 - 1)}{3}$. Three integers $a < b < c$ are in AP iff $a + c = 2b$, which happens iff $a$ and $c$ have the **same parity** (fixing $b$ uniquely). Among $1, 2, \dots, 2n+1$, there are $n + 1$ odd and $n$ even integers, so favourable choices $= \binom{n+1}{2} + \binom{n}{2} = \frac{n(n+1) + n(n-1)}{2} = n^2$. Hence $P = \frac{n^2}{n(4n^2-1)/3} = \frac{3n}{4n^2 - 1}$.
2. **d:** Following the standard AMUEEE approximation that a random year is leap with probability $\frac{1}{4}$ (giving $2$ extra days, so $P(53\text{ Sundays}) = \frac{2}{7}$) and non-leap with probability $\frac{3}{4}$ (giving $1$ extra day, so $P(53\text{ Sundays}) = \frac{1}{7}$), we obtain $P = \frac{3}{4}\cdot\frac{1}{7} + \frac{1}{4}\cdot\frac{2}{7} = \frac{5}{28}$. *(Exam-key note: strictly in the 22nd century, $2101\text{--}2200$, $2200$ is not a leap year, so there are $24$ leap and $76$ non-leap years, giving $\frac{76 + 48}{700} = \frac{31}{175}$, which is absent from the options; hence option d is the official key.)*
3. **a:** For three mutually exclusive events, every probability lies in $[0, 1]$ and their sum is $\le 1$. From $0 \le \frac{1 - 2p}{2} \le 1$, we get $-\frac{1}{2} \le p \le \frac{1}{2}$. From the sum condition: $\frac{1 + 4p}{4} + \frac{2 - 2p}{4} + \frac{2 - 4p}{4} \le 1 \implies \frac{5 - 2p}{4} \le 1 \implies 2p \ge 1 \implies p \ge \frac{1}{2}$. Combining both inequalities uniquely forces $p = \frac{1}{2}$ (giving probabilities $\frac{3}{4}, \frac{1}{4}, 0$).
4. **d:** Select all $4$ kings in $\binom{4}{4} = 1$ way and the remaining $3$ cards from $48$ non-kings in $\binom{48}{3}$ ways: $P = \frac{\binom{48}{3}}{\binom{52}{7}} = \frac{48 \cdot 47 \cdot 46}{6} \cdot \frac{7 \cdot 6 \cdot 5 \cdot 4 \cdot 3 \cdot 2}{52 \cdot 51 \cdot 50 \cdot 49 \cdot 48 \cdot 47 \cdot 46} = \frac{7 \cdot 5 \cdot 4 \cdot 3 \cdot 2}{52 \cdot 51 \cdot 50 \cdot 49} = \frac{2}{13 \cdot 17 \cdot 10 \cdot 7} = \frac{1}{7735}$.
5. **a:** Total balls $= 6 + 4 + 5 = 15$; total selections $= \binom{15}{4} = 1365$. At least one ball of each colour splits into $(2R, 1W, 1B)$, $(1R, 2W, 1B)$, and $(1R, 1W, 2B)$: $\binom{6}{2}\binom{4}{1}\binom{5}{1} + \binom{6}{1}\binom{4}{2}\binom{5}{1} + \binom{6}{1}\binom{4}{1}\binom{5}{2} = 300 + 180 + 240 = 720$. Thus $P = \frac{720}{1365} = \frac{144}{273} = \frac{48}{91}$.
6. **b:** Since $p \to q \equiv (\sim p) \lor q$, applying De Morgan's law yields $\sim(p \to q) \equiv p \land (\sim q)$.
7. **c:** An implication $p \to q$ is False only when $p = T, q = F$, which matches $(\sim p) \lor q$ on all four truth-table rows.
8. **a:** Let $p$: "$x$ is prime and $x > 2$" and $q$: "$x$ is odd". Contrapositive is $\sim q \to \sim p$. By De Morgan's law, $\sim p$ is "$x$ is not prime **or** $x \le 2$", and $\sim q$ is "$x$ is even".
9. **d:** By De Morgan's law, $\sim(p \land q) \equiv (\sim p) \lor (\sim q)$.
10. **b:** "$p$ if and only if $q$" means both directions hold simultaneously: $(p \to q) \land (q \to p)$.
11. **c:** A statement cannot be both True and False at the same time, so $p \land (\sim p)$ evaluates to False for every truth assignment (a contradiction/fallacy).
12. **a:** The contrapositive of $p \to q$ is $\sim q \to \sim p$. Taking the **converse** swaps the two sides, giving $\sim p \to \sim q$ (which is the inverse of the original statement).
13. **d:** $P(A \cap B) = P(A) + P(B) - P(A \cup B) = \frac{2}{5} + \frac{3}{5} - \frac{4}{5} = \frac{1}{5}$. By De Morgan's law, $P(A' \cup B') = P((A \cap B)') = 1 - \frac{1}{5} = \frac{4}{5}$.
14. **b:** Count multiples of $4$: $\lfloor 100/4 \rfloor = 25$; multiples of $6$: $\lfloor 100/6 \rfloor = 16$; multiples of $\text{lcm}(4, 6) = 12$: $\lfloor 100/12 \rfloor = 8$. Union $= 25 + 16 - 8 = 33$, so $P = \frac{33}{100}$.
15. **c:** A leap year has $366 = 52 \times 7 + 2$ consecutive extra days. Out of the $7$ equally likely consecutive pairs, exactly $2$ contain Friday: (Thu, Fri) and (Fri, Sat). So $P = \frac{2}{7}$.
16. **a:** Total outcomes $= 2^3 = 8$. "At most two heads" fails only for `HHH` ($1$ outcome), so $P = 1 - \frac{1}{8} = \frac{7}{8}$.
17. **b:** Total seating $= 4! = 24$. Treat $A$ and $B$ as one glued block ($3!$ arrangements of $3$ units $\times 2!$ internal swaps) $= 12$. Hence $P = \frac{12}{24} = \frac{1}{2}$.
18. **c:** By Fréchet's inequality, $P(A \cap B) = P(A) + P(B) - P(A \cup B) \ge P(A) + P(B) - 1 = 0.55 + 0.65 - 1 = 0.20$.
19. **d:** Sample space size $= 6 \times 6 \times 2 = 72$ ordered triples.
20. **a:** Total distinct permutations of `APPLE` $= \frac{5!}{2!} = 60$. Treating `PP` as one single block gives $4! = 24$ arrangements (no duplicate swaps inside `PP`). So $P = \frac{24}{60} = \frac{2}{5}$.
21. **c:** By De Morgan's law, $\sim(\sim p \lor q) \equiv \sim(\sim p) \land (\sim q) \equiv p \land (\sim q)$.
22. **b:** Every equilateral triangle has all three (hence at least two) sides equal, so original is **True**. The converse (*"If isosceles, then equilateral"*) is **False** (counterexample: side lengths $5, 5, 6$).
23. **a:** $p \leftrightarrow q$ is True when $p, q$ agree, so its negation is True precisely when they differ: $(p \land \sim q) \lor (q \land \sim p)$.
24. **d:** Assuming the negation of the desired statement and deriving an impossible conflict is the definition of **proof by contradiction**.
25. **c:** Substitute $p = F, q = T$: $\sim p \land q = T \land T = T$, while $p \lor \sim q = F \lor F = F$. Thus $T \to F = F$ (False for this row).
26. **a:** $(p \land q) \to p$ is False only if $p \land q = T$ and $p = F$, which is impossible. So it is always True (a tautology).
27. **b:** Replacing $p \to q$ with $\sim q \to \sim p$ (*"not odd $\implies$ not odd"*, i.e. *"even $\implies$ even"*) is the **contrapositive method**.
28. **d:** "$p$ only if $q$" translates directly to $p \to q$. Here, "discount only if student" means $d \to s$.
29. **b:** Total pairs $= \binom{52}{2} = 1326$. Choosing $1$ spade and $1$ heart $= 13 \times 13 = 169$. So $P = \frac{169}{1326} = \frac{13}{102}$.
30. **c:** Total ways $= \binom{10}{3} = 120$. Complementary event (all $3$ black) $= \binom{6}{3} = 20$. So $P(\text{at least one white}) = 1 - \frac{20}{120} = \frac{5}{6}$.
31. **a:** Multiples of $3$ or $5$ in $\{1, \dots, 20\}$ are $\{3, 5, 6, 9, 10, 12, 15, 18, 20\}$ ($9$ tickets). Hence $P = \frac{9}{20}$.
32. **d:** Odds in favour $3:7$ mean $3$ favourable and $7$ unfavourable outcomes, so $P(E) = \frac{3}{3 + 7} = \frac{3}{10}$.
33. **b:** Odds against $5:2$ mean $5$ unfavourable and $2$ favourable outcomes, so $P(F) = \frac{2}{5 + 2} = \frac{2}{7}$.
34. **c:** $P(\text{exactly one}) = P(A) + P(B) - 2P(A \cap B) = 0.4 + 0.5 - 2(0.2) = 0.5$.
35. **a:** Sums strictly greater than $9$ are $10$ ($3$ pairs), $11$ ($2$ pairs), and $12$ ($1$ pair), totalling $6$ pairs. Hence $P = \frac{6}{36} = \frac{1}{6}$.
36. **d:** Perfect squares in $\{1, \dots, 30\}$: $\{1, 4, 9, 16, 25\}$ ($5$). Perfect cubes: $\{1, 8, 27\}$ ($3$). Overlap: $\{1\}$ ($1$). Union size $= 5 + 3 - 1 = 7$, so $P = \frac{7}{30}$.
37. **b:** Months beginning with `J` (January, June, July) or `M` (March, May) count to $5$ out of $12$, so $P = \frac{5}{12}$.
38. **c:** Circular arrangements of $6$ people $= (6 - 1)! = 5! = 120$. Treating the two friends as one block gives $(5 - 1)! \times 2! = 24 \times 2 = 48$ arrangements. Thus $P = \frac{48}{120} = \frac{2}{5}$.
39. **a:** Because $A, B, C$ are mutually exclusive, $P(A \cup B \cup C) = \frac{1}{4} + \frac{1}{6} + \frac{1}{3} = \frac{3 + 2 + 4}{12} = \frac{3}{4}$. Thus $P(\text{none}) = 1 - \frac{3}{4} = \frac{1}{4}$.
40. **d:** A $3$-digit number exceeds $400$ iff its hundreds digit is $4$ or $5$ ($2$ choices). The remaining $2$ places fill in $4 \times 3$ ways out of $5 \times 4 \times 3$ total numbers, giving $P = \frac{2 \times 4 \times 3}{5 \times 4 \times 3} = \frac{2}{5}$.
