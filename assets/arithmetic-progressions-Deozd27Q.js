import{e as a,a as e,m as t,x as s,c as r,b as n,d as i}from"./q-D2xeCbrJ.js";const o={overview:"An arithmetic progression (AP) is a list of numbers in which each term is obtained by adding the same fixed number, the common difference d, to the previous term: salaries with fixed annual increments, taxi fares per kilometre, rows of seats. This chapter gives formulas for any term ($a_n$) and for the sum of the first n terms ($S_n$), and uses them in many real-life problems.",weightage:'Unit II "Algebra" (20 marks shared). AP almost always has an MCQ, a 2- or 3-mark question on $a_n$ or $S_n$, and often a case study or 5-mark question.',mustKnow:["Definition of an AP, first term a, common difference $d = a_{k+1} - a_k$ (can be positive, negative or zero).","Checking whether a list is an AP (constant differences).","General term $a_n = a + (n - 1)d$; nth term from the end $= l - (n - 1)d$.","Sum $S_n = \\frac n2[2a + (n - 1)d] = \\frac n2(a + l)$, with its derivation.","$a_n = S_n - S_{n-1}$; finding a, d from given terms or sums.","Three terms in AP: $a - d$, $a$, $a + d$; arithmetic mean $b = \\frac{a + c}2$.","Real-life problems: salaries, savings, prizes, penalties, logs, potato race."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** examined are the nth term and the sum of the first n terms of an AP (with their derivations) and their use in daily-life problems, i.e. NCERT Exercises 5.1–5.3. NCERT marks Exercise 5.4 as optional and not from the examination point of view; its questions are kept at the end of the NCERT set as extra practice only."},{k:"h",t:"1. Arithmetic progressions"},{k:"def",term:"Arithmetic progression",t:"A list of numbers in which each term (except the first) is obtained by adding a fixed number to the preceding term. The fixed number is the common difference d."},{k:"p",t:"General form: $a, a + d, a + 2d, a + 3d, \\dots$ Examples: 1, 2, 3, 4, … (d = 1); 100, 70, 40, 10, … (d = −30); 3, 3, 3, … (d = 0); −1.0, −1.5, −2.0, … (d = −0.5)."},{k:"p",t:"A **finite AP** has a last term (e.g. the heights of 10 students arranged in an AP); an **infinite AP** goes on for ever. To test whether a list is an AP, find $a_2 - a_1$, $a_3 - a_2$, $a_4 - a_3$, … If all differences are equal, it is an AP."},{k:"trap",t:"One equal pair of differences is not enough: 1, 1, 2, 3, 5 has $a_2 - a_1 = 0$ but $a_3 - a_2 = 1$. Check every consecutive difference you are given."},{k:"h",t:"2. The nth term"},{k:"derive",title:"Why $a_n = a + (n - 1)d$",steps:["$a_1 = a$, $a_2 = a + d$, $a_3 = a + 2d$, $a_4 = a + 3d$.","Each step adds one more d; the nth term has had $(n - 1)$ d's added.","So $a_n = a + (n - 1)d$. It is also called the general term."]},{k:"formulas",rows:[["a_n = a + (n-1)d","nth term"],["d = a_n - a_{n-1}","common difference"],["n = \\dfrac{l - a}{d} + 1","number of terms in a finite AP with last term l"],["a_n \\text{ from end} = l - (n - 1)d","nth term from the last term"]]},{k:"derive",title:"Worked: is 301 a term of 5, 11, 17, 23, …?",steps:["$a = 5$, $d = 6$. If 301 is the nth term, $5 + (n - 1)6 = 301 \\Rightarrow n - 1 = \\frac{296}6 = \\frac{148}3$.","n is not a whole number, so 301 is **not** a term of this AP."]},{k:"h",t:"3. Sum of the first n terms"},{k:"p",t:"The story goes that young Gauss added 1 + 2 + … + 100 in seconds: he paired the first and last terms (1 + 100), the second and second-last (2 + 99), and so on, each pair making 101. With 50 pairs, the sum is 5050. The same idea works for any AP."},{k:"derive",title:"Derivation of $S_n$",steps:["Write the sum forwards: $S = a + (a + d) + (a + 2d) + \\dots + [a + (n - 1)d]$.","Write it backwards: $S = [a + (n - 1)d] + [a + (n - 2)d] + \\dots + a$.","Add term by term: each pair sums to $2a + (n - 1)d$, and there are n pairs: $2S = n[2a + (n - 1)d]$.","So $S_n = \\frac n2[2a + (n - 1)d]$. Since $a + (n - 1)d = l$ (the last term), also $S_n = \\frac n2(a + l)$."]},{k:"formulas",rows:[["S_n = \\dfrac n2[2a + (n-1)d]","sum of the first n terms"],["S_n = \\dfrac n2(a + l)","when the last term l is known"],["a_n = S_n - S_{n-1}","nth term from the sums"],["1 + 2 + \\dots + n = \\dfrac{n(n+1)}2","sum of the first n natural numbers"],["1 + 3 + 5 + \\dots + (2n - 1) = n^2","sum of the first n odd numbers"]]},{k:"tip",t:"If $S_n$ is given as a formula like $S_n = 3n^2 + 5n$, then $a = S_1$, $a_2 = S_2 - S_1$, $d = a_2 - a_1$, and $a_n = S_n - S_{n-1}$. A quadratic $S_n = pn^2 + qn$ always means an AP with $d = 2p$."},{k:"h",t:"4. Useful techniques"},{k:"list",items:["**Three numbers in AP:** take $a - d$, $a$, $a + d$ (their sum is $3a$). Four numbers: $a - 3d, a - d, a + d, a + 3d$ (common difference 2d).","**Arithmetic mean:** if a, b, c are in AP, $b = \\frac{a + c}2$, i.e. $2b = a + c$.","Adding, subtracting, multiplying or dividing every term by the same non-zero number keeps an AP an AP.","**Two given terms** $a_p$ and $a_q$: subtract to get $(p - q)d$, then find a.","**Sum of multiples:** multiples of k between A and B form an AP with d = k; find the first, the last and n."]},{k:"derive",title:"Worked: how many terms of 24, 21, 18, … give a sum of 78?",steps:["$a = 24$, $d = -3$: $\\frac n2[48 - 3(n - 1)] = 78 \\Rightarrow n(51 - 3n) = 156 \\Rightarrow n^2 - 17n + 52 = 0$.","$(n - 4)(n - 13) = 0$: $n = 4$ or $n = 13$. Both are valid: the terms from the 5th to the 13th add up to 0."]},{k:"hook",t:'nth term "a plus (n−1) d"; sum "n by 2, first plus last". Find n first: "last minus first, over d, plus one".'},{k:"h",t:"Question types and the formula to reach for"},{k:"table",head:["Asked","Use"],rows:[["A particular term","$a_n = a + (n - 1)d$"],["How many terms / which term is X","Put $a_n = X$ and solve for n; n must be a natural number"],["Term from the end","$l - (n - 1)d$"],["Sum of n terms","$S_n = \\frac n2[2a + (n - 1)d] = \\frac n2(a + l)$"],["$S_n$ given as an expression in n","$a_n = S_n - S_{n-1}$; $a = S_1$"],["Three numbers in AP with a given sum","Take $a - d,\\ a,\\ a + d$"]]},{k:"derive",title:"Worked: counting terms",steps:["How many two-digit numbers are divisible by 3?","AP: 12, 15, …, 99 with a = 12, d = 3.","$99 = 12 + (n - 1)3 \\Rightarrow n - 1 = 29 \\Rightarrow n = 30$."]},{k:"derive",title:"Worked: nth term from the sum",steps:["If $S_n = 4n - n^2$, find the first term, the common difference and $a_n$.","$a_1 = S_1 = 3$; $S_2 = 4$, so $a_2 = 4 - 3 = 1$ and $d = -2$.","$a_n = S_n - S_{n-1} = (4n - n^2) - [4(n - 1) - (n - 1)^2] = 5 - 2n$. Check: $a_1 = 3$. ✓"]},{k:"derive",title:"Worked: three numbers in AP",steps:["Three numbers in AP have sum 15 and product 80. Find them.","Let them be $a - d, a, a + d$: sum $3a = 15 \\Rightarrow a = 5$.","$(5 - d)\\cdot5\\cdot(5 + d) = 80 \\Rightarrow 25 - d^2 = 16 \\Rightarrow d = \\pm3$.","The numbers are 2, 5, 8 (or 8, 5, 2)."]},{k:"derive",title:"Worked: sum of multiples",steps:["Find the sum of the first 15 multiples of 8.","8, 16, …, 120: a = 8, l = 8 × 15 = 120, n = 15.","$S_{15} = \\frac{15}2(8 + 120) = 15\\times64 = 960$."]},{k:"trap",t:"If solving for n gives a fraction or a negative number, X is NOT a term of the AP: say so in words. In word problems (savings, logs in rows, instalments), check whether the question asks for a term ($a_n$) or a total ($S_n$)."},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**2 marks:** Which term of the AP 21, 18, 15, … is −81? Is any term 0?","Which term of the AP 21, 18, 15"],["**2 marks:** Find the 20th term from the last term of the AP 3, 8, 13, …, 253.","Find the 20th term from the last term"],["**2 marks:** How many three-digit numbers are divisible by 7?","How many three-digit numbers are divisible by 7"],["**3 marks:** How many terms of the AP 9, 17, 25, … must be taken to give a sum of 636?","must be taken to give a sum of 636"],["**3 marks:** Find the sum of all two-digit odd positive numbers.","Find the sum of all two-digit odd positive numbers"],["**3 marks:** If the sum of the first n terms of an AP is $4n^2 + 2n$, find the AP and its 20th term.","find the AP and its 20th term"],["**3 marks:** The sum of the 4th and 8th terms of an AP is 24 and the sum of the 6th and 10th terms is 44. Find the first three terms.","The sum of the 4th and 8th terms of an AP is 24"],["**5 marks:** A manufacturer of TV sets produced 600 sets in the third year and 700 sets in the seventh year. If production increases uniformly, find the production in the 1st year, in the 10th year, and in the first 7 years.","A manufacturer of TV sets produced 600 sets"],["**5 marks:** An AP consists of 37 terms. The sum of the three middle-most terms is 225 and the sum of the last three terms is 429. Find the AP.","An AP consists of 37 terms"],["**1 mark:** If k + 2, 4k − 6 and 3k − 2 are three consecutive terms of an AP, find k.","are three consecutive terms of an AP, then k is"],["**1 mark:** Three numbers in AP have the sum 30; find the middle term.","Three numbers in AP have the sum 30"],["**5 marks:** Sum of first six terms is 42 and $a_{10} : a_{30} = 1 : 3$; find the first and 13th terms.","The sum of the first six terms of an arithmetic progression is 42"],["**3 marks:** If $S_m = S_n$ ($m \\ne n$), prove that $S_{m+n} = 0$.","sum of the first $m$ terms of an AP is the same"]]}],questions:[a("Example",2,"Find the 10th term of the AP 2, 7, 12, …",`Here:
• First term, $a = 2$
• Common difference, $d = 5$
Using $a_n = a + (n - 1)d$:
$a_{10} = 2 + 9\\times5 = 47$
Therefore, the 10th term is 47.`,{value:47}),a("Example",2,"Which term of the AP 21, 18, 15, … is −81? Is any term 0?",`Here a = 21 and d = −3.
**Is −81 a term?**
Using $a_n = a + (n - 1)d$:
$21 + (n - 1)(-3) = -81$
$n - 1 = 34$
$n = 35$ **(1)**
**Is any term 0?**
$21 - 3(n - 1) = 0$
$n = 8$ **(1)**
Therefore, −81 is the 35th term, and yes, the 8th term is 0.`),a("Example",2,"Determine the AP whose 3rd term is 5 and 7th term is 9.",`Let the first term be a and the common difference be d.
Using $a_n = a + (n - 1)d$:
$a + 2d = 5$ … (i)
$a + 6d = 9$ … (ii)
Subtracting (i) from (ii):
$4d = 4$
$d = 1$, $a = 3$
Therefore, the AP is 3, 4, 5, 6, …`),a("Example",2,"How many two-digit numbers are divisible by 3?",`The two-digit numbers divisible by 3 are 12, 15, …, 99, an AP with a = 12, d = 3 and last term 99.
Using $n = \\frac{l - a}{d} + 1$:
$n = \\frac{99 - 12}3 + 1 = 30$
Therefore, 30 two-digit numbers are divisible by 3.`,{value:30}),a("Example",2,"Find the 11th term from the last term (towards the first term) of the AP 10, 7, 4, …, −62.",`From the end, the AP is −62, −59, …
• First term, a = −62
• Common difference, d = 3
Using $a_n = a + (n - 1)d$:
$\\text{11th term} = -62 + 10\\times3 = -32$
Therefore, the 11th term from the last term is −32.`,{value:-32}),a("Example",3,"Find the sum of the first 22 terms of the AP 8, 3, −2, …",`Here:
• First term, $a = 8$
• Common difference, $d = -5$ **(1)**
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$S_{22} = 11[16 + 21(-5)]$
$= 11(16 - 105)$
$= 11\\times(-89) = -979$ **(2)**
Therefore, the sum of the first 22 terms is −979.`,{value:-979}),a("Example",3,"How many terms of the AP 24, 21, 18, … must be taken so that their sum is 78?",`Here a = 24 and d = −3. Let n terms be taken.
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$\\frac n2[48 - 3(n - 1)] = 78$
$n^2 - 17n + 52 = 0$ **(1½)**
Factorising:
$(n - 4)(n - 13) = 0$
$n = 4$ or $n = 13$ **(1)**
Both answers are valid (terms 5 to 13 add to 0). **(½)**
Therefore, 4 terms or 13 terms must be taken.`),a("Example",3,"If the sum of the first 14 terms of an AP is 1050 and its first term is 10, find the 20th term.",`**Given:** $S_{14} = 1050$ and a = 10.
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$7(20 + 13d) = 1050$
$13d = 130$
$d = 10$ **(2)**
Using $a_n = a + (n - 1)d$:
$a_{20} = 10 + 19\\times10 = 200$ **(1)**
Therefore, the 20th term is 200.`,{value:200}),e("5.1 Q1 (i)",2,"The taxi fare is ₹15 for the first km and ₹8 for each additional km. Does the list of fares after each km form an AP? Why?",`Fares: 15, 23, 31, 39, …
• Each fare is ₹8 more than the previous.
Therefore, it is an **AP** with d = 8.`),e("5.1 Q1 (ii)",2,"A vacuum pump removes $\\frac14$ of the air remaining in a cylinder each time. Does the amount of air left after each step form an AP?",`If the air is x, the amounts left are:
$x, \\frac34x, \\frac9{16}x, \\dots$
• Differences: $-\\frac x4$ and $-\\frac{3x}{16}$, which are not equal.
Therefore, it is **not an AP**.`),e("5.1 Q1 (iii)",2,"Digging a well costs ₹150 for the first metre and rises by ₹50 for each subsequent metre. Does the cost after each metre form an AP?",`Costs: 150, 200, 250, 300, …
• The difference is constant, 50.
Therefore, it is an **AP**.`),e("5.1 Q1 (iv)",2,"₹10000 is deposited at 8% per annum compound interest. Does the amount at the end of each year form an AP?",`Amounts: 10000(1.08), 10000(1.08)², 10000(1.08)³, …
• The differences grow each year.
Therefore, it is **not an AP**.`),e("5.1 Q2",2,"Write the first four terms of the AP when: (i) a = 10, d = 10 (ii) a = −2, d = 0 (iii) a = 4, d = −3 (iv) a = −1, d = ½ (v) a = −1.25, d = −0.25.",`**(i)** 10, 20, 30, 40
**(ii)** −2, −2, −2, −2
**(iii)** 4, 1, −2, −5
**(iv)** −1, −½, 0, ½
**(v)** −1.25, −1.50, −1.75, −2.00`),e("5.1 Q3",2,"Write the first term and the common difference: (i) 3, 1, −1, −3, … (ii) −5, −1, 3, 7, … (iii) $\\frac13, \\frac53, \\frac93, \\frac{13}3$, … (iv) 0.6, 1.7, 2.8, 3.9, …",`**(i)** a = 3, d = −2
**(ii)** a = −5, d = 4
**(iii)** a = $\\frac13$, d = $\\frac43$
**(iv)** a = 0.6, d = 1.1`),e("5.1 Q4 (i)–(v)",3,"Which are APs? For those that are, give d and the next three terms: (i) 2, 4, 8, 16, … (ii) 2, $\\frac52$, 3, $\\frac72$, … (iii) −1.2, −3.2, −5.2, −7.2, … (iv) −10, −6, −2, 2, … (v) 3, $3 + \\sqrt2$, $3 + 2\\sqrt2$, $3 + 3\\sqrt2$, …",`(i) Differences 2, 4, 8: not an AP.
(ii) AP, d = ½: 4, $\\frac92$, 5.
(iii) AP, d = −2: −9.2, −11.2, −13.2.
(iv) AP, d = 4: 6, 10, 14.
(v) AP, d = $\\sqrt2$: $3 + 4\\sqrt2$, $3 + 5\\sqrt2$, $3 + 6\\sqrt2$.`),e("5.1 Q4 (vi)–(x)",3,"Which are APs? For those that are, give d and the next three terms: (vi) 0.2, 0.22, 0.222, 0.2222, … (vii) 0, −4, −8, −12, … (viii) $-\\frac12, -\\frac12, -\\frac12, -\\frac12$, … (ix) 1, 3, 9, 27, … (x) a, 2a, 3a, 4a, …",`(vi) Differences 0.02, 0.002: not an AP.
(vii) AP, d = −4: −16, −20, −24.
(viii) AP, d = 0: −½, −½, −½.
(ix) Differences 2, 6, 18: not an AP.
(x) AP, d = a: 5a, 6a, 7a.`),e("5.1 Q4 (xi)–(xv)",3,"Which are APs? For those that are, give d and the next three terms: (xi) a, a², a³, a⁴, … (xii) $\\sqrt2, \\sqrt8, \\sqrt{18}, \\sqrt{32}$, … (xiii) $\\sqrt3, \\sqrt6, \\sqrt9, \\sqrt{12}$, … (xiv) 1², 3², 5², 7², … (xv) 1², 5², 7², 73, …",`(xi) Not an AP in general (differences $a^2 - a$, $a^3 - a^2$ differ).
(xii) $= \\sqrt2, 2\\sqrt2, 3\\sqrt2, 4\\sqrt2$: AP, d = $\\sqrt2$: $\\sqrt{50}, \\sqrt{72}, \\sqrt{98}$.
(xiii) $\\sqrt6 - \\sqrt3 \\ne \\sqrt9 - \\sqrt6$: not an AP.
(xiv) 1, 9, 25, 49: differences 8, 16, 24: not an AP.
(xv) 1, 25, 49, 73: AP, d = 24: 97, 121, 145.`),e("5.2 Q1",3,"Fill in the blanks (a first term, d common difference, $a_n$ nth term): (i) a = 7, d = 3, n = 8, $a_n$ = ? (ii) a = −18, n = 10, $a_n$ = 0, d = ? (iii) d = −3, n = 18, $a_n$ = −5, a = ? (iv) a = −18.9, d = 2.5, $a_n$ = 3.6, n = ? (v) a = 3.5, d = 0, n = 105, $a_n$ = ?",`Using $a_n = a + (n - 1)d$:
**(i)**
$a_n = 7 + 7\\times3 = 28$
**(ii)**
$0 = -18 + 9d \\Rightarrow d = 2$
**(iii)**
$-5 = a + 17(-3) \\Rightarrow a = 46$
**(iv)**
$3.6 = -18.9 + (n - 1)2.5$
$n - 1 = 9 \\Rightarrow n = 10$
**(v)**
$a_n = 3.5$ (all terms equal).`),e("5.2 Q2 (i)",1,"The 30th term of the AP 10, 7, 4, … is (A) 97 (B) 77 (C) −77 (D) −87.",`Here a = 10 and d = −3.
Using $a_n = a + (n - 1)d$:
$a_{30} = 10 + 29(-3) = -77$
Therefore, the answer is **(C)** −77.`,{value:-77}),e("5.2 Q2 (ii)",1,"The 11th term of the AP −3, $-\\frac12$, 2, … is (A) 28 (B) 22 (C) −38 (D) $-48\\frac12$.",`Here a = −3 and d = $\\frac52$.
Using $a_n = a + (n - 1)d$:
$a_{11} = -3 + 10\\times\\frac52 = 22$
Therefore, the answer is **(B)** 22.`,{value:22}),e("5.2 Q3",3,"Find the missing terms in the APs: (i) 2, __, 26 (ii) __, 13, __, 3 (iii) 5, __, __, $9\\frac12$ (iv) −4, __, __, __, __, 6 (v) __, 38, __, __, __, −22.",`Using $a_n = a + (n - 1)d$:
**(i)** 2, __, 26
$2 + 2d = 26 \\Rightarrow d = 12$
Missing term: **14**.
**(ii)** __, 13, __, 3
$a + d = 13$, $a + 3d = 3$
$d = -5$, $a = 18$
AP: **18**, 13, **8**, 3.
**(iii)** 5, __, __, $9\\frac12$
$5 + 3d = 9.5 \\Rightarrow d = 1.5$
Missing terms: **6.5, 8**.
**(iv)** −4, __, __, __, __, 6
$-4 + 5d = 6 \\Rightarrow d = 2$
Missing terms: **−2, 0, 2, 4**.
**(v)** __, 38, __, __, __, −22
$a + d = 38$, $a + 5d = -22$
$d = -15$, $a = 53$
AP: **53**, 38, **23, 8, −7**, −22.`),e("5.2 Q4",2,"Which term of the AP 3, 8, 13, 18, … is 78?",`Here a = 3 and d = 5.
Using $a_n = a + (n - 1)d$:
$3 + (n - 1)5 = 78$
$n - 1 = 15$
$n = 16$
Therefore, 78 is the 16th term.`,{value:16}),e("5.2 Q5 (i)",2,"Find the number of terms in the AP 7, 13, 19, …, 205.",`Here a = 7, d = 6 and the last term is 205.
Using $a_n = a + (n - 1)d$:
$205 = 7 + (n - 1)6$
$n - 1 = 33$
$n = 34$
Therefore, the AP has 34 terms.`,{value:34}),e("5.2 Q5 (ii)",2,"Find the number of terms in the AP 18, $15\\frac12$, 13, …, −47.",`Here a = 18 and d = −2.5.
Using $a_n = a + (n - 1)d$:
$-47 = 18 + (n - 1)(-2.5)$
$n - 1 = 26$
$n = 27$
Therefore, the AP has 27 terms.`,{value:27}),e("5.2 Q6",2,"Check whether −150 is a term of the AP 11, 8, 5, 2, …",`Here a = 11 and d = −3. Let −150 be the nth term.
Using $a_n = a + (n - 1)d$:
$11 + (n - 1)(-3) = -150$
$n - 1 = \\frac{161}3$, which is not a whole number.
Therefore, −150 is **not** a term of the AP.`),e("5.2 Q7",2,"Find the 31st term of an AP whose 11th term is 38 and 16th term is 73.",`Using $a_n = a + (n - 1)d$:
$a + 10d = 38$ … (i)
$a + 15d = 73$ … (ii)
Solving (i) and (ii):
$d = 7$, $a = -32$ **(1)**
$a_{31} = -32 + 30\\times7 = 178$ **(1)**
Therefore, the 31st term is 178.`,{value:178}),e("5.2 Q8",2,"An AP has 50 terms. Its 3rd term is 12 and its last term is 106. Find the 29th term.",`Using $a_n = a + (n - 1)d$:
$a + 2d = 12$ … (i)
$a + 49d = 106$ … (ii)
Solving (i) and (ii):
$d = 2$, $a = 8$ **(1)**
$a_{29} = 8 + 28\\times2 = 64$ **(1)**
Therefore, the 29th term is 64.`,{value:64}),e("5.2 Q9",2,"The 3rd and 9th terms of an AP are 4 and −8. Which term is zero?",`Using $a_n = a + (n - 1)d$:
$a + 2d = 4$ … (i)
$a + 8d = -8$ … (ii)
Solving (i) and (ii):
$d = -2$, $a = 8$ **(1)**
For the zero term:
$8 + (n - 1)(-2) = 0$
$n = 5$ **(1)**
Therefore, the 5th term is zero.`,{value:5}),e("5.2 Q10",2,"The 17th term of an AP exceeds its 10th term by 7. Find the common difference.",`Using $a_n = a + (n - 1)d$:
$(a + 16d) - (a + 9d) = 7$
$7d = 7$
$d = 1$
Therefore, the common difference is 1.`,{value:1}),e("5.2 Q11",2,"Which term of the AP 3, 15, 27, 39, … will be 132 more than its 54th term?",`Here a = 3 and d = 12.
$a_{54} = 3 + 53\\times12 = 639$
Required term $= 771$ **(1)**
Using $a_n = a + (n - 1)d$:
$3 + (n - 1)12 = 771$
$n - 1 = 64$
$n = 65$ **(1)**
(Shortcut: 132 = 11 × 12, so it is 11 terms later: 54 + 11 = 65.)
Therefore, the 65th term is 132 more than the 54th term.`,{value:65}),e("5.2 Q12",2,"Two APs have the same common difference. The difference between their 100th terms is 100. What is the difference between their 1000th terms?",`Let the first terms be a and b, with the same common difference d.
Difference of the 100th terms:
$(a + 99d) - (b + 99d) = a - b = 100$
Difference of the 1000th terms:
$(a + 999d) - (b + 999d) = a - b = 100$
Therefore, the 1000th terms differ by 100.`,{value:100}),e("5.2 Q13",2,"How many three-digit numbers are divisible by 7?",`The three-digit numbers divisible by 7 are 105, 112, …, 994.
Using $n = \\frac{l - a}{d} + 1$:
$n = \\frac{994 - 105}7 + 1 = 127 + 1 = 128$
Therefore, 128 three-digit numbers are divisible by 7.`,{value:128}),e("5.2 Q14",2,"How many multiples of 4 lie between 10 and 250?",`The multiples of 4 between 10 and 250 are 12, 16, …, 248.
Using $n = \\frac{l - a}{d} + 1$:
$n = \\frac{248 - 12}4 + 1 = 60$
Therefore, 60 multiples of 4 lie between 10 and 250.`,{value:60}),e("5.2 Q15",2,"For what value of n are the nth terms of 63, 65, 67, … and 3, 10, 17, … equal?",`Using $a_n = a + (n - 1)d$ for both APs:
$63 + 2(n - 1) = 3 + 7(n - 1)$
$60 = 5(n - 1)$
$n = 13$
Therefore, the 13th terms are equal.`,{value:13}),e("5.2 Q16",2,"Determine the AP whose third term is 16 and whose 7th term exceeds the 5th term by 12.",`Let the first term be a and the common difference be d.
Since $a_7 - a_5 = 12$:
$2d = 12 \\Rightarrow d = 6$
Since $a_3 = 16$:
$a + 12 = 16 \\Rightarrow a = 4$
Therefore, the AP is 4, 10, 16, 22, …`),e("5.2 Q17",2,"Find the 20th term from the last term of the AP 3, 8, 13, …, 253.",`Here:
• Last term, $l = 253$
• Common difference, $d = 8 - 3 = 5$ **(1)**
Using the nth term from the end $= l - (n - 1)d$:
$\\text{20th term from the end} = l - (20 - 1)d$
$= 253 - 19\\times5 = 253 - 95 = 158$
Hence, the 20th term from the last term is **158**. **(1)**`,{value:158}),e("5.2 Q18",3,"The sum of the 4th and 8th terms of an AP is 24 and the sum of the 6th and 10th terms is 44. Find the first three terms.",`Using $a_n = a + (n - 1)d$:
$2a + 10d = 24$ … (i)
$2a + 14d = 44$ … (ii) **(1)**
Subtracting (i) from (ii):
$4d = 20 \\Rightarrow d = 5$
$2a = -26 \\Rightarrow a = -13$ **(1)**
Therefore, the first three terms are −13, −8, −3. **(1)**`),e("5.2 Q19",2,"Subba Rao started work in 1995 at an annual salary of ₹5000 with an increment of ₹200 each year. In which year did his income reach ₹7000?",`The salaries form an AP with a = 5000 and d = 200.
Using $a_n = a + (n - 1)d$:
$5000 + (n - 1)200 = 7000$
$n = 11$ **(1)**
The 11th year is 1995 + 10 = 2005.
Therefore, his income reached ₹7000 in **2005**. **(1)**`,{value:2005}),e("5.2 Q20",2,"Ramkali saved ₹5 in the first week of a year and increased her weekly savings by ₹1.75. If in the nth week her savings were ₹20.75, find n.",`The savings form an AP with a = 5 and d = 1.75.
Using $a_n = a + (n - 1)d$:
$5 + (n - 1)1.75 = 20.75$
$n - 1 = 9$
$n = 10$
Therefore, n = 10.`,{value:10}),e("5.3 Q1 (i)",2,"Find the sum of 2, 7, 12, … to 10 terms.",`Here a = 2, d = 5, n = 10.
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$S_{10} = 5[4 + 9\\times5]$
$= 5\\times49 = 245$
Therefore, the sum is 245.`,{value:245}),e("5.3 Q1 (ii)",2,"Find the sum of −37, −33, −29, … to 12 terms.",`Here a = −37, d = 4, n = 12.
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$S_{12} = 6[-74 + 11\\times4]$
$= 6\\times(-30) = -180$
Therefore, the sum is −180.`,{value:-180}),e("5.3 Q1 (iii)",2,"Find the sum of 0.6, 1.7, 2.8, … to 100 terms.",`Here a = 0.6, d = 1.1, n = 100.
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$S_{100} = 50[1.2 + 99\\times1.1]$
$= 50\\times110.1 = 5505$
Therefore, the sum is 5505.`,{value:5505}),e("5.3 Q1 (iv)",2,"Find the sum of $\\frac1{15}, \\frac1{12}, \\frac1{10}$, … to 11 terms.",`Here $a = \\frac1{15}$ and n = 11.
$d = \\frac1{12} - \\frac1{15} = \\frac1{60}$
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$S_{11} = \\frac{11}2\\left[\\frac2{15} + \\frac{10}{60}\\right]$
$= \\frac{11}2\\cdot\\frac{9}{30} = \\frac{33}{20}$
Therefore, the sum is $\\frac{33}{20}$.`,{value:1.65}),e("5.3 Q2 (i)",2,"Find the sum $7 + 10\\frac12 + 14 + \\dots + 84$.",`Here a = 7, d = 3.5 and the last term is 84.
Number of terms:
$n = \\frac{84 - 7}{3.5} + 1 = 23$
Using $S_n = \\frac n2(a + l)$:
$S = \\frac{23}2(7 + 84) = 1046\\frac12$
Therefore, the sum is $1046\\frac12$.`,{value:1046.5}),e("5.3 Q2 (ii)",2,"Find the sum $34 + 32 + 30 + \\dots + 10$.",`Here a = 34, d = −2 and the last term is 10.
Number of terms:
$n = \\frac{10 - 34}{-2} + 1 = 13$
Using $S_n = \\frac n2(a + l)$:
$S = \\frac{13}2(44) = 286$
Therefore, the sum is 286.`,{value:286}),e("5.3 Q2 (iii)",2,"Find the sum $-5 + (-8) + (-11) + \\dots + (-230)$.",`Here a = −5, d = −3 and the last term is −230.
Number of terms:
$n = \\frac{-230 + 5}{-3} + 1 = 76$
Using $S_n = \\frac n2(a + l)$:
$S = 38(-235) = -8930$
Therefore, the sum is −8930.`,{value:-8930}),e("5.3 Q3 (i)",2,"Given a = 5, d = 3, $a_n$ = 50, find n and $S_n$.",`**Finding n:**
$50 = 5 + 3(n - 1) \\Rightarrow n = 16$
**Finding $S_n$:**
$S_{16} = 8(5 + 50) = 440$
Therefore, n = 16 and $S_{16} = 440$.`),e("5.3 Q3 (ii)",2,"Given a = 7, $a_{13}$ = 35, find d and $S_{13}$.",`**Finding d:**
$35 = 7 + 12d \\Rightarrow d = \\frac73$
**Finding $S_{13}$:**
$S_{13} = \\frac{13}2(42) = 273$
Therefore, $d = \\frac73$ and $S_{13} = 273$.`),e("5.3 Q3 (iii)",2,"Given $a_{12}$ = 37, d = 3, find a and $S_{12}$.",`**Finding a:**
$a = 37 - 33 = 4$
**Finding $S_{12}$:**
$S_{12} = 6(4 + 37) = 246$
Therefore, a = 4 and $S_{12} = 246$.`),e("5.3 Q3 (iv)",2,"Given $a_3$ = 15, $S_{10}$ = 125, find d and $a_{10}$.",`$a + 2d = 15$ … (i)
$5(2a + 9d) = 125 \\Rightarrow 2a + 9d = 25$ … (ii)
Solving (i) and (ii):
$5d = -5 \\Rightarrow d = -1$, $a = 17$
$a_{10} = 17 - 9 = 8$
Therefore, d = −1 and $a_{10} = 8$.`),e("5.3 Q3 (v)",2,"Given d = 5, $S_9$ = 75, find a and $a_9$.",`Using $S_n = \\frac n2[2a + (n - 1)d]$:
$\\frac92(2a + 40) = 75$
$2a + 40 = \\frac{50}3$
$a = -\\frac{35}3$
$a_9 = -\\frac{35}3 + 40 = \\frac{85}3$
Therefore, $a = -\\frac{35}3$ and $a_9 = \\frac{85}3$.`),e("5.3 Q3 (vi)",2,"Given a = 2, d = 8, $S_n$ = 90, find n and $a_n$.",`Using $S_n = \\frac n2[2a + (n - 1)d]$:
$\\frac n2[4 + 8(n - 1)] = 90$
$4n^2 - 2n - 90 = 0$
$(2n + 9)(n - 5) = 0$
n = 5 (n cannot be negative)
$a_5 = 2 + 32 = 34$
Therefore, n = 5 and $a_5 = 34$.`),e("5.3 Q3 (vii)",2,"Given a = 8, $a_n$ = 62, $S_n$ = 210, find n and d.",`Using $S_n = \\frac n2(a + a_n)$:
$\\frac n2(8 + 62) = 210 \\Rightarrow n = 6$
Using $a_n = a + (n - 1)d$:
$62 = 8 + 5d \\Rightarrow d = \\frac{54}5$
Therefore, n = 6 and $d = \\frac{54}5$.`),e("5.3 Q3 (viii)",2,"Given $a_n$ = 4, d = 2, $S_n$ = −14, find n and a.",`Using $a_n = a + (n - 1)d$:
$a = 4 - 2(n - 1) = 6 - 2n$
Using $S_n = \\frac n2(a + a_n)$:
$\\frac n2(a + 4) = -14$
$n(5 - n) = -14$
$n^2 - 5n - 14 = 0 \\Rightarrow n = 7$
$a = -8$
Therefore, n = 7 and a = −8.`),e("5.3 Q3 (ix)",2,"Given a = 3, n = 8, S = 192, find d.",`Using $S_n = \\frac n2[2a + (n - 1)d]$:
$4(6 + 7d) = 192$
$7d = 42$
$d = 6$
Therefore, d = 6.`,{value:6}),e("5.3 Q3 (x)",2,"Given l = 28, S = 144, and there are 9 terms, find a.",`Using $S_n = \\frac n2(a + l)$:
$\\frac92(a + 28) = 144$
$a + 28 = 32$
$a = 4$
Therefore, a = 4.`,{value:4}),e("5.3 Q4",3,"How many terms of the AP 9, 17, 25, … must be taken to give a sum of 636?",`Here a = 9 and d = 8. Let n terms be taken.
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$\\frac n2[18 + 8(n - 1)] = 636$
$4n^2 + 5n - 636 = 0$ **(1½)**
Using the quadratic formula:
$n = \\frac{-5 \\pm \\sqrt{25 + 10176}}8 = \\frac{-5 \\pm 101}8$
$n = 12$ (the other root is negative) **(1½)**
Therefore, 12 terms must be taken.`,{value:12}),e("5.3 Q5",2,"The first term of an AP is 5, the last term is 45 and the sum is 400. Find the number of terms and the common difference.",`Here:
• $a = 5$
• $l = 45$
• $S_n = 400$
Using $S_n = \\frac n2(a + l)$:
$\\frac n2(5 + 45) = 400$
$25n = 400 \\Rightarrow n = 16$ **(1)**
Using $l = a + (n - 1)d$:
$45 = 5 + 15d$
$15d = 40 \\Rightarrow d = \\frac83$
Hence, $n = 16$ and $d = \\frac83$. **(1)**`),e("5.3 Q6",2,"The first and last terms of an AP are 17 and 350, and d = 9. How many terms are there and what is their sum?",`**Number of terms:**
$n = \\frac{350 - 17}9 + 1 = 38$
**Sum, using $S_n = \\frac n2(a + l)$:**
$S = 19(17 + 350) = 6973$
Therefore, there are 38 terms and their sum is 6973.`),e("5.3 Q7",2,"Find the sum of the first 22 terms of an AP in which d = 7 and the 22nd term is 149.",`Using $a_n = a + (n - 1)d$:
$a = 149 - 21\\times7 = 2$
Using $S_n = \\frac n2(a + l)$:
$S_{22} = 11(2 + 149) = 1661$
Therefore, the sum of the first 22 terms is 1661.`,{value:1661}),e("5.3 Q8",2,"Find the sum of the first 51 terms of an AP whose second and third terms are 14 and 18.",`Here d = 4 and a = 10.
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$S_{51} = \\frac{51}2[20 + 50\\times4]$
$= 51\\times110 = 5610$
Therefore, the sum of the first 51 terms is 5610.`,{value:5610}),e("5.3 Q9",3,"If the sum of the first 7 terms of an AP is 49 and that of 17 terms is 289, find the sum of the first n terms.",`Using $S_n = \\frac n2[2a + (n - 1)d]$:
$\\frac72(2a + 6d) = 49 \\Rightarrow a + 3d = 7$ … (i)
$\\frac{17}2(2a + 16d) = 289 \\Rightarrow a + 8d = 17$ … (ii) **(1)**
Solving (i) and (ii):
$d = 2$, $a = 1$ **(1)**
$S_n = \\frac n2[2 + 2(n - 1)] = n^2$ **(1)**
Therefore, the sum of the first n terms is $n^2$.`),e("5.3 Q10",3,"Show that $a_1, a_2, \\dots$ form an AP when $a_n$ is defined as (i) $a_n = 3 + 4n$ (ii) $a_n = 9 - 5n$. Also find the sum of the first 15 terms in each case.",`**(i)** $a_n = 3 + 4n$
$a_{n+1} - a_n = 4$ (constant)
So it is an AP with a = 7, d = 4.
$S_{15} = \\frac{15}2(14 + 56) = 525$ **(1½)**
**(ii)** $a_n = 9 - 5n$
$a_{n+1} - a_n = -5$
So it is an AP with a = 4, d = −5.
$S_{15} = \\frac{15}2(8 - 70) = -465$ **(1½)**`),e("5.3 Q11",3,"If the sum of the first n terms of an AP is $4n - n^2$, find the first term, the sum of the first two terms, the second term, the 3rd, 10th and nth terms.",`Using $a_n = S_n - S_{n-1}$:
• $S_1 = 3 = a_1$
• $S_2 = 4$, so $a_2 = 1$
• $S_3 = 3$, so $a_3 = -1$ **(1½)**
$a_{10} = S_{10} - S_9 = -60 - (-45) = -15$ **(½)**
$a_n = S_n - S_{n-1} = 5 - 2n$ **(1)**`),e("5.3 Q12",2,"Find the sum of the first 40 positive integers divisible by 6.",`The numbers are 6, 12, …, 240.
Using $S_n = \\frac n2(a + l)$:
$S_{40} = 20(6 + 240) = 4920$
Therefore, the sum is 4920.`,{value:4920}),e("5.3 Q13",2,"Find the sum of the first 15 multiples of 8.",`The first 15 multiples of 8:
$8(1 + 2 + \\dots + 15) = 8\\times120 = 960$
Therefore, the sum is 960.`,{value:960}),e("5.3 Q14",2,"Find the sum of the odd numbers between 0 and 50.",`The odd numbers are 1 + 3 + … + 49, which is 25 terms.
$\\text{Sum} = 25^2 = 625$
Therefore, the sum is 625.`,{value:625}),e("5.3 Q15",3,"A contract on construction work specifies a penalty for delay: ₹200 for the first day, ₹250 for the second day, ₹300 for the third day, and so on. How much does a contractor pay for a delay of 30 days?",`The penalties form an AP with a = 200, d = 50, n = 30. **(1)**
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$S_{30} = 15[400 + 29\\times50]$
$= 15\\times1850 = 27750$ **(2)**
Therefore, the penalty is ₹27750.`,{value:27750}),e("5.3 Q16",3,"A sum of ₹700 is to be used for seven cash prizes to students for overall academic performance. Each prize is ₹20 less than its preceding prize. Find the value of each prize.",`The prizes form an AP with n = 7 and d = −20.
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$\\frac72[2a + 6(-20)] = 700$
$2a - 120 = 200$
$a = 160$ **(2)**
Therefore, the prizes are ₹160, 140, 120, 100, 80, 60, 40. **(1)**`),e("5.3 Q17",3,"Students of a school decide to plant trees to reduce air pollution: each section of each class plants as many trees as the number of the class (Class I plants 1 per section, …, Class XII plants 12). There are three sections of each class. How many trees are planted?",`Trees planted by the three sections of Class n $= 3n$.
So the numbers 3, 6, 9, …, 36 form an AP with a = 3, d = 3, n = 12. **(1)**
Using $S_n = \\frac n2(a + l)$:
$S_{12} = \\frac{12}2(3 + 36) = 6\\times39$ **(1)**
$= 234$ **(1)**
Therefore, 234 trees are planted in all.`,{value:234}),e("5.3 Q18",3,"A spiral is made of successive semicircles with centres alternately at A and B, starting at A, of radii 0.5 cm, 1.0 cm, 1.5 cm, 2.0 cm, … What is the total length of a spiral of thirteen consecutive semicircles? ($\\pi = \\frac{22}7$)",`Length of a semicircle $= \\pi r$.
Lengths: $\\pi(0.5), \\pi(1.0), \\dots, \\pi(6.5)$ **(1)**
Using $S_n = \\frac n2(a + l)$:
$\\text{Total} = \\pi\\cdot\\frac{13}2(0.5 + 6.5) = \\pi\\times45.5$ **(1)**
$= \\frac{22}7\\times45.5 = 143$ **(1)**
Therefore, the total length of the spiral is 143 cm.`,{value:143}),e("5.3 Q19",3,"200 logs are stacked with 20 logs in the bottom row, 19 in the next row, 18 in the row after it, and so on. In how many rows are the 200 logs placed, and how many logs are in the top row?",`The rows form an AP with a = 20 and d = −1.
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$\\frac n2[40 - (n - 1)] = 200$
$n^2 - 41n + 400 = 0$
$(n - 16)(n - 25) = 0$ **(1½)**
$n = 25$ would give a top row of $20 - 24 = -4$ logs: impossible.
So $n = 16$ rows. **(1)**
Top row: $20 - 15 = 5$ logs. **(½)**
Therefore, the logs are placed in 16 rows, with 5 logs in the top row.`),e("5.3 Q20",3,"In a potato race, a bucket is placed at the starting point, 5 m from the first potato, and the other potatoes are placed 3 m apart in a line. There are ten potatoes. A competitor starts at the bucket, picks up the nearest potato, runs back to the bucket, and so on for all potatoes. What is the total distance run?",`Distances to the potatoes: 5, 8, 11, … m.
Each is run there and back: 10, 16, 22, … (a = 10, d = 6, n = 10). **(1½)**
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$S_{10} = 5[20 + 9\\times6]$
$= 5\\times74 = 370$ **(1½)**
Therefore, the total distance run is 370 m.`,{value:370}),e("5.4 Q1 (optional, not examined)",2,"Which term of the AP 121, 117, 113, … is its first negative term?",`Here:
• $a = 121$
• $d = 117 - 121 = -4$
Let the nth term be the first negative term, so $a_n < 0$. **(1)**
$121 + (n - 1)(-4) < 0$
$125 - 4n < 0$
$n > \\frac{125}4 = 31.25$
The smallest natural number $n > 31.25$ is $n = 32$.
Hence, the **32nd term** ($a_{32} = 121 - 124 = -3$) is the first negative term. **(1)**`,{value:32}),e("5.4 Q2 (optional, not examined)",3,"The sum of the third and seventh terms of an AP is 6 and their product is 8. Find the sum of the first sixteen terms.",`Let the first term be a and the common difference be d.
**Given:** $a_3 + a_7 = 6$
$(a + 2d) + (a + 6d) = 6$
$2a + 8d = 6 \\Rightarrow a + 4d = 3$
So $a = 3 - 4d$. **(1)**
**Also:** $a_3\\cdot a_7 = 8$
$(a + 2d)(a + 6d) = 8$
Substituting $a = 3 - 4d$:
$(3 - 2d)(3 + 2d) = 8$
$9 - 4d^2 = 8$
$d^2 = \\frac14 \\Rightarrow d = \\pm\\frac12$ **(1)**
**When $d = \\frac12$:** $a = 1$
$S_{16} = \\frac{16}2[2(1) + 15(\\frac12)] = 8(2 + 7.5) = 76$
**When $d = -\\frac12$:** $a = 5$
$S_{16} = \\frac{16}2[2(5) + 15(-\\frac12)] = 8(10 - 7.5) = 20$
Thus $S_{16} = 76$ or $20$. **(1)**`),e("5.4 Q3 (optional, not examined)",3,"A ladder has rungs 25 cm apart. The rungs decrease uniformly in length from 45 cm at the bottom to 25 cm at the top. The top and bottom rungs are $2\\frac12$ m apart. What is the length of wood required for the rungs?",`Number of rungs:
$\\frac{250}{25} + 1 = 11$ **(1)**
Using $S_n = \\frac n2(a + l)$:
$\\text{Total length} = \\frac{11}2(45 + 25) = 385$ **(2)**
Therefore, 385 cm of wood is required for the rungs.`,{value:385}),e("5.4 Q4 (optional, not examined)",5,"The houses of a row are numbered consecutively from 1 to 49. Show that there is a value of x such that the sum of the numbers of the houses preceding the house numbered x equals the sum of the numbers of the houses following it. Find this value of x.",`**Sum of the house numbers before x:**
$\\frac{(x - 1)x}2$ **(1)**
**Sum of the house numbers after x:**
$\\frac{49\\times50}2 - \\frac{x(x + 1)}2$ **(1)**
According to the question, equating the two sums:
$\\frac{x^2 - x}2 = 1225 - \\frac{x^2 + x}2$
$x^2 = 1225$ **(2)**
$x = 35$, which is one of the house numbers. **(1)**
Therefore, the required value is x = 35.`,{value:35}),e("5.4 Q5 (optional, not examined)",5,"A small terrace at a football ground has 15 steps, each 50 m long and built of solid concrete. Each step has a rise of $\\frac14$ m and a tread of $\\frac12$ m. Calculate the total volume of concrete required.",`The kth step is a cuboid 50 m long, $\\frac12$ m wide and $\\frac k4$ m high.
$\\text{Volume of the kth step} = 50\\times\\frac12\\times\\frac k4 = \\frac{25k}4$ m³ **(2)**
Total volume:
$\\frac{25}4(1 + 2 + \\dots + 15) = \\frac{25}4\\times120$ **(2)**
$= 750$ **(1)**
Therefore, the total volume of concrete required is 750 m³.`,{value:750}),t("In an AP, if d = −4, n = 7 and $a_n$ = 4, then a is",["6","7","20","28"],"28",`Using $a_n = a + (n - 1)d$:
$4 = a + 6(-4) = a - 24$
$a = 28$
Therefore, the answer is **(d)** 28.`,"Exemplar-style"),t("The 21st term of the AP whose first two terms are −3 and 4 is",["17","137","143","−143"],"137",`$d = 4 - (-3) = 7$
$a_{21} = a + 20d = -3 + 20\\times7 = 137$
Therefore, the answer is **(b)** 137.`,"Exemplar-style"),t("If the 2nd term of an AP is 13 and the 5th term is 25, its 7th term is",["30","33","37","38"],"33",`$a + d = 13$ and $a + 4d = 25$.
Subtracting:
$3d = 12 \\Rightarrow d = 4$, so $a = 9$
$a_7 = a + 6d = 9 + 24 = 33$
Therefore, the answer is **(b)** 33.`,"Exemplar-style"),t("The famous mathematician associated with finding the sum of the first 100 natural numbers is",["Pythagoras","Newton","Gauss","Euclid"],"Gauss",`**Gauss**, as a schoolboy, paired the numbers: $1 + 100$, $2 + 99$, … — 50 pairs of 101.
$\\text{Sum} = 50\\times101 = 5050$
Therefore, the answer is **(c)** Gauss.`,"Exemplar-style"),t("If the first term of an AP is −5 and the common difference is 2, then the sum of the first 6 terms is",["0","5","6","15"],"0",`Using $S_n = \\frac n2[2a + (n - 1)d]$:
$S_6 = \\frac62[2(-5) + 5\\times2] = 3(-10 + 10) = 0$
(Check: −5, −3, −1, 1, 3, 5 add to 0 ✓.)
Therefore, the answer is **(a)** 0.`,"Exemplar-style"),s(2,"Is 0 a term of the AP 31, 28, 25, …? Justify.",`Here a = 31 and d = −3. Let 0 be the nth term.
$31 - 3(n - 1) = 0$
$n = \\frac{34}3$, not a natural number.
Therefore, 0 is not a term of the AP.`),s(3,"Find the sum of all two-digit odd positive numbers.",`The two-digit odd numbers 11, 13, …, 99 form an AP with a = 11, d = 2, l = 99. **(½)**
Using $a_n = a + (n - 1)d$:
$99 = 11 + (n - 1)2 \\Rightarrow n = 45$ **(1)**
Using $S_n = \\frac n2(a + l)$:
$S_{45} = \\frac{45}2(11 + 99) = 45\\times55$ **(1)**
$= 2475$ **(½)**
Therefore, the sum is 2475.`,{value:2475}),s(3,"If the sum of the first n terms of an AP is $\\frac12(3n^2 + 7n)$, find its nth term and hence its 20th term.",`Using $a_n = S_n - S_{n-1}$:
$a_n = \\frac12[3n^2 + 7n - 3(n - 1)^2 - 7(n - 1)]$
$= \\frac12[6n + 4] = 3n + 2$ **(2)**
$a_{20} = 62$ **(1)**
Therefore, the nth term is 3n + 2 and the 20th term is 62.`),t("The common difference of the AP $\\frac1p, \\frac{1 - p}p, \\frac{1 - 2p}p$, … is",["p","−p","−1","1"],"−1",`d = second term − first term:
$d = \\frac{1 - p}p - \\frac1p = \\frac{1 - p - 1}p = \\frac{-p}p = -1$
Therefore, the answer is **(c)** −1.`),t("The next term of the AP $\\sqrt7, \\sqrt{28}, \\sqrt{63}$, … is",["$\\sqrt{70}$","$\\sqrt{84}$","$\\sqrt{97}$","$\\sqrt{112}$"],"$\\sqrt{112}$",`Simplify: $\\sqrt7$, $\\sqrt{28} = 2\\sqrt7$, $\\sqrt{63} = 3\\sqrt7$ — an AP with $d = \\sqrt7$.
$\\text{Next term} = 4\\sqrt7 = \\sqrt{16\\times7} = \\sqrt{112}$
Therefore, the answer is **(d)** $\\sqrt{112}$.`),t("If k + 2, 4k − 6 and 3k − 2 are three consecutive terms of an AP, then k is",["3","−3","4","−4"],"3",`For three terms in AP, twice the middle = sum of the outer two:
$2(4k - 6) = (k + 2) + (3k - 2)$
$8k - 12 = 4k \\Rightarrow k = 3$
Therefore, the answer is **(a)** 3.`),t("The sum of the first 20 odd natural numbers is",["100","210","400","420"],"400",`The sum of the first $n$ odd numbers is $n^2$ (from $S_n = \\frac n2[2(1) + (n - 1)2]$).
$20^2 = 400$
Therefore, the answer is **(c)** 400.`),t("The nth term of the AP 2, 7, 12, … is",["$5n - 3$","$5n + 3$","$3n + 5$","$5n - 2$"],"$5n - 3$",`Here $a = 2$, $d = 5$.
$a_n = 2 + (n - 1)5 = 5n - 3$
(Check: $n = 1$ gives 2 ✓.)
Therefore, the answer is **(a)** $5n - 3$.`),r("The sum of the first n terms of an AP is $S_n = 3n^2 - 4n$; its nth term is $6n - 7$.","The nth term of an AP is $a_n = S_n - S_{n-1}$.",0,`Using R:
$a_n = 3n^2 - 4n - [3(n - 1)^2 - 4(n - 1)] = 6n - 7$
• **Assertion:** A is **true**.
• **Reason:** R is **true**, and R is the method used, so R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),r("The 11th term of the AP 7, 9, 11, … is 27.","If $S_n$ is the sum of the first n terms, $a_n = S_n - S_{n-1}$.",1,`• **Assertion:** $7 + 10\\times2 = 27$ ✓. A is **true**.
• **Reason:** R is **true**.
• But A is found from $a + (n - 1)d$, not from R, so R does not explain A.
Therefore, the answer is **(b)** Both A and R are true but R is not the correct explanation of A.`),r("a, b, c are in AP if and only if $2b = a + c$.","The middle term of three consecutive terms of an AP is the average of the other two.",0,`If $a, b, c$ are in AP:
$b - a = c - b$
$2b = a + c$
• The middle term is the average of the other two (R). R is **true**.
• That is exactly the condition in A. A is **true**.
• R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),n(2,"Find the number of natural numbers between 101 and 999 which are divisible by both 2 and 5.",`Numbers divisible by both 2 and 5 are divisible by 10: 110, 120, …, 990.
Using $n = \\frac{l - a}{d} + 1$:
$n = \\frac{990 - 110}{10} + 1 = 89$
Therefore, there are 89 such numbers.`,{value:89}),n(2,"Find the middle term of the AP 6, 13, 20, …, 216.",`Number of terms:
$n = \\frac{216 - 6}7 + 1 = 31$
So the middle term is the 16th:
$a_{16} = 6 + 15\\times7 = 111$
Therefore, the middle term is 111.`,{value:111}),n(3,"If the sum of the first n terms of an AP is $4n^2 + 2n$, find the AP and its 20th term.",`• $a_1 = S_1 = 6$
• $S_2 = 20 \\Rightarrow a_2 = 14$
• d = 8 **(1½)**
AP: 6, 14, 22, …
$a_{20} = 6 + 19\\times8 = 158$ **(1½)**
Therefore, the AP is 6, 14, 22, … and its 20th term is 158.`),n(3,"The ratio of the 11th term to the 18th term of an AP is 2 : 3. Find the ratio of the 5th term to the 21st term.",`According to the question:
$\\frac{a + 10d}{a + 17d} = \\frac23$
$3a + 30d = 2a + 34d \\Rightarrow a = 4d$ **(1½)**
Now:
$\\frac{a + 4d}{a + 20d} = \\frac{8d}{24d} = \\frac13$
Therefore, the ratio is 1 : 3. **(1½)**`),n(5,"An AP consists of 37 terms. The sum of the three middle-most terms is 225 and the sum of the last three terms is 429. Find the AP.",`**Middle-most terms:** the 18th, 19th and 20th.
$3(a + 18d) = 225 \\Rightarrow a + 18d = 75$ … (i) **(1½)**
**Last three terms:** the 35th, 36th and 37th.
$3(a + 35d) = 429 \\Rightarrow a + 35d = 143$ … (ii) **(1½)**
Subtracting (i) from (ii):
$17d = 68 \\Rightarrow d = 4$, $a = 3$ **(1)**
Therefore, the AP is 3, 7, 11, 15, … **(1)**`),n(5,"A manufacturer of TV sets produced 600 sets in the third year and 700 sets in the seventh year. Assuming production increases uniformly each year, find (i) the production in the 1st year (ii) the production in the 10th year (iii) the total production in the first 7 years.",`Using $a_n = a + (n - 1)d$:
$a + 2d = 600$, $a + 6d = 700$
$d = 25$, $a = 550$ **(2)**
**(i)** Production in the 1st year = 550 sets. **(1)**
**(ii)** Production in the 10th year:
$a_{10} = 550 + 9\\times25 = 775$ sets **(1)**
**(iii)** Total production in the first 7 years:
$S_7 = \\frac72(1100 + 150) = 4375$ sets **(1)**`),i(`Your elder brother wants to buy a car and plans to save. He saves ₹1,50,000 in the first year, and each year he saves ₹50,000 more than the year before.
(i) Find the amount saved in the 4th year. (1)
(ii) Find his total savings in the first 4 years. (1)
(iii) In which year will his savings in that year be ₹5,50,000? (2)`,`Here $a = 150000$ and $d = 50000$.
**(i)**
$a_4 = a + 3d = 150000 + 3\\times50000 = 300000$
He saves **₹3,00,000** in the 4th year. **(1)**
**(ii)**
$S_4 = \\frac42(a + a_4) = 2(150000 + 300000) = 900000$
Total savings in the first 4 years are **₹9,00,000**. **(1)**
**(iii)**
Let $a_n = 550000$:
$150000 + (n - 1)50000 = 550000$
$(n - 1)50000 = 400000$
$n - 1 = 8 \\Rightarrow n = 9$
His savings will be ₹5,50,000 in the **9th year**. **(2)**`),i(`In a stadium, seats are arranged so that the first row has 15 seats and each subsequent row has 2 more seats than the row in front, for 20 rows.
(i) How many seats are in the 10th row? (1)
(ii) How many seats are in the last row? (1)
(iii) How many seats are there in total? (2)`,`Here $a = 15$, $d = 2$, $n = 20$.
**(i)**
$a_{10} = 15 + 9\\times2 = 33$
There are 33 seats in the 10th row. **(1)**
**(ii)**
$a_{20} = 15 + 19\\times2 = 53$
There are 53 seats in the last row. **(1)**
**(iii)**
$S_{20} = \\frac{20}2(a + a_{20}) = 10(15 + 53) = 680$
There are 680 seats in total. **(2)**`),n(3,"Find the sum of all three-digit natural numbers that are divisible by 7.",`The smallest three-digit multiple of 7 is 105 and the largest is 994, so the numbers form an AP with:
• $a = 105$, $d = 7$, last term $l = 994$ **(½)**
Using $a_n = a + (n - 1)d$:
$994 = 105 + (n - 1)\\times7$
$n - 1 = 127 \\Rightarrow n = 128$ **(1)**
Using $S_n = \\frac n2(a + l)$:
$S_n = \\frac{128}2(105 + 994) = 64\\times1099$ **(1)**
$\\text{Sum} = 70336$ **(½)**
Therefore, the required sum is 70336.`,{value:70336}),i(`‘Kolam’ is a decorative rice-flour art drawn on a grid pattern of dots. In one Kolam pattern, there are 4 dots in the first square, 8 dots in the second square, 12 dots in the third square, and so on.
(i) Show that the number of dots in successive squares forms an AP. Write its first term and common difference. (1)
(ii) Write the nth term of the AP formed. (1)
(iii) (a) If 220 dots in total are used, find the number of squares formed. (2)
OR
(iii) (b) Is it possible to complete n squares using 100 dots? If yes, find n. (2)`,`**(i)**
Number of dots: $4, 8, 12, \\dots$
Since $a_2 - a_1 = 8 - 4 = 4$ and $a_3 - a_2 = 12 - 8 = 4$ (constant), it forms an AP.
First term $a = 4$ and common difference $d = 4$. **(1)**
**(ii)**
$a_n = a + (n - 1)d = 4 + (n - 1)4 = 4n$ **(1)**
**(iii) (a)**
$S_n = \\frac n2[2(4) + (n - 1)4] = 220$
$2n(n + 1) = 220$
$n^2 + n - 110 = 0$
$(n + 11)(n - 10) = 0$
Since $n > 0$, $n = 10$ squares. **(2)**
**OR**
**(iii) (b)**
Let $S_n = 100$:
$2n(n + 1) = 100$
$n^2 + n - 50 = 0$
Discriminant $D = 1^2 - 4(1)(-50) = 201$, which is not a perfect square, so n is not a natural number.
Hence, it is **not possible** to complete n squares using 100 dots. **(2)**`,"CBSE 2026"),t("If the sum of the first ten terms of an AP is zero, with a as the first term and d the common difference, which of the following relations is true?",["$10a + 9d = 0$","$2a = 9d$","$a_{10} = -a$","$a_{10} = a$"],"$a_{10} = -a$",`Using $S_n = \\frac n2(a + a_n)$:
$S_{10} = \\frac{10}2(a + a_{10}) = 0$
$a + a_{10} = 0 \\Rightarrow a_{10} = -a$
Therefore, the answer is **(c)** $a_{10} = -a$.`,"CBSE 2026"),{...n(3,"In an AP, the 15th term exceeds the 8th term by 21. If the sum of the first 10 terms is 55, form the AP.",`Let the first term be a and common difference be d.
**Given:** $a_{15} - a_8 = 21$
$(a + 14d) - (a + 7d) = 21$
$7d = 21 \\Rightarrow d = 3$ **(1)**
**Also:** $S_{10} = 55$
$\\frac{10}2[2a + 9(3)] = 55$
$5(2a + 27) = 55$
$2a + 27 = 11$
$2a = -16 \\Rightarrow a = -8$ **(1½)**
Therefore, the AP is $-8, -5, -2, 1, \\dots$ **(½)**`),src:"CBSE 2026"},t("Three numbers in AP have the sum 30. What is its middle term?",["4","10","16","8"],"10",`Let the three numbers in AP be $a - d$, a, $a + d$.
Their sum:
$(a - d) + a + (a + d) = 3a = 30$
$a = 10$
Therefore, the answer is **(b)** 10.`,"CBSE 2025 (also 2024)"),{...n(3,"In an AP, the sum of three consecutive terms is 24 and the sum of their squares is 194. Find the numbers.",`Let the three consecutive terms be $a - d$, a, $a + d$.
**Sum:**
$(a - d) + a + (a + d) = 3a = 24 \\Rightarrow a = 8$ **(1)**
**Sum of squares:**
$(8 - d)^2 + 8^2 + (8 + d)^2 = 194$
$(64 - 16d + d^2) + 64 + (64 + 16d + d^2) = 194$
$192 + 2d^2 = 194$
$d^2 = 1 \\Rightarrow d = \\pm1$ **(1½)**
Thus the numbers are **7, 8, 9** (or **9, 8, 7**). **(½)**`),src:"CBSE 2024"},r("Common difference of the AP $5, 1, -3, -7, \\dots$ is 4.","Common difference of the AP $a_1, a_2, a_3, \\dots, a_n$ is obtained by $d = a_n - a_{n-1}$.",3,`• **Assertion:** here $d = 1 - 5 = -4 \\ne 4$, so **A is false**.
• **Reason:** R correctly states the formula for common difference, so **R is true**.
Therefore, the answer is **(d)** A is false but R is true.`,"CBSE 2025"),{...n(3,"A sum of ₹2,000 is invested at 7% per annum simple interest. Calculate the interests at the end of 1st, 2nd and 3rd year. Do these interests form an AP? If so, find the interest at the end of the 27th year.",`Simple interest $= \\frac{P\\times R\\times T}{100}$
• 1st year: $\\frac{2000\\times7\\times1}{100} =$ ₹140
• 2nd year: $\\frac{2000\\times7\\times2}{100} =$ ₹280
• 3rd year: $\\frac{2000\\times7\\times3}{100} =$ ₹420 **(1)**
Since $280 - 140 = 140$ and $420 - 280 = 140$ (constant), yes, these interests form an AP with $a = 140$ and $d = 140$. **(1)**
Interest at the end of the 27th year:
$a_{27} = 140 + 26\\times140 = 27\\times140$
Therefore, the interest at the end of the 27th year is ₹3,780. **(1)**`),src:"CBSE 2025"},{...n(5,"The minimum age of children eligible to participate in a painting competition is 8 years. The age of the youngest boy was 8 years and the ages of the participants, when arranged in order of age, have a common difference of 4 months. If the sum of the ages of all the participants is 168 years, find the age of the eldest participant.",`Here:
• $a = 8$ years
• $d = 4\\text{ months} = \\frac4{12}\\text{ year} = \\frac13\\text{ year}$
• $S_n = 168$ years **(1)**
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$\\frac n2[16 + (n - 1)\\frac13] = 168$
$n(47 + n) = 1008$
$n^2 + 47n - 1008 = 0$ **(2)**
Factorising:
$(n + 63)(n - 16) = 0$
Since the number of participants $n > 0$, $n = 16$. **(1)**
Age of the eldest participant:
$a_{16} = 8 + 15\\times\\frac13 = 8 + 5 = 13$
Therefore, the age of the eldest participant is 13 years. **(1)**`,{value:13}),src:"CBSE 2025"},{...n(5,"An AP consists of n terms whose nth term is 4 and the common difference is 2. If the sum of n terms of the AP is −14, then find n. Also, find the sum of the first 20 terms.",`Using $a_n = a + (n - 1)d$:
$4 = a + 2(n - 1) \\Rightarrow a = 6 - 2n$ **(1)**
Using $S_n = \\frac n2(a + l)$:
$\\frac n2(6 - 2n + 4) = -14$
$n(5 - n) = -14$
$n^2 - 5n - 14 = 0$ **(2)**
Factorising:
$(n - 7)(n + 2) = 0 \\Rightarrow n = 7$ (reject $-2$ as number of terms must be positive)
Then $a = 6 - 2(7) = -8$. **(1)**
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$S_{20} = \\frac{20}2[2(-8) + 19(2)] = 10(-16 + 38) = 220$ **(1)**
Therefore, n = 7 and the sum of the first 20 terms is 220.`,{value:220}),src:"CBSE 2025"},{...n(5,"The sum of the first six terms of an arithmetic progression is 42. The ratio of the 10th term to the 30th term is $1 : 3$. Calculate the first and the thirteenth terms of the AP.",`Let the first term be a and common difference be d.
**Given:** $\\frac{a_{10}}{a_{30}} = \\frac13$
$\\frac{a + 9d}{a + 29d} = \\frac13$
$3a + 27d = a + 29d$
$2a = 2d \\Rightarrow a = d$ **(2)**
**Also:** $S_6 = 42$
$\\frac62(2a + 5d) = 42$
$3(2a + 5d) = 42 \\Rightarrow 2a + 5d = 14$ **(1)**
Substituting $a = d$:
$7d = 14 \\Rightarrow d = 2$, so $a = 2$ **(1)**
Thirteenth term:
$a_{13} = a + 12d = 2 + 12\\times2 = 26$
Thus the first term is 2 and the 13th term is 26. **(1)**`),src:"CBSE 2025 (also 2024)"},{...n(3,"If the sum of the first $m$ terms of an AP is the same as the sum of its first $n$ terms ($m \\ne n$), show that the sum of its first $(m + n)$ terms is zero.",`Let a be the first term and d the common difference.
**Given:** $S_m = S_n$, with $m \\ne n$.
**To prove:** $S_{m+n} = 0$
**Proof:**
$\\frac m2[2a + (m - 1)d] = \\frac n2[2a + (n - 1)d]$
$2a(m - n) + d[m(m - 1) - n(n - 1)] = 0$ **(1)**
$2a(m - n) + d[(m^2 - n^2) - (m - n)] = 0$
$(m - n)[2a + (m + n - 1)d] = 0$
Since $m \\ne n$, $m - n \\ne 0$, so:
$2a + (m + n - 1)d = 0$ **(1)**
Now:
$S_{m+n} = \\frac{m + n}2[2a + (m + n - 1)d] = \\frac{m + n}2(0) = 0$
Hence proved. **(1)**`),src:"CBSE 2024"},i(`While playing a treasure hunt game, clues (numbers) are hidden in various spots collectively forming an AP. If the number on the nth spot is $20 + 4n$, answer the following:
(i) Which number is on the first spot? (1)
(ii) (a) Which spot is numbered as 112? (2)
OR
(ii) (b) What is the sum of all the numbers on the first 10 spots? (2)
(iii) Which number is on the $(n - 2)$th spot? (1)`,`**(i)**
Put $n = 1$:
$a_1 = 20 + 4(1) = 24$ **(1)**
**(ii) (a)**
Let $a_n = 112$:
$20 + 4n = 112$
$4n = 92 \\Rightarrow n = 23$
So 112 is on the 23rd spot. **(2)**
**OR**
**(ii) (b)**
Here $a_1 = 24$ and $a_{10} = 20 + 4(10) = 60$.
$S_{10} = \\frac{10}2(a_1 + a_{10}) = 5(24 + 60) = 420$ **(2)**
**(iii)**
Replace n by $(n - 2)$:
$a_{n-2} = 20 + 4(n - 2) = 4n + 12$ **(1)**`,"CBSE 2024"),{...n(5,"Solve the equation for x: $1 + 4 + 7 + 10 + \\dots + x = 287$.",`The terms $1, 4, 7, 10, \\dots, x$ form an AP with:
• $a = 1$, $d = 3$
• last term $a_n = x$
• sum $S_n = 287$ **(1)**
Using $S_n = \\frac n2[2a + (n - 1)d]$:
$\\frac n2[2 + 3(n - 1)] = 287$
$n(3n - 1) = 574$
$3n^2 - n - 574 = 0$ **(2)**
Factorising:
$(3n + 41)(n - 14) = 0$
Since n is a natural number, $n = 14$. **(1)**
$x = a_{14} = 1 + (14 - 1)\\times3 = 1 + 39 = 40$
Hence, x = 40. **(1)**`,{value:40}),src:"CBSE 2023"},{...n(3,"If the $p$th term of an AP is q and the $q$th term is p, prove that its $n$th term is $(p + q - n)$.",`Let the first term be a and common difference be d.
**Given:** $a_p = q$ and $a_q = p$.
**To prove:** $a_n = p + q - n$
**Proof:**
$a_p = a + (p - 1)d = q$ … (i)
$a_q = a + (q - 1)d = p$ … (ii) **(1)**
Subtracting (ii) from (i):
$(p - q)d = q - p = -(p - q)$
$d = -1$ (as $p \\ne q$)
Substituting $d = -1$ in (i):
$a = q - (p - 1)(-1) = p + q - 1$ **(1)**
Therefore:
$a_n = a + (n - 1)d = (p + q - 1) + (n - 1)(-1) = p + q - n$
Hence proved. **(1)**`),src:"CBSE 2023"}],revision:["AP: constant difference d (can be +, −, 0). Test all consecutive differences.","$a_n = a + (n - 1)d$; from the end: $l - (n - 1)d$.","$n = \\frac{l - a}d + 1$ (counting terms / multiples).","$S_n = \\frac n2[2a + (n - 1)d] = \\frac n2(a + l)$.","$a_n = S_n - S_{n-1}$; quadratic $S_n$ → AP.","Three terms $a - d, a, a + d$; AM $= \\frac{a + c}2$.","Reject solutions giving negative counts (logs, rows)."],mistakes:["Using n instead of (n − 1) in $a_n$.",'Counting multiples "between" A and B without checking the end points.',"Forgetting there may be two valid values of n (e.g. sum 78 question).","Mixing up $S_n$ and $a_n$ when $S_n$ is given as a formula."]};export{o as default};
