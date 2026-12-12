/* JAMB UTME Biology syllabus, as data for components/syllabus/SyllabusTemplate.jsx.
   Transcribed from the official Biology syllabus PDF (/syllabus/Biology.pdf).
   Topic shape: { title, note?, contents: [...], objectives: [...] }.
   A list with one item is shown as a plain sentence, a longer list as lettered/numbered items. */
export const biology = {
  slug: 'biology',
  subject: 'Biology',
  pdfUrl: '/syllabus/Biology.pdf',

  generalObjectives: {
    intro:
      "The aim of the Unified Tertiary Matriculation Examination (UTME) syllabus in Biology is to prepare the candidates for the Board's examination. It is designed to test their achievement of the course objectives, which are to:",
    aims: [
      'demonstrate sufficient knowledge of the concepts of the diversity, interdependence and unity of life;',
      'account for continuity of life through reorganization, inheritance and evolution;',
      'apply biological principles and concepts to everyday life, especially to matters affecting living things, individual, society, the environment, community health and the economy.',
    ],
  },

  sections: [
    {
      id: 'variety-of-organisms',
      numeral: 'A',
      title: 'Variety of Organisms',
      topics: [
        {
          title: 'Living organisms',
          contents: [
            'characteristics;',
            'cell structure and functions of cell components;',
            'level of organization: cell (e.g. Euglena and Paramecium), tissue (e.g. epithelial tissues and Hydra), organ (e.g. onion bulb), systems (e.g. reproductive, digestive and excretory) and organisms (e.g. Chlamydomonas).',
          ],
          objectives: [
            'differentiate between the characteristics of living and non-living things;',
            'identify the structures of plant and animal cells;',
            'analyse the functions of the components of plant and animal cells;',
            'compare and contrast the structure of plant and animal cells;',
            'trace the levels of organization among organisms in their logical sequence in relation to the five levels of organization of living organisms.',
          ],
        },
        {
          title: 'Evolution among the following',
          contents: [
            'Monera (prokaryotes), e.g. bacteria and blue green algae;',
            'Protista (protozoans and protophyta), e.g. Amoeba, Euglena and Paramecium;',
            'Fungi, e.g. mushroom and Rhizopus;',
            'Plantae: Thallophyta (e.g. Spirogyra), Bryophyta (mosses and liverworts, e.g. Brachmenium and Merchantia), Pteridophyta (ferns, e.g. Dryopteris) and Spermatophyta (Gymnospermae, e.g. cycads and conifers; Angiospermae: monocots, e.g. maize, and dicots, e.g. water leaf);',
            'Animalia (invertebrates): coelenterate (e.g. Hydra), Platyhelminthes (flatworms, e.g. Taenia), Nematoda (roundworms), Annelida (e.g. earthworm), Arthropoda (e.g. mosquito, cockroach, housefly, bee, butterfly) and Mollusca (e.g. snails);',
            'Animalia (vertebrates): Pisces (cartilaginous and bony fish), Amphibia (e.g. toads and frogs), Reptilia (e.g. lizards, snakes and turtles), Aves (birds) and Mammalia (mammals).',
          ],
          objectives: [
            'analyse external features and characteristics of the listed organisms;',
            'apply the knowledge from (i) above to demonstrate increase in structural complexity;',
            'trace the stages in the life histories of the listed organisms;',
            'apply the knowledge of the life histories to demonstrate gradual transition from life in water to life on land;',
            'trace the evolution of the listed plants;',
            'trace the advancement of the invertebrate animals;',
            'determine the economic importance of the insects studied;',
            'assess their values to the environment;',
            'trace the advancement of multi-cellular animals;',
            'determine their economic importance.',
          ],
        },
        {
          title: 'Structural/functional and behavioural adaptations of organisms',
          contents: [
            'adaptive colouration and its functions;',
            'behavioural adaptations in social animals;',
            'structural adaptations in organisms.',
          ],
          objectives: [
            'describe how the various structures, functions and behaviour adapt these organisms to their environment and way of life;',
            'categorize countershading in fish, toads, snakes and warning colouration in mushrooms;',
            'differentiate various castes in social insects like termites and their functions in their colony hive;',
            'account for basking in lizards, territorial behaviour of other animals under unfavourable conditions (hibernation and aestivation);',
            'account for adaptation in organisms with respect to obtaining food (beaks and legs of birds, mouthparts of insects, especially mosquito, butterfly and moth);',
            'account for adaptation in organisms with respect to protection and defence (stick insects, praying mantis and toad);',
            'account for adaptation in organisms with respect to securing mates (redhead male and female Agama lizards, display of feathers by birds);',
            'account for adaptation in organisms with respect to regulating body temperature (skin, feathers and hairs);',
            'account for adaptation in organisms with respect to conserving water (spines in plants and scales in mammals).',
          ],
        },
      ],
    },

    {
      id: 'form-and-functions',
      numeral: 'B',
      title: 'Form and Functions',
      topics: [
        {
          title: 'Internal structure of plants and animals',
          contents: [
            'internal structure of a flowering plant: root, stem and leaf;',
            'internal structure of a mammal.',
          ],
          objectives: [
            'identify the transverse sections of these organs;',
            'relate the structure of these organs to their functions;',
            'identify supporting tissues in plants (collenchyma, sclerenchyma, xylem and phloem fibres);',
            'describe the distribution of supporting tissues in roots, stem and leaf;',
            'examine the arrangement of the mammalian internal organs;',
            'describe the appearance and position of the digestive, reproductive and excretory organs.',
          ],
        },
        {
          title: 'Nutrition',
          contents: [
            'modes of nutrition: autotrophic and heterotrophic;',
            'types of nutrition;',
            'plant nutrition: photosynthesis, chemosynthesis and mineral requirements (macro- and micro-nutrients);',
            'animal nutrition: classes of food substances (carbohydrates, proteins, fats and oils, vitamins, mineral salts and water);',
            'food tests (e.g. starch, reducing sugar, protein, oil, fat, etc.);',
            'the mammalian tooth (structures, types and functions);',
            'mammalian alimentary canal;',
            'nutrition process (ingestion, digestion, absorption and assimilation of digested food).',
          ],
          objectives: [
            'compare autotrophic and heterotrophic modes of nutrition;',
            'provide examples from both flowering and non-flowering plants;',
            'compare the photosynthetic and chemosynthetic modes of nutrition;',
            'differentiate the following examples of heterotrophic feeding: holozoic (sheep and man), parasitic (roundworm, tapeworm and Loranthus), saprophytic (Rhizopus and mushroom) and carnivorous plants (sundew and bladderwort), and determine their nutritional value;',
            'differentiate the light and dark reactions of photosynthesis;',
            'determine the necessity of light, carbon (IV) oxide and chlorophyll in photosynthesis;',
            'detect the presence of starch in a leaf as an evidence of photosynthesis;',
            'identify macro- and micro-elements required by plants;',
            'recognise the deficiency symptoms of nitrogen, phosphorus and potassium;',
            'indicate the sources of the various classes of food;',
            'determine the nutritional value of food;',
            'relate the importance and deficiency (e.g. scurvy, rickets, kwashiorkor, etc.) of each class of food;',
            'determine the importance of a balanced diet;',
            'detect the presence of a food type from the result of a given experiment;',
            'describe the structure of a typical mammalian tooth;',
            'differentiate the types of mammalian tooth and relate their structures to their functions;',
            'compare the dental formulae of man, sheep and dog;',
            'relate the structure of the various components of the alimentary canal and its accessory organs (liver, pancreas and gall bladder) to their functions;',
            'identify the general characteristics of digestive enzymes;',
            'associate enzymes with digestion of carbohydrates, proteins and fats;',
            'determine the end products of these classes of food.',
          ],
        },
        {
          title: 'Transport',
          contents: [
            'need for transportation;',
            'materials for transportation (excretory products, gases, manufactured food, digested food, nutrients, water and hormones);',
            'channels for transportation: mammalian circulatory system (heart, arteries, veins and capillaries) and plant vascular system (phloem and xylem);',
            'media and processes of mechanism for transportation.',
          ],
          objectives: [
            'determine the relationship between increase in size and complexity and the need for the development of a transport system in plants and animals;',
            'determine the sources of materials and the forms in which they are transported;',
            'describe the general circulatory system;',
            'compare specific functions of the hepatic portal vein, the pulmonary vein and artery, aorta, the renal artery and vein;',
            'identify the organs of the plant vascular system;',
            'understand the specific functions of the phloem and xylem;',
            'identify media of transportation (e.g. cytoplasm, cell sap, body fluid, blood and lymph);',
            'state the composition and functions of blood and lymph;',
            'describe diffusion, osmosis, plasmolysis and turgidity as mechanisms of transportation in organisms;',
            'compare the various mechanisms of open circulatory systems in animals, transpiration pull, root pressure and active transport as mechanisms of transportation in plants.',
          ],
        },
        {
          title: 'Respiration',
          contents: [
            'respiratory organs and surfaces;',
            'the mechanism of gaseous exchange in plants and animals;',
            'aerobic respiration;',
            'anaerobic respiration.',
          ],
          objectives: [
            'explain the significance of respiration;',
            'describe a simplified outline of the chemical processes involved in glycolysis and Krebs cycle with reference to ATP production;',
            'deduce gaseous exchange and products, exchange and production of heat energy during respiration from experimental set-up;',
            'describe the following respiratory organs and surfaces with organisms in which they occur: body surface, gill, trachea, lungs, stomata and lenticel;',
            'describe the mechanism for the opening and closing of the stomata;',
            'determine respiratory mechanisms in plants and animals;',
            'examine the role of oxygen in the liberation of energy for the activities of the living organisms;',
            'explain the effect of insufficient supply of oxygen to the muscles;',
            'use yeast cells and sugar solution to demonstrate the process of fermentation;',
            'state the economic importance of yeasts.',
          ],
        },
        {
          title: 'Excretion',
          contents: [
            'types of excretory structures: contractile vacuole, flame cell, nephridium, Malpighian tubule, kidney, stoma and lenticel;',
            'excretory mechanisms: kidneys, lungs and skin;',
            'excretory products of plants.',
          ],
          objectives: [
            'define the meaning and state the significance of excretion;',
            'relate the characteristics of each structure with functions;',
            'relate the structure of the kidneys to the excretory and osmo-regulatory functions;',
            'identify the functions and excretory products of the lungs and the skin;',
            'deduce the economic importance of the excretory products of plants, e.g. carbon (IV) oxide, oxygen, tannins, resins, gums, mucilage, alkaloids, etc.',
          ],
        },
        {
          title: 'Support and movement',
          contents: [
            'tropic, tactic, nastic and sleep movements in plants;',
            'supporting tissues in animals;',
            'types and functions of the skeleton: exoskeleton, endoskeleton and functions of the skeleton in animals.',
          ],
          objectives: [
            'determine the need for support and movement in organisms;',
            'identify supporting tissues in plants (collenchyma, sclerenchyma, xylem and phloem fibres);',
            'describe the distribution of supporting tissues in root, stem and leaf;',
            'relate the response of plants to the stimuli of light, water, gravity and touch;',
            'identify the regions of growth in roots and shoots and the roles of auxins in tropism;',
            'relate the location of chitin, cartilage and bone to their supporting function;',
            'relate the structure and the general layout of the mammalian skeleton to their supportive, locomotive and respiratory function;',
            'differentiate types of joints using appropriate examples;',
            'apply the protective, supportive, locomotive and respiratory functions of the skeleton to the well-being of the animal.',
          ],
        },
        {
          title: 'Reproduction',
          contents: [
            'asexual reproduction: fission (e.g. Paramecium), budding (e.g. yeast), natural vegetative propagation and artificial vegetative propagation;',
            'sexual reproduction in flowering plants: floral parts and their functions, pollination and fertilization, products of sexual reproduction;',
            'reproduction in mammals: structures and functions of the male and female reproductive organs; fertilization and development (fusion of gametes).',
          ],
          objectives: [
            'differentiate between asexual and sexual reproduction;',
            'apply natural vegetative propagation in crop production and multiplication;',
            'apply grafting, budding and layering in agricultural practices;',
            'relate parts of flower to their functions and reproductive process;',
            'state the advantages of cross pollination;',
            'deduce the different types of placentation that develop into simple, aggregate, multiple and succulent fruits;',
            'differentiate between male and female reproductive organs;',
            'relate their structure and function to the production of offspring;',
            'describe the fusion of gametes as a process of fertilization;',
            "relate the effects of the mother's health, nutrition and indiscriminate use of drugs on the developmental stages of the embryo up to birth;",
            'explain the modern methods of regulating reproduction, e.g. in-vitro fertilization and birth control.',
          ],
        },
        {
          title: 'Growth',
          contents: [
            'meaning of growth;',
            'germination of seeds and conditions necessary for germination of seeds.',
          ],
          objectives: [
            'apply the knowledge of the conditions necessary for germination on plant growth;',
            'differentiate between epigeal and hypogeal germination.',
          ],
        },
        {
          title: 'Co-ordination and control',
          contents: [
            'nervous coordination: components, structure and functions of the central nervous system; components and functions of the peripheral nervous system; mechanism of transmission of impulses; reflex action;',
            'the sense organs: skin (tactile), nose (olfactory), tongue (taste), eye (sight) and ear (auditory);',
            'hormonal control: animal hormonal system (pituitary, thyroid, parathyroid, adrenal gland, pancreas, gonads) and plant hormones (phytohormones);',
            'homeostasis: body temperature regulation; salt and water regulation.',
          ],
          objectives: [
            'apply the knowledge of the structure and function of the central nervous system in the coordination of body functions in organisms;',
            'illustrate reflex actions such as blinking of the eyes, knee jerk, etc.;',
            'differentiate between reflex and voluntary actions as well as conditioned reflexes such as salivation, riding a bicycle and swimming;',
            'relate the listed sense organs with their functions;',
            'apply the knowledge of the structure and functions of these sense organs in detecting and correcting their defects;',
            'state the location of the listed endocrine glands in animals;',
            'relate the hormone produced by each of these glands to their functions;',
            'examine the effects of various phytohormones (e.g. auxins, gibberellin, cytokinin and ethylene) on growth, tropism, flowering, fruit ripening and leaf abscission;',
            'relate the function of hormones in homeostasis.',
          ],
        },
      ],
    },

    {
      id: 'ecology',
      numeral: 'C',
      title: 'Ecology',
      topics: [
        {
          title: 'Factors affecting the distribution of organisms',
          contents: ['abiotic.'],
          objectives: [
            'relate the effects of temperature, rainfall, relative humidity, wind speed and direction, altitude, salinity, turbidity, pH and edaphic (soil) conditions on the distribution of organisms;',
            'use appropriate equipment (secchi disc, thermometer, rain gauge) to measure abiotic factors;',
            'describe how the activities of plants/animals (particularly human) affect the distribution of organisms.',
          ],
        },
        {
          title: 'Symbiotic interactions of plants and animals',
          contents: [
            'energy flow in the ecosystem: food chains, food webs and trophic levels;',
            'nutrient cycling in nature: carbon cycle.',
          ],
          objectives: [
            'determine appropriate examples of symbiosis, parasitism, saprophytism, commensalism, mutualism, amensalism, competition, predation and cooperation among organisms;',
            'explain the distribution of organisms with food chains and food webs in particular habitats;',
            'define chains and webs;',
            'describe the carbon cycle and its significance including the balance of atmospheric oxygen and carbon (IV) oxide and global warming;',
            'assess the effects of water cycle on other nutrient cycles;',
            'relate the roles of bacteria and leguminous plants in the cycling of nitrogen.',
          ],
        },
        {
          title: 'Natural Habitats',
          contents: [
            'aquatic (e.g. ponds, streams, lakes, seashores and mangrove swamps);',
            'terrestrial/arboreal (e.g. tree-tops, abandoned farmland or a dry grassy (savanna) field, and burrow or hole).',
          ],
          objectives: [
            'associate plants and animals with each of these habitats;',
            'relate adaptive features to the habitats in which organisms live.',
          ],
        },
        {
          title: 'Local (Nigerian) Biomes',
          contents: [
            'tropical rainforest;',
            'Guinea savanna (southern and northern);',
            'Sudan savanna;',
            'desert;',
            'highlands of montane forests and grasslands of the Obudu, Jos and Mambilla Plateaus.',
          ],
          objectives: [
            'locate biomes in regions;',
            'apply the knowledge of the features of the listed local biomes in determining the characteristics of different regions of Nigeria.',
          ],
        },
        {
          title: 'The Ecology of Populations',
          contents: [
            'population density and overcrowding;',
            'adaptation for survival: factors that bring about competition, intra- and inter-specific competition and the relationship between competition and succession;',
            'factors affecting population sizes: biotic (food, pest, disease, predation, competition and reproductive ability) and abiotic (temperature, space, light, rainfall, topography, pressure, pH, etc.);',
            'ecological succession: primary and secondary succession.',
          ],
          objectives: [
            'determine the reasons for rapid changes in human population and the consequences of overcrowding;',
            'compute/calculate density as the number of organisms per unit area;',
            'relate increase in population, diseases, shortage of food and space with intra- and inter-specific competition;',
            'determine niche differentiation as a means of reducing intra-specific competition;',
            'relate competition to succession;',
            'deduce the effect of these factors on the size of population;',
            'determine the interactions between biotic and abiotic factors (e.g. drought or scarcity of water which leads to food shortage and lack of space which causes increase in disease rates);',
            'trace the sequence in succession to the climax stage of stability in plant population.',
          ],
        },
        {
          title: 'Soil',
          contents: [
            'characteristics of different types of soil (sandy, loamy, clayey): soil structure, porosity, capillarity and humus content;',
            'components of the soil: inorganic, organic, soil organisms, soil air and soil water;',
            'soil fertility: loss of soil fertility; renewal and maintenance of soil fertility.',
          ],
          objectives: [
            'identify physical properties of different soil types based on simple measurement of particle size, porosity or water retention ability;',
            'determine the amounts of air, water, humus and capillarity in different soil types experimentally;',
            'relate soil characteristics, types and components to the healthy growth of plants;',
            'relate such factors as loss of inorganic matter, compaction, leaching, erosion of the top soil and repeated cropping with one variety;',
            'apply the knowledge of the practice of contour ridging, terracing, mulching, poly-cropping, strip-cropping, use of organic and inorganic fertilizers, crop rotation, shifting cultivation, etc. to enhance soil conservation.',
          ],
        },
        {
          title: 'Humans and Environment',
          contents: [
            'diseases: common and endemic diseases; easily transmissible diseases and disease syndrome such as poliomyelitis, cholera, tuberculosis and sexually transmitted disease/syndrome (gonorrhoea, syphilis, AIDS, etc.);',
            'pollution and its control: sources, types, effects and methods of control; sanitation and sewage;',
            'conservation of natural resources;',
            'game reserves and national parks.',
          ],
          objectives: [
            'identify ecological conditions that favour the spread of common endemic and potentially epidemic diseases, e.g. malaria, meningitis, drancunculiasis, schistosomiasis, onchocerciasis, typhoid fever and cholera;',
            'relate the biology of the vector or agent of each disease with its spread and control;',
            'use the knowledge of the causative organisms, mode of transmission and symptoms of the listed diseases for their prevention, treatment and control;',
            'apply the principles of inoculation and vaccination on disease prevention;',
            'categorize pollution into air, water and soil;',
            'relate the effects of common pollutants to human health and environmental degradation;',
            'determine the methods by which each pollutant may be controlled;',
            'explain the importance of sanitation with emphasis on solid waste, sewage disposal, community health and personal hygiene;',
            'assess the roles and functions of international and national health agencies, e.g. World Health Organization (WHO), United Nations International Children Emergency Fund (UNICEF), International Red Cross Society (IRCS) and the ministries of health and environment;',
            'apply the various methods of conservation of both the renewable and non-renewable natural resources for the protection of our environment for present and future generations;',
            'outline the benefits of conserving natural resources and prevention of desertification;',
            'identify the bodies responsible for the conservation of resources at the national and international levels, e.g. Nigerian Conservation Foundation (NCF), Federal Ministry of Environment, Nigeria National Parks, World Wildlife Foundation (WWF), International Union for Conservation of Nature (IUCN), United Nations Environmental Programme (UNEP), and their activities;',
            'identify and state the location and importance of game reserves and National parks in Nigeria.',
          ],
        },
      ],
    },

    {
      id: 'heredity-and-variations',
      numeral: 'D',
      title: 'Heredity and Variations',
      topics: [
        {
          title: 'Variation in Population',
          contents: [
            'morphological variations in the physical appearance of individuals: size (height and weight), colour (skin, eye, hair, coat of animals, scales and feathers) and fingerprints;',
            'physiological variation: ability to roll tongue, ability to taste phenylthiocarbamide (PTC) and blood groups;',
            'application of discontinuous variation in crime detection, blood transfusion and determination of paternity.',
          ],
          objectives: [
            'differentiate between continuous and discontinuous variations with examples;',
            'relate the role of environmental conditions, habitat and the genetic constitution to variation;',
            'measure heights and weights of pupils of the same age group;',
            'plot graphs of frequency distribution of the heights and weights;',
            'observe and record various colour patterns in some plants and animals;',
            'apply classification of fingerprints in identity detection;',
            'identify some specific examples of physiological variation among human population;',
            'categorize people according to their physiological variation;',
            'apply the knowledge of blood groups in blood transfusion and determination of paternity;',
            'use discontinuous variation in crime detection.',
          ],
        },
        {
          title: 'Heredity',
          contents: [
            'inheritance of characters in organisms: heritable and non-heritable characters;',
            'chromosomes – the basis of heredity: structure; process of transmission of hereditary characters from parents to offspring;',
            'probability in genetics and sex determination;',
            'application of the principles of heredity in agriculture and medicine;',
            'sex-linked characters, e.g. baldness, haemophilia, colour blindness, etc.',
          ],
          objectives: [
            'determine heritable and non-heritable characters with examples;',
            'illustrate simple structure of DNA;',
            'illustrate segregation of genes at meiosis and recombination of genes at fertilization to account for the process of transmission of characters from parents to offspring;',
            'deduce that segregation of genes occurs during gamete formation and that recombination of genes at fertilization is random in nature;',
            'analyze data on cross-breeding experiments;',
            'apply the principles of heredity in the production of new varieties of crops and livestock through cross-breeding;',
            'deduce advantages and disadvantages of out-breeding and in-breeding;',
            'analyze elementarily the contentious issues of genetically modified organisms (GMO), gene therapy and biosafety;',
            'apply knowledge of heredity in marriage counselling with particular reference to blood grouping, sickle-cell anaemia and the Rhesus factors;',
            'describe the significance of using recombinant DNA materials in the production of important medical products such as insulin, interferon and enzymes;',
            'identify characters that are sex linked.',
          ],
        },
      ],
    },

    {
      id: 'evolution',
      numeral: 'E',
      title: 'Evolution',
      topics: [
        {
          title: 'Theories of evolution',
          contents: ["Lamarck's theory;", "Darwin's theory;", 'organic theory.'],
          objectives: [
            'relate organic evolution as the sum total of all adaptive changes that have taken place over a long period of time resulting in the diversity of forms, structures and functions among organisms;',
            'explain the contributions of Lamarck and Darwin to the theory of evolution;',
            'state the evidences in support of organic evolution.',
          ],
        },
        {
          title: 'Evidence of evolution',
          // The syllabus lists no separate contents for this topic.
          contents: [],
          objectives: [
            'mention the evidences for evolution such as fossil records, comparative anatomy, physiology and embryology;',
            'trace evolutionary trends in plants and animals;',
            'state the evidence of modern evolutionary theories such as genetic studies and the role of mutation.',
          ],
        },
      ],
    },
  ],

  recommendedTexts: [
    'Ndu, F.O., C. Ndu, Abun A. and Aina J.O. (2001) Senior Secondary School Biology: Books 1–3, Lagos: Longman.',
    'Odunfa, S.A. (2001) Essential of Biology, Ibadan: Heinemann.',
    'Ogunniyi M.B., Adebisi A.A. and Okojie J.A. (2000) Biology for Senior Secondary Schools: Books 1–3, Macmillan.',
    'Ramalingam, S.T. (2018) Modern Biology, SS Science Series, New Edition, AFP.',
    'Stan. (2004) Biology for Senior Secondary Schools, Revised Edition, Ibadan: Heinemann.',
    'Stone R.H. and Cozens, A.B.C. (1982) Biology for West African Schools, Longman.',
    'Usua, E.J. (1997) Handbook of Practical Biology, 2nd Edition, University Press Limited.',
    'Idodo-Umeh, G. (2015) College Biology, Idodo-Umeh Publishers Ltd.',
    'Micheal, M.C. (2018) Essential Biology for Senior Secondary Schools, TONAD Publishers Ltd.',
  ],
}