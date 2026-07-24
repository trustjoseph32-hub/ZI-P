import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { services } from '../../../app/providers/serviceContainer';
import { QuizDefinition, QuizSession, QuizResult } from '../../../domain/quiz/types';
import { PageMeta } from '../../../shared/ui/PageMeta';
import { Button } from '../../../shared/ui/Button';

export const QuizPage: React.FC = () => {
  const navigate = useNavigate();
  const quizService = services.quiz;
  const catalogService = services.catalog;
  
  const [quiz, setQuiz] = useState<QuizDefinition | null>(null);
  const [session, setSession] = useState<QuizSession | null>(null);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load quiz on mount
  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const q = await quizService.getQuiz('product-matcher');
        if (q) {
          setQuiz(q);
        } else {
          setError('Quiz not found');
        }
      } catch (err) {
        setError('Failed to load quiz');
      } finally {
        setLoading(false);
      }
    };
    loadQuiz();
  }, [quizService]);

  const startQuiz = async () => {
    if (!quiz) return;
    setLoading(true);
    try {
      const s = await quizService.startQuiz(quiz.id);
      setSession(s);
    } catch (err) {
      setError('Failed to start quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (questionId: string, optionIds: string[]) => {
    if (!session) return;
    setLoading(true);
    try {
      const updated = await quizService.submitAnswer(session.id, questionId, optionIds);
      setSession(updated);
      
      // If last question was answered, finish quiz
      if (updated.currentQuestionIndex >= (quiz?.questions.length || 0)) {
        const res = await quizService.finishQuiz(updated.id);
        setResult(res);
      }
    } catch (err) {
      setError('Failed to submit answer');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !quiz) {
    return <div className="p-8 text-center">Загрузка...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  if (!quiz) {
    return <div className="p-8 text-center">Квиз не найден</div>;
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-zinc-50" data-page="quiz">
      <PageMeta title={quiz.title} description={quiz.description} />
      
      <div className="container mx-auto px-4 max-w-3xl">
        {!session && !result && (
          <div className="text-center space-y-6 bg-white p-12 rounded-3xl shadow-sm border border-zinc-100">
            <h1 className="text-3xl font-serif text-zinc-900">{quiz.title}</h1>
            <p className="text-zinc-600 max-w-xl mx-auto">{quiz.description}</p>
            <Button onClick={startQuiz} size="lg" className="mt-8">
              Начать подбор
            </Button>
          </div>
        )}

        {session && session.status === 'in_progress' && (
          <QuizQuestionView 
            quiz={quiz} 
            session={session} 
            onAnswer={handleAnswer} 
            isSubmitting={loading} 
          />
        )}

        {result && (
          <QuizResultView result={result} onRestart={() => {
            setSession(null);
            setResult(null);
            startQuiz();
          }} />
        )}
        
        <p className="text-xs text-zinc-400 mt-12 text-center max-w-2xl mx-auto">
          {quiz.disclaimer}
        </p>
      </div>
    </div>
  );
};

// Sub-components can be extracted
const QuizQuestionView = ({ 
  quiz, 
  session, 
  onAnswer, 
  isSubmitting 
}: { 
  quiz: QuizDefinition, 
  session: QuizSession, 
  onAnswer: (qId: string, opts: string[]) => void,
  isSubmitting: boolean 
}) => {
  const currentQuestion = quiz.questions[session.currentQuestionIndex];
  
  if (!currentQuestion) return null;

  return (
    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-zinc-100">
      <div className="mb-8">
        <span className="text-sm font-medium text-emerald-600 mb-2 block">
          Вопрос {session.currentQuestionIndex + 1} из {quiz.questions.length}
        </span>
        <h2 className="text-2xl font-serif text-zinc-900">{currentQuestion.title}</h2>
        {currentQuestion.description && (
          <p className="text-zinc-600 mt-2">{currentQuestion.description}</p>
        )}
      </div>

      <div className="space-y-3">
        {currentQuestion.options.map(opt => (
          <button
            key={opt.id}
            disabled={isSubmitting}
            onClick={() => onAnswer(currentQuestion.id, [opt.id])}
            className="w-full text-left p-4 rounded-xl border border-zinc-200 hover:border-emerald-500 hover:bg-emerald-50 transition-colors disabled:opacity-50 disabled:pointer-events-none group"
          >
            <div className="font-medium text-zinc-900 group-hover:text-emerald-700">{opt.label}</div>
            {opt.description && <div className="text-sm text-zinc-500 mt-1">{opt.description}</div>}
          </button>
        ))}
      </div>
    </div>
  );
};

const QuizResultView = ({ result, onRestart }: { result: QuizResult, onRestart: () => void }) => {
  const catalog = services.catalog;
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const loadProducts = async () => {
      const topIds = result.recommendations.slice(0, 3).map(r => r.productId);
      const loaded = await catalog.getProductsByIds(topIds);
      
      // Keep the same order as recommendations
      const orderedProducts = topIds.map(id => loaded.find(p => p.id === id)).filter(Boolean);
      setProducts(orderedProducts);
    };
    loadProducts();
  }, [result, catalog]);

  return (
    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-zinc-100">
      <h2 className="text-2xl font-serif text-zinc-900 mb-6 text-center">Ваши рекомендации</h2>
      
      <div className="space-y-6 mb-8">
        {products.map((p, idx) => {
          const rec = result.recommendations.find(r => r.productId === p?.id);
          return (
            <div key={p.id} className="flex flex-col md:flex-row gap-6 p-6 border border-zinc-100 rounded-2xl bg-zinc-50">
              <div className="w-full md:w-32 h-32 bg-white rounded-xl flex-shrink-0 border border-zinc-200 flex items-center justify-center">
                {/* Minimal placeholder for product image */}
                <span className="text-zinc-400 text-sm">Image</span>
              </div>
              <div>
                <div className="text-xs font-bold tracking-wider text-emerald-600 uppercase mb-1">
                  Матч #{idx + 1}
                </div>
                <h3 className="text-xl font-medium text-zinc-900 mb-2">{p.name}</h3>
                <p className="text-zinc-600 text-sm mb-4">{p.shortDescription}</p>
                <div className="space-y-1">
                  {rec?.reasons.map((r, i) => (
                    <div key={i} className="text-xs text-zinc-500 bg-white border border-zinc-200 px-2 py-1 rounded-md inline-block mr-2 mb-2">
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center">
        <Button onClick={onRestart} variant="outline">
          Пройти заново
        </Button>
      </div>
    </div>
  );
};
