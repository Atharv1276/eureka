import{e as n,a,m as e,x as s,c as i,b as r,d as t}from"./q-D2xeCbrJ.js";const o={overview:'A sector is the "slice of pizza" between two radii; a segment is the region between a chord and its arc. Their areas and arc lengths are simply the right fraction ($\\frac{\\theta}{360°}$) of the area and circumference of the whole circle. This chapter applies these formulas to clock hands, wipers, umbrellas, lighthouses and designs.',weightage:'Unit VI "Mensuration" (10 marks with Surface Areas and Volumes). Usually a 2- or 3-mark question on a sector or segment, sometimes a case study. Segment problems use central angles of 60°, 90° or 120°.',mustKnow:["Circumference $2\\pi r$, area $\\pi r^2$; semicircle and quadrant.","Arc length $\\frac{\\theta}{360°}\\times2\\pi r$ and sector area $\\frac{\\theta}{360°}\\times\\pi r^2$ (with the reasoning by proportion).","Major sector $= \\pi r^2 -$ minor sector; perimeter of a sector $= 2r +$ arc.","Segment area = sector area − area of the triangle formed by the two radii and the chord.","Triangle areas for 60° ($\\frac{\\sqrt3}4r^2$), 90° ($\\frac12r^2$), 120° ($\\frac{\\sqrt3}4r^2$).","Clock hands: minute hand turns 6° per minute; hour hand 0.5° per minute."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** examined are the areas of sectors and segments of a circle and problems on the area and perimeter of these figures. Segment questions use central angles of 60°, 90° and 120° only. The circumference and area of a full circle (recap below) are still needed: besides sectors, short questions such as the number of revolutions a wheel makes over a given distance (distance ÷ circumference) still appear, e.g. as an MCQ in the 2026-27 sample paper."},{k:"h",t:"1. Perimeter and area of a circle (recap)"},{k:"formulas",rows:[["C = 2\\pi r = \\pi d","circumference"],["A = \\pi r^2","area"],["\\tfrac12\\pi r^2,\\ \\ \\pi r + 2r","semicircle: area, perimeter"],["\\tfrac14\\pi r^2,\\ \\ \\tfrac12\\pi r + 2r","quadrant: area, perimeter"]]},{k:"p",t:"π is the ratio of the circumference of any circle to its diameter; it is irrational. Use $\\frac{22}7$ or 3.14 as told in the question (when the radius is a multiple of 7, $\\frac{22}7$ is easier)."},{k:"h",t:"2. Sector and arc"},{k:"def",term:"Sector",t:"The region enclosed by two radii and the arc between them. The smaller one is the minor sector (angle θ), the other the major sector (angle 360° − θ)."},{k:"def",term:"Segment",t:"The region between a chord and the arc it cuts off: minor segment (smaller arc) and major segment."},{k:"derive",title:"Why the sector formula works",steps:["A full turn of 360° gives the whole circle, area $\\pi r^2$.","An angle of 1° at the centre gives $\\frac1{360}$ of the area: $\\frac{\\pi r^2}{360}$.","An angle of θ gives $\\frac{\\theta}{360}\\times\\pi r^2$. The arc length works the same way: $\\frac{\\theta}{360}\\times2\\pi r$."]},{k:"formulas",title:"Sector of angle θ in a circle of radius r",rows:[["l = \\dfrac{\\theta}{360°}\\times2\\pi r","arc length"],["A = \\dfrac{\\theta}{360°}\\times\\pi r^2 = \\dfrac12\\,l\\,r","sector area"],["P = 2r + l","perimeter of the sector"],["\\pi r^2 - A","area of the major sector"]]},{k:"h",t:"3. Segment"},{k:"p",t:"Area of the minor segment = area of the sector OAPB − area of △OAB. Area of the major segment = $\\pi r^2$ − area of the minor segment."},{k:"table",head:["Central angle","Area of △OAB (two radii r)","Note"],rows:[["60°","$\\frac{\\sqrt3}4r^2$","the triangle is equilateral"],["90°","$\\frac12r^2$","right isosceles triangle"],["120°","$\\frac{\\sqrt3}4r^2$","draw the perpendicular: height $\\frac r2$, base $\\sqrt3r$"]]},{k:"derive",title:"Worked (NCERT example type): segment with angle 120°, r = 21 cm",steps:["Sector $= \\frac{120}{360}\\times\\frac{22}7\\times441 = 462$ cm².","Triangle: draw OM ⊥ AB. ∠AOM = 60°, so OM $= 21\\cos60° = 10.5$ and AM $= 21\\sin60° = \\frac{21\\sqrt3}2$; AB $= 21\\sqrt3$.","Area of △OAB $= \\frac12\\times21\\sqrt3\\times10.5 = \\frac{441\\sqrt3}4$ cm².","Segment $= 462 - \\frac{441\\sqrt3}4$ cm² $\\approx 271.0$ cm²."]},{k:"h",t:"4. Clock hands and other applications"},{k:"list",items:["Minute hand: 360° in 60 min, i.e. **6° per minute**; in 5 minutes it sweeps 30°.","Hour hand: 360° in 12 h, i.e. 30° per hour, **0.5° per minute**.","Wipers, umbrellas, lighthouse beams, sprinklers and fans all sweep sectors."]},{k:"trap",t:"For the area swept by TWO wipers that do not overlap, double the sector. For a horse tied at the corner of a square field, the grazing region is a quadrant (90°), not a full circle."},{k:"hook",t:'"Fraction of the circle": every sector problem is $\\frac{\\theta}{360}$ × (the whole thing).'},{k:"h",t:"5. Shaded regions built from sectors and segments"},{k:"p",t:'The general NCERT section on "areas of combinations of plane figures" is no longer in the current book, so board questions keep to regions made of sectors and segments (quadrants in a square, a leaf, segment designs). The rows for a circle inside a square and a ring are background practice only. Rule: **shaded area = area of the whole figure − area of the unshaded parts** (or the sum of the shaded pieces). First write the expression in words, then substitute. This earns method marks even if the arithmetic slips.'},{k:"table",head:["Figure","Shaded area"],rows:[["Square with a quadrant at each corner","square − 4 quadrants (= square − one full circle when the radius is half the side)"],["Circle inscribed in a square","square − circle"],["Square inscribed in a circle","circle − square (diagonal of square = diameter)"],['"Leaf" common to two quadrants in a square',"2 × (quadrant − right triangle)"],["Flower or design of segments","number of segments × (sector − triangle)"],["Ring (annulus)","$\\pi(R^2 - r^2)$"]]},{k:"derive",title:"Worked: square with four quadrants",steps:["ABCD is a square of side 14 cm. With centres A, B, C, D, four quadrants of radius 7 cm are drawn. Find the area not covered by the quadrants.","Square $= 14^2 = 196$ cm².","Four quadrants of radius 7 make one full circle: $\\frac{22}7\\times49 = 154$ cm².","Shaded $= 196 - 154 = 42$ cm²."]},{k:"derive",title:'Worked: the "leaf" between two quadrants',steps:["In a square of side 14 cm, quadrants are drawn with centres at two opposite corners. Find the area common to both.","One quadrant $= \\frac14\\times\\frac{22}7\\times196 = 154$ cm²; the right triangle on that diagonal $= \\frac12\\times14\\times14 = 98$ cm².","Each half-leaf is a segment: $154 - 98 = 56$ cm².","Leaf $= 2\\times56 = 112$ cm²."]},{k:"derive",title:"Worked: area swept by a minute hand",steps:["The minute hand of a clock is 14 cm long. Find the area swept in 5 minutes.","Angle $= 5\\times6° = 30°$.","Area $= \\frac{30}{360}\\times\\frac{22}7\\times196 = \\frac{616}{12} = \\frac{154}3 \\approx 51.33$ cm²."]},{k:"tip",t:'Marking pattern: writing the "whole − unshaded" expression earns 1 mark before any number appears. Keep π symbolic until the last line, and state the value of π you used.'},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**2 marks:** Find the area of a sector of a circle of radius 28 cm with central angle 45°.","radius 28 cm with central angle 45°"],["**2 marks:** The length of the minute hand of a clock is 14 cm. Find the area swept by it in 5 minutes.","The length of the minute hand of a clock is 14 cm"],["**3 marks:** A chord of a circle of radius 15 cm subtends 60° at the centre. Find the areas of the corresponding minor and major segments.","A chord of a circle of radius 15 cm subtends 60°"],["**3 marks:** A car has two wipers which do not overlap. Each blade is 25 cm long and sweeps through 115°. Find the total area cleaned at each sweep of the blades.","A car has two wipers which do not overlap"],["**3 marks:** A horse is tied by a 5 m rope to a peg at one corner of a square field of side 15 m. Find the area it can graze, and the increase in grazing area if the rope were 10 m long.","A horse is tied to a peg at one corner"],["**3 marks:** ABCD is a square of side 14 cm. Four quadrants of radius 7 cm are drawn inside it with centres A, B, C and D. Find the area of the shaded region not covered by the quadrants.","four quadrants of radius 7 cm are drawn inside the square"],["**3 marks:** ABCD is a square of side 14 cm. Two quadrants of radius 14 cm are drawn inside it with centres B and D. Find the area of the leaf-shaped region common to both.","the leaf-shaped region common to both quadrants"],["**3 marks:** A pendulum swings through 30° and describes an arc 8.8 cm long. Find the length of the pendulum.","A pendulum swings through 30°"],["**5 marks:** A round table cover has six equal segment designs, each formed by a chord of a circle of radius 28 cm subtending 60° at the centre. Find the cost of making the designs at ₹0.35 per cm².","A round table cover has six equal designs"],["**3 marks:** A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the minor segment and the major sector ($\\pi = 3.14$).","A chord of a circle of radius 10 cm subtends a right angle"],["**3 marks:** The perimeter of a sector of radius 5.6 cm is 15.6 cm. Find its arc, angle and area.","The perimeter of a sector OAB of a circle with centre O and radius 5.6 cm"],["**1 mark:** A sector of a circle of radius 18 cm has area 198 cm². Find its central angle.","The area of a sector of a circle of radius 18 cm is 198 cm²"],["**1 mark:** The angle subtended at the centre by an arc of length 22 cm in a circle of radius 21 cm is $60°$ (finding central angle from arc length and radius).","The angle subtended at the centre by an arc of length 22 cm"],["**3 marks:** In a circle of radius 21 cm, an arc subtends an angle of $60°$ at the centre. Find the length of the arc, the area of the sector, and the area of the segment.","In a circle of radius 21 cm, an arc subtends an angle of 60°"],["**3 marks:** A circle of diameter 20 cm is equally divided into five sectors. Find the area and perimeter of one of the sectors.","A circle of diameter 20 cm is equally divided into five sectors"],["**2 marks:** Find the perimeter of a major or minor sector ($2r + \\frac{\\theta}{360°}\\times2\\pi r$).","The top of a table is a major sector of a circle with centre O"]]}],questions:[n("Example",3,"Find the area of the sector of a circle of radius 4 cm with angle 30°. Also find the area of the corresponding major sector. ($\\pi = 3.14$)",`**Given:** r = 4 cm, θ = 30°, π = 3.14
Area of a sector $= \\frac{\\theta}{360°}\\pi r^2$
Minor sector:
$\\frac{30}{360}\\times3.14\\times16 \\approx 4.19$ cm² **(1½)**
Major sector:
$3.14\\times16 - 4.19 = 50.24 - 4.19 \\approx 46.05$ cm² (or $\\frac{330}{360}\\times3.14\\times16$) **(1½)**
Therefore, the minor sector is about 4.19 cm² and the major sector about 46.05 cm².`),n("Example",3,"Find the area of the segment AYB, if the radius of the circle is 21 cm and ∠AOB = 120°. ($\\pi = \\frac{22}7$)",`**Given:** r = 21 cm, ∠AOB = 120°
Area of sector OAYB:
$\\frac{120}{360}\\times\\frac{22}7\\times441 = 462$ cm² **(1)**
Area of △AOB (OM = 10.5, AB = $21\\sqrt3$):
$\\frac{441\\sqrt3}4$ cm² **(1½)**
Area of segment AYB = sector − △AOB:
$462 - \\frac{441\\sqrt3}4$ cm² **(½)**
Therefore, the area of the segment AYB is $\\left(462 - \\frac{441\\sqrt3}4\\right)$ cm².`),a("11.1 Q1",2,"Find the area of a sector of a circle with radius 6 cm if the angle of the sector is 60°. ($\\pi = \\frac{22}7$)",`**Given:** r = 6 cm, θ = 60°
Area of a sector $= \\frac{\\theta}{360°}\\pi r^2$
$\\frac{60}{360}\\times\\frac{22}7\\times36 = \\frac{132}7 \\approx 18.86$ cm²
Therefore, the area of the sector is $\\frac{132}7$ cm² (≈ 18.86 cm²).`,{value:18.857}),a("11.1 Q2",2,"Find the area of a quadrant of a circle whose circumference is 22 cm.",`**Given:** Circumference = 22 cm
$2\\pi r = 22 \\Rightarrow r = 3.5$ cm
Area of a quadrant $= \\frac14\\pi r^2$:
$\\frac14\\times\\frac{22}7\\times12.25 = \\frac{77}8 = 9.625$ cm²
Therefore, the area of the quadrant is 9.625 cm².`,{value:9.625}),a("11.1 Q3",2,"The length of the minute hand of a clock is 14 cm. Find the area swept by it in 5 minutes.",`**Given:** r = 14 cm, time = 5 minutes
Angle swept in 60 min $= 360°$, so in 5 min:
$\\theta = \\frac{360°}{60}\\times5 = 30°$ **(½)**
Area swept $= \\frac{\\theta}{360°}\\pi r^2$:
$= \\frac{30}{360}\\times\\frac{22}7\\times14^2$ **(1)**
$= \\frac1{12}\\times616 = \\frac{154}3 \\approx 51.33$ cm² **(½)**
Therefore, the area swept is $\\frac{154}3$ cm² (≈ 51.33 cm²).`,{value:51.333}),a("11.1 Q4",3,"A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the area of (i) the minor segment (ii) the major sector. ($\\pi = 3.14$)",`**Given:** r = 10 cm, θ = 90°, π = 3.14
Minor sector:
$\\frac14\\times3.14\\times100 = 78.5$
Area of △:
$\\frac12\\times10\\times10 = 50$ **(1)**
**(i)**
Minor segment = minor sector − △:
$78.5 - 50 = 28.5$ cm² **(1)**
**(ii)**
Major sector = circle − minor sector:
$314 - 78.5 = 235.5$ cm² **(1)**`),a("11.1 Q5",3,"In a circle of radius 21 cm, an arc subtends an angle of 60° at the centre. Find (i) the length of the arc (ii) the area of the sector formed by the arc (iii) the area of the segment formed by the corresponding chord.",`**Given:** r = 21 cm, θ = 60°
**(i)**
Length of the arc $= \\frac{\\theta}{360°}\\times2\\pi r$:
$\\frac{60}{360}\\times2\\times\\frac{22}7\\times21 = 22$ cm **(1)**
**(ii)**
Area of the sector $= \\frac{\\theta}{360°}\\pi r^2$:
$\\frac{60}{360}\\times\\frac{22}7\\times441 = 231$ cm² **(1)**
**(iii)**
The △ is equilateral:
$\\text{Area} = \\frac{\\sqrt3}4\\times441$
Segment = sector − △:
$231 - \\frac{441\\sqrt3}4$ cm² ≈ 40.05 cm² **(1)**`),a("11.1 Q6",3,"A chord of a circle of radius 15 cm subtends 60° at the centre. Find the areas of the corresponding minor and major segments. ($\\pi = 3.14$, $\\sqrt3 = 1.73$)",`**Given:** r = 15 cm, θ = 60°, π = 3.14, $\\sqrt3 = 1.73$
Area of the sector:
$\\frac16\\times3.14\\times225 = 117.75$ cm²
△ (equilateral):
$\\frac{1.73}4\\times225 = 97.3125$ cm² **(1½)**
Minor segment = sector − △:
$117.75 - 97.3125 = 20.4375$ cm² **(½)**
Major segment = circle − minor segment:
$706.5 - 20.4375 = 686.0625$ cm² **(1)**
Therefore, the minor segment is 20.4375 cm² and the major segment is 686.0625 cm².`),a("11.1 Q7",3,"A chord of a circle of radius 12 cm subtends an angle of 120° at the centre. Find the area of the corresponding segment. ($\\pi = 3.14$, $\\sqrt3 = 1.73$)",`**Given:** r = 12 cm, θ = 120°, π = 3.14, $\\sqrt3 = 1.73$
Area of the sector:
$\\frac13\\times3.14\\times144 = 150.72$ cm² **(1)**
Area of the △:
• Height $= 12\\cos60° = 6$
• Base $= 2\\times12\\sin60° = 12\\sqrt3$
$\\text{Area} = 36\\sqrt3 = 62.28$ cm² **(1½)**
Segment = sector − △:
$150.72 - 62.28 = 88.44$ cm² **(½)**
Therefore, the area of the segment is 88.44 cm².`,{value:88.44}),a("11.1 Q8",3,"A horse is tied to a peg at one corner of a square grass field of side 15 m by a 5 m rope. Find (i) the area of the field the horse can graze (ii) the increase in grazing area if the rope were 10 m long. ($\\pi = 3.14$)",`**(i)**
The horse grazes a quadrant of radius 5:
$\\frac14\\times3.14\\times25 = 19.625$ m² **(1½)**
**(ii)**
With 10 m:
$\\frac14\\times3.14\\times100 = 78.5$ m²
Increase:
$78.5 - 19.625 = 58.875$ m² **(1½)**`),a("11.1 Q9",3,"A brooch is made with silver wire in the form of a circle of diameter 35 mm. The wire is also used to make 5 diameters dividing the circle into 10 equal sectors. Find (i) the total length of silver wire required (ii) the area of each sector.",`**(i)**
Circumference:
$\\frac{22}7\\times35 = 110$ mm
Diameters:
$5\\times35 = 175$ mm
Total length of wire $= 285$ mm **(1½)**
**(ii)**
Each sector:
$\\frac1{10}\\times\\frac{22}7\\times17.5^2 = \\frac1{10}\\times962.5 = 96.25$ mm² **(1½)**`),a("11.1 Q10",2,"An umbrella has 8 equally spaced ribs. Assuming it to be a flat circle of radius 45 cm, find the area between two consecutive ribs.",`**Given:** r = 45 cm, 8 ribs
Central angle between two consecutive ribs:
$\\frac{360°}{8} = 45°$ **(½)**
Area between two consecutive ribs $= \\frac{\\theta}{360°}\\pi r^2$:
$= \\frac{45}{360}\\times\\frac{22}7\\times45^2$ **(1)**
$= \\frac18\\times\\frac{22}7\\times2025 = \\frac{22275}{28} \\approx 795.54$ cm² **(½)**
Therefore, the area between two consecutive ribs is about 795.54 cm².`,{value:795.54}),a("11.1 Q11",3,"A car has two wipers which do not overlap. Each wiper has a blade 25 cm long sweeping through 115°. Find the total area cleaned at each sweep of the blades.",`**Given:** r = 25 cm, θ = 115°
Area of a sector $= \\frac{\\theta}{360°}\\pi r^2$
One wiper:
$\\frac{115}{360}\\times\\frac{22}7\\times625 = \\frac{158125}{252}$ cm² **(2)**
Two wipers:
$\\frac{158125}{126} \\approx 1254.96$ cm² **(1)**
Therefore, the total area cleaned at each sweep is about 1254.96 cm².`,{value:1254.96}),a("11.1 Q12",3,"To warn ships of underwater rocks, a lighthouse spreads a red light over a sector of angle 80° to a distance of 16.5 km. Find the area of the sea over which ships are warned. ($\\pi = 3.14$)",`**Given:** r = 16.5 km, θ = 80°, π = 3.14
Area of a sector $= \\frac{\\theta}{360°}\\pi r^2$
$\\frac{80}{360}\\times3.14\\times16.5^2 = \\frac29\\times3.14\\times272.25$ **(2)**
$\\approx 189.97$ km² **(1)**
Therefore, ships are warned over about 189.97 km² of sea.`,{value:189.97}),a("11.1 Q13",5,"A round table cover has six equal designs (segments) as shown, each formed by a chord of a circle of radius 28 cm subtending 60° at the centre. Find the cost of making the designs at ₹0.35 per cm². ($\\sqrt3 = 1.7$)",`**Given:** r = 28 cm, θ = 60°, $\\sqrt3 = 1.7$, rate = ₹0.35 per cm²
One sector:
$\\frac16\\times\\frac{22}7\\times784 = \\frac{1232}3 \\approx 410.67$ cm² **(1)**
Equilateral △:
$\\frac{\\sqrt3}4\\times784 = 196\\sqrt3 = 333.2$ cm² **(1)**
One segment = sector − △:
$\\approx 410.67 - 333.2 = 77.47$ cm² **(1)**
Six segments:
$\\approx 464.8$ cm² **(1)**
Cost:
$464.8\\times0.35 \\approx$ ₹162.68 **(1)**
Therefore, the cost of making the designs is about ₹162.68.`,{value:162.68}),a("11.1 Q14",1,"Area of a sector of angle p (in degrees) of a circle with radius R is (A) $\\frac p{180}\\times2\\pi R$ (B) $\\frac p{180}\\times\\pi R^2$ (C) $\\frac p{360}\\times2\\pi R$ (D) $\\frac p{720}\\times2\\pi R^2$.",`$\\frac p{360}\\pi R^2 = \\frac p{720}\\times2\\pi R^2$
Therefore, the answer is **(D)**.`),e("If the sum of the areas of two circles with radii $R_1$ and $R_2$ equals the area of a circle of radius R, then",["$R_1 + R_2 = R$","$R_1^2 + R_2^2 = R^2$","$R_1 + R_2 < R$","$R_1^2 + R_2^2 < R^2$"],"$R_1^2 + R_2^2 = R^2$",`$\\pi R_1^2 + \\pi R_2^2 = \\pi R^2$
Divide by $\\pi$:
$R_1^2 + R_2^2 = R^2$
Therefore, the answer is **(b)** $R_1^2 + R_2^2 = R^2$.`,"Exemplar-style"),e("If the circumference of a circle and the perimeter of a square are equal, then",["area of circle = area of square","area of circle > area of square","area of circle < area of square","nothing definite"],"area of circle > area of square",`For perimeter 44:
• Circle: r = 7, area 154
• Square: side 11, area 121
Therefore, the answer is **(b)** area of circle > area of square.`,"Exemplar-style"),e("The area of the circle that can be inscribed in a square of side 6 cm is",["$36\\pi$ cm²","$18\\pi$ cm²","$12\\pi$ cm²","$9\\pi$ cm²"],"$9\\pi$ cm²",`The inscribed circle touches all four sides, so its diameter equals the side:
$r = \\frac62 = 3$ cm
$\\text{Area} = \\pi r^2 = 9\\pi$ cm²
Therefore, the answer is **(d)** $9\\pi$ cm².`,"Exemplar-style"),e("If the perimeter of a circle equals that of a square, the ratio of their areas (circle : square) is",["22 : 7","14 : 11","7 : 22","11 : 14"],"14 : 11",`Take a perimeter of 44 (any value works).
• Circle: $2\\pi r = 44 \\Rightarrow r = 7$, area $= \\frac{22}7\\times49 = 154$
• Square: side $= 11$, area $= 121$
Ratio $154 : 121 = 14 : 11$.
Therefore, the answer is **(b)** 14 : 11.`,"Exemplar-style"),s(2,"Is the area of the circle inscribed in a square of side a cm equal to $\\pi a^2$ cm²? Give reasons.",`No.
The inscribed circle has diameter a, i.e. radius $\\frac a2$.
So its area is $\\frac{\\pi a^2}4$ cm².`),s(2,"Find the area of the sector of a circle of radius 5 cm if the corresponding arc length is 3.5 cm.",`**Given:** r = 5 cm, l = 3.5 cm
Area of a sector:
$\\frac{\\theta}{360°}\\pi r^2 = \\frac12\\left(\\frac{\\theta}{360°}\\times2\\pi r\\right)r = \\frac12lr$ **(1)**
$\\text{Area} = \\frac12\\times3.5\\times5 = 8.75$ cm² **(1)**
Therefore, the area of the sector is 8.75 cm².`,{value:8.75}),e("The perimeter of a sector of radius 5.2 cm is 16.4 cm. Its area is",["31.2 cm²","15.6 cm²","20 cm²","13 cm²"],"15.6 cm²",`Perimeter of a sector = arc + 2 radii:
$\\text{arc} = 16.4 - 2(5.2) = 6$ cm
$\\text{Area} = \\frac12\\times\\text{arc}\\times r = \\frac12\\times6\\times5.2 = 15.6$ cm²
Therefore, the answer is **(b)** 15.6 cm².`),e("The angle subtended at the centre by an arc of length 22 cm in a circle of radius 21 cm is",["30°","60°","45°","90°"],"60°",`Circumference:
$2\\times\\frac{22}7\\times21 = 132$ cm
$\\frac\\theta{360°}\\times132 = 22 \\Rightarrow \\theta = \\frac{22}{132}\\times360° = 60°$
Therefore, the answer is **(b)** 60°.`),e("The area swept by the hour hand (length 6 cm) of a clock between 9 a.m. and 11 a.m. is",["$6\\pi$ cm²","$3\\pi$ cm²","$12\\pi$ cm²","$\\pi$ cm²"],"$6\\pi$ cm²",`The hour hand turns $\\frac{360°}{12} = 30°$ per hour, so $60°$ in 2 hours.
$\\text{Area} = \\frac{60}{360}\\times\\pi\\times6^2 = \\frac16\\times36\\pi = 6\\pi$ cm²
Therefore, the answer is **(a)** $6\\pi$ cm².`),e("If the area of a sector of a circle is $\\frac5{18}$ of the area of the circle, the sector angle is",["60°","90°","100°","120°"],"100°",`$\\frac\\theta{360°} = \\frac5{18} \\Rightarrow \\theta = \\frac5{18}\\times360° = 100°$
Therefore, the answer is **(c)** 100°.`),i("The area of a sector of angle 90° and radius 14 cm is 154 cm².","Area of a sector $= \\frac{\\theta}{360°}\\pi r^2$.",0,`• **Assertion:** By R:
$\\frac{90}{360}\\times\\frac{22}7\\times14^2 = \\frac14\\times\\frac{22}7\\times196 = \\frac14\\times616 = 154$ cm²
A is true.
• **Reason:** R is the formula used, so R is true and R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),i("The arc length of a sector of angle 60° and radius 21 cm is 11 cm.","Arc length $= \\frac{\\theta}{360°}\\times2\\pi r$.",3,`• **Reason:** **R is true** (it is the arc-length formula).
• **Assertion:** Using it:
$\\frac{60}{360}\\times2\\times\\frac{22}7\\times21 = \\frac16\\times132 = 22$ cm
22 cm, not 11 — so **A is false**.
Therefore, the answer is **(d)** A is false but R is true.`),r(2,"Find the area of a sector of a circle of radius 28 cm with central angle 45°.",`**Given:** r = 28 cm, θ = 45°
Area of a sector $= \\frac{\\theta}{360°}\\pi r^2$
$\\frac{45}{360}\\times\\frac{22}7\\times784 = 308$ cm²
Therefore, the area of the sector is 308 cm².`,{value:308}),r(2,"Find the perimeter of a quadrant of a circle of radius 14 cm.",`**Given:** r = 14 cm
Perimeter of a quadrant $= 2r + \\frac14\\times2\\pi r$ **(½)**
Arc length:
$\\frac14\\times2\\times\\frac{22}7\\times14 = 22$ cm **(1)**
Perimeter:
$2(14) + 22 = 28 + 22 = 50$ cm **(½)**
Therefore, the perimeter of the quadrant is 50 cm.`,{value:50}),r(3,"A pendulum swings through 30° and describes an arc 8.8 cm long. Find the length of the pendulum.",`Let the length of the pendulum be r.
The bob moves along an arc whose radius is the length r of the pendulum:
$\\text{arc} = \\frac{\\theta}{360°}\\times2\\pi r$ **(1)**
$\\frac{30}{360}\\times2\\times\\frac{22}7\\times r = 8.8 \\Rightarrow \\frac{11r}{21} = 8.8$ **(1)**
$r = \\frac{8.8\\times21}{11} = 16.8$ cm **(1)**
Therefore, the length of the pendulum is 16.8 cm.`,{value:16.8}),r(3,"Find the area of the minor segment of a circle of radius 14 cm when the angle of the corresponding sector is 60°. ($\\sqrt3 = 1.73$)",`**Given:** r = 14 cm, θ = 60°, $\\sqrt3 = 1.73$
Area of the sector:
$\\frac16\\times\\frac{22}7\\times196 = \\frac{308}3 \\approx 102.67$ cm² **(1)**
Equilateral △:
$\\frac{\\sqrt3}4\\times196 = 49\\sqrt3 \\approx 84.77$ cm² **(1)**
Segment = sector − △:
$\\approx 17.9$ cm² **(1)**
Therefore, the area of the minor segment is about 17.9 cm².`),r(5,"A chord PQ of a circle of radius 10 cm subtends an angle of 60° at the centre. Find the areas of the minor and major segments, and the perimeter of the minor segment. ($\\pi = 3.14$, $\\sqrt3 = 1.73$)",`**Given:** r = 10 cm, θ = 60°, π = 3.14, $\\sqrt3 = 1.73$
Area of the sector:
$\\frac16\\times3.14\\times100 \\approx 52.33$ cm² **(1)**
△ (equilateral, side 10):
$\\frac{1.73}4\\times100 = 43.25$ cm² **(1)**
Minor segment = sector − △:
$\\approx 9.08$ cm² **(1)**
Major segment = circle − minor segment:
$314 - 9.08 = 304.92$ cm² **(1)**
Perimeter of minor segment = chord + arc:
$10 + \\frac16\\times2\\times3.14\\times10 \\approx 10 + 10.47 = 20.47$ cm **(1)**
Therefore, the minor segment is about 9.08 cm², the major segment 304.92 cm², and the perimeter of the minor segment about 20.47 cm.`),t(`A circular park of radius 20 m has a sprinkler at its centre that rotates and waters a sector of angle 72° at a time.
(i) What area is watered at one setting? ($\\pi = 3.14$) (1)
(ii) How many settings are needed to water the whole park? (1)
(iii) Find the length of the boundary arc watered at one setting. (2)`,`**(i)**
$\\frac{72}{360}\\times3.14\\times400 = 251.2$ m²
**(ii)**
$\\frac{360}{72} = 5$ settings
**(iii)**
$\\frac15\\times2\\times3.14\\times20 = 25.12$ m`),t(`A decorative window is a square of side 1.4 m with a semicircle on top.
(i) Find the area of the semicircle ($\\pi = \\frac{22}7$). (1)
(ii) Find the total area of the window. (1)
(iii) Find the length of the frame around the outside of the window. (2)`,`**(i)**
r = 0.7:
$\\frac12\\times\\frac{22}7\\times0.49 = 0.77$ m²
**(ii)**
$1.96 + 0.77 = 2.73$ m²
**(iii)**
Three sides of the square + semicircular arc:
$4.2 + \\frac{22}7\\times0.7 = 4.2 + 2.2 = 6.4$ m`),r(3,"ABCD is a square of side 14 cm. With centres A, B, C and D, four quadrants of radius 7 cm are drawn inside the square. Find the area of the shaded region, the part of the square not covered by the quadrants. ($\\pi = \\frac{22}7$)",`Shaded area = area of square − area of 4 quadrants. **(½)**
Area of the square:
$14\\times14 = 196$ cm² **(½)**
The four quadrants have the same radius 7 cm, so together they make one full circle:
$\\frac{22}7\\times7^2 = 154$ cm² **(1)**
Shaded area:
$196 - 154 = 42$ cm² **(1)**
Therefore, the area of the shaded region is 42 cm².`,{value:42}),r(3,"ABCD is a square of side 14 cm. Two quadrants of radius 14 cm are drawn inside it, one with centre B and one with centre D. Find the area of the leaf-shaped region common to both quadrants. ($\\pi = \\frac{22}7$)",`The diagonal AC divides the leaf into two equal segments, one in each quadrant. **(½)**
Quadrant with centre B:
$\\frac14\\times\\frac{22}7\\times14^2 = 154$ cm²
Right △ABC:
$\\frac12\\times14\\times14 = 98$ cm² **(1)**
One segment:
$154 - 98 = 56$ cm² **(½)**
Leaf:
$2\\times56 = 112$ cm² **(1)**
Therefore, the area of the leaf-shaped region is 112 cm².`,{value:112}),r(3,"A square ABCD is inscribed in a circle of radius 7 cm. Find the area of the region inside the circle but outside the square. ($\\pi = \\frac{22}7$)",`The diagonal AC of the square passes through the centre, so it is a diameter: AC = 14 cm. **(1)**
Area of the square:
$\\frac12\\times d^2 = \\frac12\\times14^2 = 98$ cm²
Area of the circle:
$\\frac{22}7\\times7^2 = 154$ cm² **(1)**
Required area:
$154 - 98 = 56$ cm² **(1)**
Therefore, the area inside the circle but outside the square is 56 cm².`,{value:56}),e("The area of a sector of a circle of radius 18 cm is 198 cm². The central angle of the sector is ($\\pi = \\frac{22}7$)",["70°","14°","140°","210°"],"70°",`Area of sector $= \\frac{\\theta}{360°}\\pi r^2$:
$\\frac{\\theta}{360°}\\times\\frac{22}7\\times324 = 198$
$\\theta = \\frac{198\\times360\\times7}{22\\times324} = 70°$
Therefore, the answer is **(a)** 70°.`,"CBSE 2026 (also 2025, 2024)"),{...r(3,"The perimeter of a sector OAB of a circle with centre O and radius 5.6 cm is 15.6 cm. Find the length of the arc AB, the central angle θ and the area of the sector. ($\\pi = \\frac{22}7$)",`**Given:** r = 5.6 cm, perimeter = 15.6 cm
Perimeter = arc + 2r, so:
$\\text{arc AB} = 15.6 - 2\\times5.6 = 4.4$ cm **(1)**
Using arc $= \\frac{\\theta}{360°}\\times2\\pi r$:
$\\frac{\\theta}{360°}\\times2\\times\\frac{22}7\\times5.6 = 4.4 \\Rightarrow \\frac{\\theta}{360°}\\times35.2 = 4.4 \\Rightarrow \\theta = 45°$ **(1)**
Area $= \\frac12\\times\\text{arc}\\times r$:
$\\frac12\\times4.4\\times5.6 = 12.32$ cm² **(1)**
Therefore, arc AB = 4.4 cm, θ = 45° and the area of the sector is 12.32 cm².`,{tip:"The 2024 paper asked the same for a sector of radius 5.6 m with perimeter 20.0 m: arc = 8.8 m and area = ½ × 8.8 × 5.6 = 24.64 m²."}),src:"CBSE 2026 (also 2024)"},{...r(3,"A chord AB of a circle with centre O and radius 21 cm subtends an angle of 120° at the centre. Find the perimeter of the minor segment cut off by AB. ($\\pi = \\frac{22}7$, $\\sqrt3 = 1.73$)",`**Given:** r = 21 cm, ∠AOB = 120°, $\\sqrt3 = 1.73$
Arc AB:
$\\frac{120}{360}\\times2\\times\\frac{22}7\\times21 = 44$ cm **(1)**
Draw OM ⊥ AB; it bisects AB and ∠AOB, so ∠AOM = 60°.
$AM = 21\\sin60° = \\frac{21\\sqrt3}2$
$AB = 21\\sqrt3 = 21\\times1.73 = 36.33$ cm **(1)**
Perimeter of the segment = arc + chord:
$44 + 36.33 = 80.33$ cm **(1)**
Therefore, the perimeter of the minor segment is 80.33 cm.`,{value:80.33}),src:"CBSE 2026"},e("The diameter of a wheel is 63 cm. The distance travelled by the wheel in 100 revolutions is",["99 m","198 m","63 m","136 m"],"198 m",`In one revolution the wheel covers its circumference:
$\\pi d = \\frac{22}7\\times63 = 198$ cm
In 100 revolutions:
$198\\times100 = 19800$ cm = 198 m
Therefore, the answer is **(b)** 198 m.`,"CBSE 2025"),{...r(2,"The top of a table is a major sector of a circle with centre O: the minor sector AOB with ∠AOB = 90° has been cut away. If OA = OB = 42 cm, find the perimeter of the table top. ($\\pi = \\frac{22}7$)",`The table top is the major sector, of angle 360° − 90° = 270°.
Its arc:
$\\frac{270}{360}\\times2\\times\\frac{22}7\\times42 = 198$ cm **(1)**
Perimeter = arc + OA + OB:
$198 + 42 + 42 = 282$ cm **(1)**
Therefore, the perimeter of the table top is 282 cm.`,{value:282}),src:"CBSE 2025"},{...r(2,"Three sectors of a circle of radius 5 cm, with central angles 35°, 50° and 95°, are shaded. Find the total shaded area. ($\\pi = \\frac{22}7$)",`The angles add up to 35° + 50° + 95° = 180°, so the shaded parts together equal a semicircle. **(1)**
$\\text{Area} = \\frac{180}{360}\\times\\frac{22}7\\times5^2 = \\frac{275}7 \\approx 39.29$ cm² **(1)**
Therefore, the total shaded area is about 39.29 cm².`,{value:39.29}),src:"CBSE 2025"},{...r(3,"The hour hand of a clock is 10 cm long. Find the area of the minor sector swept by it between 5 a.m. and 8 a.m. Also find the area of the corresponding major sector. ($\\pi = \\frac{22}7$)",`The hour hand turns 30° per hour, so in 3 hours it turns 90°. **(1)**
Minor sector:
$\\frac{90}{360}\\times\\frac{22}7\\times100 = \\frac{550}7 \\approx 78.57$ cm² **(1)**
Major sector:
$\\frac{22}7\\times100 - \\frac{550}7 = \\frac{1650}7 \\approx 235.71$ cm² **(1)**
Therefore, the minor sector is about 78.57 cm² and the major sector about 235.71 cm².`),src:"CBSE 2025"},e("The hour hand of a clock is 6 cm long. The angle swept by it between 7:20 a.m. and 7:55 a.m. is",["$\\left(\\frac{35}4\\right)°$","$\\left(\\frac{35}2\\right)°$","35°","70°"],"$\\left(\\frac{35}2\\right)°$",`The hour hand turns 30° in 60 minutes, i.e. ½° per minute.
From 7:20 to 7:55 is 35 minutes:
$35\\times\\frac12 = \\frac{35}2$ degrees (17.5°)
The length of the hand does not matter for the angle.
Therefore, the answer is **(b)** $\\left(\\frac{35}2\\right)°$.`,"CBSE 2023"),{...r(3,"A rakhi has a rectangle of length 8 cm and breadth 6 cm inscribed in a circle. Find the area of the region inside the circle but outside the rectangle. ($\\pi = 3.14$)",`The diagonal of a rectangle inscribed in a circle is a diameter:
$\\text{diagonal} = \\sqrt{8^2 + 6^2} = 10$ cm, so r = 5 cm **(1)**
Area of circle:
$3.14\\times25 = 78.5$ cm²
Area of rectangle:
$8\\times6 = 48$ cm² **(1)**
Required area:
$78.5 - 48 = 30.5$ cm² **(1)**
Therefore, the area inside the circle but outside the rectangle is 30.5 cm².`,{value:30.5}),src:"CBSE 2023"},t(`A hill-top playground is a rectangle 14 units long and 7 units wide. A semicircular parking area is attached along one 7-unit side, and two quadrants of radius 2 units are marked inside the playground for special seats. ($\\pi = \\frac{22}7$)
(i) Find the total perimeter of the parking area. (1)
(ii) Find the total area of the parking area and the two quadrants. (2)
(iii) Find the cost of fencing the outer boundary of the playground and parking area at ₹2 per unit. (1)`,`**(i)**
Radius 3.5:
Semicircular arc $= \\frac{22}7\\times3.5 = 11$
Perimeter = arc + diameter $= 11 + 7 = 18$ units
**(ii)**
Parking:
$\\frac12\\times\\frac{22}7\\times3.5^2 = 19.25$
Two quadrants:
$2\\times\\frac14\\times\\frac{22}7\\times4 = \\frac{44}7 \\approx 6.29$
Total ≈ 25.54 sq units
(Alternative part: playground : parking $= 98 : 19.25 = 56 : 11$.)
**(iii)**
Outer boundary $= 14 + 7 + 14 + 11 = 46$ units (the shared 7-unit side is not fenced)
Cost $= 46\\times2 =$ ₹92`,"CBSE 2023"),t(`A stable owner ties each of his four horses with a 7 m rope to a peg at one corner of a square grass field of side 20 m.
(i) Find the area of the field. (1)
(ii) Find the total area that the four horses can graze. (2)
(iii) Find the area of the field left ungrazed. (1)`,`**(i)**
$20\\times20 = 400$ m²
**(ii)**
Each horse grazes a quadrant of radius 7 m; four quadrants make one full circle:
$\\frac{22}7\\times49 = 154$ m²
(Alternative part: with a 10 m rope one horse grazes $\\frac14\\times3.14\\times100 = 78.5$ m².)
**(iii)**
$400 - 154 = 246$ m²`,"CBSE 2024"),t(`A school memento has a flat base ABCD shaped from a right triangle OAB ($\\angle AOB = 90°$): ODCO is a quadrant of radius $OD = OC = 7$ cm, and the sides are extended by $DA = 3$ cm and $CB = 3$ cm so that $OA = OB = 10$ cm. The shaded part ABCD is silver-plated at ₹20 per cm². ($\\pi = \\frac{22}7$)
(i) Find the area of the quadrant ODCO. (1)
(ii) Find the area of $\\triangle AOB$. (1)
(iii) Find the total cost of silver plating the shaded part ABCD. [OR: Find the length of arc CD.] (2)`,`**(i)**
Area of quadrant ODCO:
$\\frac14\\times\\frac{22}7\\times7^2 = 38.5$ cm² **(1)**
**(ii)**
Area of right $\\triangle AOB$:
$\\frac12\\times OA\\times OB = \\frac12\\times10\\times10 = 50$ cm² **(1)**
**(iii)**
Area of shaded part ABCD:
$50 - 38.5 = 11.5$ cm²
Cost of silver plating $= 11.5\\times20 =$ ₹230 **(2)**
(Alternative part: length of arc CD $= \\frac14\\times2\\times\\frac{22}7\\times7 = 11$ cm.)`,"CBSE 2023"),{...r(3,"A circle of diameter 20 cm is equally divided into five sectors. Find the area and perimeter of one of the sectors.",`Radius and central angle:
$r = \\frac{20}{2} = 10$ cm
$\\theta = \\frac{360°}{5} = 72°$ **(½)**
Area of one sector:
$\\frac{72}{360}\\times\\pi\\times10^2 = 20\\pi$ cm² ($\\approx 62.8$ cm² using $\\pi = 3.14$) **(1)**
Arc length:
$\\frac{72}{360}\\times2\\pi\\times10 = 4\\pi$ cm ($\\approx 12.56$ cm) **(1)**
Perimeter of one sector:
$2r + \\text{arc} = (20 + 4\\pi)$ cm ($\\approx 32.56$ cm) **(½)**
Therefore, one sector has area $20\\pi$ cm² and perimeter $(20 + 4\\pi)$ cm.`),src:"CBSE 2026 (also 2024)"},e("If a sector of a circle has an area of $40\\pi$ sq. units and a central angle of $72°$, the radius of the circle is",["200 units","100 units","20 units","$10\\sqrt2$ units"],"$10\\sqrt2$ units",`$\\frac{72}{360}\\times\\pi r^2 = 40\\pi \\Rightarrow \\frac15 r^2 = 40 \\Rightarrow r^2 = 200$
Hence:
$r = \\sqrt{200} = 10\\sqrt2$ units
Therefore, the answer is **(d)** $10\\sqrt2$ units.`,"CBSE 2025"),t(`A brooch is made with silver wire in the form of a circle with diameter 35 mm. The wire is also used in making 5 diameters which divide the circle into 10 equal sectors, with A and B as the endpoints of one sector’s arc and C its midpoint. ($\\pi = \\frac{22}7$)
(i) Find the central angle of each sector. (1)
(ii) Find the length of the arc ACB. (1)
(iii) Find the area of each sector of the brooch. [OR: Find the total length of the silver wire used.] (2)`,`**(i)**
Central angle of each sector:
$\\frac{360°}{10} = 36°$ **(1)**
**(ii)**
Arc ACB is the arc of one sector:
$\\text{length} = \\frac{36}{360}\\times2\\times\\frac{22}7\\times\\frac{35}2 = 11$ mm **(1)**
**(iii)**
Area of each sector:
$\\frac1{10}\\times\\frac{22}7\\times\\left(\\frac{35}2\\right)^2 = 96.25$ mm² **(2)**
(Alternative part: total silver wire $= \\frac{22}7\\times35 + 5\\times35 = 110 + 175 = 285$ mm.)`,"CBSE 2025"),e("An arc of a circle is of length $5\\pi$ cm and the sector it bounds has an area of $20\\pi$ cm². Its radius is",["10 cm","1 cm","5 cm","8 cm"],"8 cm",`Area of sector $= \\frac12\\times l\\times r$:
$20\\pi = \\frac12\\times5\\pi\\times r$
Hence:
$r = \\frac{40\\pi}{5\\pi} = 8$ cm
Therefore, the answer is **(d)** 8 cm.`,"CBSE 2025"),e("If the area of a sector of a circle of radius 36 cm is $54\\pi$ cm², then the length of the corresponding arc of the sector is",["$8\\pi$ cm","$6\\pi$ cm","$4\\pi$ cm","$3\\pi$ cm"],"$3\\pi$ cm",`Area of sector $= \\frac12\\times l\\times r$:
$54\\pi = \\frac12\\times l\\times36 = 18l$
Hence:
$l = \\frac{54\\pi}{18} = 3\\pi$ cm
Therefore, the answer is **(d)** $3\\pi$ cm.`,"CBSE 2025"),e("If an arc subtends an angle of $90°$ at the centre of a circle, then the ratio of its length to the circumference of the circle is",["2 : 3","1 : 4","4 : 1","1 : 3"],"1 : 4",`Arc length $= \\frac{\\theta}{360°}\\times2\\pi r$, so:
$\\frac{\\text{arc length}}{\\text{circumference}} = \\frac{90°}{360°} = \\frac14$, i.e. $1 : 4$.
Therefore, the answer is **(b)** 1 : 4.`,"CBSE 2024"),i("If the circumference of a circle is 176 cm, then its radius is 28 cm.","Circumference $= 2\\pi\\times$ radius of a circle.",0,`• **Assertion:** Using R:
$2\\times\\frac{22}7\\times r = 176 \\Rightarrow r = \\frac{176\\times7}{44} = 28$ cm
A is true.
• **Reason:** R states the exact formula used, so R is true and R is the correct explanation of A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`,"CBSE 2024"),e("In trapezium ABCD with $\\angle C = \\angle D = 90°$ and $\\angle B = 60°$, a shaded sector at vertex A has radius $AP = 3$ cm between sides AB and AD. The area of the shaded region is",["$3\\pi$ cm²","$6\\pi$ cm²","$7\\pi$ cm²","$9\\pi$ cm²"],"$3\\pi$ cm²",`Since $\\angle C = \\angle D = 90°$, sides AD and BC are parallel, so:
$\\angle A + \\angle B = 180° \\Rightarrow \\angle A = 120°$
Area of sector:
$\\frac{120}{360}\\times\\pi\\times3^2 = 3\\pi$ cm²
Therefore, the answer is **(a)** $3\\pi$ cm².`,"CBSE 2024"),e("The area of a semicircle of diameter $d$ is",["$\\frac1{16}\\pi d^2$","$\\frac14\\pi d^2$","$\\frac18\\pi d^2$","$\\frac12\\pi d^2$"],"$\\frac18\\pi d^2$",`Radius $r = \\frac d2$, so:
$\\text{Area of semicircle} = \\frac12\\pi r^2 = \\frac12\\pi\\left(\\frac d2\\right)^2 = \\frac18\\pi d^2$
Therefore, the answer is **(c)** $\\frac18\\pi d^2$.`,"CBSE 2023")],revision:["$C = 2\\pi r$, $A = \\pi r^2$.","Arc $= \\frac{\\theta}{360}2\\pi r$; sector $= \\frac{\\theta}{360}\\pi r^2 = \\frac12lr$.","Major sector = circle − minor sector.","Segment = sector − triangle (60°, 120°: $\\frac{\\sqrt3}4r^2$; 90°: $\\frac12r^2$).","Minute hand 6°/min, hour hand 0.5°/min.","Perimeter of sector = 2r + arc; of segment = chord + arc."],mistakes:["Using the diameter instead of the radius.","Forgetting to double for two wipers.","Using the full circle for an animal tied at a corner (should be a quadrant).","Mixing $\\pi = \\frac{22}7$ and 3.14 within one answer."]};export{o as default};
