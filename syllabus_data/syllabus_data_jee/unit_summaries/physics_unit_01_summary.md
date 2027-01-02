# Physics Unit 01 Summary — Unit 01: Units and Measurements (Sequence 01 of 20 — Official Unit 01)

Subject: Physics · Unit 01 (P01) · Estimated Recall: 12 min · Weightage: Medium (187 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 1.1 — Units of Measurements, Systems of Units, SI Units (Fundamental & Derived)
Imagine telling a shopkeeper, "Please give me $5$ of sugar." The shopkeeper immediately asks: "$5$ **grams**?
In Class 9–10, you used meters ($\text{m}$), kilograms ($\text{kg}$), seconds ($\text{s}$), amperes ($\text{A}$), and degrees Celsius ($^\circ\text{C}$).
**Physical Quantity:** Any measurable property written as:

Topic 1.2 — Least Count, Significant Figures and Rounding Off
Look at a normal $15\text{ cm}$ school ruler: the smallest mark gap on it is $1\text{ mm}$ ($0.1\text{ cm}$).
**Least Count:** The smallest division on a measuring instrument's scale.
Ordinary metre scale: $\text{LC} = 1\text{ mm} = 0.1\text{ cm}$.

Topic 1.3 — Errors in Measurements & Propagation of Errors
Suppose you ask $4$ friends to measure the length of a wooden table with a tape measure, and they report $20.00$, $19.75$, $17.01$, and $18.25\text{ cm}$.
**Systematic errors:** Push readings consistently in **one** direction (e.g., zero error, poorly calibrated scale, parallax error). Can be corrected!
**Random errors:** Fluctuate unpredictably up and down. Reduced by repeating the experiment $N$ times and taking the mean (error shrinks as $1/N$).

Topic 1.4 — Dimensions of Physical Quantities and Dimensional Formulas
Think of ingredients inside a recipe. Both **speed** in kilometres per hour ($\text{km/h}$) and speed in metres per second ($\text{m/s}$) are made from the exact same physical ingredients: **Length divided by Time** ($L^1 T^{-1}$). Even if...
We denote the 7 fundamental dimensions using square brackets: Mass $[M]$, Length $[L]$, Time $[T]$, Electric Current $[A]$ (sometimes $[I]$), Temperature $[K]$ (or $[\Theta]$), Amount of Substance $[\text{mol}]$, and Luminous Intensity...
Never try to memorize 50 formulas blindly! Derive every single one in 3 seconds from the **6 "Master Building Blocks"**:

Topic 1.5 — Principle of Homogeneity, Dimensional Analysis & Its Applications
Can you add **$5\text{ kg}$ of apples + $3\text{ metres}$ of rope**? Obviously not! That makes zero sense. In physics, the exact same common-sense rule is called the **Principle of Homogeneity**: you can **only** add, subtract, or equate...
**Principle of Homogeneity:** In any valid equation $X = Y + Z - W$:
$$[X] = [Y] = [Z] = [W]$$

• Key Formulas & Conditions:
Topic 1.1: $Q = n u$ and $n_1 u_1 = n_2 u_2$
Topic 1.1: $Q$: physical quantity being measured.
Topic 1.1: $n_1, n_2$: pure numerical values (dimensionless scalars).
Topic 1.1: $u_1, u_2$: units of the **same** physical quantity in System 1 and System 2.
Topic 1.2: **Rule for Addition / Subtraction:** Final result decimal places $= \min(\text{dp}_1, \text{dp}_2, \dots)$.
Topic 1.2: **Rule for Multiplication / Division:** Final result SFs $= \min(\text{SF}_1, \text{SF}_2, \dots)$.
Topic 1.2: **Order of magnitude:** Write $N = a \times 10^b$; if $a \le 5$, order is $b$; if $5 < a \le 10$, order is $b + 1$.
Topic 1.2: **Precision indicator:** Smaller least count (LC) $\implies$ greater precision (not necessarily greater accuracy if there is a zero error!).
Topic 1.3: $\bar{a} = \dfrac{1}{n}\sum_{i=1}^n a_i$, $\Delta a_{\text{mean}} = \dfrac{1}{n}\sum_{i=1}^n \lvert a_i - \bar{a} \rvert$.
Topic 1.3: Relative error $= \dfrac{\Delta a}{a}$; Percentage error $= \dfrac{\Delta a}{a} \times 100\%$.
Topic 1.3: Master power rule: $Z = k A^p B^q C^{-r} \implies \left(\dfrac{\Delta Z}{Z}\right)_{\max} = \lvert p \rvert\dfrac{\Delta A}{A} + \lvert q \rvert\dfrac{\Delta B}{B} + \lvert r \rvert\dfrac{\Delta C}{C}$ (valid for small fractional...
Topic 1.3: Exponential rule: $E = \alpha^p e^{-\beta t} \implies \ln E = p\ln\alpha - \beta t \implies \left(\dfrac{\Delta E}{E}\right)_{\max} = \lvert p \rvert\dfrac{\Delta\alpha}{\alpha} + \beta\,\Delta t$ (notice $\Delta t$, NOT $\Delta...

• Common Mistakes / Exam Traps:
Topic 1.1: **Thinking "light year" measures time:** A light year is a unit of **distance** (not time!), just as a parsec is a unit of distance.
Topic 1.1: **Mixing up $\text{AU}$, $\text{ly}$, and $\text{pc}$ order:** Parsec is the **largest** ($\approx 3.26\text{ ly}$), NOT light year! Correct order: $\text{AU} < \text{ly} < \text{pc}$.
Topic 1.2: **Using the SF rule for addition/subtraction:** Students often count total SFs when adding $52.01 + 153.2 + 0.123$ and mistakenly keep $3$ SFs ($205$) instead of $1$ decimal place ($205.3$)!
Topic 1.2: **Dropping trailing zeros after a decimal:** $2.30$ has $3$ SFs, NOT $2$; never erase the trailing zero when rounding to $3$ SFs.
Topic 1.3: **Subtracting errors for division or subtraction:** Writing $p\frac{\Delta A}{A} - r\frac{\Delta C}{C}$ instead of adding $+r\frac{\Delta C}{C}$! Maximum error ALWAYS adds every term.
Topic 1.3: **Applying small-error calculus to large changes ($> 10\%$):** If wire length increases by $20\%$ and area drops by $4\%$, exact formula gives $\frac{1.20}{0.96} = 1.25$ ($+25\%$), NOT $20 + 4 = 24\%$!
Topic 1.4: **Equating Surface Tension with Impulse:** Surface tension is $F/L = [MT^{-2}]$, whereas impulse is $F\cdot t = [MLT^{-1}]$ — completely different!
Topic 1.4: **Confusing Bohr's condition $L = \frac{nh}{2\pi}$ with $L = nh$:** Planck's constant $h$ and angular momentum $L$ DO have the same dimensions, yet in Bohr's model $L$ is an integral multiple of $h/(2\pi)$, NOT $h$!

• Quick Shortcuts:
Topic 1.1: **Split compound ratios into familiar Class 10 units:** To find the unit of $E/H$, substitute $E = \text{V/m}$ and $H = \text{A/m}$; the `/m` cancels in 1 second leaving $\text{V/A} = \text{ohm}$!
Topic 1.1: **Check "dimensionless or not" via ratio test:** Any "relative X" (relative density, relative permittivity $\epsilon_r$, relative permeability $\mu_r$), "efficiency", "power factor" ($\cos\phi$), or "quality factor" ($Q...
Topic 1.2: **Decimal-point ruler trick:** Line up added numbers vertically; draw a vertical wall right after the **shortest** decimal tail, then round at that wall!
Topic 1.2: **Scientific notation eliminates ambiguity:** Mentally rewrite `0.0010010` as `1.0010 x 10^-3` — instantly read off **5 SFs**!
Topic 1.3: **Rank sensitivity instantly:** The variable with the **largest exponent** (e.g., $d^3$ in bending $Y = \frac{MgL^3}{4bd^3\delta}$) dominates the error—check it first!
Topic 1.3: **Parallel resistor % error shortcut:** Multiply $\Delta R / R$ directly: $\dfrac{\Delta R}{R} = R\left(\dfrac{\Delta R_1}{R_1^2} + \dfrac{\Delta R_2}{R_2^2}\right)$ — saves a division step!
Topic 1.4: **Match-the-column elimination:** In a 4-item Match List I–II question, match the easiest 1–2 items first (like `Spring constant = MT^-2` or `Moment of inertia = ML^2`) — usually eliminates 3 options in 10 seconds!
Topic 1.4: **Energy density trick:** Whenever you see $\epsilon_0 E^2$, $B^2/\mu_0$, or $P$ (pressure), think **Energy/Volume** $= [ML^{-1}T^{-2}]$ instantly—zero need to multiply out $A$ and $T$!

• Key Diagrams / Takeaways:
Diagram 1.1 — Units of Measurements, Systems of Units, SI Units (Fundamental & Derived)

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP11B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP11G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="242" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">SI Unit Hierarchy: 7 Base Units + 2 Supplementary &#x2192; Derived Units</text>
  <!-- Left box: 7 base -->
  <rect x="26" y="46" width="192" height="176" rx="8" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.6"/>
  <text x="122" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">7 Fundamental SI Units</text>
  <text x="42" y="92" font-size="11.2" fill="currentColor">1. Length &#x2192; metre (m)</text>
  <text x="42" y="111" font-size="11.2" fill="currentColor">2. Mass &#x2192; kilogram (kg)</text>
  <text x="42" y="130" font-size="11.2" fill="currentColor">3. Time &#x2192; second (s)</text>
  <text x="42" y="149" font-size="11.2" fill="currentColor">4. Current &#x2192; ampere (A)</text>
  <text x="42" y="168" font-size="11.2" fill="currentColor">5. Temp &#x2192; kelvin (K)</text>
  <text x="42" y="187" font-size="11.2" fill="currentColor">6. Amount &#x2192; mole (mol)</text>
  <text x="42" y="206" font-size="11.2" fill="currentColor">7. Lum. Int. &#x2192; candela (cd)</text>
  <!-- Middle: Supplementary -->
  <rect x="248" y="46" width="150" height="82" rx="8" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.5"/>
  <text x="323" y="68" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#B8860B">2 Supplementary</text>
  <text x="260" y="91" font-size="10.8" fill="currentColor">Plane angle: rad</text>
  <text x="260" y="110" font-size="10.8" fill="currentColor">Solid angle: sr</text>
  <!-- Bottom middle: Invariance -->
  <rect x="248" y="142" width="150" height="80" rx="8" fill="#0F9D58" fill-opacity="0.09" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="323" y="164" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0F9D58">Conversion Rule</text>
  <text x="323" y="187" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">n&#x2081; u&#x2081; = n&#x2082; u&#x2082;</text>
  <text x="323" y="207" text-anchor="middle" font-size="10.2" fill="#64748B">Smaller u &#x21D2; larger n</text>
  <!-- Arrows -->
  <line x1="218" y1="88" x2="246" y2="88" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrP11B)"/>
  <line x1="218" y1="180" x2="246" y2="180" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#arrP11G)"/>
  <line x1="398" y1="115" x2="424" y2="115" stroke="#2563EB" stroke-width="2" marker-end="url(#arrP11B)"/>
  <!-- Right box: Derived -->
  <rect x="426" y="46" width="188" height="176" rx="8" fill="#DC2626" fill-opacity="0.07" stroke="#DC2626" stroke-width="1.5"/>
  <text x="520" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">Derived SI Units</text>
  <text x="440" y="92" font-size="10.8" fill="currentColor">Force: N = kg&#x00B7;m/s&#x00B2;</text>
  <text x="440" y="111" font-size="10.8" fill="currentColor">Energy: J = N&#x00B7;m</text>
  <text x="440" y="130" font-size="10.8" fill="currentColor">Power: W = J/s</text>
  <text x="440" y="149" font-size="10.8" fill="currentColor">Pressure: Pa = N/m&#x00B2;</text>
  <text x="440" y="168" font-size="10.8" fill="currentColor">Mag. flux: Wb = T&#x00B7;m&#x00B2;</text>
  <text x="440" y="187" font-size="10.8" fill="currentColor">Mag. intensity: A/m</text>
  <text x="440" y="206" font-size="10.8" fill="currentColor">Mag. moment: A&#x00B7;m&#x00B2;</text>
</svg>

Diagram 1.2 — Least Count, Significant Figures and Rounding Off

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Visual Guide: Counting Significant Figures &amp; Arithmetic Rules</text>
  <!-- Example number box -->
  <text x="320" y="54" text-anchor="middle" font-size="12" fill="#64748B">Inspect every digit in:  0 . 0 0 1 0 0 1 0</text>
  <!-- Digit tiles -->
  <rect x="148" y="66" width="38" height="44" rx="5" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.5"/>
  <text x="167" y="94" text-anchor="middle" font-size="18" font-weight="bold" fill="#DC2626">0</text>
  <text x="195" y="94" text-anchor="middle" font-size="20" font-weight="bold" fill="currentColor">.</text>
  <rect x="204" y="66" width="38" height="44" rx="5" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.5"/>
  <text x="223" y="94" text-anchor="middle" font-size="18" font-weight="bold" fill="#DC2626">0</text>
  <rect x="248" y="66" width="38" height="44" rx="5" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.5"/>
  <text x="267" y="94" text-anchor="middle" font-size="18" font-weight="bold" fill="#DC2626">0</text>
  <rect x="292" y="66" width="38" height="44" rx="5" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="311" y="94" text-anchor="middle" font-size="18" font-weight="bold" fill="#0F9D58">1</text>
  <rect x="336" y="66" width="38" height="44" rx="5" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.8"/>
  <text x="355" y="94" text-anchor="middle" font-size="18" font-weight="bold" fill="#2563EB">0</text>
  <rect x="380" y="66" width="38" height="44" rx="5" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.8"/>
  <text x="399" y="94" text-anchor="middle" font-size="18" font-weight="bold" fill="#2563EB">0</text>
  <rect x="424" y="66" width="38" height="44" rx="5" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="443" y="94" text-anchor="middle" font-size="18" font-weight="bold" fill="#0F9D58">1</text>
  <rect x="468" y="66" width="38" height="44" rx="5" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.8"/>
  <text x="487" y="94" text-anchor="middle" font-size="18" font-weight="bold" fill="#B8860B">0</text>
  <!-- Brackets / Labels -->
  <text x="217" y="128" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">Leading zeros: NOT SF</text>
  <text x="377" y="128" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Trapped + Non-zero: SF</text>
  <text x="487" y="128" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#B8860B">Trail w/ dec: SF</text>
  <text x="320" y="146" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0F9D58">Total Significant Figures = 5</text>
  <!-- Two rule cards at bottom -->
  <rect x="34" y="160" width="278" height="66" rx="7" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.4"/>
  <text x="173" y="182" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">ADD / SUBTRACT Rule</text>
  <text x="173" y="201" text-anchor="middle" font-size="11" fill="currentColor">Keep LEAST DECIMAL PLACES</text>
  <text x="173" y="218" text-anchor="middle" font-size="10.2" fill="#64748B">52.01 + 153.2 = 205.21 &#x2192; 205.2 (1 dp)</text>
  <rect x="328" y="160" width="278" height="66" rx="7" fill="#0F9D58" fill-opacity="0.08" stroke="#0F9D58" stroke-width="1.4"/>
  <text x="467" y="182" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">MULTIPLY / DIVIDE Rule</text>
  <text x="467" y="201" text-anchor="middle" font-size="11" fill="currentColor">Keep LEAST SIGNIFICANT FIGURES</text>
  <text x="467" y="218" text-anchor="middle" font-size="10.2" fill="#64748B">32.3 &#x00D7; 1125 / 27.4 = 1326.2 &#x2192; 1330 (3 SF)</text>
</svg>

Diagram 1.3 — Errors in Measurements & Propagation of Errors

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Error Propagation Roadmap: Absolute vs Relative Errors Always Add</text>
  <!-- Card 1: Sum/Diff -->
  <rect x="24" y="48" width="186" height="106" rx="7" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.6"/>
  <text x="117" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">Z = A &#x00B1; B</text>
  <text x="117" y="96" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">&#x0394;Z = &#x0394;A + &#x0394;B</text>
  <text x="117" y="119" text-anchor="middle" font-size="10.2" fill="#64748B">Absolute errors ADD</text>
  <text x="117" y="138" text-anchor="middle" font-size="10.2" fill="#DC2626">(Even for A - B!)</text>
  <!-- Card 2: Product/Quotient -->
  <rect x="227" y="48" width="186" height="106" rx="7" fill="#0F9D58" fill-opacity="0.08" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="320" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">Z = A &#x00D7; B  or  A / B</text>
  <text x="320" y="96" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">&#x0394;Z/Z = &#x0394;A/A + &#x0394;B/B</text>
  <text x="320" y="119" text-anchor="middle" font-size="10.2" fill="#64748B">Relative errors ADD</text>
  <text x="320" y="138" text-anchor="middle" font-size="10.2" fill="#0F9D58">Multiply by 100 for %</text>
  <!-- Card 3: Power Rule -->
  <rect x="430" y="48" width="186" height="106" rx="7" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.6"/>
  <text x="523" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="#B8860B">Z = A&#x1D56; B&#x1D60; / C&#x02B3;</text>
  <text x="523" y="96" text-anchor="middle" font-size="10.6" font-weight="bold" fill="currentColor">|p|&#x0394;A/A+|q|&#x0394;B/B+|r|&#x0394;C/C</text>
  <text x="523" y="119" text-anchor="middle" font-size="10.2" fill="#64748B">All exponents become +</text>
  <text x="523" y="138" text-anchor="middle" font-size="10.2" fill="#DC2626">Powers amplify error!</text>
  <!-- Bottom bar: Implicit differentiation -->
  <rect x="24" y="170" width="592" height="58" rx="7" fill="#DC2626" fill-opacity="0.06" stroke="#DC2626" stroke-width="1.4"/>
  <text x="320" y="191" text-anchor="middle" font-size="11.8" font-weight="bold" fill="#DC2626">Reciprocal Formulas (Differentiate First, Then Make All Signs +)</text>
  <text x="320" y="213" text-anchor="middle" font-size="11" fill="currentColor">1/f = 1/v - 1/u  &#x21D2;  &#x0394;f = f&#x00B2;(&#x0394;v/v&#x00B2; + &#x0394;u/u&#x00B2;)     |     1/R = 1/R&#x2081; + 1/R&#x2082;  &#x21D2;  &#x0394;R = R&#x00B2;(&#x0394;R&#x2081;/R&#x2081;&#x00B2; + &#x0394;R&#x2082;/R&#x2082;&#x00B2;)</text>
</svg>

Diagram 1.4 — Dimensions of Physical Quantities and Dimensional Formulas

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP14B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP14G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP14R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="242" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Dimension Derivation Tree: Start from [F] &amp; [Q] to Reach Any Formula</text>
  <!-- Core node F -->
  <rect x="26" y="102" width="124" height="48" rx="8" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="2"/>
  <text x="88" y="123" text-anchor="middle" font-size="12" font-weight="bold" fill="#B8860B">Force [F]</text>
  <text x="88" y="140" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">[M L T&#x207B;&#x00B2;]</text>
  <!-- Branches from F -->
  <line x1="150" y1="112" x2="218" y2="68" stroke="#2563EB" stroke-width="2" marker-end="url(#arrP14B)"/>
  <line x1="150" y1="126" x2="218" y2="126" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP14G)"/>
  <line x1="150" y1="140" x2="218" y2="188" stroke="#DC2626" stroke-width="2" marker-end="url(#arrP14R)"/>
  <!-- Branch 1: Energy -->
  <rect x="220" y="44" width="166" height="48" rx="7" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.5"/>
  <text x="303" y="65" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">Work/Torque = F&#x00B7;d</text>
  <text x="303" y="82" text-anchor="middle" font-size="11" fill="currentColor">[M L&#x00B2; T&#x207B;&#x00B2;]</text>
  <!-- Branch 2: Pressure -->
  <rect x="220" y="102" width="166" height="48" rx="7" fill="#0F9D58" fill-opacity="0.08" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="303" y="123" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0F9D58">Pressure/Stress = F/A</text>
  <text x="303" y="140" text-anchor="middle" font-size="11" fill="currentColor">[M L&#x207B;&#x00B9; T&#x207B;&#x00B2;]</text>
  <!-- Branch 3: Spring/ST -->
  <rect x="220" y="162" width="166" height="48" rx="7" fill="#DC2626" fill-opacity="0.08" stroke="#DC2626" stroke-width="1.5"/>
  <text x="303" y="183" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#DC2626">k, Surface Ten. = F/L</text>
  <text x="303" y="200" text-anchor="middle" font-size="11" fill="currentColor">[M L&#x2070; T&#x207B;&#x00B2;]</text>
  <!-- Right column: Divide by Q/I/T -->
  <line x1="386" y1="68" x2="424" y2="68" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrP14B)"/>
  <line x1="386" y1="126" x2="424" y2="126" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#arrP14G)"/>
  <line x1="386" y1="186" x2="424" y2="186" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrP14R)"/>
  <rect x="426" y="44" width="188" height="48" rx="7" fill="none" stroke="#2563EB" stroke-width="1.4"/>
  <text x="520" y="65" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563EB">&#x00F7; [AT] &#x2192; V; &#x00F7; [A] &#x2192; R</text>
  <text x="520" y="82" text-anchor="middle" font-size="10.5" fill="currentColor">h = E&#x00B7;T = [M L&#x00B2; T&#x207B;&#x00B9;]</text>
  <rect x="426" y="102" width="188" height="48" rx="7" fill="none" stroke="#0F9D58" stroke-width="1.4"/>
  <text x="520" y="123" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F9D58">&#x00D7; T &#x2192; Viscosity [&#x03B7;]</text>
  <text x="520" y="140" text-anchor="middle" font-size="10.5" fill="currentColor">[M L&#x207B;&#x00B9; T&#x207B;&#x00B9;] = Pa&#x00B7;s</text>
  <rect x="426" y="162" width="188" height="48" rx="7" fill="none" stroke="#DC2626" stroke-width="1.4"/>
  <text x="520" y="183" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">&#x00F7; [AT] &#x2192; Mag. Field [B]</text>
  <text x="520" y="200" text-anchor="middle" font-size="10.5" fill="currentColor">[M L&#x2070; T&#x207B;&#x00B2; A&#x207B;&#x00B9;]</text>
  <text x="320" y="232" text-anchor="middle" font-size="10.5" fill="#64748B">Tip: Same formula family = same dimensions! e.g. Energy density = Pressure = Stress = Young&#x2019;s Modulus.</text>
</svg>

Diagram 1.5 — Principle of Homogeneity, Dimensional Analysis & Its Applications

<svg viewBox="0 0 640 248" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP15B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="240" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Principle of Homogeneity &amp; 4 Core Applications</text>
  <!-- Top banner: Homogeneity -->
  <rect x="34" y="42" width="572" height="44" rx="7" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.6"/>
  <text x="320" y="61" text-anchor="middle" font-size="12" font-weight="bold" fill="#B8860B">In (P + a/V&#x00B2;)(V - b) = RT  &#x21D2;  [P] = [a/V&#x00B2;]  and  [V] = [b]</text>
  <text x="320" y="78" text-anchor="middle" font-size="10.5" fill="currentColor">Arguments of sin(&#x00B7;), cos(&#x00B7;), e^(&#x00B7;), ln(&#x00B7;) are ALWAYS dimensionless [M&#x2070;L&#x2070;T&#x2070;]</text>
  <!-- 4 application boxes -->
  <rect x="26" y="106" width="136" height="84" rx="7" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.4"/>
  <text x="94" y="128" text-anchor="middle" font-size="11.2" font-weight="bold" fill="#2563EB">1. Unit Conversion</text>
  <text x="94" y="149" text-anchor="middle" font-size="10.2" fill="currentColor">n&#x2082; = n&#x2081;(M&#x2081;/M&#x2082;)&#x1D43;</text>
  <text x="94" y="165" text-anchor="middle" font-size="10.2" fill="currentColor">(L&#x2081;/L&#x2082;)&#x1D47;(T&#x2081;/T&#x2082;)&#x1D9C;</text>
  <rect x="176" y="106" width="136" height="84" rx="7" fill="#0F9D58" fill-opacity="0.08" stroke="#0F9D58" stroke-width="1.4"/>
  <text x="244" y="128" text-anchor="middle" font-size="11.2" font-weight="bold" fill="#0F9D58">2. Check Formula</text>
  <text x="244" y="150" text-anchor="middle" font-size="10.2" fill="currentColor">[LHS] = [RHS]</text>
  <text x="244" y="168" text-anchor="middle" font-size="10" fill="#64748B">Eliminates wrong opts!</text>
  <rect x="326" y="106" width="136" height="84" rx="7" fill="#B8860B" fill-opacity="0.09" stroke="#B8860B" stroke-width="1.4"/>
  <text x="394" y="128" text-anchor="middle" font-size="11.2" font-weight="bold" fill="#B8860B">3. Derive Relation</text>
  <text x="394" y="149" text-anchor="middle" font-size="10.2" fill="currentColor">Q = k A&#x1D43; B&#x1D47; C&#x1D9C;</text>
  <text x="394" y="167" text-anchor="middle" font-size="10" fill="#64748B">Equate M, L, T powers</text>
  <rect x="476" y="106" width="138" height="84" rx="7" fill="#DC2626" fill-opacity="0.07" stroke="#DC2626" stroke-width="1.4"/>
  <text x="545" y="128" text-anchor="middle" font-size="11.2" font-weight="bold" fill="#DC2626">4. New Base Set</text>
  <text x="545" y="149" text-anchor="middle" font-size="10.2" fill="currentColor">[Q] = [F]&#x02E3;[V]&#x02B8;[T]&#x1DBB;</text>
  <text x="545" y="167" text-anchor="middle" font-size="10" fill="#64748B">Replace F, V, T in MLT</text>
  <!-- Bottom warning -->
  <text x="320" y="218" text-anchor="middle" font-size="10.8" font-weight="bold" fill="#DC2626">Limitations: Cannot find k (2&#x03C0;, &#x00BD;), sums (ut+&#x00BD;at&#x00B2;), trig/exp/log forms, or &gt;3 unknowns from MLT alone.</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
