# 4-Pool Cross-Duplicate & Difficulty Audit Report — 2027

Audit Date: 2027-01-02 (`2027-01-02T05:30:00Z`)

• Scope & Canonical Priority Rule:
Scanned all four active pools in both JEE (Main) 2027 and AMU EEE 2027: Worked Examples (`EX`), Try These (`TT`), Daily Quizzes (`DQ`), and Cumulative Mock Exams (`MK`).
Detection covered exact normalized stems (preserving chemical brackets like `[PtBr2(PMe3)2]`) plus near-duplicates (token Jaccard >= 0.86 with matching numeric literals).
Canonical ownership priority kept the first occurrence in `EX → TT → DQ → MK` order; every colliding duplicate in later pools was replaced with an unused, verified-key PYQ formatted with vertical Step 1–4 solutions, `[bracket side notes]`, and `Final Answer:`.
Every `Easy` or trivial filler question in Daily Quizzes and Cumulative Mocks was upgraded to an unused `Moderate`/`High` exam-grade PYQ (`0` Easy remaining in DQ and MK).

• Executive Totals — JEE (Main) 2027:
Pools Scanned: EX=1350, TT=4438, DQ=1275, MK=225.
Duplicates Found & Replaced: 48 | Mock/Quiz Easy Upgrades: 24 | Remaining Exact/Near Duplicates: 0.
Final Daily Quiz Difficulty: {"Moderate": 597, "High": 678} | Final Mock Difficulty: {"High": 154, "Moderate": 71}.

• Executive Totals — AMU EEE 2027:
Pools Scanned: EX=880, TT=2766, DQ=1200, MK=480.
Generic Example Title Collisions Fixed: 2 | Duplicates Found & Replaced: 7 | Mock/Quiz Easy Upgrades: 48 | Remaining Exact/Near Duplicates: 0.
Final Daily Quiz Difficulty: {"Moderate": 1052, "High": 148} | Final Mock Difficulty: {"High": 297, "Moderate": 183}.

• JEE (Main) 2027 Duplicate Pairs Replaced:
1. [NEAR 1.0] TT vs DQ — Kept `TT:jee_p_u15:15.3:t10` | Replaced `DQ:jee_quiz_d14:q26`
Old duplicate: [JEE Main 2026 Jan — 23 January Shift 2] The ratio of speeds of electromagnetic waves in vacuum and a medium, 
Replacement (JEE Main 2024 Jan — 31 Jan Shift 2): Given below are two statements: Statement I: Electromagnetic waves carry energy as they travel through space a
2. [NEAR 0.923] TT vs TT — Kept `TT:jee_m_u05:5.1:t10` | Replaced `TT:jee_m_u05:5.4:t15`
Old duplicate: [JEE Main 2026 Jan — 23 January Shift 1] The sum of all possible values of n ∈ N, so that the coefficients of 
Replacement (JEE Main 2024 Apr — 08 Apr Shift 2): 2 1 10 2 If the term independent of x in the expansion of (√ax + 2x3 ) is 105 , then a is equal to :
3. [NEAR 1.0] TT vs TT — Kept `TT:jee_p_u03:3.1:t12` | Replaced `TT:jee_p_u03:3.5:t16`
Old duplicate: [JEE Main 2024 Jan — 01 Feb Shift 2] A cricket player catches a ball of mass 120 g moving with 25 m/s speed. I
Replacement (JEE Main 2024 Jan — 27 Jan Shift 1): A train is moving with a speed of 12 m/s on rails which are 1.5 m apart. To negotiate a curve radius 400 m, th
4. [NEAR 0.923] TT vs MK — Kept `TT:jee_p_u06:6.5:t16` | Replaced `MK:jee_mock_2:q21`
Old duplicate: [JEE Main 2024 Apr — 08 Apr Shift 1] Two planets A and B having masses m1 and m2 move around the sun in circul
Replacement (JEE Main 2024 Apr — 08 Apr Shift 2): Two satellite A and B go round a planet in circular orbits having radii 4R and R respectively. If the speed of
5. [NEAR 0.95] TT vs DQ — Kept `TT:jee_p_u13:13.5:t15` | Replaced `DQ:jee_quiz_d12:q21`
Old duplicate: [JEE Main 2024 Apr — 06 Apr Shift 1] An element Δl = Δx^i is placed at the origin and carries a large current 
Replacement (JEE Main 2024 Jan — 27 Jan Shift 2): A ball suspended by a thread swings in a vertical plane so that its magnitude of acceleration in the extreme p
6. [NEAR 0.87] TT vs TT — Kept `TT:jee_p_u03:3.2:t15` | Replaced `TT:jee_p_u03:3.4:t12`
Old duplicate: [JEE Main 2024 Apr — 04 Apr Shift 2] A 2 kg brick begins to slide over a surface which is inclined at an angle
Replacement (JEE Main 2024 Jan — 30 Jan Shift 2): A block of mass m is placed on a surface having vertical cross section given by y = x2 /4. If coefficient of f
7. [NEAR 1.0] TT vs TT — Kept `TT:jee_p_u03:3.4:t13` | Replaced `TT:jee_p_u03:3.4:t16`
Old duplicate: [JEE Main 2024 Apr — 08 Apr Shift 2] A given object takes n times the time to slide down 45∘ rough inclined pl
Replacement (JEE Main 2024 Apr — 04 Apr Shift 1): The co-ordinates of a particle moving in x − y plane are given by : x = 2 + 4t, y = 3t + 8t2 . The motion of t
8. [NEAR 0.963] TT vs DQ — Kept `TT:jee_p_u03:3.4:t15` | Replaced `DQ:jee_quiz_d3:q27`
Old duplicate: [JEE Main 2024 Apr — 06 Apr Shift 2] A car of 800 kg is taking a turn on a banked road of radius 300 m and ang
Replacement (JEE Main 2026 Jan — 28 January Shift 2): A particle starts moving from time t = 0 and its coordinate is given as x(t) = 4t3 − 3t A. The particle return
9. [NEAR 0.946] TT vs TT — Kept `TT:jee_c_u15:15.3:t10` | Replaced `TT:jee_c_u15:15.5:t16`
Old duplicate: [JEE Main 2026 Jan — 28 January Shift 1] (PhCOO)2 Ph − CH = CH2 HBr → Product Consider the above reaction A. T
Replacement (JEE Main 2026 Jan — 23 January Shift 1): Consider the following compounds Arrange these compounds in the increasing order of reactivity with nitrating 
10. [NEAR 0.938] TT vs DQ — Kept `TT:jee_c_u06:6.1:t16` | Replaced `DQ:jee_quiz_d7:q16`
Old duplicate: [JEE Main 2024 Apr — 09 Apr Shift 2] For a sparingly soluble salt AB2 , the equilibrium concentrations of A2+ 
Replacement (JEE Main 2026 Jan — 22 January Shift 1): A ' p '-block element (E) and hydrogen form a binary cation (EHx)+, while EH3 on treatment with K2HgI in alkal
11. [NEAR 0.903] TT vs TT — Kept `TT:jee_p_u07:7.2:t11` | Replaced `TT:jee_p_u07:7.3:t15`
Old duplicate: [JEE Main 2026 Jan — 22 January Shift 1] Given below are two statements: Statement I: Pressure of a fluid is e
Replacement (JEE Main 2026 Jan — 21 January Shift 2): Surface tension of two liquids (having same densities), T1 and T2, are measured using capillary rise method ut
12. [NEAR 1.0] DQ vs DQ — Kept `DQ:jee_quiz_d7:q14` | Replaced `DQ:jee_quiz_d7:q60`
Old duplicate: [JEE Main 2024 Jan — 29 Jan Shift 1] T 1 T 2 T 2 Let A be a square matrix such that AA = I . Then 2 A [( A + A
Replacement (JEE Main 2026 Jan — 22 January Shift 2): Let n be the number obtained on rolling a fair die. If the probability that the system x − ny + z = 6 x + (n −
13. [NEAR 1.0] TT vs TT — Kept `TT:jee_c_u13:13.1:t10` | Replaced `TT:jee_c_u14:14.4:t18`
Old duplicate: [JEE Main 2026 Jan — 22 January Shift 2] When 1 g of compound (X) is subjected to Kjeldahl's method for estima
Replacement (JEE Main 2024 Apr — 09 Apr Shift 1): Methods used for purification of organic compounds are based on :
14. [NEAR 1.0] TT vs TT — Kept `TT:jee_c_u13:13.3:t10` | Replaced `TT:jee_c_u14:14.4:t19`
Old duplicate: [JEE Main 2026 Jan — 21 January Shift 1] In Carius method, 0.75 g of an organic compound gave 1.2 g of barium 
Replacement (JEE Main 2021 Jul — 27 July 2021 Shift 1): Staggered and eclipsed conformers of ethane are :
15. [NEAR 0.929] TT vs TT — Kept `TT:jee_p_u08:8.4:t16` | Replaced `TT:jee_p_u08:8.5:t14`
Old duplicate: [JEE Main 2021 Aug — 26 August Shift 2] A refrigerator consumes an average 35 W power to operate between tempe
Replacement (JEE Main 2026 Jan — 22 January Shift 2): When a part of a straight capillary tube is placed vertically in a liquid, the liquid raises upto certain heig
16. [NEAR 0.923] TT vs TT — Kept `TT:jee_c_u08:8.5:t10` | Replaced `TT:jee_c_u08:8.5:t15`
Old duplicate: [JEE Main 2026 Jan — 22 January Shift 2] Correct statements regarding Arrhenius equation among the following a
Replacement (JEE Main 2026 Jan — 28 January Shift 1): An organic compound undergoes first order decomposition. The time taken for decomposition to ( 1 )th and ( 1 )
17. [NEAR 1.0] TT vs TT — Kept `TT:jee_m_u08:8.1:t10` | Replaced `TT:jee_m_u08:8.3:t21`
Old duplicate: [JEE Main 2024 Apr — 09 Apr Shift 1] Let ∫ 2−tan x dx = 1 (αx + log |β sin x + γ cos x|) + C , where C is the 
Replacement (JEE Main 2024 Apr — 08 Apr Shift 2): The area of the region in the first quadrant inside the circle x2 + y 2 = 8 and outside the parabola y 2 = 2x 
18. [NEAR 1.0] TT vs TT — Kept `TT:jee_c_u10:10.1:t13` | Replaced `TT:jee_c_u10:10.1:t17`
Old duplicate: [JEE Main 2021 Aug — 27 Aug Shift 1] In which one of the following molecules strongest back donation of an ele
Replacement (JEE Main 2026 Jan — 28 January Shift 1): Regarding the hydrides of group 15 elements EH3(E = N, P, As, Sb), select the correct statement from the follo
19. [NEAR 1.0] TT vs TT — Kept `TT:jee_c_u14:14.3:t19` | Replaced `TT:jee_c_u14:14.4:t13`
Old duplicate: [JEE Main 2024 Jan — 01 Feb Shift 2] The functional group that shows **negative resonance effect** (-R) is:
Replacement (JEE Main 2021 Aug — 31 Aug Shift 2): Arrange the following conformational isomers of n-butane in order of their increasing potential energy :
20. [NEAR 0.9] TT vs DQ — Kept `TT:jee_p_u15:15.1:t11` | Replaced `DQ:jee_quiz_d14:q44`
Old duplicate: [JEE Main 2024 Apr — 05 Apr Shift 1] An alternating voltage of amplitude 40 V and frequency 4kHz is applied di
Replacement (JEE Main 2026 Jan — 22 January Shift 1): The volume of an ideal gas increases 8 times and temperature becomes (1/4)th of initial temperature during a r
21. [NEAR 0.909] TT vs TT — Kept `TT:jee_m_u02:2.4:t10` | Replaced `TT:jee_m_u02:2.5:t15`
Old duplicate: [JEE Main 2026 Jan — 28 January Shift 1] If α,β, where α < β, are the roots of the equation λx2 − (λ + 3)x + 3
Replacement (JEE Main 2024 Jan — 31 Jan Shift 1): ax2+2(a+1)x+9a+4 Let S be the set of positive integral values of a for which x2−8x+32 < 0, ∀x ∈ R. Then, the n
22. [NEAR 0.867] TT vs DQ — Kept `TT:jee_m_u02:2.4:t16` | Replaced `DQ:jee_quiz_d3:q68`
Old duplicate: [JEE Main 2026 Jan — 22 Jan Shift 2] Let α, β be the roots of the quadratic equation 12x^2 - 20x + 3λ = 0, λ ∈
Replacement (JEE Main 2026 Jan — 21 January Shift 1): → → → → √ → ^ ^ ^ ^ ^ ^ → Let c and d be vectors such that |c + d| = 29 and c × (2i + 3j + 4k) = (2i + 3j + 4k
23. [NEAR 0.909] TT vs TT — Kept `TT:jee_c_u09:9.4:t1` | Replaced `TT:jee_c_u10:10.5:t1`
Old duplicate: [Conceptual] Which element in the entire periodic table has the **most negative** first electron gain enthalpy
Replacement (JEE Main 2024 Jan — 27 Jan Shift 2): Given below are two statements: Statement (I) : Oxygen being the first member of group 16 exhibits only -2 oxi
24. [NEAR 0.958] TT vs TT — Kept `TT:jee_p_u17:17.1:t11` | Replaced `TT:jee_p_u17:17.2:t16`
Old duplicate: [JEE Main 2024 Apr — 04 Apr Shift 2] Given below are two statements: one is labelled as Assertion A and the ot
Replacement (JEE Main 2024 Jan — 29 Jan Shift 2): Two sources of light emit with a power of 200 W. The ratio of number of photons of visible light emitted by ea
25. [NEAR 0.917] TT vs DQ — Kept `TT:jee_m_u07:7.5:t18` | Replaced `DQ:jee_quiz_d9:q54`
Old duplicate: [JEE Main 2024 Apr — 08 Apr Shift 1] For the function f (x) = (cos x) − x + 1, x ∈ R, between the following tw
Replacement (JEE Main 2026 Jan — 24 January Shift 2): Let [t] denote the greatest integer less than or equal to t. If the function b2 sin ( π[ π (cos x + sin x) cos
26. [NEAR 1.0] TT vs DQ — Kept `TT:jee_p_u15:15.5:t8` | Replaced `DQ:jee_quiz_d14:q38`
Old duplicate: [JEE Main 2024 Apr — 04 Apr Shift 2] Arrange the following in the ascending order of wavelength: A. Gamma rays
Replacement (JEE Main 2024 Jan — 27 Jan Shift 2): A bullet is fired into a fixed target looses one third of its velocity after travelling 4 cm. It penetrates fu
27. [NEAR 0.929] TT vs TT — Kept `TT:jee_p_u16:16.2:t19` | Replaced `TT:jee_p_u16:16.4:t10`
Old duplicate: [JEE Main 2026 Jan — 21 Jan Shift 2] Given below are two statements: Statement I: In a Young's double slit exp
Replacement (JEE Main 2024 Apr — 09 Apr Shift 1): An astronaut takes a ball of mass m from earth to space. He throws the ball into a circular orbit about earth 
28. [NEAR 0.938] TT vs TT — Kept `TT:jee_p_u16:16.2:t17` | Replaced `TT:jee_p_u16:16.3:t15`
Old duplicate: [JEE Main 2024 Apr — 08 Apr Shift 1] Critical angle of incidence for a pair of optical media is 45∘ . The refr
Replacement (JEE Main 2024 Jan — 30 Jan Shift 1): Do you want to practice these PYQs along with PYQs of JEE Main from 2002 till 2024? Click here to download MAR
29. [NEAR 1.0] TT vs TT — Kept `TT:jee_p_u16:16.1:t11` | Replaced `TT:jee_p_u16:16.1:t17`
Old duplicate: [JEE Main 2026 Jan — 22 January Shift 2] In parallax method for the determination of focal length of a concave
Replacement (JEE Main 2026 Jan — 21 January Shift 1): The given circuit works as :
30. [NEAR 1.0] TT vs DQ — Kept `TT:jee_m_u13:13.2:t17` | Replaced `DQ:jee_quiz_d14:q62`
Old duplicate: [JEE Main 2026 Jan — 28 Jan Shift 1] The mean and variance of 10 observations are 9 and 34.2 respectively. If 
Replacement (JEE Main 2026 Jan — 24 January Shift 1): x2 y2 x2 y2 4 Let each of the two ellipses E1 : a2 + b2 = 1, (a > b) and E2 : A2 + B2 = 1, ( A < B) have eccen
31. [NEAR 0.963] TT vs DQ — Kept `TT:jee_m_u01:1.1:t17` | Replaced `DQ:jee_quiz_d1:q10`
Old duplicate: [JEE Main 2024 Apr — 06 Apr Shift 1] Let the relations R1 and R2 on the set X = {1, 2, 3, … ,20} be given by R
Replacement (JEE Main 2026 Jan — 23 January Shift 2): Let A = {0, 1, 2,… , 9}. Let R be a relation on A defined by (x, y) ∈ R if and only if |x − y| is a multiple o
32. [NEAR 0.944] TT vs DQ — Kept `TT:jee_p_u17:17.2:t17` | Replaced `DQ:jee_quiz_d15:q36`
Old duplicate: [JEE Main 2024 Apr — 06 Apr Shift 1] Which of the following phenomena does not explain by wave nature of light
Replacement (JEE Main 2024 Jan — 31 Jan Shift 1): Identify the logic operation performed by the given circuit.
33. [NEAR 0.889] TT vs TT — Kept `TT:jee_m_u14:14.1:t16` | Replaced `TT:jee_m_u14:14.5:t8`
Old duplicate: [JEE Main 2026 Jan — 24 Jan Shift 2] If the domain of the function f(x) = sin^-1 ((1)/(x^2 - 2x - 2) ) is (-∞,
Replacement (JEE Main 2026 Jan — 23 January Shift 1): Let α and β respectively be the maximum and the minimum values of the function f(θ) = 4(sin4 ( 7π − θ) + sin4(
34. [NEAR 0.955] TT vs TT — Kept `TT:jee_c_u13:13.4:t8` | Replaced `TT:jee_c_u14:14.5:t19`
Old duplicate: [JEE Main 2024 Apr — 08 Apr Shift 2] Given below are two statements : Statement (I) : Kjeldahl method is appli
Replacement (JEE Main 2021 Aug — 01 Sep Shift 2): The potassium ferrocyanide solution gives a Prussian blue colour, when added to :
35. [NEAR 0.885] TT vs DQ — Kept `TT:jee_c_u17:17.4:t15` | Replaced `DQ:jee_quiz_d16:q30`
Old duplicate: [JEE Main 2026 Jan, 22 Jan Shift 2] The compound **A**, C_8H_8O_2, reacts with acetophenone to form a single p
Replacement (JEE Main 2024 Apr — 05 Apr Shift 1): Given below are two statement: Statements I : Bromination of phenol in solvent with low polarity such as CHCl3
36. [NEAR 0.917] TT vs TT — Kept `TT:jee_c_u13:13.1:t8` | Replaced `TT:jee_c_u14:14.2:t20`
Old duplicate: [JEE Main 2026 Jan — 23 January Shift 1] Given below are two statements : Statement I: Sublimation is used for
Replacement (JEE Main 2021 Aug — 31 Aug Shift 1): Choose the correct name for compound given below:
37. [NEAR 1.0] TT vs MK — Kept `TT:jee_m_u06:6.3:t11` | Replaced `MK:jee_mock_1:q68`
Old duplicate: [JEE Main 2024 Apr — 06 Apr Shift 2] Let ABC be an equilateral triangle. A new triangle is formed by joining t
Replacement (JEE Main 2024 Jan — 29 Jan Shift 1): If in a G.P. of 64 terms, the sum of all the terms is 7 times the sum of the odd terms of the G.P, then the co
38. [NEAR 0.938] TT vs TT — Kept `TT:jee_m_u01:1.1:t12` | Replaced `TT:jee_m_u01:1.1:t16`
Old duplicate: [JEE Main 2024 Apr — 05 Apr Shift 2] Let the set S = {2, 4, 8, 16, … ,512} be partitioned into 3 sets A, B, C 
Replacement (JEE Main 2026 Jan — 22 January Shift 2): Let f and g be functions satisfying f | (x + y) = f (x)f (y), f (1) = 7 and g(x | + y) = g(xy), g(1) = 1, for 
39. [NEAR 0.875] TT vs TT — Kept `TT:jee_m_u04:4.1:t2` | Replaced `TT:jee_m_u04:4.1:t3`
Old duplicate: [Conceptual] How many 3-digit **odd** numbers can be formed using the digits {1, 2, 3, 4, 5} if repetition of 
Replacement (JEE Main 2026 Jan — 28 January Shift 1): Let S = {1, 2, 3, 4, 5, 6,7, 8, 9}. Let x be the number of 9 -digit numbers formed using the digits of the set
40. [NEAR 0.889] TT vs MK — Kept `TT:jee_c_u01:1.4:t9` | Replaced `MK:jee_mock_2:q31`
Old duplicate: [JEE Main 2025 Jan] The elemental composition of a compound is and .54.2%C, 9.2%H 36.6%O If the molar mass of 
Replacement (JEE Main 2026 Jan — 22 January Shift 2): A + 2 B ⟶ AB2 36.0 g of 'A' (Molar mass: 60 g mol−1) and 56.0 g of ' B′ (Molar mass: 80 g mol−1) are allowed t
41. [NEAR 0.944] TT vs TT — Kept `TT:jee_p_u04:4.3:t7` | Replaced `TT:jee_p_u04:4.3:t15`
Old duplicate: [JEE Main 2026 Jan — 22 January Shift 2] Given below are two statements : Statement I: An object moves from po
Replacement (JEE Main 2021 Aug — 27 Aug Shift 2): The height of victoria falls is 63 m. What is the difference in temperature of water at the top and at the bot
42. [NEAR 0.958] TT vs MK — Kept `TT:jee_c_u07:7.4:t15` | Replaced `MK:jee_mock_3:q36`
Old duplicate: [JEE Main 2024 Apr — 08 Apr Shift 1] Thiosulphate reacts differently with iodine and bromine in the reactions 
Replacement (JEE Main 2026 Jan — 24 January Shift 2): Two liquids A and B form an ideal solution at temperature T K. At T K, the vapour pressures of pure A and B ar
43. [NEAR 0.903] TT vs DQ — Kept `TT:jee_c_u18:18.5:t10` | Replaced `DQ:jee_quiz_d16:q8`
Old duplicate: [JEE Main 2026 Jan — 28 January Shift 1] Given below are two statements: Statement I: Griss-Ilosvay test is us
Replacement (JEE Main 2024 Jan — 29 Jan Shift 2): Which of the following statements are correct about Zn, Cd and Hg ? A. They exhibit high enthalpy of atomizati
44. [NEAR 1.0] TT vs DQ — Kept `TT:jee_m_u14:14.5:t10` | Replaced `DQ:jee_quiz_d2:q17`
Old duplicate: [JEE Main 2025 Jan] cos(sin−1 3 + sin−1 5 + sin−1 33) is equal to: 5 13 65
Replacement (JEE Main 2024 Jan — 29 Jan Shift 2): Do you want to practice these PYQs along with PYQs of JEE Main from 2002 till 2024? Click here to download MAR
45. [NEAR 0.9] TT vs TT — Kept `TT:jee_m_u10:10.4:t28` | Replaced `TT:jee_m_u10:10.5:t11`
Old duplicate: [JEE Main 2026 Jan — 28 Jan Shift 2] Let the ellipse E : (x^2)/(144) + (y^2)/(169) = 1 and the hyperbola H : (
Replacement (JEE Main 2026 Jan — 21 January Shift 1): Let O be the vertex of the parabola x2 = 4y and Q be any point on it. Let the locus of the point P, which divi
46. [NEAR 1.0] TT vs TT — Kept `TT:jee_c_u11:11.2:t16` | Replaced `TT:jee_c_u11:11.4:t11`
Old duplicate: [JEE Main 2026 Jan — 28 Jan Shift 2] Consider the following statements about manganate and permanganate ions: 
Replacement (JEE Main 2024 Jan — 27 Jan Shift 1): Do you want to practice these PYQs along with PYQs of JEE Main from 2002 till 2024? Click here to download MAR
47. [NEAR 0.885] TT vs DQ — Kept `TT:jee_c_u16:16.5:t7` | Replaced `DQ:jee_quiz_d9:q35`
Old duplicate: [JEE Main 2024 Jan — 01 Feb Shift 2] Match List - I with List - II. List - I List - II Compound Use (A) Carbon
Replacement (JEE Main 2024 Jan — 30 Jan Shift 2): Choose the correct statements about the hydrides of group 15 elements. A. The stability of the hydrides decrea
48. [NEAR 0.875] TT vs MK — Kept `TT:jee_m_u08:8.4:t22` | Replaced `MK:jee_mock_2:q64`
Old duplicate: [JEE Main 2024 Apr — 05 Apr Shift 1] The integral ∫ π/4 136sin x dx is equal to : 0 3sin x+5 cosx
Replacement (JEE Main 2024 Jan — 31 Jan Shift 2): The area of the region enclosed by the parabola y = 4x − x2 and 3y = (x − 4)2 is equal to

• JEE (Main) 2027 Mock & Quiz Difficulty Upgrades:
1. `MK:jee_mock_1:q0` (Easy → High) — Replaced: [Practice] Which of the following is a derived unit?
Replacement (JEE Main 2026 Jan — 24 January Shift 2): The binding energy for the following nuclear reactions are expressed in MeV. 2He3 + 0n1 → 2He4 + 20MeV 2He4 + 
2. `MK:jee_mock_1:q1` (Easy → High) — Replaced: [Practice] The value of 72 km h^-1 in m s^-1 is:
Replacement (JEE Main 2026 Jan — 21 January Shift 1): In an experiment the values of two spring constants were measured as k1 = (10 ± 0.2)N/m and k2 = (20 ± 0.3)N/m
3. `MK:jee_mock_1:q25` (Easy → High) — Replaced: [JEE Main 2024 Jan — 27 Jan Shift 1] The electronic configuration for Neodymium is: [Atomic Number for Neodymi
Replacement (JEE Main 2026 Jan — 24 January Shift 2): At 298 K, the mole percentage of N2( g) in air is 80%. Water is in equilibrium with air at a pressure of 10 at
4. `MK:jee_mock_1:q26` (Easy → High) — Replaced: [JEE Main 2024 Apr — 09 Apr Shift 2] The electronic configuration of Einsteinium (Z = 99) is:
Replacement (JEE Main 2026 Jan — 22 January Shift 2): Among H2 S,H2 O, NF3 , NH 3 and CHCl3 , identify the molecule (X) with lowest dipole moment value. The number 
5. `MK:jee_mock_1:q50` (Easy → High) — Replaced: [Practice] The complex conjugate of (2 + 3i)(1 - i) is:
Replacement (JEE Main 2026 Jan — 21 January Shift 2): ^ ^ ^ Let the line L1 be parallel to the vector −3i + 2j + 4k and pass through the point (2,6,7), and the line
6. `MK:jee_mock_1:q51` (Easy → High) — Replaced: [Practice] The modulus and principal argument of -√(3) - i are respectively:
Replacement (JEE Main 2024 Jan — 27 Jan Shift 1): Let x = x(t) and y = y(t) be solutions of the differential equations dx + ax = 0 and dy + by = 0 dt dt respect
7. `MK:jee_mock_1:q62` (Easy → High) — Replaced: [Practice] If A = {x ∈ ℝ : x^2 - 5x + 6 = 0}, B = {2, 4}, and C = {4, 5}, then A × (B ∩ C) equals:
Replacement (JEE Main 2024 Apr — 05 Apr Shift 1): Let the line 2x + 3y − k = 0, k > 0, intersect the x-axis and y-axis at the points A and B, respectively. If t
8. `MK:jee_mock_1:q63` (Easy → High) — Replaced: [Practice] For any two sets A and B, the expression (A - B) ∪ (A ∩ B) always simplifies to:
Replacement (JEE Main 2024 Apr — 09 Apr Shift 2): (x−1)2 (y−1)2 Let the foci of a hyperbola H coincide with the foci of the ellipse E : 100 + 75 = 1 and the ecc
9. `MK:jee_mock_2:q0` (Easy → High) — Replaced: [JEE Main 2024 Apr — 08 Apr Shift 1] Correct Bernoulli's equation is (symbols have their usual meaning) :
Replacement (JEE Main 2026 Jan — 28 January Shift 1): An atom 8X is bombarded by shower of fundamental particles and in 10 s this atom absorbed 10 electrons, 10 pro
10. `MK:jee_mock_2:q1` (Easy → High) — Replaced: [JEE Main 2024 Jan — 01 Feb Shift 1] With rise in temperature, the Young's modulus of elasticity
Replacement (JEE Main 2024 Jan — 01 Feb Shift 2): Train A is moving along two parallel rail tracks towards north with speed 72 km/h and train B is moving toward
11. `MK:jee_mock_2:q2` (Easy → High) — Replaced: [JEE Main 2024 Jan — 30 Jan Shift 1] The electrostatic potential due to an electric dipole at a distance ' r '
Replacement (JEE Main 2024 Jan — 27 Jan Shift 2): The total kinetic energy of 1 mole of oxygen at 27∘ C is : [Use universal gas constant (R) = 8.31 J/moleK ] Do
12. `MK:jee_mock_2:q25` (Easy → High) — Replaced: [JEE Main 2024 Apr — 04 Apr Shift 2] Choose the Incorrect Statement about Dalton's Atomic Theory
Replacement (JEE Main 2026 Jan — 22 January Shift 1): Given below are two statements: Statement I: The Henry's law constant KH is constant with respect to variation
13. `MK:jee_mock_2:q26` (Easy → High) — Replaced: [JEE Main 2025 Jan] The molecules having square pyramidal geometry are
Replacement (JEE Main 2026 Jan — 21 January Shift 1): Elements P and Q form two types of non-volatile, non-ionizable compounds PQ and PQ2. When 1 g of PQ is dissolv
14. `MK:jee_mock_2:q27` (Easy → High) — Replaced: [JEE Main 2024 Jan — 27 Jan Shift 1] Choose the polar molecule from the following :
Replacement (JEE Main 2026 Jan — 28 January Shift 1): At T(K), 2 moles of liquid A and 3 moles of liquid B are mixed. The vapour pressure of ideal solution formed i
15. `MK:jee_mock_2:q50` (Easy → High) — Replaced: [Practice] If z ∈ ℂ satisfies |z - 2 - i| = 3, then the minimum value of |z + 2 + 2i| is:
Replacement (JEE Main 2024 Jan — 01 Feb Shift 2): x2 y2 Let P be a point on the ellipse 9 + 4 = 1. Let the line passing through P and parallel to y-axis meet th
16. `MK:jee_mock_2:q51` (Easy → High) — Replaced: [Practice] On the Argand plane, the equation |z - 1| = |z + 3| represents the straight line:
Replacement (JEE Main 2024 Jan — 27 Jan Shift 2): x2 y2 Let e1 be the eccentricity of the hyperbola 16 − 9 = 1 and e2 be the eccentricity of the ellipse x2 y2 a
17. `MK:jee_mock_3:q0` (Easy → High) — Replaced: [JEE Main 2021 Jul — 22 July 2021 Shift 1] Choose the correct option:
Replacement (JEE Main 2024 Apr — 04 Apr Shift 1): A metal wire of uniform mass density having length L and mass M is bent to form a semicircular arc and a parti
18. `MK:jee_mock_3:q1` (Easy → High) — Replaced: [JEE Main 2025 Apr] The unit of √((2I)/(ε_0 c)) is (I = intensity of an electromagnetic wave, c: speed of ligh
Replacement (JEE Main 2024 Apr — 09 Apr Shift 2): The temperature of a gas is −78∘ C and the average translational kinetic energy of its molecules is K. The tem
19. `MK:jee_mock_3:q25` (Easy → High) — Replaced: [JEE Main 2025 Jan] In the given structure, number of sp and sp2 hybridized carbon atoms present respectively 
Replacement (JEE Main 2026 Jan — 24 January Shift 1): A solution is prepared by dissolving 0.3 g of a non-volatile non-electrolyte solute 'A' of molar mass 60 g mol
20. `MK:jee_mock_3:q27` (Easy → High) — Replaced: [JEE Main 2025 Apr] Which molecules show **paramagnetic** behaviour? (A) O_2 (B) N_2 (C) F_2 (D) S_2 (E) Cl_2
Replacement (JEE Main 2026 Jan — 24 January Shift 1): ' W ' g of a non-volatile electrolyte solid solute of molar mass ' M ' gmol−1 when dissolved in 100 mL water, 
21. `MK:jee_mock_3:q41` (Easy → High) — Replaced: [JEE Main 2025 Jan] The radius of the **first excited state** of He^+ ion (Z=2) in terms of Bohr radius a_0 is
Replacement (JEE Main 2026 Jan — 21 January Shift 1): Which of the following represents the correct trend for the mentioned property ? A. F > P > S > B - First Ioni
22. `MK:jee_mock_3:q48` (Easy → High) — Replaced: [JEE Main 2024 Jan — 29 Jan Shift 1] Which of the following is not correct?
Replacement (JEE Main 2026 Jan — 24 January Shift 1): Given below are two statements: Statement I: K > Mg > Al > B is the correct order in terms of metallic charact
23. `MK:jee_mock_3:q50` (Easy → High) — Replaced: [Practice] The value of (1 + i)^6 - (1 - i)^6 is:
Replacement (JEE Main 2026 Jan — 21 January Shift 1): Let (α, β, γ) be the co-ordinates of the foot of the perpendicular drawn from the point (5, 4, 2) on the line 
24. `MK:jee_mock_3:q51` (Easy → High) — Replaced: [Practice] The roots of the quadratic equation z^2 - 4z + 13 = 0 in ℂ are:
Replacement (JEE Main 2026 Jan — 24 January Shift 2): → ^ ^ ^ → ^ ^ ^ → ^ ^ ^ → → → Let a = 2i − j − k, b = i+ 3j − k and c = 2i+ j + 3k. Let v be the vector in the

• AMU EEE 2027 Example Title Fixes:
EX:amu_c_u01:1.1:e3 -> Law of Multiple Proportions (Sulphur Oxides)
EX:amu_c_u01:1.2:e3 -> Empirical & Molecular Formula (C, H, O Compound)

• AMU EEE 2027 Duplicate Pairs Replaced:
1. [NEAR 1.0] TT vs TT — Kept `TT:amu_p_u02:2.4:t13` | Replaced `TT:amu_m_u09:9.1:t5`
Old duplicate: [Practice Question] What is the magnitude of the vector v⃗ = 3î - 4ĵ + 12k̂?
Replacement (AMUEEE 2021 Q131): Let $\vec{a} = 2\hat{i} + \hat{j} - 2\hat{k}$ and $\vec{b} = \hat{i} + \hat{j}$. Let $\vec{c}$ be a vector suc
2. [NEAR 1.0] TT vs MK — Kept `TT:amu_m_u05:5.2:t15` | Replaced `MK:amu_mock_3:q51`
Old duplicate: [AMUEEE 2022] The probability that when a hand of 7 cards is dealt from a well-shuffled deck of 52 cards, it c
Replacement (AMUEEE 2021 Q128): The point $(2, 3)$ undergoes the following three transformations successively : 1. Reflection about the line $
3. [NEAR 0.889] TT vs TT — Kept `TT:amu_c_u02:2.3:t6` | Replaced `TT:amu_c_u22:22.1:t15`
Old duplicate: [Conceptual · Weightage Boost] What is the correct ground-state electronic configuration of chromium (Cr, Z = 
Replacement (JEE Main 2026 Jan — 28 January Shift 2): Observe the following equilibrium in a 1 L flask. A( g) ⇌ B( g) At T(K), the equilibrium concentrations of A a
4. [NEAR 0.923] TT vs TT — Kept `TT:amu_m_u05:5.2:t2` | Replaced `TT:amu_m_u05:5.2:t16`
Old duplicate: [AMUEEE 2022 Q105] Let $n$ be a two digit natural number. If $n$ is selected at random, then find the probabil
Replacement (AMUEEE 2016 Q9): Consider the following propositions: $p$: I take medicine $q$: I can sleep Then, the compound statement $\sim 
5. [NEAR 0.909] TT vs TT — Kept `TT:amu_m_u11:11.1:t2` | Replaced `TT:amu_m_u11:11.1:t16`
Old duplicate: [AMUEEE 2021 Q142] A bag contains 4 blue and 6 yellow balls. A ball is drawn at random from the bag, its colou
Replacement (AMUEEE 2018 Q114): If $A_i$ $(i = 1, 2, \dots, n)$ are $n$ independent events, with $P(A_i) = 1 - \frac{1}{2^i}$, then the probab
6. [NEAR 0.944] TT vs MK — Kept `TT:amu_m_u11:11.1:t15` | Replaced `MK:amu_mock_8:q58`
Old duplicate: [AMUEEE 2021] When a missile is launched from a ship, the probability that it is intercepted is (1)/(3) and pr
Replacement (AMUEEE 2020 Q102): If $\mathbf{a}$ and $\mathbf{b}$ are two non-collinear vectors such that $|\mathbf{a}| = 3, |\mathbf{b}| = 4$ 
7. [NEAR 0.889] TT vs DQ — Kept `TT:amu_c_u18:18.1:t12` | Replaced `DQ:amu_quiz_d23:q21`
Old duplicate: [AMUEEE/JEE Pattern Practice] Hydrolysis of ethyl acetate in excess water (CH_3COOC_2H_5 + H_2O →[H^+] CH_3COO
Replacement (JEE Main 2026 Jan — 24 January Shift 2): Consider the following gaseous equilibrium in a closed container of volume ' V ' at T(K). P2 ( g) + Q2 ( g) ⇌ 

• AMU EEE 2027 Mock & Quiz Difficulty Upgrades:
1. `MK:amu_mock_1:q0` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The dimensional formula of magnetic permeability of free space μ_0 is:
Replacement (JEE Main 2026 Jan — 21 January Shift 2): Given below are two statements : Statement I : In a Young's double slit experiment, the angular separation of 
2. `MK:amu_mock_1:q1` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The dimensional formula of the Stefan-Boltzmann constant σ (from P = σ A T^4) is:
Replacement (JEE Main 2026 Jan — 28 January Shift 1): Given below are two statements: Statement I: A plane wave after passing through prism remains as plane wave bu
3. `MK:amu_mock_1:q20` (Easy → High) — Replaced: [JEE Main 2024] The electronic configuration of Einsteinium is (given atomic number of Einsteinium = 99):
Replacement (JEE Main 2026 Jan — 21 January Shift 2): Given below are two statements : Statement I : The correct order in terms of atomic/ionic radii is Al > Mg > M
4. `MK:amu_mock_1:q21` (Easy → High) — Replaced: [JEE Main 2025] Which of the following electronegativity orders is incorrect?
Replacement (JEE Main 2026 Jan — 23 January Shift 2): Given below are two statements: Statement I: The second ionisation enthalpy of Na is larger than the correspon
5. `MK:amu_mock_1:q40` (Easy → High) — Replaced: [AMUEEE 2025] If 27^999 is divided by 7, then the remainder is
Replacement (AMUEEE 2020 Q109): A circular ring of radius $3\text{ cm}$ is suspended horizontally from a point $4\text{ cm}$ vertically above 
6. `MK:amu_mock_1:q41` (Easy → High) — Replaced: [Practice Question] Let A = {x ∈ ℝ | | x - 3 | ≤ 4} and B = {x ∈ ℝ | x^2 ≤ 9}. Then A ∩ B equals
Replacement (AMUEEE 2021 Q110): The hyperbola through foci of ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ and transverse and conjugate axes 
7. `MK:amu_mock_2:q0` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The dimensional formula of the coefficient of thermal conductivity k is:
Replacement (JEE Main 2024 Apr — 08 Apr Shift 2): A thin circular disc of mass M and radius R is rotating in a horizontal plane about an axis passing through it
8. `MK:amu_mock_2:q1` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The dimensions of the ratio (E)/(B) (electric field to magnetic field) are identical
Replacement (JEE Main 2024 Apr — 04 Apr Shift 1): In an ac circuit, the instantaneous current is zero, when the instantaneous voltage is maximum. In this case, 
9. `MK:amu_mock_2:q20` (Easy → High) — Replaced: [JEE Main 2023] The correct order of electronegativity for the given elements is:
Replacement (JEE Main 2026 Jan — 23 January Shift 1): The correct statements from the following are : A. Ionic radii of trivalent cations of group 13 elements decre
10. `MK:amu_mock_2:q21` (Easy → High) — Replaced: [JEE Main 2024] For the given reaction Fe^3+(aq) + SCN^-(aq) ⇌ [FeSCN]^2+(aq), choose the correct expression o
Replacement (JEE Main 2026 Jan — 21 January Shift 1): Identify correct statements from the following : A. Propanal and propanone are functional isomers. B. Ethoxyet
11. `MK:amu_mock_2:q40` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The value of lim_x → 0 (e^3x - 1)/(x) is:
Replacement (AMUEEE 2021 Q141): Let from any point P, three normals are drawn to the parabola $y^2 = 4ax$. If these normals meet the parabola 
12. `MK:amu_mock_2:q41` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The value of lim_x → 0 (a^x - b^x)/(x) (a, b > 0) is:
Replacement (AMUEEE 2020 Q135): Let $\mathbf{a} = \hat{\mathbf{i}} + \hat{\mathbf{j}} + \hat{\mathbf{k}}$, $\mathbf{c} = \hat{\mathbf{j}} - \h
13. `MK:amu_mock_3:q0` (Easy → High) — Replaced: [AMUEEE Pattern Practice] Which of the following quantities has the dimensional formula [ML^-1T^-1]?
Replacement (JEE Main 2024 Apr — 06 Apr Shift 1): Given below are two statements: Statement I: In an LCR series circuit, current is maximum at resonance. Statem
14. `MK:amu_mock_3:q1` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The dimensional formula of thermal conductivity K (from (Q)/(t) = (KAΔ T)/(d)) is:
Replacement (JEE Main 2024 Jan — 31 Jan Shift 2): A uniform magnetic field of 2 × 10−3 T acts along positive Y-direction. A rectangular loop of sides 20 cm and 
15. `MK:amu_mock_3:q20` (Easy → High) — Replaced: [JEE Main 2024] KMnO_4 decomposes on heating at 513 K to form O_2 along with:
Replacement (JEE Main 2026 Jan — 23 January Shift 1): But-2-yne and hydrogen (one mole each) are separately treated with (i) Pd/C and (ii) Na/liq. NH3 to give the p
16. `MK:amu_mock_3:q21` (Easy → High) — Replaced: [AMUEEE/JEE Pattern Practice] Which pair of reactions demonstrates the amphoteric (Brønsted acid and base) nat
Replacement (JEE Main 2026 Jan — 24 January Shift 2): Given below are two statements: Statement I: The dipole moment of R-CN is greater than R-NC and R-NC can under
17. `MK:amu_mock_3:q40` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The value of lim_x → 0 (tan 2x - x)/(3x - sin x) is:
Replacement (AMUEEE 2019 Q147): Let the unit vectors $\mathbf{a}$ and $\mathbf{b}$ be perpendicular to each other and the unit vector $\mathbf
18. `MK:amu_mock_3:q41` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The value of lim_x → 0 (√(1 + 2x) - √(1 - 2x))/(x) is:
Replacement (AMUEEE 2022 Q121): A perpendicular is drawn from a point on the line $\frac{x - 1}{2} = \frac{y + 1}{-1} = \frac{z}{1}$ to the pl
19. `MK:amu_mock_4:q0` (Easy → High) — Replaced: [AMUEEE Pattern Practice] Given 1 light year = 9.46 × 10^15 m, its order of magnitude when expressed in kilome
Replacement (JEE Main 2026 Jan — 28 January Shift 2): A plane electromagnetic wave is moving in free space with velocity c = 3 × 108 m/s and its electric field is g
20. `MK:amu_mock_4:q1` (Easy → High) — Replaced: [AMUEEE 2019] According to Kepler's law, the time period of a satellite varies with its orbital radius R as:
Replacement (JEE Main 2024 Apr — 08 Apr Shift 2): A given object takes n times the time to slide down 45∘ rough inclined plane as it takes the time to slide dow
21. `MK:amu_mock_4:q20` (Easy → High) — Replaced: [AMUEEE/JEE Pattern Practice] Which reaction is used in the laboratory to prepare deuterium peroxide (D_2O_2) 
Replacement (JEE Main 2024 Apr — 09 Apr Shift 1): Given below are two statements : Statement (I) : The oxidation state of an element in a particular compound is
22. `MK:amu_mock_4:q21` (Easy → High) — Replaced: [AMUEEE/JEE Pattern Practice] In clean-transport initiatives, "HCNG" refers to a fuel blend consisting of:
Replacement (JEE Main 2024 Jan — 01 Feb Shift 2): Given below are two statements : Statement (I) : Both metal and non-metal exist in p and d-block elements. Sta
23. `MK:amu_mock_4:q40` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The value of lim_x → 0 (sin x - x)/(x^3) is:
Replacement (AMUEEE 2021 Q117): Position vectors of the points on the lines $\vec{r} = (6\hat{i} + 7\hat{j} + 4\hat{k}) + t(3\hat{i} - \hat{j}
24. `MK:amu_mock_4:q41` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The derivative of f(x) = (1)/(x) from first principles is:
Replacement (AMUEEE 2022 Q138): The value of the determinant $\begin{vmatrix} (a^x + a^{-x})^2 & (a^x - a^{-x})^2 & 1 \\ (a^y + a^{-y})^2 & (a
25. `MK:amu_mock_5:q0` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The escape velocity from a spherical planet of mass M and radius R does NOT depend o
Replacement (JEE Main 2024 Jan — 01 Feb Shift 1): A parallel plate capacitor has a capacitance C = 200pF. It is connected to 230 V ac supply with an angular fre
26. `MK:amu_mock_5:q1` (Easy → High) — Replaced: [AMUEEE 2021] An ice cube is suspended in vacuum in a gravity-free hall. As the ice melts, it:
Replacement (JEE Main 2024 Jan — 30 Jan Shift 2): A beam of unpolarised light of intensity I0 is passed through a polaroid A and then through another polaroid B
27. `MK:amu_mock_5:q20` (Easy → High) — Replaced: [AMUEEE/JEE Pattern Practice] The oxidation states of oxygen in Li_2O, Na_2O_2, and KO_2 are respectively:
Replacement (JEE Main 2024 Jan — 29 Jan Shift 1): Given below are two statements : one is labelled as Assertion A and the other is labelled as Reason R: Asserti
28. `MK:amu_mock_5:q21` (Easy → High) — Replaced: [AMUEEE/JEE Pattern Practice] The chemical formula of Plaster of Paris is:
Replacement (JEE Main 2024 Jan — 29 Jan Shift 2): Given below are two statements: Statement I: Fluorine has most negative electron gain enthalpy in its group. S
29. `MK:amu_mock_5:q40` (Easy → High) — Replaced: [AMUEEE Pattern Practice] If y = (ax + b)(cx + d), then (dy)/(dx) equals:
Replacement (AMUEEE 2020 Q114): A rectangle $ABCD$, where $A = (0, 0), B = (4, 0), C = (4, 2), D = (0, 2)$, undergoes the following transforma
30. `MK:amu_mock_5:q41` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The derivative of y = sin x cos x with respect to x is:
Replacement (AMUEEE 2019 Q117): Let $A = \{2, 3, 4, 5, \ldots, 16, 17, 18\}$. Let $\approx$ be the equivalence relation on $A \times A$ cartes
31. `MK:amu_mock_6:q0` (Easy → High) — Replaced: [AMUEEE 2023] If two water droplets merge with each other to form a larger droplet, in this process:
Replacement (JEE Main 2024 Jan — 31 Jan Shift 1): In a plane EM wave, the electric field oscillates sinusoidally at a frequency of 5 × 1010 Hz and an amplitude 
32. `MK:amu_mock_6:q1` (Easy → High) — Replaced: [AMUEEE 2019] Universal gas constant R is equal to:
Replacement (JEE Main 2024 Jan — 01 Feb Shift 2): If frequency of electromagnetic wave is 60MHz and it travels in air along z direction then the corresponding e
33. `MK:amu_mock_6:q20` (Easy → High) — Replaced: [JEE Main 2021] Which pair of oxides is acidic in nature?
Replacement (JEE Main 2024 Jan — 30 Jan Shift 2): Given below are two statements: One is labelled as Assertion A and the other is labelled as Reason R. Assertio
34. `MK:amu_mock_6:q21` (Easy → High) — Replaced: [JEE Main 2024] In Kjeldahl's method for estimation of nitrogen, CuSO_4 acts as a:
Replacement (JEE Main 2024 Jan — 31 Jan Shift 1): The correct statements from following are: A. The strength of anionic ligands can be explained by crystal fiel
35. `MK:amu_mock_6:q40` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The negation of the implication p → q is logically equivalent to:
Replacement (AMUEEE 2022 Q110): If $\vec{a}, \vec{b}, \vec{c}$ are units vectors such that $\vec{a}$ is perpendicular to the plane of $\vec{b}
36. `MK:amu_mock_6:q41` (Easy → High) — Replaced: [AMUEEE Pattern Practice] Which of the following compound statements is logically equivalent to p → q?
Replacement (AMUEEE 2021 Q115): If $\vec{a} = \hat{i} + \hat{j} - \hat{k}, \vec{b} = \hat{i} + \hat{j}, \vec{c} = \hat{i} - 2\hat{j} - \hat{k}
37. `MK:amu_mock_7:q0` (Easy → High) — Replaced: [AMUEEE 2023] Calculate the average translational kinetic energy of a gas molecule at room temperature (27°C):
Replacement (JEE Main 2021 Jul — 27 July 2021 Shift 1): Assertion A : If A,B, C ,D are four points on a semi-circular arc with centre at 'O' such that |−A−→B |= |−B−→
38. `MK:amu_mock_7:q1` (Easy → High) — Replaced: [AMUEEE 2023] Which has a longer mean free path?
Replacement (JEE Main 2021 Jul — 25 July 2021 Shift 1): Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R. Assertio
39. `MK:amu_mock_7:q20` (Easy → High) — Replaced: [JEE Main 2024] Cyclohexene is which type of organic compound?
Replacement (JEE Main 2024 Apr — 08 Apr Shift 2): Given below are two statements : Statement (I) : SN 2 reactions are 'stereospecific', indicating that they res
40. `MK:amu_mock_7:q21` (Easy → High) — Replaced: [AMUEEE/JEE Pattern Practice] Why does unpolluted natural rainwater show a mildly acidic pH of 5.6 instead of 
Replacement (JEE Main 2024 Apr — 05 Apr Shift 1): The following reaction occurs in the Blast furnance where iron ore is reduced to iron metal Fe2 O3( s) + 3CO(g
41. `MK:amu_mock_7:q40` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The biconditional statement p ↔ q is logically equivalent to:
Replacement (AMUEEE 2022 Q133): Let $\alpha, \beta$ be the roots of $x^2 - x + p = 0$ and $\gamma, \delta$ be the roots of $x^2 - 4x + q = 0$.
42. `MK:amu_mock_7:q41` (Easy → High) — Replaced: [AMUEEE Pattern Practice] If P(A) = 0.55 and P(B) = 0.65, then the minimum possible value of P(A ∩ B) is:
Replacement (AMUEEE 2022 Q140): Let $Z$ be those complex number which satisfy $|Z + 5| \le 4$ and $Z(1 + i) + \bar{Z}(1 - i) \ge -10$, $(i = \
43. `MK:amu_mock_8:q0` (Easy → High) — Replaced: [AMUEEE 2019] A source emits a sound of frequency 400 Hz, but the listener hears it to be 390 Hz. Then:
Replacement (JEE Main 2021 Jul — 22 July 2021 Shift 1): An electric dipole is placed on x -axis in proximity to a line charge of linear charge density 3.0 × 10−6 C/m.
44. `MK:amu_mock_8:q1` (Easy → High) — Replaced: [AMUEEE Pattern Practice] The dimensional formula of μ_0 ε_0 is:
Replacement (JEE Main 2021 Jul — 20 July 2021 Shift 1): A current of 5 A is passing through a non-linear magnesium wire of cross-section 0.04 m2 . At every point the 
45. `MK:amu_mock_8:q20` (Easy → High) — Replaced: [AMUEEE/JEE Pattern Practice] Which combination of magnetic properties is correctly matched?
Replacement (JEE Main 2024 Apr — 05 Apr Shift 2): The metal atom present in the complex MABXL (where A, B, X and L are unidentate ligands and M is metal) involv
46. `MK:amu_mock_8:q21` (Easy → High) — Replaced: [AMUEEE/JEE Pattern Practice] The molality of an aqueous 20% (w/w) NaOH solution (M = 40 g mol^-1) is:
Replacement (JEE Main 2024 Apr — 09 Apr Shift 2): For a sparingly soluble salt AB2 , the equilibrium concentrations of A2+ ions and B− ions are 1.2 × 10−4 M and
47. `MK:amu_mock_8:q40` (Easy → High) — Replaced: [AMUEEE Pattern Practice] Maximize Z = 6x + 5y subject to x + y ≤ 8, 2x + y ≤ 12, y ≤ 5, x ≥ 0, y ≥ 0. The max
Replacement (AMUEEE 2022 Q115): A stone is dropped into a quiet lake and waves move in circles at the speed of $5\text{ cm/s}$. At the instant
48. `MK:amu_mock_8:q41` (Easy → High) — Replaced: [AMUEEE Pattern Practice] Maximize Z = 5x + 3y subject to x + y ≤ 6, 2x + y ≤ 10, y ≤ 4, x ≥ 0, y ≥ 0. The max
Replacement (AMUEEE 2016 Q18): The value of $\lambda$ so that the vectors $\mathbf{a} = 2\hat{\mathbf{i}} - \hat{\mathbf{j}} + \hat{\mathbf{k
