# Unit 15: Electromagnetic Waves (Class 12 — Sequence 15 of 19)

## Complete List of AMUEEE Topics in Unit 15

- Topic 15.1: Displacement current, Electromagnetic waves and their characteristics (qualitative ideas only), Transverse nature of electromagnetic waves.
- Topic 15.2: Electromagnetic spectrum (radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays) including elementary facts about their uses.

---

## Topic 15.1: Displacement Current, Electromagnetic Waves, Characteristics, and Transverse Nature

### Full Detailed Explanation

#### Everyday Intuition
In Unit 14, we learned that a **changing magnetic field** creates an electric field. James Clerk Maxwell asked the mirror-image question: "Does a **changing electric field** create a magnetic field?" YES! Imagine a charging capacitor: conduction current flows through the wire up to the metal plate, stops at the empty gap, and continues out the other wire. Inside the empty gap, no electrons jump across—instead, the **changing electric field** acts just like an electric current (**Displacement Current**) and creates a magnetic field! Once an electric field and a magnetic field start creating each other in a self-sustaining chain reaction, they race through empty space at the speed of light—that is an **Electromagnetic (EM) Wave**!

#### Step-by-Step Concept Mechanism
1. **Displacement Current ($I_d$):**
   - Produced by a **time-varying electric flux** ($\frac{d\phi_E}{dt}$):
$$I_d = \epsilon_0 \frac{d\phi_E}{dt}$$
   - **Modified Ampere-Maxwell Law:** $\oint \vec{B} \cdot d\vec{l} = \mu_0 (I_c + I_d)$.
   - **Crucial Continuity Rule:** Inside a charging or discharging capacitor, the displacement current $I_d$ between the plates is **ALWAYS EQUAL** to the conduction current $I_c$ in the connecting wires:
$$I_d = I_c = C \frac{dV}{dt}$$
2. **Transverse Nature of Electromagnetic Waves:**
   - Produced by **accelerated electric charges** (e.g., oscillating electrons in an antenna).
   - The electric field vector ($\vec{E}$), magnetic field vector ($\vec{B}$), and direction of wave propagation ($\vec{c}$) are **mutually perpendicular** to each other:
$$\vec{E} \perp \vec{B}, \quad \vec{E} \perp \vec{c}, \quad \vec{B} \perp \vec{c}$$
   - **Direction of propagation** is ALWAYS given by the cross product **$\vec{E} \times \vec{B}$**!
   - **In Phase:** $\vec{E}$ and $\vec{B}$ oscillate **in the exact same phase** (phase difference $= 0$, NOT $\pi/2$!)—both reach their maximum and zero at the exact same instant and place.
3. **Key Quantitative Characteristics of EM Waves:**
   - **Speed in vacuum ($c$):**
$$c = \frac{1}{\sqrt{\mu_0 \epsilon_0}} = 3 \times 10^{8}\text{ m/s}$$
   - **Speed in a medium** of relative permittivity $\epsilon_r$ and relative permeability $\mu_r$:
$$v = \frac{1}{\sqrt{\mu \epsilon}} = \frac{c}{\sqrt{\mu_r \epsilon_r}} = \frac{c}{n} \implies n = \sqrt{\mu_r \epsilon_r}$$
   - **Amplitude Ratio:**
$$\frac{E_0}{B_0} = \frac{E}{B} = c = \frac{\omega}{k}$$
   - **Energy Density & Intensity ($I$):**
     * Average electric energy density $=$ Average magnetic energy density: $u_E = u_B = \frac{1}{4}\epsilon_0 E_0^{2} = \frac{B_0^{2}}{4\mu_0}$.
     * Total average energy density: $u = \frac{1}{2}\epsilon_0 E_0^{2} = \frac{B_0^{2}}{2\mu_0} = \epsilon_0 E_{\text{rms}}^{2}$.
     * **Intensity** (power per unit area): $I = u \cdot c = \frac{1}{2}\epsilon_0 E_0^{2} c = \frac{P}{4\pi r^{2}}$ (for a point source).
   - **Momentum & Radiation Pressure ($P_{\text{rad}}$):**
     * Complete absorption: $P_{\text{rad}} = \frac{I}{c}$ (in medium of speed $v$: $P_{\text{rad}} = \frac{I}{v} = \frac{n I}{c}$).
     * Complete reflection: $P_{\text{rad}} = \frac{2I}{c}$.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 380 170" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="380" height="170" fill="#ffffff"/>
  <!-- Axes -->
  <line x1="35" y1="85" x2="345" y2="85" stroke="#0f172a" stroke-width="2"/>
  <polygon points="345,85 337,81 337,89" fill="#0f172a"/>
  <line x1="35" y1="150" x2="35" y2="20" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="15" y1="115" x2="60" y2="55" stroke="#2563eb" stroke-width="1.5"/>
  <!-- E-field Wave (Vertical, Red) -->
  <path d="M 35 85 Q 80 10 125 85 T 215 85 T 305 85" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <!-- B-field Wave (Horizontal/Tilted, Blue) -->
  <path d="M 35 85 Q 80 120 125 85 T 215 85 T 305 85" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Labels -->
  <text x="352" y="89" font-family="sans-serif" font-size="11" fill="#0f172a">x (c)</text>
  <text x="20" y="25" font-family="sans-serif" font-size="11" fill="#dc2626" font-weight="bold">E (y)</text>
  <text x="58" y="52" font-family="sans-serif" font-size="11" fill="#2563eb" font-weight="bold">B (z)</text>
  <text x="190" y="160" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">E perp B perp c  |  Direction = E x B  |  In Phase</text>
</svg>

#### Formulas, Symbols & SI Units
- Displacement current: $I_d = \epsilon_0 \frac{d\phi_E}{dt} = C \frac{dV}{dt}$
- Speed in vacuum: $c = \frac{1}{\sqrt{\mu_0 \epsilon_0}} = 3 \times 10^{8}\text{ m/s}$
- Field ratio: $\frac{E_0}{B_0} = c = \frac{\omega}{k}$
- Intensity: $I = \frac{1}{2}\epsilon_0 E_0^{2} c$
- Radiation pressure (absorbed): $P_{\text{rad}} = \frac{I}{c}$
- $I_d$: Displacement current, SI unit is ampere ($\text{A}$).
- $I$: Wave intensity, SI unit is $\text{W/m}^{2}$.
- $P_{\text{rad}}$: Radiation pressure, SI unit is $\text{N/m}^{2}$ (or $\text{Pa}$).

#### Common Mistakes & Traps
- **Trap 1:** Thinking $\vec{E}$ and $\vec{B}$ have a phase difference of $90^{\circ}$ ($\pi/2$) because they are perpendicular in space! **Correction:** They are perpendicular in **space** ($90^{\circ}$ angle), NOT in **phase** (phase difference $= 0^{\circ}$)!
- **Trap 2:** Forgetting that $I \propto E_0^{2}$, so if bulb power $P$ drops to $1/4$ at the same distance, $E_0$ drops to **$\sqrt{1/4} = 1/2$** (NOT $1/4$!).

#### AMUEEE Speed Shortcuts
- **Instant Direction Check:** To check if a pair $(\vec{E}, \vec{B})$ is valid for a wave along $+\hat{i}$, verify TWO things: (1) $\vec{E} \cdot \vec{B} = 0$, and (2) $\vec{E} \times \vec{B}$ points along $+\hat{i}$!
- **Quick $E \leftrightarrow B$ Conversion:** $B = \frac{E}{3 \times 10^{8}}$ and $E = 3 \times 10^{8} B$.

---

### Solved Examples (Topic 15.1)

#### Example 1 (Basic Foundation)
**Question:** An EM wave in vacuum has an electric field amplitude of $150\text{ V/m}$. Find its magnetic field amplitude.
**Solution:**
- Step 1: $B_0 = \frac{E_0}{c} = \frac{150}{3 \times 10^{8}} = 5 \times 10^{-7}\text{ T}$.

#### Example 2 (Application)
**Question:** An EM wave propagates along the $+z$-axis with its electric field oscillating along the $+x$-axis. Along which axis does its magnetic field oscillate?
**Solution:**
- Step 1: Direction of propagation $= \hat{E} \times \hat{B} = +\hat{k}$. Since $\hat{i} \times \hat{j} = +\hat{k}$, $\vec{B}$ oscillates along the **$+y$-axis**.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A plane EM wave of intensity $300\text{ W/m}^{2}$ falls normally on a perfectly absorbing surface. Find the radiation pressure exerted on the surface.
**Solution:**
- Step 1: $P_{\text{rad}} = \frac{I}{c} = \frac{300}{3 \times 10^{8}} = 10^{-6}\text{ N/m}^{2}$.

#### Example 4 (Application)
**Question:** A parallel plate capacitor has circular plates of radius $R = 6.0\text{ cm}$ separated by $d = 2.0\text{ mm}$. It is being charged at a constant rate such that the electric field between the plates increases at $\frac{dE}{dt} = 1.0 \times 10^{12}\text{ V/(m}\cdot\text{s)}$. Calculate the displacement current between the plates. ($\epsilon_0 = 8.85 \times 10^{-12}\text{ F/m}$)
**Solution:**
- Step 1: Plate area: $A = \pi R^{2} = \pi(0.06)^{2} = 3.6\pi \times 10^{-3}\text{ m}^{2} \approx 1.131 \times 10^{-2}\text{ m}^{2}$.
- Step 2: Displacement current:
$$I_d = \epsilon_0 A \frac{dE}{dt} = (8.85 \times 10^{-12})(1.131 \times 10^{-2})(1.0 \times 10^{12}) \approx 0.10\text{ A}$$

#### Example 5 (AMUEEE Entrance Level)
**Question:** The magnetic field of a plane electromagnetic wave travelling in free space is given by $B_y = 2 \times 10^{-7}\sin(0.5 \times 10^{3}x + 1.5 \times 10^{11}t)\text{ T}$. Determine (a) the direction of propagation, (b) the wavelength and frequency, and (c) the expression for the electric field vector $\vec{E}$.
**Solution:**
- Step 1: The argument $(kx + \omega t)$ has a **plus** sign between $x$ and $t$, so the wave propagates along the **negative $x$-axis** ($-\hat{i}$).
- Step 2: $k = 500\text{ m}^{-1} \implies \lambda = \frac{2\pi}{k} = \frac{2\pi}{500} \approx 0.0126\text{ m} = 1.26\text{ cm}$. Frequency $f = \frac{\omega}{2\pi} = \frac{1.5 \times 10^{11}}{2\pi} \approx 2.39 \times 10^{10}\text{ Hz}$.
- Step 3: Amplitude $E_0 = c B_0 = (3 \times 10^{8})(2 \times 10^{-7}) = 60\text{ V/m}$.
- Step 4: Since $\hat{E} \times \hat{B} = \hat{k}_{\text{prop}} = -\hat{i}$ and $\hat{B} = +\hat{j}$, we need $\hat{E} \times \hat{j} = -\hat{i} \implies \hat{E} = +\hat{k}$. Thus:
$$E_z = 60\sin(0.5 \times 10^{3}x + 1.5 \times 10^{11}t)\text{ V/m}$$

---

### "Try These" Questions (Topic 15.1)
1. **[AMUEEE 2017]** The charging current for a capacitor at any instant is $0.78\text{ A}$. The displacement current across the capacitor plates at that instant is:
   a) $\frac{0.78}{\epsilon_0}\text{ A}$
   b) $0.78\mu_0\text{ A}$
   c) $\frac{0.78}{2}\text{ A}$
   d) $0.78\text{ A}$

2. **[AMUEEE 2018]** In electromagnetic waves travelling in vacuum:
   (i) The electric field $\vec{E}$ is always perpendicular to the magnetic field $\vec{B}$.
   (ii) The cross product $\vec{E} \times \vec{B}$ always gives the direction in which the wave travels.
   (iii) The fields $\vec{E}$ and $\vec{B}$ vary sinusoidally.
   (iv) There is a phase difference of $\frac{\pi}{2}$ between $\vec{E}$ and $\vec{B}$.
   The correct statements are:
   a) (i), (iii)
   b) (i), (iii), (iv)
   c) (i), (ii), (iii), (iv)
   d) (i), (ii), (iii)

3. **[AMUEEE 2019]** The magnetic field amplitude of an electromagnetic wave is $2 \times 10^{-7}\text{ T}$. Its electric field amplitude if the wave is travelling in free space is:
   a) $6\text{ V/m}$
   b) $60\text{ V/m}$
   c) $\frac{10}{6}\text{ V/m}$
   d) None of these

4. **[AMUEEE 2022]** A capacitor of capacitance $C$ is connected across an AC source of voltage $v = v_0\sin\omega t$. The displacement current between the plates of the capacitor would be:
   a) $I_d = v_0 \omega C \cos\omega t$
   b) $I_d = \frac{v_0}{\omega C}\cos\omega t$
   c) $I_d = \frac{v_0}{\omega C}\sin\omega t$
   d) $I_d = v_0 \omega C \sin\omega t$

5. **[Practice Question]** Electromagnetic waves are produced by:
   a) Stationary charges
   b) Charges moving with uniform velocity
   c) Accelerated charges
   d) Neutral particles at rest

6. **[Practice Question]** In an electromagnetic wave, the ratio of average electric energy density to average magnetic energy density is:
   a) $1 : 2$
   b) $2 : 1$
   c) $1 : 1$
   d) $c : 1$

7. **[Practice Question]** The speed of electromagnetic waves in free space is given by:
   a) $\sqrt{\mu_0 \epsilon_0}$
   b) $\frac{1}{\sqrt{\mu_0 \epsilon_0}}$
   c) $\sqrt{\frac{\mu_0}{\epsilon_0}}$
   d) $\frac{1}{\mu_0 \epsilon_0}$

8. **[AMUEEE Pattern Practice]** A plane electromagnetic wave propagates along the $+z$-direction in vacuum. If its electric field at an instant points along $-\hat{j}$, then its magnetic field at that instant points along:
   a) $+\hat{i}$
   b) $-\hat{i}$
   c) $+\hat{k}$
   d) $-\hat{k}$

9. **[Practice Question]** A parallel plate capacitor of plate area $0.1\text{ m}^{2}$ is connected to a circuit such that the displacement current between the plates is $8.85\text{ mA}$. The rate of change of electric field $\frac{dE}{dt}$ between the plates is: ($\epsilon_0 = 8.85 \times 10^{-12}\text{ F/m}$)
   a) $10^{9}\text{ V/(m}\cdot\text{s)}$
   b) $10^{10}\text{ V/(m}\cdot\text{s)}$
   c) $10^{11}\text{ V/(m}\cdot\text{s)}$
   d) $10^{8}\text{ V/(m}\cdot\text{s)}$

10. **[Practice Question]** The Poynting vector $\vec{S}$, which gives the energy flux (power per unit area) of an electromagnetic wave, is defined as:
   a) $\vec{S} = \mu_0(\vec{E} \times \vec{B})$
   b) $\vec{S} = \frac{1}{\mu_0}(\vec{E} \times \vec{B})$
   c) $\vec{S} = \epsilon_0(\vec{B} \times \vec{E})$
   d) $\vec{S} = \frac{1}{\epsilon_0}(\vec{E} \cdot \vec{B})$

11. **[Practice Question]** In an electromagnetic wave propagating in vacuum, the phase difference between the electric field $\vec{E}$ and the magnetic field $\vec{B}$ is:
   a) $0$
   b) $\pi/4$
   c) $\pi/2$
   d) $\pi$

12. **[Practice Question]** The average intensity $I$ of a plane electromagnetic wave in vacuum with peak electric field $E_0$ is:
   a) $\epsilon_0 c E_0^{2}$
   b) $\frac{1}{2}\epsilon_0 c E_0^{2}$
   c) $\frac{1}{4}\epsilon_0 c E_0^{2}$
   d) $\frac{E_0^{2}}{2\mu_0 c}$

13. **[Practice Question]** If an electromagnetic wave of intensity $I$ is incident normally on a **perfectly absorbing** surface, the radiation pressure exerted on the surface is:
   a) $\frac{2I}{c}$
   b) $\frac{I}{c}$
   c) $\frac{I}{2c}$
   d) $Ic$

14. **[Practice Question]** The Ampere-Maxwell law correctly relates $\oint \vec{B}\cdot d\vec{l}$ to:
   a) $\mu_0 I_c$ only
   b) $\mu_0 \epsilon_0 \frac{d\Phi_E}{dt}$ only
   c) $\mu_0\left(I_c + \epsilon_0 \frac{d\Phi_E}{dt}\right)$
   d) $\epsilon_0\left(I_c + \mu_0 \frac{d\Phi_B}{dt}\right)$

15. **[Practice Question]** An electromagnetic wave of frequency $3\text{ MHz}$ passes from vacuum into a dielectric medium with relative permittivity $\epsilon_r = 4$ and $\mu_r = 1$. Its wavelength in the medium is:
   a) $100\text{ m}$
   b) $50\text{ m}$
   c) $200\text{ m}$
   d) $25\text{ m}$

#### Answer Key (Topic 15.1)
1. d
2. d
3. b
4. a
5. c
6. c
7. b
8. a
9. b
10. b
11. a
12. b
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 15.1)
1. **d:** Displacement current between the plates always equals the conduction current in the wires: $I_d = I_c = 0.78\text{ A}$.
2. **d:** Statements (i), (ii), and (iii) are true. Statement (iv) is false because $\vec{E}$ and $\vec{B}$ are in the same phase (phase difference $= 0$).
3. **b:** $E_0 = c B_0 = (3 \times 10^{8})(2 \times 10^{-7}) = 60\text{ V/m}$.
4. **a:** $I_d = I_c = C\frac{dv}{dt} = C\frac{d}{dt}(v_0\sin\omega t) = v_0 \omega C \cos\omega t$.
5. **c:** Only accelerated charges radiate electromagnetic waves.
6. **c:** Energy is shared equally between the electric and magnetic fields ($1 : 1$).
7. **b:** Maxwell's formula: $c = \frac{1}{\sqrt{\mu_0 \epsilon_0}}$.
8. **a:** Direction of propagation is given by $\hat{E} \times \hat{B} = \hat{k}$. Here $(-\hat{j}) \times (+\hat{i}) = +\hat{k}$, so $\vec{B}$ points along $+\hat{i}$.
9. **b:** $\frac{dE}{dt} = \frac{I_d}{\epsilon_0 A} = \frac{8.85 \times 10^{-3}}{(8.85 \times 10^{-12})(0.1)} = 10^{10}\text{ V/(m}\cdot\text{s)}$.
10. **b:** The Poynting vector is $\vec{S} = \frac{1}{\mu_0}(\vec{E} \times \vec{B})$, with SI unit $\text{W/m}^{2}$, pointing in the direction of wave propagation.
11. **a:** In a plane EM wave in free space, $\vec{E}$ and $\vec{B}$ oscillate strictly **in phase** (reaching zero and maxima simultaneously) while remaining mutually perpendicular.
12. **b:** Total average energy density $u_{\text{avg}} = \frac{1}{2}\epsilon_0 E_0^{2}$, and intensity $I = u_{\text{avg}} c = \frac{1}{2}\epsilon_0 c E_0^{2}$.
13. **b:** For complete absorption, momentum transferred per unit area per second is $P_{\text{rad}} = \frac{I}{c}$ (for complete reflection it doubles to $\frac{2I}{c}$).
14. **c:** Maxwell added the displacement current term $I_d = \epsilon_0\frac{d\Phi_E}{dt}$ to conduction current $I_c$ to preserve continuity of current.
15. **b:** Refractive index $n = \sqrt{\mu_r \epsilon_r} = \sqrt{4} = 2$. In vacuum $\lambda_0 = \frac{3 \times 10^{8}}{3 \times 10^{6}} = 100\text{ m}$, so $\lambda = \frac{\lambda_0}{n} = 50\text{ m}$.

---

## Topic 15.2: Electromagnetic Spectrum—Waves, Wavelength/Frequency Order, and Uses

### Full Detailed Explanation

#### Everyday Intuition
Radio signals, Wi-Fi microwaves, TV remote infrared beams, the rainbow colours you see, sunburn-causing UV rays, hospital X-rays, and nuclear gamma rays are ALL the **exact same thing**—Electromagnetic Waves travelling at $3 \times 10^{8}\text{ m/s}$ in vacuum! The ONLY difference between them is their **wavelength ($\lambda$)** and **frequency ($f$)**.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 205" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Electromagnetic Spectrum (Increasing Frequency → / Decreasing λ →)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u15t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u15t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u15t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u15t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u15t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="197" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Electromagnetic Spectrum (Increasing Frequency → / Decreasing λ →)</text>
  <line x1="40" y1="78" x2="600" y2="78" stroke="currentColor" stroke-width="1.8" marker-end="url(#ak-u15t2)"/>
  <text x="320" y="64" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">c = f·λ = 3 × 10⁸ m/s  (Frequency f increases → · Wavelength λ decreases →)</text>
  <rect x="38" y="96" width="76" height="58" rx="5" fill="#64748B" fill-opacity="0.18" stroke="#64748B" stroke-width="1.4"/><text x="76" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Radio</text><text x="76" y="140" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">&gt;0.1 m</text>
  <rect x="119" y="96" width="76" height="58" rx="5" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="1.4"/><text x="157" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">Micro</text><text x="157" y="140" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">mm–cm</text>
  <rect x="200" y="96" width="76" height="58" rx="5" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.4"/><text x="238" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">Infrared</text><text x="238" y="140" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">700nm–1mm</text>
  <rect x="281" y="96" width="76" height="58" rx="5" fill="#0F9D58" fill-opacity="0.22" stroke="#0F9D58" stroke-width="1.8"/><text x="319" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Visible</text><text x="319" y="140" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">400–700nm</text>
  <rect x="362" y="96" width="76" height="58" rx="5" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.4"/><text x="400" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">UV</text><text x="400" y="140" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">1–400nm</text>
  <rect x="443" y="96" width="76" height="58" rx="5" fill="#2563EB" fill-opacity="0.28" stroke="#2563EB" stroke-width="1.4"/><text x="481" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">X-rays</text><text x="481" y="140" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">10⁻³–1nm</text>
  <rect x="524" y="96" width="76" height="58" rx="5" fill="#DC2626" fill-opacity="0.28" stroke="#DC2626" stroke-width="1.4"/><text x="562" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">Gamma γ</text><text x="562" y="140" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">&lt;10⁻¹² m</text>
  <text x="320" y="182" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Mnemonic: Rich Men In Vegas Use X-ray Goggles (R-M-I-V-U-X-γ)</text>
</svg>

1. **Order of the Electromagnetic Spectrum (Decreasing Wavelength $\lambda$ / Increasing Frequency $f$ & Energy $E = hf$):**
   - **Memory Mnemonic:** **R**ed **M**en **I**n **V**iolet **U**niforms **X**-ray **G**hosts!
   - **1. Radio Waves** ($\lambda > 0.1\text{ m}$): Longest wavelength, lowest frequency. Produced by oscillating LC circuits.
     * *Uses:* AM/FM radio, TV broadcasting, cellular mobile communication, submarine communication ($3$–$30\text{ kHz}$).
   - **2. Microwaves** ($0.1\text{ m}$ to $1\text{ mm}$): Produced by Klystron/Magnetron valves.
     * *Uses:* **Radar** systems (aircraft navigation), **microwave ovens** (resonates with water molecules), satellite communication.
   - **3. Infrared (IR) Waves** ($1\text{ mm}$ to $700\text{ nm}$): Called **heat waves**; produced by hot bodies and vibrating molecules.
     * *Uses:* TV remote controls, night-vision cameras, physical therapy, greenhouse effect (keeping Earth warm).
   - **4. Visible Light** ($700\text{ nm}$ Red to $400\text{ nm}$ Violet): The tiny slice detected by the human eye (ROYGBIV).
   - **5. Ultraviolet (UV) Rays** ($400\text{ nm}$ to $1\text{ nm}$): Produced by Sun, welding arcs, mercury lamps; absorbed by the **ozone layer**.
     * *Uses:* **LASIK eye surgery**, water purification (killing germs), checking fake currency.
   - **6. X-Rays** ($1\text{ nm}$ to $10^{-3}\text{ nm}$): Produced by bombarding heavy metal targets with fast electrons.
     * *Uses:* Medical bone imaging (radiography), crystal structure analysis (Bragg diffraction), airport baggage scanners.
   - **7. Gamma ($\gamma$) Rays** ($\lambda < 10^{-3}\text{ nm}$): Shortest wavelength, highest frequency & energy. Produced by **radioactive nuclei**.
     * *Uses:* Cancer treatment (radiotherapy), sterilizing medical equipment.
2. **Entering a Medium (Glass/Water):**
   - When an EM wave enters a medium of refractive index $n$, its **speed ($v = c/n$)** and **wavelength ($\lambda' = \lambda/n$)** DECREASE, while its **FREQUENCY ($f$) NEVER CHANGES**!

#### Formulas, Symbols & SI Units
- Wave relation: $c = f \lambda$
- Photon energy: $E = h f = \frac{hc}{\lambda}$
- $f$: Frequency, SI unit is hertz ($\text{Hz}$).
- $\lambda$: Wavelength, SI unit is metre ($\text{m}$).

#### Common Mistakes & Traps
- **Trap 1:** Mixing up the order of **Infrared** and **Ultraviolet**! Remember: **Red** has the longest visible wavelength, so **Infra-Red** is on the longer-wavelength side; **Violet** has the shortest visible wavelength, so **Ultra-Violet** is on the shorter-wavelength side!
- **Trap 2:** Thinking frequency changes when light enters glass or water. **Correction:** Frequency depends ONLY on the source and **NEVER changes** across media.

#### AMUEEE Speed Shortcuts
- **Energy & Frequency Order:** $\text{Radio} < \text{Micro} < \text{IR} < \text{Visible} < \text{UV} < \text{X-ray} < \text{Gamma}$.
- **Wavelength Order:** Exact reverse ($\text{Radio}$ is longest, $\text{Gamma}$ is shortest).

---

### Solved Examples (Topic 15.2)

#### Example 1 (Basic Foundation)
**Question:** An FM radio station broadcasts at $100\text{ MHz}$. Find the wavelength of the radio waves.
**Solution:**
- Step 1: $\lambda = \frac{c}{f} = \frac{3 \times 10^{8}}{100 \times 10^{6}} = 3\text{ m}$.

#### Example 2 (Application)
**Question:** Which electromagnetic waves are used in (a) Radar navigation, (b) TV remote controls, and (c) Cancer therapy?
**Solution:**
- Step 1: (a) Microwaves, (b) Infrared waves, (c) Gamma rays.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A beam of light of wavelength $600\text{ nm}$ in air enters glass of refractive index $1.5$. Find its wavelength and frequency inside glass.
**Solution:**
- Step 1: $\lambda_{\text{glass}} = \frac{\lambda_{\text{air}}}{n} = \frac{600}{1.5} = 400\text{ nm}$.
- Step 2: Frequency does not change: $f = \frac{3 \times 10^{8}}{600 \times 10^{-9}} = 5 \times 10^{14}\text{ Hz}$.

#### Example 4 (Application)
**Question:** An amplitude-modulated (AM) broadcast wave has a carrier frequency of $1000\text{ kHz}$ modulated by an audio signal of frequency $5\text{ kHz}$. Find (a) the lower and upper sideband frequencies, and (b) the transmission bandwidth.
**Solution:**
- Step 1: Sidebands are $f_c - f_s$ and $f_c + f_s$:
  - Lower sideband (LSB) $= 1000 - 5 = 995\text{ kHz}$.
  - Upper sideband (USB) $= 1000 + 5 = 1005\text{ kHz}$.
- Step 2: Bandwidth $= \text{USB} - \text{LSB} = 2 f_s = 10\text{ kHz}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A TV transmitting antenna is $80\text{ m}$ tall. Assuming Earth's radius $R = 6400\text{ km}$, calculate the maximum line-of-sight range $d$ covered by the signal and the population covered if the average population density is $1000\text{ persons/km}^{2}$.
**Solution:**
- Step 1: Radio horizon distance:
$$d = \sqrt{2Rh} = \sqrt{2 \times (6.4 \times 10^{6}) \times 80} = \sqrt{1.024 \times 10^{9}} = 3.2 \times 10^{4}\text{ m} = 32\text{ km}$$
- Step 2: Coverage area: $A = \pi d^{2} = \pi (32)^{2} \approx 3217\text{ km}^{2}$.
- Step 3: Population covered $= A \times \text{density} \approx 3.22 \times 10^{6}$ people.

---

### "Try These" Questions (Topic 15.2)
1. **[AMUEEE 2017]** The electromagnetic wave used in LASIK eye surgery is:
   a) Ultraviolet ray
   b) X-ray
   c) Microwave
   d) Radio wave

2. **[AMUEEE 2018]** Consider the following: (i) Submarine communications, (ii) AM radio, (iii) Shortwave radio, (iv) Radar (VHF). Arrange the above in increasing order of frequency of the waves associated with them:
   a) (iv), (iii), (ii), (i)
   b) (i), (ii), (iii), (iv)
   c) (ii), (i), (iv), (iii)
   d) (ii), (iii), (iv), (i)

3. **[AMUEEE 2019]** When a plane electromagnetic wave enters a glass slab, then which of the following will NOT change?
   a) Wavelength
   b) Frequency
   c) Speed
   d) Amplitude

4. **[Practice Question]** Which of the following electromagnetic waves has the shortest wavelength?
   a) X-rays
   b) Ultraviolet rays
   c) Gamma rays
   d) Microwaves

5. **[Practice Question]** The electromagnetic waves responsible for the greenhouse effect (heat waves) are:
   a) Ultraviolet waves
   b) Infrared waves
   c) Radio waves
   d) X-rays

6. **[Practice Question]** The ozone layer in Earth's atmosphere protects life by absorbing harmful:
   a) Infrared rays
   b) Radio waves
   c) Ultraviolet rays
   d) Microwaves

7. **[Practice Question]** Microwaves are commonly used in:
   a) Radiography of bones
   b) Radar systems for aircraft navigation
   c) Sterilizing surgical instruments
   d) Detecting fake currency

8. **[AMUEEE 2015]** For an amplitude modulated wave, the maximum amplitude is found to be $10\text{ V}$ while the minimum amplitude is found to be $2\text{ V}$. The modulation index is:
   a) $5$
   b) $0.2$
   c) $\frac{2}{3}$
   d) $\frac{3}{2}$

9. **[AMUEEE 2017]** A $100\text{ m}$ long antenna is mounted on a $500\text{ m}$ tall building. The complex can become a transmission tower for waves with wavelength $\lambda$:
   a) $\approx 400\text{ m}$
   b) $\approx 25\text{ m}$
   c) $\approx 150\text{ m}$
   d) $\approx 2400\text{ m}$

10. **[Practice Question]** Which region of the electromagnetic spectrum is widely used in **radar systems and microwave ovens**?
   a) Infrared
   b) Microwaves
   c) Ultraviolet
   d) X-rays

11. **[Practice Question]** Which electromagnetic waves are produced by rapid deceleration of high-speed electrons hitting a metal target?
   a) Gamma rays
   b) X-rays
   c) Ultraviolet rays
   d) Microwaves

12. **[Practice Question]** Which of the following lists EM waves in strictly **increasing order of frequency**?
   a) Gamma rays, X-rays, Visible, Radio
   b) Radio, Infrared, Visible, Ultraviolet, X-rays
   c) Infrared, Radio, UV, Visible
   d) Microwaves, Radio, X-rays, Visible

13. **[Practice Question]** Which electromagnetic radiation is used for **sterilising surgical instruments and water purifiers**?
   a) Infrared
   b) Ultraviolet (UV)
   c) Microwaves
   d) Radio waves

14. **[Practice Question]** A radio wave of wavelength $300\text{ m}$ is used by an AM station. Its frequency is:
   a) $100\text{ kHz}$
   b) $1\text{ MHz}$
   c) $10\text{ MHz}$
   d) $300\text{ kHz}$

15. **[Practice Question]** Gamma rays originate primarily from:
   a) Oscillating LC circuits
   b) Inner-shell electron transitions
   c) Radioactive nuclear transitions
   d) Hot molecular vibrations

#### Answer Key (Topic 15.2)
1. a
2. b
3. b
4. c
5. b
6. c
7. b
8. c
9. a
10. b
11. b
12. b
13. b
14. b
15. c

#### Step-by-Step Solutions (Topic 15.2)
1. **a:** LASIK eye surgery uses focused **ultraviolet** (excimer laser) beams to reshape the cornea.
2. **b:** Frequency ranges: Submarine ($3$–$30\text{ kHz}$) $<$ AM radio ($535$–$1605\text{ kHz}$) $<$ Shortwave ($3$–$30\text{ MHz}$) $<$ Radar VHF ($30$–$300\text{ MHz}$). Thus (i), (ii), (iii), (iv).
3. **b:** Frequency is a property of the source and never changes when a wave enters a different medium.
4. **c:** Gamma rays have the highest frequency and shortest wavelength in the EM spectrum.
5. **b:** Infrared waves are thermal (heat) radiations trapped by greenhouse gases.
6. **c:** The stratospheric ozone layer absorbs harmful UV radiation from the Sun.
7. **b:** Microwaves have short wavelengths suitable for directional Radar beams.
8. **c:** Modulation index $\mu = \frac{A_{\max} - A_{\min}}{A_{\max} + A_{\min}} = \frac{10 - 2}{10 + 2} = \frac{8}{12} = \frac{2}{3}$.
9. **a:** An efficient quarter-wave vertical antenna of length $l$ radiates waves with $\lambda \approx 4l = 4 \times 100\text{ m} = 400\text{ m}$. (Official AMU 2017 key: **(a)**.)
10. **b:** Microwaves ($1\text{ mm}$–$0.1\text{ m}$) pass through clouds for radar tracking and match the rotational frequency of water molecules in ovens.
11. **b:** X-rays are produced when energetic electrons strike a heavy metal target (e.g., tungsten or molybdenum) in a Coolidge tube.
12. **b:** Ascending frequency (descending wavelength): Radio $<$ Microwave $<$ Infrared $<$ Visible $<$ UV $<$ X-rays $<$ Gamma rays.
13. **b:** Short-wavelength UV radiation destroys bacterial/viral DNA and is used in germicidal lamps and water purifiers.
14. **b:** $f = \frac{c}{\lambda} = \frac{3 \times 10^{8}}{300} = 10^{6}\text{ Hz} = 1\text{ MHz}$.
15. **c:** Gamma ($\gamma$) rays are the highest-energy EM waves, emitted during de-excitation of atomic nuclei.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2016]** Electromagnetic waves travel in a medium with a speed of $2 \times 10^{8}\text{ m/s}$. If the relative permeability of the medium is $1$, the relative permittivity will be:
   a) $1.5$
   b) $2.25$
   c) $3.3$
   d) $1.0$

2. **[AMUEEE 2017]** The electric field associated with an electromagnetic wave in vacuum is given by $\vec{E} = \hat{i}\,40\cos(kz - 6 \times 10^{8}t)$, where $E, z,$ and $t$ are in $\text{V/m}, \text{m},$ and $\text{s}$ respectively. The value of wave vector $k$ is:
   a) $2\text{ m}^{-1}$
   b) $0.5\text{ m}^{-1}$
   c) $6\text{ m}^{-1}$
   d) $3\text{ m}^{-1}$

3. **[AMUEEE 2020]** Calculate the magnetic field amplitude produced by the radiation coming from a $30\pi\text{ W}$ bulb at a distance of $3\text{ m}$. Assume that the efficiency of the bulb is $10\%$ and it is a point source:
   a) $0.22 \times 10^{-8}\text{ T}$
   b) $0.88 \times 10^{-6}\text{ T}$
   c) $0.22 \times 10^{-6}\text{ T}$
   d) $2.64 \times 10^{-8}\text{ T}$

4. **[AMUEEE 2021]** The electric field intensity produced by the radiations coming from a $400\text{ W}$ bulb at a $5\text{ m}$ distance is $E$. The electric field intensity produced by the radiations coming from a $100\text{ W}$ bulb at the same distance is:
   a) $0$
   b) $E$
   c) $\frac{E}{\sqrt{2}}$
   d) $\frac{E}{2}$

5. **[AMUEEE 2021]** The electric field of a plane electromagnetic wave in vacuum is represented by $E_x = 0$, $E_y = 0.5\cos\left[2\pi \times 10^{8}\left(t - \frac{x}{c}\right)\right]$, $E_z = 0$. What is the direction of propagation of the electromagnetic wave?
   a) Negative direction of z-axis
   b) Positive direction of y-axis
   c) Negative direction of x-axis
   d) Positive direction of x-axis

6. **[AMUEEE 2022]** The electric field part of an electromagnetic wave in a medium is represented by $E_x = 0$, $E_y = 2.5\cos\left[(2\pi \times 10^{6})t - (\pi \times 10^{-2})x\right]$, $E_z = 0$. The wave is:
   a) Moving along $(-)$ x-direction with frequency $2\pi \times 10^{6}\text{ Hz}$ and wavelength $200\text{ m}$
   b) Moving along $(+)$ x-direction with frequency $10^{6}\text{ Hz}$ and wavelength $100\text{ m}$
   c) Moving along $(+)$ x-direction with frequency $10^{6}\text{ Hz}$ and wavelength $200\text{ m}$
   d) Moving along $(+)$ x-direction with frequency $2\pi \times 10^{6}\text{ Hz}$ and wavelength $200\text{ m}$

7. **[AMUEEE 2022]** For a plane electromagnetic wave propagating in the $+x$-direction, which of the following combinations gives the correct possible directions for electric field ($\vec{E}$) and magnetic field ($\vec{B}$) respectively?
   a) $\hat{j} + \hat{k},\ \hat{j} + \hat{k}$
   b) $-\hat{j} + \hat{k},\ -\hat{j} - \hat{k}$
   c) $\hat{j} + \hat{k},\ -\hat{j} + \hat{k}$
   d) $-\hat{j} + \hat{k},\ -\hat{j} + \hat{k}$

8. **[AMUEEE 2024]** The electric field of an electromagnetic wave in free space is represented as $\vec{E} = E_0\cos(\omega t - kz)\hat{i}$. The corresponding magnetic induction vector $\vec{B}$ will be:
   a) $\vec{B} = E_0 c \cos(\omega t - kz)\hat{j}$
   b) $\vec{B} = \frac{E_0}{c}\cos(\omega t - kz)\hat{j}$
   c) $\vec{B} = E_0\cos(\omega t + kz)\hat{j}$
   d) $\vec{B} = \frac{E_0}{c}\cos(\omega t + kz)\hat{j}$

9. **[AMUEEE 2024]** An object is placed in a medium of refractive index $3$. An electromagnetic wave of intensity $6 \times 10^{8}\text{ W/m}^{2}$ falls normally on the object and is absorbed completely. The radiation pressure on the object would be (speed of light in free space $= 3 \times 10^{8}\text{ m/s}$):
   a) $36\text{ N/m}^{2}$
   b) $18\text{ N/m}^{2}$
   c) $6\text{ N/m}^{2}$
   d) $2\text{ N/m}^{2}$

10. **[AMUEEE 2024]** The electric field and magnetic field components of an electromagnetic wave going through vacuum are described by $E_x = E_0\sin(kz - \omega t)$ and $B_y = B_0\sin(kz - \omega t)$. Then the correct relation between $E_0$ and $B_0$ is:
    a) $k E_0 = \omega B_0$
    b) $E_0 B_0 = \omega k$
    c) $\omega E_0 = k B_0$
    d) $E_0 = k B_0$

11. **[AMUEEE 2024]** A plane electromagnetic wave propagating in the x-direction is described by $E_y = (200\text{ V/m})\sin[1.5 \times 10^{7}t - 0.05x]$. The intensity of the wave is ($\epsilon_0 = 8.85 \times 10^{-12}\text{ C}^{2}\text{N}^{-1}\text{m}^{-2}$):
    a) $35.4\text{ W/m}^{2}$
    b) $53.1\text{ W/m}^{2}$
    c) $26.6\text{ W/m}^{2}$
    d) $106.2\text{ W/m}^{2}$

12. **[AMUEEE 2025]** An electromagnetic wave is travelling in a vacuum. If the magnitude of the electric field is $600\text{ V/m}$, the magnitude of the corresponding magnetic field is:
    a) $0$
    b) $5 \times 10^{5}\text{ T}$
    c) $2 \times 10^{-6}\text{ T}$
    d) $1.8 \times 10^{11}\text{ T}$

13. **[Practice Question]** The dimensional formula of $\sqrt{\frac{\mu_0}{\epsilon_0}}$ (impedance of free space) is the same as that of:
    a) Velocity
    b) Electrical resistance
    c) Capacitance
    d) Inductance

14. **[Practice Question]** Which of the following is NOT an electromagnetic wave?
    a) X-rays
    b) Gamma rays
    c) Sound waves
    d) Infrared rays

15. **[Practice Question]** The momentum $p$ carried by an electromagnetic wave of total energy $U$ in vacuum is:
    a) $U c$
    b) $U / c$
    c) $U / c^{2}$
    d) $2U / c$

16. **[Practice Question]** If an EM wave of intensity $I$ is **completely reflected** from a mirror at normal incidence, the radiation pressure is:
    a) $\frac{I}{c}$
    b) $\frac{2I}{c}$
    c) $\frac{I}{2c}$
    d) Zero

17. **[Practice Question]** The wavelength range of visible light is approximately:
    a) $400\text{ nm}$ to $700\text{ nm}$
    b) $1\text{ nm}$ to $100\text{ nm}$
    c) $1\text{ mm}$ to $10\text{ mm}$
    d) $1\text{ m}$ to $10\text{ m}$

18. **[Practice Question]** Displacement current arises due to:
    a) Flow of free electrons
    b) Time-varying electric field
    c) Constant electric field
    d) Constant magnetic field

19. **[Practice Question]** A parallel plate capacitor of area $A$ has electric field $E$ changing at rate $\frac{dE}{dt}$. The displacement current between the plates is:
    a) $\epsilon_0 A \frac{dE}{dt}$
    b) $\frac{\epsilon_0}{A}\frac{dE}{dt}$
    c) $\mu_0 A \frac{dE}{dt}$
    d) $\epsilon_0 A E$

20. **[Practice Question]** Which of the following EM waves has the highest frequency?
    a) Radio waves
    b) Infrared
    c) Ultraviolet
    d) X-rays

21. **[Practice Question]** Electromagnetic waves are deflected by:
    a) Electric field only
    b) Magnetic field only
    c) Both electric and magnetic fields
    d) Neither electric nor magnetic fields

22. **[Practice Question]** The rms value of the electric field of light from the Sun is $720\text{ N/C}$. The average total energy density of the EM wave is:
    a) $4.58 \times 10^{-6}\text{ J/m}^{3}$
    b) $6.37 \times 10^{-9}\text{ J/m}^{3}$
    c) $81.35 \times 10^{-12}\text{ J/m}^{3}$
    d) $3.3 \times 10^{-3}\text{ J/m}^{3}$

23. **[Practice Question]** The speed of all electromagnetic waves in vacuum is:
    a) Greater for gamma rays than radio waves
    b) Greater for radio waves than gamma rays
    c) The same ($3 \times 10^{8}\text{ m/s}$) for all wavelengths
    d) Dependent on amplitude

24. **[Practice Question]** Television remote controls use:
    a) Radio waves
    b) Infrared waves
    c) Ultraviolet rays
    d) X-rays

25. **[Practice Question]** The SI unit of displacement current is:
    a) Coulomb
    b) Ampere
    c) Volt
    d) Tesla

26. **[AMUEEE 2017]** For an amplitude modulated wave, the maximum amplitude is found to be $12\text{ V}$ while the minimum amplitude is found to be $4\text{ V}$. The modulation index $\mu$ will be:
    a) $0.25$
    b) $0.50$
    c) $0.75$
    d) $1.00$

27. **[AMUEEE 2021]** A signal of frequency $f_s$ is amplitude modulated on a carrier wave with frequency $f_c$. The resultant wave is equivalent to the summation of three sinusoidal waves having frequencies:
    a) $f_c,\ 2f_c,\ 2f_s$
    b) $f_c,\ f_c + f_s,\ f_c - f_s$
    c) $f_c,\ \frac{f_c}{2},\ \frac{f_s}{2}$
    d) $f_s,\ \frac{f_c + f_s}{2},\ \frac{f_c - f_s}{2}$

28. **[AMUEEE Pattern Practice]** In an amplitude-modulated wave with modulation index $\mu = 1$ ($100\%$ modulation), what fraction of the total transmitted power lies in the **two sidebands combined**?
    a) $1/3$
    b) $1/2$
    c) $2/3$
    d) $1/4$

29. **[AMUEEE Pattern Practice]** The electric field amplitude of an electromagnetic wave in vacuum is $90\text{ V/m}$. What is the peak magnetic field amplitude?
    a) $3 \times 10^{-7}\text{ T}$
    b) $3 \times 10^{-8}\text{ T}$
    c) $2.7 \times 10^{10}\text{ T}$
    d) $9 \times 10^{-7}\text{ T}$

30. **[AMUEEE Pattern Practice]** A point source radiates electromagnetic waves isotropically in vacuum with power $100\pi\text{ W}$. The intensity of radiation at a distance of $5\text{ m}$ from the source is:
    a) $1\text{ W/m}^{2}$
    b) $2\text{ W/m}^{2}$
    c) $4\text{ W/m}^{2}$
    d) $0.5\text{ W/m}^{2}$

31. **[AMUEEE Pattern Practice]** The dimensional formula of $\mu_0 \epsilon_0$ is:
    a) $[L^{2}T^{-2}]$
    b) $[L^{-2}T^{2}]$
    c) $[LT^{-1}]$
    d) $[L^{-1}T]$

32. **[AMUEEE Pattern Practice]** A monochromatic EM wave has wavelength $500\text{ nm}$ in vacuum. The energy of a single photon associated with this wave is approximately:
    a) $1.24\text{ eV}$
    b) $2.48\text{ eV}$
    c) $3.10\text{ eV}$
    d) $4.96\text{ eV}$

33. **[AMUEEE Pattern Practice]** Which mode of radio wave propagation enables long-distance shortwave broadcasting ($3$–$30\text{ MHz}$) around the curvature of the Earth?
    a) Ground wave propagation
    b) Sky wave (ionospheric) propagation
    c) Line-of-sight space wave propagation
    d) Optical fibre propagation

34. **[Practice Question]** The value of the characteristic impedance of free space $\sqrt{\frac{\mu_0}{\epsilon_0}}$ is approximately:
    a) $50\ \Omega$
    b) $120\ \Omega$
    c) $377\ \Omega$
    d) $3 \times 10^{8}\ \Omega$

35. **[Practice Question]** The magnetic field inside a parallel plate capacitor during charging is concentric circles around the symmetry axis because of:
    a) Conduction current flowing through the air gap
    b) Displacement current between the plates
    c) Static electric charges on the plates
    d) Gravitational attraction between plates

36. **[Practice Question]** Which electromagnetic waves are emitted by warm bodies and used in **night-vision thermal cameras**?
    a) Ultraviolet rays
    b) Infrared rays
    c) X-rays
    d) Gamma rays

37. **[Practice Question]** A plane EM wave of frequency $10^{10}\text{ Hz}$ travels in vacuum. Its wavelength is:
    a) $3\text{ mm}$
    b) $3\text{ cm}$
    c) $30\text{ cm}$
    d) $3\text{ m}$

38. **[Practice Question]** Which property is **identical** for radio waves, visible light, and gamma rays travelling in vacuum?
    a) Wavelength
    b) Frequency
    c) Photon energy
    d) Speed

39. **[Practice Question]** The ratio of magnitudes of electric field $E$ to magnetic field $B$ in a vacuum electromagnetic wave equals:
    a) $c$
    b) $1/c$
    c) $c^{2}$
    d) $\sqrt{c}$

40. **[Practice Question]** If the distance between a point light source and a screen is doubled, the intensity of the electromagnetic wave reaching the screen becomes:
    a) Half
    b) One-fourth
    c) Double
    d) Four times

---

### Answer Key (Unit-End Practice Set)
1. b
2. a
3. d
4. d
5. d
6. c
7. b
8. b
9. c
10. a
11. b
12. c
13. b
14. c
15. b
16. b
17. a
18. b
19. a
20. d
21. d
22. a
23. c
24. b
25. b
26. b
27. b
28. a
29. a
30. a
31. b
32. b
33. b
34. c
35. b
36. b
37. b
38. d
39. a
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **b:** $v = \frac{c}{\sqrt{\mu_r \epsilon_r}} \implies 2 \times 10^{8} = \frac{3 \times 10^{8}}{\sqrt{1 \times \epsilon_r}} \implies \sqrt{\epsilon_r} = \frac{3}{2} \implies \epsilon_r = \frac{9}{4} = 2.25$.
2. **a:** Comparing with $\cos(kz - \omega t)$, $\omega = 6 \times 10^{8}\text{ rad/s}$. $k = \frac{\omega}{c} = \frac{6 \times 10^{8}}{3 \times 10^{8}} = 2\text{ m}^{-1}$.
3. **d:** Radiated power $P = 0.10 \times 30\pi = 3\pi\text{ W}$. Intensity $I = \frac{P}{4\pi r^{2}} = \frac{3\pi}{4\pi(9)} = \frac{1}{12}\text{ W/m}^{2}$. Since $I = \frac{1}{2}\epsilon_0 E_0^{2} c$, $E_0 = \sqrt{\frac{2I}{\epsilon_0 c}} = \sqrt{\frac{1/6}{8.85 \times 10^{-12} \times 3 \times 10^{8}}} \approx 7.92\text{ V/m}$. Thus $B_0 = \frac{E_0}{c} = \frac{7.92}{3 \times 10^{8}} = 2.64 \times 10^{-8}\text{ T}$.
4. **d:** Intensity $I \propto P \propto E^{2} \implies E \propto \sqrt{P}$. When power drops from $400\text{ W}$ to $100\text{ W}$ (factor of $1/4$), $E' = E\sqrt{1/4} = \frac{E}{2}$.
5. **d:** The argument $(t - x/c)$ has a minus sign between $t$ and $x$, indicating propagation along the **positive x-axis**.
6. **c:** Minus sign $\implies$ $(+)$ x-direction. $f = \frac{\omega}{2\pi} = \frac{2\pi \times 10^{6}}{2\pi} = 10^{6}\text{ Hz}$. $\lambda = \frac{2\pi}{k} = \frac{2\pi}{\pi \times 10^{-2}} = 200\text{ m}$.
7. **b:** Check option (b): $(-\hat{j} + \hat{k}) \cdot (-\hat{j} - \hat{k}) = 1 - 1 = 0$ (perpendicular!), and $(-\hat{j} + \hat{k}) \times (-\hat{j} - \hat{k}) = \hat{i} + \hat{i} = +2\hat{i}$ (along $+x$!).
8. **b:** Wave travels along $+z$ ($\hat{k}$) with $\vec{E}$ along $+\hat{i}$, so $\vec{B}$ must be along $+\hat{j}$ ($\hat{i} \times \hat{j} = \hat{k}$) with amplitude $E_0 / c$ and same phase $(\omega t - kz)$.
9. **c:** Speed of wave in medium $v = \frac{c}{n} = \frac{3 \times 10^{8}}{3} = 10^{8}\text{ m/s}$. Radiation pressure (complete absorption) $P_{\text{rad}} = \frac{I}{v} = \frac{6 \times 10^{8}}{10^{8}} = 6\text{ N/m}^{2}$.
10. **a:** $\frac{E_0}{B_0} = c = \frac{\omega}{k} \implies k E_0 = \omega B_0$.
11. **b:** $I = \frac{1}{2}\epsilon_0 E_0^{2} c = \frac{1}{2}(8.85 \times 10^{-12})(200)^{2}(3 \times 10^{8}) = 53.1\text{ W/m}^{2}$.
12. **c:** $B = \frac{E}{c} = \frac{600}{3 \times 10^{8}} = 2 \times 10^{-6}\text{ T}$.
13. **b:** $\sqrt{\mu_0 / \epsilon_0} \approx 377\ \Omega$ has the dimensions of **electrical resistance**.
14. **c:** Sound waves are mechanical longitudinal waves, not EM waves.
15. **b:** Momentum of EM radiation in vacuum is $p = U / c$.
16. **b:** Complete reflection doubles the momentum transfer, giving $P_{\text{rad}} = \frac{2I}{c}$.
17. **a:** Visible light spans $400\text{ nm}$ (violet) to $700\text{ nm}$ (red).
18. **b:** $I_d = \epsilon_0 \frac{d\phi_E}{dt}$ is caused by a time-varying electric field.
19. **a:** $\phi_E = E A \implies I_d = \epsilon_0 \frac{d(EA)}{dt} = \epsilon_0 A \frac{dE}{dt}$.
20. **d:** Among the given options, X-rays have the highest frequency.
21. **d:** EM waves are electrically neutral (photons have zero charge), so they are not deflected by electric or magnetic fields.
22. **a:** $u = \epsilon_0 E_{\text{rms}}^{2} = (8.85 \times 10^{-12})(720)^{2} \approx 4.58 \times 10^{-6}\text{ J/m}^{3}$.
23. **c:** All EM waves travel at $c = 3 \times 10^{8}\text{ m/s}$ in vacuum.
24. **b:** TV remotes emit pulsed infrared (IR) waves.
25. **b:** Displacement current is a current, so its SI unit is ampere ($\text{A}$).
26. **b:** $\mu = \frac{A_{\max} - A_{\min}}{A_{\max} + A_{\min}} = \frac{12 - 4}{12 + 4} = \frac{8}{16} = 0.50$.
27. **b:** Expanding $A_c(1 + \mu\sin\omega_s t)\sin\omega_c t$ via product-to-sum yields three components: carrier ($f_c$), upper sideband ($f_c + f_s$), and lower sideband ($f_c - f_s$).
28. **a:** $P_t = P_c\left(1 + \frac{\mu^{2}}{2}\right)$. At $\mu = 1$, $P_{\text{SB}} = \frac{1}{2}P_c$ and $P_t = \frac{3}{2}P_c$, so $\frac{P_{\text{SB}}}{P_t} = \frac{1/2}{3/2} = \frac{1}{3}$.
29. **a:** $B_0 = \frac{E_0}{c} = \frac{90}{3 \times 10^{8}} = 3 \times 10^{-7}\text{ T}$.
30. **a:** $I = \frac{P}{4\pi r^{2}} = \frac{100\pi}{4\pi(25)} = 1\text{ W/m}^{2}$.
31. **b:** Since $c = \frac{1}{\sqrt{\mu_0 \epsilon_0}}$, $\mu_0 \epsilon_0 = \frac{1}{c^{2}}$, whose dimensions are $[L^{-2}T^{2}]$.
32. **b:** $E = \frac{1240\text{ eV}\cdot\text{nm}}{\lambda\text{ (nm)}} = \frac{1240}{500} = 2.48\text{ eV}$.
33. **b:** Shortwave radio waves ($3$–$30\text{ MHz}$) undergo total internal reflection/refraction from the ionosphere back to Earth (sky wave propagation).
34. **c:** $Z_0 = \sqrt{\frac{\mu_0}{\epsilon_0}} = 120\pi\ \Omega \approx 377\ \Omega$.
35. **b:** There is no conduction current across the insulating gap; the time-varying electric flux produces displacement current $I_d$, which generates the circular magnetic field.
36. **b:** Infrared (heat) radiation is emitted by objects at room/body temperature and is imaged by thermal cameras.
37. **b:** $\lambda = \frac{c}{f} = \frac{3 \times 10^{8}}{10^{10}} = 0.03\text{ m} = 3\text{ cm}$.
38. **d:** All electromagnetic waves travel through vacuum at the same universal speed $c \approx 3 \times 10^{8}\text{ m/s}$.
39. **a:** For plane EM waves in vacuum, $E/B = c = \frac{1}{\sqrt{\mu_0 \epsilon_0}}$.
40. **b:** By the inverse-square law $I = \frac{P}{4\pi r^{2}} \propto \frac{1}{r^{2}}$, doubling $r$ reduces intensity to $\frac{1}{4}$.
