# Unit 16: Optics (Sequence 16 of 20 — Official Unit 16)

> **Prerequisite Note:** This unit builds on vector angles, wave phase notation from oscillations and waves (Unit 10), and the electromagnetic spectrum and wave speed $v = c/n$ from electromagnetic waves (Unit 15). Every sign convention, ray rule, and interference equation is developed cleanly from Class 10 fundamentals up to JEE Main level with zero skipped steps.

## Complete List of JEE Main Topics in Unit 16

- **Topic 16.1:** Reflection at Plane & Spherical Mirrors, Sign Convention, Mirror Formula, Magnification & Parallax
- **Topic 16.2:** Refraction, Snell's Law, Apparent Depth, Total Internal Reflection, Spherical Surfaces & Prisms
- **Topic 16.3:** Thin Lenses, Lens Maker's Formula, Immersion, Combinations, Power & Optical Instruments (Microscope & Telescope)
- **Topic 16.4:** Wavefronts, Huygens' Principle, Coherence & Young's Double Slit Experiment (YDSE)
- **Topic 16.5:** Single-Slit Diffraction & Polarisation (Plane-Polarised Light, Brewster's Law & Malus's Law)

*(Syllabus Scope Note: Strictly aligned to the official JEE Main 2027 Physics syllabus. Resolving power of microscopes and telescopes is excluded per the trimmed JEE Main syllabus.)*

---

## Topic 16.1: Reflection at Plane & Spherical Mirrors, Mirror Formula, Magnification & Parallax

### Full Detailed Explanation

#### Everyday Intuition

Every morning when you check a bathroom mirror, your face appears upright and the same size as far *behind* the glass as you stand *in front*. Curve that shiny mirror inward like the inside of a metal spoon (**concave mirror**) and it acts like a magnifier up close (shaving/makeup mirror) or flips distant scenes upside down onto a wall (projector/solar cooker). Curve it outward like the back of the spoon (**convex mirror**) and it squeezes an entire wide road into one tiny upright view (car side-view mirror).

The beauty of spherical mirrors is that **one single mirror equation** and **one consistent sign rule** handle every single case—real, virtual, upright, inverted, enlarged, or diminished—without guesswork!

#### Step-by-Step Concept Mechanism

1. **Laws of Reflection & Plane Mirror Rules:**
   - Angle of incidence equals angle of reflection ($\angle i = \angle r$), with incident ray, reflected ray, and normal lying in one plane.
   - Rotating a plane mirror by angle $\theta$ (with incident ray fixed) rotates the reflected ray by **$2\theta$**.
   - Plane mirror image is always virtual, erect, laterally inverted, same size, and at equal perpendicular distance behind the mirror ($v = -u$).
   - If an object approaches a stationary plane mirror at speed $v_o$, the image approaches at $v_o$ (relative speed $2v_o$).

2. **New Cartesian Sign Convention (Apply Religiously!):**
   - Take the **pole $P$** of the mirror as origin $(0, 0)$ and the principal axis as the $x$-axis.
   - Take the **direction of incident light** (usually left $\to$ right) as **positive ($+$)**; opposite to incident light is **negative ($-$)**.
   - Heights above the principal axis are **$+$**; heights below are **$-$**.
   - Therefore, for a real object placed on the left:
     - Object distance: $u < 0$ (negative).
     - **Concave mirror:** $f < 0$, $R < 0$.
     - **Convex mirror:** $f > 0$, $R > 0$.
     - Focal length vs radius of curvature (paraxial rays): $f = \frac{R}{2}$.

3. **Mirror Formula & Transverse Magnification:**
   - Spherical mirror formula:
     $$\frac{1}{v} + \frac{1}{u} = \frac{1}{f} \implies v = \frac{uf}{u - f}$$
   - Transverse (lateral) magnification:
     $$m = \frac{h_i}{h_o} = -\frac{v}{u} = \frac{f}{f - u} = \frac{f - v}{f}$$
   - Sign of $m$:
     - $m < 0 \implies$ **real and inverted** image (in front of mirror, $v < 0$).
     - $m > 0 \implies$ **virtual and erect** image (behind mirror, $v > 0$).
     - $|m| > 1 \implies$ magnified; $|m| < 1 \implies$ diminished.
   - **Mirror independence from medium:** Reflection does NOT bend light across a boundary, so dipping a spherical mirror in water or any liquid of index $\mu$ **never changes its focal length $f$**!

4. **Image Velocity & Longitudinal Magnification:**
   - Differentiate $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$ with respect to time $t$:
     $$-\frac{1}{v^2}\frac{dv}{dt} - \frac{1}{u^2}\frac{du}{dt} = 0 \implies v_i = -\left(\frac{v}{u}\right)^2 v_o = -m^2 v_o$$
     (For motion along the principal axis relative to the mirror; negative sign means the image always moves opposite to the object.)
   - Small axial object length: $dv = -m^2 du$ (longitudinal magnification $m_L = -m^2$).

5. **Parallax Method (Lab Determination of Concave Mirror $f$):**
   - To align a physical search pin with the image pin ("no parallax"), the mirror must form a **real image** in front of the mirror.
   - A concave mirror forms a real image whenever the object pin is placed **at any point beyond the focus $F$** ($|u| > |f|$).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr161r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr161b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Concave Mirror Ray Diagram &amp; Cartesian Sign Convention</text>
  <!-- Principal axis -->
  <line x1="50" y1="130" x2="590" y2="130" stroke="currentColor" stroke-width="1.5"/>
  <!-- Incident light direction badge -->
  <line x1="70" y1="45" x2="150" y2="45" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr161b)"/>
  <text x="160" y="49" font-size="10.5" font-weight="bold" fill="#0F9D58">+ve (incident light)</text>
  <!-- Concave mirror arc -->
  <path d="M 480 48 Q 525 130, 480 212" fill="none" stroke="#B8860B" stroke-width="4"/>
  <!-- Hatching behind mirror -->
  <line x1="490" y1="65" x2="500" y2="57" stroke="#64748B" stroke-width="1.3"/>
  <line x1="500" y1="95" x2="512" y2="88" stroke="#64748B" stroke-width="1.3"/>
  <line x1="504" y1="130" x2="516" y2="124" stroke="#64748B" stroke-width="1.3"/>
  <line x1="500" y1="165" x2="512" y2="159" stroke="#64748B" stroke-width="1.3"/>
  <line x1="490" y1="195" x2="500" y2="189" stroke="#64748B" stroke-width="1.3"/>
  <!-- Key points P, F, C -->
  <circle cx="503" cy="130" r="3" fill="currentColor"/>
  <text x="515" y="146" font-size="11" font-weight="bold" fill="currentColor">P (0)</text>
  <circle cx="385" cy="130" r="3" fill="#B8860B"/>
  <text x="385" y="148" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">F (f&lt;0)</text>
  <circle cx="267" cy="130" r="3" fill="#B8860B"/>
  <text x="267" y="148" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">C (R=2f)</text>
  <!-- Object beyond C -->
  <line x1="175" y1="130" x2="175" y2="75" stroke="#DC2626" stroke-width="3" marker-end="url(#arr161r)"/>
  <text x="175" y="66" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">Object (u&lt;0)</text>
  <!-- Ray 1: parallel to axis -> reflects through F -->
  <line x1="175" y1="75" x2="493" y2="75" stroke="#DC2626" stroke-width="1.6" marker-end="url(#arr161r)"/>
  <line x1="493" y1="75" x2="295" y2="172" stroke="#2563EB" stroke-width="1.6" marker-end="url(#arr161b)"/>
  <!-- Ray 2: through F -> reflects parallel -->
  <line x1="175" y1="75" x2="495" y2="158" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="495" y1="158" x2="280" y2="158" stroke="#2563EB" stroke-width="1.6" marker-end="url(#arr161b)"/>
  <!-- Real inverted image between C and F -->
  <line x1="322" y1="130" x2="322" y2="158" stroke="#0F9D58" stroke-width="3" marker-end="url(#arr161b)"/>
  <text x="322" y="177" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Image (m &lt; 0)</text>
  <text x="320" y="218" text-anchor="middle" font-size="10.5" fill="#64748B">1/v + 1/u = 1/f   |   m = -v/u = f/(f - u)   |   f is independent of surrounding medium</text>
</svg>

#### Formulas, Symbols & Conditions

- **Mirror formula:** $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$, with $f = \frac{R}{2}$ (concave: $f < 0$; convex: $f > 0$).
- **Magnification:** $m = -\frac{v}{u} = \frac{f}{f - u} = \frac{f - v}{f}$.
- **Image speed (axial):** $v_i = -m^2 v_o$ (relative to mirror).
- **Newton's mirror formula (distances $x_o, x_i$ measured from focus $F$):** $x_o x_i = f^2$.
- **Distance between object and image:** $|v - u|$ (remember signs! When both are in front of a concave mirror, $u, v < 0$, so separation is $| |v| - |u| |$).

#### Common Mistakes & Traps

- **Trap 1: Sign error in $m = -v/u$.** Writing $m = +v/u$ (which is for *lenses*, NOT mirrors!) instantly flips real and virtual cases.
- **Trap 2: Treating distance between real object and real image as $|u| + |v|$.** For a mirror, a real object and real image sit on the **same side** of the pole! So their separation is $||v| - |u||$, NOT $|u| + |v|$! (Whereas for a real object + *virtual* image behind the mirror, they sit on opposite sides, so separation IS $|u| + |v|$!)
- **Trap 3: Assuming $f$ changes in water.** A mirror works by reflection; immersion never alters $f$.
- **Trap 4: Forgetting a convex mirror always forms a virtual, diminished image ($0 < m < 1$) for real objects.**

#### JEE Main Speed Shortcuts

- **Direct $m = \frac{f}{f - u}$ trick:** Whenever a question links magnification $m$ and object distance $u$ (without asking for $v$), plug straight into $m = \frac{f}{f - u}$ to save 30 seconds of algebra!
- **Real magnified $n$-times separation:** For a concave mirror giving $m = -n$ (so $|v| = n|u|$), separation is $d = (n - 1)|u|$, giving $|u| = \frac{d}{n - 1}$ and $|f| = \frac{n}{n + 1}|u|$ instantly!

### Solved Examples (Topic 16.1)

#### Example 1
An object is placed $12\ \text{cm}$ in front of a concave mirror of radius of curvature $36\ \text{cm}$. Find the image position, nature, and magnification.

**Solution:**
1. Concave mirror: $R = -36\ \text{cm} \implies f = -18\ \text{cm}$, and $u = -12\ \text{cm}$.
2. Use mirror formula:
   $$\frac{1}{v} = \frac{1}{f} - \frac{1}{u} = \frac{1}{-18} - \frac{1}{-12} = \frac{-2 + 3}{36} = +\frac{1}{36} \implies v = +36\ \text{cm}$$
3. Magnification: $m = -\frac{v}{u} = -\frac{36}{-12} = +3$.
4. Positive $v$ and $m$ mean a **virtual, erect, $3\times$ magnified** image $36\ \text{cm}$ behind the mirror.

#### Example 2
A convex mirror of focal length $20\ \text{cm}$ forms an image that is one-fifth the height of the object. How far is the object from the mirror?

**Solution:**
1. Convex mirror forms a virtual erect image: $m = +\frac{1}{5}$, $f = +20\ \text{cm}$.
2. Plug into $m = \frac{f}{f - u}$:
   $$\frac{1}{5} = \frac{20}{20 - u} \implies 20 - u = 100 \implies u = -80\ \text{cm}$$
3. The object is $80\ \text{cm}$ in front of the mirror.

#### Example 3
A concave mirror forms a real image twice the size of the object. The distance between the object and its image is $18\ \text{cm}$. Find the focal length of the mirror.

**Solution:**
1. Real inverted $2\times$ image: $m = -2 \implies -\frac{v}{u} = -2 \implies v = 2u$.
2. Both sit on the same side ($u = -x, v = -2x$), so separation $|v - u| = x = 18\ \text{cm}$.
3. Thus $u = -18\ \text{cm}, v = -36\ \text{cm}$.
4. Focal length: $\frac{1}{f} = \frac{1}{-18} + \frac{1}{-36} = -\frac{3}{36} = -\frac{1}{12} \implies f = -12\ \text{cm}$.

#### Example 4
A car approaches a stationary parked bus whose convex side mirror has $R = 4\ \text{m}$. If the car is $18\ \text{m}$ away and moves toward the mirror at $10\ \text{m/s}$, find the speed of its image in the mirror.

**Solution:**
1. Convex mirror: $f = +2\ \text{m}$, $u = -18\ \text{m}$, $v_o = +10\ \text{m/s}$.
2. Magnification: $m = \frac{f}{f - u} = \frac{2}{2 - (-18)} = \frac{2}{20} = \frac{1}{10}$.
3. Image speed: $v_i = -m^2 v_o = -\left(\frac{1}{10}\right)^2 (10) = -0.1\ \text{m/s}$ (approaching the pole from behind at $0.1\ \text{m/s}$).

#### Example 5
A plane mirror rotates by $15^\circ$ clockwise while an incoming laser beam remains fixed. By what angle and in which direction does the reflected beam rotate? If a point object in front of a fixed plane mirror moves away at $4\ \text{m/s}$, find its image velocity relative to the object.

**Solution:**
1. Rotating a mirror by $\theta = 15^\circ$ clockwise rotates the reflected ray by $2\theta = 30^\circ$ **clockwise**.
2. Image moves away behind the mirror at $4\ \text{m/s}$, so speed of image relative to object is $4 - (-4) = 8\ \text{m/s}$.

### Try These (Topic 16.1)

1. **[Conceptual]** For a real object in front of a convex mirror, the image formed is always:
a) Real, inverted and diminished
b) Virtual, erect and magnified
c) Virtual, erect and diminished
d) Real, erect and same size

2. **[Conceptual]** A plane mirror is turned through an angle of $12^\circ$ keeping the incident ray fixed. The reflected ray turns through:
a) $6^\circ$
b) $12^\circ$
c) $24^\circ$
d) $36^\circ$

3. **[Conceptual]** When an object is placed between the pole $P$ and focus $F$ of a concave mirror, the image formed is:
a) Real, inverted, diminished
b) Real, inverted, magnified
c) Virtual, erect, magnified
d) Virtual, erect, diminished

4. **[Conceptual]** A concave mirror has radius of curvature $R = 40\ \text{cm}$. Where should a real object be placed so that its real image is formed at the exact same position as the object?
a) $10\ \text{cm}$
b) $20\ \text{cm}$
c) $40\ \text{cm}$
d) $80\ \text{cm}$

5. **[Conceptual]** What is the linear magnification produced by a plane mirror?
a) $-1$
b) $+1$
c) $0$
d) $\infty$

6. **[Conceptual]** If an object moves along the principal axis of a spherical mirror toward it with speed $v_o$, the speed of its image is given by (where $m$ is transverse magnification):
a) $m v_o$
b) $-m v_o$
c) $-m^2 v_o$
d) $-v_o / m^2$

7. **[Conceptual]** A person $1.8\ \text{m}$ tall wants to view his full-length image in a flat vertical wall mirror. The minimum vertical length of mirror required is:
a) $0.45\ \text{m}$
b) $0.9\ \text{m}$
c) $1.2\ \text{m}$
d) $1.8\ \text{m}$

8. **[Conceptual]** Which mirror is preferred as a rear-view mirror in vehicles?
a) Concave mirror, because it magnifies
b) Plane mirror, because $m = +1$
c) Convex mirror, because it gives a wider field of view and always forms an erect image
d) Parabolic concave mirror

9. **[Conceptual]** In a concave mirror, if the distances of a real object and its real image from the **focus** are $x_1$ and $x_2$, the focal length magnitude $|f|$ equals:
a) $x_1 + x_2$
b) $(x_1 + x_2)/2$
c) $\sqrt{x_1 x_2}$
d) $x_1 x_2$

10. **[Conceptual]** Two plane mirrors are placed at an angle of $60^\circ$ to each other. For a point object placed symmetrically on their angle bisector, the total number of images formed is:
a) $4$
b) $5$
c) $6$
d) $7$

11. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Distance between an object and three times magnified real image is $40\ \text{cm}$. The focal length of the mirror used is ____ cm.
a) $-15/2$
b) $-15$
c) $-10$
d) $-20$

12. **[JEE Main 2026 Jan — 22 Jan Shift 2]** In the parallax method for the determination of focal length of a concave mirror, the object should always be placed:
a) between the focus ($F$) and the centre of curvature ($C$) of the mirror ONLY
b) between the pole ($P$) and the focus ($F$) of the concave mirror ONLY
c) beyond the centre of curvature ($C$) of the mirror ONLY
d) at any point beyond the focus ($F$) of the mirror

13. **[JEE Main 2025 Apr]** When an object is placed $40\ \text{cm}$ away from a spherical mirror an image of magnification $\frac{1}{2}$ is produced. To obtain an image with magnification of $\frac{1}{3}$, the object is to be moved:
a) $40\ \text{cm}$ away from the mirror
b) $80\ \text{cm}$ away from the mirror
c) $20\ \text{cm}$ towards the mirror
d) $20\ \text{cm}$ away from the mirror

14. **[JEE Main 2025 Apr]** A finite size object is placed normal to the principal axis at a distance of $30\ \text{cm}$ from a convex mirror of focal length $30\ \text{cm}$. A plane mirror is now placed in such a way that the images produced by both the mirrors coincide with each other. The distance between the two mirrors is:
a) $45\ \text{cm}$
b) $7.5\ \text{cm}$
c) $22.5\ \text{cm}$
d) $15\ \text{cm}$

15. **[JEE Main 2025 Jan]** A concave mirror of focal length $f$ in air is dipped in a liquid of refractive index $\mu$. Its focal length in the liquid will be:
a) $\mu f$
b) $f$
c) $f/(\mu - 1)$
d) $f/\mu$

### Answer Key (Topic 16.1)

1. c
2. c
3. c
4. c
5. b
6. c
7. b
8. c
9. c
10. b
11. b
12. d
13. a
14. b
15. b

### Step-by-Step Solutions (Topic 16.1)

1. **c:** Convex mirrors diverge rays, always creating a virtual, erect, diminished image behind the pole for any real object.
2. **c:** Reflected ray rotates by $2\theta = 2(12^\circ) = 24^\circ$.
3. **c:** For $0 < |u| < |f|$ in a concave mirror, $v > 0$ and $m > 1$ (virtual, erect, magnified).
4. **c:** Object at centre of curvature $C$ ($u = -R = -40\ \text{cm}$) produces an inverted real image of equal size right at $C$.
5. **b:** Plane mirror forms an erect image of identical height, so $m = +1$.
6. **c:** Differentiating $1/v + 1/u = 1/f$ yields $v_i = -(v/u)^2 v_o = -m^2 v_o$.
7. **b:** Minimum height of a flat vertical mirror to see full body height $H$ is $H/2 = 0.9\ \text{m}$.
8. **c:** Convex mirror always gives an upright image with a wide field of view.
9. **c:** By Newton's formula, $x_1 x_2 = f^2 \implies |f| = \sqrt{x_1 x_2}$.
10. **b:** $360^\circ / 60^\circ = 6$ (even integer), so number of images $= 6 - 1 = 5$.
11. **b:** Real image with $m = -3 \implies v = 3u$. Both lie in front of mirror ($u = -x, v = -3x$), so $|v - u| = 2x = 40 \implies x = 20\ \text{cm}$. Thus $u = -20, v = -60 \implies 1/f = -1/20 - 1/60 = -4/60 = -1/15 \implies f = -15\ \text{cm}$.
12. **d:** Parallax alignment requires a **real** image, which a concave mirror forms for any object beyond focus $F$.
13. **a:** Virtual erect $m = +1/2$ at $u = -40\ \text{cm}$: $\frac{1}{2} = \frac{f}{f + 40} \implies f = +40\ \text{cm}$ (convex mirror). For $m = +1/3$: $\frac{1}{3} = \frac{40}{40 - u'} \implies u' = -80\ \text{cm}$. Thus object moves $80 - 40 = 40\ \text{cm}$ away from the mirror.
14. **b:** Convex mirror ($f = +30, u = -30$): $v = \frac{(-30)(30)}{-30 - 30} = +15\ \text{cm}$ behind convex mirror. Total object-to-image distance $= 30 + 15 = 45\ \text{cm}$. Plane mirror sits midway at $45/2 = 22.5\ \text{cm}$ from object, i.e., $30 - 22.5 = 7.5\ \text{cm}$ in front of the convex mirror!
15. **b:** Reflection obeys $\angle i = \angle r$ in every medium, so focal length of a mirror remains strictly $f$.

---

## Topic 16.2: Refraction, Snell's Law, Apparent Depth, Total Internal Reflection, Spherical Surfaces & Prisms

### Full Detailed Explanation

#### Everyday Intuition

Dip a straight straw into a glass of water and it looks broken at the waterline. That happens because light slows down when entering water ($n = c/v$) and bends toward the normal. Look up from underwater past the **critical angle** and the surface suddenly turns into a gleaming 100% mirror (**Total Internal Reflection, TIR**)—the exact principle behind optical-fibre internet cables and sparkling diamonds!

Pass white light through a triangular **prism** and different colours slow down differently (violet bends most, red bends least), splitting white light into a rainbow.

#### Step-by-Step Concept Mechanism

1. **Refractive Index & Snell's Law:**
   - Absolute refractive index: $n = \frac{c}{v} = \frac{\lambda_0}{\lambda_{\text{med}}}$ (frequency $f$ NEVER changes!).
   - Note: Optical density ($n$) is **NOT** proportional to mass density! (Example: turpentine is less mass-dense than water yet has higher refractive index.)
   - **Snell's Law** across interface $1 \to 2$:
     $$n_1 \sin i = n_2 \sin r$$
   - **Lateral shift through parallel slab** of thickness $t$:
     $$d = \frac{t \sin(i - r)}{\cos r}$$
   - **Apparent depth** (near-normal viewing from medium $n_2$ into medium $n_1$):
     $$d_{\text{app}} = \frac{d_1}{n_1} + \frac{d_2}{n_2} + \dots \quad (\text{viewed from air, } n_{\text{air}} = 1)$$
     Normal shift: $\Delta d = d\left(1 - \frac{1}{n}\right)$ toward the observer.

2. **Total Internal Reflection (TIR) & Critical Angle ($\theta_c$):**
   - Occurs **ONLY** when light tries to travel from **optically denser ($n_1$) to optically rarer ($n_2 < n_1$)** medium AND incidence angle $i > \theta_c$.
   - At the critical angle $\theta_c$, the refracted ray grazes the interface ($r = 90^\circ$):
     $$\sin\theta_c = \frac{n_2}{n_1} = \frac{v_1}{v_2}$$
   - If the rarer medium is air ($n_2 = 1$), $\sin\theta_c = \frac{1}{n}$.

3. **Refraction at a Single Spherical Surface:**
   - Light travels from medium $n_1$ (object side) to medium $n_2$ across a curved surface of radius $R$ (pole $P$ as origin, incident direction $+$):
     $$\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}$$
   - Lateral magnification: $m = \frac{n_1 v}{n_2 u}$.

4. **Refraction Through a Prism:**
   - Prism angle $A = r_1 + r_2$.
   - Deviation angle: $\delta = i + e - A$.
   - **Condition for Minimum Deviation ($\delta = \delta_m$):**
     - $i = e$, $r_1 = r_2 = \frac{A}{2}$, and the refracted ray inside the prism runs **parallel to the base** (for isosceles/equilateral prism).
     - **Prism formula:**
       $$n = \frac{\sin\left(\frac{A + \delta_m}{2}\right)}{\sin\left(\frac{A}{2}\right)}$$
     - Note: Except at $\delta_m$, every deviation angle $\delta$ corresponds to **two** incident angles ($i$ and $e$).
   - **Grazing emergence ($e = 90^\circ$):** $n \sin r_2 = n_{\text{outside}}$, giving $r_2 = \theta_c$ and $r_1 = A - \theta_c$.
   - **Thin prism ($A$ small, typically $\le 10^\circ$):** $\delta = (n - 1)A$.
   - **Dispersion without deviation (achromatic deviation cancellation):** Combine two thin prisms oppositely so net deviation is zero:
     $$(n_1 - 1)A_1 + (n_2 - 1)A_2 = 0 \implies \frac{A_1}{A_2} = -\frac{n_2 - 1}{n_1 - 1}$$
   - **Dispersion:** $\lambda_{\text{red}} > \lambda_{\text{yellow}} > \lambda_{\text{violet}} \implies n_V > n_Y > n_R \implies \delta_V > \delta_Y > \delta_R$ (violet bends most, red bends least).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr162r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr162b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Prism Minimum Deviation (Left) &amp; Total Internal Reflection (Right)</text>
  <!-- Left: Prism -->
  <polygon points="155,55 68,192 242,192" fill="#2563EB" fill-opacity="0.08" stroke="#B8860B" stroke-width="2.5"/>
  <text x="155" y="79" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">A</text>
  <!-- Incident, internal, emergent rays -->
  <line x1="35" y1="150" x2="108" y2="128" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr162r)"/>
  <line x1="108" y1="128" x2="202" y2="128" stroke="#0F9D58" stroke-width="2.2"/>
  <line x1="202" y1="128" x2="275" y2="150" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr162b)"/>
  <!-- Normals dashed -->
  <line x1="88" y1="115" x2="132" y2="143" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="222" y1="115" x2="178" y2="143" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="64" y="132" font-size="10.5" font-weight="bold" fill="#DC2626">i</text>
  <text x="242" y="132" font-size="10.5" font-weight="bold" fill="#2563EB">e = i</text>
  <text x="155" y="121" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0F9D58">r1 = r2 = A/2</text>
  <text x="155" y="213" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">δm = 2i - A  |  n = sin((A+δm)/2)/sin(A/2)</text>
  <!-- Divider -->
  <line x1="320" y1="44" x2="320" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: TIR -->
  <rect x="350" y="130" width="255" height="62" fill="#2563EB" fill-opacity="0.12"/>
  <line x1="350" y1="130" x2="605" y2="130" stroke="#B8860B" stroke-width="2"/>
  <text x="360" y="118" font-size="10" fill="#64748B">Rarer medium (n2)</text>
  <text x="360" y="150" font-size="10" fill="#2563EB" font-weight="bold">Denser medium (n1 &gt; n2)</text>
  <!-- Normal -->
  <line x1="485" y1="62" x2="485" y2="195" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Ray at critical angle -->
  <line x1="415" y1="190" x2="485" y2="130" stroke="#DC2626" stroke-width="2" marker-end="url(#arr162r)"/>
  <line x1="485" y1="130" x2="585" y2="130" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr162b)"/>
  <!-- Ray at i > theta_c -->
  <line x1="435" y1="190" x2="485" y2="130" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="3,2"/>
  <line x1="485" y1="130" x2="545" y2="190" stroke="#2563EB" stroke-width="2" marker-end="url(#arr162b)"/>
  <text x="458" y="176" font-size="10" font-weight="bold" fill="#DC2626">θc</text>
  <text x="548" y="175" font-size="10" font-weight="bold" fill="#2563EB">TIR (i&gt;θc)</text>
  <text x="478" y="213" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">sin(θc) = n2 / n1 = v1 / v2</text>
</svg>

#### Formulas, Symbols & Conditions

- **Snell's law & wave relation:** $n_1 \sin i = n_2 \sin r$, $n = \frac{c}{v} = \frac{\lambda_0}{\lambda}$.
- **Critical angle (denser $n_1 \to$ rarer $n_2$):** $\sin\theta_c = \frac{n_2}{n_1} = \frac{v_1}{v_2}$.
- **Apparent depth & shift (viewed from air):** $d_{\text{app}} = \sum \frac{d_i}{n_i}$, shift $= \sum d_i\left(1 - \frac{1}{n_i}\right)$.
- **Single spherical refracting surface:** $\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}$.
- **Prism relations:** $A = r_1 + r_2$, $\delta = i + e - A$, $n = \frac{\sin((A+\delta_m)/2)}{\sin(A/2)}$, thin prism $\delta = (n - 1)A$.
- **Condition for no emergence at all from prism:** $A > 2\theta_c$.

#### Common Mistakes & Traps

- **Trap 1: Inverting $v_1 / v_2$ in critical angle.** Because $n \propto 1/v$, $\sin\theta_c = n_{\text{rarer}}/n_{\text{denser}} = v_{\text{denser}}/v_{\text{rarer}} < 1$! Always make sure the fraction is less than $1$.
- **Trap 2: Confusing pole distance with centre-of-curvature distance** in spherical surface refraction! If a question asks distance from the *centre of curvature* $C$, subtract $R$: $x = |v - R|$.
- **Trap 3: Assuming higher mass density automatically implies higher refractive index.** False—optical density depends on light speed, not kg/m³.
- **Trap 4: Forgetting negative sign when computing $\tan\theta_c$ from $\sin\theta_c$.** Draw the right triangle immediately: opposite $= p$, hypotenuse $= h$, adjacent $= \sqrt{h^2 - p^2}$.

#### JEE Main Speed Shortcuts

- **Fast $r_1$ in grazing emergence:** Whenever emergent ray grazes ($e = 90^\circ$), immediately set $r_2 = \theta_c = \sin^{-1}(1/n)$ and $r_1 = A - r_2$. Done in 5 seconds!
- **Equilateral prism minimum deviation:** Remember $n = \sqrt{2} \implies \delta_m = 30^\circ$ ($i = 45^\circ$), $n = \sqrt{3} \implies \delta_m = 60^\circ$ ($i = 60^\circ$).

### Solved Examples (Topic 16.2)

#### Example 1
A tank contains $20\ \text{cm}$ of water ($n_1 = 4/3$) under $15\ \text{cm}$ of oil ($n_2 = 1.5$). Viewed nearly vertically from air, what is the apparent depth of a coin at the bottom?

**Solution:**
1. Add apparent thicknesses directly:
   $$d_{\text{app}} = \frac{d_1}{n_1} + \frac{d_2}{n_2} = \frac{20}{4/3} + \frac{15}{1.5} = 15 + 10 = 25\ \text{cm}$$
2. Actual depth is $35\ \text{cm}$, so the apparent upward shift is $35 - 25 = 10\ \text{cm}$.

#### Example 2
A glass prism has refracting angle $A = 60^\circ$ and refractive index $\mu = \sqrt{3}$. Find its angle of minimum deviation $\delta_m$ and the corresponding angle of incidence $i$.

**Solution:**
1. $\sqrt{3} = \frac{\sin\left(\frac{60^\circ + \delta_m}{2}\right)}{\sin 30^\circ} = 2\sin\left(\frac{60^\circ + \delta_m}{2}\right)$.
2. $\sin\left(\frac{60^\circ + \delta_m}{2}\right) = \frac{\sqrt{3}}{2} \implies \frac{60^\circ + \delta_m}{2} = 60^\circ \implies \delta_m = 60^\circ$.
3. Since $\delta_m = 2i - A$, we get $2i = 120^\circ \implies i = 60^\circ$.

#### Example 3
A point object sits in air $40\ \text{cm}$ in front of a convex glass hemisphere ($n = 1.5$, $R = 20\ \text{cm}$). Find where the image forms inside the glass.

**Solution:**
1. $n_1 = 1$, $n_2 = 1.5$, $u = -40\ \text{cm}$, $R = +20\ \text{cm}$.
2. $\frac{1.5}{v} - \frac{1}{-40} = \frac{1.5 - 1}{20} = \frac{0.5}{20} = \frac{1}{40}$.
3. $\frac{1.5}{v} = \frac{1}{40} - \frac{1}{40} = 0 \implies v = \infty$ (the refracted rays become parallel inside the glass!).

#### Example 4
A thin glass slab of thickness $6\ \text{cm}$ and $n = \sqrt{3}$ sits in air. A light ray hits it at $i = 60^\circ$. Calculate the lateral shift of the emerging ray.

**Solution:**
1. Snell's law: $\sin 60^\circ = \sqrt{3}\sin r \implies \frac{\sqrt{3}}{2} = \sqrt{3}\sin r \implies \sin r = \frac{1}{2} \implies r = 30^\circ$.
2. Lateral shift:
   $$d = \frac{t\sin(i - r)}{\cos r} = \frac{6\sin 30^\circ}{\cos 30^\circ} = 6\tan 30^\circ = 6 \cdot \frac{1}{\sqrt{3}} = 2\sqrt{3}\ \text{cm}$$

#### Example 5
Light travels inside a glass prism of refractive index $n = 1.5$. Find the maximum prism angle $A_{\max}$ for which a ray can emerge from the second face into air (without suffering unavoidable TIR).

**Solution:**
1. Critical angle: $\sin\theta_c = \frac{1}{1.5} = \frac{2}{3} \implies \theta_c \approx 41.8^\circ$.
2. Condition for no emergence is $A > 2\theta_c$. Thus $A_{\max} = 2\theta_c \approx 83.6^\circ$.

### Try These (Topic 16.2)

1. **[Conceptual]** Total internal reflection can occur only when light travels from:
a) Rarer medium to denser medium with $i < \theta_c$
b) Denser medium to rarer medium with $i > \theta_c$
c) Denser medium to rarer medium with $i < \theta_c$
d) Vacuum into glass at $i = 90^\circ$

2. **[Conceptual]** When monochromatic light passes from air into glass ($n = 1.5$), which property remains strictly unchanged?
a) Speed
b) Wavelength
c) Frequency
d) Both speed and wavelength

3. **[Conceptual]** A coin sits at the bottom of a beaker containing $12\ \text{cm}$ of water ($n = 4/3$). Looking vertically down from air, the coin appears to be raised by:
a) $3\ \text{cm}$
b) $4\ \text{cm}$
c) $6\ \text{cm}$
d) $9\ \text{cm}$

4. **[Conceptual]** If the refractive index of a prism is $\mu = \cot(A/2)$, the angle of minimum deviation is:
a) $180^\circ - A$
b) $180^\circ - 2A$
c) $90^\circ - A$
d) $2A$

5. **[Conceptual]** At minimum deviation through an equilateral prism, which statement is TRUE?
a) $i = 2e$
b) $r_1 = r_2 = A/2$ and the internal ray is parallel to the base
c) $r_1 = A$ and $r_2 = 0$
d) Deviation is maximum for red light

6. **[Conceptual]** For white light refracted through a glass prism, which colour undergoes the **least** deviation?
a) Violet
b) Blue
c) Green
d) Red

7. **[Conceptual]** If the critical angle between medium 1 and air is $30^\circ$, the refractive index of medium 1 is:
a) $1.5$
b) $\sqrt{2}$
c) $2.0$
d) $2.5$

8. **[Conceptual]** A thin glass prism of angle $6^\circ$ and $n = 1.5$ produces a deviation of:
a) $2^\circ$
b) $3^\circ$
c) $4.5^\circ$
d) $9^\circ$

9. **[Conceptual]** Optical fibres transmit light signals over long distances primarily using:
a) Diffraction
b) Polarisation
c) Total internal reflection
d) Interference

10. **[Conceptual]** For a given glass prism (away from minimum deviation), a particular deviation angle $\delta$ can be obtained at:
a) Exactly one angle of incidence
b) Exactly two angles of incidence ($i$ and $e$)
c) Three angles of incidence
d) Zero angles of incidence

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** A thin prism with angle $5^\circ$ of refractive index $1.72$ is combined with another prism of refractive index $1.9$ to produce dispersion without deviation. The angle of the second prism is:
a) $6^\circ$
b) $4.5^\circ$
c) $4^\circ$
d) $5^\circ$

12. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Consider light travelling from a medium $A$ to medium $B$ separated by a plane interface. If the light undergoes total internal reflection during its travel from $A$ to $B$ and the speeds of light in media $A$ and $B$ are $2.4 \times 10^8\ \text{m/s}$ and $2.7 \times 10^8\ \text{m/s}$ respectively, then the value of critical angle is:
a) $\cos^{-1}\left(\frac{8}{9}\right)$
b) $\sin^{-1}\left(\frac{9}{8}\right)$
c) $\cot^{-1}\left(\frac{3}{\sqrt{13}}\right)$
d) $\tan^{-1}\left(\frac{8}{\sqrt{17}}\right)$

13. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Consider an equilateral prism (refractive index $\sqrt{2}$). A ray of light is incident on its one surface at a certain angle $i$. If the emergent ray is found to graze along the other surface, then the angle of refraction at the incident surface is close to:
a) $20^\circ$
b) $15^\circ$
c) $40^\circ$
d) $30^\circ$

14. **[JEE Main 2026 Jan — 22 Jan Shift 1]** A parallel beam of light travelling in air (refractive index $1.0$) is incident on a convex spherical glass surface of radius of curvature $50\ \text{cm}$. Refractive index of glass is $1.5$. The rays converge to a point at a distance $x\ \text{cm}$ from the centre of curvature of the spherical surface. The value of $x$ is:
a) $50\ \text{cm}$
b) $100\ \text{cm}$
c) $150\ \text{cm}$
d) $200\ \text{cm}$

15. **[JEE Main 2026 Jan — 24 Jan Shift 1]** The exit surface of a prism with refractive index $n$ is coated with a material having refractive index $n/2$. When this prism is set for minimum angle of deviation, it exactly meets the condition of critical angle. The prism angle is:
a) $30^\circ$
b) $15^\circ$
c) $45^\circ$
d) $60^\circ$

### Answer Key (Topic 16.2)

1. b
2. c
3. a
4. b
5. b
6. d
7. c
8. b
9. c
10. b
11. c
12. d
13. b
14. b
15. d

### Step-by-Step Solutions (Topic 16.2)

1. **b:** TIR demands travelling from denser to rarer medium with $i > \theta_c$.
2. **c:** Frequency depends solely on the emitter and stays constant during refraction.
3. **a:** Shift $= d(1 - 1/n) = 12(1 - 3/4) = 3\ \text{cm}$.
4. **b:** $\frac{\cos(A/2)}{\sin(A/2)} = \frac{\sin((A+\delta_m)/2)}{\sin(A/2)} \implies \sin(90^\circ - A/2) = \sin((A+\delta_m)/2) \implies \delta_m = 180^\circ - 2A$.
5. **b:** Symmetry at minimum deviation guarantees $i = e$, $r_1 = r_2 = A/2$, and internal ray parallel to the base.
6. **d:** Red has the longest wavelength, smallest refractive index $n_R$, and therefore least deviation.
7. **c:** $n = 1/\sin 30^\circ = 1/0.5 = 2.0$.
8. **b:** $\delta = (n - 1)A = (1.5 - 1)(6^\circ) = 3^\circ$.
9. **c:** Light bounces repeatedly inside the higher-$n$ core by total internal reflection.
10. **b:** Reversibility of light means swapping $i$ and $e$ yields the identical deviation $\delta$.
11. **c:** $(n_1 - 1)A_1 + (n_2 - 1)A_2 = 0 \implies (0.72)(5^\circ) + (0.9)A_2 = 0 \implies A_2 = -4^\circ$ (magnitude $4^\circ$).
12. **d:** $\sin\theta_c = \frac{v_A}{v_B} = \frac{2.4}{2.7} = \frac{8}{9}$. Adjacent side $= \sqrt{9^2 - 8^2} = \sqrt{17}$, so $\theta_c = \tan^{-1}\left(\frac{8}{\sqrt{17}}\right)$.
13. **b:** Grazing emergence means $e = 90^\circ \implies \sqrt{2}\sin r_2 = 1 \implies r_2 = 45^\circ$. Since $A = 60^\circ$, $r_1 = A - r_2 = 60^\circ - 45^\circ = 15^\circ$.
14. **b:** $\frac{1.5}{v} - \frac{1.0}{-\infty} = \frac{1.5 - 1.0}{50} = \frac{1}{100} \implies v = 150\ \text{cm}$ from pole. Distance from centre of curvature $C$: $x = |v - R| = 150 - 50 = 100\ \text{cm}$.
15. **d:** At minimum deviation, $r_2 = A/2$. Critical angle at exit coat: $\sin r_2 = \frac{n/2}{n} = \frac{1}{2} \implies r_2 = 30^\circ \implies A = 2(30^\circ) = 60^\circ$.

---

## Topic 16.3: Thin Lenses, Lens Maker's Formula, Immersion, Combinations, Power & Optical Instruments

### Full Detailed Explanation

#### Everyday Intuition

A magnifying glass, camera lens, eyeglasses, microscope, and astronomical telescope are all built from just two simple shapes: **convex (converging)** and **concave (diverging)** thin lenses! Unlike a mirror, a lens lets light pass **through** it—so its focal length *does* depend on the refractive index of the surrounding liquid (put your glasses underwater and they nearly stop working!).

And when you stack two thin lenses together touching each other, their focusing strengths (**powers in dioptres**) simply **add like ordinary numbers**: $P = P_1 + P_2$.

#### Step-by-Step Concept Mechanism

1. **Lens Maker's Formula (Any Surrounding Medium $n_m$):**
   $$\frac{1}{f} = \left(\frac{n_L}{n_m} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$$
   - Sign convention (light left $\to$ right): for a **biconvex** lens, $R_1 > 0, R_2 < 0$; for a **biconcave** lens, $R_1 < 0, R_2 > 0$; for a **flat** face, $R = \infty \implies 1/R = 0$.
   - **Effect of immersion in liquid ($n_m$):**
     - Ratio: $\frac{f_m}{f_{\text{air}}} = \frac{n_L - 1}{(n_L/n_m) - 1} = \frac{n_m(n_L - 1)}{n_L - n_m}$.
     - If $n_m < n_L$: focal length **increases** (e.g., glass $1.5$ in water $4/3$ becomes **$4 f_{\text{air}}$**!).
     - If $n_m = n_L$: $f = \infty$ (lens becomes invisible!).
     - If $n_m > n_L$: focal length flips **sign** (convex behaves as diverging concave!).

2. **Thin Lens Formula & Magnification:**
   $$\frac{1}{v} - \frac{1}{u} = \frac{1}{f}, \qquad m = \frac{h_i}{h_o} = +\frac{v}{u} = \frac{f}{f + u} = \frac{f - v}{f}$$
   - Power of a lens: $P = \frac{1}{f\ (\text{m})}$ in **dioptres (D)** (convex: $+$, concave: $-$).
   - **Equal image size trick:** A convex lens forms equal-sized images (one real inverted, one virtual erect) at $u_1$ and $u_2$ $\implies m_1 = -m_2 \implies |f| = \frac{|u_1| + |u_2|}{2}$!

3. **Combinations of Thin Lenses & Beam Expander:**
   - **In contact ($d = 0$):** $\frac{1}{F} = \frac{1}{f_1} + \frac{1}{f_2}$, $P = P_1 + P_2$, $m = m_1 m_2$.
   - **Separated by distance $d$:** $\frac{1}{F} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}$, $P = P_1 + P_2 - d P_1 P_2$.
   - **Cutting a symmetric biconvex lens** (focal length $f$):
     - Cut **along** the principal axis (horizontal): $f$ stays **$f$** (only brightness halves!).
     - Cut **perpendicular** to the principal axis (vertical, into two plano-convex halves): $f$ **doubles to $2f$** (power halves to $P/2$!).
   - **Collimated beam expander (two convex lenses separated by $f_1 + f_2$):** $\frac{d_2}{d_1} = \frac{f_2}{f_1}$.

4. **Silvered Lens (Equivalent Mirror):**
   - Light refracts through lens, reflects off silvered back mirror, and refracts back through lens:
     $$\frac{1}{F_{\text{eq}}} = \frac{1}{f_m} - \frac{2}{f_L} \quad \left(\text{with } f_{\text{eq}} \text{ signed as a mirror; magnitude form: } \frac{1}{f_{\text{eq}}} = \frac{2}{f_L} + \frac{1}{f_m}\right)$$

5. **Optical Instruments (Magnifying Power — Official JEE Main Scope):**
   - **Simple Microscope (Magnifier):**
     - Near point ($v = -D$, $D = 25\ \text{cm}$): $M = 1 + \frac{D}{f}$.
     - Relaxed eye / normal adjustment ($v = \infty$): $M = \frac{D}{f}$.
   - **Compound Microscope** (objective $f_o$, eyepiece $f_e$, tube length $L$):
     - General: $M = \frac{v_o}{u_o}\left(1 + \frac{D}{f_e}\right)$ (near point) or $\frac{v_o}{u_o}\cdot\frac{D}{f_e}$ (relaxed eye).
     - Standard JEE approximation ($L =$ tube length): $M \approx \frac{L}{f_o}\cdot\frac{D}{f_e}$ (relaxed eye / normal adjustment) and $M \approx \frac{L}{f_o}\left(1 + \frac{D}{f_e}\right)$ (near point).
   - **Astronomical Telescope** ($f_o \gg f_e$):
     - Normal adjustment ($\infty$): $M = \frac{f_o}{f_e}$, tube length $L = f_o + f_e$.
     - Near point ($D$): $M = \frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)$, tube length $L = f_o + u_e$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr163r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr163b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Compound Microscope Ray Architecture &amp; Thin Convex Lens Action</text>
  <!-- Optic axis -->
  <line x1="40" y1="128" x2="600" y2="128" stroke="currentColor" stroke-width="1.4"/>
  <!-- Objective lens -->
  <ellipse cx="180" cy="128" rx="9" ry="48" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="2.2"/>
  <text x="180" y="70" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Objective (fo)</text>
  <!-- Eyepiece lens -->
  <ellipse cx="450" cy="128" rx="11" ry="62" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2.2"/>
  <text x="450" y="56" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">Eyepiece (fe)</text>
  <!-- Object just beyond Fo -->
  <line x1="115" y1="128" x2="115" y2="102" stroke="#DC2626" stroke-width="2.8" marker-end="url(#arr163r)"/>
  <text x="110" y="95" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">Obj</text>
  <!-- Intermediate real inverted image -->
  <line x1="382" y1="128" x2="382" y2="178" stroke="#0F9D58" stroke-width="2.8" marker-end="url(#arr163b)"/>
  <text x="382" y="195" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">Real Img (I1)</text>
  <!-- Rays from object through objective to I1 -->
  <line x1="115" y1="102" x2="180" y2="102" stroke="#DC2626" stroke-width="1.5"/>
  <line x1="180" y1="102" x2="382" y2="178" stroke="#DC2626" stroke-width="1.5" marker-end="url(#arr163r)"/>
  <line x1="115" y1="102" x2="382" y2="178" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="4,2"/>
  <!-- Rays exiting eyepiece parallel (normal adjustment) -->
  <line x1="382" y1="178" x2="450" y2="178" stroke="#0F9D58" stroke-width="1.4"/>
  <line x1="450" y1="178" x2="565" y2="210" stroke="#2563EB" stroke-width="1.5" marker-end="url(#arr163b)"/>
  <line x1="382" y1="178" x2="450" y2="128" stroke="#0F9D58" stroke-width="1.4"/>
  <line x1="450" y1="128" x2="565" y2="160" stroke="#2563EB" stroke-width="1.5" marker-end="url(#arr163b)"/>
  <!-- Tube length arrow -->
  <line x1="180" y1="205" x2="450" y2="205" stroke="#B8860B" stroke-width="1.8"/>
  <text x="315" y="220" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">Normal adj: M = (L/fo)(D/fe), D = 25 cm</text>
  <text x="530" y="96" text-anchor="middle" font-size="9.5" fill="#64748B">Parallel rays</text>
  <text x="530" y="109" text-anchor="middle" font-size="9.5" fill="#64748B">to relaxed eye</text>
</svg>

#### Formulas, Symbols & Conditions

- **Lens maker's formula:** $\frac{1}{f} = \left(\frac{n_L}{n_m} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$.
- **Thin lens formula:** $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$, $m = \frac{v}{u} = \frac{f}{f + u}$.
- **Power (m):** $P = \frac{1}{f}\ \text{D}$ (contact: $P = P_1 + P_2$; gap $d$: $P = P_1 + P_2 - d P_1 P_2$).
- **Relative power/focal sensitivity:** $|\Delta f / f| = |\Delta P / P|$ (small changes).
- **Beam expander:** $d_2 / d_1 = f_2 / f_1$.
- **Microscope normal adjustment:** $M = \frac{L}{f_o} \cdot \frac{D}{f_e}$ ($D = 25\ \text{cm}$).
- **Telescope normal adjustment:** $M = \frac{f_o}{f_e}$, $L = f_o + f_e$.

#### Common Mistakes & Traps

- **Trap 1: Sign error in lens maker's $R_2$.** For a biconvex lens with radii $10\ \text{cm}$ and $15\ \text{cm}$, $R_1 = +10$ and **$R_2 = -15$**, so $\frac{1}{R_1} - \frac{1}{R_2} = \frac{1}{10} + \frac{1}{15}$ (they ADD!).
- **Trap 2: Forgetting to convert cm to metres for power $P = 1/f$.** $f = 20\ \text{cm}$ means $P = 1/0.2 = +5\ \text{D}$, NOT $0.05\ \text{D}$.
- **Trap 3: Confusing mirror ($1/v + 1/u$) and lens ($1/v - 1/u$).**
- **Trap 4: Forgetting $D = 25\ \text{cm}$** in microscope magnification problems when $D$ is not printed in the prompt!

#### JEE Main Speed Shortcuts

- **Water immersion factor ($4\times$):** Glass ($n = 1.5$) moved from air ($1$) into water ($4/3$) always multiplies $f$ by **4**! So $f_{\text{water}} = 4 f_{\text{air}}$, and the *difference* is $f_{\text{water}} - f_{\text{air}} = 3 f_{\text{air}}$!
- **Symmetric equal-size object positions:** If a convex lens gives equal-sized images at $|u_1|$ and $|u_2|$, $f = \frac{|u_1| + |u_2|}{2}$ in 2 seconds!

### Solved Examples (Topic 16.3)

#### Example 1
A biconvex glass lens ($n = 1.5$) has radii of curvature $R_1 = 20\ \text{cm}$ and $R_2 = -30\ \text{cm}$. Find its focal length in air and its power in dioptres.

**Solution:**
1. $\frac{1}{f} = (1.5 - 1)\left(\frac{1}{20} - \frac{1}{-30}\right) = 0.5\left(\frac{3 + 2}{60}\right) = 0.5 \cdot \frac{5}{60} = \frac{1}{24}$.
2. Thus $f = +24\ \text{cm} = +0.24\ \text{m}$.
3. Power: $P = \frac{1}{0.24} = +4.17\ \text{D}$.

#### Example 2
A thin convex lens of focal length $25\ \text{cm}$ is placed in contact with a thin concave lens of focal length $50\ \text{cm}$. Find the equivalent focal length and power of the combination.

**Solution:**
1. $f_1 = +25\ \text{cm}$ ($P_1 = +4\ \text{D}$), $f_2 = -50\ \text{cm}$ ($P_2 = -2\ \text{D}$).
2. Equivalent power: $P = P_1 + P_2 = +4 - 2 = +2\ \text{D}$.
3. Equivalent focal length: $F = \frac{1}{2}\ \text{m} = +50\ \text{cm}$ (converging).

#### Example 3
A symmetric biconvex glass lens ($n = 1.5$) has focal length $20\ \text{cm}$ in air. Find its focal length when completely immersed in carbon disulphide ($n_m = 1.6$).

**Solution:**
1. Ratio: $\frac{f_m}{f_{\text{air}}} = \frac{n_m(n_L - 1)}{n_L - n_m} = \frac{1.6(1.5 - 1)}{1.5 - 1.6} = \frac{0.8}{-0.1} = -8$.
2. Hence $f_m = -8 \times 20 = -160\ \text{cm}$ (acts as a diverging concave lens!).

#### Example 4
An astronomical telescope in normal adjustment has $f_o = 120\ \text{cm}$ and $f_e = 6\ \text{cm}$. Find its angular magnification and the distance between the two lenses.

**Solution:**
1. Angular magnification: $M = \frac{f_o}{f_e} = \frac{120}{6} = 20$.
2. Tube length: $L = f_o + f_e = 120 + 6 = 126\ \text{cm}$.

#### Example 5
Two thin convex lenses of focal lengths $20\ \text{cm}$ and $30\ \text{cm}$ are placed coaxially $10\ \text{cm}$ apart. Find the equivalent focal length of the lens pair.

**Solution:**
1. $\frac{1}{F} = \frac{1}{20} + \frac{1}{30} - \frac{10}{20 \times 30} = \frac{3 + 2 - 1}{60} = \frac{4}{60} = \frac{1}{15}$.
2. Hence $F = +15\ \text{cm}$ ($P = +6.67\ \text{D}$).

### Try These (Topic 16.3)

1. **[Conceptual]** The SI unit of optical power of a lens is:
a) Watt
b) Lumen
c) Dioptre ($\text{m}^{-1}$)
d) Candela

2. **[Conceptual]** A glass convex lens ($n = 1.5$) is immersed in a liquid of refractive index $n = 1.5$. Its focal length becomes:
a) Zero
b) Unchanged
c) Negative of air focal length
d) Infinity

3. **[Conceptual]** A symmetric biconvex lens of focal length $f$ is cut into two identical plano-convex lenses perpendicular to its principal axis. Each half has focal length:
a) $f/2$
b) $f$
c) $2f$
d) $4f$

4. **[Conceptual]** For an astronomical telescope in normal adjustment, the distance between the objective and eyepiece lenses is:
a) $f_o - f_e$
b) $f_o + f_e$
c) $f_o / f_e$
d) $f_o f_e$

5. **[Conceptual]** A thin convex lens of focal length $15\ \text{cm}$ is used as a simple magnifying glass at the near point ($D = 25\ \text{cm}$). Its magnifying power is:
a) $1.67$
b) $2.67$
c) $3.67$
d) $5.0$

6. **[Conceptual]** When a glass convex lens ($n = 1.5$) is immersed in water ($n = 4/3$), it behaves as a:
a) Converging lens of shorter focal length
b) Converging lens of $4$ times longer focal length
c) Diverging lens of $4$ times longer focal length
d) Plane glass sheet

7. **[Conceptual]** Two thin lenses of powers $+6\ \text{D}$ and $-2\ \text{D}$ are placed in contact. The focal length of the combination is:
a) $+25\ \text{cm}$
b) $-25\ \text{cm}$
c) $+12.5\ \text{cm}$
d) $+50\ \text{cm}$

8. **[Conceptual]** The final image formed by an astronomical telescope (without erecting lens) is:
a) Real and erect
b) Real and inverted
c) Virtual and inverted
d) Virtual and erect

9. **[Conceptual]** A thin lens forms a real image of a real object at minimum possible separation between object and image. That minimum distance equals:
a) $f$
b) $2f$
c) $3f$
d) $4f$

10. **[Conceptual]** If the lower half of a convex lens is painted black, what happens to the image formed on a screen?
a) Lower half of the image disappears
b) Upper half of the image disappears
c) Complete image remains, with reduced brightness
d) Image becomes blurred with no change in brightness

11. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Five persons $P_1, P_2, P_3, P_4$ and $P_5$ recorded object distance magnitude $|u|$ and image distance $v$ (in cm) using the same convex lens having power $+5\ \text{D}$ as $(25, 96)$, $(30, 62)$, $(35, 37)$, $(45, 35)$ and $(50, 32)$ respectively. Identify the correct statement:
a) Readings recorded by $P_3$ and $P_2$ persons are incorrect
b) Readings recorded by $P_4$ and $P_5$ persons are incorrect
c) Readings recorded by all persons are correct
d) Readings recorded by $P_3$ person are incorrect

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** The size of the images of an object formed by a thin lens are equal when the object is placed at two different positions $8\ \text{cm}$ and $24\ \text{cm}$ from the lens. The focal length of the lens is:
a) $12\ \text{cm}$
b) $16\ \text{cm}$
c) $18\ \text{cm}$
d) $32\ \text{cm}$

13. **[JEE Main 2026 Jan — 21 Jan Shift 1]** A collimated beam of light of diameter $2\ \text{mm}$ is propagating along the $x$-axis. The beam is required to be expanded into a collimated beam of diameter $14\ \text{mm}$ using a system of two convex lenses. If the first lens has focal length $40\ \text{mm}$, then the focal length of the second lens is:
a) $140\ \text{mm}$
b) $200\ \text{mm}$
c) $280\ \text{mm}$
d) $320\ \text{mm}$

14. **[JEE Main 2026 Jan — 21 Jan Shift 1]** In a microscope the objective has focal length $f_o = 2\ \text{cm}$ and eyepiece has focal length $f_e = 4\ \text{cm}$. The tube length is $32\ \text{cm}$. The magnification produced by this microscope for normal adjustment is:
a) $50$
b) $80$
c) $100$
d) $120$

15. **[JEE Main 2026 Jan — 28 Jan Shift 1]** The magnitudes of power of a biconvex lens (refractive index $1.5$) and that of a plano-concave lens (refractive index $1.7$) are the same. If the curvature of the plano-concave lens exactly matches the curvature of the back surface of the biconvex lens, then the ratio of radius of curvature of front and back surface of the biconvex lens is:
a) $5 : 12$
b) $12 : 5$
c) $5 : 2$
d) $2 : 5$

### Answer Key (Topic 16.3)

1. c
2. d
3. c
4. b
5. b
6. b
7. a
8. c
9. d
10. c
11. d
12. b
13. c
14. c
15. c

### Step-by-Step Solutions (Topic 16.3)

1. **c:** Optical power $P = 1/f(\text{m})$ is measured in dioptre ($\text{D} = \text{m}^{-1}$).
2. **d:** $(n_L/n_m) - 1 = 0 \implies 1/f = 0 \implies f = \infty$.
3. **c:** Vertical slicing turns $(2/R)$ into $(1/R)$, halving power and doubling focal length to $2f$.
4. **b:** Both objective focus and eyepiece focus coincide at the intermediate image, so $L = f_o + f_e$.
5. **b:** $M = 1 + D/f = 1 + 25/15 = 1 + 1.67 = 2.67$.
6. **b:** $f_w/f_a = \frac{1.5 - 1}{(1.5/1.333) - 1} = \frac{0.5}{0.125} = 4$ (still positive, converging).
7. **a:** $P = 6 - 2 = +4\ \text{D} \implies f = 1/4\ \text{m} = +25\ \text{cm}$.
8. **c:** Objective forms a real inverted intermediate image, which the eyepiece magnifies into a virtual inverted final image.
9. **d:** For a real object and real image, minimum separation occurs at $u = -2f, v = +2f$, giving $d_{\min} = 4f$.
10. **c:** Every point on the object still sends rays through the open upper half, so the full image forms at half the intensity.
11. **d:** $P = +5\ \text{D} \implies 1/f = 0.05\ \text{cm}^{-1}$. Check $1/|u| + 1/v$: $P_1: 0.0504$, $P_2: 0.0495$, $P_3: 1/35 + 1/37 = 0.0556$ (far off!), $P_4: 0.0508$, $P_5: 0.0512$. Only $P_3$ is incorrect.
12. **b:** One image is real and the other virtual: $m_1 = -m_2 \implies \frac{f}{f - 8} = -\frac{f}{f - 24} \implies 2f = 32 \implies f = 16\ \text{cm}$.
13. **c:** For a two-lens beam expander, $\frac{f_2}{f_1} = \frac{d_2}{d_1} = \frac{14}{2} = 7 \implies f_2 = 7 \times 40 = 280\ \text{mm}$.
14. **c:** $M = \frac{L}{f_o}\frac{D}{f_e} = \frac{32}{2} \times \frac{25}{4} = 16 \times 6.25 = 100$.
15. **c:** $|P_1| = 0.5\left(\frac{1}{R_1} + \frac{1}{R_2}\right)$ and $|P_2| = 0.7\left(\frac{1}{R_2}\right)$. Equating: $\frac{0.5}{R_1} + \frac{0.5}{R_2} = \frac{0.7}{R_2} \implies \frac{0.5}{R_1} = \frac{0.2}{R_2} \implies \frac{R_1}{R_2} = \frac{5}{2}$.

---
## Topic 16.4: Wavefronts, Huygens' Principle, Coherence & Young's Double Slit Experiment (YDSE)

### Full Detailed Explanation

#### Everyday Intuition

Drop two pebbles side by side into a calm pond and watch the circular ripples spread out and cross each other. Where two crests meet, the water leaps twice as high (**constructive interference**). Where a crest meets a trough, the water flattens completely (**destructive interference**).

Thomas Young did the exact same experiment with light passing through two razor-thin slits ($S_1, S_2$) onto a distant screen! Instead of just two bright lines, a striking alternating ladder of bright and dark bands (**interference fringes**) appeared—proving once and for all that light travels as a wave.

#### Step-by-Step Concept Mechanism

1. **Wavefronts & Huygens' Principle:**
   - A **wavefront** is the continuous surface of points oscillating in identical phase.
   - **Point source** $\implies$ spherical wavefront; **line/slit source** $\implies$ cylindrical wavefront; **very distant source or light exiting a convex lens from its focus** $\implies$ **plane wavefront**.
   - **Direction of propagation (rays)** is strictly **perpendicular** to the wavefront! (For a plane wavefront $x + y + z = \text{const}$, the normal vector is $(1,1,1)$.)
   - **Huygens' principle:** Every point on a primary wavefront acts as a source of secondary spherical wavelets travelling at the local wave speed $v$; the common forward tangent envelope forms the new wavefront.
   - A plane wave passing through a prism stays a plane wave (tilted); passing through a tiny pinhole ($\sim \lambda$) emerges as a spherical wave.

2. **Coherence & Superposition of Two Waves:**
   - Stable, observable interference requires **coherent sources**: same frequency, identical wavelength, and a **constant** phase difference over time.
   - Two independent bulbs (or one slit covered with red filter and the other with green filter) are **incoherent** $\implies$ **no interference fringes**!
   - Resultant intensity for two coherent waves of intensities $I_1, I_2$ and phase difference $\phi$:
     $$I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$$
   - Maximum & minimum intensities:
     $$I_{\max} = \left(\sqrt{I_1} + \sqrt{I_2}\right)^2, \qquad I_{\min} = \left(\sqrt{I_1} - \sqrt{I_2}\right)^2$$
   - Difference: $I_{\max} - I_{\min} = 4\sqrt{I_1 I_2}$.
   - **Slit width relation:** Intensity is proportional to slit width ($I \propto w$), and electric field amplitude $A \propto \sqrt{w}$!
   - **Identical sources ($I_1 = I_2 = I_0$):**
     $$I = 4 I_0 \cos^2\left(\frac{\phi}{2}\right), \qquad \text{where } \phi = \frac{2\pi}{\lambda}\,\Delta x$$

3. **Young's Double Slit Experiment (YDSE):**
   - Two slits separated by $d$, screen at distance $D \gg d$, wavelength $\lambda$.
   - Path difference at screen position $y$ from central maximum: $\Delta x = d\sin\theta \approx \frac{yd}{D}$.
   - **Bright fringes (constructive):** $\Delta x = n\lambda$ ($n = 0, \pm 1, \pm 2, \dots$) $\implies y_n = \frac{n\lambda D}{d}$.
   - **Dark fringes (destructive):** $\Delta x = \left(n - \frac{1}{2}\right)\lambda$ ($n = 1, 2, \dots$) $\implies y_n = \frac{(2n-1)\lambda D}{2d}$.
   - **Linear fringe width ($\beta$):**
     $$\beta = \frac{\lambda D}{d}$$
   - **Angular fringe width ($\theta_f$):**
     $$\theta_f = \frac{\beta}{D} = \frac{\lambda}{d}$$
     (Strictly **independent of screen distance $D$**!)
   - **Immersion in medium of refractive index $n$:** $\lambda_{\text{med}} = \frac{\lambda}{n} \implies \beta_{\text{med}} = \frac{\beta}{n}$ (fringes squeeze closer!).

4. **Thin Transparent Sheet Shift & Wavelength Coincidence:**
   - Inserting a transparent sheet of thickness $t$ and refractive index $\mu$ in front of one slit adds optical path difference $\Delta = (\mu - 1)t$.
   - Entire fringe pattern (including central maximum) shifts **toward the covered slit** by:
     $$\Delta y = \frac{(\mu - 1)t D}{d} = \frac{(\mu - 1)t}{\lambda}\,\beta$$
     Number of fringes shifted: $N = \frac{(\mu - 1)t}{\lambda}$. (Fringe width $\beta$ stays unchanged!)
   - **Two wavelengths ($\lambda_1, \lambda_2$) coinciding:** Least distance from central maximum satisfies $n_1 \lambda_1 = n_2 \lambda_2 \implies \frac{n_1}{n_2} = \frac{\lambda_2}{\lambda_1}$ in lowest integer ratio, giving $y_{\text{coinc}} = n_1 \frac{\lambda_1 D}{d}$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr164" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#B8860B"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Young's Double Slit Experiment (YDSE): Geometry &amp; Intensity Profile</text>
  <!-- Slit barrier -->
  <line x1="150" y1="45" x2="150" y2="88" stroke="currentColor" stroke-width="5"/>
  <line x1="150" y1="100" x2="150" y2="150" stroke="currentColor" stroke-width="5"/>
  <line x1="150" y1="162" x2="150" y2="205" stroke="currentColor" stroke-width="5"/>
  <text x="136" y="96" text-anchor="end" font-size="11" font-weight="bold" fill="#2563EB">S1</text>
  <text x="136" y="160" text-anchor="end" font-size="11" font-weight="bold" fill="#2563EB">S2</text>
  <!-- d bracket -->
  <line x1="112" y1="94" x2="112" y2="156" stroke="#B8860B" stroke-width="1.6" marker-start="url(#arr164)" marker-end="url(#arr164)"/>
  <text x="104" y="129" text-anchor="end" font-size="11" font-weight="bold" fill="#B8860B">d</text>
  <!-- Screen -->
  <line x1="470" y1="42" x2="470" y2="208" stroke="#64748B" stroke-width="3"/>
  <!-- Center axis -->
  <line x1="150" y1="125" x2="470" y2="125" stroke="#64748B" stroke-width="1" stroke-dasharray="4,4"/>
  <text x="480" y="129" font-size="10" font-weight="bold" fill="#0F9D58">O (n=0)</text>
  <!-- Rays to P -->
  <line x1="150" y1="94" x2="470" y2="68" stroke="#DC2626" stroke-width="1.6"/>
  <line x1="150" y1="156" x2="470" y2="68" stroke="#2563EB" stroke-width="1.6"/>
  <circle cx="470" cy="68" r="3.5" fill="#DC2626"/>
  <text x="480" y="72" font-size="10.5" font-weight="bold" fill="#DC2626">P (y)</text>
  <!-- Path difference wedge -->
  <line x1="150" y1="94" x2="174" y2="148" stroke="#0F9D58" stroke-width="1.5" stroke-dasharray="2,2"/>
  <text x="195" y="166" font-size="10" font-weight="bold" fill="#0F9D58">Δx = d sinθ</text>
  <!-- Intensity pattern on right side of screen -->
  <path d="M 470 46 C 482 46, 482 54, 470 54 C 508 54, 508 78, 470 78 C 482 78, 482 88, 470 88 C 525 88, 525 162, 470 162 C 482 162, 482 172, 470 172 C 508 172, 508 196, 470 196 C 482 196, 482 204, 470 204" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <text x="556" y="129" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">4I0 max</text>
  <!-- D arrow -->
  <line x1="150" y1="212" x2="470" y2="212" stroke="#B8860B" stroke-width="1.6" marker-start="url(#arr164)" marker-end="url(#arr164)"/>
  <text x="310" y="229" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">D  |  β = λD/d  |  θ_f = λ/d  |  Shift = (μ-1)tD/d</text>
</svg>

#### Formulas, Symbols & Conditions

- **Interference intensity:** $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$; for $I_1 = I_2 = I_0$, $I = 4I_0\cos^2(\phi/2)$.
- **Fringe visibility extremes:** $\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_1} + \sqrt{I_2}}{\sqrt{I_1} - \sqrt{I_2}}\right)^2$, $I_{\max} - I_{\min} = 4\sqrt{I_1 I_2}$.
- **Path-to-phase conversion:** $\phi = \frac{2\pi}{\lambda}\,\Delta x$.
- **YDSE fringe width:** $\beta = \frac{\lambda D}{d}$, angular width $\theta_f = \frac{\lambda}{d}$.
- **Sheet shift (thickness $t$, index $\mu$):** $\Delta y = \frac{(\mu - 1)t D}{d}$; number of fringes shifted $N = \frac{(\mu - 1)t}{\lambda}$.
- **Coincidence of bright fringes:** $n_1 \lambda_1 = n_2 \lambda_2$.

#### Common Mistakes & Traps

- **Trap 1: Thinking angular fringe width $\theta_f$ depends on screen distance $D$.** Linear width $\beta = \lambda D/d$ grows with $D$, whereas angular width $\theta_f = \lambda/d$ is strictly **constant**!
- **Trap 2: Forgetting the phase term $\phi/2$ inside $\cos^2(\phi/2)$.** Path difference $\Delta x = \lambda/3$ gives $\phi = 2\pi/3$, so $\phi/2 = \pi/3$, $\cos^2(\pi/3) = 1/4$, yielding $I = I_0$ (NOT $4I_0\cos^2(2\pi/3)$!).
- **Trap 3: Confusing red and blue fringe widths.** $\lambda_{\text{red}} > \lambda_{\text{blue}} \implies$ red fringes are **wider** (farther apart), never closer!
- **Trap 4: Thinking sheet shift changes fringe width $\beta$.** A uniform thin sheet shifts *all* fringes rigidly without stretching or compressing $\beta$.

#### JEE Main Speed Shortcuts

- **Intensity right in front of one slit ($y = d/2$):** Plug $y = d/2$ into $\Delta x = yd/D = \frac{d^2}{2D}$! Always compute $\Delta x/\lambda$ first—if it equals $1/3$, answer is instantly $I_0$!
- **Two-wavelength coincidence ratio:** Reduce $\lambda_1/\lambda_2$ to lowest terms $p/q$; then $p$ fringes of $\lambda_2$ coincide with $q$ fringes of $\lambda_1$!

### Solved Examples (Topic 16.4)

#### Example 1
In YDSE, $d = 0.5\ \text{mm}$, $D = 1.5\ \text{m}$, and $\lambda = 600\ \text{nm}$. Find (a) linear fringe width, (b) angular fringe width, and (c) distance of the 4th dark fringe from the central maximum.

**Solution:**
1. $\beta = \frac{\lambda D}{d} = \frac{(600 \times 10^{-9})(1.5)}{0.5 \times 10^{-3}} = 1.8 \times 10^{-3}\ \text{m} = 1.8\ \text{mm}$.
2. $\theta_f = \frac{\lambda}{d} = \frac{600 \times 10^{-9}}{0.5 \times 10^{-3}} = 1.2 \times 10^{-3}\ \text{rad}$.
3. 4th dark fringe ($n = 4$): $y_4 = (2 \times 4 - 1)\frac{\beta}{2} = 3.5 \times 1.8 = 6.3\ \text{mm}$.

#### Example 2
Two coherent beams of intensities $I$ and $16I$ interfere. Find $I_{\max} / I_{\min}$ and $I_{\max} - I_{\min}$.

**Solution:**
1. $\sqrt{I_1} = \sqrt{I}, \sqrt{I_2} = 4\sqrt{I}$.
2. $I_{\max} = (1 + 4)^2 I = 25I$; $I_{\min} = (4 - 1)^2 I = 9I$.
3. Ratio $I_{\max} : I_{\min} = 25 : 9$; difference $= 25I - 9I = 16I$.

#### Example 3
In YDSE using $\lambda = 500\ \text{nm}$, a thin mica sheet ($n = 1.6$) placed over one slit shifts the central maximum to the position of the 6th bright fringe. Find the thickness of the mica sheet.

**Solution:**
1. $(\mu - 1)t = N\lambda \implies (1.6 - 1)t = 6 \times 500\ \text{nm}$.
2. $0.6\, t = 3000\ \text{nm} \implies t = 5000\ \text{nm} = 5\ \mu\text{m}$.

#### Example 4
Light of wavelengths $480\ \text{nm}$ and $600\ \text{nm}$ illuminates YDSE slits ($d = 1\ \text{mm}, D = 1\ \text{m}$). Find the least non-zero distance from the centre where their bright fringes coincide.

**Solution:**
1. $n_1(480) = n_2(600) \implies \frac{n_1}{n_2} = \frac{600}{480} = \frac{5}{4}$.
2. Smallest integers: $n_1 = 5, n_2 = 4$.
3. $y = 4 \times \frac{600 \times 10^{-9} \times 1}{10^{-3}} = 2.4 \times 10^{-3}\ \text{m} = 2.4\ \text{mm}$.

#### Example 5
In YDSE with two identical slits (maximum intensity $I_{\max}$), find the intensity at a screen point where the path difference is $\lambda/6$.

**Solution:**
1. Phase difference $\phi = \frac{2\pi}{\lambda}\cdot\frac{\lambda}{6} = \frac{\pi}{3}$.
2. $I = I_{\max}\cos^2(\phi/2) = I_{\max}\cos^2(\pi/6) = I_{\max}\left(\frac{\sqrt{3}}{2}\right)^2 = \frac{3}{4} I_{\max}$.

### Try These (Topic 16.4)

1. **[Conceptual]** According to Huygens' principle, the wavefront emerging from a point source of light placed at the principal focus of a convex lens is:
a) Spherical
b) Cylindrical
c) Plane
d) Ellipsoidal

2. **[Conceptual]** If the entire YDSE setup is submerged in water ($n = 4/3$), the fringe width $\beta$:
a) Increases by a factor of $4/3$
b) Decreases to $3/4$ of its air value
c) Remains unchanged
d) Becomes zero

3. **[Conceptual]** In YDSE with two identical slits, introducing a thin transparent sheet over the upper slit shifts the central bright fringe:
a) Downward, with larger $\beta$
b) Upward, with unchanged $\beta$
c) Downward, with unchanged $\beta$
d) Upward, with smaller $\beta$

4. **[Conceptual]** What is the path difference corresponding to a phase difference of $\pi$ radians?
a) $\lambda/4$
b) $\lambda/2$
c) $\lambda$
d) $2\lambda$

5. **[Conceptual]** Two coherent light waves have amplitudes in the ratio $3 : 1$. The ratio of maximum to minimum intensity in the interference pattern is:
a) $3 : 1$
b) $4 : 1$
c) $9 : 1$
d) $16 : 1$

6. **[Conceptual]** If one of the two slits in YDSE is closed completely, the screen displays:
a) Identical interference fringes at half intensity
b) Double-width interference fringes
c) A single-slit diffraction pattern instead of double-slit fringes
d) Complete darkness

7. **[Conceptual]** In YDSE with $\lambda = 600\ \text{nm}$, the path difference at a point on the screen is $1.5\ \mu\text{m}$. This point lies at the:
a) 2nd bright fringe
b) 3rd bright fringe
c) 2nd dark fringe
d) 3rd dark fringe

8. **[Conceptual]** Comparing interference fringes produced by red light and blue light in the same YDSE apparatus:
a) Blue fringes are wider than red fringes
b) Red fringes are wider than blue fringes
c) Both have equal fringe widths
d) Only blue forms fringes

9. **[Conceptual]** For two coherent sources of equal intensity $I_0$, what is the **average** intensity over the entire screen across many fringes?
a) $I_0$
b) $2I_0$
c) $3I_0$
d) $4I_0$

10. **[Conceptual]** In YDSE, doubling BOTH the slit separation $d$ and the screen distance $D$ simultaneously changes the linear fringe width $\beta$ by a factor of:
a) $1/4$
b) $1/2$
c) $1$ (unchanged)
d) $4$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Given below are two statements:
    Statement I: In a Young's double slit experiment, the angular separation of fringes will increase as the screen is moved away from the plane of the slits.
    Statement II: In a Young's double slit experiment, the angular separation of fringes will increase when monochromatic source is replaced by another monochromatic source of higher wavelength.
    Choose the correct answer:
a) Both Statement I and Statement II are false
b) Statement I is false but Statement II is true
c) Both Statement I and Statement II are true
d) Statement I is true but Statement II is false

12. **[JEE Main 2026 Jan — 21 Jan Shift 2]** In a Young's double slit experiment set up, the two slits are kept $0.4\ \text{mm}$ apart and the screen is placed at $1\ \text{m}$ from the slits. If a thin transparent sheet of thickness $20\ \mu\text{m}$ is introduced in front of one of the slits, the central bright fringe shifts by $20\ \text{mm}$ on the screen. The refractive index of the transparent sheet is given by $\frac{\alpha}{10}$, where $\alpha$ is:
a) $12$
b) $14$
c) $15$
d) $16$

13. **[JEE Main 2026 Jan — 23 Jan Shift 1]** In two separate Young's double-slit experimental set-ups, two monochromatic light sources of different wavelengths are used to get fringes of equal width. The ratios of the slit separations and that of the wavelengths of light used are $2 : 1$ and $1 : 2$ respectively. The corresponding ratio of the distances between the slits and the respective screens ($D_1 / D_2$) is:
a) $1$
b) $2$
c) $4$
d) $1/4$

14. **[JEE Main 2026 Jan — 28 Jan Shift 2]** A beam of light consisting of wavelengths $650\ \text{nm}$ and $550\ \text{nm}$ illuminates Young's double slits with separation of $2\ \text{mm}$ such that the interference fringes are formed on a screen placed at a distance of $1.2\ \text{m}$ from the slits. The least distance of a point from the central maximum where the bright fringes due to both wavelengths coincide is ____ $\times 10^{-5}\ \text{m}$.
a) $390$
b) $429$
c) $455$
d) $520$

15. **[JEE Main 2026 Jan — 24 Jan Shift 2]** In Young's double slit experiment the intensity produced by each one of the individual slits is $I_0$. The distance between the two slits is $2\ \text{mm}$. The distance of the screen from the slits is $10\ \text{m}$. The wavelength of light is $6000\ \text{\AA}$. The intensity of light on the screen right in front of one of the slits is:
a) $I_0/2$
b) $2I_0$
c) $4I_0$
d) $I_0$

### Answer Key (Topic 16.4)

1. c
2. b
3. b
4. b
5. b
6. c
7. d
8. b
9. b
10. c
11. b
12. b
13. c
14. b
15. d

### Step-by-Step Solutions (Topic 16.4)

1. **c:** Rays emerging from a point source at the focus of a convex lens are parallel, so their perpendicular wavefront is plane.
2. **b:** $\lambda_w = \lambda/n = \frac{3}{4}\lambda \implies \beta_w = \frac{3}{4}\beta$.
3. **b:** Adding optical path in the upper beam shifts the zero-path-difference point upward while keeping $\beta = \lambda D/d$ unchanged.
4. **b:** $\Delta x = \frac{\lambda}{2\pi}\phi = \frac{\lambda}{2\pi}(\pi) = \frac{\lambda}{2}$.
5. **b:** $I_{\max}/I_{\min} = \left(\frac{3 + 1}{3 - 1}\right)^2 = \left(\frac{4}{2}\right)^2 = 4 : 1$.
6. **c:** With only one open slit, interference disappears and a single-slit diffraction pattern remains.
7. **d:** $\Delta x / \lambda = \frac{1500\ \text{nm}}{600\ \text{nm}} = 2.5 = (3 - \frac{1}{2})$, which is the 3rd dark fringe.
8. **b:** $\beta \propto \lambda$, and $\lambda_{\text{red}} > \lambda_{\text{blue}}$.
9. **b:** Average of $\cos^2$ is $1/2$, so $I_{\text{avg}} = 4I_0(1/2) = 2I_0$ (conserves total energy $I_0 + I_0$).
10. **c:** $\beta' = \frac{\lambda(2D)}{2d} = \beta$ (unchanged).
11. **b:** Angular separation is $\theta_f = \lambda/d$, which does NOT depend on $D$ (Statement I false), and grows directly with $\lambda$ (Statement II true).
12. **b:** $\Delta y = \frac{(\mu - 1)tD}{d} \implies 20 \times 10^{-3} = \frac{(\mu - 1)(20 \times 10^{-6})(1)}{0.4 \times 10^{-3}} = 50 \times 10^{-3}(\mu - 1) \implies \mu - 1 = 0.4 \implies \mu = 1.4 = \frac{14}{10} \implies \alpha = 14$.
13. **c:** $\frac{\lambda_1 D_1}{d_1} = \frac{\lambda_2 D_2}{d_2} \implies \frac{D_1}{D_2} = \frac{d_1}{d_2}\cdot\frac{\lambda_2}{\lambda_1} = (2)(2) = 4$.
14. **b:** $n_1(650) = n_2(550) \implies \frac{n_1}{n_2} = \frac{11}{13}$. Thus $n_1 = 11$, and $y = \frac{11 \times 650 \times 10^{-9} \times 1.2}{2 \times 10^{-3}} = 4290 \times 10^{-6}\ \text{m} = 429 \times 10^{-5}\ \text{m}$.
15. **d:** Directly opposite one slit, $y = d/2 = 1\ \text{mm}$. Phase $\phi = \frac{2\pi y d}{\lambda D} = \frac{2\pi (10^{-3})(2\times 10^{-3})}{(6\times 10^{-7})(10)} = \frac{2\pi}{3}$. Intensity $I = 4I_0\cos^2(\phi/2) = 4I_0\cos^2(\pi/3) = 4I_0(1/4) = I_0$.

---

## Topic 16.5: Single-Slit Diffraction & Polarisation (Malus's Law & Brewster's Law)

### Full Detailed Explanation

#### Everyday Intuition

Ever notice you can hear someone talking around a doorway even when you cannot see them? Waves bend around corners (**diffraction**)—sound bends easily because its wavelength ($\sim 1\ \text{m}$) matches a doorway, whereas visible light ($\sim 500\ \text{nm}$) bends noticeably only through a **hair-thin slit**! That bending smears a sharp beam into a wide bright central band flanked by faint side fringes.

And wearing **polaroid sunglasses** cuts blinding highway glare completely because light is a **transverse wave**! Unpolarised sunlight vibrates in every direction perpendicular to its ray; reflection off a road at **Brewster's angle** strips away one vibration plane, leaving **plane-polarised light** that a crossed polaroid blocks completely.

#### Step-by-Step Concept Mechanism

1. **Fraunhofer Diffraction at a Single Slit (Width $a$):**
   - Light of wavelength $\lambda$ passes through a slit of width $a$ onto a screen at distance $D$ (or focal plane of lens of focal length $f$).
   - **Positions of dark fringes (minima):**
     $$a\sin\theta = n\lambda \qquad (n = \pm 1, \pm 2, \pm 3, \dots)$$
     For small angles: $y_n = \frac{n\lambda D}{a}$.
   - **Positions of secondary bright maxima (approximate):**
     $$a\sin\theta = \left(n + \frac{1}{2}\right)\lambda \qquad (n = \pm 1, \pm 2, \dots)$$
   - **Central Maximum (from $n = -1$ minimum to $n = +1$ minimum):**
     - Angular half-width: $\theta_1 \approx \frac{\lambda}{a}$; **full angular width (spread):** $2\theta_1 = \frac{2\lambda}{a}$.
     - **Linear width of central maximum:**
       $$W_0 = \frac{2\lambda D}{a} \qquad \left(\text{or } \frac{2\lambda f}{a} \text{ with convex lens}\right)$$
     - Width of any secondary maximum ($n \ge 1$) is **half** of the central width: $W_s = \frac{\lambda D}{a}$.
   - **Scaling intuition:** Wider slit ($a\uparrow$) $\implies$ *narrower* central band; longer wavelength ($\lambda\uparrow$) $\implies$ *wider* central band; shorter wavelength ($\lambda\downarrow$) $\implies$ less spreading, *brighter* central peak!
   - **Double-slit maxima inside single-slit central max:** If $N$ interference maxima fit inside the central diffraction peak:
     $$N\left(\frac{\lambda D}{d}\right) = \frac{2\lambda D}{a} \implies a = \frac{2d}{N}$$

2. **Polarisation & Malus's Law:**
   - **Only transverse waves** (like light / EM waves) can be polarised! Sound waves (longitudinal) can **never** be polarised.
   - **Unpolarised light ($I_0$) through one ideal polariser:** Electric field components average $\langle\cos^2\theta\rangle = 1/2$, so transmitted intensity is ALWAYS:
     $$I_1 = \frac{I_0}{2}$$
   - **Malus's Law (plane-polarised light $I_1$ hitting an analyser at angle $\theta$):**
     $$I_2 = I_1 \cos^2\theta$$
   - **Two crossed polaroids ($\theta = 90^\circ$) with a 3rd polaroid $P_3$ inserted at angle $\alpha$ between them:**
     - After $P_1$: $I_1 = I_0/2$ (if incident light is unpolarised) or $I_0$ (if already polarised along $P_1$).
     - After $P_3$: $I_3 = I_1 \cos^2\alpha$.
     - After $P_2$ (angle $90^\circ - \alpha$ from $P_3$):
       $$I_{\text{out}} = I_1 \cos^2\alpha \sin^2\alpha = \frac{I_1}{4}\sin^2(2\alpha)$$
     - **Maximum transmission** happens when $\sin(2\alpha) = 1 \implies 2\alpha = 90^\circ \implies \alpha = 45^\circ$ ($\pi/4$), yielding $I_{\text{out},\max} = \frac{I_1}{4}$ (or $\frac{I_0}{8}$ for unpolarised input)!

3. **Polarisation by Reflection — Brewster's Law:**
   - When unpolarised light hits a dielectric interface ($n_1 \to n_2$) at the **polarising (Brewster) angle $i_p$**, the reflected beam is **100% plane-polarised** (perpendicular to the plane of incidence), and the **reflected and refracted rays are mutually perpendicular ($i_p + r = 90^\circ$)**!
   - By Snell's law: $n_1 \sin i_p = n_2 \sin(90^\circ - i_p) = n_2 \cos i_p$:
     $$\tan i_p = \frac{n_2}{n_1}$$
   - And the angle of the refracted ray with the normal is simply $r = 90^\circ - i_p$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr165r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr165b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Single-Slit Diffraction Profile (Left) &amp; Brewster's Angle (Right)</text>
  <!-- Left: Diffraction intensity curve -->
  <line x1="35" y1="175" x2="295" y2="175" stroke="currentColor" stroke-width="1.5"/>
  <path d="M 38 174 Q 55 174, 65 162 Q 75 174, 86 174 Q 100 174, 110 144 Q 120 174, 130 174 Q 148 168, 165 55 Q 182 168, 200 174 Q 210 174, 220 144 Q 230 174, 244 174 Q 255 174, 265 162 Q 275 174, 292 174" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="2.3"/>
  <line x1="130" y1="184" x2="200" y2="184" stroke="#B8860B" stroke-width="2"/>
  <text x="165" y="199" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">W0 = 2λD / a</text>
  <text x="165" y="218" text-anchor="middle" font-size="10" fill="#64748B">Minima: a sinθ = nλ (n = ±1, ±2...)</text>
  <text x="165" y="48" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Central Max</text>
  <!-- Divider -->
  <line x1="320" y1="44" x2="320" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: Brewster's angle -->
  <rect x="348" y="128" width="262" height="58" fill="#2563EB" fill-opacity="0.12"/>
  <line x1="348" y1="128" x2="610" y2="128" stroke="#B8860B" stroke-width="2"/>
  <line x1="478" y1="54" x2="478" y2="190" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Incident unpolarised ray -->
  <line x1="382" y1="62" x2="478" y2="128" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr165r)"/>
  <text x="415" y="76" font-size="9.5" font-weight="bold" fill="#DC2626">Unpolarised</text>
  <!-- Reflected polarised ray -->
  <line x1="478" y1="128" x2="574" y2="62" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr165b)"/>
  <text x="556" y="96" font-size="9.5" font-weight="bold" fill="#0F9D58">Polarised</text>
  <!-- Refracted ray -->
  <line x1="478" y1="128" x2="520" y2="188" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr165b)"/>
  <!-- Right angle mark -->
  <path d="M 498 114 L 508 128 L 494 142" fill="none" stroke="#B8860B" stroke-width="1.5"/>
  <text x="526" y="131" font-size="10" font-weight="bold" fill="#B8860B">90°</text>
  <text x="462" y="96" font-size="10" font-weight="bold" fill="#DC2626">ip</text>
  <text x="488" y="170" font-size="10" font-weight="bold" fill="#2563EB">r</text>
  <text x="478" y="218" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">tan(ip) = n2 / n1  |  ip + r = 90°</text>
</svg>

#### Formulas, Symbols & Conditions

- **Single-slit minima:** $a\sin\theta = n\lambda$ ($n = \pm 1, \pm 2, \dots$).
- **Central maximum:** full angular width $= \frac{2\lambda}{a}$ (exact when small angle; for large angle use $2\sin^{-1}(\lambda/a)$); linear width $W_0 = \frac{2\lambda D}{a}$.
- **Secondary maximum width:** $\frac{\lambda D}{a}$.
- **Unpolarised $\to$ polariser:** $I_1 = I_0 / 2$.
- **Malus's law:** $I = I_1 \cos^2\theta$.
- **Three polaroids (outer crossed, middle at $\alpha$):** $I = \frac{I_1}{4}\sin^2(2\alpha)$, maximized at $\alpha = 45^\circ$.
- **Brewster's law:** $\tan i_p = \frac{n_2}{n_1}$, with $i_p + r = 90^\circ$.

#### Common Mistakes & Traps

- **Trap 1: Using YDSE formulas for single-slit diffraction.** In YDSE, $d\sin\theta = n\lambda$ gives **bright** fringes; in single-slit diffraction, $a\sin\theta = n\lambda$ gives **dark** fringes (minima)!
- **Trap 2: Confusing angular half-width ($\lambda/a$) with total angular spread ($2\lambda/a$).**
- **Trap 3: Forgetting the first $1/2$ factor for unpolarised light.** Passing unpolarised $I_0$ through two polaroids at $60^\circ$ gives $(I_0/2)\cos^2 60^\circ = I_0/8$, NOT $I_0/4$!
- **Trap 4: Giving $i_p$ when the question asks for the *refracted* angle $r$ at Brewster's condition.** Always subtract from $90^\circ$: $r = 90^\circ - i_p$!

#### JEE Main Speed Shortcuts

- **Large-angle diffraction:** If $\lambda/a$ is NOT tiny (like $\lambda = 2\ \text{cm}, a = 4\ \text{cm}$), do NOT use $\theta \approx \lambda/a$! Solve $\sin\theta = \lambda/a = 1/2 \implies \theta = 30^\circ$, total spread $= 60^\circ$!
- **Crossed-polaroid peak:** Any middle polaroid inserted between crossed polaroids peaks strictly at **$45^\circ$** ($\pi/4$)!

### Solved Examples (Topic 16.5)

#### Example 1
Light of wavelength $500\ \text{nm}$ illuminates a single slit of width $0.25\ \text{mm}$. A screen is placed $1.0\ \text{m}$ behind the slit. Find the linear width of the central maximum and the distance of the 2nd minimum from the centre.

**Solution:**
1. Linear width of central max: $W_0 = \frac{2\lambda D}{a} = \frac{2(500 \times 10^{-9})(1.0)}{0.25 \times 10^{-3}} = 4 \times 10^{-3}\ \text{m} = 4\ \text{mm}$.
2. Distance of 2nd minimum: $y_2 = \frac{2\lambda D}{a} = 4\ \text{mm}$.

#### Example 2
Unpolarised light of intensity $I_0 = 64\ \text{W/m}^2$ passes through three ideal polaroids whose axes are at $0^\circ$, $30^\circ$, and $90^\circ$. Find the emerging intensity.

**Solution:**
1. After $P_1$ ($0^\circ$): $I_1 = I_0 / 2 = 32\ \text{W/m}^2$.
2. After $P_2$ ($30^\circ$ from $P_1$): $I_2 = 32\cos^2 30^\circ = 32(3/4) = 24\ \text{W/m}^2$.
3. After $P_3$ ($60^\circ$ from $P_2$): $I_3 = 24\cos^2 60^\circ = 24(1/4) = 6\ \text{W/m}^2$.

#### Example 3
A light beam hits a water surface ($n = 4/3$) from air at Brewster's angle. Find the polarising angle and the angle of refraction.

**Solution:**
1. $\tan i_p = \frac{4}{3} \implies i_p \approx 53.1^\circ$.
2. Refracted angle: $r = 90^\circ - 53.1^\circ = 36.9^\circ$.

#### Example 4
A single slit of width $a$ is illuminated by microwaves of wavelength $3\ \text{cm}$. If the first minimum occurs at $\theta = 30^\circ$, find the slit width $a$ and the angular spread of the central maximum.

**Solution:**
1. $a\sin 30^\circ = \lambda \implies a(0.5) = 3\ \text{cm} \implies a = 6\ \text{cm}$.
2. Total angular spread $= 2\theta_1 = 2(30^\circ) = 60^\circ$.

#### Example 5
In a double-slit setup with $d = 1.2\ \text{mm}$, $12$ bright interference maxima fit inside the central diffraction maximum of each slit. Find the width $a$ of each slit.

**Solution:**
1. $12\left(\frac{\lambda D}{d}\right) = \frac{2\lambda D}{a} \implies \frac{12}{d} = \frac{2}{a}$.
2. $a = \frac{2d}{12} = \frac{d}{6} = \frac{1.2\ \text{mm}}{6} = 0.2\ \text{mm}$.

### Try These (Topic 16.5)

1. **[Conceptual]** Which phenomenon proves conclusively that light waves are **transverse** in nature?
a) Reflection
b) Interference
c) Diffraction
d) Polarisation

2. **[Conceptual]** Which of the following waves **cannot** be polarised?
a) X-rays
b) Radio waves
c) Sound waves in air
d) Visible light

3. **[Conceptual]** In a single-slit diffraction pattern, the condition for the $n$-th dark fringe (minimum) is:
a) $a\sin\theta = (2n - 1)\lambda/2$
b) $a\sin\theta = n\lambda$
c) $a\cos\theta = n\lambda$
d) $a\sin\theta = (n + 1/2)\lambda$

4. **[Conceptual]** If the width $a$ of a single slit is halved (at fixed $\lambda$ and $D$), the linear width of the central diffraction maximum:
a) Halves
b) Doubles
c) Quadruples
d) Remains unchanged

5. **[Conceptual]** Unpolarised light of intensity $I_0$ passes through a single ideal polaroid. The transmitted intensity is:
a) $I_0$
b) $I_0/2$
c) $I_0/4$
d) Zero

6. **[Conceptual]** According to Malus's law, when plane-polarised light of intensity $I_1$ passes through an analyser rotated by $60^\circ$ from the transmission axis, the emerging intensity is:
a) $I_1/2$
b) $3I_1/4$
c) $I_1/4$
d) $I_1/8$

7. **[Conceptual]** At Brewster's polarising angle, the angle between the reflected ray and the refracted ray is:
a) $0^\circ$
b) $45^\circ$
c) $60^\circ$
d) $90^\circ$

8. **[Conceptual]** A glass plate has refractive index $n = \sqrt{3}$. The Brewster angle for light travelling from air onto this plate is:
a) $30^\circ$
b) $45^\circ$
c) $60^\circ$
d) $75^\circ$

9. **[Conceptual]** Compared to the width of the first secondary maximum in single-slit diffraction, the central maximum is:
a) Half as wide
b) Equally wide
c) Twice as wide
d) Four times as wide

10. **[Conceptual]** If a polariser and an analyser have their pass axes perpendicular to each other (crossed), inserting a third polaroid between them at $45^\circ$ produces:
a) Zero transmitted light
b) Maximum possible transmission through the 3-polaroid stack
c) Half of incident intensity $I_0$
d) Circularly polarised light

11. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Which of the following are true for a single-slit diffraction?
    A. Width of central maxima increases with increase in wavelength keeping slit width constant.
    B. Width of central maxima increases with decrease in wavelength keeping slit width constant.
    C. Width of central maxima increases with decrease in slit width at constant wavelength.
    D. Width of central maxima increases with increase in slit width at constant wavelength.
    E. Brightness of central maxima increases for decrease in wavelength at constant slit width.
a) A, C, E only
b) A, D only
c) B, D only
d) B, C only

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** When unpolarized light falls at a particular angle on a glass plate (placed in air), it is observed that the reflected beam is linearly polarized. The angle of the refracted beam with respect to the normal is: ($\tan^{-1}(1.52) = 57.7^\circ$, refractive indices of air and glass are $1.00$ and $1.52$ respectively.)
a) $39.6^\circ$
b) $32.3^\circ$
c) $36.3^\circ$
d) $42.6^\circ$

13. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Statement I: A plane wave after passing through a prism remains as a plane wave, but passing through a small pinhole may become a spherical wave.
    Statement II: The curvature of a spherical wave emerging from a slit will increase for increasing slit width.
    Choose the correct answer:
a) Both Statement I and Statement II are true
b) Statement I is false but Statement II is true
c) Both Statement I and Statement II are false
d) Statement I is true but Statement II is false

14. **[JEE Main 2026 Jan — 24 Jan Shift 1]** An unpolarised light is incident at an interface of two dielectric media having refractive indices of $2$ (incident medium) and $2\sqrt{3}$ (second medium) respectively. To satisfy the condition that reflected and refracted rays are perpendicular to each other, the angle of incidence is:
a) $45^\circ$
b) $60^\circ$
c) $10^\circ$
d) $30^\circ$

15. **[JEE Main 2025 Apr]** Two polarisers $P_1$ and $P_2$ are placed in such a way that the intensity of transmitted light will be zero. A third polariser $P_3$ is inserted in between $P_1$ and $P_2$ at a particular angle between $P_2$ and $P_3$ so that the transmitted intensity through all three polarisers is maximum. The angle between $P_2$ and $P_3$ is:
a) $\pi/4$
b) $\pi/6$
c) $\pi/3$
d) $\pi/2$

### Answer Key (Topic 16.5)

1. d
2. c
3. b
4. b
5. b
6. c
7. d
8. c
9. c
10. b
11. a
12. b
13. d
14. b
15. a

### Step-by-Step Solutions (Topic 16.5)

1. **d:** Polarisation restricts oscillation direction perpendicular to propagation, proving light is transverse.
2. **c:** Sound in air is longitudinal, so its vibrations lie along propagation and cannot be polarised.
3. **b:** Single-slit destructive interference occurs at $a\sin\theta = n\lambda$ ($n = \pm 1, \pm 2, \dots$).
4. **b:** $W_0 = \frac{2\lambda D}{a} \propto 1/a$, so halving $a$ doubles $W_0$.
5. **b:** Average of $\cos^2\theta$ over all random angles is $1/2$, leaving $I_0/2$.
6. **c:** $I = I_1 \cos^2 60^\circ = I_1 (1/2)^2 = I_1 / 4$.
7. **d:** At Brewster's angle, reflected and refracted rays are strictly perpendicular ($i_p + r = 90^\circ$).
8. **c:** $\tan i_p = \sqrt{3} \implies i_p = 60^\circ$.
9. **c:** Central max spans $2\lambda D/a$, whereas each secondary max spans $\lambda D/a$.
10. **b:** $I_{\text{out}} = \frac{I_1}{4}\sin^2(2\alpha)$ achieves its peak strictly at $\alpha = 45^\circ$.
11. **a:** $W_0 = \frac{2\lambda D}{a}$ rises with increasing $\lambda$ (A true, B false) and rises with decreasing $a$ (C true, D false); decreasing $\lambda$ narrows spreading and concentrates energy, increasing central peak brightness (E true).
12. **b:** $\tan i_p = 1.52 \implies i_p = 57.7^\circ$. Refracted angle $r = 90^\circ - 57.7^\circ = 32.3^\circ$.
13. **d:** Refraction through a prism keeps plane wavefronts plane, while a tiny pinhole creates spherical Huygens wavelets (I true). Widening a slit *reduces* diffraction bending and flattens curvature (II false).
14. **b:** Reflected $\perp$ refracted $\implies$ Brewster's law: $\tan i_p = \frac{n_2}{n_1} = \frac{2\sqrt{3}}{2} = \sqrt{3} \implies i_p = 60^\circ$.
15. **a:** $I_{\text{out}} = I_1 \cos^2\theta \sin^2\theta = \frac{I_1}{4}\sin^2(2\theta)$, which is maximized when $2\theta = \pi/2 \implies \theta = \pi/4$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 22 Jan Shift 2]** The wavelength of light while it is passing through water is $540\ \text{nm}$. The refractive index of water is $4/3$. The wavelength of the same light when it is passing through a transparent medium having refractive index $3/2$ is:
a) $540\ \text{nm}$
b) $480\ \text{nm}$
c) $840\ \text{nm}$
d) $380\ \text{nm}$

2. **[JEE Main 2026 Jan — 28 Jan Shift 1]** A convex lens of refractive index $1.5$ and focal length $f = 18\ \text{cm}$ is immersed in water ($n = 4/3$). The difference in focal lengths of the given lens in water and in air is $\alpha \times f$. The value of $\alpha$ is:
a) $1$
b) $2$
c) $3$
d) $4$

3. **[JEE Main 2026 Jan — 24 Jan Shift 1]** In a microscope of tube length $10\ \text{cm}$, two convex lenses are arranged with focal lengths $2\ \text{cm}$ and $5\ \text{cm}$. Total magnification obtained with this system for normal adjustment is $(5)^k$. The value of $k$ is:
a) $3.5$
b) $2$
c) $4$
d) $5$

4. **[JEE Main 2026 Jan — 21 Jan Shift 1]** In a double-slit experiment the distance between the slits is $0.1\ \text{cm}$ and the screen is placed at $50\ \text{cm}$ from the slits plane. When one slit is covered with a transparent sheet having thickness $t$ and refractive index $n = 1.5$, the central fringe shifts by $0.2\ \text{cm}$. The value of $t$ is:
a) $5.0 \times 10^{-3}\ \text{cm}$
b) $6.0 \times 10^{-3}\ \text{cm}$
c) $8 \times 10^{-4}\ \text{cm}$
d) $5.6 \times 10^{-4}\ \text{cm}$

5. **[JEE Main 2025 Apr]** The radii of curvature for a thin convex lens are $10\ \text{cm}$ and $15\ \text{cm}$ respectively. The focal length of the lens is $12\ \text{cm}$. The refractive index of the lens material is:
a) $1.2$
b) $1.4$
c) $1.5$
d) $1.8$

6. **[JEE Main 2025 Apr]** A ray of light suffers minimum deviation when incident on a prism having angle of the prism equal to $60^\circ$. The refractive index of the prism material is $\sqrt{2}$. The angle of incidence (in degrees) is:
a) $30^\circ$
b) $45^\circ$
c) $60^\circ$
d) $75^\circ$

7. **[JEE Main 2025 Apr]** A container contains a liquid with refractive index $1.2$ up to a height of $60\ \text{cm}$ and another immiscible liquid having refractive index $1.6$ is added to height $H$ above the first liquid. Viewed from above, the apparent shift in the position of the bottom of the container is $40\ \text{cm}$. The value of $H$ is:
a) $40\ \text{cm}$
b) $60\ \text{cm}$
c) $80\ \text{cm}$
d) $100\ \text{cm}$

8. **[JEE Main 2025 Apr]** Two thin convex lenses of focal lengths $30\ \text{cm}$ and $10\ \text{cm}$ are placed coaxially $10\ \text{cm}$ apart. The power of this combination is:
a) $5\ \text{D}$
b) $1\ \text{D}$
c) $20\ \text{D}$
d) $10\ \text{D}$

9. **[JEE Main 2025 Apr]** A convex lens of focal length $30\ \text{cm}$ is placed in contact with a concave lens of focal length $20\ \text{cm}$. An object is placed $20\ \text{cm}$ to the left of this lens system. The distance of the image from the lens (in cm) is:
a) $30$
b) $45$
c) $60$
d) $15$

10. **[JEE Main 2025 Apr]** Consider the following statements for refraction of light through a prism at minimum deviation:
    (A) The refracted ray inside the prism becomes parallel to the base.
    (B) Larger angle prisms provide smaller angle of minimum deviation.
    (C) Angle of incidence and angle of emergence become equal.
    (D) There are always two sets of angle of incidence for which deviation will be the same except at minimum deviation.
    (E) Angle of refraction becomes double the prism angle.
    Choose the correct answer:
a) A, C and D Only
b) B, C and D Only
c) A, B and E Only
d) B, D and E Only

11. **[JEE Main 2025 Apr]** Two monochromatic light beams have intensities in the ratio $1 : 9$. An interference pattern is obtained by these beams. The ratio of the intensities of maximum to minimum is:
a) $8 : 1$
b) $9 : 1$
c) $3 : 1$
d) $4 : 1$

12. **[JEE Main 2025 Apr]** In Young's double slit experiment, the source is white light. One of the slits is covered by a red filter and another by a green filter. In this case:
a) There shall be an interference pattern for red distinct from that for green.
b) There shall be no interference fringes.
c) There shall be alternate interference fringes of red and green.
d) There shall be an interference pattern where each fringe's centre is green and edges are red.

13. **[JEE Main 2025 Apr]** A light wave is propagating with plane wavefronts of the type $x + y + z = \text{constant}$. The angle made by the direction of wave propagation with the $x$-axis is:
a) $\cos^{-1}\left(\frac{1}{\sqrt{3}}\right)$
b) $\cos^{-1}\left(\frac{2}{3}\right)$
c) $\cos^{-1}\left(\frac{1}{3}\right)$
d) $\cos^{-1}\left(\sqrt{\frac{2}{3}}\right)$

14. **[JEE Main 2025 Apr]** Two coherent monochromatic light beams of intensities $4I$ and $9I$ are superimposed. The difference between the maximum and minimum intensities in the resulting interference pattern is $xI$. The value of $x$ is:
a) $12$
b) $18$
c) $24$
d) $26$

15. **[JEE Main 2025 Apr]** If the measured angular separation between the second minimum to the left of the central maximum and the third minimum to the right of the central maximum is $30^\circ$ in a single-slit diffraction pattern recorded using $628\ \text{nm}$ light, then the width of the slit (approximately) is:
a) $3\ \mu\text{m}$
b) $6\ \mu\text{m}$
c) $9\ \mu\text{m}$
d) $12\ \mu\text{m}$

16. **[JEE Main 2025 Apr]** In Young's double slit experiment, the slits are separated by $0.2\ \text{mm}$. If the slit separation is increased to $0.4\ \text{mm}$, the percentage change in the fringe width is:
a) $0\%$
b) $100\%$
c) $50\%$
d) $25\%$

17. **[JEE Main 2025 Jan]** What is the relative decrease in focal length of a lens for an increase in optical power by $0.1\ \text{D}$ from $2.5\ \text{D}$?
a) $0.01$
b) $0.04$
c) $0.40$
d) $0.1$

18. **[JEE Main 2025 Jan]** A concave mirror produces an image of an object such that the distance between the object and image is $20\ \text{cm}$. If the magnification of the image is $-3$, then the magnitude of the radius of curvature of the mirror is:
a) $30\ \text{cm}$
b) $3.75\ \text{cm}$
c) $15\ \text{cm}$
d) $7.5\ \text{cm}$

19. **[JEE Main 2024 Apr — 04 Apr Shift 1]** The effective power of a combination of $5$ identical convex lenses kept in contact along the principal axis is $25\ \text{D}$. Focal length of each convex lens is:
a) $20\ \text{cm}$
b) $50\ \text{cm}$
c) $500\ \text{cm}$
d) $25\ \text{cm}$

20. **[JEE Main 2024 Jan — 01 Feb Shift 1]** A monochromatic light of wavelength $6000\ \text{\AA}$ is incident on a single slit of width $0.01\ \text{mm}$. If the diffraction pattern is formed at the focus of a convex lens of focal length $20\ \text{cm}$, the linear width of the central maximum is:
a) $60\ \text{mm}$
b) $24\ \text{mm}$
c) $120\ \text{mm}$
d) $12\ \text{mm}$

21. **[Practice]** A fish swims $60\ \text{cm}$ below a flat water surface ($n = 4/3$). What is the radius of the circular "window" (Snell's window) on the water surface through which the fish can see the entire sky above?
a) $45/\sqrt{7}\ \text{cm}$
b) $180/\sqrt{7}\ \text{cm}$
c) $60/\sqrt{7}\ \text{cm}$
d) $80\ \text{cm}$

22. **[Practice]** A concave mirror of focal length $15\ \text{cm}$ sits at $x = 0$, and an object moves toward it at $5\ \text{m/s}$ when at $x = -30\ \text{cm}$. What is the instantaneous speed of the image?
a) $2.5\ \text{m/s}$
b) $5\ \text{m/s}$
c) $10\ \text{m/s}$
d) $20\ \text{m/s}$

23. **[Practice]** Two plane mirrors meet at right angles ($90^\circ$). A ray strikes the first mirror at $35^\circ$ to its normal and then reflects off the second mirror. What is the total deviation angle of the ray relative to its original direction?
a) $70^\circ$
b) $110^\circ$
c) $145^\circ$
d) $180^\circ$

24. **[Practice]** A plano-convex glass lens ($n = 1.5, R = 20\ \text{cm}$) is silvered on its flat back surface. What is the magnitude of the focal length of this equivalent concave mirror?
a) $10\ \text{cm}$
b) $20\ \text{cm}$
c) $30\ \text{cm}$
d) $40\ \text{cm}$

25. **[Practice]** An astronomical telescope has objective focal length $100\ \text{cm}$ and eyepiece focal length $5\ \text{cm}$. When focused on a distant star for **least distance of distinct vision** ($D = 25\ \text{cm}$), its magnifying power magnitude is:
a) $20$
b) $24$
c) $25$
d) $30$

26. **[Practice]** A glass prism of refracting angle $A = 60^\circ$ and $n = 1.5$ is used at small incidence. If the angle of incidence is $90^\circ$ (grazing incidence), and the critical angle is $42^\circ$, what is the angle of incidence $r_2$ on the second face?
a) $18^\circ$
b) $24^\circ$
c) $30^\circ$
d) $42^\circ$

27. **[Practice]** A biconvex lens of focal length $20\ \text{cm}$ is kept in front of a point object at distance $30\ \text{cm}$. A plane glass slab of thickness $6\ \text{cm}$ and $n = 1.5$ is inserted between the object and the lens. Where does the final image form on the opposite side of the lens?
a) $48\ \text{cm}$
b) $60\ \text{cm}$
c) $70\ \text{cm}$
d) $84\ \text{cm}$

28. **[Practice]** A convex lens forms a sharp image on a screen placed $90\ \text{cm}$ from an object. Shifting the lens by $30\ \text{cm}$ produces a second sharp image on the same screen. What is the focal length of the lens? (Displacement method)
a) $15\ \text{cm}$
b) $20\ \text{cm}$
c) $22.5\ \text{cm}$
d) $30\ \text{cm}$

29. **[Practice]** Two thin lenses in contact have powers $P_1, P_2$ and dispersive powers $\omega_1 = 0.02, \omega_2 = 0.03$. To form an achromatic doublet with net power $+2\ \text{D}$, what should $P_1$ and $P_2$ be?
a) $+6\ \text{D}$ and $-4\ \text{D}$
b) $+4\ \text{D}$ and $-2\ \text{D}$
c) $+5\ \text{D}$ and $-3\ \text{D}$
d) $+8\ \text{D}$ and $-6\ \text{D}$

30. **[Practice]** A ray enters an equilateral glass prism ($n = \sqrt{2}$) symmetrically at minimum deviation. What is the angle of deviation $\delta_m$?
a) $15^\circ$
b) $30^\circ$
c) $45^\circ$
d) $60^\circ$

31. **[Practice]** In YDSE, the two slits have widths in the ratio $1 : 4$. What is the ratio of intensity at a dark fringe to intensity at a bright fringe?
a) $1 : 4$
b) $1 : 9$
c) $1 : 16$
d) $0 : 1$

32. **[Practice]** Unpolarised light of intensity $I_0$ falls on a stack of two polaroids inclined at $30^\circ$ to each other. The transmitted intensity is:
a) $3I_0/4$
b) $3I_0/8$
c) $I_0/4$
d) $I_0/8$

33. **[Practice]** In YDSE with $\lambda = 600\ \text{nm}$, $d = 1\ \text{mm}$, $D = 1\ \text{m}$, how many total **bright** fringes (including the central max) fall within a central band of width $6\ \text{mm}$ on the screen?
a) $9$
b) $10$
c) $11$
d) $13$

34. **[Practice]** What is the maximum number of bright fringes observable on a very large screen in YDSE when $d = 2.5\lambda$?
a) $3$
b) $4$
c) $5$
d) $6$

35. **[Practice]** A soap film ($n = 1.33$) in air is illuminated normally by light of wavelength $532\ \text{nm}$. What is the minimum non-zero film thickness for strong **constructive** reflection?
a) $100\ \text{nm}$
b) $200\ \text{nm}$
c) $266\ \text{nm}$
d) $400\ \text{nm}$

36. **[Practice]** A single slit of width $0.2\ \text{mm}$ is illuminated with light of $\lambda = 500\ \text{nm}$. What is the angular separation between the first minimum on the left and the first minimum on the right?
a) $2.5 \times 10^{-3}\ \text{rad}$
b) $5.0 \times 10^{-3}\ \text{rad}$
c) $1.0 \times 10^{-2}\ \text{rad}$
d) $1.25 \times 10^{-3}\ \text{rad}$

37. **[Practice]** A lens of power $+2\ \text{D}$ is made of glass ($n = 1.5$). If the front surface is flat and the lens is placed in water ($n = 4/3$), what is its new power?
a) $+0.25\ \text{D}$
b) $+0.5\ \text{D}$
c) $+1.0\ \text{D}$
d) $+8.0\ \text{D}$

38. **[Practice]** Two identical coherent sources sit at distance $d = 3\lambda$ apart along the line connecting them to a distant point directly behind them ($\theta = 0^\circ$). What is the path difference at $\theta = 90^\circ$ (along the line joining the sources)?
a) $0$
b) $1.5\lambda$
c) $3\lambda$
d) $6\lambda$

39. **[Practice]** A glass block ($n = 1.5$) has a tiny air bubble trapped inside. Viewed straight from face A it appears $4\ \text{cm}$ deep; viewed straight from the opposite face B it appears $6\ \text{cm}$ deep. What is the real thickness of the glass block?
a) $10\ \text{cm}$
b) $12\ \text{cm}$
c) $15\ \text{cm}$
d) $20\ \text{cm}$

40. **[Practice]** Unpolarised light travels from glass ($n = 1.5$) into water ($n = 4/3$). At what incidence angle does the reflected ray become completely plane-polarised?
a) $\tan^{-1}(8/9)$
b) $\tan^{-1}(9/8)$
c) $\sin^{-1}(8/9)$
d) $\cos^{-1}(8/9)$

### Answer Key (Unit-End Practice Set)

1. b
2. c
3. b
4. c
5. c
6. b
7. c
8. d
9. d
10. a
11. d
12. b
13. a
14. c
15. b
16. c
17. b
18. c
19. a
20. b
21. b
22. b
23. d
24. b
25. b
26. a
27. c
28. b
29. a
30. b
31. b
32. b
33. c
34. c
35. a
36. b
37. b
38. c
39. c
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **b:** Vacuum wavelength $\lambda_0 = n_1 \lambda_1 = (4/3)(540) = 720\ \text{nm}$. In medium 2: $\lambda_2 = \lambda_0 / n_2 = 720 / (3/2) = 480\ \text{nm}$.
2. **c:** Glass ($1.5$) in water ($4/3$) has $f_w = 4 f_{\text{air}} = 72\ \text{cm}$. Difference $f_w - f_{\text{air}} = 72 - 18 = 54\ \text{cm} = 3f$, so $\alpha = 3$.
3. **b:** $M = \frac{L}{f_o}\cdot\frac{D}{f_e} = \frac{10}{2}\cdot\frac{25}{5} = 5 \times 5 = 5^2 \implies k = 2$.
4. **c:** Shift $= \frac{(n - 1)tD}{d} \implies 0.2 = \frac{(0.5)t(50)}{0.1} = 250t \implies t = \frac{0.2}{250} = 8 \times 10^{-4}\ \text{cm}$.
5. **c:** $\frac{1}{12} = (n - 1)\left(\frac{1}{10} + \frac{1}{15}\right) = (n - 1)\frac{5}{30} = \frac{n - 1}{6} \implies n - 1 = 0.5 \implies n = 1.5$.
6. **b:** $\sqrt{2} = \frac{\sin((60^\circ + \delta_m)/2)}{\sin 30^\circ} \implies \sin((60^\circ + \delta_m)/2) = \frac{1}{\sqrt{2}} \implies \frac{60^\circ + \delta_m}{2} = 45^\circ \implies i = 45^\circ$.
7. **c:** Total shift $= 60\left(1 - \frac{1}{1.2}\right) + H\left(1 - \frac{1}{1.6}\right) = 60\left(\frac{1}{6}\right) + H\left(\frac{3}{8}\right) = 40 \implies 10 + \frac{3H}{8} = 40 \implies H = 80\ \text{cm}$.
8. **d:** $\frac{1}{F} = \frac{1}{0.3} + \frac{1}{0.1} - \frac{0.1}{(0.3)(0.1)} = \frac{10}{3} + 10 - \frac{10}{3} = 10\ \text{m}^{-1} \implies P = 10\ \text{D}$.
9. **d:** $\frac{1}{F} = \frac{1}{30} - \frac{1}{20} = -\frac{1}{60} \implies F = -60\ \text{cm}$. With $u = -20\ \text{cm}$: $\frac{1}{v} = -\frac{1}{60} + \frac{1}{-20} = -\frac{4}{60} = -\frac{1}{15} \implies v = -15\ \text{cm}$ (distance $15\ \text{cm}$).
10. **a:** At minimum deviation, internal ray is parallel to base (A true), $i = e$ (C true), and off-minimum every deviation corresponds to two angles $i, e$ (D true). Larger $A$ yields *larger* $\delta_m$ (B false), and $r = A/2$ (E false).
11. **d:** $I_{\max}/I_{\min} = \left(\frac{\sqrt{1} + \sqrt{9}}{\sqrt{1} - \sqrt{9}}\right)^2 = \left(\frac{4}{2}\right)^2 = 4 : 1$.
12. **b:** Red and green have different frequencies and wavelengths, so they are incoherent and produce no stable interference fringes.
13. **a:** Normal vector to $x + y + z = \text{const}$ is $(1, 1, 1)$. Angle with $x$-axis satisfies $\cos\alpha = \frac{1}{\sqrt{1^2 + 1^2 + 1^2}} = \frac{1}{\sqrt{3}}$.
14. **c:** $I_{\max} = (2 + 3)^2 I = 25I$, $I_{\min} = (3 - 2)^2 I = I$, so $I_{\max} - I_{\min} = 24I \implies x = 24$.
15. **b:** Small-angle sum: $\theta_2 + \theta_3 = \frac{2\lambda}{a} + \frac{3\lambda}{a} = \frac{5\lambda}{a} = 30^\circ = \frac{\pi}{6}\ \text{rad}$. Thus $a = \frac{5(628\ \text{nm})}{\pi/6} \approx \frac{3140\ \text{nm}}{0.5236} \approx 6000\ \text{nm} = 6\ \mu\text{m}$.
16. **c:** $\beta \propto 1/d$. Doubling $d$ halves $\beta$, a $50\%$ decrease.
17. **b:** $f_1 = 1/2.5 = 0.4\ \text{m}$, $f_2 = 1/2.6 \approx 0.3846\ \text{m}$. Relative decrease $= \frac{0.1}{2.6} \approx 0.0385 \approx 0.04$.
18. **c:** $m = -3 \implies v = 3u$. Both same side ($u = -x, v = -3x$), so $2x = 20 \implies x = 10\ \text{cm}$. Thus $u = -10, v = -30 \implies f = \frac{(-10)(-30)}{-40} = -7.5\ \text{cm} \implies R = 2|f| = 15\ \text{cm}$.
19. **a:** $5P = 25\ \text{D} \implies P = 5\ \text{D} \implies f = 1/5\ \text{m} = 20\ \text{cm}$.
20. **b:** $W_0 = \frac{2\lambda f}{a} = \frac{2(6 \times 10^{-7})(0.2)}{10^{-5}} = 0.024\ \text{m} = 24\ \text{mm}$.
21. **b:** $\sin\theta_c = 3/4 \implies \tan\theta_c = \frac{3}{\sqrt{4^2 - 3^2}} = \frac{3}{\sqrt{7}}$. Radius $r = h\tan\theta_c = 60 \times \frac{3}{\sqrt{7}} = \frac{180}{\sqrt{7}}\ \text{cm}$.
22. **b:** Object is at $u = -30\ \text{cm} = 2f$ (centre of curvature $C$), so $m = -1$. Image speed $|v_i| = m^2 v_o = 1^2(5) = 5\ \text{m/s}$.
23. **d:** Two reflections from perpendicular mirrors always reverse the ray direction completely (deviation $= 360^\circ - 2(90^\circ) = 180^\circ$).
24. **b:** Plano-convex lens: $f_L = \frac{R}{n - 1} = \frac{20}{0.5} = 40\ \text{cm}$. Flat mirror: $f_m = \infty$. Equivalent concave mirror: $\frac{1}{f_{\text{eq}}} = \frac{2}{40} + 0 = \frac{1}{20} \implies f_{\text{eq}} = 20\ \text{cm}$.
25. **b:** $M = \frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right) = \frac{100}{5}\left(1 + \frac{5}{25}\right) = 20(1.2) = 24$.
26. **a:** Grazing incidence means $r_1 = \theta_c = 42^\circ$. Since $r_1 + r_2 = A = 60^\circ$, $r_2 = 60^\circ - 42^\circ = 18^\circ$.
27. **c:** Glass slab shifts the object apparently *toward* the lens by $\Delta = 6\left(1 - \frac{1}{1.5}\right) = 2\ \text{cm}$, so effective $u = -(30 - 2) = -28\ \text{cm}$. Lens formula: $\frac{1}{v} = \frac{1}{20} - \frac{1}{28} = \frac{7 - 5}{140} = \frac{1}{70} \implies v = 70\ \text{cm}$.
28. **b:** Displacement formula: $f = \frac{D^2 - d^2}{4D} = \frac{90^2 - 30^2}{4(90)} = \frac{8100 - 900}{360} = \frac{7200}{360} = 20\ \text{cm}$.
29. **a:** Achromatic condition: $\omega_1 P_1 + \omega_2 P_2 = 0 \implies 2P_1 + 3P_2 = 0 \implies P_2 = -\frac{2}{3}P_1$. Also $P_1 + P_2 = +2 \implies \frac{1}{3}P_1 = 2 \implies P_1 = +6\ \text{D}, P_2 = -4\ \text{D}$.
30. **b:** $\sqrt{2} = \frac{\sin((60^\circ + \delta_m)/2)}{\sin 30^\circ} \implies \sin((60^\circ + \delta_m)/2) = \frac{1}{\sqrt{2}} \implies \delta_m = 30^\circ$.
31. **b:** $I_1 = I, I_2 = 4I \implies I_{\min} = (2 - 1)^2 I = I$, $I_{\max} = (2 + 1)^2 I = 9I \implies I_{\min}/I_{\max} = 1 : 9$.
32. **b:** After first polaroid: $I_0/2$. After second at $30^\circ$: $(I_0/2)\cos^2 30^\circ = \frac{I_0}{2}\cdot\frac{3}{4} = \frac{3I_0}{8}$.
33. **c:** $\beta = \frac{\lambda D}{d} = \frac{6\times 10^{-7}\times 1}{10^{-3}} = 0.6\ \text{mm}$. Spanning $-3\ \text{mm}$ to $+3\ \text{mm}$ covers $n = -5, -4, \dots, 0, \dots, +4, +5$, totaling $11$ bright fringes.
34. **c:** $|d\sin\theta| = |n\lambda| \le d \implies |n| \le 2.5 \implies n \in \{-2, -1, 0, 1, 2\}$: exactly $5$ bright fringes.
35. **a:** Reflection off air$\to$soap adds a $\pi$ phase shift, so constructive condition is $2nt = \lambda/2 \implies t_{\min} = \frac{\lambda}{4n} = \frac{532}{4(1.33)} = \frac{532}{5.32} = 100\ \text{nm}$.
36. **b:** Full angular width $= \frac{2\lambda}{a} = \frac{2(5 \times 10^{-7})}{2 \times 10^{-4}} = 5.0 \times 10^{-3}\ \text{rad}$.
37. **b:** $f_w = 4 f_a \implies P_w = \frac{P_a}{4} = \frac{+2}{4} = +0.5\ \text{D}$.
38. **c:** Along the line joining the sources ($\theta = 90^\circ$ from perpendicular bisector), path difference is simply the full separation $d = 3\lambda$.
39. **c:** Real depth $= n(d_1 + d_2) = 1.5(4 + 6) = 15\ \text{cm}$.
40. **a:** Brewster's law from glass ($n_1 = 1.5$) to water ($n_2 = 4/3$): $\tan i_p = \frac{n_2}{n_1} = \frac{4/3}{3/2} = \frac{8}{9}$.
