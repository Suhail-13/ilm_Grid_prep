# Unit 07: Properties of Solids and Liquids (Sequence 07 of 20 — Official Unit 07)

> **Prerequisite Note:** Builds on Unit 01 (error propagation, unit conversion $\text{cm} \to \text{m}$, $\text{CGS} \leftrightarrow \text{SI}$), Unit 03 (equilibrium of forces), and Unit 04 (work–energy conservation). Assumes zero prior knowledge of elasticity, fluid mechanics, surface tension, calorimetry, or heat transfer—every law is built cleanly from everyday intuition.

## Complete List of JEE Main Topics in Unit 07
- Elastic behaviour, stress–strain relationship, Hooke's law, Young's modulus, bulk modulus, modulus of rigidity (shear), Poisson's ratio, and elastic energy density
- Pressure due to a fluid column, Pascal's law and its applications, effect of gravity on fluid pressure, Archimedes' principle and buoyancy
- Streamline and turbulent flow, critical velocity, equation of continuity, Bernoulli's principle and applications, viscosity, Stokes' law, and terminal velocity
- Surface energy and surface tension, angle of contact, excess pressure across curved surfaces (drops and bubbles), and capillary rise
- Heat, temperature, thermal expansion, specific heat capacity, calorimetry, change of state, latent heat, and heat transfer (conduction, convection, and radiation / Newton's law of cooling)

---

## Topic 7.1: Elastic Behaviour, Stress–Strain Curve, Hooke's Law & Moduli of Elasticity

### Full Detailed Explanation

#### Everyday Intuition
Stretch a steel guitar string slightly and pluck it—it snaps straight back to its original length (**elastic**). Bend a lump of wet clay and it stays bent forever (**plastic**). Inside every solid, atoms sit connected like billions of tiny invisible springs. When you pull, squeeze, or twist a solid, those atomic springs fight back with an internal restoring force per unit area (**stress**), resisting the fractional shape change (**strain**)!

#### Step-by-Step Concept Mechanism
1. **Stress ($\sigma$) and Strain ($\varepsilon$):**
   - **Stress:** Internal restoring force per unit cross-sectional area ($\text{N/m}^2 = \text{Pa}$): $\sigma = \frac{F}{A}$.
   - **Longitudinal strain:** $\varepsilon = \frac{\Delta L}{L}$ (dimensionless!).
   - **Volumetric strain:** $\frac{\Delta V}{V}$; **Shear strain:** $\theta \approx \frac{\Delta x}{L}$ (radian).
2. **Hooke's Law & Stress–Strain Curve:**
   - Within the **proportional limit** (elastic region): $\text{Stress} \propto \text{Strain}$, i.e., $\frac{\sigma}{\varepsilon} = \text{Modulus of Elasticity}$.
   - **Reading the graph:**
     - On a **Stress ($y$) vs Strain ($x$)** graph: slope $= Y$ (steeper = stiffer!).
     - On a **Strain ($y$) vs Stress ($x$)** graph: slope $= \frac{1}{Y}$ (flatter = stiffer!).
   - Key points on a ductile metal curve: Proportional Limit $\to$ Elastic Limit (Yield Point) $\to$ Permanent Set $\to$ Ultimate Tensile Strength $\to$ Fracture Point.
3. **Three Elastic Moduli (Unit: $\text{Pa} = \text{N/m}^2$):**
   - **Young's Modulus ($Y$ — length stretch/compression):**
     $$Y = \frac{F/A}{\Delta L / L} = \frac{FL}{A\Delta L} \implies \Delta L = \frac{FL}{AY}$$
     *(Compare with spring constant: $k = \frac{YA}{L}$!)*
     - **Breaking length of a hanging wire under its own weight:** $\sigma_{\text{break}} = \rho g L_{\max} \implies L_{\max} = \frac{\sigma_{\text{break}}}{\rho g}$.
   - **Bulk Modulus ($B$ — volume squeeze, solids/liquids/gases):**
     $$B = -\frac{\Delta P}{\Delta V / V} \qquad \left(\text{Compressibility } K = \frac{1}{B}\right)$$
     *(Minus sign keeps $B > 0$ because $+\Delta P$ shrinks volume $\Delta V < 0$!)*
   - **Shear Modulus / Modulus of Rigidity ($\eta$ or $G$ — shape twist, solids only!):**
     $$\eta = \frac{F_{\parallel}/A}{\theta} = \frac{F_{\parallel} L}{A\,\Delta x}$$
4. **Poisson's Ratio ($\nu$ or $\mu$) & Elastic Potential Energy:**
   - Stretching a wire makes it slightly *thinner*:
     $$\nu = -\frac{\text{Lateral (transverse) strain}}{\text{Longitudinal strain}} = -\frac{\Delta r / r}{\Delta L / L}$$
     *(Theoretical range: $-1 \le \nu \le 0.5$; real materials: $0 < \nu < 0.5$.)*
   - **Elastic energy stored in stretched wire:** $U = \frac{1}{2}F\Delta L$.
   - **Elastic energy density** (energy per unit volume):
     $$u = \frac{1}{2}\times\text{stress}\times\text{strain} = \frac{1}{2}Y\varepsilon^2 = \frac{\sigma^2}{2Y}$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP71B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Stress-Strain Curve &amp; The Three Elastic Moduli</text>
  <!-- Left: Stress-Strain curve -->
  <line x1="48" y1="194" x2="296" y2="194" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP71B)"/>
  <line x1="48" y1="194" x2="48" y2="52" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP71B)"/>
  <text x="300" y="198" font-size="10" fill="currentColor">&#x03B5;</text>
  <text x="36" y="56" font-size="10" fill="currentColor">&#x03C3;</text>
  <line x1="48" y1="194" x2="108" y2="96" stroke="#0F9D58" stroke-width="2.6"/>
  <path d="M 108 96 Q 124 72 150 96 Q 198 62 246 72 Q 266 78 278 106" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <circle cx="108" cy="96" r="3.5" fill="#0F9D58"/>
  <circle cx="246" cy="72" r="3.5" fill="#B8860B"/>
  <circle cx="278" cy="106" r="3.5" fill="#DC2626"/>
  <text x="98" y="88" text-anchor="end" font-size="8.6" font-weight="bold" fill="#0F9D58">P (Prop. limit)</text>
  <text x="234" y="62" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#B8860B">UTS</text>
  <text x="278" y="122" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#DC2626">Fracture</text>
  <text x="108" y="158" font-size="8.8" fill="#0F9D58">Slope = Y</text>
  <text x="172" y="218" text-anchor="middle" font-size="9.5" fill="#64748B">Linear up to P &#x2192; Plastic region &#x2192; Break</text>
  <!-- Divider -->
  <line x1="324" y1="46" x2="324" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: 3 Moduli boxes -->
  <rect x="344" y="54" width="272" height="44" rx="5" fill="#2563EB" fill-opacity="0.09" stroke="#2563EB" stroke-width="1.2"/>
  <text x="480" y="73" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#2563EB">Young's Modulus: Y = FL / (A &#x0394;L)</text>
  <text x="480" y="90" text-anchor="middle" font-size="9" fill="#64748B">Solids only (wire/rod stretch)</text>
  <rect x="344" y="108" width="272" height="44" rx="5" fill="#0F9D58" fill-opacity="0.09" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="480" y="127" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#0F9D58">Bulk Modulus: B = -&#x0394;P / (&#x0394;V / V)</text>
  <text x="480" y="144" text-anchor="middle" font-size="9" fill="#64748B">Solids, liquids &amp; gases (K = 1/B)</text>
  <rect x="344" y="162" width="272" height="50" rx="5" fill="#B8860B" fill-opacity="0.09" stroke="#B8860B" stroke-width="1.2"/>
  <text x="480" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#B8860B">Shear Modulus: &#x03B7; = (F&#x2225; / A) / &#x03B8;</text>
  <text x="480" y="201" text-anchor="middle" font-size="9" fill="#64748B">Energy density: u = &#x00BD; Y &#x03B5;&#x00B2; = &#x03C3;&#x00B2; / (2Y)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Young's modulus:** $Y = \frac{FL}{A\Delta L}$ (for a wire stretching under its *own* weight: $\Delta L = \frac{MgL}{2AY} = \frac{\rho g L^2}{2Y}$!)
- **Bulk modulus:** $B = -\frac{\Delta P}{\Delta V/V}$ (at sea depth $h$, $\Delta P = \rho gh$)
- **Shear modulus:** $\eta = \frac{F_{\parallel}/A}{\theta}$ (note $\theta$ is angle of deformation)
- **Poisson's ratio:** $\nu = -\frac{\Delta r/r}{\Delta L/L}$
- **Elastic energy density:** $u = \frac{1}{2}\sigma\varepsilon = \frac{1}{2}Y\varepsilon^2 = \frac{\sigma^2}{2Y}$

#### Common Mistakes & Traps
1. **Misreading axis swap (Strain vs Stress graph!):** Always check the vertical axis label—if **strain** is on the $y$-axis, the **smallest slope** has the **largest $Y$**!
2. **Writing $\Delta L = \frac{MgL}{AY}$ for self-weight stretch:** Weight acts at the COM (midpoint $\frac{L}{2}$), so self-weight elongation is **$\frac{MgL}{2AY}$** (half as much!).
3. **Thinking rubber is "more elastic" than steel:** In physics, elasticity = resistance to deformation ($Y$). Steel has a much higher $Y$ than rubber, so **steel is MORE elastic than rubber**!
4. **Using $1\text{ atm} = 10^5\text{ Pa}$ vs forgetting atm gauge difference:** Compression from $1\text{ atm}$ to $5\text{ atm}$ gives $\Delta P = 4\text{ atm} = 4 \times 10^5\text{ Pa}$ (NOT $5\text{ atm}$!).
5. **Confusing elastic energy ($U = \frac{1}{2}F\Delta L$) with work done by weight ($mg\Delta L$):** Half goes to elastic energy in the wire, half dissipates as heat!

#### JEE Main Speed Shortcuts
- **Wire elongation scaling:** $\Delta L \propto \frac{L}{d^2}$ (same material, same load!).
- **Longitudinal strain from Poisson ratio & lateral strain:** $\varepsilon_{\text{long}} = \frac{|\varepsilon_{\text{lat}}|}{\nu}$, then $u = \frac{1}{2}Y\varepsilon_{\text{long}}^2$!
- **Same force & same extension on two wires:** $\frac{Y_1}{Y_2} = \frac{L_1 A_2}{L_2 A_1}$!

---

### Solved Examples (Topic 7.1)

#### Example 1 (Class 10 Foundation — Wire Extension)
A steel wire of length $2\text{ m}$ and cross-section $1\text{ mm}^2$ ($Y = 2 \times 10^{11}\text{ N/m}^2$) hangs a $10\text{ kg}$ load ($g = 10\text{ m/s}^2$). Find the extension.
- **Solution:**
  $$\Delta L = \frac{FL}{AY} = \frac{100 \times 2}{10^{-6} \times 2 \times 10^{11}} = 10^{-3}\text{ m} = 1\text{ mm}$$

#### Example 2 (Intermediate — Breaking Length of a Hanging Wire)
A wire of density $8 \times 10^3\text{ kg/m}^3$ has breaking stress $4 \times 10^8\text{ N/m}^2$ ($g = 10\text{ m/s}^2$). Find the maximum vertical length it can hang without snapping under its own weight.
- **Solution:**
  $$L_{\max} = \frac{\sigma_{\text{break}}}{\rho g} = \frac{4 \times 10^8}{8 \times 10^3 \times 10} = 5000\text{ m} = 5\text{ km}$$

#### Example 3 (Intermediate — Bulk Modulus Compression)
A sphere of volume $1\text{ L}$ ($10^{-3}\text{ m}^3$) has bulk modulus $B = 2 \times 10^9\text{ Pa}$. Find the volume decrease when pressure increases by $4 \times 10^6\text{ Pa}$.
- **Solution:**
  $$|\Delta V| = \frac{\Delta P \cdot V}{B} = \frac{4 \times 10^6 \times 10^{-3}}{2 \times 10^9} = 2 \times 10^{-6}\text{ m}^3 = 2\text{ cm}^3$$

#### Example 4 (JEE Level — Elastic Energy Density)
Find the elastic energy stored per unit volume in a steel wire ($Y = 2 \times 10^{11}\text{ Pa}$) stretched by $0.1\%$.
- **Solution:**
  $$\varepsilon = 0.1\% = 10^{-3} \implies u = \frac{1}{2}Y\varepsilon^2 = \frac{1}{2}(2 \times 10^{11})(10^{-6}) = 10^5\text{ J/m}^3$$

#### Example 5 (JEE Main Level — Same Material, Different Radii Under Same Load)
Two copper wires have lengths $L, 2L$ and radii $r, 2r$. Find the ratio of their extensions $\Delta L_1 : \Delta L_2$ under equal force $F$.
- **Solution:**
  $$\frac{\Delta L_1}{\Delta L_2} = \frac{L_1}{L_2}\left(\frac{r_2}{r_1}\right)^2 = \left(\frac{1}{2}\right)(2)^2 = 2 : 1$$

---

### Try These (Topic 7.1)

1. **[Conceptual]** Which material is MORE elastic in physics?
a) Rubber
b) Steel
c) Wet clay
d) Lead

2. **[Conceptual]** The SI unit of Bulk Modulus $B$ is:
a) $\text{m}^2/\text{N}$
b) $\text{N}\cdot\text{m}$
c) $\text{Pa}$ ($\text{N/m}^2$)
d) Dimensionless

3. **[Conceptual]** On a **strain ($y$-axis) vs stress ($x$-axis)** graph within the elastic limit, the stiffest material has the:
a) Steepest slope
b) Smallest (flattest) slope
c) Longest curve
d) Negative slope

4. **[Conceptual]** A wire breaks when stretched to length $L$. If cut in half and loaded identically, its breaking **stress** will:
a) Double
b) Halve
c) Stay unchanged
d) Quadruple

5. **[Conceptual]** Which elastic modulus exists for **solids, liquids, AND gases**?
a) Young's modulus
b) Shear modulus
c) Bulk modulus
d) Poisson's ratio

6. **[Conceptual]** A wire stretches by $e$ under a load $W$ hung at its end. What is the elastic energy stored in the wire?
a) $We$
b) $\frac{1}{2}We$
c) $2We$
d) $\frac{1}{4}We$

7. **[Conceptual]** A heavy uniform rope of length $L$, density $\rho$, and Young's modulus $Y$ hangs vertically under its own weight. Its elongation is:
a) $\frac{\rho g L^2}{Y}$
b) $\frac{\rho g L^2}{2Y}$
c) $\frac{\rho g L}{2Y}$
d) $\frac{2\rho g L^2}{Y}$

8. **[Conceptual]** Compressibility is defined as:
a) $Y$
b) $\frac{1}{B}$
c) $\frac{1}{\eta}$
d) $\nu$

9. **[Conceptual]** A steel wire ($Y = 2 \times 10^{11}\text{ Pa}$) carries stress $2 \times 10^8\text{ Pa}$. Its elastic energy density is:
a) $10^4\text{ J/m}^3$
b) $10^5\text{ J/m}^3$
c) $2 \times 10^5\text{ J/m}^3$
d) $10^6\text{ J/m}^3$

10. **[Conceptual]** What is the theoretical upper limit of Poisson's ratio $\nu$ for an isotropic solid?
a) $0.25$
b) $0.50$
c) $1.00$
d) $2.00$

11. **[JEE Main 2026 Jan — 28 January Shift 1]** Two wires $A$ and $B$ made of different materials have lengths $6.0\text{ cm}$ and $5.4\text{ cm}$ and cross-sectional areas $3.0 \times 10^{-5}\text{ m}^2$ and $4.5 \times 10^{-5}\text{ m}^2$, respectively. Both stretch by the same magnitude under the same load. If $\frac{Y_A}{Y_B} = \frac{x}{3}$, the value of $x$ is:
a) $2$
b) $1$
c) $4$
d) $5$

12. **[JEE Main 2025 Apr]** Two wires $A$ and $B$ of the same material have length ratio $\frac{L_A}{L_B} = \frac{1}{3}$ and diameter ratio $\frac{d_A}{d_B} = 2$. Stretched by the same force, the ratio of their elongations $\Delta L_A : \Delta L_B$ is:
a) $1 : 6$
b) $1 : 12$
c) $3 : 4$
d) $1 : 3$

13. **[JEE Main 2025 Apr]** A $3\text{ m}$ long wire of radius $3\text{ mm}$ shows an extension of $0.1\text{ mm}$ when loaded vertically by a mass of $50\text{ kg}$ ($g = 3\pi\text{ m/s}^2$). If $Y = P \times 10^{11}\text{ N/m}^2$, the value of $P$ is:
a) $5$
b) $10$
c) $25$
d) $2.5$

14. **[JEE Main 2025 Apr]** A sample of a liquid is compressed from $1\text{ atm}$ to $5\text{ atm}$ ($1\text{ atm} = 10^5\text{ Pa}$), producing a volume decrease of $0.8\text{ cm}^3$. If the bulk modulus of the liquid is $2\text{ GPa}$, its initial volume (in litres) was:
a) $1\text{ L}$
b) $2\text{ L}$
c) $4\text{ L}$
d) $8\text{ L}$

15. **[JEE Main 2025 Apr]** A steel wire of length $2\text{ m}$ and Young's modulus $2.0 \times 10^{11}\text{ N/m}^2$ is stretched by a force. If Poisson's ratio is $0.2$ and transverse strain is $10^{-3}$, the elastic potential energy density of the wire (in $\times 10^5\text{ J/m}^3$) is:
a) $10$
b) $20$
c) $25$
d) $50$

### Answer Key (Topic 7.1)
1. b
2. c
3. b
4. c
5. c
6. b
7. b
8. b
9. b
10. b
11. d
12. b
13. a
14. c
15. c

### Step-by-Step Solutions (Topic 7.1)
1. **b:** Steel has a far larger Young's modulus $Y$ than rubber, so it resists deformation much more strongly.
2. **c:** Strain is dimensionless, so $B$ shares the unit of pressure ($\text{Pa} = \text{N/m}^2$).
3. **b:** On a strain vs stress plot, slope $= \frac{1}{Y}$, so largest $Y$ means smallest slope.
4. **c:** Breaking stress is an intrinsic material property, independent of wire length.
5. **c:** Fluids cannot sustain tensile or shear stress in equilibrium, so only Bulk modulus applies to all three states.
6. **b:** Area under the linear $F$-$\Delta L$ triangle is $\frac{1}{2}We$.
7. **b:** Self-weight acts effectively at the midpoint $\frac{L}{2}$, giving $\Delta L = \frac{MgL}{2AY} = \frac{\rho g L^2}{2Y}$.
8. **b:** Compressibility $K = \frac{1}{B}$.
9. **b:** $u = \frac{\sigma^2}{2Y} = \frac{4\times 10^{16}}{4\times 10^{11}} = 10^5\text{ J/m}^3$.
10. **b:** For isotropic materials, $-1 \le \nu \le 0.5$ (volume cannot shrink under tension).
11. **d:** Equal $F, \Delta L \implies \frac{Y_A}{Y_B} = \frac{L_A A_B}{L_B A_A} = \frac{6.0}{5.4}\cdot\frac{4.5}{3.0} = \frac{10}{9}\cdot\frac{3}{2} = \frac{5}{3} \implies x = 5$.
12. **b:** $\frac{\Delta L_A}{\Delta L_B} = \frac{L_A}{L_B}\left(\frac{d_B}{d_A}\right)^2 = \left(\frac{1}{3}\right)\left(\frac{1}{2}\right)^2 = \frac{1}{12}$.
13. **a:** $Y = \frac{mgL}{\pi r^2 \Delta L} = \frac{50(3\pi)(3)}{\pi(9\times 10^{-6})(10^{-4})} = \frac{450}{9\times 10^{-10}} = 5 \times 10^{11}\text{ N/m}^2 \implies P = 5$.
14. **c:** $\Delta P = 4\times 10^5\text{ Pa}$. $V = \frac{B|\Delta V|}{\Delta P} = \frac{(2\times 10^9)(0.8\times 10^{-6})}{4\times 10^5} = 4\times 10^{-3}\text{ m}^3 = 4\text{ L}$.
15. **c:** Longitudinal strain $\varepsilon = \frac{10^{-3}}{0.2} = 5\times 10^{-3}$. Energy density $u = \frac{1}{2}Y\varepsilon^2 = \frac{1}{2}(2\times 10^{11})(25\times 10^{-6}) = 25 \times 10^5\text{ J/m}^3$.

---

## Topic 7.2: Fluid Pressure, Pascal's Law, Hydrostatics & Buoyancy

### Full Detailed Explanation

#### Everyday Intuition
Dive down to the bottom of a swimming pool and your ears ache—not because of the width of the pool, only because of the **depth** of water sitting above you! Pressure pushes equally in *every* direction inside a still liquid. And step into a bathtub: the water lifts your body up by the exact weight of the water you pushed aside (**Archimedes' Principle**). That is how a giant steel ship floats effortlessly while a tiny steel nail sinks!

#### Step-by-Step Concept Mechanism
1. **Hydrostatic Pressure & Effect of Gravity:**
   - Pressure $P = \frac{F_\perp}{A}$ is a **scalar** (SI unit: $\text{Pa} = \text{N/m}^2$; $1\text{ atm} = 1.013 \times 10^5\text{ Pa} \approx 10^5\text{ Pa} = 76\text{ cm}$ of Hg).
   - At depth $h$ below an open surface at atmospheric pressure $P_0$:
     $$P = P_0 + \rho g h, \qquad \text{Gauge pressure } P_g = P - P_0 = \rho g h$$
   - Exists **everywhere** inside a still fluid (not just against solid walls!), acting equally in all directions at a point.
   - **Hydrostatic paradox:** Force at the flat bottom depends ONLY on $\rho, g, h$, and base area $A$ — NOT on the container's shape!
   - **Accelerating container:**
     - Lift accelerating up ($a$): replace $g \to g + a$ (down: $g - a$).
     - Horizontal acceleration ($a_0$): free surface tilts backward at angle $\tan\theta = \frac{a_0}{g}$!
2. **Pascal's Law & Hydraulic Lift:**
   - Pressure applied to any point of an enclosed incompressible fluid transmits **undiminished** to every part of the fluid and walls:
     $$\frac{F_1}{A_1} = \frac{F_2}{A_2} \implies F_2 = F_1\frac{A_2}{A_1}$$
   - Conservation of volume gives $A_1 d_1 = A_2 d_2$, so work output equals work input ($F_1 d_1 = F_2 d_2$)!
3. **Archimedes' Principle & Law of Flotation:**
   - Upward buoyant force equals the weight of the **displaced fluid**:
     $$F_B = \rho_{\text{fluid}}\,V_{\text{submerged}}\,g$$
   - **Floating body** (density $\rho_b < \rho_f$, height $H$):
     $$\frac{V_{\text{sub}}}{V_{\text{total}}} = \frac{h_{\text{sub}}}{H} = \frac{\rho_b}{\rho_f}, \qquad \text{Fraction outside} = 1 - \frac{\rho_b}{\rho_f}$$
   - **Floating at the interface of two immiscible liquids** ($\rho_1 < \rho_b < \rho_2$):
     $$\rho_1 V_1 + \rho_2 V_2 = \rho_b(V_1 + V_2) \implies \frac{V_2}{V_1} = \frac{\rho_b - \rho_1}{\rho_2 - \rho_b}$$
   - **Apparent weight in fluid:** $W_{\text{app}} = mg\left(1 - \frac{\rho_f}{\rho_b}\right)$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP72B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP72G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP72R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Pascal's Hydraulic Lift &amp; Archimedes' Floating Block</text>
  <!-- Left: Hydraulic lift -->
  <path d="M 46 110 L 46 184 L 222 184 L 222 104 L 160 104 L 160 156 L 76 156 L 76 110 Z" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.8"/>
  <rect x="46" y="102" width="30" height="8" fill="#64748B"/>
  <rect x="160" y="96" width="62" height="8" fill="#64748B"/>
  <line x1="61" y1="68" x2="61" y2="98" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP72R)"/>
  <text x="61" y="61" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#DC2626">F1 (A1)</text>
  <line x1="191" y1="94" x2="191" y2="62" stroke="#0F9D58" stroke-width="2.6" marker-end="url(#arrP72G)"/>
  <text x="191" y="55" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0F9D58">F2 (A2)</text>
  <text x="134" y="206" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">F1 / A1 = F2 / A2</text>
  <text x="134" y="224" text-anchor="middle" font-size="9" fill="#64748B">Work conserved: F1 d1 = F2 d2</text>
  <!-- Divider 1 -->
  <line x1="252" y1="46" x2="252" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Hydrostatic column -->
  <rect x="282" y="70" width="110" height="112" fill="#2563EB" fill-opacity="0.14" stroke="#64748B" stroke-width="1.8"/>
  <text x="337" y="62" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#DC2626">P0 (atm)</text>
  <circle cx="337" cy="144" r="4" fill="#B8860B"/>
  <line x1="337" y1="70" x2="337" y2="138" stroke="#B8860B" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="348" y="108" font-size="9.5" font-weight="bold" fill="#B8860B">h</text>
  <text x="337" y="206" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">P = P0 + &#x03C1; g h</text>
  <text x="337" y="224" text-anchor="middle" font-size="9" fill="#64748B">Acts equally in all directions</text>
  <!-- Divider 2 -->
  <line x1="422" y1="46" x2="422" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Floating block -->
  <rect x="448" y="114" width="166" height="68" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.4"/>
  <rect x="498" y="84" width="66" height="66" rx="3" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="2"/>
  <line x1="531" y1="116" x2="531" y2="62" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP72G)"/>
  <text x="540" y="72" font-size="9.4" font-weight="bold" fill="#0F9D58">F_B</text>
  <line x1="531" y1="116" x2="531" y2="174" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP72R)"/>
  <text x="540" y="170" font-size="9.4" font-weight="bold" fill="#DC2626">mg</text>
  <text x="531" y="206" text-anchor="middle" font-size="9.8" font-weight="bold" fill="currentColor">V_sub / V = &#x03C1;_b / &#x03C1;_f</text>
  <text x="531" y="224" text-anchor="middle" font-size="9" fill="#64748B">F_B = &#x03C1;_f V_sub g = mg</text>
</svg>

#### Formulas, Symbols & Conditions
- **Hydrostatic pressure:** $P = P_0 + \rho gh$
- **Pascal's law:** $\frac{F_1}{A_1} = \frac{F_2}{A_2}$
- **Buoyancy:** $F_B = \rho_f V_{\text{sub}} g$
- **Floating fraction submerged:** $\frac{V_{\text{sub}}}{V} = \frac{\rho_b}{\rho_f}$
- **Two-fluid interface:** $\frac{V_2}{V_1} = \frac{\rho_b - \rho_1}{\rho_2 - \rho_b}$

#### Common Mistakes & Traps
1. **Forgetting $P_0$ in total force on the bottom of an open tube:** Total pressure is $P_0 + \rho gh$, so force is $(P_0 + \rho gh)A$!
2. **Thinking a rising air bubble expands only by pressure:** If water temperature ALSO changes from bottom ($T_1$) to top ($T_2$), use $\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$ in **kelvin**!
3. **Writing $1\text{ atm} = 10^5\text{ Pa}$ vs $1\text{ g/cm}^3 = 1000\text{ kg/m}^3$:** Double-check CGS-to-SI conversions ($1\text{ m}^2 = 10^4\text{ cm}^2$, $1\text{ m}^3 = 10^6\text{ cm}^3$)!
4. **Using $\rho_{\text{body}}$ instead of $\rho_{\text{fluid}}$ in $F_B$:** Buoyant force depends on the displaced **fluid** density!

#### JEE Main Speed Shortcuts
- **Two connected tanks ($h_1, h_2$, area $A$):** When water levels equalize to $\frac{h_1 + h_2}{2}$, work done by gravity $= \frac{1}{4}\rho A g (h_1 - h_2)^2$!
- **Floating hollow sphere ($D$ outer, $d$ inner, rel. density $\sigma$):** Just floats when $\frac{D}{d} = \left(\frac{\sigma}{\sigma - 1}\right)^{1/3}$!

---

### Solved Examples (Topic 7.2)

#### Example 1 (Class 10 Foundation — Gauge Pressure at Depth)
Find the absolute pressure at a depth of $20\text{ m}$ below a freshwater lake ($P_0 = 10^5\text{ Pa}$, $\rho = 1000\text{ kg/m}^3$, $g = 10\text{ m/s}^2$).
- **Solution:**
  $$P = P_0 + \rho gh = 10^5 + 1000(10)(20) = 3 \times 10^5\text{ Pa}\; (= 3\text{ atm})$$

#### Example 2 (Intermediate — Floating Ice Cube in Water)
An ice cube of density $900\text{ kg/m}^3$ floats in water ($1000\text{ kg/m}^3$). What percentage of its volume stays above water?
- **Solution:**
  Fraction submerged $= \frac{900}{1000} = 0.90 = 90\% \implies$ **$10\%$** stays above water!

#### Example 3 (Intermediate — Hydraulic Press Force)
A hydraulic press has piston diameters $2\text{ cm}$ and $20\text{ cm}$. What force on the smaller piston lifts a $1000\text{ N}$ load on the larger piston?
- **Solution:**
  $$\frac{F_1}{d_1^2} = \frac{F_2}{d_2^2} \implies F_1 = 1000\left(\frac{2}{20}\right)^2 = 1000\left(\frac{1}{100}\right) = 10\text{ N}$$

#### Example 4 (JEE Level — Ice Cube Between Oil and Water)
A block of density $0.85\text{ g/cm}^3$ floats at the boundary of oil ($0.7\text{ g/cm}^3$) and water ($1.0\text{ g/cm}^3$). Find the ratio of volume in water to volume in oil.
- **Solution:**
  $$\frac{V_w}{V_o} = \frac{0.85 - 0.7}{1.0 - 0.85} = \frac{0.15}{0.15} = 1 : 1$$

#### Example 5 (JEE Main Level — Work Done by Gravity Equalizing Two Vessels)
Two identical vertical cylinders of base area $1\text{ m}^2$ hold water up to heights $8\text{ m}$ and $4\text{ m}$. They are connected at the bottom ($\rho = 10^3\text{ kg/m}^3$, $g = 10\text{ m/s}^2$). Find the work done by gravity.
- **Solution:**
  $$W = \frac{1}{4}\rho A g(h_1 - h_2)^2 = \frac{1}{4}(10^3)(1)(10)(8 - 4)^2 = 4 \times 10^4\text{ J}$$

---

### Try These (Topic 7.2)

1. **[Conceptual]** Hydrostatic pressure at depth $h$ in a stationary open liquid is independent of:
a) Density of the liquid
b) Depth $h$
c) Acceleration due to gravity $g$
d) Shape and width of the vessel

2. **[Conceptual]** Pascal's law is the direct working principle of:
a) Venturimeter
b) Hydraulic brakes and hydraulic lift
c) Aerofoil lift
d) Capillary rise

3. **[Conceptual]** A wooden block of density $750\text{ kg/m}^3$ floats in water ($1000\text{ kg/m}^3$). What fraction of its volume lies **outside** the water?
a) $\frac{3}{4}$
b) $\frac{1}{4}$
c) $\frac{1}{2}$
d) $\frac{1}{8}$

4. **[Conceptual]** A piece of ice floats in a glass of water filled to the brim. When the ice completely melts, the water level:
a) Overflows
b) Drops
c) Remains exactly the same
d) Rises then drops

5. **[Conceptual]** An object weighs $50\text{ N}$ in air and $30\text{ N}$ completely submerged in water. The buoyant force is:
a) $80\text{ N}$
b) $50\text{ N}$
c) $30\text{ N}$
d) $20\text{ N}$

6. **[Conceptual]** In a hydraulic lift, if the area ratio $A_2 / A_1 = 50$, the ratio of work output to work input (neglecting friction) is:
a) $50 : 1$
b) $1 : 50$
c) $1 : 1$
d) $2500 : 1$

7. **[Conceptual]** A container filled with water accelerates to the **right** at $a = g$. The water surface tilts at what angle to the horizontal?
a) $0^\circ$
b) $30^\circ$
c) $45^\circ$ (rising on the left)
d) $45^\circ$ (rising on the right)

8. **[Conceptual]** What is the approximate height of a mercury column supporting $1\text{ atm}$ pressure?
a) $10.3\text{ m}$
b) $76\text{ cm}$
c) $100\text{ cm}$
d) $7.6\text{ cm}$

9. **[Conceptual]** A block inside a lift filled with water is floating half-submerged. If the lift begins accelerating **upward** at $a = g/2$, the submerged fraction:
a) Increases
b) Decreases
c) Remains exactly half
d) Sinks completely

10. **[Conceptual]** At a depth of $10\text{ m}$ in fresh water, the **gauge** pressure is ($g = 10\text{ m/s}^2$, $\rho = 1000\text{ kg/m}^3$):
a) $10^4\text{ Pa}$
b) $10^5\text{ Pa}$
c) $2 \times 10^5\text{ Pa}$
d) $10^6\text{ Pa}$

11. **[JEE Main 2026 Jan — 24 January Shift 2]** A cubical block of density $\rho_b = 600\text{ kg/m}^3$ floats in a liquid of density $\rho_\ell = 900\text{ kg/m}^3$. If the height of the block is $H = 8.0\text{ cm}$, the height of the submerged part is:
a) $6.3\text{ cm}$
b) $4.3\text{ cm}$
c) $5.3\text{ cm}$
d) $7.3\text{ cm}$

12. **[JEE Main 2026 Jan — 22 January Shift 1]** Statement I: Pressure of a fluid is exerted only on a solid surface in contact, as fluid pressure does not exist everywhere in a still fluid.
Statement II: Excess potential energy of the molecules on the surface of a liquid, when compared to the interior, results in surface tension.
Choose the correct answer:
a) Statement I is false but Statement II is true
b) Statement I is true but Statement II is false
c) Both Statement I and Statement II are false
d) Both Statement I and Statement II are true

13. **[JEE Main 2026 Jan — 23 January Shift 2]** An air bubble of volume $2.9\text{ cm}^3$ rises from the bottom of a swimming pool $5\text{ m}$ deep where the water temperature is $17^\circ\text{C}$. The volume of the bubble when it reaches the surface (temperature $27^\circ\text{C}$) is ($g = 10\text{ m/s}^2$, $\rho = 10^3\text{ kg/m}^3$, $1\text{ atm} = 10^5\text{ Pa}$):
a) $4.5\text{ cm}^3$
b) $2.0\text{ cm}^3$
c) $4.2\text{ cm}^3$
d) $3.0\text{ cm}^3$

14. **[JEE Main 2025 Apr]** A vessel with square cross-section and height $6\text{ m}$ is vertically partitioned. A small hinged door of area $100\text{ cm}^2$ is fitted at depth $3\text{ m}$ in the partition wall. One side is completely filled with water ($10^3\text{ kg/m}^3$) and the other with a liquid of density $1.5 \times 10^3\text{ kg/m}^3$. The horizontal force needed to keep the door closed is ($g = 10\text{ m/s}^2$):
a) $50\text{ N}$
b) $100\text{ N}$
c) $150\text{ N}$
d) $300\text{ N}$

15. **[JEE Main 2025 Jan]** A $400\text{ g}$ solid cube of edge length $10\text{ cm}$ floats in water ($\rho = 1000\text{ kg/m}^3$). The volume of the cube **outside** the water is:
a) $1400\text{ cm}^3$
b) $600\text{ cm}^3$
c) $4000\text{ cm}^3$
d) $400\text{ cm}^3$

### Answer Key (Topic 7.2)
1. d
2. b
3. b
4. c
5. d
6. c
7. c
8. b
9. c
10. b
11. c
12. a
13. a
14. c
15. b

### Step-by-Step Solutions (Topic 7.2)
1. **d:** Hydrostatic paradox: $P = P_0 + \rho gh$ depends only on vertical depth, not container shape.
2. **b:** Enclosed fluid pressure transmits equally throughout hydraulic presses and brakes.
3. **b:** Submerged fraction $= \frac{750}{1000} = \frac{3}{4}$, so outside fraction $= 1 - \frac{3}{4} = \frac{1}{4}$.
4. **c:** Floating ice displaces a volume of water whose mass equals the ice's mass—exact same volume when melted!
5. **d:** $F_B = W_{\text{air}} - W_{\text{water}} = 50 - 30 = 20\text{ N}$.
6. **c:** Hydraulic lift multiplies force, not energy ($W_{\text{out}} = W_{\text{in}}$ ideally).
7. **c:** Pseudo force pushes fluid left, making the surface rise on the left at $\tan\theta = a/g = 1 \implies 45^\circ$.
8. **b:** $1\text{ atm} = 76\text{ cm}$ of mercury ($= 10.3\text{ m}$ of water).
9. **c:** Both weight $m g_{\text{eff}}$ and buoyancy $\rho_f V_{\text{sub}} g_{\text{eff}}$ scale identically by $g_{\text{eff}}$, which cancels out!
10. **b:** $P_g = \rho gh = 1000(10)(10) = 10^5\text{ Pa}$.
11. **c:** $h_s = \frac{\rho_b}{\rho_\ell}H = \frac{600}{900}(8.0) = \frac{16}{3} \approx 5.3\text{ cm}$.
12. **a:** Fluid pressure acts everywhere inside a static fluid (Statement I is false); excess surface potential energy creates surface tension (Statement II is true).
13. **a:** $P_1 = 10^5 + 10^3(10)(5) = 1.5\times 10^5\text{ Pa}$, $T_1 = 290\text{ K}$; $P_2 = 10^5\text{ Pa}$, $T_2 = 300\text{ K}$. $V_2 = 2.9 \times 1.5 \times \frac{300}{290} = 4.5\text{ cm}^3$.
14. **c:** Net pressure difference $\Delta P = (\rho_\ell - \rho_w)gh = (1500 - 1000)(10)(3) = 15000\text{ Pa}$. Area $= 100\times 10^{-4} = 0.01\text{ m}^2$. Force $= 15000 \times 0.01 = 150\text{ N}$.
15. **b:** Cube volume $= 10^3 = 1000\text{ cm}^3$. Submerged volume $= \frac{400\text{ g}}{1\text{ g/cm}^3} = 400\text{ cm}^3$. Outside volume $= 1000 - 400 = 600\text{ cm}^3$.

---

## Topic 7.3: Fluid Dynamics (Bernoulli, Continuity, Torricelli) & Viscosity (Stokes' Law)

### Full Detailed Explanation

#### Everyday Intuition
Pinch the end of a garden hose and water shoots out far faster—that is **continuity** ($A_1 v_1 = A_2 v_2$)! Blow air across the top of a hanging strip of paper and it *lifts upward*—because faster air has **lower pressure** (**Bernoulli's Principle**, which lifts airplane wings too!). Now drop a steel marble into thick honey vs water: honey resists layers sliding past one another (**viscosity**), slowing the marble rapidly until drag + buoyancy balance weight and it drifts down at steady **terminal velocity**!

#### Step-by-Step Concept Mechanism
1. **Streamline vs Turbulent Flow & Reynolds Number ($N_R$):**
   - **Streamline (steady):** Velocity at any fixed point stays constant; **two streamlines NEVER intersect** (otherwise a particle would need two velocities at one point!).
   - **Reynolds number:** $N_R = \frac{\rho v D}{\eta}$ ($N_R < 1000$: streamline; $N_R > 2000$: turbulent).
2. **Equation of Continuity (Incompressible Steady Flow):**
   $$A_1 v_1 = A_2 v_2 = Q \quad (\text{volume flow rate, m}^3/\text{s})$$
3. **Bernoulli's Principle (Energy Conservation Per Unit Volume — Ideal, Non-Viscous, Steady Flow):**
   $$P + \frac{1}{2}\rho v^2 + \rho g h = \text{constant}$$
   - **Horizontal pipe ($h_1 = h_2$):** $P_1 - P_2 = \frac{1}{2}\rho(v_2^2 - v_1^2)$ (narrower pipe $\implies$ faster $v$ $\implies$ **lower** $P$!).
   - **Venturimeter:** Volume flow rate $Q = A_1 A_2\sqrt{\frac{2gh}{A_1^2 - A_2^2}}$ (where $h$ is head difference between vertical tubes).
   - **Torricelli's Law (Efflux speed from small hole at depth $h$ below surface):**
     $$v = \sqrt{2gh}, \qquad \text{Range on ground (tank height } H\text{)} = 2\sqrt{h(H - h)}$$
     *(Range is maximum when $h = H/2$, giving $R_{\max} = H$!)*
4. **Viscosity ($\eta$) & Newton's Law of Viscous Drag:**
   - Tangential drag between sliding fluid layers: $F = -\eta A\frac{dv}{dx}$.
   - SI unit of $\eta$: $\text{Pa}\cdot\text{s} = \text{N}\cdot\text{s/m}^2 = \text{poiseuille (Pl)}$. CGS unit: **poise** ($1\text{ Pl} = 10\text{ poise}$!).
   - **Temperature effect (CLASSIC JEE TRAP!):**
     - **Liquids:** $\eta$ **decreases** when temperature rises (hot water/oil flows faster!).
     - **Gases:** $\eta$ **increases** when temperature rises (faster molecules collide & transfer momentum more!).
5. **Stokes' Law & Terminal Velocity ($v_t$):**
   - Viscous drag on a smooth sphere of radius $r$ moving at speed $v$: $F_v = 6\pi\eta r v$.
   - At terminal velocity ($a = 0$, $F_v + F_B = mg$):
     $$v_t = \frac{2}{9}\frac{r^2(\rho_s - \rho_f)g}{\eta} \propto r^2$$
   - **Coalescing $n$ identical drops (each terminal speed $v_t$):** New radius $R = n^{1/3}r \implies$ new terminal speed **$v_t' = n^{2/3}v_t$**!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP73B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP73G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP73R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Venturimeter (Bernoulli + Continuity) &amp; Stokes Terminal Velocity</text>
  <!-- Left: Venturi pipe -->
  <path d="M 30 98 L 116 98 L 154 120 L 222 120 L 260 98 L 352 98" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <path d="M 30 166 L 116 166 L 154 144 L 222 144 L 260 166 L 352 166" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <!-- Vertical manometer tubes -->
  <rect x="74" y="54" width="14" height="44" fill="#2563EB" fill-opacity="0.2" stroke="#64748B" stroke-width="1.2"/>
  <rect x="181" y="84" width="14" height="36" fill="#2563EB" fill-opacity="0.2" stroke="#64748B" stroke-width="1.2"/>
  <line x1="88" y1="54" x2="181" y2="54" stroke="#B8860B" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="181" y1="54" x2="181" y2="84" stroke="#B8860B" stroke-width="1.8"/>
  <text x="192" y="73" font-size="9.2" font-weight="bold" fill="#B8860B">h</text>
  <line x1="48" y1="132" x2="112" y2="132" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP73G)"/>
  <text x="76" y="125" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">v1, P1</text>
  <line x1="158" y1="132" x2="216" y2="132" stroke="#DC2626" stroke-width="2.4" marker-end="url(#arrP73R)"/>
  <text x="188" y="129" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#DC2626">v2&gt;v1</text>
  <text x="192" y="192" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">A1 v1 = A2 v2  |  P1-P2 = &#x00BD;&#x03C1;(v2&#x00B2;-v1&#x00B2;)</text>
  <text x="192" y="212" text-anchor="middle" font-size="9.2" fill="#64748B">Higher speed &#x21D2; LOWER pressure</text>
  <!-- Divider -->
  <line x1="378" y1="46" x2="378" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Falling sphere in viscous fluid -->
  <rect x="404" y="54" width="206" height="140" rx="4" fill="#B8860B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <circle cx="484" cy="126" r="22" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="2"/>
  <line x1="476" y1="104" x2="476" y2="62" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP73G)"/>
  <text x="466" y="76" text-anchor="end" font-size="8.8" font-weight="bold" fill="#0F9D58">F_B</text>
  <line x1="492" y1="104" x2="492" y2="62" stroke="#B8860B" stroke-width="2" marker-end="url(#arrP73B)"/>
  <text x="500" y="76" font-size="8.8" font-weight="bold" fill="#B8860B">6&#x03C0;&#x03B7;rv</text>
  <line x1="484" y1="148" x2="484" y2="188" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP73R)"/>
  <text x="494" y="182" font-size="9" font-weight="bold" fill="#DC2626">mg</text>
  <text x="558" y="114" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">v_t &#x221D; r&#x00B2;</text>
  <text x="558" y="132" text-anchor="middle" font-size="8.6" fill="#64748B">n drops:</text>
  <text x="558" y="148" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">v' = n^(2/3) v</text>
  <text x="506" y="212" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">v_t = 2r&#x00B2;(&#x03C1;_s - &#x03C1;_f)g / (9&#x03B7;)</text>
  <text x="506" y="228" text-anchor="middle" font-size="8.8" fill="#64748B">1 Pa&#x00B7;s = 10 Poise</text>
</svg>

#### Formulas, Symbols & Conditions
- **Continuity:** $A_1 v_1 = A_2 v_2$
- **Bernoulli:** $P + \frac{1}{2}\rho v^2 + \rho gh = \text{const}$ (ideal incompressible streamline flow)
- **Torricelli efflux:** $v = \sqrt{2gh}$ (with top load $m$ on area $A$: $v = \sqrt{2gh + \frac{2mg}{\rho A}}$)
- **Stokes' drag:** $F_v = 6\pi\eta r v$; **Terminal velocity:** $v_t = \frac{2r^2(\rho_s - \rho_f)g}{9\eta}$
- **Error in $\eta$ from $r$ and $v_0$:** $\frac{\Delta\eta}{\eta} = 2\frac{\Delta r}{r} + \frac{\Delta v_0}{v_0}$

#### Common Mistakes & Traps
1. **Mixing up poise and Pa·s:** $1\text{ Pa}\cdot\text{s} = 10\text{ poise}$ (OR work entirely in CGS: $\text{cm}, \text{g/cm}^3, g = 1000\text{ cm/s}^2$, $\eta$ in poise $\to v_t$ in cm/s!).
2. **Thinking viscosity of gases drops when heated:** Opposite of liquids! Heating **liquids lowers $\eta$**, heating **gases raises $\eta$**!
3. **Forgetting density difference ($\rho_s - \rho_f$):** An air bubble in water has $\rho_s < \rho_f$, so terminal velocity is negative (it rises *upward*!).
4. **Using $v_t \propto r$ instead of $r^2$:** Doubling radius **quadruples** terminal velocity!

#### JEE Main Speed Shortcuts
- **Coalescing $n$ drops of terminal speed $v_t$:** $v_t' = n^{2/3} v_t$! (8 drops $\to 4v_t$; 64 drops $\to 16v_t$!)
- **Viscous force at terminal velocity:** $F_v = mg\left(1 - \frac{\rho_f}{\rho_s}\right)$ directly — skips Stokes' formula completely!

---

### Solved Examples (Topic 7.3)

#### Example 1 (Class 10 Foundation — Continuity Equation)
Water flows at $2\text{ m/s}$ through a pipe of radius $3\text{ cm}$, which narrows to radius $1.5\text{ cm}$. Find the exit speed.
- **Solution:**
  $$v_2 = v_1\left(\frac{r_1}{r_2}\right)^2 = 2\left(\frac{3}{1.5}\right)^2 = 8\text{ m/s}$$

#### Example 2 (Intermediate — Torricelli's Law & Range)
A large open tank holds water up to $H = 5\text{ m}$. A small hole is pierced $1.8\text{ m}$ below the water surface ($g = 10\text{ m/s}^2$). Find the efflux speed.
- **Solution:**
  $$v = \sqrt{2gh} = \sqrt{2(10)(1.8)} = \sqrt{36} = 6\text{ m/s}$$

#### Example 3 (Intermediate — Coalescing Drops Terminal Velocity)
$8$ identical raindrops each falling with terminal speed $5\text{ cm/s}$ merge into one large drop. Find its new terminal speed.
- **Solution:**
  $$v_t' = n^{2/3} v_t = 8^{2/3} \times 5 = 4 \times 5 = 20\text{ cm/s}$$

#### Example 4 (JEE Level — Horizontal Venturimeter)
A horizontal pipe narrows from $A_1 = 4\text{ cm}^2$ to $A_2 = 2\text{ cm}^2$. The pressure drop between them corresponds to $h = 3\text{ cm}$ of water ($g = 10\text{ m/s}^2$). Find the flow speed $v_1$ at the wide section.
- **Solution:**
  1. $v_2 = 2v_1 \implies \rho gh = \frac{1}{2}\rho(4v_1^2 - v_1^2) = \frac{3}{2}\rho v_1^2$.
  2. $v_1 = \sqrt{\frac{2gh}{3}} = \sqrt{\frac{2(1000)(3)}{3}} = \sqrt{2000} \approx 44.7\text{ cm/s}$.

#### Example 5 (JEE Main Level — Viscous Force Directly From Buoyancy)
A ball of mass $0.2\text{ kg}$ and density $4\rho_0$ attains terminal speed falling through an oil of density $\rho_0$ ($g = 10\text{ m/s}^2$). Find the viscous drag acting on it.
- **Solution:**
  $$F_v = mg\left(1 - \frac{\rho_0}{4\rho_0}\right) = (2)\left(\frac{3}{4}\right) = 1.5\text{ N}$$

---

### Try These (Topic 7.3)

1. **[Conceptual]** In a steady streamline flow, two streamlines:
a) Always intersect at right angles
b) Intersect where speed is highest
c) Never intersect
d) Form closed circles

2. **[Conceptual]** As the temperature of a **liquid** increases, its viscosity generally ____; for a **gas**, its viscosity generally ____:
a) Increases, increases
b) Decreases, increases
c) Decreases, decreases
d) Increases, decreases

3. **[Conceptual]** Bernoulli's theorem is a direct statement of conservation of:
a) Mass
b) Linear momentum
c) Energy per unit volume
d) Angular momentum

4. **[Conceptual]** A tank filled to height $H$ has a small hole pierced at depth $h$ below the free surface. Horizontal range of the water jet is **maximum** when $h$ equals:
a) $\frac{H}{4}$
b) $\frac{H}{2}$
c) $\frac{3H}{4}$
d) $H$

5. **[Conceptual]** Terminal velocity $v_t$ of a smooth sphere falling in a viscous liquid depends on its radius $r$ as:
a) $v_t \propto r$
b) $v_t \propto r^2$
c) $v_t \propto r^{-1}$
d) $v_t \propto r^3$

6. **[Conceptual]** One SI unit of viscosity ($\text{Pa}\cdot\text{s}$) equals how many poise?
a) $0.1$
b) $1$
c) $10$
d) $100$

7. **[Conceptual]** A high-speed train rushes past a person standing close to the platform edge. The person feels pulled *toward* the train because fast-moving air between them creates:
a) Higher pressure
b) Lower pressure
c) Static charge
d) Higher temperature

8. **[Conceptual]** $27$ identical droplets each with terminal velocity $2\text{ cm/s}$ merge into one large drop. Its terminal velocity is:
a) $6\text{ cm/s}$
b) $12\text{ cm/s}$
c) $18\text{ cm/s}$
d) $54\text{ cm/s}$

9. **[Conceptual]** The onset of turbulent flow in a pipe is predicted by:
a) Poisson's ratio
b) Reynolds number
c) Avogadro's number
d) Stefan's constant

10. **[Conceptual]** Water flows through a horizontal pipe that narrows gradually. At the narrowest section, the water has:
a) Lowest speed and highest pressure
b) Highest speed and lowest pressure
c) Highest speed and highest pressure
d) Lowest speed and lowest pressure

11. **[JEE Main 2026 Jan — 21 January Shift 2]** A spherical body of radius $r$ and density $\sigma$ attains terminal velocity $v_0$ in a viscous liquid of density $\rho$ and viscosity $\eta$. Ignoring errors in $\sigma, \rho, g$, the estimated maximum fractional error in $\eta$ is:
a) $\frac{2\Delta r}{r} + \frac{\Delta v_0}{v_0}$
b) $\frac{2\Delta r}{r} - \frac{\Delta v_0}{v_0}$
c) $2\left(\frac{\Delta r}{r} - \frac{\Delta v_0}{v_0}\right)$
d) $2\left(\frac{\Delta r}{r} + \frac{\Delta v_0}{v_0}\right)$

12. **[JEE Main 2026 Jan — 21 January Shift 2]** The terminal velocity of a metallic ball of radius $6\text{ mm}$ in a viscous fluid is $20\text{ cm/s}$. The terminal velocity of another ball of the same material with radius $3\text{ mm}$ in the same fluid is:
a) $2.5\text{ cm/s}$
b) $5\text{ cm/s}$
c) $10\text{ cm/s}$
d) $40\text{ cm/s}$

13. **[JEE Main 2026 Jan — 23 January Shift 2]** A small metallic sphere of diameter $2\text{ mm}$ and density $10.5\text{ g/cm}^3$ is dropped in glycerine of viscosity $10\text{ poise}$ and density $1.5\text{ g/cm}^3$. The terminal velocity attained is ($g = 10\text{ m/s}^2$):
a) $3.0\text{ cm/s}$
b) $1.0\text{ cm/s}$
c) $2.0\text{ cm/s}$
d) $1.5\text{ cm/s}$

14. **[JEE Main 2026 Jan — 24 January Shift 1]** Sixty-four raindrops of radius $1\text{ mm}$ each falling at terminal velocity $10\text{ cm/s}$ coalesce into one bigger drop. The terminal velocity of the bigger drop is:
a) $40\text{ cm/s}$
b) $80\text{ cm/s}$
c) $160\text{ cm/s}$
d) $640\text{ cm/s}$

15. **[JEE Main 2025 Apr]** A completely full cylindrical water tank of height $1.6\text{ m}$ and cross-section $0.5\text{ m}^2$ has a negligibly small side hole $90\text{ cm}$ above the bottom. If a $50\text{ kg}$ load rests on the top surface of the water ($g = 10\text{ m/s}^2$), the efflux speed when the hole opens is:
a) $3\text{ m/s}$
b) $5\text{ m/s}$
c) $2\text{ m/s}$
d) $4\text{ m/s}$

### Answer Key (Topic 7.3)
1. c
2. b
3. c
4. b
5. b
6. c
7. b
8. c
9. b
10. b
11. a
12. b
13. c
14. c
15. d

### Step-by-Step Solutions (Topic 7.3)
1. **c:** Intersection would imply two different velocity directions at the same point in steady flow.
2. **b:** Heating weakens intermolecular attraction in liquids (lower $\eta$) and speeds up momentum-transferring collisions in gases (higher $\eta$).
3. **c:** $P + \frac{1}{2}\rho v^2 + \rho gh$ tracks pressure, kinetic, and gravitational energy per unit volume.
4. **b:** Range $R = 2\sqrt{h(H-h)}$ peaks at $h = H/2$ ($R_{\max} = H$).
5. **b:** From Stokes' law, $v_t = \frac{2r^2(\rho_s-\rho_f)g}{9\eta} \propto r^2$.
6. **c:** $1\text{ Pa}\cdot\text{s} = 10\text{ poise}$.
7. **b:** Fast airflow lowers static pressure (Bernoulli), creating a net inward push.
8. **c:** $v_t' = 27^{2/3} \times 2 = 9 \times 2 = 18\text{ cm/s}$.
9. **b:** Transition from streamline to turbulent flow occurs above critical Reynolds number ($N_R > 2000$).
10. **b:** Narrow section $\implies$ higher speed (continuity) $\implies$ lower pressure (Bernoulli).
11. **a:** $\eta = \frac{2r^2(\sigma-\rho)g}{9v_0} \implies \frac{\Delta\eta}{\eta} = 2\frac{\Delta r}{r} + \frac{\Delta v_0}{v_0}$.
12. **b:** $\frac{v_2}{20} = \left(\frac{3}{6}\right)^2 = \frac{1}{4} \implies v_2 = 5\text{ cm/s}$.
13. **c:** In CGS: $r = 0.1\text{ cm}$, $\rho_s - \rho_f = 9\text{ g/cm}^3$, $g = 1000\text{ cm/s}^2$, $\eta = 10\text{ poise}$. $v_t = \frac{2(0.01)(9)(1000)}{9(10)} = 2.0\text{ cm/s}$.
14. **c:** $v_t' = 64^{2/3} \times 10 = 16 \times 10 = 160\text{ cm/s}$.
15. **d:** Depth above hole is $h = 1.6 - 0.9 = 0.7\text{ m}$. Load pressure $= \frac{50(10)}{0.5} = 1000\text{ Pa}$. By Bernoulli: $1000 + 1000(10)(0.7) = \frac{1}{2}(1000)v^2 \implies 8000 = 500v^2 \implies v^2 = 16 \implies v = 4\text{ m/s}$.

---

## Topic 7.4: Surface Tension, Surface Energy, Excess Pressure & Capillary Rise

### Full Detailed Explanation

#### Everyday Intuition
Fill a glass slightly past the brim and water bulges upward like an invisible stretchy skin instead of spilling! Molecules deep inside a liquid get pulled equally from every side, yet molecules right on the top **surface** miss neighbors above them—so they feel an inward tug and carry **excess potential energy**. To minimize that energy, a liquid shrinks its surface into the tightest possible shape (a sphere!). That is why falling raindrops are round, soap bubbles hold higher pressure *inside* than outside, and water climbs automatically up thin glass **capillary** straws!

#### Step-by-Step Concept Mechanism
1. **Surface Tension ($T$ or $S$) & Surface Energy:**
   - Force per unit length acting tangentially along a surface edge: $T = \frac{F}{L}$ (SI unit: $\text{N/m} = \text{J/m}^2$).
   - **Work done = Surface energy change:** $W = T\,\Delta A$!
   - **CRITICAL — Count the FREE surfaces!**
     - **Liquid drop / air bubble submerged inside liquid:** **1** free surface ($A = 4\pi R^2$, work $W = 4\pi R^2 T$).
     - **Soap bubble in air / liquid film on wire frame:** **2** free surfaces ($A = 2 \times 4\pi R^2 = 8\pi R^2$, work $W = 8\pi R^2 T$!).
   - **Breaking 1 big drop ($R$) into $n$ small drops ($r = R\,n^{-1/3}$):**
     $$W = 4\pi R^2 T\bigl(n^{1/3} - 1\bigr)$$
     *(Coalescing $n$ small drops into 1 big drop **releases** the exact same energy as heat!)*
   - **Effect of temperature & soap:** Heating a liquid OR adding **detergent/soap** **LOWERS** surface tension!
2. **Excess Pressure Inside Curved Liquid Surfaces:**
   - Concave side always has **higher pressure**!
   - **Liquid drop / air bubble inside liquid (1 surface):** $\Delta P = P_{\text{in}} - P_{\text{out}} = \frac{2T}{R}$.
     - Total pressure inside an air bubble at depth $h$: $P_{\text{in}} = P_0 + \rho gh + \frac{2T}{R}$.
   - **Soap bubble in air (2 surfaces):** $\Delta P = \frac{4T}{R}$.
     - Notice $\Delta P \propto \frac{1}{R}$ (smaller bubbles have **higher** internal pressure! So when two soap bubbles join, air flows from the *small* bubble into the *big* bubble!).
   - **Common film between two touching soap bubbles ($R_1 < R_2$):** Radius of curvature $R = \frac{R_1 R_2}{R_2 - R_1}$ (bulges *into* the larger bubble!).
3. **Angle of Contact ($\theta_c$) & Meniscus Shape:**
   - Property of the **solid–liquid pair** (and surrounding medium/cleanliness).
   - **Acute ($\theta_c < 90^\circ$, $\cos\theta_c > 0$):** Liquid wets solid (water + clean glass, $\theta_c \approx 0^\circ$) $\implies$ **concave** meniscus $\implies$ capillary **rise**.
   - **Obtuse ($\theta_c > 90^\circ$, $\cos\theta_c < 0$):** Liquid does NOT wet solid (mercury + glass, $\theta_c \approx 135^\circ$) $\implies$ **convex** meniscus $\implies$ capillary **depression**.
   - **Right angle ($\theta_c = 90^\circ$):** Flat meniscus $\implies$ zero rise/fall!
4. **Capillary Rise (Jurin's Law):**
   $$h = \frac{2T\cos\theta_c}{\rho g r} \qquad \left(h \propto \frac{1}{r} \implies hr = \text{const!}\right)$$
   - **Tilted capillary tube (angle $\alpha$ with vertical):** Vertical height $h$ stays the **same**; liquid length along tube becomes $\ell = \frac{h}{\cos\alpha}$!
   - **Insufficient tube length ($h' < h$):** Water does **NOT** overflow like a fountain—it climbs to the top rim and flattens its meniscus radius $R'$ so that $h' R' = h r$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP74B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP74R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Excess Pressure (Drop vs Bubble) &amp; Capillary Rise vs Fall</text>
  <!-- Left: Drop vs Soap Bubble -->
  <circle cx="96" cy="112" r="36" fill="#2563EB" fill-opacity="0.24" stroke="#2563EB" stroke-width="2.2"/>
  <text x="96" y="109" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">Drop /</text>
  <text x="96" y="122" text-anchor="middle" font-size="9.2" fill="currentColor">Air Bubble</text>
  <text x="96" y="166" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#2563EB">1 surface: &#x0394;P = 2T/R</text>
  <text x="96" y="182" text-anchor="middle" font-size="8.8" fill="#64748B">W = 4&#x03C0;R&#x00B2;T</text>
  <circle cx="212" cy="112" r="36" fill="none" stroke="#DC2626" stroke-width="3.2"/>
  <circle cx="212" cy="112" r="31" fill="none" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="212" y="109" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">Soap</text>
  <text x="212" y="122" text-anchor="middle" font-size="9.2" fill="currentColor">Bubble</text>
  <text x="212" y="166" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#DC2626">2 surfaces: &#x0394;P = 4T/R</text>
  <text x="212" y="182" text-anchor="middle" font-size="8.8" fill="#64748B">W = 8&#x03C0;R&#x00B2;T</text>
  <text x="154" y="214" text-anchor="middle" font-size="9.4" font-weight="bold" fill="#B8860B">Smaller bubble &#x21D2; HIGHER pressure!</text>
  <!-- Divider -->
  <line x1="286" y1="46" x2="286" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Capillary Rise (water) & Fall (Hg) -->
  <!-- Water tank -->
  <rect x="316" y="140" width="128" height="44" fill="#2563EB" fill-opacity="0.16" stroke="#64748B" stroke-width="1.2"/>
  <rect x="368" y="66" width="22" height="104" fill="#FFFFFF" fill-opacity="0.5" stroke="#64748B" stroke-width="1.5"/>
  <rect x="369" y="88" width="20" height="52" fill="#2563EB" fill-opacity="0.34"/>
  <path d="M 369 88 Q 379 98 389 88" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <text x="379" y="198" text-anchor="middle" font-size="9.4" font-weight="bold" fill="#2563EB">Water: &#x03B8;&lt;90&#x00B0; (Rise)</text>
  <text x="379" y="214" text-anchor="middle" font-size="8.8" fill="#64748B">Concave meniscus</text>
  <!-- Hg tank -->
  <rect x="478" y="122" width="128" height="62" fill="#64748B" fill-opacity="0.22" stroke="#64748B" stroke-width="1.2"/>
  <rect x="530" y="66" width="22" height="104" fill="#FFFFFF" fill-opacity="0.8" stroke="#64748B" stroke-width="1.5"/>
  <rect x="531" y="148" width="20" height="22" fill="#64748B" fill-opacity="0.5"/>
  <path d="M 531 148 Q 541 138 551 148" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="541" y="198" text-anchor="middle" font-size="9.4" font-weight="bold" fill="#DC2626">Hg: &#x03B8;&gt;90&#x00B0; (Fall)</text>
  <text x="541" y="214" text-anchor="middle" font-size="8.8" fill="#64748B">Convex meniscus</text>
  <text x="460" y="232" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">h = 2T cos&#x03B8; / (&#x03C1; g r)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Surface energy work:** $W = T\Delta A$ ($4\pi r^2$ for 1 surface; $8\pi r^2$ for 2 surfaces)
- **Excess pressure:** drop/submerged bubble $= \frac{2T}{R}$; soap bubble $= \frac{4T}{R}$
- **Common interface of two soap bubbles:** $R_c = \frac{R_1 R_2}{R_2 - R_1}$
- **Capillary rise:** $h = \frac{2T\cos\theta_c}{\rho g r}$; tilted tube length $\ell = \frac{h}{\cos\alpha}$

#### Common Mistakes & Traps
1. **Using $4\pi r^2$ instead of $8\pi r^2$ for a SOAP bubble in air:** Soap bubbles have *inner AND outer* air–liquid interfaces!
2. **Using $8\pi r^2$ for an AIR bubble underwater:** An air bubble inside water has only **1** interface ($\Delta P = \frac{2T}{R}$)!
3. **Thinking soap *increases* surface tension:** Soap/detergents are surfactants that **REDUCE** surface tension (so water spreads into fabric pores and cleans better!).
4. **Assuming a capillary shorter than $h$ overflows:** It stops at the rim and increases its meniscus curvature radius $R'$ so $h'R' = hr$!

#### JEE Main Speed Shortcuts
- **Work to split 1 drop into $n$ drops:** $W = 4\pi R^2 T(n^{1/3} - 1) \implies$ ratio $\frac{W_{64}}{W_{27}} = \frac{4 - 1}{3 - 1} = \frac{3}{2}$!
- **Soap bubble volume from excess pressure:** $\Delta P \propto R^{-1} \implies V \propto (\Delta P)^{-3}$! (Half excess pressure $\implies 8\times$ volume!)

---

### Solved Examples (Topic 7.4)

#### Example 1 (Class 10 Foundation — Work to Blow a Soap Bubble)
Find the work required to blow a soap bubble of radius $5\text{ cm}$ ($T = 0.03\text{ N/m}$, $\pi = 3.14$).
- **Solution:**
  $$W = 8\pi R^2 T = 8(3.14)(0.05)^2(0.03) = 1.884 \times 10^{-3}\text{ J}$$

#### Example 2 (Intermediate — Capillary Height Scaling)
Water rises to $6\text{ cm}$ in a capillary tube of radius $0.2\text{ mm}$. How high will it rise in a tube of radius $0.6\text{ mm}$?
- **Solution:**
  $$h_1 r_1 = h_2 r_2 \implies h_2 = 6 \times \frac{0.2}{0.6} = 2\text{ cm}$$

#### Example 3 (Intermediate — Touching Soap Bubbles Interface)
Two soap bubbles of radii $3\text{ cm}$ and $6\text{ cm}$ stick together forming a common film. Find its radius of curvature.
- **Solution:**
  $$R = \frac{R_1 R_2}{R_2 - R_1} = \frac{3 \times 6}{6 - 3} = 6\text{ cm}$$

#### Example 4 (JEE Level — Splitting 1 Drop Into 1000 Drops)
Compare the total surface energy of $1000$ identical small water droplets with the single big drop formed when they coalesce.
- **Solution:**
  $$1000 r^3 = R^3 \implies R = 10r \implies \frac{U_{\text{small}}}{U_{\text{big}}} = \frac{1000(4\pi r^2 T)}{4\pi(10r)^2 T} = \frac{1000}{100} = 10 : 1$$

#### Example 5 (JEE Main Level — Air Bubble Pressure at Depth)
Find the excess pressure inside an air bubble of radius $0.5\text{ mm}$ above *atmospheric* pressure at depth $10\text{ cm}$ in water ($T = 0.07\text{ N/m}$, $\rho = 10^3\text{ kg/m}^3$, $g = 10\text{ m/s}^2$).
- **Solution:**
  $$P_{\text{in}} - P_0 = \rho gh + \frac{2T}{R} = 1000(10)(0.1) + \frac{2(0.07)}{5\times 10^{-4}} = 1000 + 280 = 1280\text{ Pa}$$

---

### Try These (Topic 7.4)

1. **[Conceptual]** Adding detergent (soap) to clean water:
a) Increases its surface tension
b) Decreases its surface tension
c) Leaves surface tension unchanged
d) Turns its meniscus convex

2. **[Conceptual]** A small soap bubble (radius $r_1$) and a larger soap bubble (radius $r_2 > r_1$) are connected by a hollow tube. Air flows:
a) From the large bubble into the small bubble
b) From the small bubble into the large bubble
c) Does not flow at all
d) Alternately back and forth

3. **[Conceptual]** Mercury inside a clean glass capillary tube shows a:
a) Concave meniscus and capillary rise
b) Convex meniscus and capillary fall
c) Flat meniscus
d) Concave meniscus and capillary fall

4. **[Conceptual]** If a capillary tube dipped in water is shorter than the theoretical rise height $h$, the water:
a) Overflows continuously
b) Reaches the top rim and reduces its meniscus curvature
c) Stops halfway down the tube
d) Freezes

5. **[Conceptual]** The SI unit of surface tension is:
a) $\text{N}\cdot\text{m}$
b) $\text{N/m}^2$
c) $\text{N/m}$ (or $\text{J/m}^2$)
d) $\text{Pa}\cdot\text{s}$

6. **[Conceptual]** The excess pressure inside an **air bubble** of radius $R$ immersed in a liquid of surface tension $T$ is:
a) $\frac{T}{R}$
b) $\frac{2T}{R}$
c) $\frac{4T}{R}$
d) $\frac{8T}{R}$

7. **[Conceptual]** When two small mercury droplets merge into one bigger droplet, the temperature of the drop:
a) Decreases
b) Increases (surface energy is released as heat)
c) Stays exactly the same
d) Drops to $0^\circ\text{C}$

8. **[Conceptual]** When a liquid–solid contact angle is exactly $90^\circ$, the capillary rise is:
a) Infinite
b) Maximum
c) Zero
d) Negative

9. **[Conceptual]** If the radius of a capillary tube is doubled, the vertical height of water rising in it becomes:
a) Four times
b) Double
c) Half
d) One-fourth

10. **[Conceptual]** Which dimension corresponds to surface tension $T$?
a) $[MLT^{-2}]$
b) $[MT^{-2}]$
c) $[ML^{-1}T^{-2}]$
d) $[MT^{-1}]$

11. **[JEE Main 2026 Jan — 21 January Shift 2]** Surface tension of two liquids (having the same densities), $T_1$ and $T_2$, are measured using the capillary rise method with tubes of inner radii $r_1$ and $r_2$ ($r_1 > r_2$), giving heights $h_1$ and $h_2$ (same contact angle, same liquid type). Then:
a) $h_1 > h_2$ and $T_1 = T_2$
b) $h_1 = h_2$ and $T_1 = T_2$
c) $h_1 > h_2$ and $T_1 < T_2$
d) $h_1 < h_2$ and $T_1 = T_2$

12. **[JEE Main 2026 Jan — 24 January Shift 2]** A soap bubble of surface tension $0.04\text{ N/m}$ is blown to a diameter of $7\text{ cm}$. If $(15000 - x)\,\mu\text{J}$ of work is done in blowing it further to a diameter of $14\text{ cm}$ ($\pi = \frac{22}{7}$), then the value of $x$ is:
a) $3696$
b) $7608$
c) $11304$
d) $13152$

13. **[JEE Main 2026 Jan — 22 January Shift 2]** When a straight capillary tube is placed vertically in a liquid, the liquid rises to height $h$. If the inner radius of the tube, density of the liquid, and surface tension each decrease by $1\%$, the height of the liquid changes approximately by:
a) $+1\%$
b) $-3\%$
c) $+3\%$
d) $-1\%$

14. **[JEE Main 2025 Apr]** Two water drops each of radius $r$ coalesce to form a bigger drop. If $T$ is the surface tension, the surface energy released in this process is:
a) $4\pi r^2 T\bigl(2 - 2^{2/3}\bigr)$
b) $4\pi r^2 T\bigl(2 - 2^{1/3}\bigr)$
c) $4\pi r^2 T\bigl(1 + \sqrt{2}\bigr)$
d) $4\pi r^2 T\bigl(\sqrt{2} - 1\bigr)$

15. **[JEE Main 2025 Apr]** The excess pressure inside a soap bubble $A$ in air is half the excess pressure inside another soap bubble $B$ in air. If the volume of bubble $A$ is $n$ times the volume of bubble $B$, the value of $n$ is:
a) $2$
b) $4$
c) $8$
d) $16$

### Answer Key (Topic 7.4)
1. b
2. b
3. b
4. b
5. c
6. b
7. b
8. c
9. c
10. b
11. d
12. c
13. a
14. a
15. c

### Step-by-Step Solutions (Topic 7.4)
1. **b:** Soap/detergents are surfactants that weaken surface molecular pull and lower $T$.
2. **b:** $\Delta P = \frac{4T}{r}$, so the *smaller* bubble has *higher* pressure and inflates the bigger one!
3. **b:** Mercury–glass has obtuse contact angle ($\sim 135^\circ$), creating a convex meniscus and depression.
4. **b:** Water climbs to the rim and increases radius $R'$ so $h'R' = hr$ without overflowing.
5. **c:** $T = F/L$ ($\text{N/m}$) $= \Delta U/\Delta A$ ($\text{J/m}^2$).
6. **b:** Only 1 liquid–air interface exists for a submerged air bubble.
7. **b:** Total surface area drops, converting excess surface energy into heat.
8. **c:** $\cos 90^\circ = 0 \implies h = 0$.
9. **c:** $h \propto 1/r \implies$ doubling $r$ halves $h$.
10. **b:** $[F]/[L] = [MLT^{-2}]/[L] = [MT^{-2}]$.
11. **d:** Same liquid $\implies T_1 = T_2$; since $h \propto 1/r$ and $r_1 > r_2$, $h_1 < h_2$.
12. **c:** $r_i = 0.035\text{ m}$, $r_f = 0.07\text{ m}$. $W = 8\pi T(r_f^2 - r_i^2) = 8\left(\frac{22}{7}\right)(0.04)(0.0049 - 0.001225) = 8\left(\frac{22}{7}\right)(0.04)(0.003675) = 0.003696\text{ J} = 3696\,\mu\text{J}$. Thus $x = 15000 - 3696 = 11304$.
13. **a:** $h' = \frac{0.99\,T}{(0.99\,\rho)(0.99\,r)} \cdot \frac{2\cos\theta}{g} = \frac{h}{0.99} \approx 1.01\,h$, i.e., $+1\%$.
14. **a:** Volume conservation: $R^3 = 2r^3 \implies R = 2^{1/3}r$. Energy released $= 2(4\pi r^2 T) - 4\pi R^2 T = 4\pi r^2 T(2 - 2^{2/3})$.
15. **c:** $\Delta P \propto \frac{1}{R} \implies R_A = 2R_B \implies \frac{V_A}{V_B} = \left(\frac{R_A}{R_B}\right)^3 = 8 \implies n = 8$.

---

## Topic 7.5: Thermal Expansion, Calorimetry, Latent Heat & Heat Transfer

### Full Detailed Explanation

#### Everyday Intuition
Railway tracks leave tiny gaps every few metres so hot summer sun does not buckle the steel (**thermal expansion**). Drop ice into a warm drink and the drink cools far faster than cold water alone—because melting ice quietly absorbs a gigantic gulp of hidden **latent heat** ($336\text{ kJ/kg}$!) without budging its temperature past $0^\circ\text{C}$! Finally, heat travels three ways: **conduction** along a metal spoon, **convection** through rising warm air/water currents, and **radiation** across empty space straight from the Sun!

#### Step-by-Step Concept Mechanism
1. **Temperature Scales:**
   $$\frac{C}{5} = \frac{F - 32}{9} = \frac{K - 273.15}{5} \qquad \left(\Delta F = \frac{9}{5}\Delta C = 1.8\,\Delta C\right)$$
2. **Thermal Expansion (Solids & Liquids):**
   - Linear: $\Delta L = L_0\alpha\Delta T$; Area: $\Delta A = A_0\beta\Delta T$; Volume: $\Delta V = V_0\gamma\Delta T$.
   - **Relation (isotropic solids):** $\alpha : \beta : \gamma = 1 : 2 : 3$ ($\beta = 2\alpha$, $\gamma = 3\alpha$).
   - **Thermal stress (rod clamped rigidly at both ends):** $F = Y A \alpha \Delta T$.
   - **Composite rod expansion:** $\Delta L_{\text{total}} = \Delta L_1 + \Delta L_2 = (L_1\alpha_1 + L_2\alpha_2)\Delta T$.
3. **Calorimetry & Phase Change (Zero Heat Loss):**
   - Sensible heat (temp change): $Q = mc\Delta T$.
   - Latent heat (phase change at constant $T$): $Q = mL$ ($L_{\text{ice}} = 3.36\times 10^5\text{ J/kg}$, $L_{\text{steam}} = 2.26\times 10^6\text{ J/kg}$, $c_w = 4200\text{ J/(kg}\cdot\text{K)}$, $c_{\text{ice}} = 2100\text{ J/(kg}\cdot\text{K)}$).
   - **Principle of mixtures:** $\text{Heat lost} = \text{Heat gained}$ *(ALWAYS check whether all ice melts before writing a single temperature equation!)*.
4. **Heat Transfer — Three Modes:**
   - **Conduction (Fourier's Law, steady state):**
     $$H = \frac{dQ}{dt} = \frac{KA(T_1 - T_2)}{L} = \frac{\Delta T}{R_{\text{th}}}, \qquad R_{\text{th}} = \frac{L}{KA}$$
     - Series rods: $R_{\text{eq}} = R_1 + R_2$; Parallel rods: $\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2}$.
   - **Convection:** Bulk fluid motion (sea breeze, boiling water).
   - **Radiation (Stefan–Boltzmann Law & Wien's Displacement Law):**
     - Power radiated: $P = e\sigma A T^4$ (**$T$ MUST be in kelvin!** $\sigma = 5.67\times 10^{-8}\text{ W/(m}^2\text{K}^4)$).
     - Net loss in surrounding $T_0$: $P_{\text{net}} = e\sigma A(T^4 - T_0^4)$.
     - Wien's law: $\lambda_m T = b \approx 2.9\times 10^{-3}\text{ m}\cdot\text{K}$.
   - **Newton's Law of Cooling (small $T - T_0$):**
     $$\frac{T_1 - T_2}{t} = k\left(\frac{T_1 + T_2}{2} - T_0\right)$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP75B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Water Heating Curve (-20&#x00B0;C &#x2192; 120&#x00B0;C) &amp; Thermal Resistance</text>
  <!-- Left: Heating curve -->
  <line x1="48" y1="192" x2="316" y2="192" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP75B)"/>
  <line x1="48" y1="192" x2="48" y2="50" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP75B)"/>
  <text x="320" y="196" font-size="10" fill="currentColor">Q</text>
  <text x="36" y="54" font-size="10" fill="currentColor">T</text>
  <polyline points="54,186 72,162 122,162 168,86 286,86 308,60" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <text x="42" y="165" text-anchor="end" font-size="8.6" fill="#64748B">0&#x00B0;C</text>
  <text x="42" y="90" text-anchor="end" font-size="8.6" fill="#64748B">100&#x00B0;</text>
  <text x="97" y="154" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#2563EB">m L_f</text>
  <text x="228" y="78" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#2563EB">m L_v (huge!)</text>
  <text x="148" y="128" font-size="8.2" fill="#0F9D58" transform="rotate(-58,148,128)">Water</text>
  <text x="184" y="218" text-anchor="middle" font-size="9.4" fill="#64748B">Flat plateaus = phase change (const T)</text>
  <!-- Divider -->
  <line x1="342" y1="46" x2="342" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Conduction & Radiation -->
  <text x="486" y="64" text-anchor="middle" font-size="10.8" font-weight="bold" fill="#B8860B">Conduction (Series Rods)</text>
  <rect x="366" y="78" width="110" height="30" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.5"/>
  <rect x="476" y="78" width="110" height="30" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.5"/>
  <text x="421" y="97" text-anchor="middle" font-size="9.4" font-weight="bold" fill="#2563EB">R1 = L1/K1A1</text>
  <text x="531" y="97" text-anchor="middle" font-size="9.4" font-weight="bold" fill="#DC2626">R2 = L2/K2A2</text>
  <text x="362" y="124" text-anchor="middle" font-size="8.8" fill="currentColor">T1</text>
  <text x="476" y="124" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#B8860B">T_j</text>
  <text x="590" y="124" text-anchor="middle" font-size="8.8" fill="currentColor">T2</text>
  <text x="480" y="146" text-anchor="middle" font-size="9.4" font-weight="bold" fill="currentColor">(T1 - T_j)/R1 = (T_j - T2)/R2</text>
  <line x1="364" y1="162" x2="606" y2="162" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="486" y="184" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#0F9D58">Radiation: P = e &#x03C3; A T&#x2074; (T in K!)</text>
  <text x="486" y="206" text-anchor="middle" font-size="9.4" fill="currentColor">Wien: &#x03BB;_m T = b   |   &#x03B1;:&#x03B2;:&#x03B3; = 1:2:3</text>
</svg>

#### Formulas, Symbols & Conditions
- **Expansion:** $\Delta L = L_0\alpha\Delta T$, $\beta = 2\alpha$, $\gamma = 3\alpha$; **Thermal stress:** $F = YA\alpha\Delta T$
- **Calorimetry:** $Q = mc\Delta T$, $Q = mL$
- **Conduction:** $H = \frac{KA\Delta T}{L} = \frac{\Delta T}{R_{\text{th}}}$
- **Radiation:** $P = e\sigma A T^4$ ($T$ in K); **Wien:** $\lambda_m T = b$
- **Newton's cooling:** $\frac{T_1 - T_2}{t} = k\left(\frac{T_1 + T_2}{2} - T_0\right)$

#### Common Mistakes & Traps
1. **Using $^\circ\text{C}$ instead of kelvin in $P = e\sigma A T^4$:** A $1727^\circ\text{C}$ filament is **$2000\text{ K}$**—plugging $1727$ destroys the answer!
2. **Adding $+32$ when converting temperature *DIFFERENCES* $\Delta C \to \Delta F$:** Differences drop the $32$: $\Delta F = 1.8\,\Delta C$!
3. **Forgetting to check if all ice melts in mixture problems:** Always compare $Q_{\text{available}}$ (cooling water to $0^\circ\text{C}$) against $Q_{\text{needed}}$ (warming + melting ice to $0^\circ\text{C}$ water)!
4. **Assuming a longer conduction rod means faster heat transfer:** Resistance is $R_{\text{th}} = \frac{L}{KA}$, so longer $L$ slows heat flow!

#### JEE Main Speed Shortcuts
- **Thermal tension ratio:** Since $T = YA\alpha\Delta T$, $\frac{T_2}{T_1} = \frac{\Delta T_2}{\Delta T_1}$ instantly!
- **Waterfall temperature rise:** $mgh = mc\Delta T \implies \Delta T = \frac{gh}{c}$ (mass cancels!).

---

### Solved Examples (Topic 7.5)

#### Example 1 (Class 10 Foundation — Temperature Difference Conversion)
The temperature of a cup of tea rises by $25^\circ\text{C}$. Find the rise in Fahrenheit and in Kelvin.
- **Solution:**
  $\Delta K = 25\text{ K}$; $\Delta F = \frac{9}{5}(25) = 45^\circ\text{F}$.

#### Example 2 (Intermediate — Thermal Stress in a Clamped Steel Rod)
A steel rod ($Y = 2\times 10^{11}\text{ Pa}$, $\alpha = 1.2\times 10^{-5}/^\circ\text{C}$) is clamped rigidly between walls and heated by $50^\circ\text{C}$. Find the compressive thermal stress.
- **Solution:**
  $$\sigma = Y\alpha\Delta T = (2\times 10^{11})(1.2\times 10^{-5})(50) = 1.2 \times 10^8\text{ Pa}$$

#### Example 3 (Intermediate — Junction Temperature of Two Identical-Size Rods)
Two rods of equal length and area with $K_1 = 2K$ and $K_2 = K$ are joined in series between $100^\circ\text{C}$ and $10^\circ\text{C}$. Find the steady-state junction temperature $T_j$.
- **Solution:**
  $$2K(100 - T_j) = K(T_j - 10) \implies 200 - 2T_j = T_j - 10 \implies 3T_j = 210 \implies T_j = 70^\circ\text{C}$$

#### Example 4 (JEE Level — Stefan's Law Radiated Power Ratio)
A blackbody sphere radiates power $P$ at $300\text{ K}$. If its radius doubles and temperature doubles to $600\text{ K}$, find its new radiated power.
- **Solution:**
  $$P \propto R^2 T^4 \implies \frac{P'}{P} = (2)^2(2)^4 = 4 \times 16 = 64 \implies P' = 64P$$

#### Example 5 (JEE Main Level — Newton's Law of Cooling)
Water cools from $80^\circ\text{C}$ to $70^\circ\text{C}$ in $5\text{ min}$ in a room at $25^\circ\text{C}$. How long does it take to cool from $70^\circ\text{C}$ to $60^\circ\text{C}$?
- **Solution:**
  1. $\frac{10}{5} = k(75 - 25) = 50k$.
  2. $\frac{10}{t} = k(65 - 25) = 40k$.
  3. Divide: $\frac{t}{5} = \frac{50}{40} = 1.25 \implies t = 6.25\text{ min}$.

---

### Try These (Topic 7.5)

1. **[Conceptual]** For an isotropic solid, the ratio of linear ($\alpha$), superficial ($\beta$), and volumetric ($\gamma$) expansion coefficients is:
a) $1 : 1 : 1$
b) $1 : 2 : 3$
c) $1 : 4 : 9$
d) $3 : 2 : 1$

2. **[Conceptual]** At which temperature do Celsius and Fahrenheit thermometers read the exact same numerical value?
a) $0^\circ$
b) $-32^\circ$
c) $-40^\circ$
d) $+40^\circ$

3. **[Conceptual]** The thermal resistance of a uniform conducting rod of length $L$, area $A$, and conductivity $K$ is:
a) $\frac{KA}{L}$
b) $\frac{L}{KA}$
c) $\frac{KL}{A}$
d) $\frac{A}{KL}$

4. **[Conceptual]** According to Stefan–Boltzmann law, the radiant power emitted per unit area by a blackbody scales with absolute temperature $T$ as:
a) $T$
b) $T^2$
c) $T^3$
d) $T^4$

5. **[Conceptual]** If the surface temperature of a glowing star doubles, the wavelength $\lambda_m$ of maximum radiation intensity:
a) Doubles
b) Quadruples
c) Halves
d) Stays unchanged

6. **[Conceptual]** Which phase change at standard pressure absorbs the largest latent heat per kilogram of water?
a) Warming ice from $-10^\circ\text{C}$ to $0^\circ\text{C}$
b) Melting ice at $0^\circ\text{C}$
c) Boiling water to steam at $100^\circ\text{C}$
d) Warming water from $0^\circ\text{C}$ to $100^\circ\text{C}$

7. **[Conceptual]** A metal plate with a circular hole in its centre is heated uniformly. The diameter of the hole:
a) Shrinks
b) Expands
c) Stays the same
d) Becomes elliptical

8. **[Conceptual]** Two rods of thermal resistances $R$ and $2R$ are joined in **parallel** between fixed temperatures. Their equivalent thermal resistance is:
a) $3R$
b) $\frac{3R}{2}$
c) $\frac{2R}{3}$
d) $\frac{R}{2}$

9. **[Conceptual]** Water at $4^\circ\text{C}$ exhibits anomalous expansion: if it is cooled from $4^\circ\text{C}$ to $0^\circ\text{C}$, its density:
a) Increases
b) Decreases
c) Stays constant
d) Drops to zero

10. **[Conceptual]** Which mode of heat transfer requires NO material medium at all?
a) Conduction
b) Convection
c) Radiation
d) All three require a medium

11. **[JEE Main 2026 Jan — 21 January Shift 1]** An aluminium rod and a steel rod of equal length ($60\text{ cm}$ each) and cross-section are joined end-to-end to make total length $120\text{ cm}$ at $30^\circ\text{C}$ ($\alpha_{\text{Al}} = 24 \times 10^{-6}/^\circ\text{C}$, $\alpha_{\text{steel}} = 1.2 \times 10^{-5}/^\circ\text{C}$). The total length at $100^\circ\text{C}$ is:
a) $120.20\text{ cm}$
b) $120.15\text{ cm}$
c) $120.06\text{ cm}$
d) $120.03\text{ cm}$

12. **[JEE Main 2026 Jan — 21 January Shift 1]** A gas geyser heats water flowing at $5.0\text{ L/min}$ from $27^\circ\text{C}$ to $87^\circ\text{C}$ ($c = 4200\text{ J/(kg}\cdot{}^\circ\text{C)}$, heat of combustion $= 5.0 \times 10^4\text{ J/g}$). The rate of gas consumption is:
a) $0.42\text{ g/s}$
b) $2.1\text{ g/s}$
c) $0.21\text{ g/s}$
d) $4.2\text{ g/s}$

13. **[JEE Main 2026 Jan — 28 January Shift 1]** $10\text{ kg}$ of ice at $-10^\circ\text{C}$ is added to $100\text{ kg}$ of water at $25^\circ\text{C}$ in an insulated vessel ($c_{\text{ice}} = 2100$, $c_w = 4200\text{ J/(kg}\cdot{}^\circ\text{C)}$, $L_f = 3.36\times 10^5\text{ J/kg}$). The decrease in the temperature of water is:
a) $6.67^\circ\text{C}$
b) $11.6^\circ\text{C}$
c) $15^\circ\text{C}$
d) $10^\circ\text{C}$

14. **[JEE Main 2026 Jan — 24 January Shift 1]** A brass wire at $27^\circ\text{C}$ is held taut between rigid supports. Cooling it to $-43^\circ\text{C}$ creates tension $T$. To increase the tension to $1.4T$, the wire must be cooled to:
a) $-86^\circ\text{C}$
b) $-65^\circ\text{C}$
c) $-71^\circ\text{C}$
d) $-80^\circ\text{C}$

15. **[JEE Main 2025 Apr]** Water falls from a height of $200\text{ m}$ into a pool. Assuming zero heat loss ($g = 10\text{ m/s}^2$, $c = 4200\text{ J/(kg}\cdot\text{K)}$), the temperature rise of the water is:
a) $0.23\text{ K}$
b) $0.36\text{ K}$
c) $0.14\text{ K}$
d) $0.48\text{ K}$

### Answer Key (Topic 7.5)
1. b
2. c
3. b
4. d
5. c
6. c
7. b
8. c
9. b
10. c
11. b
12. a
13. d
14. c
15. d

### Step-by-Step Solutions (Topic 7.5)
1. **b:** $\beta = 2\alpha$ and $\gamma = 3\alpha \implies 1 : 2 : 3$.
2. **c:** $\frac{x}{5} = \frac{x-32}{9} \implies 9x = 5x - 160 \implies x = -40$.
3. **b:** Analogous to Ohm's law: $H = \frac{\Delta T}{R_{\text{th}}} \implies R_{\text{th}} = \frac{L}{KA}$.
4. **d:** Stefan–Boltzmann law: $E = \sigma T^4$.
5. **c:** Wien's law: $\lambda_m T = b \implies$ doubling $T$ halves $\lambda_m$.
6. **c:** Latent heat of vaporization of water ($\approx 2260\text{ kJ/kg}$) is nearly $7\times$ fusion!
7. **b:** Thermal expansion acts like photographic magnification—holes expand identically to solid material!
8. **c:** $R_{\text{eq}} = \frac{R(2R)}{R + 2R} = \frac{2R}{3}$.
9. **b:** Water has maximum density at $4^\circ\text{C}$, so cooling further expands it and lowers density.
10. **c:** Electromagnetic radiation travels freely through vacuum.
11. **b:** $\Delta T = 70^\circ\text{C}$. $\Delta L = 60(24 + 12)\times 10^{-6}(70) = 60(36)(70)\times 10^{-6} = 0.1512\text{ cm}$. Total $= 120.15\text{ cm}$.
12. **a:** $Q/t = \left(\frac{5}{60}\right)(4200)(60) = 21000\text{ J/s}$. Gas rate $= \frac{21000}{5.0\times 10^4} = 0.42\text{ g/s}$.
13. **d:** Heat needed to warm & melt ice $= 10(2100)(10) + 10(3.36\times 10^5) = 3.57\times 10^6\text{ J}$. Heat from cooling $100\text{ kg}$ water to $0^\circ\text{C}$ $= 100(4200)(25) = 10.5\times 10^6\text{ J}$. Leftover $= 6.93\times 10^6\text{ J}$ warms $110\text{ kg}$ water: $T_f = \frac{6.93\times 10^6}{110\times 4200} = 15^\circ\text{C}$. Drop $= 25 - 15 = 10^\circ\text{C}$.
14. **c:** $\Delta T_1 = 27 - (-43) = 70^\circ\text{C}$. $\Delta T_2 = 1.4 \times 70 = 98^\circ\text{C}$. Final temp $= 27 - 98 = -71^\circ\text{C}$.
15. **d:** $\Delta T = \frac{gh}{c} = \frac{10\times 200}{4200} = \frac{10}{21} \approx 0.48\text{ K}$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2025 Apr]** A solid steel ball of diameter $3.6\text{ mm}$ attains terminal velocity $2.45 \times 10^{-2}\text{ m/s}$ falling through oil of density $925\text{ kg/m}^3$ ($\rho_{\text{steel}} = 7825\text{ kg/m}^3$, $g = 9.8\text{ m/s}^2$). The viscosity of the oil (in SI unit) is:
a) $2.18$
b) $2.38$
c) $1.68$
d) $1.99$

2. **[JEE Main 2025 Apr]** Two square slabs of different materials with equal side $\ell$ and thicknesses $d_1, d_2$ ($d_2 = 2d_1$) fixed at their bottom edges receive equal shearing force on their narrow faces. If $\theta_2 = 2\theta_1$ and $\eta_1 = 4 \times 10^9\text{ N/m}^2$, then $\eta_2 = x \times 10^9\text{ N/m}^2$, where $x$ is:
a) $1$
b) $2$
c) $4$
d) $8$

3. **[JEE Main 2025 Apr]** A vertical cylindrical rod of length $1\text{ m}$ and radius $4\text{ cm}$ is subjected to a shearing force of $10^5\text{ N}$ at its top face ($G = 10^{10}\text{ N/m}^2$). The angular deformation $\theta$ (in rad) is:
a) $\frac{1}{160\pi}$
b) $\frac{1}{4\pi}$
c) $\frac{1}{40\pi}$
d) $\frac{1}{2\pi}$

4. **[JEE Main 2025 Apr]** A rectangular sheet ($9\text{ cm}\times 4\text{ cm}$, mass $0.1\text{ kg}$, $c = 900\text{ J/(kg}\cdot\text{K)}$, $\alpha = 3.1\times 10^{-5}\text{ K}^{-1}$) receives $8.1 \times 10^2\text{ J}$ of heat. The change in area of the sheet is:
a) $2.0 \times 10^{-6}\text{ m}^2$
b) $3.0 \times 10^{-7}\text{ m}^2$
c) $6.0 \times 10^{-7}\text{ m}^2$
d) $4.0 \times 10^{-7}\text{ m}^2$

5. **[JEE Main 2025 Apr]** Two cylindrical rods $A$ and $B$ joined in series have $\frac{L_A}{L_B} = \frac{1}{2}$, $\frac{r_A}{r_B} = 2$, and $\frac{K_A}{K_B} = \frac{1}{2}$. With free ends held at $400\text{ K}$ and $200\text{ K}$, the steady-state interface temperature is:
a) $240\text{ K}$
b) $300\text{ K}$
c) $340\text{ K}$
d) $360\text{ K}$

6. **[JEE Main 2025 Jan]** A tube narrows from radius $2\text{ cm}$ at point $1$ to radius $1\text{ cm}$ at point $2$. If water enters at $2\text{ m/s}$ at point $1$, its speed leaving point $2$ is:
a) $4\text{ m/s}$
b) $2\text{ m/s}$
c) $6\text{ m/s}$
d) $8\text{ m/s}$

7. **[JEE Main 2025 Jan]** Two soap bubbles of radii $2\text{ cm}$ and $4\text{ cm}$ are in contact with each other. The radius of curvature of their common interface (in cm) is:
a) $2\text{ cm}$
b) $3\text{ cm}$
c) $4\text{ cm}$
d) $6\text{ cm}$

8. **[JEE Main 2025 Jan]** Statement I: Hot water flows faster than cold water.
Statement II: Soap water has higher surface tension compared to fresh water.
Choose the correct answer:
a) Statement I is true but Statement II is false
b) Statement I is false but Statement II is true
c) Both Statement I and Statement II are false
d) Both Statement I and Statement II are true

9. **[JEE Main 2025 Jan]** In a hydraulic lift, input piston area is $6\text{ cm}^2$ and output piston area is $1500\text{ cm}^2$. If $100\text{ N}$ pushes the input piston to raise the output piston by $20\text{ cm}$, the work done is:
a) $2\text{ kJ}$
b) $5\text{ kJ}$
c) $10\text{ kJ}$
d) $25\text{ kJ}$

10. **[JEE Main 2025 Jan]** A pressure gauge on a horizontal water pipe reads $P_1$ when its valve is closed and drops to $P_2$ when opened. The speed of flowing water is proportional to:
a) $P_1 - P_2$
b) $(P_1 - P_2)^4$
c) $(P_1 - P_2)^2$
d) $\sqrt{P_1 - P_2}$

11. **[JEE Main 2025 Jan]** An air bubble of radius $1.0\text{ mm}$ sits $20\text{ cm}$ below the surface of a liquid ($T = 0.095\text{ J/m}^2$, $\rho = 10^3\text{ kg/m}^3$, $g = 10\text{ m/s}^2$). Pressure inside minus atmospheric pressure (in $\text{N/m}^2$) is:
a) $2000$
b) $2095$
c) $2190$
d) $2380$

12. **[JEE Main 2025 Jan]** Breaking a big water drop into $27$ equal small drops takes $10\text{ J}$. Breaking the same big drop into $64$ equal small drops takes:
a) $15\text{ J}$
b) $5\text{ J}$
c) $20\text{ J}$
d) $10\text{ J}$

13. **[JEE Main 2025 Jan]** An air bubble of radius $0.1\text{ cm}$ sits $20\text{ cm}$ below a liquid ($\rho = 1000\text{ kg/m}^3$, $g = 10\text{ m/s}^2$). If pressure inside exceeds atmospheric pressure by $2100\text{ N/m}^2$, the liquid's surface tension (in SI unit) is:
a) $0.1$
b) $0.05$
c) $0.02$
d) $0.25$

14. **[JEE Main 2025 Jan]** A solid copper cube of edge $10\text{ cm}$ ($B = 1.4 \times 10^{11}\text{ N/m}^2$) experiences hydraulic pressure $7 \times 10^6\text{ Pa}$. Its volume contraction is:
a) $25\text{ mm}^3$
b) $50\text{ mm}^3$
c) $75\text{ mm}^3$
d) $100\text{ mm}^3$

15. **[JEE Main 2025 Jan]** The pressure increase needed to compress water ($B = 2.15 \times 10^9\text{ N/m}^2$) by $0.2\%$ in volume is $P \times 10^5\text{ N/m}^2$, where $P$ is:
a) $21.5$
b) $43$
c) $86$
d) $4.3$

16. **[JEE Main 2025 Jan]** Fractional compression $\frac{\Delta V}{V}$ (in $\%$) of water at depth $2.5\text{ km}$ in the ocean ($B = 2\times 10^9\text{ Pa}$, $\rho = 10^3\text{ kg/m}^3$, $g = 10\text{ m/s}^2$) is:
a) $1.25$
b) $1.0$
c) $1.75$
d) $1.5$

17. **[JEE Main 2025 Jan]** Transforming $10^{-3}\text{ kg}$ of ice at $-10^\circ\text{C}$ into steam at $110^\circ\text{C}$ ($c_{\text{ice}}=2100$, $c_w=4180$, $c_s=1920\text{ J/(kg}\cdot\text{K)}$, $L_f=3.35\times 10^5$, $L_v=2.25\times 10^6\text{ J/kg}$) requires total heat close to:
a) $3043\text{ J}$
b) $3024\text{ J}$
c) $3003\text{ J}$
d) $3022\text{ J}$

18. **[JEE Main 2025 Jan]** A lead bullet at $300\text{ K}$ penetrates a wooden block, warms to its melting point $600\text{ K}$, and melts completely using $625\text{ J}$ ($c = 125\text{ J/(kg}\cdot\text{K)}$, $L_f = 2.5\times 10^4\text{ J/kg}$). The bullet's mass is:
a) $10\text{ g}$
b) $20\text{ g}$
c) $5\text{ g}$
d) $15\text{ g}$

19. **[JEE Main 2025 Jan]** Two spheres of the same material have radii $0.2\text{ m}$ (at $800\text{ K}$, radiating power $E$) and $0.8\text{ m}$ (at $400\text{ K}$). Ignoring surrounding temperature, the power radiated by the bigger sphere is:
a) $16E$
b) $E$
c) $64E$
d) $256E$

20. **[JEE Main 2024 Apr — 04 Apr Shift 1]** On the Celsius scale, a body's temperature rises by $40^\circ\text{C}$. The corresponding rise on the Fahrenheit scale is:
a) $68^\circ\text{F}$
b) $75^\circ\text{F}$
c) $72^\circ\text{F}$
d) $70^\circ\text{F}$

21. **[Practice]** A steel wire ($Y = 2\times 10^{11}\text{ Pa}$) of length $4\text{ m}$ and area $2\text{ mm}^2$ stretches by $1\text{ mm}$. The tensile force applied is:
a) $50\text{ N}$
b) $100\text{ N}$
c) $200\text{ N}$
d) $400\text{ N}$

22. **[Practice]** A cube floats in water with $30\%$ of its volume above the surface. Its density is:
a) $300\text{ kg/m}^3$
b) $500\text{ kg/m}^3$
c) $700\text{ kg/m}^3$
d) $900\text{ kg/m}^3$

23. **[Practice]** A water tank of height $10\text{ m}$ has a hole at depth $2\text{ m}$ below the top. Horizontal distance where the water stream hits the ground is:
a) $4\text{ m}$
b) $6\text{ m}$
c) $8\text{ m}$
d) $10\text{ m}$

24. **[Practice]** A glass capillary rises $8\text{ cm}$ vertically in water. If tilted by $60^\circ$ to the vertical, the length of water column inside the tube becomes:
a) $4\text{ cm}$
b) $8\text{ cm}$
c) $12\text{ cm}$
d) $16\text{ cm}$

25. **[Practice]** Ratio of excess pressures inside two soap bubbles of radii $1\text{ cm}$ and $3\text{ cm}$ is:
a) $1 : 3$
b) $3 : 1$
c) $1 : 9$
d) $9 : 1$

26. **[Practice]** A uniform copper wire of length $L$ hangs vertically under its own weight ($\rho = 9\times 10^3\text{ kg/m}^3$, $Y = 1.2\times 10^{11}\text{ Pa}$, $g = 10\text{ m/s}^2$). If $L = 20\text{ m}$, its elongation is:
a) $0.15\text{ mm}$
b) $0.30\text{ mm}$
c) $0.60\text{ mm}$
d) $1.5\text{ mm}$

27. **[Practice]** A spherical body weighs $100\text{ N}$ in air and $80\text{ N}$ in water ($\rho_w = 1000\text{ kg/m}^3$). Its density is:
a) $2000\text{ kg/m}^3$
b) $4000\text{ kg/m}^3$
c) $5000\text{ kg/m}^3$
d) $8000\text{ kg/m}^3$

28. **[Practice]** Two identical cylindrical rods of conductivities $K$ and $3K$ joined in parallel between $100^\circ\text{C}$ and $0^\circ\text{C}$ have effective conductivity:
a) $1.5K$
b) $2K$
c) $3K$
d) $4K$

29. **[Practice]** Same two rods ($K$ and $3K$, equal length and area) joined in **series** have effective conductivity:
a) $1.5K$
b) $2K$
c) $1.2K$
d) $4K$

30. **[Practice]** A blackbody cools from $60^\circ\text{C}$ to $50^\circ\text{C}$ in $4\text{ min}$ in a $30^\circ\text{C}$ room. Time to cool from $50^\circ\text{C}$ to $40^\circ\text{C}$ is:
a) $4\text{ min}$
b) $5.5\text{ min}$
c) $6.67\text{ min}$
d) $8\text{ min}$

31. **[Practice]** $50\text{ g}$ of steam at $100^\circ\text{C}$ condenses completely to water at $100^\circ\text{C}$ ($L_v = 540\text{ cal/g}$). Heat released is:
a) $5.4\text{ kcal}$
b) $10.8\text{ kcal}$
c) $27\text{ kcal}$
d) $54\text{ kcal}$

32. **[Practice]** A wire stretches by $0.2\%$ under stress. If $Y = 10^{11}\text{ Pa}$, the elastic energy stored per unit volume is:
a) $10^5\text{ J/m}^3$
b) $2\times 10^5\text{ J/m}^3$
c) $4\times 10^5\text{ J/m}^3$
d) $10^6\text{ J/m}^3$

33. **[Practice]** A star's emission peaks at wavelength $500\text{ nm}$ while the Sun's peaks at $600\text{ nm}$. Ratio of star's surface temperature to Sun's is:
a) $5 : 6$
b) $6 : 5$
c) $25 : 36$
d) $36 : 25$

34. **[Practice]** Two identical soap bubbles of radii $r$ each merge under isothermal conditions into one big bubble of radius $R$ (ignore $P_0$, or in vacuum!). Since total surface area shrinks? In vacuum ($PV = \text{const}$): $R$ equals:
a) $2^{1/3}r$
b) $\sqrt{2}\,r$
c) $2r$
d) $2^{1/2}r$

35. **[Practice]** A liquid of density $800\text{ kg/m}^3$ flows through a horizontal pipe from pressure $5\times 10^4\text{ Pa}$ ($v_1 = 2\text{ m/s}$) to a narrow section at $v_2 = 5\text{ m/s}$. Pressure at the narrow section is:
a) $3.86\times 10^4\text{ Pa}$
b) $4.16\times 10^4\text{ Pa}$
c) $4.50\times 10^4\text{ Pa}$
d) $5.84\times 10^4\text{ Pa}$

36. **[Practice]** A steel tape measures correctly at $20^\circ\text{C}$. On a hot day at $40^\circ\text{C}$ ($\alpha = 1.2\times 10^{-5}/^\circ\text{C}$), a measured $100\text{ m}$ length is actually:
a) $100.024\text{ m}$
b) $99.976\text{ m}$
c) $100.048\text{ m}$
d) $100.24\text{ m}$

37. **[Practice]** Two thin rods of equal length made of brass ($\alpha_1$) and steel ($\alpha_2 < \alpha_1$) are clamped together as a bimetallic strip. Upon heating, the strip bends with:
a) Brass on the inner (concave) side
b) Brass on the outer (convex) side
c) Remains straight
d) Twists helically

38. **[Practice]** Work done in raising a $1\text{ cm}$ soap film on a U-frame of width $10\text{ cm}$ by $2\text{ cm}$ ($T = 0.03\text{ N/m}$) is:
a) $6\times 10^{-5}\text{ J}$
b) $1.2\times 10^{-4}\text{ J}$
c) $3\times 10^{-5}\text{ J}$
d) $2.4\times 10^{-4}\text{ J}$

39. **[Practice]** Which of these quantities has the same dimensions as pressure?
a) Surface tension
b) Viscosity
c) Bulk modulus
d) Strain

40. **[Practice]** An open glass tank of area $A$ drains through a tiny hole of area $a$ near the bottom. If initial depth is $H$, the initial downward speed of the top water surface is:
a) $\sqrt{2gH}$
b) $\frac{a}{A}\sqrt{2gH}$
c) $\frac{A}{a}\sqrt{2gH}$
d) $\sqrt{\frac{a}{A}2gH}$

### Answer Key (Unit-End Practice Set)
1. d
2. a
3. a
4. a
5. d
6. d
7. c
8. a
9. b
10. d
11. c
12. a
13. b
14. b
15. b
16. a
17. a
18. a
19. b
20. c
21. b
22. c
23. c
24. d
25. b
26. a
27. c
28. b
29. a
30. c
31. c
32. b
33. b
34. b
35. b
36. a
37. b
38. b
39. c
40. b

### Detailed Explanations (Unit-End Practice Set)
1. **d:** $r = 1.8\times 10^{-3}\text{ m}$. $\eta = \frac{2(7825 - 925)(1.8\times 10^{-3})^2(9.8)}{9(2.45\times 10^{-2})} = \frac{2(6900)(3.24\times 10^{-6})(9.8)}{0.2205} \approx 1.99\text{ Pa}\cdot\text{s}$.
2. **a:** $\theta = \frac{F}{(\ell d)\eta} \propto \frac{1}{d\eta}$. With $d_2 = 2d_1$ and $\theta_2 = 2\theta_1$: $2 = \frac{\eta_1}{2\eta_2} \implies \eta_2 = \frac{\eta_1}{4} = 1\times 10^9\text{ N/m}^2 \implies x = 1$.
3. **a:** $\theta = \frac{F}{\pi r^2 G} = \frac{10^5}{\pi(16\times 10^{-4})(10^{10})} = \frac{1}{160\pi}\text{ rad}$.
4. **a:** $\Delta T = \frac{Q}{mc} = \frac{810}{0.1(900)} = 9\text{ K}$. $\Delta A = A_0(2\alpha)\Delta T = (36\times 10^{-4})(6.2\times 10^{-5})(9) \approx 2.0\times 10^{-6}\text{ m}^2$.
5. **d:** Thermal resistance ratio $\frac{R_A}{R_B} = \frac{L_A}{L_B}\frac{r_B^2}{r_A^2}\frac{K_B}{K_A} = \left(\frac{1}{2}\right)\left(\frac{1}{4}\right)(2) = \frac{1}{4}$. So $\frac{400 - T}{T - 200} = \frac{1}{4} \implies 1600 - 4T = T - 200 \implies T = 360\text{ K}$.
6. **d:** $v_2 = v_1(r_1/r_2)^2 = 2(2/1)^2 = 8\text{ m/s}$.
7. **c:** $R_c = \frac{R_1 R_2}{R_2 - R_1} = \frac{2\times 4}{4 - 2} = 4\text{ cm}$.
8. **a:** Hot water has lower viscosity so flows faster (Statement I true). Soap lowers surface tension (Statement II false).
9. **b:** $F_2 = 100\times \frac{1500}{6} = 25000\text{ N}$. Work $= F_2 d_2 = 25000\times 0.2 = 5000\text{ J} = 5\text{ kJ}$.
10. **d:** By Bernoulli: $P_1 - P_2 = \frac{1}{2}\rho v^2 \implies v \propto \sqrt{P_1 - P_2}$.
11. **c:** $\Delta P = \rho gh + \frac{2T}{r} = 1000(10)(0.2) + \frac{2(0.095)}{10^{-3}} = 2000 + 190 = 2190\text{ N/m}^2$.
12. **a:** $W \propto n^{1/3} - 1$. Ratio $\frac{W_{64}}{W_{27}} = \frac{4-1}{3-1} = \frac{3}{2} \implies W_{64} = 15\text{ J}$.
13. **b:** $\rho gh = 2000\text{ N/m}^2$, so $\frac{2T}{r} = 2100 - 2000 = 100 \implies T = \frac{100(10^{-3})}{2} = 0.05\text{ N/m}$.
14. **b:** $V = (0.1)^3 = 10^{-3}\text{ m}^3$. $\Delta V = \frac{(7\times 10^6)(10^{-3})}{1.4\times 10^{11}} = 5\times 10^{-8}\text{ m}^3 = 50\text{ mm}^3$.
15. **b:** $\Delta P = B\frac{\Delta V}{V} = 2.15\times 10^9 \times 0.002 = 4.3\times 10^6 = 43\times 10^5\text{ N/m}^2 \implies P = 43$.
16. **a:** $\frac{\Delta V}{V}\times 100\% = \frac{1000(10)(2500)}{2\times 10^9}\times 100\% = 1.25\%$.
17. **a:** Sum: $21 + 335 + 418 + 2250 + 19.2 = 3043.2\text{ J} \approx 3043\text{ J}$.
18. **a:** $625 = m(125\times 300 + 25000) = 62500\,m \implies m = 0.01\text{ kg} = 10\text{ g}$.
19. **b:** $P \propto R^2 T^4$. Ratio $\frac{P_2}{P_1} = \left(\frac{0.8}{0.2}\right)^2\left(\frac{400}{800}\right)^4 = 16 \times \frac{1}{16} = 1 \implies P_2 = E$.
20. **c:** $\Delta F = \frac{9}{5}(40) = 72^\circ\text{F}$.
21. **b:** $F = \frac{YA\Delta L}{L} = \frac{(2\times 10^{11})(2\times 10^{-6})(10^{-3})}{4} = 100\text{ N}$.
22. **c:** $70\%$ submerged $\implies \rho_b = 0.7 \times 1000 = 700\text{ kg/m}^3$.
23. **c:** $R = 2\sqrt{h(H-h)} = 2\sqrt{2\times 8} = 2(4) = 8\text{ m}$.
24. **d:** $\ell = \frac{h}{\cos 60^\circ} = \frac{8}{0.5} = 16\text{ cm}$.
25. **b:** $\frac{\Delta P_1}{\Delta P_2} = \frac{r_2}{r_1} = 3 : 1$.
26. **a:** $\Delta L = \frac{\rho g L^2}{2Y} = \frac{9000(10)(400)}{2.4\times 10^{11}} = 1.5\times 10^{-4}\text{ m} = 0.15\text{ mm}$.
27. **c:** $\rho = \rho_w\frac{W_{\text{air}}}{W_{\text{air}} - W_w} = 1000\left(\frac{100}{20}\right) = 5000\text{ kg/m}^3$.
28. **b:** Parallel: $K_{\text{eff}} = \frac{K + 3K}{2} = 2K$.
29. **a:** Series: $K_{\text{eff}} = \frac{2K(3K)}{K + 3K} = \frac{6}{4}K = 1.5K$.
30. **c:** $\frac{10}{4} = k(55-30) = 25k$; $\frac{10}{t} = k(45-30) = 15k \implies t = 4\left(\frac{25}{15}\right) = 6.67\text{ min}$.
31. **c:** $Q = mL_v = 50 \times 540 = 27000\text{ cal} = 27\text{ kcal}$.
32. **b:** $u = \frac{1}{2}(10^{11})(2\times 10^{-3})^2 = 2\times 10^5\text{ J/m}^3$.
33. **b:** $\frac{T_{\text{star}}}{T_{\text{Sun}}} = \frac{600}{500} = 6 : 5$.
34. **b:** In vacuum ($P = 4T/r$): $\left(\frac{4T}{R}\right)\left(\frac{4}{3}\pi R^3\right) = 2\left(\frac{4T}{r}\right)\left(\frac{4}{3}\pi r^3\right) \implies R^2 = 2r^2 \implies R = \sqrt{2}\,r$!
35. **b:** $P_2 = P_1 - \frac{1}{2}\rho(v_2^2 - v_1^2) = 50000 - 400(25 - 4) = 50000 - 8400 = 4.16\times 10^4\text{ Pa}$.
36. **a:** Scale expands, so true length is larger: $100(1 + 1.2\times 10^{-5}\times 20) = 100.024\text{ m}$.
37. **b:** Brass expands more, so it takes the longer outer (convex) curve!
38. **b:** Film has **2** surfaces: $\Delta A = 2(0.10 \times 0.02) = 4\times 10^{-3}\text{ m}^2$. $W = 0.03 \times 4\times 10^{-3} = 1.2\times 10^{-4}\text{ J}$.
39. **c:** Bulk modulus $B = -\Delta P / (\Delta V/V)$ shares exact pressure dimensions $[ML^{-1}T^{-2}]$.
40. **b:** By continuity, $A v_{\text{top}} = a v_{\text{hole}} = a\sqrt{2gH} \implies v_{\text{top}} = \frac{a}{A}\sqrt{2gH}$.
