# Unit 9: Behaviour of Perfect Gas and Kinetic Theory (Class 11 — Sequence 09 of 19)

## Complete List of AMUEEE Topics in Unit 9

- Topic 9.1: Equation of state of perfect gas, work done on compressing a gas.
- Topic 9.2: Kinetic theory of gases—assumptions, concept of pressure. Kinetic interpretation of temperature; rms speed of gas molecules.
- Topic 9.3: Degrees of freedom, law of equipartition of energy (statement only) and application to specific heats of gases; concept of mean free path, Avogadro's number.

---

## Topic 9.1: Equation of State of a Perfect Gas and Work Done on Compressing a Gas

### Full Detailed Explanation

#### Everyday Intuition
When you pump air into a bicycle tyre, you are forcing more gas molecules into a fixed volume, so the pressure shoots up. If you leave that pumped tyre out in the hot afternoon sun, the pressure rises even further because the trapped air gets hotter. All of these everyday behaviours of gases are tied together by a single master formula called the **Ideal Gas Equation**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Ideal Gas Laws (PV = nRT) &amp;amp; Work Done in Compression/Expansion" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u9t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u9t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u9t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u9t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u9t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Ideal Gas Laws (PV = nRT) &amp;amp; Work Done in Compression/Expansion</text>
  <line x1="90" y1="180" x2="310" y2="180" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u9t1)"/>
  <line x1="90" y1="180" x2="90" y2="52" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u9t1)"/>
  <path d="M 120 74 Q 175 130 285 154" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <path d="M 140 62 Q 200 105 285 128" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="292" y="128" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">T₂ &gt; T₁</text>
  <text x="292" y="156" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">T₁</text>
  <text x="316" y="184" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">V</text>
  <text x="80" y="58" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="end" fill="currentColor">P</text>
  <text x="195" y="204" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">W = ∫ P dV (Area under P-V)</text>
  <rect x="355" y="58" width="250" height="145" rx="8" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="480" y="82" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">PV = nRT = Nk_B T</text>
  <text x="480" y="106" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#2563EB">Boyle (T const): PV = const</text>
  <text x="480" y="128" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#0F9D58">Charles (P const): V/T = const</text>
  <text x="480" y="150" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#DC2626">Gay-Lussac (V const): P/T = const</text>
  <text x="480" y="176" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Isobaric: W = P(V₂−V₁) = nRΔT</text>
</svg>

1. **Gas Laws (Building Blocks):**
   - **Boyle's Law** (Constant $T$): $P V = \text{constant} \implies P \propto \frac{1}{V}$.
   - **Charles's Law** (Constant $P$): $\frac{V}{T} = \text{constant} \implies V \propto T$.
   - **Gay-Lussac's Law** (Constant $V$): $\frac{P}{T} = \text{constant} \implies P \propto T$.
2. **Equation of State of a Perfect (Ideal) Gas:**
   - Combining all three laws for $n$ moles of gas:
$$P V = n R T$$
   - In terms of **mass ($m$)** and **molar mass ($M$)** (where $n = \frac{m}{M}$):
$$P V = \frac{m}{M} R T \implies P = \frac{\rho R T}{M}$$
     where $\rho = \frac{m}{V}$ is the density of the gas.
   - In terms of **number of molecules ($N$)** and **Boltzmann constant ($k_B = \frac{R}{N_A}$)**:
$$P V = N k_B T \implies P = n_v k_B T$$
     where $n_v = \frac{N}{V}$ is the number density (molecules per unit volume).
3. **Real Gas vs. Ideal Gas Behaviour:**
   - An ideal gas obeys $\frac{PV}{nRT} = 1$ at all pressures and temperatures.
   - A **real gas** approaches ideal gas behaviour at **low pressure** and **high temperature** (when molecules are far apart and move fast, making intermolecular forces and molecular volume negligible).
4. **Work Done on Compressing a Gas:**
   - When a gas is compressed from $V_1$ to $V_2$ ($V_2 < V_1$), work done **by** the gas is negative, so work done **on** the gas is positive:
$$W_{\text{on}} = -\int_{V_1}^{V_2} P\,dV = \int_{V_2}^{V_1} P\,dV$$
   - **Isobaric compression:** $W_{\text{on}} = P(V_1 - V_2)$.
   - **Isothermal compression:** $W_{\text{on}} = n R T \ln\left(\frac{V_1}{V_2}\right)$.
   - **Adiabatic compression:** $W_{\text{on}} = \frac{P_2 V_2 - P_1 V_1}{\gamma - 1} = \frac{n R (T_2 - T_1)}{\gamma - 1}$.

#### Formulas, Symbols & SI Units
- Ideal gas equation: $P V = n R T = N k_B T$
- Density form: $P = \frac{\rho R T}{M}$
- Open vessel heating ($P, V$ constant): $n_1 T_1 = n_2 T_2$
- $P$: Pressure, SI unit is pascal ($\text{Pa} = \text{N/m}^{2}$).
- $V$: Volume, SI unit is $\text{m}^{3}$.
- $n$: Number of moles, SI unit is $\text{mol}$.
- $R$: Universal gas constant, $8.314\text{ J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$.
- $k_B$: Boltzmann constant, $1.38 \times 10^{-23}\text{ J}\cdot\text{K}^{-1}$.
- $T$: Absolute temperature, SI unit is kelvin ($\text{K}$).

#### Common Mistakes & Traps
- **Trap 1:** Using Celsius ($^{\circ}\text{C}$) in $P V = n R T$ or $n_1 T_1 = n_2 T_2$! **Correction:** ALWAYS add $273$ to convert Celsius to **Kelvin** before doing any gas law calculation.
- **Trap 2:** Confusing molar mass $M$ in **grams/mol** with **kg/mol**. In SI formulas like $P = \frac{\rho R T}{M}$, convert $M$ to $\text{kg/mol}$ (multiply g/mol by $10^{-3}$).

#### AMUEEE Speed Shortcuts
- **Open-Mouth Vessel Heating Shortcut:** Since $P$ and $V$ are constant, $n T = \text{constant}$. If fraction $f$ of the air escapes, remaining fraction is $(1 - f)$, so:
$$T_2 = \frac{T_1}{1 - f}$$
  (Example: If $1/4$ escapes, $1 - f = 3/4 \implies T_2 = \frac{4}{3} T_1$!)

---

### Solved Examples (Topic 9.1)

#### Example 1 (Basic Foundation)
**Question:** A gas occupies $4\text{ L}$ at $27^{\circ}\text{C}$ and $1\text{ atm}$. What will be its volume at $327^{\circ}\text{C}$ and $2\text{ atm}$?
**Solution:**
- Step 1: $T_1 = 27 + 273 = 300\text{ K}$, $T_2 = 327 + 273 = 600\text{ K}$.
- Step 2: $\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2} \implies \frac{1 \times 4}{300} = \frac{2 \times V_2}{600} \implies V_2 = 4\text{ L}$.

#### Example 2 (Application)
**Question:** Two vessels of equal volume contain two gases A and B at the same temperature. If the pressure of A is twice that of B and molar mass of A is half that of B, find the ratio of their densities $\rho_A / \rho_B$.
**Solution:**
- Step 1: From $P = \frac{\rho R T}{M}$, $\rho = \frac{P M}{R T} \propto P M$ (at constant $T$).
- Step 2: $\frac{\rho_A}{\rho_B} = \left(\frac{P_A}{P_B}\right)\left(\frac{M_A}{M_B}\right) = (2)\left(\frac{1}{2}\right) = 1 : 1$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** An open vessel contains air at $27^{\circ}\text{C}$. To what temperature must it be heated so that one-third of the air escapes?
**Solution:**
- Step 1: $T_1 = 27 + 273 = 300\text{ K}$, fraction escaped $f = 1/3$, so $1 - f = 2/3$.
- Step 2: $T_2 = \frac{300}{2/3} = 450\text{ K} = 177^{\circ}\text{C}$.

#### Example 4 (Application)
**Question:** A cylinder fitted with a frictionless movable piston contains $2\text{ mol}$ of an ideal gas at $27^{\circ}\text{C}$ and $1\text{ atm}$. The gas is compressed isothermally to one-fourth of its initial volume. Calculate the work done on the gas (in $\text{kJ}$). Take $R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$ and $\ln 2 = 0.693$.
**Solution:**
- Step 1: Convert temperature to Kelvin: $T = 27 + 273 = 300\text{ K}$.
- Step 2: Volume ratio: $\frac{V_f}{V_i} = \frac{1}{4}$.
- Step 3: Work done *by* the gas in an isothermal process:
  $$W_{\text{by}} = nRT \ln\!\left(\frac{V_f}{V_i}\right) = 2 \times 8.314 \times 300 \times \ln\!\left(\frac{1}{4}\right)$$
- Step 4: Since $\ln(1/4) = -2\ln 2 = -1.386$:
  $$W_{\text{by}} = 4988.4 \times (-1.386) \approx -6914\text{ J} = -6.91\text{ kJ}$$
- Step 5: Therefore, work done **on** the gas is $W_{\text{on}} = -W_{\text{by}} \approx +6.91\text{ kJ}$.
- **Answer:** $6.91\text{ kJ}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A closed bulb of volume $V$ and a second bulb of volume $2V$ are connected by a narrow tube of negligible volume. Initially both contain an ideal gas at pressure $P_0$ and temperature $T_0$. The bulb of volume $V$ is then heated to $2T_0$ while the bulb of volume $2V$ is cooled to $\frac{T_0}{2}$. Find the new common equilibrium pressure $P$ in terms of $P_0$.
**Solution:**
- Step 1: Initial total number of moles (conserved, since the system is closed):
  $$n_{\text{total}} = \frac{P_0 V}{RT_0} + \frac{P_0 (2V)}{RT_0} = \frac{3P_0 V}{RT_0}$$
- Step 2: Final total number of moles at common pressure $P$:
  $$n_{\text{total}} = \frac{PV}{R(2T_0)} + \frac{P(2V)}{R(T_0/2)} = \frac{PV}{RT_0}\left(\frac{1}{2} + 4\right) = \frac{9PV}{2RT_0}$$
- Step 3: Equating initial and final moles:
  $$\frac{9PV}{2RT_0} = \frac{3P_0 V}{RT_0} \implies P = \frac{2}{3}P_0$$
- **Answer:** $\frac{2}{3}P_0$.

---

### "Try These" Questions (Topic 9.1)
1. **[AMUEEE 2017]** Two non-reactive monatomic ideal gases have their atomic masses in the ratio $2 : 3$. The ratio of their partial pressures, when enclosed in a vessel kept at a constant temperature, is $4 : 3$. The ratio of their densities is:
   a) $1 : 4$
   b) $1 : 2$
   c) $6 : 9$
   d) $8 : 9$

2. **[AMUEEE 2018]** On a graph of $\frac{PV}{nRT}$ vs. Pressure $P$: Curve I is a horizontal straight line at $1$, while Curves II, III, and IV dip below $1$ at moderate pressure and rise above $1$ at high pressure (with Curve II closest to I, then III, then IV farthest below I) at temperatures $T_2, T_3, T_4$ respectively. Which statements are correct?
   (i) Curve I represents ideal gas behaviour.
   (ii) Curves II, III, IV represent ideal gas behaviour.
   (iii) Curves II, III, IV represent real gas behaviour.
   (iv) $T_2 > T_3 > T_4$
   (v) $T_2 < T_3 < T_4$
   a) (i), (ii), (iv)
   b) (i), (iii), (iv)
   c) (i), (iii), (v)
   d) (i), (ii), (v)

<svg viewBox="0 0 640 205" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2018: Z = PV/(nRT) vs Pressure P" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u9q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u9q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u9q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u9q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u9q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="197" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2018: Z = PV/(nRT) vs Pressure P</text>
  <line x1="95" y1="176" x2="555" y2="176" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u9q18)"/>
  <line x1="95" y1="176" x2="95" y2="44" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u9q18)"/>
  <text x="562" y="180" font-family="system-ui,sans-serif" font-size="11" fill="currentColor">P</text>
  <text x="84" y="54" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="end" fill="currentColor">PV/nRT</text>
  <line x1="95" y1="112" x2="530" y2="112" stroke="currentColor" stroke-width="2" stroke-dasharray="5,4"/>
  <text x="86" y="116" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="end" fill="currentColor">1</text>
  <text x="536" y="116" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">I (Ideal)</text>
  <path d="M 95 112 Q 210 132 510 74" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <text x="515" y="76" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">II (T₂)</text>
  <path d="M 95 112 Q 230 156 510 92" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="515" y="96" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">III (T₃)</text>
  <path d="M 95 112 Q 250 182 510 128" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="515" y="132" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">IV (T₄)</text>
  <text x="320" y="196" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Real gas behaves closest to ideal at high T &amp; low P (T₂ &gt; T₃ &gt; T₄)</text>
</svg>


3. **[AMUEEE 2022]** Air is filled at $60^{\circ}\text{C}$ in a vessel of open mouth. The vessel is heated to a temperature $T$ so that $1/4^{\text{th}}$ part of air escapes. Assuming the volume of the vessel remains constant, the value of $T$ is:
   a) $80^{\circ}\text{C}$
   b) $444^{\circ}\text{C}$
   c) $333^{\circ}\text{C}$
   d) $171^{\circ}\text{C}$

4. **[AMUEEE 2024]** For an ideal gas, the instantaneous change in pressure $p$ with volume $v$ is given by the equation $\frac{dp}{dv} = -a p$. If $p = p_0$ at $v = 0$ is the given boundary condition, then the maximum temperature one mole of gas can attain is:
   a) $\frac{p_0}{a e R}$
   b) $\frac{a p_0}{e R}$
   c) Infinity
   d) $0^{\circ}\text{C}$

5. **[Practice Question]** A real gas behaves most like an ideal gas at:
   a) High pressure and low temperature
   b) Low pressure and high temperature
   c) High pressure and high temperature
   d) Low pressure and low temperature

6. **[Practice Question]** The work done in compressing $1\text{ mole}$ of an ideal gas isothermally at $300\text{ K}$ from volume $2V$ to $V$ is ($R = 8.3\text{ J/mol}\cdot\text{K}$, $\ln 2 \approx 0.693$):
   a) $1725\text{ J}$
   b) $862\text{ J}$
   c) $3450\text{ J}$
   d) $0\text{ J}$

7. **[Practice Question]** The value of the Boltzmann constant $k_B$ is:
   a) $8.314\text{ J/K}$
   b) $1.38 \times 10^{-23}\text{ J/K}$
   c) $6.022 \times 10^{23}\text{ J/K}$
   d) $6.67 \times 10^{-11}\text{ J/K}$

8. **[AMUEEE Pattern Practice]** An ideal gas of volume $V$ at pressure $P$ and temperature $T$ undergoes a process obeying $P = \alpha V^{2}$, where $\alpha$ is a positive constant. The work done by the gas when its volume increases from $V_0$ to $2V_0$ is:
   a) $\frac{7}{3}\alpha V_0^{3}$
   b) $\frac{8}{3}\alpha V_0^{3}$
   c) $3\alpha V_0^{3}$
   d) $\frac{7}{2}\alpha V_0^{3}$

9. **[Practice Question]** A fixed mass of an ideal gas expands from $2\text{ L}$ to $6\text{ L}$ at a constant pressure of $2 \times 10^{5}\text{ Pa}$. The work done by the gas is:
   a) $400\text{ J}$
   b) $800\text{ J}$
   c) $1200\text{ J}$
   d) $1600\text{ J}$

10. **[Practice Question]** On a $V$-$T$ graph (with $T$ in Kelvin), an isobaric process for a fixed amount of ideal gas is represented by:
   a) A straight line passing through the origin
   b) A rectangular hyperbola
   c) A parabola opening upward
   d) A horizontal line parallel to the $T$-axis

11. **[Practice Question]** An air bubble of volume $1\text{ cm}^{3}$ rises from the bottom of a lake at depth $40\text{ m}$ to the surface at constant temperature. Taking atmospheric pressure equal to $10\text{ m}$ of water column, its volume just below the surface is:
   a) $2\text{ cm}^{3}$
   b) $4\text{ cm}^{3}$
   c) $5\text{ cm}^{3}$
   d) $6\text{ cm}^{3}$

12. **[Practice Question]** Which of the following is the correct equation of state for $n$ moles of a real gas (van der Waals equation)?
   a) $\left(P + \frac{an^{2}}{V^{2}}\right)(V - nb) = nRT$
   b) $\left(P - \frac{an^{2}}{V^{2}}\right)(V + nb) = nRT$
   c) $\left(P + \frac{a}{V^{2}}\right)(V - b) = nRT$
   d) $P(V - nb) = nRT$

13. **[Practice Question]** A gas obeys Boyle's law at constant temperature. If a graph is plotted between $PV$ (on the y-axis) and $P$ (on the x-axis), the curve is:
   a) A straight line parallel to the $P$-axis
   b) A straight line passing through the origin
   c) A hyperbola
   d) A circle

14. **[Practice Question]** Two gases of molar masses $M_1$ and $M_2$ have equal masses in two identical rigid vessels at the same temperature. The ratio of their pressures $P_1 : P_2$ is:
   a) $M_1 : M_2$
   b) $M_2 : M_1$
   c) $\sqrt{M_1} : \sqrt{M_2}$
   d) $1 : 1$

15. **[Practice Question]** The density of an ideal gas of molar mass $M$ at pressure $P$ and absolute temperature $T$ is given by:
   a) $\frac{PM}{RT}$
   b) $\frac{RT}{PM}$
   c) $\frac{PT}{RM}$
   d) $\frac{RM}{PT}$

#### Answer Key (Topic 9.1)
1. d
2. b
3. d
4. a
5. b
6. a
7. b
8. a
9. b
10. a
11. c
12. a
13. a
14. b
15. a

#### Step-by-Step Solutions (Topic 9.1)
1. **d:** $\rho = \frac{P M}{R T} \propto P M$. Thus $\frac{\rho_1}{\rho_2} = \frac{4}{3} \times \frac{2}{3} = \frac{8}{9}$.
2. **b:** Curve I ($\frac{PV}{nRT} = 1$) is an ideal gas. Curves II, III, IV are real gases. Higher temperature makes a real gas closer to ideal (closer to Curve I), so $T_2 > T_3 > T_4$. Hence (i), (iii), (iv).
3. **d:** $T_1 = 60 + 273 = 333\text{ K}$. Since $1/4$ escapes, $3/4$ remains: $T_2 = \frac{T_1}{3/4} = \frac{4}{3}(333) = 444\text{ K} = 444 - 273 = 171^{\circ}\text{C}$.
4. **a:** Integrating $\frac{dp}{p} = -a\,dv$ gives $p = p_0 e^{-av}$. For 1 mole, $T = \frac{pv}{R} = \frac{p_0}{R} v e^{-av}$. Setting $\frac{dT}{dv} = 0 \implies e^{-av}(1 - av) = 0 \implies v = \frac{1}{a}$. Thus $T_{\max} = \frac{p_0}{R}\left(\frac{1}{a}\right)e^{-1} = \frac{p_0}{a e R}$.
5. **b:** Low pressure and high temperature minimize intermolecular forces and molecular size effects.
6. **a:** $W_{\text{on}} = n R T \ln\left(\frac{V_1}{V_2}\right) = 1 \times 8.3 \times 300 \times \ln 2 = 2490 \times 0.693 \approx 1725\text{ J}$.
7. **b:** $k_B = \frac{R}{N_A} = \frac{8.314}{6.022 \times 10^{23}} = 1.38 \times 10^{-23}\text{ J/K}$.
8. **a:** Work done $W = \int_{V_0}^{2V_0} P\,dV = \int_{V_0}^{2V_0} \alpha V^{2}\,dV = \alpha\left[\frac{V^{3}}{3}\right]_{V_0}^{2V_0} = \frac{\alpha(8V_0^{3} - V_0^{3})}{3} = \frac{7}{3}\alpha V_0^{3}$.
9. **b:** Isobaric work $W = P\Delta V = (2 \times 10^{5})(6 - 2) \times 10^{-3} = 2 \times 10^{5} \times 4 \times 10^{-3} = 800\text{ J}$.
10. **a:** From Charles's law, $V = \left(\frac{nR}{P}\right)T$. At constant $P$ and $n$, $V \propto T$, which is a straight line passing through the origin $(0,0)$.
11. **c:** Bottom pressure $P_1 = P_0 + 4P_0 = 5P_0$; surface pressure $P_2 = P_0$. By Boyle's law, $P_1 V_1 = P_2 V_2 \implies V_2 = 5 \times 1 = 5\text{ cm}^{3}$.
12. **a:** For $n$ moles, the pressure correction for intermolecular attraction is $+\frac{an^{2}}{V^{2}}$ and the excluded volume correction is $-nb$, giving $\left(P + \frac{an^{2}}{V^{2}}\right)(V - nb) = nRT$.
13. **a:** For an ideal gas at constant $T$ and $n$, $PV = nRT = \text{constant}$, independent of $P$, so the graph of $PV$ vs $P$ is a horizontal straight line parallel to the $P$-axis.
14. **b:** $P = \frac{nRT}{V} = \frac{m}{M}\frac{RT}{V}$. With equal $m, V, T$, $P \propto \frac{1}{M}$, so $\frac{P_1}{P_2} = \frac{M_2}{M_1}$.
15. **a:** From $PV = \frac{m}{M}RT$, rearranging yields $\rho = \frac{m}{V} = \frac{PM}{RT}$.

---

## Topic 9.2: Kinetic Theory of Gases—Assumptions, Concept of Pressure, Kinetic Interpretation of Temperature, and RMS Speed

### Full Detailed Explanation

#### Everyday Intuition
Imagine millions of tiny, super-fast ping-pong balls bouncing wildly inside a closed room. Every time a ball slams into a wall and bounces back, it gives the wall a tiny push. Millions of such pushes every second create a steady outward **Pressure**! And if you heat the room, the balls fly faster and slam harder—that is **Temperature**: a direct measure of the average kinetic energy of the molecules!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Kinetic Theory: Molecular Pressure &amp;amp; Speed Hierarchy (v_rms &amp;gt; v_avg &amp;gt; v_mp)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u9t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u9t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u9t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u9t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u9t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="222" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Kinetic Theory: Molecular Pressure &amp;amp; Speed Hierarchy (v_rms &amp;gt; v_avg &amp;gt; v_mp)</text>
  <!-- Box with bouncing gas molecules -->
  <rect x="52" y="64" width="160" height="130" rx="6" fill="#2563EB" fill-opacity="0.06" stroke="currentColor" stroke-width="2"/>
  <circle cx="90" cy="96" r="5" fill="#2563EB"/><line x1="95" y1="96" x2="122" y2="82" stroke="#2563EB" stroke-width="1.6" marker-end="url(#ab-u9t2)"/>
  <circle cx="176" cy="128" r="5" fill="#DC2626"/><line x1="181" y1="128" x2="210" y2="128" stroke="#DC2626" stroke-width="1.8" marker-end="url(#ar-u9t2)"/>
  <circle cx="115" cy="162" r="5" fill="#B8860B"/><line x1="120" y1="162" x2="146" y2="176" stroke="#B8860B" stroke-width="1.6" marker-end="url(#ag-u9t2)"/>
  <text x="132" y="212" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">P = ⅓ ρ v_rms² · KE = ³/₂ k_B T</text>
  <!-- Maxwell speed distribution -->
  <line x1="275" y1="182" x2="600" y2="182" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u9t2)"/>
  <line x1="275" y1="182" x2="275" y2="52" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u9t2)"/>
  <path d="M 275 182 Q 335 45 405 110 Q 470 168 585 180" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="2.5"/>
  <line x1="358" y1="86" x2="358" y2="182" stroke="#0F9D58" stroke-dasharray="4,3" stroke-width="1.6"/>
  <line x1="395" y1="103" x2="395" y2="182" stroke="#B8860B" stroke-dasharray="4,3" stroke-width="1.6"/>
  <line x1="428" y1="128" x2="428" y2="182" stroke="#DC2626" stroke-dasharray="4,3" stroke-width="1.6"/>
  <text x="358" y="198" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">v_mp</text>
  <text x="395" y="198" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#B8860B">v_avg</text>
  <text x="428" y="198" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">v_rms</text>
  <text x="465" y="82" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">v_rms = √(3RT/M)</text>
  <text x="465" y="100" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">Ratio √2 : √(8/π) : √3</text>
  <text x="465" y="116" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">≈ 1.41 : 1.60 : 1.73</text>
</svg>

1. **Key Assumptions of Kinetic Theory of Gases (KTG):**
   - A gas consists of a huge number of tiny, identical, rigid, spherical molecules in constant random motion.
   - The volume of the molecules themselves is negligible compared to the container volume.
   - There are **no intermolecular attractive or repulsive forces** except during collisions.
   - All collisions (molecule-molecule and molecule-wall) are **perfectly elastic** and instantaneous.
   - Between two successive collisions, a gas molecule travels in a **straight line** at constant speed.
2. **Pressure Exerted by an Ideal Gas:**
   - Derived from momentum transfer to the walls:
$$P = \frac{1}{3} \frac{m N}{V} v_{\text{rms}}^{2} = \frac{1}{3} \rho v_{\text{rms}}^{2}$$
   - Since translational kinetic energy per unit volume (energy density) is $E = \frac{1}{2}\rho v_{\text{rms}}^{2}$:
$$P = \frac{2}{3} E \implies E = \frac{u}{V} = \frac{3}{2} P$$
3. **Kinetic Interpretation of Temperature:**
   - Average translational kinetic energy of **one gas molecule**:
$$K_{\text{avg}} = \frac{3}{2} k_B T$$
   - Average translational kinetic energy of **one mole** of gas:
$$K_{\text{mole}} = \frac{3}{2} R T$$
   - **GOLDEN RULE:** At the **same temperature**, ALL ideal gases (whether light $H_2$ or heavy $O_2$, regardless of volume or pressure) have the **EXACT SAME average translational kinetic energy per molecule**!
4. **Root Mean Square (RMS) Speed ($v_{\text{rms}}$):**
   - From $\frac{1}{2} m v_{\text{rms}}^{2} = \frac{3}{2} k_B T$:
$$v_{\text{rms}} = \sqrt{\frac{3 R T}{M}} = \sqrt{\frac{3 k_B T}{m}} = \sqrt{\frac{3 P}{\rho}}$$
   - Notice: At constant temperature, $v_{\text{rms}}$ is **independent of pressure**!

#### Formulas, Symbols & SI Units
- Pressure of ideal gas: $P = \frac{1}{3}\rho v_{\text{rms}}^{2} = \frac{2}{3} E$
- Average translational KE per molecule: $K_{\text{avg}} = \frac{3}{2} k_B T$
- RMS speed: $v_{\text{rms}} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3P}{\rho}}$
- $v_{\text{rms}}$: Root mean square speed, SI unit is $\text{m/s}$.
- $M$: Molar mass, SI unit is $\text{kg/mol}$.
- $m$: Mass of one molecule, SI unit is $\text{kg}$.
- $E$: Translational kinetic energy per unit volume, SI unit is $\text{J/m}^{3}$.

#### Common Mistakes & Traps
- **Trap 1:** Thinking that increasing pressure at constant temperature increases $v_{\text{rms}}$ because $v_{\text{rms}} = \sqrt{3P/\rho}$. **Correction:** At constant $T$, increasing $P$ also increases density $\rho$ by the exact same factor, so $P/\rho = RT/M$ stays **constant**!
- **Trap 2:** Forgetting to convert molar mass $M$ from $\text{g/mol}$ to $\text{kg/mol}$ when calculating $v_{\text{rms}} = \sqrt{3RT/M}$.

#### AMUEEE Speed Shortcuts
- **Small Percentage Change in $v_{\text{rms}}$:** Since $v_{\text{rms}} \propto T^{1/2}$:
$$\frac{\Delta v_{\text{rms}}}{v_{\text{rms}}}\% = \frac{1}{2}\left(\frac{\Delta T}{T}\%\right)$$
  (Example: At $T = 300\text{ K}$, raising $T$ by $6\text{ K}$ is a $2\%$ rise in $T$, so $v_{\text{rms}}$ increases by $\frac{1}{2}(2\%) = 1\%$!)
- **Two-Gas RMS Ratio at Same $T$:** $\frac{v_1}{v_2} = \sqrt{\frac{M_2}{M_1}}$.

---

### Solved Examples (Topic 9.2)

#### Example 1 (Basic Foundation)
**Question:** Find the ratio of rms speeds of hydrogen ($M = 2\text{ g/mol}$) and oxygen ($M = 32\text{ g/mol}$) molecules at the same temperature.
**Solution:**
- Step 1: $\frac{v_{H_2}}{v_{O_2}} = \sqrt{\frac{M_{O_2}}{M_{H_2}}} = \sqrt{\frac{32}{2}} = \sqrt{16} = 4 : 1$.

#### Example 2 (Application)
**Question:** At what temperature will the rms speed of a gas be double its value at $27^{\circ}\text{C}$?
**Solution:**
- Step 1: $T_1 = 27 + 273 = 300\text{ K}$. Since $v_{\text{rms}} \propto \sqrt{T}$, doubling $v_{\text{rms}}$ requires $T_2 = 4 T_1 = 4 \times 300 = 1200\text{ K} = 927^{\circ}\text{C}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Calculate the average translational kinetic energy of a gas molecule at $27^{\circ}\text{C}$ ($k_B = 1.38 \times 10^{-23}\text{ J/K}$).
**Solution:**
- Step 1: $T = 27 + 273 = 300\text{ K}$.
- Step 2: $K_{\text{avg}} = \frac{3}{2} k_B T = 1.5 \times 1.38 \times 10^{-23} \times 300 = 6.21 \times 10^{-21}\text{ J}$.

#### Example 4 (Application)
**Question:** A gas consists of $5$ molecules having speeds $2, 3, 4, 5,$ and $6\text{ m/s}$. Find (a) the average speed $v_{\text{avg}}$ and (b) the rms speed $v_{\text{rms}}$ of this collection.
**Solution:**
- Step 1: Average speed:
  $$v_{\text{avg}} = \frac{2 + 3 + 4 + 5 + 6}{5} = \frac{20}{5} = 4\text{ m/s}$$
- Step 2: Mean square speed:
  $$\overline{v^{2}} = \frac{2^{2} + 3^{2} + 4^{2} + 5^{2} + 6^{2}}{5} = \frac{4 + 9 + 16 + 25 + 36}{5} = \frac{90}{5} = 18\text{ m}^{2}/\text{s}^{2}$$
- Step 3: RMS speed:
  $$v_{\text{rms}} = \sqrt{18} = 3\sqrt{2} \approx 4.24\text{ m/s}$$
- Notice $v_{\text{rms}} > v_{\text{avg}}$, as always holds for any non-uniform speed distribution!
- **Answer:** $v_{\text{avg}} = 4\text{ m/s}$ and $v_{\text{rms}} = 3\sqrt{2}\text{ m/s}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** At what temperature will the rms speed of oxygen molecules ($\text{O}_2$, $M = 32\text{ g/mol}$) be equal to the rms speed of hydrogen molecules ($\text{H}_2$, $M = 2\text{ g/mol}$) at $27^{\circ}\text{C}$?
**Solution:**
- Step 1: Convert hydrogen temperature to Kelvin: $T_{\text{H}_2} = 27 + 273 = 300\text{ K}$.
- Step 2: Equate rms speeds using $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$:
  $$\sqrt{\frac{3RT_{\text{O}_2}}{M_{\text{O}_2}}} = \sqrt{\frac{3RT_{\text{H}_2}}{M_{\text{H}_2}}}$$
- Step 3: Square both sides and cancel $3R$:
  $$\frac{T_{\text{O}_2}}{32} = \frac{300}{2} = 150 \implies T_{\text{O}_2} = 4800\text{ K}$$
- Step 4: Convert to Celsius: $t_{\text{O}_2} = 4800 - 273 = 4527^{\circ}\text{C}$.
- **Answer:** $4800\text{ K}$ ($4527^{\circ}\text{C}$).

---

### "Try These" Questions (Topic 9.2)
1. **[AMUEEE 2015]** The energy density $\frac{u}{V}$ of an ideal gas is related to its pressure $p$ as:
   a) $\frac{u}{V} = 3p$
   b) $\frac{u}{V} = \frac{3}{2}p$
   c) $\frac{u}{V} = \frac{1}{3}p$
   d) $\frac{u}{V} = \frac{2}{3}p$

2. **[AMUEEE 2020]** A cubical box with porous walls containing an equal number of $O_2$ and $H_2$ molecules is placed in a larger evacuated chamber. The entire system is maintained at constant temperature $T$. The ratio of $v_{\text{rms}}$ of $O_2$ molecules to that of $H_2$ molecules found in the chamber outside the box is:
   a) $\frac{1}{2\sqrt{2}}$
   b) $\frac{1}{4}$
   c) $\frac{1}{\sqrt{2}}$
   d) $\sqrt{2}$

3. **[AMUEEE 2022]** Two gases having volumes $1\text{ L}$ and $2\text{ L}$ are at the same temperature. The ratio of the average kinetic energy of the molecules in the two gases is:
   a) $1 : 1$
   b) $1 : 2$
   c) $2 : 1$
   d) $3 : 2$

4. **[AMUEEE 2025]** Temperature of an ideal gas, initially at $27^{\circ}\text{C}$, is raised by $6^{\circ}\text{C}$. The R.M.S. velocity of the gas molecules will:
   a) Increase by nearly $2\%$
   b) Decrease by nearly $2\%$
   c) Increase by nearly $1\%$
   d) Decrease by nearly $1\%$

5. **[Practice Question]** According to the kinetic theory of gases, between two successive collisions a gas molecule travels:
   a) In a circular path
   b) In a wavy path
   c) In a straight line path
   d) With an accelerated velocity

6. **[Practice Question]** If the pressure of an ideal gas is doubled at constant temperature, its rms speed becomes:
   a) Double
   b) Half
   c) $\sqrt{2}$ times
   d) Unchanged

7. **[Practice Question]** The rms speed of gas molecules at absolute zero ($0\text{ K}$) theoretically becomes:
   a) Infinite
   b) Zero
   c) $330\text{ m/s}$
   d) $1\text{ m/s}$

8. **[AMUEEE Pattern Practice]** A flask contains a mixture of helium ($\text{He}$, $M = 4\text{ g/mol}$) and argon ($\text{Ar}$, $M = 40\text{ g/mol}$) in thermal equilibrium. The ratio of the rms speed of helium atoms to that of argon atoms is:
   a) $1 : \sqrt{10}$
   b) $\sqrt{10} : 1$
   c) $10 : 1$
   d) $1 : 10$

9. **[Practice Question]** For an ideal gas of pressure $P$ and density $\rho$, the rms speed of its molecules is:
   a) $\sqrt{\frac{P}{\rho}}$
   b) $\sqrt{\frac{2P}{\rho}}$
   c) $\sqrt{\frac{3P}{\rho}}$
   d) $\frac{3P}{\rho}$

10. **[Practice Question]** The ratio of most probable speed $v_{\text{mp}}$, average speed $v_{\text{avg}}$, and rms speed $v_{\text{rms}}$ of gas molecules at temperature $T$ is:
   a) $\sqrt{2} : \sqrt{\frac{8}{\pi}} : \sqrt{3}$
   b) $\sqrt{3} : \sqrt{\frac{8}{\pi}} : \sqrt{2}$
   c) $1 : 2 : 3$
   d) $\sqrt{\frac{8}{\pi}} : \sqrt{2} : \sqrt{3}$

11. **[Practice Question]** Three gas molecules have speeds $1\text{ m/s}$, $2\text{ m/s}$, and $3\text{ m/s}$. Their rms speed is:
   a) $2\text{ m/s}$
   b) $\sqrt{\frac{14}{3}}\text{ m/s}$
   c) $\sqrt{6}\text{ m/s}$
   d) $\frac{14}{3}\text{ m/s}$

12. **[Practice Question]** The average translational kinetic energy of $1\text{ mole}$ of any ideal gas at absolute temperature $T$ is:
   a) $\frac{1}{2}RT$
   b) $RT$
   c) $\frac{3}{2}RT$
   d) $\frac{5}{2}RT$

13. **[Practice Question]** Which of the following is NOT an assumption of the elementary kinetic theory of ideal gases?
   a) Collisions between molecules are perfectly elastic
   b) Volume occupied by the molecules is negligible compared to container volume
   c) There are strong attractive forces between molecules at all distances
   d) Molecules are in continuous random straight-line motion between collisions

14. **[Practice Question]** If a sealed rigid container of ideal gas is heated so that the rms speed of molecules triples, the pressure of the gas becomes:
   a) $3$ times
   b) $6$ times
   c) $9$ times
   d) $\sqrt{3}$ times

15. **[Practice Question]** At the same temperature, the average translational kinetic energy of a nitrogen molecule ($\text{N}_2$) compared to a helium atom ($\text{He}$) is:
   a) $7$ times greater
   b) Equal ($1 : 1$)
   c) $\frac{1}{7}$ times
   d) $\sqrt{7}$ times greater

#### Answer Key (Topic 9.2)
1. b
2. b
3. a
4. c
5. c
6. d
7. b
8. b
9. c
10. a
11. b
12. c
13. c
14. c
15. b

#### Step-by-Step Solutions (Topic 9.2)
1. **b:** $P = \frac{2}{3}\left(\frac{u}{V}\right) \implies \frac{u}{V} = \frac{3}{2}P$.
2. **b:** $\frac{(v_{\text{rms}})_{O_2}}{(v_{\text{rms}})_{H_2}} = \sqrt{\frac{M_{H_2}}{M_{O_2}}} = \sqrt{\frac{2}{32}} = \sqrt{\frac{1}{16}} = \frac{1}{4}$.
3. **a:** Average translational KE per molecule is $\frac{3}{2} k_B T$, which depends ONLY on temperature $T$. Since both are at the same temperature, the ratio is $1 : 1$.
4. **c:** $T = 27 + 273 = 300\text{ K}$, $\Delta T = 6\text{ K}$. Percentage rise in $T = \frac{6}{300} \times 100\% = 2\%$. Since $v_{\text{rms}} \propto T^{1/2}$, rise in $v_{\text{rms}} = \frac{1}{2}(2\%) = 1\%$.
5. **c:** With no intermolecular forces between collisions, molecules move in straight lines at constant velocity.
6. **d:** $v_{\text{rms}} = \sqrt{3RT/M}$ depends only on temperature $T$, not on pressure.
7. **b:** At $T = 0\text{ K}$, $v_{\text{rms}} = \sqrt{3R(0)/M} = 0$.
8. **b:** At the same temperature, $v_{\text{rms}} \propto \frac{1}{\sqrt{M}}$. Hence $\frac{v_{\text{He}}}{v_{\text{Ar}}} = \sqrt{\frac{M_{\text{Ar}}}{M_{\text{He}}}} = \sqrt{\frac{40}{4}} = \sqrt{10} : 1$.
9. **c:** From kinetic theory, $P = \frac{1}{3}\rho v_{\text{rms}}^{2} \implies v_{\text{rms}} = \sqrt{\frac{3P}{\rho}}$.
10. **a:** At temperature $T$, $v_{\text{mp}} = \sqrt{\frac{2RT}{M}}$, $v_{\text{avg}} = \sqrt{\frac{8RT}{\pi M}}$, and $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$. Their ratio is $\sqrt{2} : \sqrt{\frac{8}{\pi}} : \sqrt{3} \approx 1 : 1.128 : 1.225$.
11. **b:** $v_{\text{rms}} = \sqrt{\frac{1^{2} + 2^{2} + 3^{2}}{3}} = \sqrt{\frac{1 + 4 + 9}{3}} = \sqrt{\frac{14}{3}}\text{ m/s}$.
12. **c:** Each molecule has average translational KE $\frac{3}{2}k_B T$, so for $N_A$ molecules ($1\text{ mole}$), $K_{\text{trans}} = \frac{3}{2}N_A k_B T = \frac{3}{2}RT$, regardless of atomicity.
13. **c:** Elementary kinetic theory assumes zero intermolecular forces except during the brief instant of elastic collision.
14. **c:** At constant volume and number of molecules, density $\rho$ is constant. Since $P = \frac{1}{3}\rho v_{\text{rms}}^{2}$, tripling $v_{\text{rms}}$ increases $P$ by $3^{2} = 9$ times.
15. **b:** Average translational kinetic energy $\frac{3}{2}k_B T$ depends solely on absolute temperature $T$, not on molecular mass or structure.

---

## Topic 9.3: Degrees of Freedom, Law of Equipartition of Energy, Specific Heats of Gases, Mean Free Path, and Avogadro's Number

### Full Detailed Explanation

#### Everyday Intuition
A single atom (like Helium) can only store kinetic energy by moving along $x, y,$ or $z$—that is **3 ways** to hold energy. A dumbbell-shaped diatomic molecule (like $O_2$ or $N_2$) can move along $x, y, z$ AND also tumble/rotate around 2 perpendicular axes—that is **5 ways** to hold energy! The number of independent ways a molecule can store energy is called its **Degrees of Freedom ($f$)**. Nature is completely fair: it gives the **exact same average energy ($\frac{1}{2}k_B T$)** to every single degree of freedom!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Degrees of Freedom (f), Equipartition &amp;amp; γ = Cₚ/Cᵥ = 1 + 2/f" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u9t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u9t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u9t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u9t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u9t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Degrees of Freedom (f), Equipartition &amp;amp; γ = Cₚ/Cᵥ = 1 + 2/f</text>
  <rect x="42" y="54" width="172" height="106" rx="8" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.6"/>
  <text x="128" y="76" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">Monoatomic (He, Ar)</text>
  <text x="128" y="100" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">f = 3 (3 trans.)</text>
  <text x="128" y="122" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">Cᵥ = ³⁄₂R · Cₚ = ⁵⁄₂R</text>
  <text x="128" y="144" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">γ = 5/3 ≈ 1.67</text>
  <rect x="234" y="54" width="172" height="106" rx="8" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.6"/>
  <text x="320" y="76" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#B8860B">Diatomic (O₂, N₂)</text>
  <text x="320" y="100" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">f = 5 (3T + 2R)</text>
  <text x="320" y="122" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">Cᵥ = ⁵⁄₂R · Cₚ = ⁷⁄₂R</text>
  <text x="320" y="144" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">γ = 7/5 = 1.40</text>
  <rect x="426" y="54" width="172" height="106" rx="8" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="512" y="76" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">Polyatomic (non-lin)</text>
  <text x="512" y="100" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">f = 6 (3T + 3R)</text>
  <text x="512" y="122" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">Cᵥ = 3R · Cₚ = 4R</text>
  <text x="512" y="144" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">γ = 4/3 ≈ 1.33</text>
  <text x="320" y="192" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Energy per DOF = ½k_B T   |   Mean Free Path λ = 1 / (√2 π n d²)</text>
  <text x="320" y="210" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Mayer''s relation: Cₚ − Cᵥ = R   ·   Avogadro N_A = 6.022 × 10²³ mol⁻¹</text>
</svg>

1. **Degrees of Freedom ($f$):**
   - **Monoatomic gas** (He, Ne, Ar): $f = 3$ (3 translational).
   - **Diatomic / Linear gas** ($H_2, O_2, N_2$, rigid at room temp): $f = 5$ (3 translational + 2 rotational). *(At very high temp with vibration: $f = 7$.)*
   - **Non-linear Polyatomic gas** ($H_2O, CH_4, NH_3$): $f = 6$ (3 translational + 3 rotational).
2. **Law of Equipartition of Energy:**
   - For any dynamical system in thermal equilibrium at temperature $T$, the total energy is equally distributed among all degrees of freedom, and the average energy associated with **each degree of freedom per molecule** is:
$$E_{\text{per dof}} = \frac{1}{2} k_B T$$
   - Total internal energy of $1\text{ mole}$: $U = \frac{f}{2} R T$.
3. **Specific Heats of Gases ($C_V, C_P, \gamma$):**
   - Molar specific heat at constant volume: $C_V = \frac{dU}{dT} = \frac{f}{2} R$.
   - Molar specific heat at constant pressure: $C_P = C_V + R = \left(\frac{f}{2} + 1\right) R$.
   - Adiabatic ratio ($\gamma$):
$$\gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f}$$
   - **Standard Values:**
     * Monoatomic ($f=3$): $C_V = \frac{3}{2}R$, $C_P = \frac{5}{2}R$, $\gamma = \frac{5}{3} \approx 1.67$.
     * Diatomic ($f=5$): $C_V = \frac{5}{2}R$, $C_P = \frac{7}{2}R$, $\gamma = \frac{7}{5} = 1.40$.
     * Polyatomic ($f=6$): $C_V = 3R$, $C_P = 4R$, $\gamma = \frac{4}{3} \approx 1.33$.
4. **Mean Free Path ($\lambda$) and Avogadro's Number ($N_A$):**
   - **Mean Free Path ($\lambda$):** The average straight-line distance a gas molecule travels between two successive collisions:
$$\lambda = \frac{1}{\sqrt{2} \pi n d^{2}} = \frac{k_B T}{\sqrt{2} \pi P d^{2}}$$
     where $n$ = number density ($N/V$) and $d$ = molecular diameter.
   - **Avogadro's Number ($N_A$):** Number of molecules in $1\text{ mole}$ of any substance:
$$N_A = 6.022 \times 10^{23}\text{ mol}^{-1}$$

#### Formulas, Symbols & SI Units
- Molar specific heats: $C_V = \frac{f}{2}R$, $C_P = \left(\frac{f}{2} + 1\right)R$, $\gamma = 1 + \frac{2}{f}$
- Mixture of two ideal gases ($n_1, n_2$ moles):
$$C_{V,\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}, \quad \gamma_{\text{mix}} = \frac{n_1 C_{P1} + n_2 C_{P2}}{n_1 C_{V1} + n_2 C_{V2}}$$
- Mean free path: $\lambda = \frac{1}{\sqrt{2}\pi n d^{2}}$
- $f$: Degrees of freedom (dimensionless).
- $\lambda$: Mean free path, SI unit is metre ($\text{m}$).
- $n$: Number density of molecules, SI unit is $\text{m}^{-3}$.
- $d$: Molecular diameter, SI unit is metre ($\text{m}$).

#### Common Mistakes & Traps
- **Trap 1:** Calculating $\gamma_{\text{mix}}$ by taking the simple average $\frac{n_1\gamma_1 + n_2\gamma_2}{n_1 + n_2}$! **Correction:** NEVER average $\gamma$ directly! Always average $C_V$ and $C_P$ separately, then divide: $\gamma_{\text{mix}} = \frac{C_{P,\text{mix}}}{C_{V,\text{mix}}}$.
- **Trap 2:** Forgetting the $\sqrt{2}$ in the denominator of $\lambda = \frac{1}{\sqrt{2}\pi n d^{2}}$.

#### AMUEEE Speed Shortcuts
- **Quick $\gamma_{\text{mix}}$ via $C_V$:** First find $f_1 = \frac{2}{\gamma_1 - 1}$ and $f_2 = \frac{2}{\gamma_2 - 1}$, then $f_{\text{mix}} = \frac{n_1 f_1 + n_2 f_2}{n_1 + n_2}$, and finally:
$$\gamma_{\text{mix}} = 1 + \frac{2}{f_{\text{mix}}}$$
  *(This 10-second trick works for EVERY AMUEEE gas-mixture problem!)*

---

### Solved Examples (Topic 9.3)

#### Example 1 (Basic Foundation)
**Question:** A gas has $\gamma = 1.4$. Find its degrees of freedom $f$ and its $C_V$ in terms of $R$.
**Solution:**
- Step 1: $\gamma = 1 + \frac{2}{f} \implies 1.4 = 1 + \frac{2}{f} \implies \frac{2}{f} = 0.4 \implies f = 5$.
- Step 2: $C_V = \frac{f}{2}R = \frac{5}{2}R$.

#### Example 2 (Application)
**Question:** Find the total thermal energy of $2\text{ moles}$ of a diatomic gas at $300\text{ K}$ ($R = 8.3\text{ J/mol}\cdot\text{K}$).
**Solution:**
- Step 1: $U = \frac{f}{2} n R T = \frac{5}{2}(2)(8.3)(300) = 5 \times 2490 = 12450\text{ J}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** $2\text{ moles}$ of a monoatomic gas ($\gamma = 5/3$) are mixed with $1\text{ mole}$ of a diatomic gas ($\gamma = 7/5$). Find $\gamma$ of the mixture.
**Solution:**
- Step 1: $f_1 = 3, f_2 = 5$. $f_{\text{mix}} = \frac{2(3) + 1(5)}{2 + 1} = \frac{11}{3}$.
- Step 2: $\gamma_{\text{mix}} = 1 + \frac{2}{11/3} = 1 + \frac{6}{11} = \frac{17}{11} \approx 1.55$.

#### Example 4 (Application)
**Question:** Oxygen gas ($\text{O}_2$, rigid diatomic) at $300\text{ K}$ has number density $n = 2.5 \times 10^{25}\text{ m}^{-3}$ and effective molecular diameter $d = 3.0 \times 10^{-10}\text{ m}$. Estimate the mean free path $\lambda$ of oxygen molecules. (Use $\sqrt{2} = 1.414$, $\pi = 3.14$.)
**Solution:**
- Step 1: Write the mean free path formula:
  $$\lambda = \frac{1}{\sqrt{2}\pi n d^{2}}$$
- Step 2: Compute $d^{2} = (3.0 \times 10^{-10})^{2} = 9.0 \times 10^{-20}\text{ m}^{2}$.
- Step 3: Compute the denominator:
  $$\sqrt{2}\pi n d^{2} = 1.414 \times 3.14 \times (2.5 \times 10^{25}) \times (9.0 \times 10^{-20})$$
  $$= 4.44 \times 2.25 \times 10^{6} \approx 9.99 \times 10^{6}\text{ m}^{-1} \approx 1.0 \times 10^{7}\text{ m}^{-1}$$
- Step 4: Invert to get $\lambda$:
  $$\lambda \approx \frac{1}{1.0 \times 10^{7}} = 1.0 \times 10^{-7}\text{ m} = 100\text{ nm}$$
- **Answer:** $\approx 1.0 \times 10^{-7}\text{ m}$ ($100\text{ nm}$).

#### Example 5 (AMUEEE Entrance Level)
**Question:** A non-linear polyatomic gas molecule has $3$ translational and $3$ rotational degrees of freedom (neglecting vibration). If $400\text{ J}$ of heat is supplied to this gas at constant pressure, find (a) the increase in internal energy $\Delta U$ and (b) the work done $W$ by the gas.
**Solution:**
- Step 1: Total degrees of freedom $f = 3 + 3 = 6$.
- Step 2: Molar specific heats:
  $$C_V = \frac{f}{2}R = 3R, \qquad C_P = C_V + R = 4R, \qquad \gamma = \frac{C_P}{C_V} = \frac{4}{3}$$
- Step 3: Fraction of heat going into internal energy at constant pressure:
  $$\frac{\Delta U}{Q_P} = \frac{nC_V \Delta T}{nC_P \Delta T} = \frac{1}{\gamma} = \frac{3}{4}$$
  $$\Delta U = \frac{3}{4} \times 400 = 300\text{ J}$$
- Step 4: By the first law of thermodynamics, $W = Q_P - \Delta U = 400 - 300 = 100\text{ J}$.
- **Answer:** $\Delta U = 300\text{ J}$ and $W = 100\text{ J}$.

---

### "Try These" Questions (Topic 9.3)
1. **[AMUEEE 2023]** One mole of a monoatomic gas ($\gamma = \frac{5}{3}$) is mixed with one mole of a diatomic gas ($\gamma = \frac{7}{5}$). What is the value of $\gamma$ for the mixture?
   a) $1.4$
   b) $1.75$
   c) $1.62$
   d) $1.5$

2. **[AMUEEE 2024]** Three moles of ideal gas A with $\frac{C_P}{C_V} = \frac{4}{3}$ is mixed with two moles of another ideal gas B with $\frac{C_P}{C_V} = \frac{5}{3}$. The $\frac{C_P}{C_V}$ of the mixture is:
   a) $1.5$
   b) $1.42$
   c) $1.7$
   d) $1.3$

3. **[AMUEEE 2025]** The mean free path for a gas, with molecular diameter $d$ and number density $n$, can be expressed as:
   a) $\frac{1}{\sqrt{2} n^{2} \pi d}$
   b) $\frac{1}{\sqrt{2} n^{2} \pi^{2} d^{2}}$
   c) $\frac{1}{\sqrt{2} n \pi d^{2}}$
   d) $\frac{1}{\sqrt{2} n \pi d}$

4. **[AMUEEE 2026]** A molecule of a gas has six degrees of freedom. Then the molar specific heat of the gas at constant volume ($C_V$) is:
   a) $\frac{R}{2}$
   b) $R$
   c) $3R$
   d) $2R$

5. **[Practice Question]** According to the law of equipartition of energy, the average energy per molecule per degree of freedom at temperature $T$ is:
   a) $k_B T$
   b) $\frac{1}{2} k_B T$
   c) $\frac{3}{2} k_B T$
   d) $\frac{5}{2} k_B T$

6. **[Practice Question]** The mean free path $\lambda$ of gas molecules is inversely proportional to:
   a) $d$
   b) $d^{2}$
   c) $T$
   d) $\sqrt{T}$

7. **[Practice Question]** The number of molecules in $1\text{ mole}$ of any ideal gas is equal to:
   a) $6.022 \times 10^{23}$
   b) $1.38 \times 10^{-23}$
   c) $8.314$
   d) $22.4$

8. **[AMUEEE 2023]** Recommended daily amount of vitamin $\text{B}_3$ or niacin, $\text{C}_6\text{NH}_5\text{O}_2$, for a person is $14\text{ mg}$. The number of molecules of niacin in that amount is:
   a) $6.62 \times 10^{-34}\text{ molecules}$
   b) $6.66 \times 10^{-11}\text{ molecules}$
   c) $6.02 \times 10^{23}\text{ molecules}$
   d) $6.85 \times 10^{19}\text{ molecules}$

9. **[Practice Question]** A diatomic gas molecule with one active vibrational mode (at high temperature) has total degrees of freedom equal to:
   a) $5$
   b) $6$
   c) $7$
   d) $8$

10. **[Practice Question]** For an ideal gas with $f$ degrees of freedom, the adiabatic index $\gamma = \frac{C_P}{C_V}$ is:
   a) $1 + \frac{2}{f}$
   b) $1 + \frac{f}{2}$
   c) $\frac{2}{f}$
   d) $1 - \frac{2}{f}$

11. **[Practice Question]** The ratio of molar specific heat at constant pressure $C_P$ to that at constant volume $C_V$ for a non-linear polyatomic rigid gas ($f = 6$) is:
   a) $\frac{5}{3}$
   b) $\frac{7}{5}$
   c) $\frac{4}{3}$
   d) $\frac{9}{7}$

12. **[Practice Question]** At constant temperature, if the pressure of a gas is halved, its mean free path $\lambda$:
   a) Becomes half
   b) Becomes double
   c) Becomes four times
   d) Remains unchanged

13. **[Practice Question]** At constant pressure, how does the mean free path $\lambda$ of an ideal gas depend on absolute temperature $T$?
   a) $\lambda \propto T$
   b) $\lambda \propto \sqrt{T}$
   c) $\lambda \propto \frac{1}{T}$
   d) $\lambda$ is independent of $T$

14. **[Practice Question]** If the total internal energy of $1\text{ mole}$ of a rigid diatomic gas at $T$ is $U$, then the fraction of $U$ that is rotational kinetic energy is:
   a) $\frac{1}{5}$
   b) $\frac{2}{5}$
   c) $\frac{3}{5}$
   d) $\frac{2}{3}$

15. **[Practice Question]** The mass of one molecule of oxygen ($\text{O}_2$, molar mass $32\text{ g/mol}$) is approximately ($N_A = 6.02 \times 10^{23}\text{ mol}^{-1}$):
   a) $5.32 \times 10^{-26}\text{ kg}$
   b) $5.32 \times 10^{-23}\text{ kg}$
   c) $2.66 \times 10^{-26}\text{ kg}$
   d) $3.20 \times 10^{-26}\text{ kg}$

#### Answer Key (Topic 9.3)
1. d
2. b
3. c
4. c
5. b
6. b
7. a
8. d
9. c
10. a
11. c
12. b
13. a
14. b
15. a

#### Step-by-Step Solutions (Topic 9.3)
1. **d:** $f_1 = 3, f_2 = 5$. $f_{\text{mix}} = \frac{1(3) + 1(5)}{2} = 4$. Thus $\gamma_{\text{mix}} = 1 + \frac{2}{4} = 1.5$.
2. **b:** For A ($\gamma = 4/3$), $f_1 = \frac{2}{4/3 - 1} = 6$. For B ($\gamma = 5/3$), $f_2 = 3$. $f_{\text{mix}} = \frac{3(6) + 2(3)}{3 + 2} = \frac{24}{5} = 4.8$. Thus $\gamma_{\text{mix}} = 1 + \frac{2}{4.8} = 1 + 0.4167 \approx 1.42$.
3. **c:** Standard mean free path formula: $\lambda = \frac{1}{\sqrt{2}\pi n d^{2}}$.
4. **c:** $C_V = \frac{f}{2}R = \frac{6}{2}R = 3R$.
5. **b:** Each degree of freedom carries an average energy of $\frac{1}{2}k_B T$ per molecule.
6. **b:** $\lambda = \frac{1}{\sqrt{2}\pi n d^{2}} \propto \frac{1}{d^{2}}$.
7. **a:** By definition, $1\text{ mole}$ contains Avogadro's number $N_A = 6.022 \times 10^{23}$ molecules.
8. **d:** Molar mass of $\text{C}_6\text{NH}_5\text{O}_2$ is $M = 6(12) + 14 + 5(1) + 2(16) = 123\text{ g/mol}$. Number of moles $n = \frac{14 \times 10^{-3}\text{ g}}{123\text{ g/mol}} = 1.138 \times 10^{-4}\text{ mol}$. Thus $N = n N_A = 1.138 \times 10^{-4} \times 6.022 \times 10^{23} \approx 6.85 \times 10^{19}\text{ molecules}$.
9. **c:** A diatomic molecule has $3$ translational, $2$ rotational, and $2$ vibrational energy contributions ($1$ kinetic $+ 1$ potential per vibrational mode), totaling $f = 3 + 2 + 2 = 7$.
10. **a:** Since $C_V = \frac{f}{2}R$ and $C_P = \left(\frac{f}{2} + 1\right)R$, $\gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f}$.
11. **c:** With $f = 6$, $\gamma = 1 + \frac{2}{6} = \frac{4}{3}$.
12. **b:** Since $n = \frac{P}{k_B T}$, $\lambda = \frac{k_B T}{\sqrt{2}\pi d^{2} P}$. At constant $T$, $\lambda \propto \frac{1}{P}$, so halving $P$ doubles $\lambda$.
13. **a:** Using $\lambda = \frac{k_B T}{\sqrt{2}\pi d^{2} P}$, at constant pressure $P$ we have $\lambda \propto T$.
14. **b:** A rigid diatomic gas has $3$ translational and $2$ rotational degrees of freedom ($5$ total). By equipartition, rotational energy is $\frac{2}{5}$ of the total internal energy.
15. **a:** $m = \frac{M}{N_A} = \frac{32 \times 10^{-3}\text{ kg}}{6.02 \times 10^{23}} \approx 5.32 \times 10^{-26}\text{ kg}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** $1\text{ kg}$ of a diatomic gas is at a pressure of $8 \times 10^{4}\text{ N/m}^{2}$. The density of the gas is $4\text{ kg/m}^{3}$. What is the energy of the gas due to its thermal motion?
   a) $3 \times 10^{4}\text{ J}$
   b) $5 \times 10^{4}\text{ J}$
   c) $6 \times 10^{4}\text{ J}$
   d) $7 \times 10^{4}\text{ J}$

2. **[AMUEEE 2016]** A gas at pressure $p_0$ is contained in a vessel. If the masses of all the molecules are halved and their speeds doubled, the resulting pressure would be:
   a) $4 p_0$
   b) $2 p_0$
   c) $p_0$
   d) $\frac{p_0}{2}$

3. **[AMUEEE 2020]** If pressure of $CO_2$ (real gas) in a container is given by $P = \frac{RT}{2V - b} - \frac{a}{4b^{2}}$ (comparing with van der Waals equation for $\mu$ moles where $V \to 2V$), then the mass of the gas in the container is (Molar mass of $CO_2 = 44\text{ g}$):
   a) $11\text{ g}$
   b) $22\text{ g}$
   c) $33\text{ g}$
   d) $44\text{ g}$

4. **[AMUEEE 2021]** The mass of a hydrogen molecule is $3.32 \times 10^{-27}\text{ kg}$. If $10^{23}$ hydrogen molecules strike a fixed wall of area $2\text{ cm}^{2}$ per second at an angle of $45^{\circ}$ to the normal and rebound elastically at a speed of $10^{3}\text{ m/s}$, then the pressure exerted on the wall is:
   a) $2.305 \times 10^{2}\text{ N/m}^{2}$
   b) $2.50 \times 10^{7}\text{ N/m}^{2}$
   c) $3.00 \times 10^{3}\text{ N/m}^{2}$
   d) $2.345 \times 10^{3}\text{ N/m}^{2}$

5. **[AMUEEE 2023]** Calculate the average translational kinetic energy of a gas molecule at room temperature ($27^{\circ}\text{C}$):
   a) $1.38 \times 10^{-21}\text{ J}$
   b) $6.02 \times 10^{23}\text{ J}$
   c) $6.21 \times 10^{-21}\text{ J}$
   d) $3.0 \times 10^{8}\text{ J}$

6. **[AMUEEE 2023]** Which has a longer mean free path?
   a) Liquid water
   b) Oil
   c) Water vapour
   d) Compressed liquid

7. **[AMUEEE 2026]** If the molar mass of a gas sample is taken as $83.14\text{ g/mol}$ and the universal gas constant $R = 8.314\text{ J/mol}\cdot\text{K}$, the rms speed of a molecule at $7500\text{ K}$ is:
   a) $1000\sqrt{2}\text{ m/s}$
   b) $1500\text{ m/s}$
   c) $1500\sqrt{2}\text{ m/s}$
   d) $750\text{ m/s}$

8. **[Practice Question]** The pressure of an ideal gas is doubled and its volume is halved at constant temperature. The internal energy of the gas:
   a) Doubles
   b) Halves
   c) Remains unchanged
   d) Becomes four times

9. **[Practice Question]** The ratio of $C_P / C_V$ for a monoatomic ideal gas is:
   a) $1.33$
   b) $1.40$
   c) $1.67$
   d) $1.50$

10. **[Practice Question]** At a given temperature $T$, the average speed ($v_{\text{avg}}$), rms speed ($v_{\text{rms}}$), and most probable speed ($v_p$) of gas molecules follow the order:
    a) $v_{\text{rms}} > v_{\text{avg}} > v_p$
    b) $v_p > v_{\text{avg}} > v_{\text{rms}}$
    c) $v_{\text{avg}} > v_{\text{rms}} > v_p$
    d) $v_{\text{rms}} = v_{\text{avg}} = v_p$

11. **[Practice Question]** The number of translational degrees of freedom for a diatomic gas molecule is:
    a) $1$
    b) $2$
    c) $3$
    d) $5$

12. **[Practice Question]** If the temperature of an ideal gas is increased from $27^{\circ}\text{C}$ to $927^{\circ}\text{C}$, the rms speed of its molecules becomes:
    a) $2$ times
    b) $4$ times
    c) $\sqrt{2}$ times
    d) $3$ times

13. **[Practice Question]** A gas mixture consists of $2\text{ moles}$ of oxygen and $4\text{ moles}$ of argon at temperature $T$. Neglecting all vibrational modes, the total internal energy of the system is:
    a) $4RT$
    b) $15RT$
    c) $9RT$
    d) $11RT$

14. **[Practice Question]** The mean free path of gas molecules at constant temperature is:
    a) Directly proportional to pressure $P$
    b) Inversely proportional to pressure $P$
    c) Independent of pressure $P$
    d) Proportional to $P^{2}$

15. **[Practice Question]** The pressure of a gas is $P$. If the number of molecules is doubled and the volume is halved at constant temperature, the new pressure is:
    a) $P$
    b) $2P$
    c) $4P$
    d) $P/4$

16. **[Practice Question]** The specific heat at constant volume $C_V$ for a rigid diatomic gas is:
    a) $\frac{3}{2}R$
    b) $\frac{5}{2}R$
    c) $\frac{7}{2}R$
    d) $3R$

17. **[Practice Question]** At STP ($0^{\circ}\text{C}, 1\text{ atm}$), the volume occupied by $1\text{ mole}$ of any ideal gas is approximately:
    a) $11.2\text{ L}$
    b) $22.4\text{ L}$
    c) $44.8\text{ L}$
    d) $1.0\text{ L}$

18. **[Practice Question]** The rms speed of a gas molecule of mass $m$ at temperature $T$ is:
    a) $\sqrt{\frac{2k_B T}{m}}$
    b) $\sqrt{\frac{3k_B T}{m}}$
    c) $\sqrt{\frac{8k_B T}{\pi m}}$
    d) $\sqrt{\frac{k_B T}{m}}$

19. **[Practice Question]** If the pressure of an ideal gas is increased while keeping density constant, the rms speed of its molecules:
    a) Increases
    b) Decreases
    c) Remains constant
    d) Becomes zero

20. **[Practice Question]** Two containers of equal volume contain $H_2$ and $O_2$ at the same pressure and temperature. The ratio of the number of molecules of $H_2$ to $O_2$ is:
    a) $1 : 16$
    b) $16 : 1$
    c) $1 : 1$
    d) $1 : 4$

21. **[Practice Question]** The total kinetic energy of $1\text{ mole}$ of a monoatomic ideal gas at $0^{\circ}\text{C}$ ($273\text{ K}$) is ($R = 8.31\text{ J/mol}\cdot\text{K}$):
    a) $3403\text{ J}$
    b) $2268\text{ J}$
    c) $5672\text{ J}$
    d) $1134\text{ J}$

22. **[Practice Question]** Which of the following gases has the highest rms speed at the same temperature?
    a) $H_2$
    b) $N_2$
    c) $O_2$
    d) $CO_2$

23. **[Practice Question]** The SI unit of universal gas constant $R$ is:
    a) $\text{J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$
    b) $\text{J}\cdot\text{K}^{-1}$
    c) $\text{N}\cdot\text{m}^{-2}$
    d) $\text{J}\cdot\text{kg}^{-1}$

24. **[Practice Question]** If a gas has $C_P = \frac{7}{2}R$, then the gas is:
    a) Monoatomic
    b) Diatomic
    c) Non-linear triatomic
    d) Polyatomic with $f = 6$

25. **[Practice Question]** The product $N_A k_B$ (Avogadro's number $\times$ Boltzmann constant) is equal to:
    a) Planck's constant $h$
    b) Universal gas constant $R$
    c) Stefan's constant $\sigma$
    d) Gravitational constant $G$

26. **[AMUEEE Pattern Practice]** A vessel of volume $V$ contains a mixture of $1\text{ mol}$ of hydrogen and $1\text{ mol}$ of oxygen (both assumed ideal) at temperature $T$. If $P_1$ is the partial pressure of hydrogen and $P$ is the total pressure, then $\frac{P_1}{P}$ equals:
    a) $\frac{1}{16}$
    b) $\frac{1}{17}$
    c) $\frac{1}{2}$
    d) $\frac{16}{17}$

27. **[AMUEEE Pattern Practice]** An ideal gas expands such that $PT^{2} = \text{constant}$. The coefficient of volume expansion $\alpha_V = \frac{1}{V}\left(\frac{dV}{dT}\right)$ of the gas is:
    a) $\frac{1}{T}$
    b) $\frac{2}{T}$
    c) $\frac{3}{T}$
    d) $\frac{4}{T}$

28. **[AMUEEE Pattern Practice]** The rms speed of nitrogen molecules ($\text{N}_2$, $M = 28\text{ g/mol}$) at temperature $T$ is $v$. If the molecules dissociate completely into nitrogen atoms ($\text{N}$, $M = 14\text{ g/mol}$) at the same temperature $T$, the new rms speed becomes:
    a) $v$
    b) $\sqrt{2}\,v$
    c) $2v$
    d) $\frac{v}{\sqrt{2}}$

29. **[AMUEEE Pattern Practice]** A vessel contains $n$ moles of a monoatomic gas ($\gamma_1 = 5/3$) and $n$ moles of a rigid diatomic gas ($\gamma_2 = 7/5$) at temperature $T$. The effective $\gamma$ of the mixture is:
    a) $\frac{3}{2}$
    b) $\frac{4}{3}$
    c) $\frac{23}{15}$
    d) $\frac{11}{7}$

30. **[AMUEEE Pattern Practice]** An ideal gas has specific heat ratio $\gamma = \frac{5}{3}$ and pressure $P$. The kinetic energy per unit volume of this gas is:
    a) $\frac{1}{2}P$
    b) $P$
    c) $\frac{3}{2}P$
    d) $\frac{5}{2}P$

31. **[AMUEEE Pattern Practice]** When a gas undergoes a heating process at constant volume, its temperature rises from $27^{\circ}\text{C}$ to $327^{\circ}\text{C}$. If the initial pressure was $P$, the final pressure and the ratio of final to initial rms speed are respectively:
    a) $2P,\ \sqrt{2}$
    b) $2P,\ 2$
    c) $4P,\ 2$
    d) $12P,\ \sqrt{12}$

32. **[AMUEEE Pattern Practice]** The escape speed from Earth is $v_e = 11.2\text{ km/s}$. Taking $M_{\text{H}_2} = 2\text{ g/mol}$ and $R = 8.31\text{ J mol}^{-1}\text{K}^{-1}$, the temperature at which the rms speed of hydrogen molecules equals $v_e$ is approximately:
    a) $10^{3}\text{ K}$
    b) $10^{4}\text{ K}$
    c) $10^{5}\text{ K}$
    d) $10^{6}\text{ K}$

33. **[AMUEEE Pattern Practice]** One mole of a monoatomic ideal gas is heated so that its volume changes according to $V \propto T^{2/3}$. The molar heat capacity $C$ of the gas for this process is:
    a) $\frac{5}{6}R$
    b) $\frac{13}{6}R$
    c) $\frac{3}{2}R$
    d) $\frac{5}{2}R$

34. **[AMUEEE Pattern Practice]** If the collision frequency of a gas molecule is $z$ and its average speed is $\bar{v}$, then the mean free path $\lambda$ is related to $z$ and $\bar{v}$ by:
    a) $\lambda = z\bar{v}$
    b) $\lambda = \frac{\bar{v}}{z}$
    c) $\lambda = \frac{z}{\bar{v}}$
    d) $\lambda = \frac{\bar{v}^{2}}{z}$

35. **[AMUEEE Pattern Practice]** A bullet of mass $20\text{ g}$ moves at $100\text{ m/s}$. Its kinetic energy equals the total translational kinetic energy of $n$ moles of an ideal gas at $300\text{ K}$ ($R = 8.33\text{ J mol}^{-1}\text{K}^{-1}$). The value of $n$ is approximately:
    a) $0.027\text{ mol}$
    b) $0.27\text{ mol}$
    c) $2.7\text{ mol}$
    d) $1.0\text{ mol}$

36. **[AMUEEE Pattern Practice]** Two vessels A and B contain the same gas at identical temperature $T$. Vessel A has volume $V$ and pressure $2P$; vessel B has volume $3V$ and pressure $P$. When the valve connecting them is opened (keeping $T$ constant), the final equilibrium pressure is:
    a) $\frac{5}{4}P$
    b) $\frac{3}{2}P$
    c) $\frac{4}{3}P$
    d) $\frac{7}{4}P$

37. **[AMUEEE Pattern Practice]** The molecular diameter of gas A is twice that of gas B. At the same temperature and number density $n$, the ratio of their mean free paths $\lambda_A : \lambda_B$ is:
    a) $1 : 2$
    b) $2 : 1$
    c) $1 : 4$
    d) $4 : 1$

38. **[AMUEEE Pattern Practice]** A vessel of volume $10\text{ L}$ contains $1\text{ mol}$ of an ideal gas at $300\text{ K}$. Half the gas leaks out while the temperature rises to $600\text{ K}$. The ratio of the final pressure to the initial pressure is:
    a) $1 : 2$
    b) $1 : 1$
    c) $2 : 1$
    d) $1 : 4$

39. **[Practice Question]** In the van der Waals equation, the dimensional formula of the constant $a$ is:
    a) $[\text{ML}^{5}\text{T}^{-2}\text{mol}^{-2}]$
    b) $[\text{ML}^{3}\text{T}^{-2}\text{mol}^{-1}]$
    c) $[\text{L}^{3}\text{mol}^{-1}]$
    d) $[\text{ML}^{2}\text{T}^{-2}\text{mol}^{-1}]$

40. **[Practice Question]** For a rigid diatomic gas, the difference between molar specific heats $C_P - C_V$ is equal to:
    a) $\frac{2}{5}R$
    b) $\frac{5}{2}R$
    c) $R$
    d) $\frac{7}{2}R$

---

### Answer Key (Unit-End Practice Set)
1. b
2. b
3. b
4. d
5. c
6. c
7. b
8. c
9. c
10. a
11. c
12. a
13. d
14. b
15. c
16. b
17. b
18. b
19. a
20. c
21. a
22. a
23. a
24. b
25. b
26. c
27. c
28. b
29. a
30. c
31. a
32. b
33. b
34. b
35. a
36. a
37. c
38. b
39. a
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **b:** Volume $V = \frac{m}{\rho} = \frac{1}{4}\text{ m}^{3}$. For a diatomic gas ($f = 5$), thermal energy $U = \frac{5}{2} P V = \frac{5}{2}(8 \times 10^{4})\left(\frac{1}{4}\right) = 5 \times 10^{4}\text{ J}$.
2. **b:** $P = \frac{1}{3}\frac{m N}{V} v^{2}$. When $m' = m/2$ and $v' = 2v$, $P' = \frac{1}{3}\frac{(m/2)N}{V}(4v^{2}) = 2 P_0$.
3. **b:** Comparing $\frac{RT}{2V - b}$ with $\frac{\mu RT}{V - \mu b} = \frac{RT}{(V/\mu) - b}$ gives $\frac{1}{\mu} = 2 \implies \mu = \frac{1}{2}\text{ mole}$. Mass $= \frac{1}{2} \times 44 = 22\text{ g}$.
4. **d:** Momentum change per molecule normal to wall $= 2 m v \cos 45^{\circ}$. Pressure $P = \frac{N(2mv\cos 45^{\circ})}{A} = \frac{10^{23} \times 2 \times 3.32 \times 10^{-27} \times 10^{3} \times 0.707}{2 \times 10^{-4}} \approx 2.345 \times 10^{3}\text{ N/m}^{2}$.
5. **c:** $K_{\text{avg}} = \frac{3}{2} k_B T = 1.5 \times 1.38 \times 10^{-23} \times 300 = 6.21 \times 10^{-21}\text{ J}$.
6. **c:** Gases (water vapour) have much lower number density $n$ than liquids, so they have a much longer mean free path.
7. **b:** $M = 83.14 \times 10^{-3}\text{ kg/mol}$. $v_{\text{rms}} = \sqrt{\frac{3 R T}{M}} = \sqrt{\frac{3 \times 8.314 \times 7500}{83.14 \times 10^{-3}}} = \sqrt{3 \times 100 \times 7500} = \sqrt{2.25 \times 10^{6}} = 1500\text{ m/s}$.
8. **c:** Internal energy of an ideal gas depends only on temperature $T$, which is constant.
9. **c:** For monoatomic gas, $\gamma = \frac{5}{3} \approx 1.67$.
10. **a:** $v_{\text{rms}} = \sqrt{3RT/M} \approx 1.732$, $v_{\text{avg}} = \sqrt{8RT/\pi M} \approx 1.596$, $v_p = \sqrt{2RT/M} \approx 1.414$. Thus $v_{\text{rms}} > v_{\text{avg}} > v_p$.
11. **c:** Every gas molecule (monoatomic, diatomic, or polyatomic) has exactly $3$ translational degrees of freedom ($x, y, z$).
12. **a:** $T_1 = 300\text{ K}$, $T_2 = 1200\text{ K}$. $\frac{v_2}{v_1} = \sqrt{\frac{1200}{300}} = 2$.
13. **d:** $O_2$ (diatomic, $f=5$): $U_1 = 2 \times \frac{5}{2}RT = 5RT$. Argon (monoatomic, $f=3$): $U_2 = 4 \times \frac{3}{2}RT = 6RT$. Total $U = 5RT + 6RT = 11RT$.
14. **b:** $\lambda = \frac{k_B T}{\sqrt{2}\pi P d^{2}} \propto \frac{1}{P}$ at constant $T$.
15. **c:** $P = \frac{N k_B T}{V}$. Doubling $N$ and halving $V$ gives $P' = \frac{2N}{V/2} k_B T = 4P$.
16. **b:** For rigid diatomic gas ($f=5$), $C_V = \frac{5}{2}R$.
17. **b:** Standard molar volume of an ideal gas at STP is $22.4\text{ L}$.
18. **b:** Standard formula: $v_{\text{rms}} = \sqrt{\frac{3k_B T}{m}}$.
19. **a:** $v_{\text{rms}} = \sqrt{\frac{3P}{\rho}}$. At constant $\rho$, increasing $P$ increases $v_{\text{rms}}$.
20. **c:** By Avogadro's law ($N = \frac{PV}{k_B T}$), equal $P, V, T$ means equal number of molecules ($1 : 1$).
21. **a:** $U = \frac{3}{2} R T = 1.5 \times 8.31 \times 273 \approx 3403\text{ J}$.
22. **a:** $v_{\text{rms}} \propto \frac{1}{\sqrt{M}}$. Hydrogen ($H_2$) has the smallest molar mass ($2\text{ g/mol}$), hence the highest rms speed.
23. **a:** From $R = \frac{PV}{nT}$, SI unit is $\text{J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$.
24. **b:** $C_P = \frac{7}{2}R \implies C_V = \frac{5}{2}R \implies f = 5$ (diatomic gas).
25. **b:** By definition, $R = N_A k_B$.
26. **c:** By Dalton's law of partial pressures, $P_i = x_i P$, where mole fraction $x_{\text{H}_2} = \frac{1}{1 + 1} = \frac{1}{2}$. Mass ratio does not affect partial pressure.
27. **c:** Since $P = \frac{nRT}{V}$, substituting into $PT^{2} = C$ gives $\frac{T^{3}}{V} = \text{const} \implies V = kT^{3}$. Differentiating: $\frac{dV}{dT} = 3kT^{2} = \frac{3V}{T}$, so $\frac{1}{V}\frac{dV}{dT} = \frac{3}{T}$.
28. **b:** Dissociation halves the molar mass ($M \to M/2$) while $T$ stays unchanged. From $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$, the new rms speed is $\sqrt{2}\,v$.
29. **a:** $C_{V,\text{mix}} = \frac{n(\frac{3}{2}R) + n(\frac{5}{2}R)}{2n} = 2R$. Then $C_{P,\text{mix}} = 2R + R = 3R$, so $\gamma_{\text{mix}} = \frac{3R}{2R} = \frac{3}{2}$.
30. **c:** For a monoatomic gas ($\gamma = 5/3$), all internal energy is translational kinetic energy: $\frac{U}{V} = \frac{3}{2}n\frac{RT}{V} = \frac{3}{2}P$.
31. **a:** $T_1 = 300\text{ K}$, $T_2 = 600\text{ K} = 2T_1$. At constant volume, $P \propto T \implies P_2 = 2P$. Also $v_{\text{rms}} \propto \sqrt{T} \implies \frac{v_2}{v_1} = \sqrt{2}$.
32. **b:** $\frac{3RT}{M} = v_e^{2} \implies T = \frac{M v_e^{2}}{3R} = \frac{(2 \times 10^{-3})(1.12 \times 10^{4})^{2}}{3 \times 8.31} = \frac{2.51 \times 10^{5}}{24.93} \approx 1.0 \times 10^{4}\text{ K}$.
33. **b:** Since $PV = RT$ and $V \propto T^{2/3}$, we get $P \propto T^{1/3} \implies PV^{-1/2} = \text{const}$ (polytropic index $x = -\frac{1}{2}$). Molar heat capacity $C = C_V + \frac{R}{1 - x} = \frac{3}{2}R + \frac{R}{1 - (-1/2)} = \frac{3}{2}R + \frac{2}{3}R = \frac{13}{6}R$.
34. **b:** Collision frequency $z$ is the number of collisions per second, so the average time between collisions is $\tau = \frac{1}{z}$. Thus $\lambda = \bar{v}\tau = \frac{\bar{v}}{z}$.
35. **a:** Bullet KE $= \frac{1}{2}(0.02)(100)^{2} = 100\text{ J}$. Equating to $\frac{3}{2}nRT$: $100 = 1.5 \times n \times 8.33 \times 300 = 3748.5\,n \implies n \approx 0.0267\text{ mol} \approx 0.027\text{ mol}$.
36. **a:** By Boyle's law / mole conservation at constant $T$: $P_f(V + 3V) = (2P)(V) + P(3V) = 5PV \implies P_f = \frac{5}{4}P$.
37. **c:** Since $\lambda = \frac{1}{\sqrt{2}\pi n d^{2}}$, at equal $n$ we have $\lambda \propto \frac{1}{d^{2}}$. Thus $\frac{\lambda_A}{\lambda_B} = \left(\frac{d_B}{d_A}\right)^{2} = \frac{1}{4}$.
38. **b:** $P = \frac{nRT}{V}$. With $V$ constant, $n_2 = \frac{n_1}{2}$ and $T_2 = 2T_1$, so $\frac{P_2}{P_1} = \frac{n_2 T_2}{n_1 T_1} = \frac{1}{2} \times 2 = 1$, i.e., $1 : 1$.
39. **a:** $\frac{an^{2}}{V^{2}}$ has the dimensions of pressure $[\text{ML}^{-1}\text{T}^{-2}]$. Thus $[a] = \frac{[\text{ML}^{-1}\text{T}^{-2}][\text{L}^{6}]}{[\text{mol}^{2}]} = [\text{ML}^{5}\text{T}^{-2}\text{mol}^{-2}]$.
40. **c:** By Mayer's relation, $C_P - C_V = R$ for *every* ideal gas (monoatomic, diatomic, or polyatomic).
