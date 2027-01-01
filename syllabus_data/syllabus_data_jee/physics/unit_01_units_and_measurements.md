# Unit 01: Units and Measurements (Sequence 01 of 20 — Official Unit 01)

> **Prerequisite Note:** This is the starting foundation unit of JEE (Main) 2027 Physics. It builds directly from Class 9–10 Science measurement basics and prepares you to check every formula, convert every unit, and handle experimental errors across all remaining 19 units.

## Complete List of JEE Main Topics in Unit 01
- Units of measurements, System of units, SI Units, fundamental and derived units
- Least count and significant figures
- Errors in measurements (absolute, mean absolute, relative, percentage errors, and propagation of errors)
- Dimensions of physical quantities and dimensional formulas
- Dimensional analysis and its applications (principle of homogeneity, unit conversion, checking consistency, deriving relations, and limitations)

---

## Topic 1.1: Units of Measurements, Systems of Units, SI Units (Fundamental & Derived)

### Full Detailed Explanation

#### Everyday Intuition
Imagine telling a shopkeeper, "Please give me $5$ of sugar." The shopkeeper immediately asks: "$5$ *grams*? $5$ *kilograms*? $5$ *packets*?" A bare number without a unit is completely meaningless in real life and in physics! Every physical measurement compares an unknown quantity against a universally agreed reference standard—that standard is called a **unit**. For example, measuring your height as $170\text{ cm}$ simply means your height is $170$ times the standard $1\text{ cm}$ mark on a meter stick.

#### Step-by-Step Concept Mechanism
In Class 9–10, you used meters ($\text{m}$), kilograms ($\text{kg}$), seconds ($\text{s}$), amperes ($\text{A}$), and degrees Celsius ($^\circ\text{C}$). In Class 11–12 physics, we organize *every* possible physical quantity into a clean two-level system:

1. **Physical Quantity:** Any measurable property written as:
   $$Q = n \cdot u$$
   Here $n$ is the numerical value and $u$ is the unit. When you switch to a **smaller** unit (from $\text{m}$ to $\text{cm}$), the numerical value gets **larger** ($1\text{ m} = 100\text{ cm}$), so the product stays constant:
   $$n_1 u_1 = n_2 u_2$$
2. **Systems of Units:** Over history, scientists used different bundles of base units for Length, Mass, and Time:
   - **CGS system:** Centimetre ($\text{cm}$), Gram ($\text{g}$), Second ($\text{s}$).
   - **FPS system (British):** Foot ($\text{ft}$), Pound ($\text{lb}$), Second ($\text{s}$).
   - **MKS system:** Metre ($\text{m}$), Kilogram ($\text{kg}$), Second ($\text{s}$).
   - **SI system (International System of Units):** The global standard used in JEE Main, built on **7 fundamental (base) units** plus **2 supplementary units**.
3. **The 7 Fundamental (Base) SI Quantities and Units:** These are independent building blocks—none can be written in terms of the others:
   - Length: **metre** ($\text{m}$)
   - Mass: **kilogram** ($\text{kg}$)
   - Time: **second** ($\text{s}$)
   - Electric current: **ampere** ($\text{A}$)
   - Thermodynamic temperature: **kelvin** ($\text{K}$)
   - Amount of substance: **mole** ($\text{mol}$)
   - Luminous intensity: **candela** ($\text{cd}$)
4. **The 2 Supplementary SI Units (Purely Geometric — Dimensionless!):**
   - Plane angle: **radian** ($\text{rad}$), defined as $\theta = \dfrac{\text{arc length}}{\text{radius}} = \dfrac{s}{r}$ (full circle $= 2\pi\text{ rad} = 360^\circ$).
   - Solid angle: **steradian** ($\text{sr}$), defined as $\Omega = \dfrac{\text{surface area}}{\text{radius}^2} = \dfrac{dA}{r^2}$ (full sphere $= 4\pi\text{ sr}$).
   **Key point:** Both radian and steradian **have units**, yet they have **no physical dimensions**!
5. **Derived Quantities and Units:** All other quantities are built by multiplying or dividing the 7 base units.
   - Speed $= \dfrac{\text{distance}}{\text{time}} \to \text{m s}^{-1}$
   - Force $= \text{mass} \times \text{acceleration} \to \text{kg m s}^{-2} = \text{newton (N)}$
   - Pressure $= \dfrac{\text{force}}{\text{area}} \to \text{N m}^{-2} = \text{pascal (Pa)}$
   - Energy / Work $= \text{force} \times \text{distance} \to \text{N m} = \text{joule (J)}$
   - Power $= \dfrac{\text{work}}{\text{time}} \to \text{J s}^{-1} = \text{watt (W)}$
6. **Practical Astronomical Distance Units (very common in JEE!):**
   - **1 Astronomical Unit ($1\text{ AU}$):** Average Earth–Sun distance $\approx 1.496 \times 10^{11}\text{ m}$.
   - **1 Light Year ($1\text{ ly}$):** Distance light travels in vacuum in 1 year $\approx 9.46 \times 10^{15}\text{ m}$.
   - **1 Parsec ($1\text{ pc}$):** Distance at which $1\text{ AU}$ subtends an angle of $1''$ (1 arcsecond) $\approx 3.08 \times 10^{16}\text{ m} \approx 3.26\text{ ly}$.
   - **Exact ascending order:** $1\text{ AU} < 1\text{ ly} < 1\text{ pc}$.
7. **Common Metric Prefixes (powers of 10):**
   - Large: $\text{kilo (k)} = 10^3$, $\text{mega (M)} = 10^6$, $\text{giga (G)} = 10^9$, $\text{tera (T)} = 10^{12}$.
   - Small: $\text{centi (c)} = 10^{-2}$, $\text{milli (m)} = 10^{-3}$, $\text{micro (}\mu\text{)} = 10^{-6}$, $\text{nano (n)} = 10^{-9}$, $\text{pico (p)} = 10^{-12}$, $\text{femto (f)} = 10^{-15}$.
   - Special length units: $1\text{ \AA (angstrom)} = 10^{-10}\text{ m}$, $1\text{ fermi (fm)} = 10^{-15}\text{ m}$.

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

#### Formulas, Symbols & Conditions
- $Q = n u$ and $n_1 u_1 = n_2 u_2$
  - $Q$: physical quantity being measured.
  - $n_1, n_2$: pure numerical values (dimensionless scalars).
  - $u_1, u_2$: units of the **same** physical quantity in System 1 and System 2.
- $1\text{ N} = 10^5\text{ dyne}$ (force: SI vs CGS).
- $1\text{ J} = 10^7\text{ erg}$ (energy: SI vs CGS).
- $1\text{ rad} = \dfrac{180^\circ}{\pi} \approx 57.3^\circ$, and $1^\circ = 60' = 3600''$.
- $1\text{ AU} \approx 1.496 \times 10^{11}\text{ m}$; $1\text{ ly} \approx 9.46 \times 10^{15}\text{ m}$; $1\text{ pc} \approx 3.08 \times 10^{16}\text{ m}$.
- Temperature conversion: $T(\text{K}) = t(^\circ\text{C}) + 273.15$ (note: *temperature difference* satisfies $\Delta T(\text{K}) = \Delta t(^\circ\text{C})$!).
- Key thermal & magnetic units tested in JEE:
  - Heat capacity $C' = \dfrac{\Delta Q}{\Delta T} \to \text{J K}^{-1}$
  - Specific heat capacity $s = \dfrac{\Delta Q}{m\,\Delta T} \to \text{J kg}^{-1}\text{K}^{-1}$
  - Latent heat $L = \dfrac{\Delta Q}{m} \to \text{J kg}^{-1}$
  - Thermal conductivity $K = \dfrac{(\Delta Q / \Delta t)\cdot l}{A\,\Delta T} \to \text{W m}^{-1}\text{K}^{-1} = \text{J m}^{-1}\text{K}^{-1}\text{s}^{-1}$
  - Magnetic induction $B$: $\text{tesla (T)}$ (CGS: $\text{gauss}$, $1\text{ G} = 10^{-4}\text{ T}$).
  - Magnetic intensity $H = B/\mu_0$: $\text{A m}^{-1}$.
  - Magnetic flux $\Phi_B = BA$: $\text{weber (Wb)}$.
  - Magnetic moment $M = IA$: $\text{A m}^2$.

#### Common Mistakes & Traps
- **Thinking "light year" measures time:** A light year is a unit of **distance** (not time!), just as a parsec is a unit of distance.
- **Mixing up $\text{AU}$, $\text{ly}$, and $\text{pc}$ order:** Parsec is the **largest** ($\approx 3.26\text{ ly}$), NOT light year! Correct order: $\text{AU} < \text{ly} < \text{pc}$.
- **Confusing "unitless" with "dimensionless":** Plane angle ($\text{rad}$), solid angle ($\text{sr}$), and strain (sometimes written $\text{mm/mm}$) are **dimensionless**, yet radian and steradian still have named SI units!
- **Confusing Heat Capacity with Specific Heat Capacity:** Heat capacity is for the *whole body* ($\text{J K}^{-1}$, no $\text{kg}^{-1}$); specific heat capacity is *per kilogram* ($\text{J kg}^{-1}\text{K}^{-1}$).
- **Forgetting that $\mu_0$ has units while $\mu_r$ is dimensionless:** Relative permeability $\mu_r = \mu/\mu_0$ is a pure ratio (dimensionless), whereas $\mu_0$ has SI unit $\text{N A}^{-2}$ (or $\text{H m}^{-1}$).
- **Writing wrong SI symbols:** Always write $\text{kg}$ (not `Kg` or `gms`), $\text{N}$ (capital N for the symbol, lowercase `newton` for the word), and never add plural `s` (`5 m`, not `5 ms`, because `ms` means millisecond!).

#### JEE Main Speed Shortcuts
- **Split compound ratios into familiar Class 10 units:** To find the unit of $E/H$, substitute $E = \text{V/m}$ and $H = \text{A/m}$; the `/m` cancels in 1 second leaving $\text{V/A} = \text{ohm}$!
- **Check "dimensionless or not" via ratio test:** Any "relative X" (relative density, relative permittivity $\epsilon_r$, relative permeability $\mu_r$), "efficiency", "power factor" ($\cos\phi$), or "quality factor" ($Q = \text{Energy stored}/\text{Energy lost per cycle}$) is ALWAYS dimensionless!
- **Convert CGS $\leftrightarrow$ SI quickly:** Write base units explicitly ($\text{g cm s}^{-2}$), replace $1\text{ g} = 10^{-3}\text{ kg}$ and $1\text{ cm} = 10^{-2}\text{ m}$, and collect powers of $10$.

### Solved Examples (Topic 1.1)

#### Example 1 (Basic: Unit Conversion Using $n_1 u_1 = n_2 u_2$)
Convert a pressure of $1\text{ atm} = 1.01 \times 10^5\text{ N m}^{-2}$ into the CGS unit $\text{dyne cm}^{-2}$.
- **Solution:**
  We know $1\text{ N} = 10^5\text{ dyne}$ and $1\text{ m} = 10^2\text{ cm}$, so $1\text{ m}^2 = 10^4\text{ cm}^2$.
  $$1.01 \times 10^5\,\frac{\text{N}}{\text{m}^2} = 1.01 \times 10^5 \times \frac{10^5\text{ dyne}}{10^4\text{ cm}^2} = 1.01 \times 10^6\text{ dyne cm}^{-2}$$

#### Example 2 (Basic: Finding SI Base Units of Power)
Express $1\text{ watt (W)}$ strictly in terms of the fundamental SI units $\text{kg}$, $\text{m}$, and $\text{s}$.
- **Solution:**
  Start from Class 9 formulas:
  $$\text{Power} = \frac{\text{Work}}{\text{Time}} = \frac{\text{Force} \times \text{Distance}}{\text{Time}} = \frac{\text{Mass} \times \text{Acceleration} \times \text{Distance}}{\text{Time}}$$
  Substitute SI base units:
  $$1\text{ W} = \frac{\text{kg} \cdot (\text{m s}^{-2}) \cdot \text{m}}{\text{s}} = \text{kg m}^2\text{ s}^{-3}$$

#### Example 3 (Intermediate: Deriving Unit of $G$ from Newton's Law)
Find the SI unit of the universal gravitational constant $G$ in $F = G\dfrac{m_1 m_2}{r^2}$ and convert $G = 6.67 \times 10^{-11}$ SI units to CGS units.
- **Solution:**
  Solve for $G$: $G = \dfrac{Fr^2}{m_1 m_2}$.
  SI unit: $\dfrac{\text{N m}^2}{\text{kg}^2} = \dfrac{(\text{kg m s}^{-2})\text{m}^2}{\text{kg}^2} = \text{m}^3\text{ kg}^{-1}\text{ s}^{-2}$.
  Convert to CGS ($1\text{ m} = 10^2\text{ cm}$, $1\text{ kg} = 10^3\text{ g}$):
  $$6.67 \times 10^{-11}\,\frac{(10^2\text{ cm})^3}{(10^3\text{ g})\text{ s}^2} = 6.67 \times 10^{-11} \times \frac{10^6}{10^3} = 6.67 \times 10^{-8}\text{ cm}^3\text{ g}^{-1}\text{ s}^{-2}$$

#### Example 4 (Intermediate: Comparing Astronomical Units)
Calculate how many Astronomical Units ($\text{AU}$) make $1$ light year ($\text{ly}$). Take $c = 3 \times 10^8\text{ m s}^{-1}$, $1\text{ year} = 3.15 \times 10^7\text{ s}$, and $1\text{ AU} = 1.5 \times 10^{11}\text{ m}$.
- **Solution:**
  $$1\text{ ly} = c \times t = (3 \times 10^8) \times (3.15 \times 10^7) = 9.45 \times 10^{15}\text{ m}$$
  Divide by $1\text{ AU}$:
  $$\frac{1\text{ ly}}{1\text{ AU}} = \frac{9.45 \times 10^{15}}{1.5 \times 10^{11}} = 6.3 \times 10^4\text{ AU}$$
  So $1\text{ ly} \approx 6.3 \times 10^4\text{ AU}$ (and $1\text{ pc} \approx 3.26\text{ ly} \approx 2.06 \times 10^5\text{ AU}$).

#### Example 5 (JEE Main Level: Identifying Units of Electromagnetic Combinations)
If $E$ is electric field ($\text{V m}^{-1}$) and $B$ is magnetic field ($\text{T}$), find the SI unit of the ratio $\dfrac{E}{B}$ and the product $EB/\mu_0$ (intensity / Poynting vector).
- **Solution:**
  1. From Lorentz force balance $qE = qvB$, we get $\dfrac{E}{B} = v$, so its SI unit is **$\text{m s}^{-1}$** (speed!).
  2. For $\dfrac{EB}{\mu_0}$: recall $\text{unit}(B/\mu_0) = \text{unit}(H) = \text{A m}^{-1}$ and $\text{unit}(E) = \text{V m}^{-1}$.
     Multiply:
     $$\text{unit}\!\left(\frac{EB}{\mu_0}\right) = \frac{\text{V}}{\text{m}} \times \frac{\text{A}}{\text{m}} = \frac{\text{V}\cdot\text{A}}{\text{m}^2} = \text{W m}^{-2}$$
     (Power per unit area — exact SI unit of electromagnetic wave intensity!)

### Try These (Topic 1.1)

1. **[Conceptual]** Which of the following is NOT a fundamental (base) SI unit?
   a) kelvin ($\text{K}$)
   b) candela ($\text{cd}$)
   c) newton ($\text{N}$)
   d) mole ($\text{mol}$)

2. **[Conceptual]** The SI unit of solid angle is:
   a) radian
   b) steradian
   c) degree
   d) candela

3. **[Conceptual]** A "light year" is a unit used to measure:
   a) time
   b) speed of light
   c) distance
   d) luminous intensity

4. **[Conceptual]** In the relation $Q = nu$, if the unit $u$ is made $100$ times smaller, the numerical value $n$ becomes:
   a) $100$ times smaller
   b) $100$ times larger
   c) $10$ times larger
   d) unchanged

5. **[Conceptual]** The value of $1\text{ joule}$ in the CGS system ($\text{erg}$) is:
   a) $10^5\text{ erg}$
   b) $10^6\text{ erg}$
   c) $10^7\text{ erg}$
   d) $10^{-7}\text{ erg}$

6. **[Conceptual]** Which of the following is correctly written according to standard SI notation rules?
   a) $10\text{ Newtons}$
   b) $5\text{ kgs}$
   c) $12\text{ m s}^{-1}$
   d) $20\text{ Kgs}$

7. **[Conceptual]** The unit $\text{kg m}^2\text{ s}^{-2}$ is equivalent to:
   a) watt ($\text{W}$)
   b) pascal ($\text{Pa}$)
   c) joule ($\text{J}$)
   d) newton ($\text{N}$)

8. **[Conceptual]** The temperature difference of $25^\circ\text{C}$ expressed on the Kelvin scale is:
   a) $298.15\text{ K}$
   b) $25\text{ K}$
   c) $248.15\text{ K}$
   d) $273\text{ K}$

9. **[Conceptual]** The SI unit of electric field $\text{V m}^{-1}$ is identical to:
   a) $\text{N C}^{-1}$
   b) $\text{J C}^{-1}$
   c) $\text{N m}^{-1}$
   d) $\text{C m}^{-1}$

10. **[Conceptual]** One femtometre ($1\text{ fm}$) equals how many angstroms ($1\text{ \AA}$)?
    a) $10^{-3}\text{ \AA}$
    b) $10^{-5}\text{ \AA}$
    c) $10^{5}\text{ \AA}$
    d) $10^{-10}\text{ \AA}$

11. **[JEE Main 2023 Apr — 11 Apr Shift 1]** Statement I: Astronomical unit (AU), Parsec (pc), and Light year (ly) are units for measuring astronomical distances.
    Statement II: $\text{AU} < \text{Parsec (pc)} < \text{ly}$.
    Choose the most appropriate answer:
    a) Both Statement I and Statement II are incorrect
    b) Statement I is correct but Statement II is incorrect
    c) Both Statement I and Statement II are correct
    d) Statement I is incorrect but Statement II is correct

12. **[JEE Main 2025 Apr]** Match each thermal quantity in List-I with its SI unit in List-II:
    List-I: (A) Heat capacity of body, (B) Specific heat capacity of body, (C) Latent heat, (D) Thermal conductivity.
    List-II: (I) $\text{J kg}^{-1}$, (II) $\text{J K}^{-1}$, (III) $\text{J kg}^{-1}\text{K}^{-1}$, (IV) $\text{J m}^{-1}\text{K}^{-1}\text{s}^{-1}$.
    Choose the correct option:
    a) (A)-(III), (B)-(I), (C)-(II), (D)-(IV)
    b) (A)-(IV), (B)-(III), (C)-(II), (D)-(I)
    c) (A)-(III), (B)-(IV), (C)-(I), (D)-(II)
    d) (A)-(II), (B)-(III), (C)-(I), (D)-(IV)

13. **[JEE Main 2025 Jan]** Match each magnetic quantity in List-I with its SI unit in List-II:
    List-I: (A) Magnetic induction, (B) Magnetic intensity, (C) Magnetic flux, (D) Magnetic moment.
    List-II: (I) $\text{ampere metre}^2$, (II) $\text{weber}$, (III) $\text{gauss}$, (IV) $\text{ampere/metre}$.
    Choose the correct option:
    a) (A)-(I), (B)-(II), (C)-(III), (D)-(IV)
    b) (A)-(III), (B)-(IV), (C)-(I), (D)-(II)
    c) (A)-(III), (B)-(II), (C)-(I), (D)-(IV)
    d) (A)-(III), (B)-(IV), (C)-(II), (D)-(I)

14. **[JEE Main 2021 Aug — 27 Aug Shift 1]** If $E$ and $H$ represent the intensity of electric field and magnetising field respectively, then the unit of $E/H$ will be:
    a) ohm
    b) mho
    c) joule
    d) newton

15. **[JEE Main 2021 Aug — 27 Aug Shift 1]** Which of the following is NOT a dimensionless quantity?
    a) Relative magnetic permeability ($\mu_r$)
    b) Power factor
    c) Permeability of free space ($\mu_0$)
    d) Quality factor

### Answer Key (Topic 1.1)
1. c
2. b
3. c
4. b
5. c
6. c
7. c
8. b
9. a
10. b
11. b
12. d
13. d
14. a
15. c

### Step-by-Step Solutions (Topic 1.1)
1. **c:** Newton ($\text{N} = \text{kg m s}^{-2}$) is a **derived** unit; kelvin, candela, and mole are among the $7$ base SI units.
2. **b:** Solid angle is measured in steradian ($\text{sr}$); plane angle is measured in radian ($\text{rad}$).
3. **c:** A light year is the distance traveled by light in vacuum in $1$ year ($\approx 9.46 \times 10^{15}\text{ m}$).
4. **b:** Since $n_1 u_1 = n_2 u_2$, making $u_2 = u_1/100$ forces $n_2 = 100 n_1$.
5. **c:** $1\text{ J} = 1\text{ kg m}^2\text{ s}^{-2} = (10^3\text{ g})(10^2\text{ cm})^2\text{ s}^{-2} = 10^7\text{ g cm}^2\text{ s}^{-2} = 10^7\text{ erg}$.
6. **c:** SI unit symbols never take plural `s` and person-based unit names start lowercase (`newton`, not `Newton`). Only `12 m s^-1` follows all SI conventions.
7. **c:** $\text{kg m}^2\text{ s}^{-2} = (\text{kg m s}^{-2})\cdot\text{m} = \text{N m} = \text{joule (J)}$.
8. **b:** A temperature *interval* has the same size on both Celsius and Kelvin scales: $\Delta T(\text{K}) = \Delta t(^\circ\text{C}) = 25\text{ K}$.
9. **a:** $1\text{ V} = 1\text{ J C}^{-1} = 1\text{ N m C}^{-1}$, so $\dfrac{\text{V}}{\text{m}} = \dfrac{\text{N m}}{\text{C m}} = \text{N C}^{-1}$.
10. **b:** $1\text{ fm} = 10^{-15}\text{ m}$ and $1\text{ \AA} = 10^{-10}\text{ m}$, so $\dfrac{1\text{ fm}}{1\text{ \AA}} = \dfrac{10^{-15}}{10^{-10}} = 10^{-5}$.
11. **b:** Statement I is true—all three measure astronomical distances. However, $1\text{ AU} \approx 1.5 \times 10^{11}\text{ m}$, $1\text{ ly} \approx 9.46 \times 10^{15}\text{ m}$, and $1\text{ pc} \approx 3.08 \times 10^{16}\text{ m} \approx 3.26\text{ ly}$. So the true order is $\text{AU} < \text{ly} < \text{pc}$, making Statement II false.
12. **d:** Check each definition:
    - (A) Heat capacity $= \dfrac{\Delta Q}{\Delta T} \to \text{J K}^{-1}$ (II).
    - (B) Specific heat capacity $= \dfrac{\Delta Q}{m\,\Delta T} \to \text{J kg}^{-1}\text{K}^{-1}$ (III).
    - (C) Latent heat $= \dfrac{\Delta Q}{m} \to \text{J kg}^{-1}$ (I).
    - (D) Thermal conductivity $K = \dfrac{(\Delta Q/\Delta t)\,L}{A\,\Delta T} \to \dfrac{\text{J s}^{-1}\cdot\text{m}}{\text{m}^2\cdot\text{K}} = \text{J m}^{-1}\text{K}^{-1}\text{s}^{-1}$ (IV).
    Hence (A)-(II), (B)-(III), (C)-(I), (D)-(IV).
13. **d:**
    - (A) Magnetic induction $B$: CGS unit is gauss (III).
    - (B) Magnetic intensity $H = B/\mu$: SI unit is $\text{ampere/metre}$ (IV).
    - (C) Magnetic flux $\Phi = BA$: SI unit is weber (II).
    - (D) Magnetic moment $M = IA$: SI unit is $\text{ampere metre}^2$ (I).
    Hence (A)-(III), (B)-(IV), (C)-(II), (D)-(I).
14. **a:** SI unit of electric field $E$ is $\text{V m}^{-1}$, and SI unit of magnetising field $H$ is $\text{A m}^{-1}$.
    Therefore:
    $$\text{unit}\!\left(\frac{E}{H}\right) = \frac{\text{V/m}}{\text{A/m}} = \frac{\text{V}}{\text{A}} = \text{ohm (}\Omega\text{)}$$
15. **c:** Relative permeability $\mu_r = \mu/\mu_0$ (ratio), power factor $\cos\phi$ (cosine), and quality factor $Q$ (energy ratio) are all pure dimensionless numbers. Vacuum permeability $\mu_0$ has SI unit $\text{N A}^{-2}$ and dimensions $[MLT^{-2}A^{-2}]$, so it is NOT dimensionless.

---

## Topic 1.2: Least Count, Significant Figures and Rounding Off

### Full Detailed Explanation

#### Everyday Intuition
Look at a normal $15\text{ cm}$ school ruler: the smallest mark gap on it is $1\text{ mm}$ ($0.1\text{ cm}$). Can that ruler honestly tell you a pencil is $12.347\text{ cm}$ long? No! You can only read reliably up to the nearest millimetre, like $12.3\text{ cm}$. That smallest value an instrument can measure accurately is its **least count**. And the digits in your reading that you actually *trust*—plus one last estimated digit—are called **significant figures (SFs)**. Saying $4.00\text{ m}$ tells a physicist the measurement is far more precise than saying $4\text{ m}$!

#### Step-by-Step Concept Mechanism
1. **Least Count (LC) & Precision:**
   - **Least Count:** The smallest division on a measuring instrument's scale.
     - Ordinary metre scale: $\text{LC} = 1\text{ mm} = 0.1\text{ cm}$.
     - Vernier callipers (typical): $\text{LC} = 0.1\text{ mm} = 0.01\text{ cm}$.
     - Screw gauge (typical): $\text{LC} = 0.01\text{ mm} = 0.001\text{ cm}$.
     - Standard stopwatch: $\text{LC} = 0.1\text{ s}$ or $0.01\text{ s}$.
   - **Rule:** Smaller least count $\implies$ **higher precision**! Unless given explicitly, the maximum instrumental error of a single reading is taken equal to its **least count** ($\Delta x = \text{LC}$).
2. **Rules for Counting Significant Figures (SFs):**
   - **Rule 1:** Every **non-zero** digit ($1$–$9$) is significant ($24.75 \to 4$ SFs).
   - **Rule 2 (Trapped zeros):** Zeros *between* two non-zero digits are ALWAYS significant ($1001 \to 4$ SFs; $2.005 \to 4$ SFs).
   - **Rule 3 (Leading zeros):** Zeros at the *left* of the first non-zero digit are NEVER significant—they only place the decimal point ($0.0010010 \to$ ignore the three leading zeros; `10010` gives $5$ SFs; $010.1 \to$ ignore leading `0`; `10.1` gives $3$ SFs).
   - **Rule 4 (Trailing zeros WITH a decimal point):** Trailing zeros to the right of a decimal point ARE significant ($100.100 \to 6$ SFs; $4.50 \to 3$ SFs).
   - **Rule 5 (Trailing zeros WITHOUT a decimal point):** Ambiguous, usually NOT significant in JEE ($1500 \to 2$ SFs; write in scientific notation $1.50 \times 10^3$ for $3$ SFs!).
   - **Rule 6 (Powers of 10 & exact counts):** The $10^b$ factor in $a \times 10^b$ never changes SFs ($2.30 \times 10^5 \to 3$ SFs). Changing units NEVER changes SFs ($2.30\text{ m} = 230\text{ cm} = 2.30 \times 10^2\text{ cm}$ still has $3$ SFs!). Exact numbers (like $2$ in $d = 2r$) have **infinite** SFs.
3. **Rounding Off Rules:**
   - Digit dropped $< 5$: leave preceding digit unchanged ($3.74 \to 3.7$).
   - Digit dropped $> 5$: increase preceding digit by $1$ ($3.76 \to 3.8$).
   - Digit dropped $= 5$ followed by non-zero digit: increase by $1$ ($3.751 \to 3.8$).
   - Digit dropped $= 5$ exactly (or followed only by zeros) — **Banker's / Even Rule**: leave unchanged if **even**, add $1$ if **odd** ($3.745 \to 3.74$; $3.735 \to 3.74$).
4. **Arithmetic Rules (SUPER IMPORTANT — Do NOT mix these up!):**
   - **Addition & Subtraction $\to$ Least *DECIMAL PLACES*:** Count digits *after the decimal point* in each term. Keep only the smallest number of decimal places in the final answer!
     Example: $52.01$ (2 dp) $+ 153.2$ (1 dp) $+ 0.123$ (3 dp) $= 205.333 \to \mathbf{205.3}$ (1 dp!).
   - **Multiplication & Division $\to$ Least *SIGNIFICANT FIGURES*:** Count total SFs in each factor. Keep only the smallest number of SFs in the final answer!
     Example: $\dfrac{32.3 \times 1125}{27.4}$ has $3, 4, 3$ SFs $\to$ result $1326.186 \to \mathbf{1330}$ ($3$ SFs!).
5. **Order of Magnitude:** Express a positive number as $a \times 10^b$ with $0.5 < a \le 5$ (NCERT/JEE convention: if $a \le 5$, order of magnitude is $10^b$, exponent $b$; if $5 < a \le 10$, write as $(a/10) \times 10^{b+1}$, so order is $10^{b+1}$, exponent $b + 1$).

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

#### Formulas, Symbols & Conditions
- **Rule for Addition / Subtraction:** Final result decimal places $= \min(\text{dp}_1, \text{dp}_2, \dots)$.
- **Rule for Multiplication / Division:** Final result SFs $= \min(\text{SF}_1, \text{SF}_2, \dots)$.
- **Order of magnitude:** Write $N = a \times 10^b$; if $a \le 5$, order is $b$; if $5 < a \le 10$, order is $b + 1$.
- **Precision indicator:** Smaller least count (LC) $\implies$ greater precision (not necessarily greater accuracy if there is a zero error!).

#### Common Mistakes & Traps
- **Using the SF rule for addition/subtraction:** Students often count total SFs when adding $52.01 + 153.2 + 0.123$ and mistakenly keep $3$ SFs ($205$) instead of $1$ decimal place ($205.3$)!
- **Dropping trailing zeros after a decimal:** $2.30$ has $3$ SFs, NOT $2$; never erase the trailing zero when rounding to $3$ SFs.
- **Counting leading zeros:** In $0.0010010$, the first three zeros do NOT count; only the last $5$ digits count!
- **Confusing accuracy with precision:** A faulty ruler with $0.01\text{ cm}$ markings gives *precise* readings (close to each other), but if its zero mark is broken off, those readings are NOT *accurate* (not close to the true value).
- **Rounding too early in multi-step sums:** Keep one extra guard digit during intermediate steps, and round ONLY the final result (note: if averaging identical-instrument readings, align to the least decimal place).

#### JEE Main Speed Shortcuts
- **Decimal-point ruler trick:** Line up added numbers vertically; draw a vertical wall right after the *shortest* decimal tail, then round at that wall!
- **Scientific notation eliminates ambiguity:** Mentally rewrite `0.0010010` as `1.0010 x 10^-3` — instantly read off **5 SFs**!
- **Watch $1326.18 \to 1330$:** When rounding a 4-digit integer to 3 SFs, replace the 4th digit with a trailing `0` (don't write `133`!).

### Solved Examples (Topic 1.2)

#### Example 1 (Basic: Counting Significant Figures)
State the number of significant figures in (i) $0.007040\text{ m}$, (ii) $2.64 \times 10^{24}\text{ kg}$, (iii) $5000\text{ m}$, (iv) $5000.\text{ m}$ (with decimal point).
- **Solution:**
  - (i) Ignore leading zeros `0.00` $\to$ `7040` $\to$ **$4$ SFs** (trailing zero after decimal counts!).
  - (ii) Ignore $10^{24}$ $\to$ `2.64` $\to$ **$3$ SFs**.
  - (iii) Trailing zeros without decimal point $\to$ **$1$ SF** (`5`).
  - (iv) Decimal point explicitly shown $\to$ **$4$ SFs**.

#### Example 2 (Basic: Unit Conversion Preserves SFs)
Convert $4.700\text{ m}$ into $\text{cm}$ and $\text{mm}$ without changing its number of significant figures.
- **Solution:**
  $4.700\text{ m}$ has **$4$ SFs**.
  - In $\text{cm}$: $470.0\text{ cm}$ (still $4$ SFs!).
  - In $\text{mm}$: $4.700 \times 10^3\text{ mm}$ (still $4$ SFs; writing `4700 mm` would look ambiguous!).

#### Example 3 (Intermediate: Addition and Subtraction)
Compute $(9.99\text{ m} - 0.0099\text{ m})$ in correct significant figures.
- **Solution:**
  Exact subtraction: $9.99 - 0.0099 = 9.9801\text{ m}$.
  Decimal places: $9.99$ has **2 dp**, $0.0099$ has **4 dp**.
  Keep $\min(2, 4) = 2$ dp $\implies \mathbf{9.98\text{ m}}$.

#### Example 4 (Intermediate: Multiplication and Division)
A metal cube has side $L = 7.203\text{ m}$. Find its total surface area and volume to correct significant figures.
- **Solution:**
  $L$ has **$4$ SFs**.
  - Surface area $= 6L^2 = 6 \times (7.203)^2 = 311.299254\text{ m}^2$. Round to $4$ SFs (6 is exact): **$\mathbf{311.3\text{ m}^2}$**.
  - Volume $= L^3 = (7.203)^3 = 373.714754\text{ m}^3$. Round to $4$ SFs: **$\mathbf{373.7\text{ m}^3}$**.

#### Example 5 (JEE Main Level: Arithmetic with Mixed Instruments & Order of Magnitude)
Calculate the order of magnitude of (i) $4.9 \times 10^6$, (ii) $6.2 \times 10^6$, and compute the product $(2.1\text{ m}) \times (3.456\text{ m})$ in proper SFs.
- **Solution:**
  - (i) In $4.9 \times 10^6$, $a = 4.9 \le 5 \implies$ order of magnitude is **$10^6$** (exponent **$6$**).
  - (ii) In $6.2 \times 10^6$, $a = 6.2 > 5 \implies$ rewrite as $0.62 \times 10^7$, so order of magnitude is **$10^7$** (exponent **$7$**).
  - Product: $2.1 \times 3.456 = 7.2576\text{ m}^2$. Factor $2.1$ has **$2$ SFs**, factor $3.456$ has **$4$ SFs**. Keep $2$ SFs: **$\mathbf{7.3\text{ m}^2}$**.

### Try These (Topic 1.2)

1. **[Conceptual]** The number of significant figures in $0.0023040$ is:
   a) $4$
   b) $5$
   c) $6$
   d) $7$

2. **[Conceptual]** Rounding off $6.745$ and $6.735$ to $3$ significant figures using the standard even rule gives:
   a) $6.75$ and $6.74$
   b) $6.74$ and $6.74$
   c) $6.74$ and $6.73$
   d) $6.75$ and $6.73$

3. **[Conceptual]** Which instrument has the highest precision among the following?
   a) Metre scale ($\text{LC} = 0.1\text{ cm}$)
   b) Vernier callipers ($\text{LC} = 0.01\text{ cm}$)
   c) Screw gauge ($\text{LC} = 0.001\text{ cm}$)
   d) Ruler marked every $0.5\text{ cm}$

4. **[Conceptual]** Subtracting $0.307\text{ m}$ from $2.63\text{ m}$ in correct significant figures gives:
   a) $2.323\text{ m}$
   b) $2.32\text{ m}$
   c) $2.3\text{ m}$
   d) $2.320\text{ m}$

5. **[Conceptual]** The mass and volume of a body are $4.237\text{ g}$ and $2.5\text{ cm}^3$. Its density in correct significant figures is:
   a) $1.6948\text{ g cm}^{-3}$
   b) $1.69\text{ g cm}^{-3}$
   c) $1.7\text{ g cm}^{-3}$
   d) $1.695\text{ g cm}^{-3}$

6. **[Conceptual]** Converting $3.20\text{ kg}$ to grams keeps how many significant figures?
   a) $1$
   b) $2$
   c) $3$
   d) $4$

7. **[Conceptual]** The order of magnitude of $7.5 \times 10^{-4}\text{ m}$ (using $a \le 5 \implies b$, $a > 5 \implies b+1$) is:
   a) $-4$
   b) $-3$
   c) $-5$
   d) $7$

8. **[Conceptual]** A measurement has readings $5.01, 5.00, 5.02\text{ cm}$ when the true value is $6.00\text{ cm}$. These readings are:
   a) accurate and precise
   b) accurate but not precise
   c) precise but not accurate
   d) neither accurate nor precise

9. **[Conceptual]** The area of a rectangle of length $12.5\text{ cm}$ and breadth $4.2\text{ cm}$ in proper significant figures is:
   a) $52.5\text{ cm}^2$
   b) $52\text{ cm}^2$
   c) $53\text{ cm}^2$
   d) $52.50\text{ cm}^2$

10. **[Conceptual]** The number of significant figures in $6.022 \times 10^{23}$ is:
    a) $23$
    b) $24$
    c) $4$
    d) $3$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Keeping significant figures in view, the sum of the physical quantities $52.01\text{ m}$, $153.2\text{ m}$, and $0.123\text{ m}$ is:
    a) $205.3\text{ m}$
    b) $205.333\text{ m}$
    c) $205.33\text{ m}$
    d) $205\text{ m}$

12. **[JEE Main 2025 Apr]** A person measures the mass of $3$ different particles as $435.42\text{ g}$, $226.3\text{ g}$, and $0.125\text{ g}$. According to the rules for arithmetic operations with significant figures, the sum of the masses of the $3$ particles is:
    a) $661.845\text{ g}$
    b) $662\text{ g}$
    c) $661.8\text{ g}$
    d) $661.84\text{ g}$

13. **[JEE Main 2025 Jan]** For an experimental expression $y = \dfrac{32.3 \times 1125}{27.4}$, where all the digits are significant, to report the value of $y$ we should write:
    a) $y = 1326.19$
    b) $y = 1330$
    c) $y = 1326.186$
    d) $y = 1326.2$

14. **[JEE Main 2024 Apr — 05 Apr Shift 1]** Time periods of oscillation of the same simple pendulum measured using four different clocks were recorded as $4.62\text{ s}$, $4.632\text{ s}$, $4.6\text{ s}$, and $4.64\text{ s}$. The arithmetic mean of these readings in correct significant figures is:
    a) $5\text{ s}$
    b) $4.623\text{ s}$
    c) $4.6\text{ s}$
    d) $4.62\text{ s}$

15. **[JEE Main 2024 Jan — 01 Feb Shift 2]** Match List-I (Number) with List-II (Significant figures):
    List-I: (A) $1001$, (B) $010.1$, (C) $100.100$, (D) $0.0010010$.
    List-II: (I) $3$, (II) $4$, (III) $5$, (IV) $6$.
    Choose the correct option:
    a) (A)-(III), (B)-(IV), (C)-(II), (D)-(I)
    b) (A)-(IV), (B)-(III), (C)-(I), (D)-(II)
    c) (A)-(II), (B)-(I), (C)-(IV), (D)-(III)
    d) (A)-(I), (B)-(II), (C)-(III), (D)-(IV)

### Answer Key (Topic 1.2)
1. b
2. b
3. c
4. b
5. c
6. c
7. b
8. c
9. b
10. c
11. a
12. c
13. b
14. c
15. c

### Step-by-Step Solutions (Topic 1.2)
1. **b:** Ignore leading zeros `0.00`. Remaining digits `23040` include trapped zero and trailing zero after a decimal $\implies 5$ SFs.
2. **b:** In `6.745`, the digit before `5` is `4` (even), so leave as `6.74`. In `6.735`, the digit before `5` is `3` (odd), so round up to `6.74`.
3. **c:** Precision improves as least count gets smaller; $0.001\text{ cm}$ (screw gauge) is the smallest.
4. **b:** $2.63 - 0.307 = 2.323\text{ m}$. Keep $\min(2\text{ dp}, 3\text{ dp}) = 2\text{ dp} \implies 2.32\text{ m}$.
5. **c:** $\rho = \dfrac{4.237}{2.5} = 1.6948\text{ g cm}^{-3}$. Keep $\min(4\text{ SF}, 2\text{ SF}) = 2\text{ SF} \implies 1.7\text{ g cm}^{-3}$.
6. **c:** Changing units never alters significant figures; $3.20\text{ kg} = 3.20 \times 10^3\text{ g}$ keeps $3$ SFs.
7. **b:** Since $7.5 > 5$, rewrite $7.5 \times 10^{-4} = 0.75 \times 10^{-3}$, so the order of magnitude is $-3$.
8. **c:** The readings cluster tightly within $0.02\text{ cm}$ (precise), yet sit nearly $1\text{ cm}$ away from the true value $6.00\text{ cm}$ (not accurate).
9. **b:** $12.5 \times 4.2 = 52.5\text{ cm}^2$. Since $4.2$ has $2$ SFs and the digit before `5` is `2` (even), rounding to $2$ SFs gives $52\text{ cm}^2$.
10. **c:** The power of ten $10^{23}$ does not affect significant figures; `6.022` has $4$ SFs.
11. **a:** Exact sum $= 52.01 + 153.2 + 0.123 = 205.333\text{ m}$.
    Decimal places are $2, 1, 3$; least is $1$ decimal place. Rounding gives $205.3\text{ m}$.
12. **c:** Exact sum $= 435.42 + 226.3 + 0.125 = 661.845\text{ g}$.
    Decimal places are $2, 1, 3$; least is $1$ decimal place. Rounding gives $661.8\text{ g}$.
13. **b:** Exact value: $\dfrac{32.3 \times 1125}{27.4} = \dfrac{36337.5}{27.4} \approx 1326.186$.
    Significant figures of factors: $32.3$ ($3$), $1125$ ($4$), $27.4$ ($3$). Minimum is $3$ SFs.
    Rounding $1326.186$ to $3$ SFs gives $1330$.
14. **c:** Round each term to the least decimal place ($1$ dp from $4.6\text{ s}$):
    $4.6 + 4.6 + 4.6 + 4.6 = 18.4\text{ s}$; mean $= \dfrac{18.4}{4} = 4.6\text{ s}$.
    (Even averaging directly gives $4.623\text{ s} \to 1\text{ dp} = 4.6\text{ s}$.)
15. **c:**
    - (A) `1001`: two trapped zeros $\to 4$ SFs (II).
    - (B) `010.1`: ignore leading `0`, keep `10.1` $\to 3$ SFs (I).
    - (C) `100.100`: trapped + trailing zeros with decimal $\to 6$ SFs (IV).
    - (D) `0.0010010`: ignore leading `0.00`, keep `10010` $\to 5$ SFs (III).
    Hence (A)-(II), (B)-(I), (C)-(IV), (D)-(III).

---

## Topic 1.3: Errors in Measurements & Propagation of Errors

### Full Detailed Explanation

#### Everyday Intuition
Suppose you ask $4$ friends to measure the length of a wooden table with a tape measure, and they report $20.00$, $19.75$, $17.01$, and $18.25\text{ cm}$. No human or instrument gets the *exact* true value every single time—there is always a small uncertainty (error). Since we don't know the true length, we take the **average (mean)** as our best guess, and we measure how far each reading wanders from that average! And when you plug noisy measurements (like mass, radius, and length) into a formula like density $\rho = \dfrac{m}{\pi r^2 l}$, the individual uncertainties *combine*—always **adding up** in the worst case so we quote the **maximum possible error** safely!

#### Step-by-Step Concept Mechanism
1. **Types of Errors:**
   - **Systematic errors:** Push readings consistently in *one* direction (e.g., zero error, poorly calibrated scale, parallax error). Can be corrected!
   - **Random errors:** Fluctuate unpredictably up and down. Reduced by repeating the experiment $N$ times and taking the mean (error shrinks as $1/N$).
2. **Quantifying Error from $n$ Readings ($a_1, a_2, \dots, a_n$):**
   - **True value estimate (Arithmetic Mean):**
     $$a_{\text{mean}} = \bar{a} = \frac{a_1 + a_2 + \dots + a_n}{n}$$
   - **Absolute error of each reading:** $\Delta a_i = \lvert a_i - \bar{a} \rvert$ (always positive!).
   - **Mean absolute error:**
     $$\Delta a_{\text{mean}} = \frac{\Delta a_1 + \Delta a_2 + \dots + \Delta a_n}{n}$$
   - **Final reported reading:** $a = \bar{a} \pm \Delta a_{\text{mean}}$.
   - **Relative (fractional) error:** $\dfrac{\Delta a_{\text{mean}}}{\bar{a}}$.
   - **Percentage error:** $\dfrac{\Delta a_{\text{mean}}}{\bar{a}} \times 100\%$.
3. **Propagation of Errors (MAXIMUM Worst-Case Error — ALWAYS ADD!):**
   - **Sum or Difference ($Z = A + B$ or $Z = A - B$):** **Absolute errors ADD!**
     $$\Delta Z = \Delta A + \Delta B$$
     Even when subtracting $A - B$, errors NEVER cancel out—both uncertainties can push opposite ways to double your mistake!
   - **Product or Quotient ($Z = A \cdot B$ or $Z = A / B$):** **Relative / Percentage errors ADD!**
     $$\frac{\Delta Z}{Z} = \frac{\Delta A}{A} + \frac{\Delta B}{B}$$
   - **Powers (General Master Formula):** If $Z = k\,\dfrac{A^p B^q}{C^r}$ (where $k$ is an exact constant with zero error):
     Take natural log: $\ln Z = \ln k + p\ln A + q\ln B - r\ln C$.
     Differentiate: $\dfrac{dZ}{Z} = p\dfrac{dA}{A} + q\dfrac{dB}{B} - r\dfrac{dC}{C}$.
     For **maximum** possible error, take absolute values of every exponent so every term is **positive**:
     $$\left(\frac{\Delta Z}{Z}\right)_{\max} = \lvert p \rvert\frac{\Delta A}{A} + \lvert q \rvert\frac{\Delta B}{B} + \lvert r \rvert\frac{\Delta C}{C}$$
4. **Special Implicit Formulas (Parallel Resistors & Thin Lens!):**
   Don't try to use the power rule on $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$ or $\dfrac{1}{f} = \dfrac{1}{v} - \dfrac{1}{u}$! Differentiate directly:
   - **Parallel resistors:** $-\dfrac{dR}{R^2} = -\dfrac{dR_1}{R_1^2} - \dfrac{dR_2}{R_2^2} \implies \Delta R = R^2\left(\dfrac{\Delta R_1}{R_1^2} + \dfrac{\Delta R_2}{R_2^2}\right)$.
   - **Thin lens / mirror:** $\Delta f = f^2\left(\dfrac{\Delta v}{v^2} + \dfrac{\Delta u}{u^2}\right)$ (always $+$ for maximum error!).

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

#### Formulas, Symbols & Conditions
- $\bar{a} = \dfrac{1}{n}\sum_{i=1}^n a_i$, $\Delta a_{\text{mean}} = \dfrac{1}{n}\sum_{i=1}^n \lvert a_i - \bar{a} \rvert$.
- Relative error $= \dfrac{\Delta a}{a}$; Percentage error $= \dfrac{\Delta a}{a} \times 100\%$.
- Master power rule: $Z = k A^p B^q C^{-r} \implies \left(\dfrac{\Delta Z}{Z}\right)_{\max} = \lvert p \rvert\dfrac{\Delta A}{A} + \lvert q \rvert\dfrac{\Delta B}{B} + \lvert r \rvert\dfrac{\Delta C}{C}$ (valid for small fractional errors, typically $\ll 10\%$).
- Exponential rule: $E = \alpha^p e^{-\beta t} \implies \ln E = p\ln\alpha - \beta t \implies \left(\dfrac{\Delta E}{E}\right)_{\max} = \lvert p \rvert\dfrac{\Delta\alpha}{\alpha} + \beta\,\Delta t$ (notice $\Delta t$, NOT $\Delta t / t$!).
- Note on **diameter $d$ vs radius $r$**: Since $r = d/2$, $\dfrac{\Delta r}{r} = \dfrac{\Delta d}{d}$ (exact factor $2$ drops out!).
- For a **large** percentage change (like $+20\%$ length), do NOT use the small-error rule—compute $\dfrac{Z_{\text{new}} - Z_{\text{old}}}{Z_{\text{old}}} \times 100\%$ directly!

#### Common Mistakes & Traps
- **Subtracting errors for division or subtraction:** Writing $p\frac{\Delta A}{A} - r\frac{\Delta C}{C}$ instead of adding $+r\frac{\Delta C}{C}$! Maximum error ALWAYS adds every term.
- **Applying small-error calculus to large changes ($> 10\%$):** If wire length increases by $20\%$ and area drops by $4\%$, exact formula gives $\frac{1.20}{0.96} = 1.25$ ($+25\%$), NOT $20 + 4 = 24\%$!
- **Forgetting to multiply radius/diameter error by $2$ in density/resistance:** $\rho = \dfrac{m}{\pi r^2 l}$ and $R = \dfrac{\rho l}{\pi r^2}$ both have **$r^2$**, so radius/diameter contributes **$2\frac{\Delta r}{r}$**.
- **Forgetting to keep $\Delta x$ and $x$ in the SAME unit:** Convert `0.03 mm` and `6 mm` (fine, both mm), or `0.1 mm` and `4 cm` (`0.01 cm / 4 cm`, NOT `0.1 / 4`!).
- **Wrong percentage error in $R_p = \dfrac{R_1 R_2}{R_1 + R_2}$:** Never treat $R_1, R_2$ and $R_1 + R_2$ as independent variables (that double-counts errors!). Always differentiate $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$.

#### JEE Main Speed Shortcuts
- **Rank sensitivity instantly:** The variable with the **largest exponent** (e.g., $d^3$ in bending $Y = \frac{MgL^3}{4bd^3\delta}$) dominates the error—check it first!
- **Parallel resistor % error shortcut:** Multiply $\Delta R / R$ directly: $\dfrac{\Delta R}{R} = R\left(\dfrac{\Delta R_1}{R_1^2} + \dfrac{\Delta R_2}{R_2^2}\right)$ — saves a division step!
- **Exponential term trap:** For $e^{-\beta t}$, remember $\Delta(\ln e^{-\beta t}) = \beta\,\Delta t = (\beta t)\cdot\dfrac{\Delta t}{t}$.

### Solved Examples (Topic 1.3)

#### Example 1 (Basic: Mean and Mean Absolute Error)
Four measurements of a rod's diameter are $2.62, 2.56, 2.42, 2.52\text{ cm}$. Find the mean diameter and mean absolute error.
- **Solution:**
  $$\bar{d} = \frac{2.62 + 2.56 + 2.42 + 2.52}{4} = \frac{10.12}{4} = 2.53\text{ cm}$$
  Absolute errors: $\lvert 2.62 - 2.53 \rvert = 0.09$, $\lvert 2.56 - 2.53 \rvert = 0.03$, $\lvert 2.42 - 2.53 \rvert = 0.11$, $\lvert 2.52 - 2.53 \rvert = 0.01$.
  $$\Delta d_{\text{mean}} = \frac{0.09 + 0.03 + 0.11 + 0.01}{4} = \frac{0.24}{4} = 0.06\text{ cm}$$
  Reported diameter: $(2.53 \pm 0.06)\text{ cm}$.

#### Example 2 (Basic: Difference of Two Measurements)
Two lengths are $L_1 = (10.5 \pm 0.2)\text{ cm}$ and $L_2 = (4.2 \pm 0.1)\text{ cm}$. Find $L_1 - L_2$ with its maximum error.
- **Solution:**
  Nominal difference $= 10.5 - 4.2 = 6.3\text{ cm}$.
  Maximum error **adds**: $\Delta L = 0.2 + 0.1 = 0.3\text{ cm}$.
  Result: $(6.3 \pm 0.3)\text{ cm}$.

#### Example 3 (Intermediate: Percentage Error in a Cube's Density)
If the percentage error in measuring a cube's mass is $2\%$ and its side length is $3\%$, find the maximum percentage error in its density.
- **Solution:**
  Density $\rho = \dfrac{m}{L^3}$. Using the master power rule:
  $$\frac{\Delta\rho}{\rho}\times 100\% = \frac{\Delta m}{m}\times 100\% + 3\left(\frac{\Delta L}{L}\times 100\%\right) = 2\% + 3(3\%) = 11\%$$

#### Example 4 (Intermediate: Large Change — Exact Percentage Change Method)
The length of a metallic wire increases by $20\%$ and its cross-sectional area reduces by $4\%$. Find the exact percentage change in resistance $R = \rho l / A$.
- **Solution:**
  Because $20\%$ is too large for differential approximation, compute directly:
  $$R_{\text{new}} = \frac{\rho (1.20 l)}{0.96 A} = 1.25\,\frac{\rho l}{A} = 1.25 R$$
  Percentage increase $= \dfrac{1.25R - R}{R}\times 100\% = \mathbf{25\%}$.

#### Example 5 (JEE Main Level: Error in Simple Pendulum $g$ & Exponential Decay)
In a simple pendulum ($T = 2\pi\sqrt{l/g}$), length $l$ is known to $1\%$ and time period $T$ is known to $2\%$. Find the maximum percentage error in $g$. Also, if $T$ increases by $0.1\%$ due to length expansion, how many seconds does a clock lose per day?
- **Solution:**
  1. Solve for $g$: $g = \dfrac{4\pi^2 l}{T^2}$.
     $$\%\text{ error in } g = \%\Delta l + 2(\%\Delta T) = 1\% + 2(2\%) = \mathbf{5\%}$$
  2. One day $= 24 \times 3600 = 86400\text{ s}$.
     If $T$ increases by $0.1\%$, the clock loses $\Delta t = \dfrac{0.1}{100} \times 86400 = \mathbf{86.4\text{ s}}$ per day! (Note: if *length* $l$ increases by $0.1\%$, then $T$ increases by $\frac{1}{2}(0.1\%) = 0.05\%$, losing $43.2\text{ s}$/day.)

### Try These (Topic 1.3)

1. **[Conceptual]** Two resistors $R_1 = (100 \pm 3)\,\Omega$ and $R_2 = (200 \pm 4)\,\Omega$ are connected in series. The equivalent resistance is:
   a) $(300 \pm 1)\,\Omega$
   b) $(300 \pm 5)\,\Omega$
   c) $(300 \pm 7)\,\Omega$
   d) $(300 \pm 12)\,\Omega$

2. **[Conceptual]** If $Z = A - B$, where $\Delta A$ and $\Delta B$ are absolute errors in $A$ and $B$, the maximum absolute error in $Z$ is:
   a) $\Delta A - \Delta B$
   b) $\lvert \Delta A - \Delta B \rvert$
   c) $\Delta A + \Delta B$
   d) $\sqrt{(\Delta A)^2 - (\Delta B)^2}$

3. **[Conceptual]** The error in measuring the radius of a sphere is $2\%$. The maximum percentage error in its volume is:
   a) $2\%$
   b) $4\%$
   c) $6\%$
   d) $8\%$

4. **[Conceptual]** If the percentage error in momentum is $1\%$ and in mass is $2\%$, the maximum percentage error in kinetic energy $K = \dfrac{p^2}{2m}$ is:
   a) $0\%$
   b) $3\%$
   c) $4\%$
   d) $5\%$

5. **[Conceptual]** Systematic errors can be minimized by:
   a) taking only one reading
   b) improving experimental technique and calibrating instruments
   c) ignoring the units
   d) rounding to fewer digits

6. **[Conceptual]** A pendulum clock's length increases by $0.1\%$. The time lost by the clock in one day ($86400\text{ s}$) is:
   a) $86.4\text{ s}$
   b) $43.2\text{ s}$
   c) $8.64\text{ s}$
   d) $4.32\text{ s}$

7. **[Conceptual]** Repeating an identical measurement $n$ times and taking the arithmetic mean reduces the random error (per standard NCERT convention) to:
   a) $n$ times larger
   b) $\dfrac{1}{n}$ of the original
   c) $n^2$ times larger
   d) unchanged

8. **[Conceptual]** Two lengths are measured as $l_1 = (5.0 \pm 0.1)\text{ m}$ and $l_2 = (3.0 \pm 0.1)\text{ m}$. The percentage error in $l_1 - l_2$ is:
   a) $0\%$
   b) $2\%$
   c) $5\%$
   d) $10\%$

9. **[Conceptual]** For $Z = \dfrac{A^3 B^{1/2}}{C D^2}$, which measured quantity contributes the most to percentage error if all four have equal percentage errors?
   a) $A$
   b) $B$
   c) $C$
   d) $D$

10. **[Conceptual]** When finding $g$ from a simple pendulum, if the stopwatch least count is $0.1\text{ s}$, measuring the time of $100$ oscillations instead of $10$ oscillations reduces the relative error in time period $T$ by a factor of:
    a) $2$
    b) $5$
    c) $10$
    d) $100$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Four persons measure the length of a rod as $20.00\text{ cm}$, $19.75\text{ cm}$, $17.01\text{ cm}$, and $18.25\text{ cm}$. The relative error in the measurement of the average length of the rod is:
    a) $0.08$
    b) $0.06$
    c) $0.18$
    d) $0.24$

12. **[JEE Main 2026 Jan — 21 Jan Shift 1]** In an experiment, two spring constants were measured as $k_1 = (10 \pm 0.2)\text{ N/m}$ and $k_2 = (20 \pm 0.3)\text{ N/m}$. If these springs are connected in parallel, the percentage error in equivalent spring constant is:
    a) $1.33\%$
    b) $1.67\%$
    c) $2.67\%$
    d) $2.33\%$

13. **[JEE Main 2025 Apr]** A physical quantity $C$ is related to four other quantities $p, q, r$, and $s$ as $C = \dfrac{pq^2}{r^3\sqrt{s}}$. The percentage errors in $p, q, r$, and $s$ are $1\%, 2\%, 3\%$, and $2\%$ respectively. The percentage error in $C$ is:
    a) $12\%$
    b) $14\%$
    c) $15\%$
    d) $16\%$

14. **[JEE Main 2024 Jan — 29 Jan Shift 1]** The resistance $R = \dfrac{V}{I}$, where $V = (200 \pm 5)\text{ V}$ and $I = (20 \pm 0.2)\text{ A}$. The percentage error in the measurement of $R$ is:
    a) $3.5\%$
    b) $7\%$
    c) $3\%$
    d) $5.5\%$

15. **[JEE Main 2023 Apr — 06 Apr Shift 1]** Two resistances are given as $R_1 = (10 \pm 0.5)\,\Omega$ and $R_2 = (15 \pm 0.5)\,\Omega$. The percentage error in the measurement of equivalent resistance when they are connected in parallel is:
    a) $6.33\%$
    b) $2.33\%$
    c) $5.33\%$
    d) $4.33\%$

### Answer Key (Topic 1.3)
1. c
2. c
3. c
4. c
5. b
6. b
7. b
8. d
9. a
10. c
11. b
12. b
13. c
14. a
15. d

### Step-by-Step Solutions (Topic 1.3)
1. **c:** Series combination adds: $R = R_1 + R_2 = 300\,\Omega$, and absolute errors add: $\Delta R = 3 + 4 = 7\,\Omega$.
2. **c:** Maximum errors always add, even during subtraction: $\Delta Z = \Delta A + \Delta B$.
3. **c:** $V = \frac{4}{3}\pi r^3 \implies \%\Delta V = 3(\%\Delta r) = 3(2\%) = 6\%$.
4. **c:** $K = \dfrac{p^2}{2m} \implies \%\Delta K = 2(\%\Delta p) + \%\Delta m = 2(1\%) + 2\% = 4\%$.
5. **b:** Systematic errors are directional biases; calibrating equipment and improving technique removes them.
6. **b:** $T \propto l^{1/2} \implies \dfrac{\Delta T}{T} = \dfrac{1}{2}\dfrac{\Delta l}{l} = 0.05\%$. Time lost per day $= \dfrac{0.05}{100} \times 86400 = 43.2\text{ s}$.
7. **b:** Per the Class 11 NCERT textbook rule, repeating observations $n$ times reduces random error by a factor of $1/n$.
8. **d:** $l_1 - l_2 = 2.0\text{ m}$ and $\Delta(l_1 - l_2) = 0.1 + 0.1 = 0.2\text{ m}$. Percentage error $= \dfrac{0.2}{2.0}\times 100\% = 10\%$.
9. **a:** $A$ has the largest magnitude exponent ($3$), so it contributes $3\times$ the percentage error.
10. **c:** $\Delta T / T = \Delta t / t$. Measuring $100$ oscillations makes $t$ $10$ times larger with the same stopwatch least count $\Delta t$, cutting relative error by a factor of $10$.
11. **b:** Compute the mean length:
    $$\bar{l} = \frac{20.00 + 19.75 + 17.01 + 18.25}{4} = \frac{75.01}{4} = 18.7525\text{ cm}$$
    Absolute errors: $1.2475,\ 0.9975,\ 1.7425,\ 0.5025\text{ cm}$.
    Mean absolute error $= \dfrac{4.49}{4} = 1.1225\text{ cm}$.
    Relative error $= \dfrac{1.1225}{18.7525} \approx 0.05986 \approx 0.06$.
12. **b:** In parallel, $k_{\text{eq}} = k_1 + k_2 = 10 + 20 = 30\text{ N/m}$.
    Absolute errors add: $\Delta k_{\text{eq}} = 0.2 + 0.3 = 0.5\text{ N/m}$.
    Percentage error $= \dfrac{0.5}{30} \times 100\% = 1.67\%$.
13. **c:** Using the master power rule on $C = p^1 q^2 r^{-3} s^{-1/2}$:
    $$\%\Delta C = 1(1\%) + 2(2\%) + 3(3\%) + \frac{1}{2}(2\%) = 1 + 4 + 9 + 1 = 15\%$$
14. **a:** $R = \dfrac{V}{I} \implies \%\Delta R = \dfrac{5}{200}\times 100\% + \dfrac{0.2}{20}\times 100\% = 2.5\% + 1.0\% = 3.5\%$.
15. **d:** Equivalent resistance: $R = \dfrac{10 \times 15}{10 + 15} = 6\,\Omega$.
    Differentiate $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$:
    $$\Delta R = R^2\left(\frac{\Delta R_1}{R_1^2} + \frac{\Delta R_2}{R_2^2}\right) = 36\left(\frac{0.5}{100} + \frac{0.5}{225}\right) = 0.18 + 0.08 = 0.26\,\Omega$$
    Percentage error $= \dfrac{0.26}{6}\times 100\% = 4.33\%$.


---

## Topic 1.4: Dimensions of Physical Quantities and Dimensional Formulas

### Full Detailed Explanation

#### Everyday Intuition
Think of ingredients inside a recipe. Both *speed* in kilometres per hour ($\text{km/h}$) and speed in metres per second ($\text{m/s}$) are made from the exact same physical ingredients: **Length divided by Time** ($L^1 T^{-1}$). Even if an alien planet invented "zlogs" for length and "blips" for time, speed would *still* be Length divided by Time! The **dimensions** of a physical quantity are simply the *powers* to which the fundamental base quantities ($M, L, T, A, K, \text{mol}, \text{cd}$) must be raised to build that quantity—completely independent of the unit system used!

#### Step-by-Step Concept Mechanism
We denote the 7 fundamental dimensions using square brackets: Mass $[M]$, Length $[L]$, Time $[T]$, Electric Current $[A]$ (sometimes $[I]$), Temperature $[K]$ (or $[\Theta]$), Amount of Substance $[\text{mol}]$, and Luminous Intensity $[\text{cd}]$.

1. **How to Build Any Dimensional Formula from Class 10 Formulas:**
   Never try to memorize 50 formulas blindly! Derive every single one in 3 seconds from the **6 "Master Building Blocks"**:
   - Area $[A] = [L^2]$, Volume $[V] = [L^3]$, Density $[\rho] = [ML^{-3}]$
   - Velocity $[v] = \dfrac{[L]}{[T]} = [LT^{-1}]$, Acceleration $[a] = \dfrac{[v]}{[T]} = [LT^{-2}]$
   - Force $[F] = m \cdot a = [MLT^{-2}]$ (MEMORIZE THIS!)
   - Work / Energy / Torque $[W] = F \cdot d = [ML^2T^{-2}]$ (MEMORIZE THIS!)
   - Power $[P] = \dfrac{W}{t} = [ML^2T^{-3}]$
   - Charge $[Q] = I \cdot t = [AT]$ (from Class 10 $I = Q/t$!)
2. **Fast Bridge to Thermal Quantities:**
   - Heat energy $[Q] = [ML^2T^{-2}]$
   - Specific heat $s = Q/(m\Delta T) \implies [s] = [L^2T^{-2}K^{-1}]$
   - Latent heat $L = Q/m \implies [L] = [L^2T^{-2}]$
   - Boltzmann constant $k_B$ (from $E = k_B T$): $[k_B] = [ML^2T^{-2}K^{-1}]$
   - Universal gas constant $R = PV/(nT)$: $[R] = [ML^2T^{-2}\text{mol}^{-1}K^{-1}]$
   - Thermal conductivity $K = \dfrac{(Q/t)\,l}{A\,\Delta T}$: $[K] = [MLT^{-3}K^{-1}]$
3. **Fast Bridge to Electricity & Magnetism (using $[Q] = [AT]$):**
   - Potential / Voltage / EMF $V = W/Q$: $[V] = [ML^2T^{-3}A^{-1}]$
   - Resistance / Reactance / Impedance $R = V/I$: $[R] = [ML^2T^{-3}A^{-2}]$
   - Capacitance $C = Q/V$ (or $U = Q^2/(2C)$): $[C] = [M^{-1}L^{-2}T^4A^2]$
   - Magnetic field $B$ (from $F = qvB$): $[B] = \dfrac{[MLT^{-2}]}{[AT][LT^{-1}]} = [MT^{-2}A^{-1}]$
   - Magnetic flux $\Phi_B = BA$: $[\Phi_B] = [ML^2T^{-2}A^{-1}]$
   - Self-inductance $L$ (from $\mathcal{E} = L\,dI/dt$): $[L] = [ML^2T^{-2}A^{-2}]$
   - Vacuum permittivity $\epsilon_0$ (from Coulomb's law $F = \frac{q_1 q_2}{4\pi\epsilon_0 r^2}$): $[\epsilon_0] = [M^{-1}L^{-3}T^4A^2]$
   - Vacuum permeability $\mu_0$ (from $B = \frac{\mu_0 I}{2\pi r}$): $[\mu_0] = [MLT^{-2}A^{-2}]$
4. **Famous Same-Dimension Pairs (JEE Main Favorites!):**
   - **Work, Energy, Torque ($\vec{r}\times\vec{F}$), Moment of force, Torsional constant ($C = \tau/\theta$):** all $[ML^2T^{-2}]$.
   - **Pressure, Stress, Young's/Bulk/Shear Modulus, Energy density ($u = \frac{1}{2}\epsilon_0 E^2 = \frac{B^2}{2\mu_0}$):** all $[ML^{-1}T^{-2}]$.
   - **Linear momentum, Impulse ($F\Delta t$):** both $[MLT^{-1}]$.
   - **Angular momentum ($mvr$), Planck's constant ($h = E/f$), Angular impulse ($\tau\Delta t$):** all $[ML^2T^{-1}]$.
   - **Surface tension ($F/l$), Spring constant ($k = F/x$), Surface energy per unit area:** all $[MT^{-2}]$.
   - **Frequency, Angular speed ($\omega$), Velocity gradient ($dv/dx$), Decay constant ($\lambda$):** all $[T^{-1}]$.
   - **Gravitational field ($g = F/m$), Acceleration:** both $[LT^{-2}]$.
   - **Latent heat, Gravitational potential ($GM/r$), $v^2$:** all $[L^2T^{-2}]$.
   - **$\sqrt{\mu_0/\epsilon_0}$ and $R$ (resistance):** both $[ML^2T^{-3}A^{-2}]$ (impedance of free space $\approx 377\,\Omega$!).
   - **Time constants $RC$, $L/R$, $\sqrt{LC}$:** all $[T]$.
5. **Dimensionless Quantities (all $[M^0L^0T^0]$):** Pure numbers ($2, \pi$), trigonometric/log/exponential functions and their arguments, angle, solid angle, strain, refractive index, Poisson's ratio, relative density, $\mu_r$, $\epsilon_r$, power factor, quality factor, Reynolds number.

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

#### Formulas, Symbols & Conditions
- Force: $[F] = [MLT^{-2}]$; Momentum / Impulse: $[p] = [MLT^{-1}]$.
- Energy / Work / Torque: $[ML^2T^{-2}]$; Power: $[ML^2T^{-3}]$.
- Pressure / Stress / Modulus / Energy density: $[ML^{-1}T^{-2}]$.
- Coefficient of viscosity: $[\eta] = [ML^{-1}T^{-1}]$ (from $F = \eta A \frac{dv}{dx}$ or $6\pi\eta rv$).
- Surface tension / Spring constant: $[MT^{-2}]$ (from $F/l$ or $F/x$).
- Moment of inertia: $[I] = [ML^2]$ (from $mr^2$).
- Angular momentum / Planck's constant: $[ML^2T^{-1}]$.
- Gravitational constant: $[G] = [M^{-1}L^3T^{-2}]$ (from $Fr^2/m^2$).
- Resistance / Inductive reactance: $[R] = [ML^2T^{-3}A^{-2}]$.
- Magnetic field $[B] = [MT^{-2}A^{-1}]$; Magnetic flux $[\Phi_B] = [ML^2T^{-2}A^{-1}]$; Inductance $[L] = [ML^2T^{-2}A^{-2}]$; Permeability $[\mu_0] = [MLT^{-2}A^{-2}]$.

#### Common Mistakes & Traps
- **Equating Surface Tension with Impulse:** Surface tension is $F/L = [MT^{-2}]$, whereas impulse is $F\cdot t = [MLT^{-1}]$ — completely different!
- **Confusing Bohr's condition $L = \frac{nh}{2\pi}$ with $L = nh$:** Planck's constant $h$ and angular momentum $L$ DO have the same dimensions, yet in Bohr's model $L$ is an integral multiple of $h/(2\pi)$, NOT $h$!
- **Forgetting $\text{mol}^{-1}$ in Universal Gas Constant $R$:** $PV = nRT$ gives $[R] = [ML^2T^{-2}\text{mol}^{-1}K^{-1}]$ (whereas Boltzmann constant $k_B$ has no $\text{mol}^{-1}$!).
- **Confusing Pressure with Pressure Gradient:** Pressure gradient means $dP/dx$, so divide by $[L]$ to get $[ML^{-2}T^{-2}]$.
- **Forgetting the difference between Surface Energy and Surface Tension:** Total surface energy $= [ML^2T^{-2}]$ (joules); surface tension = surface energy *per unit area* $= [MT^{-2}]$ ($\text{J m}^{-2}$).

#### JEE Main Speed Shortcuts
- **Match-the-column elimination:** In a 4-item Match List I–II question, match the easiest 1–2 items first (like `Spring constant = MT^-2` or `Moment of inertia = ML^2`) — usually eliminates 3 options in 10 seconds!
- **Energy density trick:** Whenever you see $\epsilon_0 E^2$, $B^2/\mu_0$, or $P$ (pressure), think **Energy/Volume** $= [ML^{-1}T^{-2}]$ instantly—zero need to multiply out $A$ and $T$!
- **Use $F = qvB$ for every magnetic quantity:** $[B] = [F]/(qv)$, $[\Phi] = [B]L^2$, $[L] = [\Phi]/I$, $[\mu_0] = [B]L/I$ — fast chain with zero memory glitches!

### Solved Examples (Topic 1.4)

#### Example 1 (Basic: Dimensions of Acceleration, Force, and Energy)
Derive the dimensional formulas of velocity, acceleration, force, and kinetic energy from scratch.
- **Solution:**
  - $[v] = \dfrac{\text{distance}}{\text{time}} = [LT^{-1}]$.
  - $[a] = \dfrac{\text{velocity}}{\text{time}} = [LT^{-2}]$.
  - $[F] = [m][a] = [M][LT^{-2}] = [MLT^{-2}]$.
  - $[K] = [\frac{1}{2}mv^2] = [M][LT^{-1}]^2 = [ML^2T^{-2}]$.

#### Example 2 (Basic: Coefficient of Viscosity $\eta$)
Using Stokes' law $F = 6\pi\eta r v$, find the dimensional formula and SI unit of coefficient of viscosity $\eta$.
- **Solution:**
  Solve for $\eta$: $\eta = \dfrac{F}{6\pi r v}$. (Drop dimensionless $6\pi$.)
  $$[\eta] = \frac{[MLT^{-2}]}{[L][LT^{-1}]} = [ML^{-1}T^{-1}]$$
  SI unit: $\text{kg m}^{-1}\text{s}^{-1}$ (also $\text{Pa}\cdot\text{s}$ or $\text{N s m}^{-2}$).

#### Example 3 (Intermediate: Universal Gravitational Constant $G$)
Find the dimensions of $G$ and check the dimensions of $\dfrac{GM}{r}$.
- **Solution:**
  From $F = \dfrac{Gm_1 m_2}{r^2}$:
  $$[G] = \frac{[MLT^{-2}][L^2]}{[M^2]} = [M^{-1}L^3T^{-2}]$$
  Then $\left[\dfrac{GM}{r}\right] = \dfrac{[M^{-1}L^3T^{-2}][M]}{[L]} = [L^2T^{-2}] = [v^2]$ (which is why escape speed is $\sqrt{2GM/R}$!).

#### Example 4 (Intermediate: Thermal Conductivity $K$ and Boltzmann Constant $k_B$)
Find the dimensional formulas of $K$ (from $\dfrac{Q}{t} = \dfrac{KA\,\Delta T}{L}$) and $k_B$ (from $E = \frac{3}{2}k_B T$).
- **Solution:**
  - $[K] = \dfrac{[Q/t][L]}{[A][\Delta T]} = \dfrac{[ML^2T^{-3}][L]}{[L^2][K]} = [MLT^{-3}K^{-1}]$.
  - $[k_B] = \dfrac{[E]}{[T]} = [ML^2T^{-2}K^{-1}]$.

#### Example 5 (JEE Main Level: Electrical Resistance, Capacitance, and Self-Inductance)
Derive the dimensional formulas of $R$, $C$, and $L$ in terms of $M, L, T, A$, and prove $[RC] = [L/R] = [T]$.
- **Solution:**
  - From $P = I^2 R \implies [R] = \dfrac{[ML^2T^{-3}]}{[A^2]} = [ML^2T^{-3}A^{-2}]$.
  - From $U = \dfrac{Q^2}{2C} \implies [C] = \dfrac{[A^2T^2]}{[ML^2T^{-2}]} = [M^{-1}L^{-2}T^4A^2]$.
  - From $U = \dfrac{1}{2}LI^2 \implies [L] = \dfrac{[ML^2T^{-2}]}{[A^2]} = [ML^2T^{-2}A^{-2}]$.
  Check time constants:
  - $[RC] = [ML^2T^{-3}A^{-2}][M^{-1}L^{-2}T^4A^2] = [T]$.
  - $[L/R] = \dfrac{[ML^2T^{-2}A^{-2}]}{[ML^2T^{-3}A^{-2}]} = [T]$. Both equal time!

### Try These (Topic 1.4)

1. **[Conceptual]** The dimensional formula of impulse is:
   a) $[MLT^{-2}]$
   b) $[MLT^{-1}]$
   c) $[ML^2T^{-2}]$
   d) $[MT^{-2}]$

2. **[Conceptual]** Which pair of physical quantities has identical dimensions?
   a) Work and power
   b) Force and impulse
   c) Torque and energy
   d) Pressure and surface tension

3. **[Conceptual]** The dimensional formula of pressure gradient $\left(\dfrac{dP}{dx}\right)$ is:
   a) $[ML^{-1}T^{-2}]$
   b) $[ML^{-2}T^{-2}]$
   c) $[ML^{-3}T^{-2}]$
   d) $[ML^{-1}T^{-1}]$

4. **[Conceptual]** The dimensional formula of gravitational potential is:
   a) $[ML^2T^{-2}]$
   b) $[M^0L^2T^{-2}]$
   c) $[M^{-1}L^3T^{-2}]$
   d) $[M^0LT^{-2}]$

5. **[Conceptual]** The dimensional formula of the time constant $RC$ is:
   a) $[T^{-1}]$
   b) $[T]$
   c) $[T^2]$
   d) $[M^0L^0T^0]$

6. **[Conceptual]** Which of the following has dimensions $[M^0L^0T^{-1}]$?
   a) Angular momentum
   b) Velocity gradient
   c) Surface tension
   d) Moment of inertia

7. **[Conceptual]** The dimensional formula of latent heat ($L = Q/m$) is:
   a) $[ML^2T^{-2}]$
   b) $[M^0L^2T^{-2}]$
   c) $[M^0L^2T^{-2}K^{-1}]$
   d) $[MLT^{-2}]$

8. **[Conceptual]** The dimensional formula of electric potential (voltage) is:
   a) $[ML^2T^{-3}A^{-1}]$
   b) $[ML^2T^{-3}A^{-2}]$
   c) $[MLT^{-3}A^{-1}]$
   d) $[ML^2T^{-2}A^{-1}]$

9. **[Conceptual]** Compressibility is the reciprocal of bulk modulus. Its dimensional formula is:
   a) $[ML^{-1}T^{-2}]$
   b) $[M^{-1}LT^2]$
   c) $[M^{-1}L^{-1}T^2]$
   d) $[MLT^{-2}]$

10. **[Conceptual]** Intensity of a wave (energy per unit area per unit time) has dimensions:
    a) $[ML^0T^{-3}]$
    b) $[ML^{-1}T^{-2}]$
    c) $[ML^2T^{-3}]$
    d) $[MT^{-2}]$

11. **[JEE Main 2024 Apr — 06 Apr Shift 1]** Match each mechanical or magnetic quantity in List-I with its dimension in List-II:
    List-I: (A) Torque, (B) Magnetic field, (C) Magnetic moment, (D) Permeability of free space.
    List-II: (I) $[M^1L^1T^{-2}A^{-2}]$, (II) $[L^2A^1]$, (III) $[M^1T^{-2}A^{-1}]$, (IV) $[M^1L^2T^{-2}]$.
    Choose the correct option:
    a) A-III, B-I, C-II, D-IV
    b) A-IV, B-II, C-III, D-I
    c) A-IV, B-III, C-II, D-I
    d) A-I, B-III, C-II, D-IV

12. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Match each physical constant or reactance in List-I with its dimensional formula in List-II:
    List-I: (A) Spring constant, (B) Thermal conductivity, (C) Boltzmann constant, (D) Inductive reactance.
    List-II: (I) $[ML^2T^{-2}K^{-1}]$, (II) $[ML^0T^{-2}]$, (III) $[ML^2T^{-3}A^{-2}]$, (IV) $[MLT^{-3}K^{-1}]$.
    Choose the correct option:
    a) A-II, B-IV, C-I, D-III
    b) A-I, B-IV, C-II, D-III
    c) A-II, B-I, C-IV, D-III
    d) A-III, B-II, C-IV, D-I

13. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Match each electromagnetic quantity in List-I with its dimensional formula in List-II:
    List-I: (A) Magnetic induction, (B) Magnetic flux, (C) Magnetic permeability, (D) Self inductance.
    List-II: (I) $[MLT^{-2}A^{-2}]$, (II) $[ML^2T^{-2}A^{-2}]$, (III) $[ML^0T^{-2}A^{-1}]$, (IV) $[ML^2T^{-2}A^{-1}]$.
    Choose the correct option:
    a) A-III, B-IV, C-II, D-I
    b) A-III, B-IV, C-I, D-II
    c) A-IV, B-III, C-I, D-II
    d) A-I, B-III, C-IV, D-II

14. **[JEE Main 2025 Jan]** The pair of physical quantities NOT having the same dimensions is:
    a) Pressure and Young's modulus
    b) Surface tension and impulse
    c) Torque and energy
    d) Angular momentum and Planck's constant

15. **[JEE Main 2025 Apr]** Statement (I): The dimensions of Planck's constant and angular momentum are the same.
    Statement (II): In Bohr's model, electrons revolve around the nucleus only in those orbits for which angular momentum is an integral multiple of Planck's constant.
    Choose the most appropriate answer:
    a) Both Statement I and Statement II are correct
    b) Statement I is incorrect but Statement II is correct
    c) Statement I is correct but Statement II is incorrect
    d) Both Statement I and Statement II are incorrect

### Answer Key (Topic 1.4)
1. b
2. c
3. b
4. b
5. b
6. b
7. b
8. a
9. b
10. a
11. c
12. a
13. b
14. b
15. c

### Step-by-Step Solutions (Topic 1.4)
1. **b:** Impulse $= F \cdot \Delta t = [MLT^{-2}][T] = [MLT^{-1}]$.
2. **c:** Torque $= rF\sin\theta = [ML^2T^{-2}]$, same as energy/work.
3. **b:** $[dP/dx] = [ML^{-1}T^{-2}]/[L] = [ML^{-2}T^{-2}]$.
4. **b:** Gravitational potential $= \text{Work}/\text{Mass} = [ML^2T^{-2}]/[M] = [M^0L^2T^{-2}]$.
5. **b:** $RC$ is the capacitive time constant, so $[RC] = [T]$.
6. **b:** Velocity gradient $= \dfrac{dv}{dx} = \dfrac{[LT^{-1}]}{[L]} = [T^{-1}]$.
7. **b:** Latent heat $= \dfrac{Q}{m} = \dfrac{[ML^2T^{-2}]}{[M]} = [M^0L^2T^{-2}]$.
8. **a:** $V = \dfrac{W}{q} = \dfrac{[ML^2T^{-2}]}{[AT]} = [ML^2T^{-3}A^{-1}]$.
9. **b:** Bulk modulus has pressure dimensions $[ML^{-1}T^{-2}]$, so its reciprocal has dimensions $[M^{-1}LT^2]$.
10. **a:** Intensity $= \dfrac{\text{Power}}{\text{Area}} = \dfrac{[ML^2T^{-3}]}{[L^2]} = [ML^0T^{-3}]$.
11. **c:**
    - (A) Torque $[\vec{r}\times\vec{F}] = [M^1L^2T^{-2}]$ (IV).
    - (B) Magnetic field $[B] = [F]/(qv) = [M^1T^{-2}A^{-1}]$ (III).
    - (C) Magnetic moment $[M] = [IA] = [L^2A^1]$ (II).
    - (D) Permeability $[\mu_0] = [B]r/I = [M^1L^1T^{-2}A^{-2}]$ (I).
    Hence A-IV, B-III, C-II, D-I.
12. **a:**
    - (A) Spring constant $k = F/x \to [ML^0T^{-2}]$ (II).
    - (B) Thermal conductivity $K = (Q/t)l/(A\Delta T) \to [MLT^{-3}K^{-1}]$ (IV).
    - (C) Boltzmann constant $k_B = E/T \to [ML^2T^{-2}K^{-1}]$ (I).
    - (D) Inductive reactance $X_L$ has same dimensions as resistance $\to [ML^2T^{-3}A^{-2}]$ (III).
    Hence A-II, B-IV, C-I, D-III.
13. **b:**
    - (A) Magnetic induction $[B] = [ML^0T^{-2}A^{-1}]$ (III).
    - (B) Magnetic flux $[\Phi] = [BA] = [ML^2T^{-2}A^{-1}]$ (IV).
    - (C) Magnetic permeability $[\mu_0] = [MLT^{-2}A^{-2}]$ (I).
    - (D) Self inductance $[L] = [\Phi/I] = [ML^2T^{-2}A^{-2}]$ (II).
    Hence A-III, B-IV, C-I, D-II.
14. **b:** Pressure & Young's modulus are both $[ML^{-1}T^{-2}]$; torque & energy are both $[ML^2T^{-2}]$; angular momentum & Planck's constant are both $[ML^2T^{-1}]$. Surface tension is $[MT^{-2}]$, while impulse is $[MLT^{-1}]$ — NOT the same!
15. **c:** Both $[h] = [E/f] = [ML^2T^{-1}]$ and $[L] = [mvr] = [ML^2T^{-1}]$ match, so Statement I is correct. However, Bohr's quantization condition is $L = \dfrac{nh}{2\pi}$ (integral multiple of $h/2\pi$, NOT $h$), so Statement II is incorrect.

---

## Topic 1.5: Principle of Homogeneity, Dimensional Analysis & Its Applications

### Full Detailed Explanation

#### Everyday Intuition
Can you add **$5\text{ kg}$ of apples + $3\text{ metres}$ of rope**? Obviously not! That makes zero sense. In physics, the exact same common-sense rule is called the **Principle of Homogeneity**: you can *only* add, subtract, or equate terms that have the **exact same dimensions**! This one rule is like a superhero superpower during exams: it lets you catch wrong options in seconds, find the units of mystery constants like $a$ and $b$ in gas equations, convert units cleanly, and even guess the exact formula of a physical law up to a pure constant!

#### Step-by-Step Concept Mechanism
1. **Principle of Homogeneity:** In any valid equation $X = Y + Z - W$:
   $$[X] = [Y] = [Z] = [W]$$
   Also, the **input argument** of $\sin(\theta)$, $\cos(\theta)$, $\tan(\theta)$, $e^x$, $\ln(x)$, and the *outputs* of $\sin, \cos, e^x, \ln$ are ALL **dimensionless** $[M^0L^0T^0]$!
2. **Application 1 — Converting Units Between Systems:**
   If $[Q] = [M^a L^b T^c]$, then $n_1 [M_1^a L_1^b T_1^c] = n_2 [M_2^a L_2^b T_2^c]$:
   $$n_2 = n_1 \left(\frac{M_1}{M_2}\right)^a \left(\frac{L_1}{L_2}\right)^b \left(\frac{T_1}{T_2}\right)^c$$
3. **Application 2 — Checking Dimensional Consistency:**
   Check whether $[\text{LHS}] = [\text{RHS}]$.
   - If $[\text{LHS}] \neq [\text{RHS}]$, the equation is **definitely WRONG**.
   - If $[\text{LHS}] = [\text{RHS}]$, the equation is *dimensionally consistent*, though it might still have a wrong dimensionless number (like $\frac{1}{2}$ vs $\frac{1}{3}$)!
4. **Application 3 — Deriving a Relationship Between Physical Quantities:**
   Suppose quantity $Q$ depends on $A, B, C$. Assume $Q = k\,A^a B^b C^c$ ($k$ dimensionless). Write dimensions of both sides, equate exponents of $M$, $L$, and $T$ to solve a tiny linear system for $(a, b, c)$.
   **Same idea works for changing fundamental quantities!** E.g., express density in terms of Force ($F$), Velocity ($V$), and Time ($T$): set $[ML^{-3}] = [F]^x [V]^y [T]^z$ and solve for $x, y, z$.
5. **Limitations of Dimensional Analysis (often asked as Assertion/Statement MCQs!):**
   - Cannot find the value of dimensionless constants ($2\pi$, $\frac{1}{2}$, $k$).
   - Cannot derive equations containing **sum/difference of terms** (like $s = ut + \frac{1}{2}at^2$).
   - Cannot derive formulas containing **trigonometric, exponential, or logarithmic functions**.
   - Cannot uniquely determine exponents if **more than 3** independent variables involve only $M, L, T$ (only $3$ equations for $4+$ unknowns!).
   - Cannot distinguish between two different physical quantities sharing the same dimensions (e.g., torque vs energy).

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

#### Formulas, Symbols & Conditions
- **Homogeneity:** $X = Y \pm Z \implies [X] = [Y] = [Z]$.
- **van der Waals gas constants:** In $\left(P + \dfrac{a}{V^2}\right)(V - b) = RT$:
  - $[a] = [PV^2] = [ML^5T^{-2}]$, $[b] = [V] = [L^3]$.
  - Handy ratios: $[a/b] = [PV] = [ML^2T^{-2}]$ (Energy!), $[a/b^2] = [P] = [ML^{-1}T^{-2}]$ (Pressure / Energy density!).
- **Unit conversion:** $n_2 = n_1 (M_1/M_2)^a (L_1/L_2)^b (T_1/T_2)^c$.
- **Power-law ansatz:** $Q = k A^a B^b C^c$ (works when $k$ is dimensionless and number of variables $\le$ number of independent base dimensions).

#### Common Mistakes & Traps
- **Equating $a$ to $P$ instead of $a/V^2$ to $P$:** In $P + a/V^2$, the *entire term* $a/V^2$ has pressure dimensions, so $[a] = [PV^2]$, NOT $[P]$.
- **Assuming dimensionally correct = physically exact:** $T = 7\sqrt{l/g}$ is dimensionally correct, yet physically wrong because the constant is $2\pi$, not $7$!
- **Forgetting to check ratio combinations even with 4 unknowns:** In $t = A\rho^a r^b \eta^c \sigma^d$, you have 4 unknowns and 3 equations ($M, L, T$), so you can't find $a$ and $d$ individually—yet you CAN find $a + d$, $b$, and $c$ uniquely!
- **Treating `sin(kt)` as having dimension `[T]`:** The argument `kt` is dimensionless, so $[k] = [T^{-1}]$, and $[\sin(kt)] = [1]$.

#### JEE Main Speed Shortcuts
- **Smart base-quantity substitution:** Instead of setting up 3 simultaneous equations for `[M], [L], [T]` in terms of `[F], [V], [T]`, write `[L] = [VT]` and `[M] = [F]/[a] = [FT/V]` directly, then plug straight into the target formula (e.g., density $M/L^3 = \frac{FTV^{-1}}{V^3T^3} = FV^{-4}T^{-2}$)!
- **Zero-dimension shortcut:** If one quantity (like density $\rho$) is the *only* variable containing Mass $[M]$ and the LHS has NO Mass, its exponent MUST be **$0$** instantly!

### Solved Examples (Topic 1.5)

#### Example 1 (Basic: Finding Constants in $v = at + bt^2$)
If velocity $v$ depends on time $t$ as $v = a + bt + ct^2$, find the dimensions and SI units of $a, b, c$.
- **Solution:**
  By homogeneity, each term equals $[v] = [LT^{-1}]$:
  - $[a] = [LT^{-1}]$ ($\text{m s}^{-1}$).
  - $[bt] = [LT^{-1}] \implies [b] = [LT^{-2}]$ ($\text{m s}^{-2}$, acceleration).
  - $[ct^2] = [LT^{-1}] \implies [c] = [LT^{-3}]$ ($\text{m s}^{-3}$, jerk).

#### Example 2 (Basic: Deriving Simple Pendulum Time Period)
Assume time period $T$ depends on length $l$, mass $m$, and gravity $g$: $T = k\,l^a m^b g^c$. Find $a, b, c$.
- **Solution:**
  $$[T^1] = [L]^a [M]^b [LT^{-2}]^c = M^b L^{a+c} T^{-2c}$$
  Equate powers:
  - $M$: $b = 0$ (independent of bob mass!).
  - $T$: $-2c = 1 \implies c = -\frac{1}{2}$.
  - $L$: $a + c = 0 \implies a = +\frac{1}{2}$.
  Thus $T = k\sqrt{\dfrac{l}{g}}$ (experiment gives $k = 2\pi$).

#### Example 3 (Intermediate: Checking Wave Equation & Constants)
In $y = A\sin(\omega t - kx)$, where $y$ and $x$ are lengths and $t$ is time, find $[A], [\omega], [k]$, and $[\omega/k]$.
- **Solution:**
  Since $\sin(\cdot)$ is dimensionless, $[A] = [y] = [L]$.
  Arguments must be dimensionless:
  - $[\omega t] = [1] \implies [\omega] = [T^{-1}]$.
  - $[kx] = [1] \implies [k] = [L^{-1}]$.
  - $[\omega/k] = \dfrac{[T^{-1}]}{[L^{-1}]} = [LT^{-1}]$ (wave speed $v$!).

#### Example 4 (Intermediate: New Fundamental Units $E, V, T$)
If Energy ($E$), Velocity ($V$), and Time ($T$) are chosen as fundamental quantities, find the dimensional formula of surface tension ($S = F/L$).
- **Solution:**
  Notice $F = E/L$ and $L = VT$, so:
  $$[S] = \frac{[F]}{[L]} = \frac{[E]}{[L^2]} = \frac{[E]}{[V^2T^2]} = [EV^{-2}T^{-2}]$$
  No $3\times 3$ matrix needed!

#### Example 5 (JEE Main Level: Pressure-Volume Constants with $b/a$)
In the equation $\left(P + \dfrac{a}{V^2}\right)(V - b) = RT$, find the physical quantity having the same dimensions as $\dfrac{a}{b}$.
- **Solution:**
  By homogeneity:
  - $[b] = [V] = [L^3]$.
  - $[a/V^2] = [P] \implies [a] = [PV^2] = [ML^{-1}T^{-2}][L^6] = [ML^5T^{-2}]$.
  Divide:
  $$\left[\frac{a}{b}\right] = \frac{[ML^5T^{-2}]}{[L^3]} = [ML^2T^{-2}]$$
  This matches the dimensions of **energy / work / torque**!

### Try These (Topic 1.5)

1. **[Conceptual]** In $F = at + bt^2$ (where $F$ is force and $t$ is time), the dimensions of $a$ and $b$ are:
   a) $[MLT^{-3}]$ and $[MLT^{-4}]$
   b) $[MLT^{-1}]$ and $[MLT^{-2}]$
   c) $[MLT^{-2}]$ and $[MLT^{-3}]$
   d) $[ML^2T^{-3}]$ and $[ML^2T^{-4}]$

2. **[Conceptual]** In $x = A e^{-\alpha t}$, where $x$ is displacement and $t$ is time, the dimension of $\alpha$ is:
   a) $[T]$
   b) $[T^{-1}]$
   c) $[LT^{-1}]$
   d) dimensionless

3. **[Conceptual]** Which equation is dimensionally INCORRECT? (Symbols have usual meanings.)
   a) $v^2 - u^2 = 2as$
   b) $K = \frac{1}{2}mv^2$
   c) $P = \rho g h$
   d) $s = ut^2 + \frac{1}{2}at$

4. **[Conceptual]** If the units of mass, length, and time are each doubled, the unit of force becomes:
   a) doubled
   b) halved
   c) $4$ times
   d) unchanged

5. **[Conceptual]** Dimensional analysis CANNOT be used to:
   a) check dimensional consistency of a formula
   b) convert a physical quantity from SI to CGS
   c) find the dimensionless constant $2\pi$ in $T = 2\pi\sqrt{l/g}$
   d) find the dimensions of an unknown constant in an equation

6. **[Conceptual]** If $y = a\sin(bt - cx)$ represents a wave ($y, x$ in m, $t$ in s), then $\dfrac{b}{c}$ has the dimensions of:
   a) acceleration
   b) velocity
   c) frequency
   d) wavelength

7. **[Conceptual]** In $P = \dfrac{a - t^2}{bx}$ ($P$ pressure, $x$ distance, $t$ time), the dimensions of $\dfrac{a}{b}$ are:
   a) $[ML^0T^{-2}]$
   b) $[ML^{-1}T^{-2}]$
   c) $[M^{-1}L^0T^2]$
   d) $[M^0L^0T^0]$

8. **[Conceptual]** A physical quantity $X$ has dimensions $[ML^2T^{-2}]$. If length unit is halved while mass and time units stay unchanged, the numerical value of $X$ becomes:
   a) $4$ times
   b) $\frac{1}{4}$ times
   c) $2$ times
   d) $\frac{1}{2}$ times

9. **[Conceptual]** If force $F$, acceleration $a$, and time $T$ are chosen as fundamental quantities, the dimensions of energy are:
   a) $[FaT]$
   b) $[FaT^2]$
   c) $[Fa^2T]$
   d) $[F^2aT]$

10. **[Conceptual]** An equation is dimensionally correct. This means the equation is:
    a) guaranteed to be physically true
    b) definitely physically false
    c) possibly physically true (constants/signs still need verification)
    d) independent of units only in CGS

11. **[JEE Main 2026 Jan — 23 Jan Shift 2]** A ball of radius $r$ and density $\rho$ dropped through a viscous liquid of density $\sigma$ and viscosity $\eta$ attains terminal velocity at time $t = A\rho^a r^b \eta^c \sigma^d$, where $A$ is a dimensionless constant and $a, b, c, d$ are integers. The value of $\dfrac{b + c}{a + d}$ is:
    a) $0$
    b) $1$
    c) $2$
    d) $-1$

12. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Consider a modified Bernoulli equation:
    $$\left(P + \frac{A}{Bt^2}\right) + \rho g(h + Bt) + \frac{1}{2}\rho V^2 = \text{constant}$$
    If $t$ has the dimension of time, then the dimensions of $A$ and $B$ are respectively:
    a) $[ML^0T^{-2}]$ and $[M^0LT^{-2}]$
    b) $[ML^0T^{-2}]$ and $[M^0LT^{-1}]$
    c) $[ML^0T^{-1}]$ and $[M^0LT]$
    d) $[ML^0T^{-1}]$ and $[M^0LT^{-1}]$

13. **[JEE Main 2025 Apr]** The equation for a real gas is $\left(P + \dfrac{a}{V^2}\right)(V - b) = RT$, where $P, V, T, R$ are pressure, volume, temperature, and gas constant respectively. The dimension of $ab^{-2}$ is equivalent to that of:
    a) Planck's constant
    b) Compressibility
    c) Strain
    d) Energy density

14. **[JEE Main 2023 Apr — 11 Apr Shift 2]** If force ($F$), velocity ($V$), and time ($T$) are considered as fundamental physical quantities, then the dimensional formula of density will be:
    a) $[FV^4T^{-6}]$
    b) $[FV^{-4}T^{-2}]$
    c) $[F^2V^{-2}T^6]$
    d) $[FV^{-2}T^2]$

15. **[JEE Main 2023 Apr — 15 Apr Shift 1]** The speed of a wave produced in water is given by $v = \lambda^a g^b \rho^c$, where $\lambda, g$, and $\rho$ are wavelength, acceleration due to gravity, and density of water respectively. The values of $a, b$, and $c$ respectively are:
    a) $1, -1, 0$
    b) $\frac{1}{2}, 0, \frac{1}{2}$
    c) $1, 1, 0$
    d) $\frac{1}{2}, \frac{1}{2}, 0$

### Answer Key (Topic 1.5)
1. a
2. b
3. d
4. d
5. c
6. b
7. a
8. a
9. b
10. c
11. b
12. d
13. d
14. b
15. d

### Step-by-Step Solutions (Topic 1.5)
1. **a:** $[a] = [F/t] = [MLT^{-3}]$ and $[b] = [F/t^2] = [MLT^{-4}]$.
2. **b:** Exponent $-\alpha t$ must be dimensionless, so $[\alpha] = [T^{-1}]$.
3. **d:** $[ut^2] = [LT]$ and $[at] = [LT^{-1}]$, neither equals length $[L]$.
4. **d:** $[F] = [M^1L^1T^{-2}]$. Scaling gives $2^1 \cdot 2^1 \cdot 2^{-2} = 4/4 = 1$ (unchanged!).
5. **c:** Dimensionless constants like $2\pi$ cannot be determined by dimensional analysis.
6. **b:** $[b] = [T^{-1}]$ and $[c] = [L^{-1}]$, so $[b/c] = [LT^{-1}]$ (velocity).
7. **a:** From $a - t^2$, $[a] = [T^2]$. From $P = \frac{[T^2]}{[b][L]}$, $[b] = \dfrac{[T^2]}{[ML^{-1}T^{-2}][L]} = [M^{-1}T^4]$.
   Thus $[a/b] = \dfrac{[T^2]}{[M^{-1}T^4]} = [ML^0T^{-2}]$.
8. **a:** $n_2 = n_1 (L_1 / L_2)^2 = n_1 (2)^2 = 4n_1$.
9. **b:** Since $L = aT^2$ (as $[a] = [LT^{-2}]$), $[E] = [F][L] = [FaT^2]$.
10. **c:** Dimensional consistency is a *necessary* condition, not a *sufficient* one; numeric constants and signs still need physics checks.
11. **b:** Equate dimensions on $t = A\rho^a r^b \eta^c \sigma^d$:
    $$[T^1] = [ML^{-3}]^a [L]^b [ML^{-1}T^{-1}]^c [ML^{-3}]^d = M^{a+c+d} L^{-3a+b-c-3d} T^{-c}$$
    - From $T$: $-c = 1 \implies c = -1$.
    - From $M$: $a + c + d = 0 \implies a + d = -c = 1$.
    - From $L$: $-3(a + d) + b - c = 0 \implies -3(1) + b - (-1) = 0 \implies b = 2$.
    Therefore $\dfrac{b + c}{a + d} = \dfrac{2 + (-1)}{1} = 1$.
12. **d:** Every term in the equation has dimensions of pressure $[ML^{-1}T^{-2}]$:
    - In $(h + Bt)$, $[Bt] = [h] = [L] \implies [B] = [M^0LT^{-1}]$.
    - In $\dfrac{A}{Bt^2}$, $\left[\dfrac{A}{Bt^2}\right] = [ML^{-1}T^{-2}] \implies [A] = [ML^{-1}T^{-2}][LT^{-1}][T^2] = [ML^0T^{-1}]$.
13. **d:** From homogeneity, $[b] = [V] = [L^3]$ and $[a] = [PV^2]$.
    Therefore $[ab^{-2}] = \dfrac{[PV^2]}{[V^2]} = [P] = [ML^{-1}T^{-2}]$, which equals the dimension of **energy density** (energy per unit volume).
14. **b:** Use smart substitution: $[L] = [VT]$ and $[M] = [F]/[a] = [F]/[VT^{-1}] = [FV^{-1}T]$.
    $$\text{Density} = \frac{[M]}{[L^3]} = \frac{[FV^{-1}T]}{[V^3T^3]} = [FV^{-4}T^{-2}]$$
15. **d:** Equate dimensions on $v = \lambda^a g^b \rho^c$:
    $$[M^0LT^{-1}] = [L]^a [LT^{-2}]^b [ML^{-3}]^c = M^c L^{a+b-3c} T^{-2b}$$
    - From $M$: $c = 0$.
    - From $T$: $-2b = -1 \implies b = \frac{1}{2}$.
    - From $L$: $a + \frac{1}{2} - 0 = 1 \implies a = \frac{1}{2}$.
    Hence $(a, b, c) = \left(\frac{1}{2}, \frac{1}{2}, 0\right)$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 22 Jan Shift 2]** If $\epsilon_0$, $E$, and $t$ represent permittivity of free space, electric field, and time respectively, then the SI unit of $\dfrac{\epsilon_0 E}{t}$ is:
   a) $\text{A m}$
   b) $\text{A m}^2$
   c) $\text{A m}^{-2}$
   d) $\text{A m}^{-1}$

2. **[JEE Main 2025 Apr]** A quantity $Q$ is formulated as $X^{-2} Y^{3/2} Z^{-2/5}$. If $X, Y, Z$ are independent parameters with fractional errors $0.1, 0.2$, and $0.5$ respectively, the maximum fractional error in $Q$ is:
   a) $0.1$
   b) $0.8$
   c) $0.7$
   d) $0.6$

3. **[JEE Main 2025 Apr]** If $\mu_0$ and $\epsilon_0$ are the permeability and permittivity of free space respectively, then the dimension of $\dfrac{1}{\mu_0 \epsilon_0}$ is:
   a) $[LT^{-2}]$
   b) $[L^2T^{-2}]$
   c) $[L^{-1}T^2]$
   d) $[L^{-2}T^2]$

4. **[JEE Main 2025 Apr]** If $\epsilon_0$ denotes the permittivity of free space and $\Phi_E$ is the electric flux through an area bounded by a closed surface, then the dimensions of $\left(\epsilon_0 \dfrac{d\Phi_E}{dt}\right)$ are those of:
   a) Electric field
   b) Electric potential
   c) Electric charge
   d) Electric current

5. **[JEE Main 2025 Apr]** Match each fluid or wave quantity in List-I with its dimension in List-II:
   List-I: (A) Coefficient of viscosity, (B) Intensity of wave, (C) Pressure gradient, (D) Compressibility.
   List-II: (I) $[ML^0T^{-3}]$, (II) $[ML^{-2}T^{-2}]$, (III) $[M^{-1}LT^2]$, (IV) $[ML^{-1}T^{-1}]$.
   Choose the correct option:
   a) (A)-(I), (B)-(IV), (C)-(III), (D)-(II)
   b) (A)-(IV), (B)-(I), (C)-(II), (D)-(III)
   c) (A)-(IV), (B)-(II), (C)-(I), (D)-(III)
   d) (A)-(II), (B)-(III), (C)-(IV), (D)-(I)

6. **[JEE Main 2025 Apr]** Given a charge $q$, current $I$, and permeability of vacuum $\mu_0$, which of the following quantities has the dimension of momentum?
   a) $qI/\mu_0$
   b) $q\mu_0 I$
   c) $q^2\mu_0 I$
   d) $q\mu_0 / I$

7. **[JEE Main 2025 Apr]** Match each gravitational quantity in List-I with its dimension in List-II:
   List-I: (A) Gravitational constant, (B) Gravitational potential energy, (C) Gravitational potential, (D) Acceleration due to gravity.
   List-II: (I) $[LT^{-2}]$, (II) $[L^2T^{-2}]$, (III) $[ML^2T^{-2}]$, (IV) $[M^{-1}L^3T^{-2}]$.
   Choose the correct option:
   a) A-IV, B-III, C-II, D-I
   b) A-III, B-II, C-I, D-IV
   c) A-II, B-IV, C-III, D-I
   d) A-I, B-III, C-IV, D-II

8. **[JEE Main 2025 Apr]** In an electromagnetic system, a quantity defined as the ratio of electric dipole moment ($p = qd$) and magnetic dipole moment ($M = IA$) has dimension $[M^P L^Q T^R A^S]$. The values of $P$ and $Q$ are respectively:
   a) $-1, 0$
   b) $-1, 1$
   c) $1, -1$
   d) $0, -1$

9. **[JEE Main 2025 Apr]** The dimension of $\sqrt{\dfrac{\mu_0}{\epsilon_0}}$ is equal to that of:
   a) Voltage
   b) Capacitance
   c) Inductance
   d) Resistance

10. **[JEE Main 2025 Jan]** The maximum percentage error in the measurement of the density of a wire, given mass $m = (0.60 \pm 0.003)\text{ g}$, radius $r = (0.50 \pm 0.01)\text{ cm}$, and length $l = (10.00 \pm 0.05)\text{ cm}$, is:
    a) $8\%$
    b) $5\%$
    c) $4\%$
    d) $7\%$

11. **[JEE Main 2025 Jan]** The energy of a system is $E(t) = \alpha^3 e^{-\beta t}$, where $t$ is time and $\beta = 0.3\text{ s}^{-1}$. The percentage errors in $\alpha$ and $t$ are $1.2\%$ and $1.6\%$ respectively. At $t = 5\text{ s}$, the maximum percentage error in energy $E$ is:
    a) $6\%$
    b) $8.4\%$
    c) $11.6\%$
    d) $4\%$

12. **[JEE Main 2025 Jan]** A physical quantity $Q = \dfrac{ab^4}{cd}$ is measured with $a = (60 \pm 3)\text{ Pa}$, $b = (20 \pm 0.1)\text{ m}$, $c = (40 \pm 0.2)\text{ N s m}^{-2}$, and $d = (50 \pm 0.1)\text{ m}$. If the percentage error in $Q$ is $\dfrac{x}{1000}\%$, then $x$ equals:
    a) $7200$
    b) $7500$
    c) $7700$
    d) $7900$

13. **[JEE Main 2025 Jan]** Which of the following is the correct dimensional formula for capacitance (in farad, $\text{F}$) in terms of mass $M$, length $L$, time $T$, and charge $C$?
    a) $[C^2 M^{-1} L^{-2} T^2]$
    b) $[C^2 M^{-2} L^2 T^2]$
    c) $[C M^{-2} L^{-2} T^{-2}]$
    d) $[C M^{-1} L^{-2} T^2]$

14. **[JEE Main 2025 Jan]** The position of a particle moving on the $x$-axis is $x(t) = A\sin t + B\cos^2 t + Ct^2 + D$, where $t$ is time. (Treating the trigonometric arguments as dimensionless numbers,) the dimension of $\dfrac{ABC}{D}$ is:
    a) $[L^2T^{-2}]$
    b) $[L^2]$
    c) $[L]$
    d) $[L^3T^{-2}]$

15. **[JEE Main 2025 Jan]** The expression $v = At^2 + \dfrac{Bt}{C + t}$ shows the variation of velocity ($v$) with time ($t$). The dimension of $ABC$ is:
    a) $[M^0 L^1 T^{-3}]$
    b) $[M^0 L^2 T^{-2}]$
    c) $[M^0 L^1 T^{-2}]$
    d) $[M^0 L^2 T^{-3}]$

16. **[JEE Main 2024 Apr — 04 Apr Shift 1]** In an experiment to measure the focal length ($f$) of a convex lens $\left(\dfrac{1}{f} = \dfrac{1}{v} - \dfrac{1}{u}\right)$, the least counts of the measuring scales for object position ($u$) and image position ($v$) are $\Delta u$ and $\Delta v$ respectively. The maximum error in $f$ is:
    a) $2f\left(\dfrac{\Delta u}{u} + \dfrac{\Delta v}{v}\right)$
    b) $\dfrac{\Delta u}{u} + \dfrac{\Delta v}{v}$
    c) $f^2\left(\dfrac{\Delta u}{u^2} + \dfrac{\Delta v}{v^2}\right)$
    d) $f\left(\dfrac{\Delta u}{u} + \dfrac{\Delta v}{v}\right)$

17. **[JEE Main 2024 Apr — 06 Apr Shift 1]** To find the spring constant $k$ of a spring experimentally (using $T = 2\pi\sqrt{m/k}$), a student commits a $2\%$ positive error in measuring time period $T$ and a $1\%$ negative error in measuring mass $m$. The magnitude of percentage error in determining $k$ is:
    a) $5\%$
    b) $1\%$
    c) $3\%$
    d) $4\%$

18. **[JEE Main 2024 Apr — 08 Apr Shift 2]** If $\epsilon_0$ is the permittivity of free space and $E$ is the electric field, then $\epsilon_0 E^2$ has the dimensions:
    a) $[M^{-1}L^{-3}T^4A^2]$
    b) $[ML^2T^{-2}]$
    c) $[M^0L^{-2}TA]$
    d) $[ML^{-1}T^{-2}]$

19. **[JEE Main 2024 Jan — 29 Jan Shift 2]** A physical quantity $Q = \dfrac{a^4 b^3}{c^2}$. The percentage errors in $a, b, c$ are $3\%, 4\%$, and $5\%$ respectively. The maximum percentage error in $Q$ is:
    a) $66\%$
    b) $43\%$
    c) $34\%$
    d) $14\%$

20. **[JEE Main 2023 Apr — 08 Apr Shift 1]** A cylindrical wire of mass $(0.4 \pm 0.01)\text{ g}$ has length $(8 \pm 0.04)\text{ cm}$ and radius $(6 \pm 0.03)\text{ mm}$. The maximum percentage error in its density is:
    a) $3.5\%$
    b) $5\%$
    c) $1\%$
    d) $4\%$

21. **[Practice]** Which of the following is a derived unit?
    a) ampere
    b) pascal
    c) kelvin
    d) mole

22. **[Practice]** The value of $72\text{ km h}^{-1}$ in $\text{m s}^{-1}$ is:
    a) $10\text{ m s}^{-1}$
    b) $15\text{ m s}^{-1}$
    c) $20\text{ m s}^{-1}$
    d) $25\text{ m s}^{-1}$

23. **[Practice]** The number of significant figures in $0.0040500$ is:
    a) $3$
    b) $4$
    c) $5$
    d) $7$

24. **[Practice]** The product $2.50 \times 1.2$ rounded to correct significant figures is:
    a) $3$
    b) $3.0$
    c) $3.00$
    d) $3.000$

25. **[Practice]** The dimensional formula of angular velocity ($\omega = \theta/t$) is:
    a) $[M^0L^0T^{-1}]$
    b) $[M^0LT^{-1}]$
    c) $[M^0L^0T]$
    d) $[ML^0T^{-1}]$

26. **[Practice]** If $E = h\nu$, the SI unit of Planck's constant $h$ is:
    a) $\text{J s}^{-1}$
    b) $\text{J s}$
    c) $\text{N s}$
    d) $\text{J m}$

27. **[Practice]** If the percentage error in measuring the side of a square plate is $1.5\%$, the maximum percentage error in its area is:
    a) $1.5\%$
    b) $2.25\%$
    c) $3.0\%$
    d) $0.75\%$

28. **[Practice]** In the CGS system, the density of water is $1\text{ g cm}^{-3}$. In SI units, it equals:
    a) $10\text{ kg m}^{-3}$
    b) $100\text{ kg m}^{-3}$
    c) $1000\text{ kg m}^{-3}$
    d) $10^{-3}\text{ kg m}^{-3}$

29. **[Practice]** Which pair does NOT share the same dimensions?
    a) Stress and bulk modulus
    b) Work and heat
    c) Impulse and momentum
    d) Power and energy

30. **[Practice]** The dimension of $L/R$ (inductance divided by resistance) is equal to that of:
    a) frequency
    b) time
    c) charge
    d) current

31. **[Practice]** The least count of a ruler whose $1\text{ cm}$ is divided into $20$ equal divisions is:
    a) $0.1\text{ cm}$
    b) $0.05\text{ cm}$
    c) $0.02\text{ cm}$
    d) $0.5\text{ cm}$

32. **[Practice]** A solid angle subtended by a complete sphere at its centre is:
    a) $2\pi\text{ sr}$
    b) $4\pi\text{ sr}$
    c) $\pi\text{ sr}$
    d) $360\text{ sr}$

33. **[Practice]** If $x = a + bt + ct^2$, where $x$ is in metres and $t$ is in seconds, the unit of $c$ is:
    a) $\text{m}$
    b) $\text{m s}^{-1}$
    c) $\text{m s}^{-2}$
    d) $\text{m s}^{-3}$

34. **[Practice]** If the radius of a wire is measured with $2\%$ error and its length with $1\%$ error, the maximum percentage error in its resistance $R = \rho l/(\pi r^2)$ is:
    a) $3\%$
    b) $4\%$
    c) $5\%$
    d) $6\%$

35. **[Practice]** The dimensional formula of $\dfrac{1}{2}\rho v^2$ (kinetic energy per unit volume) is:
    a) $[ML^2T^{-2}]$
    b) $[ML^{-1}T^{-2}]$
    c) $[ML^{-3}T^{-1}]$
    d) $[M^0L^2T^{-2}]$

36. **[Practice]** Adding $12.11 + 18.0 + 1.012$ in correct significant figures gives:
    a) $31.122$
    b) $31.12$
    c) $31.1$
    d) $31$

37. **[Practice]** Two quantities $A = (10.0 \pm 0.2)\text{ N}$ and $B = (4.0 \pm 0.1)\text{ N}$ are subtracted. The result $A - B$ is:
    a) $(6.0 \pm 0.1)\text{ N}$
    b) $(6.0 \pm 0.3)\text{ N}$
    c) $(6.0 \pm 0.2)\text{ N}$
    d) $(14.0 \pm 0.3)\text{ N}$

38. **[Practice]** If the fundamental quantities were momentum ($p$), area ($A$), and time ($T$), the dimension of energy ($E$) would be:
    a) $[p A^{1/2} T^{-1}]$
    b) $[p A^{-1/2} T^{-1}]$
    c) $[p A T^{-2}]$
    d) $[p^2 A^{-1} T^0]$

39. **[Practice]** The dimensional formula of Reynolds number ($N_R = \rho v d / \eta$) is:
    a) $[ML^{-1}T^{-1}]$
    b) $[M^0L^0T^0]$
    c) $[M^0LT^{-1}]$
    d) $[M^0L^0T^{-1}]$

40. **[Practice]** An object's mass is $5.0 \times 10^3\text{ kg}$ and volume is $2.50\text{ m}^3$. Its density reported in correct significant figures is:
    a) $2 \times 10^3\text{ kg m}^{-3}$
    b) $2.0 \times 10^3\text{ kg m}^{-3}$
    c) $2.00 \times 10^3\text{ kg m}^{-3}$
    d) $2000.0\text{ kg m}^{-3}$

### Answer Key (Unit-End Practice Set)
1. c
2. c
3. b
4. d
5. b
6. b
7. a
8. d
9. d
10. b
11. a
12. c
13. a
14. a
15. d
16. c
17. a
18. d
19. c
20. d
21. b
22. c
23. c
24. b
25. a
26. b
27. c
28. c
29. d
30. b
31. b
32. b
33. c
34. c
35. b
36. c
37. b
38. a
39. b
40. b

### Detailed Explanations (Unit-End Practice Set)
1. **c:** Displacement current density is $J_d = \epsilon_0 \dfrac{\partial E}{\partial t}$. So $\dfrac{\epsilon_0 E}{t}$ has the same units as current density $J = \dfrac{I}{A}$, i.e., **$\text{A m}^{-2}$**.
   (Dimensional check: $\dfrac{[M^{-1}L^{-3}T^4A^2][MLT^{-3}A^{-1}]}{[T]} = [L^{-2}A] \to \text{A m}^{-2}$.)
2. **c:** Take absolute values of all exponents:
   $$\left(\frac{\Delta Q}{Q}\right)_{\max} = 2(0.1) + \frac{3}{2}(0.2) + \frac{2}{5}(0.5) = 0.2 + 0.3 + 0.2 = 0.7$$
3. **b:** The speed of light in vacuum is $c = \dfrac{1}{\sqrt{\mu_0\epsilon_0}}$. Squaring both sides gives $\dfrac{1}{\mu_0\epsilon_0} = c^2$, so its dimension is $[LT^{-1}]^2 = [L^2T^{-2}]$.
4. **d:** Displacement current is defined as $i_d = \epsilon_0 \dfrac{d\Phi_E}{dt}$, so it has the exact dimensions of **electric current** $[A]$.
5. **b:**
   - (A) Viscosity $[\eta] = [ML^{-1}T^{-1}]$ (IV).
   - (B) Intensity $[I] = \text{Power}/\text{Area} = [ML^0T^{-3}]$ (I).
   - (C) Pressure gradient $[dP/dx] = [ML^{-2}T^{-2}]$ (II).
   - (D) Compressibility $= 1/[\text{Bulk modulus}] = [M^{-1}LT^2]$ (III).
6. **b:** Check $[q\mu_0 I] = [AT][MLT^{-2}A^{-2}][A] = [MLT^{-1}]$, which matches linear momentum!
7. **a:**
   - (A) $[G] = [Fr^2/m^2] = [M^{-1}L^3T^{-2}]$ (IV).
   - (B) Gravitational potential energy $= [ML^2T^{-2}]$ (III).
   - (C) Gravitational potential $= \text{Energy}/\text{Mass} = [L^2T^{-2}]$ (II).
   - (D) Acceleration due to gravity $[g] = [LT^{-2}]$ (I).
8. **d:** $[p] = [qd] = [ATL]$ and $[M] = [IA] = [AL^2]$.
   Ratio: $\left[\dfrac{p}{M}\right] = \dfrac{[ATL]}{[AL^2]} = [M^0L^{-1}T^1A^0]$.
   Comparing with $[M^PL^QT^RA^S]$ gives $P = 0$ and $Q = -1$.
9. **d:** From $L = \mu_0 N^2 A / l$ and $C = \epsilon_0 A / d$, we get $\left[\sqrt{\dfrac{\mu_0}{\epsilon_0}}\right] = \left[\sqrt{\dfrac{L}{C}}\right]$. Since $[L/R] = [RC] = [T]$, we have $L/C = R^2$, so $\sqrt{L/C}$ has the dimension of **resistance** $[R]$.
10. **b:** Density of wire $\rho = \dfrac{m}{\pi r^2 l}$.
    $$\%\Delta\rho = \left(\frac{0.003}{0.60} + 2\cdot\frac{0.01}{0.50} + \frac{0.05}{10.00}\right)\times 100\% = (0.5 + 4.0 + 0.5)\% = 5\%$$
11. **a:** Take natural log: $\ln E = 3\ln\alpha - \beta t$.
    Maximum percentage error:
    $$\frac{\Delta E}{E}\times 100\% = 3\left(\frac{\Delta\alpha}{\alpha}\times 100\%\right) + \beta t\left(\frac{\Delta t}{t}\times 100\%\right)$$
    Substitute $\beta = 0.3\text{ s}^{-1}$, $t = 5\text{ s}$ ($\beta t = 1.5$):
    $$3(1.2\%) + 1.5(1.6\%) = 3.6\% + 2.4\% = 6\%$$
12. **c:** Compute each percentage error:
    - $a$: $\frac{3}{60}\times 100 = 5\%$.
    - $b^4$: $4\times\frac{0.1}{20}\times 100 = 2\%$.
    - $c$: $\frac{0.2}{40}\times 100 = 0.5\%$.
    - $d$: $\frac{0.1}{50}\times 100 = 0.2\%$.
    Total $= 5 + 2 + 0.5 + 0.2 = 7.7\% = \dfrac{7700}{1000}\%$, so $x = 7700$.
13. **a:** From energy $U = \dfrac{q^2}{2C}$, we get $C = \dfrac{q^2}{2U}$:
    $$[C] = \frac{[C^2]}{[ML^2T^{-2}]} = [C^2 M^{-1} L^{-2} T^2]$$
14. **a:** By homogeneity, each term has length dimension $[L]$:
    $[A] = [L]$, $[B] = [L]$, $[D] = [L]$, and $[Ct^2] = [L] \implies [C] = [LT^{-2}]$.
    Thus $\left[\dfrac{ABC}{D}\right] = \dfrac{[L][L][LT^{-2}]}{[L]} = [L^2T^{-2}]$.
15. **d:** In $C + t$, $[C] = [T]$.
    Equating each term to velocity $[LT^{-1}]$:
    - $[At^2] = [LT^{-1}] \implies [A] = [LT^{-3}]$.
    - $[Bt/T] = [LT^{-1}] \implies [B] = [LT^{-1}]$.
    Hence $[ABC] = [LT^{-3}][LT^{-1}][T] = [M^0L^2T^{-3}]$.
16. **c:** Differentiate $\dfrac{1}{f} = \dfrac{1}{v} - \dfrac{1}{u}$:
    $$-\frac{df}{f^2} = -\frac{dv}{v^2} + \frac{du}{u^2}$$
    For maximum error, take magnitudes and add:
    $$\Delta f = f^2\left(\frac{\Delta u}{u^2} + \frac{\Delta v}{v^2}\right)$$
17. **a:** From $T = 2\pi\sqrt{m/k}$, solve for $k$: $k = \dfrac{4\pi^2 m}{T^2}$.
    Signed error: $\dfrac{\Delta k}{k} = \dfrac{\Delta m}{m} - 2\dfrac{\Delta T}{T} = (-1\%) - 2(+2\%) = -5\%$.
    Its magnitude is $5\%$ (also matches the worst-case maximum error $1\% + 4\% = 5\%$).
18. **d:** Electrostatic energy density is $u = \dfrac{1}{2}\epsilon_0 E^2$, so $[\epsilon_0 E^2] = \dfrac{\text{Energy}}{\text{Volume}} = \dfrac{[ML^2T^{-2}]}{[L^3]} = [ML^{-1}T^{-2}]$.
19. **c:** $\%\Delta Q = 4(3\%) + 3(4\%) + 2(5\%) = 12\% + 12\% + 10\% = 34\%$.
20. **d:** Density $\rho = \dfrac{m}{\pi r^2 l}$. Keep $\Delta r$ and $r$ both in $\text{mm}$:
    $$\%\Delta\rho = \left(\frac{0.01}{0.4} + 2\cdot\frac{0.03}{6} + \frac{0.04}{8}\right)\times 100\% = (2.5 + 1.0 + 0.5)\% = 4\%$$
21. **b:** Pascal ($\text{N m}^{-2}$) is derived from force and area; ampere, kelvin, and mole are base SI units.
22. **c:** Multiply by $\dfrac{5}{18}$: $72 \times \dfrac{5}{18} = 20\text{ m s}^{-1}$.
23. **c:** Drop leading `0.00`, leaving `40500` (trapped zero + trailing zeros after decimal) $\implies 5$ SFs.
24. **b:** $2.50 \times 1.2 = 3.000$. Factor `1.2` has $2$ SFs, so report $3.0$.
25. **a:** Angle $\theta$ is dimensionless, so $[\omega] = [1]/[T] = [M^0L^0T^{-1}]$.
26. **b:** $h = E/\nu \implies \text{J}/\text{s}^{-1} = \text{J s}$.
27. **c:** Area $= L^2 \implies \%\Delta A = 2(1.5\%) = 3.0\%$.
28. **c:** $1\text{ g cm}^{-3} = \dfrac{10^{-3}\text{ kg}}{(10^{-2}\text{ m})^3} = 10^3\text{ kg m}^{-3} = 1000\text{ kg m}^{-3}$.
29. **d:** Power is $[ML^2T^{-3}]$ while energy is $[ML^2T^{-2}]$ — different dimensions.
30. **b:** $L/R$ is the inductive time constant of an LR circuit, so $[L/R] = [T]$.
31. **b:** $\text{LC} = \dfrac{1\text{ cm}}{20} = 0.05\text{ cm}$.
32. **b:** Surface area of sphere $4\pi r^2$ divided by $r^2$ gives $4\pi\text{ sr}$.
33. **c:** $[ct^2] = [x] = \text{m} \implies [c] = \text{m s}^{-2}$.
34. **c:** $\%\Delta R = \%\Delta l + 2(\%\Delta r) = 1\% + 2(2\%) = 5\%$.
35. **b:** $[\rho v^2] = [ML^{-3}][LT^{-1}]^2 = [ML^{-1}T^{-2}]$ (pressure).
36. **c:** Exact sum $= 31.122$. Least decimal place is $1$ dp (from $18.0$), giving $31.1$.
37. **b:** $10.0 - 4.0 = 6.0\text{ N}$, and absolute errors add: $0.2 + 0.1 = 0.3\text{ N}$.
38. **a:** $[E] = [p][v]$ and $[v] = [L/T] = [A^{1/2}T^{-1}]$, so $[E] = [p A^{1/2} T^{-1}]$.
39. **b:** Reynolds number is a pure dimensionless ratio: $[ML^{-3}][LT^{-1}][L]/[ML^{-1}T^{-1}] = [M^0L^0T^0]$.
40. **b:** $5.0/2.50 = 2.0$; least SFs is $2$ (from `5.0`), so report $2.0 \times 10^3\text{ kg m}^{-3}$.
