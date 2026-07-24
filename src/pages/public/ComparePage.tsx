import { isSupplementProduct } from '../../domain/product/types';
import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../../app/providers/serviceContainer';
import { Product } from '../../domain/product/types';
import { PageMeta } from '../../shared/ui/PageMeta';
import { PageTitle } from '../../shared/ui/PageTitle';
import { Breadcrumbs } from '../../shared/ui/Breadcrumbs';
import { BrandImage } from '../../shared/ui/BrandImage';
import { Button } from '../../shared/ui/Button';
import { LoadingState } from '../../shared/ui/LoadingState';
import { ErrorState } from '../../shared/ui/ErrorState';
import { EmptyState } from '../../shared/ui/EmptyState';
import { Badge } from '../../shared/ui/Badge';
import { useComparisonStore } from '../../features/product-comparison/store/comparisonStore';
import { X, Check } from 'lucide-react';

export const ComparePage: React.FC = () => {
  const { productIds, removeProduct, clearComparison } = useComparisonStore();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  const loadData = async () => {
    if (productIds.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const catalogService = services.catalog;
      
      const loadedProducts = await catalogService.getProductsByIds(productIds);
      
      // Clean up deleted products from state
      if (loadedProducts.length !== productIds.length) {
        const foundIds = loadedProducts.map(p => p.id);
        const missing = productIds.filter(id => !foundIds.includes(id));
        missing.forEach(id => removeProduct(id));
      }

      setProducts(loadedProducts);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load comparison data'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [productIds]);

  if (error) {
    return (
      <div className="pt-24 pb-12" data-page="supplements-compare">
        <div className="container mx-auto px-4">
          <ErrorState 
             
            error={error.message}
            retry={loadData}
          />
        </div>
      </div>
    );
  }

  if (loading && products.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-[60vh] flex items-center justify-center">
        <LoadingState  />
      </div>
    );
  }

  if (productIds.length === 0) {
    return (
      <div className="pt-24 pb-24 min-h-[60vh]" data-page="supplements-compare">
        <PageMeta title="Сравнение БАДов - Золото Императора" description="Сравнение продуктов" noindex />
        <div className="container mx-auto px-4">
          <Breadcrumbs items={[
            { label: 'Главная', path: '/' },
            { label: 'БАДы', path: '/supplements' },
            { label: 'Сравнение', path: '/supplements/compare' }
          ]} />
          
          <div className="flex justify-center items-center py-20">
            <EmptyState 
              title="Список сравнения пуст" 
              description="Добавьте продукты из каталога для сравнения характеристик."
              ><Button onClick={() => window.location.href = '/supplements'}>Перейти в каталог</Button></EmptyState>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24" data-page="supplements-compare">
      <PageMeta title="Сравнение БАДов - Золото Императора" description="Сравнение продуктов" noindex />
      
      <div className="container mx-auto px-4">
        <Breadcrumbs items={[
          { label: 'Главная', path: '/' },
          { label: 'БАДы', path: '/supplements' },
          { label: 'Сравнение', path: '/supplements/compare' }
        ]} />
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <PageTitle>Сравнение продуктов</PageTitle>
            <p className="text-zinc-400">Найдено продуктов: {products.length}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <Button onClick={clearComparison}>
              Очистить список
            </Button>
            {products.length === 1 && (
              <Link to="/supplements">
                <Button variant="primary">
                  Добавить еще
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="relative">
          <div className="overflow-x-auto pb-8 scrollbar-hide">
            <div className="inline-flex min-w-full divide-x divide-zinc-800 border border-zinc-800 rounded-2xl bg-zinc-950">
              
              {/* Properties Column (Sticky on desktop, hidden on very small mobile) */}
              <div className="w-48 shrink-0 bg-zinc-900 hidden md:flex flex-col sticky left-0 z-10 border-r border-zinc-800">
                <div className="h-64 p-6 border-b border-zinc-800" />
                <div className="p-4 border-b border-zinc-800 text-sm text-zinc-400 font-medium h-24 flex items-center">Цена</div>
                <div className="p-4 border-b border-zinc-800 text-sm text-zinc-400 font-medium h-32 flex items-center">Основные задачи</div>
                <div className="p-4 border-b border-zinc-800 text-sm text-zinc-400 font-medium h-24 flex items-center">Аудитория</div>
                <div className="p-4 border-b border-zinc-800 text-sm text-zinc-400 font-medium h-48 flex items-center">Состав</div>
                <div className="p-4 border-b border-zinc-800 text-sm text-zinc-400 font-medium h-32 flex items-center">Способ применения</div>
                <div className="p-4 border-b border-zinc-800 text-sm text-zinc-400 font-medium h-24 flex items-center">Курс</div>
                <div className="p-4 text-sm text-zinc-400 font-medium h-24 flex items-center">Преимущества</div>
              </div>

              {/* Products Columns */}
              {products.map((product) => (
                <div key={product.id} className="w-72 shrink-0 flex flex-col relative group">
                  <div className="h-64 p-6 border-b border-zinc-800 flex flex-col items-center text-center relative">
                    <button 
                      onClick={() => removeProduct(product.id)}
                      className="absolute top-4 right-4 p-2 bg-zinc-900 rounded-full text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors z-20 md:opacity-0 group-hover:opacity-100"
                      title="Удалить из сравнения"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <Link to={`/supplements/${product.slug}`} className="block w-24 h-24 mb-4 relative rounded-xl overflow-hidden">
                      <BrandImage assetPath={product.imageAssetKey} alt={product.name} className="w-full h-full object-cover" />
                    </Link>
                    <Link to={`/supplements/${product.slug}`} className="text-white font-medium hover:text-zinc-300 transition-colors line-clamp-2 mb-2">
                      {product.name}
                    </Link>
                    <Button variant="primary" className="w-full mt-auto" onClick={() => alert('В корзину')}>
                      В корзину
                    </Button>
                  </div>
                  
                  <div className="p-4 border-b border-zinc-800 h-24 flex flex-col justify-center">
                    <span className="md:hidden text-xs text-zinc-500 mb-1">Цена</span>
                    <span className="text-xl font-medium text-white">{product.price.toLocaleString()} ₽</span>
                  </div>
                  
                  <div className="p-4 border-b border-zinc-800 h-32 overflow-y-auto scrollbar-hide">
                    <span className="md:hidden text-xs text-zinc-500 mb-2 block">Основные задачи</span>
                    <div className="flex flex-wrap gap-1">
                      {/* Using the task ids direct text, or better a dictionary. Here we keep it simple or use the pre-fetched. */}
                      {(isSupplementProduct(product) ? product.comparison : undefined).features.map((f, i) => (
                         <Badge key={i} className="text-xs bg-zinc-900 border-zinc-700">{f}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-4 border-b border-zinc-800 h-24 overflow-y-auto scrollbar-hide">
                    <span className="md:hidden text-xs text-zinc-500 mb-2 block">Аудитория</span>
                    <p className="text-sm text-zinc-300">
                      Взрослые {/* Simplified for demo */}
                    </p>
                  </div>
                  
                  <div className="p-4 border-b border-zinc-800 h-48 overflow-y-auto scrollbar-hide">
                    <span className="md:hidden text-xs text-zinc-500 mb-2 block">Состав ({product.composition.length} шт.)</span>
                    <ul className="text-sm text-zinc-300 flex flex-col gap-2">
                      {product.composition.map((c, i) => (
                        <li key={i}>
                          <span className="text-white">{c.name}</span> <span className="text-zinc-500">{c.amount} {c.unit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="p-4 border-b border-zinc-800 h-32 overflow-y-auto scrollbar-hide">
                    <span className="md:hidden text-xs text-zinc-500 mb-2 block">Способ применения</span>
                    <p className="text-sm text-zinc-300 line-clamp-4" title={(isSupplementProduct(product) ? product.usageText : '')}>{(isSupplementProduct(product) ? product.usageText : '')}</p>
                  </div>

                  <div className="p-4 border-b border-zinc-800 h-24 overflow-y-auto scrollbar-hide">
                    <span className="md:hidden text-xs text-zinc-500 mb-2 block">Курс</span>
                    <p className="text-sm text-zinc-300 line-clamp-3" title={(isSupplementProduct(product) ? product.courseText : '')}>{(isSupplementProduct(product) ? product.courseText : '')}</p>
                  </div>

                  <div className="p-4 h-24 overflow-y-auto scrollbar-hide">
                    <span className="md:hidden text-xs text-zinc-500 mb-2 block">Преимущества</span>
                    <ul className="flex flex-col gap-1">
                      {(isSupplementProduct(product) ? product.comparison : undefined).benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-1 text-xs text-zinc-300">
                          <Check className="w-3 h-3 text-zinc-500 mt-0.5 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
