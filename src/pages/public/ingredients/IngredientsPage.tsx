import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../../../app/providers/serviceContainer';
import { ProductIngredient } from '../../../domain/product/types';
import { PageMeta } from '../../../shared/ui/PageMeta';

export const IngredientsPage: React.FC = () => {
  const catalogService = services.catalog;
  const [ingredients, setIngredients] = useState<ProductIngredient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await catalogService.getIngredients();
        setIngredients(data);
      } catch (err) {
        console.error('Failed to load ingredients', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [catalogService]);

  return (
    <div className="pt-24 pb-24 min-h-screen bg-zinc-50" data-page="ingredients">
      <PageMeta title="База ингредиентов" description="Подробная информация о ключевых ингредиентах нашей продукции." />
      
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-serif text-zinc-900 mb-4">База ингредиентов</h1>
          <p className="text-zinc-600 max-w-2xl text-lg">
            Узнайте больше о натуральных компонентах, которые мы используем в наших продуктах для поддержания вашего здоровья.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-zinc-500">Загрузка...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ingredients.map(ing => (
              <Link 
                key={ing.id} 
                to={`/ingredients/${ing.slug}`}
                className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100 hover:border-emerald-500 hover:shadow-md transition-all group"
              >
                <h3 className="text-xl font-medium text-zinc-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {ing.name}
                </h3>
                <p className="text-zinc-600 text-sm line-clamp-3">
                  {ing.description !== 'TO_BE_CONFIRMED_BY_CLIENT' 
                    ? ing.description 
                    : 'Подробная информация об ингредиенте готовится к публикации.'}
                </p>
                <div className="mt-4 text-emerald-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Подробнее &rarr;
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
