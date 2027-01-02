# Unit 18: Chemical Kinetics (Class 12)

## Complete List of AMUEEE Topics

- Concept of rate of a chemical reaction: fast, moderate, and slow reactions; average rate and instantaneous rate; units of rate
- Expressing rate in terms of reactants (negative sign) and products (positive sign) using stoichiometric coefficients
- Factors affecting the rate of a reaction: concentration/pressure, temperature, surface area of solids, nature of reactants, catalyst, and radiation
- Rate law (rate expression), specific rate constant ($k$), units of $k$ for $n$-th order and gas-phase reactions
- Elementary vs complex reactions, reaction mechanism, rate-determining step (RDS), order vs molecularity (including zero and fractional orders)
- Zero-order reaction: differential equation, integrated rate law ($[\text{R}] = [\text{R}]_0 - kt$), half-life ($t_{1/2} = [\text{R}]_0/(2k)$), completion time, linear graph, and examples
- First-order reaction: differential equation, integrated rate law ($k = \frac{2.303}{t}\log\frac{[\text{R}]_0}{[\text{R}]}$), exponential form, half-life ($t_{1/2} = 0.693/k$), gas-phase pressure equations, completion-time ratios ($t_{99.9\%} = 10\,t_{50\%}$), linear graphs, and examples
- Pseudo-first-order reactions (acid hydrolysis of ethyl acetate and inversion of cane sugar)
- General $n$-th order half-life proportionality ($t_{1/2} \propto [\text{R}]_0^{1-n}$), initial-rate method, and steady-state concept for consecutive reactions
- Elementary idea of collision theory: collision frequency ($Z$), threshold energy ($E_{\text{th}}$), effective collisions (energy barrier and proper orientation / steric factor $P$)
- Activation energy ($E_a$), activated complex (transition state), exothermic vs endothermic profiles ($\Delta H = E_{a,\text{f}} - E_{a,\text{b}}$), and effect of a catalyst on $E_a$ and equilibrium
- Temperature dependence of rate constant: temperature coefficient ($\mu$), Maxwell–Boltzmann energy distribution, Arrhenius equation ($k = Ae^{-E_a/RT}$), logarithmic straight-line plots ($\ln k$ vs $1/T$ and $\log_{10} k$ vs $1/T$), and the two-temperature equation

---

## Topic 18.1: Rate of Reaction, Rate Law, Order, Molecularity and Integrated Rate Equations

#### Ground-Zero Foundation (Class 8–10 Refresher)

- **What is a chemical reaction?** Starting substances (**reactants**) turn into new substances (**products**). In a balanced equation like $\text{A} + 2\text{B} \to \text{C}$, the numbers in front ($1, 2, 1$) are **stoichiometric coefficients** — they tell you the exact mole recipe (1 mole of $\text{A}$ reacts with 2 moles of $\text{B}$ to produce 1 mole of $\text{C}$).
- **Concentration (Molarity, $[\text{X}]$):** Square brackets around a formula mean its **molar concentration** — the number of moles dissolved per litre of solution ($\text{mol L}^{-1}$ or $\text{M}$). For example, $[\text{A}] = 0.5\text{ M}$ means $0.5$ moles of $\text{A}$ in every $1\text{ L}$ of solution. For gases, partial pressure $P$ (in $\text{atm}$ or $\text{bar}$) plays the same role because $P \propto \text{concentration}$ at constant temperature ($P = CRT$).
- **What is "speed" (rate)?** In physics, speed is distance travelled divided by time ($\Delta x / \Delta t$). In chemistry, **rate of reaction** is the **change in concentration divided by time taken** ($\Delta[\text{X}] / \Delta t$), measured in **$\text{mol L}^{-1}\text{ s}^{-1}$** (or $\text{mol L}^{-1}\text{ min}^{-1}$, $\text{atm s}^{-1}$ for gases).
- **Why Thermodynamics is NOT enough:** Thermodynamics (Unit 06) tells you *whether* a reaction can happen ($\Delta G < 0$). Equilibrium (Unit 07) tells you *how far* it goes ($K$). **Chemical Kinetics** answers the third big question: **HOW FAST does it happen?** For instance, turning diamond into graphite is thermodynamically spontaneous ($\Delta G < 0$), yet it takes millions of years — so kinetics explains why your diamond ring stays safe!
- **Three quick math tools you will use here:**
  - **Negative sign for disappearing quantities:** If concentration drops from $1.0\text{ M}$ to $0.6\text{ M}$, the change is $0.6 - 1.0 = -0.4\text{ M}$. Putting a minus sign in front ($-\Delta[\text{R}]/\Delta t$) makes the reaction rate a **positive** number!
  - **Logarithms:** $\ln x = 2.303\log_{10} x$. Key JEE values to memorize: $\log_{10} 2 = 0.3010$ (often rounded to $0.30$), $\log_{10} 3 = 0.4771$, $\log_{10} 5 = 0.6990$, $\log_{10} 10 = 1$, and $\ln 2 = 0.693$.
  - **Slope of a straight line:** For $y = mx + c$, $m$ is the **slope** (tilt) and $c$ is the **$y$-intercept** (where the line hits the vertical axis at $x = 0$).

#### Everyday Intuition

Think about **cooking rice or boiling potatoes** in your kitchen!

- Imagine you have raw rice (reactant) turning into cooked rice (product). The **speed of cooking** measures how many grams of raw rice vanish per minute — or equivalently, how many grams of cooked rice appear per minute. That is the **rate of reaction**!
- **Average vs Instantaneous speed:** If a chef cooks $100\text{ g}$ of rice in $20\text{ min}$, the *average* rate is $5\text{ g/min}$. Yet cooking isn't uniform every second — at the start the pot is warming up slowly, in the middle it boils furiously, and near the end very little raw rice remains so the speed slows down. The speed at one exact tick of the stopwatch (say, $t = 10\text{ min}$) is the **instantaneous rate** (just like your car's speedometer reading vs total trip distance/time!).
- **Everyday factors that speed up cooking:**
  - **Higher temperature** (turning up the stove burner or using a pressure cooker) makes food cook much faster.
  - **Smaller pieces / larger surface area** (chopping potatoes into tiny cubes instead of boiling one huge whole potato) lets heat and water touch more surface at once.
  - **More reactant / crowded ingredients** (for gases, squeezing into a smaller vessel raises pressure) causes faster collisions.
  - **Right kind of dish** (making instant noodles takes 2 minutes, boiling dry chickpeas takes hours — just like *nature of reactants*!).
  - **A shortcut helper** (adding a pinch of baking soda softens chickpeas much faster — just like a **catalyst**!).
- **What is a "half-life" ($t_{1/2}$)?** Suppose a busy baker starts with $80$ raw samosas. In a **zero-order** kitchen, the single fryer handles a fixed $10$ samosas per minute no matter how big the pile is — so the first half ($80 \to 40$) takes $4\text{ min}$, and the next half ($40 \to 20$) takes only $2\text{ min}$! In a **first-order** process, *half of whatever is left* finishes every fixed interval — $80 \to 40$ takes $4\text{ min}$, $40 \to 20$ takes $4\text{ min}$, and $20 \to 10$ also takes $4\text{ min}$!

#### Step-by-Step Concept Mechanism

##### 1. Types of Reactions by Speed & Defining Rate

Reactions fall into three broad speed categories:

- **Very fast (instantaneous) reactions:** Complete in $10^{-14}\text{ to }10^{-16}\text{ s}$ — mostly ionic precipitation or neutralization in aqueous solution, e.g., $\text{AgNO}_3(aq) + \text{NaCl}(aq) \to \text{AgCl}(s)\downarrow + \text{NaNO}_3(aq)$. Too fast for ordinary stopwatches!
- **Very slow reactions:** Take days, months, or years — e.g., rusting of iron in damp air, fermentation of sugar, or diamond converting to graphite. Too slow for routine lab rate studies!
- **Moderate reactions:** Proceed at measurable speeds (seconds to hours) — e.g., inversion of cane sugar ($\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{C}_6\text{H}_{12}\text{O}_6 + \text{C}_6\text{H}_{12}\text{O}_6$), hydrolysis of starch, decomposition of $\text{H}_2\text{O}_2$ or $\text{N}_2\text{O}_5$. Chemical kinetics mainly studies these!

Now consider a simple reaction $\text{R} \to \text{P}$ (where $[\text{R}]$ decreases and $[\text{P}]$ increases over time):

- **Average rate ($r_{\text{av}}$)** over a finite time interval $\Delta t = t_2 - t_1$:
  $$r_{\text{av}} = -\frac{\Delta[\text{R}]}{\Delta t} = -\frac{[\text{R}]_2 - [\text{R}]_1}{t_2 - t_1} = +\frac{\Delta[\text{P}]}{\Delta t} = +\frac{[\text{P}]_2 - [\text{P}]_1}{t_2 - t_1}$$
- **Instantaneous rate ($r_{\text{inst}}$)** as $\Delta t \to 0$ (the slope of the **tangent** to the concentration–time curve at time $t$):
  $$r_{\text{inst}} = -\frac{d[\text{R}]}{dt} = +\frac{d[\text{P}]}{dt}$$
- **Rate of reaction is ALWAYS positive.** Reactants take a minus sign (since $\Delta[\text{R}] < 0$), and products take a plus sign (since $\Delta[\text{P}] > 0$).

##### 2. Stoichiometry Signs — One Unique Rate for the Whole Reaction

For a general balanced reaction:
$$a\text{A} + b\text{B} \longrightarrow c\text{C} + d\text{D}$$

If $2$ moles of $\text{A}$ vanish for every $1$ mole of $\text{B}$, then $-\frac{d[\text{A}]}{dt}$ is twice as large as $-\frac{d[\text{B}]}{dt}$. To get **one unique rate of reaction**, divide each species' rate of change by its stoichiometric coefficient:

$$\text{Rate} = -\frac{1}{a}\frac{d[\text{A}]}{dt} = -\frac{1}{b}\frac{d[\text{B}]}{dt} = +\frac{1}{c}\frac{d[\text{C}]}{dt} = +\frac{1}{d}\frac{d[\text{D}]}{dt}$$

*Example:* For $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$:
$$\text{Rate} = -\frac{d[\text{N}_2]}{dt} = -\frac{1}{3}\frac{d[\text{H}_2]}{dt} = +\frac{1}{2}\frac{d[\text{NH}_3]}{dt}$$
Notice the wording trap! **"Rate of disappearance of $\text{H}_2$"** means $-\frac{d[\text{H}_2]}{dt}$ (NO $\frac{1}{3}$!), whereas **"Rate of reaction"** means $-\frac{1}{3}\frac{d[\text{H}_2]}{dt}$!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 285" width="100%" role="img" aria-label="Concentration versus time curve illustrating reactant decay, product rise, average rate secant, and instantaneous rate tangent">
  <defs>
    <marker id="u18t1-arr-cur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Concentration vs Time: Average Rate (Secant) vs Instantaneous Rate (Tangent)</text>

  <!-- Left panel: Reactant R -->
  <rect x="20" y="36" width="360" height="236" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="200" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#DC2626">Reactant [R] Decreases (−d[R]/dt)</text>
  <!-- Axes -->
  <line x1="66" y1="234" x2="352" y2="234" stroke="currentColor" stroke-width="1.6" marker-end="url(#u18t1-arr-cur)"/>
  <line x1="66" y1="234" x2="66" y2="74" stroke="currentColor" stroke-width="1.6" marker-end="url(#u18t1-arr-cur)"/>
  <text x="355" y="238" font-size="11" font-weight="600" fill="currentColor">t</text>
  <text x="58" y="72" text-anchor="end" font-size="11" font-weight="600" fill="currentColor">[R]</text>
  <text x="58" y="88" text-anchor="end" font-size="9.5" fill="currentColor">[R]₀</text>
  <!-- Exponential curve -->
  <path d="M 66 86 Q 112 162, 180 192 T 340 222" fill="none" stroke="#DC2626" stroke-width="2.5"/>
  <!-- Secant for average rate between t1=108,y=137 and t^2=212,y=200 -->
  <line x1="108" y1="137" x2="212" y2="200" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="5,3"/>
  <circle cx="108" cy="137" r="4" fill="#2563EB"/>
  <circle cx="212" cy="200" r="4" fill="#2563EB"/>
  <!-- Dashed drop lines -->
  <line x1="108" y1="137" x2="108" y2="234" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="3,3"/>
  <line x1="212" y1="200" x2="212" y2="234" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="3,3"/>
  <text x="108" y="248" text-anchor="middle" font-size="9.5" fill="currentColor">t₁</text>
  <text x="212" y="248" text-anchor="middle" font-size="9.5" fill="currentColor">t₂</text>
  <text x="160" y="261" text-anchor="middle" font-size="9.5" fill="#2563EB">r_av = −Δ[R]/Δt (slope of secant)</text>
  <!-- Tangent at t=146, y=168 -->
  <line x1="94" y1="126" x2="220" y2="222" stroke="#0F9D58" stroke-width="2"/>
  <circle cx="146" cy="166" r="4" fill="#0F9D58"/>
  <text x="255" y="136" font-size="9.8" font-weight="700" fill="#0F9D58">Tangent at t</text>
  <text x="255" y="150" font-size="9.5" fill="#0F9D58">r_inst = −d[R]/dt</text>
  <line x1="252" y1="142" x2="184" y2="191" stroke="#0F9D58" stroke-width="1" stroke-dasharray="2,2"/>
  <!-- Note on steepness -->
  <text x="252" y="100" font-size="9.5" fill="currentColor" opacity="0.8">Steeper curve = faster</text>
  <text x="252" y="113" font-size="9.5" fill="currentColor" opacity="0.8">Flattens as [R] falls</text>

  <!-- Right panel: Product P -->
  <rect x="400" y="36" width="360" height="236" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="580" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">Product [P] Increases (+d[P]/dt)</text>
  <!-- Axes -->
  <line x1="446" y1="234" x2="732" y2="234" stroke="currentColor" stroke-width="1.6" marker-end="url(#u18t1-arr-cur)"/>
  <line x1="446" y1="234" x2="446" y2="74" stroke="currentColor" stroke-width="1.6" marker-end="url(#u18t1-arr-cur)"/>
  <text x="735" y="238" font-size="11" font-weight="600" fill="currentColor">t</text>
  <text x="438" y="72" text-anchor="end" font-size="11" font-weight="600" fill="currentColor">[P]</text>
  <text x="438" y="92" text-anchor="end" font-size="9.5" fill="currentColor">[R]₀</text>
  <line x1="446" y1="88" x2="720" y2="88" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="4,3"/>
  <!-- Rising curve -->
  <path d="M 446 234 Q 492 152, 562 120 T 720 94" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <!-- Secant -->
  <line x1="488" y1="181" x2="592" y2="112" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="5,3"/>
  <circle cx="488" cy="181" r="4" fill="#2563EB"/>
  <circle cx="592" cy="112" r="4" fill="#2563EB"/>
  <line x1="488" y1="181" x2="488" y2="234" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="3,3"/>
  <line x1="592" y1="112" x2="592" y2="234" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="3,3"/>
  <text x="488" y="248" text-anchor="middle" font-size="9.5" fill="currentColor">t₁</text>
  <text x="592" y="248" text-anchor="middle" font-size="9.5" fill="currentColor">t₂</text>
  <text x="556" y="261" text-anchor="middle" font-size="9.5" fill="#2563EB">r_av = +Δ[P]/Δt (positive slope)</text>
  <text x="640" y="160" font-size="9.8" font-weight="700" fill="#0F9D58">At any instant t:</text>
  <text x="640" y="175" font-size="9.5" fill="currentColor">−d[R]/dt = +d[P]/dt</text>
  <text x="640" y="190" font-size="9.5" fill="currentColor">(for 1:1 reaction R → P)</text>
</svg>

##### 3. Factors Affecting the Rate of a Reaction

1. **Concentration (or Pressure of gases):** Higher concentration means more reactant molecules per unit volume $\implies$ more frequent collisions $\implies$ faster rate (except zero-order reactions!). Note: adding pure extra solution of the **same** molarity does **not** change concentration or rate!
2. **Temperature:** Increasing temperature increases kinetic energy and the fraction of energetic collisions; for most reactions, a **$10^\circ\text{C}$ rise roughly doubles or triples the rate**.
3. **Surface Area of Solids:** Crushing or powdering a solid reactant exposes far more surface particles to collisions, speeding up the reaction (coal dust burns explosively compared to a single coal lump).
4. **Nature of Reactants:** Ionic reactions (bond-free electron/ion attractions) are instant; covalent reactions require breaking strong bonds first and are slower (e.g., $\text{NO}$ oxidizes rapidly in air while $\text{CO}$ oxidizes slowly).
5. **Catalyst:** A substance that speeds up a reaction via a lower-energy alternative pathway without being permanently consumed (an **inhibitor / negative catalyst** slows it down).
6. **Exposure to Radiation (Photochemical reactions):** Certain reactions (like $\text{H}_2 + \text{Cl}_2 \xrightarrow{h\nu} 2\text{HCl}$) require photons of light to initiate.

##### 4. Rate Law, Rate Constant ($k$), and Order of Reaction

For $a\text{A} + b\text{B} \to \text{Products}$, the **experimentally determined** dependence of rate on reactant concentrations is the **rate law** (or **differential rate equation**):
$$\text{Rate} = -\frac{d[\text{R}]}{dt} = k[\text{A}]^x[\text{B}]^y$$

- **$x$** = order with respect to $\text{A}$; **$y$** = order with respect to $\text{B}$.
- **Overall order of reaction ($n$) = $x + y$**.
- **CRITICAL RULE:** $x$ and $y$ may or may NOT equal the stoichiometric coefficients $a$ and $b$! You **must** determine order from **experiment** (unless the problem explicitly states the reaction is an **elementary** single-step reaction).
- Order can be **positive integer ($1, 2, 3$), zero ($0$), fractional ($1/2, 3/2$), or even negative** (inhibiting species). Order rarely exceeds $3$.
- **$k$ is the rate constant (specific reaction rate):** It equals the reaction rate when every reactant concentration is $1\text{ mol L}^{-1}$. It **depends only on temperature and catalyst** (and nature of reaction), **NOT** on reactant concentration!

**Units of Rate Constant $k$** (for overall order $n$):
$$\text{Units of } k = \frac{\text{mol L}^{-1}\text{ s}^{-1}}{(\text{mol L}^{-1})^n} = (\text{mol L}^{-1})^{1-n}\text{ s}^{-1} = \text{mol}^{1-n}\text{ L}^{n-1}\text{ s}^{-1}$$

- **Zero order ($n = 0$):** $\text{mol L}^{-1}\text{ s}^{-1}$ (same unit as rate!) — gas phase: $\text{atm s}^{-1}$.
- **First order ($n = 1$):** $\text{s}^{-1}$ (or $\text{min}^{-1}$, $\text{hr}^{-1}$) — gas phase: $\text{s}^{-1}$ (no concentration or pressure unit!).
- **Order $1.5$ ($n = 3/2$):** $\text{mol}^{-1/2}\text{ L}^{1/2}\text{ s}^{-1}$.
- **Second order ($n = 2$):** $\text{L mol}^{-1}\text{ s}^{-1}$ (or $\text{M}^{-1}\text{ s}^{-1}$) — gas phase: $\text{atm}^{-1}\text{ s}^{-1}$.
- **Third order ($n = 3$):** $\text{L}^2\text{ mol}^{-2}\text{ s}^{-1}$ — gas phase: $\text{atm}^{-2}\text{ s}^{-1}$.

##### 5. Elementary vs Complex Reactions, Order vs Molecularity

- **Elementary reaction:** Takes place in a **single step**. Here, order equals molecularity!
- **Complex reaction:** Takes place in a sequence of elementary steps (a **reaction mechanism**). Think of a relay race — the team's finish time is controlled by the **slowest runner**, called the **rate-determining step (RDS)**! So the overall rate law comes from the **slowest step** (and if an unstable intermediate appears in it, we replace it using equilibrium/steady-state expressions from the fast steps).
- **Molecularity:** The number of reacting species (atoms, ions, or molecules) colliding **simultaneously** in an **elementary** step to bring about the reaction (unimolecular $= 1$, bimolecular $= 2$, termolecular $= 3$). A simultaneous 4-body collision is statistically almost impossible, so molecularity $> 3$ is practically nonexistent!

**Key Differences: Order vs Molecularity**

- **Definition:** *Order* is the sum of concentration exponents in the experimental rate law; *Molecularity* is the count of species colliding simultaneously in an elementary step.
- **How found:** *Order* is strictly **experimental**; *Molecularity* is a **theoretical** concept from the mechanism.
- **Allowed values:** *Order* can be **$0$, positive integer, negative, or fractional**; *Molecularity* is **always a positive whole number** ($1, 2$, or rarely $3$) — **never $0$, negative, or fractional**.
- **Scope:** *Order* applies to **both elementary and complex** reactions (overall order); *Molecularity* applies **only to elementary steps** (it has no meaning for a complex multi-step reaction as a whole!).
- **Change with conditions:** *Order* can occasionally change with pressure/temperature/solvent (e.g., high vs low pressure decomposition of $\text{NH}_3$); *Molecularity* is fixed for a given elementary step.

##### 6. Integrated Rate Equations — Zero Order ($n = 0$)

For $\text{R} \to \text{P}$ with rate independent of $[\text{R}]$:
$$-\frac{d[\text{R}]}{dt} = k[\text{R}]^0 = k$$

Integrating from $[\text{R}]_0$ at $t = 0$ to $[\text{R}]$ at time $t$:
$$[\text{R}] = -kt + [\text{R}]_0 \quad \Longleftrightarrow \quad k = \frac{[\text{R}]_0 - [\text{R}]}{t}$$

- **Linear Graph:** Plot **$[\text{R}]$ vs $t$** $\implies$ straight line with **slope $= -k$** and **$y$-intercept $= [\text{R}]_0$**. (Also **Rate vs $[\text{R}]$** is a horizontal flat line at height $k$!)
- **Half-life ($t_{1/2}$):** Set $[\text{R}] = [\text{R}]_0 / 2$:
  $$t_{1/2} = \frac{[\text{R}]_0}{2k} \quad \implies \quad t_{1/2} \propto [\text{R}]_0$$
  (Doubling the initial concentration **doubles** the half-life!)
- **Time for $100\%$ completion ($t_{100\%}$):** Set $[\text{R}] = 0$:
  $$t_{100\%} = \frac{[\text{R}]_0}{k} = 2\,t_{1/2}$$
  A zero-order reaction **finishes completely in a finite time**! (And $t_{75\%} = 1.5\,t_{50\%}$.)
- **Classic Examples:** Thermal decomposition of gaseous $\text{NH}_3$ on a hot platinum catalyst at high pressure ($2\text{NH}_3(g) \xrightarrow{\text{Pt}, 1130\text{ K}} \text{N}_2(g) + 3\text{H}_2(g)$); decomposition of $\text{HI}$ on a gold surface; photochemical combination $\text{H}_2(g) + \text{Cl}_2(g) \xrightarrow{h\nu} 2\text{HCl}(g)$ over water; many enzyme-catalysed reactions at high substrate concentration.

##### 7. Integrated Rate Equations — First Order ($n = 1$)

For $\text{R} \to \text{P}$ where rate is directly proportional to $[\text{R}]$:
$$-\frac{d[\text{R}]}{dt} = k[\text{R}]$$

Integrating from $[\text{R}]_0$ at $t = 0$ to $[\text{R}]$ at time $t$ gives **four equivalent forms**:

1. **Natural log form:** $k = \frac{1}{t}\ln\frac{[\text{R}]_0}{[\text{R}]}$ (or $\ln[\text{R}] = -kt + \ln[\text{R}]_0$)
2. **Base-10 log form (NCERT/AMUEEE favourite!):**
   $$k = \frac{2.303}{t}\log_{10}\frac{[\text{R}]_0}{[\text{R}]} \quad \Longleftrightarrow \quad \log_{10}[\text{R}] = -\frac{k}{2.303}t + \log_{10}[\text{R}]_0$$
   Also written as $\log_{10}\frac{[\text{R}]_0}{[\text{R}]} = \frac{k}{2.303}t$ (straight line through the origin with slope $+\frac{k}{2.303}$!) and in terms of initial amount $a$ and amount reacted $x$: $k = \frac{2.303}{t}\log_{10}\frac{a}{a - x}$.
3. **Exponential form:** $[\text{R}] = [\text{R}]_0\,e^{-kt}$ (so $[\text{R}]$ approaches $0$ only as $t \to \infty$ — **theoretically, a first-order reaction never reaches $100\%$ completion!**).
4. **Interval form (between times $t_1$ and $t_2$):**
   $$k = \frac{2.303}{t_2 - t_1}\log_{10}\frac{[\text{R}]_1}{[\text{R}]_2}$$

- **Half-life ($t_{1/2}$):** Set $[\text{R}] = [\text{R}]_0/2$:
  $$t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k}$$
  **Independent of initial concentration $[\text{R}]_0$!** After $m$ half-lives ($t = m\,t_{1/2}$), the fraction remaining is:
  $$[\text{R}] = \frac{[\text{R}]_0}{2^m}$$
- **Percentage Completion Ratios (huge AMUEEE/JEE shortcut!):**
  - $t_{50\%} = \frac{0.693}{k} = \frac{2.303}{k}\log 2$
  - $t_{75\%} = \frac{2.303}{k}\log\frac{100}{25} = \frac{2.303}{k}\log 4 = \mathbf{2\,t_{50\%}}$
  - $t_{87.5\%} = \frac{2.303}{k}\log 8 = \mathbf{3\,t_{50\%}}$
  - $t_{90\%} = \frac{2.303}{k}\log 10 = \frac{2.303}{k} \approx \mathbf{3.32\,t_{50\%}}$
  - $t_{99\%} = \frac{2.303}{k}\log 100 = 2\left(\frac{2.303}{k}\right) \approx \mathbf{6.64\,t_{50\%}} = 2\,t_{90\%}$
  - $t_{99.9\%} = \frac{2.303}{k}\log 1000 = 3\left(\frac{2.303}{k}\right) \approx \mathbf{10\,t_{50\%}} = 1.5\,t_{99\%} = 3\,t_{90\%}$
- **Gas-Phase First-Order Reactions (Total Pressure Method):**
  For $\text{A}(g) \to \text{B}(g) + \text{C}(g)$ starting with pure $\text{A}$ at initial pressure $P_i$:
  - At time $t$: $P_A = P_i - x$, $P_B = x$, $P_C = x \implies P_t = P_i + x \implies x = P_t - P_i$.
  - Therefore $P_A = P_i - (P_t - P_i) = \mathbf{2P_i - P_t}$, giving:
    $$k = \frac{2.303}{t}\log_{10}\frac{P_i}{2P_i - P_t}$$
  - **General stoichiometry $\text{A}(g) \to n\,\text{products}(g)$:** $P_t = P_i + (n-1)x \implies P_A = \frac{nP_i - P_t}{n - 1}$, and since $P_\infty = nP_i$:
    $$k = \frac{2.303}{t}\log_{10}\frac{P_\infty - P_i}{P_\infty - P_t}$$
    *(Universal formula that works for any $n > 1$, like $\text{A} \to 2\text{B} + \text{C}$ where $n = 3$!)*
- **Classic Examples:** All natural and artificial **radioactive decay**, hydrogenation of ethene ($\text{C}_2\text{H}_4 + \text{H}_2 \to \text{C}_2\text{H}_6$), decomposition of $\text{N}_2\text{O}_5$, $\text{H}_2\text{O}_2$, $\text{SO}_2\text{Cl}_2$, and $\text{NH}_4\text{NO}_2$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 300" width="100%" role="img" aria-label="Straight-line integrated rate law plots for zero-order and first-order reactions">
  <defs>
    <marker id="u18t1-ord-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Signature Straight-Line Graphs: Zero-Order vs First-Order Reactions</text>

  <!-- Panel 1: Zero-Order [R] vs t -->
  <rect x="18" y="38" width="236" height="248" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="136" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">Zero-Order: [R] vs t</text>
  <text x="136" y="72" text-anchor="middle" font-size="9.5" fill="currentColor">[R] = −kt + [R]₀</text>
  <line x1="56" y1="224" x2="232" y2="224" stroke="currentColor" stroke-width="1.5" marker-end="url(#u18t1-ord-arr)"/>
  <line x1="56" y1="224" x2="56" y2="88" stroke="currentColor" stroke-width="1.5" marker-end="url(#u18t1-ord-arr)"/>
  <text x="234" y="236" text-anchor="end" font-size="10" font-weight="600" fill="currentColor">t</text>
  <text x="48" y="92" text-anchor="end" font-size="10" font-weight="600" fill="currentColor">[R]</text>
  <line x1="56" y1="108" x2="206" y2="224" stroke="#DC2626" stroke-width="2.5"/>
  <circle cx="56" cy="108" r="3.5" fill="#DC2626"/>
  <circle cx="206" cy="224" r="3.5" fill="#DC2626"/>
  <text x="50" y="112" text-anchor="end" font-size="9" font-weight="700" fill="#DC2626">[R]₀</text>
  <text x="206" y="238" text-anchor="middle" font-size="8.8" font-weight="700" fill="#DC2626">[R]₀/k</text>
  <text x="155" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">Slope = −k</text>
  <text x="136" y="256" text-anchor="middle" font-size="9.2" fill="currentColor">t₁/₂ = [R]₀/(2k)</text>
  <text x="136" y="271" text-anchor="middle" font-size="8.8" fill="currentColor" opacity="0.8">Reaches zero at finite t</text>

  <!-- Panel 2: First-Order log10[R] vs t -->
  <rect x="272" y="38" width="236" height="248" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="390" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563EB">First-Order: log₁₀[R] vs t</text>
  <text x="390" y="72" text-anchor="middle" font-size="9.5" fill="currentColor">log[R] = −(k/2.303)t + log[R]₀</text>
  <line x1="312" y1="224" x2="486" y2="224" stroke="currentColor" stroke-width="1.5" marker-end="url(#u18t1-ord-arr)"/>
  <line x1="312" y1="224" x2="312" y2="88" stroke="currentColor" stroke-width="1.5" marker-end="url(#u18t1-ord-arr)"/>
  <text x="488" y="236" text-anchor="end" font-size="10" font-weight="600" fill="currentColor">t</text>
  <text x="304" y="92" text-anchor="end" font-size="9.5" font-weight="600" fill="currentColor">log[R]</text>
  <line x1="312" y1="108" x2="466" y2="202" stroke="#2563EB" stroke-width="2.5"/>
  <circle cx="312" cy="108" r="3.5" fill="#2563EB"/>
  <text x="306" y="112" text-anchor="end" font-size="8.2" font-weight="700" fill="#2563EB">log[R]₀</text>
  <text x="412" y="140" text-anchor="middle" font-size="9.2" font-weight="700" fill="#2563EB">Slope =</text>
  <text x="412" y="153" text-anchor="middle" font-size="9.2" font-weight="700" fill="#2563EB">−k / 2.303</text>
  <text x="390" y="256" text-anchor="middle" font-size="9.2" fill="currentColor">t₁/₂ = 0.693/k (const)</text>
  <text x="390" y="271" text-anchor="middle" font-size="8.8" fill="currentColor" opacity="0.8">For ln[R] vs t: slope = −k</text>

  <!-- Panel 3: First-Order log([R]0/[R]) vs t -->
  <rect x="526" y="38" width="236" height="248" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="644" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">First-Order: log([R]₀/[R]) vs t</text>
  <text x="644" y="72" text-anchor="middle" font-size="9.5" fill="currentColor">log([R]₀/[R]) = (k/2.303)t</text>
  <line x1="564" y1="224" x2="740" y2="224" stroke="currentColor" stroke-width="1.5" marker-end="url(#u18t1-ord-arr)"/>
  <line x1="564" y1="224" x2="564" y2="88" stroke="currentColor" stroke-width="1.5" marker-end="url(#u18t1-ord-arr)"/>
  <text x="742" y="236" text-anchor="end" font-size="10" font-weight="600" fill="currentColor">t</text>
  <text x="556" y="92" text-anchor="end" font-size="8.6" font-weight="600" fill="currentColor">log</text>
  <text x="556" y="102" text-anchor="end" font-size="7.8" fill="currentColor">[R]₀/[R]</text>
  <line x1="564" y1="224" x2="722" y2="108" stroke="#0F9D58" stroke-width="2.5"/>
  <circle cx="564" cy="224" r="3.5" fill="#0F9D58"/>
  <text x="656" y="182" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0F9D58">Slope = +k / 2.303</text>
  <text x="644" y="241" text-anchor="middle" font-size="8.8" fill="#0F9D58">Passes through origin (0, 0)</text>
  <text x="644" y="256" text-anchor="middle" font-size="9.2" fill="currentColor">Intercept = 0</text>
  <text x="644" y="271" text-anchor="middle" font-size="8.8" fill="currentColor" opacity="0.8">Positive linear rise</text>
</svg>

##### 8. Pseudo-First-Order Reactions, General $n$-th Order & Consecutive Reactions

- **Pseudo-first-order reaction:** A reaction that is genuinely higher order (usually bimolecular/second-order), yet **behaves like first-order** because one reactant (usually the solvent, water) is present in **huge excess** so its concentration stays practically constant!
  - *Example 1 (Hydrolysis of ester):* $\text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O}\text{ (excess)} \xrightarrow{\text{H}^+} \text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH}$. True rate $= k'[\text{ester}][\text{H}_2\text{O}]$. Since $[\text{H}_2\text{O}] \approx 55.5\text{ M}$ barely changes, $k = k'[\text{H}_2\text{O}]$ is constant, giving $\text{Rate} = k[\text{ester}]$! (Molecularity $= 2$, pseudo-order $= 1$.)
  - *Example 2 (Inversion of cane sugar):* $\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O}\text{ (excess)} \xrightarrow{\text{H}^+} \text{C}_6\text{H}_{12}\text{O}_6\text{ (glucose)} + \text{C}_6\text{H}_{12}\text{O}_6\text{ (fructose)}$.
- **General $n$-th order half-life scaling:** For any reaction of order $n$ (except using the limit for $n = 1$, where $[\text{R}]_0^0 = 1$):
  $$t_{1/2} \propto \frac{1}{[\text{R}]_0^{n-1}} = [\text{R}]_0^{1-n}$$
  - Check: $n = 0 \implies t_{1/2} \propto [\text{R}]_0$; $n = 1 \implies t_{1/2} \propto [\text{R}]_0^0$ (constant!); $n = 2 \implies t_{1/2} \propto 1/[\text{R}]_0$ (specifically $t_{1/2} = \frac{1}{k[\text{R}]_0}$, and $\frac{1}{[\text{R}]} - \frac{1}{[\text{R}]_0} = kt$!).
  - Comparing two experiments at different initial concentrations: $\frac{(t_{1/2})_1}{(t_{1/2})_2} = \left(\frac{[\text{R}]_{0,2}}{[\text{R}]_{0,1}}\right)^{n-1}$.
- **Consecutive Reactions & Steady-State Approximation:** In $\text{A} \xrightarrow{k_1} \text{B} \xrightarrow{k_2} \text{C}$, the intermediate $\text{B}$ is simultaneously formed from $\text{A}$ and consumed to form $\text{C}$:
  $$\frac{d[\text{B}]}{dt} = k_1[\text{A}] - k_2[\text{B}]$$
  Under the **steady-state approximation** (when net rate of change of $[\text{B}]$ is set to zero, $\frac{d[\text{B}]}{dt} = 0$), we immediately obtain:
  $$k_1[\text{A}] = k_2[\text{B}] \quad \implies \quad [\text{B}] = \frac{k_1}{k_2}[\text{A}]$$

#### Symbols & Conditions

- $[\text{R}]_0$, $[\text{R}]$: Initial molar concentration (at $t = 0$) and concentration remaining at time $t$ ($\text{mol L}^{-1}$).
- $k$: Rate constant (units $= (\text{mol L}^{-1})^{1-n}\text{ s}^{-1}$); constant at fixed temperature and catalyst.
- $n = x + y$: Overall order of reaction (experimental).
- $t_{1/2}$ (or $t_{50\%}$): Half-life — time for reactant concentration to fall to half its initial value.
- $P_i, P_t, P_\infty$: Initial pressure of pure gaseous reactant, total pressure at time $t$, and final total pressure at $t \to \infty$ (constant volume and temperature, ideal gases).
- $\log$: Means **base-10** logarithm ($\log_{10}$) in NCERT/JEE/AMUEEE; $\ln$: means **natural** logarithm ($\log_e = 2.303\log_{10}$).

#### Common Mistakes & Traps

- **Trap 1 — Guessing order from stoichiometric coefficients:** In $2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$, the coefficient is $2$, yet the reaction is **first-order**! Never equate order with coefficient unless told the step is **elementary**.
- **Trap 2 — Forgetting the factor of $2.303$:** On a $\log_{10}[\text{R}]$ vs $t$ graph, the slope is **$-k/2.303$**, NOT $-k$! Only on a $\ln[\text{R}]$ vs $t$ graph is the slope $-k$.
- **Trap 3 — Confusing "rate of disappearance" with "rate of reaction":** In $2\text{A} \to \text{B}$, $-\frac{d[\text{A}]}{dt}$ is **twice** the rate of reaction ($-\frac{1}{2}\frac{d[\text{A}]}{dt}$).
- **Trap 4 — Confusing "amount reacted ($x$)" with "amount remaining ($[\text{R}]$)":** If a reaction is $80\%$ **complete**, $[\text{R}] = 20\%$ of $[\text{R}]_0$ (NOT $80\%$!). Write $\frac{[\text{R}]_0}{[\text{R}]} = \frac{100}{20} = 5$. Conversely, "decomposed **to** $1/8$" means $[\text{R}] = [\text{R}]_0/8$ directly!
- **Trap 5 — Volume vs Concentration confusion:** Doubling the volume of a $10\text{ M}$ stock solution (pouring $200\text{ mL}$ instead of $100\text{ mL}$ of $10\text{ M}$ $\text{A}$) does **NOT** change concentration or rate! Only adding *solvent* dilutes the concentration.
- **Trap 6 — Matching units of $k$ and $t$:** If $k$ is in $\text{min}^{-1}$, time $t$ MUST be in **minutes** (not seconds!).
- **Trap 7 — Zero-order gas-phase trap:** Total pressure formula $k = \frac{2.303}{t}\log\frac{P_i}{2P_i - P_t}$ holds **only** for $\text{A}(g) \to \text{B}(g) + \text{C}(g)$ (1 mole gas $\to$ 2 moles gas). If $\text{A}(g) \to 2\text{B}(g) + \text{C}(g)$, use $k = \frac{2.303}{t}\log\frac{P_\infty - P_i}{P_\infty - P_t}$!

#### Speed Shortcuts

- **Instant Order Check from Units of $k$:** Look at the power of $\text{s}^{-1}$ and $\text{mol}$: $\text{s}^{-1}$ alone $\to$ **1st order**; $\text{mol L}^{-1}\text{ s}^{-1}$ $\to$ **0th order**; $\text{L mol}^{-1}\text{ s}^{-1}$ $\to$ **2nd order**; $\text{L}^2\text{ mol}^{-2}\text{ s}^{-1}$ $\to$ **3rd order**.
- **First-Order Fraction Mental Ladder:** $100\% \xrightarrow{1\,t_{1/2}} 50\% \xrightarrow{2\,t_{1/2}} 25\% \xrightarrow{3\,t_{1/2}} 12.5\% \xrightarrow{4\,t_{1/2}} 6.25\%$. So $t_{75\%} = 2t_{1/2}$, $t_{87.5\%} = 3t_{1/2}$, $t_{93.75\%} = 4t_{1/2}$, and $t_{99.9\%} = 10t_{1/2}$!
- **Ratio Shortcut for First-Order Time Comparison:** Never solve for $k$ if asked for a ratio of two times! Just write $\frac{t_1}{t_2} = \frac{\log([\text{R}]_0/[\text{R}]_1)}{\log([\text{R}]_0/[\text{R}]_2)}$ — both $2.303$ and $k$ cancel out instantly.
- **Finding $n$ from two Half-Lives:** If doubling $[\text{R}]_0$ leaves $t_{1/2}$ unchanged $\implies n = 1$; doubles $t_{1/2} \implies n = 0$; halves $t_{1/2} \implies n = 2$; quarters $t_{1/2} \implies n = 3$!
- **Constant-Ratio Test for Initial Rates:** Pick two runs where one reactant is held constant. If $[\text{A}]$ multiplies by $p$ and rate multiplies by $q$, then $p^x = q$ (e.g., $2^x = 4 \implies x = 2$; $2^x = 1 \implies x = 0$).

---

### Solved Examples (Topic 18.1 — 5 Questions)

#### Example 1 (Beginner — Stoichiometric Rates of Appearance & Disappearance)

For the decomposition $2\text{N}_2\text{O}_5(g) \longrightarrow 4\text{NO}_2(g) + \text{O}_2(g)$, the rate of disappearance of $\text{N}_2\text{O}_5$ is $2.4 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}$. Find (i) the rate of reaction, (ii) the rate of formation of $\text{NO}_2$, and (iii) the rate of formation of $\text{O}_2$.

**Solution:**
Write the stoichiometric rate equality:
$$\text{Rate} = -\frac{1}{2}\frac{d[\text{N}_2\text{O}_5]}{dt} = +\frac{1}{4}\frac{d[\text{NO}_2]}{dt} = +\frac{d[\text{O}_2]}{dt}$$

- **(i) Rate of reaction:** $\frac{1}{2} \times (2.4 \times 10^{-3}) = \mathbf{1.2 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}}$.
- **(ii) Rate of formation of $\text{NO}_2$:** $\frac{d[\text{NO}_2]}{dt} = 4 \times \text{Rate} = 4 \times 1.2 \times 10^{-3} = \mathbf{4.8 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}}$.
- **(iii) Rate of formation of $\text{O}_2$:** $\frac{d[\text{O}_2]}{dt} = 1 \times \text{Rate} = \mathbf{1.2 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}}$.

#### Example 2 (Beginner — Units of $k$ and Effect of Vessel Volume)

A gaseous reaction obeys the rate law $\text{Rate} = k[\text{A}]^2[\text{B}]$. Find (i) the overall order and units of $k$, and (ii) the factor by which the rate changes if the volume of the reaction vessel is suddenly reduced to one-half at constant temperature.

**Solution:**
- **(i)** Overall order $n = 2 + 1 = \mathbf{3}$. Using $(\text{mol L}^{-1})^{1-n}\text{ s}^{-1}$ with $n = 3$: units of $k = (\text{mol L}^{-1})^{-2}\text{ s}^{-1} = \mathbf{\text{L}^2\text{ mol}^{-2}\text{ s}^{-1}}$.
- **(ii)** Since $[\text{X}] = \text{moles}/V$, halving the volume ($V \to V/2$) **doubles** both $[\text{A}]$ and $[\text{B}]$:
  $$\text{Rate}_{\text{new}} = k(2[\text{A}])^2(2[\text{B}]) = 4 \times 2 \times k[\text{A}]^2[\text{B}] = \mathbf{8 \times \text{Rate}_{\text{old}}}$$
  The reaction rate increases by a factor of **$8$**.

#### Example 3 (Intermediate — Initial-Rate Method)

For the reaction $2\text{NO}(g) + \text{O}_2(g) \longrightarrow 2\text{NO}_2(g)$ at $800\text{ K}$, the following initial-rate data were collected:
- **Exp 1:** $[\text{NO}] = 0.30\text{ M}$, $[\text{O}_2] = 0.30\text{ M}$, initial rate $= 0.096\text{ mol L}^{-1}\text{ s}^{-1}$
- **Exp 2:** $[\text{NO}] = 0.60\text{ M}$, $[\text{O}_2] = 0.30\text{ M}$, initial rate $= 0.384\text{ mol L}^{-1}\text{ s}^{-1}$
- **Exp 3:** $[\text{NO}] = 0.30\text{ M}$, $[\text{O}_2] = 0.60\text{ M}$, initial rate $= 0.192\text{ mol L}^{-1}\text{ s}^{-1}$

Find the rate law, overall order, and rate constant $k$.

**Solution:**
Let $\text{Rate} = k[\text{NO}]^x[\text{O}_2]^y$.
- **Compare Exp 2 and Exp 1** ($[\text{O}_2]$ constant): $\frac{0.384}{0.096} = \left(\frac{0.60}{0.30}\right)^x \implies 4 = 2^x \implies \mathbf{x = 2}$.
- **Compare Exp 3 and Exp 1** ($[\text{NO}]$ constant): $\frac{0.192}{0.096} = \left(\frac{0.60}{0.30}\right)^y \implies 2 = 2^y \implies \mathbf{y = 1}$.
- **Rate law:** $\mathbf{\text{Rate} = k[\text{NO}]^2[\text{O}_2]}$; overall order $= 2 + 1 = \mathbf{3}$.
- **Rate constant (from Exp 1):**
  $$k = \frac{0.096}{(0.30)^2(0.30)} = \frac{0.096}{0.027} \approx \mathbf{3.56\text{ L}^2\text{ mol}^{-2}\text{ s}^{-1}}$$

#### Example 4 (Intermediate — Zero-Order Half-Life, Completion & Remaining Concentration)

A zero-order reaction $\text{R} \to \text{P}$ starts with $[\text{R}]_0 = 0.80\text{ mol L}^{-1}$ and has a rate constant $k = 4.0 \times 10^{-2}\text{ mol L}^{-1}\text{ s}^{-1}$. Calculate (i) its half-life $t_{1/2}$, (ii) the time required for $100\%$ completion, and (iii) $[\text{R}]$ remaining after $15\text{ s}$.

**Solution:**
- **(i) Half-life:** $t_{1/2} = \frac{[\text{R}]_0}{2k} = \frac{0.80}{2 \times 0.04} = \frac{0.80}{0.08} = \mathbf{10\text{ s}}$.
- **(ii) Complete consumption:** $t_{100\%} = \frac{[\text{R}]_0}{k} = 2\,t_{1/2} = \mathbf{20\text{ s}}$.
- **(iii) Concentration after $15\text{ s}$:** $[\text{R}] = [\text{R}]_0 - kt = 0.80 - (0.04)(15) = 0.80 - 0.60 = \mathbf{0.20\text{ mol L}^{-1}}$.

#### Example 5 (AMUEEE-Level — First-Order Completion Ratios & Half-Life Ladder)

(a) Prove that for a first-order reaction, $t_{99.9\%} \approx 10\,t_{50\%}$.
(b) A first-order reaction has $t_{50\%} = 20\text{ min}$. Find $t_{75\%}$, $t_{87.5\%}$, $t_{99.9\%}$, and the time needed for $40\text{ g}$ of reactant to drop to $5\text{ g}$.

**Solution:**
- **(a) Proof:** Using $k = \frac{2.303}{t}\log\frac{[\text{R}]_0}{[\text{R}]}$:
  - At $99.9\%$ completion, $[\text{R}] = 100 - 99.9 = 0.1\%$ of $[\text{R}]_0$, so $\frac{[\text{R}]_0}{[\text{R}]} = \frac{100}{0.1} = 1000 = 10^3$:
    $$t_{99.9\%} = \frac{2.303}{k}\log(10^3) = \frac{2.303 \times 3}{k} = \frac{6.909}{k}$$
  - At $50\%$ completion: $t_{50\%} = \frac{2.303}{k}\log 2 = \frac{0.693}{k}$.
  - Taking the ratio: $\frac{t_{99.9\%}}{t_{50\%}} = \frac{6.909}{0.693} = \mathbf{9.97 \approx 10}$. Hence $t_{99.9\%} \approx 10\,t_{50\%}$.
- **(b) Calculations for $t_{50\%} = 20\text{ min}$:**
  - $t_{75\%} = 2\,t_{50\%} = 2 \times 20 = \mathbf{40\text{ min}}$ ($25\%$ left $= 1/4 = 1/2^2$).
  - $t_{87.5\%} = 3\,t_{50\%} = 3 \times 20 = \mathbf{60\text{ min}}$ ($12.5\%$ left $= 1/8 = 1/2^3$).
  - $t_{99.9\%} = 10\,t_{50\%} = 10 \times 20 = \mathbf{200\text{ min}}$.
  - $40\text{ g} \to 5\text{ g}$: fraction left $= 5/40 = 1/8 = (1/2)^3 \implies 3$ half-lives $= 3 \times 20 = \mathbf{60\text{ min}}$.

---

### "Try These" (Topic 18.1 — 15 Questions)

1. **[JEE Main 2026]** Decomposition of $\text{A}$ is a first-order reaction at $T\text{ (K)}$ and is given by $\text{A}(g) \longrightarrow \text{B}(g) + \text{C}(g)$. In a closed $1\text{ L}$ vessel, $1\text{ bar}$ of $\text{A}(g)$ is allowed to decompose at $T\text{ (K)}$. After $100\text{ minutes}$, the total pressure was $1.5\text{ bar}$. What is the rate constant (in $\text{min}^{-1}$) of the reaction? ($\log 2 = 0.3$)
a) $6.9 \times 10^{-3}$
b) $6.9 \times 10^{-4}$
c) $6.9 \times 10^{-1}$
d) $6.9 \times 10^{-2}$

2. **[JEE Main 2026]** For a first-order reaction $\text{A} \longrightarrow \text{product}$, three sets of experiments were performed under similar experimental conditions:
Run 1: $100\text{ mL}$ of $10\text{ M}$ solution of reactant $\text{A}$
Run 2: $200\text{ mL}$ of $10\text{ M}$ solution of reactant $\text{A}$
Run 3: $100\text{ mL}$ of $10\text{ M}$ solution of reactant $\text{A} + 100\text{ mL}$ of $\text{H}_2\text{O}$ added
The correct variation of rate of reaction is:
a) Run 1 $<$ Run 2 $<$ Run 3
b) Run 3 $<$ Run 1 $<$ Run 2
c) Run 3 $<$ Run 1 $=$ Run 2
d) Run 1 $=$ Run 2 $=$ Run 3

3. **[JEE Main 2026]** Given below is the concentration vs time plot for a dissociation reaction $\text{A} \longrightarrow n\text{B}$. Based on the data of the initial phase of the reaction (initial $10\text{ min}$), the value of $n$ is:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 215" width="100%" role="img" aria-label="Concentration versus time graph for A dissociating into nB over the initial 10 minutes">
  <defs>
    <marker id="u18t1-pyq4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <line x1="68" y1="176" x2="386" y2="176" stroke="currentColor" stroke-width="1.5" marker-end="url(#u18t1-pyq4-arr)"/>
  <line x1="68" y1="176" x2="68" y2="22" stroke="currentColor" stroke-width="1.5" marker-end="url(#u18t1-pyq4-arr)"/>
  <text x="392" y="180" font-size="11" font-weight="600" fill="currentColor">t (min)</text>
  <text x="60" y="20" text-anchor="end" font-size="10.5" font-weight="600" fill="currentColor">Conc. (M)</text>
  <!-- Y ticks: 0 at 176, 0.01 at 148, 0.02 at 120, 0.03 at 92, 0.04 at 64, 0.05 at 36 -->
  <line x1="64" y1="148" x2="68" y2="148" stroke="currentColor"/>
  <line x1="64" y1="120" x2="68" y2="120" stroke="currentColor"/>
  <line x1="64" y1="92" x2="68" y2="92" stroke="currentColor"/>
  <line x1="64" y1="64" x2="68" y2="64" stroke="currentColor"/>
  <line x1="64" y1="36" x2="68" y2="36" stroke="currentColor"/>
  <text x="60" y="179" text-anchor="end" font-size="9.5" fill="currentColor">0.00</text>
  <text x="60" y="151" text-anchor="end" font-size="9.5" fill="currentColor">0.01</text>
  <text x="60" y="123" text-anchor="end" font-size="9.5" fill="currentColor">0.02</text>
  <text x="60" y="95" text-anchor="end" font-size="9.5" fill="currentColor">0.03</text>
  <text x="60" y="67" text-anchor="end" font-size="9.5" fill="currentColor">0.04</text>
  <text x="60" y="39" text-anchor="end" font-size="9.5" fill="currentColor">0.05</text>
  <!-- Grid guides -->
  <line x1="68" y1="64" x2="210" y2="64" stroke="currentColor" stroke-opacity="0.28" stroke-dasharray="3,3"/>
  <line x1="68" y1="92" x2="210" y2="92" stroke="currentColor" stroke-opacity="0.28" stroke-dasharray="3,3"/>
  <line x1="210" y1="64" x2="210" y2="176" stroke="currentColor" stroke-opacity="0.28" stroke-dasharray="3,3"/>
  <text x="210" y="191" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">10</text>
  <text x="68" y="191" text-anchor="middle" font-size="10" fill="currentColor">0</text>
  <!-- Curve A: (0,0.05)->(10,0.04) -->
  <path d="M 68 36 Q 138 50, 210 64 T 346 92" fill="none" stroke="#DC2626" stroke-width="2.4"/>
  <circle cx="68" cy="36" r="3.5" fill="#DC2626"/>
  <circle cx="210" cy="64" r="3.5" fill="#DC2626"/>
  <text x="352" y="96" font-size="11" font-weight="700" fill="#DC2626">[A]</text>
  <!-- Curve B: (0,0.00)->(10,0.03) -->
  <path d="M 68 176 Q 140 130, 210 92 T 346 46" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <circle cx="68" cy="176" r="3.5" fill="#2563EB"/>
  <circle cx="210" cy="92" r="3.5" fill="#2563EB"/>
  <text x="352" y="50" font-size="11" font-weight="700" fill="#2563EB">[B]</text>
</svg>

a) $3$
b) $2$
c) $4$
d) $5$

4. **[JEE Main 2026]** Observe the following reactions at $T\text{ (K)}$:
I. $\text{A} \longrightarrow \text{products}$ (first-order)
II. $5\text{Br}^-(aq) + \text{BrO}_3^-(aq) + 6\text{H}^+(aq) \longrightarrow 3\text{Br}_2(aq) + 3\text{H}_2\text{O}(l)$
Both reactions are started at 10:00 am. The rates of these reactions at 10:10 am are the same. The value of $-\frac{\Delta[\text{Br}^-]}{\Delta t}$ at 10:10 am is $2 \times 10^{-4}\text{ mol L}^{-1}\text{ min}^{-1}$. The concentration of $\text{A}$ at 10:10 am is $10^{-2}\text{ mol L}^{-1}$. What is the first-order rate constant (in $\text{min}^{-1}$) of reaction I?
a) $10^{-2}$
b) $10^{-3}$
c) $2 \times 10^{-3}$
d) $4 \times 10^{-3}$

5. **[JEE Main 2026]** An organic compound undergoes first-order decomposition. The times taken for decomposition to $\left(\frac{1}{8}\right)\text{th}$ and $\left(\frac{1}{10}\right)\text{th}$ of its initial concentration are $t_{1/8}$ and $t_{1/10}$, respectively. What is the value of $\frac{t_{1/8}}{t_{1/10}} \times 10$? ($\log 2 = 0.3$)
a) $3$
b) $9$
c) $0.9$
d) $30$

6. **[Practice Question]** For the Haber synthesis $\text{N}_2(g) + 3\text{H}_2(g) \longrightarrow 2\text{NH}_3(g)$, if the rate of formation of $\text{NH}_3$ is $4.0 \times 10^{-4}\text{ mol L}^{-1}\text{ s}^{-1}$, the rate of disappearance of $\text{H}_2$ is:
a) $2.0 \times 10^{-4}\text{ mol L}^{-1}\text{ s}^{-1}$
b) $6.0 \times 10^{-4}\text{ mol L}^{-1}\text{ s}^{-1}$
c) $4.0 \times 10^{-4}\text{ mol L}^{-1}\text{ s}^{-1}$
d) $1.2 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}$

7. **[Practice Question]** What are the units of the rate constant $k$ for a reaction of overall order $3/2$ (concentrations in $\text{mol L}^{-1}$, time in $\text{s}$)?
a) $\text{mol}^{1/2}\text{ L}^{-1/2}\text{ s}^{-1}$
b) $\text{L mol}^{-1}\text{ s}^{-1}$
c) $\text{mol}^{-1/2}\text{ L}^{1/2}\text{ s}^{-1}$
d) $\text{s}^{-1}$

8. **[Practice Question]** Which of the following statements regarding the **molecularity** of a reaction is **incorrect**?
a) Molecularity is defined only for elementary reactions.
b) Molecularity is obtained theoretically from the reaction mechanism.
c) Molecularity rarely exceeds $3$ because simultaneous collisions of more than three molecules are improbable.
d) Molecularity can be zero or fractional for complex reactions.

9. **[Practice Question]** For a zero-order reaction $\text{R} \longrightarrow \text{P}$, the plot of $[\text{R}]$ against time $t$ is a straight line with:
a) slope $= -k$ and $y$-intercept $= [\text{R}]_0$
b) slope $= +k$ and $y$-intercept $= [\text{R}]_0$
c) slope $= -k/2.303$ and $y$-intercept $= \log[\text{R}]_0$
d) slope $= -k$ and $y$-intercept $= 0$

10. **[Practice Question]** A zero-order reaction starts with $[\text{R}]_0 = 0.50\text{ mol L}^{-1}$ and has $k = 2.5 \times 10^{-2}\text{ mol L}^{-1}\text{ s}^{-1}$. The time required for complete ($100\%$) consumption of the reactant is:
a) $10\text{ s}$
b) $20\text{ s}$
c) $40\text{ s}$
d) $\infty$ (never finishes)

11. **[Practice Question]** A first-order reaction is $75\%$ complete in $32\text{ min}$. The time required for $50\%$ completion of the same reaction is:
a) $16\text{ min}$
b) $8\text{ min}$
c) $24\text{ min}$
d) $64\text{ min}$

12. **[Practice Question]** For a first-order reaction, a graph of $\log_{10}[\text{R}]$ versus $t$ yields a straight line with slope $-2.0 \times 10^{-3}\text{ s}^{-1}$. The rate constant $k$ is:
a) $2.0 \times 10^{-3}\text{ s}^{-1}$
b) $8.68 \times 10^{-4}\text{ s}^{-1}$
c) $4.606 \times 10^{-3}\text{ s}^{-1}$
d) $1.386 \times 10^{-3}\text{ s}^{-1}$

13. **[Practice Question]** The acid-catalysed hydrolysis of ethyl acetate in excess water, $\text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH}$, is an example of a:
a) zero-order reaction
b) true unimolecular reaction
c) second-order reaction with $t_{1/2} \propto 1/[\text{H}_2\text{O}]$
d) pseudo-first-order reaction

14. **[Practice Question]** A chemical reaction obeys the rate law $\text{Rate} = k[\text{A}]^{1/2}[\text{B}]^{3/2}$. The overall order of the reaction is:
a) $1$
b) $2$
c) $3/2$
d) $3$

15. **[Practice Question]** For a reaction of general $n$-th order (starting with a single reactant $\text{R}$), its half-life $t_{1/2}$ is proportional to:
a) $[\text{R}]_0^{n-1}$
b) $[\text{R}]_0^{n}$
c) $[\text{R}]_0^{1-n}$
d) $[\text{R}]_0^{-n}$

#### Answer Key (Topic 18.1)

1. a
2. c
3. a
4. d
5. b
6. b
7. c
8. d
9. a
10. b
11. a
12. c
13. d
14. b
15. c

#### Step-by-Step Solutions (Topic 18.1)

1. **a:** For $\text{A}(g) \to \text{B}(g) + \text{C}(g)$ with $P_i = 1\text{ bar}$: after $100\text{ min}$, $P_t = P_i + x = 1.5\text{ bar} \implies x = 0.5\text{ bar}$, so $P_A = 1 - 0.5 = 0.5\text{ bar}$. Hence $k = \frac{2.303}{100}\log\frac{1}{0.5} = \frac{2.303 \times 0.3}{100} = 6.9 \times 10^{-3}\text{ min}^{-1}$.
2. **c:** For a first-order reaction, $\text{Rate} = k[\text{A}]$. Run 1 has $[\text{A}] = 10\text{ M}$ and Run 2 also has $[\text{A}] = 10\text{ M}$ (taking more volume does not change molarity!), so $r_1 = r_2$. Run 3 dilutes $100\text{ mL}$ of $10\text{ M}$ ($1\text{ mol}$) into $200\text{ mL}$ total, giving $[\text{A}] = 5\text{ M}$, so $r_3 < r_1 = r_2$.
3. **a:** Over the first $10\text{ min}$: $|\Delta[\text{A}]| = 0.05 - 0.04 = 0.01\text{ M}$, and $|\Delta[\text{B}]| = 0.03 - 0.00 = 0.03\text{ M}$. From stoichiometry of $\text{A} \to n\text{B}$, $-\Delta[\text{A}]/\Delta t = \frac{1}{n}\Delta[\text{B}]/\Delta t \implies n = 0.03/0.01 = 3$.
4. **d:** Rate of reaction II is $r = -\frac{1}{5}\frac{\Delta[\text{Br}^-]}{\Delta t} = \frac{2 \times 10^{-4}}{5} = 4 \times 10^{-5}\text{ mol L}^{-1}\text{ min}^{-1}$. Setting this equal to reaction I's rate $k[\text{A}] = k(10^{-2})$ gives $k = 4 \times 10^{-3}\text{ min}^{-1}$.
5. **b:** For first-order decay, $t = \frac{2.303}{k}\log\frac{[\text{R}]_0}{[\text{R}]}$. Thus $t_{1/8} = \frac{2.303}{k}\log 8 = \frac{2.303}{k}(3\log 2) = \frac{2.303}{k}(0.9)$, and $t_{1/10} = \frac{2.303}{k}\log 10 = \frac{2.303}{k}$. Hence $\frac{t_{1/8}}{t_{1/10}} \times 10 = 0.9 \times 10 = 9$.
6. **b:** From $-\frac{1}{3}\frac{d[\text{H}_2]}{dt} = +\frac{1}{2}\frac{d[\text{NH}_3]}{dt}$, we get $-\frac{d[\text{H}_2]}{dt} = \frac{3}{2}(4.0 \times 10^{-4}) = 6.0 \times 10^{-4}\text{ mol L}^{-1}\text{ s}^{-1}$.
7. **c:** Using $(\text{mol L}^{-1})^{1-n}\text{ s}^{-1}$ with $n = 3/2$: $1 - 3/2 = -1/2$, so units $= \text{mol}^{-1/2}\text{ L}^{1/2}\text{ s}^{-1}$.
8. **d:** Molecularity counts actual colliding species in an **elementary** step, so it is **always a positive integer** ($1, 2$, or rarely $3$) — never zero or fractional! Only *order* can be zero or fractional.
9. **a:** The zero-order integrated law is $[\text{R}] = -kt + [\text{R}]_0$, directly matching $y = mx + c$ with slope $m = -k$ and intercept $c = [\text{R}]_0$.
10. **b:** For a zero-order reaction, $[\text{R}] = 0$ at $t_{100\%} = \frac{[\text{R}]_0}{k} = \frac{0.50}{0.025} = 20\text{ s}$.
11. **a:** First-order completion identity: $t_{75\%} = 2\,t_{50\%}$ (two half-lives reduce $100\% \to 50\% \to 25\%$). Hence $t_{50\%} = 32/2 = 16\text{ min}$.
12. **c:** Since $\log_{10}[\text{R}] = -\frac{k}{2.303}t + \log_{10}[\text{R}]_0$, slope $= -k/2.303 = -2.0 \times 10^{-3}\text{ s}^{-1} \implies k = 2.303 \times 2.0 \times 10^{-3} = 4.606 \times 10^{-3}\text{ s}^{-1}$.
13. **d:** Water is present in huge excess, so $[\text{H}_2\text{O}]$ stays practically constant; the rate law reduces to $\text{Rate} = k[\text{CH}_3\text{COOC}_2\text{H}_5]$, making it a **pseudo-first-order** reaction.
14. **b:** Overall order is the sum of the concentration exponents in the rate law: $n = \frac{1}{2} + \frac{3}{2} = 2$.
15. **c:** For an $n$-th order reaction, $t_{1/2} \propto \frac{1}{[\text{R}]_0^{n-1}} = [\text{R}]_0^{1-n}$ (matches $n=0 \to [\text{R}]_0$, $n=1 \to \text{const}$, $n=2 \to [\text{R}]_0^{-1}$).

---
## Topic 18.2: Collision Theory, Activation Energy and Arrhenius Equation

#### Ground-Zero Foundation (Class 8–10 Refresher)

- **Molecules are always moving:** In liquids and gases, particles dart around nonstop and constantly bounce into one another like tiny marbles. This motion carries **kinetic energy** ($\text{KE} = \frac{1}{2}mv^2$).
- **What is Temperature, really?** Temperature (in **Kelvin**, $T = {}^\circ\text{C} + 273$) measures the **average kinetic energy** of the molecules. Raise the temperature, and the molecules move faster and hit harder!
- **Chemical bonds must break before new ones form:** To turn reactants into products, atoms must first rearrange — old bonds have to stretch and snap before new, stronger bonds lock in. That stretching costs energy.
- **Exothermic vs Endothermic ($\Delta H$):** If products sit at a **lower** energy level than reactants, extra energy is released as heat (**exothermic**, $\Delta H < 0$). If products sit **higher**, heat is absorbed (**endothermic**, $\Delta H > 0$). Remember: $\Delta H = E_{\text{products}} - E_{\text{reactants}}$.
- **Universal Gas Constant $R$:** In energy equations, ALWAYS use $R = \mathbf{8.314\text{ J mol}^{-1}\text{ K}^{-1}}$ (never $0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$!). Watch the **J vs kJ trap**: if $E_a$ is given in $\text{kJ mol}^{-1}$, multiply by **$1000$** to convert it into $\text{J mol}^{-1}$ before plugging it into $E_a/RT$!
- **Exponential function ($e^{-x}$):** Because of the minus sign in $e^{-E_a/RT}$, a **bigger $E_a$** makes $k$ **smaller** (slower reaction), while a **higher $T$** makes $E_a/RT$ smaller so $e^{-E_a/RT}$ becomes **bigger** (faster reaction!).

#### Everyday Intuition

Picture **two giant mountains** and **a locked treasure chest**:

- **The Hill-Climbing Barrier ($E_a$):** Imagine a boulder resting in Valley R (reactants). Valley P (products) is much lower on the other side of the mountain — so once the boulder gets over the top, it gladly rolls down and releases energy (exothermic!). *So why doesn't it start rolling right now?* Because there is a steep **hill** standing in between! You have to push the boulder all the way up to the **summit** (**threshold energy**) before it can tumble down to Valley P. That extra push you supply above the valley floor is the **activation energy ($E_a$)**! A high mountain means a huge $E_a$ and a very slow reaction; a tiny speed bump means a tiny $E_a$ and an almost instant reaction.
- **Catalyst = Tunnel Through the Hill!** Now suppose a clever engineer blasts a **straight tunnel** halfway up the mountain! Boulders no longer have to climb the tall summit — they zoom right through the lower tunnel (**lower $E_a'$**)! Does the tunnel change the height of Valley R or Valley P? **NO!** The drop from R to P ($\Delta H$) stays **100% identical**, and just as many boulders can travel from P back to R through the same tunnel! So a catalyst speeds up *both* directions equally without changing the final equilibrium!
- **Proper Orientation = Key in a Lock:** Even if you run full speed and slam your house key into the door (plenty of energy!), the door won't open if the key is upside down or sideways. The key must hit the keyhole at the **exact right angle** (**proper orientation**) AND with **enough force** (**threshold energy**) for an **effective collision** to succeed!

#### Step-by-Step Concept Mechanism

##### 1. Elementary Idea of Collision Theory (Trautz & Lewis)

According to **Collision Theory**, reacting molecules are pictured as **hard spheres**, and a chemical reaction happens only when reactant molecules **collide** with each other.

- **Collision Frequency ($Z$):** The number of collisions per second per unit volume of the reaction mixture. At ordinary temperatures and pressures, gases experience an astronomical **$10^{25}\text{ to }10^{28}$ collisions $\text{s}^{-1}\text{ cm}^{-3}$**!
- If *every* collision produced products, every gas reaction would explode instantaneously — yet many are slow! Why? Because **only a tiny fraction of collisions are "effective collisions"** that actually lead to products.

**Two Mandatory Conditions for an Effective Collision:**

1. **Energy Barrier (Threshold Energy):** Colliding molecules must carry total kinetic energy **greater than or equal to the threshold energy ($E_{\text{th}}$)** — the minimum energy needed to stretch and break old bonds so they form the short-lived **activated complex (transition state)**.
2. **Orientation Barrier (Steric / Probability Factor, $P$):** Molecules must collide in the **proper spatial orientation** so reactive atoms actually line up to form new bonds.
   - *Classic NCERT example:* $\text{CH}_3\text{Br} + \text{OH}^- \to \text{CH}_3\text{OH} + \text{Br}^-$. If $\text{OH}^-$ attacks the bromine side ($\text{Br}^\delta-$), repulsion pushes it away (ineffective collision!). Only **back-side attack** on the carbon atom ($\text{HO}^-\cdot s\text{C}\cdot s\text{Br}$) succeeds and yields methanol!

Combining both factors gives the **Collision Theory Rate Equation**:
$$\text{Rate} = P \cdot Z_{AB} \cdot e^{-E_a / RT}$$
where $Z_{AB}$ is the collision frequency between $\text{A}$ and $\text{B}$, $e^{-E_a/RT}$ is the fraction of molecules possessing energy $\ge E_a$, and $P$ is the **probability (steric) factor** ($0 < P \le 1$).

*(Limitation of simple collision theory: Treating molecules as featureless hard spheres ignores their internal structure, bond angles, and vibrational energies, so predicted rates sometimes deviate sharply from experiment for complex polyatomic molecules.)*

##### 2. Threshold Energy, Activation Energy ($E_a$), $\Delta H$, and Effect of Catalyst

The peak of the potential energy barrier holds the unstable, high-energy **activated complex (transition state)**, which immediately collapses forward to products or backward to reactants.

- **Fundamental Relation:**
  $$\text{Activation Energy } (E_a) = \text{Threshold Energy } (E_{\text{th}}) - \text{Average Energy of Reactants } (E_{\text{reactants}})$$
- **Forward vs Backward Activation Energy and Enthalpy ($\Delta H$):**
  $$\Delta H = E_{\text{products}} - E_{\text{reactants}} = E_{a,\text{f}} - E_{a,\text{b}}$$
  - **Exothermic reaction ($\Delta H < 0$):** $E_{a,\text{f}} < E_{a,\text{b}}$ (the hill is *shorter* going forward than climbing back up from the deeper product valley!).
  - **Endothermic reaction ($\Delta H > 0$):** $E_{a,\text{f}} > E_{a,\text{b}}$ (the hill is *taller* going forward than rolling back down from the higher product valley!).
- **Effect of a Positive Catalyst:**
  - Provides an **alternate reaction mechanism/pathway** with a **lower activation energy ($E_a' < E_a$)** (the tunnel through the hill!).
  - **Lowers both $E_{a,\text{f}}$ and $E_{a,\text{b}}$ by the exact same amount** ($\Delta E_a$).
  - Increases both forward ($k_f$) and reverse ($k_b$) rate constants by the same factor, so the reaction reaches **equilibrium faster**.
  - **Does NOT change:** $\Delta H$ (enthalpy), $\Delta G$ (Gibbs energy), internal energy of reactants/products, the equilibrium constant $K_{\text{eq}} = k_f/k_b$, or the equilibrium yield!
  - *(Note: A **negative catalyst / inhibitor** works by increasing $E_a$ or blocking active sites, slowing the reaction down.)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 305" width="100%" role="img" aria-label="Potential energy versus reaction coordinate diagram showing uncatalysed hill and catalysed tunnel pathways with activation energies and enthalpy change">
  <defs>
    <marker id="u18t2-pe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="u18t2-pe-both" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 1 2 L 9 5 L 1 8 z" fill="#DC2626"/>
    </marker>
    <marker id="u18t2-pe-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 1 2 L 9 5 L 1 8 z" fill="#0F9D58"/>
    </marker>
    <marker id="u18t2-pe-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 1 2 L 9 5 L 1 8 z" fill="#2563EB"/>
    </marker>
  </defs>

  <text x="390" y="23" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Potential Energy Diagram: Hill Barrier (Eₐ) vs Catalyst "Tunnel" (Eₐ')</text>

  <!-- Axes -->
  <line x1="78" y1="262" x2="725" y2="262" stroke="currentColor" stroke-width="1.8" marker-end="url(#u18t2-pe-arr)"/>
  <line x1="78" y1="262" x2="78" y2="42" stroke="currentColor" stroke-width="1.8" marker-end="url(#u18t2-pe-arr)"/>
  <text x="395" y="287" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Reaction Coordinate (Progress of Reaction)</text>
  <text x="26" y="152" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor" transform="rotate(-90 26 152)">Potential Energy</text>

  <!-- Horizontal reference levels -->
  <!-- Reactants y = 172 -->
  <line x1="78" y1="172" x2="545" y2="172" stroke="currentColor" stroke-opacity="0.32" stroke-dasharray="4,4"/>
  <!-- Products y = 224 -->
  <line x1="485" y1="224" x2="700" y2="224" stroke="currentColor" stroke-opacity="0.32" stroke-dasharray="4,4"/>
  <!-- Uncatalysed Peak y = 68 -->
  <line x1="78" y1="68" x2="545" y2="68" stroke="#DC2626" stroke-opacity="0.35" stroke-dasharray="3,4"/>
  <!-- Catalysed Peak y = 122 -->
  <line x1="280" y1="122" x2="500" y2="122" stroke="#0F9D58" stroke-opacity="0.4" stroke-dasharray="3,4"/>

  <!-- Uncatalysed curve (hill) -->
  <path d="M 96 172 L 178 172 C 250 172, 275 68, 355 68 C 435 68, 465 224, 540 224 L 680 224" fill="none" stroke="#DC2626" stroke-width="2.8"/>

  <!-- Catalysed curve (tunnel through the hill) -->
  <path d="M 178 172 C 245 172, 285 122, 355 122 C 425 122, 465 224, 540 224" fill="none" stroke="#0F9D58" stroke-width="2.6" stroke-dasharray="8,4"/>

  <!-- Activated complex dots & labels -->
  <circle cx="355" cy="68" r="4.5" fill="#DC2626"/>
  <text x="355" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DC2626">Activated Complex (without catalyst)</text>
  <circle cx="355" cy="122" r="4.5" fill="#0F9D58"/>
  <text x="355" y="140" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0F9D58">Catalysed Tunnel (lower Eₐ')</text>

  <!-- Threshold energy bracket on left -->
  <line x1="106" y1="71" x2="106" y2="259" stroke="#B8860B" stroke-width="1.5"/>
  <text x="112" y="106" font-size="9.5" font-weight="700" fill="#B8860B">Threshold</text>
  <text x="112" y="119" font-size="9.5" font-weight="700" fill="#B8860B">Energy (Eₜₕ)</text>

  <!-- E_a,f (uncatalysed) arrow -->
  <line x1="256" y1="72" x2="256" y2="168" stroke="#DC2626" stroke-width="1.8" marker-start="url(#u18t2-pe-both)" marker-end="url(#u18t2-pe-both)"/>
  <text x="249" y="114" text-anchor="end" font-size="10.5" font-weight="700" fill="#DC2626">Eₐ,f</text>
  <text x="249" y="127" text-anchor="end" font-size="9" fill="#DC2626">(no catalyst)</text>

  <!-- E_a' (catalysed) arrow -->
  <line x1="304" y1="126" x2="304" y2="168" stroke="#0F9D58" stroke-width="1.8" marker-start="url(#u18t2-pe-green)" marker-end="url(#u18t2-pe-green)"/>
  <text x="310" y="154" font-size="10" font-weight="700" fill="#0F9D58">Eₐ'</text>

  <!-- E_a,b (uncatalysed backward) arrow -->
  <line x1="518" y1="72" x2="518" y2="220" stroke="#DC2626" stroke-width="1.8" marker-start="url(#u18t2-pe-both)" marker-end="url(#u18t2-pe-both)"/>
  <text x="526" y="138" font-size="10.5" font-weight="700" fill="#DC2626">Eₐ,b</text>
  <text x="526" y="151" font-size="9" fill="#DC2626">(backward)</text>

  <!-- Delta H arrow (unchanged!) -->
  <line x1="572" y1="176" x2="572" y2="220" stroke="#2563EB" stroke-width="2" marker-start="url(#u18t2-pe-blue)" marker-end="url(#u18t2-pe-blue)"/>
  <text x="582" y="196" font-size="10.5" font-weight="700" fill="#2563EB">ΔH = Eₐ,f − Eₐ,b &lt; 0</text>
  <text x="582" y="210" font-size="9.2" fill="#2563EB">(Exothermic; UNCHANGED by catalyst)</text>

  <!-- Reactants & Products labels -->
  <text x="148" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Reactants (R)</text>
  <text x="615" y="242" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Products (P)</text>
</svg>

##### 3. Temperature Dependence, Temperature Coefficient & Maxwell–Boltzmann Distribution

- **Temperature Coefficient ($\mu$):** Defined as the ratio of rate constants at two temperatures separated by $10^\circ\text{C}$ (usually $25^\circ\text{C}$ and $35^\circ\text{C}$):
  $$\mu = \frac{k_{T + 10}}{k_T} \approx 2 \text{ to } 3$$
  **Rule of thumb:** Raising the temperature by about $10^\circ\text{C}$ roughly **doubles (or triples)** the rate of reaction! For a temperature rise of $\Delta T = 10n$:
  $$\frac{\text{Rate}_2}{\text{Rate}_1} = \mu^{\Delta T / 10} = \mu^n$$
- **Why does just $+10^\circ\text{C}$ double the rate when average kinetic energy rises by only $\sim 3\%$?**
  Ludwig Boltzmann and James Clerk Maxwell answered this! At any temperature, molecules do **not** all share the same energy — their energies spread into a bell-like curve peaking at the **most probable kinetic energy**. Raising the temperature from $T$ to $T + 10\text{ K}$:
  - Shifts the **peak slightly to the right** and makes it **lower and broader** (total area under the curve stays constant $= 1$!).
  - Crucially, the **shaded tail area** representing the fraction of molecules with kinetic energy $\ge E_a$ **roughly doubles**! That is why reaction rates surge so dramatically with modest heating!
  - Adding a **catalyst** leaves the curve unchanged, but shifts the vertical **$E_a$ barrier to the left ($E_a'$)**, opening a much larger shaded area of successful molecules!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 265" width="100%" role="img" aria-label="Maxwell-Boltzmann kinetic energy distribution curve at two temperatures showing activation energy threshold and catalyst shift">
  <defs>
    <marker id="u18t2-mb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Maxwell–Boltzmann Energy Distribution: Effect of Temperature &amp; Catalyst</text>

  <!-- Axes -->
  <line x1="72" y1="226" x2="725" y2="226" stroke="currentColor" stroke-width="1.8" marker-end="url(#u18t2-mb-arr)"/>
  <line x1="72" y1="226" x2="72" y2="42" stroke="currentColor" stroke-width="1.8" marker-end="url(#u18t2-mb-arr)"/>
  <text x="398" y="252" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Kinetic Energy (E)</text>
  <text x="26" y="136" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor" transform="rotate(-90 26 136)">Fraction of Molecules (Nₑ / Nₜ)</text>

  <!-- Shaded tail for T1 (beyond Ea at x=470) -->
  <path d="M 470 226 L 470 198 C 510 212, 560 221, 690 226 Z" fill="#2563EB" fill-opacity="0.32"/>
  <!-- Shaded extra tail for T2 = T1 + 10 (beyond Ea at x=470) -->
  <path d="M 470 198 L 470 165 C 515 186, 575 212, 690 225 L 690 226 C 560 221, 510 212, 470 198 Z" fill="#DC2626" fill-opacity="0.30"/>

  <!-- Curve T1 (blue, taller, peak left) -->
  <path d="M 72 226 C 122 180, 165 62, 224 62 C 282 62, 345 152, 470 198 C 520 215, 585 223, 695 226" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <!-- Curve T2 > T1 (red, shorter, peak right) -->
  <path d="M 72 226 C 142 195, 200 100, 286 100 C 355 100, 412 140, 470 165 C 525 190, 595 215, 705 226" fill="none" stroke="#DC2626" stroke-width="2.6"/>

  <!-- Vertical lines: Ea' (catalyst) and Ea -->
  <line x1="395" y1="68" x2="395" y2="226" stroke="#0F9D58" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="395" y="60" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0F9D58">Eₐ' (with catalyst)</text>
  <line x1="470" y1="68" x2="470" y2="226" stroke="currentColor" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="470" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Eₐ (no catalyst)</text>

  <!-- Labels -->
  <text x="224" y="53" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563EB">T₁ (peak = most probable KE)</text>
  <text x="292" y="91" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DC2626">T₂ = T₁ + 10 K (flatter, shifted right)</text>
  <text x="580" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">Extra molecules at T₂</text>
  <text x="580" y="166" text-anchor="middle" font-size="9.5" fill="currentColor">(total area ≥ Eₐ roughly DOUBLES!)</text>
  <line x1="538" y1="172" x2="496" y2="191" stroke="#DC2626" stroke-width="1.2" marker-end="url(#u18t2-mb-arr)"/>
  <text x="433" y="114" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0F9D58">← shift</text>
</svg>

##### 4. The Arrhenius Equation — Quantitative Link Between $k$, $E_a$, and $T$

Svante Arrhenius expressed the exponential temperature dependence of the rate constant $k$ as:

$$k = A\,e^{-E_a / RT}$$

- **$k$:** Rate constant at absolute temperature $T$ (in Kelvin).
- **$A$:** **Arrhenius factor / frequency factor / pre-exponential factor** (same units as $k$!). It bundles collision frequency $Z$ and orientation factor $P$ ($A = P Z_{AB}$).
- **$E_a$:** **Activation energy** (in $\text{J mol}^{-1}$ when $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$).
- **$e^{-E_a / RT}$:** The **Boltzmann factor** — the **fraction of molecules** having kinetic energy **equal to or greater than $E_a$**!
- **Key Limiting Cases:**
  - As $T \to \infty$, $\frac{E_a}{RT} \to 0 \implies e^0 = 1 \implies \mathbf{k \to A}$ (maximum possible rate constant!).
  - If $E_a = 0$, $\mathbf{k = A}$ (independent of temperature!).
  - Higher $E_a \implies$ smaller $k$ (slower reaction), AND **greater sensitivity of $k$ to temperature**!

**Logarithmic Straight-Line Forms** (taking $\ln$ or $\log_{10}$ on both sides):

1. **Natural log form:**
   $$\ln k = -\frac{E_a}{R}\left(\frac{1}{T}\right) + \ln A$$
   Plot **$\ln k$ vs $\frac{1}{T}$** $\implies$ straight line with **slope $= -\frac{E_a}{R}$** and **$y$-intercept $= \ln A$**!

2. **Base-10 log form (watch the $2.303$!):**
   $$\log_{10} k = -\frac{E_a}{2.303 R}\left(\frac{1}{T}\right) + \log_{10} A$$
   Plot **$\log_{10} k$ vs $\frac{1}{T}$** $\implies$ straight line with **slope $= -\frac{E_a}{2.303 R}$** and **$y$-intercept $= \log_{10} A$**!

**Two-Temperature Arrhenius Equation** (subtracting the equation at $T_1$ from $T_2$ eliminates $A$!):
$$\log_{10}\frac{k_2}{k_1} = \frac{E_a}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{E_a}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$$
*(In natural log form: $\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$.)*

**Catalyst Quantitative Formulas** (assuming $A$ stays roughly constant):
- **Same temperature $T$:** $\log_{10}\frac{k_{\text{cat}}}{k_{\text{uncat}}} = \frac{E_a - E_a'}{2.303 RT}$
- **Same rate constant ($k_{\text{cat}}$ at $T_2$ equals $k_{\text{uncat}}$ at $T_1$):** $\frac{E_a}{T_1} = \frac{E_a'}{T_2}$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 265" width="100%" role="img" aria-label="Arrhenius straight-line plot of ln k versus 1 over T with negative slope -Ea over R and intercept ln A">
  <defs>
    <marker id="u18t2-arr-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Arrhenius Straight-Line Plots: Finding Eₐ and A from Experimental Data</text>

  <!-- Left: ln k vs 1/T -->
  <rect x="20" y="38" width="362" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="201" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">Plot A: ln k vs 1/T</text>
  <line x1="76" y1="214" x2="348" y2="214" stroke="currentColor" stroke-width="1.6" marker-end="url(#u18t2-arr-ax)"/>
  <line x1="76" y1="214" x2="76" y2="72" stroke="currentColor" stroke-width="1.6" marker-end="url(#u18t2-arr-ax)"/>
  <text x="352" y="218" font-size="10.5" font-weight="600" fill="currentColor">1/T</text>
  <text x="68" y="76" text-anchor="end" font-size="10.5" font-weight="600" fill="currentColor">ln k</text>
  <!-- Straight line -->
  <line x1="76" y1="88" x2="320" y2="196" stroke="#2563EB" stroke-width="2.6"/>
  <circle cx="76" cy="88" r="4" fill="#2563EB"/>
  <text x="84" y="88" font-size="10" font-weight="700" fill="#2563EB">Intercept = ln A</text>
  <!-- Slope triangle -->
  <polyline points="158,124 158,166 252,166" fill="none" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="152" y="148" text-anchor="end" font-size="9.5" font-weight="700" fill="#DC2626">Δ(ln k)</text>
  <text x="205" y="180" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">Δ(1/T)</text>
  <text x="268" y="124" font-size="10.5" font-weight="700" fill="#2563EB">Slope = −Eₐ / R</text>
  <text x="201" y="238" text-anchor="middle" font-size="9.5" fill="currentColor">So Eₐ = −R × (slope of ln k vs 1/T)</text>

  <!-- Right: log10 k vs 1/T -->
  <rect x="398" y="38" width="362" height="214" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="579" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">Plot B: log₁₀ k vs 1/T (NCERT Favourite!)</text>
  <line x1="454" y1="214" x2="726" y2="214" stroke="currentColor" stroke-width="1.6" marker-end="url(#u18t2-arr-ax)"/>
  <line x1="454" y1="214" x2="454" y2="72" stroke="currentColor" stroke-width="1.6" marker-end="url(#u18t2-arr-ax)"/>
  <text x="730" y="218" font-size="10.5" font-weight="600" fill="currentColor">1/T</text>
  <text x="446" y="76" text-anchor="end" font-size="9.8" font-weight="600" fill="currentColor">log k</text>
  <!-- Straight line -->
  <line x1="454" y1="90" x2="698" y2="196" stroke="#0F9D58" stroke-width="2.6"/>
  <circle cx="454" cy="90" r="4" fill="#0F9D58"/>
  <text x="462" y="90" font-size="10" font-weight="700" fill="#0F9D58">Intercept = log₁₀ A</text>
  <!-- Slope callout -->
  <text x="642" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F9D58">Slope = −Eₐ / (2.303 R)</text>
  <text x="642" y="138" text-anchor="middle" font-size="9" fill="#DC2626">⚠ Don't forget 2.303!</text>
  <text x="579" y="238" text-anchor="middle" font-size="9.5" fill="currentColor">So Eₐ = −2.303 × R × (slope of log₁₀ k vs 1/T)</text>
</svg>

#### Symbols & Conditions

- $k$: Rate constant (same units as frequency factor $A$).
- $A$: Pre-exponential / frequency factor ($A = P Z_{AB}$, practically temperature-independent over narrow ranges).
- $E_a, E_a'$: Activation energy without and with a catalyst ($\text{J mol}^{-1}$ or $\text{kJ mol}^{-1}$; always convert to **$\text{J mol}^{-1}$** when using $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$!).
- $E_{\text{th}}$: Threshold energy (minimum total energy colliding molecules must have to react).
- $R$: Universal gas constant $= 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ (note: $2.303 R = \mathbf{19.147\text{ J mol}^{-1}\text{ K}^{-1}}$ — huge time-saver!).
- $T, T_1, T_2$: Absolute temperature in **Kelvin** ($T\text{ (K)} = t\text{ (}^\circ\text{C)} + 273$; note $T_2 - T_1$ is identical in K and ${}^\circ\text{C}$, while $T_1 T_2$ **must** be in K!).
- $P$: Probability / steric factor accounting for proper collision orientation.
- $\mu$: Temperature coefficient ($k_{T+10}/k_T \approx 2\text{–}3$).

#### Common Mistakes & Traps

- **Trap 1 — Forgetting $2.303$ in Arrhenius slope:** $\ln k$ vs $1/T$ has slope **$-E_a/R$**, while $\log_{10} k$ vs $1/T$ has slope **$-E_a/(2.303 R)$**! Reading the axis label takes 1 second and saves 4 marks!
- **Trap 2 — Using ${}^\circ\text{C}$ instead of Kelvin:** Plugging $T_1 = 27$ and $T_2 = 37$ instead of $300\text{ K}$ and $310\text{ K}$ destroys the denominator $T_1 T_2$!
- **Trap 3 — Mixing $\text{kJ}$ and $\text{J}$:** $R = 8.314$ is in **$\text{J}$**, whereas $E_a$ is usually reported in **$\text{kJ}$**. Always multiply $E_a$ (in $\text{kJ}$) by $10^3$, or divide $8.314$ by $10^3$.
- **Trap 4 — Thinking a catalyst shifts equilibrium or changes $\Delta H$:** A catalyst **only** lowers $E_a$ (for both forward and backward steps equally). It NEVER changes $\Delta H$, $\Delta G$, $K_{\text{eq}}$, or final product yield!
- **Trap 5 — Misreading the Boltzmann factor:** $e^{-E_a/RT}$ is the fraction of molecules with kinetic energy **$\ge E_a$** (equal to or *greater* than $E_a$), **NOT** less than $E_a$!
- **Trap 6 — Sign of $\Delta H$ from $E_{a,\text{f}}$ and $E_{a,\text{b}}$:** Remember $\Delta H = E_{a,\text{f}} - E_{a,\text{b}}$ (forward minus backward). If $E_{a,\text{f}} < E_{a,\text{b}}$, the reaction is **exothermic** ($\Delta H < 0$).

#### Speed Shortcuts

- **Memorize $2.303 R \approx 19.15\text{ J mol}^{-1}\text{ K}^{-1}$:** In two-temperature questions, compute $\log\frac{k_2}{k_1} = \frac{E_a}{19.15}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$ in seconds!
- **Room-Temperature Constant ($300\text{ K}$):** At $T = 300\text{ K}$, $2.303 RT \approx \mathbf{5.74\text{ kJ mol}^{-1}}$! So lowering $E_a$ by $\sim 5.74\text{ kJ mol}^{-1}$ multiplies $k$ by **$10\times$**; lowering by $\sim 11.5\text{ kJ mol}^{-1}$ multiplies $k$ by **$100\times$**!
- **Temperature Coefficient Power Rule:** If rate doubles per $10^\circ\text{C}$, jump $\Delta T = 10n$ multiplies the rate by **$2^n$** ($+30^\circ\text{C} \to 8\times$, $+40^\circ\text{C} \to 16\times$, $+50^\circ\text{C} \to 32\times$).
- **Same-Rate Catalyst Shortcut:** When a catalyst lowers $E_a$ to $E_a'$ and you want the new temperature $T_2$ that gives the **same $k$**, simply equate the exponents: $\mathbf{\frac{E_a}{T_1} = \frac{E_a'}{T_2}}$.

---

### Solved Examples (Topic 18.2 — 5 Questions)

#### Example 1 (Beginner — Forward/Backward $E_a$, $\Delta H$, and Catalyst Effect)

For a reversible reaction $\text{A} \rightleftharpoons \text{B}$, the uncatalysed forward and backward activation energies are $E_{a,\text{f}} = 65\text{ kJ mol}^{-1}$ and $E_{a,\text{b}} = 95\text{ kJ mol}^{-1}$.
(a) Calculate $\Delta H$ and state whether the forward reaction is exothermic or endothermic.
(b) A catalyst lowers $E_{a,\text{f}}$ by $20\text{ kJ mol}^{-1}$. Find the new $E_{a,\text{f}}'$, $E_{a,\text{b}}'$, and $\Delta H'$.

**Solution:**
- **(a)** $\Delta H = E_{a,\text{f}} - E_{a,\text{b}} = 65 - 95 = \mathbf{-30\text{ kJ mol}^{-1}}$. Because $\Delta H < 0$, the forward reaction is **exothermic**.
- **(b)** A catalyst lowers both barriers by the exact same $20\text{ kJ mol}^{-1}$:
  - $E_{a,\text{f}}' = 65 - 20 = \mathbf{45\text{ kJ mol}^{-1}}$
  - $E_{a,\text{b}}' = 95 - 20 = \mathbf{75\text{ kJ mol}^{-1}}$
  - $\Delta H' = 45 - 75 = \mathbf{-30\text{ kJ mol}^{-1}}$ (**unchanged!**).

#### Example 2 (Beginner — Temperature Coefficient Calculation)

The rate of a reaction doubles for every $10^\circ\text{C}$ rise in temperature. By what factor will the reaction rate increase if the temperature is raised from $25^\circ\text{C}$ to $65^\circ\text{C}$?

**Solution:**
Temperature rise $\Delta T = 65 - 25 = 40^\circ\text{C}$.
Number of $10^\circ\text{C}$ intervals: $n = \frac{40}{10} = 4$.
Since $\mu = 2$:
$$\frac{\text{Rate}_{65^\circ\text{C}}}{\text{Rate}_{25^\circ\text{C}}} = 2^4 = \mathbf{16}$$
The reaction runs **$16$ times faster**!

#### Example 3 (Intermediate — Extracting $E_a$ and $A$ from an Arrhenius Plot)

A straight-line plot of $\ln k$ versus $1/T$ for a first-order reaction has a slope of $-1.20 \times 10^4\text{ K}$ and a $y$-intercept of $25$. Calculate the activation energy $E_a$ (in $\text{kJ mol}^{-1}$) and the pre-exponential factor $A$ ($R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$).

**Solution:**
Compare with $\ln k = -\frac{E_a}{R}\left(\frac{1}{T}\right) + \ln A$:
- **Activation energy:** $-\frac{E_a}{R} = -1.20 \times 10^4\text{ K}$
  $$E_a = 1.20 \times 10^4 \times 8.314 = 99{,}768\text{ J mol}^{-1} \approx \mathbf{99.8\text{ kJ mol}^{-1}}$$
- **Pre-exponential factor:** $\ln A = 25 \implies A = \mathbf{e^{25}\text{ s}^{-1}}$.

#### Example 4 (Intermediate — Two-Temperature Arrhenius Equation)

The rate constant of a reaction is $k_1 = 2.0 \times 10^{-3}\text{ s}^{-1}$ at $300\text{ K}$ and $k_2 = 8.0 \times 10^{-3}\text{ s}^{-1}$ at $310\text{ K}$. Calculate its activation energy $E_a$ in $\text{kJ mol}^{-1}$. ($\log 2 = 0.301$, $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$)

**Solution:**
Use $\log_{10}\frac{k_2}{k_1} = \frac{E_a}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$:
- $\frac{k_2}{k_1} = \frac{8.0 \times 10^{-3}}{2.0 \times 10^{-3}} = 4 \implies \log_{10} 4 = 2\log_{10} 2 = 0.602$.
- $\frac{T_2 - T_1}{T_1 T_2} = \frac{310 - 300}{300 \times 310} = \frac{10}{93{,}000}$.
- $2.303 R = 2.303 \times 8.314 = 19.147\text{ J mol}^{-1}\text{ K}^{-1}$.
- Solving for $E_a$:
  $$E_a = \frac{0.602 \times 19.147 \times 93{,}000}{10} = 11.526 \times 9{,}300 \approx 107{,}196\text{ J mol}^{-1} \approx \mathbf{107.2\text{ kJ mol}^{-1}}$$

#### Example 5 (AMUEEE-Level — Catalyst Speed-Up & Equal-Rate Temperature)

(a) At $300\text{ K}$, a catalyst lowers the activation energy of a reaction by $11.49\text{ kJ mol}^{-1}$. Assuming $A$ stays constant, by what factor does $k$ increase? ($2.303 \times 8.314 \times 300 = 5744\text{ J mol}^{-1}$)
(b) Another uncatalysed reaction with $E_a = 100\text{ kJ mol}^{-1}$ gives a certain rate constant at $500\text{ K}$. If a catalyst reduces $E_a'$ to $60\text{ kJ mol}^{-1}$, at what temperature will the catalysed reaction give the **exact same** rate constant?

**Solution:**
- **(a)** Using $\log_{10}\frac{k_{\text{cat}}}{k_{\text{uncat}}} = \frac{E_a - E_a'}{2.303 RT}$:
  $$\log_{10}\frac{k_{\text{cat}}}{k_{\text{uncat}}} = \frac{11{,}490}{5{,}744} \approx 2.00 \implies \frac{k_{\text{cat}}}{k_{\text{uncat}}} = 10^2 = \mathbf{100}$$
  The reaction becomes **$100$ times faster**!
- **(b)** For the same $k$ and same $A$, $e^{-E_a/(RT_1)} = e^{-E_a'/(RT_2)}$, so:
  $$\frac{E_a}{T_1} = \frac{E_a'}{T_2} \implies \frac{100}{500} = \frac{60}{T_2} \implies T_2 = \frac{60 \times 500}{100} = \mathbf{300\text{ K}}$$

---

### "Try These" (Topic 18.2 — 15 Questions)

1. **[JEE Main 2026]** Correct statements regarding the Arrhenius equation among the following are:
A. Factor $e^{-E_a/RT}$ corresponds to the fraction of molecules having kinetic energy less than $E_a$.
B. At a given temperature, lower the $E_a$, faster is the reaction.
C. Increase in temperature by about $10^\circ\text{C}$ doubles the rate of reaction.
D. Plot of $\log k$ vs $\frac{1}{T}$ gives a straight line with slope $= -\frac{E_a}{R}$.
Choose the correct answer from the options given below:
a) B and D Only
b) A and B Only
c) B and C Only
d) A and C Only

2. **[AMUEEE/JEE Pattern Practice]** According to the Arrhenius equation $k = A e^{-E_a/RT}$, a plot of $\log_{10} k$ versus $\frac{1}{T}$ is a straight line with slope and $y$-intercept equal to, respectively:
a) $-\frac{E_a}{R}$ and $\ln A$
b) $-\frac{E_a}{2.303 R}$ and $\log_{10} A$
c) $+\frac{E_a}{2.303 R}$ and $\log_{10} A$
d) $-\frac{E_a}{2.303 R}$ and $\ln A$

3. **[AMUEEE/JEE Pattern Practice]** A positive catalyst increases the rate of a reversible chemical reaction by:
a) providing an alternative pathway of lower activation energy without changing $\Delta H$ or $K_{\text{eq}}$
b) increasing the enthalpy change $\Delta H$ of the reaction
c) decreasing the kinetic energy of the product molecules only
d) increasing the activation energy of the backward reaction while lowering the forward one

4. **[AMUEEE/JEE Pattern Practice]** For an exothermic reaction $\text{R} \longrightarrow \text{P}$ with $\Delta H = -40\text{ kJ mol}^{-1}$ and forward activation energy $E_{a,\text{f}} = 50\text{ kJ mol}^{-1}$, the activation energy of the backward reaction ($E_{a,\text{b}}$) is:
a) $10\text{ kJ mol}^{-1}$
b) $40\text{ kJ mol}^{-1}$
c) $50\text{ kJ mol}^{-1}$
d) $90\text{ kJ mol}^{-1}$

5. **[AMUEEE/JEE Pattern Practice]** If the rate of a reaction doubles for every $10^\circ\text{C}$ rise in temperature, raising the temperature from $20^\circ\text{C}$ to $70^\circ\text{C}$ will increase the reaction rate by a factor of:
a) $10$
b) $16$
c) $32$
d) $64$

6. **[Practice Question]** According to collision theory, for a collision between two reactant molecules to be **effective** (lead to product formation), the molecules must possess:
a) high mass and zero velocity
b) kinetic energy $\ge$ threshold energy **and** proper spatial orientation
c) activation energy less than zero **and** identical charges
d) maximum entropy **and** liquid state only

7. **[Practice Question]** In the collision theory rate expression $\text{Rate} = P Z_{AB} e^{-E_a/RT}$, the factor $P$ is called the:
a) probability (steric) factor accounting for proper orientation
b) pressure factor for gaseous reactants
c) product yield ratio at equilibrium
d) potential energy of the transition state

8. **[Practice Question]** Activation energy ($E_a$) of a chemical reaction is equal to:
a) Threshold energy $+$ Average energy of reactants
b) Average energy of products $-$ Average energy of reactants
c) Threshold energy $-$ Average energy of reactants
d) Average energy of reactants $-$ Threshold energy

9. **[Practice Question]** From the Arrhenius equation $k = A e^{-E_a/RT}$, what is the value of the rate constant $k$ in the limit $T \longrightarrow \infty$?
a) $0$
b) $\infty$
c) $e^{-E_a/R}$
d) $A$

10. **[Practice Question]** A plot of $\ln k$ versus $\frac{1}{T}$ gives a straight line with slope $-5000\text{ K}$. The activation energy $E_a$ of the reaction is ($R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$):
a) $18.06\text{ kJ mol}^{-1}$
b) $41.57\text{ kJ mol}^{-1}$
c) $95.74\text{ kJ mol}^{-1}$
d) $5.00\text{ kJ mol}^{-1}$

11. **[Practice Question]** When the temperature of a reacting gas is raised from $T_1$ to $T_2$ in a Maxwell–Boltzmann kinetic energy distribution diagram, the peak of the curve:
a) decreases in height and shifts toward higher energy (right)
b) increases in height and shifts toward higher energy (right)
c) decreases in height and shifts toward lower energy (left)
d) stays at the exact same height and energy

12. **[Practice Question]** At $300\text{ K}$, adding a catalyst lowers the activation energy of a reaction by $5.744\text{ kJ mol}^{-1}$. Assuming $A$ is unchanged, by what factor does the rate constant increase? ($2.303 \times R \times 300 = 5744\text{ J mol}^{-1}$)
a) $2$
b) $5$
c) $10$
d) $100$

13. **[Practice Question]** If a reaction has zero activation energy ($E_a = 0$), then according to the Arrhenius equation its rate constant $k$:
a) decreases linearly with temperature
b) is independent of temperature ($k = A$)
c) becomes zero at all temperatures
d) doubles for every $10^\circ\text{C}$ rise

14. **[Practice Question]** Which statement accurately describes the role of a **positive catalyst** in a reversible reaction?
a) It shifts the equilibrium toward products to increase yield.
b) It increases the forward rate constant more than the reverse rate constant.
c) It decreases $\Delta G^\circ$ of the reaction.
d) It increases forward and reverse rate constants equally so equilibrium is attained faster without changing $K_{\text{eq}}$.

15. **[Practice Question]** An uncatalysed reaction has $E_a = 80\text{ kJ mol}^{-1}$ and proceeds with a specific rate constant at $400\text{ K}$. A catalyst lowers the activation energy to $60\text{ kJ mol}^{-1}$. Assuming the same $A$, at what temperature will the catalysed reaction have the exact same rate constant?
a) $300\text{ K}$
b) $320\text{ K}$
c) $360\text{ K}$
d) $533\text{ K}$

#### Answer Key (Topic 18.2)

1. c
2. b
3. a
4. d
5. c
6. b
7. a
8. c
9. d
10. b
11. a
12. c
13. b
14. d
15. a

#### Step-by-Step Solutions (Topic 18.2)

1. **c:** Statement A is **false** ($e^{-E_a/RT}$ is the fraction of molecules with energy $\ge E_a$, not less than $E_a$). Statement B is **true** (smaller $E_a$ gives larger $e^{-E_a/RT}$, hence larger $k$). Statement C is **true** (approximate rule: temperature coefficient $\approx 2$ per $10^\circ\text{C}$). Statement D is **false** ($\log_{10} k$ vs $1/T$ has slope $-E_a/(2.303R)$; only $\ln k$ vs $1/T$ has slope $-E_a/R$). Hence **B and C only**.
2. **b:** Taking $\log_{10}$ of $k = A e^{-E_a/RT}$ gives $\log_{10} k = -\frac{E_a}{2.303 R}\left(\frac{1}{T}\right) + \log_{10} A$, so slope $= -E_a/(2.303R)$ and intercept $= \log_{10} A$.
3. **a:** A positive catalyst opens an alternative pathway (tunnel) with lower $E_a$ for both directions, leaving reactant and product energies — hence $\Delta H$ and $K_{\text{eq}}$ — unchanged.
4. **d:** Using $\Delta H = E_{a,\text{f}} - E_{a,\text{b}}$: $-40 = 50 - E_{a,\text{b}} \implies E_{a,\text{b}} = 50 + 40 = 90\text{ kJ mol}^{-1}$.
5. **c:** $\Delta T = 70 - 20 = 50^\circ\text{C}$, which is $n = 50/10 = 5$ intervals of $10^\circ\text{C}$. Factor $= 2^5 = 32$.
6. **b:** Simple collision theory requires two conditions for an effective collision: (1) sufficient energy ($\text{KE} \ge E_{\text{th}}$) and (2) proper molecular orientation.
7. **a:** $P$ is the steric / probability factor accounting for the fraction of energetic collisions that occur with proper orientation.
8. **c:** Reactants already possess average energy $E_{\text{reactants}}$; the extra energy required to reach the threshold barrier $E_{\text{th}}$ is $E_a = E_{\text{th}} - E_{\text{reactants}}$.
9. **d:** As $T \to \infty$, $E_a/(RT) \to 0$, so $e^{-E_a/RT} \to e^0 = 1$, giving $k \to A$.
10. **b:** For $\ln k$ vs $1/T$, slope $= -E_a/R = -5000\text{ K} \implies E_a = 5000 \times 8.314 = 41{,}570\text{ J mol}^{-1} = 41.57\text{ kJ mol}^{-1}$.
11. **a:** Because the total area under the distribution curve stays constant ($1$), raising temperature broadens the distribution, shifts the peak (most probable KE) to the right, and lowers its height.
12. **c:** $\log_{10}(k_{\text{cat}}/k_{\text{uncat}}) = \frac{E_a - E_a'}{2.303 RT} = \frac{5744}{5744} = 1 \implies k_{\text{cat}}/k_{\text{uncat}} = 10^1 = 10$.
13. **b:** Substituting $E_a = 0$ into $k = A e^{-E_a/RT}$ gives $k = A e^0 = A$, completely independent of temperature.
14. **d:** A positive catalyst lowers both $E_{a,\text{f}}$ and $E_{a,\text{b}}$ equally, boosting $k_f$ and $k_b$ by the same factor. Thus equilibrium is reached faster, while $K_{\text{eq}} = k_f/k_b$ and yield remain unchanged.
15. **a:** Setting $e^{-E_a/(RT_1)} = e^{-E_a'/(RT_2)}$ gives $\frac{80}{400} = \frac{60}{T_2} \implies T_2 = \frac{60 \times 400}{80} = 300\text{ K}$.

---


## Unit-End Practice Set (40 Questions — 20 PYQs & 20 Practice, Zero Overlap)

1. **[JEE Main 2024]** For the consecutive reaction $A \xrightarrow{K_1} B \xrightarrow{K_2} C$, if the net rate of formation of the intermediate $B$ is set to zero (steady-state approximation), the concentration $[B]$ is given by:
    a) $(K_1 + K_2)[A]$
    b) $(K_1 / K_2)[A]$
    c) $(K_1 - K_2)[A]$
    d) $K_1 K_2 [A]$

2. **[JEE Main 2023]** For a chemical reaction $A + B \rightarrow \text{Product}$, the order is $1$ with respect to $A$ and $1$ with respect to $B$. Three experiments give data as $(\text{Rate in mol L}^{-1}\text{ s}^{-1},\ [A]\text{ in mol L}^{-1},\ [B]\text{ in mol L}^{-1})$: $(0.10,\ 20,\ 0.5)$, $(0.40,\ x,\ 0.5)$, and $(0.80,\ 40,\ y)$. What are the values of $x$ and $y$?
    a) $160$ and $4$
    b) $80$ and $4$
    c) $80$ and $2$
    d) $40$ and $4$

3. **[JEE Main 2024]** The integrated rate law equation for a first-order gas-phase reaction $A(g) \rightarrow B(g) + C(g)$ is given by (where $P_i$ is initial pressure of $A$ and $P_t$ is total pressure at time $t$):
    a) $k = \frac{2.303}{t}\log\frac{P_i}{2P_i - P_t}$
    b) $k = \frac{2.303}{t}\log\frac{2P_i}{2P_i - P_t}$
    c) $k = \frac{2.303}{t}\log\frac{2P_i - P_t}{P_i}$
    d) $k = \frac{2.303}{t}\cdot\frac{P_i}{2P_i - P_t}$

4. **[AMUEEE/JEE Pattern Practice]** For a zero-order reaction with initial reactant concentration $[R]_0 = 0.8\text{ M}$ and rate constant $k = 2.0 \times 10^{-2}\text{ mol L}^{-1}\text{ s}^{-1}$, the half-life $t_{1/2}$ is:
    a) $10\text{ s}$
    b) $20\text{ s}$
    c) $40\text{ s}$
    d) $34.65\text{ s}$

5. **[AMUEEE/JEE Pattern Practice]** A first-order reaction is $75\%$ complete in $32\text{ min}$. How long will it take to be $50\%$ complete?
    a) $8\text{ min}$
    b) $12\text{ min}$
    c) $16\text{ min}$
    d) $24\text{ min}$

6. **[AMUEEE/JEE Pattern Practice]** The units of the rate constant $k$ for a **second-order** reaction (concentration in $\text{mol L}^{-1}$, time in $\text{s}$) are:
    a) $\text{s}^{-1}$
    b) $\text{mol L}^{-1}\text{ s}^{-1}$
    c) $\text{L mol}^{-1}\text{ s}^{-1}$
    d) $\text{L}^2\text{ mol}^{-2}\text{ s}^{-1}$

7. **[AMUEEE/JEE Pattern Practice]** For the reaction $2\text{N}_2\text{O}_5(g) \rightarrow 4\text{NO}_2(g) + \text{O}_2(g)$, if the rate of formation of $\text{NO}_2$ is $2.8 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}$, the rate of disappearance of $\text{N}_2\text{O}_5$ is:
    a) $2.8 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}$
    b) $1.4 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}$
    c) $5.6 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}$
    d) $0.7 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}$

8. **[AMUEEE/JEE Pattern Practice]** A first-order reaction takes $40\text{ min}$ for $30\%$ decomposition. Its half-life is approximately ($\log_{10}(10/7) = 0.155$):
    a) $28\text{ min}$
    b) $56\text{ min}$
    c) $78\text{ min}$
    d) $92\text{ min}$

9. **[AMUEEE/JEE Pattern Practice]** The slope of the straight-line plot of $\log_{10} k$ versus $\frac{1}{T}$ in the Arrhenius equation is:
    a) $-\frac{E_a}{R}$
    b) $-\frac{E_a}{2.303 R}$
    c) $+\frac{E_a}{2.303 R}$
    d) $-\frac{2.303 R}{E_a}$

10. **[AMUEEE/JEE Pattern Practice]** If the activation energy of a reaction is $E_a = 57.44\text{ kJ mol}^{-1}$ and the rate constant increases from $k_1$ at $300\text{ K}$ to $k_2$ at $310\text{ K}$, $\log_{10}(k_2 / k_1)$ is approximately ($2.303 R = 19.15\text{ J K}^{-1}\text{ mol}^{-1}$):
    a) $0.16$
    b) $0.32$
    c) $0.64$
    d) $1.00$

11. **[AMUEEE/JEE Pattern Practice]** For a first-order reaction, the ratio of the time needed for $99.9\%$ completion ($t_{99.9\%}$) to its half-life ($t_{50\%}$) is approximately:
    a) $2$
    b) $5$
    c) $10$
    d) $100$

12. **[AMUEEE/JEE Pattern Practice]** Hydrolysis of ethyl acetate in excess water ($\text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH}$) is an example of:
    a) Zero-order reaction
    b) Pseudo-first-order reaction
    c) Second-order unimolecular reaction
    d) Reversible zero-order reaction

13. **[AMUEEE/JEE Pattern Practice]** When the concentration of reactant $A$ is doubled, the rate of reaction increases by a factor of $8$. The order of the reaction with respect to $A$ is:
    a) $1$
    b) $2$
    c) $3$
    d) $4$

14. **[AMUEEE/JEE Pattern Practice]** A graph of half-life $t_{1/2}$ versus initial concentration $[R]_0$ is a horizontal straight line parallel to the $[R]_0$-axis. The order of the reaction is:
    a) $0$
    b) $1$
    c) $2$
    d) $-1$

15. **[AMUEEE/JEE Pattern Practice]** For a **zero-order** reaction, how long does it take to reach $100\%$ completion?
    a) $\frac{[R]_0}{2k}$
    b) $\frac{[R]_0}{k}$
    c) $\frac{0.693}{k}$
    d) Infinite time

16. **[AMUEEE/JEE Pattern Practice]** In a reversible reaction $R \rightleftharpoons P$, $\Delta H = -30\text{ kJ mol}^{-1}$ and the forward activation energy is $E_{a,\text{f}} = 50\text{ kJ mol}^{-1}$. The backward activation energy $E_{a,\text{b}}$ is:
    a) $20\text{ kJ mol}^{-1}$
    b) $30\text{ kJ mol}^{-1}$
    c) $50\text{ kJ mol}^{-1}$
    d) $80\text{ kJ mol}^{-1}$

17. **[AMUEEE/JEE Pattern Practice]** Which of the following statements about **molecularity** of an elementary reaction is **correct**?
    a) It can be zero or fractional
    b) It is always a positive integer ($1, 2, 3$ normally)
    c) It is determined strictly by experiment for complex reactions
    d) It changes with temperature

18. **[AMUEEE/JEE Pattern Practice]** A reaction has rate law $r = k[A]^{1/2}[B]^{3/2}$. What is the overall order of the reaction?
    a) $1$
    b) $1.5$
    c) $2$
    d) $3$

19. **[AMUEEE/JEE Pattern Practice]** In collision theory, the factor $P$ in $r = P Z_{AB} e^{-E_a/RT}$ accounts for:
    a) Temperature rise in Kelvin
    b) Proper spatial orientation of colliding molecules (steric factor)
    c) Catalyst surface area
    d) Heat of reaction $\Delta H$

20. **[AMUEEE/JEE Pattern Practice]** Radioactive decay of $^{14}\text{C}$ ($t_{1/2} = 5730\text{ yr}$) follows first-order kinetics. A wooden sample shows $25\%$ of the original $^{14}\text{C}$ activity. Its approximate age is:
    a) $2865\text{ yr}$
    b) $5730\text{ yr}$
    c) $11{,}460\text{ yr}$
    d) $17{,}190\text{ yr}$

21. **[Practice Question]** Which factor does **not** affect the rate constant $k$ of a reaction?
    a) Temperature
    b) Presence of a catalyst
    c) Activation energy $E_a$
    d) Initial concentration of reactants

22. **[Practice Question]** If the plot of $[R]$ versus $t$ is a straight line with a negative slope, the slope equals:
    a) $-k$ (zero order)
    b) $-k/2.303$ (first order)
    c) $+k$ (zero order)
    d) $-2k$ (second order)

23. **[Practice Question]** The half-life of a **first-order** reaction is $10\text{ min}$. What fraction of the reactant remains after $30\text{ min}$?
    a) $\frac{1}{2}$
    b) $\frac{1}{4}$
    c) $\frac{1}{8}$
    d) $\frac{1}{16}$

24. **[Practice Question]** Which quantity stays **unchanged** when a positive catalyst is added to a reversible reaction?
    a) Forward activation energy $E_{a,\text{f}}$
    b) Backward activation energy $E_{a,\text{b}}$
    c) Equilibrium constant $K_c$ and $\Delta H$
    d) Rate constant $k$

25. **[Practice Question]** In a multi-step (complex) reaction, the overall reaction rate is governed by the:
    a) Fastest elementary step
    b) Slowest elementary step (rate-determining step)
    c) Last elementary step
    d) Step with the highest molecularity

26. **[Practice Question]** The rate of a reaction increases because raising temperature primarily:
    a) Lowers the activation energy $E_a$
    b) Increases the fraction of molecules having energy $\ge E_a$
    c) Increases $\Delta H$ of the reaction
    d) Eliminates the orientation requirement

27. **[Practice Question]** For a general reaction $aA + bB \rightarrow cC + dD$, which expression correctly represents the reaction rate?
    a) $-\frac{1}{a}\frac{d[A]}{dt} = +\frac{1}{c}\frac{d[C]}{dt}$
    b) $-a\frac{d[A]}{dt} = +c\frac{d[C]}{dt}$
    c) $+\frac{1}{a}\frac{d[A]}{dt} = -\frac{1}{c}\frac{d[C]}{dt}$
    d) $-\frac{d[A]}{dt} = +\frac{d[C]}{dt}$ always

28. **[Practice Question]** What is the general relationship between $t_{1/2}$ and initial concentration $[R]_0$ for an $n$-th order reaction?
    a) $t_{1/2} \propto [R]_0^{n-1}$
    b) $t_{1/2} \propto [R]_0^{1-n}$
    c) $t_{1/2} \propto [R]_0^{n}$
    d) $t_{1/2} \propto [R]_0^{-n}$

29. **[Practice Question]** A first-order reaction has $k = 0.0693\text{ s}^{-1}$. Its half-life is:
    a) $1\text{ s}$
    b) $10\text{ s}$
    c) $69.3\text{ s}$
    d) $100\text{ s}$

30. **[Practice Question]** What is the $y$-intercept of the Arrhenius plot of $\ln k$ versus $\frac{1}{T}$?
    a) $-E_a / R$
    b) $\ln A$
    c) $\log_{10} A$
    d) $A$

31. **[Practice Question]** If a rate constant has units $\text{mol L}^{-1}\text{ s}^{-1}$, the reaction order is:
    a) $0$
    b) $1$
    c) $2$
    d) $3$

32. **[Practice Question]** The average rate of a reaction equals the instantaneous rate when:
    a) The reaction is very fast
    b) $\Delta t \rightarrow 0$ (or for a constant-rate zero-order reaction)
    c) Only gases are involved
    d) The catalyst is removed

33. **[Practice Question]** Termolecular elementary reactions ($3$ molecules colliding simultaneously) are very rare mainly because:
    a) Three molecules violate conservation of mass
    b) Simultaneous collision of three molecules with enough energy and right orientation has extremely low probability
    c) They always have negative order
    d) Their activation energy is always zero

34. **[Practice Question]** Thermal decomposition of $\text{HI}$ on a gold surface at high pressure is a classic example of:
    a) Zero-order reaction
    b) First-order reaction
    c) Second-order reaction
    d) Third-order reaction

35. **[Practice Question]** For a reaction with $k = 2 \times 10^{-3}\text{ s}^{-1}$ (first order), how much time is needed to reduce $[A]$ from $2.0\text{ M}$ to $0.5\text{ M}$?
    a) $346.5\text{ s}$
    b) $693\text{ s}$
    c) $1039.5\text{ s}$
    d) $1386\text{ s}$

36. **[Practice Question]** The **threshold energy** of a reaction is related to activation energy $E_a$ and average energy of reactants $E_R$ by:
    a) $E_{\text{th}} = E_a - E_R$
    b) $E_{\text{th}} = E_R + E_a$
    c) $E_{\text{th}} = E_R - E_a$
    d) $E_{\text{th}} = E_a / E_R$

37. **[Practice Question]** For an **endothermic** reaction ($R \rightarrow P$, $\Delta H > 0$), which inequality always holds?
    a) $E_{a,\text{f}} < E_{a,\text{b}}$
    b) $E_{a,\text{f}} > E_{a,\text{b}}$
    c) $E_{a,\text{f}} = E_{a,\text{b}}$
    d) $E_{a,\text{b}} = 0$

38. **[Practice Question]** Increasing the surface area of a solid reactant (e.g., powdering marble chips) speeds up the reaction because it:
    a) Decreases $E_a$
    b) Increases the collision frequency at the surface
    c) Increases the equilibrium constant
    d) Raises the temperature automatically

39. **[Practice Question]** For a first-order reaction, a plot of $\log_{10}\frac{[R]_0}{[R]}$ versus $t$ is:
    a) A curve opening upward
    b) A horizontal line
    c) A straight line through the origin with slope $+\frac{k}{2.303}$
    d) A straight line with negative slope $-\frac{k}{2.303}$

40. **[Practice Question]** Two reactions have the same frequency factor $A$ at the same temperature. Reaction 1 has $E_{a1} = 40\text{ kJ mol}^{-1}$ and Reaction 2 has $E_{a2} = 60\text{ kJ mol}^{-1}$. Which statement is true?
    a) $k_1 > k_2$ (Reaction 1 is faster)
    b) $k_1 < k_2$ (Reaction 2 is faster)
    c) $k_1 = k_2$
    d) Both have zero order

### Answer Key (Unit-End Practice Set)
1. b
2. c
3. a
4. b
5. c
6. c
7. b
8. c
9. b
10. b
11. c
12. b
13. c
14. b
15. b
16. d
17. b
18. c
19. b
20. c
21. d
22. a
23. c
24. c
25. b
26. b
27. a
28. b
29. b
30. b
31. a
32. b
33. b
34. a
35. b
36. b
37. b
38. b
39. c
40. a

### Detailed Explanations (Unit-End Practice Set)
1. **b:** $\frac{d[B]}{dt} = K_1[A] - K_2[B] = 0 \implies [B] = \frac{K_1}{K_2}[A]$.
2. **c:** Rate $= k[A][B]$. From exp 1: $0.10 = k(20)(0.5) \implies k = 0.01$. Exp 2: $0.40 = 0.01(x)(0.5) \implies x = 80$. Exp 3: $0.80 = 0.01(40)(y) \implies y = 2$.
3. **a:** If $x$ of $A$ decomposes, $P_A = P_i - x$, $P_B = x$, $P_C = x$, so $P_t = P_i + x \implies x = P_t - P_i$ and $P_A = 2P_i - P_t$. Thus $k = \frac{2.303}{t}\log\frac{P_i}{2P_i - P_t}$.
4. **b:** Zero order: $t_{1/2} = \frac{[R]_0}{2k} = \frac{0.8}{2 \times 0.02} = 20\text{ s}$.
5. **c:** $75\%$ completion reduces $[R]$ to $25\% = \frac{1}{4}[R]_0$, which is exactly $2$ half-lives ($2 t_{1/2} = 32 \implies t_{1/2} = 16\text{ min}$).
6. **c:** General unit of $k$ is $(\text{mol L}^{-1})^{1-n}\text{ s}^{-1}$. For $n = 2$: $\text{L mol}^{-1}\text{ s}^{-1}$.
7. **b:** $-\frac{1}{2}\frac{d[\text{N}_2\text{O}_5]}{dt} = +\frac{1}{4}\frac{d[\text{NO}_2]}{dt} \implies -\frac{d[\text{N}_2\text{O}_5]}{dt} = \frac{1}{2}(2.8 \times 10^{-3}) = 1.4 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}$.
8. **c:** $k = \frac{2.303}{40}\log\frac{100}{70} = \frac{2.303 \times 0.155}{40} \approx 8.92 \times 10^{-3}\text{ min}^{-1}$. Then $t_{1/2} = \frac{0.693}{8.92 \times 10^{-3}} \approx 77.7 \approx 78\text{ min}$.
9. **b:** Taking $\log_{10}$ of $k = Ae^{-E_a/RT}$ gives $\log_{10} k = \log_{10} A - \frac{E_a}{2.303 R}\cdot\frac{1}{T}$, so slope $= -\frac{E_a}{2.303 R}$.
10. **b:** $\log_{10}\frac{k_2}{k_1} = \frac{E_a}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right) = \frac{57440}{19.15}\left(\frac{10}{300 \times 310}\right) = 3000 \times \frac{1}{9300} \approx 0.32$.
11. **c:** $t_{99.9\%} = \frac{2.303}{k}\log(1000) = \frac{6.909}{k}$, while $t_{50\%} = \frac{0.693}{k}$. Ratio $\approx 10$.
12. **b:** Water is in large excess, so $[\text{H}_2\text{O}]$ stays nearly constant and the rate depends only on $[\text{ester}]^1$ — a **pseudo-first-order** reaction.
13. **c:** $r_2 / r_1 = 2^n = 8 \implies n = 3$.
14. **b:** For a **first-order** reaction, $t_{1/2} = \frac{0.693}{k}$ is completely independent of $[R]_0$.
15. **b:** Zero order: $[R] = [R]_0 - kt$. Setting $[R] = 0$ gives $t_{100\%} = \frac{[R]_0}{k}$ (finite completion time!).
16. **d:** $\Delta H = E_{a,\text{f}} - E_{a,\text{b}} \implies -30 = 50 - E_{a,\text{b}} \implies E_{a,\text{b}} = 80\text{ kJ mol}^{-1}$.
17. **b:** Molecularity counts colliding reactant molecules in one elementary step, so it must be a positive whole number ($1, 2,$ or rarely $3$).
18. **c:** Overall order $= \frac{1}{2} + \frac{3}{2} = 2$.
19. **b:** $P$ (the probability or steric factor) accounts for molecules needing the right geometric angle when colliding.
20. **c:** $100\% \rightarrow 50\% \rightarrow 25\%$ is $2$ half-lives $= 2 \times 5730 = 11{,}460\text{ yr}$.
21. **d:** The rate constant $k$ depends on $T$, catalyst ($E_a$), and reaction nature, never on initial reactant concentration.
22. **a:** Zero order: $[R] = -kt + [R]_0$ gives a straight line with slope $-k$.
23. **c:** $30\text{ min} = 3 t_{1/2}$, so remaining fraction $= \left(\frac{1}{2}\right)^3 = \frac{1}{8}$.
24. **c:** A catalyst lowers both $E_{a,\text{f}}$ and $E_{a,\text{b}}$ equally; it reaches equilibrium faster but never changes $K_c$ or $\Delta H$.
25. **b:** Just like a bottleneck on a highway, the **slowest elementary step** controls the overall speed (rate-determining step).
26. **b:** A small rise in $T$ dramatically widens the high-energy tail of the Maxwell–Boltzmann curve, multiplying the fraction $e^{-E_a/RT}$.
27. **a:** Dividing each species' rate of change by its stoichiometric coefficient gives one common positive rate.
28. **b:** For $n$-th order, $t_{1/2} \propto \frac{1}{[R]_0^{n-1}} = [R]_0^{1-n}$ (matches $n=0 \to [R]_0^1$, $n=1 \to [R]_0^0$).
29. **b:** $t_{1/2} = \frac{0.693}{0.0693} = 10\text{ s}$.
30. **b:** $\ln k = \ln A - \frac{E_a}{RT}$ is a line $y = c + mx$ with $y$-intercept $\ln A$.
31. **a:** Units of $k$ equal rate units ($\text{mol L}^{-1}\text{ s}^{-1}$) only when order $n = 0$ ($r = k[R]^0 = k$).
32. **b:** Instantaneous rate is the limit of average rate as $\Delta t \rightarrow 0$; for zero order, the rate is constant so both match everywhere.
33. **b:** Getting three molecules to hit the same spot at the exact same instant with enough energy and right angles is statistically very rare.
34. **a:** At high pressure, the gold catalyst surface is saturated, so rate stays constant regardless of $[\text{HI}]$ (zero order).
35. **b:** $2.0 \rightarrow 1.0 \rightarrow 0.5$ is $2$ half-lives. Since $t_{1/2} = \frac{0.693}{2 \times 10^{-3}} = 346.5\text{ s}$, time $= 2 \times 346.5 = 693\text{ s}$.
36. **b:** $E_{\text{th}} = E_R + E_a$ (reactants need $E_a$ extra energy above their average energy $E_R$ to climb the barrier).
37. **b:** $\Delta H = E_{a,\text{f}} - E_{a,\text{b}} > 0 \implies E_{a,\text{f}} > E_{a,\text{b}}$ (uphill net change).
38. **b:** Powdering exposes far more solid particles per second, boosting surface collision frequency.
39. **c:** $\log_{10}\frac{[R]_0}{[R]} = \frac{k}{2.303}t$ passes through $(0,0)$ with slope $+\frac{k}{2.303}$.
40. **a:** Lower activation energy $E_a$ makes $e^{-E_a/RT}$ larger, giving $k_1 > k_2$ (faster reaction).
