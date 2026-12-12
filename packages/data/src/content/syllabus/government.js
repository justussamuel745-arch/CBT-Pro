export const government = {
  slug: 'government',
  subject: 'Government',
  pdfUrl: '/syllabus/Government.pdf',

  generalObjectives: {
    intro:
      'The aim of the Unified Tertiary Matriculation Examination (UTME) syllabus in Government is to prepare the candidates for the Board’s examination. It is designed to test their knowledge in Government, with a view to determining their suitability for placement in institutions of higher learning in Nigeria. These objectives are to:',
    aims: [
      'appreciate the meaning of Government;',
      'analyse the framework and specify the institutions of Government;',
      'appreciate the basic principles of democratic governance and their application in Nigeria;',
      'explain the concept of citizenship and define the duties and obligations of a citizen;',
      'appreciate the process of political development in Nigeria;',
      'evaluate the political development and problems of governance in Nigeria;',
      'understand the determinants and dynamics of foreign policy as they relate to Nigeria;',
      'assess the role of Nigeria as a member of the international community and the workings of international organizations.',
    ],
  },

  sections: [
    // PART 1: ELEMENTS OF GOVERNMENT
    {
      id: 'basic-concepts-in-government',
      numeral: 'I.1',
      title: 'Basic Concepts in Government',
      topics: [
        {
          title: 'Basic Concepts in Government',
          contents: [
            'power, authority, legitimacy, sovereignty;',
            'society, state, nation, nation-state;',
            'political processes: political socialization, political participation, political culture.',
          ],
          objectives: [
            'identify the fundamental concepts in governance;',
            'analyse various political processes.',
          ],
        },
      ],
    },
    {
      id: 'forms-of-government',
      numeral: 'I.2',
      title: 'Forms of Government',
      topics: [
        {
          title: 'Forms of Government',
          contents: [
            'monarchy, aristocracy, oligarchy, autocracy, republicanism, democracy – definitions, features, merits and demerits.',
          ],
          objectives: ['distinguish between different forms of government.'],
        },
      ],
    },
    {
      id: 'arms-of-government',
      numeral: 'I.3',
      title: 'Arms of Government',
      topics: [
        {
          title: 'Arms of Government',
          contents: [
            'the legislature – types, structure, functions, powers;',
            'the executive – types, functions, powers;',
            'the judiciary – functions, powers, components;',
            'their relationships.',
          ],
          objectives: [
            'identify the duties and obligations of the various arms of government and their agencies;',
            'relate each arm to its functions;',
            'appreciate how these arms interrelates.',
          ],
        },
      ],
    },
    {
      id: 'structures-of-governance',
      numeral: 'I.4',
      title: 'Structures of Governance',
      topics: [
        {
          title: 'Structures of Governance',
          contents: [
            'unitary – features, reasons for adoption, merits and demerits;',
            'federal – features, reasons for adoption, merits and demerits;',
            'confederal – features, reasons for adoption, merits and demerits.',
          ],
          objectives: ['compare the various political structures of governance.'],
        },
      ],
    },
    {
      id: 'systems-of-governance',
      numeral: 'I.5',
      title: 'Systems of Governance',
      topics: [
        {
          title: 'Systems of Governance',
          contents: ['presidential, parliamentary and monarchical.'],
          objectives: ['distinguish between the different systems of governance.'],
        },
      ],
    },
    {
      id: 'political-ideologies',
      numeral: 'I.6',
      title: 'Political Ideologies',
      topics: [
        {
          title: 'Political Ideologies',
          contents: [
            'communalism, feudalism, capitalism, socialism, communism, totalitarianism, fascism, nazism.',
          ],
          objectives: [
            'differentiate between the major political ideologies;',
            'contrast their modes of production.',
          ],
        },
      ],
    },
    {
      id: 'constitution',
      numeral: 'I.7',
      title: 'Constitution',
      topics: [
        {
          title: 'Constitution',
          contents: [
            'meaning, sources, functions;',
            'types – written, unwritten, rigid and flexible.',
          ],
          objectives: [
            'define and identify sources and functions of constitutions;',
            'compare the nature of constitutions.',
          ],
        },
      ],
    },
    {
      id: 'principles-of-democratic-government',
      numeral: 'I.8',
      title: 'Principles of Democratic Government',
      topics: [
        {
          title: 'Principles of Democratic Government',
          contents: [
            'ethics and accountability in public office;',
            'separation of power;',
            'checks and balances;',
            'individual and collective responsibility;',
            'constitutionalism;',
            'rule of law;',
            'representative government.',
          ],
          objectives: [
            'identify the principles of democratic government;',
            'determine the application of these principles.',
          ],
        },
      ],
    },
    {
      id: 'processes-of-legislation',
      numeral: 'I.9',
      title: 'Processes of Legislation',
      topics: [
        {
          title: 'Processes of Legislation',
          contents: [
            'legislative enactments – acts, edicts, bye-laws, delegated legislation, decrees.',
          ],
          objectives: ['analyse the processes involved in the making of laws.'],
        },
      ],
    },
    {
      id: 'citizenship',
      numeral: 'I.10',
      title: 'Citizenship',
      topics: [
        {
          title: 'Citizenship',
          contents: [
            'meaning, types;',
            'citizenship rights;',
            'dual citizenship, renunciation, deprivation;',
            'duties and obligations of citizens;',
            'duties and obligations of the state.',
          ],
          objectives: [
            'differentiate between the various methods of acquiring citizenship;',
            'specify the rights and responsibilities of a citizen;',
            'assess the obligations of the state.',
          ],
        },
      ],
    },
    {
      id: 'the-electoral-process',
      numeral: 'I.11',
      title: 'The Electoral Process',
      topics: [
        {
          title: 'The Electoral Process',
          contents: [
            'suffrage – evolution, types;',
            'election – types, ingredients of free and fair election;',
            'electoral system – types, advantages and disadvantages of each;',
            'electoral commission – functions, problems.',
          ],
          objectives: [
            'distinguish the different types of franchise;',
            'identify and explain the types of electoral systems;',
            'analyse the various electoral processes.',
          ],
        },
      ],
    },
    {
      id: 'political-parties-and-party-systems',
      numeral: 'I.12',
      title: 'Political Parties and Party Systems',
      topics: [
        {
          title: 'Political Parties and Party Systems',
          contents: [
            'political parties – definition, organization, functions;',
            'party systems – definition, organization, functions.',
          ],
          objectives: [
            'assess the role of political parties;',
            'distinguish between types of party systems.',
          ],
        },
      ],
    },
    {
      id: 'pressure-groups',
      numeral: 'I.13',
      title: 'Pressure Groups',
      topics: [
        {
          title: 'Pressure Groups',
          contents: [
            'definition, types, functions and modes of operation;',
            'differences between pressure groups and political parties.',
          ],
          objectives: [
            'evaluate the functions and the modus operandi of pressure groups;',
            'distinguish between pressure groups and political parties.',
          ],
        },
      ],
    },
    {
      id: 'public-opinion',
      numeral: 'I.14',
      title: 'Public Opinion',
      topics: [
        {
          title: 'Public Opinion',
          contents: ['meaning, formation and measurement;', 'functions and limitations.'],
          objectives: [
            'compare methods of assessing public opinion;',
            'assess the functions of public opinion;',
            'analyse the limitations of public opinion.',
          ],
        },
      ],
    },
    {
      id: 'the-civil-service',
      numeral: 'I.15',
      title: 'The Civil Service',
      topics: [
        {
          title: 'The Civil Service',
          contents: [
            'definition, characteristics, functions, structure, control and problems.',
          ],
          objectives: ['analyse the significance of civil service in governance.'],
        },
      ],
    },

    // PART II: POLITICAL DEVELOPMENT IN NIGERIA
    {
      id: 'pre-colonial-polities',
      numeral: 'II.1',
      title: 'Pre – colonial Polities',
      topics: [
        {
          title: 'Pre – colonial Polities',
          contents: [
            'pre-jihad Hausa/Fulani Emirate, Tiv, Igbo, Yoruba;',
            'their structural organization;',
            'the functions of their various political institutions.',
          ],
          objectives: [
            'appreciate the effectiveness of the pre-colonial political systems;',
            'compare pre-colonial systems of governance.',
          ],
        },
      ],
    },
    {
      id: 'imperialist-penetration',
      numeral: 'II.2',
      title: 'Imperialist Penetration',
      topics: [
        {
          title: 'Imperialist Penetration',
          contents: [
            'the British process of acquisition – trade, missionary activities, company rule, crown colony, protectorate;',
            'the British colonial administrative policy – direct and indirect rule;',
            'the French colonial administrative policy – assimilation and association;',
            'impact of British colonial rule – economic, political, socio-cultural;',
            'comparison of British and French colonial administration.',
          ],
          objectives: [
            'trace the processes of imperialist penetration;',
            'assess the impact of British and French policies;',
            'distinguish between British and French colonial practices.',
          ],
        },
      ],
    },
    {
      id: 'process-of-decolonization',
      numeral: 'II.3',
      title: 'Process of Decolonization',
      topics: [
        {
          title: 'Process of Decolonization',
          contents: [
            'nationalism – meaning, types;',
            'nationalist movements – emergence, goals, strategies;',
            'nationalist leaders – Herbert Macaulay, Nnamdi Azikiwe, Obafemi Awolowo, Ahmadu Bello, Ladipo Solanke, Aminu Kano, J. S. Tarka, Tafawa Balewa and others;',
            'emergence of nationalist parties;',
            'influence of external factors.',
          ],
          objectives: [
            'evaluate the process of decolonization;',
            'assess the roles of nationalist leaders and parties;',
            'assess the impact of external forces and ideas (Pan-Africanism, Back-to-Africa Movements, Second World War etc).',
          ],
        },
      ],
    },
    {
      id: 'constitutional-development-in-nigeria',
      numeral: 'II.4',
      title: 'Constitutional Development in Nigeria',
      topics: [
        {
          title: 'Constitutional Development in Nigeria',
          contents: [
            'Hugh Clifford Constitution (1922);',
            'Arthur Richards Constitution (1946);',
            'John Macpherson Constitution (1951);',
            'Oliver Lyttleton Constitution (1954);',
            'Independence Constitution (1960);',
            'their features, merits and demerits.',
          ],
          objectives: ['compare the various constitutional developments.'],
        },
      ],
    },
    {
      id: 'post-independence-constitutions',
      numeral: 'II.5',
      title: 'Post – Independence Constitutions',
      topics: [
        {
          title: 'Post – Independence Constitutions',
          contents: [
            '1963, 1979, 1989 and 1999 – characteristics and shortcomings.',
          ],
          objectives: ['assess the workings of the various constitutions.'],
        },
      ],
    },
    {
      id: 'institutions-of-government-in-post-independence-nigeria',
      numeral: 'II.6',
      title: 'Institutions of Government in the Post – Independence Nigeria',
      topics: [
        {
          title: 'Institutions of Government in the Post – Independence Nigeria',
          contents: [
            'the legislative – structures, functions and workings;',
            'the executive – structure, functions and workings;',
            'the judiciary – structure, functions and workings.',
          ],
          objectives: [
            'evaluate the operations of the arms of government and their agencies, e.g. the civil service, armed forces, police, courts and others.',
          ],
        },
      ],
    },
    {
      id: 'public-commissions',
      numeral: 'II.7',
      title: 'Public Commissions Established by the 1979 and Subsequent Constitutions',
      topics: [
        {
          title: 'Public Commissions Established by the 1979 and Subsequent Constitutions',
          contents: [
            'the Civil Service Commission, the Public Complaints Commission, Electoral Commissions, National Boundary Commission and others – objectives, functions and problems.',
          ],
          objectives: [
            'evaluate the operations of public commissions;',
            'assess the problems of the Public Commissions and their constraints.',
          ],
        },
      ],
    },
    {
      id: 'political-parties-and-party-politics-in-post-independence-nigeria',
      numeral: 'II.8',
      title: 'Political Parties and Party Politics in Post-Independence Nigeria',
      topics: [
        {
          title: 'Political Parties and Party Politics in Post-Independence Nigeria',
          contents: [
            'First Republic;',
            'Second Republic;',
            'Third Republic;',
            'Fourth Republic;',
            'evolution, membership spread, structure, etc.',
          ],
          objectives: [
            'contrast political processes in the republics;',
            'evaluate the ideologies, structure and composition of the political parties.',
          ],
        },
      ],
    },
    {
      id: 'structure-and-workings-of-nigerian-federalism',
      numeral: 'II.9',
      title: 'The Structure and Workings of Nigerian Federalism',
      topics: [
        {
          title: 'The Structure and Workings of Nigerian Federalism',
          contents: [
            'rationale for a federal system;',
            'tiers of government and their relationship;',
            'creation of states – 1963, 1967, 1976, 1987, 1991, 1996;',
            'problems of Nigerian federalism – census, revenue allocation, conflicts etc.; solutions, e.g. the Federal character, etc.',
          ],
          objectives: [
            'examine the workings of Nigerian federalism;',
            'identify its problems;',
            'evaluate the corrective measures to be adopted.',
          ],
        },
      ],
    },
    {
      id: 'public-corporations-and-parastatals',
      numeral: 'II.10',
      title: 'Public Corporations and Parastatals',
      topics: [
        {
          title: 'Public Corporations and Parastatals',
          contents: [
            'definition, types, purpose and functions;',
            'finance, control and problems;',
            'deregulation, privatization and commercialization – objectives, features, merits and demerits;',
            'comparison between public corporations and parastatals.',
          ],
          objectives: [
            'examine the operations of public corporations and parastatals;',
            'identify the processes involved in privatization and commercialization;',
            'assess the economic importance of privatization and commercialization.',
          ],
        },
      ],
    },
    {
      id: 'local-government',
      numeral: 'II.11',
      title: 'Local Government',
      topics: [
        {
          title: 'Local Government',
          contents: [
            'local government administration prior to 1976;',
            'features of local government reforms (1976, 1989) – structure, functions, finance and inter-governmental relations;',
            'traditional rulers and local governments;',
            'problems of local government administration in Nigeria.',
          ],
          objectives: [
            'trace the evolution and structure of local government;',
            'identify the major problems faced by local governments.',
          ],
        },
      ],
    },
    {
      id: 'the-military-in-nigerian-politics',
      numeral: 'II.12',
      title: 'The Military in Nigerian Politics',
      topics: [
        {
          title: 'The Military in Nigerian Politics',
          contents: [
            'factors that led to military intervention;',
            'structure of military regimes;',
            'impact of military rule – political, e.g. creation of states, introduction of unitary system (Unification Decree No. 34) etc.; economic, e.g. SAP, etc.;',
            'processes of military disengagement.',
          ],
          objectives: [
            'evaluate the reasons given for military intervention;',
            'assess the achievements of military rule;',
            'determine the conditions that necessitated withdrawal from governance.',
          ],
        },
      ],
    },

    // PART III: FOREIGN POLICY AND NIGERIA'S RELATIONSHIP WITH THE INTERNATIONAL COMMUNITY
    {
      id: 'foreign-policy',
      numeral: 'III.1',
      title: 'Foreign Policy',
      topics: [
        {
          title: 'Foreign Policy',
          contents: [
            'definition, purpose, determining factors;',
            'formulation and implementation.',
          ],
          objectives: [
            'define foreign policy, identify and explain its determinants.',
          ],
        },
      ],
    },
    {
      id: 'nigerias-foreign-policy',
      numeral: 'III.2',
      title: 'Nigeria’s Foreign Policy',
      topics: [
        {
          title: 'Nigeria’s Foreign Policy',
          contents: [
            'relations with major powers;',
            'relations with developing countries, e.g. the Technical Aid Corps (TAC), etc.;',
            'Nigeria’s Non-Alignment Policy.',
          ],
          objectives: [
            'identify the major objectives of Nigeria’s foreign policy;',
            'analyse Nigeria’s non-aligned posture.',
          ],
        },
      ],
    },
    {
      id: 'nigerias-relations-with-african-countries',
      numeral: 'III.3',
      title: 'Nigeria’s Relations with African Countries',
      topics: [
        {
          title: 'Nigeria’s Relations with African Countries',
          contents: [
            'Africa as the “centre piece” of Nigeria’s foreign policy – guiding principles, implementation and implications;',
            'NEPAD – origin, objectives and implications.',
          ],
          objectives: [
            'evaluate the role of Nigeria in continental affairs;',
            'assess the role of NEPAD in developing Africa.',
          ],
        },
      ],
    },
    {
      id: 'nigeria-in-international-organizations',
      numeral: 'III.4',
      title: 'Nigeria in International Organizations',
      topics: [
        {
          title: 'Nigeria in International Organizations',
          contents: [
            'the United Nations;',
            'the Commonwealth;',
            'the Organization of African Unity;',
            'the African Union;',
            'the Economic Community of West African States (ECOWAS);',
            'the Organization of Petroleum Exporting Countries (OPEC).',
          ],
          objectives: [
            'analyse the dynamics of Nigeria’s involvement in international organizations;',
            'assess their contribution to the development of Nigeria.',
          ],
        },
      ],
    },

    // PART IV: INTERNATIONAL ORGANIZATIONS
    {
      id: 'international-organizations',
      numeral: 'IV.1',
      title: 'International Organizations',
      topics: [
        {
          title: 'International Organizations',
          contents: [
            'ECOWAS;',
            'OAU, AU;',
            'Commonwealth;',
            'OPEC;',
            'UNO;',
            'African Petroleum Producers Association;',
            'origin, objectives, structure, functions, achievements, problems and prospects of these organizations.',
          ],
          objectives: [
            'evaluate the operations of these international organizations;',
            'assess the role of these organizations in world affairs;',
            'appreciate the challenges of these organizations and how they can be overcome.',
          ],
        },
      ],
    },
  ],

  recommendedTexts: [
    'Adigwe, F. (1985) Essentials of Government for West Africa, Ibadan: University Press Plc.',
    'Anifowose, R. and Enemuo, F. C. (eds) (1999) Elements of Politics, Lagos: Malthouse Press Limited.',
    'Appadorai, A. (1978) The Substance of Politics, London: Oxford University Press.',
    'Ball, A. R. (1983) Modern Politics and Government, London: Macmillan.',
    'Ofoegbu, R. (1977) Government for the Certificate Year, London: George Allen and Unwin.',
    'Olawale, J. B. (1987) New Topics on Ordinary Level Government, Ilesha: Jola Publishing.',
    'Oyediran, O., Nwosu, H., Takaya, B., Anifowoshe, R., Femi, B., Godwill, O. and Adigun, A. (1990) Government for Senior Secondary Schools, Books 1, 2 and 3, Ibadan: Longman.',
    'Oyeneye, I., Onyenwenu, M. and Olusunde, B. E. (2000) Round-Up Government for Senior Secondary School Certificate Examination: A Complete Guide, Ibadan: Longman.',
    'Oyovbaire, S., Ogunna, A. E. C., Amucheazi, E. C., Coker, H. O. and Oshuntuyi, O. (2001) Countdown to Senior Secondary Certificate Examination: Government, Ibadan: Evans.',
  ],
}