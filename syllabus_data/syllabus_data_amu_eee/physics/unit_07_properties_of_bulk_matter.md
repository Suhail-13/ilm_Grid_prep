# Unit 7: Properties of Bulk Matter (Class 11 — Sequence 07 of 19)

## Complete List of AMUEEE Topics in Unit 7

- Topic 7.1: Elastic behaviour, Stress-strain relationship, Hooke's law, Young's modulus, bulk modulus, shear, modulus of rigidity.
- Topic 7.2: Pressure due to a fluid column; Pascal's law and its applications (hydraulic lift and hydraulic brakes). Effect of gravity on fluid pressure.
- Topic 7.3: Viscosity, Stokes' law, terminal velocity, streamline and turbulent flow. Bernoulli's theorem and its applications.
- Topic 7.4: Surface energy and surface tension, angle of contact, application of surface tension ideas to drops, bubbles and capillary rise.
- Topic 7.5: Heat, temperature, thermal expansion; change of state—latent heat. Heat transfer—conduction, convection and radiation, thermal conductivity.

---

## Topic 7.1: Elastic Behaviour, Stress-Strain Relationship, Hooke's Law, and Elastic Moduli

### Full Detailed Explanation

#### Everyday Intuition
Stretch a rubber band and let go—it snaps right back to its original length. Bend a steel ruler slightly and release it—it snaps back too! Now squeeze a lump of wet clay—it stays squashed forever. The ability of a solid to regain its original shape and size after the deforming force is removed is called **Elasticity**. Surprisingly, in Physics, **steel is much more elastic than rubber** because steel resists deformation far more strongly and snaps back with a much larger restoring force!

#### Step-by-Step Concept Mechanism
1. **Stress ($\sigma$):**
   - The internal restoring force developed per unit cross-sectional area of a deformed body:
$$\text{Stress} = \frac{F}{A}$$
   - SI unit: $\text{N/m}^{2}$ (or pascal, $\text{Pa}$), same as pressure.
2. **Strain ($\epsilon$):**
   - The fractional change in dimension (length, volume, or shape):
     * Longitudinal strain $= \frac{\Delta L}{L}$
     * Volumetric strain $= \frac{\Delta V}{V}$
     * Shear strain $= \frac{\Delta x}{L} = \theta$ (angle of shear in radians)
   - Strain is **dimensionless** and has **no unit**.
3. **Hooke's Law:**
   - Within the elastic limit (proportional limit), **stress is directly proportional to strain**:
$$\text{Stress} = E \times \text{Strain}$$
   - The proportionality constant $E$ is called the **Modulus of Elasticity**. It depends ONLY on the **material and temperature**, NOT on the length or thickness of the wire!
4. **Three Moduli of Elasticity:**
   - **Young's Modulus ($Y$)** (for solids—stretching/compressing):
$$Y = \frac{\text{Longitudinal Stress}}{\text{Longitudinal Strain}} = \frac{F/A}{\Delta L/L} = \frac{FL}{A \Delta L}$$
   - **Bulk Modulus ($B$)** (for solids, liquids, and gases—volume change):
$$B = -\frac{\Delta P}{\Delta V / V}$$
     (Minus sign shows that increasing pressure $\Delta P$ decreases volume $\Delta V$. Reciprocal $1/B$ is called **Compressibility**.)
   - **Shear Modulus / Modulus of Rigidity ($\eta$ or $G$)** (for solids only—shape change):
$$\eta = \frac{\text{Tangential Stress}}{\text{Shear Strain}} = \frac{F/A}{\theta}$$
5. **Poisson's Ratio ($\sigma$):**
   - When you stretch a wire, it becomes slightly thinner. The ratio of lateral strain to longitudinal strain is Poisson's ratio:
$$\sigma = -\frac{\Delta r / r}{\Delta L / L}$$
   - Theoretical range: $-1$ to $0.5$. Practical range for real metals: **$0$ to $0.5$**.
6. **Elastic Potential Energy Stored in a Stretched Wire:**
   - Energy per unit volume (Energy density):
$$u = \frac{1}{2} \times \text{Stress} \times \text{Strain} = \frac{1}{2} Y (\text{Strain})^{2} = \frac{(\text{Stress})^{2}}{2Y}$$

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="175" fill="#ffffff"/>
  <line x1="45" y1="145" x2="325" y2="145" stroke="#0f172a" stroke-width="2"/>
  <line x1="45" y1="145" x2="45" y2="20" stroke="#0f172a" stroke-width="2"/>
  <!-- Stress-Strain Curve -->
  <path d="M 45 145 L 115 65 Q 140 50 170 60 Q 220 25 265 40 Q 290 50 300 65" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <!-- Points -->
  <circle cx="115" cy="65" r="3.5" fill="#16a34a"/>
  <circle cx="240" cy="37" r="3.5" fill="#dc2626"/>
  <circle cx="300" cy="65" r="3.5" fill="#0f172a"/>
  <text x="15" y="25" font-family="sans-serif" font-size="11" fill="#0f172a">Stress</text>
  <text x="328" y="149" font-family="sans-serif" font-size="11" fill="#0f172a">Strain</text>
  <text x="108" y="55" font-family="sans-serif" font-size="10" fill="#16a34a">Elastic Limit</text>
  <text x="240" y="25" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#dc2626">Ultimate Strength</text>
  <text x="305" y="80" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#0f172a">Fracture</text>
  <text x="72" y="112" font-family="sans-serif" font-size="10" fill="#1d4ed8">Hooke's</text>
  <text x="72" y="124" font-family="sans-serif" font-size="10" fill="#1d4ed8">Region</text>
</svg>

#### Formulas, Symbols & SI Units
- Young's modulus: $Y = \frac{FL}{A\Delta L}$
- Bulk modulus: $B = -\frac{\Delta P}{\Delta V/V}$
- Elastic energy density: $u = \frac{S^{2}}{2Y}$
- $Y, B, \eta$: Moduli of elasticity, SI unit is $\text{N/m}^{2}$ (or $\text{Pa}$).
- $S$: Stress ($F/A$), SI unit is $\text{N/m}^{2}$.
- $u$: Elastic energy per unit volume, SI unit is $\text{J/m}^{3}$.

#### Common Mistakes & Traps
- **Trap 1:** Thinking breaking **stress** depends on the thickness of a wire. **Correction:** Breaking **stress** is a fixed material property, whereas breaking **force (tension)** is $F_{\text{break}} = \text{Breaking Stress} \times \pi r^{2} \propto r^{2}$! Doubling diameter makes breaking force **4 times** larger.
- **Trap 2:** Forgetting that fluids (liquids and gases) have **zero shear modulus** ($\eta = 0$) because they cannot resist tangential stress.

#### AMUEEE Speed Shortcuts
- **Wire Elongation Scaling:** Since $\Delta L = \frac{FL}{\pi r^{2} Y}$, for the same material:
$$\Delta L \propto \frac{F L}{r^{2}}$$
- **Breaking Force Scaling:** $F_{\text{break}} \propto r^{2} \propto d^{2}$.

---

### Solved Examples (Topic 7.1)

#### Example 1 (Basic Foundation)
**Question:** A steel wire of length $2\text{ m}$ and cross-sectional area $1\text{ mm}^{2}$ is stretched by a force of $100\text{ N}$. Find the elongation if $Y = 2 \times 10^{11}\text{ N/m}^{2}$.
**Solution:**
- Step 1: $A = 1\text{ mm}^{2} = 10^{-6}\text{ m}^{2}$.
- Step 2: $\Delta L = \frac{FL}{AY} = \frac{100 \times 2}{10^{-6} \times 2 \times 10^{11}} = \frac{200}{2 \times 10^{5}} = 10^{-3}\text{ m} = 1\text{ mm}$.

#### Example 2 (Application)
**Question:** A wire of cross-sectional area $A$ is stretched by $1\text{ mm}$ under a load $W$. If another wire of the same material has double the length and double the radius, how much will it stretch under the same load $W$?
**Solution:**
- Step 1: $\Delta L \propto \frac{L}{r^{2}}$.
- Step 2: $\frac{\Delta L_2}{\Delta L_1} = \frac{2L/L}{(2r/r)^{2}} = \frac{2}{4} = \frac{1}{2} \implies \Delta L_2 = 0.5\text{ mm}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A steel wire of length $4\text{ m}$ and cross-sectional area $2 \times 10^{-6}\text{ m}^{2}$ is stretched by $2\text{ mm}$. Find the elastic potential energy stored in the wire ($Y = 2 \times 10^{11}\text{ N/m}^{2}$).
**Solution:**
- Step 1: Strain $= \frac{\Delta L}{L} = \frac{2 \times 10^{-3}}{4} = 5 \times 10^{-4}$.
- Step 2: Volume $V = A L = 2 \times 10^{-6} \times 4 = 8 \times 10^{-6}\text{ m}^{3}$.
- Step 3: Energy $U = \frac{1}{2} Y (\text{Strain})^{2} V = \frac{1}{2}(2 \times 10^{11})(25 \times 10^{-8})(8 \times 10^{-6}) = 0.2\text{ J}$.

#### Example 4 (Application)
A steel wire of length $L = 2\text{ m}$ and cross-sectional area $A = 1\text{ mm}^{2}$ ($Y = 2 \times 10^{11}\text{ N/m}^{2}$) is stretched by $1\text{ mm}$. Find (a) the tension developed in the wire, and (b) the total elastic potential energy stored in it.

**Solution:**
Convert units to SI: $A = 10^{-6}\text{ m}^{2}$, $\Delta L = 10^{-3}\text{ m}$.
**(a) Tension:**
$$F = \frac{Y A \Delta L}{L} = \frac{(2 \times 10^{11})(10^{-6})(10^{-3})}{2} = 100\text{ N}$$

**(b) Total elastic potential energy:**
$$U = \frac{1}{2} F \Delta L = \frac{1}{2}(100)(10^{-3}) = 0.05\text{ J}$$

#### Example 5 (AMUEEE Entrance Level)
A wire of length $4\text{ m}$ and diameter $2\text{ mm}$ is stretched longitudinally so that its length increases by $2\text{ mm}$. If Poisson's ratio for the material of the wire is $\sigma = 0.25$, find the decrease in its diameter.

**Solution:**
Longitudinal strain:
$$\epsilon_{\text{long}} = \frac{\Delta L}{L} = \frac{2 \times 10^{-3}}{4} = 5 \times 10^{-4}$$
From the definition of Poisson's ratio $\sigma = -\frac{\Delta d / d}{\Delta L / L}$:
$$\frac{|\Delta d|}{d} = \sigma \frac{\Delta L}{L} = 0.25 \times 5 \times 10^{-4} = 1.25 \times 10^{-4}$$
Decrease in diameter:
$$|\Delta d| = (1.25 \times 10^{-4})(2\text{ mm}) = 2.5 \times 10^{-4}\text{ mm} = 0.25\ \mu\text{m}$$

---

### "Try These" Questions (Topic 7.1)
1. **[AMUEEE 2015 / 2017]** If $S$ is the stress and $Y$ is Young's modulus of the material of a wire, the energy stored in the wire per unit volume is:
   a) $\frac{S}{2Y}$
   b) $\frac{2Y}{S}$
   c) $\frac{S^{2}}{2Y}$
   d) $2S^{2}Y$

2. **[AMUEEE 2015]** A wire extends by $1\text{ mm}$ when a force is applied. Double the force is applied to another wire of the same material and length but half the radius of cross-section. The elongation of the wire in $\text{mm}$ will be:
   a) $8$
   b) $4$
   c) $2$
   d) $1$

3. **[AMUEEE 2019]** Minimum and maximum practical values of Poisson's ratio for a metal lie between:
   a) $-\infty$ to $+\infty$
   b) $0$ to $1$
   c) $-\infty$ to $1$
   d) $0$ to $0.5$

4. **[AMUEEE 2019]** A wire of diameter $1\text{ mm}$ breaks under a tension of $1000\text{ N}$. Another wire of the same material as that of the first one, but of diameter $2\text{ mm}$, breaks under a tension of:
   a) $500\text{ N}$
   b) $100\text{ N}$
   c) $1000\text{ N}$
   d) $4000\text{ N}$

5. **[Practice Question]** The bulk modulus of a perfectly rigid body is:
   a) Zero
   b) One
   c) Infinite
   d) Negative

6. **[Practice Question]** Which of the following substances has the highest Young's modulus?
   a) Rubber
   b) Wood
   c) Steel
   d) Water

7. **[Practice Question]** If a wire is cut into two equal halves, the Young's modulus of each half:
   a) Becomes half
   b) Becomes double
   c) Remains unchanged
   d) Becomes one-fourth

8. **[AMUEEE Pattern Practice]** The Young modulus of a metal is $Y$, its bulk modulus is $B$, and its shear modulus is $\eta$. The correct relation connecting $Y, B,$ and $\eta$ is:
   a) $\frac{9}{Y} = \frac{1}{B} + \frac{3}{\eta}$
   b) $\frac{3}{Y} = \frac{1}{B} + \frac{9}{\eta}$
   c) $\frac{1}{Y} = \frac{1}{B} + \frac{1}{\eta}$
   d) $Y = B + \eta$

9. **[Practice Question]** The SI unit of modulus of elasticity is the same as that of:
   a) Strain
   b) Force
   c) Pressure
   d) Energy

10. **[Practice Question]** The theoretical range of Poisson ratio $\sigma$ for a homogeneous isotropic material is:
   a) $0 \le \sigma \le 0.5$
   b) $-1 \le \sigma \le 0.5$
   c) $-0.5 \le \sigma \le 1$
   d) $0 \le \sigma \le 1$

11. **[Practice Question]** A wire stretched by a force $F$ obeys Hooke law and extends by $x$. The elastic energy stored in the wire is:
   a) $Fx$
   b) $\frac{1}{2}Fx$
   c) $\frac{1}{4}Fx$
   d) $2Fx$

12. **[Practice Question]** A wire is loaded beyond its elastic limit and then unloaded. The work done in stretching is not fully recovered because:
   a) Gravity reverses direction
   b) Part of the energy is dissipated as heat during permanent deformation (elastic hysteresis)
   c) Young modulus becomes infinite
   d) Volume drops to zero

13. **[Practice Question]** The shear modulus (modulus of rigidity) of an ideal liquid is:
   a) Infinite
   b) Unity
   c) Zero
   d) Equal to its bulk modulus

14. **[Practice Question]** Two wires of the same material have lengths in the ratio $1 : 2$ and radii in the ratio $2 : 1$. Under the same stretching force, the ratio of their elongations is:
   a) $1 : 8$
   b) $1 : 4$
   c) $1 : 2$
   d) $8 : 1$

15. **[Practice Question]** A vertical wire of uniform cross-section hangs from a ceiling under its own weight $W$ (length $L$, Young modulus $Y$, area $A$). The elongation of the wire due to its own weight is:
   a) $\frac{WL}{AY}$
   b) $\frac{WL}{2AY}$
   c) $\frac{WL}{4AY}$
   d) $\frac{2WL}{AY}$

#### Answer Key (Topic 7.1)
1. c
2. a
3. d
4. d
5. c
6. c
7. c
8. a
9. c
10. b
11. b
12. b
13. c
14. a
15. b

#### Step-by-Step Solutions (Topic 7.1)
1. **c:** Energy per unit volume $u = \frac{1}{2} \times \text{Stress} \times \text{Strain} = \frac{1}{2} \times S \times \frac{S}{Y} = \frac{S^{2}}{2Y}$.
2. **a:** $\Delta L \propto \frac{F}{r^{2}}$. Thus $\frac{\Delta L_2}{\Delta L_1} = \left(\frac{2F}{F}\right)\left(\frac{r}{r/2}\right)^{2} = 2 \times 4 = 8 \implies \Delta L_2 = 8\text{ mm}$.
3. **d:** Practically, for metals, Poisson's ratio lies between $0$ and $0.5$.
4. **d:** Breaking tension $T \propto d^{2}$. Doubling diameter ($1\text{ mm} \to 2\text{ mm}$) multiplies breaking tension by $2^{2} = 4$: $4 \times 1000 = 4000\text{ N}$.
5. **c:** A perfectly rigid body cannot be compressed ($\Delta V = 0$), so $B = -\frac{\Delta P}{0} = \infty$.
6. **c:** Steel resists stretching far more than rubber, wood, or water, so it has the highest $Y$.
7. **c:** Young's modulus is an intrinsic property of the material and does not depend on length.
8. **a:** From $Y = 3B(1 - 2\sigma)$ and $Y = 2\eta(1 + \sigma)$, eliminating $\sigma$ gives $\frac{9}{Y} = \frac{1}{B} + \frac{3}{\eta}$.
9. **c:** Strain is dimensionless, so modulus of elasticity $= \text{Stress}/\text{Strain}$ has SI unit $\text{N/m}^{2} = \text{Pa}$, identical to pressure.
10. **b:** From $Y = 3B(1-2\sigma) > 0$ and $Y = 2\eta(1+\sigma) > 0$, the theoretical limits are $-1 \le \sigma \le 0.5$ (practical range for metals is $0$ to $0.5$).
11. **b:** Area under the linear force-extension graph is $U = \frac{1}{2}Fx = \frac{1}{2}kx^{2}$.
12. **b:** Beyond the elastic limit, irreversible plastic deformation occurs and energy proportional to the hysteresis loop area is converted into heat.
13. **c:** Fluids cannot sustain a tangential shear stress while at static equilibrium, so their shear modulus $\eta = 0$.
14. **a:** $\Delta L = \frac{FL}{\pi r^{2} Y} \propto \frac{L}{r^{2}}$. Thus $\frac{\Delta L_1}{\Delta L_2} = \left(\frac{1}{2}\right)\left(\frac{1}{2}\right)^{2} = \frac{1}{8}$.
15. **b:** Integrating tension $T(x) = \frac{W}{L}x$ from $0$ to $L$ gives $\Delta L = \frac{WL}{2AY}$ (half the extension of a massless wire carrying end load $W$).

---

## Topic 7.2: Pressure Due to a Fluid Column, Pascal's Law, and Effect of Gravity on Fluid Pressure

### Full Detailed Explanation

#### Everyday Intuition
When you dive to the bottom of a swimming pool, your ears start to pop because the weight of all the water above you is pushing down on your eardrums. The deeper you go, the greater the pressure! Now think of a car repair shop where a mechanic pushes a small pedal with one foot and effortlessly lifts a $2000\text{ kg}$ car into the air—that is **Pascal's Law** multiplying a small force into a massive force using an enclosed liquid!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Hydrostatic Pressure (P = P₀ + ρgh) &amp;amp; Pascal&apos;s Hydraulic Lift" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u7t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u7t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u7t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u7t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u7t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="222" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Hydrostatic Pressure (P = P₀ + ρgh) &amp;amp; Pascal&apos;s Hydraulic Lift</text>
  <!-- Hydraulic lift -->
  <path d="M 100 95 L 155 95 L 155 182 L 290 182 L 290 95 L 395 95 L 395 198 L 100 198 Z" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="2"/>
  <rect x="103" y="88" width="49" height="10" fill="#B8860B"/>
  <rect x="293" y="88" width="99" height="10" fill="#B8860B"/>
  <line x1="127" y1="48" x2="127" y2="85" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-u7t2)"/>
  <text x="127" y="44" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">F₁ (small)</text>
  <text x="127" y="122" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">A₁</text>
  <line x1="342" y1="85" x2="342" y2="48" stroke="#0F9D58" stroke-width="2.8" marker-end="url(#ae-u7t2)"/>
  <text x="342" y="44" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">F₂ = F₁(A₂/A₁)</text>
  <text x="342" y="122" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">A₂</text>
  <text x="247" y="216" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Pascal''s Law: F₁ / A₁ = F₂ / A₂</text>
  <!-- Right: pressure vs depth -->
  <line x1="455" y1="185" x2="605" y2="185" stroke="currentColor" stroke-width="1.5" marker-end="url(#ak-u7t2)"/>
  <line x1="455" y1="185" x2="455" y2="55" stroke="currentColor" stroke-width="1.5" marker-end="url(#ak-u7t2)"/>
  <line x1="455" y1="145" x2="585" y2="68" stroke="#DC2626" stroke-width="2.4"/>
  <text x="448" y="148" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="end" fill="#B8860B">P₀</text>
  <text x="606" y="189" font-family="system-ui,sans-serif" font-size="10" fill="currentColor">h</text>
  <text x="455" y="48" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="currentColor">P</text>
  <text x="530" y="216" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">P = P₀ + ρgh</text>
</svg>

1. **Pressure Due to a Fluid Column (Effect of Gravity):**
   - At depth $h$ below the free surface of a liquid of density $\rho$ exposed to atmospheric pressure $P_0$:
$$P = P_0 + \rho g h$$
   - **Gauge Pressure:** $P_{\text{gauge}} = P - P_0 = \rho g h$.
   - **Hydrostatic Paradox:** Pressure at depth $h$ depends ONLY on $\rho, g,$ and vertical depth $h$—NOT on the shape or width of the container!
   - **In a gravity-free space (or freely falling lift):** $g_{\text{eff}} = 0$, so fluid pressure is the same everywhere in the liquid.
2. **Pascal's Law:**
   - Any external pressure applied to an **enclosed, incompressible fluid** is transmitted **equally and undiminished** in all directions to every point of the fluid and the walls of the container.
   - **Applications (Hydraulic Lift & Hydraulic Brakes):**
     If force $F_1$ is applied on a small piston of area $A_1$, the pressure $P = \frac{F_1}{A_1}$ is transmitted to a large piston of area $A_2$, producing a huge upward force $F_2$:
$$\frac{F_1}{A_1} = \frac{F_2}{A_2} \implies F_2 = F_1 \left(\frac{A_2}{A_1}\right)$$
3. **Archimedes' Principle & Floating Bodies:**
   - Upward buoyant force $F_B = \text{Weight of fluid displaced} = V_{\text{submerged}} \rho_{\text{fluid}} g$.
   - **Floating Ice Rule:** Floating ice displaces water equal to its own weight. When it melts, the melted water fills the **exact same volume**, so the water level **remains unchanged**!

#### Formulas, Symbols & SI Units
- Hydrostatic pressure: $P = P_0 + \rho g h$
- Pascal's law (hydraulic lift): $\frac{F_1}{A_1} = \frac{F_2}{A_2}$
- Buoyant force: $F_B = V_{\text{sub}} \rho_{\text{fluid}} g$
- $P$: Pressure, SI unit is pascal ($\text{Pa} = \text{N/m}^{2}$).
- $P_0$: Atmospheric pressure, $\approx 1.013 \times 10^{5}\text{ Pa}$.
- $\rho$: Fluid density, SI unit is $\text{kg/m}^{3}$.
- $h$: Depth below free surface, SI unit is metre ($\text{m}$).

#### Common Mistakes & Traps
- **Trap 1:** Thinking a hydraulic lift creates energy because $F_2 > F_1$. **Correction:** Work is conserved ($F_1 d_1 = F_2 d_2$). The small piston must move a **much larger distance** $d_1$ to lift the heavy car a tiny distance $d_2$!
- **Trap 2:** Assuming a submerged ice cube tied to the bottom of a bucket leaves the water level unchanged when it melts. **Correction:** Ice is less dense than water, so a **fully submerged** ice cube displaces *more* volume than the water it melts into—hence the water level **goes DOWN**!

#### AMUEEE Speed Shortcuts
- **Work Done by Gravity in Equalizing Liquid Levels:** In two identical cylindrical vessels of base area $A$ with liquid heights $h_1$ and $h_2$:
$$W_{\text{gravity}} = \frac{A \rho g}{4}(h_1 - h_2)^{2}$$
- **Water Column Equivalent of $1\text{ atm}$:** $1\text{ atm} \approx 76\text{ cm of Hg} \approx 10.3\text{ m of water}$.

---

### Solved Examples (Topic 7.2)

#### Example 1 (Basic Foundation)
**Question:** Find the gauge pressure at a depth of $10\text{ m}$ below the surface of a lake ($\rho = 1000\text{ kg/m}^{3}$, $g = 10\text{ m/s}^{2}$).
**Solution:**
- Step 1: $P_{\text{gauge}} = \rho g h = 1000 \times 10 \times 10 = 10^{5}\text{ Pa}$.

#### Example 2 (Application)
**Question:** In a hydraulic lift, the radii of the small and large pistons are $5\text{ cm}$ and $50\text{ cm}$ respectively. What force must be applied on the small piston to lift a $2000\text{ kg}$ car? ($g = 10\text{ m/s}^{2}$)
**Solution:**
- Step 1: $\frac{F_1}{r_1^{2}} = \frac{F_2}{r_2^{2}} \implies F_1 = (2000 \times 10) \times \left(\frac{5}{50}\right)^{2} = 20000 \times \frac{1}{100} = 200\text{ N}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A U-tube contains water and an immiscible oil. If the oil column of height $20\text{ cm}$ balances a water column of height $16\text{ cm}$, find the density of the oil.
**Solution:**
- Step 1: At the same horizontal level, $\rho_{\text{oil}} g h_{\text{oil}} = \rho_{\text{water}} g h_{\text{water}}$.
- Step 2: $\rho_{\text{oil}} = 1000 \times \frac{16}{20} = 800\text{ kg/m}^{3}$.

#### Example 4 (Application)
A U-tube of uniform cross-section open at both ends initially contains mercury ($\rho_m = 13.6\text{ g/cm}^{3}$). Water ($\rho_w = 1.0\text{ g/cm}^{3}$) is poured into one limb until the height of the water column is $27.2\text{ cm}$. Find the difference in the mercury levels between the two limbs.

**Solution:**
Take the reference horizontal level at the water-mercury interface. At equilibrium, hydrostatic pressure at this level is equal in both limbs:
$$P_0 + \rho_w g h_w = P_0 + \rho_m g h_m$$
$$h_m = \frac{\rho_w h_w}{\rho_m} = \frac{1.0 \times 27.2}{13.6} = 2.0\text{ cm}$$
Thus, the mercury level in the open limb stands **$2.0\text{ cm}$** higher than the water-mercury interface.

#### Example 5 (AMUEEE Entrance Level)
A wooden block of density $0.6\text{ g/cm}^{3}$ floats at the interface of water ($1.0\text{ g/cm}^{3}$) and an immiscible oil ($0.4\text{ g/cm}^{3}$) poured on top so that the block is completely submerged. Find the fraction of the block's volume immersed in water.

**Solution:**
Let $V$ be the total volume of the block and $f$ be the fraction of volume inside water, so $(1 - f)$ lies inside oil. By Archimedes' principle, total buoyant force equals the weight of the block:
$$(fV)\rho_w g + (1 - f)V \rho_{\text{oil}} g = V \rho_b g$$
Cancelling $Vg$:
$$f(1.0) + (1 - f)(0.4) = 0.6 \implies 0.6f + 0.4 = 0.6 \implies 0.6f = 0.2 \implies f = \frac{1}{3}$$
Thus, **$\frac{1}{3}$** of the block lies in water and **$\frac{2}{3}$** lies in oil.

---

### "Try These" Questions (Topic 7.2)
1. **[AMUEEE 2015]** Two identical cylindrical vessels with their bases at the same level each contain a liquid of density $1.3 \times 10^{3}\text{ kg/m}^{3}$. The area of each base is $4.00\text{ cm}^{2}$, but in one vessel the liquid height is $0.854\text{ m}$ and in the other it is $1.560\text{ m}$. Find the work done by the gravitational force in equalizing the levels when the two vessels are connected ($g = 10\text{ m/s}^{2}$):
   a) $0.0635\text{ J}$
   b) $0.635\text{ J}$
   c) $6.35\text{ J}$
   d) $63.5\text{ J}$

2. **[AMUEEE 2016]** The density of air in the atmosphere decreases with height and can be expressed by the relation $\rho = \rho_0 e^{-\alpha h}$, where $\rho_0$ is the density at sea level, $\alpha$ is a constant and $h$ is the height. The atmospheric pressure at sea level is:
   a) $\frac{\rho_0 g}{\alpha}$
   b) $\frac{\rho_0 \alpha h}{g}$
   c) $\frac{\alpha h}{\rho_0 g}$
   d) $\frac{h}{\rho_0 \alpha}$

3. **[AMUEEE 2018]** A piece of ice is tied using a string to the bottom of bucket A, completely submerged in water. Another bucket B has a piece of ice floating freely on the surface of water. What happens to the water level in the two buckets when both ice pieces melt completely?
   a) Level of water remains unchanged in both buckets
   b) Level of water goes down in bucket A, but remains unchanged in bucket B
   c) Level of water goes down in bucket A, but goes up in bucket B
   d) Level of water remains unchanged in bucket A, but goes up in bucket B

4. **[Practice Question]** Hydraulic brakes in automobiles work on the principle of:
   a) Bernoulli's theorem
   b) Archimedes' principle
   c) Pascal's law
   d) Stokes' law

5. **[Practice Question]** Pressure at a point inside a static liquid depends on:
   a) Shape of the vessel
   b) Area of the base of the vessel
   c) Vertical depth from the free surface
   d) Total volume of the liquid

6. **[Practice Question]** A hydraulic press has pistons of areas $10\text{ cm}^{2}$ and $500\text{ cm}^{2}$. If a force of $20\text{ N}$ is applied to the smaller piston, the force exerted by the larger piston is:
   a) $100\text{ N}$
   b) $500\text{ N}$
   c) $1000\text{ N}$
   d) $2000\text{ N}$

7. **[Practice Question]** What is the total pressure at a depth of $20\text{ m}$ in a freshwater lake? ($P_0 = 10^{5}\text{ Pa}$, $\rho = 1000\text{ kg/m}^{3}$, $g = 10\text{ m/s}^{2}$)
   a) $1 \times 10^{5}\text{ Pa}$
   b) $2 \times 10^{5}\text{ Pa}$
   c) $3 \times 10^{5}\text{ Pa}$
   d) $4 \times 10^{5}\text{ Pa}$

8. **[AMUEEE Pattern Practice]** A solid body weighs $100\text{ N}$ in air, $80\text{ N}$ when fully immersed in water, and $84\text{ N}$ when fully immersed in a liquid. The relative density (specific gravity) of the liquid is:
   a) $0.6$
   b) $0.8$
   c) $1.25$
   d) $1.6$

9. **[AMUEEE Pattern Practice]** A vessel containing water is placed on a weighing balance and moves upward with a uniform acceleration $a$. The hydrostatic gauge pressure at depth $h$ inside the liquid is:
   a) $\rho g h$
   b) $\rho(g + a)h$
   c) $\rho(g - a)h$
   d) Zero

10. **[Practice Question]** An iceberg of density $0.9\text{ g/cm}^{3}$ floats in seawater of density $1.02\text{ g/cm}^{3}$. Approximately what fraction of the iceberg volume remains submerged below the surface?
   a) $12\%$
   b) $50\%$
   c) $88\%$
   d) $95\%$

11. **[Practice Question]** One standard atmosphere ($1\text{ atm}$) corresponds approximately to what height of a mercury column?
   a) $76\text{ mm}$
   b) $76\text{ cm}$
   c) $10.3\text{ m}$
   d) $100\text{ cm}$

12. **[Practice Question]** A barometer tube of mercury reads $76\text{ cm}$ vertically. If the tube is tilted so it makes an angle of $60^{\circ}$ with the vertical, the vertical height of the mercury column above the reservoir is:
   a) $38\text{ cm}$
   b) $76\text{ cm}$
   c) $152\text{ cm}$
   d) $76\sqrt{3}\text{ cm}$

13. **[Practice Question]** According to Pascal law, a pressure change applied to any part of an enclosed incompressible static fluid is:
   a) Absorbed entirely near the piston
   b) Transmitted undiminished to every portion of the fluid and the container walls
   c) Proportional to the square of container height
   d) Zero at the bottom

14. **[Practice Question]** If a wooden block floating in a water bucket is taken inside a freely falling lift ($a = g$ downward), the buoyant force on the block becomes:
   a) Twice its weight
   b) Equal to its weight
   c) Zero
   d) Half its weight

15. **[Practice Question]** The gauge pressure at the bottom of a tank filled to height $h$ with a liquid of density $\rho$ is independent of:
   a) Depth $h$
   b) Density $\rho$
   c) Acceleration due to gravity $g$
   d) Shape and base area of the container

#### Answer Key (Topic 7.2)
1. b
2. a
3. b
4. c
5. c
6. c
7. c
8. b
9. b
10. c
11. b
12. b
13. b
14. c
15. d

#### Step-by-Step Solutions (Topic 7.2)
1. **b:** $W = \frac{A \rho g}{4}(h_2 - h_1)^{2} = \frac{(4 \times 10^{-4})(1.3 \times 10^{3})(10)}{4}(1.560 - 0.854)^{2} = 1.3 \times (0.706)^{2} \approx 1.3 \times 0.498 \approx 0.648 \approx 0.635\text{ J}$ (using $g = 9.8$ gives exactly $0.635\text{ J}$).
2. **a:** $P = \int_0^{\infty} \rho g\,dh = \rho_0 g \int_0^{\infty} e^{-\alpha h}\,dh = \rho_0 g \left[\frac{e^{-\alpha h}}{-\alpha}\right]_0^{\infty} = \frac{\rho_0 g}{\alpha}$.
3. **b:** In bucket A, fully submerged ice occupies more volume than the water it melts into ($\rho_{\text{ice}} < \rho_{\text{water}}$), so level **goes down**. In bucket B, floating ice displaces its own weight of water, so level **remains unchanged**.
4. **c:** Hydraulic lifts and brakes operate on Pascal's law of pressure transmission.
5. **c:** $P = P_0 + \rho g h$ depends only on vertical depth $h$, density $\rho$, and $g$.
6. **c:** $F_2 = F_1 \frac{A_2}{A_1} = 20 \times \frac{500}{10} = 1000\text{ N}$.
7. **c:** $P = P_0 + \rho g h = 10^{5} + (1000)(10)(20) = 10^{5} + 2 \times 10^{5} = 3 \times 10^{5}\text{ Pa}$.
8. **b:** Buoyant force in water $= 100 - 80 = 20\text{ N}$. Buoyant force in liquid $= 100 - 84 = 16\text{ N}$. Thus $\text{RD}_{\text{liq}} = \frac{16}{20} = 0.8$.
9. **b:** In an upward-accelerating frame, $g_{\text{eff}} = g + a$, so gauge pressure at depth $h$ becomes $\rho(g + a)h$.
10. **c:** Fraction submerged $= \frac{\rho_{\text{ice}}}{\rho_{\text{seawater}}} = \frac{0.9}{1.02} \approx 0.882 \approx 88\%$.
11. **b:** $P_{\text{atm}} = 1.013 \times 10^{5}\text{ Pa} \approx \rho_{\text{Hg}} g h$ with $h = 0.76\text{ m} = 76\text{ cm}$ of Hg (about $10.3\text{ m}$ of water).
12. **b:** Hydrostatic pressure depends only on vertical height $h$, not slant length; hence the vertical height stays $76\text{ cm}$ (slant length becomes $152\text{ cm}$).
13. **b:** Pascal law states that external pressure applied to a confined static fluid transmits equally and undiminished in all directions.
14. **c:** In free fall, $g_{\text{eff}} = g - g = 0$, so $F_B = V_{\text{sub}}\rho_L g_{\text{eff}} = 0$.
15. **d:** By the hydrostatic paradox, $P_{\text{gauge}} = \rho g h$ depends only on vertical depth, fluid density, and $g$, never on container shape or base area.

---

## Topic 7.3: Viscosity, Stokes' Law, Terminal Velocity, Streamline Flow, and Bernoulli's Theorem

### Full Detailed Explanation

#### Everyday Intuition
Pour water and honey out of two tilted jars. Water rushes out instantly, while honey oozes out slowly. That internal "stickiness" or friction between sliding layers of a fluid is called **Viscosity**. And have you ever wondered how a massive $400$-tonne aeroplane stays up in the air? Its curved wings make air move faster over the top than underneath; by **Bernoulli's Theorem**, faster-moving air has **lower pressure**, creating a huge upward lift!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Bernoulli&apos;s Theorem (Pipe) &amp;amp; Terminal Velocity (Stokes&apos; Law)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u7t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u7t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u7t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u7t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u7t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="222" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Bernoulli&apos;s Theorem (Pipe) &amp;amp; Terminal Velocity (Stokes&apos; Law)</text>
  <!-- Venturi / narrowing pipe -->
  <path d="M 48 80 L 185 80 C 230 80, 240 102, 290 102 L 385 102 C 425 102, 435 80, 480 80" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <path d="M 48 164 L 185 164 C 230 164, 240 142, 290 142 L 385 142 C 425 142, 435 164, 480 164" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <line x1="90" y1="122" x2="155" y2="122" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ae-u7t3)"/>
  <line x1="295" y1="122" x2="375" y2="122" stroke="#DC2626" stroke-width="2.6" marker-end="url(#ar-u7t3)"/>
  <text x="122" y="108" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">A₁ wide: v₁ low, P₁ high</text>
  <text x="335" y="92" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">A₂ narrow: v₂ high, P₂ low</text>
  <!-- Stokes sphere -->
  <circle cx="558" cy="122" r="20" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="2"/>
  <line x1="558" y1="142" x2="558" y2="180" stroke="currentColor" stroke-width="2" marker-end="url(#ak-u7t3)"/>
  <line x1="550" y1="102" x2="550" y2="62" stroke="#DC2626" stroke-width="1.8" marker-end="url(#ar-u7t3)"/>
  <line x1="566" y1="102" x2="566" y2="62" stroke="#2563EB" stroke-width="1.8" marker-end="url(#ab-u7t3)"/>
  <text x="542" y="68" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#DC2626">F_v</text>
  <text x="574" y="68" font-family="system-ui,sans-serif" font-size="9.5" fill="#2563EB">U</text>
  <text x="572" y="178" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">W</text>
  <text x="320" y="206" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">P + ½ρv² + ρgh = const   |   A₁v₁ = A₂v₂   |   v_t = 2r²(ρ − σ)g / (9η)</text>
</svg>

1. **Viscosity & Newton's Law of Viscosity:**
   - Viscous drag force between two fluid layers of area $A$ with velocity gradient $\frac{dv}{dx}$:
$$F = -\eta A \frac{dv}{dx} \implies \text{Shear Stress} = \frac{F}{A} = \eta \frac{dv}{dx}$$
   - SI unit of $\eta$: $\text{Pa}\cdot\text{s}$ (or $\text{N}\cdot\text{s/m}^{2}$). CGS unit: **poise** ($1\text{ Pa}\cdot\text{s} = 10\text{ poise}$).
   - **Temperature effect:** As temperature increases, viscosity of **liquids decreases**, while viscosity of **gases increases**.
2. **Stokes' Law & Terminal Velocity ($v_t$):**
   - Viscous drag on a tiny sphere of radius $r$ moving at speed $v$ through a fluid of viscosity $\eta$:
$$F_v = 6\pi\eta r v$$
   - When a falling sphere reaches constant maximum speed (**Terminal Velocity**), downward weight $=$ upward buoyancy $+$ viscous drag:
$$v_t = \frac{2 r^{2}(\rho - \sigma) g}{9\eta}$$
     where $\rho$ = density of sphere, $\sigma$ = density of fluid.
3. **Streamline vs. Turbulent Flow & Equation of Continuity:**
   - **Streamline (Laminar) flow:** Smooth, orderly flow where fluid velocity at any fixed point stays constant.
   - **Turbulent flow:** Chaotic, irregular flow with eddies (occurs above critical speed, high Reynolds number $R_e > 2000$).
   - **Equation of Continuity (Conservation of Mass):**
$$A_1 v_1 = A_2 v_2 = \text{constant}$$
     (Narrower pipe $\implies$ faster flow! Since $A = \pi r^{2}$, $v \propto \frac{1}{r^{2}} \propto \frac{1}{d^{2}}$.)
4. **Bernoulli's Theorem (Conservation of Energy for Ideal Fluids):**
   - Along a streamline of a non-viscous, incompressible fluid:
$$P + \frac{1}{2}\rho v^{2} + \rho g h = \text{constant}$$
   - **Applications:**
     * **Torricelli's Law (Velocity of Efflux):** Speed of liquid coming out of a small hole at depth $h$ below the free surface is $v = \sqrt{2gh}$.
     * **Aerofoil (Aeroplane Wing) Lift**, **Magnus Effect (Spinning Ball)**, **Venturimeter**, and **Atomizer/Sprayer**.

#### Formulas, Symbols & SI Units
- Shear stress: $\tau = \eta \frac{dv}{dx}$
- Stokes' law: $F_v = 6\pi\eta r v$
- Terminal velocity: $v_t = \frac{2 r^{2}(\rho - \sigma)g}{9\eta}$
- Equation of continuity: $A_1 v_1 = A_2 v_2$
- Bernoulli's equation: $P + \frac{1}{2}\rho v^{2} + \rho g h = \text{constant}$
- $\eta$: Coefficient of viscosity, SI unit is $\text{Pa}\cdot\text{s}$.
- $v_t$: Terminal velocity, SI unit is $\text{m/s}$.

#### Common Mistakes & Traps
- **Trap 1:** Forgetting to convert **poise** to **SI ($\text{Pa}\cdot\text{s}$)**! Remember: $1\text{ poise} = 0.1\text{ Pa}\cdot\text{s}$ (divide by 10).
- **Trap 2:** Assuming terminal velocity $v_t$ is proportional to mass $m$. **Correction:** $v_t \propto r^{2}$ and $m \propto r^{3}$, so $v_t \propto m^{2/3}$! If mass becomes $8M$, radius doubles ($2r$), so $v_t$ becomes **$4$ times**!

#### AMUEEE Speed Shortcuts
- **Pipe Diameter Velocity Ratio:** Since $A v = \text{constant}$, $\frac{v_1}{v_2} = \left(\frac{d_2}{d_1}\right)^{2}$. Halving pipe diameter makes water flow **4 times faster**!
- **Rotating Liquid Surface:** In a cylindrical vessel of radius $r$ rotating at angular speed $\omega$, the height difference between the edge and centre is:
$$h = \frac{r^{2}\omega^{2}}{2g}$$

---

### Solved Examples (Topic 7.3)

#### Example 1 (Basic Foundation)
**Question:** Water flows through a horizontal pipe of diameter $4\text{ cm}$ at $2\text{ m/s}$. What is its speed where the pipe narrows to diameter $2\text{ cm}$?
**Solution:**
- Step 1: $\frac{v_2}{v_1} = \left(\frac{d_1}{d_2}\right)^{2} = \left(\frac{4}{2}\right)^{2} = 4 \implies v_2 = 4 \times 2 = 8\text{ m/s}$.

#### Example 2 (Application)
**Question:** A raindrop of radius $r$ falls with terminal velocity $v$. If $8$ identical such raindrops coalesce to form a single big drop, what is the new terminal velocity?
**Solution:**
- Step 1: Volume conservation: $\frac{4}{3}\pi R^{3} = 8 \left(\frac{4}{3}\pi r^{3}\right) \implies R = 2r$.
- Step 2: Since $v_t \propto r^{2}$, $v_{\text{new}} = (2)^{2} v = 4v$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A large open tank has a small hole at a depth of $5\text{ m}$ below the water surface. Find the velocity of efflux ($g = 10\text{ m/s}^{2}$).
**Solution:**
- Step 1: By Torricelli's theorem, $v = \sqrt{2gh} = \sqrt{2 \times 10 \times 5} = \sqrt{100} = 10\text{ m/s}$.

#### Example 4 (Application)
Water ($\rho = 1000\text{ kg/m}^{3}$) flows steadily through a horizontal pipe whose cross-sectional area tapers from $A_1 = 20\text{ cm}^{2}$ to $A_2 = 10\text{ cm}^{2}$. If the water speed in the wider section is $v_1 = 2\text{ m/s}$, find (a) the speed $v_2$ in the narrower section, and (b) the pressure drop $P_1 - P_2$.

**Solution:**
**(a) Continuity equation ($A_1 v_1 = A_2 v_2$):**
$$v_2 = v_1 \frac{A_1}{A_2} = 2 \times \frac{20}{10} = 4\text{ m/s}$$

**(b) Bernoulli's equation (horizontal pipe, $h_1 = h_2$):**
$$P_1 - P_2 = \frac{1}{2}\rho(v_2^{2} - v_1^{2}) = \frac{1}{2}(1000)(4^{2} - 2^{2}) = 500 \times 12 = 6000\text{ Pa} = 6\text{ kPa}$$

#### Example 5 (AMUEEE Entrance Level)
Eight identical spherical water droplets each fall through air with a terminal velocity of $10\text{ cm/s}$. If they coalesce to form a single larger spherical drop, find the terminal velocity of the combined drop.

**Solution:**
Let $r$ be the radius of each small droplet and $R$ be the radius of the big drop. Conservation of volume gives:
$$\frac{4}{3}\pi R^{3} = 8 \times \frac{4}{3}\pi r^{3} \implies R = 8^{1/3} r = 2r$$
By Stokes' law, terminal velocity is $v_t = \frac{2r^{2}(\rho - \sigma)g}{9\eta} \propto r^{2}$. Therefore:
$$v_t' = v_t\left(\frac{R}{r}\right)^{2} = 10 \times 2^{2} = 40\text{ cm/s}$$

---

### "Try These" Questions (Topic 7.3)
1. **[AMUEEE 2018]** Two solid spheres of the same metal but of mass $M$ and $8M$ fall simultaneously in a viscous liquid. If their terminal velocities are $v$ and $nv$, then the value of $n$ will be:
   a) $16$
   b) $8$
   c) $4$
   d) $2$

2. **[AMUEEE 2019]** An aeroplane gets its upward lift due to a phenomenon described by:
   a) Archimedes' principle
   b) Bernoulli's principle
   c) Buoyancy principle
   d) Pascal's law

3. **[AMUEEE 2020]** Two water pipes of diameters $2\text{ cm}$ and $4\text{ cm}$ are connected with the main supply line. The velocity of flow of water in the pipe of $2\text{ cm}$ diameter is:
   a) $4$ times that in the other pipe
   b) $\frac{1}{4}$ times that in the other pipe
   c) $2$ times that in the other pipe
   d) $\frac{1}{2}$ times that in the other pipe

4. **[AMUEEE 2026]** A liquid with a density of $0.88\text{ kg/m}^{3}$ and viscosity of $0.1\text{ Pa}\cdot\text{s}$ flows through a pipe of radius $1\text{ cm}$ with a velocity gradient of $500\text{ s}^{-1}$. What is the shear stress in the liquid?
   a) $50\text{ dyne/m}^{2}$
   b) $44\text{ dyne/cm}^{2}$
   c) $50\text{ N/m}^{2}$
   d) $44\text{ N/m}^{2}$

5. **[Practice Question]** Bernoulli's theorem is based on the law of conservation of:
   a) Mass
   b) Linear momentum
   c) Energy
   d) Angular momentum

6. **[Practice Question]** As the temperature of a liquid increases, its coefficient of viscosity:
   a) Increases
   b) Decreases
   c) Remains constant
   d) First increases then decreases

7. **[Practice Question]** The SI unit of coefficient of viscosity is:
   a) $\text{N}\cdot\text{m}^{-2}$
   b) $\text{N}\cdot\text{s}\cdot\text{m}^{-2}$
   c) $\text{N}\cdot\text{m}^{-1}$
   d) $\text{J}\cdot\text{s}$

8. **[AMUEEE Pattern Practice]** A tank filled with water has a small orifice at a depth $h$ below the free surface. The velocity of efflux of water from the orifice (Torricelli theorem) is:
   a) $\sqrt{gh}$
   b) $\sqrt{2gh}$
   c) $2\sqrt{gh}$
   d) $gh$

9. **[Practice Question]** According to Stokes law, the viscous drag force on a small sphere of radius $r$ moving at speed $v$ through a fluid of viscosity $\eta$ is:
   a) $2\pi \eta r v$
   b) $4\pi \eta r v$
   c) $6\pi \eta r v$
   d) $6\pi \eta r^{2} v$

10. **[Practice Question]** Fluid flow in a cylindrical pipe is generally streamline (laminar) when the Reynolds number $N_R$ satisfies:
   a) $N_R < 1000$
   b) $N_R > 5000$
   c) $N_R = \infty$
   d) $N_R$ is negative

11. **[Practice Question]** As the temperature of a gas increases, its coefficient of viscosity $\eta$:
   a) Decreases
   b) Increases
   c) Remains unchanged
   d) Drops to zero

12. **[Practice Question]** The CGS unit of coefficient of viscosity (poise) equals how many SI units ($\text{Pa}\cdot\text{s}$)?
   a) $10\text{ Pa}\cdot\text{s}$
   b) $1\text{ Pa}\cdot\text{s}$
   c) $0.1\text{ Pa}\cdot\text{s}$
   d) $0.01\text{ Pa}\cdot\text{s}$

13. **[Practice Question]** A water tank of height $H$ stands on the ground. At what depth $h$ from the water surface should a small hole be punched to obtain the maximum horizontal range on the ground?
   a) $H/4$
   b) $H/2$
   c) $3H/4$
   d) $H$

14. **[Practice Question]** A small ball of radius $r$ reaches terminal velocity in a viscous fluid. At terminal velocity, the net force on the ball is:
   a) $6\pi\eta r v_t$ downward
   b) Weight downward
   c) Zero
   d) Equal to the buoyant force

15. **[Practice Question]** In Poiseuille formula for laminar flow rate $Q$ through a capillary tube of radius $r$, length $l$, and pressure difference $\Delta P$, $Q$ is proportional to:
   a) $r^{2}$
   b) $r^{3}$
   c) $r^{4}$
   d) $1/r^{2}$

#### Answer Key (Topic 7.3)
1. c
2. b
3. a
4. c
5. c
6. b
7. b
8. b
9. c
10. a
11. b
12. c
13. b
14. c
15. c

#### Step-by-Step Solutions (Topic 7.3)
1. **c:** Since $M \propto R^{3}$, mass $8M$ means radius $2R$. Since $v_t \propto R^{2}$, $v_t$ becomes $2^{2} = 4$ times, so $n = 4$.
2. **b:** Aeroplane wings use Bernoulli's principle (higher air speed on top $\implies$ lower pressure $\implies$ upward lift).
3. **a:** $\frac{v_1}{v_2} = \left(\frac{d_2}{d_1}\right)^{2} = \left(\frac{4}{2}\right)^{2} = 4$.
4. **c:** Shear stress $= \eta \frac{dv}{dx} = 0.1 \times 500 = 50\text{ N/m}^{2}$.
5. **c:** Bernoulli's equation expresses conservation of mechanical energy per unit volume of an ideal fluid.
6. **b:** In liquids, heating weakens intermolecular cohesive forces, so viscosity **decreases**.
7. **b:** From $F = \eta A \frac{dv}{dx}$, $\eta$ has SI unit $\text{N}\cdot\text{s}\cdot\text{m}^{-2}$ (or $\text{Pa}\cdot\text{s}$).
8. **b:** By Bernoulli theorem between the open top ($v_1 \approx 0$, pressure $P_0$) and the orifice ($P_0$), $\rho g h = \frac{1}{2}\rho v^{2} \implies v = \sqrt{2gh}$.
9. **c:** Stokes law gives $F_v = 6\pi\eta r v$.
10. **a:** Typically $N_R < 1000$ indicates steady laminar flow, $1000\text{--}2000$ is transitional, and $N_R > 2000$ is turbulent.
11. **b:** In gases, viscosity arises from molecular momentum transfer between layers, so $\eta \propto \sqrt{T}$ **increases** with temperature (opposite to liquids!).
12. **c:** $1\text{ Pa}\cdot\text{s} = 1\text{ poiseuille} = 10\text{ poise}$, so $1\text{ poise} = 0.1\text{ Pa}\cdot\text{s}$.
13. **b:** Range $R = v\sqrt{\frac{2(H-h)}{g}} = \sqrt{2gh}\sqrt{\frac{2(H-h)}{g}} = 2\sqrt{h(H-h)}$, which is maximum when $h = H - h \implies h = \frac{H}{2}$ ($R_{\max} = H$).
14. **c:** At terminal velocity, acceleration is zero because upward buoyant force plus viscous drag exactly balance downward weight: $F_{\text{net}} = 0$.
15. **c:** Poiseuille law: $Q = \frac{\pi \Delta P r^{4}}{8\eta l} \propto r^{4}$.

---

## Topic 7.4: Surface Energy, Surface Tension, Angle of Contact, Drops, Bubbles, and Capillary Rise

### Full Detailed Explanation

#### Everyday Intuition
Have you ever seen a tiny mosquito walking effortlessly on the surface of a pond, or noticed how raindrops always form neat round balls? That happens because the top skin of a liquid behaves like a stretched elastic rubber sheet trying to shrink to the **smallest possible surface area** (and for a given volume, a **sphere** has the minimum surface area!). This shrinking property is **Surface Tension**.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Capillary Rise (h = 2T cos θ / rρg) &amp;amp; Excess Pressure in Drops/Bubbles" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u7t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u7t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u7t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u7t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u7t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="222" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Capillary Rise (h = 2T cos θ / rρg) &amp;amp; Excess Pressure in Drops/Bubbles</text>
  <rect x="65" y="140" width="210" height="60" fill="#2563EB" fill-opacity="0.16" stroke="currentColor" stroke-width="1.6"/>
  <line x1="152" y1="54" x2="152" y2="188" stroke="currentColor" stroke-width="2"/>
  <line x1="188" y1="54" x2="188" y2="188" stroke="currentColor" stroke-width="2"/>
  <path d="M 152 86 Q 170 104 188 86 L 188 188 L 152 188 Z" fill="#2563EB" fill-opacity="0.32" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="210" y1="95" x2="210" y2="140" stroke="#DC2626" stroke-width="2" marker-start="url(#ar-u7t4)" marker-end="url(#ar-u7t4)"/>
  <text x="220" y="122" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">h</text>
  <text x="170" y="218" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Concave meniscus (θ &lt; 90°, h ∝ 1/r)</text>
  <line x1="322" y1="45" x2="322" y2="218" stroke="#64748B" stroke-dasharray="4,4"/>
  <!-- Liquid drop vs soap bubble -->
  <circle cx="408" cy="112" r="34" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="2"/>
  <text x="408" y="116" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Drop</text>
  <text x="408" y="168" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">ΔP = 2T / R</text>
  <text x="408" y="185" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">1 free surface</text>
  <circle cx="545" cy="112" r="34" fill="none" stroke="#B8860B" stroke-width="3.6"/>
  <circle cx="545" cy="112" r="28" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="545" y="116" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">Bubble</text>
  <text x="545" y="168" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">ΔP = 4T / R</text>
  <text x="545" y="185" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">2 free surfaces</text>
</svg>

1. **Surface Tension ($T$ or $S$) & Surface Energy:**
   - Force per unit length acting along the liquid surface: $T = \frac{F}{L}$ (SI unit: $\text{N/m}$).
   - **Surface Energy:** Work done to increase the surface area by $\Delta A$:
$$W = T \cdot \Delta A$$
   - **CRITICAL:** A **liquid drop** has **1 free surface** ($\Delta A = 4\pi R^{2}$), whereas a **soap bubble in air** has **2 free surfaces** (inner and outer, so $\Delta A = 2 \times 4\pi R^{2} = 8\pi R^{2}$)!
2. **Excess Pressure Inside Drops and Bubbles:**
   - **Liquid drop** (or air bubble *inside* a liquid — 1 surface): $\Delta P = \frac{2T}{R}$.
   - **Soap bubble in air** (2 surfaces): $\Delta P = \frac{4T}{R}$.
3. **Angle of Contact ($\theta$) & Capillary Rise (Ascent Formula):**
   - If adhesive force (liquid-glass) $>$ cohesive force (liquid-liquid), $\theta < 90^{\circ}$ (acute), meniscus is concave, liquid **rises** (e.g., water in glass).
   - If cohesive force $>$ adhesive force, $\theta > 90^{\circ}$ (obtuse), meniscus is convex, liquid **falls** (e.g., mercury in glass).
   - **Capillary Rise Formula:**
$$h = \frac{2T\cos\theta}{r \rho g}$$
   - **Jurin's Law:** $h \propto \frac{1}{r}$ (narrower tube $\implies$ higher rise!).
   - **Insufficient length tube:** If a capillary tube is shorter than $h$, water rises to the very top and **never overflows**—it simply flattens its meniscus (increases $\theta$).
   - **Weightless / Freely falling lift ($g_{\text{eff}} = 0$):** Water rises to the **full available length** of the tube!

#### Formulas, Symbols & SI Units
- Work done / Surface energy: $W = T \cdot \Delta A$
- Excess pressure (drop / air bubble in liquid): $\Delta P = \frac{2T}{R}$
- Excess pressure (soap bubble in air): $\Delta P = \frac{4T}{R}$
- Capillary rise: $h = \frac{2T\cos\theta}{r \rho g}$
- $T$ (or $S$): Surface tension, SI unit is $\text{N/m}$ (or $\text{J/m}^{2}$).
- $R, r$: Radius of drop/bubble or capillary tube, SI unit is metre ($\text{m}$).

#### Common Mistakes & Traps
- **Trap 1:** Using $\Delta P = \frac{4T}{R}$ for an **air bubble inside water**! **Correction:** An air bubble submerged *inside* water has only **ONE** liquid-air interface, so $\Delta P = \frac{2T}{R}$! Only a soap bubble *in air* has $\frac{4T}{R}$.
- **Trap 2:** Forgetting the factor of $2$ in $W = 2 \times 4\pi (R_2^{2} - R_1^{2}) T$ for a soap bubble in air.

#### AMUEEE Speed Shortcuts
- **Coalescing Droplets Temperature Rise:** When small droplets of radius $r$ merge into one large drop of radius $R$, surface area decreases, so **energy is liberated** and temperature rises by:
$$\Delta\theta = \frac{3T}{\rho J}\left(\frac{1}{r} - \frac{1}{R}\right)$$
- **Two Soap Bubbles in Contact ($r_1 > r_2$):** Radius of curvature of their common interface is:
$$R_{\text{common}} = \frac{r_1 r_2}{r_1 - r_2}$$

---

### Solved Examples (Topic 7.4)

#### Example 1 (Basic Foundation)
**Question:** Find the excess pressure inside a soap bubble of radius $2\text{ cm}$ if the surface tension of soap solution is $0.03\text{ N/m}$.
**Solution:**
- Step 1: $\Delta P = \frac{4T}{R} = \frac{4 \times 0.03}{0.02} = 6\text{ N/m}^{2}$.

#### Example 2 (Application)
**Question:** Water rises to a height of $4\text{ cm}$ in a capillary tube. If the tube is replaced by another of half the radius, find the new height.
**Solution:**
- Step 1: $h \propto \frac{1}{r} \implies h_2 = 2 h_1 = 2 \times 4 = 8\text{ cm}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Two soap bubbles of radii $3\text{ cm}$ and $6\text{ cm}$ come in contact. Find the radius of curvature of their common surface.
**Solution:**
- Step 1: $R = \frac{r_1 r_2}{r_1 - r_2} = \frac{6 \times 3}{6 - 3} = \frac{18}{3} = 6\text{ cm}$.

#### Example 4 (Application)
Calculate (a) the excess pressure inside a soap bubble of radius $1\text{ cm}$ (surface tension $T = 0.03\text{ N/m}$), and (b) the absolute pressure inside an air bubble of radius $0.5\text{ mm}$ situated at a depth of $10\text{ cm}$ below the surface of water ($P_0 = 10^{5}\text{ Pa}$, $T_w = 0.075\text{ N/m}$, $\rho = 1000\text{ kg/m}^{3}$, $g = 10\text{ m/s}^{2}$).

**Solution:**
**(a) Soap bubble in air (two free surfaces):**
$$\Delta P = \frac{4T}{R} = \frac{4 \times 0.03}{10^{-2}} = 12\text{ Pa}$$

**(b) Air bubble inside water (only one free surface):**
$$P = P_0 + \rho g h + \frac{2T_w}{R} = 10^{5} + (1000)(10)(0.10) + \frac{2(0.075)}{5 \times 10^{-4}}$$
$$P = 100{,}000 + 1{,}000 + 300 = 101{,}300\text{ Pa}$$

#### Example 5 (AMUEEE Entrance Level)
Water rises to a vertical height of $6\text{ cm}$ in a clean vertical glass capillary tube. If the same tube is inclined at an angle of $60^{\circ}$ to the vertical (the tube is much longer than $12\text{ cm}$), find (a) the vertical height of the water meniscus, and (b) the length of the water column inside the tube.

**Solution:**
**(a) Vertical height:**
Hydrostatic equilibrium equates the upward surface tension component to the weight of the vertical liquid column, so the vertical height $h$ remains unchanged:
$$h = 6\text{ cm}$$

**(b) Length of liquid column along the inclined tube:**
$$l = \frac{h}{\cos\theta} = \frac{6}{\cos 60^{\circ}} = \frac{6}{0.5} = 12\text{ cm}$$

---

### "Try These" Questions (Topic 7.4)
1. **[AMUEEE 2019]** In a capillary tube experiment, a vertical $30\text{ cm}$ long capillary tube is dipped in water. The water rises up to a height of $10\text{ cm}$ due to capillary action. If this experiment is conducted in a freely falling elevator, the length of the water column becomes:
   a) $10\text{ cm}$
   b) $20\text{ cm}$
   c) $30\text{ cm}$
   d) Zero

2. **[AMUEEE 2021]** The work done against surface tension forces in blowing a soap bubble of diameter $1\text{ cm}$ is (The surface tension of soap solution is $2.5 \times 10^{-2}\text{ N/m}$):
   a) $1.25 \times 10^{-5}\text{ J}$
   b) $1.57 \times 10^{-5}\text{ J}$
   c) $1.25 \times 10^{-6}\text{ J}$
   d) $1.96 \times 10^{-5}\text{ J}$

3. **[AMUEEE 2022]** Water rises in a capillary tube to a height of $2\text{ cm}$. How much will the water rise through another capillary tube whose radius is one-third of the first tube?
   a) $2 \times 10^{-2}\text{ m}$
   b) $4 \times 10^{-2}\text{ m}$
   c) $6 \times 10^{-2}\text{ m}$
   d) $8 \times 10^{-2}\text{ m}$

4. **[AMUEEE 2026]** Two soap bubbles with radii $r_1$ and $r_2$ ($r_1 > r_2$) come in contact. Their common surface has a radius of curvature $r$ equal to:
   a) $\frac{r_1 + r_2}{2}$
   b) $\frac{r_1 r_2}{r_1 - r_2}$
   c) $\frac{r_1 r_2}{r_1 + r_2}$
   d) $\sqrt{r_1 r_2}$

5. **[Practice Question]** The angle of contact between pure water and clean glass is approximately:
   a) $0^{\circ}$
   b) $90^{\circ}$
   c) $135^{\circ}$
   d) $180^{\circ}$

6. **[Practice Question]** When detergent is added to water, its surface tension:
   a) Increases
   b) Decreases
   c) Remains unchanged
   d) Becomes infinite

7. **[Practice Question]** Raindrops are spherical in shape because of:
   a) Viscosity
   b) Gravity
   c) Surface tension
   d) Atmospheric pressure

8. **[AMUEEE Pattern Practice]** The excess pressure inside a liquid drop of radius $R$ and surface tension $T$ is:
   a) $\frac{T}{R}$
   b) $\frac{2T}{R}$
   c) $\frac{4T}{R}$
   d) $\frac{8T}{R}$

9. **[Practice Question]** If a liquid does NOT wet a solid glass capillary tube (such as mercury in glass), the angle of contact $\theta$ is:
   a) $0^{\circ}$
   b) Acute ($\theta < 90^{\circ}$)
   c) $90^{\circ}$
   d) Obtuse ($\theta > 90^{\circ}$)

10. **[Practice Question]** What is the SI unit of surface energy per unit area (numerically equal to surface tension)?
   a) $\text{J/m}$
   b) $\text{J/m}^{2}$ (equivalent to $\text{N/m}$)
   c) $\text{N/m}^{2}$
   d) $\text{N}\cdot\text{m}$

11. **[Practice Question]** When a single liquid drop of radius $R$ and surface tension $T$ is broken into $n$ identical smaller droplets, the work done against surface tension is:
   a) $4\pi R^{2} T (n^{1/3} - 1)$
   b) $4\pi R^{2} T (n^{2/3} - 1)$
   c) $8\pi R^{2} T (n^{1/3} - 1)$
   d) $4\pi R^{2} T (n - 1)$

12. **[Practice Question]** As the temperature of a liquid rises (below its critical temperature), its surface tension:
   a) Increases linearly
   b) Decreases and vanishes at the critical temperature
   c) Remains strictly constant
   d) Becomes infinite

13. **[Practice Question]** Two soap bubbles of unequal radii $r_1 < r_2$ are connected by a hollow tube with a valve. When the valve is opened, air flows:
   a) From the larger bubble to the smaller bubble
   b) From the smaller bubble to the larger bubble
   c) In neither direction
   d) Alternately back and forth

14. **[Practice Question]** Water rises to a height of $10\text{ cm}$ in a vertical glass capillary. If the same glass capillary is dipped in mercury, mercury will:
   a) Rise to $10\text{ cm}$
   b) Rise higher than $10\text{ cm}$
   c) Be depressed below the outside mercury level
   d) Stay level with the outside surface

15. **[Practice Question]** The dimensional formula of surface tension is:
   a) $[MLT^{-2}]$
   b) $[ML^{0}T^{-2}]$
   c) $[ML^{-1}T^{-2}]$
   d) $[ML^{2}T^{-2}]$

#### Answer Key (Topic 7.4)
1. c
2. b
3. c
4. b
5. a
6. b
7. c
8. b
9. d
10. b
11. a
12. b
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 7.4)
1. **c:** In a freely falling elevator, $g_{\text{eff}} = 0$, so water rises to the full available length of the tube: $30\text{ cm}$.
2. **b:** Radius $R = 0.5\text{ cm} = 5 \times 10^{-3}\text{ m}$. For a soap bubble (2 surfaces), $W = 8\pi R^{2} T = 8 \times 3.14 \times (25 \times 10^{-6}) \times (2.5 \times 10^{-2}) = 1.57 \times 10^{-5}\text{ J}$.
3. **c:** $h \propto \frac{1}{r}$. Radius becomes $1/3$, so $h$ becomes $3 \times 2\text{ cm} = 6\text{ cm} = 6 \times 10^{-2}\text{ m}$.
4. **b:** Standard formula for common interface of two soap bubbles: $r = \frac{r_1 r_2}{r_1 - r_2}$.
5. **a:** Pure water completely wets clean glass, so $\theta \approx 0^{\circ}$.
6. **b:** Detergents reduce surface tension so water can penetrate fabric pores easily.
7. **c:** Surface tension minimizes surface area, and a sphere has the minimum surface area for a given volume.
8. **b:** A liquid drop has only one free air-liquid surface, so $\Delta P = \frac{2T}{R}$. (A soap bubble has two surfaces and gives $\frac{4T}{R}$.)
9. **d:** For non-wetting liquids, cohesive forces exceed adhesive forces, making the meniscus convex and $\theta > 90^{\circ}$ (mercury-glass $\approx 135^{\circ}$), causing capillary depression.
10. **b:** Surface energy per unit area has SI unit $\text{J/m}^{2} = (\text{N}\cdot\text{m})/\text{m}^{2} = \text{N/m}$.
11. **a:** Small radius $r = R/n^{1/3}$. Total new area $= n(4\pi r^{2}) = 4\pi R^{2} n^{1/3}$. Thus $W = T\Delta A = 4\pi R^{2} T (n^{1/3} - 1)$.
12. **b:** Higher thermal agitation weakens intermolecular cohesion, so surface tension decreases with temperature and drops to zero at the critical temperature.
13. **b:** Excess pressure $\Delta P = \frac{4T}{r}$ is **higher** inside the smaller bubble ($r_1 < r_2$). Therefore air flows from the smaller bubble into the larger one, shrinking the smaller bubble!
14. **c:** Mercury has an obtuse angle of contact ($\theta \approx 135^{\circ}$), so $\cos\theta < 0$ and Jurin law gives $h < 0$ (capillary depression).
15. **b:** $T = F/L \implies [T] = \frac{[MLT^{-2}]}{[L]} = [MT^{-2}] = [ML^{0}T^{-2}]$.

---

## Topic 7.5: Heat, Temperature, Thermal Expansion, Latent Heat, and Heat Transfer (Conduction, Convection, Radiation)

### Full Detailed Explanation

#### Everyday Intuition
Leave a metal spoon in a cup of hot tea—soon the handle becomes hot (**Conduction**). Put your hand *above* a candle flame—hot air rises and warms your hand (**Convection**). Stand outside in winter sunlight—you feel warm even though space between the Sun and Earth is a vacuum (**Radiation**). These are the three universal modes of heat transfer!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Three Modes of Heat Transfer &amp;amp; Blackbody Laws" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u7t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u7t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u7t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u7t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u7t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Three Modes of Heat Transfer &amp;amp; Blackbody Laws</text>
  <rect x="38" y="54" width="174" height="96" rx="8" fill="#DC2626" fill-opacity="0.08" stroke="#DC2626" stroke-width="1.6"/>
  <text x="125" y="78" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">Conduction</text>
  <text x="125" y="99" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Q/t = kA(T₁−T₂)/L</text>
  <text x="125" y="118" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Thermal R = L/(kA)</text>
  <text x="125" y="135" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Solids (no bulk flow)</text>
  <rect x="233" y="54" width="174" height="96" rx="8" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.6"/>
  <text x="320" y="78" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">Convection</text>
  <text x="320" y="99" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Fluid mass circulates</text>
  <text x="320" y="118" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Sea breeze, boiling</text>
  <text x="320" y="135" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Liquids &amp; gases</text>
  <rect x="428" y="54" width="174" height="96" rx="8" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.6"/>
  <text x="515" y="78" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#B8860B">Radiation</text>
  <text x="515" y="99" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">P = eσAT⁴ (Stefan)</text>
  <text x="515" y="118" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">λ_m·T = b (Wien)</text>
  <text x="515" y="135" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">No medium (vacuum)</text>
  <rect x="65" y="168" width="510" height="40" rx="7" fill="none" stroke="#64748B" stroke-width="1.2"/>
  <text x="320" y="192" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Expansion: ΔL = αLΔT · γ = 3α, β = 2α   |   Newton Cooling: dT/dt ∝ (T − T₀)</text>
</svg>

1. **Thermal Expansion:**
   - Linear: $\Delta L = L \alpha \Delta T$
   - Area: $\Delta A = A \beta \Delta T$
   - Volume: $\Delta V = V \gamma \Delta T$
   - Relation: $\alpha : \beta : \gamma = 1 : 2 : 3$ (so $\beta = 2\alpha$ and $\gamma = 3\alpha$).
2. **Specific Heat & Latent Heat (Change of State):**
   - Temperature change (no phase change): $Q = m c \Delta T$.
   - Phase change (at constant temperature): $Q = m L$ (where $L_f$ = latent heat of fusion, $L_v$ = latent heat of vaporization).
3. **Conduction (Solids):**
   - Rate of heat flow (heat current $H$) through a slab of area $A$, length $L$, thermal conductivity $K$, and temperature difference $\Delta T$:
$$H = \frac{dQ}{dt} = \frac{K A \Delta T}{L} = \frac{\Delta T}{R_{\text{th}}}$$
     where **Thermal Resistance** $R_{\text{th}} = \frac{L}{KA}$ (just like electrical resistance $R = \frac{L}{\sigma A}$!).
   - **Series combination:** $R_{\text{eq}} = R_1 + R_2$; Junction temperature $\theta = \frac{\theta_1 R_2 + \theta_2 R_1}{R_1 + R_2}$.
   - **Parallel combination:** $K_{\text{eff}} = \frac{K_1 A_1 + K_2 A_2}{A_1 + A_2}$.
4. **Convection (Fluids):**
   - Heat transfer by actual bulk movement of heated fluid (warm fluid is less dense and rises; cold fluid is denser and sinks—this is why a refrigerator's freezer is placed at the **top**!).
5. **Radiation (Stefan-Boltzmann Law & Newton's Law of Cooling):**
   - **Stefan-Boltzmann Law:** Power radiated by a black body of area $A$ at absolute temperature $T$ (in Kelvin):
$$P = \sigma A T^{4}$$
   - Net rate of cooling in surroundings at $T_0$: $P_{\text{net}} = e \sigma A (T^{4} - T_0^{4})$.
   - **Newton's Law of Cooling** (for small temperature difference $\Delta T$):
$$-\frac{dT}{dt} \propto (T - T_0)^{1}$$
     **Average form (AMUEEE Favorite):**
$$\frac{T_1 - T_2}{t} = k \left(\frac{T_1 + T_2}{2} - T_0\right)$$

#### Formulas, Symbols & SI Units
- Heat conduction: $H = \frac{KA\Delta T}{L} = \frac{\Delta T}{R_{\text{th}}}$
- Stefan-Boltzmann law: $P = e \sigma A T^{4}$
- Newton's law of cooling: $\frac{T_1 - T_2}{t} = k\left(\frac{T_1 + T_2}{2} - T_0\right)$
- $K$: Thermal conductivity, SI unit is $\text{W}\cdot\text{m}^{-1}\cdot\text{K}^{-1}$.
- $\sigma$: Stefan's constant, $5.67 \times 10^{-8}\text{ W}\cdot\text{m}^{-2}\cdot\text{K}^{-4}$.
- $T$: Absolute temperature, SI unit is kelvin ($\text{K}$).

#### Common Mistakes & Traps
- **Trap 1:** Plugging Celsius ($^{\circ}\text{C}$) into Stefan's law $P = \sigma A T^{4}$! **Correction:** ALWAYS convert to **Kelvin** ($T = t^{\circ}\text{C} + 273$) for radiation laws!
- **Trap 2:** In Newton's law of cooling, using $T_1$ instead of the average temperature $\frac{T_1 + T_2}{2}$ in the formula.

#### AMUEEE Speed Shortcuts
- **Thermal Resistance Analogy:** Treat heat conduction problems exactly like Ohm's law circuits ($H \leftrightarrow I$, $\Delta T \leftrightarrow V$, $R_{\text{th}} \leftrightarrow R$).
- **Stefan's Law Sphere Ratio:** Since $A = 4\pi r^{2}$, for two spheres of the same material:
$$\frac{P_1}{P_2} = \left(\frac{r_1}{r_2}\right)^{2}\left(\frac{T_1}{T_2}\right)^{4}$$

---

### Solved Examples (Topic 7.5)

#### Example 1 (Basic Foundation)
**Question:** How much heat is required to melt $2\text{ kg}$ of ice at $0^{\circ}\text{C}$ into water at $0^{\circ}\text{C}$? ($L_f = 3.36 \times 10^{5}\text{ J/kg}$)
**Solution:**
- Step 1: $Q = m L_f = 2 \times 3.36 \times 10^{5} = 6.72 \times 10^{5}\text{ J}$.

#### Example 2 (Application)
**Question:** If the absolute temperature of a black body is doubled, by what factor does its radiated power increase?
**Solution:**
- Step 1: $P \propto T^{4} \implies \frac{P_2}{P_1} = 2^{4} = 16$ times.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Two rods of identical dimensions with thermal conductivities $K_1 = 200$ and $K_2 = 300\text{ W/m}\cdot\text{K}$ are joined in series. Find the equivalent thermal conductivity.
**Solution:**
- Step 1: For equal-length rods in series, $K_{\text{eq}} = \frac{2 K_1 K_2}{K_1 + K_2} = \frac{2 \times 200 \times 300}{200 + 300} = 240\text{ W/m}\cdot\text{K}$.

#### Example 4 (Application)
$100\text{ g}$ of ice at $0^{\circ}\text{C}$ is mixed with $100\text{ g}$ of water at $60^{\circ}\text{C}$ in a thermally insulated calorimeter. Given latent heat of fusion $L_f = 80\text{ cal/g}$ and specific heat of water $c_w = 1\text{ cal/(g}\cdot^{\circ}\text{C)}$, find the final equilibrium temperature and the mass of unmelted ice (if any).

**Solution:**
- Maximum heat water can release in cooling from $60^{\circ}\text{C}$ to $0^{\circ}\text{C}$:
  $$Q_{\text{avail}} = m_w c_w \Delta T = 100 \times 1 \times 60 = 6000\text{ cal}$$
- Heat required to melt ALL $100\text{ g}$ of ice:
  $$Q_{\text{melt}} = m_i L_f = 100 \times 80 = 8000\text{ cal}$$

Since $Q_{\text{avail}} < Q_{\text{melt}}$, not all the ice melts! Therefore the final equilibrium temperature is **$0^{\circ}\text{C}$**.
Mass of ice melted:
$$m_{\text{melted}} = \frac{6000}{80} = 75\text{ g}$$
Remaining unmelted ice $= 100 - 75 = \mathbf{25\text{ g}}$.

#### Example 5 (AMUEEE Entrance Level)
Two rods of identical length $L$ and cross-section $A$, having thermal conductivities $K_1 = K$ and $K_2 = 3K$, are connected first in **series** and then in **parallel** between the same hot and cold reservoirs. Find the ratio of their effective thermal conductivities $K_s / K_p$.

**Solution:**
- **Series combination** (equal lengths):
  $$K_s = \frac{2 K_1 K_2}{K_1 + K_2} = \frac{2(K)(3K)}{K + 3K} = \frac{6K^{2}}{4K} = \frac{3}{2}K$$
- **Parallel combination** (equal areas):
  $$K_p = \frac{K_1 + K_2}{2} = \frac{K + 3K}{2} = 2K$$
- **Ratio:**
  $$\frac{K_s}{K_p} = \frac{3/2}{2} = \frac{3}{4}$$

---

### "Try These" Questions (Topic 7.5)
1. **[AMUEEE 2015]** Two spheres of the same material have radii $1\text{ m}$ and $4\text{ m}$ and temperatures $4000\text{ K}$ and $2000\text{ K}$ respectively. The ratio of energy radiated per second by the first sphere to the second is:
   a) $1 : 1$
   b) $16 : 1$
   c) $4 : 1$
   d) $1 : 9$

2. **[AMUEEE 2017]** The freezer in a refrigerator is located at the top section so that:
   a) The entire chamber of the refrigerator is cooled quickly due to convection
   b) The motor is not heated
   c) The heat gained from the environment is low
   d) The heat gained from the environment is high

3. **[AMUEEE 2021]** A body cools in $7\text{ minutes}$ from $60^{\circ}\text{C}$ to $40^{\circ}\text{C}$. What will be its temperature after the next $7\text{ minutes}$? (Temperature of surroundings is $10^{\circ}\text{C}$.)
   a) $30^{\circ}\text{C}$
   b) $20^{\circ}\text{C}$
   c) $35^{\circ}\text{C}$
   d) $28^{\circ}\text{C}$

4. **[AMUEEE 2024]** The temperature $\theta$ at the junction of two insulating sheets, having thermal resistances $R_1$ and $R_2$ as well as bottom and top temperatures $\theta_1$ and $\theta_2$, is given by:
   a) $\frac{\theta_1 R_2 + \theta_2 R_1}{R_1 + R_2}$
   b) $\frac{\theta_1 R_2 - \theta_2 R_1}{R_2 - R_1}$
   c) $\frac{\theta_2 R_2 - \theta_1 R_1}{R_2 - R_1}$
   d) $\frac{\theta_1 R_1 + \theta_2 R_2}{R_1 + R_2}$

5. **[Practice Question]** The coefficient of linear expansion of a metal is $\alpha$. Its coefficient of volume expansion $\gamma$ is:
   a) $\alpha$
   b) $2\alpha$
   c) $3\alpha$
   d) $\alpha/3$

6. **[Practice Question]** Heat reaches the Earth from the Sun primarily by:
   a) Conduction
   b) Convection
   c) Radiation
   d) Evaporation

7. **[Practice Question]** During the melting of ice at $0^{\circ}\text{C}$, the temperature of the ice-water mixture:
   a) Increases
   b) Decreases
   c) Remains constant
   d) First increases then decreases

8. **[AMUEEE Pattern Practice]** According to Wien displacement law, if the wavelength corresponding to maximum emission intensity from a blackbody shifts from $600\text{ nm}$ to $400\text{ nm}$, the ratio of its new absolute temperature to the old temperature ($T_2 / T_1$) is:
   a) $2 : 3$
   b) $3 : 2$
   c) $4 : 9$
   d) $9 : 4$

9. **[Practice Question]** The temperature at which the Celsius and Fahrenheit scales read the exact same numerical value is:
   a) $0^{\circ}$
   b) $-32^{\circ}$
   c) $-40^{\circ}$
   d) $+40^{\circ}$

10. **[Practice Question]** The ratio of linear, superficial (area), and cubical (volume) expansion coefficients $\alpha : \beta : \gamma$ of an isotropic solid is:
   a) $1 : 1 : 1$
   b) $1 : 2 : 3$
   c) $1 : 3 : 2$
   d) $3 : 2 : 1$

11. **[Practice Question]** The specific heat of steam is less than water, and the latent heat of vaporisation of water at $100^{\circ}\text{C}$ is roughly $540\text{ cal/g}$. Why do steam burns at $100^{\circ}\text{C}$ cause far worse injury than boiling water at $100^{\circ}\text{C}$?
   a) Steam is much hotter than $100^{\circ}\text{C}$ always
   b) Steam releases extra latent heat ($540\text{ cal/g}$) while condensing to water at $100^{\circ}\text{C}$
   c) Steam has higher density than water
   d) Boiling water cools instantly without releasing heat

12. **[Practice Question]** According to Stefan-Boltzmann law, the total power radiated per unit surface area of a blackbody at absolute temperature $T$ is proportional to:
   a) $T$
   b) $T^{2}$
   c) $T^{3}$
   d) $T^{4}$

13. **[Practice Question]** Two stars emit maximum radiation at wavelengths $500\text{ nm}$ (star A) and $250\text{ nm}$ (star B). Which star is hotter and by what factor?
   a) Star A is twice as hot
   b) Star B is twice as hot
   c) Star B is four times as hot
   d) Both have the same temperature

14. **[Practice Question]** Which mode of heat transfer requires NO material medium?
   a) Conduction
   b) Convection
   c) Radiation
   d) Both conduction and convection

15. **[Practice Question]** In steady-state heat conduction through a uniform rod of length $L$ with ends maintained at $T_1$ and $T_2$ ($T_1 > T_2$), the thermal resistance of the rod is:
   a) $\frac{KA}{L}$
   b) $\frac{L}{KA}$
   c) $\frac{KL}{A}$
   d) $\frac{A}{KL}$

#### Answer Key (Topic 7.5)
1. a
2. a
3. d
4. a
5. c
6. c
7. c
8. b
9. c
10. b
11. b
12. d
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 7.5)
1. **a:** $\frac{P_1}{P_2} = \left(\frac{r_1}{r_2}\right)^{2}\left(\frac{T_1}{T_2}\right)^{4} = \left(\frac{1}{4}\right)^{2}\left(\frac{4000}{2000}\right)^{4} = \frac{1}{16} \times 16 = 1 : 1$.
2. **a:** Cold air near the top freezer is denser and sinks down, while warm air rises, setting up convection currents that cool the entire chamber quickly.
3. **d:** First 7 min: $\frac{60 - 40}{7} = k\left(\frac{60 + 40}{2} - 10\right) \implies \frac{20}{7} = 40k \implies k = \frac{1}{14}$. Next 7 min: $\frac{40 - T}{7} = \frac{1}{14}\left(\frac{40 + T}{2} - 10\right) \implies 2(40 - T) = 10 + \frac{T}{2} \implies 70 = 2.5T \implies T = 28^{\circ}\text{C}$.
4. **a:** In steady state, heat current is equal: $\frac{\theta_2 - \theta}{R_2} = \frac{\theta - \theta_1}{R_1} \implies R_1\theta_2 - R_1\theta = R_2\theta - R_2\theta_1 \implies \theta = \frac{\theta_1 R_2 + \theta_2 R_1}{R_1 + R_2}$.
5. **c:** $\gamma = 3\alpha$.
6. **c:** Radiation requires no medium and travels through the vacuum of space.
7. **c:** During a change of state, supplied heat goes into latent heat (breaking bonds), so temperature stays constant.
8. **b:** By Wien law, $\lambda_m T = b$ (constant). Thus $\frac{T_2}{T_1} = \frac{\lambda_{m1}}{\lambda_{m2}} = \frac{600}{400} = \frac{3}{2}$.
9. **c:** Setting $C = F = x$ in $\frac{C}{5} = \frac{F-32}{9}$ gives $9x = 5x - 160 \implies 4x = -160 \implies x = -40^{\circ}$.
10. **b:** For an isotropic solid, $\beta = 2\alpha$ and $\gamma = 3\alpha$, giving $\alpha : \beta : \gamma = 1 : 2 : 3$.
11. **b:** On touching skin, steam first condenses at $100^{\circ}\text{C}$, dumping $540\text{ cal/g}$ of latent heat in addition to cooling from $100^{\circ}\text{C}$.
12. **d:** Stefan-Boltzmann law: $E = \sigma T^{4}$, where $\sigma = 5.67 \times 10^{-8}\text{ W}\cdot\text{m}^{-2}\cdot\text{K}^{-4}$.
13. **b:** By Wien law $T \propto 1/\lambda_m$, so $T_B / T_A = 500/250 = 2$. Star B (bluer) is twice as hot.
14. **c:** Thermal radiation propagates via electromagnetic waves and travels through vacuum (e.g., sunlight reaching Earth).
15. **b:** Comparing $H = \frac{T_1 - T_2}{L/(KA)}$ with Ohm law $I = \frac{\Delta V}{R}$ gives thermal resistance $R_{\text{th}} = \frac{L}{KA}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** According to Newton's law of cooling, the rate of cooling of a body is proportional to $(\Delta\theta)^{n}$, where $\Delta\theta$ is the difference of the temperature of the body and surroundings, and $n$ is equal to:
   a) Four
   b) Three
   c) Two
   d) One

2. **[AMUEEE 2016]** Two wires of equal cross-section, one made of steel and the other of copper, are joined end to end. When the combination is kept under tension, the elongations in the two wires are found to be equal ($Y_{\text{steel}} = 2 \times 10^{11}\text{ N/m}^{2}$ and $Y_{\text{copper}} = 1.1 \times 10^{11}\text{ N/m}^{2}$). The ratio of the lengths of the two wires is:
   a) $20 : 11$
   b) $2 : 1$
   c) $1 : 2$
   d) $1 : 1$

3. **[AMUEEE 2016]** A cylinder of radius $R$ made of a material of thermal conductivity $K_1$ is surrounded by a cylindrical shell of inner radius $R$ and outer radius $2R$ made of a material of thermal conductivity $K_2$. The two ends of the combined system are maintained at two different temperatures. The effective thermal conductivity of the system is:
   a) $\frac{3K_1 + K_2}{4}$
   b) $\frac{K_1 + 3K_2}{4}$
   c) $K_1 + K_2$
   d) $\frac{K_1 K_2}{K_1 + K_2}$

4. **[AMUEEE 2016]** Work done in increasing the size of a soap bubble from a radius of $3\text{ cm}$ to $5\text{ cm}$ is nearly (surface tension of soap solution $= 0.03\text{ N/m}$):
   a) $4\pi\text{ mJ}$
   b) $0.4\pi\text{ mJ}$
   c) $0.2\pi\text{ mJ}$
   d) $2\pi\text{ mJ}$

5. **[AMUEEE 2020]** The pressure applied from all directions on a cube is $p$. How much should its temperature be raised to maintain the original volume? The volume elasticity (bulk modulus) of the cube is $\beta$ and the coefficient of volume expansion is $\alpha$:
   a) $\frac{p}{\alpha\beta}$
   b) $\frac{p\alpha}{\beta}$
   c) $\frac{p\beta}{\alpha}$
   d) $\frac{\alpha\beta}{p}$

6. **[AMUEEE 2020]** One end of a uniform wire of length $L$ and weight $w$ is attached rigidly to a point in the roof and a weight $w_1$ is suspended from its lower end. If $S$ is the area of cross-section of the wire, then the stress in the wire at a height $\frac{3L}{4}$ from its lower end is:
   a) $\frac{w_1}{S}$
   b) $\frac{w_1 + (w/4)}{S}$
   c) $\frac{w_1 + (3w/4)}{S}$
   d) $\frac{w_1 + w}{S}$

7. **[AMUEEE 2020]** The density of liquid contained in a tank of area $0.5\text{ m}^{2}$ is $1200\text{ kg/m}^{3}$. It has a hole of area $1\text{ cm}^{2}$ near the bottom. A load of $30\text{ kg}$ is applied on the liquid at the top. Find the velocity of efflux when the height of liquid level is $75\text{ cm}$ above the bottom ($g = 10\text{ m/s}^{2}$):
   a) $2\text{ m/s}$
   b) $4\text{ m/s}$
   c) $6\text{ m/s}$
   d) $8\text{ m/s}$

8. **[AMUEEE 2020]** A cylindrical vessel of radius $r$ containing a liquid is rotating about a vertical axis through the centre of its circular base with angular velocity $\omega$. What is the difference in the height of liquid at the centre of the vessel and its edge?
   a) $\frac{r\omega}{2g}$
   b) $\frac{r^{2}\omega^{2}}{2g}$
   c) $\sqrt{2gr\omega}$
   d) $\frac{\omega^{2}}{2gr^{2}}$

9. **[AMUEEE 2020]** If a body coated black at $600\text{ K}$ surrounded by atmosphere at $300\text{ K}$ has cooling rate $r_0$, the same body at $900\text{ K}$ surrounded by the same atmosphere will have cooling rate equal to:
   a) $\frac{16}{3}r_0$
   b) $\frac{8}{16}r_0$
   c) $16 r_0$
   d) $4 r_0$

10. **[AMUEEE 2021]** An ice cube is suspended in vacuum in a gravity-free hall. As the ice melts, it:
    a) Will retain its cubical shape
    b) Will change its shape to spherical
    c) Will fall down on the floor of the hall
    d) Will fly up

11. **[AMUEEE 2021]** The velocity of water in a river is $18\text{ km/h}$ near the surface. If the river is $5\text{ m}$ deep, the shearing stress between the horizontal layers of water is (Coefficient of viscosity of water $= 10^{-2}\text{ poise}$):
    a) $10^{-2}\text{ N/m}^{2}$
    b) $10^{-3}\text{ N/m}^{2}$
    c) $10^{-4}\text{ N/m}^{2}$
    d) $10^{-5}\text{ N/m}^{2}$

12. **[AMUEEE 2021]** If a number of little droplets of water, all of the same radius $r$, coalesce to form a single drop of radius $R$, then the rise in temperature is given by (where $T$ is surface tension, $\rho$ is density, and $J$ is mechanical equivalent of heat):
    a) $\frac{2J}{T\rho}\left(\frac{1}{r} - \frac{1}{R}\right)$
    b) $\frac{3T}{\rho J}\left(\frac{1}{r} - \frac{1}{R}\right)$
    c) $\frac{T}{\rho J}\left(\frac{1}{r} - \frac{1}{R}\right)$
    d) $\frac{3J}{\rho T}\left(\frac{1}{r} - \frac{1}{R}\right)$

13. **[AMUEEE 2023]** If two water droplets merge with each other to form a larger droplet, in this process:
    a) Energy will be liberated
    b) Energy will be absorbed
    c) Energy will neither be liberated nor absorbed
    d) Some mass will be converted into energy

14. **[AMUEEE 2023]** Two rods A and B are of equal length. Each rod has its ends at temperatures $T_1$ and $T_2$ ($T_1 > T_2$). What is the condition that will ensure equal rates of heat flow through rods A and B?
    a) $\frac{A_1}{A_2} = \frac{K_1}{K_2}$
    b) $\frac{A_1}{A_2} = \frac{K_2}{K_1}$
    c) $\frac{A_1}{A_2} = \frac{K_1^{2}}{K_2^{2}}$
    d) $\frac{A_1}{A_2} = \frac{K_2^{2}}{K_1^{2}}$

15. **[AMUEEE 2025]** An air bubble of radius $0.1\text{ cm}$ lies at a depth of $20\text{ cm}$ below the free surface of a liquid of density $1000\text{ kg/m}^{3}$. If the pressure inside the bubble is $2100\text{ N/m}^{2}$ greater than the atmospheric pressure, then the surface tension of the liquid in SI unit is ($g = 10\text{ m/s}^{2}$):
    a) $0.02$
    b) $0.1$
    c) $0.25$
    d) $0.05$

16. **[AMUEEE 2025]** A capillary tube of length $10h$ is dipped in water, and water rises to height $h$. If the tube is cut to half its length ($5h$), the new height of water in the tube is:
    a) $0.5h$
    b) $h$
    c) $2h$
    d) $5h$

17. **[AMUEEE 2023]** A liquid of density $d$ and surface tension $S$ rises to height $h$ in a capillary tube of diameter $D$. If the angle of contact is $0^{\circ}$, the weight of the liquid in the capillary tube is:
    a) $\pi D^{2} S$
    b) $\pi D S$
    c) $\pi D S^{2}$
    d) $\pi D^{2} S^{2}$

18. **[Practice Question]** The compressibility of a substance is defined as:
    a) Young's modulus
    b) Reciprocal of Young's modulus
    c) Bulk modulus
    d) Reciprocal of bulk modulus

19. **[Practice Question]** A small sphere falls through a viscous fluid. Its terminal velocity is proportional to:
    a) $r$
    b) $r^{2}$
    c) $1/r$
    d) $1/r^{2}$

20. **[Practice Question]** The SI unit of thermal conductivity $K$ is:
    a) $\text{W}\cdot\text{m}^{-1}\cdot\text{K}^{-1}$
    b) $\text{W}\cdot\text{m}\cdot\text{K}^{-1}$
    c) $\text{J}\cdot\text{m}^{-1}\cdot\text{K}^{-1}$
    d) $\text{W}\cdot\text{m}^{-2}\cdot\text{K}^{-1}$

21. **[Practice Question]** When a metal ring with a gap is heated, the width of the gap:
    a) Decreases
    b) Increases
    c) Remains unchanged
    d) First increases then decreases

22. **[Practice Question]** Water has its maximum density at:
    a) $0^{\circ}\text{C}$
    b) $4^{\circ}\text{C}$
    c) $100^{\circ}\text{C}$
    d) $-4^{\circ}\text{C}$

23. **[Practice Question]** The excess pressure inside a soap bubble of radius $R$ is $P$. The excess pressure inside another soap bubble of radius $2R$ of the same solution is:
    a) $2P$
    b) $P/2$
    c) $4P$
    d) $P/4$

24. **[Practice Question]** Which of the following is the best conductor of heat?
    a) Iron
    b) Silver
    c) Copper
    d) Aluminium

25. **[Practice Question]** The relation between stress ($S$), strain ($\epsilon$), and Young's modulus ($Y$) is:
    a) $Y = S \epsilon$
    b) $Y = S / \epsilon$
    c) $Y = \epsilon / S$
    d) $Y = S^{2} / \epsilon$

26. **[AMUEEE Pattern Practice]** A uniform metal rod of length $1\text{ m}$ ($\alpha = 2 \times 10^{-5}\ ^{\circ}\text{C}^{-1}$, $Y = 2 \times 10^{11}\text{ N/m}^{2}$) is clamped tightly at both ends and heated by $50^{\circ}\text{C}$. The thermal stress developed in the rod is:
    a) $2 \times 10^{7}\text{ N/m}^{2}$
    b) $2 \times 10^{8}\text{ N/m}^{2}$
    c) $1 \times 10^{8}\text{ N/m}^{2}$
    d) $4 \times 10^{8}\text{ N/m}^{2}$

27. **[AMUEEE Pattern Practice]** A solid cube of side $a$ and density $\rho_s$ floats in a liquid of density $\rho_L$ ($\rho_L > \rho_s$). What fraction of its height remains **above** the liquid surface?
    a) $\frac{\rho_s}{\rho_L}$
    b) $1 - \frac{\rho_s}{\rho_L}$
    c) $\frac{\rho_L}{\rho_s} - 1$
    d) $\frac{1}{2}$

28. **[AMUEEE Pattern Practice]** If the absolute temperature of a blackbody is doubled, the rate at which it radiates thermal energy becomes:
    a) $2$ times
    b) $4$ times
    c) $8$ times
    d) $16$ times

29. **[Practice Question]** The unit of thermal resistance in SI is:
    a) $\text{K/W}$
    b) $\text{W/K}$
    c) $\text{J/K}$
    d) $\text{W}\cdot\text{m}^{-1}\cdot\text{K}^{-1}$

30. **[Practice Question]** A perfectly black body is one which:
    a) Reflects all incident radiation
    b) Transmits all incident radiation
    c) Absorbs all radiation incident on it regardless of wavelength
    d) Emits only ultraviolet radiation

31. **[Practice Question]** When a brass disc with a circular hole at its centre is heated uniformly, the diameter of the hole:
    a) Decreases
    b) Increases
    c) Remains constant
    d) First decreases then increases

32. **[Practice Question]** An ideal fluid is defined as a fluid that is:
    a) Compressible and viscous
    b) Incompressible and non-viscous (irrotational)
    c) Highly viscous and dense
    d) Capable of sustaining static shear stress

33. **[Practice Question]** A capillary tube lifts water to height $h$. If the radius of the capillary tube is doubled, water will rise to height:
    a) $2h$
    b) $h$
    c) $h/2$
    d) $h/4$

34. **[Practice Question]** The dimensional formula of the coefficient of viscosity $\eta$ is:
    a) $[ML^{-1}T^{-1}]$
    b) $[MLT^{-1}]$
    c) $[ML^{-1}T^{-2}]$
    d) $[ML^{2}T^{-1}]$

35. **[Practice Question]** According to Kirchhoff law of radiation, at a given temperature, the ratio of emissive power to absorptive power ($E_\lambda / a_\lambda$) is:
    a) Zero for all bodies
    b) Dependent on body shape only
    c) Equal to the emissive power of a blackbody at the same temperature and wavelength
    d) Maximum for a shiny mirror

36. **[Practice Question]** A rubber cord stretches much more than a steel wire of the same dimensions under the same load. Therefore, compared to rubber, steel is:
    a) Less elastic
    b) More elastic
    c) Equally elastic
    d) Perfectly plastic

37. **[Practice Question]** The principle behind the working of a Venturimeter (measuring flow speed in pipes) is:
    a) Stokes law
    b) Pascal law
    c) Bernoulli theorem
    d) Newton law of cooling

38. **[Practice Question]** The surface tension of water decreases when soap or detergent is added because detergent:
    a) Increases water density drastically
    b) Lowers cohesive forces at the surface so water wets dirt more easily
    c) Freezes the surface layer
    d) Increases the angle of contact to $180^{\circ}$

39. **[Practice Question]** In the stress-strain curve of a ductile metal wire, the point up to which stress is directly proportional to strain is called the:
    a) Yield point
    b) Fracture point
    c) Proportional limit
    d) Ultimate tensile strength

40. **[Practice Question]** The latent heat of fusion of ice at $0^{\circ}\text{C}$ is approximately:
    a) $80\text{ cal/g}$ ($3.35 \times 10^{5}\text{ J/kg}$)
    b) $540\text{ cal/g}$ ($2.26 \times 10^{6}\text{ J/kg}$)
    c) $1\text{ cal/g}$ ($4186\text{ J/kg}$)
    d) $100\text{ cal/g}$ ($4.18 \times 10^{5}\text{ J/kg}$)

---

### Answer Key (Unit-End Practice Set)
1. d
2. a
3. b
4. b
5. a
6. c
7. b
8. b
9. a
10. b
11. b
12. b
13. a
14. b
15. d
16. b
17. b
18. d
19. b
20. a
21. b
22. b
23. b
24. b
25. b
26. b
27. b
28. d
29. a
30. c
31. b
32. b
33. c
34. a
35. c
36. b
37. c
38. b
39. c
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **d:** By Newton's law of cooling, $-\frac{d\theta}{dt} \propto (\Delta\theta)^{1}$, so $n = 1$.
2. **a:** $\Delta L = \frac{FL}{AY}$. Since $F, A, \Delta L$ are equal, $\frac{L_1}{Y_1} = \frac{L_2}{Y_2} \implies \frac{L_1}{L_2} = \frac{2 \times 10^{11}}{1.1 \times 10^{11}} = 20 : 11$.
3. **b:** Parallel combination: $A_1 = \pi R^{2}$, $A_2 = \pi(2R)^{2} - \pi R^{2} = 3\pi R^{2}$. $K_{\text{eff}} = \frac{K_1(\pi R^{2}) + K_2(3\pi R^{2})}{4\pi R^{2}} = \frac{K_1 + 3K_2}{4}$.
4. **b:** $W = 8\pi (R_2^{2} - R_1^{2}) T = 8\pi (25 - 9) \times 10^{-4} \times 0.03 = 0.384\pi \times 10^{-3}\text{ J} \approx 0.4\pi\text{ mJ}$.
5. **a:** Compression due to pressure $\frac{\Delta V}{V} = \frac{p}{\beta}$. Thermal expansion $\frac{\Delta V}{V} = \alpha\Delta\theta$. Equating both: $\Delta\theta = \frac{p}{\alpha\beta}$.
6. **c:** Tension at height $3L/4$ from bottom supports $w_1$ plus $3/4$ of the wire's own weight: $T = w_1 + \frac{3w}{4}$. Stress $= \frac{w_1 + 3w/4}{S}$.
7. **b:** Pressure at top $P_1 = P_0 + \frac{30 \times 10}{0.5} = P_0 + 600\text{ Pa}$. By Bernoulli's equation, $600 + \rho g h = \frac{1}{2}\rho v^{2} \implies 600 + (1200)(10)(0.75) = 600 v^{2} \implies 9600 = 600 v^{2} \implies v^{2} = 16 \implies v = 4\text{ m/s}$.
8. **b:** Standard rotating fluid result from Bernoulli's theorem: $h = \frac{r^{2}\omega^{2}}{2g}$.
9. **a:** Cooling rate $\propto (T^{4} - T_0^{4})$. Ratio $= \frac{900^{4} - 300^{4}}{600^{4} - 300^{4}} = \frac{3^{4} - 1^{4}}{2^{4} - 1^{4}} = \frac{81 - 1}{16 - 1} = \frac{80}{15} = \frac{16}{3}$.
10. **b:** Without gravity, surface tension pulls the melted water into a sphere (minimum surface area).
11. **b:** $v = 18\text{ km/h} = 5\text{ m/s}$. $\eta = 10^{-2}\text{ poise} = 10^{-3}\text{ Pa}\cdot\text{s}$. Shear stress $= \eta \frac{v}{h} = 10^{-3} \times \frac{5}{5} = 10^{-3}\text{ N/m}^{2}$.
12. **b:** Energy released per unit volume $= 3T\left(\frac{1}{r} - \frac{1}{R}\right)$. Equating to $\rho c \Delta\theta$ (with $c = 1\text{ cal/g}\cdot^{\circ}\text{C} = J$) gives $\Delta\theta = \frac{3T}{\rho J}\left(\frac{1}{r} - \frac{1}{R}\right)$.
13. **a:** Merging decreases total surface area, so surface energy decreases and **energy is liberated**.
14. **b:** $H = \frac{KA\Delta T}{L}$. For equal $H, L, \Delta T$, $K_1 A_1 = K_2 A_2 \implies \frac{A_1}{A_2} = \frac{K_2}{K_1}$.
15. **d:** Excess pressure over atmosphere $= \rho g h + \frac{2T}{R}$. Thus $2100 = (1000)(10)(0.20) + \frac{2T}{10^{-3}} \implies 2100 = 2000 + 2000T \implies 2000T = 100 \implies T = 0.05\text{ N/m}$.
16. **b:** Since the new tube length $5h$ is still greater than $h$, water rises to the exact same height $h$.
17. **b:** Upward surface tension force $= S \times (\text{circumference}) = S \times \pi D$ balances the weight of the liquid column.
18. **d:** Compressibility $= \frac{1}{B}$ (reciprocal of bulk modulus).
19. **b:** $v_t = \frac{2r^{2}(\rho - \sigma)g}{9\eta} \propto r^{2}$.
20. **a:** From $H = \frac{KA\Delta T}{L}$, $K$ has SI unit $\text{W}\cdot\text{m}^{-1}\cdot\text{K}^{-1}$.
21. **b:** Thermal expansion acts like a photographic enlargement—every linear dimension, including the gap, **increases**.
22. **b:** Due to anomalous expansion of water, its density is maximum at $4^{\circ}\text{C}$.
23. **b:** $\Delta P = \frac{4T}{R} \propto \frac{1}{R}$. Doubling radius halves the excess pressure to $P/2$.
24. **b:** Silver has the highest thermal conductivity among all metals.
25. **b:** By Hooke's law, $Y = \text{Stress} / \text{Strain} = S/\epsilon$.
26. **b:** Thermal stress $= Y \alpha \Delta T = (2 \times 10^{11})(2 \times 10^{-5})(50) = 2 \times 10^{8}\text{ N/m}^{2}$ (independent of rod length and cross-section).
27. **b:** Fraction submerged $= \frac{\rho_s}{\rho_L}$. Hence fraction exposed above the surface $= 1 - \frac{\rho_s}{\rho_L}$.
28. **d:** By Stefan-Boltzmann law, $P \propto T^{4}$, so doubling $T$ increases radiation rate by $2^{4} = 16$ times.
29. **a:** From $R_{\text{th}} = \frac{\Delta T}{H}$, the SI unit is $\text{K/W}$ (or $^{\circ}\text{C/W}$).
30. **c:** A blackbody has absorptivity $a = 1$ (and emissivity $e = 1$) across all wavelengths.
31. **b:** Thermal expansion scales every linear dimension uniformly (photographic enlargement), so the hole diameter **increases**.
32. **b:** Bernoulli equation applies strictly to steady, incompressible, non-viscous (zero $\eta$), and irrotational flow.
33. **c:** By Jurin law, $h = \frac{2T\cos\theta}{\rho g r} \propto \frac{1}{r}$, so doubling $r$ halves the rise to $h/2$.
34. **a:** From $\eta = \frac{F/A}{v/x}$, $[\eta] = \frac{[ML^{-1}T^{-2}]}{[T^{-1}]} = [ML^{-1}T^{-1}]$.
35. **c:** Kirchhoff law states good absorbers are good emitters: $E_\lambda / a_\lambda = E_{\lambda,\text{blackbody}}$.
36. **b:** Elasticity is measured by Young modulus $Y = \text{Stress}/\text{Strain}$. Since steel undergoes far smaller strain for the same stress, $Y_{\text{steel}} \gg Y_{\text{rubber}}$, so steel is **more elastic**.
37. **c:** A Venturimeter relates flow rate to the pressure difference created by a constriction using continuity and Bernoulli theorem.
38. **b:** Detergent molecules reduce surface tension and lower the contact angle, helping water penetrate narrow fabric pores.
39. **c:** Hooke law holds strictly up to the proportional limit; the elastic limit lies slightly beyond it (where strain still recovers on unloading).
40. **a:** Standard latent heats for water: fusion of ice $= 80\text{ cal/g} \approx 3.35 \times 10^{5}\text{ J/kg}$; vaporisation $= 540\text{ cal/g} \approx 2.26 \times 10^{6}\text{ J/kg}$.
