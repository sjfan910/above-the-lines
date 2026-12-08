/* ============ INTA 2050 · Introduction to Global Development ============
   The 17 UN Sustainable Development Goals.
   name + goal: worded exactly as on https://sdgs.un.org/goals
   facts:       verbatim from the Lecture 23 slides (Dr. G's last lecture)
   desc:        model description, 250 words max
   {…} marks a weighty term: underlined in Read mode, a blank in Key-words mode. */
const SDG_DATA = [
 {
  "n": 1,
  "name": "No Poverty",
  "goal": "End poverty in all its forms everywhere",
  "color": "#E5243B",
  "facts": [
   "{657-675 million} people were living in {extreme poverty} in {2022}.",
   "Over {4 years} of progress in reducing poverty were erased by {COVID-19} and impacts from the {war in Ukraine}."
  ],
  "desc": "SDG 1 aims to end poverty in all its forms, which means not just low income but also lacking {access to basic services} like health care, education, clean water and sanitation. {Target 1.1} is to eradicate {extreme poverty} by {2030}; it is tracked by {Indicator 1.1.1}, the share of people living below the {international poverty line}, which the World Bank raised from {$2.15} to {$3.00 a day} in 2025. {Target 1.2} is to at least {halve} the proportion of people living in poverty according to {national definitions}. In {2022}, {657-675 million} people still lived in extreme poverty, and {COVID-19} and the {war in Ukraine} erased over {4 years of progress}. Poverty is increasingly concentrated: more than {three-quarters} of the extreme poor live in {sub-Saharan Africa} or {fragile and conflict-affected countries}. To end it, governments need {social protection systems} such as cash transfers, pensions and unemployment benefits ({Target 1.3}); {equal rights to economic resources}, land and {financial services} including {microfinance} ({Target 1.4}); and {resilience} to {climate-related} shocks and disasters ({Target 1.5}). Because poverty causes hunger, poor health and low schooling, progress on SDG 1 is the foundation for nearly every other goal."
 },
 {
  "n": 2,
  "name": "Zero Hunger",
  "goal": "End hunger, achieve food security and improved nutrition and promote sustainable agriculture",
  "color": "#DDA63A",
  "facts": [
   "About {1 in 10} people worldwide suffer from {hunger}.",
   "Nearly {1 in 3} people lack regular access to {adequate food}.",
   "{149 million} children suffer from {stunting}."
  ],
  "desc": "SDG 2 is about making sure everyone has enough safe, nutritious food while farming sustainably. About {1 in 10} people worldwide suffer from {hunger}, and nearly {1 in 3} lack regular access to adequate food, known as {moderate or severe food insecurity}. {Malnutrition} is not only too few calories: {149 million} children suffer from {stunting} (being too short for their age), alongside {wasting} and {micronutrient deficiencies} such as {vitamin A} deficiency. {Target 2.1} is to end hunger and ensure year-round access to food by 2030, measured by the {prevalence of undernourishment} ({Indicator 2.1.1}). {Target 2.2} is to end all forms of malnutrition, including stunting and wasting in {children under 5} ({Indicator 2.2.1}). {Target 2.3} aims to {double the productivity and incomes} of {small-scale food producers}, especially women, family farmers and pastoralists, and {Target 2.4} calls for {sustainable, resilient agriculture} that protects soil and adapts to {climate change}. Hunger is driven by {conflict}, {climate extremes} and {economic shocks} such as rising {food prices}, and it traps families in poverty because malnourished children learn and earn less. Solutions range from investing in {rural infrastructure} and agricultural research ({Target 2.a}) to low-cost interventions like {vitamin A supplementation}, which reduced child deaths in Nepal."
 },
 {
  "n": 3,
  "name": "Good Health and Well-being",
  "goal": "Ensure healthy lives and promote well-being for all at all ages",
  "color": "#4C9F38",
  "facts": [
   "A woman dies every {2 minutes} from {preventable causes} related to {pregnancy and childbirth}.",
   "{COVID-19} led to {15 million} deaths, increased deaths due to {tuberculosis} and {malaria}, disrupted {essential health services}, decreased global {life expectancy} and {immunization coverage}, and increased prevalence of {anxiety and depression}."
  ],
  "desc": "SDG 3 aims for healthy lives and well-being for everyone, at every stage of life. A woman still dies every {2 minutes} from {preventable causes} related to pregnancy and childbirth, so {Target 3.1} is to reduce the global {maternal mortality ratio} to less than {70 per 100,000 live births} ({Indicator 3.1.1}). {Target 3.2} is to end {preventable deaths} of newborns and {children under 5}. {Target 3.3} aims to end the epidemics of {AIDS}, {tuberculosis}, {malaria} and {neglected tropical diseases}; course examples show what works, such as {insecticide-treated bed nets} against malaria, {HAART} and {PEPFAR} against HIV, and {oral rehydration solution (ORS)} for {diarrheal disease}. {Target 3.4} tackles {non-communicable diseases} and {mental health}, and {Target 3.8} calls for {universal health coverage}, including access to {essential medicines and vaccines}. {COVID-19} caused about {15 million} deaths, increased deaths from tuberculosis and malaria, disrupted {essential health services}, and reduced global {life expectancy} and {immunization coverage}, while increasing {anxiety and depression}. Health is tied to the other goals: clean water (SDG 6), nutrition (SDG 2) and education (SDG 4) all prevent disease, while illness pushes families into poverty through {out-of-pocket health spending}."
 },
 {
  "n": 4,
  "name": "Quality Education",
  "goal": "Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all",
  "color": "#C5192D",
  "facts": [
   "Worldwide {completion rates} are {87%} for {primary school}, {77%} for {lower secondary school}, and {53%} for {upper secondary school}.",
   "{300 million} students lack {basic numeracy and literacy skills}."
  ],
  "desc": "SDG 4 aims for {inclusive and equitable} quality education and {lifelong learning} for all. Getting children into school is not enough: worldwide {completion rates} are {87%} for primary, {77%} for lower secondary and only {53%} for upper secondary school, and {300 million} students lack basic {numeracy and literacy} skills, a {learning crisis}. {Target 4.1} is for all girls and boys to complete {free, equitable and quality primary and secondary education} by 2030, measured by the share of children reaching {minimum proficiency} in reading and mathematics ({Indicator 4.1.1}). {Target 4.2} calls for {early childhood development} and {pre-primary education}, {Target 4.5} aims to eliminate {gender disparities} and ensure access for the vulnerable, including {persons with disabilities}, {indigenous peoples} and children in conflict, and {Target 4.6} targets universal {youth literacy and numeracy}. {Target 4.c} recognizes the need for more {qualified teachers}. Barriers include {poverty}, {child labour}, {child marriage}, long distances to school, and a lack of trained teachers and safe facilities. Education has a {multiplier effect}: each extra year of schooling raises earnings, improves health, delays marriage for girls and strengthens {democratic participation}, so SDG 4 drives progress on poverty (SDG 1), health (SDG 3) and gender equality (SDG 5)."
 },
 {
  "n": 5,
  "name": "Gender Equality",
  "goal": "Achieve gender equality and empower all women and girls",
  "color": "#FF3A21",
  "facts": [
   "{1 in 5} women are married before their {18th birthday}.",
   "Nearly {half} of married women lack {decision-making power} over their {sexual and reproductive health and rights}.",
   "Only {26%} of representatives in {national parliaments} are women."
  ],
  "desc": "SDG 5 aims to achieve {gender equality} and {empower} all women and girls, because half the world's population cannot be left behind. {Target 5.1} is to end all forms of {discrimination} against women and girls, and {Target 5.2} is to eliminate {violence}, including {trafficking} and {sexual exploitation}. {Target 5.3} aims to end {child, early and forced marriage} and {female genital mutilation}; today {1 in 5} women are still married before their {18th birthday}. {Target 5.4} asks countries to recognize and value {unpaid care and domestic work}, which falls mostly on women and limits their education and paid employment. {Target 5.5} calls for women's {full and effective participation} and {equal opportunities for leadership}, but only {26%} of representatives in {national parliaments} are women ({Indicator 5.5.1}). {Target 5.6} is universal access to {sexual and reproductive health and rights}, yet nearly {half} of married women lack {decision-making power} over them. {Target 5.a} calls for {equal rights to economic resources}, {land ownership} and property, and {Target 5.b} for using technology to empower women. Gender equality multiplies development: educated, empowered women have healthier children, higher incomes and more say in their communities, which is why programs like {microfinance} often target women."
 },
 {
  "n": 6,
  "name": "Clean Water and Sanitation",
  "goal": "Ensure availability and sustainable management of water and sanitation for all",
  "color": "#26BDE2",
  "facts": [
   "{2.2 billion} people lack access to {safely managed drinking water} and {hand washing}.",
   "{3.5 billion} people lack {safely managed sanitation}."
  ],
  "desc": "SDG 6 aims for clean water and sanitation for everyone, managed sustainably. {2.2 billion} people still lack {safely managed drinking water}, and {3.5 billion} lack {safely managed sanitation}. {Target 6.1} is {universal and equitable access} to safe and affordable drinking water by 2030 ({Indicator 6.1.1}), and {Target 6.2} is adequate {sanitation and hygiene} for all, ending {open defecation}, with special attention to women and girls ({Indicator 6.2.1}, including {hand-washing facilities with soap and water}). Unsafe water spreads {waterborne diseases} such as {diarrheal disease}, cholera and {guinea worm}, which simple innovations like {cloth filters} helped nearly eradicate. {Target 6.3} aims to improve {water quality} and halve the proportion of {untreated wastewater}, {Target 6.4} to increase {water-use efficiency} and address {water scarcity}, and {Target 6.5} to implement {integrated water resources management}, including across borders. {Target 6.b} stresses {community participation} in water and sanitation management, a bottom-up approach. Water connects to almost every goal: girls who spend hours collecting water miss school (SDG 4, SDG 5), dirty water drives child deaths (SDG 3), and agriculture depends on it (SDG 2). {Climate change} is making {droughts} and floods more severe, increasing {water stress} worldwide."
 },
 {
  "n": 7,
  "name": "Affordable and Clean Energy",
  "goal": "Ensure access to affordable, reliable, sustainable and modern energy for all",
  "color": "#FCC30B",
  "facts": [
   "{733 million} people still live in the dark, with no {electricity}.",
   "{4/5} of them live in {sub-Saharan Africa}.",
   "Total {renewable energy} consumption is {17.7%} of the total energy consumption – an increased by {25%} from {2010} to {2019}."
  ],
  "desc": "SDG 7 aims to give everyone access to affordable, reliable, sustainable and {modern energy}. {733 million} people still have {no electricity}, and {4/5} of them live in {sub-Saharan Africa}, mostly in rural areas. Without power, clinics cannot store vaccines, students cannot study after dark and businesses cannot grow. {Target 7.1} is {universal access} to affordable, reliable and modern energy services by 2030, measured by the proportion of people with {access to electricity} ({Indicator 7.1.1}) and those relying on {clean fuels and technology} for cooking ({Indicator 7.1.2}); cooking with wood, charcoal or kerosene causes deadly {household air pollution}. {Target 7.2} is to substantially increase the share of {renewable energy} in the global {energy mix}; renewables are only {17.7%} of total energy consumption, although they grew {25%} between {2010 and 2019}. {Target 7.3} is to {double the global rate of improvement in energy efficiency}, and {Target 7.b} is to expand energy infrastructure in {least developed countries}. Energy is central to climate change: fossil fuels are the largest source of {greenhouse gas emissions}, so SDG 7 is closely tied to SDG 13. Decentralized solutions such as {off-grid solar} and {mini-grids} can reach remote communities faster than extending national grids."
 },
 {
  "n": 8,
  "name": "Decent Work and Economic Growth",
  "goal": "Promote sustained, inclusive and sustainable economic growth, full and productive employment and decent work for all",
  "color": "#A21942",
  "facts": [
   "{2 billion} workers are in {precarious informal jobs} without {social protection}.",
   "{1 in 4} young people are {not in education, employment, or training}."
  ],
  "desc": "SDG 8 aims for {sustained, inclusive and sustainable economic growth} with {full and productive employment} and {decent work} for all. Growth alone is not enough: {2 billion} workers are in precarious {informal jobs} without {social protection} such as contracts, sick pay or pensions. {Target 8.1} calls for at least {7% GDP growth} per year in the {least developed countries}. {Target 8.5} is full employment and decent work for all, including young people and {persons with disabilities}, with {equal pay for work of equal value}. {Target 8.6} is to reduce the share of youth {not in employment, education or training} ({NEET}, {Indicator 8.6.1}); today about {1 in 4} young people are NEET. {Target 8.7} is to end {forced labour}, {modern slavery}, {human trafficking} and {child labour}, and {Target 8.8} protects {labour rights} and safe working environments, including for {migrant workers}. {Target 8.3} supports {entrepreneurship} and the growth of {micro-, small- and medium-sized enterprises}, and {Target 8.10} expands {access to banking}, insurance and financial services, the idea behind {microfinance}, which gives small loans to people excluded from banks. {Target 8.4} asks countries to {decouple economic growth from environmental degradation}, so that rising incomes do not come at the planet's expense."
 },
 {
  "n": 9,
  "name": "Industry, Innovation and Infrastructure",
  "goal": "Build resilient infrastructure, promote inclusive and sustainable industrialization and foster innovation",
  "color": "#FD6925",
  "facts": [
   "{Global manufacturing growth} has significantly slowed due to the {pandemic}, but has {rebounded} in most countries,",
   "However, in the {least developed countries} manufacturing remains slowed."
  ],
  "desc": "SDG 9 aims to build {resilient infrastructure}, promote {inclusive and sustainable industrialization} and foster {innovation}. Roads, power, water systems, ports and the internet connect people to markets, jobs and services. {Target 9.1} is to develop quality, reliable, sustainable and resilient infrastructure with {affordable and equitable access} for all. {Target 9.2} is to significantly raise industry's share of {employment} and {GDP}, and to {double} it in {least developed countries}; this is tracked as {manufacturing value added} as a share of GDP ({Indicator 9.2.1}). {Global manufacturing growth} slowed sharply during the {pandemic}; it has {rebounded} in most countries, but in the least developed countries manufacturing remains slow, widening the gap. {Target 9.3} improves {small-scale industries}' access to financial services and {affordable credit}, and {Target 9.4} upgrades industries with {clean and environmentally sound technologies} to cut {CO2 emissions}. {Target 9.5} is to enhance {scientific research} and increase {research and development (R&D)} spending, and {Target 9.c} is to provide universal, affordable access to the {internet} and {ICT} in the least developed countries, closing the {digital divide}. Innovation does not have to be high-tech: course examples like {ORS}, {bed nets} and cloth filters show how low-cost, {appropriate technology} can have global impact."
 },
 {
  "n": 10,
  "name": "Reduced Inequalities",
  "goal": "Reduce inequality within and among countries",
  "color": "#DD1367",
  "facts": [
   "{1 in 5} people have experienced {discrimination} on at least one of the grounds prohibited under {international human rights law}.",
   "{COVID-19} caused the first rise in {between-country income inequity} in a {generation}.",
   "The number of global {refugee’s} hit a {record high}, due in part to the {war in Ukraine}."
  ],
  "desc": "SDG 10 aims to reduce inequality both {within} countries and {among} countries. {Target 10.1} is to achieve income growth for the {bottom 40 per cent} of the population at a rate higher than the {national average} ({Indicator 10.1.1}). {Target 10.2} is the {social, economic and political inclusion} of all, irrespective of age, sex, {disability}, race, ethnicity, origin, religion or economic status, yet {1 in 5} people have experienced {discrimination} on grounds prohibited under {international human rights law}. {Target 10.3} is {equal opportunity} by eliminating discriminatory laws, and {Target 10.4} uses {fiscal, wage and social protection policies} to achieve greater equality. Between countries, {COVID-19} caused the first rise in {between-country income inequality} in a generation, and {Target 10.6} gives developing countries a stronger voice in global {economic and financial institutions}. {Target 10.7} calls for orderly, safe and {responsible migration}; the number of {refugees} has hit a {record high}, partly because of the {war in Ukraine}. {Target 10.c} is to reduce {remittance} costs to below {3 per cent} by 2030, since money migrants send home is a lifeline for families. Inequality is often measured with the {Gini coefficient}. High inequality slows {poverty reduction}, weakens {social cohesion} and fuels conflict, connecting SDG 10 to SDG 1 and SDG 16."
 },
 {
  "n": 11,
  "name": "Sustainable Cities and Communities",
  "goal": "Make cities and human settlements inclusive, safe, resilient and sustainable",
  "color": "#FD9D24",
  "facts": [
   "{1.1 billion} urban residents are living in {slums} and {2 billion} more are expected in the next {30 years}.",
   "{1-in-2} urban residents have convenient access to {public transport}."
  ],
  "desc": "SDG 11 aims to make cities {inclusive, safe, resilient and sustainable}. More than half of humanity now lives in cities, and rapid {urbanization} is outpacing housing and services: {1.1 billion} urban residents live in {slums} or {informal settlements}, and {2 billion} more are expected in the next {30 years}. {Target 11.1} is access for all to {adequate, safe and affordable housing} and {basic services} and to {upgrade slums} by 2030, measured by the proportion of the urban population living in slums ({Indicator 11.1.1}). {Target 11.2} is safe, affordable and {sustainable transport systems}, expanding {public transport} with attention to women, children and persons with disabilities; only {1 in 2} urban residents have convenient access to public transport ({Indicator 11.2.1}). {Target 11.3} calls for {participatory}, integrated {urban planning}, {Target 11.5} is to reduce deaths and losses from {disasters}, especially for the poor, {Target 11.6} is to reduce cities' environmental impact through better {air quality} and {waste management}, and {Target 11.7} is universal access to safe, green {public spaces}. Cities produce most of the world's {GDP} and {greenhouse gas emissions}, so well-planned, {compact} cities with good transit can cut pollution, improve health and create jobs, linking SDG 11 to SDG 7, SDG 12 and SDG 13."
 },
 {
  "n": 12,
  "name": "Responsible Consumption and Production",
  "goal": "Ensure sustainable consumption and production patterns",
  "color": "#BF8B2E",
  "facts": [
   "{Unsustainable patterns} of {consumption and production} are the {root cause} of the “{triple planetary crisis}” of {climate change}, {biodiversity loss}, and {pollution}.",
   "{120 kg} of food, per person, is {wasted} every year.",
   "{High-income countries} have a {10-times} larger {material / environmental footprint} per capita."
  ],
  "desc": "SDG 12 aims to ensure {sustainable consumption and production patterns}, doing {more and better with less}. Unsustainable patterns of consumption and production are the {root cause} of the {triple planetary crisis}: {climate change}, {biodiversity loss} and {pollution}. Consumption is very unequal: {high-income countries} have a {10-times larger} {material footprint} per person than poorer countries. {Target 12.2} is the {sustainable management} and {efficient use of natural resources} by 2030. {Target 12.3} is to {halve per capita global food waste} at the retail and consumer levels and reduce {food losses} along production and supply chains, including {post-harvest losses}; about {120 kg} of food per person is wasted every year, tracked by the {Food Waste Index} ({Indicator 12.3.1}). {Target 12.4} is the {environmentally sound management of chemicals} and wastes throughout their {life cycle}, and {Target 12.5} is to substantially reduce waste through {prevention, reduction, recycling and reuse}, moving towards a {circular economy}. {Target 12.6} encourages companies to adopt sustainable practices and {sustainability reporting}, {Target 12.8} raises public {awareness} of sustainable lifestyles, and {Target 12.c} calls for phasing out wasteful {fossil-fuel subsidies}. SDG 12 connects to climate (SDG 13), oceans (SDG 14) and land (SDG 15), because what we buy, eat and throw away drives emissions, plastic pollution and habitat loss."
 },
 {
  "n": 13,
  "name": "Climate Action",
  "goal": "Take urgent action to combat climate change and its impacts",
  "color": "#3F7E44",
  "facts": [
   "{Energy-related CO2 emissions} increased {6%} in {2021}, reaching {highest levels ever}.",
   "Rising {global temperatures} continue, leading to more {extreme weather}."
  ],
  "desc": "SDG 13 calls for {urgent action} to combat climate change and its impacts. {Energy-related CO2 emissions} rose {6%} in {2021} to their {highest level ever}, and rising {global temperatures} are causing more frequent and intense {extreme weather}: heatwaves, droughts, floods, wildfires and stronger storms, along with {sea-level rise}. The {Paris Agreement} commits countries to keep warming {well below 2°C} and to pursue efforts to limit it to {1.5°C} above {pre-industrial levels}, through {nationally determined contributions (NDCs)}. {Target 13.1} is to strengthen {resilience and adaptive capacity} to climate-related hazards and natural disasters in all countries, {Target 13.2} is to integrate {climate change measures} into national policies and planning (tracked partly by total {greenhouse gas emissions}), and {Target 13.3} is to improve education and awareness on {mitigation}, {adaptation} and {early warning}. {Target 13.a} is the commitment by developed countries to mobilize {$100 billion} a year in {climate finance} for developing countries and to capitalize the {Green Climate Fund}. Climate change is a {threat multiplier}: the poorest countries emit the least but suffer the most, a matter of {climate justice}. It undermines food security (SDG 2), water (SDG 6), health (SDG 3) and oceans (SDG 14), so climate action depends on clean energy (SDG 7) and sustainable consumption (SDG 12)."
 },
 {
  "n": 14,
  "name": "Life Below Water",
  "goal": "Conserve and sustainably use the oceans, seas and marine resources for sustainable development",
  "color": "#0A97D9",
  "facts": [
   "The {oceans} are endangered due to {plastic pollution}, {ocean warming}, {over-fishing}, {acidification}, and {eutrophication}.",
   "{17+ million metric tons} of {plastic} entered the ocean in {2021}.",
   "{1 in 5} fish caught originate from {illegal, unreported, and unregulated fishing}."
  ],
  "desc": "SDG 14 aims to {conserve and sustainably use the oceans}, seas and marine resources. Oceans regulate the climate, absorb carbon and provide food and livelihoods for billions, but they are endangered by {plastic pollution}, {ocean warming}, {overfishing}, {acidification} and {eutrophication}. More than {17 million metric tons} of plastic entered the ocean in {2021}. {Target 14.1} is to prevent and significantly reduce {marine pollution}, especially from {land-based activities}, including {marine debris} and {nutrient pollution} ({Indicator 14.1.1}). {Target 14.2} is to protect and restore {marine and coastal ecosystems}, and {Target 14.3} is to minimize {ocean acidification}, caused by the ocean absorbing CO2. {Target 14.4} is to end {overfishing} and {illegal, unreported and unregulated (IUU) fishing} and restore {fish stocks} to {biologically sustainable levels} ({Indicator 14.4.1}); today {1 in 5} fish caught comes from IUU fishing. {Target 14.5} is to conserve at least {10%} of coastal and marine areas through {marine protected areas}, and {Target 14.6} is to prohibit {harmful fisheries subsidies}. {Target 14.b} gives {small-scale artisanal fishers} access to marine resources and markets, and {Target 14.c} implements international law through {UNCLOS}. {Small island developing States} and coastal communities depend most on healthy oceans, so SDG 14 links to food security (SDG 2), climate action (SDG 13) and poverty reduction (SDG 1)."
 },
 {
  "n": 15,
  "name": "Life on Land",
  "goal": "Protect, restore and promote sustainable use of terrestrial ecosystems, sustainably manage forests, combat desertification, and halt and reverse land degradation and halt biodiversity loss",
  "color": "#56C02B",
  "facts": [
   "Escalating {deforestation}, {desertification}, and loss of {biodiversity} pose a severe threat to people and our planet.",
   "{100 million hectares} of health and productive land was {degraded} every year from {2015-2019}."
  ],
  "desc": "SDG 15 aims to protect, restore and sustainably use {terrestrial ecosystems}, sustainably manage {forests}, combat {desertification}, halt and reverse {land degradation} and halt {biodiversity loss}. Escalating {deforestation}, desertification and biodiversity loss pose a severe threat to people and the planet: {100 million hectares} of healthy, productive land were {degraded} every year from {2015 to 2019}. {Target 15.1} is to conserve and restore land and {inland freshwater ecosystems} such as forests, wetlands, mountains and drylands, tracked by {forest area as a proportion of total land area} ({Indicator 15.1.1}). {Target 15.2} is {sustainable forest management}: halting deforestation, restoring degraded forests and increasing {afforestation and reforestation}. {Target 15.3} is to combat desertification and achieve a {land degradation-neutral world} ({Indicator 15.3.1}). {Target 15.5} is to halt biodiversity loss and protect {threatened species} from {extinction}, measured by the {Red List Index}, and {Target 15.7} is to end {poaching} and {trafficking of protected species}. {Target 15.8} is to control {invasive alien species}, and {Target 15.9} is to integrate {ecosystem and biodiversity values} into national planning. Healthy ecosystems provide {ecosystem services} like food, clean water, medicines, carbon storage and {soil fertility} that billions depend on, especially rural and {indigenous} communities. Deforestation also drives climate change, so SDG 15 connects to SDG 13, SDG 2 and SDG 6."
 },
 {
  "n": 16,
  "name": "Peace, Justice and Strong Institutions",
  "goal": "Promote peaceful and inclusive societies for sustainable development, provide access to justice for all and build effective, accountable and inclusive institutions at all levels",
  "color": "#00689D",
  "facts": [
   "A {quarter} of the global population live in {conflict-affected countries}.",
   "A record {100 million} people have been {forcibly displaced}."
  ],
  "desc": "SDG 16 aims to promote {peaceful and inclusive societies}, provide {access to justice} for all and build {effective, accountable and inclusive institutions}. Without peace and good governance, development is impossible: a {quarter} of the global population lives in {conflict-affected countries}, and a record {100 million} people have been {forcibly displaced}. {Target 16.1} is to significantly reduce all forms of {violence} and related death rates, measured by the rate of {intentional homicide} ({Indicator 16.1.1}) and {conflict-related deaths}. {Target 16.2} is to end {abuse, exploitation, trafficking} and all forms of violence against children. {Target 16.3} promotes the {rule of law} and {equal access to justice}, and {Target 16.4} is to reduce {illicit financial and arms flows} and combat {organized crime}. {Target 16.5} is to substantially reduce {corruption and bribery}, which drains public money from schools and hospitals, and {Target 16.6} is to build {transparent} institutions at all levels. {Target 16.7} calls for {responsive, inclusive, participatory and representative decision-making}, and {Target 16.9} is to provide {legal identity} for all, including {birth registration}, by 2030, because people without documents cannot access services, vote or own property. {Target 16.10} protects {public access to information} and {fundamental freedoms}. SDG 16 is an {enabler} of all the other goals: conflict destroys infrastructure, schools and health systems and pushes people into poverty and hunger."
 },
 {
  "n": 17,
  "name": "Partnerships for the Goals",
  "goal": "Strengthen the means of implementation and revitalize the Global Partnership for Sustainable Development",
  "color": "#19486A",
  "facts": [
   "{37} out of {69} of the world’s {poorest countries} were in {debt distress} or at risk because of their debt.",
   "The share of {exports} from the {least developed countries} has stagnated at {~1%} of all {merchandise trade}."
  ],
  "desc": "SDG 17 aims to strengthen the {means of implementation} and revitalize the {Global Partnership for Sustainable Development}, because no country can achieve the goals alone. Its targets cover five areas: {finance}, {technology}, {capacity-building}, {trade} and {systemic issues}. On finance, {Target 17.1} is to strengthen {domestic resource mobilization} such as tax collection, and {Target 17.2} is for developed countries to give {0.7% of gross national income} as {official development assistance (ODA)} ({Indicator 17.2.1}). {Target 17.4} addresses {debt sustainability} through {debt relief} and restructuring; {37 out of 69} of the world's poorest countries were in {debt distress} or at high risk. On trade, {Target 17.10} promotes a universal, rules-based {WTO trading system}, and {Target 17.11} aimed to {double} the least developed countries' share of global exports, yet their share has stagnated at about {1%} of {merchandise trade}. {Target 17.6} and {Target 17.8} promote {technology transfer}, {South-South and triangular cooperation} and {internet access} through the {Technology Bank}. {Target 17.17} encourages effective {public, public-private and civil society partnerships}, and {Target 17.18} calls for high-quality, {disaggregated data} to track progress. In practice, partnerships like {PEPFAR} and NGO–community collaborations show how governments, businesses, donors and local communities can combine money, expertise and local knowledge."
 }
];
