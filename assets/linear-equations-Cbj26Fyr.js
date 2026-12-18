import{e as a,a as e,m as t,x as r,c as i,b as n,d as o}from"./q-D2xeCbrJ.js";const $={overview:"A linear equation in two variables, like $2x + 3y = 12$, has infinitely many solutions, and they all lie on a straight line. Two such equations together form a pair; their common solution is the point where the two lines meet. This chapter shows how to decide, just from the coefficients, whether two lines meet once, never, or everywhere, and how to find the common solution graphically and algebraically (substitution and elimination). Most marks come from turning word problems into a pair of equations.",weightage:'Unit II "Algebra" (20 marks shared). Usually one MCQ/A–R, one 2- or 3-mark algebra question, and a 3- or 5-mark word problem.',mustKnow:["General form $ax + by + c = 0$ (a, b not both zero); a solution is a pair (x, y) satisfying it; its graph is a straight line.","For $a_1x + b_1y + c_1 = 0$, $a_2x + b_2y + c_2 = 0$: compare $\\frac{a_1}{a_2}$, $\\frac{b_1}{b_2}$, $\\frac{c_1}{c_2}$ to decide intersecting / coincident / parallel.","Consistent (at least one solution) vs inconsistent (no solution); dependent (infinitely many).","Graphical method: table of values, plot, read the intersection; also finding triangles formed with the axes.","Substitution method and elimination method, with every step shown.","Word problems: ages, digits, fractions, money/costs, geometry (angles, perimeter), fixed + variable charges."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** examined are the graphical method, consistency and the algebraic conditions for the number of solutions, and the substitution and elimination methods, applied to simple situational problems. The cross-multiplication method and equations reducible to a pair of linear equations (e.g. with $\\frac1x$, $\\frac1y$ or upstream/downstream speeds) are not in the syllabus, so they are left out."},{k:"h",t:"1. Linear equations in two variables"},{k:"def",term:"Linear equation in two variables",t:"An equation that can be written as $ax + by + c = 0$, where a, b, c are real numbers and a and b are not both zero. Examples: $2x + 3y = 5$, $x - 2y - 3 = 0$, $x = 4y$."},{k:"def",term:"Solution",t:"A pair of values $x = p$, $y = q$ that makes both sides equal. Each linear equation in two variables has infinitely many solutions; when plotted, they form a straight line, and every point on the line is a solution."},{k:"def",term:"Pair of linear equations",t:"Two linear equations in the same two variables, e.g. $x + 2y - 3 = 0$ and $4x + 3y + 2 = 0$. A solution of the pair is a pair (x, y) that satisfies **both** equations: the point common to both lines."},{k:"h",t:"2. Three possibilities"},{k:"fig",fig:"lines-cases",caption:"Two lines in a plane can intersect at one point (unique solution), be parallel (no solution), or coincide (infinitely many solutions)."},{k:"table",head:["Compare the ratios","Graph","Number of solutions","Name"],rows:[["$\\dfrac{a_1}{a_2} \\ne \\dfrac{b_1}{b_2}$","intersecting lines","exactly one (unique)","consistent"],["$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}$","coincident lines","infinitely many","dependent (consistent)"],["$\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\ne \\dfrac{c_1}{c_2}$","parallel lines","none","inconsistent"]]},{k:"tip",t:'Always bring both equations to the same form ($ax + by + c = 0$ or $ax + by = c$) before reading $c_1$ and $c_2$. For the "no solution / infinitely many" decision, the signs of $c_1$, $c_2$ cancel in the ratio as long as both equations use the same form.'},{k:"h",t:"3. Graphical method"},{k:"list",ordered:!0,items:["For each equation, make a table of at least two (preferably three) points. Easy choices: x = 0 and y = 0 (the intercepts).","Plot the points on the same axes with a suitable scale and draw the two lines, extending them.","Read the point of intersection; that is the solution. If the lines are parallel, there is no solution; if they coincide, every point on the line is a solution.","For a triangle formed with an axis, find where each line meets that axis (put y = 0 for the x-axis, x = 0 for the y-axis) and the intersection point; these three points are the vertices."]},{k:"derive",title:"Worked (NCERT Example type): Akhila at the fair",steps:["Akhila took rides on the Giant Wheel and played Hoopla; she played Hoopla half as many times as she rode. Each ride costs ₹3 and each Hoopla game ₹4; she spent ₹20.","Let rides = x, Hoopla games = y. Then $y = \\frac x2$, i.e. $x - 2y = 0$; and $3x + 4y = 20$.","Table for $x - 2y = 0$: (0, 0), (2, 1). Table for $3x + 4y = 20$: (0, 5), (4, 2).","The lines meet at (4, 2): 4 rides and 2 games of Hoopla."]},{k:"h",t:"4. Substitution method"},{k:"list",ordered:!0,items:["From one equation, express one variable in terms of the other (pick the simplest, e.g. a variable with coefficient 1).","Substitute this expression into the other equation. It becomes an equation in one variable; solve it.","Substitute the value back into the expression from step 1 to get the other variable.","Verify in both original equations (worth doing in exams)."]},{k:"p",t:"If the substitution gives a true statement with no variable (like $9 = 9$), the equations have infinitely many solutions; if it gives a false statement (like $0 = 5$), they have no solution."},{k:"derive",title:"Worked: solve $7x - 15y = 2$ and $x + 2y = 3$ by substitution",steps:["From the second equation: $x = 3 - 2y$.","Substitute: $7(3 - 2y) - 15y = 2 \\Rightarrow 21 - 14y - 15y = 2 \\Rightarrow -29y = -19 \\Rightarrow y = \\frac{19}{29}$.","$x = 3 - 2\\cdot\\frac{19}{29} = \\frac{87 - 38}{29} = \\frac{49}{29}$.","Solution: $x = \\frac{49}{29}$, $y = \\frac{19}{29}$."]},{k:"h",t:"5. Elimination method"},{k:"list",ordered:!0,items:["Multiply one or both equations by suitable non-zero numbers so that the coefficients of one variable become numerically equal.","Add or subtract the equations to eliminate that variable (subtract if the equal coefficients have the same sign, add if opposite).","Solve the resulting equation in one variable.","Substitute back in either original equation to find the other variable."]},{k:"derive",title:"Worked (NCERT Example type): income and expenditure",steps:["Incomes are in the ratio 9 : 7 and expenditures in the ratio 4 : 3; each person saves ₹2000 a month.","Let incomes be 9x, 7x and expenditures 4y, 3y. Then $9x - 4y = 2000$ and $7x - 3y = 2000$.","Multiply the first by 3 and the second by 4: $27x - 12y = 6000$ and $28x - 12y = 8000$.","Subtract: $x = 2000$. Incomes: ₹18000 and ₹14000 per month."]},{k:"h",t:"6. Setting up word problems"},{k:"table",head:["Type","How to set up"],rows:[["Ages",'present ages x, y; "n years ago" → $x - n$, $y - n$; "after n years" → $x + n$, $y + n$'],["Two-digit number","tens digit x, units digit y: number $= 10x + y$; reversed $= 10y + x$"],["Fraction",'numerator x, denominator y: fraction $\\frac xy$; "add 1 to both" → $\\frac{x+1}{y+1}$'],["Costs","price of one item of each kind as x and y; total = (quantity × price) summed"],["Fixed + variable charge","fixed charge x, rate y per unit: bill $= x + (\\text{units})\\,y$"],["Geometry","supplementary: $x + y = 180°$; triangle: angles sum to 180°; rectangle: perimeter $2(l + b)$"]]},{k:"trap",t:'Write a "Let …" sentence defining x and y before forming equations, and end with a sentence answering the question asked (e.g. "The fraction is $\\frac{7}{9}$"). Both carry marks in word problems.'},{k:"hook",t:'Ratios: "All different → cross once; all same → same line; last one different → parallel, never meet".'},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**1 mark:** Compare the ratios to find whether $5x - 4y + 8 = 0$ and $7x + 6y - 9 = 0$ intersect, are parallel or coincide.","intersect, are parallel or coincide"],["**2 marks:** Find k so that $kx + 3y = k - 3$ and $12x + ky = k$ have no solution.","Find k so that $kx + 3y = k - 3$"],["**3 marks:** For which values of p and q will the pair $2x + 3y = 7$ and $(p + q)x + (2p - q)y = 21$ have infinitely many solutions?","For which values of p and q will the pair"],["**3 marks:** Is the pair $2x + y - 6 = 0$, $4x - 2y - 4 = 0$ consistent? If so, solve it graphically.","consistent? If so, solve graphically"],["**5 marks:** Draw the graphs of $x - y + 1 = 0$ and $3x + 2y - 12 = 0$. Find the vertices of the triangle formed by these lines and the x-axis, and shade the triangular region.","formed by these lines and the x-axis"],['**3 marks:** Aftab tells his daughter, "Seven years ago, I was seven times as old as you were then. Also, three years from now, I shall be three times as old as you will be." Find their present ages.',"Seven years ago, I was seven times as old"],["**3 marks:** The sum of the digits of a two-digit number is 9. Nine times this number is twice the number obtained by reversing the digits. Find the number.","Nine times this number is twice the number"],["**3 marks:** Taxi charges are a fixed charge plus a charge per km. For 10 km the charge is ₹105 and for 15 km ₹155. Find the fixed charge, the charge per km, and the fare for 25 km.","Taxi charges are a fixed charge plus a charge per km"],["**3 marks:** Places A and B are 100 km apart. Two cars start from A and B at the same time. Moving in the same direction they meet in 5 hours; moving towards each other they meet in 1 hour. Find their speeds.","Places A and B are 100 km apart"],["**3 marks:** A cricket coach buys 7 bats and 6 balls for ₹3800. Later, she buys 3 bats and 5 balls for ₹1750. Find the cost of each bat and each ball.","A cricket coach buys 7 bats and 6 balls"],["**1 mark:** If a pair of linear equations in two variables is consistent, what are the possible line types?","pair of linear equations in two variables is consistent"],["**5 marks:** Students stand equally in rows (product-cancellation $xy$ word problem).","students of a class are made to stand equally"]]}],questions:[a("Example",3,"Akhila took rides on the Giant Wheel and played Hoopla; the number of Hoopla games was half the number of rides. Each ride costs ₹3 and a game of Hoopla ₹4. She spent ₹20. Represent the situation algebraically and solve graphically.",`Let the number of rides be x and the number of Hoopla games be y.
According to the question:
$x - 2y = 0$
$3x + 4y = 20$ **(1)**
Points on the lines:
• $x - 2y = 0$: (0, 0), (2, 1)
• $3x + 4y = 20$: (0, 5), (4, 2) **(1)**
The lines meet at (4, 2).
Therefore, Akhila had 4 rides and played 2 Hoopla games. **(1)**`),a("Example 1",2,"Check graphically whether the pair $x + 3y = 6$ and $2x - 3y = 12$ is consistent. If so, solve it graphically.",`• Table for $x + 3y = 6$: (0, 2), (6, 0)
• Table for $2x - 3y = 12$: (0, −4), (3, −2) **(1)**
Plotting both lines, they meet at (6, 0).
Therefore, the pair is **consistent**, with the unique solution $x = 6$, $y = 0$. **(1)**`),a("Example",3,"Champa bought some pants and skirts. The number of skirts is two less than twice the number of pants, and also four less than four times the number of pants. Find how many of each she bought, graphically.",`Let the number of pants be x and skirts be y.
According to the question:
$y = 2x - 2$
$y = 4x - 4$ **(1)**
Points:
• First line: (1, 0), (2, 2)
• Second line: (1, 0), (2, 4) **(1)**
The lines meet at (1, 0).
Therefore, she bought 1 pant and no skirts. **(1)**`),a("Example",2,"Solve by substitution: $7x - 15y = 2$ and $x + 2y = 3$.",`From $x + 2y = 3$:
$x = 3 - 2y$
Substituting in $7x - 15y = 2$:
$21 - 29y = 2 \\Rightarrow y = \\frac{19}{29}$ **(1)**
Then:
$x = 3 - \\frac{38}{29} = \\frac{49}{29}$ **(1)**
Therefore, $x = \\frac{49}{29}$ and $y = \\frac{19}{29}$.`),a("Example",3,'Aftab tells his daughter, "Seven years ago, I was seven times as old as you were then. Also, three years from now, I shall be three times as old as you will be." Find their present ages.',`Let Aftab's present age be x years and his daughter's be y years.
Seven years ago:
$x - 7 = 7(y - 7) \\Rightarrow x - 7y = -42$ … (i)
Three years from now:
$x + 3 = 3(y + 3) \\Rightarrow x - 3y = 6$ … (ii) **(1)**
Subtracting (i) from (ii):
$4y = 48 \\Rightarrow y = 12$ **(1)**
Then:
$x = 6 + 36 = 42$
Therefore, Aftab is 42 years old and his daughter is 12. **(1)**`),a("Example",2,"In a shop, 2 pencils and 3 erasers cost ₹9 and 4 pencils and 6 erasers cost ₹18. Find the cost of each.",`Let a pencil cost ₹x and an eraser ₹y.
$2x + 3y = 9$
$4x + 6y = 18$
Substituting $x = \\frac{9 - 3y}{2}$ into the second:
$18 - 6y + 6y = 18$, i.e. $18 = 18$
This is true for all y. **(1)**
The equations are dependent: infinitely many solutions.
Therefore, the individual costs cannot be found uniquely. **(1)**`),a("Example",2,"Two rails are represented by $x + 2y - 4 = 0$ and $2x + 4y - 12 = 0$. Will the rails cross each other?",`Substituting $x = 4 - 2y$ in the second:
$8 - 4y + 4y - 12 = 0 \\Rightarrow -4 = 0$
This is false. **(1)**
So there is no solution.
Therefore, the rails are parallel and never cross. **(1)**`),a("Example",3,"The ratio of the incomes of two persons is 9 : 7 and the ratio of their expenditures is 4 : 3. If each saves ₹2000 per month, find their monthly incomes.",`Let the incomes be 9x and 7x, and the expenditures be 4y and 3y.
$9x - 4y = 2000$ … (i)
$7x - 3y = 2000$ … (ii) **(1)**
Multiplying (i) by 3 and (ii) by 4:
$27x - 12y = 6000$
$28x - 12y = 8000$
Subtracting:
$x = 2000$ **(1)**
Therefore, the monthly incomes are ₹18000 and ₹14000. **(1)**`),a("Example",3,"The sum of a two-digit number and the number obtained by reversing its digits is 66. If the digits differ by 2, find the number. How many such numbers are there?",`Let the tens digit be x and the units digit be y.
$(10x + y) + (10y + x) = 66 \\Rightarrow x + y = 6$ **(1)**
• Case $x - y = 2$: $x = 4$, $y = 2$ → 42
• Case $y - x = 2$: $x = 2$, $y = 4$ → 24 **(1½)**
Therefore, there are two such numbers: 42 and 24. **(½)**`),e("3.1 Q1 (i)",3,"10 students of Class X took part in a Mathematics quiz. If the number of girls is 4 more than the number of boys, find the number of boys and girls who took part, graphically.",`Let the number of boys be x and girls be y.
$x + y = 10$
$y - x = 4$ **(1)**
Points:
• $x + y = 10$: (0, 10), (5, 5), (10, 0)
• $y = x + 4$: (0, 4), (2, 6), (3, 7) **(1)**
The lines meet at (3, 7).
Therefore, 3 boys and 7 girls took part. **(1)**`),e("3.1 Q1 (ii)",3,"5 pencils and 7 pens together cost ₹50, whereas 7 pencils and 5 pens together cost ₹46. Find the cost of one pencil and one pen, graphically.",`Let a pencil cost ₹x and a pen ₹y.
$5x + 7y = 50$
$7x + 5y = 46$ **(1)**
Points:
• First line: (3, 5), (10, 0)
• Second line: (3, 5), (8, −2) **(1)**
The lines meet at (3, 5).
Therefore, a pencil costs ₹3 and a pen ₹5. **(1)**`),e("3.1 Q2 (i)",1,"Compare the ratios to find whether $5x - 4y + 8 = 0$ and $7x + 6y - 9 = 0$ intersect, are parallel or coincide.",`Comparing the ratios:
$\\frac57 \\ne \\frac{-4}{6}$
Therefore, the lines **intersect** at a point.`),e("3.1 Q2 (ii)",1,"Compare the ratios for $9x + 3y + 12 = 0$ and $18x + 6y + 24 = 0$.",`Comparing the ratios:
$\\frac9{18} = \\frac36 = \\frac{12}{24} = \\frac12$
Therefore, the lines are **coincident**.`),e("3.1 Q2 (iii)",1,"Compare the ratios for $6x - 3y + 10 = 0$ and $2x - y + 9 = 0$.",`Comparing the ratios:
$\\frac62 = \\frac{-3}{-1} = 3 \\ne \\frac{10}{9}$
Therefore, the lines are **parallel**.`),e("3.1 Q3 (i)",1,"Is the pair $3x + 2y = 5$; $2x - 3y = 7$ consistent or inconsistent?",`Comparing the ratios:
$\\frac32 \\ne \\frac2{-3}$
Unique solution, so the pair is **consistent**.`),e("3.1 Q3 (ii)",1,"Is the pair $2x - 3y = 8$; $4x - 6y = 9$ consistent or inconsistent?",`Comparing the ratios:
$\\frac24 = \\frac{-3}{-6} = \\frac12 \\ne \\frac89$
The lines are parallel, so the pair is **inconsistent**.`),e("3.1 Q3 (iii)",1,"Is the pair $\\frac32x + \\frac53y = 7$; $9x - 10y = 14$ consistent or inconsistent?",`Comparing the ratios:
$\\frac{a_1}{a_2} = \\frac{3/2}{9} = \\frac16$
$\\frac{b_1}{b_2} = \\frac{5/3}{-10} = -\\frac16$
These are unequal, so there is a unique solution: **consistent**.`),e("3.1 Q3 (iv)",1,"Is the pair $5x - 3y = 11$; $-10x + 6y = -22$ consistent or inconsistent?",`Comparing the ratios:
$\\frac{5}{-10} = \\frac{-3}{6} = \\frac{11}{-22} = -\\frac12$
Coincident, infinitely many solutions: **consistent**.`),e("3.1 Q3 (v)",1,"Is the pair $\\frac43x + 2y = 8$; $2x + 3y = 12$ consistent or inconsistent?",`Comparing the ratios:
$\\frac{a_1}{a_2} = \\frac{4/3}{2} = \\frac23$
$\\frac{b_1}{b_2} = \\frac23$
$\\frac{c_1}{c_2} = \\frac8{12} = \\frac23$
Coincident, so the pair is **consistent** (infinitely many solutions).`),e("3.1 Q4 (i)",2,"Is $x + y = 5$, $2x + 2y = 10$ consistent? If so, obtain the solution graphically.",`Comparing the ratios:
$\\frac12 = \\frac12 = \\frac5{10}$
Coincident, so the pair is consistent. **(1)**
Both lines pass through (0, 5), (5, 0), (2, 3).
Every point on the line, i.e. every (x, 5 − x), is a solution: infinitely many. **(1)**`),e("3.1 Q4 (ii)",2,"Is $x - y = 8$, $3x - 3y = 16$ consistent?",`Comparing the ratios:
$\\frac13 = \\frac{-1}{-3} = \\frac13 \\ne \\frac8{16} = \\frac12$
Parallel lines, so the pair is **inconsistent**, with no solution.`),e("3.1 Q4 (iii)",3,"Is $2x + y - 6 = 0$, $4x - 2y - 4 = 0$ consistent? If so, solve graphically.",`Comparing the ratios:
$\\frac24 \\ne \\frac1{-2}$
So the pair is consistent, with a unique solution. **(1)**
• $2x + y = 6$: (0, 6), (3, 0), (2, 2)
• $4x - 2y = 4$: (0, −2), (1, 0), (2, 2) **(1)**
They meet at (2, 2).
Therefore, $x = 2$, $y = 2$. **(1)**`),e("3.1 Q4 (iv)",2,"Is $2x - 2y - 2 = 0$, $4x - 4y - 5 = 0$ consistent?",`Comparing the ratios:
$\\frac24 = \\frac{-2}{-4} = \\frac12 \\ne \\frac{-2}{-5} = \\frac25$
Parallel, so the pair is **inconsistent**.`),e("3.1 Q5",3,"Half the perimeter of a rectangular garden, whose length is 4 m more than its width, is 36 m. Find the dimensions of the garden.",`Let the length be l m and the width be w m.
$l + w = 36$ … (i)
$l - w = 4$ … (ii) **(1)**
Adding (i) and (ii):
$2l = 40 \\Rightarrow l = 20$
$w = 16$
(Graphically the lines meet at (20, 16).) **(1½)**
Therefore, the length is 20 m and the width is 16 m. **(½)**`),e("3.1 Q6",3,"Given the linear equation $2x + 3y - 8 = 0$, write another linear equation in two variables such that the pair is (i) intersecting (ii) parallel (iii) coincident.",`**(i) Intersecting:** need $\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$, e.g.
$3x + 2y - 7 = 0$ **(1)**
**(ii) Parallel:** need $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$, e.g.
$4x + 6y - 12 = 0$ (ratios 2, 2, 1.5) **(1)**
**(iii) Coincident:** need all equal, e.g.
$6x + 9y - 24 = 0$ (ratios all 3) **(1)**`,{tip:"Many answers are possible; show the ratio check for the one you write."}),e("3.1 Q7",5,"Draw the graphs of $x - y + 1 = 0$ and $3x + 2y - 12 = 0$. Find the coordinates of the vertices of the triangle formed by these lines and the x-axis, and shade the triangular region.",`• $x - y + 1 = 0$: (0, 1), (−1, 0), (2, 3) **(1)**
• $3x + 2y - 12 = 0$: (0, 6), (4, 0), (2, 3) **(1)**
Plot both lines; they meet at (2, 3). **(1)**
They meet the x-axis at (−1, 0) and (4, 0). **(1)**
Therefore, the vertices of the triangle are (−1, 0), (4, 0), (2, 3); shade the region bounded by them. **(1)**
(Its area is $\\frac12\\times5\\times3 = 7.5$ sq units.)`),e("3.2 Q1 (i)",2,"Solve by substitution: $x + y = 14$, $x - y = 4$.",`From the first equation:
$x = 14 - y$
Substituting in the second:
$14 - 2y = 4 \\Rightarrow y = 5$
$x = 9$
Therefore, $x = 9$ and $y = 5$.`),e("3.2 Q1 (ii)",2,"Solve by substitution: $s - t = 3$, $\\frac s3 + \\frac t2 = 6$.",`From the first equation:
$s = t + 3$
Substituting in the second:
$\\frac{t + 3}3 + \\frac t2 = 6$
$2t + 6 + 3t = 36 \\Rightarrow t = 6$
$s = 9$
Therefore, $s = 9$ and $t = 6$.`),e("3.2 Q1 (iii)",2,"Solve by substitution: $3x - y = 3$, $9x - 3y = 9$.",`From the first equation:
$y = 3x - 3$
Substituting in the second:
$9x - 3(3x - 3) = 9 \\Rightarrow 9 = 9$
This is always true.
Therefore, there are infinitely many solutions: $y = 3x - 3$ for any x (e.g. (1, 0), (2, 3)).`),e("3.2 Q1 (iv)",2,"Solve by substitution: $0.2x + 0.3y = 1.3$, $0.4x + 0.5y = 2.3$.",`Multiplying both equations by 10:
$2x + 3y = 13$
$4x + 5y = 23$
From the first:
$x = \\frac{13 - 3y}2$
Substituting in the second:
$2(13 - 3y) + 5y = 23 \\Rightarrow 26 - y = 23 \\Rightarrow y = 3$
$x = 2$
Therefore, $x = 2$ and $y = 3$.`),e("3.2 Q1 (v)",2,"Solve by substitution: $\\sqrt2x + \\sqrt3y = 0$, $\\sqrt3x - \\sqrt8y = 0$.",`From the first equation:
$x = -\\frac{\\sqrt3}{\\sqrt2}y$
Substituting in the second:
$\\sqrt3\\left(-\\frac{\\sqrt3}{\\sqrt2}y\\right) - 2\\sqrt2y = 0$
$-\\left(\\frac3{\\sqrt2} + 2\\sqrt2\\right)y = 0 \\Rightarrow y = 0$
$x = 0$
Therefore, $x = 0$ and $y = 0$.`),e("3.2 Q1 (vi)",2,"Solve by substitution: $\\frac{3x}2 - \\frac{5y}3 = -2$, $\\frac x3 + \\frac y2 = \\frac{13}6$.",`Clearing fractions:
$9x - 10y = -12$
$2x + 3y = 13$
From the second:
$x = \\frac{13 - 3y}2$
Substituting in the first:
$\\frac{9(13 - 3y)}2 - 10y = -12$
$117 - 47y = -24 \\Rightarrow y = 3$
$x = 2$
Therefore, $x = 2$ and $y = 3$.`),e("3.2 Q2",3,"Solve $2x + 3y = 11$ and $2x - 4y = -24$, and hence find m for which $y = mx + 3$.",`From the first equation:
$2x = 11 - 3y$
Substituting in the second:
$11 - 3y - 4y = -24 \\Rightarrow y = 5$
$2x = -4 \\Rightarrow x = -2$ **(2)**
Substituting in $y = mx + 3$:
$5 = m(-2) + 3 \\Rightarrow m = -1$ **(1)**
Therefore, $x = -2$, $y = 5$ and $m = -1$.`,{value:-1}),e("3.2 Q3 (i)",2,"The difference between two numbers is 26 and one number is three times the other. Find them.",`Let the two numbers be $x$ and $y$ ($x > y$). Then:
$x - y = 26$
$x = 3y$ **(1)**
Substitute $x = 3y$:
$3y - y = 26 \\Rightarrow 2y = 26 \\Rightarrow y = 13$
$x = 3(13) = 39$
Hence, the two numbers are 39 and 13. **(1)**`),e("3.2 Q3 (ii)",2,"The larger of two supplementary angles exceeds the smaller by 18°. Find them.",`Let the larger angle be x° and the smaller y°.
$x + y = 180$
$x - y = 18$
Substituting $x = 18 + y$:
$2y = 162 \\Rightarrow y = 81$
$x = 99$
Therefore, the angles are 99° and 81°.`),e("3.2 Q3 (iii)",3,"A cricket coach buys 7 bats and 6 balls for ₹3800. Later, she buys 3 bats and 5 balls for ₹1750. Find the cost of each bat and each ball.",`Let a bat cost ₹x and a ball ₹y.
$7x + 6y = 3800$
$3x + 5y = 1750$ **(1)**
From the second:
$x = \\frac{1750 - 5y}3$
Substituting in the first:
$\\frac{7(1750 - 5y)}3 + 6y = 3800$
$12250 - 35y + 18y = 11400 \\Rightarrow y = 50$ **(1½)**
$x = \\frac{1750 - 250}3 = 500$
Therefore, a bat costs ₹500 and a ball ₹50. **(½)**`),e("3.2 Q3 (iv)",3,"Taxi charges are a fixed charge plus a charge per km. For 10 km the charge is ₹105 and for 15 km ₹155. Find the fixed charge, the charge per km, and the fare for 25 km.",`Let the fixed charge be ₹$x$ and the charge per km be ₹$y$.
$x + 10y = 105$
$x + 15y = 155$ **(1)**
From the first:
$x = 105 - 10y$
Substituting in the second:
$105 + 5y = 155 \\Rightarrow y = 10$
$x = 5$
Thus, the fixed charge is ₹5 and the charge per km is ₹10. **(1)**
Fare for 25 km:
$5 + 25\\times10 = 255$
Therefore, the fare for 25 km is ₹255. **(1)**`,{value:255}),e("3.2 Q3 (v)",3,"A fraction becomes $\\frac9{11}$ if 2 is added to both the numerator and the denominator. If 3 is added to both, it becomes $\\frac56$. Find the fraction.",`Let the fraction be $\\frac xy$.
$\\frac{x + 2}{y + 2} = \\frac9{11} \\Rightarrow 11x - 9y = -4$
$\\frac{x + 3}{y + 3} = \\frac56 \\Rightarrow 6x - 5y = -3$ **(1)**
From the second:
$x = \\frac{5y - 3}6$
Substituting in the first:
$\\frac{11(5y - 3)}6 - 9y = -4$
$55y - 33 - 54y = -24 \\Rightarrow y = 9$
$x = 7$ **(1½)**
Therefore, the fraction is $\\frac79$. **(½)**`),e("3.2 Q3 (vi)",3,"Five years hence, the age of Jacob will be three times that of his son. Five years ago, Jacob's age was seven times that of his son. What are their present ages?",`Let Jacob's present age be x years and his son's be y years.
Five years hence:
$x + 5 = 3(y + 5) \\Rightarrow x - 3y = 10$
Five years ago:
$x - 5 = 7(y - 5) \\Rightarrow x - 7y = -30$ **(1)**
From the first:
$x = 10 + 3y$
Substituting in the second:
$10 - 4y = -30 \\Rightarrow y = 10$
$x = 40$ **(1½)**
Therefore, Jacob is 40 years and his son is 10 years old. **(½)**`),e("3.3 Q1 (i)",2,"Solve by elimination and by substitution: $x + y = 5$, $2x - 3y = 4$.",`**By elimination:** multiply the first equation by 3 and add.
$3x + 3y = 15$
$2x - 3y = 4$
$5x = 19 \\Rightarrow x = \\frac{19}5$
$y = 5 - \\frac{19}5 = \\frac65$
**By substitution:** this gives the same.
$y = 5 - x$
$2x - 15 + 3x = 4$
Therefore, $x = \\frac{19}5$ and $y = \\frac65$.`),e("3.3 Q1 (ii)",2,"Solve by elimination: $3x + 4y = 10$, $2x - 2y = 2$.",`Multiply the second equation by 2:
$4x - 4y = 4$
Add to the first:
$7x = 14 \\Rightarrow x = 2$ **(1)**
Substitute $x = 2$ into $2x - 2y = 2$:
$4 - 2y = 2 \\Rightarrow y = 1$
Hence, $x = 2$, $y = 1$. **(1)**`),e("3.3 Q1 (iii)",2,"Solve by elimination: $3x - 5y - 4 = 0$, $9x = 2y + 7$.",`Writing the equations in standard form:
$3x - 5y = 4$
$9x - 2y = 7$
Multiplying the first by 3:
$9x - 15y = 12$
Subtracting:
$-13y = 5 \\Rightarrow y = -\\frac5{13}$
Then:
$3x = 4 + 5y = 4 - \\frac{25}{13} = \\frac{27}{13} \\Rightarrow x = \\frac9{13}$
Therefore, $x = \\frac9{13}$ and $y = -\\frac5{13}$.`),e("3.3 Q1 (iv)",2,"Solve by elimination: $\\frac x2 + \\frac{2y}3 = -1$, $x - \\frac y3 = 3$.",`Multiplying the first equation by 6 and the second by 3:
$3x + 4y = -6$
$3x - y = 9$
Subtracting:
$5y = -15 \\Rightarrow y = -3$
$3x = 9 - 3 = 6 \\Rightarrow x = 2$
Therefore, $x = 2$ and $y = -3$.`),e("3.3 Q2 (i)",3,"If we add 1 to the numerator and subtract 1 from the denominator, a fraction reduces to 1. It becomes $\\frac12$ if we only add 1 to the denominator. What is the fraction?",`Let the fraction be $\\frac xy$. Then:
$\\frac{x + 1}{y - 1} = 1 \\Rightarrow x - y = -2$
$\\frac x{y + 1} = \\frac12 \\Rightarrow 2x - y = 1$ **(1)**
Subtracting the first from the second:
$x = 3$
Substituting back gives $y = 5$. **(1½)**
Hence, the fraction is $\\frac35$. **(½)**`),e("3.3 Q2 (ii)",3,"Five years ago, Nuri was thrice as old as Sonu. Ten years later, Nuri will be twice as old as Sonu. How old are they?",`Let Nuri's present age be x years and Sonu's be y years.
Five years ago:
$x - 5 = 3(y - 5) \\Rightarrow x - 3y = -10$
Ten years later:
$x + 10 = 2(y + 10) \\Rightarrow x - 2y = 10$ **(1)**
Subtracting:
$y = 20$
$x = 50$ **(1½)**
Therefore, Nuri is 50 years and Sonu is 20 years old. **(½)**`),e("3.3 Q2 (iii)",3,"The sum of the digits of a two-digit number is 9. Nine times this number is twice the number obtained by reversing the digits. Find the number.",`Let the tens digit be x and the units digit be y.
$x + y = 9$
$9(10x + y) = 2(10y + x) \\Rightarrow 88x = 11y \\Rightarrow y = 8x$ **(1½)**
Substituting $y = 8x$:
$9x = 9 \\Rightarrow x = 1$, $y = 8$ **(1)**
Therefore, the number is **18**. **(½)**`,{value:18}),e("3.3 Q2 (iv)",3,"Meena withdrew ₹2000 from a bank and received only ₹50 and ₹100 notes, 25 notes in all. How many notes of each kind did she receive?",`Let Meena receive $x$ notes of ₹50 and $y$ notes of ₹100.
$x + y = 25$
$50x + 100y = 2000 \\Rightarrow x + 2y = 40$ **(1)**
Subtracting the first from the second:
$y = 15$
$x = 25 - 15 = 10$ **(1½)**
Hence, she received 10 notes of ₹50 and 15 notes of ₹100. **(½)**`),e("3.3 Q2 (v)",3,"A lending library has a fixed charge for the first three days and an additional charge for each day thereafter. Saritha paid ₹27 for a book kept for seven days, while Susy paid ₹21 for a book kept for five days. Find the fixed charge and the charge for each extra day.",`Let the fixed charge be ₹x and the extra charge be ₹y per day.
$x + 4y = 27$
$x + 2y = 21$ **(1)**
Subtracting:
$2y = 6 \\Rightarrow y = 3$
$x = 15$ **(1½)**
Therefore, the fixed charge is ₹15 and the charge is ₹3 per extra day. **(½)**`),t("The pair $x = a$ and $y = b$ graphically represents lines which are",["parallel","intersecting at (b, a)","coincident","intersecting at (a, b)"],"intersecting at (a, b)",`$x = a$ is vertical and $y = b$ horizontal; they meet at (a, b).
Therefore, the answer is **(d)** intersecting at (a, b).`,"Exemplar-style"),t("For what value of k do the equations $3x - y + 8 = 0$ and $6x - ky = -16$ represent coincident lines?",["$\\frac12$","$-\\frac12$","2","−2"],"2",`Coincident lines need $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$.
Write the second as $6x - ky + 16 = 0$:
$\\frac36 = \\frac{-1}{-k} = \\frac8{16} = \\frac12$
$\\frac1k = \\frac12 \\Rightarrow k = 2$
Therefore, the answer is **(c)** 2.`,"Exemplar-style"),t("If the lines $3x + 2ky = 2$ and $2x + 5y + 1 = 0$ are parallel, then k is",["$\\frac54$","$\\frac25$","$\\frac{15}4$","$\\frac32$"],"$\\frac{15}4$",`Parallel lines need $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$.
$\\frac32 = \\frac{2k}5 \\Rightarrow 4k = 15 \\Rightarrow k = \\frac{15}4$
Therefore, the answer is **(c)** $\\frac{15}4$.`,"Exemplar-style"),t("The value of c for which $cx - y = 2$ and $6x - 2y = 3$ have infinitely many solutions is",["3","−3","−12","no value"],"no value",`Need:
$\\frac c6 = \\frac{-1}{-2} = \\frac23$
But $\\frac12 \\ne \\frac23$, so this is impossible.
Therefore, the answer is **(d)** no value.`,"Exemplar-style"),t("One equation of a pair of dependent linear equations is $-5x + 7y = 2$. The second could be",["$10x + 14y + 4 = 0$","$-10x - 14y + 4 = 0$","$-10x + 14y + 4 = 0$","$10x - 14y = -4$"],"$10x - 14y = -4$",`Dependent (coincident) lines need $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$, i.e. the second equation is a **multiple** of the first.
$-5x + 7y = 2$ times $(-2)$:
$10x - 14y = -4$ ✓
Therefore, the answer is **(d)** $10x - 14y = -4$.`,"Exemplar-style"),r(2,"Do the equations $x + 2y - 3 = 0$ and $2x + 4y - 6 = 0$ have a unique solution? Justify.",`No.
$\\frac12 = \\frac24 = \\frac{-3}{-6}$
So the lines coincide and there are infinitely many solutions.`),r(3,"For which values of p and q will the pair $2x + 3y = 7$ and $(p + q)x + (2p - q)y = 21$ have infinitely many solutions?",`For infinitely many solutions:
$\\frac2{p + q} = \\frac3{2p - q} = \\frac7{21} = \\frac13$ **(1)**
So:
$p + q = 6$
$2p - q = 9$ **(1)**
Adding:
$3p = 15 \\Rightarrow p = 5$, $q = 1$ **(1)**
Therefore, p = 5 and q = 1.`),r(3,"For which values of a and b does the pair $x + 2y = 1$ and $(a - b)x + (a + b)y = a + b - 2$ have infinitely many solutions?",`For infinitely many solutions:
$\\frac1{a - b} = \\frac2{a + b} = \\frac1{a + b - 2}$ **(1)**
From the last two:
$2(a + b - 2) = a + b \\Rightarrow a + b = 4$
From the first two:
$a + b = 2(a - b) \\Rightarrow a = 3b$ **(1)**
Then:
$4b = 4 \\Rightarrow b = 1$, $a = 3$ **(1)**
Therefore, a = 3 and b = 1.`),t("The pair of equations $x + 2y + 5 = 0$ and $-3x - 6y + 1 = 0$ has",["a unique solution","exactly two solutions","infinitely many solutions","no solution"],"no solution",`$\\frac{a_1}{a_2} = \\frac1{-3}$
$\\frac{b_1}{b_2} = \\frac2{-6} = -\\frac13$
$\\frac{c_1}{c_2} = \\frac51 = 5$
$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$ → the lines are **parallel** → **no solution**.
Therefore, the answer is **(d)** no solution.`),t("If $x = a$, $y = b$ is the solution of $x - y = 2$ and $x + y = 4$, then a and b are",["3, 5","5, 3","3, 1","−1, −3"],"3, 1",`Add the equations:
$2x = 6 \\Rightarrow x = 3$
$y = 4 - 3 = 1$
So $a = 3$, $b = 1$. (Check: $3 - 1 = 2$ ✓.)
Therefore, the answer is **(c)** 3, 1.`),t("The lines $2x + 3y = 9$ and $4x + 6y = 18$ are",["intersecting","parallel","coincident","perpendicular"],"coincident",`$\\frac24 = \\frac36 = \\frac9{18} = \\frac12$
All three ratios are equal, so the lines are **coincident** (the second is just double the first).
Therefore, the answer is **(c)** coincident.`),t("The value of k for which $kx + 2y = 5$ and $3x + y = 1$ have a unique solution is",["any k except 6","6 only","−6","no value"],"any k except 6",`A unique solution needs $\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$ (the lines cross).
$\\frac k3 \\ne \\frac21 \\Rightarrow k \\ne 6$
So **any k except 6** works.
Therefore, the answer is **(a)** any k except 6.`),t("A pair of linear equations which has a unique solution $x = 2$, $y = -3$ is",["$x + y = -1$; $2x - 3y = -5$","$2x + 5y = -11$; $4x + 10y = -22$","$2x - y = 1$; $3x + 2y = 0$","$x - 4y - 14 = 0$; $5x - y - 13 = 0$"],"$x - 4y - 14 = 0$; $5x - y - 13 = 0$",`Check: $2 + 12 - 14 = 0$ and $10 + 3 - 13 = 0$.
The ratios $\\frac15 \\ne \\frac{-4}{-1}$ make it unique. (Option b is dependent.)
Therefore, the answer is **(d)** $x - 4y - 14 = 0$; $5x - y - 13 = 0$.`),i("The pair $2x + 3y = 5$ and $4x + 6y = 15$ has no solution.","For no solution, $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$.",0,`• **Assertion:** $\\frac24 = \\frac36 = \\frac12 \\ne \\frac5{15}$. A is **true**.
• **Reason:** R is the correct condition, so R is **true** and explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),i("$x + y = 4$ and $x - y = 2$ intersect at (3, 1).","Two lines with $\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$ intersect at exactly one point.",1,`• **Assertion:** A is **true**; it is shown by solving (adding gives x = 3).
• **Reason:** R is **true**; it explains why there is one point, but not why it is (3, 1).
Therefore, the answer is **(b)** Both A and R are true but R is not the correct explanation of A.`),i("A pair of linear equations always has a solution.","Parallel lines never meet.",3,`• **Assertion:** A is **false** (parallel lines give no solution).
• **Reason:** R is **true**.
Therefore, the answer is **(d)** A is false but R is true.`),n(2,"Find k so that $kx + 3y = k - 3$ and $12x + ky = k$ have no solution.",`For no solution, we need:
$\\frac k{12} = \\frac3k \\ne \\frac{k - 3}{k}$ **(½)**
$k^2 = 36 \\Rightarrow k = \\pm6$ **(½)**
• $k = 6$: $\\frac3k = \\frac12$, $\\frac{k - 3}k = \\frac12$: equal, so infinitely many (reject).
• $k = -6$: $\\frac3k = -\\frac12$, $\\frac{k - 3}k = \\frac32$: unequal. **(½)**
Hence $k = -6$. **(½)**`,{value:-6,tip:"Always check the third ratio; that is the mark most students lose."}),n(2,"Solve $37x + 43y = 123$ and $43x + 37y = 117$.",`Adding the equations:
$80x + 80y = 240 \\Rightarrow x + y = 3$
Subtracting:
$-6x + 6y = 6 \\Rightarrow y - x = 1$ **(1)**
So $y = 2$, $x = 1$. **(1)**`,{tip:"When the coefficients are swapped, add and subtract the equations."}),n(3,"The sum of the numerator and denominator of a fraction is 12. If 1 is added to both, the fraction becomes $\\frac34$. Find the fraction.",`Let the fraction be $\\frac xy$.
$x + y = 12$
$\\frac{x + 1}{y + 1} = \\frac34 \\Rightarrow 4x - 3y = -1$ **(1)**
Substituting $y = 12 - x$:
$4x - 36 + 3x = -1 \\Rightarrow x = 5$, $y = 7$ **(1½)**
Therefore, the fraction is $\\frac57$. **(½)**`),n(3,"A and B each have some money. If A gives ₹30 to B, then B will have twice the money left with A. If B gives ₹10 to A, then A will have thrice as much as B is left with. How much money does each have?",`Let A have ₹x and B have ₹y. **(½)**
First condition:
$y + 30 = 2(x - 30) \\Rightarrow 2x - y = 90$
Second condition:
$x + 10 = 3(y - 10) \\Rightarrow x - 3y = -40$ **(1)**
From the first, $y = 2x - 90$. Substitute:
$x - 3(2x - 90) = -40 \\Rightarrow -5x + 270 = -40 \\Rightarrow x = 62$ **(1)**
$y = 124 - 90 = 34$
Therefore, A has ₹62 and B has ₹34. **(½)**`,{tip:"Money that changes hands is subtracted from the giver and added to the receiver in the same equation."}),n(3,"In a △ABC, ∠C = 3∠B = 2(∠A + ∠B). Find the three angles.",`Let ∠A = x and ∠B = y. Then ∠C = 3y, and:
$3y = 2(x + y) \\Rightarrow 2x - y = 0$ **(1)**
Using the angle sum property:
$x + y + 3y = 180 \\Rightarrow x + 4y = 180$ **(1)**
Substituting $y = 2x$:
$9x = 180 \\Rightarrow x = 20$
Therefore, ∠A = 20°, ∠B = 40°, ∠C = 120°. **(1)**`),n(5,"Solve graphically: $2x - y = 2$ and $4x - y = 4$. Also find the coordinates of the points where the lines meet the y-axis, and the area of the triangle formed by the lines and the y-axis.",`• Line 1: (0, −2), (1, 0), (2, 2)
• Line 2: (0, −4), (1, 0), (2, 4) **(2)**
They intersect at (1, 0), so $x = 1$, $y = 0$. **(1)**
y-intercepts: (0, −2) and (0, −4). **(1)**
Triangle (1, 0), (0, −2), (0, −4): base on the y-axis = 2, height = 1.
$\\text{Area} = \\frac12\\times2\\times1 = 1\\text{ sq unit}$ **(1)**`),n(5,"A shopkeeper sells a saree at 8% profit and a sweater at 10% discount, getting ₹1008. If she had sold the saree at 10% profit and the sweater at 8% discount, she would have got ₹1028. Find the cost price of the saree and the list price of the sweater.",`Let the cost price of the saree be ₹x and the list price of the sweater be ₹y.
$1.08x + 0.9y = 1008$
$1.10x + 0.92y = 1028$ **(1)**
Multiplying by 100:
$108x + 90y = 100800 \\Rightarrow 6x + 5y = 5600$
$110x + 92y = 102800 \\Rightarrow 55x + 46y = 51400$ **(1)**
From the first:
$x = \\frac{5600 - 5y}6$
Then:
$55(5600 - 5y) + 276y = 308400$
$308000 - 275y + 276y = 308400 \\Rightarrow y = 400$ **(2)**
$x = \\frac{5600 - 2000}6 = 600$
Therefore, the saree's CP is ₹600 and the sweater's LP is ₹400. **(1)**`),o(`Two schools P and Q want to award prizes for "Honesty" and "Punctuality". Both schools give ₹x for each honesty prize and ₹y for each punctuality prize. P awards 3 honesty and 2 punctuality prizes for ₹1200; Q awards 4 honesty and 1 punctuality prize for ₹1200.
(i) Write the pair of equations. (1)
(ii) Find x and y. (2)
(iii) What would 2 honesty and 2 punctuality prizes cost? (1)`,`**(i)**
$3x + 2y = 1200$
$4x + y = 1200$
**(ii)**
From the second:
$y = 1200 - 4x$
Substituting in the first:
$3x + 2400 - 8x = 1200 \\Rightarrow x = 240$
$y = 240$
**(iii)**
$2(240) + 2(240) = 960$
Therefore, the cost is ₹960.`),o(`A test has some 2-mark and some 3-mark questions, 25 questions in all and 60 marks in total.
(i) Form the equations. (1)
(ii) How many 3-mark questions are there? (2)
(iii) If 2 more 3-mark questions were added (and nothing removed), what would the new total be? (1)`,`**(i)** Let there be x two-markers and y three-markers.
$x + y = 25$
$2x + 3y = 60$
**(ii)**
$2(25 - y) + 3y = 60 \\Rightarrow y = 10$
(and x = 15)
Therefore, there are 10 three-mark questions.
**(iii)**
$60 + 2\\times3 = 66$
Therefore, the new total would be 66 marks.`),n(3,"Places A and B are 100 km apart on a straight highway. One car starts from A and another from B at the same time. If they travel in the same direction, they meet after 5 hours; if they travel towards each other, they meet after 1 hour. Find the speeds of the two cars.",`Let the car from A travel at x km/h and the car from B at y km/h.
For the car from A to catch up when both go the same way, $x > y$. **(½)**
**Same direction:** in 5 hours the car from A gains the 100 km gap, so:
$5x - 5y = 100 \\Rightarrow x - y = 20$ **(1)**
**Towards each other:** in 1 hour they cover 100 km together, so:
$x + y = 100$ **(½)**
Adding:
$2x = 120 \\Rightarrow x = 60$
$y = 40$ **(½)**
Therefore, the car from A travels at 60 km/h and the car from B at 40 km/h. **(½)**`,{tip:"Same direction → difference of speeds closes the gap; opposite directions → sum of speeds."}),{...n(3,"Solve the system of linear equations graphically: $x = 4$ and $3x - 2y = 6$.",`• Table for $x = 4$: (4, 0), (4, 3), (4, −2) — a vertical line parallel to the y-axis. **(1)**
• Table for $3x - 2y = 6$: (0, −3), (2, 0), (4, 3). **(1)**
Plotting both lines, they intersect at (4, 3).
Hence, $x = 4$, $y = 3$. **(1)**`),src:"CBSE 2026"},t("If a pair of linear equations in two variables is consistent, then the lines represented by the two equations are",["always intersecting","parallel to each other","always coincident","intersecting or coincident"],"intersecting or coincident",`A consistent pair has at least one solution, so the lines either intersect at one point or coincide.
Therefore, the answer is **(d)** intersecting or coincident.`,"CBSE 2024 (also 2025)"),t("The pair of linear equations $y = 0$ and $y = -7$ has",["a unique solution","two solutions","infinitely many solutions","no solution"],"no solution",`$y = 0$ (the x-axis) and $y = -7$ are two distinct horizontal lines parallel to each other, so they never intersect and have **no solution**.
Therefore, the answer is **(d)** no solution.`,"CBSE 2024"),t("The line represented by the equation $x - y = 0$ is",["parallel to the x-axis","parallel to the y-axis","passing through the origin","passing through (3, 2)"],"passing through the origin",`Putting $x = 0$, $y = 0$:
$0 - 0 = 0$
So the line $y = x$ passes through the origin $(0, 0)$.
Therefore, the answer is **(c)** passing through the origin.`,"CBSE 2025"),t("The equation of a line parallel to the x-axis and at a distance of 3 units below the x-axis is",["$x = 3$","$x = -3$","$y = -3$","$y = 3$"],"$y = -3$",`A line parallel to the x-axis has equation $y = k$.
Being 3 units below the x-axis gives $y = -3$.
Therefore, the answer is **(c)** $y = -3$.`,"CBSE 2025"),t("If $x = 1$ and $y = 2$ is a solution of the pair of linear equations $2x - 3y + a = 0$ and $2x + 3y - b = 0$, then",["$a = 2b$","$2a = b$","$a + 2b = 0$","$2a + b = 0$"],"$2a = b$",`Substituting $x = 1$, $y = 2$:
• First equation: $2 - 6 + a = 0 \\Rightarrow a = 4$
• Second equation: $2 + 6 - b = 0 \\Rightarrow b = 8$
Hence $2a = b$.
Therefore, the answer is **(b)** $2a = b$.`,"CBSE 2025"),t("The pair of equations $ax + 2y = 9$ and $3x + by = 18$ represent parallel lines, where a and b are integers, if",["$a = b$","$3a = 2b$","$2a = 3b$","$ab = 6$"],"$ab = 6$",`For parallel lines, $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}$.
$\\frac{a}{3} = \\frac{2}{b} \\ne \\frac{9}{18} \\Rightarrow ab = 6$
(with $a \\ne \\frac{3}{2}$, which holds since $a$ is an integer)
Therefore, the answer is **(d)** $ab = 6$.`,"CBSE 2023"),i("The system of linear equations $3x - 5y + 7 = 0$ and $-6x + 10y + 14 = 0$ is inconsistent.","When two linear equations do not have a unique solution, they always represent parallel lines.",2,`• **Assertion:** $\\frac{3}{-6} = \\frac{-5}{10} = -\\frac{1}{2} \\ne \\frac{7}{14} = \\frac{1}{2}$, so the lines are parallel and the system is inconsistent. A is **true**.
• **Reason:** a pair without a unique solution can also be coincident. R is **false**.
Therefore, the answer is **(c)** A is true but R is false.`,"CBSE 2026"),i("The pair of linear equations $px + 3y + 59 = 0$ and $2x + 6y + 118 = 0$ will have infinitely many solutions if $p = 1$.","If the pair of linear equations $px + 3y + 19 = 0$ and $2x + 6y + 157 = 0$ has a unique solution, then $p \\ne 1$.",1,`• **Assertion:** for the first pair, $\\frac{p}{2} = \\frac{3}{6} = \\frac{59}{118} = \\frac{1}{2} \\Rightarrow p = 1$. A is **true**.
• **Reason:** for the second pair, $\\frac{p}{2} \\ne \\frac{3}{6} \\Rightarrow p \\ne 1$ gives a unique solution. R is **true**.
• Since R refers to a different pair, it does not explain A.
Therefore, the answer is **(b)** Both A and R are true but R is not the correct explanation of A.`,"CBSE 2025"),t("If $ax + by = a^2 - b^2$ and $bx + ay = 0$ (with $a + b \\ne 0$), then the value of $x + y$ is",["$a^2 - b^2$","$a + b$","$a - b$","$a^2 + b^2$"],"$a - b$",`Adding the two equations:
$(a + b)x + (a + b)y = a^2 - b^2$
Factoring the RHS:
$(a + b)(x + y) = (a + b)(a - b) \\Rightarrow x + y = a - b$
Therefore, the answer is **(c)** $a - b$.`,"CBSE 2024 (also 2023)"),t("If $2x + 3y = 15$ and $3x + 2y = 25$, then the value of $x - y$ is",["−10","8","10","−8"],"10",`Subtracting the first equation from the second:
$(3x + 2y) - (2x + 3y) = 25 - 15 \\Rightarrow x - y = 10$
Therefore, the answer is **(c)** 10.`,"CBSE 2023"),{...n(5,"Vijay invested certain amounts of money in two schemes A and B, which offer interest at the rate of 8% per annum and 9% per annum, respectively. He received ₹1,860 as the total annual interest. However, had he interchanged the amounts of investments in the two schemes, he would have received ₹20 more as annual interest. How much money did he invest in each scheme?",`Let Vijay invest ₹$x$ in scheme A and ₹$y$ in scheme B. **(½)**
From the given conditions:
$\\frac{8x}{100} + \\frac{9y}{100} = 1860 \\Rightarrow 8x + 9y = 186000$ … (i)
$\\frac{9x}{100} + \\frac{8y}{100} = 1880 \\Rightarrow 9x + 8y = 188000$ … (ii) **(1½)**
Adding the two equations:
$17(x + y) = 374000 \\Rightarrow x + y = 22000$ … (iii) **(1)**
Subtracting the first from the second:
$x - y = 2000$ … (iv) **(1)**
Adding these:
$2x = 24000 \\Rightarrow x = 12000$
$y = 10000$
Thus, Vijay invested ₹12,000 in scheme A and ₹10,000 in scheme B. **(1)**`),src:"CBSE 2025"},{...n(5,"A bag contains some red and blue balls. Ten percent of the red balls, when added to twenty percent of the blue balls, give a total of 24. If three times the number of red balls exceeds the number of blue balls by 20, find the number of red and blue balls.",`Let the number of red balls be x and blue balls be y. **(½)**
According to the question:
$\\frac{10}{100}x + \\frac{20}{100}y = 24 \\Rightarrow x + 2y = 240$
$3x - y = 20$ **(1½)**
From the second equation:
$y = 3x - 20$ **(½)**
Substituting into the first:
$x + 2(3x - 20) = 240 \\Rightarrow 7x - 40 = 240 \\Rightarrow 7x = 280 \\Rightarrow x = 40$ **(1½)**
$y = 3(40) - 20 = 100$
Hence, there are 40 red balls and 100 blue balls. **(1)**`),src:"CBSE 2025"},{...n(5,"The students of a class are made to stand equally in rows. If 3 students are extra in each row, there would be 1 row less. If 3 students are less in a row, there would be 2 more rows. Find the number of students in the class.",`Let the number of rows be x and the number of students in each row be y.
Total students $= xy$. **(½)**
**Case 1:**
$(y + 3)(x - 1) = xy \\Rightarrow xy - y + 3x - 3 = xy \\Rightarrow 3x - y = 3$ **(1½)**
**Case 2:**
$(y - 3)(x + 2) = xy \\Rightarrow xy + 2y - 3x - 6 = xy \\Rightarrow -3x + 2y = 6$ **(1½)**
Adding the two equations:
$y = 9$
Substituting back:
$3x - 9 = 3 \\Rightarrow x = 4$ **(1)**
$\\text{Total number of students} = 4\\times9 = 36$ **(½)**
Therefore, there are 36 students in the class.`,{value:36}),src:"CBSE 2025 (also 2024)"},{...n(5,"Tara scored 40 marks in a test, getting 3 marks for each right answer and losing 1 mark for each wrong answer. Had 4 marks been awarded for each correct answer and 2 marks been deducted for each wrong answer, then Tara would have scored 50 marks. Assuming that Tara attempted all questions, find the total number of questions in the test.",`Let the number of right answers be x and wrong answers be y. **(½)**
According to the question:
$3x - y = 40$
$4x - 2y = 50 \\Rightarrow 2x - y = 25$ **(1½)**
Subtracting the second equation from the first:
$(3x - y) - (2x - y) = 40 - 25 \\Rightarrow x = 15$ **(1½)**
Substituting $x = 15$:
$3(15) - y = 40 \\Rightarrow y = 5$ **(1)**
$\\text{Total number of questions} = x + y = 15 + 5 = 20$ **(½)**
Therefore, there are 20 questions in the test.`,{value:20}),src:"CBSE 2024"},{...n(5,"If three times the greater of two numbers is divided by the smaller one, we get 4 as the quotient and 3 as the remainder. Also, if seven times the smaller number is divided by the greater one, we get 5 as the quotient and 1 as the remainder. Find the numbers.",`Let the greater number be x and the smaller number be y. **(½)**
Using Dividend $= \\text{Divisor}\\times\\text{Quotient} + \\text{Remainder}$:
$3x = 4y + 3 \\Rightarrow 3x - 4y = 3$
$7y = 5x + 1 \\Rightarrow 5x - 7y = -1$ **(1½)**
Multiply the first by 5 and the second by 3:
$15x - 20y = 15$
$15x - 21y = -3$ **(1)**
Subtracting gives $y = 18$. Then:
$3x = 4(18) + 3 = 75 \\Rightarrow x = 25$ **(1½)**
Hence, the two numbers are 25 and 18. **(½)**`),src:"CBSE 2024"},{...n(5,"The perimeter of an isosceles triangle is 32 cm. If each equal side is $\\frac56$-th of the base, find the area of the triangle.",`Let each equal side be x cm and the base be y cm. Then:
$2x + y = 32$
$x = \\frac56 y$ **(1½)**
Substituting $x = \\frac56 y$:
$2\\left(\\frac56 y\\right) + y = 32 \\Rightarrow \\frac83 y = 32 \\Rightarrow y = 12\\text{ cm}$
$x = \\frac56(12) = 10\\text{ cm}$ **(1½)**
The altitude to the base bisects the base into $6$ cm and $6$ cm, so:
$h = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\text{ cm}$ **(1)**
Using Area $= \\frac12\\times\\text{base}\\times\\text{height}$:
$\\text{Area of the triangle} = \\frac12\\times12\\times8 = 48\\text{ cm}^2$ **(1)**
Therefore, the area of the triangle is $48\\text{ cm}^2$.`,{value:48}),src:"CBSE 2025"},{...n(3,"In a class test, Veer scored 6 more than twice as many marks as Kevin scored. If one of them had scored 4 more marks, their total score would have been 40. Find the marks obtained by Veer and Kevin.",`Let Kevin’s marks be x and Veer’s marks be y. Then:
$y = 2x + 6$
$(x + y) + 4 = 40 \\Rightarrow x + y = 36$ **(1)**
Substitute $y = 2x + 6$:
$x + (2x + 6) = 36 \\Rightarrow 3x = 30 \\Rightarrow x = 10$ **(1)**
$y = 2(10) + 6 = 26$
Therefore, Veer scored 26 marks and Kevin scored 10 marks. **(1)**`),src:"CBSE 2026"}],revision:["$ax + by + c = 0$; graph is a line; infinitely many solutions.","Ratio test: $\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$ unique; all equal: infinitely many; last unequal: none.","Consistent = at least one solution; inconsistent = none.","Graphical: tables (intercepts), plot, intersection; triangle with an axis.","Substitution: isolate, substitute, solve, back-substitute. Elimination: equalise coefficients, add/subtract.","$0 = 0$ type result → infinitely many; $0 = 5$ type → none.",'Word problems: "Let …", two equations, solve, answer sentence.'],mistakes:['Not checking the third ratio in "no solution" k-questions.',"Mixing forms ($ax + by = c$ vs $ax + by + c = 0$) when reading $c_1, c_2$.","Wrong digit setup: number is $10x + y$, not $x + y$.","Age problems: forgetting to add/subtract the years for BOTH people.","Graphs without a table of values or labels: marks are given for the table and the plotted points."]};export{$ as default};
