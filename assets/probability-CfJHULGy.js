import{e as i,a as e,b as t,m as a,x as r,c as n,d as o}from"./q-D2xeCbrJ.js";const c={overview:"Probability measures how likely an event is, on a scale from 0 (impossible) to 1 (certain). When all outcomes of an experiment are equally likely, the theoretical probability of an event is the number of outcomes favourable to it divided by the total number of outcomes. Coins, dice, playing cards, balls in bags and spinners are the standard settings.",weightage:'Unit VII "Statistics and Probability" (11 marks shared). Typically 1–2 MCQs and a 2- or 3-mark question (cards, two dice, or balls in a bag), sometimes a case study.',mustKnow:["Experiment, outcome, equally likely outcomes, event, elementary event.","$P(E) = \\dfrac{\\text{number of outcomes favourable to } E}{\\text{number of all possible outcomes}}$ (for equally likely outcomes).","$0 \\le P(E) \\le 1$; impossible event 0; sure event 1.","Complementary events: $P(E) + P(\\bar E) = 1$.","The sum of the probabilities of all elementary events is 1.","Standard sample spaces: coin (2), die (6), two coins (4), three coins (8), two dice (36), pack of 52 cards."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** only the classical (theoretical) definition of probability, $P(E) = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$ for equally likely outcomes, and simple problems using it are examined. Experimental (empirical) probability and area-based (geometric) probability are not in the syllabus, so they are left out."},{k:"h",t:"1. Basic terms"},{k:"def",term:"Random experiment",t:"An action whose result cannot be predicted with certainty, though all possible results are known (tossing a coin, throwing a die, drawing a card)."},{k:"def",term:"Outcome",t:"A possible result of the experiment. For a die: 1, 2, 3, 4, 5, 6."},{k:"def",term:"Equally likely outcomes",t:'Outcomes that each have the same chance of occurring (an unbiased coin, a fair die, a well-shuffled pack). "A baby is born a boy or a girl" is treated as equally likely; "a car starts or does not start" is not.'},{k:"def",term:"Event",t:'A collection of outcomes, e.g. "getting an even number" = {2, 4, 6}. An event with only one outcome is an **elementary event**.'},{k:"h",t:"2. Theoretical (classical) probability"},{k:"formulas",rows:[["P(E) = \\dfrac{\\text{number of outcomes favourable to } E}{\\text{total number of possible outcomes}}","equally likely outcomes"],["P(E) + P(\\text{not } E) = 1","complementary events"],["0 \\le P(E) \\le 1","range of probability"]]},{k:"list",items:["**Impossible event:** cannot occur; probability 0 (e.g. getting 8 on a die).","**Sure (certain) event:** must occur; probability 1 (e.g. getting a number less than 7 on a die).",'**Complement** $\\bar E$ ("not E"): $P(\\bar E) = 1 - P(E)$. Use it for "not", "at least one" and "neither … nor" questions.',"The sum of the probabilities of all the elementary events of an experiment is 1.","A probability can be written as a fraction, a decimal or a percentage, but never negative and never more than 1."]},{k:"h",t:"3. Standard settings"},{k:"table",head:["Experiment","Total outcomes","List"],rows:[["one coin","2","H, T"],["two coins","4","HH, HT, TH, TT"],["three coins","8","HHH, HHT, HTH, THH, HTT, THT, TTH, TTT"],["one die","6","1, 2, 3, 4, 5, 6"],["two dice","36","(1, 1), (1, 2), …, (6, 6)"]]},{k:"table",head:["Pack of 52 cards","Count"],rows:[["suits: spades ♠, clubs ♣ (black); hearts ♥, diamonds ♦ (red)","4 suits × 13 cards"],["red cards / black cards","26 each"],["each of ace, 2–10, jack, queen, king","4 (one per suit)"],["face (picture) cards: J, Q, K","12 (6 red, 6 black)"],["aces","4"]]},{k:"table",head:["Sum of two dice","2","3","4","5","6","7","8","9","10","11","12"],rows:[["Ways (out of 36)","1","2","3","4","5","6","5","4","3","2","1"]]},{k:"tip",t:"For two dice, draw the 6 × 6 table of sums (or products) once and count from it. Doublets (same number on both) are 6 of the 36 outcomes."},{k:"trap",t:'With two coins, "two heads", "two tails" and "one of each" are NOT equally likely: "one of each" has 2 of the 4 outcomes (HT, TH), so its probability is ½, not ⅓.'},{k:"hook",t:'"Favourable over total, between 0 and 1; event + not-event = 1".'},{k:"h",t:"Sample spaces you must know by heart"},{k:"table",head:["Experiment","Total outcomes","Useful counts"],rows:[["One coin","2","H, T"],["Two coins (or one coin twice)","4","HH, HT, TH, TT; at least one head = 3"],["One die","6","even 3; prime (2, 3, 5) 3; greater than 4: 2"],["Two dice (or one die twice)","36","doublets 6; sum 7 most likely (6 ways)"],["Pack of cards","52","4 suits × 13; red 26, black 26; face cards 12 (J, Q, K); aces 4"],["Numbers 1 to 100","100","primes 25; perfect squares 10; multiples of 5: 20"]]},{k:"table",head:["Sum on two dice","2","3","4","5","6","7","8","9","10","11","12"],rows:[["Number of ways","1","2","3","4","5","6","5","4","3","2","1"]]},{k:"h",t:"How to write a probability answer"},{k:"list",ordered:!0,items:["Write the **total number of outcomes** (list or count the sample space).","Name the event, e.g. **E: sum is 8**, and list its favourable outcomes.","Write $P(E) = \\frac{\\text{favourable}}{\\text{total}}$, substitute and **simplify the fraction**.",'Use $P(\\text{not }E) = 1 - P(E)$ when "not" or "at least one" makes direct counting long.']},{k:"derive",title:"Worked: two dice",steps:["Two dice are thrown together. Find P(sum = 8) and P(doublet).","Total = 36. Sum 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2) → 5 outcomes, so P = $\\frac5{36}$.","Doublets: (1, 1) … (6, 6) → 6 outcomes, so P = $\\frac6{36} = \\frac16$."]},{k:"derive",title:"Worked: cards",steps:["One card is drawn from a well-shuffled pack of 52. Find P(red face card) and P(neither a king nor a queen).","Red face cards: J, Q, K of hearts and diamonds = 6, so P $= \\frac6{52} = \\frac3{26}$.","Kings + queens = 8, so P(neither) $= 1 - \\frac8{52} = \\frac{44}{52} = \\frac{11}{13}$."]},{k:"derive",title:"Worked: 53 Sundays in a leap year",steps:["A leap year has 366 days = 52 weeks + 2 extra days.","The two extra days can be (Sun, Mon), (Mon, Tue), …, (Sat, Sun): 7 equally likely pairs.","Pairs containing Sunday: (Sat, Sun) and (Sun, Mon) → P(53 Sundays) $= \\frac27$. (A non-leap year has 1 extra day: P $= \\frac17$.)"]},{k:"trap",t:'A probability can never be negative or greater than 1. If your answer is $\\frac76$, recount. "At least one" includes "exactly one" AND "both". HT and TH are DIFFERENT outcomes.'},{k:"tip",t:"Marking pattern: total outcomes ½–1, favourable outcomes listed ½–1, final simplified fraction 1. Listing the outcomes, not just their count, protects your marks."},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**3 marks:** One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting a king of red colour, a face card, a red face card, the jack of hearts, a spade or the queen of diamonds.","Find the probability of getting (i) a king of red colour"],["**3 marks:** All the black face cards are removed from a pack of 52 playing cards and one card is drawn from the rest. Find the probability that it is a red card, a face card or a queen.","All the black face cards are removed from a pack"],["**3 marks:** Two dice, one blue and one grey, are thrown together. Write all the outcomes and find the probability that the sum is 8, 13, or less than or equal to 12.","Two dice, one blue and one grey, are thrown together"],["**2 marks:** A coin is tossed 3 times. Hanif wins if all the tosses give the same result and loses otherwise. Find the probability that Hanif loses.","Hanif wins if all the tosses give the same result"],["**2 marks:** A bag contains 6 red and some blue balls. If the probability of drawing a blue ball is twice that of a red ball, find the number of blue balls.","A bag contains 6 red and some blue balls"],["**2 marks:** A box contains 90 discs numbered 1 to 90. Find the probability that a disc drawn at random bears a two-digit number, a perfect square or a number divisible by 5.","A box contains 90 discs numbered 1 to 90"],["**2 marks:** Find the probability that a leap year selected at random contains 53 Sundays. Also find it for a non-leap year.","a leap year selected at random contains 53 Sundays"],['**1 mark:** If P(E) = 0.05, what is the probability of "not E"?',"If P(E) = 0.05, what is the probability of"],["**3 marks:** Three unbiased coins are tossed simultaneously. Find the probability of getting (i) exactly two tails (ii) at least one head (iii) at most two heads. (2023, 2024, 2025)","Three unbiased coins are tossed simultaneously"],["**3 marks:** Two dice are thrown at the same time. Determine the probability that the difference of the numbers on the two dice is 2. (2023, 2025)","difference of the numbers on the two dice is 2"],["**1 mark:** Two different dice are rolled together. Find the probability that both numbers are less than 4. (2024, 2026)","both the obtained numbers are less than 4"],["**1 mark:** A card is drawn at random from a pack of 52 cards. Find the probability that the card is a spade or a king. (2025, 2026)","probability that the card drawn is a spade or a king"],["**1 mark:** Two coins are tossed together. Find the probability of getting at most one head. (2023, 2024)","getting at most one head is"],["**1 mark:** For an event E, if P(E) + P(not E) = q, find $q^2 - 3$. (2024, 2025)","q^2 - 3"],["**1 mark:** The probability of guessing the correct answer to a question is $x/6$. If the probability of not guessing it is $\\frac23$, find $x$. (2024, 2025)","guessing the correct answer to a certain test question"],["**1 mark:** Identify which number cannot be the probability of an event (e.g. negative or $> 1$). (2023, 2026)","−1.5 (C) 15%"],["**3 marks:** A jar contains marbles of three colours; given two probabilities, find the count of the third colour. (2024)","A jar contains 54 marbles, each of which is blue, green or white"]]}],questions:[i("Example",1,"Find the probability of getting a head when a coin is tossed once. Also find the probability of getting a tail.",`Outcomes H, T (equally likely).
P(H) = ½
P(T) = ½
Therefore, the probability of a head is ½ and of a tail is ½.`),i("Example",2,"A die is thrown once. Find the probability of getting (i) a number greater than 4 (ii) a number less than or equal to 4.",`Total outcomes $= 6$ (1, 2, 3, 4, 5, 6).
**(i)**
Numbers greater than 4: {5, 6} (2 outcomes)
$P = \\frac26 = \\frac13$ **(1)**
**(ii)**
Numbers $\\le 4$: {1, 2, 3, 4} (4 outcomes)
$P = \\frac46 = \\frac23$ (or $1 - \\frac13$) **(1)**`),i("Example",2,"One card is drawn from a well-shuffled deck of 52 cards. Find the probability that it is (i) an ace (ii) not an ace.",`Total outcomes = 52; aces = 4.
**(i)**
$P(\\text{ace}) = \\frac4{52} = \\frac1{13}$
**(ii)**
$P(\\text{not an ace}) = 1 - \\frac1{13} = \\frac{12}{13}$`),i("Example",1,"Two players, Sangeeta and Reshma, play a tennis match. The probability of Sangeeta winning is 0.62. What is the probability of Reshma winning?",`Exactly one of them wins:
P(Reshma) = 1 − 0.62 = 0.38
Therefore, the probability of Reshma winning is 0.38.`,{value:.38}),i("Example",2,"Savita and Hamida are friends. What is the probability that both have (i) different birthdays (ii) the same birthday? (ignore leap years)",`Hamida's birthday can be any of 365 days.
**(i)**
Different: $\\frac{364}{365}$
**(ii)**
Same: $\\frac1{365}$`),i("Example",3,"Two dice, one blue and one grey, are thrown together. Write all possible outcomes. Find the probability that the sum is (i) 8 (ii) 13 (iii) less than or equal to 12.",`36 outcomes (1, 1) to (6, 6). **(1)**
**(i)**
Sum 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2)
$P = \\frac5{36}$ **(1)**
**(ii)**
Impossible: 0.
**(iii)**
Sure: 1. **(1)**`),e("14.1 Q1",2,"Complete: (i) P(E) + P(not E) = ____. (ii) The probability of an event that cannot happen is ____; such an event is called ____. (iii) The probability of an event that is certain to happen is ____; such an event is called ____. (iv) The sum of the probabilities of all the elementary events of an experiment is ____. (v) The probability of an event is greater than or equal to ____ and less than or equal to ____.",`**(i)** 1
**(ii)** 0, an impossible event
**(iii)** 1, a sure (certain) event
**(iv)** 1
**(v)** 0, 1`),e("14.1 Q2",2,"Which of these experiments have equally likely outcomes? (i) A driver attempts to start a car: it starts or does not start. (ii) A player attempts to shoot a basketball: she shoots or misses. (iii) A trial is made to answer a true–false question: the answer is right or wrong. (iv) A baby is born: it is a boy or a girl.",`**(i)** No (depends on the car's condition).
**(ii)** No (depends on skill).
**(iii)** Yes.
**(iv)** Yes (taken as equally likely).`),e("14.1 Q3",1,"Why is tossing a coin considered a fair way of deciding which team should get the ball at the beginning of a football game?",`The two outcomes, head and tail, are equally likely.
So each team has the same chance ($\\frac12$).`),e("14.1 Q4",1,"Which of the following cannot be the probability of an event? (A) $\\frac23$ (B) −1.5 (C) 15% (D) 0.7",`Probability cannot be negative.
Therefore, the answer is **(B) −1.5**.`),e("14.1 Q5",1,'If P(E) = 0.05, what is the probability of "not E"?',`Using P(not E) = 1 − P(E):
1 − 0.05 = 0.95
Therefore, P(not E) = 0.95.`,{value:.95}),e("14.1 Q6",1,"A bag contains lemon-flavoured candies only. Malini takes out one candy without looking. What is the probability that she takes out (i) an orange-flavoured candy (ii) a lemon-flavoured candy?",`**(i)** 0 (impossible).
**(ii)** 1 (sure).`),e("14.1 Q7",1,"It is given that in a group of 3 students, the probability of 2 students not having the same birthday is 0.992. What is the probability that the 2 students have the same birthday?",`Using P(not E) = 1 − P(E):
1 − 0.992 = 0.008
Therefore, the probability that the 2 students have the same birthday is 0.008.`,{value:.008}),e("14.1 Q8",2,"A bag contains 3 red balls and 5 black balls. A ball is drawn at random. What is the probability that it is (i) red (ii) not red?",`Total balls = 3 + 5 = 8.
**(i)**
$P(\\text{red}) = \\frac38$
**(ii)**
$P(\\text{not red}) = 1 - \\frac38 = \\frac58$`),e("14.1 Q9",2,"A box contains 5 red marbles, 8 white marbles and 4 green marbles. One marble is taken out at random. What is the probability that it is (i) red (ii) white (iii) not green?",`Total marbles $= 5 + 8 + 4 = 17$. **(½)**
**(i)**
Red marbles $= 5$, so:
$P(\\text{red}) = \\frac5{17}$ **(½)**
**(ii)**
White marbles $= 8$, so:
$P(\\text{white}) = \\frac8{17}$ **(½)**
**(iii)**
Marbles not green $= 5 + 8 = 13$, so:
$P(\\text{not green}) = \\frac{13}{17}$ **(½)**`),e("14.1 Q10",2,"A piggy bank contains a hundred 50p coins, fifty ₹1 coins, twenty ₹2 coins and ten ₹5 coins. If one coin falls out when the bank is turned upside down, what is the probability that it (i) is a 50p coin (ii) will not be a ₹5 coin?",`Total coins = 100 + 50 + 20 + 10 = 180.
**(i)**
$P(\\text{50p coin}) = \\frac{100}{180} = \\frac59$
**(ii)**
P(not a ₹5 coin) $= \\frac{170}{180} = \\frac{17}{18}$`),e("14.1 Q11",1,"Gopi buys a fish from a shop for his aquarium. The tank has 5 male fish and 8 female fish. The shopkeeper takes out one fish at random. What is the probability that it is a male fish?",`Total fish $= 5 + 8 = 13$; male $= 5$.
$P(\\text{male}) = \\frac5{13}$
Therefore, the probability that it is a male fish is $\\frac5{13}$.`),e("14.1 Q12",2,"A game of chance consists of spinning an arrow which comes to rest pointing at one of the numbers 1, 2, 3, 4, 5, 6, 7, 8 (equally likely). What is the probability that it points at (i) 8 (ii) an odd number (iii) a number greater than 2 (iv) a number less than 9?",`Total outcomes = 8.
**(i)** $\\frac18$
**(ii)** $\\frac48 = \\frac12$
**(iii)** $\\frac68 = \\frac34$
**(iv)** 1`),e("14.1 Q13",2,"A die is thrown once. Find the probability of getting (i) a prime number (ii) a number lying between 2 and 6 (iii) an odd number.",`Total outcomes = 6.
**(i)** Prime numbers {2, 3, 5}: $\\frac12$
**(ii)** Numbers between 2 and 6 {3, 4, 5}: $\\frac12$
**(iii)** Odd numbers {1, 3, 5}: $\\frac12$`),e("14.1 Q14",3,"One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting (i) a king of red colour (ii) a face card (iii) a red face card (iv) the jack of hearts (v) a spade (vi) the queen of diamonds.",`Total outcomes = 52.
**(i)** Red kings: 2, so $\\frac2{52} = \\frac1{26}$.
**(ii)** Face cards (J, Q, K of 4 suits): 12, so $\\frac{12}{52} = \\frac3{13}$. **(1)**
**(iii)** Red face cards: 6, so $\\frac6{52} = \\frac3{26}$.
**(iv)** Jack of hearts: 1, so $\\frac1{52}$. **(1)**
**(v)** Spades: 13, so $\\frac{13}{52} = \\frac14$.
**(vi)** Queen of diamonds: 1, so $\\frac1{52}$. **(1)**`),e("14.1 Q15",2,"Five cards, the ten, jack, queen, king and ace of diamonds, are shuffled face downwards. One card is picked at random. (i) What is the probability it is the queen? (ii) If the queen is drawn and put aside, what is the probability that the second card picked is (a) an ace (b) a queen?",`**(i)**
$P(\\text{queen}) = \\frac15$
**(ii)**
Four cards remain:
**(a)** $\\frac14$
**(b)** 0`),e("14.1 Q16",1,"12 defective pens are accidentally mixed with 132 good ones. One pen is taken out at random. Find the probability that it is a good one.",`Total pens $= 132 + 12 = 144$; good $= 132$.
$P(\\text{good}) = \\frac{132}{144} = \\frac{11}{12}$
Therefore, the probability that the pen is good is $\\frac{11}{12}$.`),e("14.1 Q17",2,"(i) A lot of 20 bulbs contains 4 defective ones. One bulb is drawn at random. What is the probability that it is defective? (ii) If the bulb drawn is not defective and is not replaced, and another bulb is drawn from the rest, what is the probability that it is not defective?",`**(i)**
$P(\\text{defective}) = \\frac4{20} = \\frac15$
**(ii)**
19 bulbs remain, 15 good:
$P(\\text{not defective}) = \\frac{15}{19}$`),e("14.1 Q18",2,"A box contains 90 discs numbered 1 to 90. One disc is drawn at random. Find the probability that it bears (i) a two-digit number (ii) a perfect square number (iii) a number divisible by 5.",`Total number of discs $= 90$. **(½)**
**(i)**
Two-digit numbers (10 to 90): 81 numbers
$P = \\frac{81}{90} = \\frac9{10}$ **(½)**
**(ii)**
Perfect squares (1, 4, 9, 16, 25, 36, 49, 64, 81): 9 numbers
$P = \\frac9{90} = \\frac1{10}$ **(½)**
**(iii)**
Divisible by 5 (5, 10, …, 90): 18 numbers
$P = \\frac{18}{90} = \\frac15$ **(½)**`),e("14.1 Q19",1,"A child has a die whose six faces show the letters A, B, C, D, E, A. The die is thrown once. What is the probability of getting (i) A (ii) D?",`Total outcomes = 6; A appears on 2 faces.
**(i)** $P(A) = \\frac26 = \\frac13$
**(ii)** $P(D) = \\frac16$`),t(2,"A jar contains 24 marbles, some green and the rest blue. If a marble is drawn at random, the probability that it is green is $\\frac23$. Find the number of blue marbles in the jar.",`Let the number of green marbles be g.
$\\frac g{24} = \\frac23 \\Rightarrow g = 16$ **(1)**
Blue marbles:
$24 - 16 = 8$ **(1)**
Therefore, there are 8 blue marbles in the jar.`,{value:8}),e("14.1 Q21",2,"A lot of 144 ball pens contains 20 defective pens. Nuri buys a pen only if it is good. The shopkeeper draws one pen at random. What is the probability that (i) she will buy it (ii) she will not buy it?",`• Total pens $= 144$
• Defective $= 20$
• Good pens $= 144 - 20 = 124$
**(i)**
$P(\\text{she will buy it}) = \\frac{124}{144} = \\frac{31}{36}$ **(1)**
**(ii)**
$P(\\text{she will not buy it}) = 1 - \\frac{31}{36} = \\frac5{36}$ (or $\\frac{20}{144}$) **(1)**`),e("14.1 Q22",3,"Two dice are thrown at the same time. (i) Complete the probabilities of the sums 2, 3, …, 12. (ii) A student argues that there are 11 possible sums, so each has probability $\\frac1{11}$. Do you agree?",`**(i)**
2: $\\frac1{36}$, 3: $\\frac2{36}$, 4: $\\frac3{36}$, 5: $\\frac4{36}$, 6: $\\frac5{36}$, 7: $\\frac6{36}$, 8: $\\frac5{36}$, 9: $\\frac4{36}$, 10: $\\frac3{36}$, 11: $\\frac2{36}$, 12: $\\frac1{36}$ **(2)**
**(ii)**
No: the 11 sums are not equally likely (e.g. 7 can happen in 6 ways, 2 in only 1 way). **(1)**`),e("14.1 Q23",2,"A game consists of tossing a one-rupee coin 3 times. Hanif wins if all the tosses give the same result (three heads or three tails), and loses otherwise. Find the probability that Hanif will lose.",`Total outcomes = 8; HHH and TTT win.
$P(\\text{win}) = \\frac28$
$P(\\text{lose}) = \\frac68 = \\frac34$
Therefore, the probability that Hanif will lose is $\\frac34$.`,{value:.75}),e("14.1 Q24",2,"A die is thrown twice. What is the probability that (i) 5 will not come up either time (ii) 5 will come up at least once?",`Total outcomes = 36.
**(i)**
25 of the 36 outcomes have no 5:
$P = \\frac{25}{36}$
**(ii)**
$P = 1 - \\frac{25}{36} = \\frac{11}{36}$`),e("14.1 Q25",2,"Which arguments are correct and which are not? (i) If two coins are tossed, there are three possible outcomes (two heads, two tails, one of each), so the probability of each is ⅓. (ii) If a die is thrown, there are two possible outcomes (odd, even), so the probability of an odd number is ½.",`**(i)** Incorrect: "one of each" covers HT and TH, so its probability is ½ (the others ¼ each).
**(ii)** Correct: 3 odd and 3 even numbers.`),a("If an event cannot occur, its probability is",["1","$\\frac34$","$\\frac12$","0"],"0",`An event that **cannot** happen is an impossible event; its probability is **0**.
Therefore, the answer is **(d)** 0.`,"Exemplar-style"),a("Which of the following cannot be the probability of an event?",["$\\frac13$","0.1","3%","$\\frac{17}{16}$"],"$\\frac{17}{16}$",`Every probability lies between 0 and 1.
$\\frac{17}{16} > 1$, so it is impossible. ($\\frac13$, 0.1 and 3% = 0.03 are all valid.)
Therefore, the answer is **(d)** $\\frac{17}{16}$.`,"Exemplar-style"),a("A card is selected from a deck of 52 cards. The probability of its being a red face card is",["$\\frac3{26}$","$\\frac3{13}$","$\\frac2{13}$","$\\frac12$"],"$\\frac3{26}$",`Face cards are J, Q, K. Red suits: hearts and diamonds → $3\\times2 = 6$ red face cards.
$P = \\frac6{52} = \\frac3{26}$
Therefore, the answer is **(a)** $\\frac3{26}$.`,"Exemplar-style"),a("The probability that a non-leap year selected at random will contain 53 Sundays is",["$\\frac17$","$\\frac27$","$\\frac37$","$\\frac57$"],"$\\frac17$",`365 = 52 weeks + 1 day.
That day is a Sunday with probability $\\frac17$.
Therefore, the answer is **(a)** $\\frac17$.`,"Exemplar-style"),a("When a die is thrown, the probability of getting an odd number less than 3 is",["$\\frac16$","$\\frac13$","$\\frac12$","0"],"$\\frac16$",`Odd numbers on a die: 1, 3, 5. Those less than 3: only **1**.
$P = \\frac16$
Therefore, the answer is **(a)** $\\frac16$.`,"Exemplar-style"),r(2,"A bag contains slips numbered 1 to 100. If Fatima chooses a slip at random, is the probability that it has an odd number equal to the probability that it has an even number? Justify.",`Yes.
There are 50 odd and 50 even numbers.
Therefore, both probabilities are ½.`),r(2,"A die is thrown once. Find the probability of getting (i) a composite number (ii) a number that is neither prime nor composite.",`Total outcomes: 1, 2, 3, 4, 5, 6, i.e. 6.
**(i)**
Composite numbers: 4, 6
$P = \\frac26 = \\frac13$ **(1)**
**(ii)**
1 is neither prime nor composite
$P = \\frac16$ **(1)**`),a("The probability of getting a doublet when two dice are thrown is",["$\\frac16$","$\\frac1{12}$","$\\frac1{36}$","$\\frac5{36}$"],"$\\frac16$",`Doublets: (1,1), (2,2), …, (6,6) — 6 outcomes out of $6\\times6 = 36$.
$P = \\frac6{36} = \\frac16$
Therefore, the answer is **(a)** $\\frac16$.`),a('A letter is chosen at random from the word "MATHEMATICS". The probability that it is a vowel is',["$\\frac4{11}$","$\\frac3{11}$","$\\frac5{11}$","$\\frac6{11}$"],"$\\frac4{11}$",`MATHEMATICS has 11 letters. Vowels: A, E, A, I → 4.
$P = \\frac4{11}$
Therefore, the answer is **(a)** $\\frac4{11}$.`),a("Two coins are tossed together. The probability of getting at most one head is",["$\\frac14$","$\\frac12$","$\\frac34$","1"],"$\\frac34$",`Outcomes: HH, HT, TH, TT.
"At most one head" = HT, TH, TT → 3 of 4.
$P = \\frac34$
Therefore, the answer is **(c)** $\\frac34$.`),a("If the probability of an event is p, the probability of its complement is",["p − 1","p","1 − p","1 − 1/p"],"1 − p",`An event either happens or doesn’t, so:
$P(E) + P(\\text{not } E) = 1$
$P(\\text{not } E) = 1 - p$
Therefore, the answer is **(c)** 1 − p.`),n("The probability of getting a number greater than 6 on a die is 0.","An impossible event has probability 0.",0,`• **Assertion:** No face shows more than 6, so the probability is 0. A is true.
• **Reason:** An impossible event has probability 0. R is true, and R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),n("When two coins are tossed, the probability of exactly one head is ⅓.","Two coins have the outcomes HH, HT, TH, TT, all equally likely.",3,`• **Reason:** HH, HT, TH, TT are all equally likely. R is true.
• **Assertion:** By R, P(exactly one head) = $\\frac24 = \\frac12$, so A is false.
Therefore, the answer is **(d)** A is false but R is true.`),t(2,"Two dice are thrown. Find the probability that the product of the numbers is (i) 12 (ii) a prime number.",`Total possible outcomes $= 6\\times6 = 36$.
**(i)**
Product is 12: (2, 6), (3, 4), (4, 3), (6, 2) — 4 outcomes
$P = \\frac4{36} = \\frac19$ **(1)**
**(ii)**
Product is prime (2, 3, 5): (1, 2), (2, 1), (1, 3), (3, 1), (1, 5), (5, 1) — 6 outcomes
$P = \\frac6{36} = \\frac16$ **(1)**`),t(2,"A bag contains 6 red and some blue balls. If the probability of drawing a blue ball is twice that of a red ball, find the number of blue balls.",`Let the number of blue balls be $b$; then total balls $= 6 + b$.
$P(\\text{blue}) = \\frac{b}{6 + b},\\ P(\\text{red}) = \\frac{6}{6 + b}$ **(1)**
Given $P(\\text{blue}) = 2\\cdot P(\\text{red})$:
$\\frac{b}{6 + b} = 2\\cdot\\frac{6}{6 + b} \\Rightarrow b = 12$
Hence, there are 12 blue balls in the bag. **(1)**`,{value:12}),t(3,"A box contains cards numbered 11 to 123. A card is drawn at random. Find the probability that the number is (i) a perfect square (ii) a multiple of 7.",`Total number of cards:
$123 - 11 + 1 = 113$ **(1)**
**(i)**
Perfect squares: 16, 25, 36, 49, 64, 81, 100, 121, i.e. 8 cards
$P = \\frac8{113}$ **(1)**
**(ii)**
Multiples of 7: 14, 21, …, 119, i.e.
$\\frac{119 - 14}7 + 1 = 16$ cards
$P = \\frac{16}{113}$ **(1)**`),t(3,"Cards marked 2 to 101 are placed in a box. One card is drawn. Find the probability that the number on it is (i) an even number (ii) a number less than 14 (iii) a perfect square.",`Total cards = 100.
**(i)**
Even numbers 2, 4, …, 100: 50
$P = \\frac12$ **(1)**
**(ii)**
Numbers 2 to 13: 12
$P = \\frac3{25}$ **(1)**
**(iii)**
Perfect squares 4, 9, …, 100: 9
$P = \\frac9{100}$ **(1)**`),t(5,"Two dice are thrown simultaneously. Find the probability of getting (i) the same number on both (ii) a sum of 9 (iii) a sum less than 5 (iv) a sum that is a multiple of 3 (v) different numbers on the two dice.",`Total outcomes = 36.
**(i)**
$P = \\frac6{36} = \\frac16$ **(1)**
**(ii)**
Sum 9: (3, 6), (4, 5), (5, 4), (6, 3)
$P = \\frac4{36} = \\frac19$ **(1)**
**(iii)**
Sums 2, 3, 4: 1 + 2 + 3 = 6 ways
$P = \\frac16$ **(1)**
**(iv)**
Sums 3, 6, 9, 12: 2 + 5 + 4 + 1 = 12 ways
$P = \\frac13$ **(1)**
**(v)**
$P = 1 - \\frac16 = \\frac56$ **(1)**`),o(`In a school fair, a spinner is divided into 8 equal sectors numbered 1 to 8. A player wins a prize if the arrow stops on a prime number.
(i) List the favourable outcomes. (1)
(ii) Find the probability of winning. (1)
(iii) Find the probability of the arrow stopping on a number that is a multiple of 3 or a multiple of 4. (2)`,`**(i)**
2, 3, 5, 7
**(ii)**
$P = \\frac48 = \\frac12$
**(iii)**
Multiples of 3: 3, 6; of 4: 4, 8: four numbers in all.
$P = \\frac48 = \\frac12$`),o(`In a lucky draw at a school fête, tokens numbered 1 to 40 are put in a box and one token is drawn at random.
(i) Find the probability that the number on the token is a multiple of 5. (1)
(ii) Find the probability that it is a perfect square. (1)
(iii) Find the probability that it is a prime number less than 20, and the probability that it is NOT a prime number less than 20. (2)`,`Total number of tokens $= 40$.
**(i)**
Multiples of 5 (5, 10, …, 40): 8 tokens
$P = \\frac8{40} = \\frac15$ **(1)**
**(ii)**
Perfect squares (1, 4, 9, 16, 25, 36): 6 tokens
$P = \\frac6{40} = \\frac3{20}$ **(1)**
**(iii)**
Primes less than 20 (2, 3, 5, 7, 11, 13, 17, 19): 8 tokens
$P = \\frac8{40} = \\frac15$ **(1)**
Not a prime less than 20:
$1 - \\frac15 = \\frac45$ **(1)**`),t(3,"All the black face cards are removed from a pack of 52 playing cards. The remaining cards are shuffled and one card is drawn. Find the probability that it is (i) a red card (ii) a face card (iii) a queen.",`Black face cards: the jack, queen and king of spades and of clubs, 6 cards.
Cards left $= 52 - 6 = 46$. **(½)**
**(i)**
All 26 red cards are still there:
$P = \\frac{26}{46} = \\frac{13}{23}$ **(1)**
**(ii)**
Only the 6 red face cards are left:
$P = \\frac6{46} = \\frac3{23}$ **(1)**
**(iii)**
Only the 2 red queens are left:
$P = \\frac2{46} = \\frac1{23}$ **(½)**`,{tip:"Always find the new total first; the denominator is the number of cards left, not 52."}),t(3,"A box holds 12 balls, of which x are black. One ball is drawn at random. If 6 more black balls are put into the box, the probability of drawing a black ball becomes double what it was. Find x.",`At first:
$P(\\text{black}) = \\frac x{12}$ **(½)**
After adding 6 black balls there are 18 balls, of which $x + 6$ are black, so:
$P(\\text{black}) = \\frac{x + 6}{18}$ **(½)**
According to the question:
$\\frac{x + 6}{18} = 2\\times\\frac x{12} = \\frac x6$ **(1)**
$6(x + 6) = 18x \\Rightarrow 36 = 12x \\Rightarrow x = 3$ **(1)**
Therefore, x = 3.`,{value:3}),t(2,"Find the probability that a leap year selected at random contains 53 Sundays. Also find the probability that a non-leap year selected at random contains 53 Sundays.",`**Leap year:**
A leap year has 366 days $= 52$ weeks $+ 2$ days, so it already has 52 Sundays.
The 2 extra days can be (Sun, Mon), (Mon, Tue), (Tue, Wed), (Wed, Thu), (Thu, Fri), (Fri, Sat) or (Sat, Sun): 7 equally likely pairs. **(½)**
Pairs containing a Sunday: (Sun, Mon) and (Sat, Sun), so 2 favourable outcomes.
P(53 Sundays in a leap year) $= \\frac27$ **(½)**
**Non-leap year:**
A non-leap year has 365 days $= 52$ weeks $+ 1$ day.
The extra day can be any of the 7 days of the week, and only Sunday is favourable. **(½)**
P(53 Sundays in a non-leap year) $= \\frac17$ **(½)**`,{tip:"Count the extra days after 52 full weeks, list all 7 possibilities, then count those that contain a Sunday."}),a("Two different dice are rolled together. The probability that both the obtained numbers are less than 4, is",["$\\frac29$","$\\frac7{36}$","$\\frac14$","$\\frac23$"],"$\\frac14$",`Total outcomes $= 6\\times6 = 36$.
Numbers less than 4 are 1, 2, 3, so both numbers are less than 4 in $3\\times3 = 9$ outcomes.
$P = \\frac9{36} = \\frac14$
Therefore, the answer is **(c)** $\\frac14$.`,"CBSE 2026 (also 2024)"),{...t(3,"Two dice are thrown at the same time. Determine the probability that the difference of the numbers on the two dice is 2.",`Total possible outcomes $= 6\\times6 = 36$. **(1)**
Outcomes with a difference of 2:
(1, 3), (2, 4), (3, 5), (4, 6), (3, 1), (4, 2), (5, 3), (6, 4) — 8 favourable outcomes **(1)**
$P(\\text{difference is 2}) = \\frac8{36} = \\frac29$ **(1)**
Therefore, the required probability is $\\frac29$.`),src:"CBSE 2025 (also 2023)"},a("Two dice are rolled together. The probability of getting an outcome $(x, y)$ where $x > y$, is",["$\\frac5{12}$","$\\frac56$","1","0"],"$\\frac5{12}$",`Total outcomes $= 36$, of which 6 are doublets $(x = y)$.
By symmetry, half of the remaining 30 outcomes have $x > y$: 15 outcomes.
$P = \\frac{15}{36} = \\frac5{12}$
Therefore, the answer is **(a)** $\\frac5{12}$.`,"CBSE 2026"),{...t(3,"Two dice are rolled together. Find the probability of getting (i) a multiple of 2 on one and a multiple of 3 on the other die (ii) the product of the two numbers on the top of the two dice is a perfect square number.",`Total possible outcomes $= 36$. **(½)**
**(i)**
Favourable outcomes: (2, 3), (2, 6), (4, 3), (4, 6), (6, 3), (6, 6), (3, 2), (3, 4), (3, 6), (6, 2), (6, 4) — 11 outcomes (avoid double-counting (6, 6)).
$P = \\frac{11}{36}$ **(1½)**
**(ii)**
Product is a perfect square: (1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (6, 6), (1, 4), (4, 1) — 8 outcomes.
$P = \\frac8{36} = \\frac29$ **(1)**`),src:"CBSE 2025"},n("If the probability of happening of an event is $0.2p$, $p > 0$, then $p$ cannot be more than 5.","$P(\\bar E) = 1 - P(E)$ for an event $E$.",1,`• **Assertion:** Since $0 \\le P(E) \\le 1$, $0.2p \\le 1 \\Rightarrow p \\le 5$, so A is true.
• **Reason:** R is also true.
• A follows from $P(E) \\le 1$, not from R.
Therefore, the answer is **(b)** Both A and R are true but R is not the correct explanation of A.`,"CBSE 2026"),{...t(3,"A jar contains 54 marbles, each of which is blue, green or white. The probability of selecting a blue marble at random from the jar is $\\frac13$, and the probability of selecting a green marble at random is $\\frac49$. How many white marbles does this jar contain?",`Sum of probabilities of all elementary events $= 1$, so:
$P(\\text{blue}) + P(\\text{green}) + P(\\text{white}) = 1$ **(1)**
$P(\\text{white}) = 1 - \\left(\\frac13 + \\frac49\\right) = 1 - \\frac79 = \\frac29$ **(1)**
Number of white marbles:
$\\frac29\\times 54 = 12$ **(1)**
Therefore, the jar contains 12 white marbles.`,{value:12}),src:"CBSE 2024"},a("A card is drawn at random from a pack of 52 cards. What is the probability that the card drawn is a spade or a king?",["$\\frac{17}{52}$","$\\frac4{13}$","$\\frac14$","$\\frac{15}{52}$"],"$\\frac4{13}$",`Spades $= 13$, kings $= 4$, and the king of spades is counted in both (1 card).
Favourable outcomes $= 13 + 4 - 1 = 16$
$P = \\frac{16}{52} = \\frac4{13}$
Therefore, the answer is **(b)** $\\frac4{13}$.`,"CBSE 2025 (also 2026)"),{...t(3,"Three unbiased coins are tossed simultaneously. Find the probability of getting (i) exactly two tails (ii) at least one head (iii) at most two heads.",`Sample space (8 outcomes): HHH, HHT, HTH, THH, HTT, THT, TTH, TTT. **(½)**
**(i)**
Exactly two tails: HTT, THT, TTH → 3 outcomes
$P = \\frac38$ **(½)**
**(ii)**
At least one head (all except TTT): 7 outcomes
$P = \\frac78$ **(1)**
**(iii)**
At most two heads (all except HHH): 7 outcomes
$P = \\frac78$ **(1)**`),src:"CBSE 2025 (also 2023, 2024)"},a("If for any event $E$, $P(E) + P(\\bar E) = q$, then the value of $q^2 - 3$ is",["−2","2","−4","4"],"−2",`Since $P(E) + P(\\bar E) = 1$, we have $q = 1$.
$q^2 - 3 = 1^2 - 3 = -2$
Therefore, the answer is **(a)** −2.`,"CBSE 2025 (also 2024)"),a("The probability of guessing the correct answer to a certain test question is $\\frac x6$. If the probability of not guessing the correct answer to this question is $\\frac23$, then the value of $x$ is",["2","3","4","6"],"2",`$P(\\text{correct}) + P(\\text{not correct}) = 1 \\Rightarrow \\frac x6 + \\frac23 = 1$
$\\frac x6 = 1 - \\frac23 = \\frac13 \\Rightarrow x = 2$
Therefore, the answer is **(a)** 2.`,"CBSE 2024 (also 2025)"),a("The probability of drawing an even prime number out of numbers from 1 to 30 is",["$\\frac1{30}$","$\\frac1{15}$","$\\frac13$","0"],"$\\frac1{30}$",`Total numbers from 1 to 30 $= 30$.
2 is the only even prime number (1 favourable outcome).
$P = \\frac1{30}$
Therefore, the answer is **(a)** $\\frac1{30}$.`,"CBSE 2025"),a("If a digit is chosen at random from the digits 1, 2, 3, 4, 5, 6, 7, 8, 9, then the probability that this digit is an odd prime number is",["$\\frac13$","$\\frac23$","$\\frac49$","$\\frac59$"],"$\\frac13$",`Total digits $= 9$.
Odd prime numbers among 1 to 9 are 3, 5, 7 (2 is even, and 1 and 9 are not prime).
$P = \\frac39 = \\frac13$
Therefore, the answer is **(a)** $\\frac13$.`,"CBSE 2024"),a("A bag contains 100 cards numbered 1 to 100. A card is drawn at random from the bag. What is the probability that the number on the card is a perfect cube?",["$\\frac1{20}$","$\\frac3{50}$","$\\frac1{25}$","$\\frac7{100}$"],"$\\frac1{25}$",`Perfect cubes from 1 to 100 are $1^3 = 1$, $2^3 = 8$, $3^3 = 27$ and $4^3 = 64$ (4 cards).
$P = \\frac4{100} = \\frac1{25}$
Therefore, the answer is **(c)** $\\frac1{25}$.`,"CBSE 2023"),a("A die is thrown once. The probability of getting a number which is not a factor of 36 is",["$\\frac16$","$\\frac13$","$\\frac12$","$\\frac56$"],"$\\frac16$",`On a die (1 to 6), the factors of 36 are 1, 2, 3, 4 and 6.
Only 5 is not a factor of 36.
$P = \\frac16$
Therefore, the answer is **(a)** $\\frac16$.`,"CBSE 2025"),{...t(3,"If 65% of the population has black eyes, 25% has brown eyes and the remaining have blue eyes, what is the probability that a person selected at random has (i) blue eyes (ii) brown or black eyes?",`**Given:**
• Black eyes = 65%, brown eyes = 25%
• Total population = 100%
Blue-eyed population:
$100\\% - (65\\% + 25\\%) = 10\\%$ **(1)**
**(i) P(blue eyes):**
$P(\\text{blue}) = \\frac{10}{100} = \\frac1{10}$ **(1)**
**(ii) P(brown or black eyes):**
$P(\\text{brown or black}) = \\frac{25 + 65}{100} = \\frac{90}{100} = \\frac9{10}$
(or $1 - \\frac1{10} = \\frac9{10}$)
Therefore, P(blue eyes) $= \\frac1{10}$ and P(brown or black eyes) $= \\frac9{10}$. **(1)**`),src:"CBSE 2025"},{...t(2,"A carton consists of 60 shirts of which 48 are good, 8 have major defects and 4 have minor defects. Nigam, a trader, will accept the shirts which are good but Anmol, another trader, will only reject the shirts which have major defects. One shirt is drawn at random from the carton. Find the probability that it is acceptable to Anmol.",`Total number of shirts $= 60$.
Anmol rejects only shirts with major defects, so he accepts both good shirts and those with minor defects:
$48 + 4 = 52$ shirts **(1)**
$P(\\text{acceptable to Anmol}) = \\frac{52}{60} = \\frac{13}{15}$ **(1)**
Therefore, the probability that the shirt is acceptable to Anmol is $\\frac{13}{15}$.`),src:"CBSE 2024"},o(`Computer-based learning (CBL) uses computers for multimedia lesson plans. A survey of 1000 schools classified them by number of computers: 1–10 (250 schools), 11–20 (200 schools), 21–50 (290 schools), 51–100 (180 schools), 101 and more (80 schools). One school is chosen at random.
(i) Find the probability that the school has more than 100 computers. (1)
(ii) Find the probability that the school has 50 or fewer computers. OR Find the probability that the school has no more than 20 computers. (2)
(iii) Find the probability that the school has 10 or fewer computers. (1)`,`Total schools $= 1000$.
**(i)**
More than 100 computers: 80 schools
$P = \\frac{80}{1000} = \\frac2{25}$ **(1)**
**(ii)**
50 or fewer computers: $250 + 200 + 290 = 740$ schools
$P = \\frac{740}{1000} = \\frac{37}{50}$ **(2)**
**OR**
No more than 20 computers: $250 + 200 = 450$ schools
$P = \\frac{450}{1000} = \\frac9{20}$
**(iii)**
10 or fewer computers: 250 schools
$P = \\frac{250}{1000} = \\frac14$ **(1)**`,"CBSE 2023"),o(`In a survey on holidays, 120 people were asked which type of transport they used on their last holiday, giving central angles: Ship $33°$, Bus $36°$, Car $177°$, with probability of using an aeroplane $= \\frac7{60}$ and probability of not using a train $= \\frac45$.
(i) If one person is selected at random, find the probability that they travelled by bus or ship. (1)
(ii) Which is the most favourite mode of transport and how many people used it? (1)
(iii) Find the number of people who used a train. OR Find the revenue collected by the air company at ₹5,000 per person. (2)`,`**(i)**
Central angle for bus or ship $= 36° + 33° = 69°$
$P = \\frac{69}{360} = \\frac{23}{120}$ **(1)**
**(ii)**
Car has the largest central angle ($177°$), so **Car** is the most favourite mode, used by:
$\\frac{177}{360}\\times120 = 59$ people **(1)**
**(iii)**
$P(\\text{train}) = 1 - \\frac45 = \\frac15$
People using train $= \\frac15\\times120 = 24$ **(2)**
**OR**
People using aeroplane $= \\frac7{60}\\times120 = 14$
Revenue $= 14\\times 5,000 =$ ₹70,000`,"CBSE 2024"),o(`A middle school runs a spinner game at a Christmas Carnival: spin Spinner I (sectors Red, Green, Yellow) and Spinner II (sectors Red, Blue, Green) once each. If one spinner shows Red (R) and the other shows Blue (B), you make purple and win.
(i) List all possible outcomes of the game. (1)
(ii) Find the probability of making purple. (1)
(iii) For each win a participant gets ₹10, and on losing pays ₹5 to the school; if 99 participants play, calculate the net fund collected by the school. OR If the amount is ₹5 for both winning and losing, find the net fund collected for 99 participants. (2)`,`**(i)**
All $3\\times3 = 9$ outcomes: RR, RB, RG, GR, GB, GG, YR, YB, YG. **(1)**
**(ii)**
Only RB makes purple (Red on I, Blue on II), so:
$P(\\text{purple}) = \\frac19$ **(1)**
**(iii)**
• Expected winners out of 99 $= 99\\times\\frac19 = 11$ (school pays $11\\times 10 =$ ₹110)
• Expected losers $= 99 - 11 = 88$ (school collects $88\\times 5 =$ ₹440)
Net fund collected $= 440 - 110 =$ ₹330 **(2)**
**OR**
If ₹5 for both winning and losing: school pays $11\\times 5 =$ ₹55 and collects ₹440, so net fund collected $= 440 - 55 =$ ₹385.`,"CBSE 2023")],revision:["P(E) = favourable ÷ total (equally likely outcomes).","0 ≤ P(E) ≤ 1; impossible 0; sure 1.",'P(E) + P(not E) = 1; use for "not" / "at least".',"Sum of probabilities of elementary events = 1.","Coins: 2, 4, 8 outcomes; dice: 6, 36; cards: 52 (12 face, 4 aces, 26 red).","Two dice sums: 7 most likely (6 ways); doublets 6."],mistakes:["Treating non-equally-likely outcomes as equally likely (two coins: three outcomes).","Counting face cards as 16 (aces are not face cards).",'Forgetting that the second draw "without replacement" changes the total.',"Writing a probability greater than 1 or negative."]};export{c as default};
