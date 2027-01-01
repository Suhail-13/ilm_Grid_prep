# Unit 3: Matrices and Determinants (Sequence 07 of 14 — Official Unit 03)

## Complete List of JEE Main Topics in Unit 3

- Matrices, algebra of matrices, types of matrices
- Determinants and matrices of order two and three
- Evaluation of determinants
- Area of triangles using determinants
- Adjoint and inverse of a square matrix
- Test of consistency and solution of simultaneous linear equations in two or three variables using matrices

*(Note: For a smooth transition from Class 10 Mathematics with zero prior Class 11/12 background, these official syllabus items are organized into 5 clear, progressive topics: Topic 3.1 through Topic 3.5. We build directly from Class 10 simultaneous linear equations in two variables and the coordinate formula for the area of a triangle. No prior knowledge of matrices, determinants, or Class 11/12 calculus is assumed.)*

---

## Topic 3.1: Matrices, Types of Matrices & Algebra of Matrices (Addition, Scalar Multiplication, Matrix Multiplication, Transpose)

### Full Detailed Explanation

#### Everyday Intuition
Imagine keeping track of marks for 2 students—Aarav and Diya—in 3 subjects: Maths, Physics, and Chemistry. Instead of writing long sentences ("Aarav got 85 in Maths, 78 in Physics..."), you neatly arrange the numbers in rows and columns inside brackets:

$$\begin{pmatrix} 85 & 78 & 92 \\ 90 & 84 & 88 \end{pmatrix}$$

Here each **row** belongs to one student, and each **column** belongs to one subject. A **matrix** is simply a rectangular grid of numbers arranged in horizontal **rows** and vertical **columns**!

Now imagine a second grid for Test 2 marks—you naturally add matching positions together (matrix addition), or double every score if you want marks out of 200 (scalar multiplication). And if a shop sells 3 items whose prices are listed in a column while Aarav's and Diya's shopping quantities sit in rows, multiplying **row × column** and adding gives each person's total bill in one neat step—that is **matrix multiplication**!

#### Step-by-Step Concept Mechanism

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

1. **Order and Entry Notation:**
   - A matrix with $m$ horizontal rows and $n$ vertical columns has **order** $m \times n$ (read: "$m$ by $n$"). It holds exactly $mn$ entries.
   - We write $A = [a_{ij}]_{m \times n}$, where $a_{ij}$ is the number sitting in the **$i$-th row** and **$j$-th column** ($1 \le i \le m$, $1 \le j \le n$).
   - **Row first, column second!** (Memory hook: **RC** — like Remote Control or Row-Column.)
   - For a square matrix of order $n \times n$, the entries $a_{11}, a_{22}, \dots, a_{nn}$ (where $i = j$) form the **principal (main) diagonal**. Their sum is called the **trace** of $A$: $\operatorname{tr}(A) = a_{11} + a_{22} + \dots + a_{nn}$.

2. **Equality of Two Matrices:**
   - Two matrices $A = [a_{ij}]$ and $B = [b_{ij}]$ are **equal** ($A = B$) if and only if they have the **exact same order** AND every matching entry is equal: $a_{ij} = b_{ij}$ for all $i, j$.
   - This turns one matrix equation into a set of simple Class 10 linear equations!

3. **Essential Types of Matrices:**
   - **Row matrix:** Only $1$ row (order $1 \times n$). Example: $\begin{pmatrix} 2 & -5 & 7 \end{pmatrix}$.
   - **Column matrix:** Only $1$ column (order $m \times 1$). Example: $\begin{pmatrix} 3 \\ -1 \end{pmatrix}$.
   - **Zero (Null) matrix ($O$):** Every single entry is $0$.
   - **Square matrix:** Number of rows equals number of columns ($m = n$). We simply say "order $n$".
   - **Diagonal matrix:** A square matrix where every entry *outside* the main diagonal is $0$ ($a_{ij} = 0$ for all $i \neq j$). Diagonal entries themselves may be zero or non-zero. Written $\operatorname{diag}(d_1, d_2, \dots, d_n)$.
   - **Scalar matrix:** A diagonal matrix where all main diagonal entries are equal to the same constant $k$. Example: $\begin{pmatrix} 5 & 0 \\ 0 & 5 \end{pmatrix} = 5I_2$.
   - **Identity (Unit) matrix ($I$ or $I_n$):** A diagonal matrix where every main diagonal entry is $1$ and all off-diagonal entries are $0$. Example: $I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, $I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$. It plays the role of the number "$1$" in matrix multiplication: $AI = IA = A$.
   - **Upper triangular matrix:** Square matrix with all entries *below* the main diagonal equal to $0$ ($a_{ij} = 0$ for $i > j$).
   - **Lower triangular matrix:** Square matrix with all entries *above* the main diagonal equal to $0$ ($a_{ij} = 0$ for $i < j$).

4. **Addition, Subtraction & Scalar Multiplication:**
   - **Addition / Subtraction:** Defined **only** when $A$ and $B$ have the **exact same order**. Simply add or subtract corresponding entries: $(A \pm B)_{ij} = a_{ij} \pm b_{ij}$.
   - **Scalar Multiplication:** Multiply a matrix $A$ by any real (or complex) number $k$ by multiplying **every single entry** of $A$ by $k$: $(kA)_{ij} = k a_{ij}$.
   - Note: Addition is commutative ($A + B = B + A$) and associative ($(A + B) + C = A + (B + C)$).

5. **Matrix Multiplication ($AB$) — Step by Step:**
   - **Compatibility Check:** $AB$ is defined **only if** (columns of $A$) $=$ (rows of $B$). If $A$ is $m \times n$ and $B$ is $n \times p$, then $AB$ has order $m \times p$.
   - **How to compute entry $(AB)_{ij}$:** Pick **Row $i$ of $A$** and **Column $j$ of $B$**. Multiply matching pairs from left-to-right (in row) and top-to-bottom (in column), then add them all up:
     $$(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{in}b_{nj}$$
   - **Concrete $2 \times 2$ walkthrough:**
     $$\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} = \begin{pmatrix} 1(5)+2(7) & 1(6)+2(8) \\ 3(5)+4(7) & 3(6)+4(8) \end{pmatrix} = \begin{pmatrix} 19 & 22 \\ 43 & 50 \end{pmatrix}$$
   - **Huge Difference from Numbers:**
     1. **Not commutative in general:** Usually $AB \neq BA$ (sometimes $BA$ isn't even defined!).
     2. **Zero-product rule FAILS:** It is possible to have $A \neq O$ and $B \neq O$, yet $AB = O$! Example: $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$.
     3. **Cancellation law FAILS in general:** $AB = AC$ does **NOT** guarantee $B = C$ (unless $A$ is invertible, which we learn in Topic 3.4).
     4. **Associative & Distributive DO hold:** $(AB)C = A(BC)$ and $A(B + C) = AB + AC$ (keeping left/right order untouched!).

6. **Transpose of a Matrix ($A^T$ or $A'$):**
   - Flip rows into columns (and columns into rows)! If $A$ has order $m \times n$, then $A^T$ has order $n \times m$, and $(A^T)_{ij} = a_{ji}$.
   - Example: If $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{pmatrix}$ ($2 \times 3$), then $A^T = \begin{pmatrix} 1 & 4 \\ 2 & 5 \\ 3 & 6 \end{pmatrix}$ ($3 \times 2$).
   - **Reversal Law (Socks-and-Shoes Rule):** $(AB)^T = B^T A^T$! Just like putting on socks then shoes, taking them off reverses the order.

#### Formulas, Symbols & Conditions
- Matrix multiplication entry formula (for $A_{m \times n}$ and $B_{n \times p}$):
$$(AB)_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj}$$
- Trace of an $n \times n$ square matrix $A$:
$$\operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii}$$
- Linearity and cyclic property of trace:
$$\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B), \qquad \operatorname{tr}(kA) = k\operatorname{tr}(A), \qquad \operatorname{tr}(AB) = \operatorname{tr}(BA)$$
- Fundamental transpose identities (whenever dimensions are valid):
$$(A^T)^T = A, \qquad (A \pm B)^T = A^T \pm B^T, \qquad (kA)^T = kA^T, \qquad (AB)^T = B^T A^T$$
- Extension of reversal law to three matrices:
$$(ABC)^T = C^T B^T A^T$$
- Key algebraic warning for two square matrices $A, B$ of the same order:
$$(A + B)^2 = A^2 + AB + BA + B^2$$
*(Equals $A^2 + 2AB + B^2$ ONLY when $A$ and $B$ commute, i.e., $AB = BA$! Notice $A$ and $I$ always commute, so $(A + I)^2 = A^2 + 2A + I$ is always valid.)*
- Diagonal matrix powers (for $D = \operatorname{diag}(d_1, d_2, \dots, d_n)$ and positive integer $k$):
$$D^k = \operatorname{diag}(d_1^k, d_2^k, \dots, d_n^k)$$
- Sum of squares of all entries of ANY real matrix $A$:
$$\operatorname{tr}(A^T A) = \operatorname{tr}(AA^T) = \sum_{i=1}^{m} \sum_{j=1}^{n} a_{ij}^2$$

#### Common Mistakes & Traps
- **Trap 1 (Entry-by-entry multiplication):** Multiplying matrices like addition ($a_{ij}b_{ij}$) is completely WRONG. Matrix multiplication is ALWAYS **Row × Column dot product**.
- **Trap 2 (Using $(A + B)^2 = A^2 + 2AB + B^2$ blindly):** Writing $(A+B)^2 = A^2 + 2AB + B^2$ or $(A+B)(A-B) = A^2 - B^2$ fails unless $AB = BA$. Always expand carefully as $A^2 + AB + BA + B^2$ and $A^2 - AB + BA - B^2$.
- **Trap 3 (Forgetting reversal in transpose):** Writing $(AB)^T = A^T B^T$ instead of $B^T A^T$ is a classic JEE blunder.
- **Trap 4 (Assuming $AB = O \implies A = O$ or $B = O$):** False for matrices! Two non-zero matrices can multiply to the zero matrix.
- **Trap 5 (Forgetting to distribute a scalar to every entry):** $2\begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} 2a & 2b \\ 2c & 2d \end{pmatrix}$, NOT multiplying only one row (that special rule is for *determinants*, coming in Topic 3.3!).

#### JEE Main Speed Shortcuts
- **Row-sum eigenvector trick:** If every row of a square matrix $A$ sums to the same number $c$, then $A\mathbf{u} = c\mathbf{u}$ where $\mathbf{u} = (1, 1, \dots, 1)^T$. Immediately, $A^k\mathbf{u} = c^k\mathbf{u}$! So every row of $A^k$ sums to $c^k$, and the sum of **all** entries of $A^k$ (for $n \times n$) is simply $n c^k$!
- **Trace elimination shortcut:** If a question gives linear combinations like $A + 2B = M$ and $2A - B = N$ and asks for $\operatorname{tr}(A) - \operatorname{tr}(B)$, do NOT find all 9 entries of $A$ and $B$! Just take the trace of both equations immediately and solve two Class 10 scalar equations!
- **Rank-1 matrix squaring ($a_{ij} = u_i v_j$):** If every entry splits as a product of a row-factor $u_i$ and a column-factor $v_j$ (so $A = \mathbf{u}\mathbf{v}^T$), then $A^2 = (\mathbf{u}\mathbf{v}^T)(\mathbf{u}\mathbf{v}^T) = (\mathbf{v}^T\mathbf{u}) A = \operatorname{tr}(A) \cdot A$! Saves 3 minutes of tedious $3 \times 3$ multiplication!
- **Finding $AB$ column-by-column:** Multiplying $A$ by the standard unit vector $e_j$ (a column with $1$ in row $j$ and $0$ elsewhere) simply extracts the **$j$-th column of $A$**!

---

### Solved Examples (Topic 3.1)

#### Example 1 (Basic Foundation)
**Question:** Construct a $2 \times 3$ matrix $A = [a_{ij}]$ whose entries are given by $a_{ij} = 2i - j + 1$. Also write its transpose $A^T$ and state the order of $A^T$.
**Solution:**
- Step 1: A $2 \times 3$ matrix has $i \in \{1, 2\}$ (2 rows) and $j \in \{1, 2, 3\}$ (3 columns).
- Step 2: Compute Row 1 ($i = 1$):
  - $a_{11} = 2(1) - 1 + 1 = 2$
  - $a_{12} = 2(1) - 2 + 1 = 1$
  - $a_{13} = 2(1) - 3 + 1 = 0$
- Step 3: Compute Row 2 ($i = 2$):
  - $a_{21} = 2(2) - 1 + 1 = 4$
  - $a_{22} = 2(2) - 2 + 1 = 3$
  - $a_{23} = 2(2) - 3 + 1 = 2$
- Step 4: Write $A = \begin{pmatrix} 2 & 1 & 0 \\ 4 & 3 & 2 \end{pmatrix}$.
- Step 5: Swap rows into columns to get $A^T = \begin{pmatrix} 2 & 4 \\ 1 & 3 \\ 0 & 2 \end{pmatrix}$, which has order $3 \times 2$.

#### Example 2 (Basic Foundation)
**Question:** Find the real values of $x, y, z, w$ if $\begin{pmatrix} x - y & 2x + z \\ 2x - y & 3z + w \end{pmatrix} = \begin{pmatrix} -1 & 5 \\ 0 & 13 \end{pmatrix}$.
**Solution:**
- Step 1: Both matrices are $2 \times 2$. Equate corresponding entries:
  - $x - y = -1$ (Eq 1)
  - $2x - y = 0$ (Eq 2)
  - $2x + z = 5$ (Eq 3)
  - $3z + w = 13$ (Eq 4)
- Step 2: Subtract Eq 1 from Eq 2: $(2x - y) - (x - y) = 0 - (-1) \implies x = 1$.
- Step 3: Substitute $x = 1$ into Eq 1: $1 - y = -1 \implies y = 2$.
- Step 4: Substitute $x = 1$ into Eq 3: $2(1) + z = 5 \implies z = 3$.
- Step 5: Substitute $z = 3$ into Eq 4: $3(3) + w = 13 \implies w = 4$.
- Final Answer: $x = 1,\ y = 2,\ z = 3,\ w = 4$.

#### Example 3 (Application)
**Question:** Let $A = \begin{pmatrix} 1 & -2 \\ 3 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 2 & 1 \\ -1 & 4 \end{pmatrix}$. Compute both $AB$ and $BA$ to verify whether $AB = BA$, and check $\operatorname{tr}(AB) = \operatorname{tr}(BA)$.
**Solution:**
- Step 1: Compute $AB$:
  $$AB = \begin{pmatrix} 1(2) + (-2)(-1) & 1(1) + (-2)(4) \\ 3(2) + 0(-1) & 3(1) + 0(4) \end{pmatrix} = \begin{pmatrix} 4 & -7 \\ 6 & 3 \end{pmatrix}$$
- Step 2: Compute $BA$:
  $$BA = \begin{pmatrix} 2(1) + 1(3) & 2(-2) + 1(0) \\ (-1)(1) + 4(3) & (-1)(-2) + 4(0) \end{pmatrix} = \begin{pmatrix} 5 & -4 \\ 11 & 2 \end{pmatrix}$$
- Step 3: Clearly $AB \neq BA$ (different entries).
- Step 4: Check traces: $\operatorname{tr}(AB) = 4 + 3 = 7$ and $\operatorname{tr}(BA) = 5 + 2 = 7$. They match perfectly!

#### Example 4 (Application)
**Question:** If $A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 0 & -1 \\ 2 & 5 & 3 \end{pmatrix}$, verify that $(AB)^T = B^T A^T$.
**Solution:**
- Step 1: Check orders: $A$ is $2 \times 2$ and $B$ is $2 \times 3$, so $AB$ is $2 \times 3$, and $(AB)^T$ is $3 \times 2$.
- Step 2: Compute $AB$:
  $$AB = \begin{pmatrix} 2(1)+3(2) & 2(0)+3(5) & 2(-1)+3(3) \\ 1(1)+4(2) & 1(0)+4(5) & 1(-1)+4(3) \end{pmatrix} = \begin{pmatrix} 8 & 15 & 7 \\ 9 & 20 & 11 \end{pmatrix}$$
- Step 3: Transpose $AB$: $(AB)^T = \begin{pmatrix} 8 & 9 \\ 15 & 20 \\ 7 & 11 \end{pmatrix}$.
- Step 4: Compute $B^T$ ($3 \times 2$) and $A^T$ ($2 \times 2$), then multiply:
  $$B^T A^T = \begin{pmatrix} 1 & 2 \\ 0 & 5 \\ -1 & 3 \end{pmatrix} \begin{pmatrix} 2 & 1 \\ 3 & 4 \end{pmatrix} = \begin{pmatrix} 2+6 & 1+8 \\ 0+15 & 0+20 \\ -2+9 & -1+12 \end{pmatrix} = \begin{pmatrix} 8 & 9 \\ 15 & 20 \\ 7 & 11 \end{pmatrix}$$
- Step 5: Both sides match exactly: $(AB)^T = B^T A^T$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $A = [a_{ij}]$ be a $3 \times 3$ matrix with $a_{ij} = 2^{i+j-2}$. Find the sum of all entries in the second row of $A^2$.
**Solution:**
- Step 1: Write $A$ explicitly ($i, j \in \{1, 2, 3\}$):
  - Row 1 ($i = 1$): $(2^0, 2^1, 2^2) = (1, 2, 4)$
  - Row 2 ($i = 2$): $(2^1, 2^2, 2^3) = (2, 4, 8)$
  - Row 3 ($i = 3$): $(2^2, 2^3, 2^4) = (4, 8, 16)$
- Step 2: Notice the rank-1 shortcut! $a_{ij} = 2^{i-1} \cdot 2^{j-1} = u_i u_j$ with $\mathbf{u} = (1, 2, 4)^T$, so $A = \mathbf{u}\mathbf{u}^T$.
- Step 3: Therefore $A^2 = (\mathbf{u}^T \mathbf{u}) A = (1^2 + 2^2 + 4^2) A = (1 + 4 + 16) A = 21A$.
- Step 4: Sum of Row 2 of $A$ is $2 + 4 + 8 = 14$.
- Step 5: Multiply by $21$: sum of Row 2 of $A^2$ $= 21 \times 14 = 294$.
- *(Quick verification: entry $(A^2)_{21} = 2(1)+4(2)+8(4) = 42 = 21 \times 2$; $(A^2)_{22} = 84 = 21 \times 4$; $(A^2)_{23} = 168 = 21 \times 8$. Total $= 42 + 84 + 168 = 294$!)*

---

### Try These (Topic 3.1)

1. **[Conceptual]** If a matrix has $12$ elements, how many different possible orders $(m \times n)$ can it have?
a) $4$
b) $5$
c) $6$
d) $8$

2. **[Conceptual]** If $A$ has order $2 \times 4$, $B$ has order $4 \times 3$, and $C$ has order $3 \times 5$, then the order of the product $(AB)C$ is:
a) $2 \times 5$
b) $4 \times 5$
c) $2 \times 3$
d) Not defined

3. **[Conceptual]** Which of the following statements about a $3 \times 3$ matrix $A = [a_{ij}]$ is always TRUE for an **identity matrix** $I_3$?
a) $a_{ij} = 1$ for all $i, j$
b) $a_{ij} = 1$ when $i = j$, and $a_{ij} = 0$ when $i \neq j$
c) $a_{ij} = 0$ when $i = j$, and $a_{ij} = 1$ when $i \neq j$
d) $a_{ij} = 1$ when $i \le j$, and $a_{ij} = 0$ when $i > j$

4. **[Conceptual]** If $A = \begin{pmatrix} 2 & -1 \\ 3 & 4 \end{pmatrix}$ and $B = \begin{pmatrix} 1 & 5 \\ -2 & 0 \end{pmatrix}$, then $2A - 3B$ equals:
a) $\begin{pmatrix} 1 & -17 \\ 12 & 8 \end{pmatrix}$
b) $\begin{pmatrix} 1 & 13 \\ 0 & 8 \end{pmatrix}$
c) $\begin{pmatrix} 7 & -17 \\ 0 & 8 \end{pmatrix}$
d) $\begin{pmatrix} 1 & -13 \\ 12 & 8 \end{pmatrix}$

5. **[Conceptual]** If $\begin{pmatrix} a + b & 2 \\ 5 & ab \end{pmatrix} = \begin{pmatrix} 6 & 2 \\ 5 & 8 \end{pmatrix}$, then the value of $a^2 + b^2$ is:
a) $20$
b) $28$
c) $36$
d) $16$

6. **[Conceptual]** If $A$ is a $3 \times 2$ matrix and $B$ is a $2 \times 3$ matrix, which of the following products is NOT defined?
a) $AB$
b) $BA$
c) $A^T B^T$
d) $B A^T$

7. **[Conceptual]** The product $\begin{pmatrix} 1 & 2 & 3 \end{pmatrix} \begin{pmatrix} 4 \\ 5 \\ 6 \end{pmatrix}$ is a matrix of order $1 \times 1$ equal to:
a) $\begin{pmatrix} 4 & 10 & 18 \end{pmatrix}$
b) $\begin{pmatrix} 32 \end{pmatrix}$
c) $\begin{pmatrix} 30 \end{pmatrix}$
d) $\begin{pmatrix} 4 \\ 10 \\ 18 \end{pmatrix}$

8. **[Conceptual]** If $A$ and $B$ are two square matrices of order $2$ such that $AB = O$ (the zero matrix), which statement must be TRUE?
a) Either $A = O$ or $B = O$
b) Both $A = O$ and $B = O$
c) It is possible that both $A \neq O$ and $B \neq O$
d) $BA$ must also equal $O$

9. **[Conceptual]** For two matrices $A$ and $B$ of order $3$, if $A = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 3 & 0 \\ -1 & 4 & 5 \end{pmatrix}$, then $\operatorname{tr}(A^T)$ equals:
a) $6$
b) $9$
c) $10$
d) $0$

10. **[Conceptual]** If $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, then $(AB)^T$ equals:
a) $\begin{pmatrix} 2 & 4 \\ 1 & 3 \end{pmatrix}$
b) $\begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$
c) $\begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$
d) $\begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix}$

11. **[JEE Main 2025 Jan]** Let $A = [a_{ij}]$ be a $3 \times 3$ matrix such that $A \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$, $A \begin{pmatrix} 4 \\ 1 \\ 3 \end{pmatrix} = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ and $A \begin{pmatrix} 2 \\ 1 \\ 2 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$. Then $a_{23}$ equals:
a) $-1$
b) $2$
c) $1$
d) $0$

12. **[JEE Main 2025 Jan]** Let $A = [a_{ij}]$ be a matrix of order $3 \times 3$, with $a_{ij} = (\sqrt{2})^{i+j}$. If the sum of all the elements in the third row of $A^2$ is $\alpha + \beta\sqrt{2}$ ($\alpha, \beta \in \mathbb{Z}$), then $\alpha + \beta$ is equal to:
a) $280$
b) $224$
c) $210$
d) $168$

13. **[JEE Main 2021 Mar — 18 Mar Shift 1]** Let $A + 2B = \begin{pmatrix} 1 & 2 & 0 \\ 6 & -3 & 3 \\ -5 & 3 & 1 \end{pmatrix}$ and $2A - B = \begin{pmatrix} 2 & -1 & 5 \\ 2 & -1 & 6 \\ 0 & 1 & 2 \end{pmatrix}$. If $\operatorname{Tr}(A)$ denotes the sum of all diagonal elements of the matrix $A$, then $\operatorname{Tr}(A) - \operatorname{Tr}(B)$ has value equal to:
a) $1$
b) $2$
c) $0$
d) $3$

14. **[JEE Main 2021 Jul — 22 Jul Shift 1]** Let $A = [a_{ij}]$ be a real matrix of order $3 \times 3$, such that $a_{i1} + a_{i2} + a_{i3} = 1$, for $i = 1, 2, 3$. Then, the sum of all the entries of the matrix $A^3$ is equal to:
a) $2$
b) $1$
c) $3$
d) $9$

15. **[JEE Main 2021 Feb — 25 Feb Shift 2]** If for the matrix $A = \begin{pmatrix} 1 & -\alpha \\ \alpha & \beta \end{pmatrix}$, $AA^T = I_2$, then the value of $\alpha^4 + \beta^4$ is:
a) $1$
b) $3$
c) $2$
d) $4$

### Answer Key (Topic 3.1)

1. c
2. a
3. b
4. a
5. a
6. d
7. b
8. c
9. b
10. a
11. a
12. b
13. b
14. c
15. a

### Step-by-Step Solutions (Topic 3.1)

1. **c:** Possible orders correspond to ordered factor pairs $(m, n)$ with $mn = 12$: $1 \times 12$, $2 \times 6$, $3 \times 4$, $4 \times 3$, $6 \times 2$, and $12 \times 1$. That is $6$ distinct orders.
2. **a:** $A_{2 \times 4} B_{4 \times 3}$ gives $AB$ of order $2 \times 3$ (inner $4$'s match). Then $(AB)_{2 \times 3} C_{3 \times 5}$ gives $(AB)C$ of order $2 \times 5$ (inner $3$'s match).
3. **b:** By definition, $I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, so diagonal entries ($i = j$) are $1$ and off-diagonal entries ($i \neq j$) are $0$.
4. **a:** Multiply every entry first: $2A = \begin{pmatrix} 4 & -2 \\ 6 & 8 \end{pmatrix}$ and $3B = \begin{pmatrix} 3 & 15 \\ -6 & 0 \end{pmatrix}$. Subtract entry-by-entry: $\begin{pmatrix} 4-3 & -2-15 \\ 6-(-6) & 8-0 \end{pmatrix} = \begin{pmatrix} 1 & -17 \\ 12 & 8 \end{pmatrix}$.
5. **a:** By matrix equality, $a + b = 6$ and $ab = 8$. Using the Class 10 identity: $a^2 + b^2 = (a + b)^2 - 2ab = 6^2 - 2(8) = 36 - 16 = 20$.
6. **d:** Check orders: $A$ is $3 \times 2$, $B$ is $2 \times 3$, so $A^T$ is $2 \times 3$ and $B^T$ is $3 \times 2$.
   - $AB$: $(3 \times 2)(2 \times 3) \to$ defined ($3 \times 3$).
   - $BA$: $(2 \times 3)(3 \times 2) \to$ defined ($2 \times 2$).
   - $A^T B^T$: $(2 \times 3)(3 \times 2) \to$ defined ($2 \times 2$).
   - $BA^T$: $(2 \times 3)(2 \times 3) \to$ inner numbers $3 \neq 2$, so **NOT defined**.
7. **b:** Order is $(1 \times 3)(3 \times 1) = 1 \times 1$. Single entry $= 1(4) + 2(5) + 3(6) = 4 + 10 + 18 = 32$.
8. **c:** The zero-product property fails for matrices! For instance, $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ are both non-zero, yet $AB = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ (and notice $BA = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix} \neq O$!).
9. **b:** Transposing swaps off-diagonal entries and keeps diagonal entries unchanged, so $\operatorname{tr}(A^T) = \operatorname{tr}(A) = 1 + 3 + 5 = 9$.
10. **a:** Multiply first: $AB = \begin{pmatrix} 1(0)+2(1) & 1(1)+2(0) \\ 3(0)+4(1) & 3(1)+4(0) \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$. Then transpose: $(AB)^T = \begin{pmatrix} 2 & 4 \\ 1 & 3 \end{pmatrix}$. *(Note: multiplying by $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ on the right simply swaps the two columns of $A$!)*
11. **a:** Let the second row of $A$ be $(a_{21}, a_{22}, a_{23})$. Multiply just this row by each column vector and equate to the second entry on the right:
    - From $A(0,1,0)^T = (0,0,1)^T$: $a_{22} = 0$.
    - From $A(4,1,3)^T = (0,1,0)^T$: $4a_{21} + a_{22} + 3a_{23} = 1 \implies 4a_{21} + 3a_{23} = 1$.
    - From $A(2,1,2)^T = (1,0,0)^T$: $2a_{21} + a_{22} + 2a_{23} = 0 \implies a_{21} = -a_{23}$.
    Substitute $a_{21} = -a_{23}$ into the previous equation: $-4a_{23} + 3a_{23} = 1 \implies -a_{23} = 1 \implies a_{23} = -1$.
12. **b:** Use the rank-1 shortcut! $a_{ij} = (\sqrt{2})^i (\sqrt{2})^j = u_i u_j$, where $\mathbf{u} = (\sqrt{2},\ 2,\ 2\sqrt{2})^T$. So $A = \mathbf{u}\mathbf{u}^T$, giving:
    $$A^2 = (\mathbf{u}^T\mathbf{u}) A = \left[(\sqrt{2})^2 + 2^2 + (2\sqrt{2})^2\right] A = (2 + 4 + 8) A = 14A$$
    The third row of $A$ is $((\sqrt{2})^4, (\sqrt{2})^5, (\sqrt{2})^6) = (4, 4\sqrt{2}, 8)$, whose sum is $12 + 4\sqrt{2}$. Multiplying by $14$ gives the third-row sum of $A^2$: $14(12 + 4\sqrt{2}) = 168 + 56\sqrt{2}$. Comparing with $\alpha + \beta\sqrt{2}$ gives $\alpha = 168, \beta = 56$, so $\alpha + \beta = 224$.
13. **b:** Use the trace shortcut—never compute all 9 entries!
    - $\operatorname{Tr}(A) + 2\operatorname{Tr}(B) = 1 + (-3) + 1 = -1$ (Eq 1)
    - $2\operatorname{Tr}(A) - \operatorname{Tr}(B) = 2 + (-1) + 2 = 3$ (Eq 2)
    Multiply Eq 2 by $2$ and add to Eq 1: $5\operatorname{Tr}(A) = -1 + 6 = 5 \implies \operatorname{Tr}(A) = 1$. Substitute into Eq 1: $1 + 2\operatorname{Tr}(B) = -1 \implies \operatorname{Tr}(B) = -1$. Therefore $\operatorname{Tr}(A) - \operatorname{Tr}(B) = 1 - (-1) = 2$.
14. **c:** Let $\mathbf{u} = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$. The row-sum condition says exactly $A\mathbf{u} = \begin{pmatrix} a_{11}+a_{12}+a_{13} \\ a_{21}+a_{22}+a_{23} \\ a_{31}+a_{32}+a_{33} \end{pmatrix} = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} = \mathbf{u}$. Multiply repeatedly by $A$: $A^2\mathbf{u} = A(A\mathbf{u}) = A\mathbf{u} = \mathbf{u}$, and $A^3\mathbf{u} = A\mathbf{u} = \mathbf{u}$. Thus every row of $A^3$ sums to $1$, so the sum of all entries of $A^3$ is $1 + 1 + 1 = 3$.
15. **a:** Compute $AA^T$:
    $$AA^T = \begin{pmatrix} 1 & -\alpha \\ \alpha & \beta \end{pmatrix} \begin{pmatrix} 1 & \alpha \\ -\alpha & \beta \end{pmatrix} = \begin{pmatrix} 1 + \alpha^2 & \alpha - \alpha\beta \\ \alpha - \alpha\beta & \alpha^2 + \beta^2 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$$
    From the $(1, 1)$ entry: $1 + \alpha^2 = 1 \implies \alpha^2 = 0 \implies \alpha = 0$. From the $(2, 2)$ entry: $0 + \beta^2 = 1 \implies \beta^4 = (\beta^2)^2 = 1$. Therefore $\alpha^4 + \beta^4 = 0 + 1 = 1$.

---

## Topic 3.2: Symmetric, Skew-Symmetric Matrices, Special Matrices & Matrix Powers (Cayley–Hamilton $2 \times 2$ / Pattern)

### Full Detailed Explanation

#### Everyday Intuition
Look at a railway distance chart between three cities—Delhi, Agra, and Jaipur:
- The distance from Delhi to Agra equals the distance from Agra to Delhi! So if you fold the chart across its top-left to bottom-right diagonal, matching numbers sit right on top of each other. That is a **symmetric matrix** ($A^T = A$).
- Now picture a net profit/loss chart between three friends who owe money to each other: if Aarav owes Diya ₹50 (`+50`), then Diya's balance toward Aarav is `-50`, and everyone owes themselves `0`! Mirror-image entries have opposite signs and the diagonal is all zeros. That is a **skew-symmetric matrix** ($A^T = -A$).

And when JEE asks for $A^{50}$ or $A^{2025}$, nobody expects you to multiply a matrix 2025 times! You look for a **pattern**, split $A = I + N$ where $N^2 = O$, or use the magical **Cayley–Hamilton rule** (every square matrix obeys its own tiny quadratic/cubic equation!).

#### Step-by-Step Concept Mechanism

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

1. **Symmetric Matrix ($A^T = A$):**
   - Must be a square matrix where every entry equals its mirror image across the main diagonal: $a_{ij} = a_{ji}$ for all $i, j$.
   - The diagonal entries $a_{11}, a_{22}, \dots, a_{nn}$ can be **anything**.
   - **Counting free entries:** For an $n \times n$ symmetric matrix, once you pick the $n$ diagonal entries and the $\frac{n(n-1)}{2}$ entries above the diagonal, the lower half is automatically fixed! Total independent entries $= n + \frac{n(n-1)}{2} = \frac{n(n+1)}{2}$. (For $n = 2$: $3$ free entries; for $n = 3$: $6$ free entries.)

2. **Skew-Symmetric Matrix ($A^T = -A$):**
   - Must be a square matrix where $a_{ij} = -a_{ji}$ for all $i, j$.
   - **Why MUST every diagonal entry be $0$?** Put $i = j$: $a_{ii} = -a_{ii} \implies 2a_{ii} = 0 \implies a_{ii} = 0$!
   - **Counting free entries:** Only entries strictly above the diagonal are free, so there are $\frac{n(n-1)}{2}$ independent entries. (For $n = 2$: $1$ free entry; for $n = 3$: $3$ free entries.)
   - **Famous determinant fact (proven in Topic 3.3):** The determinant of every **odd-order** skew-symmetric matrix ($3 \times 3$, $5 \times 5$, …) is ALWAYS $0$! The determinant of a real $2 \times 2$ skew-symmetric matrix $\begin{pmatrix} 0 & b \\ -b & 0 \end{pmatrix}$ is $b^2 \ge 0$ (a perfect square!).

3. **Unique Decomposition Theorem:**
   - Every square matrix $A$ can be written in **exactly one way** as $A = P + Q$, where $P$ is symmetric and $Q$ is skew-symmetric:
     $$P = \frac{A + A^T}{2} \quad (\text{symmetric}), \qquad Q = \frac{A - A^T}{2} \quad (\text{skew-symmetric})$$
   - Quick check: $P + Q = \frac{A + A^T + A - A^T}{2} = A$, $P^T = \frac{A^T + A}{2} = P$, and $Q^T = \frac{A^T - A}{2} = -Q$!

4. **Building Symmetric/Skew-Symmetric Matrices from ANY Matrix:**
   - For ANY matrix $A$ (even rectangular!), $AA^T$ and $A^T A$ are **always symmetric**: $(AA^T)^T = (A^T)^T A^T = AA^T$.
   - For ANY square matrix $A$: $A + A^T$ is always symmetric, and $A - A^T$ is always skew-symmetric.
   - If $A$ and $B$ are symmetric of the same order:
     - $A + B$ and $A - B$ are symmetric.
     - $AB + BA$ is **symmetric**: $(AB+BA)^T = B^T A^T + A^T B^T = BA + AB$.
     - $AB - BA$ is **skew-symmetric**: $(AB-BA)^T = BA - AB = -(AB - BA)$.
     - $AB$ is symmetric **if and only if** $AB = BA$ ($A$ and $B$ commute).
   - For ANY square matrix $B$ and symmetric matrix $A$: $B^T A B$ is symmetric. If $A$ is skew-symmetric, $B^T A B$ is skew-symmetric.

5. **Four VIP Special Square Matrices:**
   - **Idempotent ($A^2 = A$):** Then $A^3 = A^4 = \dots = A^n = A$ for all $n \ge 1$! And $(I - A)$ is also idempotent.
   - **Involutory ($A^2 = I$):** Notice $A$ is its own inverse! Even powers give $I$, odd powers give $A$.
   - **Nilpotent of index $k$ ($A^k = O$, $A^{k-1} \neq O$):** Crucial for JEE! If $A = I + N$ with $N^2 = O$, then using the binomial expansion (valid because $I$ and $N$ commute!):
     $$(I + N)^n = I + nN$$
     And if $N^3 = O$, then $(I + N)^n = I + nN + \frac{n(n-1)}{2} N^2$!
   - **Orthogonal ($AA^T = A^T A = I$):** So $A^T$ is the exact inverse of $A$! Standard example: the 2D rotation matrix $R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$, which obeys $R(\theta)^n = R(n\theta)$!

6. **Cayley–Hamilton Theorem (for $2 \times 2$ and $3 \times 3$):**
   - For any $2 \times 2$ matrix $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, define its **characteristic equation** by $\det(A - \lambda I) = 0$:
     $$(a - \lambda)(d - \lambda) - bc = 0 \implies \lambda^2 - (a + d)\lambda + (ad - bc) = 0$$
   - Replacing $\lambda$ by $A$ and the constant by $I$ gives a **guaranteed matrix identity**:
     $$A^2 - \operatorname{tr}(A)\, A + \det(A)\, I = O$$
   - Why is this a superpower? Because you can instantly rewrite $A^2 = \operatorname{tr}(A)A - \det(A)I$, turning high powers like $A^5, A^6, \dots$ into simple multiples of $A$ and $I$!
   - Similarly, for a $3 \times 3$ matrix $A$, $\lambda^3 - c_1 \lambda^2 + c_2 \lambda - c_3 = 0$ gives $A^3 - c_1 A^2 + c_2 A - c_3 I = O$, where:
     - $c_1 = \operatorname{tr}(A) = a_{11} + a_{22} + a_{33}$ (sum of diagonal entries),
     - $c_2 =$ sum of the three $2 \times 2$ principal minors,
     - $c_3 = \det(A)$.
   - *(Note: The coefficient of $A^2$ gives $-\operatorname{tr}(A)$ and the constant gives $-\det(A)$—JEE loves testing this directly!)*

#### Formulas, Symbols & Conditions
- Unique symmetric + skew-symmetric decomposition (for any square matrix $A$):
$$A = P + Q, \qquad P = \frac{A + A^T}{2}, \qquad Q = \frac{A - A^T}{2}$$
- Number of independent entries in an $n \times n$ matrix:
  - Symmetric: $\frac{n(n + 1)}{2}$
  - Skew-symmetric (real): $\frac{n(n - 1)}{2}$
- Binomial expansion when $A$ and $B$ commute ($AB = BA$, especially $B = I$):
$$(I + A)^n = I + {}^nC_1 A + {}^nC_2 A^2 + \dots + {}^nC_n A^n$$
- Special case for idempotent matrix ($A^2 = A$):
$$(I + A)^n = I + (2^n - 1)A \quad (n \ge 1)$$
- Special case for nilpotent matrix ($N^2 = O$):
$$(I + N)^n = I + nN \quad (\text{for all } n \in \mathbb{Z}!)$$
- Rotation matrix power ($R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$):
$$R(\theta) R(\phi) = R(\theta + \phi), \qquad [R(\theta)]^n = R(n\theta)$$
- Cayley–Hamilton Theorem for $2 \times 2$ matrix $A$:
$$A^2 - \operatorname{tr}(A)\,A + \det(A)\,I = O$$
- Cayley–Hamilton Theorem for $3 \times 3$ matrix $A$:
$$A^3 - \operatorname{tr}(A)\,A^2 + (\text{sum of principal } 2 \times 2 \text{ minors})\,A - \det(A)\,I = O$$

#### Common Mistakes & Traps
- **Trap 1 (Forgetting $0$'s on the diagonal of skew-symmetric):** A matrix with non-zero diagonal entries can NEVER be skew-symmetric (over real numbers or complex numbers).
- **Trap 2 (Thinking $AB$ is symmetric whenever $A, B$ are symmetric):** False! $(AB)^T = B^T A^T = BA$, which equals $AB$ *only* if $AB = BA$.
- **Trap 3 (Mixing up $P$ and $Q$ in $(I + A)^8$):** Always double-check whether $A^2 = A$ (gives $I + (2^n - 1)A$) or $A^2 = O$ (gives $I + nA$)!
- **Trap 4 (Wrong signs in Cayley–Hamilton):** Remember the alternating signs! For $2 \times 2$: $+A^2 - \operatorname{tr}(A)A + \det(A)I = O$. For $3 \times 3$: $+A^3 - \operatorname{tr}(A)A^2 + c_2 A - \det(A)I = O$. Notice if a question writes $A^3 = 4A^2 - A - 21I$, move EVERYTHING to the left first: $A^3 - 4A^2 + A + 21I = O$, so $\operatorname{tr}(A) = 4$ and $\det(A) = -21$!
- **Trap 5 (Counting skew-symmetric matrices from a set without $0$):** If entries must come from $\{-3, -2, -1, 1, 2\}$ (which has NO zero), there are **ZERO** skew-symmetric matrices!

#### JEE Main Speed Shortcuts
- **Similarity / Sandwich cancellation ($PQ P^{-1}$):** If $B = PAP^{-1}$ (or $PAP^T$ where $P$ is orthogonal, so $P^T = P^{-1}$), then middle $P^{-1}P = I$ pairs cancel like dominoes! Immediately:
  $$B^n = P A^n P^{-1}$$
  Never compute $B$ first! Compute $A^n$ directly (and notice $\operatorname{tr}(B^n) = \operatorname{tr}(A^n)$!).
- **Split upper-triangular unit matrices as $I + N$:** For $A = \begin{pmatrix} 1 & a & b \\ 0 & 1 & c \\ 0 & 0 & 1 \end{pmatrix}$, write $A = I + N$. Then $N^2 = \begin{pmatrix} 0 & 0 & ac \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ and $N^3 = O$! So:
  $$A^n = \begin{pmatrix} 1 & na & nb + \frac{n(n-1)}{2}ac \\ 0 & 1 & nc \\ 0 & 0 & 1 \end{pmatrix}$$
  Takes 5 seconds for $A^{20}$ or $A^{50}$!
- **Instant $2 \times 2$ power formula when $A^2 = I + \text{etc.}$:** First compute $\operatorname{tr}(A)$ and $\det(A)$, write $A^2 = tA - dI$, and step up linearly (Fibonacci-style!).
- **Idempotent check:** A $2 \times 2$ matrix with $\det(A) = 0$ and $\operatorname{tr}(A) = 1$ is **automatically idempotent** ($A^2 = A$)! Proof: Cayley–Hamilton gives $A^2 - 1 \cdot A + 0 \cdot I = O \implies A^2 = A$!

---

### Solved Examples (Topic 3.2)

#### Example 1 (Basic Foundation)
**Question:** Express $A = \begin{pmatrix} 4 & 2 \\ 6 & 8 \end{pmatrix}$ as the sum of a symmetric matrix $P$ and a skew-symmetric matrix $Q$.
**Solution:**
- Step 1: Find transpose: $A^T = \begin{pmatrix} 4 & 6 \\ 2 & 8 \end{pmatrix}$.
- Step 2: Symmetric part $P = \frac{1}{2}(A + A^T) = \frac{1}{2} \begin{pmatrix} 8 & 8 \\ 8 & 16 \end{pmatrix} = \begin{pmatrix} 4 & 4 \\ 4 & 8 \end{pmatrix}$. Notice $P^T = P$.
- Step 3: Skew-symmetric part $Q = \frac{1}{2}(A - A^T) = \frac{1}{2} \begin{pmatrix} 0 & -4 \\ 4 & 0 \end{pmatrix} = \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}$. Notice $Q^T = -Q$ and diagonal is $0$.
- Step 4: Check sum: $P + Q = \begin{pmatrix} 4+0 & 4-2 \\ 4+2 & 8+0 \end{pmatrix} = \begin{pmatrix} 4 & 2 \\ 6 & 8 \end{pmatrix} = A$.

#### Example 2 (Basic Foundation)
**Question:** If $A$ and $B$ are symmetric matrices of the same order, prove that $AB - BA$ is skew-symmetric.
**Solution:**
- Step 1: Given $A^T = A$ and $B^T = B$.
- Step 2: Take the transpose of $M = AB - BA$:
  $$M^T = (AB - BA)^T = (AB)^T - (BA)^T = B^T A^T - A^T B^T$$
- Step 3: Substitute $A^T = A$ and $B^T = B$:
  $$M^T = BA - AB = -(AB - BA) = -M$$
- Step 4: Since $M^T = -M$, $AB - BA$ is skew-symmetric.

#### Example 3 (Application)
**Question:** Let $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Find $A^{25}$, and find the sum of all entries of $A^{25}$.
**Solution:**
- Step 1: Write $A = I + N$, where $N = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$.
- Step 2: Compute $N^2 = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = O$.
- Step 3: Since $I$ and $N$ commute and $N^2 = N^3 = \dots = O$:
  $$A^{25} = (I + N)^{25} = I + 25N = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + \begin{pmatrix} 0 & 50 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 50 \\ 0 & 1 \end{pmatrix}$$
- Step 4: Sum of all entries $= 1 + 50 + 0 + 1 = 52$.

#### Example 4 (Application)
**Question:** Use the $2 \times 2$ Cayley–Hamilton identity on $A = \begin{pmatrix} 3 & 1 \\ 2 & 2 \end{pmatrix}$ to express $A^3$ in the form $pA + qI$, and find $p + q$.
**Solution:**
- Step 1: Trace $\operatorname{tr}(A) = 3 + 2 = 5$. Determinant $\det(A) = 3(2) - 1(2) = 4$.
- Step 2: By Cayley–Hamilton: $A^2 - 5A + 4I = O \implies A^2 = 5A - 4I$.
- Step 3: Multiply both sides by $A$:
  $$A^3 = 5A^2 - 4A = 5(5A - 4I) - 4A = 25A - 20I - 4A = 21A - 20I$$
- Step 4: Compare with $pA + qI$: $p = 21, q = -20$, so $p + q = 1$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ and $M = A + A^2 + A^3 + \dots + A^{10}$. Find the $(1, 3)$ entry of $M$.
**Solution:**
- Step 1: Write $A = I + N$, where $N = \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$.
- Step 2: Compute $N^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ and $N^3 = O$.
- Step 3: For any positive integer $k$, $A^k = (I + N)^k = I + kN + \frac{k(k-1)}{2} N^2$.
- Step 4: Extract the $(1, 3)$ entry of $A^k$: $0 + k(1) + \frac{k(k-1)}{2}(1) = \frac{k(k+1)}{2}$.
- Step 5: Sum over $k = 1$ to $10$:
  $$\sum_{k=1}^{10} \frac{k(k+1)}{2} = \frac{1}{2} \left[\frac{10(11)(21)}{6} + \frac{10(11)}{2}\right] = \frac{1}{2}(385 + 55) = \frac{440}{2} = 220$$

---

### Try These (Topic 3.2)

1. **[Conceptual]** How many independent entries are needed to completely determine a $4 \times 4$ **symmetric** matrix?
a) $6$
b) $8$
c) $10$
d) $12$

2. **[Conceptual]** If the matrix $A = \begin{pmatrix} 0 & x - 1 & 3 \\ 2 & y & -5 \\ -3 & 5 & 0 \end{pmatrix}$ is skew-symmetric, then $x + y$ equals:
a) $1$
b) $-1$
c) $2$
d) $-2$

3. **[Conceptual]** If $A$ is a $3 \times 3$ skew-symmetric matrix, then its trace $\operatorname{tr}(A)$ is always equal to:
a) $1$
b) $-1$
c) $0$
d) Cannot be determined

4. **[Conceptual]** If $A$ is a square matrix such that $A^2 = A$ (idempotent), then $(I + A)^3 - 7A$ equals:
a) $A$
b) $I - A$
c) $I$
d) $3I$

5. **[Conceptual]** If $A$ is a square matrix such that $A^2 = I$, then $(A - I)^3 + (A + I)^3 - 7A$ equals:
a) $A$
b) $-A$
c) $I$
d) $O$

6. **[Conceptual]** The number of $3 \times 3$ skew-symmetric matrices with entries from the set $\{-1, 0, 1\}$ is:
a) $9$
b) $27$
c) $81$
d) $729$

7. **[Conceptual]** If $A = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$, then $A^{20}$ equals:
a) $\begin{pmatrix} \cos^{20}\theta & -\sin^{20}\theta \\ \sin^{20}\theta & \cos^{20}\theta \end{pmatrix}$
b) $\begin{pmatrix} \cos 20\theta & -\sin 20\theta \\ \sin 20\theta & \cos 20\theta \end{pmatrix}$
c) $\begin{pmatrix} 20\cos\theta & -20\sin\theta \\ 20\sin\theta & 20\cos\theta \end{pmatrix}$
d) $\begin{pmatrix} \cos 20\theta & \sin 20\theta \\ -\sin 20\theta & \cos 20\theta \end{pmatrix}$

8. **[Conceptual]** Let $P = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$. Then $P^{12}$ equals:
a) $\begin{pmatrix} 1 & 0 \\ 36 & 1 \end{pmatrix}$
b) $\begin{pmatrix} 1 & 36 \\ 0 & 1 \end{pmatrix}$
c) $\begin{pmatrix} 1 & 0 \\ 3^{12} & 1 \end{pmatrix}$
d) $\begin{pmatrix} 12 & 0 \\ 36 & 12 \end{pmatrix}$

9. **[Conceptual]** If $A$ and $B$ are symmetric matrices of order $3$, then which matrix is ALWAYS **skew-symmetric**?
a) $AB + BA$
b) $A^2 + B^2$
c) $AB - BA$
d) $ABA$

10. **[Conceptual]** For $A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$, if $A^2 - pA + qI = O$, then $p + q$ equals:
a) $8$
b) $10$
c) $0$
d) $12$

11. **[JEE Main 2023 Apr — 13 Apr Shift 1]** The number of symmetric matrices of order $3$, with all the entries from the set $\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}$ is:
a) $6^{10}$
b) $10^6$
c) $9^{10}$
d) $10^9$

12. **[JEE Main 2021 Jul — 20 Jul Shift 1]** Let $A = \begin{pmatrix} 2 & 3 \\ a & 0 \end{pmatrix}$, $a \in \mathbb{R}$ be written as $P + Q$ where $P$ is a symmetric matrix and $Q$ is a skew-symmetric matrix. If $\det(Q) = 9$, then the modulus of the sum of all possible values of determinant of $P$ is equal to:
a) $36$
b) $24$
c) $45$
d) $18$

13. **[JEE Main 2025 Apr]** Let $A = \begin{pmatrix} \alpha & -1 \\ 6 & \beta \end{pmatrix}$, $\alpha > 0$, such that $\det(A) = 0$ and $\alpha + \beta = 1$. If $I$ denotes the $2 \times 2$ identity matrix, then the matrix $(I + A)^8$ is:
a) $\begin{pmatrix} 4 & -1 \\ 6 & -1 \end{pmatrix}$
b) $\begin{pmatrix} 257 & -64 \\ 514 & -127 \end{pmatrix}$
c) $\begin{pmatrix} 1025 & -511 \\ 2024 & -1024 \end{pmatrix}$
d) $\begin{pmatrix} 766 & -255 \\ 1530 & -509 \end{pmatrix}$

14. **[JEE Main 2025 Apr]** Let $A$ be a $3 \times 3$ real matrix such that $A^2(A - 2I) - 4(A - I) = O$, where $I$ and $O$ are the identity and null matrices, respectively. If $A^5 = \alpha A^2 + \beta A + \gamma I$, where $\alpha, \beta$ and $\gamma$ are real constants, then $\alpha + \beta + \gamma$ is equal to:
a) $12$
b) $20$
c) $76$
d) $4$

15. **[JEE Main 2026 Jan — 22 Jan Shift 1]** If $A = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}$, then the determinant of the matrix $(A^{2025} - 3A^{2024} + A^{2023})$ is:
a) $12$
b) $28$
c) $24$
d) $16$

### Answer Key (Topic 3.2)

1. c
2. b
3. c
4. c
5. a
6. b
7. b
8. a
9. c
10. b
11. b
12. a
13. d
14. a
15. d

### Step-by-Step Solutions (Topic 3.2)

1. **c:** Use $\frac{n(n+1)}{2}$ with $n = 4$: $\frac{4 \times 5}{2} = 10$ ($4$ diagonal entries $+ 6$ upper-triangular entries).
2. **b:** In a skew-symmetric matrix, every diagonal entry is $0$, so $y = 0$. Also $a_{12} = -a_{21} \implies x - 1 = -2 \implies x = -1$. Thus $x + y = -1 + 0 = -1$.
3. **c:** Every diagonal entry of a skew-symmetric matrix is $0$, so $\operatorname{tr}(A) = 0 + 0 + 0 = 0$.
4. **c:** Since $A^2 = A$, we also have $A^3 = A$. Expand $(I + A)^3$ (valid because $I$ and $A$ commute):
   $$(I + A)^3 - 7A = (I + 3A + 3A^2 + A^3) - 7A = (I + 3A + 3A + A) - 7A = I + 7A - 7A = I$$
5. **a:** Expand both cubes (since $A$ and $I$ commute):
   $$(A - I)^3 + (A + I)^3 = (A^3 - 3A^2 + 3A - I) + (A^3 + 3A^2 + 3A + I) = 2A^3 + 6A$$
   Since $A^2 = I$, we have $A^3 = A^2 A = A$. Therefore $(A - I)^3 + (A + I)^3 - 7A = 2A + 6A - 7A = A$.
6. **b:** For a $3 \times 3$ skew-symmetric matrix, the 3 diagonal entries are forced to be $0$, and the 3 lower entries are forced to be negatives of the upper entries. Only the $3$ strictly upper entries ($a_{12}, a_{13}, a_{23}$) can be chosen freely, each having $3$ choices from $\{-1, 0, 1\}$. Total $= 3^3 = 27$.
7. **b:** Rotation matrix property! $R(\theta) R(\phi) = R(\theta + \phi)$ by the compound angle formulas $\cos(\theta+\phi)$ and $\sin(\theta+\phi)$. Repeating $20$ times gives $A^{20} = \begin{pmatrix} \cos 20\theta & -\sin 20\theta \\ \sin 20\theta & \cos 20\theta \end{pmatrix}$.
8. **a:** Write $P = I + N$ with $N = \begin{pmatrix} 0 & 0 \\ 3 & 0 \end{pmatrix}$. Since $N^2 = O$, $P^{12} = I + 12N = \begin{pmatrix} 1 & 0 \\ 36 & 1 \end{pmatrix}$.
9. **c:** Given $A^T = A, B^T = B$: $(AB - BA)^T = B^T A^T - A^T B^T = BA - AB = -(AB - BA)$, so $AB - BA$ is always skew-symmetric. The other three are always symmetric!
10. **b:** By Cayley–Hamilton for $2 \times 2$: $p = \operatorname{tr}(A) = 2 + 3 = 5$ and $q = \det(A) = 2(3) - 1(1) = 5$. Thus $p + q = 5 + 5 = 10$.
11. **b:** A $3 \times 3$ symmetric matrix has $\frac{3(3+1)}{2} = 6$ independent entries ($a_{11}, a_{22}, a_{33}, a_{12}, a_{13}, a_{23}$). The remaining 3 entries are fixed by symmetry. Since each independent entry has $10$ choices from $\{0, 1, \dots, 9\}$, total matrices $= 10^6$.
12. **a:** Compute $P$ and $Q$:
    $$P = \frac{A + A^T}{2} = \begin{pmatrix} 2 & \frac{3+a}{2} \\ \frac{3+a}{2} & 0 \end{pmatrix}, \qquad Q = \frac{A - A^T}{2} = \begin{pmatrix} 0 & \frac{3-a}{2} \\ \frac{a-3}{2} & 0 \end{pmatrix}$$
    Given $\det(Q) = 9 \implies 0 - \left(\frac{3-a}{2}\right)\left(\frac{a-3}{2}\right) = \frac{(3-a)^2}{4} = 9 \implies (3-a)^2 = 36 \implies 3 - a = \pm 6$, so $a = -3$ or $a = 9$.
    Compute $\det(P) = 0 - \left(\frac{3+a}{2}\right)^2$:
    - For $a = -3$: $\det(P) = -\left(\frac{0}{2}\right)^2 = 0$.
    - For $a = 9$: $\det(P) = -\left(\frac{12}{2}\right)^2 = -36$.
    Sum of all possible values of $\det(P)$ is $0 + (-36) = -36$. Its modulus is $|-36| = 36$.
13. **d:** $\det(A) = \alpha\beta - (-1)(6) = \alpha\beta + 6 = 0 \implies \alpha\beta = -6$. Together with $\alpha + \beta = 1$, $\alpha$ and $\beta$ are roots of $t^2 - t - 6 = 0 \implies (t - 3)(t + 2) = 0$. Since $\alpha > 0$, we get $\alpha = 3$ and $\beta = -2$. So $A = \begin{pmatrix} 3 & -1 \\ 6 & -2 \end{pmatrix}$.
    Check $A^2$: since $\operatorname{tr}(A) = 1$ and $\det(A) = 0$, by Cayley–Hamilton $A^2 - A = O \implies A^2 = A$ (idempotent!).
    Therefore $(I + A)^8 = I + ({}^8C_1 + {}^8C_2 + \dots + {}^8C_8)A = I + (2^8 - 1)A = I + 255A$:
    $$(I + A)^8 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + \begin{pmatrix} 765 & -255 \\ 1530 & -510 \end{pmatrix} = \begin{pmatrix} 766 & -255 \\ 1530 & -509 \end{pmatrix}$$
14. **a:** Expand the given relation: $A^3 - 2A^2 - 4A + 4I = O \implies A^3 = 2A^2 + 4A - 4I$.
    - Multiply by $A$: $A^4 = 2A^3 + 4A^2 - 4A = 2(2A^2 + 4A - 4I) + 4A^2 - 4A = 8A^2 + 4A - 8I$.
    - Multiply by $A$ again: $A^5 = 8A^3 + 4A^2 - 8A = 8(2A^2 + 4A - 4I) + 4A^2 - 8A = 20A^2 + 24A - 32I$.
    So $\alpha = 20,\ \beta = 24,\ \gamma = -32$, and $\alpha + \beta + \gamma = 20 + 24 - 32 = 12$.
15. **d:** Factor out $A^{2023}$: $A^{2025} - 3A^{2024} + A^{2023} = A^{2023}(A^2 - 3A + I)$.
    Using the product rule for determinants (also covered in Topic 3.3), $\det(A^{2023}(A^2 - 3A + I)) = [\det(A)]^{2023} \cdot \det(A^2 - 3A + I)$.
    Here $\det(A) = 2(5) - 3(3) = 1$, so $[\det(A)]^{2023} = 1$.
    By Cayley–Hamilton, $\operatorname{tr}(A) = 7$ and $\det(A) = 1 \implies A^2 - 7A + I = O \implies A^2 + I = 7A$.
    Thus $A^2 - 3A + I = 7A - 3A = 4A$!
    Therefore $\det(4A) = 4^2 \det(A) = 16 \times 1 = 16$. *(Direct check: $A^2 = \begin{pmatrix} 13 & 21 \\ 21 & 34 \end{pmatrix}$, so $A^2 - 3A + I = \begin{pmatrix} 8 & 12 \\ 12 & 20 \end{pmatrix}$, whose determinant is $160 - 144 = 16$.)*

---

## Topic 3.3: Determinants of Order 2 and 3, Evaluation, Minors, Cofactors & Area of a Triangle

### Full Detailed Explanation

#### Everyday Intuition
Think about a **matrix** as a box holding numbers—you cannot ask "is this box greater than 5?" because a matrix is not a single number! A **determinant** takes a **square** matrix and boils it down to **one single number** (written inside straight vertical bars $|A|$ or $\det(A)$).

What does that single number *measure* in everyday geometry?
- In 2D (building directly from Class 10 coordinate geometry!), a $2 \times 2$ determinant gives the **signed area** of the parallelogram formed by two sides! Take half of its absolute value and you get the **area of a triangle**!
- If that area equals $0$, the triangle has collapsed into a flat straight line—meaning the three points are **collinear**!
- In 3D, a $3 \times 3$ determinant measures volume—and when it is $0$, the three equations in a system overlap or fail to meet at a single point (which unlocks Topic 3.5!).

#### Step-by-Step Concept Mechanism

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

1. **Determinant of Order 1 and Order 2:**
   - **Order 1:** For $A = \begin{pmatrix} a \end{pmatrix}$, $|A| = a$ (NOT absolute value! If $A = \begin{pmatrix} -5 \end{pmatrix}$, then $\det(A) = -5$).
   - **Order 2:** For $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, multiply main diagonal minus other diagonal:
     $$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$$

2. **Minors ($M_{ij}$) and Cofactors ($A_{ij}$ or $C_{ij}$):**
   - For a square matrix $A$, the **minor** $M_{ij}$ of element $a_{ij}$ is the determinant left behind after **deleting Row $i$ and Column $j$**.
   - The **cofactor** $A_{ij}$ simply attaches the checkerboard sign $(-1)^{i+j}$:
     $$A_{ij} = (-1)^{i+j} M_{ij}$$
   - Rule of thumb: if $i + j$ is **even**, keep the sign ($+M_{ij}$); if $i + j$ is **odd**, flip the sign ($-M_{ij}$).

3. **Evaluating a $3 \times 3$ Determinant (Cofactor Expansion):**
   - You can expand along **ANY row or ANY column**—you will always get the exact same number! Pick the row/column with the most **zeros** to save time.
   - Expanding along Row 1:
     $$\begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix} = a_{11}\begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix} - a_{12}\begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix} + a_{13}\begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix}$$
   - **Golden Cofactor Identity (asked directly in JEE!):**
     - Multiplying elements of a row (or column) by **their own** cofactors gives $|A|$.
     - Multiplying elements of a row (or column) by the cofactors of **a different** row (or column) ALWAYS gives $0$!

4. **Seven Essential Evaluation Properties (Make Hard $3 \times 3$'s Effortless!):**
   - **Transpose:** $|A^T| = |A|$ (rows and columns behave identically).
   - **Swap two rows (or columns):** Determinant flips sign ($|A| \to -|A|$).
   - **Two identical (or proportional) rows/columns:** Determinant equals **$0$**.
   - **Scaling ONE row (or column) by $k$:** Multiplies determinant by $k$! Therefore, scaling an ENTIRE $n \times n$ matrix by $k$ multiplies its determinant by **$k^n$**:
     $$|kA| = k^n |A|$$
   - **Adding a multiple of another row (or column) ($R_i \to R_i + kR_j$):** Determinant **does NOT change at all**! *(Caution: writing $R_i \to pR_i + kR_j$ scales the determinant by $p$!)*
   - **Splitting a row/column sum:** If one row is a sum of two parts, the determinant splits into the sum of two determinants keeping the other two rows fixed.
   - **Product rule:** $|AB| = |A||B|$ (for square matrices of the same order), and $|A^m| = |A|^m$.
   - **Triangular & Diagonal Matrices:** The determinant of any diagonal, upper-triangular, or lower-triangular matrix is simply the **product of its main diagonal entries**!

5. **Why Every Odd-Order Skew-Symmetric Determinant Is $0$:**
   - Suppose $A$ is $n \times n$ skew-symmetric ($A^T = -A$). Take determinants on both sides:
     $$|A^T| = |-A| \implies |A| = (-1)^n |A|$$
   - When $n$ is odd ($n = 3, 5, \dots$), $(-1)^n = -1$, so $|A| = -|A| \implies 2|A| = 0 \implies |A| = 0$!

6. **Area of a Triangle & Collinearity (Direct Bridge from Class 10):**
   - In Class 10, you learned: $\text{Area} = \frac{1}{2} |x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|$.
   - Expand the $3 \times 3$ determinant below along Column 1—you get that **exact** Class 10 formula!
     $$\text{Area of } \triangle ABC = \frac{1}{2} \left| \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} \right|$$
   - **Warning:** Area is ALWAYS positive (so take the outer absolute value!). **When given area $= \Delta$ and asked to find an unknown coordinate $k$, you MUST solve $\text{det} = \pm 2\Delta$ (both $+$ and $-$ signs)!**
   - **Collinearity:** Three points $(x_1, y_1), (x_2, y_2), (x_3, y_3)$ lie on the same straight line $\iff \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0$.
   - **Equation of line through $(x_1, y_1)$ and $(x_2, y_2)$:** $\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0$.

#### Formulas, Symbols & Conditions
- Determinant of order 2:
$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$$
- Cofactor definition:
$$A_{ij} = (-1)^{i+j} M_{ij}$$
- Row–cofactor orthogonality (for $n \times n$ matrix $A$):
$$\sum_{k=1}^{n} a_{ik} A_{jk} = \begin{cases} |A|, & i = j \\ 0, & i \neq j \end{cases}$$
- Key determinant scaling & product properties ($A, B$ square of order $n$):
$$|kA| = k^n |A|, \qquad |AB| = |A||B|, \qquad |A^T| = |A|, \qquad |A^m| = |A|^m$$
- Effect of row operation $R_i \to pR_i + qR_j$ ($i \neq j, p \neq 0$): multiplies determinant by $p$.
- Vandermonde determinant (appears constantly in JEE!):
$$\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (b - a)(c - a)(c - b)$$
- Circulant / cyclic determinant (classic JEE pattern):
$$\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix} = -(a^3 + b^3 + c^3 - 3abc) = -(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$$
- Area of triangle with vertices $(x_1, y_1), (x_2, y_2), (x_3, y_3)$:
$$\text{Area} = \frac{1}{2} \left| \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} \right|$$

#### Common Mistakes & Traps
- **Trap 1 (Confusing $|kA| = k^n |A|$ with $k|A|$):** For a $3 \times 3$ matrix, pulling a factor of $2$ out of a matrix determinant pulls out $2^3 = 8$, NOT $2$!
- **Trap 2 (Forgetting $\pm$ when given triangle area):** If the area is $35$, writing only $\det = +70$ loses half the valid values of $k$! Always solve BOTH $+70$ and $-70$.
- **Trap 3 (Treating determinant of sum like sum of determinants):** $|A + B| \neq |A| + |B|$ in general! You can only split **one row or one column** at a time.
- **Trap 4 (Forgetting absolute value bars vs determinant bars):** For a $1 \times 1$ matrix $[-7]$, $\det([-7]) = -7$, NOT $+7$.
- **Trap 5 (Mistaking $R_2 \to 2R_2 + 5R_3$ for unchanged determinant):** Adding $5R_3$ leaves the determinant unchanged, *but* the coefficient `2` in front of $R_2$ doubles the determinant!

#### JEE Main Speed Shortcuts
- **Plug-in simple values for polynomial identities:** If a question gives a determinant identity like $D(x) = px + q$, do NOT expand all 9 terms! Just plug in $x = 0$ (gives $q$ instantly!) and $x = 1$ (gives $p + q$ instantly!). Takes 20 seconds!
- **Make two zeros in one row/column:** Subtract $R_1$ from $R_2$ and $R_3$ ($R_2 \to R_2 - R_1$, $R_3 \to R_3 - R_1$) whenever a column has `1, 1, 1` or identical terms—collapses a $3 \times 3$ into a single $2 \times 2$!
- **AP / Linear rows collapse to zero:** If row elements form arithmetic progressions, $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_2$ produce proportional rows immediately.
- **Quick check for $3 \times 3$ with two `0`s in a row/col:** Just expand along that row/column—only ONE $2 \times 2$ calculation needed!

---

### Solved Examples (Topic 3.3)

#### Example 1 (Basic Foundation)
**Question:** Evaluate $\begin{vmatrix} 2 & -1 & 3 \\ 0 & 4 & 5 \\ -2 & 1 & 1 \end{vmatrix}$ and find the cofactor $A_{23}$.
**Solution:**
- Step 1: Expand along Column 1 (it has a $0$ in Row 2!):
  $$|A| = 2\begin{vmatrix} 4 & 5 \\ 1 & 1 \end{vmatrix} - 0 + (-2)\begin{vmatrix} -1 & 3 \\ 4 & 5 \end{vmatrix}$$
- Step 2: Evaluate each $2 \times 2$:
  - $2(4 \cdot 1 - 5 \cdot 1) = 2(4 - 5) = -2$.
  - $(-2)((-1)(5) - 3(4)) = -2(-5 - 12) = -2(-17) = 34$.
- Step 3: Total $|A| = -2 + 34 = 32$.
- Step 4: Minor $M_{23}$ (delete Row 2, Col 3): $\begin{vmatrix} 2 & -1 \\ -2 & 1 \end{vmatrix} = 2(1) - (-1)(-2) = 2 - 2 = 0$.
- Step 5: Cofactor $A_{23} = (-1)^{2+3} M_{23} = -0 = 0$.

#### Example 2 (Basic Foundation)
**Question:** Find the area of the triangle with vertices $A(3, 8)$, $B(-4, 2)$, and $C(5, 1)$.
**Solution:**
- Step 1: Set up the determinant:
  $$D = \begin{vmatrix} 3 & 8 & 1 \\ -4 & 2 & 1 \\ 5 & 1 & 1 \end{vmatrix}$$
- Step 2: Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$ to create two zeros in Column 3:
  $$D = \begin{vmatrix} 3 & 8 & 1 \\ -7 & -6 & 0 \\ 2 & -7 & 0 \end{vmatrix}$$
- Step 3: Expand along Column 3:
  $$D = 1 \cdot [(-7)(-7) - (-6)(2)] = 49 + 12 = 61$$
- Step 4: $\text{Area} = \frac{1}{2}|D| = \frac{61}{2} = 30.5\text{ sq. units}$.

#### Example 3 (Application)
**Question:** Find all values of $k$ if the area of the triangle with vertices $(k, 0)$, $(4, 0)$, and $(0, 2)$ is $4$ sq. units.
**Solution:**
- Step 1: Compute the determinant (expand along Row 2 or Col 2—Row 2 has one zero, Col 2 has two zeros!):
  $$D = \begin{vmatrix} k & 0 & 1 \\ 4 & 0 & 1 \\ 0 & 2 & 1 \end{vmatrix} = -2\begin{vmatrix} k & 1 \\ 4 & 1 \end{vmatrix} = -2(k - 4) = 8 - 2k$$
- Step 2: Area $= \frac{1}{2}|D| = 4 \implies |8 - 2k| = 8$.
- Step 3: Split into BOTH cases:
  - Case 1: $8 - 2k = 8 \implies k = 0$.
  - Case 2: $8 - 2k = -8 \implies 2k = 16 \implies k = 8$.
- Final Answer: $k = 0$ or $k = 8$.

#### Example 4 (Application)
**Question:** Without expanding directly, evaluate $D = \begin{vmatrix} 101 & 102 & 103 \\ 104 & 105 & 106 \\ 107 & 108 & 109 \end{vmatrix}$.
**Solution:**
- Step 1: Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$:
  $$D = \begin{vmatrix} 101 & 102 & 103 \\ 3 & 3 & 3 \\ 6 & 6 & 6 \end{vmatrix}$$
- Step 2: Notice Row 3 is exactly $2 \times$ Row 2 (two proportional rows!).
- Step 3: Therefore $D = 0$ instantly!

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $A$ be a $3 \times 3$ matrix with $\det(A) = 5$. Perform the operations $C_1 \to C_1 + 2C_3$ and then $R_3 \to 3R_3 - R_1$ on $A$ to get matrix $B$. Find $\det(2B^T)$.
**Solution:**
- Step 1: $C_1 \to C_1 + 2C_3$ does NOT change the determinant: still $5$.
- Step 2: $R_3 \to 3R_3 - R_1$ scales Row 3 by $3$ (subtracting $R_1$ does nothing): $\det(B) = 3 \times 5 = 15$.
- Step 3: Use $|kM| = k^n |M|$ (with $n = 3$) and $|B^T| = |B|$:
  $$\det(2B^T) = 2^3 \det(B^T) = 8 \times 15 = 120$$

---

### Try These (Topic 3.3)

1. **[Conceptual]** The value of the determinant $\begin{vmatrix} 3 & -2 \\ 5 & 4 \end{vmatrix}$ is:
a) $2$
b) $-22$
c) $22$
d) $12$

2. **[Conceptual]** If $\begin{vmatrix} x & 2 \\ 8 & x \end{vmatrix} = \begin{vmatrix} 6 & 2 \\ 18 & 6 \end{vmatrix}$, then $x$ is equal to:
a) $4$
b) $\pm 4$
c) $-4$
d) $\pm 6$

3. **[Conceptual]** For the matrix $\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$, the minor $M_{23}$ and cofactor $A_{23}$ are respectively:
a) $6, -6$
b) $-6, -6$
c) $6, 6$
d) $-6, 6$

4. **[Conceptual]** If $A$ is a square matrix of order $3$ with $|A| = 5$, then the value of $|3A|$ is:
a) $135$
b) $15$
c) $45$
d) $75$

5. **[Conceptual]** The area of the triangle whose vertices are $(1, 0)$, $(6, 0)$, and $(4, 3)$ is:
a) $15$ sq. units
b) $\frac{15}{2}$ sq. units
c) $\frac{9}{2}$ sq. units
d) $12$ sq. units

6. **[Conceptual]** If the three points $(1, 2)$, $(3, k)$, and $(5, 10)$ are collinear, then $k$ equals:
a) $4$
b) $5$
c) $6$
d) $8$

7. **[Conceptual]** If $A$ is any real skew-symmetric matrix of order $3 \times 3$, then $\det(A)$ is always equal to:
a) $0$
b) $1$
c) $-1$
d) Depends on the entries

8. **[Conceptual]** For any $3 \times 3$ matrix $A = [a_{ij}]$ with cofactors $A_{ij}$, the value of $a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23}$ is:
a) $|A|$
b) $-|A|$
c) $3|A|$
d) $0$

9. **[Conceptual]** If the area of the triangle with vertices $(2, -6)$, $(5, 4)$, and $(k, 4)$ is $35$ sq. units, then the values of $k$ are:
a) $-2$ or $12$
b) $2$ or $12$
c) $-2$ or $-12$
d) $12$ only

10. **[Conceptual]** The value of the Vandermonde determinant $\begin{vmatrix} 1 & 1 & 1 \\ 2 & 3 & 4 \\ 4 & 9 & 16 \end{vmatrix}$ is:
a) $1$
b) $-2$
c) $2$
d) $6$

11. **[JEE Main 2021 Feb — 26 Feb Shift 1]** The value of $\begin{vmatrix} (a + 1)(a + 2) & a + 2 & 1 \\ (a + 2)(a + 3) & a + 3 & 1 \\ (a + 3)(a + 4) & a + 4 & 1 \end{vmatrix}$ is:
a) $-2$
b) $(a + 1)(a + 2)(a + 3)$
c) $0$
d) $(a + 2)(a + 3)(a + 4)$

12. **[JEE Main 2021 Feb — 25 Feb Shift 2]** Let $A$ be a $3 \times 3$ matrix with $\det(A) = 4$. Let $R_i$ denote the $i$-th row of $A$. If a matrix $B$ is obtained by performing the operation $R_2 \to 2R_2 + 5R_3$ on $2A$, then $\det(B)$ is equal to:
a) $64$
b) $16$
c) $80$
d) $128$

13. **[JEE Main 2024 Apr — 08 Apr Shift 2]** If $\alpha \neq a$, $\beta \neq b$, $\gamma \neq c$ and $\begin{vmatrix} \alpha & b & c \\ a & \beta & c \\ a & b & \gamma \end{vmatrix} = 0$, then $\frac{a}{\alpha - a} + \frac{b}{\beta - b} + \frac{\gamma}{\gamma - c}$ is equal to:
a) $3$
b) $0$
c) $1$
d) $2$

14. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Among the statements:
- I: If $\begin{vmatrix} 1 & \cos\alpha & \cos\beta \\ \cos\alpha & 1 & \cos\gamma \\ \cos\beta & \cos\gamma & 1 \end{vmatrix} = \begin{vmatrix} 0 & \cos\alpha & \cos\beta \\ \cos\alpha & 0 & \cos\gamma \\ \cos\beta & \cos\gamma & 0 \end{vmatrix}$, then $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 3$.
- II: If $\begin{vmatrix} x^2 + x & x + 1 & x - 2 \\ 2x^2 + 3x - 1 & 3x & 3x - 3 \\ x^2 + 2x + 3 & 2x - 1 & 2x - 1 \end{vmatrix} = px + q$, then $p^2 = 196q^2$.
Choose the correct option:
a) only II is true
b) both are false
c) both are true
d) only I is true

15. **[JEE Main 2025 Jan]** Let $A = [a_{ij}] = \begin{pmatrix} \log_5 128 & \log_4 5 \\ \log_5 8 & \log_4 25 \end{pmatrix}$. If $A_{ij}$ is the cofactor of $a_{ij}$, $C_{ij} = \sum_{k=1}^{2} a_{ik} A_{jk}$ ($1 \le i, j \le 2$), and $C = [C_{ij}]$, then $8|C|$ is equal to:
a) $288$
b) $222$
c) $242$
d) $262$

### Answer Key (Topic 3.3)

1. c
2. b
3. d
4. a
5. b
6. c
7. a
8. d
9. a
10. c
11. a
12. a
13. b
14. b
15. c

### Step-by-Step Solutions (Topic 3.3)

1. **c:** $ad - bc = (3)(4) - (-2)(5) = 12 - (-10) = 22$.
2. **b:** LHS $= x^2 - 16$. RHS $= 6(6) - 2(18) = 36 - 36 = 0$. So $x^2 = 16 \implies x = \pm 4$.
3. **d:** Delete Row 2 and Column 3: $M_{23} = \begin{vmatrix} 1 & 2 \\ 7 & 8 \end{vmatrix} = 1(8) - 2(7) = 8 - 14 = -6$. Cofactor $A_{23} = (-1)^{2+3} M_{23} = (-1)(-6) = 6$.
4. **a:** For an $n \times n$ matrix, $|kA| = k^n |A|$. With $n = 3$ and $k = 3$: $|3A| = 3^3 \times 5 = 27 \times 5 = 135$.
5. **b:** $\text{Area} = \frac{1}{2} \left| \begin{vmatrix} 1 & 0 & 1 \\ 6 & 0 & 1 \\ 4 & 3 & 1 \end{vmatrix} \right|$. Expand along Column 2 (two zeros!): $-3 \begin{vmatrix} 1 & 1 \\ 6 & 1 \end{vmatrix} = -3(1 - 6) = 15$. Thus $\text{Area} = \frac{15}{2}$ sq. units. *(Quick Class 10 check: base on $x$-axis is $6 - 1 = 5$, height is $3$, area $= \frac{1}{2} \times 5 \times 3 = \frac{15}{2}$!)*
6. **c:** Collinear means $\begin{vmatrix} 1 & 2 & 1 \\ 3 & k & 1 \\ 5 & 10 & 1 \end{vmatrix} = 0$. Do $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$: $\begin{vmatrix} 1 & 2 & 1 \\ 2 & k - 2 & 0 \\ 4 & 8 & 0 \end{vmatrix} = 0$. Expand along Column 3: $2(8) - 4(k - 2) = 0 \implies 16 - 4k + 8 = 0 \implies 4k = 24 \implies k = 6$.
7. **a:** Since $A^T = -A$, $|A| = |A^T| = |-A| = (-1)^3 |A| = -|A| \implies 2|A| = 0 \implies |A| = 0$.
8. **d:** Row 1 entries are multiplied by Row 2 cofactors (mismatched rows!), so the sum is identically $0$.
9. **a:** Compute $D = \begin{vmatrix} 2 & -6 & 1 \\ 5 & 4 & 1 \\ k & 4 & 1 \end{vmatrix}$. Apply $R_3 \to R_3 - R_2$: $\begin{vmatrix} 2 & -6 & 1 \\ 5 & 4 & 1 \\ k - 5 & 0 & 0 \end{vmatrix}$. Expand along Row 3: $(k - 5)(-6 - 4) = -10(k - 5) = 50 - 10k$. Given $\frac{1}{2}|50 - 10k| = 35 \implies |50 - 10k| = 70 \implies |5 - k| = 7$. Thus $5 - k = 7 \implies k = -2$, or $5 - k = -7 \implies k = 12$.
10. **c:** Vandermonde formula with $a = 2, b = 3, c = 4$: $(b - a)(c - a)(c - b) = (3 - 2)(4 - 2)(4 - 3) = 1 \times 2 \times 1 = 2$.
11. **a:** Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$:
    - Row 2: $(a+2)(a+3) - (a+1)(a+2) = (a+2)(2) = 2a + 4$; $(a+3)-(a+2) = 1$; $1-1 = 0$.
    - Row 3: $(a+3)(a+4) - (a+1)(a+2) = (a^2+7a+12) - (a^2+3a+2) = 4a + 10$; $(a+4)-(a+2) = 2$; $1-1 = 0$.
    Expand along Column 3:
    $$1 \cdot \begin{vmatrix} 2a + 4 & 1 \\ 4a + 10 & 2 \end{vmatrix} = 2(2a + 4) - (4a + 10) = 4a + 8 - 4a - 10 = -2$$
12. **a:** First, $|2A| = 2^3 |A| = 8 \times 4 = 32$. Next, applying $R_2 \to 2R_2 + 5R_3$ multiplies the determinant by $2$ (adding a multiple of $R_3$ does not change it). So $\det(B) = 2 \times 32 = 64$.
13. **b:** Apply $R_1 \to R_1 - R_2$ and $R_2 \to R_2 - R_3$:
    $$\begin{vmatrix} \alpha - a & b - \beta & 0 \\ 0 & \beta - b & c - \gamma \\ a & b & \gamma \end{vmatrix} = 0$$
    Expand along Row 1:
    $$(\alpha - a)\left[\gamma(\beta - b) - b(c - \gamma)\right] - (b - \beta)\left[-a(c - \gamma)\right] = 0$$
    Note $-(b - \beta) = (\beta - b)$ and $-(c - \gamma) = (\gamma - c)$, so:
    $$\gamma(\alpha - a)(\beta - b) + b(\alpha - a)(\gamma - c) + a(\beta - b)(\gamma - c) = 0$$
    Divide every term by the non-zero product $(\alpha - a)(\beta - b)(\gamma - c)$:
    $$\frac{\gamma}{\gamma - c} + \frac{b}{\beta - b} + \frac{a}{\alpha - a} = 0$$
14. **b:** Check **Statement I**: Expand both determinants along Row 1:
    - $D_1 = 1(1 - \cos^2\gamma) - \cos\alpha(\cos\alpha - \cos\beta\cos\gamma) + \cos\beta(\cos\alpha\cos\gamma - \cos\beta) = 1 - \cos^2\alpha - \cos^2\beta - \cos^2\gamma + 2\cos\alpha\cos\beta\cos\gamma$.
    - $D_2 = 0 - \cos\alpha(0 - \cos\beta\cos\gamma) + \cos\beta(\cos\alpha\cos\gamma - 0) = 2\cos\alpha\cos\beta\cos\gamma$.
    Equating $D_1 = D_2$ gives $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1 \neq 3$. So **Statement I is false**.
    Check **Statement II** using the plug-in shortcut:
    - Put $x = 0$: $q = \begin{vmatrix} 0 & 1 & -2 \\ -1 & 0 & -3 \\ 3 & -1 & -1 \end{vmatrix} = -1(1 + 9) - 2(1 - 0) = -10 - 2 = -12$.
    - Put $x = 1$: $p + q = \begin{vmatrix} 2 & 2 & -1 \\ 4 & 3 & 0 \\ 6 & 1 & 1 \end{vmatrix} = 2(3 - 0) - 2(4 - 0) - 1(4 - 18) = 6 - 8 + 14 = 12$.
    Thus $p = 12 - (-12) = 24$. Compare $p^2 = 24^2 = 576$ with $196q^2 = 196 \times 144 = 28224$: clearly $p^2 \neq 196q^2$. So **Statement II is false**. Hence **both are false**.
15. **c:** Using the logarithm rule $\log_{b^m}(a^k) = \frac{k}{m}\log_b a$ and $\log_5 2 \cdot \log_2 5 = 1$:
    - $a_{11} = \log_5(2^7) = 7\log_5 2$, $a_{22} = \log_{2^2}(5^2) = \log_2 5 \implies a_{11}a_{22} = 7$.
    - $a_{12} = \log_{2^2}(5) = \frac{1}{2}\log_2 5$, $a_{21} = \log_5(2^3) = 3\log_5 2 \implies a_{12}a_{21} = \frac{3}{2}$.
    So $|A| = 7 - \frac{3}{2} = \frac{11}{2}$.
    By the golden cofactor property: $C_{11} = C_{22} = |A| = \frac{11}{2}$ and $C_{12} = C_{21} = 0$.
    Thus $C = \begin{pmatrix} \frac{11}{2} & 0 \\ 0 & \frac{11}{2} \end{pmatrix}$, giving $|C| = \frac{121}{4}$, and therefore $8|C| = 8 \times \frac{121}{4} = 242$.

---

## Topic 3.4: Adjoint and Inverse of a Square Matrix & Essential Determinant–Adjoint Properties

### Full Detailed Explanation

#### Everyday Intuition
In Class 10 arithmetic, you cannot "divide by $0$", and dividing by $5$ simply means multiplying by its reciprocal $5^{-1} = \frac{1}{5}$, because $5 \times \frac{1}{5} = 1$.

Matrices have **no division sign**—you can never write $\frac{B}{A}$! Instead, for a square matrix $A$, we ask: *"Is there an inverse matrix $A^{-1}$ such that $A A^{-1} = A^{-1} A = I$?"*
- The determinant $|A|$ acts like the number itself: if $|A| = 0$ (called a **singular** matrix), dividing by $|A|$ is impossible, so **$A^{-1}$ does NOT exist!**
- If $|A| \neq 0$ (called a **non-singular** matrix), $A^{-1}$ exists and is **unique**, built by dividing the **adjoint** $\operatorname{adj}(A)$ by $|A|$!

This single concept fuels **almost half of all JEE Main Matrices questions**—especially nested chains like $|\operatorname{adj}(3\operatorname{adj}(2A))|$!

#### Step-by-Step Concept Mechanism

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

1. **Adjoint of a Square Matrix ($\operatorname{adj}(A)$):**
   - Step 1: Replace every entry $a_{ij}$ of $A$ with its cofactor $A_{ij}$ to get the **cofactor matrix** $C = [A_{ij}]$.
   - Step 2: Take the **transpose** of $C$: $\operatorname{adj}(A) = C^T$ (so the $(i, j)$ entry of $\operatorname{adj}(A)$ is $A_{ji}$!).
   - **Instant $2 \times 2$ rule:** For $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, cofactors are $A_{11}=d, A_{12}=-c, A_{21}=-b, A_{22}=a$. Transpose gives:
     $$\operatorname{adj}\begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
     Just **swap** the main diagonal and **negate** the off-diagonal!

2. **Why $A \cdot \operatorname{adj}(A) = |A| I_n$ Always Holds:**
   - Look at the $(i, j)$ entry of $A \cdot \operatorname{adj}(A)$: it multiplies Row $i$ of $A$ by Column $j$ of $\operatorname{adj}(A)$, which is **Row $j$ of cofactors**!
   - By the Golden Cofactor Identity from Topic 3.3:
     - When $i = j$: the sum equals $|A|$ (diagonal entries are all $|A|$).
     - When $i \neq j$: the sum equals $0$ (all off-diagonal entries are $0$).
   - Hence $A \cdot \operatorname{adj}(A) = \operatorname{adj}(A) \cdot A = |A| I_n$!

3. **Singular vs Non-Singular & Inverse ($A^{-1}$):**
   - **Singular matrix:** $|A| = 0$ (no inverse exists).
   - **Non-singular (invertible) matrix:** $|A| \neq 0$. Divide $A \cdot \operatorname{adj}(A) = |A| I_n$ by $|A|$:
     $$A^{-1} = \frac{1}{|A|} \operatorname{adj}(A)$$
   - A square matrix is invertible **if and only if** $|A| \neq 0$.
   - If $AB = I$ for square matrices $A, B$ of the same order, then $BA = I$ automatically, and $B = A^{-1}$.

4. **How Every Single JEE Adjoint–Determinant Formula Is Derived (No Blind Memorizing!):**
   Let $A$ be an $n \times n$ matrix ($n \ge 2$):
   - Take determinants of $A \cdot \operatorname{adj}(A) = |A| I_n$:
     $$|A| \cdot |\operatorname{adj}(A)| = ||A| I_n| = |A|^n \implies |\operatorname{adj}(A)| = |A|^{n - 1}$$
     *(For $3 \times 3$: $|\operatorname{adj}(A)| = |A|^2$. For $2 \times 2$: $|\operatorname{adj}(A)| = |A|$.)*
   - Replace $A$ by $\operatorname{adj}(A)$ in $A \cdot \operatorname{adj}(A) = |A| I_n$:
     $$\operatorname{adj}(A) \cdot \operatorname{adj}(\operatorname{adj}(A)) = |\operatorname{adj}(A)| I_n = |A|^{n-1} I_n$$
     Multiply on the left by $A$ (using $A\operatorname{adj}(A) = |A|I_n$):
     $$|A| \cdot \operatorname{adj}(\operatorname{adj}(A)) = |A|^{n-1} A \implies \operatorname{adj}(\operatorname{adj}(A)) = |A|^{n - 2} A$$
     *(For $3 \times 3$: $\operatorname{adj}(\operatorname{adj}(A)) = |A| A$! For $2 \times 2$: $\operatorname{adj}(\operatorname{adj}(A)) = A$!)*
   - Repeat $|\operatorname{adj}(\cdot)|$ $k$ times (each $\operatorname{adj}$ raises the determinant to the power $(n - 1)$!):
     $$|\underbrace{\operatorname{adj}(\operatorname{adj}(\dots\operatorname{adj}(A)\dots))}_{k\text{ times}}| = |A|^{(n - 1)^k}$$
   - Pull a scalar $k$ out of $\operatorname{adj}$: since every cofactor of $kA$ is an $(n-1) \times (n-1)$ determinant scaled by $k$:
     $$\operatorname{adj}(kA) = k^{n - 1} \operatorname{adj}(A)$$
   - Inverse of a scalar multiple: $(kA)^{-1} = \frac{1}{k} A^{-1}$ (note $\frac{1}{k}$, NOT $\frac{1}{k^n}$!).
   - Relation between $\operatorname{adj}(A^{-1})$ and $A$: since $A^{-1} \cdot \operatorname{adj}(A^{-1}) = |A^{-1}| I = \frac{1}{|A|} I$, multiply on left by $A$:
     $$\operatorname{adj}(A^{-1}) = \frac{A}{|A|} = (\operatorname{adj}(A))^{-1}$$

#### Formulas, Symbols & Conditions
*(All formulas below assume square matrices $A, B$ of order $n \ge 2$; inverse formulas additionally require $|A| \neq 0, |B| \neq 0$.)*
- Master adjoint identity:
$$A \cdot \operatorname{adj}(A) = \operatorname{adj}(A) \cdot A = |A| I_n$$
- Inverse formula:
$$A^{-1} = \frac{1}{|A|} \operatorname{adj}(A) \quad (|A| \neq 0)$$
- Inverse reversal law (socks-and-shoes rule!):
$$(AB)^{-1} = B^{-1} A^{-1}, \qquad (A^{-1})^{-1} = A, \qquad (A^T)^{-1} = (A^{-1})^T, \qquad |A^{-1}| = \frac{1}{|A|}$$
- Adjoint reversal, transpose, power & scaling laws:
$$\operatorname{adj}(AB) = \operatorname{adj}(B)\operatorname{adj}(A), \qquad \operatorname{adj}(A^T) = (\operatorname{adj}(A))^T, \qquad \operatorname{adj}(A^m) = (\operatorname{adj}(A))^m, \qquad \operatorname{adj}(kA) = k^{n-1} \operatorname{adj}(A)$$
- Adjoint determinant tower:
$$|\operatorname{adj}(A)| = |A|^{n-1}, \qquad |\operatorname{adj}(\operatorname{adj}(A))| = |A|^{(n-1)^2}, \qquad |\operatorname{adj}^k(A)| = |A|^{(n-1)^k}$$
- Double adjoint matrix identity:
$$\operatorname{adj}(\operatorname{adj}(A)) = |A|^{n-2} A$$
- Determinant of $A \cdot \operatorname{adj}(A)$:
$$|A \cdot \operatorname{adj}(A)| = ||A|I_n| = |A|^n$$
- Cofactor matrix determinant ($C = [A_{ij}]$, so $C^T = \operatorname{adj}(A)$):
$$|C| = |C^T| = |\operatorname{adj}(A)| = |A|^{n-1}$$
- Determinant of inverse of $k$-scaled matrix:
$$|(kA)^{-1}| = \frac{1}{k^n |A|}$$

#### Common Mistakes & Traps
- **Trap 1 (Forgetting to transpose the cofactor matrix):** Leaving $C$ instead of $C^T$ gives the wrong adjoint! Always verify $A \cdot \operatorname{adj}(A) = |A|I$ on one off-diagonal entry.
- **Trap 2 (Confusing $|kA|$ and $\operatorname{adj}(kA)$):**
  - Inside determinant bars: $|kA| = k^n |A|$ (power **$n$**!).
  - Inside adjoint: $\operatorname{adj}(kA) = k^{n-1} \operatorname{adj}(A)$ (power **$n - 1$**!).
  - When a scalar sits *outside* $\operatorname{adj}$ inside determinant bars, like $|3\operatorname{adj}(2A)|$ (for $n = 3$): peel from **outside to inside**—first $3^3$, then $|\operatorname{adj}(2A)| = |2A|^2 = (2^3|A|)^2 = 2^6|A|^2$!
- **Trap 3 (Reversal law forgotten):** Writing $(AB)^{-1} = A^{-1}B^{-1}$ instead of $B^{-1}A^{-1}$ or $\operatorname{adj}(AB) = \operatorname{adj}(A)\operatorname{adj}(B)$ instead of $\operatorname{adj}(B)\operatorname{adj}(A)$.
- **Trap 4 (Wrong exponent in $|\operatorname{adj}(\operatorname{adj}(A))|$):** For $3 \times 3$, it is $|A|^{(3-1)^2} = |A|^4$, NOT $|A|^3$ or $|A|^2$! (Adding $\operatorname{adj}$ *multiplies* the exponent by $(n - 1)$, it does not add!)
- **Trap 5 (Forgetting sign of $|A|$ when raised to an even power):** If $|\operatorname{adj}(A)| = |A|^2 = 9$, then $|A|$ can be **$+3$ OR $-3$** (unless told positive!).

#### JEE Main Speed Shortcuts
- **Peel-from-outside rule for nested determinants (saves 2 minutes, zero mistakes!):**
  Given any expression like $|p \operatorname{adj}(q A \operatorname{adj}(r A))|$ for $n = 3$:
  1. Replace $|p(\cdot)|$ with $p^3 |\cdot|$.
  2. Replace $|\operatorname{adj}(\cdot)|$ with $|\cdot|^2$.
  3. Split $|XY|$ into $|X| \cdot |Y|$.
  4. Repeat until only $|A|$ remains! You rarely even need $\operatorname{adj}(kM) = k^{n-1}\operatorname{adj}(M)$ if you just peel $|p(\cdot)|$ right after $|\operatorname{adj}(\cdot)|$!
- **Finding $A^{-1}$ from a matrix polynomial:** If $A^2 - 5A + 4I = O$, multiply by $A^{-1}$ (if $4 \neq 0$): $A - 5I + 4A^{-1} = O \implies A^{-1} = \frac{1}{4}(5I - A)$! Zero cofactors needed!
- **Checking a $2 \times 2$ inverse in 2 seconds:** For $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, just check the $(1, 1)$ entry of $AA^{-1}$ equals $1$ and $(1, 2)$ entry equals $0$!
- **Finding $|P + \lambda \operatorname{adj}(A)|$:** Multiply inside by $A$! $A(\lambda\operatorname{adj}(A) + I) = \lambda|A|I + A$, then take determinants and divide by $|A|$!

---

### Solved Examples (Topic 3.4)

#### Example 1 (Basic Foundation)
**Question:** Find the adjoint and inverse of $A = \begin{pmatrix} 5 & -2 \\ 3 & 1 \end{pmatrix}$, and verify $AA^{-1} = I_2$.
**Solution:**
- Step 1: Compute determinant: $|A| = 5(1) - (-2)(3) = 5 + 6 = 11 \neq 0$, so $A^{-1}$ exists.
- Step 2: Use the $2 \times 2$ swap-and-negate shortcut for adjoint:
  $$\operatorname{adj}(A) = \begin{pmatrix} 1 & 2 \\ -3 & 5 \end{pmatrix}$$
- Step 3: Divide by $|A| = 11$:
  $$A^{-1} = \frac{1}{11} \begin{pmatrix} 1 & 2 \\ -3 & 5 \end{pmatrix}$$
- Step 4: Verify:
  $$AA^{-1} = \frac{1}{11} \begin{pmatrix} 5 & -2 \\ 3 & 1 \end{pmatrix} \begin{pmatrix} 1 & 2 \\ -3 & 5 \end{pmatrix} = \frac{1}{11} \begin{pmatrix} 5+6 & 10-10 \\ 3-3 & 6+5 \end{pmatrix} = \frac{1}{11} \begin{pmatrix} 11 & 0 \\ 0 & 11 \end{pmatrix} = I_2$$

#### Example 2 (Basic Foundation)
**Question:** Find the inverse of the $3 \times 3$ matrix $A = \begin{pmatrix} 1 & 1 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix}$ by computing all cofactors and transposing.
**Solution:**
- Step 1: $A$ is upper triangular, so $|A| = 1 \times 1 \times 1 = 1 \neq 0$.
- Step 2: Compute all 9 cofactors $A_{ij} = (-1)^{i+j} M_{ij}$:
  - $A_{11} = +\begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix} = 1$, $\quad A_{12} = -\begin{vmatrix} 0 & 3 \\ 0 & 1 \end{vmatrix} = 0$, $\quad A_{13} = +\begin{vmatrix} 0 & 1 \\ 0 & 0 \end{vmatrix} = 0$.
  - $A_{21} = -\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix} = -1$, $\quad A_{22} = +\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix} = 1$, $\quad A_{23} = -\begin{vmatrix} 1 & 1 \\ 0 & 0 \end{vmatrix} = 0$.
  - $A_{31} = +\begin{vmatrix} 1 & 2 \\ 1 & 3 \end{vmatrix} = 1$, $\quad A_{32} = -\begin{vmatrix} 1 & 2 \\ 0 & 3 \end{vmatrix} = -3$, $\quad A_{33} = +\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = 1$.
- Step 3: Form cofactor matrix $C$ and **transpose** it to get $\operatorname{adj}(A)$:
  $$C = \begin{pmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 1 & -3 & 1 \end{pmatrix} \implies A^{-1} = \frac{1}{1} C^T = \begin{pmatrix} 1 & -1 & 1 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{pmatrix}$$
- Step 4: Quick check: Row 1 of $A \times$ Col 3 of $A^{-1} = 1(1) + 1(-3) + 2(1) = 0$. Exact!

#### Example 3 (Application)
**Question:** If $A$ is a $3 \times 3$ matrix with $|A| = 2$, find $|2\operatorname{adj}(3\operatorname{adj}(2A))|$ using the peel-from-outside rule.
**Solution:**
- Step 1: Pull out outer `2`: $2^3 |\operatorname{adj}(3\operatorname{adj}(2A))|$.
- Step 2: Peel outer `adj` (order $3 \implies$ square): $2^3 |3\operatorname{adj}(2A)|^2$.
- Step 3: Pull out `3` inside the square: $2^3 (3^3 |\operatorname{adj}(2A)|)^2 = 2^3 \cdot 3^6 |\operatorname{adj}(2A)|^2$.
- Step 4: Peel inner `adj` (square again): $2^3 \cdot 3^6 (|2A|^2)^2 = 2^3 \cdot 3^6 |2A|^4$.
- Step 5: Pull out `2` from $|2A| = 2^3 |A| = 2^3 \cdot 2 = 2^4$:
  $$2^3 \cdot 3^6 \cdot (2^4)^4 = 2^{3 + 16} \cdot 3^6 = 2^{19} \cdot 3^6$$

#### Example 4 (Application)
**Question:** If $A = \begin{pmatrix} 1 & 2 \\ -1 & 4 \end{pmatrix}$ satisfies $A^{-1} = \alpha I + \beta A$, find $\alpha$ and $\beta$.
**Solution:**
- Step 1: Use Cayley–Hamilton instead of finding $A^{-1}$ separately! $\operatorname{tr}(A) = 1 + 4 = 5$, $\det(A) = 4 - (-2) = 6$.
- Step 2: $A^2 - 5A + 6I = O \implies 6I = 5A - A^2$.
- Step 3: Multiply by $A^{-1}$: $6A^{-1} = 5I - A \implies A^{-1} = \frac{5}{6} I - \frac{1}{6} A$.
- Step 4: Compare with $\alpha I + \beta A$: $\alpha = \frac{5}{6}$ and $\beta = -\frac{1}{6}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $A$ be a $3 \times 3$ matrix with $|A| = 3$. If $B$ is a matrix obtained from $A$ by multiplying each entry $a_{ij}$ by $3^{i-j}$, find $|\operatorname{adj}(2B)|$.
**Solution:**
- Step 1: Look at the row and column factors of $b_{ij} = 3^{i-j} a_{ij} = 3^i \cdot 3^{-j} a_{ij}$:
  - Row 1 pulls out $3^1$, Row 2 pulls out $3^2$, Row 3 pulls out $3^3$: product $= 3^{1+2+3} = 3^6$.
  - Col 1 pulls out $3^{-1}$, Col 2 pulls out $3^{-2}$, Col 3 pulls out $3^{-3}$: product $= 3^{-6}$.
- Step 2: Combined factor is $3^6 \cdot 3^{-6} = 1$, so $|B| = |A| = 3$!
- Step 3: Compute $|\operatorname{adj}(2B)|$ (order $3$):
  $$|\operatorname{adj}(2B)| = |2B|^2 = (2^3 |B|)^2 = (8 \times 3)^2 = 24^2 = 576$$

---

### Try These (Topic 3.4)

1. **[Conceptual]** If $A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}$, then $\operatorname{adj}(A)$ is equal to:
a) $\begin{pmatrix} 4 & 3 \\ 1 & 2 \end{pmatrix}$
b) $\begin{pmatrix} 4 & -3 \\ -1 & 2 \end{pmatrix}$
c) $\begin{pmatrix} 4 & -1 \\ -3 & 2 \end{pmatrix}$
d) $\begin{pmatrix} 2 & -3 \\ -1 & 4 \end{pmatrix}$

2. **[Conceptual]** The inverse of $A = \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix}$ is:
a) $\begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$
b) $\begin{pmatrix} 2 & 5 \\ 1 & 3 \end{pmatrix}$
c) $\begin{pmatrix} -2 & 5 \\ 1 & -3 \end{pmatrix}$
d) $\begin{pmatrix} 3 & -5 \\ -1 & 2 \end{pmatrix}$

3. **[Conceptual]** For what value of $k$ does the matrix $A = \begin{pmatrix} 2 & 3 \\ 4 & k \end{pmatrix}$ have **no inverse**?
a) $3$
b) $-6$
c) $6$
d) $12$

4. **[Conceptual]** If $A$ is a $3 \times 3$ non-singular matrix with $|A| = 4$, then $|\operatorname{adj}(A)|$ equals:
a) $4$
b) $8$
c) $64$
d) $16$

5. **[Conceptual]** If $A$ is a $3 \times 3$ matrix with $|A| = 2$, then $|\operatorname{adj}(\operatorname{adj}(A))|$ equals:
a) $8$
b) $16$
c) $32$
d) $64$

6. **[Conceptual]** If $A$ and $B$ are two invertible square matrices of the same order, then $(AB)^{-1}$ is always equal to:
a) $A^{-1} B^{-1}$
b) $(BA)^{-1}$
c) $B^{-1} A^{-1}$
d) $A B^{-1}$

7. **[Conceptual]** If $A$ is a $3 \times 3$ matrix with $|A| = 5$, then $|A \cdot \operatorname{adj}(A)|$ equals:
a) $5$
b) $25$
c) $15$
d) $125$

8. **[Conceptual]** If $A$ is a square matrix of order $3$, then $\operatorname{adj}(3A)$ is always equal to:
a) $9\operatorname{adj}(A)$
b) $3\operatorname{adj}(A)$
c) $27\operatorname{adj}(A)$
d) $6\operatorname{adj}(A)$

9. **[Conceptual]** If $A$ is a $3 \times 3$ invertible matrix with $|A| = 3$, then $|\operatorname{adj}(A^{-1})|$ equals:
a) $\frac{1}{3}$
b) $\frac{1}{9}$
c) $9$
d) $\frac{1}{27}$

10. **[Conceptual]** If $A = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 5 \end{pmatrix}$, then $A^{-1}$ is:
a) $\begin{pmatrix} -2 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & -5 \end{pmatrix}$
b) $\frac{1}{30} \begin{pmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 5 \end{pmatrix}$
c) $\begin{pmatrix} 1/2 & 0 & 0 \\ 0 & 1/3 & 0 \\ 0 & 0 & 1/5 \end{pmatrix}$
d) $\begin{pmatrix} 5 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 2 \end{pmatrix}$

11. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let $P = [p_{ij}]$ and $Q = [q_{ij}]$ be two square matrices of order $3$ such that $q_{ij} = 2^{i+j-1} p_{ij}$ and $\det(Q) = 2^{10}$. Then the value of $\det(\operatorname{adj}(\operatorname{adj} P))$ is:
a) $81$
b) $16$
c) $124$
d) $32$

12. **[JEE Main 2025 Apr]** Let $A$ be a matrix of order $3 \times 3$ and $|A| = 5$. If $|2\operatorname{adj}(3A\operatorname{adj}(2A))| = 2^\alpha \cdot 3^\beta \cdot 5^\gamma$, where $\alpha, \beta, \gamma \in \mathbb{N}$, then $\alpha + \beta + \gamma$ is equal to:
a) $25$
b) $26$
c) $27$
d) $28$

13. **[JEE Main 2025 Jan]** If $A$, $B$, and $(\operatorname{adj}(A^{-1}) + \operatorname{adj}(B^{-1}))$ are non-singular matrices of the same order, then the inverse of $A(\operatorname{adj}(A^{-1}) + \operatorname{adj}(B^{-1}))^{-1} B$ is equal to:
a) $AB^{-1} + A^{-1}B$
b) $\operatorname{adj}(B^{-1}) + \operatorname{adj}(A^{-1})$
c) $\frac{AB^{-1}}{|A|} + \frac{BA^{-1}}{|B|}$
d) $\frac{1}{|AB|}(\operatorname{adj}(B) + \operatorname{adj}(A))$

14. **[JEE Main 2025 Jan]** For a $3 \times 3$ matrix $M$, let $\operatorname{trace}(M)$ denote the sum of all the diagonal elements of $M$. Let $A$ be a $3 \times 3$ matrix such that $|A| = \frac{1}{2}$ and $\operatorname{trace}(A) = 3$. If $B = \operatorname{adj}(\operatorname{adj}(2A))$, then the value of $|B| + \operatorname{trace}(B)$ equals:
a) $56$
b) $132$
c) $174$
d) $280$

15. **[JEE Main 2024 Apr — 05 Apr Shift 1]** Let $A$ and $B$ be two square matrices of order $3$ such that $|A| = 3$ and $|B| = 2$. Then $\left|A^T A (\operatorname{adj}(2A))^{-1} (\operatorname{adj}(4B)) (\operatorname{adj}(AB))^{-1} AA^T\right|$ is equal to:
a) $108$
b) $32$
c) $81$
d) $64$

### Answer Key (Topic 3.4)

1. b
2. a
3. c
4. d
5. b
6. c
7. d
8. a
9. b
10. c
11. b
12. c
13. d
14. d
15. d

### Step-by-Step Solutions (Topic 3.4)

1. **b:** Use the $2 \times 2$ swap-and-negate rule: swap $2$ and $4$, negate $3$ and $1 \implies \begin{pmatrix} 4 & -3 \\ -1 & 2 \end{pmatrix}$.
2. **a:** $|A| = 3(2) - 5(1) = 1$. $\operatorname{adj}(A) = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$. Therefore $A^{-1} = \frac{1}{1}\operatorname{adj}(A) = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$.
3. **c:** A matrix has no inverse iff it is singular ($|A| = 0$). Here $2k - 3(4) = 0 \implies 2k = 12 \implies k = 6$.
4. **d:** $|\operatorname{adj}(A)| = |A|^{n-1} = 4^{3-1} = 4^2 = 16$.
5. **b:** $|\operatorname{adj}(\operatorname{adj}(A))| = |A|^{(n-1)^2} = 2^{(3-1)^2} = 2^4 = 16$.
6. **c:** Socks-and-shoes reversal law: $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = I$. Hence $(AB)^{-1} = B^{-1}A^{-1}$.
7. **d:** Since $A \cdot \operatorname{adj}(A) = |A|I_3 = 5I_3$, taking the determinant gives $|5I_3| = 5^3 = 125$.
8. **a:** $\operatorname{adj}(kA) = k^{n-1} \operatorname{adj}(A)$. With $n = 3$ and $k = 3$: $\operatorname{adj}(3A) = 3^{3-1} \operatorname{adj}(A) = 9\operatorname{adj}(A)$.
9. **b:** $|\operatorname{adj}(A^{-1})| = |A^{-1}|^{n-1} = \left(\frac{1}{|A|}\right)^2 = \left(\frac{1}{3}\right)^2 = \frac{1}{9}$.
10. **c:** For any diagonal matrix with all non-zero diagonal entries, simply take the reciprocal of each diagonal entry: $A^{-1} = \operatorname{diag}\left(\frac{1}{2}, \frac{1}{3}, \frac{1}{5}\right)$. *(Check: multiplying gives $\operatorname{diag}(1, 1, 1) = I_3$.)*
11. **b:** Split the exponent $i + j - 1 = (i - 1) + (j - 1) + 1$, so $q_{ij} = 2 \cdot 2^{i-1} \cdot 2^{j-1} p_{ij}$.
    Pull factors out of $\det(Q)$ row by row and column by column:
    - Common factor $2$ from all $3$ rows: $2^3$.
    - Factor $2^{i-1}$ from Row $i$ ($i = 1, 2, 3$): $2^0 \cdot 2^1 \cdot 2^2 = 2^3$.
    - Factor $2^{j-1}$ from Column $j$ ($j = 1, 2, 3$): $2^0 \cdot 2^1 \cdot 2^2 = 2^3$.
    Hence $\det(Q) = 2^{3+3+3} \det(P) = 2^9 \det(P)$. Given $\det(Q) = 2^{10}$, we get $\det(P) = \frac{2^{10}}{2^9} = 2$.
    Therefore $\det(\operatorname{adj}(\operatorname{adj} P)) = |P|^{(3-1)^2} = |P|^4 = 2^4 = 16$.
12. **c:** Peel from the outside in (order $n = 3$):
    $$|2\operatorname{adj}(3A\operatorname{adj}(2A))| = 2^3 |\operatorname{adj}(3A\operatorname{adj}(2A))| = 2^3 |3A\operatorname{adj}(2A)|^2$$
    Split the product inside the square:
    $$= 2^3 \left[3^3 \cdot |A| \cdot |\operatorname{adj}(2A)|\right]^2 = 2^3 \cdot 3^6 \cdot |A|^2 \cdot \left(|2A|^2\right)^2$$
    Since $|2A| = 2^3 |A|$:
    $$= 2^3 \cdot 3^6 \cdot |A|^2 \cdot (2^3 |A|)^4 = 2^{3+12} \cdot 3^6 \cdot |A|^6 = 2^{15} \cdot 3^6 \cdot 5^6$$
    Thus $\alpha = 15,\ \beta = 6,\ \gamma = 6$, and $\alpha + \beta + \gamma = 15 + 6 + 6 = 27$.
13. **d:** Apply the reversal law $(XYZ)^{-1} = Z^{-1} Y^{-1} X^{-1}$:
    $$\left[A\left(\operatorname{adj}(A^{-1}) + \operatorname{adj}(B^{-1})\right)^{-1} B\right]^{-1} = B^{-1} \left(\operatorname{adj}(A^{-1}) + \operatorname{adj}(B^{-1})\right) A^{-1}$$
    Distribute $B^{-1}$ from the left and $A^{-1}$ from the right:
    $$= B^{-1} \operatorname{adj}(A^{-1}) A^{-1} + B^{-1} \operatorname{adj}(B^{-1}) A^{-1}$$
    Use the master identity $M \operatorname{adj}(M) = \operatorname{adj}(M) M = |M| I$:
    - $\operatorname{adj}(A^{-1}) A^{-1} = |A^{-1}| I = \frac{1}{|A|} I$
    - $B^{-1} \operatorname{adj}(B^{-1}) = |B^{-1}| I = \frac{1}{|B|} I$
    Substitute both:
    $$= \frac{B^{-1}}{|A|} + \frac{A^{-1}}{|B|} = \frac{\operatorname{adj}(B)}{|A||B|} + \frac{\operatorname{adj}(A)}{|A||B|} = \frac{1}{|AB|}\left(\operatorname{adj}(B) + \operatorname{adj}(A)\right)$$
14. **d:** Apply $\operatorname{adj}(\operatorname{adj}(M)) = |M|^{n-2} M$ with $n = 3$ and $M = 2A$:
    $$B = \operatorname{adj}(\operatorname{adj}(2A)) = |2A|^{3-2} (2A) = |2A| \cdot (2A)$$
    Since $|2A| = 2^3 |A| = 8 \times \frac{1}{2} = 4$:
    $$B = 4(2A) = 8A$$
    Now compute both terms:
    - $\operatorname{trace}(B) = 8\operatorname{trace}(A) = 8 \times 3 = 24$.
    - $|B| = |8A| = 8^3 |A| = 512 \times \frac{1}{2} = 256$.
    Therefore $|B| + \operatorname{trace}(B) = 256 + 24 = 280$.
15. **d:** Use the product rule $|XY| = |X||Y|$, $|A^T| = |A|$, and $|M^{-1}| = \frac{1}{|M|}$:
    $$\text{Value} = \frac{|A^T| \cdot |A| \cdot |\operatorname{adj}(4B)| \cdot |A| \cdot |A^T|}{|\operatorname{adj}(2A)| \cdot |\operatorname{adj}(AB)|}$$
    Evaluate each piece (order $n = 3$, $|A| = 3$, $|B| = 2$):
    - Numerator factors of $|A|$: $|A|^4 = 3^4$.
    - $|\operatorname{adj}(4B)| = |4B|^2 = (4^3 |B|)^2 = (2^6 \cdot 2)^2 = 2^{14}$.
    - $|\operatorname{adj}(2A)| = |2A|^2 = (2^3 |A|)^2 = 2^6 \cdot 3^2$.
    - $|\operatorname{adj}(AB)| = |AB|^2 = (|A||B|)^2 = 3^2 \cdot 2^2$.
    Combine:
    $$\text{Value} = \frac{3^4 \cdot 2^{14}}{(2^6 \cdot 3^2)(2^2 \cdot 3^2)} = \frac{3^4 \cdot 2^{14}}{2^8 \cdot 3^4} = 2^6 = 64$$

---

## Topic 3.5: Test of Consistency & Solution of Simultaneous Linear Equations (2 and 3 Variables — Matrix & Cramer's Method)

### Full Detailed Explanation

#### Everyday Intuition
Remember **Class 10** when you studied a pair of linear equations in two variables ($a_1x + b_1y = c_1$ and $a_2x + b_2y = c_2$)? There were **exactly three geometric possibilities**:
1. **Intersecting lines** ($\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$, i.e., $a_1b_2 - a_2b_1 \neq 0$) → **Unique solution** (consistent!).
2. **Parallel distinct lines** ($\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$) → **No solution** (inconsistent!).
3. **Coincident (overlapping) lines** ($\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$) → **Infinitely many solutions** (consistent, dependent!).

Notice that $a_1b_2 - a_2b_1$ is literally the **$2 \times 2$ determinant $\Delta$**! In Class 12 / JEE Main, we simply upgrade the exact same idea to **3 equations in 3 variables** ($x, y, z$) using **matrices** and **determinants**! This is the single highest-frequency question type in the entire Matrices & Determinants unit!

#### Step-by-Step Concept Mechanism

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

1. **Writing Any Linear System as $AX = B$:**
   Given 3 equations:
   $$a_1x + b_1y + c_1z = d_1, \qquad a_2x + b_2y + c_2z = d_2, \qquad a_3x + b_3y + c_3z = d_3$$
   Pack them neatly into three matrices:
   $$A = \begin{pmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{pmatrix}, \qquad X = \begin{pmatrix} x \\ y \\ z \end{pmatrix}, \qquad B = \begin{pmatrix} d_1 \\ d_2 \\ d_3 \end{pmatrix}$$
   So the entire system is just **$AX = B$**!
   - A system is called **consistent** if it has **at least one solution** (unique OR infinitely many).
   - A system is called **inconsistent** if it has **no solution**.

2. **Matrix Method (When $\Delta = |A| \neq 0$):**
   - Multiply both sides of $AX = B$ on the **LEFT** by $A^{-1}$:
     $$A^{-1}(AX) = A^{-1}B \implies IX = A^{-1}B \implies X = A^{-1}B = \frac{1}{|A|} \operatorname{adj}(A) \cdot B$$
   - Because $A^{-1}$ is unique, the solution $X$ is **unique**! *(Never write $BA^{-1}$—order matters in matrix multiplication!)*

3. **Cramer's Rule (Super Fast for Parameters $\lambda, \mu$!):**
   Define four $3 \times 3$ determinants:
   - $\Delta = |A|$ (original coefficient matrix).
   - $\Delta_x$ (or $\Delta_1$): replace **Column 1** of $A$ with $B$.
   - $\Delta_y$ (or $\Delta_2$): replace **Column 2** of $A$ with $B$.
   - $\Delta_z$ (or $\Delta_3$): replace **Column 3** of $A$ with $B$.
   When $\Delta \neq 0$, the unique solution is:
   $$x = \frac{\Delta_x}{\Delta}, \qquad y = \frac{\Delta_y}{\Delta}, \qquad z = \frac{\Delta_z}{\Delta}$$

4. **Test of Consistency When $\Delta = 0$:**
   - **Matrix test:** Multiply $AX = B$ on the left by $\operatorname{adj}(A)$:
     $$\operatorname{adj}(A) A X = \operatorname{adj}(A) B \implies |A| I X = \operatorname{adj}(A) B \implies O = \operatorname{adj}(A) B$$
     - If $\operatorname{adj}(A) B \neq O$: contradiction! System is **inconsistent (no solution)**.
     - If $\operatorname{adj}(A) B = O$: usually **infinitely many solutions** (consistent).
   - **Cramer's test (and the famous parallel-planes warning `*`!):**
     - If **at least one** of $\Delta_x, \Delta_y, \Delta_z$ is **non-zero** → **No solution** (inconsistent).
     - If $\Delta = \Delta_x = \Delta_y = \Delta_z = 0$ → **Usually infinitely many solutions**, **EXCEPT** the rare trap when two or three equations represent **parallel distinct planes** (like $x + y + z = 1$, $x + y + z = 2$, $x + y + z = 3$), which has **NO solution** even though all four determinants are $0$! Always do a 5-second row-elimination sanity check on the actual equations!

5. **Special Case: Homogeneous Systems ($AX = O$, where $B = O$):**
   - Notice $(x, y, z) = (0, 0, 0)$ (the **trivial solution**) ALWAYS works! So a homogeneous system is **ALWAYS consistent** (it can NEVER have "no solution"!).
   - If $\Delta = |A| \neq 0$: **ONLY the trivial solution** $(0, 0, 0)$ exists (unique).
   - If $\Delta = |A| = 0$: **Infinitely many (non-trivial) solutions** exist!

#### Formulas, Symbols & Conditions
- Matrix equation & unique solution (for $|A| \neq 0$):
$$AX = B \implies X = A^{-1}B = \frac{1}{|A|} \operatorname{adj}(A) B$$
- Cramer's rule (for $\Delta = |A| \neq 0$):
$$x = \frac{\Delta_x}{\Delta}, \qquad y = \frac{\Delta_y}{\Delta}, \qquad z = \frac{\Delta_z}{\Delta}$$
- Consistency summary for non-homogeneous $AX = B$ (with parallel-plane check when $\Delta = \Delta_x = \Delta_y = \Delta_z = 0$):
  - $\Delta \neq 0$: Unique solution (consistent).
  - $\Delta = 0$ and at least one of $\Delta_x, \Delta_y, \Delta_z \neq 0$ (equivalently $\operatorname{adj}(A)B \neq O$): No solution (inconsistent).
  - $\Delta = \Delta_x = \Delta_y = \Delta_z = 0$ (equivalently $\operatorname{adj}(A)B = O$) and no parallel-distinct-plane contradiction: Infinitely many solutions (consistent).
- Homogeneous system $AX = O$:
  - $\Delta \neq 0$: Only trivial solution $(0, 0, 0)$.
  - $\Delta = 0$: Infinitely many non-trivial solutions.

#### Common Mistakes & Traps
- **Trap 1 (Checking ONLY $\Delta = 0$ for "no solution"):** $\Delta = 0$ alone could mean either *no solution* OR *infinitely many solutions*! Always check one of $\Delta_x, \Delta_y, \Delta_z$ (or eliminate two variables) to distinguish them.
- **Trap 2 (Trusting $\Delta = \Delta_x = \Delta_y = \Delta_z = 0$ blindly for parallel planes):** Example: $x + y + z = 1$, $2x + 2y + 2z = 2$, $x + y + z = 3$. All four $3 \times 3$ determinants are $0$ (two proportional columns/rows), yet $x + y + z$ cannot equal both $1$ and $3$! Always check via elimination when rows are proportional.
- **Trap 3 (Multiplying $BA^{-1}$ instead of $A^{-1}B$):** $X = BA^{-1}$ is not even dimensionally valid ($B$ is $3 \times 1$, $A^{-1}$ is $3 \times 3$). Always left-multiply by $A^{-1}$!
- **Trap 4 (Not reading "NOT correct" in JEE options):** Many JEE consistency questions ask *"Which statement is **NOT** correct?"*—check for subtle traps like *"unique solution if $\lambda \neq 1$ AND $\mu \neq 13$"* (unique solution only depends on $\lambda$ in $\Delta \neq 0$, NOT on $\mu$!).
- **Trap 5 (Forgetting to check $\Delta_x = 0$ on ALL roots of $\Delta = 0$):** If $\Delta = 0$ gives two roots (say $\lambda = 3$ and $\lambda = -\frac{1}{2}$), one root often gives *infinitely many* solutions while the other gives *no solution*! Plug BOTH into $\Delta_x$ (or eliminate)!

#### JEE Main Speed Shortcuts
- **Row-Elimination Shortcut (beats Cramer's Rule by 2 minutes!):**
  Especially when two equations have simple coefficients like $x + y + z = 6$:
  - Eliminate $x$ between Eq 1 & Eq 2, and between Eq 1 & Eq 3!
  - You get two tiny Class 10 equations in $y$ and $z$!
  - Now eliminate $y$ to get $(\text{coeff of } z) \cdot z = (\text{RHS})$!
    - $\text{coeff} \neq 0 \implies$ **Unique solution**.
    - $\text{coeff} = 0$ and $\text{RHS} \neq 0 \implies$ **No solution**.
    - $\text{coeff} = 0$ and $\text{RHS} = 0 \implies$ **Infinitely many solutions**!
  Zero $3 \times 3$ determinants needed, AND automatically catches the parallel-planes trap!
- **Find $\lambda$ from the determinant WITHOUT $\lambda$ first!** In JEE "infinitely many solutions" questions where $\lambda$ is in Column 3 and $\mu$ is in the RHS, solve $\Delta_z = 0$ (which replaces Column 3 with RHS—so pick whichever of $\Delta_x, \Delta_y, \Delta_z$ contains only ONE unknown!) to grab one parameter immediately without multiplying $\lambda \cdot \mu$!
- **Notice when coefficients are `x + y + z = …`:** Adding or subtracting equations right away cancels variables in seconds.
- **Homogeneous test for $X$ with $A(v) = \lambda v$:** If $A v_i = \lambda_i v_i$ for 3 independent vectors $v_1, v_2, v_3$, then $\det(A - kI) = (\lambda_1 - k)(\lambda_2 - k)(\lambda_3 - k)$—instant check for whether $(A - kI)X = B$ has a unique solution!

---

### Solved Examples (Topic 3.5)

#### Example 1 (Basic Foundation)
**Question:** Solve the simultaneous equations $5x + 2y = 4$ and $7x + 3y = 5$ using the matrix method.
**Solution:**
- Step 1: Write as $AX = B$:
  $$A = \begin{pmatrix} 5 & 2 \\ 7 & 3 \end{pmatrix}, \qquad X = \begin{pmatrix} x \\ y \end{pmatrix}, \qquad B = \begin{pmatrix} 4 \\ 5 \end{pmatrix}$$
- Step 2: Compute $|A| = 5(3) - 2(7) = 15 - 14 = 1 \neq 0$ (unique solution exists).
- Step 3: Find $A^{-1} = \frac{1}{|A|} \operatorname{adj}(A) = \begin{pmatrix} 3 & -2 \\ -7 & 5 \end{pmatrix}$.
- Step 4: Multiply $X = A^{-1}B$:
  $$\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 3 & -2 \\ -7 & 5 \end{pmatrix} \begin{pmatrix} 4 \\ 5 \end{pmatrix} = \begin{pmatrix} 12 - 10 \\ -28 + 25 \end{pmatrix} = \begin{pmatrix} 2 \\ -3 \end{pmatrix}$$
- Step 5: Check in both equations: $5(2) + 2(-3) = 4$ and $7(2) + 3(-3) = 5$. Exact!

#### Example 2 (Basic Foundation)
**Question:** Test the consistency of the system $x + 3y = 5$ and $2x + 6y = 8$.
**Solution:**
- Step 1: Here $A = \begin{pmatrix} 1 & 3 \\ 2 & 6 \end{pmatrix}$ and $B = \begin{pmatrix} 5 \\ 8 \end{pmatrix}$.
- Step 2: $|A| = 1(6) - 3(2) = 0$.
- Step 3: Compute $\operatorname{adj}(A) \cdot B = \begin{pmatrix} 6 & -3 \\ -2 & 1 \end{pmatrix} \begin{pmatrix} 5 \\ 8 \end{pmatrix} = \begin{pmatrix} 30 - 24 \\ -10 + 8 \end{pmatrix} = \begin{pmatrix} 6 \\ -2 \end{pmatrix} \neq \begin{pmatrix} 0 \\ 0 \end{pmatrix}$.
- Step 4: Therefore the system is **inconsistent (no solution)**. *(Class 10 check: $\frac{1}{2} = \frac{3}{6} \neq \frac{5}{8}$, parallel lines!)*

#### Example 3 (Application)
**Question:** Solve $x + y + z = 6$, $y + 3z = 11$, and $x - 2y + z = 0$ using Cramer's rule.
**Solution:**
- Step 1: Compute $\Delta$:
  $$\Delta = \begin{vmatrix} 1 & 1 & 1 \\ 0 & 1 & 3 \\ 1 & -2 & 1 \end{vmatrix} = 1(1 + 6) - 1(0 - 3) + 1(0 - 1) = 7 + 3 - 1 = 9 \neq 0$$
- Step 2: Compute $\Delta_x, \Delta_y, \Delta_z$:
  - $\Delta_x = \begin{vmatrix} 6 & 1 & 1 \\ 11 & 1 & 3 \\ 0 & -2 & 1 \end{vmatrix} = 6(1 + 6) - 1(11 - 0) + 1(-22 - 0) = 42 - 11 - 22 = 9$.
  - $\Delta_y = \begin{vmatrix} 1 & 6 & 1 \\ 0 & 11 & 3 \\ 1 & 0 & 1 \end{vmatrix} = 1(11 - 0) - 6(0 - 3) + 1(0 - 11) = 11 + 18 - 11 = 18$.
  - $\Delta_z = \begin{vmatrix} 1 & 1 & 6 \\ 0 & 1 & 11 \\ 1 & -2 & 0 \end{vmatrix} = 1(0 + 22) - 1(0 - 11) + 6(0 - 1) = 22 + 11 - 6 = 27$.
- Step 3: Divide by $\Delta = 9$: $x = \frac{9}{9} = 1$, $y = \frac{18}{9} = 2$, $z = \frac{27}{9} = 3$.
- Step 4: Quick check: $1+2+3=6$, $2+9=11$, $1-4+3=0$. Exact!

#### Example 4 (Application)
**Question:** Find all real values of $k$ for which the homogeneous system $x + ky + z = 0$, $kx + y + z = 0$, $x + y + kz = 0$ has a non-trivial solution.
**Solution:**
- Step 1: Non-trivial solution exists iff $\Delta = 0$:
  $$\Delta = \begin{vmatrix} 1 & k & 1 \\ k & 1 & 1 \\ 1 & 1 & k \end{vmatrix} = 0$$
- Step 2: Apply $C_1 \to C_1 + C_2 + C_3$ and factor out $(k + 2)$:
  $$(k + 2) \begin{vmatrix} 1 & k & 1 \\ 1 & 1 & 1 \\ 1 & 1 & k \end{vmatrix} = 0$$
- Step 3: Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$:
  $$(k + 2) \begin{vmatrix} 1 & k & 1 \\ 0 & 1 - k & 0 \\ 0 & 1 - k & k - 1 \end{vmatrix} = 0 \implies (k + 2)(1 - k)(k - 1) = 0 \implies -(k + 2)(k - 1)^2 = 0$$
- Step 4: Therefore $k = 1$ or $k = -2$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the values of $a$ and $b$ so that the system $x + y + z = 6$, $x + 2y + 3z = 10$, $x + 2y + az = b$ has: (i) unique solution, (ii) no solution, (iii) infinitely many solutions.
**Solution:**
- Step 1: Use the **row-elimination shortcut**!
  - Eq 2 $-$ Eq 1: $y + 2z = 4$ (Eq 4).
  - Eq 3 $-$ Eq 2: $(a - 3)z = b - 10$ (Eq 5).
- Step 2: Read all three answers directly from Eq 5 in 3 seconds:
  - (i) **Unique solution:** $a - 3 \neq 0 \implies a \neq 3$ (and $b$ can be ANY real number!).
  - (ii) **No solution:** $a - 3 = 0$ and $b - 10 \neq 0 \implies a = 3$ and $b \neq 10$.
  - (iii) **Infinitely many solutions:** $a - 3 = 0$ and $b - 10 = 0 \implies a = 3$ and $b = 10$.

---

### Try These (Topic 3.5)

1. **[Conceptual]** In matrix form $AX = B$, the system $2x - 3y = 5$ and $4x + y = 7$ has coefficient matrix $A$ and constant matrix $B$ equal to:
a) $A = \begin{pmatrix} 2 & -3 \\ 4 & 1 \end{pmatrix},\ B = \begin{pmatrix} 5 \\ 7 \end{pmatrix}$
b) $A = \begin{pmatrix} 2 & 4 \\ -3 & 1 \end{pmatrix},\ B = \begin{pmatrix} 5 \\ 7 \end{pmatrix}$
c) $A = \begin{pmatrix} 2 & -3 \\ 4 & 1 \end{pmatrix},\ B = \begin{pmatrix} 7 \\ 5 \end{pmatrix}$
d) $A = \begin{pmatrix} 2 & 3 \\ 4 & 1 \end{pmatrix},\ B = \begin{pmatrix} 5 \\ 7 \end{pmatrix}$

2. **[Conceptual]** The system of equations $x + 2y = 3$ and $2x + 4y = 7$ is:
a) consistent with a unique solution
b) consistent with infinitely many solutions
c) inconsistent (no solution)
d) homogeneous

3. **[Conceptual]** The linear system $ax + by = c$, $dx + ey = f$ has a **unique solution** if and only if:
a) $ae - bd = 0$
b) $ae - bd \neq 0$
c) $ad - be \neq 0$
d) $c = f = 0$

4. **[Conceptual]** Solving $x + y = 5$ and $x - y = 1$ by Cramer's rule gives $(\Delta, \Delta_x, \Delta_y)$ and $(x, y)$ equal to:
a) $(-2, -6, -4)$ and $(2, 3)$
b) $(2, 6, 4)$ and $(3, 2)$
c) $(-2, 6, 4)$ and $(-3, -2)$
d) $(-2, -6, -4)$ and $(3, 2)$

5. **[Conceptual]** For a homogeneous system of $3$ linear equations in $3$ variables $AX = O$ to have a **non-trivial solution**, the condition is:
a) $\det(A) = 0$
b) $\det(A) \neq 0$
c) $\det(A) = 1$
d) Never possible

6. **[Conceptual]** For a non-homogeneous system $AX = B$ of $3$ equations in $3$ variables, if $|A| = 0$ and $\operatorname{adj}(A) \cdot B \neq O$, then the system has:
a) a unique solution
b) no solution (inconsistent)
c) infinitely many solutions
d) exactly two solutions

7. **[Conceptual]** If the system $2x + ky = 4$ and $x + 3y = 2$ has infinitely many solutions, then $k$ equals:
a) $3$
b) $-6$
c) $6$
d) $2$

8. **[Conceptual]** The system $x + y + z = 2$, $2x + 2y + 2z = 4$, $3x + 3y + 3z = 6$ has:
a) no solution
b) a unique solution $(1, 1, 0)$
c) exactly three solutions
d) infinitely many solutions

9. **[Conceptual]** For the system $3x + 2y = 1$ and $6x + 4y = 3$, Cramer's determinants $(\Delta, \Delta_x, \Delta_y)$ are:
a) $(0, -2, 3)$
b) $(0, 0, 0)$
c) $(0, 2, 3)$
d) $(24, -2, 3)$

10. **[Conceptual]** If the unique solution of $AX = B$ is given by $X = A^{-1}B$ with $A^{-1} = \begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}$ and $B = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$, then $(x, y)$ equals:
a) $(1, 0)$
b) $(0, 1)$
c) $(4, 1)$
d) $(0, -1)$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** If the system of equations
$$3x + y + 4z = 3, \qquad 2x + \alpha y - z = -3, \qquad x + 2y + z = 4$$
has no solution, then the value of $\alpha$ is equal to:
a) $19$
b) $4$
c) $13$
d) $23$

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** The system of linear equations
$$x + y + z = 6, \qquad 2x + 5y + az = 36, \qquad x + 2y + 3z = b$$
has:
a) unique solution for $a = 8$ and $b = 16$
b) infinitely many solutions for $a = 8$ and $b = 16$
c) unique solution for $a = 8$ and $b = 14$
d) infinitely many solutions for $a = 8$ and $b = 14$

13. **[JEE Main 2025 Jan]** The system of equations
$$x + y + z = 6, \qquad x + 2y + 5z = 9, \qquad x + 5y + \lambda z = \mu$$
has no solution if:
a) $\lambda = 15,\ \mu \neq 17$
b) $\lambda \neq 17,\ \mu \neq 18$
c) $\lambda = 17,\ \mu \neq 18$
d) $\lambda = 17,\ \mu = 18$

14. **[JEE Main 2025 Apr]** If the system of equations
$$2x + \lambda y + 3z = 5, \qquad 3x + 2y - z = 7, \qquad 4x + 5y + \mu z = 9$$
has infinitely many solutions, then $\lambda^2 + \mu^2$ is equal to:
a) $22$
b) $18$
c) $26$
d) $30$

15. **[JEE Main 2024 Jan — 31 Jan Shift 2]** Let $A$ be a $3 \times 3$ real matrix such that
$$A \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} = 2 \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}, \qquad A \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix} = 4 \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}, \qquad A \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} = 2 \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$$
Then the system $(A - 3I) \begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ has:
a) unique solution
b) exactly two solutions
c) no solution
d) infinitely many solutions

### Answer Key (Topic 3.5)

1. a
2. c
3. b
4. d
5. a
6. b
7. c
8. d
9. a
10. b
11. a
12. d
13. c
14. c
15. a

### Step-by-Step Solutions (Topic 3.5)

1. **a:** Row 1 contains the coefficients of Eq 1 ($2, -3$) and Row 2 contains Eq 2 ($4, 1$); $B$ holds the right-hand constants in the same row order: $\begin{pmatrix} 5 \\ 7 \end{pmatrix}$.
2. **c:** Multiply Eq 1 by $2$: $2x + 4y = 6$, which directly contradicts Eq 2 ($2x + 4y = 7$). Parallel distinct lines $\implies$ inconsistent (no solution).
3. **b:** The determinant of coefficient matrix $\begin{pmatrix} a & b \\ d & e \end{pmatrix}$ is $\Delta = ae - bd$. A unique solution exists iff $\Delta \neq 0$, i.e., $ae - bd \neq 0$.
4. **d:** $\Delta = \begin{vmatrix} 1 & 1 \\ 1 & -1 \end{vmatrix} = -1 - 1 = -2$; $\Delta_x = \begin{vmatrix} 5 & 1 \\ 1 & -1 \end{vmatrix} = -5 - 1 = -6$; $\Delta_y = \begin{vmatrix} 1 & 5 \\ 1 & 1 \end{vmatrix} = 1 - 5 = -4$. So $x = \frac{-6}{-2} = 3$ and $y = \frac{-4}{-2} = 2$.
5. **a:** For $AX = O$, if $\det(A) \neq 0$ then $X = A^{-1}O = O$ (only the trivial solution). Non-trivial solutions exist iff $\det(A) = 0$.
6. **b:** Since $\operatorname{adj}(A) A X = |A|IX = O$, having $\operatorname{adj}(A)B \neq O$ produces the contradiction $O \neq O$, so the system has no solution.
7. **c:** For infinitely many solutions, coefficients must be proportional: $\frac{2}{1} = \frac{k}{3} = \frac{4}{2} = 2 \implies k = 6$.
8. **d:** Eq 2 is $2 \times$ Eq 1, and Eq 3 is $3 \times$ Eq 1. All three equations represent the exact same plane $x + y + z = 2$, so there are infinitely many solutions.
9. **a:** $\Delta = \begin{vmatrix} 3 & 2 \\ 6 & 4 \end{vmatrix} = 12 - 12 = 0$; $\Delta_x = \begin{vmatrix} 1 & 2 \\ 3 & 4 \end{vmatrix} = 4 - 6 = -2$; $\Delta_y = \begin{vmatrix} 3 & 1 \\ 6 & 3 \end{vmatrix} = 9 - 6 = 3$.
10. **b:** Multiply $X = A^{-1}B = \begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix} \begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} 2(1) - 1(2) \\ -3(1) + 2(2) \end{pmatrix} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. Thus $(x, y) = (0, 1)$.
11. **a:** For no solution, we need $\Delta = 0$:
    $$\Delta = \begin{vmatrix} 3 & 1 & 4 \\ 2 & \alpha & -1 \\ 1 & 2 & 1 \end{vmatrix} = 3(\alpha + 2) - 1(2 + 1) + 4(4 - \alpha) = 3\alpha + 6 - 3 + 16 - 4\alpha = 19 - \alpha = 0 \implies \alpha = 19$$
    Check $\Delta_x$ at $\alpha = 19$:
    $$\Delta_x = \begin{vmatrix} 3 & 1 & 4 \\ -3 & 19 & -1 \\ 4 & 2 & 1 \end{vmatrix} = 3(19 + 2) - 1(-3 + 4) + 4(-6 - 76) = 63 - 1 - 328 = -266 \neq 0$$
    So $\alpha = 19$ truly gives no solution.
12. **d:** Use the row-elimination shortcut!
    - $R_2 - 2R_1$: $3y + (a - 2)z = 24$.
    - $R_3 - R_1$: $y + 2z = b - 6$.
    Multiply the second derived equation by $3$: $3y + 6z = 3(b - 6)$.
    - Unique solution requires $a - 2 \neq 6 \implies a \neq 8$.
    - For $a = 8$, $\Delta = 8 - a = 0$, so unique solution is **impossible**. For consistency (infinitely many solutions), we need $3(b - 6) = 24 \implies b - 6 = 8 \implies b = 14$.
    Hence the system has infinitely many solutions for $a = 8$ and $b = 14$.
13. **c:** Use the row-elimination shortcut!
    - $R_2 - R_1$: $y + 4z = 3$.
    - $R_3 - R_1$: $4y + (\lambda - 1)z = \mu - 6$.
    Subtract $4 \times (R_2 - R_1)$ from $(R_3 - R_1)$:
    $$(\lambda - 1 - 16)z = (\mu - 6) - 12 \implies (\lambda - 17)z = \mu - 18$$
    For **no solution**: $\lambda - 17 = 0$ and $\mu - 18 \neq 0 \implies \lambda = 17$ and $\mu \neq 18$.
14. **c:** Notice $\Delta_z$ contains ONLY $\lambda$ (not $\mu$)! Solve $\Delta_z = 0$ first:
    $$\Delta_z = \begin{vmatrix} 2 & \lambda & 5 \\ 3 & 2 & 7 \\ 4 & 5 & 9 \end{vmatrix} = 2(18 - 35) - \lambda(27 - 28) + 5(15 - 8) = -34 + \lambda + 35 = \lambda + 1 = 0 \implies \lambda = -1$$
    Substitute $\lambda = -1$ into $\Delta = 0$:
    $$\Delta = \begin{vmatrix} 2 & -1 & 3 \\ 3 & 2 & -1 \\ 4 & 5 & \mu \end{vmatrix} = 2(2\mu + 5) + 1(3\mu + 4) + 3(15 - 8) = 4\mu + 10 + 3\mu + 4 + 21 = 7\mu + 35 = 0 \implies \mu = -5$$
    *(Quick verification: setting $z = t$ gives $x = \frac{17-5t}{7}$, $y = \frac{-1+11t}{7}$, and substituting into Eq 3 gives $\frac{68-20t-5+55t-35t}{7} = \frac{63}{7} = 9$ identically, confirming infinitely many solutions!)*
    Therefore $\lambda^2 + \mu^2 = (-1)^2 + (-5)^2 = 1 + 25 = 26$.
15. **a:** Let $A = \begin{pmatrix} x_1 & y_1 & z_1 \\ x_2 & y_2 & z_2 \\ x_3 & y_3 & z_3 \end{pmatrix}$.
    - From $A(0, 1, 0)^T = (0, 2, 0)^T$: Column 2 is $(y_1, y_2, y_3)^T = (0, 2, 0)^T$.
    - From $A(1, 0, 1)^T = (2, 0, 2)^T$: $x_1 + z_1 = 2$, $x_2 + z_2 = 0$, $x_3 + z_3 = 2$.
    - From $A(-1, 0, 1)^T = (-4, 0, 4)^T$: $-x_1 + z_1 = -4$, $-x_2 + z_2 = 0$, $-x_3 + z_3 = 4$.
    Adding and subtracting each pair gives $x_1 = 3, z_1 = -1$; $x_2 = 0, z_2 = 0$; $x_3 = -1, z_3 = 3$.
    Thus $A = \begin{pmatrix} 3 & 0 & -1 \\ 0 & 2 & 0 \\ -1 & 0 & 3 \end{pmatrix}$, and therefore:
    $$A - 3I = \begin{pmatrix} 0 & 0 & -1 \\ 0 & -1 & 0 \\ -1 & 0 & 0 \end{pmatrix}$$
    Its determinant is $|A - 3I| = -1(0 - 1) = 1 \neq 0$, so the system has a **unique solution** (namely $x = -3,\ y = -2,\ z = -1$).

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

*(Questions 1–20 are authentic, verified JEE Main 2023–2026 PYQs from `maths_unit_03_2019-2026.md` with zero overlap against any Try These section above. Questions 21–40 are JEE Main-level conceptual and speed practice questions spanning Topics 3.1 to 3.5.)*

1. **[JEE Main 2026 Jan — 21 Jan Shift 2]** For the matrices $A = \begin{pmatrix} 3 & -4 \\ 1 & -1 \end{pmatrix}$ and $B = \begin{pmatrix} -29 & 49 \\ -13 & 18 \end{pmatrix}$, if $(A^{15} + B) \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$, then among the following which one is true?
a) $x = 5,\ y = 7$
b) $x = 18,\ y = 11$
c) $x = 11,\ y = 2$
d) $x = 16,\ y = 3$

2. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Let $A$, $B$ and $C$ be three $2 \times 2$ matrices with real entries such that $B = (I + A)^{-1}$ and $A + C = I$. If $BC = \begin{pmatrix} 1 & -5 \\ -1 & 2 \end{pmatrix}$ and $CB \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 12 \\ -6 \end{pmatrix}$, then $x_1 + x_2$ is:
a) $2$
b) $-2$
c) $0$
d) $4$

3. **[JEE Main 2025 Apr]** If the system of linear equations
$$3x + y + \beta z = 3, \qquad 2x + \alpha y - z = -3, \qquad x + 2y + z = 4$$
has infinitely many solutions, then the value of $22\beta - 9\alpha$ is:
a) $49$
b) $31$
c) $43$
d) $37$

4. **[JEE Main 2025 Apr]** Let the matrix $A = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$ satisfy $A^n = A^{n-2} + A^2 - I$ for $n \ge 3$. Then the sum of all the elements of $A^{50}$ is:
a) $53$
b) $52$
c) $39$
d) $44$

5. **[JEE Main 2023 Apr — 08 Apr Shift 1]** Let $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}$. If $|\operatorname{adj}(\operatorname{adj}(\operatorname{adj}(2A)))| = 16^n$, then $n$ is equal to:
a) $8$
b) $10$
c) $9$
d) $12$

6. **[JEE Main 2025 Apr]** Let $A$ be a $3 \times 3$ matrix such that $|\operatorname{adj}(\operatorname{adj}(\operatorname{adj} A))| = 81$. If
$$S = \left\{n \in \mathbb{Z} : \left(|\operatorname{adj}(\operatorname{adj} A)|\right)^{\frac{(n-1)^2}{2}} = |A|^{3n^2 - 5n - 4}\right\}$$
then $\sum_{n \in S} |A^{n^2 + n}|$ is equal to:
a) $866$
b) $750$
c) $820$
d) $732$

7. **[JEE Main 2025 Apr]** Let $A = \begin{pmatrix} 2 & 2 + p & 2 + p + q \\ 4 & 6 + 2p & 8 + 3p + 2q \\ 6 & 12 + 3p & 20 + 6p + 3q \end{pmatrix}$. If $\det(\operatorname{adj}(\operatorname{adj}(3A))) = 2^m \cdot 3^n$ ($m, n \in \mathbb{N}$), then $m + n$ is equal to:
a) $22$
b) $24$
c) $26$
d) $20$

8. **[JEE Main 2025 Jan]** If the system of linear equations
$$x + y + 2z = 6, \qquad 2x + 3y + az = a + 1, \qquad -x - 3y + bz = 2b$$
where $a, b \in \mathbb{R}$, has infinitely many solutions, then $7a + 3b$ is equal to:
a) $16$
b) $12$
c) $22$
d) $9$

9. **[JEE Main 2025 Jan]** If the system of equations
$$(\lambda - 1)x + (\lambda - 4)y + \lambda z = 5, \qquad \lambda x + (\lambda - 1)y + (\lambda - 4)z = 7, \qquad (\lambda + 1)x + (\lambda + 2)y - (\lambda + 2)z = 9$$
has infinitely many solutions, then $\lambda^2 + \lambda$ is equal to:
a) $6$
b) $10$
c) $20$
d) $12$

10. **[JEE Main 2025 Jan]** Let $\alpha, \beta$ ($\alpha \neq \beta$) be the values of $m$ for which the equations $x + y + z = 1$, $x + 2y + 4z = m$, and $x + 4y + 10z = m^2$ have infinitely many solutions. Then the value of $\sum_{n=1}^{10} (n^\alpha + n^\beta)$ is equal to:
a) $3080$
b) $560$
c) $3410$
d) $440$

11. **[JEE Main 2024 Apr — 05 Apr Shift 1]** If the system of equations
$$11x + y + \lambda z = -5, \qquad 2x + 3y + 5z = 3, \qquad 8x - 19y - 39z = \mu$$
has infinitely many solutions, then $\lambda^4 - \mu$ is equal to:
a) $51$
b) $45$
c) $47$
d) $49$

12. **[JEE Main 2024 Apr — 05 Apr Shift 2]** The values of $m, n$ for which the system of equations
$$x + y + z = 4, \qquad 2x + 5y + 5z = 17, \qquad x + 2y + mz = n$$
has infinitely many solutions, satisfy the equation:
a) $m^2 + n^2 - mn = 39$
b) $m^2 + n^2 - m - n = 46$
c) $m^2 + n^2 + m + n = 64$
d) $m^2 + n^2 + mn = 68$

13. **[JEE Main 2024 Apr — 08 Apr Shift 1]** Let $A = \begin{pmatrix} 2 & a & 0 \\ 1 & 3 & 1 \\ 0 & 5 & b \end{pmatrix}$. If $A^3 = 4A^2 - A - 21I$, where $I$ is the identity matrix of order $3 \times 3$, then $2a + 3b$ is equal to:
a) $-9$
b) $-13$
c) $-10$
d) $-12$

14. **[JEE Main 2024 Apr — 09 Apr Shift 2]** Let $B = \begin{pmatrix} 1 & 3 \\ 1 & 5 \end{pmatrix}$ and $A$ be a $2 \times 2$ matrix such that $AB^{-1} = A^{-1}$. If $BCB^{-1} = A$ and $C^4 + \alpha C^2 + \beta I = O$, then $2\beta - \alpha$ is equal to:
a) $16$
b) $2$
c) $8$
d) $10$

15. **[JEE Main 2024 Jan — 01 Feb Shift 1]** If $A = \begin{pmatrix} \sqrt{2} & 1 \\ -1 & \sqrt{2} \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, $C = ABA^T$ and $X = A^T C^2 A$, then $\det X$ is equal to:
a) $243$
b) $729$
c) $27$
d) $891$

16. **[JEE Main 2024 Jan — 27 Jan Shift 1]** Consider the matrix $f(x) = \begin{pmatrix} \cos x & -\sin x & 0 \\ \sin x & \cos x & 0 \\ 0 & 0 & 1 \end{pmatrix}$.
Given below are two statements:
- Statement I: $f(-x)$ is the inverse of the matrix $f(x)$.
- Statement II: $f(x)f(y) = f(x + y)$.
In the light of the above statements, choose the correct answer from the options given below:
a) Statement I is false but Statement II is true
b) Both Statement I and Statement II are false
c) Statement I is true but Statement II is false
d) Both Statement I and Statement II are true

17. **[JEE Main 2024 Jan — 29 Jan Shift 1]** Let $A$ be a square matrix such that $AA^T = I$. Then $\frac{1}{2} A\left[(A + A^T)^2 + (A - A^T)^2\right]$ is equal to:
a) $A^2 + I$
b) $A^3 + I$
c) $A^2 + A^T$
d) $A^3 + A^T$

18. **[JEE Main 2024 Jan — 29 Jan Shift 2]** Let $A = \begin{pmatrix} 2 & 1 & 2 \\ 6 & 2 & 11 \\ 3 & 3 & 2 \end{pmatrix}$ and $P = \begin{pmatrix} 1 & 2 & 0 \\ 5 & 0 & 2 \\ 7 & 1 & 5 \end{pmatrix}$. The sum of the prime factors of $|P^{-1}AP - 2I|$ is equal to:
a) $26$
b) $27$
c) $66$
d) $23$

19. **[JEE Main 2023 Apr — 13 Apr Shift 2]** Let for $A = \begin{pmatrix} 1 & 2 & 3 \\ \alpha & 3 & 1 \\ 1 & 1 & 2 \end{pmatrix}$, $|A| = 2$. If $|2\operatorname{adj}(2\operatorname{adj}(2A))| = 32^n$, then $3n + \alpha$ is equal to:
a) $9$
b) $11$
c) $12$
d) $10$

20. **[JEE Main 2023 Apr — 13 Apr Shift 2]** If the system of equations
$$2x + y - z = 5, \qquad 2x - 5y + \lambda z = \mu, \qquad x + 2y - 5z = 7$$
has infinitely many solutions, then $(\lambda + \mu)^2 + (\lambda - \mu)^2$ is equal to:
a) $904$
b) $916$
c) $912$
d) $920$

21. **[Practice]** If $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ satisfies $A^2 - 5A + kI = O$, then $k$ equals:
a) $2$
b) $-2$
c) $10$
d) $-10$

22. **[Practice]** The number of $2 \times 2$ matrices with entries from $\{0, 1, 2\}$ whose trace equals $2$ is:
a) $9$
b) $18$
c) $27$
d) $36$

23. **[Practice]** If $A$ is a $2 \times 3$ matrix, $B$ is a $3 \times 4$ matrix, and $C$ is a $4 \times 5$ matrix, then the order of $(ABC)^T$ is:
a) $5 \times 2$
b) $2 \times 5$
c) $3 \times 4$
d) $4 \times 3$

24. **[Practice]** If $A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$, then $A^{10}$ is equal to:
a) $10A$
b) $2^{10}A$
c) $256A$
d) $512A$

25. **[Practice]** If $A$ is a square matrix satisfying $A^2 = I$, then $(A + I)(A - I)$ is equal to:
a) $O$
b) $2I$
c) $I$
d) $-2I$

26. **[Practice]** The number of $3 \times 3$ **skew-symmetric** matrices whose entries all belong to the set $\{-2, -1, 1, 2\}$ is:
a) $64$
b) $16$
c) $4$
d) $0$

27. **[Practice]** Let $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$. Then $A^{2025}$ is equal to:
a) $I$
b) $A$
c) $-A$
d) $-I$

28. **[Practice]** If $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, then $A^{10} - 2A^5 + I$ equals:
a) $I$
b) $2A$
c) $O$
d) $10I$

29. **[Practice]** The area of the triangle with vertices $(-2, -3)$, $(3, 2)$, and $(-1, -8)$ is:
a) $15$ sq. units
b) $30$ sq. units
c) $\frac{15}{2}$ sq. units
d) $12$ sq. units

30. **[Practice]** If the three points $(x, 1)$, $(2, 3)$, and $(4, 7)$ are collinear, then $x$ equals:
a) $0$
b) $1$
c) $-1$
d) $2$

31. **[Practice]** The value of the determinant $\begin{vmatrix} 1 & 1 & 1 \\ 1 & 1 + a & 1 \\ 1 & 1 & 1 + b \end{vmatrix}$ is:
a) $a + b$
b) $1 + a + b$
c) $a + b + ab$
d) $ab$

32. **[Practice]** If $A$ is a $3 \times 3$ matrix with $|A| = -2$, then the value of $|-3A^T|$ is:
a) $-54$
b) $18$
c) $54$
d) $-18$

33. **[Practice]** If $A = \begin{pmatrix} 2 & -3 \\ -4 & 7 \end{pmatrix}$, then $2A^{-1}$ is equal to:
a) $\begin{pmatrix} 7 & 3 \\ 4 & 2 \end{pmatrix}$
b) $\begin{pmatrix} 7 & -3 \\ -4 & 2 \end{pmatrix}$
c) $\begin{pmatrix} 2 & 3 \\ 4 & 7 \end{pmatrix}$
d) $\begin{pmatrix} 14 & 6 \\ 8 & 4 \end{pmatrix}$

34. **[Practice]** If $A$ is a $3 \times 3$ real matrix with $|\operatorname{adj}(A)| = 25$, then the possible value(s) of $|2A|$ are:
a) $40$ only
b) $\pm 40$
c) $\pm 10$
d) $\pm 200$

35. **[Practice]** If $A$ and $B$ are invertible $3 \times 3$ matrices with $|A| = 2$ and $|B| = -1$, then $|\operatorname{adj}(2AB^{-1})|$ equals:
a) $16$
b) $64$
c) $128$
d) $256$

36. **[Practice]** If $A$ is a real $3 \times 3$ orthogonal matrix ($AA^T = I_3$), then $|A|$ must be equal to:
a) $1$ only
b) $-1$ only
c) $\pm 1$
d) $0$

37. **[Practice]** The system of equations $x + y + z = 1$, $2x + 2y + 2z = 2$, $x + y + z = k$ is **inconsistent** for:
a) every $k \neq 1$
b) $k = 1$ only
c) no real value of $k$
d) every $k \in \mathbb{R}$

38. **[Practice]** The homogeneous system $2x + y - z = 0$, $x - y + 2z = 0$, $3x + kz = 0$ has a non-trivial solution when $k$ is equal to:
a) $-1$
b) $1$
c) $3$
d) $0$

39. **[Practice]** If the three linear equations $x + 2y = 5$, $3x - y = 1$, and $kx + y = 5$ are consistent (share a common solution), then $k$ equals:
a) $1$
b) $2$
c) $-3$
d) $3$

40. **[Practice]** Consider the system $x + y + z = 1$, $2x + 2y + 2z = 3$, $3x + 3y + 3z = 4$. Even though $\Delta = \Delta_x = \Delta_y = \Delta_z = 0$, this system actually has:
a) a unique solution
b) infinitely many solutions
c) no solution
d) exactly two solutions

### Answer Key (Unit-End Practice Set)

1. c
2. c
3. b
4. a
5. b
6. d
7. b
8. a
9. d
10. d
11. c
12. a
13. b
14. d
15. b
16. d
17. d
18. a
19. b
20. b
21. b
22. c
23. a
24. d
25. a
26. d
27. b
28. c
29. a
30. b
31. d
32. c
33. a
34. b
35. d
36. c
37. a
38. b
39. d
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **c:** Write $A = I + M$ where $M = \begin{pmatrix} 2 & -4 \\ 1 & -2 \end{pmatrix}$. Compute $M^2 = \begin{pmatrix} 4-4 & -8+8 \\ 2-2 & -4+4 \end{pmatrix} = O$ (nilpotent!). Therefore:
   $$A^{15} = (I + M)^{15} = I + 15M = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + \begin{pmatrix} 30 & -60 \\ 15 & -30 \end{pmatrix} = \begin{pmatrix} 31 & -60 \\ 15 & -29 \end{pmatrix}$$
   Add $B = \begin{pmatrix} -29 & 49 \\ -13 & 18 \end{pmatrix}$:
   $$A^{15} + B = \begin{pmatrix} 2 & -11 \\ 2 & -11 \end{pmatrix}$$
   Then $(A^{15} + B)\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$ gives $2x - 11y = 0 \implies 2x = 11y$. Checking the options, $(x, y) = (11, 2)$ satisfies $2(11) = 11(2) = 22$.

2. **c:** From $A + C = I$, write $C = I - A = 2I - (I + A)$. Since $B = (I + A)^{-1}$, we have $B(I + A) = I = (I + A)B$, so:
   $$BC = B[2I - (I + A)] = 2B - I$$
   and similarly:
   $$CB = [2I - (I + A)]B = 2B - I = BC = \begin{pmatrix} 1 & -5 \\ -1 & 2 \end{pmatrix}$$
   Thus $CB \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 12 \\ -6 \end{pmatrix}$ gives two scalar equations: $x_1 - 5x_2 = 12$ and $-x_1 + 2x_2 = -6$. Add them: $-3x_2 = 6 \implies x_2 = -2$. Substitute back: $x_1 - 5(-2) = 12 \implies x_1 = 2$. Hence $x_1 + x_2 = 2 + (-2) = 0$.

3. **b:** Notice $\Delta_z$ does not contain $\beta$! Solve $\Delta_z = 0$ first:
   $$\Delta_z = \begin{vmatrix} 3 & 1 & 3 \\ 2 & \alpha & -3 \\ 1 & 2 & 4 \end{vmatrix} = 3(4\alpha + 6) - 1(8 + 3) + 3(4 - \alpha) = 12\alpha + 18 - 11 + 12 - 3\alpha = 9\alpha + 19 = 0 \implies \alpha = -\frac{19}{9}$$
   Now use $\Delta = 0$:
   $$\Delta = \begin{vmatrix} 3 & 1 & \beta \\ 2 & \alpha & -1 \\ 1 & 2 & 1 \end{vmatrix} = 3(\alpha + 2) - 1(2 + 1) + \beta(4 - \alpha) = 3\alpha + 3 + \beta(4 - \alpha) = 0$$
   Substitute $9\alpha = -19$: $3\alpha + 3 = -\frac{19}{3} + 3 = -\frac{10}{3}$, and $4 - \alpha = 4 + \frac{19}{9} = \frac{55}{9}$.
   Thus $\frac{55}{9}\beta = \frac{10}{3} \implies \beta = \frac{10}{3} \times \frac{9}{55} = \frac{6}{11}$.
   Therefore $22\beta - 9\alpha = 22\left(\frac{6}{11}\right) - 9\left(-\frac{19}{9}\right) = 12 + 19 = 31$.

4. **a:** Repeatedly substitute $A^n = A^{n-2} + (A^2 - I)$ stepping down by $2$:
   $$A^{50} = A^{48} + (A^2 - I) = A^{46} + 2(A^2 - I) = \dots = A^2 + 24(A^2 - I) = 25A^2 - 24I$$
   Compute $A^2 = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix} \begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}$.
   Thus:
   $$A^{50} = 25\begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix} - 24\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 25 & 1 & 0 \\ 25 & 0 & 1 \end{pmatrix}$$
   Sum of all entries $= 1 + 25 + 1 + 25 + 1 = 53$.

5. **b:** Compute $|A|$ expanding along Row 1:
   $$|A| = 2(4 - 1) - 1(2 - 0) + 0 = 6 - 2 = 4 = 2^2$$
   For order $n = 3$, applying $|\operatorname{adj}(\cdot)|$ three times raises the determinant to the power $(3 - 1)^3 = 2^3 = 8$:
   $$|\operatorname{adj}(\operatorname{adj}(\operatorname{adj}(2A)))| = |2A|^8 = (2^3 |A|)^8 = (2^3 \cdot 2^2)^8 = (2^5)^8 = 2^{40} = (2^4)^{10} = 16^{10}$$
   Comparing with $16^n$ gives $n = 10$.

6. **d:** Order $n = 3$: $|\operatorname{adj}(\operatorname{adj}(\operatorname{adj} A))| = |A|^{(3-1)^3} = |A|^8 = 81 = 3^4$.
   Thus $|A|^2 = 3 \implies ||A|| = \sqrt{3}$.
   Also $|\operatorname{adj}(\operatorname{adj} A)| = |A|^4 = 9 = 3^2$, so:
   $$\left(|\operatorname{adj}(\operatorname{adj} A)|\right)^{\frac{(n-1)^2}{2}} = (3^2)^{\frac{(n-1)^2}{2}} = 3^{(n-1)^2} = |A|^{2(n-1)^2}$$
   Equating exponents of $|A|$ (with $|A| \neq 0, \pm 1$):
   $$2(n - 1)^2 = 3n^2 - 5n - 4 \implies 2n^2 - 4n + 2 = 3n^2 - 5n - 4 \implies n^2 - n - 6 = 0 \implies (n - 3)(n + 2) = 0$$
   So $S = \{-2, 3\}$. Now compute $\sum_{n \in S} |A|^{n^2 + n}$ (since $|A|^2 = 3$):
   - For $n = -2$: $n^2 + n = 4 - 2 = 2 \implies |A|^2 = 3$.
   - For $n = 3$: $n^2 + n = 9 + 3 = 12 \implies |A|^{12} = (|A|^2)^6 = 3^6 = 729$.
   Total sum $= 3 + 729 = 732$.

7. **b:** Eliminate $p$ and $q$ cleanly using column operations (none change the determinant):
   - Apply $C_2 \to C_2 - \frac{p}{2}C_1$ and $C_3 \to C_3 - \frac{p+q}{2}C_1$:
     $$|A| = \begin{vmatrix} 2 & 2 & 2 \\ 4 & 6 & 8 + p \\ 6 & 12 & 20 + 3p \end{vmatrix}$$
   - Apply $C_2 \to C_2 - C_1$ and $C_3 \to C_3 - C_1$:
     $$|A| = \begin{vmatrix} 2 & 0 & 0 \\ 4 & 2 & 4 + p \\ 6 & 6 & 14 + 3p \end{vmatrix}$$
   - Expand along Row 1: $2\left[2(14 + 3p) - 6(4 + p)\right] = 2(28 + 6p - 24 - 6p) = 2(4) = 8 = 2^3$.
   Now compute $\det(\operatorname{adj}(\operatorname{adj}(3A)))$ (order $3$):
   $$|3A|^{(3-1)^2} = |3A|^4 = (3^3 |A|)^4 = (3^3 \cdot 2^3)^4 = 2^{12} \cdot 3^{12}$$
   Thus $m = 12,\ n = 12$, so $m + n = 24$.

8. **a:** Set $\Delta = 0$ and $\Delta_3 = 0$:
   $$\Delta = \begin{vmatrix} 1 & 1 & 2 \\ 2 & 3 & a \\ -1 & -3 & b \end{vmatrix} = 1(3b + 3a) - 1(2b + a) + 2(-6 + 3) = 2a + b - 6 = 0 \implies 2a + b = 6$$
   $$\Delta_3 = \begin{vmatrix} 1 & 1 & 6 \\ 2 & 3 & a + 1 \\ -1 & -3 & 2b \end{vmatrix} = 1(6b + 3a + 3) - 1(4b + a + 1) + 6(-6 + 3) = 2a + 2b - 16 = 0 \implies a + b = 8$$
   Subtract $a + b = 8$ from $2a + b = 6$: $a = -2$. Then $b = 8 - (-2) = 10$.
   *(Verification: Eq 1 is $x + y + 2z = 6$, Eq 2 is $2x + 3y - 2z = -1$, Eq 3 is $-x - 3y + 10z = 20$. Adding Eq 2 and Eq 3 gives $x + 8z = 19$, which matches $3(\text{Eq 1}) - (\text{Eq 2})$: $x + 8z = 19$, confirming infinitely many solutions.)*
   Therefore $7a + 3b = 7(-2) + 3(10) = -14 + 30 = 16$.

9. **d:** Compute $\Delta$ using row operations $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$:
   $$\Delta = \begin{vmatrix} \lambda - 1 & \lambda - 4 & \lambda \\ 1 & 3 & -4 \\ 2 & 6 & -2\lambda - 2 \end{vmatrix}$$
   Now apply $R_3 \to R_3 - 2R_2$: Row 3 becomes $(0,\ 0,\ -2\lambda + 6)$!
   Expand along Row 3:
   $$\Delta = (-2\lambda + 6)\left[3(\lambda - 1) - (\lambda - 4)\right] = -2(\lambda - 3)(2\lambda + 1) = 0$$
   So $\lambda = 3$ or $\lambda = -\frac{1}{2}$.
   Test consistency via $R_3 - 2R_2$ on the RHS as well!
   - $(R_2 - R_1)$ gives RHS $= 7 - 5 = 2$.
   - $(R_3 - R_1)$ gives RHS $= 9 - 5 = 4$.
   - $(R_3 - 2R_2)$ gives $(-2\lambda + 6)z = 4 - 2(2) = 0$!
   Checking $\lambda = -\frac{1}{2}$: $(-2\lambda + 6)z = 0$ forces $z = 0$, while $R_2 - R_1$ gives $x + 3y = 2$ and Eq 1 gives $-\frac{3}{2}x - \frac{9}{2}y = 5$, i.e., $x + 3y = -\frac{10}{3} \neq 2$ (**inconsistent**).
   At $\lambda = 3$, Eq 1 is $2x - y + 3z = 5$, $R_2 - R_1$ is $x + 3y - 4z = 2$, and $R_3 - R_1$ is $2x + 6y - 8z = 4 = 2(R_2 - R_1)$ (**infinitely many solutions!**).
   Thus $\lambda = 3$, and $\lambda^2 + \lambda = 9 + 3 = 12$.

10. **d:** Compute $\Delta = \begin{vmatrix} 1 & 1 & 1 \\ 1 & 2 & 4 \\ 1 & 4 & 10 \end{vmatrix} = 1(20 - 16) - 1(10 - 4) + 1(4 - 2) = 4 - 6 + 2 = 0$.
    For infinitely many solutions, set $\Delta_x = 0$:
    $$\Delta_x = \begin{vmatrix} 1 & 1 & 1 \\ m & 2 & 4 \\ m^2 & 4 & 10 \end{vmatrix} = 1(20 - 16) - 1(10m - 4m^2) + 1(4m - 2m^2) = 2m^2 - 6m + 4 = 2(m - 1)(m - 2) = 0$$
    So $m = 1$ and $m = 2$ (both satisfy $\Delta_y = \Delta_z = 0$ and give consistent dependent equations: for $m=1$, $R_3 - R_1 = 3(R_2 - R_1) = 0$; for $m=2$, $R_3 - R_1 = 3(R_2 - R_1) = 3$).
    Thus $\{\alpha, \beta\} = \{1, 2\}$, and:
    $$\sum_{n=1}^{10} (n^1 + n^2) = \frac{10(11)}{2} + \frac{10(11)(21)}{6} = 55 + 385 = 440$$

11. **c:** Solve $\Delta = 0$:
    $$\Delta = \begin{vmatrix} 11 & 1 & \lambda \\ 2 & 3 & 5 \\ 8 & -19 & -39 \end{vmatrix} = 11(-117 + 95) - 1(-78 - 40) + \lambda(-38 - 24) = -242 + 118 - 62\lambda = -124 - 62\lambda = 0 \implies \lambda = -2$$
    Now set $\Delta_1 = 0$ with $\lambda = -2$:
    $$\Delta_1 = \begin{vmatrix} -5 & 1 & -2 \\ 3 & 3 & 5 \\ \mu & -19 & -39 \end{vmatrix} = -5(-117 + 95) - 1(-117 - 5\mu) - 2(-57 - 3\mu) = 110 + 117 + 5\mu + 114 + 6\mu = 11\mu + 341 = 0 \implies \mu = -31$$
    Therefore $\lambda^4 - \mu = (-2)^4 - (-31) = 16 + 31 = 47$.

12. **a:** Use the row-elimination shortcut!
    - $R_2 - 2R_1$: $3y + 3z = 9 \implies y + z = 3$.
    - $R_3 - R_1$: $y + (m - 1)z = n - 4$.
    For infinitely many solutions, the two equations must be identical: $m - 1 = 1 \implies m = 2$, and $n - 4 = 3 \implies n = 7$.
    Check option **a**: $m^2 + n^2 - mn = 2^2 + 7^2 - (2)(7) = 4 + 49 - 14 = 39$. *(The other three give $44, 62, 67$, none matching!)*

13. **b:** Rewrite the given matrix polynomial in standard Cayley–Hamilton form:
    $$A^3 - 4A^2 + A + 21I = O$$
    Compare with $A^3 - \operatorname{tr}(A)\,A^2 + c_2 A - \det(A)\,I = O$:
    - $\operatorname{tr}(A) = 4 \implies 2 + 3 + b = 4 \implies b = -1$.
    - $\det(A) = -21$. Compute $|A|$ along Row 1 with $b = -1$:
      $$|A| = 2(3(-1) - 5) - a(1(-1) - 0) + 0 = 2(-8) + a = a - 16 = -21 \implies a = -5$$
    Therefore $2a + 3b = 2(-5) + 3(-1) = -10 - 3 = -13$.

14. **d:** From $AB^{-1} = A^{-1}$, right-multiply by $A$ to get $AB^{-1}A = I$, and left-multiply by $A^{-1}$ to obtain $B^{-1}A = A^{-1}$.
    Now square $A = BCB^{-1}$:
    $$A^2 = (BCB^{-1})(BCB^{-1}) = BC^2 B^{-1}$$
    Left-multiply by $B^{-1}$ and right-multiply by $B$:
    $$C^2 = B^{-1} A^2 B = (B^{-1} A)(AB) = A^{-1}(AB) = B$$
    So $C^2 = B = \begin{pmatrix} 1 & 3 \\ 1 & 5 \end{pmatrix}$!
    By $2 \times 2$ Cayley–Hamilton on $B$: $\operatorname{tr}(B) = 6$ and $\det(B) = 5 - 3 = 2$, so:
    $$B^2 - 6B + 2I = O \implies C^4 - 6C^2 + 2I = O$$
    Comparing with $C^4 + \alpha C^2 + \beta I = O$: $\alpha = -6$ and $\beta = 2$. Therefore $2\beta - \alpha = 2(2) - (-6) = 10$.

15. **b:** Compute determinants of $A$ and $B$:
    - $|A| = (\sqrt{2})(\sqrt{2}) - (1)(-1) = 2 + 1 = 3$.
    - $|B| = 1(1) - 0(1) = 1$.
    Use the product rule and $|A^T| = |A|$:
    - $|C| = |ABA^T| = |A| \cdot |B| \cdot |A^T| = |A|^2 |B| = 3^2 \times 1 = 9$.
    - $|X| = |A^T C^2 A| = |A^T| \cdot |C|^2 \cdot |A| = |A|^2 |C|^2 = 9 \times 81 = 729$.

16. **d:** Check **Statement II** first by multiplying $f(x) f(y)$:
    $$f(x)f(y) = \begin{pmatrix} \cos x\cos y - \sin x\sin y & -\cos x\sin y - \sin x\cos y & 0 \\ \sin x\cos y + \cos x\sin y & -\sin x\sin y + \cos x\cos y & 0 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} \cos(x+y) & -\sin(x+y) & 0 \\ \sin(x+y) & \cos(x+y) & 0 \\ 0 & 0 & 1 \end{pmatrix} = f(x + y)$$
    So **Statement II is true**.
    Now set $y = -x$ in Statement II: $f(x)f(-x) = f(0) = I_3$, and similarly $f(-x)f(x) = I_3$. Therefore $f(-x) = [f(x)]^{-1}$, so **Statement I is also true**.

17. **d:** Expand both squares carefully (do NOT assume $A$ and $A^T$ commute!):
    - $(A + A^T)^2 = A^2 + AA^T + A^T A + (A^T)^2$.
    - $(A - A^T)^2 = A^2 - AA^T - A^T A + (A^T)^2$.
    Add them—all cross terms cancel!
    $$(A + A^T)^2 + (A - A^T)^2 = 2A^2 + 2(A^T)^2$$
    Multiply by $\frac{1}{2}A$ on the left and use $AA^T = I$:
    $$\frac{1}{2} A\left[2A^2 + 2(A^T)^2\right] = A^3 + (AA^T)A^T = A^3 + IA^T = A^3 + A^T$$

18. **a:** Rewrite $2I = 2P^{-1}P = P^{-1}(2I)P$ (note $|P| = 1(0-2) - 2(25-14) = -2 - 22 = -24 \neq 0$, so $P$ is invertible!):
    $$|P^{-1}AP - 2I| = |P^{-1}(A - 2I)P| = |P^{-1}| \cdot |A - 2I| \cdot |P| = |A - 2I|$$
    Compute $|A - 2I|$:
    $$|A - 2I| = \begin{vmatrix} 0 & 1 & 2 \\ 6 & 0 & 11 \\ 3 & 3 & 0 \end{vmatrix} = 0 - 1(0 - 33) + 2(18 - 0) = 33 + 36 = 69$$
    Factor $69 = 3 \times 23$. Both $3$ and $23$ are prime, so their sum is $3 + 23 = 26$.

19. **b:** First find $\alpha$ from $|A| = 2$:
    $$|A| = 1(6 - 1) - 2(2\alpha - 1) + 3(\alpha - 3) = 5 - 4\alpha + 2 + 3\alpha - 9 = -\alpha - 2 = 2 \implies \alpha = -4$$
    Next peel $|2\operatorname{adj}(2\operatorname{adj}(2A))|$ from outside to inside (order $n = 3$):
    $$= 2^3 |2\operatorname{adj}(2A)|^2 = 2^3 \left(2^3 |\operatorname{adj}(2A)|\right)^2 = 2^3 \cdot 2^6 \cdot |2A|^4 = 2^9 \cdot (2^3 |A|)^4 = 2^9 \cdot (2^3 \cdot 2)^4 = 2^9 \cdot 2^{16} = 2^{25}$$
    Set $2^{25} = 32^n = (2^5)^n = 2^{5n} \implies n = 5$.
    Therefore $3n + \alpha = 3(5) + (-4) = 11$.

20. **b:** Set $\Delta = 0$:
    $$\Delta = \begin{vmatrix} 2 & 1 & -1 \\ 2 & -5 & \lambda \\ 1 & 2 & -5 \end{vmatrix} = 2(25 - 2\lambda) - 1(-10 - \lambda) - 1(4 + 5) = 50 - 4\lambda + 10 + \lambda - 9 = 51 - 3\lambda = 0 \implies \lambda = 17$$
    Now set $\Delta_3 = 0$ (which does not involve $\lambda$!):
    $$\Delta_3 = \begin{vmatrix} 2 & 1 & 5 \\ 2 & -5 & \mu \\ 1 & 2 & 7 \end{vmatrix} = 2(-35 - 2\mu) - 1(14 - \mu) + 5(4 + 5) = -70 - 4\mu - 14 + \mu + 45 = -39 - 3\mu = 0 \implies \mu = -13$$
    Therefore $(\lambda + \mu)^2 + (\lambda - \mu)^2 = (17 - 13)^2 + (17 + 13)^2 = 4^2 + 30^2 = 16 + 900 = 916$.

21. **b:** By Cayley–Hamilton for $2 \times 2$, $k = \det(A) = 1(4) - 2(3) = 4 - 6 = -2$.

22. **c:** Diagonal entries $(a_{11}, a_{22})$ must come from $\{0, 1, 2\}$ and sum to $2$: valid pairs are $(0, 2)$, $(1, 1)$, and $(2, 0)$ ($3$ choices). The two off-diagonal entries $a_{12}, a_{21}$ can each be anything from $\{0, 1, 2\}$ ($3 \times 3 = 9$ choices). Total $= 3 \times 9 = 27$.

23. **a:** $(A_{2 \times 3} B_{3 \times 4})_{2 \times 4} \cdot C_{4 \times 5}$ has order $2 \times 5$. Taking the transpose flips rows and columns, giving order $5 \times 2$.

24. **d:** Compute $A^2 = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix} = 2A$. Thus $A^3 = 2^2 A$, and by pattern $A^n = 2^{n-1}A$. So $A^{10} = 2^9 A = 512A$.

25. **a:** Since $A$ and $I$ commute: $(A + I)(A - I) = A^2 - I = I - I = O$.

26. **d:** Every skew-symmetric matrix MUST have $0$ on its entire main diagonal. Since $0$ is NOT in the set $\{-2, -1, 1, 2\}$, zero such matrices exist!

27. **b:** Compute $A^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I$, so $A^4 = (-I)^2 = I$. Since $2025 = 4(506) + 1$, we get $A^{2025} = (A^4)^{506} A = I \cdot A = A$.

28. **c:** Write $A = I + N$ where $N = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$ and $N^2 = O$. Then $A^{10} = I + 10N$ and $A^5 = I + 5N$, so $A^{10} - 2A^5 + I = (I + 10N) - 2(I + 5N) + I = O$.

29. **a:** Compute $D = \begin{vmatrix} -2 & -3 & 1 \\ 3 & 2 & 1 \\ -1 & -8 & 1 \end{vmatrix}$. Expand along Row 1: $-2(2 + 8) - (-3)(3 + 1) + 1(-24 + 2) = -20 + 12 - 22 = -30$. Area $= \frac{1}{2}|-30| = 15$ sq. units.

30. **b:** Set $\begin{vmatrix} x & 1 & 1 \\ 2 & 3 & 1 \\ 4 & 7 & 1 \end{vmatrix} = 0$. Apply $R_3 \to R_3 - R_2$: $\begin{vmatrix} x & 1 & 1 \\ 2 & 3 & 1 \\ 2 & 4 & 0 \end{vmatrix} = 0$. Expand along Row 3: $2(1 - 3) - 4(x - 2) = -4 - 4x + 8 = 4 - 4x = 0 \implies x = 1$.

31. **d:** Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$: $\begin{vmatrix} 1 & 1 & 1 \\ 0 & a & 0 \\ 0 & 0 & b \end{vmatrix}$. This is upper triangular, so its determinant is the product of diagonal entries: $1 \cdot a \cdot b = ab$.

32. **c:** Use $|kM| = k^n |M|$ (with $n = 3, k = -3$) and $|A^T| = |A|$: $|-3A^T| = (-3)^3 (-2) = (-27)(-2) = 54$.

33. **a:** $|A| = 2(7) - (-3)(-4) = 14 - 12 = 2$. Therefore $2A^{-1} = 2 \cdot \frac{1}{2} \operatorname{adj}(A) = \operatorname{adj}(A) = \begin{pmatrix} 7 & 3 \\ 4 & 2 \end{pmatrix}$.

34. **b:** For order $3$, $|\operatorname{adj}(A)| = |A|^2 = 25 \implies |A| = \pm 5$ (both signs are valid!). Thus $|2A| = 2^3 |A| = 8(\pm 5) = \pm 40$.

35. **d:** $|\operatorname{adj}(2AB^{-1})| = |2AB^{-1}|^2 = \left(2^3 \cdot |A| \cdot \frac{1}{|B|}\right)^2 = \left(8 \cdot 2 \cdot (-1)\right)^2 = (-16)^2 = 256$.

36. **c:** Take determinants of $AA^T = I_3$: $|A||A^T| = 1 \implies |A|^2 = 1 \implies |A| = \pm 1$.

37. **a:** Notice Eq 2 ($2x + 2y + 2z = 2$) simplifies to $x + y + z = 1$ (same plane as Eq 1). Eq 3 says $x + y + z = k$, which contradicts $x + y + z = 1$ for every $k \neq 1$.

38. **b:** A homogeneous system has a non-trivial solution iff $\Delta = 0$:
    $$\Delta = \begin{vmatrix} 2 & 1 & -1 \\ 1 & -1 & 2 \\ 3 & 0 & k \end{vmatrix} = 2(-k) - 1(k - 6) - 1(0 + 3) = -2k - k + 6 - 3 = 3 - 3k = 0 \implies k = 1$$

39. **d:** Solve the first two equations: multiply Eq 2 by $2$ ($6x - 2y = 2$) and add to Eq 1 ($x + 2y = 5$) to get $7x = 7 \implies x = 1$, hence $y = 2$. Substitute $(1, 2)$ into Eq 3: $k(1) + 2 = 5 \implies k = 3$.

40. **c:** This is the classic **parallel-distinct-planes trap**! Even though all four $3 \times 3$ determinants vanish (all rows of $A$ are proportional), dividing gives $x + y + z = 1$, $x + y + z = \frac{3}{2}$, and $x + y + z = \frac{4}{3}$, which contradict each other. Hence there is **no solution**!
