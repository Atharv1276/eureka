const d=["Both A and R are true and R is the correct explanation of A","Both A and R are true but R is not the correct explanation of A","A is true but R is false","A is false but R is true"],h=n=>n<=2?"vsa":n===3?"sa":"la",i=(n,r,a,s,$={})=>({kind:h(r),marks:r,q:a,a:s,src:`NCERT Ex ${n}`,...$}),o=(n,r,a,s,$={})=>({kind:h(r),marks:r,q:a,a:s,src:`NCERT Example ${n}`,...$}),t=(n,r,a,s={})=>({kind:h(n),marks:n,q:r,a,src:"Board pattern",...s}),e=(n,r,a,s,$="Board pattern")=>({kind:"mcq",marks:1,q:n,choices:r,correct:a,a:s,src:$}),m=(n,r,a,s)=>({kind:"ar",marks:1,q:`**Assertion (A):** ${n}
**Reason (R):** ${r}`,choices:d,correct:d[a],a:s,src:"Board pattern"}),c={overview:'Every whole number bigger than 1 is built by multiplying primes, and in exactly one way. This chapter states that fact (the Fundamental Theorem of Arithmetic), uses it to find HCF and LCM and to settle questions like "can $6^n$ end in 0?", and then uses it to prove that numbers such as $\\sqrt2$, $\\sqrt3$ and $3 + 2\\sqrt5$ can never be written as fractions.',weightage:'Unit I "Number Systems": 6 marks in the board paper (typically one MCQ/A–R, one 2-mark and one 3-mark question; irrationality proofs are the most frequent 3-marker).',mustKnow:["Definitions: prime, composite, co-prime, rational and irrational numbers.",'Statement of the Fundamental Theorem of Arithmetic (FTA), word for word, and what "unique" means.',"Prime factorisation by factor tree or repeated division, written with powers.","HCF and LCM by prime factorisation; $\\text{HCF}\\times\\text{LCM} = a\\times b$ for two numbers only.",'Word problems: recognise when to use HCF ("greatest that divides", "maximum number in each row") and LCM ("least that is divisible by", "meet/ring together again").',"Using FTA to show a number like $6^n$ or $4^n$ can never end in 0, and that expressions like $7\\times11\\times13 + 13$ are composite.","Theorem: if a prime p divides $a^2$, then p divides a (with its proof).","Proof that $\\sqrt2$, $\\sqrt3$, $\\sqrt5$ (any $\\sqrt p$, p prime) are irrational, by contradiction.","Proofs for $a + b\\sqrt p$, $b\\sqrt p$, $\\frac1{\\sqrt p}$ type numbers, using the known irrationality of $\\sqrt p$."],blocks:[{k:"tip",t:`**Board scope (CBSE 2026-27 syllabus):** two things are examined: the Fundamental Theorem of Arithmetic (statement, prime factorisation, HCF and LCM, and reasoning such as "can $6^n$ end in 0?") and proofs that numbers like $\\sqrt2$, $\\sqrt3$, $\\sqrt5$ and $3 + 2\\sqrt5$ are irrational. Euclid's division lemma and algorithm, decimal expansions of rationals (terminating/recurring) and "square of any integer is of the form $5q + r$" type division-lemma proofs are not in the syllabus, so they are left out.`},{k:"h",t:"1. The number system you already know"},{k:"table",head:["Set","Symbol","Members","Example"],rows:[["Natural numbers","$\\mathbb N$","1, 2, 3, …","7"],["Whole numbers","$\\mathbb W$","0, 1, 2, 3, …","0"],["Integers","$\\mathbb Z$","…, −2, −1, 0, 1, 2, …","−5"],["Rational numbers","$\\mathbb Q$","$\\frac pq$, p and q integers, $q \\ne 0$","$\\frac{-3}{4}$, 0.25, $0.\\overline{3}$"],["Irrational numbers","—","cannot be written as $\\frac pq$","$\\sqrt2$, $\\pi$, $\\sqrt3 + 1$"],["Real numbers","$\\mathbb R$","all rational and irrational numbers","every point on the number line"]]},{k:"p",t:"Every natural number is a whole number, every whole number is an integer, every integer is rational, and rational and irrational numbers together make up the real numbers."},{k:"def",term:"Prime number",t:"A natural number greater than 1 whose only factors are 1 and itself (exactly two factors). 2 is the only even prime."},{k:"def",term:"Composite number",t:"A natural number greater than 1 that has at least one factor other than 1 and itself. 1 is neither prime nor composite; 4 is the smallest composite number."},{k:"def",term:"Co-prime numbers",t:"Two numbers whose only common factor is 1 (HCF = 1), e.g. 8 and 15. They need not be primes themselves."},{k:"h",t:"2. The Fundamental Theorem of Arithmetic"},{k:"p",t:"Take any composite number and keep breaking it into smaller factors until every factor is prime: $3000 = 3\\times1000 = 3\\times2\\times500 = \\dots = 2^3\\times3\\times5^3$. However you start, you always end with the same primes, each used the same number of times. This is the key fact of the chapter."},{k:"law",name:"Theorem 1.1 (Fundamental Theorem of Arithmetic)",t:"Every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur."},{k:"p",t:'**What "unique" means:** $2\\times3\\times5$ and $5\\times2\\times3$ are the same factorisation written in a different order. We usually write the primes in increasing order with powers: $x = p_1^{a_1}p_2^{a_2}\\cdots p_n^{a_n}$, $p_1 < p_2 < \\dots < p_n$. No other set of primes multiplies to give $x$.'},{k:"p",t:"**Method 1: factor tree.** Split the number into two factors, then split each factor again until only primes remain at the ends of the branches. **Method 2: repeated division (ladder).** Divide by 2 as long as possible, then by 3, then 5, 7, 11, … Stop when the quotient is 1. Both give the same answer."},{k:"derive",title:"Worked: prime factorisation of 3825 by repeated division",steps:["$3825 \\div 3 = 1275$; $1275 \\div 3 = 425$ (3825 is odd, so start with 3; its digit sum 18 is divisible by 9).","$425 \\div 5 = 85$; $85 \\div 5 = 17$; 17 is prime.","So $3825 = 3\\times3\\times5\\times5\\times17 = 3^2\\times5^2\\times17$."]},{k:"tip",t:"Divisibility tests speed things up: 2 (last digit even), 3 (digit sum divisible by 3), 5 (ends in 0 or 5), 9 (digit sum divisible by 9), 11 (alternating digit sum divisible by 11). For a number like 7429, try primes in order: 7429 = 17 × 437 = 17 × 19 × 23."},{k:"h",t:"3. HCF and LCM by prime factorisation"},{k:"def",term:"HCF (Highest Common Factor)",t:"The greatest number that divides each of the given numbers exactly. Also called GCD."},{k:"def",term:"LCM (Lowest Common Multiple)",t:"The smallest number that is divisible by each of the given numbers."},{k:"formulas",rows:[["\\text{HCF} = \\text{product of the } \\textbf{smallest}\\text{ power of each } \\textbf{common}\\text{ prime}","highest common factor"],["\\text{LCM} = \\text{product of the } \\textbf{greatest}\\text{ power of } \\textbf{every}\\text{ prime present}","lowest common multiple"],["\\text{HCF}(a,b)\\times\\text{LCM}(a,b) = a\\times b","true for TWO positive integers only"]]},{k:"derive",title:"Worked (NCERT example type): HCF and LCM of 6, 72 and 120",steps:["$6 = 2\\times3$, $72 = 2^3\\times3^2$, $120 = 2^3\\times3\\times5$.","Common primes: 2 and 3. Smallest powers: $2^1$ and $3^1$. HCF $= 2\\times3 = 6$.","All primes 2, 3, 5 with greatest powers $2^3$, $3^2$, $5^1$. LCM $= 8\\times9\\times5 = 360$.","Note: $6\\times360 = 2160 \\ne 6\\times72\\times120$: the product rule fails for three numbers."]},{k:"list",items:["HCF of two numbers is always a factor of their LCM.","HCF ≤ the smallest of the numbers; LCM ≥ the largest of the numbers.","If one number divides the other (e.g. 6 and 18), HCF = the smaller, LCM = the larger.","For co-prime numbers, HCF = 1 and LCM = their product."]},{k:"trap",t:"For THREE numbers, $\\text{HCF}\\times\\text{LCM} \\ne$ the product. Example: 2, 3, 4 have HCF 1 and LCM 12, but the product is 24."},{k:"h",t:"4. Word problems: HCF or LCM?"},{k:"table",head:["Words in the question","Use","Why"],rows:[["greatest / largest number that divides …; maximum number of students in each row; largest tile / length of a measuring rod","HCF","we need the biggest common divisor"],["… leaving remainders r₁, r₂","HCF of (a − r₁) and (b − r₂)","subtract the remainders first so the division is exact"],["least / smallest number divisible by …; when will they meet / ring / beep together again","LCM","we need the first common multiple"],["least number which when divided by … leaves remainder r in each case","LCM + r","a multiple of all, shifted by r"],["least number which increased by k is divisible by …","LCM − k","the number + k must be the LCM"]]},{k:"h",t:"5. Using FTA: can a number end in 0?"},{k:"p",t:"A number ends in 0 exactly when it is divisible by 10, i.e. when its prime factorisation contains **both 2 and 5**. Because the factorisation is unique (FTA), if 5 (or 2) is missing from it, no other factorisation can supply it."},{k:"derive",title:"Worked: can $6^n$ end with the digit 0?",steps:["$6^n = (2\\times3)^n = 2^n\\times3^n$.","For $6^n$ to end in 0, the prime 5 must occur in its factorisation.","The only primes in $2^n\\times3^n$ are 2 and 3, and by the uniqueness part of FTA there is no other factorisation.","So 5 is not a factor and $6^n$ can never end with 0, for any natural number n."]},{k:"p",t:"The same reasoning shows $4^n$, $8^n$, $12^n$, $9^n$ never end in 0, while $10^n$, $20^n$ always do. It also explains why expressions such as $7\\times11\\times13 + 13$ are composite: take out the common factor."},{k:"h",t:"6. Irrational numbers"},{k:"def",term:"Irrational number",t:"A real number that cannot be written in the form $\\frac pq$, where p and q are integers and $q \\ne 0$. Its decimal expansion is non-terminating and non-recurring. Examples: $\\sqrt2$, $\\sqrt3$, $\\sqrt{15}$, $\\pi$, $0.10110111011110\\ldots$"},{k:"law",name:"Theorem 1.2",t:"Let p be a prime number. If p divides $a^2$, then p divides a, where a is a positive integer."},{k:"derive",title:"Proof of Theorem 1.2 (uses FTA)",steps:["Let the prime factorisation of a be $a = p_1p_2\\cdots p_n$, where the $p_i$ are primes (not necessarily distinct).","Then $a^2 = (p_1p_2\\cdots p_n)(p_1p_2\\cdots p_n) = p_1^2p_2^2\\cdots p_n^2$.","p divides $a^2$, so p is one of the prime factors of $a^2$. By the uniqueness in FTA, the only prime factors of $a^2$ are $p_1, p_2, \\dots, p_n$.","So p is one of $p_1, p_2, \\dots, p_n$. Since a = $p_1p_2\\cdots p_n$, p divides a."]},{k:"law",name:"Theorem 1.3",t:"$\\sqrt2$ is irrational."},{k:"derive",title:"Proof: √2 is irrational (the full board answer)",steps:["Assume, to the contrary, that $\\sqrt2$ is rational. Then we can find integers a and b ($b \\ne 0$) with $\\sqrt2 = \\frac ab$. If a and b have a common factor other than 1, divide it out; so we may assume **a and b are co-prime**.","Then $b\\sqrt2 = a$. Squaring, $2b^2 = a^2$. So 2 divides $a^2$, and by Theorem 1.2, **2 divides a**.","Write $a = 2c$ for some integer c. Substituting, $2b^2 = 4c^2$, i.e. $b^2 = 2c^2$.","So 2 divides $b^2$, and again by Theorem 1.2, **2 divides b**.","Therefore a and b have 2 as a common factor. This contradicts the fact that a and b are co-prime. The contradiction arose from our assumption, so it is false: **$\\sqrt2$ is irrational.**"]},{k:"p",t:'**The same template proves $\\sqrt3$, $\\sqrt5$, $\\sqrt7$, … (any $\\sqrt p$, p prime) irrational:** replace 2 by p everywhere ("p divides $a^2$, so p divides a").'},{k:"h",t:"7. Irrationality of combinations"},{k:"list",items:["The sum or difference of a rational and an irrational number is irrational: $5 - \\sqrt3$, $3 + 2\\sqrt5$.","The product or quotient of a non-zero rational and an irrational number is irrational: $3\\sqrt2$, $\\frac{\\sqrt5}{7}$, $\\frac{1}{\\sqrt2} = \\frac{\\sqrt2}{2}$.","Two irrationals can give a rational result: $\\sqrt2 + (-\\sqrt2) = 0$; $\\sqrt2\\times\\sqrt8 = 4$; $\\frac{\\sqrt{12}}{\\sqrt3} = 2$."]},{k:"derive",title:"Template: prove $a + b\\sqrt p$ is irrational (given √p is irrational)",steps:["Assume, to the contrary, that $a + b\\sqrt p$ is rational, say $= \\frac rs$ with r, s co-prime integers and $s \\ne 0$.","Isolate the surd: $b\\sqrt p = \\frac rs - a$, so $\\sqrt p = \\dfrac{r - as}{bs}$.","Since r, s, a, b are integers, $\\dfrac{r - as}{bs}$ is rational, so $\\sqrt p$ would be rational.","This contradicts the fact that $\\sqrt p$ is irrational. Hence $a + b\\sqrt p$ is irrational."]},{k:"trap",t:"In the template proof you must USE the given fact that $\\sqrt p$ is irrational. If the question does not give it, first prove $\\sqrt p$ irrational (full 5-step proof), then do the second part."},{k:"hook",t:'HCF: "Small powers, Shared primes" (SS). LCM: "Large powers, aLL primes" (LL). Irrationality proof: "Assume → Square → Divides → Substitute → Divides → Contradict".'},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**3 marks:** Prove that $\\sqrt3$ is irrational.","Prove that $\\sqrt3$ is irrational."],["**3 marks:** Given that $\\sqrt3$ is irrational, prove that $5 + 2\\sqrt3$ is irrational.","Given that $\\sqrt3$ is irrational, prove"],["**5 marks:** Prove that $\\sqrt5$ is irrational. Hence show that $3 - \\frac{2}{\\sqrt5}$ is irrational.","is irrational. Hence show that"],["**2 marks:** Find the HCF and LCM of 6, 72 and 120 using prime factorisation, and check whether HCF × LCM equals the product.","and check whether HCF × LCM equals the product"],["**2 marks:** Given that HCF(306, 657) = 9, find LCM(306, 657).","Given that HCF(306, 657) = 9, find"],["**3 marks:** Sonia takes 18 minutes and Ravi 12 minutes to go once round a circular path. If they start together from the same point in the same direction, after how many minutes will they meet again at the starting point?","Sonia takes 18 minutes to drive one round"],["**3 marks:** Find the HCF and LCM of 84, 90 and 120, and the greatest number of identical gift packs that can be made from 84 pens, 90 pencils and 120 erasers with nothing left over.","the greatest number of identical gift packs"],["**2 marks:** Find the largest number that divides 245 and 1029, leaving remainder 5 in each case.","divides 245 and 1029, leaving remainder 5"],["**2 marks:** Check whether $6^n$ can end with the digit 0 for any natural number n.","can end with the digit 0 for any natural number n"],["**2 marks:** Without actually finding prime factors, explain why 3 × 5 × 7 + 7 is composite.","Without actually finding prime factors"],["**3 marks:** Find the largest number that divides 2053 and 967 leaving remainders 5 and 7 respectively.","Find the largest number that divides 2053 and 967"],["**3 marks:** 60, 84 and 108 participants speak Hindi, English and Sanskrit. Find the least number of rooms if each room holds the same number of people, all speaking one language.","At a seminar, 60 participants speak Hindi"],["**3 marks:** Find the greatest number less than 10000 that is exactly divisible by 48, 60 and 65.","Find the greatest number less than 10000"],["**1 mark:** If $1080 = 2^p\\times3^q\\times5$, find $p - q$.","If $1080 = 2^p\\times3^q\\times5$"],["**1 mark:** Two numbers are in the ratio 4 : 5 and their HCF is 11. Find their LCM.","Two numbers are in the ratio 4 : 5 and their HCF is 11"],["**1 mark:** What is the ratio of HCF to LCM of the least composite number and the least prime number?","ratio of HCF to LCM of the least composite"]]}],questions:[o("1",2,"Consider the numbers $4^n$, where n is a natural number. Check whether there is any value of n for which $4^n$ ends with the digit zero.",`If $4^n$ ended with the digit 0, it would be divisible by 5, i.e. its prime factorisation would contain 5. **(½)**
But:
$4^n = (2^2)^n = 2^{2n}$
The only prime is 2. **(½)**
By the uniqueness of prime factorisation (FTA), there is no other factorisation, so 5 is not a factor. **(½)**
Therefore, there is no natural number n for which $4^n$ ends with 0. **(½)**`),o("2",2,"Find the LCM and HCF of 6 and 20 by the prime factorisation method.",`By the prime factorisation method:
$6 = 2^1\\times3^1$
$20 = 2^2\\times5^1$ **(1)**
$\\text{HCF} = 2^1 = 2$
$\\text{LCM} = 2^2\\times3\\times5 = 60$ **(1)**
Therefore, HCF = 2 and LCM = 60.`),o("3",2,"Find HCF(96, 404) by prime factorisation. Hence find their LCM.",`By prime factorisation:
$96 = 2^5\\times3$
$404 = 2^2\\times101$
$\\text{HCF} = 2^2 = 4$ **(1)**
Using HCF × LCM = product of the two numbers:
$\\text{LCM} = \\dfrac{96\\times404}{\\text{HCF}} = \\dfrac{38784}{4} = 9696$ **(1)**
Therefore, HCF(96, 404) = 4 and LCM(96, 404) = 9696.`),o("4",2,"Find the HCF and LCM of 6, 72 and 120 using prime factorisation.",`By prime factorisation:
$6 = 2\\times3$
$72 = 2^3\\times3^2$
$120 = 2^3\\times3\\times5$ **(1)**
$\\text{HCF} = 2\\times3 = 6$
$\\text{LCM} = 2^3\\times3^2\\times5 = 360$ **(1)**
Therefore, HCF = 6 and LCM = 360.`),o("5",3,"Prove that $\\sqrt3$ is irrational.",`**To prove:** $\\sqrt3$ is irrational.
**Proof (by contradiction):**
Let us assume, to the contrary, that $\\sqrt3$ is rational.
Then we can write
$\\sqrt3 = \\frac ab$
where a and b are co-prime integers and $b \\ne 0$. **(½)**
Then:
$b\\sqrt3 = a$
Squaring both sides:
$3b^2 = a^2$ … (i)
So 3 divides $a^2$, and therefore 3 divides a (Theorem 1.2: if a prime divides $a^2$, it divides a). **(1)**
Let $a = 3c$ for some integer c. Substituting in (i):
$3b^2 = 9c^2$
$b^2 = 3c^2$
So 3 divides $b^2$, and therefore 3 divides b (Theorem 1.2). **(1)**
Thus 3 is a common factor of a and b.
This contradicts our assumption that a and b are co-prime.
So our assumption is wrong.
Hence, $\\sqrt3$ is irrational. **(½)**`),o("6",3,"Show that $5 - \\sqrt3$ is irrational.",`**To prove:** $5 - \\sqrt3$ is irrational.
**Proof (by contradiction):**
Let us assume, to the contrary, that $5 - \\sqrt3$ is rational.
Then we can write
$5 - \\sqrt3 = \\frac ab$
where a and b are co-prime integers and $b \\ne 0$. **(½)**
Rearranging:
$\\sqrt3 = 5 - \\frac ab = \\frac{5b - a}{b}$ **(1)**
Since a and b are integers, $\\frac{5b - a}{b}$ is rational, so $\\sqrt3$ would be rational. **(1)**
But this contradicts the fact that $\\sqrt3$ is irrational.
So our assumption is wrong.
Hence, $5 - \\sqrt3$ is irrational. **(½)**`),o("7",3,"Show that $3\\sqrt2$ is irrational.",`**To prove:** $3\\sqrt2$ is irrational.
**Proof:**
Assume, to the contrary, that:
$3\\sqrt2 = \\frac ab$, where a and b are co-prime integers, $b \\ne 0$. **(½)**
Then:
$\\sqrt2 = \\dfrac{a}{3b}$ **(1)**
Since 3, a and b are integers, $\\frac a{3b}$ is rational, so $\\sqrt2$ would be rational. **(1)**
This contradicts the fact that $\\sqrt2$ is irrational.
Hence $3\\sqrt2$ is irrational. **(½)**`),{kind:"sa",marks:3,src:"NCERT Theorem 1.2",q:"Let p be a prime number. If p divides $a^2$, prove that p divides a, where a is a positive integer.",a:`**Given:** p is a prime number, a is a positive integer and p divides $a^2$.
**To prove:** p divides a.
**Proof:**
Let $a = p_1p_2\\cdots p_n$ be the prime factorisation of a. **(½)**
Then:
$a^2 = p_1^2p_2^2\\cdots p_n^2$ **(½)**
Given that p divides $a^2$, p is a prime factor of $a^2$.
By the uniqueness of prime factorisation (FTA), the only prime factors of $a^2$ are $p_1, \\dots, p_n$, so p is one of them. **(1½)**
Since $a = p_1p_2\\cdots p_n$, p divides a. **(½)**
Hence proved.`},{kind:"sa",marks:3,src:"NCERT Theorem 1.3",q:"Prove that $\\sqrt2$ is irrational.",a:`**To prove:** $\\sqrt2$ is irrational.
**Proof (by contradiction):**
Let us assume, to the contrary, that $\\sqrt2$ is rational.
Then we can write
$\\sqrt2 = \\frac ab$
where a and b are co-prime integers and $b \\ne 0$. **(½)**
Squaring both sides:
$2 = \\frac{a^2}{b^2}$
$a^2 = 2b^2$ … (i)
So 2 divides $a^2$, and therefore 2 divides a (if a prime divides $a^2$, it divides a). **(1)**
Let $a = 2c$ for some integer c. Substituting in (i):
$4c^2 = 2b^2$
$b^2 = 2c^2$
So 2 divides $b^2$, and therefore 2 divides b (by the same theorem). **(1)**
Thus 2 is a common factor of a and b.
This contradicts our assumption that a and b are co-prime.
So our assumption is wrong.
Hence, $\\sqrt2$ is irrational. **(½)**`,tip:'State "a and b are co-prime" at the start and "contradiction" at the end: both carry marks.'},i("1.1 Q1 (i)–(ii)",2,"Express as a product of prime factors: (i) 140 (ii) 156.",`**(i)**
$140 = 2\\times70 = 2\\times2\\times35 = 2^2\\times5\\times7$ **(1)**
**(ii)**
$156 = 2\\times78 = 2\\times2\\times39 = 2^2\\times3\\times13$ **(1)**`),i("1.1 Q1 (iii)",2,"Express 3825 as a product of its prime factors.",`Dividing by primes, one step at a time:
$3825 \\div 3 = 1275$
$1275 \\div 3 = 425$
$425 \\div 5 = 85$
$85 \\div 5 = 17$
Therefore, $3825 = 3^2\\times5^2\\times17$.`),i("1.1 Q1 (iv)",2,"Express 5005 as a product of its prime factors.",`Dividing by primes, one step at a time:
$5005 \\div 5 = 1001$
$1001 \\div 7 = 143$
$143 \\div 11 = 13$
Therefore, $5005 = 5\\times7\\times11\\times13$.`),i("1.1 Q1 (v)",2,"Express 7429 as a product of its prime factors.",`7429 is not divisible by 2, 3, 5, 7, 11 or 13.
$7429 \\div 17 = 437$
$437 \\div 19 = 23$
Therefore, $7429 = 17\\times19\\times23$.`,{tip:"Keep trying primes in order; it is fine to show the failed tests briefly."}),i("1.1 Q2 (i)",2,"Find the LCM and HCF of 26 and 91 and verify that LCM × HCF = product of the two numbers.",`By prime factorisation:
$26 = 2\\times13$
$91 = 7\\times13$
$\\text{HCF} = 13$
$\\text{LCM} = 2\\times7\\times13 = 182$ **(1)**
**Verification:**
$\\text{LCM}\\times\\text{HCF} = 182\\times13 = 2366$
$26\\times91 = 2366$
Therefore, LCM × HCF = product of the two numbers. Verified. **(1)**`),i("1.1 Q2 (ii)",2,"Find the LCM and HCF of 510 and 92 and verify that LCM × HCF = product of the two numbers.",`By prime factorisation:
$510 = 2\\times3\\times5\\times17$
$92 = 2^2\\times23$
$\\text{HCF} = 2$
$\\text{LCM} = 2^2\\times3\\times5\\times17\\times23 = 23460$ **(1)**
**Verification:**
$\\text{LCM}\\times\\text{HCF} = 23460\\times2 = 46920$
$510\\times92 = 46920$
Therefore, LCM × HCF = product of the two numbers. Verified. **(1)**`),i("1.1 Q2 (iii)",2,"Find the LCM and HCF of 336 and 54 and verify that LCM × HCF = product of the two numbers.",`By prime factorisation:
$336 = 2^4\\times3\\times7$
$54 = 2\\times3^3$
$\\text{HCF} = 2\\times3 = 6$
$\\text{LCM} = 2^4\\times3^3\\times7 = 3024$ **(1)**
**Verification:**
$\\text{LCM}\\times\\text{HCF} = 3024\\times6 = 18144$
$336\\times54 = 18144$
Therefore, LCM × HCF = product of the two numbers. Verified. **(1)**`),i("1.1 Q3 (i)",2,"Find the LCM and HCF of 12, 15 and 21 by prime factorisation.",`By prime factorisation:
$12 = 2^2\\times3$
$15 = 3\\times5$
$21 = 3\\times7$
$\\text{HCF} = 3$
$\\text{LCM} = 2^2\\times3\\times5\\times7 = 420$
Therefore, HCF = 3 and LCM = 420.`),i("1.1 Q3 (ii)",2,"Find the LCM and HCF of 17, 23 and 29 by prime factorisation.",`17, 23 and 29 are all **prime**, so they share no common factor except 1.
$\\text{HCF} = 1$
$\\text{LCM} = 17\\times23\\times29 = 11339$
Therefore, HCF = 1 and LCM = 11339.`),i("1.1 Q3 (iii)",2,"Find the LCM and HCF of 8, 9 and 25 by prime factorisation.",`By prime factorisation:
$8 = 2^3$
$9 = 3^2$
$25 = 5^2$
There is no common prime.
$\\text{HCF} = 1$
$\\text{LCM} = 2^3\\times3^2\\times5^2 = 1800$
Therefore, HCF = 1 and LCM = 1800.`),i("1.1 Q4",2,"Given that HCF(306, 657) = 9, find LCM(306, 657).",`**Given:** HCF(306, 657) = 9.
We know that HCF × LCM = product of the two numbers. **(1)**
$\\text{LCM} = \\dfrac{306\\times657}{9} = 34\\times657 = 22338$ **(1)**
Therefore, LCM(306, 657) = 22338.`,{value:22338}),i("1.1 Q5",2,"Check whether $6^n$ can end with the digit 0 for any natural number n.",`**To prove:** $6^n$ cannot end with the digit 0 for any natural number n.
**Proof (by contradiction):**
Suppose $6^n$ ends with the digit 0 for some natural number n.
Then $6^n$ is divisible by 10, so its prime factorisation must contain both 2 and 5. **(½)**
But:
$6^n = (2 \\times 3)^n = 2^n \\times 3^n$ **(½)**
By the Fundamental Theorem of Arithmetic this prime factorisation is unique, and the prime 5 does not appear in it. **(½)**
This is a contradiction.
Hence, $6^n$ cannot end with the digit 0 for any natural number n. **(½)**`),i("1.1 Q6",2,"Explain why $7\\times11\\times13 + 13$ and $7\\times6\\times5\\times4\\times3\\times2\\times1 + 5$ are composite numbers.",`**First number:**
$7\\times11\\times13 + 13 = 13(7\\times11 + 1) = 13\\times78$
It has factors 13 and 78 besides 1 and itself, so it is composite. **(1)**
**Second number:**
$7\\times6\\times5\\times4\\times3\\times2\\times1 + 5 = 5(7\\times6\\times4\\times3\\times2\\times1 + 1) = 5\\times1009$
It has the factor 5, so it is composite. **(1)**`),i("1.1 Q7",3,"There is a circular path around a sports field. Sonia takes 18 minutes to drive one round, while Ravi takes 12 minutes. They start at the same point, at the same time, going in the same direction. After how many minutes will they meet again at the starting point?",`**Given:** Sonia takes 18 minutes and Ravi takes 12 minutes for one round.
They meet at the start when the time is a multiple of both 18 and 12, the first such time being their LCM. **(1)**
By prime factorisation:
$18 = 2\\times3^2$
$12 = 2^2\\times3$
$\\text{LCM} = 2^2\\times3^2 = 36$ **(1½)**
Therefore, they meet again at the starting point after **36 minutes**. **(½)**`,{value:36}),i("1.2 Q1",3,"Prove that $\\sqrt5$ is irrational.",`**To prove:** $\\sqrt5$ is irrational.
**Proof (by contradiction):**
Let us assume, to the contrary, that $\\sqrt5$ is rational.
Then we can write
$\\sqrt5 = \\frac ab$
where a and b are co-prime integers and $b \\ne 0$. **(½)**
Then:
$b\\sqrt5 = a$
Squaring both sides:
$5b^2 = a^2$ … (i)
So 5 divides $a^2$, and therefore 5 divides a (if a prime divides $a^2$, it divides a). **(1)**
Let $a = 5c$ for some integer c. Substituting in (i):
$5b^2 = 25c^2$
$b^2 = 5c^2$
So 5 divides $b^2$, and therefore 5 divides b (by the same theorem). **(1)**
Thus 5 is a common factor of a and b.
This contradicts our assumption that a and b are co-prime.
So our assumption is wrong.
Hence, $\\sqrt5$ is irrational. **(½)**`),i("1.2 Q2",3,"Prove that $3 + 2\\sqrt5$ is irrational.",`**To prove:** $3 + 2\\sqrt5$ is irrational.
**Proof (by contradiction):**
Let us assume, to the contrary, that $3 + 2\\sqrt5$ is rational.
Then we can write
$3 + 2\\sqrt5 = \\frac ab$
where a and b are co-prime integers and $b \\ne 0$. **(½)**
Rearranging:
$2\\sqrt5 = \\frac ab - 3 = \\frac{a - 3b}{b}$
$\\sqrt5 = \\frac{a - 3b}{2b}$ **(1)**
Since a and b are integers, $\\frac{a - 3b}{2b}$ is rational, so $\\sqrt5$ would be rational. **(1)**
But this contradicts the fact that $\\sqrt5$ is irrational (Ex 1.2 Q1).
So our assumption is wrong.
Hence, $3 + 2\\sqrt5$ is irrational. **(½)**`),i("1.2 Q3 (i)",2,"Prove that $\\dfrac1{\\sqrt2}$ is irrational.",`**To prove:** $\\frac1{\\sqrt2}$ is irrational.
**Proof (by contradiction):**
Let us assume, to the contrary, that $\\frac1{\\sqrt2}$ is rational.
Then we can write
$\\frac1{\\sqrt2} = \\frac ab$
where a and b are co-prime integers, $a \\ne 0$ and $b \\ne 0$.
Taking reciprocals:
$\\sqrt2 = \\frac ba$ **(1)**
Since a and b are integers, $\\frac ba$ is rational, so $\\sqrt2$ would be rational.
But this contradicts the fact that $\\sqrt2$ is irrational.
Hence, $\\frac1{\\sqrt2}$ is irrational. **(1)**`),i("1.2 Q3 (ii)",2,"Prove that $7\\sqrt5$ is irrational.",`**To prove:** $7\\sqrt5$ is irrational.
**Proof (by contradiction):**
Let us assume, to the contrary, that $7\\sqrt5$ is rational.
Then we can write
$7\\sqrt5 = \\frac ab$
where a and b are co-prime integers and $b \\ne 0$.
Dividing both sides by 7:
$\\sqrt5 = \\frac a{7b}$ **(1)**
Since a and b are integers, $\\frac a{7b}$ is rational, so $\\sqrt5$ would be rational.
But this contradicts the fact that $\\sqrt5$ is irrational.
Hence, $7\\sqrt5$ is irrational. **(1)**`),i("1.2 Q3 (iii)",2,"Prove that $6 + \\sqrt2$ is irrational.",`**To prove:** $6 + \\sqrt2$ is irrational.
**Proof (by contradiction):**
Let us assume, to the contrary, that $6 + \\sqrt2$ is rational.
Then we can write
$6 + \\sqrt2 = \\frac ab$
where a and b are co-prime integers and $b \\ne 0$.
Rearranging:
$\\sqrt2 = \\frac ab - 6 = \\frac{a - 6b}{b}$ **(1)**
Since a and b are integers, $\\frac{a - 6b}{b}$ is rational, so $\\sqrt2$ would be rational.
But this contradicts the fact that $\\sqrt2$ is irrational.
Hence, $6 + \\sqrt2$ is irrational. **(1)**`),e("The LCM of the smallest two-digit composite number and the smallest composite number is",["12","4","20","44"],"20",`• Smallest two-digit composite number = 10
• Smallest composite number = 4
$\\text{LCM}(10, 4) = 20$
Therefore, the answer is **(c)** 20.`,"Exemplar-style"),e("If the HCF of 65 and 117 is expressible in the form $65m - 117$, then m is",["4","2","1","3"],"2",`By prime factorisation:
$65 = 5\\times13$
$117 = 9\\times13$
So HCF = 13. Given that the HCF = 65m − 117:
$65m - 117 = 13 \\Rightarrow 65m = 130 \\Rightarrow m = 2$
Therefore, the answer is **(b)** 2.`,"Exemplar-style"),e("The number $\\left(5 - 3\\sqrt5 + \\sqrt5\\right)$ is",["an integer","a rational number","an irrational number","a whole number"],"an irrational number",`It simplifies to:
$5 - 3\\sqrt5 + \\sqrt5 = 5 - 2\\sqrt5$
rational − (rational × irrational) = irrational.
Therefore, the answer is **(c)** an irrational number.`,"Exemplar-style"),e("Which of these is a rational number?",["$\\sqrt{23}$","$\\sqrt{225}$","$\\pi$","$\\sqrt5 + 1$"],"$\\sqrt{225}$",`• $\\sqrt{225} = 15$, a whole number, so it is **rational**.
• $\\sqrt{23}$ (23 is not a perfect square), $\\pi$ and $\\sqrt5 + 1$ are irrational.
Therefore, the answer is **(b)** $\\sqrt{225}$.`,"Exemplar-style"),{kind:"vsa",marks:2,src:"Exemplar-style",q:"Can two numbers have 18 as their HCF and 380 as their LCM? Give a reason.",a:`No. The HCF of two numbers always divides their LCM. **(1)**
Here:
$380 = 18\\times21 + 2$
So $380 \\div 18$ is not an integer, and such numbers cannot exist. **(1)**`},{kind:"vsa",marks:2,src:"Exemplar-style",q:"Without actually finding prime factors, explain why 3 × 5 × 7 + 7 is composite.",a:`$3\\times5\\times7 + 7 = 7(3\\times5 + 1) = 7\\times16$ **(1)**
It has factors 7 and 16 besides 1 and itself (more than two factors).
Therefore, it is a composite number. **(1)**`},{kind:"sa",marks:3,src:"Exemplar-style",q:"Prove that $\\sqrt2$ is irrational, and hence show that $5\\sqrt2 - 3$ is irrational.",a:`**Part 1. To prove:** $\\sqrt2$ is irrational.
Assume $\\sqrt2 = \\frac ab$, where a, b are co-prime integers, $b \\ne 0$. Then:
$a^2 = 2b^2$
So 2 divides $a^2$ and hence a. With $a = 2c$:
$b^2 = 2c^2$
So 2 divides b. This contradicts co-primeness, so $\\sqrt2$ is irrational. **(1½)**
**Part 2. To prove:** $5\\sqrt2 - 3$ is irrational.
Assume $5\\sqrt2 - 3 = \\frac pq$ (p, q co-prime integers, $q \\ne 0$). Then:
$\\sqrt2 = \\dfrac{p + 3q}{5q}$
This is rational. **(1)**
This contradicts the irrationality of $\\sqrt2$.
Hence $5\\sqrt2 - 3$ is irrational. **(½)**`},e("The HCF of the smallest prime number and the smallest composite number is",["1","2","4","8"],"2",`• Smallest prime = 2
• Smallest composite = $4 = 2\\times2$
$\\text{HCF}(2, 4) = 2$
Therefore, the answer is **(b)** 2.`),e("If two positive integers p and q can be expressed as $p = ab^2$ and $q = a^3b$, where a and b are prime numbers, then LCM(p, q) is",["$ab$","$a^2b^2$","$a^3b^2$","$a^3b^3$"],"$a^3b^2$",`LCM takes the greatest power of each prime: $a^3$ and $b^2$.
$\\text{LCM}(p, q) = a^3b^2$
Therefore, the answer is **(c)** $a^3b^2$.`),e("The product of a non-zero rational number and an irrational number is",["always irrational","always rational","rational or irrational","one"],"always irrational",`If $r\\cdot x$ were rational for rational $r \\ne 0$, then:
$x = \\frac{rx}{r}$
This would be rational: a contradiction.
Therefore, the answer is **(a)** always irrational.`),e("The LCM of two numbers is 182 and their HCF is 13. If one number is 26, the other is",["91","78","52","104"],"91",`For two numbers, HCF × LCM = product of the numbers.
Let the other number be x.
$26\\times x = 13\\times182$
$x = \\frac{2366}{26} = 91$
Therefore, the answer is **(a)** 91.`),e("Which of these is irrational?",["$\\sqrt{16}$","$(\\sqrt3)^2$","$\\sqrt{12}\\times\\sqrt3$","$2+\\sqrt5$"],"$2+\\sqrt5$",`Simplify each:
• $\\sqrt{16} = 4$ — rational
• $(\\sqrt3)^2 = 3$ — rational
• $\\sqrt{12}\\times\\sqrt3 = \\sqrt{36} = 6$ — rational
• $2 + \\sqrt5$: rational + irrational = **irrational** ✓
Therefore, the answer is **(d)** $2+\\sqrt5$.`),e("If $n$ is a natural number, $9^n - 4^n$ always ends with",["0","5","3","cannot be decided"],"5",`Last digits:
• $9^n$ ends in 9 or 1, $4^n$ in 4 or 6 (same parity of n).
• 9 − 4 = 5 and 1 − 6 → 11 − 6 = 5.
So it always ends in 5.
Therefore, the answer is **(b)** 5.`),e("The exponent of 2 in the prime factorisation of 144 is",["4","5","6","3"],"4",`$144 = 2\\times72 = 2^2\\times36 = 2^3\\times18 = 2^4\\times9 = 2^4\\times3^2$
The power of 2 is **4**.
Therefore, the answer is **(a)** 4.`),e("$a = 2^3\\times3$, $b = 2\\times3\\times5$, $c = 3^n\\times5$, and LCM(a, b, c) $= 2^3\\times3^2\\times5$. Then n is",["1","2","3","4"],"2",`LCM takes the greatest power of 3, which is $3^2$.
a and b have only $3^1$, so $n = 2$.
Therefore, the answer is **(b)** 2.`),m("$6^n$ can never end with the digit 0 for any natural number n.","A number ends with 0 if its prime factorisation contains both 2 and 5.",0,`• **Assertion:** $6^n = 2^n3^n$ has no factor 5, so it cannot end in 0. A is **true**.
• **Reason:** R is **true**, and R is exactly the reason, so R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),m("For any two positive integers, HCF × LCM = product of the numbers.","For any three positive integers, HCF × LCM = product of the numbers.",2,`• **Assertion:** A is **true**. The relation holds only for two numbers.
• **Reason:** R is **false**. Counterexample for three: 2, 3, 4 → 1 × 12 ≠ 24.
Therefore, the answer is **(c)** A is true but R is false.`),m("$\\sqrt3\\times\\sqrt{12}$ is a rational number.","The product of two irrational numbers is always irrational.",2,`• **Assertion:** $\\sqrt3\\times\\sqrt{12} = \\sqrt{36} = 6$ is rational, so A is **true**.
• **Reason:** R is **false** (this example disproves it).
Therefore, the answer is **(c)** A is true but R is false.`),t(2,"Find the HCF and LCM of 6, 72 and 120 using prime factorisation, and check whether HCF × LCM equals the product.",`By prime factorisation:
$6 = 2\\times3$
$72 = 2^3\\times3^2$
$120 = 2^3\\times3\\times5$
$\\text{HCF} = 6$
$\\text{LCM} = 360$ **(1)**
Checking:
• HCF × LCM $= 2160$
• Product $= 51840$
These are not equal, because the rule is only for two numbers. **(1)**`),t(2,"Two bells ring at intervals of 18 minutes and 45 minutes. If they ring together at 8:00 a.m., when will they next ring together?",`By prime factorisation:
$18 = 2\\times3^2$
$45 = 3^2\\times5$
$\\text{LCM} = 2\\times3^2\\times5 = 90$ minutes **(1)**
Therefore, they ring together again after 90 min, i.e. at **9:30 a.m.** **(1)**`),t(2,"Find the largest number that divides 245 and 1029, leaving remainder 5 in each case.",`The number divides the following exactly:
$245 - 5 = 240$
$1029 - 5 = 1024$ **(½)**
By prime factorisation:
$240 = 2^4\\times3\\times5$
$1024 = 2^{10}$ **(1)**
$\\text{HCF} = 2^4 = 16$ **(½)**
Therefore, the required number is 16.`,{value:16}),t(2,"Find the least number which when divided by 12, 16 and 24 leaves remainder 7 in each case.",`LCM(12, 16, 24):
$12 = 2^2\\cdot3$
$16 = 2^4$
$24 = 2^3\\cdot3$
$\\text{LCM} = 2^4\\times3 = 48$ **(1)**
$\\text{Required number} = 48 + 7 = 55$ **(1)**
Therefore, the least number is 55.`,{value:55}),t(3,"Find the largest number that divides 2053 and 967 leaving remainders 5 and 7 respectively.",`The number divides the following exactly:
$2053 - 5 = 2048$
$967 - 7 = 960$ **(1)**
By prime factorisation:
$2048 = 2^{11}$
$960 = 2^6\\times3\\times5$ **(1)**
$\\text{HCF} = 2^6 = 64$
Therefore, the required number is **64**. **(1)**`,{value:64,tip:"Subtract the remainders first; that step is where most students lose the mark."}),t(3,"Find the smallest number which, when increased by 17, is exactly divisible by both 520 and 468.",`By prime factorisation:
$520 = 2^3\\times5\\times13$
$468 = 2^2\\times3^2\\times13$ **(1)**
$\\text{LCM} = 2^3\\times3^2\\times5\\times13 = 4680$ **(1)**
$\\text{Required number} = 4680 - 17 = 4663$ **(1)**
Therefore, the smallest number is 4663.`,{value:4663}),t(3,"Given that $\\sqrt3$ is irrational, prove that $5 + 2\\sqrt3$ is irrational.",`**Given:** $\\sqrt3$ is irrational.
**To prove:** $5 + 2\\sqrt3$ is irrational.
**Proof:**
Assume $5 + 2\\sqrt3 = \\frac ab$, where a and b are co-prime integers, $b \\ne 0$. **(½)**
Then:
$2\\sqrt3 = \\frac{a - 5b}{b}$
$\\sqrt3 = \\frac{a - 5b}{2b}$ **(1)**
The RHS is rational, so $\\sqrt3$ would be rational. **(1)**
This contradicts the given fact that $\\sqrt3$ is irrational.
Hence $5 + 2\\sqrt3$ is irrational. **(½)**`),t(3,"Prove that $2\\sqrt3 - 1$ is irrational, given that $\\sqrt3$ is irrational.",`**Given:** $\\sqrt3$ is irrational.
**To prove:** $2\\sqrt3 - 1$ is irrational.
**Proof:**
Assume, to the contrary, that $2\\sqrt3 - 1$ is rational:
$2\\sqrt3 - 1 = \\frac ab$, where a and b are co-prime integers and $b \\ne 0$. **(½)**
Then:
$2\\sqrt3 = \\frac ab + 1 = \\dfrac{a + b}{b}$
$\\sqrt3 = \\dfrac{a + b}{2b}$ **(1)**
Since a and b are integers and $2b \\ne 0$, $\\dfrac{a + b}{2b}$ is rational, so $\\sqrt3$ would be rational. **(1)**
This contradicts the given fact that $\\sqrt3$ is irrational.
Hence, $2\\sqrt3 - 1$ is irrational. **(½)**`),t(3,"Three numbers 84, 90 and 120. Find their HCF and LCM, and the greatest number of identical gift packs that can be made using 84 pens, 90 pencils and 120 erasers with nothing left over.",`By prime factorisation:
$84 = 2^2\\times3\\times7$
$90 = 2\\times3^2\\times5$
$120 = 2^3\\times3\\times5$ **(1)**
$\\text{HCF} = 2\\times3 = 6$
$\\text{LCM} = 2^3\\times3^2\\times5\\times7 = 2520$ **(1)**
Therefore, the greatest number of identical packs = HCF = **6** (each with 14 pens, 15 pencils, 20 erasers). **(1)**`),t(5,"Prove that $\\sqrt5$ is irrational. Hence show that $3 - \\frac{2}{\\sqrt5}$ is irrational.",`**Part 1. To prove:** $\\sqrt5$ is irrational.
**Proof:**
Assume, to the contrary, that $\\sqrt5 = \\frac ab$, where a and b are co-prime integers and $b \\ne 0$. **(½)**
Then:
$b\\sqrt5 = a$
Squaring both sides:
$5b^2 = a^2$
So 5 divides $a^2$, hence 5 divides a. **(1)**
Let $a = 5c$. Then:
$5b^2 = 25c^2 \\Rightarrow b^2 = 5c^2$
So 5 divides $b^2$, hence 5 divides b. **(1)**
So 5 is a common factor of a and b, contradicting that they are co-prime.
Hence $\\sqrt5$ is irrational. **(½)**
**Part 2. To prove:** $3 - \\frac{2}{\\sqrt5}$ is irrational.
$3 - \\frac2{\\sqrt5} = 3 - \\frac{2\\sqrt5}{5}$
Assume it is rational, $= \\frac pq$ (p, q integers, $q \\ne 0$). Then:
$\\frac{2\\sqrt5}{5} = 3 - \\frac pq = \\frac{3q - p}{q}$
$\\sqrt5 = \\dfrac{5(3q - p)}{2q}$ **(1)**
Since p and q are integers, $\\frac{5(3q - p)}{2q}$ is rational, so $\\sqrt5$ would be rational, contradicting Part 1.
Hence $3 - \\frac{2}{\\sqrt5}$ is irrational. **(1)**`),t(5,"Three sets of English, Hindi and Mathematics books are to be stacked so that all books are stored topic-wise and the height of each stack is the same. There are 336 English, 240 Hindi and 96 Mathematics books, all of equal thickness. (a) Find the number of stacks of each subject. (b) Find the least number of stacks in all.",`Each stack must hold the same number of books, as many as possible: take the HCF of 336, 240 and 96. **(1)**
By prime factorisation:
$336 = 2^4\\times3\\times7$
$240 = 2^4\\times3\\times5$
$96 = 2^5\\times3$ **(1½)**
$\\text{HCF} = 2^4\\times3 = 48$
So there are 48 books per stack. **(1)**
**(a)** Number of stacks:
• English: $336/48 = 7$
• Hindi: $240/48 = 5$
• Maths: $96/48 = 2$ stacks **(1)**
**(b)** Least total:
$7 + 5 + 2 = 14$ stacks **(½)**`),{kind:"case",marks:4,src:"Board pattern",q:`A school is arranging a sports day. 420 students of Class IX and 130 students of Class X are to march in rows, each row containing students of only one class and every row having the same number of students.
(i) What is the maximum number of students in each row? (1)
(ii) How many rows are there for Class IX? (1)
(iii) Find the LCM of 420 and 130, and verify HCF × LCM = product. (2)`,a:`**(i)**
$420 = 2^2\\times3\\times5\\times7$
$130 = 2\\times5\\times13$
$\\text{HCF} = 2\\times5 = 10$
Therefore, there are 10 students per row.
**(ii)**
$420/10 = 42$
Therefore, there are 42 rows for Class IX.
**(iii)**
$\\text{LCM} = 2^2\\times3\\times5\\times7\\times13 = 5460$
**Verification:**
$10\\times5460 = 54600 = 420\\times130$ ✓`},{kind:"case",marks:4,src:"Board pattern",q:`A shopkeeper wants to pack 1260 chocolates and 924 toffees into boxes, each box having only one kind and every box having the same number of sweets, with the fewest boxes possible.
(i) How many sweets go in each box? (1)
(ii) How many boxes of chocolates are needed? (1)
(iii) How many boxes are needed in all? (2)`,a:`**(i)**
$1260 = 2^2\\times3^2\\times5\\times7$
$924 = 2^2\\times3\\times7\\times11$
$\\text{HCF} = 2^2\\times3\\times7 = 84$
Therefore, there are 84 sweets per box.
**(ii)**
$1260/84 = 15$
Therefore, 15 boxes of chocolates are needed.
**(iii)**
$\\text{Toffee boxes} = 924/84 = 11$
$\\text{Total} = 15 + 11 = 26$
Therefore, 26 boxes are needed in all.`},t(2,"Prove that $\\sqrt2 + \\sqrt3$ is irrational.",`**To prove:** $\\sqrt2 + \\sqrt3$ is irrational.
**Proof (by contradiction):**
Let us assume, to the contrary, that $\\sqrt2 + \\sqrt3$ is rational, say
$\\sqrt2 + \\sqrt3 = r$
where r is rational and $r \\ne 0$ (since $\\sqrt2 + \\sqrt3 > 0$).
Then:
$\\sqrt3 = r - \\sqrt2$
Squaring both sides:
$3 = r^2 - 2r\\sqrt2 + 2$ **(1)**
$2r\\sqrt2 = r^2 - 1$
$\\sqrt2 = \\frac{r^2 - 1}{2r}$
Since r is rational, $\\frac{r^2 - 1}{2r}$ is rational, so $\\sqrt2$ would be rational.
But this contradicts the fact that $\\sqrt2$ is irrational.
Hence, $\\sqrt2 + \\sqrt3$ is irrational. **(1)**`,{hard:!0}),t(3,"At a seminar, 60 participants speak Hindi, 84 speak English and 108 speak Sanskrit. Each room must hold the same number of participants, and everyone in a room must speak the same language. Find the least number of rooms needed.",`To use the fewest rooms, each room should hold as many participants as possible, so take the HCF of 60, 84 and 108. **(½)**
By prime factorisation:
$60 = 2^2\\times3\\times5$
$84 = 2^2\\times3\\times7$
$108 = 2^2\\times3^3$ **(1)**
$\\text{HCF} = 2^2\\times3 = 12$
So there are 12 participants per room. **(½)**
$\\text{Rooms} = \\frac{60 + 84 + 108}{12} = \\frac{252}{12} = 21$ **(1)**
Therefore, the least number of rooms needed is 21.`,{value:21,tip:'Words like "greatest number per group" or "least number of rooms/boxes" point to the HCF; "next time together" points to the LCM.'}),{...t(3,"Prove that $\\dfrac1{\\sqrt5}$ is an irrational number.",`**To prove:** $\\frac1{\\sqrt5}$ is irrational.
**Step 1: $\\sqrt5$ is irrational.**
Let us assume, to the contrary, that
$\\sqrt5 = \\frac ab$
where a and b are co-prime integers and $b \\ne 0$.
Squaring both sides:
$5b^2 = a^2$ … (i)
So 5 divides $a^2$, and therefore 5 divides a (5 is prime). **(1)**
Let $a = 5c$ for some integer c. Substituting in (i):
$5b^2 = 25c^2$
$b^2 = 5c^2$
So 5 divides $b^2$, and therefore 5 divides b.
Thus 5 is a common factor of a and b, which contradicts that they are co-prime.
Hence, $\\sqrt5$ is irrational. **(1)**
**Step 2: $\\frac1{\\sqrt5}$ is irrational.**
Let us assume, to the contrary, that
$\\frac1{\\sqrt5} = \\frac pq$
where p and q are co-prime integers, $p \\ne 0$ and $q \\ne 0$.
Taking reciprocals:
$\\sqrt5 = \\frac qp$
Since p and q are integers, $\\frac qp$ is rational, so $\\sqrt5$ would be rational, which contradicts Step 1.
Hence, $\\frac1{\\sqrt5}$ is irrational. **(1)**`,{tip:'No "given that $\\sqrt5$ is irrational" in the question means you must prove it first; that part carries 2 of the 3 marks.'}),src:"CBSE 2025"},{...t(3,"A window measuring 156 cm by 216 cm is to be fitted with a grill made of identical square panels, as large as possible, that cover the window exactly with no gaps. Find the side of each square panel and the number of panels needed.",`**Rule:** the largest square that fits exactly along both sides has side = HCF of the two lengths.
**Step 1:** By prime factorisation:
$156 = 2^2\\times3\\times13$
$216 = 2^3\\times3^3$ **(1)**
**Step 2:**
$\\text{HCF} = 2^2\\times3 = 12$
So each square panel has side **12 cm**. **(1)**
**Step 3:** Panels along the sides:
$156 \\div 12 = 13$
$216 \\div 12 = 18$
$\\text{Number of panels} = 13\\times18 = 234$
Therefore, each panel has side 12 cm and the number of panels is **234**. **(1)**`,{value:234}),src:"CBSE 2026"},{...t(3,"Find the greatest number less than 10000 that is exactly divisible by 48, 60 and 65.",`**Rule:** a number divisible by each of 48, 60 and 65 is a multiple of their LCM.
**Step 1:** By prime factorisation:
$48 = 2^4\\times3$
$60 = 2^2\\times3\\times5$
$65 = 5\\times13$ **(1)**
**Step 2:**
$\\text{LCM} = 2^4\\times3\\times5\\times13 = 3120$ **(1)**
**Step 3:** Multiples of 3120: 3120, 6240, 9360, 12480, …
Therefore, the greatest one below 10000 is **9360**. **(1)**
(The same method gives the greatest three-digit number divisible by 18, 24 and 36: LCM = 72, and $72\\times13 = 936$.)`,{value:9360}),src:"CBSE 2026 (also 2023)"},{...m("If m is a prime number, then HCF$(36m^2, 18m) = 18m$.","The HCF of two positive integers is never greater than the smaller of the two numbers.",1,`• **Assertion:** $36m^2 = 2^2\\times3^2\\times m^2$ and $18m = 2\\times3^2\\times m$, so HCF $= 2\\times3^2\\times m = 18m$. A is **true**.
• **Reason:** R is also **true** (the HCF is a factor of each number), but it only says the HCF is at most 18m; it does not show that it equals 18m. So R does not explain A.
Therefore, the answer is **(b)** Both A and R are true but R is not the correct explanation of A.`),src:"CBSE 2026"},{...m("$\\sqrt3 + \\sqrt5$ is an irrational number.","The sum of any two irrational numbers is always irrational.",2,`• **Assertion:** A is **true**. If $\\sqrt3 + \\sqrt5 = r$ (rational), then $\\sqrt5 = r - \\sqrt3$; squaring, $5 = r^2 - 2r\\sqrt3 + 3$, so $\\sqrt3 = \\frac{r^2 - 2}{2r}$ would be rational: a contradiction.
• **Reason:** R is **false**. $\\sqrt2$ and $-\\sqrt2$ are irrational, but their sum is 0, which is rational.
Therefore, the answer is **(c)** A is true but R is false.`),src:"CBSE 2026"},e("The value of $(-1)^n + (-1)^8$ is 0 when n is",["any natural number","an even natural number","an odd natural number","a multiple of 4"],"an odd natural number",`$(-1)^8 = 1$, so we need $(-1)^n = -1$.
$(-1)^n = -1$ exactly when n is odd.
Therefore, the answer is **(c)** an odd natural number.`,"CBSE 2025"),e("Which of these rational numbers lies between $\\sqrt3$ and $\\sqrt5$?",["1.414","1.6","2.1","2.5"],"2.1",`$\\sqrt3 \\approx 1.732$ and $\\sqrt5 \\approx 2.236$.
Only 2.1 lies between them. (Check by squaring: $2.1^2 = 4.41$, and $3 < 4.41 < 5$.)
Therefore, the answer is **(c)** 2.1.`,"CBSE 2025"),e("If $1080 = 2^p\\times3^q\\times5$, then $p - q$ is",["0","1","2","3"],"0",`By prime factorisation:
$1080 = 2\\times540 = 2^2\\times270 = 2^3\\times135$
$135 = 3^3\\times5$
$1080 = 2^3\\times3^3\\times5$
So $p = 3$, $q = 3$, and $p - q = 0$.
Therefore, the answer is **(a)** 0.`,"CBSE 2025 (also 2024)"),e("Two numbers are in the ratio 4 : 5 and their HCF is 11. Their LCM is",["20","110","220","440"],"220",`The numbers are $4\\times11 = 44$ and $5\\times11 = 55$ (4 and 5 are co-prime, so the HCF is exactly 11).
$\\text{LCM} = 4\\times5\\times11 = 220$
(Check: HCF × LCM $= 11\\times220 = 2420 = 44\\times55$ ✓.)
Therefore, the answer is **(c)** 220.`,"CBSE 2025 (also 2023)"),{...t(3,"Given that $\\sqrt6$ is irrational, prove that $(\\sqrt2 + \\sqrt3)^2$ is irrational.",`**Given:** $\\sqrt6$ is irrational.
**To prove:** $(\\sqrt2 + \\sqrt3)^2$ is irrational.
**Step 1:** Expand:
$(\\sqrt2 + \\sqrt3)^2 = 2 + 2\\sqrt6 + 3 = 5 + 2\\sqrt6$ **(1)**
**Step 2:** Assume, to the contrary, that $5 + 2\\sqrt6 = \\frac ab$, where a and b are co-prime integers, $b \\ne 0$. Then:
$\\sqrt6 = \\dfrac{a - 5b}{2b}$ **(1)**
**Step 3:** Since a and b are integers, $\\frac{a - 5b}{2b}$ is rational, so $\\sqrt6$ would be rational.
This contradicts the given fact, so $(\\sqrt2 + \\sqrt3)^2$ is irrational. **(1)**`),src:"CBSE 2024"},{kind:"case",marks:4,src:"CBSE 2024",q:`In a class game on prime numbers, the teacher first says the prime 2. Then some students each say one prime number (a prime may be said by more than one student). The product of all the primes said, including the teacher’s 2, is 173250.
(i) Write 173250 as a product of its prime factors. (1)
(ii) What is the smallest prime said by a student? (1)
(iii) (a) How many students took part in the game? (2)
OR
(iii) (b) Which prime was said the most times, and what is the largest prime said? (2)`,a:`**(i)**
$173250 = 2\\times86625$
$86625 = 3^2\\times9625$
$9625 = 5^3\\times77 = 5^3\\times7\\times11$
So $173250 = 2\\times3^2\\times5^3\\times7\\times11$.
**(ii)**
The teacher said the only 2, so the students’ primes are 3, 3, 5, 5, 5, 7, 11.
The smallest is **3**.
**(iii) (a)**
One prime per student, so the number of students = number of prime factors left after the teacher’s 2:
$2 + 3 + 1 + 1 = 7$
Therefore, **7** students took part.
**OR**
**(iii) (b)**
5 was said most often (3 times, from $5^3$); the largest prime said is **11**.`},e("If $\\text{HCF}(98, 28) = m$ and $\\text{LCM}(98, 28) = n$, then the value of $n - 7m$ is",["0","28","98","198"],"98",`By prime factorisation, $98 = 2\\times7^2$ and $28 = 2^2\\times7$.
$m = \\text{HCF} = 2\\times7 = 14$
$n = \\text{LCM} = 2^2\\times7^2 = 196$
$n - 7m = 196 - 7(14) = 196 - 98 = 98$
Therefore, the answer is **(c)** 98.`,"CBSE 2025"),e("Which of the following is a perfect square and is divisible by each of 16, 20 and 50?",["1200","100","3600","2400"],"3600",`$16 = 2^4$, $20 = 2^2\\times5$, $50 = 2\\times5^2$
$\\text{LCM}(16, 20, 50) = 2^4\\times5^2 = 400$
Any common multiple that is a perfect square has the form $400k^2$; among the given options, $3600 = 400\\times9 = 60^2$ is the only perfect square divisible by 400.
Therefore, the answer is **(c)** 3600.`,"CBSE 2025"),e("The sum of the exponents of prime factors in the prime factorisation of 4004 is",["5","4","3","2"],"5",`$4004 = 2^2\\times1001 = 2^2\\times7^1\\times11^1\\times13^1$
Sum of exponents:
$2 + 1 + 1 + 1 = 5$
Therefore, the answer is **(a)** 5.`,"CBSE 2025"),e("If $a^b = 32$, where a and b are positive integers, then the value of $b^{ab}$ is",["72","$5^{10}$","$2^{10}$","$5^{12}$"],"$5^{10}$",`Since $32 = 2^5$ and a, b are positive integers ($a^b = 32$ with b > 1), $a = 2$ and $b = 5$.
$b^{ab} = 5^{2\\times5} = 5^{10}$
Therefore, the answer is **(b)** $5^{10}$.`,"CBSE 2025"),e("If x is the LCM of 4, 6, 8 and y is the LCM of 3, 5, 7 and p is the LCM of x and y, then which of the following is true?",["$p = 35x$","$p = 4y$","$p = 8x$","$p = 16y$"],"$p = 35x$",`$x = \\text{LCM}(4, 6, 8) = 24 = 2^3\\times3$
$y = \\text{LCM}(3, 5, 7) = 105 = 3\\times5\\times7$
$p = \\text{LCM}(24, 105) = 2^3\\times3\\times5\\times7 = 24\\times35 = 35x$
Therefore, the answer is **(a)** $p = 35x$.`,"CBSE 2025"),{...t(2,"Two numbers are in the ratio $2 : 3$ and their LCM is 180. What is the HCF of these numbers?",`Let the HCF of the two numbers be h.
Since 2 and 3 are co-prime, the numbers are $2h$ and $3h$. **(½)**
$\\text{LCM}(2h, 3h) = 2\\times3\\times h = 6h$ **(½)**
Given that the LCM is 180:
$6h = 180 \\Rightarrow h = \\frac{180}{6} = 30$ **(½)**
Therefore, the HCF of the two numbers is **30**. **(½)**`,{value:30}),src:"CBSE 2023"},e("If $\\text{HCF}(2520, 6600) = 40$ and $\\text{LCM}(2520, 6600) = 252\\times k$, then the value of k is",["1650","1600","165","1625"],"1650",`Using $\\text{HCF}\\times\\text{LCM} = \\text{product of the two numbers}$:
$40\\times252k = 2520\\times6600$
$k = \\frac{2520}{252}\\times\\frac{6600}{40} = 10\\times165 = 1650$
Therefore, the answer is **(a)** 1650.`,"CBSE 2024"),{...t(2,"Can the number $15^n$, n being a natural number, end with the digit 0? Give reasons.",`For $15^n$ to end with the digit 0, it must be divisible by 10, so its prime factorisation must contain both 2 and 5. **(½)**
Here:
$15^n = (3\\times5)^n = 3^n\\times5^n$
Its only prime factors are 3 and 5. **(½)**
By the uniqueness of prime factorisation (FTA), 2 cannot occur as a factor of $15^n$. **(½)**
Therefore, $15^n$ cannot end with the digit 0 for any natural number n. **(½)**`),src:"CBSE 2024"},e("If n is a natural number, then which of the following numbers ends with zero?",["$(3\\times2)^n$","$(2\\times5)^n$","$(6\\times2)^n$","$(5\\times3)^n$"],"$(2\\times5)^n$",`A number ends in 0 if and only if its prime factorisation contains both 2 and 5.
Only $(2\\times5)^n = 2^n\\times5^n = 10^n$ contains both 2 and 5.
Therefore, the answer is **(b)** $(2\\times5)^n$.`,"CBSE 2023"),e("A pair of irrational numbers whose product is a rational number is",["$(\\sqrt{16}, \\sqrt4)$","$(\\sqrt5, \\sqrt2)$","$(\\sqrt3, \\sqrt{27})$","$(\\sqrt{36}, \\sqrt2)$"],"$(\\sqrt3, \\sqrt{27})$",`• $\\sqrt{16} = 4$, $\\sqrt4 = 2$ and $\\sqrt{36} = 6$ are rational, so those pairs are not pairs of irrationals.
• Both $\\sqrt3$ and $\\sqrt{27} = 3\\sqrt3$ are irrational, and $\\sqrt3\\times\\sqrt{27} = \\sqrt{81} = 9$ is rational.
Therefore, the answer is **(c)** $(\\sqrt3, \\sqrt{27})$.`,"CBSE 2024"),e("The smallest irrational number by which $\\sqrt{20}$ should be multiplied so as to get a rational number is",["$\\sqrt{20}$","$\\sqrt2$","5","$\\sqrt5$"],"$\\sqrt5$",`$\\sqrt{20} = 2\\sqrt5$
Multiplying by $\\sqrt5$:
$2\\sqrt5\\times\\sqrt5 = 10$
This is rational (and $\\sqrt5 < \\sqrt{20}$, while 5 is not irrational).
Therefore, the answer is **(d)** $\\sqrt5$.`,"CBSE 2024"),{...t(3,"Prove that $\\dfrac{2 - \\sqrt3}{5}$ is an irrational number, given that $\\sqrt3$ is an irrational number.",`**Given:** $\\sqrt3$ is irrational.
**To prove:** $\\frac{2 - \\sqrt3}5$ is irrational.
**Proof (by contradiction):**
Let us assume, to the contrary, that $\\frac{2 - \\sqrt3}5$ is rational.
Then we can write
$\\frac{2 - \\sqrt3}5 = \\frac ab$
where a and b are co-prime integers and $b \\ne 0$. **(½)**
Rearranging:
$2 - \\sqrt3 = \\frac{5a}b$
$\\sqrt3 = 2 - \\frac{5a}b = \\frac{2b - 5a}b$ **(1)**
Since a and b are integers and $b \\ne 0$, $\\frac{2b - 5a}b$ is rational, so $\\sqrt3$ would be rational. **(1)**
But this contradicts the given fact that $\\sqrt3$ is irrational.
So our assumption is wrong.
Hence, $\\frac{2 - \\sqrt3}5$ is irrational. **(½)**`),src:"CBSE 2024"},{...t(2,"In a school, there are two sections of Class X. There are 40 students in the first section and 48 students in the second section. Determine the minimum number of books required for their class library so that they can be distributed equally among students of both sections.",`To distribute the books equally among 40 students or 48 students with none left over, the minimum number of books required is $\\text{LCM}(40, 48)$. **(½)**
By prime factorisation:
$40 = 2^3\\times5$
$48 = 2^4\\times3$ **(½)**
$\\text{LCM}(40, 48) = 2^4\\times3\\times5 = 240$ **(½)**
Therefore, at least **240 books** are required. **(½)**`,{value:240}),src:"CBSE 2024"},e("If the product of two co-prime numbers is 553, then their HCF is",["1","553","7","79"],"1",`Co-prime numbers have no common factor other than 1, so their HCF is always **1** (no need to factorise 553).
Therefore, the answer is **(a)** 1.`,"CBSE 2024"),e("The LCM of the smallest prime number and the smallest odd composite number is",["10","6","9","18"],"18",`• Smallest prime number $= 2$
• Smallest odd composite number $= 9$
Since 2 and 9 are co-prime:
$\\text{LCM}(2, 9) = 2\\times9 = 18$
Therefore, the answer is **(d)** 18.`,"CBSE 2024"),e("The ratio of HCF to LCM of the least composite number and the least prime number is",["1 : 2","2 : 1","1 : 1","1 : 3"],"1 : 2",`• Least composite number $= 4$
• Least prime number $= 2$
$\\text{HCF}(4, 2) = 2$
$\\text{LCM}(4, 2) = 4$
$\\text{HCF} : \\text{LCM} = 2 : 4 = 1 : 2$
Therefore, the answer is **(a)** 1 : 2.`,"CBSE 2023"),e("If p and q are natural numbers and p is a multiple of q, then what is the HCF of p and q?",["pq","p","q","p + q"],"q",`Since p is a multiple of q, q divides p exactly ($p = kq$).
Every factor of q divides p, so the greatest common factor of p and q is q.
Therefore, the answer is **(c)** q.`,"CBSE 2023"),{...t(2,"Find the length of the plank that can be used to measure the lengths 4 m 20 cm and 5 m 4 cm exactly, in the least time.",`Convert to cm: $420$ cm and $504$ cm.
Least time means largest possible equal plank = $\\text{HCF}(420, 504)$. **(½)**
By prime factorisation:
$420 = 2^2\\times3\\times5\\times7$
$504 = 2^3\\times3^2\\times7$ **(1)**
$\\text{HCF} = 2^2\\times3\\times7 = 84$ **(½)**
Therefore, the length of the plank is 84 cm.`,{value:84}),src:"CBSE 2023"}],revision:["FTA: every composite number = product of primes, unique except for order.","HCF = smallest powers of common primes; LCM = greatest powers of all primes.","HCF × LCM = product: two numbers ONLY. HCF always divides LCM.",'"Largest that divides" → HCF (subtract remainders first). "Smallest divisible by / ring together" → LCM (± adjustments).',"Theorem: p prime, p | a² ⇒ p | a (proof via FTA).","Irrationality proof: assume a/b co-prime → square → p | a² ⇒ p | a → substitute → p | b → contradiction.","For $x + y\\sqrt p$, $y\\sqrt p$, $1/\\sqrt p$: assume rational, isolate √p, show it would be rational, contradiction.","A number ends in 0 ⇔ its factorisation has both 2 and 5 (use FTA uniqueness)."],mistakes:['Writing "Let √2 = a/b" without saying a, b are co-prime and b ≠ 0: loses ½ mark.',"Forgetting to subtract the remainders before taking the HCF.","Using HCF × LCM = product for three numbers.",'Not writing the conclusion "hence … is irrational".','In "can $6^n$ end in 0", not mentioning the uniqueness part of FTA.']};export{c as default};
