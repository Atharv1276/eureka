import{i as t,a as r,e as s,m as a,x as o,c as n,b as e,d as i}from"./q-D2xeCbrJ.js";const h={overview:"Electric current is the flow of charge, driven by a potential difference from a cell or battery. Ohm's law links voltage, current and resistance; resistance depends on the length, thickness and material of a conductor. Resistors can be combined in series or parallel. Current produces heat (Joule's law), used in heaters, bulbs and fuses, and the rate at which electrical energy is used is the electric power, billed in kilowatt-hours.",weightage:`Unit IV "Effects of Current" (13 marks with Magnetic Effects). Ohm's law, combinations of resistors, resistivity, heating and power numericals appear in every paper, often as a 5-marker or case study.`,mustKnow:["Current $I = \\frac Qt$ (ampere); charge of an electron; conventional current direction.","Potential difference $V = \\frac WQ$ (volt); cells and batteries; ammeter (series), voltmeter (parallel).","Circuit symbols and circuit diagrams.","Ohm's law (statement, experiment, V–I graph); resistance (ohm); rheostat.","Factors affecting resistance: $R = \\rho\\frac LA$; resistivity; conductors, alloys, insulators.","Series and parallel combinations (derivations and use); why parallel is used in homes.","Heating effect: $H = I^2Rt$ (derivation) and applications (bulb, heater, fuse).","Electric power $P = VI = I^2R = \\frac{V^2}R$; kWh and joule."],blocks:[{k:"h",t:"1. Electric current and circuit"},{k:"def",term:"Electric current",t:"The rate of flow of electric charge through a cross-section of a conductor: $I = \\frac Qt$. SI unit: ampere (A); 1 A = 1 coulomb per second. Small currents: 1 mA = 10⁻³ A, 1 μA = 10⁻⁶ A."},{k:"p",t:"In metals, the moving charges are electrons. By convention, current flows from the positive terminal to the negative terminal outside the cell, opposite to the flow of electrons. The charge of an electron is $1.6\\times10^{-19}$ C, so 1 C is the charge of about $6.25\\times10^{18}$ electrons. An **electric circuit** is a continuous, closed path for current."},{k:"h",t:"2. Potential difference"},{k:"def",term:"Potential difference (V)",t:"The work done to move a unit charge from one point to another in an electric circuit: $V = \\frac WQ$. SI unit: volt (V). 1 V: when 1 joule of work is done to move 1 coulomb of charge between two points."},{k:"p",t:"A cell or battery maintains a potential difference across its terminals through chemical reactions; charges flow only when there is a potential difference. Current is measured by an **ammeter** (low resistance, connected in series); potential difference by a **voltmeter** (high resistance, connected in parallel across the two points)."},{k:"table",head:["Component","Symbol (description)"],rows:[["Electric cell","a long thin line (+) and a short thick line (−)"],["Battery","several cells side by side"],["Plug key / switch (open, closed)","open: a gap without the plug ( ); closed: plug in place (•)"],["Wire joint / crossing without joining","dot at junction / lines crossing with no dot"],["Bulb","circle with a cross or a loop"],["Resistor","a zig-zag line or a rectangle"],["Variable resistance (rheostat)","resistor with an arrow through it"],["Ammeter, voltmeter","circle with A, circle with V (+ and − terminals)"]]},{k:"h",t:"3. Ohm's law"},{k:"law",name:"Ohm's law",t:"The current through a metallic conductor is directly proportional to the potential difference across its ends, provided its temperature remains the same: $V \\propto I$, i.e. $V = IR$, where R is the resistance."},{k:"p",t:"**Experiment:** connect a nichrome wire XY, an ammeter, a plug key and a battery in series, and a voltmeter across XY. Use one cell, then two, three, four cells and note the current I and potential difference V each time. A graph of V against I is a straight line through the origin, and V/I is constant."},{k:"def",term:"Resistance",t:"The property of a conductor to resist the flow of charges through it: $R = \\frac VI$. Unit: ohm (Ω). 1 Ω: when a potential difference of 1 V across a conductor produces a current of 1 A."},{k:"p",t:"A **rheostat** (variable resistance) is used to change the current without changing the voltage source. Conductors with low resistance are good conductors; those with appreciable resistance are resistors; very high resistance materials are insulators."},{k:"h",t:"4. Factors on which resistance depends"},{k:"formulas",rows:[["R = \\rho\\frac LA","R ∝ length L; R ∝ 1/area A; depends on the material (ρ) and temperature"],["\\rho = \\frac{RA}L","resistivity, unit Ω m (a property of the material, not of shape)"]]},{k:"table",head:["Material","Resistivity (Ω m)","Type"],rows:[["Silver","1.60 × 10⁻⁸","conductor (best)"],["Copper","1.62 × 10⁻⁸","conductor"],["Aluminium","2.63 × 10⁻⁸","conductor"],["Tungsten","5.20 × 10⁻⁸","conductor"],["Iron","10.0 × 10⁻⁸","conductor"],["Mercury","94.0 × 10⁻⁸","conductor"],["Nichrome (alloy)","100 × 10⁻⁸ (1.0 × 10⁻⁶)","alloy (used in heating elements)"],["Glass, hard rubber, ebonite","10¹⁰ to 10¹⁷","insulators"]]},{k:"p",t:"Metals and alloys have very low resistivities (10⁻⁸ to 10⁻⁶ Ω m); insulators have 10¹² to 10¹⁷ Ω m. **Alloys** have higher resistivity than their constituent metals and do not oxidise (burn) readily at high temperatures, so they are used in electric irons, toasters and heaters. Copper and aluminium are used for transmission because of their low resistivity."},{k:"trap",t:"Stretching a wire to n times its length (same volume) makes R increase n² times, because the area decreases n times. Doubling the diameter makes the area four times, so R becomes one-fourth."},{k:"h",t:"5. Resistors in series and parallel"},{k:"fig",fig:"series-parallel",caption:"Series: the same current through each resistor, voltages add. Parallel: the same voltage across each resistor, currents add."},{k:"derive",title:"Series combination",steps:["The same current I flows through R₁, R₂, R₃; the total potential difference is V = V₁ + V₂ + V₃.","By Ohm's law, V₁ = IR₁, V₂ = IR₂, V₃ = IR₃, and V = IRₛ.","So IRₛ = I(R₁ + R₂ + R₃), giving $R_s = R_1 + R_2 + R_3$: the equivalent resistance is larger than any individual one."]},{k:"derive",title:"Parallel combination",steps:["The same potential difference V is across each resistor; the total current is I = I₁ + I₂ + I₃.","I₁ = V/R₁, I₂ = V/R₂, I₃ = V/R₃, and I = V/Rₚ.","So $\\frac1{R_p} = \\frac1{R_1} + \\frac1{R_2} + \\frac1{R_3}$: the equivalent resistance is less than the smallest individual one."]},{k:"list",items:["**Disadvantages of series in homes:** if one device fails, the circuit breaks and all go off; all devices share the voltage and the same current, which is not suitable for devices needing different currents.","**Advantages of parallel:** each device gets the full supply voltage; each can be switched on or off independently; the total resistance is lower, so each draws the current it needs."]},{k:"h",t:"6. Heating effect of electric current"},{k:"derive",title:"Joule's law of heating",steps:["A current I flows through a resistor R for time t under potential difference V. Charge moved: Q = It.","Work done (energy supplied) = VQ = VIt.","This energy is dissipated as heat in a purely resistive circuit: H = VIt.","Using V = IR: $H = I^2Rt$. Heat is proportional to the square of the current, to the resistance, and to the time."]},{k:"list",items:["**Uses:** electric iron, toaster, oven, kettle, room heater.","**Electric bulb:** the filament must retain as much heat as possible and get very hot to emit light: tungsten (melting point 3380 °C) is used; the bulb is filled with chemically inactive nitrogen and argon to prolong the filament's life. Most of the energy is given out as heat; only a small part as light.","**Electric fuse:** a wire of a metal or alloy of suitable melting point (aluminium, copper, iron, lead) placed in series with the appliance. If a current larger than the rated value flows, the fuse wire heats up, melts and breaks the circuit, protecting the appliance. Fuses for domestic use are rated 1 A, 2 A, 3 A, 5 A, 10 A, etc. Example: a 1 kW iron on 220 V draws 1000/220 ≈ 4.55 A, so a 5 A fuse is used.","The cord of a heater does not glow because it is made of copper (low resistance), so little heat is produced; the element (nichrome, high resistance) gets red hot."]},{k:"h",t:"7. Electric power"},{k:"formulas",rows:[["P = VI = I^2R = \\frac{V^2}R","power (watt, W)"],["E = Pt","energy (joule; or kWh)"],["1 \\text{ kWh} = 3.6\\times10^6 \\text{ J}",'commercial unit of energy ("unit")']]},{k:"p",t:'1 watt = power consumed by a device carrying 1 A at a potential difference of 1 V. **Rating:** a bulb marked "220 V, 100 W" consumes 100 W only at 220 V; its resistance is $R = \\frac{V^2}P = 484$ Ω. At 110 V it consumes $\\frac{110^2}{484} = 25$ W (one-fourth).'},{k:"trap",t:'People say "pay for electricity"; actually we pay for electrical ENERGY (kWh), not for current or power.'},{k:"hook",t:'Ohm triangle: V on top, I × R below. Series: "Same Current, voltages Sum". Parallel: "Same Voltage, currents add". Power trio: VI, I²R, V²/R.'},{k:"formulas",title:"Shortcuts for combinations",rows:[["R_{\\text{eq}} = \\dfrac{R_1R_2}{R_1 + R_2}",'two resistors in parallel: "product over sum"'],["R_{\\text{eq}} = \\dfrac Rn","n equal resistors R in parallel"],["R_{\\text{eq}} = nR","n equal resistors R in series"]]},{k:"p",t:"Check: the parallel result is always smaller than the smallest resistor. Example: $3\\ \\Omega \\parallel 6\\ \\Omega = \\frac{18}{9} = 2\\ \\Omega$."},{k:"h",t:"Board favourites"},{k:"p",t:"Questions on these themes come up again and again in CBSE board papers. Make sure you can answer each one."},{k:"favs",items:[["**2 marks:** Define electric current, potential difference and the volt; how ammeters and voltmeters are connected.","Define electric current and potential difference, and state"],["**3 marks:** Describe an experiment, with a circuit diagram, to verify Ohm's law; what the V–I graph shows.","Describe an experiment to verify Ohm"],["**3 marks:** Factors on which resistance depends; resistivity and its unit; what happens to R when a wire is stretched or cut.","Define resistivity and give its SI unit"],["**3 marks:** Derive the equivalent resistance of resistors in series and in parallel.","Derive the expressions for the equivalent resistance of three"],["**3 marks:** Combination numericals: find the total current and the current or voltage in each resistor of a series–parallel circuit.","A 4 Ω resistor is connected in series with a parallel combination"],["**2 marks:** Why are household appliances connected in parallel and not in series?","advantages of connecting electrical devices in parallel"],["**3 marks:** Joule's law of heating: derive H = I²Rt; uses of the heating effect; why tungsten is used for filaments and alloys for heating elements.","Give two uses of the heating effect of current"],["**3 marks:** Electric power and energy: P = VI = I²R = V²/R, the kilowatt-hour, and the cost of running appliances.","What is 1 kWh in joules"],["**2 marks:** Check if an appliance can run safely with a given fuse rating ($I = P/V$). (2023, 2025, 2026)","An electric kettle is rated 750 W; 220 V"],["**2–3 marks:** Calculate electrical charge or work done ($Q = It$, $W = VQ$) in circuits and electrons. (2024, 2026)","work done to move one electron"],["**3 marks:** Interpret $V–I$ and $I–V$ graphs for series/parallel combinations and compare resistivities or heating elements. (2023, 2025, 2026)","which graph represents series and which represents parallel"],["**5 marks:** Solve multi-branch series–parallel circuits for equivalent resistance, currents, and branch voltages. (2023, 2024, 2025, 2026)","powered by a 12 V battery"],["**3 marks:** Why a bulb dims when a parallel heater switches on, and combining equal resistors (e.g. three $8\\ \\Omega$ resistors for $12\\ \\Omega$). (2025, 2026)","electric bulb become dim when an electric heater connected in parallel"]]}],questions:[t("Q-box 1 Q1",1,"What does an electric circuit mean?","A continuous and closed path of an electric current, made of a source (cell), conducting wires, a switch and devices."),t("Q-box 1 Q2",1,"Define the unit of current.","One ampere is the current when one coulomb of charge flows through a cross-section of a conductor in one second."),t("Q-box 1 Q3",1,"Calculate the number of electrons constituting one coulomb of charge.",`**Formula:**
$n = \\frac Qe$
**Substitution:**
$n = \\frac1{1.6\\times10^{-19}}$
**Answer:** $n = 6.25\\times10^{18}$ electrons.`,{value:625e16}),t("Q-box 2 Q1",1,"Name a device that helps to maintain a potential difference across a conductor.","A **cell or battery** (or a generator) keeps a potential difference across a conductor, so charge keeps flowing."),t("Q-box 2 Q2",1,"What is meant by saying that the potential difference between two points is 1 V?","1 joule of work is done to move 1 coulomb of charge from one point to the other."),t("Q-box 2 Q3",1,"How much energy is given to each coulomb of charge passing through a 6 V battery?",`**Formula:**
$W = VQ$
**Substitution:**
$W = 6\\times1$
**Answer:** $W = 6$ J.`,{value:6}),t("Q-box 3 Q1",1,"On what factors does the resistance of a conductor depend?","Its length, area of cross-section, nature of the material (resistivity) and temperature."),t("Q-box 3 Q2",1,"Will current flow more easily through a thick wire or a thin wire of the same material, connected to the same source? Why?","Through the thick wire, because resistance is inversely proportional to the area of cross-section; a thick wire has less resistance."),t("Q-box 3 Q3",1,"The resistance of a component stays constant while the potential difference across it is halved. What happens to the current?",`**Ohm’s law:**
$I = \\frac VR$
With $R$ fixed, halving $V$ **halves** the current.`),t("Q-box 3 Q4",2,"Why are the coils of electric toasters and irons made of an alloy rather than a pure metal?",`• **Higher resistivity:** Alloys have higher resistivity than pure metals, so they produce more heat.
• **No burning:** they do not oxidise (burn) readily at high temperatures.`),t("Q-box 3 Q5",2,"Using the resistivity table: (a) Which among iron and mercury is a better conductor? (b) Which material is the best conductor?",`**(a)** Iron (resistivity 10 × 10⁻⁸ Ω m, less than mercury's 94 × 10⁻⁸ Ω m).
**(b)** Silver (1.60 × 10⁻⁸ Ω m, the lowest).`,{tip:"Marking (2): one mark for each answer, with the reason: a lower resistivity means a better conductor. Quote the values from the table."}),t("Q-box 4 Q1",2,"Draw a schematic diagram of a circuit with a battery of three 2 V cells, a 5 Ω resistor, an 8 Ω resistor, a 12 Ω resistor and a plug key, all in series.",`• Draw three cells joined + to − (a 6 V battery).
• Then draw the plug key and the three resistors (5 Ω, 8 Ω, 12 Ω) one after another in a single loop back to the battery, with no branches.`),t("Q-box 4 Q2",2,"Redraw the circuit above, adding an ammeter to measure the current through the resistors and a voltmeter across the 12 Ω resistor. What would be the readings?",`**Connections:**
• Connect the **ammeter in series** anywhere in the single loop.
• Connect the **voltmeter in parallel** across the $12\\ \\Omega$ resistor.
**Given:**
• Total $V = 3\\times2 = 6$ V
• $R = 5 + 8 + 12 = 25\\ \\Omega$ **(1)**
**Current (ammeter reading):**
$I = \\frac VR = \\frac{6}{25} = 0.24 \\text{ A}$
**Voltage across $12\\ \\Omega$ (voltmeter reading):**
$V_{12} = I\\times R_{12} = 0.24\\times12 = 2.88 \\text{ V}$ **(1)**`,{tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),t("Q-box 5 Q1",1,"Judge the equivalent resistance when (a) 1 Ω and 10⁶ Ω (b) 1 Ω, 10³ Ω and 10⁶ Ω are connected in parallel.","In both cases it is slightly less than 1 Ω (less than the smallest resistance); practically about 1 Ω."),t("Q-box 5 Q2",3,"An electric lamp (100 Ω), a toaster (50 Ω) and a water filter (500 Ω) are connected in parallel to a 220 V source. What is the resistance of an electric iron that takes as much current as all three together, and what current flows through it?",`**Equivalent resistance of the three appliances in parallel:**
$\\frac1R = \\frac1{100} + \\frac1{50} + \\frac1{500} = \\frac{5 + 10 + 1}{500} = \\frac{16}{500}$ **(1)**
**Resistance of the iron:**
$R = 31.25\\ \\Omega$ **(1)**
**Current through the iron:**
$I = \\frac VR = \\frac{220}{31.25} = 7.04 \\text{ A}$ **(1)**`,{value:7.04,tip:"Marking (3): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),t("Q-box 5 Q3",2,"What are the advantages of connecting electrical devices in parallel with the battery instead of in series?",`• **Full voltage:** Each device gets the full supply voltage.
• **Independent switching:** each can be switched on or off independently.
• **No chain failure:** failure of one does not affect the others.
• **Lower resistance:** the total resistance is lower, so each device draws the current it needs.`),t("Q-box 5 Q4",2,"How can three resistors of 2 Ω, 3 Ω and 6 Ω be connected to give a total resistance of (a) 4 Ω (b) 1 Ω?",`**(a)** 3 Ω and 6 Ω in parallel (= 2 Ω), in series with 2 Ω:
$R = 2 + 2 = 4\\ \\Omega$ **(1)**
**(b)** All three in parallel:
$\\frac1R = \\frac12 + \\frac13 + \\frac16 = 1$
$R = 1\\ \\Omega$ **(1)**`,{tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),t("Q-box 5 Q5",2,"What are (a) the highest and (b) the lowest total resistances that can be obtained with four coils of 4 Ω, 8 Ω, 12 Ω and 24 Ω?",`**(a) Highest:** All in series: 48 Ω. **(1)**
**(b) Lowest:** All in parallel:
$\\frac1R = \\frac14 + \\frac18 + \\frac1{12} + \\frac1{24} = \\frac{6 + 3 + 2 + 1}{24} = \\frac12$
$R = 2\\ \\Omega$ **(1)**`,{tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),t("Q-box 6 Q1",1,"Why does the cord of an electric heater not glow while the heating element does?",`• **Cord:** The cord is made of copper (very low resistance), so very little heat is produced in it.
• **Element:** The element is a high-resistance alloy (nichrome), which produces a lot of heat (H = I²Rt) and glows.`),t("Q-box 6 Q2",2,"Compute the heat generated while transferring 96000 coulomb of charge in one hour through a potential difference of 50 V.",`**Given:**
• $Q = 96000$ C
• $V = 50$ V
**Formula:**
$H = VQ$
**Substitution:**
$H = 50\\times96000$
**Answer:** $H = 4.8\\times10^6$ J.`,{value:48e5,tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),t("Q-box 6 Q3",2,"An electric iron of resistance 20 Ω takes a current of 5 A. Calculate the heat developed in 30 s.",`**Given:**
• $R = 20\\ \\Omega$
• $I = 5$ A
• $t = 30$ s **(½)**
**Formula:**
$H = I^2Rt$
**Substitution:**
$H = 5^2\\times20\\times30$ **(1)**
**Answer:** $H = 15000$ J ($= 1.5\\times10^4$ J). **(½)**`,{value:15e3,tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),t("Q-box 7 Q1",1,"What determines the rate at which energy is delivered by a current?","**Electric power** is the rate at which electrical energy is delivered: $P = VI$ (measured in watts)."),t("Q-box 7 Q2",2,"An electric motor takes 5 A from a 220 V line. Determine the power of the motor and the energy consumed in 2 h.",`**Power of the motor:**
$P = VI = 220 \\times 5 = 1100 \\text{ W}$ **(1)**
**Energy consumed in 2 h:**
$E = Pt = 1.1 \\text{ kW} \\times 2 \\text{ h} = 2.2 \\text{ kWh}$
$E = 2.2 \\times 3.6 \\times 10^6 = 7.92 \\times 10^6 \\text{ J}$ **(1)**`,{tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q1",1,"A wire of resistance R is cut into five equal parts, which are then connected in parallel. If the equivalent resistance is R′, then R/R′ is (a) 1/25 (b) 1/5 (c) 5 (d) 25.",`Each part has resistance $\\frac R5$.
Five such parts in parallel:
$R' = \\frac R{25}$
Therefore, $\\frac R{R'} = 25$, and the answer is **(d)**.`,{value:25}),r("Q2",1,"Which of the following terms does not represent electrical power in a circuit? (a) I²R (b) IR² (c) VI (d) V²/R",`Power can be written:
$P = VI = I^2R = \\frac{V^2}R$
$IR^2$ is not one of them. (Check units: $IR^2$ = A·Ω², which isn’t watts.)
Therefore, the answer is **(b) $IR^2$**.`),r("Q3",1,"An electric bulb is rated 220 V and 100 W. When it is operated on 110 V, the power consumed will be (a) 100 W (b) 75 W (c) 50 W (d) 25 W.",`**Step 1:** the resistance is fixed:
$R = \\frac{V^2}P = \\frac{220^2}{100} = 484\\ \\Omega$
**Step 2:** at 110 V:
$P = \\frac{110^2}{484} = \\frac{12100}{484} = 25 \\text{ W}$
(Half the voltage → a quarter of the power.)
Therefore, the answer is **(d) 25 W**.`,{value:25}),r("Q4",1,"Two wires of the same material, equal lengths and equal diameters are first connected in series and then in parallel across the same potential difference. The ratio of heat produced in series and parallel combinations would be (a) 1 : 2 (b) 2 : 1 (c) 1 : 4 (d) 4 : 1.",`• Series: $2R$
• Parallel: $R/2$
With the same $V$, $H \\propto \\frac1R$:
$H_s : H_p = \\frac R2 : 2R = 1 : 4$
Therefore, the answer is **(c) 1 : 4**.`),r("Q5",1,"How is a voltmeter connected in the circuit to measure the potential difference between two points?","In parallel across the two points (with its + terminal towards the + of the cell)."),r("Q6",3,"A copper wire has diameter 0.5 mm and resistivity 1.6 × 10⁻⁸ Ω m. What length of this wire is needed to make a resistance of 10 Ω? How much does the resistance change if the diameter is doubled?",`**Area of cross-section:**
$A = \\pi r^2 = 3.14\\times(0.25\\times10^{-3})^2 \\approx 1.96\\times10^{-7} \\text{ m}^2$ **(1)**
**Length of the wire:**
**Formula:**
$L = \\frac{RA}\\rho$
**Substitution:**
$L = \\frac{10\\times1.96\\times10^{-7}}{1.6\\times10^{-8}}$
**Answer:** $L \\approx 122.7$ m **(1)**
**Diameter doubled:**
Doubling the diameter makes the area 4 times, so the resistance becomes one-fourth: 2.5 Ω. **(1)**`,{value:122.7,tip:"Marking (3): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q7",3,"The values of current I through a resistor for potential differences V are: I = 0.5, 1.0, 2.0, 3.0, 4.0 A; V = 1.6, 3.4, 6.7, 10.2, 13.2 V. Plot a V–I graph and calculate the resistance.",`**Graph:** plot V (y-axis) against I (x-axis): the points lie close to a straight line through the origin. **(1½)**
**Resistance = slope:**
$R \\approx \\frac{13.2 - 1.6}{4.0 - 0.5} = \\frac{11.6}{3.5} \\approx 3.3\\ \\Omega$
**Answer:** about 3.3–3.4 Ω. **(1½)**`,{tip:"Marking (3): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q8",2,"When a 12 V battery is connected across an unknown resistor, there is a current of 2.5 mA. Find the resistance.",`**Given:**
• $V = 12$ V
• $I = 2.5$ mA $= 2.5\\times10^{-3}$ A **(½)**
**Formula:**
$R = \\frac VI$
**Substitution:**
$R = \\frac{12}{2.5\\times10^{-3}}$ **(1)**
**Answer:** $R = 4800\\ \\Omega = 4.8\\text{ k}\\Omega$. **(½)**`,{value:4800,tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q9",2,"A 9 V battery is connected in series with resistors of 0.2 Ω, 0.3 Ω, 0.4 Ω, 0.5 Ω and 12 Ω. How much current flows through the 12 Ω resistor?",`**Total resistance:**
$R = 13.4\\ \\Omega$
The same current flows through all the resistors:
$I = \\frac VR = \\frac9{13.4}$
**Answer:** $I \\approx 0.67$ A.`,{value:.67,tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q10",2,"How many 176 Ω resistors (in parallel) are required to carry 5 A on a 220 V line?",`**Required resistance:**
$R = \\frac{220}5 = 44\\ \\Omega$
**Number of resistors:** n identical resistors in parallel give
$\\frac{176}n = 44$
$n = 4$`,{value:4,tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q11",2,"Show how you would connect three resistors, each of 6 Ω, so that the combination has a resistance of (i) 9 Ω (ii) 4 Ω.",`**(i)** Two in parallel (3 Ω) in series with the third:
$R = 3 + 6 = 9\\ \\Omega$ **(1)**
**(ii)** Two in series (12 Ω) in parallel with the third:
$R = \\frac{12\\times6}{18} = 4\\ \\Omega$ **(1)**`,{tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q12",2,"Several bulbs for a 220 V supply are rated 10 W. How many can be connected in parallel across the 220 V line if the maximum allowable current is 5 A?",`**Maximum power:**
$P = VI = 220 \\times 5 = 1100 \\text{ W}$
**Number of bulbs:**
$n = \\frac{1100}{10}$
**Answer:** 110 bulbs.`,{value:110,tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q13",3,"A hot plate of an electric oven connected to a 220 V line has two coils A and B, each of 24 Ω, which may be used separately, in series or in parallel. What are the currents in the three cases?",`**Formula:**
$I = \\frac VR$
**Separately:**
$I = \\frac{220}{24} \\approx 9.17 \\text{ A}$ **(1)**
**In series** (48 Ω):
$I = \\frac{220}{48} \\approx 4.58 \\text{ A}$ **(1)**
**In parallel** (12 Ω):
$I = \\frac{220}{12} \\approx 18.33 \\text{ A}$ **(1)**`,{tip:"Marking (3): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q14",3,"Compare the power used in the 2 Ω resistor in each circuit: (i) a 6 V battery in series with 1 Ω and 2 Ω resistors (ii) a 4 V battery in parallel with 12 Ω and 2 Ω resistors.",`**(i) Series circuit:**
$I = \\frac{6}{3} = 2 \\text{ A}$
$P = I^2R = 4 \\times 2 = 8 \\text{ W}$ **(1½)**
**(ii) Parallel circuit:**
The 2 Ω resistor has the full 4 V across it:
$P = \\frac{V^2}R = \\frac{16}2 = 8 \\text{ W}$ **(1)**
Therefore, the power is the same (8 W) in both. **(½)**`,{value:8,tip:"Marking (3): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q15",2,"Two lamps, rated 100 W and 60 W at 220 V, are connected in parallel to the mains. What current is drawn from the line if the supply voltage is 220 V?",`In parallel each lamp gets the full 220 V and draws its rated power.
**Step 1:** total power:
$P = 100 + 60 = 160 \\text{ W}$
**Step 2:** current drawn:
$I = \\frac PV = \\frac{160}{220} \\approx 0.73 \\text{ A}$`,{value:.727,tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q16",2,"Which uses more energy, a 250 W TV set in 1 hour or a 1200 W toaster in 10 minutes?",`**TV:**
$E = 250 \\times 1 = 250 \\text{ Wh}$
**Toaster:**
$E = 1200 \\times \\frac{1}{6} = 200 \\text{ Wh}$
Therefore, the TV uses more energy.`,{tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q17",2,"An electric heater of resistance 44 Ω draws 5 A from the mains for 2 hours. Calculate the rate at which heat is developed in the heater.",`**Given:**
• R = 44 Ω
• I = 5 A
The rate of heat production is the power. **(1)**
**Formula:**
$P = I^2R$
**Substitution:**
$P = 5^2\\times44 = 25\\times44$
**Answer:** P = 1100 W, i.e. 1100 J of heat every second (the 2 hours is not needed for a rate). **(1)**`,{value:1100,tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),r("Q18",5,"Explain: (a) Why is tungsten used almost exclusively for the filament of electric lamps? (b) Why are the conductors of heating devices like toasters and irons made of an alloy rather than a pure metal? (c) Why is the series arrangement not used for domestic circuits? (d) How does the resistance of a wire vary with its area of cross-section? (e) Why are copper and aluminium wires usually used for electricity transmission?",`**(a) Tungsten filament:** Tungsten is a strong metal with a very high melting point (3380 °C), so the filament can become white-hot and give out light without melting. **(1)**
**(b) Alloys in heating devices:** Alloys have high resistivity and do not oxidise readily at high temperature. **(1)**
**(c) No series in homes:** In series, all devices get a share of the voltage and the same current, and if one fails all stop; devices cannot be switched independently. **(1)**
**(d) Area of cross-section:** Resistance is inversely proportional to the area of cross-section (R ∝ 1/A). **(1)**
**(e) Copper and aluminium:** They have very low resistivity (good conductors), so less energy is lost as heat; they are also relatively cheap (aluminium is light). **(1)**`,{tip:"Marking (5): one mark for each part. Each reason must name the property (high melting point, high resistivity, no oxidation, R ∝ 1/A, low resistivity)."}),s("Activity (Ohm's law)",3,"Describe an experiment to verify Ohm's law.",`• **Circuit:** Connect a nichrome wire XY, an ammeter, a plug key and a cell in series; connect a voltmeter across XY. **(1)**
• **Readings:** Note the ammeter (I) and voltmeter (V) readings with 1, 2, 3, 4 cells in turn. **(1)**
• **Result:** V/I is nearly the same each time, and the V–I graph is a straight line through the origin, verifying V ∝ I. **(1)**`),a("A cell, a resistor, a key and an ammeter are in series and the current is I. If the current is now measured using an ammeter with higher resistance (other than ideal), the reading is",["more than I","less than I","equal to I","zero"],"less than I",`The ammeter is in series. A higher-resistance ammeter raises the **total** resistance, so by $I = \\frac VR$ the current becomes **less than I**.
Therefore, the answer is **(b) less than I**.`,"Exemplar-style"),a("In an electrical circuit, three incandescent bulbs A, B and C of rating 40 W, 60 W and 100 W are connected in parallel to a source. Which will glow brightest?",["A","B","C","all equally"],"C",`In parallel, each gets full voltage; the highest-wattage bulb consumes the most power.
Therefore, the answer is **(c) C**.`,"Exemplar-style"),a("The resistivity does not change if",["the material is changed","the temperature is changed","the shape of the resistor is changed","both material and temperature change"],"the shape of the resistor is changed",`Resistivity depends only on the **material** (and temperature).
Changing the **shape** (length or thickness) changes the resistance, but not the resistivity.
Therefore, the answer is **(c) the shape of the resistor is changed**.`,"Exemplar-style"),a("Electrical resistivity of a given metallic wire depends upon",["the length of the wire","the thickness of the wire","the shape of the wire","the nature of the material"],"the nature of the material",`Resistivity is a property of the **material** itself (and its temperature). Length, thickness and shape affect **resistance**, not resistivity.
Therefore, the answer is **(d) the nature of the material**.`,"Exemplar-style"),a("A current of 1 A is drawn by a filament of an electric bulb. The number of electrons passing through a cross-section of the filament in 16 s is roughly",["10²⁰","10¹⁶","10¹⁸","10²³"],"10²⁰",`**Step 1:** charge that flows:
$Q = It = 1\\times16 = 16 \\text{ C}$
**Step 2:** number of electrons:
$n = \\frac Qe = \\frac{16}{1.6\\times10^{-19}} = 10^{20}$
Therefore, the answer is **(a) 10²⁰**.`,"Exemplar-style"),o(3,"Why is an ammeter connected in series and a voltmeter in parallel? Why does an ammeter have low resistance and a voltmeter high resistance?",`• **Ammeter in series:** An ammeter measures the current flowing through the circuit, so the whole current must pass through it: it is connected in **series**. **(1)**
• **Voltmeter in parallel:** A voltmeter measures the potential difference between two points, so it is connected in **parallel** across those points. **(1)**
• **Low-resistance ammeter:** The ammeter has a **low** resistance so that adding it does not reduce the current it measures.
• **High-resistance voltmeter:** The voltmeter has a **high** resistance so that it draws negligible current and does not disturb the circuit. **(1)**`),a("The SI unit of resistivity is",["Ω","Ω m","Ω/m","Ω m²"],"Ω m",`$R = \\rho\\frac LA \\Rightarrow \\rho = \\frac{RA}L$
Units:
$\\frac{\\Omega\\times\\text{m}^2}{\\text{m}} = \\Omega\\,\\text{m}$
Therefore, the answer is **(b) Ω m**.`),a("When the length of a wire is doubled and its area halved, its resistance becomes",["same","double","four times","half"],"four times",`$R = \\rho\\frac LA$
Doubling $L$ doubles $R$; halving $A$ doubles it again.
$2\\times2 = 4$
Therefore, the answer is **(c) four times**.`),a("1 kWh equals",["3.6 × 10³ J","3.6 × 10⁶ J","36 × 10⁶ J","3.6 × 10⁵ J"],"3.6 × 10⁶ J",`1 kWh = 1000 W for 3600 s.
$1000\\times3600 = 3.6\\times10^6 \\text{ J}$
Therefore, the answer is **(b) 3.6 × 10⁶ J**.`),a("The equivalent resistance of two 10 Ω resistors in parallel is",["20 Ω","10 Ω","5 Ω","2.5 Ω"],"5 Ω",`Two equal resistors in parallel:
$\\frac1R = \\frac1{10} + \\frac1{10} = \\frac2{10}$
$R = 5\\ \\Omega$ (half of one)
Therefore, the answer is **(c) 5 Ω**.`),a("A fuse wire should have",["high resistance and high melting point","low resistance and low melting point","appropriate resistance and low melting point","low resistance and high melting point"],"appropriate resistance and low melting point",`A fuse must **melt quickly** when the current gets too large, breaking the circuit. So it needs a **low melting point** and a suitable resistance to heat up at the right current.
Therefore, the answer is **(c) appropriate resistance and low melting point**.`),n("In domestic wiring, appliances are connected in parallel.","In parallel each appliance gets the full voltage and can be operated independently.",0,`• **Assertion:** true. That is why homes are wired in parallel.
• **Reason:** true. In parallel, every appliance gets the **full mains voltage** and has its own switch, so one can be used or fail without affecting the others.
• R explains A.
Therefore, the answer is **(a) Both A and R are true and R is the correct explanation of A**.`),n("The resistance of a conductor increases with increase in its length.","Resistance is inversely proportional to length.",2,`• **Assertion:** true. A longer wire has more resistance.
• **Reason:** false. Resistance is **directly** proportional to length ($R = \\rho\\frac LA$), not inversely.
Therefore, the answer is **(c) A is true but R is false**.`),n("Alloys are used in heating elements.","Alloys have low resistivity and oxidise readily.",2,`• **Assertion:** true.
• **Reason:** false. Alloys have HIGH resistivity and do NOT oxidise readily.
Therefore, the answer is **(c) A is true but R is false**.`),e(2,"Calculate the resistance of a 50 cm long wire with a cross-sectional area of 0.01 mm² and resistivity 5 × 10⁻⁸ Ω m.",`**Given:**
• $L = 50$ cm $= 0.5$ m
• $A = 0.01\\text{ mm}^2 = 0.01\\times10^{-6}\\text{ m}^2 = 10^{-8}\\text{ m}^2$
• $\\rho = 5\\times10^{-8}\\ \\Omega\\text{ m}$ **(½)**
**Formula:**
$R = \\rho\\frac LA$
**Substitution:**
$R = \\frac{5\\times10^{-8}\\times0.5}{10^{-8}}$ **(1)**
**Answer:** $R = 2.5\\ \\Omega$. **(½)**`,{value:2.5,tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),e(2,"An electric bulb is rated 60 W, 220 V. Find its resistance and the current it draws.",`**Resistance:**
$R = \\frac{V^2}P = \\frac{220^2}{60} = \\frac{48400}{60} \\approx 806.7\\ \\Omega$
**Current:**
$I = \\frac PV = \\frac{60}{220} \\approx 0.27 \\text{ A}$`,{tip:"Marking (2): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),e(3,"Two resistors of 4 Ω and 12 Ω are connected (a) in series (b) in parallel with a 6 V battery. Find the current drawn from the battery in each case.",`**(a) In series:**
$R = 16\\ \\Omega$
$I = \\frac6{16} = 0.375 \\text{ A}$ **(1½)**
**(b) In parallel:**
$R = \\frac{4\\times12}{16} = 3\\ \\Omega$
$I = \\frac{6}{3} = 2 \\text{ A}$ **(1½)**`,{tip:"Marking (3): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),e(3,"Derive the expression for the heat produced when a current I flows through a resistor R for time t.",`**Step 1:** Charge moved Q = It; work done to move it through potential difference V is:
$W = VQ = VIt$ **(1)**
**Step 2:** In a resistive circuit this work appears as heat:
$H = VIt$ **(1)**
**Step 3:** Using V = IR:
$H = I^2Rt$
This is Joule's law of heating. **(1)**`),e(5,"In a household, 4 bulbs of 40 W each are used for 5 hours daily, 2 fans of 80 W each for 10 hours daily, and an electric heater of 1000 W for 1 hour daily. Calculate the electrical energy consumed in 30 days and the cost at ₹5 per unit.",`**Bulbs:**
$4 \\times 40 \\times 5 = 800 \\text{ Wh/day}$ **(1)**
**Fans:**
$2 \\times 80 \\times 10 = 1600 \\text{ Wh/day}$ **(1)**
**Heater:**
$1000 \\times 1 = 1000 \\text{ Wh/day}$
**Total per day:**
$3400 \\text{ Wh} = 3.4 \\text{ kWh}$ **(1)**
**Energy in 30 days:**
$3.4 \\times 30 = 102 \\text{ kWh (units)}$ **(1)**
**Cost:**
Cost = 102 × 5 = ₹510. **(1)**`,{value:510,tip:"Marking (5): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),e(5,"(a) Derive the expression for the equivalent resistance of three resistors in parallel. (b) In the circuit, a 2 Ω resistor is in series with a parallel combination of 3 Ω and 6 Ω, connected to a 12 V battery. Find the total current, and the current through the 6 Ω resistor.",`**(a) Derivation**
Same V across each resistor, and:
$I = I_1 + I_2 + I_3$
$\\frac V{R_p} = \\frac V{R_1} + \\frac V{R_2} + \\frac V{R_3}$
$\\frac1{R_p} = \\frac1{R_1} + \\frac1{R_2} + \\frac1{R_3}$ **(2)**
**(b) Total current**
**Equivalent resistance:**
$R_p = 3 \\parallel 6 = 2\\ \\Omega$
$R = 2 + 2 = 4\\ \\Omega$
**Current:**
$I = \\frac{12}4 = 3 \\text{ A}$ **(1½)**
**Current through the 6 Ω resistor**
**P.d. across the parallel part:**
$V_p = 3 \\times 2 = 6 \\text{ V}$
**Current in 6 Ω:**
$I_6 = \\frac{6}{6} = 1 \\text{ A}$ **(1½)**`,{tip:"Marking (5): Given → Formula → Substitution → Answer with SI unit. Each step carries marks, so write all four even when the arithmetic is easy; a missing or wrong unit costs ½."}),i(`Rahul's house has a 220 V supply. He uses an electric iron rated 1100 W and a fan rated 55 W, both in parallel.
(i) What current does the iron draw? (1)
(ii) What is the resistance of the fan? (1)
(iii) If both are used together for 2 hours a day for 30 days, how many units are consumed? Which fuse (5 A or 10 A) should he use for this circuit? (2)`,`**(i)**
$I_{\\text{iron}} = \\frac PV = \\frac{1100}{220} = 5 \\text{ A}$ **(1)**
**(ii)**
$R_{\\text{fan}} = \\frac{V^2}P = \\frac{220^2}{55} = \\frac{48400}{55} = 880\\ \\Omega$ **(1)**
**(iii)**
**Total power:**
$P = 1100 + 55 = 1155 \\text{ W} = 1.155 \\text{ kW}$
**Energy in 30 days:**
$E = 1.155\\times2\\times30 = 69.3 \\text{ kWh (units)}$ **(1)**
**Total current:**
$I = \\frac{1155}{220} = 5.25 \\text{ A}$
So he must use a **10 A fuse** (a 5 A fuse would blow). **(1)**`),e(5,"(a) On what factors does the resistance of a conductor depend? Write the formula linking them. (b) A wire of resistance 10 Ω is stretched to twice its length. Find its new resistance. (c) A wire 2 m long with cross-section area $1.0 \\times 10^{-7}$ m² has resistance 20 Ω. Find its resistivity.",`**(a) Factors:** resistance is
• directly proportional to **length** (R ∝ L)
• inversely proportional to the **area of cross-section** (R ∝ 1/A)
• and depends on the **material** and its **temperature**. **(1)**
**Formula:**
$R = \\rho \\frac{L}{A}$
where ρ is the resistivity of the material (unit Ω m). **(1)**
**(b) Given:**
• R = 10 Ω
• length doubled
Volume stays constant, so when L becomes 2L the area becomes A/2. **(½)**
**Formula and substitution:**
$R' = \\rho \\frac{2L}{A/2} = 4\\rho \\frac{L}{A} = 4R = 4 \\times 10$
**Answer:** R′ = **40 Ω**. **(1)**
**(c) Given:**
• L = 2 m
• A = $1.0 \\times 10^{-7}$ m²
• R = 20 Ω
**Formula:**
$\\rho = \\frac{RA}{L}$
**Substitution:**
$\\rho = \\frac{20 \\times 1.0 \\times 10^{-7}}{2}$
**Answer:** ρ = **$1.0 \\times 10^{-6}$ Ω m**. **(1½)**`,{tip:"Marking (5): in numericals, Given (½) → Formula (½) → Substitution (½) → Answer with unit (½). A missing or wrong unit costs ½ even if the number is right."}),i(`A family uses an electric heater rated 1500 W, 220 V for 2 hours every day. The electricity board charges ₹6 per kWh.
(i) How much energy does the heater use in 30 days? (1)
(ii) What is the cost of this energy? (1)
(iii) Find the current the heater draws, and choose a suitable fuse from 5 A and 10 A. (2)`,`**(i)**
**Given:**
• P = 1.5 kW
• t = 2 h × 30 = 60 h
**Formula and substitution:**
$E = Pt = 1.5 \\times 60$
**Answer:** E = **90 kWh**. **(1)**
**(ii)**
Cost = 90 × ₹6 = **₹540**. **(1)**
**(iii)**
$I = \\frac PV = \\frac{1500}{220} \\approx 6.8 \\text{ A}$ **(1)**
**Fuse:** use the 10 A fuse: a 5 A fuse would blow in normal use, and the fuse rating must be just above the working current. **(1)**`),i(`Two identical bulbs, each rated 100 W, 220 V, are first connected in series and then in parallel across a 220 V supply.
(i) Find the resistance of each bulb. (1)
(ii) Why are household appliances connected in parallel? (1)
(iii) Find the total power drawn in series and in parallel. (2)`,`**(i)**
$R = \\frac{V^2}P = \\frac{220^2}{100} = 484\\ \\Omega$ **(1)**
**(ii)**
In parallel each appliance gets the full 220 V, draws the current it needs, and can be switched on or off independently. **(1)**
**(iii)**
**Series:**
$R = 968\\ \\Omega$
$P = \\frac{V^2}R = \\frac{48400}{968} = 50 \\text{ W}$
That is 25 W each, dim. **(1)**
**Parallel:** each gets 220 V, so total = 200 W (full brightness). **(1)**`),e(3,"Three resistors $R_1$, $R_2$ and $R_3$ are connected in series to a battery of potential difference $V$. Draw the circuit and derive the expression for their equivalent resistance.",`**Idea:** in series there is only one path, so the **same current** $I$ flows through every resistor, and the battery voltage is shared between them.
**Step 1:** the voltage across each resistor (Ohm's law):
$V_1 = IR_1, \\quad V_2 = IR_2, \\quad V_3 = IR_3$
**Step 2:** the total potential difference is the sum of these:
$V = V_1 + V_2 + V_3$
**Step 3:** if $R_s$ is the equivalent resistance, then:
$V = IR_s$
So:
$IR_s = IR_1 + IR_2 + IR_3$
**Step 4:** dividing by $I$:
$R_s = R_1 + R_2 + R_3$
Therefore, the equivalent resistance in series is the sum of the individual resistances, and it is larger than the largest of them.`,{tip:"Marking (3): circuit diagram 1; V = V₁ + V₂ + V₃ with the same I 1; final result ½ and the substitution step ½."}),e(2,"Define electric current and potential difference, and state the SI unit of each. How are an ammeter and a voltmeter connected in a circuit?",`**Electric current** is the rate of flow of charge through a cross-section of a conductor:
$I = \\frac Qt$
Unit: ampere (1 A = 1 C/s).
**Potential difference** between two points is the work done to move a unit charge from one to the other:
$V = \\frac WQ$
Unit: volt (1 V = 1 J/C). **(1)**
**Connections:**
• An ammeter is connected in series with the component.
• A voltmeter is connected in parallel across the two points. **(1)**`),e(3,"On what factors does the resistance of a wire depend? Define resistivity and give its SI unit. What happens to the resistance of a wire when it is (a) stretched to twice its length (b) cut into two equal halves?",`**Factors:** resistance depends on the length (R ∝ L), the area of cross-section (R ∝ 1/A), the material and the temperature; together:
$R = \\frac{\\rho L}A$ **(1)**
**Resistivity:** ρ is the resistance of a wire of the material having unit length and unit area of cross-section; it depends only on the material (and temperature).
**SI unit:** ohm metre (Ω m). **(1)**
**(a) Stretched:** stretching to 2L keeps the volume the same, so the area becomes A/2:
$R' = \\frac{\\rho(2L)}{A/2} = 4R$
**(b) Cut into halves:** each half has length L/2 and the same area, so the resistance of each half is R/2. **(1)**`),e(3,"Derive the expressions for the equivalent resistance of three resistors R₁, R₂ and R₃ when they are connected to a battery of potential difference V (a) in series (b) in parallel.",`**(a) Resistors in series**
**Given:** $R_1$, $R_2$ and $R_3$ are joined end to end (in series) across a battery of potential difference V, and a current I flows.
**To derive:** the equivalent resistance $R_s$.
**Derivation:**
In series, the same current I flows through each resistor, and the total potential difference is the sum of the potential differences across them:
$V = V_1 + V_2 + V_3$
By Ohm's law, $V_1 = IR_1$, $V_2 = IR_2$ and $V_3 = IR_3$:
$V = IR_1 + IR_2 + IR_3$
If the three resistors are replaced by one resistor $R_s$ carrying the same current, then $V = IR_s$:
$IR_s = I(R_1 + R_2 + R_3)$
$R_s = R_1 + R_2 + R_3$ **(1½)**
**(b) Resistors in parallel**
**Given:** $R_1$, $R_2$ and $R_3$ are joined between the same two points (in parallel) across the battery, and the total current is I.
**To derive:** the equivalent resistance $R_p$.
**Derivation:**
In parallel, the potential difference V across each resistor is the same, and the total current is the sum of the currents through them:
$I = I_1 + I_2 + I_3$
By Ohm's law, $I_1 = \\frac V{R_1}$, $I_2 = \\frac V{R_2}$ and $I_3 = \\frac V{R_3}$:
$I = \\frac V{R_1} + \\frac V{R_2} + \\frac V{R_3}$
If the three resistors are replaced by one resistor $R_p$, then $I = \\frac V{R_p}$:
$\\frac V{R_p} = V\\left(\\frac1{R_1} + \\frac1{R_2} + \\frac1{R_3}\\right)$
$\\frac1{R_p} = \\frac1{R_1} + \\frac1{R_2} + \\frac1{R_3}$ **(1½)**`,{tip:"Marking (3): in each case, the condition (same I in series, same V in parallel) ½, the sum of voltages or currents ½, and the final result ½. Draw both circuits."}),e(3,"A 4 Ω resistor is connected in series with a parallel combination of 10 Ω and 15 Ω resistors across a 20 V battery. Find (a) the total current drawn from the battery (b) the potential difference across the 4 Ω resistor and across the parallel combination (c) the current through the 10 Ω and the 15 Ω resistors.",`**Given:**
• R₁ = 4 Ω, in series with the parallel combination
• R₂ = 10 Ω and R₃ = 15 Ω, in parallel (R₂ ‖ R₃)
• V = 20 V
**(a) Total current**
**Formula:**
$\\frac1{R_p} = \\frac1{R_2} + \\frac1{R_3}$
$R = R_1 + R_p$
$I = \\frac VR$
**Substitution:**
$\\frac1{R_p} = \\frac1{10} + \\frac1{15} = \\frac{3 + 2}{30} = \\frac{1}{6}$
$R_p = 6\\ \\Omega$
$R = 4 + 6 = 10\\ \\Omega$
$I = \\frac{20}{10}$
**Answer:** I = **2 A** **(1)**
**(b) Potential differences**
**Formula:**
$V = IR$
**Substitution:**
$V_1 = 2 \\times 4$
$V_p = 2 \\times 6$
**Answer:** **8 V** across 4 Ω and **12 V** across the parallel part (check: 8 + 12 = 20 V). **(1)**
**(c) Currents in the branches**
**Formula:**
$I = \\frac VR$
**Substitution:**
$I_2 = \\frac{12}{10}$
$I_3 = \\frac{12}{15}$
**Answer:** I₂ = **1.2 A**, I₃ = **0.8 A** (check: 1.2 + 0.8 = 2 A). **(1)**`),e(3,"State Joule's law of heating and derive H = I²Rt. Give two uses of the heating effect of current. Why is tungsten used for lamp filaments, and an alloy such as nichrome for heating elements?",`**Joule's law of heating:** the heat produced in a resistor is
• directly proportional to the square of the current ($H \\propto I^2$)
• directly proportional to the resistance ($H \\propto R$)
• directly proportional to the time for which the current flows ($H \\propto t$)
**Derivation of H = I²Rt:**
**Given:** a current I flows through a resistor R for time t, with a potential difference V across it.
Charge that flows in time t:
$Q = It$
Work done in moving charge Q through the potential difference V:
$W = VQ = VIt$
This work appears entirely as heat, so $H = VIt$.
By Ohm's law, $V = IR$:
$H = (IR)It$
$H = I^2Rt$ **(1)**
**Uses:**
• electric iron, toaster, room heater and geyser
• the filament bulb (light)
• the fuse, which melts and breaks the circuit when the current is too large **(1)**
**Materials:**
• **Tungsten** has a very high melting point (about 3380 °C), so it glows white-hot without melting.
• **Alloys such as nichrome** have high resistivity and do not oxidise (burn) readily at high temperatures. **(1)**`),e(3,"Show that electric power P = VI = I²R = V²/R. What is 1 kWh in joules? Find the cost of running a 2 kW heater for 3 hours a day for 30 days at ₹6 per kWh.",`**Expressions for power:**
**Given:** a potential difference V drives a current I through a resistance R.
Power is the rate of doing work:
$P = \\frac Wt$
The work done in moving charge Q through V is $W = VQ$, and $Q = It$:
$P = \\frac{VQ}t = \\frac{VIt}t = VI$ … (i)
Using Ohm's law, $V = IR$, in (i):
$P = (IR)I = I^2R$
Using $I = \\frac VR$ in (i):
$P = V \\cdot \\frac VR = \\frac{V^2}R$
Therefore, $P = VI = I^2R = \\frac{V^2}R$. **(1)**
**1 kWh in joules:** 1 kWh is the energy used by a 1000 W appliance in 1 hour:
$1 \\text{ kWh} = 1000 \\text{ W} \\times 3600 \\text{ s} = 3.6 \\times 10^6 \\text{ J}$ **(1)**
**Cost of running the heater:**
**Given:**
• P = 2 kW
• t = 3 h × 30 = 90 h
• rate ₹6 per kWh
**Formula:**
$E = Pt$
Cost = E × rate
**Substitution:**
$E = 2 \\times 90 = 180 \\text{ kWh}$
Cost = 180 × 6
**Answer:** cost = **₹1080** **(1)**`),a("In a resistive circuit, if the current is increased to two times while resistance remains unchanged, the percentage change in the heat dissipated is",["100%","200%","300%","400%"],"300%",`Heat $H = I^2Rt$. When current becomes $2I$:
$H' = (2I)^2Rt = 4I^2Rt = 4H$
Percentage change:
$\\frac{4H - H}{H}\\times100\\% = 300\\%$
Therefore, the answer is **(c) 300%**.`,"CBSE 2023"),a("In an electric circuit carrying current $I$, a $2\\ \\Omega$ resistor is replaced by an $8\\ \\Omega$ resistor across the same ideal battery of voltage $V$. Then",["current becomes $I/4$ and PD becomes $V/4$","current becomes $I/4$ and PD remains $V$","current becomes $4I$ and PD remains $V$","current becomes $4I$ and PD becomes $V/4$"],"current becomes $I/4$ and PD remains $V$",`• With an ideal battery, the potential difference across the single resistor stays $V$.
• Resistance increases 4 times ($2\\ \\Omega \\to 8\\ \\Omega$), so by Ohm’s law $I = \\frac VR$, current becomes one-fourth ($I/4$).
Therefore, the answer is **(b) current becomes $I/4$ and PD remains $V$**.`,"CBSE 2026"),a("A wire of length $l$ and resistance $R$ is gradually stretched so that its length increases to $3l$. Its new resistance will be",["$3R$","$6R$","$9R$","$27R$"],"$9R$",`Since volume $V = A\\cdot l$ stays constant, tripling length to $3l$ reduces cross-sectional area to $A/3$. Thus:
$R' = \\rho\\frac{3l}{A/3} = 9\\rho\\frac{l}{A} = 9R$
Therefore, the answer is **(c) $9R$**.`,"CBSE 2025"),a("An electric bulb is connected to a $220$ V supply and draws a current of $500$ mA. The power of the bulb is",["11 W","110 W","220 W","1100 W"],"110 W",`Convert current to amperes: $I = 500$ mA $= 0.5$ A.
$P = VI = 220\\times0.5 = 110 \\text{ W}$
Therefore, the answer is **(b) 110 W**.`,"CBSE 2025"),a("Four identical resistors of $12\\ \\Omega$ each are connected in series to form a square $ABCD$. The equivalent resistance between two adjacent vertices $A$ and $B$ is",["48 Ω","36 Ω","9 Ω","6 Ω"],"9 Ω",`Between $A$ and $B$, one $12\\ \\Omega$ side is in parallel with the remaining three sides in series ($12 + 12 + 12 = 36\\ \\Omega$).
$R_{AB} = \\frac{12\\times36}{12 + 36} = \\frac{432}{48} = 9\\ \\Omega$
Therefore, the answer is **(c) 9 Ω**.`,"CBSE 2025"),n("Electrons move from lower potential to higher potential in a conductor.","A dry cell maintains an electric potential difference across the ends of a conductor.",1,`• **Assertion:** true. Negatively charged electrons are attracted towards the positive (higher potential) terminal.
• **Reason:** also true, because a cell creates the potential difference via chemical reactions.
• R does not explain why electrons specifically move towards higher potential.
Therefore, the answer is **(b) Both A and R are true but R is not the correct explanation of A**.`,"CBSE 2024"),n("Nichrome is an alloy commonly used in electrical heating devices such as electric irons and toasters.","The resistivity of nichrome is high and its resistance decreases with increase in temperature.",2,`• **Assertion:** true. Nichrome has high resistivity and resists oxidation at high heat.
• **Reason:** false. For metals and alloys like nichrome, resistance **increases** with increase in temperature (it does not decrease).
Therefore, the answer is **(c) A is true but R is false**.`,"CBSE 2025"),n("The bending of a wire into a coil of several turns does not affect its electrical resistance.","The electrical resistance of a wire is directly proportional to its electrical resistivity.",1,`• **Assertion:** true. Bending a wire leaves length $L$, cross-sectional area $A$ and resistivity $\\rho$ unchanged, so resistance $R = \\rho\\frac LA$ is unaffected.
• **Reason:** also true ($R \\propto \\rho$).
• R does not explain why bending leaves $R$ unchanged.
Therefore, the answer is **(b) Both A and R are true but R is not the correct explanation of A**.`,"CBSE 2025"),{...e(2,"Identify the electric circuit symbols: (i) a circle with V and +/− terminals on either side, and (ii) a zig-zag resistor with a sliding arrow across it. State one function of each component.",`(i) **Voltmeter:** measures the potential difference across two points in a circuit (connected in parallel). **(1)**
(ii) **Rheostat / Variable resistor:** changes the resistance in the circuit to control the electric current without changing the voltage source. **(1)**`),src:"CBSE 2026"},{...e(2,"An electric kettle is rated 750 W; 220 V. Can it be used safely in a circuit with a 3 A fuse? Also check if a 2 kW; 200 V heater can run with a 4 A fuse.",`**Kettle:**
$I = \\frac PV = \\frac{750}{220} \\approx 3.41 \\text{ A}$
This exceeds the 3 A fuse rating, so the fuse will melt/blow (unsafe). **(1)**
**Heater:**
$I = \\frac PV = \\frac{2000}{200} = 10 \\text{ A}$
This exceeds 4 A, so the 4 A fuse cannot be used (a minimum 10 A or higher fuse is required). **(1)**`),src:"CBSE 2026 (also 2025, 2023)"},{...e(2,"Calculate the work done to move one electron ($e = 1.6\\times10^{-19}$ C) between two points at a potential difference of 100 V. Also find the time taken for a 750 C charge source to discharge completely at 15 mA.",`**Work done:**
$W = VQ = 100\\times1.6\\times10^{-19} = 1.6\\times10^{-17} \\text{ J}$ **(1)**
**Time:**
$I = 15 \\text{ mA} = 15\\times10^{-3} \\text{ A}$
$t = \\frac QI = \\frac{750}{15\\times10^{-3}} = 50000 \\text{ s} = 5\\times10^4 \\text{ s}$ **(1)**`),src:"CBSE 2026 (also 2024)"},{...e(3,"(a) Comparing $I–V$ graphs A and B (with $I$ on the y-axis and $V$ on the x-axis) for series and parallel combinations of two resistors (where A has a smaller slope than B), identify which graph represents series and which represents parallel. (b) On a $V–I$ graph ($V$ on y-axis) for two identical wires A and B where B is steeper than A, which wire is better for a heater element?",`**(a)** With $I$ on the y-axis and $V$ on the x-axis:
$\\text{slope} = \\frac IV = \\frac1R$
• Series combination has greater total resistance (smaller $\\frac1R$, flatter line).
• So **A is series** and **B is parallel**. **(1½)**
**(b)** With $V$ on the y-axis and $I$ on the x-axis:
$\\text{slope} = \\frac VI = R$
• Wire **B** has the steeper slope, so greater resistance (higher resistivity for identical dimensions) and produces more heat ($H = I^2Rt$).
• This makes **B better for a heater element**. **(1½)**`),src:"CBSE 2026 (also 2025, 2023)"},{...e(3,"Why does an electric bulb become dim when an electric heater connected in parallel in a household circuit is switched on? Show with calculation how three resistors each of $8\\ \\Omega$ can be connected to give a total resistance of $12\\ \\Omega$.",`**Bulb becomes dim:**
• A heater draws a very large current from the mains, producing a noticeable voltage drop ($IR$) across the connecting/mains wires.
• This reduces the potential difference available across the parallel bulb, making it dim momentarily. **(1½)**
**Connecting the three resistors:**
Connect two $8\\ \\Omega$ resistors in **parallel**:
$\\frac1{R_p} = \\frac18 + \\frac18 = \\frac28 \\Rightarrow R_p = 4\\ \\Omega$
Join this combination in **series** with the third $8\\ \\Omega$ resistor:
$R = 4 + 8 = 12\\ \\Omega$ **(1½)**
(Similarly, three $10\\ \\Omega$ resistors give $15\\ \\Omega$ by placing two in parallel = $5\\ \\Omega$ in series with the third $10\\ \\Omega$.)`),src:"CBSE 2026 (also 2025)"},{...e(5,"In a circuit powered by a 12 V battery, resistor $R_1$ is in series with a parallel combination of $4.0\\ \\Omega$ and $R_2$, followed by a $2.0\\ \\Omega$ resistor in series. If the main current is $2.0$ A and the current through the $4.0\\ \\Omega$ resistor is $1.5$ A, calculate: (i) potential difference across $R_2$, (ii) resistance $R_2$, and (iii) resistance $R_1$. Also find the total resistance and current when $5\\ \\Omega$ is in series with $(3\\ \\Omega + 7\\ \\Omega) \\parallel 10\\ \\Omega$ and another $5\\ \\Omega$ across a $5$ V battery.",`**(i) PD across $R_2$**
Voltage across the parallel branch:
$V_p = 1.5\\times4.0 = 6.0 \\text{ V}$
So PD across $R_2$ is **6.0 V**. **(1)**
**(ii) Resistance $R_2$**
Current through $R_2$:
$I_2 = 2.0 - 1.5 = 0.5 \\text{ A}$
$R_2 = \\frac{6.0}{0.5} = 12\\ \\Omega$ **(1½)**
**(iii) Resistance $R_1$**
PD across the $2.0\\ \\Omega$ resistor:
$V = 2.0\\times2.0 = 4.0 \\text{ V}$
Remaining PD across $R_1$:
$V_1 = 12 - 6.0 - 4.0 = 2.0 \\text{ V}$
$R_1 = \\frac{2.0}{2.0} = 1\\ \\Omega$ **(1½)**
**Second circuit**
**Equivalent resistance:**
Upper branch:
$3 + 7 = 10\\ \\Omega$
In parallel with $10\\ \\Omega$, this gives $5\\ \\Omega$.
Total:
$R = 5 + 5 + 5 = 15\\ \\Omega$
**Current:**
$I = \\frac{5}{15} = \\frac13\\text{ A} \\approx 0.33 \\text{ A}$ **(1)**`),src:"CBSE 2026"},{...e(3,"In a circuit with a $15$ V battery, a parallel pair of $10\\ \\Omega$ and $15\\ \\Omega$ resistors is connected in series with a parallel pair of $60\\ \\Omega$ and $40\\ \\Omega$ resistors. Find (a) the total resistance, (b) the total current, and (c) the potential difference across the $(10\\ \\Omega \\parallel 15\\ \\Omega)$ combination.",`**(a) Total resistance**
$R_{p1} = \\frac{10\\times15}{10 + 15} = 6\\ \\Omega$
$R_{p2} = \\frac{60\\times40}{60 + 40} = 24\\ \\Omega$
$R = 6 + 24 = 30\\ \\Omega$ **(1)**
**(b) Total current**
$I = \\frac VR = \\frac{15}{30} = 0.5 \\text{ A}$ **(1)**
**(c) Potential difference across $(10\\ \\Omega \\parallel 15\\ \\Omega)$**
$V = I\\times R_{p1} = 0.5\\times6 = 3 \\text{ V}$ **(1)**`,{value:3}),src:"CBSE 2025"},i(`Nine identical $3\\ \\Omega$ resistors are connected in three groups in series: Group 1 has 2 resistors in parallel (voltmeter $V_1$ across it); Group 2 has 3 resistors in parallel; Group 3 has 4 resistors in parallel (with ammeter $A_2$ measuring current in one of its 4 branches). Ammeter $A_1$ measures current entering Group 1 (reading 1 A) and $A_3$ measures current leaving Group 3.
(i) State the relationship between the readings of $A_1$ and $A_3$ with reason. (1)
(ii) What is the relationship between the readings of $A_2$ and $A_3$? (1)
(iii) Determine the reading of $V_1$, OR calculate the total resistance of the circuit. (2)`,`**(i)**
**$A_1 = A_3$** ($= 1$ A), because both are in series with the main circuit so the exact same total current passes through them. **(1)**
**(ii)**
All 4 branches in Group 3 have equal resistance ($3\\ \\Omega$), so the main current divides equally:
$A_2 = \\frac{1}{4} A_3 = 0.25 \\text{ A}$ **(1)**
**(iii)**
Group 1 resistance:
$R_1 = \\frac{3}{2} = 1.5\\ \\Omega$
$V_1 = I\\times R_1 = 1\\times1.5 = 1.5 \\text{ V}$ **(2)**
**OR**
Total resistance:
$R = \\frac32 + \\frac33 + \\frac34 = 1.5 + 1 + 0.75 = 3.25\\ \\Omega$`,"CBSE 2023"),i(`Three students test wires in a simple circuit: Shweta connects a nichrome wire of length $l$ and reads ammeter current $X$ A; Ayesha uses nichrome of the same thickness and length $2l$; Samridhi uses copper of length $l$ and the same thickness.
(i) What will the ammeter reading be with Ayesha’s wire of length $2l$? (1)
(ii) What happens to Shweta’s ammeter reading if the area of cross-section of her nichrome wire is doubled (length $l$ unchanged)? (1)
(iii) Define resistivity, write its SI unit and compare the resistivity of an alloy with its constituent metals. OR Explain why tungsten is used for bulb filaments and alloys in heating elements. (2)`,`**(i)**
Resistance doubles ($R \\propto l$), so for the same battery voltage the current halves to **$\\frac X2$ A**. **(1)**
**(ii)**
Doubling cross-sectional area halves resistance ($R \\propto \\frac1A$), so the current doubles to **$2X$ A**. **(1)**
**(iii)**
• **Resistivity** $\\rho$ is the resistance of a conductor of unit length and unit cross-sectional area.
• **SI unit:** $\\Omega\\text{ m}$
• **Alloys** generally have higher resistivity than their constituent metals. **(2)**
**OR**
• **Tungsten** has a very high melting point of $3380\\ ^\\circ\\text{C}$.
• **Alloys** have high resistivity and do not oxidise readily at high temperatures.`,"CBSE 2026"),a("What is the maximum resistance that can be made using five resistors each of $\\frac15\\ \\Omega$?",["$\\frac15\\ \\Omega$","10 Ω","5 Ω","1 Ω"],"1 Ω",`The maximum resistance comes from connecting them **in series**:
$R_s = 5\\times\\frac15 = 1\\ \\Omega$
Therefore, the answer is **(d) 1 Ω**.`,"NCERT Exemplar"),a("What is the minimum resistance that can be made using five resistors each of $\\frac15\\ \\Omega$?",["$\\frac15\\ \\Omega$","$\\frac1{25}\\ \\Omega$","$\\frac1{10}\\ \\Omega$","25 Ω"],"$\\frac1{25}\\ \\Omega$",`The minimum resistance comes from connecting them **in parallel**:
$\\frac1{R_p} = 5\\times5 = 25$
$R_p = \\frac1{25}\\ \\Omega$
(n equal resistors in parallel give $R/n$.)
Therefore, the answer is **(b) $\\frac1{25}\\ \\Omega$**.`,"NCERT Exemplar"),a("Which of the following represents potential difference (voltage)?",["work done divided by charge","work done multiplied by charge","charge divided by work done","work done divided by charge and time"],"work done divided by charge",`$V = \\frac WQ$: one volt is one **joule of work per coulomb** of charge moved. Dividing by time as well would give volt per second, which is not voltage.
Therefore, the answer is **(a) work done divided by charge**.`,"NCERT Exemplar"),a("A conductor of length $l$ and cross-sectional area $A$ has resistance $R$. Another conductor of the same material and resistance $R$ has length $2l$. Its area of cross-section is",["$A/2$","$3A/2$","$2A$","$3A$"],"$2A$",`$R = \\rho\\frac lA$
For the same $R$ and $\\rho$ the ratio $\\frac lA$ must stay the same, so doubling the length needs **doubling the area**.
Therefore, the answer is **(c) $2A$**.`,"NCERT Exemplar"),a("Resistors of 2 Ω and 4 Ω are in series with a 6 V battery. The heat produced in the 4 Ω resistor in 5 s is",["5 J","10 J","20 J","30 J"],"20 J",`**Current:**
$R = 2 + 4 = 6\\ \\Omega$
$I = \\frac66 = 1 \\text{ A}$
**Heat in the 4 Ω resistor:**
$H = I^2Rt = 1^2\\times4\\times5 = \\mathbf{20\\ J}$
Therefore, the answer is **(c) 20 J**.`,"NCERT Exemplar"),a("An electric kettle uses 1 kW of power at 220 V. What fuse rating should be used for it?",["1 A","2 A","4 A","5 A"],"5 A",`$I = \\frac PV = \\frac{1000}{220} \\approx 4.5 \\text{ A}$
The fuse must carry this safely but melt for a larger current, so the nearest suitable rating above it is **5 A**.
Therefore, the answer is **(d) 5 A**.`,"NCERT Exemplar"),a("Resistors of 2 Ω and 4 Ω are connected to a battery. Which statement is true?",["The current is the same in both when they are in parallel","The current is the same in both when they are in series","The potential difference is the same across both when they are in series","The potential difference is different across them when they are in parallel"],"The current is the same in both when they are in series",`• In **series** the same current flows through every resistor and the voltage divides.
• In **parallel** the voltage across each is the same and the current divides.
Therefore, the answer is **(b) The current is the same in both when they are in series**.`,"NCERT Exemplar"),a("The unit of electric power may also be expressed as",["volt ampere","kilowatt hour","watt second","joule second"],"volt ampere",`$P = VI$, so the unit of power is **volt × ampere (VA)**, which equals the watt.
Kilowatt hour and watt second are units of **energy**.
Therefore, the answer is **(a) volt ampere**.`,"NCERT Exemplar"),{...e(2,"How does a fuse wire protect electrical appliances?",`• **Construction:** A fuse is a short piece of wire of an alloy with a **low melting point**, connected in **series** with the appliance. **(1)**
• **Working:** If the current exceeds the safe value (short circuit or overload), the **heating effect** melts the fuse and **breaks the circuit**, so the appliance and wiring are saved from damage or fire. **(1)**`),src:"NCERT Exemplar"},{...e(2,"What is electrical resistivity? In a series circuit, the ammeter reads 5 A. When the length of the metallic wire in the circuit is doubled, the reading falls to half. Why?",`**Resistivity** is the resistance of a conductor of unit length and unit cross-sectional area; it depends on the **material and temperature**, with unit **Ω m**. **(1)**
**Why the reading falls to half:** resistance is directly proportional to length:
$R = \\rho\\frac lA$
So **doubling the length doubles R**. For the same battery, $I = \\frac VR$ becomes **half**, i.e. 2.5 A. **(1)**`),src:"NCERT Exemplar"},{...e(3,"A 10 V battery sends a current of 1 A through a lamp in series with a 5 Ω conductor. Find the resistance of the lamp. If a 10 Ω resistor is now connected in parallel with this series combination, what changes occur in the current in the 5 Ω conductor and the potential difference across the lamp?",`**Resistance of the lamp:**
$R_{\\text{total}} = \\frac VI = \\frac{10}{1} = 10\\ \\Omega$
$R_{\\text{lamp}} = 10 - 5 = \\mathbf{5\\ \\Omega}$ **(1)**
**Effect of the parallel resistor:**
• The 10 Ω resistor in parallel is **directly across the battery**, so the branch containing the lamp and the 5 Ω conductor still has the full **10 V** across it. **(1)**
• Hence the **current through the 5 Ω conductor (1 A) and the potential difference across the lamp (5 V) do not change**.
• The extra 1 A flows through the new resistor, so only the current drawn from the battery rises (to 2 A). **(1)**`,{value:5}),src:"NCERT Exemplar"},{...e(3,"State Ohm’s law. How can it be verified experimentally? Does it hold good under all conditions?",`**Ohm’s law:** at constant temperature the current through a conductor is **directly proportional to the potential difference** across its ends, $V = IR$. **(1)**
**Verification:**
• Connect a nichrome wire, an ammeter in series and a voltmeter in parallel across the wire with a battery and key.
• Vary the voltage (adding cells), and record several pairs of $V$ and $I$.
• A graph of $V$ against $I$ is a **straight line through the origin**, and $V/I$ is the constant resistance. **(1)**
**Limitations:** it does **not** hold for all conditions:
• It fails if the **temperature changes** (e.g. a bulb filament).
• It fails for **non-ohmic** devices such as diodes, transistors and electrolytes, where $V$–$I$ is not a straight line. **(1)**`),src:"NCERT Exemplar"},{...e(3,"How will you show, by an experiment, that the same current flows through every part of a circuit having three resistors connected in series to a battery?",`• **Circuit:** Connect three resistors $R_1$, $R_2$, $R_3$ **end to end** in series with a battery, a key and an ammeter. **(1)**
• **Moving the ammeter:** Close the key and note the ammeter reading. Then shift the **ammeter** to other positions in the circuit: before $R_1$, between $R_1$ and $R_2$, between $R_2$ and $R_3$ and after $R_3$. **(1)**
• **Observation:** The reading is the **same at every position**, which shows that **the same current flows through all parts** of a series circuit. **(1)**`),src:"NCERT Exemplar"},{...e(3,"How will you show that the same potential difference exists across three resistors connected in parallel to a battery?",`• **Circuit:** Connect three resistors $R_1$, $R_2$, $R_3$ **in parallel** across a battery with a key. **(1)**
• **Voltmeter readings:** Using a **voltmeter**, measure the potential difference first across the battery terminals, then in turn across $R_1$, $R_2$ and $R_3$ (the voltmeter is always connected in parallel with the element). **(1)**
• **Observation:** All four readings are **equal**, showing that the potential difference is the **same across every resistor in parallel** and equals the battery voltage. **(1)**`),src:"NCERT Exemplar"}],revision:["I = Q/t (A); e = 1.6 × 10⁻¹⁹ C; 1 C = 6.25 × 10¹⁸ electrons.","V = W/Q (V); ammeter in series, voltmeter in parallel.","Ohm's law V = IR (constant temperature); V–I graph straight line; R in Ω.","R = ρL/A; ρ in Ω m; alloys high ρ; silver best conductor.","Series: Rₛ = R₁ + R₂ + …; parallel: 1/Rₚ = 1/R₁ + 1/R₂ + …; homes use parallel.","H = I²Rt; tungsten filament; inert gas; fuse (low m.p., series, rating).","P = VI = I²R = V²/R; 1 kWh = 3.6 × 10⁶ J; rated R = V²/P."],mistakes:["Forgetting to convert mA to A, mm² to m², or minutes to hours.","Adding resistances in parallel directly.","Using the full supply voltage across each resistor in a series circuit.","Taking the fuse rating lower than the current drawn."]};export{h as default};
