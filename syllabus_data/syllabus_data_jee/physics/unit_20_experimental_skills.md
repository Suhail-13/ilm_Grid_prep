# Unit 20: Experimental Skills (Sequence 20 of 20 — Official Unit 20)

> **Prerequisite Note:** This final unit integrates measurement precision, error propagation (Unit 01), mechanics (Units 03, 07, 10), electricity (Unit 12), optics (Unit 16), and semiconductor diodes (Unit 19) across all **18 official JEE Main 2027 Experimental Skills**. Every instrument formula, zero-error sign rule, and lab precaution is explained cleanly from first principles with zero skipped steps.

## Complete List of JEE Main Topics in Unit 20

- **Topic 20.1:** Vernier Callipers, Screw Gauge & Spherometer — Least Count, Zero Error & Reading Accuracy
- **Topic 20.2:** Mechanics & Waves Labs — Simple Pendulum, Metre Scale Moments, Young's Modulus, Capillary Rise, Viscosity & Resonance Tube
- **Topic 20.3:** Thermal & Optics Labs — Calorimetry Specific Heat, Concave Mirror/Convex Lens Parallax, Prism Deviation & Travelling Microscope Refractive Index
- **Topic 20.4:** Electricity Labs — Ohm's Law, Metre Bridge Resistivity & Galvanometer Resistance by Half-Deflection Method
- **Topic 20.5:** Semiconductor Labs & Component Identification — $p$-$n$ Junction Diode, Zener Diode Characteristics & Multimeter Identification

*(Syllabus Scope Note: Strictly aligned to the official JEE Main 2027 Physics syllabus covering all 18 prescribed laboratory experiments. Potentiometer experiments are excluded per the trimmed JEE Main syllabus.)*

---

## Topic 20.1: Vernier Callipers, Screw Gauge & Spherometer — Least Count & Zero Error

### Full Detailed Explanation

#### Everyday Intuition

A plastic classroom ruler measures down to $1\ \text{mm}$. Try measuring the thickness of a hair or a thin copper wire with it—impossible! That is where two clever magnifying rulers step in:

- **Vernier callipers** place a sliding auxiliary scale beside a main ruler so $N$ Vernier divisions match $(N - 1)$ main divisions, sharpening readings down to **$0.1\ \text{mm}$ or $0.02\ \text{mm}$**!
- **Screw gauge** (micrometer) turns a precision bolt thread where one full spin advances only $1\ \text{mm}$ (the **pitch**), divided around a $100$-mark drum—letting you read down to **$0.01\ \text{mm}$** (a fifth the width of a human hair)!

#### Step-by-Step Concept Mechanism

1. **Vernier Callipers:**
   - **Standard Least Count (Vernier Constant):** If $n$ Vernier Scale Divisions (VSD) coincide with $m$ Main Scale Divisions (MSD) (usually $m = n - 1$):
     $$n\,\text{VSD} = m\,\text{MSD} \implies 1\,\text{VSD} = \frac{m}{n}\,\text{MSD}$$
     $$\text{LC} = 1\,\text{MSD} - 1\,\text{VSD} = \left(1 - \frac{m}{n}\right)\text{MSD}$$
     (For the classic $10\,\text{VSD} = 9\,\text{MSD}$ with $1\,\text{MSD} = 1\ \text{mm}$: $\text{LC} = 0.1\ \text{mm} = 0.01\ \text{cm}$.)
   - **Observed Reading:** $\text{MSR} + (\text{VSC} \times \text{LC})$.
   - **Zero Error (Jaws tightly closed):**
     - **Positive Zero Error:** Vernier zero sits to the **RIGHT** of Main zero! Zero error $= +(\text{coinciding mark} \times \text{LC})$.
     - **Negative Zero Error:** Vernier zero sits to the **LEFT** of Main zero! Zero error $= -(n - \text{coinciding mark}) \times \text{LC}$.
   - **Universal Golden Correction Rule:**
     $$\text{True Reading} = \text{Observed Reading} - (\text{Zero Error with sign!})$$

2. **Screw Gauge (Micrometer):**
   - **Pitch:** Linear distance moved along the main scale per **one complete rotation** of the circular drum:
     $$\text{Pitch} = \frac{\text{Distance moved}}{\text{Number of full rotations}}$$
   - **Least Count:**
     $$\text{LC} = \frac{\text{Pitch}}{\text{Total divisions on circular scale}}$$
   - **Observed Reading:** $\text{PSR} + (\text{CSR} \times \text{LC})$.
   - **Zero Error (Studs tightly touching):**
     - **Positive Zero Error:** Circular zero lies **BELOW** the horizontal reference (pitch) line! $e = +(\text{CSR}_0 \times \text{LC})$.
     - **Negative Zero Error:** Circular zero lies **ABOVE** the horizontal reference line! $e = -(N - \text{CSR}_0) \times \text{LC}$ (equivalently $-(\text{divisions above}) \times \text{LC}$).
   - **True Reading:** $\text{Observed Reading} - (\text{Zero Error with sign!})$.

3. **Spherometer:**
   - Used to measure **radius of curvature $R$** of convex/concave spherical surfaces and **thickness of thin plates** (cannot measure optical properties like specific rotation of liquids!).
   - Formula: $R = \frac{l^2}{6h} + \frac{h}{2}$, where $l =$ mean distance between legs and $h =$ sagitta height.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Zero Error Sign Rules: Vernier Callipers (Left) &amp; Screw Gauge (Right)</text>
  <!-- Left: Vernier positive vs negative -->
  <rect x="35" y="48" width="270" height="162" rx="6" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.4"/>
  <text x="170" y="70" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">Vernier Callipers</text>
  <!-- Positive ZE -->
  <line x1="65" y1="100" x2="275" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <line x1="90" y1="88" x2="90" y2="100" stroke="currentColor" stroke-width="2"/>
  <line x1="112" y1="100" x2="112" y2="114" stroke="#DC2626" stroke-width="2"/>
  <text x="90" y="83" text-anchor="middle" font-size="9" fill="currentColor">0 (MS)</text>
  <text x="112" y="126" text-anchor="middle" font-size="9" fill="#DC2626">0 (VS right)</text>
  <text x="205" y="114" font-size="9.5" font-weight="bold" fill="#DC2626">+ve ZE (subtract!)</text>
  <!-- Negative ZE -->
  <line x1="65" y1="162" x2="275" y2="162" stroke="currentColor" stroke-width="1.8"/>
  <line x1="112" y1="150" x2="112" y2="162" stroke="currentColor" stroke-width="2"/>
  <line x1="90" y1="162" x2="90" y2="176" stroke="#0F9D58" stroke-width="2"/>
  <text x="112" y="145" text-anchor="middle" font-size="9" fill="currentColor">0 (MS)</text>
  <text x="90" y="188" text-anchor="middle" font-size="9" fill="#0F9D58">0 (VS left)</text>
  <text x="205" y="176" font-size="9.5" font-weight="bold" fill="#0F9D58">-ve ZE (add!)</text>
  <!-- Right: Screw Gauge -->
  <rect x="335" y="48" width="270" height="162" rx="6" fill="#B8860B" fill-opacity="0.08" stroke="#B8860B" stroke-width="1.4"/>
  <text x="470" y="70" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#B8860B">Screw Gauge Drum</text>
  <!-- Pitch line positive -->
  <line x1="365" y1="100" x2="500" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <text x="508" y="103" font-size="9" fill="currentColor">Ref line</text>
  <text x="488" y="118" font-size="9.5" font-weight="bold" fill="#DC2626">0 BELOW =&gt; +ve ZE</text>
  <!-- Pitch line negative -->
  <line x1="365" y1="162" x2="500" y2="162" stroke="currentColor" stroke-width="1.8"/>
  <text x="508" y="165" font-size="9" fill="currentColor">Ref line</text>
  <text x="488" y="152" font-size="9.5" font-weight="bold" fill="#0F9D58">0 ABOVE =&gt; -ve ZE</text>
  <text x="320" y="229" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">TRUE READING = OBSERVED READING − (ZERO ERROR WITH SIGN)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Vernier LC:** $\text{LC} = 1\,\text{MSD} - 1\,\text{VSD} = \frac{1\,\text{MSD}}{N}$ (for standard $N\,\text{VSD} = (N-1)\,\text{MSD}$).
- **Screw gauge LC:** $\text{LC} = \frac{\text{Pitch}}{\text{Total circular divisions}}$.
- **True reading:** $\text{MSR} + (\text{Aux} \times \text{LC}) - \text{Zero Error}$.
- **Spherometer radius:** $R = \frac{l^2}{6h} + \frac{h}{2}$.

#### Common Mistakes & Traps

- **Trap 1: Adding positive zero error instead of subtracting!** If positive zero error exists, the instrument already starts above zero, so observed readings are **too large** — ALWAYS subtract $+e$!
- **Trap 2: Forgetting to subtract $(N - \text{mark})$ for negative zero error.** If the 96th mark coincides (zero is 4 marks above pitch line on a 100-div drum), negative error is $-4 \times \text{LC}$ (NOT $-96 \times \text{LC}$)!
- **Trap 3: Mixing mm and cm!** Always convert MSD, LC, and zero error into **the exact same unit** before adding/subtracting!

#### JEE Main Speed Shortcuts

- **Screw gauge drum above/below mnemonic:** **"BELOW = + (Plus)"**, **"ABOVE = − (Minus)"**. Simply memorize **B**elow **P**ositive (**BP**)!
- **Non-standard Vernier $(n+1)\,\text{VSD} = n\,\text{MSD}$:** Immediately $\text{LC} = \frac{m}{n+1}$ (where $m = 1\,\text{MSD}$)!

### Solved Examples (Topic 20.1)

#### Example 1
A screw gauge has pitch $0.5\ \text{mm}$ and $50$ circular divisions. When studs touch, zero sits $4$ divisions *below* the reference line. For a wire, PSR $= 2.5\ \text{mm}$ and CSR $= 28$. Find the wire diameter.

**Solution:**
1. $\text{LC} = \frac{0.5}{50} = 0.01\ \text{mm}$.
2. Zero error (below $\implies +$): $e = +4(0.01) = +0.04\ \text{mm}$.
3. Observed $= 2.5 + 28(0.01) = 2.78\ \text{mm}$.
4. True diameter $= 2.78 - 0.04 = 2.74\ \text{mm}$.

#### Example 2
In a Vernier calliper, $25\,\text{VSD} = 24\,\text{MSD}$, and $1\ \text{cm}$ on the main scale holds $20$ divisions. Calculate the least count in cm.

**Solution:**
1. $1\,\text{MSD} = \frac{1\ \text{cm}}{20} = 0.05\ \text{cm}$.
2. $\text{LC} = \frac{1\,\text{MSD}}{25} = \frac{0.05}{25} = 0.002\ \text{cm}$.

#### Example 3
A spherometer has leg separation $l = 6\ \text{cm}$ and measures sagitta $h = 0.5\ \text{cm}$ on a curved mirror. Find the radius of curvature $R$.

**Solution:**
1. $R = \frac{l^2}{6h} + \frac{h}{2} = \frac{36}{3} + 0.25 = 12.25\ \text{cm}$.

#### Example 4
A Vernier calliper shows negative zero error: when jaws touch, Vernier zero is left of main zero and the 7th mark (out of 10) coincides. Find the zero error if $\text{LC} = 0.01\ \text{cm}$.

**Solution:**
1. Negative error uses $(10 - 7) = 3$ divisions: $e = -3(0.01) = -0.03\ \text{cm}$.

#### Example 5
If $n$ MSD equals $(n + 1)$ VSD with $1\,\text{MSD} = 1\ \text{mm}$, find the least count.

**Solution:**
1. $1\,\text{VSD} = \frac{n}{n+1}\ \text{mm}$.
2. $\text{LC} = 1 - \frac{n}{n+1} = \frac{1}{n+1}\ \text{mm}$.

### Try These (Topic 20.1)

1. **[Conceptual]** The least count of a screw gauge having pitch $1\ \text{mm}$ and $100$ divisions on its circular scale is:
a) $0.1\ \text{mm}$
b) $0.01\ \text{mm}$
c) $0.001\ \text{mm}$
d) $0.02\ \text{mm}$

2. **[Conceptual]** In a Vernier calliper with positive zero error, the observed reading is always:
a) Equal to the true reading
b) Less than the true reading
c) Greater than the true reading
d) Zero

3. **[Conceptual]** When studs of a screw gauge touch, if the zero of the circular scale lies **above** the horizontal pitch line, the zero error is:
a) Zero
b) Positive
c) Negative
d) Infinite

4. **[Conceptual]** Backlash error in a screw gauge occurs due to:
a) Bending of jaws
b) Wear and tear / looseness in the threads when reversing rotation direction
c) Parallax while viewing
d) Temperature expansion

5. **[Conceptual]** Which error is avoided by rotating the screw gauge always in one single direction (tightening with the ratchet)?
a) Zero error
b) Backlash error
c) Random air drag
d) Index error

6. **[Conceptual]** A reading recorded as $2.45\ \text{cm}$ implies an expected instrument least count of:
a) $1\ \text{cm}$
b) $0.1\ \text{cm}$
c) $0.01\ \text{cm}$
d) $0.001\ \text{cm}$

7. **[Conceptual]** If $1\,\text{MSD} = 1\ \text{mm}$ and $20\,\text{VSD} = 19\,\text{MSD}$, the Vernier constant is:
a) $0.1\ \text{mm}$
b) $0.05\ \text{mm}$
c) $0.02\ \text{mm}$
d) $0.01\ \text{mm}$

8. **[Conceptual]** When the jaws of a Vernier calliper touch, if the zero of the Vernier scale sits to the left of main zero, we must ____ the magnitude of zero error from the observed reading.
a) Subtract
b) Add
c) Multiply
d) Divide

9. **[Conceptual]** A screw gauge measures a plate whose thickness is $0.35\ \text{mm}$ with least count $0.01\ \text{mm}$. The maximum fractional error in one measurement is:
a) $1/35$
b) $1/100$
c) $0.35$
d) $35$

10. **[Conceptual]** What physical formula gives the radius of curvature $R$ measured by a spherometer?
a) $R = l^2/(2h)$
b) $R = l^2/(6h) + h/2$
c) $R = 6h/l^2$
d) $R = l^2 h / 6$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** In a screw gauge, the zero of the circular scale lies $3$ divisions above the horizontal pitch line when the studs touch. If pitch scale reading is $1\ \text{mm}$ and circular scale reading is $51$, the correct thickness of the sheet is: ($\text{LC} = 0.01\ \text{mm}$)
a) $1.50\ \text{mm}$
b) $1.48\ \text{mm}$
c) $1.54\ \text{mm}$
d) $1.51\ \text{mm}$

12. **[JEE Main 2026 Jan — 28 Jan Shift 2]** In an experiment, a set of readings are obtained as $1.24\ \text{mm}, 1.25\ \text{mm}, 1.23\ \text{mm}, 1.21\ \text{mm}$. The expected least count of the instrument used is:
a) $0.001\ \text{mm}$
b) $0.1\ \text{mm}$
c) $0.01\ \text{mm}$
d) $0.05\ \text{mm}$

13. **[JEE Main 2026 Jan — 24 Jan Shift 2]** In a Vernier callipers, $50$ Vernier scale divisions equal $48$ main scale divisions. If $1\,\text{MSD} = 0.05\ \text{mm}$, the least count of the Vernier callipers is:
a) $0.005\ \text{mm}$
b) $0.05\ \text{mm}$
c) $0.002\ \text{mm}$
d) $0.02\ \text{mm}$

14. **[JEE Main 2026 Jan — 28 Jan Shift 1]** When both jaws of Vernier callipers touch, zero of the Vernier scale is right of the zero of the main scale and the 4th mark coincides. While measuring a cylinder, MSR shows $15$ divisions ($1\,\text{MSD} = 1\ \text{mm}$) and 5th Vernier division coincides. The measured length is: ($\text{LC} = 0.1\ \text{mm}$)
a) $15.5\ \text{mm}$
b) $15.9\ \text{mm}$
c) $15.1\ \text{mm}$
d) $15.4\ \text{mm}$

15. **[JEE Main 2025 Apr]** For determining refractive index of a glass slab, a travelling microscope has $300$ equal main-scale divisions equal to $15\ \text{cm}$. Its Vernier has $25$ divisions equal to $24$ main-scale divisions. The least count (in cm) is:
a) $0.001$
b) $0.002$
c) $0.0005$
d) $0.0025$

### Answer Key (Topic 20.1)

1. b
2. c
3. c
4. b
5. b
6. c
7. b
8. b
9. a
10. b
11. c
12. c
13. c
14. c
15. b

### Step-by-Step Solutions (Topic 20.1)

1. **b:** $\text{LC} = 1/100 = 0.01\ \text{mm}$.
2. **c:** Positive zero error shifts readings upward, making observed value larger than actual.
3. **c:** Circular zero above the reference line defines negative zero error.
4. **b:** Mechanical play inside screw threads creates dead-zone lag upon reversal (backlash error).
5. **b:** Approaching the reading strictly from one rotation direction eliminates thread-play backlash.
6. **c:** Two decimal places in cm imply $0.01\ \text{cm}$ least count.
7. **b:** $\text{LC} = 1/20 = 0.05\ \text{mm}$.
8. **b:** Subtracting a negative zero error is equivalent to adding its magnitude.
9. **a:** $\Delta t / t = 0.01 / 0.35 = 1/35$.
10. **b:** Standard spherometer curvature formula $R = \frac{l^2}{6h} + \frac{h}{2}$.
11. **c:** Zero $3$ divisions above pitch line $\implies e = -0.03\ \text{mm}$. True $= 1 + 0.51 - (-0.03) = 1.54\ \text{mm}$.
12. **c:** All readings are resolved to $0.01\ \text{mm}$ increments.
13. **c:** $1\,\text{VSD} = \frac{48}{50}(0.05) = 0.048\ \text{mm}$. $\text{LC} = 0.05 - 0.048 = 0.002\ \text{mm}$.
14. **c:** Positive zero error $e = +4(0.1) = +0.4\ \text{mm}$. Observed $= 15 + 5(0.1) = 15.5\ \text{mm}$. True $= 15.5 - 0.4 = 15.1\ \text{mm}$.
15. **b:** $1\,\text{MSD} = 15/300 = 0.05\ \text{cm}$. $\text{LC} = (1/25)(0.05) = 0.002\ \text{cm}$.

---

## Topic 20.2: Mechanics & Sound Labs — Pendulum, Metre Scale, Young's Modulus, Capillary, Viscosity & Resonance Tube

### Full Detailed Explanation

#### Everyday Intuition

Physics experiments turn textbook equations into real ruler-and-stopwatch measurements! Every single JEE mechanics lab measures a simple physical curve—like plotting $L$ against $T^2$ for a pendulum to extract Earth's gravity $g$, listening for a loud hum over a water-filled tube (**resonance tube**) to measure the speed of sound, or dropping a tiny steel ball through thick glycerin to measure fluid drag (**viscosity**).

#### Step-by-Step Concept Mechanism

1. **Simple Pendulum (Energy Dissipation & $g$):**
   - Time period: $T = 2\pi\sqrt{\frac{l}{g}} \implies g = \frac{4\pi^2 l}{T^2}$.
   - **Plot $l$ vs $T^2$:** Straight line through origin with slope $= \frac{g}{4\pi^2}$.
   - **Maximum percentage error in $g$:** $\frac{\Delta g}{g} = \frac{\Delta l}{l} + 2\frac{\Delta T}{T}$ (note: timing $N$ oscillations with resolution $\Delta t$ gives $\frac{\Delta T}{T} = \frac{\Delta t}{t}$!).
   - **Amplitude decay (energy dissipation):** Total energy $E \propto A^2$ decays exponentially with time due to air drag.

2. **Metre Scale (Principle of Moments):**
   - Balance a uniform metre scale at its centre of gravity ($50\ \text{cm}$ mark); hang known mass $m_1$ at distance $d_1$ and unknown $m_2$ at $d_2$:
     $$m_1 g d_1 = m_2 g d_2 \implies m_2 = m_1 \frac{d_1}{d_2}$$

3. **Young's Modulus ($Y$) of a Wire (Searle's Apparatus):**
   - Hang load $Mg$ on wire of length $L$ and diameter $d$ (measured by screw gauge!):
     $$Y = \frac{F/A}{\Delta L/L} = \frac{4 M g L}{\pi d^2 \Delta L}$$
   - **Material property:** $Y$ depends strictly on the **material**, NOT on wire length $L$ or cross-section $A$!
   - Error propagation: $\frac{\Delta Y}{Y} = \frac{\Delta L}{L} + 2\frac{\Delta d}{d} + \frac{\Delta(\Delta L)}{\Delta L}$.

4. **Surface Tension by Capillary Rise & Effect of Detergents:**
   - Capillary rise height: $h = \frac{2T\cos\theta}{\rho g r} \implies T = \frac{\rho g r h}{2\cos\theta}$ (add meniscus correction $h + r/3$!).
   - Adding **detergent** lowers water's surface tension $T$, allowing water to wet fabric pores easily and **reducing** capillary rise $h$!

5. **Coefficient of Viscosity ($\eta$) by Terminal Velocity:**
   - Tiny sphere of radius $r$ and density $\rho$ falls steadily through fluid of density $\sigma$:
     $$\eta = \frac{2 r^2 (\rho - \sigma) g}{9 v_T}$$

6. **Speed of Sound by Resonance Tube (With End Correction $e$!):**
   - First resonance at air column length $l_1$: $l_1 + e = \frac{\lambda}{4}$.
   - Second resonance at $l_2$: $l_2 + e = \frac{3\lambda}{4}$.
   - Subtracting cancels unknown end correction $e$!
     $$l_2 - l_1 = \frac{\lambda}{2} \implies \lambda = 2(l_2 - l_1) \implies v = 2 f (l_2 - l_1)$$
   - End correction: $e = \frac{l_2 - 3 l_1}{2} \approx 0.6\, r$ (where $r$ is tube radius!).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Resonance Tube Lab (Left) &amp; Capillary Rise Meniscus (Right)</text>
  <!-- Left: Resonance tube 1st & 2nd modes -->
  <rect x="78" y="65" width="38" height="120" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <rect x="78" y="132" width="38" height="53" fill="#2563EB" fill-opacity="0.28"/>
  <path d="M 97 132 Q 80 95, 97 58" fill="none" stroke="#DC2626" stroke-width="2"/>
  <path d="M 97 132 Q 114 95, 97 58" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="97" y="202" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">l1 + e = λ/4</text>
  <rect x="178" y="65" width="38" height="120" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <rect x="178" y="168" width="38" height="17" fill="#2563EB" fill-opacity="0.28"/>
  <path d="M 197 168 Q 182 148, 197 132 Q 212 114, 197 96 Q 182 76, 197 58" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="197" y="202" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">l2 + e = 3λ/4</text>
  <text x="148" y="222" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">v = 2f(l2 − l1) | e = (l2 − 3l1)/2</text>
  <!-- Divider -->
  <line x1="305" y1="45" x2="305" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: Capillary rise -->
  <rect x="355" y="140" width="225" height="62" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.4"/>
  <rect x="452" y="68" width="26" height="120" fill="#FFFFFF" fill-opacity="0.5" stroke="currentColor" stroke-width="2"/>
  <rect x="452" y="92" width="26" height="96" fill="#2563EB" fill-opacity="0.35"/>
  <path d="M 452 92 Q 465 102, 478 92" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <line x1="494" y1="96" x2="494" y2="140" stroke="#0F9D58" stroke-width="2"/>
  <text x="502" y="122" font-size="10.5" font-weight="bold" fill="#0F9D58">h = 2Tcosθ/(ρgr)</text>
  <text x="468" y="222" text-anchor="middle" font-size="10" fill="#64748B">Detergent lowers T =&gt; reduces rise h</text>
</svg>

#### Formulas, Symbols & Conditions

- **Simple pendulum error:** $\frac{\Delta g}{g} = \frac{\Delta l}{l} + 2\frac{\Delta T}{T}$.
- **Young's modulus:** $Y = \frac{4MgL}{\pi d^2 \Delta L}$ (material constant!).
- **Capillary tension:** $T = \frac{\rho g r(h + r/3)}{2\cos\theta}$.
- **Stokes' viscosity:** $\eta = \frac{2r^2(\rho - \sigma)g}{9v_T}$.
- **Resonance tube:** $v = 2f(l_2 - l_1)$, $e = \frac{l_2 - 3l_1}{2}$.

#### Common Mistakes & Traps

- **Trap 1: Assuming $l_2 = 3 l_1$ exactly in resonance tube!** End correction $e$ shifts the antinode slightly above the rim, so always subtract $l_2 - l_1 = \lambda/2$ to cancel $e$!
- **Trap 2: Thinking doubling wire length doubles Young's modulus.** $Y$ is an intrinsic material constant (unchanged!).
- **Trap 3: Forgetting the factor of $2$ in $\Delta T/T$** when computing percentage error in $g = 4\pi^2 l / T^2$!

#### JEE Main Speed Shortcuts

- **Quick $N$-oscillation stopwatch error:** Timing $50$ oscillations in $40\ \text{s}$ with $1\ \text{s}$ stopwatch least count gives $\frac{\Delta T}{T} = \frac{1}{40} = 2.5\%$ immediately — no need to compute $T = 0.8\ \text{s}$ first!

### Solved Examples (Topic 20.2)

#### Example 1
In a resonance tube driven by a $512\ \text{Hz}$ tuning fork, the 1st and 2nd resonances occur at $16.0\ \text{cm}$ and $50.0\ \text{cm}$. Find the speed of sound in air and the end correction.

**Solution:**
1. $v = 2f(l_2 - l_1) = 2(512)(0.50 - 0.16) = 1024 \times 0.34 \approx 348\ \text{m/s}$.
2. End correction: $e = \frac{l_2 - 3l_1}{2} = \frac{50 - 48}{2} = 1.0\ \text{cm}$.

#### Example 2
A simple pendulum measures $l = 100.0\ \text{cm} \pm 0.5\ \text{cm}$, and $20$ oscillations take $40.0\ \text{s} \pm 0.2\ \text{s}$. Calculate the maximum percentage error in $g$.

**Solution:**
1. $\frac{\Delta l}{l} = \frac{0.5}{100} = 0.5\%$; $\frac{\Delta T}{T} = \frac{0.2}{40} = 0.5\%$.
2. $\frac{\Delta g}{g} = 0.5\% + 2(0.5\%) = 1.5\%$.

#### Example 3
A uniform metre scale balances at $50\ \text{cm}$. Hanging a $60\ \text{g}$ mass at the $20\ \text{cm}$ mark balances an unknown mass $m$ at the $70\ \text{cm}$ mark. Find $m$.

**Solution:**
1. Lever arms: $d_1 = 50 - 20 = 30\ \text{cm}$; $d_2 = 70 - 50 = 20\ \text{cm}$.
2. $60(30) = m(20) \implies m = 90\ \text{g}$.

#### Example 4
In a Searle's apparatus wire experiment, diameter $d$ has a $1\%$ error while $M, L, \Delta L$ each have $0.5\%$ error. What is the maximum percentage error in Young's modulus $Y$?

**Solution:**
1. Since $Y \propto d^{-2}$: $\frac{\Delta Y}{Y} = 0.5 + 0.5 + 0.5 + 2(1.0) = 3.5\%$.

#### Example 5
Water rises to $6.0\ \text{cm}$ in a clean capillary tube. If adding detergent reduces surface tension by $25\%$ (with $\theta \approx 0^\circ$ unchanged), find the new rise height.

**Solution:**
1. $h \propto T \implies h' = 0.75 \times 6.0 = 4.5\ \text{cm}$.

### Try These (Topic 20.2)

1. **[Conceptual]** In a simple pendulum experiment, plotting $l$ (length) against $T^2$ (square of period) yields a straight line whose slope equals:
a) $g$
b) $g / (4\pi^2)$
c) $4\pi^2 / g$
d) $2\pi / g$

2. **[Conceptual]** In a resonance tube experiment, why do we take the difference $(l_2 - l_1)$ of the first two resonance lengths?
a) To eliminate the tuning fork frequency
b) To cancel out the unknown end correction $e$
c) To double the density of air
d) To ignore room temperature

3. **[Conceptual]** Adding detergent powder to pure water inside a glass capillary tube causes the water level to:
a) Rise higher
b) Drop lower (surface tension decreases)
c) Stay identical
d) Freeze

4. **[Conceptual]** In Searle's apparatus for Young's modulus, why is a **second identical reference wire** hung alongside the experimental wire?
a) To double the load
b) To cancel thermal expansion and sagging of the rigid support
c) To reduce air friction
d) To measure viscosity

5. **[Conceptual]** A tiny steel sphere dropped into viscous glycerin reaches terminal velocity $v_T$. If another steel sphere of **double the radius** is dropped in the same oil, its terminal velocity is:
a) $v_T/2$
b) $2v_T$
c) $4v_T$
d) $8v_T$

6. **[Conceptual]** Which measurement contributes the **largest weight** to error in Young's modulus $Y = \frac{4MgL}{\pi d^2 \Delta L}$?
a) Length $L$
b) Load $M$
c) Wire diameter $d$ (appears squared!)
d) Density of air

7. **[Conceptual]** In a metre-scale balance experiment, a uniform ruler has its fulcrum at $50\ \text{cm}$. If $100\ \text{g}$ sits at $10\ \text{cm}$, what mass at $90\ \text{cm}$ balances it?
a) $50\ \text{g}$
b) $100\ \text{g}$
c) $200\ \text{g}$
d) $400\ \text{g}$

8. **[Conceptual]** In a simple pendulum, why is the bob displaced by a **small angle ($\le 10^\circ$)**?
a) To keep $\sin\theta \approx \theta$ for true SHM
b) To increase amplitude decay
c) To avoid buoyancy
d) To raise period $T$ infinitely

9. **[Conceptual]** A liquid with an obtuse angle of contact ($\theta > 90^\circ$, like mercury in glass) inside a narrow capillary tube shows:
a) Capillary rise
b) Capillary depression
c) Flat meniscus
d) Continuous bubbling

10. **[Conceptual]** In a simple pendulum, total mechanical energy decreases slowly over time due to air resistance, meaning amplitude $A$ decays while $T$ remains approximately:
a) Rapidly growing
b) Constant (for small angles)
c) Rapidly shrinking to zero
d) Infinite

11. **[JEE Main 2025 Jan]** The least count of a screw gauge is $0.01\ \text{mm}$. If the pitch is increased by $75\%$ and the number of divisions on the circular scale is reduced by $50\%$, the new least count will be ____ $\times 10^{-3}\ \text{mm}$.
a) $15$
b) $25$
c) $35$
d) $45$

12. **[JEE Main 2025 Jan]** A tiny metallic rectangular sheet has length $5\ \text{mm}$ and breadth $2.5\ \text{mm}$. Using a screw gauge with pitch $0.75\ \text{mm}$ and $15$ circular divisions, the maximum fractional error in area measurement is $\frac{x}{100}$, where $x$ is:
a) $1$
b) $2$
c) $3$
d) $4$

13. **[JEE Main 2024 Jan — 27 Jan Shift 1]** Identify the physical quantity that **cannot** be measured using a spherometer:
a) Radius of curvature of concave surface
b) Specific rotation of liquids
c) Thickness of thin plates
d) Radius of curvature of convex surface

14. **[JEE Main 2024 Jan — 30 Jan Shift 1]** Young's modulus of the material of a wire of length $L$ and cross-sectional area $A$ is $Y$. If the length is doubled and cross-sectional area is halved, then Young's modulus becomes:
a) $Y/2$
b) $4Y$
c) $Y$
d) $2Y$

15. **[JEE Main 2024 Jan — 31 Jan Shift 2]** The measured length of a simple pendulum is $20\ \text{cm}$ with $2\ \text{mm}$ accuracy. The time for $50$ oscillations is measured to be $40\ \text{s}$ with $1\ \text{s}$ resolution. The percentage error in acceleration due to gravity $g$ is $N\%$. The value of $N$ is:
a) $4$
b) $8$
c) $6$
d) $5$

### Answer Key (Topic 20.2)

1. b
2. b
3. b
4. b
5. c
6. c
7. b
8. a
9. b
10. b
11. c
12. c
13. b
14. c
15. c

### Step-by-Step Solutions (Topic 20.2)

1. **b:** $l = \left(\frac{g}{4\pi^2}\right)T^2$, giving slope $g/(4\pi^2)$.
2. **b:** $l_2 - l_1 = (3\lambda/4 - e) - (\lambda/4 - e) = \lambda/2$, eliminating unknown $e$.
3. **b:** Detergent reduces surface tension $T$, lowering capillary rise $h \propto T$.
4. **b:** Both wires experience identical temperature changes and support yield, cancelling drift in the spirit level.
5. **c:** Stokes terminal velocity $v_T \propto r^2$, so doubling $r$ quadruples $v_T$.
6. **c:** $d$ enters squared ($d^{-2}$), multiplying its fractional error by $2$.
7. **b:** Equal lever arms ($40\ \text{cm}$ each) require equal mass $100\ \text{g}$.
8. **a:** SHM restoring force requires small-angle approximation $\sin\theta \approx \theta$.
9. **b:** $\cos\theta < 0$ yields negative $h$ (capillary depression).
10. **b:** Simple pendulum period $T = 2\pi\sqrt{l/g}$ is independent of small amplitude.
11. **c:** New LC $= 0.01 \times \frac{1.75}{0.50} = 0.035\ \text{mm} = 35 \times 10^{-3}\ \text{mm}$.
12. **c:** $\text{LC} = 0.75/15 = 0.05\ \text{mm}$. Fractional error $\frac{\Delta A}{A} = \frac{0.05}{5} + \frac{0.05}{2.5} = 0.01 + 0.02 = \frac{3}{100} \implies x = 3$.
13. **b:** Specific rotation of optically active liquids is measured with a polarimeter, not a spherometer.
14. **c:** Young's modulus is an intrinsic property of the material, completely independent of $L$ and $A$.
15. **c:** $\frac{\Delta g}{g} = \frac{0.2}{20} + 2\left(\frac{1}{40}\right) = 0.01 + 0.05 = 0.06 = 6\% \implies N = 6$.

---

## Topic 20.3: Thermal & Optics Labs — Calorimetry, Mirrors/Lenses Parallax, Prism & Travelling Microscope

### Full Detailed Explanation

#### Everyday Intuition

Ever wonder how scientists measure the refractive index of a glass slab without slicing it apart? Place a tiny ink dot under the slab and focus a **travelling microscope** straight down onto the dot—first directly, then *through* the slab (it looks raised closer to you!), then onto a speck of chalk dust on top of the slab. One simple ratio (**real thickness / apparent thickness**) hands you the exact refractive index $n$!

#### Step-by-Step Concept Mechanism

1. **Specific Heat Capacity by Method of Mixtures (Calorimetry):**
   - Drop a hot solid (mass $m_s$, specific heat $c_s$, initial temp $T_s$) into a calorimeter (mass $m_c$, specific heat $c_c$) holding cold water (mass $m_w$, specific heat $c_w$, initial temp $T_w$). Equilibrium temperature $= T_f$.
   - Heat lost $=$ Heat gained (insulating vessel minimizes heat loss to surroundings!):
     $$m_s c_s (T_s - T_f) = (m_w c_w + m_c c_c)(T_f - T_w)$$

2. **Focal Length by Parallax Method (Optical Bench):**
   - **Concave mirror:** Object pin placed **beyond focus $F$** gives a real inverted image; align search pin tip-to-tip until moving your eye sideways produces **zero relative shift (no parallax)**. Record $u, v$, compute $f = \frac{uv}{u + v}$.
   - **Convex lens ($u$-$v$ & $1/u$-$1/v$ plots):** Place object beyond $F$, locate real image on opposite side, check consistency with $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$. Watch for **index (bench) error** if scale separation differs from true pin-to-pole distance!

3. **Prism Angle of Deviation vs Incidence ($\delta$-$i$ Plot):**
   - Trace incident/emergent pins on a drawing board for increasing incidence angles $i$.
   - The **U-shaped $\delta$-$i$ curve** dips to a unique minimum $\delta_m$ (where $i = e$ and $r = A/2$), allowing refractive index calculation:
     $$n = \frac{\sin\left(\frac{A + \delta_m}{2}\right)}{\sin(A/2)}$$

4. **Refractive Index of Glass Slab Using Travelling Microscope:**
   - Focus strictly in 3 steps:
     - $R_1$: sharp focus on ink mark on paper (no slab).
     - $R_2$: sharp focus on ink mark seen **through** the glass slab.
     - $R_3$: sharp focus on lycopodium powder particle on **top surface** of slab.
   - Real thickness $= |R_3 - R_1|$; Apparent thickness $= |R_3 - R_2|$:
     $$n = \frac{\text{Real depth}}{\text{Apparent depth}} = \frac{|R_3 - R_1|}{|R_3 - R_2|}$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Travelling Microscope Slab Measurement (Left) &amp; Prism δ-i Curve (Right)</text>
  <!-- Left: Glass slab 3 readings -->
  <rect x="65" y="102" width="190" height="78" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="2"/>
  <circle cx="160" cy="180" r="4" fill="#DC2626"/>
  <text x="172" y="194" font-size="9.5" font-weight="bold" fill="#DC2626">R1: Ink mark (real)</text>
  <circle cx="160" cy="152" r="4" fill="#0F9D58"/>
  <text x="172" y="156" font-size="9.5" font-weight="bold" fill="#0F9D58">R2: Raised image</text>
  <circle cx="160" cy="102" r="4" fill="#B8860B"/>
  <text x="172" y="94" font-size="9.5" font-weight="bold" fill="#B8860B">R3: Top powder</text>
  <text x="160" y="220" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">n = |R3 − R1| / |R3 − R2|</text>
  <!-- Divider -->
  <line x1="312" y1="45" x2="312" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: U-shaped delta-i graph -->
  <line x1="352" y1="190" x2="592" y2="190" stroke="currentColor" stroke-width="1.6"/>
  <line x1="362" y1="202" x2="362" y2="48" stroke="currentColor" stroke-width="1.6"/>
  <text x="582" y="206" font-size="10" font-weight="bold" fill="currentColor">i</text>
  <text x="370" y="58" font-size="10" font-weight="bold" fill="currentColor">δ</text>
  <path d="M 385 68 Q 435 182, 472 162 Q 515 142, 565 78" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <circle cx="468" cy="162" r="4" fill="#0F9D58"/>
  <line x1="362" y1="162" x2="468" y2="162" stroke="#0F9D58" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="468" y="182" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0F9D58">i = e (δmin)</text>
  <text x="480" y="220" text-anchor="middle" font-size="9.5" fill="#64748B">Unique minimum δm; all other δ give two angles</text>
</svg>

#### Formulas, Symbols & Conditions

- **Calorimetry:** $m_s c_s (T_s - T_f) = (m_w c_w + m_c c_c)(T_f - T_w)$.
- **Travelling microscope refractive index:** $n = \frac{|R_3 - R_1|}{|R_3 - R_2|}$.
- **Lens error propagation (from $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$):** $\Delta f = f^2\left(\frac{\Delta u}{u^2} + \frac{\Delta v}{v^2}\right)$.

#### Common Mistakes & Traps

- **Trap 1: Inverting real vs apparent depth in microscope formula.** Glass refractive index $n$ MUST be **$> 1$**, so always put the *larger* difference $|R_3 - R_1|$ in the numerator!
- **Trap 2: Forgetting to subtract the powder reading $R_3$** from BOTH $R_1$ and $R_2$!
- **Trap 3: Ignoring water equivalent ($m_c c_c$)** of the copper calorimeter vessel.

#### JEE Main Speed Shortcuts

- **Quick $n$ sanity check:** Glass slab index always falls near $1.4$–$1.6$. If your fraction gives $0.68$, you flipped it!

### Solved Examples (Topic 20.3)

#### Example 1
In a travelling microscope experiment, readings are $R_1 = 9.00\ \text{cm}$ (paper mark), $R_2 = 7.00\ \text{cm}$ (mark through slab), and $R_3 = 3.00\ \text{cm}$ (top powder). Find the refractive index of the glass slab.

**Solution:**
1. Real thickness $= |3.00 - 9.00| = 6.00\ \text{cm}$.
2. Apparent thickness $= |3.00 - 7.00| = 4.00\ \text{cm}$.
3. $n = \frac{6.00}{4.00} = 1.50$.

#### Example 2
A $100\ \text{g}$ metal block at $100^\circ\text{C}$ is dropped into $200\ \text{g}$ of water at $20^\circ\text{C}$ inside a calorimeter of water equivalent $20\ \text{g}$. Final temperature is $25^\circ\text{C}$. Find specific heat $c_s$ of the metal ($c_w = 4200\ \text{J/(kg}\cdot\text{K)}$).

**Solution:**
1. $100\, c_s (100 - 25) = (200 + 20)(4200)(25 - 20)$.
2. $7500\, c_s = 220 \times 4200 \times 5 = 4{,}620{,}000 \implies c_s \approx 616\ \text{J/(kg}\cdot\text{K)}$.

#### Example 3
In an optical bench measurement of a convex lens ($f = 20\ \text{cm}$), $u = 40\ \text{cm}, v = 40\ \text{cm}$, and scale least count is $\Delta u = \Delta v = 0.1\ \text{cm}$. Estimate the maximum error $\Delta f$.

**Solution:**
1. $\Delta f = f^2\left(\frac{\Delta u}{u^2} + \frac{\Delta v}{v^2}\right) = 400\left(\frac{0.1}{1600} + \frac{0.1}{1600}\right) = 400 \times \frac{0.2}{1600} = 0.05\ \text{cm}$.

#### Example 4
From a prism deviation plot, minimum deviation is $\delta_m = 30^\circ$ for an equilateral prism ($A = 60^\circ$). Find $n$.

**Solution:**
1. $n = \frac{\sin((60^\circ + 30^\circ)/2)}{\sin 30^\circ} = \frac{\sin 45^\circ}{0.5} = \sqrt{2} \approx 1.414$.

#### Example 5
Explain why parallax removal is possible only when aligning a pin with a **real** image in front of a concave mirror.

**Solution:**
1. Two physical tips show zero parallax only when they occupy the **exact same location in 3D space**. Virtual images sit *behind* the mirror where you cannot place a search pin directly (unless viewing over/through a half-silvered plate).

### Try These (Topic 20.3)

1. **[Conceptual]** To determine the refractive index of a glass slab using a travelling microscope, the ratio measured is:
a) Apparent thickness / Real thickness
b) Real thickness / Apparent thickness
c) Real thickness $\times$ Apparent thickness
d) Shift / Real thickness

2. **[Conceptual]** In the method of mixtures (calorimetry), why is the calorimeter lined with shiny polished metal and surrounded by felt/wool?
a) To speed up melting
b) To minimize heat loss by radiation and conduction
c) To double the specific heat of water
d) To increase evaporation

3. **[Conceptual]** In a prism deviation lab, the graph of angle of deviation $\delta$ versus angle of incidence $i$ is:
a) A straight line through origin
b) A U-shaped curve with a unique minimum $\delta_m$
c) A horizontal line
d) A downward parabola

4. **[Conceptual]** In the parallax method on an optical bench, "no parallax" means moving your eye left-right causes the image and needle tips to:
a) Separate rapidly
b) Move together as if glued at the exact same spot
c) Flip upside down
d) Disappear completely

5. **[Conceptual]** For a convex lens, plotting $1/v$ against $1/u$ (with signed values) produces a straight line with slope:
a) $+1$
b) $-1$
c) $+f$
d) $1/f$

6. **[Conceptual]** Why is lycopodium/chalk powder sprinkled on the **top** face of the glass slab in the travelling microscope lab?
a) To absorb light
b) To focus accurately on the top transparent surface of the slab
c) To bend light downward
d) To polish the glass

7. **[Conceptual]** In calorimetry, "water equivalent" of a calorimeter equals:
a) $m_c / c_c$
b) $m_c c_c / c_w$
c) $c_w / m_c$
d) $m_c + c_c$

8. **[Conceptual]** If an optical bench shows "index error" (observed pin distance exceeds actual pin-to-mirror distance by $0.4\ \text{cm}$), you must:
a) Add $0.4\ \text{cm}$ to every reading
b) Subtract $0.4\ \text{cm}$ from every reading
c) Ignore it
d) Multiply by $0.4$

9. **[Conceptual]** A travelling microscope measures $R_1 = 8.0\ \text{cm}$, $R_2 = 6.0\ \text{cm}$, and $R_3 = 2.0\ \text{cm}$. The refractive index of the glass is:
a) $1.33$
b) $1.50$
c) $1.60$
d) $2.00$

10. **[Conceptual]** Which focal length relation works directly on the optical bench when a real object is placed beyond $F$ of a convex lens?
a) $f = uv/(u + v)$
b) $f = uv/(u - v)$ (signed Cartesian)
c) $f = u + v$
d) $f = \sqrt{uv}$

11. **[JEE Main 2024 Apr — 06 Apr Shift 2]** To find the refractive index of a glass slab using a travelling microscope ($50\,\text{VSD} = 49\,\text{MSD}$, $20\,\text{MSD} = 1\ \text{cm}$), readings are: mark on paper ($8.45\ \text{cm}$, VC $= 26$), mark through slab ($7.12\ \text{cm}$, VC $= 41$), powder on top ($4.05\ \text{cm}$, VC $= 1$). The refractive index of the glass slab is:
a) $1.52$
b) $1.35$
c) $1.42$
d) $1.24$

12. **[JEE Main 2025 Apr]** A spherical mirror produces an image with magnification $\frac{1}{4}$. If the distance between the object and its image is $40\ \text{cm}$, the focal length of the mirror is approximately:
a) $10.0\ \text{cm}$
b) $12.7\ \text{cm}$
c) $10.7\ \text{cm}$
d) $15.0\ \text{cm}$

13. **[JEE Main 2021 Jul — 22 Jul Shift 1]** $T_0$ is the time period of a simple pendulum at a place. If the length of the pendulum is reduced to $\frac{1}{16}$ times its initial value, the modified time period is:
a) $T_0$
b) $8\pi T_0$
c) $4 T_0$
d) $\frac{1}{4} T_0$

14. **[JEE Main 2025 Apr]** Two simple pendulums having lengths $l_1$ and $l_2$ undergo small angular displacements $\theta_1$ and $\theta_2$ from their mean positions. If the magnitudes of angular accelerations of both pendulums are equal, then:
a) $\theta_1 l_2^2 = \theta_2 l_1^2$
b) $\theta_1 l_1 = \theta_2 l_2$
c) $\theta_1 l_1^2 = \theta_2 l_2^2$
d) $\theta_1 l_2 = \theta_2 l_1$

15. **[JEE Main 2024 Jan — 30 Jan Shift 2]** If $50$ Vernier divisions equal $49$ main-scale divisions of a travelling microscope and the smallest division on the main scale is $0.5\ \text{mm}$, the Vernier constant is:
a) $0.1\ \text{mm}$
b) $0.1\ \text{cm}$
c) $0.01\ \text{cm}$
d) $0.01\ \text{mm}$

### Answer Key (Topic 20.3)

1. b
2. b
3. b
4. b
5. a
6. b
7. b
8. b
9. b
10. b
11. c
12. c
13. d
14. d
15. d

### Step-by-Step Solutions (Topic 20.3)

1. **b:** Refractive index $n = \text{Real depth} / \text{Apparent depth} > 1$.
2. **b:** Polished walls reduce radiation; wool/felt reduces conduction/convection loss.
3. **b:** Prism $\delta$-$i$ plot is a U-shaped curve dipping to a single minimum $\delta_m$ where $i = e$.
4. **b:** Zero parallax confirms exact coincidence of image and search pin positions.
5. **a:** $\frac{1}{v} = \frac{1}{u} + \frac{1}{f}$ has slope $+1$ in the $(1/u, 1/v)$ plane!
6. **b:** Transparent glass cannot be focused directly without visible surface particles (lycopodium/chalk).
7. **b:** Water equivalent $W = m_c c_c / c_w$ converts calorimeter heat capacity into an equivalent water mass.
8. **b:** Positive bench excess must be subtracted to recover the true separation.
9. **b:** $n = \frac{|2.0 - 8.0|}{|2.0 - 6.0|} = \frac{6.0}{4.0} = 1.50$.
10. **b:** From $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$, rearranging yields $f = \frac{uv}{u - v}$.
11. **c:** $\text{LC} = 0.05/50 = 0.001\ \text{cm}$. Readings: $R_1 = 8.476\ \text{cm}$, $R_2 = 7.161\ \text{cm}$, $R_3 = 4.051\ \text{cm}$. Real $= 4.425\ \text{cm}$; apparent $= 3.110\ \text{cm} \implies n = 4.425/3.110 \approx 1.42$.
12. **c:** A diminished erect virtual image ($m = +1/4$) forms behind a convex mirror: $v = |u|/4$, so $|u| + v = 40\ \text{cm} \implies v = 8\ \text{cm}$ and $u = -32\ \text{cm}$. By $\frac{1}{f} = \frac{1}{v} + \frac{1}{u} = \frac{1}{8} - \frac{1}{32} = \frac{3}{32}$, so $f = \frac{32}{3} \approx 10.7\ \text{cm}$.
13. **d:** $T = 2\pi\sqrt{l/g} \implies T' = 2\pi\sqrt{(l/16)/g} = \frac{1}{4} T_0$.
14. **d:** Angular acceleration magnitude $|\alpha| = \omega^2 \theta = \frac{g}{l}\theta$. Setting $\frac{g\theta_1}{l_1} = \frac{g\theta_2}{l_2}$ yields $\theta_1 l_2 = \theta_2 l_1$.
15. **d:** $\text{LC} = 0.5 / 50 = 0.01\ \text{mm}$.

---
## Topic 20.4: Electricity Labs — Ohm's Law, Metre Bridge & Galvanometer Half-Deflection

### Full Detailed Explanation

#### Everyday Intuition

Every school electricity bench runs three classic experiments: checking **Ohm's law** ($V/I = R$ straight line), sliding a jockey along a $100\ \text{cm}$ **metre bridge** wire until the galvanometer freezes right at zero (pinpointing an unknown resistance to $0.01\ \Omega$!), and cutting a galvanometer's deflection **in half** to find its own hidden internal coil resistance $G$!

#### Step-by-Step Concept Mechanism

1. **Ohm's Law & Resistance per Unit Length:**
   - Plot $V$ (y-axis) vs $I$ (x-axis) $\to$ straight line through origin with **slope $= R$**.
   - **Voltmeter** goes in **parallel** (high resistance); **ammeter** goes in **series** (low resistance).
   - Finite voltmeter resistance $R_V$ slightly *lowers* effective resistance across the measured resistor: $R_{\text{eff}} = \frac{R R_V}{R + R_V}$ (loading error!).

2. **Metre Bridge (Balanced Wheatstone Bridge, $L = 100\ \text{cm}$):**
   - Known resistance $R_1$ in left gap, $R_2$ in right gap; null point at distance $l\ \text{cm}$ from left end:
     $$\frac{R_1}{R_2} = \frac{l}{100 - l}$$
   - **Resistivity of unknown wire** (length $L_w$, diameter $d$ via screw gauge):
     $$\rho = \frac{R_1 A}{L_w} = \frac{\pi d^2 R_1}{4 L_w}$$
   - **Null-shift trick:** Adding resistance $x$ in **parallel** with right gap $R_2$ reduces right-gap resistance to $\frac{x R_2}{x + R_2}$, shifting the null point to the **right** (larger $l'$).
   - **Reducing error:** Aim for balance near the **middle ($50\ \text{cm}$)** so end resistance error and fractional length error $\frac{\Delta l}{l} + \frac{\Delta l}{100 - l}$ are minimized!

3. **Galvanometer Resistance ($G$) by Half-Deflection Method & Figure of Merit ($k$):**
   - **Step 1:** Series box $R$ + galvanometer $G$ + battery $E$ (shunt key open) gives deflection $\theta$:
     $$I_g = \frac{E}{R + G} = k\theta$$
   - **Step 2:** Close parallel shunt resistance $S$ across $G$ and adjust until deflection drops strictly to **$\theta / 2$**:
     $$G = \frac{R S}{R - S} \approx S \quad (\text{when } R \gg S)$$
   - **Figure of merit ($k$, current per scale division):**
     $$k = \frac{E}{(R + G)\theta}$$
   - Notice: a plot of $1/\theta$ vs $R$ is a straight line with slope $= \frac{k}{E}$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Metre Bridge Balance (Left) &amp; Galvanometer Half-Deflection Circuit (Right)</text>
  <!-- Left: Metre bridge -->
  <rect x="65" y="68" width="85" height="28" rx="4" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2"/>
  <text x="107" y="87" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">R1 (Left)</text>
  <rect x="195" y="68" width="85" height="28" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="2"/>
  <text x="237" y="87" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">R2 (Right)</text>
  <line x1="50" y1="82" x2="65" y2="82" stroke="currentColor" stroke-width="2"/>
  <line x1="150" y1="82" x2="195" y2="82" stroke="currentColor" stroke-width="2"/>
  <line x1="280" y1="82" x2="295" y2="82" stroke="currentColor" stroke-width="2"/>
  <line x1="50" y1="82" x2="50" y2="170" stroke="currentColor" stroke-width="2"/>
  <line x1="295" y1="82" x2="295" y2="170" stroke="currentColor" stroke-width="2"/>
  <!-- 100 cm wire -->
  <line x1="50" y1="170" x2="295" y2="170" stroke="#DC2626" stroke-width="3.5"/>
  <!-- Galvanometer to jockey -->
  <circle cx="172" cy="126" r="14" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="2"/>
  <text x="172" y="130" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F9D58">G</text>
  <line x1="172" y1="82" x2="172" y2="112" stroke="#0F9D58" stroke-width="1.8"/>
  <line x1="172" y1="140" x2="152" y2="170" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="102" y="186" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">l cm</text>
  <text x="225" y="186" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">(100 − l) cm</text>
  <text x="172" y="216" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">R1 / R2 = l / (100 − l)</text>
  <!-- Divider -->
  <line x1="322" y1="45" x2="322" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: Half-deflection -->
  <rect x="372" y="68" width="90" height="28" rx="4" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2"/>
  <text x="417" y="87" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">High Box R</text>
  <circle cx="540" cy="82" r="16" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="2"/>
  <text x="540" y="86" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F9D58">G</text>
  <line x1="462" y1="82" x2="524" y2="82" stroke="currentColor" stroke-width="2"/>
  <line x1="495" y1="82" x2="495" y2="145" stroke="#2563EB" stroke-width="1.8"/>
  <rect x="515" y="132" width="52" height="26" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="2"/>
  <text x="541" y="149" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">S</text>
  <line x1="495" y1="145" x2="515" y2="145" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="567" y1="145" x2="585" y2="145" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="585" y1="145" x2="585" y2="82" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="556" y1="82" x2="585" y2="82" stroke="currentColor" stroke-width="2"/>
  <text x="480" y="186" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">G = RS/(R−S) ≈ S (R &gt;&gt; S)</text>
  <text x="480" y="216" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">k = E / [(R + G)θ]</text>
</svg>

#### Formulas, Symbols & Conditions

- **Metre bridge balance:** $\frac{R_1}{R_2} = \frac{l}{100 - l}$.
- **Half-deflection resistance:** $G = \frac{RS}{R - S}$; **figure of merit:** $k = \frac{E}{(R + G)\theta}$.
- **Wire resistivity:** $\rho = \frac{\pi d^2 R}{4L}$.

#### Common Mistakes & Traps

- **Trap 1: Sliding the jockey hard along the metre bridge wire!** Always tap gently — dragging scrapes the wire non-uniformly, destroying uniform resistance per cm!
- **Trap 2: Swapping $l$ and $100 - l$** when $x$ is placed in parallel with the *right* gap vs the *left* gap!
- **Trap 3: Ignoring finite voltmeter loading** when a voltmeter of resistance $R_V$ sits across a resistor $R$!

#### JEE Main Speed Shortcuts

- **Balanced at $50\ \text{cm}$:** Whenever a parallel resistor shifts balance to **$50\ \text{cm}$**, immediately set **left gap $=$ right gap** ($\frac{x R_2}{x + R_2} = R_1$) — zero fraction headache!

### Solved Examples (Topic 20.4)

#### Example 1
In a metre bridge, $R_1 = 4\ \Omega$ and $R_2 = 6\ \Omega$. Find the balance length $l$ from the left end.

**Solution:**
1. $\frac{4}{6} = \frac{l}{100 - l} \implies 400 - 4l = 6l \implies 10l = 400 \implies l = 40\ \text{cm}$.

#### Example 2
In a half-deflection galvanometer lab ($E = 2\ \text{V}$), $R = 3900\ \Omega$ gives $\theta = 20$ divisions, and closing shunt $S = 100\ \Omega$ cuts deflection to $10$ divisions. Find $G$ and figure of merit $k$.

**Solution:**
1. $G = \frac{RS}{R - S} = \frac{3900 \times 100}{3800} \approx 102.6\ \Omega$.
2. $k = \frac{2}{(3900 + 102.6)(20)} \approx 2.5 \times 10^{-5}\ \text{A/div}$.

#### Example 3
A wire of length $1\ \text{m}$ and diameter $0.4\ \text{mm}$ measures $5\ \Omega$ in a metre bridge. Calculate its resistivity.

**Solution:**
1. $A = \frac{\pi d^2}{4} = \frac{\pi (0.4\times 10^{-3})^2}{4} = 1.257 \times 10^{-7}\ \text{m}^2$.
2. $\rho = \frac{RA}{L} = \frac{5 \times 1.257 \times 10^{-7}}{1} \approx 6.28 \times 10^{-7}\ \Omega\cdot\text{m}$.

#### Example 4
State why metre bridge wire is made of **manganin** or **constantan** instead of copper.

**Solution:**
1. Manganin and constantan have **high resistivity** and very **low temperature coefficient of resistance ($\alpha$)**, so resistance stays steady even if current warms the wire slightly!

#### Example 5
Two $200\ \Omega$ resistors sit in series across a $10\ \text{V}$ battery. What does a $200\ \Omega$ voltmeter read when connected across one resistor?

**Solution:**
1. Parallel combination: $200 \parallel 200 = 100\ \Omega$. Total $= 200 + 100 = 300\ \Omega$.
2. Voltage across parallel block: $V = 10 \times \frac{100}{300} = 3.33\ \text{V}$ (instead of ideal $5\ \text{V}$!).

### Try These (Topic 20.4)

1. **[Conceptual]** The metre bridge works on the principle of:
a) Ohm's law only
b) Balanced Wheatstone bridge
c) Faraday's law
d) Ampere's law

2. **[Conceptual]** In a metre bridge, the wire is usually made of **manganin** or **constantan** because they have:
a) Zero resistivity
b) Very high temperature coefficient $\alpha$
c) Very low temperature coefficient $\alpha$ and high resistivity
d) Magnetic attraction

3. **[Conceptual]** Error in metre bridge measurement is **minimum** when the null point is obtained near:
a) $10\ \text{cm}$
b) $25\ \text{cm}$
c) $50\ \text{cm}$
d) $90\ \text{cm}$

4. **[Conceptual]** In the half-deflection method with $R \gg S$, the galvanometer resistance $G$ is approximately equal to:
a) $R$
b) $S$
c) $R + S$
d) $R - S$

5. **[Conceptual]** The SI unit of the **figure of merit** $k$ of a galvanometer is:
a) $\Omega$
b) $\text{A/division}$
c) $\text{V/division}$
d) $\text{division/A}$

6. **[Conceptual]** When shunting the galvanometer with $S$ drops deflection from $\theta$ to $\theta/2$, the exact formula for $G$ is:
a) $RS / (R + S)$
b) $RS / (R - S)$
c) $R / S$
d) $R - S$

7. **[Conceptual]** Why should the metre bridge jockey be **tapped** gently rather than dragged?
a) To prevent shock
b) To preserve uniform cross-sectional area of the wire
c) To reduce battery voltage
d) To increase current

8. **[Conceptual]** In an Ohm's law experiment, the voltmeter is always connected:
a) In series with the unknown resistor
b) In parallel across the unknown resistor
c) In series with the battery switch
d) Across the ammeter only

9. **[Conceptual]** A resistor reads $R_0 = 10\ \Omega$ at $0^\circ\text{C}$ and $10.4\ \Omega$ at $100^\circ\text{C}$. Its temperature coefficient $\alpha$ is:
a) $4 \times 10^{-4}\ ^\circ\text{C}^{-1}$
b) $4 \times 10^{-3}\ ^\circ\text{C}^{-1}$
c) $4 \times 10^{-2}\ ^\circ\text{C}^{-1}$
d) $4 \times 10^{-5}\ ^\circ\text{C}^{-1}$

10. **[Conceptual]** What is the length of a standard laboratory metre bridge wire?
a) $50\ \text{cm}$
b) $100\ \text{cm}$ ($1\ \text{m}$)
c) $200\ \text{cm}$
d) $10\ \text{m}$

11. **[JEE Main 2024 Apr — 04 Apr Shift 1]** To measure the internal resistance of a battery, a potentiometer is used. For load $R = 10\ \Omega$, the balance point is at $l = 500\ \text{cm}$, and for $R = 1\ \Omega$, the balance point is at $l = 400\ \text{cm}$. The internal resistance of the battery is approximately:
a) $0.2\ \Omega$
b) $0.3\ \Omega$
c) $0.4\ \Omega$
d) $0.1\ \Omega$

12. **[JEE Main 2024 Apr — 05 Apr Shift 2]** A galvanometer of resistance $100\ \Omega$ connected in series with $400\ \Omega$ measures voltage up to $10\ \text{V}$. The shunt resistance required to convert the galvanometer into an ammeter reading up to $10\ \text{A}$ is $x \times 10^{-2}\ \Omega$. The value of $x$ is:
a) $2$
b) $800$
c) $20$
d) $200$

13. **[JEE Main 2024 Apr — 09 Apr Shift 1]** A galvanometer has a coil resistance of $200\ \Omega$ with full-scale deflection at $20\ \mu\text{A}$. The shunt resistance to be added to use it as an ammeter of range $(0\text{–}20)\ \text{mA}$ is:
a) $0.40\ \Omega$
b) $0.20\ \Omega$
c) $0.50\ \Omega$
d) $0.10\ \Omega$

14. **[JEE Main 2025 Jan]** A galvanometer of coil resistance $30\ \Omega$ requires $20\ \text{mA}$ for full-scale deflection. To measure a maximum current of $3\ \text{A}$, the shunt resistance added in parallel is $\frac{30}{X}\ \Omega$. The value of $X$ is:
a) $596$
b) $149$
c) $298$
d) $447$

15. **[JEE Main 2025 Apr]** A Zener diode with $5\ \text{V}$ Zener voltage regulates an unregulated DC input of $25\ \text{V}$. With a $400\ \Omega$ series resistor, the Zener current is $4$ times the load current. The load current $I_L$ and load resistance $R_L$ are:
a) $I_L = 20\ \text{mA};\ R_L = 250\ \Omega$
b) $I_L = 10\ \text{A};\ R_L = 0.5\ \Omega$
c) $I_L = 0.02\ \text{mA};\ R_L = 250\ \Omega$
d) $I_L = 10\ \text{mA};\ R_L = 500\ \Omega$

### Answer Key (Topic 20.4)

1. b
2. c
3. c
4. b
5. b
6. b
7. b
8. b
9. a
10. b
11. b
12. c
13. b
14. b
15. d

### Step-by-Step Solutions (Topic 20.4)

1. **b:** Balanced Wheatstone bridge sets zero galvanometer current when $R_1/R_2 = l/(100-l)$.
2. **c:** Low $\alpha$ keeps resistance nearly invariant with slight Joule heating.
3. **c:** Middle balance ($50\ \text{cm}$) minimizes fractional uncertainty in both $l$ and $100-l$.
4. **b:** $G = RS/(R-S) \approx S$ when $R \gg S$.
5. **b:** Figure of merit is current needed per scale division ($\text{A/div}$).
6. **b:** Exact half-deflection derivation yields $G = \frac{RS}{R - S}$.
7. **b:** Dragging wears flat spots on the wire, breaking uniform resistance per unit length.
8. **b:** Voltmeters measure potential difference across two nodes and sit in parallel.
9. **a:** $\alpha = \frac{10.4 - 10}{10 \times 100} = 4 \times 10^{-4}\ ^\circ\text{C}^{-1}$.
10. **b:** One metre ($100\ \text{cm}$) gives the instrument its name.
11. **b:** With potential gradient $\lambda$, $V = \frac{ER}{R+r} = \lambda l$: $\frac{500}{400} = \frac{10/(10+r)}{1/(1+r)} = \frac{10(1+r)}{10+r} \implies 50 + 5r = 40 + 40r \implies r = \frac{10}{35} \approx 0.29\ \Omega \approx 0.3\ \Omega$.
12. **c:** Full-scale current $I_g = \frac{10}{100+400} = 0.02\ \text{A}$. For ammeter: $S = \frac{I_g G}{I - I_g} \approx \frac{0.02 \times 100}{10} = 0.20\ \Omega = 20 \times 10^{-2}\ \Omega \implies x = 20$.
13. **b:** $I/I_g = 20\ \text{mA}/20\ \mu\text{A} = 1000$. Shunt $S = \frac{G}{(I/I_g) - 1} = \frac{200}{999} \approx 0.20\ \Omega$.
14. **b:** $(I - I_g)S = I_g G \implies (3 - 0.02)S = 0.02 \times 30 \implies S = \frac{30}{2.98/0.02} = \frac{30}{149}\ \Omega \implies X = 149$.
15. **d:** Series resistor drop $= 25 - 5 = 20\ \text{V}$, so total current $I_s = \frac{20}{400} = 50\ \text{mA}$. Since $I_Z = 4I_L$, $5I_L = 50\ \text{mA} \implies I_L = 10\ \text{mA}$, and $R_L = \frac{5\ \text{V}}{10\ \text{mA}} = 500\ \Omega$.

---

## Topic 20.5: Diode Labs & Multimeter Component Identification

### Full Detailed Explanation

#### Everyday Intuition

Hand an electronics technician a mystery bag containing a **diode, LED, resistor, and capacitor** with zero labels printed on them. Grab a digital **multimeter** set to resistance/continuity mode and test both polarities across the two pins:
- **Resistor:** Same steady resistance reading in *both* directions!
- **Capacitor:** Reading starts low, rises steadily to $\infty$ as it charges!
- **Ordinary Diode:** Conducts (low reading) in **one** direction, blocks ($\infty$) in the opposite direction!
- **LED:** Conducts in one direction **AND glows visibly**!

#### Step-by-Step Concept Mechanism

1. **$p$-$n$ Junction Diode Lab ($I$-$V$ Curve):**
   - **Forward bias:** Milliammeter (mA) in series, voltmeter (V) in parallel across diode; gradual increase past knee ($0.7\ \text{V}$ Si, $0.3\ \text{V}$ Ge) yields steep exponential current jump!
   - **Reverse bias:** Swap ammeter to **microammeter ($\mu\text{A}$)**; current remains tiny and flat until breakdown.

2. **Zener Diode Lab (Reverse Breakdown):**
   - Wire Zener in reverse bias behind protective resistor $R_s$; plot reverse current $I_Z$ (mA) vs reverse voltage $V_R$. Voltage locks abruptly at $V_Z$!

3. **Identifying Unknown 2-Terminal Components with a Multimeter:**
   - **Diode:** Unidirectional conduction (zero light emission).
   - **LED:** Unidirectional conduction **plus visible light emission**.
   - **Resistor:** Bidirectional equal finite deflection/reading (obeys Ohm's law).
   - **Capacitor:** Initial charging kick that decays back to zero current ($\infty$ resistance reading on DC!).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Multimeter Component Identification Matrix (Flipping Probes Both Ways)</text>
  <!-- 4 clean boxes -->
  <rect x="38" y="54" width="132" height="145" rx="6" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.6"/>
  <text x="104" y="80" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#B8860B">Resistor</text>
  <text x="104" y="110" text-anchor="middle" font-size="9.5" fill="currentColor">Fwd: Fixed R</text>
  <text x="104" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">Rev: Same R</text>
  <text x="104" y="168" text-anchor="middle" font-size="9" fill="#64748B">Bidirectional</text>

  <rect x="184" y="54" width="132" height="145" rx="6" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.6"/>
  <text x="250" y="80" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">Capacitor</text>
  <text x="250" y="110" text-anchor="middle" font-size="9.5" fill="currentColor">Initial: Brief kick</text>
  <text x="250" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">Steady: R → ∞</text>
  <text x="250" y="168" text-anchor="middle" font-size="9" fill="#64748B">Blocks DC</text>

  <rect x="330" y="54" width="132" height="145" rx="6" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.6"/>
  <text x="396" y="80" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#DC2626">Diode</text>
  <text x="396" y="110" text-anchor="middle" font-size="9.5" fill="currentColor">Fwd: Low R (mA)</text>
  <text x="396" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">Rev: Open (∞)</text>
  <text x="396" y="168" text-anchor="middle" font-size="9" fill="#64748B">One-way, dark</text>

  <rect x="476" y="54" width="132" height="145" rx="6" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="542" y="80" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0F9D58">LED</text>
  <text x="542" y="110" text-anchor="middle" font-size="9.5" fill="currentColor">Fwd: Conducts</text>
  <text x="542" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">+ GLOWS!</text>
  <text x="542" y="168" text-anchor="middle" font-size="9" fill="#64748B">Rev: Open, dark</text>

  <text x="320" y="226" text-anchor="middle" font-size="10.5" fill="#64748B">Diode Lab: Forward uses mA meter | Reverse uses μA meter | Zener tested in reverse breakdown</text>
</svg>

#### Formulas, Symbols & Conditions

- **Forward dynamic resistance:** $r_d = \Delta V / \Delta I$ (read from forward knee region).
- **Zener protective resistance:** $R_s = \frac{V_{\text{in},\max} - V_Z}{I_{Z,\max}}$.
- **Identification rule:** Always swap probe polarity twice to confirm unidirectional vs bidirectional vs capacitive charging!

#### Common Mistakes & Traps

- **Trap 1: Using a milliammeter in reverse-bias diode lab.** Reverse leakage is in **microamperes ($\mu\text{A}$)** — a milliammeter barely budges!
- **Trap 2: Forgetting a series resistor when testing Zener breakdown.** Without $R_s$, current explodes instantly and burns the Zener!
- **Trap 3: Confusing diode and capacitor on a single one-way test.** Always reverse probes and observe steady state!

#### JEE Main Speed Shortcuts

- **Component ID in 1 second:** Glow = **LED**; kick then $\infty$ = **Capacitor**; one-way dark = **Diode**; same both ways = **Resistor**!

### Solved Examples (Topic 20.5)

#### Example 1
A mystery 2-terminal device passes steady current when red/black probes connect one way and blocks current completely when flipped, without emitting light. Identify it.

**Solution:**
1. Unidirectional conduction without light emission identifies an ordinary **$p$-$n$ junction diode**.

#### Example 2
When testing a capacitor with an analog ohmmeter, why does the needle swing sharply toward low resistance and then drift slowly back to $\infty$?

**Solution:**
1. Initially uncharged, the capacitor draws charging current from the ohmmeter's internal battery; once charged to battery voltage, DC current drops to zero ($\infty$ resistance reading).

#### Example 3
In a forward-bias Si diode lab, voltage rises from $0.70\ \text{V}$ to $0.78\ \text{V}$ while current rises from $2\ \text{mA}$ to $6\ \text{mA}$. Find $r_d$.

**Solution:**
1. $r_d = \frac{0.08}{4 \times 10^{-3}} = 20\ \Omega$.

#### Example 4
Why is a Zener diode always connected in series with a protective resistor $R_s$ during lab curve plotting?

**Solution:**
1. Past $V_Z$, Zener dynamic resistance is tiny, so current shoots upward sharply; $R_s$ limits current below $I_{Z,\max} = P_{\max}/V_Z$ to prevent thermal burnout!

#### Example 5
Name the two meters switched between forward and reverse bias measurements of a silicon diode.

**Solution:**
1. **Milliammeter ($\text{mA}$)** in forward bias; **microammeter ($\mu\text{A}$)** in reverse bias.

### Try These (Topic 20.5)

1. **[Conceptual]** Which component conducts electricity equally in both probe directions of a multimeter?
a) Diode
b) LED
c) Resistor
d) Capacitor

2. **[Conceptual]** Which instrument range is required to measure reverse-bias leakage current of a silicon diode below breakdown?
a) Ammeter ($0$–$10\ \text{A}$)
b) Milliammeter ($0$–$50\ \text{mA}$)
c) Microammeter ($0$–$100\ \mu\text{A}$)
d) Voltmeter ($0$–$50\ \text{V}$)

3. **[Conceptual]** In a multimeter test, if a component conducts in one direction and emits visible light, it is a:
a) Zener diode
b) Resistor
c) Capacitor
d) LED

4. **[Conceptual]** A capacitor connected across a DC ohmmeter eventually reads:
a) Zero ohms
b) Infinite resistance (steady state)
c) Negative ohms
d) $100\ \Omega$

5. **[Conceptual]** Which precaution is mandatory when plotting reverse breakdown characteristics of a Zener diode?
a) Remove all resistors
b) Connect a protective series resistor $R_s$
c) Heat the diode in boiling water
d) Use AC mains directly

6. **[Conceptual]** In a forward-bias $p$-$n$ diode lab, current jumps sharply above roughly what voltage for **Germanium**?
a) $0.1\ \text{V}$
b) $0.3\ \text{V}$
c) $0.7\ \text{V}$
d) $3.0\ \text{V}$

7. **[Conceptual]** Which curve is used to measure the **Zener breakdown voltage $V_Z$**?
a) 1st quadrant forward $I$-$V$
b) 3rd quadrant reverse $I$-$V$
c) $V$ vs time sine wave
d) $1/u$ vs $1/v$

8. **[Conceptual]** Which multimeter reading proves an ordinary diode is **short-circuited (damaged)**?
a) Low resistance one way, $\infty$ the other
b) Low resistance (~$0\ \Omega$) in BOTH directions
c) $\infty$ in both directions
d) Glows red

9. **[Conceptual]** An open-circuited (burnt) resistor reads what value on a digital ohmmeter?
a) $0\ \Omega$
b) Rated value
c) $\infty$ (OL) in both directions
d) Half its rated value

10. **[Conceptual]** When checking a capacitor in continuity mode, observing a brief initial deflection followed by $\infty$ indicates:
a) Broken open capacitor
b) Healthy capacitor charging up
c) Resistor
d) Shorted diode

11. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Which biasing configuration is used to measure the forward dynamic resistance of a $p$-$n$ junction diode in the lab?
a) Reverse bias with $\mu\text{A}$ meter
b) Unbiased open circuit
c) Forward bias with variable DC voltage, mA meter in series, and voltmeter in parallel
d) AC source without resistor

12. **[JEE Main 2024 Apr — 09 Apr Shift 2]** An electronic device whose $I$-$V$ curve drops steeply downward at a sharp constant reverse voltage $-V_Z$ is used as:
a) A diode rectifier
b) A Zener diode voltage regulator
c) A linear ohmic resistor
d) A solar cell

13. **[JEE Main 2025 Apr]** A bi-convex lens has equal radii of curvature $R = \frac{1}{6}\ \text{cm}$. If it is replaced by another convex lens of the same material with unequal radii ($R_1 \neq R_2$) and the same optical power, a possible pair $(R_1, R_2)$ is:
a) $\frac{1}{3}\ \text{cm}$ and $\frac{1}{3}\ \text{cm}$
b) $\frac{1}{5}\ \text{cm}$ and $\frac{1}{7}\ \text{cm}$
c) $\frac{1}{3}\ \text{cm}$ and $\frac{1}{7}\ \text{cm}$
d) $\frac{1}{6}\ \text{cm}$ and $\frac{1}{9}\ \text{cm}$

14. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Using a convex lens of power $+5\ \text{D}$ ($f = 20\ \text{cm}$), five students recorded $(|u|, v)$ in cm as $(25, 96)$, $(30, 62)$, $(35, 37)$, $(45, 35)$, and $(50, 32)$. Which student's reading fails the thin-lens lab check?
a) $P_1$
b) $P_2$
c) $P_3$
d) $P_5$

15. **[JEE Main 2021 Feb — 26 Feb Shift 1]** Assertion A: An electron microscope can achieve better resolving power than an optical microscope.
    Reason R: The de Broglie wavelength of electrons emitted from an electron gun is much smaller than the wavelength of visible light.
    Choose the correct option:
a) A is true but R is false
b) Both A and R are true but R is NOT the correct explanation of A
c) Both A and R are true and R is the correct explanation of A
d) A is false but R is true

### Answer Key (Topic 20.5)

1. c
2. c
3. d
4. b
5. b
6. b
7. b
8. b
9. c
10. b
11. c
12. b
13. b
14. c
15. c

### Step-by-Step Solutions (Topic 20.5)

1. **c:** Ohmic resistors obey $V = IR$ equally in both directions.
2. **c:** Reverse leakage current below breakdown is in microamperes ($\mu\text{A}$).
3. **d:** Unidirectional conduction with visible photon emission identifies an LED.
4. **b:** Once charged, an ideal capacitor blocks DC completely ($R \to \infty$).
5. **b:** Protective $R_s$ prevents runaway thermal damage at breakdown.
6. **b:** Germanium knee voltage is $\approx 0.3\ \text{V}$ (Silicon is $\approx 0.7\ \text{V}$).
7. **b:** Zener breakdown occurs in the reverse-bias 3rd quadrant.
8. **b:** A healthy diode blocks in reverse; $0\ \Omega$ both ways means shorted failure.
9. **c:** Open circuit means infinite resistance (OL) in either direction.
10. **b:** Brief charging current followed by steady open-circuit reading characterizes a working capacitor.
11. **c:** Dynamic resistance $r_d = \Delta V/\Delta I$ is measured in forward bias with series mA meter and parallel voltmeter.
12. **b:** Sharp constant-voltage reverse breakdown characterizes a Zener diode voltage regulator.
13. **b:** By the lensmaker's formula, equal power requires $\frac{1}{R_1} + \frac{1}{R_2} = \frac{2}{R} = 12\ \text{cm}^{-1}$. For $\left(\frac{1}{5}, \frac{1}{7}\right)$, $\frac{1}{R_1} + \frac{1}{R_2} = 5 + 7 = 12\ \text{cm}^{-1}$.
14. **c:** Check $1/|u| + 1/v$ against $1/20 = 0.05$: $P_3$ gives $1/35 + 1/37 = 0.0556$, way off compared to all other students ($\approx 0.050$).
15. **c:** Resolving power $\propto 1/\lambda$; shorter electron de Broglie wavelength gives far sharper resolution (both true, R explains A).

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2024 Apr — 05 Apr Shift 2]** A Vernier callipers has $20$ Vernier divisions coinciding with $19$ main-scale divisions. The least count is $0.1\ \text{mm}$. One main-scale division equals:
a) $0.5\ \text{mm}$
b) $2\ \text{mm}$
c) $5\ \text{mm}$
d) $1\ \text{mm}$

2. **[JEE Main 2024 Apr — 06 Apr Shift 1]** Measuring a wire diameter with a screw gauge (pitch $1\ \text{mm}$, $100$ circular divisions), MSR $= 1\ \text{mm}$ and CSR $= 42$. If diameter is $\frac{x}{50}\ \text{mm}$, the value of $x$ is:
a) $21$
b) $142$
c) $71$
d) $42$

3. **[JEE Main 2024 Apr — 06 Apr Shift 2]** In a Vernier calliper with $50\,\text{VSD} = 49\,\text{MSD}$, when jaws touch, Vernier zero shifts left and 4th division coincides, with zero error magnitude $0.04\ \text{mm}$. How many main-scale divisions sit in $1\ \text{cm}$?
a) $10$
b) $5$
c) $20$
d) $40$

4. **[JEE Main 2024 Apr — 08 Apr Shift 1]** A sphere's diameter is measured with a Vernier calliper ($9\,\text{MSD} = 10\,\text{VSD}$, $1\,\text{MSD} = 1\ \text{mm}$). Reading shows MSR $= 2\ \text{cm}$ and 2nd Vernier mark coinciding. If mass $= 8.635\ \text{g}$, the density of the sphere is:
a) $2.0\ \text{g/cm}^3$
b) $1.7\ \text{g/cm}^3$
c) $2.2\ \text{g/cm}^3$
d) $2.5\ \text{g/cm}^3$

5. **[JEE Main 2024 Apr — 08 Apr Shift 2]** Least count of a Vernier calliper is $\frac{1}{20N}\ \text{cm}$ and $1\,\text{MSD} = 1\ \text{mm}$. The number of main-scale divisions coinciding with $N$ Vernier divisions is:
a) $2N - 1$
b) $\frac{2N - 1}{N}$
c) $\frac{2N - 1}{2}$
d) $\frac{2N - 1}{20}$

6. **[JEE Main 2024 Apr — 08 Apr Shift 2]** A screw gauge has $100$ circular divisions and pitch $1\ \text{mm}$. Closed jaws show zero $5$ divisions *below* reference line. Measuring a wire shows $4$ linear divisions and $60$ circular divisions. The true diameter is:
a) $3.35\ \text{mm}$
b) $4.65\ \text{mm}$
c) $4.55\ \text{mm}$
d) $4.60\ \text{mm}$

7. **[JEE Main 2024 Apr — 09 Apr Shift 1]** One main-scale division of a Vernier calliper is $m$ units. If $n$ MSD coincide with $(n + 1)$ VSD, the least count is:
a) $n/(n+1)$
b) $1/(n+1)$
c) $m/(n+1)$
d) $m/[n(n+1)]$

8. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Ten divisions on the main scale of a Vernier calliper coincide with $11$ divisions on the Vernier scale. If each main-scale division equals $5$ units, the least count is:
a) $1/11$
b) $10/11$
c) $50/11$
d) $5/11$

9. **[JEE Main 2024 Jan — 27 Jan Shift 2]** Assertion (A): If positive zero error exists in a Vernier calliper, the taken reading exceeds the actual reading.
    Reason (R): Zero error may occur from manufacturing defect or rough handling.
    Choose the correct option:
a) Both (A) and (R) are correct and (R) explains (A)
b) Both (A) and (R) are correct but (R) does NOT explain (A)
c) (A) is true but (R) is false
d) (A) is false but (R) is true

10. **[JEE Main 2023 Apr — 10 Apr Shift 2]** A Vernier callipers ($\text{LC} = 0.1\ \text{mm}$) has closed-jaw zero right of main zero with 6th Vernier mark coinciding. For a bob, zero lies between $3.2\ \text{cm}$ and $3.3\ \text{cm}$ with 4th mark coinciding. The measured diameter is:
a) $3.22\ \text{cm}$
b) $3.18\ \text{cm}$
c) $3.26\ \text{cm}$
d) $3.25\ \text{cm}$

11. **[JEE Main 2021 Aug — 31 Aug Shift 2]** For a spherical bob using a Vernier calliper ($9\,\text{MSD} = 10\,\text{VSD}, 1\,\text{MSD} = 1\ \text{mm}$), MSR $= 10\ \text{mm}$, 8th mark coincides, and positive zero error $= 0.04\ \text{cm}$. The **radius** of the bob is ____ $\times 10^{-2}\ \text{cm}$.
a) $50$
b) $52$
c) $54$
d) $104$

12. **[JEE Main 2021 Aug — 26 Aug Shift 1]** A screw gauge has pitch $0.5\ \text{mm}$ and $50$ circular divisions; when closed, 5th circular division coincides with the reference line. For an object, MSR $= 5\ \text{mm}$ and 20th division coincides. True reading is:
a) $5.00\ \text{mm}$
b) $5.25\ \text{mm}$
c) $5.15\ \text{mm}$
d) $5.20\ \text{mm}$

13. **[JEE Main 2021 Jul — 27 Jul Shift 1]** Assertion A: In $5$ full rotations a screw gauge travels $5\ \text{mm}$ on main scale with $50$ circular divisions, so its least count is $0.001\ \text{cm}$.
    Reason R: Least count $=$ Pitch / Total circular divisions.
    Choose the correct option:
a) A is not correct but R is correct
b) Both A and R are correct and R explains A
c) A is correct but R is not correct
d) Both A and R are correct but R does NOT explain A

14. **[JEE Main 2021 Mar — 16 Mar Shift 1]** One MSD of a Vernier calliper is $a\ \text{cm}$, and $n$ VSD coincide with $(n - 1)$ MSD. The least count in **mm** is:
a) $10na/(n-1)$
b) $10a/(n-1)$
c) $(n-1)a/(10n)$
d) $10a/n$

15. **[JEE Main 2021 Mar — 17 Mar Shift 1]** A Vernier scale ($\text{LC} = 0.01\ \text{cm}$) has positive zero error of $0.2\ \text{mm}$. Vernier zero sits between $8.5\ \text{cm}$ and $8.6\ \text{cm}$, with 6th mark coinciding. Correct measurement is:
a) $8.36\ \text{cm}$
b) $8.54\ \text{cm}$
c) $8.58\ \text{cm}$
d) $8.56\ \text{cm}$

16. **[JEE Main 2025 Jan]** The energy of a system is given as $E(t) = \alpha^3 e^{-\beta t}$, where $\beta = 0.3\ \text{s}^{-1}$. If the percentage errors in $\alpha$ and $t$ are $1.2\%$ and $1.6\%$ respectively, the maximum percentage error in $E$ at $t = 5\ \text{s}$ is:
a) $6\%$
b) $8.4\%$
c) $11.6\%$
d) $4\%$

17. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Two spring constants are measured as $k_1 = (10 \pm 0.2)\ \text{N/m}$ and $k_2 = (20 \pm 0.3)\ \text{N/m}$. Connected in parallel, the percentage error in $k_{\text{eq}}$ is:
a) $1.33\%$
b) $1.67\%$
c) $2.67\%$
d) $2.33\%$

18. **[JEE Main 2025 Apr]** A solid steel ball of diameter $3.6\ \text{mm}$ acquires terminal velocity $2.45 \times 10^{-2}\ \text{m/s}$ while falling through an oil of density $925\ \text{kg m}^{-3}$. Given steel density $7825\ \text{kg m}^{-3}$ and $g = 9.8\ \text{m/s}^2$, the viscosity of the oil in SI units is:
a) $2.18$
b) $2.38$
c) $1.68$
d) $1.99$

19. **[JEE Main 2025 Jan]** In the experiment to measure viscosity $\eta$ of a liquid using a falling sphere of radius $R$, consider: (A) Graph between terminal velocity $V_T$ and $R$ is a parabola; (B) Terminal velocities of different-diameter balls are constant; (C) Measurement of $V_T$ depends on temperature; (D) This experiment can assess the density of the liquid; (E) Initial launch speed changes $\eta$. Correct statements are:
a) A, B and E Only
b) B, D and E Only
c) A, C and D Only
d) C, D and E Only

20. **[JEE Main 2025 Apr]** Adding three particle masses $435.42\ \text{g}, 226.3\ \text{g}$, and $0.125\ \text{g}$ with proper significant-figure rules gives:
a) $661.845\ \text{g}$
b) $662\ \text{g}$
c) $661.8\ \text{g}$
d) $661.84\ \text{g}$

21. **[Practice]** In a resonance tube ($f = 680\ \text{Hz}$), first resonance occurs at $12.0\ \text{cm}$ and second at $37.0\ \text{cm}$. Speed of sound in air is:
a) $330\ \text{m/s}$
b) $340\ \text{m/s}$
c) $350\ \text{m/s}$
d) $360\ \text{m/s}$

22. **[Practice]** In Question 21 above, the end correction $e$ of the tube is:
a) $0.5\ \text{cm}$
b) $1.0\ \text{cm}$
c) $1.5\ \text{cm}$
d) $2.0\ \text{cm}$

23. **[Practice]** A screw gauge has pitch $0.5\ \text{mm}$ and $50$ circular divisions. While measuring a foil, PSR $= 0.0\ \text{mm}$ and CSR $= 12$, with zero error $-0.02\ \text{mm}$. Foil thickness is:
a) $0.10\ \text{mm}$
b) $0.12\ \text{mm}$
c) $0.14\ \text{mm}$
d) $0.62\ \text{mm}$

24. **[Practice]** A Vernier has $10\,\text{VSD} = 9\,\text{MSD}$ ($1\,\text{MSD} = 1\ \text{mm}$). When jaws close, Vernier zero sits left of main zero and the 8th division coincides. What is the zero error?
a) $+0.8\ \text{mm}$
b) $-0.8\ \text{mm}$
c) $-0.2\ \text{mm}$
d) $+0.2\ \text{mm}$

25. **[Practice]** A metre scale pivots at $50\ \text{cm}$. A $150\ \text{g}$ mass hangs at $20\ \text{cm}$ and an unknown mass $m$ balances it at $75\ \text{cm}$. Find $m$.
a) $120\ \text{g}$
b) $150\ \text{g}$
c) $180\ \text{g}$
d) $200\ \text{g}$

26. **[Practice]** A liquid rises $4\ \text{cm}$ in a capillary tube of radius $r$. In another tube of radius $r/2$ made of the same glass, the same liquid rises:
a) $2\ \text{cm}$
b) $4\ \text{cm}$
c) $8\ \text{cm}$
d) $16\ \text{cm}$

27. **[Practice]** A steel sphere ($r = 1\ \text{mm}$) reaches terminal velocity $2\ \text{cm/s}$ in oil. Assuming identical densities, a sphere of radius $3\ \text{mm}$ reaches:
a) $6\ \text{cm/s}$
b) $9\ \text{cm/s}$
c) $12\ \text{cm/s}$
d) $18\ \text{cm/s}$

28. **[Practice]** In a metre bridge, $R_1 = 5\ \Omega$ and $R_2 = 15\ \Omega$. Where is the null point measured from the left end?
a) $20\ \text{cm}$
b) $25\ \text{cm}$
c) $50\ \text{cm}$
d) $75\ \text{cm}$

29. **[Practice]** In a half-deflection galvanometer lab, $R = 4900\ \Omega$ gives full-scale deflection and parallel shunt $S = 100\ \Omega$ halves deflection. The coil resistance $G$ is approximately:
a) $50\ \Omega$
b) $102\ \Omega$
c) $150\ \Omega$
d) $500\ \Omega$

30. **[Practice]** A travelling microscope measures a slab: $R_1 = 10.50\ \text{cm}$, $R_2 = 8.50\ \text{cm}$, $R_3 = 4.50\ \text{cm}$. Refractive index $n$ is:
a) $1.33$
b) $1.50$
c) $1.60$
d) $1.75$

31. **[Practice]** In a calorimeter ($50\ \text{g}$ water equivalent) holding $150\ \text{g}$ water at $20^\circ\text{C}$, $100\ \text{g}$ of metal at $100^\circ\text{C}$ settles at $24^\circ\text{C}$. If $c_w = 1\ \text{cal/(g}\cdot^\circ\text{C)}$, find $c_s$ of the metal.
a) $0.05\ \text{cal/(g}\cdot^\circ\text{C)}$
b) $0.105\ \text{cal/(g}\cdot^\circ\text{C)}$
c) $0.20\ \text{cal/(g}\cdot^\circ\text{C)}$
d) $0.42\ \text{cal/(g}\cdot^\circ\text{C)}$

32. **[Practice]** A concave mirror produces a real image of an object pin at $u = -30\ \text{cm}, v = -60\ \text{cm}$ with zero parallax. Its focal length is:
a) $-15\ \text{cm}$
b) $-20\ \text{cm}$
c) $-30\ \text{cm}$
d) $-45\ \text{cm}$

33. **[Practice]** In a prism deviation experiment ($A = 60^\circ$), plotting $\delta$ vs $i$ gives $\delta_m = 60^\circ$. What is the refractive index of the prism?
a) $\sqrt{2}$
b) $1.5$
c) $\sqrt{3}$
d) $2.0$

34. **[Practice]** A student measures $C = \frac{p q^2}{r^3 \sqrt{s}}$ with percentage errors $1\%, 2\%, 3\%, 2\%$ in $p, q, r, s$ respectively. Maximum percentage error in $C$ is:
a) $8\%$
b) $12\%$
c) $15\%$
d) $18\%$

35. **[Practice]** Rounding $1326.186$ to $3$ significant figures yields:
a) $1326$
b) $1330$
c) $1320$
d) $1300$

36. **[Practice]** Which instrument measures the thickness of a microscope cover slip most accurately?
a) Metre scale
b) Screw gauge ($\text{LC} = 0.01\ \text{mm}$)
c) Measuring tape
d) Compass

37. **[Practice]** In a forward-biased Si diode lab, a $1\ \text{k}\Omega$ series resistor sits with a $5.7\ \text{V}$ battery. The milliammeter reads:
a) $0.5\ \text{mA}$
b) $5.0\ \text{mA}$
c) $5.7\ \text{mA}$
d) $50\ \text{mA}$

38. **[Practice]** On a digital multimeter in resistance mode, swapping leads across a healthy **LED** shows:
a) Same finite resistance both ways
b) Conduction + glow one way, open ($\infty$) the other way
c) $0\ \Omega$ both ways
d) $\infty$ both ways

39. **[Practice]** In Searle's Young's modulus experiment, if load $M$ is doubled within the elastic limit, the elongation $\Delta L$:
a) Halves
b) Doubles
c) Quadruples
d) Stays unchanged

40. **[Practice]** Why must a simple pendulum's effective length $l$ be measured to the **centre of the spherical bob** rather than to the hook on top?
a) To ignore string weight
b) Because the centre of mass sits at the bob's centre (radius $r$ adds to string length $l_0$)
c) To double period $T$
d) To eliminate air drag

### Answer Key (Unit-End Practice Set)

1. b
2. c
3. c
4. a
5. c
6. c
7. c
8. d
9. b
10. b
11. b
12. c
13. a
14. d
15. b
16. a
17. b
18. d
19. c
20. c
21. b
22. a
23. c
24. c
25. c
26. c
27. d
28. b
29. b
30. b
31. b
32. b
33. c
34. c
35. b
36. b
37. b
38. b
39. b
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **b:** $\text{LC} = 1\,\text{MSD} - \frac{19}{20}\,\text{MSD} = \frac{1}{20}\,\text{MSD} = 0.1\ \text{mm} \implies 1\,\text{MSD} = 2\ \text{mm}$.
2. **c:** Diameter $= 1 + 42(0.01) = 1.42\ \text{mm} = \frac{71}{50}\ \text{mm} \implies x = 71$.
3. **c:** $\text{LC} = \text{MSD}/50$. $|e| = 4\,\text{LC} = 0.04\ \text{mm} \implies \text{LC} = 0.01\ \text{mm} \implies 1\,\text{MSD} = 0.5\ \text{mm}$. Thus $1\ \text{cm} = 10\ \text{mm}$ holds $10/0.5 = 20$ divisions.
4. **a:** $\text{LC} = 0.1\ \text{mm} = 0.01\ \text{cm}$. $d = 2.02\ \text{cm}$. Volume $= \frac{4}{3}\pi(1.01)^3 \approx 4.32\ \text{cm}^3$. Density $= 8.635/4.32 \approx 2.0\ \text{g/cm}^3$.
5. **c:** $\text{LC} = \frac{1}{20N}\ \text{cm} = \frac{1}{2N}\ \text{mm} = 1 - \frac{x}{N} \implies \frac{x}{N} = 1 - \frac{1}{2N} = \frac{2N-1}{2N} \implies x = \frac{2N-1}{2}$.
6. **c:** $\text{LC} = 0.01\ \text{mm}$. Below line $\implies e = +0.05\ \text{mm}$. True $= 4 + 0.60 - 0.05 = 4.55\ \text{mm}$.
7. **c:** $1\,\text{VSD} = \frac{n}{n+1}m \implies \text{LC} = m - \frac{n}{n+1}m = \frac{m}{n+1}$.
8. **d:** $1\,\text{VSD} = \frac{10}{11}(5) \implies \text{LC} = 5\left(1 - \frac{10}{11}\right) = \frac{5}{11}$ units.
9. **b:** Positive zero error inflates readings (A true), and manufacturing defects/rough handling can cause zero error (R true), though R is not the logical explanation of why readings exceed actual values.
10. **b:** $e = +0.6\ \text{mm} = +0.06\ \text{cm}$. Observed $= 3.24\ \text{cm}$. True $= 3.24 - 0.06 = 3.18\ \text{cm}$.
11. **b:** Observed $= 10.8\ \text{mm}$. True diameter $= 10.8 - 0.4 = 10.4\ \text{mm}$. Radius $= 5.2\ \text{mm} = 52 \times 10^{-2}\ \text{cm}$.
12. **c:** $\text{LC} = 0.5/50 = 0.01\ \text{mm}$. $e = +0.05\ \text{mm}$. True $= 5 + 0.20 - 0.05 = 5.15\ \text{mm}$.
13. **a:** Pitch $= 5\ \text{mm}/5 = 1\ \text{mm}$, so $\text{LC} = 1/50 = 0.02\ \text{mm} = 0.002\ \text{cm}$ (NOT $0.001\ \text{cm}$!). Thus A is false, R is true.
14. **d:** $\text{LC} = a - \frac{n-1}{n}a = \frac{a}{n}\ \text{cm} = \frac{10a}{n}\ \text{mm}$.
15. **b:** $e = +0.02\ \text{cm}$. Observed $= 8.56\ \text{cm}$. True $= 8.56 - 0.02 = 8.54\ \text{cm}$.
16. **a:** $\ln E = 3\ln\alpha - \beta t \implies \left|\frac{\Delta E}{E}\right|_{\max} = 3\frac{\Delta\alpha}{\alpha} + \beta\Delta t = 3(0.012) + 0.3(0.016 \times 5) = 0.036 + 0.024 = 0.060 = 6\%$.
17. **b:** $k_{\text{eq}} = 30 \pm 0.5\ \text{N/m}$. $\%$ error $= \frac{0.5}{30}\times 100\% = 1.67\%$.
18. **d:** By Stokes' law, $\eta = \frac{2(\rho_s - \rho_l)r^2 g}{9v_T} = \frac{2(7825 - 925)(1.8 \times 10^{-3})^2(9.8)}{9(2.45 \times 10^{-2})} \approx 1.99\ \text{Pa}\cdot\text{s}$.
19. **c:** $V_T = \frac{2R^2 g(\sigma - \rho)}{9\eta} \propto R^2$ (parabola, A true; depends on diameter, B false; $\eta$ depends on $T$, C true; density can be assessed if $\eta$ known, D true; $\eta$ is a liquid property independent of initial launch speed, E false).
20. **c:** Sum $= 661.845\ \text{g}$; limited to 1 decimal place ($226.3\ \text{g}$) $\implies 661.8\ \text{g}$.
21. **b:** $v = 2f(l_2 - l_1) = 2(680)(0.37 - 0.12) = 1360(0.25) = 340\ \text{m/s}$.
22. **a:** $e = (l_2 - 3l_1)/2 = (37 - 36)/2 = 0.5\ \text{cm}$.
23. **c:** $\text{LC} = 0.01\ \text{mm}$. Observed $= 0.12\ \text{mm}$. True $= 0.12 - (-0.02) = 0.14\ \text{mm}$.
24. **c:** Negative zero error $= -(10 - 8)(0.1) = -0.2\ \text{mm}$.
25. **c:** Lever arms: $d_1 = 30\ \text{cm}, d_2 = 25\ \text{cm}$. $150(30) = m(25) \implies m = 180\ \text{g}$.
26. **c:** $h \propto 1/r$; halving $r$ doubles rise to $8\ \text{cm}$.
27. **d:** $v_T \propto r^2$; tripling $r$ multiplies $v_T$ by $9$: $2 \times 9 = 18\ \text{cm/s}$.
28. **b:** $5/15 = l/(100-l) \implies l = 25\ \text{cm}$.
29. **b:** $G = \frac{4900 \times 100}{4800} \approx 102.1\ \Omega$.
30. **b:** $n = \frac{|4.50 - 10.50|}{|4.50 - 8.50|} = \frac{6.00}{4.00} = 1.50$.
31. **b:** $100 c_s (76) = (150 + 50)(1)(4) = 800 \implies c_s = 800/7600 \approx 0.105\ \text{cal/(g}\cdot^\circ\text{C)}$.
32. **b:** $f = \frac{(-30)(-60)}{-90} = -20\ \text{cm}$.
33. **c:** $n = \frac{\sin((60+60)/2)}{\sin 30^\circ} = \frac{\sin 60^\circ}{0.5} = \sqrt{3}$.
34. **c:** $\% = 1 + 2(2) + 3(3) + \frac{1}{2}(2) = 1 + 4 + 9 + 1 = 15\%$.
35. **b:** Rounding $1326.186$ to 3 significant figures yields $1330$.
36. **b:** Screw gauge resolves down to $0.01\ \text{mm}$, far sharper than rulers or tapes.
37. **b:** $I = (5.7 - 0.7)/1000 = 5.0\ \text{mA}$.
38. **b:** LED conducts and emits light in forward bias, blocking completely in reverse.
39. **b:** By Hooke's law, $\Delta L \propto F \propto M$.
40. **b:** Effective pendulum length runs from pivot to centre of mass (bob centre): $l = l_{\text{string}} + r_{\text{bob}}$.
