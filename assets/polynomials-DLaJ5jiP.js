import{e as $,b as a,a as t,m as e,x as n,c as r,d as o}from"./q-D2xeCbrJ.js";const s={overview:"A polynomial is an expression like $3x^2 - 5x + 2$. Its zeros are the values of x that make it equal to 0, and on a graph they are exactly the points where the curve meets the x-axis. For a quadratic $ax^2 + bx + c$, the two zeros are tied to the coefficients by two simple rules: their sum is $-\\frac ba$ and their product is $\\frac ca$. This chapter is about reading zeros from graphs, finding zeros, checking the rules, and building a polynomial from its zeros.",weightage:'Unit II "Algebra" (20 marks shared with linear equations, quadratics and AP). Polynomials usually gives one MCQ, one 2-mark and one 3-mark question.',mustKnow:["Board scope 2026-27: zeros of a polynomial (graphically and algebraically) and the zero–coefficient relationship for QUADRATIC polynomials only.","Degree; linear, quadratic and cubic polynomials in general form.","Value of a polynomial at a point; zero of a polynomial: $p(k) = 0$.","Geometrical meaning: the zeros are the x-coordinates of the points where the graph of $y = p(x)$ meets the x-axis.","A polynomial of degree n has at most n zeros; a quadratic has 0, 1 or 2 real zeros; its graph is a parabola (opening up if $a > 0$, down if $a < 0$).","For $ax^2 + bx + c$ with zeros α, β: $\\alpha + \\beta = -\\dfrac ba$, $\\alpha\\beta = \\dfrac ca$.","Finding zeros by splitting the middle term, and verifying the relations.","Forming a quadratic from the sum S and product P of its zeros: $k(x^2 - Sx + P)$.","Expressions in α, β (like $\\alpha^2 + \\beta^2$, $\\frac1\\alpha + \\frac1\\beta$) written using only the sum and product."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** examined are zeros of a polynomial (read from a graph and found algebraically) and the relationship between the zeros and coefficients of a **quadratic** polynomial. The division algorithm for polynomials and the zero–coefficient relations for cubic polynomials are not in the syllabus, so they are left out. Graphs of cubics appear only for counting zeros."},{k:"h",t:"1. Polynomials and their degree"},{k:"def",term:"Polynomial in x",t:"An expression of the form $a_nx^n + a_{n-1}x^{n-1} + \\dots + a_1x + a_0$, where the powers of x are whole numbers and the coefficients are real numbers. $\\sqrt x + 1$ and $\\frac1x + 2$ are NOT polynomials."},{k:"def",term:"Degree",t:"The highest power of the variable with a non-zero coefficient. $4x + 2$ has degree 1; $2y^2 - 3y + 4$ degree 2; $5x^3 - 4x^2 + x - \\sqrt2$ degree 3; a non-zero constant has degree 0."},{k:"table",head:["Name","Degree","General form","Example"],rows:[["Linear","1","$ax + b$, $a \\ne 0$","$2x - 3$"],["Quadratic","2","$ax^2 + bx + c$, $a \\ne 0$","$x^2 - 3x + 2$"],["Cubic","3","$ax^3 + bx^2 + cx + d$, $a \\ne 0$","$2x^3 - 5x^2 + 2$"]]},{k:"def",term:"Value of a polynomial",t:"If $p(x)$ is a polynomial and k a real number, $p(k)$ is the number obtained by putting $x = k$. For $p(x) = x^2 - 3x - 4$: $p(2) = 4 - 6 - 4 = -6$."},{k:"def",term:"Zero of a polynomial",t:"A real number k is a zero of $p(x)$ if $p(k) = 0$. For $p(x) = x^2 - 3x - 4$: $p(-1) = 0$ and $p(4) = 0$, so −1 and 4 are its zeros."},{k:"p",t:"The zero of the linear polynomial $ax + b$ is $-\\frac ba$, i.e. $-\\frac{\\text{constant term}}{\\text{coefficient of } x}$."},{k:"h",t:"2. Geometrical meaning of the zeros"},{k:"p",t:"**Linear:** the graph of $y = ax + b$ is a straight line. It crosses the x-axis at exactly one point, $\\left(-\\frac ba, 0\\right)$, so a linear polynomial has exactly one zero."},{k:"p",t:"**Quadratic:** the graph of $y = ax^2 + bx + c$ is a parabola, opening upwards if $a > 0$ and downwards if $a < 0$. Three cases can happen:"},{k:"fig",fig:"parabola-cases",caption:"A parabola can cut the x-axis at two points (two distinct zeros), touch it at one point (two equal zeros, counted once as one point), or miss it completely (no real zeros)."},{k:"table",head:["Case","Graph meets x-axis at","Number of zeros"],rows:[["(i)","two distinct points","2"],["(ii)","exactly one point (it just touches the axis)","1 (two coincident zeros)"],["(iii)","no point (completely above or below the axis)","0"]]},{k:"p",t:"**Cubic:** the graph of a cubic meets the x-axis at least once and at most three times, so a cubic has 1, 2 or 3 zeros. **In general, a polynomial of degree n has at most n zeros**, and the number of zeros is the number of points where its graph meets the x-axis."},{k:"tip",t:"Counting zeros from a graph: count the points where the curve meets (cuts or touches) the x-axis. Points on the y-axis or turning points above the axis do not count."},{k:"p",t:"The vertex (turning point) of $y = ax^2 + bx + c$ is at $x = -\\frac b{2a}$. The axis of symmetry is the vertical line through it. Example: $y = x^2 - 3x - 4$ has vertex at $x = 1.5$; its zeros −1 and 4 are symmetric about it."},{k:"h",t:"3. Relationship between zeros and coefficients"},{k:"p",t:"If α and β are the zeros of $p(x) = ax^2 + bx + c$, then $x - \\alpha$ and $x - \\beta$ are factors, so $ax^2 + bx + c = a(x - \\alpha)(x - \\beta) = ax^2 - a(\\alpha + \\beta)x + a\\alpha\\beta$. Comparing coefficients: $b = -a(\\alpha + \\beta)$ and $c = a\\alpha\\beta$."},{k:"formulas",title:"Quadratic $ax^2 + bx + c$ with zeros α, β",rows:[["\\alpha + \\beta = -\\dfrac{b}{a} = \\dfrac{-(\\text{coefficient of } x)}{\\text{coefficient of } x^2}","sum of zeros"],["\\alpha\\beta = \\dfrac{c}{a} = \\dfrac{\\text{constant term}}{\\text{coefficient of } x^2}","product of zeros"],["p(x) = k\\left[x^2 - (\\alpha+\\beta)x + \\alpha\\beta\\right]","quadratic with given zeros (k any non-zero real)"]]},{k:"derive",title:"Worked (NCERT Example type): zeros of $x^2 + 7x + 10$, and verification",steps:["Split the middle term: $x^2 + 7x + 10 = x^2 + 2x + 5x + 10 = x(x + 2) + 5(x + 2) = (x + 2)(x + 5)$.","The value is 0 when $x = -2$ or $x = -5$. So the zeros are −2 and −5.","Sum of zeros $= -2 + (-5) = -7 = \\dfrac{-7}{1} = \\dfrac{-(\\text{coeff of } x)}{\\text{coeff of } x^2}$. ✓","Product of zeros $= (-2)(-5) = 10 = \\dfrac{10}{1} = \\dfrac{\\text{constant term}}{\\text{coeff of } x^2}$. ✓"]},{k:"derive",title:"Worked: find a quadratic whose zeros have sum −3 and product 2",steps:["Let the quadratic be $ax^2 + bx + c$ with zeros α, β. Then $\\alpha + \\beta = -3 = -\\frac ba$ and $\\alpha\\beta = 2 = \\frac ca$.","Take $a = 1$: then $b = 3$, $c = 2$. One such quadratic is $x^2 + 3x + 2$.","Any quadratic $k(x^2 + 3x + 2)$, $k \\ne 0$, also works."]},{k:"h",t:"4. Expressions in α and β (symmetric functions)"},{k:"formulas",rows:[["\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta","sum of squares"],["\\dfrac1\\alpha + \\dfrac1\\beta = \\dfrac{\\alpha + \\beta}{\\alpha\\beta}","sum of reciprocals"],["(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta","difference of zeros"],["\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)","sum of cubes"],["\\dfrac\\alpha\\beta + \\dfrac\\beta\\alpha = \\dfrac{\\alpha^2 + \\beta^2}{\\alpha\\beta}","sum of ratios"]]},{k:"tip",t:"Never find α and β separately when the question asks for an expression like $\\alpha^2 + \\beta^2$: rewrite it with $\\alpha + \\beta$ and $\\alpha\\beta$ and substitute. It is faster and works even when the zeros are irrational."},{k:"h",t:"5. Finding unknowns (k-type problems)"},{k:"list",items:["**One zero is the negative of the other:** sum $= 0 \\Rightarrow b = 0$.","**One zero is the reciprocal of the other:** product $= 1 \\Rightarrow c = a$.","**One zero is k times the other:** write the zeros as α and kα, then use sum and product.","**A given number is a zero:** substitute it: $p(\\text{number}) = 0$.","**Zeros are equal:** this needs $b^2 = 4ac$ (see Quadratic Equations)."]},{k:"trap",t:"Signs: the SUM uses $-\\frac ba$ (with a minus sign) but the PRODUCT uses $+\\frac ca$. Write the polynomial in standard order ($ax^2 + bx + c$) before reading a, b, c: $6x^2 - 3 - 7x$ has $b = -7$, $c = -3$."},{k:"hook",t:'Sum is "minus b by a", product is "c by a": "Some Bees Annoy, Proper Cats Adore" (Sum −b/a, Product c/a).'},{k:"h",t:"Algebraic identities toolkit"},{k:"p",t:"These Class 9 identities are what you need to rewrite expressions in α and β, to factorise quadratics like $x^2 - 3$ or $4s^2 - 4s + 1$, and later in trigonometry proofs. Each can be checked by multiplying out the right-hand side."},{k:"formulas",title:"Identities used in this chapter",rows:[["(a + b)^2 = a^2 + 2ab + b^2","gives $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$"],["(a - b)^2 = a^2 - 2ab + b^2","perfect-square quadratics, e.g. $(2s - 1)^2$"],["a^2 - b^2 = (a + b)(a - b)","zeros of $x^2 - k$: $\\pm\\sqrt k$"],["(a + b)^3 = a^3 + b^3 + 3ab(a + b)","gives $\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)$"]]},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**1 mark:** The graph of $y = p(x)$ crosses the x-axis at two points and touches it at a third point. How many zeros does $p(x)$ have?","touches it at a third point"],["**3 marks:** Find the zeros of $p(x) = 6x^2 - 7x - 3$ and verify the relationship between the zeros and the coefficients.","zeros of $p(x) = 6x^2 - 7x - 3$"],["**2 marks:** Find a quadratic polynomial, the sum and product of whose zeros are −3 and 2 respectively.","the sum and product of whose zeros are −3 and 2"],["**2 marks:** If one zero of the quadratic polynomial $(a^2 + 9)x^2 + 13x + 6a$ is the reciprocal of the other, find the value of a.","is the reciprocal of the other, find the value of a"],["**2 marks:** If α and β are the zeros of $x^2 - 8x + k$ and $\\alpha^2 + \\beta^2 = 40$, find k.","If α and β are the zeros of $x^2 - 8x + k$"],["**3 marks:** If α and β are the zeros of $p(x) = 2x^2 - 5x + 3$, find a quadratic polynomial whose zeros are $\\frac1\\alpha$ and $\\frac1\\beta$.","find a quadratic polynomial whose zeros are"],["**1 mark:** If the zeros of $x^2 + px + q$ are equal in magnitude and opposite in sign, what is the value of p?","are equal in magnitude and opposite in sign"],["**1 mark:** When does the graph of $y = ax^2 + bx + c$ open downward?","ax^2 + bx + c$ opens downward when"],["**2 marks:** Evaluate $\\frac1\\alpha + \\frac1\\beta - 2\\alpha\\beta$ when $\\alpha, \\beta$ are zeroes of $p(x) = x^2 - 5x + 4$.","p(x) = x^2 - 5x + 4"],["**1 mark:** If $\\alpha$ and $\\beta$ are zeroes of $ax^2 - 5x + c$ and $\\alpha + \\beta = \\alpha\\beta = 10$, find $a$ and $c$.","the zeroes of the polynomial $ax^2 - 5x + c$"],["**4 marks (Case study):** A ball is thrown vertically so height $h = 25t - 5t^2$ — find zeroes, vertex height, and times.","A ball is thrown in the air so that"]]}],questions:[$("Example",2,"Find the zeros of $x^2 + 7x + 10$ and verify the relationship between the zeros and the coefficients.",`By factorisation:
$x^2 + 7x + 10 = (x + 2)(x + 5)$
So the zeros are −2 and −5. **(1)**
**Verification:**
$\\text{Sum} = -7 = -\\frac71$
$\\text{Product} = 10 = \\frac{10}1$
Verified. **(1)**`),$("Example",2,"Find the zeros of $x^2 - 3$ and verify the relationship between the zeros and the coefficients.",`By factorisation:
$x^2 - 3 = (x - \\sqrt3)(x + \\sqrt3)$
So the zeros are $\\sqrt3$ and $-\\sqrt3$. **(1)**
**Verification:** here $a = 1$, $b = 0$, $c = -3$.
$\\text{Sum} = 0 = -\\frac01$
$\\text{Product} = -3 = \\frac{-3}1$
Verified. **(1)**`),$("Example",2,"Find a quadratic polynomial, the sum and product of whose zeros are −3 and 2 respectively.",`Let the sum of zeros $S = -3$ and product $P = 2$. **(½)**
Using the formula:
$\\text{Required polynomial} = k(x^2 - Sx + P)$
$= k(x^2 - (-3)x + 2)$
$= k(x^2 + 3x + 2)$, where $k \\ne 0$. **(1)**
Taking $k = 1$, one such polynomial is $x^2 + 3x + 2$. **(½)**`),a(3,"Find the zeros of the quadratic polynomial $x^2 - 2\\sqrt3x - 9$ and verify the relationship between the zeros and the coefficients.",`Split the middle term: $ac = -9$, $b = -2\\sqrt3$; the numbers are $-3\\sqrt3$ and $\\sqrt3$. **(½)**
$x^2 - 3\\sqrt3x + \\sqrt3x - 9$
$= x(x - 3\\sqrt3) + \\sqrt3(x - 3\\sqrt3)$
$= (x + \\sqrt3)(x - 3\\sqrt3)$ **(1)**
So the zeros are $-\\sqrt3$ and $3\\sqrt3$. **(½)**
**Verification:**
$\\text{Sum} = 2\\sqrt3 = -\\frac{-2\\sqrt3}{1}$ ✓
$\\text{Product} = -9 = \\frac{-9}{1}$ ✓ **(1)**`,{tip:"With surd coefficients, look for a split whose two numbers are multiples of the same surd."}),t("2.1 Q1 (i)",1,"The graph of $y = p(x)$ is a parabola that lies entirely above the x-axis (it never meets it). How many zeros does $p(x)$ have?","The graph does not meet the x-axis at any point, so $p(x)$ has **no zeros** (0).",{value:0}),t("2.1 Q1 (ii)",1,"The graph of $y = p(x)$ is a straight line crossing the x-axis at one point. How many zeros does $p(x)$ have?",`Zeros = points where the graph **meets the x-axis**.
The line crosses it once → **1 zero**.`,{value:1}),t("2.1 Q1 (iii)",1,"The graph of $y = p(x)$ is a wavy curve that crosses the x-axis at three points. How many zeros?","Each crossing of the x-axis gives one zero. Three crossings → **3 zeros**.",{value:3}),t("2.1 Q1 (iv)",1,"The graph of $y = p(x)$ is a parabola opening upwards, cutting the x-axis at two points. How many zeros?","The parabola cuts the x-axis at two points → **2 zeros**.",{value:2}),t("2.1 Q1 (v)",1,"The graph of $y = p(x)$ is a curve that crosses the x-axis at four points. How many zeros?","Four crossings of the x-axis → **4 zeros**.",{value:4}),t("2.1 Q1 (vi)",1,"The graph of $y = p(x)$ crosses the x-axis at two points and touches it at a third point. How many zeros?","Touching also counts as meeting the axis: **3 zeros**.",{value:3}),t("2.2 Q1 (i)",2,"Find the zeros of $x^2 - 2x - 8$ and verify the relationship between the zeros and the coefficients.",`By splitting the middle term:
$x^2 - 2x - 8 = x^2 - 4x + 2x - 8 = (x - 4)(x + 2)$
So the zeros are 4 and −2. **(1)**
**Verification:**
$\\text{Sum} = 2 = -\\frac{-2}{1}$
$\\text{Product} = -8 = \\frac{-8}{1}$
Verified. **(1)**`),t("2.2 Q1 (ii)",2,"Find the zeros of $4s^2 - 4s + 1$ and verify the relationship between the zeros and the coefficients.",`$4s^2 - 4s + 1 = (2s - 1)^2$
So the zeros are $\\frac12$ and $\\frac12$. **(1)**
**Verification:**
$\\text{Sum} = 1 = -\\frac{-4}{4}$
$\\text{Product} = \\frac14 = \\frac14$
Verified. **(1)**`),t("2.2 Q1 (iii)",2,"Find the zeros of $6x^2 - 3 - 7x$ and verify the relationship between the zeros and the coefficients.",`Writing in standard form and splitting the middle term:
$6x^2 - 7x - 3 = 6x^2 - 9x + 2x - 3$
$= 3x(2x - 3) + 1(2x - 3)$
$= (3x + 1)(2x - 3)$
So the zeros are $-\\frac13$ and $\\frac32$. **(1)**
**Verification:**
$\\text{Sum} = \\frac32 - \\frac13 = \\frac76 = -\\frac{-7}{6}$
$\\text{Product} = -\\frac12 = \\frac{-3}{6}$
Verified. **(1)**`,{tip:"Rewrite in standard order first; otherwise you will read b and c wrongly."}),t("2.2 Q1 (iv)",2,"Find the zeros of $4u^2 + 8u$ and verify the relationship between the zeros and the coefficients.",`$4u^2 + 8u = 4u(u + 2)$
So the zeros are 0 and −2. **(1)**
**Verification:** here $c = 0$.
$\\text{Sum} = -2 = -\\frac84$
$\\text{Product} = 0 = \\frac04$
Verified. **(1)**`),t("2.2 Q1 (v)",2,"Find the zeros of $t^2 - 15$ and verify the relationship between the zeros and the coefficients.",`$t^2 - 15 = (t - \\sqrt{15})(t + \\sqrt{15})$
So the zeros are $\\pm\\sqrt{15}$. **(1)**
**Verification:** here $b = 0$.
$\\text{Sum} = 0 = -\\frac01$
$\\text{Product} = -15 = \\frac{-15}1$
Verified. **(1)**`),t("2.2 Q1 (vi)",2,"Find the zeros of $3x^2 - x - 4$ and verify the relationship between the zeros and the coefficients.",`By splitting the middle term:
$3x^2 - x - 4 = 3x^2 - 4x + 3x - 4$
$= x(3x - 4) + 1(3x - 4)$
$= (x + 1)(3x - 4)$
So the zeros are −1 and $\\frac43$. **(1)**
**Verification:**
$\\text{Sum} = \\frac13 = -\\frac{-1}{3}$
$\\text{Product} = -\\frac43 = \\frac{-4}{3}$
Verified. **(1)**`),t("2.2 Q2 (i)",2,"Find a quadratic polynomial whose sum and product of zeros are $\\frac14$ and −1 respectively.",`**Rule:** a quadratic with zero-sum $S$ and product $P$ is $k(x^2 - Sx + P)$.
Here $S = \\frac14$ and $P = -1$:
$x^2 - \\frac14x - 1$
Multiply by 4 to clear fractions:
$4x^2 - x - 4$
Therefore, the required polynomial is $4x^2 - x - 4$.`),t("2.2 Q2 (ii)",2,"Find a quadratic polynomial whose sum and product of zeros are $\\sqrt2$ and $\\frac13$ respectively.",`Using $x^2 - Sx + P$ with $S = \\sqrt2$ and $P = \\frac13$:
$x^2 - Sx + P = x^2 - \\sqrt2x + \\frac13$
Multiply by 3:
$3x^2 - 3\\sqrt2x + 1$
Therefore, the required polynomial is $3x^2 - 3\\sqrt2x + 1$.`),t("2.2 Q2 (iii)",2,"Find a quadratic polynomial whose sum and product of zeros are 0 and $\\sqrt5$ respectively.",`Using $x^2 - Sx + P$ with $S = 0$ and $P = \\sqrt5$:
$x^2 - Sx + P = x^2 - 0\\cdot x + \\sqrt5 = x^2 + \\sqrt5$
Therefore, the required polynomial is $x^2 + \\sqrt5$.`),t("2.2 Q2 (iv)",2,"Find a quadratic polynomial whose sum and product of zeros are 1 and 1 respectively.",`Using $x^2 - Sx + P$ with $S = 1$ and $P = 1$:
$x^2 - Sx + P = x^2 - 1\\cdot x + 1 = x^2 - x + 1$
Therefore, the required polynomial is $x^2 - x + 1$.`),t("2.2 Q2 (v)",2,"Find a quadratic polynomial whose sum and product of zeros are $-\\frac14$ and $\\frac14$ respectively.",`Using $x^2 - Sx + P$ with $S = -\\frac14$ and $P = \\frac14$:
$x^2 - Sx + P = x^2 - \\left(-\\frac14\\right)x + \\frac14 = x^2 + \\frac14x + \\frac14$
Multiply by 4:
$4x^2 + x + 1$
Therefore, the required polynomial is $4x^2 + x + 1$.`),t("2.2 Q2 (vi)",2,"Find a quadratic polynomial whose sum and product of zeros are 4 and 1 respectively.",`Using $x^2 - Sx + P$ with $S = 4$ and $P = 1$:
$x^2 - Sx + P = x^2 - 4x + 1$
Therefore, the required polynomial is $x^2 - 4x + 1$.`),e("If one of the zeros of the quadratic polynomial $(k - 1)x^2 + kx + 1$ is −3, then the value of k is",["$\\frac43$","$-\\frac43$","$\\frac23$","$-\\frac23$"],"$\\frac43$",`A zero makes the polynomial 0, so put $x = -3$:
$(k - 1)(9) + k(-3) + 1 = 0$
$9k - 9 - 3k + 1 = 0$
$6k = 8 \\Rightarrow k = \\frac43$
Therefore, the answer is **(a)** $\\frac43$.`,"Exemplar-style"),e("A quadratic polynomial whose zeros are −3 and 4 is",["$x^2 - x + 12$","$x^2 + x + 12$","$\\frac{x^2}2 - \\frac x2 - 6$","$2x^2 + 2x - 24$"],"$\\frac{x^2}2 - \\frac x2 - 6$",`Sum $= -3 + 4 = 1$; product $= -12$ → $x^2 - x - 12$.
Any non-zero multiple works:
$\\frac12(x^2 - x - 12) = \\frac{x^2}2 - \\frac x2 - 6$ ✓
(The others have the wrong sign on the product or the sum.)
Therefore, the answer is **(c)** $\\frac{x^2}2 - \\frac x2 - 6$.`,"Exemplar-style"),e("If the zeros of $x^2 + (a + 1)x + b$ are 2 and −3, then",["$a = -7, b = -1$","$a = 5, b = -1$","$a = 2, b = -6$","$a = 0, b = -6$"],"$a = 0, b = -6$",`For $x^2 + (a + 1)x + b$: sum of zeros $= -(a + 1)$, product $= b$.
• Sum: $2 + (-3) = -1 = -(a + 1) \\Rightarrow a = 0$
• Product: $2\\times(-3) = -6 = b$
Therefore, the answer is **(d)** $a = 0, b = -6$.`,"Exemplar-style"),e("The zeros of the quadratic polynomial $x^2 + 99x + 127$ are",["both positive","both negative","one positive and one negative","both equal"],"both negative",`• Product 127 > 0 (same sign)
• Sum −99 < 0
So both are negative.
Therefore, the answer is **(b)** both negative.`,"Exemplar-style"),e("If one zero of $x^2 + 3x + k$ is 2, then k equals",["10","−10","5","−5"],"−10",`Put $x = 2$:
$4 + 6 + k = 0 \\Rightarrow k = -10$
Therefore, the answer is **(b)** −10.`,"Exemplar-style"),n(2,"If one zero of the quadratic polynomial $ax^2 + bx + c$ is 0, is it true that c = 0? Justify.",`Yes.
If the zeros are 0 and β, their product is $0\\times\\beta = 0$. **(1)**
The product of the zeros is $\\frac ca$, so:
$\\frac ca = 0$, i.e. $c = 0$.
(Check: $p(0) = c$ must be 0.) **(1)**`),n(2,"Find the zeros of $2x^2 - 2\\sqrt2x + 1$ and verify the relationship between the zeros and the coefficients.",`$2x^2 - 2\\sqrt2x + 1 = (\\sqrt2x - 1)^2 = 0$
$x = \\frac1{\\sqrt2}, \\frac1{\\sqrt2}$ **(1)**
**Verification:**
$\\text{Sum} = \\frac1{\\sqrt2} + \\frac1{\\sqrt2} = \\frac2{\\sqrt2} = \\sqrt2$
and $-\\frac ba = -\\frac{-2\\sqrt2}{2} = \\sqrt2$ ✓
$\\text{Product} = \\frac1{\\sqrt2}\\times\\frac1{\\sqrt2} = \\frac12 = \\frac ca$ ✓
Hence verified. **(1)**`),n(3,"Find the zeros of $v^2 + 4\\sqrt3v - 15$ and verify the relationship between zeros and coefficients.",`By splitting the middle term:
$v^2 + 5\\sqrt3v - \\sqrt3v - 15$
$= v(v + 5\\sqrt3) - \\sqrt3(v + 5\\sqrt3)$
$= (v - \\sqrt3)(v + 5\\sqrt3)$
So the zeros are $\\sqrt3$ and $-5\\sqrt3$. **(2)**
**Verification:**
$\\text{Sum} = -4\\sqrt3 = -\\frac{4\\sqrt3}1$ ✓
$\\text{Product} = -15$ ✓ **(1)**`),n(3,"Find the zeros of $7y^2 - \\frac{11}3y - \\frac23$ and verify the relationships.",`Multiply by 3:
$21y^2 - 11y - 2 = 21y^2 - 14y + 3y - 2$
$= 7y(3y - 2) + 1(3y - 2)$
$= (7y + 1)(3y - 2)$
So the zeros are $\\frac23$ and $-\\frac17$. **(2)**
**Verification:**
$\\text{Sum} = \\frac{11}{21} = -\\frac{-11/3}{7}$ ✓
$\\text{Product} = -\\frac2{21} = \\frac{-2/3}{7}$ ✓ **(1)**`),e("The number of zeros of the polynomial whose graph meets the x-axis at exactly two points and the y-axis at one point is",["1","2","3","0"],"2",`Zeros are where the graph meets the **x-axis** only.
It meets it at two points → **2 zeros** (meeting the y-axis doesn’t count).
Therefore, the answer is **(b)** 2.`),e("If α and β are the zeros of $x^2 - 5x + 6$, then $\\alpha + \\beta - \\alpha\\beta$ equals",["−1","1","11","−11"],"−1",`For $x^2 - 5x + 6$: $\\alpha + \\beta = 5$ and $\\alpha\\beta = 6$.
$\\alpha + \\beta - \\alpha\\beta = 5 - 6 = -1$
Therefore, the answer is **(a)** −1.`),e("The quadratic polynomial whose zeros are $5 + \\sqrt2$ and $5 - \\sqrt2$ is",["$x^2 - 10x + 23$","$x^2 + 10x + 23$","$x^2 - 10x - 23$","$x^2 + 10x - 27$"],"$x^2 - 10x + 23$",`$\\text{Sum} = (5 + \\sqrt2) + (5 - \\sqrt2) = 10$
$\\text{Product} = 5^2 - (\\sqrt2)^2 = 25 - 2 = 23$
Polynomial: $x^2 - 10x + 23$.
Therefore, the answer is **(a)** $x^2 - 10x + 23$.`),e("If one zero of $kx^2 + 3x + k$ is 2, then k is",["$\\frac65$","$-\\frac65$","$\\frac56$","$-\\frac56$"],"$-\\frac65$",`Put $x = 2$:
$k(4) + 3(2) + k = 0$
$5k + 6 = 0 \\Rightarrow k = -\\frac65$
Therefore, the answer is **(b)** $-\\frac65$.`),e("The graph of $y = ax^2 + bx + c$ opens downward when",["$a > 0$","$a < 0$","$b < 0$","$c < 0$"],"$a < 0$",`The sign of $a$ decides the opening:
• $a > 0$ opens **up** (∪)
• $a < 0$ opens **down** (∩)
$b$ and $c$ only shift the graph.
Therefore, the answer is **(b)** $a < 0$.`),e("If the zeros of $x^2 + px + q$ are equal in magnitude and opposite in sign, then",["$p = 0$","$q = 0$","$p = q$","$p = -q$"],"$p = 0$",`Zeros $\\alpha$ and $-\\alpha$ add to 0. Sum of zeros $= -p$, so:
$-p = 0 \\Rightarrow p = 0$
Therefore, the answer is **(a)** $p = 0$.`),r("The polynomial $x^2 + 4x + 5$ has no real zeros.","Its graph lies entirely above the x-axis.",0,`• **Assertion:** $x^2 + 4x + 5 = (x + 2)^2 + 1 \\ge 1 > 0$, so the parabola never meets the x-axis. A is **true**.
• **Reason:** R is **true**, and R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),r("If one zero of $p(x) = x^2 - kx + 6$ is 2, then the other zero is 3.","The product of the zeros of $ax^2 + bx + c$ is $\\frac ca$.",0,`• **Assertion:** Product $= 6$, so the other zero is $6/2 = 3$ (and $k = 5$). A is **true**.
• **Reason:** R is **true**, and R gives the reason.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),r("A quadratic polynomial can have at most two zeros.","A polynomial of degree n has at most n zeros.",0,`• **Reason:** a degree-$n$ polynomial has at most $n$ zeros (R).
• **Assertion:** a quadratic has degree 2, so at most 2 zeros (A).
R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),a(2,"If α and β are the zeros of $x^2 - 8x + k$ and $\\alpha^2 + \\beta^2 = 40$, find k.",`For $x^2 - 8x + k$:
• $\\alpha + \\beta = 8$
• $\\alpha\\beta = k$ **(½)**
Using $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$:
$40 = 64 - 2k$ **(1)**
$k = 12$ **(½)**
Therefore, the value of k is 12.`,{value:12}),a(2,"If one zero of $3x^2 - 8x + 2k + 1$ is seven times the other, find the zeros and k.",`Let the zeros be α and 7α.
Sum of zeros:
$8\\alpha = \\frac83 \\Rightarrow \\alpha = \\frac13$
So the zeros are $\\frac13$ and $\\frac73$. **(1)**
Product of zeros:
$7\\alpha^2 = \\frac79 = \\frac{2k + 1}3$
$2k + 1 = \\frac73 \\Rightarrow k = \\frac23$ **(1)**
Therefore, the zeros are $\\frac13$ and $\\frac73$, and $k = \\frac23$.`),a(2,"Find the value of k such that the polynomial $x^2 - (k + 6)x + 2(2k - 1)$ has the sum of its zeros equal to half of their product.",`• Sum $= k + 6$
• Product $= 2(2k - 1)$ **(½)**
According to the question, sum = half of the product:
$k + 6 = \\frac12\\cdot2(2k - 1) = 2k - 1$ **(1)**
$k = 7$ **(½)**
Therefore, the value of k is 7.`,{value:7}),a(2,"If α, β are zeros of $x^2 - 3x + 2$, find $\\frac1\\alpha + \\frac1\\beta$.",`For $x^2 - 3x + 2$:
• $\\alpha + \\beta = 3$
• $\\alpha\\beta = 2$ **(1)**
$\\frac1\\alpha + \\frac1\\beta = \\frac{\\alpha + \\beta}{\\alpha\\beta} = \\frac32 = 1.5$ **(1)**
Therefore, $\\frac1\\alpha + \\frac1\\beta = 1.5$.`,{value:1.5}),a(3,"If α and β are the zeros of $p(x) = 2x^2 - 5x + 3$, find a quadratic polynomial whose zeros are $\\frac1\\alpha$ and $\\frac1\\beta$.",`For $p(x) = 2x^2 - 5x + 3$:
• $\\alpha + \\beta = \\frac52$
• $\\alpha\\beta = \\frac32$ **(1)**
For the new zeros $\\frac1\\alpha$ and $\\frac1\\beta$:
$\\text{New sum} = \\frac{\\alpha + \\beta}{\\alpha\\beta} = \\frac{5/2}{3/2} = \\frac53$
$\\text{New product} = \\frac1{\\alpha\\beta} = \\frac23$ **(1)**
Polynomial: $x^2 - \\frac53x + \\frac23$, i.e. $3x^2 - 5x + 2$. **(1)**
Therefore, the required polynomial is $3x^2 - 5x + 2$.`),a(3,"If α and β are zeros of $x^2 - x - 2$, find a polynomial whose zeros are $2\\alpha + 1$ and $2\\beta + 1$.",`For $x^2 - x - 2$:
• $\\alpha + \\beta = 1$
• $\\alpha\\beta = -2$ **(½)**
For the new zeros $2\\alpha + 1$ and $2\\beta + 1$:
$\\text{Sum} = 2(\\alpha + \\beta) + 2 = 4$ **(1)**
$\\text{Product} = 4\\alpha\\beta + 2(\\alpha + \\beta) + 1 = -8 + 2 + 1 = -5$ **(1)**
Therefore, the required polynomial is $x^2 - 4x - 5$. **(½)**`),a(3,"Find the zeros of $p(x) = 6x^2 - 7x - 3$ and verify the relationship between the zeros and the coefficients.",`By splitting the middle term:
$6x^2 - 9x + 2x - 3 = (2x - 3)(3x + 1)$
So the zeros are $\\frac32$ and $-\\frac13$. **(1½)**
**Verification:**
$\\text{Sum} = \\frac32 + \\left(-\\frac13\\right) = \\frac76$
and $-\\frac ba = -\\frac{-7}{6} = \\frac76$ ✓ **(½)**
$\\text{Product} = \\frac32\\times\\left(-\\frac13\\right) = -\\frac12$
and $\\frac ca = \\frac{-3}{6} = -\\frac12$ ✓ **(½)**
Hence the relationship between the zeros and the coefficients is verified. **(½)**`),a(3,"If α and β are zeros of $x^2 + 7x + 10$, find (i) $\\alpha^2 + \\beta^2$ (ii) $\\alpha^3 + \\beta^3$ (iii) $\\frac\\alpha\\beta + \\frac\\beta\\alpha$.",`For $x^2 + 7x + 10$:
• $\\alpha + \\beta = -7$
• $\\alpha\\beta = 10$
**(i)**
$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$
$= (-7)^2 - 2(10) = 49 - 20 = 29$ **(1)**
**(ii)**
$\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)$
$= (-7)^3 - 3(10)(-7) = -343 + 210 = -133$ **(1)**
**(iii)**
$\\frac\\alpha\\beta + \\frac\\beta\\alpha = \\frac{\\alpha^2 + \\beta^2}{\\alpha\\beta} = \\frac{29}{10}$ **(1)**`),a(5,"Find the zeros of $x^2 - 2x - 8$ graphically by drawing the graph of $y = x^2 - 2x - 8$ for $-3 \\le x \\le 5$, and verify by factorisation.",`**Table of values:**
• x = −3, −2, −1, 0, 1, 2, 3, 4, 5
• y = 7, 0, −5, −8, −9, −8, −5, 0, 7 **(2)**
Plot the points and join them by a smooth upward parabola with vertex (1, −9). **(1½)**
It cuts the x-axis at (−2, 0) and (4, 0): zeros −2 and 4. **(1)**
**Check by factorisation:**
$x^2 - 2x - 8 = (x - 4)(x + 2)$ ✓ **(½)**
Therefore, the zeros are −2 and 4.`),o(`A rocket fired from a launch pad follows the path $h(t) = -t^2 + 6t + 16$ (h in metres above a reference level, t in seconds).
(i) What shape is the graph of h? (1)
(ii) Find the zeros of $h(t)$. (1)
(iii) Find the sum and product of the zeros and verify them with the coefficients. (2)`,`**(i)**
A parabola opening downwards ($a = -1 < 0$).
**(ii)**
$-t^2 + 6t + 16 = -(t^2 - 6t - 16) = -(t - 8)(t + 2)$
So the zeros are 8 and −2.
**(iii)**
$\\text{Sum} = 6 = -\\frac{6}{-1}$ ✓
$\\text{Product} = -16 = \\frac{16}{-1}$ ✓`),o(`The arch of a bridge is modelled by $p(x) = -\\frac{1}{4}x^2 + 4$ (in metres), with the road along the x-axis.
(i) Find where the arch meets the road. (1)
(ii) What is the width of the arch at road level? (1)
(iii) Write a quadratic polynomial whose zeros are the points in (i) and whose value at 0 is 8. (2)`,`**(i)**
$-\\frac{x^2}4 + 4 = 0 \\Rightarrow x^2 = 16 \\Rightarrow x = \\pm4$
So the arch meets the road at (−4, 0) and (4, 0).
**(ii)**
Width $= 8$ m.
**(iii)**
The polynomial is $k(x^2 - 16)$, with:
$k(-16) = 8 \\Rightarrow k = -\\frac12$
So the polynomial is $-\\frac12x^2 + 8$.`),a(2,"If one zero of the quadratic polynomial $(a^2 + 9)x^2 + 13x + 6a$ is the reciprocal of the other, find the value of a.",`If the zeros are α and $\\frac1\\alpha$, their product is 1. **(½)**
Product of zeros $= \\frac{\\text{constant term}}{\\text{coefficient of } x^2} = \\frac{6a}{a^2 + 9}$, so:
$\\frac{6a}{a^2 + 9} = 1$ **(½)**
$a^2 - 6a + 9 = 0 \\Rightarrow (a - 3)^2 = 0$ **(½)**
Hence $a = 3$. **(½)**`,{value:3,tip:"Reciprocal zeros: product = 1, so c = a. Opposite zeros: sum = 0, so b = 0."}),e("Observe the graph of polynomial $y = p(x)$ crossing the x-axis at $(-2, 0)$ and $(2.5, 0)$ and crossing the y-axis at $(0, 4)$. The zeroes of the polynomial are",["$-2, 0, 2.5$","$-2, 2.5$","$0, 4$","$-2, 0$"],"$-2, 2.5$",`Zeroes are the x-coordinates of the points where the graph meets the x-axis.
$(-2, 0)$ and $(2.5, 0)$ give zeroes **−2** and **2.5** (the y-intercept $(0, 4)$ does not give a zero).
Therefore, the answer is **(b)** $-2, 2.5$.`,"CBSE 2026"),e("Two polynomials (one upward parabola and one downward parabola) are plotted on the same axes, intersecting the x-axis at the exact same two points and intersecting the y-axis at two different points. The number of distinct zeroes of both polynomials is",["3","5","2","4"],"2",`Each parabola meets the x-axis at the same two points, so the distinct x-coordinates of their x-intercepts are only **2**.
Therefore, the answer is **(c)** 2.`,"CBSE 2025"),r("Degree of a zero polynomial is not defined.","Degree of a non-zero constant polynomial is 0.",1,`• **Assertion:** A is **true** because $0 = 0\\cdot x^n$ holds for any $n$, so its degree is not defined.
• **Reason:** R is also **true** since any non-zero constant $c = c x^0$ has degree 0, but R does not explain A.
Therefore, the answer is **(b)** Both A and R are true but R is not the correct explanation of A.`,"CBSE 2024"),r("The polynomial $p(x) = x^2 + 3x + 3$ has two real zeroes.","A quadratic polynomial can have at most two real zeroes.",3,`• **Assertion:** Since $x^2 + 3x + 3 = \\left(x + \\frac32\\right)^2 + \\frac34 > 0$ for all real $x$ (or $D = 3^2 - 4(1)(3) = -3 < 0$), $p(x)$ has no real zeroes, so A is **false**.
• **Reason:** R is **true**.
Therefore, the answer is **(d)** A is false but R is true.`,"CBSE 2023"),e("If a polynomial $p(x)$ is given by $p(x) = x^2 - 5x + 6$, then the value of $p(1) + p(4)$ is",["0","4","2","−4"],"4",`$p(1) = 1^2 - 5(1) + 6 = 2$
$p(4) = 4^2 - 5(4) + 6 = 2$
Hence:
$p(1) + p(4) = 2 + 2 = 4$
Therefore, the answer is **(b)** 4.`,"CBSE 2024"),e("The sum of the zeroes of the polynomial $p(x) = 5x - 7x^2 + 3$ is",["$-\\frac75$","$\\frac75$","$\\frac57$","$-\\frac57$"],"$\\frac57$",`Write in standard form: $p(x) = -7x^2 + 5x + 3$, so $a = -7$, $b = 5$, $c = 3$.
Sum of zeroes:
$-\\frac ba = -\\frac{5}{-7} = \\frac57$
Therefore, the answer is **(c)** $\\frac57$.`,"CBSE 2025"),e("The sum of zeroes of the polynomial $\\sqrt2 x^2 - 17$ is",["$\\frac{17\\sqrt2}{2}$","$-\\frac{17\\sqrt2}{2}$","0","1"],"0",`Compare with $ax^2 + bx + c$: here $a = \\sqrt2$, $b = 0$, $c = -17$.
Sum of zeroes:
$-\\frac ba = -\\frac0{\\sqrt2} = 0$
Therefore, the answer is **(c)** 0.`,"CBSE 2023"),e("A quadratic polynomial, one of whose zeroes is $2 + \\sqrt5$ and the sum of whose zeroes is 4, is",["$x^2 + 4x - 1$","$x^2 - 4x - 1$","$x^2 - 4x + 1$","$x^2 + 4x + 1$"],"$x^2 - 4x - 1$",`$\\text{Other zero} = 4 - (2 + \\sqrt5) = 2 - \\sqrt5$
$\\text{Product} = (2 + \\sqrt5)(2 - \\sqrt5) = 4 - 5 = -1$
$\\text{Polynomial} = x^2 - (\\text{sum})x + \\text{product} = x^2 - 4x - 1$
Therefore, the answer is **(b)** $x^2 - 4x - 1$.`,"CBSE 2024"),e("The number of polynomials having zeroes 3 and 5 is",["only one","infinite","exactly two","at most two"],"infinite",`Any polynomial $k(x - 3)(x - 5) = k(x^2 - 8x + 15)$ with $k \\ne 0$ (or higher-degree multiples) has zeroes 3 and 5.
Since k can take infinitely many non-zero values, there are infinitely many such polynomials.
Therefore, the answer is **(b)** infinite.`,"CBSE 2023"),e("What should be subtracted from the polynomial $x^2 - 16x + 30$ so that 15 is a zero of the resulting polynomial?",["30","14","15","16"],"15",`Let k be subtracted. Then $p(15) - k = 0$, so:
$k = p(15) = 15^2 - 16(15) + 30 = 225 - 240 + 30 = 15$
Therefore, the answer is **(c)** 15.
(If asked what should be added so r is a zero, solve $p(r) + k = 0 \\Rightarrow k = -p(r)$.)`,"CBSE 2024"),e("If $\\alpha$ and $\\beta$ are the zeroes of the polynomial $ax^2 - 5x + c$ and $\\alpha + \\beta = \\alpha\\beta = 10$, then",["$a = 5, c = \\frac12$","$a = 1, c = \\frac52$","$a = \\frac52, c = 1$","$a = \\frac12, c = 5$"],"$a = \\frac12, c = 5$",`• Sum: $\\alpha + \\beta = -\\frac{-5}{a} = \\frac5a = 10 \\Rightarrow a = \\frac12$
• Product: $\\alpha\\beta = \\frac ca = 10 \\Rightarrow c = 10a = 10\\left(\\frac12\\right) = 5$
Therefore, the answer is **(d)** $a = \\frac12, c = 5$.`,"CBSE 2023"),{...a(2,"If the zeroes of the polynomial $x^2 + ax + b$ are in the ratio $3 : 4$, then prove that $12a^2 = 49b$.",`**Given:** the zeroes of $x^2 + ax + b$ are in the ratio $3 : 4$.
**To prove:** $12a^2 = 49b$
**Proof:**
Let the zeroes be $3k$ and $4k$ ($k \\ne 0$).
Sum of zeroes:
$3k + 4k = -a \\Rightarrow 7k = -a \\Rightarrow k = -\\frac{a}{7}$ **(½)**
Product of zeroes:
$(3k)(4k) = b \\Rightarrow 12k^2 = b$ **(½)**
Substituting $k = -\\frac{a}{7}$:
$12\\left(-\\frac{a}{7}\\right)^2 = b \\Rightarrow \\frac{12a^2}{49} = b \\Rightarrow 12a^2 = 49b$
Hence proved. **(1)**`),src:"CBSE 2025"},e("If $\\alpha$ and $\\beta$ ($\\alpha > \\beta$) are the zeroes of the polynomial $-x^2 + 8x + 9$, then $(\\alpha - \\beta)$ is equal to",["−10","10","$\\pm 10$","8"],"10",`Here:
$\\alpha + \\beta = -\\frac{8}{-1} = 8$
$\\alpha\\beta = \\frac{9}{-1} = -9$
Using the identity:
$(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta = 8^2 - 4(-9) = 64 + 36 = 100$
Since $\\alpha > \\beta$, $\\alpha - \\beta = 10$.
Therefore, the answer is **(b)** 10.`,"CBSE 2024"),{...a(2,"If $\\alpha, \\beta$ are zeroes of the polynomial $p(x) = 3x^2 - 6x - 5$, find the value of $\\dfrac{1}{\\alpha^2} + \\dfrac{1}{\\beta^2}$.",`For $p(x) = 3x^2 - 6x - 5$:
• $\\alpha + \\beta = \\frac{6}{3} = 2$
• $\\alpha\\beta = -\\frac{5}{3}$ **(½)**
$\\frac{1}{\\alpha^2} + \\frac{1}{\\beta^2} = \\frac{\\alpha^2 + \\beta^2}{(\\alpha\\beta)^2} = \\frac{(\\alpha + \\beta)^2 - 2\\alpha\\beta}{(\\alpha\\beta)^2}$ **(½)**
$= \\frac{2^2 - 2\\left(-\\frac53\\right)}{\\left(-\\frac53\\right)^2} = \\frac{4 + \\frac{10}{3}}{\\frac{25}{9}} = \\frac{22}{3}\\times\\frac{9}{25} = \\frac{66}{25}$ **(1)**
Therefore, $\\dfrac{1}{\\alpha^2} + \\dfrac{1}{\\beta^2} = \\dfrac{66}{25}$.`),src:"CBSE 2026"},{...a(2,"If $\\alpha$ and $\\beta$ are zeroes of the polynomial $p(y) = y^2 - 5y + 3$, then find the value of $\\alpha^4\\beta^3 + \\alpha^3\\beta^4$.",`For $p(y) = y^2 - 5y + 3$:
• $\\alpha + \\beta = 5$
• $\\alpha\\beta = 3$ **(½)**
$\\alpha^4\\beta^3 + \\alpha^3\\beta^4 = (\\alpha\\beta)^3(\\alpha + \\beta)$ **(½)**
$= 3^3\\times5 = 27\\times5 = 135$ **(1)**
Therefore, $\\alpha^4\\beta^3 + \\alpha^3\\beta^4 = 135$.`,{value:135}),src:"CBSE 2025"},{...a(2,"If $\\alpha$ and $\\beta$ are zeroes of the quadratic polynomial $p(x) = x^2 - 5x + 4$, then find the value of $\\dfrac1\\alpha + \\dfrac1\\beta - 2\\alpha\\beta$.",`For $p(x) = x^2 - 5x + 4$:
• $\\alpha + \\beta = 5$
• $\\alpha\\beta = 4$ **(½)**
$\\frac1\\alpha + \\frac1\\beta - 2\\alpha\\beta = \\frac{\\alpha + \\beta}{\\alpha\\beta} - 2\\alpha\\beta$ **(½)**
$= \\frac54 - 2(4) = \\frac54 - 8 = -\\frac{27}{4}$ **(1)**
Therefore, the required value is $-\\frac{27}{4}$.`),src:"CBSE 2024"},{...a(2,"If $\\alpha$ and $\\beta$ are zeroes of the polynomial $p(x) = x^2 - 2x - 1$, then find the value of $\\dfrac{1}{2\\alpha} + \\dfrac{1}{2\\beta} + 3\\alpha\\beta$.",`For $p(x) = x^2 - 2x - 1$:
• $\\alpha + \\beta = 2$
• $\\alpha\\beta = -1$ **(½)**
$\\frac{1}{2\\alpha} + \\frac{1}{2\\beta} + 3\\alpha\\beta = \\frac{\\alpha + \\beta}{2\\alpha\\beta} + 3\\alpha\\beta$ **(½)**
$= \\frac{2}{2(-1)} + 3(-1) = -1 - 3 = -4$ **(1)**
Therefore, the required value is −4.`,{value:-4}),src:"CBSE 2025"},{...a(2,"If $\\alpha$ and $\\beta$ are the zeroes of the polynomial $5x^2 - 16x - 10$, find the value of $\\dfrac{\\alpha}{\\beta} + \\dfrac{\\beta}{\\alpha}$.",`For $5x^2 - 16x - 10$:
• $\\alpha + \\beta = \\frac{16}{5}$
• $\\alpha\\beta = -\\frac{10}{5} = -2$ **(½)**
$\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha} = \\frac{\\alpha^2 + \\beta^2}{\\alpha\\beta} = \\frac{(\\alpha + \\beta)^2 - 2\\alpha\\beta}{\\alpha\\beta}$ **(½)**
$= \\frac{\\left(\\frac{16}{5}\\right)^2 - 2(-2)}{-2} = \\frac{\\frac{256}{25} + 4}{-2} = \\frac{\\frac{356}{25}}{-2} = -\\frac{178}{25}$ **(1)**
Therefore, $\\dfrac{\\alpha}{\\beta} + \\dfrac{\\beta}{\\alpha} = -\\dfrac{178}{25}$.`),src:"CBSE 2026"},{...a(2,"If p and q are zeroes of the polynomial $p(y) = 21y^2 - y - 2$, then find the value of $(1 - p)(1 - q)$.",`For $p(y) = 21y^2 - y - 2$:
• $p + q = \\frac{1}{21}$
• $pq = -\\frac{2}{21}$ **(½)**
$(1 - p)(1 - q) = 1 - (p + q) + pq$ **(½)**
$= 1 - \\frac{1}{21} + \\left(-\\frac{2}{21}\\right) = 1 - \\frac{3}{21} = 1 - \\frac17 = \\frac67$ **(1)**
Therefore, $(1 - p)(1 - q) = \\frac67$.`),src:"CBSE 2025"},o(`A ball is thrown in the air so that t seconds after it is thrown, its height h metre above its starting point is given by $h = 25t - 5t^2$ (a downward parabola passing through $(0, 0)$ and $(5, 0)$).
(i) Write zeroes of the given polynomial. (1)
(ii) Find the maximum height achieved by the ball. (1)
(iii) (a) After throwing upward, how much time did the ball take to reach to the height of 30 m? (2)
OR
(iii) (b) Find the two different values of t when the height of the ball was 20 m. (2)`,`**(i)**
$25t - 5t^2 = 5t(5 - t) = 0 \\Rightarrow t = 0, 5$
So the zeroes are 0 and 5. **(1)**
**(ii)**
Maximum height occurs midway between the zeroes, at:
$t = \\frac{0 + 5}{2} = 2.5\\text{ s}$
$h_{\\max} = 25(2.5) - 5(2.5)^2 = 62.5 - 31.25 = 31.25\\text{ m}$ **(1)**
**(iii) (a)**
Put $h = 30$:
$25t - 5t^2 = 30$
$t^2 - 5t + 6 = 0$
$(t - 2)(t - 3) = 0 \\Rightarrow t = 2 \\text{ or } 3$ **(1½)**
While going upward, the ball first reaches 30 m in **2 seconds**. **(½)**
**OR**
**(iii) (b)**
Put $h = 20$:
$25t - 5t^2 = 20$
$t^2 - 5t + 4 = 0$
$(t - 1)(t - 4) = 0$ **(1½)**
So the two values of t are **1 s** and **4 s**. **(½)**`,"CBSE 2024"),o(`In a pool at an aquarium, a dolphin jumps out of the water travelling at 20 cm per second. Its height h (in cm) above water level after t seconds is given by $h = 20t - 16t^2$.
(i) Find zeroes of polynomial $p(t) = 20t - 16t^2$. (1)
(ii) Describe the graph that represents $p(t)$ (opening direction and intercepts). (1)
(iii) (a) What would be the value of h at $t = \\frac32$? Interpret the result. (2)
OR
(iii) (b) How much distance has the dolphin covered before hitting the water level again? (2)`,`**(i)**
$20t - 16t^2 = 4t(5 - 4t) = 0 \\Rightarrow t = 0, \\frac54$
So the zeroes are 0 and $\\frac54$. **(1)**
**(ii)**
A downward parabola ($a = -16 < 0$) cutting the t-axis at $(0, 0)$ and $(\\frac54, 0)$, reaching its peak midway at $t = \\frac58$. **(1)**
**(iii) (a)**
At $t = \\frac32$:
$h = 20\\left(\\frac32\\right) - 16\\left(\\frac32\\right)^2 = 30 - 36 = -6\\text{ cm}$ **(1)**
Negative height means the dolphin is **6 cm below water level** after 1.5 s. **(1)**
**OR**
**(iii) (b)**
The dolphin hits water again at $t = \\frac54$ s. **(1)**
$\\text{Distance covered} = \\text{speed}\\times\\text{time} = 20\\times\\frac54 = 25\\text{ cm}$ **(1)**`,"CBSE 2023"),o(`An arch of a railway bridge built on Chenab riverbed is a parabolic arch connecting two hills at $Q(-238.5, 0)$ and $P(228.5, 0)$, with A on the y-axis, represented by $p(x) = -0.0025x^2 - 0.025x + 136$.
(i) Write the co-ordinates of point A. (1)
(ii) Find the span of the arch. (1)
(iii) (a) Write the zeroes of the polynomial using the diagram and verify the relationship for sum of zeroes. (2)
OR
(iii) (b) Find the values of $p(x)$ at $x = 100$ and $x = -100$. Are they same? (2)`,`**(i)**
Point A lies on the y-axis ($x = 0$), and $p(0) = 136$, so $A(0, 136)$. **(1)**
**(ii)**
$\\text{Span } PQ = 228.5 - (-238.5) = 467\\text{ units}$ **(1)**
**(iii) (a)**
Zeroes from the diagram: $\\alpha = -238.5$ and $\\beta = 228.5$.
$\\text{Sum} = -238.5 + 228.5 = -10$
From coefficients:
$-\\frac ba = -\\frac{-0.025}{-0.0025} = -10$
Verified. **(2)**
**OR**
**(iii) (b)**
$p(100) = -0.0025(10000) - 0.025(100) + 136 = -25 - 2.5 + 136 = 108.5$
$p(-100) = -25 + 2.5 + 136 = 113.5$ **(1½)**
No, they are not the same ($108.5 \\ne 113.5$). **(½)**`,"CBSE 2026")],revision:["Degree; linear $ax + b$, quadratic $ax^2 + bx + c$, cubic $ax^3 + \\dots$","Zero: $p(k) = 0$; linear zero $= -b/a$.","Zeros = x-coordinates where the graph meets the x-axis; degree n → at most n zeros.","Parabola: opens up if $a > 0$, down if $a < 0$; 2, 1 or 0 zeros.","Sum $-b/a$, product $c/a$; build $k[x^2 - Sx + P]$.","Symmetric expressions via sum and product.","k-problems: opposite zeros → b = 0; reciprocal zeros → c = a; one zero given → substitute."],mistakes:["Reading b and c before writing the polynomial in standard order.","Forgetting the minus sign in the sum formula.","Counting y-axis intersections or turning points as zeros.",'Writing only one polynomial without noting "or any non-zero multiple".']};export{s as default};
