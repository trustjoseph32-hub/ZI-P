import { getAssetUrl } from '../../../config/assetRegistry';
import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { services } from '../../../app/providers/serviceContainer';
import { ProductListResult, ProductCategory } from '../../../domain/product/types';
import { PageMeta } from '../../../shared/ui/PageMeta';
import { PageTitle } from '../../../shared/ui/PageTitle';
import { Breadcrumbs } from '../../../shared/ui/Breadcrumbs';
import { Button } from '../../../shared/ui/Button';
import { LoadingState } from '../../../shared/ui/LoadingState';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { ProductCard } from '../../../features/catalog/components/ProductCard';

export const EcoCategoryPage: React.FC = () => {
  const { category: categorySlug } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [category, setCategory] = useState<ProductCategory | null>(null);
  const [data, setData] = useState<ProductListResult | null>(null);

  useEffect(() => {
    const loadData = async () => {
      if (!categorySlug) return;
      try {
        setLoading(true);
        setError(null);
        
        const categories = await services.catalog.getCategories('eco');
        const cat = categories.find(c => c.slug === categorySlug);
        
        if (!cat) {
          setError(new Error('NOT_FOUND'));
          return;
        }
        setCategory(cat);
        
        const rawFilters = Object.fromEntries(searchParams.entries()) as Record<string, any>;
        const filters = services.catalog.normalizeEcoFilters(rawFilters);
        
        const result = await services.catalog.getEcoProductsByCategory(categorySlug, filters);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to load category products'));
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, [categorySlug, searchParams]);

  if (error && error.message === 'NOT_FOUND') {
    return (
      <div className="pt-32 pb-24 flex items-center justify-center min-h-[60vh]">
        <EmptyState title="Категория не найдена" description="Возможно, вы перешли по устаревшей ссылке.">
          <Button onClick={() => navigate('/eco')}>В каталог экопродуктов</Button>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24" data-page="eco-category">
      <PageMeta 
        title={category ? `${category.name} - Экопродукты` : 'Экопродукты'} 
        description={category?.description || category?.shortDescription} 
      />
      
      <div className="container mx-auto px-4">
        <Breadcrumbs items={[
          { label: 'Главная', path: '/' },
          { label: 'Экопродукты', path: '/eco' },
          { label: category?.name || 'Загрузка...' }
        ]} />
        
        {loading && !category ? (
          <div className="min-h-[40vh] flex items-center justify-center">
            <LoadingState />
          </div>
        ) : error ? (
          <ErrorState error={error.message} retry={() => window.location.reload()} />
        ) : category && (
          <>
            <div className="flex flex-col md:flex-row gap-8 mb-12">
              <div className="flex-1">
                <PageTitle>{category.name}</PageTitle>
                <p className="text-zinc-400 mt-4 max-w-2xl text-lg">
                  {category.fullDescription || category.shortDescription || category.description}
                </p>
              </div>
              <div className="w-full md:w-1/3 aspect-video bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800">
                <img 
                  src={getAssetUrl(category.imageAssetKey || 'backgrounds.ecoCategory')} 
                  alt={category.name} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Sorting/Toolbar could go here */}

            {loading && !data ? (
              <div className="min-h-[40vh] flex items-center justify-center">
                <LoadingState />
              </div>
            ) : data && data.items.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {data.items.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onOpen={() => navigate(`/eco/product/${product.slug}`)} 
                  />
                ))}
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center min-h-[40vh]">
                <EmptyState 
                  title="Нет товаров" 
                  description="В этой категории пока нет товаров."
                >
                  <Button onClick={() => navigate('/eco')}>Все экопродукты</Button>
                </EmptyState>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
