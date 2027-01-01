# Unit 11: Electrostatics (Class 12 — Sequence 11 of 19)

## Complete List of AMUEEE Topics in Unit 11

- Topic 11.1: Electric charges, Conservation of charge, Coulomb's law—force between two point charges, forces between multiple charges, superposition principle and continuous charge distribution.
- Topic 11.2: Electric field, electric field due to a point charge, electric field lines; electric dipole, electric field due to a dipole, torque on a dipole in uniform electric field.
- Topic 11.3: Electric flux, statement of Gauss's theorem and its applications to find field due to infinitely long straight wire, uniformly charged infinite plane sheet and uniformly charged thin spherical shell (field inside and outside).
- Topic 11.4: Electric potential, potential difference, electric potential due to a point charge, a dipole and system of charges; equipotential surfaces, electrical potential energy of a system of two point charges and of electric dipole in an electrostatic field.
- Topic 11.5: Conductors and insulators, free charges and bound charges inside a conductor. Dielectrics and electric polarization, capacitors and capacitance, combination of capacitors in series and in parallel, capacitance of a parallel plate capacitor with and without dielectric medium between the plates, energy stored in a capacitor.

---

## Topic 11.1: Electric Charges, Conservation of Charge, Coulomb's Law, and Superposition Principle

### Full Detailed Explanation

#### Everyday Intuition
Rub a plastic comb through your dry hair and hold it near tiny bits of paper—the paper jumps up and sticks to the comb! By rubbing, electrons moved from your hair to the comb, giving them opposite **electric charges**. Unlike gravity (which only attracts), electric charges can **both attract** (opposite charges: $+$ and $-$) and **repel** (like charges: $+$ and $+$, or $-$ and $-$).

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Coulomb&apos;s Law: F = k q₁q₂ / r² &amp;amp; Superposition Principle" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u11t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u11t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u11t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u11t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u11t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="207" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Coulomb&apos;s Law: F = k q₁q₂ / r² &amp;amp; Superposition Principle</text>
  <line x1="95" y1="108" x2="225" y2="108" stroke="#DC2626" stroke-width="2" marker-end="url(#ar-u11t1)"/>
  <circle cx="155" cy="108" r="18" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="2"/>
  <text x="155" y="113" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#DC2626">+q₁</text>
  <circle cx="445" cy="108" r="18" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="2"/>
  <text x="445" y="113" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#DC2626">+q₂</text>
  <line x1="464" y1="108" x2="545" y2="108" stroke="#DC2626" stroke-width="2" marker-end="url(#ar-u11t1)"/>
  <line x1="175" y1="145" x2="425" y2="145" stroke="#2563EB" stroke-width="1.8" marker-start="url(#ab-u11t1)" marker-end="url(#ab-u11t1)"/>
  <text x="300" y="140" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">r</text>
  <text x="82" y="96" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">F₁₂</text>
  <text x="512" y="96" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">F₂₁</text>
  <text x="320" y="182" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">F = (1 / 4πε₀K) · |q₁q₂| / r²   ·   k = 9 × 10⁹ N·m²/C²</text>
  <text x="320" y="200" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Like charges repel, unlike attract · Net force F_net = ΣFᵢ (vector sum) · Q = ±ne</text>
</svg>

1. **Properties of Electric Charge:**
   - **Quantization of charge:** Charge always exists in discrete integer multiples of the elementary charge $e = 1.6 \times 10^{-19}\text{ C}$:
$$q = \pm n e \quad (n = 1, 2, 3, \dots)$$
   - **Conservation of charge:** Total electric charge of an isolated system always remains constant (charge can neither be created nor destroyed, only transferred).
   - **Charge sharing between two identical conducting spheres:** When two identical conducting spheres with charges $q_1$ and $q_2$ touch each other and are separated, each ends up with the **average charge**:
$$q_{\text{each}} = \frac{q_1 + q_2}{2}$$
2. **Coulomb's Law:**
   - The electrostatic force between two stationary point charges $q_1$ and $q_2$ separated by distance $r$ in vacuum is:
$$F = \frac{1}{4\pi\epsilon_0} \frac{|q_1 q_2|}{r^{2}} = k \frac{|q_1 q_2|}{r^{2}}$$
     where $k = \frac{1}{4\pi\epsilon_0} = 9 \times 10^{9}\text{ N}\cdot\text{m}^{2}/\text{C}^{2}$ and $\epsilon_0 = 8.854 \times 10^{-12}\text{ C}^{2}\text{N}^{-1}\text{m}^{-2}$.
   - **Effect of a Medium (Dielectric Constant $K$):** Unlike gravity, electrostatic force **depends on the medium**! Inside a medium of dielectric constant $K$ (or relative permittivity $\epsilon_r$):
$$F_{\text{medium}} = \frac{F_{\text{vacuum}}}{K}$$
3. **Principle of Superposition & Continuous Charge Distribution:**
   - The net force on any charge is the **vector sum** of individual forces due to all other charges: $\vec{F}_{\text{net}} = \vec{F}_{1} + \vec{F}_{2} + \dots + \vec{F}_{n}$.
   - **Continuous charge densities:**
     * Linear charge density: $\lambda = \frac{dq}{dl}$ ($\text{C/m}$)
     * Surface charge density: $\sigma = \frac{dq}{dA}$ ($\text{C/m}^{2}$)
     * Volume charge density: $\rho = \frac{dq}{dV}$ ($\text{C/m}^{3}$)

#### Formulas, Symbols & SI Units
- Quantization: $q = \pm n e$
- Coulomb's law: $F = \frac{1}{4\pi\epsilon_0}\frac{|q_1 q_2|}{r^{2}}$
- Force in dielectric medium: $F_m = \frac{F_0}{K}$
- $q_1, q_2$: Electric charges, SI unit is coulomb ($\text{C}$).
- $\epsilon_0$: Permittivity of free space, $8.854 \times 10^{-12}\text{ C}^{2}\text{N}^{-1}\text{m}^{-2}$.
- $K$: Dielectric constant (dimensionless, $K \ge 1$).

#### Common Mistakes & Traps
- **Trap 1:** Forgetting that Coulomb's law is a **vector** law—you cannot simply add magnitudes when forces act at an angle (e.g., on the corners of a square or triangle).
- **Trap 2:** Thinking that putting a dielectric slab between two charges changes the force exerted by one charge on the other directly—actually, the *individual* Coulomb force stays the same, while induced polarization charges in the medium reduce the *net* force by factor $K$.

#### AMUEEE Speed Shortcuts
- **Three-Charge Line Equilibrium (AMUEEE Classic):** Two equal charges $+Q$ at distance $d$ are held in equilibrium by a third charge $q$ placed at the midpoint ($d/2$). The equilibrium value is ALWAYS:
$$q = -\frac{Q}{4}$$
- **Four-Charge Square Equilibrium:** Four equal charges $-Q$ at the corners of a square are balanced by a centre charge:
$$q = +\frac{Q}{4}(2\sqrt{2} + 1)$$

---

### Solved Examples (Topic 11.1)

#### Example 1 (Basic Foundation)
**Question:** How many electrons must be removed from a neutral metal sphere to give it a positive charge of $+3.2\ \mu\text{C}$?
**Solution:**
- Step 1: $q = n e \implies n = \frac{q}{e} = \frac{3.2 \times 10^{-6}}{1.6 \times 10^{-19}} = 2 \times 10^{13}$ electrons.

#### Example 2 (Application)
**Question:** Two point charges $+4\ \mu\text{C}$ and $+9\ \mu\text{C}$ are separated by $10\text{ cm}$. Where should a third charge be placed on the line joining them so that it experiences zero net force?
**Solution:**
- Step 1: Let distance from $+4\ \mu\text{C}$ be $x$. Then $\frac{k(4)}{x^{2}} = \frac{k(9)}{(10 - x)^{2}}$.
- Step 2: Taking square root: $\frac{2}{x} = \frac{3}{10 - x} \implies 20 - 2x = 3x \implies 5x = 20 \implies x = 4\text{ cm}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Two identical conducting spheres have charges $+6\ \mu\text{C}$ and $-2\ \mu\text{C}$. They are touched together and separated to the same distance. Find the ratio of the new force to the original force.
**Solution:**
- Step 1: Original product $|q_1 q_2| = 6 \times 2 = 12$.
- Step 2: After touching, each gets $\frac{6 + (-2)}{2} = +2\ \mu\text{C}$. New product $= 2 \times 2 = 4$.
- Step 3: Ratio $\frac{F_{\text{new}}}{F_{\text{old}}} = \frac{4}{12} = 1 : 3$.

#### Example 4 (Application)
**Question:** Three equal point charges $+q$ are placed at the vertices of an equilateral triangle of side $a$. Find the magnitude of the net electrostatic force experienced by any one charge.
**Solution:**
- Step 1: Each pair of charges repels with force $F_0 = \frac{1}{4\pi\varepsilon_0}\frac{q^{2}}{a^{2}}$.
- Step 2: At any corner, the two repulsive forces of equal magnitude $F_0$ act at an angle of $60^{\circ}$ to each other.
- Step 3: Resultant magnitude:
  $$F_{\text{net}} = \sqrt{F_0^{2} + F_0^{2} + 2F_0^{2}\cos 60^{\circ}} = \sqrt{3F_0^{2}} = \sqrt{3}\,F_0 = \frac{\sqrt{3}\,q^{2}}{4\pi\varepsilon_0 a^{2}}$$
- Direction: Radially outward along the angle bisector (away from the centroid).
- **Answer:** $\frac{\sqrt{3}\,q^{2}}{4\pi\varepsilon_0 a^{2}}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** Two small pith balls, each of mass $m$ and charge $q$, are suspended from a common point by light insulating threads of length $L$. In equilibrium, each thread makes a small angle $\theta$ with the vertical. Derive the equilibrium separation $x$ between the balls (using $\sin\theta \approx \tan\theta$).
**Solution:**
- Step 1: Forces on one ball: tension $T$ along the thread, weight $mg$ downward, and horizontal Coulomb repulsion $F_e = \frac{q^{2}}{4\pi\varepsilon_0 x^{2}}$.
- Step 2: Equilibrium equations: $T\sin\theta = F_e$ and $T\cos\theta = mg$.
- Step 3: Dividing: $\tan\theta = \frac{F_e}{mg} = \frac{q^{2}}{4\pi\varepsilon_0 x^{2} mg}$.
- Step 4: For small $\theta$, $\tan\theta \approx \sin\theta = \frac{x/2}{L} = \frac{x}{2L}$.
- Step 5: Equating: $\frac{x}{2L} = \frac{q^{2}}{4\pi\varepsilon_0 x^{2} mg} \implies x^{3} = \frac{q^{2} L}{2\pi\varepsilon_0 mg} \implies x = \left(\frac{q^{2} L}{2\pi\varepsilon_0 mg}\right)^{1/3}$.
- **Answer:** $x = \left(\frac{q^{2} L}{2\pi\varepsilon_0 mg}\right)^{1/3}$.

---

### "Try These" Questions (Topic 11.1)
1. **[AMUEEE 2018]** Four charges each equal to $(-Q)$ are placed at the four corners of a square and a charge $q$ is placed at its centre. If the system of charges is in equilibrium, the value of $q$ is:
   a) $\frac{Q}{4}(2\sqrt{2} - 1)$
   b) $\frac{Q}{4}(2\sqrt{2} + 1)$
   c) $\frac{Q}{2}(2\sqrt{2} - 1)$
   d) $\frac{Q}{2}(2\sqrt{2} + 1)$

2. **[AMUEEE 2018]** Two identical conducting spheres A and B carry equal charge. They are initially separated by a distance much larger than their diameters and the force between them is $F$. A third identical conducting sphere C is uncharged. Sphere C is first touched to A, then to B, and removed. As a result, the force between A and B now is:
   a) $F/16$
   b) $F/4$
   c) $3F/8$
   d) $F/2$

3. **[AMUEEE 2020]** Two positive ions, each carrying a charge $q$, are separated by a distance $d$. If $F$ is the force of repulsion between the ions, the number of electrons missing from each ion will be ($e$ being the charge on an electron):
   a) $\frac{4\pi\epsilon_0 F d^{2}}{e^{2}}$
   b) $\sqrt{\frac{4\pi\epsilon_0 F e^{2}}{d^{2}}}$
   c) $\sqrt{\frac{4\pi\epsilon_0 F d^{2}}{e^{2}}}$
   d) $\frac{4\pi\epsilon_0 F d^{2}}{q^{2}}$

4. **[AMUEEE 2024 / 2026]** Three charges $+Q, q, +Q$ are placed respectively at $x = 0$, $x = d/2$, and $x = d$ on the x-axis. If the net force experienced by $+Q$ placed at $x = 0$ is zero, the value of $q$ is:
   a) $-\frac{Q}{2}$
   b) $+\frac{Q}{2}$
   c) $+\frac{Q}{4}$
   d) $-\frac{Q}{4}$

5. **[Practice Question]** The force between two charges in air is $F$. If they are immersed in water ($K = 80$) at the same separation, the new force is:
   a) $80F$
   b) $F/80$
   c) $F$
   d) $F/40$

6. **[Practice Question]** Which of the following charges CANNOT exist on an isolated body?
   a) $3.2 \times 10^{-19}\text{ C}$
   b) $4.8 \times 10^{-19}\text{ C}$
   c) $2.4 \times 10^{-19}\text{ C}$
   d) $1.6 \times 10^{-19}\text{ C}$

7. **[Practice Question]** The SI unit of permittivity of free space $\epsilon_0$ is:
   a) $\text{N}\cdot\text{m}^{2}\cdot\text{C}^{-2}$
   b) $\text{C}^{2}\cdot\text{N}^{-1}\cdot\text{m}^{-2}$
   c) $\text{N}\cdot\text{C}^{-1}$
   d) $\text{C}\cdot\text{m}^{-2}$

8. **[AMUEEE Pattern Practice]** A charge $Q$ is divided into two parts $q$ and $(Q - q)$. The electrostatic repulsive force between the two parts at a fixed separation is maximum when $\frac{q}{Q}$ equals:
   a) $\frac{1}{4}$
   b) $\frac{1}{3}$
   c) $\frac{1}{2}$
   d) $\frac{2}{3}$

9. **[Practice Question]** Two point charges exert an electrostatic force of $80\text{ N}$ when separated by distance $r$ in air. If they are placed in a dielectric medium of relative permittivity $K = 4$ at separation $2r$, the new force between them is:
   a) $20\text{ N}$
   b) $5\text{ N}$
   c) $10\text{ N}$
   d) $40\text{ N}$

10. **[Practice Question]** If the distance between two point charges is doubled and the magnitude of each charge is also doubled, the electrostatic force between them:
   a) Becomes $4$ times
   b) Becomes half
   c) Remains unchanged
   d) Becomes double

11. **[Practice Question]** Two point charges $+4\text{ C}$ and $-2\text{ C}$ attract each other with a force $F$ at distance $d$. If a charge of $+2\text{ C}$ is added to each of them, the force between them at the same distance becomes:
   a) $F$ (attractive)
   b) $F$ (repulsive)
   c) $0$
   d) $2F$ (repulsive)

12. **[Practice Question]** When a glass rod is rubbed with silk, the rod becomes positively charged because:
   a) Protons move from silk to glass
   b) Electrons move from glass to silk
   c) Protons are created on glass
   d) Electrons move from silk to glass

13. **[Practice Question]** The ratio of the magnitude of electrostatic force between two electrons to the gravitational force between them is of the order of:
   a) $10^{20}$
   b) $10^{36}$
   c) $10^{42}$
   d) $10^{12}$

14. **[Practice Question]** Four equal charges $+q$ are placed at the four corners of a square. The net electrostatic force on a charge $+Q$ placed at the centre of the square is:
   a) $\frac{4kQq}{a^{2}}$
   b) $\frac{2kQq}{a^{2}}$
   c) $0$
   d) $\frac{\sqrt{2}kQq}{a^{2}}$

15. **[Practice Question]** The principle of superposition states that the net force on a charge due to a system of point charges is:
   a) The scalar sum of individual forces
   b) The vector sum of individual forces
   c) Equal to the largest individual force
   d) Reduced by presence of other charges

#### Answer Key (Topic 11.1)
1. b
2. c
3. c
4. d
5. b
6. c
7. b
8. c
9. b
10. c
11. c
12. b
13. c
14. c
15. b

#### Step-by-Step Solutions (Topic 11.1)
1. **b:** Standard square equilibrium shortcut: $q = \frac{Q}{4}(2\sqrt{2} + 1)$.
2. **c:** Initial charges: $q_A = Q, q_B = Q$. Touching C ($0$) to A gives $q_A = Q/2, q_C = Q/2$. Touching C ($Q/2$) to B ($Q$) gives $q_B = \frac{Q/2 + Q}{2} = \frac{3Q}{4}$. New force $F' \propto q_A q_B = \left(\frac{1}{2}\right)\left(\frac{3}{4}\right)Q^{2} = \frac{3}{8}F$.
3. **c:** $F = \frac{1}{4\pi\epsilon_0}\frac{(ne)^{2}}{d^{2}} \implies n = \sqrt{\frac{4\pi\epsilon_0 F d^{2}}{e^{2}}}$.
4. **d:** Net force on $+Q$ at origin $= \frac{kQq}{(d/2)^{2}} + \frac{kQ^{2}}{d^{2}} = 0 \implies 4q + Q = 0 \implies q = -\frac{Q}{4}$.
5. **b:** $F_m = F/K = F/80$.
6. **c:** $2.4 \times 10^{-19}\text{ C} = 1.5e$, which is not an integer multiple of $e$.
7. **b:** From $F = \frac{q_1 q_2}{4\pi\epsilon_0 r^{2}}$, $\epsilon_0$ has SI unit $\text{C}^{2}\cdot\text{N}^{-1}\cdot\text{m}^{-2}$.
8. **c:** Force $F \propto q(Q - q)$. Setting $\frac{dF}{dq} = Q - 2q = 0$ gives $q = \frac{Q}{2}$, so $\frac{q}{Q} = \frac{1}{2}$.
9. **b:** In a medium of dielectric constant $K$ at distance $2r$, $F^{\prime} = \frac{F}{K(2)^{2}} = \frac{80}{4 \times 4} = 5\text{ N}$.
10. **c:** $F^{\prime} = k\frac{(2q_1)(2q_2)}{(2r)^{2}} = k\frac{4q_1 q_2}{4r^{2}} = F$.
11. **c:** The new charges are $+6\text{ C}$ and $0\text{ C}$, so the electrostatic force becomes zero.
12. **b:** Only loosely bound electrons are transferred during friction; electrons leave the glass rod and move to the silk cloth.
13. **c:** $\frac{F_e}{F_g} = \frac{ke^{2}}{Gm_e^{2}} = \frac{9\times 10^{9} \times (1.6\times 10^{-19})^{2}}{6.67\times 10^{-11} \times (9.1\times 10^{-31})^{2}} \approx 4.2 \times 10^{42}$.
14. **c:** By symmetry, forces due to diametrically opposite corner charges cancel pairwise, giving zero net force at the centre.
15. **b:** Electrostatic forces add vectorially, and the force between any pair is unaffected by the presence of other charges.

---

## Topic 11.2: Electric Field, Electric Field Lines, Electric Dipole, and Torque on a Dipole

### Full Detailed Explanation

#### Everyday Intuition
How does a positive charge "know" there is another charge sitting across the room? Every charge creates an invisible region of influence around itself called an **Electric Field**. Imagine a spider's web: the web is the electric field, and any bug (test charge) that lands on it immediately feels a push or pull!

#### Step-by-Step Concept Mechanism
1. **Electric Field ($\vec{E}$):**
   - Force experienced per unit positive test charge: $\vec{E} = \frac{\vec{F}}{q_0} \implies \vec{F} = q\vec{E}$.
   - **Due to a point charge $q$:** $E = \frac{1}{4\pi\epsilon_0}\frac{q}{r^{2}}$ (radially **outward** for $+q$, radially **inward** for $-q$).
   - **Relation with Potential:** $\vec{E} = -\nabla V = -\left(\frac{\partial V}{\partial x}\hat{i} + \frac{\partial V}{\partial y}\hat{j} + \frac{\partial V}{\partial z}\hat{k}\right)$.
2. **Properties of Electric Field Lines:**
   - Start from **positive** charges and end on **negative** charges (never form closed loops!).
   - **Two field lines NEVER intersect** (otherwise there would be two directions of $\vec{E}$ at one point).
   - **Closer lines = Stronger field**; parallel, equally spaced lines = **Uniform electric field**.
   - Always perpendicular to the surface of a conductor.
3. **Electric Dipole ($\vec{p}$):**
   - Two equal and opposite charges $+q$ and $-q$ separated by a small distance $2a$.
   - **Dipole moment:** $\vec{p} = q(2\vec{a})$, directed from **$-q$ to $+q$** (SI unit: $\text{C}\cdot\text{m}$).
   - **Electric field due to a short dipole ($r \gg a$):**
     * **Axial line (end-on):** $E_{\text{axial}} = \frac{1}{4\pi\epsilon_0}\frac{2p}{r^{3}}$ (along $\vec{p}$).
     * **Equatorial line (broadside-on):** $E_{\text{eq}} = \frac{1}{4\pi\epsilon_0}\frac{p}{r^{3}}$ (opposite to $\vec{p}$).
     * **Notice:** $E_{\text{axial}} = 2 E_{\text{eq}}$, and dipole field falls off as $\frac{1}{r^{3}}$!
4. **Dipole in a Uniform Electric Field:**
   - **Net force:** $\vec{F}_{\text{net}} = q\vec{E} - q\vec{E} = 0$.
   - **Torque:** $\vec{\tau} = \vec{p} \times \vec{E} \implies \tau = p E \sin\theta$.
   - Maximum torque at $\theta = 90^{\circ}$ ($\tau_{\max} = pE$); zero torque at $\theta = 0^{\circ}$ (stable equilibrium) and $\theta = 180^{\circ}$ (unstable equilibrium).

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="155" fill="#ffffff"/>
  <!-- Uniform E-field lines -->
  <line x1="30" y1="35" x2="330" y2="35" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="30" y1="75" x2="330" y2="75" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="30" y1="115" x2="330" y2="115" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="335" y="79" font-family="sans-serif" font-size="11" fill="#475569">E</text>
  <!-- Dipole Rod -->
  <line x1="130" y1="105" x2="230" y2="45" stroke="#0f172a" stroke-width="3"/>
  <circle cx="130" cy="105" r="8" fill="#2563eb"/>
  <text x="130" y="109" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#ffffff">-</text>
  <circle cx="230" cy="45" r="8" fill="#dc2626"/>
  <text x="230" y="49" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#ffffff">+</text>
  <!-- Force on +q -->
  <line x1="238" y1="45" x2="290" y2="45" stroke="#dc2626" stroke-width="2"/>
  <polygon points="290,45 282,41 282,49" fill="#dc2626"/>
  <text x="265" y="38" font-family="sans-serif" font-size="10" fill="#dc2626">+qE</text>
  <!-- Force on -q -->
  <line x1="122" y1="105" x2="70" y2="105" stroke="#2563eb" stroke-width="2"/>
  <polygon points="70,105 78,101 78,109" fill="#2563eb"/>
  <text x="85" y="98" font-family="sans-serif" font-size="10" fill="#2563eb">-qE</text>
  <text x="180" y="145" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">Torque = p E sin(theta)  (Net Force = 0)</text>
</svg>

#### Formulas, Symbols & SI Units
- Electric field: $\vec{E} = \frac{\vec{F}}{q}$
- Dipole moment: $p = 2qa$
- Torque on dipole: $\tau = p E \sin\theta$
- $E$: Electric field intensity, SI unit is $\text{N/C}$ or $\text{V/m}$.
- $p$: Electric dipole moment, SI unit is $\text{C}\cdot\text{m}$.

#### Common Mistakes & Traps
- **Trap 1:** Confusing the direction of dipole moment $\vec{p}$! **Correction:** $\vec{p}$ points from **negative to positive** ($-q \to +q$), opposite to the internal electric field lines.
- **Trap 2:** Assuming a dipole feels zero net force in a **non-uniform** electric field. **Correction:** Net force is zero ONLY in a **uniform** field! In a non-uniform field, it experiences both net force AND torque.

#### AMUEEE Speed Shortcuts
- **Force from $V(x,y,z)$:** Find $E_x = -\frac{\partial V}{\partial x}$, $E_y = -\frac{\partial V}{\partial y}$, $E_z = -\frac{\partial V}{\partial z}$. Magnitude of force on charge $q$ is $F = q\sqrt{E_x^{2} + E_y^{2} + E_z^{2}}$.

---

### Solved Examples (Topic 11.2)

#### Example 1 (Basic Foundation)
**Question:** An electron is placed in a uniform electric field of $10^{4}\text{ N/C}$. Find the magnitude of force on it.
**Solution:**
- Step 1: $F = e E = 1.6 \times 10^{-19} \times 10^{4} = 1.6 \times 10^{-15}\text{ N}$.

#### Example 2 (Application)
**Question:** An electric dipole of moment $4 \times 10^{-9}\text{ C}\cdot\text{m}$ is aligned at $30^{\circ}$ with a uniform electric field of $5 \times 10^{4}\text{ N/C}$. Find the torque acting on it.
**Solution:**
- Step 1: $\tau = p E \sin 30^{\circ} = (4 \times 10^{-9})(5 \times 10^{4})(0.5) = 10^{-4}\text{ N}\cdot\text{m}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Find the ratio of electric field on the axial line to that on the equatorial line of a short electric dipole at the same distance $r$.
**Solution:**
- Step 1: $\frac{E_{\text{axial}}}{E_{\text{eq}}} = \frac{2kp/r^{3}}{kp/r^{3}} = 2 : 1$.

#### Example 4 (Application)
**Question:** Two point charges $+2\ \mu\text{C}$ and $-2\ \mu\text{C}$ are placed at $(-3\text{ mm}, 0)$ and $(+3\text{ mm}, 0)$ respectively. Find the magnitude and direction of the electric dipole moment $\vec{p}$, and the electric field magnitude on the equatorial line at $r = 1\text{ m}$.
**Solution:**
- Step 1: Charge magnitude $q = 2 \times 10^{-6}\text{ C}$; dipole length $2a = 6\text{ mm} = 6 \times 10^{-3}\text{ m}$.
- Step 2: Dipole moment magnitude: $p = q(2a) = (2 \times 10^{-6})(6 \times 10^{-3}) = 1.2 \times 10^{-8}\text{ C}\cdot\text{m}$.
- Step 3: Direction of $\vec{p}$ is from negative charge to positive charge, i.e., along $-\hat{i}$.
- Step 4: Since $r = 1\text{ m} \gg a = 3\text{ mm}$, equatorial field magnitude:
  $$E_{\text{eq}} = \frac{1}{4\pi\varepsilon_0}\frac{p}{r^{3}} = \frac{9 \times 10^{9} \times 1.2 \times 10^{-8}}{1^{3}} = 108\text{ N/C}$$
- **Answer:** $\vec{p} = -1.2 \times 10^{-8}\hat{i}\text{ C}\cdot\text{m}$, $E_{\text{eq}} = 108\text{ N/C}$ (along $+\hat{i}$).

#### Example 5 (AMUEEE Entrance Level)
**Question:** A uniform circular ring of radius $R$ carries a total charge $+Q$ distributed uniformly around its circumference. At what distance $x$ along the axis from the centre of the ring is the electric field maximum?
**Solution:**
- Step 1: Axial electric field of a charged ring:
  $$E(x) = \frac{1}{4\pi\varepsilon_0}\frac{Qx}{(R^{2} + x^{2})^{3/2}}$$
- Step 2: Differentiate $E$ with respect to $x$ and set $\frac{dE}{dx} = 0$:
  $$(R^{2} + x^{2})^{3/2} - x \cdot \frac{3}{2}(R^{2} + x^{2})^{1/2}(2x) = 0$$
- Step 3: Cancel $(R^{2} + x^{2})^{1/2} > 0$:
  $$R^{2} + x^{2} - 3x^{2} = 0 \implies 2x^{2} = R^{2} \implies x = \pm\frac{R}{\sqrt{2}}$$
- **Answer:** $x = \pm\frac{R}{\sqrt{2}}$.

---

### "Try These" Questions (Topic 11.2)
1. **[AMUEEE 2015]** An oil drop of $n$ excess electrons is held stationary under a constant electric field $E$ in Millikan's oil drop experiment. The density of oil is $\rho$. The radius of the drop is given by:
   a) $\left[\frac{3 n e E}{2\pi\rho g}\right]^{1/2}$
   b) $\left[\frac{3 n \rho g}{2\pi e E}\right]^{1/2}$
   c) $\left[\frac{3 n e E}{4\pi\rho g}\right]^{1/3}$
   d) $\left[\frac{3 n \rho g}{4\pi e E}\right]^{1/3}$

2. **[AMUEEE 2018]** Three arrangements of electric field lines are shown: (i) closely spaced uniform parallel lines, (ii) diverging lines (getting wider from A to B), (iii) widely spaced uniform parallel lines. In each, a proton is released from rest at A and accelerated to B (equal separation AB). If $p_1, p_2, p_3$ are the linear momenta at B, then:
   a) $p_1 > p_3 > p_2$
   b) $p_1 > p_2 > p_3$
   c) $p_2 > p_1 > p_3$
   d) $p_1 = p_2 = p_3$

<svg viewBox="0 0 640 185" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2018: Three Electric Field Line Patterns (A → B)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u11q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u11q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u11q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u11q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u11q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="177" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2018: Three Electric Field Line Patterns (A → B)</text>
  <!-- (i) closely spaced uniform -->
  <text x="112" y="54" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">(i) Dense Uniform</text>
  <line x1="45" y1="76" x2="180" y2="76" stroke="#DC2626" stroke-width="1.8" marker-end="url(#ar-u11q18)"/>
  <line x1="45" y1="94" x2="180" y2="94" stroke="#DC2626" stroke-width="1.8" marker-end="url(#ar-u11q18)"/>
  <line x1="45" y1="112" x2="180" y2="112" stroke="#DC2626" stroke-width="1.8" marker-end="url(#ar-u11q18)"/>
  <line x1="45" y1="130" x2="180" y2="130" stroke="#DC2626" stroke-width="1.8" marker-end="url(#ar-u11q18)"/>
  <text x="112" y="160" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">A → B (strongest E₁)</text>
  <!-- (ii) diverging -->
  <text x="320" y="54" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">(ii) Diverging</text>
  <line x1="255" y1="95" x2="388" y2="66" stroke="#B8860B" stroke-width="1.8" marker-end="url(#ag-u11q18)"/>
  <line x1="255" y1="103" x2="388" y2="103" stroke="#B8860B" stroke-width="1.8" marker-end="url(#ag-u11q18)"/>
  <line x1="255" y1="111" x2="388" y2="140" stroke="#B8860B" stroke-width="1.8" marker-end="url(#ag-u11q18)"/>
  <text x="320" y="160" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">A → B (decreasing E₂)</text>
  <!-- (iii) widely spaced uniform -->
  <text x="528" y="54" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">(iii) Wide Uniform</text>
  <line x1="460" y1="78" x2="594" y2="78" stroke="#2563EB" stroke-width="1.8" marker-end="url(#ab-u11q18)"/>
  <line x1="460" y1="128" x2="594" y2="128" stroke="#2563EB" stroke-width="1.8" marker-end="url(#ab-u11q18)"/>
  <text x="528" y="160" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">A → B (weakest E₃)</text>
</svg>


3. **[AMUEEE 2022]** In a region, the potential is represented by $V(x, y, z) = 6x - 8xy - 8y + 6yz$, where $V$ is in volts and $x, y, z$ are in metres. The electric force experienced by a charge of $2\text{ C}$ situated at point $(1, 1, 1)$ is:
   a) $6\sqrt{5}\text{ N}$
   b) $30\text{ N}$
   c) $24\text{ N}$
   d) $4\sqrt{35}\text{ N}$

4. **[Practice Question]** The electric field due to a short electric dipole at a distance $r$ is proportional to:
   a) $1/r$
   b) $1/r^{2}$
   c) $1/r^{3}$
   d) $1/r^{4}$

5. **[Practice Question]** An electric dipole is placed in a uniform electric field. It experiences:
   a) A net force only
   b) A torque only (in general)
   c) Both net force and torque
   d) Neither force nor torque

6. **[Practice Question]** The SI unit of electric dipole moment is:
   a) $\text{C/m}$
   b) $\text{C}\cdot\text{m}$
   c) $\text{N/C}$
   d) $\text{V/m}$

7. **[Practice Question]** Which of the following statements about electric field lines is FALSE?
   a) They originate from positive charges
   b) Two field lines never intersect
   c) They form closed loops
   d) Closer lines indicate a stronger field

8. **[AMUEEE Pattern Practice]** An electric dipole placed in a uniform electric field $\vec{E}$ experiences a maximum torque $\tau_0$. The potential energy of the dipole when it makes an angle of $60^{\circ}$ with $\vec{E}$ is:
   a) $-\frac{\tau_0}{2}$
   b) $+\frac{\tau_0}{2}$
   c) $-\frac{\sqrt{3}}{2}\tau_0$
   d) $-\tau_0$

9. **[AMUEEE Pattern Practice]** Two point charges $+4q$ and $+q$ are fixed at distance $L$ apart. The distance from the $+4q$ charge where the net electric field is zero is:
   a) $\frac{L}{3}$
   b) $\frac{2L}{3}$
   c) $\frac{L}{2}$
   d) $\frac{3L}{4}$

10. **[Practice Question]** A charged particle of mass $m$ and charge $q$ is released from rest in a uniform electric field $E$. Its kinetic energy after travelling a distance $d$ is:
   a) $qEd$
   b) $\frac{1}{2}qEd$
   c) $qE^{2}d$
   d) $\frac{qE}{d}$

11. **[Practice Question]** In a uniform electric field $\vec{E}$, the angle between the electric dipole moment $\vec{p}$ and $\vec{E}$ for **unstable equilibrium** is:
   a) $0^{\circ}$
   b) $90^{\circ}$
   c) $180^{\circ}$
   d) $45^{\circ}$

12. **[Practice Question]** Electric field lines due to a single isolated negative point charge point:
   a) Radially outward
   b) Radially inward
   c) In concentric circles
   d) Parallel to each other

13. **[Practice Question]** The SI unit of electric field intensity is equivalent to:
   a) $\text{J/C}$
   b) $\text{V/m}$
   c) $\text{C/m}$
   d) $\text{N}\cdot\text{m/C}$

14. **[Practice Question]** A short electric dipole is placed in a **non-uniform** electric field. It generally experiences:
   a) Only a torque, no net force
   b) Only a net force, no torque
   c) Both a net force and a torque
   d) Neither force nor torque

15. **[Practice Question]** A proton and an electron are placed in the same uniform electric field. The ratio of the magnitudes of their accelerations $\frac{a_p}{a_e}$ is:
   a) $1$
   b) $\frac{m_e}{m_p}$
   c) $\frac{m_p}{m_e}$
   d) $\sqrt{\frac{m_e}{m_p}}$

#### Answer Key (Topic 11.2)
1. c
2. b
3. d
4. c
5. b
6. b
7. c
8. a
9. b
10. a
11. c
12. b
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 11.2)
1. **c:** Upward electric force $=$ Downward weight: $n e E = \frac{4}{3}\pi r^{3}\rho g \implies r = \left[\frac{3 n e E}{4\pi\rho g}\right]^{1/3}$.
2. **b:** Closer field lines mean stronger $E$, hence greater force and momentum. Field strength order is (i) $>$ (ii) $>$ (iii), so $p_1 > p_2 > p_3$.
3. **d:** $E_x = -\frac{\partial V}{\partial x} = -(6 - 8y) = 2$ at $(1,1,1)$. $E_y = -\frac{\partial V}{\partial y} = -(-8x - 8 + 6z) = 10$. $E_z = -\frac{\partial V}{\partial z} = -6y = -6$. $E = \sqrt{2^{2} + 10^{2} + (-6)^{2}} = \sqrt{4 + 100 + 36} = \sqrt{140} = 2\sqrt{35}\text{ N/C}$. Force $F = qE = 2 \times 2\sqrt{35} = 4\sqrt{35}\text{ N}$.
4. **c:** Dipole field falls off as $1/r^{3}$.
5. **b:** In a uniform field, $\vec{F}_{\text{net}} = 0$, while $\tau = pE\sin\theta$ acts to align the dipole.
6. **b:** $p = q(2a)$ has SI unit $\text{C}\cdot\text{m}$.
7. **c:** Electrostatic field lines NEVER form closed loops (magnetic field lines do!).
8. **a:** Maximum torque $\tau_0 = pE$ (at $\theta = 90^{\circ}$). Potential energy $U = -pE\cos\theta = -\tau_0\cos 60^{\circ} = -\frac{\tau_0}{2}$.
9. **b:** At distance $x$ from $+4q$ between the charges: $\frac{4q}{x^{2}} = \frac{q}{(L - x)^{2}} \implies \frac{2}{x} = \frac{1}{L - x} \implies x = \frac{2L}{3}$.
10. **a:** Work done by the uniform electric field is $W = Fd = qEd$. By the work-energy theorem, kinetic energy gained is $K = qEd$.
11. **c:** Potential energy $U = -pE\cos\theta$ is maximum ($+pE$) when $\theta = 180^{\circ}$, giving unstable equilibrium.
12. **b:** Field lines start on positive charges and terminate on negative charges, so they converge radially inward toward an isolated negative charge.
13. **b:** Since $E = -\frac{dV}{dx}$, $\text{N/C}$ is identically equal to $\text{V/m}$.
14. **c:** In a non-uniform field, the forces on $+q$ and $-q$ are unequal in magnitude, producing a net translational force as well as a torque.
15. **b:** Both have equal charge magnitude $e$, so both experience equal force magnitude $eE$. Since $a = \frac{F}{m}$, $\frac{a_p}{a_e} = \frac{m_e}{m_p}$.

---

## Topic 11.3: Electric Flux and Gauss's Theorem with Applications

### Full Detailed Explanation

#### Everyday Intuition
Hold a butterfly net in a flowing stream of water. The amount of water passing through the net depends on the water speed, the size of the net, and how you tilt it. **Electric Flux** is the exact same idea—it counts the total number of electric field lines piercing through a surface! And **Gauss's Law** is a brilliant shortcut: it tells us that the total flux coming out of ANY closed box depends ONLY on the total charge trapped *inside* the box!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Gauss&apos;s Law: Φ = ∮ E·dA = q_enc / ε₀ (Spherical Gaussian Surface)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u11t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u11t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u11t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u11t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u11t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Gauss&apos;s Law: Φ = ∮ E·dA = q_enc / ε₀ (Spherical Gaussian Surface)</text>
  <circle cx="170" cy="118" r="64" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="2" stroke-dasharray="6,4"/>
  <circle cx="170" cy="118" r="14" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="2"/>
  <text x="170" y="122" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">+q</text>
  <line x1="184" y1="118" x2="262" y2="118" stroke="#B8860B" stroke-width="2.2" marker-end="url(#ag-u11t3)"/>
  <line x1="170" y1="104" x2="170" y2="38" stroke="#B8860B" stroke-width="2" marker-end="url(#ag-u11t3)"/>
  <line x1="170" y1="132" x2="170" y2="196" stroke="#B8860B" stroke-width="2" marker-end="url(#ag-u11t3)"/>
  <text x="270" y="114" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#B8860B">E, dA</text>
  <text x="170" y="212" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">θ = 0° ⇒ Φ = E·4πr²</text>
  <rect x="315" y="54" width="290" height="146" rx="8" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="460" y="78" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Key Gauss Results</text>
  <text x="460" y="102" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#2563EB">Infinite Line (λ): E = λ / (2πε₀r)</text>
  <text x="460" y="126" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#DC2626">Infinite Sheet (σ): E = σ / (2ε₀)</text>
  <text x="460" y="150" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#0F9D58">Conductor Surface: E = σ / ε₀</text>
  <text x="460" y="176" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Hollow Shell: E_in = 0 · E_out = kQ/r²</text>
</svg>

1. **Electric Flux ($\phi_E$):**
   - $\phi_E = \vec{E} \cdot \vec{A} = E A \cos\theta$, where $\theta$ is the angle between $\vec{E}$ and the **area vector $\vec{A}$** (normal to the surface).
   - SI unit: $\text{N}\cdot\text{m}^{2}/\text{C}$ (or $\text{V}\cdot\text{m}$).
2. **Gauss's Theorem (Gauss's Law):**
   - The total electric flux through any closed surface (**Gaussian surface**) is equal to $\frac{1}{\epsilon_0}$ times the net charge $q_{\text{enc}}$ enclosed inside it:
$$\phi_E = \oint \vec{E} \cdot d\vec{A} = \frac{q_{\text{enc}}}{\epsilon_0}$$
   - If a closed surface encloses **no net charge** (or sits in a uniform external field), the **net flux is ZERO** (lines entering $=$ lines leaving).
3. **Three Standard Applications of Gauss's Law (AMUEEE Favorites):**
   - **Infinitely long straight wire** (linear charge density $\lambda$):
$$E = \frac{\lambda}{2\pi\epsilon_0 r} \propto \frac{1}{r}$$
   - **Uniformly charged infinite plane sheet** (surface charge density $\sigma$):
$$E = \frac{\sigma}{2\epsilon_0} \quad (\text{constant, independent of distance } r!)$$
     *(For a conducting sheet / metal plate, $E = \frac{\sigma}{\epsilon_0}$.)*
   - **Uniformly charged thin spherical shell** (radius $R$, charge $Q$):
     * **Outside ($r > R$):** $E = \frac{1}{4\pi\epsilon_0}\frac{Q}{r^{2}}$ (behaves like a point charge at centre).
     * **Inside ($r < R$):** **$E = 0$** (since $q_{\text{enc}} = 0$!).

#### Formulas, Symbols & SI Units
- Electric flux: $\phi_E = E A \cos\theta$
- Gauss's law: $\phi_E = \frac{q_{\text{enc}}}{\epsilon_0}$
- Infinite wire: $E = \frac{\lambda}{2\pi\epsilon_0 r}$
- Infinite non-conducting sheet: $E = \frac{\sigma}{2\epsilon_0}$
- $\phi_E$: Electric flux, SI unit is $\text{N}\cdot\text{m}^{2}/\text{C}$.

#### Common Mistakes & Traps
- **Trap 1:** Using $\theta$ as the angle with the **plane** of the surface instead of the **normal** to the surface! **Correction:** If $\vec{E}$ makes angle $\alpha$ with the plane, then $\theta = 90^{\circ} - \alpha$.
- **Trap 2:** Forgetting that for a **non-conducting** sheet $E = \frac{\sigma}{2\epsilon_0}$, whereas for a **conducting** plate $E = \frac{\sigma}{\epsilon_0}$.

#### AMUEEE Speed Shortcuts
- **Cube Symmetry Flux Tricks:**
  - Charge $q$ at **centre** of cube: flux through **each face** $= \frac{q}{6\epsilon_0}$.
  - Charge $q$ at **corner** of cube: $8$ cubes share it $\implies$ flux through the cube $= \frac{q}{8\epsilon_0}$.
  - Charge $q$ at **face centre**: $2$ cubes share it $\implies$ flux through the cube $= \frac{q}{2\epsilon_0}$.

---

### Solved Examples (Topic 11.3)

#### Example 1 (Basic Foundation)
**Question:** A charge of $8.85 \times 10^{-12}\text{ C}$ is placed inside a closed sphere. Find the total electric flux emerging from the sphere.
**Solution:**
- Step 1: $\phi_E = \frac{q}{\epsilon_0} = \frac{8.85 \times 10^{-12}}{8.85 \times 10^{-12}} = 1\text{ N}\cdot\text{m}^{2}/\text{C}$.

#### Example 2 (Application)
**Question:** A uniformly charged infinite plane sheet has surface charge density $\sigma = 17.7 \times 10^{-12}\text{ C/m}^{2}$. Find the electric field near it.
**Solution:**
- Step 1: $E = \frac{\sigma}{2\epsilon_0} = \frac{17.7 \times 10^{-12}}{2 \times 8.85 \times 10^{-12}} = 1\text{ N/C}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A hollow sphere of radius $R$ has charge $Q$ uniformly distributed on its surface. What is the electric field at a distance $R/2$ from its centre?
**Solution:**
- Step 1: Since $r = R/2 < R$ lies inside the hollow shell, $q_{\text{enc}} = 0 \implies E = 0$.

#### Example 4 (Application)
**Question:** The electric field in a region is given by $\vec{E} = (3\hat{i} + 4\hat{j})\times 10^{3}\text{ N/C}$. Find the electric flux through a flat square surface of side $20\text{ cm}$ lying in the $yz$-plane.
**Solution:**
- Step 1: Area of square: $A = (0.20\text{ m})^{2} = 0.04\text{ m}^{2}$.
- Step 2: Normal vector to the $yz$-plane is along $+\hat{i}$: $\vec{A} = 0.04\hat{i}\text{ m}^{2}$.
- Step 3: Electric flux:
  $$\Phi_E = \vec{E}\cdot\vec{A} = (3 \times 10^{3})(0.04) + (4 \times 10^{3})(0) = 120\text{ N}\cdot\text{m}^{2}/\text{C}$$
- **Answer:** $120\text{ N}\cdot\text{m}^{2}/\text{C}$ (or $\text{V}\cdot\text{m}$).

#### Example 5 (AMUEEE Entrance Level)
**Question:** A solid non-conducting sphere of radius $R$ has a uniform volume charge density $\rho$. Find the ratio of the electric field magnitude at $r = \frac{R}{2}$ to the electric field magnitude at $r = 2R$.
**Solution:**
- Step 1: Inside a uniformly charged solid sphere ($r < R$):
  $$E_{\text{in}}(r) = \frac{\rho r}{3\varepsilon_0} \implies E\!\left(\frac{R}{2}\right) = \frac{\rho R}{6\varepsilon_0}$$
- Step 2: Outside the sphere ($r > R$), total charge is $Q = \frac{4}{3}\pi R^{3}\rho$:
  $$E_{\text{out}}(r) = \frac{Q}{4\pi\varepsilon_0 r^{2}} = \frac{\rho R^{3}}{3\varepsilon_0 r^{2}} \implies E(2R) = \frac{\rho R^{3}}{3\varepsilon_0(4R^{2})} = \frac{\rho R}{12\varepsilon_0}$$
- Step 3: Ratio:
  $$\frac{E(R/2)}{E(2R)} = \frac{\rho R / (6\varepsilon_0)}{\rho R / (12\varepsilon_0)} = 2 : 1$$
- **Answer:** $2 : 1$.

---

### "Try These" Questions (Topic 11.3)
1. **[AMUEEE 2016]** A point charge $+Q$ is placed at a distance $d/2$ directly above the centre of a square of side $d$. The magnitude of electric flux through the square is:
   a) $\frac{Q}{6d}$
   b) $\frac{Q}{6\epsilon_0}$
   c) $\frac{Qd}{6\epsilon_0}$
   d) $\frac{Q\epsilon_0}{6d}$

2. **[AMUEEE 2023]** Imagine a cube of side $a$ placed in a region of constant uniform electric field $E$ directed vertically upward. Which statement about the net electric flux $\phi_E$ through the surface of this cube is true?
   a) $\phi_E = 0$
   b) $\phi_E = 2 E a^{2}$
   c) $\phi_E = 6 E a^{2}$
   d) $\phi_E = E a^{2}$

3. **[AMUEEE 2024]** Two infinite plane sheets each having uniform surface charge density $+\sigma\text{ C/m}^{2}$ are inclined to each other at an angle $30^{\circ}$ (one along x-axis, the other inclined at $30^{\circ}$ above $-x$). The electric field at any arbitrary point P in the region between them is:
   a) $\frac{\sigma}{2\epsilon_0}\left[\left(1 - \frac{\sqrt{3}}{2}\right)\hat{y} - \frac{1}{2}\hat{x}\right]$
   b) $\frac{\sigma}{2\epsilon_0}\left[\left(1 - \frac{\sqrt{3}}{2}\right)\hat{y} + \frac{1}{2}\hat{x}\right]$
   c) $\frac{\sigma}{2\epsilon_0}\left[\left(1 + \frac{\sqrt{3}}{2}\right)\hat{y} - \frac{1}{2}\hat{x}\right]$
   d) $\frac{\sigma}{2\epsilon_0}\left[\left(1 + \frac{\sqrt{3}}{2}\right)\hat{y} + \frac{1}{2}\hat{x}\right]$

<svg viewBox="0 0 640 200" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2024: Two +σ Infinite Sheets Inclined at 30°" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u11q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u11q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u11q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u11q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u11q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="192" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2024: Two +σ Infinite Sheets Inclined at 30°</text>
  <line x1="90" y1="162" x2="560" y2="162" stroke="#DC2626" stroke-width="3.2"/>
  <line x1="340" y1="162" x2="135" y2="54" stroke="#2563EB" stroke-width="3.2"/>
  <text x="275" y="150" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">30°</text>
  <circle cx="240" cy="130" r="5" fill="#0F9D58"/>
  <text x="252" y="132" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">P</text>
  <line x1="240" y1="130" x2="240" y2="78" stroke="#DC2626" stroke-width="2" marker-end="url(#ar-u11q24)"/>
  <text x="248" y="84" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">E₁ = σ/(2ε₀)</text>
  <line x1="240" y1="130" x2="268" y2="88" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u11q24)"/>
  <text x="278" y="98" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">E₂ = σ/(2ε₀)</text>
  <text x="455" y="82" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Sheet 1 (+σ, x-axis)</text>
  <text x="455" y="102" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">E_net = √(E₁² + E₂² + 2E₁E₂ cos 150°)</text>
</svg>


4. **[AMUEEE 2024]** A solid sphere having radius $R$ and uniform charge density $\rho$ has a spherical cavity of radius $R/2$ (touching the centre A and right edge). Point B is on the left diametrically opposite edge. The ratio of magnitudes of electric field $|E_A / E_B|$ is:
   a) $\frac{18}{19}$
   b) $\frac{11}{17}$
   c) $\frac{9}{17}$
   d) $\frac{9}{19}$

5. **[Practice Question]** The electric field due to an infinitely long straight uniformly charged wire at distance $r$ is proportional to:
   a) $r$
   b) $1/r$
   c) $1/r^{2}$
   d) $1/r^{3}$

6. **[Practice Question]** A charge $q$ is placed at one corner of a cube. The total electric flux passing through the cube is:
   a) $\frac{q}{\epsilon_0}$
   b) $\frac{q}{6\epsilon_0}$
   c) $\frac{q}{8\epsilon_0}$
   d) $\frac{q}{24\epsilon_0}$

7. **[Practice Question]** If a Gaussian surface encloses an electric dipole (charges $+q$ and $-q$), the net electric flux through the surface is:
   a) $\frac{2q}{\epsilon_0}$
   b) $\frac{q}{\epsilon_0}$
   c) Zero
   d) $-\frac{q}{\epsilon_0}$

8. **[AMUEEE Pattern Practice]** A point charge $q$ is placed at the centre of a hemispherical bowl of radius $R$ (open circular face horizontal). The electric flux passing through the curved hemispherical surface is:
   a) $\frac{q}{\varepsilon_0}$
   b) $\frac{q}{2\varepsilon_0}$
   c) $\frac{q}{4\varepsilon_0}$
   d) $0$

9. **[Practice Question]** The SI unit of electric flux is:
   a) $\text{N}\cdot\text{m}^{2}/\text{C}$
   b) $\text{N}/\text{C}$
   c) $\text{V}/\text{m}$
   d) $\text{C}/\text{m}^{2}$

10. **[Practice Question]** Two large parallel thin sheets have uniform surface charge densities $+\sigma$ and $-\sigma$. The electric field magnitude in the region **between** the sheets and **outside** the sheets are respectively:
   a) $\frac{\sigma}{\varepsilon_0},\ 0$
   b) $0,\ \frac{\sigma}{\varepsilon_0}$
   c) $\frac{\sigma}{2\varepsilon_0},\ \frac{\sigma}{2\varepsilon_0}$
   d) $\frac{2\sigma}{\varepsilon_0},\ 0$

11. **[Practice Question]** A Gaussian sphere of radius $r$ encloses a charge $+Q$. If the radius of the sphere is doubled to $2r$, the net outward electric flux through the sphere:
   a) Becomes four times
   b) Becomes double
   c) Becomes half
   d) Remains unchanged

12. **[Practice Question]** A charge $q$ is placed at the centre of one face of a cube of side $a$. The total electric flux leaving the cube is:
   a) $\frac{q}{\varepsilon_0}$
   b) $\frac{q}{2\varepsilon_0}$
   c) $\frac{q}{6\varepsilon_0}$
   d) $\frac{q}{8\varepsilon_0}$

13. **[Practice Question]** Inside a uniformly charged hollow spherical conducting shell of radius $R$ carrying charge $Q$, the electric field at distance $r = R/2$ from the centre is:
   a) $\frac{Q}{4\pi\varepsilon_0 R^{2}}$
   b) $\frac{Q}{\pi\varepsilon_0 R^{2}}$
   c) $0$
   d) $\frac{Q}{8\pi\varepsilon_0 R^{2}}$

14. **[Practice Question]** The electric field magnitude at a distance $r$ from an infinite uniformly charged straight wire of linear charge density $\lambda$ is:
   a) $\frac{\lambda}{2\pi\varepsilon_0 r}$
   b) $\frac{\lambda}{4\pi\varepsilon_0 r^{2}}$
   c) $\frac{\lambda}{\varepsilon_0 r}$
   d) $\frac{\lambda}{2\varepsilon_0}$

15. **[Practice Question]** A closed surface has inward flux of $4 \times 10^{3}\text{ N}\cdot\text{m}^{2}/\text{C}$ and outward flux of $8 \times 10^{3}\text{ N}\cdot\text{m}^{2}/\text{C}$. The net charge enclosed inside is:
   a) $+4 \times 10^{3}\varepsilon_0$
   b) $-4 \times 10^{3}\varepsilon_0$
   c) $+12 \times 10^{3}\varepsilon_0$
   d) $0$

#### Answer Key (Topic 11.3)
1. b
2. a
3. a
4. d
5. b
6. c
7. c
8. b
9. a
10. a
11. d
12. b
13. c
14. a
15. a

#### Step-by-Step Solutions (Topic 11.3)
1. **b:** Imagine a cube of side $d$ with the square as its bottom face; $+Q$ is at the exact centre of the cube. By symmetry, flux through one face $= \frac{Q}{6\epsilon_0}$.
2. **a:** In a uniform electric field with no enclosed charge, the flux entering the bottom face ($-Ea^{2}$) exactly cancels the flux leaving the top face ($+Ea^{2}$), so $\phi_E = 0$.
3. **a:** Bottom sheet gives $\vec{E}_1 = \frac{\sigma}{2\epsilon_0}\hat{y}$. Inclined sheet (normal points down-left at $30^{\circ}$ from $-y$) gives $\vec{E}_2 = \frac{\sigma}{2\epsilon_0}(-\sin 30^{\circ}\hat{x} - \cos 30^{\circ}\hat{y}) = \frac{\sigma}{2\epsilon_0}\left(-\frac{1}{2}\hat{x} - \frac{\sqrt{3}}{2}\hat{y}\right)$. Adding gives $\vec{E} = \frac{\sigma}{2\epsilon_0}\left[\left(1 - \frac{\sqrt{3}}{2}\right)\hat{y} - \frac{1}{2}\hat{x}\right]$.
4. **d:** At A (centre of big sphere, on surface of cavity): $E_{\text{big}} = 0$, $E_{\text{cav}} = \frac{\rho(R/2)}{3\epsilon_0} = \frac{\rho R}{6\epsilon_0}$. At B (surface of big sphere, distance $3R/2$ from cavity centre): $E_{\text{big}} = \frac{\rho R}{3\epsilon_0}$, $E_{\text{cav}} = \frac{\rho(R/2)^{3}}{3\epsilon_0 (3R/2)^{2}} = \frac{\rho R}{54\epsilon_0}$. Net $E_B = \frac{\rho R}{3\epsilon_0} - \frac{\rho R}{54\epsilon_0} = \frac{17\rho R}{54\epsilon_0}$ (or if cavity is on same side, $\frac{19\rho R}{54\epsilon_0}$). Wait: $|E_A / E_B| = \frac{1/6}{17/54} = \frac{9}{17}$ or $\frac{9}{19}$. Since B is on the left edge (opposite side of cavity), both fields point outward (left) for big sphere and rightward (inward) for negative cavity, so they subtract: $\frac{1}{3} - \frac{1}{54} = \frac{17}{54} \implies \frac{9}{17}$! *(Note: check sign carefully: big sphere field at B is left; negative cavity pulls B to the right, so $E_B = \frac{17}{54}\frac{\rho R}{\epsilon_0} \implies \text{ratio } \frac{9}{17}$, option c!)*
5. **b:** $E = \frac{\lambda}{2\pi\epsilon_0 r} \propto \frac{1}{r}$.
6. **c:** A corner is shared by $8$ identical cubes, so flux through one cube is $\frac{q}{8\epsilon_0}$.
7. **c:** Net enclosed charge $q_{\text{enc}} = +q - q = 0$, so $\phi_E = 0$.
8. **b:** By Gauss's law and symmetry, a full sphere encloses total flux $\frac{q}{\varepsilon_0}$, so the hemisphere intercepts half of it: $\frac{q}{2\varepsilon_0}$.
9. **a:** $\Phi_E = E A \cos\theta$ has unit $(\text{N/C})\cdot\text{m}^{2} = \text{N}\cdot\text{m}^{2}/\text{C}$ (equivalently $\text{V}\cdot\text{m}$).
10. **a:** Each sheet produces field $\frac{\sigma}{2\varepsilon_0}$. Between them the fields add to $\frac{\sigma}{\varepsilon_0}$; outside they cancel to $0$.
11. **d:** By Gauss's theorem, $\Phi_E = \frac{Q_{\text{enc}}}{\varepsilon_0}$ depends only on the enclosed charge, not on the size or shape of the Gaussian surface.
12. **b:** Two identical cubes joined along that face fully enclose the charge $q$. By symmetry, half the total flux $\frac{q}{\varepsilon_0}$ leaves each cube: $\frac{q}{2\varepsilon_0}$.
13. **c:** A concentric Gaussian sphere of radius $r < R$ encloses zero charge ($Q_{\text{enc}} = 0$), so by symmetry $E = 0$ everywhere inside.
14. **a:** Applying Gauss's law to a coaxial cylinder of radius $r$ and length $L$: $E(2\pi r L) = \frac{\lambda L}{\varepsilon_0} \implies E = \frac{\lambda}{2\pi\varepsilon_0 r}$.
15. **a:** Net outward flux $\Phi_{\text{net}} = 8 \times 10^{3} - 4 \times 10^{3} = +4 \times 10^{3}\text{ N}\cdot\text{m}^{2}/\text{C}$. So $q_{\text{enc}} = \varepsilon_0 \Phi_{\text{net}} = +4 \times 10^{3}\varepsilon_0$.

---

## Topic 11.4: Electric Potential, Equipotential Surfaces, and Electrical Potential Energy

### Full Detailed Explanation

#### Everyday Intuition
Just as water always flows downhill from a higher height to a lower height, positive electric charge always flows from **higher electric potential** to **lower electric potential**! Potential is simply "electrical height"—it is a **scalar** (no direction headaches!), making it super easy to calculate for multiple charges.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Equipotential Surfaces (⊥ to E-Field) &amp;amp; Electrostatic Potential" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u11t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u11t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u11t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u11t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u11t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Equipotential Surfaces (⊥ to E-Field) &amp;amp; Electrostatic Potential</text>
  <circle cx="170" cy="118" r="14" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="2"/>
  <text x="170" y="122" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">+Q</text>
  <circle cx="170" cy="118" r="36" fill="none" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="5,3"/>
  <circle cx="170" cy="118" r="62" fill="none" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="184" y1="118" x2="255" y2="118" stroke="#DC2626" stroke-width="2" marker-end="url(#ar-u11t4)"/>
  <line x1="170" y1="104" x2="170" y2="42" stroke="#DC2626" stroke-width="1.8" marker-end="url(#ar-u11t4)"/>
  <text x="262" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">E ⊥ surf.</text>
  <text x="170" y="200" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#2563EB">V = kQ/r · Concentric spheres</text>
  <rect x="315" y="54" width="290" height="142" rx="8" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="460" y="80" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Key Potential Formulas</text>
  <text x="460" y="106" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#2563EB">E = −dV/dr (points high → low V)</text>
  <text x="460" y="130" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#DC2626">Work on equipotential: W = qΔV = 0</text>
  <text x="460" y="154" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#0F9D58">Pair PE: U = k q₁q₂ / r</text>
  <text x="460" y="178" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Dipole: V = kp cos θ / r²</text>
</svg>

1. **Electric Potential ($V$) & Potential Difference ($\Delta V$):**
   - Work done per unit positive test charge in bringing it slowly from infinity to a point:
$$V = \frac{W_{\infty \to P}}{q_0} = \frac{1}{4\pi\epsilon_0}\frac{q}{r}$$
   - Work done in moving charge $q$ from A to B: $W_{AB} = q(V_B - V_A)$.
   - **Due to a short dipole:** $V = \frac{1}{4\pi\epsilon_0}\frac{p\cos\theta}{r^{2}}$ (zero everywhere on the equatorial plane where $\theta = 90^{\circ}$!).
   - **Relation with Electric Field:** $E = -\frac{dV}{dr}$ (electric field always points in the direction of **decreasing** potential!).
2. **Equipotential Surfaces:**
   - Surfaces where electric potential $V$ is the **same at every point**.
   - **Zero work** is done in moving a charge along an equipotential surface.
   - Electric field lines are ALWAYS **perpendicular** to equipotential surfaces.
   - The entire surface and interior of a charged **conductor** in electrostatic equilibrium is an equipotential volume!
3. **Electrical Potential Energy ($U$):**
   - **System of two point charges:** $U = \frac{1}{4\pi\epsilon_0}\frac{q_1 q_2}{r}$ (positive for like charges, negative for unlike charges).
   - **Dipole in a uniform electric field:**
$$U = -\vec{p} \cdot \vec{E} = -p E \cos\theta$$
   - Work done in rotating a dipole from $\theta_1$ to $\theta_2$: $W = pE(\cos\theta_1 - \cos\theta_2)$.

#### Formulas, Symbols & SI Units
- Point charge potential: $V = \frac{1}{4\pi\epsilon_0}\frac{q}{r}$
- Work done moving charge: $W = q(V_f - V_i)$
- Potential energy of two charges: $U = \frac{1}{4\pi\epsilon_0}\frac{q_1 q_2}{r}$
- Dipole potential energy: $U = -pE\cos\theta$
- $V$: Electric potential, SI unit is volt ($\text{V} = \text{J/C}$).
- $U$: Electrostatic potential energy, SI unit is joule ($\text{J}$).

#### Common Mistakes & Traps
- **Trap 1:** Forgetting the **sign** of charges when adding potentials! **Correction:** Potential is a scalar, so always include $+$ or $-$ signs ($V = kq_1/r_1 + kq_2/r_2$).
- **Trap 2:** Forgetting that inside a charged hollow conducting sphere, $E = 0$ does NOT mean $V = 0$! Inside, $V = \text{constant} = \frac{kQ}{R}$.

#### AMUEEE Speed Shortcuts
- **Coalescing Charged Droplets (Huge AMUEEE Favorite!):** When $n$ identical charged droplets each of potential $V$ merge into one big drop:
$$V_{\text{big}} = n^{2/3} V$$
  *(Example: $n = 125 = 5^{3} \implies V_{\text{big}} = 5^{2} V = 25 V$!)*

---

### Solved Examples (Topic 11.4)

#### Example 1 (Basic Foundation)
**Question:** Find the electric potential at a distance of $9\text{ cm}$ from a point charge of $+2\ \mu\text{C}$.
**Solution:**
- Step 1: $V = \frac{kq}{r} = \frac{9 \times 10^{9} \times 2 \times 10^{-6}}{0.09} = 2 \times 10^{5}\text{ V}$.

#### Example 2 (Application)
**Question:** How much work is done in moving a charge of $5\text{ C}$ across two points having a potential difference of $12\text{ V}$?
**Solution:**
- Step 1: $W = q \Delta V = 5 \times 12 = 60\text{ J}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** $64$ identical water droplets each charged to $10\text{ V}$ coalesce to form a single large drop. Find the potential of the large drop.
**Solution:**
- Step 1: $V_{\text{big}} = n^{2/3} V = (64)^{2/3} \times 10 = (4^{3})^{2/3} \times 10 = 16 \times 10 = 160\text{ V}$.

#### Example 4 (Application)
**Question:** Three point charges $+q, +q,$ and $-q$ are located at the vertices of an equilateral triangle of side $a$. Find the electrostatic potential energy $U$ of this system.
**Solution:**
- Step 1: There are $\binom{3}{2} = 3$ pairs of charges: $(+q, +q)$, $(+q, -q)$, and $(+q, -q)$, all separated by $a$.
- Step 2: Sum pairwise potential energies:
  $$U = \frac{1}{4\pi\varepsilon_0}\left[\frac{(+q)(+q)}{a} + \frac{(+q)(-q)}{a} + \frac{(+q)(-q)}{a}\right]$$
  $$U = \frac{1}{4\pi\varepsilon_0}\left(\frac{q^{2} - q^{2} - q^{2}}{a}\right) = -\frac{q^{2}}{4\pi\varepsilon_0 a}$$
- The negative sign shows the system is bound (external work is required to separate them to infinity).
- **Answer:** $-\frac{q^{2}}{4\pi\varepsilon_0 a}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** An $\alpha$-particle (charge $+2e$) of kinetic energy $K = 5.0\text{ MeV}$ is fired head-on toward a stationary gold nucleus ($Z = 79$). Calculate its distance of closest approach $r_0$ in femtometres ($\text{fm}$). (Use $\frac{1}{4\pi\varepsilon_0} = 9 \times 10^{9}\text{ N}\cdot\text{m}^{2}/\text{C}^{2}$, $e = 1.6 \times 10^{-19}\text{ C}$.)
**Solution:**
- Step 1: At closest approach, initial kinetic energy is wholly converted into electrostatic potential energy:
  $$K = \frac{1}{4\pi\varepsilon_0}\frac{(Ze)(2e)}{r_0}$$
- Step 2: Convert $K$ to joules: $K = 5.0 \times 10^{6} e$.
- Step 3: Cancel one factor of $e$:
  $$r_0 = \frac{9 \times 10^{9} \times 2 \times 79 \times (1.6 \times 10^{-19})}{5.0 \times 10^{6}}$$
  $$r_0 = \frac{1.422 \times 10^{12} \times 1.6 \times 10^{-19}}{5.0 \times 10^{6}} \approx 4.55 \times 10^{-14}\text{ m} = 45.5\text{ fm}$$
- **Answer:** $\approx 45.5\text{ fm}$.

---

### "Try These" Questions (Topic 11.4)
1. **[AMUEEE 2015]** The potential at a point $x$ (measured in $\mu\text{m}$) due to some charges situated on the x-axis is $V(x) = \frac{20}{x^{2} - 4}\text{ volt}$. The electric field $E$ at $x = 4\ \mu\text{m}$ is given by:
   a) $\frac{10}{9}\text{ volt}/\mu\text{m}$ in the $+x$ direction
   b) $\frac{10}{9}\text{ volt}/\mu\text{m}$ in the $-x$ direction
   c) $\frac{20}{9}\text{ volt}/\mu\text{m}$ in the $+x$ direction
   d) $\frac{20}{9}\text{ volt}/\mu\text{m}$ in the $-x$ direction

2. **[AMUEEE 2015]** Two concentric spherical shells of radii $r_1$ and $r_2$ have similar charges and equal surface charge densities ($\sigma$). What is the potential at the common centre?
   a) $\frac{\sigma}{\epsilon_0}(r_1 + r_2)$
   b) $\frac{\sigma}{\epsilon_0}(r_1 - r_2)$
   c) $\frac{\sigma}{\epsilon_0}\frac{r_1^{2}}{r_2}$
   d) $\frac{\sigma}{\epsilon_0}\frac{r_2^{2}}{r_1}$

3. **[AMUEEE 2019]** $n$ small metal drops of the same size are charged to $V$ volt each. If they coalesce to form a single large drop, then its potential will be:
   a) $\frac{V}{n}$
   b) $V n$
   c) $V n^{1/3}$
   d) $V n^{2/3}$

4. **[AMUEEE 2023]** Two positive charges $Q$ and $4Q$ are placed at points A and B respectively, separated by distance $d$. The total electric potential due to these charges is minimum at point P on the line through A and B. What is the distance of P from A?
   a) $\frac{d}{2}$
   b) $\frac{d}{\sqrt{2}}$
   c) $\frac{d}{3}$
   d) $\frac{d}{\sqrt{3}}$

5. **[Practice Question]** The work done in moving a charge of $2\text{ C}$ on an equipotential surface of $10\text{ V}$ is:
   a) $20\text{ J}$
   b) $5\text{ J}$
   c) $0\text{ J}$
   d) $10\text{ J}$

6. **[Practice Question]** The electric potential on the equatorial line of an electric dipole is:
   a) $\frac{kp}{r^{2}}$
   b) $\frac{2kp}{r^{2}}$
   c) Zero
   d) Infinite

7. **[Practice Question]** The work done in rotating an electric dipole of moment $p$ from stable equilibrium ($\theta = 0^{\circ}$) to unstable equilibrium ($\theta = 180^{\circ}$) in a uniform electric field $E$ is:
   a) $0$
   b) $pE$
   c) $2pE$
   d) $-2pE$

8. **[AMUEEE 2023]** A metal sphere of radius $a$ carries a charge $Q$. It is surrounded, out to radius $b$, by linear dielectric material of permittivity $\varepsilon$. The potential at the center (relative to infinity) is:
   a) $\frac{Q}{4\pi}\left[\frac{1}{\varepsilon_0 b} + \frac{1}{\varepsilon a}\right]$
   b) $\frac{Q}{4\pi}\left[\frac{1}{\varepsilon_0 b} + \frac{1}{\varepsilon a} - \frac{1}{\varepsilon b}\right]$
   c) $\frac{Q}{4\pi}\left[\frac{1}{\varepsilon_0 b} + \frac{1}{\varepsilon a} + \frac{1}{\varepsilon b}\right]$
   d) $\frac{Q}{4\pi}\left[\frac{1}{\varepsilon_0 b} - \frac{1}{\varepsilon a} - \frac{1}{\varepsilon b}\right]$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="240" height="200">
  <rect width="240" height="200" fill="#ffffff" rx="6"/>
  <circle cx="120" cy="100" r="76" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
  <circle cx="120" cy="100" r="40" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
  <circle cx="120" cy="100" r="2.5" fill="#0f172a"/>
  <!-- Radius a -->
  <line x1="120" y1="100" x2="120" y2="140" stroke="#1e293b" stroke-width="1.5"/>
  <polygon points="120,140 116,133 124,133" fill="#1e293b"/>
  <text x="110" y="126" font-size="12" font-weight="bold" fill="#0f172a">a</text>
  <!-- Radius b -->
  <line x1="120" y1="100" x2="196" y2="100" stroke="#0369a1" stroke-width="1.5"/>
  <polygon points="196,100 189,96 189,104" fill="#0369a1"/>
  <text x="172" y="93" font-size="12" font-weight="bold" fill="#0369a1">b</text>
  <!-- Labels -->
  <text x="120" y="88" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">Q</text>
  <text x="120" y="45" font-size="11" text-anchor="middle" fill="#0369a1">Dielectric (&#949;)</text>
  <text x="195" y="32" font-size="11" fill="#475569">Air (&#949;&#8320;)</text>
</svg>

9. **[Practice Question]** A proton is accelerated from rest through a potential difference of $1\text{ V}$. The kinetic energy gained by it is:
   a) $1\text{ J}$
   b) $1\text{ eV}$
   c) $1.6\text{ eV}$
   d) $10^{-19}\text{ eV}$

10. **[Practice Question]** The potential at the surface of a uniformly charged hollow conducting sphere of radius $R$ is $V_0$. The potential at a point at distance $\frac{R}{2}$ from its centre is:
   a) $0$
   b) $\frac{V_0}{2}$
   c) $V_0$
   d) $2V_0$

11. **[Practice Question]** Two point charges $+3\ \mu\text{C}$ and $-3\ \mu\text{C}$ are placed at $A$ and $B$ separated by $6\text{ cm}$. The equipotential surface of zero potential is:
   a) A sphere centred at $A$
   b) A plane perpendicular to $AB$ passing through its midpoint
   c) A cylinder around $AB$
   d) Does not exist

12. **[Practice Question]** Can two distinct equipotential surfaces intersect each other?
   a) Yes, at high fields
   b) Yes, inside dielectrics
   c) No, because electric potential cannot have two values at one point
   d) Yes, for dipoles

13. **[Practice Question]** For a uniform electric field $E$ along the $+x$-direction, if potential at $x = 0$ is $10\text{ V}$ and at $x = 2\text{ m}$ is $4\text{ V}$, the magnitude of $E$ is:
   a) $2\text{ V/m}$
   b) $3\text{ V/m}$
   c) $5\text{ V/m}$
   d) $7\text{ V/m}$

14. **[Practice Question]** A solid uniformly charged insulating sphere of radius $R$ has surface potential $V_s$. The potential at its centre is:
   a) $0$
   b) $V_s$
   c) $\frac{3}{2}V_s$
   d) $2V_s$

15. **[Practice Question]** In bringing a positive test charge from infinity toward a fixed positive source charge, the electrostatic potential energy of the system:
   a) Increases
   b) Decreases
   c) Remains constant
   d) Becomes zero

#### Answer Key (Topic 11.4)
1. a
2. a
3. d
4. c
5. c
6. c
7. c
8. b
9. b
10. c
11. b
12. c
13. b
14. c
15. a

#### Step-by-Step Solutions (Topic 11.4)
1. **a:** $E = -\frac{dV}{dx} = -\frac{d}{dx}\left(20(x^{2} - 4)^{-1}\right) = +\frac{40x}{(x^{2} - 4)^{2}}$. At $x = 4$, $E = \frac{40(4)}{(16 - 4)^{2}} = \frac{160}{144} = +\frac{10}{9}\text{ V}/\mu\text{m}$ (in $+x$ direction).
2. **a:** Potential at centre of a shell of radius $r$ is $V = \frac{1}{4\pi\epsilon_0}\frac{4\pi r^{2}\sigma}{r} = \frac{\sigma r}{\epsilon_0}$. Adding both shells: $V_{\text{total}} = \frac{\sigma}{\epsilon_0}(r_1 + r_2)$.
3. **d:** $R = n^{1/3}r$, $Q = nq \implies V_{\text{big}} = \frac{k(nq)}{n^{1/3}r} = n^{2/3} V$.
4. **c:** Potential is minimum where $\frac{dV}{dx} = 0$ (i.e., electric field $E = 0$). Between $Q$ and $4Q$, $E = 0$ at $x = \frac{d}{1 + \sqrt{4}} = \frac{d}{3}$ from A.
5. **c:** On an equipotential surface, $\Delta V = 0 \implies W = q\Delta V = 0$.
6. **c:** At $\theta = 90^{\circ}$, $V = \frac{kp\cos 90^{\circ}}{r^{2}} = 0$.
7. **c:** $W = pE(\cos 0^{\circ} - \cos 180^{\circ}) = pE(1 - (-1)) = 2pE$.
8. **b:** By Gauss's law for $\vec{D}$, $E = \frac{Q}{4\pi\varepsilon_0 r^{2}}$ for $r > b$, $E = \frac{Q}{4\pi\varepsilon r^{2}}$ for $a < r < b$, and $E = 0$ inside the metal sphere ($r < a$). Integrating from $\infty$ to $0$: $V(0) = \int_b^{\infty}\frac{Q}{4\pi\varepsilon_0 r^{2}}\,dr + \int_a^b\frac{Q}{4\pi\varepsilon r^{2}}\,dr = \frac{Q}{4\pi}\left[\frac{1}{\varepsilon_0 b} + \frac{1}{\varepsilon a} - \frac{1}{\varepsilon b}\right]$.
9. **b:** By definition, $1\text{ eV}$ is the energy gained by a particle of charge magnitude $e$ accelerated through a potential difference of $1\text{ V}$.
10. **c:** Since $E = 0$ inside a hollow conducting sphere, potential is constant throughout its interior and equals the surface potential $V_0$.
11. **b:** Every point on the perpendicular bisector plane is equidistant from $+3\ \mu\text{C}$ and $-3\ \mu\text{C}$, so $V = \frac{kq}{r} - \frac{kq}{r} = 0$.
12. **c:** At any point of intersection, the potential would have two different values (and the electric field two directions), which is impossible.
13. **b:** $E = -\frac{\Delta V}{\Delta x} = -\frac{4 - 10}{2} = 3\text{ V/m}$.
14. **c:** For a solid uniformly charged sphere, $V(r) = \frac{kQ}{2R^{3}}(3R^{2} - r^{2})$. At $r = 0$, $V(0) = \frac{3}{2}\frac{kQ}{R} = \frac{3}{2}V_s$.
15. **a:** External work must be done against the repulsive force, so $U = +\frac{kqQ}{r}$ increases as $r$ decreases.

---

## Topic 11.5: Conductors, Dielectrics, Capacitors, Combinations, and Energy Stored

### Full Detailed Explanation

#### Everyday Intuition
A **Capacitor** is like a small, super-fast rechargeable tank that stores electric charge and electrical energy—for example, the flash in your phone camera charges up a capacitor and dumps all its energy in a split second to create a bright flash! Putting an insulating material (**Dielectric**) between the two metal plates of a capacitor boosts its storage capacity by a factor $K$.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Parallel-Plate Capacitor (C = Kε₀A/d), Series &amp;amp; Parallel Combos" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u11t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u11t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u11t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u11t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u11t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Parallel-Plate Capacitor (C = Kε₀A/d), Series &amp;amp; Parallel Combos</text>
  <!-- Parallel plate with dielectric -->
  <rect x="92" y="64" width="12" height="106" fill="#DC2626"/>
  <rect x="108" y="68" width="44" height="98" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="1.5"/>
  <rect x="156" y="64" width="12" height="106" fill="#2563EB"/>
  <text x="80" y="118" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="end" fill="#DC2626">+Q</text>
  <text x="180" y="118" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">−Q</text>
  <text x="130" y="122" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">K</text>
  <line x1="98" y1="184" x2="162" y2="184" stroke="currentColor" stroke-width="1.4" marker-start="url(#ak-u11t5)" marker-end="url(#ak-u11t5)"/>
  <text x="130" y="200" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">d · C = Kε₀A/d</text>
  <line x1="235" y1="45" x2="235" y2="210" stroke="#64748B" stroke-dasharray="4,4"/>
  <!-- Series vs Parallel -->
  <text x="430" y="68" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">Series: 1/C_eq = 1/C₁ + 1/C₂ (same Q)</text>
  <line x1="330" y1="92" x2="395" y2="92" stroke="currentColor" stroke-width="2"/>
  <line x1="395" y1="78" x2="395" y2="106" stroke="#DC2626" stroke-width="3"/>
  <line x1="406" y1="78" x2="406" y2="106" stroke="#DC2626" stroke-width="3"/>
  <line x1="406" y1="92" x2="455" y2="92" stroke="currentColor" stroke-width="2"/>
  <line x1="455" y1="78" x2="455" y2="106" stroke="#DC2626" stroke-width="3"/>
  <line x1="466" y1="78" x2="466" y2="106" stroke="#DC2626" stroke-width="3"/>
  <line x1="466" y1="92" x2="530" y2="92" stroke="currentColor" stroke-width="2"/>
  <text x="430" y="138" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Parallel: C_eq = C₁ + C₂ (same V)</text>
  <rect x="278" y="160" width="305" height="44" rx="7" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="430" y="186" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">U = ½CV² = Q²/(2C) = ½QV · u_E = ½ε₀E²</text>
</svg>

1. **Conductors vs. Dielectrics:**
   - **Conductors:** Have abundant **free electrons**; inside a conductor in electrostatic equilibrium, $E_{\text{inside}} = 0$ and all excess charge resides on the outer surface.
   - **Dielectrics (Insulators):** Have **bound charges** (no free electrons). In an external field, their molecules stretch/align (**Electric Polarization**), creating an internal opposing field that reduces the net field to $E/K$.
2. **Capacitance ($C$):**
   - Ratio of charge stored to potential difference: $C = \frac{Q}{V}$ (SI unit: farad, $\text{F}$).
   - **Parallel Plate Capacitor (area $A$, separation $d$):**
     * In air/vacuum: $C_0 = \frac{\epsilon_0 A}{d}$.
     * Completely filled with dielectric $K$: $C = K C_0 = \frac{K \epsilon_0 A}{d}$.
     * Partially filled with dielectric slab of thickness $t$: $C = \frac{\epsilon_0 A}{d - t + t/K}$.
3. **Combinations of Capacitors (OPPOSITE to Resistors!):**
   - **Series** (same charge $Q$ on each):
$$\frac{1}{C_s} = \frac{1}{C_1} + \frac{1}{C_2} + \dots \quad \text{(Minimum capacitance)}$$
   - **Parallel** (same voltage $V$ across each):
$$C_p = C_1 + C_2 + \dots \quad \text{(Maximum capacitance)}$$
4. **Energy Stored in a Capacitor ($U$):**
$$U = \frac{1}{2} C V^{2} = \frac{Q^{2}}{2C} = \frac{1}{2} Q V$$
   - **Energy density** (energy per unit volume in electric field $E$): $u = \frac{1}{2}\epsilon_0 E^{2}$.

#### Formulas, Symbols & SI Units
- Capacitance: $C = \frac{Q}{V}$
- Parallel plate capacitor: $C = \frac{K\epsilon_0 A}{d}$
- Energy stored: $U = \frac{1}{2}CV^{2} = \frac{Q^{2}}{2C}$
- $C$: Capacitance, SI unit is farad ($\text{F}$).

#### Common Mistakes & Traps
- **Trap 1 (THE #1 CAPACITOR TRAP IN AMUEEE):** Inserting a dielectric $K$ when the **battery is disconnected** vs. **battery remains connected**!
  - **Battery DISCONNECTED (Isolated):** **$Q$ stays CONSTANT**! $C \to KC$, $V \to V/K$, $E \to E/K$, Energy $U = \frac{Q^{2}}{2C} \to U/K$ (**decreases**).
  - **Battery CONNECTED:** **$V$ stays CONSTANT**! $C \to KC$, $Q \to KQ$, $E \to E$, Energy $U = \frac{1}{2}CV^{2} \to KU$ (**increases**).
- **Trap 2:** Using resistor formulas for capacitors! Remember: capacitors in **parallel** add directly ($C_1 + C_2$).

#### AMUEEE Speed Shortcuts
- **Identical Capacitors ($n$ each of $C$):** Minimum (series) $= C/n$; Maximum (parallel) $= nC$. Ratio $C_{\max} / C_{\min} = n^{2}$.

---

### Solved Examples (Topic 11.5)

#### Example 1 (Basic Foundation)
**Question:** A $10\ \mu\text{F}$ capacitor is charged to $100\text{ V}$. Find the charge and energy stored in it.
**Solution:**
- Step 1: $Q = C V = 10 \times 10^{-6} \times 100 = 10^{-3}\text{ C} = 1\text{ mC}$.
- Step 2: $U = \frac{1}{2} C V^{2} = \frac{1}{2}(10 \times 10^{-6})(100)^{2} = 0.05\text{ J}$.

#### Example 2 (Application)
**Question:** Two capacitors of $3\ \mu\text{F}$ and $6\ \mu\text{F}$ are connected in series across a $12\text{ V}$ battery. Find the equivalent capacitance and total charge.
**Solution:**
- Step 1: $C_s = \frac{C_1 C_2}{C_1 + C_2} = \frac{3 \times 6}{3 + 6} = 2\ \mu\text{F}$.
- Step 2: $Q = C_s V = 2 \times 12 = 24\ \mu\text{C}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A parallel plate capacitor of capacitance $C$ is charged to potential $V$ and then disconnected from the battery. A dielectric slab of $K = 4$ is inserted. Find the new potential difference and energy stored.
**Solution:**
- Step 1: Battery disconnected $\implies Q$ is constant.
- Step 2: $V' = V/K = V/4$ and $U' = U/K = U/4$.

#### Example 4 (Application)
**Question:** A parallel-plate capacitor has plate area $A = 200\text{ cm}^{2}$ and separation $d = 2\text{ mm}$. A dielectric slab of thickness $t = 1\text{ mm}$ and dielectric constant $K = 5$ is inserted parallel to the plates. Find the new capacitance (in $\text{pF}$). (Take $\varepsilon_0 = 8.85 \times 10^{-12}\text{ F/m}$.)
**Solution:**
- Step 1: Effective air thickness with slab inserted:
  $$d_{\text{eff}} = d - t + \frac{t}{K} = 2 - 1 + \frac{1}{5} = 1.2\text{ mm} = 1.2 \times 10^{-3}\text{ m}$$
- Step 2: Plate area: $A = 200 \times 10^{-4} = 2 \times 10^{-2}\text{ m}^{2}$.
- Step 3: New capacitance:
  $$C = \frac{\varepsilon_0 A}{d_{\text{eff}}} = \frac{8.85 \times 10^{-12} \times 2 \times 10^{-2}}{1.2 \times 10^{-3}} = 1.475 \times 10^{-10}\text{ F} = 147.5\text{ pF}$$
- **Answer:** $147.5\text{ pF}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A $4\ \mu\text{F}$ capacitor charged to $100\text{ V}$ is disconnected from the battery and connected in parallel across an uncharged $6\ \mu\text{F}$ capacitor. Find (a) the common potential difference $V$ and (b) the heat energy lost during charge redistribution.
**Solution:**
- Step 1: Initial charge $q_1 = C_1 V_1 = 4 \times 100 = 400\ \mu\text{C}$; $q_2 = 0$.
- Step 2: Common potential:
  $$V = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} = \frac{400}{4 + 6} = 40\text{ V}$$
- Step 3: Energy loss formula:
  $$\Delta U = \frac{1}{2}\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^{2} = \frac{1}{2}\frac{4 \times 6}{10} \times 10^{-6} \times (100 - 0)^{2}$$
  $$\Delta U = 1.2 \times 10^{-6} \times 10^{4} = 1.2 \times 10^{-2}\text{ J} = 12\text{ mJ}$$
- **Answer:** $V = 40\text{ V}$ and heat lost $= 12\text{ mJ}$.

---

### "Try These" Questions (Topic 11.5)
1. **[AMUEEE 2019]** A parallel plate air capacitor is charged and then isolated. When a dielectric material is inserted between the plates of the capacitor, which of the following does NOT change?
   a) Electric field between the plates
   b) Potential difference across the plates
   c) Charge on the plates
   d) Energy stored in the capacitor

2. **[AMUEEE 2020]** Two identical parallel plate capacitors A and B are connected in parallel to a battery $V$ with switch S (in branch B) closed. The switch S is now opened and the free space between the plates of both capacitors is filled with a dielectric of constant $2$. What will be the ratio of total electrostatic energy stored in both capacitors before and after the introduction of the dielectric?
   a) $2 : 1$
   b) $5 : 1$
   c) $4 : 5$
   d) $5 : 4$

3. **[AMUEEE 2023]** The potential difference across a $5.0\text{ pF}$ capacitor is increased from $0.40\text{ V}$ to $1.20\text{ V}$. The factor by which the stored energy increases is:
   a) $2$
   b) $4$
   c) $6$
   d) $9$

4. **[AMUEEE 2025]** Two parallel plate air capacitors of the same capacity $C$ are connected in series to a battery of emf $E$. Then one of the capacitors is completely filled with dielectric material of constant $K$. The change in the effective capacity of the series combination is:
   a) $\frac{C}{2}\left[\frac{K - 1}{K + 1}\right]$
   b) $\frac{2}{C}\left[\frac{K - 1}{K + 1}\right]$
   c) $\frac{C}{2}\left[\frac{K + 1}{K - 1}\right]$
   d) $\frac{C}{2}\left[\frac{K - 1}{K + 1}\right]^{2}$

5. **[Practice Question]** The capacitance of a parallel plate capacitor does NOT depend on:
   a) Area of the plates
   b) Distance between the plates
   c) Medium between the plates
   d) Charge on the plates

6. **[Practice Question]** Four capacitors each of $4\ \mu\text{F}$ are connected in parallel. Their equivalent capacitance is:
   a) $1\ \mu\text{F}$
   b) $4\ \mu\text{F}$
   c) $16\ \mu\text{F}$
   d) $8\ \mu\text{F}$

7. **[Practice Question]** The electrostatic energy density in a vacuum with electric field $E$ is:
   a) $\frac{1}{2}\epsilon_0 E$
   b) $\frac{1}{2}\epsilon_0 E^{2}$
   c) $\epsilon_0 E^{2}$
   d) $\frac{E^{2}}{2\epsilon_0}$

8. **[AMUEEE Pattern Practice]** A parallel-plate capacitor is connected across a battery of constant voltage $V$. Keeping the battery connected, a dielectric slab of constant $K$ is completely inserted between the plates. The energy stored in the capacitor becomes:
   a) $K$ times
   b) $\frac{1}{K}$ times
   c) $K^{2}$ times
   d) Unchanged

9. **[Practice Question]** A parallel-plate air capacitor has capacitance $C$. If a very thin metallic foil is placed midway between and parallel to the plates (not touching either plate), the capacitance becomes:
   a) $\frac{C}{2}$
   b) $C$
   c) $2C$
   d) $\infty$

10. **[Practice Question]** Two capacitors $C_1$ and $C_2$ are connected in **series** across a battery. They carry:
   a) Equal potential differences
   b) Equal charges
   c) Equal stored energies
   d) Charges proportional to $C_1 : C_2$

11. **[Practice Question]** In a parallel-plate capacitor filled uniformly with a dielectric of constant $K$, the electrostatic energy density is:
   a) $\frac{1}{2}\varepsilon_0 E^{2}$
   b) $\frac{1}{2}K\varepsilon_0 E^{2}$
   c) $\frac{\varepsilon_0 E^{2}}{2K}$
   d) $K\varepsilon_0 E^{2}$

12. **[Practice Question]** The equivalent capacitance of two capacitors $6\ \mu\text{F}$ and $3\ \mu\text{F}$ connected in series is:
   a) $9\ \mu\text{F}$
   b) $4.5\ \mu\text{F}$
   c) $2\ \mu\text{F}$
   d) $1.5\ \mu\text{F}$

13. **[Practice Question]** The capacitance of Earth treated as an isolated conducting sphere of radius $6400\text{ km}$ is approximately:
   a) $711\ \mu\text{F}$
   b) $1\text{ F}$
   c) $6.4\text{ mF}$
   d) $71.1\ \mu\text{F}$

14. **[Practice Question]** When a battery charges a capacitor of capacitance $C$ to voltage $V$, the ratio of energy stored in the capacitor to total work done by the battery is:
   a) $1 : 1$
   b) $1 : 2$
   c) $2 : 1$
   d) $1 : 4$

15. **[Practice Question]** Which of the following is a **polar** molecule (possessing a permanent electric dipole moment)?
   a) $\text{CO}_2$
   b) $\text{O}_2$
   c) $\text{H}_2\text{O}$
   d) $\text{N}_2$

#### Answer Key (Topic 11.5)
1. c
2. c
3. d
4. a
5. d
6. c
7. b
8. a
9. b
10. b
11. b
12. c
13. a
14. b
15. c

#### Step-by-Step Solutions (Topic 11.5)
1. **c:** Since the capacitor is isolated (disconnected from battery), charge $Q$ cannot flow anywhere and remains constant.
2. **c:** Before: $U_i = \frac{1}{2}CV^{2} + \frac{1}{2}CV^{2} = CV^{2}$. After opening S and inserting $K=2$: A stays connected to battery ($V$ constant $\implies U_A = \frac{1}{2}(2C)V^{2} = CV^{2}$); B is isolated ($Q = CV$ constant $\implies U_B = \frac{Q^{2}}{2(2C)} = \frac{1}{4}CV^{2}$). Total $U_f = \frac{5}{4}CV^{2}$. Ratio $U_i : U_f = 4 : 5$.
3. **d:** $U = \frac{1}{2}CV^{2} \propto V^{2}$. Voltage increases by a factor of $\frac{1.20}{0.40} = 3$, so energy increases by $3^{2} = 9$.
4. **a:** Initial $C_i = \frac{C}{2}$. Final $C_f = \frac{KC \cdot C}{KC + C} = \frac{KC}{K + 1}$. Change $\Delta C = C_f - C_i = \frac{KC}{K + 1} - \frac{C}{2} = \frac{C(2K - K - 1)}{2(K + 1)} = \frac{C}{2}\left[\frac{K - 1}{K + 1}\right]$.
5. **d:** $C = \frac{K\epsilon_0 A}{d}$ depends on geometry and medium, not on charge $Q$.
6. **c:** In parallel, $C_p = 4 + 4 + 4 + 4 = 16\ \mu\text{F}$.
7. **b:** Standard formula: $u = \frac{1}{2}\epsilon_0 E^{2}$.
8. **a:** With the battery connected, $V$ stays constant while capacitance increases to $C^{\prime} = KC$. Thus $U^{\prime} = \frac{1}{2}C^{\prime}V^{2} = K\left(\frac{1}{2}CV^{2}\right) = KU$.
9. **b:** A foil of negligible thickness $t \to 0$ behaves like a conductor dividing distance $d$ into two series capacitors of $2C$ each; $\frac{1}{C_{\text{eq}}} = \frac{1}{2C} + \frac{1}{2C} = \frac{1}{C} \implies C_{\text{eq}} = C$.
10. **b:** In a series combination, the same magnitude of charge $q$ appears on every capacitor plate, while $V_1 : V_2 = C_2 : C_1$.
11. **b:** The permittivity of the dielectric is $\varepsilon = K\varepsilon_0$, so energy density $u = \frac{1}{2}\varepsilon E^{2} = \frac{1}{2}K\varepsilon_0 E^{2}$.
12. **c:** $C_s = \frac{C_1 C_2}{C_1 + C_2} = \frac{6 \times 3}{6 + 3} = \frac{18}{9} = 2\ \mu\text{F}$.
13. **a:** $C = 4\pi\varepsilon_0 R = \frac{6.4 \times 10^{6}}{9 \times 10^{9}} \approx 7.11 \times 10^{-4}\text{ F} = 711\ \mu\text{F}$.
14. **b:** Battery supplies $W = qV = CV^{2}$, while the capacitor stores $U = \frac{1}{2}CV^{2}$. The other half is dissipated as heat/radiation, giving ratio $1 : 2$.
15. **c:** $\text{H}_2\text{O}$ has a bent V-shape so its bond dipoles do not cancel, giving a permanent dipole moment, unlike linear/symmetric $\text{CO}_2$, $\text{O}_2$, $\text{N}_2$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** The electric field in a region is given by $\vec{E} = \left(\frac{A}{x^{3}}\right)\hat{i}$. An expression for the potential in the region assuming the potential at infinity to be zero is:
   a) $\frac{A}{2x^{3}}$
   b) $\frac{2x^{3}}{A}$
   c) $\frac{A^{2}}{2x}$
   d) $\frac{A}{2x^{2}}$

2. **[AMUEEE 2016]** A photographic flash unit consists of a xenon-filled tube. It gives a flash of average power $2000\text{ W}$ for $0.04\text{ s}$. The flash is due to discharge of a fully charged capacitor of $40\ \mu\text{F}$. The voltage to which it is charged before a flash is:
   a) $1.5 \times 10^{3}\text{ V}$
   b) $2 \times 10^{3}\text{ V}$
   c) $2.5 \times 10^{3}\text{ V}$
   d) $3 \times 10^{3}\text{ V}$

3. **[AMUEEE 2016]** Three plates A, B and C each of area $50\text{ cm}^{2}$ have separation $3\text{ mm}$ between A and B and $6\text{ mm}$ between B and C. Plate B is connected to the positive terminal and plates A and C to the negative terminal of a $12\text{ V}$ battery. The energy stored is:
   a) $2\ \mu\text{J}$
   b) $1.6\text{ nJ}$
   c) $5\ \mu\text{J}$
   d) $3.2\text{ nJ}$

4. **[AMUEEE 2017]** An electric field $\vec{E} = 30x^{2}\hat{i}$ exists in space. Then, the potential difference $V_A - V_0$, where $V_0$ is the potential at the origin and $V_A$ is the potential at $x = 2\text{ m}$, is:
   a) $-80\text{ V}$
   b) $120\text{ V}$
   c) $-120\text{ V}$
   d) $80\text{ V}$

5. **[AMUEEE 2018]** An electron is placed on the x-axis where the electric potential $V(x)$ drops linearly from $+500\text{ V}$ at $x = 0$ to $-500\text{ V}$ at $x = 40\text{ cm}$ (independent of $y$ and $z$). What is the magnitude of the electric force on the electron?
   a) $4.0 \times 10^{-18}\text{ N}$
   b) $8.0 \times 10^{-18}\text{ N}$
   c) $3.2 \times 10^{-16}\text{ N}$
   d) $4.0 \times 10^{-16}\text{ N}$

6. **[AMUEEE 2019]** A hollow conducting sphere is placed in an electric field produced by a point charge placed outside at P. Let $V_A, V_B, V_C$ be the potentials at three points A, B, and C on the surface of the sphere. Then:
   a) $V_C > V_B$
   b) $V_B > V_C$
   c) $V_A > V_B$
   d) $V_A = V_C$

7. **[AMUEEE 2019]** A spherical drop of mercury having a potential of $2.5\text{ V}$ is obtained as a result of merging $125$ identical droplets. The potential of each constituent droplet would be:
   a) $1.0\text{ V}$
   b) $0.5\text{ V}$
   c) $0.2\text{ V}$
   d) $0.1\text{ V}$

8. **[AMUEEE 2019]** A $10\ \mu\text{F}$ capacitor is charged to $500\text{ V}$ and then its plates are joined together through a resistance of $10\ \Omega$. The heat produced in the resistance is:
   a) $500\text{ J}$
   b) $250\text{ J}$
   c) $125\text{ J}$
   d) $1.25\text{ J}$

9. **[AMUEEE 2020]** A capacitor of capacitance $5\ \mu\text{F}$ (in series with a $2\ \Omega$ resistor) is connected in parallel across two $1\ \Omega$ resistors in series, all powered by a $2.5\text{ V}$ cell of internal resistance $0.5\ \Omega$. The steady-state charge on the capacitor plate is:
   a) Zero
   b) $5\ \mu\text{C}$
   c) $10\ \mu\text{C}$
   d) $25\ \mu\text{C}$

10. **[AMUEEE 2022]** Charges $+q$ and $-q$ are placed at points A and B respectively which are at a distance $2L$ apart; C is the midpoint between A and B. The work done in moving a charge $+Q$ along the semicircle CRD (where D is at distance $L$ to the right of B) is:
    a) $\frac{qQ}{4\pi\epsilon_0 L}$
    b) $\frac{qQ}{2\pi\epsilon_0 L}$
    c) $\frac{qQ}{6\pi\epsilon_0 L}$
    d) $-\frac{qQ}{6\pi\epsilon_0 L}$

11. **[AMUEEE 2023]** A network of four $10\ \mu\text{F}$ capacitors is connected to a $500\text{ V}$ supply such that three capacitors are in series and this combination is in parallel with the fourth capacitor. The equivalent capacitance of the network is:
    a) $40\ \mu\text{F}$
    b) $\frac{40}{3}\ \mu\text{F}$
    c) $10\ \mu\text{F}$
    d) $\frac{10}{4}\ \mu\text{F}$

12. **[AMUEEE 2023]** The minimum and maximum capacitances which may be obtained by the combination of three capacitors each of capacitance $6\ \mu\text{F}$ are:
    a) $6\ \mu\text{F}$ and $18\ \mu\text{F}$
    b) $2\ \mu\text{F}$ and $18\ \mu\text{F}$
    c) $2\ \mu\text{F}$ and $12\ \mu\text{F}$
    d) $6\ \mu\text{F}$ and $12\ \mu\text{F}$

13. **[AMUEEE 2024]** Charge is distributed within a sphere of radius $R$ with a volume charge density $\rho(r) = \frac{A}{r^{2}} e^{-2r/a}$, where $A$ and $a$ are constants. If $Q$ is the total charge of this charge distribution, the radius $R$ is:
    a) $a \ln\left(1 - \frac{Q}{2\pi a A}\right)$
    b) $\frac{a}{2} \ln\left(\frac{1}{1 - \frac{Q}{2\pi a A}}\right)$
    c) $a \ln\left(\frac{1}{1 - \frac{Q}{2\pi a A}}\right)$
    d) $\frac{a}{2} \ln\left(1 - \frac{Q}{2\pi a A}\right)$

14. **[AMUEEE 2025]** The electric field in a region is given by $E = 3x^{2}$. The electric potential as a function of $x$ (given at $x = 0$, $V = 0$) is:
    a) $-x^{3}$
    b) $-x^{3} + C$ where $C \ne 0$
    c) $x^{3} + C$ where $C \ne 0$
    d) $x^{3}$

15. **[AMUEEE 2026]** The ratio of electric force to gravitational force between two particles having charges $q_1, q_2$ and masses $m_1, m_2$ respectively is:
    a) $\frac{4\pi\epsilon_0 G m_1 m_2}{q_1 q_2}$
    b) $\frac{4\pi\epsilon_0 G m_1 m_2}{q_1 q_2 r^{4}}$
    c) $\frac{q_1 q_2 r^{2}}{4\pi\epsilon_0 G m_1 m_2}$
    d) $\frac{q_1 q_2}{4\pi\epsilon_0 G m_1 m_2}$

16. **[Practice Question]** The electric field inside a hollow charged conductor is always:
    a) Maximum
    b) Zero
    c) Constant non-zero
    d) Infinite

17. **[Practice Question]** A parallel plate capacitor has capacitance $C$. If the distance between the plates is doubled and the area of the plates is halved, the new capacitance is:
    a) $C$
    b) $4C$
    c) $C/4$
    d) $C/2$

18. **[Practice Question]** Two point charges $+q$ and $-q$ are separated by distance $2a$. The electric potential at the midpoint between them is:
    a) $\frac{kq}{a}$
    b) $\frac{2kq}{a}$
    c) Zero
    d) $-\frac{kq}{a}$

19. **[Practice Question]** The dielectric constant $K$ of a metal (ideal conductor) is:
    a) $0$
    b) $1$
    c) $\infty$
    d) $80$

20. **[Practice Question]** The angle between an equipotential surface and electric field lines is always:
    a) $0^{\circ}$
    b) $45^{\circ}$
    c) $90^{\circ}$
    d) $180^{\circ}$

21. **[Practice Question]** Three capacitors of $2\ \mu\text{F}, 3\ \mu\text{F},$ and $6\ \mu\text{F}$ are connected in series. Their equivalent capacitance is:
    a) $11\ \mu\text{F}$
    b) $1\ \mu\text{F}$
    c) $2\ \mu\text{F}$
    d) $0.5\ \mu\text{F}$

22. **[Practice Question]** A soap bubble is given a negative charge. Its radius will:
    a) Decrease
    b) Increase
    c) Remain unchanged
    d) Collapse to zero

23. **[Practice Question]** The capacitance of an isolated conducting sphere of radius $R$ in air is:
    a) $4\pi\epsilon_0 R$
    b) $\frac{4\pi\epsilon_0}{R}$
    c) $4\pi\epsilon_0 R^{2}$
    d) $\frac{R}{4\pi\epsilon_0}$

24. **[Practice Question]** If a capacitor is connected to a DC battery for a long time (steady state), the current flowing through the capacitor branch is:
    a) Maximum
    b) Zero
    c) Constant non-zero
    d) Alternating

25. **[Practice Question]** Electric flux is a:
    a) Vector quantity
    b) Scalar quantity
    c) Tensor quantity
    d) Dimensionless quantity

26. **[AMUEEE Pattern Practice]** A uniform electric field $\vec{E} = 100\hat{i}\text{ N/C}$ exists in a region. If the potential at the origin $(0,0)$ is $20\text{ V}$, the potential at the point $(0.5\text{ m}, 2.0\text{ m})$ is:
    a) $-30\text{ V}$
    b) $+70\text{ V}$
    c) $-180\text{ V}$
    d) $20\text{ V}$

27. **[AMUEEE Pattern Practice]** Two identical parallel-plate capacitors, each of capacitance $C$, are connected in parallel across a $V$ volt source. If the separation between the plates of one capacitor is halved and it is filled with a dielectric $K = 3$, the new equivalent capacitance is:
    a) $4C$
    b) $5C$
    c) $7C$
    d) $8C$

28. **[AMUEEE Pattern Practice]** An electric dipole of moment $p$ is placed perpendicular to a uniform electric field $E$. The work done in rotating it through $180^{\circ}$ from that position is:
    a) $0$
    b) $pE$
    c) $2pE$
    d) $-pE$

29. **[AMUEEE Pattern Practice]** Five identical plates each of area $A$ are stacked parallel with adjacent spacing $d$. Alternate plates are connected together to form two terminals (plates $1, 3, 5$ together and plates $2, 4$ together). The equivalent capacitance is:
    a) $\frac{\varepsilon_0 A}{d}$
    b) $\frac{2\varepsilon_0 A}{d}$
    c) $\frac{4\varepsilon_0 A}{d}$
    d) $\frac{5\varepsilon_0 A}{d}$

30. **[AMUEEE Pattern Practice]** Three charges $+Q, +Q,$ and $q$ are placed at the vertices of an equilateral triangle. For the net potential energy of the system to be zero, $q$ must equal:
    a) $-\frac{Q}{2}$
    b) $-Q$
    c) $-\frac{Q}{4}$
    d) $-2Q$

31. **[Practice Question]** The electric field at distance $r$ from a point charge $q$ varies as:
    a) $\frac{1}{r}$
    b) $\frac{1}{r^{2}}$
    c) $\frac{1}{r^{3}}$
    d) $r$

32. **[Practice Question]** The work done in moving a charge along a closed path in an electrostatic field is always:
    a) Positive
    b) Negative
    c) Zero
    d) Dependent on path length

33. **[Practice Question]** A charge of $1\ \mu\text{C}$ is placed in vacuum. How many electrons correspond to this magnitude of charge?
    a) $6.25 \times 10^{12}$
    b) $6.25 \times 10^{18}$
    c) $1.6 \times 10^{13}$
    d) $1.6 \times 10^{19}$

34. **[Practice Question]** Inside a parallel-plate air capacitor with uniform charge density $\pm\sigma$, the magnitude of electric field between the plates is:
    a) $\frac{\sigma}{2\varepsilon_0}$
    b) $\frac{\sigma}{\varepsilon_0}$
    c) $\frac{2\sigma}{\varepsilon_0}$
    d) $0$

35. **[Practice Question]** The SI unit of capacitance ($1\text{ farad}$) equals:
    a) $1\text{ C/V}$
    b) $1\text{ V/C}$
    c) $1\text{ J/C}$
    d) $1\text{ C}\cdot\text{V}$

36. **[Practice Question]** The force between two parallel-plate capacitor plates carrying charges $+Q$ and $-Q$ (area $A$) is:
    a) $\frac{Q^{2}}{\varepsilon_0 A}$
    b) $\frac{Q^{2}}{2\varepsilon_0 A}$
    c) $\frac{2Q^{2}}{\varepsilon_0 A}$
    d) $0$

37. **[Practice Question]** Which of the following is NOT true for electrostatic shielding inside a hollow conductor?
    a) Electric field inside the cavity is zero (if no charge is inside)
    b) External static fields do not penetrate the cavity
    c) Sensitive instruments can be shielded by metal enclosures
    d) The conductor must be grounded to keep the cavity field zero

38. **[Practice Question]** The potential energy of an electric dipole is minimum when the angle between $\vec{p}$ and $\vec{E}$ is:
    a) $0^{\circ}$
    b) $90^{\circ}$
    c) $180^{\circ}$
    d) $270^{\circ}$

39. **[Practice Question]** A capacitor of $2\ \mu\text{F}$ charged to $50\text{ V}$ stores electrostatic energy equal to:
    a) $2.5\text{ mJ}$
    b) $5.0\text{ mJ}$
    c) $50\text{ mJ}$
    d) $100\text{ mJ}$

40. **[Practice Question]** What happens to the force per unit area (electrostatic pressure) on the surface of a charged conductor if its surface charge density $\sigma$ is doubled?
    a) Becomes half
    b) Doubles
    c) Quadruples
    d) Remains same

---

### Answer Key (Unit-End Practice Set)
1. d
2. b
3. b
4. a
5. d
6. d
7. d
8. d
9. c
10. d
11. b
12. b
13. b
14. a
15. d
16. b
17. c
18. c
19. c
20. c
21. b
22. b
23. a
24. b
25. b
26. a
27. c
28. a
29. c
30. a
31. b
32. c
33. a
34. b
35. a
36. b
37. d
38. a
39. a
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **d:** $V = -\int_{\infty}^{x} \frac{A}{x^{3}}\,dx = \left[\frac{A}{2x^{2}}\right]_{\infty}^{x} = \frac{A}{2x^{2}}$.
2. **b:** Energy $\frac{1}{2}CV^{2} = P \cdot t \implies V^{2} = \frac{2 \times 2000 \times 0.04}{40 \times 10^{-6}} = 4 \times 10^{6} \implies V = 2 \times 10^{3}\text{ V}$.
3. **b:** Two capacitors in parallel: $C_1 = \frac{\epsilon_0 A}{d_1} = \frac{8.85 \times 10^{-12} \times 50 \times 10^{-4}}{3 \times 10^{-3}} = 14.75\text{ pF}$; $C_2 = \frac{14.75}{2} = 7.375\text{ pF}$. $C_{\text{eq}} = 22.125\text{ pF}$. Energy $U = \frac{1}{2} C_{\text{eq}} V^{2} = \frac{1}{2}(22.125 \times 10^{-12})(144) \approx 1.6\text{ nJ}$.
4. **a:** $V_A - V_0 = -\int_0^2 30x^{2}\,dx = -[10x^{3}]_0^2 = -80\text{ V}$.
5. **d:** $E = -\frac{\Delta V}{\Delta x} = -\frac{-500 - 500}{0.40} = 2500\text{ V/m}$. Force $F = e E = 1.6 \times 10^{-19} \times 2500 = 4.0 \times 10^{-16}\text{ N}$.
6. **d:** The surface of a conducting sphere is always an equipotential surface, so $V_A = V_B = V_C$.
7. **d:** $V_{\text{big}} = n^{2/3} V \implies 2.5 = (125)^{2/3} V = 25 V \implies V = 0.1\text{ V}$.
8. **d:** Heat produced $=$ Energy stored $= \frac{1}{2}CV^{2} = \frac{1}{2}(10 \times 10^{-6})(500)^{2} = 1.25\text{ J}$.
9. **c:** In steady state, no current flows in the capacitor branch. Current in main loop $I = \frac{2.5}{1 + 1 + 0.5} = 1\text{ A}$. Voltage across capacitor $=$ terminal voltage $= E - Ir = 2.5 - 1(0.5) = 2\text{ V}$. Charge $Q = CV = 5 \times 2 = 10\ \mu\text{C}$.
10. **d:** At C (midpoint), $V_C = 0$. At D (distance $3L$ from $+q$, $L$ from $-q$), $V_D = \frac{kq}{3L} - \frac{kq}{L} = -\frac{2kq}{3L} = -\frac{q}{6\pi\epsilon_0 L}$. Work $W = Q(V_D - V_C) = -\frac{qQ}{6\pi\epsilon_0 L}$.
11. **b:** Three $10\ \mu\text{F}$ in series give $\frac{10}{3}\ \mu\text{F}$. In parallel with $10\ \mu\text{F}$: $C_{\text{eq}} = \frac{10}{3} + 10 = \frac{40}{3}\ \mu\text{F}$.
12. **b:** Min (series) $= 6/3 = 2\ \mu\text{F}$; Max (parallel) $= 6 \times 3 = 18\ \mu\text{F}$.
13. **b:** $Q = \int_0^R \rho(r)(4\pi r^{2}dr) = 4\pi A \int_0^R e^{-2r/a}\,dr = 4\pi A \left(\frac{a}{2}\right)(1 - e^{-2R/a}) = 2\pi a A (1 - e^{-2R/a})$. Solving for $R$ gives $e^{-2R/a} = 1 - \frac{Q}{2\pi a A} \implies R = \frac{a}{2}\ln\left(\frac{1}{1 - \frac{Q}{2\pi a A}}\right)$.
14. **a:** $V = -\int_0^x 3x^{2}\,dx = -x^{3}$.
15. **d:** $F_e = \frac{q_1 q_2}{4\pi\epsilon_0 r^{2}}$, $F_g = \frac{G m_1 m_2}{r^{2}}$. Dividing cancels $r^{2}$, giving $\frac{q_1 q_2}{4\pi\epsilon_0 G m_1 m_2}$.
16. **b:** Electrostatic shielding: $E = 0$ everywhere inside a hollow conductor.
17. **c:** $C \propto A/d$. Halving $A$ and doubling $d$ gives $C' = \frac{1/2}{2}C = C/4$.
18. **c:** $V = \frac{kq}{a} + \frac{k(-q)}{a} = 0$.
19. **c:** For an ideal conductor, $E_{\text{inside}} = E_0 / K = 0 \implies K = \infty$.
20. **c:** Field lines are always perpendicular ($90^{\circ}$) to equipotential surfaces.
21. **b:** $\frac{1}{C_s} = \frac{1}{2} + \frac{1}{3} + \frac{1}{6} = \frac{3 + 2 + 1}{6} = 1 \implies C_s = 1\ \mu\text{F}$.
22. **b:** Like charges repel each other, creating an outward electrostatic pressure that **increases** the bubble's radius.
23. **a:** For an isolated sphere, $V = \frac{Q}{4\pi\epsilon_0 R} \implies C = \frac{Q}{V} = 4\pi\epsilon_0 R$.
24. **b:** A fully charged capacitor blocks DC current completely (infinite DC resistance).
25. **b:** Electric flux is a dot product ($\vec{E} \cdot \vec{A}$), hence a **scalar** quantity.
26. **a:** $\Delta V = -\vec{E}\cdot\Delta\vec{r} = -(100\hat{i})\cdot(0.5\hat{i} + 2.0\hat{j}) = -50\text{ V}$. Thus $V = 20 - 50 = -30\text{ V}$.
27. **c:** First capacitor stays $C$. Second becomes $C_2 = \frac{K\varepsilon_0 A}{d/2} = 2KC = 6C$. In parallel, $C_{\text{eq}} = C + 6C = 7C$.
28. **a:** Rotating from $\theta_1 = 90^{\circ}$ through $180^{\circ}$ takes the dipole to $\theta_2 = 270^{\circ}$. Work done $W = pE(\cos 90^{\circ} - \cos 270^{\circ}) = pE(0 - 0) = 0$.
29. **c:** With $N = 5$ alternately connected plates, there are $(N - 1) = 4$ parallel capacitor gaps: $C_{\text{eq}} = \frac{4\varepsilon_0 A}{d}$.
30. **a:** $U = \frac{k}{a}(Q^{2} + Qq + Qq) = \frac{kQ}{a}(Q + 2q) = 0 \implies q = -\frac{Q}{2}$.
31. **b:** By Coulomb's law, $E = \frac{kq}{r^{2}} \propto \frac{1}{r^{2}}$.
32. **c:** The electrostatic field is conservative, so the line integral $\oint \vec{E}\cdot d\vec{l} = 0$.
33. **a:** $n = \frac{q}{e} = \frac{10^{-6}}{1.6 \times 10^{-19}} = 6.25 \times 10^{12}$.
34. **b:** The two oppositely charged plates reinforce each other in the gap: $E = \frac{\sigma}{2\varepsilon_0} + \frac{\sigma}{2\varepsilon_0} = \frac{\sigma}{\varepsilon_0}$.
35. **a:** From $C = \frac{Q}{V}$, $1\text{ F} = 1\text{ C/V}$.
36. **b:** One plate lies in the field $E_1 = \frac{\sigma}{2\varepsilon_0} = \frac{Q}{2\varepsilon_0 A}$ of the *other* plate, so $F = Q E_1 = \frac{Q^{2}}{2\varepsilon_0 A}$.
37. **d:** Even an ungrounded closed conducting shell ensures $E = 0$ inside a charge-free cavity.
38. **a:** $U = -pE\cos\theta$ reaches its minimum value $-pE$ at $\theta = 0^{\circ}$ (stable equilibrium).
39. **a:** $U = \frac{1}{2}CV^{2} = \frac{1}{2}(2 \times 10^{-6})(50)^{2} = 2.5 \times 10^{-3}\text{ J} = 2.5\text{ mJ}$.
40. **c:** Electrostatic pressure $P_e = \frac{\sigma^{2}}{2\varepsilon_0} \propto \sigma^{2}$, so doubling $\sigma$ quadruples $P_e$.
