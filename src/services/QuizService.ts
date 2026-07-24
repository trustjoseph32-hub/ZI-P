import { QuizRepository } from '../repositories/contracts/QuizRepository';
import { ProductRepository } from '../repositories/contracts/ProductRepository';
import { QuizDefinition, QuizSession, QuizResult, QuizAnswer, QuizProductRecommendation } from '../domain/quiz/types';

export class QuizService {
  constructor(
    private quizRepo: QuizRepository,
    private productRepo: ProductRepository
  ) {}

  async getQuiz(quizId: string): Promise<QuizDefinition | null> {
    return this.quizRepo.getQuiz(quizId);
  }

  async startQuiz(quizId: string): Promise<QuizSession> {
    return this.quizRepo.createSession(quizId);
  }

  async getSession(sessionId: string): Promise<QuizSession | null> {
    return this.quizRepo.getSession(sessionId);
  }

  async submitAnswer(sessionId: string, questionId: string, optionIds: string[]): Promise<QuizSession> {
    const session = await this.quizRepo.getSession(sessionId);
    if (!session) throw new Error('Session not found');

    const quiz = await this.quizRepo.getQuiz(session.quizId);
    if (!quiz) throw new Error('Quiz not found');

    // Add or update answer
    const existingAnswerIndex = session.answers.findIndex(a => a.questionId === questionId);
    if (existingAnswerIndex >= 0) {
      session.answers[existingAnswerIndex] = { questionId, optionIds };
    } else {
      session.answers.push({ questionId, optionIds });
    }

    session.currentQuestionIndex = Math.min(session.currentQuestionIndex + 1, quiz.questions.length);
    
    return this.quizRepo.updateSession(session);
  }

  async finishQuiz(sessionId: string): Promise<QuizResult> {
    const session = await this.quizRepo.getSession(sessionId);
    if (!session) throw new Error('Session not found');

    const quiz = await this.quizRepo.getQuiz(session.quizId);
    if (!quiz) throw new Error('Quiz not found');

    session.status = 'completed';
    await this.quizRepo.updateSession(session);

    // Calculate scores
    const productScores: Record<string, { score: number, reasons: string[], reasonCodes: string[] }> = {};

    session.answers.forEach(answer => {
      const question = quiz.questions.find(q => q.id === answer.questionId);
      if (!question) return;

      answer.optionIds.forEach(optId => {
        const option = question.options.find(o => o.id === optId);
        if (!option) return;

        option.scoreTags.forEach(tag => {
          if (!productScores[tag.productId]) {
            productScores[tag.productId] = { score: 0, reasons: [], reasonCodes: [] };
          }
          productScores[tag.productId].score += tag.score;
          if (!productScores[tag.productId].reasonCodes.includes(tag.reasonCode)) {
            productScores[tag.productId].reasonCodes.push(tag.reasonCode);
            productScores[tag.productId].reasons.push(`Основание: ${tag.reasonCode} (${tag.score} баллов)`);
          }
        });
      });
    });

    // Create recommendations array
    const recommendations: QuizProductRecommendation[] = Object.entries(productScores)
      .map(([productId, data]) => ({
        productId,
        score: data.score,
        normalizedScore: data.score, // Could be normalized out of max possible if needed
        rank: 0,
        reasons: data.reasons,
        reasonCodes: data.reasonCodes
      }))
      .sort((a, b) => b.score - a.score);

    // Assign ranks
    recommendations.forEach((rec, idx) => {
      rec.rank = idx + 1;
    });

    const result: QuizResult = {
      sessionId: session.id,
      recommendations,
      completedAt: new Date().toISOString(),
      disclaimer: quiz.disclaimer,
      isDemoData: true
    };

    await this.quizRepo.saveResult(result);
    return result;
  }

  async getResult(sessionId: string): Promise<QuizResult | null> {
    return this.quizRepo.getResult(sessionId);
  }
}
