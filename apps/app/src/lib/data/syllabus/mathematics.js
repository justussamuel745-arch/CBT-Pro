/* JAMB UTME Mathematics syllabus, as data for components/syllabus/SyllabusTemplate.jsx.
   Transcribed from the official Mathematics syllabus PDF (/syllabus/Mathematics.pdf).
   Topic shape: { title, note?, contents: [...], objectives: [...] }.
   A list with one item is shown as a plain sentence, a longer list as lettered/numbered items. */
export const mathematics = {
  slug: 'mathematics',
  subject: 'Mathematics',
  pdfUrl: '/syllabus/Mathematics.pdf',

  generalObjectives: {
    intro:
      'The aim of the Unified Tertiary Matriculation Examination (UTME) syllabus in Mathematics is to prepare the candidates for the Board’s examination. It is designed to test the achievement of the course objectives which are to:',
    aims: [
      'acquire computational and manipulative skills;',
      'develop precise, logical and formal reasoning skills;',
      'develop deductive skills in interpretation of graphs, diagrams and data;',
      'apply mathematical concepts to resolve issues in daily living.',
    ],
  },

  sections: [
    {
      id: 'number-and-numeration',
      numeral: 'I',
      title: 'Number and Numeration',
      topics: [
        {
          title: 'Number bases',
          contents: [
            'operations in different number bases from 2 to 10;',
            'conversion from one base to another including fractional parts.',
          ],
          objectives: [
            'perform four basic operations (×, +, −, ÷);',
            'convert one base to another;',
            'perform operations in modulo arithmetic.',
          ],
        },
        {
          title: 'Fractions, Decimals, Approximations and Percentages',
          contents: [
            'fractions and decimals;',
            'significant figures;',
            'decimal places;',
            'percentage errors;',
            'simple interest;',
            'profit and loss percent;',
            'ratio, proportion and rate;',
            'shares and value added tax (VAT).',
          ],
          objectives: [
            'perform basic operations (×, +, −, ÷) on fractions and decimals;',
            'express to specified number of significant figures and decimal places;',
            'calculate simple interest, profit and loss per cent; ratio proportion, rate and percentage error;',
            'solve problems involving share and VAT.',
          ],
        },
        {
          title: 'Indices, Logarithms and Surds',
          contents: [
            'laws of indices;',
            'equations involving indices;',
            'standard form;',
            'laws of logarithm;',
            'logarithm of any positive number to a given base;',
            'change of bases in logarithm and application;',
            'relationship between indices and logarithm;',
            'surds.',
          ],
          objectives: [
            'apply the laws of indices in calculation;',
            'establish the relationship between indices and logarithms in solving problems;',
            'solve equations involving indices;',
            'solve problems in different bases in logarithms;',
            'simplify and rationalize surds;',
            'perform basic operations on surds.',
          ],
        },
        {
          title: 'Sets',
          contents: ['types of sets;', 'algebra of sets;', 'Venn diagrams and their applications.'],
          objectives: [
            'identify types of sets, i.e. empty, universal, complements, subsets, finite, infinite and disjoint sets;',
            'solve problems involving cardinality of sets;',
            'solve set problems using symbols;',
            'use Venn diagrams to solve problems involving not more than 3 sets.',
          ],
        },
      ],
    },

    {
      id: 'algebra',
      numeral: 'II',
      title: 'Algebra',
      topics: [
        {
          title: 'Polynomials',
          contents: [
            'change of subject of formula;',
            'multiplication and division of polynomials;',
            'factorization of polynomials of degree not exceeding 3;',
            'roots of polynomials not exceeding degree 3;',
            'factor and remainder theorems;',
            'simultaneous equations including one linear one quadratic;',
            'graphs of polynomials of degree not greater than 3.',
          ],
          objectives: [
            'find the subject of the formula of a given equation;',
            'apply factor and remainder theorem to factorize a given expression;',
            'multiply, divide polynomials of degree not more than 3 and determine values of defined and undefined expression;',
            'factorize by regrouping difference of two squares, perfect squares and cubic expressions; etc.',
            'solve simultaneous equations – one linear, one quadratic;',
            'interpret graphs of polynomials including applications to maximum and minimum values.',
          ],
        },
        {
          title: 'Variation',
          contents: ['direct;', 'inverse;', 'joint;', 'partial;', 'percentage increase and decrease.'],
          objectives: [
            'solve problems involving direct, inverse, joint and partial variations;',
            'solve problems on percentage increase and decrease in variation.',
          ],
        },
        {
          title: 'Inequalities',
          contents: [
            'analytical and graphical solutions of linear inequalities;',
            'quadratic inequalities with integral roots only.',
          ],
          objectives: ['solve problems on linear and quadratic inequalities;', 'interpret graphs of inequalities.'],
        },
        {
          title: 'Progression',
          contents: ['nth term of a progression;', 'sum of A.P. and G.P.'],
          objectives: [
            'determine the nth term of a progression;',
            'compute the sum of A.P. and G.P.;',
            'sum to infinity of a given G.P.',
          ],
        },
        {
          title: 'Binary Operations',
          contents: [
            'properties of closure, commutativity, associativity and distributivity;',
            'identity and inverse elements (simple cases only).',
          ],
          objectives: [
            'solve problems involving closure, commutativity, associativity and distributivity;',
            'solve problems involving identity and inverse elements.',
          ],
        },
        {
          title: 'Matrices and Determinants',
          note: '[excluding quadratic and higher degree equations]',
          contents: [
            'algebra of matrices not exceeding 3 × 3;',
            'determinants of matrices not exceeding 3 × 3;',
            'inverses of 2 × 2 matrices.',
          ],
          objectives: [
            'perform basic operations (×, +, −, ÷) on matrices;',
            'calculate determinants;',
            'compute inverses of 2 × 2 matrices.',
          ],
        },
      ],
    },

    {
      id: 'geometry-and-trigonometry',
      numeral: 'III',
      title: 'Geometry and Trigonometry',
      topics: [
        {
          title: 'Euclidean Geometry',
          contents: [
            'properties of angles and lines;',
            'polygons: triangles, quadrilaterals and general polygons;',
            'circles: angle properties, cyclic quadrilaterals and intersecting chords;',
            'construction.',
          ],
          objectives: [
            'identify various types of lines and angles;',
            'solve problems involving polygons;',
            'calculate angles using circle theorems;',
            'identify construction procedures of special angles, e.g. 30°, 45°, 60°, 75°, 90° etc.',
          ],
        },
        {
          title: 'Mensuration',
          contents: [
            'lengths and areas of plane geometrical figures;',
            'lengths of arcs and chords of a circle;',
            'perimeters and areas of sectors and segments of circles;',
            'surface areas and volumes of simple solids and composite figures;',
            'the earth as a sphere: longitudes and latitudes.',
          ],
          objectives: [
            'calculate the perimeters and areas of triangles, quadrilaterals, circles and composite figures;',
            'find the length of an arc, a chord, perimeters and areas of sectors and segments of circles;',
            'calculate total surface areas and volumes of cuboids, cylinders, cones, pyramids, prisms, spheres and composite figures;',
            'determine the distance between two points on the earth’s surface.',
          ],
        },
        {
          title: 'Loci',
          contents: ['locus in 2 dimensions based on geometric principles relating to lines and curves.'],
          objectives: [
            'identify and interpret loci relating to parallel lines, perpendicular bisectors, angle bisectors and circles.',
          ],
        },
        {
          title: 'Coordinate Geometry',
          contents: [
            'midpoint and gradient of a line segment;',
            'distance between two points;',
            'parallel and perpendicular lines;',
            'equations of straight lines.',
          ],
          objectives: [
            'determine the midpoint and gradient of a line segment;',
            'find the distance between two points;',
            'identify conditions for parallelism and perpendicularity;',
            'find the equation of a line in the two-point form, point-slope form, slope intercept form and the general form.',
          ],
        },
        {
          title: 'Trigonometry',
          contents: [
            'trigonometrical ratios of angles;',
            'angles of elevation and depression;',
            'bearings;',
            'areas and solutions of triangle;',
            'graphs of sine and cosine;',
            'sine and cosine formulae.',
          ],
          objectives: [
            'calculate the sine, cosine and tangent of angles between −360° ≤ θ ≤ 360°;',
            'apply these special angles, e.g. 30°, 45°, 60°, 75°, 90°, 105°, 135° to solve simple problems in trigonometry;',
            'solve problems involving angles of elevation and depression;',
            'solve problems involving bearings;',
            'apply trigonometric formulae to find areas of triangles;',
            'solve problems involving sine and cosine graphs.',
          ],
        },
      ],
    },

    {
      id: 'calculus',
      numeral: 'IV',
      title: 'Calculus',
      topics: [
        {
          title: 'Differentiation',
          contents: [
            'limit of a function;',
            'differentiation of explicit algebraic and simple trigonometrical functions – sine, cosine and tangent.',
          ],
          objectives: [
            'find the limit of a function;',
            'differentiate explicit algebraic and simple trigonometrical functions.',
          ],
        },
        {
          title: 'Application of differentiation',
          contents: ['rate of change;', 'maxima and minima.'],
          objectives: ['solve problems involving applications of rate of change, maxima and minima.'],
        },
        {
          title: 'Integration',
          contents: [
            'integration of explicit algebraic and simple trigonometrical functions;',
            'area under the curve.',
          ],
          objectives: [
            'solve problems of integration involving algebraic and simple trigonometric functions;',
            'calculate area under the curve (simple cases only).',
          ],
        },
      ],
    },

    {
      id: 'statistics',
      numeral: 'V',
      title: 'Statistics',
      topics: [
        {
          title: 'Representation of data',
          contents: ['frequency distribution;', 'histogram, bar chart and pie chart.'],
          objectives: [
            'identify and interpret frequency distribution tables;',
            'interpret information on histogram, bar chart and pie chart.',
          ],
        },
        {
          title: 'Measures of Location',
          contents: [
            'mean, mode and median of ungrouped and grouped data – (simple cases only);',
            'cumulative frequency.',
          ],
          objectives: [
            'calculate the mean, mode and median of ungrouped and grouped data (simple cases only);',
            'use ogive to find the median, quartiles and percentiles.',
          ],
        },
        {
          title: 'Measures of Dispersion',
          contents: ['range, mean deviation, variance and standard deviation.'],
          objectives: [
            'calculate the range, mean deviation, variance and standard deviation of ungrouped and grouped data.',
          ],
        },
        {
          title: 'Permutation and Combination',
          contents: ['linear and circular arrangements;', 'arrangements involving repeated objects.'],
          objectives: ['solve simple problems involving permutation and combination.'],
        },
        {
          title: 'Probability',
          contents: [
            'experimental probability (tossing of coin, throwing of a dice etc);',
            'addition and multiplication of probabilities (mutual and independent cases).',
          ],
          objectives: ['solve simple problems in probability (including addition and multiplication).'],
        },
      ],
    },
  ],

  recommendedTexts: [
    'Adelodun A. A. (2000) Distinction in Mathematics: Comprehensive Revision Text, (3rd Edition) Ado-Ekiti: FNPL.',
    'Anyebe, J. A. B. (1998) Basic Mathematics for Senior Secondary Schools and Remedial Students in Higher Institutions, Lagos: Kenny Moore.',
    'Channon, J. B. Smith, A. M. (2001) New General Mathematics for West Africa SSS 1 to 3, Lagos: Longman.',
    'David-Osuagwu, M. et al. (2000) New School Mathematics for Senior Secondary Schools, Onitsha: Africana - FIRST Publishers.',
    'Egbe. E et al (2000) Further Mathematics, Onitsha: Africana – FIRST Publishers.',
    'Ibude, S. O. et al. (2003) Algebra and Calculus for Schools and Colleges: LINCEL Publishers.',
    'Tuttuh-Adegun M. R. et al. (1997) Further Mathematics Project Books 1 to 3, Ibadan: NPS Educational.',
    'Wisdomline Pass at Once JAMB.',
  ],
}
