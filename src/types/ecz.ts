export type ECZGradeLevel = 
  | 'GRADE_7' 
  | 'GRADE_9' 
  | 'GRADE_12' 
  | 'GCE' 
  | 'FORM_1' 
  | 'FORM_2' 
  | 'FORM_3' 
  | 'FORM_4';

export interface GradeInfo {
  id: ECZGradeLevel;
  displayName: string;
  shortName: string;
  examName: string;
  isNewCurriculum?: boolean;
}

export const GRADE_LEVELS: GradeInfo[] = [
  { id: 'GRADE_12', displayName: 'Grade 12', shortName: 'Gr 12', examName: 'School Certificate (ECZ G12)' },
  { id: 'GCE', displayName: 'GCE', shortName: 'GCE', examName: 'General Certificate of Education' },
  { id: 'GRADE_9', displayName: 'Grade 9', shortName: 'Gr 9', examName: 'Junior Secondary School Leaving Exam (JSSLE)' },
  { id: 'GRADE_7', displayName: 'Grade 7', shortName: 'Gr 7', examName: 'Primary School Leaving Exam (PSLE)' },
  { id: 'FORM_1', displayName: 'Form 1', shortName: 'F1', examName: 'New Curriculum (Junior Secondary Form 1)', isNewCurriculum: true },
  { id: 'FORM_2', displayName: 'Form 2', shortName: 'F2', examName: 'New Curriculum (Junior Secondary Form 2)', isNewCurriculum: true },
  { id: 'FORM_3', displayName: 'Form 3', shortName: 'F3', examName: 'New Curriculum (Senior Secondary Form 3)', isNewCurriculum: true },
  { id: 'FORM_4', displayName: 'Form 4', shortName: 'F4', examName: 'New Curriculum (Senior Secondary Form 4)', isNewCurriculum: true }
];

export interface MarkingStep {
  stepNumber: number;
  title: string;
  working: string;
  markCode: string; // e.g. M1, A1, B1
}

export interface PastPaperQuestion {
  id: string;
  gradeLevel: ECZGradeLevel;
  subject: string;
  year: number;
  paper: string;
  section: string;
  questionNumber: string;
  marks: number;
  topic: string;
  questionText: string;
  options: string[];
  correctAnswerIndex?: number;
  markingSchemeAnswer: string;
  stepByStepExplanation: string;
  steps: MarkingStep[];
}

export interface ECZPastPaper {
  id: string;
  title: string;
  subject: string;
  gradeLevel: ECZGradeLevel;
  year: number;
  paper: string;
  paperCode: string;
  duration: string;
  totalMarks: number;
  instructions: string;
  questions: PastPaperQuestion[];
  fileSize: string;
}

export interface FormulaCard {
  id: string;
  subject: string;
  gradeLevel: ECZGradeLevel;
  topic: string;
  title: string;
  formula: string;
  explanation: string;
  example: string;
}

export interface SubjectGradeInput {
  subjectName: string;
  gradeValue: number; // 1 to 9
}

export interface BestSixResult {
  totalPoints: number;
  selectedSubjects: SubjectGradeInput[];
  eligibilitySummary: string;
  qualificationLevel: string;
}

export interface ChatMessage {
  id: string;
  isUser: boolean;
  content: string;
  timestamp: number;
  subjectTag?: string;
}

export interface StudyTask {
  id: string;
  title: string;
  subject: string;
  targetDate: string;
  priority: 'High' | 'Normal' | 'Low';
  isCompleted: boolean;
}

export interface QuizResult {
  id: string;
  subject: string;
  gradeLevel: string;
  paper: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  eczGrade: string;
  timestamp: number;
}
