import{e as o,a as i,m as e,x as s,c as t,b as a,d as r}from"./q-D2xeCbrJ.js";const c={overview:"Real objects are often combinations of basic solids: a capsule is a cylinder with two hemispheres, a tent is a cylinder with a cone on top, an ice-cream is a cone with a hemisphere. To find the surface area of such a combination, add the areas of the surfaces that are actually exposed; to find the volume, add (or subtract) the volumes of the parts.",weightage:'Unit VI "Mensuration" (10 marks shared). Typically one 3-mark question and often a 5-mark question or a case study on a combined solid.',mustKnow:["Formulas for the cuboid, cube, cylinder, cone, sphere and hemisphere (CSA, TSA, volume).","Slant height of a cone $l = \\sqrt{r^2 + h^2}$.","Surface area of a combination = sum of the curved/flat surfaces that remain visible (never add the hidden joining faces).","Volume of a combination = sum of volumes (difference when a part is scooped out).","When a part is scooped out, the surface area may increase (a new inner surface appears).","Unit conversions: 1 m = 100 cm; 1 m³ = $10^6$ cm³ = 1000 L; 1 L = 1000 cm³."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** examined are surface areas and volumes of combinations of any two of these solids: cube, cuboid, sphere, hemisphere, right circular cylinder and right circular cone. The frustum of a cone and the conversion of one solid into another (melting and recasting) are not in the syllabus, so they are left out."},{k:"h",t:"1. Formula sheet"},{k:"table",head:["Solid","Curved/lateral surface area","Total surface area","Volume"],rows:[["Cuboid (l, b, h)","$2h(l + b)$","$2(lb + bh + hl)$","$lbh$"],["Cube (a)","$4a^2$","$6a^2$","$a^3$"],["Cylinder (r, h)","$2\\pi rh$","$2\\pi r(r + h)$","$\\pi r^2h$"],["Cone (r, h, l)","$\\pi rl$","$\\pi r(l + r)$","$\\frac13\\pi r^2h$"],["Sphere (r)","$4\\pi r^2$","$4\\pi r^2$","$\\frac43\\pi r^3$"],["Hemisphere (r)","$2\\pi r^2$","$3\\pi r^2$","$\\frac23\\pi r^3$"]]},{k:"fig",fig:"solids",caption:"The basic solids: cylinder, cone, sphere and hemisphere, with r the radius, h the height and l the slant height."},{k:"h",t:"2. Surface area of a combination"},{k:"p",t:"Imagine painting the outside of the object: you paint only what you can see. Where two solids are joined, the joining faces are hidden and must NOT be counted."},{k:"table",head:["Object","Surface area to use"],rows:[["Cone on a hemisphere (toy, ice-cream)","CSA of cone + CSA of hemisphere"],["Cylinder with a cone on top (tent)","CSA of cylinder + CSA of cone (no floor, no joining face)"],["Capsule (cylinder + two hemispheres)","CSA of cylinder + 2 × CSA of hemisphere $= 2\\pi rh + 4\\pi r^2$"],["Hemisphere on a cube","TSA of cube − base of hemisphere + CSA of hemisphere"],["Hemisphere scooped out of a cube","TSA of cube − circle + CSA of hemisphere (inner surface)"],["Cone scooped out of a cylinder","CSA of cylinder + bottom circle + CSA of cone (inside)"]]},{k:"derive",title:"Worked (NCERT example type): block with a hemisphere on top",steps:["A cubical block of side 5 cm has a hemisphere of diameter 4.2 cm on top. Find the total surface area.","Cube: $6\\times25 = 150$ cm². The hemisphere covers a circle of area $\\pi(2.1)^2 = 13.86$ cm² on the top face.","The hemisphere adds its curved surface $2\\pi(2.1)^2 = 27.72$ cm².","Total $= 150 - 13.86 + 27.72 = 163.86$ cm². (In general: cube TSA + $\\pi r^2$.)"]},{k:"h",t:"3. Volume of a combination"},{k:"p",t:"Volumes simply add: volume of a capsule = volume of cylinder + volume of two hemispheres (= one sphere). If a part is hollowed out, subtract its volume. If a solid is dropped into a full container, the water that spills out equals the solid's volume."},{k:"derive",title:"Worked: cone on a hemisphere (r = 1 cm, cone height = r)",steps:["Cone: $\\frac13\\pi(1)^2(1) = \\frac\\pi3$ cm³; hemisphere: $\\frac23\\pi(1)^3 = \\frac{2\\pi}3$ cm³.","Total $= \\pi$ cm³."]},{k:"trap",t:`Use radius, not diameter. In a capsule or "cylinder with hemispherical ends", the length of the cylindrical part = total length − 2r. In a toy "cone on hemisphere" of total height H, the cone's height = H − r.`},{k:"hook",t:'Surface: "paint only what you see". Volume: "add the parts, subtract the holes".'},{k:"h",t:"4. A four-step method for every combination question"},{k:"list",ordered:!0,items:["**Name the solids** and sketch them with the joining faces marked.","**List every dimension** (r, h, l) for each solid. Convert diameter to radius, and find the slant height with $l = \\sqrt{r^2 + h^2}$ when it is not given.","**Decide what is asked:** surface area (cloth, paint, canvas, polishing, cost per m²) or volume (capacity, wood or metal used, water displaced, syrup).","**Write the expression in π first, simplify, and multiply by π at the end:** fewer calculation errors, and the examiner can follow you."]},{k:"table",head:["Board favourite","What to compute"],rows:[["Tent (cylinder + cone)","Canvas = CSA cylinder + CSA cone; cost = area × rate"],["Toy / ice-cream cone (cone + hemisphere)","CSA cone + CSA hemisphere; volume = cone + hemisphere"],["Capsule / gulab jamun (cylinder + 2 hemispheres)","Cylinder length = total − 2r; volume = cylinder + sphere"],["Pen stand / wooden article (holes scooped out)","Remove the hole’s volume; ADD the hole’s inner surface"],["Vessel (hemisphere + cylinder), inner surface","CSA hemisphere + CSA cylinder (open top)"],["Solid dropped into a full container","Water overflowing = volume of the solid"]]},{k:"derive",title:"Worked (board type): canvas for a tent",steps:["A tent is a cylinder of height 2.1 m and diameter 4 m with a conical top of slant height 2.8 m. Find the canvas area and its cost at ₹500 per m².","r = 2 m. CSA of cylinder $= 2\\pi rh = 2\\pi(2)(2.1) = 8.4\\pi$; CSA of cone $= \\pi rl = \\pi(2)(2.8) = 5.6\\pi$.","Canvas $= 14\\pi = 14\\times\\frac{22}7 = 44$ m² (no floor, no joining face).","Cost $= 44\\times500 = $ ₹22,000."]},{k:"derive",title:"Worked: wooden article with a hemisphere scooped out of each end",steps:["A solid cylinder of height 10 cm and radius 3.5 cm has a hemisphere scooped out of each end. Find its total surface area.","Visible surfaces: the curved side of the cylinder plus the two hemispherical hollows (the flat ends are gone).","TSA $= 2\\pi rh + 2(2\\pi r^2) = 2\\pi r(h + 2r) = 2\\times\\frac{22}7\\times3.5\\times(10 + 7)$.","$= 22\\times17 = 374$ cm²."]},{k:"derive",title:"Worked: syrup in gulab jamuns",steps:["Each gulab jamun is a cylinder with two hemispherical ends: length 5 cm, diameter 2.8 cm. Syrup is 30% of the volume. Find the syrup in 45 of them.","r = 1.4 cm; cylindrical part h = 5 − 2.8 = 2.2 cm.","Volume of one $= \\pi r^2h + \\frac43\\pi r^3 = \\pi(1.96)(2.2) + \\frac43\\pi(2.744) \\approx 13.55 + 11.50 = 25.05$ cm³.","45 jamuns ≈ 1127.28 cm³; syrup = 30% ≈ **338 cm³**."]},{k:"formulas",title:"Units you must convert",rows:[["1\\text{ m}^3 = 1000\\text{ L}","capacity of tanks"],["1\\text{ L} = 1000\\text{ cm}^3,\\ 1\\text{ cm}^3 = 1\\text{ mL}","vessels and syrup"],["1\\text{ m}^2 = 10\\,000\\text{ cm}^2","cost per m² when dimensions are in cm"]]},{k:"tip",t:"Marking pattern for a 4–5 mark solid question: correct figure/identification ½–1, correct formula for each part 1–2, substitution 1, final answer with unit 1. Always end with the unit (cm², m³, litres or ₹)."},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**3 marks:** A tent is a cylinder 2.1 m high and 4 m in diameter, surmounted by a cone of slant height 2.8 m. Find the area of canvas used, and its cost at ₹500 per m² (the base is not covered).","A tent is a cylinder surmounted by a cone"],["**3 marks:** A toy is a cone of radius 3.5 cm mounted on a hemisphere of the same radius. The total height of the toy is 15.5 cm. Find its total surface area.","A toy is a cone of radius 3.5 cm mounted on a hemisphere"],["**3 marks:** A medicine capsule is a cylinder with two hemispheres stuck to its ends. Its total length is 14 mm and its diameter 5 mm. Find its surface area.","A medicine capsule is a cylinder with two hemispheres"],["**3 marks:** A wooden article is made by scooping out a hemisphere from each end of a solid cylinder of height 10 cm and base radius 3.5 cm. Find its total surface area.","scooping out a hemisphere from each end of a solid cylinder"],["**3 marks:** A decorative block is a cube of edge 5 cm surmounted by a hemisphere of diameter 4.2 cm. Find the total surface area of the block.","a cube of edge 5 cm surmounted by a hemisphere"],["**3 marks:** From a solid cylinder of height 2.4 cm and diameter 1.4 cm, a conical cavity of the same height and diameter is hollowed out. Find the total surface area of the remaining solid.","a conical cavity of the same height and diameter is hollowed out"],["**3 marks:** A vessel is a hollow hemisphere surmounted by a hollow cylinder. The diameter of the hemisphere is 14 cm and the total height of the vessel is 13 cm. Find its inner surface area.","A vessel is a hollow hemisphere surmounted by a hollow cylinder"],["**5 marks:** A solid cone (height 120 cm, radius 60 cm) standing on a hemisphere of radius 60 cm is placed upright in a cylinder of radius 60 cm and height 180 cm that is full of water. Find the volume of water left in the cylinder.","is placed upright in a cylinder full of water"],["**5 marks:** A solid toy is a hemisphere surmounted by a cone of the same radius; the cone is 2 cm high and the base diameter is 4 cm. Find the volume of the toy, and the difference between the volume of the circumscribing cylinder and the toy.","A solid toy is a hemisphere surmounted by a right circular cone"]]}],questions:[o("Example",3,"Rasheed got a top shaped like a cone surmounted by a hemisphere. The entire top is 5 cm tall and its diameter is 3.5 cm. Find the area he has to colour. ($\\pi = \\frac{22}7$)",`**Given:** Total height = 5 cm, diameter = 3.5 cm
• r = 1.75
• Cone height = 5 − 1.75 = 3.25
$l = \\sqrt{3.25^2 + 1.75^2} \\approx 3.7$ cm **(1)**
Hemisphere CSA:
$2\\pi r^2 = 19.25$ cm² **(1)**
Cone CSA:
$\\pi rl \\approx \\frac{22}7\\times1.75\\times3.7 = 20.35$ cm²
Total ≈ 39.6 cm² **(1)**
Therefore, the area to be coloured is about 39.6 cm².`),o("Example",3,"A decorative block is a cube of edge 5 cm surmounted by a hemisphere of diameter 4.2 cm. Find the total surface area of the block.",`**Given:** Edge of cube = 5 cm, radius of hemisphere = 2.1 cm
Cube TSA:
$150$ cm² **(1)**
TSA of block = cube TSA − base of hemisphere + CSA of hemisphere:
$150 - \\pi(2.1)^2 + 2\\pi(2.1)^2 = 150 + \\pi(2.1)^2$ **(1)**
$= 150 + 13.86 = 163.86$ cm² **(1)**
Therefore, the total surface area of the block is 163.86 cm².`,{value:163.86}),o("Example",3,"A juice seller's glass is a cylinder of inner diameter 5 cm, but its bottom has a raised hemispherical portion. The height of the glass is 10 cm. Find the apparent and actual capacity. ($\\pi = 3.14$)",`**Given:** r = 2.5 cm, h = 10 cm, π = 3.14
Apparent capacity (full cylinder):
$3.14\\times6.25\\times10 = 196.25$ cm³ **(1½)**
Volume of the hemisphere:
$\\frac23\\times3.14\\times2.5^3 \\approx 32.71$ cm³ **(1)**
Actual capacity:
$196.25 - 32.71 = 163.54$ cm³ **(½)**
Therefore, the apparent capacity is 196.25 cm³ and the actual capacity is 163.54 cm³.`),i("12.1 Q1",2,"Two cubes each of volume 64 cm³ are joined end to end. Find the surface area of the resulting cuboid.",`Let the edge of each cube be $a$ cm:
$a^3 = 64 \\Rightarrow a = 4$ cm **(1)**
Joining two cubes gives a cuboid of dimensions 8 cm × 4 cm × 4 cm.
Surface area of a cuboid $= 2(lb + bh + hl)$:
$2(8\\times4 + 4\\times4 + 4\\times8) = 2(32 + 16 + 32) = 160$ cm² **(1)**
Therefore, the surface area of the cuboid is 160 cm².`,{value:160}),i("12.1 Q2",3,"A vessel is a hollow hemisphere surmounted by a hollow cylinder. The diameter of the hemisphere is 14 cm and the total height of the vessel is 13 cm. Find the inner surface area of the vessel.",`**Given:** r = 7, cylinder height = 13 − 7 = 6 **(½)**
Hemisphere:
$2\\pi r^2 = 308$ cm²
Cylinder:
$2\\pi rh = 2\\times\\frac{22}7\\times7\\times6 = 264$ cm² **(2)**
Inner surface area:
$308 + 264 = 572$ cm² **(½)**
Therefore, the inner surface area of the vessel is 572 cm².`,{value:572}),i("12.1 Q3",3,"A toy is a cone of radius 3.5 cm mounted on a hemisphere of the same radius. The total height of the toy is 15.5 cm. Find its total surface area.",`**Given:** r = 3.5 cm, total height = 15.5 cm
Cone height:
$15.5 - 3.5 = 12$
$l = \\sqrt{144 + 12.25} = 12.5$ **(1)**
Cone CSA:
$\\frac{22}7\\times3.5\\times12.5 = 137.5$
Hemisphere CSA:
$2\\times\\frac{22}7\\times12.25 = 77$ **(1½)**
Total:
$137.5 + 77 = 214.5$ cm² **(½)**
Therefore, the total surface area of the toy is 214.5 cm².`,{value:214.5}),i("12.1 Q4",3,"A cubical block of side 7 cm is surmounted by a hemisphere. What is the greatest diameter the hemisphere can have? Find the surface area of the solid.",`Greatest diameter = side of the cube = 7 cm (r = 3.5). **(1)**
SA = cube TSA − base of hemisphere + CSA of hemisphere:
$6\\times49 - \\pi r^2 + 2\\pi r^2 = 294 + \\pi(3.5)^2 = 294 + 38.5 = 332.5$ cm² **(2)**
Therefore, the greatest diameter is 7 cm and the surface area of the solid is 332.5 cm².`,{value:332.5}),i("12.1 Q5",3,"A hemispherical depression is cut out from one face of a cubical wooden block such that the diameter l of the hemisphere equals the edge of the cube. Find the surface area of the remaining solid.",`Radius of the hemisphere $= \\frac l2$
SA = cube TSA − top circle + CSA of hemisphere:
$6l^2 - \\pi\\left(\\frac l2\\right)^2 + 2\\pi\\left(\\frac l2\\right)^2$ **(2)**
$= 6l^2 + \\frac{\\pi l^2}4 = \\frac{l^2}4(24 + \\pi)$ **(1)**
Therefore, the surface area of the remaining solid is $\\frac{l^2}4(24 + \\pi)$.`),i("12.1 Q6",3,"A medicine capsule is a cylinder with two hemispheres stuck to its ends. Its total length is 14 mm and its diameter 5 mm. Find its surface area.",`**Given:** r = 2.5
Cylinder length:
$14 - 5 = 9$ **(1)**
SA = CSA of cylinder + CSA of two hemispheres:
$2\\pi rh + 4\\pi r^2 = 45\\pi + 25\\pi = 70\\pi$ **(1½)**
$= 220$ mm² **(½)**
Therefore, the surface area of the capsule is 220 mm².`,{value:220}),i("12.1 Q7",3,"A tent is a cylinder surmounted by a cone. The cylindrical part is 2.1 m high with diameter 4 m, and the slant height of the top is 2.8 m. Find the area of canvas used, and the cost at ₹500 per m². (The base is not covered.)",`**Given:** r = 2 m, h = 2.1 m, l = 2.8 m
Area of canvas = CSA of cylinder + CSA of cone:
$2\\pi rh + \\pi rl = 2\\pi(2)(2.1) + \\pi(2)(2.8) = 8.4\\pi + 5.6\\pi = 14\\pi = 44$ m² **(2)**
Cost:
$44\\times500 =$ ₹22000 **(1)**
Therefore, 44 m² of canvas is used, costing ₹22000.`,{value:22e3}),i("12.1 Q8",3,"From a solid cylinder of height 2.4 cm and diameter 1.4 cm, a conical cavity of the same height and diameter is hollowed out. Find the total surface area of the remaining solid to the nearest cm².",`**Given:** r = 0.7, h = 2.4
$l = \\sqrt{5.76 + 0.49} = 2.5$ **(½)**
TSA = cylinder CSA + top circle + cone CSA:
$\\pi(2\\times0.7\\times2.4 + 0.49 + 0.7\\times2.5) = 5.6\\pi$ **(2)**
$= 17.6 \\approx 18$ cm² **(½)**
Therefore, the total surface area of the remaining solid is about 18 cm².`,{value:18}),i("12.1 Q9",3,"A wooden article is made by scooping out a hemisphere from each end of a solid cylinder of height 10 cm and base radius 3.5 cm. Find its total surface area.",`**Given:** h = 10 cm, r = 3.5 cm
TSA = cylinder CSA + 2 hemisphere CSAs:
$2\\pi(3.5)(10) + 4\\pi(3.5)^2$ **(2)**
$= 70\\pi + 49\\pi = 119\\pi = 374$ cm² **(1)**
Therefore, the total surface area of the article is 374 cm².`,{value:374}),i("12.2 Q1",2,"A solid is a cone standing on a hemisphere, both of radius 1 cm, the height of the cone being equal to its radius. Find the volume of the solid in terms of π.",`Volume = cone + hemisphere:
$\\frac13\\pi(1)^2(1) + \\frac23\\pi(1)^3 = \\pi$ cm³
Therefore, the volume of the solid is π cm³.`),i("12.2 Q2",3,"Rachel made a model of an aeroplane: a cylinder with two cones at its ends. The model is 3 cm in diameter and 12 cm long; each cone is 2 cm long. Find the volume of air in the model.",`**Given:** r = 1.5
Cylinder length:
$12 - 4 = 8$ **(½)**
Volume = cylinder + 2 cones:
$V = \\pi(2.25)(8) + 2\\times\\frac13\\pi(2.25)(2) = \\pi\\times2.25\\left(8 + \\frac43\\right) = 21\\pi$ **(2)**
$= 66$ cm³ **(½)**
Therefore, the volume of air in the model is 66 cm³.`,{value:66}),i("12.2 Q3",3,"Gulab jamuns contain sugar syrup up to about 30% of their volume. Find approximately how much syrup is in 45 gulab jamuns, each shaped like a cylinder with two hemispherical ends, 5 cm long and 2.8 cm in diameter.",`**Given:** r = 1.4, cylinder length $= 5 - 2.8 = 2.2$
Volume of one jamun = cylinder + two hemispheres:
$\\pi(1.96)(2.2) + \\frac43\\pi(1.4)^3 \\approx 13.55 + 11.50 = 25.05$ cm³ **(1½)**
45 jamuns ≈ 1127.28 cm³ **(1)**
Syrup ≈ 30% ≈ 338 cm³ **(½)**
Therefore, the 45 gulab jamuns contain about 338 cm³ of syrup.`,{value:338}),i("12.2 Q4",3,"A pen stand is a cuboid 15 cm × 10 cm × 3.5 cm with four conical depressions (radius 0.5 cm, depth 1.4 cm) for pens. Find the volume of wood in the stand.",`Volume of cuboid:
$525$ cm³ **(1)**
Volume of four cones:
$4\\times\\frac13\\times\\frac{22}7\\times0.25\\times1.4 \\approx 1.47$ cm³ **(1½)**
Volume of wood:
$\\approx 523.53$ cm³ **(½)**
Therefore, the volume of wood in the stand is about 523.53 cm³.`,{value:523.53}),i("12.2 Q5",3,"A vessel shaped like an inverted cone is 8 cm high with top radius 5 cm, filled to the brim with water. Lead shots, spheres of radius 0.5 cm, are dropped in until one-fourth of the water flows out. Find the number of shots.",`Volume of cone:
$\\frac13\\pi(25)(8) = \\frac{200\\pi}3$ cm³
Water displaced:
$\\frac14\\times\\frac{200\\pi}3 = \\frac{50\\pi}3$ cm³ **(1)**
Volume of one lead shot:
$\\frac43\\pi(0.5)^3 = \\frac\\pi6$ cm³ **(1)**
Number of shots:
$\\frac{50\\pi/3}{\\pi/6} = 100$ **(1)**
Therefore, 100 lead shots were dropped in.`,{value:100}),i("12.2 Q6",3,"A solid iron pole is a cylinder of height 220 cm and base diameter 24 cm, surmounted by another cylinder of height 60 cm and radius 8 cm. Find its mass, given 1 cm³ of iron has mass 8 g. ($\\pi = 3.14$)",`Volume of the pole:
$V = \\pi(144)(220) + \\pi(64)(60) = 35520\\pi \\approx 111532.8$ cm³ **(2)**
Mass:
$\\approx 111532.8\\times8 = 892262.4$ g ≈ 892.26 kg **(1)**
Therefore, the mass of the pole is about 892.26 kg.`),i("12.2 Q7",5,"A solid consisting of a cone of height 120 cm and radius 60 cm standing on a hemisphere of radius 60 cm is placed upright in a cylinder full of water so that it touches the bottom. The cylinder has radius 60 cm and height 180 cm. Find the volume of water left in the cylinder.",`Volume of cylinder:
$\\pi(3600)(180) = 648000\\pi$ **(1)**
Volume of cone:
$\\frac13\\pi(3600)(120) = 144000\\pi$
Volume of hemisphere:
$\\frac23\\pi(216000) = 144000\\pi$ **(2)**
Water left:
$648000\\pi - 288000\\pi = 360000\\pi$ cm³ **(1)**
$= 360000\\times\\frac{22}7 \\approx 1131428.6$ cm³ ≈ 1.131 m³ **(1)**
Therefore, the volume of water left is about 1.131 m³.`),i("12.2 Q8",3,"A spherical glass vessel has a cylindrical neck 8 cm long and 2 cm in diameter; the spherical part has diameter 8.5 cm. A child finds its volume to be 345 cm³ by measuring water. Check whether she is correct, taking the above as inside measurements and π = 3.14.",`Volume of sphere:
$\\frac43\\times3.14\\times4.25^3 \\approx 321.39$ cm³
Volume of neck:
$3.14\\times1\\times8 = 25.12$ cm³ **(2)**
Total ≈ 346.51 cm³
Therefore, 345 cm³ is not quite correct; the correct volume is about 346.51 cm³. **(1)**`),e("A cylindrical pencil sharpened at one edge is the combination of",["a cone and a cylinder","a cone and a hemisphere","a hemisphere and a cylinder","two cylinders"],"a cone and a cylinder",`The body of the pencil is a **cylinder**; the sharpened tip is a **cone**.
Therefore, the answer is **(a)** a cone and a cylinder.`,"Exemplar-style"),e("A surahi is the combination of",["a sphere and a cylinder","a hemisphere and a cylinder","two hemispheres","a cylinder and a cone"],"a sphere and a cylinder",`A surahi has a round body (**sphere**) and a long neck (**cylinder**).
Therefore, the answer is **(a)** a sphere and a cylinder.`,"Exemplar-style"),e("The shape of a gilli in the gilli-danda game is a combination of",["two cylinders","a cone and a cylinder","two cones and a cylinder","two cylinders and a cone"],"two cones and a cylinder",`A gilli is a **cylinder** in the middle, pointed at **both** ends — **two cones**.
Therefore, the answer is **(c)** two cones and a cylinder.`,"Exemplar-style"),e("A cone is placed exactly on top of a cylinder of the same radius r. The surface area of the combined solid (including the base of the cylinder) is",["$\\pi rl + 2\\pi rh + \\pi r^2$","$\\pi rl + 2\\pi rh + 2\\pi r^2$","$\\pi r(l + r) + 2\\pi r(h + r)$","$\\pi rl + 2\\pi rh$"],"$\\pi rl + 2\\pi rh + \\pi r^2$",`Visible surfaces:
• the cone's curved surface $\\pi rl$
• the cylinder's curved surface $2\\pi rh$
• the bottom circle $\\pi r^2$
The top of the cylinder and the base of the cone are joined and hidden, so they are not counted.
Therefore, the answer is **(a)** $\\pi rl + 2\\pi rh + \\pi r^2$.`,"Exemplar-style"),s(2,"Two identical solid hemispheres of equal base radius r cm are stuck together along their bases. Is the total surface area of the combination $6\\pi r^2$? Justify.",`No.
The flat bases are joined and hidden, so the surface is a full sphere.
Therefore, the total surface area is $4\\pi r^2$.`),s(3,"A solid cylinder of radius r and height h is placed over another cylinder of the same height and radius. Is the total surface area of the new solid the same as the sum of the two TSAs? Justify.",`No.
The new solid is a single cylinder of radius r and height 2h; the two circular faces that are joined (total area $2\\pi r^2$) are hidden. **(1)**
New TSA:
$2\\pi r(2h) + 2\\pi r^2 = 4\\pi rh + 2\\pi r^2$ **(1)**
Sum of the two TSAs:
$2(2\\pi rh + 2\\pi r^2) = 4\\pi rh + 4\\pi r^2$
This is $2\\pi r^2$ more. So they are not equal. **(1)**`),e("The total surface area of a solid hemisphere of radius 7 cm is",["462 cm²","308 cm²","154 cm²","616 cm²"],"462 cm²",`Solid hemisphere = curved surface $2\\pi r^2$ + flat circular face $\\pi r^2$ $= 3\\pi r^2$.
$3\\times\\frac{22}7\\times49 = 462$ cm²
Therefore, the answer is **(a)** 462 cm².`),e("If two cubes of edge 6 cm are joined face to face, the surface area of the cuboid is",["360 cm²","432 cm²","360 cm³","216 cm²"],"360 cm²",`Joined face to face: a cuboid $12\\times6\\times6$.
$\\text{TSA} = 2(lb + bh + hl) = 2(72 + 36 + 72) = 360$ cm²
(Or: two cubes $= 2\\times216 = 432$, minus the 2 hidden faces $= 72$ → 360 ✓.)
Therefore, the answer is **(a)** 360 cm².`),e("A cone and a hemisphere have equal bases and equal volumes. The ratio of their heights is",["1 : 2","2 : 1","1 : 1","3 : 1"],"2 : 1",`Equal volumes with equal radius $r$:
$\\frac13\\pi r^2h = \\frac23\\pi r^3 \\Rightarrow h = 2r$
The hemisphere’s height is $r$, so cone : hemisphere $= 2r : r = 2 : 1$.
Therefore, the answer is **(b)** 2 : 1.`),e("The volume of the largest right circular cone that can be cut out of a cube of edge 4.2 cm is",["9.7 cm³","77.6 cm³","58.2 cm³","19.4 cm³"],"19.4 cm³",`The largest cone in a cube has base diameter = height = edge $= 4.2$ cm, so $r = 2.1$, $h = 4.2$.
$V = \\frac13\\times\\frac{22}7\\times2.1^2\\times4.2 = 19.404 \\approx 19.4$ cm³
Therefore, the answer is **(d)** 19.4 cm³.`),t("The total surface area of a capsule (cylinder with two hemispherical ends) is $2\\pi rh + 4\\pi r^2$.","The two hemispheres together have the same curved surface as one sphere.",0,`• **Reason:** Capsule = cylinder’s curved surface $2\\pi rh$ + two hemispheres $2\\times2\\pi r^2 = 4\\pi r^2$ — the same as **one sphere**. R is true.
• **Assertion:** So TSA $= 2\\pi rh + 4\\pi r^2$. A is true.
• R explains the $4\\pi r^2$ term.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),t("If a hemisphere is placed on a cube, the TSA of the solid is TSA of cube + $\\pi r^2$.","The hemisphere adds $2\\pi r^2$ and hides $\\pi r^2$ of the cube's face.",0,`• **Reason:** The hemisphere adds its curved surface $2\\pi r^2$ but covers a circle of area $\\pi r^2$ on the cube. R is true.
• **Assertion:** Net change $= 2\\pi r^2 - \\pi r^2 = \\pi r^2$, so TSA = cube’s TSA $+ \\pi r^2$. A is true.
• R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),a(2,"A cone of height 24 cm and radius 7 cm is placed on a hemisphere of radius 7 cm. Find the volume of the solid.",`Volume = cone + hemisphere:
$\\frac13\\pi(49)(24) + \\frac23\\pi(343) = 392\\pi + \\frac{686\\pi}3 = \\frac{1862\\pi}3 \\approx 1950.67$ cm³
Therefore, the volume of the solid is about 1950.67 cm³.`,{value:1950.67}),a(3,"An ice-cream cone is a cone of radius 3.5 cm and height 10 cm with a hemisphere of ice-cream on top. Find the volume of ice-cream (assuming the cone is full).",`Volume of cone:
$\\frac13\\times\\frac{22}7\\times12.25\\times10 \\approx 128.33$ cm³ **(1½)**
Volume of hemisphere:
$\\frac23\\times\\frac{22}7\\times42.875 \\approx 89.83$ cm³ **(1)**
Total ≈ 218.17 cm³ **(½)**
Therefore, the volume of ice-cream is about 218.17 cm³.`,{value:218.17}),a(3,"A building is in the form of a cylinder surmounted by a hemispherical dome. The base diameter of the dome is $\\frac23$ of the total height, and the building contains $67\\frac{1}{21}$ m³ of air. Find the height of the building.",`Let the total height be H.
• Dome radius $r = \\frac H3$
• Cylinder height $= H - r = \\frac{2H}3$ **(1)**
Volume = cylinder + hemisphere:
$V = \\pi r^2\\cdot\\frac{2H}3 + \\frac23\\pi r^3 = \\pi\\frac{H^2}9\\cdot\\frac{2H}3 + \\frac23\\pi\\frac{H^3}{27} = \\frac{8\\pi H^3}{81}$ **(1)**
$\\frac{8}{81}\\times\\frac{22}7H^3 = \\frac{1408}{21} \\Rightarrow H^3 = 216 \\Rightarrow H = 6$ m **(1)**
Therefore, the height of the building is 6 m.`,{value:6}),a(5,"A solid toy is a hemisphere surmounted by a right circular cone of the same radius. The height of the cone is 2 cm and the diameter of the base is 4 cm. (i) Find the volume of the toy. (ii) A right circular cylinder circumscribes the toy. Find the difference between the volume of the cylinder and the toy. ($\\pi = 3.14$)",`**Given:** r = 2
**(i)**
Volume of toy = cone + hemisphere:
$\\frac13\\pi(4)(2) + \\frac23\\pi(8) = \\frac{8\\pi}3 + \\frac{16\\pi}3 = 8\\pi \\approx 25.12$ cm³ **(2)**
**(ii)**
Circumscribing cylinder: radius 2, height $2 + 2 = 4$:
$\\pi(4)(4) = 16\\pi \\approx 50.24$ cm³ **(2)**
Difference:
$8\\pi \\approx 25.12$ cm³ **(1)**`),a(5,"A wooden toy rocket is a cone mounted on a cylinder. The cylinder has height 9 cm and radius 2.5 cm; the cone has the same radius 2.5 cm and height 6 cm. Find the total surface area and volume of the rocket.",`Slant height of cone:
$l = \\sqrt{6.25 + 36} = 6.5$ cm **(½)**
TSA = cone CSA + cylinder CSA + bottom:
$\\pi(2.5)(6.5) + 2\\pi(2.5)(9) + \\pi(2.5)^2 = \\pi(16.25 + 45 + 6.25) = 67.5\\pi \\approx 212.14$ cm² **(2)**
Volume = cone + cylinder:
$\\frac13\\pi(6.25)(6) + \\pi(6.25)(9) = \\pi(12.5 + 56.25) = 68.75\\pi \\approx 216.07$ cm³ **(2½)**
Therefore, the TSA is about 212.14 cm² and the volume about 216.07 cm³.`),r(`A juice shop serves juice in glasses that are cylinders of inner diameter 5 cm and height 10 cm, but with a hemispherical raised bottom of the same diameter.
(i) What is the apparent capacity of a glass? ($\\pi = 3.14$) (1)
(ii) What is the volume of the hemispherical portion? (1)
(iii) What is the actual capacity, and what fraction of the apparent capacity is it? (2)`,`**(i)**
$3.14\\times6.25\\times10 = 196.25$ cm³
**(ii)**
$\\frac23\\times3.14\\times15.625 \\approx 32.71$ cm³
**(iii)**
$196.25 - 32.71 = 163.54$ cm³
This is about 83% of the apparent capacity.`),e("Three tennis balls, each of radius r, are just packed in a cylindrical jar. The volume of air inside the jar is",["$2\\pi r^3$","$3\\pi r^3$","$5\\pi r^3$","$4\\pi r^3$"],"$2\\pi r^3$",`The jar has radius r and height $3\\times2r = 6r$:
$\\text{Volume} = \\pi r^2\\times6r = 6\\pi r^3$
Three balls:
$3\\times\\frac43\\pi r^3 = 4\\pi r^3$
Air:
$6\\pi r^3 - 4\\pi r^3 = 2\\pi r^3$
Therefore, the answer is **(a)** $2\\pi r^3$.`,"CBSE 2026"),e("An ice-cream cone of radius r and height h is completely filled by two spherical scoops of ice-cream, each of radius $\\frac r2$. Then h : 2r equals",["1 : 8","1 : 2","1 : 1","2 : 1"],"1 : 2",`Volume of cone = volume of two scoops:
$\\frac13\\pi r^2h = 2\\times\\frac43\\pi\\left(\\frac r2\\right)^3 = \\frac13\\pi r^3$
So h = r and h : 2r = 1 : 2.
Therefore, the answer is **(b)** 1 : 2.`,"CBSE 2026"),e("A conical cavity of maximum volume is carved out of a solid wooden hemisphere of radius 10 cm. The curved surface area of the cavity is ($\\pi = 3.14$)",["$314\\sqrt2$ cm²","314 cm²","628 cm²","$157\\sqrt2$ cm²"],"$314\\sqrt2$ cm²",`The largest cone has the same base (r = 10 cm) and height equal to the radius of the hemisphere (h = 10 cm).
Slant height:
$l = \\sqrt{10^2 + 10^2} = 10\\sqrt2$ cm
$\\text{CSA} = \\pi rl = 3.14\\times10\\times10\\sqrt2 = 314\\sqrt2$ cm²
Therefore, the answer is **(a)** $314\\sqrt2$ cm².`,"CBSE 2026"),e("A hemispherical camping tent of radius 1.4 m has a door opening of area 0.50 m². The outer surface area of the tent (excluding the door) is ($\\pi = \\frac{22}7$)",["11.78 m²","12.32 m²","11.82 m²","12.86 m²"],"11.82 m²",`Curved surface of the hemisphere:
$2\\pi r^2 = 2\\times\\frac{22}7\\times1.96 = 12.32$ m²
Subtract the door:
$12.32 - 0.50 = 11.82$ m²
Therefore, the answer is **(c)** 11.82 m².`,"CBSE 2026"),{...a(3,"A shed to protect plants from heat has a lower part shaped like a cuboid, 25 m long, 14 m wide and 16 m high, with a half-cylinder on top along its length (the diameter of the half-cylinder is the 14 m width). Find the area of green cloth needed to cover the four walls, the curved roof and the two semicircular ends (the floor is not covered). ($\\pi = \\frac{22}7$)",`Four walls of the cuboid:
$2(l + b)h = 2(25 + 14)\\times16 = 1248$ m² **(1)**
Curved roof (half of a cylinder, r = 7, length 25):
$\\pi rl = \\frac{22}7\\times7\\times25 = 550$ m² **(1)**
Two semicircular ends:
$\\pi r^2 = \\frac{22}7\\times49 = 154$ m²
Total cloth:
$1248 + 550 + 154 = 1952$ m² **(1)**
Therefore, 1952 m² of green cloth is needed.`,{value:1952}),src:"CBSE 2026"},{...a(3,"A hollow hemisphere has internal radius $5\\sqrt2$ cm and external radius 10 cm. A cone of radius $5\\sqrt2$ cm and height $5\\sqrt7$ cm stands on it, its base exactly covering the hollow. Find the total surface area of the object in terms of π. ($\\sqrt2 = 1.4$)",`Outer curved surface of the hemisphere:
$2\\pi(10)^2 = 200\\pi$
The exposed flat ring on top:
$\\pi(10^2 - (5\\sqrt2)^2) = \\pi(100 - 50) = 50\\pi$ **(1)**
Cone:
$l = \\sqrt{(5\\sqrt7)^2 + (5\\sqrt2)^2} = \\sqrt{175 + 50} = 15$ cm
$\\text{CSA} = \\pi rl = \\pi\\times5\\sqrt2\\times15 = 75\\sqrt2\\pi = 105\\pi$ **(1)**
Total:
$200\\pi + 50\\pi + 105\\pi = 355\\pi$ cm² **(1)**
Therefore, the total surface area of the object is $355\\pi$ cm².`),src:"CBSE 2026"},t("If two hemispheres of the same radius are joined along their bases, we get a sphere.","The total surface area of a sphere of radius r is $3\\pi r^2$.",2,`• **Assertion:** The two curved surfaces make a complete sphere. A is true.
• **Reason:** The surface area of a sphere is $4\\pi r^2$ ($3\\pi r^2$ is the TSA of a solid hemisphere). R is false.
Therefore, the answer is **(c)** A is true but R is false.`,"CBSE 2025"),{...a(2,"The radii of the bases of a cylinder and a cone are in the ratio 3 : 4 and their heights are in the ratio 2 : 3. Find the ratio of their volumes.",`Let the radii be 3r and 4r and the heights 2h and 3h. **(½)**
$\\frac{V_{\\text{cylinder}}}{V_{\\text{cone}}} = \\frac{\\pi(3r)^2(2h)}{\\frac13\\pi(4r)^2(3h)} = \\frac{18}{16} = \\frac98$ **(1)**
Therefore, the ratio is 9 : 8. **(½)**`),src:"CBSE 2025"},e("If the volumes of two cubes are in the ratio 8 : 125, then the ratio of their surface areas is",["8 : 125","4 : 25","2 : 5","16 : 25"],"4 : 25",`$a_1^3 : a_2^3 = 8 : 125$, so the edges are in the ratio 2 : 5.
Surface areas:
$6a_1^2 : 6a_2^2 = 4 : 25$
Therefore, the answer is **(b)** 4 : 25.`,"CBSE 2025"),e("The area of the base of a cone is 51 cm² and its volume is 85 cm³. Its vertical height is",["$\\frac56$ cm","$\\frac53$ cm","$\\frac52$ cm","5 cm"],"5 cm",`$V = \\frac13\\times\\text{base area}\\times h$:
$85 = \\frac13\\times51\\times h = 17h$
So h = 5 cm.
Therefore, the answer is **(d)** 5 cm.`,"CBSE 2023"),{...a(5,"A solid toy consists of a hemisphere with a right circular cone of the same radius fixed on top. The cone is 2 cm high and the diameter of the base is 4 cm. Find the volume of the toy and its total surface area. ($\\pi = 3.14$, $\\sqrt2 = 1.414$)",`**Given:** r = 2 cm, cone height h = 2 cm **(½)**
Volume = cone + hemisphere:
$\\frac13\\pi(2)^2(2) + \\frac23\\pi(2)^3 = \\frac{8\\pi}3 + \\frac{16\\pi}3 = 8\\pi = 25.12$ cm³ **(2)**
Slant height:
$l = \\sqrt{2^2 + 2^2} = 2\\sqrt2$ cm **(½)**
Surface area = cone CSA + hemisphere CSA:
$\\pi rl + 2\\pi r^2 = \\pi(2)(2\\sqrt2) + 2\\pi(4) = \\pi(4\\sqrt2 + 8)$ **(1)**
$= 3.14\\times(5.656 + 8) = 3.14\\times13.656 \\approx 42.88$ cm² **(1)**
Therefore, the volume of the toy is 25.12 cm³ and its total surface area is about 42.88 cm².`),src:"CBSE 2025"},{...a(5,"A medicine capsule is a cylinder with a hemisphere stuck to each end. The whole capsule is 14 mm long and its diameter is 4 mm. Find its surface area and its volume. ($\\pi = \\frac{22}7$)",`**Given:** r = 2 mm
Length of the cylindrical part:
$14 - 2\\times2 = 10$ mm **(1)**
Surface area:
$2\\pi rh + 2\\times2\\pi r^2 = 2\\pi(2)(10) + 4\\pi(4) = 40\\pi + 16\\pi = 56\\pi$ **(1)**
$= 56\\times\\frac{22}7 = 176$ mm² **(1)**
Volume:
$\\pi r^2h + \\frac43\\pi r^3 = \\pi(4)(10) + \\frac43\\pi(8) = 40\\pi + \\frac{32\\pi}3 = \\frac{152\\pi}3$ **(1)**
$= \\frac{152}3\\times\\frac{22}7 = \\frac{3344}{21} \\approx 159.24$ mm³ **(1)**
Therefore, the surface area is 176 mm² and the volume is about 159.24 mm³.`),src:"CBSE 2024"},r(`A carpenter makes a rolling pin by joining three cylinders: a bigger one in the centre, 12 cm long with diameter 7 cm, and two identical smaller ones at the ends, each 5 cm long with diameter 2.1 cm. ($\\pi = \\frac{22}7$)
(i) Find the volume of the bigger cylinder. (1)
(ii) Find the curved surface area of the bigger cylinder. (1)
(iii) Find the ratio of the volume of the bigger cylinder to the total volume of the two smaller cylinders. (2)`,`**(i)**
$\\frac{22}7\\times3.5^2\\times12 = 462$ cm³
**(ii)**
$2\\times\\frac{22}7\\times3.5\\times12 = 264$ cm²
**(iii)**
One small cylinder:
$\\frac{22}7\\times1.05^2\\times5 = 17.325$ cm³
Two $= 34.65$ cm³
Ratio $= 462 : 34.65 = 40 : 3$
(Alternative part: CSA of the two small cylinders $= 2\\times2\\times\\frac{22}7\\times1.05\\times5 = 66$ cm².)`,"CBSE 2025"),r(`A circus tent is cylindrical up to a height of 8 m and conical above it. The diameter of the base is 28 m and the total height of the tent is 18.5 m. ($\\pi = \\frac{22}7$)
(i) Find the slant height of the conical part. (1)
(ii) Find the floor area of the tent. (1)
(iii) Find the area of canvas used to make the tent. (2)`,`**(i)**
Cone height $= 18.5 - 8 = 10.5$ m, r = 14 m:
$l = \\sqrt{10.5^2 + 14^2} = \\sqrt{306.25} = 17.5$ m
**(ii)**
$\\pi r^2 = \\frac{22}7\\times196 = 616$ m²
**(iii)**
$2\\pi rh + \\pi rl = 2\\times\\frac{22}7\\times14\\times8 + \\frac{22}7\\times14\\times17.5 = 704 + 770 = 1474$ m²
(Alternative part: volume of air $= \\pi r^2(8) + \\frac13\\pi r^2(10.5) = 4928 + 2156 = 7084$ m³.)`,"CBSE 2024"),r(`500 mL of milk is packed in a cuboidal tetra pack of dimensions 15 cm × 8 cm × 5 cm. The packs are then packed in cuboidal cartons of dimensions 30 cm × 32 cm × 15 cm.
(i) Find the volume of a carton. (1)
(ii) Find the total surface area of one milk pack. (2)
(iii) How many litres of milk are there in a full carton? (1)`,`**(i)**
$30\\times32\\times15 = 14400$ cm³
**(ii)**
$2(15\\times8 + 8\\times5 + 5\\times15) = 2(120 + 40 + 75) = 470$ cm²
**(iii)**
Packs per carton:
$\\frac{14400}{15\\times8\\times5} = \\frac{14400}{600} = 24$ (alternative part (ii))
Milk $= 24\\times500$ mL = 12 litres`,"CBSE 2024"),r(`A coffee shop serves coffee in two kinds of cups: a cylindrical cup of diameter 7 cm and height 14 cm, and a hemispherical cup of diameter 21 cm. ($\\pi = \\frac{22}7$)
(i) Find the area of the base of the cylindrical cup. (1)
(ii) Find the capacity of the hemispherical cup. (2)
(iii) Find the curved surface area of the cylindrical cup. (1)`,`**(i)**
$\\frac{22}7\\times3.5^2 = 38.5$ cm²
**(ii)**
$\\frac23\\times\\frac{22}7\\times10.5^3 = 2425.5$ cm³
(Alternative part: cylindrical cup $= 38.5\\times14 = 539$ cm³.)
**(iii)**
$2\\times\\frac{22}7\\times3.5\\times14 = 308$ cm²`,"CBSE 2023"),r(`A golf ball is a sphere of diameter 4.2 cm whose surface has 315 hemispherical dimples, each of radius 2 mm. ($\\pi = \\frac{22}7$)
(i) Find the surface area of one dimple. (1)
(ii) Find the volume of material dug out to make one dimple. (1)
(iii) Find the total surface area of the ball exposed to the surroundings. (2)`,`**(i)**
r = 0.2 cm:
Curved surface $= 2\\pi r^2 = 2\\times\\frac{22}7\\times0.04 \\approx 0.25$ cm²
**(ii)**
$\\frac23\\pi r^3 = \\frac23\\times\\frac{22}7\\times0.008 \\approx 0.0168$ cm³
**(iii)**
Each dimple removes a circle $\\pi r^2$ from the sphere and adds a curved surface $2\\pi r^2$, a net gain of $\\pi r^2$.
$\\text{Total} = 4\\pi(2.1)^2 + 315\\pi(0.2)^2 = 17.64\\pi + 12.6\\pi = 30.24\\pi = 95.04$ cm²
(Alternative part: volume $= \\frac43\\pi(2.1)^3 - 315\\times\\frac23\\pi(0.2)^3 = 38.808 - 5.28 = 33.528$ cm³.)`,"CBSE 2023"),r(`A wall lamp is a fabric cuboid, open at the top and bottom, measuring 24 cm × 12 cm across and 17 cm high. A spherical bulb of diameter 7 cm hangs inside it on a very thin rod (ignore the rod). ($\\pi = \\frac{22}7$)
(i) Find the surface area of the bulb. (1)
(ii) What is the largest possible diameter of the bulb if at least 1 cm of space is to be left on each side? (1)
(iii) Find the area of fabric used if there is a 2 cm fold at both the top and bottom edges. (2)`,`**(i)**
$4\\pi r^2 = 4\\times\\frac{22}7\\times3.5^2 = 154$ cm²
**(ii)**
The narrower width is 12 cm:
Diameter $\\le 12 - 1 - 1 = 10$ cm
**(iii)**
Fabric height $= 17 + 2 + 2 = 21$ cm
$\\text{Area} = 2(24 + 12)\\times21 = 1512$ cm²
(Alternative part: space inside $= 24\\times12\\times17 - \\frac43\\times\\frac{22}7\\times3.5^3 = 4896 - 179.67 \\approx 4716.33$ cm³.)`,"CBSE 2026"),e("A cone and a sphere of radius $r$ have equal volumes. The height of the cone is",["$r$","$2r$","$3r$","$4r$"],"$4r$",`Volume of cone $= \\frac13\\pi r^2 h$ and volume of sphere $= \\frac43\\pi r^3$.
Equating them:
$\\frac13\\pi r^2 h = \\frac43\\pi r^3 \\Rightarrow h = 4r$
Therefore, the answer is **(d)** $4r$.`,"CBSE 2025"),t("Two cubes each of edge length 10 cm are joined end to end. The total surface area of the newly formed cuboid is 1200 cm².","The area of each face of a cube of side 10 cm is 100 cm².",3,`• Joining two cubes of edge 10 cm gives a cuboid of dimensions 20 cm × 10 cm × 10 cm.
• **Assertion:** Its TSA $= 2(20\\times10 + 10\\times10 + 10\\times20) = 1000$ cm² (two joined faces of area $2\\times100 = 200$ cm² are hidden), so **A is false**.
• **Reason:** Each face of a 10 cm cube has area $10^2 = 100$ cm², so **R is true**.
Therefore, the answer is **(d)** A is false but R is true.`,"CBSE 2024"),e("The ratio of the total surface area of a solid hemisphere to the square of its radius is",["$2\\pi : 1$","$4\\pi : 1$","$3\\pi : 1$","$1 : 4\\pi$"],"$3\\pi : 1$",`The total surface area of a solid hemisphere of radius $r$ is $2\\pi r^2 + \\pi r^2 = 3\\pi r^2$.
Required ratio:
$3\\pi r^2 : r^2 = 3\\pi : 1$
Therefore, the answer is **(c)** $3\\pi : 1$.`,"CBSE 2024"),e("The total surface area of a solid hemisphere of diameter d is",["$3\\pi d^2$","$2\\pi d^2$","$\\frac12\\pi d^2$","$\\frac34\\pi d^2$"],"$\\frac34\\pi d^2$",`Radius $r = \\frac d2$.
Total surface area of a solid hemisphere:
$3\\pi r^2 = 3\\pi\\left(\\frac d2\\right)^2 = \\frac34\\pi d^2$
Therefore, the answer is **(d)** $\\frac34\\pi d^2$.`,"CBSE 2023"),e("Water in a river 3 m deep and 40 m wide is flowing at the rate of 2 km/h. How much water will fall into the sea in 2 minutes?",["800 m³","4000 m³","8000 m³","2000 m³"],"8000 m³",`Speed of water:
$2$ km/h $= \\frac{2000}{60}$ m/min $= \\frac{100}3$ m/min
Length of water flowing in 2 minutes:
$2\\times\\frac{100}3 = \\frac{200}3$ m
Volume:
$3\\times40\\times\\frac{200}3 = 8000$ m³
Therefore, the answer is **(c)** 8000 m³.`,"CBSE 2023")],revision:["Know the CSA/TSA/volume table for cuboid, cube, cylinder, cone, sphere, hemisphere.","$l = \\sqrt{r^2 + h^2}$.","Combination SA: only exposed surfaces; joining faces hidden.","Combination volume: add parts; subtract scooped parts.","Capsule: cylinder length = total − 2r; toy: cone height = total − r.","Hemisphere on cube: cube TSA + $\\pi r^2$."],mistakes:["Adding the TSAs of both parts (counting the hidden faces).","Using the diameter in place of the radius.","Forgetting the new inner surface when a part is scooped out.","Unit slips between cm³, m³ and litres."]};export{c as default};
