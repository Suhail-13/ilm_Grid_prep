# Unit 07: Algebra — Part 2 (Class 12)

## Complete List of AMUEEE Topics

- Topic 7.1: Matrices — concept, notation, order, equality, types of matrices, zero and identity matrix, transpose of a matrix, symmetric and skew-symmetric matrices; addition, multiplication and scalar multiplication of matrices, simple properties of addition, multiplication and scalar multiplication; non-commutativity of multiplication and existence of non-zero matrices whose product is the zero matrix (restrict to square matrices of order 2); elementary row and column operations; invertible matrices and proof of the uniqueness of inverse (if it exists).
- Topic 7.2: Determinants — determinant of a square matrix (up to $3 \times 3$ matrices), properties of determinants, minors, cofactors and applications of determinants in finding the area of a triangle; adjoint and inverse of a square matrix; consistency, inconsistency and number of solutions of a system of linear equations by examples; solving systems of linear equations in two or three variables (having unique solution) using the inverse of a matrix.

---

## Topic 7.1: Matrices

### Full Detailed Explanation

#### Everyday Intuition
In Class 10, you solved two equations like $2x + 3y = 8$ and $x - y = 1$, and you arranged marks or prices in neat rows and columns in a notebook. A **matrix** is simply that rectangular grid of numbers, enclosed inside square brackets `[ ]` or round brackets `( )`, so that we can do arithmetic on the whole table at once! Imagine a small shop selling pens and notebooks at two branches: Branch A sells $12$ pens and $5$ notebooks, while Branch B sells $8$ pens and $9$ notebooks. Storing those four numbers in a $2 \times 2$ grid lets a computer update stock, calculate total sales, or apply a $10\%$ discount to every item in a single step. Even better, once you learn how matrices multiply, you can rotate points in a 3D video game, encode secret messages, and solve systems of $3$ (or $3000$!) linear equations effortlessly.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 680 250" width="100%" style="max-width:740px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Matrix multiplication row-by-column rule showing a 2 by 3 matrix times a 3 by 2 matrix producing a 2 by 2 matrix" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u07t1-arr-gold" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="u07t1-arr-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="4" y="4" width="672" height="242" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="340" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Matrix Multiplication: Row of A &#215; Column of B = Entry of C</text>
  <!-- Matrix A (2x3) -->
  <text x="115" y="54" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">A (2 &#215; 3)</text>
  <path d="M 52 64 L 42 64 L 42 138 L 52 138" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M 178 64 L 188 64 L 188 138 L 178 138" fill="none" stroke="currentColor" stroke-width="2"/>
  <!-- Highlight Row 2 of A -->
  <rect x="47" y="102" width="136" height="30" rx="5" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.4"/>
  <text x="72" y="87" font-family="system-ui,sans-serif" font-size="12" text-anchor="middle" fill="#64748B">a&#8321;&#8321;</text>
  <text x="115" y="87" font-family="system-ui,sans-serif" font-size="12" text-anchor="middle" fill="#64748B">a&#8321;&#8322;</text>
  <text x="158" y="87" font-family="system-ui,sans-serif" font-size="12" text-anchor="middle" fill="#64748B">a&#8321;&#8323;</text>
  <text x="72" y="121" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2563EB">a&#8322;&#8321;</text>
  <text x="115" y="121" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2563EB">a&#8322;&#8322;</text>
  <text x="158" y="121" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2563EB">a&#8322;&#8323;</text>
  <text x="218" y="107" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="currentColor">&#215;</text>
  <!-- Matrix B (3x2) -->
  <text x="305" y="54" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">B (3 &#215; 2)</text>
  <path d="M 262 60 L 252 60 L 252 152 L 262 152" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M 348 60 L 358 60 L 358 152 L 348 152" fill="none" stroke="currentColor" stroke-width="2"/>
  <!-- Highlight Col 1 of B -->
  <rect x="260" y="65" width="44" height="82" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.4"/>
  <text x="282" y="84" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#0F9D58">b&#8321;&#8321;</text>
  <text x="282" y="111" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#0F9D58">b&#8322;&#8321;</text>
  <text x="282" y="138" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#0F9D58">b&#8323;&#8321;</text>
  <text x="328" y="84" font-family="system-ui,sans-serif" font-size="12" text-anchor="middle" fill="#64748B">b&#8321;&#8322;</text>
  <text x="328" y="111" font-family="system-ui,sans-serif" font-size="12" text-anchor="middle" fill="#64748B">b&#8322;&#8322;</text>
  <text x="328" y="138" font-family="system-ui,sans-serif" font-size="12" text-anchor="middle" fill="#64748B">b&#8323;&#8322;</text>
  <!-- Equals arrow -->
  <line x1="378" y1="102" x2="438" y2="102" stroke="#B8860B" stroke-width="2" marker-end="url(#u07t1-arr-gold)"/>
  <text x="408" y="94" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">dot product</text>
  <!-- Matrix C (2x2) -->
  <text x="518" y="54" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#B8860B">C = AB (2 &#215; 2)</text>
  <path d="M 468 64 L 458 64 L 458 138 L 468 138" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M 568 64 L 578 64 L 578 138 L 568 138" fill="none" stroke="currentColor" stroke-width="2"/>
  <rect x="466" y="102" width="50" height="30" rx="5" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="1.6"/>
  <text x="491" y="87" font-family="system-ui,sans-serif" font-size="12" text-anchor="middle" fill="#64748B">c&#8321;&#8321;</text>
  <text x="543" y="87" font-family="system-ui,sans-serif" font-size="12" text-anchor="middle" fill="#64748B">c&#8321;&#8322;</text>
  <text x="491" y="121" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#B8860B">c&#8322;&#8321;</text>
  <text x="543" y="121" font-family="system-ui,sans-serif" font-size="12" text-anchor="middle" fill="#64748B">c&#8322;&#8322;</text>
  <!-- Formula & Order Check Strip -->
  <rect x="34" y="169" width="612" height="62" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-opacity="0.35" stroke-width="1.1"/>
  <text x="340" y="191" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">c&#8322;&#8321; = a&#8322;&#8321;b&#8321;&#8321; + a&#8322;&#8322;b&#8322;&#8321; + a&#8322;&#8323;b&#8323;&#8321;  (multiply matching pairs, then add)</text>
  <line x1="215" y1="205" x2="292" y2="205" stroke="#2563EB" stroke-width="1.3" marker-end="url(#u07t1-arr-blue)"/>
  <text x="128" y="210" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" text-anchor="middle" fill="#DC2626">Inner numbers match: (2 &#215; 3)(3 &#215; 2)</text>
  <text x="455" y="210" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" text-anchor="middle" fill="#0F9D58">Outer numbers give result order: 2 &#215; 2</text>
  <text x="340" y="226" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">Note: AB (2 &#215; 2) and BA (3 &#215; 3) do not even have the same order — so AB &#8800; BA in general!</text>
</svg>

1. **Concept, Notation, Order, and Equality:**
   - A **matrix** is an ordered rectangular array of numbers or functions arranged in $m$ horizontal **rows** and $n$ vertical **columns**. It is written as $A = [a_{ij}]_{m \times n}$, where $a_{ij}$ is the element in the $i$-th row ($1 \le i \le m$) and $j$-th column ($1 \le j \le n$).
   - **Order** is written as $m \times n$ (read "$m$ by $n$"). Total number of elements is $mn$.
   - **Equality of Matrices:** Two matrices $A = [a_{ij}]$ and $B = [b_{ij}]$ are equal ($A = B$) if and only if (i) they have the **same order**, and (ii) every corresponding entry is equal: $a_{ij} = b_{ij}$ for all $i, j$.

2. **Types of Matrices:**
   - **Row matrix:** Only $1$ row (order $1 \times n$). Example: $\begin{bmatrix} 2 & -5 & 7 \end{bmatrix}$.
   - **Column matrix:** Only $1$ column (order $m \times 1$).
   - **Zero (Null) matrix ($O$):** Every element is $0$.
   - **Square matrix:** Number of rows equals number of columns ($m = n$). Its **principal (main) diagonal** consists of entries $a_{11}, a_{22}, \dots, a_{nn}$, and their sum $\operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii}$ is the **trace** of $A$.
   - **Diagonal matrix:** A square matrix with all non-diagonal entries zero ($a_{ij} = 0$ for $i \neq j$), written $\operatorname{diag}(d_1, d_2, \dots, d_n)$.
   - **Scalar matrix:** A diagonal matrix whose diagonal elements are all equal ($a_{ii} = k$).
   - **Identity (Unit) matrix ($I$ or $I_n$):** A scalar matrix with every diagonal element equal to $1$ ($a_{ii} = 1$, $a_{ij} = 0$ for $i \neq j$). It acts like the number $1$ in matrix multiplication: $AI = IA = A$.
   - **Upper / Lower triangular matrix:** Square matrix with all entries below / above the main diagonal equal to $0$.

3. **Addition, Subtraction, and Scalar Multiplication:**
   - **Addition/Subtraction ($A \pm B$):** Defined **only** when $A$ and $B$ have the exact same order. Operate element by element: $[a_{ij} \pm b_{ij}]$. Properties: commutative ($A + B = B + A$), associative ($(A+B)+C = A+(B+C)$), additive identity ($A + O = A$), additive inverse ($A + (-A) = O$).
   - **Scalar Multiplication ($kA$):** Multiply every single element of $A$ by the scalar $k$: $k[a_{ij}] = [ka_{ij}]$. Properties: $k(A+B) = kA + kB$, $(k+l)A = kA + lA$, and $k(lA) = (kl)A$.

4. **Matrix Multiplication and Its Surprising Behaviour:**
   - For $A = [a_{ij}]_{m \times n}$ and $B = [b_{jk}]_{n \times p}$, the product $C = AB$ is defined **only** when (columns of $A$) $=$ (rows of $B$). The resulting matrix $C$ has order $m \times p$, with entry:
     $$c_{ik} = \sum_{j=1}^{n} a_{ij} b_{jk}$$
   - **Properties that still hold:** Associativity $(AB)C = A(BC)$, distributivity $A(B+C) = AB + AC$ and $(A+B)C = AC + BC$, multiplicative identity $AI_n = I_m A = A$, and scalar pull-out $k(AB) = (kA)B = A(kB)$.
   - **Non-commutativity:** In general, **$AB \neq BA$**! Even when both $A$ and $B$ are $2 \times 2$ square matrices, swapping their order usually gives a different matrix. Hence $(A + B)^2 = A^2 + AB + BA + B^2$ (you **cannot** write $2AB$ unless $AB = BA$!).
   - **Zero divisors (order 2):** For real numbers, $ab = 0$ forces $a = 0$ or $b = 0$. For matrices, **two non-zero matrices can multiply to give the zero matrix!** Example:
     $$\begin{bmatrix} 0 & -1 \\ 0 & 2 \end{bmatrix} \begin{bmatrix} 3 & 5 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$
     Therefore, the cancellation law fails: $AB = AC$ (with $A \neq O$) does **not** imply $B = C$ (unless $A$ is invertible).

5. **Transpose, Symmetric, and Skew-Symmetric Matrices:**
   - The **transpose** $A^T$ (or $A'$) is obtained by swapping rows and columns of $A$. If $A$ is $m \times n$, then $A^T$ is $n \times m$, with $(A^T)_{ij} = a_{ji}$.
   - **Key transpose rules:** $(A^T)^T = A$, $(kA)^T = kA^T$, $(A \pm B)^T = A^T \pm B^T$, and the **reversal law**: $(AB)^T = B^T A^T$.
   - **Symmetric matrix:** A square matrix with $A^T = A$ (i.e., $a_{ij} = a_{ji}$).
   - **Skew-symmetric matrix:** A square matrix with $A^T = -A$ (i.e., $a_{ij} = -a_{ji}$). Putting $i = j$ gives $a_{ii} = -a_{ii} \implies 2a_{ii} = 0 \implies$ **every diagonal entry of a skew-symmetric matrix is $0$**!
   - **Unique Decomposition Theorem:** Every square matrix $A$ can be uniquely written as the sum of a symmetric matrix and a skew-symmetric matrix:
     $$A = \underbrace{\frac{1}{2}(A + A^T)}_{\text{symmetric}} + \underbrace{\frac{1}{2}(A - A^T)}_{\text{skew-symmetric}}$$

6. **Special Square Matrices (High-Yield for AMUEEE):**
   - **Idempotent:** $A^2 = A$ (so $A^n = A$ for all integers $n \ge 1$).
   - **Involutory:** $A^2 = I$ (so $A^{-1} = A$).
   - **Nilpotent of index $k$:** $A^k = O$ for some smallest positive integer $k$.
   - **Orthogonal:** $AA^T = A^T A = I$ (so $A^{-1} = A^T$). Rotation matrices $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ are orthogonal!

7. **Elementary Operations, Invertible Matrices, and Uniqueness of Inverse:**
   - There are three **elementary row operations** (and three identical column operations):
     1. Interchange two rows: $R_i \leftrightarrow R_j$.
     2. Multiply a row by a non-zero scalar $k \neq 0$: $R_i \to k R_i$.
     3. Add a scalar multiple of one row to another row: $R_i \to R_i + k R_j$.
   - A square matrix $A$ of order $n$ is called **invertible** if there exists a square matrix $B$ of order $n$ such that $AB = BA = I_n$. We write $B = A^{-1}$. (Rectangular matrices never have an inverse.)
   - **Proof of Uniqueness of Inverse:** Suppose both $B$ and $C$ are inverses of $A$. Then $AB = BA = I$ and $AC = CA = I$. Using associativity:
     $$B = BI = B(AC) = (BA)C = IC = C$$
     Therefore, if the inverse of a square matrix exists, it is **unique**.
   - **Reversal law for inverse:** $(AB)^{-1} = B^{-1} A^{-1}$, and $(A^{-1})^T = (A^T)^{-1}$, $(A^{-1})^{-1} = A$.
   - **Finding $A^{-1}$ by elementary row operations:** Start with $A = I A$ and apply row operations only until $A$ turns into $I$; the same steps turn the right-hand $I$ into $A^{-1}$, giving $I = A^{-1} A$. (For column operations, start with $A = A I$ and never mix row and column operations in the same problem!)

#### Formulas, Symbols & Conditions
- Order notation: $A = [a_{ij}]_{m \times n}$, total elements $= mn$.
- Matrix product condition: $A_{m \times n} B_{n \times p} = C_{m \times p}$, where $c_{ik} = \sum_{j=1}^n a_{ij} b_{jk}$.
- Binomial expansion (valid **only** when $AB = BA$, e.g., $A$ and $I$):
  $$(I + A)^n = I + \binom{n}{1}A + \binom{n}{2}A^2 + \dots + A^n$$
- Transpose reversal: $(AB)^T = B^T A^T$; Inverse reversal: $(AB)^{-1} = B^{-1} A^{-1}$.
- Symmetric & skew-symmetric split: $A = \frac{1}{2}(A + A^T) + \frac{1}{2}(A - A^T)$.
- $2 \times 2$ quick inverse (when $ad - bc \neq 0$):
  $$\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$
- Trace properties: $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B)$, $\operatorname{tr}(kA) = k\operatorname{tr}(A)$, $\operatorname{tr}(AB) = \operatorname{tr}(BA)$.

#### Common Mistakes & Traps
- **Trap 1:** Expanding $(A + B)^2$ as $A^2 + 2AB + B^2$ or $(A + B)(A - B)$ as $A^2 - B^2$. **Fix:** Always expand carefully as $A^2 + AB + BA + B^2$ and $A^2 - AB + BA - B^2$; combine middle terms only if $AB = BA$.
- **Trap 2:** Writing $(AB)^T = A^T B^T$ or $(AB)^{-1} = A^{-1} B^{-1}$. **Fix:** Always **reverse the order** ("socks and shoes" rule: put on socks then shoes, take off shoes then socks!).
- **Trap 3:** Mixing row operations and column operations while finding $A^{-1}$. **Fix:** Stick strictly to row operations ($A = IA$) OR strictly to column operations ($A = AI$).
- **Trap 4:** Thinking a $2 \times 2$ matrix with $a_{11} = a_{22} = 0$ is automatically skew-symmetric. **Fix:** You must also have $a_{21} = -a_{12}$.
- **Trap 5:** Assuming $A^2 = O \implies A = O$. **Fix:** False! For example, $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \neq O$ has $A^2 = O$.

#### AMUEEE Speed Shortcuts
- **Upper-triangular power trick:** $\begin{bmatrix} 1 & a \\ 0 & 1 \end{bmatrix}^n = \begin{bmatrix} 1 & na \\ 0 & 1 \end{bmatrix}$ and $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}^n = \begin{bmatrix} \cos n\theta & -\sin n\theta \\ \sin n\theta & \cos n\theta \end{bmatrix}$.
- **Diagonal power trick:** If $D = \operatorname{diag}(d_1, d_2, \dots, d_n)$, then $D^k = \operatorname{diag}(d_1^k, d_2^k, \dots, d_n^k)$. For $D^2 = D$, each $d_i \in \{0, 1\}$, giving $2^n$ idempotent diagonal matrices ($2^n - 1$ non-zero!).
- **If $AB = A$ and $BA = B$:** Immediately deduce $A^2 = A$, $B^2 = B$ (both idempotent!), and $(A + B)^n = 2^{n-1}(A + B)$ for $n \ge 1$.
- **Similarity power trick:** If $P$ is orthogonal ($P^T P = I$) and $Q = PAP^T$, then $Q^n = P A^n P^T$ and $P^T Q^n P = A^n$ (saves $5$ minutes!).
- **Count of symmetric vs skew-symmetric entries of order $n$:** Independent entries in a symmetric matrix $= \frac{n(n+1)}{2}$; in a skew-symmetric matrix $= \frac{n(n-1)}{2}$ (since diagonal entries must be $0$).

---

### Solved Examples (Topic 7.1)

#### Example 1 (Basic)
**Question:** Construct a $2 \times 3$ matrix $A = [a_{ij}]$ whose elements are given by $a_{ij} = \frac{|2i - 3j|}{2}$.
**Solution:**
- Step 1: A $2 \times 3$ matrix has $i \in \{1, 2\}$ and $j \in \{1, 2, 3\}$.
- Step 2: Compute each entry:
  - $a_{11} = \frac{|2 - 3|}{2} = \frac{1}{2}$, $a_{12} = \frac{|2 - 6|}{2} = 2$, $a_{13} = \frac{|2 - 9|}{2} = \frac{7}{2}$.
  - $a_{21} = \frac{|4 - 3|}{2} = \frac{1}{2}$, $a_{22} = \frac{|4 - 6|}{2} = 1$, $a_{23} = \frac{|4 - 9|}{2} = \frac{5}{2}$.
- Step 3: Write the matrix:
  $$A = \begin{bmatrix} \frac{1}{2} & 2 & \frac{7}{2} \\ \frac{1}{2} & 1 & \frac{5}{2} \end{bmatrix}$$

#### Example 2 (Foundation)
**Question:** Find $x, y, z$ if $\begin{bmatrix} x + y & 2 \\ 5 + z & xy \end{bmatrix} = \begin{bmatrix} 6 & 2 \\ 5 & 8 \end{bmatrix}$.
**Solution:**
- Step 1: Equate corresponding entries: $x + y = 6$, $5 + z = 5$, and $xy = 8$.
- Step 2: From $5 + z = 5$, we get $z = 0$.
- Step 3: From $x + y = 6$ and $xy = 8$, the numbers $x, y$ satisfy $t^2 - 6t + 8 = 0 \implies (t - 2)(t - 4) = 0$.
- Step 4: Therefore $(x, y, z) = (2, 4, 0)$ or $(4, 2, 0)$.

#### Example 3 (Application)
**Question:** Express $A = \begin{bmatrix} 3 & 5 \\ 1 & -1 \end{bmatrix}$ as the sum of a symmetric matrix and a skew-symmetric matrix.
**Solution:**
- Step 1: Compute the transpose: $A^T = \begin{bmatrix} 3 & 1 \\ 5 & -1 \end{bmatrix}$.
- Step 2: Symmetric part $P = \frac{1}{2}(A + A^T) = \frac{1}{2}\begin{bmatrix} 6 & 6 \\ 6 & -2 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ 3 & -1 \end{bmatrix}$ (clearly $P^T = P$).
- Step 3: Skew-symmetric part $Q = \frac{1}{2}(A - A^T) = \frac{1}{2}\begin{bmatrix} 0 & 4 \\ -4 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 2 \\ -2 & 0 \end{bmatrix}$ (clearly $Q^T = -Q$).
- Step 4: Check $P + Q = \begin{bmatrix} 3 & 5 \\ 1 & -1 \end{bmatrix} = A$.

#### Example 4 (Intermediate)
**Question:** Find the inverse of $A = \begin{bmatrix} 1 & 2 \\ 2 & -1 \end{bmatrix}$ using elementary row operations.
**Solution:**
- Step 1: Write $A = IA$:
  $$\begin{bmatrix} 1 & 2 \\ 2 & -1 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} A$$
- Step 2: Apply $R_2 \to R_2 - 2R_1$:
  $$\begin{bmatrix} 1 & 2 \\ 0 & -5 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix} A$$
- Step 3: Apply $R_2 \to -\frac{1}{5} R_2$:
  $$\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ \frac{2}{5} & -\frac{1}{5} \end{bmatrix} A$$
- Step 4: Apply $R_1 \to R_1 - 2R_2$:
  $$\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} \frac{1}{5} & \frac{2}{5} \\ \frac{2}{5} & -\frac{1}{5} \end{bmatrix} A$$
- Step 5: Thus $A^{-1} = \frac{1}{5}\begin{bmatrix} 1 & 2 \\ 2 & -1 \end{bmatrix}$. (Quick check: $AA^{-1} = \frac{1}{5}\begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix} = I_2$.)

#### Example 5 (AMUEEE Entrance Level)
**Question:** If $A = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$, evaluate $B^{-1} A^{10} B$.
**Solution:**
- Step 1: Use the upper-triangular power rule: $A^{10} = \begin{bmatrix} 1 & 20 \\ 0 & 1 \end{bmatrix}$.
- Step 2: Notice $B$ is a $90^\circ$ orthogonal matrix, so $B^{-1} = B^T = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$.
- Step 3: Multiply $A^{10} B = \begin{bmatrix} 1 & 20 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix} = \begin{bmatrix} -20 & 1 \\ -1 & 0 \end{bmatrix}$.
- Step 4: Multiply $B^{-1}(A^{10} B) = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} \begin{bmatrix} -20 & 1 \\ -1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ -20 & 1 \end{bmatrix}$.

---

### "Try These" Questions (Topic 7.1)

1. **[AMUEEE 2015]** The number of non-zero diagonal matrices of order $4$ satisfying $A^2 = A$ is
a) $2$
b) $4$
c) $16$
d) $15$

2. **[AMUEEE 2016]** If $\begin{bmatrix} \alpha & \beta \\ \gamma & -\alpha \end{bmatrix}$ is to be a square root of the two-rowed unit matrix, then $\alpha, \beta$ and $\gamma$ should satisfy the relation
a) $1 + \alpha^2 + \beta\gamma = 0$
b) $1 - \alpha^2 - \beta\gamma = 0$
c) $1 - \alpha^2 + \beta\gamma = 0$
d) $1 + \alpha^2 - \beta\gamma = 0$

3. **[AMUEEE 2016]** If $A$ and $B$ are two square matrices such that $AB = A$ and $BA = B$, then
a) $A$ and $B$ are idempotent
b) only $A$ is idempotent
c) only $B$ is idempotent
d) None of the above

4. **[AMUEEE 2017]** If $A = \begin{bmatrix} \alpha & 0 \\ 1 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 \\ 5 & 1 \end{bmatrix}$ and $A^2 = B$, then the value of $\alpha$ is
a) $\alpha = \pm 1$
b) $\alpha = 4$
c) not possible
d) Both (a) and (b)

5. **[AMUEEE 2022]** If $P = \begin{bmatrix} x & y & z \end{bmatrix}$, $Q = \begin{bmatrix} a & h & g \\ h & b & f \\ g & f & c \end{bmatrix}$ and $R = \begin{bmatrix} x \\ y \\ z \end{bmatrix}$, then $[ax^2 + by^2 + cz^2 + 2hxy + 2gzx + 2fyz]$ is:
a) $(PQ)R$
b) $(PR)Q$
c) $P(RQ)$
d) None of these

6. **[Practice Question]** The total number of possible matrices of order $3 \times 3$ with each entry chosen from $\{0, 1, 2\}$ is:
a) $27$
b) $512$
c) $19683$
d) $729$

7. **[Practice Question]** If $A$ is a $3 \times 4$ matrix and $B$ is a matrix such that both $A^T B$ and $BA^T$ are defined, then the order of $B$ is:
a) $3 \times 4$
b) $4 \times 3$
c) $3 \times 3$
d) $4 \times 4$

8. **[Practice Question]** If $A$ and $B$ are symmetric matrices of the same order, then $AB - BA$ is always a:
a) symmetric matrix
b) skew-symmetric matrix
c) zero matrix
d) identity matrix

9. **[Practice Question]** For $A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$, if $A + A^T = I_2$, then the principal value of $\theta$ in $[0, \pi]$ is:
a) $\frac{\pi}{6}$
b) $\frac{\pi}{3}$
c) $\frac{\pi}{4}$
d) $\frac{\pi}{2}$

10. **[Practice Question]** Which pair of non-zero $2 \times 2$ matrices satisfies $AB = O$?
a) $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, B = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$
b) $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}, B = \begin{bmatrix} 2 & -4 \\ -1 & 2 \end{bmatrix}$
c) $A = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}, B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$
d) $A = \begin{bmatrix} 2 & 1 \\ 0 & 1 \end{bmatrix}, B = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$

11. **[Practice Question]** How many distinct $3 \times 3$ skew-symmetric matrices can be formed if each strictly upper-triangular entry is chosen from $\{-1, 0, 1\}$?
a) $9$
b) $27$
c) $81$
d) $729$

12. **[Practice Question]** If $A = \begin{bmatrix} 0 & 2 \\ -2 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$, then $(AB)^T$ equals:
a) $\begin{bmatrix} 0 & -2 \\ 2 & -6 \end{bmatrix}$
b) $\begin{bmatrix} 0 & 2 \\ -2 & -6 \end{bmatrix}$
c) $\begin{bmatrix} 0 & -2 \\ 2 & 6 \end{bmatrix}$
d) $\begin{bmatrix} 6 & -2 \\ 2 & 0 \end{bmatrix}$

13. **[Practice Question]** If $A = \begin{bmatrix} 2 & 3 \\ 1 & 2 \end{bmatrix}$, then $A^{-1}$ is equal to:
a) $\begin{bmatrix} 2 & 3 \\ 1 & 2 \end{bmatrix}$
b) $\begin{bmatrix} 2 & -3 \\ -1 & 2 \end{bmatrix}$
c) $\begin{bmatrix} -2 & 3 \\ 1 & -2 \end{bmatrix}$
d) $\begin{bmatrix} 1 & -3 \\ -1 & 2 \end{bmatrix}$

14. **[Practice Question]** If $A$ and $B$ are invertible matrices of the same order, which statement is ALWAYS true?
a) $(A + B)^{-1} = A^{-1} + B^{-1}$
b) $(AB)^{-1} = A^{-1} B^{-1}$
c) $(AB)^{-1} = B^{-1} A^{-1}$
d) $AB = BA$

15. **[Practice Question]** If $A = \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix}$, then for every positive integer $n$, the matrix $A^n$ equals:
a) $\begin{bmatrix} 1 + 2n & -4n \\ n & 1 - 2n \end{bmatrix}$
b) $\begin{bmatrix} 3n & -4n \\ n & -n \end{bmatrix}$
c) $\begin{bmatrix} 1 + n & -4n \\ n & 1 - n \end{bmatrix}$
d) $\begin{bmatrix} 1 + 2n & -2n \\ n & 1 - 2n \end{bmatrix}$

#### Answer Key (Topic 7.1)
1. d
2. b
3. a
4. c
5. a
6. c
7. a
8. b
9. b
10. b
11. b
12. a
13. b
14. c
15. a

#### Step-by-Step Solutions (Topic 7.1)
1. **d:** Let $A = \operatorname{diag}(d_1, d_2, d_3, d_4)$. Then $A^2 = \operatorname{diag}(d_1^2, d_2^2, d_3^2, d_4^2) = A$ implies $d_i^2 = d_i$, so each $d_i \in \{0, 1\}$. There are $2^4 = 16$ such diagonal matrices in total; excluding the zero matrix $(0, 0, 0, 0)$ leaves $16 - 1 = 15$.
2. **b:** Squaring $A = \begin{bmatrix} \alpha & \beta \\ \gamma & -\alpha \end{bmatrix}$ gives $A^2 = \begin{bmatrix} \alpha^2 + \beta\gamma & 0 \\ 0 & \alpha^2 + \beta\gamma \end{bmatrix}$. Setting $A^2 = I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ yields $\alpha^2 + \beta\gamma = 1$, i.e., $1 - \alpha^2 - \beta\gamma = 0$.
3. **a:** Using associativity, $A^2 = A \cdot A = (AB)A = A(BA) = AB = A$, and $B^2 = B \cdot B = (BA)B = B(AB) = BA = B$. Hence both $A$ and $B$ are idempotent.
4. **c:** Compute $A^2 = \begin{bmatrix} \alpha^2 & 0 \\ \alpha + 1 & 1 \end{bmatrix}$. For $A^2 = B = \begin{bmatrix} 1 & 0 \\ 5 & 1 \end{bmatrix}$, we need $\alpha^2 = 1$ (so $\alpha = \pm 1$) and $\alpha + 1 = 5$ (so $\alpha = 4$) simultaneously, which is impossible.
5. **a:** The orders are $P_{1 \times 3}$, $Q_{3 \times 3}$, and $R_{3 \times 1}$. First $PQ = \begin{bmatrix} ax + hy + gz & hx + by + fz & gx + fy + cz \end{bmatrix}_{1 \times 3}$. Multiplying on the right by $R$ gives $[ax^2 + by^2 + cz^2 + 2hxy + 2gzx + 2fyz]_{1 \times 1}$. Note $(PR)Q$ and $P(RQ)$ are not even dimensionally defined.
6. **c:** A $3 \times 3$ matrix has $9$ entries. Each entry has $3$ independent choices ($0, 1,$ or $2$), so the total number of matrices is $3^9 = 19683$.
7. **a:** $A^T$ has order $4 \times 3$. For $A^T B$ to exist, $B$ must have $3$ rows; for $BA^T$ to exist, $B$ must have $4$ columns. Therefore, $B$ has order $3 \times 4$.
8. **b:** Given $A^T = A$ and $B^T = B$, compute $(AB - BA)^T = (AB)^T - (BA)^T = B^T A^T - A^T B^T = BA - AB = -(AB - BA)$. Thus $AB - BA$ is skew-symmetric.
9. **b:** $A + A^T = \begin{bmatrix} 2\cos\theta & 0 \\ 0 & 2\cos\theta \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} \implies \cos\theta = \frac{1}{2} \implies \theta = \frac{\pi}{3}$.
10. **b:** Check product of option (b): $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}\begin{bmatrix} 2 & -4 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 2-2 & -4+4 \\ 4-4 & -8+8 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, even though neither $A$ nor $B$ is zero!
11. **b:** In a $3 \times 3$ skew-symmetric matrix, all $3$ diagonal entries are $0$, and the $3$ lower-triangular entries are fixed as the negatives of the $3$ upper-triangular entries ($a_{12}, a_{13}, a_{23}$). Each of these $3$ entries has $3$ choices, giving $3^3 = 27$ matrices.
12. **a:** First $AB = \begin{bmatrix} 0 & 2 \\ -2 & 0 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 2 \\ -2 & -6 \end{bmatrix}$. Taking the transpose gives $(AB)^T = \begin{bmatrix} 0 & -2 \\ 2 & -6 \end{bmatrix}$.
13. **b:** For $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ with $ad - bc = 4 - 3 = 1$, swap the main diagonal and negate the off-diagonal: $A^{-1} = \begin{bmatrix} 2 & -3 \\ -1 & 2 \end{bmatrix}$.
14. **c:** Verify $(AB)(B^{-1} A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = I$ and $(B^{-1} A^{-1})(AB) = I$. The other three statements are false in general.
15. **a:** For $n = 1$: $\begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix}$ matches (a). Test $n = 2$: $A^2 = \begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 3 & -4 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 5 & -8 \\ 2 & -3 \end{bmatrix}$, which matches $\begin{bmatrix} 1 + 4 & -8 \\ 2 & 1 - 4 \end{bmatrix}$ in (a). By induction, (a) holds for all $n \ge 1$.

---

## Topic 7.2: Determinants

### Full Detailed Explanation

#### Everyday Intuition
In Class 10 coordinate geometry, you learned a formula for the area of a triangle given three vertices, and you checked whether three points lay on a straight line (area $= 0$). You also checked when two lines $a_1 x + b_1 y = c_1$ and $a_2 x + b_2 y = c_2$ intersect at one unique point: exactly when $a_1 b_2 - a_2 b_1 \neq 0$! That magic single number $a_1 b_2 - a_2 b_1$ is a **determinant**. Every square matrix $A$ has a single number attached to it, called $\det(A)$ (also written $|A|$—careful, this does **not** mean absolute value!). Geometrically, it tells you the area (in 2D) or volume (in 3D) scaling factor of the matrix. Algebraically, it tells you immediately whether a matrix has an inverse ($\det(A) \neq 0$) and whether a system of linear equations has a unique solution.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 680 265" width="100%" style="max-width:740px; height:auto; display:block; margin:12px auto;" role="img" aria-label="3 by 3 determinant cofactor sign grid and Rule of Sarrus diagonal expansion diagram" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u07t2-arr-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="u07t2-arr-red" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
  </defs>
  <rect x="4" y="4" width="672" height="257" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="340" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">3 &#215; 3 Determinant: Cofactor Sign Grid &amp; Rule of Sarrus</text>
  <!-- Left Panel: Sign Grid -->
  <rect x="24" y="44" width="210" height="196" rx="8" fill="#B8860B" fill-opacity="0.05" stroke="#C59B27" stroke-opacity="0.4" stroke-width="1.1"/>
  <text x="129" y="65" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">Cofactor Signs (-1)&#8304;&#8314;&#8318;</text>
  <!-- 3x3 cells -->
  <rect x="60" y="80" width="42" height="36" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="81" y="104" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>
  <rect x="108" y="80" width="42" height="36" rx="5" fill="#DC2626" fill-opacity="0.15" stroke="#DC2626" stroke-width="1.3"/>
  <text x="129" y="104" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#DC2626">&#8722;</text>
  <rect x="156" y="80" width="42" height="36" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="177" y="104" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>

  <rect x="60" y="122" width="42" height="36" rx="5" fill="#DC2626" fill-opacity="0.15" stroke="#DC2626" stroke-width="1.3"/>
  <text x="81" y="146" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#DC2626">&#8722;</text>
  <rect x="108" y="122" width="42" height="36" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="129" y="146" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>
  <rect x="156" y="122" width="42" height="36" rx="5" fill="#DC2626" fill-opacity="0.15" stroke="#DC2626" stroke-width="1.3"/>
  <text x="177" y="146" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#DC2626">&#8722;</text>

  <rect x="60" y="164" width="42" height="36" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="81" y="188" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>
  <rect x="108" y="164" width="42" height="36" rx="5" fill="#DC2626" fill-opacity="0.15" stroke="#DC2626" stroke-width="1.3"/>
  <text x="129" y="188" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#DC2626">&#8722;</text>
  <rect x="156" y="164" width="42" height="36" rx="5" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="177" y="188" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>
  <text x="129" y="220" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">i+j even &#8594; +   |   i+j odd &#8594; &#8722;</text>
  <text x="129" y="233" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Always expand along row/col with most 0s</text>

  <!-- Right Panel: Rule of Sarrus -->
  <rect x="256" y="44" width="400" height="196" rx="8" fill="#2563EB" fill-opacity="0.04" stroke="#2563EB" stroke-opacity="0.35" stroke-width="1.1"/>
  <text x="456" y="65" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">Rule of Sarrus (Repeat Col 1 &amp; Col 2 on the Right)</text>
  <!-- Vertical det bars and dashed separator -->
  <line x1="292" y1="78" x2="292" y2="188" stroke="currentColor" stroke-width="1.8"/>
  <line x1="474" y1="78" x2="474" y2="188" stroke="currentColor" stroke-width="1.8"/>
  <line x1="484" y1="78" x2="484" y2="188" stroke="#64748B" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- 3 downward + diagonals (blue) -->
  <line x1="316" y1="88" x2="448" y2="178" stroke="#2563EB" stroke-width="2" stroke-opacity="0.55" marker-end="url(#u07t2-arr-blue)"/>
  <line x1="382" y1="88" x2="514" y2="178" stroke="#2563EB" stroke-width="2" stroke-opacity="0.55" marker-end="url(#u07t2-arr-blue)"/>
  <line x1="448" y1="88" x2="580" y2="178" stroke="#2563EB" stroke-width="2" stroke-opacity="0.55" marker-end="url(#u07t2-arr-blue)"/>
  <!-- 3 upward - diagonals (red) -->
  <line x1="316" y1="178" x2="448" y2="88" stroke="#DC2626" stroke-width="2" stroke-opacity="0.55" marker-end="url(#u07t2-arr-red)"/>
  <line x1="382" y1="178" x2="514" y2="88" stroke="#DC2626" stroke-width="2" stroke-opacity="0.55" marker-end="url(#u07t2-arr-red)"/>
  <line x1="448" y1="178" x2="580" y2="88" stroke="#DC2626" stroke-width="2" stroke-opacity="0.55" marker-end="url(#u07t2-arr-red)"/>
  <!-- Entries -->
  <text x="318" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">a&#8321;</text>
  <text x="383" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">b&#8321;</text>
  <text x="448" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">c&#8321;</text>
  <text x="515" y="96" font-family="system-ui,sans-serif" font-size="13" text-anchor="middle" fill="#64748B">a&#8321;</text>
  <text x="580" y="96" font-family="system-ui,sans-serif" font-size="13" text-anchor="middle" fill="#64748B">b&#8321;</text>

  <text x="318" y="138" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">a&#8322;</text>
  <text x="383" y="138" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">b&#8322;</text>
  <text x="448" y="138" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">c&#8322;</text>
  <text x="515" y="138" font-family="system-ui,sans-serif" font-size="13" text-anchor="middle" fill="#64748B">a&#8322;</text>
  <text x="580" y="138" font-family="system-ui,sans-serif" font-size="13" text-anchor="middle" fill="#64748B">b&#8322;</text>

  <text x="318" y="180" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">a&#8323;</text>
  <text x="383" y="180" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">b&#8323;</text>
  <text x="448" y="180" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">c&#8323;</text>
  <text x="515" y="180" font-family="system-ui,sans-serif" font-size="13" text-anchor="middle" fill="#64748B">a&#8323;</text>
  <text x="580" y="180" font-family="system-ui,sans-serif" font-size="13" text-anchor="middle" fill="#64748B">b&#8323;</text>
  <!-- Legend -->
  <text x="456" y="211" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">(+) Add 3 downward diagonals: a&#8321;b&#8322;c&#8323; + b&#8321;c&#8322;a&#8323; + c&#8321;a&#8322;b&#8323;</text>
  <text x="456" y="229" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">(&#8722;) Subtract 3 upward diagonals: a&#8323;b&#8322;c&#8321; + b&#8323;c&#8322;a&#8321; + c&#8323;a&#8322;b&#8321;</text>
</svg>

1. **Evaluating Determinants up to $3 \times 3$:**
   - **Order $1$:** If $A = [a]$, then $\det(A) = a$.
   - **Order $2$:** If $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, then $\det(A) = ad - bc$.
   - **Order $3$:** Expand along any row or column using the alternating sign grid above (or use the Rule of Sarrus—note that Sarrus works **only** for $3 \times 3$, never for $4 \times 4$!):
     $$\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = a_1(b_2 c_3 - b_3 c_2) - b_1(a_2 c_3 - a_3 c_2) + c_1(a_2 b_3 - a_3 b_2)$$

2. **Properties of Determinants (Saves Huge Time!):**
   - **Transpose:** $\det(A^T) = \det(A)$. Rows and columns behave identically!
   - **Swap:** Swapping any two rows (or columns) multiplies $\det(A)$ by $-1$.
   - **Identical/Proportional rows:** If any two rows (or columns) are identical or proportional, $\det(A) = 0$.
   - **Scalar factoring:** Multiplying **one** row (or column) by $k$ multiplies the determinant by $k$. Therefore, for an $n \times n$ matrix:
     $$\det(kA) = k^n \det(A)$$
   - **Zero row/column:** If all entries of a row or column are $0$, $\det(A) = 0$.
   - **Splitting sum:** If a row (or column) is a sum of two terms, the determinant splits into a sum of two determinants with all other rows unchanged.
   - **Row/Column addition invariance:** $R_i \to R_i + k R_j$ (or $C_i \to C_i + k C_j$, $i \neq j$) leaves $\det(A)$ **completely unchanged**!
   - **Triangular/Diagonal matrices:** $\det(A)$ equals the product of the main diagonal entries $a_{11} a_{22} \cdot s a_{nn}$.
   - **Product rule:** $\det(AB) = \det(A) \cdot \det(B)$. Hence $\det(A^m) = [\det(A)]^m$ and $\det(A^{-1}) = \frac{1}{\det(A)}$.

3. **Minors, Cofactors, and Area of a Triangle:**
   - The **minor** $M_{ij}$ of element $a_{ij}$ is the determinant left after deleting row $i$ and column $j$.
   - The **cofactor** of $a_{ij}$ is $A_{ij}$ (or $C_{ij}$) $= (-1)^{i+j} M_{ij}$.
   - **Key Cofactor Property:** Multiplying elements of a row by cofactors of the **same** row gives $\det(A)$; multiplying them by cofactors of a **different** row gives **$0$**:
     $$\sum_{j=1}^{n} a_{ij} C_{kj} = \begin{cases} \det(A), & i = k \\ 0, & i \neq k \end{cases}$$
   - **Area of $\triangle ABC$** with vertices $(x_1, y_1), (x_2, y_2), (x_3, y_3)$:
     $$\text{Area} = \frac{1}{2} \left| \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} \right|$$
     Always take the positive value for area; when given the area $K$, use **both** $+K$ and $-K$ when solving for an unknown coordinate! Three points are **collinear** if and only if the determinant equals $0$.

4. **Adjoint and Inverse of a Square Matrix:**
   - The **adjoint** (adjugate) of $A$, denoted $\operatorname{adj} A$, is the **transpose** of the cofactor matrix: $\operatorname{adj} A = [C_{ij}]^T$.
   - **Fundamental Identity:** $A(\operatorname{adj} A) = (\operatorname{adj} A)A = \det(A) \, I_n$.
   - **Singular vs Non-singular:** $A$ is **singular** if $\det(A) = 0$ (no inverse!) and **non-singular** (invertible) if $\det(A) \neq 0$.
   - **Inverse Formula:** For non-singular $A$, $A^{-1} = \frac{1}{\det(A)} \operatorname{adj} A$.
   - **Power-packed Adjoint Identities (for $n \times n$ matrix $A$):**
     1. $\det(\operatorname{adj} A) = [\det(A)]^{n-1}$
     2. $\operatorname{adj}(\operatorname{adj} A) = [\det(A)]^{n-2} A$ (for $n \ge 2$)
     3. $\det(\operatorname{adj}(\operatorname{adj} A)) = [\det(A)]^{(n-1)^2}$
     4. $\operatorname{adj}(kA) = k^{n-1} \operatorname{adj} A$
     5. $\operatorname{adj}(AB) = (\operatorname{adj} B)(\operatorname{adj} A)$ and $\operatorname{adj}(A^T) = (\operatorname{adj} A)^T$

5. **Consistency and Solving Linear Systems ($AX = B$):**
   - Write the system in matrix form $AX = B$, where $A$ is the coefficient matrix, $X = \begin{bmatrix} x \\ y \\ z \end{bmatrix}$, and $B$ is the constant column.
   - **Case 1: $\det(A) \neq 0$** $\implies$ **Consistent, unique solution** given by $X = A^{-1} B$.
   - **Case 2: $\det(A) = 0$** $\implies$ Compute $(\operatorname{adj} A) B$:
     - If $(\operatorname{adj} A) B \neq O$ $\implies$ **Inconsistent (no solution)**.
     - If $(\operatorname{adj} A) B = O$ $\implies$ Either **consistent with infinitely many solutions** (most common) OR inconsistent (special rank-deficient 3-plane cases like parallel planes with no common line — always double-check by eliminating a variable!).
   - **Homogeneous System ($AX = O$):** Always consistent because $X = O$ (the trivial solution) works.
     - If $\det(A) \neq 0$: **only the trivial solution** $(0, 0, 0)$.
     - If $\det(A) = 0$: **infinitely many non-zero (non-trivial) solutions**!

#### Formulas, Symbols & Conditions
- $2 \times 2$ determinant: $\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$.
- Scalar rule: $\det(kA) = k^n \det(A)$ for $A_{n \times n}$.
- Skew-symmetric determinant: For **odd** order $n$, $\det(A) = 0$ always! (Proof: $\det(A) = \det(A^T) = \det(-A) = (-1)^n \det(A) = -\det(A) \implies \det(A) = 0$.)
- Orthogonal matrix: $AA^T = I \implies [\det(A)]^2 = 1 \implies \det(A) = \pm 1$.
- Adjoint formula: $A^{-1} = \frac{1}{\det(A)} \operatorname{adj} A$ (valid iff $\det(A) \neq 0$).
- Cayley–Hamilton Theorem (AMUEEE speed tool): Every square matrix satisfies its own characteristic equation $\det(A - \lambda I) = 0$.
  - For $2 \times 2$: $A^2 - \operatorname{tr}(A)\,A + \det(A)\,I = O$.
  - For $3 \times 3$: $A^3 - \operatorname{tr}(A)\,A^2 + (\text{sum of principal } 2\times 2\text{ minors})\,A - \det(A)\,I = O$.

#### Common Mistakes & Traps
- **Trap 1:** Pulling a scalar $k$ out of a $3 \times 3$ determinant as $k\det(A)$ instead of $k^3 \det(A)$. **Fix:** Each row contributes one factor of $k$, so $\det(kA) = k^n \det(A)$!
- **Trap 2:** Forgetting to **transpose** the cofactor matrix when computing $\operatorname{adj} A$. **Fix:** Row cofactors become **column** entries of $\operatorname{adj} A$.
- **Trap 3:** Confusing determinant bars $|A|$ with absolute value. **Fix:** A determinant can be negative! For triangle area, take the absolute value of the determinant result; for finding a vertex from a given area, keep $\pm$!
- **Trap 4:** Doing row operation $R_i \to 2R_i + R_j$ and assuming the determinant didn't change. **Fix:** Scaling the target row $R_i$ by $2$ multiplies the determinant by $2$! Only $R_i \to R_i + kR_j$ (coefficient $1$ on $R_i$) keeps $\det$ unchanged.
- **Trap 5:** Assuming $\det(A) = 0$ in a non-homogeneous system always means "no solution." **Fix:** It can mean either no solution or infinitely many solutions—check $(\operatorname{adj} A)B$ and eliminate a variable!

#### AMUEEE Speed Shortcuts
- **Plug-in test for algebraic identities:** To evaluate $\begin{vmatrix} 1 & a & bc \\ 1 & b & ca \\ 1 & c & ab \end{vmatrix}$ quickly, substitute $a = 1, b = 2, c = 3$ and compare the number with each option! (Keep options distinguishable—if two options tie, try $a = 0, b = 1, c = 2$.)
- **Zero-sum row/column shortcut:** If $R_1 + R_2 + R_3 = (0, 0, 0)$ (or all rows share the same sum $S$), replace $R_1 \to R_1 + R_2 + R_3$ and factor out $S$ immediately!
- **Circulant determinant identity:** $\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix} = -(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) = 3abc - a^3 - b^3 - c^3$.
- **Standard Vandermonde identity:** $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (a - b)(b - c)(c - a)$.
- **Avoid computing $A^{-1}$ from scratch in Cayley–Hamilton problems:** Write $\det(A - \lambda I) = 0$, swap $\lambda \to A$, and multiply by $A^{-1}$ to express $A^{-1}$ as a quadratic in $A$ in under $30$ seconds!

---

### Solved Examples (Topic 7.2)

#### Example 1 (Basic)
**Question:** Evaluate $\begin{vmatrix} 3 & -4 & 5 \\ 1 & 1 & -2 \\ 2 & 3 & 1 \end{vmatrix}$ by expanding along Row 1.
**Solution:**
- Step 1: Apply the sign pattern $+, -, +$ along Row 1:
  $$3\begin{vmatrix} 1 & -2 \\ 3 & 1 \end{vmatrix} - (-4)\begin{vmatrix} 1 & -2 \\ 2 & 1 \end{vmatrix} + 5\begin{vmatrix} 1 & 1 \\ 2 & 3 \end{vmatrix}$$
- Step 2: Evaluate each $2 \times 2$ minor:
  $$3(1 + 6) + 4(1 + 4) + 5(3 - 2) = 3(7) + 4(5) + 5(1) = 21 + 20 + 5 = 46$$

#### Example 2 (Foundation)
**Question:** Find the value(s) of $k$ if the area of the triangle with vertices $(k, 0), (4, 0), (0, 2)$ is $4$ square units.
**Solution:**
- Step 1: Using the area formula, $\frac{1}{2}\begin{vmatrix} k & 0 & 1 \\ 4 & 0 & 1 \\ 0 & 2 & 1 \end{vmatrix} = \pm 4$.
- Step 2: Expand along Column 2 (two zeros!):
  $$-2(k - 4) = \pm 8 \implies k - 4 = \mp 4$$
- Step 3: Solving both cases gives $k = 0$ or $k = 8$.

#### Example 3 (Application)
**Question:** If $A$ is a square matrix of order $3$ with $\det(A) = 4$, find $\det(3A)$ and $\det(\operatorname{adj} A)$.
**Solution:**
- Step 1: Since order $n = 3$, $\det(kA) = k^3 \det(A)$, so $\det(3A) = 3^3 \times 4 = 27 \times 4 = 108$.
- Step 2: Using $\det(\operatorname{adj} A) = [\det(A)]^{n-1} = [\det(A)]^2 = 4^2 = 16$.

#### Example 4 (Intermediate)
**Question:** Solve the system $2x + 3y = 13$ and $x - 2y = -4$ using the matrix inverse method.
**Solution:**
- Step 1: Write $AX = B$ with $A = \begin{bmatrix} 2 & 3 \\ 1 & -2 \end{bmatrix}$, $X = \begin{bmatrix} x \\ y \end{bmatrix}$, $B = \begin{bmatrix} 13 \\ -4 \end{bmatrix}$.
- Step 2: Compute $\det(A) = 2(-2) - 3(1) = -7 \neq 0$ (so a unique solution exists).
- Step 3: Compute $A^{-1} = \frac{1}{-7}\begin{bmatrix} -2 & -3 \\ -1 & 2 \end{bmatrix} = \frac{1}{7}\begin{bmatrix} 2 & 3 \\ 1 & -2 \end{bmatrix}$.
- Step 4: Multiply $X = A^{-1} B = \frac{1}{7}\begin{bmatrix} 2(13) + 3(-4) \\ 1(13) + (-2)(-4) \end{bmatrix} = \frac{1}{7}\begin{bmatrix} 14 \\ 21 \end{bmatrix} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$.
- Step 5: Thus $x = 2, y = 3$. (Check: $2(2)+3(3)=13$, $2-6=-4$.)

#### Example 5 (AMUEEE Entrance Level)
**Question:** If $A$ is a $3 \times 3$ non-singular matrix with $\det(A) = 2$, find $\det\left[2\operatorname{adj}(3A)\right]$.
**Solution:**
- Step 1: Pull out the scalar $2$ from a $3 \times 3$ determinant: $\det[2\operatorname{adj}(3A)] = 2^3 \det(\operatorname{adj}(3A)) = 8 \det(\operatorname{adj}(3A))$.
- Step 2: Use $\det(\operatorname{adj} M) = (\det M)^{3-1} = (\det M)^2$ with $M = 3A$:
  $$\det(\operatorname{adj}(3A)) = [\det(3A)]^2 = [3^3 \det(A)]^2 = [27 \times 2]^2 = 54^2 = 2916$$
- Step 3: Multiply by $8$: $8 \times 2916 = 23328$.

---

### "Try These" Questions (Topic 7.2)

1. **[AMUEEE 2017]** If $A$ is an orthogonal matrix, then
a) $|A| = 0$
b) $|A| = \pm 1$
c) $|A| = \pm 2$
d) $|A| = \pm \frac{1}{2}$

2. **[AMUEEE 2017]** If $a, b, c$ are roots of the equation $x^3 + px + q = 0$, then the value of $\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix}$ is
a) $1$
b) $2$
c) $0$
d) $3$

3. **[AMUEEE 2017]** If $A = \begin{bmatrix} 2 & 3 \\ 5 & -2 \end{bmatrix}$ be such that $A^{-1} = \lambda A$. Then, the value of $\lambda$ is
a) $\frac{1}{17}$
b) $\frac{1}{18}$
c) $\frac{1}{19}$
d) $\frac{1}{21}$

4. **[AMUEEE 2024]** $\begin{vmatrix} 1 & a & bc \\ 1 & b & ca \\ 1 & c & ab \end{vmatrix} = ?$
a) $1$
b) $abc$
c) $ab + bc + ca$
d) $(a - b)(b - c)(c - a)$

5. **[AMUEEE 2021]** If the system of equations $x - ky - z = 0, kx - y - z = 0, x + y - z = 0$ has a non-zero solution, then the possible values of $k$ are
a) $-1, 2$
b) $1, 2$
c) $1, -2$
d) $1, -1$

6. **[Practice Question]** If $A$ is a $3 \times 3$ skew-symmetric matrix, then $\det(A)$ is always equal to:
a) $1$
b) $-1$
c) $0$
d) depends on the entries

7. **[Practice Question]** The points $(a, b + c)$, $(b, c + a)$, and $(c, a + b)$ are:
a) always vertices of a right triangle
b) always collinear
c) collinear only if $a + b + c = 0$
d) vertices of an equilateral triangle

8. **[Practice Question]** If $\begin{vmatrix} x & 2 \\ 18 & x \end{vmatrix} = \begin{vmatrix} 6 & 2 \\ 18 & 6 \end{vmatrix}$, then $x$ equals:
a) $6$ only
b) $\pm 6$
c) $-6$ only
d) $0$

9. **[Practice Question]** For a $3 \times 3$ matrix $A = [a_{ij}]$ with cofactors $A_{ij}$, the expression $a_{11} A_{31} + a_{12} A_{32} + a_{13} A_{33}$ equals:
a) $\det(A)$
b) $-\det(A)$
c) $0$
d) $3\det(A)$

10. **[Practice Question]** For which value of $\lambda$ is the system $2x + 3y = 5$, $4x + \lambda y = 10$ consistent with infinitely many solutions?
a) $\lambda = 3$
b) $\lambda = 6$
c) $\lambda \neq 6$
d) $\lambda = -6$

11. **[Practice Question]** If $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$, then $\operatorname{adj} A$ is:
a) $\begin{bmatrix} 4 & -2 \\ -3 & 1 \end{bmatrix}$
b) $\begin{bmatrix} 4 & -3 \\ -2 & 1 \end{bmatrix}$
c) $\begin{bmatrix} -4 & 2 \\ 3 & -1 \end{bmatrix}$
d) $\begin{bmatrix} 1 & -2 \\ -3 & 4 \end{bmatrix}$

12. **[Practice Question]** If $A$ is a $3 \times 3$ invertible matrix such that $\det(A^{-1}) = \frac{1}{5}$, then $\det(2\operatorname{adj} A)$ equals:
a) $50$
b) $100$
c) $200$
d) $400$

13. **[Practice Question]** If $\begin{vmatrix} 1 & \omega & \omega^2 \\ \omega & \omega^2 & 1 \\ \omega^2 & 1 & \omega \end{vmatrix}$ is evaluated where $\omega$ is a complex cube root of unity ($\omega \neq 1$), its value is:
a) $1$
b) $\omega$
c) $0$
d) $3$

14. **[Practice Question]** The system of equations $x + y + z = 2$, $2x + 2y + 2z = 5$, $x - y + z = 1$ is:
a) consistent with unique solution
b) consistent with infinitely many solutions
c) inconsistent (no solution)
d) homogeneous

15. **[Practice Question]** What is the cofactor $C_{23}$ of the element $a_{23}$ in the matrix $\begin{bmatrix} 2 & -3 & 5 \\ 6 & 0 & 4 \\ 1 & 5 & -7 \end{bmatrix}$?
a) $13$
b) $-13$
c) $7$
d) $-7$

#### Answer Key (Topic 7.2)
1. b
2. c
3. c
4. d
5. d
6. c
7. b
8. b
9. c
10. b
11. a
12. c
13. c
14. c
15. b

#### Step-by-Step Solutions (Topic 7.2)
1. **b:** Since $A$ is orthogonal, $AA^T = I$. Taking determinants gives $|A||A^T| = |I| \implies |A|^2 = 1 \implies |A| = \pm 1$.
2. **c:** By the circulant identity, $\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix} = -(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$. For $x^3 + px + q = 0$, Vieta's formula gives $a + b + c = 0$, so the determinant is $0$.
3. **c:** $|A| = 2(-2) - 3(5) = -19$, and $\operatorname{adj} A = \begin{bmatrix} -2 & -3 \\ -5 & 2 \end{bmatrix} = -A$. Hence $A^{-1} = \frac{1}{-19}(-A) = \frac{1}{19}A$, so $\lambda = \frac{1}{19}$.
4. **d:** Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$: $\begin{vmatrix} 1 & a & bc \\ 0 & b - a & c(a - b) \\ 0 & c - a & b(a - c) \end{vmatrix} = (b - a)(c - a)\begin{vmatrix} 1 & a & bc \\ 0 & 1 & -c \\ 0 & 1 & -b \end{vmatrix} = (b - a)(c - a)(c - b) = (a - b)(b - c)(c - a)$.
5. **d:** For a non-zero solution, $\begin{vmatrix} 1 & -k & -1 \\ k & -1 & -1 \\ 1 & 1 & -1 \end{vmatrix} = 0$. Apply $R_1 \to R_1 - R_3$ and $R_2 \to R_2 - R_3$: $\begin{vmatrix} 0 & -k - 1 & 0 \\ k - 1 & -2 & 0 \\ 1 & 1 & -1 \end{vmatrix} = 0 \implies -1 \cdot (k + 1)(k - 1) = 0 \implies k = \pm 1$.
6. **c:** For any skew-symmetric matrix, $A^T = -A$. Taking determinants: $|A| = |A^T| = |-A| = (-1)^3 |A| = -|A| \implies 2|A| = 0 \implies |A| = 0$.
7. **b:** Area determinant is $\begin{vmatrix} a & b+c & 1 \\ b & c+a & 1 \\ c & a+b & 1 \end{vmatrix}$. Apply $C_1 \to C_1 + C_2$ to make Column 1 equal to $(a+b+c)\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$, proportional to Column 3. So the determinant is $0$, and the points are always collinear!
8. **b:** $x^2 - 36 = 36 - 36 = 0 \implies x^2 = 36 \implies x = \pm 6$.
9. **c:** The sum of products of elements of Row 1 with cofactors of a different row (Row 3) is always $0$.
10. **b:** The second equation is twice the first equation ($4x + 6y = 10$) if and only if $\lambda = 6$, giving infinitely many solutions.
11. **a:** For a $2 \times 2$ matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$, $\operatorname{adj} A = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix} = \begin{bmatrix} 4 & -2 \\ -3 & 1 \end{bmatrix}$.
12. **c:** $\det(A^{-1}) = \frac{1}{5} \implies \det(A) = 5$. For order $n = 3$, $\det(2\operatorname{adj} A) = 2^3 \det(\operatorname{adj} A) = 8 \times [\det(A)]^2 = 8 \times 25 = 200$.
13. **c:** Apply $C_1 \to C_1 + C_2 + C_3$. Every entry in Column 1 becomes $1 + \omega + \omega^2 = 0$, so the determinant is $0$.
14. **c:** The first equation multiplied by $2$ gives $2x + 2y + 2z = 4$, which directly contradicts the second equation $2x + 2y + 2z = 5$. Hence the system is inconsistent (no solution).
15. **b:** Delete Row 2 and Column 3: $M_{23} = \begin{vmatrix} 2 & -3 \\ 1 & 5 \end{vmatrix} = 10 - (-3) = 13$. Including the sign $(-1)^{2+3} = -1$ gives $C_{23} = -13$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** If $\begin{vmatrix} a & a^2 & 1 + a^3 \\ b & b^2 & 1 + b^3 \\ c & c^2 & 1 + c^3 \end{vmatrix} = 0$ and vectors $(1, a, a^2)$, $(1, b, b^2)$ and $(1, c, c^2)$ are non-coplanar, then the product $abc$ equals
a) $2$
b) $-1$
c) $1$
d) $0$

2. **[AMUEEE 2016]** The only integral root of the equation $\begin{vmatrix} 2 - y & 2 & 3 \\ 2 & 5 - y & 6 \\ 3 & 4 & 10 - y \end{vmatrix} = 0$ is
a) $y = 3$
b) $y = 2$
c) $y = 1$
d) None of these

3. **[AMUEEE 2016]** The determinant $\begin{vmatrix} xp + y & x & y \\ yp + z & y & z \\ 0 & xp + y & yp + z \end{vmatrix} = 0$ if
a) $x, y, z$ are in AP
b) $x, y, z$ are in GP
c) $x, y, z$ are in HP
d) $xy, yz, zx$ are in AP

4. **[AMUEEE 2018]** If $A = \begin{pmatrix} 0 & 1 & 2 \\ 1 & 2 & 3 \\ 3 & \alpha & 1 \end{pmatrix}$ and $A^{-1} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} & \frac{1}{2} \\ -4 & 3 & \beta \\ \frac{5}{2} & -\frac{3}{2} & \frac{1}{2} \end{pmatrix}$, then
a) $\alpha = 2, \beta = -\frac{1}{2}$
b) $\alpha = 1, \beta = -1$
c) $\alpha = -1, \beta = 1$
d) $\alpha = \frac{1}{2}, \beta = \frac{1}{2}$

5. **[AMUEEE 2018]** If $a, b, c$ are integers between $1$ and $9$ and $a51, b41, c31$ are three-digit numbers and the value of determinant $D = \begin{vmatrix} 5 & 4 & 3 \\ a51 & b41 & c31 \\ a & b & c \end{vmatrix}$ is zero, then $a, b, c$ are
a) in GP
b) in AP
c) equal
d) None of the above

6. **[AMUEEE 2018]** If $A = \begin{bmatrix} k & l \\ m & n \end{bmatrix}$ and $kn \neq lm$, then the value of $A^2 - (k + n)A + (kn - lm)I$ (where $I$ is the identity matrix of order $2 \times 2$) equals
a) the zero matrix of order $2 \times 2$
b) $A$
c) $-A$
d) $2A$

7. **[AMUEEE 2021]** Let $A = \begin{bmatrix} 0 & \tan\frac{\theta}{2} \\ -\tan\frac{\theta}{2} & 0 \end{bmatrix}$ and $(I + A)(I - A)^T = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$, then the value of $13(a^2 + b^2)$ is equal to
a) $26\sec^2\frac{\theta}{2}$
b) $13\tan^4\frac{\theta}{2}$
c) $26\tan^2\frac{\theta}{2}$
d) $13\sec^4\frac{\theta}{2}$

8. **[AMUEEE 2021]** If $A = \begin{pmatrix} -2 & 3 \\ 4 & -1 \end{pmatrix}$, then $\operatorname{adj}(3A^2 - 12A)$ is equal to
a) $\begin{bmatrix} 72 & -84 \\ -63 & 51 \end{bmatrix}$
b) $\begin{bmatrix} 51 & 63 \\ 84 & 72 \end{bmatrix}$
c) $\begin{bmatrix} 51 & 84 \\ 63 & 72 \end{bmatrix}$
d) $\begin{bmatrix} 72 & -63 \\ -84 & 51 \end{bmatrix}$

9. **[AMUEEE 2021]** The value of the determinant $\begin{vmatrix} a^2 & a & 1 \\ \cos n\theta & \cos(n+1)\theta & \cos(n+2)\theta \\ \sin n\theta & \sin(n+1)\theta & \sin(n+2)\theta \end{vmatrix}$ is
a) independent of $n$
b) independent of $a$
c) independent of $\theta$
d) none of these

10. **[AMUEEE 2022]** If $A = \begin{pmatrix} 0 & -\tan\frac{\theta}{2} \\ \tan\frac{\theta}{2} & 0 \end{pmatrix}$ and $(I_2 + A)(I_2 - A)^{-1} = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}$, where $I_2$ denotes the $2 \times 2$ identity matrix, then $13(a^2 + b^2)$ is equal to:
a) $1$
b) $0$
c) $13$
d) $2$

11. **[AMUEEE 2022]** The value of the determinant $\begin{vmatrix} (a^x + a^{-x})^2 & (a^x - a^{-x})^2 & 1 \\ (a^y + a^{-y})^2 & (a^y - a^{-y})^2 & 1 \\ (a^z + a^{-z})^2 & (a^z - a^{-z})^2 & 1 \end{vmatrix}$, where $a > 0$ and $x, y, z \in \mathbb{R}$, is:
a) $a^x a^y a^z$
b) $1$
c) $0$
d) $a^x + a^y + a^z$

12. **[AMUEEE 2023]** Solving the system of linear equations $ax + by + cz = 0$, $x + y + z = 0$, $bcx + cay + abz = (b - c)(c - a)(a - b)$ (for distinct $a, b, c$), we get:
a) $x = a - b, y = b - a, z = 0$
b) $x = c - b, y = a - c, z = b - a$
c) $x = y = z = 0$
d) $x = bc, y = ac, z = ab$

13. **[AMUEEE 2023]** Let $A$ be an orthogonal matrix of order $3 \times 3$. Then $|\operatorname{Adj}(\operatorname{Adj} A)|$ is equal to:
a) $-1$
b) $3$
c) $1$
d) $0$

14. **[AMUEEE 2023]** If $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & -2 & 4 \end{bmatrix}$ and $6A^{-1} = A^2 + cA + dI$, then $(c, d)$ is:
a) $(-6, 11)$
b) $(-11, 6)$
c) $(11, 6)$
d) $(6, 11)$

15. **[AMUEEE 2023]** Let $A = \begin{bmatrix} y + \lambda & y & y \\ y & y + \lambda & y \\ y & y & y + \lambda \end{bmatrix}$, then $A^{-1}$ exists if:
a) $y \neq 0$
b) $\lambda \neq 0$
c) $y \neq 0, \lambda \neq 0$
d) $3y + \lambda \neq 0, \lambda \neq 0$

16. **[AMUEEE 2024]** If in a triangle $\triangle ABC$, $\begin{vmatrix} 1 & a & b \\ 1 & c & a \\ 1 & b & c \end{vmatrix} = 0$, then the value of $\sin^2 A + \sin^2 B + \sin^2 C$ is:
a) $\frac{9}{4}$
b) $\frac{7}{4}$
c) $\frac{5}{4}$
d) $\frac{3}{4}$

17. **[AMUEEE 2025]** If $A$ is a $3 \times 3$ matrix such that $A^2 = 0$, then $\det\left[(I + A)^{90} - 90A\right]$ is equal to:
a) $1$
b) $2$
c) $90$
d) $0$

18. **[AMUEEE 2025]** If $P = \begin{bmatrix} \frac{\sqrt{3}}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{\sqrt{3}}{2} \end{bmatrix}$, $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, $Q = PAP^T$ and $X = P^T Q^{2005} P$, then $X$ is equal to:
a) $\begin{bmatrix} 1 & 2005 \\ 0 & 1 \end{bmatrix}$
b) $\begin{bmatrix} 4 + 2005\sqrt{3} & 6015 \\ 2005 & 4 - 2005\sqrt{3} \end{bmatrix}$
c) $\frac{1}{4}\begin{bmatrix} 2 + \sqrt{3} & 1 \\ -1 & 2 - \sqrt{3} \end{bmatrix}$
d) $\frac{1}{4}\begin{bmatrix} 2005 & 2 - \sqrt{3} \\ 2 + \sqrt{3} & 2005 \end{bmatrix}$

19. **[AMUEEE 2026]** If the system of linear equations $x + ky + 3z = 0$, $3x + ky - 2z = 0$, $2x + 4y - 3z = 0$ has a non-zero solution $(a, b, c)$, then $\frac{a^2 + c^2}{b^2}$ equals:
a) $26$
b) $27$
c) $28$
d) $29$

20. **[AMUEEE 2026]** If $A$ and $B$ are two square matrices of order $3 \times 3$ which satisfy $AB = A$ and $BA = B$, then $(A + B)^9$ equals:
a) $9(A + B)$
b) $9I_{3 \times 3}$, where $I_{3 \times 3}$ is the identity matrix of order $3 \times 3$
c) $256(A + B)$
d) $256I_{3 \times 3}$

21. **[Practice Question]** If $A$ is a $2 \times 2$ matrix with $A = \begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix}$, then $\operatorname{tr}(A^2)$ equals:
a) $12$
b) $6$
c) $10$
d) $14$

22. **[Practice Question]** If $A$ is a $3 \times 3$ matrix such that $A^T = -A$, then for any scalar $k$ and column vector $X = [x, y, z]^T$, the value of $X^T A X$ is:
a) $k$
b) $0$
c) $\det(A)$
d) $1$

23. **[Practice Question]** If $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 0 \\ 1 & 5 \end{bmatrix}$, then $\det(2AB)$ equals:
a) $-20$
b) $-40$
c) $-80$
d) $80$

24. **[Practice Question]** If $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 5 \end{bmatrix}$, then $A^{-1}$ is:
a) $\operatorname{diag}(1, 2, 5)$
b) $\operatorname{diag}\left(1, \frac{1}{2}, \frac{1}{5}\right)$
c) $\operatorname{diag}(10, 5, 2)$
d) $\operatorname{diag}\left(\frac{1}{10}, \frac{1}{5}, \frac{1}{2}\right)$

25. **[Practice Question]** If $A$ is an invertible matrix of order $3$ and $A^2 - 3A + 2I = O$, then $A^{-1}$ equals:
a) $\frac{1}{2}(3I - A)$
b) $\frac{1}{2}(A - 3I)$
c) $3I - A$
d) $2I - A$

26. **[Practice Question]** Using elementary row operations on $A = \begin{bmatrix} 2 & 1 \\ 7 & 4 \end{bmatrix}$, the matrix $A^{-1}$ is:
a) $\begin{bmatrix} 4 & -1 \\ -7 & 2 \end{bmatrix}$
b) $\begin{bmatrix} 4 & 1 \\ 7 & 2 \end{bmatrix}$
c) $\begin{bmatrix} 2 & -1 \\ -7 & 4 \end{bmatrix}$
d) $\begin{bmatrix} -4 & 1 \\ 7 & -2 \end{bmatrix}$

27. **[Practice Question]** What is the value of $\begin{vmatrix} 102 & 18 & 36 \\ 1 & 3 & 4 \\ 17 & 3 & 6 \end{vmatrix}$?
a) $6$
b) $17$
c) $0$
d) $-18$

28. **[Practice Question]** If $\begin{vmatrix} 2x & 5 \\ 8 & x \end{vmatrix} = \begin{vmatrix} 6 & -2 \\ 7 & 3 \end{vmatrix}$, then the values of $x$ are:
a) $\pm 3$
b) $\pm 6$
c) $\pm 4$
d) $\pm 5$

29. **[Practice Question]** The area of the triangle with vertices $(-2, -3)$, $(3, 2)$, and $(-1, -8)$ is:
a) $12$ sq. units
b) $15$ sq. units
c) $30$ sq. units
d) $7.5$ sq. units

30. **[Practice Question]** If $f(x) = \begin{vmatrix} 0 & x - a & x - b \\ x + a & 0 & x - c \\ x + b & x + c & 0 \end{vmatrix}$, then $f(0)$ is equal to:
a) $abc$
b) $0$
c) $a + b + c$
d) $-abc$

31. **[Practice Question]** If $A$ is a $3 \times 3$ matrix with $\det(A) = -2$, then $\det(A^3)$ equals:
a) $-6$
b) $8$
c) $-8$
d) $6$

32. **[Practice Question]** For a $3 \times 3$ matrix $A$, if $A(\operatorname{adj} A) = \begin{bmatrix} 10 & 0 & 0 \\ 0 & 10 & 0 \\ 0 & 0 & 10 \end{bmatrix}$, then $\det(\operatorname{adj} A)$ equals:
a) $10$
b) $100$
c) $1000$
d) $30$

33. **[Practice Question]** If $A = \begin{bmatrix} 1 & 2 \\ 3 & 5 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, then $(AB)^{-1}$ equals:
a) $\begin{bmatrix} -1 & 1 \\ 1 & -2 \end{bmatrix}\begin{bmatrix} -5 & 2 \\ 3 & -1 \end{bmatrix}$
b) $\begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}\begin{bmatrix} -5 & 2 \\ 3 & -1 \end{bmatrix}$
c) $\begin{bmatrix} -5 & 2 \\ 3 & -1 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$
d) $\begin{bmatrix} 5 & -2 \\ -3 & 1 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$

34. **[Practice Question]** If the matrix $\begin{bmatrix} x & 1 & 2 \\ 1 & x & 1 \\ 2 & 1 & x \end{bmatrix}$ is singular, which of the following is a value of $x$?
a) $x = 2$
b) $x = -2$
c) $x = 1$
d) $x = 3$

35. **[Practice Question]** The system of equations $x + 2y + 3z = 6$, $2x + 4y + 6z = 12$, $3x + 6y + 9z = 18$ has:
a) a unique solution
b) no solution
c) infinitely many solutions
d) only the trivial solution

36. **[Practice Question]** Solving $x + y + z = 6$, $y + 3z = 11$, and $x - 2y + z = 0$ by matrix inverse gives $(x, y, z)$ equal to:
a) $(1, 2, 3)$
b) $(2, 1, 3)$
c) $(3, 2, 1)$
d) $(1, 3, 2)$

37. **[Practice Question]** If $A$ is a square matrix of order $n$ and $k$ is a scalar, then $\operatorname{adj}(kA)$ equals:
a) $k \operatorname{adj} A$
b) $k^n \operatorname{adj} A$
c) $k^{n-1} \operatorname{adj} A$
d) $k^{n+1} \operatorname{adj} A$

38. **[Practice Question]** Suppose $B$ and $C$ are both inverses of an invertible matrix $A$. The step $(BA)C = B(AC)$ used to prove uniqueness of the inverse relies on:
a) commutativity of matrix multiplication
b) associativity of matrix multiplication
c) distributivity over addition
d) existence of transpose

39. **[Practice Question]** If $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$, then $A^5$ equals:
a) $5A$
b) $27A$
c) $81A$
d) $243A$

40. **[Practice Question]** If $A = \begin{bmatrix} 2 & -1 \\ 3 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 5 & 2 \\ 7 & 4 \end{bmatrix}$, then the unique matrix $X$ satisfying $AX = B$ is:
a) $\begin{bmatrix} 27/11 & 12/11 \\ -1/11 & 2/11 \end{bmatrix}$
b) $\begin{bmatrix} 27/11 & 12/11 \\ 1/11 & 2/11 \end{bmatrix}$
c) $\begin{bmatrix} 13/11 & 4/11 \\ 29/11 & 14/11 \end{bmatrix}$
d) $\begin{bmatrix} 2 & 1 \\ 3 & 2 \end{bmatrix}$

### Answer Key (Unit-End Practice Set)
1. b
2. c
3. b
4. b
5. b
6. a
7. d
8. b
9. a
10. c
11. c
12. b
13. c
14. a
15. d
16. a
17. a
18. a
19. d
20. c
21. b
22. b
23. c
24. b
25. a
26. a
27. c
28. b
29. b
30. b
31. c
32. b
33. b
34. a
35. c
36. a
37. c
38. b
39. c
40. a

### Detailed Explanations (Unit-End Practice Set)
1. **b:** Split Column 3 into two determinants: $\begin{vmatrix} a & a^2 & 1 \\ b & b^2 & 1 \\ c & c^2 & 1 \end{vmatrix} + \begin{vmatrix} a & a^2 & a^3 \\ b & b^2 & b^3 \\ c & c^2 & c^3 \end{vmatrix} = 0$. Moving Column 3 to Column 1 in the first (2 swaps, sign $+$) and factoring $a, b, c$ from the rows of the second gives $(1 + abc)\begin{vmatrix} 1 & a & a^2 \\ 1 & b & b^2 \\ 1 & c & c^2 \end{vmatrix} = 0$. Because the three vectors are non-coplanar, the Vandermonde determinant is non-zero, so $1 + abc = 0 \implies abc = -1$.
2. **c:** Substituting $y = 1$ gives $\begin{vmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 4 & 9 \end{vmatrix}$, where $R_2 = 2R_1$, so the determinant vanishes. The constant term at $y = 0$ is $2(50 - 24) - 2(20 - 18) + 3(8 - 15) = 27$, and the sum of diagonal entries is $17$. Factoring out $(y - 1)$ leaves $y^2 - 16y + 27 = 0$, whose discriminant is $256 - 108 = 148$ (not a perfect square). Thus $y = 1$ is the only integral root.
3. **b:** Apply $C_1 \to C_1 - pC_2 - C_3$ to get $\begin{vmatrix} 0 & x & y \\ 0 & y & z \\ -(xp^2 + 2yp + z) & xp + y & yp + z \end{vmatrix} = 0$. Expanding along Column 1 yields $-(xp^2 + 2yp + z)(xz - y^2) = 0$. For this to hold identically, $y^2 = xz$, so $x, y, z$ are in GP.
4. **b:** Use $AA^{-1} = I$. Entry $(1, 3)$ gives $0\left(\frac{1}{2}\right) + 1(\beta) + 2\left(\frac{1}{2}\right) = 0 \implies \beta = -1$. Entry $(3, 1)$ gives $3\left(\frac{1}{2}\right) + \alpha(-4) + 1\left(\frac{5}{2}\right) = 0 \implies 4 - 4\alpha = 0 \implies \alpha = 1$.
5. **b:** Write $a51 = 100a + 50 + 1$, $b41 = 100b + 40 + 1$, $c31 = 100c + 30 + 1$. Apply $R_2 \to R_2 - 100R_3 - 10R_1$ to get $\begin{vmatrix} 5 & 4 & 3 \\ 1 & 1 & 1 \\ a & b & c \end{vmatrix} = 0$. Expanding along Row 2 gives $-(4c - 3b) + (5c - 3a) - (5b - 4a) = a - 2b + c = 0 \implies 2b = a + c$, so $a, b, c$ are in AP.
6. **a:** The trace is $\operatorname{tr}(A) = k + n$ and the determinant is $\det(A) = kn - lm$. By the Cayley–Hamilton theorem, $A^2 - \operatorname{tr}(A)\,A + \det(A)\,I = O$, the $2 \times 2$ zero matrix.
7. **d:** Let $t = \tan\frac{\theta}{2}$. Then $I + A = \begin{bmatrix} 1 & t \\ -t & 1 \end{bmatrix}$ and $(I - A)^T = \begin{bmatrix} 1 & -t \\ t & 1 \end{bmatrix}^T = \begin{bmatrix} 1 & t \\ -t & 1 \end{bmatrix}$. Their product is $\begin{bmatrix} 1 - t^2 & 2t \\ -2t & 1 - t^2 \end{bmatrix}$, so $a = 1 - t^2$ and $b = -2t$. Therefore $a^2 + b^2 = (1 - t^2)^2 + 4t^2 = (1 + t^2)^2 = \sec^4\frac{\theta}{2}$, giving $13(a^2 + b^2) = 13\sec^4\frac{\theta}{2}$.
8. **b:** Compute $A^2 = \begin{bmatrix} 16 & -9 \\ -12 & 13 \end{bmatrix}$, so $3A^2 - 12A = \begin{bmatrix} 48 & -27 \\ -36 & 39 \end{bmatrix} - \begin{bmatrix} -24 & 36 \\ 48 & -12 \end{bmatrix} = \begin{bmatrix} 72 & -63 \\ -84 & 51 \end{bmatrix}$. Swap the diagonal and negate the off-diagonal to obtain $\operatorname{adj}(3A^2 - 12A) = \begin{bmatrix} 51 & 63 \\ 84 & 72 \end{bmatrix}$.
9. **a:** Expand along Row 1: $a^2[\cos(n+1)\theta\sin(n+2)\theta - \sin(n+1)\theta\cos(n+2)\theta] - a[\cos n\theta\sin(n+2)\theta - \sin n\theta\cos(n+2)\theta] + 1[\cos n\theta\sin(n+1)\theta - \sin n\theta\cos(n+1)\theta]$. Using $\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta$, this simplifies to $a^2\sin\theta - a\sin 2\theta + \sin\theta$, which is completely independent of $n$.
10. **c:** Take determinants on both sides of $(I_2 + A)(I_2 - A)^{-1} = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}$. Let $t = \tan\frac{\theta}{2}$. Both $\det(I_2 + A) = 1 + t^2$ and $\det(I_2 - A) = 1 + t^2$, so the LHS determinant is $\frac{1 + t^2}{1 + t^2} = 1$. The RHS determinant is $a^2 + b^2$. Hence $a^2 + b^2 = 1$ and $13(a^2 + b^2) = 13$.
11. **c:** Using the identity $(u + v)^2 - (u - v)^2 = 4uv$ with $u = a^x, v = a^{-x}$ gives $(a^x + a^{-x})^2 - (a^x - a^{-x})^2 = 4$. Applying $C_1 \to C_1 - C_2$ makes Column 1 equal to $(4, 4, 4)^T = 4 C_3$, so the determinant is $0$.
12. **b:** From $x + y + z = 0$ and $ax + by + cz = 0$, cross-multiplication gives $\frac{x}{c - b} = \frac{y}{a - c} = \frac{z}{b - a} = \lambda$. Substituting into $bcx + cay + abz = (b - c)(c - a)(a - b)$ yields $\lambda[bc(c - b) + ca(a - c) + ab(b - a)] = (b - c)(c - a)(a - b)$. Since both polynomial expressions are identical, $\lambda = 1$, giving $x = c - b, y = a - c, z = b - a$.
13. **c:** For an $n \times n$ matrix, $|\operatorname{Adj}(\operatorname{Adj} A)| = |A|^{(n-1)^2}$. Here $n = 3$, so it equals $|A|^4$. Since $A$ is orthogonal, $|A| = \pm 1$, giving $|A|^4 = 1$.
14. **a:** The characteristic equation is $\det(A - \lambda I) = (1 - \lambda)[(1 - \lambda)(4 - \lambda) + 2] = (1 - \lambda)(\lambda^2 - 5\lambda + 6) = 0$, i.e., $\lambda^3 - 6\lambda^2 + 11\lambda - 6 = 0$. By Cayley–Hamilton, $A^3 - 6A^2 + 11A - 6I = O$. Since $\det(A) = 6 \neq 0$, multiplying by $A^{-1}$ gives $6A^{-1} = A^2 - 6A + 11I$, so $(c, d) = (-6, 11)$.
15. **d:** Apply $C_1 \to C_1 + C_2 + C_3$, factor out $(3y + \lambda)$, and apply $R_2 \to R_2 - R_1, R_3 \to R_3 - R_1$ to get $\det(A) = (3y + \lambda)\begin{vmatrix} 1 & y & y \\ 0 & \lambda & 0 \\ 0 & 0 & \lambda \end{vmatrix} = \lambda^2(3y + \lambda)$. Thus $A^{-1}$ exists iff $3y + \lambda \neq 0$ and $\lambda \neq 0$.
16. **a:** Expanding along Column 1 gives $(c^2 - ab) - (ac - b^2) + (a^2 - bc) = a^2 + b^2 + c^2 - ab - bc - ca = \frac{1}{2}[(a - b)^2 + (b - c)^2 + (c - a)^2] = 0$. Hence $a = b = c$, so $\triangle ABC$ is equilateral ($A = B = C = 60^\circ$), and $\sin^2 A + \sin^2 B + \sin^2 C = 3 \cdot \frac{3}{4} = \frac{9}{4}$.
17. **a:** Since $I$ and $A$ commute and $A^k = 0$ for all $k \ge 2$, the binomial expansion truncates to $(I + A)^{90} = I + 90A$. Thus $(I + A)^{90} - 90A = I$, and $\det(I) = 1$.
18. **a:** $P$ is an orthogonal rotation matrix ($P^T P = PP^T = I$). Hence $Q^{2005} = (PAP^T)^{2005} = PA^{2005} P^T$, and $X = P^T Q^{2005} P = A^{2005}$. Using $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}^n = \begin{bmatrix} 1 & n \\ 0 & 1 \end{bmatrix}$, we get $X = \begin{bmatrix} 1 & 2005 \\ 0 & 1 \end{bmatrix}$.
19. **d:** Setting the coefficient determinant to $0$: $\begin{vmatrix} 1 & k & 3 \\ 3 & k & -2 \\ 2 & 4 & -3 \end{vmatrix} = (-3k + 8) - k(-9 + 4) + 3(12 - 2k) = 44 - 4k = 0 \implies k = 11$. Subtracting equation 1 from equation 2 gives $2x - 5z = 0 \implies x = \frac{5}{2}z$. Plugging into equation 3 gives $5z + 4y - 3z = 0 \implies y = -\frac{1}{2}z$. Setting $z = 2t$ gives $(a, b, c) = (5t, -t, 2t)$, so $\frac{a^2 + c^2}{b^2} = \frac{25 + 4}{1} = 29$.
20. **c:** From $AB = A$ and $BA = B$, we get $A^2 = (AB)A = A(BA) = AB = A$ and $B^2 = (BA)B = B(AB) = BA = B$. Hence $(A + B)^2 = A^2 + AB + BA + B^2 = 2(A + B)$. By induction, $(A + B)^n = 2^{n-1}(A + B)$, so $(A + B)^9 = 2^8(A + B) = 256(A + B)$.
21. **b:** Compute $A^2 = \begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix} = \begin{bmatrix} -1 & -4 \\ 8 & 7 \end{bmatrix}$. Its trace is $-1 + 7 = 6$.
22. **b:** Notice $X^T A X$ is a $1 \times 1$ matrix (a scalar), so it equals its own transpose: $(X^T A X)^T = X^T A^T X = X^T (-A) X = -X^T A X$. Thus $2X^T A X = 0 \implies X^T A X = 0$.
23. **c:** $\det(A) = 4 - 6 = -2$ and $\det(B) = 10 - 0 = 10$. For $2 \times 2$ matrices, $\det(2AB) = 2^2 \det(A)\det(B) = 4(-2)(10) = -80$.
24. **b:** The inverse of a diagonal matrix with non-zero diagonal entries is formed by taking the reciprocal of each diagonal entry: $\operatorname{diag}(1, \frac{1}{2}, \frac{1}{5})$.
25. **a:** Rearrange to $2I = 3A - A^2$ and multiply both sides by $A^{-1}$: $2A^{-1} = 3I - A \implies A^{-1} = \frac{1}{2}(3I - A)$.
26. **a:** Since $\det(A) = 2(4) - 1(7) = 1$, row reduction gives $A^{-1} = \begin{bmatrix} 4 & -1 \\ -7 & 2 \end{bmatrix}$. Verify: $\begin{bmatrix} 2 & 1 \\ 7 & 4 \end{bmatrix}\begin{bmatrix} 4 & -1 \\ -7 & 2 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$.
27. **c:** Notice Row 1 $= (102, 18, 36) = 6 \times (17, 3, 6) = 6R_3$. Because two rows are proportional, the determinant is immediately $0$.
28. **b:** LHS $= 2x^2 - 40$. RHS $= 18 - (-14) = 32$. Solving $2x^2 - 40 = 32$ gives $2x^2 = 72 \implies x^2 = 36 \implies x = \pm 6$.
29. **b:** Area $= \frac{1}{2}\left|\begin{vmatrix} -2 & -3 & 1 \\ 3 & 2 & 1 \\ -1 & -8 & 1 \end{vmatrix}\right|$. Compute determinant: $-2(2 + 8) + 3(3 + 1) + 1(-24 + 2) = -20 + 12 - 22 = -30$. Thus Area $= \frac{1}{2}|-30| = 15$ sq. units.
30. **b:** Setting $x = 0$ gives $f(0) = \begin{vmatrix} 0 & -a & -b \\ a & 0 & -c \\ b & c & 0 \end{vmatrix}$, which is a $3 \times 3$ skew-symmetric determinant, and every odd-order skew-symmetric determinant equals $0$.
31. **c:** By the product rule, $\det(A^3) = [\det(A)]^3 = (-2)^3 = -8$.
32. **b:** Since $A(\operatorname{adj} A) = \det(A)\,I_3 = 10I_3$, we have $\det(A) = 10$. Hence $\det(\operatorname{adj} A) = [\det(A)]^{3-1} = 10^2 = 100$.
33. **b:** By the reversal law, $(AB)^{-1} = B^{-1} A^{-1}$. We have $\det(B) = 2 - 1 = 1 \implies B^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$, and $\det(A) = 5 - 6 = -1 \implies A^{-1} = \frac{1}{-1}\begin{bmatrix} 5 & -2 \\ -3 & 1 \end{bmatrix} = \begin{bmatrix} -5 & 2 \\ 3 & -1 \end{bmatrix}$.
34. **a:** Compute determinant at $x = 2$: $\begin{vmatrix} 2 & 1 & 2 \\ 1 & 2 & 1 \\ 2 & 1 & 2 \end{vmatrix} = 0$ because Row 1 and Row 3 are identical! Thus $x = 2$ makes the matrix singular.
35. **c:** All three equations are scalar multiples of the single plane $x + 2y + 3z = 6$, so the system is consistent with infinitely many solutions.
36. **a:** Check $(1, 2, 3)$: $1 + 2 + 3 = 6$, $2 + 3(3) = 11$, $1 - 4 + 3 = 0$. Also $\det\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 3 \\ 1 & -2 & 1 \end{bmatrix} = 1(1 + 6) - 1(0 - 3) + 1(0 - 1) = 9 \neq 0$, so $(1, 2, 3)$ is the unique solution.
37. **c:** Each cofactor of $kA$ is an $(n - 1) \times (n - 1)$ determinant with every entry multiplied by $k$, pulling out $k^{n-1}$. Hence $\operatorname{adj}(kA) = k^{n-1} \operatorname{adj} A$.
38. **b:** Regrouping the factors $(BA)C = B(AC)$ without changing their order is the **associative** property of matrix multiplication.
39. **c:** Notice $A^2 = 3A$ (each entry is $1\cdot 1 + 1\cdot 1 + 1\cdot 1 = 3$). Therefore $A^3 = 3A^2 = 9A$, $A^4 = 27A$, and $A^5 = 3^4 A = 81A$.
40. **a:** Here $\det(A) = 8 - (-3) = 11$, so $A^{-1} = \frac{1}{11}\begin{bmatrix} 4 & 1 \\ -3 & 2 \end{bmatrix}$. Then $X = A^{-1} B = \frac{1}{11}\begin{bmatrix} 4(5)+1(7) & 4(2)+1(4) \\ -3(5)+2(7) & -3(2)+2(4) \end{bmatrix} = \frac{1}{11}\begin{bmatrix} 27 & 12 \\ -1 & 2 \end{bmatrix}$.
