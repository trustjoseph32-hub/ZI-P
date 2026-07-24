import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { services } from '../../../app/providers/serviceContainer';
import { ProductIngredient, Product } from '../../../domain/product/types';
import { IngredientArticle } from '../../../domain/content/types';
import { PageMeta } from '../../../shared/ui/PageMeta';

export const IngredientDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const catalogService = services.catalog;
  const contentService = services.content;
  
  const [ingredient, setIngredient] = useState<ProductIngredient | null>(null);
  const [article, setArticle] = useState<IngredientArticle | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      if (!slug) return;
      setLoading(true);
      setError(null);
      
      try {
        // Find the ingredient by slug
        const ingredients = await catalogService.getIngredients();
        const found = ingredients.find(i => i.slug === slug);
        
        if (!found) {
          setError('Ингредиент не найден');
          return;
        }
        setIngredient(found);

        // Fetch detailed article
        // Current mock logic for getIngredientArticles returns all.
        // So we filter by ingredientId
        const articles = await contentService.getIngredientArticles();
        const foundArticle = articles.find(a => a.ingredientId === found.id);
        if (foundArticle) setArticle(foundArticle);

        // Find products that contain this ingredient
        // In the real system, you could query products by ingredient
        // Here we just fetch all supplements and filter
        const supps = await catalogService.getSupplementsList();
        const relatedProducts = supps.items.filter(p => 
          p.type === 'supplement' && p.ingredientIds?.includes(found.id)
        );
        setProducts(relatedProducts);
      } catch (err) {
        setError('Не удалось загрузить данные');
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, [slug, catalogService, contentService]);

  if (loading) return <div className="p-8 text-center">Загрузка...</div>;
  if (error || !ingredient) return <div className="p-8 text-center text-red-500">{error || 'Ингредиент не найден'}</div>;

  return (
    <div className="pt-24 pb-24 min-h-screen bg-zinc-50" data-page="ingredient-detail">
      <PageMeta title={ingredient.name} description={ingredient.description} />
      
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/ingredients" className="inline-flex items-center text-sm text-zinc-500 hover:text-emerald-600 mb-8 transition-colors">
          &larr; Назад к списку
        </Link>
        
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-zinc-100 mb-12">
          <h1 className="text-3xl md:text-5xl font-serif text-zinc-900 mb-6">{ingredient.name}</h1>
          <div className="prose prose-zinc max-w-none prose-lg">
            {article && article.content !== 'TO_BE_CONFIRMED_BY_CLIENT' && article.content !== 'DEMO_CONTENT' ? (
              <div dangerouslySetInnerHTML={{ __html: article.content }} />
            ) : (
              <p className="text-zinc-600">
                {ingredient.description !== 'TO_BE_CONFIRMED_BY_CLIENT' 
                  ? ingredient.description 
                  : 'Подробная информация об этом ингредиенте готовится к публикации. Загляните позже.'}
              </p>
            )}
          </div>
        </div>

        {products.length > 0 && (
          <div>
            <h2 className="text-2xl font-serif text-zinc-900 mb-6">Продукты с этим ингредиентом</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(p => (
                <div key={p.id} className="bg-white p-6 rounded-3xl border border-zinc-200">
                  <h3 className="text-lg font-medium text-zinc-900 mb-2">{p.name}</h3>
                  <p className="text-zinc-600 text-sm mb-4 line-clamp-2">{p.shortDescription}</p>
                  <Link 
                    to={`/supplements/${p.slug}`} 
                    className="inline-flex items-center justify-center rounded-brand-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-focus focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none border border-brand-border text-brand-text-primary hover:bg-brand-hover h-11 px-6 w-full"
                  >
                    Подробнее
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
