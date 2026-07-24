import React, { useState, useEffect } from 'react';
import { PageMeta } from '../../shared/ui/PageMeta';
import { Breadcrumbs } from '../../shared/ui/Breadcrumbs';
import { faq } from '../../content/ru';
import { HeroSection } from '../../features/public/components/HeroSection';
import { FaqAccordion } from '../../features/public/components/FaqAccordion';
import { services } from '../../app/providers/serviceContainer';
import { FAQItem } from '../../domain/content/types';
import { Search } from 'lucide-react';

export const FaqPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadFaq = async () => {
      try {
        setLoading(true);
        // Ensure this simulates a fetch from ContentService
        const data = await services.content.getFaqItems();
        setItems(data);
      } catch (err) {
        setError('Не удалось загрузить вопросы. Пожалуйста, попробуйте позже.');
      } finally {
        setLoading(false);
      }
    };
    loadFaq();
  }, []);

  const filteredItems = items.filter(item => {
    const categoryMatch = activeCategory === 'all' || item.category === activeCategory;
    const searchMatch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  return (
    <div className="flex flex-col" data-page="faq">
      <PageMeta title={faq.meta.title} description={faq.meta.description} />

      <HeroSection 
        title={faq.hero.title}
        subtitle={faq.hero.subtitle}
        breadcrumbs={<Breadcrumbs items={[{ label: 'Частые вопросы' }]} />}
      />

      <section className="py-12" data-section="faq-content">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-3">
              {faq.categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    activeCategory === category.id
                      ? 'bg-emerald-900 text-emerald-50 border border-emerald-800'
                      : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:bg-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Поиск по вопросам..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-2.5 pl-10 pr-4 text-sm text-zinc-200 focus:outline-none focus:border-emerald-500 transition-colors"
              />
              <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-2">
            {loading && (
              <div className="py-12 text-center text-zinc-500">Загрузка вопросов...</div>
            )}
            
            {error && (
              <div className="py-12 text-center text-red-500">{error}</div>
            )}

            {!loading && !error && filteredItems.map(item => (
              <FaqAccordion
                key={item.id}
                question={item.question}
                answer={item.answer}
              />
            ))}
            
            {!loading && !error && filteredItems.length === 0 && (
              <div className="py-12 text-center text-zinc-500">
                По вашему запросу ничего не найдено.
              </div>
            )}
          </div>
          
        </div>
      </section>
    </div>
  );
};
