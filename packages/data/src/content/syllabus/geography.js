/* JAMB UTME Geography syllabus, as data for components/syllabus/SyllabusTemplate.jsx.
   Transcribed from the official Geography syllabus PDF (/syllabus/Geography.pdf).
   Structure: one section object per topic from the PDF, so each section has a distinct topic.
   The PDF's broad divisions (I–IV) are preserved in the section numeral (e.g. 'II.C'),
   with the topic title as the section title.
   Topic shape: { title, note?, contents: [...], objectives: [...] }.
   Spellings follow the source PDF (e.g. "quartnary", "Koppen"). */
export const geography = {
  slug: 'geography',
  subject: 'Geography',
  pdfUrl: '/syllabus/Geography.pdf',

  generalObjectives: {
    intro:
      "The aim of the Unified Tertiary Matriculation Examination (UTME) syllabus in Geography is to prepare the candidates for the Board's examination. It is designed to test their achievement of the course objectives, which are to:",
    aims: [
      'handle and interpret topographical maps, photographs, statistical data and diagrams and basic field survey;',
      "demonstrate knowledge of man's physical and human environment and how man lives and earns a living on earth surface with special reference to Nigeria and Africa;",
      'show understanding of the interrelationship between man and his environment;',
      'apply geographical concepts, skills and principles to solving problems;',
      'understand field work techniques and the study of a local area in the field.',
    ],
  },

  sections: [
    // I. PRACTICAL GEOGRAPHY
    {
      id: 'maps',
      numeral: 'I.A',
      title: 'Maps',
      topics: [
        {
          title: 'Maps',
          // The syllabus lists no separate contents for this topic.
          contents: [],
          objectives: ['define and identify different types and uses of maps.'],
        },
      ],
    },
    {
      id: 'scale-and-measurement',
      numeral: 'I.B',
      title:
        'Scale and measurement of distances, areas reduction and enlargement, directions, bearings and gradients with reference to topographical maps',
      topics: [
        {
          title:
            'Scale and measurement of distances, areas reduction and enlargement, directions, bearings and gradients with reference to topographical maps',
          contents: [],
          objectives: [
            'apply the different types of scale to distances and area measurement;',
            'understand conversion of scales;',
            'apply the knowledge of scale to gradients, map reduction and enlargement;',
            'apply the knowledge of directions and bearings to geographical features.',
          ],
        },
      ],
    },
    {
      id: 'map-reading-and-interpretation',
      numeral: 'I.C',
      title: 'Map reading and interpretation',
      topics: [
        {
          title: 'Map reading and interpretation',
          contents: [
            'drawing of cross profiles;',
            'recognition of intervisibility;',
            'recognition and description of physical and human features and relationship as depicted on topographical maps.',
          ],
          objectives: [
            'illustrate the relief of an area through profile drawing;',
            'interpret physical and human features from topographical maps.',
          ],
        },
      ],
    },
    {
      id: 'interpretation-of-statistical-data',
      numeral: 'I.D',
      title: 'Interpretation of statistical data, maps and diagrams',
      topics: [
        {
          title: 'Interpretation of statistical data, maps and diagrams',
          contents: [],
          objectives: [
            'compute quantitative information from statistical data, diagrams and maps;',
            'interpret statistical data, diagrams and maps.',
          ],
        },
      ],
    },
    {
      id: 'elementary-surveying',
      numeral: 'I.E',
      title: 'Elementary Surveying',
      topics: [
        {
          title: 'Elementary Surveying',
          contents: [
            'chain and prismatic, open and close traverse, procedure, problems, advantages and disadvantages.',
          ],
          objectives: [
            'analyse the principle and procedure of each technique;',
            'compare the advantages and disadvantages of the two techniques.',
          ],
        },
      ],
    },
    {
      id: 'geographic-information-system',
      numeral: 'I.F',
      title: 'Geographic Information System (GIS)',
      topics: [
        {
          title: 'Geographic Information System (GIS)',
          contents: ['components;', 'techniques;', 'data sources;', 'applications.'],
          objectives: [
            'understand GIS and its uses;',
            'understand the basic concepts and components;',
            'express locations through the use of latitudes, longitudes, zipcodes, etc.;',
            'understand land surveying, remote sensing, map digitizing and map scanning as sources of data;',
            'explain areas of use: defence, agriculture, rural development, etc.;',
            'identify problems with GIS in Nigeria.',
          ],
        },
      ],
    },

    // II. PHYSICAL GEOGRAPHY
    {
      id: 'the-earth-as-a-planet',
      numeral: 'II.A',
      title: 'The earth as a planet',
      topics: [
        {
          title: 'The earth as a planet',
          contents: [
            'the earth in the solar system, rotation and revolution;',
            'the shape and size of the earth;',
            'latitudes and distances, longitudes and time.',
          ],
          objectives: [
            'identify the relative positions of the planets in the solar system;',
            'understand the effects of the rotation and revolution of the earth;',
            'provide proof for the shape and size of the earth;',
            'differentiate between latitudes and longitudes;',
            'relate lines of latitude to calculation of distance;',
            'relate lines of longitude to calculation of time.',
          ],
        },
      ],
    },
    {
      id: 'the-earth-crust',
      numeral: 'II.B',
      title: 'The Earth Crust',
      topics: [
        {
          title: 'The Earth Crust',
          contents: [
            'the structure of the earth (internal and external); relationships among the four spheres;',
            'rocks: types, characteristics, modes of formation and uses;',
            "earth's movement: tectonic forces;",
            'major landforms: mountains, plateau, plains, coastal landforms, karst topography and desert landforms.',
          ],
          objectives: [
            'compare the internal and external components of the earth;',
            'understand the existing relationship among atmosphere, biosphere and hydrosphere in terms of energy balance and water cycle;',
            'differentiate between major types of rocks and their characteristics;',
            'analyse the processes of rock formation and the resultant features;',
            'indicate the uses of rocks;',
            'differentiate between tensional and compressional forces and the resultant landforms;',
            'identify and describe the major landforms.',
          ],
        },
      ],
    },
    {
      id: 'volcanism-and-earthquakes',
      numeral: 'II.C',
      title: 'Volcanism and Earthquakes',
      topics: [
        {
          title: 'Volcanism and Earthquakes',
          contents: [
            'landforms associated with volcanic activities;',
            'landforms of igneous rocks;',
            'origin and types of volcanoes;',
            'some volcanic eruptions and earthquakes.',
          ],
          objectives: [
            'explain the processes of volcanic eruptions and earthquakes;',
            'describe the different landforms associated with both volcanic eruptions and earthquakes;',
            'give examples of major volcanic eruptions and earthquakes in the world.',
          ],
        },
      ],
    },
    {
      id: 'denudation-processes-in-the-tropics',
      numeral: 'II.D',
      title: 'Denudation processes in the tropics',
      topics: [
        {
          title: 'Denudation processes in the tropics',
          contents: ['weathering;', 'erosion;', 'mass movement;', 'deposition.'],
          objectives: [
            'identify the agents of denudation (water, wind and waves);',
            'identify the landforms associated with each process and agent.',
          ],
        },
      ],
    },
    {
      id: 'water-bodies',
      numeral: 'II.E',
      title: 'Water Bodies',
      topics: [
        {
          title: 'Water Bodies',
          contents: [
            'oceans and seas (world distribution, salinity and uses);',
            'ocean currents: types, distribution, causes and effects;',
            'lakes: types, distribution and uses;',
            'rivers: action of running water.',
          ],
          objectives: [
            'locate oceans and seas on the globe;',
            'examine the characteristics and uses of oceans and seas;',
            'classify the types of ocean currents;',
            'account for the distribution of ocean currents;',
            'evaluate the causes and effects of ocean currents;',
            'identify the types and location of lakes;',
            'indicate the characteristics and uses of lakes;',
            'identify the landforms of the different stages of a river course.',
          ],
        },
      ],
    },
    {
      id: 'weather-and-climate',
      numeral: 'II.F',
      title: 'Weather and Climate',
      topics: [
        {
          title: 'Weather and Climate',
          contents: [
            'concept of weather and climate;',
            'elements of weather and climate;',
            'factors controlling weather and climate (pressure, air mass, altitude, continentality and winds);',
            'classification of climate (Greek and Koppen);',
            'major climate types (Koppen), their characteristics and distribution;',
            'measuring and recording weather parameters and instruments used;',
            'the basic science of climate change.',
          ],
          objectives: [
            'differentiate between weather and climate;',
            'identify the elements of weather and climate;',
            'identify the factors controlling weather and climate;',
            "compare Koppen's and Greek's classifications;",
            'identify the major types of climate according to Koppen;',
            'relate the weather instruments to their uses;',
            'define climate change;',
            'understand the causes of climate change;',
            'understand the effects and remedies of climate change.',
          ],
        },
      ],
    },
    {
      id: 'vegetation',
      numeral: 'II.G',
      title: 'Vegetation',
      topics: [
        {
          title: 'Vegetation',
          contents: [
            'factors controlling growth of plants;',
            'the concept of vegetation, e.g. plant communities and succession;',
            'major types of vegetation, their characteristics and distribution;',
            'impact of human activities on vegetation.',
          ],
          objectives: [
            'trace the factors controlling the growth of plants;',
            'analyse the process of vegetation development;',
            'identify the types, their characteristics and distribution;',
            'assess the impact of human activities on vegetation;',
            'identify the importance of vegetation.',
          ],
        },
      ],
    },
    {
      id: 'soil',
      numeral: 'II.H',
      title: 'Soil',
      topics: [
        {
          title: 'Soil',
          contents: [
            'definition and properties;',
            'factors and processes of formation;',
            'soil profiles;',
            'major tropical types, their characteristics, distribution and uses;',
            'impact of human activities on soils.',
          ],
          objectives: [
            'classify soils and their properties;',
            'identify the factors of formation;',
            'differentiate between the different types of soil horizons and their characteristics;',
            'compare the major tropical soil types and uses of soils;',
            'account for the distribution and uses of soils;',
            'assess the impact of human activities on soils.',
          ],
        },
      ],
    },
    {
      id: 'environmental-resources',
      numeral: 'II.I',
      title: 'Environmental Resources',
      topics: [
        {
          title: 'Environmental Resources',
          contents: [
            'types of resources (atmospheric, land, soil, vegetation and minerals);',
            'the concept of renewable and non-renewable resources.',
          ],
          objectives: [
            'interpret the concept of environmental resources;',
            'relate environmental resources to their uses;',
            'differentiate between the concepts of renewable and non-renewable resources.',
          ],
        },
      ],
    },
    {
      id: 'environmental-interaction',
      numeral: 'II.J',
      title: 'Environmental interaction',
      topics: [
        {
          title: 'Environmental interaction',
          contents: [
            'land ecosystem;',
            'environmental balance and human interaction;',
            'effects of human activities on land ecosystem.',
          ],
          objectives: [
            'identify the components of land ecosystem;',
            'establish the interrelationship within the ecosystem;',
            'interpret the concept of environmental balance;',
            'analyse the effects of human activities on land ecosystem.',
          ],
        },
      ],
    },
    {
      id: 'environmental-hazards',
      numeral: 'II.K',
      title: 'Environmental hazards',
      topics: [
        {
          title: 'Environmental hazards',
          contents: [
            'natural hazards (droughts, earthquakes, volcanic eruptions, flooding);',
            'man-induced (soil erosion, deforestation, pollution, flooding and desertification).',
          ],
          objectives: [
            'identify the natural hazards and their causes;',
            'relate the human-induced hazards to their causes;',
            'locate the major areas where environmental hazards are common and their effects;',
            'recommend possible methods of prevention and control.',
          ],
        },
      ],
    },
    {
      id: 'environmental-conservation',
      numeral: 'II.L',
      title: 'Environmental Conservation',
      topics: [
        {
          title: 'Environmental Conservation',
          // The syllabus lists no separate contents for this topic.
          contents: [],
          objectives: [
            'explain with examples environmental conservation;',
            'identify the resources for conservation;',
            'discuss the different methods of environmental conservation;',
            'explain the need/importance of environmental conservation.',
          ],
        },
      ],
    },

    // III. HUMAN GEOGRAPHY
    {
      id: 'population',
      numeral: 'III.A',
      title: 'Population',
      topics: [
        {
          title: 'Population',
          contents: [
            'world population with particular reference to the Amazon Basin, N.E. U.S.A., India, Japan and the West Coast of Southern Africa;',
            'characteristics – birth and death rates, ages/sex structure;',
            'factors and patterns of population distribution;',
            'factors and problems of population growth.',
          ],
          objectives: [
            'define different concepts of population;',
            'identify the characteristics of population (growth rates and structure);',
            'determine the factors and the patterns of population distribution;',
            'identify the factors and problems of population growth;',
            'relate the types of migration to their causes and effects;',
            'account for the ways population constitute a resource.',
          ],
        },
      ],
    },
    {
      id: 'settlement',
      numeral: 'III.B',
      title:
        'Settlement with particular reference to Western Europe, the USA, Middle East and West Africa',
      topics: [
        {
          title:
            'Settlement with particular reference to Western Europe, the USA, Middle East and West Africa',
          contents: [
            'types and patterns: rural and urban, dispersed, nucleated and linear;',
            'rural settlement: classification, factors of growth and functions;',
            'urban settlement: classification, factors of growth and functions;',
            'problems of urban centres;',
            'interrelationship between rural and urban settlements.',
          ],
          objectives: [
            'differentiate between types of settlements (rural and urban);',
            'classify the patterns and functions of rural settlements;',
            'classify the patterns and functions of urban settlements;',
            'identify the factors of settlement location;',
            'identify the problems of urban centres;',
            'establish the interrelationship between rural and urban settlements.',
          ],
        },
      ],
    },
    {
      id: 'selected-economic-activities',
      numeral: 'III.C',
      title: 'Selected economic activities',
      topics: [
        {
          title: 'Selected economic activities',
          contents: [
            'types of economic activities: primary, secondary, tertiary and quartnary;',
            'agriculture: types, system, factors and problems;',
            'manufacturing industries: types, locational factors, distribution and socio-economic importance, and problems of industrialization in tropical Africa;',
            'transportation and communication: types, roles in economic development and communication in tropical Africa;',
            'world trade: factors and pattern of world trade, major commodities (origin, routes and destinations);',
            'tourism: definition, importance, location, problems and solutions.',
          ],
          objectives: [
            'identify the types of economic activities;',
            'differentiate between the types of economic activities;',
            'assess the importance and problems of agriculture as an economic activity;',
            'compare the types of manufacturing industries;',
            'identify the factors of industrial location;',
            'examine the socio-economic importance of manufacturing industries;',
            'give reasons for the problems of industrialization in tropical Africa;',
            'differentiate between the modes of transportation and communication;',
            'assess the economic importance of transportation;',
            'give reasons for the problems of transportation in tropical Africa;',
            'relate the factors to the pattern of world trade;',
            'classify the major commodities of trade in terms of their origins, routes and destination;',
            'analyse tourism as an economic activity;',
            'identify the problems of tourism and their solutions.',
          ],
        },
      ],
    },

    // IV. REGIONAL GEOGRAPHY
    {
      id: 'broad-outline-of-nigeria',
      numeral: 'IV.A',
      title: 'Broad outline of Nigeria',
      topics: [
        {
          title: 'Broad outline of Nigeria',
          contents: [
            'location, position, size, political division (states) and peoples;',
            'physical setting: geology, relief, landform, climate and drainage, vegetation and soils;',
            'population: size, distribution, migration (types, problems and effects);',
            'natural resources: types (minerals, soils, water, vegetation, etc.), distribution, uses and conservation.',
          ],
          objectives: [
            'describe the location, size and political divisions of Nigeria;',
            'identify the boundaries and neighbours of Nigeria;',
            'identify the ethnic groups and their distributions;',
            'relate the components of physical settings to their effects on human activities;',
            'account for the pattern of population distribution;',
            'examine the types of migration, their problems and effects;',
            'identify the types of natural resources and their distribution;',
            'indicate the uses and conservation of natural resources.',
          ],
        },
      ],
    },
    {
      id: 'economic-and-human-geography',
      numeral: 'IV.B',
      title: 'Economic and Human Geography',
      topics: [
        {
          title: 'Economic and Human Geography',
          contents: [
            'agricultural systems: the major crops produced, problems of agricultural development in Nigeria;',
            'manufacturing industries: factors of location, types of products, marketing and problems associated with manufacturing;',
            'transportation and communication: modes of transportation and communication and their relative advantages and disadvantages;',
            'trade: regional and international trade, advantages and disadvantages;',
            'tourism: definition, importance, problems and solutions.',
          ],
          objectives: [
            'compare the farming systems practised in Nigeria;',
            'identify the crops produced and the problems encountered;',
            'identify the types and location of the major manufacturing industries;',
            'determine the factors of industrial location and the problems associated with the industries;',
            'establish the relationship between transport and communication;',
            'relate the modes of transportation and communication to their relative advantages and disadvantages;',
            'classify the major commodities of regional and international trade;',
            'identify the importance of tourism and tourist centres;',
            'account for the problems of tourism and their solutions.',
          ],
        },
      ],
    },
    {
      id: 'ecowas',
      numeral: 'IV.C',
      title: 'ECOWAS',
      topics: [
        {
          title: 'ECOWAS',
          contents: [
            'meaning and objectives;',
            'member states;',
            'advantages and disadvantages;',
            'problems and solutions.',
          ],
          objectives: [
            'state the meaning, purpose and objectives;',
            'identify and locate the member countries;',
            'understand the purpose/mandate of the organization;',
            'evaluate the prospects and problems of the organization.',
          ],
        },
      ],
    },
  ],

  recommendedTexts: [
    'Adeleke, B.O., Areola O. (2002) and Leong, G.C. Certificate Physical and Human Geography for Senior Secondary School (West African Edition), Ibadan: Oxford.',
    'Balogun, O.Y. (2009) Senior Secondary Atlas, Nigeria: Longman, Nigeria.',
    'Bradshaw, M. et al (2004) Contemporary World Regional Geography, New York: McGraw Hill.',
    'Bunet, R.B. and Okunrotifa, P.O. (1999) General Geography in Diagrams for West Africa, China: Longman.',
    'Collins New Secondary Atlas, Macmillan.',
    'Emiela, S.A. (2014) Senior Secondary Geography (New Syllabus Edition), Geographical Bureau Nig. Ltd.',
    'Fellman, D. et al (2005) Introduction to Geography (Seventh Edition), New York: McGraw Hill.',
    'Getis, A. et al (2004) Introduction to Geography (Ninth Edition), New York: McGraw Hill.',
    'Iloeje, N.P. (1999) A New Geography of West Africa, Hong Kong: Longman.',
    'Iloeje, N.P. (1982) A New Geography of Nigeria (New Education), Hong Kong: London.',
    'Iwena, O.A. (2018) Essential Geography for Senior Secondary Schools, Ibafo, Nigeria: Tonad Publishers Limited.',
    'Nimako, D.A. (2000) Map Reading of West Africa, Essex: Longman.',
    'Okunrotifa, P.O. and Michael S. (2000) A Regional Geography of Africa (New Edition), Essex: London.',
    'Udo, R.K. (1970) Geographical Regions of Nigeria, London: Longman.',
    'Waugh, D. (1995) Geography: An Integrated Approach (Second Edition), China: Nelson.',
    'Wisdomline Pass at Once JAMB.',
    'Adegoke, M.A. (2013) A Comprehensive Text on Physical, Human and Regional Geography.',
  ],
}