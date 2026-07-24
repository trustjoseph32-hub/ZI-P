import { isSupplementProduct } from '../../domain/product/types';
import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { services } from '../../app/providers/serviceContainer';
import { Product, ProductTask, ProductState, ProductAudience, ProductIngredient } from '../../domain/product/types';
import { PageMeta } from '../../shared/ui/PageMeta';
import { Breadcrumbs } from '../../shared/ui/Breadcrumbs';
import { BrandImage } from '../../shared/ui/BrandImage';
import { Button } from '../../shared/ui/Button';
import { LoadingState } from '../../shared/ui/LoadingState';
import { ErrorState } from '../../shared/ui/ErrorState';
import { Badge } from '../../shared/ui/Badge';
import { ProductCard } from '../../features/catalog/components/ProductCard';
import { useComparisonStore } from '../../features/product-comparison/store/comparisonStore';
import { ComparisonBar } from '../../features/product-comparison/components/ComparisonBar';
import { Share2, Info, Check, Star } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Dictionaries {
  tasks: ProductTask[];
  states: ProductState[];
  audiences: ProductAudience[];
  ingredients: ProductIngredient[];
}

export const SupplementDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [dictionaries, setDictionaries] = useState<Dictionaries | null>(null);
  const [isSharing, setIsSharing] = useState(false);

  const { hasProduct, addProduct } = useComparisonStore();

  const loadData = async () => {
    if (!slug) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const catalogService = services.catalog;
      
      const p = await catalogService.getProductDetail(slug);
      if (!p || p.type !== 'supplement') {
        throw new Error('NOT_FOUND');
      }
      
      setProduct(p);
      
      const [rel, dicts] = await Promise.all([
        catalogService.getRelatedProducts(p.id),
        catalogService.getFilterDictionaries()
      ]);
      
      setRelated(rel);
      setDictionaries(dicts);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load product'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    window.scrollTo(0, 0);
  }, [slug]);

  const { taskMap, audienceMap, productNamesMap } = useMemo(() => {
    const tMap: Record<string, string> = {};
    const aMap: Record<string, string> = {};
    const pMap: Record<string, string> = {};
    
    if (dictionaries) {
      dictionaries.tasks.forEach(t => tMap[t.id] = t.name);
      dictionaries.audiences.forEach(a => aMap[a.id] = a.name);
    }
    
    if (product) {
      pMap[product.id] = product.name;
    }
    
    related.forEach(p => pMap[p.id] = p.name);
    
    return { taskMap: tMap, audienceMap: aMap, productNamesMap: pMap };
  }, [dictionaries, product, related]);

  const handleShare = async () => {
    setIsSharing(true);
    try {
      if (navigator.share) {
        await navigator.share({
          title: product?.seo.title || product?.name,
          text: product?.shortDescription,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Ссылка скопирована в буфер обмена');
      }
    } catch (err) {
      console.log('Share failed', err);
    } finally {
      setTimeout(() => setIsSharing(false), 500);
    }
  };

  if (error) {
    if (error.message === 'NOT_FOUND') {
      return (
        <div className="pt-32 pb-24 text-center min-h-[60vh] flex flex-col items-center justify-center">
          <h1 className="text-3xl font-bold text-white mb-4">Продукт не найден</h1>
          <p className="text-zinc-400 mb-8">Возможно, ссылка устарела или продукт был удален.</p>
          <Button onClick={() => navigate('/supplements')}>Вернуться в каталог</Button>
        </div>
      );
    }
    return (
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <ErrorState 
             
            error={error.message}
            retry={loadData}
          />
        </div>
      </div>
    );
  }

  if (loading || !product || !dictionaries) {
    return (
      <div className="pt-32 pb-24 min-h-[60vh] flex items-center justify-center">
        <LoadingState  />
      </div>
    );
  }

  const isCompared = hasProduct(product.id);

  return (
    <div className="pt-24 pb-24" data-page="supplement-detail" data-product-slug={product.slug}>
      <PageMeta 
        title={product.seo.title} 
        description={product.seo.description} 
      />

      <div className="container mx-auto px-4">
        <Breadcrumbs items={[
          { label: 'Главная', path: '/' },
          { label: 'БАДы', path: '/supplements' },
          { label: product.name, path: `/supplements/${product.slug}` }
        ]} />
        
        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {/* Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
              <BrandImage 
                assetPath={product.galleryAssetKeys[0] || product.imageAssetKey} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badges && product.badges.length > 0 && (
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  {product.badges.map(badge => (
                    <Badge key={badge.id} className={badge.type === 'highlight' ? 'bg-brand-gold text-white' : badge.type === 'accent' ? 'bg-brand-green text-white' : 'border border-brand-border text-brand-text-primary'}>
                      {badge.text}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
            {product.galleryAssetKeys.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {product.galleryAssetKeys.map((key, i) => (
                  <div key={i} className="w-24 h-24 shrink-0 rounded-xl overflow-hidden border border-zinc-800 cursor-pointer hover:border-zinc-500 transition-colors">
                    <BrandImage assetPath={key} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <h1 className="text-4xl font-medium text-white mb-4">{product.name}</h1>
            <p className="text-xl text-zinc-400 mb-8">{product.shortDescription}</p>

            <div className="flex flex-wrap gap-2 mb-8">
              {(isSupplementProduct(product) ? product.taskIds : []).map(taskId => (
                taskMap[taskId] && (
                  <span key={taskId} className="text-sm bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded-md">
                    {taskMap[taskId]}
                  </span>
                )
              ))}
              {(isSupplementProduct(product) ? product.audienceIds : []).map(audId => (
                audienceMap[audId] && (
                  <span key={audId} className="text-sm bg-zinc-800/50 text-zinc-400 px-3 py-1.5 rounded-md border border-zinc-700/50">
                    {audienceMap[audId]}
                  </span>
                )
              ))}
            </div>

            <div className="flex items-baseline gap-4 mb-10 pb-10 border-b border-zinc-800/50">
              <span className="text-4xl font-medium text-white">{product.price.toLocaleString()} ₽</span>
              {product.oldPrice && (
                <span className="text-lg text-zinc-500 line-through">{product.oldPrice.toLocaleString()} ₽</span>
              )}
              {product.isDemoData && (
                <span className="ml-auto text-sm text-zinc-500 flex items-center gap-1">
                  <Info className="w-4 h-4" /> DEMO
                </span>
              )}
            </div>

            <div className="flex flex-col gap-4 mb-8">
              <Button size="lg" className="w-full text-lg h-14" onClick={() => alert('Добавлено в корзину')}>
                В корзину
              </Button>
              <div className="flex gap-4">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => addProduct(product.id)}
                  disabled={isCompared}
                >
                  {isCompared ? <><Check className="w-4 h-4 mr-2" /> В сравнении</> : 'Сравнить'}
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={handleShare}
                  disabled={isSharing}
                >
                  <Share2 className="w-4 h-4 mr-2" /> {isSharing ? 'Скопировано' : 'Рекомендовать'}
                </Button>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6 flex flex-col gap-2">
              <p className="text-xs text-zinc-500 leading-relaxed uppercase tracking-wider font-semibold">Внимание</p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Биологически активная добавка. Не является лекарственным средством. Перед применением рекомендуется получить консультацию специалиста.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24 mb-24">
          <div className="lg:col-span-2 flex flex-col gap-16">
            <section>
              <h2 className="text-2xl font-medium text-white mb-6">О продукте</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400 leading-relaxed">
                <ReactMarkdown>{product.fullDescription}</ReactMarkdown>
              </div>
              {product.isDemoData && (
                <p className="mt-4 text-xs text-zinc-600 flex items-center gap-2">
                  <Info className="w-3 h-3" /> Описание требует подтверждения
                </p>
              )}
            </section>

            <section>
              <h2 className="text-2xl font-medium text-white mb-6">Состав</h2>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-zinc-950 border-b border-zinc-800 text-zinc-400">
                    <tr>
                      <th className="px-6 py-4 font-medium">Компонент</th>
                      <th className="px-6 py-4 font-medium w-32 text-right">Количество</th>
                      <th className="px-6 py-4 font-medium w-24">Ед. изм.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50">
                    {product.composition.map((item, i) => (
                      <tr key={i} className="hover:bg-zinc-800/20 transition-colors">
                        <td className="px-6 py-4 text-zinc-300">
                          {item.name}
                          {item.note && <p className="text-xs text-zinc-500 mt-1">{item.note}</p>}
                        </td>
                        <td className="px-6 py-4 text-white font-medium text-right">{item.amount}</td>
                        <td className="px-6 py-4 text-zinc-500">{item.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-zinc-600 flex items-center gap-2">
                <Info className="w-3 h-3" /> Демонстрационный состав
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium text-white mb-6">Применение и курс</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                  <h3 className="text-zinc-500 text-sm font-medium mb-3 uppercase tracking-wider">Способ применения</h3>
                  <p className="text-zinc-300">{(isSupplementProduct(product) ? product.usageText : undefined)}</p>
                </div>
                <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                  <h3 className="text-zinc-500 text-sm font-medium mb-3 uppercase tracking-wider">Продолжительность</h3>
                  <p className="text-zinc-300">{(isSupplementProduct(product) ? product.courseText : undefined)}</p>
                </div>
                {(isSupplementProduct(product) ? product.storageText : undefined) && (
                  <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 md:col-span-2">
                    <h3 className="text-zinc-500 text-sm font-medium mb-3 uppercase tracking-wider">Условия хранения</h3>
                    <p className="text-zinc-300">{(isSupplementProduct(product) ? product.storageText : undefined)}</p>
                  </div>
                )}
              </div>
            </section>
            
            <section>
              <h2 className="text-2xl font-medium text-white mb-6">Отзывы</h2>
              {product.reviews.length > 0 ? (
                <div className="flex flex-col gap-6">
                  {product.reviews.map(review => (
                    <div key={review.id} className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-medium text-white">{review.authorName}</span>
                        <div className="flex gap-1 text-yellow-500">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-zinc-700'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-zinc-400">{review.text}</p>
                      {review.isDemoData && (
                        <p className="mt-4 text-xs text-zinc-600 flex items-center gap-1">
                          <Info className="w-3 h-3" /> Демонстрационный отзыв
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-zinc-500">Отзывов пока нет.</p>
              )}
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <h2 className="text-xl font-medium text-white mb-6">Характеристики</h2>
              <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6 flex flex-col gap-6">
                <div>
                  <h3 className="text-zinc-500 text-sm mb-3 uppercase tracking-wider font-semibold">Преимущества</h3>
                  <ul className="flex flex-col gap-2">
                    {(isSupplementProduct(product) ? product.comparison : undefined).benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-zinc-300">
                        <Check className="w-4 h-4 text-zinc-500 mt-1 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <hr className="border-zinc-800" />
                <div>
                  <h3 className="text-zinc-500 text-sm mb-3 uppercase tracking-wider font-semibold">Особенности</h3>
                  <ul className="flex flex-col gap-2">
                    {(isSupplementProduct(product) ? product.comparison : undefined).features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-zinc-300">
                        <Check className="w-4 h-4 text-zinc-500 mt-1 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section>
            <h2 className="text-3xl font-medium text-white mb-8">С этим продуктом покупают</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map(p => (
                <ProductCard 
                  key={p.id}
                  product={p}
                  taskMap={taskMap}
                  audienceMap={audienceMap}
                  isCompared={hasProduct(p.id)}
                  onCompare={(id) => addProduct(id)}
                  onAddToCart={(id) => alert(`Добавлено в корзину (ID: ${id})`)}
                  onOpen={(s) => navigate(`/supplements/${s}`)}
                />
              ))}
            </div>
          </section>
        )}
      </div>
      
      <ComparisonBar productsMap={productNamesMap} />
    </div>
  );
};
