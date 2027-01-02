# Mathematics Unit 05 Summary — Unit 05: Mathematical Reasoning and Probability

Subject: Mathematics · Unit 05 (M05) · Day 13 · Weightage: Medium (30 PYQs) · Try These: 30 · Est Recall: 10 min

• Core Concepts & Definitions:
Topic 5.1 — Mathematical Reasoning
Imagine reading two sticky notes on your desk:
Statements (Propositions): A declaratively phrased sentence is mathematically acceptable (a statement) only if it is definitely True or definitely False—never ambiguous. Open sentences like "x + 2 = 5" are not statements until x is specified (or bound by a quantifier like *"there exists x ∈ ℝ"*).
Negation (∼ p or \neg p): Flips the truth value: if p is T, ∼ p is F; if p is F, ∼ p is T.

Topic 5.2 — Probability
Suppose you drop a standard six-sided die on the table. Before it stops, you cannot predict the exact top face, yet you know the complete menu of possible faces: {1, 2, 3, 4, 5, 6}. That menu is the sample space S.
Random Experiment & Sample Space (S): An action whose exact outcome cannot be predicted in advance, even when repeated identically (e.g., tossing coins, rolling dice, drawing cards). Each possible result is a sample point ω, and the set of all possible results is S.
Events (Subsets of S): Any subset E ⊆ S is an event:

• Key Formulas & Conditions:
Double negation: ∼(∼ p) ≡ p
De Morgan's Laws:
Bounds: 0 ≤ P(E) ≤ 1, P(∅) = 0, P(S) = 1.
Complement Rule: P(E') = 1 - P(E) (use for *"at least one"* problems: P(at least one) = 1 - P(none)).

• Common Mistakes / Exam Traps:
Confusing Inverse with Contrapositive: Writing ∼ p → ∼ q when asked for the contrapositive. Remember: contrapositive does two things—swap and negate (∼ q → ∼ p).
Forgetting to Subtract the Overlap: Adding P(red) + P(queen) = (26)/(52) + (4)/(52) = (30)/(52) double-counts the 2 red queens! Always subtract P(red ∩ queen) = (2)/(52).

• Quick Shortcuts:
Instant Contrapositive Rule: Underline clause 1 (p) and clause 2 (q). Write *"If NOT [clause 2], then NOT [clause 1]."* Never pause to build a truth table.
Complement Reflex: Whenever you see *"at least one"*, *"not all"*, or *"neither"*, immediately compute 1 - P(opposite)—it saves 4–5 case counts!
