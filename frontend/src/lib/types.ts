export type QuestionType = 'BOOLEAN' | 'INPUT' | 'CHECKBOX';

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
  order: number;
}

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  order: number;
  booleanAnswer: boolean | null;
  inputAnswer: string | null;
  options: QuestionOption[];
}

export interface Quiz {
  id: string;
  title: string;
  createdAt: string;
  questions: Question[];
}

export interface QuizListItem {
  id: string;
  title: string;
  createdAt: string;
  questionCount: number;
}
