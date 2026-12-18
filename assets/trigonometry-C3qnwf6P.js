import{e as s,a as t,m as e,x as c,c as n,b as a,d as r}from"./q-D2xeCbrJ.js";const o={overview:"Trigonometry studies the relationships between the sides and angles of a right triangle. For an acute angle A, the six trigonometric ratios (sin, cos, tan, cosec, sec, cot) compare pairs of sides. This chapter defines them, finds their exact values at 0°, 30°, 45°, 60° and 90°, and proves the three Pythagorean identities, which are then used to prove many other identities: a favourite 3-mark board question.",weightage:'Unit V "Trigonometry" (12 marks with Heights and Distances). Expect an MCQ on values, a 2-mark evaluation, and a 3-mark identity proof.',mustKnow:["Definitions of the six ratios for an acute angle in a right triangle (opposite, adjacent, hypotenuse).","Reciprocal relations and $\\tan A = \\frac{\\sin A}{\\cos A}$, $\\cot A = \\frac{\\cos A}{\\sin A}$.","Ratios depend only on the angle, not on the size of the triangle.","Given one ratio, find the others (draw the triangle, use Pythagoras).","Exact values at 0°, 30°, 45°, 60°, 90° (with the table), and evaluating expressions.","Identities $\\sin^2A + \\cos^2A = 1$, $1 + \\tan^2A = \\sec^2A$, $1 + \\cot^2A = \\csc^2A$, with proofs and their rearranged forms.","Proving identities: convert to sin/cos, rationalise, use the identities."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** examined are the trigonometric ratios of an acute angle, their values at 0°, 30°, 45°, 60° and 90°, the relationships between the ratios, and the identity $\\sin^2A + \\cos^2A = 1$ (with the other two forms) applied to simple identities. Trigonometric ratios of complementary angles, such as $\\sin(90° - A) = \\cos A$, are not in the syllabus, so they are left out."},{k:"h",t:"1. Trigonometric ratios"},{k:"fig",fig:"trig-triangle",caption:"In a right triangle with acute angle A: the side opposite A, the side adjacent to A, and the hypotenuse (opposite the right angle)."},{k:"table",head:["Ratio","Definition","Reciprocal of"],rows:[["$\\sin A$","$\\dfrac{\\text{side opposite to } A}{\\text{hypotenuse}}$","$\\csc A$"],["$\\cos A$","$\\dfrac{\\text{side adjacent to } A}{\\text{hypotenuse}}$","$\\sec A$"],["$\\tan A$","$\\dfrac{\\text{opposite}}{\\text{adjacent}}$","$\\cot A$"],["$\\csc A$","$\\dfrac{\\text{hypotenuse}}{\\text{opposite}}$","$\\sin A$"],["$\\sec A$","$\\dfrac{\\text{hypotenuse}}{\\text{adjacent}}$","$\\cos A$"],["$\\cot A$","$\\dfrac{\\text{adjacent}}{\\text{opposite}}$","$\\tan A$"]]},{k:"formulas",rows:[["\\tan A = \\dfrac{\\sin A}{\\cos A},\\quad \\cot A = \\dfrac{\\cos A}{\\sin A}","quotient relations"],["\\csc A = \\dfrac1{\\sin A},\\ \\sec A = \\dfrac1{\\cos A},\\ \\cot A = \\dfrac1{\\tan A}","reciprocal relations"]]},{k:"p",t:"**Ratios depend only on the angle.** If two right triangles have the same acute angle A, they are similar (AA), so their corresponding sides are proportional and every ratio such as $\\frac{\\text{opp}}{\\text{hyp}}$ is the same. That is why $\\sin A$ has one definite value for each A."},{k:"p",t:"Since the hypotenuse is the longest side, $0 < \\sin A < 1$ and $0 < \\cos A < 1$ for acute A, while $\\sec A > 1$ and $\\csc A > 1$. $\\tan A$ can be any positive value."},{k:"trap",t:'"sin A" is one symbol: it is not "sin × A". And $\\sin^2A$ means $(\\sin A)^2$, not $\\sin(A^2)$.'},{k:"derive",title:"Worked: given $\\tan A = \\frac43$, find the other ratios",steps:["Draw a right triangle with opposite side 4k and adjacent side 3k (k > 0).","Hypotenuse $= \\sqrt{16k^2 + 9k^2} = 5k$.","$\\sin A = \\frac45$, $\\cos A = \\frac35$, $\\csc A = \\frac54$, $\\sec A = \\frac53$, $\\cot A = \\frac34$."]},{k:"h",t:"2. Ratios of some specific angles"},{k:"derive",title:"Values at 45° (isosceles right triangle)",steps:["In △ABC with ∠B = 90° and ∠A = 45°, ∠C = 45° too, so AB = BC = a.","AC $= \\sqrt{a^2 + a^2} = a\\sqrt2$.","$\\sin45° = \\cos45° = \\frac{a}{a\\sqrt2} = \\frac1{\\sqrt2}$, $\\tan45° = 1$."]},{k:"derive",title:"Values at 30° and 60° (half of an equilateral triangle)",steps:["Take equilateral △ABC of side 2a and draw AD ⊥ BC. Then BD = a, ∠BAD = 30°, ∠ABD = 60°.","AD $= \\sqrt{4a^2 - a^2} = a\\sqrt3$.","$\\sin30° = \\frac{BD}{AB} = \\frac12$, $\\cos30° = \\frac{AD}{AB} = \\frac{\\sqrt3}2$, $\\tan30° = \\frac1{\\sqrt3}$.","$\\sin60° = \\frac{\\sqrt3}2$, $\\cos60° = \\frac12$, $\\tan60° = \\sqrt3$."]},{k:"p",t:"**At 0° and 90°:** as A shrinks to 0°, the opposite side shrinks to 0 and the adjacent side becomes the hypotenuse: $\\sin0° = 0$, $\\cos0° = 1$. As A grows to 90°, $\\sin90° = 1$, $\\cos90° = 0$. So $\\tan90°$ and $\\sec90°$ are not defined, and $\\cot0°$ and $\\csc0°$ are not defined."},{k:"table",head:["∠A","0°","30°","45°","60°","90°"],rows:[["sin A","0","$\\frac12$","$\\frac1{\\sqrt2}$","$\\frac{\\sqrt3}2$","1"],["cos A","1","$\\frac{\\sqrt3}2$","$\\frac1{\\sqrt2}$","$\\frac12$","0"],["tan A","0","$\\frac1{\\sqrt3}$","1","$\\sqrt3$","not defined"],["cosec A","not defined","2","$\\sqrt2$","$\\frac2{\\sqrt3}$","1"],["sec A","1","$\\frac2{\\sqrt3}$","$\\sqrt2$","2","not defined"],["cot A","not defined","$\\sqrt3$","1","$\\frac1{\\sqrt3}$","0"]]},{k:"hook",t:"sin row: write $\\sqrt0, \\sqrt1, \\sqrt2, \\sqrt3, \\sqrt4$ and divide each by 2: $0, \\frac12, \\frac{\\sqrt2}2, \\frac{\\sqrt3}2, 1$. The cos row is the same list reversed. tan = sin ÷ cos."},{k:"p",t:"As A increases from 0° to 90°, sin A increases from 0 to 1, cos A decreases from 1 to 0, and tan A increases from 0 without bound."},{k:"h",t:"3. Trigonometric identities"},{k:"derive",title:"Proof of the three identities",steps:["In △ABC right-angled at B: $AB^2 + BC^2 = AC^2$ (Pythagoras). …(1)","Divide (1) by $AC^2$: $\\left(\\frac{AB}{AC}\\right)^2 + \\left(\\frac{BC}{AC}\\right)^2 = 1$, i.e. $\\cos^2A + \\sin^2A = 1$ (true for $0° \\le A \\le 90°$).","Divide (1) by $AB^2$: $1 + \\left(\\frac{BC}{AB}\\right)^2 = \\left(\\frac{AC}{AB}\\right)^2$, i.e. $1 + \\tan^2A = \\sec^2A$ ($0° \\le A < 90°$).","Divide (1) by $BC^2$: $\\left(\\frac{AB}{BC}\\right)^2 + 1 = \\left(\\frac{AC}{BC}\\right)^2$, i.e. $\\cot^2A + 1 = \\csc^2A$ ($0° < A \\le 90°$)."]},{k:"formulas",rows:[["\\sin^2A + \\cos^2A = 1","⇒ $\\sin^2A = 1 - \\cos^2A$, $\\cos^2A = 1 - \\sin^2A$"],["\\sec^2A - \\tan^2A = 1","⇒ $(\\sec A + \\tan A)(\\sec A - \\tan A) = 1$"],["\\csc^2A - \\cot^2A = 1","⇒ $(\\csc A + \\cot A)(\\csc A - \\cot A) = 1$"]]},{k:"list",ordered:!0,items:["**Start from the more complicated side** and simplify it to the other side (or simplify both sides to the same expression).","**Convert everything to sin and cos** when you are stuck.","**Look for conjugates:** multiply by $(1 + \\sin A)$, $(\\sec A - \\tan A)$, etc., to use $1 - \\sin^2A = \\cos^2A$ or $\\sec^2A - \\tan^2A = 1$.","**Replace 1** by $\\sin^2 + \\cos^2$, $\\sec^2 - \\tan^2$ or $\\csc^2 - \\cot^2$ when it helps factorise.",'Write "LHS = … = RHS. Hence proved." Each correct step earns marks.']},{k:"derive",title:"Worked (NCERT Example type): prove $\\frac{\\sin\\theta - \\cos\\theta + 1}{\\sin\\theta + \\cos\\theta - 1} = \\frac1{\\sec\\theta - \\tan\\theta}$",steps:["Divide numerator and denominator by $\\cos\\theta$: LHS $= \\dfrac{\\tan\\theta - 1 + \\sec\\theta}{\\tan\\theta + 1 - \\sec\\theta}$.","Multiply top and bottom by $(\\tan\\theta - \\sec\\theta)$: numerator becomes $(\\tan\\theta + \\sec\\theta - 1)(\\tan\\theta - \\sec\\theta) = (\\tan^2\\theta - \\sec^2\\theta) - (\\tan\\theta - \\sec\\theta) = -1 - \\tan\\theta + \\sec\\theta$.","Denominator becomes $(\\tan\\theta - \\sec\\theta + 1)(\\tan\\theta - \\sec\\theta)$.","So LHS $= \\dfrac{-(\\tan\\theta - \\sec\\theta + 1)}{(\\tan\\theta - \\sec\\theta + 1)(\\tan\\theta - \\sec\\theta)} = \\dfrac{1}{\\sec\\theta - \\tan\\theta}$ = RHS."]},{k:"h",t:"Strategy for proving identities"},{k:"list",ordered:!0,items:['**Start from the more complicated side** and work towards the simpler one; write "LHS = … = RHS".',"**Convert to sin and cos** when you are stuck: $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$, $\\sec\\theta = \\frac1{\\cos\\theta}$.","**Use the three identities in all their forms:** $\\sin^2\\theta = 1 - \\cos^2\\theta$, $\\sec^2\\theta - \\tan^2\\theta = 1$, $(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1$.","**Multiply by the conjugate** when a square root or $1 \\pm \\sin\\theta$ sits in a denominator.","**Never cross-multiply the identity itself:** that assumes what you are proving."]},{k:"derive",title:"Worked: a square-root identity",steps:["Prove $\\sqrt{\\frac{1 + \\sin\\theta}{1 - \\sin\\theta}} = \\sec\\theta + \\tan\\theta$.","Multiply numerator and denominator inside the root by $(1 + \\sin\\theta)$: LHS $= \\sqrt{\\frac{(1 + \\sin\\theta)^2}{1 - \\sin^2\\theta}} = \\sqrt{\\frac{(1 + \\sin\\theta)^2}{\\cos^2\\theta}}$.","$= \\frac{1 + \\sin\\theta}{\\cos\\theta} = \\frac1{\\cos\\theta} + \\frac{\\sin\\theta}{\\cos\\theta} = \\sec\\theta + \\tan\\theta$ = RHS."]},{k:"derive",title:"Worked: one ratio given, find the rest",steps:["If $\\sin A = \\frac35$, find $\\cos A$ and $\\tan A$.","Draw a right triangle with opposite side 3k and hypotenuse 5k; adjacent $= \\sqrt{25k^2 - 9k^2} = 4k$.","$\\cos A = \\frac45$, $\\tan A = \\frac34$ (and $\\sec A = \\frac54$, $\\cot A = \\frac43$, $\\csc A = \\frac53$)."]},{k:"derive",title:"Worked: evaluate with standard values",steps:["Evaluate $\\frac{5\\cos^260° + 4\\sec^230° - \\tan^245°}{\\sin^230° + \\cos^230°}$.","Denominator $= 1$ (identity). Numerator $= 5\\cdot\\frac14 + 4\\cdot\\frac43 - 1 = \\frac54 + \\frac{16}3 - 1$.","$= \\frac{15 + 64 - 12}{12} = \\frac{67}{12}$."]},{k:"tip",t:'Marking pattern for a 3-mark identity: choosing the correct identity or conjugate 1, the key simplification 1, reaching RHS with every step shown 1. Skipping steps that "look obvious" is the most common way to lose a mark.'},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**2 marks:** Given $\\tan A = \\frac43$, find the other trigonometric ratios of the angle A.","find the other trigonometric ratios of the angle A"],["**2 marks:** In △ABC, right-angled at B, AB = 24 cm and BC = 7 cm. Determine sin A, cos A, sin C and cos C.","right-angled at B, AB = 24 cm, BC = 7 cm"],["**2 marks:** Evaluate $\\dfrac{5\\cos^260° + 4\\sec^230° - \\tan^245°}{\\sin^230° + \\cos^230°}$.","Evaluate $\\dfrac{5\\cos^260°"],["**2 marks:** If $\\sin(A - B) = \\frac12$, $\\cos(A + B) = \\frac12$, $0° < A + B \\le 90°$ and $A > B$, find A and B.","$\\sin(A - B) = \\frac12$, $\\cos(A + B)"],["**3 marks:** Prove that $\\sqrt{\\dfrac{1 + \\sin A}{1 - \\sin A}} = \\sec A + \\tan A$.","Prove that $\\sqrt{\\dfrac{1 + \\sin A}"],["**3 marks:** Prove that $(\\csc\\theta - \\cot\\theta)^2 = \\dfrac{1 - \\cos\\theta}{1 + \\cos\\theta}$.","Prove that $(\\csc\\theta - \\cot\\theta)^2"],["**3 marks:** Prove that $(\\csc A - \\sin A)(\\sec A - \\cos A) = \\dfrac1{\\tan A + \\cot A}$.","Prove that $(\\csc A - \\sin A)(\\sec A - \\cos A)"],["**3 marks:** If $\\tan\\theta + \\sec\\theta = l$, prove that $\\sec\\theta = \\frac{l^2 + 1}{2l}$.","\\tan\\theta + \\sec\\theta = l$, prove that"],["**5 marks:** If $\\sec\\theta + \\tan\\theta = p$, show that $\\sin\\theta = \\dfrac{p^2 - 1}{p^2 + 1}$.","\\sec\\theta + \\tan\\theta = p$, show that"],["**3 marks:** Prove that $\\dfrac{\\tan\\theta}{1 - \\cot\\theta} + \\dfrac{\\cot\\theta}{1 - \\tan\\theta} = 1 + \\sec\\theta\\csc\\theta$.","1 - \\cot\\theta} + \\dfrac{\\cot\\theta"],["**3 marks:** Prove that $\\dfrac{\\sin\\theta - \\cos\\theta + 1}{\\sin\\theta + \\cos\\theta - 1} = \\dfrac1{\\sec\\theta - \\tan\\theta}$.","\\sin\\theta - \\cos\\theta + 1"],["**3 marks:** Prove that $\\dfrac{\\sin\\theta - 2\\sin^3\\theta}{2\\cos^3\\theta - \\cos\\theta} = \\tan\\theta$.","2\\sin^3\\theta"],["**3 marks:** If $\\csc\\theta = x + \\frac1{4x}$, prove that $\\csc\\theta + \\cot\\theta = 2x$ or $\\frac1{2x}$.","csc\\theta = x +"]]}],questions:[s("Example",2,"Given $\\tan A = \\frac43$, find the other trigonometric ratios of the angle A.",`**Given:** $\\tan A = \\frac43$
• Opposite side = 4k
• Adjacent side = 3k
• Hypotenuse = 5k **(1)**
Therefore:
$\\sin A = \\frac45,\\ \\cos A = \\frac35$
$\\csc A = \\frac54,\\ \\sec A = \\frac53,\\ \\cot A = \\frac34$ **(1)**`),s("Example",2,"If ∠B and ∠Q are acute angles such that $\\sin B = \\sin Q$, prove that ∠B = ∠Q.",`**Given:** ∠B and ∠Q are acute angles such that $\\sin B = \\sin Q$.
**To prove:** ∠B = ∠Q
**Construction:** Consider right triangles ABC and PQR (right angles at C and R).
**Proof:**
$\\sin B = \\frac{AC}{AB},\\ \\sin Q = \\frac{PR}{PQ}$
So:
$\\frac{AC}{PR} = \\frac{AB}{PQ} = k$ **(1)**
By Pythagoras theorem:
$BC = \\sqrt{AB^2 - AC^2} = k\\sqrt{PQ^2 - PR^2} = k\\,QR$
So the triangles have proportional sides:
△ACB ~ △PRQ (SSS)
Hence, ∠B = ∠Q. **(1)**`),s("Example",2,"In △ACB, right-angled at C, AB = 29 units, BC = 21 units and ∠ABC = θ. Find $\\cos^2\\theta - \\sin^2\\theta$.",`**Given:** In △ACB, ∠C = 90°, AB = 29 units, BC = 21 units, ∠ABC = θ.
By Pythagoras theorem:
$AC = \\sqrt{841 - 441} = 20$
$\\cos\\theta = \\frac{21}{29},\\ \\sin\\theta = \\frac{20}{29}$ **(1)**
Therefore:
$\\cos^2\\theta - \\sin^2\\theta = \\frac{441 - 400}{841} = \\frac{41}{841}$ **(1)**`),s("Example",2,"In △PQR, right-angled at Q, PQ = 3 cm and PR = 6 cm. Determine ∠QPR and ∠PRQ.",`**Given:** PQ = 3 cm, PR = 6 cm, ∠Q = 90°.
$\\sin R = \\frac{PQ}{PR} = \\frac36 = \\frac12$
Therefore, ∠PRQ = 30° and ∠QPR = 60°.`),s("Example",2,"If $\\sin(A - B) = \\frac12$, $\\cos(A + B) = \\frac12$, $0° < A + B \\le 90°$, $A > B$, find A and B.",`$\\sin(A - B) = \\frac12 = \\sin30° \\Rightarrow A - B = 30°$ …(1)
$\\cos(A + B) = \\frac12 = \\cos60° \\Rightarrow A + B = 60°$ …(2) **(1)**
Adding (1) and (2):
$2A = 90° \\Rightarrow A = 45°$
Substituting in (2):
$45° + B = 60° \\Rightarrow B = 15°$ **(1)**
Hence, $\\angle A = 45°$ and $\\angle B = 15°$.`),s("Example",2,"Express the ratios cos A, tan A and sec A in terms of sin A.",`Using $\\sin^2A + \\cos^2A = 1$:
$\\cos A = \\sqrt{1 - \\sin^2A}$
$\\tan A = \\frac{\\sin A}{\\sqrt{1 - \\sin^2A}}$
$\\sec A = \\frac1{\\sqrt{1 - \\sin^2A}}$`),s("Example",2,"Prove that $\\sec A(1 - \\sin A)(\\sec A + \\tan A) = 1$.",`**To prove:** $\\sec A(1 - \\sin A)(\\sec A + \\tan A) = 1$
**Proof:**
Writing sec A and tan A in terms of sin A and cos A:
$\\text{LHS} = \\frac1{\\cos A}(1 - \\sin A)\\left(\\frac1{\\cos A} + \\frac{\\sin A}{\\cos A}\\right)$
$= \\frac{1 - \\sin A}{\\cos A} \\cdot \\frac{1 + \\sin A}{\\cos A}$
$= \\frac{(1 - \\sin A)(1 + \\sin A)}{\\cos^2A}$ **(1)**
$= \\frac{1 - \\sin^2A}{\\cos^2A}$
Using $1 - \\sin^2A = \\cos^2A$:
$= \\frac{\\cos^2A}{\\cos^2A}$
$= 1 = \\text{RHS}$
Hence proved. **(1)**`),s("Example",3,"Prove that $\\frac{\\cot A - \\cos A}{\\cot A + \\cos A} = \\frac{\\csc A - 1}{\\csc A + 1}$.",`$\\text{LHS} = \\dfrac{\\frac{\\cos A}{\\sin A} - \\cos A}{\\frac{\\cos A}{\\sin A} + \\cos A}$ **(1)**
$= \\dfrac{\\cos A\\left(\\frac1{\\sin A} - 1\\right)}{\\cos A\\left(\\frac1{\\sin A} + 1\\right)}$
$= \\dfrac{\\csc A - 1}{\\csc A + 1} = \\text{RHS}$ **(2)**
Hence proved.`),s("Example",3,"Prove that $\\frac{\\sin\\theta - \\cos\\theta + 1}{\\sin\\theta + \\cos\\theta - 1} = \\frac1{\\sec\\theta - \\tan\\theta}$, using $\\sec^2\\theta = 1 + \\tan^2\\theta$.",`**To prove:** $\\frac{\\sin\\theta - \\cos\\theta + 1}{\\sin\\theta + \\cos\\theta - 1} = \\frac1{\\sec\\theta - \\tan\\theta}$
**Proof:**
Dividing the numerator and the denominator of the LHS by $\\cos\\theta$:
$\\text{LHS} = \\frac{\\tan\\theta - 1 + \\sec\\theta}{\\tan\\theta + 1 - \\sec\\theta}$ **(1)**
Multiplying the numerator and the denominator by $(\\tan\\theta - \\sec\\theta)$, the numerator becomes:
$(\\tan\\theta + \\sec\\theta - 1)(\\tan\\theta - \\sec\\theta) = (\\tan^2\\theta - \\sec^2\\theta) - (\\tan\\theta - \\sec\\theta)$
Using $\\sec^2\\theta - \\tan^2\\theta = 1$:
$= -1 - \\tan\\theta + \\sec\\theta = -(\\tan\\theta - \\sec\\theta + 1)$ **(1)**
So:
$\\text{LHS} = \\frac{-(\\tan\\theta - \\sec\\theta + 1)}{(\\tan\\theta - \\sec\\theta + 1)(\\tan\\theta - \\sec\\theta)}$
$= \\frac{-1}{\\tan\\theta - \\sec\\theta}$
$= \\frac1{\\sec\\theta - \\tan\\theta} = \\text{RHS}$
Hence proved. **(1)**`),t("8.1 Q1",2,"In △ABC, right-angled at B, AB = 24 cm, BC = 7 cm. Determine (i) sin A, cos A (ii) sin C, cos C.",`**Given:** In △ABC, ∠B = 90°, AB = 24 cm, BC = 7 cm.
By Pythagoras theorem:
$AC = \\sqrt{576 + 49} = 25$ cm **(1)**
**(i)**
$\\sin A = \\frac{BC}{AC} = \\frac7{25},\\ \\cos A = \\frac{AB}{AC} = \\frac{24}{25}$ **(½)**
**(ii)**
$\\sin C = \\frac{AB}{AC} = \\frac{24}{25},\\ \\cos C = \\frac{BC}{AC} = \\frac7{25}$ **(½)**`),t("8.1 Q2",2,"In right △PQR (right angle at Q), PQ = 12 cm, PR = 13 cm. Find tan P − cot R.",`**Given:** ∠Q = 90°, PQ = 12 cm, PR = 13 cm.
By Pythagoras theorem:
$QR = \\sqrt{169 - 144} = 5$
$\\tan P = \\frac{QR}{PQ} = \\frac5{12}$
$\\cot R = \\frac{QR}{PQ} = \\frac5{12}$ **(1½)**
Therefore, $\\tan P - \\cot R = 0$. **(½)**`,{value:0}),t("8.1 Q3",2,"If $\\sin A = \\frac34$, calculate cos A and tan A.",`**Given:** $\\sin A = \\frac34$
• Opposite side = 3k
• Hypotenuse = 4k
• Adjacent side = $\\sqrt7k$
Therefore:
$\\cos A = \\frac{\\sqrt7}4$
$\\tan A = \\frac3{\\sqrt7}$`),t("8.1 Q4",2,"Given $15\\cot A = 8$, find sin A and sec A.",`**Given:** $\\cot A = \\frac8{15}$
• Adjacent side = 8k
• Opposite side = 15k
• Hypotenuse = 17k
Therefore:
$\\sin A = \\frac{15}{17}$
$\\sec A = \\frac{17}8$`),t("8.1 Q5",2,"Given $\\sec\\theta = \\frac{13}{12}$, calculate all other trigonometric ratios.",`**Given:** $\\sec\\theta = \\frac{13}{12}$
• Hypotenuse = 13k
• Adjacent side = 12k
• Opposite side = 5k
Therefore:
$\\cos\\theta = \\frac{12}{13},\\ \\sin\\theta = \\frac5{13},\\ \\tan\\theta = \\frac5{12}$
$\\cot\\theta = \\frac{12}5,\\ \\csc\\theta = \\frac{13}5$`),t("8.1 Q6",2,"If ∠A and ∠B are acute angles such that cos A = cos B, show that ∠A = ∠B.",`Take a right △ABC with ∠C = 90°.
$\\cos A = \\frac{AC}{AB},\\ \\cos B = \\frac{BC}{AB}$ **(1)**
cos A = cos B ⇒ AC = BC
The angles opposite equal sides are equal.
Therefore, ∠B = ∠A. **(1)**`),t("8.1 Q7",2,"If $\\cot\\theta = \\frac78$, evaluate (i) $\\frac{(1 + \\sin\\theta)(1 - \\sin\\theta)}{(1 + \\cos\\theta)(1 - \\cos\\theta)}$ (ii) $\\cot^2\\theta$.",`**(i)**
$\\frac{(1 + \\sin\\theta)(1 - \\sin\\theta)}{(1 + \\cos\\theta)(1 - \\cos\\theta)} = \\frac{1 - \\sin^2\\theta}{1 - \\cos^2\\theta}$
$= \\frac{\\cos^2\\theta}{\\sin^2\\theta} = \\cot^2\\theta = \\frac{49}{64}$
**(ii)**
$\\cot^2\\theta = \\frac{49}{64}$`),t("8.1 Q8",2,"If $3\\cot A = 4$, check whether $\\frac{1 - \\tan^2A}{1 + \\tan^2A} = \\cos^2A - \\sin^2A$.",`**Given:** $3\\cot A = 4$, so $\\tan A = \\frac34$.
$\\text{LHS} = \\frac{1 - \\frac9{16}}{1 + \\frac9{16}} = \\frac7{25}$ **(1)**
Hypotenuse = 5k:
$\\cos A = \\frac45,\\ \\sin A = \\frac35$
$\\text{RHS} = \\frac{16 - 9}{25} = \\frac7{25}$
Therefore, LHS = RHS: the two are equal. **(1)**`),t("8.1 Q9",2,"In △ABC, right-angled at B, $\\tan A = \\frac1{\\sqrt3}$. Find (i) $\\sin A\\cos C + \\cos A\\sin C$ (ii) $\\cos A\\cos C - \\sin A\\sin C$.",`$\\tan A = \\frac1{\\sqrt3}$, so A = 30° and C = 60°.
**(i)**
$\\sin A\\cos C + \\cos A\\sin C = \\frac12\\cdot\\frac12 + \\frac{\\sqrt3}2\\cdot\\frac{\\sqrt3}2 = 1$
**(ii)**
$\\cos A\\cos C - \\sin A\\sin C = \\frac{\\sqrt3}2\\cdot\\frac12 - \\frac12\\cdot\\frac{\\sqrt3}2 = 0$`),t("8.1 Q10",3,"In △PQR, right-angled at Q, PR + QR = 25 cm and PQ = 5 cm. Determine sin P, cos P and tan P.",`**Given:** PR + QR = 25 cm, PQ = 5 cm, ∠Q = 90°.
By Pythagoras theorem:
$PR^2 - QR^2 = PQ^2 = 25$
$(PR - QR)(PR + QR) = 25 \\Rightarrow PR - QR = 1$ **(1)**
Solving with PR + QR = 25:
So PR = 13, QR = 12. **(1)**
Therefore:
$\\sin P = \\frac{12}{13},\\ \\cos P = \\frac5{13},\\ \\tan P = \\frac{12}5$ **(1)**`),t("8.1 Q11",2,"True or false? Justify. (i) tan A is always less than 1. (ii) sec A = $\\frac{12}5$ for some angle A. (iii) cos A is the abbreviation used for the cosecant of angle A. (iv) cot A is the product of cot and A. (v) sin θ = $\\frac43$ for some angle θ.",`**(i)** False: tan 60° = √3 > 1.
**(ii)** True: sec A > 1 is possible (hypotenuse 12, adjacent 5).
**(iii)** False: cos is cosine; cosec is cosecant.
**(iv)** False: cot A is a single symbol.
**(v)** False: sin θ ≤ 1 (opposite side cannot exceed the hypotenuse).`),t("8.2 Q1 (i)",1,"Evaluate $\\sin60°\\cos30° + \\sin30°\\cos60°$.",`$\\sin60°\\cos30° + \\sin30°\\cos60° = \\frac{\\sqrt3}2\\cdot\\frac{\\sqrt3}2 + \\frac12\\cdot\\frac12$
$= \\frac34 + \\frac14 = 1$`,{value:1}),t("8.2 Q1 (ii)",1,"Evaluate $2\\tan^245° + \\cos^230° - \\sin^260°$.",`Using $\\tan45° = 1$, $\\cos30° = \\frac{\\sqrt3}2$, $\\sin60° = \\frac{\\sqrt3}2$:
$2(1)^2 + \\frac34 - \\frac34 = 2$
Therefore, the value is 2.`,{value:2}),t("8.2 Q1 (iii)",2,"Evaluate $\\dfrac{\\cos45°}{\\sec30° + \\csc30°}$.",`$\\dfrac{\\cos45°}{\\sec30° + \\csc30°} = \\dfrac{\\frac1{\\sqrt2}}{\\frac2{\\sqrt3} + 2} = \\dfrac{\\sqrt3}{2\\sqrt2(1 + \\sqrt3)}$
Rationalising:
$= \\dfrac{\\sqrt3(\\sqrt3 - 1)}{2\\sqrt2\\cdot2} = \\dfrac{3 - \\sqrt3}{4\\sqrt2}$
$= \\dfrac{3\\sqrt2 - \\sqrt6}8$`),t("8.2 Q1 (iv)",2,"Evaluate $\\dfrac{\\sin30° + \\tan45° - \\csc60°}{\\sec30° + \\cos60° + \\cot45°}$.",`$\\dfrac{\\sin30° + \\tan45° - \\csc60°}{\\sec30° + \\cos60° + \\cot45°} = \\dfrac{\\frac32 - \\frac2{\\sqrt3}}{\\frac32 + \\frac2{\\sqrt3}}$
$= \\dfrac{3\\sqrt3 - 4}{3\\sqrt3 + 4}$
Rationalising:
$= \\dfrac{(3\\sqrt3 - 4)^2}{27 - 16} = \\dfrac{43 - 24\\sqrt3}{11}$`),t("8.2 Q1 (v)",2,"Evaluate $\\dfrac{5\\cos^260° + 4\\sec^230° - \\tan^245°}{\\sin^230° + \\cos^230°}$.",`Substitute $\\cos60° = \\frac12$, $\\sec30° = \\frac2{\\sqrt3}$, $\\tan45° = 1$, $\\sin30° = \\frac12$, $\\cos30° = \\frac{\\sqrt3}2$:
$= \\dfrac{5\\left(\\frac12\\right)^2 + 4\\left(\\frac2{\\sqrt3}\\right)^2 - (1)^2}{\\left(\\frac12\\right)^2 + \\left(\\frac{\\sqrt3}2\\right)^2}$ **(1)**
$= \\dfrac{\\frac54 + \\frac{16}3 - 1}{\\frac14 + \\frac34} = \\dfrac{\\frac{15 + 64 - 12}{12}}1 = \\dfrac{67}{12}$ **(1)**`),t("8.2 Q2",2,"Choose the correct option: (i) $\\frac{2\\tan30°}{1 + \\tan^230°}$ = (A) sin 60° (B) cos 60° (C) tan 60° (D) sin 30°. (ii) $\\frac{1 - \\tan^245°}{1 + \\tan^245°}$ = (A) tan 90° (B) 1 (C) sin 45° (D) 0. (iii) sin 2A = 2 sin A is true when A = (A) 0° (B) 30° (C) 45° (D) 60°. (iv) $\\frac{2\\tan30°}{1 - \\tan^230°}$ = (A) cos 60° (B) sin 60° (C) tan 60° (D) sin 30°.",`**(i)**
$\\frac{2/\\sqrt3}{4/3} = \\frac{\\sqrt3}2$
Answer: **(A)**
**(ii)**
$\\frac{0}{2} = 0$
Answer: **(D)**
**(iii)**
Only A = 0° gives 0 = 0.
Answer: **(A)**
**(iv)**
$\\frac{2/\\sqrt3}{2/3} = \\sqrt3$
Answer: **(C)**`),t("8.2 Q3",2,"If $\\tan(A + B) = \\sqrt3$ and $\\tan(A - B) = \\frac1{\\sqrt3}$, $0° < A + B \\le 90°$, $A > B$, find A and B.",`$\\tan(A + B) = \\sqrt3 \\Rightarrow A + B = 60°$
$\\tan(A - B) = \\frac1{\\sqrt3} \\Rightarrow A - B = 30°$
Solving:
So $A = 45°$, $B = 15°$.`),t("8.2 Q4",2,"True or false? (i) sin(A + B) = sin A + sin B. (ii) The value of sin θ increases as θ increases (0° ≤ θ ≤ 90°). (iii) The value of cos θ increases as θ increases. (iv) sin θ = cos θ for all θ. (v) cot A is not defined for A = 0°.",`**(i)** False (A = B = 30°: sin 60° ≠ 1).
**(ii)** True.
**(iii)** False: it decreases.
**(iv)** False: only at 45°.
**(v)** True: cot 0° = cos 0°/sin 0° = 1/0.`),t("8.3 Q1",2,"Express sin A, sec A and tan A in terms of cot A.",`Using $\\csc^2A = 1 + \\cot^2A$:
$\\sin A = \\frac1{\\sqrt{1 + \\cot^2A}}$
$\\tan A = \\frac1{\\cot A}$
Using $\\sec^2A = 1 + \\tan^2A$:
$\\sec^2A = \\frac{1 + \\cot^2A}{\\cot^2A} \\Rightarrow \\sec A = \\frac{\\sqrt{1 + \\cot^2A}}{\\cot A}$`),t("8.3 Q2",2,"Write all the other trigonometric ratios of ∠A in terms of sec A.",`$\\cos A = \\frac1{\\sec A}$
$\\tan A = \\sqrt{\\sec^2A - 1}$
$\\sin A = \\frac{\\sqrt{\\sec^2A - 1}}{\\sec A}$
$\\cot A = \\frac1{\\sqrt{\\sec^2A - 1}}$
$\\csc A = \\frac{\\sec A}{\\sqrt{\\sec^2A - 1}}$`),t("8.3 Q3",2,"Choose the correct option: (i) $9\\sec^2A - 9\\tan^2A$ = (A) 1 (B) 9 (C) 8 (D) 0. (ii) $(1 + \\tan\\theta + \\sec\\theta)(1 + \\cot\\theta - \\csc\\theta)$ = (A) 0 (B) 1 (C) 2 (D) −1. (iii) $(\\sec A + \\tan A)(1 - \\sin A)$ = (A) sec A (B) sin A (C) cosec A (D) cos A. (iv) $\\frac{1 + \\tan^2A}{1 + \\cot^2A}$ = (A) sec²A (B) −1 (C) cot²A (D) tan²A.",`**(i)**
$9(\\sec^2A - \\tan^2A) = 9(1) = 9$
Answer: **(B)**
**(ii)**
$\\left(\\frac{\\cos\\theta + \\sin\\theta + 1}{\\cos\\theta}\\right)\\left(\\frac{\\sin\\theta + \\cos\\theta - 1}{\\sin\\theta}\\right) = \\frac{(\\sin\\theta + \\cos\\theta)^2 - 1}{\\sin\\theta\\cos\\theta}$
$= \\frac{\\sin^2\\theta + \\cos^2\\theta + 2\\sin\\theta\\cos\\theta - 1}{\\sin\\theta\\cos\\theta} = \\frac{2\\sin\\theta\\cos\\theta}{\\sin\\theta\\cos\\theta} = 2$
Answer: **(C)**
**(iii)**
$\\frac{1 + \\sin A}{\\cos A}(1 - \\sin A) = \\frac{1 - \\sin^2A}{\\cos A} = \\frac{\\cos^2A}{\\cos A} = \\cos A$
Answer: **(D)**
**(iv)**
$\\frac{\\sec^2A}{\\csc^2A} = \\frac{\\sin^2A}{\\cos^2A} = \\tan^2A$
Answer: **(D)**`),t("8.3 Q4 (i)",3,"Prove that $(\\csc\\theta - \\cot\\theta)^2 = \\dfrac{1 - \\cos\\theta}{1 + \\cos\\theta}$.",`**To prove:** $(\\csc\\theta - \\cot\\theta)^2 = \\frac{1 - \\cos\\theta}{1 + \\cos\\theta}$
**Proof:**
Writing cosec θ and cot θ in terms of sin θ and cos θ:
$\\text{LHS} = \\left(\\frac1{\\sin\\theta} - \\frac{\\cos\\theta}{\\sin\\theta}\\right)^2$
$= \\left(\\frac{1 - \\cos\\theta}{\\sin\\theta}\\right)^2 = \\frac{(1 - \\cos\\theta)^2}{\\sin^2\\theta}$ **(1½)**
Using $\\sin^2\\theta = 1 - \\cos^2\\theta$:
$= \\frac{(1 - \\cos\\theta)^2}{1 - \\cos^2\\theta}$
$= \\frac{(1 - \\cos\\theta)^2}{(1 - \\cos\\theta)(1 + \\cos\\theta)}$
$= \\frac{1 - \\cos\\theta}{1 + \\cos\\theta} = \\text{RHS}$ **(1½)**
Hence proved.`),t("8.3 Q4 (ii)",3,"Prove that $\\dfrac{\\cos A}{1 + \\sin A} + \\dfrac{1 + \\sin A}{\\cos A} = 2\\sec A$.",`**To prove:** $\\frac{\\cos A}{1 + \\sin A} + \\frac{1 + \\sin A}{\\cos A} = 2\\sec A$
**Proof:**
Taking the LCM:
$\\text{LHS} = \\frac{\\cos^2A + (1 + \\sin A)^2}{\\cos A(1 + \\sin A)}$
$= \\frac{\\cos^2A + 1 + 2\\sin A + \\sin^2A}{\\cos A(1 + \\sin A)}$ **(1½)**
Using $\\sin^2A + \\cos^2A = 1$:
$= \\frac{1 + 1 + 2\\sin A}{\\cos A(1 + \\sin A)}$
$= \\frac{2(1 + \\sin A)}{\\cos A(1 + \\sin A)}$
$= \\frac2{\\cos A} = 2\\sec A = \\text{RHS}$ **(1½)**
Hence proved.`),t("8.3 Q4 (iii)",3,"Prove that $\\dfrac{\\tan\\theta}{1 - \\cot\\theta} + \\dfrac{\\cot\\theta}{1 - \\tan\\theta} = 1 + \\sec\\theta\\csc\\theta$. [Hint: write in terms of sin and cos.]",`**To prove:** $\\frac{\\tan\\theta}{1 - \\cot\\theta} + \\frac{\\cot\\theta}{1 - \\tan\\theta} = 1 + \\sec\\theta\\csc\\theta$
**Proof:**
Let $\\tan\\theta = t$, so that $\\cot\\theta = \\frac1t$.
$\\text{LHS} = \\frac t{1 - \\frac1t} + \\frac{\\frac1t}{1 - t}$
$= \\frac{t^2}{t - 1} + \\frac1{t(1 - t)}$
$= \\frac{t^2}{t - 1} - \\frac1{t(t - 1)}$
$= \\frac{t^3 - 1}{t(t - 1)}$ **(1½)**
Using $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$:
$= \\frac{(t - 1)(t^2 + t + 1)}{t(t - 1)}$
$= \\frac{t^2 + t + 1}t = t + 1 + \\frac1t$
$= 1 + \\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta}$
$= 1 + \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta}$
Using $\\sin^2\\theta + \\cos^2\\theta = 1$:
$= 1 + \\frac1{\\sin\\theta\\cos\\theta}$
$= 1 + \\sec\\theta\\csc\\theta = \\text{RHS}$ **(1½)**
Hence proved.`),t("8.3 Q4 (iv)",2,"Prove that $\\dfrac{1 + \\sec A}{\\sec A} = \\dfrac{\\sin^2A}{1 - \\cos A}$.",`**To prove:** $\\frac{1 + \\sec A}{\\sec A} = \\frac{\\sin^2A}{1 - \\cos A}$
**Proof:**
$\\text{LHS} = \\frac{1 + \\frac1{\\cos A}}{\\frac1{\\cos A}}$
$= \\frac{\\cos A + 1}{\\cos A} \\times \\cos A$
$= 1 + \\cos A$ **(1)**
$\\text{RHS} = \\frac{\\sin^2A}{1 - \\cos A}$
Using $\\sin^2A = 1 - \\cos^2A$:
$= \\frac{(1 - \\cos A)(1 + \\cos A)}{1 - \\cos A}$
$= 1 + \\cos A$
So LHS = RHS.
Hence proved. **(1)**`),t("8.3 Q4 (v)",3,"Prove that $\\dfrac{\\cos A - \\sin A + 1}{\\cos A + \\sin A - 1} = \\csc A + \\cot A$, using $\\csc^2A = 1 + \\cot^2A$.",`**To prove:** $\\frac{\\cos A - \\sin A + 1}{\\cos A + \\sin A - 1} = \\csc A + \\cot A$
**Proof:**
Dividing the numerator and the denominator of the LHS by $\\sin A$:
$\\text{LHS} = \\frac{\\cot A - 1 + \\csc A}{\\cot A + 1 - \\csc A}$ **(1)**
In the numerator, replace 1 by $\\csc^2A - \\cot^2A$ (since $\\csc^2A = 1 + \\cot^2A$):
$\\text{Numerator} = (\\cot A + \\csc A) - (\\csc^2A - \\cot^2A)$
$= (\\cot A + \\csc A) - (\\csc A - \\cot A)(\\csc A + \\cot A)$
$= (\\csc A + \\cot A)(1 - \\csc A + \\cot A)$ **(1½)**
So:
$\\text{LHS} = \\frac{(\\csc A + \\cot A)(\\cot A + 1 - \\csc A)}{\\cot A + 1 - \\csc A}$
$= \\csc A + \\cot A = \\text{RHS}$ **(½)**
Hence proved.`),t("8.3 Q4 (vi)",3,"Prove that $\\sqrt{\\dfrac{1 + \\sin A}{1 - \\sin A}} = \\sec A + \\tan A$.",`**To prove:** $\\sqrt{\\frac{1 + \\sin A}{1 - \\sin A}} = \\sec A + \\tan A$
**Proof:**
Multiplying the numerator and the denominator inside the root by $(1 + \\sin A)$:
$\\text{LHS} = \\sqrt{\\frac{(1 + \\sin A)(1 + \\sin A)}{(1 - \\sin A)(1 + \\sin A)}} = \\sqrt{\\frac{(1 + \\sin A)^2}{1 - \\sin^2A}}$
Using $1 - \\sin^2A = \\cos^2A$:
$= \\sqrt{\\frac{(1 + \\sin A)^2}{\\cos^2A}}$ **(1½)**
$= \\frac{1 + \\sin A}{\\cos A}$
$= \\frac1{\\cos A} + \\frac{\\sin A}{\\cos A}$
$= \\sec A + \\tan A = \\text{RHS}$ **(1½)**
Hence proved.`),t("8.3 Q4 (vii)",3,"Prove that $\\dfrac{\\sin\\theta - 2\\sin^3\\theta}{2\\cos^3\\theta - \\cos\\theta} = \\tan\\theta$.",`**To prove:** $\\frac{\\sin\\theta - 2\\sin^3\\theta}{2\\cos^3\\theta - \\cos\\theta} = \\tan\\theta$
**Proof:**
Taking out the common factors:
$\\text{LHS} = \\frac{\\sin\\theta(1 - 2\\sin^2\\theta)}{\\cos\\theta(2\\cos^2\\theta - 1)}$ **(1)**
Using $\\sin^2\\theta = 1 - \\cos^2\\theta$ in the numerator:
$1 - 2\\sin^2\\theta = 1 - 2(1 - \\cos^2\\theta) = 2\\cos^2\\theta - 1$ **(1)**
So:
$\\text{LHS} = \\frac{\\sin\\theta(2\\cos^2\\theta - 1)}{\\cos\\theta(2\\cos^2\\theta - 1)}$
$= \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta = \\text{RHS}$ **(1)**
Hence proved.`),t("8.3 Q4 (viii)",3,"Prove that $(\\sin A + \\csc A)^2 + (\\cos A + \\sec A)^2 = 7 + \\tan^2A + \\cot^2A$.",`**To prove:** $(\\sin A + \\csc A)^2 + (\\cos A + \\sec A)^2 = 7 + \\tan^2A + \\cot^2A$
**Proof:**
Expanding both squares:
$\\text{LHS} = \\sin^2A + \\csc^2A + 2\\sin A\\csc A + \\cos^2A + \\sec^2A + 2\\cos A\\sec A$
Since $\\sin A\\csc A = 1$ and $\\cos A\\sec A = 1$:
$= \\sin^2A + \\csc^2A + 2 + \\cos^2A + \\sec^2A + 2$ **(1)**
Using $\\sin^2A + \\cos^2A = 1$:
$= 5 + \\csc^2A + \\sec^2A$
Using $\\csc^2A = 1 + \\cot^2A$ and $\\sec^2A = 1 + \\tan^2A$:
$= 5 + (1 + \\cot^2A) + (1 + \\tan^2A)$ **(1½)**
$= 7 + \\tan^2A + \\cot^2A = \\text{RHS}$ **(½)**
Hence proved.`),t("8.3 Q4 (ix)",3,"Prove that $(\\csc A - \\sin A)(\\sec A - \\cos A) = \\dfrac1{\\tan A + \\cot A}$.",`**To prove:** $(\\csc A - \\sin A)(\\sec A - \\cos A) = \\frac1{\\tan A + \\cot A}$
**Proof:**
$\\text{LHS} = \\left(\\frac1{\\sin A} - \\sin A\\right)\\left(\\frac1{\\cos A} - \\cos A\\right)$
$= \\frac{1 - \\sin^2A}{\\sin A} \\cdot \\frac{1 - \\cos^2A}{\\cos A}$
Using $1 - \\sin^2A = \\cos^2A$ and $1 - \\cos^2A = \\sin^2A$:
$= \\frac{\\cos^2A}{\\sin A} \\cdot \\frac{\\sin^2A}{\\cos A}$
$= \\sin A\\cos A$ **(1½)**
$\\text{RHS} = \\frac1{\\frac{\\sin A}{\\cos A} + \\frac{\\cos A}{\\sin A}}$
$= \\frac{\\sin A\\cos A}{\\sin^2A + \\cos^2A}$
Using $\\sin^2A + \\cos^2A = 1$:
$= \\sin A\\cos A$
So LHS = RHS. **(1½)**
Hence proved.`),t("8.3 Q4 (x)",3,"Prove that $\\dfrac{1 + \\tan^2A}{1 + \\cot^2A} = \\left(\\dfrac{1 - \\tan A}{1 - \\cot A}\\right)^2 = \\tan^2A$.",`**To prove:** $\\frac{1 + \\tan^2A}{1 + \\cot^2A} = \\left(\\frac{1 - \\tan A}{1 - \\cot A}\\right)^2 = \\tan^2A$
**Proof:**
**First expression:**
Using $1 + \\tan^2A = \\sec^2A$ and $1 + \\cot^2A = \\csc^2A$:
$\\frac{1 + \\tan^2A}{1 + \\cot^2A} = \\frac{\\sec^2A}{\\csc^2A} = \\frac{\\sin^2A}{\\cos^2A} = \\tan^2A$ … (i) **(1½)**
**Second expression:**
Using $\\cot A = \\frac1{\\tan A}$:
$\\frac{1 - \\tan A}{1 - \\frac1{\\tan A}} = \\frac{(1 - \\tan A)\\tan A}{\\tan A - 1} = -\\tan A$
Squaring both sides:
$\\left(\\frac{1 - \\tan A}{1 - \\cot A}\\right)^2 = (-\\tan A)^2 = \\tan^2A$ … (ii)
From (i) and (ii), both expressions are equal to $\\tan^2A$. **(1½)**
Hence proved.`),e("If $\\cos A = \\frac45$, then tan A is",["$\\frac35$","$\\frac34$","$\\frac43$","$\\frac53$"],"$\\frac34$",`$\\cos A = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\frac45$
By Pythagoras theorem, the opposite side $= \\sqrt{25 - 16} = 3$.
$\\tan A = \\frac{\\text{opposite}}{\\text{adjacent}} = \\frac34$
Therefore, the answer is **(b)** $\\frac34$.`,"Exemplar-style"),e("If $\\sin A = \\frac12$, then cot A is",["$\\sqrt3$","$\\frac1{\\sqrt3}$","$\\frac{\\sqrt3}2$","1"],"$\\sqrt3$",`$\\sin A = \\frac12 \\Rightarrow A = 30°$
$\\cot30° = \\sqrt3$
Therefore, the answer is **(a)** $\\sqrt3$.`,"Exemplar-style"),e("$\\frac{1 + \\tan^2A}{1 + \\cot^2A}$ equals",["$\\sec^2A$","−1","$\\cot^2A$","$\\tan^2A$"],"$\\tan^2A$",`Use $1 + \\tan^2A = \\sec^2A$ and $1 + \\cot^2A = \\csc^2A$:
$\\frac{\\sec^2A}{\\csc^2A} = \\frac{1/\\cos^2A}{1/\\sin^2A} = \\frac{\\sin^2A}{\\cos^2A} = \\tan^2A$
Therefore, the answer is **(d)** $\\tan^2A$.`,"Exemplar-style"),e("If $\\sin\\theta + \\cos\\theta = \\sqrt2$, then θ is",["30°","45°","60°","90°"],"45°",`Try θ = 45°:
$\\sin45° + \\cos45° = \\frac1{\\sqrt2} + \\frac1{\\sqrt2} = \\frac2{\\sqrt2} = \\sqrt2$ ✓
(At 30° or 60° the sum is $\\frac{1 + \\sqrt3}2 \\approx 1.37 \\ne \\sqrt2$.)
Therefore, the answer is **(b)** 45°.`,"Exemplar-style"),c(2,"Justify: the value of $\\sin\\theta + \\cos\\theta$ is always greater than 1 for $0° < \\theta < 90°$.",`$(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta > 1$ (since both are positive)
Also $\\sin\\theta + \\cos\\theta > 0$.
Therefore, $\\sin\\theta + \\cos\\theta > 1$.`),c(3,"If $\\sin\\theta + \\cos\\theta = p$ and $\\sec\\theta + \\csc\\theta = q$, prove that $q(p^2 - 1) = 2p$.",`Squaring the first:
$p^2 = \\sin^2\\theta + \\cos^2\\theta + 2\\sin\\theta\\cos\\theta = 1 + 2\\sin\\theta\\cos\\theta$
$p^2 - 1 = 2\\sin\\theta\\cos\\theta$ **(1)**
$q = \\frac1{\\cos\\theta} + \\frac1{\\sin\\theta} = \\frac{\\sin\\theta + \\cos\\theta}{\\sin\\theta\\cos\\theta} = \\frac{p}{\\sin\\theta\\cos\\theta}$ **(1)**
$\\text{LHS} = q(p^2 - 1) = \\frac{p}{\\sin\\theta\\cos\\theta}\\cdot2\\sin\\theta\\cos\\theta = 2p = \\text{RHS}$ **(1)**
Hence proved.`),c(3,"If $\\tan\\theta + \\sec\\theta = l$, prove that $\\sec\\theta = \\frac{l^2 + 1}{2l}$.",`Since $\\sec^2 - \\tan^2 = 1$:
$\\sec\\theta - \\tan\\theta = \\frac1l$ **(1½)**
Adding the two equations:
$2\\sec\\theta = l + \\frac1l \\Rightarrow \\sec\\theta = \\frac{l^2 + 1}{2l}$ **(1½)**
Hence proved.`),e("$\\sin^260° + \\cos^260°$ equals",["0","1","2","$\\frac12$"],"1",`$\\sin^2\\theta + \\cos^2\\theta = 1$ for every angle.
Check:
$\\left(\\frac{\\sqrt3}2\\right)^2 + \\left(\\frac12\\right)^2 = \\frac34 + \\frac14 = 1$ ✓
Therefore, the answer is **(b)** 1.`),e("If $\\tan\\theta = \\sqrt3$, then $\\sec\\theta$ is",["2","$\\frac2{\\sqrt3}$","$\\frac1{\\sqrt3}$","$\\sqrt3$"],"2",`$\\tan\\theta = \\sqrt3 \\Rightarrow \\theta = 60°$
$\\sec\\theta = \\frac1{\\cos60°} = \\frac1{1/2} = 2$
Therefore, the answer is **(a)** 2.`),e("$(\\sec^2\\theta - 1)(\\csc^2\\theta - 1)$ equals",["0","1","2","−1"],"1",`$\\sec^2\\theta - 1 = \\tan^2\\theta$ and $\\csc^2\\theta - 1 = \\cot^2\\theta$.
Product:
$\\tan^2\\theta\\times\\cot^2\\theta = 1$ (they are reciprocals)
Therefore, the answer is **(b)** 1.`),e("The value of $\\frac{\\tan30°}{\\cot60°}$ is",["$\\frac1{\\sqrt2}$","$\\frac1{\\sqrt3}$","$\\sqrt3$","1"],"1",`$\\tan30° = \\frac1{\\sqrt3}$ and $\\cot60° = \\frac1{\\sqrt3}$, so the ratio is **1**.
Therefore, the answer is **(d)** 1.`),e("If $2\\cos\\theta = 1$ ($0° < \\theta < 90°$), then θ is",["30°","45°","60°","90°"],"60°",`$2\\cos\\theta = 1 \\Rightarrow \\cos\\theta = \\frac12 \\Rightarrow \\theta = 60°$
Therefore, the answer is **(c)** 60°.`),e("$\\frac{\\cos^2\\theta}{\\sin^2\\theta} - \\frac1{\\sin^2\\theta}$ equals",["1","−1","0","2"],"−1",`Same denominator:
$\\frac{\\cos^2\\theta - 1}{\\sin^2\\theta}$
Since $\\cos^2\\theta - 1 = -\\sin^2\\theta$:
$\\frac{-\\sin^2\\theta}{\\sin^2\\theta} = -1$
Therefore, the answer is **(b)** −1.`),n("$\\sin A = \\frac54$ is not possible for any acute angle A.","For an acute angle, sin A < 1.",0,`• **Assertion:** $\\sin A = \\frac54$ is not possible for any acute angle A, since the opposite side cannot exceed the hypotenuse. A is true.
• **Reason:** For an acute angle, sin A < 1. R is true.
• R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),n("$\\tan 90°$ is not defined.","$\\cos 90° = 0$.",0,`• **Assertion:** $\\tan 90° = \\frac{\\sin90°}{\\cos90°} = \\frac10$, undefined. A is true.
• **Reason:** $\\cos 90° = 0$. R is true, and R gives the reason.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),n("$\\sec^2A - \\tan^2A = 1$ for all acute A.","Dividing $\\sin^2A + \\cos^2A = 1$ by $\\cos^2A$ gives $\\tan^2A + 1 = \\sec^2A$.",0,`• **Assertion:** $\\sec^2A - \\tan^2A = 1$ for all acute A. A is true.
• **Reason:** Dividing $\\sin^2A + \\cos^2A = 1$ by $\\cos^2A$ gives $\\tan^2A + 1 = \\sec^2A$. R is true.
• R shows exactly how A is obtained.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),a(2,"If $\\sin\\theta - \\cos\\theta = 0$, find the value of $\\sin^4\\theta + \\cos^4\\theta$.",`**Given:** $\\sin\\theta - \\cos\\theta = 0$
$\\sin\\theta = \\cos\\theta \\Rightarrow \\frac{\\sin\\theta}{\\cos\\theta} = 1 \\Rightarrow \\tan\\theta = 1 \\Rightarrow \\theta = 45°$ **(1)**
$\\sin^4 45° + \\cos^4 45° = \\left(\\frac1{\\sqrt2}\\right)^4 + \\left(\\frac1{\\sqrt2}\\right)^4$
$= \\frac14 + \\frac14 = \\frac12$ **(1)**
Therefore, $\\sin^4\\theta + \\cos^4\\theta = \\frac12$.`,{value:.5}),a(2,"Evaluate $\\dfrac{2\\tan45°\\cos60°}{\\sin30°}$.",`$\\dfrac{2\\tan45°\\cos60°}{\\sin30°} = \\dfrac{2(1)\\left(\\frac12\\right)}{\\frac12} = 2$
Therefore, the value is 2.`,{value:2}),a(3,"Prove that $\\dfrac{\\sin\\theta}{1 - \\cos\\theta} = \\csc\\theta + \\cot\\theta$.",`**To prove:** $\\frac{\\sin\\theta}{1 - \\cos\\theta} = \\csc\\theta + \\cot\\theta$
**Proof:**
Multiplying the numerator and the denominator of the LHS by $(1 + \\cos\\theta)$:
$\\text{LHS} = \\frac{\\sin\\theta(1 + \\cos\\theta)}{(1 - \\cos\\theta)(1 + \\cos\\theta)} = \\frac{\\sin\\theta(1 + \\cos\\theta)}{1 - \\cos^2\\theta}$
Using $1 - \\cos^2\\theta = \\sin^2\\theta$:
$= \\frac{\\sin\\theta(1 + \\cos\\theta)}{\\sin^2\\theta}$ **(2)**
$= \\frac{1 + \\cos\\theta}{\\sin\\theta}$
$= \\frac1{\\sin\\theta} + \\frac{\\cos\\theta}{\\sin\\theta}$
$= \\csc\\theta + \\cot\\theta = \\text{RHS}$ **(1)**
Hence proved.`),a(3,"Prove that $\\sec^4\\theta - \\sec^2\\theta = \\tan^4\\theta + \\tan^2\\theta$.",`$\\text{LHS} = \\sec^2\\theta(\\sec^2\\theta - 1)$
$= (1 + \\tan^2\\theta)\\tan^2\\theta$ **(2)**
$= \\tan^2\\theta + \\tan^4\\theta = \\text{RHS}$ **(1)**
Hence proved.`),a(3,"If $\\cos\\theta + \\sin\\theta = \\sqrt2\\cos\\theta$, show that $\\cos\\theta - \\sin\\theta = \\sqrt2\\sin\\theta$.",`**Given:** $\\cos\\theta + \\sin\\theta = \\sqrt2\\cos\\theta$
$\\sin\\theta = (\\sqrt2 - 1)\\cos\\theta$ **(1)**
Multiply by $(\\sqrt2 + 1)$:
$(\\sqrt2 + 1)\\sin\\theta = (2 - 1)\\cos\\theta = \\cos\\theta$ **(1)**
So:
$\\cos\\theta - \\sin\\theta = \\sqrt2\\sin\\theta$ **(1)**
Hence proved.`),a(5,"Prove that $\\dfrac{\\tan\\theta + \\sec\\theta - 1}{\\tan\\theta - \\sec\\theta + 1} = \\dfrac{1 + \\sin\\theta}{\\cos\\theta}$.",`**To prove:** $\\frac{\\tan\\theta + \\sec\\theta - 1}{\\tan\\theta - \\sec\\theta + 1} = \\frac{1 + \\sin\\theta}{\\cos\\theta}$
**Proof:**
In the numerator of the LHS, replace 1 by $\\sec^2\\theta - \\tan^2\\theta$ (since $1 + \\tan^2\\theta = \\sec^2\\theta$):
$\\text{Numerator} = (\\tan\\theta + \\sec\\theta) - (\\sec^2\\theta - \\tan^2\\theta)$
$= (\\tan\\theta + \\sec\\theta) - (\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta)$ **(1½)**
Taking $(\\tan\\theta + \\sec\\theta)$ common:
$= (\\tan\\theta + \\sec\\theta)(1 - \\sec\\theta + \\tan\\theta)$ **(1½)**
So:
$\\text{LHS} = \\frac{(\\tan\\theta + \\sec\\theta)(\\tan\\theta - \\sec\\theta + 1)}{\\tan\\theta - \\sec\\theta + 1}$
$= \\tan\\theta + \\sec\\theta$ **(1)**
$= \\frac{\\sin\\theta}{\\cos\\theta} + \\frac1{\\cos\\theta}$
$= \\frac{1 + \\sin\\theta}{\\cos\\theta} = \\text{RHS}$ **(1)**
Hence proved.`),a(5,"If $\\sec\\theta + \\tan\\theta = p$, show that $\\sin\\theta = \\dfrac{p^2 - 1}{p^2 + 1}$.",`**Given:** $\\sec\\theta + \\tan\\theta = p$
Since $\\sec^2\\theta - \\tan^2\\theta = 1$:
$\\sec\\theta - \\tan\\theta = \\frac1p$ **(1)**
Adding:
$\\sec\\theta = \\frac{p^2 + 1}{2p}$
Subtracting:
$\\tan\\theta = \\frac{p^2 - 1}{2p}$ **(2)**
$\\sin\\theta = \\frac{\\tan\\theta}{\\sec\\theta} = \\frac{p^2 - 1}{p^2 + 1}$ **(2)**
Hence proved.`),r(`A ramp for wheelchairs rises 1 m over a horizontal run of $\\sqrt3$ m.
(i) Find the angle the ramp makes with the ground. (1)
(ii) Find the length of the ramp. (1)
(iii) Find $\\sin\\theta\\cos\\theta$ and verify $\\sin^2\\theta + \\cos^2\\theta = 1$ for this angle. (2)`,`**(i)**
$\\tan\\theta = \\frac1{\\sqrt3} \\Rightarrow \\theta = 30°$
**(ii)**
Length of the ramp $= \\sqrt{1 + 3} = 2$ m
**(iii)**
$\\sin\\theta\\cos\\theta = \\frac12\\cdot\\frac{\\sqrt3}2 = \\frac{\\sqrt3}4$
$\\sin^2\\theta + \\cos^2\\theta = \\frac14 + \\frac34 = 1$ ✓`),n("If $\\sin A = \\frac13$ ($0° < A < 90°$), then $\\cos A = \\frac{2\\sqrt2}3$.","For every angle $\\theta$, $\\sin^2\\theta + \\cos^2\\theta = 1$.",0,`• **Assertion:** Using $\\sin^2\\theta + \\cos^2\\theta = 1$:
$\\cos A = \\sqrt{1 - \\sin^2A} = \\sqrt{1 - \\frac19} = \\sqrt{\\frac89} = \\frac{2\\sqrt2}3$
A is true.
• **Reason:** For every angle $\\theta$, $\\sin^2\\theta + \\cos^2\\theta = 1$. R is true.
Both A and R are true, and R is the correct explanation of A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`,"CBSE 2024"),e("If $\\tan\\theta = \\frac5{12}$, then the value of $\\dfrac{\\sin\\theta + \\cos\\theta}{\\sin\\theta - \\cos\\theta}$ is",["$-\\frac{17}7$","$\\frac{17}7$","$\\frac{17}{13}$","$-\\frac7{13}$"],"$-\\frac{17}7$",`Divide numerator and denominator by $\\cos\\theta$:
$\\dfrac{\\tan\\theta + 1}{\\tan\\theta - 1} = \\dfrac{\\frac5{12} + 1}{\\frac5{12} - 1} = \\dfrac{17/12}{-7/12} = -\\frac{17}7$
Therefore, the answer is **(a)** $-\\frac{17}7$.`,"CBSE 2023"),e("For an acute angle $\\theta$, if $\\sin\\theta = \\frac19$, then the value of $\\dfrac{9\\csc\\theta + 1}{9\\csc\\theta - 1}$ is",["0","$\\frac{80}{81}$","1","$\\frac{82}{80}$"],"$\\frac{82}{80}$",`Since $\\sin\\theta = \\frac19$:
$\\csc\\theta = \\frac1{\\sin\\theta} = 9$
Thus:
$\\dfrac{9(9) + 1}{9(9) - 1} = \\dfrac{82}{80}$
Therefore, the answer is **(d)** $\\frac{82}{80}$.`,"CBSE 2026"),e("If $\\tan 3\\theta = \\sqrt3$, then $\\frac\\theta2$ equals",["60°","30°","20°","10°"],"10°",`$\\tan 3\\theta = \\sqrt3 = \\tan 60° \\Rightarrow 3\\theta = 60° \\Rightarrow \\theta = 20°$
Hence:
$\\frac\\theta2 = \\frac{20°}2 = 10°$
Therefore, the answer is **(d)** 10°.`,"CBSE 2025"),e("If $\\sin\\theta = 1$, then the value of $\\frac12\\sin\\left(\\frac\\theta2\\right)$ is",["$\\frac1{2\\sqrt2}$","$\\frac12$","$\\frac1{\\sqrt2}$","0"],"$\\frac1{2\\sqrt2}$",`$\\sin\\theta = 1 \\Rightarrow \\theta = 90°$, so $\\frac\\theta2 = 45°$.
Hence:
$\\frac12\\sin 45° = \\frac12\\cdot\\frac1{\\sqrt2} = \\frac1{2\\sqrt2}$
Therefore, the answer is **(a)** $\\frac1{2\\sqrt2}$.`,"CBSE 2024"),e("If $\\cos\\theta = \\frac{\\sqrt3}2$ and $\\sin\\phi = \\frac12$ for acute angles $\\theta, \\phi$, then $\\tan(\\theta + \\phi)$ is",["$\\sqrt3$","$\\frac1{\\sqrt3}$","1","not defined"],"$\\sqrt3$",`$\\cos\\theta = \\frac{\\sqrt3}2 \\Rightarrow \\theta = 30°$
$\\sin\\phi = \\frac12 \\Rightarrow \\phi = 30°$
So:
$\\tan(\\theta + \\phi) = \\tan 60° = \\sqrt3$
Therefore, the answer is **(a)** $\\sqrt3$.`,"CBSE 2024"),e("If $\\alpha + \\beta = 90°$ and $\\alpha = 2\\beta$, then $\\cos^2\\alpha + \\sin^2\\beta$ is equal to",["0","$\\frac12$","1","2"],"$\\frac12$",`Substituting $\\alpha = 2\\beta$:
$3\\beta = 90° \\Rightarrow \\beta = 30°$ and $\\alpha = 60°$.
$\\cos^2 60° + \\sin^2 30° = \\left(\\frac12\\right)^2 + \\left(\\frac12\\right)^2 = \\frac14 + \\frac14 = \\frac12$
Therefore, the answer is **(b)** $\\frac12$.`,"CBSE 2025"),e("If $7\\cos^2\\theta + 3\\sin^2\\theta = 4$ ($0° \\le \\theta \\le 90°$), then the value of $\\theta$ is",["30°","45°","60°","90°"],"60°",`Rewrite as:
$4\\cos^2\\theta + 3(\\cos^2\\theta + \\sin^2\\theta) = 4 \\Rightarrow 4\\cos^2\\theta + 3 = 4$
Thus:
$\\cos^2\\theta = \\frac14 \\Rightarrow \\cos\\theta = \\frac12 \\Rightarrow \\theta = 60°$
Therefore, the answer is **(c)** 60°.`,"CBSE 2025"),e("$\\cot\\theta + \\tan\\theta$ equals",["$\\csc\\theta\\sec\\theta$","$\\sin\\theta\\sec\\theta$","$\\cos\\theta\\tan\\theta$","$\\sin\\theta\\cos\\theta$"],"$\\csc\\theta\\sec\\theta$",`$\\frac{\\cos\\theta}{\\sin\\theta} + \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta\\cos\\theta}$
$= \\frac1{\\sin\\theta\\cos\\theta} = \\csc\\theta\\sec\\theta$
Therefore, the answer is **(a)** $\\csc\\theta\\sec\\theta$.`,"CBSE 2025"),e("The value of $(\\tan A\\csc A)^2 - (\\sin A\\sec A)^2$ is",["−1","0","1","2"],"1",`$\\tan A\\csc A = \\frac{\\sin A}{\\cos A}\\cdot\\frac1{\\sin A} = \\sec A$
$\\sin A\\sec A = \\tan A$
So the expression is:
$\\sec^2A - \\tan^2A = 1$
Therefore, the answer is **(c)** 1.`,"CBSE 2025"),e("$\\dfrac{\\sec^2A - 1}{\\sin^2A}$ is the same as",["$\\cos^2A$","$\\sec^2A$","$-\\sec^2A$","$\\cot^2A$"],"$\\sec^2A$",`$\\frac{\\sec^2A - 1}{\\sin^2A} = \\frac{\\tan^2A}{\\sin^2A} = \\frac{\\sin^2A}{\\cos^2A\\sin^2A} = \\frac1{\\cos^2A} = \\sec^2A$
Therefore, the answer is **(b)** $\\sec^2A$.`,"CBSE 2026"),e("If $\\sec\\theta - \\tan\\theta = \\frac13$, then the value of $(\\sec\\theta + \\tan\\theta)$ is",["$\\frac43$","$\\frac23$","$\\frac13$","3"],"3",`Using $\\sec^2\\theta - \\tan^2\\theta = 1$:
$(\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta) = 1$
Hence:
$\\sec\\theta + \\tan\\theta = \\frac1{1/3} = 3$
Therefore, the answer is **(d)** 3.`,"CBSE 2023"),e("If $x = a\\cos\\theta$ and $y = b\\sin\\theta$, then the value of $b^2x^2 + a^2y^2$ is",["$a^2b^2$","$ab$","$a^4b^4$","$a^2 + b^2$"],"$a^2b^2$",`$b^2x^2 + a^2y^2 = b^2(a^2\\cos^2\\theta) + a^2(b^2\\sin^2\\theta)$
$= a^2b^2(\\cos^2\\theta + \\sin^2\\theta) = a^2b^2$
Therefore, the answer is **(a)** $a^2b^2$.`,"CBSE 2024"),{...a(2,"If $x\\cos60° + y\\cos0° + \\sin30° - \\cot45° = 5$, find the value of $x + 2y$.",`Substitute values:
$x\\left(\\frac12\\right) + y(1) + \\frac12 - 1 = 5$ **(1)**
$\\frac x2 + y = \\frac{11}2$
Multiply by 2:
$x + 2y = 11$ **(1)**
Therefore, x + 2y = 11.`,{value:11}),src:"CBSE 2025"},{...a(2,"If $4k = \\tan^2 60° - 2\\csc^2 30° - 2\\tan^2 30°$, find the value of k.",`Substitute $\\tan60° = \\sqrt3$, $\\csc30° = 2$, $\\tan30° = \\frac1{\\sqrt3}$:
$4k = (\\sqrt3)^2 - 2(2)^2 - 2\\left(\\frac1{\\sqrt3}\\right)^2 = 3 - 8 - \\frac23$ **(1)**
$4k = -\\frac{17}3 \\Rightarrow k = -\\frac{17}{12}$ **(1)**
Therefore, $k = -\\frac{17}{12}$.`),src:"CBSE 2025"},{...a(2,"If $\\cos A + \\cos^2 A = 1$, find the value of $\\sin^2 A + \\sin^4 A$.",`**Given:** $\\cos A + \\cos^2 A = 1$
$\\cos A = 1 - \\cos^2 A = \\sin^2 A$ **(1)**
Therefore:
$\\sin^2 A + \\sin^4 A = \\cos A + (\\cos A)^2 = \\cos A + \\cos^2 A = 1$ **(1)**`,{value:1}),src:"CBSE 2023"},{...a(2,"If $\\tan A + \\cot A = 6$, find the value of $\\tan^2 A + \\cot^2 A - 4$.",`Squaring both sides:
$(\\tan A + \\cot A)^2 = 36 \\Rightarrow \\tan^2 A + \\cot^2 A + 2\\tan A\\cot A = 36$
Since $\\tan A\\cot A = 1$:
$\\tan^2 A + \\cot^2 A = 36 - 2 = 34$ **(1)**
Hence:
$\\tan^2 A + \\cot^2 A - 4 = 34 - 4 = 30$ **(1)**
Therefore, the value is 30.`,{value:30}),src:"CBSE 2025"},{...a(2,"If $a\\cos\\theta + b\\sin\\theta = m$ and $a\\sin\\theta - b\\cos\\theta = n$, prove that $a^2 + b^2 = m^2 + n^2$.",`Squaring and adding both equations:
$m^2 + n^2 = (a\\cos\\theta + b\\sin\\theta)^2 + (a\\sin\\theta - b\\cos\\theta)^2$ **(1)**
$= a^2(\\cos^2\\theta + \\sin^2\\theta) + b^2(\\sin^2\\theta + \\cos^2\\theta) + 2ab\\sin\\theta\\cos\\theta - 2ab\\sin\\theta\\cos\\theta$
$= a^2 + b^2$
Hence proved. **(1)**`),src:"CBSE 2023"},{...a(2,"Prove that $\\sqrt{\\dfrac{\\sec A - 1}{\\sec A + 1}} + \\sqrt{\\dfrac{\\sec A + 1}{\\sec A - 1}} = 2\\csc A$.",`**To prove:** $\\sqrt{\\frac{\\sec A - 1}{\\sec A + 1}} + \\sqrt{\\frac{\\sec A + 1}{\\sec A - 1}} = 2\\csc A$
**Proof:**
Taking the LCM, $\\sqrt{(\\sec A + 1)(\\sec A - 1)}$:
$\\text{LHS} = \\frac{(\\sec A - 1) + (\\sec A + 1)}{\\sqrt{(\\sec A + 1)(\\sec A - 1)}}$
$= \\frac{2\\sec A}{\\sqrt{\\sec^2A - 1}}$
Using $\\sec^2A - 1 = \\tan^2A$:
$= \\frac{2\\sec A}{\\tan A}$ **(1)**
$= 2 \\cdot \\frac{\\frac1{\\cos A}}{\\frac{\\sin A}{\\cos A}} = \\frac2{\\sin A}$
$= 2\\csc A = \\text{RHS}$
Hence proved. **(1)**`),src:"CBSE 2023"},{...a(2,"Prove that $\\dfrac{\\tan\\theta}{1 + \\tan^2\\theta} + \\dfrac{\\cot\\theta}{1 + \\cot^2\\theta} = 2\\sin\\theta\\cos\\theta$.",`**To prove:** $\\frac{\\tan\\theta}{1 + \\tan^2\\theta} + \\frac{\\cot\\theta}{1 + \\cot^2\\theta} = 2\\sin\\theta\\cos\\theta$
**Proof:**
Using $1 + \\tan^2\\theta = \\sec^2\\theta$ and $1 + \\cot^2\\theta = \\csc^2\\theta$:
$\\text{LHS} = \\frac{\\tan\\theta}{\\sec^2\\theta} + \\frac{\\cot\\theta}{\\csc^2\\theta}$
$= \\frac{\\sin\\theta}{\\cos\\theta} \\cdot \\cos^2\\theta + \\frac{\\cos\\theta}{\\sin\\theta} \\cdot \\sin^2\\theta$ **(1)**
$= \\sin\\theta\\cos\\theta + \\sin\\theta\\cos\\theta$
$= 2\\sin\\theta\\cos\\theta = \\text{RHS}$
Hence proved. **(1)**`),src:"CBSE 2026"},{...a(3,"If $\\tan\\theta = \\frac1{\\sqrt7}$, prove that $\\dfrac{\\csc^2\\theta - \\sec^2\\theta}{\\csc^2\\theta + \\sec^2\\theta} = \\frac34$.",`**Given:** $\\tan\\theta = \\frac1{\\sqrt7}$, so $\\cot\\theta = \\sqrt7$. **(½)**
Using identities:
$\\sec^2\\theta = 1 + \\tan^2\\theta = 1 + \\frac17 = \\frac87$
$\\csc^2\\theta = 1 + \\cot^2\\theta = 1 + 7 = 8$ **(1)**
$\\text{LHS} = \\dfrac{8 - \\frac87}{8 + \\frac87} = \\dfrac{\\frac{48}7}{\\frac{64}7} = \\dfrac{48}{64} = \\frac34 = \\text{RHS}$
Hence proved. **(1½)**`),src:"CBSE 2024"},{...a(3,"Prove that $\\dfrac1{\\sec x - \\tan x} - \\dfrac1{\\cos x} = \\dfrac1{\\cos x} - \\dfrac1{\\sec x + \\tan x}$.",`**To prove:** $\\frac1{\\sec x - \\tan x} - \\frac1{\\cos x} = \\frac1{\\cos x} - \\frac1{\\sec x + \\tan x}$
**Proof:**
Since $\\sec^2x - \\tan^2x = 1$, we have $(\\sec x - \\tan x)(\\sec x + \\tan x) = 1$. So:
$\\frac1{\\sec x - \\tan x} = \\sec x + \\tan x$
$\\frac1{\\sec x + \\tan x} = \\sec x - \\tan x$ **(1)**
Also, $\\frac1{\\cos x} = \\sec x$.
$\\text{LHS} = (\\sec x + \\tan x) - \\sec x = \\tan x$ **(1)**
$\\text{RHS} = \\sec x - (\\sec x - \\tan x) = \\tan x$
So LHS = RHS.
Hence proved. **(1)**`),src:"CBSE 2026"},{...a(3,"Prove that $\\sqrt{\\sec^2\\theta + \\csc^2\\theta} = \\tan\\theta + \\cot\\theta$.",`**To prove:** $\\sqrt{\\sec^2\\theta + \\csc^2\\theta} = \\tan\\theta + \\cot\\theta$
**Proof:**
Using $\\sec^2\\theta = 1 + \\tan^2\\theta$ and $\\csc^2\\theta = 1 + \\cot^2\\theta$:
$\\text{LHS} = \\sqrt{1 + \\tan^2\\theta + 1 + \\cot^2\\theta} = \\sqrt{\\tan^2\\theta + \\cot^2\\theta + 2}$
Since $\\tan\\theta\\cot\\theta = 1$, write 2 as $2\\tan\\theta\\cot\\theta$:
$= \\sqrt{\\tan^2\\theta + \\cot^2\\theta + 2\\tan\\theta\\cot\\theta}$ **(1½)**
$= \\sqrt{(\\tan\\theta + \\cot\\theta)^2}$
$= \\tan\\theta + \\cot\\theta = \\text{RHS}$
Hence proved. **(1½)**`),src:"CBSE 2024"},{...a(3,"Prove that $\\dfrac{\\cos^2\\theta}{1 - \\tan\\theta} + \\dfrac{\\sin^3\\theta}{\\sin\\theta - \\cos\\theta} = 1 + \\sin\\theta\\cos\\theta$.",`**To prove:** $\\frac{\\cos^2\\theta}{1 - \\tan\\theta} + \\frac{\\sin^3\\theta}{\\sin\\theta - \\cos\\theta} = 1 + \\sin\\theta\\cos\\theta$
**Proof:**
Writing $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ in the first term:
$\\frac{\\cos^2\\theta}{1 - \\frac{\\sin\\theta}{\\cos\\theta}} = \\frac{\\cos^3\\theta}{\\cos\\theta - \\sin\\theta}$
Writing the second term over the same denominator:
$\\frac{\\sin^3\\theta}{\\sin\\theta - \\cos\\theta} = -\\frac{\\sin^3\\theta}{\\cos\\theta - \\sin\\theta}$
So:
$\\text{LHS} = \\frac{\\cos^3\\theta - \\sin^3\\theta}{\\cos\\theta - \\sin\\theta}$ **(1½)**
Using $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$:
$= \\frac{(\\cos\\theta - \\sin\\theta)(\\cos^2\\theta + \\cos\\theta\\sin\\theta + \\sin^2\\theta)}{\\cos\\theta - \\sin\\theta}$
$= \\cos^2\\theta + \\sin^2\\theta + \\sin\\theta\\cos\\theta$
Using $\\sin^2\\theta + \\cos^2\\theta = 1$:
$= 1 + \\sin\\theta\\cos\\theta = \\text{RHS}$
Hence proved. **(1½)**`),src:"CBSE 2023"},{...a(3,"Prove that $\\dfrac{\\csc\\theta}{\\csc\\theta - 1} + \\dfrac{\\csc\\theta}{\\csc\\theta + 1} = 2\\sec^2\\theta$.",`**To prove:** $\\frac{\\csc\\theta}{\\csc\\theta - 1} + \\frac{\\csc\\theta}{\\csc\\theta + 1} = 2\\sec^2\\theta$
**Proof:**
Taking $\\csc\\theta$ common and the LCM:
$\\text{LHS} = \\csc\\theta\\left[\\frac{(\\csc\\theta + 1) + (\\csc\\theta - 1)}{(\\csc\\theta - 1)(\\csc\\theta + 1)}\\right] = \\frac{2\\csc^2\\theta}{\\csc^2\\theta - 1}$
Using $\\csc^2\\theta - 1 = \\cot^2\\theta$:
$= \\frac{2\\csc^2\\theta}{\\cot^2\\theta}$ **(1½)**
$= 2 \\cdot \\frac{\\frac1{\\sin^2\\theta}}{\\frac{\\cos^2\\theta}{\\sin^2\\theta}} = \\frac2{\\cos^2\\theta}$
$= 2\\sec^2\\theta = \\text{RHS}$
Hence proved. **(1½)**`),src:"CBSE 2025"},{...a(3,"Prove that $\\dfrac{\\tan A}{1 + \\sec A} - \\dfrac{\\tan A}{1 - \\sec A} = 2\\csc A$.",`**To prove:** $\\frac{\\tan A}{1 + \\sec A} - \\frac{\\tan A}{1 - \\sec A} = 2\\csc A$
**Proof:**
Taking $\\tan A$ common and the LCM:
$\\text{LHS} = \\tan A\\left[\\frac{(1 - \\sec A) - (1 + \\sec A)}{(1 + \\sec A)(1 - \\sec A)}\\right] = \\tan A \\cdot \\frac{-2\\sec A}{1 - \\sec^2A}$
Using $1 - \\sec^2A = -\\tan^2A$:
$= \\frac{-2\\tan A\\sec A}{-\\tan^2A}$ **(1½)**
$= \\frac{2\\sec A}{\\tan A}$
$= 2 \\cdot \\frac{\\frac1{\\cos A}}{\\frac{\\sin A}{\\cos A}} = \\frac2{\\sin A}$
$= 2\\csc A = \\text{RHS}$
Hence proved. **(1½)**`),src:"CBSE 2023"},{...a(3,"Prove that $\\dfrac{\\sin A + \\cos A}{\\sin A - \\cos A} + \\dfrac{\\sin A - \\cos A}{\\sin A + \\cos A} = \\dfrac2{2\\sin^2A - 1}$.",`$\\text{LHS} = \\dfrac{(\\sin A + \\cos A)^2 + (\\sin A - \\cos A)^2}{\\sin^2A - \\cos^2A}$
$= \\dfrac{2(\\sin^2A + \\cos^2A)}{\\sin^2A - \\cos^2A}$ **(1½)**
Since $\\sin^2A + \\cos^2A = 1$ and $\\cos^2A = 1 - \\sin^2A$:
$= \\dfrac2{\\sin^2A - (1 - \\sin^2A)}$
$= \\dfrac2{2\\sin^2A - 1} = \\text{RHS}$
Hence proved. **(1½)**`),src:"CBSE 2024"},{...a(3,"Prove that $\\dfrac{\\tan\\theta - \\cot\\theta}{\\sin\\theta\\cos\\theta} = \\sec^2\\theta - \\csc^2\\theta$.",`Split the numerator:
$\\text{LHS} = \\dfrac{\\tan\\theta}{\\sin\\theta\\cos\\theta} - \\dfrac{\\cot\\theta}{\\sin\\theta\\cos\\theta}$
$= \\dfrac{\\sin\\theta}{\\cos\\theta\\cdot\\sin\\theta\\cos\\theta} - \\dfrac{\\cos\\theta}{\\sin\\theta\\cdot\\sin\\theta\\cos\\theta}$ **(1½)**
$= \\dfrac1{\\cos^2\\theta} - \\dfrac1{\\sin^2\\theta}$
$= \\sec^2\\theta - \\csc^2\\theta = \\text{RHS}$
Hence proved. **(1½)**`),src:"CBSE 2024"},{...a(3,"Prove that $\\sin^6\\theta + \\cos^6\\theta = 1 - 3\\sin^2\\theta\\cos^2\\theta$.",`**To prove:** $\\sin^6\\theta + \\cos^6\\theta = 1 - 3\\sin^2\\theta\\cos^2\\theta$
**Proof:**
$\\text{LHS} = (\\sin^2\\theta)^3 + (\\cos^2\\theta)^3$
Using $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$ with $a = \\sin^2\\theta$ and $b = \\cos^2\\theta$:
$= (\\sin^2\\theta + \\cos^2\\theta)^3 - 3\\sin^2\\theta\\cos^2\\theta(\\sin^2\\theta + \\cos^2\\theta)$ **(2)**
Using $\\sin^2\\theta + \\cos^2\\theta = 1$:
$= 1^3 - 3\\sin^2\\theta\\cos^2\\theta \\times 1$
$= 1 - 3\\sin^2\\theta\\cos^2\\theta = \\text{RHS}$
Hence proved. **(1)**`),src:"CBSE 2024"},{...a(3,"If $\\tan\\theta + \\sin\\theta = m$ and $\\tan\\theta - \\sin\\theta = n$, prove that $m^2 - n^2 = 4\\sqrt{mn}$.",`**Given:** $\\tan\\theta + \\sin\\theta = m$ and $\\tan\\theta - \\sin\\theta = n$
**To prove:** $m^2 - n^2 = 4\\sqrt{mn}$
**Proof:**
Adding and subtracting the given equations:
• $m + n = 2\\tan\\theta$
• $m - n = 2\\sin\\theta$
$\\text{LHS} = m^2 - n^2 = (m + n)(m - n)$
$= (2\\tan\\theta)(2\\sin\\theta) = 4\\tan\\theta\\sin\\theta$ **(1)**
$\\text{RHS} = 4\\sqrt{mn} = 4\\sqrt{(\\tan\\theta + \\sin\\theta)(\\tan\\theta - \\sin\\theta)} = 4\\sqrt{\\tan^2\\theta - \\sin^2\\theta}$
$= 4\\sqrt{\\frac{\\sin^2\\theta}{\\cos^2\\theta} - \\sin^2\\theta} = 4\\sqrt{\\frac{\\sin^2\\theta(1 - \\cos^2\\theta)}{\\cos^2\\theta}}$ **(1)**
Using $1 - \\cos^2\\theta = \\sin^2\\theta$:
$= 4\\sqrt{\\tan^2\\theta\\sin^2\\theta}$
$= 4\\tan\\theta\\sin\\theta$
So LHS = RHS.
Hence proved. **(1)**`),src:"CBSE 2025"},{...a(3,"If $\\csc\\theta = x + \\frac1{4x}$, prove that $\\csc\\theta + \\cot\\theta = 2x$ or $\\frac1{2x}$.",`Using $\\cot^2\\theta = \\csc^2\\theta - 1$:
$\\cot^2\\theta = \\left(x + \\frac1{4x}\\right)^2 - 1 = x^2 + \\frac12 + \\frac1{16x^2} - 1 = \\left(x - \\frac1{4x}\\right)^2$ **(1)**
So:
$\\cot\\theta = \\pm\\left(x - \\frac1{4x}\\right)$ **(1)**
Taking $+$ gives $\\csc\\theta + \\cot\\theta = 2x$.
Taking $-$ gives $\\csc\\theta + \\cot\\theta = \\frac1{2x}$.
Hence proved. **(1)**`),src:"CBSE 2025"}],revision:["SOH-CAH-TOA; cosec, sec, cot are reciprocals.","Ratios depend only on the angle (similar triangles).","Values table: sin row $\\frac{\\sqrt0}2, \\dots, \\frac{\\sqrt4}2$; cos reversed; tan = sin/cos.","tan 90°, sec 90°, cot 0°, cosec 0° not defined.","$\\sin^2 + \\cos^2 = 1$; $\\sec^2 - \\tan^2 = 1$; $\\csc^2 - \\cot^2 = 1$.","Identity proofs: start with the harder side, convert to sin/cos, use conjugates."],mistakes:["Writing $\\sin(A + B) = \\sin A + \\sin B$.","Mixing up $\\sec$ (1/cos) and $\\csc$ (1/sin).",'Proving an identity by working on both sides at once and "cross-multiplying" without justification.','Leaving surds in the denominator when the question says "simplify".']};export{o as default};
