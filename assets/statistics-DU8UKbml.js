import{e as r,a as e,m as a,x as i,c as t,b as n,d as s}from"./q-D2xeCbrJ.js";const f={overview:"When data is grouped into classes (0–10, 10–20, …), we can still find its three averages. The mean uses the class marks (mid-points) with the direct, assumed-mean or step-deviation method; the mode uses a formula on the class with the highest frequency; the median uses cumulative frequencies to find the middle class. Each measure suits a different purpose.",weightage:'Unit VII "Statistics and Probability" (11 marks). Usually a 3- or 5-mark grouped-data question (often mean + mode, or median with a missing frequency) and an MCQ on formulas or the empirical relation.',mustKnow:["Class mark $x_i = \\frac{\\text{upper limit} + \\text{lower limit}}2$; class size h.","Mean: direct $\\bar x = \\frac{\\sum f_ix_i}{\\sum f_i}$; assumed mean $\\bar x = a + \\frac{\\sum f_id_i}{\\sum f_i}$; step deviation $\\bar x = a + h\\frac{\\sum f_iu_i}{\\sum f_i}$.","Mode $= l + \\dfrac{f_1 - f_0}{2f_1 - f_0 - f_2}\\times h$ (modal class = highest frequency).","Median $= l + \\dfrac{\\frac n2 - cf}{f}\\times h$ (median class = first class whose cf ≥ n/2).","Making classes continuous (inclusive → exclusive) before using the formulas.","Missing-frequency problems from a given mean or median.","Empirical relation: 3 Median = Mode + 2 Mean."],blocks:[{k:"tip",t:"**Board scope (CBSE 2026-27 syllabus):** examined are the mean of grouped data (direct, assumed-mean and step-deviation methods) and the median and mode of grouped data by formula; bimodal data is avoided. Cumulative frequency graphs (ogives) and finding the median from a graph are not in the syllabus, so they are left out. The cumulative frequency column is still needed for the median formula."},{k:"h",t:"1. Mean of grouped data"},{k:"p",t:"In grouped data we do not know individual values, so we assume every value in a class equals its class mark (the mid-point of the class). This is the key assumption behind all three methods."},{k:"formulas",rows:[["\\bar x = \\dfrac{\\sum f_ix_i}{\\sum f_i}","direct method"],["\\bar x = a + \\dfrac{\\sum f_id_i}{\\sum f_i},\\quad d_i = x_i - a","assumed mean method (a = a central class mark)"],["\\bar x = a + h\\cdot\\dfrac{\\sum f_iu_i}{\\sum f_i},\\quad u_i = \\dfrac{x_i - a}h","step-deviation method (equal class sizes h)"]]},{k:"tip",t:"All three methods give the same answer. Use the direct method when the numbers are small; use step deviation when the class marks are large and equally spaced. Choose a as a class mark near the middle of the table."},{k:"derive",title:"Worked (NCERT example type): marks of 30 students",steps:["Classes 10–25, 25–40, 40–55, 55–70, 70–85, 85–100 with frequencies 2, 3, 7, 6, 6, 6.","Class marks 17.5, 32.5, 47.5, 62.5, 77.5, 92.5; $f_ix_i$: 35, 97.5, 332.5, 375, 465, 555; $\\sum f_ix_i = 1860$.","Mean $= \\frac{1860}{30} = 62$.","Step deviation (a = 47.5, h = 15): $u_i$ = −2, −1, 0, 1, 2, 3; $\\sum f_iu_i = -4 - 3 + 0 + 6 + 12 + 18 = 29$; mean $= 47.5 + 15\\times\\frac{29}{30} = 62$. ✓"]},{k:"h",t:"2. Mode of grouped data"},{k:"p",t:"The mode is the value that occurs most often. For grouped data, first find the **modal class** (the class with the highest frequency), then use the formula."},{k:"formulas",rows:[["\\text{Mode} = l + \\left(\\dfrac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)\\times h","l: lower limit of the modal class; $f_1$: its frequency; $f_0$: frequency of the class before; $f_2$: of the class after; h: class size"]]},{k:"derive",title:"Worked: mode of the marks data above",steps:["Highest frequency 7 → modal class 40–55: l = 40, $f_1$ = 7, $f_0$ = 3, $f_2$ = 6, h = 15.","Mode $= 40 + \\frac{7 - 3}{14 - 3 - 6}\\times15 = 40 + \\frac45\\times15 = 52$.","So most students scored around 52, while the average was 62."]},{k:"h",t:"3. Median of grouped data"},{k:"list",ordered:!0,items:["Make the classes continuous if they are not (e.g. 118–126, 127–135 → 117.5–126.5, 126.5–135.5).",'Write the cumulative frequency (cf) column ("less than" type).',"Find $\\frac n2$ and the **median class**: the first class whose cf is greater than or equal to $\\frac n2$.","Apply the formula with l (lower limit of the median class), cf (cumulative frequency of the class BEFORE it), f (frequency of the median class) and h."]},{k:"formulas",rows:[["\\text{Median} = l + \\left(\\dfrac{\\frac n2 - cf}{f}\\right)\\times h","cf = cumulative frequency of the class preceding the median class"]]},{k:"derive",title:"Worked: median of the marks data above",steps:["cf: 2, 5, 12, 18, 24, 30. n = 30, $\\frac n2 = 15$.","First cf ≥ 15 is 18 → median class 55–70: l = 55, cf = 12, f = 6, h = 15.","Median $= 55 + \\frac{15 - 12}6\\times15 = 55 + 7.5 = 62.5$."]},{k:"p",t:'**"Less than" and "more than" tables:** a table like "below 20: 2, below 25: 6, …" is already cumulative. Convert it back into class frequencies by subtracting successive values before applying the formula.'},{k:"h",t:"4. Which average to use?"},{k:"list",items:["**Mean:** uses every value; best for comparing overall performance (average marks). It is affected by extreme values.","**Median:** the middle value; best when there are extreme values (household incomes, house prices).",'**Mode:** the most frequent value; best for "most popular" questions (shoe size most sold, most common age group).',"**Empirical relation:** 3 Median = Mode + 2 Mean (approximately, for moderately skewed data)."]},{k:"trap",t:"In the median formula, cf is the cumulative frequency of the class BEFORE the median class, and f is the frequency (not the cf) of the median class. In the mode formula, $f_0$ and $f_2$ are the neighbouring classes of the MODAL class."},{k:"hook",t:'Mode: "$f_1 - f_0$ over $2f_1 - f_0 - f_2$". Median: "half n minus cf, over f, times h".'},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**3 marks:** Find the mean of the following distribution: 0–20 (6), 20–40 (8), 40–60 (10), 60–80 (12), 80–100 (6), 100–120 (5), 120–140 (3).","Find the mean of the following distribution"],["**3 marks:** The mean of the following data is 50. Find p: 0–20 (17), 20–40 (p), 40–60 (32), 60–80 (24), 80–100 (19).","The mean of the following data is 50. Find p"],["**3 marks:** The median of the following distribution (total 60) is 28.5: 0–10 (5), 10–20 (x), 20–30 (20), 30–40 (15), 40–50 (y), 50–60 (5). Find x and y.","The median of the following distribution (total 60) is 28.5"],["**3 marks:** Lifetimes (hours) of 225 electrical components: 0–20 (10), 20–40 (35), 40–60 (52), 60–80 (61), 80–100 (38), 100–120 (29). Find the modal lifetime.","Lifetimes (hours) of 225 electrical components"],['**3 marks:** From a "less than" table of the ages of 100 policy holders, find the median age.',"A life insurance agent found the ages of 100 policy holders"],["**5 marks:** Find the mean, median and mode of: 0–10 (5), 10–20 (8), 20–30 (20), 30–40 (15), 40–50 (7), 50–60 (5).","Find the mean, median and mode of: 0–10 (5)"],["**1 mark:** If mode = 45 and mean = 27, find the median.","If mode = 45 and mean = 27, the median is"],["**1 mark:** Find the modal class of 0–10 (3), 10–20 (9), 20–30 (15), 30–40 (30), 40–50 (18), 50–60 (5).","The modal class of 0–10 (3), 10–20 (9)"],["**1 mark:** If the mean of five observations x, x + 2, x + 4, x + 6 and x + 8 is 11, find x. (2024, 2025)","x, x + 2, x + 4, x + 6 and x + 8 is 11"],["**1 mark:** The mean of five observations is 15; the mean of the first three is 14 and of the last three is 17 — find the third observation. (2024, 2025)","mean of the first three observations is 14"],["**1 mark:** Effect of adding or subtracting a constant from every observation on the mean or median. (2023, 2024)","value of each observation in a data set is increased by 2"],["**5 marks:** Find the missing frequency from a given mean, and hence find the mode. (2025, 2026)","Find the missing frequency p, and hence find the mode"],["**5 marks:** Find the mean and mode of a grouped frequency distribution. (2024, 2025, 2026)","Ages (years) of patients admitted to a hospital in a year"],["**4 marks:** Case study on grouped data (modal class, median/mean, and threshold count). (2024, 2025)","The monsoon rainfall (mm) recorded in 24 sub-divisions"]]}],questions:[r("Example",5,"The marks of 30 students are: 10–25 (2), 25–40 (3), 40–55 (7), 55–70 (6), 70–85 (6), 85–100 (6). Find the mean, mode and median.",`**Mean:**
• Class marks 17.5, …, 92.5
$\\sum f_ix_i = 1860$
**mean = 62** **(2)**
**Mode:**
Modal class 40–55. Using Mode $= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\times h$:
$40 + \\frac{7 - 3}{14 - 3 - 6}\\times15 = 52$
**mode = 52** **(1½)**
**Median:**
• cf 2, 5, 12, 18, 24, 30
• Median class 55–70
Using Median $= l + \\frac{\\frac n2 - cf}{f}\\times h$:
$55 + \\frac{15 - 12}6\\times15 = 62.5$
**median = 62.5** **(1½)**`),e("13.1 Q1",3,"A survey of the number of plants in 20 houses gave: 0–2 (1), 2–4 (2), 4–6 (1), 6–8 (5), 8–10 (6), 10–12 (2), 12–14 (3). Find the mean number of plants per house. Which method did you use and why?",`• Class marks 1, 3, 5, 7, 9, 11, 13
• $f_ix_i$: 1, 6, 5, 35, 54, 22, 39
$\\sum f_ix_i = 162$ **(2)**
Using Mean $= \\frac{\\sum f_ix_i}{\\sum f_i}$:
$\\text{Mean} = \\frac{162}{20} = 8.1$
The direct method was used because the numbers are small.
Therefore, the mean number of plants per house is 8.1. **(1)**`,{value:8.1}),e("13.1 Q2",3,"Daily wages of 50 workers: ₹500–520 (12), 520–540 (14), 540–560 (8), 560–580 (6), 580–600 (10). Find the mean daily wage by a suitable method.",`Assumed-mean method:
• Class marks 510, 530, 550, 570, 590
• a = 550, $d_i$ = −40, −20, 0, 20, 40 **(1)**
$\\sum f_id_i = -480 - 280 + 0 + 120 + 400 = -240$ **(1)**
Using Mean $= a + \\frac{\\sum f_id_i}{\\sum f_i}$:
$\\text{Mean} = 550 - \\frac{240}{50} = 545.20$
Therefore, the mean daily wage is ₹545.20. **(1)**`,{value:545.2}),e("13.1 Q3",3,"The daily pocket allowance of children has mean ₹18: 11–13 (7), 13–15 (6), 15–17 (9), 17–19 (13), 19–21 (f), 21–23 (5), 23–25 (4). Find the missing frequency f.",`• Class marks 12, 14, 16, 18, 20, 22, 24
$\\sum f_ix_i = 752 + 20f$
$\\sum f_i = 44 + f$ **(1½)**
Using Mean $= \\frac{\\sum f_ix_i}{\\sum f_i}$:
$18(44 + f) = 752 + 20f$
$792 + 18f = 752 + 20f \\Rightarrow f = 20$ **(1½)**
Therefore, the missing frequency f = 20.`,{value:20}),e("13.1 Q4",3,"Heartbeats per minute of 30 women: 65–68 (2), 68–71 (4), 71–74 (3), 74–77 (8), 77–80 (7), 80–83 (4), 83–86 (2). Find the mean heartbeats per minute.",`Step-deviation method:
• a = 75.5, h = 3
• $u_i$ = −3, −2, −1, 0, 1, 2, 3
$\\sum f_iu_i = -6 - 8 - 3 + 0 + 7 + 8 + 6 = 4$ **(2)**
Using Mean $= a + h\\frac{\\sum f_iu_i}{\\sum f_i}$:
$\\text{Mean} = 75.5 + 3\\times\\frac4{30} = 75.9$
Therefore, the mean is 75.9 beats per minute. **(1)**`,{value:75.9}),e("13.1 Q5",3,"Number of mangoes in packing boxes: 50–52 (15), 53–55 (110), 56–58 (135), 59–61 (115), 62–64 (25). Find the mean number of mangoes per box. Which method did you choose?",`• Class marks 51, 54, 57, 60, 63
• Step deviation with a = 57, h = 3: $u_i$ = −2, −1, 0, 1, 2 **(1)**
$\\sum f_iu_i = -30 - 110 + 0 + 115 + 50 = 25$
$\\sum f_i = 400$ **(1)**
Using Mean $= a + h\\frac{\\sum f_iu_i}{\\sum f_i}$:
$\\text{Mean} = 57 + 3\\times\\frac{25}{400} = 57.19$
Therefore, the mean is 57.19 mangoes per box (step-deviation method). **(1)**`,{value:57.19}),e("13.1 Q6",3,"Daily expenditure on food of 25 households: ₹100–150 (4), 150–200 (5), 200–250 (12), 250–300 (2), 300–350 (2). Find the mean daily expenditure.",`Step-deviation method:
• a = 225, h = 50
• $u_i$ = −2, −1, 0, 1, 2
$\\sum f_iu_i = -8 - 5 + 0 + 2 + 4 = -7$ **(2)**
$\\text{Mean} = 225 + 50\\times\\frac{-7}{25} = 225 - 14 = 211$
Therefore, the mean daily expenditure is ₹211. **(1)**`,{value:211}),e("13.1 Q7",3,"Concentration of SO₂ (ppm) in 30 localities: 0.00–0.04 (4), 0.04–0.08 (9), 0.08–0.12 (9), 0.12–0.16 (2), 0.16–0.20 (4), 0.20–0.24 (2). Find the mean concentration.",`• Class marks 0.02, 0.06, 0.10, 0.14, 0.18, 0.22
• $f_ix_i$: 0.08, 0.54, 0.90, 0.28, 0.72, 0.44
$\\sum f_ix_i = 2.96$ **(2)**
$\\text{Mean} = \\frac{2.96}{30} \\approx 0.099$
Therefore, the mean concentration is about 0.099 ppm. **(1)**`,{value:.099}),e("13.1 Q8",3,"A teacher recorded the days absent of 40 students: 0–6 (11), 6–10 (10), 10–14 (7), 14–20 (4), 20–28 (4), 28–38 (3), 38–40 (1). Find the mean number of days absent.",`• Class marks 3, 8, 12, 17, 24, 33, 39 (unequal classes: use the direct method)
• $f_ix_i$: 33, 80, 84, 68, 96, 99, 39
$\\sum f_ix_i = 499$ **(2)**
$\\text{Mean} = \\frac{499}{40} = 12.48$
Therefore, the mean number of days absent is 12.48. **(1)**`,{value:12.48}),e("13.1 Q9",3,"Literacy rate (%) of 35 cities: 45–55 (3), 55–65 (10), 65–75 (11), 75–85 (8), 85–95 (3). Find the mean literacy rate.",`Step-deviation method:
• a = 70, h = 10
• $u_i$ = −2, −1, 0, 1, 2
$\\sum f_iu_i = -6 - 10 + 0 + 8 + 6 = -2$ **(2)**
$\\text{Mean} = 70 + 10\\times\\frac{-2}{35} = 69.43$
Therefore, the mean literacy rate is 69.43%. **(1)**`,{value:69.43}),e("13.2 Q1",5,"Ages (years) of patients admitted to a hospital in a year: 5–15 (6), 15–25 (11), 25–35 (21), 35–45 (23), 45–55 (14), 55–65 (5). Find the mode and the mean, and compare and interpret them.",`**Mode:**
Modal class 35–45. Using Mode $= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\times h$:
$35 + \\frac{23 - 21}{46 - 21 - 14}\\times10 = 35 + \\frac{20}{11} \\approx 36.8$ years **(2)**
**Mean:**
• Class marks 10, 20, 30, 40, 50, 60
$\\sum f_ix_i = 2830,\\ \\sum f_i = 80$
Mean = 35.375 years (≈ 35.38 years) **(2)**
**Interpretation:** the largest number of patients are about 36.8 years old, while the average age of a patient is about 35.4 years. **(1)**`),e("13.2 Q2",3,"Lifetimes (hours) of 225 electrical components: 0–20 (10), 20–40 (35), 40–60 (52), 60–80 (61), 80–100 (38), 100–120 (29). Find the modal lifetime.",`Modal class 60–80:
• l = 60, $f_1$ = 61, $f_0$ = 52, $f_2$ = 38, h = 20 **(1)**
Using Mode $= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\times h$:
$\\text{Mode} = 60 + \\frac{9}{122 - 52 - 38}\\times20 = 60 + \\frac9{32}\\times20 = 65.625$
Therefore, the modal lifetime is 65.625 hours. **(2)**`,{value:65.625}),e("13.2 Q3",5,"Monthly expenditure of 200 families: ₹1000–1500 (24), 1500–2000 (40), 2000–2500 (33), 2500–3000 (28), 3000–3500 (30), 3500–4000 (22), 4000–4500 (16), 4500–5000 (7). Find the modal monthly expenditure and the mean monthly expenditure.",`**Mode:**
Modal class 1500–2000:
$1500 + \\frac{40 - 24}{80 - 24 - 33}\\times500 = 1500 + \\frac{16}{23}\\times500 \\approx 1847.83$
Modal monthly expenditure ≈ ₹1847.83 **(2½)**
**Mean:**
• a = 2750, h = 500; $u_i$ = −3 to 4
$\\sum f_iu_i = -72 - 80 - 33 + 0 + 30 + 44 + 48 + 28 = -35$
$\\text{Mean} = 2750 - 500\\times\\frac{35}{200} = 2662.50$
Mean monthly expenditure = ₹2662.50 **(2½)**`),e("13.2 Q4",5,"Teacher–student ratio in higher secondary schools of various states: 15–20 (3), 20–25 (8), 25–30 (9), 30–35 (10), 35–40 (3), 40–45 (0), 45–50 (0), 50–55 (2). Find the mode and mean and interpret them.",`**Mode:**
Modal class 30–35:
$30 + \\frac{10 - 9}{20 - 9 - 3}\\times5 = 30 + \\frac58 \\approx 30.6$ **(2)**
**Mean:**
• a = 32.5, h = 5
$\\sum f_iu_i = -9 - 16 - 9 + 0 + 3 + 0 + 0 + 8 = -23$
$\\text{Mean} = 32.5 - 5\\times\\frac{23}{35} \\approx 29.2$ **(2)**
**Interpretation:** Most states have about 30.6 students per teacher; the average is about 29.2. **(1)**`),e("13.2 Q5",3,"Runs scored by the world's top batsmen in one-day internationals: 3000–4000 (4), 4000–5000 (18), 5000–6000 (9), 6000–7000 (7), 7000–8000 (6), 8000–9000 (3), 9000–10000 (1), 10000–11000 (1). Find the mode.",`Modal class 4000–5000. Using Mode $= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\times h$:
$\\text{Mode} = 4000 + \\frac{18 - 4}{36 - 4 - 9}\\times1000 = 4000 + \\frac{14000}{23}$ **(2)**
≈ 4608.7 runs **(1)**
Therefore, the mode is about 4608.7 runs.`,{value:4608.7}),e("13.2 Q6",3,"A student noted the number of cars passing a spot in 3-minute periods, for 100 periods: 0–10 (7), 10–20 (14), 20–30 (13), 30–40 (12), 40–50 (20), 50–60 (11), 60–70 (15), 70–80 (8). Find the mode.",`Modal class 40–50. Using Mode $= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\times h$:
$\\text{Mode} = 40 + \\frac{20 - 12}{40 - 12 - 11}\\times10 = 40 + \\frac{80}{17}$ **(2)**
≈ 44.7 cars **(1)**
Therefore, the mode is about 44.7 cars.`,{value:44.7}),e("13.3 Q1",5,"Monthly electricity consumption (units) of 68 consumers: 65–85 (4), 85–105 (5), 105–125 (13), 125–145 (20), 145–165 (14), 165–185 (8), 185–205 (4). Find the median, mean and mode, and compare them.",`**Median:**
• cf: 4, 9, 22, 42, 56, 64, 68
• $\\frac n2 = 34$; median class 125–145
$\\text{Median} = 125 + \\frac{34 - 22}{20}\\times20 = 137$ units **(2)**
**Mode:**
$125 + \\frac{20 - 13}{40 - 13 - 14}\\times20 = 125 + \\frac{140}{13} \\approx 135.77$ units **(1½)**
**Mean:**
• a = 135, h = 20
$\\sum f_iu_i = -12 - 10 - 13 + 0 + 14 + 16 + 12 = 7$
$\\text{Mean} = 135 + 20\\times\\frac7{68} \\approx 137.06$ units **(1)**
**Comparison:** All three are close to 136–137 units. **(½)**`),e("13.3 Q2",3,"The median of the following distribution (total 60) is 28.5: 0–10 (5), 10–20 (x), 20–30 (20), 30–40 (15), 40–50 (y), 50–60 (5). Find x and y.",`Sum of frequencies:
$5 + x + 20 + 15 + y + 5 = 60 \\Rightarrow x + y = 15$ **(½)**
Median 28.5 lies in 20–30; cf before it $= 5 + x$. **(½)**
Using Median $= l + \\frac{\\frac n2 - cf}{f}\\times h$:
$28.5 = 20 + \\frac{30 - (5 + x)}{20}\\times10$
$8.5 = \\frac{25 - x}2 \\Rightarrow x = 8$ **(1½)**
$y = 15 - 8 = 7$ **(½)**
Therefore, x = 8 and y = 7.`),e("13.3 Q3",3,"A life insurance agent found the ages of 100 policy holders (policies are given only to persons aged 18 to 60): below 20: 2, below 25: 6, below 30: 24, below 35: 45, below 40: 78, below 45: 89, below 50: 92, below 55: 98, below 60: 100. Find the median age.",`Classes and frequencies:
18–20 (2), 20–25 (4), 25–30 (18), 30–35 (21), 35–40 (33), 40–45 (11), 45–50 (3), 50–55 (6), 55–60 (2) **(1)**
$\\frac n2 = 50$: median class 35–40 (cf before = 45, f = 33, h = 5) **(1)**
$\\text{Median} = 35 + \\frac{50 - 45}{33}\\times5 \\approx 35.76$
Therefore, the median age is about 35.76 years. **(1)**`,{value:35.76}),e("13.3 Q4",3,"Lengths (mm) of 40 leaves: 118–126 (3), 127–135 (5), 136–144 (9), 145–153 (12), 154–162 (5), 163–171 (4), 172–180 (2). Find the median length. [Hint: make the classes continuous.]",`Continuous classes: 117.5–126.5, 126.5–135.5, …
cf: 3, 8, 17, 29, 34, 38, 40 **(1)**
$\\frac n2 = 20$: median class 144.5–153.5 (l = 144.5, cf = 17, f = 12, h = 9) **(1)**
$\\text{Median} = 144.5 + \\frac{3}{12}\\times9 = 146.75$
Therefore, the median length is 146.75 mm. **(1)**`,{value:146.75}),e("13.3 Q5",3,"Lifetimes (hours) of 400 neon lamps: 1500–2000 (14), 2000–2500 (56), 2500–3000 (60), 3000–3500 (86), 3500–4000 (74), 4000–4500 (62), 4500–5000 (48). Find the median lifetime.",`cf: 14, 70, 130, 216, 290, 352, 400
$\\frac n2 = 200$: median class 3000–3500 **(1½)**
$\\text{Median} = 3000 + \\frac{200 - 130}{86}\\times500 \\approx 3406.98$
Therefore, the median lifetime is about 3406.98 hours. **(1½)**`,{value:3406.98}),e("13.3 Q6",5,"100 surnames were taken from a telephone directory and the number of letters counted: 1–4 (6), 4–7 (30), 7–10 (40), 10–13 (16), 13–16 (4), 16–19 (4). Find the median, mean and modal number of letters.",`**Median:**
• cf: 6, 36, 76, 92, 96, 100
• Median class 7–10
$7 + \\frac{50 - 36}{40}\\times3 = 8.05$ **(2)**
**Mean:**
• Class marks 2.5, 5.5, 8.5, 11.5, 14.5, 17.5
$\\sum f_ix_i = 832$
$\\text{Mean} = 8.32$ **(1½)**
**Mode:**
$7 + \\frac{40 - 30}{80 - 30 - 16}\\times3 = 7 + \\frac{30}{34} \\approx 7.88$ **(1½)**`),e("13.3 Q7",3,"Weights (kg) of 30 students: 40–45 (2), 45–50 (3), 50–55 (8), 55–60 (6), 60–65 (6), 65–70 (3), 70–75 (2). Find the median weight.",`cf: 2, 5, 13, 19, 25, 28, 30
$\\frac n2 = 15$: median class 55–60 **(1½)**
$\\text{Median} = 55 + \\frac{15 - 13}6\\times5 \\approx 56.67$
Therefore, the median weight is about 56.67 kg. **(1½)**`,{value:56.67}),a("While computing the mean of grouped data, we assume that the frequencies are",["evenly distributed over all the classes","centred at the class marks","centred at the upper limits","centred at the lower limits"],"centred at the class marks",`Each class is represented by its mid-point.
Therefore, the answer is **(b)** centred at the class marks.`,"Exemplar-style"),a("If $x_i$ are the mid-points of the classes and $f_i$ their frequencies, and $\\bar x$ the mean, then $\\sum f_i(x_i - \\bar x)$ equals",["0","−1","1","2"],"0",`$\\sum f_i(x_i - \\bar x) = \\sum f_ix_i - \\bar x\\sum f_i$
Since $\\bar x = \\frac{\\sum f_ix_i}{\\sum f_i}$, we have $\\sum f_ix_i = \\bar x\\sum f_i$, so the difference is **0**.
Therefore, the answer is **(a)** 0.`,"Exemplar-style"),a("In the formula $\\bar x = a + h\\frac{\\sum f_iu_i}{\\sum f_i}$, $u_i$ equals",["$\\frac{x_i + a}h$","$h(x_i - a)$","$\\frac{x_i - a}h$","$\\frac{a - x_i}h$"],"$\\frac{x_i - a}h$",`In the **step-deviation** method, $u_i = \\frac{x_i - a}h$: subtract the assumed mean $a$ from each class mark, then divide by the class width $h$ to get small numbers.
Therefore, the answer is **(c)** $\\frac{x_i - a}h$.`,"Exemplar-style"),a("For the data 0–10 (4), 10–20 (6), 20–30 (10), 30–40 (8), 40–50 (2), the cumulative frequency of the class preceding the median class is",["4","10","20","28"],"10",`n = 30, so $\\frac n2 = 15$.
Cumulative frequencies: 4, 10, 20, 28, 30.
The first cf ≥ 15 is 20, so the median class is 20–30, and the cf of the class before it is **10**.
Therefore, the answer is **(b)** 10.`,"Exemplar-style"),a("For the classes 0–10, 10–20, …, the upper limit of the median class of 5 (0–10), 8, 20, 15, 7 is (n = 55)",["20","10","30","40"],"30",`cf 5, 13, 33; n/2 = 27.5 → median class 20–30.
Therefore, the answer is **(c)** 30.`,"Exemplar-style"),i(2,"Is it true to say that the mean, mode and median of grouped data will always be different? Justify.",`No.
They depend on the data; for symmetric data they can be equal (e.g. a perfectly symmetric distribution).`),i(3,"Find the mean of the following distribution: 0–20 (6), 20–40 (8), 40–60 (10), 60–80 (12), 80–100 (6), 100–120 (5), 120–140 (3).",`Step-deviation method:
• Class marks 10, 30, …, 130; a = 70, h = 20
• $u_i$ = −3, −2, −1, 0, 1, 2, 3
$\\sum f_iu_i = -18 - 16 - 10 + 0 + 6 + 10 + 9 = -19$
$\\sum f_i = 50$ **(2)**
$\\text{Mean} = 70 + 20\\times\\frac{-19}{50} = 62.4$ **(1)**
Therefore, the mean is 62.4.`,{value:62.4}),a("The class mark of the class 10–25 is",["15","17.5","12.5","35"],"17.5",`$\\text{Class mark} = \\text{midpoint} = \\frac{10 + 25}2 = 17.5$
Therefore, the answer is **(b)** 17.5.`),a("If mode = 45 and mean = 27, the median is",["33","36","30","42"],"33",`**Empirical relation:** 3 Median = Mode + 2 Mean.
$3M = 45 + 2(27) = 99 \\Rightarrow M = 33$
Therefore, the answer is **(a)** 33.`),a("For a distribution, the median class is the class whose",["frequency is highest","cumulative frequency is just ≥ n/2","class mark is the mean","cumulative frequency is highest"],"cumulative frequency is just ≥ n/2",`Find $\\frac n2$, then look at the cumulative frequencies. The **median class** is the first one whose cumulative frequency is **equal to or just greater than** $\\frac n2$.
(The class with the highest frequency is the modal class.)
Therefore, the answer is **(b)** cumulative frequency is just ≥ n/2.`),a("The modal class of 0–10 (3), 10–20 (9), 20–30 (15), 30–40 (30), 40–50 (18), 50–60 (5) is",["20–30","30–40","40–50","10–20"],"30–40",`The modal class has the **highest frequency**: 30, in class **30–40**.
Therefore, the answer is **(b)** 30–40.`),t("The mean of the class marks with frequencies $f_i$ is $\\frac{\\sum f_ix_i}{\\sum f_i}$.","In grouped data each class is represented by its class mark.",0,`• **Reason:** In grouped data we don’t know the exact values, so each class is **represented by its class mark** $x_i$. R is true.
• **Assertion:** That assumption gives mean $= \\frac{\\sum f_ix_i}{\\sum f_i}$. A is true.
• R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),t("If the median of grouped data is 50 and the mean is 45, the mode is 60.","Mode = 3 Median − 2 Mean.",0,`• **Reason:** Mode = 3 Median − 2 Mean. R is true.
• **Assertion:** By R, Mode $= 3(50) - 2(45) = 150 - 90 = 60$. A is true.
• R explains A.
Therefore, the answer is **(a)** Both A and R are true and R is the correct explanation of A.`),n(2,"Find the mode of: 0–20 (10), 20–40 (6), 40–60 (12), 60–80 (6), 80–100 (9).",`Modal class 40–60. Using Mode $= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\times h$:
$40 + \\frac{12 - 6}{24 - 6 - 6}\\times20 = 40 + 10 = 50$
Therefore, the mode is 50.`,{value:50}),n(3,"The mean of the following data is 50. Find p: 0–20 (17), 20–40 (p), 40–60 (32), 60–80 (24), 80–100 (19).",`• Class marks 10, 30, 50, 70, 90
$\\sum f_ix_i = 170 + 30p + 1600 + 1680 + 1710 = 5160 + 30p$
$\\sum f_i = 92 + p$ **(1½)**
Using Mean $= \\frac{\\sum f_ix_i}{\\sum f_i}$:
$50(92 + p) = 5160 + 30p$
$4600 + 50p = 5160 + 30p \\Rightarrow p = 28$ **(1½)**
Therefore, p = 28.`,{value:28}),n(5,"Find the mean, median and mode of: 0–10 (5), 10–20 (8), 20–30 (20), 30–40 (15), 40–50 (7), 50–60 (5).",`**Mean:**
• a = 25, h = 10; $u$: −2, −1, 0, 1, 2, 3
$\\sum fu = -10 - 8 + 0 + 15 + 14 + 15 = 26$; n = 60
$\\text{Mean} = 25 + 10\\times\\frac{26}{60} \\approx 29.33$ **(2)**
**Median:**
• cf 5, 13, 33, …; n/2 = 30: class 20–30
$20 + \\frac{30 - 13}{20}\\times10 = 28.5$ **(1½)**
**Mode:**
• Class 20–30
$20 + \\frac{20 - 8}{40 - 8 - 15}\\times10 = 20 + \\frac{120}{17} \\approx 27.06$ **(1½)**`),s(`A school recorded the time (minutes) 50 students spent on homework one evening: 0–20 (5), 20–40 (10), 40–60 (20), 60–80 (9), 80–100 (6).
(i) Find the modal class. (1)
(ii) Find the mode. (1)
(iii) Find the median time. (2)`,`**(i)**
40–60
**(ii)**
$40 + \\frac{20 - 10}{40 - 10 - 9}\\times20 = 40 + \\frac{200}{21} \\approx 49.5$ min
**(iii)**
cf 5, 15, 35, 44, 50; n/2 = 25 → class 40–60:
$40 + \\frac{25 - 15}{20}\\times20 = 50$ min`),a("While finding the mean of grouped data by the step-deviation method with $u_i = \\frac{x_i - a}h$, it was found that $\\bar x = 64$, h = 5 and a = 62.5. The value of $\\bar u$ is",["0.5","1.5","0.3","7.5"],"0.3",`$\\bar x = a + h\\bar u$, so:
$64 = 62.5 + 5\\bar u$
$\\bar u = \\frac{1.5}5 = 0.3$
Therefore, the answer is **(c)** 0.3.`,"CBSE 2026"),{...n(5,`The mean of the following frequency distribution is 28 and the sum of all frequencies is 100. Find the values of p and q.
Class: 0–10, 10–20, 20–30, 30–40, 40–50, 50–60
Frequency: 12, p, 27, 20, q, 6`,`Sum of frequencies:
$12 + p + 27 + 20 + q + 6 = 100 \\Rightarrow p + q = 35$ …(1) **(1)**
• Class marks 5, 15, 25, 35, 45, 55
• $f_ix_i$: 60, 15p, 675, 700, 45q, 330 **(1)**
$\\sum f_ix_i = 1765 + 15p + 45q$
$\\text{Mean} = \\frac{1765 + 15p + 45q}{100} = 28 \\Rightarrow 15p + 45q = 1035 \\Rightarrow p + 3q = 69$ …(2) **(1½)**
(2) − (1):
$2q = 34 \\Rightarrow q = 17$ **(1)**
From (1): p = 18. **(½)**
Therefore, p = 18 and q = 17.`),src:"CBSE 2026"},{...n(3,`Find the median of the following data.
Mid-value: 115, 125, 135, 145, 155, 165, 175
Frequency: 12, 15, 20, 16, 10, 16, 11`,`The mid-values differ by 10, so h = 10 and the classes are 110–120, 120–130, …, 170–180. **(1)**
• n = 100; cf: 12, 27, 47, 63, 73, 89, 100
• $\\frac n2 = 50$, so the median class is 140–150 (l = 140, cf = 47, f = 16) **(1)**
Using Median $= l + \\frac{\\frac n2 - cf}{f}\\times h$:
$\\text{Median} = 140 + \\frac{50 - 47}{16}\\times10 = 140 + 1.875 = 141.875$ **(1)**
Therefore, the median is 141.875.`,{value:141.875}),src:"CBSE 2026"},{...n(3,`The mode of the following frequency distribution is 55. Find the missing frequencies a and b.
Class: 0–15, 15–30, 30–45, 45–60, 60–75, 75–90 (total 51)
Frequency: 6, 7, a, 15, 10, b`,`Sum of frequencies:
$6 + 7 + a + 15 + 10 + b = 51 \\Rightarrow a + b = 13$ **(½)**
Mode 55 lies in 45–60, so this is the modal class:
• l = 45, $f_1$ = 15, $f_0$ = a, $f_2$ = 10, h = 15 **(½)**
Using Mode $= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\times h$:
$55 = 45 + \\frac{15 - a}{30 - a - 10}\\times15$
$\\frac{10}{15} = \\frac{15 - a}{20 - a}$
$40 - 2a = 45 - 3a \\Rightarrow a = 5$ **(1½)**
b = 13 − 5 = 8 **(½)**
Therefore, a = 5 and b = 8.`),src:"CBSE 2023"},a("The mean of five observations is 15. If the mean of the first three observations is 14 and that of the last three is 17, then the third observation is",["20","19","18","17"],"18",`The third observation is counted in both groups of three.
First three + last three:
$3\\times14 + 3\\times17 = 93$
All five:
$5\\times15 = 75$
Third observation:
$93 - 75 = 18$
Therefore, the answer is **(c)** 18.`,"CBSE 2024 (also 2025)"),a("If the value of each observation in a data set is increased by 2, then the median of the new data",["increases by 2","increases by 2n","remains the same","decreases by 2"],"increases by 2",`Adding 2 to every value shifts every value, including the middle one, by 2; the order does not change.
So the median (and also the mean and mode) increases by 2.
Therefore, the answer is **(a)** increases by 2.`,"CBSE 2024 (also 2023)"),a("After an examination, a teacher wants to know the marks obtained by the maximum number of students in her class. She needs to find the ____ of the marks.",["median","mode","mean","range"],"mode",`The **mode** is the value that occurs most often, i.e. the marks obtained by the largest number of students.
Therefore, the answer is **(b)** mode.`,"CBSE 2024"),a("If the mean of the five observations x, x + 2, x + 4, x + 6 and x + 8 is 11, then x is",["4","7","11","6"],"7",`Sum $= 5x + 20$, so:
$\\frac{5x + 20}5 = 11 \\Rightarrow 5x = 35 \\Rightarrow x = 7$
Therefore, the answer is **(b)** 7.`,"CBSE 2024 (also 2025)"),a("For the distribution 0–5 (10), 5–10 (15), 10–15 (12), 15–20 (20), 20–25 (9), the sum of the lower limits of the median class and the modal class is",["15","25","30","35"],"25",`• n = 66, $\\frac n2 = 33$; cf: 10, 25, 37, … so the median class is 10–15 (lower limit 10).
• The highest frequency is 20, so the modal class is 15–20 (lower limit 15).
Sum $= 10 + 15 = 25$.
Therefore, the answer is **(b)** 25.`,"CBSE 2023"),a("For the distribution: marks below 10: 3, below 20: 12, below 30: 27, below 40: 57, below 50: 75, below 60: 80 students, the modal class is",["10–20","20–30","30–40","50–60"],"30–40",`Convert the cumulative frequencies to class frequencies:
0–10 (3), 10–20 (9), 20–30 (15), 30–40 (30), 40–50 (18), 50–60 (5)
The highest frequency is 30, so the modal class is 30–40.
Therefore, the answer is **(c)** 30–40.`,"CBSE 2023"),s(`The monsoon rainfall (mm) recorded in 24 sub-divisions in a year was: 200–400 (3), 400–600 (4), 600–800 (7), 800–1000 (4), 1000–1200 (3), 1200–1400 (3).
(i) Write the modal class. (1)
(ii) Find the median rainfall. (2)
(iii) A sub-division with at least 800 mm of rainfall is said to have good rainfall. How many sub-divisions had good rainfall? (1)`,`**(i)**
600–800 (highest frequency 7)
**(ii)**
cf: 3, 7, 14, …; $\\frac n2 = 12$, so the median class is 600–800:
$\\text{Median} = 600 + \\frac{12 - 7}7\\times200 \\approx 742.86$ mm
(Alternative part: mean $= \\frac{3(300) + 4(500) + 7(700) + 4(900) + 3(1100) + 3(1300)}{24} = \\frac{18600}{24} = 775$ mm.)
**(iii)**
4 + 3 + 3 = 10 sub-divisions`,"CBSE 2025"),s(`The ages of participants in a vocational training institute are: 15–19 (62), 20–24 (132), 25–29 (96), 30–34 (37), 35–39 (13), 40–44 (11), 45–49 (10), 50–54 (4).
(i) What is the lower limit of the modal class? (1)
(ii) Find the median class. (2)
(iii) Write the empirical relationship between mean, median and mode. (1)`,`The classes are not continuous, so first convert them to 14.5–19.5, 19.5–24.5, ….
**(i)**
The modal class is 19.5–24.5 (frequency 132), so its lower limit is 19.5.
**(ii)**
n = 365, $\\frac n2 = 182.5$; cf: 62, 194, …, so the median class is 19.5–24.5 (i.e. 20–24).
(Alternative part: participants younger than 50 years $= 365 - 4 = 361$.)
**(iii)**
3 Median = Mode + 2 Mean.`,"CBSE 2024"),s(`The times (seconds) taken by 40 students to run 100 m were: 0–20 (8), 20–40 (10), 40–60 (13), 60–80 (6), 80–100 (3).
(i) What is the median class? (1)
(ii) Find the mean time. (2)
(iii) How many students took less than 60 seconds? (1)`,`**(i)**
cf: 8, 18, 31, 37, 40; $\\frac n2 = 20$, so the median class is 40–60.
**(ii)**
Class marks 10, 30, 50, 70, 90:
$\\sum f_ix_i = 80 + 300 + 650 + 420 + 270 = 1720$
$\\text{Mean} = \\frac{1720}{40} = 43$ s
(Alternative part: mode $= 40 + \\frac{13 - 10}{26 - 10 - 6}\\times20 = 46$ s.)
**(iii)**
8 + 10 + 13 = 31 students`,"CBSE 2024"),a("If the difference of mode and median of a data is 24, then the difference of its median and mean is",["12","24","8","36"],"12",`By the empirical relation:
$\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}$
Subtracting $\\text{Median}$ from both sides:
$\\text{Mode} - \\text{Median} = 2(\\text{Median} - \\text{Mean})$
Hence:
$\\text{Median} - \\text{Mean} = \\frac{24}2 = 12$
Therefore, the answer is **(a)** 12.`,"CBSE 2024"),a("The mean of five numbers is 15. If we include one more number, the mean of the six numbers becomes 17. The included number is",["27","37","17","25"],"27",`Sum of the five numbers:
$5\\times15 = 75$
Sum of the six numbers:
$6\\times17 = 102$
So the included number:
$102 - 75 = 27$
Therefore, the answer is **(a)** 27.`,"CBSE 2024"),a("If the mean of the first n natural numbers is $\\frac{5n}9$, then the value of n is",["5","4","9","10"],"9",`Sum of the first n natural numbers $= \\frac{n(n + 1)}2$, so their mean $= \\frac{n + 1}2$.
Equating:
$\\frac{n + 1}2 = \\frac{5n}9$
$9n + 9 = 10n \\Rightarrow n = 9$
Therefore, the answer is **(c)** 9.`,"CBSE 2024"),{...n(5,`Find the median and mode of the following distribution.
Class Interval: 0–15, 15–30, 30–45, 45–60, 60–75, 75–90, 90–105
Frequency: 15, 10, 12, 9, 8, 10, 6`,`• Total $n = 70$
• cf: 15, 25, 37, 46, 54, 64, 70 **(1)**
**Median:**
$\\frac n2 = 35$, so the median class is 30–45 ($l = 30$, $cf = 25$, $f = 12$, $h = 15$).
Using Median $= l + \\frac{\\frac n2 - cf}{f}\\times h$:
$\\text{Median} = 30 + \\frac{35 - 25}{12}\\times15 = 30 + 12.5 = 42.5$ **(2)**
**Mode:**
Highest frequency is 15 in the first class 0–15, so the modal class is 0–15 ($l = 0$, $f_1 = 15$, $f_0 = 0$, $f_2 = 10$, $h = 15$). **(1)**
Using Mode $= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\times h$:
$\\text{Mode} = 0 + \\frac{15 - 0}{30 - 0 - 10}\\times15 = \\frac{225}{20} = 11.25$ **(1)**
Therefore, the median is 42.5 and the mode is 11.25.`),src:"CBSE 2026"},{...n(5,`The mean of the following distribution is 53. Find the missing frequency p, and hence find the mode of the distribution.
Class Interval: 0–20, 20–40, 40–60, 60–80, 80–100
Frequency: 12, 15, p, 28, 13`,`• Class marks 10, 30, 50, 70, 90
$\\sum f_i = 68 + p$
$\\sum f_ix_i = 120 + 450 + 50p + 1960 + 1170 = 3700 + 50p$ **(1½)**
Using Mean $= \\frac{\\sum f_ix_i}{\\sum f_i}$:
$\\frac{3700 + 50p}{68 + p} = 53$
$3700 + 50p = 3604 + 53p \\Rightarrow 3p = 96 \\Rightarrow p = 32$ **(1½)**
Since $p = 32$ is the highest frequency, the modal class is 40–60 ($l = 40$, $f_1 = 32$, $f_0 = 15$, $f_2 = 28$, $h = 20$). **(1)**
Using Mode $= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\times h$:
$\\text{Mode} = 40 + \\frac{32 - 15}{64 - 15 - 28}\\times20 = 40 + \\frac{340}{21} \\approx 56.19$ **(1)**
Therefore, p = 32 and the mode is about 56.19.`),src:"CBSE 2026 (also 2025)"}],revision:["Class mark = (lower + upper)/2.","Mean: direct, assumed mean ($a + \\frac{\\sum fd}{\\sum f}$), step deviation ($a + h\\frac{\\sum fu}{\\sum f}$).","Mode $= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2}h$.","Median $= l + \\frac{n/2 - cf}{f}h$; cf of the class before.","Make inclusive classes continuous (±0.5).","3 Median = Mode + 2 Mean."],mistakes:["Using the cf of the median class itself instead of the previous class.","Taking the modal class as the one with the highest cumulative frequency.",'Not converting "less than" data back into class frequencies.',"Forgetting h in the step-deviation formula."]};export{f as default};
