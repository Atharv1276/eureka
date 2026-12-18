import{e as n,a as e,m as t,x as s,c as r,b as i,d as a}from"./q-D2xeCbrJ.js";const h={overview:"Coordinate geometry turns geometry into algebra: every point in a plane is a pair of numbers (x, y). With just two formulas, the distance formula and the section formula, you can find lengths, check whether a figure is a square or a parallelogram, test collinearity, and find the point that divides a segment in a given ratio (including midpoints and trisection points).",weightage:'Unit III "Coordinate Geometry": 6 marks. Usually an MCQ, a 2-mark and a 3-mark question (often "show the quadrilateral is a …" or a section-formula ratio).',mustKnow:["Cartesian plane: axes, origin, quadrants, abscissa and ordinate; points on axes.","Distance formula and its derivation from Pythagoras; distance from the origin.","Using distances: isosceles/equilateral/right triangles, square, rhombus, rectangle, parallelogram, collinearity.","Point equidistant from two points; relation between x and y.","Section formula (internal division) and its derivation; midpoint formula.","Finding the ratio in which a point (or an axis) divides a segment; trisection and quadrisection points.","Using midpoints of diagonals for parallelograms; finding a missing vertex."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** only the distance formula and the section formula for internal division (with the midpoint as the 1 : 1 case) are examined. The area of a triangle from its vertices (and testing collinearity by area) is not in the syllabus, so it is left out; collinearity is tested with distances instead."},{k:"h",t:"1. Recap: the Cartesian plane"},{k:"p",t:"The x-axis and y-axis meet at the origin O(0, 0) and divide the plane into four quadrants: I (+, +), II (−, +), III (−, −), IV (+, −). For P(x, y), x is the abscissa (distance from the y-axis) and y the ordinate (distance from the x-axis). A point on the x-axis has the form (x, 0); on the y-axis, (0, y)."},{k:"h",t:"2. Distance formula"},{k:"derive",title:"Derivation",steps:["Let $P(x_1, y_1)$ and $Q(x_2, y_2)$ be two points. Draw PR parallel to the x-axis and QR parallel to the y-axis, meeting at $R(x_2, y_1)$.","Then $PR = |x_2 - x_1|$ and $QR = |y_2 - y_1|$, and ∠PRQ = 90°.","By Pythagoras, $PQ^2 = PR^2 + QR^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2$.","Since distance is non-negative, $PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$."]},{k:"formulas",rows:[["PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}","distance between two points"],["OP = \\sqrt{x^2 + y^2}","distance of P(x, y) from the origin"]]},{k:"tip",t:"The order of subtraction does not matter, because the differences are squared: $(x_2 - x_1)^2 = (x_1 - x_2)^2$."},{k:"h",t:"3. Using distances to identify figures"},{k:"table",head:["To show …","Check"],rows:[["three points are collinear","the sum of the two smaller distances equals the largest (AB + BC = AC)"],["an isosceles triangle","two sides equal"],["an equilateral triangle","all three sides equal"],["a right triangle","the sum of squares of two sides equals the square of the third (converse of Pythagoras)"],["a square","all four sides equal AND both diagonals equal"],["a rhombus (not a square)","all four sides equal, diagonals unequal"],["a rectangle","opposite sides equal AND diagonals equal"],["a parallelogram","opposite sides equal (or diagonals bisect each other: same midpoint)"]]},{k:"trap",t:"Four equal sides do not make a square: a rhombus also has four equal sides. Always check the diagonals too. And before naming a quadrilateral, make sure no three of the points are collinear."},{k:"h",t:"4. Section formula"},{k:"derive",title:"Derivation (internal division in the ratio m₁ : m₂)",steps:["Let $P(x, y)$ divide the segment joining $A(x_1, y_1)$ and $B(x_2, y_2)$ internally so that $\\frac{PA}{PB} = \\frac{m_1}{m_2}$.","Draw AR, PS, BT perpendicular to the x-axis, and AQ, PC parallel to the x-axis. Then △PAQ ~ △BPC (AA), so $\\frac{PA}{BP} = \\frac{AQ}{PC} = \\frac{PQ}{BC}$.","Here AQ $= x - x_1$, PC $= x_2 - x$, PQ $= y - y_1$, BC $= y_2 - y$. So $\\frac{m_1}{m_2} = \\frac{x - x_1}{x_2 - x}$, giving $x = \\dfrac{m_1x_2 + m_2x_1}{m_1 + m_2}$.","Similarly $y = \\dfrac{m_1y_2 + m_2y_1}{m_1 + m_2}$."]},{k:"fig",fig:"section-formula",caption:"P divides AB internally in the ratio m₁ : m₂, measured from A."},{k:"formulas",rows:[["P = \\left(\\dfrac{m_1x_2 + m_2x_1}{m_1 + m_2}, \\dfrac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)","section formula (internal)"],["M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)","midpoint (ratio 1 : 1)"],["\\left(\\dfrac{kx_2 + x_1}{k + 1}, \\dfrac{ky_2 + y_1}{k + 1}\\right)","ratio written as k : 1"]]},{k:"tip",t:"Cross multiply: $m_1$ goes with the FAR point B and $m_2$ with A. To find an unknown ratio, take it as k : 1, write one coordinate, solve for k, then check with the other coordinate."},{k:"list",items:["**Trisection points** of AB: divide in 1 : 2 and 2 : 1.","**Four equal parts:** 1 : 3, 1 : 1 (midpoint), 3 : 1.","**Point on the x-axis:** its y-coordinate is 0; **on the y-axis:** x-coordinate 0.","**Parallelogram ABCD:** the diagonals bisect each other, so midpoint of AC = midpoint of BD. Use it to find a missing vertex.","**Diameter AB with centre O:** O is the midpoint, so $A = (2x_O - x_B, 2y_O - y_B)$."]},{k:"hook",t:'Section formula: "cross-multiply and divide by the sum": the ratio number next to a point multiplies the OTHER point.'},{k:"h",t:"Board question types and the trick for each"},{k:"table",head:["Asked","Trick"],rows:[["Ratio in which the x-axis divides AB","The point is (x, 0): set the y-coordinate of the section point to 0; take the ratio k : 1"],["Ratio in which the y-axis divides AB","Set the x-coordinate to 0"],["Points of trisection","Ratios 1 : 2 and 2 : 1"],["Fourth vertex of a parallelogram","Diagonals bisect each other: the midpoint of AC = the midpoint of BD"],["Point equidistant from two points","PA = PB; square both sides to remove the roots"],["Collinearity / type of triangle or quadrilateral","Distance formula: AB + BC = AC for collinear points; compare sides and diagonals"]]},{k:"derive",title:"Worked: ratio cut by the y-axis",steps:["Find the ratio in which the y-axis divides the join of (5, −6) and (−1, −4), and the point of division.","Let the ratio be k : 1. x-coordinate $= \\frac{k(-1) + 5}{k + 1} = 0 \\Rightarrow k = 5$: ratio **5 : 1**.","y-coordinate $= \\frac{5(-4) + 1(-6)}{6} = -\\frac{26}6 = -\\frac{13}3$; point $\\left(0, -\\frac{13}3\\right)$."]},{k:"derive",title:"Worked: points of trisection",steps:["Find the points of trisection of A(2, −2) and B(−7, 4).","P (1 : 2): $\\left(\\frac{1(-7) + 2(2)}3, \\frac{1(4) + 2(-2)}3\\right) = (-1, 0)$.","Q (2 : 1): $\\left(\\frac{2(-7) + 1(2)}3, \\frac{2(4) + 1(-2)}3\\right) = (-4, 2)$."]},{k:"derive",title:"Worked: equidistant point on the x-axis",steps:["Find the point on the x-axis equidistant from (2, −5) and (−2, 9).","Let it be (x, 0): $(x - 2)^2 + 25 = (x + 2)^2 + 81$.","$-4x + 29 = 4x + 85 \\Rightarrow x = -7$: the point is **(−7, 0)**."]},{k:"tip",t:"Marking pattern: correct formula with the right values in the right places 1, simplification 1, final point or ratio 1. Write the section formula in symbols first; a wrong substitution after a correct formula still earns the formula mark."},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**2 marks:** Find the ratio in which the segment joining A(1, −5) and B(−4, 5) is divided by the x-axis. Also find the point of division.","is divided by the x-axis. Also find the point of division"],["**2 marks:** Find the coordinates of the points of trisection of the segment joining (4, −1) and (−2, −3).","trisection of the segment joining (4, −1) and (−2, −3)"],["**2 marks:** Find the point on the x-axis which is equidistant from (2, −5) and (−2, 9).","Find the point on the x-axis which is equidistant"],["**2 marks:** If A(6, 1), B(8, 2), C(9, 4) and D(p, 3) are the vertices of a parallelogram taken in order, find p.","and D(p, 3) are the vertices of a parallelogram"],["**3 marks:** Show that (1, 7), (4, 2), (−1, −1) and (−4, 4) are the vertices of a square.","Show that (1, 7), (4, 2), (−1, −1) and (−4, 4)"],["**2 marks:** Check whether (5, −2), (6, 4) and (7, −2) are the vertices of an isosceles triangle.","Check whether (5, −2), (6, 4) and (7, −2)"],["**2 marks:** Find the values of y for which the distance between P(2, −3) and Q(10, y) is 10 units.","the distance between P(2, −3) and Q(10, y)"],["**2 marks:** Find the coordinates of A, where AB is a diameter of a circle with centre (2, −3) and B is (1, 4).","AB is a diameter of a circle with centre (2, −3)"],["**4 marks:** Case study: in a school garden a rose sapling is at R(2, 3), a mango sapling at M(6, 6) and the gate at G(2, 6). Find RM, the midpoint of RM, and show that R, M and G form a right triangle.","In a school garden, a sapling of a rose"],["**3 marks:** Find the ratio in which the y-axis divides the segment joining (5, −6) and (−1, −4). Also find the point of intersection.","y-axis divides the segment joining (5, −6)"],["**2 marks:** Find the length of a median BE of △ABC with vertices A(3, 0), B(6, 4), C(−1, 3).","Find the length of its median BE"],["**3 marks:** Prove point P dividing AB in 3 : 2 lies on a line and find PA, PB.","Prove that the point P dividing the line segment"]]}],questions:[n("Example",2,"Do the points (3, 2), (−2, −3) and (2, 3) form a triangle? If so, what kind?",`Let P(3, 2), Q(−2, −3) and R(2, 3).
Using the distance formula:
$PQ = \\sqrt{25 + 25} = \\sqrt{50}$
$QR = \\sqrt{16 + 36} = \\sqrt{52}$
$PR = \\sqrt{1 + 1} = \\sqrt2$
No sum of two equals the third, so they form a triangle. **(1)**
Checking Pythagoras theorem:
$PQ^2 + PR^2 = 50 + 2 = 52 = QR^2$
Therefore, it is a right triangle (right angle at P). **(1)**`),n("Example",3,"Show that (1, 7), (4, 2), (−1, −1) and (−4, 4) are the vertices of a square.",`Let A(1, 7), B(4, 2), C(−1, −1) and D(−4, 4).
**Sides,** using the distance formula:
$AB = \\sqrt{9 + 25} = \\sqrt{34}$
$BC = \\sqrt{25 + 9} = \\sqrt{34}$
$CD = \\sqrt{9 + 25} = \\sqrt{34}$
$DA = \\sqrt{25 + 9} = \\sqrt{34}$ **(1½)**
**Diagonals:**
$AC = \\sqrt{4 + 64} = \\sqrt{68}$
$BD = \\sqrt{64 + 4} = \\sqrt{68}$ **(1)**
All sides are equal and the diagonals are equal.
Therefore, ABCD is a square. **(½)**`),n("Example",2,"Find the coordinates of the point which divides the join of (4, −3) and (8, 5) in the ratio 3 : 1 internally.",`Using the section formula with ratio 3 : 1:
$x = \\frac{3\\cdot8 + 1\\cdot4}4 = 7$
$y = \\frac{3\\cdot5 + 1\\cdot(-3)}4 = 3$
Therefore, the required point is (7, 3).`),n("Example",2,"In what ratio does (−4, 6) divide the segment joining A(−6, 10) and B(3, −8)?",`Let (−4, 6) divide AB in the ratio $k : 1$.
By the section formula:
$\\left(\\frac{3k - 6}{k + 1}, \\frac{-8k + 10}{k + 1}\\right) = (-4, 6)$ **(1)**
Equating x-coordinates:
$3k - 6 = -4k - 4$
$7k = 2 \\Rightarrow k = \\frac27$
Check y:
$\\frac{-8\\left(\\frac27\\right) + 10}{\\frac27 + 1} = \\frac{-16 + 70}{9} = 6$ ✓
Hence, the required ratio is **2 : 7**. **(1)**`),n("Example",3,"Find the coordinates of the points of trisection of the segment joining A(2, −2) and B(−7, 4).",`Let P and Q be the points of trisection, with P nearer to A.
**P divides AB in 1 : 2:**
$P = \\left(\\frac{-7 + 4}3, \\frac{4 - 4}3\\right) = (-1, 0)$ **(1½)**
**Q divides AB in 2 : 1:**
$Q = \\left(\\frac{-14 + 2}3, \\frac{8 - 2}3\\right) = (-4, 2)$ **(1½)**
Therefore, the points of trisection are (−1, 0) and (−4, 2).`),n("Example",3,"Find the ratio in which the y-axis divides the segment joining (5, −6) and (−1, −4). Also find the point of intersection.",`Let the y-axis divide the segment in the ratio k : 1.
On the y-axis the x-coordinate is 0:
$\\frac{-k + 5}{k + 1} = 0 \\Rightarrow k = 5$
So the ratio is 5 : 1. **(1½)**
y-coordinate of the point:
$y = \\frac{5(-4) + (-6)}6 = -\\frac{13}3$
Therefore, the point of intersection is $\\left(0, -\\frac{13}3\\right)$. **(1½)**`),n("Example",2,"If A(6, 1), B(8, 2), C(9, 4) and D(p, 3) are the vertices of a parallelogram taken in order, find p.",`The diagonals of a parallelogram bisect each other, so:
$\\text{midpoint of AC} = \\left(\\frac{15}2, \\frac52\\right) = \\text{midpoint of BD} = \\left(\\frac{8 + p}2, \\frac52\\right)$
Equating x-coordinates:
$\\frac{8 + p}2 = \\frac{15}2 \\Rightarrow p = 7$
Therefore, p = 7.`,{value:7}),e("7.1 Q1 (i)",1,"Find the distance between (2, 3) and (4, 1).",`Using the distance formula:
$d = \\sqrt{4 + 4} = 2\\sqrt2$
Therefore, the distance is $2\\sqrt2$ units.`),e("7.1 Q1 (ii)",1,"Find the distance between (−5, 7) and (−1, 3).",`Using the distance formula:
$d = \\sqrt{16 + 16} = 4\\sqrt2$
Therefore, the distance is $4\\sqrt2$ units.`),e("7.1 Q1 (iii)",1,"Find the distance between (a, b) and (−a, −b).",`Using the distance formula:
$d = \\sqrt{4a^2 + 4b^2} = 2\\sqrt{a^2 + b^2}$
Therefore, the distance is $2\\sqrt{a^2 + b^2}$.`),e("7.1 Q2",2,"Find the distance between (0, 0) and (36, 15). Can you now find the distance between the two towns A and B (located at these points, in km)?",`Using the distance formula $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$:
$\\text{distance} = \\sqrt{(36 - 0)^2 + (15 - 0)^2}$
$= \\sqrt{1296 + 225} = \\sqrt{1521} = 39$ units **(1)**
Yes, the distance between the two towns A and B is **39 km**. **(1)**`,{value:39}),e("7.1 Q3",2,"Determine whether the points (1, 5), (2, 3) and (−2, −11) are collinear.",`Let A(1, 5), B(2, 3) and C(−2, −11).
Using the distance formula:
$AB = \\sqrt5 \\approx 2.24$
$BC = \\sqrt{16 + 196} = \\sqrt{212} \\approx 14.56$
$AC = \\sqrt{9 + 256} = \\sqrt{265} \\approx 16.28$ **(1)**
AB + BC ≈ 16.80 ≠ AC, and no other sum works.
Therefore, the points are **not collinear**. **(1)**`),e("7.1 Q4",2,"Check whether (5, −2), (6, 4) and (7, −2) are the vertices of an isosceles triangle.",`Let A(5, −2), B(6, 4) and C(7, −2).
Using the distance formula:
$AB = \\sqrt{(6 - 5)^2 + (4 + 2)^2} = \\sqrt{1 + 36} = \\sqrt{37}$ units
$BC = \\sqrt{(7 - 6)^2 + (-2 - 4)^2} = \\sqrt{1 + 36} = \\sqrt{37}$ units
$AC = \\sqrt{(7 - 5)^2 + (-2 + 2)^2} = 2$ units **(1)**
Since $AB = BC$ (and $AB + BC > AC$), the points form an **isosceles triangle**. **(1)**`),e("7.1 Q5",3,"In a classroom, 4 friends are seated at A(3, 4), B(6, 7), C(9, 4) and D(6, 1). Champa says ABCD is a square; Chameli disagrees. Who is correct?",`**Sides,** using the distance formula:
$AB = \\sqrt{9 + 9} = 3\\sqrt2$
$BC = 3\\sqrt2$, $CD = 3\\sqrt2$, $DA = 3\\sqrt2$ **(1½)**
**Diagonals:**
$AC = 6$, $BD = 6$ **(1)**
All sides and both diagonals are equal, so ABCD is a square.
Therefore, **Champa** is correct. **(½)**`),e("7.1 Q6 (i)",3,"Name the quadrilateral formed (if any) by (−1, −2), (1, 0), (−1, 2), (−3, 0), giving reasons.",`**Sides,** using the distance formula:
$\\text{Each side} = \\sqrt{4 + 4} = 2\\sqrt2$ **(1½)**
**Diagonals:**
$AC = 4$, $BD = 4$ **(1)**
Equal sides and equal diagonals.
Therefore, the quadrilateral is a **square**. **(½)**`),e("7.1 Q6 (ii)",3,"Name the quadrilateral formed (if any) by (−3, 5), (3, 1), (0, 3), (−1, −4), giving reasons.",`Using the distance formula:
• A(−3, 5) to C(0, 3): $\\sqrt{13}$
• C to B(3, 1): $\\sqrt{13}$
• A to B: $\\sqrt{52} = 2\\sqrt{13}$ **(2)**
AC + CB = AB, so A, C, B are collinear.
Hence, **no quadrilateral** is formed. **(1)**`),e("7.1 Q6 (iii)",3,"Name the quadrilateral formed (if any) by (4, 5), (7, 6), (4, 3), (1, 2), giving reasons.",`**Sides,** using the distance formula:
$AB = \\sqrt{10}$
$BC = \\sqrt{9 + 9} = \\sqrt{18}$
$CD = \\sqrt{10}$
$DA = \\sqrt{18}$ **(1½)**
**Diagonals:**
$AC = 2$, $BD = \\sqrt{36 + 16} = \\sqrt{52}$: unequal. **(1)**
Opposite sides are equal and the diagonals are unequal.
Therefore, the quadrilateral is a **parallelogram**. **(½)**`),e("7.1 Q7",2,"Find the point on the x-axis which is equidistant from (2, −5) and (−2, 9).",`Let the point on the x-axis be P(x, 0).
Equating the squares of the distances:
$(x - 2)^2 + 25 = (x + 2)^2 + 81$
$-8x = 56$
$x = -7$
Therefore, the required point is (−7, 0).`),e("7.1 Q8",2,"Find the values of y for which the distance between P(2, −3) and Q(10, y) is 10 units.",`Using the distance formula, $PQ^2 = 100$:
$64 + (y + 3)^2 = 100$
$(y + 3)^2 = 36$
Therefore, $y = 3$ or $y = -9$.`),e("7.1 Q9",3,"If Q(0, 1) is equidistant from P(5, −3) and R(x, 6), find x. Also find QR and PR.",`Since Q is equidistant from P and R, QP² = QR²:
$25 + 16 = x^2 + 25$
$x = \\pm4$ **(1)**
**Finding QR:**
$QR = \\sqrt{16 + 25} = \\sqrt{41}$ **(1)**
**Finding PR:**
• x = 4: $PR = \\sqrt{1 + 81} = \\sqrt{82}$
• x = −4: $PR = \\sqrt{81 + 81} = 9\\sqrt2$ **(1)**`),e("7.1 Q10",2,"Find a relation between x and y such that the point (x, y) is equidistant from (3, 6) and (−3, 4).",`Let P(x, y) be equidistant from A(3, 6) and B(−3, 4).
Then $PA = PB \\Rightarrow PA^2 = PB^2$:
$(x - 3)^2 + (y - 6)^2 = (x + 3)^2 + (y - 4)^2$ **(1)**
$x^2 - 6x + 9 + y^2 - 12y + 36 = x^2 + 6x + 9 + y^2 - 8y + 16$
$-12x - 4y + 20 = 0$
$3x + y - 5 = 0$
Therefore, the required relation is $3x + y - 5 = 0$. **(1)**`),e("7.2 Q1",2,"Find the coordinates of the point which divides the join of (−1, 7) and (4, −3) in the ratio 2 : 3.",`Using the section formula with $m_1 : m_2 = 2 : 3$:
$P(x, y) = \\left(\\frac{m_1x_2 + m_2x_1}{m_1 + m_2}, \\frac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)$ **(1)**
$x = \\frac{2(4) + 3(-1)}{2 + 3} = \\frac55 = 1$
$y = \\frac{2(-3) + 3(7)}{2 + 3} = \\frac{15}5 = 3$
Hence, the required point is **(1, 3)**. **(1)**`),e("7.2 Q2",2,"Find the coordinates of the points of trisection of the segment joining (4, −1) and (−2, −3).",`Using the section formula:
**Ratio 1 : 2:**
$\\left(\\frac{-2 + 8}3, \\frac{-3 - 2}3\\right) = \\left(2, -\\frac53\\right)$
**Ratio 2 : 1:**
$\\left(\\frac{-4 + 4}3, \\frac{-6 - 1}3\\right) = \\left(0, -\\frac73\\right)$
Therefore, the points of trisection are $\\left(2, -\\frac53\\right)$ and $\\left(0, -\\frac73\\right)$.`),e("7.2 Q3",3,"For sports day, lines are drawn 1 m apart along AD of a 100 m long rectangular ground; flower pots are placed at 1 m intervals on AD. Niharika runs $\\frac14$ of AD on the 2nd line and posts a green flag. Preet runs $\\frac15$ of AD on the 8th line and posts a red flag. What is the distance between the flags? If Rashmi posts a blue flag exactly halfway between them, where should it be?",`Take x = line number and y = distance along AD.
• Green flag at (2, 25)
• Red flag at (8, 20) **(1)**
Using the distance formula:
$\\text{Distance} = \\sqrt{36 + 25} = \\sqrt{61}$ m **(1)**
Using the midpoint formula, the blue flag is at (5, 22.5).
Therefore, the blue flag should be on the 5th line, 22.5 m along. **(1)**`),e("7.2 Q4",2,"Find the ratio in which the segment joining (−3, 10) and (6, −8) is divided by (−1, 6).",`Let the ratio be k : 1. Using the section formula for the x-coordinate:
$\\frac{6k - 3}{k + 1} = -1$
$7k = 2 \\Rightarrow k = \\frac27$
Therefore, the ratio is **2 : 7**.`),e("7.2 Q5",2,"Find the ratio in which the segment joining A(1, −5) and B(−4, 5) is divided by the x-axis. Also find the point of division.",`Let the ratio be k : 1. On the x-axis, the y-coordinate is 0:
$\\frac{5k - 5}{k + 1} = 0 \\Rightarrow k = 1$
So the ratio is 1 : 1. **(1)**
Point of division:
$\\left(\\frac{-4 + 1}2, 0\\right) = \\left(-\\frac32, 0\\right)$ **(1)**`),e("7.2 Q6",3,"If (1, 2), (4, y), (x, 6) and (3, 5) are the vertices of a parallelogram taken in order, find x and y.",`The diagonals of a parallelogram bisect each other, so midpoint of AC = midpoint of BD. **(1)**
Equating x-coordinates:
$\\frac{1 + x}2 = \\frac{4 + 3}2 \\Rightarrow x = 6$ **(1)**
Equating y-coordinates:
$\\frac{2 + 6}2 = \\frac{y + 5}2 \\Rightarrow y = 3$ **(1)**
Therefore, x = 6 and y = 3.`),e("7.2 Q7",2,"Find the coordinates of A, where AB is a diameter of a circle with centre (2, −3) and B is (1, 4).",`Let A be (x, y). The centre is the midpoint of AB:
$\\frac{x + 1}2 = 2$
$\\frac{y + 4}2 = -3$
Therefore, A = (3, −10).`),e("7.2 Q8",2,"If A(−2, −2) and B(2, −4), find P on AB such that $AP = \\frac37AB$.",`**Given:** $AP = \\frac37AB$
$PB = AB - AP = \\frac47AB$
So $AP : PB = 3 : 4$. **(1)**
By the section formula:
$P = \\left(\\frac{3(2) + 4(-2)}{3 + 4}, \\frac{3(-4) + 4(-2)}{3 + 4}\\right) = \\left(-\\frac27, -\\frac{20}7\\right)$ **(1)**
Therefore, $P = \\left(-\\frac27, -\\frac{20}7\\right)$.`),e("7.2 Q9",3,"Find the coordinates of the points which divide the segment joining A(−2, 2) and B(2, 8) into four equal parts.",`The three points divide AB in the ratios 1 : 3, 1 : 1 and 3 : 1. **(½)**
Using the section formula:
**Ratio 1 : 3:**
$\\left(\\frac{2 - 6}4, \\frac{8 + 6}4\\right) = \\left(-1, \\frac72\\right)$ **(1)**
**Ratio 1 : 1 (midpoint):**
(0, 5) **(½)**
**Ratio 3 : 1:**
$\\left(\\frac{6 - 2}4, \\frac{24 + 2}4\\right) = \\left(1, \\frac{13}2\\right)$ **(1)**`),e("7.2 Q10",3,"Find the area of a rhombus whose vertices, taken in order, are (3, 0), (4, 5), (−1, 4) and (−2, −1). [Area = ½ × product of diagonals]",`Using the distance formula:
**Diagonal AC:** (3, 0) to (−1, 4)
$AC = \\sqrt{16 + 16} = 4\\sqrt2$ **(1)**
**Diagonal BD:** (4, 5) to (−2, −1)
$BD = \\sqrt{36 + 36} = 6\\sqrt2$ **(1)**
Using Area = ½ × product of diagonals:
$\\text{Area} = \\frac12\\times4\\sqrt2\\times6\\sqrt2 = 24$ **(1)**
Therefore, the area of the rhombus is 24 sq units.`,{value:24}),t("The distance of the point P(2, 3) from the x-axis is",["2","3","1","5"],"3",`The distance of a point from the x-axis is the size of its **y-coordinate**:
$|3| = 3$
(Its distance from the y-axis would be $|x| = 2$.)
Therefore, the answer is **(b)** 3.`,"Exemplar-style"),t("The distance between A(0, 6) and B(0, −2) is",["6","8","4","2"],"8",`Both points have $x = 0$, so they lie on the y-axis. Distance = difference of y-coordinates:
$|6 - (-2)| = 8$
Therefore, the answer is **(b)** 8.`,"Exemplar-style"),t("The point which divides the join of A(2, −2) and B(−7, 4) in the ratio 2 : 1 lies in the",["I quadrant","II quadrant","III quadrant","IV quadrant"],"II quadrant",`**Section formula** (ratio $m : n = 2 : 1$):
$\\left(\\frac{mx_2 + nx_1}{m + n}, \\frac{my_2 + ny_1}{m + n}\\right)$
$= \\left(\\frac{2(-7) + 1(2)}3, \\frac{2(4) + 1(-2)}3\\right) = (-4, 2)$
x negative, y positive → **II quadrant**.
Therefore, the answer is **(b)** II quadrant.`,"Exemplar-style"),t("The points (−4, 0), (4, 0) and (0, 3) are the vertices of",["a right triangle","an isosceles triangle","an equilateral triangle","a scalene triangle"],"an isosceles triangle",`Use the distance formula on each side:
• (−4, 0) to (4, 0): 8
• (4, 0) to (0, 3): $\\sqrt{16 + 9} = 5$
• (0, 3) to (−4, 0): $\\sqrt{16 + 9} = 5$
Two equal sides → **isosceles**. (Check: $5^2 + 5^2 \\ne 8^2$, so not right-angled.)
Therefore, the answer is **(b)** an isosceles triangle.`,"Exemplar-style"),t("If P$\\left(\\frac a3, 4\\right)$ is the midpoint of the segment joining Q(−6, 5) and R(−2, 3), then a is",["−4","−12","12","−6"],"−12",`Midpoint x-coordinate:
$\\frac{-6 + (-2)}2 = -4$
$\\frac a3 = -4 \\Rightarrow a = -12$
Therefore, the answer is **(b)** −12.`,"Exemplar-style"),s(2,"Is (−1, 2) the midpoint of the segment joining A(3, 4) and B(−5, 0)? Justify.",`Using the midpoint formula:
$\\text{Midpoint} = \\left(\\frac{3 - 5}2, \\frac{4 + 0}2\\right) = (-1, 2)$
Therefore, yes, (−1, 2) is the midpoint of AB.`),s(3,"Find the point on the y-axis which is equidistant from A(6, 5) and B(−4, 3).",`A point on the y-axis is P(0, y).
PA = PB, so $PA^2 = PB^2$:
$(0 - 6)^2 + (y - 5)^2 = (0 + 4)^2 + (y - 3)^2$ **(1)**
$36 + y^2 - 10y + 25 = 16 + y^2 - 6y + 9$
$61 - 10y = 25 - 6y$ **(1)**
$4y = 36 \\Rightarrow y = 9$
Therefore, the point is (0, 9). **(1)**`),s(3,"Find the values of y if the distance between A(2, y) and B(−4, 3) is 10 units.",`Using the distance formula:
$AB^2 = (2 + 4)^2 + (y - 3)^2 = 10^2$ **(1)**
$36 + (y - 3)^2 = 100$
$(y - 3)^2 = 64$
$y - 3 = \\pm8$ **(1)**
Therefore, $y = 11$ or $y = -5$. **(1)**`),t("The distance between (2, 3) and (4, 1) is",["$2\\sqrt2$","$\\sqrt2$","$4\\sqrt2$","2"],"$2\\sqrt2$",`Using the distance formula:
$d = \\sqrt{(4 - 2)^2 + (1 - 3)^2} = \\sqrt{4 + 4} = \\sqrt8 = 2\\sqrt2$
Therefore, the answer is **(a)** $2\\sqrt2$.`),t("The midpoint of the segment joining (−1, 7) and (5, −3) is",["(2, 2)","(3, 5)","(2, 4)","(−3, 5)"],"(2, 2)",`Using the midpoint formula:
$\\text{Midpoint} = \\left(\\frac{x_1 + x_2}2, \\frac{y_1 + y_2}2\\right) = \\left(\\frac{-1 + 5}2, \\frac{7 + (-3)}2\\right) = (2, 2)$
Therefore, the answer is **(a)** (2, 2).`),t("The ratio in which the x-axis divides the segment joining (−3, −4) and (1, 2) is",["2 : 1","1 : 2","3 : 1","1 : 1"],"2 : 1",`A point on the x-axis has $y = 0$. Let the ratio be $k : 1$:
$y = \\frac{k(2) + 1(-4)}{k + 1} = 0$
$2k - 4 = 0 \\Rightarrow k = 2$
Therefore, the answer is **(a)** 2 : 1.`),t("The point on the x-axis nearest to (−4, −5) is",["(0, 0)","(−4, 0)","(−5, 0)","(−4, −5)"],"(−4, 0)",`The nearest point is the foot of the perpendicular to the x-axis.
Therefore, the answer is **(b)** (−4, 0).`),t("If the distance between (4, k) and (1, 0) is 5, then k is",["±4","4","−4","0"],"±4",`Using the distance formula:
$\\sqrt{(4 - 1)^2 + (k - 0)^2} = 5$
$9 + k^2 = 25$
$k^2 = 16 \\Rightarrow k = \\pm4$
Therefore, the answer is **(a)** ±4.`),r("The point (0, 4) lies on the y-axis.","The x-coordinate of every point on the y-axis is zero.",0,`• **Reason:** every point on the y-axis has $x = 0$. R is **true**.
• **Assertion:** (0, 4) has $x = 0$, so it lies on the y-axis. A is **true**.
• R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),r("The points A(1, 2), B(3, 4), C(5, 6) are collinear.","Three points are collinear if the sum of two of the distances equals the third.",0,`Using the distance formula:
$AB = \\sqrt{2^2 + 2^2} = 2\\sqrt2$
$BC = 2\\sqrt2$
$AC = \\sqrt{4^2 + 4^2} = 4\\sqrt2$
$AB + BC = 4\\sqrt2 = AC$
• So by R the points are collinear (A). Both are **true**.
• R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),r("The point (3, 5) divides the segment joining A(1, 3) and B(7, 9) internally in the ratio 1 : 2.","A point dividing AB internally in the ratio $m_1 : m_2$ is $\\left(\\frac{m_1x_2 + m_2x_1}{m_1 + m_2}, \\frac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)$.",0,`By R with $m_1 : m_2 = 1 : 2$:
$x = \\frac{1(7) + 2(1)}3 = 3$
$y = \\frac{1(9) + 2(3)}3 = 5$
• So A is true, and R is the formula that gives it.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),i(2,"Find the ratio in which P(4, m) divides the segment joining A(2, 3) and B(6, −3). Hence find m.",`Let the ratio be k : 1. Using the section formula for the x-coordinate:
$\\frac{6k + 2}{k + 1} = 4 \\Rightarrow k = 1$
So the ratio is 1 : 1. **(1)**
y-coordinate:
$m = \\frac{-3 + 3}2 = 0$ **(1)**
Therefore, the ratio is 1 : 1 and m = 0.`),i(2,"Find the perimeter of the triangle with vertices (0, 4), (0, 0) and (3, 0).",`Let the vertices be A(0, 4), B(0, 0) and C(3, 0).
Using the distance formula:
$AB = \\sqrt{(0 - 0)^2 + (0 - 4)^2} = 4$ units
$BC = \\sqrt{(3 - 0)^2 + (0 - 0)^2} = 3$ units
$AC = \\sqrt{(3 - 0)^2 + (0 - 4)^2} = \\sqrt{9 + 16} = 5$ units **(1)**
Perimeter of △ABC:
$AB + BC + AC = 4 + 3 + 5 = 12$
Therefore, the perimeter is 12 units. **(1)**`,{value:12}),i(3,"Show that the points (7, 10), (−2, 5) and (3, −4) are the vertices of an isosceles right triangle.",`Let A(7, 10), B(−2, 5) and C(3, −4).
Using the distance formula:
$AB = \\sqrt{81 + 25} = \\sqrt{106}$
$BC = \\sqrt{25 + 81} = \\sqrt{106}$
$AC = \\sqrt{16 + 196} = \\sqrt{212}$ **(1½)**
• AB = BC, so the triangle is isosceles.
• $AB^2 + BC^2 = 212 = AC^2$, so there is a right angle at B. **(1½)**
Therefore, the points are the vertices of an isosceles right triangle.`),i(3,"If the point P(x, y) is equidistant from A(a + b, b − a) and B(a − b, a + b), prove that bx = ay.",`**Given:** P(x, y) is equidistant from A(a + b, b − a) and B(a − b, a + b).
**To prove:** bx = ay
**Proof:**
Since PA = PB, PA² = PB²:
$(x - a - b)^2 + (y - b + a)^2 = (x - a + b)^2 + (y - a - b)^2$ **(1)**
Expanding and cancelling:
$-2x(a + b) - 2y(b - a) = -2x(a - b) - 2y(a + b)$ **(1)**
$-4bx + 4ay = 0$
$bx = ay$ **(1)**
Hence proved.`),i(5,"The vertices of a △ABC are A(4, 6), B(1, 5) and C(7, 2). A line is drawn to intersect AB and AC at D and E such that $\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac14$. Find the coordinates of D and E, and show that DE = $\\frac14$BC.",`Since $\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac14$, D and E divide AB and AC in the ratio 1 : 3.
**D divides AB in 1 : 3:**
$D = \\left(\\frac{1 + 12}4, \\frac{5 + 18}4\\right) = \\left(\\frac{13}4, \\frac{23}4\\right)$ **(1½)**
**E divides AC in 1 : 3:**
$E = \\left(\\frac{7 + 12}4, \\frac{2 + 18}4\\right) = \\left(\\frac{19}4, 5\\right)$ **(1½)**
**Showing DE = ¼ BC:**
$DE = \\sqrt{\\left(\\frac64\\right)^2 + \\left(\\frac34\\right)^2} = \\frac{\\sqrt{45}}4$
$BC = \\sqrt{36 + 9} = \\sqrt{45}$
So DE $= \\frac14$BC. **(2)**
Hence proved.`),a(`In a school garden, a sapling of a rose is planted at R(2, 3), a sapling of a mango at M(6, 6) and a gate is at G(2, 6) (units in metres).
(i) How far is the rose sapling from the mango sapling? (1)
(ii) Find the point midway between the rose and mango saplings where a tap is to be placed. (1)
(iii) Show that R, M and G form a right triangle. (2)`,`**(i)**
Using the distance formula:
$RM = \\sqrt{16 + 9} = 5$
The rose sapling is 5 m from the mango sapling.
**(ii)**
Using the midpoint formula, the tap is at (4, 4.5).
**(iii)**
• RG = 3, GM = 4, RM = 5
$3^2 + 4^2 = 5^2$
Therefore, R, M and G form a right triangle, right-angled at G.`),a(`A town planner marks a straight road through A(−2, 5) and B(4, −1). Two bus stops are to divide AB into three equal parts.
(i) Find the bus stop nearer to A. (1)
(ii) Find the bus stop nearer to B. (1)
(iii) Find the length of AB and the distance between the two stops. (2)`,`**(i)**
The stop nearer to A divides AB in 1 : 2:
$\\left(\\frac{4 - 4}3, \\frac{-1 + 10}3\\right) = (0, 3)$
**(ii)**
The stop nearer to B divides AB in 2 : 1:
$\\left(\\frac{8 - 2}3, \\frac{-2 + 5}3\\right) = (2, 1)$
**(iii)**
$AB = \\sqrt{36 + 36} = 6\\sqrt2$
Distance between the stops $= 2\\sqrt2$ (one third of AB).`),t("A circle centred at $(1, 2)$ passes through the origin $O(0, 0)$. The diameter of the circle is",["4","$2\\sqrt2$","$\\sqrt5$","$2\\sqrt5$"],"$2\\sqrt5$",`The radius is the distance from the centre to O(0, 0):
$r = \\sqrt{(1 - 0)^2 + (2 - 0)^2} = \\sqrt{1 + 4} = \\sqrt5$ units
$\\text{Diameter} = 2r = 2\\sqrt5$ units
Therefore, the answer is **(d)** $2\\sqrt5$.`,"CBSE 2026"),t("The distance between the points $(a\\cos\\theta + b\\sin\\theta, 0)$ and $(0, a\\sin\\theta - b\\cos\\theta)$ is",["$\\sqrt{a^2 + b^2}$","$a^2 - b^2$","$\\sqrt{a^2 - b^2}$","$a^2 + b^2$"],"$\\sqrt{a^2 + b^2}$",`Using the distance formula:
$\\text{Distance} = \\sqrt{(0 - (a\\cos\\theta + b\\sin\\theta))^2 + (a\\sin\\theta - b\\cos\\theta - 0)^2}$
$= \\sqrt{a^2\\cos^2\\theta + b^2\\sin^2\\theta + 2ab\\sin\\theta\\cos\\theta + a^2\\sin^2\\theta + b^2\\cos^2\\theta - 2ab\\sin\\theta\\cos\\theta}$
$= \\sqrt{a^2(\\cos^2\\theta + \\sin^2\\theta) + b^2(\\sin^2\\theta + \\cos^2\\theta)} = \\sqrt{a^2 + b^2}$
Therefore, the answer is **(a)** $\\sqrt{a^2 + b^2}$.`,"CBSE 2026 (also 2024)"),t("If the end points of a diameter of a circle are $(−5, 4)$ and $(1, 0)$, then the radius of the circle is",["$2\\sqrt{13}$ units","$\\sqrt{13}$ units","$4\\sqrt2$ units","$2\\sqrt2$ units"],"$\\sqrt{13}$ units",`Using the distance formula:
$\\text{Diameter} = \\sqrt{(1 - (-5))^2 + (0 - 4)^2} = \\sqrt{36 + 16} = \\sqrt{52} = 2\\sqrt{13}$ units
$\\text{Radius} = \\frac{\\text{Diameter}}2 = \\sqrt{13}$ units
Therefore, the answer is **(b)** $\\sqrt{13}$ units.`,"CBSE 2025 (also 2023)"),{...i(3,"A circle centred at $(2, 1)$ passes through the points $A(5, 6)$ and $B(−3, K)$. Find the value(s) of K. Hence find the length of chord AB.",`Let the centre be $O(2, 1)$.
Since A and B lie on the circle, $OA = OB \\Rightarrow OA^2 = OB^2$:
$(5 - 2)^2 + (6 - 1)^2 = (-3 - 2)^2 + (K - 1)^2$
$9 + 25 = 25 + (K - 1)^2$ **(1)**
$(K - 1)^2 = 9$
$K - 1 = \\pm 3$
$K = 4$ or $K = -2$ **(1)**
**Length of chord AB:**
• When $K = 4$, B is $(−3, 4)$:
$AB = \\sqrt{(-3 - 5)^2 + (4 - 6)^2} = \\sqrt{64 + 4} = 2\\sqrt{17}$ units
• When $K = -2$, B is $(−3, −2)$:
$AB = \\sqrt{(-3 - 5)^2 + (-2 - 6)^2} = \\sqrt{64 + 64} = 8\\sqrt2$ units **(1)**`),src:"CBSE 2026"},r("If the points $A(4, 3)$ and $B(x, 5)$ lie on a circle with centre $O(2, 3)$, then the value of x is 2.","Centre of a circle is the mid-point of each chord of the circle.",2,`Since A and B lie on the circle with centre O, $OA = OB \\Rightarrow OA^2 = OB^2$:
$(4 - 2)^2 + (3 - 3)^2 = (x - 2)^2 + (5 - 3)^2$
$4 = (x - 2)^2 + 4 \\Rightarrow x = 2$
• **Assertion:** x = 2, so **A is true**.
• **Reason:** the centre is the mid-point of each diameter, not every chord. So **R is false**.
Therefore, the answer is **(c)** A is true but R is false.`,"CBSE 2023"),{...i(2,"The coordinates of the centre of a circle are $(2a, a - 7)$. Find the value(s) of a if the circle passes through the point $(11, -9)$ and has diameter $10\\sqrt2$ units.",`$\\text{Radius} = \\frac{\\text{Diameter}}2 = 5\\sqrt2$ units
The distance from the centre $(2a, a - 7)$ to $(11, -9)$ equals the radius:
$(2a - 11)^2 + (a - 7 + 9)^2 = (5\\sqrt2)^2$
$4a^2 - 44a + 121 + a^2 + 4a + 4 = 50$ **(1)**
$5a^2 - 40a + 75 = 0$
$a^2 - 8a + 15 = 0$
$(a - 3)(a - 5) = 0$
Therefore, $a = 3$ or $a = 5$. **(1)**`),src:"CBSE 2025"},{...i(2,"Points $A(−1, y)$ and $B(5, 7)$ lie on a circle with centre $O(2, −3y)$ such that AB is a diameter of the circle. Find the value of y. Also, find the radius of the circle.",`Since AB is a diameter, centre $O(2, -3y)$ is the mid-point of AB.
Equating y-coordinates:
$\\frac{y + 7}2 = -3y$
$y + 7 = -6y$
$7y = -7 \\Rightarrow y = -1$ **(1)**
So A is $(−1, −1)$ and O is $(2, 3)$.
$\\text{Radius } OA = \\sqrt{(2 + 1)^2 + (3 + 1)^2} = \\sqrt{9 + 16} = 5$ units **(1)**
Therefore, y = −1 and the radius is 5 units.`),src:"CBSE 2024"},{...i(2,"Vertices of a right triangle ABC with ∠B = 90° are $A(3, 4)$, $B(1, 1)$ and $C(−8, 7)$. Find the value of tan A.",`Using the distance formula:
$AB = \\sqrt{(3 - 1)^2 + (4 - 1)^2} = \\sqrt{4 + 9} = \\sqrt{13}$ units
$BC = \\sqrt{(-8 - 1)^2 + (7 - 1)^2} = \\sqrt{81 + 36} = \\sqrt{117} = 3\\sqrt{13}$ units **(1)**
Since $\\angle B = 90°$:
$\\tan A = \\frac{BC}{AB} = \\frac{3\\sqrt{13}}{\\sqrt{13}} = 3$ **(1)**
Therefore, tan A = 3.`,{value:3}),src:"CBSE 2026"},{...i(3,"Prove that the point P dividing the line segment joining the points $A(−1, 7)$ and $B(4, −3)$ in the ratio $3 : 2$ lies on the line $x - 3y = -1$. Also find the lengths of PA and PB.",`By the section formula:
$P = \\left(\\frac{3(4) + 2(-1)}{3 + 2}, \\frac{3(-3) + 2(7)}{3 + 2}\\right) = \\left(\\frac{10}5, \\frac55\\right) = (2, 1)$ **(1)**
Substituting $x = 2, y = 1$ in $x - 3y$:
$\\text{LHS} = 2 - 3(1) = -1 = \\text{RHS}$
So P lies on the line $x - 3y = -1$. **(1)**
Using the distance formula:
$PA = \\sqrt{(2 + 1)^2 + (1 - 7)^2} = \\sqrt{9 + 36} = \\sqrt{45} = 3\\sqrt5$ units
$PB = \\sqrt{(4 - 2)^2 + (-3 - 1)^2} = \\sqrt{4 + 16} = \\sqrt{20} = 2\\sqrt5$ units **(1)**`),src:"CBSE 2026"},a(`Observe the map of Jaipur city placed on a Cartesian plane. Taking Rambagh Palace as origin $O(0, 0)$, the locations of some places are: $A(−4, 2)$ Rajasthan High Court, $B(4, −4)$ Birla Mandir, $C(4, 3)$ Heera Bagh, and $D(−5, −2)$ Amar Jawan Jyoti.
(i) Advocate Rehana stays at Heera Bagh. How much distance does she have to cover daily to go to the court and come back home? (1)
(ii) There is a crossing on the x-axis which divides AD in a certain ratio. Find the ratio. (1)
(iii) (a) Is Birla Mandir equidistant from Heera Bagh and Amar Jawan Jyoti? Justify your answer. (2)
OR
(iii) (b) Using the section formula, show that points A, O and B are not collinear. (2)`,`**(i)**
$AC = \\sqrt{(-4 - 4)^2 + (2 - 3)^2} = \\sqrt{64 + 1} = \\sqrt{65}$ units
Daily round-trip distance $= 2AC = 2\\sqrt{65}$ units. **(1)**
**(ii)**
Let the crossing on the x-axis divide AD in ratio $k : 1$. Since $y = 0$ on the x-axis:
$\\frac{k(-2) + 1(2)}{k + 1} = 0 \\Rightarrow k = 1$
The ratio is **1 : 1**. **(1)**
**(iii) (a)**
$BC = \\sqrt{(4 - 4)^2 + (3 + 4)^2} = 7$ units
$BD = \\sqrt{(-5 - 4)^2 + (-2 + 4)^2} = \\sqrt{81 + 4} = \\sqrt{85}$ units
Since $BC \\ne BD$, Birla Mandir is **not equidistant** from Heera Bagh and Amar Jawan Jyoti. **(2)**
**OR**
**(iii) (b)**
Since the x-coordinate of $O(0, 0)$ lies between −4 and 4, if A, O and B were collinear, O would divide AB internally in some ratio $k : 1$.
From x-coordinates:
$\\frac{4k - 4}{k + 1} = 0 \\Rightarrow k = 1$
Then the y-coordinate would be:
$\\frac{1(-4) + 1(2)}2 = -1 \\ne 0$
Hence, A, O and B are **not collinear**. **(2)**`,"CBSE 2026"),t("The mid-point of the line segment joining the points $P(−4, 5)$ and $Q(4, 6)$ lies on",["x-axis","y-axis","origin","neither x-axis nor y-axis"],"y-axis",`Using the midpoint formula:
$\\text{Mid-point} = \\left(\\frac{-4 + 4}2, \\frac{5 + 6}2\\right) = \\left(0, \\frac{11}2\\right)$
Since the x-coordinate is 0 and the y-coordinate is non-zero, the point lies on the **y-axis**.
Therefore, the answer is **(b)** y-axis.`,"CBSE 2025"),{...i(2,"$A(3, 0)$, $B(6, 4)$ and $C(−1, 3)$ are the vertices of a △ABC. Find the length of its median BE.",`Median BE joins vertex B to the mid-point E of side AC.
Using the midpoint formula:
$E = \\left(\\frac{3 + (-1)}2, \\frac{0 + 3}2\\right) = \\left(1, \\frac32\\right)$ **(1)**
Using the distance formula:
$BE = \\sqrt{(6 - 1)^2 + \\left(4 - \\frac32\\right)^2} = \\sqrt{25 + \\frac{25}4} = \\sqrt{\\frac{125}4} = \\frac{5\\sqrt5}2$ units **(1)**
Therefore, the length of the median BE is $\\frac{5\\sqrt5}2$ units.`),src:"CBSE 2024 (also 2025)"},{...i(3,"If the mid-point of the line segment joining the points $A(3, 4)$ and $B(k, 6)$ is $P(x, y)$ and $x + y - 10 = 0$, then find the value of k.",`Using the midpoint formula:
$P(x, y) = \\left(\\frac{3 + k}2, \\frac{4 + 6}2\\right) = \\left(\\frac{3 + k}2, 5\\right)$ **(1)**
So $x = \\frac{3 + k}2$ and $y = 5$.
Substituting into $x + y - 10 = 0$:
$\\frac{3 + k}2 + 5 - 10 = 0$
$\\frac{3 + k}2 = 5$ **(1)**
$3 + k = 10 \\Rightarrow k = 7$ **(1)**
Therefore, k = 7.`,{value:7}),src:"CBSE 2025"},t("The line represented by $\\frac x4 + \\frac y6 = 1$ intersects the x-axis and y-axis respectively at P and Q. The coordinates of the mid-point of line segment PQ are",["(2, 3)","(3, 2)","(2, 0)","(0, 3)"],"(2, 3)",`Putting $y = 0$ gives $P(4, 0)$ and putting $x = 0$ gives $Q(0, 6)$.
$\\text{Mid-point of PQ} = \\left(\\frac{4 + 0}2, \\frac{0 + 6}2\\right) = (2, 3)$
Therefore, the answer is **(a)** (2, 3).`,"CBSE 2025"),t("The area of the triangle formed by the line $\\frac xa + \\frac yb = 1$ with the coordinate axes is",["$ab$","$\\frac12ab$","$\\frac14ab$","$2ab$"],"$\\frac12ab$",`Putting $y = 0$ gives the x-intercept $A(a, 0)$; putting $x = 0$ gives the y-intercept $B(0, b)$.
Since the axes are perpendicular, $\\triangle OAB$ is right-angled at O with base $|a|$ and height $|b|$.
$\\text{Area} = \\frac12\\times\\text{base}\\times\\text{height} = \\frac12ab$ (taking $a, b > 0$)
Therefore, the answer is **(b)** $\\frac12ab$.`,"CBSE 2023"),t("AOBC is a rectangle whose three vertices are $A(0, 2)$, $O(0, 0)$ and $B(4, 0)$. The square of the length of its diagonal is equal to",["36","20","16","4"],"20",`Since $A(0, 2)$, $O(0, 0)$ and $B(4, 0)$ are consecutive vertices of rectangle AOBC, AB is a diagonal.
$AB^2 = (4 - 0)^2 + (0 - 2)^2 = 16 + 4 = 20$
Therefore, the answer is **(b)** 20.`,"CBSE 2025 (also 2024)"),{...i(2,"In what ratio is the line segment joining the points $(3, −5)$ and $(−1, 6)$ divided by the line $y = x$?",`Let the line $y = x$ divide the segment joining $A(3, -5)$ and $B(-1, 6)$ at P in the ratio $k : 1$.
By the section formula:
$P = \\left(\\frac{-k + 3}{k + 1}, \\frac{6k - 5}{k + 1}\\right)$ **(1)**
Since P lies on $y = x$, its coordinates are equal:
$\\frac{6k - 5}{k + 1} = \\frac{-k + 3}{k + 1}$
$6k - 5 = -k + 3$
$7k = 8 \\Rightarrow k = \\frac87$
Hence, the required ratio is **8 : 7**. **(1)**`),src:"CBSE 2024 (also 2023)"},{...i(2,"In $\\triangle ABC$ with vertices $A(1, 5)$, $B(−2, 1)$ and $C(4, 2)$, point D divides side BC in the ratio $1 : 2$. Find the length AD.",`By the section formula, point D divides $B(-2, 1)$ to $C(4, 2)$ in the ratio $1 : 2$:
$D = \\left(\\frac{1(4) + 2(-2)}{1 + 2}, \\frac{1(2) + 2(1)}{1 + 2}\\right) = \\left(0, \\frac43\\right)$ **(1)**
Using the distance formula:
$AD = \\sqrt{(1 - 0)^2 + \\left(5 - \\frac43\\right)^2} = \\sqrt{1 + \\frac{121}9} = \\sqrt{\\frac{130}9} = \\frac{\\sqrt{130}}3$ units **(1)**
Therefore, $AD = \\frac{\\sqrt{130}}3$ units.`),src:"CBSE 2026"},t("In an equilateral triangle ABC, AD is the median joining $A\\left(0, \\frac{5\\sqrt3}2\\right)$ and $D(0, 0)$, with BC along the x-axis. The coordinates of vertices B and C (in order) are",["$(−5, 0), (5, 0)$","$\\left(−\\frac52, 0\\right), \\left(\\frac52, 0\\right)$","$(−10, 0), (10, 0)$","$(−5\\sqrt3, 0), (5\\sqrt3, 0)$"],"$\\left(−\\frac52, 0\\right), \\left(\\frac52, 0\\right)$",`Since $D(0, 0)$ is the midpoint of BC on the x-axis, with $a$ the side of equilateral △ABC:
$\\text{altitude } AD = \\frac{5\\sqrt3}2 = \\frac{\\sqrt3}2 a$
$a = 5$
Half-base $BD = CD = \\frac a2 = \\frac52$, so B and C are $\\left(-\\frac52, 0\\right)$ and $\\left(\\frac52, 0\\right)$.
Therefore, the answer is **(b)** $\\left(−\\frac52, 0\\right), \\left(\\frac52, 0\\right)$.`,"CBSE 2023"),a(`A garden is in the shape of a square of side 10 m, plotted on a 1 m grid with bottom-left corner A at $(0, 0)$. Three vertices of a triangular rose bed PQR lie at $P(4, 6)$, $Q(3, 2)$ and $R(6, 5)$.
(i) Write the coordinates of the vertices of △PQR (if A is the origin). (1)
(ii) (a) Find the distances PQ and QR. (2)
OR
(ii) (b) Find the coordinates of the point which divides PR in the ratio $2 : 1$ internally. (2)
(iii) Find out if △PQR is an isosceles triangle. (1)`,`**(i)**
$P(4, 6)$, $Q(3, 2)$ and $R(6, 5)$. **(1)**
**(ii) (a)**
Using the distance formula:
$PQ = \\sqrt{(4 - 3)^2 + (6 - 2)^2} = \\sqrt{1 + 16} = \\sqrt{17}$ m
$QR = \\sqrt{(6 - 3)^2 + (5 - 2)^2} = \\sqrt{9 + 9} = \\sqrt{18} = 3\\sqrt2$ m **(2)**
**OR**
**(ii) (b)**
Using the section formula, the point dividing PR in ratio $2 : 1$:
$\\left(\\frac{2(6) + 1(4)}{2 + 1}, \\frac{2(5) + 1(6)}{2 + 1}\\right) = \\left(\\frac{16}3, \\frac{16}3\\right)$ **(2)**
**(iii)**
$PR = \\sqrt{(6 - 4)^2 + (5 - 6)^2} = \\sqrt{4 + 1} = \\sqrt5$ m
Since $PQ \\ne QR \\ne PR$, △PQR is **not an isosceles triangle**. **(1)**`,"CBSE 2024"),a(`Jagdish has a field shaped like a right-angled triangle AQC (with C on the x-axis), and leaves a square plot PQRS inside it above the x-axis, with pole O at the origin.
(i) Taking O as origin, P is $(−200, 0)$ and Q is $(200, 0)$. PQRS being a square, what are the coordinates of R and S? (1)
(ii) (a) What is the area of square PQRS? (2)
OR
(ii) (b) What is the length of diagonal PR in square PQRS? (2)
(iii) If S divides CA in the ratio $K : 1$, where A is $(200, 800)$, what is the value of K? (1)`,`**(i)**
Side $PQ = 200 - (-200) = 400$ units.
Since PQRS is a square above PQ, $R(200, 400)$ and $S(−200, 400)$. **(1)**
**(ii) (a)**
$\\text{Area of square } PQRS = 400^2 = 160000$ sq units **(2)**
**OR**
**(ii) (b)**
$\\text{Diagonal } PR = \\sqrt{(200 - (-200))^2 + (400 - 0)^2} = 400\\sqrt2$ units **(2)**
**(iii)**
Since C lies on the x-axis, its y-coordinate is 0.
Using the section formula for the y-coordinate of $S(−200, 400)$ dividing C to $A(200, 800)$ in ratio $K : 1$:
$\\frac{K(800) + 1(0)}{K + 1} = 400$
$800K = 400K + 400$
$K = 1$ **(1)**`,"CBSE 2023")],revision:["Distance $\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$; from origin $\\sqrt{x^2 + y^2}$.","Collinear: smaller two distances add up to the largest.","Square: equal sides + equal diagonals; rhombus: equal sides only; rectangle: opposite sides + equal diagonals; parallelogram: opposite sides / same diagonal midpoint.","Section formula: $\\left(\\frac{m_1x_2 + m_2x_1}{m_1 + m_2}, \\frac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)$; midpoint is ratio 1 : 1.","Unknown ratio: take k : 1; x-axis → y = 0; y-axis → x = 0.","Trisection: 1 : 2 and 2 : 1. Four parts: 1 : 3, 1 : 1, 3 : 1."],mistakes:["Calling a figure a square from equal sides alone.","Swapping m₁ and m₂ in the section formula.","Forgetting that a point on the x-axis has y = 0 (not x = 0).","Not checking for collinear points before naming a quadrilateral."]};export{h as default};
