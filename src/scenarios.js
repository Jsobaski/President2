// Each scenario: id, year, title, situation, choices[]
// Each choice: text, effects{}, consequence (shown after choosing)
// effects keys: economy, education, healthcare, environment, security, equity
//               lowerApproval, middleApproval, upperApproval, eliteApproval, debt

export const scenarios = [
  // ── YEAR 1 ──────────────────────────────────────────────────────────────
  {
    id: 1, year: 1,
    title: "Day 1: The Tax Plan",
    situation: "Congress is pushing two competing tax proposals. The economy is sluggish and both sides want action fast.",
    choices: [
      {
        text: "Cut corporate tax rate from 35% to 21% to spur business investment",
        effects: { economy: +10, education: -3, equity: -8, eliteApproval: +15, upperApproval: +8, middleApproval: -5, lowerApproval: -12, debt: -5 },
        consequence: "The stock market surges. CEOs celebrate. But wages stay flat and critics call it a handout to the wealthy."
      },
      {
        text: "Raise the federal minimum wage to $17/hour",
        effects: { economy: +3, equity: +12, lowerApproval: +18, middleApproval: +10, upperApproval: -5, eliteApproval: -10, education: +2 },
        consequence: "Workers celebrate across the country. Small businesses grumble about higher costs, but consumer spending rises."
      },
      {
        text: "Balanced approach: modest corporate cut with expanded Earned Income Tax Credit",
        effects: { economy: +6, equity: +5, lowerApproval: +8, middleApproval: +8, upperApproval: +3, eliteApproval: +2, debt: -2 },
        consequence: "Both sides claim partial victory. Economists call it pragmatic. No one is thrilled, but no one is furious either."
      }
    ]
  },
  {
    id: 2, year: 1,
    title: "The Healthcare Crisis",
    situation: "46 million Americans are uninsured. Premiums rose 12% last year. A major hospital chain just declared bankruptcy.",
    choices: [
      {
        text: "Push for Medicare for All — universal single-payer coverage",
        effects: { healthcare: +20, economy: -5, eliteApproval: -15, upperApproval: -8, middleApproval: +10, lowerApproval: +20, debt: -15 },
        consequence: "Massive public support but fierce opposition from insurance companies and fiscal hawks. It will be a long fight in Congress."
      },
      {
        text: "Expand the ACA — add a public option and cap premiums at 8.5% of income",
        effects: { healthcare: +12, economy: -2, lowerApproval: +12, middleApproval: +8, upperApproval: +2, eliteApproval: -3, debt: -6 },
        consequence: "A realistic compromise. 20 million more Americans gain coverage. Premiums stabilize."
      },
      {
        text: "Deregulate — let the free market reduce costs through competition",
        effects: { healthcare: -8, economy: +5, eliteApproval: +12, upperApproval: +6, middleApproval: -8, lowerApproval: -15 },
        consequence: "Insurance companies love it. But rural hospitals close and ER wait times spike. The uninsured rate rises."
      }
    ]
  },
  {
    id: 3, year: 1,
    title: "Education in Crisis",
    situation: "Test scores are falling. Teacher shortages are at record highs. 1 in 5 schools is rated 'failing.'",
    choices: [
      {
        text: "Increase public school funding by $150B — hire 300,000 teachers, raise salaries",
        effects: { education: +18, economy: +3, lowerApproval: +15, middleApproval: +10, upperApproval: +2, eliteApproval: -5, debt: -10 },
        consequence: "Teacher unions are ecstatic. Enrollment rises in public schools. Early results show score improvements in underfunded districts."
      },
      {
        text: "School voucher program — give families $8,000/year to choose any school",
        effects: { education: +5, equity: -10, upperApproval: +10, eliteApproval: +8, middleApproval: +4, lowerApproval: -5 },
        consequence: "Private school enrollment surges. But public schools in poor areas lose funding and students, weakening them further."
      },
      {
        text: "Mandate universal pre-K and expand after-school programs",
        effects: { education: +14, equity: +8, lowerApproval: +18, middleApproval: +12, upperApproval: +5, eliteApproval: -2, debt: -8 },
        consequence: "Studies show early childhood investment pays 13-to-1 returns. Working parents gain more economic security."
      }
    ]
  },
  {
    id: 4, year: 1,
    title: "The Climate Crossroads",
    situation: "The hottest summer on record. Three major hurricanes caused $400B in damage. The fossil fuel industry employs 1.4M Americans.",
    choices: [
      {
        text: "Rejoin Paris Agreement and set a 2040 carbon-neutral target with a carbon tax",
        effects: { environment: +20, economy: -3, eliteApproval: -8, upperApproval: -4, middleApproval: +5, lowerApproval: +8, security: +5 },
        consequence: "Global applause. Green tech stocks surge. Coal workers stage protests. Carbon emissions begin declining."
      },
      {
        text: "\"All of the above\" energy policy — invest in renewables AND expand domestic drilling",
        effects: { environment: +5, economy: +8, eliteApproval: +5, upperApproval: +6, middleApproval: +6, lowerApproval: +3 },
        consequence: "Energy prices fall. Both sides claim partial wins. Environmental groups call it insufficient, oil companies call it manageable."
      },
      {
        text: "Withdraw from climate agreements — prioritize cheap energy for American families",
        effects: { environment: -15, economy: +10, eliteApproval: +10, upperApproval: +8, middleApproval: +5, lowerApproval: +3, security: -5 },
        consequence: "Energy costs drop 18%. Allies are furious. Scientists warn of accelerating damage. Fossil fuel stocks soar."
      }
    ]
  },
  {
    id: 5, year: 1,
    title: "Criminal Justice Reform",
    situation: "Incarceration rates are the world's highest. Police-community tensions are at a boiling point after several high-profile incidents.",
    choices: [
      {
        text: "Comprehensive reform — end mandatory minimums, invest in rehabilitation, ban chokeholds",
        effects: { equity: +15, security: -3, lowerApproval: +20, middleApproval: +8, upperApproval: -5, eliteApproval: -8 },
        consequence: "Prison populations begin to shrink. Recidivism rates drop in states that adopt the model. Police unions are enraged."
      },
      {
        text: "\"Law and Order\" — increase police funding, harsher sentencing, faster prosecution",
        effects: { security: +8, equity: -12, lowerApproval: -10, middleApproval: +3, upperApproval: +10, eliteApproval: +8 },
        consequence: "Crime rates dip short-term. Prisons overflow. Civil liberties groups sue. Minority communities report increased harassment."
      },
      {
        text: "Community policing — fund mental health crisis teams, body cameras, local oversight boards",
        effects: { security: +5, equity: +8, lowerApproval: +12, middleApproval: +10, upperApproval: +3, eliteApproval: -2 },
        consequence: "Officer-involved incidents drop 30%. Community trust scores rise. It's slow but stable progress."
      }
    ]
  },

  // ── YEAR 2 ──────────────────────────────────────────────────────────────
  {
    id: 6, year: 2,
    title: "The Infrastructure Bill",
    situation: "Bridges, roads, and water systems are crumbling. 43% of roads are in poor condition. A bridge collapse killed 12 people last month.",
    choices: [
      {
        text: "Pass a $2.5T bipartisan infrastructure bill — roads, bridges, broadband, water",
        effects: { economy: +12, education: +3, environment: +5, lowerApproval: +15, middleApproval: +12, upperApproval: +5, eliteApproval: -5, debt: -18 },
        consequence: "Millions of construction jobs. Broadband reaches rural America. The deficit swells, but economists project long-term growth."
      },
      {
        text: "Deficit reduction first — cut spending by $800B over 10 years",
        effects: { economy: +3, debt: +15, eliteApproval: +12, upperApproval: +8, middleApproval: -5, lowerApproval: -12 },
        consequence: "Bond markets cheer. The dollar strengthens. But schools lose funding, and the infrastructure crisis worsens."
      },
      {
        text: "Public-Private Partnerships — offer tax incentives for corporations to fund infrastructure",
        effects: { economy: +8, debt: +5, eliteApproval: +8, upperApproval: +6, middleApproval: +4, lowerApproval: +2 },
        consequence: "Profitable routes get rebuilt. Rural and low-income areas are skipped. Progress is real but uneven."
      }
    ]
  },
  {
    id: 7, year: 2,
    title: "The Immigration Question",
    situation: "Record numbers of asylum seekers are arriving at the southern border. Tech companies are lobbying for more H-1B visas. Nativist sentiment is rising.",
    choices: [
      {
        text: "Comprehensive immigration reform — path to citizenship for 11M undocumented + stronger border tech",
        effects: { economy: +8, equity: +10, lowerApproval: +5, middleApproval: +3, upperApproval: +5, eliteApproval: +8 },
        consequence: "Undocumented immigrants gain work permits. Tax revenues rise. Opposition calls it 'amnesty.' Congress fights bitterly."
      },
      {
        text: "Strict enforcement — complete the border wall, increase deportations, end DACA",
        effects: { economy: -5, equity: -15, security: +5, lowerApproval: -10, middleApproval: +5, upperApproval: +8, eliteApproval: +5 },
        consequence: "Border crossings drop. Agriculture and construction industries face labor shortages. Deportation stories dominate the news."
      },
      {
        text: "Merit-based immigration — increase high-skill visas, maintain family reunification limits",
        effects: { economy: +6, equity: +2, eliteApproval: +10, upperApproval: +8, middleApproval: +4, lowerApproval: -3 },
        consequence: "Tech and healthcare fill critical shortages. Family reunification backlogs grow. Critics say it favors the wealthy."
      }
    ]
  },
  {
    id: 8, year: 2,
    title: "The Drug Epidemic",
    situation: "100,000 Americans died of overdoses last year — a record. Fentanyl is now in 70% of drug supplies. Rural communities are hardest hit.",
    choices: [
      {
        text: "Public health approach — fund treatment centers, decriminalize possession, safe injection sites",
        effects: { healthcare: +14, equity: +10, lowerApproval: +12, middleApproval: +6, upperApproval: -3, eliteApproval: -8 },
        consequence: "Overdose deaths fall 22% in pilot cities. Addiction treatment waitlists shrink. Conservative groups stage protests."
      },
      {
        text: "Enforce drug laws strictly — mandatory minimums for dealers, harsher border controls",
        effects: { security: +5, healthcare: -5, equity: -10, lowerApproval: -8, middleApproval: +5, upperApproval: +8, eliteApproval: +5 },
        consequence: "Drug trafficking groups hit hard. But users end up in prison instead of treatment. Overdose rate barely moves."
      },
      {
        text: "Fund addiction research and FDA fast-track for new treatments",
        effects: { healthcare: +8, economy: +3, lowerApproval: +5, middleApproval: +7, upperApproval: +5, eliteApproval: +3 },
        consequence: "Two promising medications approved. Treatment access improves slowly. A long-term but politically neutral play."
      }
    ]
  },
  {
    id: 9, year: 2,
    title: "Foreign Crisis: The Conflict Zone",
    situation: "A US-allied nation is under military siege by a neighboring authoritarian government. Allies are calling for intervention. The Pentagon says troops are ready.",
    choices: [
      {
        text: "Deploy troops and air power to defend the ally",
        effects: { security: +10, economy: -8, eliteApproval: +5, upperApproval: +5, middleApproval: -5, lowerApproval: -10, debt: -12 },
        consequence: "The ally survives. American casualties mount. Anti-war protests grow at home. The conflict drags into year 3."
      },
      {
        text: "Diplomacy and sanctions — negotiate a ceasefire, no military intervention",
        effects: { security: +3, economy: -2, lowerApproval: +8, middleApproval: +6, upperApproval: +3, eliteApproval: -3 },
        consequence: "A fragile ceasefire holds. Critics say you were weak. Allies are relieved the US didn't overextend."
      },
      {
        text: "Arm the ally and provide intelligence — no American boots on the ground",
        effects: { security: +6, economy: -4, lowerApproval: +3, middleApproval: +5, upperApproval: +5, eliteApproval: +3, debt: -5 },
        consequence: "The ally holds its ground. No American casualties. But weapons eventually end up in unintended hands."
      }
    ]
  },
  {
    id: 10, year: 2,
    title: "The Housing Crunch",
    situation: "Home prices have doubled in 5 years. Rent now takes 40%+ of income for the average worker. Homelessness is up 30%.",
    choices: [
      {
        text: "National affordable housing fund — build 2 million units, expand Section 8 vouchers",
        effects: { equity: +15, economy: +5, lowerApproval: +18, middleApproval: +10, upperApproval: -5, eliteApproval: -8, debt: -12 },
        consequence: "Rents stabilize in pilot cities. Construction jobs boom. Wealthier neighborhoods resist new developments."
      },
      {
        text: "Zoning reform — pressure cities to allow higher-density development",
        effects: { economy: +7, equity: +8, lowerApproval: +8, middleApproval: +8, upperApproval: +5, eliteApproval: +2 },
        consequence: "Supply slowly increases. Local politicians push back hard. Long-term results are promising but slow."
      },
      {
        text: "Homebuyer tax credits — $20,000 credit for first-time buyers",
        effects: { economy: +5, equity: +3, middleApproval: +12, upperApproval: +5, lowerApproval: +2, eliteApproval: -2, debt: -8 },
        consequence: "Middle-class home ownership rises. But prices spike further as demand outstrips supply. Renters see no relief."
      }
    ]
  },

  // ── YEAR 3 ──────────────────────────────────────────────────────────────
  {
    id: 11, year: 3,
    title: "Social Security's Future",
    situation: "The Social Security trust fund will run short by 2035. Retirees are nervous. Young workers question whether it'll exist for them.",
    choices: [
      {
        text: "Expand Social Security — raise payroll taxes on incomes above $400K to fund increases",
        effects: { equity: +12, economy: -2, lowerApproval: +15, middleApproval: +10, upperApproval: -5, eliteApproval: -15 },
        consequence: "Retirees receive a modest benefit increase. The wealthy grumble loudly. The trust fund is extended 75 years."
      },
      {
        text: "Raise the retirement age to 68 and adjust cost-of-living formulas",
        effects: { economy: +5, debt: +10, eliteApproval: +8, upperApproval: +5, middleApproval: -5, lowerApproval: -15 },
        consequence: "Fiscal hawks are pleased. But manual laborers who can't work until 68 are furious. Retiree protest groups form."
      },
      {
        text: "Allow voluntary private investment accounts alongside traditional Social Security",
        effects: { economy: +5, equity: -5, eliteApproval: +10, upperApproval: +8, middleApproval: +2, lowerApproval: -8 },
        consequence: "Wealthy workers benefit from market returns. Low-income workers who can't afford to invest are left behind."
      }
    ]
  },
  {
    id: 12, year: 3,
    title: "Trade War or Trade Deal?",
    situation: "A major trading partner has been accused of currency manipulation and intellectual property theft. Factory towns are hollowed out.",
    choices: [
      {
        text: "Impose 25% tariffs on all imports from the country",
        effects: { economy: -3, security: +5, lowerApproval: +8, middleApproval: +3, upperApproval: -5, eliteApproval: -10 },
        consequence: "Manufacturing jobs come back slowly. Consumer prices rise 8%. The trading partner retaliates against US agricultural exports."
      },
      {
        text: "Negotiate a comprehensive trade deal — lower tariffs in exchange for IP protections",
        effects: { economy: +8, security: +3, eliteApproval: +10, upperApproval: +8, middleApproval: +3, lowerApproval: -2 },
        consequence: "Exports boom. But factory workers see little benefit. Critics say the deal was too soft on currency manipulation."
      },
      {
        text: "Invest $500B in domestic manufacturing — subsidize advanced factories in the US",
        effects: { economy: +6, equity: +5, lowerApproval: +12, middleApproval: +8, upperApproval: +2, eliteApproval: -3, debt: -15 },
        consequence: "Semiconductor and EV factories open in the Midwest. It takes years to bear fruit, but the foundation is laid."
      }
    ]
  },
  {
    id: 13, year: 3,
    title: "Big Tech Reckoning",
    situation: "Three companies control 80% of social media, search, and cloud computing. Congress receives 200 antitrust complaints. Data breaches affect 340M Americans.",
    choices: [
      {
        text: "Break up the largest tech monopolies — force structural separation",
        effects: { economy: +5, equity: +8, lowerApproval: +10, middleApproval: +8, upperApproval: -2, eliteApproval: -15 },
        consequence: "Tech stocks plunge. New startups flourish. Privacy improves. Silicon Valley launches a massive lobbying counteroffensive."
      },
      {
        text: "Federal data privacy law — GDPR-style rights for all Americans",
        effects: { economy: +2, equity: +10, lowerApproval: +12, middleApproval: +10, upperApproval: +3, eliteApproval: -5 },
        consequence: "Americans gain rights over their data. Companies adapt. Innovation slows slightly. The EU calls it a good start."
      },
      {
        text: "Light-touch regulation — voluntary industry standards and self-certification",
        effects: { economy: +8, equity: -5, eliteApproval: +12, upperApproval: +10, middleApproval: -2, lowerApproval: -8 },
        consequence: "Tech continues to boom. But data breaches continue and misinformation spreads unchecked. Critics call it surrender."
      }
    ]
  },
  {
    id: 14, year: 3,
    title: "Gun Violence Crisis",
    situation: "Mass shootings hit a record 650 last year. 45,000 Americans die from gun violence annually. Both sides see this as a defining issue.",
    choices: [
      {
        text: "Comprehensive gun safety — universal background checks, red flag laws, assault weapon ban",
        effects: { security: +10, equity: +5, lowerApproval: +10, middleApproval: +8, upperApproval: -3, eliteApproval: -5 },
        consequence: "Mass shooting frequency drops 30% in 3 years. Gun rights groups flood courts with challenges. Some rural communities erupt in protest."
      },
      {
        text: "Mental health investment — fund crisis intervention, no new gun laws",
        effects: { healthcare: +8, security: +3, lowerApproval: +5, middleApproval: +8, upperApproval: +8, eliteApproval: +5 },
        consequence: "Mental health access improves broadly. Gun deaths barely change. Critics say it sidesteps the issue."
      },
      {
        text: "Defend Second Amendment rights — roll back existing restrictions, expand concealed carry",
        effects: { security: -5, equity: -5, upperApproval: +10, eliteApproval: +8, middleApproval: +3, lowerApproval: -8 },
        consequence: "Gun sales spike. Rural communities cheer. Urban gun violence rises. School shooting deaths remain high."
      }
    ]
  },
  {
    id: 15, year: 3,
    title: "The AI Revolution",
    situation: "AI is automating 15% of jobs in logistics, finance, and manufacturing. Unemployment is ticking up. The US leads in AI development but rivals are catching up fast.",
    choices: [
      {
        text: "Universal Basic Income pilot — $1,000/month for all adults in 5 states",
        effects: { equity: +15, economy: +3, lowerApproval: +20, middleApproval: +10, upperApproval: -3, eliteApproval: -10, debt: -15 },
        consequence: "Pilot results show reduced poverty and improved mental health. Costs are steep. Debate erupts on scaling nationally."
      },
      {
        text: "AI retraining programs — free community college for displaced workers",
        effects: { education: +12, economy: +5, equity: +8, lowerApproval: +12, middleApproval: +10, upperApproval: +5, eliteApproval: +3, debt: -6 },
        consequence: "Retraining enrollment surges. But older workers struggle. New tech jobs outpace training. A partial but meaningful fix."
      },
      {
        text: "Accelerate AI development — deregulate, fund R&D, let the market sort disruption",
        effects: { economy: +10, equity: -10, eliteApproval: +15, upperApproval: +10, middleApproval: -5, lowerApproval: -15 },
        consequence: "US cements global AI dominance. GDP surges. But income inequality hits a 100-year high. Social unrest grows."
      }
    ]
  },

  // ── YEAR 4 ──────────────────────────────────────────────────────────────
  {
    id: 16, year: 4,
    title: "Election Year: Economic Stimulus",
    situation: "Growth has slowed to 1.2%. You need to energize the economy heading into the election. Treasury gives you one big shot.",
    choices: [
      {
        text: "Direct $2,000 stimulus checks to every American earning under $100K",
        effects: { economy: +8, lowerApproval: +15, middleApproval: +12, upperApproval: +2, eliteApproval: -5, debt: -12 },
        consequence: "Consumer spending jumps 6%. Inflation ticks up slightly. It's popular but critics call it election-year bribery."
      },
      {
        text: "Cut payroll taxes for 2 years — boost take-home pay for all workers",
        effects: { economy: +10, equity: +3, lowerApproval: +10, middleApproval: +12, upperApproval: +8, eliteApproval: +5, debt: -8 },
        consequence: "Every worker sees an immediate raise. Social Security funding takes a hit. Economists debate long-term effects."
      },
      {
        text: "\"Green New Deal\" — $1T in clean energy infrastructure and green jobs",
        effects: { economy: +7, environment: +15, lowerApproval: +12, middleApproval: +8, upperApproval: +3, eliteApproval: -3, debt: -15 },
        consequence: "2 million jobs created in solar, wind, and EV sectors. Energy costs fall over time. Oil states are furious."
      }
    ]
  },
  {
    id: 17, year: 4,
    title: "Student Debt Crisis",
    situation: "$1.7 trillion in student loan debt. A generation of Americans can't buy homes or start families. Universities keep raising tuition.",
    choices: [
      {
        text: "Cancel up to $50,000 in student debt for borrowers earning under $125K",
        effects: { education: +10, economy: +6, equity: +12, lowerApproval: +18, middleApproval: +15, upperApproval: +3, eliteApproval: -8, debt: -20 },
        consequence: "Millions freed from debt. Home buying surges among millennials. Courts challenge the plan. Conservatives call it unfair."
      },
      {
        text: "Free public college going forward — no cancellation of existing debt",
        effects: { education: +15, equity: +8, lowerApproval: +12, middleApproval: +10, upperApproval: +5, eliteApproval: -5, debt: -12 },
        consequence: "Future students cheer. Current borrowers feel abandoned. College enrollment surges. Private universities panic."
      },
      {
        text: "Income-based repayment reform — cap payments at 5% of income, forgive after 10 years",
        effects: { education: +8, economy: +4, equity: +6, lowerApproval: +10, middleApproval: +10, upperApproval: +5, eliteApproval: +2, debt: -6 },
        consequence: "No big wins, no big losses. Borrowers get real relief without the political firestorm. Wonks call it smart policy."
      }
    ]
  },
  {
    id: 18, year: 4,
    title: "Emergency: Pandemic Threat",
    situation: "A new respiratory virus is spreading rapidly. Early projections show it could be worse than COVID. You have a 2-week window to act.",
    choices: [
      {
        text: "Immediate nationwide response — masks, rapid testing, paid sick leave mandate, vaccine fast-track",
        effects: { healthcare: +15, economy: -5, security: +8, lowerApproval: +8, middleApproval: +6, upperApproval: -2, eliteApproval: -5, debt: -8 },
        consequence: "The outbreak is contained in 6 weeks. Deaths are a fraction of projections. Economy dips briefly then recovers."
      },
      {
        text: "Let states decide — provide resources but no federal mandates",
        effects: { healthcare: -5, economy: -3, lowerApproval: -8, middleApproval: -3, upperApproval: +5, eliteApproval: +5 },
        consequence: "A patchwork response. States that act fast do well. Others suffer. Death toll is significant. The economy takes a 3% hit."
      },
      {
        text: "Downplay publicly but mobilize quietly — avoid panic, work behind the scenes",
        effects: { healthcare: -10, economy: -8, security: -5, lowerApproval: -15, middleApproval: -10, upperApproval: -5, eliteApproval: -5 },
        consequence: "The leak gets out. Public trust collapses. The virus spreads unchecked. Historians will judge this harshly."
      }
    ]
  },
  {
    id: 19, year: 4,
    title: "Your Presidential Legacy",
    situation: "With months left in your term, what single bold action defines your presidency's lasting impact?",
    choices: [
      {
        text: "Sign the American Climate & Energy Security Act — net-zero by 2045, legally binding",
        effects: { environment: +20, economy: +3, equity: +5, lowerApproval: +8, middleApproval: +8, upperApproval: +2, eliteApproval: -5 },
        consequence: "The most ambitious climate law in US history. Future generations will thank you. Fossil fuel stocks crater."
      },
      {
        text: "Landmark civil rights expansion — ban discrimination based on income, housing, and criminal history",
        effects: { equity: +20, education: +5, healthcare: +5, lowerApproval: +20, middleApproval: +8, upperApproval: -5, eliteApproval: -10 },
        consequence: "The most significant civil rights legislation in 60 years. Fierce court challenges expected. Communities celebrate."
      },
      {
        text: "Forge a landmark peace treaty — end a decades-long regional conflict through diplomacy",
        effects: { security: +20, economy: +5, lowerApproval: +10, middleApproval: +10, upperApproval: +10, eliteApproval: +10 },
        consequence: "A Nobel Peace Prize nomination follows. Your approval rating hits a new high. History will remember this moment."
      },
      {
        text: "National Broadband & Digital Rights Act — universal internet access and data ownership for all Americans",
        effects: { education: +10, economy: +10, equity: +10, lowerApproval: +12, middleApproval: +10, upperApproval: +5, eliteApproval: -3, debt: -8 },
        consequence: "Rural America finally connected. Digital economy explodes. Tech giants resist. A generational investment in opportunity."
      }
    ]
  },
  {
    id: 20, year: 4,
    title: "Final Days: The Pardon Power",
    situation: "Before you leave (or re-enter) office, thousands of petitions for pardons have crossed your desk. How do you use this executive power?",
    choices: [
      {
        text: "Mass clemency for non-violent drug offenders — pardon 50,000 federal prisoners",
        effects: { equity: +15, security: -3, lowerApproval: +15, middleApproval: +8, upperApproval: -5, eliteApproval: -8 },
        consequence: "50,000 families reunited. Prison populations drop. Some communities celebrate; others fear 'soft on crime' messaging."
      },
      {
        text: "Pardon your political allies who were investigated during your term",
        effects: { equity: -15, security: -5, lowerApproval: -20, middleApproval: -15, upperApproval: -5, eliteApproval: +5 },
        consequence: "A scandal erupts. Historians condemn the action. Your approval rating tanks. Opposition promises investigations."
      },
      {
        text: "Use pardons sparingly — only in clear cases of injustice, reviewed by an independent panel",
        effects: { equity: +8, security: +3, lowerApproval: +5, middleApproval: +8, upperApproval: +5, eliteApproval: +5 },
        consequence: "500 individuals receive carefully considered pardons. The process is praised as a model of fairness and restraint."
      }
    ]
  }
];
