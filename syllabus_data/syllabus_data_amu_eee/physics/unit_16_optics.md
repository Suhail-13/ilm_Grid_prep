# Unit 16: Optics (Class 12 — Sequence 16 of 19)

## Complete List of AMUEEE Topics in Unit 16

- Topic 16.1: Reflection of light, spherical mirrors, mirror formula, refraction of light, total internal reflection and its applications, optical fibres.
- Topic 16.2: Refraction at spherical surfaces, lenses, thin lens formula, lens maker's formula, magnification, power of a lens, combination of thin lenses in contact.
- Topic 16.3: Refraction and dispersion of light through a prism. Scattering of light—blue colour of the sky and reddish appearance of the sun at sunrise and sunset. Optical instruments: Microscopes and astronomical telescopes (reflecting and refracting) and their magnifying powers.
- Topic 16.4: Wave optics: Wave front and Huygens' principle, reflection and refraction of plane wave at a plane surface using wave fronts. Proof of laws of reflection and refraction using Huygens' principle. Interference, Young's double slit experiment and expression for fringe width, coherent sources and sustained interference of light.
- Topic 16.5: Diffraction due to a single slit, width of central maximum. Resolving power of microscopes and astronomical telescopes. Polarization, plane polarized light; Brewster's law. Uses of plane polarized light and polaroids.

---

## Topic 16.1: Reflection, Spherical Mirrors, Refraction, Total Internal Reflection, and Optical Fibres

### Full Detailed Explanation

#### Everyday Intuition
Look at yourself in the back of a shiny steel spoon—your face looks tiny and upright (convex mirror). Flip the spoon around and look into the hollow side—your face looks upside down, or huge if you bring it very close (concave mirror)! Now dip a pencil into a glass of water—it looks bent at the water surface (**Refraction**) because light slows down in water. And if light tries to leave water or glass at too steep an angle, it gets trapped inside and bounces like a perfect mirror (**Total Internal Reflection**)—the exact magic behind sparkling diamonds and high-speed **Optical Fibre** internet!

#### Step-by-Step Concept Mechanism
1. **Reflection & Spherical Mirrors:**
   - **Laws of Reflection:** $\angle i = \angle r$, and incident ray, reflected ray, and normal lie in the same plane.
   - **Two Plane Mirrors at angle $\theta$:** Number of images $n = \frac{360^{\circ}}{\theta} - 1$ (if $\frac{360^{\circ}}{\theta}$ is even).
   - **New Cartesian Sign Convention:** Measure all distances from the pole $P$. Distances along the incident light direction are **positive** ($+$); opposite to incident light are **negative** ($-$).
     * **Concave mirror:** $f < 0$ (converging). Can form **real & inverted** images (or virtual & magnified when object is between $P$ and $F$).
     * **Convex mirror:** $f > 0$ (diverging). Always forms a **virtual, erect, diminished** image for a real object.
   - **Mirror Formula & Magnification:**
$$\frac{1}{v} + \frac{1}{u} = \frac{1}{f}, \quad f = \frac{R}{2}, \quad m = -\frac{v}{u} = \frac{f}{f - u}$$
2. **Refraction of Light & Snell's Law:**
   - Refractive index $n = \frac{c}{v} = \frac{\lambda_{\text{air}}}{\lambda_{\text{medium}}}$.
   - **Snell's Law:** $n_1 \sin i = n_2 \sin r$.
   - **Apparent Depth (Normal Viewing):**
$$d_{\text{app}} = \frac{d_{\text{real}}}{n}$$
     * For multiple immiscible layers ($d_1, d_2$ with $n_1, n_2$): $d_{\text{app}} = \frac{d_1}{n_1} + \frac{d_2}{n_2}$.
   - **Lateral Shift through a Glass Slab (thickness $t$):** $d = \frac{t\sin(i - r)}{\cos r}$.
3. **Total Internal Reflection (TIR) & Optical Fibres:**
   - **Two Mandatory Conditions for TIR:**
     1. Light MUST travel from a **denser** medium ($n_1$) to a **rarer** medium ($n_2 < n_1$).
     2. Angle of incidence $i$ MUST exceed the **Critical Angle ($i_c$)**:
$$\sin i_c = \frac{n_{\text{rarer}}}{n_{\text{denser}}} = \frac{1}{n} \quad (\text{for air})$$
   - **Applications:** Mirage in deserts, sparkling of diamonds ($i_c \approx 24.4^{\circ}$), Porro prisms, and **Optical Fibres** (core has higher refractive index than cladding, guiding light signals over kilometres with almost zero loss).

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="155" fill="#ffffff"/>
  <!-- Denser Medium (Bottom) -->
  <rect x="20" y="78" width="320" height="65" fill="#dbeafe"/>
  <line x1="20" y1="78" x2="340" y2="78" stroke="#0f172a" stroke-width="2"/>
  <!-- Normal -->
  <line x1="180" y1="20" x2="180" y2="140" stroke="#64748b" stroke-dasharray="4"/>
  <!-- Incident Ray (i > ic) -->
  <line x1="95" y1="138" x2="180" y2="78" stroke="#dc2626" stroke-width="2.5"/>
  <polygon points="145,103 136,105 141,112" fill="#dc2626"/>
  <!-- Totally Reflected Ray -->
  <line x1="180" y1="78" x2="265" y2="138" stroke="#dc2626" stroke-width="2.5"/>
  <polygon points="230,113 225,105 220,112" fill="#dc2626"/>
  <text x="65" y="45" font-family="sans-serif" font-size="11" fill="#0f172a">Rarer (n2)</text>
  <text x="65" y="100" font-family="sans-serif" font-size="11" fill="#1e3a8a">Denser (n1 &gt; n2)</text>
  <text x="155" y="118" font-family="sans-serif" font-size="11" fill="#dc2626">i &gt; ic</text>
  <text x="180" y="152" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">Total Internal Reflection (sin ic = n2 / n1)</text>
</svg>

#### Formulas, Symbols & SI Units
- Mirror formula: $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$, $m = -\frac{v}{u}$
- Snell's law: $n_1 \sin i = n_2 \sin r$
- Critical angle: $\sin i_c = \frac{n_2}{n_1}$
- Apparent depth: $d_{\text{app}} = \sum \frac{d_i}{n_i}$
- $u, v, f$: Object distance, image distance, focal length, SI unit is metre ($\text{m}$).
- $n$: Refractive index (dimensionless).

#### Common Mistakes & Traps
- **Trap 1:** Forgetting the **minus sign** in the mirror formula's sign convention! For a concave mirror, BOTH $u$ and $f$ are negative ($u < 0, f < 0$).
- **Trap 2:** Trying to apply TIR when light goes from air into glass! TIR happens **ONLY** from **denser to rarer**.

#### AMUEEE Speed Shortcuts
- **Instant Mirror Image Formula:** Instead of fractions, use:
$$v = \frac{u f}{u - f}$$
  *(Saves 30 seconds and prevents arithmetic slips!)*

---

### Solved Examples (Topic 16.1)

#### Example 1 (Basic Foundation)
**Question:** Find the critical angle for a glass-air interface if the refractive index of glass is $\sqrt{2}$.
**Solution:**
- Step 1: $\sin i_c = \frac{1}{n} = \frac{1}{\sqrt{2}} \implies i_c = 45^{\circ}$.

#### Example 2 (Application)
**Question:** A coin lies at the bottom of a tank filled with $12\text{ cm}$ of water ($n = 4/3$). Find its apparent depth when viewed normally from air.
**Solution:**
- Step 1: $d_{\text{app}} = \frac{d}{n} = \frac{12}{4/3} = 9\text{ cm}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** An object is placed $15\text{ cm}$ in front of a concave mirror of focal length $10\text{ cm}$. Find the image position and magnification.
**Solution:**
- Step 1: $u = -15\text{ cm}$, $f = -10\text{ cm}$. Using $v = \frac{uf}{u - f} = \frac{(-15)(-10)}{-15 - (-10)} = \frac{150}{-5} = -30\text{ cm}$ (real, in front of mirror).
- Step 2: $m = -\frac{v}{u} = -\frac{-30}{-15} = -2$ (inverted, magnified 2 times).

#### Example 4 (Application)
**Question:** A concave mirror has a radius of curvature of $30\text{ cm}$. An object of height $4\text{ cm}$ is placed $25\text{ cm}$ in front of the mirror. Find the position, nature, and height of the image.
**Solution:**
- Step 1: Focal length $f = -\frac{R}{2} = -15\text{ cm}$, object distance $u = -25\text{ cm}$.
- Step 2: Mirror formula $\frac{1}{v} = \frac{1}{f} - \frac{1}{u} = \frac{1}{-15} - \frac{1}{-25} = \frac{-5 + 3}{75} = -\frac{2}{75} \implies v = -37.5\text{ cm}$.
- Step 3: Magnification $m = -\frac{v}{u} = -\frac{-37.5}{-25} = -1.5$.
- Step 4: Image height $h_i = m h_o = -1.5 \times 4 = -6\text{ cm}$. The image is **real, inverted, and magnified** ($6\text{ cm}$ tall), formed $37.5\text{ cm}$ in front of the mirror.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A small bulb is placed at the bottom of a tank containing water ($n = 4/3$) to a depth of $80\text{ cm}$. Calculate the area of the water surface through which light from the bulb can emerge into air.
**Solution:**
- Step 1: Light emerges within a cone of half-angle equal to the critical angle $i_c$, where $\sin i_c = \frac{1}{n} = \frac{3}{4}$.
- Step 2: Radius of the circular patch:
$$r = h\tan i_c = \frac{h}{\sqrt{n^{2} - 1}} = \frac{0.8}{\sqrt{(4/3)^{2} - 1}} = \frac{0.8}{\sqrt{7/9}} = \frac{2.4}{\sqrt{7}}\text{ m}$$
- Step 3: Area of the bright patch:
$$A = \pi r^{2} = \pi\left(\frac{5.76}{7}\right) \approx 2.59\text{ m}^{2}$$

---

### "Try These" Questions (Topic 16.1)
1. **[AMUEEE 2019]** Two plane mirrors are inclined to each other at an angle of $60^{\circ}$. A point object is placed in between them. The total number of images produced by both the mirrors is:
   a) $2$
   b) $4$
   c) $5$
   d) $6$

<svg viewBox="0 0 640 185" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2019: Two Plane Mirrors Inclined at 60°" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u16q1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u16q1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u16q1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u16q1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u16q1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="177" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2019: Two Plane Mirrors Inclined at 60°</text>
  <line x1="185" y1="152" x2="455" y2="152" stroke="#2563EB" stroke-width="4"/>
  <line x1="185" y1="152" x2="320" y2="48" stroke="#2563EB" stroke-width="4"/>
  <circle cx="320" cy="122" r="6" fill="#DC2626"/>
  <text x="334" y="126" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">Object O</text>
  <text x="236" y="142" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">60°</text>
  <text x="320" y="172" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">n = 360°/θ = 6 (even) ⇒ Images = n − 1 = 5</text>
</svg>


2. **[AMUEEE 2020]** A $4\text{ cm}$ thick layer of water ($n = 4/3$) covers a $6\text{ cm}$ thick glass slab ($n = 3/2$). A coin is placed at the bottom of the slab and is observed from the air side along the normal. The apparent position of the coin from the top surface of water is:
   a) $7.0\text{ cm}$
   b) $8.0\text{ cm}$
   c) $10\text{ cm}$
   d) $5\text{ cm}$

<svg viewBox="0 0 640 195" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2020: Coin Under Water (4 cm, n=4/3) + Glass (6 cm, n=3/2)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u16q2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u16q2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u16q2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u16q2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u16q2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="187" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2020: Coin Under Water (4 cm, n=4/3) + Glass (6 cm, n=3/2)</text>
  <rect x="190" y="64" width="260" height="44" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.6"/>
  <text x="320" y="90" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Water: d₁ = 4 cm, n₁ = 4/3</text>
  <rect x="190" y="108" width="260" height="58" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="1.6"/>
  <text x="320" y="142" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">Glass: d₂ = 6 cm, n₂ = 3/2</text>
  <circle cx="320" cy="166" r="6" fill="#DC2626"/>
  <text x="320" y="54" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#64748B">Observer (Air, normal view)</text>
  <text x="320" y="185" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Apparent depth = d₁/n₁ + d₂/n₂ = 3 + 4 = 7 cm</text>
</svg>


3. **[AMUEEE 2023]** A vessel of depth $2d$ is half filled with a liquid of refractive index $\mu_1$ and the upper half is occupied by a liquid of refractive index $\mu_2$. The apparent depth of the vessel, viewed perpendicularly, is:
   a) $\frac{2d}{\mu_1 \mu_2}$
   b) $\frac{d}{\mu_1 \mu_2}$
   c) $d\left[\frac{1}{\mu_1} + \frac{1}{\mu_2}\right]$
   d) $2d\left[\frac{1}{\mu_1} + \frac{1}{\mu_2}\right]$

4. **[AMUEEE 2026]** A concave mirror has a focal length of $50\text{ cm}$. An object is placed $40\text{ cm}$ from the mirror. Find the distance of the image and its nature:
   a) $200\text{ cm}$, Virtual, Upright and Magnified
   b) $200\text{ cm}$, Real, Inverted and Magnified
   c) $\frac{200}{9}\text{ cm}$, Virtual, Upright and Magnified
   d) $\frac{200}{9}\text{ cm}$, Real, Inverted and Magnified

5. **[Practice Question]** Optical fibres transmit light signals over long distances using the phenomenon of:
   a) Diffraction
   b) Polarization
   c) Total internal reflection
   d) Dispersion

6. **[Practice Question]** The critical angle for diamond ($n \approx 2.42$) in air is approximately:
   a) $42^{\circ}$
   b) $49^{\circ}$
   c) $24.4^{\circ}$
   d) $60^{\circ}$

7. **[Practice Question]** For a real object, which of the following can produce a **real** image?
   a) Plane mirror
   b) Convex mirror
   c) Concave mirror
   d) Concave lens

8. **[AMUEEE 2017]** Mirage is a phenomenon due to:
   a) Reflection of light
   b) Refraction of light
   c) Total internal reflection of light
   d) Diffraction of light

9. **[Practice Question]** A convex mirror used as a rear-view mirror has a radius of curvature of $4\text{ m}$. If a bus is located at $6\text{ m}$ from the mirror, the image position is:
   a) $+1.5\text{ m}$ behind the mirror
   b) $-1.5\text{ m}$ in front of the mirror
   c) $+3.0\text{ m}$ behind the mirror
   d) $+2.0\text{ m}$ behind the mirror

10. **[Practice Question]** When a plane mirror is rotated through an angle $\theta$ keeping the incident ray fixed, the reflected ray turns through an angle:
   a) $\theta/2$
   b) $\theta$
   c) $2\theta$
   d) $4\theta$

11. **[Practice Question]** The minimum height of a vertical plane mirror required for a person of height $H$ to see their **full-length** image is:
   a) $H$
   b) $H/2$
   c) $H/3$
   d) $2H/3$

12. **[Practice Question]** Two plane mirrors are inclined at $72^{\circ}$. If an object is placed **asymmetrically** between them, the number of images formed is:
   a) $3$
   b) $4$
   c) $5$
   d) $6$

13. **[Practice Question]** A light ray passes from a medium of refractive index $n_1 = \sqrt{3}$ into air. Its critical angle $i_c$ is:
   a) $30^{\circ}$
   b) $\sin^{-1}(1/\sqrt{3})$
   c) $45^{\circ}$
   d) $60^{\circ}$

14. **[Practice Question]** A glass slab ($n = 1.5$) of thickness $9\text{ cm}$ is placed over a printed mark. When viewed normally from above, the mark appears raised (normal shift) by:
   a) $6\text{ cm}$
   b) $3\text{ cm}$
   c) $4.5\text{ cm}$
   d) $1.5\text{ cm}$

15. **[Practice Question]** When a concave mirror is immersed in water ($n = 4/3$), its focal length:
   a) Increases by a factor of $4/3$
   b) Decreases by a factor of $3/4$
   c) Remains unchanged
   d) Becomes infinite

#### Answer Key (Topic 16.1)
1. c
2. a
3. c
4. a
5. c
6. c
7. c
8. c
9. a
10. c
11. b
12. c
13. b
14. b
15. c

#### Step-by-Step Solutions (Topic 16.1)
1. **c:** $n = \frac{360^{\circ}}{60^{\circ}} - 1 = 6 - 1 = 5$.
2. **a:** $d_{\text{app}} = \frac{4}{4/3} + \frac{6}{3/2} = 3 + 4 = 7.0\text{ cm}$.
3. **c:** Each layer has thickness $d$, so $d_{\text{app}} = \frac{d}{\mu_1} + \frac{d}{\mu_2} = d\left[\frac{1}{\mu_1} + \frac{1}{\mu_2}\right]$.
4. **a:** $u = -40\text{ cm}, f = -50\text{ cm}$. $v = \frac{(-40)(-50)}{-40 - (-50)} = \frac{2000}{+10} = +200\text{ cm}$ (behind mirror $\implies$ virtual). $m = -\frac{200}{-40} = +5$ (upright and magnified).
5. **c:** Optical fibres rely on repeated total internal reflection inside the high-index core.
6. **c:** $\sin i_c = \frac{1}{2.42} \approx 0.413 \implies i_c \approx 24.4^{\circ}$.
7. **c:** Only a concave mirror (or convex lens) can converge rays from a real object to form a real image.
8. **c:** Hot air near the ground is optically rarer than cooler air above. Rays from a tall object bend progressively away from the normal and eventually undergo **total internal reflection** when the incidence angle exceeds the critical angle.
9. **a:** $f = +R/2 = +2\text{ m}$, $u = -6\text{ m}$. $\frac{1}{v} = \frac{1}{2} - \frac{1}{-6} = \frac{4}{6} = \frac{2}{3} \implies v = +1.5\text{ m}$ (virtual, erect, behind mirror).
10. **c:** Rotating a plane mirror by $\theta$ shifts the normal by $\theta$, turning the reflected ray by $2\theta$.
11. **b:** By laws of reflection and similar triangles, a mirror of height $H/2$ placed at the proper level shows the full image regardless of distance from the mirror.
12. **c:** Here $m = \frac{360^{\circ}}{72^{\circ}} = 5$ (odd). For asymmetric placement, total images $= m = 5$ (for symmetric placement it is $m - 1 = 4$).
13. **b:** $\sin i_c = \frac{n_2}{n_1} = \frac{1}{\sqrt{3}} \implies i_c = \sin^{-1}(1/\sqrt{3}) \approx 35.3^{\circ}$.
14. **b:** Normal shift $\Delta d = t\left(1 - \frac{1}{n}\right) = 9\left(1 - \frac{2}{3}\right) = 3\text{ cm}$.
15. **c:** Mirror focal length $f = R/2$ depends solely on geometry (reflection), NOT on the surrounding medium's refractive index.

---

## Topic 16.2: Refraction at Spherical Surfaces, Lenses, Thin Lens Formula, Lens Maker's Formula, and Power

### Full Detailed Explanation

#### Everyday Intuition
A magnifying glass (convex lens) focuses sunlight onto a tiny burning dot, while the spectacles of a short-sighted person (concave lens) spread light rays slightly outward. How does a lens maker know exactly how curved to grind a piece of glass to get a specific power like $+2.0\text{ D}$? They use the **Lens Maker's Formula**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Convex Lens Ray Diagram &amp;amp; Thin Lens / Lens Maker&apos;s Formula" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u16t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u16t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u16t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u16t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u16t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Convex Lens Ray Diagram &amp;amp; Thin Lens / Lens Maker&apos;s Formula</text>
  <line x1="45" y1="122" x2="595" y2="122" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4,3"/>
  <path d="M 310 54 Q 332 122 310 190 Q 288 122 310 54 Z" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="2"/>
  <circle cx="215" cy="122" r="3" fill="#B8860B"/><text x="215" y="138" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#B8860B">F₁</text>
  <circle cx="405" cy="122" r="3" fill="#B8860B"/><text x="405" y="138" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#B8860B">F₂</text>
  <line x1="125" y1="122" x2="125" y2="74" stroke="currentColor" stroke-width="2.6" marker-end="url(#ak-u16t2)"/>
  <line x1="125" y1="74" x2="310" y2="74" stroke="#DC2626" stroke-width="1.8" marker-end="url(#ar-u16t2)"/>
  <line x1="310" y1="74" x2="500" y2="170" stroke="#DC2626" stroke-width="1.8" marker-end="url(#ar-u16t2)"/>
  <line x1="125" y1="74" x2="500" y2="170" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#ae-u16t2)"/>
  <line x1="495" y1="122" x2="495" y2="167" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ab-u16t2)"/>
  <text x="125" y="66" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">Object</text>
  <text x="495" y="185" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">Real Image</text>
  <text x="320" y="208" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">1/f = 1/v − 1/u   ·   1/f = (μ − 1)(1/R₁ − 1/R₂)   ·   P = 1/f(m) (D)</text>
</svg>

1. **Refraction at a Single Spherical Surface** (from medium $n_1$ to $n_2$, radius $R$):
$$\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}$$
2. **Lens Maker's Formula:**
   - For a thin lens of refractive index $n_2$ placed in a medium $n_1$ with radii of curvature $R_1$ and $R_2$:
$$\frac{1}{f} = \left(\frac{n_2}{n_1} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$$
   - **Equiconvex lens in air** ($R_1 = +R, R_2 = -R$): $\frac{1}{f} = (n - 1)\frac{2}{R}$.
   - **Plano-convex lens in air** ($R_1 = +R, R_2 = \infty$): $\frac{1}{f} = \frac{n - 1}{R} \implies f = \frac{R}{n - 1}$.
   - **Immersing a glass lens in water:** Since $\frac{n_{\text{glass}}}{n_{\text{water}}} < n_{\text{glass}}$, the focal length **increases** (for glass $1.5$ in water $4/3$, $f_{\text{water}} = 4 f_{\text{air}}$!).
3. **Thin Lens Formula & Magnification:**
$$\frac{1}{v} - \frac{1}{u} = \frac{1}{f}, \quad m = +\frac{v}{u} = \frac{f}{f + u}$$
4. **Power of a Lens ($P$) & Combination of Thin Lenses:**
   - $P = \frac{1}{f\text{ (in metres)}} = \frac{100}{f\text{ (in cm)}}$. SI unit: **dioptre ($\text{D}$)** ($+$ for convex, $-$ for concave).
   - **In contact:** $P = P_1 + P_2$ and $\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2}$.
   - **Separated by distance $d$:** $P = P_1 + P_2 - d P_1 P_2$ (with $d$ in **metres**).

#### Formulas, Symbols & SI Units
- Lens maker's formula: $\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$
- Thin lens formula: $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$, $m = \frac{v}{u}$
- Power of lens: $P = \frac{1}{f\text{ (m)}}$
- Lenses separated by $d$: $P = P_1 + P_2 - d P_1 P_2$
- $P$: Power of lens, SI unit is dioptre ($\text{D} = \text{m}^{-1}$).

#### Common Mistakes & Traps
- **Trap 1:** Mixing up the sign in mirror formula ($\frac{1}{v} + \frac{1}{u}$) vs. lens formula ($\frac{1}{v} - \frac{1}{u}$)!
- **Trap 2:** Forgetting to convert $f$ to **metres** when calculating power in dioptres!

#### AMUEEE Speed Shortcuts
- **Glass ($n = 1.5$) Lens Shortcuts:**
  - Equiconvex lens: $f = R$!
  - Plano-convex lens: $f = 2R$!
  *(Check: $f = \frac{30}{1.5 - 1} = 60\text{ cm} = 2R$!)*

---

### Solved Examples (Topic 16.2)

#### Example 1 (Basic Foundation)
**Question:** A convex lens of focal length $20\text{ cm}$ is placed in contact with a concave lens of focal length $40\text{ cm}$. Find the power and focal length of the combination.
**Solution:**
- Step 1: $P_1 = \frac{100}{20} = +5\text{ D}$, $P_2 = \frac{100}{-40} = -2.5\text{ D}$.
- Step 2: $P = P_1 + P_2 = +2.5\text{ D} \implies f = \frac{100}{2.5} = +40\text{ cm}$.

#### Example 2 (Application)
**Question:** An object is placed $30\text{ cm}$ in front of a convex lens of focal length $20\text{ cm}$. Find the image distance.
**Solution:**
- Step 1: $\frac{1}{v} = \frac{1}{f} + \frac{1}{u} = \frac{1}{20} + \frac{1}{-30} = \frac{3 - 2}{60} = \frac{1}{60} \implies v = +60\text{ cm}$ (real).

#### Example 3 (AMUEEE Entrance Level)
**Question:** A double convex lens of glass ($n = 1.5$) has radii of curvature $20\text{ cm}$ each. Find its focal length in air and in water ($n_w = 4/3$).
**Solution:**
- Step 1: In air, $f_{\text{air}} = R = 20\text{ cm}$.
- Step 2: In water, $f_{\text{water}} = 4 f_{\text{air}} = 80\text{ cm}$.

#### Example 4 (Application)
**Question:** A point object is placed in air at a distance of $60\text{ cm}$ from a convex spherical glass surface ($n = 1.5$) of radius of curvature $20\text{ cm}$. Find the image position.
**Solution:**
- Step 1: Use spherical refraction formula: $\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}$.
- Step 2: Here $n_1 = 1$, $n_2 = 1.5$, $u = -60\text{ cm}$, $R = +20\text{ cm}$:
$$\frac{1.5}{v} - \frac{1}{-60} = \frac{1.5 - 1}{20} = \frac{0.5}{20} = \frac{1}{40}$$
- Step 3: $\frac{1.5}{v} = \frac{1}{40} - \frac{1}{60} = \frac{3 - 2}{120} = \frac{1}{120} \implies v = +180\text{ cm}$ (real image inside glass).

#### Example 5 (AMUEEE Entrance Level)
**Question:** A convex lens of focal length $20\text{ cm}$ forms a real image on a screen placed $90\text{ cm}$ from a luminous object. Find the two possible positions of the lens from the object and the ratio of the two image sizes.
**Solution:**
- Step 1: Displacement method! $D = 90\text{ cm}$ ($> 4f = 80\text{ cm}$). Separation between the two lens positions:
$$x = \sqrt{D^{2} - 4fD} = \sqrt{8100 - 7200} = \sqrt{900} = 30\text{ cm}$$
- Step 2: Positions: $u_1 = \frac{D - x}{2} = 30\text{ cm}$ (magnified) and $u_2 = \frac{D + x}{2} = 60\text{ cm}$ (diminished).
- Step 3: Image sizes satisfy $h_1 h_2 = h_o^{2}$, with $m_1 = \frac{60}{30} = 2$ and $m_2 = \frac{30}{60} = \frac{1}{2}$, so $\frac{h_1}{h_2} = 4 : 1$.

---

### "Try These" Questions (Topic 16.2)
1. **[AMUEEE 2016]** Two lenses have $10\text{ D}$ power each and they are separated by a distance $d$. Beyond which distance does the power of the combination change from positive to negative?
   a) $5\text{ cm}$
   b) $10\text{ cm}$
   c) $20\text{ cm}$
   d) $50\text{ cm}$

2. **[AMUEEE 2024]** A plano-convex lens of radius of curvature $30\text{ cm}$ made of refractive index $1.5$ is kept in air. What is the focal length (in $\text{cm}$) of the lens?
   a) $20\text{ cm}$
   b) $40\text{ cm}$
   c) $60\text{ cm}$
   d) $80\text{ cm}$

3. **[Practice Question]** A glass convex lens ($n = 1.5$) is immersed in a liquid of refractive index $1.6$. The lens will behave as:
   a) A converging lens
   b) A diverging lens
   c) A plane glass plate
   d) A mirror

4. **[Practice Question]** If a convex lens of focal length $f$ is cut into two equal halves **perpendicular** to its principal axis (making two plano-convex lenses), the focal length of each half is:
   a) $f/2$
   b) $f$
   c) $2f$
   d) $4f$

5. **[Practice Question]** The power of a diverging lens of focal length $25\text{ cm}$ is:
   a) $+4\text{ D}$
   b) $-4\text{ D}$
   c) $+0.04\text{ D}$
   d) $-0.04\text{ D}$

6. **[Practice Question]** If an object is placed at $2f$ in front of a convex lens, the image is formed at:
   a) $f$
   b) $2f$ on the other side, same size
   c) Infinity
   d) Between $f$ and $2f$

7. **[Practice Question]** The SI unit of power of a lens is:
   a) Metre
   b) Watt
   c) Dioptre
   d) Candela

8. **[AMUEEE 2017]** The human eye has a lens which has a:
   a) Soft portion at its centre
   b) Hard surface
   c) Varying refractive index
   d) Constant refractive index

9. **[AMUEEE Pattern Practice]** A convex lens of focal length $15\text{ cm}$ produces a real image that is $3$ times magnified. The distance of the object from the lens is:
   a) $10\text{ cm}$
   b) $20\text{ cm}$
   c) $30\text{ cm}$
   d) $45\text{ cm}$

10. **[AMUEEE Pattern Practice]** Two thin convex lenses of focal lengths $f_1 = 20\text{ cm}$ and $f_2 = 30\text{ cm}$ are kept separated by a distance $d = 10\text{ cm}$. The focal length of the equivalent lens is:
   a) $10\text{ cm}$
   b) $12\text{ cm}$
   c) $15\text{ cm}$
   d) $25\text{ cm}$

11. **[Practice Question]** A biconvex lens of focal length $f$ is cut into two equal halves **along** the principal axis (horizontally into upper and lower halves). The focal length of each half is:
   a) $f/2$
   b) $f$
   c) $2f$
   d) $4f$

12. **[Practice Question]** A plano-convex lens of refractive index $1.5$ and radius of curvature $20\text{ cm}$ has its **plane** surface silvered. It behaves as a concave mirror of effective focal length:
   a) $10\text{ cm}$
   b) $20\text{ cm}$
   c) $40\text{ cm}$
   d) $5\text{ cm}$

13. **[Practice Question]** The minimum distance between a real object and its real image formed by a thin convex lens of focal length $f$ is:
   a) $f$
   b) $2f$
   c) $3f$
   d) $4f$

14. **[Practice Question]** In the displacement method for a convex lens, if the image sizes at the two sharp positions are $I_1 = 9\text{ cm}$ and $I_2 = 4\text{ cm}$, the true size of the object is:
   a) $5\text{ cm}$
   b) $6\text{ cm}$
   c) $6.5\text{ cm}$
   d) $13\text{ cm}$

15. **[Practice Question]** An air bubble trapped inside water ($n = 4/3$) behaves like a:
   a) Converging lens
   b) Diverging lens
   c) Plane mirror
   d) Glass slab

#### Answer Key (Topic 16.2)
1. c
2. c
3. b
4. c
5. b
6. b
7. c
8. c
9. b
10. c
11. b
12. b
13. d
14. b
15. b

#### Step-by-Step Solutions (Topic 16.2)
1. **c:** $P_{\text{eq}} = P_1 + P_2 - d P_1 P_2 = 10 + 10 - 100d = 20 - 100d$. It becomes negative when $20 - 100d < 0 \implies d > 0.2\text{ m} = 20\text{ cm}$.
2. **c:** $f = \frac{R}{n - 1} = \frac{30}{1.5 - 1} = 60\text{ cm}$.
3. **b:** Since $n_{\text{lens}} < n_{\text{liquid}}$, $(n_2/n_1 - 1) < 0$, so focal length becomes negative (diverging lens).
4. **c:** Each half is a plano-convex lens, whose focal length is $2f$.
5. **b:** Diverging (concave) lens has $f = -25\text{ cm} \implies P = \frac{100}{-25} = -4\text{ D}$.
6. **b:** Standard lens property: object at $2f$ gives a real, inverted, same-size image at $2f$.
7. **c:** Power of a lens is measured in dioptres ($\text{D}$).
8. **c:** The crystalline lens of the human eye is a gradient-index lens whose refractive index varies from about $1.406$ at the dense central core to about $1.386$ in the outer layers.
9. **b:** For a real inverted image, $m = -3 = \frac{v}{u} \implies v = -3u$. Using $\frac{1}{-3u} - \frac{1}{u} = \frac{1}{15} \implies -\frac{4}{3u} = \frac{1}{15} \implies u = -20\text{ cm}$.
10. **c:** $\frac{1}{F} = \frac{1}{20} + \frac{1}{30} - \frac{10}{20 \times 30} = \frac{3 + 2 - 1}{60} = \frac{4}{60} = \frac{1}{15} \implies F = 15\text{ cm}$.
11. **b:** Cutting along the principal axis keeps radii $R_1$ and $R_2$ unchanged, so focal length stays $f$ (only image brightness drops by half).
12. **b:** For a silvered lens, $\frac{1}{F} = \frac{2}{f_L} + \frac{1}{f_M}$. Here $f_L = \frac{R}{n - 1} = 40\text{ cm}$ and for the plane mirror $f_M = \infty$, so $\frac{1}{F} = \frac{2}{40} = \frac{1}{20} \implies F = 20\text{ cm}$.
13. **d:** When object and image are both at $2f$ (on opposite sides), their separation is $2f + 2f = 4f$, which is the minimum possible distance for a real image.
14. **b:** By symmetry, $O = \sqrt{I_1 I_2} = \sqrt{9 \times 4} = 6\text{ cm}$.
15. **b:** The bubble is convex in shape, but $n_{\text{air}} < n_{\text{water}}$, so $(n_2/n_1 - 1) < 0$ and it acts as a **diverging** lens.

---

## Topic 16.3: Prism, Dispersion, Scattering of Light, and Optical Instruments (Microscopes & Telescopes)

### Full Detailed Explanation

#### Everyday Intuition
Pass white sunlight through a triangular glass **Prism** and out comes a rainbow (**Dispersion**) because glass bends violet/blue light more than red light! That same wavelength difference explains why the daytime **sky is blue** (air molecules scatter short-wavelength blue light much more strongly than red light) and why the **setting sun looks red** (at sunset, sunlight travels a longer path through air, scattering away all the blue so only red reaches your eyes!).

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Prism Refraction, Dispersion (VIBGYOR) &amp;amp; Minimum Deviation (δ_m)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u16t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u16t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u16t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u16t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u16t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Prism Refraction, Dispersion (VIBGYOR) &amp;amp; Minimum Deviation (δ_m)</text>
  <polygon points="220,175 320,52 420,175" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="2.2"/>
  <text x="320" y="76" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">A</text>
  <line x1="95" y1="138" x2="262" y2="122" stroke="currentColor" stroke-width="2.4" marker-end="url(#ak-u16t3)"/>
  <text x="160" y="120" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">White Light</text>
  <line x1="262" y1="122" x2="378" y2="122" stroke="#DC2626" stroke-width="1.9"/>
  <line x1="262" y1="122" x2="386" y2="136" stroke="#2563EB" stroke-width="1.9"/>
  <line x1="378" y1="122" x2="520" y2="138" stroke="#DC2626" stroke-width="2.1" marker-end="url(#ar-u16t3)"/>
  <line x1="386" y1="136" x2="518" y2="168" stroke="#2563EB" stroke-width="2.1" marker-end="url(#ab-u16t3)"/>
  <text x="530" y="142" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">Red (least δ)</text>
  <text x="530" y="172" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">Violet (max δ)</text>
  <text x="320" y="200" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">μ = sin((A + δ_m)/2) / sin(A/2)   ·   Thin prism: δ = (μ − 1)A</text>
  <text x="320" y="216" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Rayleigh scattering I ∝ 1/λ⁴ · Telescope M = f₀/f_e</text>
</svg>

1. **Refraction & Dispersion Through a Prism (Prism Angle $A$):**
   - Angle of deviation: $\delta = i + e - A$, and $r_1 + r_2 = A$.
   - **Minimum Deviation ($\delta_m$):** Occurs when $i = e$ and $r_1 = r_2 = A/2$:
$$n = \frac{\sin\left(\frac{A + \delta_m}{2}\right)}{\sin\left(\frac{A}{2}\right)}$$
   - **Thin Prism ($A$ small):** $\delta = (n - 1)A$. Since $n_{\text{violet}} > n_{\text{red}}$, **violet/blue suffers maximum deviation** and **red suffers minimum deviation**.
2. **Scattering of Light (Rayleigh Scattering):**
   - Intensity of scattered light is inversely proportional to the **fourth power of wavelength**:
$$I_{\text{scattered}} \propto \frac{1}{\lambda^{4}}$$
   - Explains blue sky and reddish sunrise/sunset.
3. **Optical Instruments:**
   - **Simple Microscope (Magnifying Glass):**
     * Relaxed eye (image at $\infty$): $M = \frac{D}{f}$ (where $D = 25\text{ cm}$ is least distance of distinct vision).
     * Image at $D$: $M = 1 + \frac{D}{f}$.
   - **Compound Microscope:**
     * $M = m_o \times m_e \approx \frac{L}{f_o}\left(\frac{D}{f_e}\right)$ (for relaxed eye).
   - **Astronomical Telescope (Normal Adjustment — image at $\infty$):**
     * **Magnifying Power:** $M = \frac{f_o}{f_e}$ (objective has **large** $f_o$, eyepiece has **small** $f_e$).
     * **Tube Length:** $L = f_o + f_e$.
   - **Reflecting Telescope (Cassegrain):** Uses a **parabolic concave mirror** as objective to eliminate **spherical aberration** and **chromatic aberration**.

#### Formulas, Symbols & SI Units
- Prism formula: $n = \frac{\sin\left(\frac{A + \delta_m}{2}\right)}{\sin\left(\frac{A}{2}\right)}$
- Rayleigh scattering: $I \propto \frac{1}{\lambda^{4}}$
- Astronomical telescope (normal adjustment): $M = \frac{f_o}{f_e}$, $L = f_o + f_e$
- $A$: Angle of prism, SI unit is radian (or degrees).
- $\delta_m$: Angle of minimum deviation.
- $f_o, f_e$: Focal lengths of objective and eyepiece, SI unit is metre ($\text{m}$).

#### Common Mistakes & Traps
- **Trap 1:** Mixing up objective and eyepiece focal lengths in a telescope! **Correction:** In a **telescope**, the **objective** has the **LARGER** focal length ($f_o > f_e$); in a **microscope**, the objective has the smaller focal length ($f_o < f_e$).

#### AMUEEE Speed Shortcuts
- **Prism $\mu = \cot(A/2)$ Shortcut:** $\cot(A/2) = \frac{\cos(A/2)}{\sin(A/2)} = \frac{\sin(\frac{A+\delta_m}{2})}{\sin(A/2)} \implies \sin\left(\frac{\pi}{2} - \frac{A}{2}\right) = \sin\left(\frac{A + \delta_m}{2}\right) \implies \delta_m = \pi - 2A$!

---

### Solved Examples (Topic 16.3)

#### Example 1 (Basic Foundation)
**Question:** An astronomical telescope has an objective of focal length $100\text{ cm}$ and an eyepiece of focal length $5\text{ cm}$. Find its magnifying power and length in normal adjustment.
**Solution:**
- Step 1: $M = \frac{f_o}{f_e} = \frac{100}{5} = 20$.
- Step 2: $L = f_o + f_e = 100 + 5 = 105\text{ cm}$.

#### Example 2 (Application)
**Question:** A thin prism of angle $6^{\circ}$ has refractive index $1.5$. Find the angle of deviation produced by it.
**Solution:**
- Step 1: $\delta = (n - 1)A = (1.5 - 1)(6^{\circ}) = 3^{\circ}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** The angle of minimum deviation of an equilateral prism ($A = 60^{\circ}$) is $60^{\circ}$. Find the refractive index of the prism material.
**Solution:**
- Step 1: $n = \frac{\sin\left(\frac{60^{\circ} + 60^{\circ}}{2}\right)}{\sin\left(\frac{60^{\circ}}{2}\right)} = \frac{\sin 60^{\circ}}{\sin 30^{\circ}} = \frac{\sqrt{3}/2}{1/2} = \sqrt{3}$.

#### Example 4 (Application)
**Question:** A thin prism of angle $8^{\circ}$ has refractive indices $1.51$ for red light and $1.53$ for violet light. Find the angular dispersion and the dispersive power of the prism material.
**Solution:**
- Step 1: Angular dispersion: $\theta = \delta_V - \delta_R = (n_V - n_R)A = (1.53 - 1.51)(8^{\circ}) = 0.16^{\circ}$.
- Step 2: Mean refractive index: $n_y = \frac{1.51 + 1.53}{2} = 1.52$.
- Step 3: Dispersive power:
$$\omega = \frac{n_V - n_R}{n_y - 1} = \frac{0.02}{0.52} = \frac{1}{26} \approx 0.0385$$

#### Example 5 (AMUEEE Entrance Level)
**Question:** A compound microscope has an objective of focal length $f_o = 2\text{ cm}$ and an eyepiece of focal length $f_e = 5\text{ cm}$, separated by a tube length $L = 20\text{ cm}$. Calculate the magnifying power for (a) relaxed eye (image at infinity) and (b) final image at the least distance of distinct vision ($D = 25\text{ cm}$).
**Solution:**
- Step 1: Relaxed eye (normal adjustment, $L \approx v_o$):
$$M_{\infty} \approx -\frac{L}{f_o}\left(\frac{D}{f_e}\right) = -\frac{20}{2}\left(\frac{25}{5}\right) = -50$$
- Step 2: Final image at $D = 25\text{ cm}$:
$$M_D \approx -\frac{L}{f_o}\left(1 + \frac{D}{f_e}\right) = -\frac{20}{2}\left(1 + \frac{25}{5}\right) = -60$$

---

### "Try These" Questions (Topic 16.3)
1. **[AMUEEE 2016]** Spherical aberration is minimized in a reflecting telescope by using:
   a) A concave spherical mirror as objective
   b) A convex mirror as objective
   c) A parabolic mirror as objective
   d) An elliptical mirror as objective

2. **[AMUEEE 2017]** There are four lenses $L_1, L_2, L_3,$ and $L_4$ of focal lengths $2, 4, 6,$ and $8\text{ cm}$ respectively. Two of these lenses form a telescope of length $10\text{ cm}$ and magnifying power $4$. The objective and eye lenses are respectively:
   a) $L_2, L_3$
   b) $L_1, L_4$
   c) $L_3, L_2$
   d) $L_4, L_1$

3. **[AMUEEE 2018]** The angle of a prism and refractive index of the material of the prism are $A$ and $\cot\left(\frac{A}{2}\right)$ respectively. The angle of minimum deviation of the prism is:
   a) $\frac{\pi}{2} - A$
   b) $\pi - A$
   c) $\pi - \frac{A}{2}$
   d) $\pi - 2A$

4. **[AMUEEE 2021]** A glass with refractive index $\sqrt{3}$ for sodium light is to be used to construct a prism such that the angle of minimum deviation for sodium light is equal to the angle of the prism. What is the angle of the prism?
   a) $65^{\circ}$
   b) $45^{\circ}$
   c) $75^{\circ}$
   d) $60^{\circ}$

5. **[Practice Question]** The sky appears blue during the day primarily because of:
   a) Reflection of sunlight
   b) Dispersion of sunlight
   c) Scattering of shorter wavelengths by air molecules
   d) Total internal reflection

6. **[Practice Question]** A glass prism of refractive index $1.5$ and small angle $4^{\circ}$ produces a minimum deviation of:
   a) $1^{\circ}$
   b) $2^{\circ}$
   c) $4^{\circ}$
   d) $6^{\circ}$

7. **[Practice Question]** The magnifying power of a simple microscope of focal length $5\text{ cm}$ for distinct vision ($D = 25\text{ cm}$) is:
   a) $5$
   b) $6$
   c) $4$
   d) $25$

8. **[AMUEEE 2017]** Which of the following colours suffers maximum deviation in a prism?
   a) Blue
   b) Yellow
   c) Green
   d) Orange

9. **[Practice Question]** In an astronomical telescope adjusted for normal vision, the distance between the objective ($f_o = 80\text{ cm}$) and eyepiece ($f_e = 4\text{ cm}$) and its magnifying power are respectively:
   a) $76\text{ cm},\ 20$
   b) $84\text{ cm},\ 20$
   c) $84\text{ cm},\ 19$
   d) $80\text{ cm},\ 21$

10. **[Practice Question]** The dispersive power $\omega$ of the material of a thin prism depends on:
   a) Angle of the prism $A$
   b) Angle of incidence $i$
   c) Nature of the prism material only
   d) Size of the prism base

11. **[Practice Question]** Two thin prisms of angles $A_1, A_2$ and dispersive powers $\omega_1, \omega_2$ are combined for **dispersion without deviation**. The condition is:
   a) $(n_1 - 1)A_1 + (n_2 - 1)A_2 = 0$
   b) $\omega_1(n_1 - 1)A_1 + \omega_2(n_2 - 1)A_2 = 0$
   c) $A_1 = A_2$
   d) $\omega_1 = \omega_2$

12. **[Practice Question]** A rainbow is formed in the sky after rain due to the combined action of:
   a) Interference and diffraction
   b) Dispersion, refraction, and internal reflection in water droplets
   c) Polarization and scattering
   d) Total internal reflection alone

13. **[Practice Question]** By Rayleigh's law, the ratio of intensities of scattered light for wavelengths $\lambda_1 = 400\text{ nm}$ (violet) and $\lambda_2 = 800\text{ nm}$ (near-IR) is:
   a) $2 : 1$
   b) $4 : 1$
   c) $8 : 1$
   d) $16 : 1$

14. **[Practice Question]** To correct **myopia** (near-sightedness), a person must wear spectacles fitted with:
   a) Convex lenses
   b) Concave lenses
   c) Cylindrical lenses
   d) Prism glasses

15. **[Practice Question]** For an equilateral prism ($A = 60^{\circ}$), at minimum deviation the angle of refraction $r_1$ at the first face is:
   a) $15^{\circ}$
   b) $30^{\circ}$
   c) $45^{\circ}$
   d) $60^{\circ}$

#### Answer Key (Topic 16.3)
1. c
2. d
3. d
4. d
5. c
6. b
7. b
8. a
9. b
10. c
11. a
12. b
13. d
14. b
15. b

#### Step-by-Step Solutions (Topic 16.3)
1. **c:** A parabolic mirror focuses all parallel rays to a single point, eliminating spherical aberration.
2. **d:** $f_o + f_e = 10\text{ cm}$ and $\frac{f_o}{f_e} = 4 \implies f_o = 8\text{ cm}$ ($L_4$) and $f_e = 2\text{ cm}$ ($L_1$).
3. **d:** $\cot(A/2) = \frac{\cos(A/2)}{\sin(A/2)} = \frac{\sin(\frac{A+\delta_m}{2})}{\sin(A/2)} \implies \frac{\pi}{2} - \frac{A}{2} = \frac{A + \delta_m}{2} \implies \delta_m = \pi - 2A$.
4. **d:** $\sqrt{3} = \frac{\sin(A)}{\sin(A/2)} = 2\cos(A/2) \implies \cos(A/2) = \frac{\sqrt{3}}{2} \implies \frac{A}{2} = 30^{\circ} \implies A = 60^{\circ}$.
5. **c:** By Rayleigh's law ($I \propto 1/\lambda^{4}$), blue light scatters much more strongly than red.
6. **b:** For a thin prism, $\delta = (n - 1)A = (1.5 - 1)(4^{\circ}) = 2^{\circ}$.
7. **b:** $M = 1 + \frac{D}{f} = 1 + \frac{25}{5} = 6$.
8. **a:** Deviation through a prism increases with refractive index ($\delta = (n - 1)A$ for a thin prism). Among the given colours, blue has the shortest wavelength and highest refractive index, so it suffers maximum deviation.
9. **b:** In normal adjustment, $L = f_o + f_e = 80 + 4 = 84\text{ cm}$, and $M = \frac{f_o}{f_e} = \frac{80}{4} = 20$.
10. **c:** $\omega = \frac{n_V - n_R}{n_y - 1}$ depends purely on the optical material, not on the prism angle $A$ or geometry.
11. **a:** Zero net mean deviation requires $\delta_1 + \delta_2 = (n_1 - 1)A_1 + (n_2 - 1)A_2 = 0$ (opposite base orientations).
12. **b:** Sunlight refracts and disperses on entering a raindrop, undergoes internal reflection at the back wall, and refracts again on exiting.
13. **d:** $I \propto \lambda^{-4} \implies \frac{I_1}{I_2} = \left(\frac{800}{400}\right)^{4} = 2^{4} = 16 : 1$.
14. **b:** In myopia, distant rays focus in front of the retina; a diverging (concave) lens shifts the image back onto the retina.
15. **b:** At minimum deviation, $r_1 = r_2 = \frac{A}{2} = \frac{60^{\circ}}{2} = 30^{\circ}$.

---

## Topic 16.4: Wave Optics—Huygens' Principle, Interference, and Young's Double Slit Experiment (YDSE)

### Full Detailed Explanation

#### Everyday Intuition
In 1801, Thomas Young shone light through two tiny pinholes onto a screen and saw alternating **bright and dark stripes (fringes)**! That proved light is a **Wave**: where two wave crests meet, they reinforce each other into a bright fringe (**Constructive Interference**); where a crest meets a trough, they cancel each other into darkness (**Destructive Interference**)!

#### Step-by-Step Concept Mechanism
1. **Wavefront & Huygens' Principle:**
   - **Wavefront:** Locus of all points vibrating in the **same phase** (Spherical for a point source, Cylindrical for a line source, Plane for a distant source). Rays are always **perpendicular** to wavefronts.
   - **Huygens' Principle:** Every point on a wavefront acts as a source of secondary wavelets; the forward envelope of these wavelets gives the new wavefront. (Proves $\angle i = \angle r$ and Snell's law $n_1\sin i = n_2\sin r$.)
2. **Coherent Sources & Interference Intensity:**
   - **Coherent sources:** Emit waves of the **same frequency** and a **constant phase difference** (necessary for sustained interference).
   - **Resultant Intensity:**
$$I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$$
   - For two **identical** sources ($I_1 = I_2 = I_0$):
$$I = 4 I_0 \cos^{2}\left(\frac{\phi}{2}\right) = I_{\max}\cos^{2}\left(\frac{\phi}{2}\right)$$
   - **Max/Min Intensity Ratio:**
$$\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_1} + \sqrt{I_2}}{\sqrt{I_1} - \sqrt{I_2}}\right)^{2} = \left(\frac{a_1 + a_2}{a_1 - a_2}\right)^{2}$$
3. **Young's Double Slit Experiment (YDSE):**
   - Slit separation $= d$, screen distance $= D$ ($D \gg d$), wavelength $= \lambda$.
   - **Path difference:** $\Delta x = d\sin\theta \approx \frac{y d}{D}$.
   - **Bright Fringes (Maxima):** $\Delta x = n\lambda \implies y_n = \frac{n\lambda D}{d}$ ($n = 0, 1, 2, \dots$).
   - **Dark Fringes (Minima):** $\Delta x = \left(n - \frac{1}{2}\right)\lambda \implies y_n = \frac{(2n - 1)\lambda D}{2d}$ ($n = 1, 2, 3, \dots$).
   - **Fringe Width ($\beta$):** Equal for both bright and dark fringes!
$$\beta = \frac{\lambda D}{d}$$

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="155" fill="#ffffff"/>
  <!-- Slit Barrier -->
  <line x1="70" y1="20" x2="70" y2="55" stroke="#0f172a" stroke-width="4"/>
  <line x1="70" y1="63" x2="70" y2="97" stroke="#0f172a" stroke-width="4"/>
  <line x1="70" y1="105" x2="70" y2="140" stroke="#0f172a" stroke-width="4"/>
  <!-- Screen -->
  <line x1="290" y1="20" x2="290" y2="140" stroke="#0f172a" stroke-width="3"/>
  <!-- Rays to Point P -->
  <line x1="70" y1="59" x2="290" y2="45" stroke="#2563eb" stroke-width="1.5"/>
  <line x1="70" y1="101" x2="290" y2="45" stroke="#dc2626" stroke-width="1.5"/>
  <!-- Central Axis -->
  <line x1="70" y1="80" x2="290" y2="80" stroke="#94a3b8" stroke-dasharray="4"/>
  <circle cx="290" cy="45" r="3.5" fill="#16a34a"/>
  <text x="52" y="63" font-family="sans-serif" font-size="11" fill="#0f172a">S1</text>
  <text x="52" y="105" font-family="sans-serif" font-size="11" fill="#0f172a">S2</text>
  <text x="300" y="49" font-family="sans-serif" font-size="11" fill="#16a34a">P</text>
  <text x="180" y="135" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">D</text>
  <text x="180" y="152" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">Fringe Width beta = lambda D / d</text>
</svg>

#### Formulas, Symbols & SI Units
- Fringe width: $\beta = \frac{\lambda D}{d}$
- Equal-slit intensity: $I = I_{\max}\cos^{2}\left(\frac{\phi}{2}\right)$
- Max/Min ratio: $\frac{I_{\max}}{I_{\min}} = \left(\frac{a_1 + a_2}{a_1 - a_2}\right)^{2}$
- $\beta$: Fringe width, SI unit is metre ($\text{m}$).
- $\phi$: Phase difference ($\phi = \frac{2\pi}{\lambda}\Delta x$), SI unit is radian ($\text{rad}$).

#### Common Mistakes & Traps
- **Trap 1:** Using $n\lambda D/d$ for the $n^{\text{th}}$ **dark** fringe! **Correction:** For the $n^{\text{th}}$ dark fringe, use $\frac{(2n - 1)\lambda D}{2d}$ (so 3rd minimum is at $2.5\beta$, NOT $3\beta$!).
- **Trap 2:** Forgetting that **slit width $w$ is proportional to Intensity $I$**, so amplitude $a \propto \sqrt{w}$! If slit widths are in ratio $1 : 25$, amplitudes are in ratio $1 : 5$!

#### AMUEEE Speed Shortcuts
- **YDSE in Water:** Immersing the whole YDSE setup in a liquid of refractive index $n$ reduces wavelength to $\lambda/n$, so fringe width shrinks to $\beta' = \beta / n$.

---

### Solved Examples (Topic 16.4)

#### Example 1 (Basic Foundation)
**Question:** In YDSE, $d = 1\text{ mm}$, $D = 1\text{ m}$, and $\lambda = 600\text{ nm}$. Find the fringe width.
**Solution:**
- Step 1: $\beta = \frac{\lambda D}{d} = \frac{600 \times 10^{-9} \times 1}{10^{-3}} = 6 \times 10^{-4}\text{ m} = 0.6\text{ mm}$.

#### Example 2 (Application)
**Question:** Two coherent sources have intensities in the ratio $9 : 1$. Find the ratio of maximum to minimum intensity in the interference pattern.
**Solution:**
- Step 1: Amplitude ratio $\frac{a_1}{a_2} = \sqrt{\frac{9}{1}} = \frac{3}{1}$.
- Step 2: $\frac{I_{\max}}{I_{\min}} = \left(\frac{3 + 1}{3 - 1}\right)^{2} = \left(\frac{4}{2}\right)^{2} = 4 : 1$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** In YDSE, the path difference at a point on the screen is $\lambda/4$. What is the ratio of intensity at this point to the central maximum intensity?
**Solution:**
- Step 1: Phase difference $\phi = \frac{2\pi}{\lambda}\left(\frac{\lambda}{4}\right) = \frac{\pi}{2}$.
- Step 2: $\frac{I}{I_{\max}} = \cos^{2}\left(\frac{\phi}{2}\right) = \cos^{2}\left(\frac{\pi}{4}\right) = \frac{1}{2} = 0.5$.

#### Example 4 (Application)
**Question:** In Young's double-slit experiment with slit separation $d = 0.5\text{ mm}$ and screen distance $D = 1.5\text{ m}$, the distance between the central bright fringe and the $4^{\text{th}}$ bright fringe is $7.2\text{ mm}$. Find the wavelength of light used.
**Solution:**
- Step 1: Position of $n^{\text{th}}$ bright fringe: $y_n = \frac{n\lambda D}{d}$.
- Step 2: Rearranging for $\lambda$:
$$\lambda = \frac{y_4 d}{4D} = \frac{(7.2 \times 10^{-3})(0.5 \times 10^{-3})}{4 \times 1.5} = \frac{3.6 \times 10^{-6}}{6} = 6.0 \times 10^{-7}\text{ m} = 600\text{ nm}$$

#### Example 5 (AMUEEE Entrance Level)
**Question:** In YDSE, a thin transparent mica sheet of thickness $t = 12\ \mu\text{m}$ and refractive index $n = 1.5$ is introduced in front of one slit. If light of wavelength $\lambda = 6000\text{ \AA}$ is used, by how many fringes does the central bright fringe shift?
**Solution:**
- Step 1: Extra optical path length introduced: $\Delta x = (n - 1)t = (1.5 - 1)(12 \times 10^{-6}) = 6 \times 10^{-6}\text{ m}$.
- Step 2: Number of fringes shifted:
$$N = \frac{\Delta x}{\lambda} = \frac{6 \times 10^{-6}}{6 \times 10^{-7}} = 10\text{ fringes}$$
- Step 3: The entire pattern shifts by $10$ fringes towards the side of the slit covered by the mica sheet.

---

### "Try These" Questions (Topic 16.4)
1. **[AMUEEE 2018]** In Young's double slit experiment using monochromatic light of wavelength $\lambda$, the intensity of light at a point on the screen where path difference is $\lambda$ is $k$ units. The intensity of light at a point where path difference is $\lambda/3$ is:
   a) $k/2$
   b) $k/3$
   c) $k/4$
   d) $2k/3$

2. **[AMUEEE 2019]** In a Young's double slit experiment, the slit separation is $1\text{ mm}$ and the screen is $1\text{ m}$ from the slits. For a monochromatic light of wavelength $500\text{ nm}$, the distance of the 3rd minimum from the central maximum is:
   a) $0.50\text{ mm}$
   b) $1.25\text{ mm}$
   c) $1.50\text{ mm}$
   d) $1.75\text{ mm}$

3. **[AMUEEE 2024]** In a Young's double slit experiment, the path difference at a certain point on the screen between two interfering waves is $\frac{1}{8}\text{th}$ of the wavelength. The ratio of the intensity at this point to that at the centre of a bright fringe is close to:
   a) $0.74$
   b) $0.85$
   c) $0.94$
   d) $0.80$

4. **[AMUEEE 2024]** In an interference experiment, the ratio of amplitudes of coherent waves is $\frac{a_1}{a_2} = \frac{1}{3}$. The ratio of maximum and minimum intensities of fringes will be:
   a) $2$
   b) $18$
   c) $4$
   d) $9$

5. **[Practice Question]** The shape of the wavefront emerging from a point source of light at a finite distance is:
   a) Plane
   b) Cylindrical
   c) Spherical
   d) Elliptical

6. **[Practice Question]** If the entire YDSE apparatus is immersed in water ($n = 4/3$), the fringe width will:
   a) Increase by $4/3$ times
   b) Decrease to $3/4$ times
   c) Remain unchanged
   d) Become zero

7. **[Practice Question]** Sustained interference pattern requires two sources that are:
   a) Very bright
   b) Coherent
   c) Of different frequencies
   d) Very far apart

8. **[AMUEEE 2022]** Two slits in Young's double-slit experiment have widths in the ratio $1 : 25$. The ratio of intensity at the maxima and minima in the interference pattern $\frac{I_{\max}}{I_{\min}}$ is:
   a) $\frac{5}{1}$
   b) $\frac{25}{16}$
   c) $\frac{9}{4}$
   d) $\frac{121}{49}$

9. **[Practice Question]** Two waves of the same frequency have amplitudes $a_1$ and $a_2$ and meet with phase difference $\phi$. The resultant intensity is minimum when $\phi$ equals:
   a) $2n\pi$
   b) $(2n + 1)\pi$
   c) $n\pi/2$
   d) $(4n + 1)\pi/2$

10. **[Practice Question]** In YDSE with two identical slits, the intensity at a bright fringe is $I_{\max}$. If **one** of the slits is closed, the uniform intensity on the screen becomes:
   a) $I_{\max}$
   b) $I_{\max}/2$
   c) $I_{\max}/4$
   d) Zero

11. **[Practice Question]** In Young's double-slit experiment using white light, the central fringe at $y = 0$ is:
   a) Violet
   b) Red
   c) White
   d) Dark

12. **[Practice Question]** What is the shape of the wavefront emerging from a long thin linear slit illuminated by light?
   a) Plane
   b) Spherical
   c) Cylindrical
   d) Elliptical

13. **[Practice Question]** If the distance between the two slits is $d = 2\lambda$ in YDSE, the maximum total number of bright interference maxima observed on an infinitely wide screen is:
   a) $3$
   b) $4$
   c) $5$
   d) Infinite

14. **[Practice Question]** Two independent sodium lamps placed side by side cannot produce a sustained interference pattern because:
   a) They emit different wavelengths
   b) They are not coherent (their phase difference varies randomly)
   c) Their intensities are too low
   d) Light waves cannot interfere

15. **[Practice Question]** In YDSE, if the separation between slits is doubled and the wavelength is also doubled (keeping $D$ fixed), the fringe width $\beta$:
   a) Becomes double
   b) Becomes half
   c) Becomes four times
   d) Remains unchanged

#### Answer Key (Topic 16.4)
1. c
2. b
3. b
4. c
5. c
6. b
7. b
8. c
9. b
10. c
11. c
12. c
13. a
14. b
15. d

#### Step-by-Step Solutions (Topic 16.4)
1. **c:** At $\Delta x = \lambda$, $\phi = 2\pi \implies I = I_{\max} = k$. At $\Delta x = \lambda/3$, $\phi = \frac{2\pi}{3} \implies I = k\cos^{2}\left(\frac{\pi}{3}\right) = k\left(\frac{1}{2}\right)^{2} = \frac{k}{4}$.
2. **b:** $\beta = \frac{500 \times 10^{-9} \times 1}{10^{-3}} = 0.5\text{ mm}$. 3rd minimum is at $2.5\beta = 2.5 \times 0.5 = 1.25\text{ mm}$.
3. **b:** $\Delta x = \lambda/8 \implies \phi = \frac{2\pi}{8} = \frac{\pi}{4}$. $\frac{I}{I_{\max}} = \cos^{2}\left(\frac{\pi}{8}\right) = \frac{1 + \cos 45^{\circ}}{2} = \frac{1 + 0.707}{2} \approx 0.85$.
4. **c:** $\frac{I_{\max}}{I_{\min}} = \left(\frac{3 + 1}{3 - 1}\right)^{2} = 4$.
5. **c:** A point source radiates equally in all 3D directions, forming **spherical** wavefronts.
6. **b:** $\beta' = \beta / n = \frac{3}{4}\beta$.
7. **b:** Coherent sources maintain a constant phase difference, keeping the fringe pattern stationary.
8. **c:** Intensity is proportional to slit width: $\frac{I_1}{I_2} = \frac{w_1}{w_2} = \frac{1}{25} \implies \frac{a_1}{a_2} = \frac{1}{5}$. Thus $\frac{I_{\max}}{I_{\min}} = \left(\frac{a_2 + a_1}{a_2 - a_1}\right)^{2} = \left(\frac{5 + 1}{5 - 1}\right)^{2} = \left(\frac{6}{4}\right)^{2} = \frac{9}{4}$.
9. **b:** $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$ is minimum when $\cos\phi = -1$, i.e., $\phi = (2n + 1)\pi$ (odd multiples of $\pi$).
10. **c:** With both slits open, $I_{\max} = 4I_0$ (where $I_0$ is single-slit intensity). Closing one slit leaves $I_0 = I_{\max}/4$.
11. **c:** At $y = 0$, path difference is zero for **all** wavelengths simultaneously, so all colours interfere constructively to produce a white central fringe.
12. **c:** A linear source emits wavefronts equidistant from a line axis, forming coaxial **cylindrical** wavefronts.
13. **a:** Maxima occur for $d\sin\theta = n\lambda \implies |n| = |2\sin\theta| < 2$ (strictly at $\theta < 90^{\circ}$), giving $n = -1, 0, +1$, i.e., **3** maxima.
14. **b:** Independent sources emit wave trains with rapidly and randomly changing relative phase, washing out any sustained fringe pattern.
15. **d:** $\beta = \frac{\lambda D}{d}$. Doubling both $\lambda$ and $d$ cancels out, leaving $\beta$ unchanged.

---

## Topic 16.5: Single-Slit Diffraction, Resolving Power, and Polarization (Brewster's & Malus's Laws)

### Full Detailed Explanation

#### Everyday Intuition
When light passes through a very tiny narrow slit, it bends slightly around the edges and spreads out (**Diffraction**). And have you ever worn polarized sunglasses on a bright sunny highway? They cut out the blinding glare reflecting off the road! Why? Because light is a **transverse wave** vibrating in all directions—**Polarization** filters out all vibrations except those in one single plane!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Single-Slit Diffraction Pattern &amp;amp; Brewster&apos;s Law (tan i_p = μ)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u16t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u16t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u16t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u16t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u16t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Single-Slit Diffraction Pattern &amp;amp; Brewster&apos;s Law (tan i_p = μ)</text>
  <!-- Diffraction intensity -->
  <line x1="55" y1="176" x2="325" y2="176" stroke="currentColor" stroke-width="1.5" marker-end="url(#ak-u16t5)"/>
  <path d="M 65 174 Q 88 164 102 174 Q 124 148 140 174 Q 190 36 240 174 Q 256 148 278 174 Q 292 164 315 174" fill="#2563EB" fill-opacity="0.15" stroke="#2563EB" stroke-width="2.4"/>
  <text x="190" y="196" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">Central Max Width = 2λD/a</text>
  <text x="190" y="212" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Minima: a sinθ = nλ (n = ±1, ±2...)</text>
  <line x1="348" y1="45" x2="348" y2="210" stroke="#64748B" stroke-dasharray="4,4"/>
  <!-- Brewster angle -->
  <line x1="370" y1="126" x2="605" y2="126" stroke="#2563EB" stroke-width="2"/>
  <line x1="486" y1="54" x2="486" y2="190" stroke="#64748B" stroke-dasharray="4,3"/>
  <line x1="395" y1="68" x2="486" y2="126" stroke="currentColor" stroke-width="2.2" marker-end="url(#ak-u16t5)"/>
  <line x1="486" y1="126" x2="577" y2="68" stroke="#DC2626" stroke-width="2.2" marker-end="url(#ar-u16t5)"/>
  <line x1="486" y1="126" x2="532" y2="188" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ae-u16t5)"/>
  <text x="546" y="114" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">90°</text>
  <text x="488" y="206" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">μ = tan i_p · Malus: I = I₀ cos²θ</text>
</svg>

1. **Single-Slit Diffraction (Slit width $a$):**
   - **Minima (Dark fringes):** $a\sin\theta = n\lambda$ ($n = 1, 2, 3, \dots$).
     * At the **first minimum** ($n = 1$), the path difference between the two edges of the slit is $\lambda$, so the **phase difference is $2\pi$**!
   - **Width of Central Maximum:**
     * Angular width: $2\theta = \frac{2\lambda}{a}$.
     * Linear width (on screen at distance $D$): $W = \frac{2\lambda D}{a}$ (**twice** as wide as any secondary maximum!).
2. **Resolving Power (Rayleigh's Criterion):**
   - **Astronomical Telescope** (objective diameter $D$):
     * Limit of resolution (angular resolution): $d\theta = \frac{1.22\lambda}{D}$.
     * Resolving Power $= \frac{1}{d\theta} = \frac{D}{1.22\lambda} \propto \frac{1}{\lambda}$.
   - **Microscope:** Resolving Power $= \frac{2 n \sin\theta}{\lambda} \propto \frac{1}{\lambda}$.
3. **Polarization of Light:**
   - **Proves that light is a TRANSVERSE wave** (longitudinal waves like sound CANNOT be polarized!).
   - **Unpolarised light ($I_0$) passing through 1st Polaroid:** Intensity ALWAYS becomes **half** ($I_1 = \frac{I_0}{2}$).
   - **Malus's Law:** When plane-polarised light of intensity $I_1$ passes through an analyser at angle $\theta$:
$$I = I_1 \cos^{2}\theta$$
   - **Brewster's Law (Polarization by Reflection):**
     * When unpolarised light hits a transparent surface (refractive index $n$) at the **polarising / Brewster angle ($\theta_p$)**, the reflected light is **100% plane-polarised**, and the reflected & refracted rays are **perpendicular** ($\theta_p + r = 90^{\circ}$):
$$n = \tan\theta_p$$

#### Formulas, Symbols & SI Units
- Single slit 1st minimum: $a\sin\theta = \lambda$; Central max width: $W = \frac{2\lambda D}{a}$
- Telescope angular resolution: $d\theta = \frac{1.22\lambda}{D}$
- Malus's law: $I = I_1 \cos^{2}\theta$
- Brewster's law: $n = \tan\theta_p$
- $a$: Slit width, SI unit is metre ($\text{m}$).
- $D$: Telescope objective diameter (or screen distance), SI unit is metre ($\text{m}$).

#### Common Mistakes & Traps
- **Trap 1:** Using $a\sin\theta = n\lambda$ for **bright** fringes in single-slit diffraction! **Correction:** In single-slit diffraction, $a\sin\theta = n\lambda$ gives **DARK fringes (minima)**—the exact opposite of YDSE!
- **Trap 2:** Forgetting the initial $\frac{1}{2}$ factor when **unpolarised** light passes through the first polaroid!

#### AMUEEE Speed Shortcuts
- **Three Polaroids (First & Third Crossed, Middle at $45^{\circ}$):** Unpolarised $I_0 \xrightarrow{P_1} \frac{I_0}{2} \xrightarrow{P_3\ (45^{\circ})} \frac{I_0}{2}\cos^{2}45^{\circ} = \frac{I_0}{4} \xrightarrow{P_2\ (45^{\circ})} \frac{I_0}{4}\cos^{2}45^{\circ} = \mathbf{\frac{I_0}{8}}$! *(Appeared in AMUEEE 2018 & 2022!)*
- **Brewster Angle & Critical Angle Relation:** Since $n = \tan\theta_p$ and $n = \frac{1}{\sin\theta_c} = \csc\theta_c$, we immediately get:
$$\tan\theta_p = \csc\theta_c \implies \theta_p = \tan^{-1}(\csc\theta_c)$$

---

### Solved Examples (Topic 16.5)

#### Example 1 (Basic Foundation)
**Question:** Find the Brewster angle for glass of refractive index $\sqrt{3}$.
**Solution:**
- Step 1: $\tan\theta_p = \sqrt{3} \implies \theta_p = 60^{\circ}$.

#### Example 2 (Application)
**Question:** Unpolarised light of intensity $I_0$ passes through two polaroids whose axes are inclined at $60^{\circ}$ to each other. Find the transmitted intensity.
**Solution:**
- Step 1: After 1st polaroid: $I_1 = \frac{I_0}{2}$.
- Step 2: After 2nd polaroid: $I_2 = I_1\cos^{2}60^{\circ} = \frac{I_0}{2}\left(\frac{1}{4}\right) = \frac{I_0}{8}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A single slit of width $0.5\text{ mm}$ is illuminated by light of wavelength $500\text{ nm}$. Find the width of the central maximum on a screen $1\text{ m}$ away.
**Solution:**
- Step 1: $W = \frac{2\lambda D}{a} = \frac{2 \times 500 \times 10^{-9} \times 1}{0.5 \times 10^{-3}} = 2 \times 10^{-3}\text{ m} = 2\text{ mm}$.

#### Example 4 (Application)
**Question:** Unpolarised light of intensity $I_0$ passes through two polaroids whose transmission axes make an angle of $30^{\circ}$ with each other. Find the intensity of the light emerging from the second polaroid.
**Solution:**
- Step 1: After passing through the first polaroid, unpolarised light becomes plane-polarised with intensity $I_1 = \frac{I_0}{2}$.
- Step 2: By Malus's law, intensity emerging from the second polaroid:
$$I_2 = I_1\cos^{2}30^{\circ} = \frac{I_0}{2}\left(\frac{\sqrt{3}}{2}\right)^{2} = \frac{3I_0}{8}$$

#### Example 5 (AMUEEE Entrance Level)
**Question:** A single slit of width $0.2\text{ mm}$ is illuminated by light of wavelength $500\text{ nm}$. Find (a) the linear width of the central maximum on a screen $1.2\text{ m}$ away, and (b) the angular position of the **first secondary maximum**.
**Solution:**
- Step 1: Linear width of central maximum:
$$W = \frac{2\lambda D}{a} = \frac{2(500 \times 10^{-9})(1.2)}{0.2 \times 10^{-3}} = 6.0 \times 10^{-3}\text{ m} = 6.0\text{ mm}$$
- Step 2: Secondary maxima occur approximately at $\sin\theta \approx \left(n + \frac{1}{2}\right)\frac{\lambda}{a}$. For $n = 1$:
$$\theta_1 \approx \frac{3\lambda}{2a} = \frac{3(500 \times 10^{-9})}{2(0.2 \times 10^{-3})} = 3.75 \times 10^{-3}\text{ rad}$$

---

### "Try These" Questions (Topic 16.5)
1. **[AMUEEE 2015]** If the wavelengths of light used in an optical instrument are $\lambda_1 = 4000\text{ \AA}$ and $\lambda_2 = 5000\text{ \AA}$, then the ratio of their respective resolving powers (corresponding to $\lambda_1$ to $\lambda_2$) is:
   a) $16 : 25$
   b) $9 : 1$
   c) $4 : 5$
   d) $5 : 4$

2. **[AMUEEE 2018 / 2022]** Two polaroids $P_1$ and $P_2$ are placed with their axes perpendicular to each other. Unpolarised light of intensity $I_0$ is incident on $P_1$. A third polaroid $P_3$ is kept in between $P_1$ and $P_2$ such that its axis makes an angle of $45^{\circ}$ with that of $P_1$. The intensity of transmitted light through $P_2$ is:
   a) $\frac{I_0}{4}$
   b) $\frac{I_0}{8}$
   c) $\frac{I_0}{16}$
   d) $\frac{I_0}{2}$

3. **[AMUEEE 2020]** A beam of light ($\lambda = 600\text{ nm}$) from a distant source falls on a single slit $1\text{ mm}$ wide and the resulting diffraction pattern is observed on a screen $2\text{ m}$ away. The distance between the first dark fringes on either side of the central bright fringe is:
   a) $1.2\text{ cm}$
   b) $1.2\text{ mm}$
   c) $2.4\text{ cm}$
   d) $2.4\text{ mm}$

4. **[AMUEEE 2025]** The relation between the polarising angle ($\theta_p$) and the critical angle ($\theta_c$) is:
   a) $\theta_p = \cot^{-1}(\sin\theta_c)$
   b) $\theta_p = \cot^{-1}(\csc\theta_c)$
   c) $\theta_p = \tan^{-1}(\csc\theta_c)$
   d) $\theta_p = \tan^{-1}(\sin\theta_c)$

5. **[Practice Question]** Which phenomenon proves that light waves are transverse in nature?
   a) Interference
   b) Diffraction
   c) Polarization
   d) Refraction

6. **[Practice Question]** At the first minimum of a single-slit diffraction pattern, the phase difference between the rays coming from the two edges of the slit is:
   a) $\pi/2$
   b) $\pi$
   c) $2\pi$
   d) $0$

7. **[Practice Question]** According to Rayleigh's criterion, the angular limit of resolution of a circular aperture of diameter $D$ at wavelength $\lambda$ is:
   a) $\frac{\lambda}{D}$
   b) $\frac{1.22\lambda}{D}$
   c) $\frac{D}{1.22\lambda}$
   d) $\frac{2\lambda}{D}$

8. **[AMUEEE 2017]** Light travels in a straight line because:
   a) It is not absorbed by atmosphere
   b) Its velocity is very high
   c) Diffraction effect is negligible
   d) None of the above

9. **[Practice Question]** At the polarising (Brewster) angle $\theta_p$, the angle between the **reflected** ray and the **refracted** ray is:
   a) $0^{\circ}$
   b) $45^{\circ}$
   c) $90^{\circ}$
   d) $180^{\circ}$

10. **[Practice Question]** The Fresnel distance $Z_F$ (distance up to which ray optics holds good for beam of aperture $a$ and wavelength $\lambda$) is given by:
   a) $\frac{a}{\lambda}$
   b) $\frac{a^{2}}{\lambda}$
   c) $\frac{\lambda}{a^{2}}$
   d) $\frac{2\lambda}{a}$

11. **[Practice Question]** If the width of a single slit in a diffraction experiment is **halved**, the central maximum becomes:
   a) Half as wide and twice as bright
   b) Twice as wide and less bright
   c) Four times as wide
   d) Unchanged in width

12. **[Practice Question]** The resolving power of a **microscope** is given by (where $n$ is refractive index of medium and $\theta$ is half-angle of cone of light):
   a) $\frac{2n\sin\theta}{\lambda}$
   b) $\frac{\lambda}{2n\sin\theta}$
   c) $\frac{D}{1.22\lambda}$
   d) $\frac{1.22\lambda}{D}$

13. **[Practice Question]** A polaroid sheet is used in sunglasses primarily to:
   a) Increase light intensity
   b) Reduce glare by blocking horizontally polarised reflected light
   c) Produce dispersion of sunlight
   d) Magnify distant objects

14. **[Practice Question]** When a beam of unpolarised light passes through a single ideal polaroid, its intensity becomes:
   a) Unchanged ($I_0$)
   b) Half ($I_0/2$)
   c) One-fourth ($I_0/4$)
   d) Zero

15. **[Practice Question]** In a single-slit diffraction pattern, the intensities of the central maximum, first secondary maximum, and second secondary maximum are approximately in the ratio:
   a) $1 : 1 : 1$
   b) $1 : \frac{1}{22} : \frac{1}{62}$
   c) $1 : \frac{1}{4} : \frac{1}{9}$
   d) $1 : \frac{1}{2} : \frac{1}{4}$

#### Answer Key (Topic 16.5)
1. d
2. b
3. d
4. c
5. c
6. c
7. b
8. c
9. c
10. b
11. b
12. a
13. b
14. b
15. b

#### Step-by-Step Solutions (Topic 16.5)
1. **d:** Resolving power $\propto \frac{1}{\lambda} \implies \frac{\text{RP}_1}{\text{RP}_2} = \frac{\lambda_2}{\lambda_1} = \frac{5000}{4000} = 5 : 4$.
2. **b:** $I = \frac{I_0}{2}\cos^{2}45^{\circ}\cos^{2}45^{\circ} = \frac{I_0}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{I_0}{8}$.
3. **d:** Distance between first dark fringes on either side $=$ width of central max $= \frac{2\lambda D}{a} = \frac{2 \times 600 \times 10^{-9} \times 2}{10^{-3}} = 2.4 \times 10^{-3}\text{ m} = 2.4\text{ mm}$.
4. **c:** $\tan\theta_p = n = \frac{1}{\sin\theta_c} = \csc\theta_c \implies \theta_p = \tan^{-1}(\csc\theta_c)$.
5. **c:** Only transverse waves can be polarized.
6. **c:** Path difference $= \lambda \implies$ phase difference $= 2\pi$.
7. **b:** By Rayleigh's criterion for a circular aperture (Airy disc), $\Delta\theta = \frac{1.22\lambda}{D}$.
8. **c:** Because visible light has an extremely tiny wavelength ($\sim 10^{-7}\text{ m}$) compared to everyday obstacles and apertures, diffraction bending is negligible, so light appears to travel in straight lines.
9. **c:** At Brewster's angle, $\theta_p + r = 90^{\circ}$, so the reflected and refracted rays are mutually perpendicular.
10. **b:** Equating diffraction spread $\frac{\lambda Z_F}{a} = a$ gives the Fresnel distance $Z_F = \frac{a^{2}}{\lambda}$.
11. **b:** Central maximum width $W = \frac{2\lambda D}{a} \propto \frac{1}{a}$. Halving $a$ doubles the width while spreading less energy over a larger area (lower peak intensity).
12. **a:** Limit of resolution of a microscope is $d_{\min} = \frac{\lambda}{2n\sin\theta}$, so resolving power $\text{RP} = \frac{1}{d_{\min}} = \frac{2n\sin\theta}{\lambda}$.
13. **b:** Light reflected off horizontal roads or water is largely horizontally polarised; vertically aligned polaroids in sunglasses block this glare.
14. **b:** Averaging $\cos^{2}\theta$ over all random polarisation angles gives $\langle\cos^{2}\theta\rangle = \frac{1}{2}$, so transmitted intensity is $I_0/2$.
15. **b:** Using $I(\beta) = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}$ at $\beta = 0, \frac{3\pi}{2}, \frac{5\pi}{2}$ gives $1 : \frac{4}{9\pi^{2}} : \frac{4}{25\pi^{2}} \approx 1 : \frac{1}{22} : \frac{1}{62}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** Refractive index of glass is $1.520$ for red light and $1.525$ for blue light. Let $D_1$ and $D_2$ be angles of minimum deviation for red and blue light respectively in a prism of this glass. Then:
   a) $D_1 > D_2$
   b) $D_1 < D_2$
   c) $D_1 = D_2$
   d) Depends on angle of prism

2. **[AMUEEE 2017]** The bending of a beam of light around corners of obstacles is called:
   a) Reflection
   b) Refraction
   c) Diffraction
   d) Interference

3. **[AMUEEE 2018]** Assume that light of wavelength $6000\text{ \AA}$ is coming from a star. What is the limit of resolution of a telescope whose objective has a diameter of $100\text{ inch}$? ($1\text{ inch} = 2.54\text{ cm}$)
   a) $3.66 \times 10^{-7}\text{ rad}$
   b) $1.44 \times 10^{-7}\text{ rad}$
   c) $2.9 \times 10^{-7}\text{ rad}$
   d) $5.8 \times 10^{-7}\text{ rad}$

4. **[AMUEEE 2019]** A setting sun appears to be at an altitude higher than it really is. This is because of:
   a) Absorption of light
   b) Reflection of light
   c) Refraction of light
   d) Dispersion of light

5. **[AMUEEE 2020]** In Young's double slit experiment, one of the slits is wider than the other, so that the amplitude of light from one slit is double that from the other slit. If $I_m$ be the maximum intensity, the resultant intensity $I$ when they interfere at phase difference $\phi$ is:
   a) $\frac{I_m}{9}(4 + 5\cos\phi)$
   b) $\frac{I_m}{3}\left(1 + 2\cos^{2}\frac{\phi}{2}\right)$
   c) $\frac{I_m}{5}\left(1 + 4\cos^{2}\frac{\phi}{2}\right)$
   d) $\frac{I_m}{9}\left(1 + 8\cos^{2}\frac{\phi}{2}\right)$

6. **[AMUEEE 2020]** Two polaroids are crossed. If now one of them is rotated through an angle of $30^{\circ}$ and unpolarised light of intensity $I_0$ is incident on the first polaroid, then the intensity of transmitted light will be:
   a) $\frac{I_0}{4}$
   b) $\frac{3I_0}{4}$
   c) $\frac{3I_0}{8}$
   d) $\frac{I_0}{8}$

7. **[AMUEEE 2020]** A glass prism ABC (refractive index $1.5$) is immersed in water (refractive index $4/3$). A ray of light is incident normally on face AB. If it is totally reflected at face AC (angle $\angle BAC = \theta$ such that incidence angle on AC is $\theta$), then:
   a) $\sin\theta \ge \frac{8}{9}$
   b) $\sin\theta \ge \frac{2}{3}$
   c) $\sin\theta > \frac{\sqrt{3}}{2}$
   d) $\frac{2}{3} < \sin\theta < \frac{8}{9}$

<svg viewBox="0 0 640 195" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2020: Glass Prism (n=1.5) Immersed in Water (n=4/3)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u16q7" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u16q7" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u16q7" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u16q7" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u16q7" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="187" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2020: Glass Prism (n=1.5) Immersed in Water (n=4/3)</text>
  <rect x="110" y="46" width="420" height="132" rx="8" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-dasharray="4,3"/>
  <polygon points="240,164 240,68 415,164" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2.2"/>
  <line x1="150" y1="118" x2="328" y2="118" stroke="#DC2626" stroke-width="2.2" marker-end="url(#ar-u16q7)"/>
  <line x1="328" y1="118" x2="328" y2="164" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="232" y="72" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="currentColor">A</text>
  <text x="232" y="170" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="currentColor">B</text>
  <text x="424" y="170" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">C</text>
  <text x="256" y="96" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">θ</text>
  <text x="455" y="78" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">sin θ &gt; n_w / n_g = 8/9</text>
</svg>


8. **[AMUEEE 2020]** A beam of light consisting of red, green, and blue colours is incident normally on the vertical face of a right-angled isosceles prism ($45^{\circ}\text{-}45^{\circ}\text{-}90^{\circ}$). The refractive indices for red, green, and blue are $1.39, 1.44,$ and $1.47$ respectively. The prism will:
   a) Separate part of the red colour from the green and blue colours
   b) Separate part of the blue colour from the red and green colours
   c) Separate all three colours from one another
   d) Not separate any colour

<svg viewBox="0 0 640 200" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2020: RGB Beam on 45°-45°-90° Prism (i = 45°)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u16q8" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u16q8" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u16q8" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u16q8" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u16q8" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="192" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2020: RGB Beam on 45°-45°-90° Prism (i = 45°)</text>
  <polygon points="240,168 240,58 380,168" fill="#2563EB" fill-opacity="0.10" stroke="currentColor" stroke-width="2"/>
  <line x1="125" y1="118" x2="316" y2="118" stroke="#0F9D58" stroke-width="2.6" marker-end="url(#ae-u16q8)"/>
  <line x1="316" y1="118" x2="460" y2="108" stroke="#DC2626" stroke-width="2.2" marker-end="url(#ar-u16q8)"/>
  <line x1="316" y1="118" x2="316" y2="168" stroke="#0F9D58" stroke-width="2" marker-end="url(#ae-u16q8)"/>
  <line x1="316" y1="118" x2="306" y2="168" stroke="#2563EB" stroke-width="2"/>
  <text x="172" y="108" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">R+G+B</text>
  <text x="485" y="112" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">Red passes (n=1.39 &lt; √2)</text>
  <text x="320" y="188" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">G (1.44) &amp; B (1.47) &gt; √2 (1.414) → TIR</text>
</svg>


9. **[AMUEEE 2020]** A light ray falls on the top horizontal face of a square glass slab at an angle of incidence $45^{\circ}$. The minimum refractive index of the glass for total internal reflection to occur at the vertical face is:
   a) $\frac{\sqrt{2} + 1}{2}$
   b) $\sqrt{\frac{5}{2}}$
   c) $\frac{3}{2}$
   d) $\sqrt{\frac{3}{2}}$

10. **[AMUEEE 2021]** When sunlight is incident on a water surface at a glancing angle of $37^{\circ}$, the reflected light is found to be completely plane-polarised. The refractive index of water and angle of refraction are ($\tan 53^{\circ} \approx 1.327$):
    a) $1.327, 27^{\circ}$
    b) $1.327, 37^{\circ}$
    c) $3.217, 73^{\circ}$
    d) $3.217, 27^{\circ}$

11. **[AMUEEE 2021]** White light is used to illuminate two slits in a Young's double slit experiment. The separation between the slits is $b$ and the screen is at a distance $d$ ($d \gg b$) from the slits. At a point on the screen directly in front of one of the slits, certain wavelengths are missing. Some of these missing wavelengths are:
    a) $\frac{b^{2}}{4d}, \frac{4b^{2}}{d}$
    b) $\frac{b^{2}}{2d}, \frac{b^{2}}{6d}$
    c) $\frac{b^{2}}{d}, \frac{b^{2}}{3d}$
    d) $\frac{3b^{2}}{d}, \frac{2b^{2}}{d}$

12. **[AMUEEE 2024]** In a Young's double slit experiment, the slits are placed $0.320\text{ mm}$ apart. Light of wavelength $\lambda = 500\text{ nm}$ is incident on the slits. The total number of bright fringes that are observed in the angular range $-30^{\circ} \le \theta \le 30^{\circ}$ is:
    a) $840$
    b) $320$
    c) $321$
    d) $641$

13. **[AMUEEE 2024]** If $10\%$ of intensity of polarised light is passed from an analyser, then the angle by which the analyser should be rotated such that transmitted intensity becomes zero is:
    a) $60^{\circ}$
    b) $18.4^{\circ}$
    c) $45^{\circ}$
    d) $71.5^{\circ}$

14. **[AMUEEE 2025]** A single slit of width $0.01\text{ mm}$ is illuminated by radiation of wavelength $1\text{ nm}$. The angular width and nature of the central maximum will be:
    a) $0.0115^{\circ}$, invisible to the naked eye
    b) $0.0002^{\circ}$, invisible to the naked eye
    c) $0.0115^{\circ}$, visible to the naked eye
    d) $0.0002^{\circ}$, visible to the naked eye

15. **[AMUEEE 2026]** The apparent flattening of the Sun at sunset and sunrise is due to:
    a) Refraction
    b) Diffraction
    c) Total internal reflection
    d) Interference

16. **[Practice Question]** The focal length of a plane mirror is:
    a) Zero
    b) Infinity
    c) $25\text{ cm}$
    d) $-1\text{ m}$

17. **[Practice Question]** If the focal length of a convex lens is $20\text{ cm}$, its power is:
    a) $+5\text{ D}$
    b) $-5\text{ D}$
    c) $+0.05\text{ D}$
    d) $+20\text{ D}$

18. **[Practice Question]** A ray of light passes from air into glass ($n = 1.5$). The ratio of its speed in air to its speed in glass is:
    a) $2 : 3$
    b) $3 : 2$
    c) $1 : 1$
    d) $9 : 4$

19. **[Practice Question]** In YDSE, if the distance between the slits $d$ is halved and the distance to the screen $D$ is doubled, the fringe width $\beta$ becomes:
    a) Unchanged
    b) Double
    c) Four times
    d) Half

20. **[Practice Question]** The resolving power of a telescope can be increased by:
    a) Decreasing the diameter of the objective
    b) Increasing the diameter of the objective
    c) Increasing the wavelength of light
    d) Decreasing the focal length of the eyepiece

21. **[Practice Question]** Two lenses of powers $+4\text{ D}$ and $-2\text{ D}$ are kept in contact. The focal length of the combination is:
    a) $+50\text{ cm}$
    b) $-50\text{ cm}$
    c) $+25\text{ cm}$
    d) $+100\text{ cm}$

22. **[Practice Question]** When light is reflected from a denser medium, it undergoes a phase change of:
    a) $0$
    b) $\pi/2$
    c) $\pi$
    d) $2\pi$

23. **[Practice Question]** Which of the following mirrors is used as a rear-view mirror in vehicles?
    a) Plane mirror
    b) Concave mirror
    c) Convex mirror
    d) Parabolic mirror

24. **[Practice Question]** In a compound microscope, the final image formed is:
    a) Real and erect
    b) Real and inverted
    c) Virtual and inverted
    d) Virtual and erect

25. **[Practice Question]** If the critical angle for a medium is $30^{\circ}$, its refractive index is:
    a) $1.5$
    b) $2.0$
    c) $\sqrt{2}$
    d) $0.5$

26. **[AMUEEE 2019]** In the given figure, what is the angle of prism?
    a) $A$
    b) $B$
    c) $C$
    d) $D$

<svg viewBox="0 0 460 190" width="100%" style="max-width:480px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2019 Q17: Prism ABC with rays meeting at D and apex C" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="452" height="182" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="230" y="25" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2019: Identify the Angle of Prism</text>
  <!-- Prism ABC -->
  <polygon points="150,158 310,158 230,52" fill="#2563EB" fill-opacity="0.10" stroke="currentColor" stroke-width="2.2"/>
  <!-- Extended refracted / incident rays crossing at D -->
  <line x1="138" y1="126" x2="275" y2="72" stroke="#DC2626" stroke-width="1.8"/>
  <line x1="322" y1="126" x2="185" y2="72" stroke="#DC2626" stroke-width="1.8"/>
  <line x1="186" y1="107" x2="274" y2="107" stroke="#0F9D58" stroke-width="1.8" stroke-dasharray="4,3"/>
  <!-- Labels -->
  <text x="140" y="168" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="end" fill="currentColor">A</text>
  <text x="320" y="168" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="currentColor">B</text>
  <text x="230" y="44" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#2563EB">C</text>
  <circle cx="230" cy="90" r="2.8" fill="#DC2626"/>
  <text x="230" y="81" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">D</text>
  <text x="230" y="177" font-family="system-ui,sans-serif" font-size="10.5" fill="#64748B" text-anchor="middle">Two refracting faces AC and BC meet at apex C</text>
</svg>

27. **[AMUEEE 2021]** A parallel beam of light of diameter $1.8\text{ cm}$ contains two wavelengths $4999.75\text{ \AA}$ and $5000.25\text{ \AA}$. The light is incident perpendicularly on a large diffraction grating with $5000\text{ lines per centimetre}$. What will be the angular separation (in radians) of the two wavelengths at order $n = 2$?
    a) $\frac{1}{\sqrt{2}} \times 10^{-4}\text{ radian}$
    b) $\frac{1}{2} \times 10^{-4}\text{ radian}$
    c) $\frac{1}{\sqrt{3}} \times 10^{-4}\text{ radian}$
    d) $\frac{1}{\sqrt{3}} \times 10^{-2}\text{ radian}$

28. **[AMUEEE 2022]** A parallel beam of monochromatic light of wavelength $5000\text{ \AA}$ is incident normally on a single narrow slit of width $0.001\text{ mm}$. The light is focused by a convex lens on a screen placed in the focal plane. The first minimum will be formed for the angle of diffraction equal to:
    a) $0^{\circ}$
    b) $15^{\circ}$
    c) $30^{\circ}$
    d) $50^{\circ}$

29. **[AMUEEE 2022]** The angular resolution of a $10\text{ cm}$ diameter telescope at a wavelength of $5000\text{ \AA}$ is:
    a) $6.1 \times 10^{-2}$
    b) $6.1 \times 10^{-3}$
    c) $6.1 \times 10^{-4}$
    d) $6.1 \times 10^{-5}$

30. **[AMUEEE Pattern Practice]** Two wavelengths $\lambda_1 = 600\text{ nm}$ and $\lambda_2 = 450\text{ nm}$ are used simultaneously in a Young's double-slit experiment with $d = 1\text{ mm}$ and $D = 1\text{ m}$. The minimum distance from the central bright fringe where bright fringes of both wavelengths coincide is:
    a) $0.9\text{ mm}$
    b) $1.8\text{ mm}$
    c) $2.7\text{ mm}$
    d) $3.6\text{ mm}$

31. **[Practice Question]** An object is placed $10\text{ cm}$ in front of a convex lens of focal length $15\text{ cm}$. The image formed is:
    a) Real, inverted, and at $30\text{ cm}$
    b) Virtual, erect, and at $30\text{ cm}$ on the same side
    c) Virtual, diminished, and at $6\text{ cm}$
    d) Real and at infinity

32. **[Practice Question]** Which defect of vision is caused by unequal curvature of the cornea in horizontal and vertical planes?
    a) Myopia
    b) Hypermetropia
    c) Astigmatism
    d) Presbyopia

33. **[Practice Question]** Total internal reflection can occur only when light travels from:
    a) Rarer to denser medium with $i < i_c$
    b) Rarer to denser medium with $i > i_c$
    c) Denser to rarer medium with $i > i_c$
    d) Denser to rarer medium with $i < i_c$

34. **[Practice Question]** In vacuum, red light and violet light travel with:
    a) Red faster than violet
    b) Violet faster than red
    c) Identical speed $c$
    d) Speed proportional to frequency

35. **[Practice Question]** A glass convex lens has power $+5\text{ D}$ in air ($n = 1.5$). Its focal length in **water** ($n_w = 4/3$) is:
    a) $20\text{ cm}$
    b) $40\text{ cm}$
    c) $80\text{ cm}$
    d) $5\text{ cm}$

36. **[Practice Question]** A ray of light passes through an equilateral glass prism ($A = 60^{\circ}$) such that the angle of incidence equals the angle of emergence ($i = e = 45^{\circ}$). The angle of deviation $\delta$ is:
    a) $30^{\circ}$
    b) $45^{\circ}$
    c) $60^{\circ}$
    d) $15^{\circ}$

37. **[Practice Question]** A concave mirror forms a real image of the same size as the object. The object distance equals:
    a) $f/2$
    b) $f$
    c) $2f$
    d) $4f$

38. **[Practice Question]** In YDSE, the fringe width is $\beta$. If the monochromatic yellow light ($\lambda = 600\text{ nm}$) is replaced by blue light ($\lambda = 450\text{ nm}$), the new fringe width becomes:
    a) $\frac{4}{3}\beta$
    b) $\frac{3}{4}\beta$
    c) $\frac{1}{2}\beta$
    d) $2\beta$

39. **[Practice Question]** A telescope has magnifying power $10$ and tube length $55\text{ cm}$ in normal adjustment. The focal lengths of the objective and eyepiece are:
    a) $50\text{ cm}$ and $5\text{ cm}$
    b) $45\text{ cm}$ and $10\text{ cm}$
    c) $55\text{ cm}$ and $5.5\text{ cm}$
    d) $40\text{ cm}$ and $15\text{ cm}$

40. **[Practice Question]** The sparkling of diamonds is primarily due to:
    a) Diffraction
    b) Polarization
    c) Total internal reflection (small critical angle $\approx 24.4^{\circ}$)
    d) Interference

---

### Answer Key (Unit-End Practice Set)
1. b
2. c
3. c
4. c
5. d
6. d
7. a
8. a
9. d
10. b
11. c
12. d
13. b
14. a
15. a
16. b
17. a
18. b
19. c
20. b
21. a
22. c
23. c
24. c
25. b
26. c
27. c
28. c
29. c
30. b
31. b
32. c
33. c
34. c
35. c
36. a
37. c
38. b
39. a
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **b:** Higher refractive index means greater deviation. Since $n_{\text{blue}} > n_{\text{red}}$, $D_2 > D_1$, i.e., $D_1 < D_2$.
2. **c:** Bending of light around corners of obstacles is the definition of **diffraction**.
3. **c:** $D = 100\text{ inch} = 2.54\text{ m}$. $d\theta = \frac{1.22\lambda}{D} = \frac{1.22 \times 6 \times 10^{-7}}{2.54} \approx 2.88 \times 10^{-7} \approx 2.9 \times 10^{-7}\text{ rad}$.
4. **c:** Atmospheric refraction bends sunlight downward as it enters denser lower layers, making the Sun appear higher.
5. **d:** $a_1 = 2a_2 \implies I_1 = 4I', I_2 = I'$, so $I_m = (\sqrt{4I'} + \sqrt{I'})^{2} = 9I'$. Resultant $I = 4I' + I' + 4I'\cos\phi = I'(5 + 4\cos\phi) = \frac{I_m}{9}[5 + 4(2\cos^{2}\frac{\phi}{2} - 1)] = \frac{I_m}{9}\left(1 + 8\cos^{2}\frac{\phi}{2}\right)$.
6. **d:** Initially angle $= 90^{\circ}$. Rotating by $30^{\circ}$ makes angle $= 60^{\circ}$. Transmitted intensity $= \frac{I_0}{2}\cos^{2}60^{\circ} = \frac{I_0}{2}\left(\frac{1}{4}\right) = \frac{I_0}{8}$.
7. **a:** For TIR at AC, $\sin\theta \ge \frac{n_{\text{water}}}{n_{\text{glass}}} = \frac{4/3}{3/2} = \frac{8}{9}$.
8. **a:** Angle of incidence on hypotenuse is $45^{\circ}$. TIR occurs if $n > \frac{1}{\sin 45^{\circ}} = \sqrt{2} \approx 1.414$. Red ($1.39 < 1.414$) is transmitted, while green ($1.44$) and blue ($1.47$) are totally reflected—separating red from green and blue!
9. **d:** At top face, $\sin 45^{\circ} = n\sin r$. At vertical face, incidence angle is $(90^{\circ} - r)$; for TIR, $\sin(90^{\circ} - r) = \cos r \ge \frac{1}{n}$. Squaring and adding $\sin^{2}r + \cos^{2}r = 1 \implies \frac{1}{2n^{2}} + \frac{1}{n^{2}} = 1 \implies n^{2} = \frac{3}{2} \implies n = \sqrt{\frac{3}{2}}$.
10. **b:** Glancing angle $= 37^{\circ} \implies$ angle of incidence $\theta_p = 90^{\circ} - 37^{\circ} = 53^{\circ}$. By Brewster's law, $n = \tan 53^{\circ} \approx 1.327$, and angle of refraction $r = 90^{\circ} - \theta_p = 37^{\circ}$.
11. **c:** Directly in front of one slit ($y = b/2$), path difference $\Delta x = \frac{y b}{d} = \frac{b^{2}}{2d}$. For missing wavelengths (minima), $\Delta x = (2n - 1)\frac{\lambda}{2} \implies \frac{b^{2}}{2d} = (2n - 1)\frac{\lambda}{2} \implies \lambda = \frac{b^{2}}{(2n - 1)d} = \frac{b^{2}}{d}, \frac{b^{2}}{3d}, \dots$
12. **d:** $n_{\max} = \frac{d\sin 30^{\circ}}{\lambda} = \frac{0.320 \times 10^{-3} \times 0.5}{500 \times 10^{-9}} = 320$. Total bright fringes $= 2(320) + 1 = 641$.
13. **b:** $\cos^{2}\theta = 0.10 \implies \cos\theta = \frac{1}{\sqrt{10}} \implies \theta \approx 71.6^{\circ}$. To reach zero intensity ($90^{\circ}$), rotate by $90^{\circ} - 71.6^{\circ} = 18.4^{\circ}$.
14. **a:** Angular width $= \frac{2\lambda}{a} = \frac{2 \times 10^{-9}}{10^{-5}} = 2 \times 10^{-4}\text{ rad} = 2 \times 10^{-4} \times \frac{180^{\circ}}{\pi} \approx 0.0115^{\circ}$. Since $\lambda = 1\text{ nm}$ is in the X-ray region, it is **invisible** to the naked eye.
15. **a:** Atmospheric refraction bends rays from the lower edge of the Sun more than the upper edge, making it appear flattened.
16. **b:** A plane mirror has infinite radius of curvature, so $f = \infty$.
17. **a:** $P = \frac{100}{20} = +5\text{ D}$.
18. **b:** $\frac{v_{\text{air}}}{v_{\text{glass}}} = n = 1.5 = 3 : 2$.
19. **c:** $\beta = \frac{\lambda D}{d}$. Doubling $D$ and halving $d$ makes $\beta$ **4 times** larger.
20. **b:** $\text{RP} = \frac{D}{1.22\lambda} \propto D$, so increasing objective diameter increases resolving power.
21. **a:** $P = 4 - 2 = +2\text{ D} \implies f = \frac{100}{2} = +50\text{ cm}$.
22. **c:** Reflection from a denser medium introduces a phase shift of $\pi$ radians ($180^{\circ}$).
23. **c:** Convex mirrors give an upright, diminished image with a wide field of view.
24. **c:** A compound microscope forms a virtual, magnified, and inverted final image.
25. **b:** $n = \frac{1}{\sin 30^{\circ}} = \frac{1}{0.5} = 2.0$.
26. **c:** The angle of a prism is the angle between its two refracting plane surfaces ($AC$ and $BC$), which is the apex angle **$C$**.
27. **c:** Grating spacing $d = \frac{1}{5000\text{ cm}^{-1}} = 2 \times 10^{-6}\text{ m}$. Mean $\lambda = 5000\text{ \AA} = 5 \times 10^{-7}\text{ m}$ and $\Delta\lambda = 0.50\text{ \AA} = 5 \times 10^{-11}\text{ m}$. At $n = 2$, $\sin\theta = \frac{n\lambda}{d} = \frac{2(5 \times 10^{-7})}{2 \times 10^{-6}} = \frac{1}{2} \implies \cos\theta = \frac{\sqrt{3}}{2}$. Differentiating $d\sin\theta = n\lambda$ gives $\Delta\theta = \frac{n\Delta\lambda}{d\cos\theta} = \frac{2(5 \times 10^{-11})}{(2 \times 10^{-6})(\sqrt{3}/2)} = \frac{1}{\sqrt{3}} \times 10^{-4}\text{ rad}$.
28. **c:** For the first minimum in single-slit diffraction, $a\sin\theta = \lambda \implies \sin\theta = \frac{5000 \times 10^{-10}}{10^{-6}} = 0.5 \implies \theta = 30^{\circ}$.
29. **c:** From Rayleigh's criterion, $\Delta\theta = \frac{1.22\lambda}{D} = \frac{1.22 \times 5 \times 10^{-7}}{0.10} = 6.1 \times 10^{-6}\text{ rad}$. Note: the original AMUEEE 2022 printed paper contains an exponent misprint in its options and officially keys **(c) $6.1 \times 10^{-4}$**; the exact SI result is $6.1 \times 10^{-6}\text{ rad}$.
30. **b:** Coincidence occurs when $n_1 \lambda_1 = n_2 \lambda_2 \implies \frac{n_1}{n_2} = \frac{450}{600} = \frac{3}{4}$. Thus $n_1 = 3$ (and $n_2 = 4$). Minimum distance $y = \frac{n_1 \lambda_1 D}{d} = \frac{3 \times 600 \times 10^{-9} \times 1}{10^{-3}} = 1.8 \times 10^{-3}\text{ m} = 1.8\text{ mm}$.
31. **b:** $u = -10\text{ cm}, f = +15\text{ cm}$. $\frac{1}{v} = \frac{1}{15} + \frac{1}{-10} = -\frac{1}{30} \implies v = -30\text{ cm}$ (virtual, erect, magnified $3\times$, on the same side).
32. **c:** Astigmatism results from non-spherical (toric) curvature of the cornea or lens and is corrected with **cylindrical lenses**.
33. **c:** Both conditions are essential for TIR: travelling denser $\to$ rarer AND angle of incidence exceeding the critical angle ($i > i_c$).
34. **c:** Vacuum is non-dispersive: all wavelengths of light travel at the exact same speed $c$.
35. **c:** $f_{\text{air}} = \frac{100}{5} = 20\text{ cm}$. Using the water immersion shortcut for glass ($n = 1.5$): $f_{\text{water}} = 4 f_{\text{air}} = 80\text{ cm}$.
36. **a:** $\delta = i + e - A = 45^{\circ} + 45^{\circ} - 60^{\circ} = 30^{\circ}$.
37. **c:** Placing an object at the centre of curvature ($u = -R = -2f$) gives a real, inverted, same-size image at $v = -2f$.
38. **b:** $\beta \propto \lambda \implies \beta' = \frac{450}{600}\beta = \frac{3}{4}\beta$.
39. **a:** $f_o + f_e = 55$ and $f_o = 10 f_e \implies 11 f_e = 55 \implies f_e = 5\text{ cm}$ and $f_o = 50\text{ cm}$.
40. **c:** Diamond's high refractive index ($n \approx 2.42$) gives a tiny critical angle ($24.4^{\circ}$), trapping rays via multiple total internal reflections before exit.
