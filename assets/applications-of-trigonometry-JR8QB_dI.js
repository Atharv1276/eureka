import{e as a,a as e,b as t,m as o,x as r,c as h,d as n}from"./q-D2xeCbrJ.js";const s={overview:"Trigonometry lets us measure heights and distances we cannot reach: the height of a tower, the width of a river, the distance of a ship from a lighthouse. Every problem reduces to one or two right triangles, using the angle of elevation (looking up) or the angle of depression (looking down) and the exact values of tan 30°, tan 45° and tan 60°.",weightage:'Unit V "Trigonometry" (12 marks shared). Usually one 3-mark or 5-mark problem, sometimes a case study. The current syllabus limits problems to at most two right triangles and angles of 30°, 45° and 60°.',mustKnow:["Line of sight, horizontal level, angle of elevation, angle of depression.","Angle of elevation of B from A = angle of depression of A from B (alternate angles).","Choosing the ratio: tan when height and horizontal distance are involved; sin/cos when the slant length (rope, ladder, string) is involved.","Standard set-ups: one triangle; two triangles sharing a height; two triangles sharing a base; object on top of another (flagstaff on a building).","Adding the observer's eye height when it is given.","Final answers in surd form unless told to use $\\sqrt3 = 1.732$."],blocks:[{k:"tip",t:'**Board scope (CBSE 2026-27 syllabus):** only simple heights-and-distances problems are examined: no more than two right triangles, and angles of elevation or depression of 30°, 45° and 60° only. Problems with a general angle θ (such as "complementary angles of elevation") or with three or more triangles are not in the syllabus, so they are left out.'},{k:"h",t:"1. Angles of elevation and depression"},{k:"def",term:"Line of sight",t:"The line drawn from the eye of an observer to the point on the object being viewed."},{k:"def",term:"Angle of elevation",t:"The angle between the line of sight and the horizontal, when the object is ABOVE the horizontal level through the eye (we raise our head to see it)."},{k:"def",term:"Angle of depression",t:"The angle between the line of sight and the horizontal, when the object is BELOW the horizontal level through the eye (we lower our head to see it)."},{k:"fig",fig:"elevation",caption:"The angle of elevation from the ground to the top of a tower, and the angle of depression from the top back to the ground, are equal because the horizontal lines are parallel (alternate angles)."},{k:"trap",t:"The angle of depression is measured from the HORIZONTAL through the observer's eye, not from the vertical. Transfer it to the ground triangle using alternate angles."},{k:"h",t:"2. Method"},{k:"list",ordered:!0,items:["Draw a neat figure: ground as a horizontal line, towers/buildings as vertical lines, right angles marked.","Mark the given angles and lengths; put the unknown as h or x.","In each right triangle, pick the ratio linking what you know and what you want (usually tan).","Solve the equations (two triangles → two equations, often sharing h or x).","Rationalise surds and state the answer with units; use $\\sqrt3 \\approx 1.732$ only if told."]},{k:"table",head:["θ","30°","45°","60°"],rows:[["tan θ","$\\frac1{\\sqrt3}$","1","$\\sqrt3$"],["sin θ","$\\frac12$","$\\frac1{\\sqrt2}$","$\\frac{\\sqrt3}2$"],["cos θ","$\\frac{\\sqrt3}2$","$\\frac1{\\sqrt2}$","$\\frac12$"]]},{k:"h",t:"3. Standard configurations"},{k:"list",items:["**One triangle:** height $h = d\\tan\\theta$; slant length $L = \\frac{h}{\\sin\\theta}$.","**Moving observer (same line):** elevations α and β (α < β) from points d apart: $h(\\cot\\alpha - \\cot\\beta) = d$. For 30° and 60°: $h = \\frac{\\sqrt3}2d$.","**Object on a building:** elevations of the bottom and the top of a flagstaff/tower from the same point: subtract the two heights.","**Two objects on opposite sides of a road:** distances add up to the road width.","**From a height looking down at two points:** depression angles give two horizontal distances; subtract (same side) or add (opposite sides)."]},{k:"derive",title:"Worked (NCERT example type): flagstaff on a building",steps:["From a point P on the ground, the elevation of the top of a 10 m building is 30°; a flag on the building has its top at an elevation of 45°.","Building: $\\tan30° = \\frac{10}{d} \\Rightarrow d = 10\\sqrt3$ m (distance of P from the building).","Top of flagstaff: $\\tan45° = \\frac{10 + x}{d} \\Rightarrow 10 + x = 10\\sqrt3$.","Flagstaff $x = 10(\\sqrt3 - 1) \\approx 7.32$ m; distance $= 10\\sqrt3 \\approx 17.32$ m."]},{k:"hook",t:'"Up = elevation, down = depression, both from the horizontal; height with distance → tan".'},{k:"h",t:"Method for every heights-and-distances question"},{k:"list",ordered:!0,items:["**Draw a neat figure** with the vertical object, the horizontal ground and the line of sight. The figure itself carries 1 mark in the board.","**Mark the right angle and the given angle** in each right triangle. The angle of depression from A to B equals the angle of elevation from B to A (alternate angles), so transfer it inside the triangle.","**Choose the ratio that links the known side and the unknown side:** usually **tan** (height and distance); use **sin** when the string, ladder or line-of-sight length is involved.","**Write one equation per triangle,** then eliminate the common unknown.","**Keep surds until the last line,** then use $\\sqrt3 = 1.732$ only if asked."]},{k:"table",head:["Standard values to memorise","30°","45°","60°"],rows:[["tan","$\\frac1{\\sqrt3}$","1","$\\sqrt3$"],["sin","$\\frac12$","$\\frac1{\\sqrt2}$","$\\frac{\\sqrt3}2$"],["cos","$\\frac{\\sqrt3}2$","$\\frac1{\\sqrt2}$","$\\frac12$"]]},{k:"table",head:["Board pattern","Key idea"],rows:[["Kite / balloon with a string","height = string × sin θ"],["Flagstaff on a tower","two triangles sharing the same base distance"],["Observer on a building sees a tower","difference in heights = distance × tan (elevation); building height = distance × tan (depression)"],["Car approaching a tower","the change in horizontal distance = distance travelled; use speed = distance/time"],["Shadow lengthens as the Sun goes down","difference of the two shadows = given length"],["Two objects on opposite sides of a tower","add the two distances"]]},{k:"derive",title:"Worked: shadow longer by 40 m",steps:["The shadow of a tower is 40 m longer when the Sun’s altitude is 30° than when it is 60°. Find the height h.","Shadow at 60°: $h\\cot60° = \\frac h{\\sqrt3}$; at 30°: $h\\cot30° = h\\sqrt3$.","$h\\sqrt3 - \\frac h{\\sqrt3} = 40 \\Rightarrow h\\cdot\\frac{3 - 1}{\\sqrt3} = 40 \\Rightarrow h = 20\\sqrt3$ m $\\approx 34.64$ m."]},{k:"derive",title:"Worked: car approaching a tower",steps:["From the top of a tower, the angle of depression of a car changes from 30° to 60° in 6 s as it moves uniformly towards the tower. How much longer will it take to reach the base?","Let the height be h. Distances: at 30°, $h\\sqrt3$; at 60°, $\\frac h{\\sqrt3}$.","Distance covered in 6 s $= h\\sqrt3 - \\frac h{\\sqrt3} = \\frac{2h}{\\sqrt3}$.","Remaining distance $= \\frac h{\\sqrt3}$, which is half of that, so it takes **3 s** more."]},{k:"derive",title:"Worked: kite string",steps:["A kite is at the end of a 60 m string that makes 60° with the ground. Find the height of the kite.","$\\sin60° = \\frac h{60} \\Rightarrow h = 60\\times\\frac{\\sqrt3}2 = 30\\sqrt3 \\approx 51.96$ m."]},{k:"trap",t:"The angle of depression is measured from the HORIZONTAL at the observer’s eye, never from the vertical tower. If the observer is h₁ above the ground, subtract h₁ before using tan for the part above eye level."},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**2 marks:** From a point 15 m from the foot of a vertical tower, the angle of elevation of its top is 60°. Find the height of the tower.","From a point 15 m from its foot, the angle of elevation"],["**2 marks:** A kite is flying at a height of 60 m. The string makes 60° with the ground. Find the length of the string.","string makes 60° with the ground"],["**3 marks:** The angle of elevation of the top of a building from a point on the ground is 30°. On walking 50 m towards the building, it becomes 60°. Find the height of the building.","On walking 50 m towards the building, it becomes 60°"],["**3 marks:** From a point on the ground, the angles of elevation of the bottom and top of a transmission tower fixed on top of a 20 m high building are 45° and 60°. Find the height of the tower.","transmission tower fixed on top of a 20 m high building"],["**3 marks:** From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Find the height of the tower.","From the top of a 7 m high building"],["**3 marks:** From the top of a 75 m high lighthouse, the angles of depression of two ships, one behind the other, are 30° and 45°. Find the distance between the ships.","From the top of a 75 m high lighthouse"],["**3 marks:** Two poles of equal heights stand on either side of an 80 m wide road. From a point between them, the angles of elevation of their tops are 60° and 30°. Find the height of the poles and the distances of the point from them.","Two poles of equal heights stand on either side of an 80 m wide road"],["**3 marks:** A 1.2 m tall girl sees a balloon moving horizontally at a height of 88.2 m. Its angle of elevation from her eyes changes from 60° to 30°. Find the distance travelled by the balloon.","spots a balloon moving with the wind"],["**3 marks:** A straight highway leads to the foot of a tower. The angle of depression of a car changes from 30° to 60° in 6 seconds. How much longer will the car take to reach the foot of the tower?","A straight highway leads to the foot of a tower"],["**5 marks:** A man on the deck of a ship 10 m above water level sees the top of a hill at an elevation of 60° and its base at a depression of 30°. Find the distance of the hill from the ship and the height of the hill.","A man on the deck of a ship 10 m above water level"],["**1–2 marks:** The length of the shadow of a tower is $\\sqrt3$ times its height (or rod : shadow = $1:\\sqrt3$). Find the Sun’s angle of elevation. (2023, 2024)","The ratio of the length of a rod to its shadow is $1 : \\sqrt3$."],["**5 marks:** The angle of elevation of a jet plane or helicopter flying at a constant height changes from 60° (or 45°) to 30° in $t$ seconds. Find the speed of the aircraft. (2024, 2025)","elevation of an airborne helicopter from a point A on the ground is 45°"],["**5 marks:** From the top of a lighthouse or tower, the angles of depression of two ships or cars on **opposite sides** are 30° and 60° (or 45°). Find the height of the lighthouse or distance between them. (2023, 2024, 2025)","Two ships are sailing in the sea on either side of a lighthouse"],["**5 marks:** The angles of depression of the top and the bottom of an 8 m (or 50 m) tall building from the top of a multi-storeyed building or tower are 30° and 45° (or 45° and 60°). Find the height of the tall building and distance between them. (2024, 2025)","multi-storeyed building"],["**4–5 marks:** The angle of elevation of the top of a tower or lighthouse is 60° from the ground and 30° (or 45°) from a point or observation deck $k$ m vertically above it. Find the height and distance. (2023, 2025)","vertical observation deck"]]}],questions:[a("Example",2,"A tower stands vertically on the ground. From a point 15 m from its foot, the angle of elevation of its top is 60°. Find the height of the tower.",`Let the height of the tower be h m.
• Distance from the foot = 15 m
• Angle of elevation = 60°
$\\tan60° = \\frac h{15} \\Rightarrow h = 15\\sqrt3$
Therefore, the height of the tower is $15\\sqrt3$ m.`),a("Example",3,"An electrician has to repair a fault on a 5 m pole, at a point 1.3 m below the top. His ladder is inclined at 60° to the horizontal. What should be the length of the ladder, and how far from the foot of the pole should he place it? ($\\sqrt3 = 1.73$)",`Height to reach:
$5 - 1.3 = 3.7$ m **(½)**
Length of the ladder (L):
$\\sin60° = \\frac{3.7}{L} \\Rightarrow L = \\frac{7.4}{\\sqrt3} \\approx 4.28$ m **(1½)**
Distance from the foot of the pole (d):
$\\tan60° = \\frac{3.7}{d} \\Rightarrow d = \\frac{3.7}{\\sqrt3} \\approx 2.14$ m **(1)**
Therefore, the ladder should be about 4.28 m long, placed about 2.14 m from the foot of the pole.`),a("Example",2,"An observer 1.5 m tall is 28.5 m from a chimney. The angle of elevation of the top of the chimney from his eyes is 45°. What is the height of the chimney?",`Height above eye level:
$28.5\\tan45° = 28.5$ m
Height of the chimney:
$28.5 + 1.5 = 30$ m
Therefore, the height of the chimney is 30 m.`,{value:30}),a("Example",3,"From a point P on the ground, the angle of elevation of the top of a 10 m tall building is 30°. A flag is hoisted at the top, and the angle of elevation of the top of the flagstaff from P is 45°. Find the length of the flagstaff and the distance of the building from P. ($\\sqrt3 = 1.732$)",`Let the distance of the building from P be d m and the length of the flagstaff be x m.
Distance of the building:
$d = \\frac{10}{\\tan30°} = 10\\sqrt3 \\approx 17.32$ m **(1½)**
Length of the flagstaff:
$10 + x = d\\tan45° = 10\\sqrt3 \\Rightarrow x = 10(\\sqrt3 - 1) \\approx 7.32$ m **(1½)**
Therefore, the flagstaff is about 7.32 m long and the building is about 17.32 m from P.`),a("Example",3,"The shadow of a tower on level ground is 40 m longer when the Sun's altitude is 30° than when it is 60°. Find the height of the tower.",`Let the shorter shadow be x and the height of the tower be h.
$h = x\\sqrt3$
$h = \\frac{x + 40}{\\sqrt3}$ **(1½)**
Equating h:
$3x = x + 40 \\Rightarrow x = 20$
$h = 20\\sqrt3$ m **(1½)**
Therefore, the height of the tower is $20\\sqrt3$ m.`),a("Example",3,"The angles of depression of the top and the bottom of an 8 m tall building from the top of a multi-storeyed building are 30° and 45°. Find the height of the multi-storeyed building and the distance between the two buildings.",`Let the multi-storeyed building be $H$ m high and the distance between the buildings be $d$ m.
By alternate angles, the angles of elevation to the top of the tall building are $30°$ (from the top of the $8$ m building) and $45°$ (from its bottom). **(½)**
From the bottom ($45°$):
$\\tan45° = \\frac Hd \\Rightarrow H = d$ **(½)**
From the top ($30°$):
$\\tan30° = \\frac{H - 8}d \\Rightarrow \\frac1{\\sqrt3} = \\frac{H - 8}H$
$H\\left(1 - \\frac1{\\sqrt3}\\right) = 8$ **(1)**
$H = \\frac{8\\sqrt3}{\\sqrt3 - 1} = \\frac{8\\sqrt3(\\sqrt3 + 1)}{3 - 1} = 4\\sqrt3(\\sqrt3 + 1) = 4(3 + \\sqrt3)$ m
Distance $d = 4(3 + \\sqrt3)$ m **(1)**
Therefore, the multi-storeyed building is $4(3 + \\sqrt3)$ m high and the distance between the buildings is $4(3 + \\sqrt3)$ m.`),a("Example",3,"From a point on a bridge across a river, the angles of depression of the banks on opposite sides are 30° and 45°. If the bridge is 3 m above the water, find the width of the river.",`By alternate angles, the angles of elevation from the two banks to the point on the bridge are $30°$ and $45°$.
Let their horizontal distances from the foot of the perpendicular be $x$ m and $y$ m. **(1)**
$\\tan30° = \\frac3x \\Rightarrow x = 3\\sqrt3$ m
$\\tan45° = \\frac3y \\Rightarrow y = 3$ m **(1)**
Width of the river:
$x + y = 3\\sqrt3 + 3 = 3(1 + \\sqrt3)$ m **(1)**
Therefore, the width of the river is $3(1 + \\sqrt3)$ m.`),e("9.1 Q1",2,"A circus artist climbs a 20 m long rope, tightly stretched and tied from the top of a vertical pole to the ground. The rope makes 30° with the ground. Find the height of the pole.",`Let the height of the pole be h m.
• Length of the rope = 20 m
• Angle with the ground = 30°
$\\sin30° = \\frac h{20} \\Rightarrow h = 10$
Therefore, the height of the pole is 10 m.`,{value:10}),e("9.1 Q2",3,"A tree breaks due to a storm and the broken part bends so that its top touches the ground, making 30° with it. The distance between the foot of the tree and the point where the top touches the ground is 8 m. Find the height of the tree.",`Standing part:
$AB = 8\\tan30° = \\frac8{\\sqrt3}$ **(1)**
Broken part:
$AC = \\frac8{\\cos30°} = \\frac{16}{\\sqrt3}$ **(1)**
Height of the tree $= AB + AC$:
$\\frac{24}{\\sqrt3} = 8\\sqrt3$ m **(1)**
Therefore, the height of the tree is $8\\sqrt3$ m.`),e("9.1 Q3",3,"A contractor plans two slides: for children below 5 years, the top is at 1.5 m and the slide is inclined at 30°; for elder children, the top is at 3 m and the slide is inclined at 60°. Find the length of each slide.",`Let the length of each slide be L.
Small slide:
$\\sin30° = \\frac{1.5}{L} \\Rightarrow L = 3$ m **(1½)**
Large slide:
$\\sin60° = \\frac3{L} \\Rightarrow L = \\frac6{\\sqrt3} = 2\\sqrt3$ m **(1½)**
Therefore, the slides are 3 m and $2\\sqrt3$ m long.`),e("9.1 Q4",2,"The angle of elevation of the top of a tower from a point on the ground 30 m from its foot is 30°. Find the height of the tower.",`Let the height of the tower be $h$ m.
In the right triangle:
$\\tan30° = \\frac h{30}$ **(1)**
$\\frac1{\\sqrt3} = \\frac h{30} \\Rightarrow h = \\frac{30}{\\sqrt3} = \\frac{30\\sqrt3}3 = 10\\sqrt3$ m **(1)**
Hence, the height of the tower is $10\\sqrt3$ m.`),e("9.1 Q5",2,"A kite is flying at a height of 60 m. The string makes 60° with the ground (assume no slack). Find the length of the string.",`Let the length of the string be $L$ m.
Since the height is opposite to $60°$ and the string is the hypotenuse:
$\\sin60° = \\frac{60}{L}$ **(1)**
$\\frac{\\sqrt3}2 = \\frac{60}{L} \\Rightarrow L = \\frac{120}{\\sqrt3} = \\frac{120\\sqrt3}3 = 40\\sqrt3$ m **(1)**
Hence, the length of the string is $40\\sqrt3$ m.`),e("9.1 Q6",3,"A 1.5 m tall boy stands some distance from a 30 m tall building. The angle of elevation from his eyes to the top increases from 30° to 60° as he walks towards the building. Find the distance he walked.",`Height of the building above eye level:
$30 - 1.5 = 28.5$ m
Let the initial and final horizontal distances from the building be $x$ m and $y$ m. **(½)**
$\\tan30° = \\frac{28.5}x \\Rightarrow x = 28.5\\sqrt3$ m
$\\tan60° = \\frac{28.5}y \\Rightarrow y = \\frac{28.5}{\\sqrt3}$ m **(1½)**
Distance walked:
$x - y = 28.5\\left(\\sqrt3 - \\frac1{\\sqrt3}\\right) = 28.5\\cdot\\frac2{\\sqrt3} = \\frac{57}{\\sqrt3} = 19\\sqrt3$ m **(1)**
Therefore, the boy walked $19\\sqrt3$ m.`),e("9.1 Q7",3,"From a point on the ground, the angles of elevation of the bottom and top of a transmission tower fixed on top of a 20 m high building are 45° and 60°. Find the height of the tower.",`Let the distance of the point from the building be d and the height of the tower be h.
Distance:
$d = \\frac{20}{\\tan45°} = 20$ m **(1)**
Top of the tower:
$20 + h = 20\\tan60° = 20\\sqrt3$ **(1)**
$h = 20(\\sqrt3 - 1)$ m **(1)**
Therefore, the height of the tower is $20(\\sqrt3 - 1)$ m.`),e("9.1 Q8",3,"A statue 1.6 m tall stands on a pedestal. From a point on the ground, the angle of elevation of the top of the statue is 60° and of the top of the pedestal 45°. Find the height of the pedestal.",`Let the height of the pedestal be h and the distance of the point be d.
From the 45° angle:
$d = h$ **(1)**
From the 60° angle:
$h + 1.6 = h\\sqrt3$ **(1)**
$h = \\frac{1.6}{\\sqrt3 - 1} = 0.8(\\sqrt3 + 1)$ m **(1)**
Therefore, the height of the pedestal is $0.8(\\sqrt3 + 1)$ m.`),e("9.1 Q9",3,"The angle of elevation of the top of a building from the foot of a tower is 30°, and the angle of elevation of the top of the tower from the foot of the building is 60°. If the tower is 50 m high, find the height of the building.",`Let the distance between the tower and the building be $d$ m and the height of the building be $h$ m.
From the foot of the building:
$\\tan60° = \\frac{50}d \\Rightarrow d = \\frac{50}{\\sqrt3} = \\frac{50\\sqrt3}3$ m **(1½)**
From the foot of the tower:
$\\tan30° = \\frac hd \\Rightarrow h = \\frac{50}{\\sqrt3}\\cdot\\frac1{\\sqrt3} = \\frac{50}3 = 16\\frac23$ m **(1½)**
Hence, the height of the building is $16\\frac23$ m.`),e("9.1 Q10",3,"Two poles of equal heights stand on either side of an 80 m wide road. From a point between them on the road, the angles of elevation of their tops are 60° and 30°. Find the height of the poles and the distances of the point from them.",`Let the height of each pole be $h$ m and the point be $x$ m from the first pole (so $(80 - x)$ m from the second).
$\\tan60° = \\frac hx \\Rightarrow h = x\\sqrt3$
$\\tan30° = \\frac h{80 - x} \\Rightarrow h = \\frac{80 - x}{\\sqrt3}$ **(1)**
Equating $h$:
$x\\sqrt3 = \\frac{80 - x}{\\sqrt3} \\Rightarrow 3x = 80 - x \\Rightarrow x = 20$ m **(1)**
Height of each pole $= 20\\sqrt3$ m; distances from the poles are $20$ m and $60$ m. **(1)**
Therefore, each pole is $20\\sqrt3$ m high, and the point is 20 m and 60 m from the poles.`),e("9.1 Q11",3,"A TV tower stands vertically on a bank of a canal. From a point on the other bank directly opposite the tower, the angle of elevation of its top is 60°. From another point 20 m away from this point, on the line joining it to the foot of the tower, the angle of elevation is 30°. Find the height of the tower and the width of the canal.",`Let the height of the tower be $h$ m and the width of the canal be $x$ m.
From the two points:
$\\tan60° = \\frac hx \\Rightarrow h = x\\sqrt3$
$\\tan30° = \\frac h{x + 20} \\Rightarrow h = \\frac{x + 20}{\\sqrt3}$ **(1)**
Equating $h$:
$x\\sqrt3 = \\frac{x + 20}{\\sqrt3} \\Rightarrow 3x = x + 20 \\Rightarrow x = 10$ m **(1)**
Hence, the width of the canal is $10$ m and the height of the tower is $10\\sqrt3$ m. **(1)**`),e("9.1 Q12",3,"From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Find the height of the tower.",`Let the horizontal distance between the building and the tower be $d$ m.
By alternate angles, the angle of elevation from the foot of the tower to the top of the building is $45°$:
$\\tan45° = \\frac7d \\Rightarrow d = 7$ m **(1)**
Let the height of the tower above the building’s level be $h$ m:
$\\tan60° = \\frac h7 \\Rightarrow h = 7\\sqrt3$ m **(1)**
Total height of the cable tower:
$7 + 7\\sqrt3 = 7(\\sqrt3 + 1)$ m **(1)**
Therefore, the height of the tower is $7(\\sqrt3 + 1)$ m.`),e("9.1 Q13",3,"From the top of a 75 m high lighthouse, the angles of depression of two ships are 30° and 45°. If one ship is exactly behind the other on the same side of the lighthouse, find the distance between the two ships.",`By alternate angles, the angles of elevation of the top of the lighthouse from the nearer and farther ships are $45°$ and $30°$.
Let their distances from the lighthouse foot be $x$ m and $y$ m. **(1)**
Nearer ship:
$\\tan45° = \\frac{75}x \\Rightarrow x = 75$ m
Farther ship:
$\\tan30° = \\frac{75}y \\Rightarrow y = 75\\sqrt3$ m **(1)**
Distance between the two ships:
$y - x = 75\\sqrt3 - 75 = 75(\\sqrt3 - 1)$ m **(1)**
Therefore, the ships are $75(\\sqrt3 - 1)$ m apart.`),e("9.1 Q14",3,"A 1.2 m tall girl spots a balloon moving with the wind in a horizontal line at a height of 88.2 m. The angle of elevation of the balloon from her eyes is 60° at one instant and 30° after some time. Find the distance travelled by the balloon.",`Height above eye level:
$88.2 - 1.2 = 87$ m **(½)**
Horizontal distances of the balloon at 60° and 30°:
$\\frac{87}{\\sqrt3} = 29\\sqrt3$ and $87\\sqrt3$ **(1½)**
Distance travelled:
$87\\sqrt3 - 29\\sqrt3 = 58\\sqrt3$ m **(1)**
Therefore, the balloon travelled $58\\sqrt3$ m.`),e("9.1 Q15",3,"A straight highway leads to the foot of a tower. A man at the top observes a car at an angle of depression of 30°, approaching the foot with uniform speed. Six seconds later, the angle of depression is 60°. Find the time taken by the car to reach the foot of the tower from this point.",`Let the tower height be $h$ m.
By alternate angles, the car’s angles of elevation at the two positions are $30°$ and $60°$, so its distances from the foot are:
$x = \\frac h{\\tan30°} = h\\sqrt3$ m
$y = \\frac h{\\tan60°} = \\frac h{\\sqrt3}$ m **(1)**
Distance covered in $6$ s:
$x - y = h\\sqrt3 - \\frac h{\\sqrt3} = \\frac{2h}{\\sqrt3}$ m
Uniform speed:
$\\frac{2h}{6\\sqrt3} = \\frac h{3\\sqrt3}$ m/s **(1)**
Time to cover the remaining distance $\\frac h{\\sqrt3}$ m:
$\\frac{h/\\sqrt3}{h/(3\\sqrt3)} = 3$ s **(1)**
Therefore, the car takes 3 seconds to reach the foot of the tower.`,{value:3}),t(3,"From the top of a 50 m high tower, the angles of depression of the top and the bottom of a pole standing on the same level ground are 30° and 45° respectively. Find the height of the pole.",`Let the distance between the tower and the pole be d and the pole be p m high.
Bottom (45°):
$\\tan45° = \\frac{50}d \\Rightarrow d = 50$ m **(1)**
Top (30°): the drop from the top of the tower to the top of the pole is $50 - p$, so:
$\\tan30° = \\frac{50 - p}{50} \\Rightarrow 50 - p = \\frac{50}{\\sqrt3}$ **(1)**
$p = 50 - \\frac{50\\sqrt3}3 = \\frac{50(3 - \\sqrt3)}3 \\approx 21.13$ m **(1)**
Therefore, the height of the pole is about 21.13 m.`,{tip:"Both angles of depression are measured down from the same horizontal at the top of the tower."}),o("The angle of depression of a car from a 25 m high tower is 45°. The distance of the car from the tower is",["25 m","$25\\sqrt3$ m","$\\frac{25}{\\sqrt3}$ m","50 m"],"25 m",`The angle of depression equals the angle of elevation from the car:
$\\tan45° = \\frac{25}d$
$1 = \\frac{25}d \\Rightarrow d = 25$ m
Therefore, the answer is **(a)** 25 m.`,"Exemplar-style"),o("If the height of a pole and the length of its shadow are equal, the Sun's elevation is",["30°","45°","60°","90°"],"45°",`$\\tan\\theta = \\frac{\\text{height}}{\\text{shadow}} = 1$ (they are equal)
So $\\theta = 45°$.
Therefore, the answer is **(b)** 45°.`,"Exemplar-style"),o("The angle of elevation of the top of a 30 m tower from a point 30√3 m from its foot is",["30°","45°","60°","90°"],"30°",`$\\tan\\theta = \\frac{\\text{height}}{\\text{distance}} = \\frac{30}{30\\sqrt3} = \\frac1{\\sqrt3} \\Rightarrow \\theta = 30°$
Therefore, the answer is **(a)** 30°.`,"Exemplar-style"),r(2,"If the length of the shadow of a tower is increasing, is the angle of elevation of the Sun also increasing? Justify.",`No.
$\\tan\\theta = \\frac{\\text{height}}{\\text{shadow}}$
With fixed height, a longer shadow means a smaller tan θ.
Therefore, the angle of elevation is decreasing.`),r(2,"A ladder rests against a vertical wall at 60° with the ground. Its foot is 2.5 m from the wall. Find the length of the ladder.",`Let the length of the ladder be L.
The ladder L is the hypotenuse and 2.5 m is the side adjacent to the 60° angle:
$\\cos60° = \\frac{2.5}L$ **(1)**
$\\frac12 = \\frac{2.5}L \\Rightarrow L = 5$ m **(1)**
Therefore, the ladder is 5 m long.`,{value:5}),o("A ladder 10 m long reaches a window 5 m above the ground. The ladder makes an angle with the ground of",["30°","45°","60°","90°"],"30°",`The ladder is the hypotenuse; the height is opposite the angle.
$\\sin\\theta = \\frac5{10} = \\frac12 \\Rightarrow \\theta = 30°$
Therefore, the answer is **(a)** 30°.`),o("The ratio of the length of a rod to its shadow is $1 : \\sqrt3$. The Sun's angle of elevation is",["30°","45°","60°","90°"],"30°",`$\\tan\\theta = \\frac{\\text{rod}}{\\text{shadow}} = \\frac1{\\sqrt3} \\Rightarrow \\theta = 30°$
Therefore, the answer is **(a)** 30°.`),o("From the top of a 60 m cliff, the angle of depression of a boat is 60°. The distance of the boat from the foot of the cliff is",["$20\\sqrt3$ m","$60\\sqrt3$ m","60 m","30 m"],"$20\\sqrt3$ m",`$\\tan60° = \\frac{60}d \\Rightarrow \\sqrt3 = \\frac{60}d$
$d = \\frac{60}{\\sqrt3} = \\frac{60\\sqrt3}3 = 20\\sqrt3$ m
Therefore, the answer is **(a)** $20\\sqrt3$ m.`),o("As an observer walks towards a tower, the angle of elevation of its top",["decreases","increases","stays the same","first increases then decreases"],"increases",`$\\tan\\theta = \\frac hd$
As you walk closer, $d$ gets smaller, so $\\tan\\theta$ — and θ — gets **bigger**: the angle **increases**.
Therefore, the answer is **(b)** increases.`),h("The angle of elevation of the top of a tower from a point equals the angle of depression of that point from the top.","The two angles are alternate angles between parallel horizontal lines.",0,`• The horizontal line at the observer and the one at the top of the tower are **parallel**, and the line of sight cuts both.
• **Assertion:** The angle of elevation and the angle of depression are **alternate angles**, so they are equal. A is true.
• **Reason:** R is true, and R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),h("If a 50 m tower casts a 50√3 m shadow, the Sun's altitude is 60°.","$\\tan60° = \\sqrt3$.",3,`• **Assertion:** $\\tan\\theta = \\frac{50}{50\\sqrt3} = \\frac1{\\sqrt3}$, so θ = 30°. A is false.
• **Reason:** $\\tan60° = \\sqrt3$. R is true.
Therefore, the answer is **(d)** A is false but R is true.`),t(2,"A tower is $100\\sqrt3$ m high. Find the angle of elevation of its top from a point 100 m away from its foot.",`Let the angle of elevation be $\\theta$.
In the right triangle:
$\\tan\\theta = \\frac{100\\sqrt3}{100}$ **(1)**
$\\tan\\theta = \\sqrt3 \\Rightarrow \\theta = 60°$ **(1)**
Hence, the angle of elevation of the top is $60°$.`,{value:60}),t(3,"The angle of elevation of the top of a building from a point on the ground is 30°. On walking 50 m towards the building, it becomes 60°. Find the height of the building.",`Let the height of the building be $h$ m and the remaining distance after walking $50$ m be $x$ m.
From the two right triangles:
$\\tan60° = \\frac hx \\Rightarrow x = \\frac h{\\sqrt3}$
$\\tan30° = \\frac h{x + 50} \\Rightarrow x + 50 = h\\sqrt3$ **(1½)**
Substituting $x$:
$h\\sqrt3 - \\frac h{\\sqrt3} = 50 \\Rightarrow h\\cdot\\frac{3 - 1}{\\sqrt3} = 50 \\Rightarrow \\frac{2h}{\\sqrt3} = 50$ **(1)**
$h = 25\\sqrt3$ m **(½)**
Hence, the height of the building is $25\\sqrt3$ m.`),t(5,"From a point on the ground, the angles of elevation of the bottom and the top of a 10 m flagstaff fixed on the top of a tower are 30° and 60°. Find the height of the tower and the distance of the point from the tower. ($\\sqrt3 = 1.732$)",`Let the height of the tower be h and the distance of the point be d.
$\\tan30° = \\frac hd \\Rightarrow d = h\\sqrt3$ **(1½)**
$\\tan60° = \\frac{h + 10}d \\Rightarrow h + 10 = \\sqrt3\\cdot h\\sqrt3 = 3h$ **(1½)**
$h = 5$ m
$d = 5\\sqrt3 \\approx 8.66$ m **(2)**
Therefore, the tower is 5 m high and the point is about 8.66 m from the tower.`),t(5,"A man on the deck of a ship 10 m above water level observes the angle of elevation of the top of a hill as 60° and the angle of depression of its base as 30°. Find the distance of the hill from the ship and the height of the hill.",`Let the distance of the hill from the ship be d.
Depression 30° to the base:
$d = \\frac{10}{\\tan30°} = 10\\sqrt3$ m **(2)**
Elevation 60°:
$\\text{Height above deck} = d\\tan60° = 10\\sqrt3\\cdot\\sqrt3 = 30$ m **(2)**
Height of the hill:
$30 + 10 = 40$ m **(1)**
Therefore, the hill is 40 m high and its distance from the ship is $10\\sqrt3$ m.`),n(`A group of students measure the height of their school's flagpole. Standing 20 m from its base, a student (eye level 1.5 m) sees the top at an elevation of 45°.
(i) Find the height of the flagpole. (1)
(ii) If she walks back until the elevation is 30°, how far is she from the pole? (2)
(iii) How far did she walk? (1)`,`**(i)**
$20\\tan45° + 1.5 = 21.5$ m
**(ii)**
Height above eye level = 20 m:
$d = 20\\sqrt3$ m ≈ 34.64 m
**(iii)**
$20\\sqrt3 - 20 = 20(\\sqrt3 - 1) \\approx 14.64$ m`),n(`A lighthouse 50 m tall stands on the shore, its base at sea level. A boat is approaching the shore. The angle of depression of the boat from the top of the lighthouse changes from 30° to 60°.
(i) Find the initial distance of the boat from the foot of the lighthouse. (1)
(ii) Find the final distance. (1)
(iii) How far did the boat move? (2)`,`**(i)**
By alternate angles, the initial angle of elevation is $30°$. Let the initial distance be $x$ m:
$\\tan30° = \\frac{50}x \\Rightarrow x = 50\\sqrt3$ m **(1)**
**(ii)**
At $60°$ depression (elevation $60°$), let the final distance be $y$ m:
$\\tan60° = \\frac{50}y \\Rightarrow y = \\frac{50}{\\sqrt3} = \\frac{50\\sqrt3}3$ m **(1)**
**(iii)**
Distance moved by the boat:
$x - y = 50\\sqrt3 - \\frac{50\\sqrt3}3$ **(1)**
$= \\frac{100\\sqrt3}3 \\approx 57.73$ m **(1)**`),o("A ladder 14 m long leans against a wall. If the foot of the ladder is 7 m from the wall, then the angle of elevation of the top of the wall is",["15°","30°","45°","60°"],"60°",`The foot of the ladder is adjacent to the angle of elevation $\\theta$, and the ladder is the hypotenuse.
$\\cos\\theta = \\frac{7}{14} = \\frac{1}{2} \\Rightarrow \\theta = 60°$
Therefore, the answer is **(d)** 60°.`,"CBSE 2025"),{...h("A ladder leaning against a wall stands at a horizontal distance of 6 m from the wall. If the height of the wall up to which the ladder reaches is 8 m, then the length of the ladder is 10 m.","The ladder makes an angle of 60° with the ground.",2,`• **Assertion:** By Pythagoras’ theorem, length $= \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$ m. A is true.
• **Reason:** For the ground angle $\\theta$, $\\tan\\theta = \\frac{8}{6} = \\frac{4}{3} \\neq \\sqrt{3}$ (since $\\tan60° = \\sqrt{3}$). R is false.
Therefore, the answer is **(c)** A is true but R is false.`),src:"CBSE 2025"},{...n(`From the top $B$ of a $50$ m high lighthouse $AB$ ($A$ at the base on sea level), the angles of depression of an approaching ship are observed to be $30°$ at $P$ and $45°$ at $Q$.
(i) Find the distance $AQ$ of the ship from the base when it is at $Q$ (angle of depression $45°$). (1)
(ii) Find the measures of $\\angle PBA$ and $\\angle QBA$. (1)
(iii) Find the distance travelled by the ship between $P$ and $Q$, OR if it takes $10$ minutes to travel from $Q$ to $A$, calculate its speed in km/h. (2)`,`**(i)**
By alternate angles, $\\angle AQB = 45°$. In right $\\triangle ABQ$:
$\\tan45° = \\frac{50}{AQ} \\Rightarrow AQ = 50$ m **(1)**
**(ii)**
$\\angle PBA = 90° - 30° = 60°$
$\\angle QBA = 90° - 45° = 45°$ **(1)**
**(iii)**
In right $\\triangle ABP$, $\\angle APB = 30°$, so:
$\\tan30° = \\frac{50}{AP} \\Rightarrow AP = 50\\sqrt3$ m
$PQ = AP - AQ = 50\\sqrt3 - 50 = 50(\\sqrt3 - 1)$ m **(2)**
**OR**
From $Q$ to $A$:
• Distance $= 50$ m $= 0.05$ km
• Time $= 10$ min $= \\frac16$ h
$\\text{Speed} = \\frac{0.05}{1/6} = 0.3$ km/h **(2)**`),src:"CBSE 2025"},{...t(5,"The angle of elevation of an airborne helicopter from a point A on the ground is 45°. After a flight of 15 seconds, the angle of elevation of the helicopter changes to 30°. If the helicopter is flying at a constant height of 2000 m, find the speed of the helicopter. (Take $\\sqrt3 = 1.732$)",`Let $P$ and $Q$ be the two positions of the helicopter at height $2000$ m above ground points $B$ and $C$ respectively. **(½)**
In right $\\triangle ABP$:
$\\tan45° = \\frac{2000}{AB} \\Rightarrow AB = 2000$ m **(1)**
In right $\\triangle ACQ$:
$\\tan30° = \\frac{2000}{AC} \\Rightarrow \\frac1{\\sqrt3} = \\frac{2000}{AC} \\Rightarrow AC = 2000\\sqrt3$ m **(1½)**
Horizontal distance flown in $15$ s:
$BC = AC - AB = 2000(\\sqrt3 - 1) = 2000(1.732 - 1) = 1464$ m **(1)**
Speed of the helicopter:
$\\frac{1464}{15} = 97.6$ m/s (or $351.36$ km/h) **(1)**
Therefore, the speed of the helicopter is 97.6 m/s (351.36 km/h).`),src:"CBSE 2025 (also 2024)"},{...t(5,"Two ships are sailing in the sea on either side of a lighthouse. The angles of depression to the two ships as observed from the top of the lighthouse are 60° and 45°, respectively. If the distance between the ships is $100\\left(\\frac{1 + \\sqrt3}{\\sqrt3}\\right)$ m, find the height of the lighthouse.",`Let the height of the lighthouse be $h$ m and the horizontal distances of the two ships from its foot be $x$ m and $y$ m.
By alternate angles, their angles of elevation to the top are $60°$ and $45°$. **(1)**
$\\tan60° = \\frac hx \\Rightarrow x = \\frac h{\\sqrt3}$ m
$\\tan45° = \\frac hy \\Rightarrow y = h$ m **(2)**
Distance between the ships:
$x + y = h\\left(\\frac{1}{\\sqrt3} + 1\\right) = h\\left(\\frac{1 + \\sqrt3}{\\sqrt3}\\right)$ **(1)**
Equating this to $100\\left(\\frac{1 + \\sqrt3}{\\sqrt3}\\right)$:
$h = 100$ m **(1)**
Hence, the height of the lighthouse is $100$ m.`,{value:100}),src:"CBSE 2025"},{...t(5,"Two pillars are standing on either side of an 80 m wide road. Height of one pillar is 20 m more than the height of the other pillar. From a point on the road between the pillars, the angle of elevation of the higher pillar is 60°, whereas that of the other pillar is 30°. Find the position of the point between the pillars and the height of each pillar. (Use $\\sqrt3 = 1.73$)",`Let the shorter pillar be $h$ m high, so the higher pillar is $(h + 20)$ m high.
Let the point on the road be $x$ m from the foot of the higher pillar and $(80 - x)$ m from the shorter pillar. **(1)**
In the two right triangles:
$\\tan60° = \\frac{h + 20}x \\Rightarrow h + 20 = x\\sqrt3$
$\\tan30° = \\frac h{80 - x} \\Rightarrow h = \\frac{80 - x}{\\sqrt3}$ **(1½)**
Subtracting:
$20 = x\\sqrt3 - \\frac{80 - x}{\\sqrt3}$
$20\\sqrt3 = 3x - 80 + x$
$4x = 80 + 20\\sqrt3 \\Rightarrow x = 20 + 5\\sqrt3$ **(1)**
With $\\sqrt3 = 1.73$:
$x = 20 + 5(1.73) = 28.65$ m from the higher pillar
$80 - 28.65 = 51.35$ m from the shorter pillar **(½)**
Heights:
$h + 20 = x\\sqrt3 = (20 + 5\\sqrt3)\\sqrt3 = 20\\sqrt3 + 15 = 20(1.73) + 15 = 49.6$ m
Shorter pillar $h = 49.6 - 20 = 29.6$ m **(1)**
Therefore, the point is 28.65 m from the higher pillar (51.35 m from the shorter), and the pillars are 49.6 m and 29.6 m high.`),src:"CBSE 2023"},{...n(`AB is an elevated water tank and CD is a nearby multistorey building 54 m away from it ($AC = 54$ m on the ground). From a window $W$ on the building at height $d = AX$ above the ground ($WX \\parallel AC$ with $X$ on $AB$), the angle of elevation of top $B$ is $45°$ and the angle of depression of foot $A$ is $30°$. Let $BX = h$, $BW = x$, and $AW = y$.
(i) Write a relation between $d$ and $y$. (1)
(ii) Determine the value of $h$. (1)
(iii) Determine the height $AB$ of the water tank, OR find the value of $x$ and the height $d$ of the window above ground level. (2)`,`**(i)**
By alternate angles, $\\angle XWA = 30°$ (depression) in right $\\triangle WXA$, so:
$\\sin30° = \\frac dy \\Rightarrow \\frac12 = \\frac dy \\Rightarrow y = 2d$ **(1)**
**(ii)**
In right $\\triangle WXB$ ($WX = AC = 54$ m):
$\\tan45° = \\frac h{54} \\Rightarrow h = 54$ m **(1)**
**(iii)**
In right $\\triangle WXA$:
$\\tan30° = \\frac d{54} \\Rightarrow d = \\frac{54}{\\sqrt3} = 18\\sqrt3$ m
Height of tank:
$AB = h + d = 54 + 18\\sqrt3 = 18(3 + \\sqrt3)$ m **(2)**
**OR**
In $\\triangle WXB$:
$\\cos45° = \\frac{54}x \\Rightarrow x = 54\\sqrt2$ m
Height of the window above ground:
$d = 54\\tan30° = 18\\sqrt3$ m **(2)**`),src:"CBSE 2026"},{...t(5,"One observer estimates the angle of elevation to the basket of a hot air balloon to be 60°, while another observer 100 m away on the same side on level ground estimates the angle of elevation to be 30°. Find: (a) the height of the basket from the ground, (b) the slant distance of the basket from the first observer’s eye, and (c) the horizontal distance of the second observer from the basket.",`Let the height of the basket be $h$ m and the horizontal distances of the first and second observers from the vertical through the basket be $x_1$ m and $x_2$ m ($x_2 - x_1 = 100$). **(1)**
In the two right triangles:
$\\tan60° = \\frac h{x_1} \\Rightarrow x_1 = \\frac h{\\sqrt3}$
$\\tan30° = \\frac h{x_2} \\Rightarrow x_2 = h\\sqrt3$ **(1)**
**(a)**
$x_2 - x_1 = 100 \\Rightarrow h\\sqrt3 - \\frac h{\\sqrt3} = 100 \\Rightarrow \\frac{2h}{\\sqrt3} = 100 \\Rightarrow h = 50\\sqrt3$ m **(1)**
**(b)**
Slant distance from first observer’s eye:
$\\sin60° = \\frac{50\\sqrt3}{L} \\Rightarrow L = 100$ m **(1)**
**(c)**
Horizontal distance of second observer:
$x_2 = h\\sqrt3 = 50\\sqrt3\\cdot\\sqrt3 = 150$ m **(1)**`),src:"CBSE 2023"},{...n(`Amrita stood at point $A$ on the ground near a lighthouse $CE$ ($E$ on the ground) and measured the angle of elevation $\\angle CAE = 60°$. She then climbed a vertical observation deck $AB = 40$ m ($BD \\parallel AE$, $D$ on $CE$, $CD = h$), where the angle of elevation $\\angle CBD = 45°$.
(i) Express $BD$ in terms of $h$. (1)
(ii) Find $BC$ in terms of $h$. (1)
(iii) Find the height $CE$ of the lighthouse (use $\\sqrt3 = 1.73$), OR find distance $AE$ if $AC = 100$ m. (2)`,`**(i)**
In right $\\triangle BDC$:
$\\tan45° = \\frac{CD}{BD} = \\frac h{BD} \\Rightarrow BD = h$ m **(1)**
**(ii)**
In right $\\triangle BDC$:
$\\sin45° = \\frac h{BC} \\Rightarrow BC = h\\sqrt2$ m **(1)**
**(iii)**
Since $AE = BD = h$ and $CE = h + 40$, in right $\\triangle AEC$:
$\\tan60° = \\frac{h + 40}h \\Rightarrow h\\sqrt3 = h + 40$
$h = \\frac{40}{\\sqrt3 - 1} = 20(\\sqrt3 + 1) \\approx 20(2.73) = 54.6$ m
$CE = 54.6 + 40 = 94.6$ m **(2)**
**OR**
If $AC = 100$ m:
$\\cos60° = \\frac{AE}{AC} \\Rightarrow AE = 100\\times\\frac12 = 50$ m **(2)**`),src:"CBSE 2025"},{...t(5,"A kite is flying at a height of 60 m above the ground level. Ravi, standing on the roof of a house, is holding the string straight and observes the angle of elevation of the kite as 30°. From the bottom of the same building, the angle of elevation of the kite is 45°. Find the length of the string and the height of the roof from the ground. (Use $\\sqrt3 = 1.73$)",`Let the height of the roof be $h$ m and the horizontal distance from the building to the point directly below the kite be $d$ m. **(1)**
From the bottom of the building ($45°$):
$\\tan45° = \\frac{60}d \\Rightarrow d = 60$ m **(1)**
From the roof, the vertical height of the kite above roof level is $(60 - h)$ m, so:
$\\tan30° = \\frac{60 - h}{60} \\Rightarrow 60 - h = \\frac{60}{\\sqrt3} = 20\\sqrt3$ m **(1)**
Height of the roof from the ground:
$h = 60 - 20\\sqrt3 = 60 - 20(1.73) = 25.4$ m **(1)**
Length of the string $L$:
$\\sin30° = \\frac{60 - h}L \\Rightarrow \\frac12 = \\frac{20\\sqrt3}L \\Rightarrow L = 40\\sqrt3 = 40(1.73) = 69.2$ m **(1)**
Therefore, the string is 69.2 m long and the roof is 25.4 m above the ground.`),src:"CBSE 2026"}],revision:["Elevation: object above eye level; depression: below; both from the horizontal.","Elevation from A = depression from B (alternate angles).","tan for height & horizontal distance; sin/cos for slant lengths.","Moving observer 30° → 60° over d: $h = \\frac{\\sqrt3}2 d$.","Add eye height; subtract heights for objects on top of buildings.","Board limits: at most two right triangles; angles only 30°, 45°, 60°."],mistakes:["Measuring the angle of depression from the vertical.","Forgetting the observer's height.","Not rationalising $\\frac{1}{\\sqrt3 - 1}$ type answers.","Using sin where tan is needed (no slant length given)."]};export{s as default};
