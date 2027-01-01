# Unit 13: Magnetic Effects of Current and Magnetism (Class 12 — Sequence 13 of 19)

## Complete List of AMUEEE Topics in Unit 13

- Topic 13.1: Concept of magnetic field, Oersted's experiment. Biot-Savart law and its application to current carrying circular loop. Ampere's law and its applications to infinitely long straight wire, straight and toroidal solenoids.
- Topic 13.2: Force on a moving charge in uniform magnetic and electric fields. Cyclotron.
- Topic 13.3: Force on a current-carrying conductor in a uniform magnetic field. Force between two parallel current-carrying conductors—definition of ampere.
- Topic 13.4: Torque experienced by a current loop in uniform magnetic field; moving coil galvanometer—its current sensitivity and conversion to ammeter and voltmeter.
- Topic 13.5: Current loop as a magnetic dipole and its magnetic dipole moment. Magnetic dipole moment of a revolving electron, magnetic field intensity due to a magnetic dipole (bar magnet) along its axis and perpendicular to its axis. Torque on magnetic dipole (bar magnet) in a uniform magnetic field; bar magnet as an equivalent solenoid, magnetic field lines; Earth's magnetic field and magnetic elements.
- Topic 13.6: Para-, dia- and ferromagnetic substances, with examples. Electromagnets and factors affecting their strengths. Permanent magnets.

---

## Topic 13.1: Oersted's Experiment, Biot-Savart Law, and Ampere's Circuital Law

### Full Detailed Explanation

#### Everyday Intuition
In 1820, Hans Christian Oersted placed a magnetic compass needle next to an electric wire and switched on the current—instantly, the compass needle jumped! That simple classroom accident proved one of the biggest secrets of nature: **moving electric charges (currents) create magnetic fields**. Just as Coulomb's law and Gauss's law gave us electric fields from charges, **Biot-Savart Law** and **Ampere's Law** give us magnetic fields from electric currents!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Biot-Savart Law (Circular Loop) &amp;amp; Ampere&apos;s Circuital Law (Solenoid)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u13t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u13t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u13t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u13t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u13t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Biot-Savart Law (Circular Loop) &amp;amp; Ampere&apos;s Circuital Law (Solenoid)</text>
  <!-- Circular loop axis -->
  <ellipse cx="140" cy="116" rx="28" ry="60" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <line x1="140" y1="116" x2="295" y2="116" stroke="#DC2626" stroke-width="2.2" marker-end="url(#ar-u13t1)"/>
  <circle cx="250" cy="116" r="4" fill="#B8860B"/>
  <text x="140" y="194" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Centre: B = μ₀I / (2R)</text>
  <text x="255" y="106" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">B_axis (x)</text>
  <line x1="318" y1="46" x2="318" y2="210" stroke="#64748B" stroke-dasharray="4,4"/>
  <!-- Solenoid -->
  <path d="M 365 92 C 380 58, 395 58, 410 92 C 425 126, 440 126, 455 92 C 470 58, 485 58, 500 92 C 515 126, 530 126, 545 92" fill="none" stroke="#B8860B" stroke-width="2.6"/>
  <line x1="350" y1="92" x2="585" y2="92" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u13t1)"/>
  <text x="468" y="156" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Solenoid: B_in = μ₀nI</text>
  <text x="468" y="176" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">∮ B·dl = μ₀I_enc (Straight: B = μ₀I / 2πr)</text>
  <text x="468" y="196" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#0F9D58">dB = (μ₀/4π) · (I dl sinθ / r²)</text>
</svg>

1. **Magnetic Field ($\vec{B}$):**
   - SI unit: **tesla ($\text{T}$)** (also $\text{Wb/m}^{2}$). CGS unit: **gauss ($\text{G}$)**, where $1\text{ T} = 10^{4}\text{ G}$.
   - **Right-Hand Thumb Rule:** Point your right thumb in the direction of current $I$; your curled fingers show the direction of the circular magnetic field lines around the wire.
2. **Biot-Savart Law:**
   - Magnetic field $d\vec{B}$ due to a tiny current element $I\,d\vec{l}$ at position $\vec{r}$:
$$d\vec{B} = \frac{\mu_0}{4\pi}\frac{I (d\vec{l} \times \vec{r})}{r^{3}} \implies dB = \frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^{2}}$$
   - Permeability of free space: $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$ (so $\frac{\mu_0}{4\pi} = 10^{-7}$).
   - **Applications of Biot-Savart Law:**
     * **Finite straight wire** at perpendicular distance $r$, with ends making angles $\phi_1, \phi_2$ with the perpendicular:
$$B = \frac{\mu_0 I}{4\pi r}(\sin\phi_1 + \sin\phi_2)$$
     * **Circular arc** of radius $R$ subtending angle $\theta$ (in radians) at the centre:
$$B = \frac{\mu_0 I \theta}{4\pi R}$$
     * **Full circular loop** ($\theta = 2\pi$, $N$ turns) at centre: $B_{\text{centre}} = \frac{\mu_0 N I}{2R}$.
     * **Semicircular loop** ($\theta = \pi$) at centre: $B = \frac{\mu_0 I}{4R}$.
     * **On the axis of a circular loop** at distance $x$ from centre: $B_{\text{axis}} = \frac{\mu_0 N I R^{2}}{2(R^{2} + x^{2})^{3/2}}$.
3. **Ampere's Circuital Law:**
   - The line integral of $\vec{B}$ around any closed loop equals $\mu_0$ times the net current enclosed:
$$\oint \vec{B} \cdot d\vec{l} = \mu_0 I_{\text{enc}}$$
   - **Applications of Ampere's Law:**
     * **Infinitely long straight wire** at distance $r$: $B = \frac{\mu_0 I}{2\pi r}$.
     * **Thick cylindrical wire of radius $R$ (uniform current $I$):**
       - Inside ($r < R$): $B_{\text{in}} = \frac{\mu_0 I r}{2\pi R^{2}} \propto r$
       - Outside ($r > R$): $B_{\text{out}} = \frac{\mu_0 I}{2\pi r} \propto \frac{1}{r}$
     * **Long straight solenoid** ($n$ turns per unit length): $B = \mu_0 n I$ (inside, uniform; at the ends, $B_{\text{end}} = \frac{1}{2}\mu_0 n I$).
     * **Toroidal solenoid (toroid)** of mean radius $r$ and total turns $N$: $B = \mu_0 n I = \frac{\mu_0 N I}{2\pi r}$ (inside the core; zero outside!).

#### Formulas, Symbols & SI Units
- Biot-Savart law: $dB = \frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^{2}}$
- Circular arc at centre: $B = \frac{\mu_0 I \theta}{4\pi R}$
- Infinitely long wire: $B = \frac{\mu_0 I}{2\pi r}$
- Solenoid / Toroid: $B = \mu_0 n I$
- $B$: Magnetic field (magnetic induction), SI unit is tesla ($\text{T}$).
- $\mu_0$: Permeability of free space, $4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$.
- $n$: Number of turns per unit length ($N/L$), SI unit is $\text{m}^{-1}$.

#### Common Mistakes & Traps
- **Trap 1:** Using degrees instead of **radians** in $B = \frac{\mu_0 I \theta}{4\pi R}$! Always convert $\theta$ to radians ($\pi = 180^{\circ}$).
- **Trap 2:** Forgetting that along the **line of a straight wire** ($\theta = 0^{\circ}$ or $180^{\circ}$), the magnetic field is strictly **ZERO**!

#### AMUEEE Speed Shortcuts
- **Wire Re-Bending Shortcut:** If a fixed-length wire carrying current $I$ is bent into $1$ circular turn giving field $B$, and then re-bent into $n$ smaller turns, the radius becomes $R/n$ and turns become $n$, so:
$$B_{\text{new}} = n^{2} B$$
- **Thick Wire Ratio ($R/2$ vs. $2R$):** For a solid wire of radius $R$, $B(R/2) = \frac{\mu_0 I (R/2)}{2\pi R^{2}} = \frac{\mu_0 I}{4\pi R}$, and $B(2R) = \frac{\mu_0 I}{2\pi (2R)} = \frac{\mu_0 I}{4\pi R}$. Their ratio is ALWAYS **$1 : 1$**!

---

### Solved Examples (Topic 13.1)

#### Example 1 (Basic Foundation)
**Question:** Find the magnetic field at a distance of $5\text{ cm}$ from a very long straight wire carrying a current of $10\text{ A}$.
**Solution:**
- Step 1: $B = \frac{\mu_0 I}{2\pi r} = \frac{2 \times 10^{-7} \times 10}{0.05} = 4 \times 10^{-5}\text{ T}$.

#### Example 2 (Application)
**Question:** A solenoid of length $0.5\text{ m}$ has $500$ turns and carries a current of $2\text{ A}$. Find the magnetic field inside it.
**Solution:**
- Step 1: $n = \frac{500}{0.5} = 1000\text{ m}^{-1}$.
- Step 2: $B = \mu_0 n I = (4\pi \times 10^{-7})(1000)(2) = 8\pi \times 10^{-4}\text{ T} \approx 2.51 \times 10^{-3}\text{ T}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A circular coil of $100$ turns and radius $10\text{ cm}$ carries a current of $2\text{ A}$. Find the magnetic field at its centre.
**Solution:**
- Step 1: $B = \frac{\mu_0 N I}{2R} = \frac{(4\pi \times 10^{-7})(100)(2)}{2 \times 0.1} = 4\pi \times 10^{-4}\text{ T} \approx 1.26 \times 10^{-3}\text{ T}$.

#### Example 4 (Application)
**Question:** A circular loop of radius $10\text{ cm}$ carries a steady current of $5\text{ A}$. Calculate the magnetic field on its axis at a distance of $10\sqrt{3}\text{ cm}$ from the centre.
**Solution:**
- Step 1: Formula for axial magnetic field of a circular loop:
$$B_{\text{axial}} = \frac{\mu_0 I R^{2}}{2(R^{2} + x^{2})^{3/2}}$$
- Step 2: Here $R = 0.1\text{ m}$, $x = 0.1\sqrt{3}\text{ m}$, so $R^{2} + x^{2} = R^{2} + 3R^{2} = 4R^{2}$.
- Step 3: $(R^{2} + x^{2})^{3/2} = (4R^{2})^{3/2} = 8R^{3}$. Hence:
$$B_{\text{axial}} = \frac{\mu_0 I R^{2}}{16 R^{3}} = \frac{\mu_0 I}{16 R} = \frac{4\pi \times 10^{-7} \times 5}{16 \times 0.1} = 1.25\pi \times 10^{-6}\text{ T} \approx 3.93\ \mu\text{T}$$

#### Example 5 (AMUEEE Entrance Level)
**Question:** A long straight cylindrical wire of radius $R$ carries a steady current $I$ uniformly distributed across its cross-section. Find the distance from the axis (both inside and outside the wire) where the magnetic field is half of the maximum magnetic field on the surface.
**Solution:**
- Step 1: The maximum magnetic field occurs at the surface $r = R$:
$$B_{\max} = \frac{\mu_0 I}{2\pi R}$$
- Step 2: Inside the wire ($r < R$), $B_{\text{in}} = \frac{\mu_0 I r}{2\pi R^{2}} = B_{\max}\frac{r}{R}$. Setting $B_{\text{in}} = \frac{B_{\max}}{2}$ gives $r = \frac{R}{2}$.
- Step 3: Outside the wire ($r > R$), $B_{\text{out}} = \frac{\mu_0 I}{2\pi r} = B_{\max}\frac{R}{r}$. Setting $B_{\text{out}} = \frac{B_{\max}}{2}$ gives $r = 2R$.
- Step 4: Therefore, $B = \frac{B_{\max}}{2}$ at $r = \frac{R}{2}$ and $r = 2R$.

---

### "Try These" Questions (Topic 13.1)
1. **[AMUEEE 2015]** A long wire carries a steady current. It is bent into a circle of one turn and the magnetic field at the centre of the coil is $B$. It is then bent into a circular loop of $n$ turns. The magnetic field at the centre of the coil will be:
   a) $nB$
   b) $n^{2}B$
   c) $2nB$
   d) $2n^{2}B$

2. **[AMUEEE 2017]** $1\text{ A}$ current flows through an infinitely long straight wire. The magnetic field produced at a point $1\text{ m}$ away from it is:
   a) $2 \times 10^{-3}\text{ T}$
   b) $\frac{2}{10}\text{ T}$
   c) $2 \times 10^{-7}\text{ T}$
   d) $2\pi \times 10^{-6}\text{ T}$

3. **[AMUEEE 2019]** A current of $10\text{ A}$ is passing through a semicircular loop of radius $20\text{ cm}$. The magnetic field produced at the centre of the loop is:
   a) $10\pi\ \mu\text{T}$
   b) $5\pi\ \mu\text{T}$
   c) $4\pi\ \mu\text{T}$
   d) $2\pi\ \mu\text{T}$

4. **[AMUEEE 2025]** A current of $I$ ampere flows in a wire forming a circular arc of radius $r$ metres subtending an angle $\theta$ (in radians) at the centre. The magnetic field at the centre $O$ in tesla is:
   a) $\frac{\mu_0 I \theta}{4r}$
   b) $\frac{\mu_0 I \theta}{2r}$
   c) $\frac{\mu_0 I \theta}{2\pi r}$
   d) $\frac{\mu_0 I \theta}{4\pi r}$

5. **[Practice Question]** The magnetic field inside a long straight current-carrying solenoid is:
   a) Zero
   b) Uniform and parallel to the axis
   c) Inversely proportional to distance from the axis
   d) Directly proportional to the radius

6. **[Practice Question]** The magnetic field outside an ideal toroid carrying current $I$ is:
   a) $\mu_0 n I$
   b) $\frac{\mu_0 n I}{2}$
   c) Zero
   d) Infinite

7. **[Practice Question]** A long straight wire of radius $a$ carries a uniformly distributed steady current $I$. The ratio of magnetic fields at radial distances $a/2$ and $2a$ from the axis is:
   a) $1$
   b) $4$
   c) $1/4$
   d) $1/2$

8. **[AMUEEE 2023]** A long wire is bent into the shape as shown in the figure, where QRS is a semi-circle with centre at $O$ and radius $r$. If current $i$ flows through it, then the magnetic field at point $O$ is:
   a) $\mu_0\left(\frac{i}{2\pi r} + \frac{i}{4r}\right)$
   b) $\mu_0\left(\frac{i}{\pi r} + \frac{i}{4r}\right)$
   c) $\mu_0\frac{i}{4r}$
   d) $\mu_0\left(\frac{i}{2\pi r} - \frac{i}{4r}\right)$

<svg viewBox="0 0 560 190" width="100%" style="max-width:600px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2023 Q57: Hairpin wire PQRS with semicircle QRS of radius r" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-u13-23q57" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="552" height="182" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="280" y="25" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2023: Wire PQRS with Semicircle QRS (Radius r)</text>
  <line x1="90" y1="58" x2="215" y2="58" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-u13-23q57)"/>
  <line x1="215" y1="58" x2="340" y2="58" stroke="#2563EB" stroke-width="2.5"/>
  <path d="M 340 58 A 50 50 0 0 1 340 158" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <line x1="340" y1="158" x2="215" y2="158" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-u13-23q57)"/>
  <line x1="215" y1="158" x2="90" y2="158" stroke="#2563EB" stroke-width="2.5"/>
  <circle cx="340" cy="108" r="3.5" fill="#DC2626"/>
  <line x1="340" y1="108" x2="390" y2="108" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="82" y="53" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="currentColor">P</text>
  <text x="215" y="48" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">i</text>
  <text x="340" y="48" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">Q</text>
  <text x="402" y="112" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="currentColor">R</text>
  <text x="365" y="123" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">r</text>
  <text x="326" y="112" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="end" fill="#DC2626">O</text>
  <text x="340" y="174" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">S</text>
  <text x="215" y="174" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">i</text>
  <text x="82" y="174" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="currentColor">T</text>
  <text x="462" y="102" font-family="system-ui,sans-serif" font-size="10.5" fill="#64748B">All 3 fields</text>
  <text x="462" y="117" font-family="system-ui,sans-serif" font-size="10.5" fill="#64748B">into page (⊗)</text>
</svg>

9. **[Practice Question]** Two concentric circular coils $A$ and $B$ lie in perpendicular planes with their centres coinciding. Each has radius $10\text{ cm}$ and carries a current of $2\text{ A}$. The magnitude of the net magnetic field at the common centre is:
   a) $2\sqrt{2}\pi \times 10^{-6}\text{ T}$
   b) $4\sqrt{2}\pi \times 10^{-6}\text{ T}$
   c) $8\pi \times 10^{-6}\text{ T}$
   d) Zero

10. **[Practice Question]** A tightly wound long solenoid of length $0.4\text{ m}$ has $800$ turns and carries a current of $2.5\text{ A}$. The magnetic field at a point on the axis deep inside the solenoid is:
   a) $2\pi \times 10^{-3}\text{ T}$
   b) $4\pi \times 10^{-3}\text{ T}$
   c) $8\pi \times 10^{-3}\text{ T}$
   d) $10^{-3}\text{ T}$

11. **[Practice Question]** The magnetic field near an **end** of a very long solenoid carrying current $I$ with $n$ turns per unit length is:
   a) $\mu_0 n I$
   b) $\frac{1}{2}\mu_0 n I$
   c) $2\mu_0 n I$
   d) Zero

12. **[Practice Question]** Two parallel very long straight wires separated by $2d$ carry equal currents $I$ in **opposite** directions. The magnetic field midway between them is:
   a) Zero
   b) $\frac{\mu_0 I}{2\pi d}$
   c) $\frac{\mu_0 I}{\pi d}$
   d) $\frac{\mu_0 I}{4\pi d}$

13. **[Practice Question]** At what distance $x$ along the axis of a circular current loop of radius $R$ does the magnetic field drop to $\frac{1}{8}$ of its value at the centre?
   a) $R$
   b) $\sqrt{2}\,R$
   c) $\sqrt{3}\,R$
   d) $2R$

14. **[Practice Question]** According to the Biot-Savart law, the magnetic field due to a small current element $I\,d\vec{l}$ at position vector $\vec{r}$ is zero along:
   a) The perpendicular bisector of the element
   b) The line containing the current element ($\theta = 0^{\circ}$ or $180^{\circ}$)
   c) A plane making $45^{\circ}$ with the element
   d) Every point at distance $r = 1\text{ m}$

15. **[Practice Question]** A hollow cylindrical pipe of radius $R$ carries a steady current $I$ uniformly distributed on its thin wall. The magnetic field at a radial distance $r = R/2$ from its axis is:
   a) $\frac{\mu_0 I}{\pi R}$
   b) $\frac{\mu_0 I}{4\pi R}$
   c) $\frac{\mu_0 I}{2\pi R}$
   d) Zero

#### Answer Key (Topic 13.1)
1. b
2. c
3. b
4. d
5. b
6. c
7. a
8. a
9. b
10. a
11. b
12. c
13. c
14. b
15. d

#### Step-by-Step Solutions (Topic 13.1)
1. **b:** Using the wire re-bending shortcut: $r' = r/n$ and $N = n$, so $B' = \frac{\mu_0 n I}{2(r/n)} = n^{2} B$.
2. **c:** $B = \frac{\mu_0 I}{2\pi r} = \frac{2 \times 10^{-7} \times 1}{1} = 2 \times 10^{-7}\text{ T}$.
3. **b:** For a semicircle, $B = \frac{\mu_0 I}{4R} = \frac{4\pi \times 10^{-7} \times 10}{4 \times 0.20} = 5\pi \times 10^{-6}\text{ T} = 5\pi\ \mu\text{T}$.
4. **d:** Standard Biot-Savart formula for a circular arc: $B = \frac{\mu_0 I \theta}{4\pi r}$.
5. **b:** Inside a long solenoid, the magnetic field is uniform and directed along the axis ($B = \mu_0 n I$).
6. **c:** By Ampere's law, net current enclosed by any loop outside the toroid is zero, so $B_{\text{outside}} = 0$.
7. **a:** Inside ($a/2$): $B_1 = \frac{\mu_0 I (a/2)}{2\pi a^{2}} = \frac{\mu_0 I}{4\pi a}$. Outside ($2a$): $B_2 = \frac{\mu_0 I}{2\pi (2a)} = \frac{\mu_0 I}{4\pi a}$. Ratio $= 1$.
8. **a:** By the right-hand thumb rule, all three segments produce magnetic fields directed **into the page** at $O$. Each semi-infinite straight section (PQ and ST) gives $\frac{\mu_0 i}{4\pi r}$, and the semicircular arc QRS gives $\frac{\mu_0 i}{4r}$. Summing: $B = \frac{\mu_0 i}{4\pi r} + \frac{\mu_0 i}{4r} + \frac{\mu_0 i}{4\pi r} = \mu_0\left(\frac{i}{2\pi r} + \frac{i}{4r}\right)$.
9. **b:** Each coil produces $B = \frac{\mu_0 I}{2R} = \frac{4\pi \times 10^{-7} \times 2}{2 \times 0.1} = 4\pi \times 10^{-6}\text{ T}$. Since the coils are perpendicular, $B_{\text{net}} = \sqrt{B^{2} + B^{2}} = B\sqrt{2} = 4\sqrt{2}\pi \times 10^{-6}\text{ T}$.
10. **a:** Number of turns per unit length $n = \frac{800}{0.4} = 2000\text{ m}^{-1}$. Thus $B = \mu_0 n I = (4\pi \times 10^{-7})(2000)(2.5) = 2\pi \times 10^{-3}\text{ T}$.
11. **b:** At an end of a semi-infinite solenoid, the solid angle subtended is half that at the centre, so $B_{\text{end}} = \frac{1}{2}\mu_0 n I$.
12. **c:** Midpoint is at distance $d$ from each wire. Opposite currents produce fields in the **same** direction at the midpoint, so $B = \frac{\mu_0 I}{2\pi d} + \frac{\mu_0 I}{2\pi d} = \frac{\mu_0 I}{\pi d}$.
13. **c:** $\frac{B_{\text{axis}}}{B_{\text{centre}}} = \frac{R^{3}}{(R^{2}+x^{2})^{3/2}} = \frac{1}{8} \implies \left(\frac{R^{2}+x^{2}}{R^{2}}\right)^{3/2} = 8 \implies \frac{R^{2}+x^{2}}{R^{2}} = 4 \implies x = \sqrt{3}\,R$.
14. **b:** Since $dB = \frac{\mu_0 I\,dl\sin\theta}{4\pi r^{2}}$, $dB = 0$ when $\sin\theta = 0$, i.e., along the axis of the current element ($\theta = 0^{\circ}$ or $180^{\circ}$).
15. **d:** By Ampere's circuital law, an Amperian circle of radius $r = R/2 < R$ encloses zero current ($I_{\text{enc}} = 0$), so $B = 0$ everywhere inside the hollow pipe.

---

## Topic 13.2: Force on a Moving Charge in Uniform Magnetic & Electric Fields, and Cyclotron

### Full Detailed Explanation

#### Everyday Intuition
A stationary electric charge ignores a magnetic field completely! Only when a charge **moves** across magnetic field lines does the magnetic field push it—and strangely, it ALWAYS pushes **sideways** (perpendicular to the motion), bending the charge into a neat **circle** without ever speeding it up or slowing it down!

#### Step-by-Step Concept Mechanism
1. **Lorentz Force ($\vec{F}$):**
   - Total force on a charge $q$ moving with velocity $\vec{v}$ in combined electric field $\vec{E}$ and magnetic field $\vec{B}$:
$$\vec{F} = q\vec{E} + q(\vec{v} \times \vec{B})$$
   - **Magnetic force alone:** $F_m = q v B \sin\theta$.
     * Zero if $v = 0$ (charge at rest) OR $\theta = 0^{\circ}, 180^{\circ}$ (moving parallel to $\vec{B}$).
     * **CRITICAL:** Since $\vec{F}_m \perp \vec{v}$ always, **work done by a magnetic field is ALWAYS ZERO**, so a magnetic field **CANNOT change the speed or kinetic energy** of a charged particle—it only changes its direction!
2. **Motion of a Charge Entering Perpendicularly ($\theta = 90^{\circ}$) into Uniform $\vec{B}$:**
   - The particle moves in a **circular path** where $qvB = \frac{mv^{2}}{r}$:
     * **Radius of circle:**
$$r = \frac{mv}{qB} = \frac{p}{qB} = \frac{\sqrt{2mK}}{qB} = \frac{\sqrt{2mqV}}{qB} = \frac{1}{B}\sqrt{\frac{2mV}{q}}$$
     * **Time period & Frequency:**
$$T = \frac{2\pi m}{qB}, \quad f = \frac{qB}{2\pi m}$$
     * **Notice:** $T$ and $f$ are **COMPLETELY INDEPENDENT of speed $v$ and radius $r$**!
3. **Velocity Selector (Crossed $\vec{E}$ and $\vec{B}$ Fields):**
   - When $\vec{E} \perp \vec{B} \perp \vec{v}$, the electric force ($qE$) balances the magnetic force ($qvB$) for zero deflection (zero acceleration) at exact speed:
$$v = \frac{E}{B}$$
4. **Cyclotron:**
   - A particle accelerator that uses a uniform magnetic field (to bend ions in semicircles) and an alternating electric field between two hollow D-shaped electrodes (**Dees**) to accelerate them.
   - **Resonance condition:** Frequency of AC oscillator $=$ Cyclotron frequency $f = \frac{qB}{2\pi m}$.
   - **Limitation:** Cannot accelerate **neutrons** (uncharged) or **electrons** (their tiny mass increases relativistically very quickly, breaking resonance).

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="155" fill="#ffffff"/>
  <!-- Magnetic field X marks (into page) -->
  <text x="50" y="40" font-family="sans-serif" font-size="12" fill="#94a3b8">x     x     x     x     x     x     x</text>
  <text x="50" y="80" font-family="sans-serif" font-size="12" fill="#94a3b8">x     x     x     x     x     x     x</text>
  <text x="50" y="120" font-family="sans-serif" font-size="12" fill="#94a3b8">x     x     x     x     x     x     x</text>
  <!-- Circular path of +q -->
  <circle cx="180" cy="78" r="46" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="180" cy="124" r="5" fill="#dc2626"/>
  <!-- Velocity vector at bottom -->
  <line x1="185" y1="124" x2="225" y2="124" stroke="#16a34a" stroke-width="2"/>
  <polygon points="225,124 217,120 217,128" fill="#16a34a"/>
  <text x="230" y="128" font-family="sans-serif" font-size="11" fill="#16a34a">v</text>
  <!-- Force vector towards centre -->
  <line x1="180" y1="119" x2="180" y2="82" stroke="#dc2626" stroke-width="2"/>
  <polygon points="180,82 176,90 184,90" fill="#dc2626"/>
  <text x="188" y="100" font-family="sans-serif" font-size="11" fill="#dc2626">F = qvB</text>
  <text x="180" y="148" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">r = mv / (qB),  T = 2 pi m / (qB)</text>
</svg>

#### Formulas, Symbols & SI Units
- Lorentz force: $\vec{F} = q\vec{E} + q(\vec{v} \times \vec{B})$
- Radius of circular orbit: $r = \frac{mv}{qB} = \frac{1}{B}\sqrt{\frac{2mV}{q}}$
- Cyclotron frequency: $f = \frac{qB}{2\pi m}$
- Velocity selector: $v = \frac{E}{B}$
- $V$: Accelerating potential difference, SI unit is volt ($\text{V}$).
- $f$: Cyclotron frequency, SI unit is hertz ($\text{Hz}$).

#### Common Mistakes & Traps
- **Trap 1:** Thinking a magnetic field speeds up a charged particle. **Correction:** Magnetic force is always perpendicular to velocity, so it **cannot change kinetic energy or speed**!
- **Trap 2:** Mixing up the mass ratio when two particles of equal charge are accelerated through the **same potential difference $V$**: since $r \propto \sqrt{m}$, we have $\frac{m_1}{m_2} = \left(\frac{r_1}{r_2}\right)^{2}$!

#### AMUEEE Speed Shortcuts
- **Same Accelerating Potential $V$:** $r \propto \sqrt{\frac{m}{q}}$. For equal charges, $\frac{m_1}{m_2} = \left(\frac{r_1}{r_2}\right)^{2}$.
- **Same Speed $v$:** $r \propto \frac{m}{q}$.

---

### Solved Examples (Topic 13.2)

#### Example 1 (Basic Foundation)
**Question:** A proton ($q = 1.6 \times 10^{-19}\text{ C}$) moves at $2 \times 10^{6}\text{ m/s}$ perpendicular to a uniform magnetic field of $0.5\text{ T}$. Find the magnetic force on it.
**Solution:**
- Step 1: $F = q v B \sin 90^{\circ} = (1.6 \times 10^{-19})(2 \times 10^{6})(0.5) = 1.6 \times 10^{-13}\text{ N}$.

#### Example 2 (Application)
**Question:** In a velocity selector, $E = 2 \times 10^{4}\text{ V/m}$ and $B = 0.4\text{ T}$. What speed of ions passes through undeflected?
**Solution:**
- Step 1: $v = \frac{E}{B} = \frac{2 \times 10^{4}}{0.4} = 5 \times 10^{4}\text{ m/s}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A proton and an $\alpha$-particle enter a uniform magnetic field perpendicularly with the same speed. Find the ratio of their circular path radii $r_p : r_{\alpha}$.
**Solution:**
- Step 1: $r = \frac{mv}{qB} \propto \frac{m}{q}$.
- Step 2: $\frac{r_p}{r_{\alpha}} = \frac{m_p / q_p}{4m_p / 2q_p} = \frac{1}{2}$ (i.e., $1 : 2$).

#### Example 4 (Application)
**Question:** An electron ($m = 9.1 \times 10^{-31}\text{ kg}$, $q = 1.6 \times 10^{-19}\text{ C}$) enters a uniform magnetic field of $0.01\text{ T}$ at an angle of $60^{\circ}$ with the field at speed $4 \times 10^{6}\text{ m/s}$. Find the pitch of its helical path.
**Solution:**
- Step 1: Parallel velocity component: $v_{\parallel} = v\cos 60^{\circ} = 4 \times 10^{6} \times 0.5 = 2 \times 10^{6}\text{ m/s}$.
- Step 2: Time period of one circular turn:
$$T = \frac{2\pi m}{qB} = \frac{2\pi \times 9.1 \times 10^{-31}}{1.6 \times 10^{-19} \times 0.01} \approx 3.57 \times 10^{-9}\text{ s}$$
- Step 3: Pitch $p = v_{\parallel} T = (2 \times 10^{6})(3.57 \times 10^{-9}) \approx 7.14 \times 10^{-3}\text{ m} = 7.14\text{ mm}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A proton ($m, q$), a deuteron ($2m, q$), and an $\alpha$-particle ($4m, 2q$) are accelerated from rest through the same potential difference $V$ and then enter a uniform magnetic field perpendicularly. Compare the radii of their circular paths $r_p : r_d : r_{\alpha}$.
**Solution:**
- Step 1: When accelerated through the same $V$, $r = \frac{1}{B}\sqrt{\frac{2mV}{q}} \propto \sqrt{\frac{m}{q}}$.
- Step 2: Compute $\sqrt{m/q}$ for each:
  - Proton: $\sqrt{m/q} = 1$ unit.
  - Deuteron: $\sqrt{2m/q} = \sqrt{2}$ units.
  - $\alpha$-particle: $\sqrt{4m/(2q)} = \sqrt{2}$ units.
- Step 3: Hence $r_p : r_d : r_{\alpha} = 1 : \sqrt{2} : \sqrt{2}$ (deuteron and $\alpha$-particle trace the exact same circle!).

---

### "Try These" Questions (Topic 13.2)
1. **[AMUEEE 2016 / 2026]** Two particles having equal charges, after being accelerated through the same potential difference, enter a region of uniform magnetic field. The particles then describe circular paths of radii $r_1$ and $r_2$ respectively. The ratio of the masses of the two particles ($m_1 / m_2$) is:
   a) $\sqrt{\frac{r_1}{r_2}}$
   b) $\frac{r_1}{r_2}$
   c) $\left(\frac{r_1}{r_2}\right)^{3/2}$
   d) $\left(\frac{r_1}{r_2}\right)^{2}$

2. **[AMUEEE 2018]** A cyclotron's oscillator frequency is $10\text{ MHz}$. What should be the operating magnetic field for accelerating protons? (Mass of proton $= 1.67 \times 10^{-27}\text{ kg}$)
   a) $0.33\text{ T}$
   b) $0.66\text{ T}$
   c) $1.5\text{ T}$
   d) $3.0\text{ T}$

3. **[AMUEEE 2018]** A magnetic field CANNOT:
   a) Change the velocity of a charged particle
   b) Change the momentum of a charged particle
   c) Change the kinetic energy of a charged particle
   d) Change the trajectory of a charged particle

4. **[AMUEEE 2024]** Two ions having the same mass have charges in the ratio $1 : 2$. They are projected normally in a uniform magnetic field with their speeds in the ratio $2 : 3$. The ratio of the radii of their circular trajectories is:
   a) $1 : 4$
   b) $4 : 3$
   c) $3 : 1$
   d) $2 : 3$

5. **[Practice Question]** A neutron enters a uniform magnetic field perpendicularly with speed $v$. Its path will be:
   a) A circle
   b) A parabola
   c) A straight line (undeflected)
   d) A helix

6. **[Practice Question]** A charged particle enters a uniform magnetic field at an angle of $30^{\circ}$ with the field lines. Its path will be:
   a) A straight line
   b) A circle
   c) A helix
   d) A parabola

7. **[Practice Question]** The time period of a charged particle executing circular motion in a uniform magnetic field is independent of its:
   a) Mass
   b) Charge
   c) Speed
   d) Magnetic field

8. **[AMUEEE 2021]** A neutron, a proton, an electron, and an $\alpha$-particle enter a region of uniform magnetic field with equal velocities. The magnetic field is perpendicular and directed into the paper. The tracks of the particles are labelled in the figure. The electron follows the track:
   a) A
   b) B
   c) C
   d) D

<svg viewBox="0 0 540 205" width="100%" style="max-width:580px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2021 Q60: Tracks A, B, C, D of n, p, e, alpha entering B-field into page" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-u13-21q60" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563EB"/>
    </marker>
    <marker id="arr-u13-21q60d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="532" height="197" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="270" y="24" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2021: Particle Tracks in Uniform Magnetic Field (B into page)</text>
  <rect x="135" y="40" width="270" height="120" rx="6" fill="#2563EB" fill-opacity="0.06" stroke="#94A3B8" stroke-dasharray="4,3"/>
  <text x="155" y="60" font-family="system-ui,sans-serif" font-size="11" fill="#94A3B8">×   ×   ×   ×   ×   ×   ×   ×   ×</text>
  <text x="155" y="88" font-family="system-ui,sans-serif" font-size="11" fill="#94A3B8">×   ×   ×   ×   ×   ×   ×   ×   ×</text>
  <text x="155" y="116" font-family="system-ui,sans-serif" font-size="11" fill="#94A3B8">×   ×   ×   ×   ×   ×   ×   ×   ×</text>
  <text x="155" y="144" font-family="system-ui,sans-serif" font-size="11" fill="#94A3B8">×   ×   ×   ×   ×   ×   ×   ×   ×</text>
  <!-- Entry beam -->
  <line x1="270" y1="186" x2="270" y2="160" stroke="currentColor" stroke-width="2.2"/>
  <!-- Track C: straight (neutron) -->
  <line x1="270" y1="160" x2="270" y2="48" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr-u13-21q60)"/>
  <text x="270" y="38" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">C</text>
  <!-- Track B: wide curve left (alpha) -->
  <path d="M 270 160 Q 262 95 162 82" fill="none" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr-u13-21q60)"/>
  <text x="148" y="86" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="end" fill="#2563EB">B</text>
  <!-- Track A: tight curve left (proton) -->
  <path d="M 270 160 Q 258 128 162 128" fill="none" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr-u13-21q60)"/>
  <text x="148" y="132" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="end" fill="#2563EB">A</text>
  <!-- Track D: curve right (electron) -->
  <path d="M 270 160 Q 282 104 378 96" fill="none" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr-u13-21q60d)"/>
  <text x="390" y="100" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#DC2626">D</text>
  <text x="270" y="196" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="currentColor">Beam enters upward (+y) · B points into paper (−z)</text>
</svg>

9. **[Practice Question]** A charge $q = 2\ \mu\text{C}$ moves with velocity $\vec{v} = (3\hat{i} + 4\hat{j})\text{ m/s}$ in a uniform magnetic field $\vec{B} = 2\hat{i}\text{ T}$. The magnitude of the magnetic force acting on the charge is:
   a) $16\ \mu\text{N}$
   b) $12\ \mu\text{N}$
   c) $20\ \mu\text{N}$
   d) Zero

10. **[Practice Question]** A proton, a deuteron, and an $\alpha$-particle having the **same kinetic energy** enter a uniform magnetic field perpendicularly. The ratio of the radii of their circular paths $r_p : r_d : r_{\alpha}$ is:
   a) $1 : 2 : 2$
   b) $1 : \sqrt{2} : 1$
   c) $1 : 1 : 2$
   d) $2 : \sqrt{2} : 1$

11. **[Practice Question]** A charged particle of mass $m$ and charge $q$ moves with speed $v$ in a region where $\vec{E} = 100\hat{j}\text{ V/m}$ and $\vec{B} = 0.05\hat{k}\text{ T}$. For it to pass undeflected along the $+x$-axis, its speed $v$ must be:
   a) $500\text{ m/s}$
   b) $1000\text{ m/s}$
   c) $2000\text{ m/s}$
   d) $4000\text{ m/s}$

12. **[Practice Question]** A particle of charge $q$ and mass $m$ enters a uniform magnetic field $B$ at an angle $\theta$ with $\vec{B}$ at speed $v$. The pitch of its helical path is:
   a) $\frac{2\pi m v\sin\theta}{qB}$
   b) $\frac{2\pi m v\cos\theta}{qB}$
   c) $\frac{m v\cos\theta}{qB}$
   d) $\frac{\pi m v}{qB}$

13. **[Practice Question]** If the maximum radius of a cyclotron's dees is $R$, the maximum kinetic energy acquired by an ion of charge $q$ and mass $m$ in magnetic field $B$ is:
   a) $\frac{q^{2}B^{2}R^{2}}{2m}$
   b) $\frac{qBR}{m}$
   c) $\frac{q^{2}B^{2}R}{2m}$
   d) $\frac{2m q^{2}B^{2}}{R^{2}}$

14. **[Practice Question]** An electron is moving north in a region where a uniform magnetic field points vertically upward. The magnetic force on the electron acts towards:
   a) East
   b) West
   c) South
   d) Vertically downward

15. **[Practice Question]** The work done by a uniform static magnetic field of $2\text{ T}$ on a charge of $5\ \mu\text{C}$ completing one full circular orbit of radius $10\text{ cm}$ at speed $10^{5}\text{ m/s}$ is:
   a) $10^{-6}\text{ J}$
   b) $2\pi \times 10^{-6}\text{ J}$
   c) $0.1\text{ J}$
   d) Zero

#### Answer Key (Topic 13.2)
1. d
2. b
3. c
4. b
5. c
6. c
7. c
8. d
9. a
10. b
11. c
12. b
13. a
14. b
15. d

#### Step-by-Step Solutions (Topic 13.2)
1. **d:** $r = \frac{\sqrt{2mqV}}{qB} \implies r \propto \sqrt{m} \implies \frac{m_1}{m_2} = \left(\frac{r_1}{r_2}\right)^{2}$.
2. **b:** $B = \frac{2\pi m f}{q} = \frac{2 \times 3.14 \times 1.67 \times 10^{-27} \times 10^{7}}{1.6 \times 10^{-19}} \approx 0.655 \approx 0.66\text{ T}$.
3. **c:** Magnetic force is always perpendicular to velocity, so it does zero work and cannot change kinetic energy.
4. **b:** $r = \frac{mv}{qB} \propto \frac{v}{q}$. Ratio $\frac{r_1}{r_2} = \left(\frac{v_1}{v_2}\right)\left(\frac{q_2}{q_1}\right) = \left(\frac{2}{3}\right)\left(\frac{2}{1}\right) = \frac{4}{3}$.
5. **c:** A neutron has zero charge ($q = 0$), so $F_m = 0$ and it goes straight undeflected.
6. **c:** Velocity has both parallel (straight) and perpendicular (circular) components, combining into a **helix**.
7. **c:** $T = \frac{2\pi m}{qB}$ does not contain speed $v$.
8. **d:** For a particle entering along $+\hat{j}$ into $\vec{B} = -B\hat{k}$, $\vec{v} \times \vec{B} = -vB\hat{i}$ (to the left). Positive charges (proton on tighter track A, $\alpha$-particle on wider track B since $r = \frac{mv}{qB}$ is twice as large for $\alpha$) deflect left; the neutral neutron goes straight (C); the negatively charged electron experiences force to the **right** and follows track **D**.
9. **a:** $\vec{v} \times \vec{B} = (3\hat{i} + 4\hat{j}) \times (2\hat{i}) = -8\hat{k}$. Thus $F = q|\vec{v}\times\vec{B}| = (2 \times 10^{-6})(8) = 16\ \mu\text{N}$.
10. **b:** $r = \frac{\sqrt{2mK}}{qB} \propto \frac{\sqrt{m}}{q}$. For proton: $\frac{\sqrt{1}}{1} = 1$; deuteron: $\frac{\sqrt{2}}{1} = \sqrt{2}$; $\alpha$-particle: $\frac{\sqrt{4}}{2} = 1$. Ratio $= 1 : \sqrt{2} : 1$.
11. **c:** Electric force $+qE\hat{j}$ cancels magnetic force $q(v\hat{i} \times B\hat{k}) = -qvB\hat{j}$ when $v = \frac{E}{B} = \frac{100}{0.05} = 2000\text{ m/s}$.
12. **b:** Pitch is the axial distance travelled in one time period $T = \frac{2\pi m}{qB}$: $p = v_{\parallel}T = (v\cos\theta)\frac{2\pi m}{qB}$.
13. **a:** At exit radius $R$, $v_{\max} = \frac{qBR}{m}$, so $K_{\max} = \frac{1}{2}mv_{\max}^{2} = \frac{q^{2}B^{2}R^{2}}{2m}$.
14. **b:** $\vec{v}$ is north ($+\hat{j}$) and $\vec{B}$ is up ($+\hat{k}$), so $\vec{v} \times \vec{B} = +\hat{i}$ (east). Because the electron is negatively charged ($q = -e$), $\vec{F} = -e(\vec{v} \times \vec{B})$ points **west**.
15. **d:** Magnetic Lorentz force is always perpendicular to velocity ($\vec{F}_m \perp \vec{v}$), so instantaneous power $\vec{F}_m \cdot \vec{v} = 0$ and work done is identically zero.

---

## Topic 13.3: Force on a Current-Carrying Conductor and Force Between Two Parallel Conductors

### Full Detailed Explanation

#### Everyday Intuition
Since a current-carrying wire is full of moving electrons, placing that wire inside a magnetic field causes the entire wire to get pushed sideways! This is the exact principle behind every **electric motor** (fans, mixers, EVs). And if you place two current-carrying wires side by side, each wire sits in the other's magnetic field, so they either pull together or push apart!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Force on Conductor (F = BIl sinθ) &amp;amp; Two Parallel Current Wires" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u13t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u13t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u13t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u13t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u13t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Force on Conductor (F = BIl sinθ) &amp;amp; Two Parallel Current Wires</text>
  <!-- Same direction attract -->
  <line x1="120" y1="62" x2="120" y2="168" stroke="#2563EB" stroke-width="3" marker-start="url(#ab-u13t3)"/>
  <line x1="210" y1="62" x2="210" y2="168" stroke="#2563EB" stroke-width="3" marker-start="url(#ab-u13t3)"/>
  <line x1="120" y1="115" x2="155" y2="115" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ae-u13t3)"/>
  <line x1="210" y1="115" x2="175" y2="115" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ae-u13t3)"/>
  <text x="165" y="190" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Same I → ATTRACT</text>
  <line x1="320" y1="45" x2="320" y2="205" stroke="#64748B" stroke-dasharray="4,4"/>
  <!-- Opposite direction repel -->
  <line x1="425" y1="62" x2="425" y2="168" stroke="#DC2626" stroke-width="3" marker-start="url(#ar-u13t3)"/>
  <line x1="515" y1="62" x2="515" y2="168" stroke="#DC2626" stroke-width="3" marker-end="url(#ar-u13t3)"/>
  <line x1="425" y1="115" x2="380" y2="115" stroke="#B8860B" stroke-width="2.2" marker-end="url(#ag-u13t3)"/>
  <line x1="515" y1="115" x2="560" y2="115" stroke="#B8860B" stroke-width="2.2" marker-end="url(#ag-u13t3)"/>
  <text x="470" y="190" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">Opposite I → REPEL</text>
  <text x="320" y="209" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">F/L = μ₀I₁I₂ / (2πd)   ·   1 Ampere = 2 × 10⁻⁷ N/m at d = 1 m</text>
</svg>

1. **Force on a Straight Current-Carrying Conductor:**
$$\vec{F} = I (\vec{L} \times \vec{B}) \implies F = B I L \sin\theta$$
   - Direction is given by **Fleming's Left-Hand Rule** (Thumb = Force, Forefinger = Field $\vec{B}$, Middle finger = Current $I$).
   - **Closed loop in uniform $\vec{B}$:** Net force on ANY closed current loop in a uniform magnetic field is always **ZERO**!
2. **Force Between Two Long Parallel Current-Carrying Conductors:**
   - Separated by distance $d$, carrying currents $I_1$ and $I_2$, the **force per unit length** is:
$$\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}$$
   - **GOLDEN DIRECTION RULE:**
     * Currents in the **SAME direction** $\implies$ **ATTRACT** each other!
     * Currents in **OPPOSITE directions** $\implies$ **REPEL** each other!
3. **Definition of One Ampere:**
   - $1\text{ ampere}$ is that steady current which, when flowing in each of two infinitely long parallel straight conductors placed $1\text{ m}$ apart in vacuum, produces a force of **$2 \times 10^{-7}\text{ N/m}$** between them.

#### Formulas, Symbols & SI Units
- Force on conductor: $F = B I L \sin\theta$
- Force per unit length between parallel wires: $\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}$
- $L$: Length of conductor, SI unit is metre ($\text{m}$).
- $d$: Separation between parallel wires, SI unit is metre ($\text{m}$).

#### Common Mistakes & Traps
- **Trap 1:** Mixing up the attraction/repulsion rule with electrostatics! In electrostatics, like charges *repel*; in magnetism, **parallel currents (same direction) ATTRACT** and antiparallel currents **REPEL**!

#### AMUEEE Speed Shortcuts
- **Scaling Parallel Wire Force:** $\frac{F}{L} \propto \frac{I_1 I_2}{d}$. If one current doubles, reverses, and distance triples, $F' = -\frac{2}{3}F$.

---

### Solved Examples (Topic 13.3)

#### Example 1 (Basic Foundation)
**Question:** A $0.5\text{ m}$ wire carrying $4\text{ A}$ is placed perpendicular to a uniform magnetic field of $0.2\text{ T}$. Find the force on the wire.
**Solution:**
- Step 1: $F = B I L \sin 90^{\circ} = 0.2 \times 4 \times 0.5 = 0.4\text{ N}$.

#### Example 2 (Application)
**Question:** Two long parallel wires $10\text{ cm}$ apart carry $5\text{ A}$ and $10\text{ A}$ in the same direction. Find the force per unit length between them.
**Solution:**
- Step 1: $\frac{F}{L} = \frac{2 \times 10^{-7} \times 5 \times 10}{0.10} = 10^{-4}\text{ N/m}$ (attractive).

#### Example 3 (AMUEEE Entrance Level)
**Question:** A circular loop of radius $R$ carrying current $I$ is placed in a uniform magnetic field $B$. What is the net magnetic force on the loop?
**Solution:**
- Step 1: For any closed current loop in a uniform magnetic field, $\vec{F}_{\text{net}} = I\left(\oint d\vec{l}\right) \times \vec{B} = 0$.

#### Example 4 (Application)
**Question:** A rigid straight wire of length $0.4\text{ m}$ and mass $80\text{ g}$ carries a current of $5\text{ A}$ horizontally east. What minimum uniform magnetic field (magnitude and direction) must be applied so the wire stays suspended in air? ($g = 10\text{ m/s}^{2}$)
**Solution:**
- Step 1: For equilibrium, upward magnetic force must balance weight: $BIL = mg$.
- Step 2: $B = \frac{mg}{IL} = \frac{0.08 \times 10}{5 \times 0.4} = \frac{0.8}{2.0} = 0.4\text{ T}$.
- Step 3: For $\vec{F} = I(\vec{L} \times \vec{B})$ to point vertically upward when $\vec{L}$ points east, $\vec{B}$ must point **horizontally north**.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A long straight wire carries a current of $20\text{ A}$. A rectangular loop of width $10\text{ cm}$ and length $20\text{ cm}$ carrying $10\text{ A}$ lies in the same plane with its nearer long side parallel to the wire at a distance of $5\text{ cm}$. Find the magnitude and nature of the net magnetic force on the loop.
**Solution:**
- Step 1: Forces on the two $10\text{ cm}$ sides cancel by symmetry.
- Step 2: Near side ($r_1 = 0.05\text{ m}$, parallel current assumed same direction):
$$F_1 = \frac{\mu_0 I_1 I_2 L}{2\pi r_1} = \frac{2 \times 10^{-7} \times 20 \times 10 \times 0.20}{0.05} = 1.6 \times 10^{-4}\text{ N}\ (\text{attractive})$$
- Step 3: Far side ($r_2 = 0.05 + 0.10 = 0.15\text{ m}$, opposite current):
$$F_2 = \frac{2 \times 10^{-7} \times 20 \times 10 \times 0.20}{0.15} = \frac{1.6}{3} \times 10^{-4}\text{ N}\ (\text{repulsive})$$
- Step 4: Net force $= F_1 - F_2 = 1.6 \times 10^{-4}\left(1 - \frac{1}{3}\right) \approx 1.07 \times 10^{-4}\text{ N}$ towards the wire.

---

### "Try These" Questions (Topic 13.3)
1. **[AMUEEE 2017]** Two long conductors, separated by a distance $d$, carry currents $I_1$ and $I_2$ in the same direction. They exert a force $F$ on each other. Now the current in one of them is increased to two times and its direction is reversed. The distance is also increased to $3d$. The new value of force between them is:
   a) $-2F$
   b) $F/3$
   c) $-\frac{2F}{3}$
   d) $-\frac{F}{3}$

2. **[AMUEEE 2019]** When two parallel wires carry currents in the same direction:
   a) They attract each other
   b) They repel each other
   c) Magnetic forces on the two wires are perpendicular to each other
   d) They do not experience any magnetic force

3. **[AMUEEE 2026]** Two long, parallel wires are placed in free space along the x-axis and are separated by a distance $d$. Both wires carry a current $I_1$ in the same direction. The force per unit length between the wires is:
   a) $\frac{\mu_0 I_1^{2}}{2\pi d}$, attracting each other
   b) Attracting each other with an infinite force
   c) $\frac{\mu_0 I_1^{2}}{2\pi d}$, repelling each other
   d) $0$, as the wires are electrically neutral

4. **[Practice Question]** The force on a straight wire of length $L$ carrying current $I$ placed parallel to a uniform magnetic field $B$ is:
   a) $BIL$
   b) $BIL/2$
   c) Zero
   d) $2BIL$

5. **[Practice Question]** Two parallel beams of electrons moving in the same direction will:
   a) Attract each other magnetically and repel electrostatically
   b) Repel each other magnetically and attract electrostatically
   c) Attract both ways
   d) Experience zero force

6. **[Practice Question]** The definition of one ampere is based on the force of $2 \times 10^{-7}\text{ N/m}$ between two parallel wires separated by:
   a) $1\text{ cm}$
   b) $1\text{ m}$
   c) $10\text{ m}$
   d) $1\text{ mm}$

7. **[Practice Question]** A $2\text{ m}$ wire carrying $5\text{ A}$ makes an angle of $30^{\circ}$ with a magnetic field of $0.4\text{ T}$. The force on it is:
   a) $4\text{ N}$
   b) $2\text{ N}$
   c) $2\sqrt{3}\text{ N}$
   d) $0\text{ N}$

8. **[AMUEEE Pattern Practice]** Three long straight parallel wires $A, B,$ and $C$ are placed in the same plane with equal spacing $d = 10\text{ cm}$ between adjacent wires. Wires $A$ and $C$ carry $10\text{ A}$ upward, while the middle wire $B$ carries $5\text{ A}$ upward. The net force per unit length on wire $B$ is:
   a) $10^{-4}\text{ N/m}$
   b) $2 \times 10^{-4}\text{ N/m}$
   c) $5 \times 10^{-5}\text{ N/m}$
   d) Zero

9. **[AMUEEE Pattern Practice]** A semicircular wire of radius $R$ carrying current $I$ is placed in a uniform magnetic field $B$ directed perpendicular to the plane of the semicircle. The magnitude of the net magnetic force on the semicircular wire is:
   a) $\pi I R B$
   b) $2 I R B$
   c) $I R B$
   d) Zero

10. **[Practice Question]** Two long parallel wires separated by $5\text{ cm}$ carry currents of $4\text{ A}$ and $6\text{ A}$ in **opposite** directions. The force per unit length between them is:
   a) $9.6 \times 10^{-5}\text{ N/m}$, repulsive
   b) $9.6 \times 10^{-5}\text{ N/m}$, attractive
   c) $4.8 \times 10^{-5}\text{ N/m}$, repulsive
   d) $2.4 \times 10^{-5}\text{ N/m}$, attractive

11. **[Practice Question]** A loose spiral spring hangs vertically from a ceiling with a light weight dipped in mercury. When a steady DC current is passed through the spring, the spring will:
   a) Stretch downward
   b) Compress (contract)
   c) Rotate continuously
   d) Remain unaffected

12. **[Practice Question]** Two long parallel wires carry currents in the same direction and attract each other with force $F$. If both currents are doubled and the separation between them is halved, the new force is:
   a) $2F$
   b) $4F$
   c) $8F$
   d) $16F$

13. **[Practice Question]** A square loop of side $a$ carrying current $I$ is placed completely inside a uniform magnetic field $B$. The net translational magnetic force on the loop is:
   a) $4 I a B$
   b) $2 I a B$
   c) $I a^{2} B$
   d) Zero

14. **[Practice Question]** A horizontal wire of mass per unit length $0.02\text{ kg/m}$ carries a current of $2\text{ A}$. What uniform horizontal magnetic field perpendicular to the wire supports it against gravity? ($g = 10\text{ m/s}^{2}$)
   a) $0.01\text{ T}$
   b) $0.1\text{ T}$
   c) $1.0\text{ T}$
   d) $0.4\text{ T}$

15. **[Practice Question]** Two parallel beams of **protons** moving side by side in the same direction at non-relativistic speeds will:
   a) Only repel due to both forces
   b) Experience attractive magnetic force and repulsive electric force, with net repulsion
   c) Experience net attraction
   d) Experience zero force

#### Answer Key (Topic 13.3)
1. c
2. a
3. a
4. c
5. a
6. b
7. b
8. d
9. b
10. a
11. b
12. c
13. d
14. b
15. b

#### Step-by-Step Solutions (Topic 13.3)
1. **c:** $F \propto \frac{I_1 I_2}{d}$. New force $F' = \frac{-2 I_1 I_2}{3d} = -\frac{2F}{3}$.
2. **a:** Parallel currents in the same direction attract each other.
3. **a:** $\frac{F}{L} = \frac{\mu_0 I_1^{2}}{2\pi d}$, attractive.
4. **c:** $\theta = 0^{\circ} \implies F = BIL\sin 0^{\circ} = 0$.
5. **a:** Moving electrons form parallel currents (magnetic attraction) while like charges repel electrostatically.
6. **b:** Standard SI definition of ampere uses $d = 1\text{ m}$.
7. **b:** $F = BIL\sin 30^{\circ} = 0.4 \times 5 \times 2 \times 0.5 = 2\text{ N}$.
8. **d:** Wire $A$ attracts $B$ to the left with force $\frac{\mu_0 (10)(5)}{2\pi d}$ and wire $C$ attracts $B$ to the right with equal force $\frac{\mu_0 (10)(5)}{2\pi d}$. By symmetry, the net force on $B$ is zero.
9. **b:** For any curved wire in a uniform magnetic field, the effective length vector $\vec{L}_{\text{eff}}$ is the straight displacement between its endpoints, which is the diameter $2R$. Thus $F = I(2R)B = 2IRB$.
10. **a:** $\frac{F}{L} = \frac{2 \times 10^{-7} \times 4 \times 6}{0.05} = 9.6 \times 10^{-5}\text{ N/m}$. Opposite currents **repel**.
11. **b:** Adjacent coils carry parallel currents in the same direction, so they attract each other, causing the spring to compress.
12. **c:** $F \propto \frac{I_1 I_2}{d}$. New force $F' \propto \frac{(2I_1)(2I_2)}{d/2} = 8\frac{I_1 I_2}{d} = 8F$.
13. **d:** For any closed current loop in a uniform magnetic field, $\vec{F}_{\text{net}} = I(\oint d\vec{l}) \times \vec{B} = \vec{0}$.
14. **b:** $BI = (m/L)g \implies B = \frac{0.02 \times 10}{2} = 0.1\text{ T}$.
15. **b:** Parallel moving positive charges exert magnetic attraction ($\propto v^{2}/c^{2}$) and electrostatic repulsion. For non-relativistic speeds ($v \ll c$), $F_e \gg F_m$, so the net force is repulsive.

---

## Topic 13.4: Torque on a Current Loop, Moving Coil Galvanometer, and Conversion to Ammeter & Voltmeter

### Full Detailed Explanation

#### Everyday Intuition
Although a closed current loop in a uniform magnetic field feels zero net force, the forces on its opposite sides push in opposite directions—creating a twisting **Torque**! That twist is used inside a **Moving Coil Galvanometer** to measure tiny electric currents. By adding a tiny parallel resistor (**Shunt**), we turn it into an **Ammeter**; by adding a huge series resistor, we turn it into a **Voltmeter**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Galvanometer Conversion: Ammeter (Low Shunt S) vs Voltmeter (High R)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u13t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u13t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u13t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u13t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u13t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Galvanometer Conversion: Ammeter (Low Shunt S) vs Voltmeter (High R)</text>
  <!-- Ammeter -->
  <text x="165" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Ammeter (Parallel Shunt S)</text>
  <line x1="60" y1="112" x2="105" y2="112" stroke="currentColor" stroke-width="2"/>
  <line x1="105" y1="84" x2="105" y2="140" stroke="currentColor" stroke-width="2"/>
  <line x1="105" y1="84" x2="225" y2="84" stroke="currentColor" stroke-width="2"/>
  <line x1="105" y1="140" x2="225" y2="140" stroke="currentColor" stroke-width="2"/>
  <line x1="225" y1="84" x2="225" y2="140" stroke="currentColor" stroke-width="2"/>
  <line x1="225" y1="112" x2="270" y2="112" stroke="currentColor" stroke-width="2"/>
  <circle cx="165" cy="84" r="14" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.8"/>
  <text x="165" y="88" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">G</text>
  <rect x="143" y="128" width="44" height="24" rx="4" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="165" y="144" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">S (low)</text>
  <text x="165" y="182" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">S = I_g · G / (I − I_g)</text>
  <text x="165" y="200" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Connected in SERIES · Ideal R = 0</text>
  <line x1="320" y1="45" x2="320" y2="205" stroke="#64748B" stroke-dasharray="4,4"/>
  <!-- Voltmeter -->
  <text x="480" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">Voltmeter (Series High R)</text>
  <line x1="365" y1="112" x2="415" y2="112" stroke="currentColor" stroke-width="2"/>
  <circle cx="430" cy="112" r="15" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.8"/>
  <text x="430" y="116" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">G</text>
  <line x1="445" y1="112" x2="495" y2="112" stroke="currentColor" stroke-width="2"/>
  <rect x="495" y="99" width="60" height="26" rx="4" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.8"/>
  <text x="525" y="116" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">R (high)</text>
  <line x1="555" y1="112" x2="598" y2="112" stroke="currentColor" stroke-width="2"/>
  <text x="480" y="182" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">R = (V / I_g) − G</text>
  <text x="480" y="200" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Connected in PARALLEL · Ideal R = ∞</text>
</svg>

1. **Torque on a Current Loop ($N$ turns, area $A$, current $I$):**
$$\tau = N I A B \sin\theta$$
   - **CRITICAL:** Here $\theta$ is the angle between the **normal to the plane of the coil** (area vector $\vec{A}$) and $\vec{B}$.
   - If $\vec{B}$ lies **in the plane of the coil**, then $\theta = 90^{\circ}$ and torque is **maximum**: $\tau_{\max} = N I A B$!
2. **Moving Coil Galvanometer (MCG):**
   - Uses a **radial magnetic field** (curved magnet poles + soft iron core) so $\theta = 90^{\circ}$ always and $\tau = NIAB$ is directly proportional to current $I$.
   - Restoring spring torque $= k\phi \implies NIAB = k\phi \implies I \propto \phi$.
   - **Current Sensitivity:** $S_I = \frac{\phi}{I} = \frac{NAB}{k}$.
   - **Voltage Sensitivity:** $S_V = \frac{\phi}{V} = \frac{NAB}{kR}$.
3. **Conversion of Galvanometer ($G$, full-scale current $I_g$):**
   - **Into an Ammeter (range $I$):** Connect a **very small resistance $S$ (Shunt) in PARALLEL**:
$$S = \frac{I_g G}{I - I_g}$$
     *(Ideal ammeter has **zero** resistance.)*
   - **Into a Voltmeter (range $V$):** Connect a **very large resistance $R$ in SERIES**:
$$R = \frac{V}{I_g} - G$$
     *(Ideal voltmeter has **infinite** resistance.)*

#### Formulas, Symbols & SI Units
- Torque on current loop: $\tau = N I A B \sin\theta$
- Shunt for ammeter: $S = \frac{I_g G}{I - I_g}$
- Series resistance for voltmeter: $R = \frac{V}{I_g} - G$
- $G$: Galvanometer resistance, SI unit is ohm ($\Omega$).
- $I_g$: Full-scale deflection current of galvanometer, SI unit is ampere ($\text{A}$).

#### Common Mistakes & Traps
- **Trap 1:** Confusing ammeter and voltmeter conversions! Remember: **A**mmeter = **P**arallel low shunt (**AP**); **V**oltmeter = **S**eries high resistance (**VS**).
- **Trap 2:** Putting $\theta = 0^{\circ}$ when the problem says "magnetic field $B$ is in the plane of the coil"! **Correction:** Plane parallel to $B$ means normal is **perpendicular** to $B$ ($\theta = 90^{\circ} \implies \tau = NIAB$).

#### AMUEEE Speed Shortcuts
- **Equilateral Triangle Area:** $A = \frac{\sqrt{3}}{4} l^{2}$. In a field $B$ in its plane, $\tau = \frac{\sqrt{3}}{4} B I l^{2}$.

---

### Solved Examples (Topic 13.4)

#### Example 1 (Basic Foundation)
**Question:** A rectangular coil of $50$ turns and area $0.02\text{ m}^{2}$ carries $2\text{ A}$ in a uniform field of $0.5\text{ T}$ parallel to its plane. Find the torque on it.
**Solution:**
- Step 1: $\tau = NIAB = 50 \times 2 \times 0.02 \times 0.5 = 1\text{ N}\cdot\text{m}$.

#### Example 2 (Application)
**Question:** A galvanometer of resistance $20\ \Omega$ gives full-scale deflection for $5\text{ mA}$. How will you convert it into a voltmeter of range $10\text{ V}$?
**Solution:**
- Step 1: $R = \frac{V}{I_g} - G = \frac{10}{5 \times 10^{-3}} - 20 = 2000 - 20 = 1980\ \Omega$ in series.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A galvanometer of resistance $99\ \Omega$ requires $1\text{ mA}$ for full-scale deflection. What shunt is needed to measure up to $100\text{ mA}$?
**Solution:**
- Step 1: $S = \frac{I_g G}{I - I_g} = \frac{1 \times 99}{100 - 1} = \frac{99}{99} = 1\ \Omega$ in parallel.

#### Example 4 (Application)
**Question:** A galvanometer coil has resistance $G = 30\ \Omega$ and shows full-scale deflection at $I_g = 2\text{ mA}$. Calculate the series resistance needed to convert it into a voltmeter reading up to $10\text{ V}$.
**Solution:**
- Step 1: Total resistance required:
$$R_{\text{total}} = \frac{V}{I_g} = \frac{10}{2 \times 10^{-3}} = 5000\ \Omega$$
- Step 2: Series multiplier resistance:
$$R_s = R_{\text{total}} - G = 5000 - 30 = 4970\ \Omega$$

#### Example 5 (AMUEEE Entrance Level)
**Question:** A galvanometer of resistance $G = 100\ \Omega$ is shunted with a resistance $S = 25\ \Omega$ to convert it into an ammeter. What fraction of the total current passes through the galvanometer, and what is the effective resistance of the ammeter?
**Solution:**
- Step 1: Since $G$ and $S$ are in parallel, $I_g G = (I - I_g)S \implies \frac{I_g}{I} = \frac{S}{G + S}$.
- Step 2: Substituting:
$$\frac{I_g}{I} = \frac{25}{100 + 25} = \frac{1}{5} = 20\%$$
- Step 3: Effective resistance $R_A = \frac{GS}{G + S} = \frac{100 \times 25}{125} = 20\ \Omega$.

---

### "Try These" Questions (Topic 13.4)
1. **[AMUEEE 2015]** A triangular loop of side $l$ carries a current $i$. It is placed in a magnetic field $B$, such that the plane of the loop is in the direction of $B$. The torque on the loop is:
   a) $i B l$
   b) $i^{2} B l$
   c) $\frac{\sqrt{3}}{4} B i l^{2}$
   d) Infinity

2. **[AMUEEE 2019]** A $50\ \Omega$ galvanometer gets full-scale deflection when a current of $0.01\text{ A}$ passes through the coil. When it is converted to a $10\text{ A}$ ammeter, the shunt resistance is:
   a) $0.01\ \Omega$
   b) $0.05\ \Omega$
   c) $2000\ \Omega$
   d) $5000\ \Omega$

3. **[AMUEEE 2020]** A coil in the shape of an equilateral triangle of side $l$ is suspended between two pole pieces of a permanent magnet, such that magnetic field $B$ is in the plane of the coil. If due to a current $I$ in the triangle, a torque $\tau$ acts on it, the side $l$ of the triangle is:
   a) $2\left(\frac{\tau}{\sqrt{3} B I}\right)^{1/2}$
   b) $\frac{2}{\sqrt{3}}\left(\frac{\tau}{BI}\right)$
   c) $2\left(\frac{\tau}{BI}\right)^{1/2}$
   d) $\frac{1}{\sqrt{3}}\frac{\tau}{BI}$

4. **[Practice Question]** To convert a moving coil galvanometer into an ammeter, we connect:
   a) A high resistance in series
   b) A low resistance in series
   c) A low resistance in parallel
   d) A high resistance in parallel

5. **[Practice Question]** The resistance of an ideal voltmeter is:
   a) Zero
   b) Very small
   c) Infinite
   d) $100\ \Omega$

6. **[Practice Question]** In a moving coil galvanometer, the magnetic field is made radial so that:
   a) Torque is always zero
   b) The deflection is directly proportional to current (linear scale)
   c) Resistance becomes zero
   d) Sensitivity decreases

7. **[Practice Question]** If the number of turns in a galvanometer coil is doubled (keeping $A, B, k$ constant), its current sensitivity becomes:
   a) Half
   b) Double
   c) Four times
   d) Unchanged

8. **[AMUEEE Pattern Practice]** To extend the range of an ammeter from $I$ to $nI$, if the original galvanometer has resistance $G$, the required shunt resistance $S$ is:
   a) $G(n - 1)$
   b) $\frac{G}{n - 1}$
   c) $\frac{G}{n}$
   d) $nG$

9. **[AMUEEE Pattern Practice]** A rectangular coil of $20$ turns, sides $10\text{ cm} \times 5\text{ cm}$, carries $2\text{ A}$ in a uniform magnetic field of $0.5\text{ T}$. If the **plane of the coil makes an angle of $30^{\circ}$** with the magnetic field, the torque on the coil is:
   a) $0.05\text{ N}\cdot\text{m}$
   b) $0.0866\text{ N}\cdot\text{m}$
   c) $0.10\text{ N}\cdot\text{m}$
   d) $0.50\text{ N}\cdot\text{m}$

10. **[Practice Question]** To convert a moving coil galvanometer into a voltmeter, we connect:
   a) A low resistance in parallel
   b) A high resistance in series
   c) A low resistance in series
   d) A high resistance in parallel

11. **[Practice Question]** A galvanometer of resistance $G = 20\ \Omega$ gives full-scale deflection for $10\text{ mA}$. To convert it into a voltmeter of range $2\text{ V}$, the required series resistance is:
   a) $180\ \Omega$
   b) $200\ \Omega$
   c) $1980\ \Omega$
   d) $20\ \Omega$

12. **[Practice Question]** If the resistance of a galvanometer coil is doubled when its number of turns $N$ is doubled (keeping $A, B, k$ constant), then its **voltage sensitivity**:
   a) Becomes double
   b) Becomes half
   c) Remains unchanged
   d) Becomes four times

13. **[Practice Question]** A voltmeter $V_1$ has resistance $1000\ \Omega$ and range $10\text{ V}$. To increase its range to $100\text{ V}$, the additional resistance to be put in series is:
   a) $900\ \Omega$
   b) $9000\ \Omega$
   c) $10000\ \Omega$
   d) $11000\ \Omega$

14. **[Practice Question]** In a moving coil galvanometer, the soft iron cylindrical core is placed inside the coil mainly to:
   a) Decrease the resistance of the coil
   b) Make the magnetic field stronger and radial
   c) Increase the spring constant $k$
   d) Prevent eddy currents

15. **[Practice Question]** The torque acting on a current loop of magnetic moment $\vec{m}$ placed in a uniform magnetic field $\vec{B}$ is maximum when the angle between $\vec{m}$ and $\vec{B}$ is:
   a) $0^{\circ}$
   b) $45^{\circ}$
   c) $90^{\circ}$
   d) $180^{\circ}$

#### Answer Key (Topic 13.4)
1. c
2. b
3. a
4. c
5. c
6. b
7. b
8. b
9. b
10. b
11. a
12. c
13. b
14. b
15. c

#### Step-by-Step Solutions (Topic 13.4)
1. **c:** Area of equilateral triangle $= \frac{\sqrt{3}}{4}l^{2}$. Since $B$ is in the plane ($\theta = 90^{\circ}$), $\tau = i A B = \frac{\sqrt{3}}{4} B i l^{2}$.
2. **b:** $S = \frac{I_g G}{I - I_g} = \frac{0.01 \times 50}{10 - 0.01} = \frac{0.5}{9.99} \approx 0.05\ \Omega$.
3. **a:** $\tau = I\left(\frac{\sqrt{3}}{4}l^{2}\right)B \implies l^{2} = \frac{4\tau}{\sqrt{3}BI} \implies l = 2\left(\frac{\tau}{\sqrt{3}BI}\right)^{1/2}$.
4. **c:** Low resistance (shunt) in parallel bypasses excess current.
5. **c:** An ideal voltmeter draws zero current, requiring infinite resistance.
6. **b:** Radial field keeps $\theta = 90^{\circ}$ at all angles, making $I \propto \phi$.
7. **b:** $S_I = \frac{NAB}{k} \propto N$, so doubling $N$ doubles current sensitivity.
8. **b:** $S = \frac{I_g G}{I_{\text{new}} - I_g} = \frac{IG}{nI - I} = \frac{G}{n - 1}$.
9. **b:** Torque $\tau = NIAB\cos\alpha$, where $\alpha = 30^{\circ}$ is the angle between the **plane** and $\vec{B}$ ($\theta = 60^{\circ}$ between normal and $\vec{B}$). $A = 0.005\text{ m}^{2}$, so $\tau = 20 \times 2 \times 0.005 \times 0.5 \times \cos 30^{\circ} = 0.1 \times \frac{\sqrt{3}}{2} \approx 0.0866\text{ N}\cdot\text{m}$.
10. **b:** A voltmeter is connected in parallel across a component and must draw negligible current, so a high resistance $R_s$ is placed in series with the galvanometer.
11. **a:** $R_s = \frac{V}{I_g} - G = \frac{2}{0.01} - 20 = 200 - 20 = 180\ \Omega$.
12. **c:** Voltage sensitivity $S_V = \frac{S_I}{R} = \frac{NAB}{kR}$. If both $N$ and $R$ double, $S_V$ remains unchanged.
13. **b:** New range is $n = 10$ times the old range, so extra series resistance $= (n - 1)R_V = 9 \times 1000 = 9000\ \Omega$.
14. **b:** Soft iron concentrates magnetic flux (stronger $B$) and, with concave pole pieces, produces a radial magnetic field so torque $\tau = NIAB$ is constant across deflections.
15. **c:** $\tau = mB\sin\theta$, which attains its maximum value $mB$ when $\theta = 90^{\circ}$ (plane of the loop parallel to $\vec{B}$).

---

## Topic 13.5: Magnetic Dipole, Revolving Electron, Bar Magnet, and Earth's Magnetism

### Full Detailed Explanation

#### Everyday Intuition
Every circular current loop behaves like a tiny **bar magnet** with a North pole on one face and a South pole on the other! Even an electron orbiting an atom's nucleus is a tiny current loop—which is where all magnetism in iron and bar magnets originally comes from. And our planet Earth itself acts like a giant bar magnet, guiding compass needles!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Earth&apos;s Magnetic Field Components (B_H, B_V, Dip Angle δ) &amp;amp; Bar Magnet" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u13t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u13t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u13t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u13t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u13t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Earth&apos;s Magnetic Field Components (B_H, B_V, Dip Angle δ) &amp;amp; Bar Magnet</text>
  <!-- Dip triangle -->
  <circle cx="110" cy="70" r="4" fill="currentColor"/>
  <line x1="110" y1="70" x2="265" y2="70" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ab-u13t5)"/>
  <line x1="110" y1="70" x2="110" y2="178" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-u13t5)"/>
  <line x1="110" y1="70" x2="265" y2="178" stroke="#B8860B" stroke-width="2.6" marker-end="url(#ag-u13t5)"/>
  <path d="M 162 70 A 52 52 0 0 1 152 100" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="172" y="92" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">δ (Dip)</text>
  <text x="190" y="60" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">B_H = B cos δ</text>
  <text x="102" y="130" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#DC2626">B_V = B sin δ</text>
  <text x="195" y="148" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">B_net</text>
  <text x="180" y="204" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">tan δ = B_V / B_H · Equator δ=0°, Pole δ=90°</text>
  <!-- Bar magnet -->
  <rect x="375" y="88" width="90" height="44" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="1.8"/>
  <rect x="465" y="88" width="90" height="44" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.8"/>
  <text x="420" y="115" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="#DC2626">N</text>
  <text x="510" y="115" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="#2563EB">S</text>
  <text x="465" y="158" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">M = m·(2l) = NIA</text>
  <text x="465" y="178" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">B_axial = 2 · B_equatorial · τ = MB sinθ</text>
  <text x="465" y="198" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#0F9D58">Bohr Magneton μ_B = eh/(4πm_e)</text>
</svg>

1. **Current Loop as a Magnetic Dipole:**
   - Magnetic dipole moment: $\vec{M} = N I \vec{A}$ (SI unit: $\text{A}\cdot\text{m}^{2}$ or $\text{J/T}$).
   - **Revolving electron** (radius $r$, speed $v$, orbital angular momentum $L = mvr$):
     * Equivalent current $I = \frac{ev}{2\pi r} \implies M = I(\pi r^{2}) = \frac{evr}{2} = \frac{e}{2m} L$.
     * For first Bohr orbit ($L = \frac{h}{2\pi}$): **Bohr Magneton** $\mu_B = \frac{eh}{4\pi m} = 9.27 \times 10^{-24}\text{ A}\cdot\text{m}^{2}$.
2. **Bar Magnet (Magnetic Dipole Moment $M = m \cdot 2l$):**
   - **Axial field ($r \gg l$):** $B_{\text{axial}} = \frac{\mu_0}{4\pi}\frac{2M}{r^{3}}$.
   - **Equatorial field ($r \gg l$):** $B_{\text{eq}} = \frac{\mu_0}{4\pi}\frac{M}{r^{3}}$.
   - **Torque in uniform $\vec{B}$:** $\tau = M B \sin\theta$.
   - **Potential Energy:** $U = -M B \cos\theta$. Work to rotate from $\theta_1$ to $\theta_2$: $W = MB(\cos\theta_1 - \cos\theta_2)$.
   - **Force between two small bar magnets** along the same axis: $F \propto \frac{1}{r^{4}}$.
   - **Oscillation in uniform $B$ (Vibration Magnetometer):** $T = 2\pi\sqrt{\frac{I}{MB}}$.
3. **Earth's Magnetic Field & Magnetic Elements:**
   - **Magnetic Declination ($\theta$):** Angle between Geographic Meridian and Magnetic Meridian.
   - **Angle of Dip / Inclination ($\delta$):** Angle made by Earth's total field $\vec{B}$ with the horizontal.
     * At **magnetic equator**: $\delta = 0^{\circ}$ ($B_V = 0, B_H = B$).
     * At **magnetic poles**: $\delta = 90^{\circ}$ ($B_H = 0, B_V = B$).
   - **Horizontal & Vertical Components:**
$$B_H = B\cos\delta, \quad B_V = B\sin\delta \implies \tan\delta = \frac{B_V}{B_H}$$

#### Formulas, Symbols & SI Units
- Magnetic moment of loop: $M = N I A$
- Torque & Work on dipole: $\tau = MB\sin\theta$, $W = MB(\cos\theta_1 - \cos\theta_2)$
- Earth's field components: $B_H = B\cos\delta$, $B_V = B\sin\delta$, $B = \sqrt{B_H^{2} + B_V^{2}}$
- $M$: Magnetic dipole moment, SI unit is $\text{A}\cdot\text{m}^{2}$ (or $\text{J/T}$).
- $\delta$: Angle of dip, SI unit is radian (or degrees).

#### Common Mistakes & Traps
- **Trap 1:** Thinking magnetic field lines start at North and end at South like electric field lines. **Correction:** Inside the magnet, magnetic field lines go from **South to North**, so magnetic field lines ALWAYS form **closed continuous loops**!
- **Trap 2:** Forgetting that the force between two small bar magnets falls off as **$1/r^{4}$** (NOT $1/r^{2}$!).

#### AMUEEE Speed Shortcuts
- **Cutting a Magnet Along Length into $n$ Equal Parts:** Each part has length $l/n$, mass $m/n$, magnetic moment $M' = M/n$, and moment of inertia $I' = \frac{I}{n^{3}}$. Stacking all $n$ parts together gives $M_{\text{net}} = M$ and $I_{\text{net}} = \frac{I}{n^{2}}$, so new time period:
$$T' = \frac{T}{n}$$

---

### Solved Examples (Topic 13.5)

#### Example 1 (Basic Foundation)
**Question:** A circular loop of radius $0.1\text{ m}$ carries a current of $5\text{ A}$. Find its magnetic dipole moment.
**Solution:**
- Step 1: $M = I A = 5 \times \pi(0.1)^{2} = 0.05\pi \approx 0.157\text{ A}\cdot\text{m}^{2}$.

#### Example 2 (Application)
**Question:** At a certain place, the horizontal and vertical components of Earth's magnetic field are equal. Find the angle of dip.
**Solution:**
- Step 1: $\tan\delta = \frac{B_V}{B_H} = 1 \implies \delta = 45^{\circ}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A bar magnet of magnetic moment $2\text{ A}\cdot\text{m}^{2}$ is aligned parallel to a uniform field of $0.5\text{ T}$. Find the work done to turn it through $60^{\circ}$.
**Solution:**
- Step 1: $W = MB(1 - \cos 60^{\circ}) = 2 \times 0.5 \times (1 - 0.5) = 0.5\text{ J}$.

#### Example 4 (Application)
**Question:** A bar magnet of magnetic moment $M = 1.5\text{ A}\cdot\text{m}^{2}$ lies in a uniform horizontal magnetic field $B = 0.22\text{ T}$. Calculate the work done in turning the magnet from its stable equilibrium ($\theta = 0^{\circ}$) to its unstable equilibrium ($\theta = 180^{\circ}$).
**Solution:**
- Step 1: Work done $W = MB(\cos\theta_1 - \cos\theta_2)$.
- Step 2: $W = (1.5)(0.22)(\cos 0^{\circ} - \cos 180^{\circ}) = 0.33 \times (1 - (-1)) = 0.66\text{ J}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A thin bar magnet oscillates in a vibration magnetometer with a time period of $4\text{ s}$. It is cut into two equal halves **perpendicular** to its length, and one piece is allowed to oscillate in the same field. Find the new time period.
**Solution:**
- Step 1: For a thin bar of mass $m$ and length $L$: $I = \frac{mL^{2}}{12}$, $M = q_m L$, and $T = 2\pi\sqrt{\frac{I}{MB}}$.
- Step 2: Cutting perpendicular to length halves both $m$ and $L$, keeping pole strength $q_m$ unchanged:
  - $M' = q_m(L/2) = \frac{M}{2}$.
  - $I' = \frac{(m/2)(L/2)^{2}}{12} = \frac{I}{8}$.
- Step 3: New period:
$$T' = 2\pi\sqrt{\frac{I/8}{(M/2)B}} = \frac{1}{2}T = \frac{4}{2} = 2\text{ s}$$

---

### "Try These" Questions (Topic 13.5)
1. **[AMUEEE 2015]** A magnetic needle lying parallel to a magnetic field requires $W$ units of work to turn it through $60^{\circ}$. The torque needed to maintain the needle in this position will be:
   a) $\sqrt{3}\,W$
   b) $W$
   c) $\frac{\sqrt{3}}{2}W$
   d) $2W$

2. **[AMUEEE 2020]** The length of a magnet is large compared to its width and breadth. The time period of its oscillation in a vibration magnetometer is $2\text{ s}$. The magnet is cut along its length into three equal parts and the three parts are then placed on each other with their like poles together. The time period of this combination will be:
   a) $2\text{ s}$
   b) $2/3\text{ s}$
   c) $2\sqrt{3}\text{ s}$
   d) $2/\sqrt{3}\text{ s}$

3. **[AMUEEE 2023]** Force between two identical small bar magnets whose centres are $r$ metres apart is $4.8\text{ N}$ (when their axes are in the same line). If the separation is increased to $2r$ metres, the force between them is reduced to:
   a) $2.4\text{ N}$
   b) $1.2\text{ N}$
   c) $0.6\text{ N}$
   d) $0.3\text{ N}$

4. **[Practice Question]** The angle of dip at the Earth's magnetic poles is:
   a) $0^{\circ}$
   b) $45^{\circ}$
   c) $60^{\circ}$
   d) $90^{\circ}$

5. **[Practice Question]** The ratio of magnetic field on the axial line to that on the equatorial line of a short bar magnet at the same distance is:
   a) $1 : 1$
   b) $2 : 1$
   c) $1 : 2$
   d) $4 : 1$

6. **[Practice Question]** The magnetic dipole moment of an electron revolving in a circular orbit of radius $r$ with speed $v$ is:
   a) $evr$
   b) $\frac{evr}{2}$
   c) $\frac{ev}{2\pi r}$
   d) $2evr$

7. **[Practice Question]** A current-carrying solenoid behaves like a:
   a) Point charge
   b) Bar magnet
   c) Capacitor
   d) Resistor

8. **[AMUEEE Pattern Practice]** At a certain place, the vertical component of Earth's magnetic field is $\sqrt{3}$ times the horizontal component. The angle of dip at that place is:
   a) $30^{\circ}$
   b) $45^{\circ}$
   c) $60^{\circ}$
   d) $90^{\circ}$

9. **[AMUEEE Pattern Practice]** The magnetic field on the axial line of a short bar magnet at a distance of $20\text{ cm}$ is $B$. At what distance on the **equatorial** line is the field magnitude also $B$?
   a) $20\text{ cm}$
   b) $20 \times 2^{-1/3}\text{ cm}$
   c) $20 \times 2^{1/3}\text{ cm}$
   d) $10\text{ cm}$

10. **[Practice Question]** If the true angle of dip at a place is $\delta$ and the apparent dips in two mutually perpendicular vertical planes are $\delta_1$ and $\delta_2$, then:
   a) $\tan^{2}\delta = \tan^{2}\delta_1 + \tan^{2}\delta_2$
   b) $\cot^{2}\delta = \cot^{2}\delta_1 + \cot^{2}\delta_2$
   c) $\sin^{2}\delta = \sin^{2}\delta_1 + \sin^{2}\delta_2$
   d) $\cos^{2}\delta = \cos^{2}\delta_1 + \cos^{2}\delta_2$

11. **[Practice Question]** The Bohr magneton $\mu_B$, which is the magnetic moment of an electron in the first Bohr orbit of hydrogen, equals:
   a) $\frac{eh}{2\pi m_e}$
   b) $\frac{eh}{4\pi m_e}$
   c) $\frac{e^{2}h}{4\pi m_e}$
   d) $\frac{4\pi m_e}{eh}$

12. **[Practice Question]** The magnetic field lines inside a bar magnet run from:
   a) North pole to South pole
   b) South pole to North pole
   c) Outward perpendicularly from the centre
   d) They do not exist inside the magnet

13. **[Practice Question]** A thin straight magnet of magnetic moment $M$ is bent into a semicircular arc of radius $R$. Its new magnetic moment is:
   a) $M$
   b) $\frac{2M}{\pi}$
   c) $\frac{M}{\pi}$
   d) $\frac{\pi M}{2}$

14. **[Practice Question]** At the Earth's magnetic equator, the angle of dip is:
   a) $0^{\circ}$
   b) $45^{\circ}$
   c) $60^{\circ}$
   d) $90^{\circ}$

15. **[Practice Question]** Two identical magnetic dipoles of magnetic moment $M$ each are placed at the same point with their axes perpendicular to each other. The resultant magnetic moment is:
   a) $2M$
   b) $\sqrt{2}\,M$
   c) $M$
   d) Zero

#### Answer Key (Topic 13.5)
1. a
2. b
3. d
4. d
5. b
6. b
7. b
8. c
9. b
10. b
11. b
12. b
13. b
14. a
15. b

#### Step-by-Step Solutions (Topic 13.5)
1. **a:** $W = MB(1 - \cos 60^{\circ}) = \frac{MB}{2} \implies MB = 2W$. Torque at $60^{\circ}$: $\tau = MB\sin 60^{\circ} = (2W)\frac{\sqrt{3}}{2} = \sqrt{3}\,W$.
2. **b:** Using the magnet-cutting shortcut for $n = 3$: $T' = \frac{T}{3} = \frac{2}{3}\text{ s}$.
3. **d:** Between two small dipoles, $F \propto \frac{1}{r^{4}}$. Doubling $r$ reduces force by $2^{4} = 16$: $F' = \frac{4.8}{16} = 0.3\text{ N}$.
4. **d:** At the magnetic poles, Earth's field is purely vertical, so $\delta = 90^{\circ}$.
5. **b:** $B_{\text{axial}} = 2 B_{\text{eq}}$, so ratio is $2 : 1$.
6. **b:** $M = I A = \left(\frac{ev}{2\pi r}\right)(\pi r^{2}) = \frac{evr}{2}$.
7. **b:** A current-carrying solenoid has North and South poles and identical field lines to a bar magnet.
8. **c:** $\tan\delta = \frac{B_V}{B_H} = \sqrt{3} \implies \delta = 60^{\circ}$.
9. **b:** Axial: $B = \frac{\mu_0}{4\pi}\frac{2M}{d_1^{3}}$; Equatorial: $B = \frac{\mu_0}{4\pi}\frac{M}{d_2^{3}}$. Equating gives $d_2^{3} = \frac{d_1^{3}}{2} \implies d_2 = 20 \times 2^{-1/3}\text{ cm}$.
10. **b:** Standard earth magnetism identity: $\cot\delta_1 = \frac{B_H\cos\alpha}{B_V}$ and $\cot\delta_2 = \frac{B_H\sin\alpha}{B_V}$. Squaring and adding gives $\cot^{2}\delta_1 + \cot^{2}\delta_2 = \cot^{2}\delta$.
11. **b:** $M = \frac{e}{2m_e}L$ and $L = \frac{h}{2\pi}$, giving $\mu_B = \frac{eh}{4\pi m_e} \approx 9.27 \times 10^{-24}\text{ J/T}$.
12. **b:** Magnetic field lines always form closed continuous loops: from N to S outside the magnet, and from S to N inside the magnet.
13. **b:** Original length $L = \pi R$, so $M = q_m L = q_m \pi R$. The straight distance between the poles of the semicircle is $2R$, so $M' = q_m(2R) = \frac{2M}{\pi}$.
14. **a:** At the magnetic equator, Earth's magnetic field is purely horizontal ($B_V = 0$), so $\tan\delta = 0 \implies \delta = 0^{\circ}$.
15. **b:** Magnetic moment is a vector; adding two equal perpendicular vectors gives $M_{\text{net}} = \sqrt{M^{2} + M^{2}} = \sqrt{2}\,M$.

---

## Topic 13.6: Dia-, Para-, and Ferromagnetic Substances, Electromagnets, and Permanent Magnets

### Full Detailed Explanation

#### Everyday Intuition
Bring a strong magnet near three things: an iron nail (snaps straight to the magnet!), an aluminium foil (barely attracted), and a piece of bismuth or copper (weakly pushed *away*!). Every material in the universe falls into one of these three magnetic families based on how its atomic electrons respond to an external magnetic field.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Magnetic Materials Comparison: Dia-, Para- &amp;amp; Ferromagnetic" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u13t6" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u13t6" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u13t6" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u13t6" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u13t6" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Magnetic Materials Comparison: Dia-, Para- &amp;amp; Ferromagnetic</text>
  <rect x="38" y="54" width="174" height="142" rx="8" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.6"/>
  <text x="125" y="78" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">Diamagnetic</text>
  <text x="125" y="102" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">χ &lt; 0 (small, neg.)</text>
  <text x="125" y="122" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">μ_r &lt; 1 · Indep. of T</text>
  <text x="125" y="144" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#DC2626">Weakly repelled by B</text>
  <text x="125" y="170" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Bi, Cu, H₂O, Au, N₂</text>
  <rect x="233" y="54" width="174" height="142" rx="8" fill="#B8860B" fill-opacity="0.08" stroke="#B8860B" stroke-width="1.6"/>
  <text x="320" y="78" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#B8860B">Paramagnetic</text>
  <text x="320" y="102" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">χ &gt; 0 (small, pos.)</text>
  <text x="320" y="122" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">μ_r &gt; 1 · χ = C/T (Curie)</text>
  <text x="320" y="144" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#0F9D58">Weakly attracted to B</text>
  <text x="320" y="170" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Al, Na, Pt, O₂, Cr</text>
  <rect x="428" y="54" width="174" height="142" rx="8" fill="#DC2626" fill-opacity="0.08" stroke="#DC2626" stroke-width="1.6"/>
  <text x="515" y="78" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">Ferromagnetic</text>
  <text x="515" y="102" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">χ ≫ 1 (very large)</text>
  <text x="515" y="122" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">χ = C/(T−T_c) above T_c</text>
  <text x="515" y="144" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#DC2626">Strongly attracted · Domains</text>
  <text x="515" y="170" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Fe, Co, Ni, Alnico</text>
</svg>

1. **Diamagnetic Substances** (Bismuth, Copper, Water, Gold, Lead, Silicon):
   - Weakly **repelled** by a magnet (move from stronger to weaker field).
   - Acquire feeble magnetization **opposite** to the applied field.
   - Magnetic susceptibility $\chi$ is **small and NEGATIVE** ($-1 \le \chi < 0$); relative permeability $\mu_r < 1$.
   - Independent of temperature.
2. **Paramagnetic Substances** (Aluminium, Sodium, Platinum, Oxygen, $\text{CuCl}_2$):
   - Weakly **attracted** by a magnet (move from weaker to stronger field).
   - $\chi$ is **small and POSITIVE** ($\chi > 0$); $\mu_r > 1$ (slightly).
   - Obey **Curie's Law**: $\chi \propto \frac{1}{T}$ (magnetism decreases as temperature rises).
3. **Ferromagnetic Substances** (Iron, Cobalt, Nickel, Gadolinium, Alnico):
   - **Strongly attracted** by a magnet (due to magnetic domains).
   - $\chi$ is **very large and POSITIVE** ($\chi \gg 1$); $\mu_r \gg 1$.
   - Above a critical temperature (**Curie Temperature $T_C$**), a ferromagnetic substance turns into a **paramagnetic** substance!
4. **Electromagnets vs. Permanent Magnets:**
   - **Electromagnets** (core material: **Soft Iron**): Need **high permeability**, **low retentivity**, and **low coercivity** (narrow hysteresis loop) so they magnetize strongly when current is ON and demagnetize instantly when current is OFF. Strength increases with current $I$, number of turns $n$, and soft iron core.
   - **Permanent Magnets** (material: **Steel, Alnico, Ticonal**): Need **high retentivity** and **high coercivity** (wide hysteresis loop) so they retain their magnetism permanently.

#### Formulas, Symbols & SI Units
- Relative permeability & susceptibility: $\mu_r = 1 + \chi$
- Curie's law: $\chi = \frac{C}{T}$
- $\chi$: Magnetic susceptibility (dimensionless).
- $\mu_r$: Relative permeability (dimensionless).

#### Common Mistakes & Traps
- **Trap 1:** Mixing up **Soft Iron** (Electromagnets: low retentivity, low coercivity) with **Steel** (Permanent magnets: high retentivity, high coercivity).

#### AMUEEE Speed Shortcuts
- **Susceptibility Sign Test:** $\chi < 0 \implies$ Diamagnetic; small $\chi > 0 \implies$ Paramagnetic; huge $\chi \gg 1 \implies$ Ferromagnetic.

---

### Solved Examples (Topic 13.6)

#### Example 1 (Basic Foundation)
**Question:** A material has magnetic susceptibility $\chi = -2 \times 10^{-5}$. Identify its type and find its relative permeability $\mu_r$.
**Solution:**
- Step 1: Negative $\chi$ means it is **Diamagnetic**.
- Step 2: $\mu_r = 1 + \chi = 1 - 0.00002 = 0.99998$.

#### Example 2 (Application)
**Question:** Why is soft iron preferred over steel for making the core of an electromagnet or transformer?
**Solution:**
- Step 1: Soft iron has high permeability, low retentivity, and low coercivity (small hysteresis energy loss per cycle).

#### Example 3 (AMUEEE Entrance Level)
**Question:** A paramagnetic sample has susceptibility $\chi_1$ at $300\text{ K}$. What will be its susceptibility at $600\text{ K}$?
**Solution:**
- Step 1: By Curie's law, $\chi \propto \frac{1}{T} \implies \chi_2 = \chi_1 \left(\frac{300}{600}\right) = \frac{\chi_1}{2}$.

#### Example 4 (Application)
**Question:** A solenoid has $1000\text{ turns/m}$ and carries a current of $2\text{ A}$. Its core is filled with a material of relative permeability $\mu_r = 400$. Find the magnetic intensity $H$, magnetic field $B$, and magnetisation $I_m$.
**Solution:**
- Step 1: Magnetising field intensity: $H = nI = 1000 \times 2 = 2000\text{ A/m}$.
- Step 2: Total magnetic field: $B = \mu_r \mu_0 H = 400 \times (4\pi \times 10^{-7}) \times 2000 \approx 1.005\text{ T}$.
- Step 3: Susceptibility $\chi = \mu_r - 1 = 399$, so magnetisation $I_m = \chi H = 399 \times 2000 = 7.98 \times 10^{5}\text{ A/m}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A paramagnetic salt obeys Curie's law and shows magnetisation $8\text{ A/m}$ in a magnetic field of $0.6\text{ T}$ at $4\text{ K}$. What will be its magnetisation in a field of $0.2\text{ T}$ at $16\text{ K}$?
**Solution:**
- Step 1: By Curie's law, $M = \frac{CB}{T} \implies M \propto \frac{B}{T}$.
- Step 2: Taking ratios:
$$\frac{M_2}{M_1} = \frac{B_2}{B_1} \cdot \frac{T_1}{T_2} = \frac{0.2}{0.6} \times \frac{4}{16} = \frac{1}{3} \times \frac{1}{4} = \frac{1}{12}$$
- Step 3: Hence $M_2 = \frac{8}{12} = \frac{2}{3}\text{ A/m} \approx 0.67\text{ A/m}$.

---

### "Try These" Questions (Topic 13.6)
1. **[AMUEEE 2017]** Substances which, when placed in a magnetic field, acquire feeble magnetisation in the direction opposite to that of the applied field are called:
   a) Diamagnetic substances
   b) Ferromagnetic substances
   c) Paramagnetic substances
   d) Ferrimagnetic substances

2. **[AMUEEE 2019]** Susceptibility of a diamagnetic substance is:
   a) Zero
   b) Negative
   c) Greater than 1
   d) Infinite

3. **[Practice Question]** Above the Curie temperature, a ferromagnetic substance becomes:
   a) Diamagnetic
   b) Paramagnetic
   c) Superconducting
   d) Non-conducting

4. **[Practice Question]** Which of the following is a ferromagnetic material?
   a) Copper
   b) Bismuth
   c) Nickel
   d) Aluminium

5. **[Practice Question]** The core of an electromagnet is made of soft iron because it has:
   a) High retentivity and high coercivity
   b) Low retentivity and low coercivity
   c) Low permeability and high coercivity
   d) Negative susceptibility

6. **[Practice Question]** According to Curie's law, the magnetic susceptibility of a paramagnetic substance is:
   a) Directly proportional to $T$
   b) Inversely proportional to $T$
   c) Independent of $T$
   d) Proportional to $T^{2}$

7. **[Practice Question]** A superconductor exhibits perfect diamagnetism (Meissner effect). Its magnetic susceptibility $\chi$ is:
   a) $0$
   b) $+1$
   c) $-1$
   d) $\infty$

8. **[AMUEEE Pattern Practice]** Which of the following is true for a **diamagnetic** material placed in a non-uniform magnetic field?
   a) It tends to move from weaker to stronger field region
   b) It tends to move from stronger to weaker field region
   c) Its susceptibility increases with temperature
   d) Its relative permeability is slightly greater than $1$

9. **[AMUEEE Pattern Practice]** A material has relative permeability $\mu_r = 1.0004$. This material is:
   a) Diamagnetic
   b) Paramagnetic
   c) Ferromagnetic
   d) Superconducting

10. **[AMUEEE Pattern Practice]** The area enclosed by a hysteresis loop ($B$-$H$ curve) represents:
   a) Energy stored per unit volume
   b) Magnetic susceptibility of the specimen
   c) Energy dissipated as heat per unit volume per cycle
   d) Retentivity of the specimen

11. **[Practice Question]** For which of the following substances is magnetic susceptibility independent of temperature?
   a) Paramagnetic
   b) Ferromagnetic
   c) Diamagnetic
   d) Ferrimagnetic

12. **[Practice Question]** The magnetic field lines are strongly expelled out of a material cooled below its critical temperature. This material is exhibiting:
   a) Hysteresis
   b) Meissner effect (superconductivity)
   c) Curie-Weiss transition
   d) Paramagnetic saturation

13. **[Practice Question]** Compared to soft iron, **steel** (used for permanent magnets) has:
   a) Lower coercivity and higher permeability
   b) Higher coercivity and larger hysteresis loop area
   c) Zero retentivity
   d) Negative susceptibility

14. **[Practice Question]** The SI unit of magnetic intensity $H$ and magnetisation $I_m$ is:
   a) Tesla ($\text{T}$)
   b) Weber ($\text{Wb}$)
   c) $\text{A/m}$
   d) $\text{J/T}$

15. **[Practice Question]** Which of the following is a **diamagnetic** substance?
   a) Aluminium
   b) Bismuth
   c) Oxygen (liquid)
   d) Nickel

#### Answer Key (Topic 13.6)
1. a
2. b
3. b
4. c
5. b
6. b
7. c
8. b
9. b
10. c
11. c
12. b
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 13.6)
1. **a:** Diamagnetic substances weakly oppose the applied magnetic field.
2. **b:** Diamagnetic susceptibility is small and negative.
3. **b:** Thermal agitation breaks ferromagnetic domains above $T_C$, turning it paramagnetic.
4. **c:** Iron, Cobalt, and Nickel are the three classic ferromagnetic elements.
5. **b:** Soft iron magnetizes easily and loses magnetism quickly (low retentivity & coercivity).
6. **b:** Curie's law: $\chi = C/T \propto 1/T$.
7. **c:** Inside a superconductor, $B = 0 \implies \mu_r = 0 \implies 1 + \chi = 0 \implies \chi = -1$.
8. **b:** Diamagnetic materials are weakly repelled by magnets and migrate from stronger to weaker regions of a non-uniform field. Their $\chi$ is small, negative, and temperature-independent.
9. **b:** Susceptibility $\chi = \mu_r - 1 = +0.0004$, which is small and positive — the hallmark of a **paramagnetic** material.
10. **c:** The area of the $B$-$H$ hysteresis loop equals the hysteresis energy loss per unit volume per complete cycle of magnetisation.
11. **c:** Diamagnetism originates from induced orbital dipole changes (Lenz's law) in atoms and does not depend on thermal agitation, so $\chi$ is independent of temperature.
12. **b:** Superconductors exhibit perfect diamagnetism ($\chi = -1, \mu_r = 0, B_{\text{in}} = 0$), known as the Meissner effect.
13. **b:** Permanent magnets must resist demagnetisation by stray fields and shocks, requiring high coercivity and high retentivity (larger hysteresis loop area).
14. **c:** Both $H = nI$ and $I_m = M/V$ have SI unit $\text{A/m}$.
15. **b:** Bismuth, copper, gold, water, and silicon are diamagnetic; aluminium and oxygen are paramagnetic; nickel is ferromagnetic.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2016]** An ion with a charge of $+3.2 \times 10^{-19}\text{ C}$ is in a region where a uniform electric field of $5 \times 10^{4}\text{ V/m}$ is perpendicular to a uniform magnetic field of $0.8\text{ T}$. If its acceleration is zero, then its speed must be:
   a) $0$
   b) $1.6 \times 10^{4}\text{ m/s}$
   c) $4.0 \times 10^{4}\text{ m/s}$
   d) $6.3 \times 10^{4}\text{ m/s}$

2. **[AMUEEE 2016]** Two circular coils 1 and 2 are made from the same wire, but the radius of the first coil is twice that of the second coil. What potential difference ratio ($V_1 / V_2$) should be applied across them so that the magnetic field at their centres is the same?
   a) $2$
   b) $3$
   c) $4$
   d) $6$

3. **[AMUEEE 2018]** Two long straight wires vertically pierce the plane of the paper at two vertices of an equilateral triangle of side $4\text{ cm}$. They each carry $2\text{ A}$ out of the paper. The magnetic field at the third vertex P has magnitude:
   a) $10^{-5}\text{ T}$
   b) $1.4 \times 10^{-5}\text{ T}$
   c) $1.7 \times 10^{-5}\text{ T}$
   d) $0.85 \times 10^{-5}\text{ T}$

4. **[AMUEEE 2018]** In a certain mass spectrometer, an ion beam passes through a velocity filter consisting of mutually perpendicular fields $E$ and $B$. The beam then enters a region of another magnetic field $B'$ perpendicular to the beam. The radius of curvature of the resulting ion beam is proportional to:
   a) $E B' / B$
   b) $B / B'$
   c) $B B' / E$
   d) $E / (B B')$

5. **[AMUEEE 2020]** Two straight long conductors AOB and COD are perpendicular to each other and carry currents $i_1$ and $i_2$. The magnitude of the magnetic induction at a point P at a distance $a$ from the point O in a direction perpendicular to the plane ABCD is:
   a) $\frac{\mu_0}{2\pi a}(i_1 + i_2)$
   b) $\frac{\mu_0}{2\pi a}(i_1 - i_2)$
   c) $\frac{\mu_0}{2\pi a}(i_1^{2} + i_2^{2})^{1/2}$
   d) $\frac{\mu_0}{2\pi a}\frac{i_1 i_2}{i_1 + i_2}$

6. **[AMUEEE 2021]** A current $I$ flows through a straight wire AB of finite length. The ends of the wire make angles $\theta_1$ and $\theta_2$ with the wire itself at point P (perpendicular distance $r$). The magnetic field at point P is:
   a) $\frac{\mu_0 I}{4\pi r}(\cos\theta_1 + \cos\theta_2)$
   b) $\frac{\mu_0 I}{4\pi r}(\sin\theta_1 + \sin\theta_2)$
   c) $\frac{\mu_0 I}{2\pi r}(\cos\theta_1 + \cos\theta_2)$
   d) $\frac{\mu_0 I}{2\pi r}(\sin\theta_1 + \sin\theta_2)$

7. **[AMUEEE 2021]** Two semi-infinitely long straight current-carrying conductors are held at right angles to each other along the positive x-axis and positive y-axis so that their common end lies at the origin. If current $I$ enters along $-x$ and leaves along $+y$, the magnetic field at point $P(a, b)$ is:
   a) $\frac{\mu_0 I}{4\pi ab}\left[\sqrt{a^{2} + b^{2}} + (a + b)\right]$
   b) $\frac{\mu_0 I}{4\pi (a^{2} + b^{2})}(a + b)$
   c) $\frac{\mu_0 I}{4\pi ab}\left[\sqrt{a^{2} + b^{2}} - (a + b)\right]$
   d) $\frac{\mu_0 I}{4\pi ab}(a + b)$

8. **[AMUEEE 2022]** A wire carrying current $I$ has two very long linear parts parallel to the x-axis (entering at $y = -R$ and leaving at $y = +R$) joined by a semicircular portion of radius $R$ lying in the y-z plane. The magnetic field at the origin $O$ is:
   a) $-\frac{\mu_0 I}{4\pi R}(\pi\hat{i} + 2\hat{k})$
   b) $\frac{\mu_0 I}{4\pi R}(\pi\hat{i} - 2\hat{k})$
   c) $\frac{\mu_0 I}{4\pi R}(\pi\hat{i} + 2\hat{k})$
   d) $-\frac{\mu_0 I}{4\pi R}(\pi\hat{i} - 2\hat{k})$

9. **[AMUEEE 2024]** A current of $2\text{ A}$ flows in an equilateral triangular loop of side $4\sqrt{3}\text{ cm}$. The magnetic field at the centroid $O$ of the triangle is:
   a) $4\sqrt{3} \times 10^{-4}\text{ T}$
   b) $4\sqrt{3} \times 10^{-5}\text{ T}$
   c) $\sqrt{3} \times 10^{-4}\text{ T}$
   d) $3\sqrt{3} \times 10^{-5}\text{ T}$

10. **[AMUEEE 2025]** The magnetic field due to a current in a straight wire segment of length $L$, at a point on its perpendicular bisector at a distance $r$ ($r \gg L$):
    a) Decreases as $\frac{1}{r}$
    b) Decreases as $\frac{1}{r^{2}}$
    c) Decreases as $\frac{1}{r^{3}}$
    d) Decreases as $\frac{1}{r^{4}}$

11. **[Practice Question]** A proton enters a uniform magnetic field directed into the page with velocity to the right. The magnetic force on the proton is directed:
    a) Upward
    b) Downward
    c) Into the page
    d) Out of the page

12. **[Practice Question]** An electron enters the same uniform magnetic field (into the page) with velocity to the right. The magnetic force on the electron is directed:
    a) Upward
    b) Downward
    c) Left
    d) Right

13. **[Practice Question]** The SI unit of magnetic dipole moment $M$ is:
    a) $\text{A}\cdot\text{m}$
    b) $\text{A}\cdot\text{m}^{2}$
    c) $\text{T}\cdot\text{m}$
    d) $\text{N/A}$

14. **[Practice Question]** A galvanometer of resistance $100\ \Omega$ gives full-scale deflection for $1\text{ mA}$. To convert it into a $10\text{ V}$ voltmeter, the series resistance required is:
    a) $9900\ \Omega$
    b) $10000\ \Omega$
    c) $900\ \Omega$
    d) $100\ \Omega$

15. **[Practice Question]** The horizontal component of Earth's magnetic field at a place is $0.3\text{ G}$ and the angle of dip is $60^{\circ}$. The total magnetic field of Earth at that place is:
    a) $0.3\text{ G}$
    b) $0.6\text{ G}$
    c) $0.15\text{ G}$
    d) $0.3\sqrt{3}\text{ G}$

16. **[Practice Question]** A circular coil of radius $R$ carries current $I$. The magnetic field at a point on its axis at distance $x = \sqrt{3}R$ from the centre is what fraction of the field at the centre?
    a) $1/2$
    b) $1/4$
    c) $1/8$
    d) $1/16$

17. **[Practice Question]** Which of the following cannot be accelerated by a cyclotron?
    a) Protons
    b) Deuterons
    c) $\alpha$-particles
    d) Neutrons

18. **[Practice Question]** A bar magnet of magnetic moment $M$ is cut into two equal halves along its length (parallel to the axis). The magnetic moment of each half is:
    a) $M$
    b) $M/2$
    c) $2M$
    d) $M/4$

19. **[Practice Question]** The magnetic field at the centre of a current-carrying circular loop of radius $R$ is $B$. If both the current and the radius are doubled, the new magnetic field is:
    a) $B$
    b) $2B$
    c) $4B$
    d) $B/2$

20. **[Practice Question]** The relation between relative permeability $\mu_r$ and magnetic susceptibility $\chi$ is:
    a) $\mu_r = \chi - 1$
    b) $\mu_r = 1 + \chi$
    c) $\mu_r = 1 - \chi$
    d) $\mu_r = \chi$

21. **[Practice Question]** Which of the following materials is best suited for making permanent magnets?
    a) Soft iron
    b) Alnico
    c) Copper
    d) Bismuth

22. **[Practice Question]** The magnetic flux through a closed surface is always:
    a) $\mu_0 I$
    b) $\frac{q}{\epsilon_0}$
    c) Zero
    d) Infinite

23. **[Practice Question]** An ideal ammeter has resistance equal to:
    a) Infinity
    b) Zero
    c) $1\ \Omega$
    d) $100\ \Omega$

24. **[Practice Question]** The potential energy of a magnetic dipole of moment $M$ placed perpendicular to a uniform magnetic field $B$ is:
    a) $-MB$
    b) $+MB$
    c) Zero
    d) $MB/2$

25. **[Practice Question]** A charged particle moves in a circular orbit of radius $r$ in a uniform magnetic field $B$. If its kinetic energy is doubled, the new radius becomes:
    a) $2r$
    b) $\sqrt{2}\,r$
    c) $r/2$
    d) $4r$

26. **[AMUEEE Pattern Practice]** A circular loop of radius $R$ carries current $I$. If a segment subtending angle $90^{\circ}$ at the centre is replaced by the remaining $270^{\circ}$ arc of uniform wire of the **same resistance per unit length** fed across the ends of the $90^{\circ}$ chord, the magnetic field at the centre is:
    a) $\frac{\mu_0 I}{2R}$
    b) $\frac{\mu_0 I}{4R}$
    c) Zero
    d) $\frac{\mu_0 I}{8R}$

27. **[AMUEEE Pattern Practice]** An electron accelerated from rest through a potential difference $V$ enters a uniform magnetic field $B$ perpendicularly and traces a circle of radius $r$. If $V$ is doubled and $B$ is halved, the new radius becomes:
    a) $r$
    b) $2r$
    c) $2\sqrt{2}\,r$
    d) $4r$

28. **[AMUEEE Pattern Practice]** A toroid has mean radius $20\text{ cm}$, $400$ turns, and carries a current of $5\text{ A}$. The magnetic field inside the core of the toroid is:
    a) $2 \times 10^{-3}\text{ T}$
    b) $4 \times 10^{-3}\text{ T}$
    c) $2\pi \times 10^{-3}\text{ T}$
    d) $10^{-3}\text{ T}$

29. **[AMUEEE Pattern Practice]** A proton moving with velocity $v$ enters a uniform magnetic field $B$ of width $d = \frac{mv}{2qB}$ perpendicular to both $v$ and the field boundary. The angle by which the proton is deflected when emerging from the field is:
    a) $30^{\circ}$
    b) $45^{\circ}$
    c) $60^{\circ}$
    d) $90^{\circ}$

30. **[AMUEEE Pattern Practice]** A galvanometer of resistance $50\ \Omega$ has $25$ divisions and a current sensitivity of $4 \times 10^{-4}\text{ A/div}$. To convert it into a voltmeter reading $25\text{ V}$ at full scale, the required series resistance is:
    a) $2450\ \Omega$
    b) $2500\ \Omega$
    c) $2550\ \Omega$
    d) $4950\ \Omega$

31. **[AMUEEE Pattern Practice]** Two bar magnets of magnetic moments $M$ and $2M$ are placed coaxially in the same direction with their centres separated by a large distance $r$. If both magnets are short, the force between them is proportional to:
    a) $r^{-2}$
    b) $r^{-3}$
    c) $r^{-4}$
    d) $r^{-6}$

32. **[AMUEEE Pattern Practice]** A bar magnet of moment $M$ is suspended freely in a uniform magnetic field $B$. The potential energy difference between the unstable equilibrium position and the stable equilibrium position is:
    a) $MB$
    b) $2MB$
    c) $-MB$
    d) Zero

33. **[AMUEEE Pattern Practice]** The susceptibility of a paramagnetic substance at $300\text{ K}$ is $1.2 \times 10^{-4}$. At what temperature will its susceptibility become $1.8 \times 10^{-4}$?
    a) $150\text{ K}$
    b) $200\text{ K}$
    c) $400\text{ K}$
    d) $450\text{ K}$

34. **[AMUEEE Pattern Practice]** A non-conducting disc of radius $R$ carries a total charge $Q$ uniformly distributed over its surface and rotates at a constant angular speed $\omega$ about its central perpendicular axis. The magnetic dipole moment of the spinning disc is:
    a) $\frac{1}{2}Q\omega R^{2}$
    b) $\frac{1}{4}Q\omega R^{2}$
    c) $Q\omega R^{2}$
    d) $\frac{1}{8}Q\omega R^{2}$

35. **[AMUEEE Pattern Practice]** A neutral point is found along the axial line of a short bar magnet placed with its north pole pointing geographic **south** in Earth's horizontal field $B_H$. At the neutral point at distance $d$ from the magnet's centre:
    a) $\frac{\mu_0}{4\pi}\frac{2M}{d^{3}} = B_H$
    b) $\frac{\mu_0}{4\pi}\frac{M}{d^{3}} = B_H$
    c) $\frac{\mu_0}{4\pi}\frac{2M}{d^{2}} = B_H$
    d) $\frac{\mu_0}{4\pi}\frac{M}{2d^{3}} = B_H$

36. **[Practice Question]** The SI unit of magnetic permeability $\mu_0$ is:
    a) $\text{T}\cdot\text{m/A}$
    b) $\text{T}\cdot\text{A/m}$
    c) $\text{Wb}\cdot\text{m}$
    d) $\text{N/A}$

37. **[Practice Question]** In the hydrogen atom, an electron moves in a circular orbit of radius $0.5\text{ \AA}$ making $6 \times 10^{15}\text{ rev/s}$. The magnetic field at the nucleus is approximately:
    a) $1.2\text{ T}$
    b) $12\text{ T}$
    c) $0.12\text{ T}$
    d) $120\text{ T}$

38. **[Practice Question]** A magnetic field exerts no force on:
    a) A moving proton perpendicular to $\vec{B}$
    b) A current-carrying wire perpendicular to $\vec{B}$
    c) A stationary electric charge
    d) A bar magnet placed at $90^{\circ}$ to $\vec{B}$

39. **[Practice Question]** An ideal voltmeter has resistance equal to:
    a) Zero
    b) $100\ \Omega$
    c) $1000\ \Omega$
    d) Infinity

40. **[Practice Question]** The magnetic field inside an infinitely long straight solid wire carrying uniform current varies with radial distance $r$ from the axis as:
    a) $B \propto r$
    b) $B \propto 1/r$
    c) $B \propto r^{2}$
    d) $B = \text{constant}$

---

### Answer Key (Unit-End Practice Set)
1. d
2. c
3. c
4. d
5. c
6. a
7. a
8. a
9. d
10. b
11. a
12. b
13. b
14. a
15. b
16. c
17. d
18. b
19. a
20. b
21. b
22. c
23. b
24. c
25. b
26. c
27. c
28. a
29. a
30. a
31. c
32. b
33. b
34. b
35. a
36. a
37. b
38. c
39. d
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **d:** Zero acceleration $\implies qE = qvB \implies v = \frac{E}{B} = \frac{5 \times 10^{4}}{0.8} = 6.25 \times 10^{4} \approx 6.3 \times 10^{4}\text{ m/s}$.
2. **c:** Resistance $R \propto \text{length} = 2\pi r$, so $I = \frac{V}{R} \propto \frac{V}{r}$. Magnetic field $B \propto \frac{I}{r} \propto \frac{V}{r^{2}}$. For same $B$, $\frac{V_1}{V_2} = \left(\frac{r_1}{r_2}\right)^{2} = 2^{2} = 4$.
3. **c:** Each wire gives $B_1 = B_2 = \frac{2 \times 10^{-7} \times 2}{0.04} = 10^{-5}\text{ T}$. Angle between $\vec{B}_1$ and $\vec{B}_2$ at P is $60^{\circ}$. Resultant $B = \sqrt{3} B_1 = 1.732 \times 10^{-5} \approx 1.7 \times 10^{-5}\text{ T}$.
4. **d:** Velocity filter gives $v = \frac{E}{B}$. In field $B'$, $r = \frac{mv}{qB'} = \frac{m E}{q B B'} \propto \frac{E}{B B'}$.
5. **c:** At distance $a$ perpendicular to plane, $B_1 = \frac{\mu_0 i_1}{2\pi a}$ and $B_2 = \frac{\mu_0 i_2}{2\pi a}$ are perpendicular to each other. Resultant $B = \sqrt{B_1^{2} + B_2^{2}} = \frac{\mu_0}{2\pi a}(i_1^{2} + i_2^{2})^{1/2}$.
6. **a:** When $\theta_1, \theta_2$ are the interior angles with the wire itself, $\sin(90^{\circ} - \theta) = \cos\theta$, giving $B = \frac{\mu_0 I}{4\pi r}(\cos\theta_1 + \cos\theta_2)$.
7. **a:** Vertical wire (distance $a$, angles $90^{\circ}$ and $\phi_1$ where $\sin\phi_1 = \frac{b}{\sqrt{a^{2}+b^{2}}}$) + Horizontal wire (distance $b$, angles $90^{\circ}$ and $\phi_2$ where $\sin\phi_2 = \frac{a}{\sqrt{a^{2}+b^{2}}}$) add in the same direction to give $B = \frac{\mu_0 I}{4\pi ab}[\sqrt{a^{2} + b^{2}} + (a + b)]$.
8. **a:** Semicircle in y-z plane gives $-\frac{\mu_0 I}{4R}\hat{i} = -\frac{\mu_0 I}{4\pi R}(\pi\hat{i})$. Each semi-infinite straight wire at distance $R$ gives $-\frac{\mu_0 I}{4\pi R}\hat{k}$, together $-\frac{\mu_0 I}{4\pi R}(2\hat{k})$. Total $\vec{B} = -\frac{\mu_0 I}{4\pi R}(\pi\hat{i} + 2\hat{k})$.
9. **d:** Perpendicular distance from centroid to each side $d = \frac{a}{2\sqrt{3}} = \frac{4\sqrt{3}}{2\sqrt{3}} = 2\text{ cm} = 0.02\text{ m}$. Each side subtends $120^{\circ}$ ($\phi_1 = \phi_2 = 60^{\circ}$). $B = 3 \times \frac{10^{-7} \times 2}{0.02}(2\sin 60^{\circ}) = 3 \times 10^{-5} \times \sqrt{3} = 3\sqrt{3} \times 10^{-5}\text{ T}$.
10. **b:** For $r \gg L$, $\sin\theta \approx \frac{L/2}{r}$, so $B \approx \frac{\mu_0 I}{4\pi r}\left(\frac{L}{r}\right) = \frac{\mu_0 I L}{4\pi r^{2}} \propto \frac{1}{r^{2}}$.
11. **a:** By right-hand rule ($\vec{v} \times \vec{B} = \hat{i} \times (-\hat{k}) = +\hat{j}$), force on $+q$ is **upward**.
12. **b:** Electron has negative charge, so force is opposite to proton's: **downward**.
13. **b:** $M = I A$ has SI unit $\text{A}\cdot\text{m}^{2}$.
14. **a:** $R = \frac{V}{I_g} - G = \frac{10}{10^{-3}} - 100 = 10000 - 100 = 9900\ \Omega$.
15. **b:** $B_H = B\cos 60^{\circ} \implies 0.3 = B(0.5) \implies B = 0.6\text{ G}$.
16. **c:** $\frac{B_{\text{axis}}}{B_{\text{centre}}} = \frac{R^{3}}{(R^{2} + x^{2})^{3/2}} = \frac{R^{3}}{(R^{2} + 3R^{2})^{3/2}} = \frac{1}{(4)^{3/2}} = \frac{1}{8}$.
17. **d:** Neutrons are electrically neutral ($q = 0$), so they feel no electric or magnetic force.
18. **b:** Cutting along the length halves the pole strength ($m/2$) while length stays $2l$, so $M' = M/2$.
19. **a:** $B = \frac{\mu_0 I}{2R}$. Doubling both $I$ and $R$ leaves $B$ unchanged.
20. **b:** Standard relation: $\mu_r = 1 + \chi$.
21. **b:** Alnico has high retentivity and high coercivity, ideal for permanent magnets.
22. **c:** Gauss's law for magnetism ($\oint \vec{B} \cdot d\vec{A} = 0$) states that magnetic monopoles do not exist.
23. **b:** An ideal ammeter offers zero resistance so it does not alter the circuit current.
24. **c:** $U = -MB\cos 90^{\circ} = 0$.
25. **b:** $r = \frac{\sqrt{2mK}}{qB} \propto \sqrt{K}$. Doubling $K$ makes $r' = \sqrt{2}\,r$.
26. **c:** The two arcs are in parallel: $R_1 : R_2 = 1 : 3$, so currents split as $I_1 : I_2 = 3 : 1$. Fields at centre: $B_1 \propto I_1 \theta_1 = 3 \times \frac{\pi}{2}$ and $B_2 \propto I_2 \theta_2 = 1 \times \frac{3\pi}{2}$. Equal magnitudes and opposite senses cancel to **zero**!
27. **c:** $r = \frac{1}{B}\sqrt{\frac{2mV}{q}} \propto \frac{\sqrt{V}}{B}$. Thus $r' = \frac{\sqrt{2}}{1/2}r = 2\sqrt{2}\,r$.
28. **a:** $B = \frac{\mu_0 N I}{2\pi r} = \frac{(4\pi \times 10^{-7})(400)(5)}{2\pi(0.20)} = 2 \times 10^{-3}\text{ T}$.
29. **a:** Radius $r = \frac{mv}{qB}$, so $\sin\theta = \frac{d}{r} = \frac{1}{2} \implies \theta = 30^{\circ}$.
30. **a:** Full-scale current $I_g = 25 \times 4 \times 10^{-4} = 0.01\text{ A}$. Series resistance $R_s = \frac{V}{I_g} - G = \frac{25}{0.01} - 50 = 2450\ \Omega$.
31. **c:** The force between two short magnetic dipoles varies inversely as the fourth power of their separation: $F = \frac{\mu_0}{4\pi}\frac{6 M_1 M_2}{r^{4}} \propto r^{-4}$.
32. **b:** $U(180^{\circ}) - U(0^{\circ}) = (+MB) - (-MB) = 2MB$.
33. **b:** Curie's law: $\chi T = \text{const} \implies T_2 = 300 \times \frac{1.2 \times 10^{-4}}{1.8 \times 10^{-4}} = 200\text{ K}$.
34. **b:** Using the gyromagnetic ratio $\frac{M}{L} = \frac{Q}{2m}$ for uniform charge/mass distribution: $M = \frac{Q}{2m}\left(\frac{1}{2}mR^{2}\omega\right) = \frac{1}{4}Q\omega R^{2}$.
35. **a:** With N pole pointing south, the axial field of the magnet points south (opposing Earth's northward $B_H$), so neutral points lie on the axial line where $B_{\text{axial}} = \frac{\mu_0}{4\pi}\frac{2M}{d^{3}} = B_H$.
36. **a:** From $B = \frac{\mu_0 I}{2\pi r}$, $\mu_0 = \frac{2\pi r B}{I}$, giving SI unit $\text{T}\cdot\text{m/A}$ (also $\text{H/m}$ or $\text{N/A}^{2}$).
37. **b:** $I = ef = (1.6 \times 10^{-19})(6 \times 10^{15}) = 9.6 \times 10^{-4}\text{ A}$. $B = \frac{\mu_0 I}{2r} = \frac{4\pi \times 10^{-7} \times 9.6 \times 10^{-4}}{2 \times 0.5 \times 10^{-10}} \approx 12.1\text{ T}$.
38. **c:** $F = qvB\sin\theta = 0$ when $v = 0$, so a stationary charge feels zero magnetic force.
39. **d:** To draw zero current from the branch across which voltage is measured, an ideal voltmeter must have infinite resistance.
40. **a:** Inside a solid uniform wire ($r \le R$), $B = \frac{\mu_0 I r}{2\pi R^{2}}$, so $B \propto r$.
