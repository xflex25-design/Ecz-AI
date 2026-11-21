import { ECZGradeLevel, ECZPastPaper, PastPaperQuestion, MarkingStep, SubjectGradeInput, BestSixResult } from '../types/ecz';

export const GRADE_12_SUBJECTS = [
  "Additional Mathematics",
  "Agricultural Science",
  "Art and Design",
  "Biology",
  "Chemistry (5070)",
  "Chitonga",
  "Cinyanja",
  "Civic Education",
  "Commerce",
  "Computer Studies",
  "Design and Technology",
  "English",
  "Fashion and Fabrics",
  "Food and Nutrition",
  "French",
  "Geography",
  "Geometrical and Mechanical Drawing",
  "History",
  "Home Management",
  "Icibemba",
  "Kiikaonde",
  "Literature in English",
  "Lunda",
  "Luvale",
  "Mathematics",
  "Metal Work",
  "Musical Arts Education",
  "Physical Education",
  "Physics (5054)",
  "Principles of Accounts",
  "Religious Education (2046)",
  "Religious Education (2044)",
  "Science",
  "Silozi",
  "Wood Work"
];

export const GRADE_9_SUBJECTS = [
  "Agricultural Science",
  "Art and Design",
  "Business Studies",
  "Cinyanja",
  "Civics",
  "Computer Studies",
  "Design and Technology",
  "English",
  "French",
  "Geography",
  "History",
  "Home Economics",
  "Icibemba",
  "Integrated Science",
  "Mathematics",
  "Musical Arts Education",
  "Office Practice",
  "Physical Education",
  "Religious Education",
  "Social Studies"
];

export const GRADE_7_SUBJECTS = [
  "Cinyanja",
  "Creative and Technology Studies",
  "English",
  "Expressive Arts",
  "Home Economics",
  "Icibemba",
  "Integrated Science",
  "Mathematics",
  "Social Studies",
  "Special Paper One",
  "Special Paper Two",
  "Technology Studies"
];

export function getSubjectsForGrade(grade: ECZGradeLevel): string[] {
  switch (grade) {
    case 'GRADE_7':
      return GRADE_7_SUBJECTS;
    case 'GRADE_9':
    case 'FORM_1':
    case 'FORM_2':
      return GRADE_9_SUBJECTS;
    case 'GRADE_12':
    case 'GCE':
    case 'FORM_3':
    case 'FORM_4':
      return GRADE_12_SUBJECTS;
    default:
      return GRADE_12_SUBJECTS;
  }
}

const g12Math2023P1Questions: PastPaperQuestion[] = [
  {
    id: "g12_math_2023_p1_q1",
    gradeLevel: "GRADE_12",
    subject: "Mathematics",
    year: 2023,
    paper: "Paper 1",
    section: "Section A",
    questionNumber: "Question 1",
    marks: 2,
    topic: "Indices & Powers",
    questionText: "Evaluate 27^(2/3) + 3^0.",
    options: ["10", "9", "7", "28"],
    correctAnswerIndex: 0,
    markingSchemeAnswer: "10",
    stepByStepExplanation: "Step 1: Express 27 as 3^3: (3^3)^(2/3) = 3^(3 * 2/3) = 3^2 = 9.\nStep 2: Any non-zero number to power 0 equals 1: 3^0 = 1.\nStep 3: Add results: 9 + 1 = 10.",
    steps: [
      { stepNumber: 1, title: "Simplify fractional index", working: "27^(2/3) = (3^3)^(2/3) = 3^2 = 9", markCode: "M1" },
      { stepNumber: 2, title: "Zero index rule", working: "3^0 = 1", markCode: "B1" },
      { stepNumber: 3, title: "Final sum", working: "9 + 1 = 10", markCode: "A1" }
    ]
  },
  {
    id: "g12_math_2023_p1_q2",
    gradeLevel: "GRADE_12",
    subject: "Mathematics",
    year: 2023,
    paper: "Paper 1",
    section: "Section A",
    questionNumber: "Question 2",
    marks: 2,
    topic: "Algebraic Expansions",
    questionText: "Simplify (3x - y)^2 - (3x + y)^2.",
    options: ["-12xy", "12xy", "0", "-6xy"],
    correctAnswerIndex: 0,
    markingSchemeAnswer: "-12xy",
    stepByStepExplanation: "Method 1: Expansion:\n(3x - y)^2 = 9x^2 - 6xy + y^2\n(3x + y)^2 = 9x^2 + 6xy + y^2\nSubtracting: (9x^2 - 6xy + y^2) - (9x^2 + 6xy + y^2) = -6xy - 6xy = -12xy.\n\nMethod 2: Difference of two squares a^2 - b^2 = (a - b)(a + b):\n[(3x - y) - (3x + y)][(3x - y) + (3x + y)] = (-2y)(6x) = -12xy.",
    steps: [
      { stepNumber: 1, title: "Expansion or difference of squares", working: "[(3x - y) - (3x + y)][(3x - y) + (3x + y)] or (9x^2 - 6xy + y^2) - (9x^2 + 6xy + y^2)", markCode: "M1" },
      { stepNumber: 2, title: "Accurate simplification", working: "-12xy", markCode: "A1" }
    ]
  },
  {
    id: "g12_math_2023_p1_q3",
    gradeLevel: "GRADE_12",
    subject: "Mathematics",
    year: 2023,
    paper: "Paper 1",
    section: "Section A",
    questionNumber: "Question 3",
    marks: 2,
    topic: "Vectors in 2D",
    questionText: "Given that vector a = (3, -4), find the unit vector in the direction of vector a.",
    options: ["1/5 (3, -4)", "(3/25, -4/25)", "(1/3, -1/4)", "5 (3, -4)"],
    correctAnswerIndex: 0,
    markingSchemeAnswer: "1/5 (3, -4) or (3/5, -4/5)",
    stepByStepExplanation: "Step 1: Compute magnitude |a| = √(3^2 + (-4)^2) = √(9 + 16) = √25 = 5.\nStep 2: The unit vector â is given by a / |a| = 1/5 (3, -4) = (3/5, -4/5).",
    steps: [
      { stepNumber: 1, title: "Calculate magnitude", working: "|a| = √(3^2 + (-4)^2) = 5", markCode: "M1" },
      { stepNumber: 2, title: "Unit vector formula", working: "â = 1/5 (3, -4) or (3/5, -4/5)", markCode: "A1" }
    ]
  },
  {
    id: "g12_math_2023_p1_q4",
    gradeLevel: "GRADE_12",
    subject: "Mathematics",
    year: 2023,
    paper: "Paper 1",
    section: "Section A",
    questionNumber: "Question 4",
    marks: 2,
    topic: "Exponential Equations",
    questionText: "Solve the equation 2^(2x - 1) = 1/32.",
    options: ["x = -2", "x = 2", "x = -3", "x = 3"],
    correctAnswerIndex: 0,
    markingSchemeAnswer: "x = -2",
    stepByStepExplanation: "Step 1: Express 1/32 as a power of 2: 1/32 = 1/(2^5) = 2^(-5).\nStep 2: Equate exponents because bases are equal: 2x - 1 = -5.\nStep 3: Solve for x: 2x = -5 + 1 = -4 => x = -2.",
    steps: [
      { stepNumber: 1, title: "Express RHS as power of 2", working: "1/32 = 2^(-5)", markCode: "M1" },
      { stepNumber: 2, title: "Equate indices and solve", working: "2x - 1 = -5 => 2x = -4 => x = -2", markCode: "A1" }
    ]
  },
  {
    id: "g12_math_2023_p1_q5",
    gradeLevel: "GRADE_12",
    subject: "Mathematics",
    year: 2023,
    paper: "Paper 1",
    section: "Section A",
    questionNumber: "Question 5",
    marks: 4,
    topic: "Arithmetic Progressions (AP)",
    questionText: "The third term of an Arithmetic Progression (AP) is 10 and the seventh term is 26. Find:\n(a) The first term 'a' and common difference 'd'.\n(b) The sum of the first 15 terms (S_15).",
    options: ["a = 2, d = 4, S_15 = 450", "a = 4, d = 2, S_15 = 360", "a = 2, d = 3, S_15 = 345", "a = 1, d = 4, S_15 = 435"],
    correctAnswerIndex: 0,
    markingSchemeAnswer: "a = 2, d = 4; S_15 = 450",
    stepByStepExplanation: "For an AP, T_n = a + (n - 1)d.\n(a) T_3 = a + 2d = 10 (Eq 1)\nT_7 = a + 6d = 26 (Eq 2)\nSubtract Eq 1 from Eq 2: 4d = 16 => d = 4.\nSubstitute into Eq 1: a + 2(4) = 10 => a = 10 - 8 = 2.\n(b) Sum formula S_n = n/2 [2a + (n - 1)d]:\nS_15 = 15/2 [2(2) + (15 - 1)(4)] = 15/2 [4 + 56] = 15/2 * 60 = 15 * 30 = 450.",
    steps: [
      { stepNumber: 1, title: "Form simultaneous equations", working: "a + 2d = 10, a + 6d = 26", markCode: "M1" },
      { stepNumber: 2, title: "Solve for d and a", working: "4d = 16 => d = 4, a = 2", markCode: "A1" },
      { stepNumber: 3, title: "Sum formula substitution", working: "S_15 = 15/2 [2(2) + 14(4)]", markCode: "M1" },
      { stepNumber: 4, title: "Evaluate sum", working: "S_15 = 450", markCode: "A1" }
    ]
  }
];

const g12Math2023P2Questions: PastPaperQuestion[] = [
  {
    id: "g12_math_2023_p2_q1",
    gradeLevel: "GRADE_12",
    subject: "Mathematics",
    year: 2023,
    paper: "Paper 2",
    section: "Section A",
    questionNumber: "Question 1",
    marks: 6,
    topic: "Quadratic Equations",
    questionText: "Solve the equation 3x^2 - 7x - 5 = 0, giving your answers correct to 2 decimal places.",
    options: ["x = 2.91 or x = -0.57", "x = 3.12 or x = -0.45", "x = 2.85 or x = -0.62", "x = 1.95 or x = -1.25"],
    correctAnswerIndex: 0,
    markingSchemeAnswer: "x = 2.91 or x = -0.57",
    stepByStepExplanation: "Using quadratic formula x = [-b ± √(b^2 - 4ac)] / (2a) where a = 3, b = -7, c = -5:\nx = [-(-7) ± √((-7)^2 - 4(3)(-5))] / (2 * 3)\nx = [7 ± √109] / 6\nSince √109 ≈ 10.4403:\nx1 = (7 + 10.4403) / 6 = 17.4403 / 6 = 2.9067 ≈ 2.91\nx2 = (7 - 10.4403) / 6 = -3.4403 / 6 = -0.5734 ≈ -0.57.",
    steps: [
      { stepNumber: 1, title: "Formula substitution", working: "x = [7 ± √((-7)^2 - 4(3)(-5))] / (2*3)", markCode: "M1" },
      { stepNumber: 2, title: "Discriminant calculation", working: "b^2 - 4ac = 49 + 60 = 109", markCode: "M1" },
      { stepNumber: 3, title: "Root evaluation", working: "x = (7 ± 10.4403) / 6", markCode: "M1" },
      { stepNumber: 4, title: "First root to 2 d.p.", working: "x = 2.91", markCode: "A1" },
      { stepNumber: 5, title: "Second root to 2 d.p.", working: "x = -0.57", markCode: "A1" }
    ]
  },
  {
    id: "g12_math_2023_p2_q2",
    gradeLevel: "GRADE_12",
    subject: "Mathematics",
    year: 2023,
    paper: "Paper 2",
    section: "Section A",
    questionNumber: "Question 2",
    marks: 7,
    topic: "Trigonometry & Cosine Rule",
    questionText: "In triangle ABC, AB = 8 cm, BC = 11 cm, and angle ABC = 65°.\nCalculate:\n(a) The area of triangle ABC [2 marks].\n(b) The length AC, correct to 2 decimal places [3 marks].\n(c) The shortest distance from B to AC [2 marks].",
    options: ["Area = 39.88 cm^2, AC = 10.52 cm, Shortest dist = 7.58 cm", "Area = 44.00 cm^2, AC = 11.20 cm, Shortest dist = 8.12 cm", "Area = 36.50 cm^2, AC = 9.80 cm, Shortest dist = 7.10 cm", "Area = 40.15 cm^2, AC = 10.85 cm, Shortest dist = 7.40 cm"],
    correctAnswerIndex: 0,
    markingSchemeAnswer: "Area = 39.88 cm^2, AC = 10.52 cm, Shortest dist = 7.58 cm",
    stepByStepExplanation: "(a) Area = 1/2 * a * c * sin(B) = 1/2 * 11 * 8 * sin(65°) = 44 * 0.9063 = 39.88 cm^2.\n(b) Cosine rule: AC^2 = AB^2 + BC^2 - 2(AB)(BC)cos(65°)\nAC^2 = 8^2 + 11^2 - 2(8)(11)(0.4226) = 64 + 121 - 176(0.4226) = 185 - 74.38 = 110.62\nAC = √110.62 = 10.517 ≈ 10.52 cm.\n(c) Area = 1/2 * base * height = 1/2 * AC * h\n39.88 = 1/2 * 10.52 * h => h = (2 * 39.88) / 10.52 = 79.76 / 10.52 = 7.58 cm.",
    steps: [
      { stepNumber: 1, title: "Area formula application", working: "Area = 1/2 * 8 * 11 * sin(65°) = 39.88 cm^2", markCode: "M1" },
      { stepNumber: 2, title: "Cosine rule formulation", working: "AC^2 = 8^2 + 11^2 - 2(8)(11)cos(65°)", markCode: "M1" },
      { stepNumber: 3, title: "Evaluate length AC", working: "AC = √110.62 = 10.52 cm", markCode: "A1" },
      { stepNumber: 4, title: "Shortest distance formula", working: "h = (2 * Area) / AC = (2 * 39.88) / 10.52", markCode: "M1" },
      { stepNumber: 5, title: "Evaluate shortest distance", working: "h = 7.58 cm", markCode: "A1" }
    ]
  }
];

export const PAST_PAPERS: ECZPastPaper[] = [
  {
    id: "g12_math_2023_p1",
    title: "2023 Mathematics Paper 1 (Non-Calculator)",
    subject: "Mathematics",
    gradeLevel: "GRADE_12",
    year: 2023,
    paper: "Paper 1",
    paperCode: "4024/1",
    duration: "2 hours",
    totalMarks: 80,
    instructions: "Answer all questions. Write your answers in the spaces provided. Omission of essential working will result in loss of marks. Electronic calculators must NOT be used in this paper.",
    questions: g12Math2023P1Questions,
    fileSize: "2.1 MB"
  },
  {
    id: "g12_math_2023_p2",
    title: "2023 Mathematics Paper 2 (Calculator Allowed)",
    subject: "Mathematics",
    gradeLevel: "GRADE_12",
    year: 2023,
    paper: "Paper 2",
    paperCode: "4024/2",
    duration: "2 hours 30 mins",
    totalMarks: 100,
    instructions: "Answer all questions in Section A and any four questions from Section B. Silent non-programmable electronic calculators may be used. Mathematical tables are provided.",
    questions: g12Math2023P2Questions,
    fileSize: "2.8 MB"
  }
];

export function calculateBestSix(inputs: SubjectGradeInput[]): BestSixResult {
  const sorted = [...inputs].sort((a, b) => a.gradeValue - b.gradeValue);
  const bestSix = sorted.slice(0, 6);
  const total = bestSix.reduce((sum, item) => sum + item.gradeValue, 0);

  let qualificationLevel = "GCE Improvement Recommended";
  let eligibilitySummary = "Total points exceed 36. Upgrade 2 to 3 subjects to credits.";

  if (total >= 6 && total <= 10) {
    qualificationLevel = "Outstanding Distinction (6–10 Pts)";
    eligibilitySummary = "Exceptional performance! Eligible for premier faculties at UNZA and CBU.";
  } else if (total >= 11 && total <= 16) {
    qualificationLevel = "Merit Level (11–16 Pts)";
    eligibilitySummary = "Excellent academic standing! Qualified for university degree programmes.";
  } else if (total >= 17 && total <= 24) {
    qualificationLevel = "Credit Level (17–24 Pts)";
    eligibilitySummary = "Solid School Certificate pass with credits.";
  } else if (total >= 25 && total <= 36) {
    qualificationLevel = "Satisfactory Level (25–36 Pts)";
    eligibilitySummary = "School Certificate obtained. Eligible for TEVETA diploma programmes.";
  }

  return {
    totalPoints: total,
    selectedSubjects: bestSix,
    eligibilitySummary,
    qualificationLevel
  };
}
