# Unit 17: Dual Nature of Matter and Radiation (Class 12 — Sequence 17 of 19)

## Complete List of AMUEEE Topics in Unit 17

- Topic 17.1: Dual nature of radiation, Photoelectric effect, Hertz and Lenard's observations; Einstein's photoelectric equation—particle nature of light.
- Topic 17.2: Matter waves—wave nature of particles, de Broglie relation. Davisson-Germer experiment.

---

## Topic 17.1: Photoelectric Effect, Hertz & Lenard's Observations, and Einstein's Photoelectric Equation

### Full Detailed Explanation

#### Everyday Intuition
Think of a vending machine: if you drop in a ₹1 coin when a snack costs ₹5, nothing happens—no matter how many ₹1 coins you drop! Light behaves the exact same way when it hits a metal surface. Each packet of light (**photon**) carries an energy $E = hf$. If a single photon does not have enough energy to knock an electron free (below the **work function** $\phi_0$), NO electrons escape—even if you turn up the brightness to maximum!

#### Step-by-Step Concept Mechanism
1. **Photon (Particle Nature of Light):**
   - Light consists of discrete packets of energy called **photons**, each having:
     * Energy: $E = h\nu = \frac{hc}{\lambda}$
     * Momentum: $p = \frac{E}{c} = \frac{h}{\lambda}$
     * Rest mass: $0$ (zero).
   - **Quick eV-nm Shortcut:** $hc \approx 1240\text{ eV}\cdot\text{nm} \approx 12400\text{ eV}\cdot\text{Å}$, so $E\text{ (in eV)} \approx \frac{1240}{\lambda\text{ (in nm)}}$.
2. **Hertz and Lenard's Observations (Photoelectric Effect):**
   - **Threshold frequency ($\nu_0$):** Below $\nu_0$ (above threshold wavelength $\lambda_0 = \frac{c}{\nu_0}$), **no** photoelectric emission occurs, regardless of intensity.
   - **Instantaneous process:** Emission takes place with virtually zero time lag ($< 10^{-9}\text{ s}$).
   - **Effect of Intensity (at fixed $\nu > \nu_0$):** Photocurrent is directly proportional to intensity; $K_{\max}$ and stopping potential $V_0$ do **NOT** change.
   - **Effect of Frequency (at fixed intensity):** Increasing $\nu$ increases $K_{\max}$ and stopping potential $V_0$ linearly; photocurrent does **NOT** change.
   - **Stopping Potential ($V_0$):** Minimum reverse voltage needed to stop the fastest photoelectrons:
$$K_{\max} = e V_0$$
3. **Einstein's Photoelectric Equation:**
$$h\nu = \phi_0 + K_{\max} \implies K_{\max} = \frac{1}{2} m v_{\max}^{2} = e V_0 = h\nu - h\nu_0 = hc\left(\frac{1}{\lambda} - \frac{1}{\lambda_0}\right)$$

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 160" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="160" fill="#ffffff"/>
  <line x1="55" y1="130" x2="325" y2="130" stroke="#0f172a" stroke-width="2"/>
  <line x1="55" y1="130" x2="55" y2="20" stroke="#0f172a" stroke-width="2"/>
  <!-- K_max vs frequency line -->
  <line x1="135" y1="130" x2="295" y2="30" stroke="#2563eb" stroke-width="2.5"/>
  <!-- Extension below axis to -phi_0 -->
  <line x1="55" y1="180" x2="135" y2="130" stroke="#94a3b8" stroke-dasharray="4"/>
  <circle cx="135" cy="130" r="4" fill="#dc2626"/>
  <text x="135" y="148" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#dc2626">nu_0</text>
  <text x="328" y="134" font-family="sans-serif" font-size="11" fill="#0f172a">nu</text>
  <text x="14" y="25" font-family="sans-serif" font-size="11" fill="#0f172a">K_max</text>
  <text x="235" y="55" font-family="sans-serif" font-size="11" fill="#2563eb">Slope = h</text>
</svg>

#### Formulas, Symbols & SI Units
- Photon energy: $E = h\nu = \frac{hc}{\lambda}$
- Einstein's photoelectric equation: $K_{\max} = e V_0 = h\nu - \phi_0$
- Threshold wavelength: $\lambda_0 = \frac{hc}{\phi_0}$
- $h$: Planck's constant, $6.626 \times 10^{-34}\text{ J}\cdot\text{s}$.
- $\phi_0$: Work function, SI unit is joule ($\text{J}$) or electron-volt ($\text{eV}$, $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$).
- $V_0$: Stopping potential, SI unit is volt ($\text{V}$).

#### Common Mistakes & Traps
- **Trap 1:** Using $E = \frac{hc}{\lambda}$ with $\lambda$ in $\text{nm}$ or $\text{\AA}$ without converting to metres ($1\text{ nm} = 10^{-9}\text{ m}$, $1\text{ \AA} = 10^{-10}\text{ m}$).
- **Trap 2:** Thinking that doubling the intensity of light doubles the maximum kinetic energy of photoelectrons. **Correction:** Intensity only increases the **number of photons** (higher photocurrent), NOT the energy of each individual photon.

#### AMUEEE Speed Shortcuts
- **Slope of $K_{\max}$ vs. $\nu$ (or $V_0$ vs. $\nu$):** Slope of $K_{\max}$-$\nu$ is $h$; slope of $V_0$-$\nu$ is $\frac{h}{e}$.
- **Work Function from $\lambda_0$:** $\phi_0\text{ (in eV)} \approx \frac{1240}{\lambda_0\text{ (in nm)}}$.

---

### Solved Examples (Topic 17.1)

#### Example 1 (Basic Foundation)
**Question:** The work function of a metal is $2.0\text{ eV}$. Find its threshold frequency ($h = 6.6 \times 10^{-34}\text{ J}\cdot\text{s}$).
**Solution:**
- Step 1: $\phi_0 = 2.0 \times 1.6 \times 10^{-19} = 3.2 \times 10^{-19}\text{ J}$.
- Step 2: $\nu_0 = \frac{\phi_0}{h} = \frac{3.2 \times 10^{-19}}{6.6 \times 10^{-34}} \approx 4.85 \times 10^{14}\text{ Hz}$.

#### Example 2 (Application)
**Question:** Light of energy $5.0\text{ eV}$ falls on a metal of work function $3.2\text{ eV}$. Find the stopping potential.
**Solution:**
- Step 1: $K_{\max} = 5.0 - 3.2 = 1.8\text{ eV}$.
- Step 2: Since $e V_0 = K_{\max}$, $V_0 = 1.8\text{ V}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** If the wavelength of incident light is reduced from $600\text{ nm}$ to $300\text{ nm}$, the energy of each photon:
**Solution:**
- Step 1: $E = \frac{hc}{\lambda} \propto \frac{1}{\lambda}$. Halving $\lambda$ doubles the photon energy.

#### Example 4 (Application)
**Question:** Radiation of wavelength $200\text{ nm}$ falls on a metal whose stopping potential is $2.5\text{ V}$. Find the work function and threshold wavelength of the metal (use $hc = 1240\text{ eV}\cdot\text{nm}$).
**Solution:**
- Step 1: Photon energy $E = \frac{hc}{\lambda} = \frac{1240}{200} = 6.2\text{ eV}$.
- Step 2: Using Einstein's equation, $\phi_0 = E - eV_0 = 6.2 - 2.5 = 3.7\text{ eV}$.
- Step 3: Threshold wavelength $\lambda_0 = \frac{1240}{\phi_0} = \frac{1240}{3.7} \approx 335\text{ nm}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** When light of wavelengths $\lambda_1 = 300\text{ nm}$ and $\lambda_2 = 600\text{ nm}$ sequentially illuminates a photoelectric cathode, the ratio of maximum kinetic energies is $K_1 : K_2 = 3 : 1$. Find the work function $\phi_0$ of the cathode in $\text{eV}$.
**Solution:**
- Step 1: Photon energies: $E_1 = \frac{1240}{300} \approx 4.13\text{ eV}$ and $E_2 = \frac{1240}{600} \approx 2.07\text{ eV}$ (note $E_1 = 2E_2$).
- Step 2: $E_1 - \phi_0 = 3(E_2 - \phi_0) \implies 2E_2 - \phi_0 = 3E_2 - 3\phi_0 \implies 2\phi_0 = E_2$.
- Step 3: $\phi_0 = \frac{E_2}{2} = \frac{2.07}{2} \approx 1.03\text{ eV}$.

---

### "Try These" Questions (Topic 17.1)
1. **[AMUEEE 2015]** The work function of a substance is $4.0\text{ eV}$. The longest wavelength of light that can cause photoelectron emission from this substance is approximately:
   a) $540\text{ nm}$
   b) $400\text{ nm}$
   c) $310\text{ nm}$
   d) $220\text{ nm}$

2. **[AMUEEE 2018]** When a beam of $10.6\text{ eV}$ photons of intensity $2.0\text{ W/m}^{2}$ falls on a metallic surface of area $1 \times 10^{-4}\text{ m}^{2}$, $0.53\%$ of the incident photons eject photoelectrons. What is the number of photoelectrons emitted per second?
   a) $1.18 \times 10^{16}$
   b) $6.25 \times 10^{11}$
   c) $6.25 \times 10^{13}$
   d) $6.25 \times 10^{15}$

3. **[AMUEEE 2021]** If light of wavelength $3132\text{ \AA}$ is incident on the surface of cesium and the stopping potential for photoelectrons is $1.98\text{ V}$, the work function of cesium is approximately:
   a) $1980\text{ eV}$
   b) $198\text{ eV}$
   c) $19.8\text{ eV}$
   d) $1.98\text{ eV}$

4. **[AMUEEE 2023]** Monochromatic light incident on a metal surface emits electrons with kinetic energies from zero to $2.6\text{ eV}$. If the tightly bound electrons need $4.2\text{ eV}$ to be removed, what is the energy of the incident photons?
   a) $1.6\text{ eV}$
   b) From $1.6\text{ eV}$ to $6.8\text{ eV}$
   c) $6.8\text{ eV}$
   d) More than $6.8\text{ eV}$

5. **[Practice Question]** In the photoelectric effect, the maximum kinetic energy of emitted electrons depends on:
   a) Intensity of incident light
   b) Frequency of incident light
   c) Area of the metal surface
   d) Time of exposure

6. **[Practice Question]** The rest mass of a photon is:
   a) $9.1 \times 10^{-31}\text{ kg}$
   b) $1.67 \times 10^{-27}\text{ kg}$
   c) Zero
   d) Dependent on wavelength

7. **[Practice Question]** If the stopping potential is doubled, the maximum kinetic energy of photoelectrons:
   a) Remains unchanged
   b) Doubles
   c) Quadruples
   d) Halves

8. **[AMUEEE 2021]** The recoil energy of a radioactive nucleus of mass $M$ that emits a photon of frequency $f$ is ($h$ is Planck's constant and $c$ is the speed of light in vacuum):
   a) $Mc^{2} - hf$
   b) $\frac{h^{2}f^{2}}{2Mc^{2}}$
   c) $hf$
   d) zero

9. **[Practice Question]** The work function of sodium is $2.3\text{ eV}$. The threshold wavelength for photoelectric emission from sodium is approximately:
   a) $230\text{ nm}$
   b) $400\text{ nm}$
   c) $539\text{ nm}$
   d) $700\text{ nm}$

10. **[Practice Question]** A $5\text{ W}$ monochromatic light source emits photons of wavelength $620\text{ nm}$. Approximately how many photons are emitted per second?
   a) $1.56 \times 10^{19}$
   b) $3.12 \times 10^{18}$
   c) $6.24 \times 10^{17}$
   d) $9.40 \times 10^{19}$

11. **[Practice Question]** Light of frequency $1.5\nu_0$ is incident on a photosensitive surface of threshold frequency $\nu_0$. If the frequency is halved and intensity is doubled, the photoelectric current becomes:
   a) Quadrupled
   b) Doubled
   c) Halved
   d) Zero

12. **[Practice Question]** In a photoelectric experiment, the stopping potential for light of wavelength $400\text{ nm}$ is $1.1\text{ V}$. What is the work function of the emitter?
   a) $1.1\text{ eV}$
   b) $2.0\text{ eV}$
   c) $3.1\text{ eV}$
   d) $4.2\text{ eV}$

13. **[Practice Question]** A photon of energy $E$ is completely absorbed by a stationary black surface. The momentum transferred to the surface is:
   a) $\frac{2E}{c}$
   b) $\frac{E}{c}$
   c) $\frac{E}{c^{2}}$
   d) Zero

14. **[Practice Question]** If the collector plate potential in a photocell is made increasingly positive beyond a certain value, the photocurrent:
   a) Increases linearly without limit
   b) Decreases to zero
   c) Reaches a constant saturation value
   d) Reverses direction

15. **[Practice Question]** When a beam of photons passes from air into glass (refractive index $1.5$), which property of each photon remains unchanged?
   a) Momentum
   b) Wavelength
   c) Speed
   d) Energy

#### Answer Key (Topic 17.1)
1. c
2. b
3. d
4. c
5. b
6. c
7. b
8. b
9. c
10. a
11. d
12. b
13. b
14. c
15. d

#### Step-by-Step Solutions (Topic 17.1)
1. **c:** $\lambda_0 = \frac{hc}{\phi_0} \approx \frac{1240\text{ eV}\cdot\text{nm}}{4.0\text{ eV}} = 310\text{ nm}$.
2. **b:** Incident power on surface $= 2.0 \times 10^{-4}\text{ W}$. Effective power $= 0.0053 \times 2.0 \times 10^{-4} = 1.06 \times 10^{-6}\text{ W}$. Energy per photon $= 10.6 \times 1.6 \times 10^{-19} = 1.696 \times 10^{-18}\text{ J}$. Electrons/s $= \frac{1.06 \times 10^{-6}}{1.696 \times 10^{-18}} \approx 6.25 \times 10^{11}$.
3. **d:** Photon energy $E \approx \frac{12400}{3132} \approx 3.96\text{ eV}$. $\phi_0 = E - eV_0 = 3.96 - 1.98 = 1.98\text{ eV}$.
4. **c:** $E_{\text{photon}} = \phi_0 + K_{\max} = 4.2 + 2.6 = 6.8\text{ eV}$.
5. **b:** $K_{\max} = h\nu - \phi_0$ depends linearly on frequency $\nu$.
6. **c:** Photons are massless quanta of electromagnetic energy.
7. **b:** $K_{\max} = eV_0 \propto V_0$.
8. **b:** The emitted photon carries momentum $p = \frac{hf}{c}$. By conservation of linear momentum, the nucleus recoils with equal and opposite momentum $p$, giving recoil kinetic energy $K = \frac{p^{2}}{2M} = \frac{h^{2}f^{2}}{2Mc^{2}}$.
9. **c:** $\lambda_0 = \frac{hc}{\phi_0} \approx \frac{1240\text{ eV}\cdot\text{nm}}{2.3\text{ eV}} \approx 539\text{ nm}$.
10. **a:** Energy per photon $E = \frac{1240}{620} = 2.0\text{ eV} = 3.2 \times 10^{-19}\text{ J}$. Rate $N = \frac{P}{E} = \frac{5}{3.2 \times 10^{-19}} \approx 1.56 \times 10^{19}\text{ s}^{-1}$.
11. **d:** Halving $1.5\nu_0$ gives $0.75\nu_0 < \nu_0$, which is below threshold frequency. Hence no electrons are emitted regardless of intensity.
12. **b:** $E = \frac{1240}{400} = 3.1\text{ eV}$. Thus $\phi_0 = E - eV_0 = 3.1 - 1.1 = 2.0\text{ eV}$.
13. **b:** For complete absorption, $\Delta p = p_i - 0 = \frac{E}{c}$ (for perfect reflection it is $\frac{2E}{c}$).
14. **c:** Once all emitted photoelectrons per second reach the anode, further positive voltage cannot increase the current—it saturates.
15. **d:** Photon frequency $\nu$ does not change with medium, so photon energy $E = h\nu$ remains constant.

---

## Topic 17.2: Matter Waves, de Broglie Relation, and Davisson-Germer Experiment

### Full Detailed Explanation

#### Everyday Intuition
Nature loves symmetry! If light waves can act like particles (photons), Louis de Broglie proposed that **moving particles** (like electrons, protons, and even cricket balls) must also have a **wave nature**! In 1927, Davisson and Germer proved this by firing a beam of electrons at a nickel crystal and observing a **diffraction pattern**—the exact signature of a wave!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="de Broglie Matter Wave (λ = h/p = h/mv) &amp;amp; Electron λ ≈ 12.27/√V Å" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u17t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u17t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u17t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u17t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u17t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="207" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">de Broglie Matter Wave (λ = h/p = h/mv) &amp;amp; Electron λ ≈ 12.27/√V Å</text>
  <circle cx="110" cy="108" r="18" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="2"/>
  <text x="110" y="112" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">m, v</text>
  <line x1="130" y1="108" x2="178" y2="108" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u17t2)"/>
  <text x="155" y="98" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">p = mv</text>
  <path d="M 210 108 Q 240 60 270 108 T 330 108 T 390 108 T 450 108" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <line x1="240" y1="70" x2="360" y2="70" stroke="#B8860B" stroke-width="1.8" marker-start="url(#ag-u17t2)" marker-end="url(#ag-u17t2)"/>
  <text x="300" y="62" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">λ = h / p</text>
  <rect x="470" y="66" width="142" height="84" rx="8" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="541" y="90" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Davisson-Germer</text>
  <text x="541" y="110" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="currentColor">Ni crystal · φ = 50°</text>
  <text x="541" y="128" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">V = 54 V ⇒ λ = 1.67 Å</text>
  <text x="320" y="182" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">λ = h / √(2mKE) = h / √(2mqV)   ·   Electron: λ = 12.27 / √V Å</text>
  <text x="320" y="200" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Same KE: heavier particle has smaller λ (λ_p &lt; λ_e) · Photon: p = h/λ = E/c</text>
</svg>

1. **de Broglie Wavelength ($\lambda$):**
   - For any moving particle of linear momentum $p = mv$:
$$\lambda = \frac{h}{p} = \frac{h}{mv}$$
2. **Useful Forms of de Broglie Wavelength:**
   - In terms of kinetic energy $K$:
$$\lambda = \frac{h}{\sqrt{2mK}}$$
   - For a charged particle (charge $q$, mass $m$) accelerated from rest through potential difference $V$:
$$\lambda = \frac{h}{\sqrt{2mqV}}$$
   - **Electron shortcut:** $\lambda_e \approx \frac{1.227}{\sqrt{V}}\text{ nm} = \frac{12.27}{\sqrt{V}}\text{ \AA}$.
3. **Davisson-Germer Experiment:**
   - Verified the **wave nature of electrons** via electron diffraction (Bragg/constructive interference of scattered electrons at $54\text{ V}$ and scattering angle $50^{\circ}$, giving $\lambda_{\text{exp}} \approx 1.65\text{ \AA}$, matching de Broglie's prediction!).

#### Formulas, Symbols & SI Units
- de Broglie relation: $\lambda = \frac{h}{mv} = \frac{h}{\sqrt{2mK}} = \frac{h}{\sqrt{2mqV}}$
- $\lambda$: de Broglie wavelength, SI unit is metre ($\text{m}$).
- $p$: Linear momentum, SI unit is $\text{kg}\cdot\text{m/s}$.

#### Common Mistakes & Traps
- **Trap 1:** Forgetting that for a **proton** and an **$\alpha$-particle** accelerated through the **same potential $V$**, $m_{\alpha} = 4m_p$ and $q_{\alpha} = 2q_p$, so:
$$\frac{\lambda_p}{\lambda_{\alpha}} = \sqrt{\frac{m_{\alpha} q_{\alpha}}{m_p q_p}} = \sqrt{4 \times 2} = 2\sqrt{2} : 1$$
  *(Whereas at the **same kinetic energy $K$**, $\frac{\lambda_p}{\lambda_{\alpha}} = \sqrt{\frac{m_{\alpha}}{m_p}} = 2 : 1$!)*

#### AMUEEE Speed Shortcuts
- **Same Potential $V$:** $\lambda \propto \frac{1}{\sqrt{mq}}$.
- **Same Kinetic Energy $K$:** $\lambda \propto \frac{1}{\sqrt{m}}$.
- **Same Momentum $p$:** $\lambda$ is **identical** (independent of mass and charge!).

---

### Solved Examples (Topic 17.2)

#### Example 1 (Basic Foundation)
**Question:** Find the de Broglie wavelength of an electron accelerated through $100\text{ V}$.
**Solution:**
- Step 1: $\lambda = \frac{12.27}{\sqrt{100}} = 1.227\text{ \AA}$.

#### Example 2 (Application)
**Question:** A proton and an electron have the same de Broglie wavelength. Which one has greater kinetic energy?
**Solution:**
- Step 1: $K = \frac{h^{2}}{2m\lambda^{2}} \propto \frac{1}{m}$. Since $m_e \ll m_p$, the **electron** has much greater kinetic energy.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Find the ratio of de Broglie wavelengths of a proton and an $\alpha$-particle accelerated through the same potential difference.
**Solution:**
- Step 1: $\frac{\lambda_p}{\lambda_{\alpha}} = \sqrt{\frac{m_{\alpha} q_{\alpha}}{m_p q_p}} = \sqrt{8} = 2\sqrt{2} : 1$.

#### Example 4 (Application)
**Question:** An electron and a photon both have a wavelength of $0.1\text{ nm}$. Find the ratio of the photon energy $E_p$ to the electron kinetic energy $K_e$ (use $m_e = 9.1 \times 10^{-31}\text{ kg}$).
**Solution:**
- Step 1: Photon energy $E_p = \frac{hc}{\lambda} = \frac{1240\text{ eV}\cdot\text{nm}}{0.1\text{ nm}} = 12400\text{ eV}$.
- Step 2: Electron energy from $\lambda = \frac{1.227\text{ nm}}{\sqrt{V}}$: $V = \left(\frac{1.227}{0.1}\right)^{2} \approx 150.6\text{ V}$, so $K_e \approx 150.6\text{ eV}$.
- Step 3: Ratio $\frac{E_p}{K_e} = \frac{12400}{150.6} \approx 82.3$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A neutron of mass $m_n$ is in thermal equilibrium at absolute temperature $T$. Derive its de Broglie wavelength and evaluate it numerically at $T = 300\text{ K}$ ($m_n = 1.67 \times 10^{-27}\text{ kg}$, $k_B = 1.38 \times 10^{-23}\text{ J/K}$).
**Solution:**
- Step 1: Average kinetic energy of a thermal neutron is $K = \frac{3}{2} k_B T$, so $p = \sqrt{2m_n K} = \sqrt{3 m_n k_B T}$.
- Step 2: $\lambda = \frac{h}{\sqrt{3 m_n k_B T}} = \frac{6.626 \times 10^{-34}}{\sqrt{3(1.67 \times 10^{-27})(1.38 \times 10^{-23})(300)}}$.
- Step 3: Denominator $= \sqrt{2.074 \times 10^{-47}} \approx 4.554 \times 10^{-24}\text{ kg}\cdot\text{m/s}$, giving $\lambda \approx 1.45 \times 10^{-10}\text{ m} = 1.45\text{ \AA}$.

---

### "Try These" Questions (Topic 17.2)
1. **[AMUEEE 2015]** A proton when accelerated through a potential difference of $V$ volts has a wavelength $\lambda$. An $\alpha$-particle, in order to have the same wavelength $\lambda$, must be accelerated through a potential difference (in volts) of:
   a) $2V$
   b) $V$
   c) $\frac{V}{4}$
   d) $\frac{V}{8}$

2. **[AMUEEE 2016]** A proton ($p$) and an $\alpha$-particle ($\alpha$) are accelerated through the same potential difference $V$ volt. The de Broglie wavelengths $\lambda_p$ and $\lambda_{\alpha}$ are in the ratio:
   a) $2 : 1$
   b) $2\sqrt{2} : 1$
   c) $4 : 1$
   d) $\sqrt{2} : 1$

3. **[AMUEEE 2017]** What will be the ratio of de Broglie wavelengths of a proton and an $\alpha$-particle of the same kinetic energy?
   a) $2 : 1$
   b) $1 : 2$
   c) $4 : 1$
   d) $1 : 4$

4. **[AMUEEE 2026]** A particle, with a mass of $10^{-27}\text{ gm}$, has a de Broglie wavelength of $10\text{ picometer}$. What is the order of magnitude of the particle's velocity? ($h = 6.6 \times 10^{-34}\text{ J}\cdot\text{s}$)
   a) $\sim 10^{3}\text{ m/s}$
   b) $\sim 10^{4}\text{ m/s}$
   c) $\sim 10^{5}\text{ m/s}$
   d) $\sim 10^{6}\text{ m/s}$

5. **[Practice Question]** The Davisson-Germer experiment experimentally verified:
   a) Particle nature of light
   b) Wave nature of electrons
   c) Nuclear fission
   d) Quantization of charge

6. **[Practice Question]** If the momentum of a particle is doubled, its de Broglie wavelength becomes:
   a) Double
   b) Half
   c) One-fourth
   d) Unchanged

7. **[Practice Question]** A photon and an electron have the same de Broglie wavelength. Which has greater momentum?
   a) Photon
   b) Electron
   c) Both have equal momentum
   d) Cannot be determined

8. **[AMUEEE Pattern Practice]** An electron is accelerated from rest through a potential difference of $400\text{ V}$. Its de Broglie wavelength is approximately:
   a) $0.614\text{ \AA}$
   b) $1.227\text{ \AA}$
   c) $2.454\text{ \AA}$
   d) $0.307\text{ \AA}$

9. **[Practice Question]** If the accelerating potential of an electron beam is increased from $100\text{ V}$ to $900\text{ V}$, the de Broglie wavelength of the electrons becomes:
   a) Three times
   b) One-third
   c) One-ninth
   d) Nine times

10. **[Practice Question]** In the Davisson-Germer experiment, the prominent diffraction peak for a nickel crystal is observed at an accelerating voltage of:
   a) $12\text{ V}$
   b) $54\text{ V}$
   c) $120\text{ V}$
   d) $540\text{ V}$

11. **[Practice Question]** A proton, a deuteron, and an $\alpha$-particle have the same momentum. The ratio of their de Broglie wavelengths $\lambda_p : \lambda_d : \lambda_{\alpha}$ is:
   a) $1 : 2 : 4$
   b) $4 : 2 : 1$
   c) $1 : 1 : 1$
   d) $2 : \sqrt{2} : 1$

12. **[Practice Question]** Which formula gives the de Broglie wavelength of a thermal neutron at temperature $T$ (with $K = \frac{3}{2}k_B T$)?
   a) $\frac{h}{\sqrt{3 m k_B T}}$
   b) $\frac{h}{\sqrt{m k_B T}}$
   c) $\frac{3 h}{m k_B T}$
   d) $\frac{\sqrt{3 m k_B T}}{h}$

13. **[Practice Question]** In Bohr's atom, the circumference of the $n^{\text{th}}$ stationary orbit ($2\pi r_n$) equals:
   a) $n\lambda / 2$
   b) $n\lambda$
   c) $n^{2}\lambda$
   d) $\lambda / n$

14. **[Practice Question]** If an electron's kinetic energy increases by $300\%$, its de Broglie wavelength decreases by:
   a) $25\%$
   b) $50\%$
   c) $75\%$
   d) $100\%$

15. **[Practice Question]** What is the de Broglie wavelength of an electron accelerated from rest through $1.0\text{ kV}$?
   a) $0.39\text{ \AA}$
   b) $1.23\text{ \AA}$
   c) $3.88\text{ \AA}$
   d) $0.039\text{ \AA}$

#### Answer Key (Topic 17.2)
1. d
2. b
3. a
4. c
5. b
6. b
7. c
8. a
9. b
10. b
11. c
12. a
13. b
14. b
15. a

#### Step-by-Step Solutions (Topic 17.2)
1. **d:** $m_p q_p V = m_{\alpha} q_{\alpha} V_{\alpha} \implies V_{\alpha} = \frac{V}{(4)(2)} = \frac{V}{8}$.
2. **b:** $\frac{\lambda_p}{\lambda_{\alpha}} = \sqrt{\frac{4 \times 2}{1 \times 1}} = 2\sqrt{2} : 1$.
3. **a:** Same energy $\implies \frac{\lambda_p}{\lambda_{\alpha}} = \sqrt{\frac{m_{\alpha}}{m_p}} = \sqrt{4} = 2 : 1$.
4. **c:** Using the printed mass as SI nucleon order $m = 10^{-27}\text{ kg}$ (intended in the 2026 exam paper, which misprints the unit as $\text{gm}$): $v = \frac{h}{m\lambda} = \frac{6.6 \times 10^{-34}}{10^{-27} \times 10^{-11}} = 6.6 \times 10^{4}\text{ m/s} \approx 10^{5}\text{ m/s}$. (Strictly converting $10^{-27}\text{ g} = 10^{-30}\text{ kg}$ would give $6.6 \times 10^{7}\text{ m/s}$, outside the four printed choices.)
5. **b:** Electron diffraction confirmed the de Broglie wave nature of electrons.
6. **b:** $\lambda = h/p \propto 1/p$.
7. **c:** $p = h/\lambda$, so equal $\lambda$ means equal momentum.
8. **a:** $\lambda = \frac{12.27}{\sqrt{V}}\text{ \AA} = \frac{12.27}{\sqrt{400}} = \frac{12.27}{20} \approx 0.614\text{ \AA}$.
9. **b:** $\lambda \propto \frac{1}{\sqrt{V}}$, so $\frac{\lambda_2}{\lambda_1} = \sqrt{\frac{100}{900}} = \frac{1}{3}$.
10. **b:** The sharp intensity bump occurs at $V = 54\text{ V}$ and scattering angle $\phi = 50^{\circ}$, yielding $\lambda \approx 1.67\text{ \AA}$.
11. **c:** $\lambda = h/p$ depends solely on momentum, independent of mass or charge.
12. **a:** Substituting $K = \frac{3}{2}k_B T$ into $\lambda = \frac{h}{\sqrt{2mK}}$ yields $\lambda = \frac{h}{\sqrt{3 m k_B T}}$.
13. **b:** de Broglie's standing-wave condition $2\pi r_n = n\lambda$ with $\lambda = h/(mv)$ directly gives Bohr's rule $mvr_n = nh/(2\pi)$.
14. **b:** $K' = K + 3K = 4K$. Since $\lambda \propto K^{-1/2}$, $\lambda' = \lambda/2$, which is a $50\%$ decrease.
15. **a:** $\lambda = \frac{12.27}{\sqrt{1000}} = \frac{12.27}{31.62} \approx 0.39\text{ \AA}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2017]** The wavelength of a $1\text{ keV}$ photon is $1.24 \times 10^{-9}\text{ m}$. What is the frequency of a $1\text{ MeV}$ photon?
   a) $1.24 \times 10^{15}\text{ Hz}$
   b) $2.4 \times 10^{20}\text{ Hz}$
   c) $1.24 \times 10^{18}\text{ Hz}$
   d) $2.4 \times 10^{23}\text{ Hz}$

2. **[AMUEEE 2017]** The de Broglie wavelength of a tennis ball of mass $60\text{ g}$ moving with a velocity of $10\text{ m/s}$ is (Given $h = 6.63 \times 10^{-34}\text{ J}\cdot\text{s}$):
   a) $10^{-16}\text{ m}$
   b) $10^{-25}\text{ m}$
   c) $10^{-31}\text{ m}$
   d) $10^{-33}\text{ m}$

3. **[AMUEEE 2018]** The wave nature of electrons was first experimentally verified by:
   a) Louis Victor de Broglie
   b) James Franck and Gustav Hertz
   c) C. J. Davisson and L. H. Germer
   d) Hans Geiger and Ernst Marsden

4. **[AMUEEE 2021]** The energy of a photon is equal to the kinetic energy of a proton. The energy of the photon is $E$. Let $\lambda_1$ be the de Broglie wavelength of the proton and $\lambda_2$ be the wavelength of the photon. The ratio $\frac{\lambda_1}{\lambda_2}$ is proportional to:
   a) $E^{0}$
   b) $E^{1/2}$
   c) $E^{-1/2}$
   d) $E^{2}$

5. **[AMUEEE 2022]** What is the de Broglie wavelength associated with an electron moving with a speed of $5.4 \times 10^{6}\text{ m/s}$?
   a) $0.135\text{ nm}$
   b) $0.335\text{ nm}$
   c) $0.935\text{ nm}$
   d) $1.235\text{ nm}$

6. **[AMUEEE 2025]** Davisson-Germer experiment demonstrates:
   a) Wave-like behaviour of elementary particles
   b) Particle-like behaviour of stationary waves
   c) Quantum teleportation
   d) Artificial intelligence of things

7. **[AMUEEE 2025]** A metal has three electrons in its outer shell. The cut-off wavelength of the metal is $\frac{6.626}{1.602}\text{ nm}$. The work function of the metal is:
   a) $100.0\text{ eV}$
   b) $300.0\text{ eV}$
   c) $900.0\text{ eV}$
   d) $2700.0\text{ eV}$

8. **[AMUEEE 2026]** A metal surface is illuminated with light of wavelength $662.6\text{ nm}$. The work function of the metal is $2 \times 10^{-12}\text{ erg}$. The maximum kinetic energy of the emitted electrons is:
   a) $1.0 \times 10^{-12}\text{ erg}$
   b) $662.6\text{ erg}$
   c) $1.0\text{ eV}$
   d) $662.6\text{ eV}$

9. **[Practice Question]** The slope of the stopping potential ($V_0$) versus frequency ($\nu$) graph is equal to:
   a) $h$
   b) $h/e$
   c) $e/h$
   d) $1/h$

10. **[Practice Question]** If the kinetic energy of a free electron doubles, its de Broglie wavelength changes by a factor of:
    a) $2$
    b) $1/2$
    c) $\sqrt{2}$
    d) $1/\sqrt{2}$

11. **[Practice Question]** Which photon has more energy: a red photon ($\lambda = 700\text{ nm}$) or a violet photon ($\lambda = 400\text{ nm}$)?
    a) Red photon
    b) Violet photon
    c) Both have equal energy
    d) Neither has energy

12. **[Practice Question]** Photoelectric emission is possible only when the frequency of incident light is:
    a) Less than threshold frequency
    b) Greater than or equal to threshold frequency
    c) Equal to zero
    d) Independent of metal

13. **[Practice Question]** The de Broglie wavelength of a particle of mass $m$ moving with speed $v$ is:
    a) $mvh$
    b) $\frac{mv}{h}$
    c) $\frac{h}{mv}$
    d) $\frac{v}{hm}$

14. **[Practice Question]** In Einstein's photoelectric equation, if $K_{\max}$ is plotted against $1/\lambda$, the graph is:
    a) A parabola
    b) A straight line with positive slope $hc$
    c) A straight line with negative slope
    d) A hyperbola

15. **[Practice Question]** A metal surface has work function $3.0\text{ eV}$. Photons of energy $2.5\text{ eV}$ are incident on it. The number of photoelectrons emitted is:
    a) Very large
    b) Proportional to intensity
    c) Zero
    d) Dependent on time

16. **[Practice Question]** The momentum of a photon of wavelength $\lambda$ is:
    a) $h\lambda$
    b) $\frac{h}{\lambda}$
    c) $\frac{\lambda}{h}$
    d) $\frac{h c}{\lambda}$

17. **[Practice Question]** Which of the following particles has the smallest de Broglie wavelength when moving with the same speed?
    a) Electron
    b) Proton
    c) Neutron
    d) $\alpha$-particle

18. **[Practice Question]** If the intensity of incident radiation is doubled (at $\nu > \nu_0$), the saturation photocurrent:
    a) Remains unchanged
    b) Doubles
    c) Halves
    d) Becomes zero

19. **[Practice Question]** The intercept of the $K_{\max}$ versus $\nu$ graph on the energy axis is:
    a) $+\phi_0$
    b) $-\phi_0$
    c) $h\nu$
    d) $0$

20. **[Practice Question]** A deuteron and an $\alpha$-particle are accelerated through the same potential difference. The ratio of their de Broglie wavelengths ($\lambda_d / \lambda_{\alpha}$) is:
    a) $\sqrt{2}$
    b) $2$
    c) $1/\sqrt{2}$
    d) $1/2$

21. **[Practice Question]** Which one of the following is NOT a feature of the photoelectric effect?
    a) Threshold frequency exists
    b) Instantaneous emission
    c) $K_{\max}$ increases with intensity at fixed frequency
    d) Stopping potential is independent of intensity

22. **[Practice Question]** The SI unit of Planck's constant $h$ is the same as that of:
    a) Force
    b) Energy
    c) Angular momentum
    d) Power

23. **[Practice Question]** When light of frequency $2\nu_0$ falls on a metal of threshold frequency $\nu_0$, the maximum kinetic energy of photoelectrons is:
    a) $h\nu_0$
    b) $2h\nu_0$
    c) $3h\nu_0$
    d) $\frac{1}{2}h\nu_0$

24. **[Practice Question]** The de Broglie wavelength of a particle moving at speed $v$ is inversely proportional to $v$. This fails for:
    a) Electrons
    b) Photons (which always travel at $c$, with $p = h/\lambda$)
    c) Protons
    d) Atoms

25. **[Practice Question]** In a photocell, if the distance between the light source and the cathode is doubled, the photoelectric current becomes:
    a) Half
    b) One-fourth
    c) Double
    d) Four times

26. **[AMUEEE 2023]** A beam of X-rays is incident on a crystal (lattice constant $= 3 \times 10^{-8}\text{ cm}$). The first-order Bragg reflection is obtained at a glancing angle of $30^{\circ}$. The wavelength of X-rays is:
    a) $6 \times 10^{-8}\text{ cm}$
    b) $3 \times 10^{-8}\text{ cm}$
    c) $1.5 \times 10^{-8}\text{ cm}$
    d) $3 \times 10^{-10}\text{ cm}$

27. **[AMUEEE Pattern Practice]** Two different metals A and B have work functions $2\text{ eV}$ and $4\text{ eV}$ respectively. When both are illuminated by light of wavelength $200\text{ nm}$, the ratio of maximum kinetic energies $K_A : K_B$ is approximately:
    a) $2 : 1$
    b) $1.9 : 1$
    c) $1 : 2$
    d) $3 : 1$

28. **[AMUEEE Pattern Practice]** The maximum velocity of photoelectrons emitted from a metal surface is $v_1$ for incident wavelength $\lambda$ and $v_2$ for wavelength $\lambda/2$. If $\phi_0$ is negligible compared to photon energy, then $v_2 / v_1$ is:
    a) $2$
    b) $\sqrt{2}$
    c) $4$
    d) $1/\sqrt{2}$

29. **[AMUEEE Pattern Practice]** The radiation pressure exerted by a parallel beam of light of intensity $I$ falling normally on a perfectly reflecting surface is:
    a) $\frac{I}{c}$
    b) $\frac{2I}{c}$
    c) $\frac{I}{2c}$
    d) $Ic$

30. **[AMUEEE Pattern Practice]** A $100\text{ W}$ bulb radiates $5\%$ of its energy as visible light of mean wavelength $500\text{ nm}$. The number of visible photons emitted per second is approximately:
    a) $1.26 \times 10^{19}$
    b) $2.52 \times 10^{18}$
    c) $6.30 \times 10^{17}$
    d) $5.04 \times 10^{20}$

31. **[AMUEEE Pattern Practice]** Stopping potential $V_0$ plotted against frequency $\nu$ for two metals A and B gives two straight lines. The two lines are:
    a) Perpendicular to each other
    b) Parallel with slope $h/e$
    c) Intersecting at the origin
    d) Parallel with slope $h$

32. **[AMUEEE Pattern Practice]** What is the ratio of the de Broglie wavelength of an electron to that of a proton when both are accelerated from rest through the same potential difference $V$?
    a) $\sqrt{m_e / m_p}$
    b) $\sqrt{m_p / m_e}$
    c) $m_p / m_e$
    d) $1 : 1$

33. **[AMUEEE Pattern Practice]** An electron of mass $m$ and charge $e$ initially at rest moves in a uniform electric field $E$. After time $t$, its de Broglie wavelength is:
    a) $\frac{h}{eEt}$
    b) $\frac{h}{mEt}$
    c) $\frac{heE}{t}$
    d) $\frac{h}{2eEt}$

34. **[AMUEEE Pattern Practice]** A metallic surface exhibits stopping potential $3.0\text{ V}$ for wavelength $\lambda$ and $1.0\text{ V}$ for wavelength $2\lambda$. The threshold wavelength of the surface is:
    a) $2\lambda$
    b) $3\lambda$
    c) $4\lambda$
    d) $6\lambda$

35. **[AMUEEE Pattern Practice]** In photoelectric emission, the number of electrons emitted per second from a surface of constant area is proportional to:
    a) Square of incident frequency
    b) Intensity of incident light (for $\nu > \nu_0$)
    c) Stopping potential
    d) Work function of the metal

36. **[AMUEEE Pattern Practice]** An electron has the same de Broglie wavelength as a $124\text{ eV}$ X-ray photon. The kinetic energy of the electron is closest to:
    a) $124\text{ eV}$
    b) $0.015\text{ eV}$
    c) $1.5\text{ eV}$
    d) $15\text{ eV}$

37. **[AMUEEE Pattern Practice]** A proton moving with speed $v$ has de Broglie wavelength $\lambda$. If a helium nucleus (${}_{2}\text{He}^{4}$) moves with speed $v/2$, its de Broglie wavelength is:
    a) $\lambda$
    b) $\lambda / 2$
    c) $2\lambda$
    d) $\lambda / 4$

38. **[Practice Question]** Which phenomenon cannot be explained by the classical wave theory of light?
    a) Interference
    b) Diffraction
    c) Instantaneous photoelectric emission below threshold delay
    d) Polarisation

39. **[Practice Question]** A particle of mass $m$ moves in a circular orbit of radius $r$ under a central force. If its de Broglie wavelength is $\lambda$, its angular momentum is:
    a) $\frac{hr}{\lambda}$
    b) $\frac{h\lambda}{r}$
    c) $\frac{\lambda r}{h}$
    d) $\frac{h}{r\lambda}$

40. **[Practice Question]** The stopping potential for a metal is $V_0$. What is the maximum speed $v_{\max}$ of emitted photoelectrons (mass $m$, charge $e$)?
    a) $\frac{eV_0}{m}$
    b) $\sqrt{\frac{2eV_0}{m}}$
    c) $\sqrt{\frac{eV_0}{2m}}$
    d) $\frac{2eV_0}{m}$

---

### Answer Key (Unit-End Practice Set)
1. b
2. d
3. c
4. b
5. a
6. a
7. b
8. a
9. b
10. d
11. b
12. b
13. c
14. b
15. c
16. b
17. d
18. b
19. b
20. b
21. c
22. c
23. a
24. b
25. b
26. b
27. b
28. b
29. b
30. a
31. b
32. b
33. a
34. c
35. b
36. b
37. b
38. c
39. a
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **b:** $hc = 1\text{ keV} \times 1.24 \times 10^{-9}\text{ m} = 1.24 \times 10^{-12}\text{ eV}\cdot\text{m}$. For $1\text{ MeV} = 10^{6}\text{ eV}$, $\lambda = 1.24 \times 10^{-18}\text{ m}$. Frequency $f = \frac{c}{\lambda} = \frac{3 \times 10^{8}}{1.24 \times 10^{-18}} \approx 2.4 \times 10^{20}\text{ Hz}$.
2. **d:** $\lambda = \frac{6.63 \times 10^{-34}}{0.06 \times 10} \approx 1.1 \times 10^{-33}\text{ m} \sim 10^{-33}\text{ m}$.
3. **c:** Davisson and Germer experimentally verified electron diffraction.
4. **b:** For the proton, $\lambda_1 = \frac{h}{\sqrt{2mE}} \propto E^{-1/2}$. For the photon, $\lambda_2 = \frac{hc}{E} \propto E^{-1}$. Therefore $\frac{\lambda_1}{\lambda_2} = \frac{E}{c\sqrt{2mE}} = \frac{E^{1/2}}{c\sqrt{2m}} \propto E^{1/2}$ (matches the official AMUEEE 2021 Series D key: Q59 = B).
5. **a:** $\lambda = \frac{6.626 \times 10^{-34}}{(9.11 \times 10^{-31})(5.4 \times 10^{6})} \approx 1.35 \times 10^{-10}\text{ m} = 0.135\text{ nm}$.
6. **a:** Davisson-Germer demonstrates wave-like behaviour (diffraction) of electrons.
7. **b:** $\phi_0 = \frac{hc}{\lambda_0} = \frac{6.626 \times 10^{-34} \times 3 \times 10^{8}}{(6.626/1.602) \times 10^{-9}} = 1.602 \times 10^{-19} \times 300\text{ J} = 300.0\text{ eV}$.
8. **a:** $E = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-27})(3 \times 10^{10})}{662.6 \times 10^{-7}} = 3 \times 10^{-12}\text{ erg}$. $K_{\max} = E - \phi_0 = (3 - 2) \times 10^{-12} = 1.0 \times 10^{-12}\text{ erg}$.
9. **b:** $eV_0 = h\nu - \phi_0 \implies V_0 = \frac{h}{e}\nu - \frac{\phi_0}{e}$, so slope $= h/e$.
10. **d:** $\lambda \propto 1/\sqrt{K} \implies \lambda' = \lambda/\sqrt{2}$.
11. **b:** Shorter wavelength means higher photon energy ($E = hc/\lambda$).
12. **b:** Emission requires $\nu \ge \nu_0$.
13. **c:** $\lambda = \frac{h}{mv}$.
14. **b:** $K_{\max} = hc\left(\frac{1}{\lambda}\right) - \phi_0$ is linear in $1/\lambda$ with slope $+hc$.
15. **c:** Since $E < \phi_0$, zero photoelectrons are emitted.
16. **b:** Photon momentum is $p = h/\lambda$.
17. **d:** $\lambda \propto 1/m$; the $\alpha$-particle is the heaviest, so it has the smallest wavelength.
18. **b:** Saturation photocurrent is directly proportional to intensity.
19. **b:** At $\nu = 0$, $K_{\max} = -\phi_0$.
20. **b:** With $m_d = 2m_p, q_d = e$ and $m_{\alpha} = 4m_p, q_{\alpha} = 2e$, we get $\frac{\lambda_d}{\lambda_{\alpha}} = \sqrt{\frac{m_{\alpha} q_{\alpha}}{m_d q_d}} = \sqrt{\frac{4 \times 2}{2 \times 1}} = \sqrt{4} = 2$.
21. **c:** $K_{\max}$ is independent of intensity.
22. **c:** Both $h$ and angular momentum have dimensions $[M L^{2} T^{-1}]$.
23. **a:** $K_{\max} = h(2\nu_0) - h\nu_0 = h\nu_0$.
24. **b:** Photons are relativistic massless quanta, not material de Broglie particles.
25. **b:** Intensity $I \propto 1/r^{2}$. Doubling distance reduces intensity (and photocurrent) to $1/4$.
26. **b:** By Bragg's law, $2d\sin\theta = n\lambda$. For $n = 1$, $d = 3 \times 10^{-8}\text{ cm}$, and $\theta = 30^{\circ}$: $\lambda = 2(3 \times 10^{-8})(0.5) = 3 \times 10^{-8}\text{ cm}$.
27. **b:** Photon energy $E = \frac{1240}{200} = 6.2\text{ eV}$. Thus $K_A = 6.2 - 2 = 4.2\text{ eV}$ and $K_B = 6.2 - 4 = 2.2\text{ eV}$, giving $K_A / K_B = 4.2 / 2.2 \approx 1.91 \approx 1.9 : 1$.
28. **b:** With $\phi_0 \approx 0$, $\frac{1}{2}mv^{2} \approx \frac{hc}{\lambda} \propto \frac{1}{\lambda}$. Halving $\lambda$ doubles $K_{\max}$, so $v_2 / v_1 = \sqrt{2}$.
29. **b:** Normal reflection reverses photon momentum ($\Delta p = 2E/c$ per photon), so force per unit area is $P_{\text{rad}} = \frac{2I}{c}$.
30. **a:** Visible power $= 5\text{ W}$. Photon energy $E = \frac{1240}{500} = 2.48\text{ eV} = 3.968 \times 10^{-19}\text{ J}$. Rate $= \frac{5}{3.968 \times 10^{-19}} \approx 1.26 \times 10^{19}\text{ s}^{-1}$.
31. **b:** $V_0 = \frac{h}{e}\nu - \frac{\phi_0}{e}$. Both lines share the universal slope $h/e$ and differ only in intercepts.
32. **b:** Both have magnitude of charge $e$. Thus $\lambda = \frac{h}{\sqrt{2meV}} \propto \frac{1}{\sqrt{m}}$, giving $\frac{\lambda_e}{\lambda_p} = \sqrt{\frac{m_p}{m_e}}$.
33. **a:** Momentum after time $t$ is $p = Ft = eEt$, so $\lambda = \frac{h}{p} = \frac{h}{eEt}$.
34. **c:** $3 = \frac{hc}{e\lambda} - \frac{\phi_0}{e}$ and $1 = \frac{hc}{2e\lambda} - \frac{\phi_0}{e}$. Subtracting: $2 = \frac{hc}{2e\lambda} \implies \frac{hc}{e\lambda} = 4\text{ V}$, so $\frac{\phi_0}{e} = 1\text{ V}$ and $\lambda_0 = 4\lambda$.
35. **b:** Each photon above threshold ejects electrons with fixed quantum efficiency, so emission rate scales linearly with photon flux (intensity).
36. **b:** $\lambda = \frac{1240}{124} = 10\text{ nm} = 100\text{ \AA}$. For an electron, $V = \left(\frac{12.27}{100}\right)^{2} \approx 0.015\text{ V}$, so $K_e \approx 0.015\text{ eV}$.
37. **b:** Momentum of $\alpha$-particle is $p_{\alpha} = (4m_p)(v/2) = 2m_p v = 2p_p$, so $\lambda_{\alpha} = \frac{h}{2p_p} = \frac{\lambda}{2}$.
38. **c:** Classical wave theory predicts a time lag to accumulate energy and no threshold frequency; only the photon model explains instantaneous emission.
39. **a:** $L = pr = \left(\frac{h}{\lambda}\right)r = \frac{hr}{\lambda}$.
40. **b:** $\frac{1}{2}mv_{\max}^{2} = eV_0 \implies v_{\max} = \sqrt{\frac{2eV_0}{m}}$.
