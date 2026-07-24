import { QuizRepository } from '../contracts/QuizRepository';
import { QuizDefinition, QuizSession, QuizResult } from '../../domain/quiz/types';
import { mockQuiz } from '../../data/mock/seedQuiz';
import { storageAdapter } from '../../infrastructure/persistence/storageAdapter';

export class MockQuizRepository implements QuizRepository {
  async getQuiz(quizId: string): Promise<QuizDefinition | null> {
    if (quizId === mockQuiz.id || quizId === mockQuiz.slug) {
      return mockQuiz;
    }
    return null;
  }

  async createSession(quizId: string): Promise<QuizSession> {
    const session: QuizSession = {
      id: `qs-${Date.now()}`,
      quizId,
      quizVersion: 1,
      currentQuestionIndex: 0,
      answers: [],
      status: 'in_progress',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDemoData: true
    };
    storageAdapter.set(`quiz_session_${session.id}`, session);
    return session;
  }

  async getSession(sessionId: string): Promise<QuizSession | null> {
    return storageAdapter.get<QuizSession>(`quiz_session_${sessionId}`) || null;
  }

  async updateSession(session: QuizSession): Promise<QuizSession> {
    session.updatedAt = new Date().toISOString();
    storageAdapter.set(`quiz_session_${session.id}`, session);
    return session;
  }

  async saveResult(result: QuizResult): Promise<void> {
    storageAdapter.set(`quiz_result_${result.sessionId}`, result);
  }

  async getResult(sessionId: string): Promise<QuizResult | null> {
    return storageAdapter.get<QuizResult>(`quiz_result_${sessionId}`) || null;
  }
}
