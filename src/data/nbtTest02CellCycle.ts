import { MockExamPaper, ExamQuestion } from '../types';

const TOPIC_CELL_CYCLE = 'Cell Cycle and Cell Division';
const GRADING = '+4 Marks for correct answer; -1 Mark penalty for wrong answer.';

const nbtTest02CellCycleQuestions: ExamQuestion[] = [
  {
    id: 'nbt-02-bot-q1',
    qNumber: 1,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Identify the correct option for the given stage of meiosis.',
    imageUrl: '/assets/nbt_test_02_bot_q1.png',
    imageAlt: 'Diagram showing two chromosomes with recombinant chromatids condensing inside a cell during Prophase II',
    options: ['Anaphase II', 'Prophase II', 'Metaphase II', 'Telophase II'],
    correctOptionIndex: 1,
    detailedSolution:
      'The given diagram shows Prophase II of meiosis II, where chromosomes condense again and the nuclear membrane disappears before Metaphase II alignment. [New NCERT Class 11th Page No. 128] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q2',
    qNumber: 2,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'The cell stage in which cell remains metabolically active but no longer proliferate unless called on to do so is:',
    options: ['G₁ phase.', 'G₂ phase.', 'S phase.', 'G₀ phase.'],
    correctOptionIndex: 3,
    detailedSolution:
      'Some cells that do not divide further exit G₁ phase to enter an inactive stage called quiescent stage (G₀) of the cell cycle, where cells remain metabolically active but no longer proliferate unless called on to do so. [New NCERT Class 11th Page No. 122] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q3',
    qNumber: 3,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Match List-I with List-II.\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List-I',
      rightTitle: 'List-II',
      rows: [
        { leftCode: '(A)', leftText: 'Prophase I', rightCode: '(I)', rightText: 'Splitting of centromere' },
        { leftCode: '(B)', leftText: 'Prophase II', rightCode: '(II)', rightText: 'Typically longer and more complex than mitotic prophase' },
        { leftCode: '(C)', leftText: 'Telophase I', rightCode: '(III)', rightText: 'Initiates after a short lived intermediate stage' },
        { leftCode: '(D)', leftText: 'Anaphase II', rightCode: '(IV)', rightText: 'Followed by cytokinesis' },
      ],
    },
    options: [
      'A-III, B-I, C-II, D-IV',
      'A-III, B-II, C-I, D-IV',
      'A-II, B-III, C-IV, D-I',
      'A-II, B-III, C-I, D-IV',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Prophase I: Typically longer and more complex than mitotic prophase; Prophase II: Initiates immediately after cytokinesis/interkinesis (a short-lived intermediate stage); Telophase I: Followed by cytokinesis (dyad of cells); Anaphase II: Splitting of centromere of each chromosome. [New NCERT Class 11th Page No. 126 & 127] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q4',
    qNumber: 4,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Read the following pairs.\nI. G₂ phase – Synthesis phase\nII. S phase – Replication of DNA\nIII. G₁ phase – Equational division\nIV. Cytokinesis – Segregation of Chromosomes\nHow many is/are correct?',
    options: ['One', 'Two', 'Three', 'Four'],
    correctOptionIndex: 0,
    detailedSolution:
      'Only pair II (S phase – Replication of DNA) is correct. G₂ phase is Gap phase-2, G₁ phase is Gap phase-1, and Karyokinesis (not cytokinesis) is the segregation of chromosomes. [New NCERT Class 11th Page No. 121, 122] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q5',
    qNumber: 5,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Identify the different stages of cell cycle from the features given below:\n(I) Can last for months or years in oocytes of some vertebrates.\n(II) Resting phase lasts for more than 95% of the duration of the cell cycle.\n(III) Short lived stage between two meiotic divisions.\n(IV) Chromosomes align at equator.\nChoose the most appropriate answer from the options given below:',
    options: [
      '(I) – Pachytene, (II) – Mitosis, (III) – Interkinesis, (IV) – Metaphase',
      '(I) – Diplotene, (II) – Interkinesis, (III) – Interphase, (IV) – Metaphase',
      '(I) – Diakinesis, (II) – Interphase, (III) – Interkinesis, (IV) – Metaphase',
      '(I) – Diplotene, (II) – Interphase, (III) – Interkinesis, (IV) – Metaphase',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'In oocytes of some vertebrates, diplotene can last for months or years (I). Interphase is the resting phase lasting >95% of cell cycle duration (II). Interkinesis is the short-lived stage between meiosis I and II (III). Chromosomes align at the equator in metaphase (IV). [New NCERT Class 11th Page No. 121, 127] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q6',
    qNumber: 6,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Identify the correct statement regarding meiosis.',
    options: [
      'It results in the production of four daughter cells with identical genetic complement.',
      'It increases the genetic variability in the population of organisms from one generation to the next.',
      'It is found in male honey bees.',
      'A dyad of cells forms after telophase II.',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'Meiosis increases genetic variability in the population of organisms from one generation to the next. It produces four genetically different haploid daughter cells; male honey bees are haploid and divide by mitosis; and a dyad of cells forms after telophase I (tetrad after telophase II). [NCERT 11th Edition 2025-26 Page No. 122, 127, 128] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q7',
    qNumber: 7,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'In the final stage of karyokinesis:',
    options: [
      'condensation of the chromosomes takes place.',
      'chromosomes decondense at their respective poles.',
      'spindle fibres attach to kinetochores of chromosomes.',
      'centromeres split and chromatids separate.',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'At the beginning of the final stage of karyokinesis, i.e., telophase, the chromosomes that have reached their respective poles decondense and lose their individuality. [NEW NCERT 11th Page No. 122, 123, 124] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q8',
    qNumber: 8,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'In animal cells, DNA replication and centriole duplication occur in:',
    options: [
      'cytoplasm.',
      'nucleus.',
      'nucleus and cytoplasm respectively.',
      'cytoplasm and nucleus respectively.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'In animal cells, during the S phase, DNA replication begins in the nucleus, and the centriole duplicates in the cytoplasm. [New NCERT Class 11th Page No. 121] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q9',
    qNumber: 9,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Crossing over occurs between:',
    options: [
      'sister chromatids of a chromosome.',
      'non sister chromatids of non-homologous chromosomes.',
      'non sister chromatids of homologous chromosomes.',
      'two arms of same chromosome.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Crossing over is the exchange of genetic material between two homologous chromosomes (specifically between non-sister chromatids of homologous chromosomes). [New NCERT Class 11th Page No. 126] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q10',
    qNumber: 10,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Nuclear envelope develops around the chromosome clusters at each pole forming two daughter nuclei during:',
    options: ['prophase.', 'metaphase.', 'anaphase.', 'telophase.'],
    correctOptionIndex: 3,
    detailedSolution:
      'Nuclear envelope develops around the chromosome clusters at each pole forming two daughter nuclei during telophase. [NEW NCERT 11th Page No. 124] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q11',
    qNumber: 11,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Find out the wrongly matched pair of the stage of prophase I with their feature.',
    options: [
      'Zygotene - Synaptonemal complex',
      'Pachytene - Mutation',
      'Diplotene - Chiasmata',
      'Diakinesis - Terminalization',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'Pachytene is characterized by the appearance of recombination nodules and crossing over (recombination) between non-sister chromatids of homologous chromosomes, not mutation. [New NCERT Class 11th Page No. 126] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q12',
    qNumber: 12,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: "In ‘S’ phase of the cell cycle:",
    options: [
      'amount of DNA doubles in each cell.',
      'amount of DNA remains same in each cell.',
      'chromosome number is increased.',
      'amount of DNA is reduced to half in each cell.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'In S phase (Synthesis phase) of the cell cycle, DNA synthesis or replication takes place and the amount of DNA per cell doubles (e.g., from 2C to 4C), while chromosome number remains unchanged. [NCERT 11th Edition 2024-25 Page No. 121] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q13',
    qNumber: 13,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'The sequence of events in which a cell duplicates its genome, synthesises the other constituents of the cell and eventually divides into two daughter cells is called:',
    options: ['cell division.', 'cell cycle.', 'karyokinesis.', 'cytokinesis.'],
    correctOptionIndex: 1,
    detailedSolution:
      'The sequence of events by which a cell duplicates its genome, synthesises the other constituents of the cell and eventually divides into two daughter cells is termed cell cycle. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q14',
    qNumber: 14,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'During a cell cycle, if the initial number of chromosome is denoted as 2n, then by the end of S phase, the number of chromosome will be:',
    options: ['2n.', 'n.', '4n.', '3n.'],
    correctOptionIndex: 0,
    detailedSolution:
      'During S phase, DNA content doubles (2C to 4C), but there is no increase in the chromosome number; if the cell had 2n chromosomes at G₁, even after S phase the number of chromosomes remains 2n. [NCERT 11th Edition 2024-25 Page No. 121] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q15',
    qNumber: 15,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'What is the correct sequence of events in the cell cycle from DNA replication to cell division?',
    options: [
      'G₁ phase → M phase → S phase',
      'S phase → G₂ phase → M phase',
      'M phase → S phase → G₁ phase',
      'G₂ phase → S phase → M phase',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'From DNA replication (S phase) to cell division (M phase), the correct sequence is S phase → G₂ phase → M phase. [NCERT 11th Edition 2025-26 Page No. 121] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q16',
    qNumber: 16,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'The M phase of cell cycle usually ends with the:',
    options: [
      'replication of DNA.',
      'division of cytoplasm.',
      'nuclear division.',
      'duplication of centriole.',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'The M Phase starts with the nuclear division, corresponding to the separation of daughter chromosomes (karyokinesis) and usually ends with division of cytoplasm (cytokinesis). [NCERT 11th Edition 2025-26 Page No. 121] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q17',
    qNumber: 17,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Given below are two statements:\nStatement I: Interphase is a period of preparation for cell division.\nStatement II: In S phase, there is no increase in the chromosome number.\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      'Statement I is correct but Statement II is incorrect.',
      'Statement I is incorrect but Statement II is correct.',
      'Both Statement I and Statement II are correct.',
      'Both Statement I and Statement II are incorrect.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Interphase is the period of growth and DNA replication preparing the cell for division, and during S phase DNA content doubles while chromosome number does not increase. Both Statement I and Statement II are correct. [NCERT 11th Edition 2025-26 Page No. 121, 129] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q18',
    qNumber: 18,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'The correct sequence of different phases of cell cycle is:',
    options: [
      'G₁ → S → G₂ → M.',
      'S → G₁ → G₂ → M.',
      'G₂ → S → G₁ → M.',
      'G₁ → G₂ → S → M.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'The correct sequential progression of phases in the eukaryotic cell cycle is G₁ → S → G₂ → M. [NCERT 11th Edition 2025-26 Page No. 121] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q19',
    qNumber: 19,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Match List-I with List-II.\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List-I',
      rightTitle: 'List-II',
      rows: [
        { leftCode: '(A)', leftText: 'Leptotene', rightCode: '(I)', rightText: 'Terminalisation of chiasmata' },
        { leftCode: '(B)', leftText: 'Zygotene', rightCode: '(II)', rightText: 'Crossing over and recombination' },
        { leftCode: '(C)', leftText: 'Pachytene', rightCode: '(III)', rightText: 'Chromosome synapsis' },
        { leftCode: '(D)', leftText: 'Diakinesis', rightCode: '(IV)', rightText: 'Gradual visibility of chromosomes under light microscope' },
      ],
    },
    options: [
      'A-I, B-II, C-III, D-IV',
      'A-I, B-III, C-II, D-IV',
      'A-IV, B-III, C-II, D-I',
      'A-IV, B-I, C-II, D-III',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Leptotene: Gradual visibility of chromosomes under light microscope; Zygotene: Chromosome synapsis; Pachytene: Crossing over and recombination; Diakinesis: Terminalisation of chiasmata. [NCERT 11th Edition 2025-26 Page No. 126] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q20',
    qNumber: 20,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Synaptonemal complex is observed during cell division in which sub phase of prophase I of meiosis I?',
    options: ['Leptotene', 'Zygotene', 'Pachytene', 'Diplotene'],
    correctOptionIndex: 1,
    detailedSolution:
      'During zygotene, chromosomes start pairing together (synapsis) and electron micrographs indicate that chromosome synapsis is accompanied by the formation of a complex structure called synaptonemal complex. [NCERT 11th Edition 2025-26 Page No. 126] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q21',
    qNumber: 21,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R:\nAssertion A: Cell growth results in disturbing the ratio between the nucleus and the cytoplasm.\nReason R: Cell growth is not essential for the cell to divide to restore the nucleo-cytoplasmic ratio.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'A is true but R is false.',
      'A is false but R is true.',
      'Both A and R are true and R is the correct explanation of A.',
      'Both A and R are true but R is NOT the correct explanation of A.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Cell growth results in disturbing the ratio between the nucleus and the cytoplasm. It therefore becomes essential for the cell to divide to restore the nucleo-cytoplasmic ratio. Thus A is true and R is false. [NCERT 11th Edition 2025-26 Page No. 125] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q22',
    qNumber: 22,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Identify the phase which is not the stage of karyokinesis of M phase.',
    options: ['Prophase', 'S phase', 'Metaphase', 'Anaphase'],
    correctOptionIndex: 1,
    detailedSolution:
      'Karyokinesis of M phase includes four stages: prophase, metaphase, anaphase and telophase. S phase is part of interphase, not karyokinesis. [NCERT 11th Edition 2025-26 Page No. 122] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q23',
    qNumber: 23,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Best stage in mitosis, to study morphology of chromosomes is:',
    options: ['prophase.', 'metaphase.', 'anaphase.', 'telophase.'],
    correctOptionIndex: 1,
    detailedSolution:
      'At metaphase, condensation of chromosomes is completed and they can be observed clearly under the microscope; hence, it is the stage at which morphology of chromosomes is most easily studied. [NCERT 11th Edition 2025-26 Page No. 123] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q24',
    qNumber: 24,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R:\nAssertion A: The complete disintegration of the nuclear envelope marks the start of the second phase of mitosis i.e. metaphase.\nReason R: At this stage, metaphase chromosome is made up of four sister chromatids, which are held together by the centromere.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'A is true but R is false.',
      'A is false but R is true.',
      'Both A and R are true and R is the correct explanation of A.',
      'Both A and R are true but R is NOT the correct explanation of A.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Complete disintegration of the nuclear envelope marks the start of the second phase of mitosis (metaphase), so A is true. At metaphase, each chromosome is made up of two sister chromatids (not four) held together by the centromere, so R is false. [NCERT 11th Edition 2025-26 Page No. 123] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q25',
    qNumber: 25,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Chromosomes cluster at opposite spindle poles and their identity is lost as discrete elements in mitosis:',
    options: ['prophase.', 'metaphase.', 'anaphase.', 'telophase.'],
    correctOptionIndex: 3,
    detailedSolution:
      'Chromosomes cluster at opposite spindle poles and their identity is lost as discrete elements in mitotic telophase. [NCERT 11th Edition 2025-26 Page No. 124] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q26',
    qNumber: 26,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Given below are two statements:\nStatement I: The cells of the upper layer of the epidermis, cells of the lining of the gut, and blood cells are being constantly replaced by mitosis.\nStatement II: Mitotic divisions occur in the meristematic tissues of the plants.\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      'Statement I is correct but Statement II is incorrect.',
      'Statement I is incorrect but Statement II is correct.',
      'Both Statement I and Statement II are correct.',
      'Both Statement I and Statement II are incorrect.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Upper epidermal cells, gut lining cells, and blood cells are constantly replaced by mitosis. Mitotic divisions also occur in meristematic tissues of plants. Both statements are correct. [NCERT 11th Edition 2025-26 Page No. 125] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q27',
    qNumber: 27,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Among the following, which phase is known as the resting phase of cell cycle?',
    options: ['prophase.', 'mitosis.', 'interphase.', 'meiosis.'],
    correctOptionIndex: 2,
    detailedSolution:
      'The interphase, though called the resting phase, is the time during which the cell is preparing for division by undergoing both cell growth and DNA replication in an orderly manner. [NCERT 11th Edition 2025-26 Page No. 121] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q28',
    qNumber: 28,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Identify the correct statements from the following.\nA. Cell-plate formed during cytokinesis represents the middle lamella.\nB. In plant cells, wall formation starts in the centre of the cell and grows outward to meet the existing lateral walls.\nC. A very significant contribution of meiosis is cell repair.\nD. Mitotic divisions in the meristematic tissues – the apical and the lateral cambium, result in a continuous growth of plants throughout their life.\nChoose the most appropriate answer from the options given below:',
    options: ['A and C only', 'A, B and D only', 'B and D only', 'All A, B, C and D'],
    correctOptionIndex: 1,
    detailedSolution:
      'Statements A, B, and D are correct. Statement C is incorrect because cell repair is a very significant contribution of mitosis (not meiosis). [NCERT 11th Edition 2024-25 Page No. 124, 125] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q29',
    qNumber: 29,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Growth and reproduction are characteristics of cells indeed of all:',
    options: ['non living organisms', 'living organisms', 'only plants', 'only animals'],
    correctOptionIndex: 1,
    detailedSolution:
      'Growth and reproduction are characteristics of cells, indeed of all living organisms. [New NCERT Class 11th Page No. 120] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q30',
    qNumber: 30,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'In a diploid cell (undergoing mitosis) with 14 chromosomes and 2C DNA content what would be the number of chromosomes and the amount of DNA:\nAt the end of M phase\nAfter S phase\nAt G₂ phase?\nProvide the chromosome number and relative DNA content at each stage in the order.',
    options: [
      'No. of chromosomes-14,14,14 | Amount of DNA- 2C, 4C, 4C',
      'No. of chromosomes-14,28, 28 | Amount of DNA- 2C, 2C, 4C',
      'No. of chromosomes-14,14,28 | Amount of DNA- 4C, 4C, 4C',
      'No. of chromosomes-28,14,14 | Amount of DNA- 4C, 2C, 2C',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'During mitosis, chromosome number remains 14 throughout (at end of M phase: 14, after S phase: 14, at G₂ phase: 14). DNA content is 2C at the end of M phase, doubles to 4C after S phase, and stays 4C at G₂ phase. [New NCERT Class 11th Page No. 121] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q31',
    qNumber: 31,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Given below are two statements:\nStatement I: Nucleolus, golgi complex and ER reform in telophase.\nStatement II: The growth of multicellular organisms is due to mitosis.\nIn the light of the above statements, choose the most appropriate answer from the options given below.',
    options: [
      'Statement I is correct but Statement II is incorrect.',
      'Statement I is incorrect but Statement II is correct.',
      'Both Statement I and Statement II are correct.',
      'Both Statement I and Statement II are incorrect.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Nucleolus, Golgi complex and ER reform during telophase, and growth of multicellular organisms is due to mitosis. Both statements are correct. [New NCERT Class 11th Page No. 123] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q32',
    qNumber: 32,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Variations are very important for the process of:',
    options: ['evolution', 'growth', 'DNA synthesis', 'formation of tetrad'],
    correctOptionIndex: 0,
    detailedSolution:
      'Variations introduced by meiosis are very important for the process of evolution. [NCERT 11th Edition 2024-25 Page No. 128] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q33',
    qNumber: 33,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Mitosis usually results in the production of:',
    options: [
      'diploid daughter cells with different genetic complement.',
      'haploid daughter cells with identical genetic complement.',
      'diploid daughter cells with identical genetic complement.',
      'haploid daughter cells with different genetic complement.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Mitosis or the equational division is usually restricted to the diploid cells only (except in some lower plants and social insects) and results in the production of diploid daughter cells with identical genetic complement. [NCERT 11th Edition 2025-26 Page No. 125] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q34',
    qNumber: 34,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Identify the incorrect statement.',
    options: [
      'DNA synthesis occurs only during one specific stage in the cell cycle.',
      'Yeast can progress through the cell cycle in only about 90 minutes.',
      'M phase involves a major reorganisation of virtually all components of the cell.',
      'Cytokinesis lasts more than 95% of the duration of cell cycle.',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'Interphase (not cytokinesis) lasts more than 95% of the duration of the cell cycle. [NCERT 11th Edition 2025-26 Page No. 121, 122] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q35',
    qNumber: 35,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Cells that do not divide further should be at:',
    options: ['mitosis phase.', 'quiescent phase.', 'G₁ phase.', 'S-phase.'],
    correctOptionIndex: 1,
    detailedSolution:
      'Cells that do not divide further exit G₁ phase to enter an inactive stage called quiescent stage (G₀) of the cell cycle. [NCERT 11th Edition 2025-26 Page No. 121] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q36',
    qNumber: 36,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Each centrosome radiates out microtubules called _____A_____, which along with spindle fibres form the ___B_______.Identify A and B respectively.',
    options: [
      'A-spindle fibres B-nuclear envelope',
      'A-asters B-mitotic apparatus',
      'A-centromeres B-chromatin',
      'A-kinetochores B-metaphase plate',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'Each centrosome radiates out microtubules called asters (A). The two asters together with spindle fibres form the mitotic apparatus (B). [NCERT Edition 2025-26 Class 11th Page No. 122] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q37',
    qNumber: 37,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Match List-I with List-II.\nChoose the correct answer from the option given below:',
    matchTable: {
      leftTitle: 'List-I',
      rightTitle: 'List-II',
      rows: [
        { leftCode: '(A)', leftText: 'Prophase', rightCode: '(I)', rightText: 'Centrosomes move towards opposite poles' },
        { leftCode: '(B)', leftText: 'Metaphase', rightCode: '(II)', rightText: 'All the chromosomes lie at equator' },
        { leftCode: '(C)', leftText: 'Telophase', rightCode: '(III)', rightText: 'Chromosomes move away from the equatorial plate' },
        { leftCode: '(D)', leftText: 'Anaphase', rightCode: '(IV)', rightText: 'Nuclear envelope develops around the chromosome' },
      ],
    },
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-IV, B-III, C-II, D-I',
      'A-III, B-II, C-I, D-IV',
      'A-I, B-II, C-IV, D-III',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'Prophase: Centrosomes move towards opposite poles; Metaphase: All chromosomes lie at equator; Telophase: Nuclear envelope develops around chromosomes; Anaphase: Chromosomes move away from the equatorial plate. [NCERT Edition 2025-26 Class 11th Page No. 122, 124] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q38',
    qNumber: 38,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R:\nAssertion A: The complete disintegration of the nuclear envelope marks the end of the second phase of mitosis i.e. metaphase.\nReason R: In metaphase of mitosis the chromosomes are spread through the cytoplasm of the cell.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'A is true but R is false.',
      'A is false but R is true.',
      'Both A and R are true and R is the correct explanation of A.',
      'Both A and R are true but R is NOT the correct explanation of A.',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'The complete disintegration of the nuclear envelope marks the start (not the end) of the second phase of mitosis, i.e., metaphase (A is false). At this stage, chromosomes are spread through the cytoplasm of the cell (R is true). [NCERT Edition 2025-26 Class 11th Page No. 123] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q39',
    qNumber: 39,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText: 'Match List-I with List-II.\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List-I',
      rightTitle: 'List-II',
      rows: [
        { leftCode: '(A)', leftText: 'Prophase I', rightCode: '(I)', rightText: 'Spindle gets attached to the kinetochores of sister chromatids' },
        { leftCode: '(B)', leftText: 'Metaphase I', rightCode: '(II)', rightText: 'Chromosomes get fully condensed and meiotic spindle is assembled.' },
        { leftCode: '(C)', leftText: 'Anaphase I', rightCode: '(III)', rightText: 'Bivalent chromosomes align on the equatorial plate' },
        { leftCode: '(D)', leftText: 'Metaphase II', rightCode: '(IV)', rightText: 'Homologous chromosomes separate' },
      ],
    },
    options: [
      'A-II, B-III, C-IV, D-I',
      'A-IV, B-I, C-III, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-II, B-IV, C-I, D-III',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Prophase I (Diakinesis): Chromosomes get fully condensed and meiotic spindle is assembled; Metaphase I: Bivalent chromosomes align on the equatorial plate; Anaphase I: Homologous chromosomes separate; Metaphase II: Spindle microtubules attach to kinetochores of sister chromatids. [NCERT Ed. 2025-26, 11th, Page No. 118/126-128] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-bot-q40',
    qNumber: 40,
    topic: TOPIC_CELL_CYCLE,
    marks: 4,
    questionText:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A: Heart cells in adult animals do not appear to exhibit division.\nReason R: Heart cells exit the G₁ phase to enter a quiescent stage of the cell cycle.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'A is true but R is false.',
      'A is false but R is true.',
      'Both A and R are true and R is the correct explanation of A.',
      'Both A and R are true but R is NOT the correct explanation of A.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Heart cells in adult animals do not appear to exhibit division because they exit the G₁ phase to enter an inactive/quiescent stage (G₀) of the cell cycle. Both A and R are true and R is the correct explanation of A. [NCERT 11th Edition (2025-26) Page No. 122] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
];

export const NBT_TEST_02_CELL_CYCLE_PAPER: MockExamPaper = {
  id: 'nbt-test-02-cell-cycle-yakeen-2027',
  examTitle: 'NBT Test-02: Cell Cycle and Cell Division (Yakeen NEET 2.0)',
  subject: 'NEET Botany • Cell Cycle and Cell Division',
  code: 'NBT-TEST-02-BOT-40Q',
  durationMinutes: 45,
  totalMarks: 160,
  sourcePdfName: 'NBT_Test_Paper__Cell_Cycle_and_Cell_Division__Yakeen_20_2027.pdf',
  instructions: [
    '40 NCERT-aligned Botany MCQs from Cell Cycle and Cell Division (NBT Test-02).',
    'Marking scheme: +4 Marks for every correct answer, -1 Mark penalty for each wrong answer.',
    'Time limit: 45 minutes (160 Maximum Marks) with official Answer Key & NCERT Solutions.',
  ],
  questions: nbtTest02CellCycleQuestions,
};
