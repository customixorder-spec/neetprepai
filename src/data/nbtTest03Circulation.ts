import { MockExamPaper, ExamQuestion } from '../types';

const TOPIC_CIRCULATION = 'Body Fluids And Circulation';
const GRADING = '+4 Marks for correct answer; -1 Mark penalty for wrong answer.';

const nbtTest03Questions: ExamQuestion[] = [
  {
    id: 'nbt-03-zoo-q1',
    qNumber: 1,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'The haemoglobin content per 100 ml of blood of a normal healthy human adult is:',
    options: ['5-11 gm.', '25-30 gm.', '17-20 gm.', '12 - 16 gm.'],
    correctOptionIndex: 3,
    detailedSolution:
      'A healthy individual has 12 - 16 gms of haemoglobin in every 100 ml of blood. Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q2',
    qNumber: 2,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Atrio-ventricular node (AVN) is present in:',
    options: [
      'upper left corner of the right atrium.',
      'upper right corner of the right atrium.',
      'lower left corner of the right atrium.',
      'lower left corner of the left atrium.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Atrio-ventricular node (AVN) is seen in the lower left corner of the right atrium close to the atrio-ventricular septum. [NCERT (2025-26) Class 11th Page No. 199] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q3',
    qNumber: 3,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Identify the given below diagram of blood cell and select the correct option which states its function.',
    imageUrl: '/assets/nbt_test_03_q3.png',
    imageAlt: 'Microscopic diagram of a multi-lobed granulocyte (Neutrophil)',
    options: [
      'Basophils-resist infections',
      'Eosinophils-involved in inflammatory reaction',
      'Neutrophils-phagocytic cells',
      'Erythrocytes-transport of gases',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'The diagram represents a Neutrophil (multi-lobed nucleus). Neutrophils are the most abundant cells (60-65 per cent) of total WBCs and are phagocytic cells which destroy foreign organisms entering the body. [New NCERT Class 11th Page No. 194] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q4',
    qNumber: 4,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Chordae tendinae are found in:',
    options: [
      'atria of the heart.',
      'ventricles of the brain.',
      'ventricles of the heart.',
      'systemic arteries.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Chordae tendinae are found in the ventricles of the heart, connecting the papillary muscles to the tricuspid and bicuspid valves to prevent their inversion into atria. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q5',
    qNumber: 5,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'The recording (ECG) of the heart activity is taken by the machine;',
    options: [
      'electrocardiogram.',
      'electrocardiograph.',
      'electroencephalograph.',
      'Both (1) and (2)',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'The electrocardiograph is the machine used to obtain an electrocardiogram (ECG), which is a graphical representation of the electrical activity of the heart during a cardiac cycle. [NCERT Ed. 2025-26, 11th, Page No. 200] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q6',
    qNumber: 6,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'The diagram given here is the standard ECG of a normal person. The P-wave represents:',
    imageUrl: '/assets/nbt_test_03_q6.png',
    imageAlt: 'Standard ECG trace labelled with P, Q, R, S, and T waves',
    options: [
      'End of atrial systole.',
      'End of ventricular diastole.',
      'Contraction of both the atria.',
      'Initiation of the ventricular contraction',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'The P-wave represents the electrical excitation (or depolarisation) of the atria, which leads to the contraction of both the atria. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q7',
    qNumber: 7,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Find out the incorrect statement:',
    options: [
      'Globulins are primarily involved in the defence mechanism of body.',
      'Albumin is mainly the osmotic protein of blood.',
      'Plasma without clotting factor is called serum.',
      'The factors for coagulation of blood are also present in the plasma in an active form.',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'Factors for coagulation or clotting of blood are also present in the plasma in an inactive form (not active form). Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q8',
    qNumber: 8,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Match List-I with List-II:\nChoose the correct answer from the options given below:',
    matchTable: {
      leftTitle: 'List-I',
      rightTitle: 'List-II',
      rows: [
        { leftCode: '(A)', leftText: 'Hypertension', rightCode: '(I)', rightText: 'High blood pressure' },
        { leftCode: '(B)', leftText: 'Tunica externa', rightCode: '(II)', rightText: 'Squamous endothelium' },
        { leftCode: '(C)', leftText: 'Tunica intima', rightCode: '(III)', rightText: 'Fibrous connective tissues' },
        { leftCode: '(D)', leftText: 'Tunica media', rightCode: '(IV)', rightText: 'Smooth muscle and elastic fibres' },
      ],
    },
    options: [
      'A-I, B-III, C-II, D-IV',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-I, C-II, D-III',
      'A-III, B-I, C-II, D-IV',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Hypertension: High blood pressure; Tunica externa: Fibrous connective tissues; Tunica intima: Squamous endothelium; Tunica media: Smooth muscle and elastic fibres. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q9',
    qNumber: 9,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Which of the following type of leucocytes is primarily responsible for immune responses against specific pathogens?',
    options: ['Neutrophils', 'Basophils', 'Lymphocytes', 'Eosinophils'],
    correctOptionIndex: 2,
    detailedSolution:
      'Lymphocytes (20-25 per cent) are of two major types – ‘B’ and ‘T’ forms. Both B and T lymphocytes are responsible for immune responses of the body. [New NCERT Class 11th Page No. 195] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q10',
    qNumber: 10,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Select the incorrect statement.',
    options: [
      'Angina is a symptom of acute chest pain.',
      'Eosinophils are associated with allergic reactions.',
      'Neutrophils are cell fragments produced from megakaryocytes.',
      'To obtain a standard ECG, a patient is connected to the machine with three electrical leads.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Platelets (also called thrombocytes) are cell fragments produced from megakaryocytes (special cells in the bone marrow), not neutrophils. [New NCERT Class 11th Page No. 195] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q11',
    qNumber: 11,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Which wave of human heart out of PQRST is used for determining the heartbeat of an individual?',
    options: ['P', 'QRS', 'T', 'RS'],
    correctOptionIndex: 1,
    detailedSolution:
      'By counting the number of QRS complexes that occur in a given time period, one can determine the heart beat rate of an individual. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q12',
    qNumber: 12,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Which of the following blood groups enables a person to give blood to any person?',
    options: ['A⁺', 'B⁻', 'AB⁺', 'O⁻'],
    correctOptionIndex: 3,
    detailedSolution:
      'People with O negative (O⁻) blood are considered universal donors because their RBCs lack A, B, and Rh surface antigens and can be safely transfused to individuals of any blood group. Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q13',
    qNumber: 13,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'The \'Lub\' and "Dub" heart sound are due to;',
    options: [
      'opening of heart valves.',
      'action of pulmonary vein.',
      'closing of heart valves.',
      'activity of pace maker.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'The first heart sound (lub) is associated with the closure of the tricuspid and bicuspid valves whereas the second heart sound (dub) is associated with the closure of the semilunar valves. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q14',
    qNumber: 14,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Which of the following statements are correct?\nA. Ca⁺² is necessary for blood coagulation.\nB. Clot or coagulam formed mainly of a network of threads called fibrins.\nC. Clotting of blood involves changes of fibrinogen to fibrin by thrombin.\nD. Blood clotting involves cascading process involving a number of factors present in the active form always.',
    options: ['A, C and D', 'B and D', 'A, B and C', 'C and D only'],
    correctOptionIndex: 2,
    detailedSolution:
      'Statements A, B, and C are correct. Statement D is incorrect because clotting factors are normally present in an inactive state in plasma and become activated sequentially in a cascade process. [NEW NCERT 11th Page No. 196] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q15',
    qNumber: 15,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Which of the following is correct about complete double circulation?',
    options: [
      'There are two separate circulatory pathways.',
      'There is no mixing of oxygenated and deoxygenated blood.',
      'The left atrium receive oxygenated blood and the right atrium receive deoxygenated blood.',
      'All of these',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'In birds and mammals, oxygenated and deoxygenated blood received by left and right atria pass on to ventricles of the same sides and are pumped out without any mixing via two separate circulatory pathways (pulmonary and systemic), constituting complete double circulation. [New NCERT Class 11th Page No. 194] Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q16',
    qNumber: 16,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Heart of human has:',
    options: [
      'two small upper atria and two large lower ventricles.',
      'two large upper atria and two small lower ventricles.',
      'two large upper ventricles and two small lower atria.',
      'two atria and two ventricles of same size.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Human heart has four chambers, two relatively small upper chambers called atria and two larger lower chambers called ventricles. [NCERT (2025-26) Class 11th Page No. 199] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q17',
    qNumber: 17,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Universal recipient blood group',
    options: ['O⁻ᵛᵉ', 'AB⁻ᵛᵉ', 'O⁺ᵛᵉ', 'AB⁺ᵛᵉ'],
    correctOptionIndex: 3,
    detailedSolution:
      'AB⁺ᵛᵉ individuals have A, B, and Rh antigens on RBCs and lack anti-A, anti-B, and anti-Rh antibodies in plasma, making them universal recipients. Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q18',
    qNumber: 18,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Given below are two statements.\nStatement I: An adrenal medullary hormone can increase cardiac output.\nStatement II: RBCs have an average life span of 120 days.\nIn the light of the above statements, choose the most appropriate answer from the options given below.',
    options: [
      'Statement I is correct but Statement II is incorrect.',
      'Statement I is incorrect but Statement II is correct.',
      'Both Statement I and Statement II are correct.',
      'Both Statement I and Statement II are incorrect.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Adrenal medullary hormones (adrenaline/noradrenaline) can increase the cardiac output, and RBCs have an average life span of 120 days after which they are destroyed in the spleen. Both statements are correct. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q19',
    qNumber: 19,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Name the blood cells, whose reduction in number can cause clotting disorder, leading to excessive loss of blood from the body.',
    options: ['Erythrocytes', 'Leucocytes', 'Neutrophils', 'Thrombocytes'],
    correctOptionIndex: 3,
    detailedSolution:
      'Platelets (thrombocytes) release a variety of substances most of which are involved in coagulation/clotting of blood. A reduction in their number leads to clotting disorders and excessive blood loss. Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q20',
    qNumber: 20,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Given below are two statements:\nStatement I: Blood is a special connective tissue consisting of a fluid matrix, plasma, and formed elements.\nStatement II: Erythrocytes, leucocytes and platelets are collectively called formed elements.\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      'Statement I is correct but Statement II is incorrect.',
      'Statement I is incorrect but Statement II is correct.',
      'Both Statement I and Statement II are correct.',
      'Both Statement I and Statement II are incorrect.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Blood is a special connective tissue consisting of a fluid matrix, plasma, and formed elements. Erythrocytes, leucocytes and platelets are collectively called formed elements and constitute nearly 45% of blood. Both statements are correct. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q21',
    qNumber: 21,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Statement - I: Fibrin is formed by conversion of inactive fibrinogen in plasma by enzyme thrombin.\nStatement -II: RBCs are devoid of nucleus in most of mammals and are biconvex in shape.\nIn the light of above statements, choose the most appropriate answer from the options:-',
    options: [
      'Both statement-I and statement-II are incorrect',
      'Statement-I is correct but statement-II is incorrect',
      'Statement-I is incorrect but statement-II is correct',
      'Both statement-I and statement-II are correct',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'Fibrins are formed by the conversion of inactive fibrinogens in the plasma by the enzyme thrombin (Statement I is correct). RBCs are devoid of nucleus in most of the mammals and are biconcave in shape, not biconvex (Statement II is incorrect). [NCERT Ed. 2025-26, 11th, Page No. 194] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q22',
    qNumber: 22,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'What is correct for blood group O?',
    options: [
      'No antigens but both anti-a and anti-b antibodies are present',
      'A antigen and b antibody present',
      'Antigen and antibody both absent',
      'A and B antigens and a, b antibodies present',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Persons with blood group O do not have A or B antigens on their RBCs surface, but contain both anti-A and anti-B antibodies in the plasma. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q23',
    qNumber: 23,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Which of the following is associated with allergic reactions?',
    options: ['Neutrophils', 'Monocytes', 'Eosinophils', 'Lymphocyte'],
    correctOptionIndex: 2,
    detailedSolution:
      'Eosinophils (2-3 per cent) resist infections and are also associated with allergic reactions. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q24',
    qNumber: 24,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Which of the following is the main body fluid in the higher organisms for the transport of essential substances such as nutrients and oxygen?',
    options: ['Lymph', 'Blood', 'Serum', 'Pericardial fluid'],
    correctOptionIndex: 1,
    detailedSolution:
      'Blood is the most commonly used body fluid by most of the higher organisms including humans for transport of essential substances like nutrients and oxygen to body cells. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q25',
    qNumber: 25,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'In which of the following situations, is there a risk factor for children of incurring erythroblastosis foetalis?',
    options: [
      'mother is Rh +ve and father is Rh -ve',
      'mother is Rh -ve and father is Rh +ve',
      'mother is Rh +ve and father is Rh +ve',
      'mother is Rh –ve and father is Rh -ve',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'Erythroblastosis foetalis occurs when an Rh-negative mother carries an Rh-positive foetus (inherited from an Rh-positive father), particularly in subsequent pregnancies. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q26',
    qNumber: 26,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'If normal BP in an adult is 120/80 mmHg. In this measurement, 120 mmHg is the _____ pressure and 80 mmHg is ______ pressure.',
    options: [
      'diastolic, systolic',
      'systolic, diastolic',
      'pulse, diastolic',
      'pulse, systolic',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'In a blood pressure measurement of 120/80 mm Hg, 120 mm Hg is the systolic (pumping) pressure and 80 mm Hg is the diastolic (resting) pressure. [NCERT 11th Edition 2025-26 Page No. 202] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q27',
    qNumber: 27,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Statement I: The coagulum is formed of network of threads called thrombins in blood clotting.\nStatement II: Spleen is the graveyard of erythrocytes',
    options: [
      'Statement I is incorrect but statement II is correct',
      'Both statement I and statement II are correct',
      'Both statement I and statement II are incorrect',
      'Statement I is correct but statement II is incorrect',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'The coagulum is formed of a network of threads called fibrins (not thrombins), so Statement I is incorrect. The spleen destroys old and damaged RBCs and is known as the graveyard of erythrocytes (Statement II is correct). Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q28',
    qNumber: 28,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Given below are two statements:\nStatement I: The heart sounds can be easily heard through a stethoscope.\nStatement II: Calcium ions play a very important role in clotting.\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      'Statement I is correct but Statement II is incorrect.',
      'Statement I is incorrect but Statement II is correct.',
      'Both Statement I and Statement II are correct.',
      'Both Statement I and Statement II are incorrect.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Heart sounds (lub and dub) can be easily heard through a stethoscope, and calcium ions (Ca²⁺) play a very important role in blood clotting. Both statements are correct. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q29',
    qNumber: 29,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Given below are two statements:\nStatement I: High blood pressure can cause heart disease and damage the brain and kidneys.\nStatement II: Heart failure is the same as cardiac arrest.\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      'Statement I is correct but Statement II is incorrect.',
      'Statement I is incorrect but Statement II is correct.',
      'Both Statement I and Statement II are correct.',
      'Both Statement I and Statement II are incorrect.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'High blood pressure leads to heart diseases and also affects vital organs like brain and kidney (Statement I is correct). Heart failure means the heart is not pumping blood effectively enough to meet body needs, which is different from cardiac arrest when the heart stops beating (Statement II is incorrect). [New NCERT Class 11th Page No. 203] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q30',
    qNumber: 30,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText:
      'Leucocytes are lesser in number which average ________ mm⁻³ of blood.\nChoose the option that fills the blank correctly.',
    options: ['60,000 – 80,000', '5 – 5.5 million', '6000 – 8000', '1,50,000 – 3,500,00'],
    correctOptionIndex: 2,
    detailedSolution:
      'Leucocytes are nucleated and relatively lesser in number which averages 6000–8000 mm⁻³ of blood. [New NCERT Class 11th Page No. 194] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q31',
    qNumber: 31,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Blood group is due to;',
    options: [
      'specific antigens on the surface of WBCs.',
      'specific antibodies on the surface of RBCs.',
      'specific antigens on the surface of RBCs.',
      'type of haemoglobin.',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'ABO and Rh blood groups are classified based on the presence or absence of specific surface antigens on red blood cells (RBCs). Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q32',
    qNumber: 32,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Which of the following type of cells form as a result of fragmentation of megakaryocytes?',
    options: ['RBCs', 'WBCs', 'Platelets', 'Osteocyte'],
    correctOptionIndex: 2,
    detailedSolution:
      'Platelets (thrombocytes) are cell fragments produced from megakaryocytes (special cells in the bone marrow). Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q33',
    qNumber: 33,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Select the incorrect option from the following.',
    options: [
      'Fishes have a 2-chambered heart with an atrium and a ventricle',
      'Amphibians have a 3-chambered heart with one atrium and two ventricles',
      'crocodiles possess a 4-chambered heart with two atria and two ventricles',
      'mammals possess a 4-chambered heart with two atria and two ventricles',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'Amphibians and reptiles (except crocodiles) have a 3-chambered heart with two atria and a single ventricle (not one atrium and two ventricles). [NCERT Ed. 2025-26, 11th, Page No. 197] Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q34',
    qNumber: 34,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Which one indicates hypertension?',
    options: ['120/80 mmHg', '80/120 mmHg', '140/90 mmHg', '40/60 mmHg'],
    correctOptionIndex: 2,
    detailedSolution:
      'If repeated checks of blood pressure of an individual is 140/90 (140 over 90) or higher, it shows hypertension. Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q35',
    qNumber: 35,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'The following are the major proteins of plasma:',
    options: [
      'Globulin, Bilirubin and fibrinogen.',
      'Haemoglobin, fibrinogen and albumin.',
      'Globulin, albumin and Haemoglobin.',
      'Albumin, globulin and fibrinogen.',
    ],
    correctOptionIndex: 3,
    detailedSolution:
      'Fibrinogen, globulins, and albumins are the major proteins of plasma. Correct Option: (4).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q36',
    qNumber: 36,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Albumins contained in human blood plasma are primarily involved in:',
    options: [
      'maintaining osmotic balance of body fluids.',
      'inflammatory reactions.',
      'clotting of blood.',
      'defense mechanisms of the body.',
    ],
    correctOptionIndex: 0,
    detailedSolution:
      'Fibrinogens are needed for clotting or coagulation of blood. Globulins primarily are involved in defense mechanisms of the body and the albumins help in osmotic balance. [NCERT Ed. 2025-26, 11th, Page No. 194] Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q37',
    qNumber: 37,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'A person with antigen A in RBCs and antibody anti-B in plasma belongs to blood group',
    options: ['A', 'B', 'O', 'A B'],
    correctOptionIndex: 0,
    detailedSolution:
      'A person with antigen A on RBCs and antibody anti-B in plasma belongs to blood group A. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q38',
    qNumber: 38,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'Find the correct descending order of percentage proportion of leucocytes in human blood.',
    options: [
      'Neutrophils → Basophils → Lymphocytes → Acidophils (Eosinophils) → Monocytes',
      'Monocytes → Neutrophils → Lymphocytes → Acidophils → Basophils',
      'Neutrophils → Lymphocytes → Monocytes → Acidophils → Basophils',
      'Lymphocytes → Acidophils → Basophils → Neutrophils → Monocytes',
    ],
    correctOptionIndex: 2,
    detailedSolution:
      'Descending order of WBC percentage: Neutrophils (60–65%) → Lymphocytes (20–25%) → Monocytes (6–8%) → Acidophils/Eosinophils (2–3%) → Basophils (0.5–1%). [NCERT Ed. 2025-26, 11th, Page No. 194] Correct Option: (3).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q39',
    qNumber: 39,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'The most active phagocytic white blood cells are:',
    options: [
      'Eosinophils and lymphocytes',
      'Neutrophils and monocytes',
      'Neutrophils and eosinophils',
      'Lymphocytes and macrophages',
    ],
    correctOptionIndex: 1,
    detailedSolution:
      'Neutrophils and monocytes (6–8 per cent) are phagocytic cells which destroy foreign organisms entering the body. Correct Option: (2).',
    gradingCriteria: GRADING,
  },
  {
    id: 'nbt-03-zoo-q40',
    qNumber: 40,
    topic: TOPIC_CIRCULATION,
    marks: 4,
    questionText: 'All veins carry deoxygenated blood except',
    options: ['pulmonary vein', 'hepatic vein', 'hepatic portal vein', 'renal vein'],
    correctOptionIndex: 0,
    detailedSolution:
      'Pulmonary veins carry oxygenated blood from the lungs back to the left atrium of the heart, whereas other systemic veins carry deoxygenated blood. Correct Option: (1).',
    gradingCriteria: GRADING,
  },
];

export const NBT_TEST_03_CIRCULATION_PAPER: MockExamPaper = {
  id: 'nbt-test-03-circulation-yakeen-2027',
  examTitle: 'NBT Test-03: Body Fluids And Circulation (Yakeen NEET 2.0)',
  subject: 'NEET Zoology • Human Physiology (Body Fluids And Circulation)',
  code: 'NBT-TEST-03-ZOO-40Q',
  durationMinutes: 45,
  totalMarks: 160,
  sourcePdfName: 'NBT_Test_Paper_Body_Fluids_and_Circulation_Yakeen_2_0_2027_Uploaded.pdf',
  instructions: [
    '40 NCERT-aligned Zoology MCQs from Body Fluids And Circulation (NBT Test-03).',
    'Marking scheme: +4 Marks for every correct answer, -1 Mark penalty for each wrong answer.',
    'Time limit: 45 minutes (160 Maximum Marks) with official Answer Key & NCERT Solutions.',
  ],
  questions: nbtTest03Questions,
};
