import{e as r,a as e,m as a,x as t,c as i,b as n,d as o}from"./q-D2xeCbrJ.js";const A={overview:"Two figures are similar when they have the same shape but not necessarily the same size, like a photograph and its enlargement. For triangles, similarity means equal corresponding angles and proportional corresponding sides. This chapter proves the Basic Proportionality Theorem (a line parallel to one side divides the other two sides in the same ratio) and its converse, gives the criteria (AAA/AA, SSS, SAS) for deciding when two triangles are similar, and uses them to find unknown lengths and heights.",weightage:'Unit IV "Geometry" (15 marks with Circles). The BPT proof is one of the most-asked 3/5-mark theorems; similarity-criterion proofs and shadow problems are common 2/3-markers.',mustKnow:["Similar vs congruent; all circles, all squares, all equilateral triangles are similar.","Two polygons with the same number of sides are similar if corresponding angles are equal AND corresponding sides are proportional (both conditions needed, except for triangles).","Theorem 6.1 (BPT / Thales): statement and full proof using areas.","Theorem 6.2 (converse of BPT): statement and use.","Similarity criteria AAA (and AA), SSS, SAS: statements only (no proofs), and writing the correspondence in the right order.","Standard proofs: midpoint results, trapezium diagonal ratio, CA² = CB·CD, medians of similar triangles.","Application: heights from shadows, lamp-post problems."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** examined are the meaning of similar figures (with examples and counter-examples), the **proof** of the Basic Proportionality Theorem, and the **statements** (without proof) of its converse and of the AAA, SSS and SAS similarity criteria, used to solve problems. Proofs of the criteria, the theorem on areas of similar triangles and the Pythagoras theorem and its converse are not in the syllabus, so they are left out."},{k:"h",t:"1. Similar figures"},{k:"def",term:"Similar figures",t:"Figures with the same shape but not necessarily the same size. Congruent figures have the same shape AND size, so all congruent figures are similar, but similar figures need not be congruent."},{k:"p",t:"Examples: any two circles, any two squares, any two equilateral triangles, any two line segments are similar. A photograph and its enlargement are similar; a map and the actual region are similar (with the scale as the ratio)."},{k:"law",name:"Similar polygons",t:"Two polygons with the same number of sides are similar if (i) their corresponding angles are equal and (ii) their corresponding sides are in the same ratio (proportion)."},{k:"trap",t:"For polygons, one condition alone is not enough: a square and a (non-square) rectangle have equal angles but sides not in proportion; a square and a rhombus have proportional sides but unequal angles. Neither pair is similar."},{k:"h",t:"2. Similarity of triangles"},{k:"def",term:"Similar triangles",t:"$\\triangle ABC \\sim \\triangle DEF$ if $\\angle A = \\angle D$, $\\angle B = \\angle E$, $\\angle C = \\angle F$ and $\\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{CA}{FD}$. The order of the letters shows the correspondence: A ↔ D, B ↔ E, C ↔ F."},{k:"p",t:"The common ratio of corresponding sides is called the scale factor or representative fraction. For triangles, as we shall see, equal angles alone already force the sides to be proportional, and vice versa."},{k:"h",t:"3. Basic Proportionality Theorem"},{k:"law",name:"Theorem 6.1 (Basic Proportionality Theorem, Thales)",t:"If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio."},{k:"fig",fig:"bpt",caption:"In △ABC, DE ∥ BC meets AB at D and AC at E. Then AD/DB = AE/EC."},{k:"derive",title:"Proof of the BPT (board answer)",steps:["**Given:** In △ABC, a line parallel to BC meets AB at D and AC at E. **To prove:** $\\dfrac{AD}{DB} = \\dfrac{AE}{EC}$. **Construction:** Join BE and CD; draw $DM \\perp AC$ and $EN \\perp AB$.","ar(ADE) $= \\frac12\\times AD\\times EN$ and ar(BDE) $= \\frac12\\times DB\\times EN$. So $\\dfrac{\\text{ar}(ADE)}{\\text{ar}(BDE)} = \\dfrac{AD}{DB}$. …(1)","Similarly ar(ADE) $= \\frac12\\times AE\\times DM$ and ar(DEC) $= \\frac12\\times EC\\times DM$, so $\\dfrac{\\text{ar}(ADE)}{\\text{ar}(DEC)} = \\dfrac{AE}{EC}$. …(2)","△BDE and △DEC are on the same base DE and between the same parallels DE and BC, so ar(BDE) = ar(DEC). …(3)","From (1), (2) and (3): $\\dfrac{AD}{DB} = \\dfrac{AE}{EC}$. Hence proved."]},{k:"p",t:"**Useful forms of the BPT:** if DE ∥ BC, then $\\frac{AD}{DB} = \\frac{AE}{EC}$, $\\frac{AD}{AB} = \\frac{AE}{AC}$, $\\frac{DB}{AB} = \\frac{EC}{AC}$ (and $\\frac{AD}{AB} = \\frac{DE}{BC}$, since △ADE ~ △ABC)."},{k:"law",name:"Theorem 6.2 (Converse of BPT)",t:"If a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side."},{k:"p",t:"Use the converse to PROVE lines are parallel: show $\\frac{AD}{DB} = \\frac{AE}{EC}$, then conclude DE ∥ BC. A standard consequence: the line joining the midpoints of two sides is parallel to the third side (ratio 1 : 1)."},{k:"h",t:"4. Criteria for similarity of triangles"},{k:"table",head:["Criterion","Condition","Theorem"],rows:[["AAA","corresponding angles equal ⇒ corresponding sides proportional ⇒ similar","Theorem 6.3"],["AA","two pairs of corresponding angles equal (the third then follows from the angle sum)","corollary of 6.3"],["SSS","corresponding sides in the same ratio ⇒ corresponding angles equal ⇒ similar","Theorem 6.4"],["SAS","one angle equal and the sides including it proportional ⇒ similar","Theorem 6.5"]]},{k:"p",t:"The board asks you to **state** these criteria (no proofs) and **use** them: name the criterion, list the equal angles or the equal ratios, and write the similarity in the correct vertex order."},{k:"tip",t:'When writing "△ABC ~ △PQR", match the vertices with equal angles in the same order. A wrong order (e.g. △ABC ~ △QPR when ∠A = ∠P) is marked wrong even if the reasoning is right.'},{k:"h",t:"5. Standard results used in problems"},{k:"list",items:["**Midpoint theorem:** the segment joining midpoints of two sides is parallel to the third side and half of it (from the converse of BPT and similarity).","**Trapezium:** if ABCD is a trapezium with AB ∥ DC and diagonals meet at O, then $\\frac{AO}{OC} = \\frac{BO}{OD}$ (△AOB ~ △COD by AA).","**If ∠ADC = ∠BAC with D on BC:** △ADC ~ △BAC, so $CA^2 = CB\\cdot CD$.","**Medians/altitudes/angle bisectors** of similar triangles are in the same ratio as the corresponding sides.","**Shadows:** at the same time of day, the Sun's rays make equal angles, so a pole and its shadow are similar to a tower and its shadow: $\\frac{h_1}{s_1} = \\frac{h_2}{s_2}$."]},{k:"hook",t:'BPT proof in one line: "same height → ratio of bases; same base, same parallels → equal areas". Criteria: "AA, SSS, SAS (included angle!)".'},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**5 marks:** Prove that a line drawn parallel to one side of a triangle, cutting the other two sides in distinct points, divides those sides in the same ratio. Using this, find AD in △ABC with DE ∥ BC, DB = 6 cm, AE = 3 cm, EC = 4.5 cm.","are divided in the same ratio. Using this, find AD"],["**2 marks:** In △ABC, DE ∥ BC, AD = x, DB = x − 2, AE = x + 2 and EC = x − 1. Find x.","AD = x, DB = x − 2, AE = x + 2"],["**2 marks:** E and F lie on sides PQ and PR of △PQR with PE = 3.9 cm, EQ = 3 cm, PF = 3.6 cm, FR = 2.4 cm. Is EF ∥ QR?","PE = 3.9 cm, EQ = 3 cm, PF = 3.6 cm"],["**3 marks:** ABCD is a trapezium in which AB ∥ DC and its diagonals intersect at O. Show that $\\frac{AO}{BO} = \\frac{CO}{DO}$.","is a trapezium in which AB ∥ DC and its diagonals"],["**3 marks:** D is a point on side BC of △ABC such that ∠ADC = ∠BAC. Show that $CA^2 = CB\\cdot CD$.","D is a point on side BC of △ABC such that ∠ADC = ∠BAC"],["**3 marks:** A vertical pole of length 6 m casts a shadow 4 m long, and at the same time a tower casts a shadow 28 m long. Find the height of the tower.","A vertical pole of length 6 m casts a shadow 4 m long"],["**3 marks:** If AD and PM are medians of △ABC and △PQR respectively, where △ABC ~ △PQR, prove that $\\frac{AB}{PQ} = \\frac{AD}{PM}$.","If AD and PM are medians of △ABC and △PQR"],["**3 marks:** E is a point on side AD produced of a parallelogram ABCD, and BE intersects CD at F. Show that △ABE ~ △CFB.","E is a point on side AD produced of a parallelogram"],["**5 marks:** Sides AB and BC and median AD of △ABC are respectively proportional to sides PQ and QR and median PM of △PQR. Show that △ABC ~ △PQR.","Sides AB and BC and median AD of △ABC"],["**3/5 marks:** In △PQR, PD ⊥ QR and $PD^2 = QD\\cdot DR$. Prove that ∠QPR = 90°.","and $PD^2 = QD\\cdot DR$"],["**5 marks:** Through the mid-point Q of side CD of a parallelogram ABCD, line AR meets BD at P and BC produced at R. Prove AQ = QR, PR = 2AP and AP = 2PQ.","Through the mid-point Q of side CD of a parallelogram"],["**1 mark:** △ABC ~ △PQR by SAS using ∠C = ∠R: which ratios must be equal?","using ∠C = ∠R. Which equality of ratios"],["**1 mark:** The perimeters of two similar triangles are 56 cm and 48 cm. Find the ratio of corresponding sides.","The perimeters of two similar triangles ABC and PQR are 56 cm"],["**1 mark:** In △ABC, DE ∥ BC, AD = 5 cm, DB = 2.5 cm and BC = 12 cm. Find DE.","AD = 5 cm, DB = 2.5 cm and BC = 12 cm"],["**1 mark:** Given ∠D = ∠Q and ∠R = ∠E in △DEF and △PQR, identify the false side ratio.","If in two triangles DEF and PQR, ∠D = ∠Q"],["**2 marks:** Given △ABC ~ △PQR and sides AB, BC, AC, PR, find $(PQ + QR)$.","find the length of $(PQ + QR)$"]]}],questions:[{kind:"la",marks:5,src:"NCERT Theorem 6.1",q:"State and prove the Basic Proportionality Theorem.",a:`**Statement:** If a line is drawn parallel to one side of a triangle intersecting the other two sides in distinct points, the other two sides are divided in the same ratio. **(1)**
**Given:** △ABC, DE ∥ BC with D on AB, E on AC.
**To prove:** $\\frac{AD}{DB} = \\frac{AE}{EC}$
**Construction:** Join BE, CD; draw DM ⊥ AC, EN ⊥ AB. **(1)**
**Proof:**
$\\frac{\\text{ar}(ADE)}{\\text{ar}(BDE)} = \\frac{\\frac12 AD\\cdot EN}{\\frac12 DB\\cdot EN} = \\frac{AD}{DB}$ … (i)
$\\frac{\\text{ar}(ADE)}{\\text{ar}(DEC)} = \\frac{\\frac12 AE\\cdot DM}{\\frac12 EC\\cdot DM} = \\frac{AE}{EC}$ … (ii) **(2)**
ar(BDE) = ar(DEC) (same base DE, between the same parallels DE and BC) … (iii)
From (i), (ii) and (iii):
$\\frac{AD}{DB} = \\frac{AE}{EC}$
Hence proved. **(1)**`,tip:"Given, To prove, Construction and a labelled figure each carry marks."},r("Example",3,"If a line intersects sides AB and AC of △ABC at D and E respectively and is parallel to BC, prove that $\\frac{AD}{AB} = \\frac{AE}{AC}$.",`**Given:** In △ABC, DE ∥ BC with D on AB and E on AC.
**To prove:** $\\frac{AD}{AB} = \\frac{AE}{AC}$
**Proof:**
$\\frac{AD}{DB} = \\frac{AE}{EC}$ (BPT)
$\\frac{DB}{AD} = \\frac{EC}{AE}$ (taking reciprocals) **(1)**
Add 1 to both sides:
$\\frac{DB + AD}{AD} = \\frac{EC + AE}{AE}$
$\\frac{AB}{AD} = \\frac{AC}{AE}$ **(1½)**
So $\\frac{AD}{AB} = \\frac{AE}{AC}$.
Hence proved. **(½)**`),r("Example",3,"ABCD is a trapezium with AB ∥ DC. E and F are points on the non-parallel sides AD and BC such that EF ∥ AB. Show that $\\frac{AE}{ED} = \\frac{BF}{FC}$.",`**Given:** ABCD is a trapezium with AB ∥ DC, and EF ∥ AB with E on AD and F on BC.
**To prove:** $\\frac{AE}{ED} = \\frac{BF}{FC}$
**Construction:** Join AC, meeting EF at G. **(½)**
**Proof:**
In △ADC, EG ∥ DC (since EF ∥ AB ∥ DC):
$\\frac{AE}{ED} = \\frac{AG}{GC}$ … (i) (BPT) **(1)**
In △CAB, GF ∥ AB:
$\\frac{CG}{GA} = \\frac{CF}{FB}$ (BPT)
$\\frac{AG}{GC} = \\frac{BF}{FC}$ … (ii) **(1)**
From (i) and (ii):
$\\frac{AE}{ED} = \\frac{BF}{FC}$
Hence proved. **(½)**`),r("Example",3,"In △PQR, $\\frac{PS}{SQ} = \\frac{PT}{TR}$ and ∠PST = ∠PRQ. Prove that PQR is an isosceles triangle.",`**Given:** In △PQR, $\\frac{PS}{SQ} = \\frac{PT}{TR}$ and ∠PST = ∠PRQ.
**To prove:** △PQR is isosceles.
**Proof:**
Since $\\frac{PS}{SQ} = \\frac{PT}{TR}$, ST ∥ QR (converse of BPT) **(1)**
∠PST = ∠PQR (corresponding angles) **(1)**
∠PST = ∠PRQ (given)
So ∠PQR = ∠PRQ, hence PQ = PR (sides opposite equal angles).
Therefore, △PQR is isosceles. Hence proved. **(1)**`),r("Example (lamp-post)",3,"A girl of height 90 cm is walking away from the base of a lamp-post at 1.2 m/s. If the lamp is 3.6 m above the ground, find the length of her shadow after 4 seconds.",`**Given:**
• Height of the girl = 90 cm = 0.9 m
• Height of the lamp = 3.6 m
• Speed = 1.2 m/s
Distance after 4 s:
$1.2\\times4 = 4.8$ m from the lamp-post.
Let her shadow be x m. **(1)**
The lamp-post triangle and the girl's triangle are similar (AA):
$\\frac{3.6}{0.9} = \\frac{4.8 + x}{x}$ **(1)**
$4x = 4.8 + x$
$x = 1.6$ **(1)**
Therefore, the length of her shadow after 4 seconds is 1.6 m.`,{value:1.6}),r("Example (medians)",3,"CM and RN are medians of △ABC and △PQR respectively, and △ABC ~ △PQR. Prove that (i) △AMC ~ △PNR (ii) $\\frac{CM}{RN} = \\frac{AB}{PQ}$.",`**Given:** △ABC ~ △PQR, with medians CM and RN.
**(i) To prove:** △AMC ~ △PNR
$\\frac{AB}{PQ} = \\frac{AC}{PR}$ and ∠A = ∠P (△ABC ~ △PQR)
AM = $\\frac12$AB and PN = $\\frac12$PQ (M, N are mid-points)
So $\\frac{AM}{PN} = \\frac{AC}{PR}$.
Therefore, △AMC ~ △PNR (SAS). **(2)**
**(ii) To prove:** $\\frac{CM}{RN} = \\frac{AB}{PQ}$
Hence (from part (i)):
$\\frac{CM}{RN} = \\frac{AC}{PR} = \\frac{AB}{PQ}$
Hence proved. **(1)**`),e("6.1 Q1",2,"Fill in the blanks: (i) All circles are ______. (ii) All squares are ______. (iii) All ______ triangles are similar. (iv) Two polygons with the same number of sides are similar if (a) their corresponding angles are ______ and (b) their corresponding sides are ______.",`**(i)** similar
**(ii)** similar
**(iii)** equilateral
**(iv)** (a) equal (b) proportional (in the same ratio).`),e("6.1 Q2",2,"Give two different examples of pairs of (i) similar figures (ii) non-similar figures.",`**(i) Similar:**
• two circles of different radii
• two equilateral triangles of sides 2 cm and 5 cm
(also: two squares, a photo and its enlargement)
**(ii) Non-similar:**
• a square and a rectangle (non-square)
• a square and a rhombus (non-square)
• an equilateral triangle and a right triangle`),e("6.1 Q3",1,"A square PQRS and a rhombus ABCD have equal sides (e.g. 1.5 cm). Are they similar? Why?",`No.
• Their sides are proportional.
• But the angles of the rhombus are not all 90°, so the corresponding angles are not equal.
Therefore, they are not similar.`),e("6.2 Q1 (i)",2,"In △ABC, DE ∥ BC with AD = 1.5 cm, DB = 3 cm, AE = 1 cm. Find EC.",`In △ABC, DE ∥ BC, so by BPT:
$\\frac{AD}{DB} = \\frac{AE}{EC}$ **(1)**
$\\frac{1.5}{3} = \\frac1{EC}$
$\\frac12 = \\frac1{EC}$
$EC = 2$ cm **(1)**
Therefore, EC = 2 cm.`,{value:2}),e("6.2 Q1 (ii)",2,"In △ABC, DE ∥ BC with DB = 7.2 cm, AE = 1.8 cm, EC = 5.4 cm. Find AD.",`In △ABC, DE ∥ BC, so by BPT:
$\\frac{AD}{DB} = \\frac{AE}{EC}$ **(1)**
$\\frac{AD}{7.2} = \\frac{1.8}{5.4} = \\frac13$
$AD = \\frac{7.2}3 = 2.4$ cm **(1)**
Therefore, AD = 2.4 cm.`,{value:2.4}),e("6.2 Q2 (i)",2,"E and F lie on sides PQ and PR of △PQR. PE = 3.9 cm, EQ = 3 cm, PF = 3.6 cm, FR = 2.4 cm. Is EF ∥ QR?",`$\\frac{PE}{EQ} = \\frac{3.9}{3} = 1.3$
$\\frac{PF}{FR} = \\frac{3.6}{2.4} = 1.5$
The ratios are not equal.
Therefore, EF is **not** parallel to QR.`),e("6.2 Q2 (ii)",2,"PE = 4 cm, QE = 4.5 cm, PF = 8 cm, RF = 9 cm. Is EF ∥ QR?",`$\\frac{PE}{EQ} = \\frac4{4.5} = \\frac89$
$\\frac{PF}{FR} = \\frac89$
The ratios are equal.
Therefore, EF ∥ QR (converse of BPT).`),e("6.2 Q2 (iii)",2,"PQ = 1.28 cm, PR = 2.56 cm, PE = 0.18 cm, PF = 0.36 cm. Is EF ∥ QR?",`$\\frac{PE}{PQ} = \\frac{0.18}{1.28} = \\frac9{64}$
$\\frac{PF}{PR} = \\frac{0.36}{2.56} = \\frac9{64}$
The ratios are equal.
Therefore, EF ∥ QR.`),e("6.2 Q3",3,"In a figure, L, M, N lie on AC, AB, AD (A is a common vertex of △ABC and △ADC, which share side AC), with LM ∥ CB and LN ∥ CD. Prove that $\\frac{AM}{AB} = \\frac{AN}{AD}$.",`**Given:** LM ∥ CB and LN ∥ CD.
**To prove:** $\\frac{AM}{AB} = \\frac{AN}{AD}$
**Proof:**
In △ABC, LM ∥ CB:
$\\frac{AM}{AB} = \\frac{AL}{AC}$ … (i) (BPT) **(1)**
In △ADC, LN ∥ CD:
$\\frac{AN}{AD} = \\frac{AL}{AC}$ … (ii) (BPT) **(1)**
From (i) and (ii):
$\\frac{AM}{AB} = \\frac{AN}{AD}$
Hence proved. **(1)**`),e("6.2 Q4",3,"In △ABC, D lies on AB, E on BC and F on BE, with DE ∥ AC and DF ∥ AE. Prove that $\\frac{BF}{FE} = \\frac{BE}{EC}$.",`**Given:** In △ABC, DE ∥ AC and DF ∥ AE.
**To prove:** $\\frac{BF}{FE} = \\frac{BE}{EC}$
**Proof:**
In △ABE, DF ∥ AE:
$\\frac{BD}{DA} = \\frac{BF}{FE}$ … (i) (BPT) **(1)**
In △ABC, DE ∥ AC:
$\\frac{BD}{DA} = \\frac{BE}{EC}$ … (ii) (BPT) **(1)**
From (i) and (ii):
$\\frac{BF}{FE} = \\frac{BE}{EC}$
Hence proved. **(1)**`),e("6.2 Q5",3,"O is a point inside △PQR and is joined to P, Q and R. D is a point on PO, and E, F are points on PQ, PR such that DE ∥ OQ and DF ∥ OR. Show that EF ∥ QR.",`**Given:** DE ∥ OQ and DF ∥ OR.
**To prove:** EF ∥ QR
**Proof:**
In △POQ, DE ∥ OQ:
$\\frac{PE}{EQ} = \\frac{PD}{DO}$ … (i) (BPT) **(1)**
In △POR, DF ∥ OR:
$\\frac{PF}{FR} = \\frac{PD}{DO}$ … (ii) (BPT) **(1)**
From (i) and (ii):
$\\frac{PE}{EQ} = \\frac{PF}{FR}$
So in △PQR, EF ∥ QR (converse of BPT).
Hence proved. **(1)**`),e("6.2 Q6",3,"A, B and C are points on OP, OQ and OR respectively such that AB ∥ PQ and AC ∥ PR. Show that BC ∥ QR.",`**Given:** AB ∥ PQ and AC ∥ PR.
**To prove:** BC ∥ QR
**Proof:**
In △OPQ, AB ∥ PQ:
$\\frac{OA}{AP} = \\frac{OB}{BQ}$ … (i) (BPT) **(1)**
In △OPR, AC ∥ PR:
$\\frac{OA}{AP} = \\frac{OC}{CR}$ … (ii) (BPT) **(1)**
From (i) and (ii):
$\\frac{OB}{BQ} = \\frac{OC}{CR}$
So in △OQR, BC ∥ QR (converse of BPT).
Hence proved. **(1)**`),e("6.2 Q7",3,"Using Theorem 6.1, prove that a line drawn through the mid-point of one side of a triangle parallel to another side bisects the third side.",`**Given:** In △ABC, let D be the midpoint of AB and DE ∥ BC meet AC at E. **(½)**
**To prove:** AE = EC
**Proof:**
$\\frac{AD}{DB} = \\frac{AE}{EC}$ (BPT) **(1)**
Since AD = DB, $\\frac{AD}{DB} = 1$
So $\\frac{AE}{EC} = 1$, i.e. AE = EC. **(1)**
So E is the midpoint of AC: the line bisects the third side.
Hence proved. **(½)**`),e("6.2 Q8",3,"Using Theorem 6.2, prove that the line joining the mid-points of any two sides of a triangle is parallel to the third side.",`**Given:** In △ABC, let D and E be the midpoints of AB and AC. **(½)**
**To prove:** DE ∥ BC
**Proof:**
AD = DB and AE = EC (D, E are midpoints)
So $\\frac{AD}{DB} = 1 = \\frac{AE}{EC}$ **(1½)**
By the converse of BPT, DE ∥ BC.
Hence proved. **(1)**`),e("6.2 Q9",3,"ABCD is a trapezium in which AB ∥ DC and its diagonals intersect at O. Show that $\\frac{AO}{BO} = \\frac{CO}{DO}$.",`**Given:** ABCD is a trapezium with AB ∥ DC, and its diagonals intersect at O.
**To prove:** $\\frac{AO}{BO} = \\frac{CO}{DO}$
**Construction:** Draw OE ∥ DC (∥ AB) through O, meeting AD at E. **(½)**
**Proof:**
In △ADC, OE ∥ DC:
$\\frac{AE}{ED} = \\frac{AO}{OC}$ … (i) (BPT) **(1)**
In △DAB, OE ∥ AB:
$\\frac{AE}{ED} = \\frac{BO}{OD}$ … (ii) (BPT) **(1)**
From (i) and (ii):
$\\frac{AO}{OC} = \\frac{BO}{OD}$, i.e. $\\frac{AO}{BO} = \\frac{CO}{DO}$
Hence proved. **(½)**`),e("6.2 Q10",3,"The diagonals of a quadrilateral ABCD intersect each other at O such that $\\frac{AO}{BO} = \\frac{CO}{DO}$. Show that ABCD is a trapezium.",`**Given:** The diagonals of ABCD intersect at O such that $\\frac{AO}{BO} = \\frac{CO}{DO}$.
**To prove:** ABCD is a trapezium.
**Construction:** Draw OE ∥ AB through O, meeting AD at E. **(½)**
**Proof:**
In △ABD, OE ∥ AB:
$\\frac{AE}{ED} = \\frac{BO}{OD}$ … (i) (BPT) **(1)**
$\\frac{AO}{BO} = \\frac{CO}{DO}$ (given), i.e. $\\frac{AO}{OC} = \\frac{BO}{OD}$ … (ii)
From (i) and (ii):
$\\frac{AE}{ED} = \\frac{AO}{OC}$ **(½)**
In △ADC, this gives EO ∥ DC (converse of BPT).
Since EO ∥ AB too, AB ∥ DC, so ABCD is a trapezium.
Hence proved. **(1)**`),e("6.3 Q1 (i)",1,"In △ABC, ∠A = 60°, ∠B = 80°, ∠C = 40°; in △PQR, ∠P = 60°, ∠Q = 80°, ∠R = 40°. Are they similar? State the criterion.",`• ∠A = ∠P = 60°, ∠B = ∠Q = 80°, ∠C = ∠R = 40°
Yes: △ABC ~ △PQR by AAA.`),e("6.3 Q1 (ii)",1,"△ABC has AB = 2, BC = 2.5, CA = 3; △PQR has QR = 4, RP = 5, PQ = 6 (cm). Are they similar?",`$\\frac{AB}{QR} = \\frac24$, $\\frac{BC}{RP} = \\frac{2.5}5$, $\\frac{CA}{PQ} = \\frac36$
All the ratios are $\\frac12$.
Therefore, △ABC ~ △QRP by SSS.`),e("6.3 Q1 (iii)",1,"△LMP has sides 2, 2.7, 3 and △DEF has sides 4, 5, 6 (cm). Are they similar?",`Ratios:
$\\frac24 = 0.5$, $\\frac{2.7}5 = 0.54$, $\\frac36 = 0.5$
The ratios are not all equal.
Therefore, the triangles are **not similar**.`),e("6.3 Q1 (iv)",1,"In △MNL, ∠M = 70°, MN = 2.5, ML = 5; in △QPR, ∠Q = 70°, QP = 5, QR = 10. Are they similar?",`• ∠M = ∠Q
• $\\frac{MN}{QP} = \\frac{ML}{QR} = \\frac12$ (sides including the equal angle)
Therefore, △MNL ~ △QPR by SAS.`),e("6.3 Q1 (v)",1,"In △ABC, ∠A = 80°, AB = 2.5, BC = 3; in △DEF, ∠F = 80°, DF = 5, EF = 6. Are they similar?",`$\\frac{AB}{DF} = \\frac{2.5}5 = \\frac12$ and $\\frac{BC}{EF} = \\frac36 = \\frac12$
• But the angle between AB and BC is ∠B, not the 80° angle ∠A.
• The equal angles are not included between the proportional sides, so SAS does not apply.
Therefore, the triangles are **not similar** (on this data).`),e("6.3 Q1 (vi)",1,"In △DEF, ∠D = 70°, ∠E = 80°; in △PQR, ∠Q = 80°, ∠R = 30°. Are they similar?",`Using the angle sum property:
• ∠F = 30°, ∠P = 70°
So ∠D = ∠P, ∠E = ∠Q, ∠F = ∠R.
Therefore, △DEF ~ △PQR by AAA.`),e("6.3 Q2",3,"In the figure, △ODC ~ △OBA (with D, O, B and C, O, A collinear), ∠BOC = 125° and ∠CDO = 70°. Find ∠DOC, ∠DCO and ∠OAB.",`**∠DOC:**
$\\angle DOC = 180° - 125° = 55°$ (linear pair) **(1)**
**∠DCO:**
$\\angle DCO = 180° - 70° - 55° = 55°$ (angle sum in △ODC) **(1)**
**∠OAB:**
$\\angle OAB = \\angle OCD = 55°$ (△ODC ~ △OBA) **(1)**
Therefore, ∠DOC = 55°, ∠DCO = 55° and ∠OAB = 55°.`),e("6.3 Q3",3,"Diagonals AC and BD of a trapezium ABCD with AB ∥ DC intersect at O. Using a similarity criterion, show that $\\frac{OA}{OC} = \\frac{OB}{OD}$.",`**Given:** ABCD is a trapezium with AB ∥ DC, and diagonals AC and BD intersect at O.
**To prove:** $\\frac{OA}{OC} = \\frac{OB}{OD}$
**Proof:**
In △AOB and △COD:
• ∠OAB = ∠OCD (alternate angles, AB ∥ DC)
• ∠OBA = ∠ODC (alternate angles, AB ∥ DC) **(1½)**
So △AOB ~ △COD (AA). **(½)**
Hence $\\frac{OA}{OC} = \\frac{OB}{OD}$.
Hence proved. **(1)**`),e("6.3 Q4",3,"In the figure, S lies on side QR of △PQR and T is a point on QP produced beyond P, with TR joined (so ∠TQR is the same angle as ∠PQS). If $\\frac{QR}{QS} = \\frac{QT}{PR}$ and ∠1 = ∠2 (i.e. ∠PQR = ∠PRQ), show that △PQS ~ △TQR.",`**Given:** $\\frac{QR}{QS} = \\frac{QT}{PR}$ and ∠PQR = ∠PRQ.
**To prove:** △PQS ~ △TQR
**Proof:**
Since ∠PQR = ∠PRQ, PQ = PR (sides opposite equal angles). **(1)**
So $\\frac{QR}{QS} = \\frac{QT}{PQ}$, i.e. $\\frac{QS}{QR} = \\frac{PQ}{QT}$. **(1)**
In △PQS and △TQR:
• ∠Q is common
• the sides including it are proportional
So △PQS ~ △TQR (SAS).
Hence proved. **(1)**`),e("6.3 Q5",2,"S and T are points on sides PR and QR of △PQR such that ∠P = ∠RTS. Show that △RPQ ~ △RTS.",`**Given:** ∠P = ∠RTS.
**To prove:** △RPQ ~ △RTS
**Proof:**
In △RPQ and △RTS:
• ∠RPQ = ∠RTS (given)
• ∠R is common **(1½)**
So △RPQ ~ △RTS (AA).
Hence proved. **(½)**`),e("6.3 Q6",2,"In the figure, △ABE ≅ △ACD (with D on AB, E on AC). Show that △ADE ~ △ABC.",`**Given:** △ABE ≅ △ACD.
**To prove:** △ADE ~ △ABC
**Proof:**
AB = AC and AE = AD (CPCT, from the congruence)
So $\\frac{AD}{AB} = \\frac{AE}{AC}$. **(1)**
∠A is common, so △ADE ~ △ABC (SAS).
Hence proved. **(1)**`),e("6.3 Q7",3,"Altitudes AD and CE of △ABC intersect at P. Show that (i) △AEP ~ △CDP (ii) △ABD ~ △CBE (iii) △AEP ~ △ADB (iv) △PDC ~ △BEC.",`**(i) △AEP ~ △CDP:**
• ∠AEP = ∠CDP = 90°
• ∠APE = ∠CPD (vertically opposite)
So the triangles are similar by AA. **(1)**
**(ii) △ABD ~ △CBE:**
• ∠ADB = ∠CEB = 90°
• ∠B common
So the triangles are similar by AA. **(½)**
**(iii) △AEP ~ △ADB:**
• ∠AEP = ∠ADB = 90°
• ∠PAE = ∠BAD (common)
So the triangles are similar by AA. **(1)**
**(iv) △PDC ~ △BEC:**
• ∠PDC = ∠BEC = 90°
• ∠PCD = ∠BCE (common)
So the triangles are similar by AA. **(½)**`),e("6.3 Q8",3,"E is a point on side AD produced of a parallelogram ABCD, and BE intersects CD at F. Show that △ABE ~ △CFB.",`**Given:** ABCD is a parallelogram, E is on AD produced, and BE intersects CD at F.
**To prove:** △ABE ~ △CFB
**Proof:**
In △ABE and △CFB:
• ∠A = ∠C (opposite angles of a parallelogram) **(1)**
• ∠AEB = ∠CBF (alternate angles, AE ∥ BC) **(1)**
So △ABE ~ △CFB (AA).
Hence proved. **(1)**`),e("6.3 Q9",3,"ABC and AMP are two right triangles, right-angled at B and M respectively (with A common, M on AC). Prove that (i) △ABC ~ △AMP (ii) $\\frac{CA}{PA} = \\frac{BC}{MP}$.",`**(i)**
In △ABC and △AMP:
• ∠ABC = ∠AMP = 90°
• ∠A is common
So △ABC ~ △AMP (AA). **(2)**
**(ii)**
Corresponding sides of similar triangles are proportional:
$\\frac{CA}{PA} = \\frac{BC}{MP}$
Hence proved. **(1)**`),e("6.3 Q10",3,"CD and GH are the bisectors of ∠ACB and ∠EGF, with D on AB and H on FE of △ABC and △EFG. If △ABC ~ △FEG, show that (i) $\\frac{CD}{GH} = \\frac{AC}{FG}$ (ii) △DCB ~ △HGE (iii) △DCA ~ △HGF.",`Since △ABC ~ △FEG:
• ∠A = ∠F, ∠B = ∠E, ∠ACB = ∠FGE
• so their halves ∠ACD = ∠FGH and ∠DCB = ∠HGE (CD and GH are bisectors) **(1)**
**(iii)** In △DCA and △HGF:
• ∠A = ∠F
• ∠ACD = ∠FGH
AA, so △DCA ~ △HGF. **(½)**
**(i)** Hence:
$\\frac{CD}{GH} = \\frac{AC}{FG}$ **(½)**
**(ii)** In △DCB and △HGE:
• ∠B = ∠E
• ∠DCB = ∠HGE
So △DCB ~ △HGE (AA). **(1)**`),e("6.3 Q11",3,"E is a point on side CB produced of an isosceles △ABC with AB = AC. If AD ⊥ BC and EF ⊥ AC, prove that △ABD ~ △ECF.",`**Given:** In isosceles △ABC, AB = AC, AD ⊥ BC and EF ⊥ AC.
**To prove:** △ABD ~ △ECF
**Proof:**
AB = AC ⇒ ∠ABC = ∠ACB (angles opposite equal sides)
So ∠ABD = ∠ECF. **(1½)**
∠ADB = ∠EFC = 90° (given) **(1)**
So △ABD ~ △ECF (AA).
Hence proved. **(½)**`),e("6.3 Q12",5,"Sides AB and BC and median AD of △ABC are respectively proportional to sides PQ and QR and median PM of △PQR. Show that △ABC ~ △PQR.",`**Given:** $\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AD}{PM}$, where AD and PM are medians. **(1)**
**To prove:** △ABC ~ △PQR
**Proof:**
BD = $\\frac12$BC, QM = $\\frac12$QR (D, M are mid-points)
So $\\frac{BD}{QM} = \\frac{BC}{QR}$. **(1)**
Hence $\\frac{AB}{PQ} = \\frac{BD}{QM} = \\frac{AD}{PM}$
So △ABD ~ △PQM (SSS). **(1)**
So ∠B = ∠Q (corresponding angles of similar triangles). **(1)**
In △ABC and △PQR:
• $\\frac{AB}{PQ} = \\frac{BC}{QR}$
• ∠B = ∠Q
So △ABC ~ △PQR (SAS).
Hence proved. **(1)**`),e("6.3 Q13",3,"D is a point on side BC of △ABC such that ∠ADC = ∠BAC. Show that $CA^2 = CB\\cdot CD$.",`**Given:** ∠ADC = ∠BAC.
**To prove:** $CA^2 = CB\\cdot CD$
**Proof:**
In △ADC and △BAC:
• ∠ADC = ∠BAC (given)
• ∠C is common **(1)**
So △ADC ~ △BAC (AA). **(1)**
$\\frac{CA}{CB} = \\frac{CD}{CA}$ (corresponding sides)
$CA^2 = CB\\cdot CD$
Hence proved. **(1)**`),e("6.3 Q14",5,"Sides AB and AC and median AD of △ABC are respectively proportional to sides PQ and PR and median PM of △PQR. Show that △ABC ~ △PQR.",`**Given:** $\\frac{AB}{PQ} = \\frac{AC}{PR} = \\frac{AD}{PM}$, where AD and PM are medians.
**To prove:** △ABC ~ △PQR
**Construction:** Produce AD to E with DE = AD, and PM to N with MN = PM; join BE, CE, QN, RN.
**Proof:**
ABEC and PQNR are parallelograms (diagonals bisect each other), so BE = AC, QN = PR. **(1½)**
Then $\\frac{AB}{PQ} = \\frac{AC}{PR} = \\frac{AD}{PM}$ gives:
$\\frac{AB}{PQ} = \\frac{BE}{QN} = \\frac{AE}{PN}$ (AE = 2AD, PN = 2PM)
So △ABE ~ △PQN (SSS) and ∠BAE = ∠QPN. **(1½)**
Similarly △ACE ~ △PRN, so ∠CAE = ∠RPN. **(1)**
Adding, ∠BAC = ∠QPR.
With $\\frac{AB}{PQ} = \\frac{AC}{PR}$, △ABC ~ △PQR (SAS).
Hence proved. **(1)**`,{hard:!0}),e("6.3 Q15",3,"A vertical pole of length 6 m casts a shadow 4 m long on the ground, and at the same time a tower casts a shadow 28 m long. Find the height of the tower.",`Let the height of the tower be h m.
The Sun's rays make the same angle, and both objects are vertical: the two triangles are similar (AA). **(1)**
$\\frac{h}{28} = \\frac64$ **(1)**
$h = 42$ **(1)**
Therefore, the height of the tower is 42 m.`,{value:42}),e("6.3 Q16",3,"If AD and PM are medians of △ABC and △PQR respectively, where △ABC ~ △PQR, prove that $\\frac{AB}{PQ} = \\frac{AD}{PM}$.",`**Given:** △ABC ~ △PQR, with medians AD and PM.
**To prove:** $\\frac{AB}{PQ} = \\frac{AD}{PM}$
**Proof:**
△ABC ~ △PQR ⇒ $\\frac{AB}{PQ} = \\frac{BC}{QR}$ and ∠B = ∠Q **(1)**
$\\frac{BD}{QM} = \\frac{BC/2}{QR/2} = \\frac{BC}{QR} = \\frac{AB}{PQ}$ (D, M are mid-points) **(1)**
So △ABD ~ △PQM (SAS), giving:
$\\frac{AB}{PQ} = \\frac{AD}{PM}$
Hence proved. **(1)**`),a("If △ABC ~ △EDF and △ABC is not similar to △DEF, which is NOT true?",["BC · EF = AC · FD","AB · EF = AC · DE","BC · DE = AB · EF","BC · DE = AB · FD"],"BC · DE = AB · EF",`From △ABC ~ △EDF:
$\\frac{AB}{ED} = \\frac{BC}{DF} = \\frac{AC}{EF}$
• BC·DE = AB·DF (so (d) is true)
• (c) does not follow.
Therefore, the answer is **(c)** BC · DE = AB · EF.`,"Exemplar-style"),a("If in two triangles ABC and PQR, $\\frac{AB}{QR} = \\frac{BC}{PR} = \\frac{CA}{PQ}$, then",["△PQR ~ △CAB","△PQR ~ △ABC","△CBA ~ △PQR","△BCA ~ △PQR"],"△PQR ~ △CAB",`Correspondence: A ↔ Q, B ↔ R, C ↔ P, i.e. P ↔ C, Q ↔ A, R ↔ B.
Therefore, the answer is **(a)** △PQR ~ △CAB.`,"Exemplar-style"),a("In △ABC and △DEF, ∠B = ∠E, ∠F = ∠C and AB = 3DE. Then the triangles are",["congruent but not similar","similar but not congruent","neither congruent nor similar","congruent as well as similar"],"similar but not congruent",`• AA gives similarity.
• AB = 3DE shows they are not the same size.
Therefore, the answer is **(b)** similar but not congruent.`,"Exemplar-style"),t(2,"In △ABC, AB = 3 cm, BC = 4 cm and CA = 5 cm; in △PQR, PQ = 6 cm, QR = 8 cm and RP = 10 cm. Are the triangles similar? If so, state the criterion and the correspondence.",`$\\frac{AB}{PQ} = \\frac36$, $\\frac{BC}{QR} = \\frac48$, $\\frac{CA}{RP} = \\frac5{10}$
All are equal to $\\frac12$. **(1)**
Therefore, △ABC ~ △PQR by the SSS criterion (A ↔ P, B ↔ Q, C ↔ R). **(1)**`),t(3,"In △PQR, PD ⊥ QR with D on QR, and $PD^2 = QD\\cdot DR$. Prove that △PDQ ~ △RDP and hence that ∠QPR = 90°.",`**Given:** In △PQR, PD ⊥ QR and $PD^2 = QD\\cdot DR$.
**To prove:** △PDQ ~ △RDP and ∠QPR = 90°
**Proof:**
$\\frac{PD}{DR} = \\frac{QD}{PD}$ (from $PD^2 = QD\\cdot DR$)
∠PDQ = ∠RDP = 90°
So △PDQ ~ △RDP (SAS). **(1½)**
Then ∠QPD = ∠PRD (corresponding angles).
In △PDR, ∠PRD + ∠RPD = 90°
So ∠QPD + ∠RPD = 90°, i.e. ∠QPR = 90°.
Hence proved. **(1½)**`,{hard:!0}),a("In △ABC, DE ∥ BC with AD = 2 cm, AB = 6 cm, AC = 9 cm. Then AE is",["3 cm","4.5 cm","6 cm","2 cm"],"3 cm",`**BPT:** DE ∥ BC, so:
$\\frac{AD}{AB} = \\frac{AE}{AC}$
$\\frac26 = \\frac{AE}9 \\Rightarrow AE = 9\\times\\frac13 = 3$ cm
Therefore, the answer is **(a)** 3 cm.`),a("If △ABC ~ △PQR with $\\frac{BC}{QR} = \\frac13$, then $\\frac{AB}{PQ}$ is",["3","$\\frac13$","9","$\\frac19$"],"$\\frac13$",`All corresponding sides have the same ratio, so $\\frac{AB}{PQ} = \\frac{BC}{QR}$.
Therefore, the answer is **(b)** $\\frac13$.`),a("A 1.5 m tall boy casts a 3 m shadow. At the same time a tree casts a 30 m shadow. The tree is",["15 m","60 m","45 m","20 m"],"15 m",`The boy and the tree, with their shadows, form **similar triangles** (the Sun’s angle is the same).
$\\frac h{30} = \\frac{1.5}3$
$h = 30\\times0.5 = 15$ m
Therefore, the answer is **(a)** 15 m.`),a("In △ABC, D and E are midpoints of AB and AC. If BC = 8 cm, then DE is",["2 cm","4 cm","8 cm","16 cm"],"4 cm",`**Midpoint theorem:** the segment joining the midpoints of two sides is parallel to the third side and **half** of it.
$DE = \\frac12\\times8 = 4$ cm
Therefore, the answer is **(b)** 4 cm.`),a("Which is NOT a similarity criterion?",["AA (two angles equal)","SAS (an angle equal, sides about it in ratio)","SSS (all three sides in the same ratio)","ASA (two angles and the included side equal)"],"ASA (two angles and the included side equal)",`ASA with equal sides is a congruence criterion, not a similarity criterion.
Therefore, the answer is **(d)** ASA (two angles and the included side equal).`),i("If a line divides two sides of a triangle in the same ratio, it is parallel to the third side.","This is the converse of the Basic Proportionality Theorem.",0,`• The BPT says: a line parallel to one side divides the other two in the same ratio.
• Its **converse** says: a line dividing two sides in the same ratio is parallel to the third side.
• **Assertion:** A states the converse. A is **true**.
• **Reason:** R names it. R is **true**, and R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),i("All squares are similar.","Two polygons are similar if their corresponding angles are equal and corresponding sides proportional.",0,`• **Assertion:** all angles of squares are 90° and all sides are in one ratio. A is **true**.
• **Reason:** R gives the test. R is **true**, and R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),i("A square and a rhombus (that is not a square) of the same side are similar.","Similar polygons need equal corresponding angles.",3,`• **Assertion:** A is false (angles differ).
• **Reason:** R is true.
Therefore, the answer is **(d)** A is false but R is true.`),n(2,"In △ABC, DE ∥ BC. If $\\frac{AD}{DB} = \\frac35$ and AC = 4.8 cm, find AE.",`Since DE ∥ BC, by BPT:
$\\frac{AE}{EC} = \\frac{AD}{DB} = \\frac35$
Let $AE = 3k$ and $EC = 5k$.
$AC = AE + EC = 8k$
$\\frac{AE}{AC} = \\frac38$ **(1)**
Since $AC = 4.8$ cm:
$AE = \\frac38\\times4.8 = 1.8$ cm **(1)**
Therefore, AE = 1.8 cm.`,{value:1.8}),n(2,"In △ABC, DE ∥ BC, AD = x, DB = x − 2, AE = x + 2, EC = x − 1. Find x.",`Since DE ∥ BC, by BPT:
$\\frac{AD}{DB} = \\frac{AE}{EC}$
$\\frac x{x - 2} = \\frac{x + 2}{x - 1}$ **(1)**
Cross-multiplying:
$x(x - 1) = (x + 2)(x - 2)$
$x^2 - x = x^2 - 4$
$x = 4$ **(1)**
Therefore, x = 4.`,{value:4}),n(3,"In a quadrilateral ABCD, P, Q, R and S are the midpoints of AB, BC, CD and DA. Prove that PQRS is a parallelogram.",`**Given:** P, Q, R and S are the midpoints of AB, BC, CD and DA of quadrilateral ABCD.
**To prove:** PQRS is a parallelogram.
**Construction:** Draw diagonal AC.
**Proof:**
In △ABC, PQ ∥ AC and PQ = $\\frac12$AC (midpoint theorem) **(1)**
In △ADC, SR ∥ AC and SR = $\\frac12$AC (midpoint theorem) **(1)**
So PQ ∥ SR and PQ = SR.
Therefore, PQRS is a parallelogram. Hence proved. **(1)**`),n(3,"In △ABC, P and Q are points on AB and AC such that AP = 2 cm, PB = 4 cm, AQ = 3 cm and QC = 6 cm. Show that PQ ∥ BC and that BC = 3PQ.",`**Showing PQ ∥ BC:**
$\\frac{AP}{PB} = \\frac24 = \\frac12$
$\\frac{AQ}{QC} = \\frac36 = \\frac12$
So by the converse of BPT, PQ ∥ BC. **(1)**
**Showing BC = 3PQ:**
In △APQ and △ABC:
• ∠A is common
• ∠APQ = ∠ABC (corresponding angles, PQ ∥ BC)
So △APQ ~ △ABC (AA). **(1)**
Hence:
$\\frac{PQ}{BC} = \\frac{AP}{AB} = \\frac26 = \\frac13$
i.e. BC = 3PQ. Hence proved. **(1)**`,{tip:"Use AB = AP + PB = 6 cm, not PB, in the side ratio."}),n(5,"Prove that if a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio. Using this, find AD in △ABC with DE ∥ BC, DB = 6 cm, AE = 3 cm, EC = 4.5 cm.",`**Given:** In △ABC, DE ∥ BC with D on AB and E on AC.
**To prove:** $\\frac{AD}{DB} = \\frac{AE}{EC}$
**Construction:** Join BE and CD; draw DM ⊥ AC and EN ⊥ AB. **(1)**
**Proof:**
$\\frac{\\text{ar}(ADE)}{\\text{ar}(BDE)} = \\frac{\\frac12 AD\\cdot EN}{\\frac12 DB\\cdot EN} = \\frac{AD}{DB}$ … (i)
$\\frac{\\text{ar}(ADE)}{\\text{ar}(DEC)} = \\frac{\\frac12 AE\\cdot DM}{\\frac12 EC\\cdot DM} = \\frac{AE}{EC}$ … (ii) **(1)**
ar(BDE) = ar(DEC) (same base DE, between the same parallels DE and BC), so from (i) and (ii):
$\\frac{AD}{DB} = \\frac{AE}{EC}$
Hence proved. **(1)**
**Applying it:**
$\\frac{AD}{DB} = \\frac{AE}{EC}$
$\\frac{AD}{6} = \\frac3{4.5}$ **(1)**
$AD = \\frac{6\\times3}{4.5} = 4$ **(1)**
Therefore, AD = 4 cm.`,{value:4}),o(`A flag pole 18 m high casts a shadow 9.6 m long. Nearby, a vertical tower casts a shadow 32 m long at the same time.
(i) Why are the two triangles similar? (1)
(ii) Find the height of the tower. (2)
(iii) A 1.5 m boy stands nearby. How long is his shadow? (1)`,`**(i)**
• Both are vertical (90° with the ground).
• The Sun's rays make the same angle with the ground.
So the triangles are similar by AA.
**(ii)**
Let the height of the tower be h m.
$\\frac h{32} = \\frac{18}{9.6}$
$h = 60$
The height of the tower is 60 m.
**(iii)**
Let the boy's shadow be s m.
$\\frac s{1.5} = \\frac{9.6}{18}$
$s = 0.8$
His shadow is 0.8 m long.`),o(`A photograph of a triangular plot is 5 cm by 7 cm by 9 cm (sides). The actual plot has its shortest side 25 m.
(i) What is the scale factor? (1)
(ii) Find the other two sides of the plot. (2)
(iii) Find the perimeter of the plot. (1)`,`**(i)**
25 m : 5 cm, i.e. 1 cm represents 5 m (scale factor 500).
**(ii)**
• $7\\times5 = 35$ m
• $9\\times5 = 45$ m
**(iii)**
$\\text{Perimeter} = 25 + 35 + 45 = 105$ m`),a("Devansh proved that △ABC ~ △PQR by the SAS criterion, using ∠C = ∠R. Which equality of ratios must he also have shown?",["$\\frac{AC}{PR} = \\frac{BC}{QR}$","$\\frac{AB}{PQ} = \\frac{AC}{PR}$","$\\frac{AB}{PQ} = \\frac{BC}{QR}$","$\\frac{AC}{QR} = \\frac{BC}{PR}$"],"$\\frac{AC}{PR} = \\frac{BC}{QR}$",`**SAS:** the equal angle must be **included** between the two pairs of proportional sides.
• The sides that make ∠C are CA and CB.
• The sides that make ∠R are RP and RQ.
So he needs $\\frac{AC}{PR} = \\frac{BC}{QR}$.
Therefore, the answer is **(a)** $\\frac{AC}{PR} = \\frac{BC}{QR}$.`,"CBSE 2026 (also 2023)"),a("The perimeters of two similar triangles ABC and PQR are 56 cm and 48 cm respectively. Then $\\frac{PQ}{AB}$ equals",["$\\frac78$","$\\frac67$","$\\frac76$","$\\frac87$"],"$\\frac67$",`In similar triangles every side is multiplied by the same scale factor, so the perimeters are in the same ratio as the corresponding sides.
$\\frac{PQ}{AB} = \\frac{\\text{perimeter of } PQR}{\\text{perimeter of } ABC} = \\frac{48}{56} = \\frac67$
Therefore, the answer is **(b)** $\\frac67$.`,"CBSE 2024 (also 2026)"),a("In △ABC, DE ∥ BC with D on AB and E on AC. If AD = 5 cm, DB = 2.5 cm and BC = 12 cm, then DE is",["10 cm","6 cm","8 cm","7.5 cm"],"8 cm",`DE ∥ BC, so △ADE ~ △ABC (AA: ∠A common, ∠ADE = ∠ABC).
$\\frac{DE}{BC} = \\frac{AD}{AB} = \\frac{5}{7.5} = \\frac23$
$DE = \\frac23\\times12 = 8$ cm
(Use AB = AD + DB, not DB.)
Therefore, the answer is **(c)** 8 cm.`,"CBSE 2024 (also 2026)"),a("Two chords AB and CD of a circle intersect at a point P inside the circle. Which statement is correct?",["△ADP ~ △CBA","△ADP ~ △BPC","△ADP ~ △BCP","△ADP ~ △CBP"],"△ADP ~ △CBP",`• ∠DAP = ∠BCP (both stand on arc DB, angles in the same segment)
• ∠APD = ∠CPB (vertically opposite)
So A ↔ C, P ↔ P, D ↔ B: △ADP ~ △CBP (AA).
Therefore, the answer is **(d)** △ADP ~ △CBP.`,"CBSE 2024"),{...n(2,"Points E, B, C and F lie on a straight line in that order, and A and D lie on the same side of it, with AB ∥ DE and AC ∥ DF. Show that △ABC ~ △DEF. If BC = 10 cm, EB = CF = 5 cm and AB = 7 cm, find DE.",`**Showing △ABC ~ △DEF:**
• AB ∥ DE ⇒ ∠ABC = ∠DEF (corresponding angles, transversal EF)
• AC ∥ DF ⇒ ∠ACB = ∠DFE (corresponding angles, transversal EF)
So △ABC ~ △DEF (AA). **(1)**
**Finding DE:**
EF = 5 + 10 + 5 = 20 cm
$\\frac{DE}{AB} = \\frac{EF}{BC} = \\frac{20}{10} = 2$
DE = 2 × 7 = 14 cm **(1)**
Therefore, DE = 14 cm.`,{value:14}),src:"CBSE 2026"},{...n(5,"Through the mid-point Q of side CD of a parallelogram ABCD, the line AR is drawn which meets the diagonal BD at P and BC produced at R. Prove that (i) AQ = QR (ii) PR = 2AP (iii) AP = 2PQ.",`**Given:** ABCD is a parallelogram and Q is the mid-point of CD. The line AQ, produced, meets BC produced at R and cuts the diagonal BD at P.
**To prove:** (i) AQ = QR (ii) PR = 2AP (iii) AP = 2PQ
**Proof:**
**(i) AQ = QR**
In △ADQ and △RCQ:
• DQ = CQ (Q is the mid-point of CD)
• ∠AQD = ∠RQC (vertically opposite angles)
• ∠ADQ = ∠RCQ (alternate angles, AD ∥ BR)
So △ADQ ≅ △RCQ (ASA congruence rule).
Hence AQ = QR and AD = CR (CPCT). **(2)**
**(ii) PR = 2AP**
BR = BC + CR = AD + AD = 2AD (BC = AD, opposite sides of a parallelogram)
In △APD and △RPB:
• ∠PAD = ∠PRB (alternate angles, AD ∥ BR)
• ∠APD = ∠RPB (vertically opposite angles)
So △APD ~ △RPB (AA similarity criterion). **(1)**
So their corresponding sides are proportional:
$\\frac{AP}{PR} = \\frac{AD}{RB} = \\frac{AD}{2AD} = \\frac12$
Therefore, PR = 2AP. **(1)**
**(iii) AP = 2PQ**
$AR = AP + PR = AP + 2AP = 3AP$
From (i), Q is the mid-point of AR:
$AQ = \\frac12 AR = \\frac32 AP$
$PQ = AQ - AP = \\frac32 AP - AP = \\frac12 AP$
Therefore, AP = 2PQ.
Hence proved. **(1)**`,{tip:"The same steps prove the older version of this question: through the mid-point M of CD, BM meets AC at L and AD produced at E. △BMC ≅ △EMD gives DE = BC, so AE = 2BC, and △AEL ~ △CBL gives EL = 2BL."}),src:"CBSE 2026 (also 2024, 2023)"},{...n(5,"D is the mid-point of side BC of △ABC. E lies on AB and F on AC, and CE and BF intersect at a point O on AD. AD is produced to G such that OD = DG. Prove that (i) OBGC is a parallelogram (ii) EF ∥ BC (iii) △AEF ~ △ABC.",`**(i) OBGC is a parallelogram**
In quadrilateral OBGC, the diagonals BC and OG bisect each other at D (BD = DC and OD = DG).
So OBGC is a parallelogram. **(1)**
**(ii) EF ∥ BC**
Hence BG ∥ OC, i.e. BG ∥ EO.
In △ABG, EO ∥ BG:
$\\frac{AE}{EB} = \\frac{AO}{OG}$ … (i) (BPT) **(1)**
Also CG ∥ OB, i.e. CG ∥ FO.
In △ACG, FO ∥ CG:
$\\frac{AF}{FC} = \\frac{AO}{OG}$ … (ii) (BPT) **(1)**
From (i) and (ii):
$\\frac{AE}{EB} = \\frac{AF}{FC}$
So, by the converse of BPT, EF ∥ BC. **(1)**
**(iii) △AEF ~ △ABC**
In △AEF and △ABC:
• ∠A is common
• ∠AEF = ∠ABC (corresponding angles, EF ∥ BC)
So △AEF ~ △ABC (AA). Hence proved. **(1)**`),src:"CBSE 2026"},{...n(3,"In a parallelogram ABCD, E is any point on side BC. The diagonal BD meets AE at F. Prove that DF × EF = FB × FA.",`**Given:** ABCD is a parallelogram, E is on BC, and diagonal BD meets AE at F.
**To prove:** DF × EF = FB × FA
**Proof:**
In △FAD and △FEB:
• ∠FAD = ∠FEB (alternate angles, AD ∥ BC, i.e. AD ∥ BE) **(1)**
• ∠AFD = ∠EFB (vertically opposite angles)
So △FAD ~ △FEB (AA). **(1)**
Hence:
$\\frac{FA}{FE} = \\frac{FD}{FB}$
i.e. DF × EF = FB × FA. Hence proved. **(1)**`,{tip:"A 2026 MCQ used the same pair of triangles with the line through a point F on AB: if AF = 7 cm, FB = 3 cm and EF = 4 cm (E on CB produced, D–F–E collinear), then △AFD ~ △BFE gives FD = $\\frac{7\\times4}3 = \\frac{28}3$ cm."}),src:"CBSE 2025 (also 2026)"},{...n(5,"A, B and C are points on a straight line, with B between A and C. PA, QB and RC are each perpendicular to AC, with P and R on the same side of AC, and Q is the point where PC and RA intersect. If PA = x units, QB = y units and RC = z units, prove that $\\frac1x + \\frac1z = \\frac1y$.",`**Given:** PA = x, QB = y, RC = z, each perpendicular to AC.
**To prove:** $\\frac1x + \\frac1z = \\frac1y$
**Proof:**
PA, QB and RC are all perpendicular to AC, so PA ∥ QB ∥ RC. **(1)**
In △CBQ and △CAP:
• ∠C is common
• ∠CBQ = ∠CAP = 90°
So △CBQ ~ △CAP (AA) and:
$\\frac{y}{x} = \\frac{CB}{CA}$ … (i) **(1)**
In △ABQ and △ACR:
• ∠A is common
• ∠ABQ = ∠ACR = 90°
So △ABQ ~ △ACR (AA) and:
$\\frac{y}{z} = \\frac{AB}{AC}$ … (ii) **(1)**
Adding (i) and (ii):
$\\frac yx + \\frac yz = \\frac{CB + AB}{AC} = \\frac{AC}{AC} = 1$ **(1)**
Dividing by y:
$\\frac1x + \\frac1z = \\frac1y$
Hence proved. **(1)**`),src:"CBSE 2025"},{...n(2,"The segments AC and BD intersect at E. If $\\frac{EA}{EC} = \\frac{EB}{ED}$, prove that △EAB ~ △ECD.",`**Given:** $\\frac{EA}{EC} = \\frac{EB}{ED}$
**To prove:** △EAB ~ △ECD
**Proof:**
In △EAB and △ECD:
• $\\frac{EA}{EC} = \\frac{EB}{ED}$ (given) **(½)**
• ∠AEB = ∠CED (vertically opposite angles), and this angle is included between the proportional sides **(1)**
So △EAB ~ △ECD (SAS). Hence proved. **(½)**`),src:"CBSE 2024"},{...n(2,"The segments AB and CD intersect at O, and AD and CB are joined. If OA × OB = OC × OD, show that ∠A = ∠C and ∠B = ∠D.",`**Given:** OA × OB = OC × OD
**To prove:** ∠A = ∠C and ∠B = ∠D
**Proof:**
$\\frac{OA}{OC} = \\frac{OD}{OB}$ (from OA × OB = OC × OD)
∠AOD = ∠COB (vertically opposite) **(1)**
So △AOD ~ △COB (SAS).
The corresponding angles are equal: ∠A = ∠C and ∠D = ∠B.
Hence proved. **(1)**`),src:"CBSE 2025"},{...n(2,"In △ABC, ∠BAC = 90° and DEFG is a square with D and E on BC (in the order B, D, E, C), G on AB and F on AC. Prove that △AGF ~ △DBG and hence that AG × DG = AF × DB.",`**Given:** ∠BAC = 90° and DEFG is a square with D, E on BC, G on AB and F on AC.
**To prove:** △AGF ~ △DBG and AG × DG = AF × DB
**Proof:**
GF ∥ BC (opposite sides of a square)
So ∠AGF = ∠GBD (corresponding angles)
∠GAF = ∠BDG = 90°
So △AGF ~ △DBG (AA). **(1)**
Hence:
$\\frac{AG}{DB} = \\frac{AF}{DG}$
i.e. AG × DG = AF × DB. Hence proved. **(1)**`),src:"CBSE 2026"},{...n(3,"In △ABC, CD is the perpendicular bisector of AB (D on AB). E is a point on CB, EF ⊥ CD with F on CD, and AE intersects CD at G. Prove that $\\frac{CF}{CD} = \\frac{FG}{DG}$.",`**Given:** CD is the perpendicular bisector of AB, EF ⊥ CD, and AE meets CD at G.
**To prove:** $\\frac{CF}{CD} = \\frac{FG}{DG}$
**Proof:**
EF ⊥ CD and AB ⊥ CD, so EF ∥ AB.
In △CFE and △CDB:
• ∠C is common
• ∠CFE = ∠CDB = 90°
So △CFE ~ △CDB and:
$\\frac{CF}{CD} = \\frac{FE}{DB}$ … (i) **(1)**
In △GFE and △GDA:
• ∠GFE = ∠GDA = 90°
• ∠FGE = ∠DGA (vertically opposite)
So △GFE ~ △GDA and:
$\\frac{FG}{DG} = \\frac{FE}{DA}$ … (ii) **(1)**
D is the mid-point of AB, so DA = DB, and (i) and (ii) give:
$\\frac{CF}{CD} = \\frac{FG}{DG}$
Hence proved. **(1)**`),src:"CBSE 2023"},{...n(3,"D and E lie on sides AB and AC of △ABC, and F and G lie on BC. If △FEC ≅ △GDB and ∠ADE = ∠AED, prove that △ADE ~ △ABC.",`**Given:** △FEC ≅ △GDB and ∠ADE = ∠AED.
**To prove:** △ADE ~ △ABC
**Proof:**
EC = DB (CPCT, from △FEC ≅ △GDB) **(1)**
∠ADE = ∠AED, so AD = AE (sides opposite equal angles).
Hence $\\frac{AD}{DB} = \\frac{AE}{EC}$, and by the converse of BPT, DE ∥ BC. **(1)**
In △ADE and △ABC:
• ∠A is common
• ∠ADE = ∠ABC (corresponding angles)
So △ADE ~ △ABC (AA). Hence proved. **(1)**`),src:"CBSE 2024"},{...n(3,"△ABC and △DBC lie on the same base BC, on opposite sides of it, and AD meets BC at O. Prove that $\\frac{\\text{ar}(ABC)}{\\text{ar}(DBC)} = \\frac{AO}{DO}$.",`**Given:** △ABC and △DBC on the same base BC, on opposite sides, with AD meeting BC at O.
**To prove:** $\\frac{\\text{ar}(ABC)}{\\text{ar}(DBC)} = \\frac{AO}{DO}$
**Construction:** Draw AM ⊥ BC and DN ⊥ BC.
**Proof:**
$\\frac{\\text{ar}(ABC)}{\\text{ar}(DBC)} = \\frac{\\frac12 BC\\cdot AM}{\\frac12 BC\\cdot DN} = \\frac{AM}{DN}$ … (i) **(1)**
In △AMO and △DNO:
• ∠AMO = ∠DNO = 90°
• ∠AOM = ∠DON (vertically opposite)
So △AMO ~ △DNO (AA). **(1)**
Hence $\\frac{AM}{DN} = \\frac{AO}{DO}$, so from (i):
$\\frac{\\text{ar}(ABC)}{\\text{ar}(DBC)} = \\frac{AO}{DO}$
Hence proved. **(1)**`),src:"CBSE 2023"},{...n(3,"D is a point on side AB of △ABC such that ∠ADC = ∠BCA. Prove that △ACB ~ △ADC. Hence find BD if AC = 8 cm and AD = 3 cm.",`**(i) △ACB ~ △ADC**
**Given:** D is a point on side AB of △ABC such that ∠ADC = ∠BCA.
**To prove:** △ACB ~ △ADC
**Proof:**
In △ACB and △ADC:
• ∠BCA = ∠CDA (given)
• ∠CAB = ∠DAC (common angle)
So △ACB ~ △ADC (AA similarity criterion). **(1)**
**(ii) Finding BD** (AC = 8 cm, AD = 3 cm)
Since △ACB ~ △ADC, their corresponding sides are proportional:
$\\frac{AC}{AD} = \\frac{AB}{AC}$
$AC^2 = AB \\cdot AD$
$64 = 3AB \\Rightarrow AB = \\frac{64}3$ cm **(1)**
$BD = AB - AD = \\frac{64}3 - 3 = \\frac{55}3$ cm **(1)**
Therefore, $BD = \\frac{55}3$ cm.`,{tip:"Same idea in a 2025 MCQ: in △ABC with ∠BAC = 90° and AD ⊥ BC, △ADC ~ △BAC gives $AC^2 = BC\\cdot DC$; with BC = 16 cm and DC = 4 cm, AC = 8 cm."}),src:"CBSE 2023 (also 2025)"},o(`A carrom board is a square ABCD of side 65 cm, with A and B the corners of the bottom edge and C the corner above B. A disc at P is 9 cm from edge AD and 35 cm from edge AB; Q is the foot of the perpendicular from P to AB, so PQ = 35 cm and AQ = 9 cm. The disc is struck, hits edge AB at R and goes straight into the pocket at C. Let BR = x cm, ∠PRQ = α and ∠CRB = β, and let RT be perpendicular to AB at R.
(i) Using the law of reflection ∠PRT = ∠CRT, prove that α = β. (1)
(ii) Prove that △PQR ~ △CBR. (1)
(iii) Find the value of x. (2)`,`**(i)**
∠PRT = ∠CRT (law of reflection) and ∠TRQ = ∠TRB = 90°, so:
$\\alpha = 90° - \\angle PRT = 90° - \\angle CRT = \\beta$
**(ii)**
In △PQR and △CBR:
• ∠PQR = ∠CBR = 90°
• ∠PRQ = ∠CRB (part (i))
So △PQR ~ △CBR (AA).
**(iii)**
QR = AB − AQ − BR = 65 − 9 − x = 56 − x
From the similarity:
$\\frac{PQ}{CB} = \\frac{QR}{BR}$
$\\frac{35}{65} = \\frac{56 - x}{x}$
$35x = 65(56 - x)$
$100x = 3640$
Therefore, x = 36.4 cm.`,"CBSE 2026"),a("In △ABC, DE ∥ BC with D on AB and E on AC. If AD = 2.4 cm, DB = 4 cm and AE = 2 cm, then the length of AC is",["$\\frac{10}3$ cm","$\\frac3{10}$ cm","$\\frac{16}3$ cm","1.2 cm"],"$\\frac{16}3$ cm",`By BPT:
$\\frac{AD}{DB} = \\frac{AE}{EC}$
$\\frac{2.4}4 = \\frac2{EC} \\Rightarrow EC = \\frac8{2.4} = \\frac{10}3$ cm
Hence:
$AC = AE + EC = 2 + \\frac{10}3 = \\frac{16}3$ cm
(Do not stop at EC!)
Therefore, the answer is **(c)** $\\frac{16}3$ cm.`,"CBSE 2024 (also 2023)"),a("If △ABC ~ △PQR, ∠A = 32° and ∠R = 65°, then the measure of ∠B is",["32°","65°","83°","97°"],"83°",`Since △ABC ~ △PQR, corresponding angles are equal, so ∠C = ∠R = 65°.
By angle sum property in △ABC:
$\\angle B = 180° - 32° - 65° = 83°$
Therefore, the answer is **(c)** 83°.`,"CBSE 2023"),a("If △ABC ~ △QPR with AC = 6 cm, BC = 5 cm, QR = 3 cm and PR = x, then the value of x is",["3.6 cm","2.5 cm","10 cm","3.2 cm"],"2.5 cm",`Match vertices in order (A ↔ Q, B ↔ P, C ↔ R):
$\\frac{AC}{QR} = \\frac{BC}{PR}$
$\\frac63 = \\frac5x \\Rightarrow x = 2.5$ cm
Therefore, the answer is **(b)** 2.5 cm.`,"CBSE 2023 (also 2024)"),{...n(2,"If △ABC ~ △PQR in which AB = 6 cm, BC = 4 cm, AC = 8 cm and PR = 6 cm, find the length of $(PQ + QR)$.",`Since △ABC ~ △PQR:
$\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} = \\frac86 = \\frac43$ **(1)**
$PQ = 6\\times\\frac34 = 4.5$ cm
$QR = 4\\times\\frac34 = 3$ cm
$PQ + QR = 4.5 + 3 = 7.5$ cm **(1)**
Therefore, PQ + QR = 7.5 cm.`,{value:7.5}),src:"CBSE 2025"},i("ABCD is a trapezium with DC ∥ AB. E and F are points on AD and BC respectively such that EF ∥ AB. Then $\\frac{AE}{ED} = \\frac{BF}{FC}$.","Any line parallel to the parallel sides of a trapezium divides the non-parallel sides proportionally.",0,`Joining AC (meeting EF at G) and applying BPT to △ADC and △CAB gives:
$\\frac{AE}{ED} = \\frac{AG}{GC} = \\frac{BF}{FC}$
• Both A and R are true.
• R directly explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`,"CBSE 2024"),a("ABCD is a parallelogram in which F is a point on AB and E lies on CB produced such that D, F and E are collinear. If AF = 7 cm, FB = 3 cm and EF = 4 cm, then FD equals",["$\\frac{21}4$ cm","$\\frac{28}3$ cm","$\\frac{12}7$ cm","5.5 cm"],"$\\frac{28}3$ cm",`In △AFD and △BFE:
• ∠FAD = ∠FBE (alternate angles, AD ∥ CE)
• ∠AFD = ∠BFE (vertically opposite)
So △AFD ~ △BFE (AA).
Hence:
$\\frac{FD}{FE} = \\frac{AF}{FB}$
$\\frac{FD}4 = \\frac73 \\Rightarrow FD = \\frac{28}3$ cm
Therefore, the answer is **(b)** $\\frac{28}3$ cm.`,"CBSE 2026"),a("If in two triangles DEF and PQR, ∠D = ∠Q and ∠R = ∠E, then which of the following is NOT true?",["$\\frac{DE}{QR} = \\frac{DF}{PQ}$","$\\frac{EF}{PR} = \\frac{DF}{PQ}$","$\\frac{EF}{RP} = \\frac{DE}{QR}$","$\\frac{DE}{PQ} = \\frac{EF}{RP}$"],"$\\frac{DE}{PQ} = \\frac{EF}{RP}$",`Since ∠D = ∠Q and ∠E = ∠R, △DEF ~ △QRP (AA), so corresponding sides are proportional:
$\\frac{DE}{QR} = \\frac{EF}{RP} = \\frac{DF}{QP}$
The first three equalities hold, whereas $\\frac{DE}{PQ} = \\frac{EF}{RP}$ mixes non-corresponding denominators.
Therefore, the answer is **(d)** $\\frac{DE}{PQ} = \\frac{EF}{RP}$.`,"CBSE 2025"),a("In △LMN, LM = 45 cm, MN = 63 cm, LN = 72 cm, ∠M = 130° and ∠N = 28°. In △ABC, AB = 5 cm, ∠A = 22° and ∠B = 130°. The length of side AC is",["16 cm","7 cm","8 cm","4 cm"],"8 cm",`In △LMN:
$\\angle L = 180° - 130° - 28° = 22°$
Since ∠L = ∠A = 22° and ∠M = ∠B = 130°, △LMN ~ △ABC (AA).
Hence:
$\\frac{AC}{LN} = \\frac{AB}{LM}$
$\\frac{AC}{72} = \\frac5{45} = \\frac19 \\Rightarrow AC = 8$ cm
Therefore, the answer is **(c)** 8 cm.`,"CBSE 2025"),a("In △DEF, A lies on DE and B lies on DF such that AB ∥ EF. If AB = 24 cm, EF = 36 cm and DA = 7 cm, then AE equals",["2.5 cm","10.5 cm","3.5 cm","$\\frac{14}3$ cm"],"3.5 cm",`Since AB ∥ EF, △DAB ~ △DEF (AA), so:
$\\frac{DA}{DE} = \\frac{AB}{EF}$
$\\frac7{7 + AE} = \\frac{24}{36} = \\frac23$
$2(7 + AE) = 21$
$14 + 2AE = 21 \\Rightarrow AE = 3.5$ cm
Therefore, the answer is **(c)** 3.5 cm.`,"CBSE 2026"),a("Lines AQ and BP intersect at O, with AB ∥ PQ (so △AOB and △QOP lie on opposite sides of O). If AB = 6 cm, PQ = 2 cm and OB = 3 cm, then the length of OP is",["9 cm","3 cm","4 cm","1 cm"],"1 cm",`Since AB ∥ PQ:
• ∠OAB = ∠OQP (alternate angles)
• ∠AOB = ∠QOP (vertically opposite)
So △AOB ~ △QOP (AA).
Hence:
$\\frac{OB}{OP} = \\frac{AB}{PQ}$
$\\frac3{OP} = \\frac62 = 3 \\Rightarrow OP = 1$ cm
Therefore, the answer is **(d)** 1 cm.`,"CBSE 2023"),a("Two right triangles △ABP and △CDP meet at P with A–P–C collinear and B–P–D on opposite legs such that ∠A = ∠C. If AB = 6 cm, AP = 12 cm and CP = 4 cm, then the length of CD is",["2 cm","6 cm","8 cm","18 cm"],"2 cm",`In △ABP and △CDP:
• ∠A = ∠C (given)
• ∠APB = ∠CPD (vertically opposite)
So △ABP ~ △CDP (AA).
Hence:
$\\frac{CD}{AB} = \\frac{CP}{AP}$
$\\frac{CD}6 = \\frac4{12} \\Rightarrow CD = 2$ cm
Therefore, the answer is **(a)** 2 cm.`,"CBSE 2023")],revision:["Similar = same shape; congruent = same shape and size.","Polygons: equal angles AND proportional sides.","BPT: DE ∥ BC ⇒ AD/DB = AE/EC (proof: equal-height area ratios + equal areas on the same base between parallels).","Converse: equal ratios ⇒ parallel.","Criteria: AAA/AA, SSS, SAS (included angle).","Write similar triangles in corresponding order.","Trapezium: AO/OC = BO/OD; ∠ADC = ∠BAC ⇒ CA² = CB·CD.","Shadows: h₁/s₁ = h₂/s₂."],mistakes:["Writing the BPT proof without the construction or the reason for equal areas.","Using SAS with an angle that is not included between the two sides.",'Wrong vertex order in "△ABC ~ △PQR".',"Using $\\frac{AD}{DB} = \\frac{DE}{BC}$ (wrong: DE/BC = AD/AB)."]};export{A as default};
