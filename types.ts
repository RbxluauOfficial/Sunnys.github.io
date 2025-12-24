
export interface Flashcard {
  question: string;
  answer: string;
}

export type QuizType = 'mc' | 'sa';

export interface QuizQuestion {
  type: QuizType;
  question: string;
  options?: string[];
  correctAnswerIndex?: number;
  modelAnswer?: string;
  explanation: string;
}

export interface ConceptGroup {
  sectionTitle: string;
  sectionContent: string;
}

export interface TableRow {
  concept: string;
  explanation: string;
  detail: string;
}

export interface LessonAnalysis {
  title: string;
  summary: string;
  keyPoints: string[];
  detailedBreakdown: ConceptGroup[];
  tabularAnalysis: TableRow[];
  simplifiedExplanation: string;
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  funFacts: string[]; // Changed from single funFact to an array for more micro-details
}

export type AppState = 'input' | 'analyzing' | 'dashboard';

export interface ImageFile {
  base64: string;
  mimeType: string;
}
