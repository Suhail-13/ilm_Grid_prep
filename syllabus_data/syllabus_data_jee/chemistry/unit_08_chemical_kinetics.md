# Unit 08: Chemical Kinetics (Sequence 09 of 20 — Official Unit 08 | Physical Chemistry)

> **Branch:** Physical Chemistry
> **Prerequisite Note:** Builds directly on **Unit 01** (moles, molarity, and balanced stoichiometry), **Unit 04** (enthalpy $\Delta H$ and Gibbs energy $\Delta G$ — distinguishing *feasibility* from *speed*), and **Unit 06** (chemical equilibrium — relating $K_c = k_f / k_b$ and dynamic forward/backward rates). Every new idea, including reaction rate, logarithms ($\ln$ vs $\log_{10}$), calculus notation ($\mathrm{d}[A]/\mathrm{d}t$), and half-life halving, is explained from scratch in everyday English assuming zero prior Chemistry background.

## Complete List of JEE Main Topics in Unit 08
- Rate of a chemical reaction (average and instantaneous), stoichiometric rate relations, and factors affecting rate: concentration, pressure, temperature, and catalyst
- Elementary and complex reactions, order and molecularity of reactions, rate law, rate constant ($k$), and its units
- Differential and integral forms of zero-order reactions, their characteristics, graphs, and half-lives
- Differential and integral forms of first-order reactions, half-life ($t_{1/2}$), $t_{99.9\%}$ and completion shortcuts, pseudo-first-order reactions, $n$-th order half-life scaling, graphs, and gas-phase pressure tracking
- Effect of temperature on rate of reactions, Arrhenius theory, activation energy ($E_a$) and its calculation, catalyst energy profile, and collision theory of bimolecular gaseous reactions (no derivation)

---

## Topic 8.1: Average & Instantaneous Reaction Rate, Stoichiometric Rate Relations & Factors Affecting Rate

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Suppose you take a $120\text{ km}$ road trip by car and reach your destination in $2\text{ hours}$. What was your **average speed**?
$$\text{Average speed} = \frac{120\text{ km}}{2\text{ h}} = 60\text{ km h}^{-1}$$
Did your speedometer stay stuck at $60\text{ km h}^{-1}$ the entire time? Of course not! At traffic lights you slowed to $0$, and on the highway you touched $90\text{ km h}^{-1}$. The reading on the speedometer at one exact second is your **instantaneous speed**.

**Chemical kinetics** is simply the speedometer of Chemistry!
- In **Thermodynamics (Unit 04)**, you learned *whether* a reaction can happen ($\Delta G < 0$). Think of thermodynamics as telling you water *can* flow downhill.
- In **Chemical Equilibrium (Unit 06)**, you learned *how far* a reaction goes before forward and backward speeds tie ($K_c$).
- In **Chemical Kinetics (Unit 08)**, you learn *how fast* a reaction happens! Diamond converting into graphite is thermodynamically favored ($\Delta G < 0$), yet a diamond ring lasts millions of years because its *rate* is unimaginably slow.

Just as a car's speed measures **change in distance divided by time**, a chemical reaction's rate measures **change in molar concentration (how crowded particles are inside $1\text{ L}$ of mixture) divided by time**.

#### Step-by-Step Concept Mechanism
1. **Why Reactions Have Wildly Different Speeds:**
   - **Very fast (instantaneous) reactions:** Occur in less than $10^{-12}\text{ s}$ to milliseconds. Usually involve simple pairing of opposite ions already swimming freely in water—for example, mixing $\text{AgNO}_3(aq)$ and $\text{NaCl}(aq)$ drops white $\text{AgCl}$ solid instantly. Too fast to time with a stopwatch.
   - **Very slow reactions:** Take months, years, or centuries. Examples: rusting of iron, souring over weeks, weathering of rocks, or diamond turning into graphite. Too slow to study easily in a school lab.
   - **Moderate-speed reactions:** Take seconds, minutes, or hours. Examples: decomposition of hydrogen peroxide ($\text{H}_2\text{O}_2$), hydrolysis of starch or esters, thermal decomposition of $\text{N}_2\text{O}_5$. These are the reactions studied in Chemical Kinetics!

2. **Tracking Concentration Over Time (The Minus Sign Rule!):**
   Consider the simplest reaction where one reactant molecule $R$ turns into one product molecule $P$:
   $$R \longrightarrow P$$
   - At the start ($t = 0$), you have plenty of $R$ and zero $P$.
   - As time ticks forward ($t_1 \to t_2$), the amount of $R$ **shrinks** (so $[R]_2 - [R]_1 = \Delta[R]$ is **negative**), while the amount of $P$ **grows** (so $[P]_2 - [P]_1 = \Delta[P]$ is **positive**).
   - Just like a car's speed is always reported as a **positive** number (nobody says "I drove at $-60\text{ km h}^{-1}$"), the **rate of a reaction is always defined as a positive quantity**.
   - Therefore, we stick a **minus sign** in front of the reactant change to flip negative into positive:
     $$r_{\text{avg}} = -\frac{\Delta[R]}{\Delta t} = +\frac{\Delta[P]}{\Delta t}$$
   - Here square brackets $[R]$ mean **molar concentration** (moles per litre, $\text{mol L}^{-1}$, from Unit 01), and the Greek delta $\Delta$ simply means **"final minus initial"**.

3. **Average Rate vs. Instantaneous Rate:**
   - **Average rate ($r_{\text{avg}}$):** Measured across a noticeable time gap $\Delta t = t_2 - t_1$. On a concentration-versus-time graph, it is the steepness (**slope**) of the straight line (secant chord) connecting two points on the curve.
     - *Limitation:* Because reactants get used up as the reaction runs, fewer reactant molecules remain to bump into each other, so the reaction slows down continuously. A wide time gap hides those speed changes—just like saying "average speed $60\text{ km h}^{-1}$" hides a red light and a highway sprint!
   - **Instantaneous rate ($r_{\text{inst}}$):** The exact speed at one single instant $t$. Imagine shrinking the time gap $\Delta t$ closer and closer to zero ($\Delta t \to 0$). In math, that tiny change is written as $\mathrm{d}[R]/\mathrm{d}t$ (read "tee-dee" or "rate of change of $[R]$ with respect to $t$"). Graphically, it is the **slope of the tangent line** just kissing the curve at time $t$:
     $$r_{\text{inst}} = -\frac{\mathrm{d}[R]}{\mathrm{d}t} = +\frac{\mathrm{d}[P]}{\mathrm{d}t}$$
   - **Initial rate ($r_0$):** Simply the instantaneous rate measured right at $t = 0$, before concentrations drop noticeably. It is the steepest point of the curve!

4. **Stoichiometric Rate Relations (Making Every Species Agree!):**
   What if the balanced equation does *not* have $1 : 1$ ratios? Suppose a factory makes $1$ bicycle frame combine with $2$ wheels to produce $1$ bicycle:
   $$1\text{ Frame} + 2\text{ Wheels} \longrightarrow 1\text{ Bicycle}$$
   If the factory makes $10$ bicycles per hour, it consumes $10$ frames per hour and **$20$ wheels per hour**. Notice the speeds of individual parts differ ($10$ vs $20$), even though there is only *one* production rate ($10$ bicycles/h)! To make every part give the **exact same** production rate, divide each part's rate by its balancing coefficient:
   $$\frac{10\text{ frames/h}}{1} = \frac{20\text{ wheels/h}}{2} = \frac{10\text{ bicycles/h}}{1} = 10$$

   Apply that exact rule to any balanced chemical equation:
   $$aA + bB \longrightarrow cC + dD$$
   - **Rate of disappearance of $A$** $= -\dfrac{\Delta[A]}{\Delta t}$ (NO division by $a$!)
   - **Rate of disappearance of $B$** $= -\dfrac{\Delta[B]}{\Delta t}$ (NO division by $b$!)
   - **Rate of appearance (formation) of $C$** $= +\dfrac{\Delta[C]}{\Delta t}$ (NO division by $c$!)
   - **Rate of appearance (formation) of $D$** $= +\dfrac{\Delta[D]}{\Delta t}$ (NO division by $d$!)
   - **Overall Rate of Reaction ($r$)** — divide each individual rate by its coefficient:
     $$r = -\frac{1}{a}\frac{\mathrm{d}[A]}{\mathrm{d}t} = -\frac{1}{b}\frac{\mathrm{d}[B]}{\mathrm{d}t} = +\frac{1}{c}\frac{\mathrm{d}[C]}{\mathrm{d}t} = +\frac{1}{d}\frac{\mathrm{d}[D]}{\mathrm{d}t}$$

   Let us test with the famous Haber process for ammonia:
   $$\text{N}_2(g) + 3\text{H}_2(g) \longrightarrow 2\text{NH}_3(g)$$
   $$r = -\frac{\mathrm{d}[\text{N}_2]}{\mathrm{d}t} = -\frac{1}{3}\frac{\mathrm{d}[\text{H}_2]}{\mathrm{d}t} = +\frac{1}{2}\frac{\mathrm{d}[\text{NH}_3]}{\mathrm{d}t}$$
   So hydrogen disappears **$3$ times faster** than nitrogen, and ammonia appears **$2$ times faster** than nitrogen disappears!

5. **Units of Reaction Rate:**
   - For solutions (and most reactions using molarity): $\text{mol L}^{-1}\text{ s}^{-1}$ (or $\text{mol L}^{-1}\text{ min}^{-1}$, $\text{mol L}^{-1}\text{ h}^{-1}$, $\text{M s}^{-1}$).
   - For gaseous reactions tracked by partial pressure ($P$): $\text{atm s}^{-1}$, $\text{bar min}^{-1}$, or $\text{mm Hg s}^{-1}$.

6. **Factors Affecting the Rate of a Chemical Reaction:**
   Think of a crowded dance floor where people must bump into a partner with enough energy to react:
   - **Concentration of reactants:** Packing more reactant molecules into the same volume raises collision frequency, so the rate generally **increases** (exception: zero-order reactions, Topic 8.3).
   - **Pressure (for gases):** By the ideal gas law ($PV = nRT \implies P = \frac{n}{V}RT = cRT$), squeezing a gas mixture raises its pressure and packs gas molecules closer together—effectively increasing concentration and speeding up gaseous reactions! *(Note: pressure has almost zero effect on pure solids and liquids because they are nearly incompressible.)*
   - **Temperature:** Heating gives molecules higher kinetic energy so they move faster and smash into each other harder. As a rough rule of thumb, raising temperature by **$10^\circ\text{C}$ (or $10\text{ K}$)** nearly **doubles or triples** the rate of many reactions (explored fully in Topic 8.5).
   - **Catalyst:** A helper substance that provides an easier alternate route with a lower energy hurdle, dramatically speeding up the reaction without being permanently consumed.
   - **Surface area (for heterogeneous solid reactions):** A crushed powder has far more exposed surface atoms than a single big lump, so powdered $\text{CaCO}_3$ fizzes much faster in acid than a marble chunk; similarly, fine iron filings rust faster than an iron nail.
   - **Nature of reactants:** Reactions requiring few or weak bonds to break (like ionic neutralization) are vastly faster than reactions breaking strong covalent bonds (like breaking $\text{N}\equiv\text{N}$).
   - **Light (radiation) for photochemical reactions:** Reactions like $\text{H}_2 + \text{Cl}_2 \xrightarrow{h\nu} 2\text{HCl}$ speed up when brighter light supplies more photons to kickstart bond breaking.

#### Formulas, Reactions, Symbols & Conditions
- **Average rate ($R \to P$):**
  $$r_{\text{avg}} = -\frac{\Delta[R]}{\Delta t} = -\frac{[R]_2 - [R]_1}{t_2 - t_1} = +\frac{\Delta[P]}{\Delta t} = +\frac{[P]_2 - [P]_1}{t_2 - t_1}$$
  - Units: $\text{mol L}^{-1}\text{ s}^{-1}$ (or $\text{atm s}^{-1}$ for gases at constant $T, V$).
- **Instantaneous rate ($R \to P$):**
  $$r_{\text{inst}} = -\frac{\mathrm{d}[R]}{\mathrm{d}t} = +\frac{\mathrm{d}[P]}{\mathrm{d}t}$$
  - Equals the negative of the tangent slope on the $[R]$ vs $t$ curve (or positive tangent slope on $[P]$ vs $t$).
- **General stoichiometric rate equation ($aA + bB \to cC + dD$):**
  $$r = -\frac{1}{a}\frac{\mathrm{d}[A]}{\mathrm{d}t} = -\frac{1}{b}\frac{\mathrm{d}[B]}{\mathrm{d}t} = +\frac{1}{c}\frac{\mathrm{d}[C]}{\mathrm{d}t} = +\frac{1}{d}\frac{\mathrm{d}[D]}{\mathrm{d}t}$$
  - Validity: Always true for any balanced reaction at any instant, **provided** no intermediates pile up and volume $V$ stays constant.
- **Gas pressure-to-concentration bridge (constant $T$):**
  $$c = \frac{n}{V} = \frac{P}{RT} \implies r_P = -\frac{1}{a}\frac{\mathrm{d}P_A}{\mathrm{d}t} = RT \cdot r_c$$
  - Watch out: $r_P$ has units $\text{atm s}^{-1}$, whereas $r_c$ has units $\text{mol L}^{-1}\text{ s}^{-1}$. Divide $r_P$ by $RT$ to convert to molar rate!
- **Key example ($2\text{N}_2\text{O}_5(g) \to 4\text{NO}_2(g) + \text{O}_2(g)$):**
  $$r = -\frac{1}{2}\frac{\Delta[\text{N}_2\text{O}_5]}{\Delta t} = +\frac{1}{4}\frac{\Delta[\text{NO}_2]}{\Delta t} = +\frac{\Delta[\text{O}_2]}{\Delta t}$$

#### Common Mistakes & Traps
- **Confusing "rate of disappearance of $A$" with "rate of reaction":** In $2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$, if $\text{N}_2\text{O}_5$ drops by $0.2\text{ M min}^{-1}$, the *rate of disappearance of $\text{N}_2\text{O}_5$* is $0.2\text{ M min}^{-1}$, the *rate of reaction* is $0.2/2 = 0.1\text{ M min}^{-1}$, and the *rate of formation of $\text{NO}_2$* is $4 \times 0.1 = 0.4\text{ M min}^{-1}$! Always read the exact wording of the question.
- **Writing a negative answer for rate:** Saying "rate of disappearance is $-0.2\text{ M s}^{-1}$" is a classic blunder. The word *disappearance* already accounts for the drop; report $+0.2\text{ M s}^{-1}$.
- **Mixing minutes, hours, and seconds:** JEE loves giving concentration change over **$30\text{ min}$** and asking for the rate in $\text{mol L}^{-1}\text{ s}^{-1}$ (divide by $1800\text{ s}$) or $\text{mol L}^{-1}\text{ h}^{-1}$ (divide by $0.5\text{ h}$)!
- **Multiplying by the stoichiometric coefficient instead of dividing:** For $2A \to B$, the rate is $-\frac{1}{2}\frac{\mathrm{d}[A]}{\mathrm{d}t}$, **never** $-2\frac{\mathrm{d}[A]}{\mathrm{d}t}$.
- **Using total volume changes without accounting for dilution:** Pouring extra water into a flask changes $[A]$ even if the moles of $A$ stay constant; rate depends on **concentration**, not total solution volume (e.g., $100\text{ mL}$ of $10\text{ M}$ and $200\text{ mL}$ of $10\text{ M}$ react at the **same** rate!).

#### JEE Main Speed Shortcuts
- **Coefficient Ratio Jump:** To convert the speed of species $X$ (coefficient $x$) directly to species $Y$ (coefficient $y$), skip the intermediate step:
  $$\text{Rate of } Y = \text{Rate of } X \times \frac{\text{coeff of } Y}{\text{coeff of } X}$$
  Example: In $2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$, $\text{Rate}(\text{NO}_2) = \text{Rate}(\text{N}_2\text{O}_5) \times \frac{4}{2} = 2 \times \text{Rate}(\text{N}_2\text{O}_5)$ in $2$ seconds!
- **Equating Two Reactions:** When a problem says "Reaction I and Reaction II have the same rate," equate their **normalized** overall rates $r_{\text{I}} = r_{\text{II}}$ (with the $1/\text{coeff}$ included!), not a raw single-species rate.
- **Time Conversion Check:** $1\text{ h} = 60\text{ min} = 3600\text{ s}$; $30\text{ min} = 0.5\text{ h} = 1800\text{ s}$; $15\text{ min} = 0.25\text{ h} = 900\text{ s}$.
- **Concentration-from-Graph Slope:** On a $[B]$ vs $t$ graph for $A \to nB$, simply compute $\dfrac{\Delta[B]}{-\Delta[A]}$ over the same time interval to recover $n$ instantly.

#### Diagrams

<svg viewBox="0 0 680 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrK81" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748B"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">Concentration vs Time: Average Rate (Secant) vs Instantaneous Rate (Tangent)</text>
  <!-- Left Panel: Reactant [R] -->
  <line x1="60" y1="225" x2="315" y2="225" stroke="#64748B" stroke-width="1.8" marker-end="url(#arrK81)"/>
  <line x1="60" y1="225" x2="60" y2="42" stroke="#64748B" stroke-width="1.8" marker-end="url(#arrK81)"/>
  <text x="188" y="252" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Time (t)</text>
  <text x="24" y="135" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor" transform="rotate(-90 24 135)">[Reactant R]</text>
  <text x="52" y="64" text-anchor="end" font-size="10.5" fill="currentColor">[R]₀</text>
  <path d="M60,60 Q115,155 295,208" fill="none" stroke="#DC2626" stroke-width="2.5"/>
  <!-- Secant chord (Average rate) between t1=95 and t2=215 -->
  <circle cx="95" cy="112" r="3.5" fill="#2563EB"/>
  <circle cx="215" cy="183" r="3.5" fill="#2563EB"/>
  <line x1="95" y1="112" x2="215" y2="183" stroke="#2563EB" stroke-width="2" stroke-dasharray="5,3"/>
  <line x1="95" y1="112" x2="95" y2="225" stroke="#2563EB" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="215" y1="183" x2="215" y2="225" stroke="#2563EB" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="95" y="239" text-anchor="middle" font-size="10" fill="#2563EB">t₁</text>
  <text x="215" y="239" text-anchor="middle" font-size="10" fill="#2563EB">t₂</text>
  <!-- Triangle delta R / delta t -->
  <line x1="95" y1="183" x2="215" y2="183" stroke="#2563EB" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="155" y="196" text-anchor="middle" font-size="9.5" fill="#2563EB">Δt</text>
  <text x="88" y="150" text-anchor="end" font-size="9.5" fill="#2563EB">−Δ[R]</text>
  <text x="200" y="96" font-size="10.5" font-weight="700" fill="#2563EB">Average Rate</text>
  <text x="200" y="110" font-size="9.5" fill="#2563EB">slope = −Δ[R]/Δt</text>
  <!-- Tangent at t=145 -->
  <circle cx="145" cy="148" r="3.5" fill="#0F9D58"/>
  <line x1="95" y1="108" x2="215" y2="204" stroke="#0F9D58" stroke-width="2"/>
  <text x="220" y="152" font-size="10" font-weight="700" fill="#0F9D58">Tangent at t</text>
  <text x="220" y="165" font-size="9.5" fill="#0F9D58">r = −d[R]/dt</text>
  <text x="188" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Disappearance of R</text>

  <!-- Right Panel: Product [P] -->
  <line x1="385" y1="225" x2="645" y2="225" stroke="#64748B" stroke-width="1.8" marker-end="url(#arrK81)"/>
  <line x1="385" y1="225" x2="385" y2="42" stroke="#64748B" stroke-width="1.8" marker-end="url(#arrK81)"/>
  <text x="515" y="252" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Time (t)</text>
  <text x="352" y="135" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor" transform="rotate(-90 352 135)">[Product P]</text>
  <path d="M385,225 Q440,122 625,68" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <!-- Tangent at t=455 -->
  <circle cx="455" cy="145" r="3.5" fill="#B8860B"/>
  <line x1="408" y1="194" x2="520" y2="76" stroke="#B8860B" stroke-width="2"/>
  <text x="526" y="128" font-size="10.5" font-weight="700" fill="#B8860B">Instantaneous Rate</text>
  <text x="526" y="142" font-size="9.5" fill="#B8860B">r = +d[P]/dt (+ve slope)</text>
  <text x="526" y="160" font-size="9.5" fill="#64748B">Flattens as R runs out</text>
  <text x="526" y="173" font-size="9.5" fill="#64748B">(reaction slows down)</text>
  <text x="515" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">Appearance of P</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Average Rate With Minus Sign)
In the reaction $A \to B$, the concentration of reactant $A$ drops from $0.80\text{ mol L}^{-1}$ to $0.50\text{ mol L}^{-1}$ in $15\text{ seconds}$. Calculate the average rate of reaction in $\text{mol L}^{-1}\text{ s}^{-1}$ and in $\text{mol L}^{-1}\text{ min}^{-1}$.
**Solution:**
- $\Delta[A] = [A]_{\text{final}} - [A]_{\text{initial}} = 0.50 - 0.80 = -0.30\text{ mol L}^{-1}$.
- $\Delta t = 15\text{ s}$.
- Average rate:
  $$r_{\text{avg}} = -\frac{\Delta[A]}{\Delta t} = -\frac{-0.30}{15} = +0.02\text{ mol L}^{-1}\text{ s}^{-1}$$
- Notice how the minus sign turns $-0.30$ into a positive speed $+0.02$!
- In $\text{mol L}^{-1}\text{ min}^{-1}$, since $1\text{ min} = 60\text{ s}$:
  $$r_{\text{avg}} = 0.02 \times 60 = 1.2\text{ mol L}^{-1}\text{ min}^{-1}$$

#### Example 2 (Absolute Beginner Foundation — Haber Process Stoichiometry)
For the Haber process $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$, hydrogen is consumed at a rate of $0.90\text{ mol L}^{-1}\text{ min}^{-1}$. Find (i) the overall rate of reaction, (ii) the rate of disappearance of $\text{N}_2$, and (iii) the rate of formation of $\text{NH}_3$.
**Solution:**
- Write the balanced rate expression:
  $$r = -\frac{\Delta[\text{N}_2]}{\Delta t} = -\frac{1}{3}\frac{\Delta[\text{H}_2]}{\Delta t} = +\frac{1}{2}\frac{\Delta[\text{NH}_3]}{\Delta t}$$
- (i) Overall rate of reaction:
  $$r = \frac{1}{3}(0.90) = 0.30\text{ mol L}^{-1}\text{ min}^{-1}$$
- (ii) Rate of disappearance of $\text{N}_2$:
  $$-\frac{\Delta[\text{N}_2]}{\Delta t} = r = 0.30\text{ mol L}^{-1}\text{ min}^{-1}$$
- (iii) Rate of formation of $\text{NH}_3$:
  $$+\frac{\Delta[\text{NH}_3]}{\Delta t} = 2r = 2(0.30) = 0.60\text{ mol L}^{-1}\text{ min}^{-1}$$
- Sanity check via shortcut: $\text{Rate}(\text{NH}_3) = 0.90 \times \frac{2}{3} = 0.60\text{ mol L}^{-1}\text{ min}^{-1}$. Matches!

#### Example 3 (Application — Unit Conversion With Minutes & Seconds)
For $2\text{N}_2\text{O}_5(g) \to 4\text{NO}_2(g) + \text{O}_2(g)$ in a closed vessel at constant temperature, $[\text{N}_2\text{O}_5]$ changes from $2.33\text{ mol L}^{-1}$ to $2.08\text{ mol L}^{-1}$ in $184\text{ minutes}$. Find the average rate of reaction in $\text{mol L}^{-1}\text{ min}^{-1}$ and $\text{mol L}^{-1}\text{ s}^{-1}$, and the rate of production of $\text{NO}_2$ in $\text{mol L}^{-1}\text{ min}^{-1}$.
**Solution:**
- $\Delta[\text{N}_2\text{O}_5] = 2.08 - 2.33 = -0.25\text{ mol L}^{-1}$.
- Average rate of reaction:
  $$r = -\frac{1}{2}\frac{-0.25}{184} = \frac{0.125}{184} = 6.79 \times 10^{-4}\text{ mol L}^{-1}\text{ min}^{-1}$$
- Convert to $\text{mol L}^{-1}\text{ s}^{-1}$ (divide by $60$):
  $$r = \frac{6.79 \times 10^{-4}}{60} = 1.13 \times 10^{-5}\text{ mol L}^{-1}\text{ s}^{-1}$$
- Rate of production of $\text{NO}_2$ (multiply overall rate $r$ by $4$):
  $$+\frac{\Delta[\text{NO}_2]}{\Delta t} = 4 \times 6.79 \times 10^{-4} = 2.72 \times 10^{-3}\text{ mol L}^{-1}\text{ min}^{-1}$$

#### Example 4 (Application — Converting Pressure Rate to Molar Rate)
For a gas-phase reaction $2A(g) \to B(g) + C(g)$ carried out at $300\text{ K}$, the partial pressure of $A$ drops from $0.821\text{ atm}$ to $0.329\text{ atm}$ in $10\text{ seconds}$. Calculate the average rate of reaction in $\text{mol L}^{-1}\text{ s}^{-1}$. ($R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$)
**Solution:**
- First find pressure rate of reaction:
  $$r_P = -\frac{1}{2}\frac{0.329 - 0.821}{10} = \frac{0.492}{20} = 0.0246\text{ atm s}^{-1}$$
- Convert to molar concentration rate using $P = cRT \implies r_c = \dfrac{r_P}{RT}$:
  $$RT = 0.0821 \times 300 = 24.63\text{ L atm mol}^{-1}$$
  $$r_c = \frac{0.0246}{24.63} \approx 1.0 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}$$

#### Example 5 (JEE Main Level — Linking Reaction Stoichiometry & Redox Solution Data)
In the redox reaction $\text{KClO}_3 + 6\text{FeSO}_4 + 3\text{H}_2\text{SO}_4 \to \text{KCl} + 3\text{Fe}_2(\text{SO}_4)_3 + 3\text{H}_2\text{O}$ at $300\text{ K}$, the concentration of $\text{FeSO}_4$ drops from $10.0\text{ M}$ to $8.8\text{ M}$ in $30\text{ minutes}$. Find the average rate of production of $\text{Fe}_2(\text{SO}_4)_3$ in $\text{mol L}^{-1}\text{ s}^{-1}$.
**Solution:**
- Time in seconds: $\Delta t = 30 \times 60 = 1800\text{ s}$.
- Drop in $[\text{FeSO}_4]$: $-\Delta[\text{FeSO}_4] = 10.0 - 8.8 = 1.2\text{ mol L}^{-1}$.
- Rate of disappearance of $\text{FeSO}_4$:
  $$-\frac{\Delta[\text{FeSO}_4]}{\Delta t} = \frac{1.2}{1800} = 6.667 \times 10^{-4}\text{ mol L}^{-1}\text{ s}^{-1}$$
- Apply the coefficient ratio shortcut ($\text{coeff of Fe}_2(\text{SO}_4)_3 = 3$, $\text{coeff of FeSO}_4 = 6$):
  $$+\frac{\Delta[\text{Fe}_2(\text{SO}_4)_3]}{\Delta t} = \frac{3}{6} \times 6.667 \times 10^{-4} = 3.333 \times 10^{-4} = 333 \times 10^{-6}\text{ mol L}^{-1}\text{ s}^{-1}$$

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which of the following is the standard unit for the rate of a chemical reaction in aqueous solution?
   a) $\text{mol L}^{-1}$
   b) $\text{mol L}^{-1}\text{ s}^{-1}$
   c) $\text{L mol}^{-1}\text{ s}^{-1}$
   d) $\text{s}^{-1}$

2. **[Conceptual]** On a graph of reactant concentration $[R]$ versus time $t$, the **instantaneous rate** at a specific time $t_0$ is given by:
   a) The area under the curve from $0$ to $t_0$
   b) The ratio $[R]_0 / t_0$
   c) The negative of the slope of the tangent line drawn at $t_0$
   d) The positive slope of the chord joining $(0, [R]_0)$ and $(t_0, [R])$

3. **[Conceptual]** Why is a minus sign placed in front of $\dfrac{\Delta[R]}{\Delta t}$ when defining the rate of a reaction in terms of reactant $R$?
   a) Because $[R]$ decreases with time, making $\Delta[R]$ negative, and reaction rate must always be positive
   b) Because reactants always absorb heat during a reaction
   c) Because reactant concentrations are always negative in moles per litre
   d) Because the reaction proceeds backwards spontaneously

4. **[Conceptual]** For the reaction $2A \to 3B$, if the rate of disappearance of $A$ is $0.40\text{ mol L}^{-1}\text{ s}^{-1}$, the rate of appearance of $B$ is:
   a) $0.20\text{ mol L}^{-1}\text{ s}^{-1}$
   b) $0.27\text{ mol L}^{-1}\text{ s}^{-1}$
   c) $0.40\text{ mol L}^{-1}\text{ s}^{-1}$
   d) $0.60\text{ mol L}^{-1}\text{ s}^{-1}$

5. **[Conceptual]** In the Haber synthesis $\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$, if hydrogen disappears at $0.60\text{ mol L}^{-1}\text{ min}^{-1}$, the overall rate of the reaction is:
   a) $0.20\text{ mol L}^{-1}\text{ min}^{-1}$
   b) $0.30\text{ mol L}^{-1}\text{ min}^{-1}$
   c) $0.60\text{ mol L}^{-1}\text{ min}^{-1}$
   d) $1.80\text{ mol L}^{-1}\text{ min}^{-1}$

6. **[Conceptual]** Powdered calcium carbonate ($\text{CaCO}_3$) reacts much faster with dilute $\text{HCl}$ than a single marble lump of the same mass because:
   a) Powdered $\text{CaCO}_3$ has a higher molar mass
   b) Powdering dramatically increases the exposed surface area available for collisions
   c) Powdering lowers the temperature of the acid solution
   d) Powdering changes the chemical formula of $\text{CaCO}_3$

7. **[Conceptual]** Which factor changes the numerical value of the **rate constant ($k$)** itself for a given reaction (without changing reactants)?
   a) Doubling the concentration of reactants
   b) Doubling the volume of the flask containing the same concentration
   c) Changing the temperature of the system
   d) Recording the rate at a later time $t$

8. **[Conceptual]** For $2\text{NO}(g) + \text{O}_2(g) \to 2\text{NO}_2(g)$, the correct stoichiometric expression for the overall rate of reaction is:
   a) $-2\dfrac{\mathrm{d}[\text{NO}]}{\mathrm{d}t} = -\dfrac{\mathrm{d}[\text{O}_2]}{\mathrm{d}t} = +2\dfrac{\mathrm{d}[\text{NO}_2]}{\mathrm{d}t}$
   b) $+\dfrac{1}{2}\dfrac{\mathrm{d}[\text{NO}]}{\mathrm{d}t} = +\dfrac{\mathrm{d}[\text{O}_2]}{\mathrm{d}t} = -\dfrac{1}{2}\dfrac{\mathrm{d}[\text{NO}_2]}{\mathrm{d}t}$
   c) $-\dfrac{\mathrm{d}[\text{NO}]}{\mathrm{d}t} = -\dfrac{\mathrm{d}[\text{O}_2]}{\mathrm{d}t} = +\dfrac{\mathrm{d}[\text{NO}_2]}{\mathrm{d}t}$
   d) $-\dfrac{1}{2}\dfrac{\mathrm{d}[\text{NO}]}{\mathrm{d}t} = -\dfrac{\mathrm{d}[\text{O}_2]}{\mathrm{d}t} = +\dfrac{1}{2}\dfrac{\mathrm{d}[\text{NO}_2]}{\mathrm{d}t}$

9. **[Conceptual]** Which of the following reactions is practically **instantaneous** at room temperature?
   a) Rusting of an iron nail in moist air
   b) $\text{AgNO}_3(aq) + \text{NaCl}(aq) \to \text{AgCl}(s) + \text{NaNO}_3(aq)$
   c) Conversion of diamond to graphite
   d) Acid-catalyzed hydrolysis of cane sugar

10. **[Conceptual]** For a gas-phase reaction at constant temperature, compressing the vessel to half its volume doubles the total pressure. By what factor does the molar concentration of each gaseous reactant change?
    a) Becomes half ($0.5\times$)
    b) Remains unchanged ($1\times$)
    c) Doubles ($2\times$)
    d) Quadruples ($4\times$)

11. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Observe the following reactions at $T(\text{K})$:
    I. $A \to \text{products}$ (first order)
    II. $5\text{Br}^-(aq) + \text{BrO}_3^-(aq) + 6\text{H}^+(aq) \to 3\text{Br}_2(aq) + 3\text{H}_2\text{O}(l)$
    Both reactions start at 10:00 am. At 10:10 am, their rates of reaction are equal, $-\dfrac{\Delta[\text{Br}^-]}{\Delta t} = 2 \times 10^{-4}\text{ mol L}^{-1}\text{ min}^{-1}$, and $[A] = 10^{-2}\text{ mol L}^{-1}$. What is the first-order rate constant (in $\text{min}^{-1}$) of reaction I?
    a) $10^{-2}$
    b) $10^{-3}$
    c) $2 \times 10^{-3}$
    d) $4 \times 10^{-3}$

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** For a dissociation reaction $A \to nB$, the concentration vs time plot shows that during the initial $10\text{ min}$, $[A]$ decreases from $0.05\text{ M}$ to $0.04\text{ M}$ while $[B]$ rises from $0\text{ M}$ to $0.03\text{ M}$. Based on this data, the value of $n$ is:
    a) $3$
    b) $2$
    c) $4$
    d) $5$

13. **[JEE Main 2024 Jan — 30 Jan Shift 2]** $\text{NO}_2$ is produced by decomposition of $\text{N}_2\text{O}_5$ in $\text{CCl}_4$ via $2\text{N}_2\text{O}_5(g) \to 4\text{NO}_2(g) + \text{O}_2(g)$. The initial concentration of $\text{N}_2\text{O}_5$ is $3\text{ mol L}^{-1}$ and falls to $2.75\text{ mol L}^{-1}$ after $30\text{ minutes}$. If the rate of formation of $\text{NO}_2$ is $x \times 10^{-3}\text{ mol L}^{-1}\text{ min}^{-1}$, the nearest-integer value of $x$ is:
    a) $4$
    b) $8$
    c) $17$
    d) $33$

14. **[JEE Main 2021 Aug — 27 Aug Shift 1]** In a breath analyser, ethanol reacts via $2\text{K}_2\text{Cr}_2\text{O}_7 + 8\text{H}_2\text{SO}_4 + 3\text{C}_2\text{H}_6\text{O} \to 2\text{Cr}_2(\text{SO}_4)_3 + 3\text{C}_2\text{H}_4\text{O}_2 + 2\text{K}_2\text{SO}_4 + 11\text{H}_2\text{O}$. If the rate of appearance of $\text{Cr}_2(\text{SO}_4)_3$ is $2.67\text{ mol min}^{-1}$ at a particular instant, the rate of disappearance of $\text{C}_2\text{H}_6\text{O}$ at the same instant (nearest integer) is:
    a) $2\text{ mol min}^{-1}$
    b) $4\text{ mol min}^{-1}$
    c) $6\text{ mol min}^{-1}$
    d) $8\text{ mol min}^{-1}$

15. **[JEE Main 2021 Jul — 25 Jul Shift 2]** For a chemical reaction $A \to B$, the concentration of $B$ increases by $0.2\text{ mol L}^{-1}$ in $30\text{ min}$. The average rate of the reaction written as $x \times 10^{-1}\text{ mol L}^{-1}\text{ h}^{-1}$ has $x$ equal to:
    a) $4$
    b) $2$
    c) $6$
    d) $8$

### Answer Key
1. b
2. c
3. a
4. d
5. a
6. b
7. c
8. d
9. b
10. c
11. d
12. a
13. c
14. b
15. a

### Step-by-Step Solutions
1. **b:** Rate = change in concentration ($\text{mol L}^{-1}$) divided by time ($\text{s}$), giving $\text{mol L}^{-1}\text{ s}^{-1}$.
2. **c:** Shrinking the time gap $\Delta t \to 0$ turns the secant line into the tangent line at $t_0$. Because $[R]$ falls, its slope is negative, so $r_{\text{inst}} = -\mathrm{d}[R]/\mathrm{d}t$.
3. **a:** As a reactant is consumed, $[R]_{\text{final}} < [R]_{\text{initial}}$, so $\Delta[R] < 0$. The leading minus sign converts this into a positive rate value.
4. **d:** By the coefficient ratio shortcut, $\text{Rate}(B) = \text{Rate}(A) \times \frac{3}{2} = 0.40 \times 1.5 = 0.60\text{ mol L}^{-1}\text{ s}^{-1}$.
5. **a:** Overall rate $r = -\frac{1}{3}\frac{\Delta[\text{H}_2]}{\Delta t} = \frac{0.60}{3} = 0.20\text{ mol L}^{-1}\text{ min}^{-1}$.
6. **b:** Breaking a solid into fine powder increases the exposed surface area per gram, enabling far more acid-solid collisions per second.
7. **c:** The rate constant $k$ depends only on temperature (and presence of a catalyst), **not** on concentration, volume, or elapsed time.
8. **d:** Divide each species' rate by its coefficient in $2\text{NO} + \text{O}_2 \to 2\text{NO}_2$, using minus for reactants and plus for products: $-\frac{1}{2}\frac{\mathrm{d}[\text{NO}]}{\mathrm{d}t} = -\frac{\mathrm{d}[\text{O}_2]}{\mathrm{d}t} = +\frac{1}{2}\frac{\mathrm{d}[\text{NO}_2]}{\mathrm{d}t}$.
9. **b:** Precipitation between dissolved $\text{Ag}^+$ and $\text{Cl}^-$ ions requires no breaking of strong covalent bonds and finishes in a fraction of a second.
10. **c:** From $c = n/V = P/(RT)$, halving $V$ (doubling $P$) at constant $T$ and $n$ doubles the molar concentration $c$ ($2\times$).
11. **d:** For reaction II, $r_{\text{II}} = -\frac{1}{5}\frac{\Delta[\text{Br}^-]}{\Delta t} = \frac{2 \times 10^{-4}}{5} = 4 \times 10^{-5}\text{ mol L}^{-1}\text{ min}^{-1}$. Since $r_{\text{I}} = r_{\text{II}}$ and reaction I is first order ($r_{\text{I}} = k[A]$), $k = \dfrac{4 \times 10^{-5}}{10^{-2}} = 4 \times 10^{-3}\text{ min}^{-1}$.
12. **a:** For $A \to nB$, $-\frac{\Delta[A]}{\Delta t} = \frac{1}{n}\frac{\Delta[B]}{\Delta t} \implies n = \frac{\Delta[B]}{-\Delta[A]} = \frac{0.03 - 0}{0.05 - 0.04} = \frac{0.03}{0.01} = 3$.
13. **c:** $-\frac{\Delta[\text{N}_2\text{O}_5]}{\Delta t} = \frac{3 - 2.75}{30} = \frac{0.25}{30}\text{ mol L}^{-1}\text{ min}^{-1}$. Using the coefficient ratio $4/2 = 2$, rate of formation of $\text{NO}_2 = 2 \times \frac{0.25}{30} = \frac{0.5}{30} = 0.01667 = 16.67 \times 10^{-3}\text{ mol L}^{-1}\text{ min}^{-1}$. Nearest integer $x = 17$.
14. **b:** Ratio of coefficients $\text{C}_2\text{H}_6\text{O} : \text{Cr}_2(\text{SO}_4)_3 = 3 : 2$. Thus rate of disappearance of $\text{C}_2\text{H}_6\text{O} = 2.67 \times \frac{3}{2} = 4.005 \approx 4\text{ mol min}^{-1}$.
15. **a:** Convert $30\text{ min} = 0.5\text{ h}$. Average rate $r = +\frac{\Delta[B]}{\Delta t} = \frac{0.2}{0.5} = 0.4 = 4 \times 10^{-1}\text{ mol L}^{-1}\text{ h}^{-1}$, so $x = 4$.

---

## Topic 8.2: Rate Law, Order vs Molecularity, Elementary/Complex Reactions & Units of Rate Constant ($k$)

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine baking $10$ cakes using a recipe that says: "$1\text{ bag flour} + 2\text{ eggs} + 1\text{ oven} \to 1\text{ cake}$."
If someone asks, *"If you double the flour, do cakes finish twice as fast?"*—not necessarily! What if baking in the oven is the slow bottleneck while mixing flour takes only $30\text{ seconds}$? Then doubling the flour does almost nothing to speed up the bakery! Only by **running actual timing experiments** (doubling one ingredient while keeping others fixed) can you discover which ingredients actually control the bakery's speed.

Chemistry works the **exact same way**:
- A **balanced chemical equation** only shows the *overall recipe* (start and end).
- A **rate law** shows the *real experimental speed formula*—which reactant concentrations actually push the speedometer, and with what power!

#### Step-by-Step Concept Mechanism
1. **The Rate Law (Rate Equation) and Rate Constant ($k$):**
   For a general balanced reaction $aA + bB \to cC + dD$, experiments show that rate is proportional to powers of the reactant concentrations:
   $$\text{Rate} = k[A]^x[B]^y$$
   - **$k$** is the **rate constant** (also called **specific reaction rate** because when $[A] = 1\text{ M}$ and $[B] = 1\text{ M}$, then $\text{Rate} = k$!). Think of $k$ as the intrinsic speed rating of the reaction at a fixed temperature.
   - **$x$** is the **order with respect to $A$**, and **$y$** is the **order with respect to $B$**.
   - **Critical rule:** The exponents **$x$ and $y$ are found ONLY by experiment**. They may or may not equal the balancing coefficients $a$ and $b$!
   - **Example proving coefficients lie:** For $2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$, the coefficient of $\text{N}_2\text{O}_5$ is $2$, yet experiments prove $\text{Rate} = k[\text{N}_2\text{O}_5]^1$ (order $= 1$, NOT $2$!).

2. **Order of a Reaction:**
   - **Definition:** The sum of the exponents (powers) of all concentration terms in the experimental rate law:
     $$\text{Overall order } (n) = x + y$$
   - Order can be **positive whole numbers** ($1, 2, 3$), **zero** ($0$, meaning concentration has no effect on rate!), **fractional** ($0.5, 1.5$), or even **negative** (rarely, when a species slows down a step, like $\text{O}_2$ slowing down $\text{O}_3$ decomposition in a complex path).
   - **Classification by order:**
     - $n = 0$: Zero-order ($\text{Rate} = k$)
     - $n = 1$: First-order ($\text{Rate} = k[A]^1$)
     - $n = 2$: Second-order ($\text{Rate} = k[A]^2$ or $k[A][B]$)
     - $n = 1.5$: Fractional-order (e.g., $\text{CH}_3\text{CHO} \to \text{CH}_4 + \text{CO}$ has $\text{Rate} = k[\text{CH}_3\text{CHO}]^{3/2}$)

3. **How to Find $x$ and $y$ — The Initial Rates Method:**
   Lab chemists run 3–4 quick experiments changing only **one** reactant concentration at a time and recording the initial rate $r_0$:
   - Hold $[B]$ constant and change $[A]$ by factor $f$. If rate changes by factor $f^x$, solve $f^x = r_2 / r_1$!
     - Double $[A]$, rate **unchanged** ($1\times$) $\implies 2^x = 1 \implies x = 0$.
     - Double $[A]$, rate **doubles** ($2\times$) $\implies 2^x = 2 \implies x = 1$.
     - Double $[A]$, rate **quadruples** ($4\times$) $\implies 2^x = 4 \implies x = 2$.
     - Double $[A]$, rate jumps **$8\times$** $\implies 2^x = 8 \implies x = 3$.
     - Double $[A]$, rate jumps **$\sqrt{2}\times$** $\implies 2^x = 2^{1/2} \implies x = 1/2$.
   - Repeat holding $[A]$ constant to find $y$. Then plug any one experiment's numbers back into $r = k[A]^x[B]^y$ to compute $k$!

4. **Units of Rate Constant ($k$) — Never Memorize Blindly!**
   Rearrange $\text{Rate} = k[\text{conc}]^n$:
   $$k = \frac{\text{Rate}}{[\text{conc}]^n} = \frac{\text{mol L}^{-1}\text{ s}^{-1}}{(\text{mol L}^{-1})^n} = (\text{mol L}^{-1})^{1-n}\text{ s}^{-1} = \text{mol}^{1-n}\text{ L}^{n-1}\text{ s}^{-1}$$
   Check the famous cases (memorize zero, first, and second order—they show up everywhere!):
   - **Zero order ($n = 0$):** $\text{mol L}^{-1}\text{ s}^{-1}$ (identical to unit of rate!).
   - **First order ($n = 1$):** $\text{s}^{-1}$ (or $\text{min}^{-1}, \text{h}^{-1}$ — *concentration vanishes completely!*).
   - **Second order ($n = 2$):** $\text{mol}^{-1}\text{ L s}^{-1}$ (or $\text{L mol}^{-1}\text{ s}^{-1}$, $\text{M}^{-1}\text{ s}^{-1}$).
   - **Third order ($n = 3$):** $\text{mol}^{-2}\text{ L}^2\text{ s}^{-1}$.
   - **Half order ($n = 1/2$):** $\text{mol}^{1/2}\text{ L}^{-1/2}\text{ s}^{-1}$.
   - **For gaseous reactions in pressure units:** replace $\text{mol L}^{-1}$ with $\text{atm}$ (or $\text{bar}$), giving $\text{atm}^{1-n}\text{ s}^{-1}$ (still $\text{s}^{-1}$ for first order!).

5. **Elementary vs. Complex Reactions & Molecularity:**
   - **Elementary reaction:** Occurs in **one single collision step** with no hidden detour. Example: $\text{NH}_4\text{NO}_2 \to \text{N}_2 + 2\text{H}_2\text{O}$ (unimolecular) or $2\text{HI}(g) \to \text{H}_2(g) + \text{I}_2(g)$ (bimolecular).
     - **Molecularity** is the exact count of reacting particles colliding *simultaneously* in that single elementary step:
       - $1$ particle $\to$ **Unimolecular**
       - $2$ particles $\to$ **Bimolecular**
       - $3$ particles $\to$ **Termolecular** (already rare!)
     - For an **elementary** reaction, the rate law **does** follow its balanced equation directly, so **order = molecularity**!
     - Why is molecularity **never $> 3$**? Trying to make $4$ or $5$ separate moving molecules smash into the exact same point in space at the exact same instant with the right energy and angle is like throwing $4$ darts blindfolded across a room and hoping all $4$ collide in mid-air—the probability is practically zero!
   - **Complex (multi-step) reaction:** Looks like one equation on paper, but actually happens through a sequence of **two or more elementary steps** producing short-lived **intermediates** (species created in one step and eaten up in a later step, so they never show up in the overall balanced equation).
     - **Rate-Determining Step (RDS):** Just like cars on a single-lane highway can only move as fast as the slowest truck in front, the **slowest elementary step** controls the speed of the whole multi-step reaction!
     - **How to derive the rate law of a complex reaction (2 standard JEE patterns):**
       - *Pattern A (Fast Equilibrium before Slow Step):* Write $r = k_{\text{slow}}[\text{reactants of slow step}]$. If an intermediate appears, solve for it using the equilibrium constant $K_{\text{eq}}$ of the fast reversible step before it and substitute! Example:
         $$2\text{NO} + \text{Br}_2 \longrightarrow 2\text{NOBr}$$
         Step 1 (fast, eq): $\text{NO} + \text{Br}_2 \rightleftharpoons \text{NOBr}_2$ gives $K_{\text{eq}} = \dfrac{[\text{NOBr}_2]}{[\text{NO}][\text{Br}_2]} \implies [\text{NOBr}_2] = K_{\text{eq}}[\text{NO}][\text{Br}_2]$.
         Step 2 (slow, RDS): $\text{NOBr}_2 + \text{NO} \to 2\text{NOBr}$ gives $r = k_2[\text{NOBr}_2][\text{NO}] = k_2 K_{\text{eq}}[\text{NO}]^2[\text{Br}_2] = k'[\text{NO}]^2[\text{Br}_2]$ (order $= 3$).
       - *Pattern B (Steady-State Approximation — used in JEE Main 2024!):* For a reactive intermediate $B$ in $A \xrightarrow{k_1} B \xrightarrow{k_2} C$, assume $B$ is consumed as fast as it forms ($\dfrac{\mathrm{d}[B]}{\mathrm{d}t} = 0$):
         $$k_1[A] - k_2[B] = 0 \implies [B] = \frac{k_1}{k_2}[A]$$

6. **Order vs. Molecularity — Every Key Contrast:**
   - **Definition:** Order is the sum of powers in the experimental rate law; molecularity is the count of particles colliding in a single elementary step.
   - **Origin:** Order is strictly **experimental**; molecularity is **theoretical** (read off an elementary step).
   - **Allowed values:** Order can be $0$, integer, fraction, or even negative; molecularity is **only a positive whole number** ($1, 2$, or rarely $3$ — never $0$, never negative, never fractional, never $\infty$).
   - **Applies to:** Order applies to both elementary and complex (overall) reactions; molecularity applies **only** to an elementary step (overall molecularity of a complex reaction is *meaningless*!).
   - **Condition dependence:** Order can change if temperature/pressure/conditions change; molecularity of an elementary step is fixed.
   - **Match rule:** Order equals molecularity **only** for a single-step elementary reaction (or a pseudo-order exception breaks this when one reactant is in huge excess).

#### Formulas, Reactions, Symbols & Conditions
- **Rate law:** $r = k[A]^x[B]^y$ (overall order $n = x + y$; $x, y$ determined experimentally).
- **Specific reaction rate:** $k = r$ when $[A] = [B] = 1\text{ mol L}^{-1}$.
- **Volume-scaling rule for gaseous elementary reaction** (moles fixed, volume multiplied by $\alpha$, so concentrations divide by $\alpha$):
  $$\frac{r_{\text{new}}}{r_{\text{old}}} = \left(\frac{1}{\alpha}\right)^n$$
  - E.g., if vessel volume shrinks to $1/3$ ($\alpha = 1/3$), every gas concentration triples ($3\times$), so rate scales by $3^n$!
- **Universal unit of $k$ (molarity basis):**
  $$\text{Unit of } k = \text{mol}^{1-n}\text{ L}^{n-1}\text{ s}^{-1}$$
  - $n = 0 \to \text{mol L}^{-1}\text{ s}^{-1}$
  - $n = 1 \to \text{s}^{-1}$
  - $n = 2 \to \text{mol}^{-1}\text{ L s}^{-1}$
  - $n = 3 \to \text{mol}^{-2}\text{ L}^2\text{ s}^{-1}$
- **Universal unit of $k$ (pressure basis):**
  $$\text{Unit of } k = \text{atm}^{1-n}\text{ s}^{-1}$$
- **Fast pre-equilibrium + slow step:** Solve $K_{\text{eq}} = \dfrac{k_1}{k_{-1}}$ for the intermediate concentration, substitute into $r_{\text{slow}}$.
- **Steady-state condition for intermediate $B$:** $\dfrac{\mathrm{d}[B]}{\mathrm{d}t} = \text{rate of formation} - \text{rate of consumption} = 0$.

#### Common Mistakes & Traps
- **Reading exponents from stoichiometry automatically:** For $2\text{NO}_2 + \text{F}_2 \to 2\text{NO}_2\text{F}$, assuming $r = k[\text{NO}_2]^2[\text{F}_2]$ is WRONG unless the question explicitly calls it **elementary / single-step**. (Experimentally, it is $r = k[\text{NO}_2][\text{F}_2]$!)
- **Saying molecularity can be zero or fractional:** Never! Zero particles cannot collide, and half a molecule cannot collide. Only **order** can be zero, fractional, or negative.
- **Forgetting to eliminate intermediates:** Leaving $[\text{NOBr}_2]$ or $[\text{A}]$ (atomic radical) inside the final rate law is invalid—always replace intermediates using $K_{\text{eq}}$ of the fast reversible step!
- **Mixing up volume scaling with amount of solution:** Pouring $100\text{ mL}$ of $10\text{ M}$ into a $200\text{ mL}$ beaker does *not* change concentration (still $10\text{ M}$!). Only adding **solvent** (dilution) or squeezing a **gas** changes concentration.
- **Misreading power signs in units of $k$:** Remember `mol^(1-n) L^(n-1) s^-1` — notice the exponents of `mol` and `L` are **always exact opposites**! For $n = 2$: `mol^-1 L^+1 s^-1`. (Never `mol^-1 L^-1 s^-1`!)

#### JEE Main Speed Shortcuts
- **Instant Order from Unit of $k$:** Look solely at the **power of $\text{L}$** in the unit of $k$ and **add $1$**!
  - $\text{L}^{-1} \implies n = -1 + 1 = 0$ (zero order)
  - No $\text{L}$ ($\text{L}^0$, just $\text{s}^{-1}$) $\implies n = 0 + 1 = 1$ (first order)
  - $\text{L}^{+1} \implies n = 1 + 1 = 2$ (second order)
  - $\text{L}^{+2} \implies n = 2 + 1 = 3$ (third order)
  Works even for fractions: $\text{L}^{+1/2} \implies n = 1.5$!
- **Gas Vessel Squeeze Shortcut:** Volume becomes $1/f$ of original $\implies$ concentration becomes $f$ times $\implies$ rate multiplies by **$f^n$**. (Check: $f = 3, n = 2 \implies 3^2 = 9\times$; $f = 3, n = 3 \implies 3^3 = 27\times$!)
- **Fast Pre-Equilibrium Exponent Rule:** If $\text{A}_2 \rightleftharpoons 2\text{A}$ (fast), then $[\text{A}] \propto [\text{A}_2]^{1/2}$ immediately—saves 30 seconds in half-order mechanism MCQs!
- **Ratio Test for Initial Rates:** Pick two rows where only one concentration changes; write $(c_2/c_1)^x = r_2/r_1$ mentally without solving for $k$.

#### Diagrams

<svg viewBox="0 0 680 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrK82" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748B"/>
    </marker>
    <marker id="arrK82b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">Elementary (1-Step) vs Complex (Multi-Step) Reaction &amp; Rate-Determining Step</text>
  <!-- Left: Elementary -->
  <rect x="20" y="34" width="245" height="218" rx="10" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="142" y="53" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">Elementary Reaction (1 Step)</text>
  <line x1="45" y1="205" x2="245" y2="205" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK82)"/>
  <line x1="45" y1="205" x2="45" y2="70" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK82)"/>
  <text x="36" y="135" text-anchor="middle" font-size="10" fill="currentColor" transform="rotate(-90 36 135)">Energy</text>
  <path d="M55,165 Q142,60 232,185" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <circle cx="142" cy="112" r="4" fill="#DC2626"/>
  <text x="142" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">1 Transition State</text>
  <text x="68" y="157" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">R</text>
  <text x="220" y="177" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">P</text>
  <text x="142" y="226" text-anchor="middle" font-size="10" fill="#0F9D58" font-weight="700">No Intermediate formed</text>
  <text x="142" y="241" text-anchor="middle" font-size="10" fill="currentColor">Order = Molecularity</text>

  <!-- Right: Complex 2-step -->
  <rect x="285" y="34" width="375" height="218" rx="10" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="472" y="53" text-anchor="middle" font-size="12" font-weight="700" fill="#DC2626">Complex Reaction (2 Steps: Slow RDS + Fast Step)</text>
  <line x1="315" y1="205" x2="640" y2="205" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK82)"/>
  <line x1="315" y1="205" x2="315" y2="70" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK82)"/>
  <text x="306" y="135" text-anchor="middle" font-size="10" fill="currentColor" transform="rotate(-90 306 135)">Energy</text>
  <path d="M325,172 Q408,42 465,146 Q510,180 545,112 Q575,86 625,190" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <!-- Peak 1 -->
  <circle cx="408" cy="100" r="4" fill="#DC2626"/>
  <text x="408" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">TS₁ (Highest!)</text>
  <!-- Ea1 double arrow -->
  <line x1="382" y1="172" x2="382" y2="104" stroke="#B8860B" stroke-width="1.5" marker-end="url(#arrK82b)"/>
  <text x="366" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B8860B">Eₐ₁</text>
  <!-- Intermediate valley -->
  <circle cx="497" cy="156" r="4.5" fill="#7C3AED"/>
  <text x="497" y="177" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7C3AED">Intermediate (I)</text>
  <!-- Peak 2 -->
  <circle cx="566" cy="99" r="4" fill="#0F9D58"/>
  <text x="580" y="86" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F9D58">TS₂ (small Eₐ₂)</text>
  <text x="336" y="164" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">A</text>
  <text x="615" y="180" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">P</text>
  <!-- Bottom callouts -->
  <text x="405" y="224" text-anchor="middle" font-size="9.8" font-weight="700" fill="#DC2626">Step 1: SLOW (RDS)</text>
  <text x="405" y="238" text-anchor="middle" font-size="9.3" fill="currentColor">Controls overall rate</text>
  <text x="568" y="224" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0F9D58">Step 2: FAST</text>
  <text x="568" y="238" text-anchor="middle" font-size="9.3" fill="currentColor">No bottleneck</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Reading Order From Unit of $k$)
Identify the order of each reaction from the given unit of its rate constant $k$:
(i) $k = 2.3 \times 10^{-5}\text{ L mol}^{-1}\text{ s}^{-1}$
(ii) $k = 3 \times 10^{-4}\text{ s}^{-1}$
(iii) $k = 1.5 \times 10^{-3}\text{ mol L}^{-1}\text{ s}^{-1}$
(iv) $k = 4.2 \times 10^{-2}\text{ atm}^{-1/2}\text{ s}^{-1}$
**Solution:**
- Recall $\text{unit of } k = \text{mol}^{1-n}\text{ L}^{n-1}\text{ s}^{-1}$ (or $\text{atm}^{1-n}\text{ s}^{-1}$). Shortcut: $\text{order } n = (\text{power of L}) + 1$.
- (i) Power of $\text{L}$ is $+1 \implies n = 1 + 1 = \mathbf{2}$ (second order).
- (ii) No $\text{L}$ (power $0$) $\implies n = 0 + 1 = \mathbf{1}$ (first order).
- (iii) Power of $\text{L}$ is $-1 \implies n = -1 + 1 = \mathbf{0}$ (zero order).
- (iv) Power of $\text{atm}$ is $1 - n = -1/2 \implies n = \mathbf{3/2 = 1.5}$ (order $1.5$).

#### Example 2 (Absolute Beginner Foundation — Concentration Multiplier Effect)
A reaction obeys the rate law $\text{Rate} = k[A]^2[B]^1$. Find the factor by which the rate changes if: (i) $[A]$ is doubled keeping $[B]$ fixed, (ii) $[B]$ is tripled keeping $[A]$ fixed, and (iii) both $[A]$ and $[B]$ are doubled.
**Solution:**
- (i) $r_{\text{new}}/r_{\text{old}} = (2)^2(1)^1 = \mathbf{4\times}$ (quadruples).
- (ii) $r_{\text{new}}/r_{\text{old}} = (1)^2(3)^1 = \mathbf{3\times}$ (triples).
- (iii) $r_{\text{new}}/r_{\text{old}} = (2)^2(2)^1 = 4 \times 2 = \mathbf{8\times}$ (becomes $8$ times faster).

#### Example 3 (Application — Initial Rates Method to Determine Rate Law & $k$)
For $2\text{NO}(g) + \text{Cl}_2(g) \to 2\text{NOCl}(g)$ at $-10^\circ\text{C}$, the following initial-rate data were measured:
- Run 1: $[\text{NO}]_0 = 0.10\text{ M}$, $[\text{Cl}_2]_0 = 0.10\text{ M}$, $r_0 = 0.18\text{ M min}^{-1}$
- Run 2: $[\text{NO}]_0 = 0.10\text{ M}$, $[\text{Cl}_2]_0 = 0.20\text{ M}$, $r_0 = 0.36\text{ M min}^{-1}$
- Run 3: $[\text{NO}]_0 = 0.20\text{ M}$, $[\text{Cl}_2]_0 = 0.20\text{ M}$, $r_0 = 1.44\text{ M min}^{-1}$
Find the rate law, overall order, and rate constant $k$ (with units).
**Solution:**
- Let $r = k[\text{NO}]^m[\text{Cl}_2]^n$.
- Comparing Run 2 to Run 1 ($[\text{NO}]$ fixed at $0.10\text{ M}$):
  $$\frac{0.36}{0.18} = \left(\frac{0.20}{0.10}\right)^n \implies 2 = 2^n \implies n = 1$$
- Comparing Run 3 to Run 2 ($[\text{Cl}_2]$ fixed at $0.20\text{ M}$):
  $$\frac{1.44}{0.36} = \left(\frac{0.20}{0.10}\right)^m \implies 4 = 2^m \implies m = 2$$
- **Rate law:** $r = k[\text{NO}]^2[\text{Cl}_2]^1$; **overall order** $= 2 + 1 = \mathbf{3}$.
- Plug Run 1 to find $k$:
  $$k = \frac{0.18}{(0.10)^2(0.10)^1} = \frac{0.18}{0.001} = \mathbf{180\text{ L}^2\text{ mol}^{-2}\text{ min}^{-1}}$$

#### Example 4 (Application — Elementary Gas Reaction & Vessel Compression)
The elementary gas-phase reaction $2A(g) + B_2(g) \to 2AB(g)$ takes place in a closed cylinder. If the volume of the cylinder is suddenly reduced to one-third ($1/3$) of its initial value at constant temperature, by what factor does the reaction rate increase?
**Solution:**
- Because the reaction is explicitly **elementary**, the rate law matches its stoichiometry:
  $$r = k[A]^2[B_2]^1 \quad (\text{overall order } n = 2 + 1 = 3)$$
- Shrinking volume to $1/3$ multiplies both $[A]$ and $[B_2]$ by $3$:
  $$r_{\text{new}} = k(3[A])^2(3[B_2]) = 9 \times 3 \times k[A]^2[B_2] = \mathbf{27}\,r_{\text{old}}$$
- The rate increases by a factor of **$27$**.

#### Example 5 (JEE Main Level — Fast Pre-Equilibrium Mechanism & Overall Order)
The reaction $2\text{NO} + \text{Br}_2 \to 2\text{NOBr}$ follows the two-step mechanism:
- Step 1 (fast equilibrium): $\text{NO} + \text{Br}_2 \rightleftharpoons \text{NOBr}_2$ (equilibrium constant $K_{\text{eq}}$)
- Step 2 (slow): $\text{NOBr}_2 + \text{NO} \xrightarrow{k_2} 2\text{NOBr}$
Derive the overall rate law and determine the overall order of the reaction.
**Solution:**
- Write the rate law for the **slow (rate-determining) step**:
  $$r = k_2[\text{NOBr}_2][\text{NO}]$$
- Notice $\text{NOBr}_2$ is an **intermediate** (not present in the final balanced equation), so eliminate it using the fast equilibrium of Step 1:
  $$K_{\text{eq}} = \frac{[\text{NOBr}_2]}{[\text{NO}][\text{Br}_2]} \implies [\text{NOBr}_2] = K_{\text{eq}}[\text{NO}][\text{Br}_2]$$
- Substitute into the rate expression:
  $$r = k_2 K_{\text{eq}}[\text{NO}][\text{Br}_2][\text{NO}] = k'[\text{NO}]^2[\text{Br}_2]$$
  where $k' = k_2 K_{\text{eq}}$ is the observed overall rate constant.
- **Overall order** $= 2 + 1 = \mathbf{3}$.

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** For a general chemical reaction, the exponents ($x, y$) in the rate law $r = k[A]^x[B]^y$ are always determined from:
   a) The stoichiometric coefficients of the balanced equation
   b) Experimental kinetic measurements
   c) The molar masses of reactants $A$ and $B$
   d) The enthalpy change $\Delta H$ of the reaction

2. **[Conceptual]** Which of the following quantities can be zero, fractional, or even negative?
   a) Order of a reaction only
   b) Molecularity of an elementary step only
   c) Both order and molecularity
   d) Neither order nor molecularity

3. **[Conceptual]** An elementary reaction is given by $2A + B \to P$. Its molecularity and order are respectively:
   a) $2$ and $2$
   b) $3$ and $2$
   c) $3$ and $3$
   d) $2$ and $3$

4. **[Conceptual]** Why are reactions with molecularity greater than $3$ extremely rare?
   a) Larger molecules repel each other gravitationally
   b) Activation energy becomes zero for four molecules
   c) The rate constant $k$ turns negative
   d) The probability of four or more molecules colliding simultaneously with proper energy and orientation is negligible

5. **[Conceptual]** The unit of the rate constant ($k$) for a **second-order** reaction in solution is:
   a) $\text{mol L}^{-1}\text{ s}^{-1}$
   b) $\text{mol}^{-1}\text{ L s}^{-1}$
   c) $\text{s}^{-1}$
   d) $\text{mol}^{-2}\text{ L}^2\text{ s}^{-1}$

6. **[Conceptual]** In a kinetic study of $A + B \to C$, doubling $[A]$ quadruples the rate, while doubling $[B]$ produces no change in rate. The rate law is:
   a) $r = k[A][B]$
   b) $r = k[A]^2[B]$
   c) $r = k[A]^2$
   d) $r = k[A][B]^2$

7. **[Conceptual]** If the rate constant of a reaction is $k = 5.2 \times 10^{-3}\text{ min}^{-1}$, the overall order of the reaction is:
   a) $1$
   b) $0$
   c) $2$
   d) $3$

8. **[Conceptual]** In a multi-step (complex) chemical reaction, the **rate-determining step (RDS)** is the:
   a) First step written in the mechanism
   b) Fastest elementary step with the lowest activation energy
   c) Step producing the largest number of moles of gas
   d) Slowest elementary step with the highest activation energy barrier

9. **[Conceptual]** Which species must be **eliminated** before reporting the final rate law of a complex mechanism?
   a) Reactants present in the balanced overall equation
   b) Short-lived reaction intermediates
   c) Catalysts that enter the slow step
   d) The overall rate constant $k$

10. **[Conceptual]** The decomposition $2\text{H}_2\text{O}_2 \xrightarrow{\text{I}^-} 2\text{H}_2\text{O} + \text{O}_2$ follows the experimental rate law $r = k[\text{H}_2\text{O}_2][\text{I}^-]$. This proves that the reaction is:
    a) An elementary bimolecular reaction of $\text{H}_2\text{O}_2$ with itself
    b) A zero-order reaction
    c) A complex (multi-step) reaction in which $\text{I}^-$ participates in the slow step
    d) Independent of temperature

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** For the first-order reaction $A \to \text{product}$, three experiments are performed under identical temperature conditions:
    - Run 1: $100\text{ mL}$ of $10\text{ M}$ solution of $A$
    - Run 2: $200\text{ mL}$ of $10\text{ M}$ solution of $A$
    - Run 3: $100\text{ mL}$ of $10\text{ M}$ solution of $A + 100\text{ mL}$ of $\text{H}_2\text{O}$
    The correct order of initial reaction rates is:
    a) $\text{Run } 1 < \text{Run } 2 < \text{Run } 3$
    b) $\text{Run } 3 < \text{Run } 1 < \text{Run } 2$
    c) $\text{Run } 3 < \text{Run } 1 = \text{Run } 2$
    d) $\text{Run } 1 = \text{Run } 2 = \text{Run } 3$

12. **[JEE Main 2025 Apr]** The rate law for a reaction between $A$ and $B$ is $R = k[A]^n[B]^m$. If $[A]$ is doubled and $[B]$ is halved from their initial values, the ratio of the new rate to the initial rate ($r_2 / r_1$) is:
    a) $2^{(n-m)}$
    b) $(n - m)$
    c) $(m + n)$
    d) $\dfrac{1}{2^{m+n}}$

13. **[JEE Main 2025 Jan]** Consider an elementary reaction $A(g) + B(g) \to C(g) + D(g)$. If the volume of the reaction mixture is suddenly reduced to $\dfrac{1}{3}$ of its initial volume, the reaction rate becomes $x$ times the original rate. The value of $x$ is:
    a) $3$
    b) $1/3$
    c) $9$
    d) $1/9$

14. **[JEE Main 2024 Apr — 08 Apr Shift 2]** For the consecutive reaction $A \xrightarrow{k_1} B \xrightarrow{k_2} C$, if the net rate of formation of intermediate $B$ is set to zero (steady state), then $[B]$ is given by:
    a) $(k_1 + k_2)[A]$
    b) $(k_1 / k_2)[A]$
    c) $(k_1 - k_2)[A]$
    d) $k_1 k_2[A]$

15. **[JEE Main 2021 Jul — 27 Jul Shift 1]** For a reaction of order $n$, the unit of the rate constant $k$ is:
    a) $\text{mol}^{1-n}\text{ L}^{1-n}\text{ s}$
    b) $\text{mol}^{1-n}\text{ L}^{2n}\text{ s}^{-1}$
    c) $\text{mol}^{1-n}\text{ L}^{n-1}\text{ s}^{-1}$
    d) $\text{mol}^{1-n}\text{ L}^{1-n}\text{ s}^{-1}$

### Answer Key
1. b
2. a
3. c
4. d
5. b
6. c
7. a
8. d
9. b
10. c
11. c
12. a
13. c
14. b
15. c

### Step-by-Step Solutions
1. **b:** Rate laws cannot be guessed from balanced equations; $x$ and $y$ are strictly empirical values measured by kinetic experiments.
2. **a:** Molecularity counts colliding particles in a single step, so it must be a positive whole number ($1, 2, 3$). Only **order** can be $0$, fractional, or negative.
3. **c:** Because it is explicitly an elementary step, $2 + 1 = 3$ particles collide simultaneously (molecularity $= 3$), and the rate law is $r = k[A]^2[B]$, giving order $= 3$.
4. **d:** Simultaneous 4-body (or higher) collisions with sufficient energy and correct geometry virtually never happen, so complex reactions split into simpler bimolecular steps instead.
5. **b:** Using $\text{mol}^{1-n}\text{ L}^{n-1}\text{ s}^{-1}$ with $n = 2$ yields $\text{mol}^{-1}\text{ L s}^{-1}$.
6. **c:** $2^x = 4 \implies x = 2$; $2^y = 1 \implies y = 0$. Therefore $r = k[A]^2[B]^0 = k[A]^2$.
7. **a:** Since $\text{min}^{-1}$ has no concentration ($\text{mol}$ or $\text{L}$) unit, $n - 1 = 0 \implies n = 1$ (first order).
8. **d:** Like the narrowest lane in traffic, the slowest elementary step (tallest energy hump) limits the overall reaction speed.
9. **b:** Valid final rate laws contain only measurable species (reactants, catalysts, occasionally products if inhibitory), never transient intermediates.
10. **c:** The balanced stoichiometry ($2\text{H}_2\text{O}_2$) does not match the experimental rate law ($k[\text{H}_2\text{O}_2][\text{I}^-]$), proving it is multi-step and involves $\text{I}^-$ in the slow step.
11. **c:** For first order, $r = k[A]$ depends on **molarity**, not volume. Runs 1 and 2 both have $[A] = 10\text{ M}$, so $r_1 = r_2 = 10k$. Run 3 dilutes $100\text{ mL}$ to $200\text{ mL}$, halving $[A]$ to $5\text{ M}$, so $r_3 = 5k$. Thus $\text{Run } 3 < \text{Run } 1 = \text{Run } 2$.
12. **a:** $r_2 = k(2[A])^n([B]/2)^m = 2^n \cdot 2^{-m} k[A]^n[B]^m = 2^{(n-m)} r_1$, so $r_2/r_1 = 2^{(n-m)}$.
13. **c:** Elementary reaction $\implies r = k[A][B]$ (order $n = 2$). Reducing volume to $1/3$ triples both $[A]$ and $[B]$, so $x = 3 \times 3 = 9$.
14. **b:** Net rate of change of $B$ is $\dfrac{\mathrm{d}[B]}{\mathrm{d}t} = k_1[A] - k_2[B] = 0 \implies k_1[A] = k_2[B] \implies [B] = \dfrac{k_1}{k_2}[A]$.
15. **c:** $k = \dfrac{\text{mol L}^{-1}\text{ s}^{-1}}{(\text{mol L}^{-1})^n} = \text{mol}^{1-n}\text{ L}^{n-1}\text{ s}^{-1}$.

---
## Topic 8.3: Zero-Order Reactions (Differential/Integral Forms, Graphs & Half-Life)

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine a toll booth with **one cashier** who can process exactly **$2$ cars per minute**, no matter how long the waiting line is!
- When $100$ cars are lined up $\to$ speed is **$2$ cars/min**.
- When $50$ cars are left $\to$ speed is still **$2$ cars/min**.
- When $10$ cars are left $\to$ speed is still **$2$ cars/min**!

Why didn't doubling or halving the queue change the speed? Because the **cashier's fixed capacity**—not the number of waiting cars—is the bottleneck!

That is a **zero-order reaction**! In Chemistry, this happens when:
- A reaction occurs on a **metal catalyst surface** (like $\text{NH}_3$ breaking down on hot platinum, or $\text{HI}$ on gold at high pressure) and the surface is already **100% packed** with molecules—extra gas molecules just queue up outside!
- Or a photochemical reaction (like $\text{H}_2 + \text{Cl}_2 \xrightarrow{h\nu} 2\text{HCl}$ over water) where speed depends strictly on **light brightness**, not reactant concentration.

#### Step-by-Step Concept Mechanism
1. **Differential Form (Speed Law):**
   For $A \to \text{Products}$ of order $n = 0$:
   $$\text{Rate} = -\frac{\mathrm{d}[A]}{\mathrm{d}t} = k[A]^0 = k$$
   *(Remember any positive number raised to the power $0$ equals $1$!)*
   So the rate stays **perfectly constant** from the very first second until the moment $A$ runs completely out!

2. **Integral Form (Connecting $[A]_t$ Directly to Time $t$):**
   *Zero-knowledge calculus note:* "Integrating" simply asks, *"If a bucket starts with $[A]_0$ litres and leaks at a steady speed $k$ litres per second, how much water is left after $t$ seconds?"* You do not even need fancy math—steady drain means **amount left = start minus (speed × time)**!
   - Formally, separating variables and integrating from $t = 0$ ($[A] = [A]_0$) to time $t$ ($[A] = [A]_t$):
     $$\int_{[A]_0}^{[A]_t} \mathrm{d}[A] = -k \int_0^t \mathrm{d}t \implies [A]_t - [A]_0 = -kt$$
     $$\boxed{[A]_t = [A]_0 - kt} \qquad \text{or} \qquad \boxed{k = \frac{[A]_0 - [A]_t}{t}}$$
   - If you define $x = [A]_0 - [A]_t$ as the concentration of product formed (or reactant reacted) at time $t$:
     $$\boxed{x = kt}$$
     Notice how clean that is! Amount formed grows directly in proportion to time ($x \propto t$).

3. **Comparison to a Straight Line ($y = mx + c$):**
   Write $[A]_t = (-k)t + [A]_0$.
   - Plot $[A]_t$ on the vertical $y$-axis and $t$ on the horizontal $x$-axis.
   - You get a **straight line slanting downward**!
   - **Slope ($m$):** $-k$ (so $k = -\text{slope}$).
   - **$y$-intercept ($c$):** $[A]_0$ (starting concentration at $t = 0$).
   - **$x$-intercept:** Where the line hits zero ($[A]_t = 0$) — that is the **completion time ($t_{100\%}$)**!

4. **Half-Life ($t_{1/2}$) & Completion Time ($t_{100\%}$):**
   - **Half-life ($t_{1/2}$):** The exact time required for **half** of the initial reactant to disappear, leaving $[A]_t = [A]_0 / 2$.
     Plug $[A]_t = \dfrac{[A]_0}{2}$ into $[A]_t = [A]_0 - kt$:
     $$\frac{[A]_0}{2} = [A]_0 - k\,t_{1/2} \implies k\,t_{1/2} = \frac{[A]_0}{2} \implies \boxed{t_{1/2} = \frac{[A]_0}{2k}}$$
   - **Big takeaway:** For zero-order reactions, **$t_{1/2}$ is directly proportional to $[A]_0$** ($t_{1/2} \propto [A]_0$). Start with *twice* as much reactant $\to$ takes *twice* as long to lose half!
   - **Completion time ($t_{100\%}$):** Plug $[A]_t = 0$:
     $$0 = [A]_0 - k\,t_{100\%} \implies \boxed{t_{100\%} = \frac{[A]_0}{k} = 2\,t_{1/2}}$$
     A zero-order reaction **genuinely reaches 100% completion** in a finite time equal to **exactly double** its first half-life! (Compare with Topic 8.4: a first-order reaction *never* reaches 100%!)

5. **Successive Half-Lives Shrink by Half Each Time!**
   Watch what happens starting from $[A]_0 = 8\text{ M}$ at steady speed $k = 1\text{ M min}^{-1}$:
   - Step 1 ($8\text{ M} \to 4\text{ M}$, drop of $4\text{ M}$): takes $\dfrac{4}{1} = \mathbf{4\text{ min}}$ ($= t_{1/2}$)
   - Step 2 ($4\text{ M} \to 2\text{ M}$, drop of $2\text{ M}$): takes $\dfrac{2}{1} = \mathbf{2\text{ min}}$ ($= t_{1/2}/2$)
   - Step 3 ($2\text{ M} \to 1\text{ M}$, drop of $1\text{ M}$): takes $\dfrac{1}{1} = \mathbf{1\text{ min}}$ ($= t_{1/2}/4$)
   - Step 4 ($1\text{ M} \to 0.5\text{ M}$, drop of $0.5\text{ M}$): takes $\dfrac{0.5}{1} = \mathbf{0.5\text{ min}}$ ($= t_{1/2}/8$)
   Every successive half-life is **half** of the previous one! (And notice: total time to drop from $8\text{ M} \to 2\text{ M}$, i.e., $75\%$ completion, is $4 + 2 = 6\text{ min} = 1.5\,t_{1/2}$!)

6. **Classic Real-World Zero-Order Examples (NCERT & JEE Favorites):**
   - Decomposition of gaseous ammonia on a hot platinum surface at high pressure: $2\text{NH}_3(g) \xrightarrow[\text{Pt}]{\text{1130 K}} \text{N}_2(g) + 3\text{H}_2(g)$.
   - Thermal decomposition of $\text{HI}$ on a gold ($\text{Au}$) surface at high pressure: $2\text{HI}(g) \xrightarrow{\text{Au}} \text{H}_2(g) + \text{I}_2(g)$.
   - Photochemical combination of $\text{H}_2$ and $\text{Cl}_2$ over water: $\text{H}_2(g) + \text{Cl}_2(g) \xrightarrow{h\nu} 2\text{HCl}(g)$.
   - Many **enzyme-catalyzed** biochemical reactions when the enzyme is fully saturated with substrate.

7. **Key Zero-Order Graphs (Recognize on Sight!):**
   - **$[A]_t$ vs $t$:** Straight line sloping **down**, intercept $= [A]_0$, slope $= -k$, ends at $t = [A]_0/k$.
   - **Product $[P]_t$ (or $x$) vs $t$:** Straight line rising from **origin**, slope $= +k$ (until reactant runs out at $t_{100\%}$, where it turns flat!).
   - **Rate vs $[A]$:** **Horizontal flat line** at height $k$ (slope $= 0$).
   - **$t_{1/2}$ vs $[A]_0$:** Straight line through **origin**, slope $= \dfrac{1}{2k}$.

#### Formulas, Reactions, Symbols & Conditions
- **Differential rate law:** $-\dfrac{\mathrm{d}[A]}{\mathrm{d}t} = k$ (valid only while $[A] > 0$; once $[A] = 0$, rate stops at $0$).
- **Integral form:** $[A]_t = [A]_0 - kt$, equivalently $x = [A]_0 - [A]_t = kt$.
  - Unit of $k$: $\text{mol L}^{-1}\text{ s}^{-1}$ (or $\text{atm s}^{-1}$ for gases).
- **Half-life:** $t_{1/2} = \dfrac{[A]_0}{2k}$ (proportional to $[A]_0$).
- **Lifetime / $100\%$ completion time:** $t_{100\%} = \dfrac{[A]_0}{k} = 2\,t_{1/2}$.
- **Fraction completed shortcut:** Time for fraction $f$ completion is $t_f = \dfrac{f[A]_0}{k}$.
  - $t_{25\%} = 0.5\,t_{1/2}$
  - $t_{50\%} = 1.0\,t_{1/2}$
  - $t_{75\%} = 1.5\,t_{1/2}$
  - $t_{87.5\%} = 1.75\,t_{1/2}$
  - $t_{100\%} = 2.0\,t_{1/2}$
- **Any-to-any interval time:** $t_{1 \to 2} = \dfrac{[A]_1 - [A]_2}{k}$ (independent of the original $[A]_0$!).
- **Gas-phase pressure form ($A(g) \to nB(g)$ at constant $T, V$):**
  Since $P_t = P_0 + (n - 1)kt$ (for $n \ne 1$), $P_A(t) = P_0 - k_P t$.
- **Zero-order stoichiometry watch:** For $aA \to \text{products}$, if rate of reaction is $r = k$, then $-\dfrac{\mathrm{d}[A]}{\mathrm{d}t} = ak \implies [A]_t = [A]_0 - akt$ and $t_{1/2} = \dfrac{[A]_0}{2ak}$. (Check wording carefully!)

#### Common Mistakes & Traps
- **Forgetting the factor of $2$ in $t_{1/2}$ vs slope of $t_{1/2}$ graph:** The slope of $t_{1/2}$ vs $[A]_0$ is $\dfrac{1}{2k}$, **NOT** $\dfrac{1}{k}$! Always solve $k = \dfrac{1}{2 \times \text{slope}}$.
- **Using $t_{75\%} = 2\,t_{50\%}$ for zero order:** That famous $2\times$ rule is for **first order**! For zero order, $t_{75\%} = 1.5\,t_{50\%}$, and **$t_{100\%} = 2\,t_{50\%}$**!
- **Forgetting that $t_{1/2}$ shrinks in later rounds:** Just because $2.0\text{ M} \to 1.0\text{ M}$ took $60\text{ min}$ does **not** mean $0.50\text{ M} \to 0.25\text{ M}$ takes $60\text{ min}$! The drop is $4\times$ smaller ($0.25\text{ M}$ vs $1.0\text{ M}$), so it takes $60/4 = 15\text{ min}$!
- **Forgetting units of $k$:** Since $t_{1/2}$ might be in **minutes** and the question asks for $[A]$ at a time in **seconds**, always match time units before plugging into $[A]_t = [A]_0 - kt$.
- **Treating negative $[A]_t$ literally:** If $[A]_0 - kt$ gives a negative number, the reaction already hit $100\%$ completion earlier — so actual $[A]_t = 0$!

#### JEE Main Speed Shortcuts
- **Constant Drop per Unit Time Test:** Check data pairs! If concentration drops by the **same fixed amount** (e.g., $0.60 \to 0.55 \to 0.50$) in equal time gaps ($0 \to 100 \to 200\text{ s}$), it is **instantly zero order**!
- **Interval Ratio Shortcut:** Because $k$ is constant, the time for *any* drop $\Delta[A]$ is directly proportional to the size of the drop:
  $$\frac{t_{\text{new}}}{t_{\text{old}}} = \frac{\Delta[A]_{\text{new}}}{\Delta[A]_{\text{old}}}$$
  Example: $2.0 \to 1.0$ (drop $1.0$) takes $60\text{ min}$, so $0.50 \to 0.25$ (drop $0.25$) takes $60 \times 0.25 = \mathbf{15\text{ min}}$ in 3 seconds!
- **Slope-to-$k$ Instant Formula:**
  - From $[A]$ vs $t$ plot: $k = |\text{slope}|$.
  - From $t_{1/2}$ vs $[A]_0$ plot: $k = \dfrac{1}{2 \times \text{slope}}$.
- **Successive Half-Life Geometric Series:** $t_{1/2}^{(1)} : t_{1/2}^{(2)} : t_{1/2}^{(3)} = 1 : \frac{1}{2} : \frac{1}{4}$.

#### Diagrams

<svg viewBox="0 0 680 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrK83" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#64748B"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">Three Signature Graphs of a Zero-Order Reaction (n = 0)</text>

  <!-- Panel 1: [A] vs t -->
  <rect x="16" y="34" width="206" height="202" rx="8" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="119" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">[A]ₜ vs Time (t)</text>
  <line x1="48" y1="195" x2="205" y2="195" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK83)"/>
  <line x1="48" y1="195" x2="48" y2="68" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK83)"/>
  <line x1="48" y1="84" x2="180" y2="195" stroke="#DC2626" stroke-width="2.6"/>
  <text x="43" y="88" text-anchor="end" font-size="9.5" font-weight="700" fill="currentColor">[A]₀</text>
  <text x="180" y="209" text-anchor="middle" font-size="9" font-weight="700" fill="#DC2626">[A]₀/k</text>
  <text x="128" y="128" font-size="9.5" font-weight="700" fill="#DC2626">slope = −k</text>
  <text x="126" y="226" text-anchor="middle" font-size="9.8" fill="currentColor">t (ends at t₁₀₀%)</text>

  <!-- Panel 2: Rate vs [A] -->
  <rect x="237" y="34" width="206" height="202" rx="8" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="340" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563EB">Rate vs [A]</text>
  <line x1="269" y1="195" x2="426" y2="195" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK83)"/>
  <line x1="269" y1="195" x2="269" y2="68" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK83)"/>
  <line x1="269" y1="125" x2="410" y2="125" stroke="#2563EB" stroke-width="2.6"/>
  <text x="263" y="128" text-anchor="end" font-size="9.5" font-weight="700" fill="#2563EB">k</text>
  <text x="344" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563EB">Constant Rate!</text>
  <text x="344" y="143" text-anchor="middle" font-size="9" fill="#64748B">slope = 0</text>
  <text x="347" y="226" text-anchor="middle" font-size="9.8" fill="currentColor">[A] (mol L⁻¹)</text>

  <!-- Panel 3: t1/2 vs [A]0 -->
  <rect x="458" y="34" width="206" height="202" rx="8" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="561" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">Half-Life (t₁/₂) vs [A]₀</text>
  <line x1="490" y1="195" x2="647" y2="195" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK83)"/>
  <line x1="490" y1="195" x2="490" y2="68" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK83)"/>
  <line x1="490" y1="195" x2="625" y2="85" stroke="#0F9D58" stroke-width="2.6"/>
  <text x="572" y="150" font-size="9.5" font-weight="700" fill="#0F9D58">slope = 1/(2k)</text>
  <text x="546" y="102" font-size="9" fill="#64748B">t₁/₂ ∝ [A]₀</text>
  <text x="488" y="208" text-anchor="end" font-size="9" fill="currentColor">0</text>
  <text x="568" y="226" text-anchor="middle" font-size="9.8" fill="currentColor">[A]₀ (mol L⁻¹)</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Remaining Concentration & Completion Time)
A zero-order reaction $A \to \text{Products}$ starts with $[A]_0 = 1.2\text{ mol L}^{-1}$ and has rate constant $k = 0.04\text{ mol L}^{-1}\text{ s}^{-1}$. Find (i) $[A]$ after $10\text{ s}$, (ii) $t_{1/2}$, and (iii) $t_{100\%}$.
**Solution:**
- (i) $[A]_{10} = [A]_0 - kt = 1.2 - (0.04)(10) = 1.2 - 0.4 = \mathbf{0.8\text{ mol L}^{-1}}$.
- (ii) $t_{1/2} = \dfrac{[A]_0}{2k} = \dfrac{1.2}{2 \times 0.04} = \dfrac{1.2}{0.08} = \mathbf{15\text{ s}}$.
- (iii) $t_{100\%} = \dfrac{[A]_0}{k} = 2\,t_{1/2} = \mathbf{30\text{ s}}$.

#### Example 2 (Absolute Beginner Foundation — Finding $k$ From Two Measurements)
For a zero-order reaction, reactant concentration drops from $0.80\text{ M}$ to $0.50\text{ M}$ in $25\text{ minutes}$. Find $k$ and how much longer it takes for the reaction to finish completely.
**Solution:**
- Rate constant:
  $$k = \frac{[A]_0 - [A]_t}{t} = \frac{0.80 - 0.50}{25} = \frac{0.30}{25} = \mathbf{0.012\text{ M min}^{-1}}$$
- Remaining concentration to reach $0$ is $0.50\text{ M}$, so additional time needed is:
  $$t_{\text{rem}} = \frac{0.50}{0.012} = \mathbf{41.67\text{ min}}$$

#### Example 3 (Application — Successive Half-Lives Check)
A zero-order reaction starts with $[A]_0 = 4.0\text{ M}$ and finishes $50\%$ in $40\text{ min}$. Calculate the time required to go from (i) $4.0\text{ M} \to 2.0\text{ M}$, (ii) $2.0\text{ M} \to 1.0\text{ M}$, (iii) $1.0\text{ M} \to 0.5\text{ M}$, and (iv) total time for $87.5\%$ completion.
**Solution:**
- $k = \dfrac{[A]_0}{2t_{1/2}} = \dfrac{4.0}{2 \times 40} = 0.05\text{ M min}^{-1}$.
- (i) $4.0 \to 2.0$: $t_1 = \mathbf{40\text{ min}}$ (first half-life).
- (ii) $2.0 \to 1.0$: $t_2 = 40/2 = \mathbf{20\text{ min}}$ (half of previous!).
- (iii) $1.0 \to 0.5$: $t_3 = 20/2 = \mathbf{10\text{ min}}$.
- (iv) $87.5\%$ completed leaves $12.5\%$ ($= 0.5\text{ M}$), so total time $= 40 + 20 + 10 = \mathbf{70\text{ min}}$ ($= 1.75\,t_{1/2}$).

#### Example 4 (Application — Reading Zero-Order Gas Data)
Thermal decomposition of $\text{NH}_3$ on a hot platinum surface follows zero-order kinetics: $2\text{NH}_3(g) \to \text{N}_2(g) + 3\text{H}_2(g)$, with $k = 2.5 \times 10^{-4}\text{ mol L}^{-1}\text{ s}^{-1}$. Find the **rate of production** of $\text{N}_2$ and $\text{H}_2$.
**Solution:**
- Because the reaction is zero order, overall rate $r = k = 2.5 \times 10^{-4}\text{ mol L}^{-1}\text{ s}^{-1}$.
- Stoichiometric relation:
  $$r = -\frac{1}{2}\frac{\mathrm{d}[\text{NH}_3]}{\mathrm{d}t} = +\frac{\mathrm{d}[\text{N}_2]}{\mathrm{d}t} = +\frac{1}{3}\frac{\mathrm{d}[\text{H}_2]}{\mathrm{d}t}$$
- Rate of production of $\text{N}_2 = r = \mathbf{2.5 \times 10^{-4}\text{ mol L}^{-1}\text{ s}^{-1}}$.
- Rate of production of $\text{H}_2 = 3r = \mathbf{7.5 \times 10^{-4}\text{ mol L}^{-1}\text{ s}^{-1}}$.

#### Example 5 (JEE Main Level — Mixed Zero-Order Slope + Concentration Drop)
A zero-order reaction has a plot of $t_{1/2}$ (in $\text{min}$) versus $[A]_0$ (in $\text{mol L}^{-1}$) passing through the origin with slope $50\text{ min L mol}^{-1}$. Starting at $[A]_0 = 3.0\text{ mol L}^{-1}$, what is $[A]$ after $40\text{ min}$, and what is $t_{75\%}$?
**Solution:**
- For zero order, $t_{1/2} = \dfrac{1}{2k}[A]_0$, so $\text{slope} = \dfrac{1}{2k} = 50 \implies k = \dfrac{1}{100} = 0.01\text{ mol L}^{-1}\text{ min}^{-1}$.
- Concentration after $40\text{ min}$:
  $$[A]_{40} = 3.0 - (0.01)(40) = \mathbf{2.60\text{ mol L}^{-1}}$$
- For $75\%$ completion, drop $= 0.75 \times 3.0 = 2.25\text{ mol L}^{-1}$:
  $$t_{75\%} = \frac{2.25}{0.01} = \mathbf{225\text{ min}}$$
  *(Check: $t_{1/2} = 50 \times 3.0 = 150\text{ min}$, and $1.5 \times 150 = 225\text{ min}$!)*

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which differential equation correctly describes a zero-order reaction $A \to P$?
   a) $-\dfrac{\mathrm{d}[A]}{\mathrm{d}t} = k$
   b) $-\dfrac{\mathrm{d}[A]}{\mathrm{d}t} = k[A]$
   c) $-\dfrac{\mathrm{d}[A]}{\mathrm{d}t} = k[A]^2$
   d) $-\dfrac{\mathrm{d}[A]}{\mathrm{d}t} = \dfrac{k}{[A]}$

2. **[Conceptual]** The integrated rate equation for a zero-order reaction $A \to P$ is:
   a) $[A]_t = [A]_0 e^{-kt}$
   b) $[A]_t = [A]_0 - kt$
   c) $\dfrac{1}{[A]_t} = \dfrac{1}{[A]_0} + kt$
   d) $\ln[A]_t = \ln[A]_0 - kt$

3. **[Conceptual]** A zero-order reaction starts with $[A]_0 = 1.0\text{ mol L}^{-1}$ and has $k = 0.05\text{ mol L}^{-1}\text{ s}^{-1}$. The concentration of $A$ remaining after $8\text{ s}$ is:
   a) $0.40\text{ mol L}^{-1}$
   b) $0.50\text{ mol L}^{-1}$
   c) $0.60\text{ mol L}^{-1}$
   d) $0.80\text{ mol L}^{-1}$

4. **[Conceptual]** The time required for **100% completion** of a zero-order reaction $A \to P$ is:
   a) Infinite
   b) $\dfrac{0.693}{k}$
   c) $\dfrac{[A]_0}{2k}$
   d) $\dfrac{[A]_0}{k}$

5. **[Conceptual]** The first half-life of a zero-order reaction (from $[A]_0$ to $[A]_0/2$) is $20\text{ min}$. How long will the **second** half-life (from $[A]_0/2$ to $[A]_0/4$) take?
   a) $10\text{ min}$
   b) $20\text{ min}$
   c) $30\text{ min}$
   d) $40\text{ min}$

6. **[Conceptual]** When $[A]_t$ is plotted on the $y$-axis against time $t$ on the $x$-axis for a zero-order reaction, the slope and $y$-intercept are respectively:
   a) $+k$ and $0$
   b) $-k$ and $[A]_0$
   c) $-\dfrac{k}{2.303}$ and $\log[A]_0$
   d) $\dfrac{1}{2k}$ and $[A]_0$

7. **[Conceptual]** Which plot gives a **horizontal straight line** parallel to the time/concentration axis for a zero-order reaction?
   a) $[A]_t$ vs $t$
   b) $t_{1/2}$ vs $[A]_0$
   c) Rate vs $[A]$
   d) Product $[P]_t$ vs $t$

8. **[Conceptual]** For a zero-order reaction, the ratio $\dfrac{t_{75\%}}{t_{50\%}}$ is equal to:
   a) $2.0$
   b) $3.0$
   c) $1.25$
   d) $1.5$

9. **[Conceptual]** Which of the following is a classic textbook example of a zero-order reaction?
   a) Radioactive decay of $^{14}\text{C}$
   b) Thermal decomposition of $\text{NH}_3$ on a hot platinum surface at high pressure
   c) Acid hydrolysis of an ester in excess water
   d) Decomposition of $\text{N}_2\text{O}_5$ in $\text{CCl}_4$

10. **[Conceptual]** A plot of half-life ($t_{1/2}$) versus initial concentration ($[A]_0$) for a zero-order reaction is:
    a) A straight line passing through the origin with slope $\dfrac{1}{2k}$
    b) A horizontal straight line independent of $[A]_0$
    c) A downward straight line with slope $-k$
    d) A hyperbola decreasing as $[A]_0$ increases

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** For the thermal decomposition of reactant $AB(g)$, a plot of $[AB]$ (in $\text{M}$) versus time (in $\text{s}$) is a straight line passing through $(0\text{ s}, 0.6\text{ M})$, $(100\text{ s}, 0.55\text{ M})$, and $(200\text{ s}, 0.5\text{ M})$. The half-life of the reaction is $x\text{ min}$. What is the value of $x$ (nearest integer)?
    a) $5$
    b) $20$
    c) $10$
    d) $15$

12. **[JEE Main 2025 Apr]** The half-life of a zero-order reaction $A \to \text{product}$ is $1\text{ hour}$ when the initial concentration of $A$ is $2.0\text{ mol L}^{-1}$. The time required to decrease the concentration of $A$ from $0.50\text{ mol L}^{-1}$ to $0.25\text{ mol L}^{-1}$ is:
    a) $0.5\text{ hour}$
    b) $4\text{ hours}$
    c) $15\text{ min}$
    d) $60\text{ min}$

13. **[JEE Main 2025 Apr]** For a reaction $A \to \text{products}$, a plot of $t_{1/2}$ (in $\text{min}$) versus $[A]_0$ (in $\text{mol L}^{-1}$) is a straight line passing through the origin with slope $= 76.92$ (appropriate units). If the reaction starts with $2.5\text{ mol L}^{-1}$ of $A$, the concentration of $A$ at $10\text{ min}$ is $y \times 10^{-3}\text{ mol L}^{-1}$. The nearest-integer value of $y$ is:
    a) $65$
    b) $1731$
    c) $2500$
    d) $2435$

14. **[JEE Main 2024 Apr — 08 Apr Shift 1]** For a reaction $A + B \to C$, the time taken for $A$ to become $1/4$th of its initial concentration is twice the time taken to become $1/2$ of the same. Also, plotting $[B]$ against time gives a straight line with a negative slope and positive intercept on the concentration axis. The overall order of the reaction is:
    a) $1$
    b) $0$
    c) $2$
    d) $3$

15. **[JEE Main 2023 Apr — 10 Apr Shift 2]** How many of the following statements are **incorrect**?
    (A) The successive half-lives of zero-order reactions decrease with time.
    (B) A substance appearing as a reactant in the balanced equation may not affect the rate of reaction.
    (C) Order and molecularity of a chemical reaction can be a fractional number.
    (D) The rate constant units of zero-order and second-order reactions are $\text{mol L}^{-1}\text{ s}^{-1}$ and $\text{mol}^{-1}\text{ L s}^{-1}$ respectively.
    a) $0$
    b) $1$
    c) $2$
    d) $3$

### Answer Key
1. a
2. b
3. c
4. d
5. a
6. b
7. c
8. d
9. b
10. a
11. c
12. c
13. d
14. a
15. b

### Step-by-Step Solutions
1. **a:** For order $n = 0$, $[A]^0 = 1$, so $-\mathrm{d}[A]/\mathrm{d}t = k$.
2. **b:** Integrating $-\mathrm{d}[A]/\mathrm{d}t = k$ from $[A]_0$ at $t=0$ to $[A]_t$ at time $t$ gives $[A]_t = [A]_0 - kt$.
3. **c:** $[A]_8 = 1.0 - (0.05)(8) = 1.0 - 0.40 = 0.60\text{ mol L}^{-1}$.
4. **d:** Setting $[A]_t = 0$ in $[A]_t = [A]_0 - kt$ gives $t_{100\%} = [A]_0 / k$.
5. **a:** For zero order, each successive half-life is half of the previous one because only half as much reactant remains to be consumed at constant speed: $20 / 2 = 10\text{ min}$.
6. **b:** Matching $[A]_t = (-k)t + [A]_0$ with $y = mx + c$ yields slope $= -k$ and $y$-intercept $= [A]_0$.
7. **c:** Rate $= k$ does not depend on $[A]$, producing a flat horizontal line at height $k$.
8. **d:** $t_{75\%} = \frac{0.75[A]_0}{k}$ and $t_{50\%} = \frac{0.50[A]_0}{k}$, so their ratio is $\frac{0.75}{0.50} = 1.5$.
9. **b:** At high pressure, the Pt surface is completely saturated with $\text{NH}_3$ molecules, fixing the reaction rate at a constant value (zero order).
10. **a:** From $t_{1/2} = \left(\dfrac{1}{2k}\right)[A]_0$, plotting $t_{1/2}$ vs $[A]_0$ yields a straight line through the origin with slope $\dfrac{1}{2k}$.
11. **c:** Linear drop in $[AB]$ vs $t$ proves zero-order kinetics! Slope magnitude $k = \dfrac{0.6 - 0.5}{200} = 0.0005\text{ M s}^{-1}$. Half-life $t_{1/2} = \dfrac{[AB]_0}{2k} = \dfrac{0.6}{2(0.0005)} = 600\text{ s} = 10\text{ min}$, so $x = 10$.
12. **c:** $t_{1/2} = \frac{[A]_0}{2k} \implies 60\text{ min} = \frac{2.0}{2k} \implies k = \frac{1}{60}\text{ M min}^{-1}$. Time from $0.50$ to $0.25\text{ M}$: $t = \frac{0.50 - 0.25}{1/60} = 0.25 \times 60 = 15\text{ min}$. (Shortcut: drop $0.25$ is $1/4$ of $1.0$, so $t = 60/4 = 15\text{ min}$!)
13. **d:** Straight line $t_{1/2}$ vs $[A]_0$ through origin $\implies$ zero order, with $\text{slope} = \frac{1}{2k} = 76.92 \implies k = \frac{1}{2 \times 76.92} = 0.00650\text{ M min}^{-1}$. After $10\text{ min}$: $[A]_{10} = 2.5 - 10 \times 0.00650 = 2.435\text{ M} = 2435 \times 10^{-3}\text{ M}$, so $y = 2435$.
14. **a:** $t_{75\%} = 2\,t_{50\%}$ is the signature of **first order** in $A$ (order $= 1$). Linear decrease of $[B]$ vs $t$ is the signature of **zero order** in $B$ (order $= 0$). Overall order $= 1 + 0 = 1$.
15. **b:** (A) is true ($t_{1/2}^{(n)} = t_{1/2}^{(1)}/2^{n-1}$ decreases); (B) is true (zero-order reactant!); (D) is true (correct standard units). Only **(C)** is incorrect because molecularity can never be fractional. Hence count $= 1$.

---

## Topic 8.4: First-Order Reactions (Integral Form, $t_{1/2}$, $t_{99.9\%}$ Shortcuts, Graphs & Gas-Phase Pressure Tracking)

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Suppose you have **$₹1000$** in a magical piggy bank that removes **half ($50\%$)** of whatever is currently inside every $10\text{ minutes}$:
- Start ($0\text{ min}$): **$₹1000$**
- After $10\text{ min}$: **$₹500$** (lost $₹500$)
- After $20\text{ min}$: **$₹250$** (lost $₹250$)
- After $30\text{ min}$: **$₹125$** (lost $₹125$)
- After $40\text{ min}$: **$₹62.50$** (lost $₹62.50$)

Notice the difference from zero order! Here, the **loss shrinks every round**, yet the **time taken to cut in half is ALWAYS $10\text{ minutes}$**—whether you started with $₹1000$ or $₹10,00,000$! That constant halving rhythm is the heartbeat of **first-order reactions**—the single most heavily tested topic in all of JEE Main Chemical Kinetics!

**Quick Zero-Knowledge Guide to $\ln$ vs. $\log_{10}$ and Why $2.303$ Shows Up:**
- A **logarithm** simply asks: *"To what power must I raise the base to get this number?"*
  - $\log_{10}(100) = 2$ because $10^2 = 100$; $\log_{10}(1000) = 3$ because $10^3 = 1000$.
- In calculus, the special natural number $e \approx 2.71828$ pops out naturally whenever a rate depends on the current amount ($-\mathrm{d}[A]/\mathrm{d}t = k[A]$). The logarithm to base $e$ is called the **natural log**, written **$\ln$** ($\ln e = 1$).
- Because school tables and JEE exam hints give base-$10$ logs ($\log_{10} 2 = 0.3010$, $\log_{10} 3 = 0.4771$), we convert $\ln$ to $\log_{10}$ using:
  $$\ln x = (\ln 10) \times \log_{10} x = \mathbf{2.303}\,\log_{10} x$$
  That is the **entire** mystery behind **$2.303$**!
- Three tiny log rules you need (covers 99% of JEE questions!):
  - $\log(ab) = \log a + \log b$
  - $\log(a/b) = \log a - \log b$
  - $\log(a^m) = m \log a$
- Memorize just **three values**: $\log_{10} 2 \approx 0.3010$, $\log_{10} 3 \approx 0.4771$, $\log_{10} 5 \approx 0.6990$ (since $\log 5 = \log(10/2) = 1 - 0.3010$), and $\ln 2 = 2.303 \times 0.3010 \approx \mathbf{0.693}$.

#### Step-by-Step Concept Mechanism
1. **Differential & Integral Rate Equations:**
   For a first-order reaction $A \to \text{Products}$, the rate is directly proportional to the remaining concentration $[A]$:
   $$-\frac{\mathrm{d}[A]}{\mathrm{d}t} = k[A]$$
   Separating variables and integrating from $t = 0$ ($[A]_0$) to time $t$ ($[A]_t$):
   $$\int_{[A]_0}^{[A]_t} \frac{\mathrm{d}[A]}{[A]} = -k \int_0^t \mathrm{d}t \implies \ln\frac{[A]_t}{[A]_0} = -kt$$
   Here are the **four equivalent ways** to write the first-order law (learn all four—JEE uses every one!):
   - **Exponential form:** $[A]_t = [A]_0 e^{-kt}$
   - **Natural-log form:** $k = \dfrac{1}{t}\ln\dfrac{[A]_0}{[A]_t}$
   - **Base-10 log form (most used in numericals!):**
     $$\boxed{k = \frac{2.303}{t}\log_{10}\frac{[A]_0}{[A]_t}} \qquad \text{or} \qquad \log_{10}[A]_t = \log_{10}[A]_0 - \frac{k}{2.303}t$$
   - **Interval form (between any two times $t_1$ and $t_2$):**
     $$k = \frac{2.303}{t_2 - t_1}\log_{10}\frac{[A]_1}{[A]_2} = \frac{2.303}{t_2 - t_1}\log_{10}\frac{r_1}{r_2}$$
     *(Because $r = k[A]$, the ratio of rates $r_1/r_2$ equals $[A]_1/[A]_2$ directly! Huge JEE shortcut!)*

2. **Half-Life ($t_{1/2}$) — Independent of Starting Amount!**
   Substitute $[A]_t = [A]_0 / 2$ into $k = \dfrac{1}{t}\ln\dfrac{[A]_0}{[A]_t}$:
   $$k = \frac{1}{t_{1/2}}\ln 2 \implies \boxed{t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k}}$$
   Notice **$[A]_0$ completely cancelled out**! Whether you start with $1\text{ mg}$ or $1000\text{ kg}$, $50\%$ decays in the exact same time $t_{1/2}$.

3. **Step-by-Step Halving & Golden Completion Times:**
   Every jump of $1$ half-life divides the remaining fraction by $2$:
   $$[A]_0 \xrightarrow{t_{1/2}} \frac{[A]_0}{2} \xrightarrow{t_{1/2}} \frac{[A]_0}{4} \xrightarrow{t_{1/2}} \frac{[A]_0}{8} \xrightarrow{t_{1/2}} \frac{[A]_0}{16} \implies [A]_t = \frac{[A]_0}{2^m}$$
   where $m = \dfrac{t}{t_{1/2}}$ is the number of half-lives elapsed!
   Memorize these **golden JEE completion benchmarks** (all independent of $[A]_0$!):
   - **$50\%$ complete** ($1/2$ left): $t_{50\%} = 1\,t_{1/2} = \dfrac{0.693}{k}$
   - **$75\%$ complete** ($1/4$ left): $t_{75\%} = \mathbf{2\,t_{1/2}}$
   - **$87.5\%$ complete** ($1/8$ left): $t_{87.5\%} = \mathbf{3\,t_{1/2}}$
   - **$90\%$ complete** ($1/10$ left): $t_{90\%} = \dfrac{2.303}{k}\log 10 = \dfrac{2.303}{k} \approx \mathbf{3.32\,t_{1/2}}$
   - **$93.75\%$ complete** ($1/16$ left): $t_{93.75\%} = \mathbf{4\,t_{1/2}}$
   - **$99\%$ complete** ($1/100$ left): $t_{99\%} = \dfrac{2 \times 2.303}{k} = \mathbf{2\,t_{90\%}} \approx 6.64\,t_{1/2}$
   - **$99.9\%$ complete** ($1/1000$ left): $t_{99.9\%} = \dfrac{3 \times 2.303}{k} = \mathbf{3\,t_{90\%}} \approx \mathbf{10\,t_{1/2}}$
     *(Check: $3 \times 2.303 / 0.693 = 6.909 / 0.693 = 9.97 \approx 10$! Exact with $\log 2 = 0.30$: $3 / 0.30 = 10$!)*
   - **$100\%$ completion:** $t_{100\%} = \infty$ (the curve approaches zero asymptotically and theoretically *never* finishes!).

4. **Gas-Phase First-Order Reactions (Tracking Total Pressure $P_t$!):**
   In a closed rigid vessel at constant temperature, measuring total gas pressure $P_t$ is far easier than scooping out samples. Let us derive the **two exact formulas** for $A(g) \to B(g) + C(g)$ (started with pure $A$ at initial pressure $P_i$):
   - At $t = 0$: $P_A = P_i$, $P_B = 0$, $P_C = 0 \implies P_{\text{total}} = P_i$.
   - At time $t$ (if pressure drop of $A$ is $x$): $P_A = P_i - x$, $P_B = x$, $P_C = x$.
     $$P_t = (P_i - x) + x + x = P_i + x \implies x = P_t - P_i$$
     Therefore, the remaining pressure of reactant $A$ is:
     $$P_A(t) = P_i - x = P_i - (P_t - P_i) = \mathbf{2P_i - P_t}$$
     $$\boxed{k = \frac{2.303}{t}\log_{10}\frac{P_i}{2P_i - P_t}}$$
   - **If $P_\infty$ (final total pressure after very long time) is given instead of $P_i$:**
     At $t \to \infty$, all $A$ turns into $B + C$, so $P_\infty = 2P_i \implies P_i = \dfrac{P_\infty}{2}$.
     Substitute into $P_A(t) = 2P_i - P_t = P_\infty - P_t$:
     $$\boxed{k = \frac{1}{t}\ln\frac{P_\infty}{2(P_\infty - P_t)}}$$
   - **Universal formula for ANY stoichiometry $A(g) \to nB(g)$ (1 mole gas $\to$ $n$ moles gas):**
     - $P_t = P_i + (n - 1)x \implies x = \dfrac{P_t - P_i}{n - 1} \implies P_A(t) = \dfrac{nP_i - P_t}{n - 1}$.
     - Using $P_\infty = nP_i$: $\dfrac{P_i}{P_A(t)} = \dfrac{P_\infty - P_i}{P_\infty - P_t}$ (always works for **every** $n \ne 1$!).
       $$\boxed{k = \frac{2.303}{t}\log_{10}\frac{P_\infty - P_i}{P_\infty - P_t}}$$
     *(Quick check for $A \to 2B + C$ where $n = 3$: $P_\infty = 3P_i$, $P_t = P_i + 2x$, and $\frac{P_\infty - P_i}{P_\infty - P_t} = \frac{2P_i}{3P_i - (P_i + 2x)} = \frac{P_i}{P_i - x}$. Exact!)*

5. **Real-World First-Order Examples & Special Cases:**
   - **Natural & artificial radioactive decay** (e.g., $^{14}\text{C}$ carbon dating, $^{65}\text{Zn}$, $^{82}\text{Br}$): $N = N_0 e^{-\lambda t}$. Unique property: decay constant $\lambda$ is **completely independent of temperature** (activation energy $= 0$, nuclear process!).
   - **Thermal decomposition of $\text{N}_2\text{O}_5$ and $\text{H}_2\text{O}_2$** in solution, and **hydrogenation of ethene**.
   - **Pseudo-first-order reactions:** A reaction that is truly *second order* (depends on two reactants, $A$ and $B$), but one reactant (usually solvent water) is taken in **huge excess** so its concentration barely changes! Example: acid-catalyzed hydrolysis of ethyl acetate:
     $$\text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O (excess)} \xrightarrow{\text{H}^+} \text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH}$$
     True rate $= k[\text{ester}][\text{H}_2\text{O}]$. Since $[\text{H}_2\text{O}] \approx 55.5\text{ M}$ stays almost constant, we absorb it into $k' = k[\text{H}_2\text{O}]$, giving $\text{Rate} = k'[\text{ester}]$ (**pseudo-first order**!). Same for inversion of cane sugar (sucrose hydrolysis).
   - **Parallel (concurrent) first-order reactions:** If $A$ simultaneously splits into $B$ (rate constant $k_1$) and $C$ (rate constant $k_2$):
     $$k_{\text{eff}} = k_1 + k_2 \qquad \text{and} \qquad \frac{1}{t_{1/2,\text{eff}}} = \frac{1}{t_{1/2,1}} + \frac{1}{t_{1/2,2}}$$

6. **General $n$-th Order Half-Life Scaling Rule (Huge JEE Main Favorite!):**
   For any order $n \ne 1$, dimensional/integral analysis yields:
   $$\boxed{t_{1/2} \propto \frac{1}{[A]_0^{n-1}} = [A]_0^{1-n}}$$
   Check how brilliantly this unifies every order:
   - **$n = 0$ (zero order):** $t_{1/2} \propto [A]_0^{1-0} = [A]_0^1$ (doubles when $[A]_0$ doubles).
   - **$n = 1/2$ (half order):** $t_{1/2} \propto [A]_0^{1-1/2} = \sqrt{[A]_0}$ (if $[A]_0$ becomes $4\times$, $t_{1/2}$ doubles!).
   - **$n = 1$ (first order):** $t_{1/2} \propto [A]_0^{1-1} = [A]_0^0 = \text{constant}$ (independent of $[A]_0$!).
   - **$n = 2$ (second order):** $t_{1/2} \propto [A]_0^{1-2} = \dfrac{1}{[A]_0}$ (halves when $[A]_0$ doubles!).
   - **$n = 3$ (third order):** $t_{1/2} \propto \dfrac{1}{[A]_0^2}$ (drops to $1/4$ when $[A]_0$ doubles!).
   *(Bonus note: if a problem asks to identify $n$ from two $([A]_0, t_{1/2})$ rows, take the ratio $\dfrac{t_1}{t_2} = \left(\dfrac{C_1}{C_2}\right)^{1-n}$ and solve for $n$!)*

#### Formulas, Reactions, Symbols & Conditions
- **First-order equations ($n = 1$):**
  - Differential: $-\dfrac{\mathrm{d}[A]}{\mathrm{d}t} = k[A]$
  - Exponential: $[A]_t = [A]_0 e^{-kt}$
  - Base-10 integral: $k = \dfrac{2.303}{t}\log_{10}\dfrac{[A]_0}{[A]_t} = \dfrac{2.303}{t}\log_{10}\dfrac{a}{a - x}$
  - Unit of $k$: $\text{s}^{-1}$ (or $\text{min}^{-1}, \text{h}^{-1}, \text{day}^{-1}, \text{yr}^{-1}$).
- **Half-life:** $t_{1/2} = \dfrac{0.693}{k} = \dfrac{\ln 2}{k}$ (completely independent of $[A]_0$).
- **Halving after $m$ half-lives:** $\dfrac{[A]_t}{[A]_0} = \left(\dfrac{1}{2}\right)^m = \left(\dfrac{1}{2}\right)^{t/t_{1/2}}$.
- **Gas-phase pressure formula ($A(g) \to nB(g)$):**
  - Special case $A \to B + C$ ($n = 2$): $k = \dfrac{2.303}{t}\log_{10}\dfrac{P_i}{2P_i - P_t} = \dfrac{1}{t}\ln\dfrac{P_\infty}{2(P_\infty - P_t)}$.
  - General $n \ne 1$: $k = \dfrac{2.303}{t}\log_{10}\dfrac{P_\infty - P_i}{P_\infty - P_t}$ (where $P_\infty = nP_i$).
- **First-order stoichiometry note:** For $aA \to \text{products}$ where overall rate is $r = k[A]$, $-\mathrm{d}[A]/\mathrm{d}t = ak[A]$, so the decay constant of $[A]$ is $k_A = ak$. Always check whether $k$ refers to the overall reaction or to disappearance of $A$.
- **Parallel first-order decay:** $k_{\text{eff}} = k_1 + k_2$; $\dfrac{1}{t_{1/2,\text{eff}}} = \dfrac{1}{t_{1/2,1}} + \dfrac{1}{t_{1/2,2}}$.
- **General $n$-th order half-life scaling:** $\dfrac{t_{1/2}^{(1)}}{t_{1/2}^{(2)}} = \left(\dfrac{[A]_{0,1}}{[A]_{0,2}}\right)^{1-n}$.
- **First-order straight-line graphs:**
  - $\ln[A]_t$ vs $t$: slope $= -k$, $y$-intercept $= \ln[A]_0$.
  - $\log_{10}[A]_t$ vs $t$: slope $= -\dfrac{k}{2.303}$, $y$-intercept $= \log_{10}[A]_0$.
  - $\log_{10}\dfrac{[A]_0}{[A]_t}$ vs $t$: straight line through origin, slope $= +\dfrac{k}{2.303}$.
  - Rate vs $[A]$: straight line through origin, slope $= +k$.
  - $t_{1/2}$ vs $[A]_0$: horizontal straight line!

#### Common Mistakes & Traps
- **Plugging "$\%$ decomposed" into $[A]_t$ instead of "$\%$ remaining":** If $90\%$ has reacted, then **$10\%$** remains ($[A]_t = 10$, NOT $90$!), so $\dfrac{[A]_0}{[A]_t} = \dfrac{100}{10} = 10$! Always ask: *"How much is LEFT?"*
- **Confusing slope of $\ln[A]$ vs $t$ with $\log_{10}[A]$ vs $t$:** $\ln$ plot has slope **$-k$**; $\log_{10}$ plot has slope **$-k/2.303$**!
- **Plugging $P_i / P_t$ directly into $\log([A]_0/[A]_t)$ for gas reactions:** WRONG! $P_t$ is the **total** pressure of reactant **plus** products, not $P_A$! You must solve for $P_A(t)$ first (e.g., $2P_i - P_t$ for $A \to B + C$, or $P_i - (P_t - P_i)/2$ for $A \to 2B + C$).
- **Forgetting $t_{1/2}$ of radioactive decay does NOT depend on temperature:** A classic JEE Main trick option says "decay constant increases with temperature"—FALSE! Nuclear decay ignores temperature completely.
- **Wrong exponent sign in $n$-th order half-life scaling:** It is $[A]_0^{\mathbf{1-n}}$ (NOT $[A]_0^{n-1}$!). Quick sanity check: plug $n = 0 \implies [A]_0^{+1}$ (zero order $t_{1/2} \propto [A]_0$, correct!).

#### JEE Main Speed Shortcuts
- **Golden Ratio Table (Zero Calculation!):**
  - $t_{75\%} = 2\,t_{1/2}$, $t_{87.5\%} = 3\,t_{1/2}$, $t_{93.75\%} = 4\,t_{1/2}$
  - $t_{99.9\%} = 10\,t_{1/2} = 3\,t_{90\%}$
  - $t_{99\%} = 2\,t_{90\%} \approx 6.64\,t_{1/2}$
  - $t_{1/8} / t_{1/10} = \dfrac{\log 8}{\log 10} = 3\log 2 = 0.90$!
- **Two-Species Equal Concentration Shortcut:** If $[A]_0 = 2^m [B]_0$ and both decay via first order with $k_A > k_B$, write $m \ln 2 = (k_A - k_B)t \implies \dfrac{m}{t} = \dfrac{1}{t_{1/2,A}} - \dfrac{1}{t_{1/2,B}}$! No $e$ or $2.303$ needed!
- **Rate Ratio = Concentration Ratio:** In any first-order reaction, $\dfrac{r_1}{r_2} = \dfrac{[A]_1}{[A]_2}$, so find $k$ or $t_{1/2}$ straight from two rate readings without even knowing $[A]_0$!
- **Parallel Half-Life Shortcut:** Exactly like parallel resistors! $t_{1/2,\text{eff}} = \dfrac{t_1 \cdot t_2}{t_1 + t_2}$ (e.g., $12$ and $3\text{ min} \to \frac{36}{15} = 2.4\text{ min}$ in 2 seconds!).

#### Diagrams

<svg viewBox="0 0 680 270" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrK84" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#64748B"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">First-Order Kinetics: Step-by-Step Halving Curve &amp; Linear Log Plot</text>

  <!-- Left Panel: Exponential Decay + Halving Steps -->
  <rect x="16" y="34" width="320" height="222" rx="8" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="176" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563EB">Exponential Decay: [A]ₜ = [A]₀ e⁻ᵏᵗ</text>
  <line x1="56" y1="210" x2="316" y2="210" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK84)"/>
  <line x1="56" y1="210" x2="56" y2="66" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK84)"/>
  <!-- Curve points: (56,74)=[A]0, (124,142)=[A]0/2, (192,176)=[A]0/4, (260,193)=[A]0/8, (305,200) -->
  <path d="M56,74 C82,108 100,126 124,142 C148,158 168,167 192,176 C216,184 238,189 260,193 C278,196 292,198 308,200" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <!-- Halving guides -->
  <circle cx="56" cy="74" r="3.2" fill="#DC2626"/>
  <text x="50" y="78" text-anchor="end" font-size="9.5" font-weight="700" fill="currentColor">[A]₀</text>
  <line x1="56" y1="142" x2="124" y2="142" stroke="#0F9D58" stroke-width="1.1" stroke-dasharray="3,3"/>
  <line x1="124" y1="142" x2="124" y2="210" stroke="#0F9D58" stroke-width="1.1" stroke-dasharray="3,3"/>
  <circle cx="124" cy="142" r="3.5" fill="#0F9D58"/>
  <text x="50" y="145" text-anchor="end" font-size="9" font-weight="700" fill="#0F9D58">[A]₀/2</text>
  <text x="124" y="224" text-anchor="middle" font-size="9" font-weight="700" fill="#0F9D58">1 t₁/₂</text>
  <line x1="56" y1="176" x2="192" y2="176" stroke="#B8860B" stroke-width="1.1" stroke-dasharray="3,3"/>
  <line x1="192" y1="176" x2="192" y2="210" stroke="#B8860B" stroke-width="1.1" stroke-dasharray="3,3"/>
  <circle cx="192" cy="176" r="3.5" fill="#B8860B"/>
  <text x="50" y="179" text-anchor="end" font-size="9" font-weight="700" fill="#B8860B">[A]₀/4</text>
  <text x="192" y="224" text-anchor="middle" font-size="9" font-weight="700" fill="#B8860B">2 t₁/₂</text>
  <line x1="56" y1="193" x2="260" y2="193" stroke="#DC2626" stroke-width="1.1" stroke-dasharray="3,3"/>
  <line x1="260" y1="193" x2="260" y2="210" stroke="#DC2626" stroke-width="1.1" stroke-dasharray="3,3"/>
  <circle cx="260" cy="193" r="3.5" fill="#DC2626"/>
  <text x="50" y="196" text-anchor="end" font-size="8.8" font-weight="700" fill="#DC2626">[A]₀/8</text>
  <text x="260" y="224" text-anchor="middle" font-size="9" font-weight="700" fill="#DC2626">3 t₁/₂</text>
  <text x="218" y="102" font-size="9.5" font-weight="700" fill="#2563EB">Equal time gap = ½ left</text>
  <text x="218" y="116" font-size="9" fill="#64748B">Never touches zero (t₁₀₀% = ∞)</text>
  <text x="186" y="244" text-anchor="middle" font-size="10" fill="currentColor">Time (t) — constant t₁/₂ = 0.693/k</text>

  <!-- Right Panel: Linear log10[A] vs t + inset t1/2 -->
  <rect x="352" y="34" width="312" height="222" rx="8" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="508" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7C3AED">Straight-Line Form: log₁₀[A]ₜ vs t</text>
  <line x1="398" y1="210" x2="642" y2="210" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK84)"/>
  <line x1="398" y1="210" x2="398" y2="66" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK84)"/>
  <line x1="398" y1="84" x2="625" y2="196" stroke="#7C3AED" stroke-width="2.6"/>
  <text x="392" y="88" text-anchor="end" font-size="8.8" font-weight="700" fill="currentColor">log[A]₀</text>
  <text x="485" y="122" font-size="9.5" font-weight="700" fill="#7C3AED">slope = −k / 2.303</text>
  <text x="485" y="136" font-size="8.8" fill="#64748B">(if ln[A]ₜ vs t: slope = −k)</text>
  <!-- Inset box showing flat t1/2 vs [A]0 -->
  <rect x="526" y="66" width="124" height="62" rx="6" fill="none" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="588" y="80" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0F9D58">t₁/₂ vs [A]₀ (flat!)</text>
  <line x1="540" y1="114" x2="636" y2="114" stroke="#64748B" stroke-width="1"/>
  <line x1="540" y1="114" x2="540" y2="87" stroke="#64748B" stroke-width="1"/>
  <line x1="540" y1="99" x2="630" y2="99" stroke="#0F9D58" stroke-width="2"/>
  <text x="588" y="124" text-anchor="middle" font-size="7.8" fill="currentColor">[A]₀ →</text>
  <text x="518" y="244" text-anchor="middle" font-size="10" fill="currentColor">Time (t)</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Using $2.303$ & Base-10 Log)
A first-order reaction has rate constant $k = 2.303 \times 10^{-2}\text{ s}^{-1}$. How many seconds does it take for the reactant concentration to drop from $1.0\text{ M}$ to $0.1\text{ M}$?
**Solution:**
- Use the base-$10$ integrated law:
  $$t = \frac{2.303}{k}\log_{10}\frac{[A]_0}{[A]_t} = \frac{2.303}{2.303 \times 10^{-2}}\log_{10}\frac{1.0}{0.1}$$
- Notice how $2.303$ cancels cleanly, and $\log_{10}(10) = 1$:
  $$t = 100 \times 1 = \mathbf{100\text{ s}}$$
  *(That is $t_{90\%}$, since $0.1\text{ M}$ left means $90\%$ reacted!)*

#### Example 2 (Absolute Beginner Foundation — Halving Ladder Without Logs!)
A first-order reaction has a half-life of $20\text{ minutes}$. Starting from $8.0\text{ mol L}^{-1}$, (i) how much remains after $60\text{ minutes}$? (ii) What percentage has decomposed after $80\text{ minutes}$?
**Solution:**
- (i) Number of half-lives in $60\text{ min}$: $m = \dfrac{60}{20} = 3$.
  $$8.0 \xrightarrow{20\text{ min}} 4.0 \xrightarrow{20\text{ min}} 2.0 \xrightarrow{20\text{ min}} \mathbf{1.0\text{ mol L}^{-1}}$$
- (ii) In $80\text{ min}$, $m = \dfrac{80}{20} = 4$ half-lives. Remaining fraction $= \dfrac{1}{2^4} = \dfrac{1}{16} = 6.25\%$.
  Therefore, **percentage decomposed** $= 100\% - 6.25\% = \mathbf{93.75\%}$.

#### Example 3 (Application — Comparing $t_{99.9\%}$ and $t_{50\%}$ / $t_{90\%}$)
Show that for any first-order reaction, $t_{99.9\%}$ is approximately $10$ times $t_{1/2}$ and exactly $3$ times $t_{90\%}$.
**Solution:**
- For $99.9\%$ completion, $[A]_t = 100 - 99.9 = 0.1$, so $\dfrac{[A]_0}{[A]_t} = \dfrac{100}{0.1} = 1000 = 10^3$:
  $$t_{99.9\%} = \frac{2.303}{k}\log_{10}(10^3) = \frac{3 \times 2.303}{k}$$
- For $90\%$ completion, $\dfrac{[A]_0}{[A]_t} = \dfrac{100}{10} = 10$:
  $$t_{90\%} = \frac{2.303}{k}\log_{10}(10) = \frac{2.303}{k}$$
  Ratio: $\dfrac{t_{99.9\%}}{t_{90\%}} = \mathbf{3}$ (exact!).
- For $50\%$ completion, $t_{1/2} = \dfrac{2.303 \times 0.3010}{k} = \dfrac{0.693}{k}$:
  $$\frac{t_{99.9\%}}{t_{1/2}} = \frac{3 \times 2.303}{2.303 \times 0.3010} = \frac{3}{0.3010} \approx \mathbf{10}$$

#### Example 4 (Application — Gas-Phase Pressure Tracking $A \to B + C$)
First-order decomposition $\text{SO}_2\text{Cl}_2(g) \to \text{SO}_2(g) + \text{Cl}_2(g)$ at constant volume starts with pure $\text{SO}_2\text{Cl}_2$ at $0.50\text{ atm}$. After $100\text{ s}$, total pressure rises to $0.60\text{ atm}$. Find the rate constant $k$. ($\log_{10} 1.25 = 0.0969$)
**Solution:**
- Here $n = 2$ (1 mole gas $\to$ 2 moles gas), so $P_A(t) = 2P_i - P_t$:
  $$P_A(100) = 2(0.50) - 0.60 = 1.00 - 0.60 = 0.40\text{ atm}$$
- Plug into the first-order formula:
  $$k = \frac{2.303}{100}\log_{10}\frac{0.50}{0.40} = \frac{2.303}{100}\log_{10}(1.25) = \frac{2.303 \times 0.0969}{100} = \mathbf{2.23 \times 10^{-3}\text{ s}^{-1}}$$

#### Example 5 (JEE Main Level — Fractional-Order Half-Life Scaling)
For a reaction $R \to P$, the half-life is $200\text{ min}$ when $[R]_0 = 0.100\text{ mol L}^{-1}$, and $100\text{ min}$ when $[R]_0 = 0.025\text{ mol L}^{-1}$. Find the order of the reaction and predict $t_{1/2}$ when $[R]_0 = 1.6\text{ mol L}^{-1}$.
**Solution:**
- Apply $t_{1/2} \propto [R]_0^{1-n}$:
  $$\frac{200}{100} = \left(\frac{0.100}{0.025}\right)^{1-n} \implies 2 = 4^{1-n} = 2^{2(1-n)}$$
- Equating exponents: $2(1 - n) = 1 \implies 1 - n = \dfrac{1}{2} \implies \mathbf{n = \frac{1}{2}}$ (half order!).
- Therefore $t_{1/2} \propto \sqrt{[R]_0}$. Comparing $[R]_0 = 1.6\text{ M}$ to $0.100\text{ M}$ (ratio $= 16$):
  $$t_{1/2} = 200 \times \sqrt{\frac{1.6}{0.100}} = 200 \times \sqrt{16} = 200 \times 4 = \mathbf{800\text{ min}}$$

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Why does the constant **$2.303$** appear in the first-order formula $k = \dfrac{2.303}{t}\log_{10}\dfrac{[A]_0}{[A]_t}$?
   a) Because every first-order reaction produces $2.303$ moles of product
   b) To convert natural logarithm ($\ln$, base $e$) into common logarithm ($\log_{10}$), since $\ln 10 \approx 2.303$
   c) Because $2.303$ is the universal gas constant in $\text{cal mol}^{-1}\text{ K}^{-1}$
   d) To account for the volume expansion of water

2. **[Conceptual]** After **$4$ half-lives** of a first-order reaction, what fraction of the initial reactant remains unreacted?
   a) $\dfrac{1}{4}$
   b) $\dfrac{1}{8}$
   c) $\dfrac{1}{16}$
   d) $\dfrac{15}{16}$

3. **[Conceptual]** If the initial concentration of a reactant in a first-order reaction is **tripled**, its half-life ($t_{1/2}$):
   a) Remains completely unchanged
   b) Triples
   c) Becomes one-third
   d) Becomes nine times larger

4. **[Conceptual]** For a first-order reaction, a plot of $\log_{10}[A]_t$ (on $y$-axis) versus time $t$ (on $x$-axis) is a straight line with slope:
   a) $-k$
   b) $+k$
   c) $+\dfrac{k}{2.303}$
   d) $-\dfrac{k}{2.303}$

5. **[Conceptual]** For any first-order reaction, the ratio $\dfrac{t_{99\%}}{t_{90\%}}$ is equal to:
   a) $1.5$
   b) $2$
   c) $3$
   d) $10$

6. **[Conceptual]** Acid-catalyzed hydrolysis of ethyl acetate ($\text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH}$) carried out in a large excess of water is classified as a:
   a) Zero-order reaction
   b) Second-order reaction in practice
   c) Pseudo-first-order reaction
   d) Termolecular elementary reaction

7. **[Conceptual]** Theoretically, how long does a true first-order reaction take to reach **100% completion**?
   a) $t_{1/2}$
   b) $2\,t_{1/2}$
   c) $10\,t_{1/2}$
   d) Infinite time (it never reaches exactly zero)

8. **[Conceptual]** Using the general $n$-th order scaling law $t_{1/2} \propto [A]_0^{1-n}$, if the initial concentration of a **second-order** reaction ($n = 2$) is doubled, its half-life becomes:
   a) Half of the original ($0.5\times$)
   b) Unchanged ($1\times$)
   c) Double the original ($2\times$)
   d) One-fourth of the original ($0.25\times$)

9. **[Conceptual]** For a first-order gas reaction $A(g) \to 2B(g)$ started with pure $A$ at initial pressure $P_i$, if the total pressure at time $t$ is $P_t$ (at constant $T, V$), the partial pressure of **remaining $A$** is:
   a) $P_t - P_i$
   b) $2P_i - P_t$
   c) $P_i - P_t$
   d) $P_i + P_t$

10. **[Conceptual]** A reactant $A$ decomposes via two parallel first-order pathways with rate constants $k_1 = 0.02\text{ s}^{-1}$ and $k_2 = 0.03\text{ s}^{-1}$. The overall effective rate constant for disappearance of $A$ is:
    a) $0.01\text{ s}^{-1}$
    b) $0.012\text{ s}^{-1}$
    c) $0.05\text{ s}^{-1}$
    d) $0.0006\text{ s}^{-1}$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Decomposition of $A$ is a first-order reaction at $T(\text{K})$: $A(g) \to B(g) + C(g)$. In a closed $1\text{ L}$ vessel, $1\text{ bar}$ of $A(g)$ is allowed to decompose. After $100\text{ min}$, the total pressure is $1.5\text{ bar}$. What is the rate constant (in $\text{min}^{-1}$) of the reaction? ($\log 2 = 0.3$)
    a) $6.9 \times 10^{-3}$
    b) $6.9 \times 10^{-4}$
    c) $6.9 \times 10^{-1}$
    d) $6.9 \times 10^{-2}$

12. **[JEE Main 2026 Jan — 28 Jan Shift 1]** An organic compound undergoes first-order decomposition. The times taken for decomposition to $\dfrac{1}{8}$th and $\dfrac{1}{10}$th of its initial concentration are $t_{1/8}$ and $t_{1/10}$ respectively. What is the value of $\dfrac{t_{1/8}}{t_{1/10}} \times 10$? ($\log 2 = 0.3$)
    a) $3$
    b) $9$
    c) $0.9$
    d) $30$

13. **[JEE Main 2025 Apr]** $A(g) \to B(g) + C(g)$ is a first-order reaction started with pure $A$ only. If the total pressure of the system is $P_t$ at time $t$ and $P_\infty$ after infinite time (at constant $T, V$), which expression is correct for the rate constant $k$?
    a) $k = \dfrac{1}{t}\ln\dfrac{2(P_\infty - P_t)}{P_t}$
    b) $k = \dfrac{1}{t}\ln\dfrac{P_\infty}{P_t}$
    c) $k = \dfrac{1}{t}\ln\dfrac{P_\infty}{2(P_\infty - P_t)}$
    d) $k = \dfrac{1}{t}\ln\dfrac{P_\infty}{P_\infty - P_t}$

14. **[JEE Main 2024 Jan — 31 Jan Shift 1]** The integrated rate law equation for a first-order gas-phase reaction $A(g) \to B(g) + C(g)$ (where $P_i$ is initial pressure of pure $A$ and $P_t$ is total pressure at time $t$) is:
    a) $k = \dfrac{2.303}{t}\log\dfrac{P_i}{2P_i - P_t}$
    b) $k = \dfrac{2.303}{t}\log\dfrac{2P_i}{2P_i - P_t}$
    c) $k = \dfrac{2.303}{t}\log\dfrac{2P_i - P_t}{P_i}$
    d) $k = \dfrac{2.303}{t}\dfrac{P_i}{2P_i - P_t}$

15. **[JEE Main 2024 Jan — 27 Jan Shift 2]** The time required for $99.9\%$ completion of a first-order reaction is approximately how many times the half-life ($t_{1/2}$) of the reaction?
    a) $2$
    b) $3$
    c) $5$
    d) $10$

### Answer Key
1. b
2. c
3. a
4. d
5. b
6. c
7. d
8. a
9. b
10. c
11. a
12. b
13. c
14. a
15. d

### Step-by-Step Solutions
1. **b:** Natural logarithms satisfy $\ln x = (\ln 10)\log_{10} x \approx 2.303\,\log_{10} x$, bridging calculus with base-$10$ log tables.
2. **c:** Each half-life cuts the remaining amount in half, so after $4$ half-lives $(1/2)^4 = 1/16$ remains (and $15/16$ has reacted).
3. **a:** $t_{1/2} = 0.693/k$ contains no $[A]_0$ term, so changing initial concentration has zero effect on $t_{1/2}$.
4. **d:** Rewriting $k = \frac{2.303}{t}(\log_{10}[A]_0 - \log_{10}[A]_t)$ as $\log_{10}[A]_t = -\frac{k}{2.303}t + \log_{10}[A]_0$ shows slope $= -k/2.303$.
5. **b:** $t_{99\%} = \frac{2.303}{k}\log(100) = \frac{2 \times 2.303}{k}$ and $t_{90\%} = \frac{2.303}{k}\log(10) = \frac{2.303}{k}$, so ratio $= 2$.
6. **c:** Water is in huge excess, so $[\text{H}_2\text{O}]$ stays nearly constant and merges into $k' = k[\text{H}_2\text{O}]$, yielding pseudo-first-order kinetics.
7. **d:** In $[A]_t = [A]_0 e^{-kt}$, $e^{-kt}$ hits $0$ only as $t \to \infty$.
8. **a:** For $n = 2$, $t_{1/2} \propto [A]_0^{1-2} = [A]_0^{-1}$, so doubling $[A]_0$ halves $t_{1/2}$.
9. **b:** $A$ drops from $P_i$ to $P_i - x$, while $B$ becomes $2x$. Total $P_t = P_i + x \implies x = P_t - P_i \implies P_A(t) = P_i - (P_t - P_i) = 2P_i - P_t$.
10. **c:** Parallel decay rates add directly: $-\mathrm{d}[A]/\mathrm{d}t = (k_1 + k_2)[A] \implies k_{\text{eff}} = 0.02 + 0.03 = 0.05\text{ s}^{-1}$.
11. **a:** $A \to B + C$ gives $P_t = P_i + x \implies 1.5 = 1 + x \implies x = 0.5\text{ bar}$, so $P_A = 0.5\text{ bar}$. Thus $k = \frac{2.303}{100}\log\frac{1}{0.5} = \frac{2.303 \times 0.3}{100} = 6.91 \times 10^{-3} \approx 6.9 \times 10^{-3}\text{ min}^{-1}$.
12. **b:** $t_{1/8} = \frac{1}{k}\ln 8 = \frac{3\ln 2}{k}$ and $t_{1/10} = \frac{1}{k}\ln 10$. Ratio $\frac{t_{1/8}}{t_{1/10}} = \frac{3\log 2}{\log 10} = 3(0.3) = 0.9$, so multiplying by $10$ gives $9$.
13. **c:** Initially $P_0$; at $t \to \infty$, $P_\infty = 2P_0 \implies P_0 = P_\infty/2$. At time $t$, $P_t = P_0 + x \implies P_0 - x = 2P_0 - P_t = P_\infty - P_t$. Therefore $k = \frac{1}{t}\ln\frac{P_0}{P_0 - x} = \frac{1}{t}\ln\frac{P_\infty}{2(P_\infty - P_t)}$.
14. **a:** From $P_A(t) = 2P_i - P_t$, substituting into $k = \frac{2.303}{t}\log\frac{P_i}{P_A(t)}$ gives $k = \frac{2.303}{t}\log\frac{P_i}{2P_i - P_t}$.
15. **d:** $\dfrac{t_{99.9\%}}{t_{1/2}} = \dfrac{\log(100/0.1)}{\log(100/50)} = \dfrac{\log 10^3}{\log 2} = \dfrac{3}{0.3010} \approx 10$.

---
## Topic 8.5: Temperature Dependence, Arrhenius Equation, Activation Energy, Catalyst & Collision Theory

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Why do we store milk inside a **refrigerator** instead of leaving it on a warm kitchen counter?
Milk goes sour because of chemical reactions triggered by bacteria. Inside a cold fridge ($4^\circ\text{C}$), molecules move sluggishly and rarely collide hard enough to react, so milk stays fresh for days. On a hot summer counter ($35^\circ\text{C}$), molecules zoom around and smash together energetically, spoiling the milk in hours!

Now picture rolling a football over a **hill** to reach the valley on the other side:
- The height of the hill from where you stand is the **activation energy ($E_a$)** — the minimum extra kick of energy reactants need to break old bonds and rearrange into products.
- **Heating** gives *more players* enough kick to clear the hill (without shrinking the hill).
- A **catalyst** acts like digging a **tunnel** right through the hill (lowering $E_a$) so way more players cross effortlessly—without changing the starting ground level or the finishing valley level!

#### Step-by-Step Concept Mechanism
1. **Temperature Coefficient (The $+10^\circ\text{C}$ Rule of Thumb):**
   For most ordinary chemical reactions near room temperature, increasing the temperature by **$10^\circ\text{C}$ (or $10\text{ K}$)** causes the rate constant $k$ (and hence the rate) to **double or triple**:
   $$\text{Temperature coefficient } (\mu) = \frac{k_{T + 10}}{k_T} \approx 2 \text{ to } 3$$
   - If $\mu = 2$ and you heat a reaction by $\Delta T$ degrees, the new rate jumps by $2^{\Delta T / 10}$! (Example: heating by $30^\circ\text{C}$ boosts speed by $2^{30/10} = 2^3 = 8\times$!)
   - **Hold on—why does a tiny $+10\text{ K}$ jump (only $\sim 3\%$ more average kinetic energy at $300\text{ K}$!) double the rate?**
     The answer lies in the **Maxwell-Boltzmann energy distribution** curve: almost all molecules sit near the average energy hump, way below $E_a$. Only a tiny elite tail at the far right has kinetic energy $\ge E_a$. Raising $T$ by just $10\text{ K}$ shifts the curve slightly right and flattens its peak—which can **double or triple the shaded area of the tail beyond $E_a$**!

2. **The Arrhenius Equation — Linking Rate Constant $k$, Temperature $T$, and $E_a$:**
   Svante Arrhenius captured this exponential temperature sensitivity in one iconic formula:
   $$\boxed{k = A\,e^{-E_a / RT}}$$
   Let us meet every single symbol cleanly:
   - **$k$:** Rate constant at absolute temperature $T$ (in **Kelvin**, always convert $^\circ\text{C} + 273 = \text{K}$!).
   - **$A$:** **Arrhenius factor** / **frequency factor** / **pre-exponential factor** — measures how frequently molecules collide with favorable orientation. Crucial exam fact: **units of $A$ are ALWAYS identical to units of $k$**! (Since the exponential $e^{-E_a/RT}$ is purely dimensionless!)
   - **$E_a$:** **Activation energy** (in $\text{J mol}^{-1}$ or $\text{kJ mol}^{-1}$ — match units with $R$!). Always positive for normal reactions; smaller $E_a \implies$ larger $k \implies$ faster reaction.
   - **$R$:** Universal gas constant ($8.314\text{ J K}^{-1}\text{ mol}^{-1}$, or $\approx 8.3$ if stated, or $2\text{ cal K}^{-1}\text{ mol}^{-1}$ if $E_a$ is in calories).
   - **$e^{-E_a/RT}$:** The **Boltzmann factor** — literally the **fraction of molecules having kinetic energy equal to or greater than $E_a$**! (Watch out for the common trap saying "less than $E_a$" — that is FALSE!)
   - **Special case ($E_a = 0$):** $e^{0} = 1 \implies k = A$, meaning the rate constant is completely **independent of temperature** (e.g., radioactive decay).
   - **Special case ($T \to \infty$):** $E_a/RT \to 0 \implies e^0 = 1 \implies k \to A$ (maximum theoretical ceiling!).

3. **Logarithmic Forms & Straight-Line Graphs (Watch the $2.303$ Trap!):**
   - **Natural-log form ($\ln$):** Take $\ln$ of both sides of $k = A e^{-E_a/RT}$:
     $$\ln k = \ln A - \frac{E_a}{RT}$$
     Plot **$\ln k$ vs $\dfrac{1}{T}$**: straight line with **$y$-intercept $= \ln A$** and **slope $= -\dfrac{E_a}{R}$**.
   - **Base-10 log form ($\log_{10}$):** Divide by $2.303$ (since $\ln x = 2.303\log_{10} x$):
     $$\log_{10} k = \log_{10} A - \frac{E_a}{2.303 R}\,\left(\frac{1}{T}\right)$$
     Plot **$\log_{10} k$ vs $\dfrac{1}{T}$**: straight line with **$y$-intercept $= \log_{10} A$** and **slope $= -\dfrac{E_a}{2.303 R}$**!
   - **Two-Temperature Equation (No need to know $A$!):**
     Subtract the equation at $T_1$ from the equation at $T_2$:
     $$\boxed{\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{E_a}{R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)}$$
     $$\boxed{\log_{10}\frac{k_2}{k_1} = \frac{E_a}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)}$$
     *(Sanity check: if $T_2 > T_1$, then $T_2 - T_1 > 0$, so $k_2 > k_1$! Always positive!)*

4. **Forward Activation Energy ($E_{a,f}$), Backward Activation Energy ($E_{a,b}$) & $\Delta H$:**
   From a reaction energy diagram:
   - **$E_{a,f}$** = Energy of Transition State (top of hill) minus Energy of Reactants.
   - **$E_{a,b}$** = Energy of Transition State minus Energy of Products.
   - Subtracting the two cancels the transition state energy cleanly:
     $$\boxed{\Delta H = E_{a,f} - E_{a,b}}$$
   - **Exothermic reaction** ($\Delta H < 0$, products sit *lower* than reactants): $E_{a,f} < E_{a,b}$ (easy going forward, steep climb going backward!).
   - **Endothermic reaction** ($\Delta H > 0$, products sit *higher* than reactants): $E_{a,f} > E_{a,b}$ (steep climb going forward!).
   - **Thermodynamic link:** $\Delta H$ of a reaction depends *only* on initial reactant and final product energy (state function, Unit 04) — never on the hill height!

5. **Effect of a Catalyst — The Golden JEE Rules:**
   A **positive catalyst** speeds up a reaction by providing an **alternate reaction pathway** with a **lower activation energy ($E_a'$ < $E_a$)** (whereas an **inhibitor** raises the effective barrier or blocks active sites).
   - **What a catalyst DOES change:**
     - Lowers **$E_{a,f}$** and **$E_{a,b}$** by the **EXACT same amount** ($\Delta E_a$).
     - Increases both **$k_f$** and **$k_b$** by the **exact same factor** ($e^{\Delta E_a / RT}$).
     - Increases the rate of reaction and helps reach **equilibrium faster** (less time to reach equilibrium).
   - **What a catalyst NEVER changes:**
     - Enthalpy change (**$\Delta H$**).
     - Gibbs energy change (**$\Delta G$** — a catalyst can *never* make a non-spontaneous reaction spontaneous!).
     - Equilibrium constant (**$K_{\text{eq}} = k_f / k_b$**) or final equilibrium yield/composition.
     - Energies of reactants and products (only the *hilltop* moves!).

   **Rate-constant boost from a catalyst (at constant $T$, same $A$):**
   $$\frac{k_{\text{cat}}}{k_{\text{uncat}}} = e^{(E_{a,\text{uncat}} - E_{a,\text{cat}})/RT} = e^{\Delta E_a / RT} \implies \log_{10}\frac{k_{\text{cat}}}{k_{\text{uncat}}} = \frac{\Delta E_a}{2.303 R T}$$

6. **Collision Theory of Bimolecular Gaseous Reactions (Qualitative — No Derivation):**
   Developed by Max Trautz and William Lewis, it treats gas molecules as hard spheres that must collide to react.
   - **Collision frequency ($Z_{AB}$):** Number of collisions per second per unit volume of reaction mixture (huge at room temp: $\sim 10^{25}$ to $10^{28}$ collisions $\text{s}^{-1}\text{ cm}^{-3}$!).
   - **Why aren't ALL reactions instant if $Z$ is so gigantic?** Because a collision succeeds (**effective collision**) ONLY if it passes **TWO strict gates**:
     1. **Energy barrier:** Total kinetic energy of colliding molecules $\ge$ **Threshold Energy** ($E_{\text{th}}$), where:
        $$E_a = E_{\text{th}} - E_{\text{avg, reactants}}$$
     2. **Orientation (steric) barrier:** Molecules must strike at the **correct angle** so the right atoms touch to break old bonds and form new ones! Example: $\text{CH}_3\text{Br} + \text{OH}^- \to \text{CH}_3\text{OH} + \text{Br}^-$ succeeds only on *backside* attack near carbon, not bumping into the $\text{Br}^-$ face!
   - **Collision theory rate formula:**
     $$\text{Rate} = P\,Z_{AB}\,e^{-E_a/RT}$$
     Comparing with Arrhenius ($k = A e^{-E_a/RT}$), the pre-exponential factor is $A = P\,Z_{AB}$, where **$P$** is the **probability / steric factor** (dimensionless, reflects proper orientation).
   - **Key limitation:** Simple hard-sphere collision theory works well for tiny atoms/simple gaseous molecules, but shows major deviations for large complex molecules (it ignores internal vibrations/rotations and bond angles beyond a single fudge factor $P$).

#### Formulas, Reactions, Symbols & Conditions
- **Arrhenius equation:** $k = A\,e^{-E_a/RT}$
  - $T$ strictly in **Kelvin**; $E_a$ in $\text{J mol}^{-1}$ with $R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$ (multiply $\text{kJ}$ by $1000$!).
- **Logarithmic forms:**
  - $\ln k = \ln A - \dfrac{E_a}{RT}$ (slope of $\ln k$ vs $1/T$ is $-\dfrac{E_a}{R}$).
  - $\log_{10} k = \log_{10} A - \dfrac{E_a}{2.303RT}$ (slope of $\log_{10} k$ vs $1/T$ is $-\dfrac{E_a}{2.303R}$).
  - Helpful constant: $2.303 \times 8.314 = \mathbf{19.147 \approx 19.15\text{ J K}^{-1}\text{ mol}^{-1}}$.
- **Two-temperature formula:**
  $$\log_{10}\frac{k_2}{k_1} = \frac{E_a}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{E_a}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$$
- **Catalyst vs uncatalyzed ratio (same $A$, constant $T$):**
  $$\log_{10}\frac{k_{\text{cat}}}{k_{\text{uncat}}} = \frac{E_{a,\text{uncat}} - E_{a,\text{cat}}}{2.303 RT}$$
- **Equal-rate condition (catalyzed at $T_1$ = uncatalyzed at $T_2$, same $A$):**
  $$\frac{E_{a,\text{cat}}}{T_1} = \frac{E_{a,\text{uncat}}}{T_2}$$
- **Enthalpy-activation energy relation:** $\Delta H = E_{a,f} - E_{a,b}$ (valid for both uncatalyzed and catalyzed paths!).
- **Threshold energy:** $E_{\text{th}} = E_{\text{reactants}} + E_a$.
- **Composite / multi-step overall $E_a$ rule:**
  If overall rate constant is $k = \dfrac{k_1^a\,k_2^b}{k_3^c}$, plug $k_i = A_i e^{-E_{ai}/RT}$ and equate exponents:
  $$\boxed{E_{a,\text{overall}} = aE_{a1} + bE_{a2} - cE_{a3}}$$
  *(E.g., if $k = \sqrt{\dfrac{k_1 k_3}{k_2}}$, then $E_a = \dfrac{1}{2}(E_{a1} + E_{a3} - E_{a2})$!)*
- **Collision theory:** $k = P\,Z_{AB}\,e^{-E_a/RT}$ (so $A = P Z_{AB}$).

#### Common Mistakes & Traps
- **Forgetting the $1000\times$ conversion between $\text{kJ}$ and $\text{J}$:** $R = 8.314$ is in **$\text{J K}^{-1}\text{ mol}^{-1}$**, while $E_a$ is almost always given in **$\text{kJ mol}^{-1}$**! Always multiply $E_a$ by $1000$ before dividing by $RT$ (or divide the final answer by $1000$ to report $\text{kJ mol}^{-1}$).
- **Forgetting to convert $^\circ\text{C}$ to Kelvin:** $27^\circ\text{C}$ is **$300\text{ K}$**, NOT $27$! ($327^\circ\text{C} = 600\text{ K}$, $52^\circ\text{C} = 325\text{ K}$.)
- **Swapping slope of $\ln k$ vs $1/T$ and $\log_{10} k$ vs $1/T$:** $\ln k$ plot gives slope $-E_a/R$; $\log_{10} k$ plot gives slope $-E_a/(2.303R)$. Favorite JEE statement trap!
- **Claiming $e^{-E_a/RT}$ is the fraction with KE *less* than $E_a$:** FALSE — it is the fraction with KE **equal to or greater than** $E_a$!
- **Assuming $A$ and $E_a$ change strongly with temperature or catalyst makes $\Delta G$ negative:** Over standard JEE ranges, $A$ and $E_a$ are treated as **temperature-independent constants** (and Arrhenius works for **both** elementary and complex reactions!). And a catalyst **never** alters $\Delta H$, $\Delta G$, or $K_{\text{eq}}$.
- **Comparing two reactions' slopes ($|\text{slope}|$):** On a $\log k$ vs $1/T$ plot, the **steeper** line (larger $|\text{slope}|$) has the **higher $E_a$** and shows a **stronger** temperature dependence!

#### JEE Main Speed Shortcuts
- **Golden Magic Number $2.303 \times 8.314 = 19.15$:** When reading $\log_{10} k = C - \dfrac{B}{T}$, instantly multiply:
  $$E_a\text{ (in kJ mol}^{-1}\text{)} = B \times 0.01915 \approx \frac{B}{52.2}$$
  Example: $B = 1.5 \times 10^4 \implies E_a = 15000 \times 0.01915 = 287\text{ kJ mol}^{-1}$ in 3 seconds!
- **Multi-Step $E_a$ Exponent Jump:** Convert every rate-constant product/quotient/root straight into linear $E_a$ math: multiply $\to +$, divide $\to -$, square root $\to \times \frac{1}{2}$!
- **Same Rate Catalyzed vs Uncatalyzed:** If $k_{\text{cat}}(T_1) = k_{\text{uncat}}(T_2)$ with identical $A$, simply equate $E_{a,\text{cat}} / T_1 = E_{a,\text{uncat}} / T_2$! (Check: $300/600 = E_{a,\text{cat}}/300 \implies E_{a,\text{cat}} = 150\text{ kJ mol}^{-1}$ in 1 second!)
- **Temperature Coefficient Power Rule:** Each $+10^\circ\text{C}$ step multiplies rate by $\mu$, so for $\Delta T = 10n$, rate multiplies by $\mu^n$.

#### Diagrams

<svg viewBox="0 0 680 270" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrK85" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="#64748B"/>
    </marker>
    <marker id="arrK85g" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0.5 L5,3 L0,5.5 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrK85r" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0.5 L5,3 L0,5.5 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">Catalyst Energy Profile (Left) &amp; Maxwell-Boltzmann Distribution (Right)</text>

  <!-- Left Panel: Catalyst Energy Profile -->
  <rect x="16" y="34" width="320" height="222" rx="8" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="176" y="52" text-anchor="middle" font-size="11.2" font-weight="700" fill="#0F9D58">Effect of Positive Catalyst (Exothermic)</text>
  <line x1="48" y1="215" x2="318" y2="215" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK85)"/>
  <line x1="48" y1="215" x2="48" y2="66" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK85)"/>
  <text x="35" y="140" text-anchor="middle" font-size="9.5" fill="currentColor" transform="rotate(-90 35 140)">Potential Energy</text>
  <!-- Reactant & Product level guides -->
  <line x1="56" y1="150" x2="296" y2="150" stroke="#64748B" stroke-width="0.9" stroke-dasharray="3,3"/>
  <line x1="216" y1="188" x2="296" y2="188" stroke="#64748B" stroke-width="0.9" stroke-dasharray="3,3"/>
  <!-- Uncatalysed dashed red curve -->
  <path d="M56,150 Q168,14 282,188" fill="none" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="6,3"/>
  <!-- Catalysed solid green curve -->
  <path d="M56,150 Q168,86 282,188" fill="none" stroke="#0F9D58" stroke-width="2.6"/>
  <!-- Ea arrows -->
  <line x1="145" y1="150" x2="145" y2="87" stroke="#DC2626" stroke-width="1.5" marker-end="url(#arrK85r)"/>
  <text x="140" y="114" text-anchor="end" font-size="8.8" font-weight="700" fill="#DC2626">Eₐ (uncat)</text>
  <line x1="182" y1="150" x2="182" y2="122" stroke="#0F9D58" stroke-width="1.5" marker-end="url(#arrK85g)"/>
  <text x="188" y="139" font-size="8.8" font-weight="700" fill="#0F9D58">Eₐ' (cat)</text>
  <!-- Delta H unchanged arrow -->
  <line x1="292" y1="150" x2="292" y2="184" stroke="#B8860B" stroke-width="1.6" marker-end="url(#arrK85)"/>
  <text x="296" y="172" font-size="8.8" font-weight="700" fill="#B8860B">ΔH</text>
  <text x="260" y="142" font-size="8.2" fill="#B8860B">ΔH unchanged!</text>
  <text x="72" y="143" font-size="9" font-weight="700" fill="currentColor">Reactants</text>
  <text x="262" y="202" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">Products</text>
  <text x="176" y="236" text-anchor="middle" font-size="9.5" fill="currentColor">Reaction Coordinate (Path)</text>
  <text x="176" y="249" text-anchor="middle" font-size="8.5" fill="#64748B">Both Eₐ,f and Eₐ,b drop by the same ΔEₐ</text>

  <!-- Right Panel: Maxwell-Boltzmann Distribution -->
  <rect x="352" y="34" width="312" height="222" rx="8" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="508" y="52" text-anchor="middle" font-size="11.2" font-weight="700" fill="#2563EB">Maxwell-Boltzmann Energy Curves (T₂ &gt; T₁)</text>
  <line x1="386" y1="215" x2="646" y2="215" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK85)"/>
  <line x1="386" y1="215" x2="386" y2="66" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrK85)"/>
  <text x="372" y="140" text-anchor="middle" font-size="9" fill="currentColor" transform="rotate(-90 372 140)">Fraction of Molecules</text>
  <!-- Shaded area >= Ea for T2 (orange translucent) and T1 (blue translucent) -->
  <path d="M538,162 C558,176 582,196 632,213 L632,215 L538,215 Z" fill="#B8860B" fill-opacity="0.28"/>
  <path d="M538,191 C562,202 590,210 632,214 L632,215 L538,215 Z" fill="#2563EB" fill-opacity="0.42"/>
  <!-- T1 curve (taller, narrower, left) -->
  <path d="M386,215 C405,150 428,84 452,84 C478,84 504,174 538,191 C565,204 595,212 632,214" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <!-- T2 curve (shorter, broader, right) -->
  <path d="M386,215 C412,174 446,118 478,118 C510,118 524,151 538,162 C560,179 586,200 632,213" fill="none" stroke="#B8860B" stroke-width="2.4"/>
  <!-- Ea threshold vertical line -->
  <line x1="538" y1="80" x2="538" y2="215" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>
  <text x="538" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">Eₐ</text>
  <text x="448" y="78" text-anchor="middle" font-size="9" font-weight="700" fill="#2563EB">T₁ (cooler)</text>
  <text x="488" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#B8860B">T₂ = T₁ + 10°C</text>
  <text x="590" y="176" text-anchor="middle" font-size="8.2" font-weight="700" fill="#B8860B">Area ≈ 2×–3×</text>
  <text x="590" y="187" text-anchor="middle" font-size="8.2" fill="#B8860B">bigger at T₂!</text>
  <text x="516" y="236" text-anchor="middle" font-size="9.5" fill="currentColor">Kinetic Energy (E)</text>
  <text x="516" y="249" text-anchor="middle" font-size="8.5" fill="#64748B">Fraction ≥ Eₐ given by e⁻ᴱᵃ/ᴿᵀ</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Temperature Coefficient $+10^\circ\text{C}$ Rule)
A reaction doubles its rate for every $10^\circ\text{C}$ rise in temperature. If its rate is $0.05\text{ M s}^{-1}$ at $25^\circ\text{C}$, what is its rate at $65^\circ\text{C}$?
**Solution:**
- Temperature rise: $\Delta T = 65 - 25 = 40^\circ\text{C}$.
- Number of $10^\circ\text{C}$ intervals: $n = \dfrac{40}{10} = 4$.
- Multiplier $= 2^4 = 16$.
- New rate $= 0.05 \times 16 = \mathbf{0.80\text{ M s}^{-1}}$.

#### Example 2 (Absolute Beginner Foundation — Reading $E_a$ & $A$ From Arrhenius Equation)
For a first-order reaction $A \to B$, the rate constant (in $\text{s}^{-1}$) follows $\log_{10} k = 20.35 - \dfrac{2.47 \times 10^3}{T}$. Find the activation energy $E_a$ in $\text{kJ mol}^{-1}$ (nearest integer). ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$)
**Solution:**
- Compare directly with $\log_{10} k = \log_{10} A - \dfrac{E_a}{2.303 R}\,\dfrac{1}{T}$:
  $$\frac{E_a}{2.303 R} = 2.47 \times 10^3\text{ K}$$
- Multiply out:
  $$E_a = 2.47 \times 10^3 \times 2.303 \times 8.314\text{ J mol}^{-1} = 47{,}290\text{ J mol}^{-1} \approx \mathbf{47\text{ kJ mol}^{-1}}$$
  *(Notice the shortcut: $2.47 \times 19.15 = 47.3\text{ kJ mol}^{-1}$ directly!)*

#### Example 3 (Application — Two-Temperature Activation Energy Calculation)
The rate constant of a reaction increases **$5$ times** when temperature increases from $27^\circ\text{C}$ to $52^\circ\text{C}$. Calculate $E_a$ in $\text{kJ mol}^{-1}$ (nearest integer). ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$, $\log_{10} 5 = 0.699$)
**Solution:**
- Convert to Kelvin: $T_1 = 27 + 273 = 300\text{ K}$; $T_2 = 52 + 273 = 325\text{ K}$.
- Plug into the two-temperature equation:
  $$\log_{10}(5) = \frac{E_a}{2.303 \times 8.314}\left(\frac{325 - 300}{300 \times 325}\right) = \frac{E_a}{19.15}\left(\frac{25}{97500}\right)$$
- Solve for $E_a$:
  $$E_a = \frac{0.699 \times 19.15 \times 97500}{25} = 0.699 \times 19.15 \times 3900 = 52{,}204\text{ J mol}^{-1} \approx \mathbf{52\text{ kJ mol}^{-1}}$$

#### Example 4 (Application — Fraction of Molecules Exceeding $E_a$)
At $700\text{ K}$, a reaction has activation energy $E_a = 80.9\text{ kJ mol}^{-1}$. If the fraction of molecules possessing enough energy to react is expressed as $e^{-x}$, find the nearest integer $x$. ($R = 8.31\text{ J K}^{-1}\text{ mol}^{-1}$)
**Solution:**
- Fraction of active molecules $= e^{-E_a / RT} = e^{-x} \implies x = \dfrac{E_a}{RT}$.
- Convert $E_a = 80.9\text{ kJ mol}^{-1} = 80{,}900\text{ J mol}^{-1}$:
  $$x = \frac{80{,}900}{8.31 \times 700} = \frac{80{,}900}{5817} = 13.91 \approx \mathbf{14}$$

#### Example 5 (JEE Main Level — Reversible Catalyzed Reaction Barrier!)
For a reversible reaction $A \rightleftharpoons B$, $\Delta H_{\text{forward}} = +20\text{ kJ mol}^{-1}$ and $E_a$ of the uncatalyzed forward reaction is $300\text{ kJ mol}^{-1}$. On adding a catalyst (with same $A$), the catalyzed forward rate constant at $27^\circ\text{C}$ equals the uncatalyzed forward rate constant at $327^\circ\text{C}$. Find $E_a$ of the **catalyzed backward** reaction.
**Solution:**
- Convert temperatures: $T_1 = 27 + 273 = 300\text{ K}$; $T_2 = 327 + 273 = 600\text{ K}$.
- Equal rate constants with same $A$: $A e^{-E_{a,\text{cat}}/300R} = A e^{-300/600R} \implies$
  $$\frac{E_{a,\text{cat}}}{300} = \frac{300}{600} \implies E_{a,\text{cat, forward}} = \mathbf{150\text{ kJ mol}^{-1}}$$
- Since a catalyst never changes $\Delta H$, $\Delta H = E_{a,f} - E_{a,b}$ still holds:
  $$+20 = 150 - E_{a,\text{cat, backward}} \implies E_{a,\text{cat, backward}} = 150 - 20 = \mathbf{130\text{ kJ mol}^{-1}}$$

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** According to the general temperature-coefficient rule near room temperature, increasing the temperature of a chemical reaction by $10^\circ\text{C}$ typically multiplies the rate by:
   a) $0.5$
   b) $2$ to $3$
   c) $10$
   d) $100$

2. **[Conceptual]** In the Arrhenius equation $k = A e^{-E_a/RT}$, the factor $e^{-E_a/RT}$ physically represents the:
   a) Average molecular speed of the gas
   b) Total number of collisions occurring per second
   c) Fraction of molecules possessing kinetic energy equal to or greater than $E_a$
   d) Enthalpy change $\Delta H$ of the reaction

3. **[Conceptual]** A plot of **$\ln k$** (natural log) on the $y$-axis against $\dfrac{1}{T}$ on the $x$-axis gives a straight line with slope:
   a) $-\dfrac{E_a}{R}$
   b) $-\dfrac{E_a}{2.303R}$
   c) $+\dfrac{E_a}{R}$
   d) $\ln A$

4. **[Conceptual]** A plot of **$\log_{10} k$** on the $y$-axis against $\dfrac{1}{T}$ on the $x$-axis gives a straight line with slope:
   a) $-\dfrac{E_a}{R}$
   b) $+\dfrac{E_a}{2.303R}$
   c) $\log_{10} A$
   d) $-\dfrac{E_a}{2.303R}$

5. **[Conceptual]** What are the units of the Arrhenius pre-exponential factor $A$ in $k = A e^{-E_a/RT}$?
   a) Always $\text{J mol}^{-1}$
   b) Always identical to the units of the rate constant $k$
   c) Always dimensionless
   d) Always $\text{K}^{-1}$

6. **[Conceptual]** For any reversible chemical reaction, the enthalpy change $\Delta H$ is related to the forward ($E_{a,f}$) and backward ($E_{a,b}$) activation energies by:
   a) $\Delta H = E_{a,f} + E_{a,b}$
   b) $\Delta H = E_{a,b} - E_{a,f}$
   c) $\Delta H = E_{a,f} - E_{a,b}$
   d) $\Delta H = \dfrac{E_{a,f}}{E_{a,b}}$

7. **[Conceptual]** Which of the following quantities **is altered** by adding a positive catalyst to a chemical reaction?
   a) Activation energy ($E_a$) of the reaction pathway
   b) Enthalpy change ($\Delta H$)
   c) Gibbs energy change ($\Delta G$)
   d) Equilibrium constant ($K_{\text{eq}}$)

8. **[Conceptual]** In the collision theory equation $k = P Z_{AB} e^{-E_a/RT}$ for a bimolecular gaseous reaction, the factor **$P$** (probability or steric factor) accounts for the requirement that colliding molecules must:
   a) Have identical molar masses
   b) Be in the solid phase
   c) Have zero kinetic energy
   d) Collide with the proper spatial orientation

9. **[Conceptual]** On a Maxwell-Boltzmann kinetic energy distribution curve, raising the temperature from $T_1$ to a higher temperature $T_2$ causes the peak of the curve to:
   a) Shift left and become taller
   b) Shift right and become lower/broader, enlarging the tail area beyond $E_a$
   c) Stay in the exact same position
   d) Disappear completely

10. **[Conceptual]** If a chemical reaction (or nuclear decay) has **zero activation energy** ($E_a = 0$), then according to the Arrhenius equation, its rate constant $k$:
    a) Becomes zero at all temperatures
    b) Increases exponentially with $T$
    c) Equals $A$ and is completely independent of temperature
    d) Decreases rapidly as $T$ rises

11. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Identify the **correct** statements regarding the Arrhenius equation:
    (A) Factor $e^{-E_a/RT}$ corresponds to the fraction of molecules having kinetic energy *less* than $E_a$.
    (B) At a given temperature, lower the $E_a$, faster is the reaction.
    (C) Increase in temperature by about $10^\circ\text{C}$ doubles the rate of reaction.
    (D) Plot of $\log k$ vs $\dfrac{1}{T}$ gives a straight line with slope $= -\dfrac{E_a}{R}$.
    a) B and D Only
    b) A and B Only
    c) B and C Only
    d) A and C Only

12. **[JEE Main 2026 Jan — 24 Jan Shift 1]** At $27^\circ\text{C}$ in the presence of a catalyst, the activation energy of a reaction is lowered by $10\text{ kJ mol}^{-1}$. Assuming the frequency factor $A$ is unchanged, $\log_{10}\!\left(\dfrac{k_{\text{catalysed}}}{k_{\text{uncatalysed}}}\right)$ is: ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$)
    a) $1.741$
    b) $17.41$
    c) $3.482$
    d) $0.1741$

13. **[JEE Main 2025 Apr]** Consider the following statements related to temperature dependence of rate constants:
    (A) The Arrhenius equation holds true only for an elementary homogeneous reaction.
    (B) The unit of $A$ is the same as that of $k$ in the Arrhenius equation.
    (C) At a given temperature, a low activation energy means a fast reaction.
    (D) $A$ and $E_a$ as used in the Arrhenius equation depend strongly on temperature.
    (E) When $E_a \gg RT$, $A$ and $E_a$ become interdependent.
    Choose the correct answer:
    a) A, C and D Only
    b) B, D and E Only
    c) A and B Only
    d) B and C Only

14. **[JEE Main 2025 Apr]** For $A_2 + B_2 \rightleftharpoons 2AB$, the activation energies for the forward and backward reactions are $180$ and $200\text{ kJ mol}^{-1}$ respectively. If a catalyst lowers $E_a$ for both reactions by $100\text{ kJ mol}^{-1}$, which statement is **correct**?
    a) Catalyst does not alter the Gibbs energy change of a reaction.
    b) Catalyst can cause non-spontaneous reactions to occur.
    c) The enthalpy change for the reaction is $+20\text{ kJ mol}^{-1}$.
    d) The enthalpy change for the catalysed reaction differs from that of the uncatalysed reaction.

15. **[JEE Main 2023 Apr — 08 Apr Shift 1]** How many of the following statements are **correct**?
    (A) The stronger the temperature dependence of the rate constant, the higher is the activation energy.
    (B) If a reaction has zero activation energy, its rate is independent of temperature.
    (C) The stronger the temperature dependence of the rate constant, the smaller is the activation energy.
    (D) If there is no correlation between temperature and rate constant, it means the reaction has negative activation energy.
    a) $1$
    b) $2$
    c) $3$
    d) $4$

### Answer Key
1. b
2. c
3. a
4. d
5. b
6. c
7. a
8. d
9. b
10. c
11. c
12. a
13. d
14. a
15. b

### Step-by-Step Solutions
1. **b:** As a classic empirical guideline, a $+10^\circ\text{C}$ jump doubles or triples the reaction rate ($\mu \approx 2$–$3$).
2. **c:** The Boltzmann factor $e^{-E_a/RT}$ quantifies the fraction of molecules energetic enough ($\text{KE} \ge E_a$) to cross the barrier.
3. **a:** $\ln k = \ln A - \frac{E_a}{R}\left(\frac{1}{T}\right)$ directly shows slope $= -E_a/R$.
4. **d:** Dividing by $2.303$ to switch to base $10$ gives $\log_{10} k = \log_{10} A - \frac{E_a}{2.303R}\left(\frac{1}{T}\right)$, so slope $= -E_a/(2.303R)$.
5. **b:** Because $e^{-E_a/RT}$ is dimensionless, $A$ carries the exact same units as $k$.
6. **c:** $\Delta H = H_P - H_R = (H_{\text{TS}} - H_R) - (H_{\text{TS}} - H_P) = E_{a,f} - E_{a,b}$.
7. **a:** A catalyst provides an alternate mechanism with a lower $E_a$ (and increases $k$); thermodynamic state functions ($\Delta H, \Delta G, K_{\text{eq}}$) never change.
8. **d:** Even sufficiently energetic collisions fail if the wrong atoms bump into each other; $P$ filters for favorable orientation.
9. **b:** Higher temperature spreads molecules toward higher kinetic energies—peak shifts right and drops, while total area stays $1$ and the tail $\ge E_a$ grows dramatically.
10. **c:** Setting $E_a = 0$ gives $k = A e^0 = A$, eliminating temperature dependence completely.
11. **c:** (A) is false (it is KE $\ge E_a$, not *less* than $E_a$); (D) is false (slope of $\log_{10} k$ vs $1/T$ is $-E_a/(2.303R)$, not $-E_a/R$). Only **B and C** are correct.
12. **a:** At $T = 27 + 273 = 300\text{ K}$, $\Delta E_a = 10{,}000\text{ J mol}^{-1}$. Thus $\log_{10}(k_{\text{cat}}/k_{\text{uncat}}) = \dfrac{10{,}000}{2.303 \times 8.314 \times 300} = \dfrac{10{,}000}{5744.1} = 1.741$.
13. **d:** Arrhenius applies to both elementary and complex reactions (A false); $A$ and $E_a$ are treated as constants independent of $T$ (D false) and independent of each other (E false). Only **B and C** are correct.
14. **a:** $\Delta H = 180 - 200 = -20\text{ kJ mol}^{-1}$ (not $+20$), unchanged by catalysis. A catalyst never alters $\Delta G$ and cannot make a non-spontaneous reaction spontaneous. Only **(a)** is correct.
15. **b:** Higher $E_a$ produces a steeper $\ln k$ vs $1/T$ slope, meaning stronger $T$-dependence (**A true**, C false). Zero $E_a$ gives $k = A$, independent of $T$ (**B true**, D false). Total correct statements $= 2$.

---

## Unit-End Practice Set (40 Separate Questions — 20 Verified Non-Overlapping PYQs + 20 Practice MCQs)

### Questions

1. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Consider two first-order reactions: $A \to B$ (first) and $C \to D$ (second). For the first reaction, $k_1$ at $500\text{ K}$ is double its value at $300\text{ K}$, and at $500\text{ K}$, $50\%$ of $A$ reacts in $2\text{ hours}$. The activation energy of the second reaction is half that of the first ($E_{a2} = E_{a1}/2$). If $k_2$ at $500\text{ K}$ is double $k_1$ at $500\text{ K}$, then $k_2$ at $300\text{ K}$ equals $x \times 10^{-1}\text{ h}^{-1}$. The nearest-integer value of $x$ is:
   a) $2$
   b) $5$
   c) $7$
   d) $10$

2. **[JEE Main 2026 Jan — 24 Jan Shift 2]** The half-life of radioactive $^{65}\text{Zn}$ is $245\text{ days}$. After $x$ days, $75\%$ of the original activity remains. The nearest-integer value of $x$ is: ($\log 3 = 0.4771$, $\log 2 = 0.3010$)
   a) $61$
   b) $123$
   c) $102$
   d) $490$

3. **[JEE Main 2026 Jan — 22 Jan Shift 2]** For two reactions $A \xrightarrow{k_1} B$ and $C \xrightarrow{k_2} D$, the rate constant $k_1$ follows $\log_{10} k_1 = 14.34 - \dfrac{1.5 \times 10^4}{T/\text{K}}$. If the activation energy of $C \to D$ is $\dfrac{1}{5}$th of that of $A \to B$, then $E_{a2}$ (nearest integer, in $\text{kJ mol}^{-1}$) is: ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$)
   a) $57$
   b) $287$
   c) $115$
   d) $29$

4. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Find the temperature (in $\text{K}$, nearest integer) at which the rate constants of the following two gaseous reactions become equal:
   $X \to Y$: $k_1 = 10^6 e^{-30000/T}$ and $P \to Q$: $k_2 = 10^4 e^{-24000/T}$. ($\ln 10 = 2.303$)
   a) $651$
   b) $1000$
   c) $2605$
   d) $1303$

5. **[JEE Main 2026 Jan — 21 Jan Shift 1]** The pre-exponential factors ($A$) of two different reactions of the same order are identical. If the activation energy of the first reaction exceeds that of the second by $20\text{ kJ mol}^{-1}$, then at $300\text{ K}$, $\ln\!\left(\dfrac{k_2}{k_1}\right)$ rounded to the nearest integer is: ($R = 8.3\text{ J K}^{-1}\text{ mol}^{-1}$)
   a) $4$
   b) $8$
   c) $12$
   d) $20$

6. **[JEE Main 2025 Apr]** In $A + B \to C$, the initial concentrations satisfy $[A]_0 = 8[B]_0$. Both $A$ and $B$ disappear independently via first-order kinetics with half-lives $10\text{ min}$ and $40\text{ min}$ respectively. After how much time will $[A]_t = [B]_t$?
   a) $60\text{ min}$
   b) $80\text{ min}$
   c) $20\text{ min}$
   d) $40\text{ min}$

7. **[JEE Main 2025 Jan]** Which of the following statements is **NOT true** for radioactive decay?
   a) Decay constant increases with increase in temperature.
   b) Amount of radioactive substance remaining after three half-lives is $1/8$th of the original amount.
   c) Decay constant does not depend upon temperature.
   d) Half-life equals $\ln 2$ times the reciprocal of the decay constant.

8. **[JEE Main 2025 Jan]** Molecule $A$ converts into its isomer $B$ by first-order kinetics at $1000\text{ K}$. If the activation energy is $191.48\text{ kJ mol}^{-1}$ and the frequency factor is $A = 10^{20}\text{ s}^{-1}$, the time required for $50\%$ of $A$ to convert to $B$ (nearest integer, in picoseconds) is: ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$, $1\text{ ps} = 10^{-12}\text{ s}$)
   a) $10$
   b) $35$
   c) $69$
   d) $139$

9. **[JEE Main 2025 Jan]** Drug $X$ becomes ineffective after $50\%$ decomposition via first-order kinetics. If its concentration in a bottle drops from $16\text{ mg mL}^{-1}$ to $4\text{ mg mL}^{-1}$ in $12\text{ months}$, the expiry time of the drug is:
   a) $2\text{ months}$
   b) $6\text{ months}$
   c) $12\text{ months}$
   d) $3\text{ months}$

10. **[JEE Main 2025 Jan]** The reaction $A_2 + B_2 \to 2AB$ follows the mechanism:
    - $A_2 \rightleftharpoons A + A$ (fast equilibrium, $k_1 / k_{-1}$)
    - $A + B_2 \xrightarrow{k_2} AB + B$ (slow)
    - $A + B \to AB$ (fast)
    The overall order of the reaction is:
    a) $2$
    b) $2.5$
    c) $3$
    d) $1.5$

11. **[JEE Main 2025 Jan]** A complex reaction proceeds in three steps with rate constants $k_1, k_2, k_3$ and activation energies $60, 30, 10\text{ kJ mol}^{-1}$ respectively. If the overall rate constant is $k = \sqrt{\dfrac{k_1 k_3}{k_2}}$, the overall activation energy (in $\text{kJ mol}^{-1}$) is:
    a) $20$
    b) $40$
    c) $50$
    d) $100$

12. **[JEE Main 2024 Apr — 04 Apr Shift 1]** A multi-step transformation has overall rate constant $k = \dfrac{k_1 k_2}{k_3}$ and overall activation energy $E_a = 400\text{ kJ mol}^{-1}$. If $E_{a1} = 300\text{ kJ mol}^{-1}$ and $E_{a2} = 200\text{ kJ mol}^{-1}$, then $E_{a3}$ (in $\text{kJ mol}^{-1}$) is:
    a) $50$
    b) $200$
    c) $100$
    d) $900$

13. **[JEE Main 2024 Apr — 05 Apr Shift 1]** During kinetic study of $2A + B \to C + D$, the following initial-rate data were collected:
    - Run I: $[A] = 0.1\text{ M}$, $[B] = 0.1\text{ M}$, rate of formation of $D = 6.0 \times 10^{-3}\text{ M s}^{-1}$
    - Run II: $[A] = 0.3\text{ M}$, $[B] = 0.2\text{ M}$, rate $= 7.20 \times 10^{-2}\text{ M s}^{-1}$
    - Run III: $[A] = 0.3\text{ M}$, $[B] = 0.4\text{ M}$, rate $= 2.88 \times 10^{-1}\text{ M s}^{-1}$
    - Run IV: $[A] = 0.4\text{ M}$, $[B] = 0.1\text{ M}$, rate $= 2.40 \times 10^{-2}\text{ M s}^{-1}$
    The overall order of the reaction is:
    a) $1$
    b) $2$
    c) $3$
    d) $4$

14. **[JEE Main 2024 Apr — 06 Apr Shift 1]** The time required for $99.9\%$ completion of a first-order reaction is how many times the time required for $90\%$ completion?
    a) $2$
    b) $3$
    c) $10$
    d) $3.3$

15. **[JEE Main 2024 Jan — 01 Feb Shift 1]** The $^{14}\text{C}/^{12}\text{C}$ ratio in an ancient piece of wood is $\dfrac{1}{8}$th that of the atmosphere. If the half-life of $^{14}\text{C}$ is $5730\text{ years}$, the age of the wood sample is:
    a) $5730\text{ years}$
    b) $11460\text{ years}$
    c) $22920\text{ years}$
    d) $17190\text{ years}$

16. **[JEE Main 2024 Jan — 27 Jan Shift 1]** For $2\text{HI}(g) \to \text{H}_2(g) + \text{I}_2(g)$, the data obtained are:
    - $[\text{HI}] = 0.005\text{ M} \implies \text{Rate} = 7.5 \times 10^{-4}\text{ M s}^{-1}$
    - $[\text{HI}] = 0.01\text{ M} \implies \text{Rate} = 3.0 \times 10^{-3}\text{ M s}^{-1}$
    - $[\text{HI}] = 0.02\text{ M} \implies \text{Rate} = 1.2 \times 10^{-2}\text{ M s}^{-1}$
    The order of the reaction is:
    a) $1$
    b) $2$
    c) $3$
    d) $0$

17. **[JEE Main 2024 Jan — 30 Jan Shift 1]** The rate of a first-order reaction is $0.04\text{ mol L}^{-1}\text{ s}^{-1}$ at $10\text{ min}$ and $0.03\text{ mol L}^{-1}\text{ s}^{-1}$ at $20\text{ min}$ after initiation. The half-life of the reaction (nearest integer, in minutes) is: ($\log 2 = 0.3010$, $\log 3 = 0.4771$)
    a) $24$
    b) $12$
    c) $36$
    d) $48$

18. **[JEE Main 2023 Apr — 10 Apr Shift 1]** A molecule undergoes two independent parallel first-order reactions with half-lives $12\text{ min}$ and $3\text{ min}$ respectively. When both run simultaneously, the time taken for $50\%$ consumption of the reactant (nearest integer) is:
    a) $2\text{ min}$
    b) $5\text{ min}$
    c) $8\text{ min}$
    d) $15\text{ min}$

19. **[JEE Main 2023 Apr — 13 Apr Shift 2]** $A(g) \to 2B(g) + C(g)$ is a first-order gas reaction. Starting with pure $A$, the initial pressure of $800\text{ mm Hg}$ increased to $1600\text{ mm Hg}$ after $10\text{ min}$. The total pressure of the system after $30\text{ min}$ is:
    a) $1800\text{ mm Hg}$
    b) $2000\text{ mm Hg}$
    c) $2200\text{ mm Hg}$
    d) $2400\text{ mm Hg}$

20. **[JEE Main 2021 Feb — 26 Feb Shift 1]** An exothermic reaction $X \to Y$ has a forward activation energy of $30\text{ kJ mol}^{-1}$. If the energy change $\Delta E$ during the reaction is $-20\text{ kJ mol}^{-1}$, the activation energy for the reverse reaction is:
    a) $10\text{ kJ mol}^{-1}$
    b) $20\text{ kJ mol}^{-1}$
    c) $30\text{ kJ mol}^{-1}$
    d) $50\text{ kJ mol}^{-1}$

21. **[Practice]** For $3A + 2B \to 4C$, if the rate of formation of $C$ is $0.80\text{ mol L}^{-1}\text{ s}^{-1}$, the rate of disappearance of $A$ is:
    a) $0.20\text{ mol L}^{-1}\text{ s}^{-1}$
    b) $0.40\text{ mol L}^{-1}\text{ s}^{-1}$
    c) $0.60\text{ mol L}^{-1}\text{ s}^{-1}$
    d) $1.07\text{ mol L}^{-1}\text{ s}^{-1}$

22. **[Practice]** The rate constant of a reaction has units $\text{mol}^{-2}\text{ L}^2\text{ s}^{-1}$. What is the overall order of this reaction?
    a) $0$
    b) $1$
    c) $2$
    d) $3$

23. **[Practice]** What is the unit of the rate constant $k$ for a reaction of order $\dfrac{3}{2}$?
    a) $\text{mol}^{-1/2}\text{ L}^{1/2}\text{ s}^{-1}$
    b) $\text{mol}^{1/2}\text{ L}^{-1/2}\text{ s}^{-1}$
    c) $\text{mol}^{-3/2}\text{ L}^{3/2}\text{ s}^{-1}$
    d) $\text{mol}^{3/2}\text{ L}^{-3/2}\text{ s}^{-1}$

24. **[Practice]** For a reaction with rate law $r = k[A]^{1/2}[B]^2$, if $[A]$ is made $4$ times larger and $[B]$ is halved, the new rate becomes:
    a) $0.25$ times the original
    b) $0.5$ times the original
    c) Equal to the original
    d) $2$ times the original

25. **[Practice]** A zero-order reaction begins with $[A]_0 = 2.0\text{ M}$ and has $k = 0.05\text{ M min}^{-1}$. The time required for $75\%$ completion of the reaction is:
    a) $10\text{ min}$
    b) $20\text{ min}$
    c) $30\text{ min}$
    d) $40\text{ min}$

26. **[Practice]** A zero-order reaction has $t_{1/2} = 40\text{ s}$ when $[A]_0 = 1.0\text{ M}$. How long will it take to go to **$100\%$ completion** if started with $[A]_0 = 1.5\text{ M}$?
    a) $60\text{ s}$
    b) $80\text{ s}$
    c) $100\text{ s}$
    d) $120\text{ s}$

27. **[Practice]** A first-order reaction has a half-life of $15\text{ min}$. The time required for **$87.5\%$** of the reactant to decompose is:
    a) $30\text{ min}$
    b) $45\text{ min}$
    c) $60\text{ min}$
    d) $75\text{ min}$

28. **[Practice]** A first-order reaction has $k = 2.303 \times 10^{-3}\text{ s}^{-1}$. How many seconds are needed for $[A]$ to drop from $0.40\text{ M}$ to $0.004\text{ M}$?
    a) $2000\text{ s}$
    b) $1000\text{ s}$
    c) $3000\text{ s}$
    d) $500\text{ s}$

29. **[Practice]** In a first-order reaction, $75\%$ of the reactant disappears in $60\text{ minutes}$. The half-life ($t_{1/2}$) of this reaction is:
    a) $15\text{ min}$
    b) $20\text{ min}$
    c) $30\text{ min}$
    d) $45\text{ min}$

30. **[Practice]** Pure $\text{N}_2\text{O}_5(g)$ at initial pressure $0.40\text{ atm}$ decomposes in a closed rigid vessel via $2\text{N}_2\text{O}_5(g) \to 4\text{NO}_2(g) + \text{O}_2(g)$. At the instant when total pressure reads $0.55\text{ atm}$, the partial pressure of unreacted $\text{N}_2\text{O}_5$ is:
    a) $0.25\text{ atm}$
    b) $0.30\text{ atm}$
    c) $0.35\text{ atm}$
    d) $0.10\text{ atm}$

31. **[Practice]** For a reaction $A \to P$, the half-life drops from $40\text{ s}$ to $20\text{ s}$ when initial concentration $[A]_0$ is raised from $0.5\text{ M}$ to $1.0\text{ M}$. The order of the reaction is:
    a) $0$
    b) $1$
    c) $2$
    d) $3$

32. **[Practice]** For a **third-order** reaction ($n = 3$), doubling the initial reactant concentration changes the half-life by a factor of:
    a) $\dfrac{1}{4}$
    b) $\dfrac{1}{2}$
    c) $2$
    d) $4$

33. **[Practice]** A plot of $\log_{10} k$ versus $\dfrac{1}{T(\text{K})}$ is a straight line with slope $-2000\text{ K}$. What is the activation energy $E_a$ of the reaction? ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$)
    a) $16.6\text{ kJ mol}^{-1}$
    b) $19.1\text{ kJ mol}^{-1}$
    c) $28.4\text{ kJ mol}^{-1}$
    d) $38.3\text{ kJ mol}^{-1}$

34. **[Practice]** A reaction doubles in speed for every $10^\circ\text{C}$ rise in temperature. Raising temperature from $20^\circ\text{C}$ to $60^\circ\text{C}$ increases the reaction rate by a factor of:
    a) $8$
    b) $16$
    c) $32$
    d) $4$

35. **[Practice]** An endothermic reaction $X \to Y$ has $\Delta H = +35\text{ kJ mol}^{-1}$ and backward activation energy $E_{a,b} = 25\text{ kJ mol}^{-1}$. The forward activation energy $E_{a,f}$ is:
    a) $10\text{ kJ mol}^{-1}$
    b) $25\text{ kJ mol}^{-1}$
    c) $60\text{ kJ mol}^{-1}$
    d) $85\text{ kJ mol}^{-1}$

36. **[Practice]** An uncatalyzed reaction has $E_{a,f} = 120\text{ kJ mol}^{-1}$ and $\Delta H = -40\text{ kJ mol}^{-1}$. Adding a positive catalyst lowers $E_{a,f}$ to $80\text{ kJ mol}^{-1}$. What are $\Delta H$ and $E_{a,b}$ for the catalyzed pathway?
    a) $\Delta H = -40\text{ kJ mol}^{-1}$ and $E_{a,b} = 120\text{ kJ mol}^{-1}$
    b) $\Delta H = -40\text{ kJ mol}^{-1}$ and $E_{a,b} = 40\text{ kJ mol}^{-1}$
    c) $\Delta H = 0\text{ kJ mol}^{-1}$ and $E_{a,b} = 80\text{ kJ mol}^{-1}$
    d) $\Delta H = -80\text{ kJ mol}^{-1}$ and $E_{a,b} = 160\text{ kJ mol}^{-1}$

37. **[Practice]** Which statement regarding the **collision theory** of bimolecular gaseous reactions is **incorrect**?
    a) Colliding molecules must possess kinetic energy at least equal to the threshold energy.
    b) Proper spatial orientation during collision is necessary for products to form.
    c) The frequency factor $A$ is related to collision frequency $Z$ and steric factor $P$ by $A = PZ$.
    d) Every collision between reactant molecules successfully forms product molecules.

38. **[Practice]** For a reversible reaction at equilibrium ($K_{\text{eq}} = k_f / k_b$), adding a positive catalyst causes:
    a) Only $k_f$ to increase, shifting equilibrium toward products
    b) Both $k_f$ and $k_b$ to increase by the same factor, keeping $K_{\text{eq}}$ unchanged
    c) Only $k_b$ to decrease, raising $K_{\text{eq}}$
    d) $K_{\text{eq}}$ to double at constant temperature

39. **[Practice]** The rate constant of a reaction increases from $10^{-3}\text{ s}^{-1}$ at $300\text{ K}$ to $10^{-2}\text{ s}^{-1}$ at $310\text{ K}$. What is its approximate activation energy $E_a$? ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$)
    a) $53\text{ kJ mol}^{-1}$
    b) $89\text{ kJ mol}^{-1}$
    c) $178\text{ kJ mol}^{-1}$
    d) $356\text{ kJ mol}^{-1}$

40. **[Practice]** Two reactions have the same pre-exponential factor $A$ and run at $400\text{ K}$, with $E_{a,1} = 80\text{ kJ mol}^{-1}$ and $E_{a,2} = 40\text{ kJ mol}^{-1}$. Which statement is true?
    a) Reaction $2$ is faster because a smaller $E_a$ produces a larger active-molecule fraction $e^{-E_a/RT}$.
    b) Reaction $1$ is faster because larger $E_a$ speeds up collisions.
    c) Both proceed at the exact same speed because $A$ and $T$ are identical.
    d) Neither reaction can occur at $400\text{ K}$.

### Answer Key
1. b
2. c
3. a
4. d
5. b
6. d
7. a
8. c
9. b
10. d
11. a
12. c
13. c
14. b
15. d
16. b
17. a
18. a
19. c
20. d
21. c
22. d
23. a
24. b
25. c
26. d
27. b
28. a
29. c
30. b
31. c
32. a
33. d
34. b
35. c
36. a
37. d
38. b
39. c
40. a

### Detailed Explanations
1. **b:** $\ln\frac{k_1(500)}{k_1(300)} = \ln 2 = \frac{E_{a1}}{R}\left(\frac{1}{300}-\frac{1}{500}\right)$. Since $E_{a2} = E_{a1}/2$, $\ln\frac{k_2(500)}{k_2(300)} = \frac{1}{2}\ln 2 = \ln\sqrt{2} \implies k_2(300) = \frac{k_2(500)}{\sqrt{2}}$. Also $k_1(500) = \frac{\ln 2}{2}\text{ h}^{-1}$ and $k_2(500) = 2k_1(500) = \ln 2$. Thus $k_2(300) = \frac{0.693}{1.414} = 0.490 = 4.9 \times 10^{-1}\text{ h}^{-1}$, so nearest integer $x = 5$.
2. **c:** $0.75 = (1/2)^{x/245} \implies \log(3/4) = \frac{x}{245}\log(1/2) \implies x = 245 \times \frac{2(0.3010) - 0.4771}{0.3010} = 245 \times \frac{0.1249}{0.3010} = 101.68 \approx 102\text{ days}$.
3. **a:** $\frac{E_{a1}}{2.303 R} = 1.5 \times 10^4\text{ K} \implies E_{a1} = 1.5 \times 10^4 \times 2.303 \times 8.314 = 287.2\text{ kJ mol}^{-1}$. Thus $E_{a2} = 287.2 / 5 = 57.4 \approx 57\text{ kJ mol}^{-1}$.
4. **d:** Setting $k_1 = k_2$: $10^6 e^{-30000/T} = 10^4 e^{-24000/T} \implies 100 = e^{6000/T} \implies \ln 100 = \frac{6000}{T}$. Since $\ln 100 = 2 \times 2.303 = 4.606$, $T = \frac{6000}{4.606} = 1302.6 \approx 1303\text{ K}$.
5. **b:** $\ln\frac{k_2}{k_1} = \frac{E_{a1} - E_{a2}}{RT} = \frac{20000}{8.3 \times 300} = \frac{20000}{2490} = 8.03 \approx 8$.
6. **d:** $[A]_t = [B]_t \implies \frac{[A]_0}{[B]_0} = 8 = 2^3 = e^{(k_A - k_B)t} \implies 3\ln 2 = \ln 2\left(\frac{1}{10} - \frac{1}{40}\right)t \implies 3 = \frac{3}{40}t \implies t = 40\text{ min}$. *(Check: after $40\text{ min}$, $A$ drops through $4$ half-lives to $[A]_0/16 = 8[B]_0/16 = [B]_0/2$, and $B$ drops through $1$ half-life to $[B]_0/2$. Exact match!)*
7. **a:** Radioactive decay is a nuclear process with zero activation energy; its decay constant is **completely independent** of temperature, making (a) false.
8. **c:** $k = 10^{20} e^{-191480/(8.314 \times 1000)} = 10^{20} e^{-23.03} \approx 10^{20} \times 10^{-10} = 10^{10}\text{ s}^{-1}$. Then $t_{1/2} = \frac{0.693}{10^{10}} = 6.93 \times 10^{-11}\text{ s} = 69.3\text{ ps} \approx 69\text{ ps}$. (Using exact $e^{-23.031}$ gives $69.7\text{ ps}$.)
9. **b:** $16 \to 8 \to 4\text{ mg mL}^{-1}$ represents **two** half-lives taking $12\text{ months}$, so $t_{1/2} = 6\text{ months}$. Since the drug expires at $50\%$ decomposition, expiry $= 6\text{ months}$.
10. **d:** From the slow step, $r = k_2[A][B_2]$. From the fast equilibrium, $K = k_1/k_{-1} = [A]^2/[A_2] \implies [A] = \sqrt{K}\,[A_2]^{1/2}$. Substituting gives $r = k_2\sqrt{K}\,[A_2]^{1/2}[B_2]^1 \implies$ order $= 0.5 + 1 = 1.5$.
11. **a:** For $k = k_1^{1/2} k_3^{1/2} k_2^{-1/2}$, equating Arrhenius exponents gives $E_a = \frac{1}{2}(E_{a1} + E_{a3} - E_{a2}) = \frac{1}{2}(60 + 10 - 30) = 20\text{ kJ mol}^{-1}$.
12. **c:** From $k = k_1 k_2 / k_3$, $E_a = E_{a1} + E_{a2} - E_{a3} \implies 400 = 300 + 200 - E_{a3} \implies E_{a3} = 100\text{ kJ mol}^{-1}$.
13. **c:** Comparing Runs IV and I ($[B]=0.1$ fixed): $2.40\times10^{-2}/(6.0\times10^{-3}) = 4 = (0.4/0.1)^x \implies x = 1$. Comparing Runs III and II ($[A]=0.3$ fixed): $2.88\times10^{-1}/(7.20\times10^{-2}) = 4 = (0.4/0.2)^y \implies y = 2$. Overall order $= 1 + 2 = 3$.
14. **b:** $t_{99.9\%} = \frac{2.303}{k}\log(10^3) = 3\left(\frac{2.303}{k}\right) = 3\,t_{90\%}$.
15. **d:** $\frac{1}{8} = \left(\frac{1}{2}\right)^3 \implies 3$ half-lives have elapsed. Age $= 3 \times 5730 = 17190\text{ years}$.
16. **b:** Doubling $[\text{HI}]$ from $0.005$ to $0.01$ quadruples rate ($3.0\times10^{-3}/(7.5\times10^{-4}) = 4 = 2^2$), so order $= 2$.
17. **a:** For first order, $r_1/r_2 = [A]_1/[A]_2 = 4/3$, so $k = \frac{2.303}{10}\log(4/3)$ and $t_{1/2} = 10 \times \frac{\log 2}{\log 4 - \log 3} = 10 \times \frac{0.3010}{0.6020 - 0.4771} = \frac{3.010}{0.1249} = 24.1 \approx 24\text{ min}$.
18. **a:** Parallel first-order shortcut: $\frac{1}{t_{1/2,\text{eff}}} = \frac{1}{12} + \frac{1}{3} = \frac{5}{12} \implies t_{1/2,\text{eff}} = \frac{12}{5} = 2.4 \approx 2\text{ min}$.
19. **c:** $P_t = P_0 + 2x$; at $10\text{ min}$, $1600 = 800 + 2x \implies x = 400$, so $P_A = 400 = P_0/2 \implies t_{1/2} = 10\text{ min}$. At $30\text{ min}$ ($3$ half-lives), $P_A = 800/8 = 100\text{ mm Hg}$, so reacted $y = 700\text{ mm Hg}$, and total pressure $= 800 + 2(700) = 2200\text{ mm Hg}$.
20. **d:** $\Delta H = E_{a,f} - E_{a,b} \implies -20 = 30 - E_{a,b} \implies E_{a,b} = 50\text{ kJ mol}^{-1}$.
21. **c:** Using coefficient ratio shortcut: $\text{Rate}(A) = 0.80 \times \frac{3}{4} = 0.60\text{ mol L}^{-1}\text{ s}^{-1}$.
22. **d:** Instant order shortcut: $(\text{power of L}) + 1 = 2 + 1 = 3$ (third order).
23. **a:** $\text{mol}^{1-3/2}\text{ L}^{3/2-1}\text{ s}^{-1} = \text{mol}^{-1/2}\text{ L}^{1/2}\text{ s}^{-1}$.
24. **b:** Factor $= (4)^{1/2}(1/2)^2 = 2 \times \frac{1}{4} = 0.5\times$.
25. **c:** $75\%$ of $2.0\text{ M}$ is $1.5\text{ M}$ drop. Zero order: $t = \frac{1.5}{0.05} = 30\text{ min}$.
26. **d:** At $[A]_0 = 1.0\text{ M}$, $t_{1/2} = 40\text{ s} \implies k = \frac{1.0}{2(40)} = 0.0125\text{ M s}^{-1}$. Starting at $1.5\text{ M}$, $t_{100\%} = \frac{1.5}{0.0125} = 120\text{ s}$.
27. **b:** $87.5\%$ decomposed leaves $12.5\% = 1/8 = (1/2)^3$, i.e., $3$ half-lives $= 3 \times 15 = 45\text{ min}$.
28. **a:** $t = \frac{2.303}{2.303 \times 10^{-3}}\log\frac{0.40}{0.004} = 1000 \times \log(100) = 1000 \times 2 = 2000\text{ s}$.
29. **c:** For first order, $t_{75\%} = 2\,t_{50\%} \implies t_{50\%} = 60/2 = 30\text{ min}$.
30. **b:** Let $2x$ be drop of $\text{N}_2\text{O}_5$: $P_{\text{N}_2\text{O}_5} = 0.40 - 2x$, $P_{\text{NO}_2} = 4x$, $P_{\text{O}_2} = x$. Total $P_t = 0.40 + 3x = 0.55 \implies 3x = 0.15 \implies x = 0.05\text{ atm}$. Thus $P_{\text{N}_2\text{O}_5} = 0.40 - 0.10 = 0.30\text{ atm}$.
31. **c:** $t_{1/2} \propto [A]_0^{1-n}$: doubling $[A]_0$ halves $t_{1/2}$ ($\frac{20}{40} = 2^{1-n} \implies 1 - n = -1 \implies n = 2$).
32. **a:** For $n = 3$, $t_{1/2} \propto [A]_0^{1-3} = [A]_0^{-2}$, so doubling $[A]_0$ scales $t_{1/2}$ by $2^{-2} = 1/4$.
33. **d:** Slope $= -\frac{E_a}{2.303R} = -2000 \implies E_a = 2000 \times 2.303 \times 8.314 = 38{,}294\text{ J mol}^{-1} \approx 38.3\text{ kJ mol}^{-1}$.
34. **b:** $\Delta T = 60 - 20 = 40^\circ\text{C} \implies 4$ intervals of $10^\circ\text{C} \implies$ rate multiplies by $2^4 = 16$.
35. **c:** $\Delta H = E_{a,f} - E_{a,b} \implies +35 = E_{a,f} - 25 \implies E_{a,f} = 60\text{ kJ mol}^{-1}$.
36. **a:** Catalyst never changes $\Delta H$, so $\Delta H = -40\text{ kJ mol}^{-1}$. Then $-40 = 80 - E_{a,b} \implies E_{a,b} = 120\text{ kJ mol}^{-1}$. *(Check: lowered by $40$ from uncatalyzed $E_{a,b} = 160\text{ kJ mol}^{-1}$!)*
37. **d:** Only *effective* collisions (meeting both energy $\ge E_{\text{th}}$ and proper orientation) produce products, so (d) is incorrect.
38. **b:** A catalyst lowers $E_{a,f}$ and $E_{a,b}$ equally, boosting both $k_f$ and $k_b$ by the same factor $e^{\Delta E_a/RT}$, leaving $K_{\text{eq}} = k_f/k_b$ unchanged.
39. **c:** $\log_{10}\frac{10^{-2}}{10^{-3}} = 1 = \frac{E_a}{2.303 \times 8.314}\left(\frac{10}{300 \times 310}\right) \implies E_a = 19.15 \times 9300 = 178{,}095\text{ J mol}^{-1} \approx 178\text{ kJ mol}^{-1}$.
40. **a:** Because $k = A e^{-E_a/RT}$, smaller $E_a$ makes the negative exponent less negative, dramatically raising the active fraction $e^{-E_a/RT}$ and making Reaction 2 much faster.
