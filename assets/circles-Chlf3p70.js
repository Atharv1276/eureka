import{e as r,a as n,m as e,x as i,c as a,b as t,d as o}from"./q-D2xeCbrJ.js";const s={overview:"A tangent is a line that touches a circle at exactly one point. This chapter proves two key facts: the tangent at any point is perpendicular to the radius through that point, and the two tangents drawn from an outside point are equal in length. With Pythagoras and congruent triangles, these two theorems solve all the problems: tangent lengths, angles between tangents, and quadrilaterals or triangles drawn around a circle.",weightage:'Unit IV "Geometry" (15 marks with Triangles). Both theorems are frequently asked as 3-mark proofs; the angle and "circumscribed quadrilateral" results appear as 2/3-markers.',mustKnow:["Terms: secant, tangent, point of contact; a line and a circle meet in 0, 1 or 2 points.","Number of tangents from a point inside (0), on (1), outside (2) the circle; a circle has infinitely many tangents and at most two parallel to a given line.","Theorem 10.1: the tangent at any point is perpendicular to the radius through the point of contact (with proof).","Theorem 10.2: the lengths of the two tangents from an external point are equal (with proof).","Consequences: tangent length $\\sqrt{d^2 - r^2}$; OT bisects the angle between the tangents and ∠POQ; ∠PTQ + ∠POQ = 180°.","Circumscribed quadrilateral: AB + CD = AD + BC; a parallelogram circumscribing a circle is a rhombus."],blocks:[{k:"h",t:"1. A circle and a line"},{k:"list",items:["**Non-intersecting line:** no common point.","**Secant:** a line meeting the circle at two points.",'**Tangent:** a line meeting the circle at exactly one point, called the point of contact. The tangent "touches" the circle.']},{k:"p",t:"A tangent can be thought of as a special case of a secant whose two intersection points have moved together. At any point of a circle there is exactly one tangent, so a circle has infinitely many tangents. For a given direction, a circle has exactly two tangents parallel to it (at the ends of the diameter perpendicular to that direction)."},{k:"table",head:["Position of the point P","Number of tangents through P"],rows:[["inside the circle","0 (every line through P is a secant)"],["on the circle","exactly 1"],["outside the circle","exactly 2"]]},{k:"def",term:"Length of a tangent",t:"The length of the segment of the tangent from the external point P to the point of contact."},{k:"h",t:"2. Theorem 10.1: tangent ⟂ radius"},{k:"law",name:"Theorem 10.1",t:"The tangent at any point of a circle is perpendicular to the radius through the point of contact."},{k:"derive",title:"Proof (board answer)",steps:["**Given:** a circle with centre O and a tangent XY at a point P. **To prove:** OP ⊥ XY.","Take any point Q on XY other than P and join OQ.","Q must lie outside the circle (if Q were on or inside the circle, XY would meet the circle at two points and be a secant). So OQ > OP (OP is the radius).","This is true for every point Q on XY except P, so OP is the shortest of all segments from O to XY.","The shortest segment from a point to a line is the perpendicular. Hence OP ⊥ XY."]},{k:"p",t:'**Consequences:** (1) at any point of a circle there is one and only one tangent; (2) the line through the point of contact perpendicular to the tangent (the "normal") passes through the centre.'},{k:"h",t:"3. Theorem 10.2: equal tangents"},{k:"law",name:"Theorem 10.2",t:"The lengths of tangents drawn from an external point to a circle are equal."},{k:"fig",fig:"tangents",caption:"From an external point P, two tangents PQ and PR touch the circle at Q and R. OQ ⊥ PQ and OR ⊥ PR, and PQ = PR."},{k:"derive",title:"Proof (board answer)",steps:["**Given:** a circle with centre O; P an external point; PQ and PR tangents touching at Q and R. **To prove:** PQ = PR.","Join OP, OQ, OR. ∠OQP = ∠ORP = 90° (tangent ⟂ radius, Theorem 10.1).","In right triangles OQP and ORP: OQ = OR (radii) and OP = OP (common).","So △OQP ≅ △ORP (RHS congruence).","Hence PQ = PR (CPCT)."]},{k:"list",items:["From the congruence: ∠OPQ = ∠OPR, so **the centre lies on the bisector of the angle between the two tangents**; also ∠POQ = ∠POR.","Tangent length: $PQ = \\sqrt{OP^2 - OQ^2} = \\sqrt{d^2 - r^2}$.","In quadrilateral OQPR, ∠Q = ∠R = 90°, so **∠QPR + ∠QOR = 180°** (the angle between the tangents and the angle at the centre are supplementary).","OP is the perpendicular bisector of the chord QR (both O and P are equidistant from Q and R)."]},{k:"h",t:"4. Figures drawn around a circle"},{k:"p",t:"**Quadrilateral circumscribing a circle:** if the sides AB, BC, CD, DA touch the circle at P, Q, R, S, then the equal-tangent pairs give AP = AS, BP = BQ, CR = CQ, DR = DS. Adding: $AB + CD = AD + BC$ (sums of opposite sides are equal)."},{k:"p",t:"**Triangle circumscribing a circle:** with tangent lengths x, y, z from the three vertices, the sides are $x + y$, $y + z$, $z + x$ and the semi-perimeter is $s = x + y + z$. Each tangent length = s − the opposite side."},{k:"tip",t:'In almost every problem, the first line is "radius ⟂ tangent at the point of contact" or "tangents from an external point are equal". Mark the right angles and the equal lengths on the figure first.'},{k:"hook",t:'Two rules for tangents: "Right angle at the touch" and "Same length from the same point".'},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**3 marks:** Prove that the tangent at any point of a circle is perpendicular to the radius through the point of contact.","Prove that the tangent at any point of a circle is perpendicular"],["**3 marks:** Prove that the lengths of tangents drawn from an external point to a circle are equal.","Prove that the lengths of tangents drawn from an external point"],["**3 marks:** A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC.","A quadrilateral ABCD is drawn to circumscribe a circle"],["**3 marks:** Two tangents TP and TQ are drawn to a circle with centre O from an external point T. Prove that ∠PTQ = 2∠OPQ.","Prove that ∠PTQ = 2∠OPQ"],["**2 marks:** PA and PB are tangents to a circle with centre O, and ∠APB = 70°. Find ∠OAB.","and ∠APB = 70°. Find ∠OAB"],["**2 marks:** Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle.","Two concentric circles have radii 5 cm and 3 cm"],["**2 marks:** The length of a tangent from a point A at distance 5 cm from the centre of a circle is 4 cm. Find the radius.","The length of a tangent from a point A at distance 5 cm"],["**3 marks:** A circle is inscribed in △ABC with AB = 10 cm, BC = 8 cm and AC = 12 cm. Find AD, BE and CF, where D, E, F are the points of contact on AB, BC and CA.","A circle is inscribed in △ABC with AB = 10 cm"],["**3 marks:** XY and X′Y′ are two parallel tangents to a circle with centre O, and another tangent AB with point of contact C meets XY at A and X′Y′ at B. Prove that ∠AOB = 90°.","and another tangent AB with point of contact C"],["**2/3 marks:** Prove that the tangents drawn at the ends of a diameter of a circle are parallel.","Prove that the tangents drawn at the ends of a diameter"],["**3 marks:** Prove that the parallelogram circumscribing a circle is a rhombus.","Prove that the parallelogram circumscribing a circle is a rhombus"],["**3 marks:** Prove that the angle between the two tangents from an external point is supplementary to the angle subtended at the centre by the chord of contact.","Prove that the angle between the two tangents drawn from an external point"],["**3 marks:** BCD touches a circle with centre O at C and AB passes through O. Prove that ∠BAC + ∠ACD = 90°.","Prove that ∠BAC + ∠ACD = 90°"],["**1 mark:** The tangent at P makes 50° with the chord PQ. Find ∠POQ.","the tangent PR at P makes an angle of 50° with PQ"],["**1 mark:** AB is a diameter, PA the tangent at A and ∠POB = 115°. Find ∠APO.","If ∠POB = 115°, then ∠APO is"],["**1 mark:** Tangents PQ and PR to a circle of radius 4 cm are perpendicular. Find OP.","radius 4 cm such that ∠QPR = 90°"],["**3 marks:** Prove that opposite sides of a quadrilateral circumscribing a circle subtend supplementary angles at the centre of the circle. (2024, 2025)","opposite sides of a quadrilateral circumscribing a circle subtend supplementary angles"],["**1/2 marks:** Two tangents inclined at 60° are drawn to a circle of radius 3 cm — find the tangent length or radius using trigonometry. (2023, 2024)","two tangents inclined at 60° are drawn to a circle of radius 3 cm"],["**1/2 marks:** Find the inscribed angle subtended by a chord on the circle given the angle between the chord and a tangent at its endpoint. (2023, 2024)","PQ is a chord of a circle with centre O, and PT is a tangent at P. If ∠QPT = 55°"]]}],questions:[{kind:"sa",marks:3,src:"NCERT Theorem 10.1",q:"Prove that the tangent at any point of a circle is perpendicular to the radius through the point of contact.",a:`**Given:** circle with centre O, tangent XY at P.
**To prove:** OP ⊥ XY **(½)**
**Construction:** Take any point Q ≠ P on XY and join OQ.
**Proof:**
Q lies outside the circle (otherwise XY would be a secant).
So OQ > OP. **(1½)**
This holds for every Q on XY, so OP is the shortest distance from O to XY.
The shortest segment from a point to a line is perpendicular to it.
Hence OP ⊥ XY. Hence proved. **(1)**`},{kind:"sa",marks:3,src:"NCERT Theorem 10.2",q:"Prove that the lengths of tangents drawn from an external point to a circle are equal.",a:`**Given:** circle centre O, external point P, tangents PQ, PR.
**To prove:** PQ = PR
**Construction:** Join OP, OQ, OR. **(½)**
**Proof:**
In △OQP and △ORP:
• ∠OQP = ∠ORP = 90° (radius ⟂ tangent)
• OQ = OR (radii)
• OP common **(1½)**
△OQP ≅ △ORP (RHS)
So PQ = PR (CPCT). Hence proved. **(1)**`},r("Example",3,"Prove that in two concentric circles, the chord of the larger circle which touches the smaller circle is bisected at the point of contact.",`**Given:** Let AB be a chord of the larger circle touching the smaller one at P; O is the common centre. **(½)**
**To prove:** AP = PB
**Proof:**
OP ⊥ AB (radius of the smaller circle ⟂ tangent AB) **(1)**
In the larger circle, OP is the perpendicular from the centre to the chord AB.
The perpendicular from the centre to a chord bisects it.
So AP = PB. Hence proved. **(1½)**`),r("Example",3,"Two tangents TP and TQ are drawn to a circle with centre O from an external point T. Prove that ∠PTQ = 2∠OPQ.",`**Given:** TP and TQ are tangents from T to a circle with centre O.
**To prove:** ∠PTQ = 2∠OPQ
**Proof:**
Let ∠PTQ = θ.
TP = TQ (tangents from an external point), so △TPQ is isosceles:
$\\angle TPQ = \\angle TQP = \\frac12(180° - \\theta) = 90° - \\frac\\theta2$ **(1½)**
∠OPT = 90° (radius ⟂ tangent), so:
$\\angle OPQ = 90° - \\angle TPQ = \\frac\\theta2$ **(1)**
Hence ∠PTQ = θ = 2∠OPQ. Hence proved. **(½)**`),r("Example",5,"PQ is a chord of length 8 cm of a circle of radius 5 cm. The tangents at P and Q intersect at T. Find the length TP.",`**Given:** chord PQ = 8 cm, radius = 5 cm, tangents at P and Q meet at T.
OT is the perpendicular bisector of PQ; let it meet PQ at R.
PR = 4, so:
$OR = \\sqrt{25 - 16} = 3$ **(1)**
Let TR = y, TP = x.
In △TRP:
$x^2 = y^2 + 16$ **(1)**
In △OPT (∠OPT = 90°):
$OT^2 = x^2 + 25$
$(y + 3)^2 = y^2 + 16 + 25$ **(1)**
$6y + 9 = 41$
$y = \\frac{16}3$ **(1)**
$x^2 = \\frac{256}9 + 16 = \\frac{400}9$
$TP = \\frac{20}3$ **(1)**
Therefore, $TP = \\frac{20}3$ cm.`),n("10.1 Q1",1,"How many tangents can a circle have?","Infinitely many (one at every point of the circle)."),n("10.1 Q2",2,"Fill in the blanks: (i) A tangent to a circle intersects it in ____ point(s). (ii) A line intersecting a circle in two points is called a ____. (iii) A circle can have ____ parallel tangents at the most. (iv) The common point of a tangent to a circle and the circle is called ____.",`**(i)** one
**(ii)** secant
**(iii)** two
**(iv)** the point of contact.`),n("10.1 Q3",1,"A tangent PQ at a point P of a circle of radius 5 cm meets a line through the centre O at Q so that OQ = 12 cm. Length PQ is: (A) 12 cm (B) 13 cm (C) 8.5 cm (D) √119 cm.",`∠OPQ = 90° (radius ⊥ tangent), so by Pythagoras theorem:
$PQ = \\sqrt{144 - 25} = \\sqrt{119}$ cm
Therefore, the answer is **(D)** √119 cm.`),n("10.1 Q4",2,"Draw a circle and two lines parallel to a given line such that one is a tangent and the other a secant to the circle.",`**Step 1:** Draw a circle with centre O and a line l.
**Step 2:** Draw the diameter AB perpendicular to l.
**Step 3:** The line through A parallel to l touches the circle at A (it is ⟂ to radius OA): a tangent.
**Step 4:** Any line parallel to l between A and B (e.g. through O) cuts the circle at two points: a secant.`),n("10.2 Q1",1,"From a point Q, the length of the tangent to a circle is 24 cm and the distance of Q from the centre is 25 cm. The radius is (A) 7 cm (B) 12 cm (C) 15 cm (D) 24.5 cm.",`The radius is perpendicular to the tangent, so by Pythagoras theorem:
$r = \\sqrt{625 - 576} = 7$ cm
Therefore, the answer is **(A)** 7 cm.`,{value:7}),n("10.2 Q2",1,"TP and TQ are tangents to a circle with centre O such that ∠POQ = 110°. Then ∠PTQ is (A) 60° (B) 70° (C) 80° (D) 90°.",`∠PTQ and ∠POQ are supplementary:
$\\angle PTQ = 180° - 110° = 70°$
Therefore, the answer is **(B)** 70°.`,{value:70}),n("10.2 Q3",1,"If tangents PA and PB from a point P to a circle with centre O are inclined to each other at 80°, then ∠POA is (A) 50° (B) 60° (C) 70° (D) 80°.",`• ∠AOB = 100°
• OP bisects it.
$\\angle POA = 50°$
Therefore, the answer is **(A)** 50°.`,{value:50}),n("10.2 Q4",3,"Prove that the tangents drawn at the ends of a diameter of a circle are parallel.",`**Given:** Let AB be a diameter, and PQ, RS the tangents at A and B. **(½)**
**To prove:** PQ ∥ RS
**Proof:**
OA ⊥ PQ and OB ⊥ RS (radius ⟂ tangent)
So ∠PAB = 90° and ∠ABS = 90°. **(1½)**
These are alternate angles and they are equal.
So PQ ∥ RS. Hence proved. **(1)**`),n("10.2 Q5",2,"Prove that the perpendicular at the point of contact to the tangent to a circle passes through the centre.",`**Given:** Let the tangent at P be XY.
**To prove:** the perpendicular to XY at P passes through the centre O.
**Proof:**
The radius OP ⊥ XY (Theorem 10.1) **(1)**
There is only one line through P perpendicular to XY.
So the perpendicular at P must be the line PO: it passes through the centre. Hence proved. **(1)**`),n("10.2 Q6",2,"The length of a tangent from a point A at distance 5 cm from the centre of a circle is 4 cm. Find the radius.",`Let O be the centre and P the point of contact.
• OA = 5 cm
• AP = 4 cm
Since radius ⊥ tangent at the point of contact, ∠OPA = 90°. **(1)**
In right △OPA, by Pythagoras theorem:
$OA^2 = OP^2 + AP^2$
$5^2 = r^2 + 4^2$
$r^2 = 25 - 16 = 9$
$r = 3$ cm
Hence the radius of the circle is 3 cm. **(1)**`,{value:3}),n("10.2 Q7",2,"Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle.",`Let O be the common centre and chord AB of the larger circle touch the smaller circle at P.
Then OP ⊥ AB (radius ⊥ tangent), so in right △OPA:
$OA^2 = OP^2 + AP^2$
$5^2 = 3^2 + AP^2$
$AP = \\sqrt{25 - 9} = 4$ cm **(1)**
The perpendicular from the centre to a chord bisects the chord, so:
$AB = 2AP = 2 \\times 4 = 8$ cm **(1)**
Therefore, the length of the chord is 8 cm.`,{value:8}),n("10.2 Q8",3,"A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC.",`**Given:** Let the sides AB, BC, CD, DA touch the circle at P, Q, R, S. **(½)**
**To prove:** AB + CD = AD + BC
**Proof:**
Tangents from an external point are equal:
• AP = AS … (i)
• BP = BQ … (ii)
• CR = CQ … (iii)
• DR = DS … (iv) **(1)**
Adding (i), (ii), (iii) and (iv):
(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ) **(1)**
So AB + CD = AD + BC. Hence proved. **(½)**`),n("10.2 Q9",3,"XY and X′Y′ are two parallel tangents to a circle with centre O, and another tangent AB with point of contact C meets XY at A and X′Y′ at B. Prove that ∠AOB = 90°.",`**Given:** XY ∥ X′Y′ are tangents, and tangent AB touches at C.
**To prove:** ∠AOB = 90°
**Construction:** Let XY touch at P and X′Y′ at Q. Join OP, OC, OQ. **(½)**
**Proof:**
△OPA ≅ △OCA (RHS: OP = OC, OA common, right angles)
So ∠1 = ∠2, where ∠POA = ∠1, ∠AOC = ∠2.
Similarly ∠COB = ∠QOB (∠3 = ∠4). **(1)**
POQ is a straight line (diameter, since XY ∥ X′Y′), so:
∠1 + ∠2 + ∠3 + ∠4 = 180°
2(∠2 + ∠3) = 180° **(1)**
∠AOB = ∠2 + ∠3 = 90°
Hence proved. **(½)**`),n("10.2 Q10",3,"Prove that the angle between the two tangents drawn from an external point to a circle is supplementary to the angle subtended by the line segment joining the points of contact at the centre.",`**Given:** Let PA, PB be the tangents, O the centre.
**To prove:** ∠APB + ∠AOB = 180°
**Proof:**
∠OAP = ∠OBP = 90° (radius ⟂ tangent) **(1)**
In quadrilateral OAPB, the angle sum is 360°:
∠APB + ∠AOB + 90° + 90° = 360° **(1½)**
So ∠APB + ∠AOB = 180°. Hence proved. **(½)**`),n("10.2 Q11",3,"Prove that the parallelogram circumscribing a circle is a rhombus.",`**Given:** Let parallelogram ABCD touch the circle at P, Q, R, S on AB, BC, CD, DA respectively.
**To prove:** ABCD is a rhombus.
**Proof:**
Tangents from an external point are equal:
• AP = AS, BP = BQ, CR = CQ, DR = DS **(1)**
Adding:
$(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)$
$AB + CD = AD + BC$ **(1)**
Since ABCD is a parallelogram, AB = CD and AD = BC, so:
$2AB = 2BC \\Rightarrow AB = BC$
Hence AB = BC = CD = DA, so ABCD is a rhombus. Hence proved. **(1)**`),n("10.2 Q12",5,"A △ABC is drawn to circumscribe a circle of radius 4 cm such that the segments BD and DC into which BC is divided by the point of contact D are 8 cm and 6 cm. Find AB and AC.",`**Tangent lengths:**
• BD = BF = 8, CD = CE = 6
• AE = AF = x
So AB = x + 8, AC = x + 6, BC = 14 and $s = x + 14$. **(1)**
**Area as the sum of the three triangles OBC, OCA, OAB with height r:**
$\\text{Area} = r\\cdot s = 4(x + 14)$ **(1)**
**Using Heron's formula:**
$\\text{Area} = \\sqrt{(x + 14)\\cdot x\\cdot6\\cdot8} = \\sqrt{48x(x + 14)}$ **(1)**
Equating the two:
$48x(x + 14) = 16(x + 14)^2$
$3x = x + 14$
$x = 7$ **(1)**
Therefore, AB = 15 cm and AC = 13 cm. **(1)**`),n("10.2 Q13",5,"Prove that opposite sides of a quadrilateral circumscribing a circle subtend supplementary angles at the centre of the circle.",`**Given:** Let ABCD touch the circle (centre O) at P (AB), Q (BC), R (CD), S (DA).
**To prove:** ∠AOB + ∠COD = 180° and ∠BOC + ∠DOA = 180°
**Construction:** Join O to the vertices and points of contact. **(1)**
**Proof:**
By RHS congruence of the pairs of triangles at each vertex:
• ∠AOP = ∠AOS (=∠1)
• ∠BOP = ∠BOQ (=∠2)
• ∠COQ = ∠COR (=∠3)
• ∠DOR = ∠DOS (=∠4) **(1½)**
The angles around O sum to 360°:
2(∠1 + ∠2 + ∠3 + ∠4) = 360°
So ∠1 + ∠2 + ∠3 + ∠4 = 180°. **(1½)**
∠AOB + ∠COD = (∠1 + ∠2) + (∠3 + ∠4) = 180°
Similarly ∠BOC + ∠DOA = 180°. Hence proved. **(1)**`),e("If radii of two concentric circles are 4 cm and 5 cm, the length of each chord of one circle which is tangent to the other is",["3 cm","6 cm","9 cm","1 cm"],"6 cm",`The chord of the bigger circle touches the smaller one, so the radius of the small circle (4) is **perpendicular** to the chord and **bisects** it.
$\\text{Half-chord} = \\sqrt{5^2 - 4^2} = 3$
So the chord $= 6$ cm.
Therefore, the answer is **(b)** 6 cm.`,"Exemplar-style"),e("If angle between two radii of a circle is 130°, the angle between the tangents at the ends of the radii is",["90°","50°","70°","40°"],"50°",`In quadrilateral OAPB, the two angles at the points of contact are 90° each.
$\\angle P = 360° - 90° - 90° - 130° = 50°$
(So the tangent angle and the centre angle add to 180°.)
Therefore, the answer is **(b)** 50°.`,"Exemplar-style"),e("If two tangents inclined at 60° are drawn to a circle of radius 3 cm, the length of each tangent is",["$\\frac{3\\sqrt3}2$ cm","6 cm","3 cm","$3\\sqrt3$ cm"],"$3\\sqrt3$ cm",`OP bisects the 60° angle, so ∠OPA = 30°, and OA ⊥ PA.
$\\tan30° = \\frac{OA}{PA}$
$\\frac1{\\sqrt3} = \\frac3{PA} \\Rightarrow PA = 3\\sqrt3$ cm
Therefore, the answer is **(d)** $3\\sqrt3$ cm.`,"Exemplar-style"),e("The pair of tangents AP and AQ drawn from an external point A to a circle with centre O are perpendicular to each other and of length 5 cm each. The radius is",["10 cm","7.5 cm","5 cm","2.5 cm"],"5 cm",`• ∠A = 90° (given)
• ∠P = ∠Q = 90° (radius ⊥ tangent)
So OPAQ has all angles 90°; also AP = AQ and OP = OQ.
It is a **square**, so the radius = side = **5 cm**.
Therefore, the answer is **(c)** 5 cm.`,"Exemplar-style"),i(2,"If a chord AB subtends an angle of 60° at the centre, find the angle between the tangents at A and B.",`Let O be the centre and the tangents at A and B meet at P.
By Theorem 10.1 (radius ⊥ tangent), ∠OAP = ∠OBP = 90°. **(1)**
In quadrilateral OAPB:
∠APB + ∠AOB + ∠OAP + ∠OBP = 360°
∠APB + 60° + 90° + 90° = 360°
⇒ ∠APB = 120°
Therefore, the angle between the tangents is 120°. **(1)**`,{value:120}),i(3,"Prove that the centre of a circle touching two intersecting lines lies on the angle bisector of the lines.",`**Given:** Let the lines meet at P and touch the circle (centre O) at A and B.
**To prove:** O lies on the bisector of ∠APB.
**Construction:** Join OA, OB, OP. **(½)**
**Proof:**
In △OAP and △OBP:
• ∠OAP = ∠OBP = 90° (radius ⟂ tangent)
• OA = OB (radii)
• OP is common
So △OAP ≅ △OBP (RHS). **(1½)**
Hence ∠OPA = ∠OPB (CPCT).
OP bisects the angle between the lines, so O lies on the angle bisector. Hence proved. **(1)**`),e("A tangent to a circle is perpendicular to the",["chord drawn from the point of contact","radius through the point of contact","line joining any two points on the circle","secant drawn from an external point"],"radius through the point of contact",`**Theorem:** the tangent at any point of a circle is **perpendicular to the radius** through the point of contact.
Therefore, the answer is **(b)** radius through the point of contact.`),e("From an external point P, two tangents PA and PB are drawn. If PA = 8 cm, then PB is",["4 cm","8 cm","16 cm","cannot be found"],"8 cm",`Tangents drawn from an external point to a circle are **equal in length**, so PB = PA = 8 cm.
Therefore, the answer is **(b)** 8 cm.`),e("The number of tangents that can be drawn from a point inside a circle is",["0","1","2","infinite"],"0",`Every line through an inside point is a secant.
Therefore, the answer is **(a)** 0.`),e("In the figure of two tangents PA, PB from P, if ∠APB = 50°, then ∠OAB is",["25°","50°","65°","40°"],"25°",`• ∠PAB = 65° (isosceles)
• ∠OAB = 90° − 65° = 25°
Therefore, the answer is **(a)** 25°.`),e("A quadrilateral PQRS circumscribes a circle with PQ = 7, QR = 8, RS = 9. Then SP is",["8","10","7","6"],"8",`For a quadrilateral drawn around a circle, the sums of opposite sides are equal:
$PQ + RS = QR + SP$
$7 + 9 = 8 + SP \\Rightarrow SP = 8$
Therefore, the answer is **(a)** 8.`),a("The tangents drawn at the ends of a diameter are parallel.","Each tangent is perpendicular to the same diameter.",0,`• **Assertion:** A is **true**.
• **Reason:** R is **true**.
• Two lines perpendicular to the same line are parallel, so R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),a("If PA and PB are tangents from P to a circle with centre O and ∠AOB = 100°, then ∠APB = 80°.","The angle between two tangents and the angle subtended at the centre by the points of contact are supplementary.",0,`By R:
$\\angle APB + \\angle AOB = 180°$
$\\angle APB = 180° - 100° = 80°$ (A)
• R gives A directly. Both are **true**.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),a("A parallelogram circumscribing a circle is a rectangle.","In a quadrilateral circumscribing a circle, sums of opposite sides are equal.",3,`• **Assertion:** it must be a rhombus, not (in general) a rectangle. A is **false**.
• **Reason:** R is true.
Therefore, the answer is **(d)** A is false but R is true.`),t(2,"Find the length of the tangent drawn from a point 13 cm away from the centre of a circle of radius 5 cm.",`Let O be the centre, P the external point (OP = 13 cm), and T the point of contact (OT = 5 cm).
Since radius ⊥ tangent, ∠OTP = 90°. **(1)**
In right △OTP, by Pythagoras theorem:
$PT = \\sqrt{OP^2 - OT^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = 12$ cm **(1)**
Therefore, the length of the tangent is 12 cm.`,{value:12}),t(2,"In the figure, PA and PB are tangents to a circle with centre O, and ∠APB = 70°. Find ∠OAB.",`PA = PB (tangents from an external point are equal), so △PAB is isosceles:
$\\angle PAB = \\angle PBA = \\frac{1}{2}(180° - 70°) = 55°$ **(1)**
OA ⊥ PA (radius ⊥ tangent), so ∠OAP = 90°.
$\\angle OAB = \\angle OAP - \\angle PAB = 90° - 55° = 35°$ **(1)**
Therefore, ∠OAB = 35°.`,{value:35}),t(3,"A circle is inscribed in △ABC with AB = 10 cm, BC = 8 cm and AC = 12 cm. Find the lengths AD, BE and CF, where D, E, F are the points of contact on AB, BC and CA.",`Tangents from an external point are equal. Let:
• AD = AF = x
• BD = BE = y
• CE = CF = z
Then:
$x + y = 10$ … (i)
$y + z = 8$ … (ii)
$z + x = 12$ … (iii) **(1)**
Adding (i), (ii) and (iii):
$x + y + z = 15$ **(1)**
x = 15 − 8 = 7, y = 15 − 12 = 3, z = 15 − 10 = 5
Therefore, AD = 7 cm, BE = 3 cm and CF = 5 cm. **(1)**`),t(3,"Prove that the tangents drawn at the end points of a chord of a circle make equal angles with the chord.",`**Given:** Let the tangents at A and B (ends of chord AB) meet at P.
**To prove:** ∠PAB = ∠PBA
**Proof:**
PA = PB (equal tangents), so △PAB is isosceles. **(1½)**
Hence ∠PAB = ∠PBA (angles opposite equal sides).
The tangents make equal angles with the chord AB. Hence proved. **(1½)**`),t(5,"State and prove the theorem that the tangents drawn from an external point to a circle are equal. Use it to show that if a circle touches all four sides of a quadrilateral ABCD, then AB + CD = BC + DA.",`**Statement:** the lengths of the tangents drawn from an external point to a circle are equal.
**Given:** circle with centre O, external point T, tangents TP and TQ.
**To prove:** TP = TQ
**Construction:** Join OP, OQ, OT. **(1)**
**Proof:**
In △OPT and △OQT:
• ∠OPT = ∠OQT = 90° (radius ⟂ tangent)
• OP = OQ (radii)
• OT common
So △OPT ≅ △OQT (RHS) and TP = TQ (CPCT). **(2)**
**Application:**
Let the circle touch AB, BC, CD, DA at P, Q, R, S. By the theorem:
• AP = AS, BP = BQ, CR = CQ, DR = DS **(1)**
Adding:
(AP + BP) + (CR + DR) = (BQ + CQ) + (DS + AS)
i.e. AB + CD = BC + DA. Hence proved. **(1)**`),o(`A circular park has a straight path PQ touching the park boundary at T. A lamp-post L is outside the park, and two straight fences LA and LB from it touch the boundary at A and B. The radius of the park is 30 m and OL = 50 m (O the centre).
(i) What is ∠OTP? (1)
(ii) Find the length of fence LA. (1)
(iii) If the two fences make an angle of x° at L, what angle do OA and OB make at O? Are the two fences equal in length? (2)`,`**(i)**
∠OTP = 90° (the tangent at any point of a circle is perpendicular to the radius through the point of contact). **(1)**
**(ii)**
Since ∠OAL = 90°, in right △OAL:
$LA = \\sqrt{OL^2 - OA^2} = \\sqrt{50^2 - 30^2} = \\sqrt{2500 - 900} = 40$ m **(1)**
**(iii)**
In quadrilateral OALB, ∠OAL = ∠OBL = 90°, so:
$\\angle AOB = 360° - 90° - 90° - x° = 180° - x°$ **(1)**
Yes, $LA = LB = 40$ m because tangents drawn from an external point to a circle are equal in length. **(1)**`),e("PQ and PR are tangents to a circle with centre O and radius 4 cm such that ∠QPR = 90°. The length OP is",["4 cm","$4\\sqrt2$ cm","8 cm","$2\\sqrt2$ cm"],"$4\\sqrt2$ cm",`In quadrilateral OQPR:
• ∠Q = ∠R = 90° (radius ⊥ tangent) and ∠P = 90°, so ∠O = 90° too
• with OQ = OR it is a **square** of side 4 cm.
OP is its diagonal:
$OP = 4\\sqrt2$ cm
(The chord QR is the other diagonal, also $4\\sqrt2$ cm.)
Therefore, the answer is **(b)** $4\\sqrt2$ cm.`,"CBSE 2026 (also 2024)"),e("PQ is a chord of a circle with centre O, and the tangent PR at P makes an angle of 50° with PQ. Then ∠POQ is",["50°","40°","100°","130°"],"100°",`∠OPR = 90° (radius ⊥ tangent), so:
$\\angle OPQ = 90° - 50° = 40°$
OP = OQ, so ∠OQP = 40° and:
$\\angle POQ = 180° - 80° = 100°$
(The angle at the centre is twice the angle between the tangent and the chord.)
Therefore, the answer is **(c)** 100°.`,"CBSE 2024 (also 2023, 2026)"),e("AB is a diameter of a circle with centre O and PA is the tangent at A. If ∠POB = 115°, then ∠APO is",["25°","65°","90°","35°"],"25°",`$\\angle AOP = 180° - 115° = 65°$ (linear pair on the diameter AB)
In △OAP, ∠OAP = 90° (radius ⊥ tangent), so:
$\\angle APO = 180° - 90° - 65° = 25°$
(Equivalently, the exterior angle ∠POB = 90° + ∠APO.)
Therefore, the answer is **(a)** 25°.`,"CBSE 2025 (also 2024, 2023)"),e("The maximum number of common tangents that can be drawn to two circles intersecting at two distinct points is",["4","3","2","1"],"2",`A common tangent cannot pass between two circles that cross each other, so only the two "outer" tangents are possible.
(Circles apart: 4; touching externally: 3; intersecting: 2; touching internally: 1.)
Therefore, the answer is **(c)** 2.`,"CBSE 2024"),e("Two circles touch each other externally at A. QR is a common tangent touching them at Q and R, and the common tangent at A meets QR at P. If AP = 4.2 cm, then QR is",["4.2 cm","2.1 cm","8.4 cm","6.3 cm"],"8.4 cm",`Tangents from P:
• to the first circle: PQ = PA
• to the second circle: PR = PA
So QR = PQ + PR = 2 × 4.2 = 8.4 cm.
Therefore, the answer is **(c)** 8.4 cm.`,"CBSE 2024"),e("Two concentric circles have centre O; the smaller has radius 3 cm. A line touches the smaller circle at Q and cuts the larger circle at A and B, with AB = 8 cm. P is a point on this line beyond A such that AP = OA. Then PQ is",["8 cm","10 cm","9 cm","12 cm"],"9 cm",`OQ ⊥ AB (radius ⊥ tangent), and the perpendicular from the centre bisects the chord AB, so AQ = 4 cm.
$OA = \\sqrt{3^2 + 4^2} = 5$ cm
So AP = 5 cm and:
$PQ = PA + AQ = 5 + 4 = 9$ cm
Therefore, the answer is **(c)** 9 cm.`,"CBSE 2026"),{...t(2,"At a point A on the diameter AB of a circle of radius 10 cm, the tangent XAY is drawn. Find the length of the chord CD parallel to XY at a distance of 16 cm from A.",`OA ⊥ XY and CD ∥ XY, so AB ⊥ CD; let them meet at M.
• AM = 16 cm
• OM = 16 − 10 = 6 cm **(1)**
In right △OMC:
$CM = \\sqrt{10^2 - 6^2} = 8$ cm
The perpendicular from the centre bisects the chord, so:
$CD = 2 \\times 8 = 16$ cm **(1)**
Therefore, the length of the chord CD is 16 cm.`,{value:16}),src:"CBSE 2025"},{...t(3,"O is the centre of a circle and the line BCD touches it at C. A is a point on the circle such that the line AB passes through O, and D lies on the same side of OC as A. Prove that ∠BAC + ∠ACD = 90°.",`**Given:** BCD touches the circle at C, and AB passes through O.
**To prove:** ∠BAC + ∠ACD = 90°
**Construction:** Join OC.
**Proof:**
OA = OC (radii), so ∠OAC = ∠OCA (angles opposite equal sides).
Since O lies on AB, ∠BAC = ∠OAC = ∠OCA. **(1)**
∠OCD = 90° (radius ⊥ tangent at C) **(1)**
So ∠OCA + ∠ACD = 90°, i.e. ∠BAC + ∠ACD = 90°. Hence proved. **(1)**`),src:"CBSE 2025 (also 2023)"},{...t(3,"PC is a tangent to a circle with centre O at C. The diameter AOB, extended beyond B, meets the tangent at P. If ∠PCA = 110°, find ∠CBA and ∠BCO.",`∠ACB = 90° (angle in a semicircle), so:
$\\angle PCB = 110° - 90° = 20°$ **(1)**
∠OCP = 90° (radius ⊥ tangent), so:
$\\angle BCO = 90° - 20° = 70°$ **(1)**
OB = OC (radii), so:
$\\angle CBA = \\angle OBC = \\angle OCB = 70°$ **(1)**
Therefore, ∠CBA = 70° and ∠BCO = 70°.`),src:"CBSE 2025"},{...t(3,"AB is a diameter of a circle with centre O. The tangent at a point Q of the circle meets AB produced beyond B at P. If ∠BAQ = 30°, show that BP = BQ.",`**Given:** ∠BAQ = 30° and PQ is the tangent at Q.
**To prove:** BP = BQ
**Proof:**
∠AQB = 90° (angle in a semicircle), so ∠ABQ = 60°.
OB = OQ (radii), so ∠OQB = ∠OBQ = 60°. **(1)**
∠OQP = 90° (radius ⊥ tangent), so:
$\\angle BQP = 90° - 60° = 30°$ **(1)**
$\\angle QBP = 180° - 60° = 120°$ (linear pair)
$\\angle BPQ = 180° - 120° - 30° = 30° = \\angle BQP$
Hence BP = BQ (sides opposite equal angles). Hence proved. **(1)**`),src:"CBSE 2024"},{...t(3,"PB is a tangent at B to a circle with centre O. AB is a chord of length 24 cm at a distance of 5 cm from the centre. If the length of the tangent PB is 20 cm, find OP.",`The perpendicular OM from the centre bisects the chord:
• BM = 12 cm, OM = 5 cm
So the radius:
$OB = \\sqrt{12^2 + 5^2} = 13$ cm **(1)**
∠OBP = 90° (radius ⊥ tangent) **(1)**
In right △OBP:
$OP = \\sqrt{OB^2 + PB^2} = \\sqrt{169 + 400} = \\sqrt{569} \\approx 23.85$ cm **(1)**
Therefore, $OP = \\sqrt{569}$ cm (about 23.85 cm).`),src:"CBSE 2025"},{...t(3,"From an external point P, two tangents PA and PB are drawn to a circle with centre O. Prove that OP is the perpendicular bisector of the chord AB.",`**Given:** PA and PB are tangents from P to a circle with centre O.
**To prove:** OP is the perpendicular bisector of AB.
**Proof:**
PA = PB (tangents from an external point), so P is equidistant from A and B. **(1)**
OA = OB (radii), so O is also equidistant from A and B. **(1)**
The points equidistant from A and B lie on the perpendicular bisector of AB.
So the line OP is the perpendicular bisector of AB. Hence proved. **(1)**`,{tip:"Alternative: △OAP ≅ △OBP (RHS) gives ∠APM = ∠BPM; then △APM ≅ △BPM (SAS), where M is where OP meets AB, so AM = BM and ∠AMP = ∠BMP = 90°."}),src:"CBSE 2024"},{...t(2,"PT is a tangent at T to a circle with centre O. A line through P cuts the circle at A and B (A nearer to P), and OC ⊥ AB with C on AB. Prove that PA · PB = PC² − AC².",`**Given:** OC ⊥ AB, with A nearer to P.
**To prove:** PA · PB = PC² − AC²
**Proof:**
The perpendicular from the centre bisects the chord, so AC = CB. **(½)**
PA = PC − AC and PB = PC + CB = PC + AC **(½)**
PA · PB = (PC − AC)(PC + AC) = PC² − AC²
Hence proved. **(1)**`,{tip:"By Pythagoras this also equals $PO^2 - OA^2 = PT^2$."}),src:"CBSE 2023"},{...t(5,"PQ and PR are two tangents to a circle with centre O and radius 5 cm, and OP = 13 cm. OP cuts the circle at C, and the tangent AB at C meets PQ at A and PR at B. Find the lengths PA and AB.",`**Given:** radius = 5 cm, OP = 13 cm.
∠OQP = 90° (radius ⊥ tangent), so:
$PQ = \\sqrt{13^2 - 5^2} = 12$ cm
$PC = OP - OC = 13 - 5 = 8$ cm **(1)**
Let PA = x. Then AQ = 12 − x, and AC = AQ = 12 − x (tangents from A). **(1)**
AB ⊥ OC (tangent at C), so △ACP is right-angled at C:
$x^2 = 8^2 + (12 - x)^2$ **(1)**
$x^2 = 64 + 144 - 24x + x^2$
$24x = 208 \\Rightarrow x = \\frac{26}3$ cm
So PA = $\\frac{26}3$ cm and AC = $12 - \\frac{26}3 = \\frac{10}3$ cm. **(1)**
By symmetry about OP, BC = AC, so AB = $\\frac{20}3$ cm. **(1)**
Therefore, $PA = \\frac{26}3$ cm and $AB = \\frac{20}3$ cm.`),src:"CBSE 2026"},{...t(5,"TP and TQ are tangents from T to a circle with centre M, touching it at P and Q. The same lines touch a smaller circle with centre N at A (on TP) and B (on TQ), with B between T and Q. Given MQ = 13 cm, NB = 8 cm, BQ = 35 cm and TP = 91 cm: (i) name the quadrilateral MQBN (ii) is MN parallel to PA? Justify (iii) find TB (iv) find MN.",`**(i)**
MQ ⊥ TQ and NB ⊥ TQ (radius ⊥ tangent), so MQ ∥ NB.
MQBN is a **trapezium** (a right trapezium). **(1)**
**(ii)**
No.
• Each centre is equidistant from the two tangents, so both M and N lie on the bisector of ∠PTQ.
• So line MN passes through T, which is on line PA; MN meets PA at T and is not parallel to it. **(1)**
**(iii)**
TQ = TP = 91 cm (tangents from T), so:
TB = TQ − BQ = 91 − 35 = 56 cm **(1)**
**(iv)**
Draw NL ⊥ MQ. NBQL is a rectangle, so:
• NL = BQ = 35 cm
• ML = 13 − 8 = 5 cm **(1)**
$MN = \\sqrt{35^2 + 5^2} = \\sqrt{1250} = 25\\sqrt2$ cm **(1)**`),src:"CBSE 2026"},{...t(5,"Two circles with centres O and O′ and radii 6 cm and 8 cm intersect at P and Q such that OP and O′P are tangents to the two circles (OP touches the circle with centre O′, and O′P touches the circle with centre O). Find the length of the common chord PQ.",`O′P is a radius of the second circle and OP is tangent to it at P, so OP ⊥ O′P: ∠OPO′ = 90°. **(1)**
By Pythagoras theorem:
$OO′ = \\sqrt{6^2 + 8^2} = 10$ cm **(1)**
The line of centres is the perpendicular bisector of the common chord; let it meet PQ at M. Then PM ⊥ OO′. **(1)**
Area of △OPO′:
$\\frac12\\times6\\times8 = \\frac12\\times10\\times PM$
PM = 4.8 cm **(1)**
PQ = 2PM = 9.6 cm
Therefore, the length of the common chord PQ is 9.6 cm. **(1)**`,{value:9.6}),src:"CBSE 2023"},a("If two tangents are drawn to a circle from an external point, they subtend equal angles at the centre.","A parallelogram circumscribing a circle is a rhombus.",1,`• **Assertion:** △OAP ≅ △OBP (RHS) gives ∠AOP = ∠BOP. A is **true**.
• **Reason:** R is also **true** (sums of opposite sides are equal), but it is about a different figure, so it does not explain A.
Therefore, the answer is **(b)** Both A and R are true but R is not the correct explanation of A.`,"CBSE 2025"),a("If PA and PB are tangents from an external point P to a circle with centre O, then the quadrilateral AOBP is cyclic.","The angle between the two tangents and the angle that the chord of contact subtends at the centre add up to 180°.",0,`By R, ∠APB + ∠AOB = 180°.
• A pair of opposite angles of AOBP is supplementary, so AOBP is cyclic (A). A is **true**.
• R is **true**, and R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`,"CBSE 2023"),e("PQ is tangent at Q to a circle with centre O. If OQ = $a$, OP = $a + 2$ and PQ = $2b$, then the relation between $a$ and $b$ is",["$a^2 + (a + 2)^2 = (2b)^2$","$b^2 = a + 4$","$2a^2 + 1 = b^2$","$b^2 = a + 1$"],"$b^2 = a + 1$",`Since OQ ⊥ PQ (radius ⊥ tangent), right △OQP gives:
$OP^2 = OQ^2 + PQ^2$
$(a + 2)^2 = a^2 + (2b)^2$
$a^2 + 4a + 4 = a^2 + 4b^2$
$4b^2 = 4a + 4$
$b^2 = a + 1$
Therefore, the answer is **(d)** $b^2 = a + 1$.`,"CBSE 2026"),e("If the length of a chord of a circle is equal to its radius, then the angle subtended by the chord at the centre is",["60°","30°","120°","90°"],"60°",`Let AB be a chord of a circle with centre O and radius $r$, so $OA = OB = AB = r$.
Thus △OAB is equilateral, and each angle is 60°, so ∠AOB = 60°.
Therefore, the answer is **(a)** 60°.`,"CBSE 2025"),e("A chord of a circle of radius 10 cm subtends a right angle at its centre. The length of the chord (in cm) is",["$5\\sqrt2$","$10\\sqrt2$","$\\frac5{\\sqrt2}$","5"],"$10\\sqrt2$",`Let chord AB subtend ∠AOB = 90° at centre O, with $OA = OB = 10$ cm.
By Pythagoras theorem in △OAB:
$AB = \\sqrt{10^2 + 10^2} = \\sqrt{200} = 10\\sqrt2$ cm
Therefore, the answer is **(b)** $10\\sqrt2$.`,"CBSE 2024"),e("AB and AC are tangents from an external point A to a circle, and BC is the chord of contact. If ∠ABC = 42°, then the measure of ∠BAC is",["96°","42°","106°","86°"],"96°",`Tangents from an external point are equal, so AB = AC.
In △ABC, ∠ACB = ∠ABC = 42°, hence:
$\\angle BAC = 180° - 42° - 42° = 96°$
Therefore, the answer is **(a)** 96°.`,"CBSE 2024"),{...t(2,"PQ is a chord of a circle with centre O, and PT is a tangent at P. If ∠QPT = 55° and R is a point on the minor arc PQ, find ∠PRQ.",`Since OP ⊥ PT (radius ⊥ tangent), ∠OPT = 90°, so:
$\\angle OPQ = 90° - 55° = 35°$ **(½)**
In △OPQ, OP = OQ (radii), so ∠OQP = 35° and:
$\\angle POQ = 180° - 70° = 110°$ **(½)**
The reflex angle subtended at the centre by major arc PQ:
$360° - 110° = 250°$ **(½)**
The angle subtended on the minor arc is half the reflex central angle:
$\\angle PRQ = \\frac12 \\times 250° = 125°$ **(½)**
Therefore, ∠PRQ = 125°.`,{value:125}),src:"CBSE 2024 (also 2023)"},e("PQ is tangent at P to a circle with centre O, SOP is a diameter, and chord SRT meets the tangent produced at T. If ∠POR = 65°, then m∠PTR is",["65°","58.5°","57.5°","45°"],"57.5°",`The inscribed angle:
$\\angle PSR = \\frac12\\angle POR = \\frac12(65°) = 32.5°$
Since radius OP ⊥ PT, right △SPT has ∠SPT = 90°, so:
$\\angle PTR = 90° - 32.5° = 57.5°$
Therefore, the answer is **(c)** 57.5°.`,"CBSE 2026"),e("PQ extended to T is tangent at Q to a circle with centre O, and POS is a straight line passing through O with S on the circle. If ∠SQT = 55°, then m∠QPS is",["55°","20°","35°","70°"],"20°",`Radius OQ ⊥ PT gives ∠OQT = 90°, so:
$\\angle OQS = 90° - 55° = 35°$
Since OQ = OS (radii) and P–O–S is a straight line:
• ∠QSP = ∠OSQ = 35°
• ∠PQS = 90° + 35° = 125°
$\\angle QPS = 180° - 125° - 35° = 20°$
Therefore, the answer is **(b)** 20°.`,"CBSE 2026"),e("RS is the tangent at point L to a circle with diameter MN (with R on the same side of OL as M). If ∠NML = 30°, then ∠RLM is",["30°","60°","90°","120°"],"60°",`Since OM = OL (radii), ∠OLM = ∠OML = 30°.
Radius OL ⊥ RS gives ∠OLR = 90°, so:
$\\angle RLM = 90° - 30° = 60°$
Therefore, the answer is **(b)** 60°.`,"CBSE 2025"),{...t(2,"AB and CD are tangents to a circle at A and C respectively, such that rays BA and DC extended beyond A and C intersect at P. Is ∠BAC = ∠DCA? Justify your answer.",`Yes, ∠BAC = ∠DCA. **(½)**
Tangents PA and PC from the external point P are equal (PA = PC), so in △PAC:
∠PAC = ∠PCA (angles opposite equal sides) **(1)**
Since P–A–B and P–C–D are straight lines:
∠BAC = 180° − ∠PAC = 180° − ∠PCA = ∠DCA **(½)**`),src:"CBSE 2024"},{...t(2,"A circle centred at origin O has radius 7 cm, with A on the negative y-axis and B on the positive x-axis so that ∠AOB = 90°. If OC is the median of △OAB, find the length of median OC.",`In right △OAB, OA = OB = 7 cm and ∠AOB = 90°.
By Pythagoras theorem, the hypotenuse:
$AB = \\sqrt{7^2 + 7^2} = 7\\sqrt2$ cm **(1)**
The median to the hypotenuse of a right triangle is half the hypotenuse:
$OC = \\frac{AB}2 = \\frac{7\\sqrt2}2$ cm (or $\\frac{7}{\\sqrt2}$ cm) **(1)**`),src:"CBSE 2024"},{...t(2,"O is the centre of a circle, C is a point on the minor arc AB, and ∠AOB = 145°. Find the value of ∠ACB.",`The reflex angle subtended at centre O by major arc AB:
$360° - 145° = 215°$ **(1)**
The angle subtended by an arc at the centre is double the angle subtended at the circle:
$\\angle ACB = \\frac12 \\times 215° = 107.5°$ **(1)**
Therefore, ∠ACB = 107.5°.`,{value:107.5}),src:"CBSE 2024"},{...t(2,"△ABC circumscribes a circle touching AB at R, BC at P and AC at Q. If AR = 4 cm, BR = 3 cm and AC = 11 cm, find BC.",`Tangents from an external point are equal:
• AQ = AR = 4 cm
• BP = BR = 3 cm **(1)**
CQ = AC − AQ = 11 − 4 = 7 cm, so CP = CQ = 7 cm.
BC = BP + CP = 3 + 7 = 10 cm
Therefore, BC = 10 cm. **(1)**`,{value:10}),src:"CBSE 2024"},e("Quadrilateral PQRS circumscribes a circle touching PQ at A, QR at B, RS at C and SP at D. Then PA + CS is equal to",["QR","PR","PS","PQ"],"PS",`Tangents from an external point are equal, so PA = PD and CS = SD.
Adding gives PA + CS = PD + SD = PS.
Therefore, the answer is **(c)** PS.`,"CBSE 2023"),e("PQ is a tangent at Q to a circle with centre O. If ∠OPQ = $x$ and ∠POQ = $y$, then $x + y$ is",["45°","90°","60°","180°"],"90°",`Since OQ ⊥ PQ (radius ⊥ tangent), ∠OQP = 90°.
By angle sum in △OPQ:
$x + y + 90° = 180°$
$x + y = 90°$
Therefore, the answer is **(b)** 90°.`,"CBSE 2023"),e("AB and AC are tangents to a circle with centre O at B and C respectively, and AOD is a straight line through O with D on the circle. If ∠COD = 120°, then ∠BAO is equal to",["30°","60°","45°","90°"],"30°",`On straight line AOD:
$\\angle AOC = 180° - 120° = 60°$
Since OC ⊥ AC, ∠OCA = 90°, so ∠CAO = 30°.
By symmetry (△OBA ≅ △OCA), ∠BAO = ∠CAO = 30°.
Therefore, the answer is **(a)** 30°.`,"CBSE 2023"),e("PQ is a tangent at Q to a circle with centre O and radius 5 cm. If P lies on the tangent such that ∠QPO = 30°, then the length of tangent PQ is",["$5\\sqrt3$ cm","10 cm","5 cm","$\\frac5{\\sqrt3}$ cm"],"$5\\sqrt3$ cm",`Radius OQ ⊥ PQ gives ∠OQP = 90°.
In right △OQP:
$\\tan30° = \\frac{OQ}{PQ}$
$\\frac1{\\sqrt3} = \\frac5{PQ} \\Rightarrow PQ = 5\\sqrt3$ cm
Therefore, the answer is **(a)** $5\\sqrt3$ cm.`,"CBSE 2023")],revision:["Tangent: exactly one common point; infinitely many tangents; 2 parallel to a direction.","Tangents from a point: inside 0, on 1, outside 2.","Theorem 10.1: tangent ⟂ radius (shortest distance argument).","Theorem 10.2: tangents from an external point are equal (RHS).","Tangent length $\\sqrt{d^2 - r^2}$; ∠between tangents + ∠at centre = 180°; OP bisects both angles.","Circumscribed quadrilateral: AB + CD = AD + BC; circumscribed parallelogram is a rhombus.","Triangle around a circle: tangent length = s − opposite side."],mistakes:['Using Theorem 10.1 without writing "radius ⟂ tangent at the point of contact".',"In RHS proofs, not naming the right angles, the hypotenuse and the side.","Confusing the angle between the tangents with the angle at the centre."]};export{s as default};
