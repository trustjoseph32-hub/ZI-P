export type QuizQuestionType =
  | 'single'
  | 'multiple';

export interface QuizDefinition {
  id: string;
  slug: string;
  title: string;
  description: string;
  version: number;
  questions: QuizQuestion[];
  disclaimer: string;
  isDemoData: boolean;
}

export interface QuizQuestion {
  id: string;
  order: number;
  title: string;
  description?: string;
  type: QuizQuestionType;
  required: boolean;
  maxSelections?: number;
  options: QuizOption[];
  isDemoData: boolean;
}

export interface QuizOption {
  id: string;
  label: string;
  description?: string;
  scoreTags: QuizScoreTag[];
  isDemoData: boolean;
}

export interface QuizScoreTag {
  productId: string;
  score: number;
  reasonCode: string;
}

export interface QuizAnswer {
  questionId: string;
  optionIds: string[];
}

export interface QuizSession {
  id: string;
  quizId: string;
  quizVersion: number;
  currentQuestionIndex: number;
  answers: QuizAnswer[];
  status: 'in_progress' | 'completed';
  createdAt: string;
  updatedAt: string;
  isDemoData: boolean;
}

export interface QuizProductRecommendation {
  productId: string;
  score: number;
  normalizedScore: number;
  rank: number;
  reasonCodes: string[];
  reasons: string[];
}

export interface QuizResult {
  sessionId: string;
  recommendations: QuizProductRecommendation[];
  completedAt: string;
  disclaimer: string;
  isDemoData: boolean;
}
