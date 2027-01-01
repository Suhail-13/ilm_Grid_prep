# Unit 09: Kinetic Theory of Gases (Sequence 08 of 20 — Official Unit 09)

> **Prerequisite Note:** Placed intentionally **before** Unit 08 (Thermodynamics) in the recommended study sequence because ideal-gas pressure, degrees of freedom $f$, internal energy $U = \frac{f}{2}nRT$, and molar specific heats $C_V, C_P, \gamma$ are the foundation for every thermodynamic law and process! Builds on Unit 03 (impulse $\Delta p / \Delta t$) and Unit 04 (kinetic energy).

## Complete List of JEE Main Topics in Unit 09
- Equation of state of a perfect gas, assumptions of kinetic theory of gases, and concept of pressure
- Work done on compressing a gas, and r.m.s., average, and most probable speeds of gas molecules
- Kinetic interpretation of temperature, degrees of freedom, and law of equipartition of energy
- Applications of equipartition to specific heat capacities ($C_V, C_P, \gamma$) of gases, internal energy, and gas mixtures
- Concept of mean free path ($\lambda$), collision frequency ($Z$), and Avogadro's number ($N_A$)

---

## Topic 9.1: Perfect Gas Equation, Kinetic Theory Assumptions & Gas Pressure

### Full Detailed Explanation

#### Everyday Intuition
Inflate a bicycle tyre and the rubber turns rock-hard! Inside that tyre, trillions of invisible air molecules race at roughly the speed of a jet plane ($500\text{ m/s}$), slamming relentlessly against the rubber wall and bouncing back! Each bounce delivers a tiny impulse $\Delta p$; multiply by billions of hits per second per square metre, and you feel smooth, steady **gas pressure**!

#### Step-by-Step Concept Mechanism
1. **Equation of State of an Ideal (Perfect) Gas:**
   $$PV = nRT = Nk_B T, \qquad P = \frac{\rho RT}{M} = n_v k_B T$$
   - $n = \frac{m}{M} = \frac{N}{N_A}$ (moles), $M$ = molar mass ($\text{kg/mol}$!), $n_v = \frac{N}{V}$ (number density, $\text{m}^{-3}$).
   - Universal gas constant: $R = 8.314\text{ J/(mol}\cdot\text{K)} \approx 25/3\text{ J/(mol}\cdot\text{K)}$.
   - Avogadro's number: $N_A = 6.023 \times 10^{23}\text{ mol}^{-1}$.
   - Boltzmann constant: $k_B = \frac{R}{N_A} = 1.38 \times 10^{-23}\text{ J/K}$.
   - **Gas laws (fixed $n$):**
     - **Boyle's law (const $T$):** $PV = \text{const}$ ($P_1 V_1 = P_2 V_2$).
     - **Charles' law (const $P$):** $\frac{V}{T} = \text{const}$.
     - **Gay-Lussac's law (const $V$):** $\frac{P}{T} = \text{const}$ (**$T$ MUST be in kelvin!**).
   - **Dalton's law of partial pressures (non-reacting mixture):** $P_{\text{total}} = (n_1 + n_2 + \dots)\frac{RT}{V}$.
2. **Core Assumptions of Kinetic Theory of Gases (KTG):**
   - Molecules are point-like, identical (for pure gas), occupying negligible volume compared to the container.
   - Zero intermolecular attraction/repulsion except during **brief elastic collisions**.
   - Random motion obeying Newton's laws; gravity is negligible over small vessels.
   - Duration of a collision is tiny compared to the time between collisions.
3. **Derivation of Kinetic Pressure Formula:**
   - Molecule of mass $m_0$ hitting a wall with $x$-velocity $v_x$ rebounds elastically: $\Delta p_x = -2m_0 v_x$.
   - Over time $\Delta t$, wall force averages across $N$ molecules with $\langle v_x^2 \rangle = \langle v_y^2 \rangle = \langle v_z^2 \rangle = \frac{1}{3}v_{\text{rms}}^2$ (isotropy!):
     $$P = \frac{1}{3}\frac{Nm_0}{V}v_{\text{rms}}^2 = \frac{1}{3}\rho\,v_{\text{rms}}^2 = \frac{2}{3}\left(\frac{E_{\text{trans}}}{V}\right)$$
   - Pressure equals **two-thirds of the translational kinetic energy per unit volume**!
4. **Isothermal Ideal Gas in a Rotating Tube (Length $\ell$, Angular Speed $\omega$):**
   - Balance outward centrifugal force on slice $dx$: $dP = \rho\omega^2 x\,dx = \frac{PM}{RT}\omega^2 x\,dx$.
   - Integrating from $0$ to $\ell$:
     $$P_B = P_A\,\exp\!\left(\frac{M\omega^2\ell^2}{2RT}\right)$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP91B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP91R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
    <marker id="arrP91G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Molecular Wall Collision &amp; Origin of Ideal Gas Pressure</text>
  <!-- Left: Cube with bouncing molecule -->
  <rect x="52" y="64" width="168" height="122" rx="4" fill="#2563EB" fill-opacity="0.06" stroke="#64748B" stroke-width="2"/>
  <line x1="220" y1="64" x2="220" y2="186" stroke="#DC2626" stroke-width="4"/>
  <circle cx="132" cy="110" r="8" fill="#2563EB"/>
  <line x1="140" y1="110" x2="210" y2="110" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP91G)"/>
  <text x="172" y="102" text-anchor="middle" font-size="9.4" font-weight="bold" fill="#0F9D58">+v_x</text>
  <line x1="212" y1="138" x2="146" y2="138" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP91R)"/>
  <text x="176" y="156" text-anchor="middle" font-size="9.4" font-weight="bold" fill="#DC2626">-v_x (&#x0394;p = 2mv_x)</text>
  <text x="136" y="212" text-anchor="middle" font-size="9.8" font-weight="bold" fill="currentColor">Elastic wall hits &#x21D2; Force</text>
  <text x="136" y="228" text-anchor="middle" font-size="9.2" fill="#64748B">Isotropy: &#x27E8;v_x&#x00B2;&#x27E9; = v_rms&#x00B2; / 3</text>
  <!-- Divider -->
  <line x1="264" y1="46" x2="264" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Core equations -->
  <text x="448" y="64" text-anchor="middle" font-size="11.2" font-weight="bold" fill="#B8860B">Master Ideal-Gas Relations</text>
  <rect x="290" y="76" width="318" height="34" rx="5" fill="#2563EB" fill-opacity="0.09" stroke="#2563EB" stroke-width="1.2"/>
  <text x="449" y="97" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#2563EB">PV = nRT = N k_B T  (T in kelvin!)</text>
  <rect x="290" y="118" width="318" height="34" rx="5" fill="#0F9D58" fill-opacity="0.09" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="449" y="139" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#0F9D58">P = &#x2153; &#x03C1; v_rms&#x00B2; = &#x2154; (E_trans / V)</text>
  <rect x="290" y="160" width="318" height="52" rx="5" fill="#B8860B" fill-opacity="0.09" stroke="#B8860B" stroke-width="1.2"/>
  <text x="449" y="181" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#B8860B">Mixture: P = (n1 + n2 + ...) RT / V</text>
  <text x="449" y="199" text-anchor="middle" font-size="9.2" fill="#64748B">Rotating tube: P_B = P_A exp(M&#x03C9;&#x00B2;l&#x00B2; / 2RT)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Ideal gas law:** $PV = nRT = Nk_B T$; **Density form:** $PM = \rho RT$
- **Kinetic pressure:** $P = \frac{1}{3}\rho v_{\text{rms}}^2 = \frac{2}{3}\frac{E_{\text{trans}}}{V}$
- **Constants:** $R = 8.314\text{ J/(mol}\cdot\text{K)}$, $k_B = 1.38\times 10^{-23}\text{ J/K}$, $N_A = 6.02\times 10^{23}\text{ mol}^{-1}$

#### Common Mistakes & Traps
1. **Doubling Celsius temperature instead of Kelvin:** Heating from $50^\circ\text{C}$ to "double its Celsius temperature" ($100^\circ\text{C}$) gives $\frac{T_2}{T_1} = \frac{373}{323}$, NOT $2$! Always convert $T(\text{K}) = t(^\circ\text{C}) + 273$!
2. **Writing $M = 32$ instead of $0.032\text{ kg/mol}$ in SI equations:** Molar mass in $\text{g/mol}$ must be multiplied by $10^{-3}$ in SI!
3. **Forgetting $P = \frac{2}{3}\frac{E}{V}$ applies to *translational* energy $E_{\text{trans}}$ only** (not rotational/vibrational modes!).

#### JEE Main Speed Shortcuts
- **Equal masses of two gases in same $V, T$:** $\frac{P_A}{P_B} = \frac{n_A}{n_B} = \frac{M_B}{M_A}$! ($\text{H}_2$ vs $\text{O}_2$: $32/2 = 16$!)
- **At $1\text{ atm}$ and $273\text{ K}$ (STP):** $1\text{ mol}$ occupies $22.4\text{ L}$.

---

### Solved Examples (Topic 9.1)

#### Example 1 (Class 10 Foundation — Ideal Gas Pressure)
Find the pressure exerted by $2\text{ mol}$ of an ideal gas in a $5\text{ L}$ vessel at $27^\circ\text{C}$ ($R = 8.3\text{ J/(mol}\cdot\text{K)}$).
- **Solution:**
  $$P = \frac{nRT}{V} = \frac{2 \times 8.3 \times 300}{5\times 10^{-3}} = 9.96 \times 10^5\text{ Pa} \approx 10\text{ atm}$$

#### Example 2 (Intermediate — Number Density From Pressure)
Find the number density ($N/V$) of gas molecules at $1.38 \times 10^5\text{ Pa}$ and $300\text{ K}$ ($k_B = 1.38 \times 10^{-23}\text{ J/K}$).
- **Solution:**
  $$\frac{N}{V} = \frac{P}{k_B T} = \frac{1.38 \times 10^5}{1.38 \times 10^{-23} \times 300} = \frac{10^{26}}{3} \approx 3.33 \times 10^{25}\text{ m}^{-3}$$

#### Example 3 (Intermediate — Gas Mixture Pressure)
$16\text{ g}$ of $\text{O}_2$ and $14\text{ g}$ of $\text{N}_2$ sit in a container of volume $V$ at temperature $T$. Find the total pressure.
- **Solution:**
  $$n_{\text{total}} = \frac{16}{32} + \frac{14}{28} = 0.5 + 0.5 = 1\text{ mol} \implies P = \frac{RT}{V}$$

#### Example 4 (JEE Level — Pressure From Translational Energy Density)
The translational kinetic energy of gas molecules in a $2\text{ L}$ vessel is $300\text{ J}$. Find the pressure of the gas.
- **Solution:**
  $$P = \frac{2}{3}\frac{E_{\text{trans}}}{V} = \frac{2}{3}\times\frac{300}{2\times 10^{-3}} = 10^5\text{ Pa} = 1\text{ atm}$$

#### Example 5 (JEE Main Level — Constant Volume Heating in Kelvin)
A sealed steel cylinder holds gas at $2\text{ atm}$ and $27^\circ\text{C}$. If heated to $177^\circ\text{C}$, find the new pressure.
- **Solution:**
  $$T_1 = 300\text{ K},\; T_2 = 450\text{ K} \implies P_2 = 2 \times \frac{450}{300} = 3\text{ atm}$$

---

### Try These (Topic 9.1)

1. **[Conceptual]** According to kinetic theory, pressure exerted by an ideal gas is directly caused by:
a) Mutual repulsion between molecules
b) Weight of the gas molecules
c) Elastic collisions of molecules transferring momentum to the walls
d) Sticky adsorption of molecules on the walls

2. **[Conceptual]** Which equation correctly links pressure $P$ to translational kinetic energy density $u = E_{\text{trans}}/V$?
a) $P = \frac{1}{3}u$
b) $P = \frac{2}{3}u$
c) $P = u$
d) $P = \frac{3}{2}u$

3. **[Conceptual]** A real gas behaves most closely like an ideal gas at:
a) High pressure and low temperature
b) Low pressure and high temperature
c) High pressure and high temperature
d) Low pressure and low temperature

4. **[Conceptual]** The ratio $R / N_A$ equals:
a) Stefan's constant
b) Planck's constant
c) Boltzmann constant $k_B$
d) Universal constant $G$

5. **[Conceptual]** An ideal gas at constant volume is heated from $27^\circ\text{C}$ to $327^\circ\text{C}$. Its pressure becomes:
a) Half
b) Same
c) Double
d) $12$ times

6. **[Conceptual]** Two vessels of equal volume at equal temperature and pressure hold $\text{H}_2$ and $\text{O}_2$. Which statement is TRUE?
a) Both have equal mass of gas
b) Both contain the exact same number of molecules
c) Both have equal rms speed
d) $\text{O}_2$ has $16$ times as many molecules

7. **[Conceptual]** The SI unit of Boltzmann constant $k_B$ is:
a) $\text{J/mol}$
b) $\text{J/K}$
c) $\text{J/(mol}\cdot\text{K)}$
d) $\text{N/m}^2$

8. **[Conceptual]** If pressure $P$ is expressed as $P = \frac{1}{3}\rho v_{\text{rms}}^2$, doubling the density $\rho$ at constant temperature changes $v_{\text{rms}}$ by:
a) Factor of $2$
b) Factor of $\sqrt{2}$
c) Factor of $1/\sqrt{2}$
d) No change (depends only on $T$ and $M$)

9. **[Conceptual]** Which is NOT a standard assumption of the kinetic theory of ideal gases?
a) Negligible molecular volume
b) Perfectly elastic collisions
c) Strong long-range attraction between molecules
d) Continuous random motion

10. **[Conceptual]** If $1\text{ mol}$ of gas occupies $22.4\text{ L}$ at STP, the number of molecules inside $11.2\text{ L}$ at STP is:
a) $3.01 \times 10^{23}$
b) $6.02 \times 10^{23}$
c) $1.20 \times 10^{24}$
d) $1.50 \times 10^{23}$

11. **[JEE Main 2026 Jan — 22 January Shift 1]** A cylindrical tube $AB$ of length $\ell$ closed at both ends holds $1\text{ mol}$ of ideal gas (molar mass $M$) and rotates uniformly in a horizontal plane at angular velocity $\omega$ about an axis perpendicular to $AB$ through end $A$ (uniform temperature $T$). If $P_A$ and $P_B$ are pressures at $A$ and $B$, then:
a) $P_B = P_A$
b) $P_B = P_A\exp\!\left(\frac{M\omega^2\ell^2}{3RT}\right)$
c) $P_B = P_A\exp\!\left(\frac{M\omega^2\ell^2}{RT}\right)$
d) $P_B = P_A\exp\!\left(\frac{M\omega^2\ell^2}{2RT}\right)$

12. **[JEE Main 2026 Jan — 24 January Shift 1]** A gas in a closed cylinder at pressure $3.23\text{ kPa}$ and temperature $50^\circ\text{C}$ is heated (at constant volume) so that its Celsius temperature doubles (to $100^\circ\text{C}$). The modified pressure is:
a) $6460\text{ Pa}$
b) $3730\text{ Pa}$
c) $4230\text{ Pa}$
d) $3230\text{ Pa}$

13. **[JEE Main 2024 Jan — 29 Jan Shift 1]** Two vessels $A$ and $B$ of the same size are at the same temperature. Vessel $A$ contains $1\text{ g}$ of $\text{H}_2$ and vessel $B$ contains $1\text{ g}$ of $\text{O}_2$. The pressure ratio $\frac{P_A}{P_B}$ is:
a) $16$
b) $8$
c) $4$
d) $32$

14. **[JEE Main 2024 Jan — 29 Jan Shift 2]** The temperature of a gas having $2.0 \times 10^{25}$ molecules per cubic metre at pressure $1.38\text{ atm}$ ($k_B = 1.38\times 10^{-23}\text{ J/K}$) is closest to:
a) $500\text{ K}$
b) $200\text{ K}$
c) $100\text{ K}$
d) $300\text{ K}$

15. **[JEE Main 2021 Feb — 24 Feb Shift 2]** On the basis of kinetic theory of gases, a gas exerts pressure because its molecules:
a) Suffer change in momentum when impinging on the walls of the container
b) Continuously stick to the walls of the container
c) Continuously lose their energy till they reach the wall
d) Are attracted by the walls of the container

### Answer Key (Topic 9.1)
1. c
2. b
3. b
4. c
5. c
6. b
7. b
8. d
9. c
10. a
11. d
12. b
13. a
14. a
15. a

### Step-by-Step Solutions (Topic 9.1)
1. **c:** Pressure arises from rate of momentum transfer per unit area during elastic molecular impacts.
2. **b:** $P = \frac{1}{3}\rho v_{\text{rms}}^2 = \frac{2}{3}\left(\frac{1}{2}\rho v_{\text{rms}}^2\right) = \frac{2}{3}u$.
3. **b:** Low $P$ (molecules far apart) and high $T$ (fast motion overcoming weak attraction) make real gases ideal.
4. **c:** $k_B = R / N_A = 1.38 \times 10^{-23}\text{ J/K}$.
5. **c:** $T_1 = 300\text{ K}$, $T_2 = 600\text{ K} \implies P_2 = 2P_1$.
6. **b:** Avogadro's law: equal $P, V, T \implies$ equal $N$.
7. **b:** $k_B = \frac{PV}{NT}$ has SI unit $\text{J/K}$.
8. **d:** At constant $T$, compressing a gas doubles both $P$ and $\rho$, keeping $v_{\text{rms}} = \sqrt{3RT/M}$ fixed!
9. **c:** Ideal gas molecules are assumed to exert negligible intermolecular forces between collisions.
10. **a:** $0.5\text{ mol} = 0.5 N_A = 3.01 \times 10^{23}$ molecules.
11. **d:** Centrifugal equilibrium: $dP = \rho\omega^2 x\,dx = \frac{PM}{RT}\omega^2 x\,dx$. Integrating $\int_{P_A}^{P_B}\frac{dP}{P} = \frac{M\omega^2}{RT}\int_0^\ell x\,dx = \frac{M\omega^2\ell^2}{2RT} \implies P_B = P_A\exp\!\left(\frac{M\omega^2\ell^2}{2RT}\right)$.
12. **b:** $T_1 = 50 + 273 = 323\text{ K}$, $T_2 = 100 + 273 = 373\text{ K}$. $P_2 = 3.23\times\frac{373}{323} = 3.73\text{ kPa} = 3730\text{ Pa}$.
13. **a:** $\frac{P_A}{P_B} = \frac{n_A}{n_B} = \frac{1/2}{1/32} = 16$.
14. **a:** $P = 1.38(1.01\times 10^5)\text{ Pa}$. $T = \frac{P}{n_v k_B} = \frac{1.38\times 1.01\times 10^5}{(2.0\times 10^{25})(1.38\times 10^{-23})} = \frac{1010}{2} \approx 505\text{ K} \approx 500\text{ K}$.
15. **a:** Elastic rebounds change molecular momentum ($\Delta p = 2mv_x$), imparting continuous force per unit area.

---

## Topic 9.2: Work Done on Compressing a Gas & Molecular Speeds

### Full Detailed Explanation

#### Everyday Intuition
In any sample of room air, not every molecule travels at the exact same speed—some sluggish molecules crawl slowly, most cluster around a typical middle speed, and a handful zoom blazingly fast! James Clerk Maxwell mapped out this bell-like **speed distribution** and showed there are **three famous characteristic speeds**, all proportional to $\sqrt{\frac{T}{M}}$ (hotter = faster; lighter = faster!).

#### Step-by-Step Concept Mechanism
1. **Work Done on Compressing (or by Expanding) a Gas:**
   - Work done **by** gas: $W_{\text{by}} = \int_{V_1}^{V_2} P\,dV$ (area under $P$-$V$ curve).
   - Work done **on** gas during compression: $W_{\text{on}} = -W_{\text{by}} = -\int_{V_1}^{V_2} P\,dV$ (positive when $V_2 < V_1$!).
   - Constant pressure: $W_{\text{by}} = P(V_2 - V_1) = nR\Delta T$.
   - *(Full isothermal/adiabatic work formulas follow in Unit 08!)*
2. **Three Molecular Speeds (Maxwell–Boltzmann Distribution):**
   - **Most probable speed ($v_{\text{mp}}$ — peak of curve):**
     $$v_{\text{mp}} = \sqrt{\frac{2RT}{M}} = \sqrt{\frac{2k_B T}{m_0}}$$
   - **Average (mean) speed ($v_{\text{avg}}$):**
     $$v_{\text{avg}} = \sqrt{\frac{8RT}{\pi M}} = \sqrt{\frac{8k_B T}{\pi m_0}}$$
   - **Root-mean-square speed ($v_{\text{rms}}$):**
     $$v_{\text{rms}} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3k_B T}{m_0}} = \sqrt{\frac{3P}{\rho}}$$
3. **Golden Ordering & Ratios (Always Remember: RAM $\to$ $v_{\text{rms}} > v_{\text{avg}} > v_{\text{mp}}$!):**
   $$v_{\text{mp}} : v_{\text{avg}} : v_{\text{rms}} = \sqrt{2} : \sqrt{\frac{8}{\pi}} : \sqrt{3} \approx 1.414 : 1.596 : 1.732$$
   - Handy ratio: $\frac{v_{\text{rms}}}{v_{\text{avg}}} = \sqrt{\frac{3\pi}{8}} \approx 1.085$.
4. **Two Key Scaling Laws:**
   - **Same gas, two temperatures:** $\frac{v_2}{v_1} = \sqrt{\frac{T_2}{T_1}}$ (and $v_{\text{rms}}^2 \propto T$ — straight line through origin!).
   - **Two gases, same temperature:** $\frac{v_A}{v_B} = \sqrt{\frac{M_B}{M_A}}$ (since vapour density $= M/2$, also $\sqrt{\frac{\text{VD}_B}{\text{VD}_A}}$!).
   - **Independent of pressure $P$ at fixed $T$!**

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP92B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Maxwell-Boltzmann Speed Distribution &amp; Characteristic Speeds</text>
  <!-- Axes -->
  <line x1="56" y1="194" x2="386" y2="194" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP92B)"/>
  <line x1="56" y1="194" x2="56" y2="52" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP92B)"/>
  <text x="392" y="198" font-size="10" fill="currentColor">v</text>
  <text x="42" y="56" font-size="9.6" fill="currentColor">f(v)</text>
  <!-- Low T curve (tall, sharp) -->
  <path d="M 56 194 Q 108 42 154 76 Q 214 134 328 190" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <text x="150" y="64" font-size="9.2" font-weight="bold" fill="#2563EB">T1 (cooler)</text>
  <!-- High T curve (broader, flatter) -->
  <path d="M 56 194 Q 158 96 226 112 Q 290 138 378 189" fill="none" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="5,3"/>
  <text x="278" y="114" font-size="9.2" font-weight="bold" fill="#DC2626">T2 &gt; T1 (broader)</text>
  <!-- Vertical markers for T1 -->
  <line x1="126" y1="76" x2="126" y2="194" stroke="#0F9D58" stroke-width="1.4" stroke-dasharray="3,2"/>
  <line x1="150" y1="88" x2="150" y2="194" stroke="#B8860B" stroke-width="1.4" stroke-dasharray="3,2"/>
  <line x1="176" y1="108" x2="176" y2="194" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="3,2"/>
  <text x="122" y="210" text-anchor="end" font-size="8.6" font-weight="bold" fill="#0F9D58">v_mp</text>
  <text x="150" y="210" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#B8860B">v_avg</text>
  <text x="180" y="210" text-anchor="start" font-size="8.6" font-weight="bold" fill="#DC2626">v_rms</text>
  <text x="220" y="228" text-anchor="middle" font-size="9.2" fill="#64748B">Total area under curve = 1 (same N)</text>
  <!-- Divider -->
  <line x1="414" y1="46" x2="414" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Speeds -->
  <text x="518" y="68" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Speed Order: R &gt; A &gt; M</text>
  <text x="430" y="96" font-size="9.8" font-weight="bold" fill="#DC2626">v_rms = &#x221A;(3RT/M)</text>
  <text x="430" y="120" font-size="9.8" font-weight="bold" fill="#B8860B">v_avg = &#x221A;(8RT/&#x03C0;M)</text>
  <text x="430" y="144" font-size="9.8" font-weight="bold" fill="#0F9D58">v_mp  = &#x221A;(2RT/M)</text>
  <line x1="428" y1="160" x2="606" y2="160" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="518" y="182" text-anchor="middle" font-size="9.4" font-weight="bold" fill="currentColor">v &#x221D; &#x221A;(T / M)</text>
  <text x="518" y="204" text-anchor="middle" font-size="9.1" fill="#64748B">Lighter gas &#x21D2; Faster speed!</text>
  <text x="518" y="222" text-anchor="middle" font-size="9" fill="#64748B">v_rms&#x00B2; vs T: straight line</text>
</svg>

#### Formulas, Symbols & Conditions
- $v_{\text{mp}} = \sqrt{\frac{2RT}{M}}$, $v_{\text{avg}} = \sqrt{\frac{8RT}{\pi M}}$, $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$
- **Order:** $v_{\text{rms}} > v_{\text{avg}} > v_{\text{mp}}$
- **Equal rms condition:** $\frac{T_1}{M_1} = \frac{T_2}{M_2}$ (in kelvin!)
- **Note on speed of sound in gas:** $v_s = \sqrt{\frac{\gamma RT}{M}} < v_{\text{rms}}$ (since $\gamma < 3$ always!)

#### Common Mistakes & Traps
1. **Thinking $v_{\text{rms}}$ changes when pressure doubles at constant $T$:** $v_{\text{rms}} = \sqrt{3RT/M}$ depends ONLY on $T$ and $M$—pressure and density rise together so $P/\rho$ stays constant!
2. **Writing $T_2 = 4T_1$ to double $v_{\text{rms}}$ in $^\circ\text{C}$:** Must convert to kelvin first! ($27^\circ\text{C} = 300\text{ K} \to 1200\text{ K} = 927^\circ\text{C}$, NOT $108^\circ\text{C}$!)
3. **Mixing up $v_{\text{rms}}$ vs $v_{\text{avg}}$ order:** Remember **RMS $>$ AVG $>$ MP** ($1.732 > 1.596 > 1.414$)!

#### JEE Main Speed Shortcuts
- **For $\text{O}_2$ ($32$) vs $\text{H}_2$ ($2$):** Molar ratio is $16$, so speed ratio is $\sqrt{16} = 4$ (at same $T$)!
- **For matching $v_{\text{rms}}$:** $T_{\text{H}_2} = \frac{T_{\text{O}_2}}{16}$ in kelvin!

---

### Solved Examples (Topic 9.2)

#### Example 1 (Class 10 Foundation — Doubling RMS Speed)
At $27^\circ\text{C}$, the rms speed of a gas is $v_0$. At what temperature (in $^\circ\text{C}$) will it become $2v_0$?
- **Solution:**
  $$T_2 = 4T_1 = 4(300) = 1200\text{ K} = 1200 - 273 = 927^\circ\text{C}$$

#### Example 2 (Intermediate — RMS Speed of Nitrogen at 300 K)
Find $v_{\text{rms}}$ of $\text{N}_2$ ($M = 28\text{ g/mol} = 0.028\text{ kg/mol}$) at $27^\circ\text{C}$ ($R = 8.31\text{ SI}$).
- **Solution:**
  $$v_{\text{rms}} = \sqrt{\frac{3 \times 8.31 \times 300}{0.028}} = \sqrt{2.67 \times 10^5} \approx 517\text{ m/s}$$

#### Example 3 (Intermediate — Discrete Molecular Speeds)
Four gas molecules have speeds $2, 3, 4,$ and $5\text{ m/s}$. Find their average speed and rms speed.
- **Solution:**
  1. $v_{\text{avg}} = \frac{2 + 3 + 4 + 5}{4} = 3.5\text{ m/s}$.
  2. $v_{\text{rms}} = \sqrt{\frac{4 + 9 + 16 + 25}{4}} = \sqrt{\frac{54}{4}} = \sqrt{13.5} \approx 3.67\text{ m/s}$ ($> v_{\text{avg}}$ ✓!).

#### Example 4 (JEE Level — Matching RMS Speeds of $\text{H}_2$ and $\text{He}$)
At what temperature does $\text{H}_2$ ($M = 2$) have the same rms speed as $\text{He}$ ($M = 4$) at $227^\circ\text{C}$?
- **Solution:**
  $$\frac{T_{\text{H}_2}}{2} = \frac{500}{4} \implies T_{\text{H}_2} = 250\text{ K} = -23^\circ\text{C}$$

#### Example 5 (JEE Main Level — Ratio of Sound Speed to RMS Speed)
Find the ratio of speed of sound in a monatomic ideal gas ($\gamma = \frac{5}{3}$) to its rms molecular speed at the same temperature.
- **Solution:**
  $$\frac{v_s}{v_{\text{rms}}} = \sqrt{\frac{\gamma}{3}} = \sqrt{\frac{5}{9}} = \frac{\sqrt{5}}{3}$$

---

### Try These (Topic 9.2)

1. **[Conceptual]** The correct increasing order of the three characteristic speeds of gas molecules at temperature $T$ is:
a) $v_{\text{rms}} < v_{\text{avg}} < v_{\text{mp}}$
b) $v_{\text{mp}} < v_{\text{avg}} < v_{\text{rms}}$
c) $v_{\text{avg}} < v_{\text{mp}} < v_{\text{rms}}$
d) $v_{\text{mp}} < v_{\text{rms}} < v_{\text{avg}}$

2. **[Conceptual]** The graph of $v_{\text{rms}}^2$ against absolute temperature $T$ for an ideal gas is:
a) A parabola opening upward
b) A rectangular hyperbola
c) A straight line passing through the origin
d) A horizontal line

3. **[Conceptual]** If the pressure of an ideal gas doubles at constant temperature, its rms molecular speed:
a) Doubles
b) Becomes $\sqrt{2}$ times
c) Halves
d) Remains unchanged

4. **[Conceptual]** At a fixed temperature, which gas has the **highest** rms speed?
a) $\text{CO}_2$ ($44$)
b) $\text{O}_2$ ($32$)
c) $\text{N}_2$ ($28$)
d) $\text{H}_2$ ($2$)

5. **[Conceptual]** As the temperature of a gas rises, the peak of the Maxwell–Boltzmann speed distribution curve shifts:
a) Left and upward
b) Right and downward
c) Left and downward
d) Right and upward

6. **[Conceptual]** The ratio $v_{\text{rms}} : v_{\text{mp}}$ for any ideal gas at any temperature is:
a) $\sqrt{3} : \sqrt{2}$
b) $\sqrt{2} : \sqrt{3}$
c) $3 : 2$
d) $\sqrt{8} : \sqrt{3\pi}$

7. **[Conceptual]** Four molecules move with speeds $1, 2, 3,$ and $4\text{ m/s}$. Their rms speed is:
a) $2.5\text{ m/s}$
b) $\sqrt{7.5}\text{ m/s}$
c) $\sqrt{30}\text{ m/s}$
d) $3.0\text{ m/s}$

8. **[Conceptual]** Work done **on** $1\text{ mol}$ of an ideal gas compressed at constant pressure $P$ from $V_1$ to $V_2$ ($V_2 < V_1$) is:
a) $P(V_2 - V_1)$ (negative)
b) $P(V_1 - V_2)$ (positive)
c) Zero
d) $\frac{1}{2}P(V_1 + V_2)$

9. **[Conceptual]** If the rms speed of oxygen at $0^\circ\text{C}$ is $v$, then at the same temperature the rms speed of hydrogen is:
a) $v/4$
b) $2v$
c) $4v$
d) $16v$

10. **[Conceptual]** Which speed equals $\sqrt{\frac{8RT}{\pi M}}$?
a) Most probable speed
b) Average speed
c) Root-mean-square speed
d) Speed of sound

11. **[JEE Main 2026 Jan — 21 January Shift 2]** The r.m.s. speed of oxygen molecules at $47^\circ\text{C}$ is equal to that of hydrogen molecules kept at _____ $^\circ\text{C}$ ($M_{\text{O}_2}/M_{\text{H}_2} = 32/2$):
a) $-235$
b) $-253$
c) $-100$
d) $-20$

12. **[JEE Main 2024 Apr — 06 Apr Shift 1]** A sample contains a mixture of helium ($\text{He}, 4$) and oxygen ($\text{O}_2, 32$) gas at the same temperature. The ratio of root-mean-square speed of helium to that of oxygen is:
a) $\frac{1}{2}$
b) $2\sqrt{2}$
c) $\frac{1}{2\sqrt{2}}$
d) $4$

13. **[JEE Main 2024 Jan — 01 Feb Shift 2]** If the root-mean-square velocity of hydrogen molecules at a given temperature and pressure is $2\text{ km/s}$, the root-mean-square velocity of oxygen at the same condition (in km/s) is:
a) $2.0$
b) $0.5$
c) $1.5$
d) $1.0$

14. **[JEE Main 2023 Apr — 06 Apr Shift 2]** The temperature of an ideal gas is increased from $200\text{ K}$ to $800\text{ K}$. If its r.m.s. speed at $200\text{ K}$ is $v_0$, its r.m.s. speed at $800\text{ K}$ will be:
a) $\frac{v_0}{2}$
b) $v_0$
c) $4v_0$
d) $2v_0$

15. **[JEE Main 2023 Apr — 11 Apr Shift 1]** Three vessels of equal volume contain gases at the same temperature and pressure: neon (monatomic), chlorine (diatomic), and $\text{UF}_6$ (polyatomic). Arrange them by their r.m.s. speeds:
a) $v_{\text{rms}}(\text{mono}) > v_{\text{rms}}(\text{dia}) > v_{\text{rms}}(\text{poly})$
b) $v_{\text{rms}}(\text{mono}) = v_{\text{rms}}(\text{dia}) = v_{\text{rms}}(\text{poly})$
c) $v_{\text{rms}}(\text{mono}) < v_{\text{rms}}(\text{dia}) < v_{\text{rms}}(\text{poly})$
d) $v_{\text{rms}}(\text{dia}) < v_{\text{rms}}(\text{poly}) < v_{\text{rms}}(\text{mono})$

### Answer Key (Topic 9.2)
1. b
2. c
3. d
4. d
5. b
6. a
7. b
8. b
9. c
10. b
11. b
12. b
13. b
14. d
15. a

### Step-by-Step Solutions (Topic 9.2)
1. **b:** $\sqrt{2} < \sqrt{8/\pi} < \sqrt{3} \implies v_{\text{mp}} < v_{\text{avg}} < v_{\text{rms}}$.
2. **c:** $v_{\text{rms}}^2 = \frac{3R}{M}T$, straight line through the origin.
3. **d:** $v_{\text{rms}} = \sqrt{3RT/M}$ depends solely on $T$ and $M$.
4. **d:** Lightest molar mass ($\text{H}_2$) yields the fastest speed.
5. **b:** Peak shifts right ($v_{\text{mp}} \propto \sqrt{T}$) and lowers so total area stays equal to $1$.
6. **a:** $\frac{v_{\text{rms}}}{v_{\text{mp}}} = \sqrt{\frac{3}{2}}$.
7. **b:** $v_{\text{rms}} = \sqrt{\frac{1+4+9+16}{4}} = \sqrt{\frac{30}{4}} = \sqrt{7.5}\text{ m/s}$.
8. **b:** External compression ($V_1 \to V_2 < V_1$) does *positive* work $P(V_1 - V_2)$ on the gas.
9. **c:** $\sqrt{32/2} = \sqrt{16} = 4 \implies 4v$.
10. **b:** Standard Maxwell–Boltzmann average speed expression.
11. **b:** $T_{\text{O}_2} = 47 + 273 = 320\text{ K}$. $\frac{320}{32} = \frac{T_{\text{H}_2}}{2} \implies T_{\text{H}_2} = 20\text{ K} = 20 - 273 = -253^\circ\text{C}$.
12. **b:** $\frac{v_{\text{He}}}{v_{\text{O}_2}} = \sqrt{\frac{32}{4}} = \sqrt{8} = 2\sqrt{2}$.
13. **b:** $v_{\text{O}_2} = \frac{v_{\text{H}_2}}{\sqrt{32/2}} = \frac{2}{4} = 0.5\text{ km/s}$.
14. **d:** $v' = v_0\sqrt{\frac{800}{200}} = v_0\sqrt{4} = 2v_0$.
15. **a:** Molar masses: $\text{Ne}$ ($20$) $<$ $\text{Cl}_2$ ($71$) $<$ $\text{UF}_6$ ($352$), so rms speeds go in reverse order: mono $>$ dia $>$ poly.

---

## Topic 9.3: Kinetic Interpretation of Temperature, Degrees of Freedom & Equipartition

### Full Detailed Explanation

#### Everyday Intuition
Temperature is nothing more than a speedometer for invisible jiggling! Whether you fill a flask with tiny helium atoms OR chunky argon atoms at room temperature ($300\text{ K}$), **every single molecule carries the exact same average translational kinetic energy** ($\frac{3}{2}k_B T$)! Nature plays perfectly fair: the **Law of Equipartition of Energy** hands out an equal slice of **$\frac{1}{2}k_B T$** to *every* independent way a molecule can move, spin, or vibrate (**degree of freedom**)!

#### Step-by-Step Concept Mechanism
1. **Kinetic Interpretation of Temperature:**
   - Average **translational** kinetic energy of **1 molecule** of ANY ideal gas (mono-, di-, or poly-atomic!):
     $$\langle K_{\text{trans}} \rangle = \frac{3}{2}k_B T \propto T \qquad (\text{independent of gas mass!})$$
   - For **$n$ moles:** $E_{\text{trans}} = \frac{3}{2}nRT$.
   - At **absolute zero ($T = 0\text{ K}$):** classical translational motion stops!
2. **Degrees of Freedom ($f$):**
   - Number of independent coordinates/ways a molecule can store kinetic/potential energy:
     - **Monatomic gas** (He, Ne, Ar): $f = 3$ ($3$ translational only).
     - **Rigid diatomic / linear polyatomic** ($\text{H}_2, \text{O}_2, \text{N}_2, \text{CO}_2$ at moderate $T$): $f = 5$ ($3$ trans + $2$ rot; spin about bond axis has negligible $I$).
     - **Non-rigid diatomic (high $T$, 1 vibrational mode = 2 DOF):** $f = 3 + 2 + 2 = 7$! *(Remember: each vibrational mode contributes **2** terms: $\frac{1}{2}m\dot{x}^2 + \frac{1}{2}kx^2 = k_B T$!)*
     - **Rigid non-linear polyatomic** ($\text{CH}_4, \text{H}_2\text{O}, \text{NH}_3$): $f = 6$ ($3$ trans + $3$ rot).
     - **Non-linear polyatomic with $v$ vibrational modes:** $f = 6 + 2v$.
3. **Law of Equipartition of Energy:**
   - Each quadratic energy term (degree of freedom) contributes **$\frac{1}{2}k_B T$ per molecule** (or **$\frac{1}{2}RT$ per mole**)!
   - Total internal energy:
     $$E_{\text{molecule}} = \frac{f}{2}k_B T, \qquad U = \frac{f}{2}nRT$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Degrees of Freedom (f) &amp; Equipartition (&#x00BD; k_B T per DOF)</text>
  <!-- Box 1: Mono -->
  <rect x="28" y="54" width="136" height="162" rx="6" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.4"/>
  <circle cx="96" cy="96" r="14" fill="#2563EB"/>
  <text x="96" y="132" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#2563EB">Monatomic</text>
  <text x="96" y="148" text-anchor="middle" font-size="9" fill="#64748B">(He, Ne, Ar)</text>
  <text x="96" y="170" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">f = 3 (3T)</text>
  <text x="96" y="192" text-anchor="middle" font-size="9.6" fill="currentColor">E = (3/2) k_B T</text>
  <!-- Box 2: Rigid Dia -->
  <rect x="180" y="54" width="136" height="162" rx="6" fill="#0F9D58" fill-opacity="0.08" stroke="#0F9D58" stroke-width="1.4"/>
  <line x1="226" y1="96" x2="270" y2="96" stroke="#0F9D58" stroke-width="4"/>
  <circle cx="226" cy="96" r="10" fill="#0F9D58"/>
  <circle cx="270" cy="96" r="10" fill="#0F9D58"/>
  <text x="248" y="132" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#0F9D58">Rigid Diatomic</text>
  <text x="248" y="148" text-anchor="middle" font-size="9" fill="#64748B">(H2, O2, N2)</text>
  <text x="248" y="170" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">f = 5 (3T + 2R)</text>
  <text x="248" y="192" text-anchor="middle" font-size="9.6" fill="currentColor">E = (5/2) k_B T</text>
  <!-- Box 3: Non-rigid Dia -->
  <rect x="332" y="54" width="136" height="162" rx="6" fill="#B8860B" fill-opacity="0.08" stroke="#B8860B" stroke-width="1.4"/>
  <path d="M 378 96 L 385 88 L 392 104 L 399 88 L 406 104 L 414 96" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <circle cx="376" cy="96" r="9" fill="#B8860B"/>
  <circle cx="418" cy="96" r="9" fill="#B8860B"/>
  <text x="400" y="132" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#B8860B">Non-Rigid Dia</text>
  <text x="400" y="148" text-anchor="middle" font-size="9" fill="#64748B">(1 vib mode = 2 DOF)</text>
  <text x="400" y="170" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">f = 7 (3T+2R+2V)</text>
  <text x="400" y="192" text-anchor="middle" font-size="9.6" fill="currentColor">E = (7/2) k_B T</text>
  <!-- Box 4: Polyatomic -->
  <rect x="484" y="54" width="132" height="162" rx="6" fill="#DC2626" fill-opacity="0.08" stroke="#DC2626" stroke-width="1.4"/>
  <circle cx="550" cy="84" r="8" fill="#DC2626"/>
  <circle cx="534" cy="106" r="7" fill="#DC2626"/>
  <circle cx="566" cy="106" r="7" fill="#DC2626"/>
  <line x1="550" y1="84" x2="534" y2="106" stroke="#DC2626" stroke-width="2"/>
  <line x1="550" y1="84" x2="566" y2="106" stroke="#DC2626" stroke-width="2"/>
  <text x="550" y="132" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#DC2626">Non-Linear Poly</text>
  <text x="550" y="148" text-anchor="middle" font-size="9" fill="#64748B">(CH4, H2O, NH3)</text>
  <text x="550" y="170" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">f = 6 (+2v vib)</text>
  <text x="550" y="192" text-anchor="middle" font-size="9.6" fill="currentColor">E = (6/2) k_B T</text>
</svg>

#### Formulas, Symbols & Conditions
- **Average translational KE per molecule:** $\frac{3}{2}k_B T$ (universal for ALL ideal gases!)
- **Energy per DOF:** $\frac{1}{2}k_B T$ (molecule) or $\frac{1}{2}RT$ (mole)
- **Each vibrational mode:** adds **2** DOF (1 kinetic + 1 potential $\implies +k_B T$ per molecule!)
- **Total internal energy:** $U = \frac{f}{2}nRT$

#### Common Mistakes & Traps
1. **Counting 1 vibrational mode as 1 DOF instead of 2 DOF:** Vibration stores BOTH kinetic ($\frac{1}{2}mv^2$) AND potential ($\frac{1}{2}kx^2$) energy, so **each vibrational mode = $+2$ DOF**!
2. **Thinking heavier molecules carry more translational KE at the same $T$:** Every gas at $300\text{ K}$ has the **exact same** average translational KE $\frac{3}{2}k_B T$ (ratio $= 1 : 1$)!
3. **Forgetting to convert eV to joules:** $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$!

#### JEE Main Speed Shortcuts
- **For temperature at which monatomic $\langle KE \rangle = E$ (in eV):** $T \approx 7730 \times E(\text{eV})$ kelvin! (Check: $0.414\text{ eV} \to 3200\text{ K}$; $0.1\text{ eV} \to 773\text{ K} = 500^\circ\text{C}$!)

---

### Solved Examples (Topic 9.3)

#### Example 1 (Class 10 Foundation — Average KE of Helium Atom at 300 K)
Find the average kinetic energy of one helium atom at $300\text{ K}$ ($k_B = 1.38\times 10^{-23}\text{ J/K}$).
- **Solution:**
  $$\langle K \rangle = \frac{3}{2}k_B T = 1.5(1.38\times 10^{-23})(300) = 6.21\times 10^{-21}\text{ J}$$

#### Example 2 (Intermediate — Internal Energy of 2 mol Oxygen at 27°C)
Find the total kinetic energy of $2\text{ mol}$ of rigid diatomic $\text{O}_2$ at $27^\circ\text{C}$ ($R = 8.3\text{ SI}$).
- **Solution:**
  $$U = \frac{5}{2}nRT = 2.5(2)(8.3)(300) = 12450\text{ J}$$

#### Example 3 (Intermediate — Doubling Average Kinetic Energy)
At $27^\circ\text{C}$, a gas has average molecular KE equal to $E$. At what Celsius temperature does it become $3E$?
- **Solution:**
  $$T_2 = 3(300) = 900\text{ K} = 900 - 273 = 627^\circ\text{C}$$

#### Example 4 (JEE Level — Total Energy of Non-Rigid Diatomic Molecules)
Calculate the total thermal energy of $20$ non-rigid diatomic gas molecules ($1$ vibrational mode) at temperature $T$.
- **Solution:**
  $$f = 3 + 2 + 2 = 7 \implies E = 20 \times \frac{7}{2}k_B T = 70\,k_B T$$

#### Example 5 (JEE Main Level — Translational KE Only for Polyatomic Gas)
Find the *translational* kinetic energy of $1\text{ mol}$ of $\text{CO}_2$ at $27^\circ\text{C}$ ($R = 8.3\text{ SI}$).
- **Solution:**
  Translational DOF is ALWAYS $3$ (even for polyatomic gases!):
  $$E_{\text{trans}} = \frac{3}{2}nRT = 1.5(1)(8.3)(300) = 3735\text{ J}$$

---

### Try These (Topic 9.3)

1. **[Conceptual]** According to the law of equipartition of energy, the average energy per degree of freedom per molecule at temperature $T$ is:
a) $\frac{1}{2}k_B T$
b) $k_B T$
c) $\frac{3}{2}k_B T$
d) $\frac{5}{2}k_B T$

2. **[Conceptual]** The total number of degrees of freedom of a rigid **diatomic** molecule ($\text{O}_2, \text{N}_2$) is:
a) $3$
b) $5$
c) $6$
d) $7$

3. **[Conceptual]** Each active **vibrational mode** of a gas molecule contributes how much average energy per molecule?
a) $\frac{1}{2}k_B T$
b) $k_B T$
c) $\frac{3}{2}k_B T$
d) $2k_B T$

4. **[Conceptual]** At room temperature ($300\text{ K}$), a mixture holds $\text{H}_2$ ($2\text{ g/mol}$) and $\text{O}_2$ ($32\text{ g/mol}$). Ratio of average **translational** kinetic energy per molecule is:
a) $16 : 1$
b) $4 : 1$
c) $1 : 1$
d) $1 : 16$

5. **[Conceptual]** The number of degrees of freedom of a **non-rigid diatomic** molecule (with $1$ vibrational mode) is:
a) $5$
b) $6$
c) $7$
d) $8$

6. **[Conceptual]** A rigid non-linear polyatomic molecule (like $\text{H}_2\text{O}$ or $\text{CH}_4$) possesses:
a) $3$ translational and $2$ rotational DOF
b) $3$ translational and $3$ rotational DOF
c) $2$ translational and $3$ rotational DOF
d) $3$ translational only

7. **[Conceptual]** At what temperature does the kinetic energy of gas molecules drop to **half** its value at $227^\circ\text{C}$?
a) $113.5^\circ\text{C}$
b) $250\text{ K}$
c) $0^\circ\text{C}$
d) $27^\circ\text{C}$

8. **[Conceptual]** For $n$ moles of a monatomic ideal gas at temperature $T$, the internal energy $U$ is:
a) $\frac{1}{2}nRT$
b) $\frac{3}{2}nRT$
c) $\frac{5}{2}nRT$
d) $3nRT$

9. **[Conceptual]** Which quantity of an ideal gas determines its average molecular translational kinetic energy uniquely?
a) Pressure $P$
b) Volume $V$
c) Molar mass $M$
d) Absolute temperature $T$

10. **[Conceptual]** If an ideal gas has internal energy $U = 3PV + 4$ (ignoring additive constant), its degrees of freedom $f$ equal:
a) $3$
b) $5$
c) $6$
d) $7$

11. **[JEE Main 2025 Apr]** Helium ($4\text{ g/mol}$) and argon ($40\text{ g/mol}$) are placed in a flask at room temperature ($300\text{ K}$). The ratio of average kinetic energies per molecule of helium to argon is:
a) $1 : 10$
b) $10 : 1$
c) $1 : \sqrt{10}$
d) $1 : 1$

12. **[JEE Main 2024 Apr — 04 Apr Shift 2]** The translational degrees of freedom ($f_t$) and rotational degrees of freedom ($f_r$) of a $\text{CH}_4$ molecule are:
a) $f_t = 2$ and $f_r = 2$
b) $f_t = 3$ and $f_r = 3$
c) $f_t = 3$ and $f_r = 2$
d) $f_t = 2$ and $f_r = 3$

13. **[JEE Main 2024 Apr — 06 Apr Shift 2]** The total thermal energy of $10$ non-rigid diatomic molecules (with $1$ vibrational mode) at temperature $T$ is:
a) $70\,k_B T$
b) $35\,k_B T$
c) $7\,RT$
d) $35\,RT$

14. **[JEE Main 2024 Apr — 09 Apr Shift 2]** The temperature of a gas is $-78^\circ\text{C}$ and the average translational kinetic energy of its molecules is $K$. The temperature at which it becomes $2K$ is:
a) $127^\circ\text{C}$
b) $117^\circ\text{C}$
c) $-39^\circ\text{C}$
d) $-78^\circ\text{C}$

15. **[JEE Main 2024 Jan — 27 Jan Shift 1]** The average kinetic energy of a monatomic gas molecule is $0.414\text{ eV}$ at temperature ($k_B = 1.38\times 10^{-23}\text{ J/K}$):
a) $3000\text{ K}$
b) $3200\text{ K}$
c) $1600\text{ K}$
d) $1500\text{ K}$

### Answer Key (Topic 9.3)
1. a
2. b
3. b
4. c
5. c
6. b
7. b
8. b
9. d
10. c
11. d
12. b
13. b
14. b
15. b

### Step-by-Step Solutions (Topic 9.3)
1. **a:** Law of equipartition assigns $\frac{1}{2}k_B T$ per quadratic DOF per molecule.
2. **b:** $3$ translational + $2$ rotational $= 5$.
3. **b:** $1$ kinetic + $1$ potential term $= 2 \times \frac{1}{2}k_B T = k_B T$.
4. **c:** Average translational KE $= \frac{3}{2}k_B T$ depends strictly on $T$, independent of molecular mass!
5. **c:** $f = 3 + 2 + 2 = 7$.
6. **b:** Non-linear 3D geometry yields $3$ independent rotation axes ($f_t = 3, f_r = 3$).
7. **b:** $T_1 = 227 + 273 = 500\text{ K} \implies T_2 = 250\text{ K}$ ($-23^\circ\text{C}$).
8. **b:** $f = 3 \implies U = \frac{3}{2}nRT$.
9. **d:** $\langle K_{\text{trans}}\rangle = \frac{3}{2}k_B T$ depends exclusively on $T$.
10. **c:** $U = \frac{f}{2}nRT = \frac{f}{2}PV$. Comparing coefficient $3 = \frac{f}{2} \implies f = 6$.
11. **d:** Both are monatomic at the exact same temperature $300\text{ K}$, so ratio $= 1 : 1$.
12. **b:** $\text{CH}_4$ is tetrahedral (non-linear polyatomic), so $f_t = 3$ and $f_r = 3$.
13. **b:** Non-rigid diatomic has $f = 7$. Total energy $= 10 \times \frac{7}{2}k_B T = 35\,k_B T$.
14. **b:** $T_1 = -78 + 273 = 195\text{ K}$. Doubling KE doubles kelvin temp: $T_2 = 390\text{ K} = 390 - 273 = 117^\circ\text{C}$.
15. **b:** $\frac{3}{2}k_B T = 0.414 \times 1.6\times 10^{-19} \implies T = \frac{2(0.414)(1.6\times 10^{-19})}{3(1.38\times 10^{-23})} = \frac{2(0.3)(1.6\times 10^4)}{3} = 3200\text{ K}$.

---

## Topic 9.4: Specific Heat Capacities ($C_V, C_P, \gamma$) & Gas Mixtures

### Full Detailed Explanation

#### Everyday Intuition
Heat $1\text{ mol}$ of gas inside a locked metal jar (constant volume): every single joule goes straight into speeding up molecules ($C_V$). Now heat the same gas under a loose piston (constant pressure): it expands and pushes the piston *outward*, doing extra work—so you MUST supply **$R$ extra joules per mole per kelvin** ($C_P = C_V + R$)! That simple balance unlocks the famous adiabatic ratio $\gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f}$, which lets you identify whether a mystery gas is monatomic, diatomic, or polyatomic!

#### Step-by-Step Concept Mechanism
1. **Molar Specific Heats From Degrees of Freedom ($f$):**
   - **Constant volume ($C_V$):** $C_V = \frac{dU}{n\,dT} = \frac{f}{2}R$.
   - **Mayer's Relation:** $C_P - C_V = R \implies C_P = \left(\frac{f}{2} + 1\right)R = \frac{f + 2}{2}R$.
   - **Adiabatic exponent ($\gamma$):**
     $$\gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f} \qquad \Longleftrightarrow \qquad f = \frac{2}{\gamma - 1}, \quad C_V = \frac{R}{\gamma - 1}$$
   - **Quick reference (MEMORIZE!):**
     - **Monatomic ($f = 3$):** $C_V = \frac{3}{2}R$, $C_P = \frac{5}{2}R$, $\gamma = \frac{5}{3} \approx 1.67$.
     - **Rigid diatomic ($f = 5$):** $C_V = \frac{5}{2}R$, $C_P = \frac{7}{2}R$, $\gamma = \frac{7}{5} = 1.40$.
     - **Non-rigid diatomic ($f = 7$):** $C_V = \frac{7}{2}R$, $C_P = \frac{9}{2}R$, $\gamma = \frac{9}{7} \approx 1.29$.
     - **Rigid non-linear polyatomic ($f = 6$):** $C_V = 3R$, $C_P = 4R$, $\gamma = \frac{4}{3} \approx 1.33$.
2. **Non-Reacting Gas Mixtures ($n_1, n_2$ Moles):**
   - Internal energy adds directly: $U_{\text{mix}} = \left(\frac{n_1 f_1 + n_2 f_2}{2}\right)RT$.
   - Equivalent molar heat capacities & DOF:
     $$C_{V,\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}, \qquad C_{P,\text{mix}} = C_{V,\text{mix}} + R, \qquad f_{\text{eq}} = \frac{n_1 f_1 + n_2 f_2}{n_1 + n_2}$$
   - **Equivalent $\gamma_{\text{mix}}$:** Compute $f_{\text{eq}}$ first, then plug into **$\gamma_{\text{mix}} = 1 + \frac{2}{f_{\text{eq}}}$**! *(Equivalently, $\frac{n_1 + n_2}{\gamma_{\text{mix}} - 1} = \frac{n_1}{\gamma_1 - 1} + \frac{n_2}{\gamma_2 - 1}$.)*
3. **Final Temperature on Mixing Two Ideal Gases (Adiabatic, No Heat Loss):**
   $$\Delta U = 0 \implies T_{\text{mix}} = \frac{n_1 f_1 T_1 + n_2 f_2 T_2}{n_1 f_1 + n_2 f_2}$$
4. **Spotting $\gamma$ From an Adiabatic Process Equation:**
   - $PV^\gamma = \text{const}$, $TV^{\gamma - 1} = \text{const}$, $P^{1 - \gamma}T^\gamma = \text{const}$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Molar Specific Heats (C_V, C_P, &#x03B3;) &amp; Gas Mixture Rule</text>
  <!-- Bar chart of gamma -->
  <line x1="60" y1="184" x2="344" y2="184" stroke="#64748B" stroke-width="1.6"/>
  <line x1="60" y1="184" x2="60" y2="54" stroke="#64748B" stroke-width="1.6"/>
  <text x="46" y="58" font-size="9.5" fill="currentColor">&#x03B3;</text>
  <rect x="84" y="68" width="44" height="116" rx="3" fill="#2563EB" fill-opacity="0.72"/>
  <text x="106" y="62" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#2563EB">5/3</text>
  <text x="106" y="200" text-anchor="middle" font-size="9" fill="currentColor">Mono</text>
  <text x="106" y="214" text-anchor="middle" font-size="8.2" fill="#64748B">f=3</text>
  <rect x="148" y="88" width="44" height="96" rx="3" fill="#0F9D58" fill-opacity="0.72"/>
  <text x="170" y="82" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#0F9D58">7/5</text>
  <text x="170" y="200" text-anchor="middle" font-size="9" fill="currentColor">Dia(R)</text>
  <text x="170" y="214" text-anchor="middle" font-size="8.2" fill="#64748B">f=5</text>
  <rect x="212" y="100" width="44" height="84" rx="3" fill="#B8860B" fill-opacity="0.78"/>
  <text x="234" y="94" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#B8860B">4/3</text>
  <text x="234" y="200" text-anchor="middle" font-size="9" fill="currentColor">Poly(R)</text>
  <text x="234" y="214" text-anchor="middle" font-size="8.2" fill="#64748B">f=6</text>
  <rect x="276" y="108" width="44" height="76" rx="3" fill="#DC2626" fill-opacity="0.72"/>
  <text x="298" y="102" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#DC2626">9/7</text>
  <text x="298" y="200" text-anchor="middle" font-size="9" fill="currentColor">Dia(NR)</text>
  <text x="298" y="214" text-anchor="middle" font-size="8.2" fill="#64748B">f=7</text>
  <!-- Divider -->
  <line x1="364" y1="46" x2="364" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Mixture formulas -->
  <text x="496" y="68" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Key Relations &amp; Mixtures</text>
  <text x="382" y="96" font-size="9.8" font-weight="bold" fill="#2563EB">C_V = fR/2  |  C_P = C_V + R</text>
  <text x="382" y="122" font-size="9.8" font-weight="bold" fill="#0F9D58">&#x03B3; = 1 + 2/f  &#x21D4;  f = 2/(&#x03B3; - 1)</text>
  <text x="382" y="148" font-size="9.6" fill="currentColor">f_eq = (n1 f1 + n2 f2) / (n1 + n2)</text>
  <text x="382" y="174" font-size="9.6" fill="currentColor">T_mix = (n1 f1 T1 + n2 f2 T2)/(n1 f1 + n2 f2)</text>
  <text x="382" y="204" text-anchor="middle" font-size="9.1" fill="#DC2626">NEVER average &#x03B3; directly!</text>
</svg>

#### Formulas, Symbols & Conditions
- $C_V = \frac{f}{2}R$, $C_P = \frac{f+2}{2}R$, $C_P - C_V = R$, $\gamma = 1 + \frac{2}{f}$
- Mixture: $C_{V,\text{mix}} = \frac{\sum n_i C_{Vi}}{\sum n_i}$, $f_{\text{eq}} = \frac{\sum n_i f_i}{\sum n_i}$, $\gamma_{\text{mix}} = 1 + \frac{2}{f_{\text{eq}}}$
- Adiabatic mixing temp: $T_{\text{mix}} = \frac{\sum n_i f_i T_i}{\sum n_i f_i}$

#### Common Mistakes & Traps
1. **Averaging $\gamma$ directly as $\frac{n_1\gamma_1 + n_2\gamma_2}{n_1 + n_2}$!** Completely WRONG! Always average **$f$ (or $C_V$)** first, then compute $\gamma_{\text{mix}} = 1 + \frac{2}{f_{\text{eq}}}$!
2. **Writing $f = 2/(\gamma + 1)$:** It is $\frac{2}{\gamma - 1}$!
3. **Forgetting "1 vibrational mode = 2 DOF":** A rigid non-linear polyatomic gas ($f=6$) with $v$ vibrational modes has $f = 6 + 2v$!

#### JEE Main Speed Shortcuts
- **For $\frac{\gamma_A}{\gamma_B}$:** Write $\frac{f_A + 2}{f_A}\cdot\frac{f_B}{f_B + 2}$!
- **To make a mixture act diatomic ($f_{\text{eq}} = 5$):** Equal moles of mono ($f=3$) and non-rigid/rigid? No: $2\text{ mol}$ mono ($f=3$) + $2\text{ mol}$ non-rigid dia ($f=7$) $\to 5$! (With $f=6$, needs $2\times$ as many moles of $f=6$ as $f=3$!)

---

### Solved Examples (Topic 9.4)

#### Example 1 (Class 10 Foundation — Finding $\gamma$ From $f$)
Find $C_V$, $C_P$, and $\gamma$ for a rigid non-linear polyatomic gas ($f = 6$).
- **Solution:**
  $C_V = 3R$, $C_P = 4R$, $\gamma = \frac{4}{3}$.

#### Example 2 (Intermediate — Mixture of Mono and Diatomic Gas)
$1\text{ mol}$ of $\text{He}$ ($f = 3$) mixes with $1\text{ mol}$ of $\text{O}_2$ ($f = 5$). Find $\gamma_{\text{mix}}$.
- **Solution:**
  $$f_{\text{eq}} = \frac{1(3) + 1(5)}{2} = 4 \implies \gamma_{\text{mix}} = 1 + \frac{2}{4} = \frac{3}{2} = 1.5$$

#### Example 3 (Intermediate — Adiabatic Mixing Temperature)
$2\text{ mol}$ of monatomic gas at $300\text{ K}$ mixes adiabatically with $1\text{ mol}$ of diatomic gas at $600\text{ K}$. Find the equilibrium temperature.
- **Solution:**
  $$T_{\text{mix}} = \frac{2(3)(300) + 1(5)(600)}{2(3) + 1(5)} = \frac{1800 + 3000}{11} = \frac{4800}{11} \approx 436.4\text{ K}$$

#### Example 4 (JEE Level — Identifying $\gamma$ From Adiabatic Curve)
In an adiabatic process, an ideal gas obeys $P \propto T^{3.5}$. Identify the gas type.
- **Solution:**
  $P \propto T^{\frac{\gamma}{\gamma - 1}} \implies \frac{\gamma}{\gamma - 1} = 3.5 = \frac{7}{2} \implies 2\gamma = 7\gamma - 7 \implies \gamma = \frac{7}{5} = 1.4$ (diatomic gas!).

#### Example 5 (JEE Main Level — Polyatomic Gas With Many Vibrational Modes)
A non-linear polyatomic gas has $4$ active vibrational modes. Find its $\gamma$.
- **Solution:**
  $f = 3 + 3 + 2(4) = 14 \implies \gamma = 1 + \frac{2}{14} = \frac{8}{7} \approx 1.14$.

---

### Try These (Topic 9.4)

1. **[Conceptual]** The correct relation between degrees of freedom $f$ and adiabatic exponent $\gamma = C_P / C_V$ is:
a) $\gamma = 1 + \frac{1}{f}$
b) $\gamma = 1 + \frac{2}{f}$
c) $\gamma = 1 - \frac{2}{f}$
d) $\gamma = 2 + \frac{1}{f}$

2. **[Conceptual]** For a monatomic ideal gas, the value of $\gamma = C_P / C_V$ is:
a) $1.29$
b) $1.33$
c) $1.40$
d) $1.67$

3. **[Conceptual]** One mole of monatomic gas ($\gamma = 5/3$) and one mole of rigid diatomic gas ($\gamma = 7/5$) are mixed. What is $\gamma_{\text{mix}}$?
a) $1.50$
b) $1.53$
c) $1.45$
d) $1.60$

4. **[Conceptual]** A rigid linear polyatomic gas molecule (such as $\text{CO}_2$ at moderate $T$) has $f = 5$. Its molar heat capacity $C_P$ is:
a) $\frac{3}{2}R$
b) $\frac{5}{2}R$
c) $\frac{7}{2}R$
d) $4R$

5. **[Conceptual]** Mayer's relation $C_P - C_V = R$ holds strictly for:
a) Real gases at high pressure
b) Ideal gases
c) Solids only
d) Liquids only

6. **[Conceptual]** If $\gamma = 1.4$ for an ideal gas, its molar specific heat at constant volume $C_V$ is:
a) $1.5R$
b) $2.5R$
c) $3.5R$
d) $4.5R$

7. **[Conceptual]** Adding a heavier monatomic gas to a lighter monatomic gas changes $\gamma$ of the mixture to:
a) Larger value
b) Smaller value
c) Still $\frac{5}{3}$ (unchanged!)
d) $\frac{7}{5}$

8. **[Conceptual]** Two non-reacting gases at temperatures $T_1, T_2$ with moles $n_1, n_2$ and degrees of freedom $f_1, f_2$ mix without heat loss. The equilibrium temperature is:
a) $\frac{T_1 + T_2}{2}$
b) $\frac{n_1 T_1 + n_2 T_2}{n_1 + n_2}$
c) $\frac{n_1 f_1 T_1 + n_2 f_2 T_2}{n_1 f_1 + n_2 f_2}$
d) $\sqrt{T_1 T_2}$

9. **[Conceptual]** What is $\gamma$ for a gas whose molecules have $24$ vibrational modes (non-linear polyatomic)?
a) $1.037$
b) $1.30$
c) $1.40$
d) $1.67$

10. **[Conceptual]** As the molecular complexity (number of atoms per molecule) of an ideal gas increases, the ratio $\gamma = C_P / C_V$:
a) Increases toward $2$
b) Decreases toward $1$
c) Remains constant at $1.4$
d) Exceeds $3$

11. **[JEE Main 2026 Jan — 22 January Shift 1]** The volume of an ideal gas increases $8$ times and its absolute temperature becomes $\frac{1}{4}$th of initial temperature during a reversible adiabatic process ($\Delta Q = 0$). Identify the gas:
a) $\text{O}_2$
b) $\text{NH}_3$
c) $\text{CO}_2$
d) $\text{He}$

12. **[JEE Main 2025 Apr]** $\gamma_A$ is the specific heat ratio of monatomic gas $A$ ($f_A = 3$), and $\gamma_B$ is the specific heat ratio of polyatomic gas $B$ having $3$ translational, $3$ rotational, and $1$ vibrational mode ($f_B = 8$). If $\frac{\gamma_A}{\gamma_B} = 1 + \frac{1}{n}$, the value of $n$ is:
a) $2$
b) $3$
c) $4$
d) $5$

13. **[JEE Main 2025 Apr]** Match List-I with List-II:
(A) Triatomic rigid non-linear gas — (I) $C_P/C_V = 5/3$
(B) Diatomic non-rigid gas — (II) $C_P/C_V = 7/5$
(C) Monatomic gas — (III) $C_P/C_V = 4/3$
(D) Diatomic rigid gas — (IV) $C_P/C_V = 9/7$
Choose the correct answer:
a) A-III, B-IV, C-I, D-II
b) A-III, B-II, C-IV, D-I
c) A-II, B-IV, C-I, D-III
d) A-IV, B-II, C-III, D-I

14. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Two moles of a monatomic gas are mixed with six moles of a rigid diatomic gas. The molar specific heat of the mixture at constant volume is:
a) $\frac{9}{4}R$
b) $\frac{7}{4}R$
c) $\frac{3}{2}R$
d) $\frac{5}{2}R$

15. **[JEE Main 2024 Jan — 29 Jan Shift 2]** $N$ moles of a polyatomic gas ($f = 6$) must be mixed with two moles of a monatomic gas so that the mixture behaves like a rigid diatomic gas ($f_{\text{eq}} = 5$). The value of $N$ is:
a) $6$
b) $3$
c) $4$
d) $2$

### Answer Key (Topic 9.4)
1. b
2. d
3. a
4. c
5. b
6. b
7. c
8. c
9. a
10. b
11. d
12. b
13. a
14. a
15. c

### Step-by-Step Solutions (Topic 9.4)
1. **b:** $\gamma = \frac{f/2 + 1}{f/2} = 1 + \frac{2}{f}$.
2. **d:** $f = 3 \implies \gamma = 1 + \frac{2}{3} = \frac{5}{3} \approx 1.67$.
3. **a:** $f_{\text{eq}} = \frac{3 + 5}{2} = 4 \implies \gamma_{\text{mix}} = 1 + \frac{2}{4} = 1.50$.
4. **c:** $C_P = \frac{f+2}{2}R = \frac{7}{2}R$.
5. **b:** Ideal gas obeys $PV = nRT$, yielding $C_P - C_V = R$.
6. **b:** $C_V = \frac{R}{\gamma - 1} = \frac{R}{0.4} = 2.5R$.
7. **c:** Both gases have $f = 3$, so $f_{\text{eq}} = 3$ and $\gamma = \frac{5}{3}$.
8. **c:** Conservation of total internal energy ($\Delta U = 0$) gives $T_{\text{mix}} = \frac{n_1 f_1 T_1 + n_2 f_2 T_2}{n_1 f_1 + n_2 f_2}$.
9. **a:** $f = 3 + 3 + 48 = 54 \implies \gamma = 1 + \frac{2}{54} = \frac{28}{27} \approx 1.037$.
10. **b:** Larger $f$ makes $\gamma = 1 + \frac{2}{f}$ shrink asymptotically toward $1$.
11. **d:** $TV^{\gamma - 1} = \text{const} \implies \frac{1}{4}\cdot 8^{\gamma - 1} = 1 \implies 2^{3(\gamma - 1)} = 2^2 \implies \gamma - 1 = \frac{2}{3} \implies \gamma = \frac{5}{3}$ (monatomic gas $\implies \text{He}$).
12. **b:** $\gamma_A = \frac{5}{3}$; $\gamma_B = 1 + \frac{2}{8} = \frac{5}{4}$. Ratio $\frac{\gamma_A}{\gamma_B} = \frac{5/3}{5/4} = \frac{4}{3} = 1 + \frac{1}{3} \implies n = 3$.
13. **a:** $f = 6 \to 4/3$ (A-III); $f = 7 \to 9/7$ (B-IV); $f = 3 \to 5/3$ (C-I); $f = 5 \to 7/5$ (D-II).
14. **a:** $C_{V,\text{mix}} = \frac{2(3R/2) + 6(5R/2)}{2 + 6} = \frac{3R + 15R}{8} = \frac{18}{8}R = \frac{9}{4}R$.
15. **c:** $f_{\text{eq}} = \frac{6N + 2(3)}{N + 2} = 5 \implies 6N + 6 = 5N + 10 \implies N = 4$.

---

## Topic 9.5: Mean Free Path, Collision Frequency & Avogadro's Number

### Full Detailed Explanation

#### Everyday Intuition
Imagine walking blindfolded straight across a crowded train platform: how far can you walk on average before bumping into someone? Less than a metre! Walk across an empty park instead, and you stroll hundreds of metres before bumping anyone! Gas molecules behave the exact same way—the average straight-line distance between two consecutive bumps is the **mean free path ($\lambda$)**, which shrinks when molecules are packed tighter ($n_v$ large) or are fatter ($d$ large)!

#### Step-by-Step Concept Mechanism
1. **Mean Free Path ($\lambda$):**
   - Average distance travelled by a gas molecule between two successive collisions:
     $$\lambda = \frac{1}{\sqrt{2}\,\pi n_v d^2} = \frac{k_B T}{\sqrt{2}\,\pi d^2 P} = \frac{RT}{\sqrt{2}\,\pi d^2 N_A P}$$
   - $n_v = \frac{N}{V} = \frac{P}{k_B T}$ = number density ($\text{m}^{-3}$), $d$ = molecular diameter ($\text{m}$).
   - **Three exact scaling rules:**
     - $\lambda \propto \frac{1}{d^2}$ (wider molecule bumps far sooner!).
     - $\lambda \propto \frac{1}{n_v}$ (fixed $V$: denser gas $\implies$ shorter $\lambda$).
     - At **constant pressure $P$:** $\lambda \propto T$ (heating expands the gas, lowering $n_v$!).
     - At **constant temperature $T$:** $\lambda \propto \frac{1}{P}$!
2. **Relaxation Time ($\tau$) & Collision Frequency ($Z$):**
   - Average time between collisions: $\tau = \frac{\lambda}{v_{\text{avg}}}$.
   - Collision frequency (collisions per second per molecule):
     $$Z = \frac{1}{\tau} = \frac{v_{\text{avg}}}{\lambda} = \sqrt{2}\,\pi d^2 n_v v_{\text{avg}} = \sqrt{2}\,\pi d^2 n_v \sqrt{\frac{8RT}{\pi M}}$$
   - **Scaling:** At constant $n_v$, $Z \propto \frac{d^2\sqrt{T}}{\sqrt{M}}$!
3. **Avogadro's Number ($N_A = 6.023 \times 10^{23}\text{ mol}^{-1}$):**
   - Links macroscopic chemistry ($1\text{ mol}$, molar mass $M$, $R$) to single molecules ($m_0 = M/N_A$, $k_B = R/N_A$).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP95B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Molecular Zig-Zag Path, Mean Free Path (&#x03BB;) &amp; Collision Frequency</text>
  <!-- Left: Zig-zag path -->
  <polyline points="50,154 110,88 184,128 242,74 304,162 346,112" fill="none" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP95B)"/>
  <circle cx="50" cy="154" r="5" fill="#0F9D58"/>
  <circle cx="110" cy="88" r="7" fill="#DC2626"/>
  <circle cx="184" cy="128" r="7" fill="#DC2626"/>
  <circle cx="242" cy="74" r="7" fill="#DC2626"/>
  <circle cx="304" cy="162" r="7" fill="#DC2626"/>
  <text x="72" y="114" font-size="9" font-weight="bold" fill="#2563EB">&#x03BB;1</text>
  <text x="148" y="102" font-size="9" font-weight="bold" fill="#2563EB">&#x03BB;2</text>
  <text x="208" y="96" font-size="9" font-weight="bold" fill="#2563EB">&#x03BB;3</text>
  <text x="282" y="116" font-size="9" font-weight="bold" fill="#2563EB">&#x03BB;4</text>
  <text x="196" y="200" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">&#x03BB; = (&#x03BB;1 + &#x03BB;2 + ... + &#x03BB;N) / N</text>
  <text x="196" y="218" text-anchor="middle" font-size="9" fill="#64748B">Effective collision diameter = d</text>
  <!-- Divider -->
  <line x1="366" y1="46" x2="366" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Formulas -->
  <text x="498" y="68" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">MFP &amp; Frequency Rules</text>
  <text x="382" y="98" font-size="9.8" font-weight="bold" fill="#2563EB">&#x03BB; = 1 / (&#x221A;2 &#x03C0; n d&#x00B2;)</text>
  <text x="382" y="122" font-size="9.8" font-weight="bold" fill="#0F9D58">&#x03BB; = k_B T / (&#x221A;2 &#x03C0; d&#x00B2; P)</text>
  <text x="382" y="148" font-size="9.6" font-weight="bold" fill="#DC2626">Z = v_avg / &#x03BB; = 1 / &#x03C4;</text>
  <text x="382" y="176" font-size="9.2" fill="currentColor">&#x2022; Const P: &#x03BB; &#x221D; T (K)</text>
  <text x="382" y="196" font-size="9.2" fill="currentColor">&#x2022; Const T: &#x03BB; &#x221D; 1/P</text>
  <text x="382" y="216" font-size="9.2" fill="currentColor">&#x2022; Const n: Z &#x221D; d&#x00B2;&#x221A;(T/M)</text>
</svg>

#### Formulas, Symbols & Conditions
- $\lambda = \frac{1}{\sqrt{2}\,\pi n_v d^2} = \frac{k_B T}{\sqrt{2}\,\pi d^2 P}$
- $Z = \frac{v_{\text{avg}}}{\lambda} = \sqrt{2}\,\pi d^2 n_v v_{\text{avg}}$
- $\tau = \frac{1}{Z} = \frac{\lambda}{v_{\text{avg}}}$

#### Common Mistakes & Traps
1. **Forgetting the $\sqrt{2}$ factor in $\lambda$:** Assuming target molecules are moving (not frozen!) adds the exact $\sqrt{2}$ in the denominator!
2. **Writing $\lambda \propto \frac{1}{d}$ instead of $\frac{1}{d^2}$:** Collision cross-section area is $\pi d^2$, so $\lambda \propto \frac{1}{d^2}$!
3. **Confusing constant $V$ vs constant $P$ temperature dependence of $\lambda$:** At constant **$V$**, $n_v$ stays fixed so $\lambda$ is *independent* of $T$! At constant **$P$**, gas expands so $\lambda \propto T$!

#### JEE Main Speed Shortcuts
- **If $d$ doubles (same $n_v$):** $\lambda$ becomes $\frac{1}{4}$!
- **If $n_v$ becomes $4\times$ (same $T$):** $Z$ becomes $4\times$, $\lambda$ becomes $\frac{1}{4}$!

---

### Solved Examples (Topic 9.5)

#### Example 1 (Class 10 Foundation — Collision Frequency From $\lambda$ and $v_{\text{avg}}$)
A gas has $\lambda = 2 \times 10^{-7}\text{ m}$ and $v_{\text{avg}} = 500\text{ m/s}$. Find its collision frequency $Z$ and mean free time $\tau$.
- **Solution:**
  $$Z = \frac{v_{\text{avg}}}{\lambda} = \frac{500}{2\times 10^{-7}} = 2.5 \times 10^9\text{ s}^{-1}, \qquad \tau = \frac{1}{Z} = 4 \times 10^{-10}\text{ s}$$

#### Example 2 (Intermediate — Mean Free Path Diameter Ratio)
Gas $A$ ($d = 2\text{ \AA}$) and gas $B$ ($d = 4\text{ \AA}$) have equal number density. Find $\lambda_A : \lambda_B$.
- **Solution:**
  $$\frac{\lambda_A}{\lambda_B} = \left(\frac{d_B}{d_A}\right)^2 = \left(\frac{4}{2}\right)^2 = 4 : 1$$

#### Example 3 (Intermediate — Constant Pressure Heating Effect on $\lambda$)
At STP ($273\text{ K}$), a gas has $\lambda = 100\text{ nm}$. Find $\lambda$ at $546\text{ K}$ at the same pressure.
- **Solution:**
  $$\lambda \propto T \implies \lambda' = 100 \times \frac{546}{273} = 200\text{ nm}$$

#### Example 4 (JEE Level — Computing $\lambda$ From $P, T, d$)
Find $\lambda$ at $P = 1.38 \times 10^5\text{ Pa}$, $T = 300\text{ K}$, $d = 3 \times 10^{-10}\text{ m}$ ($k_B = 1.38\times 10^{-23}\text{ J/K}$).
- **Solution:**
  $$\lambda = \frac{1.38\times 10^{-23}(300)}{\sqrt{2}\pi(9\times 10^{-20})(1.38\times 10^5)} = \frac{300 \times 10^{-8}}{39.98} \approx 7.5 \times 10^{-8}\text{ m} = 75\text{ nm}$$

#### Example 5 (JEE Main Level — Pressure Change Effect on $\lambda$ at Constant $T$)
If gas pressure drops from $2\text{ atm}$ to $0.5\text{ atm}$ at constant temperature, how does $\lambda$ change?
- **Solution:**
  $\lambda \propto \frac{1}{P} \implies \frac{\lambda_2}{\lambda_1} = \frac{2}{0.5} = 4$ (quadruples!).

---

### Try These (Topic 9.5)

1. **[Conceptual]** The mean free path $\lambda$ of ideal gas molecules varies with molecular diameter $d$ as:
a) $\lambda \propto d$
b) $\lambda \propto 1/d$
c) $\lambda \propto 1/d^2$
d) $\lambda \propto 1/d^3$

2. **[Conceptual]** At **constant temperature**, doubling the pressure of an ideal gas changes its mean free path $\lambda$ to:
a) $2\lambda$
b) $4\lambda$
c) $\lambda/2$
d) $\lambda$

3. **[Conceptual]** At **constant volume** (sealed rigid box), raising the temperature of an ideal gas changes its mean free path $\lambda$:
a) Increases as $T$
b) Increases as $\sqrt{T}$
c) Remains unchanged (since $n_v$ is fixed)
d) Decreases as $1/T$

4. **[Conceptual]** The correct expression for mean free path $\lambda$ in terms of number density $n_v$ and diameter $d$ is:
a) $\frac{1}{\pi n_v d^2}$
b) $\frac{1}{\sqrt{2}\pi n_v d^2}$
c) $\frac{\sqrt{2}}{\pi n_v d^2}$
d) $\frac{1}{2\pi n_v d}$

5. **[Conceptual]** Collision frequency $Z$ of molecules in a fixed rigid container scales with absolute temperature $T$ as:
a) $Z \propto T$
b) $Z \propto \sqrt{T}$
c) $Z \propto T^2$
d) $Z \propto 1/\sqrt{T}$

6. **[Conceptual]** The SI unit of collision frequency $Z$ is:
a) $\text{m}$
b) $\text{s}$
c) $\text{s}^{-1}$
d) $\text{m/s}$

7. **[Conceptual]** If molecular diameter is halved while keeping $P$ and $T$ fixed, the mean free path becomes:
a) One-fourth
b) Half
c) Double
d) Four times

8. **[Conceptual]** Avogadro's number $N_A$ approximately equals:
a) $1.38 \times 10^{-23}\text{ mol}^{-1}$
b) $6.023 \times 10^{23}\text{ mol}^{-1}$
c) $8.314 \times 10^{23}\text{ mol}^{-1}$
d) $6.626 \times 10^{-34}\text{ mol}^{-1}$

9. **[Conceptual]** For a gas molecule with mean free path $\lambda$ and average speed $v_{\text{avg}}$, the average time between consecutive collisions is:
a) $\lambda v_{\text{avg}}$
b) $\frac{v_{\text{avg}}}{\lambda}$
c) $\frac{\lambda}{v_{\text{avg}}}$
d) $\frac{\lambda^2}{v_{\text{avg}}}$

10. **[Conceptual]** Typical mean free path of air molecules at STP ($1\text{ atm}, 0^\circ\text{C}$) is of the order of:
a) $10^{-10}\text{ m}$
b) $10^{-7}\text{ m}$
c) $10^{-3}\text{ m}$
d) $1\text{ m}$

11. **[JEE Main 2026 Jan — 28 January Shift 2]** The mean free path of a molecule of diameter $5\times 10^{-10}\text{ m}$ at temperature $41^\circ\text{C}$ and pressure $1.38\times 10^5\text{ Pa}$ ($k_B = 1.38\times 10^{-23}\text{ J/K}$) is closest to:
a) $10\sqrt{2}\times 10^{-8}\text{ m}$
b) $2\sqrt{2}\times 10^{-8}\text{ m}$
c) $2\sqrt{2}\times 10^{-10}\text{ m}$
d) $2\times 10^{-8}\text{ m}$

12. **[JEE Main 2025 Apr]** The mean free path and average speed of oxygen molecules at $300\text{ K}$ and $1\text{ atm}$ are $3\times 10^{-7}\text{ m}$ and $600\text{ m/s}$ respectively. The frequency of its collisions is:
a) $2\times 10^{10}\text{ s}^{-1}$
b) $9\times 10^5\text{ s}^{-1}$
c) $2\times 10^9\text{ s}^{-1}$
d) $5\times 10^8\text{ s}^{-1}$

13. **[JEE Main 2024 Apr — 05 Apr Shift 1]** If the collision frequency of hydrogen molecules in a closed rigid chamber at $27^\circ\text{C}$ is $Z$, then the collision frequency of the same system at $127^\circ\text{C}$ is:
a) $\sqrt{3}\,Z$
b) $\frac{2}{\sqrt{3}}\,Z$
c) $\frac{3}{4}\,Z$
d) $\frac{4}{3}\,Z$

14. **[JEE Main 2024 Apr — 08 Apr Shift 2]** Given below are two statements:
Statement (I): The mean free path of gas molecules is inversely proportional to the square of molecular diameter.
Statement (II): Average kinetic energy of gas molecules is directly proportional to the absolute temperature of the gas.
Choose the correct answer:
a) Statement I is true but Statement II is false
b) Both Statement I and Statement II are false
c) Both Statement I and Statement II are true
d) Statement I is false but Statement II is true

15. **[JEE Main 2023 Apr — 06 Apr Shift 1]** The number of air molecules per $\text{cm}^3$ is increased from $3\times 10^{19}$ to $12\times 10^{19}$ (at constant $T$). The ratio of collision frequency before and after the increase is:
a) $0.75$
b) $1.25$
c) $0.50$
d) $0.25$

### Answer Key (Topic 9.5)
1. c
2. c
3. c
4. b
5. b
6. c
7. d
8. b
9. c
10. b
11. b
12. c
13. b
14. c
15. d

### Step-by-Step Solutions (Topic 9.5)
1. **c:** Collision cross-section $\propto d^2 \implies \lambda \propto 1/d^2$.
2. **c:** $\lambda = \frac{k_B T}{\sqrt{2}\pi d^2 P} \propto 1/P$.
3. **c:** Number density $n_v = N/V$ stays constant, so $\lambda = \frac{1}{\sqrt{2}\pi n_v d^2}$ does not change.
4. **b:** Standard formula including relative motion factor $\sqrt{2}$.
5. **b:** In a rigid box ($n_v$ fixed), $Z \propto v_{\text{avg}} \propto \sqrt{T}$.
6. **c:** Collisions per second has unit $\text{s}^{-1}$ (Hz).
7. **d:** $\lambda \propto 1/d^2 \implies (1/2)^{-2} = 4\times$.
8. **b:** $N_A \approx 6.023\times 10^{23}\text{ mol}^{-1}$.
9. **c:** Time $=$ distance / speed $= \lambda / v_{\text{avg}}$.
10. **b:** At STP, $\lambda \sim 70\text{–}100\text{ nm} \sim 10^{-7}\text{ m}$.
11. **b:** $T = 41 + 273 = 314\text{ K}$. $\lambda = \frac{1.38\times 10^{-23}(314)}{\sqrt{2}\pi(25\times 10^{-20})(1.38\times 10^5)} = \frac{314\times 10^{-8}}{1.414\times 3.1416\times 25} \approx 2.83\times 10^{-8}\text{ m} = 2\sqrt{2}\times 10^{-8}\text{ m}$.
12. **c:** $Z = \frac{v_{\text{avg}}}{\lambda} = \frac{600}{3\times 10^{-7}} = 2\times 10^9\text{ s}^{-1}$.
13. **b:** Rigid chamber $\implies$ fixed $n_v, \lambda \implies Z \propto \sqrt{T}$. $\frac{Z_2}{Z_1} = \sqrt{\frac{400}{300}} = \frac{2}{\sqrt{3}}$.
14. **c:** Both $\lambda \propto 1/d^2$ and $\langle K\rangle = \frac{f}{2}k_B T \propto T$ are true.
15. **d:** $Z \propto n_v \implies \frac{Z_1}{Z_2} = \frac{3\times 10^{19}}{12\times 10^{19}} = 0.25$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2025 Jan]** The kinetic energy of translation of the molecules in $50\text{ g}$ of $\text{CO}_2$ gas ($M = 44\text{ g/mol}$) at $17^\circ\text{C}$ is ($R = 8.3\text{ J/(mol}\cdot\text{K)}$):
a) $4205.5\text{ J}$
b) $4102.8\text{ J}$
c) $3582.7\text{ J}$
d) $3986.3\text{ J}$

2. **[JEE Main 2024 Apr — 05 Apr Shift 2]** During an adiabatic process, if the pressure of an ideal gas is proportional to the cube of its absolute temperature ($P \propto T^3$), then $\frac{C_P}{C_V}$ for the gas is:
a) $\frac{5}{3}$
b) $\frac{9}{7}$
c) $\frac{3}{2}$
d) $\frac{7}{5}$

3. **[JEE Main 2024 Apr — 05 Apr Shift 2]** If $n$ is the number density and $d$ is the diameter of a gas molecule, the mean free path $\lambda$ is:
a) $\sqrt{2}\,n\pi d^2$
b) $\frac{1}{2n\pi d^2}$
c) $\frac{1}{\sqrt{2}\,n\pi d^2}$
d) $\frac{1}{\sqrt{2}\,n^2\pi^2 d^2}$

4. **[JEE Main 2024 Apr — 08 Apr Shift 1]** For one mole of a monatomic gas and one mole of a rigid diatomic gas at room temperature ($27^\circ\text{C}$), the ratio of their molar specific heats at constant volume $\frac{(C_V)_{\text{mono}}}{(C_V)_{\text{dia}}}$ is:
a) $\frac{7}{5}$
b) $\frac{3}{5}$
c) $\frac{5}{3}$
d) $\frac{3}{7}$

5. **[JEE Main 2024 Jan — 27 Jan Shift 2]** The total kinetic energy of $1\text{ mol}$ of oxygen (rigid diatomic) at $27^\circ\text{C}$ is ($R = 8.31\text{ J/(mol}\cdot\text{K)}$):
a) $6845.5\text{ J}$
b) $5942.0\text{ J}$
c) $6232.5\text{ J}$
d) $5670.5\text{ J}$

6. **[JEE Main 2021 Mar — 16 March Shift 1]** A vessel of volume $V$ contains a mixture of $16\text{ g}$ of oxygen ($\text{O}_2$), $28\text{ g}$ of nitrogen ($\text{N}_2$), and $44\text{ g}$ of carbon dioxide ($\text{CO}_2$) at absolute temperature $T$. The pressure of the mixture is:
a) $\frac{88RT}{V}$
b) $\frac{3RT}{V}$
c) $\frac{5RT}{2V}$
d) $\frac{4RT}{V}$

7. **[JEE Main 2024 Jan — 30 Jan Shift 2]** Three moles of a monatomic gas ($\gamma = \frac{5}{3}$) are mixed with two moles of a rigid diatomic gas ($\gamma = \frac{7}{5}$). The adiabatic exponent $\gamma$ of the mixture is:
a) $1.75$
b) $1.40$
c) $1.52$
d) $1.35$

8. **[JEE Main 2024 Jan — 31 Jan Shift 1]** The parameter that remains the same for molecules of **all** ideal gases at a given temperature is:
a) Average translational kinetic energy
b) Momentum
c) Mass
d) Speed

9. **[JEE Main 2024 Jan — 31 Jan Shift 2]** A gas mixture consists of $8\text{ mol}$ of argon and $6\text{ mol}$ of oxygen at temperature $T$. Neglecting all vibrational modes, the total internal energy of the system is:
a) $29\,RT$
b) $20\,RT$
c) $27\,RT$
d) $21\,RT$

10. **[JEE Main 2023 Apr — 08 Apr Shift 2]** The temperature at which the kinetic energy of oxygen molecules becomes double its value at $27^\circ\text{C}$ is:
a) $927^\circ\text{C}$
b) $327^\circ\text{C}$
c) $1227^\circ\text{C}$
d) $627^\circ\text{C}$

11. **[JEE Main 2023 Apr — 10 Apr Shift 2]** A gas mixture consists of $2\text{ mol}$ of oxygen and $4\text{ mol}$ of neon at temperature $T$. Neglecting vibrational modes, the total internal energy of the system is:
a) $11\,RT$
b) $8\,RT$
c) $4\,RT$
d) $16\,RT$

12. **[JEE Main 2023 Apr — 11 Apr Shift 2]** The r.m.s. speed of nitrogen molecules at $27^\circ\text{C}$ is approximately ($m = 4.6\times 10^{-26}\text{ kg}$, $k_B = 1.4\times 10^{-23}\text{ J/K}$):
a) $27.4\text{ m/s}$
b) $91\text{ m/s}$
c) $1260\text{ m/s}$
d) $523\text{ m/s}$

13. **[JEE Main 2023 Apr — 12 Apr Shift 1]** If the r.m.s. speed of chlorine molecules ($\text{Cl}_2, 70.9\text{ u}$) is $490\text{ m/s}$ at $27^\circ\text{C}$, the r.m.s. speed of argon atoms ($\text{Ar}, 39.9\text{ u}$) at the same temperature is:
a) $551.7\text{ m/s}$
b) $651.7\text{ m/s}$
c) $451.7\text{ m/s}$
d) $751.7\text{ m/s}$

14. **[JEE Main 2023 Apr — 13 Apr Shift 2]** The mean free path of a gas at STP ($273\text{ K}, 1\text{ atm}$) is $1500\,d$. At the same standard pressure and temperature $373\text{ K}$, the mean free path is approximately:
a) $750\,d$
b) $1098\,d$
c) $2049\,d$
d) $1500\,d$

15. **[JEE Main 2023 Apr — 15 Apr Shift 1]** A flask contains hydrogen and argon in mass ratio $2 : 1$ at $30^\circ\text{C}$. The ratio of average kinetic energy per molecule $\frac{K_{\text{Ar}}}{K_{\text{H}_2}}$ is:
a) $2$
b) $1$
c) $39.9$
d) $\frac{1}{39.9}$

16. **[JEE Main 2021 Aug — 01 Sep Shift 2]** At what temperature (in $^\circ\text{C}$) does the average translational kinetic energy of $\text{N}_2$ molecules equal the kinetic energy of an electron accelerated from rest through $0.1\text{ V}$? ($k_B = 1.38\times 10^{-23}\text{ J/K}$)
a) $273^\circ\text{C}$
b) $400^\circ\text{C}$
c) $500^\circ\text{C}$
d) $773^\circ\text{C}$

17. **[JEE Main 2021 Aug — 27 Aug Shift 2]** If the r.m.s. speed of oxygen molecules at $0^\circ\text{C}$ is $160\text{ m/s}$, the r.m.s. speed of hydrogen molecules at $0^\circ\text{C}$ is:
a) $640\text{ m/s}$
b) $40\text{ m/s}$
c) $80\text{ m/s}$
d) $332\text{ m/s}$

18. **[JEE Main 2021 Aug — 26 Aug Shift 2]** A cylinder of volume $4.0\times 10^{-3}\text{ m}^3$ holds $1\text{ mol}$ of $\text{H}_2$ and $2\text{ mol}$ of $\text{CO}_2$ at $400\text{ K}$ ($R = 8.3\text{ J/(mol}\cdot\text{K)}$). The pressure of the mixture is:
a) $249\times 10^1\text{ Pa}$
b) $24.9\times 10^3\text{ Pa}$
c) $24.9\times 10^5\text{ Pa}$
d) $24.9\text{ Pa}$

19. **[JEE Main 2021 Jul — 20 July 2021 Shift 2]** The correct relation between degrees of freedom $f$ and the ratio of specific heats $\gamma$ is:
a) $f = \frac{2}{\gamma - 1}$
b) $f = \frac{2}{\gamma + 1}$
c) $f = \frac{\gamma + 1}{2}$
d) $f = \frac{1}{\gamma + 1}$

20. **[JEE Main 2021 Jul — 25 July 2021 Shift 2]** Two gas molecules $A$ and $B$ have equal number density $2\times 10^{25}\text{ m}^{-3}$ and diameters $10\text{ \AA}$ and $5\text{ \AA}$ respectively. The ratio of mean free path $\frac{\lambda_A}{\lambda_B}$ is $x \times 10^{-2}$, where $x$ is:
a) $20$
b) $25$
c) $50$
d) $400$

21. **[Practice]** An ideal gas has $v_{\text{rms}} = 600\text{ m/s}$ at $300\text{ K}$. Its density when pressure is $1.2\times 10^5\text{ Pa}$ is:
a) $0.5\text{ kg/m}^3$
b) $1.0\text{ kg/m}^3$
c) $1.5\text{ kg/m}^3$
d) $2.0\text{ kg/m}^3$

22. **[Practice]** Ratio of $v_{\text{rms}}$ to $v_{\text{avg}}$ for any ideal gas at temperature $T$ is:
a) $\sqrt{\frac{3\pi}{8}}$
b) $\sqrt{\frac{8}{3\pi}}$
c) $\sqrt{\frac{3}{2}}$
d) $\sqrt{\frac{2}{3}}$

23. **[Practice]** If $2\text{ mol}$ of $\text{He}$ ($f=3$) at $300\text{ K}$ mixes adiabatically with $2\text{ mol}$ of $\text{Ar}$ ($f=3$) at $500\text{ K}$, the final temperature is:
a) $350\text{ K}$
b) $400\text{ K}$
c) $425\text{ K}$
d) $450\text{ K}$

24. **[Practice]** For a rigid diatomic gas, the ratio of rotational kinetic energy to total kinetic energy per molecule is:
a) $\frac{1}{5}$
b) $\frac{2}{5}$
c) $\frac{3}{5}$
d) $\frac{2}{3}$

25. **[Practice]** A sealed container holds $1\text{ mol}$ of monatomic gas at $400\text{ K}$. Total heat required to raise its temperature to $500\text{ K}$ at **constant pressure** is:
a) $150R$
b) $250R$
c) $350R$
d) $400R$

26. **[Practice]** A gas of molecular diameter $d$ sits in a cylinder of volume $V$ at temperature $T$. If compressed isothermally to volume $V/4$, its mean free path becomes:
a) $4\lambda$
b) $2\lambda$
c) $\lambda/2$
d) $\lambda/4$

27. **[Practice]** Five molecules have speeds $1, 2, 3, 4, 5\text{ m/s}$. Their average speed is:
a) $2.5\text{ m/s}$
b) $3.0\text{ m/s}$
c) $3.32\text{ m/s}$
d) $3.5\text{ m/s}$

28. **[Practice]** At what temperature is the r.m.s. speed of $\text{CO}_2$ ($M = 44$) equal to the r.m.s. speed of $\text{N}_2$ ($M = 28$) at $280\text{ K}$?
a) $178\text{ K}$
b) $280\text{ K}$
c) $440\text{ K}$
d) $560\text{ K}$

29. **[Practice]** A container holds $4\text{ mol}$ of gas at $2\text{ atm}$. If $2\text{ mol}$ leaks out and absolute temperature doubles, the new pressure is:
a) $0.5\text{ atm}$
b) $1\text{ atm}$
c) $2\text{ atm}$
d) $4\text{ atm}$

30. **[Practice]** The internal energy of $1\text{ mol}$ of an ideal gas is $U = \frac{5}{2}RT$. The gas is:
a) Monatomic
b) Rigid diatomic
c) Non-rigid diatomic
d) Non-linear polyatomic

31. **[Practice]** One mole of a diatomic gas ($\gamma = 7/5$) has $C_P - C_V = R$ and $C_V = \frac{5}{2}R$. Its specific heat $C_P$ equals:
a) $\frac{3}{2}R$
b) $\frac{5}{2}R$
c) $\frac{7}{2}R$
d) $\frac{9}{2}R$

32. **[Practice]** The ratio of most probable speed to root-mean-square speed for oxygen at $500\text{ K}$ is:
a) $\sqrt{2/3}$
b) $\sqrt{3/2}$
c) $2/3$
d) $3/2$

33. **[Practice]** A rigid non-linear triatomic gas (like $\text{H}_2\text{O}$) at moderate temperature has $\gamma$ equal to:
a) $\frac{5}{3}$
b) $\frac{7}{5}$
c) $\frac{4}{3}$
d) $\frac{9}{7}$

34. **[Practice]** Pressure $P$ of an ideal gas with volume $V$ and total translational kinetic energy $E_t$ satisfies:
a) $PV = E_t$
b) $PV = \frac{2}{3}E_t$
c) $PV = \frac{1}{3}E_t$
d) $PV = \frac{3}{2}E_t$

35. **[Practice]** A mixture of $1\text{ mol}$ of $\text{O}_2$ at $300\text{ K}$ and $1\text{ mol}$ of $\text{He}$ at $460\text{ K}$ reaches adiabatic equilibrium at:
a) $340\text{ K}$
b) $360\text{ K}$
c) $380\text{ K}$
d) $400\text{ K}$

36. **[Practice]** What is the work done **on** $2\text{ mol}$ of an ideal gas compressed at constant pressure from $400\text{ K}$ to $300\text{ K}$?
a) $+200R$
b) $-200R$
c) $+100R$
d) $0$

37. **[Practice]** If $v_{\text{rms}}$ of a gas increases by $10\%$, its absolute temperature increases approximately by:
a) $5\%$
b) $10\%$
c) $21\%$
d) $33\%$

38. **[Practice]** A molecule of mass $m$ hits a wall normally at speed $v$ and bounces back elastically. Momentum transferred to the wall is:
a) $0$
b) $mv$
c) $2mv$
d) $4mv$

39. **[Practice]** At constant volume, a gas is cooled from $500\text{ K}$ to $250\text{ K}$. Its collision frequency changes by factor:
a) $1/2$
b) $1/\sqrt{2}$
c) $1/4$
d) $1$

40. **[Practice]** Two chambers of volumes $2\text{ L}$ (pressure $3\text{ atm}$) and $4\text{ L}$ (pressure $6\text{ atm}$) hold ideal gas at the same $T$. When the partition opens, the equilibrium pressure is:
a) $4\text{ atm}$
b) $4.5\text{ atm}$
c) $5\text{ atm}$
d) $9\text{ atm}$

### Answer Key (Unit-End Practice Set)
1. b
2. c
3. c
4. b
5. c
6. c
7. c
8. a
9. c
10. b
11. a
12. d
13. b
14. c
15. b
16. c
17. a
18. c
19. a
20. b
21. b
22. a
23. b
24. b
25. b
26. d
27. b
28. c
29. c
30. b
31. c
32. a
33. c
34. b
35. b
36. a
37. c
38. c
39. b
40. c

### Detailed Explanations (Unit-End Practice Set)
1. **b:** $n = \frac{50}{44} = \frac{25}{22}\text{ mol}$, $T = 290\text{ K}$. Translational KE $= \frac{3}{2}nRT = 1.5\left(\frac{25}{22}\right)(8.3)(290) \approx 4102.8\text{ J}$.
2. **c:** $P \propto T^3 \implies P T^{-3} = \text{const}$. Comparing with $P^{1-\gamma}T^\gamma = \text{const} \implies \frac{\gamma}{\gamma - 1} = 3 \implies 3\gamma - 3 = \gamma \implies \gamma = \frac{3}{2}$.
3. **c:** Standard mean free path formula $\lambda = \frac{1}{\sqrt{2}\pi n d^2}$.
4. **b:** $\frac{(3/2)R}{(5/2)R} = \frac{3}{5}$.
5. **c:** $U = \frac{5}{2}nRT = 2.5(1)(8.31)(300) = 6232.5\text{ J}$.
6. **c:** Total moles $n = \frac{16}{32} + \frac{28}{28} + \frac{44}{44} = 0.5 + 1 + 1 = \frac{5}{2}\text{ mol} \implies P = \frac{5RT}{2V}$.
7. **c:** $f_{\text{eq}} = \frac{3(3) + 2(5)}{5} = \frac{19}{5}$. $\gamma_{\text{mix}} = 1 + \frac{2}{19/5} = 1 + \frac{10}{19} = \frac{29}{19} \approx 1.52$.
8. **a:** $\langle K_{\text{trans}}\rangle = \frac{3}{2}k_B T$ is identical for all ideal gases at fixed $T$.
9. **c:** $U = 8\left(\frac{3}{2}RT\right) + 6\left(\frac{5}{2}RT\right) = 12RT + 15RT = 27RT$.
10. **b:** $T_2 = 2(300) = 600\text{ K} = 327^\circ\text{C}$.
11. **a:** $U = 2\left(\frac{5}{2}RT\right) + 4\left(\frac{3}{2}RT\right) = 5RT + 6RT = 11RT$.
12. **d:** $v_{\text{rms}} = \sqrt{\frac{3(1.4\times 10^{-23})(300)}{4.6\times 10^{-26}}} = \sqrt{\frac{1.26\times 10^{-20}}{4.6\times 10^{-26}}} \approx 523\text{ m/s}$.
13. **b:** $v_{\text{Ar}} = 490\sqrt{\frac{70.9}{39.9}} \approx 490 \times 1.333 \approx 651.7\text{ m/s}$.
14. **c:** Constant $P \implies \lambda \propto T \implies \lambda' = 1500d\left(\frac{373}{273}\right) \approx 2049\,d$.
15. **b:** Same temperature $\implies$ equal average translational KE per molecule ($1 : 1$).
16. **c:** $\frac{3}{2}k_B T = 0.1(1.6\times 10^{-19}) \implies T = 773\text{ K} = 500^\circ\text{C}$.
17. **a:** $v_{\text{H}_2} = 160\sqrt{\frac{32}{2}} = 160(4) = 640\text{ m/s}$.
18. **c:** $n = 1 + 2 = 3\text{ mol}$. $P = \frac{3(8.3)(400)}{4\times 10^{-3}} = 24.9\times 10^5\text{ Pa}$.
19. **a:** From $\gamma = 1 + \frac{2}{f}$, solving for $f$ yields $f = \frac{2}{\gamma - 1}$.
20. **b:** $\frac{\lambda_A}{\lambda_B} = \left(\frac{d_B}{d_A}\right)^2 = \left(\frac{5}{10}\right)^2 = 0.25 = 25\times 10^{-2} \implies x = 25$.
21. **b:** $\rho = \frac{3P}{v_{\text{rms}}^2} = \frac{3(1.2\times 10^5)}{3.6\times 10^5} = 1.0\text{ kg/m}^3$.
22. **a:** $\frac{v_{\text{rms}}}{v_{\text{avg}}} = \frac{\sqrt{3}}{\sqrt{8/\pi}} = \sqrt{\frac{3\pi}{8}}$.
23. **b:** Same $f$ and same $n$: simple average $T = \frac{300 + 500}{2} = 400\text{ K}$.
24. **b:** $f_r = 2$, $f_{\text{total}} = 5 \implies$ fraction $= \frac{2}{5}$.
25. **b:** $Q = nC_P\Delta T = 1\left(\frac{5}{2}R\right)(100) = 250R$.
26. **d:** $V \to V/4 \implies n_v \to 4n_v \implies \lambda \propto 1/n_v \to \lambda/4$.
27. **b:** $\frac{1 + 2 + 3 + 4 + 5}{5} = 3.0\text{ m/s}$.
28. **c:** $\frac{T_1}{44} = \frac{280}{28} = 10 \implies T_1 = 440\text{ K}$.
29. **c:** $P \propto nT \implies$ halving $n$ and doubling $T$ leaves $P = 2\text{ atm}$ unchanged!
30. **b:** $\frac{f}{2} = \frac{5}{2} \implies f = 5$ (rigid diatomic gas).
31. **c:** $C_P = C_V + R = \frac{7}{2}R$.
32. **a:** $\frac{v_{\text{mp}}}{v_{\text{rms}}} = \sqrt{\frac{2}{3}}$.
33. **c:** $f = 6 \implies \gamma = 1 + \frac{2}{6} = \frac{4}{3}$.
34. **b:** $P = \frac{2}{3}\frac{E_t}{V} \implies PV = \frac{2}{3}E_t$.
35. **b:** $T_{\text{mix}} = \frac{1(5)(300) + 1(3)(460)}{5 + 3} = \frac{1500 + 1380}{8} = \frac{2880}{8} = 360\text{ K}$.
36. **a:** $W_{\text{on}} = -nR\Delta T = -2R(300 - 400) = +200R$.
37. **c:** $T \propto v_{\text{rms}}^2 \implies (1.1)^2 = 1.21 \implies +21\%$.
38. **c:** Elastic rebound flips velocity: $\Delta p = 2mv$.
39. **b:** Fixed volume $\implies Z \propto \sqrt{T} \implies \sqrt{\frac{250}{500}} = \frac{1}{\sqrt{2}}$.
40. **c:** Same $T \implies P_f = \frac{P_1 V_1 + P_2 V_2}{V_1 + V_2} = \frac{2(3) + 4(6)}{2 + 4} = \frac{30}{6} = 5\text{ atm}$.
