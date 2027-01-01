# Unit 08: Thermodynamics (Sequence 09 of 20 — Official Unit 08)

> **Prerequisite Note:** Study **Unit 09: Kinetic Theory of Gases (Sequence 08)** before this unit. Knowing degrees of freedom ($f$), internal energy ($U = \frac{f}{2}nRT$), molar specific heats ($C_V = \frac{f}{2}R$, $C_P = C_V + R$), and the adiabatic exponent ($\gamma = 1 + \frac{2}{f}$) makes every thermodynamic process equation immediately clear.

## Complete List of JEE Main Topics in Unit 08

- Thermal equilibrium and the concept of temperature; zeroth law of thermodynamics; extensive and intensive variables.
- Heat, work, and internal energy; sign conventions; first law of thermodynamics; cyclic and $P$-$V$ indicator processes.
- Isobaric, isochoric, and isothermal processes: equations of state, work done, heat transfer, and slope/curve comparisons.
- Adiabatic and polytropic processes: $PV^\gamma = \text{constant}$, $TV^{\gamma-1} = \text{constant}$, $P^{1-\gamma}T^\gamma = \text{constant}$, work done, adiabatic vs isothermal curves, and free expansion.
- Second law of thermodynamics: reversible and irreversible processes, heat engines, Carnot cycle and efficiency, refrigerators/COP, and qualitative entropy ideas.

---

## Topic 8.1: Thermal Equilibrium, Zeroth Law & Thermodynamic State Variables

### Full Detailed Explanation

#### Everyday Intuition

Imagine placing a hot cup of tea on a study table inside a room at $25^\circ\text{C}$. After thirty minutes, the tea stops cooling and matches the room temperature—the tea and room air are now in **thermal equilibrium**. Now imagine two identical cups of hot tea poured into one larger flask: the total **volume** and **mass** double, and the total **internal energy** doubles, yet the **temperature**, **pressure**, and **density** stay exactly the same! That everyday split is the entire secret behind **extensive** vs **intensive** thermodynamic variables.

#### Step-by-Step Concept Mechanism

1. **System, Surroundings & Walls:**
   - The **system** is the quantity of matter we study (for example, gas inside a cylinder). Everything outside it is the **surroundings**.
   - **Diathermal (conducting) walls** allow heat flow between two systems so they reach thermal equilibrium.
   - **Adiabatic (insulating) walls** block heat flow completely ($Q = 0$).

2. **Zeroth Law of Thermodynamics & Temperature:**
   - Statement: *If system $A$ is in thermal equilibrium with system $C$, and system $B$ is separately in thermal equilibrium with system $C$, then $A$ and $B$ are in thermal equilibrium with each other.*
   - Why it matters: This logical transitivity defines a single measurable scalar quantity called **temperature ($T$)**. System $C$ plays the role of a **thermometer**—two bodies at the same temperature show zero net heat flow when brought into thermal contact.

3. **State Variables — Extensive vs Intensive:**
   - **Extensive variables** depend on the *size or amount of matter* in the system. If you cut a uniform system in half, extensive properties become half: Mass ($m$), Volume ($V$), Number of moles ($n$), Internal Energy ($U$), Heat Capacity ($C$), Entropy ($S$).
   - **Intensive variables** do *not* depend on the size or amount of matter. If you cut a uniform system in half, intensive properties stay unchanged: Temperature ($T$), Pressure ($P$), Density ($\rho = m/V$), Specific heat capacity ($c$), Molar heat capacity ($C_m$).
   - **Golden Ratio Rule:** The ratio of any two extensive variables is always intensive! For example, $\rho = \frac{m}{V}$ and molar volume $V_m = \frac{V}{n}$ are both intensive.

4. **Equation of State & Mixing Ideal Gases:**
   - For an ideal gas in equilibrium, $PV = nRT$ connects pressure, volume, moles, and **absolute (Kelvin)** temperature $T(\text{K}) = t(^\circ\text{C}) + 273.15$ (JEE Main routinely uses $+273$).
   - When a fixed mass of gas changes state from $(P_1, V_1, T_1)$ to $(P_2, V_2, T_2)$: $\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$.
   - When two vessels of ideal gas are connected without leakage, total moles stay conserved: $n_1 + n_2 = n_f \implies \frac{P_1 V_1}{T_1} + \frac{P_2 V_2}{T_2} = \frac{P_f(V_1 + V_2)}{T_f}$.
   - For a gas of total mass $m$ and molar mass $M$, density is $\rho = \frac{PM}{RT}$. At fixed temperature, $P \propto \rho$; on a $P$-$T$ graph, steeper isochore lines (higher $P/T$) correspond to smaller volume ($V$) and higher density ($\rho$).

5. **Internal Energy ($U$) of an Ideal Gas:**
   - Internal energy is the sum of disordered microscopic kinetic and potential energies of molecules inside the system (excluding macroscopic bulk motion of the container).
   - For an ideal gas (negligible intermolecular forces), $U$ depends **only on temperature**: $U = nC_V T = \frac{f}{2}nRT = \frac{f}{2}PV$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr81" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Zeroth Law &amp; Extensive vs Intensive Partition</text>
  <!-- Left: Zeroth Law -->
  <rect x="24" y="42" width="110" height="58" rx="6" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="79" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">System A</text>
  <text x="79" y="86" text-anchor="middle" font-size="10" fill="currentColor">T_A = T_C</text>
  <rect x="134" y="42" width="22" height="58" fill="#B8860B" fill-opacity="0.25" stroke="#B8860B" stroke-width="1.5"/>
  <text x="145" y="114" text-anchor="middle" font-size="9" fill="#B8860B">Adiabatic</text>
  <rect x="156" y="42" width="110" height="58" rx="6" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="211" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">System B</text>
  <text x="211" y="86" text-anchor="middle" font-size="10" fill="currentColor">T_B = T_C</text>
  <line x1="24" y1="100" x2="266" y2="100" stroke="#0F9D58" stroke-width="3"/>
  <text x="145" y="128" text-anchor="middle" font-size="9" fill="#0F9D58">Diathermal (conducting) wall</text>
  <rect x="65" y="132" width="160" height="52" rx="6" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="145" y="156" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">System C (Thermometer)</text>
  <text x="145" y="173" text-anchor="middle" font-size="10" fill="currentColor">T_A = T_B (No heat flow)</text>
  <text x="145" y="210" text-anchor="middle" font-size="10" fill="#64748B">Equilibrium with C implies A eq. B</text>
  <!-- Divider -->
  <line x1="305" y1="38" x2="305" y2="225" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Partition Box -->
  <text x="472" y="50" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Split a Uniform Gas Box in Half</text>
  <rect x="336" y="66" width="272" height="72" rx="6" fill="none" stroke="#B8860B" stroke-width="2"/>
  <line x1="472" y1="66" x2="472" y2="138" stroke="#2563EB" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="404" y="96" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">m/2, V/2, U/2</text>
  <text x="404" y="116" text-anchor="middle" font-size="11" fill="#0F9D58">P, T, ρ unchanged</text>
  <text x="540" y="96" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">m/2, V/2, U/2</text>
  <text x="540" y="116" text-anchor="middle" font-size="11" fill="#0F9D58">P, T, ρ unchanged</text>
  <line x1="395" y1="146" x2="395" y2="168" stroke="#2563EB" stroke-width="1.5" marker-end="url(#arr81)"/>
  <line x1="549" y1="146" x2="549" y2="168" stroke="#2563EB" stroke-width="1.5" marker-end="url(#arr81)"/>
  <rect x="332" y="174" width="132" height="46" rx="5" fill="none" stroke="#DC2626" stroke-width="1.5"/>
  <text x="398" y="193" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">EXTENSIVE (halved)</text>
  <text x="398" y="209" text-anchor="middle" font-size="10" fill="currentColor">m, V, n, U, S, C</text>
  <rect x="480" y="174" width="134" height="46" rx="5" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="547" y="193" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">INTENSIVE (same)</text>
  <text x="547" y="209" text-anchor="middle" font-size="10" fill="currentColor">P, T, ρ, c, C_m</text>
</svg>

#### Formulas, Symbols & Conditions

- **Ideal gas law:** $PV = nRT = \frac{m}{M}RT$, where $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1} \approx 2\text{ cal mol}^{-1}\text{ K}^{-1}$, and $T$ is strictly in **kelvin**.
- **Combined gas law (constant $n$):** $\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$ (valid for any consistent pressure and volume units, e.g., atm and $\text{cm}^3$, provided $T$ is in kelvin).
- **Connected vessels (mole conservation):** $\frac{P_1 V_1}{T_1} + \frac{P_2 V_2}{T_2} = \frac{P_f(V_1 + V_2)}{T_f}$ (same gas, rigid vessels).
- **Density form:** $\rho = \frac{PM}{RT}$, valid for ideal gas of molar mass $M$.
- **Internal energy of ideal gas:** $U = \frac{f}{2}nRT = \frac{f}{2}PV$ ($f = 3$ monoatomic, $f = 5$ rigid diatomic/linear polyatomic, $f = 6$ non-linear polyatomic).
- **Percent pressure change at fixed volume:** $\frac{\Delta P}{P} = \frac{\Delta T}{T}$ (since $P \propto T$ in kelvin).

#### Common Mistakes & Traps

- **Using Celsius in $PV = nRT$:** Substituting $27^\circ\text{C}$ instead of $300\text{ K}$ or $77^\circ\text{C}$ instead of $350\text{ K}$ destroys ratios completely. Always convert $T_1, T_2$ to kelvin first (though a *difference* $\Delta T$ is equal in $^\circ\text{C}$ and $\text{K}$).
- **Calling Heat ($Q$) or Work ($W$) a state function:** $Q$ and $W$ are **path functions** (energy in transit), NOT state variables—you cannot talk about "heat contained in a gas."
- **Forgetting $f$ for air:** JEE Main treats air as predominantly **diatomic** ($\text{N}_2, \text{O}_2$), so $f = 5$ and $U = \frac{5}{2}PV$, NOT $\frac{3}{2}PV$.
- **Unit mismatch in $U = \frac{5}{2}PV$:** $1\text{ atm} \approx 10^5\text{ Pa}$ (unless $1.013\times 10^5\text{ Pa}$ is explicitly specified), and room dimensions in metres give volume in $\text{m}^3$.

#### JEE Main Speed Shortcuts

- **Direct room internal energy:** $U = \frac{5}{2} P V$. For $P = 1\text{ atm} \approx 10^5\text{ Pa}$, simply multiply volume in $\text{m}^3$ by $2.5 \times 10^5\text{ J}$.
- **Fixed-volume percentage jump:** If heating by $\Delta T$ increases pressure by $p\%$, then $T_i = \frac{100 \Delta T}{p}$ (directly in kelvin!).
- **Cut-in-half test:** Whenever a question lists extensive vs intensive variables, mentally slice the container in two—anything that halves is extensive; anything unchanged is intensive.

### Solved Examples (Topic 8.1)

#### Example 1 (Class 10 Foundation — Celsius to Kelvin Ratios)
A sealed rigid gas cylinder contains air at $27^\circ\text{C}$ and $2.0\text{ atm}$. It is heated to $177^\circ\text{C}$. Find the final pressure.

- **Solution:**
  1. Convert temperatures to kelvin: $T_1 = 27 + 273 = 300\text{ K}$, $T_2 = 177 + 273 = 450\text{ K}$.
  2. Rigid cylinder means constant volume ($V_1 = V_2$), so $\frac{P_1}{T_1} = \frac{P_2}{T_2}$.
  3. $P_2 = P_1 \frac{T_2}{T_1} = 2.0 \times \frac{450}{300} = 3.0\text{ atm}$.

#### Example 2 (Concept Check — Extensive vs Intensive)
Classify these six quantities as extensive or intensive: (i) enthalpy $H$, (ii) density $\rho$, (iii) molar heat capacity $C_P$, (iv) entropy $S$, (v) pressure $P$, (vi) internal energy $U$.

- **Solution:**
  1. Apply the cut-in-half test to a uniform gas sample.
  2. Quantities that become half (depend on amount): enthalpy $H$, entropy $S$, internal energy $U$ $\to$ **extensive**.
  3. Quantities that stay unchanged (independent of amount): density $\rho$, molar heat capacity $C_P$, pressure $P$ $\to$ **intensive**.

#### Example 3 (Intermediate — Combined Gas Law Compression)
Gas occupying $120\text{ cm}^3$ at $1.5\text{ atm}$ and $27^\circ\text{C}$ is compressed to $40\text{ cm}^3$ while temperature rises to $127^\circ\text{C}$. Calculate the final pressure.

- **Solution:**
  1. $T_1 = 300\text{ K}$, $T_2 = 400\text{ K}$.
  2. Use $\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$ (volume units $\text{cm}^3$ cancel out).
  3. $P_2 = P_1 \cdot \frac{V_1}{V_2} \cdot \frac{T_2}{T_1} = 1.5 \times \frac{120}{40} \times \frac{400}{300} = 1.5 \times 3 \times \frac{4}{3} = 6.0\text{ atm}$.

#### Example 4 (JEE Main Level — Two Connected Vessels)
Vessel $A$ of volume $V$ contains an ideal gas at $6\text{ kPa}$ and $300\text{ K}$. Vessel $B$ of volume $2V$ contains the same gas at $9\text{ kPa}$ and $600\text{ K}$. They are connected by a narrow tube and brought to a common temperature of $400\text{ K}$. Find the equilibrium pressure.

- **Solution:**
  1. Conserve moles: $n_A + n_B = n_f \implies \frac{P_A V_A}{T_A} + \frac{P_B V_B}{T_B} = \frac{P_f(V_A + V_B)}{T_f}$.
  2. Divide through by $V$: $\frac{6 \times 1}{300} + \frac{9 \times 2}{600} = \frac{P_f(3)}{400}$.
  3. Simplify left side: $0.02 + 0.03 = 0.05 = \frac{3 P_f}{400}$.
  4. Solve: $P_f = \frac{0.05 \times 400}{3} = \frac{20}{3}\text{ kPa} \approx 6.67\text{ kPa}$.

#### Example 5 (JEE Main Level — Comparing Densities on a $P$-$T$ Graph)
Two fixed-volume plots of the same mass $m$ of an ideal gas are straight lines through the origin on a $P$-$T$ diagram (pressure on $y$-axis, temperature in K on $x$-axis). Line 1 makes an angle of $60^\circ$ with the $T$-axis and Line 2 makes $30^\circ$. Find the ratio of densities $\rho_1 / \rho_2$.

- **Solution:**
  1. Write $P = \left(\frac{\rho R}{M}\right) T$, so slope $= \frac{\rho R}{M} \propto \rho$.
  2. Therefore $\frac{\rho_1}{\rho_2} = \frac{\tan 60^\circ}{\tan 30^\circ} = \frac{\sqrt{3}}{1/\sqrt{3}} = 3$.

### Try These (Topic 8.1)

1. **[Conceptual]** The zeroth law of thermodynamics directly establishes the concept of:
a) Internal energy
b) Temperature
c) Work
d) Entropy

2. **[Conceptual]** Which of the following is an **intensive** property of a thermodynamic system?
a) Volume
b) Mass
c) Internal energy
d) Specific heat capacity

3. **[Conceptual]** Two identical containers each hold gas at pressure $P$, temperature $T$, and density $\rho$. If the partition between them is removed (no reaction, same gas), the new values of $(P, T, \rho)$ are:
a) $(2P, T, 2\rho)$
b) $(P, 2T, \rho)$
c) $(P, T, \rho)$
d) $(P/2, T, \rho)$

4. **[Conceptual]** Which pair consists strictly of **extensive** variables?
a) Temperature and pressure
b) Density and internal energy
c) Entropy and heat capacity
d) Molar volume and pressure

5. **[Conceptual]** Why is heat ($Q$) not treated as a thermodynamic state variable?
a) It cannot be measured in joules
b) It depends on the path connecting two states
c) It is always zero in equilibrium
d) It depends only on mass

6. **[Conceptual]** A gas at $T_1 = 27^\circ\text{C}$ is enclosed in a rigid bulb. When heated so that its pressure becomes $1.5$ times the initial value, its final temperature in $^\circ\text{C}$ is:
a) $40.5^\circ\text{C}$
b) $177^\circ\text{C}$
c) $450^\circ\text{C}$
d) $200^\circ\text{C}$

7. **[Conceptual]** A vessel has an adiabatic wall separating two chambers $A$ and $B$, while both $A$ and $B$ sit on a common diathermal plate connected to chamber $C$. At equilibrium:
a) $T_A = T_B = T_C$
b) $T_A = T_C \neq T_B$
c) $P_A = P_B = P_C$
d) $V_A = V_B = V_C$

8. **[Conceptual]** What is the internal energy of $2\text{ m}^3$ of a monoatomic ideal gas at pressure $1.5 \times 10^5\text{ Pa}$?
a) $3.0 \times 10^5\text{ J}$
b) $4.5 \times 10^5\text{ J}$
c) $7.5 \times 10^5\text{ J}$
d) $6.0 \times 10^5\text{ J}$

9. **[Conceptual]** Heating a fixed-volume ideal gas by $2^\circ\text{C}$ raises its pressure by $0.5\%$. The initial temperature of the gas is:
a) $200\text{ K}$
b) $250\text{ K}$
c) $400\text{ K}$
d) $500\text{ K}$

10. **[Conceptual]** Which statement correctly defines a thermodynamic state of a pure ideal gas of fixed moles?
a) Any two independent variables among $P, V, T$ uniquely fix the third
b) Temperature alone fixes both $P$ and $V$
c) Heat added uniquely fixes $P$ and $T$
d) All three of $P, V, T$ can be varied completely independently

11. **[JEE Main 2025 Jan]** Given are statements for certain thermodynamic variables: (A) Internal energy, volume ($V$) and mass ($M$) are extensive variables. (B) Pressure ($P$), temperature ($T$) and density ($\rho$) are intensive variables. (C) Volume ($V$), temperature ($T$) and density ($\rho$) are intensive variables. (D) Mass ($M$), temperature ($T$) and internal energy are extensive variables. Choose the correct answer from the options given below:
a) (B) and (C) Only
b) (C) and (D) Only
c) (D) and (A) Only
d) (A) and (B) Only

12. **[JEE Main 2025 Apr]** There are two vessels filled with an ideal gas where volume of one is double the volume of the other. The large vessel contains the gas at $8\text{ kPa}$ at $1000\text{ K}$ while the smaller vessel contains the gas at $7\text{ kPa}$ at $500\text{ K}$. If the vessels are connected to each other by a thin tube allowing the gas to flow and the temperature of both vessels is maintained at $600\text{ K}$, at steady state the pressure in the vessels will be (in kPa):
a) $4.4$
b) $6$
c) $24$
d) $18$

13. **[JEE Main 2025 Apr]** The internal energy of air in a $4\text{ m} \times 4\text{ m} \times 3\text{ m}$ sized room at $1$ atmospheric pressure ($10^5\text{ Pa}$) will be (consider air as diatomic molecule):
a) $7.2 \times 10^6\text{ J}$
b) $12 \times 10^6\text{ J}$
c) $4.8 \times 10^6\text{ J}$
d) $9.6 \times 10^6\text{ J}$

14. **[JEE Main 2026 Jan — 22 January Shift 2]** An insulated cylinder of volume $60\text{ cm}^3$ is filled with a gas at $27^\circ\text{C}$ and $2$ atmospheric pressure. Then the gas is compressed making the final volume as $20\text{ cm}^3$ while allowing the temperature to rise to $77^\circ\text{C}$. The final pressure (in atmospheric pressure) is:
a) $5$
b) $6$
c) $7$
d) $8$

15. **[JEE Main 2025 Apr]** Pressure of an ideal gas, contained in a closed vessel, is increased by $0.4\%$ when heated by $1^\circ\text{C}$. Its initial temperature must be:
a) $25^\circ\text{C}$
b) $2500\text{ K}$
c) $250\text{ K}$
d) $250^\circ\text{C}$

### Answer Key (Topic 8.1)

1. b
2. d
3. c
4. c
5. b
6. b
7. a
8. b
9. c
10. a
11. d
12. b
13. b
14. c
15. c

### Step-by-Step Solutions (Topic 8.1)

1. **b:** The zeroth law defines thermal equilibrium transitively, establishing temperature as the property shared by bodies in thermal equilibrium.
2. **d:** Specific heat capacity (per unit mass) does not change when the system is halved, so it is intensive. Volume, mass, and internal energy all halve.
3. **c:** Merging two identical equilibrium regions leaves intensive quantities $P$, $T$, and $\rho$ completely unchanged (only $V$ and $n$ double).
4. **c:** Entropy ($S$) and total heat capacity ($C = mc$) both scale linearly with mass, so both are extensive.
5. **b:** Heat is energy in transit across a boundary; its value depends on the process path taken between initial and final states.
6. **b:** $T_1 = 27 + 273 = 300\text{ K}$. At constant $V$, $T_2 = 1.5 \times 300 = 450\text{ K} = 450 - 273 = 177^\circ\text{C}$.
7. **a:** Both $A$ and $B$ reach thermal equilibrium with $C$ across the diathermal plate, so by the zeroth law $T_A = T_B = T_C$. Pressures and volumes need not match.
8. **b:** For monoatomic gas ($f = 3$), $U = \frac{3}{2}PV = 1.5 \times 1.5\times 10^5 \times 2 = 4.5 \times 10^5\text{ J}$.
9. **c:** Constant volume gives $\frac{\Delta P}{P} = \frac{\Delta T}{T} \implies \frac{0.5}{100} = \frac{2}{T} \implies T = 400\text{ K}$.
10. **a:** The equation of state $PV = nRT$ leaves only two independent variables for fixed $n$; choosing any two determines the third.
11. **d:** Extensive variables depend on amount/size: $U, V, M$ (so A is true; D is false because $T$ is intensive). Intensive variables are independent of size: $P, T, \rho$ (so B is true; C is false because $V$ is extensive). Correct choice: (A) and (B) only.
12. **b:** Mole conservation: $\frac{P_1 V_1}{T_1} + \frac{P_2 V_2}{T_2} = \frac{P_f(V_1+V_2)}{T_f}$. With $V_1 = 2V, V_2 = V$: $\frac{8(2V)}{1000} + \frac{7V}{500} = \frac{P_f(3V)}{600} \implies \frac{16 + 14}{1000} = \frac{P_f}{200} \implies 0.03 = \frac{P_f}{200} \implies P_f = 6\text{ kPa}$.
13. **b:** Room volume $V = 4 \times 4 \times 3 = 48\text{ m}^3$. Treating air as diatomic ($f = 5$, $C_V = \frac{5}{2}R$), $U = nC_V T = \frac{5}{2}PV = \frac{5}{2} \times 10^5 \times 48 = 12 \times 10^6\text{ J}$.
14. **c:** $T_1 = 300\text{ K}$, $T_2 = 350\text{ K}$. Using $\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$: $P_2 = 2 \times \frac{60}{20} \times \frac{350}{300} = 2 \times 3 \times \frac{7}{6} = 7\text{ atm}$.
15. **c:** Closed vessel means constant volume, so $\frac{\Delta P}{P} = \frac{\Delta T}{T} \implies \frac{0.4}{100} = \frac{1}{T} \implies T = \frac{100}{0.4} = 250\text{ K}$.

---

## Topic 8.2: First Law of Thermodynamics, Work & Cyclic $P$-$V$ Processes

### Full Detailed Explanation

#### Everyday Intuition

Think of a bicycle pump or a gas cylinder with a movable lid (piston). Suppose you heat the gas on a stove by giving it $100\text{ J}$ of thermal energy ($Q = +100\text{ J}$). Where can that energy go? Part of it speeds up the gas molecules inside (raising internal energy $\Delta U$, say by $+60\text{ J}$), and the remaining $+40\text{ J}$ pushes the piston outward, doing mechanical work ($W = +40\text{ J}$). Nothing is created or lost—$100 = 60 + 40$! That energy bank account is the **First Law of Thermodynamics**.

#### Step-by-Step Concept Mechanism

1. **Exact Physics Sign Convention (Always State It Clearly):**
   - $Q > 0$: heat **added to** (absorbed by) the system; $Q < 0$: heat **rejected by** the system.
   - $W > 0$: work **done by** the system (expansion, $dV > 0$); $W < 0$: work **done on** the system (compression, $dV < 0$).
   - $\Delta U > 0$: internal energy **increases** (temperature rises for ideal gas); $\Delta U < 0$: internal energy decreases.
   - **First Law of Thermodynamics:**
     $$Q = \Delta U + W \quad \text{or differentially} \quad dQ = dU + dW$$
   - Rate (power) form: $\frac{dQ}{dt} = \frac{dU}{dt} + \frac{dW}{dt}$ (units: watts, $\text{J/s}$).

2. **Mechanical Work from a $P$-$V$ Indicator Diagram:**
   - When a piston of area $A$ moves outward by $dx$ against equilibrium gas pressure $P$, force is $F = PA$ and work done *by* the gas is $dW = F\,dx = P(A\,dx) = P\,dV$.
   - Over a finite quasi-static path from $V_1$ to $V_2$: $W = \int_{V_1}^{V_2} P\,dV$, which is the **signed area under the $P$-$V$ curve** projected onto the **$V$-axis**.
   - If the arrow goes right ($V$ increases), $W > 0$; if left ($V$ decreases), $W < 0$.
   - **Careful with phase change!** When ice melts at $273\text{ K}$ and $1\text{ atm}$, liquid water is *denser* than ice, so volume *decreases* ($\Delta V < 0$). Thus work done by the ice-water system is *negative*—meaning **positive work is done ON the ice-water system by the atmosphere**.

3. **State Function vs Path Function:**
   - $\Delta U = U_f - U_i$ depends **only on the initial and final states**, never on the path!
   - Both $Q$ and $W$ depend on the intermediate path on the $P$-$V$ diagram.

4. **Cyclic Process:**
   - The system returns to its starting state $(P_i, V_i, T_i)$, so $\Delta U_{\text{cycle}} = 0$.
   - First law over one full cycle gives: $Q_{\text{net}} = W_{\text{net}}$!
   - **Geometry rule on a standard $P$-$V$ plot ($P$ on $y$-axis, $V$ on $x$-axis):**
     - **Clockwise loop** $\implies W_{\text{net}} = +(\text{area enclosed by loop}) > 0$ (net heat absorbed, heat engine).
     - **Anticlockwise loop** $\implies W_{\text{net}} = -(\text{area enclosed by loop}) < 0$ (net work done on gas, net heat rejected).
   - **Axes flip alert:** If $V$ is plotted on the $y$-axis and $P$ on the $x$-axis, clockwise and anticlockwise signs reverse!

5. **Common Loop Areas:**
   - Rectangle: $W = \pm (\Delta P)(\Delta V)$.
   - Triangle: $W = \pm \frac{1}{2} (\Delta P)(\Delta V)$.
   - Ellipse / Circle on scaled $P$-$V$ axes: $W = \pm \pi a b = \pm \frac{\pi}{4}(P_{\max} - P_{\min})(V_{\max} - V_{\min})$, where $a = \frac{\Delta P}{2}$ and $b = \frac{\Delta V}{2}$ are the semi-axes in SI units (Pa and $\text{m}^3$).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr82" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr82g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
    <marker id="arr82r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">First Law Energy Flow &amp; Cyclic P-V Sign Rule</text>
  <!-- Left: Energy Balance -->
  <rect x="78" y="88" width="128" height="68" rx="8" fill="none" stroke="#B8860B" stroke-width="2.5"/>
  <text x="142" y="116" text-anchor="middle" font-size="12" font-weight="bold" fill="#B8860B">Gas System</text>
  <text x="142" y="136" text-anchor="middle" font-size="11" fill="currentColor">ΔU = Q - W</text>
  <line x1="16" y1="122" x2="74" y2="122" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr82r)"/>
  <text x="45" y="110" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">Q (+ in)</text>
  <line x1="208" y1="122" x2="268" y2="122" stroke="#0F9D58" stroke-width="2.5" marker-end="url(#arr82g)"/>
  <text x="238" y="110" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F9D58">W (+ by)</text>
  <text x="142" y="182" text-anchor="middle" font-size="10" fill="#64748B">Q = ΔU + W (or dQ/dt = dU/dt + dW/dt)</text>
  <text x="142" y="200" text-anchor="middle" font-size="10" fill="#2563EB">Closed cycle: ΔU = 0 ⇒ Q_net = W_net</text>
  <!-- Divider -->
  <line x1="292" y1="36" x2="292" y2="225" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Two Cyclic Diagrams -->
  <!-- Clockwise -->
  <line x1="322" y1="196" x2="322" y2="48" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr82)"/>
  <line x1="322" y1="196" x2="462" y2="196" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr82)"/>
  <text x="312" y="54" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">P</text>
  <text x="462" y="212" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">V</text>
  <ellipse cx="390" cy="122" rx="46" ry="40" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="2.2"/>
  <path d="M 380 82 L 398 82" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr82g)"/>
  <path d="M 400 162 L 382 162" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr82g)"/>
  <text x="390" y="118" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">Clockwise</text>
  <text x="390" y="133" text-anchor="middle" font-size="10" fill="currentColor">W_net &gt; 0</text>
  <text x="390" y="218" text-anchor="middle" font-size="10" fill="#0F9D58">Area = +πab</text>
  <!-- Anticlockwise -->
  <line x1="490" y1="196" x2="490" y2="48" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr82)"/>
  <line x1="490" y1="196" x2="626" y2="196" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr82)"/>
  <text x="480" y="54" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">P</text>
  <text x="626" y="212" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">V</text>
  <polygon points="520,164 520,76 604,164" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="2.2"/>
  <line x1="520" y1="130" x2="520" y2="112" stroke="#DC2626" stroke-width="2" marker-start="url(#arr82r)"/>
  <line x1="556" y1="164" x2="574" y2="164" stroke="#DC2626" stroke-width="2" marker-end="url(#arr82r)"/>
  <text x="556" y="140" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">CCW</text>
  <text x="556" y="153" text-anchor="middle" font-size="10" fill="currentColor">W_net &lt; 0</text>
  <text x="558" y="218" text-anchor="middle" font-size="10" fill="#DC2626">Area = -½ΔPΔV</text>
</svg>

#### Formulas, Symbols & Conditions

- **First Law (Physics convention):** $Q = \Delta U + W$, where $W$ is work done *by* the system. (Chemistry uses $W_{\text{by}} = -W_{\text{on}}$ so $\Delta U = q + w$—never mix the two!)
- **Power form:** $\frac{dQ}{dt} = \frac{dU}{dt} + \frac{dW}{dt}$.
- **Work done by system:** $W = \int_{V_1}^{V_2} P\,dV$ (quasi-static process only).
- **Cyclic process:** $\Delta U_{\text{cycle}} = 0 \implies Q_{\text{net}} = W_{\text{net}} = \oint P\,dV$.
- **Heating a solid/liquid at constant pressure:** $Q = mc\Delta T$, $W = P_{\text{atm}}\Delta V = P_{\text{atm}} m\left(\frac{1}{\rho_2} - \frac{1}{\rho_1}\right)$, $\Delta U = Q - W$.

#### Common Mistakes & Traps

- **Mixing Physics and Chemistry signs:** In JEE Physics, $W = +P\Delta V$ (expansion positive), so $\Delta U = Q - W$. Read carefully whether a problem asks for "work done *by* the gas" or "work done *on* the gas."
- **Assuming adding heat MUST raise temperature:** False! In isothermal expansion ($Q = W, \Delta T = 0$) or phase change (boiling water at $100^\circ\text{C}$), heat enters with zero temperature rise.
- **Confusing diameter with radius in circular/elliptical $P$-$V$ loops:** On a loop from $P_1$ to $P_2$ and $V_1$ to $V_2$, the enclosed area is $\frac{\pi}{4}(P_2-P_1)(V_2-V_1)$, NOT $\pi(P_2-P_1)(V_2-V_1)$!
- **Ignoring axis units:** Pressure in $\text{kPa}$ ($10^3\text{ Pa}$) or $\text{atm}$ ($10^5\text{ Pa}$) and volume in $\text{L}$ ($10^{-3}\text{ m}^3$) or $\text{cm}^3$ ($10^{-6}\text{ m}^3$) must be converted to SI before multiplying.

#### JEE Main Speed Shortcuts

- **Unit product cheat sheet:** $\text{kPa} \times \text{L} = 10^3 \times 10^{-3} = 1\text{ J}$! Similarly, $\text{atm} \times \text{L} \approx 101.3\text{ J}$ and $\text{kPa} \times \text{cm}^3 = 10^{-3}\text{ J}$.
- **Quick loop sign:** Trace the upper path first—if the upper path moves *right* (higher $P$ while expanding), the loop is clockwise and $W_{\text{net}} > 0$.
- **Solid/liquid $\Delta U$:** Expansion work $P_{\text{atm}}\Delta V$ is usually tiny compared to $mc\Delta T$, so subtract it accurately only when options sit close together (like $268800$ vs $268799.2$).

### Solved Examples (Topic 8.2)

#### Example 1 (Class 10 Foundation — Basic First Law Balance)
A gas absorbs $400\text{ J}$ of heat and expands, doing $150\text{ J}$ of work against an external piston. Find $\Delta U$. If instead $150\text{ J}$ of work is done *on* the gas while $400\text{ J}$ of heat leaves the gas, find $\Delta U$.

- **Solution:**
  1. Case 1: $Q = +400\text{ J}$, $W = +150\text{ J} \implies \Delta U = Q - W = 400 - 150 = +250\text{ J}$ (internal energy rises).
  2. Case 2: $Q = -400\text{ J}$, $W = -150\text{ J} \implies \Delta U = (-400) - (-150) = -250\text{ J}$ (internal energy drops).

#### Example 2 (Concept Check — Path Independence of $\Delta U$)
Along path $ACB$, a system absorbs $80\text{ J}$ of heat and does $30\text{ J}$ of work. Along another path $ADB$ between the same states $A$ and $B$, the system does $10\text{ J}$ of work. How much heat enters along $ADB$?

- **Solution:**
  1. From path $ACB$: $\Delta U_{AB} = Q - W = 80 - 30 = +50\text{ J}$.
  2. Internal energy is a state function, so $\Delta U_{AB}$ along $ADB$ is still $+50\text{ J}$.
  3. Along $ADB$: $Q_{ADB} = \Delta U_{AB} + W_{ADB} = 50 + 10 = 60\text{ J}$.

#### Example 3 (Intermediate — Rectangular Cycle with Unit Conversion)
An ideal gas runs clockwise around a rectangle in a $P$-$V$ diagram with corners $(100\text{ kPa}, 2\text{ L})$, $(400\text{ kPa}, 2\text{ L})$, $(400\text{ kPa}, 5\text{ L})$, and $(100\text{ kPa}, 5\text{ L})$. Find net work done and net heat absorbed per cycle.

- **Solution:**
  1. $\Delta P = 400 - 100 = 300\text{ kPa}$, $\Delta V = 5 - 2 = 3\text{ L}$.
  2. Using $\text{kPa}\cdot\text{L} = \text{J}$ and clockwise sign ($+$): $W_{\text{net}} = +300 \times 3 = +900\text{ J}$.
  3. Since the process is cyclic, $\Delta U = 0 \implies Q_{\text{net}} = W_{\text{net}} = +900\text{ J}$.

#### Example 4 (JEE Main Level — First Law in Rate Form)
An electric heater supplies heat to a gas system at $6000\text{ J/min}$. The system performs mechanical work at a steady rate of $90\text{ W}$. How long does it take for internal energy to rise by $2.5 \times 10^3\text{ J}$?

- **Solution:**
  1. Convert heat rate to watts: $\frac{dQ}{dt} = \frac{6000\text{ J}}{60\text{ s}} = 100\text{ W}$.
  2. First law rate form: $\frac{dU}{dt} = \frac{dQ}{dt} - \frac{dW}{dt} = 100 - 90 = 10\text{ W}$.
  3. Time required: $\Delta t = \frac{\Delta U}{dU/dt} = \frac{2500}{10} = 250\text{ s}$.

#### Example 5 (JEE Main Level — Elliptical Cyclic $P$-$V$ Loop)
An ideal gas follows an anticlockwise elliptical cycle with $P$ varying from $200\text{ kPa}$ to $600\text{ kPa}$ and $V$ varying from $100\text{ cm}^3$ to $500\text{ cm}^3$. Take $\pi = 3.14$. Find the net heat absorbed by the system.

- **Solution:**
  1. Semi-axes: $a = \frac{(600 - 200)\times 10^3}{2} = 2\times 10^5\text{ Pa}$; $b = \frac{(500 - 100)\times 10^{-6}}{2} = 2\times 10^{-4}\text{ m}^3$.
  2. Magnitude of enclosed area: $\pi a b = 3.14 \times (2\times 10^5)(2\times 10^{-4}) = 3.14 \times 40 = 125.6\text{ J}$.
  3. Because the cycle is **anticlockwise**, $W_{\text{net}} = -125.6\text{ J}$. Since $\Delta U_{\text{cycle}} = 0$, $Q_{\text{net}} = -125.6\text{ J}$ (heat rejected is $125.6\text{ J}$).

### Try These (Topic 8.2)

1. **[Conceptual]** In Physics convention ($Q = \Delta U + W$), when a gas is compressed while losing heat to the surroundings:
a) $Q > 0, W > 0$
b) $Q < 0, W < 0$
c) $Q > 0, W < 0$
d) $Q < 0, W > 0$

2. **[Conceptual]** Which of the following depends **only** on the initial and final equilibrium states of a system?
a) Heat transferred ($Q$)
b) Work done ($W$)
c) Change in internal energy ($\Delta U$)
d) Area under the $P$-$V$ curve

3. **[Conceptual]** A thermodynamic system goes through a cyclic process in which the $P$-$V$ loop (with $P$ on $y$-axis, $V$ on $x$-axis) is traced clockwise. Which statement is true?
a) $\Delta U > 0$ and $W = 0$
b) $\Delta U = 0$ and $Q_{\text{net}} > 0$
c) $\Delta U = 0$ and $Q_{\text{net}} < 0$
d) $\Delta U < 0$ and $W > 0$

4. **[Conceptual]** A gas performs $120\text{ J}$ of work while its internal energy decreases by $50\text{ J}$. The heat transferred to the gas is:
a) $+170\text{ J}$
b) $+70\text{ J}$
c) $-70\text{ J}$
d) $-170\text{ J}$

5. **[Conceptual]** When $1\text{ kg}$ of water boils into steam at $100^\circ\text{C}$ and $1\text{ atm}$, its temperature remains constant while absorbing latent heat $L_v$. Therefore:
a) $\Delta U = 0$ and $W = L_v$
b) $Q = L_v$, $W > 0$, and $\Delta U = L_v - W > 0$
c) $Q = 0$ and $\Delta U = -W$
d) $W < 0$ and $\Delta U > L_v$

6. **[Conceptual]** An ideal gas traces a triangular loop with vertices $(P_0, V_0)$, $(3P_0, V_0)$, and $(P_0, 4V_0)$ in the anticlockwise direction on a $P$-$V$ diagram. Net work done by the gas is:
a) $+3P_0 V_0$
b) $-3P_0 V_0$
c) $+6P_0 V_0$
d) $-6P_0 V_0$

7. **[Conceptual]** One mole of a monoatomic gas absorbs $Q$ joules of heat and its temperature increases by $\Delta T$ while doing work $W$. If $W = \frac{1}{4}Q$, then $Q$ equals:
a) $2R\Delta T$
b) $\frac{3}{2}R\Delta T$
c) $3R\Delta T$
d) $\frac{5}{2}R\Delta T$

8. **[Conceptual]** A gas is taken from state $A$ to state $B$ along a vertical line upward on a $P$-$V$ diagram (volume unchanged, pressure rises). The work done by the gas is:
a) Positive
b) Negative
c) Zero
d) Equal to $P_{\text{avg}} V$

9. **[Conceptual]** What is the work equivalent of $1\text{ kPa} \times 1\text{ L}$?
a) $10^{-3}\text{ J}$
b) $1\text{ J}$
c) $10^3\text{ J}$
d) $10^6\text{ J}$

10. **[Conceptual]** A system undergoes a circular cycle in the $P$-$V$ plane spanning $P \in [100, 300]\text{ kPa}$ and $V \in [1, 3]\text{ L}$ clockwise. The net heat absorbed is:
a) $100\pi\text{ J}$
b) $200\pi\text{ J}$
c) $400\pi\text{ J}$
d) $50\pi\text{ J}$

11. **[JEE Main 2025 Apr]** During the melting of a slab of ice at $273\text{ K}$ at atmospheric pressure:
a) Internal energy of ice-water system remains unchanged
b) Positive work is done by the ice-water system on the atmosphere
c) Internal energy of the ice-water system decreases
d) Positive work is done on the ice-water system by the atmosphere

12. **[JEE Main 2026 Jan — 24 January Shift 1]** Density of water at $4^\circ\text{C}$ and $20^\circ\text{C}$ are $1000\text{ kg/m}^3$ and $998\text{ kg/m}^3$ respectively. The increase in internal energy of $4\text{ kg}$ of water when it is heated from $4^\circ\text{C}$ to $20^\circ\text{C}$ is (specific heat capacity of water $= 4200\text{ J kg}^{-1}\text{ K}^{-1}$ and $1$ atmospheric pressure $= 10^5\text{ Pa}$):
a) $234699.2\text{ J}$
b) $315826.2\text{ J}$
c) $258700.8\text{ J}$
d) $268799.2\text{ J}$

13. **[JEE Main 2024 Apr — 06 April Shift 2]** A total of $48\text{ J}$ heat is given to one mole of helium kept in a cylinder. The temperature of helium increases by $2^\circ\text{C}$. The work done by the gas is (given $R = 8.3\text{ J K}^{-1}\text{ mol}^{-1}$):
a) $24.9\text{ J}$
b) $72.9\text{ J}$
c) $48\text{ J}$
d) $23.1\text{ J}$

14. **[JEE Main 2023 Apr — 06 April Shift 1]** A source supplies heat to a system at the rate of $1000\text{ W}$. If the system performs work at a rate of $200\text{ W}$, the rate at which internal energy of the system increases is:
a) $600\text{ W}$
b) $800\text{ W}$
c) $500\text{ W}$
d) $1200\text{ W}$

15. **[JEE Main 2023 Apr — 08 April Shift 1]** Given below are two statements: Statement I: If heat is added to a system, its temperature must increase. Statement II: If positive work is done by a system in a thermodynamic process, its volume must increase. Choose the correct answer:
a) Statement I is true but Statement II is false
b) Both Statement I and Statement II are false
c) Both Statement I and Statement II are true
d) Statement I is false but Statement II is true

### Answer Key (Topic 8.2)

1. b
2. c
3. b
4. b
5. b
6. b
7. a
8. c
9. b
10. a
11. d
12. d
13. d
14. b
15. d

### Step-by-Step Solutions (Topic 8.2)

1. **b:** Losing heat means $Q < 0$; compression ($\Delta V < 0$) means work done by the gas is $W < 0$.
2. **c:** Internal energy $U$ is a state function, so $\Delta U = U_f - U_i$ is completely path-independent.
3. **b:** Every cycle returns to the start so $\Delta U = 0$. Clockwise loop gives $W_{\text{net}} > 0$, hence $Q_{\text{net}} = W_{\text{net}} > 0$.
4. **b:** $Q = \Delta U + W = (-50) + 120 = +70\text{ J}$.
5. **b:** Latent heat $Q = L_v$ is absorbed while liquid expands strongly into steam ($W = P\Delta V > 0$), and the remaining energy increases molecular potential energy ($\Delta U = L_v - W > 0$).
6. **b:** Area $= \frac{1}{2}(3P_0 - P_0)(4V_0 - V_0) = \frac{1}{2}(2P_0)(3V_0) = 3P_0 V_0$. Anticlockwise gives $W_{\text{net}} = -3P_0 V_0$.
7. **a:** $\Delta U = Q - W = \frac{3}{4}Q$. For 1 mol monoatomic gas, $\Delta U = \frac{3}{2}R\Delta T$. Equating: $\frac{3}{4}Q = \frac{3}{2}R\Delta T \implies Q = 2R\Delta T$.
8. **c:** Along a vertical line on a $P$-$V$ plot, $dV = 0$, so $W = \int P\,dV = 0$.
9. **b:** $1\text{ kPa} \times 1\text{ L} = (10^3\text{ Pa})(10^{-3}\text{ m}^3) = 1\text{ Pa}\cdot\text{m}^3 = 1\text{ J}$.
10. **a:** Semi-axes: $a = \frac{200\text{ kPa}}{2} = 100\text{ kPa}$, $b = \frac{2\text{ L}}{2} = 1\text{ L}$. Area $= \pi a b = 100\pi\text{ J}$ (positive since clockwise).
11. **d:** Water has higher density than ice, so volume shrinks during melting ($\Delta V < 0$). Hence work done *by* the system is negative, meaning **positive work is done ON the ice-water system by the atmosphere** (and $Q > 0$, so $\Delta U$ increases).
12. **d:** Heat supplied: $Q = mc\Delta T = 4 \times 4200 \times (20 - 4) = 268800\text{ J}$. Volume change: $V_1 = \frac{4}{1000} = 0.004\text{ m}^3$, $V_2 = \frac{4}{998} \approx 0.004008\text{ m}^3$, $\Delta V \approx 8 \times 10^{-6}\text{ m}^3$. Work done against atmosphere: $W = 10^5 \times 8\times 10^{-6} = 0.8\text{ J}$. Therefore $\Delta U = Q - W = 268800 - 0.8 = 268799.2\text{ J}$.
13. **d:** Helium is monoatomic ($C_V = \frac{3}{2}R$). $\Delta U = nC_V\Delta T = 1 \times \frac{3}{2}(8.3)(2) = 24.9\text{ J}$. By the first law, $W = Q - \Delta U = 48 - 24.9 = 23.1\text{ J}$.
14. **b:** $\frac{dU}{dt} = \frac{dQ}{dt} - \frac{dW}{dt} = 1000 - 200 = 800\text{ W}$.
15. **d:** Statement I is false because added heat can be completely converted into work (isothermal expansion) or latent heat (phase change) with constant temperature. Statement II is true in a simple compressible process since $W = \int P\,dV > 0$ requires volume increase ($dV > 0$, as $P > 0$).

---

## Topic 8.3: Isobaric, Isochoric & Isothermal Processes

### Full Detailed Explanation

#### Everyday Intuition

Three simple thermodynamic processes govern most textbook machines:
- **Isochoric ($V$ constant):** Heating air inside a sealed metal pressure cooker lid locked shut—volume cannot move, so **zero work** is done and pressure shoots up directly with kelvin temperature.
- **Isobaric ($P$ constant):** Boiling or warming gas under a light, freely sliding piston exposed to constant atmospheric pressure—the piston moves smoothly so part of the heat raises temperature and part pushes the piston out.
- **Isothermal ($T$ constant):** Slowly compressing or expanding a gas inside a thin copper cylinder immersed in a huge water bath—heat enters or leaves slowly so temperature stays locked, meaning $\Delta U = 0$.

#### Step-by-Step Concept Mechanism

1. **Isochoric Process (Constant Volume, $V = \text{const}$):**
   - Gas law: $\frac{P}{T} = \text{const}$ (Gay-Lussac's law; $P$-$T$ graph is a straight line passing through origin $0\text{ K}$).
   - Work done: $dV = 0 \implies W = 0$.
   - First law: $Q = \Delta U = n C_V \Delta T = \frac{f}{2} nR\Delta T = \frac{f}{2} V\Delta P$.
   - Molar heat capacity: $C = C_V$. $P$-$V$ graph is a **vertical line**.

2. **Isobaric Process (Constant Pressure, $P = \text{const}$):**
   - Gas law: $\frac{V}{T} = \text{const}$ (Charles's law; $V$-$T$ slope $= \frac{nR}{P}$, so **smaller slope means higher pressure $P$**!).
   - Work done: $W = P(V_2 - V_1) = nR(T_2 - T_1)$.
   - Internal energy change: $\Delta U = nC_V\Delta T = \frac{f}{2} nR\Delta T$.
   - Heat absorbed: $Q = nC_P\Delta T = \left(\frac{f}{2} + 1\right)nR\Delta T = \frac{f+2}{2} P\Delta V$.
   - **Golden Partition Ratios (huge JEE Main favorite!):**
     $$\frac{\Delta U}{W} = \frac{f}{2} = \frac{1}{\gamma - 1}, \qquad \frac{Q}{W} = \frac{f+2}{2} = \frac{\gamma}{\gamma - 1}, \qquad \frac{Q}{\Delta U} = \frac{C_P}{C_V} = \gamma$$
     Check for **monoatomic** ($f=3, \gamma=5/3$): $Q : \Delta U : W = 5 : 3 : 2$.
     Check for **rigid diatomic** ($f=5, \gamma=7/5$): $Q : \Delta U : W = 7 : 5 : 2$.
     Check for **non-linear polyatomic** ($f=6, \gamma=4/3$): $Q : \Delta U : W = 4 : 3 : 1$.
   - $P$-$V$ graph is a **horizontal line**.

3. **Isothermal Process (Constant Temperature, $T = \text{const}$):**
   - Gas law: $PV = nRT = \text{const}$ (Boyle's law; $P$-$V$ curve is a **rectangular hyperbola**).
   - Internal energy change: $\Delta T = 0 \implies \Delta U = 0$.
   - First law: $Q = W$.
   - Work done (integrating $P = nRT/V$):
     $$W = \int_{V_1}^{V_2} \frac{nRT}{V}\,dV = nRT \ln\!\left(\frac{V_2}{V_1}\right) = nRT \ln\!\left(\frac{P_1}{P_2}\right) = 2.303\,nRT\log_{10}\!\left(\frac{V_2}{V_1}\right)$$
   - Slope of $P$-$V$ curve: $\left(\frac{dP}{dV}\right)_T = -\frac{P}{V}$.
   - Molar heat capacity: $C = \frac{Q}{n\Delta T} \to \infty$ (heat enters with $\Delta T = 0$).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr83" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr83b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Isobaric, Isochoric &amp; Isothermal Paths (P-V) and V-T Isobars</text>
  <!-- Left: P-V plot -->
  <line x1="60" y1="205" x2="60" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr83)"/>
  <line x1="60" y1="205" x2="295" y2="205" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr83)"/>
  <text x="48" y="48" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">P</text>
  <text x="295" y="222" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">V</text>
  <!-- Starting point -->
  <circle cx="110" cy="95" r="4.5" fill="#B8860B"/>
  <text x="101" y="88" text-anchor="end" font-size="10" fill="#B8860B">A(P₀,V₀)</text>
  <!-- Isobaric horizontal -->
  <line x1="114" y1="95" x2="248" y2="95" stroke="#0F9D58" stroke-width="2.5"/>
  <polygon points="248,95 238,90 238,100" fill="#0F9D58"/>
  <text x="186" y="84" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">Isobaric (P=const, W=PΔV)</text>
  <!-- Isothermal hyperbola -->
  <path d="M 112 97 Q 158 152 248 168" fill="none" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr83b)"/>
  <text x="215" y="152" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Isothermal</text>
  <text x="215" y="164" text-anchor="middle" font-size="9" fill="#2563EB">PV=const, ΔU=0</text>
  <!-- Isochoric vertical -->
  <line x1="110" y1="99" x2="110" y2="184" stroke="#DC2626" stroke-width="2.5"/>
  <polygon points="110,188 105,178 115,178" fill="#DC2626"/>
  <text x="118" y="176" text-anchor="start" font-size="10" font-weight="bold" fill="#DC2626">Isochoric (W=0)</text>
  <!-- Divider -->
  <line x1="330" y1="36" x2="330" y2="225" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: V-T plot for two isobars -->
  <line x1="378" y1="205" x2="378" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr83)"/>
  <line x1="378" y1="205" x2="610" y2="205" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr83)"/>
  <text x="366" y="48" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">V</text>
  <text x="610" y="222" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">T (K)</text>
  <line x1="378" y1="205" x2="548" y2="56" stroke="#2563EB" stroke-width="2.3"/>
  <line x1="378" y1="205" x2="588" y2="118" stroke="#0F9D58" stroke-width="2.3"/>
  <text x="530" y="54" text-anchor="end" font-size="11" font-weight="bold" fill="#2563EB">P₂ (lower P)</text>
  <text x="594" y="114" text-anchor="end" font-size="11" font-weight="bold" fill="#0F9D58">P₁ (higher P)</text>
  <text x="498" y="176" text-anchor="middle" font-size="10" fill="#B8860B">Slope = nR/P ⇒ P₁ &gt; P₂</text>
  <text x="494" y="191" text-anchor="middle" font-size="9" fill="#64748B">(Steeper V-T line = lower pressure)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Isochoric ($V = \text{const}$):** $W = 0$, $Q = \Delta U = nC_V\Delta T$, $P/T = \text{const}$, $C = C_V$.
- **Isobaric ($P = \text{const}$):** $W = P\Delta V = nR\Delta T$, $\Delta U = nC_V\Delta T$, $Q = nC_P\Delta T$, $V/T = \text{const}$, $C = C_P$.
- **Isothermal ($T = \text{const}$):** $\Delta U = 0$, $Q = W = nRT\ln(V_2/V_1) = nRT\ln(P_1/P_2)$, $PV = \text{const}$, $C = \infty$.
- **Isobaric ratios:** $\frac{Q}{\Delta U} = \gamma$, $\frac{W}{Q} = 1 - \frac{1}{\gamma} = \frac{2}{f+2}$, $\frac{\Delta U}{Q} = \frac{1}{\gamma} = \frac{f}{f+2}$.
- **Useful logarithms:** $\ln 2 \approx 0.693$, $\ln 3 \approx 1.099$, $\ln 4 = 2\ln 2 \approx 1.386$.

#### Common Mistakes & Traps

- **Using $C_P$ instead of $C_V$ for $\Delta U$ in an isobaric process:** Even when pressure is constant, $\Delta U$ is *always* $nC_V\Delta T$ (never $nC_P\Delta T$). The extra $nR\Delta T$ is the work $W$!
- **Forgetting $C_V = C_P - R$:** When a problem gives $C_P = 7\text{ cal/mol}\cdot^\circ\text{C}$ and $R = 2$, subtract $R$ immediately to get $C_V = 5$.
- **Mixing up $P_1/P_2$ vs $P_2/P_1$ in isothermal work:** Expansion gives $V_2 > V_1 \implies P_2 < P_1$, so $W = nRT\ln(V_2/V_1) = nRT\ln(P_1/P_2) > 0$.
- **Reading steeper $V$-$T$ line as higher pressure:** False! Since $V = (nR/P)T$, pressure sits in the *denominator* of the slope, so the **lower** line has the **higher** pressure.

#### JEE Main Speed Shortcuts

- **Magic $Q:\Delta U:W$ ratios for isobaric processes:**
  - Monoatomic: $5 : 3 : 2$ (e.g., if $W = 100\text{ J}$, $\Delta U = 150\text{ J}$, $Q = 250\text{ J}$ instantly!).
  - Diatomic: $7 : 5 : 2$ (if $W = 100\text{ J}$, $\Delta U = 250\text{ J}$, $Q = 350\text{ J}$ instantly!).
  - Polyatomic (non-linear): $4 : 3 : 1$ (if $W = 100\text{ J}$, $\Delta U = 300\text{ J}$, $Q = 400\text{ J}$ instantly!).
- **Recognizing isochoric hidden in prose:** "Pressure increases linearly with absolute temperature" ($P = kT$) means $V = \text{const}$ immediately.

### Solved Examples (Topic 8.3)

#### Example 1 (Class 10 Foundation — Isochoric Heating)
$5\text{ mol}$ of nitrogen (rigid diatomic, $C_V = \frac{5}{2}R$) is heated at constant volume from $20^\circ\text{C}$ to $60^\circ\text{C}$. Find $W$, $\Delta U$, and $Q$ in terms of $R$.

- **Solution:**
  1. Constant volume $\implies W = 0$.
  2. $\Delta T = 60 - 20 = 40\text{ K}$.
  3. $\Delta U = nC_V\Delta T = 5 \times \frac{5}{2}R \times 40 = 500R$.
  4. $Q = \Delta U + W = 500R$.

#### Example 2 (Concept Check — Isothermal Expansion)
$2\text{ mol}$ of an ideal gas at $27^\circ\text{C}$ expands isothermally from $10\text{ L}$ to $40\text{ L}$. Find $\Delta U$, $W$, and $Q$. Take $R = 8.3\text{ J mol}^{-1}\text{ K}^{-1}$ and $\ln 2 = 0.693$.

- **Solution:**
  1. $T = 300\text{ K}$. Isothermal $\implies \Delta U = 0$.
  2. $W = nRT\ln(V_2/V_1) = 2 \times 8.3 \times 300 \times \ln 4 = 4980 \times (2 \times 0.693) \approx 6902\text{ J}$.
  3. $Q = \Delta U + W \approx 6902\text{ J}$.

#### Example 3 (Intermediate — Isobaric Fraction Shortcut)
A monoatomic gas expands isobarically, absorbing $500\text{ J}$ of heat. Find the work done by the gas and the rise in its internal energy.

- **Solution:**
  1. Use the monoatomic ratio $Q : \Delta U : W = 5 : 3 : 2$.
  2. $\Delta U = \frac{3}{5} \times 500 = 300\text{ J}$.
  3. $W = \frac{2}{5} \times 500 = 200\text{ J}$ (check: $300 + 200 = 500\text{ J}$).

#### Example 4 (JEE Main Level — Light Piston Displacement)
One mole of helium ($C_V = \frac{3}{2}R$) sits under a light frictionless piston of area $20\text{ cm}^2$ exposed to atmospheric pressure $10^5\text{ Pa}$. Heat $100\text{ J}$ is supplied slowly so temperature increases by $4\text{ K}$. Take $R = 8.3\text{ J mol}^{-1}\text{ K}^{-1}$. Find the distance moved by the piston.

- **Solution:**
  1. Light movable piston $\implies$ isobaric at $P = 10^5\text{ Pa}$.
  2. $\Delta U = nC_V\Delta T = 1 \times 1.5 \times 8.3 \times 4 = 49.8\text{ J}$.
  3. $W = Q - \Delta U = 100 - 49.8 = 50.2\text{ J}$.
  4. $W = P A d \implies d = \frac{50.2}{10^5 \times 20\times 10^{-4}} = \frac{50.2}{200} = 0.251\text{ m} = 25.1\text{ cm}$.

#### Example 5 (JEE Main Level — 3-Step Cyclic Heat Exchange)
An ideal gas at $(P_0, V_0)$ expands isothermally to $4V_0$, is compressed isobarically back to $V_0$, and is heated isochorically back to $(P_0, V_0)$. Find the net heat exchanged in the cycle.

- **Solution:**
  1. Step 1 (isothermal $V_0 \to 4V_0$): $W_1 = P_0 V_0 \ln 4 = 2 P_0 V_0 \ln 2$.
  2. End of Step 1 has pressure $P_1 = \frac{P_0}{4}$ (since $PV = P_0 V_0$).
  3. Step 2 (isobaric at $P_0/4$, $4V_0 \to V_0$): $W_2 = \frac{P_0}{4}(V_0 - 4V_0) = -\frac{3}{4}P_0 V_0 = -0.75 P_0 V_0$.
  4. Step 3 (isochoric): $W_3 = 0$.
  5. Cycle gives $\Delta U = 0 \implies Q_{\text{net}} = W_1 + W_2 + W_3 = P_0 V_0(2\ln 2 - 0.75)$.

### Try These (Topic 8.3)

1. **[Conceptual]** In an isochoric process, the molar heat capacity of an ideal gas equals:
a) $C_P$
b) $C_V$
c) $0$
d) $\infty$

2. **[Conceptual]** In an isothermal process for an ideal gas, the molar heat capacity is:
a) $0$
b) $C_V$
c) $C_P$
d) $\infty$

3. **[Conceptual]** A rigid diatomic gas expands isobarically, doing $40\text{ J}$ of work. How much heat is absorbed?
a) $100\text{ J}$
b) $140\text{ J}$
c) $80\text{ J}$
d) $60\text{ J}$

4. **[Conceptual]** For a monoatomic gas undergoing an isobaric process, what fraction of supplied heat goes into increasing internal energy?
a) $2/5$
b) $3/5$
c) $5/7$
d) $3/4$

5. **[Conceptual]** During an isothermal compression of an ideal gas from volume $2V$ to $V$ at temperature $T$:
a) Heat is absorbed by the gas
b) Internal energy increases
c) Heat equal to $nRT\ln 2$ is rejected by the gas
d) Work done by the gas is $+nRT\ln 2$

6. **[Conceptual]** Two isobars at pressures $P_1$ and $P_2$ are drawn on a $V$-$T$ diagram ($V$ on $y$-axis, $T$ on $x$-axis) for the same mass of ideal gas. If line 1 is steeper than line 2:
a) $P_1 > P_2$
b) $P_1 < P_2$
c) $P_1 = P_2$
d) Cannot be compared

7. **[Conceptual]** In an isobaric process, if the volume of $1\text{ mol}$ of gas changes from $V$ to $2V$ at pressure $P$, then $W$ is:
a) $PV\ln 2$
b) $2PV$
c) $PV$
d) $0$

8. **[Conceptual]** An ideal gas expands from $V_0$ to $3V_0$ either (1) isobarically at $P_0$ or (2) isothermally starting from $(P_0, V_0)$. Comparing work done:
a) $W_{\text{isobaric}} > W_{\text{isothermal}}$
b) $W_{\text{isobaric}} < W_{\text{isothermal}}$
c) $W_{\text{isobaric}} = W_{\text{isothermal}}$
d) $W_{\text{isothermal}} = 0$

9. **[Conceptual]** Heating $2\text{ mol}$ of helium at constant volume from $300\text{ K}$ to $350\text{ K}$ requires heat equal to:
a) $100R$
b) $150R$
c) $250R$
d) $300R$

10. **[Conceptual]** The slope of an isothermal curve on a $P$-$V$ diagram at point $(P, V)$ is:
a) $+P/V$
b) $-P/V$
c) $-\gamma P/V$
d) $0$

11. **[JEE Main 2026 Jan — 21 January Shift 2]** A diatomic gas ($\gamma = 1.4$) does $100\text{ J}$ of work when it is expanded isobarically. Then the heat given to the gas is:
a) $250\text{ J}$
b) $300\text{ J}$
c) $350\text{ J}$
d) $490\text{ J}$

12. **[JEE Main 2026 Jan — 21 January Shift 1]** $10\text{ mol}$ of oxygen is heated at constant volume from $30^\circ\text{C}$ to $40^\circ\text{C}$. The change in the internal energy of the gas is (given $C_P = 7\text{ cal/mol}\cdot^\circ\text{C}$ and $R = 2\text{ cal/mol}\cdot^\circ\text{C}$):
a) $350\text{ cal}$
b) $500\text{ cal}$
c) $700\text{ cal}$
d) $200\text{ cal}$

13. **[JEE Main 2025 Jan]** An ideal gas goes from an initial state to a final state. During the process, the pressure of gas increases linearly with temperature. Consider: (A) The work done by gas during the process is zero. (B) The heat added to gas is different from change in its internal energy. (C) The volume of the gas is increased. (D) The internal energy of the gas is increased. (E) The process is isochoric. Choose the correct answer:
a) E Only
b) A, B, C, D Only
c) A, D, E Only
d) A, C Only

14. **[JEE Main 2025 Jan]** A container of fixed volume contains a gas at $27^\circ\text{C}$. To double the pressure of the gas, the temperature of gas should be raised to:
a) $54^\circ\text{C}$
b) $300^\circ\text{C}$
c) $327^\circ\text{C}$
d) $600^\circ\text{C}$

15. **[JEE Main 2025 Jan]** The temperature of $1\text{ mol}$ of an ideal monoatomic gas is increased by $50^\circ\text{C}$ at constant pressure. The total heat added and change in internal energy are $E_1$ and $E_2$, respectively. If $\frac{E_1}{E_2} = \frac{x}{9}$, then the value of $x$ is:
a) $9$
b) $12$
c) $15$
d) $18$

### Answer Key (Topic 8.3)

1. b
2. d
3. b
4. b
5. c
6. b
7. c
8. a
9. b
10. b
11. c
12. b
13. c
14. c
15. c

### Step-by-Step Solutions (Topic 8.3)

1. **b:** At constant volume, $W = 0$ so $Q = nC_V\Delta T$; molar heat capacity is $C_V$.
2. **d:** In an isothermal process, $\Delta T = 0$ while $Q = W \neq 0$, so $C = \frac{Q}{n\Delta T} = \infty$.
3. **b:** Rigid diatomic has $Q : W = 7 : 2$, so $Q = \frac{7}{2} \times 40 = 140\text{ J}$.
4. **b:** Monoatomic ratio $Q : \Delta U : W = 5 : 3 : 2$, so $\frac{\Delta U}{Q} = \frac{3}{5}$.
5. **c:** Compression makes $W = nRT\ln(V/2V) = -nRT\ln 2$. Since $\Delta U = 0$, $Q = W = -nRT\ln 2$, so heat $nRT\ln 2$ is rejected.
6. **b:** $V = \left(\frac{nR}{P}\right)T$. Steeper slope means larger $nR/P$, hence smaller pressure ($P_1 < P_2$).
7. **c:** $W = P(V_2 - V_1) = P(2V - V) = PV$.
8. **a:** Starting from $(P_0, V_0)$, pressure stays at $P_0$ in isobaric expansion but drops as $1/V$ in isothermal expansion, so the area under the isobaric line ($2P_0 V_0$) is larger than under the hyperbola ($P_0 V_0 \ln 3 \approx 1.1 P_0 V_0$).
9. **b:** Helium is monoatomic ($C_V = \frac{3}{2}R$). $Q = nC_V\Delta T = 2 \times \frac{3}{2}R \times 50 = 150R$.
10. **b:** Differentiating $PV = \text{const}$ gives $P\,dV + V\,dP = 0 \implies \frac{dP}{dV} = -\frac{P}{V}$.
11. **c:** For diatomic gas ($\gamma = 1.4$), $C_V = \frac{5}{2}R$ and $C_P = \frac{7}{2}R$. Given $W = nR\Delta T = 100\text{ J}$, we get $\Delta U = \frac{5}{2}(100) = 250\text{ J}$ and $Q = \Delta U + W = 350\text{ J}$.
12. **b:** $C_V = C_P - R = 7 - 2 = 5\text{ cal/mol}\cdot^\circ\text{C}$. $\Delta U = nC_V\Delta T = 10 \times 5 \times (40 - 30) = 500\text{ cal}$.
13. **c:** $P \propto T$ implies $V = \text{const}$ (isochoric, so E is true), hence $W = 0$ (A is true) and $Q = \Delta U$ (B is false, C is false). Since $P$ and $T$ increase, $\Delta U = nC_V\Delta T > 0$ (D is true). Correct: A, D, E only.
14. **c:** $T_1 = 27 + 273 = 300\text{ K}$. At fixed volume, $P_2 = 2P_1 \implies T_2 = 2T_1 = 600\text{ K} = 327^\circ\text{C}$.
15. **c:** For isobaric heating, $\frac{E_1}{E_2} = \frac{nC_P\Delta T}{nC_V\Delta T} = \gamma$. For monoatomic gas, $\gamma = \frac{5}{3} = \frac{x}{9} \implies x = 15$.

---

## Topic 8.4: Adiabatic & Polytropic Processes

### Full Detailed Explanation

#### Everyday Intuition

Pump up a bicycle tire rapidly for thirty seconds and touch the bottom of the metal pump—it feels noticeably **hot**! Why? Because the compression happens so fast that air has almost no time to leak heat to the surroundings ($Q \approx 0$). All the muscular work you put *in* stays trapped inside as extra internal energy, raising temperature immediately. Conversely, spray a deodorant can for five seconds and the nozzle turns **freezing cold**—the expanding gas does work by spending its own internal energy! Both are real-world **adiabatic** processes.

#### Step-by-Step Concept Mechanism

1. **Adiabatic Condition ($Q = 0$):**
   - Occurs when walls are **thermally insulated** OR the process is **sudden** (too fast for heat transfer).
   - Molar heat capacity in an adiabatic process is $C = \frac{Q}{n\Delta T} = 0$ (since $Q = 0$ while $\Delta T \neq 0$).
   - First law with $Q = 0$ gives: $0 = \Delta U + W \implies W = -\Delta U = -nC_V(T_f - T_i) = nC_V(T_i - T_f)$.
   - **Sign consequence:**
     - **Adiabatic expansion** ($W > 0$) $\implies \Delta U < 0 \implies$ gas **cools** ($T_f < T_i$).
     - **Adiabatic compression** ($W < 0$) $\implies \Delta U > 0 \implies$ gas **warms up** ($T_f > T_i$).

2. **Three Equivalent Reversible Adiabatic Relations:**
   Start from $dQ = 0 \implies nC_V\,dT + P\,dV = 0$. Substitute $P = nRT/V$ and $\gamma = C_P/C_V$ (so $R/C_V = \gamma - 1$):
   $$\frac{dT}{T} + (\gamma - 1)\frac{dV}{V} = 0 \implies TV^{\gamma-1} = \text{constant}$$
   Eliminating $T$ using $PV = nRT$ gives:
   $$PV^\gamma = \text{constant}$$
   Eliminating $V$ using $V = nRT/P$ gives:
   $$P^{1-\gamma}T^\gamma = \text{constant} \quad \Longleftrightarrow \quad \frac{T^\gamma}{P^{\gamma-1}} = \text{constant}$$
   Also differentiate $\ln P + \gamma \ln V = \text{const}$ to get the **fractional relation** and **slope**:
   $$\frac{dP}{P} = -\gamma\frac{dV}{V}, \qquad \left(\frac{dP}{dV}\right)_{\text{adiabatic}} = -\gamma \frac{P}{V} = \gamma \left(\frac{dP}{dV}\right)_{\text{isothermal}}$$
   Since $\gamma > 1$, an **adiabatic curve is always steeper than an isothermal curve** passing through the same $(P, V)$ point! Therefore, for the *same pressure rise* $\Delta P$, volume drops **less** adiabatically and **more** rapidly isothermally ($\left|\frac{dV}{dP}\right|_T = \frac{V}{P} > \frac{V}{\gamma P} = \left|\frac{dV}{dP}\right|_{\text{adia}}$).

3. **Adiabatic Work Done Formula:**
   Since $C_V = \frac{R}{\gamma - 1}$, work done *by* the gas is:
   $$W = nC_V(T_i - T_f) = \frac{nR(T_i - T_f)}{\gamma - 1} = \frac{P_i V_i - P_f V_f}{\gamma - 1} = \frac{nR(T_f - T_i)}{1 - \gamma}$$
   Notice that for a given ideal gas and mole count, adiabatic work depends **only on the change in temperature ($\Delta T$)**!

4. **General Polytropic Process ($PV^x = \text{constant}$):**
   - Here $x$ is any real constant ($x = 0$ isobaric, $x = 1$ isothermal, $x = \gamma$ adiabatic, $x \to \infty$ isochoric).
   - Work done by gas: $W = \frac{P_1 V_1 - P_2 V_2}{x - 1} = \frac{nR(T_1 - T_2)}{x - 1}$ (for $x \neq 1$).
   - Molar heat capacity along the polytropic path:
     $$C = C_V + \frac{R}{1 - x} = \frac{R}{\gamma - 1} - \frac{R}{x - 1}$$
   - Check: $x = 0 \implies C = C_V + R = C_P$; $x = \gamma \implies C = 0$; $x = 1 \implies C = \infty$.

5. **Free Expansion (Joule Expansion):**
   - Gas rushes into vacuum inside an insulated rigid container ($Q = 0$ and $P_{\text{ext}} = 0 \implies W = 0$).
   - By First Law: $\Delta U = 0$, so for an ideal gas $T_f = T_i$.
   - **Crucial trap:** Free expansion is **irreversible** and **adiabatic**, NOT quasi-static—so $PV^\gamma = \text{constant}$ does **NOT** apply to free expansion!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr84" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr84r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr84b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Adiabatic vs Isothermal Curves on a P-V Diagram (Same Start Point A)</text>
  <!-- Axes -->
  <line x1="65" y1="205" x2="65" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr84)"/>
  <line x1="65" y1="205" x2="365" y2="205" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr84)"/>
  <text x="53" y="48" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">P</text>
  <text x="365" y="222" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">V</text>
  <!-- Starting Point A -->
  <circle cx="170" cy="112" r="4.5" fill="#B8860B"/>
  <text x="178" y="106" text-anchor="start" font-size="10" font-weight="bold" fill="#B8860B">A (P₀, V₀)</text>
  <!-- Compression region (left of A): Adiabatic is HIGHER -->
  <path d="M 96 52 Q 125 90 170 112 Q 245 148 338 164" fill="none" stroke="#2563EB" stroke-width="2.4" marker-end="url(#arr84b)"/>
  <path d="M 118 44 Q 140 86 170 112 Q 225 162 325 190" fill="none" stroke="#DC2626" stroke-width="2.4" marker-end="url(#arr84r)"/>
  <text x="108" y="88" text-anchor="middle" font-size="9" fill="#2563EB">Iso lower</text>
  <text x="148" y="54" text-anchor="start" font-size="9" font-weight="bold" fill="#DC2626">Adia higher</text>
  <text x="275" y="140" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Isothermal (PV = c)</text>
  <text x="275" y="182" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">Adiabatic (PVᵞ = c)</text>
  <line x1="170" y1="116" x2="170" y2="205" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="170" y="218" text-anchor="middle" font-size="9" fill="#64748B">V₀</text>
  <!-- Right summary card -->
  <line x1="388" y1="40" x2="388" y2="225" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="512" y="56" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">Key Adiabatic Comparisons</text>
  <text x="404" y="80" font-size="10" fill="#DC2626">Slope ratio: (dP/dV)_adia = γ (dP/dV)_iso</text>
  <text x="404" y="102" font-size="10" fill="currentColor">Expansion (V &gt; V₀): W_iso &gt; W_adia</text>
  <text x="404" y="122" font-size="10" fill="currentColor">Compression (V &lt; V₀): P_adia &gt; P_iso</text>
  <text x="404" y="142" font-size="10" fill="#0F9D58">Ratio: P_adia / P_iso = (V₀ / V)^(γ-1)</text>
  <text x="404" y="168" font-size="10" fill="#B8860B">Polytropic PVˣ = c:</text>
  <text x="404" y="186" font-size="10" fill="currentColor">W = (P₁V₁ - P₂V₂) / (x - 1)</text>
  <text x="404" y="204" font-size="10" fill="currentColor">C = C_V + R / (1 - x)</text>
  <text x="404" y="222" font-size="9" fill="#64748B">Free expansion: Q=0, W=0, ΔU=0 (irrev.)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Reversible adiabatic equations:** $PV^\gamma = \text{const}$, $TV^{\gamma-1} = \text{const}$, $P^{1-\gamma}T^\gamma = \text{const}$ (ideal gas, quasi-static, $Q = 0$).
- **Adiabatic work (by gas):** $W = -\Delta U = nC_V(T_i - T_f) = \frac{nR(T_i - T_f)}{\gamma - 1} = \frac{P_i V_i - P_f V_f}{\gamma - 1}$.
- **Molar heat capacity (adiabatic):** $C = 0$.
- **Polytropic process ($PV^x = \text{const}$):** $W = \frac{P_1 V_1 - P_2 V_2}{x - 1}$ ($x \neq 1$), $C = \frac{R}{\gamma - 1} - \frac{R}{x - 1}$.
- **Adiabatic bulk modulus:** $B_s = -V\left(\frac{dP}{dV}\right)_s = \gamma P = \gamma B_T$.
- **Degree-of-freedom check:** $\gamma = 1 + \frac{2}{f}$; rigid diatomic $f=5 \implies \gamma = 7/5 = 1.4$; with 1 vibrational mode $f = 5+2 = 7 \implies \gamma = 9/7 \approx 1.286$ (adding modes lowers $\gamma$!).

#### Common Mistakes & Traps

- **Sign error in adiabatic work:** Expansion cools the gas ($T_f < T_i$), so $W_{\text{by}} = \frac{nR(T_i - T_f)}{\gamma - 1} > 0$, while $\Delta U = -W_{\text{by}} < 0$. Never flip $T_i - T_f$ and $T_f - T_i$!
- **Saying "adiabatic means $P$ drops slower":** Actually $P$ drops *faster* with volume ($|dP/dV|$ is $\gamma$ times larger), so for a given $\Delta P$, volume drops *less* rapidly in adiabatic than in isothermal!
- **Forgetting vibrational modes add 2 degrees of freedom each:** One vibrational mode contributes kinetic + potential energy ($f_{\text{vib}} = 2$), which increases $C_V$ and **decreases** $\gamma$.
- **Confusing $P_1 V_1 - P_2 V_2$ denominator:** For $PV^{3/2} = K$, $x = 3/2 \implies x - 1 = 1/2$, so $W = \frac{P_1 V_1 - P_2 V_2}{1/2} = 2(P_1 V_1 - P_2 V_2)$ (positive for expansion because $P_1 V_1 > P_2 V_2$).

#### JEE Main Speed Shortcuts

- **Matching $P \propto T^m$ to $\gamma$:** Rewrite $P T^{-m} = \text{const}$ and compare with $P T^{-\frac{\gamma}{\gamma-1}} = \text{const}$. Solve $\frac{\gamma}{\gamma - 1} = m \implies \gamma = \frac{m}{m - 1}$! (Example: $m = 3 \implies \gamma = \frac{3}{2}$ in two seconds!)
- **Adiabatic vs isothermal final pressure ratio (same compression $V \to V/k$):** $\frac{P_{\text{adia}}}{P_{\text{iso}}} = k^{\gamma - 1}$ directly! (Example: monoatomic $\gamma = 5/3$, $k = 8 \implies 8^{2/3} = 4$.)
- **Comparing exponents on $P$-$V$:** Always remember steeper = larger exponent $x$, so adiabatic ($\gamma > 1$) lies *above* isothermal on compression and *below* isothermal on expansion.

### Solved Examples (Topic 8.4)

#### Example 1 (Class 10 Foundation — Temperature Rise on Adiabatic Compression)
An ideal gas with $\gamma = 1.5$ starts at $27^\circ\text{C}$ and $V_1 = 900\text{ cm}^3$. It is compressed adiabatically to $V_2 = 100\text{ cm}^3$. Find the final temperature.

- **Solution:**
  1. $T_1 = 27 + 273 = 300\text{ K}$, $\gamma - 1 = 0.5$.
  2. $T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1} \implies T_2 = T_1\left(\frac{V_1}{V_2}\right)^{0.5} = 300\left(\frac{900}{100}\right)^{1/2} = 300 \times 3 = 900\text{ K} = 627^\circ\text{C}$.

#### Example 2 (Concept Check — Finding $\gamma$ from $P$-$T$ Law)
During an adiabatic process of an ideal gas, pressure varies as $P \propto T^{5/2}$. Identify the atomicity of the gas.

- **Solution:**
  1. Shortcut: $\gamma = \frac{m}{m - 1}$ with $m = \frac{5}{2}$.
  2. $\gamma = \frac{5/2}{5/2 - 1} = \frac{5/2}{3/2} = \frac{5}{3}$.
  3. Since $\gamma = \frac{5}{3}$ corresponds to $f = 3$, the gas is **monoatomic**.

#### Example 3 (Intermediate — Adiabatic Work from $P$ and $V$)
1 mol of gas with $\gamma = 1.5$ starts at $T_0 = 400\text{ K}$ and expands adiabatically until $T_f = 300\text{ K}$. Find $W_{\text{by}}$ (take $R = 8.3\text{ J mol}^{-1}\text{ K}^{-1}$).

- **Solution:**
  1. $W_{\text{by}} = \frac{nR(T_i - T_f)}{\gamma - 1} = \frac{1 \times 8.3 \times (400 - 300)}{1.5 - 1}$.
  2. $W_{\text{by}} = \frac{830}{0.5} = 1660\text{ J}$.
  3. Check internal energy: $\Delta U = -W_{\text{by}} = -1660\text{ J}$ (temperature drops, energy leaves as work).

#### Example 4 (JEE Main Level — Polytropic Molar Heat Capacity)
One mole of a monoatomic gas ($C_V = \frac{3}{2}R$) follows the polytropic law $PV^{1/2} = \text{const}$. Find its molar heat capacity $C$ during this process.

- **Solution:**
  1. Here $x = \frac{1}{2}$, so $1 - x = \frac{1}{2}$.
  2. $C = C_V + \frac{R}{1 - x} = \frac{3}{2}R + \frac{R}{1/2} = \frac{3}{2}R + 2R = \frac{7}{2}R$.
  3. Notice $C > 0$: since $T \propto V^{1/2}$, expansion raises temperature ($dT > 0$) while doing work ($dW > 0$), so heat enters ($C > 0$). Consistent!

#### Example 5 (JEE Main Level — Adiabatic Work for Polyatomic Gas with Vibrations)
One mole of an ideal polyatomic gas with $3$ translational, $3$ rotational, and $4$ vibrational modes is compressed adiabatically so its temperature rises from $27^\circ\text{C}$ to $37^\circ\text{C}$. Find the work done *on* the gas ($R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$).

- **Solution:**
  1. Total degrees of freedom: $f = 3 + 3 + 2(4) = 14$ (each vibrational mode counts as $2$).
  2. $C_V = \frac{f}{2}R = 7R$.
  3. Adiabatic work done *by* the gas: $W_{\text{by}} = -nC_V\Delta T = -1 \times 7 \times 8.314 \times 10 \approx -582\text{ J}$.
  4. Therefore, work done *on* the gas is $+582\text{ J}$.

### Try These (Topic 8.4)

1. **[Conceptual]** In a reversible adiabatic compression of an ideal gas, which combination of signs is correct?
a) $Q = 0$, $W_{\text{by}} < 0$, $\Delta U > 0$
b) $Q = 0$, $W_{\text{by}} > 0$, $\Delta U < 0$
c) $Q < 0$, $W_{\text{by}} < 0$, $\Delta U = 0$
d) $Q = 0$, $W_{\text{by}} < 0$, $\Delta U = 0$

2. **[Conceptual]** The ratio of the slope of an adiabatic curve to an isothermal curve passing through the same point on a $P$-$V$ diagram is:
a) $1/\gamma$
b) $\gamma$
c) $\gamma - 1$
d) $\gamma^2$

3. **[Conceptual]** During free expansion of an ideal gas into an insulated vacuum chamber:
a) $PV^\gamma = \text{const}$ holds strictly
b) Temperature drops sharply
c) $Q = 0$, $W = 0$, and $\Delta U = 0$
d) It is a reversible isothermal process

4. **[Conceptual]** If an ideal gas obeys $P^{1-\gamma}T^\gamma = \text{const}$ with $\gamma = 5/3$, how does $T$ relate to $P$?
a) $T \propto P^{2/5}$
b) $T \propto P^{3/5}$
c) $T \propto P^{5/2}$
d) $T \propto P^{-2/5}$

5. **[Conceptual]** A gas undergoes a polytropic process $PV^2 = \text{const}$. For $1\text{ mol}$ of monoatomic gas ($\gamma = 5/3$), its molar heat capacity $C$ is:
a) $\frac{1}{2}R$
b) $\frac{3}{2}R$
c) $\frac{5}{2}R$
d) $0$

6. **[Conceptual]** An ideal gas ($\gamma = 1.4$) expands adiabatically so its volume increases by $1\%$. The percentage change in pressure is:
a) $+1.4\%$
b) $-1.4\%$
c) $-0.7\%$
d) $-1.0\%$

7. **[Conceptual]** The adiabatic bulk modulus of an ideal gas at pressure $P$ is:
a) $P$
b) $P/\gamma$
c) $\gamma P$
d) $(\gamma - 1)P$

8. **[Conceptual]** Two identical samples of gas start at $(P_0, V_0)$ and expand to $2V_0$, one isothermally and one adiabatically. Which reaches a higher final pressure?
a) Adiabatic sample
b) Isothermal sample
c) Both reach equal pressure
d) Depends on initial temperature

9. **[Conceptual]** Adding active vibrational modes to a diatomic gas molecule causes its adiabatic exponent $\gamma$ to:
a) Increase
b) Decrease
c) Remain $1.4$
d) Become infinite

10. **[Conceptual]** An ideal gas follows $PV^{1.2} = \text{const}$. Starting from $(P_0, V_0)$, its temperature $T$ varies with volume $V$ as:
a) $T \propto V^{-0.2}$
b) $T \propto V^{0.2}$
c) $T \propto V^{-1.2}$
d) $T \propto V^{1.2}$

11. **[JEE Main 2026 Jan — 23 January Shift 2]** One mole of an ideal diatomic gas expands from volume $V$ to $2V$ isothermally at a temperature $27^\circ\text{C}$ and does $W$ joule of work. If the gas undergoes the same magnitude of expansion adiabatically from $27^\circ\text{C}$ doing the same amount of work $W$, then its final temperature will be close to ($\ln 2 = 0.693$):
a) $-30^\circ\text{C}$
b) $-189^\circ\text{C}$
c) $-117^\circ\text{C}$
d) $-56^\circ\text{C}$

12. **[JEE Main 2025 Apr]** In an adiabatic process, which of the following statements is true?
a) The molar heat capacity is infinite
b) Work done by the gas equals the increase in internal energy
c) The molar heat capacity is zero
d) The internal energy of the gas decreases as the temperature increases

13. **[JEE Main 2025 Apr]** A gas is kept in a container having walls which are thermally non-conducting. Initially the gas has a volume of $800\text{ cm}^3$ and temperature $27^\circ\text{C}$. The change in temperature when the gas is adiabatically compressed to $200\text{ cm}^3$ is (take $\gamma = 1.5$):
a) $327\text{ K}$
b) $600\text{ K}$
c) $522\text{ K}$
d) $300\text{ K}$

14. **[JEE Main 2025 Jan]** Assertion (A): In an insulated container, a gas is adiabatically shrunk to half of its initial volume. The temperature of the gas decreases. Reason (R): Free expansion of an ideal gas is an irreversible and an adiabatic process. Choose the correct answer:
a) Both (A) and (R) are true but (R) is NOT the correct explanation of (A)
b) (A) is false but (R) is true
c) (A) is true but (R) is false
d) Both (A) and (R) are true and (R) is the correct explanation of (A)

15. **[JEE Main 2024 Jan — 27 January Shift 2]** During an adiabatic process, the pressure of a gas is found to be proportional to the cube of its absolute temperature. The ratio of $C_P/C_V$ for the gas is:
a) $5/3$
b) $3/2$
c) $7/5$
d) $9/7$

### Answer Key (Topic 8.4)

1. a
2. b
3. c
4. a
5. a
6. b
7. c
8. b
9. b
10. a
11. d
12. c
13. d
14. b
15. b

### Step-by-Step Solutions (Topic 8.4)

1. **a:** Insulated implies $Q = 0$; compression implies $W_{\text{by}} < 0$; First law gives $\Delta U = -W_{\text{by}} > 0$ (gas warms).
2. **b:** $\frac{(dP/dV)_{\text{adia}}}{(dP/dV)_{\text{iso}}} = \frac{-\gamma P/V}{-P/V} = \gamma$.
3. **c:** Free expansion into vacuum inside an insulated rigid container has $Q = 0$ and $W = 0$, hence $\Delta U = 0$. It is irreversible, so $PV^\gamma = \text{const}$ does not hold.
4. **a:** $T^\gamma \propto P^{\gamma - 1} \implies T \propto P^{(\gamma - 1)/\gamma} = P^{(2/3)/(5/3)} = P^{2/5}$.
5. **a:** $C = C_V + \frac{R}{1 - x} = \frac{3}{2}R + \frac{R}{1 - 2} = \frac{3}{2}R - R = \frac{1}{2}R$.
6. **b:** $\frac{dP}{P} = -\gamma\frac{dV}{V} = -1.4(+1\%) = -1.4\%$.
7. **c:** $B_s = -V\left(\frac{dP}{dV}\right)_s = -V\left(-\gamma\frac{P}{V}\right) = \gamma P$.
8. **b:** During expansion, adiabatic pressure falls as $V^{-\gamma}$ (faster since $\gamma > 1$) while isothermal falls as $V^{-1}$, so isothermal ends higher.
9. **b:** Active vibrations raise $f$, and since $\gamma = 1 + \frac{2}{f}$, $\gamma$ decreases.
10. **a:** Substitute $P = nRT/V$ into $PV^{1.2} = \text{const}$ to get $TV^{0.2} = \text{const} \implies T \propto V^{-0.2}$.
11. **d:** Isothermal work: $W = R(300)\ln 2 = 300(0.693)R = 207.9R$. Adiabatic work of 1 mol diatomic gas ($C_V = 2.5R$): $W = 2.5R(300 - T_f)$. Equating: $2.5(300 - T_f) = 207.9 \implies 300 - T_f = 83.16 \implies T_f = 216.84\text{ K} \approx -56^\circ\text{C}$.
12. **c:** In an adiabatic process, $dQ = 0$, so molar heat capacity $C = \frac{dQ}{n\,dT} = 0$.
13. **d:** $T_1 = 300\text{ K}$, $\gamma - 1 = 0.5$. $T_2 = T_1\left(\frac{V_1}{V_2}\right)^{0.5} = 300\left(\frac{800}{200}\right)^{0.5} = 300 \times 2 = 600\text{ K}$. Therefore $\Delta T = 600 - 300 = 300\text{ K}$.
14. **b:** Adiabatic compression raises internal energy and *increases* temperature, so (A) is false. Free expansion into vacuum is irreversible and adiabatic ($Q = 0$), so (R) is true.
15. **b:** Given $P \propto T^3$, compare with $P \propto T^{\gamma/(\gamma - 1)}$: $\frac{\gamma}{\gamma - 1} = 3 \implies \gamma = 3\gamma - 3 \implies 2\gamma = 3 \implies \gamma = \frac{3}{2}$.

---

## Topic 8.5: Second Law, Heat Engines, Carnot Cycle, Refrigerators & Entropy

### Full Detailed Explanation

#### Everyday Intuition

Heat naturally flows from a hot cup of coffee to a cooler room—never by itself from the cool room into the coffee to boil it! The First Law alone wouldn't forbid coffee from spontaneously boiling while cooling the room by the exact same joules, because total energy would still balance. **The Second Law of Thermodynamics** supplies nature's arrow of direction: it tells us *which way* heat flows spontaneously, why **no engine can convert 100% of heat into work**, and why refrigerators always need electricity from a wall socket.

#### Step-by-Step Concept Mechanism

1. **Reversible vs Irreversible Processes:**
   - **Reversible process:** Infinitely slow (quasi-static) process with zero friction, zero viscosity, and zero finite temperature jumps—both system and surroundings can return to their exact initial states without leaving any trace.
   - **Irreversible process:** All real natural processes (friction, free expansion, heat flow across a finite $\Delta T$, combustion, mixing of gases).

2. **Heat Engine & Thermal Efficiency ($\eta$):**
   - Absorbs heat $Q_H$ (or $Q_1$) from a **hot source** at $T_H$ (kelvin).
   - Converts part into net useful work $W = Q_H - Q_C$.
   - Rejects leftover waste heat $Q_C$ (or $Q_2$) to a **cold sink** at $T_C$ (kelvin).
   - **Efficiency:**
     $$\eta = \frac{W}{Q_H} = \frac{Q_H - Q_C}{Q_H} = 1 - \frac{Q_C}{Q_H}$$
   - **Kelvin-Planck Statement (2nd Law):** No cyclic heat engine can convert 100% of absorbed heat into work ($\eta < 1$ always; a cold sink is mandatory).

3. **Carnot Cycle & Carnot Theorem:**
   - The idealized reversible cyclic engine consists of **four steps**:
     1. Isothermal expansion at $T_H$ (absorbs $Q_H$).
     2. Adiabatic expansion from $T_H \to T_C$.
     3. Isothermal compression at $T_C$ (rejects $Q_C$).
     4. Adiabatic compression from $T_C \to T_H$.
   - Notice the volume-ratio theorem: $\frac{V_B}{V_A} = \frac{V_C}{V_D}$ (the two adiabats connect the same two isotherms!).
   - For a Carnot engine, $\frac{Q_C}{Q_H} = \frac{T_C}{T_H}$ (strictly in **kelvin**), so:
     $$\eta_{\text{Carnot}} = 1 - \frac{T_C}{T_H}$$
   - **Carnot's Theorem:** No engine operating between the same two reservoirs $T_H$ and $T_C$ can beat the efficiency of a reversible Carnot engine ($\eta_{\text{actual}} \le \eta_{\text{Carnot}}$). Also, efficiency depends *only* on $T_H$ and $T_C$, NOT on the working gas!
   - **Two Carnot engines in series** ($T_H \to T_M \to T_C$): Overall efficiency $\eta_{12} = 1 - \frac{T_C}{T_H}$ satisfies $1 - \eta_{12} = (1 - \eta_1)(1 - \eta_2) \implies \eta_{12} = \eta_1 + \eta_2 - \eta_1\eta_2 < \eta_1 + \eta_2$.

4. **Refrigerator & Coefficient of Performance (COP, $\beta$):**
   - A heat engine run in reverse! Electrical work $W$ pulls heat $Q_C$ out of the cold compartment ($T_C$) and dumps total heat $Q_H = Q_C + W$ into the warm room ($T_H$).
   - **Clausius Statement (2nd Law):** Heat cannot flow spontaneously from a colder body to a hotter body without external work input.
   - **COP ($\beta$):**
     $$\beta = \frac{Q_C}{W} = \frac{Q_C}{Q_H - Q_C}, \qquad \beta_{\text{Carnot}} = \frac{T_C}{T_H - T_C}$$
   - Relation with Carnot engine efficiency between the same $T_H, T_C$: $\beta = \frac{1 - \eta}{\eta}$. (Note: $\beta$ can easily be greater than $1$, e.g. $5$ to $10$!)

5. **Entropy ($S$):**
   - Measure of microscopic disorder; **extensive state function** ($\text{J/K}$).
   - Change in reversible process: $dS = \frac{dQ_{\text{rev}}}{T}$, so for constant temperature $T$, $\Delta S = \frac{Q}{T}$; for heating liquid/solid from $T_1 \to T_2$, $\Delta S = mc\ln(T_2/T_1)$.
   - If a cylinder has two parts with entropies $S_1, S_2$, total entropy is additive ($S = S_1 + S_2$). For any isolated system, $\Delta S_{\text{universe}} \ge 0$ (equals $0$ for reversible, $> 0$ for irreversible).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr85r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr85b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr85g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Heat Engine vs Refrigerator Schematic (Source T_H &amp; Sink T_C)</text>
  <!-- Left: Heat Engine -->
  <text x="155" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">HEAT ENGINE (η = 1 - Q_C/Q_H)</text>
  <rect x="75" y="50" width="160" height="32" rx="4" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="155" y="70" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">Hot Source (T_H)</text>
  <line x1="155" y1="82" x2="155" y2="108" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr85r)"/>
  <text x="145" y="99" text-anchor="end" font-size="10" fill="#DC2626">Q_H</text>
  <circle cx="155" cy="133" r="24" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="155" y="137" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">E</text>
  <line x1="179" y1="133" x2="250" y2="133" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr85g)"/>
  <text x="220" y="124" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">W = Q_H - Q_C</text>
  <line x1="155" y1="157" x2="155" y2="184" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr85b)"/>
  <text x="145" y="174" text-anchor="end" font-size="10" fill="#2563EB">Q_C</text>
  <rect x="75" y="186" width="160" height="32" rx="4" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="155" y="206" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563EB">Cold Sink (T_C)</text>
  <text x="155" y="234" text-anchor="middle" font-size="9" fill="#64748B">Carnot max: η = 1 - T_C / T_H</text>
  <!-- Divider -->
  <line x1="320" y1="36" x2="320" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Refrigerator -->
  <text x="485" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">REFRIGERATOR (COP = Q_C/W)</text>
  <rect x="405" y="50" width="160" height="32" rx="4" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="485" y="70" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">Warm Room (T_H)</text>
  <line x1="485" y1="108" x2="485" y2="83" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr85r)"/>
  <text x="475" y="99" text-anchor="end" font-size="10" fill="#DC2626">Q_H</text>
  <circle cx="485" cy="133" r="24" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="485" y="137" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">R</text>
  <line x1="576" y1="133" x2="510" y2="133" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr85g)"/>
  <text x="546" y="124" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">W (input)</text>
  <line x1="485" y1="186" x2="485" y2="158" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr85b)"/>
  <text x="475" y="174" text-anchor="end" font-size="10" fill="#2563EB">Q_C</text>
  <rect x="405" y="186" width="160" height="32" rx="4" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="485" y="206" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563EB">Cold Space (T_C)</text>
  <text x="485" y="234" text-anchor="middle" font-size="9" fill="#64748B">Carnot max: β = T_C / (T_H - T_C)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Any heat engine:** $W = Q_H - Q_C$, $\eta = \frac{W}{Q_H} = 1 - \frac{Q_C}{Q_H}$.
- **Carnot engine:** $\eta_C = 1 - \frac{T_C}{T_H}$ ($T_C, T_H$ strictly in **kelvin**). Actual engine: $\eta \le \eta_C \implies \frac{Q_C}{Q_H} \ge \frac{T_C}{T_H}$.
- **Minimum source temperature (given $T_C, Q_H, Q_C$):** $T_{H,\min} = \frac{T_C}{1 - \eta} = T_C \frac{Q_H}{Q_C}$.
- **Series Carnot engines ($T_H \to T_M \to T_C$):** $\eta_{12} = \eta_1 + \eta_2 - \eta_1\eta_2 < \eta_1 + \eta_2$. Equal work condition (if second uses all $Q_2$): $T_M = \frac{T_H + T_C}{2}$; equal efficiency condition: $T_M = \sqrt{T_H T_C}$.
- **Refrigerator COP:** $\beta = \frac{Q_C}{W} = \frac{\dot{Q}_C}{P_{\text{in}}}$, ideal max $\beta_C = \frac{T_C}{T_H - T_C}$. Relation: $\beta_C = \frac{1 - \eta_C}{\eta_C}$.
- **Entropy change:** $\Delta S = \int \frac{dQ_{\text{rev}}}{T}$ (isothermal phase change: $\Delta S = \frac{mL}{T}$; heating with constant $c$: $\Delta S = mc\ln\frac{T_2}{T_1}$).

#### Common Mistakes & Traps

- **Using Celsius in $\eta = 1 - T_C/T_H$:** Writing $1 - 27/127$ instead of $1 - 300/400$ ruins every Carnot problem! Even if the sink drops by $62^\circ\text{C}$, the *difference* is $62\text{ K}$, while $T_C, T_H$ stay in kelvin!
- **Confusing heat rejected ($Q_C$) with heat absorbed ($Q_H$) in a refrigerator:** COP asks about heat *extracted from the cold body* ($Q_C = \beta W$), whereas heat *dumped into the room* is $Q_H = Q_C + W = (\beta + 1)W$.
- **Assuming $\eta_{\text{series}} = \eta_1 + \eta_2$:** False! The product term $-\eta_1\eta_2$ always makes $\eta_{12} < \eta_1 + \eta_2$.
- **Thinking two Carnot engines have equal $W$ when $B$ uses only a fraction of $Q_2$:** Always read carefully whether engine $B$ absorbs *all* of $Q_2$ or *half* ($Q_2/2$) of $Q_2$!

#### JEE Main Speed Shortcuts

- **Carnot sink-drop trick:** If lowering sink temperature by $\Delta T$ changes efficiency from $\eta$ to $k\eta$, then $\frac{\Delta T}{T_H} = (k - 1)\eta$! (Example: $\eta = 1/6$ doubles to $1/3$ when $\Delta T = 62\text{ K} \implies T_H = \frac{62}{1/6} = 372\text{ K} = 99^\circ\text{C}$!)
- **Carnot engine boiling-to-freezing benchmark:** $T_H = 373\text{ K}$, $T_C = 273\text{ K} \implies \eta_C = \frac{100}{373} \approx 26.8\% < 27\%$! Memorize $26.8\%$.
- **Rate form for refrigerators:** Power input $P$ immediately gives cooling rate $\dot Q_C = P \cdot \frac{T_C}{T_H - T_C}$ (note $T_H - T_C$ is the same in $^\circ\text{C}$ and K, only numerator $T_C$ must be converted to K!).

### Solved Examples (Topic 8.5)

#### Example 1 (Class 10 Foundation — Carnot Efficiency in Kelvin)
A Carnot engine runs between $227^\circ\text{C}$ and $27^\circ\text{C}$. It absorbs $1000\text{ J}$ per cycle. Find efficiency, work output, and heat rejected.

- **Solution:**
  1. $T_H = 227 + 273 = 500\text{ K}$, $T_C = 27 + 273 = 300\text{ K}$.
  2. $\eta = 1 - \frac{300}{500} = 0.40 = 40\%$.
  3. $W = \eta Q_H = 0.40 \times 1000 = 400\text{ J}$.
  4. $Q_C = Q_H - W = 1000 - 400 = 600\text{ J}$.

#### Example 2 (Concept Check — Raising Carnot Efficiency)
A Carnot engine operates between $T_H = 600\text{ K}$ and $T_C = 400\text{ K}$. By how much should $T_C$ be lowered (keeping $T_H$ fixed) to reach $\eta = 50\%$?

- **Solution:**
  1. Require $1 - \frac{T_C'}{600} = 0.5 \implies T_C' = 300\text{ K}$.
  2. Required decrease: $400 - 300 = 100\text{ K}$ (or $100^\circ\text{C}$).

#### Example 3 (Intermediate — Sink Reduction Shortcut)
A reversible engine has efficiency $\frac{1}{6}$. When the sink temperature is lowered by $62^\circ\text{C}$, its efficiency doubles to $\frac{1}{3}$. Find the source temperature in $^\circ\text{C}$.

- **Solution:**
  1. Initially $\eta = 1 - \frac{T_C}{T_H} = \frac{1}{6}$.
  2. After lowering sink by $62\text{ K}$: $2\eta = 1 - \frac{T_C - 62}{T_H} = \eta + \frac{62}{T_H}$.
  3. Thus $\frac{62}{T_H} = \eta = \frac{1}{6} \implies T_H = 6 \times 62 = 372\text{ K} = 372 - 273 = 99^\circ\text{C}$.

#### Example 4 (JEE Main Level — Refrigerator Cooling Rate & Room Heat)
A Carnot freezer keeps its interior at $-13^\circ\text{C}$ inside a room at $27^\circ\text{C}$, consuming $100\text{ W}$ of electrical power. Find the heat extracted per second from the freezer and the heat rejected per second into the room.

- **Solution:**
  1. $T_C = -13 + 273 = 260\text{ K}$, $T_H = 27 + 273 = 300\text{ K}$, $T_H - T_C = 40\text{ K}$.
  2. $\beta = \frac{260}{40} = 6.5$.
  3. Cooling rate: $\dot Q_C = \beta P = 6.5 \times 100 = 650\text{ J/s}$.
  4. Rejection rate into room: $\dot Q_H = \dot Q_C + P = 650 + 100 = 750\text{ J/s}$.

#### Example 5 (JEE Main Level — Series Carnot Engines for Equal Efficiency)
Two Carnot engines $A$ and $B$ operate in series between $T_1 = 900\text{ K}$ and $T_3 = 400\text{ K}$, with intermediate reservoir $T_2$. Engine $B$ absorbs all heat rejected by $A$. Find $T_2$ if both engines have **equal efficiency**.

- **Solution:**
  1. $\eta_A = \eta_B \implies 1 - \frac{T_2}{T_1} = 1 - \frac{T_3}{T_2}$.
  2. Hence $\frac{T_2}{T_1} = \frac{T_3}{T_2} \implies T_2 = \sqrt{T_1 T_3} = \sqrt{900 \times 400} = 600\text{ K}$.
  3. Check: $\eta_A = 1 - 600/900 = 1/3$ and $\eta_B = 1 - 400/600 = 1/3$.

### Try These (Topic 8.5)

1. **[Conceptual]** The Kelvin-Planck statement of the second law forbids any cyclic engine from:
a) Rejecting waste heat to a cold sink
b) Having efficiency greater than $10\%$
c) Operating with $100\%$ thermal efficiency
d) Using an ideal gas as working fluid

2. **[Conceptual]** A Carnot cycle consists of which four reversible steps in sequence?
a) Two isobars and two isochores
b) Two isotherms and two adiabats
c) Two isotherms and two isobars
d) Two adiabats and two isochores

3. **[Conceptual]** If the source and sink temperatures of a Carnot engine are both doubled (in kelvin), its efficiency:
a) Doubles
b) Halves
c) Remains unchanged
d) Quadruples

4. **[Conceptual]** The coefficient of performance $\beta$ of a Carnot refrigerator operating between $T_C$ and $T_H$ is related to the Carnot engine efficiency $\eta$ between the same temperatures by:
a) $\beta = \eta / (1 - \eta)$
b) $\beta = (1 - \eta)/\eta$
c) $\beta = 1/\eta$
d) $\beta = 1 - \eta$

5. **[Conceptual]** A Carnot engine has efficiency $0.25$ when the sink is at $300\text{ K}$. Its source temperature is:
a) $375\text{ K}$
b) $400\text{ K}$
c) $450\text{ K}$
d) $600\text{ K}$

6. **[Conceptual]** Which process among the following is **reversible** in the idealized limit?
a) Friction between sliding wooden blocks
b) Free expansion of gas into vacuum
c) Infinitely slow isothermal expansion with zero friction
d) Heat flow from a $100^\circ\text{C}$ plate to a $20^\circ\text{C}$ plate

7. **[Conceptual]** If $100\text{ J}$ of heat enters a reversible isothermal reservoir at $500\text{ K}$, the entropy change of the reservoir is:
a) $+0.2\text{ J/K}$
b) $-0.2\text{ J/K}$
c) $+5.0\text{ J/K}$
d) $0$

8. **[Conceptual]** Two separate parts of a cylinder hold ideal gas with entropies $S_1$ and $S_2$. When the partition separating them is removed (same $P$ and $T$, same gas), the total entropy is:
a) $S_1 - S_2$
b) $S_1 S_2$
c) $S_1 / S_2$
d) $S_1 + S_2$

9. **[Conceptual]** Which change produces the **greater increase** in Carnot efficiency (starting from $T_H, T_C$): decreasing $T_C$ by $\Delta T$ or increasing $T_H$ by $\Delta T$?
a) Increasing $T_H$ by $\Delta T$
b) Decreasing $T_C$ by $\Delta T$
c) Both give the exact same increase
d) Neither changes efficiency

10. **[Conceptual]** For a real (irreversible) heat engine absorbing $Q_H$ at $T_H$ and rejecting $Q_C$ at $T_C$:
a) $Q_C / Q_H = T_C / T_H$
b) $Q_C / Q_H < T_C / T_H$
c) $Q_C / Q_H > T_C / T_H$
d) $W > Q_H$

11. **[JEE Main 2025 Jan]** A Carnot engine ($E$) is working between two temperatures $473\text{ K}$ and $273\text{ K}$. In a new system two engines—engine $E_1$ works between $473\text{ K}$ and $373\text{ K}$ and engine $E_2$ works between $373\text{ K}$ and $273\text{ K}$. If $\eta_{12}, \eta_1,$ and $\eta_2$ are the efficiencies of engines $E, E_1,$ and $E_2$, respectively, then:
a) $\eta_{12} = \eta_1 \eta_2$
b) $\eta_{12} \ge \eta_1 + \eta_2$
c) $\eta_{12} = \eta_1 + \eta_2$
d) $\eta_{12} < \eta_1 + \eta_2$

12. **[JEE Main 2023 Apr — 08 April Shift 2]** Work done by a Carnot engine operating between temperatures $127^\circ\text{C}$ and $27^\circ\text{C}$ is $2\text{ kJ}$. The amount of heat transferred to the engine by the reservoir is:
a) $8\text{ kJ}$
b) $2.67\text{ kJ}$
c) $2\text{ kJ}$
d) $4\text{ kJ}$

13. **[JEE Main 2023 Apr — 12 April Shift 1]** An engine operating between the boiling and freezing points of water will have: (A) Efficiency more than $27\%$. (B) Efficiency less than the efficiency of a Carnot engine operating between the same two temperatures. (C) Efficiency equal to $27\%$. (D) Efficiency less than $27\%$. Choose the correct answer:
a) B, C and D only
b) A and B only
c) B and D only
d) B and C only

14. **[JEE Main 2021 Aug — 27 August Shift 2]** A heat engine operates between a cold reservoir at temperature $T_2 = 400\text{ K}$ and a hot reservoir at temperature $T_1$. It takes $300\text{ J}$ of heat from the hot reservoir and delivers $240\text{ J}$ of heat to the cold reservoir in a cycle. The minimum temperature of the hot reservoir has to be:
a) $450\text{ K}$
b) $500\text{ K}$
c) $600\text{ K}$
d) $480\text{ K}$

15. **[JEE Main 2021 Aug — 26 August Shift 2]** A refrigerator consumes an average $35\text{ W}$ power to operate between temperature $-10^\circ\text{C}$ to $25^\circ\text{C}$. If there is no loss of energy then how much average heat per second does it transfer from the cold space?
a) $263\text{ J/s}$
b) $298\text{ J/s}$
c) $350\text{ J/s}$
d) $35\text{ J/s}$

### Answer Key (Topic 8.5)

1. c
2. b
3. c
4. b
5. b
6. c
7. a
8. d
9. b
10. c
11. d
12. a
13. c
14. b
15. a

### Step-by-Step Solutions (Topic 8.5)

1. **c:** Kelvin-Planck states that no heat engine operating in a cycle can turn 100% of absorbed heat into work without rejecting some heat to a colder reservoir.
2. **b:** Carnot cycle runs sequentially: isothermal expansion $\to$ adiabatic expansion $\to$ isothermal compression $\to$ adiabatic compression.
3. **c:** $\eta = 1 - \frac{2T_C}{2T_H} = 1 - \frac{T_C}{T_H}$, unchanged.
4. **b:** $\frac{1 - \eta}{\eta} = \frac{T_C/T_H}{(T_H - T_C)/T_H} = \frac{T_C}{T_H - T_C} = \beta$.
5. **b:** $0.25 = 1 - \frac{300}{T_H} \implies \frac{300}{T_H} = 0.75 \implies T_H = 400\text{ K}$.
6. **c:** A quasi-static (infinitely slow) frictionless isothermal process maintains equilibrium at every instant, making it reversible.
7. **a:** $\Delta S = \frac{Q}{T} = \frac{+100}{500} = +0.2\text{ J/K}$.
8. **d:** Entropy is an extensive additive property, so removing the partition between identical equilibrium gases gives $S_{\text{total}} = S_1 + S_2$.
9. **b:** $\Delta \eta_1 = \frac{\Delta T}{T_H}$ (lowering $T_C$), while $\Delta \eta_2 = \frac{T_C \Delta T}{T_H(T_H + \Delta T)} < \frac{\Delta T}{T_H}$ (raising $T_H$, since $T_C < T_H < T_H + \Delta T$). Thus lowering $T_C$ wins!
10. **c:** Real engines satisfy $\eta < \eta_C \implies 1 - \frac{Q_C}{Q_H} < 1 - \frac{T_C}{T_H} \implies \frac{Q_C}{Q_H} > \frac{T_C}{T_H}$.
11. **d:** $\eta_1 = \frac{100}{473}$, $\eta_2 = \frac{100}{373}$, $\eta_{12} = \frac{200}{473}$. Since $\eta_{12} - \eta_1 = \frac{100}{473} < \frac{100}{373} = \eta_2$, we get $\eta_{12} < \eta_1 + \eta_2$.
12. **a:** $T_H = 127 + 273 = 400\text{ K}$, $T_C = 27 + 273 = 300\text{ K}$. $\eta = 1 - \frac{300}{400} = \frac{1}{4}$. Thus $Q_H = \frac{W}{\eta} = \frac{2\text{ kJ}}{1/4} = 8\text{ kJ}$.
13. **c:** Maximum (Carnot) efficiency between $373\text{ K}$ and $273\text{ K}$ is $\eta_C = 1 - \frac{273}{373} = \frac{100}{373} \approx 26.8\% < 27\%$. Any real engine has $\eta < \eta_C < 27\%$, so (B) and (D) only are correct.
14. **b:** Engine efficiency $\eta = \frac{300 - 240}{300} = \frac{60}{300} = \frac{1}{5}$. Carnot limit: $\eta \le 1 - \frac{400}{T_1} \implies \frac{400}{T_1} \le \frac{4}{5} \implies T_1 \ge 500\text{ K}$.
15. **a:** $T_C = -10 + 273 = 263\text{ K}$, $T_H = 25 + 273 = 298\text{ K}$, $T_H - T_C = 35\text{ K}$. $\text{COP} = \frac{T_C}{T_H - T_C} = \frac{263}{35}$. Therefore $\dot Q_C = \text{COP} \times P = \frac{263}{35} \times 35 = 263\text{ J/s}$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 23 January Shift 2]** The internal energy of a gas is $U = 3nRT$. One mole of helium is kept in a cylinder having internal cross-section area of $17\text{ cm}^2$ and fitted with a light movable frictionless piston. The gas is heated slowly by supplying $126\text{ J}$ heat. If the temperature rises by $4^\circ\text{C}$, then the piston will move (atmospheric pressure $= 10^5\text{ Pa}$, $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$):
a) $1.45\text{ cm}$
b) $15.5\text{ cm}$
c) $1.55\text{ cm}$
d) $14.5\text{ cm}$

2. **[JEE Main 2025 Apr]** Match List-I with List-II for thermodynamic processes: (A) Isobaric, (B) Isochoric, (C) Adiabatic, (D) Isothermal; List-II: (I) $\Delta Q = \Delta W$, (II) $\Delta Q = \Delta U$, (III) $\Delta Q = 0$, (IV) $\Delta Q = \Delta U + P\Delta V$. Choose the correct match:
a) (A)-(IV), (B)-(III), (C)-(II), (D)-(I)
b) (A)-(IV), (B)-(I), (C)-(III), (D)-(II)
c) (A)-(IV), (B)-(II), (C)-(III), (D)-(I)
d) (A)-(II), (B)-(IV), (C)-(III), (D)-(I)

3. **[JEE Main 2025 Apr]** Match the process names with their defining feature: (A) Isothermal, (B) Adiabatic, (C) Isobaric, (D) Isochoric; List-II: (I) $\Delta W = 0$, (II) $\Delta Q = 0$, (III) $\Delta U \neq 0$ (with $\Delta P = 0$), (IV) $\Delta U = 0$. Choose the correct match:
a) (A)-(III), (B)-(II), (C)-(I), (D)-(IV)
b) (A)-(IV), (B)-(I), (C)-(III), (D)-(II)
c) (A)-(IV), (B)-(II), (C)-(III), (D)-(I)
d) (A)-(II), (B)-(IV), (C)-(I), (D)-(III)

4. **[JEE Main 2025 Apr]** A monoatomic gas having $\gamma = 5/3$ is stored in a thermally insulated container and the gas is suddenly compressed to $\frac{1}{8}$th of its initial volume. The ratio of final pressure to initial pressure is:
a) $16$
b) $40$
c) $32$
d) $28$

5. **[JEE Main 2025 Apr]** An ideal gas exists in a state with pressure $P_0$ and volume $V_0$. It is isothermally expanded to $4$ times its initial volume ($V_0$), then isobarically compressed to its original volume. Finally the system is heated isochorically to bring it to its initial state. The amount of heat exchanged in this process is:
a) $P_0 V_0 (2\ln 2 - 0.75)$
b) $P_0 V_0 (\ln 2 - 0.75)$
c) $P_0 V_0 (\ln 2 - 0.25)$
d) $P_0 V_0 (2\ln 2 - 0.25)$

6. **[JEE Main 2025 Jan]** For a diatomic gas, if $\gamma_1 = (C_P/C_V)$ for rigid molecules and $\gamma_2 = (C_P/C_V)$ for another diatomic gas whose molecules also have vibrational modes, then which option is correct?
a) $\gamma_2 = \gamma_1$
b) $2\gamma_2 = \gamma_1$
c) $\gamma_2 < \gamma_1$
d) $\gamma_2 > \gamma_1$

7. **[JEE Main 2025 Jan]** An ideal gas initially at $0^\circ\text{C}$ temperature is compressed suddenly to one-fourth of its volume. If $\gamma = 3/2$, the change in temperature due to the thermodynamic process is:
a) $136.5\text{ K}$
b) $273\text{ K}$
c) $546\text{ K}$
d) $409.5\text{ K}$

8. **[JEE Main 2025 Jan]** Identify the process matching each description: (A) Pressure varies inversely with volume; (B) Heat absorbed goes partly to increase internal energy and partly to do work; (C) Heat is neither absorbed nor released; (D) No work is done on or by the gas. Descriptions map to: (I) Adiabatic, (II) Isochoric, (III) Isothermal, (IV) Isobaric.
a) A-III, B-IV, C-I, D-II
b) A-I, B-IV, C-II, D-III
c) A-III, B-I, C-IV, D-II
d) A-I, B-III, C-II, D-IV

9. **[JEE Main 2025 Jan]** The work done in an adiabatic change in an ideal gas depends only upon:
a) Change in its temperature
b) Change in its volume
c) Change in its pressure
d) Change in its specific heat

10. **[JEE Main 2025 Jan]** Assertion (A): With the increase in the pressure of an ideal gas, the volume falls off more rapidly in an isothermal process in comparison to the adiabatic process. Reason (R): In isothermal process $PV = \text{constant}$, while in adiabatic process $PV^\gamma = \text{constant}$. Choose the correct answer:
a) Both (A) and (R) are true and (R) is the correct explanation of (A)
b) Both (A) and (R) are true but (R) is NOT the correct explanation of (A)
c) (A) is true but (R) is false
d) (A) is false but (R) is true

11. **[JEE Main 2024 Apr — 04 April Shift 2]** A sample of $1\text{ mol}$ gas at temperature $T$ is adiabatically expanded to double its volume. Adiabatic constant for the gas is $\gamma = 3/2$. The work done by the gas in the process is:
a) $RT[1 - 2\sqrt{2}]$
b) $RT[\sqrt{2} - 2]$
c) $RT[2 - \sqrt{2}]$
d) $RT[2\sqrt{2} - 1]$

12. **[JEE Main 2024 Apr — 09 April Shift 1]** The volume of an ideal gas ($\gamma = 1.5$) is changed adiabatically from $5\text{ L}$ to $4\text{ L}$. The ratio of initial pressure to final pressure is:
a) $16/25$
b) $4/5$
c) $8/(5\sqrt{5})$
d) $2/\sqrt{5}$

13. **[JEE Main 2024 Jan — 01 February Shift 1]** The pressure and volume of an ideal gas are related as $PV^{3/2} = K$ (constant). The work done by gas when the gas is taken from state $A(P_1, V_1, T_1)$ to state $B(P_2, V_2, T_2)$ is:
a) $2(P_1 V_1 - P_2 V_2)$
b) $2(P_2 V_2 - P_1 V_1)$
c) $2(\sqrt{P_1 V_1} - \sqrt{P_2 V_2})$
d) $2(P_2\sqrt{V_2} - P_1\sqrt{V_1})$

14. **[JEE Main 2024 Jan — 27 January Shift 1]** $0.08\text{ kg}$ air is heated at constant volume through $5^\circ\text{C}$. The specific heat of air at constant volume is $0.17\text{ kcal/kg}^\circ\text{C}$ and $J = 4.18\text{ J/cal}$. The change in its internal energy is approximately:
a) $318\text{ J}$
b) $298\text{ J}$
c) $284\text{ J}$
d) $142\text{ J}$

15. **[JEE Main 2023 Apr — 10 April Shift 1]** Consider two containers $A$ and $B$ containing monoatomic gases at the same pressure $P$, volume $V$, and temperature $T$. The gas in $A$ is compressed isothermally to $1/8$ of its original volume while the gas in $B$ is compressed adiabatically to $1/8$ of its original volume. The ratio of final pressure of gas in $B$ to that of gas in $A$ is:
a) $8$
b) $4$
c) $8^2$
d) $1$

16. **[JEE Main 2023 Apr — 10 April Shift 2]** A gas is compressed adiabatically. Which one of the following statements is NOT true?
a) There is no heat supplied to the system
b) There is no change in the internal energy
c) The temperature of the gas increases
d) The change in the internal energy is equal to the work done on the gas

17. **[JEE Main 2021 Aug — 01 September Shift 2]** The temperature of $3.00\text{ mol}$ of an ideal diatomic gas is increased by $40.0^\circ\text{C}$ without changing the pressure of the gas. Molecules rotate but do not oscillate. If the ratio of change in internal energy of the gas to the work done by the gas is $x/10$, then the value of $x$ is:
a) $15$
b) $20$
c) $25$
d) $35$

18. **[JEE Main 2021 Aug — 31 August Shift 2]** A sample of gas with $\gamma = 1.5$ is taken through an adiabatic process in which the volume is compressed from $1200\text{ cm}^3$ to $300\text{ cm}^3$. If the initial pressure is $200\text{ kPa}$, the absolute value of work done by the gas in the process is:
a) $240\text{ J}$
b) $360\text{ J}$
c) $480\text{ J}$
d) $600\text{ J}$

19. **[JEE Main 2021 Jul — 27 July Shift 2]** Two Carnot engines $A$ and $B$ operate in series such that engine $A$ absorbs heat at $T_1$ and rejects heat to a sink at temperature $T$. Engine $B$ absorbs half of the heat rejected by engine $A$ and rejects heat to a sink at $T_3$. When work done in both cases is equal, the value of $T$ is:
a) $\frac{2}{3}T_1 + \frac{3}{2}T_3$
b) $\frac{1}{3}T_1 + \frac{2}{3}T_3$
c) $\frac{3}{2}T_1 + \frac{1}{3}T_3$
d) $\frac{2}{3}T_1 + \frac{1}{3}T_3$

20. **[JEE Main 2021 Mar — 17 March Shift 1]** A Carnot engine working between $400\text{ K}$ and $800\text{ K}$ has a work output of $1200\text{ J}$ per cycle. The amount of heat energy supplied to the engine from the source in each cycle is:
a) $3200\text{ J}$
b) $1800\text{ J}$
c) $1600\text{ J}$
d) $2400\text{ J}$

21. **[Practice]** An ideal gas absorbs $200\text{ J}$ of heat while undergoing an isothermal expansion at $300\text{ K}$. What is the change in internal energy $\Delta U$ and work done $W$ by the gas?
a) $\Delta U = 200\text{ J}, W = 0$
b) $\Delta U = 0, W = 200\text{ J}$
c) $\Delta U = 100\text{ J}, W = 100\text{ J}$
d) $\Delta U = -200\text{ J}, W = 400\text{ J}$

22. **[Practice]** Two vessels of volumes $V$ and $3V$ contain the same ideal gas at pressures $4P_0$ and $2P_0$ and temperatures $2T_0$ and $T_0$, respectively. When connected and held at $T_0$, the steady-state pressure is:
a) $P_0$
b) $2P_0$
c) $2.5P_0$
d) $3P_0$

23. **[Practice]** A thermodynamic cycle runs clockwise around a right triangle with corners $(100\text{ kPa}, 1\text{ L})$, $(500\text{ kPa}, 1\text{ L})$, and $(100\text{ kPa}, 4\text{ L})$. Net heat absorbed per cycle is:
a) $300\text{ J}$
b) $600\text{ J}$
c) $1200\text{ J}$
d) $-600\text{ J}$

24. **[Practice]** For a gas undergoing isobaric heating, if $\frac{\Delta U}{Q} = \frac{5}{7}$, the gas is most likely:
a) Monoatomic
b) Rigid diatomic
c) Non-linear polyatomic
d) Liquid water

25. **[Practice]** A monoatomic gas ($C_V = \frac{3}{2}R$) goes through a process where molar heat capacity is $C = \frac{5}{2}R$. If it follows $PV^x = \text{const}$, then $x$ equals:
a) $0$
b) $1$
c) $2$
d) $5/3$

26. **[Practice]** In a Carnot engine running between $T_H = 900\text{ K}$ and $T_C = 300\text{ K}$, what fraction of the heat absorbed from the hot reservoir is rejected to the cold sink?
a) $1/3$
b) $2/3$
c) $1/2$
d) $3/4$

27. **[Practice]** A rigid insulated box divided into two equal halves contains $1\text{ mol}$ of ideal gas at $300\text{ K}$ on one side and vacuum on the other. When the partition breaks, the final temperature is:
a) $150\text{ K}$
b) $300\text{ K}$
c) $600\text{ K}$
d) $212\text{ K}$

28. **[Practice]** For a reversible adiabatic expansion of a diatomic gas ($\gamma = 7/5$) from $P_0$ to $P_0/2$, the ratio of final to initial temperature $T_f / T_i$ is:
a) $2^{-2/7}$
b) $2^{-2/5}$
c) $2^{-5/7}$
d) $2^{2/7}$

29. **[Practice]** An ideal Carnot refrigerator works between $-3^\circ\text{C}$ and $27^\circ\text{C}$. Its coefficient of performance (COP) is:
a) $6$
b) $9$
c) $10$
d) $12$

30. **[Practice]** What is the work done by $1\text{ mol}$ of an ideal gas heated at constant pressure from $27^\circ\text{C}$ to $127^\circ\text{C}$? ($R = 8.31\text{ J mol}^{-1}\text{ K}^{-1}$)
a) $207.8\text{ J}$
b) $415.5\text{ J}$
c) $831\text{ J}$
d) $1246.5\text{ J}$

31. **[Practice]** A gas follows the linear path $P = \alpha V$ from volume $V_0$ to $3V_0$. The work done by the gas is:
a) $2\alpha V_0^2$
b) $4\alpha V_0^2$
c) $6\alpha V_0^2$
d) $8\alpha V_0^2$

32. **[Practice]** When $1\text{ kg}$ of ice melts at $0^\circ\text{C}$ ($273\text{ K}$) absorbing latent heat $L_f = 3.36 \times 10^5\text{ J}$, the approximate entropy increase of the water-ice system is:
a) $123\text{ J/K}$
b) $1231\text{ J/K}$
c) $3360\text{ J/K}$
d) $0\text{ J/K}$

33. **[Practice]** An ideal gas has initial pressure $P_0$ and volume $V_0$. It expands via $PV = \text{const}$ to $2V_0$, doing work $W_1$. If instead it expands via $P = P_0 = \text{const}$ to $2V_0$, doing work $W_2$, then $W_2 / W_1$ equals:
a) $\ln 2$
b) $1/\ln 2$
c) $2$
d) $2\ln 2$

34. **[Practice]** Which thermodynamic process can have **negative** molar heat capacity ($C < 0$)?
a) Isobaric heating
b) Isochoric heating
c) A polytropic process $PV^x = \text{const}$ with $1 < x < \gamma$
d) Reversible adiabatic expansion

35. **[Practice]** A Carnot engine has efficiency $1/3$. If the sink temperature is dropped by $50\text{ K}$, its efficiency becomes $1/2$. The source temperature is:
a) $150\text{ K}$
b) $200\text{ K}$
c) $300\text{ K}$
d) $450\text{ K}$

36. **[Practice]** An ideal gas goes from state $1$ to state $2$ via path $I$ (doing $80\text{ J}$ work, absorbing $150\text{ J}$ heat). Via path $II$ back from state $2$ to state $1$, $50\text{ J}$ of work is done *on* the gas. How much heat is transferred *to* the gas during path $II$?
a) $+120\text{ J}$
b) $-120\text{ J}$
c) $-20\text{ J}$
d) $+20\text{ J}$

37. **[Practice]** Two identical Carnot engines $A$ and $B$ operate in series between $1000\text{ K}$ and $250\text{ K}$, with intermediate reservoir $T_M$. If $B$ absorbs all heat rejected by $A$ and both produce **equal work**, then $T_M$ is:
a) $500\text{ K}$
b) $625\text{ K}$
c) $750\text{ K}$
d) $400\text{ K}$

38. **[Practice]** A monoatomic gas ($\gamma = 5/3$) is compressed adiabatically from $300\text{ K}$ so its pressure becomes $32$ times larger. Its final temperature is:
a) $600\text{ K}$
b) $900\text{ K}$
c) $1200\text{ K}$
d) $1500\text{ K}$

39. **[Practice]** One mole of an ideal gas expands adiabatically doing $600\text{ J}$ of work. Its internal energy changes by:
a) $+600\text{ J}$
b) $-600\text{ J}$
c) $0\text{ J}$
d) $-300\text{ J}$

40. **[Practice]** If a thermodynamic system absorbs $100\text{ J}$ along an isochoric process, the temperature of $2\text{ mol}$ of monoatomic gas rises by ($R = 8.33\text{ J mol}^{-1}\text{ K}^{-1}$):
a) $2\text{ K}$
b) $4\text{ K}$
c) $6\text{ K}$
d) $8\text{ K}$

### Answer Key (Unit-End Practice Set)

1. b
2. c
3. c
4. c
5. a
6. c
7. b
8. a
9. a
10. a
11. c
12. c
13. a
14. c
15. b
16. b
17. c
18. c
19. d
20. d
21. b
22. b
23. b
24. b
25. a
26. a
27. b
28. a
29. b
30. c
31. b
32. b
33. b
34. c
35. c
36. b
37. b
38. c
39. b
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **b:** $\Delta U = 3nR\Delta T = 3(1)(8.314)(4) = 99.768\text{ J}$. Work done $W = Q - \Delta U = 126 - 99.768 = 26.232\text{ J}$. Light piston moves at constant $P = 10^5\text{ Pa}$: $W = P A d \implies d = \frac{26.232}{10^5 \times 17\times 10^{-4}} = \frac{26.232}{170} \approx 0.1543\text{ m} \approx 15.5\text{ cm}$.
2. **c:** Isobaric: $\Delta Q = \Delta U + P\Delta V$ (IV); Isochoric: $W = 0 \implies \Delta Q = \Delta U$ (II); Adiabatic: $\Delta Q = 0$ (III); Isothermal: $\Delta U = 0 \implies \Delta Q = \Delta W$ (I).
3. **c:** Isothermal: $\Delta U = 0$ (IV); Adiabatic: $\Delta Q = 0$ (II); Isobaric: $\Delta P = 0, \Delta U \neq 0$ (III); Isochoric: $\Delta W = 0$ (I).
4. **c:** $P_i V_i^\gamma = P_f V_f^\gamma \implies \frac{P_f}{P_i} = \left(\frac{V_i}{V_f}\right)^\gamma = 8^{5/3} = (2^3)^{5/3} = 2^5 = 32$.
5. **a:** Isothermal ($V_0 \to 4V_0$): $W_1 = P_0 V_0 \ln 4 = 2 P_0 V_0 \ln 2$, final pressure $P_0/4$. Isobaric ($4V_0 \to V_0$ at $P_0/4$): $W_2 = \frac{P_0}{4}(-3V_0) = -0.75 P_0 V_0$. Isochoric: $W_3 = 0$. Over the cycle $\Delta U = 0$, so $Q_{\text{net}} = W_{\text{net}} = P_0 V_0(2\ln 2 - 0.75)$.
6. **c:** Rigid diatomic has $f = 5 \implies \gamma_1 = 7/5 = 1.4$. Vibrational modes add degrees of freedom ($f = 7 \implies \gamma_2 = 9/7 \approx 1.286$). Thus $\gamma_2 < \gamma_1$.
7. **b:** $T_1 = 273\text{ K}$, $\gamma - 1 = 0.5$. $T_2 = T_1(4)^{0.5} = 273 \times 2 = 546\text{ K}$. Therefore $\Delta T = 546 - 273 = 273\text{ K}$.
8. **a:** $P \propto 1/V$ is Isothermal (III); heat split between $\Delta U$ and $W$ is Isobaric (IV); no heat exchange is Adiabatic (I); zero work is Isochoric (II).
9. **a:** $W = \frac{nR(T_i - T_f)}{\gamma - 1} = -\frac{nR\Delta T}{\gamma - 1}$, depending solely on temperature change $\Delta T$ for a fixed gas sample.
10. **a:** From $PV = c$, $\left|\frac{dV}{dP}\right|_T = \frac{V}{P}$. From $PV^\gamma = c$, $\left|\frac{dV}{dP}\right|_{\text{adia}} = \frac{V}{\gamma P}$. Since $\gamma > 1$, volume drops faster with pressure increase in an isothermal process, and (R) directly explains (A).
11. **c:** $T_f = T\left(\frac{V}{2V}\right)^{1/2} = \frac{T}{\sqrt{2}}$. Work done: $W = \frac{1 \cdot R(T - T/\sqrt{2})}{3/2 - 1} = 2RT\left(1 - \frac{1}{\sqrt{2}}\right) = RT(2 - \sqrt{2})$.
12. **c:** $P_i(5)^{3/2} = P_f(4)^{3/2} \implies \frac{P_i}{P_f} = \left(\frac{4}{5}\right)^{3/2} = \frac{8}{5\sqrt{5}}$.
13. **a:** Polytropic process with $x = 3/2$: $W = \frac{P_1 V_1 - P_2 V_2}{x - 1} = \frac{P_1 V_1 - P_2 V_2}{1/2} = 2(P_1 V_1 - P_2 V_2)$.
14. **c:** Constant volume ($W = 0$), so $\Delta U = Q = m c_v \Delta T = 0.08\text{ kg} \times (170\text{ cal/kg}^\circ\text{C} \times 4.18\text{ J/cal}) \times 5 \approx 284.2\text{ J} \approx 284\text{ J}$.
15. **b:** Isothermal ($V \to V/8$): $P_A = 8P$. Adiabatic monoatomic ($\gamma = 5/3$): $P_B = P(8)^{5/3} = 32P$. Ratio: $\frac{P_B}{P_A} = \frac{32P}{8P} = 4$.
16. **b:** During adiabatic compression, $Q = 0$, work is done on the gas ($W_{\text{by}} < 0$), so $\Delta U = -W_{\text{by}} > 0$ and temperature rises. Claiming "no change in internal energy" is false.
17. **c:** Rigid diatomic gas has $C_V = \frac{5}{2}R$ and isobaric $W = nR\Delta T$. Thus $\frac{\Delta U}{W} = \frac{5}{2} = \frac{25}{10} \implies x = 25$.
18. **c:** $P_2 = P_1\left(\frac{V_1}{V_2}\right)^{1.5} = 200 \times 4^{1.5} = 1600\text{ kPa}$. $|W| = \frac{P_2 V_2 - P_1 V_1}{\gamma - 1} = \frac{(1600)(0.3) - (200)(1.2)}{0.5} = \frac{480 - 240}{0.5} = 480\text{ J}$ (using $\text{kPa}\cdot\text{L} = \text{J}$).
19. **d:** $W_A = Q_1 - Q_2$, $W_B = \frac{Q_2}{2} - Q_3$. Equal work gives $Q_1 + Q_3 = \frac{3}{2}Q_2$. Divide by $Q_2$ using Carnot ratios $\frac{Q_1}{Q_2} = \frac{T_1}{T}$ and $\frac{Q_3}{Q_2/2} = \frac{T_3}{T}$: $\frac{T_1}{T} + \frac{T_3}{2T} = \frac{3}{2} \implies T = \frac{2}{3}T_1 + \frac{1}{3}T_3$.
20. **d:** $\eta = 1 - \frac{400}{800} = 0.5$. Hence $Q_H = \frac{W}{\eta} = \frac{1200}{0.5} = 2400\text{ J}$.
21. **b:** Isothermal ideal gas means $\Delta T = 0 \implies \Delta U = 0$, so $W = Q = 200\text{ J}$.
22. **b:** Mole conservation: $\frac{4P_0 V}{2T_0} + \frac{2P_0(3V)}{T_0} = \frac{P_f(4V)}{T_0} \implies 2P_0 + 6P_0 = 4P_f \implies P_f = 2P_0$.
23. **b:** Clockwise triangle area $= \frac{1}{2}(500 - 100)\text{ kPa} \times (4 - 1)\text{ L} = \frac{1}{2}(400)(3) = 600\text{ J}$. Cyclic $\Delta U = 0 \implies Q_{\text{net}} = 600\text{ J}$.
24. **b:** $\frac{\Delta U}{Q} = \frac{C_V}{C_P} = \frac{1}{\gamma} = \frac{5}{7} \implies \gamma = \frac{7}{5} = 1.4$ (rigid diatomic).
25. **a:** For a monoatomic gas, $C_P = \frac{5}{2}R$ (isobaric process, $P = \text{const} \implies PV^0 = \text{const} \implies x = 0$).
26. **a:** $\frac{Q_C}{Q_H} = \frac{T_C}{T_H} = \frac{300}{900} = \frac{1}{3}$.
27. **b:** Free expansion into vacuum inside an insulated rigid container has $Q = 0, W = 0 \implies \Delta U = 0 \implies T_f = T_i = 300\text{ K}$.
28. **a:** From $P^{1-\gamma}T^\gamma = \text{const}$, $\frac{T_f}{T_i} = \left(\frac{P_f}{P_i}\right)^{(\gamma - 1)/\gamma} = \left(\frac{1}{2}\right)^{(2/5)/(7/5)} = 2^{-2/7}$.
29. **b:** $T_C = 270\text{ K}$, $T_H = 300\text{ K}$. $\text{COP} = \frac{270}{300 - 270} = \frac{270}{30} = 9$.
30. **c:** $W = nR\Delta T = 1 \times 8.31 \times (127 - 27) = 831\text{ J}$.
31. **b:** $W = \int_{V_0}^{3V_0} \alpha V\,dV = \frac{\alpha}{2}(9V_0^2 - V_0^2) = 4\alpha V_0^2$.
32. **b:** $\Delta S = \frac{mL_f}{T} = \frac{3.36 \times 10^5}{273} \approx 1230.8 \approx 1231\text{ J/K}$.
33. **b:** $W_1 = P_0 V_0 \ln 2$; $W_2 = P_0(2V_0 - V_0) = P_0 V_0$. Hence $\frac{W_2}{W_1} = \frac{1}{\ln 2}$.
34. **c:** $C = \frac{R}{\gamma - 1} - \frac{R}{x - 1}$. When $1 < x < \gamma$, $x - 1 < \gamma - 1$, so $\frac{1}{x - 1} > \frac{1}{\gamma - 1}$ and therefore $C < 0$ (gas cools even as heat enters during expansion!).
35. **c:** Initially $\eta = \frac{1}{3}$; new $\eta' = \frac{1}{2}$, so $\eta' - \eta = \frac{1}{6} = \frac{\Delta T}{T_H} = \frac{50}{T_H} \implies T_H = 300\text{ K}$.
36. **b:** Path $I$: $\Delta U_{12} = Q_I - W_I = 150 - 80 = +70\text{ J}$. Return path $II$: $\Delta U_{21} = -70\text{ J}$, work done *on* gas means $W_{II} = -50\text{ J}$. Thus $Q_{II} = \Delta U_{21} + W_{II} = -70 + (-50) = -120\text{ J}$.
37. **b:** Equal work with full $Q_2$ transferred gives $Q_1 - Q_2 = Q_2 - Q_3 \implies Q_1 + Q_3 = 2Q_2 \implies T_1 + T_3 = 2T_M \implies T_M = \frac{1000 + 250}{2} = 625\text{ K}$.
38. **c:** $\frac{T_f}{T_i} = \left(\frac{P_f}{P_i}\right)^{(\gamma - 1)/\gamma} = (32)^{(2/3)/(5/3)} = 32^{2/5} = (2^5)^{2/5} = 4$. Thus $T_f = 4 \times 300 = 1200\text{ K}$.
39. **b:** Adiabatic means $Q = 0$, so $\Delta U = Q - W = -600\text{ J}$.
40. **b:** Isochoric gives $W = 0$, so $Q = nC_V\Delta T = 2 \times \frac{3}{2}(8.33)\Delta T = 25\Delta T = 100 \implies \Delta T = 4\text{ K}$.
