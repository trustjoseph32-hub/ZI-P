import { describe, it, expect } from 'vitest';
import { QuizService } from '../../src/services/QuizService';
import { MockQuizRepository } from '../../src/repositories/mock/MockQuizRepository';
import { MockProductRepository } from '../../src/repositories/mock/MockProductRepository';

describe('QuizService', () => {
  it('should start a quiz and create a session', async () => {
    const quizRepo = new MockQuizRepository();
    const productRepo = new MockProductRepository();
    const service = new QuizService(quizRepo, productRepo);

    const quiz = await service.getQuiz('product-matcher');
    expect(quiz).toBeDefined();

    if (quiz) {
      const session = await service.startQuiz(quiz.id);
      expect(session.id).toBeDefined();
      expect(session.quizId).toBe(quiz.id);
      expect(session.status).toBe('in_progress');
    }
  });

  it('should process answers and return results', async () => {
    const quizRepo = new MockQuizRepository();
    const productRepo = new MockProductRepository();
    const service = new QuizService(quizRepo, productRepo);

    const session = await service.startQuiz('quiz-1');
    let updated = await service.submitAnswer(session.id, 'q1', ['q1-opt1']); // Кордицепс (10)
    updated = await service.submitAnswer(session.id, 'q2', ['q2-opt1']); // Кордицепс (5)

    const result = await service.finishQuiz(updated.id);
    expect(result.recommendations.length).toBeGreaterThan(0);
    expect(result.recommendations[0].productId).toBe('prod-1'); // Should be highest
    expect(result.recommendations[0].score).toBe(15);
  });
});
