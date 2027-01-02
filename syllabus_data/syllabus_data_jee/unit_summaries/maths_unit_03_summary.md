# Mathematics Unit 03 Summary — Unit 3: Matrices and Determinants (Sequence 07 of 14 — Official Unit 03)

Subject: Mathematics · Unit 03 (M03) · Estimated Recall: 12 min · Weightage: High (276 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 3.1 — Matrices, Types of Matrices & Algebra of Matrices (Addition, Scalar Multiplication, Matrix Multiplication, Transpose)
Imagine keeping track of marks for 2 students—Aarav and Diya—in 3 subjects: Maths, Physics, and Chemistry.
A matrix with $m$ horizontal rows and $n$ vertical columns has **order** $m \times n$ (read: "$m$ by $n$"). It holds exactly $mn$ entries.
We write $A = [a_{ij}]_{m \times n}$, where $a_{ij}$ is the number sitting in the **$i$-th row** and **$j$-th column** ($1 \le i \le m$, $1 \le j \le n$).

Topic 3.2 — Symmetric, Skew-Symmetric Matrices, Special Matrices & Matrix Powers (Cayley–Hamilton $2 \times 2$ / Pattern)
Look at a railway distance chart between three cities—Delhi, Agra, and Jaipur:
Must be a square matrix where every entry equals its mirror image across the main diagonal: $a_{ij} = a_{ji}$ for all $i, j$.
The diagonal entries $a_{11}, a_{22}, \dots, a_{nn}$ can be **anything**.

Topic 3.3 — Determinants of Order 2 and 3, Evaluation, Minors, Cofactors & Area of a Triangle
Think about a **matrix** as a box holding numbers—you cannot ask "is this box greater than 5?" because a matrix is not a single number!
**Order 1:** For $A = \begin{pmatrix} a \end{pmatrix}$, $|A| = a$ (NOT absolute value! If $A = \begin{pmatrix} -5 \end{pmatrix}$, then $\det(A) = -5$).
**Order 2:** For $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, multiply main diagonal minus other diagonal:

Topic 3.4 — Adjoint and Inverse of a Square Matrix & Essential Determinant–Adjoint Properties
In Class 10 arithmetic, you cannot "divide by $0$", and dividing by $5$ simply means multiplying by its reciprocal $5^{-1} = \frac{1}{5}$, because $5 \times \frac{1}{5} = 1$.
Step 1: Replace every entry $a_{ij}$ of $A$ with its cofactor $A_{ij}$ to get the **cofactor matrix** $C = [A_{ij}]$.
Step 2: Take the **transpose** of $C$: $\operatorname{adj}(A) = C^T$ (so the $(i, j)$ entry of $\operatorname{adj}(A)$ is $A_{ji}$!).

Topic 3.5 — Test of Consistency & Solution of Simultaneous Linear Equations (2 and 3 Variables — Matrix & Cramer's Method)
Remember **Class 10** when you studied a pair of linear equations in two variables ($a_1x + b_1y = c_1$ and $a_2x + b_2y = c_2$)? There were **exactly three geometric possibilities**:
Given 3 equations:
$$a_1x + b_1y + c_1z = d_1, \qquad a_2x + b_2y + c_2z = d_2, \qquad a_3x + b_3y + c_3z = d_3$$

• Key Formulas & Conditions:
Topic 3.1: Matrix multiplication entry formula (for $A_{m \times n}$ and $B_{n \times p}$):
Topic 3.1: $$(AB)_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj}$$
Topic 3.1: Trace of an $n \times n$ square matrix $A$:
Topic 3.1: $$\operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii}$$
Topic 3.2: Unique symmetric + skew-symmetric decomposition (for any square matrix $A$):
Topic 3.2: $$A = P + Q, \qquad P = \frac{A + A^T}{2}, \qquad Q = \frac{A - A^T}{2}$$
Topic 3.2: Number of independent entries in an $n \times n$ matrix:
Topic 3.2: Symmetric: $\frac{n(n + 1)}{2}$
Topic 3.3: Determinant of order 2:
Topic 3.3: $$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$$
Topic 3.3: Cofactor definition:
Topic 3.3: $$A_{ij} = (-1)^{i+j} M_{ij}$$

• Common Mistakes / Exam Traps:
Topic 3.1: **Trap 1 (Entry-by-entry multiplication):** Multiplying matrices like addition ($a_{ij}b_{ij}$) is completely WRONG. Matrix multiplication is ALWAYS **Row × Column dot product**.
Topic 3.1: **Trap 2 (Using $(A + B)^2 = A^2 + 2AB + B^2$ blindly):** Writing $(A+B)^2 = A^2 + 2AB + B^2$ or $(A+B)(A-B) = A^2 - B^2$ fails unless $AB = BA$.
Topic 3.2: **Trap 1 (Forgetting $0$'s on the diagonal of skew-symmetric):** A matrix with non-zero diagonal entries can NEVER be skew-symmetric (over real numbers or complex numbers).
Topic 3.2: **Trap 2 (Thinking $AB$ is symmetric whenever $A, B$ are symmetric):** False! $(AB)^T = B^T A^T = BA$, which equals $AB$ **only** if $AB = BA$.
Topic 3.3: **Trap 1 (Confusing $|kA| = k^n |A|$ with $k|A|$):** For a $3 \times 3$ matrix, pulling a factor of $2$ out of a matrix determinant pulls out $2^3 = 8$, NOT $2$!
Topic 3.3: **Trap 2 (Forgetting $\pm$ when given triangle area):** If the area is $35$, writing only $\det = +70$ loses half the valid values of $k$! Always solve BOTH $+70$ and $-70$.
Topic 3.4: **Trap 1 (Forgetting to transpose the cofactor matrix):** Leaving $C$ instead of $C^T$ gives the wrong adjoint! Always verify $A \cdot \operatorname{adj}(A) = |A|I$ on one off-diagonal entry.
Topic 3.4: Inside determinant bars: $|kA| = k^n |A|$ (power **$n$**!).

• Quick Shortcuts:
Topic 3.1: **Row-sum eigenvector trick:** If every row of a square matrix $A$ sums to the same number $c$, then $A\mathbf{u} = c\mathbf{u}$ where $\mathbf{u} = (1, 1, \dots, 1)^T$.
Topic 3.1: **Trace elimination shortcut:** If a question gives linear combinations like $A + 2B = M$ and $2A - B = N$ and asks for $\operatorname{tr}(A) - \operatorname{tr}(B)$, do NOT find all 9 entries of $A$ and $B$!
Topic 3.2: **Similarity / Sandwich cancellation ($PQ P^{-1}$):** If $B = PAP^{-1}$ (or $PAP^T$ where $P$ is orthogonal, so $P^T = P^{-1}$), then middle $P^{-1}P = I$ pairs cancel like dominoes! Immediately:
Topic 3.2: $$B^n = P A^n P^{-1}$$
Topic 3.3: **Plug-in simple values for polynomial identities:** If a question gives a determinant identity like $D(x) = px + q$, do NOT expand all 9 terms!
Topic 3.3: **Make two zeros in one row/column:** Subtract $R_1$ from $R_2$ and $R_3$ ($R_2 \to R_2 - R_1$, $R_3 \to R_3 - R_1$) whenever a column has `1, 1, 1` or identical terms—collapses a $3 \times 3$ into a single $2 \times 2$!
Topic 3.4: Given any expression like $|p \operatorname{adj}(q A \operatorname{adj}(r A))|$ for $n = 3$:
Topic 3.4: Replace $|p(\cdot)|$ with $p^3 |\cdot|$.

• Key Diagrams / Takeaways:
Diagram 3.1 — Matrices, Types of Matrices & Algebra of Matrices (Addition, Scalar Multiplication, Matrix Multiplication, Transpose)

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Matrix Entry Addressing and Matrix Multiplication Compatibility" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u3t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u3t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="223" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Matrix Order, Entry Address aᵢⱼ &amp; Row × Column Multiplication Rule</text>

  <!-- Left panel: 2x3 matrix addressing -->
  <rect x="22" y="44" width="268" height="172" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="156" y="64" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Order 2 × 3 (2 rows, 3 columns)</text>
  <!-- Highlight Row 2 -->
  <rect x="66" y="128" width="180" height="36" rx="5" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.3"/>
  <!-- Highlight Col 3 -->
  <rect x="188" y="84" width="58" height="82" rx="5" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.3"/>
  <!-- Highlight intersection a23 -->
  <rect x="191" y="131" width="52" height="30" rx="5" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="1.7"/>
  <!-- Brackets -->
  <path d="M 64 82 L 54 82 L 54 168 L 64 168" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M 248 82 L 258 82 L 258 168 L 248 168" fill="none" stroke="currentColor" stroke-width="2"/>
  <!-- Entries -->
  <text x="96" y="110" font-family="system-ui,sans-serif" font-size="13" font-weight="600" text-anchor="middle" fill="currentColor">a₁₁</text>
  <text x="156" y="110" font-family="system-ui,sans-serif" font-size="13" font-weight="600" text-anchor="middle" fill="currentColor">a₁₂</text>
  <text x="217" y="110" font-family="system-ui,sans-serif" font-size="13" font-weight="600" text-anchor="middle" fill="#0F9D58">a₁₃</text>
  <text x="96" y="151" font-family="system-ui,sans-serif" font-size="13" font-weight="600" text-anchor="middle" fill="#2563EB">a₂₁</text>
  <text x="156" y="151" font-family="system-ui,sans-serif" font-size="13" font-weight="600" text-anchor="middle" fill="#2563EB">a₂₂</text>
  <text x="217" y="151" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#DC2626">a₂₃</text>
  <!-- Labels -->
  <text x="38" y="150" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">R₂</text>
  <text x="217" y="79" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">C₃</text>
  <text x="156" y="191" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="#DC2626">i = row number, j = column number</text>
  <text x="156" y="206" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Total elements = 2 × 3 = 6</text>

  <!-- Right panel: Matrix multiplication compatibility -->
  <rect x="308" y="44" width="310" height="172" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="463" y="64" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">When Is Product AB Defined?</text>

  <rect x="328" y="84" width="66" height="44" rx="6" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.5"/>
  <text x="361" y="103" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">A</text>
  <text x="361" y="120" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">m × n</text>

  <text x="406" y="111" font-family="system-ui,sans-serif" font-size="15" font-weight="700" text-anchor="middle" fill="currentColor">×</text>

  <rect x="418" y="84" width="66" height="44" rx="6" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="451" y="103" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#0F9D58">B</text>
  <text x="451" y="120" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">n × p</text>

  <text x="498" y="111" font-family="system-ui,sans-serif" font-size="15" font-weight="700" text-anchor="middle" fill="currentColor">=</text>

  <rect x="514" y="84" width="84" height="44" rx="6" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.6"/>
  <text x="556" y="103" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#2563EB">AB</text>
  <text x="556" y="120" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">m × p</text>

  <!-- Inner match bracket -->
  <path d="M 374 132 L 374 146 L 434 146 L 434 132" fill="none" stroke="#0F9D58" stroke-width="1.7"/>
  <text x="404" y="160" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">Inner n MUST match</text>

  <!-- Outer result bracket -->
  <path d="M 342 80 L 342 73 L 466 73 L 466 80" fill="none" stroke="#2563EB" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="404" y="71" font-family="system-ui,sans-serif" font-size="9" font-weight="600" text-anchor="middle" fill="#2563EB">Outer m × p gives size of AB</text>

  <!-- Dot product rule box -->
  <rect x="328" y="170" width="270" height="36" rx="6" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.2"/>
  <text x="463" y="186" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">(AB)ᵢⱼ = (Row i of A) · (Column j of B)</text>
  <text x="463" y="200" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Usually AB ≠ BA (order matters!)</text>
</svg>

Diagram 3.2 — Symmetric, Skew-Symmetric Matrices, Special Matrices & Matrix Powers (Cayley–Hamilton $2 \times 2$ / Pattern)

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Symmetric and Skew-Symmetric Matrix Anatomy and Decomposition" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u3t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Symmetric vs Skew-Symmetric Mirror Anatomy &amp; Unique Split</text>

  <!-- Panel 1: Symmetric -->
  <rect x="20" y="42" width="186" height="122" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.3"/>
  <text x="113" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Symmetric (Aᵀ = A)</text>
  <line x1="60" y1="74" x2="166" y2="144" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="4 3"/>
  <path d="M 60 72 L 52 72 L 52 146 L 60 146" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <path d="M 166 72 L 174 72 L 174 146 L 166 146" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="76" y="90" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#0F9D58">a</text>
  <text x="113" y="90" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2563EB">h</text>
  <text x="150" y="90" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#B8860B">g</text>
  <text x="76" y="114" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2563EB">h</text>
  <text x="113" y="114" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#0F9D58">b</text>
  <text x="150" y="114" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#DC2626">f</text>
  <text x="76" y="138" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#B8860B">g</text>
  <text x="113" y="138" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#DC2626">f</text>
  <text x="150" y="138" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#0F9D58">c</text>
  <text x="113" y="157" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">6 free entries: n(n+1)/2</text>

  <!-- Panel 2: Skew-Symmetric -->
  <rect x="224" y="42" width="192" height="122" rx="8" fill="#DC2626" fill-opacity="0.06" stroke="#DC2626" stroke-width="1.3"/>
  <text x="320" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">Skew-Symmetric (Aᵀ = −A)</text>
  <line x1="264" y1="74" x2="376" y2="144" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <path d="M 264 72 L 256 72 L 256 146 L 264 146" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <path d="M 376 72 L 384 72 L 384 146 L 376 146" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <text x="282" y="90" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#DC2626">0</text>
  <text x="320" y="90" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">p</text>
  <text x="358" y="90" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#B8860B">q</text>
  <text x="282" y="114" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">−p</text>
  <text x="320" y="114" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#DC2626">0</text>
  <text x="358" y="114" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">r</text>
  <text x="282" y="138" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#B8860B">−q</text>
  <text x="320" y="138" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">−r</text>
  <text x="358" y="138" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#DC2626">0</text>
  <text x="320" y="157" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Diagonal MUST be 0; 3 free: n(n−1)/2</text>

  <!-- Panel 3: Special Powers -->
  <rect x="434" y="42" width="186" height="122" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="527" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Special Square Matrices</text>
  <text x="448" y="84" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">Idempotent:</text>
  <text x="530" y="84" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" fill="#2563EB">A² = A</text>
  <text x="448" y="106" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">Involutory:</text>
  <text x="530" y="106" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" fill="#B8860B">A² = I</text>
  <text x="448" y="128" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">Nilpotent:</text>
  <text x="530" y="128" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" fill="#DC2626">Aᵏ = O</text>
  <text x="448" y="150" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">Orthogonal:</text>
  <text x="530" y="150" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" fill="#0F9D58">AAᵀ = I</text>

  <!-- Bottom strip: Decomposition -->
  <rect x="20" y="176" width="600" height="36" rx="7" fill="#B8860B" fill-opacity="0.11" stroke="#B8860B" stroke-width="1.3"/>
  <text x="320" y="198" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Unique Split of ANY Square Matrix:  A  =  ½(A + Aᵀ) [Symmetric]  +  ½(A − Aᵀ) [Skew-Symmetric]</text>
</svg>

Diagram 3.3 — Determinants of Order 2 and 3, Evaluation, Minors, Cofactors & Area of a Triangle

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="3x3 Cofactor Sign Grid, Expansion Formula, and Area of Triangle" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="223" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">3×3 Cofactor Sign Grid, Expansion &amp; Area of a Triangle</text>

  <!-- Left panel: Sign grid -->
  <rect x="20" y="42" width="176" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="108" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Sign Factor (−1)ⁱ⁺ʲ</text>
  <!-- 3x3 cells -->
  <rect x="44" y="72" width="38" height="34" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.2"/>
  <rect x="89" y="72" width="38" height="34" rx="5" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.2"/>
  <rect x="134" y="72" width="38" height="34" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.2"/>

  <rect x="44" y="112" width="38" height="34" rx="5" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.2"/>
  <rect x="89" y="112" width="38" height="34" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.2"/>
  <rect x="134" y="112" width="38" height="34" rx="5" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.2"/>

  <rect x="44" y="152" width="38" height="34" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.2"/>
  <rect x="89" y="152" width="38" height="34" rx="5" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.2"/>
  <rect x="134" y="152" width="38" height="34" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.2"/>

  <text x="63" y="95" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>
  <text x="108" y="95" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#DC2626">−</text>
  <text x="153" y="95" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>

  <text x="63" y="135" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#DC2626">−</text>
  <text x="108" y="135" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>
  <text x="153" y="135" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#DC2626">−</text>

  <text x="63" y="175" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>
  <text x="108" y="175" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#DC2626">−</text>
  <text x="153" y="175" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>

  <text x="108" y="205" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Aᵢⱼ = (−1)ⁱ⁺ʲ · Mᵢⱼ</text>

  <!-- Middle panel: Expansion rule -->
  <rect x="210" y="42" width="212" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="316" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">2×2 &amp; 3×3 Determinant Rule</text>

  <rect x="224" y="72" width="184" height="44" rx="6" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.2"/>
  <text x="316" y="90" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Order 2:  | a  b ; c  d | = ad − bc</text>
  <text x="316" y="106" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(Down-right ↘) minus (Up-right ↗)</text>

  <rect x="224" y="126" width="184" height="76" rx="6" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.2"/>
  <text x="316" y="145" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">Order 3 (expand along Row 1):</text>
  <text x="316" y="164" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="currentColor">|A| = a₁₁A₁₁ + a₁₂A₁₂ + a₁₃A₁₃</text>
  <text x="316" y="182" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#0F9D58">Same row × own cofactors = |A|</text>
  <text x="316" y="195" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#DC2626">Row i × Row j cofactors (i≠j) = 0</text>

  <!-- Right panel: Area of Triangle -->
  <rect x="436" y="42" width="184" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="528" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Area of Triangle Δ</text>
  <!-- Mini coordinate axes -->
  <line x1="458" y1="158" x2="600" y2="158" stroke="#64748B" stroke-width="1.1"/>
  <line x1="468" y1="168" x2="468" y2="74" stroke="#64748B" stroke-width="1.1"/>
  <!-- Triangle -->
  <polygon points="484,142 574,132 522,84" fill="#2563EB" fill-opacity="0.20" stroke="#2563EB" stroke-width="1.8"/>
  <circle cx="484" cy="142" r="3.2" fill="#0F9D58"/>
  <circle cx="574" cy="132" r="3.2" fill="#0F9D58"/>
  <circle cx="522" cy="84" r="3.2" fill="#0F9D58"/>
  <text x="480" y="154" font-family="system-ui,sans-serif" font-size="9" font-weight="600" text-anchor="middle" fill="currentColor">(x₁,y₁)</text>
  <text x="576" y="146" font-family="system-ui,sans-serif" font-size="9" font-weight="600" text-anchor="middle" fill="currentColor">(x₂,y₂)</text>
  <text x="522" y="77" font-family="system-ui,sans-serif" font-size="9" font-weight="600" text-anchor="middle" fill="currentColor">(x₃,y₃)</text>
  <text x="528" y="182" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="#2563EB">Area = ½ | det([xᵢ, yᵢ, 1]) |</text>
  <text x="528" y="198" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#DC2626">Collinear ⟺ Area = 0</text>
</svg>

Diagram 3.4 — Adjoint and Inverse of a Square Matrix & Essential Determinant–Adjoint Properties

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Adjoint and Inverse Pipeline and 2x2 Shortcut" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u3t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u3t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="au-u3t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="223" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Pipeline: Square Matrix A  →  Cofactors  →  Adjoint  →  Inverse A⁻¹</text>

  <!-- Step 1 -->
  <rect x="20" y="48" width="124" height="72" rx="8" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.5"/>
  <text x="82" y="70" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">1. Matrix A</text>
  <text x="82" y="88" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Order n × n</text>
  <text x="82" y="106" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Check |A| ≠ 0</text>

  <line x1="144" y1="84" x2="174" y2="84" stroke="#2563EB" stroke-width="1.8" marker-end="url(#ab-u3t4)"/>

  <!-- Step 2 -->
  <rect x="178" y="48" width="124" height="72" rx="8" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.5"/>
  <text x="240" y="70" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">2. Cofactors C</text>
  <text x="240" y="88" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ</text>
  <text x="240" y="106" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">All n² cofactors</text>

  <line x1="302" y1="84" x2="332" y2="84" stroke="#B8860B" stroke-width="1.8" marker-end="url(#au-u3t4)"/>

  <!-- Step 3 -->
  <rect x="336" y="48" width="124" height="72" rx="8" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="398" y="70" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">3. Adjoint</text>
  <text x="398" y="88" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">adj(A) = Cᵀ</text>
  <text x="398" y="106" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#DC2626">Don't forget transpose!</text>

  <line x1="460" y1="84" x2="490" y2="84" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#ag-u3t4)"/>

  <!-- Step 4 -->
  <rect x="494" y="48" width="126" height="72" rx="8" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.5"/>
  <text x="557" y="70" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">4. Inverse A⁻¹</text>
  <text x="557" y="89" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">adj(A) / |A|</text>
  <text x="557" y="106" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Exists iff |A| ≠ 0</text>

  <!-- Bottom left: 2x2 shortcut -->
  <rect x="20" y="138" width="292" height="76" rx="8" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.3"/>
  <text x="166" y="157" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Instant 2×2 Shortcut for adj(A)</text>
  <text x="166" y="177" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" text-anchor="middle" fill="currentColor">A = [ a  b ; c  d ]   ⟹   adj(A) = [ d  −b ; −c  a ]</text>
  <text x="166" y="197" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="#0F9D58">SWAP main diagonal (a ↔ d), NEGATE other diagonal (b, c)</text>

  <!-- Bottom right: Master Identity -->
  <rect x="328" y="138" width="292" height="76" rx="8" fill="#B8860B" fill-opacity="0.09" stroke="#B8860B" stroke-width="1.3"/>
  <text x="474" y="157" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Master Identity (Works Even If |A| = 0!)</text>
  <text x="474" y="178" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">A · adj(A)  =  adj(A) · A  =  |A| Iₙ</text>
  <text x="474" y="198" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="#64748B">Source of ALL JEE adjoint-determinant formulas!</text>
</svg>

Diagram 3.5 — Test of Consistency & Solution of Simultaneous Linear Equations (2 and 3 Variables — Matrix & Cramer's Method)

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Consistency Decision Tree for System of Linear Equations AX = B" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u3t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ar-u3t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ab-u3t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Consistency Decision Tree for Linear System AX = B (3×3)</text>

  <!-- Root node -->
  <rect x="200" y="42" width="240" height="40" rx="8" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.6"/>
  <text x="320" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">Start: Compute Δ = det(A)</text>
  <text x="320" y="75" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">Coefficient matrix A, RHS column B</text>

  <!-- Branches from root -->
  <line x1="256" y1="82" x2="132" y2="118" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#ag-u3t5)"/>
  <line x1="384" y1="82" x2="452" y2="118" stroke="#2563EB" stroke-width="1.8" marker-end="url(#ab-u3t5)"/>
  <text x="164" y="99" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Δ ≠ 0</text>
  <text x="444" y="99" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Δ = 0</text>

  <!-- Left leaf: Unique -->
  <rect x="24" y="122" width="218" height="94" rx="8" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="133" y="143" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">UNIQUE SOLUTION</text>
  <text x="133" y="160" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">Consistent (Non-singular A)</text>
  <text x="133" y="179" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Matrix: X = A⁻¹B</text>
  <text x="133" y="196" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Cramer: x = Δₓ/Δ, y = Δᵧ/Δ, z = Δz/Δ</text>
  <text x="133" y="210" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">(If B = O: only trivial x=y=z=0)</text>

  <!-- Right intermediate node -->
  <rect x="330" y="122" width="268" height="36" rx="7" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.5"/>
  <text x="464" y="144" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#2563EB">Check adj(A)·B  (or Δₓ, Δᵧ, Δz)</text>

  <!-- Sub-branches -->
  <line x1="398" y1="158" x2="346" y2="178" stroke="#DC2626" stroke-width="1.6" marker-end="url(#ar-u3t5)"/>
  <line x1="530" y1="158" x2="554" y2="178" stroke="#B8860B" stroke-width="1.6" marker-end="url(#ab-u3t5)"/>

  <!-- No solution box -->
  <rect x="262" y="180" width="168" height="44" rx="7" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.5"/>
  <text x="346" y="198" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">NO SOLUTION (Inconsistent)</text>
  <text x="346" y="214" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">adj(A)·B ≠ O  (some Δᵢ ≠ 0)</text>

  <!-- Infinite box -->
  <rect x="442" y="180" width="178" height="44" rx="7" fill="#B8860B" fill-opacity="0.13" stroke="#B8860B" stroke-width="1.5"/>
  <text x="531" y="198" font-family="system-ui,sans-serif" font-size="10.3" font-weight="700" text-anchor="middle" fill="#B8860B">INFINITELY MANY* (Consistent)</text>
  <text x="531" y="214" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">adj(A)·B = O  (Δₓ=Δᵧ=Δz=0)</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
