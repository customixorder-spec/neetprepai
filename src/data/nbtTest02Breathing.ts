import { MockExamPaper, ExamQuestion } from '../types';

const TOPIC_BREATHING = 'Breathing and Exchange of Gases';
const GRADING = '+4 Marks for correct answer; -1 Mark penalty for wrong answer.';

const nbtTest02Questions: ExamQuestion[] = [
  {
    id: 'nbt-02-zoo-q1',
    qNumber: 1,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'The pneumotaxic centre is present in:',
    options: ['pons.', 'medulla.', 'cerebrum.', 'cerebellum.'],
    correctOptionIndex: 0,
    detailedSolution:
      'The pneumotaxic centre is present at the pons region of brain. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q2',
    qNumber: 2,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Match List-I with List-II:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List-I',
      rightTitle: 'List-II',
      rows: [
        { leftCode: '(A)', leftText: 'Emphysema', rightCode: '(I)', rightText: 'Inflammation of bronchioles' },
        { leftCode: '(B)', leftText: 'Asthma', rightCode: '(II)', rightText: 'Damaged alveolar walls' },
        { leftCode: '(C)', leftText: 'Carbamino-haemoglobin', rightCode: '(III)', rightText: 'CO₂ transport' },
        { leftCode: '(D)', leftText: 'Oxyhaemoglobin', rightCode: '(IV)', rightText: 'O₂ transport' },
      ],
    },
    options: [
      'A-III, B-II, C-I, D-IV',
      'A-IV, B-III, C-II, D-I',
      'A-II, B-III, C-IV, D-I',
      'A-II, B-I, C-III, D-IV',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'Emphysema is a chronic disorder where alveolar walls are damaged, reducing the respiratory surface. Asthma is characterized by inflammation in the bronchi and bronchioles, causing difficulty in breathing. Carbamino-haemoglobin carries CO₂ bound to haemoglobin. Oxyhaemoglobin is formed when O₂ binds to haemoglobin. [NCERT Ed. 2025-26, Class 11th, Page No. 189, 190] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q3',
    qNumber: 3,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Additional volume of air, a person can expire by a forcible expiration is called:',
    options: ['TV.', 'ERV.', 'IRV.', 'EC.'],
    correctOptionIndex: 1,
    detailedSolution:
      'Expiratory Reserve Volume (ERV) is the additional volume of air, a person can expire by a forcible expiration. This averages 1000 mL to 1100 mL. [New NCERT Class 11th Page No. 186] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q4',
    qNumber: 4,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Factors affecting the rate of diffusion is/are:',
    options: ['pressure gradient.', 'solubility of gases.', 'thickness of membrane.', 'all of these'],
    correctOptionIndex: 3,
    detailedSolution:
      'Exchange of gases occurs between alveoli and blood as well as between blood and tissues. O₂ and CO₂ are exchanged in these sites by simple diffusion mainly based on pressure/concentration gradient. Solubility of the gases as well as the thickness of the membranes involved in diffusion are also important factors that affect the rate of diffusion. [New NCERT Class 11th Page No. 187] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q5',
    qNumber: 5,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'A person breathing normally at rest, takes in and expels approximately half a litre of air during each respiratory cycle. This is called:',
    options: [
      'inspiratory reserve volume.',
      'tidal volume.',
      'expiratory reserve volume.',
      'vital capacity.',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'Tidal volume is volume of air inspired or expired during a normal respiration. It is approx. 500 mL, i.e., a healthy man can inspire or expire approximately 6000 to 8000 mL of air per minute. [New NCERT Class 11th Page No. 186] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q6',
    qNumber: 6,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Which of the following shows the correct sequence of passage of air in the body?',
    options: [
      'External nostrils → nasal chamber → pharynx → larynx → trachea → bronchi → bronchioles → alveoli',
      'Nasal chamber → external nostril → larynx → pharynx → trachea → bronchioles → bronchi → alveoli',
      'Nasal chamber → external nostrils → larynx → pharynx → trachea → bronchi → bronchioles → alveoli',
      'Nasal chamber → external nostril → larynx → trachea → pharynx → bronchioles → bronchi → alveoli',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Correct sequence of passage of air in the body: External nostrils → nasal chamber → pharynx → larynx → trachea → bronchi → bronchioles → alveoli. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q7',
    qNumber: 7,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'We can increase the strength of inspiration and expiration with the help of additional muscles which are present in the:',
    options: ['intestine.', 'diaphragm.', 'abdomen.', 'thorax.'],
    correctOptionIndex: 2,
    detailedSolution:
      'We have the ability to increase the strength of inspiration and expiration with the help of additional muscles in the abdomen. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q8',
    qNumber: 8,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Match List-I with List-II.\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List-I (Organisms)',
      rightTitle: 'List-II (Mode of respiration)',
      rows: [
        { leftCode: '(A)', leftText: 'Earthworm', rightCode: 'I', rightText: 'Pulmonary respiration' },
        { leftCode: '(B)', leftText: 'Human beings', rightCode: 'II', rightText: 'Branchial respiration' },
        { leftCode: '(C)', leftText: 'Mollusca', rightCode: 'III', rightText: 'Tracheal tubes respiration' },
        { leftCode: '(D)', leftText: 'Insects', rightCode: 'IV', rightText: 'Cutaneous respiration' },
      ],
    },
    options: [
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-II, C-I, D-III',
      'A-IV, B-I, C-II, D-III',
      'A-III, B-II, C-IV, D-I',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Earthworm: Cutaneous respiration; Human beings: Pulmonary respiration; Mollusca: Branchial respiration; Insects: Tracheal tube respiration. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q9',
    qNumber: 9,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'Given below are two statements:\nStatement I: Human beings have a significant ability to maintain the respiratory rhythm to suit the demands of the body.\nStatement II: Respiratory rhythm centre is primarily responsible for regulation of respiration in humans.\nIn the light of the above statements, choose the most appropriate answer from the options given below.',
    options: [
      'Statement I is correct but Statement II is incorrect.',
      'Statement I is incorrect but Statement II is correct.',
      'Both Statement I and Statement II are correct.',
      'Both Statement I and Statement II are incorrect.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Human beings have a specialised centre present in the medulla region of the brain called respiratory rhythm centre, which is primarily responsible for regulation of respiration. Both Statement I and Statement II are correct. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q10',
    qNumber: 10,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'How many O₂ molecules can bind with single molecule of Hb?',
    options: ['8', '6', '4', '4.5'],
    correctOptionIndex: 2,
    detailedSolution:
      'Hemoglobin (Hb) is a red-colored iron-containing pigment found in RBCs. Each molecule of hemoglobin is a tetramer consisting of four polypeptide chains (two alpha and two beta chains), each containing a heme group with an iron atom (Fe²⁺) at its center. One O₂ molecule binds to each iron atom, so a single Hb molecule can carry a maximum of four molecules of O₂. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q11',
    qNumber: 11,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'Which of the following is a chronic disorder caused by damage to alveolar walls, reducing the respiratory surface?',
    options: ['Asthma', 'Emphysema', 'Bronchitis', 'Pneumonia'],
    correctOptionIndex: 1,
    detailedSolution:
      'Emphysema is a chronic disorder where the alveolar walls are damaged, reducing the surface area available for gas exchange. Cigarette smoking is a major cause of this condition. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q12',
    qNumber: 12,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'A thin-elastic cartilaginous flap which prevents the entry of food into the larynx is known as',
    options: ['Glottis', 'Wind pipe', 'Epiglottis', 'Bronchiole'],
    correctOptionIndex: 2,
    detailedSolution:
      'The epiglottis is a thin, elastic, cartilaginous flap that prevents the entry of food into the larynx and trachea during swallowing by covering the glottis. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q13',
    qNumber: 13,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Mammalian lungs have an enormous number of minute alveoli (air sacs). This is to allow',
    options: [
      'more space for increasing the volume of inspired air',
      'more surface area for diffusion of gases',
      'more spongy texture for keeping lungs in proper shape',
      'more nerve supply to keep the lungs working',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'Mammalian lungs have an enormous number of minute alveoli (air sacs) to allow more surface area for diffusion of gases. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q14',
    qNumber: 14,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'How many of the following structures are used for the generation of pressure gradient between lungs and atmospheric air for the movement of air?',
    boxItems: [
      'External intercostal muscles',
      'Trachea',
      'Diaphragm',
      'Internal intercostal muscles',
      'Larynx',
    ],
    options: ['One', 'Two', 'Three', 'Four'],
    correctOptionIndex: 2,
    detailedSolution:
      'The diaphragm and a specialised set of muscles – external and internal intercostals between the ribs – help in generation of pressure gradients for the movement of air (3 structures). Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q15',
    qNumber: 15,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Recognise the figure and find out the correct match.',
    imageUrl: '/assets/nbt_test_02_q15.png',
    imageAlt: 'Mechanism of breathing showing (a) diaphragm contracted and ribs raised, and (b) diaphragm relaxed and ribs lowered',
    options: [
      'a–inspiration, b–expiration',
      'a–expiration, b–inspiration',
      'a–inspiration, b–inspiration',
      'a–expiration, b–expiration',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'In figure (a), the diaphragm is contracted and flattened while ribs/sternum are raised, increasing thoracic volume and creating negative intra-pulmonary pressure to draw air in (inspiration). In figure (b), the diaphragm is relaxed and dome-shaped while ribs return to original position, reducing thoracic volume and pushing air out (expiration). Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q16',
    qNumber: 16,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Lower invertebrates such as sponges or coelenterates exchange respiratory gases through:',
    options: [
      'simple diffusion over the entire body surface.',
      'tracheal tubes.',
      'lungs.',
      'gills.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Lower invertebrates like sponges, coelenterates, flatworms, etc., exchange O₂ with CO₂ by simple diffusion over their entire body surface. [NCERT (2025-26) Class 11th Page No. 183] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q17',
    qNumber: 17,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Which of the following statements is correct regarding carbonic anhydrase?',
    options: [
      'This enzyme is important for the conversion of CO₂ and water into carbamino-haemoglobin and vice versa.',
      'It is present in large amounts in plasma.',
      'Small quantities of it are also present in the RBCs.',
      'This enzyme is important for 70 percent of the transport of CO₂.',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'RBCs contain a very high concentration of the enzyme carbonic anhydrase and minute quantities of the same is present in the plasma too. This enzyme facilitates the conversion of CO₂ and water into bicarbonates (accounting for ~70% of CO₂ transport through blood). [NCERT (2025-26) Class 11th Page No. 189, 190] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q18',
    qNumber: 18,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Match the List-I with List-II.\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List-I',
      rightTitle: 'List-II',
      rows: [
        { leftCode: '(A)', leftText: 'Larynx', rightCode: '(I)', rightText: 'Lid of glottis' },
        { leftCode: '(B)', leftText: 'Trachea', rightCode: '(II)', rightText: 'Air sacs' },
        { leftCode: '(C)', leftText: 'Alveoli', rightCode: '(III)', rightText: 'Voice box' },
        { leftCode: '(D)', leftText: 'Epiglottis', rightCode: '(IV)', rightText: 'Wind pipe' },
      ],
    },
    options: [
      'A-III, B-I, C-II, D-IV',
      'A-III, B-IV, C-I, D-II',
      'A-II, B-IV, C-III, D-I',
      'A-III, B-IV, C-II, D-I',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'Larynx: Voice box; Trachea: Wind pipe; Alveoli: Air sacs; Epiglottis: Lid of glottis. Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q19',
    qNumber: 19,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Contraction of diaphragm increases the volume of thoracic chamber in the:',
    options: [
      'antero-posterior axis.',
      'dorso-ventral axis.',
      'ventro-lateral axis.',
      'dorso-lateral axis.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Inspiration is initiated by the contraction of diaphragm which increases the volume of thoracic chamber in the antero-posterior axis. Contraction of external inter-costal muscles lifts up the ribs and sternum, increasing volume in the dorso-ventral axis. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q20',
    qNumber: 20,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'The thoracic chamber is formed dorsally by the __(X)___ and laterally by the __(Y)___.\nChoose the option which fills the blanks correctly.',
    options: [
      '(X): sternum, (Y): vertebral column',
      '(X): vertebral column, (Y): ribs',
      '(X): ribs, (Y): sternum',
      '(X): diaphragm, (Y): ribs',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'The thoracic chamber is formed dorsally by the vertebral column, ventrally by the sternum, laterally by the ribs and on the lower side by the dome-shaped diaphragm. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q21',
    qNumber: 21,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'What is the partial pressure of O₂ in tissues?',
    options: ['104 mmHg', '40 mmHg', '159 mmHg', '45 mmHg'],
    correctOptionIndex: 1,
    detailedSolution:
      'Partial pressure of O₂ in atmospheric air is 159 mmHg, alveoli is 104 mmHg, deoxygenated blood is 40 mmHg, oxygenated blood is 95 mmHg, and tissues is 40 mmHg. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q22',
    qNumber: 22,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'How many of the given structures in the box below are surrounded by incomplete cartilaginous rings?',
    boxItems: ['Trachea', 'Pharynx', 'Secondary bronchi', 'Primary bronchi', 'Alveoli'],
    options: ['One only', 'Four only', 'Three only', 'Two only'],
    correctOptionIndex: 2,
    detailedSolution:
      'The structures from the given list surrounded by incomplete cartilaginous rings are: Trachea, Primary bronchi, and Secondary bronchi (3 structures). Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q23',
    qNumber: 23,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Spirometer is useful in assessment of all the following pulmonary functions except;',
    options: [
      'Vital Capacity (VC).',
      'Residual volume.',
      'Inspiratory Capacity (IC).',
      'Expiratory Capacity (EC).',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'A spirometer cannot measure residual volume (RV) because the air left in lungs after forceful expiration cannot be exhaled into the instrument. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q24',
    qNumber: 24,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Mark the correct statement from the following.',
    options: [
      'Tracheal rings are made of cartilage.',
      'Dorsal side of thoracic chamber is formed by sternum.',
      'Expiration occurs when there is negative pressure in lungs.',
      'Bronchi are the main site for exchange of gases in the lungs.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'The trachea is supported by incomplete cartilaginous rings. Dorsal side of the thoracic chamber is formed by the vertebral column (not sternum), expiration occurs due to positive intra-pulmonary pressure, and alveoli are the main site of gas exchange. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q25',
    qNumber: 25,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'The partial pressure of CO₂ is minimum in the:',
    options: ['atmospheric air.', 'alveoli.', 'deoxygenated blood.', 'oxygenated blood.'],
    correctOptionIndex: 0,
    detailedSolution:
      'The partial pressure of CO₂ is minimum in the atmospheric air, i.e., 0.3 mmHg. [NCERT (2025-26) Class 11th Page No. 187] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q26',
    qNumber: 26,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Structure which does not contribute to the breathing movement in mammals is;',
    options: ['larynx.', 'ribs.', 'diaphragm.', 'intercostal muscles.'],
    correctOptionIndex: 0,
    detailedSolution:
      'Structures which contribute to breathing movements in mammals are the diaphragm, intercostal muscles, and ribs. Larynx is a cartilaginous sound box. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q27',
    qNumber: 27,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'The maximum volume of air a person can breathe in after a forceful expiration is known as:',
    options: [
      'Expiratory capacity',
      'Vital capacity',
      'Inspiratory capacity',
      'Total lung capacity',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'Vital capacity (VC) is the maximum volume of air a person can breathe in after a forced expiration (VC = ERV + TV + IRV). Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q28',
    qNumber: 28,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Common passage for food and air is:',
    options: ['trachea.', 'larynx.', 'pharynx.', 'bronchi.'],
    correctOptionIndex: 2,
    detailedSolution:
      'The nasal chamber opens into the pharynx, a portion of which is the common passage for food and air. [NCERT Ed. 2025-26, Class 11th, Page No. 184] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q29',
    qNumber: 29,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Which factors favour the binding of CO₂ with Hb in tissues?',
    options: [
      'High pCO₂ and high pO₂',
      'Low pCO₂ and high pO₂',
      'Low pCO₂ and low pO₂',
      'High pCO₂ and low pO₂',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'The binding of CO₂ with haemoglobin (Hb) to form carbamino-haemoglobin is favoured in tissues by High pCO₂ (tissues generate CO₂ as metabolic waste) and Low pO₂ (higher Hb affinity for CO₂ when O₂ is low). Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q30',
    qNumber: 30,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R:\nAssertion A: The part starting with the external nostrils up to the terminal bronchioles constitute the exchange part.\nReason R: Exchange part is the site of actual diffusion of O₂ and CO₂ between blood and atmospheric air.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'A is true but R is false.',
      'A is false but R is true.',
      'Both A and R are true and R is the correct explanation of A.',
      'Both A and R are true but R is not the correct explanation of A.',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'The part starting with the external nostrils up to the terminal bronchioles constitutes the conducting part (not the exchange part). The alveoli and their ducts form the respiratory or exchange part, which is the site of actual diffusion of O₂ and CO₂ between blood and atmospheric air. Thus A is false and R is true. [NCERT Ed. 2025-26, Class 11th, Page No. 185] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q31',
    qNumber: 31,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'The figure given below shows a small part of human lung where exchange of gases takes place. Which of the following options is correctly identified along with its function?',
    imageUrl: '/assets/nbt_test_02_q31.png',
    imageAlt: 'Section of alveolus with pulmonary capillary showing labels A (alveolar cavity), B (RBC), C (pulmonary capillary/arteriole), and D (basement/wall)',
    options: [
      'B: Red blood cell - transport of CO₂ mainly',
      'C: Arterial capillary - passes oxygen to tissues',
      'A: Alveolar cavity - main site of exchange of respiratory gases',
      'D: Capillary wall - exchange of O₂ and CO₂ takes place here',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'A is the alveolar cavity, which is indeed the primary/main site of exchange of respiratory gases. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q32',
    qNumber: 32,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'Nearly ____A____ percent of CO₂ is carried as bicarbonate whereas ____B____ percent of CO₂ is transported by RBCs.\nIdentify the option describing A and B correctly.',
    options: [
      'A: 20-25  |  B: 70',
      'A: 70     |  B: 7',
      'A: 70     |  B: 20-25',
      'A: 20-25  |  B: 7',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Nearly 20-25 per cent of CO₂ is transported by RBCs in the form of carbamino-haemoglobin complex, whereas 70 per cent of it is carried as bicarbonate. [NCERT (2025-26) Class 11th Page No. 189] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q33',
    qNumber: 33,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'What are the characteristics of alveoli?',
    options: [
      'Very thin, irregular walled and highly vascularised',
      'Thick and smooth membrane',
      'Network of blood capillaries and thick-walled',
      'Thick, regular walled and lack of blood vessels',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Alveoli are very thin, irregular-walled and highly vascularised bag-like structures at the terminal ends of the respiratory tree. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q34',
    qNumber: 34,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Which of the following group of animals respire through lungs?',
    options: [
      'Earthworm and insects',
      'Sponges, coelenterates and flatworms',
      'Fishes and aquatic arthropods',
      'Reptiles, birds and mammals',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'Amphibians, reptiles, birds and mammals respire through vascularised bags called lungs. [Old NCERT Class 11th Page No. 182] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q35',
    qNumber: 35,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'Trachea is a straight tube extending up to the mid-thoracic cavity which divides at the level of;',
    options: [
      '5th thoracic vertebrae.',
      '4th thoracic vertebrae.',
      '3rd thoracic vertebrae.',
      '7th thoracic vertebrae.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Trachea is a straight tube extending up to the mid-thoracic cavity, which divides at the level of 5th thoracic vertebrae into a right and left primary bronchi. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q36',
    qNumber: 36,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Which of the following are functions of conducting part of the respiratory system?',
    options: [
      'Removal of foreign particles from incoming air.',
      'Humidifies incoming air',
      'Bring the temperature of incoming air to body temperature',
      'All the above',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'The conducting part transports atmospheric air to the alveoli, clears it from foreign particles, humidifies and also brings the air to body temperature. Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q37',
    qNumber: 37,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'On an average, a healthy human breathes how many times/minute',
    options: ['20 to 40', '72 to 75', '3 to 5', '12 to 16'],
    correctOptionIndex: 3,
    detailedSolution:
      'On an average, a healthy human breathes 12 to 16 times/minute. Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q38',
    qNumber: 38,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'In which of the following disorders is difficulty breathing causing wheezing due to inflammation of the bronchi and bronchioles observed?',
    options: ['Emphysema', 'Asthma', 'Pleurisy', 'Tuberculosis'],
    correctOptionIndex: 1,
    detailedSolution:
      'Asthma is a difficulty in breathing causing wheezing due to inflammation of bronchi and bronchioles. It leads to narrowing of the airways, coughing, shortness of breath, and chest tightness. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q39',
    qNumber: 39,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText:
      'Select the correct events that occur during inspiration.\n(1) Contraction of diaphragm\n(2) Contraction of external inter-costal muscles\n(3) Pulmonary volume decreases\n(4) Intra pulmonary pressure increases',
    options: ['(1) and (2)', '(3) and (4)', '(1), (2) and (4)', 'only (4)'],
    correctOptionIndex: 0,
    detailedSolution:
      'During inspiration, contraction of diaphragm moves it downward and contraction of external inter-costal muscles lifts the ribs and sternum outward. Together these expand pulmonary volume and decrease intra-pulmonary pressure below atmospheric pressure. Therefore (1) and (2) are correct. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-02-zoo-q40',
    qNumber: 40,
    topic: TOPIC_BREATHING,
    marks: 4,
    questionText: 'Select the incorrect statement.',
    options: [
      'Respiration is the catabolic process.',
      'Mechanisms of breathing depend mainly on habitats and levels of organisation of the organism.',
      'Reduction in pH of blood will not alter the breathing rate.',
      'pO₂ in alveoli is always considerably less than that in the atmosphere.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Receptors associated with the aortic arch and carotid artery recognise changes in CO₂ and H⁺ concentration (reduction in blood pH) and send necessary signals to the rhythm centre for remedial actions (increasing breathing rate). Thus Statement (3) is incorrect. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
];

export const NBT_TEST_02_BREATHING_PAPER: MockExamPaper = {
  id: 'nbt-test-02-breathing-yakeen-2027',
  examTitle: 'NBT Test-02: Breathing and Exchange of Gases (Yakeen NEET 2.0)',
  subject: 'NEET Zoology • Human Physiology (Breathing and Exchange of Gases)',
  code: 'NBT-TEST-02-ZOO-40Q',
  durationMinutes: 45,
  totalMarks: 160,
  sourcePdfName: 'NBT_Test_Paper_Breathing_and_Exchange_of_Gases_Yakeen_2_0_2027_Uploaded.pdf',
  instructions: [
    '40 NCERT-aligned Zoology MCQs from Breathing and Exchange of Gases (NBT Test-02).',
    'Marking scheme: +4 Marks for every correct answer, -1 Mark penalty for each wrong answer.',
    'Time limit: 45 minutes (160 Maximum Marks) with official Answer Key & NCERT Solutions.',
  ],
  questions: nbtTest02Questions,
};
