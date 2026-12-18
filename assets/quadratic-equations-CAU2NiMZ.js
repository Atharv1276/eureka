import{e as a,a as e,m as r,x as o,c as i,b as t,d as n}from"./q-D2xeCbrJ.js";const $={overview:"A quadratic equation is a polynomial equation of degree 2, $ax^2 + bx + c = 0$. It arises whenever an area, a product of ages, or a speed–time relation is set up. This chapter shows how to recognise quadratic equations, how to solve them by splitting the middle term and by the quadratic formula, and how the discriminant $b^2 - 4ac$ tells you in advance whether the roots are real and distinct, real and equal, or not real at all.",weightage:'Unit II "Algebra" (20 marks shared). Expect an MCQ on the discriminant, a 2-mark "find k for equal roots", and a 3- or 5-mark word problem.',mustKnow:["Standard form $ax^2 + bx + c = 0$, $a \\ne 0$; checking whether a given equation is quadratic after simplifying.","Representing word situations as quadratic equations.","Roots: values of x that satisfy the equation; a quadratic has at most two roots.","Solving by splitting the middle term (factorisation).","Quadratic formula $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ (when $b^2 - 4ac \\ge 0$).","Discriminant $D = b^2 - 4ac$: $D > 0$ two distinct real roots, $D = 0$ two equal real roots $\\left(-\\frac b{2a}\\right)$, $D < 0$ no real roots.","Finding k for equal roots / real roots; deciding whether a situation (e.g. an area) is possible."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** examined are the standard form, solving by factorisation and by the quadratic formula (real roots only), the discriminant and the nature of roots, and situational problems from daily life. Solving by completing the square (and deriving the formula that way) is not in the syllabus, so it is left out: use the formula as a stated result."},{k:"h",t:"1. What is a quadratic equation?"},{k:"def",term:"Quadratic equation",t:"An equation of the form $ax^2 + bx + c = 0$, where a, b, c are real numbers and $a \\ne 0$. This is its standard form. Any equation $p(x) = 0$ with $p(x)$ a polynomial of degree 2 is a quadratic equation."},{k:"p",t:"To check whether an equation is quadratic, expand both sides, bring everything to one side and simplify. If the highest power left is 2 (with non-zero coefficient), it is quadratic. Example: $(x - 2)(x + 1) = (x - 1)(x + 3)$ simplifies to $-3x + 1 = 0$, which is linear, so it is NOT quadratic even though it looked like one."},{k:"derive",title:"Worked: forming the equation from a situation (prayer hall)",steps:["A prayer hall has a carpet area of 300 m², and its length is one metre more than twice its breadth.","Let the breadth be x m; length $= (2x + 1)$ m.","Area: $x(2x + 1) = 300 \\Rightarrow 2x^2 + x - 300 = 0$, a quadratic equation."]},{k:"h",t:"2. Roots"},{k:"def",term:"Root of a quadratic equation",t:"A real number α is a root of $ax^2 + bx + c = 0$ if $a\\alpha^2 + b\\alpha + c = 0$. The roots of the equation are exactly the zeros of the polynomial $ax^2 + bx + c$. A quadratic equation has at most two roots."},{k:"h",t:"3. Solving by factorisation (splitting the middle term)"},{k:"list",ordered:!0,items:["Write the equation in standard form $ax^2 + bx + c = 0$.","Find two numbers whose **sum is b** and **product is ac**.","Split $bx$ into two terms using these numbers, group in pairs and take out common factors.","Write as a product of two linear factors and set each factor equal to 0."]},{k:"derive",title:"Worked: solve $6x^2 - x - 2 = 0$",steps:["Here $ac = 6\\times(-2) = -12$ and $b = -1$. Numbers with product −12 and sum −1: −4 and 3.","$6x^2 - 4x + 3x - 2 = 2x(3x - 2) + 1(3x - 2) = (3x - 2)(2x + 1)$.","$3x - 2 = 0$ or $2x + 1 = 0$, so $x = \\frac23$ or $x = -\\frac12$."]},{k:"derive",title:"Worked: solve $3x^2 - 2\\sqrt6x + 2 = 0$",steps:["$ac = 6$, $b = -2\\sqrt6$: the numbers are $-\\sqrt6$ and $-\\sqrt6$.","$3x^2 - \\sqrt6x - \\sqrt6x + 2 = \\sqrt3x(\\sqrt3x - \\sqrt2) - \\sqrt2(\\sqrt3x - \\sqrt2) = (\\sqrt3x - \\sqrt2)^2$.","Repeated root: $x = \\sqrt{\\frac23}$ (twice)."]},{k:"tip",t:"If you cannot find the two numbers quickly, use the quadratic formula; it always works. Always check that both roots make sense in a word problem (lengths, ages and counts cannot be negative)."},{k:"h",t:"4. The quadratic formula"},{k:"law",name:"Quadratic formula (Sridharacharya's rule)",t:"The roots of $ax^2 + bx + c = 0$ are $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$, provided $b^2 - 4ac \\ge 0$."},{k:"list",ordered:!0,items:["Write the equation in standard form and read off a, b, c with their signs.","Find $D = b^2 - 4ac$ first. If $D < 0$, stop: there are no real roots.","Otherwise substitute into the formula and simplify the surd; give both roots."]},{k:"derive",title:"Worked: solve $2x^2 - 6x + 3 = 0$ by the formula",steps:["$a = 2$, $b = -6$, $c = 3$: $D = 36 - 24 = 12$.","$x = \\dfrac{6 \\pm \\sqrt{12}}{4} = \\dfrac{6 \\pm 2\\sqrt3}{4} = \\dfrac{3 \\pm \\sqrt3}2$."]},{k:"h",t:"5. The discriminant and the nature of roots"},{k:"def",term:"Discriminant",t:'$D = b^2 - 4ac$. It "discriminates" between the possible kinds of roots.'},{k:"table",head:["Discriminant","Nature of roots","Roots","Graph of $y = ax^2 + bx + c$"],rows:[["$D > 0$","two distinct real roots","$\\frac{-b + \\sqrt D}{2a}$, $\\frac{-b - \\sqrt D}{2a}$","cuts the x-axis at two points"],["$D = 0$","two equal real roots","$-\\frac b{2a}$, $-\\frac b{2a}$","touches the x-axis at one point"],["$D < 0$","no real roots","—","does not meet the x-axis"]]},{k:"p",t:'"Real roots" means $D \\ge 0$ (distinct or equal). For equal roots, set $D = 0$ and solve for the unknown k; reject any value of k that makes $a = 0$.'},{k:"h",t:"6. Word problems: setting up"},{k:"table",head:["Type","Typical equation"],rows:[["Numbers","two numbers with sum S and product P: $x(S - x) = P$"],["Consecutive integers","$x$ and $x + 1$ (odd/even: $x$ and $x + 2$)"],["Ages",'present ages x and x + d; "n years ago" subtract n from both'],["Area / rectangle","length × breadth = area; perimeter gives l + b"],["Right triangle","Pythagoras: $x^2 + (x \\pm d)^2 = h^2$"],["Speed–time",'$\\text{time} = \\frac{\\text{distance}}{\\text{speed}}$; "takes t hours more" → $\\frac d{x - s} - \\frac dx = t$'],["Cost/number of items","(number) × (cost of each) = total cost"]]},{k:"trap",t:"In speed problems the equation has fractions; multiply through by the LCM of the denominators carefully, and reject the negative speed at the end."},{k:"hook",t:'D decides: "Positive → two Places; Zero → touches (one place, twice); Negative → No real place".'},{k:"h",t:"Choosing the method"},{k:"table",head:["Situation","Best method"],rows:[["Integer coefficients, roots look rational","Splitting the middle term: find two numbers with product $ac$ and sum $b$"],["Roots are irrational or the split is hard to find","Quadratic formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$"],['"Nature of roots" or "find k for equal roots"',"Discriminant $D = b^2 - 4ac$ only: no need to solve"]]},{k:"derive",title:"Worked: splitting the middle term",steps:["Solve $6x^2 - x - 2 = 0$.","$ac = -12$; numbers with product −12 and sum −1: −4 and 3.","$6x^2 - 4x + 3x - 2 = 2x(3x - 2) + 1(3x - 2) = (2x + 1)(3x - 2) = 0$.","$x = -\\frac12$ or $x = \\frac23$."]},{k:"derive",title:"Worked: equal roots",steps:["Find k so that $2x^2 + kx + 3 = 0$ has two equal roots.","Equal roots ⇔ $D = 0$: $k^2 - 4(2)(3) = 0 \\Rightarrow k^2 = 24$.","$k = \\pm2\\sqrt6$."]},{k:"derive",title:"Worked: speed–time word problem",steps:["A train travels 360 km at uniform speed. Had the speed been 5 km/h more, it would have taken 1 hour less. Find the speed.","Let the speed be x km/h. Time difference: $\\frac{360}x - \\frac{360}{x + 5} = 1$.","$360(x + 5) - 360x = x(x + 5) \\Rightarrow x^2 + 5x - 1800 = 0 \\Rightarrow (x + 45)(x - 40) = 0$.","x = 40 (speed cannot be negative, so x = −45 is rejected). **Speed = 40 km/h.**"]},{k:"list",items:["**Word-problem types to practise:** consecutive integers, ages, speed of a boat in a stream, area of a rectangular plot, two taps filling a tank, cost and number of items.","**Always:** define the variable with its unit, form the equation, solve it, reject the impossible root WITH a reason, and write the answer in words."]},{k:"tip",t:"Marking pattern for a 4–5 mark word problem: forming the equation 1–2, solving 1–2, rejecting the invalid root and the final answer 1. Writing the equation correctly is worth the most."},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**2 marks:** Find the discriminant of $3x^2 - 2x + \\frac13 = 0$ and hence find the nature of its roots. Find them if they are real.","Find them if they are real"],["**2 marks:** Find the values of k for which $3x^2 + kx + 3 = 0$ has real and equal roots.","for which $3x^2 + kx + 3 = 0$ has real and equal roots"],["**3 marks:** Find the roots of $4x^2 + 4\\sqrt3x + 3 = 0$ by the quadratic formula.","3 = 0$ by the quadratic formula"],["**3 marks:** A motor boat whose speed in still water is 18 km/h takes 1 hour more to go 24 km upstream than to return downstream to the same spot. Find the speed of the stream.","A motor boat whose speed in still water is 18 km/h"],["**3 marks:** Find two consecutive positive integers the sum of whose squares is 365.","the sum of whose squares is 365"],["**3 marks:** The sum of the reciprocals of Rehman's ages (in years) 3 years ago and 5 years from now is $\\frac13$. Find his present age.","The sum of the reciprocals of Rehman"],["**3 marks:** The altitude of a right triangle is 7 cm less than its base. If the hypotenuse is 13 cm, find the other two sides.","The altitude of a right triangle is 7 cm less than its base"],["**5 marks:** Sum of the areas of two squares is 468 m². If the difference of their perimeters is 24 m, find the sides of the two squares.","Sum of the areas of two squares is 468"],["**3 marks:** Is it possible to design a rectangular mango grove whose length is twice its breadth and whose area is 800 m²? If so, find its length and breadth.","design a rectangular mango grove"],["**3 marks:** Find unknown parameter when one root is 6 times the other.","one root of the quadratic equation $px^2 - 14x + 8 = 0$"],["**5 marks:** Uniform tour budget / duration-rate word problem.","A person on tour has ₹5,400"],["**5 marks:** Two-digit number with product of digits and digit reversal.","product of its digits is 12. When 36"]]}],questions:[a("Example",2,"John and Jivanti together have 45 marbles. Both of them lost 5 marbles each, and the product of the numbers they now have is 124. Represent this situation as a quadratic equation.",`Let John have x marbles. Then Jivanti has $45 - x$.
After losing 5 each:
$(x - 5)(40 - x) = 124$ **(1)**
$-x^2 + 45x - 200 = 124 \\Rightarrow x^2 - 45x + 324 = 0$ **(1)**
Therefore, the required quadratic equation is $x^2 - 45x + 324 = 0$.`),a("Example",2,"Find the roots of $2x^2 - 5x + 3 = 0$ by factorisation.",`Factorising by splitting the middle term:
$2x^2 - 2x - 3x + 3 = 2x(x - 1) - 3(x - 1) = (2x - 3)(x - 1)$ **(1)**
Therefore, the roots are $x = 1$ and $x = \\frac32$. **(1)**`),a("Example",2,"Find the roots of $6x^2 - x - 2 = 0$.",`Factorising by splitting the middle term:
$6x^2 + 3x - 4x - 2 = 3x(2x + 1) - 2(2x + 1) = (3x - 2)(2x + 1)$
Therefore, the roots are $\\frac23$ and $-\\frac12$.`),a("Example",2,"Find the roots of $3x^2 - 2\\sqrt6x + 2 = 0$.",`$(\\sqrt3x - \\sqrt2)^2 = 0$
Therefore, the roots are $\\sqrt{\\frac23}$ and $\\sqrt{\\frac23}$.`),a("Example",3,"Find the dimensions of a prayer hall whose carpet area is 300 m² and whose length is one metre more than twice its breadth.",`Let the breadth be x m. Then the length is $(2x + 1)$ m.
$x(2x + 1) = 300 \\Rightarrow 2x^2 + x - 300 = 0$ **(1)**
Factorising by splitting the middle term:
$2x^2 - 24x + 25x - 300 = 2x(x - 12) + 25(x - 12) = (x - 12)(2x + 25)$ **(1)**
$x = 12$ (reject $-\\frac{25}2$)
Therefore, the breadth is 12 m and the length is 25 m. **(1)**`),a("Example (discriminant)",1,"Find the discriminant of $2x^2 - 4x + 3 = 0$ and hence the nature of its roots.",`$D = b^2 - 4ac = (-4)^2 - 4(2)(3) = 16 - 24 = -8$
Therefore, $D < 0$, so there are **no real roots**.`),a("Example (park)",3,"A pole is to be erected at a point on the boundary of a circular park of diameter 13 m so that the difference of its distances from two diametrically opposite gates A and B is 7 m. Is it possible? If so, at what distances from the two gates?",`The angle in a semicircle is 90°, so with distance x from B and $x + 7$ from A:
$x^2 + (x + 7)^2 = 169$ **(1)**
$2x^2 + 14x - 120 = 0 \\Rightarrow x^2 + 7x - 60 = 0$
$D = 49 + 240 = 289 > 0$, so it is possible. **(1)**
Using the quadratic formula:
$x = \\frac{-7 + 17}2 = 5$
Therefore, the pole is 5 m from B and 12 m from A. **(1)**`),a("Example (equal roots)",2,"Find the discriminant of $3x^2 - 2x + \\frac13 = 0$ and hence find the nature of its roots. Find them if they are real.",`$D = 4 - 4\\cdot3\\cdot\\frac13 = 0$
So there are two equal real roots. **(1)**
$x = \\frac{-b}{2a} = \\frac26 = \\frac13$
Therefore, the roots are $\\frac13$ and $\\frac13$. **(1)**`),e("4.1 Q1 (i)",1,"Check whether $(x + 1)^2 = 2(x - 3)$ is a quadratic equation.",`$x^2 + 2x + 1 = 2x - 6 \\Rightarrow x^2 + 7 = 0$
Degree 2, so it is **quadratic**.`),e("4.1 Q1 (ii)",1,"Check whether $x^2 - 2x = (-2)(3 - x)$ is quadratic.",`$x^2 - 2x = -6 + 2x \\Rightarrow x^2 - 4x + 6 = 0$
Therefore, it is **quadratic**.`),e("4.1 Q1 (iii)",1,"Check whether $(x - 2)(x + 1) = (x - 1)(x + 3)$ is quadratic.",`$x^2 - x - 2 = x^2 + 2x - 3 \\Rightarrow -3x + 1 = 0$
This is linear, so it is **not quadratic**.`),e("4.1 Q1 (iv)",1,"Check whether $(x - 3)(2x + 1) = x(x + 5)$ is quadratic.",`$2x^2 - 5x - 3 = x^2 + 5x \\Rightarrow x^2 - 10x - 3 = 0$
Therefore, it is **quadratic**.`),e("4.1 Q1 (v)",1,"Check whether $(2x - 1)(x - 3) = (x + 5)(x - 1)$ is quadratic.",`$2x^2 - 7x + 3 = x^2 + 4x - 5 \\Rightarrow x^2 - 11x + 8 = 0$
Therefore, it is **quadratic**.`),e("4.1 Q1 (vi)",1,"Check whether $x^2 + 3x + 1 = (x - 2)^2$ is quadratic.",`$x^2 + 3x + 1 = x^2 - 4x + 4 \\Rightarrow 7x - 3 = 0$
Therefore, it is **not quadratic**.`),e("4.1 Q1 (vii)",1,"Check whether $(x + 2)^3 = 2x(x^2 - 1)$ is quadratic.",`$x^3 + 6x^2 + 12x + 8 = 2x^3 - 2x \\Rightarrow x^3 - 6x^2 - 14x - 8 = 0$
Degree 3, so it is **not quadratic**.`),e("4.1 Q1 (viii)",1,"Check whether $x^3 - 4x^2 - x + 1 = (x - 2)^3$ is quadratic.",`$x^3 - 4x^2 - x + 1 = x^3 - 6x^2 + 12x - 8 \\Rightarrow 2x^2 - 13x + 9 = 0$
Therefore, it is **quadratic** (the cubes cancel).`),e("4.1 Q2 (i)",2,"The area of a rectangular plot is 528 m². Its length is one more than twice its breadth. Represent this as a quadratic equation.",`Let the breadth be x m. Then the length is $(2x + 1)$ m.
$x(2x + 1) = 528 \\Rightarrow 2x^2 + x - 528 = 0$
Therefore, the required equation is $2x^2 + x - 528 = 0$.`),e("4.1 Q2 (ii)",2,"The product of two consecutive positive integers is 306. Represent this as a quadratic equation.",`Let the integers be x and $x + 1$.
$x(x + 1) = 306 \\Rightarrow x^2 + x - 306 = 0$
Therefore, the required equation is $x^2 + x - 306 = 0$.`),e("4.1 Q2 (iii)",2,"Rohan's mother is 26 years older than him. The product of their ages 3 years from now will be 360. Represent this as a quadratic equation in Rohan's present age.",`Let Rohan's present age be x. Then his mother's age is $x + 26$.
In 3 years:
$(x + 3)(x + 29) = 360 \\Rightarrow x^2 + 32x - 273 = 0$
Therefore, the required equation is $x^2 + 32x - 273 = 0$.`),e("4.1 Q2 (iv)",2,"A train travels 480 km at a uniform speed. If the speed had been 8 km/h less, it would have taken 3 hours more. Represent this as a quadratic equation.",`Let the speed be x km/h.
$\\frac{480}{x - 8} - \\frac{480}x = 3$
$480\\cdot8 = 3x(x - 8)$
$x^2 - 8x - 1280 = 0$
Therefore, the required equation is $x^2 - 8x - 1280 = 0$.`),e("4.2 Q1 (i)",2,"Find the roots of $x^2 - 3x - 10 = 0$ by factorisation.",`Factorising by splitting the middle term:
$x^2 - 5x + 2x - 10 = (x - 5)(x + 2)$
Therefore, the roots are 5 and −2.`),e("4.2 Q1 (ii)",2,"Find the roots of $2x^2 + x - 6 = 0$ by factorisation.",`Factorising by splitting the middle term:
$2x^2 + 4x - 3x - 6 = 2x(x + 2) - 3(x + 2) = (2x - 3)(x + 2)$
Therefore, the roots are $\\frac32$ and −2.`),e("4.2 Q1 (iii)",2,"Find the roots of $\\sqrt2x^2 + 7x + 5\\sqrt2 = 0$ by factorisation.",`$ac = \\sqrt2\\cdot5\\sqrt2 = 10$; split 7x as 5x + 2x:
$\\sqrt2x^2 + 5x + 2x + 5\\sqrt2$
$= x(\\sqrt2x + 5) + \\sqrt2(\\sqrt2x + 5)$
$= (x + \\sqrt2)(\\sqrt2x + 5)$
Therefore, the roots are $-\\sqrt2$ and $-\\frac5{\\sqrt2}$.`),e("4.2 Q1 (iv)",2,"Find the roots of $2x^2 - x + \\frac18 = 0$.",`Multiply by 8:
$16x^2 - 8x + 1 = (4x - 1)^2 = 0$
Therefore, the roots are $\\frac14$ and $\\frac14$.`),e("4.2 Q1 (v)",2,"Find the roots of $100x^2 - 20x + 1 = 0$.",`$(10x - 1)^2 = 0$
Therefore, the roots are $\\frac1{10}$ and $\\frac1{10}$.`),e("4.2 Q2 (i)",3,"John and Jivanti together have 45 marbles. Both lost 5 marbles each, and the product of the numbers they now have is 124. How many marbles did they have to start with?",`From Example 1:
$x^2 - 45x + 324 = 0$ **(1)**
$(x - 36)(x - 9) = 0 \\Rightarrow x = 36 \\text{ or } 9$ **(1)**
Therefore, one had 36 marbles and the other 9. **(1)**`),e("4.2 Q2 (ii)",3,"A cottage industry produces toys. The cost of production of each toy (₹) was 55 minus the number of toys produced in a day. On a particular day the total cost was ₹750. Find the number of toys produced that day.",`Let the number of toys produced be x.
$x(55 - x) = 750 \\Rightarrow x^2 - 55x + 750 = 0$ **(1)**
$(x - 25)(x - 30) = 0$ **(1)**
Therefore, 25 toys or 30 toys were produced. **(1)**`),e("4.2 Q3",3,"Find two numbers whose sum is 27 and product is 182.",`Let one number be x. Then the other is $27 - x$.
$x(27 - x) = 182 \\Rightarrow x^2 - 27x + 182 = 0$ **(1)**
$(x - 13)(x - 14) = 0$ **(1)**
Therefore, the numbers are 13 and 14. **(1)**`),e("4.2 Q4",3,"Find two consecutive positive integers the sum of whose squares is 365.",`Let the integers be x and $x + 1$.
$x^2 + (x + 1)^2 = 365 \\Rightarrow x^2 + x - 182 = 0$ **(1)**
$(x + 14)(x - 13) = 0 \\Rightarrow x = 13$ (positive) **(1)**
Therefore, the integers are 13 and 14. **(1)**`),e("4.2 Q5",3,"The altitude of a right triangle is 7 cm less than its base. If the hypotenuse is 13 cm, find the other two sides.",`Let the base be x cm. Then the altitude is $(x - 7)$ cm.
Using Pythagoras theorem:
$x^2 + (x - 7)^2 = 169 \\Rightarrow x^2 - 7x - 60 = 0$ **(1½)**
$(x - 12)(x + 5) = 0 \\Rightarrow x = 12$ **(1)**
Therefore, the base is 12 cm and the altitude is 5 cm. **(½)**`),e("4.2 Q6",3,"A cottage industry produces articles each day. On one day the cost of production of each article (₹) was 3 more than twice the number of articles produced, and the total cost was ₹90. Find the number of articles and the cost of each.",`Let the number of articles be x. Then the cost of each is ₹$(2x + 3)$.
$x(2x + 3) = 90 \\Rightarrow 2x^2 + 3x - 90 = 0$ **(1)**
Factorising by splitting the middle term:
$2x^2 + 15x - 12x - 90 = (x - 6)(2x + 15) = 0 \\Rightarrow x = 6$ **(1½)**
Therefore, 6 articles were produced at ₹15 each. **(½)**`),e("4.3 Q1 (i)",2,"Find the nature of the roots of $2x^2 - 3x + 5 = 0$. If real, find them.",`$D = 9 - 40 = -31 < 0$
Therefore, there are **no real roots**.`),e("4.3 Q1 (ii)",2,"Find the nature of the roots of $3x^2 - 4\\sqrt3x + 4 = 0$. If real, find them.",`$D = 48 - 48 = 0$
So there are two equal real roots:
$x = \\frac{4\\sqrt3}6 = \\frac2{\\sqrt3}$
Therefore, the roots are $\\frac2{\\sqrt3}$ and $\\frac2{\\sqrt3}$.`),e("4.3 Q1 (iii)",2,"Find the nature of the roots of $2x^2 - 6x + 3 = 0$. If real, find them.",`$D = 36 - 24 = 12 > 0$
So there are two distinct real roots:
$x = \\frac{6 \\pm 2\\sqrt3}4 = \\frac{3 \\pm \\sqrt3}2$
Therefore, the roots are $\\frac{3 + \\sqrt3}2$ and $\\frac{3 - \\sqrt3}2$.`),e("4.3 Q2 (i)",2,"Find k so that $2x^2 + kx + 3 = 0$ has two equal roots.",`For two equal roots, $D = 0$:
$D = k^2 - 24 = 0 \\Rightarrow k = \\pm2\\sqrt6$
Therefore, $k = \\pm2\\sqrt6$.`),e("4.3 Q2 (ii)",2,"Find k so that $kx(x - 2) + 6 = 0$ has two equal roots.",`$kx^2 - 2kx + 6 = 0$, so $a = k$, $b = -2k$, $c = 6$.
For equal roots:
$D = b^2 - 4ac = 0$ **(1)**
$4k^2 - 24k = 4k(k - 6) = 0 \\Rightarrow k = 0 \\text{ or } k = 6$
Reject $k = 0$ (equation is no longer quadratic).
Therefore, $k = 6$. **(1)**`,{value:6}),e("4.3 Q3",3,"Is it possible to design a rectangular mango grove whose length is twice its breadth and whose area is 800 m²? If so, find its length and breadth.",`Let the breadth be x m. Then the length is 2x m.
$2x^2 = 800 \\Rightarrow x^2 - 400 = 0$
$D = 1600 > 0$, so it is possible. **(1½)**
$x = 20$
Therefore, the breadth is 20 m and the length is 40 m. **(1½)**`),e("4.3 Q4",3,"Is the following possible? The sum of the ages of two friends is 20 years. Four years ago, the product of their ages was 48.",`Let the ages be x and $20 - x$.
$(x - 4)(16 - x) = 48 \\Rightarrow x^2 - 20x + 112 = 0$ **(1½)**
$D = 400 - 448 = -48 < 0$
So there are no real roots. **(1)**
Therefore, the situation is **not possible**. **(½)**`),e("4.3 Q5",3,"Is it possible to design a rectangular park of perimeter 80 m and area 400 m²? If so, find its length and breadth.",`$l + b = 40$, $lb = 400$:
$x(40 - x) = 400 \\Rightarrow x^2 - 40x + 400 = 0$ **(1½)**
$D = 1600 - 1600 = 0$
So it is possible, with equal roots $x = 20$. **(1)**
Therefore, length = breadth = 20 m (a square park). **(½)**`),r("Which of the following equations has 2 as a root?",["$x^2 - 4x + 5 = 0$","$x^2 + 3x - 12 = 0$","$2x^2 - 7x + 6 = 0$","$3x^2 - 6x - 2 = 0$"],"$2x^2 - 7x + 6 = 0$",`Put $x = 2$ in each; a root makes it 0.
$2(4) - 7(2) + 6 = 8 - 14 + 6 = 0$ ✓
The others give $1$, $-2$ and $-2$.
Therefore, the answer is **(c)** $2x^2 - 7x + 6 = 0$.`,"Exemplar-style"),r("If $\\frac12$ is a root of $x^2 + kx - \\frac54 = 0$, then k is",["2","−2","$\\frac14$","$\\frac12$"],"2",`A root satisfies the equation. Put $x = \\frac12$:
$\\frac14 + \\frac k2 - \\frac54 = 0 \\Rightarrow \\frac k2 = 1 \\Rightarrow k = 2$
Therefore, the answer is **(a)** 2.`,"Exemplar-style"),r("Which equation has the sum of its roots equal to 3?",["$2x^2 - 3x + 6 = 0$","$-x^2 + 3x + 3 = 0$","$\\sqrt2x^2 - \\frac3{\\sqrt2}x + 1 = 0$","$3x^2 - 3x + 3 = 0$"],"$-x^2 + 3x + 3 = 0$",`For (b), $D = 9 + 12 = 21 > 0$, so it has two real roots, and their sum is:
$-\\frac ba = -\\frac{3}{-1} = 3$ ✓
The other three have $D < 0$ (−39, $\\frac92 - 4\\sqrt2 < 0$, −27), so they have no real roots at all; even the value of $-\\frac ba$ for them is $\\frac32$, $\\frac32$ and 1, not 3.
Therefore, the answer is **(b)** $-x^2 + 3x + 3 = 0$.`,"Exemplar-style"),r("The quadratic equation $2x^2 - \\sqrt5x + 1 = 0$ has",["two distinct real roots","two equal real roots","no real roots","more than two real roots"],"no real roots",`$D = b^2 - 4ac = (\\sqrt5)^2 - 4(2)(1) = 5 - 8 = -3 < 0$
So there are **no real roots**.
Therefore, the answer is **(c)** no real roots.`,"Exemplar-style"),r("Which equation has two distinct real roots?",["$2x^2 - 3\\sqrt2x + \\frac94 = 0$","$x^2 + x - 5 = 0$","$x^2 + 3x + 2\\sqrt2 = 0$","$5x^2 - 3x + 1 = 0$"],"$x^2 + x - 5 = 0$",`For (b):
$D = 1 + 20 = 21 > 0$
(a) has D = 0; (c) $9 - 8\\sqrt2 < 0$; (d) negative.
Therefore, the answer is **(b)** $x^2 + x - 5 = 0$.`,"Exemplar-style"),o(2,"Does $(x - 1)^2 + 2(x + 1) = 0$ have a real root? Justify.",`$x^2 - 2x + 1 + 2x + 2 = x^2 + 3 = 0$
$D = -12 < 0$
Therefore, there is no real root.`),o(2,"Is 0.2 a root of $x^2 - 0.4 = 0$? Justify.",`Put $x = 0.2$:
$0.04 - 0.4 = -0.36 \\ne 0$
Therefore, 0.2 is not a root (the roots are $\\pm\\sqrt{0.4}$).`),o(3,"Find the roots of $4x^2 + 4\\sqrt3x + 3 = 0$ by the quadratic formula.",`$D = 48 - 48 = 0$ **(1)**
Using the quadratic formula:
$x = \\frac{-4\\sqrt3}{8} = -\\frac{\\sqrt3}2$ **(2)**
Therefore, the root is $-\\frac{\\sqrt3}2$ (repeated).`),o(3,"A natural number, when increased by 12, equals 160 times its reciprocal. Find the number.",`Let the number be x.
$x + 12 = \\frac{160}x \\Rightarrow x^2 + 12x - 160 = 0$ **(1)**
$(x + 20)(x - 8) = 0$ **(1)**
Therefore, the natural number is 8. **(1)**`,{value:8}),r("The roots of $x^2 + x - 12 = 0$ are",["3, −4","−3, 4","3, 4","−3, −4"],"3, −4",`Find two numbers with product −12 and sum +1: 4 and −3.
$x^2 + x - 12 = (x + 4)(x - 3) = 0$
So $x = 3$ or $x = -4$.
Therefore, the answer is **(a)** 3, −4.`),r("The value of k for which $kx^2 - 6x + 1 = 0$ has equal roots is",["6","9","−9","3"],"9",`Equal roots need $D = 0$:
$(-6)^2 - 4(k)(1) = 36 - 4k = 0 \\Rightarrow k = 9$
Therefore, the answer is **(b)** 9.`),r("The discriminant of $3\\sqrt3x^2 + 10x + \\sqrt3 = 0$ is",["64","82","−64","8"],"64",`$D = b^2 - 4ac$ with $a = 3\\sqrt3$, $b = 10$, $c = \\sqrt3$:
$D = 100 - 4(3\\sqrt3)(\\sqrt3) = 100 - 4\\times9 = 100 - 36 = 64$
Therefore, the answer is **(a)** 64.`),r("If the roots of $ax^2 + bx + c = 0$ are equal, then c equals",["$\\frac{b}{2a}$","$-\\frac b{2a}$","$\\frac{b^2}{4a}$","$-\\frac{b^2}{4a}$"],"$\\frac{b^2}{4a}$",`Equal roots:
$D = b^2 - 4ac = 0 \\Rightarrow b^2 = 4ac \\Rightarrow c = \\frac{b^2}{4a}$
Therefore, the answer is **(c)** $\\frac{b^2}{4a}$.`),r("The equation $(x + 1)^2 - x^2 = 0$ has",["four real roots","two real roots","no real roots","one real root"],"one real root",`It simplifies to:
$2x + 1 = 0$
This is linear: one root, $-\\frac12$.
Therefore, the answer is **(d)** one real root.`),r("The positive root of $\\sqrt{3x^2 + 6} = 9$ is",["5","−5","25","3"],"5",`Square both sides:
$3x^2 + 6 = 81 \\Rightarrow 3x^2 = 75 \\Rightarrow x^2 = 25 \\Rightarrow x = \\pm5$
The positive root is **5**.
Therefore, the answer is **(a)** 5.`),i("The equation $x^2 + 3x + 1 = (x - 2)^2$ is a quadratic equation.","An equation of the form $ax^2 + bx + c = 0$, $a \\ne 0$, is a quadratic equation.",3,`• **Assertion:** it simplifies to $7x - 3 = 0$, which is linear, so A is **false**.
• **Reason:** R is a **true** definition.
Therefore, the answer is **(d)** A is false but R is true.`),i("The equation $9x^2 + 3kx + 4 = 0$ has equal roots for $k = \\pm4$.","For equal roots, the discriminant $b^2 - 4ac = 0$.",0,`• **Assertion:** $9k^2 - 144 = 0 \\Rightarrow k = \\pm4$. A is **true**.
• **Reason:** R is **true**, and it is exactly the condition used, so R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),i("The roots of $x^2 + 2x + 5 = 0$ are real.","If $b^2 - 4ac < 0$, the roots are not real.",3,`$D = b^2 - 4ac = 2^2 - 4(1)(5) = 4 - 20 = -16 < 0$
• **R is true:** a negative discriminant means no real roots.
• **A is false:** by R, the roots are not real.
Therefore, the answer is **(d)** A is false but R is true.`),t(2,"Find the values of k for which $3x^2 + kx + 3 = 0$ has real and equal roots.",`For real and equal roots, $D = 0$:
$D = k^2 - 36 = 0$ **(1)**
$k = \\pm6$ **(1)**
Therefore, $k = \\pm6$.`),t(2,"Find the values of k for which $kx^2 + 4x + 1 = 0$ has real roots.",`Real roots:
$D \\ge 0 \\Rightarrow 16 - 4k \\ge 0$ **(1)**
Therefore, $k \\le 4$, $k \\ne 0$. **(1)**`),t(2,"Solve for x: $x^2 - (\\sqrt3 + 1)x + \\sqrt3 = 0$.",`Factorising by splitting the middle term:
$x^2 - \\sqrt3x - x + \\sqrt3 = x(x - \\sqrt3) - 1(x - \\sqrt3) = (x - 1)(x - \\sqrt3)$ **(1)**
Therefore, the roots are 1 and $\\sqrt3$. **(1)**`),t(3,"Solve for x: $\\frac1{x + 4} - \\frac1{x - 7} = \\frac{11}{30}$, $x \\ne -4, 7$.",`Taking the LCM on the left:
$\\frac{(x - 7) - (x + 4)}{(x + 4)(x - 7)} = \\frac{11}{30} \\Rightarrow \\frac{-11}{x^2 - 3x - 28} = \\frac{11}{30}$ **(1)**
$x^2 - 3x - 28 = -30 \\Rightarrow x^2 - 3x + 2 = 0$ **(1)**
$(x - 1)(x - 2) = 0$
Therefore, $x = 1, 2$. **(1)**`),t(3,"Find two consecutive odd positive integers, the sum of whose squares is 290.",`Let the integers be x and $x + 2$.
$x^2 + (x + 2)^2 = 290 \\Rightarrow x^2 + 2x - 143 = 0$ **(1)**
$(x + 13)(x - 11) = 0$ **(1)**
Therefore, the integers are 11 and 13. **(1)**`),t(3,"A motor boat whose speed in still water is 18 km/h takes 1 hour more to go 24 km upstream than to return downstream to the same spot. Find the speed of the stream.",`Let the speed of the stream be $x$ km/h ($0 < x < 18$).
• Upstream speed $= (18 - x)$ km/h
• Downstream speed $= (18 + x)$ km/h
According to the question:
$\\frac{24}{18 - x} - \\frac{24}{18 + x} = 1$ **(1)**
$24(2x) = 324 - x^2 \\Rightarrow x^2 + 48x - 324 = 0$ **(1)**
$(x + 54)(x - 6) = 0 \\Rightarrow x = 6$ (reject $-54$ since speed cannot be negative).
Therefore, the speed of the stream $= 6$ km/h. **(1)**`,{value:6}),t(5,"A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the speed of the train.",`Let the uniform speed of the train be x km/h.
According to the given condition:
$\\frac{360}x - \\frac{360}{x + 5} = 1$ **(1)**
$360(x + 5) - 360x = x(x + 5) \\Rightarrow 1800 = x^2 + 5x$ **(1)**
$x^2 + 5x - 1800 = 0$ **(1)**
Factorising by splitting the middle term:
$(x + 45)(x - 40) = 0$ **(1)**
Speed cannot be negative.
Therefore, the speed of the train is **40 km/h**. **(1)**`,{value:40}),t(5,"Two water taps together can fill a tank in $9\\frac38$ hours. The tap of larger diameter takes 10 hours less than the smaller one to fill the tank separately. Find the time each tap takes to fill the tank alone.",`Let the smaller tap take x h. Then the larger takes $x - 10$ h.
$\\frac1x + \\frac1{x - 10} = \\frac8{75}$ **(1)**
$75(2x - 10) = 8x(x - 10) \\Rightarrow 8x^2 - 230x + 750 = 0 \\Rightarrow 4x^2 - 115x + 375 = 0$ **(1½)**
Using the quadratic formula:
$x = \\frac{115 \\pm \\sqrt{13225 - 6000}}8 = \\frac{115 \\pm 85}8$
So x = 25 or 3.75. **(1½)**
$x = 3.75$ gives a negative time for the larger tap, so $x = 25$.
Therefore, the smaller tap takes 25 h and the larger 15 h. **(1)**`),t(5,"Sum of the areas of two squares is 468 m². If the difference of their perimeters is 24 m, find the sides of the two squares.",`Let the sides of the two squares be $x$ m and $y$ m ($x > y > 0$). Then:
$x^2 + y^2 = 468$
$4x - 4y = 24 \\Rightarrow x = y + 6$ **(1)**
Substituting $x = y + 6$:
$(y + 6)^2 + y^2 = 468 \\Rightarrow 2y^2 + 12y - 432 = 0 \\Rightarrow y^2 + 6y - 216 = 0$ **(2)**
$(y + 18)(y - 12) = 0 \\Rightarrow y = 12$ (reject $-18$ since side length cannot be negative). **(1)**
Therefore, the sides of the squares are **18 m** and **12 m**. **(1)**`),n(`Raj and Ajay are very close friends. Both families decide to go to Ranikhet by their own cars. Raj's car travels 5 km/h faster than Ajay's car. Raj took 4 hours less than Ajay to cover the 400 km.
(i) Write the quadratic equation in Ajay's speed x. (1)
(ii) Find the speeds of both cars. (2)
(iii) How long did Ajay take? (1)`,`**(i)**
$\\frac{400}x - \\frac{400}{x + 5} = 4 \\Rightarrow x^2 + 5x - 500 = 0$
**(ii)**
$(x + 25)(x - 20) = 0 \\Rightarrow x = 20$
Therefore, Ajay's speed is 20 km/h and Raj's is 25 km/h.
**(iii)**
$400/20 = 20$
Therefore, Ajay took 20 hours.`),n(`A rectangular floor area can be completely tiled with 200 square tiles. If the side of each tile is increased by 1 unit, it would take 128 tiles to cover the floor.
(i) Form the equation in the side x of a tile. (1)
(ii) Find the side of a tile. (2)
(iii) Find the area of the floor. (1)`,`**(i)**
$200x^2 = 128(x + 1)^2$
**(ii)**
Divide by 8:
$25x^2 = 16(x + 1)^2 \\Rightarrow 5x = 4(x + 1) \\Rightarrow x = 4$
Therefore, the side of a tile is 4 units (taking positive roots).
**(iii)**
$\\text{Area} = 200\\times16 = 3200$
Therefore, the area of the floor is 3200 sq units.`),t(3,"The sum of the reciprocals of Rehman's ages (in years) 3 years ago and 5 years from now is $\\frac13$. Find his present age.",`Let Rehman's present age be x years. Then:
$\\frac1{x - 3} + \\frac1{x + 5} = \\frac13$ **(½)**
$\\frac{(x + 5) + (x - 3)}{(x - 3)(x + 5)} = \\frac13 \\Rightarrow 3(2x + 2) = x^2 + 2x - 15$ **(1)**
$x^2 - 4x - 21 = 0 \\Rightarrow (x - 7)(x + 3) = 0$
So $x = 7$ or $x = -3$. **(1)**
An age cannot be negative.
Therefore, Rehman is **7 years** old. (Check: $\\frac14 + \\frac1{12} = \\frac13$.) **(½)**`,{value:7}),r("The quadratic equation whose roots are $7$ and $\\frac17$ is",["$7x^2 - 50x + 7 = 0$","$7x^2 - 50x + 1 = 0$","$7x^2 + 50x - 7 = 0$","$7x^2 + 50x - 1 = 0$"],"$7x^2 - 50x + 7 = 0$",`• Sum of roots $= 7 + \\frac17 = \\frac{50}7$
• Product of roots $= 7\\cdot\\frac17 = 1$
Equation:
$x^2 - \\frac{50}7 x + 1 = 0 \\Rightarrow 7x^2 - 50x + 7 = 0$
Therefore, the answer is **(a)** $7x^2 - 50x + 7 = 0$.`,"CBSE 2025 (also 2023)"),r("The quadratic equation whose sum and product of roots are a and $\\frac1a$, respectively is",["$ax^2 - ax + 1 = 0$","$ax^2 - a^2x + 1 = 0$","$ax^2 + ax + 1 = 0$","$ax^2 + a^2x - 1 = 0$"],"$ax^2 - a^2x + 1 = 0$",`Equation with sum $S = a$ and product $P = \\frac1a$:
$x^2 - ax + \\frac1a = 0$
Multiplying through by a:
$ax^2 - a^2x + 1 = 0$
Therefore, the answer is **(b)** $ax^2 - a^2x + 1 = 0$.`,"CBSE 2025"),r("If $\\frac x{12} - \\frac3x = 0$, then the values of x are",["$\\pm 6$","$\\pm 4$","$\\pm 12$","$\\pm 3$"],"$\\pm 6$",`Multiplying by $12x$ ($x \\ne 0$):
$x^2 - 36 = 0 \\Rightarrow x^2 = 36 \\Rightarrow x = \\pm 6$
Therefore, the answer is **(a)** $\\pm 6$.`,"CBSE 2025"),r("The ratio of the sum and product of the roots of the quadratic equation $5x^2 - 6x + 21 = 0$ is",["5 : 21","2 : 7","21 : 5","7 : 2"],"2 : 7",`Comparing with $ax^2 + bx + c = 0$: $a = 5$, $b = -6$, $c = 21$.
• Sum of roots $= -\\frac ba = \\frac65$
• Product of roots $= \\frac ca = \\frac{21}5$
$\\text{Ratio} = \\frac65 : \\frac{21}5 = 6 : 21 = 2 : 7$
Therefore, the answer is **(b)** 2 : 7.`,"CBSE 2024 (also 2023)"),{...t(3,"Find the value of p for which one root of the quadratic equation $px^2 - 14x + 8 = 0$ is 6 times the other.",`Let the roots be $\\alpha$ and $6\\alpha$ ($p \\ne 0$). **(½)**
Sum of roots:
$\\alpha + 6\\alpha = \\frac{14}p \\Rightarrow 7\\alpha = \\frac{14}p \\Rightarrow \\alpha = \\frac2p$ **(1)**
Product of roots:
$\\alpha(6\\alpha) = \\frac8p \\Rightarrow 6\\left(\\frac2p\\right)^2 = \\frac8p \\Rightarrow \\frac{24}{p^2} = \\frac8p$ **(1)**
Since $p \\ne 0$, $p = 3$.
Therefore, the value of p is 3. **(½)**`,{value:3}),src:"CBSE 2023"},r("The value of p for which roots of the quadratic equation $x^2 - px + 6 = 0$ are rational, is",["1","−5","25","$\\sqrt5$"],"−5",`For rational roots with integer coefficients, discriminant $D = p^2 - 24$ must be a perfect square.
Trying $p = -5$:
$D = (-5)^2 - 24 = 25 - 24 = 1 = 1^2$ (a perfect square)
whereas $p = 1, 25, \\sqrt5$ give $-23, 601, -19$.
Therefore, the answer is **(b)** −5.`,"CBSE 2026"),r("The discriminant of the quadratic equation $bx^2 + ax + c = 0$, $b \\ne 0$, is given by",["$b^2 - 4ac$","$\\sqrt{b^2 - 4ac}$","$\\sqrt{a^2 - 4bc}$","$a^2 - 4bc$"],"$a^2 - 4bc$",`Comparing $bx^2 + ax + c = 0$ with standard form $Ax^2 + Bx + C = 0$: $A = b$, $B = a$, $C = c$.
$D = B^2 - 4AC = a^2 - 4bc$
Therefore, the answer is **(d)** $a^2 - 4bc$.`,"CBSE 2025"),r("If the discriminant of the quadratic equation $3x^2 - 2x + c = 0$ is 16, then the value of c is",["1","0","−1","2"],"−1",`$D = b^2 - 4ac = (-2)^2 - 4(3)(c) = 4 - 12c$
Given that $D = 16$:
$4 - 12c = 16 \\Rightarrow -12c = 12 \\Rightarrow c = -1$
Therefore, the answer is **(c)** −1.`,"CBSE 2024"),{...t(2,"Verify that roots of the quadratic equation $(p - q)x^2 + (q - r)x + (r - p) = 0$ are equal when $q + r = 2p$.",`**Given:** $q + r = 2p$.
**To prove:** the roots of $(p - q)x^2 + (q - r)x + (r - p) = 0$ are equal.
**Proof:**
Here $a = p - q$, $b = q - r$, $c = r - p$ ($p \\ne q$).
$D = (q - r)^2 - 4(p - q)(r - p)$ **(1)**
Since $q + r = 2p$, we have $p - q = r - p = \\frac{r - q}2$. So:
$D = (q - r)^2 - 4\\left(\\frac{r - q}2\\right)^2 = (q - r)^2 - (q - r)^2 = 0$
Hence the roots are equal. **(1)**`),src:"CBSE 2026"},{...t(5,"Find the value of k for which the quadratic equation $(k + 1)x^2 - 6(k + 1)x + 3(k + 9) = 0$, $k \\ne -1$, has real and equal roots.",`Here $a = k + 1$, $b = -6(k + 1)$, $c = 3(k + 9)$. **(1)**
For real and equal roots, $D = b^2 - 4ac = 0$:
$[-6(k + 1)]^2 - 4(k + 1)\\cdot3(k + 9) = 0$ **(1)**
$36(k + 1)^2 - 12(k + 1)(k + 9) = 0 \\Rightarrow 12(k + 1)[3(k + 1) - (k + 9)] = 0$ **(1)**
$12(k + 1)(2k - 6) = 0 \\Rightarrow k = -1 \\text{ or } k = 3$ **(1)**
Since $k \\ne -1$ (else the $x^2$ term vanishes), therefore **$k = 3$**. **(1)**`,{value:3}),src:"CBSE 2024"},{...t(5,"A two-digit number is such that the product of its digits is 12. When 36 is added to this number, the digits interchange their places. Find the number.",`Let the tens digit be x and the units digit be y. Then the number is $10x + y$, and:
$xy = 12 \\Rightarrow y = \\frac{12}x$ **(1)**
By the condition:
$(10x + y) + 36 = 10y + x \\Rightarrow 9x - 9y + 36 = 0 \\Rightarrow y - x = 4$ **(1)**
Substitute $y = \\frac{12}x$:
$\\frac{12}x - x = 4 \\Rightarrow x^2 + 4x - 12 = 0$ **(1)**
$(x + 6)(x - 2) = 0 \\Rightarrow x = 2$ (reject $-6$ as a digit cannot be negative). **(1)**
Then:
$y = \\frac{12}2 = 6$
Therefore, the number is **26**. **(1)**`,{value:26}),src:"CBSE 2025 (also 2024)"},{...t(5,"The numerator of a fraction is 3 less than its denominator. If 2 is added to both numerator and denominator, then the sum of the new fraction and the original fraction is $\\frac{29}{20}$. Find the original fraction.",`Let the denominator be x ($x \\ne 0, -2$). Then numerator $= x - 3$ and original fraction $= \\frac{x - 3}x$. **(1)**
New fraction $= \\frac{x - 1}{x + 2}$. Given:
$\\frac{x - 3}x + \\frac{x - 1}{x + 2} = \\frac{29}{20}$ **(1)**
$\\frac{(x - 3)(x + 2) + x(x - 1)}{x(x + 2)} = \\frac{29}{20} \\Rightarrow \\frac{2x^2 - 2x - 6}{x^2 + 2x} = \\frac{29}{20}$ **(1)**
$40x^2 - 40x - 120 = 29x^2 + 58x$
$11x^2 - 98x - 120 = 0$
$(11x + 12)(x - 10) = 0$ **(1)**
Reject $-\\frac{12}{11}$ (denominator must be a positive integer), so $x = 10$.
Therefore, the original fraction $= \\frac7{10}$. **(1)**`),src:"CBSE 2025 (also 2024)"},{...t(5,"By selling an article for ₹48, a trader loses as much percent as half of the cost price of the article. Calculate the cost price and loss amount of the article.",`Let the cost price be ₹$x$ ($x > 0$). Then loss percent $= \\frac x2\\%$. **(1)**
Using SP = CP − Loss:
$48 = x - x\\cdot\\frac{x/2}{100} = x - \\frac{x^2}{200}$ **(1)**
$x^2 - 200x + 9600 = 0$ **(1)**
$(x - 80)(x - 120) = 0 \\Rightarrow x = 80 \\text{ or } x = 120$ (both positive and valid) **(1)**
Therefore:
• If CP = ₹80, loss $= 80 - 48 =$ ₹32
• If CP = ₹120, loss $= 120 - 48 =$ ₹72 **(1)**`),src:"CBSE 2026 (also 2024)"},{...t(5,"A person on tour has ₹5,400 for his expenses. If he extends his tour by 5 days, he has to cut down his daily expenses by ₹180. Find the original duration of the tour and daily expense.",`Let the original duration be x days ($x > 0$). Original daily expense = ₹$\\frac{5400}x$. **(1)**
If extended by 5 days, daily expense = ₹$\\frac{5400}{x + 5}$, so:
$\\frac{5400}x - \\frac{5400}{x + 5} = 180$ **(1)**
Divide by 180:
$\\frac{30}x - \\frac{30}{x + 5} = 1 \\Rightarrow x^2 + 5x - 150 = 0$ **(1)**
$(x + 15)(x - 10) = 0 \\Rightarrow x = 10$ (reject $-15$ as duration cannot be negative). **(1)**
Therefore, the original duration $= 10$ days; original daily expense $= \\frac{5400}{10} =$ ₹540. **(1)**`),src:"CBSE 2026"},{...t(5,"Venkat can row a boat in still water at the speed of 12 km/h. He ferries tourists 15 km upstream and 18 km downstream in 3 hours. Find the speed of the stream.",`Let the speed of the stream be x km/h ($0 < x < 12$).
• Upstream speed $= (12 - x)$ km/h
• Downstream speed $= (12 + x)$ km/h **(1)**
Total time:
$\\frac{15}{12 - x} + \\frac{18}{12 + x} = 3$ **(1)**
Divide by 3:
$\\frac5{12 - x} + \\frac6{12 + x} = 1 \\Rightarrow 5(12 + x) + 6(12 - x) = 144 - x^2$ **(1)**
$x^2 - x - 12 = 0 \\Rightarrow (x - 4)(x + 3) = 0 \\Rightarrow x = 4$ (reject $-3$ since speed cannot be negative). **(1)**
Therefore, the speed of the stream $= 4$ km/h. **(1)**`,{value:4}),src:"CBSE 2026 (also 2023)"},{...t(5,"In a flight of 2800 km, an aircraft was slowed down due to bad weather. Its average speed is reduced by 100 km/h and by doing so, the time of flight is increased by 30 minutes. Find the original duration of the flight.",`Let the original speed be x km/h ($x > 100$).
• Reduced speed $= (x - 100)$ km/h
• Time increase $= 30\\text{ min} = \\frac12$ h **(1)**
According to the question:
$\\frac{2800}{x - 100} - \\frac{2800}x = \\frac12$ **(1)**
$\\frac{2800\\times100}{x(x - 100)} = \\frac12 \\Rightarrow x^2 - 100x - 560000 = 0$ **(1)**
$(x - 800)(x + 700) = 0 \\Rightarrow x = 800$ (reject $-700$ since speed cannot be negative). **(1)**
$\\text{Original duration} = \\frac{2800}{800} = 3.5$ hours
Therefore, the original duration of the flight is 3.5 hours (3 hours 30 minutes). **(1)**`),src:"CBSE 2024"},{...t(5,"The perimeter of a right triangle is 60 cm and its hypotenuse is 25 cm. Find the lengths of the other two sides of the triangle.",`Let one leg be x cm.
Sum of the two legs $= 60 - 25 = 35$ cm, so the other leg is $(35 - x)$ cm. **(1)**
By Pythagoras theorem:
$x^2 + (35 - x)^2 = 25^2$ **(1)**
$2x^2 - 70x + 1225 = 625 \\Rightarrow x^2 - 35x + 300 = 0$ **(1)**
$(x - 15)(x - 20) = 0 \\Rightarrow x = 15 \\text{ or } x = 20$ **(1)**
Therefore, the lengths of the other two sides are **15 cm** and **20 cm**. **(1)**`),src:"CBSE 2025"},{...t(3,"Three consecutive integers are such that the sum of the square of the second and the product of the other two is 161. Find the three integers.",`Let the three consecutive integers be $x - 1$, x, $x + 1$. Then:
$x^2 + (x - 1)(x + 1) = 161$ **(1)**
$2x^2 - 1 = 161 \\Rightarrow 2x^2 = 162 \\Rightarrow x^2 = 81 \\Rightarrow x = \\pm9$ **(1)**
Since negative integers are valid:
Therefore, the three integers are **8, 9, 10** or **−10, −9, −8**. **(1)**`),src:"CBSE 2024"},{...t(5,"The age of a man is twice the square of the age of his son. Eight years hence, the age of the man will be 4 years more than three times the age of his son. Find their present ages.",`Let the son’s present age be x years ($x > 0$). Then the man’s present age is $2x^2$ years. **(1)**
After 8 years:
$2x^2 + 8 = 3(x + 8) + 4$ **(1)**
$2x^2 + 8 = 3x + 28 \\Rightarrow 2x^2 - 3x - 20 = 0$ **(1)**
$(2x + 5)(x - 4) = 0 \\Rightarrow x = 4$ (reject $-\\frac52$ since age cannot be negative). **(1)**
Therefore, the son’s present age $= 4$ years; the man’s present age $= 2(4)^2 = 32$ years. **(1)**`),src:"CBSE 2024"},n(`A garden designer is planning a rectangular lawn (12 m by 10 m) surrounded on all sides by a walkway of uniform width x m. The total area of the lawn and the walkway is 360 m².
(i) Formulate the quadratic equation representing the total area in terms of x. (1)
(ii) (a) Solve the quadratic equation to find the width of the walkway. (2)
OR (b) If paving the walkway at ₹50 per m² costs ₹12,000, calculate the area of the walkway. (2)
(iii) Find the perimeter of the lawn. (1)`,`**(i)**
Total length $= (12 + 2x)$ m, breadth $= (10 + 2x)$ m.
$(12 + 2x)(10 + 2x) = 360 \\Rightarrow 4x^2 + 44x + 120 = 360 \\Rightarrow x^2 + 11x - 60 = 0$ **(1)**
**(ii) (a)**
$(x + 15)(x - 4) = 0 \\Rightarrow x = 4$ (reject $-15$ as width cannot be negative).
Therefore, width $= 4$ m. **(2)**
**OR**
**(ii) (b)**
$\\text{Area of walkway} = \\frac{12000}{50} = 240\\text{ m}^2$ **(2)**
**(iii)**
$\\text{Perimeter of the lawn} = 2(12 + 10) = 44\\text{ m}$ **(1)**`,"CBSE 2025")],revision:['Standard form $ax^2 + bx + c = 0$, $a \\ne 0$; simplify before deciding "quadratic or not".',"Splitting: two numbers with sum b and product ac.","Formula: $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.","$D = b^2 - 4ac$: >0 distinct, =0 equal $(-b/2a)$, <0 none.","Equal roots: D = 0 (reject k making a = 0). Real roots: D ≥ 0.",'"Is it possible?" → form the equation, check D.',"Word problems: reject negative or meaningless roots."],mistakes:["Calling an equation quadratic without simplifying (the $x^2$ terms may cancel).","Sign errors in $b^2 - 4ac$ when b or c is negative.","Keeping a negative speed or length as an answer.","Forgetting $k \\ne 0$ when k is the coefficient of $x^2$."]};export{$ as default};
