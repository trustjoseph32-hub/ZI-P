import { QuizDefinition, QuizSession, QuizResult } from '../../domain/quiz/types';

export interface QuizRepository {
  getQuiz(quizId: string): Promise<QuizDefinition | null>;
  createSession(quizId: string): Promise<QuizSession>;
  getSession(sessionId: string): Promise<QuizSession | null>;
  updateSession(session: QuizSession): Promise<QuizSession>;
  saveResult(result: QuizResult): Promise<void>;
  getResult(sessionId: string): Promise<QuizResult | null>;
}
