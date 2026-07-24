import { QuizDefinition } from '../../domain/quiz/types';

export const mockQuiz: QuizDefinition = {
  id: 'quiz-1',
  slug: 'product-matcher',
  title: 'Подобрать продукт',
  description: 'Ответьте на несколько вопросов, чтобы мы могли предложить подходящие продукты.',
  version: 1,
  disclaimer: 'Результаты подбора носят информационный характер, не являются медицинским заключением и не заменяют консультацию специалиста.',
  isDemoData: true,
  questions: [
    {
      id: 'q1',
      order: 1,
      title: 'Какова ваша основная цель?',
      type: 'single',
      required: true,
      isDemoData: true,
      options: [
        {
          id: 'q1-opt1',
          label: 'Поддержка иммунитета',
          isDemoData: true,
          scoreTags: [
            { productId: 'prod-1', score: 10, reasonCode: 'immunity' }, // Кордицепс
            { productId: 'prod-3', score: 5, reasonCode: 'immunity' }   // D3 + Цинк
          ]
        },
        {
          id: 'q1-opt2',
          label: 'Поддержка энергии и концентрации',
          isDemoData: true,
          scoreTags: [
            { productId: 'prod-2', score: 10, reasonCode: 'energy' },   // Ежовик
            { productId: 'prod-1', score: 3, reasonCode: 'energy' }     // Кордицепс
          ]
        },
        {
          id: 'q1-opt3',
          label: 'Снижение уровня стресса и улучшение сна',
          isDemoData: true,
          scoreTags: [
            { productId: 'prod-4', score: 10, reasonCode: 'stress' }    // Ежовик + Магний
          ]
        }
      ]
    },
    {
      id: 'q2',
      order: 2,
      title: 'Какой у вас ритм жизни?',
      type: 'single',
      required: true,
      isDemoData: true,
      options: [
        {
          id: 'q2-opt1',
          label: 'Повышенные физические и умственные нагрузки',
          isDemoData: true,
          scoreTags: [
            { productId: 'prod-1', score: 5, reasonCode: 'high_load' }, // Кордицепс
            { productId: 'prod-2', score: 5, reasonCode: 'high_load' }  // Ежовик
          ]
        },
        {
          id: 'q2-opt2',
          label: 'Спокойный, малоподвижный образ жизни',
          isDemoData: true,
          scoreTags: [
            { productId: 'prod-3', score: 3, reasonCode: 'sedentary' } // D3 + Цинк
          ]
        },
        {
          id: 'q2-opt3',
          label: 'Сложности с расслаблением, много стресса',
          isDemoData: true,
          scoreTags: [
            { productId: 'prod-4', score: 5, reasonCode: 'stressful' } // Ежовик + Магний
          ]
        }
      ]
    }
  ]
};
