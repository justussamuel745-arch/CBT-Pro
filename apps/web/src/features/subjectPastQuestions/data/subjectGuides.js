/* Long-form study guides for each subject page (keyed by subject slug).
   Written for students, in plain language, and kept apart from the components.
   Section shape: { title, paragraphs?: [], steps?: [{ label, text }], points?: [] }
   Optional per subject: resources: [{ label, href }] where href is SYLLABUS, NOVEL or TOPICS (see the note at the bottom of this file). */

export const SUBJECT_GUIDES = {
  english: {
    sections: [
      {
        title: 'How the Use of English paper is built',
        paragraphs: [
          "Use of English is the only paper every candidate writes, and it is the longest, so its weight in your total is hard to ignore. It does not ask you to recall facts. It asks you to read carefully, spot how words behave in a sentence and hear the sounds of English in your head. That is why the best preparation is regular, active practice rather than rereading notes.",
          "The paper has four strands. Comprehension and summary tests whether you can follow a passage and pick out its main points. Lexis and structure covers synonyms, antonyms, word classes, clause and sentence patterns, concord, question tags, punctuation and spelling, figurative language and idioms. Oral forms covers vowel and consonant sounds, consonant clusters, rhymes and homophones, and word and emphatic stress. Essay writing appears as questions on the types of essay and on how ideas are put together.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Start with the strand that carries the most questions for the least effort: lexis and structure. Concord, question tags and word classes follow fixed rules, so an hour spent on one rule can win you marks in every paper you sit. Keep a notebook of rules and one example sentence for each, and review it every few days.",
          "Treat comprehension as a skill you train, not a topic you finish. Read a short passage every day, such as a newspaper editorial or a page from a novel, and ask yourself what the writer wants you to believe and why. Then move to oral forms. These feel strange on paper, so say every word aloud and mark the stressed syllable before you answer.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'Word classes, concord and question tags. Write five original sentences for each rule.' },
          { label: 'Week 2', text: 'Synonyms, antonyms, figurative language and idioms. Learn ten new words a day and use each in a sentence.' },
          { label: 'Week 3', text: 'Oral forms: vowel sounds, consonant sounds, rhymes and stress. Practise aloud, never silently.' },
          { label: 'Week 4', text: 'Timed comprehension passages and mixed sets of questions. Review every mistake and name the rule behind it.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Choosing the answer that sounds fine in speech instead of the one that follows the rule, especially in concord and tenses.",
          "Reading the passage once and answering from memory instead of going back to the lines the question points to.",
          "Skipping oral forms because they feel unfamiliar. They are some of the quickest marks once you have practised aloud.",
          "Spending too long on a hard comprehension question and leaving the easy lexis questions unanswered.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show you how examiners turn a rule into a question. After each set, sort your wrong answers into strands and fix the weakest strand first. For comprehension, practise with the clock: with 60 questions in the paper, you cannot afford to spend several minutes on one passage.",
          "When you read an explanation, do not stop at the correct option. Say why each wrong option fails. That habit is what lets you handle a question you have never seen.",
        ],
      },
    ],
    resources: [
      { label: 'Reading The Lekki Headmaster? Open the chapter-by-chapter study notes', href: 'NOVEL' },
    ],
  },

  mathematics: {
    sections: [
      {
        title: 'How the Mathematics paper is built',
        paragraphs: [
          "JAMB Mathematics rewards method more than memory. Most questions give you a short problem and four options, and the quickest route to the right one is usually a clean method you have practised many times. The paper follows five sections of the official syllabus: number and numeration, algebra, geometry and trigonometry, calculus, and statistics.",
          "Number and numeration covers number bases, fractions and percentages, indices, logarithms and surds, and sets. Algebra covers polynomials, variation, inequalities, progressions, binary operations, and matrices and determinants. Geometry and trigonometry covers Euclidean geometry, mensuration, loci, coordinate geometry and trigonometry. Calculus covers differentiation, its applications, and integration. Statistics covers representation of data, measures of location and dispersion, permutation and combination, and probability.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Build from the bottom. Indices, fractions and basic algebra appear inside questions on almost every other topic, so a weakness there quietly costs marks everywhere. Once those are solid, move to topics where one method unlocks many questions, such as factorization, simultaneous equations, the sine and cosine rules, and differentiation rules.",
          "For each topic, write a short card with the key formulas and one fully worked example. Cover the working, solve the example again from scratch, and compare. If you cannot reproduce the method without looking, you do not own it yet.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'Number bases, fractions, percentages, indices, logarithms, surds and sets.' },
          { label: 'Week 2', text: 'Polynomials, variation, inequalities, progressions, binary operations and matrices.' },
          { label: 'Week 3', text: 'Euclidean geometry, mensuration, loci, coordinate geometry and trigonometry, including the special angles.' },
          { label: 'Week 4', text: 'Calculus and statistics, then full timed sets mixing every topic.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Skipping steps in your head and making a sign error in the middle of a calculation.",
          "Forgetting to convert units or angle measures before calculating.",
          "Mixing up similar formulas, such as arc length and sector area, or permutation and combination.",
          "Not checking the options. Many answers can be confirmed by substituting a value back into the question.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show which methods JAMB prefers to test and how it dresses them up. Practise by topic first, then by year, then in mixed timed sets. When you get a question wrong, redo it on paper without the explanation in front of you, so the method sticks.",
          "Keep a list of the questions that took you longest, even when you got them right. Speed in Mathematics comes from recognising the shape of a problem quickly, and that list shows you which shapes you still need to practise.",
        ],
      },
    ],
    resources: [{ label: 'Read the full Mathematics syllabus, topic by topic', href: 'SYLLABUS' }],
  },

  physics: {
    sections: [
      {
        title: 'How the Physics paper is built',
        paragraphs: [
          "JAMB Physics mixes short calculations with questions on ideas, diagrams and units. A candidate who only memorises formulas will struggle with the conceptual questions, and a candidate who only reads concepts will lose marks on the numbers. You need both, and the syllabus gives you plenty of time to build them across its main areas.",
          "Mechanics opens the syllabus with measurements and units, scalars and vectors, motion, equilibrium of forces, work, energy and power, friction, simple machines, elasticity and pressure. Heat covers temperature, thermal expansion, gas laws, quantity of heat, change of state and heat transfer. Waves, sound and light cover wave properties, sound, and reflection and refraction. Electricity and magnetism cover electrostatics, capacitors, cells, current electricity, magnetic fields and electromagnetic induction. The syllabus closes with Bohr's theory and introductory electronics.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Learn mechanics first, because its ideas return everywhere. Once you are comfortable with vectors and Newton's laws, work and energy feel natural, and heat and electricity become easier to follow. For each topic, list the formulas, the units of every symbol, and one typical question.",
          "Draw as you study. Ray diagrams, circuit diagrams, force diagrams and velocity-time graphs each carry a question or two. If you can draw them from memory and explain every line, the multiple-choice versions become much easier.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'Measurements, scalars and vectors, motion, equilibrium of forces, work, energy and power.' },
          { label: 'Week 2', text: 'Friction, simple machines, elasticity, pressure, liquids at rest and the heat topics.' },
          { label: 'Week 3', text: 'Waves, sound and light, with ray diagrams for mirrors and lenses.' },
          { label: 'Week 4', text: 'Electricity, magnetism, modern physics and electronics, then timed mixed sets.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Mixing units, for example grams with kilograms or centimetres with metres, inside one calculation.",
          "Treating a vector as a plain number and forgetting direction.",
          "Learning formulas without knowing when each one applies, such as the equations of motion, which only work for constant acceleration.",
          "Misreading a circuit by confusing series and parallel arrangements.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show how often JAMB repeats ideas in new numbers. Solve the same type of question several times with different values until the setup is automatic. After each session, write down the formula you needed and the unit of the answer.",
          "When you review an explanation, check the units line by line. A correct method with a wrong unit loses the same mark as a wrong method.",
        ],
      },
    ],
    resources: [{ label: 'Open the Physics syllabus', href: 'SYLLABUS' }],
  },

  chemistry: {
    sections: [
      {
        title: 'How the Chemistry paper is built',
        paragraphs: [
          "JAMB Chemistry combines facts, reactions and calculations. You are asked to recall properties of substances, to apply rules such as the gas laws, and to work with moles and equations. The syllabus is compact compared with some subjects, which means every topic is likely to appear, so there is little room for gaps.",
          "The topics run from separation of mixtures and purification, chemical combination, the kinetic theory of matter and the gas laws, to atomic structure and bonding. They continue through air, water, solubility and environmental pollution, then acids, bases and salts, oxidation and reduction, electrolysis, energy changes, rates of reaction and chemical equilibria. The syllabus finishes with non-metals, metals and their compounds, organic compounds, and chemistry and industry.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Begin with atomic structure and bonding, because they explain so much of what follows: why substances react, why they conduct, why they dissolve. Next, learn to write and balance equations until it feels routine, since mole calculations and gas volumes rest on balanced equations.",
          "Organise inorganic chemistry by family rather than by single substance. Learn what the members of a group have in common, then the few ways each one differs. For organic chemistry, learn the functional groups and the names that follow from them, and practise drawing structures.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'Separation of mixtures, chemical combination, kinetic theory, gas laws, atomic structure and bonding.' },
          { label: 'Week 2', text: 'Air, water, solubility, pollution, then acids, bases and salts.' },
          { label: 'Week 3', text: 'Redox, electrolysis, energy changes, rates of reaction and equilibria.' },
          { label: 'Week 4', text: 'Non-metals, metals, organic compounds and industry, then mixed timed sets.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Not balancing an equation before using it in a calculation.",
          "Confusing oxidation and reduction. Write the electron movement down each time until it is automatic.",
          "Mixing up the electrodes in electrolysis, which one is the anode and what happens at it.",
          "Learning reactions as lists to memorise instead of grouping them by type.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show which reactions and calculations JAMB returns to. Sort your wrong answers into two piles: facts you did not know and methods you did not apply. Fix the facts with flashcards and the methods with more worked examples.",
          "Calculation questions repeat their shapes. After you solve one, write the pattern in a line, for example the steps for finding a mass from a volume of gas, and practise it again with new numbers.",
        ],
      },
    ],
    resources: [{ label: 'Open the Chemistry syllabus', href: 'SYLLABUS' }],
  },

  biology: {
    sections: [
      {
        title: 'How the Biology paper is built',
        paragraphs: [
          "JAMB Biology is a vocabulary subject and a diagram subject at the same time. You are expected to know precise terms for processes such as nutrition, transport, respiration and excretion, and to read drawings of cells, organs and life cycles. The syllabus is long, so the secret is to organise it well before you try to learn it.",
          "It falls into four areas. Variety of organisms covers the characteristics of living things, cell structure and function, levels of organisation, the main groups of organisms and adaptation. Form and functions is the largest area, covering plant and mammal structure, nutrition, transport, respiration, excretion and more. Ecology covers distribution of organisms, interactions, energy flow, nutrient cycles, Nigerian biomes, soil, and humans and the environment. Heredity and variations covers variation, inheritance, chromosomes, sex determination and evolution.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Start with the cell, because everything else is built on it. Then study form and functions system by system, and for each system ask three questions: what is its job, which organs are involved, and what goes wrong without it. Comparing plants and mammals side by side, for example their transport systems, makes both easier to remember.",
          "Treat diagrams as part of the content. Draw each one from memory, label it, and check against the book. In ecology, tie every idea to a Nigerian example, such as a local biome or a food chain you know, so the terms become pictures. In heredity, practise the crosses until the ratios feel obvious.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'Characteristics of living things, cell structure and function, levels of organisation and the major groups.' },
          { label: 'Week 2', text: 'Form and functions: nutrition, transport and respiration in plants and mammals.' },
          { label: 'Week 3', text: 'Excretion, support, reproduction and coordination, then ecology.' },
          { label: 'Week 4', text: 'Heredity, variation and evolution, then timed mixed sets with diagram practice.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Confusing terms that sound alike. Write a one-line difference for every pair you mix up.",
          "Learning a diagram by looking at it instead of drawing it.",
          "Memorising genetics ratios without understanding the cross that produces them.",
          "Leaving ecology until the end because it feels easy. It carries many questions.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions reveal which terms JAMB likes to test and how it phrases them. After each set, add every term you missed to a flashcard deck and review the deck daily. Because the syllabus is broad, mixed sets are useful early, as they show you which of the four areas needs the most work.",
          "Read the explanation even when you were right. It often adds a detail, such as the exact organ or the process name, that turns a lucky guess into real knowledge.",
        ],
      },
    ],
    resources: [{ label: 'Open the Biology syllabus', href: 'SYLLABUS' }],
  },

  economics: {
    sections: [
      {
        title: 'How the Economics paper is built',
        paragraphs: [
          "Economics asks you to think in a particular way: choices, trade-offs and incentives. The questions are mostly short and conceptual, but they use precise definitions, and a loosely understood term is an easy way to lose a mark. Many questions also use Nigerian examples, so keep the real economy in mind as you study.",
          "The syllabus starts with economics as a science, economic systems and the methods and tools of analysis. The core of microeconomics follows: demand, consumer behaviour, supply, price determination, production, costs and revenue, and market structures. Then come national income, money and inflation, financial institutions and public finance. It continues with economic growth and development, agriculture, industry, natural resources, business organisations and population. It ends with international trade, international economic organisations, and factors of production and their theories.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Learn the demand and supply block thoroughly and slowly. It underpins price determination, market structures and a good share of the later topics. Draw the curves yourself and practise shifting them, so you can say what moves demand and what moves quantity demanded.",
          "For the Nigerian economy topics, build short notes with a definition, a cause, an effect and one local example for each issue. For national income and money, practise the simple calculations and learn the differences between measures, such as GDP and GNP, which are easy to confuse.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'Basic concepts, economic systems, demand, consumer behaviour and supply.' },
          { label: 'Week 2', text: 'Price determination, production, costs and revenue, and market structures.' },
          { label: 'Week 3', text: 'National income, money and inflation, financial institutions and public finance.' },
          { label: 'Week 4', text: 'Development, Nigerian sectors, population and international trade, then timed mixed sets.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Mixing up a change in demand with a change in quantity demanded.",
          "Memorising definitions without being able to give an example.",
          "Confusing similar measures, such as average and marginal cost.",
          "Ignoring the Nigerian topics because they look like general knowledge. They are tested with specific terms.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show which definitions and diagrams recur. Keep a glossary of every term you hit, with a one-line meaning in your own words. Practise topic by topic until you are consistent, then move to mixed sets to build speed.",
          "When you get a calculation wrong, write the formula next to the worked answer. Economics calculations are short, and the formula is usually the whole difficulty.",
        ],
      },
    ],
    resources: [{ label: 'Open the Economics syllabus', href: 'SYLLABUS' }],
  },

  government: {
    sections: [
      {
        title: 'How the Government paper is built',
        paragraphs: [
          "Government covers political ideas and political institutions, and it leans heavily on Nigerian history and practice. The questions test definitions, comparisons between systems, and detailed knowledge of events, constitutions and leaders. Because the syllabus is broad, the key skill is organisation: knowing which topic every fact belongs to.",
          "The first part covers basic concepts such as power, authority, legitimacy and sovereignty, forms and systems of government, arms of government, political ideologies, constitutions, democratic principles, citizenship, elections, parties, pressure groups, public opinion and the civil service. The second part covers Nigeria: pre-colonial politics, colonial administration, decolonisation, constitutional development and the post-independence republics, federalism, public corporations, local government and the military. The last part covers foreign policy and Nigeria in international organisations.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Study the concepts first, with one clear example from Nigeria for each. Then build a timeline of constitutions, from the 1922 Clifford Constitution to the present, with the main change each one introduced. A timeline turns a long list of dates and names into a story that is easier to recall.",
          "Use comparison tables for pairs that JAMB loves to contrast: unitary and federal, presidential and parliamentary, pressure groups and political parties, direct and indirect rule. Writing the differences in two columns is more effective than rereading paragraphs.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'Basic concepts, forms and systems of government, arms of government, ideologies and the constitution.' },
          { label: 'Week 2', text: 'Democratic principles, citizenship, elections, parties, pressure groups, public opinion and the civil service.' },
          { label: 'Week 3', text: 'Pre-colonial and colonial Nigeria, nationalism and constitutional development, then the republics.' },
          { label: 'Week 4', text: 'Federalism, local government, the military, foreign policy and international organisations, then timed sets.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Mixing up constitutions and their dates because they were learned as a list.",
          "Confusing similar terms, such as authority and power, or nation and state.",
          "Skipping foreign policy and international organisations because they are at the end of the syllabus.",
          "Learning leaders and parties by name only, without what they did.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show how JAMB phrases definitions and how it repeats Nigerian events. Practise by topic, and add every missed fact to your timeline or comparison table so your notes improve with each session.",
          "Read the explanation to see why the other options are wrong. In Government, wrong options are often true facts that belong to a different topic, and spotting that is a skill you can train.",
        ],
      },
    ],
    resources: [{ label: 'Open the Government syllabus', href: 'SYLLABUS' }],
  },

  literature: {
    sections: [
      {
        title: 'How the Literature in English paper is built',
        paragraphs: [
          "Literature in English tests two things: your knowledge of how literature works and your reading of the prescribed texts. You are expected to recognise genres and devices, to interpret theme, plot, setting and character, and to respond to passages you have not seen before.",
          "The syllabus covers drama, prose and poetry. Drama includes types such as tragedy, comedy and farce, and techniques such as characterisation, dialogue, flashback and soliloquy. Prose includes fiction and non-fiction, narrative techniques such as point of view and characterisation, and textual analysis. Poetry includes forms such as the sonnet, ode and elegy and devices such as imagery, sound and diction. There are also general literary terms, literary appreciation of unseen passages, and the prescribed texts.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Learn the terms first, because they are the language of every question. Make a short entry for each term with a definition and one example from a text you know. Then work through each prescribed text: a short summary, the main characters, the themes, and two or three key scenes you can discuss with detail.",
          "For unseen passages, practise a simple routine. Read once for sense, then ask who is speaking, what is the mood, and which device creates it. With poetry, read aloud, since rhythm and sound are easier to hear than to see.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'Literary terms and the types and techniques of drama.' },
          { label: 'Week 2', text: 'Prose: types, narrative techniques and textual analysis of your prescribed prose texts.' },
          { label: 'Week 3', text: 'Poetry: forms and devices, then the prescribed poetry and drama texts.' },
          { label: 'Week 4', text: 'Unseen passages and timed mixed sets across drama, prose and poetry.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Reading summaries instead of the texts, then missing questions that depend on a specific scene or line.",
          "Confusing similar terms, such as irony and satire, or metaphor and simile.",
          "Answering about the author's life when the question asks about the text.",
          "Ignoring the unseen passage questions because there is nothing to memorise.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show how a term or a text is turned into a question. After each set, return to the passage or text that caught you out and find the line that proves the correct answer. That habit builds the close reading the paper rewards.",
          "Keep a running list of the devices you struggle to identify, and look for them in everything you read, even outside your set texts.",
        ],
      },
    ],
    resources: [{ label: 'Open the Literature in English syllabus', href: 'SYLLABUS' }],
  },

  geography: {
    sections: [
      {
        title: 'How the Geography paper is built',
        paragraphs: [
          "Geography joins knowledge of the earth with practical skills. Some questions ask for facts about landforms, climate or people. Others ask you to read a map, use a scale or work out a bearing. Candidates who practise the skills as well as the facts do best.",
          "The syllabus opens with practical geography: maps, scale and measurement of distances, map reading and interpretation, statistical data, elementary surveying and geographic information systems. Physical geography follows, covering the earth as a planet, its structure and rocks, volcanism and earthquakes, denudation processes in the tropics, water bodies, weather and climate, vegetation and soil. Next come environmental resources, interaction, hazards and conservation. Human and economic geography covers population, settlement and selected economic activities, and the syllabus closes with a broad outline of Nigeria, economic and human geography, and ECOWAS.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Learn physical geography as a chain of processes: what causes a feature, how it forms, and what it looks like. Weathering, erosion, mass movement and deposition are easier to remember as a story than as four definitions. Sketch each landform from memory and label it.",
          "For map work, practise with real topographic maps. Measure distances with a scale, convert scales, find bearings, draw profiles and describe relief. For the Nigeria and ECOWAS topics, build a one-page summary for each area: relief, climate, vegetation, resources and main economic activities.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'Maps, scale, bearings, map reading, statistics, surveying and GIS.' },
          { label: 'Week 2', text: 'The earth as a planet, its structure and rocks, volcanism and earthquakes, denudation and water bodies.' },
          { label: 'Week 3', text: 'Weather and climate, vegetation, soil and the environmental topics.' },
          { label: 'Week 4', text: 'Population, settlement, economic activities, Nigeria and ECOWAS, then timed mixed sets.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Confusing weather with climate, or weathering with erosion.",
          "Reading a scale wrongly and giving distances that are off by a factor of ten.",
          "Mixing up the direction of bearings, especially when working backwards.",
          "Learning landforms from text only, without sketching them.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show the balance between theory and practical skills. Work the map and scale questions slowly at first, then time yourself. For facts-based questions, note every one you miss on a card and review the cards often.",
          "Read the explanation for the question you answered correctly by luck as well. Geography questions often hide a small trap, such as a word like not, and the explanation shows where it was.",
        ],
      },
    ],
    resources: [{ label: 'Open the Geography syllabus', href: 'SYLLABUS' }],
  },

  crk: {
    sections: [
      {
        title: 'How the Christian Religious Knowledge paper is built',
        paragraphs: [
          "Christian Religious Knowledge is a reading subject. The questions come directly from the Bible, so the more closely you have read the passages on the syllabus, the more comfortable you will be. The paper asks who did something, where, why, and what lesson it teaches.",
          "The syllabus is organised by theme rather than by book. The Old Testament themes include the sovereignty of God, the covenant, leadership qualities (Joseph, Moses, Joshua and the judges), divine providence, parental responsibility, obedience and disobedience, the life of David, decision-making, greed and its effects, and the prophets' messages to Judah and Nineveh. The New Testament themes cover the birth, baptism, temptation and ministry of Jesus, his miracles and parables, the Sermon on the Mount, the last week of his life, his death and resurrection, the early church and the mission to the Gentiles. The syllabus ends with Christian living: love, forgiveness, humility, giving, civic responsibility and the second coming of Christ.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Read the passages themselves, not only summaries. For each theme, write a short note with the main characters, the setting, the key events in order, and the lesson. The lesson is what many questions ask for, so never skip it.",
          "Because the syllabus is built on themes, compare stories that share one. Obedience, leadership and forgiveness each appear in several passages. When you can say how two characters show the same quality, or fail to, you can answer a question however it is worded.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'The sovereignty of God, the covenant, leadership qualities, divine providence and parental responsibility.' },
          { label: 'Week 2', text: 'Obedience and disobedience, David, decision-making, greed, and the messages of the prophets.' },
          { label: 'Week 3', text: 'The birth, baptism, temptation and ministry of Jesus, the miracles, the parables and the Sermon on the Mount.' },
          { label: 'Week 4', text: 'The last week of Jesus, the early church, the mission to the Gentiles and Christian living, then timed mixed sets.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Mixing up characters with similar stories or names.",
          "Learning events in the wrong order, which makes cause and effect questions hard.",
          "Giving the event but forgetting the lesson or the reference the question wants.",
          "Treating the Christian living themes as obvious and not studying them.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show which passages and lessons come up again and again. After each set, open the Bible at the passage you missed and read it through, instead of only reading the answer. That one habit turns a lost mark into lasting knowledge.",
          "Keep a short list of the characters and events you mix up, and review it just before each practice session.",
        ],
      },
    ],
    resources: [{ label: 'Open the CRK syllabus', href: 'SYLLABUS' }],
  },

  irk: {
    sections: [
      {
        title: 'How the Islamic Religious Knowledge paper is built',
        paragraphs: [
          "Islamic Religious Knowledge draws on the Qur'an, the Hadith and Islamic history and practice. The questions test whether you know the sources, the core beliefs, the acts of worship, and the life and lessons of the Prophet (SAW) and the early community. Precision matters, especially with terms, names and the order of events.",
          "The syllabus begins with the Qur'an: its revelation, preservation, importance and authenticity, Tafsir, Tajwid and set Arabic texts. It then covers the Hadith and the moral lessons of the Qur'an and Hadith. Next come Tawhid, Shirk and the articles of faith, followed by Ibadat, including Taharah, Salah, Zakah, Sawm, Hajj and Jihad. Family law covers marriage, divorce, inheritance and custody, and the syllabus continues with the Islamic economic and political systems, pre-Islamic Arabia, the life of the Prophet (SAW), the Rightly Guided Caliphs, Islam in Africa and West Africa, and the contributions of Islam to education.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Learn the foundations first: Tawhid, the articles of faith and the pillars of worship. They are short, they appear in many forms, and they explain much of the rest of the syllabus. Then move to the Qur'an and Hadith topics, noting the lesson of each passage you study.",
          "For history, build a timeline from pre-Islamic Arabia through the life of the Prophet (SAW) to the Rightly Guided Caliphs, with one event and one lesson for each. For worship and law, write a short step-by-step note and a list of key terms in Arabic and English, so you recognise either form in a question.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'The revelation, preservation and authenticity of the Qur\'an, Tafsir and Tajwid.' },
          { label: 'Week 2', text: 'The Hadith, moral lessons, Tawhid, Shirk and the articles of faith.' },
          { label: 'Week 3', text: 'Ibadat, marriage, divorce, inheritance, the sources of law and the economic and political systems.' },
          { label: 'Week 4', text: 'Pre-Islamic Arabia, the life of the Prophet (SAW), the Caliphs, Islam in Africa and education, then timed mixed sets.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Mixing the order of events in the early history of Islam.",
          "Confusing similar Arabic terms because they were never written out.",
          "Remembering the story of a passage but not its lesson.",
          "Skipping Islam in West Africa and the contributions of Islam to education because they feel less central.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show how the same teachings are asked in different ways. After each set, review the explanation for every wrong answer and add the term or event to your timeline or glossary.",
          "Practise by topic until your score is steady, then move to mixed sets to build the speed you will need in the real examination.",
        ],
      },
    ],
    resources: [{ label: 'See practice questions by topic below', href: 'TOPICS' }],
  },

  history: {
    sections: [
      {
        title: 'How the History paper is built',
        paragraphs: [
          "History is about cause, consequence and change over time, not only dates. JAMB questions ask who, when, where and why, and many of them test whether you can link an event to the situation that produced it. A clear timeline and a habit of asking why will serve you better than raw memorisation.",
          "The syllabus has two broad parts. The first is the history of Nigeria: the land and peoples, early centres of civilisation, the formation of states, trade, external influences, the Sokoto Caliphate, Kanem-Borno and the Yoruba, Benin, Nupe, Igbo and Efik peoples. It continues through European penetration, colonial rule and the amalgamation of 1914, nationalism and independence, the First Republic, the civil war, successive regimes, and Nigeria in international organisations. The second part is the history of Africa in the nineteenth and twentieth centuries, including Islamic reform movements, Egypt, the Mahdiya, the Mfecane and the Great Trek, the new imperialism, decolonisation, apartheid and the problems of nation-building.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Build a master timeline first, and add to it as you study each topic. Place the early states and trade networks, then the Atlantic slave trade, then colonisation, nationalism and independence, then the republics and regimes. When you can see the shape of the story, individual facts have a place to live.",
          "For each major event, write a short note answering four questions: what happened, who was involved, what caused it, and what changed afterwards. Those four answers cover most of what JAMB asks. Keep the Nigerian and African parts on separate timelines, then look for links between them.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'The land and peoples, early centres of civilisation, the formation of states, trade and external influences.' },
          { label: 'Week 2', text: 'The Sokoto Caliphate, Kanem-Borno, the Yoruba, Benin, Nupe, Igbo and Efik peoples, and European penetration.' },
          { label: 'Week 3', text: 'Colonial rule, the amalgamation, nationalism and independence, the republics, the civil war and the regimes.' },
          { label: 'Week 4', text: 'The African topics, from Islamic reform movements to apartheid and nation-building, then timed mixed sets.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Memorising dates without the events around them, so a changed wording confuses you.",
          "Mixing up leaders, kingdoms or regimes with similar names.",
          "Ignoring cause and effect and studying events as isolated facts.",
          "Skipping the African history topics because they sit apart from the Nigerian ones.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show how the same period is approached from different angles. After each set, place every event you missed on your timeline and note what led to it.",
          "Compare similar events when you review, for example two kingdoms or two regimes, and write the differences down. JAMB often builds wrong options out of the right facts from the wrong place.",
        ],
      },
    ],
    resources: [{ label: 'See practice questions by topic below', href: 'TOPICS' }],
  },

  accounting: {
    sections: [
      {
        title: 'How the Accounting paper is built',
        paragraphs: [
          "Accounting is a numbers subject with its own language. Some questions test definitions, principles and ethics, while many ask you to prepare or correct a ledger, a trial balance or a set of final accounts. Candidates who practise the calculations on paper do far better than those who only read.",
          "The syllabus begins with the nature and significance of book keeping and accounting, then the principles of double entry: source documents, books of original entry, the accounting equation, the ledger, the trial balance and the correction of errors. It continues with ethics in accounting, cash books, bank reconciliation, the final accounts of a sole trader with their adjustments, stock valuation, control accounts, and incomplete records. Later topics cover manufacturing accounts, not-for-profit organisations, departmental and branch accounts, joint ventures, partnerships, an introduction to company accounts, public sector accounting and information technology in accounting.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Master the double-entry system first, because everything else grows from it. For every transaction, say aloud which account is debited, which is credited, and why. Once that feels automatic, the trial balance and final accounts follow naturally.",
          "Practise each statement from a blank page. Write out the format, then fill it in. If your trial balance does not balance, hunt for the error systematically instead of guessing, since that is exactly the skill the paper rewards. Learn the adjustments, such as accruals, prepayments and depreciation, as a small set of reliable steps.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'The nature of accounting, double entry, books of original entry, the ledger and the trial balance.' },
          { label: 'Week 2', text: 'Errors and suspense accounts, cash books, bank reconciliation, control accounts and stock valuation.' },
          { label: 'Week 3', text: 'Final accounts of a sole trader with adjustments, incomplete records and manufacturing accounts.' },
          { label: 'Week 4', text: 'Not-for-profit, departmental, branch, partnership and company accounts, then timed mixed sets.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Debiting when you should credit, usually because the entry was not reasoned through.",
          "Forgetting the adjustment for accruals and prepayments when preparing final accounts.",
          "Mixing the formats of different statements, such as an income statement and a statement of financial position.",
          "Rushing arithmetic and giving up marks on a correct method.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show which entries and statements recur. Rework every calculation you get wrong on paper, with the explanation closed, and check your working line by line. Accounting skill comes from repeated practice with new numbers.",
          "Time yourself on calculation questions once you are accurate. A correct answer that takes several minutes costs you elsewhere in the paper.",
        ],
      },
    ],
    resources: [{ label: 'Open the Accounting syllabus', href: 'SYLLABUS' }],
  },

  commerce: {
    sections: [
      {
        title: 'How the Commerce paper is built',
        paragraphs: [
          "Commerce is the study of how goods and services reach the people who need them. The paper is mostly definitions, functions and distinctions, with a few calculations. Its strength as a subject is that it matches real life: you have seen shops, banks, insurance, transport and advertising, so you can anchor each topic to something you know.",
          "The syllabus starts with the meaning and scope of commerce, occupation and production. It then covers trade (retail, wholesale and foreign), the purchase and sale of goods with their documents and terms, and the large group of aids to trade: advertising, banking, communication, insurance, tourism, transportation and warehousing. Business units, financing business, trade associations, money and the stock exchange follow. The later topics cover elements of business management and marketing, the legal aspects of business, information and communication technology, and the business environment and social responsibility.",
        ],
      },
      {
        title: 'How to work through the syllabus',
        paragraphs: [
          "Study by function. For each institution, such as a bank, an insurer or a wholesaler, write down what it does, who uses it, and what would be harder without it. This makes definitions meaningful and gives you the answer to many why questions.",
          "Make comparison tables for the groups JAMB likes to contrast: sole proprietorship, partnership, limited liability companies and cooperative societies; retailers and wholesalers; and the types of insurance and bank. For documents, learn the order in which they appear in a transaction, from enquiry to receipt, and what each one proves.",
        ],
      },
      {
        title: 'A four-week revision plan',
        steps: [
          { label: 'Week 1', text: 'Commerce, occupation, production and trade: retail, wholesale and foreign.' },
          { label: 'Week 2', text: 'The purchase and sale of goods, documents, terms of trade and payment, then advertising and banking.' },
          { label: 'Week 3', text: 'Communication, insurance, tourism, transportation, warehousing, business units and financing business.' },
          { label: 'Week 4', text: 'Money, the stock exchange, management, marketing, legal aspects and ICT, then timed mixed sets.' },
        ],
      },
      {
        title: 'Mistakes that cost marks',
        points: [
          "Confusing similar business units, such as a partnership and a cooperative society.",
          "Mixing up documents like an invoice, a receipt and a debit note.",
          "Memorising definitions without examples, so a reworded question looks unfamiliar.",
          "Treating insurance principles as one list instead of learning what each one means.",
        ],
      },
      {
        title: 'Using past questions well',
        paragraphs: [
          "Past questions show how often JAMB repeats definitions and distinctions. After each set, add every mistake to your comparison tables, so the same confusion does not catch you twice.",
          "Because Commerce is so connected to daily life, try explaining each answer to a friend. If you cannot say why an option is wrong in plain words, revisit that topic.",
        ],
      },
    ],
    resources: [{ label: 'Open the Commerce syllabus', href: 'SYLLABUS' }],
  },
}

/* Where each "resources" placeholder points: SYLLABUS opens the subject's syllabus page on the app,
   NOVEL opens the novel notes, TOPICS jumps to the practice-by-topic section of the same page. */
export const GUIDE_LINK_KINDS = ['SYLLABUS', 'NOVEL', 'TOPICS']
