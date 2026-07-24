import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { services } from '../../../app/providers/serviceContainer';
import { Product, ProductVariant, EcoProduct, isEcoProduct } from '../../../domain/product/types';
import { PageMeta } from '../../../shared/ui/PageMeta';
import { Breadcrumbs } from '../../../shared/ui/Breadcrumbs';
import { BrandImage } from '../../../shared/ui/BrandImage';
import { Button } from '../../../shared/ui/Button';
import { LoadingState } from '../../../shared/ui/LoadingState';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { Badge } from '../../../shared/ui/Badge';
import { ProductCard } from '../../../features/catalog/components/ProductCard';
import { Share2, Truck, Snowflake, MapPin, Store, Leaf, ThermometerSnowflake, Package } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const EcoProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  const [product, setProduct] = useState<EcoProduct | null>(null);
  const [categoryName, setCategoryName] = useState('');
  const [related, setRelated] = useState<Product[]>([]);
  const [isSharing, setIsSharing] = useState(false);
  
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  
  const loadData = async () => {
    if (!slug) return;
    try {
      setLoading(true);
      setError(null);
      
      const p = await services.catalog.getEcoProductBySlug(slug);
      if (!p || !isEcoProduct(p)) {
        setError(new Error('NOT_FOUND'));
        return;
      }
      
      setProduct(p);
      
      const variants = await services.catalog.getProductVariants(p.id);
      if (variants.length > 0) {
        setSelectedVariant(variants.find(v => v.isDefault) || variants[0]);
      }
      
      const categories = await services.catalog.getCategories('eco');
      const cat = categories.find(c => c.id === p.categoryId);
      if (cat) setCategoryName(cat.name);
      
      const rel = await services.catalog.getRelatedEcoProducts(p.id);
      setRelated(rel);
      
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

  const handleShare = async () => {
    if (!product) return;
    setIsSharing(true);
    try {
      const url = window.location.href;
      if (navigator.share) {
        await navigator.share({
          title: product.seo.title,
          text: product.seo.description,
          url
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert('Ссылка скопирована в буфер обмена');
      }
    } catch (err) {
      console.error('Share failed', err);
    } finally {
      setIsSharing(false);
    }
  };

  const handleAddToCart = async () => {
    if (!product || !selectedVariant) return;
    try {
      await services.cart.addItem({
        productId: product.id,
        variantId: selectedVariant.id,
        productType: product.type,
        quantity: 1,
        unitPrice: selectedVariant.price,
        deliveryProfile: product.deliveryProfile,
        requiresColdChain: product.requiresColdChain,
        isDemoData: product.isDemoData
      });
      alert('Товар добавлен в корзину');
    } catch (err) {
      alert('Ошибка при добавлении в корзину');
    }
  };

  if (error) {
    if (error.message === 'NOT_FOUND') {
      return (
        <div className="pt-32 pb-24 text-center min-h-[60vh] flex flex-col items-center justify-center">
          <h1 className="text-3xl font-bold text-white mb-4">Продукт не найден</h1>
          <p className="text-zinc-400 mb-8">Возможно, ссылка устарела или продукт был удален.</p>
          <Button onClick={() => navigate('/eco')}>В каталог экопродуктов</Button>
        </div>
      );
    }
    return (
      <div className="pt-24 pb-12 container mx-auto px-4">
        <ErrorState error={error.message} retry={loadData} />
      </div>
    );
  }

  if (loading || !product) {
    return (
      <div className="pt-32 pb-24 min-h-[60vh] flex items-center justify-center">
        <LoadingState />
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24" data-page="eco-detail" data-product-slug={product.slug}>
      <PageMeta title={product.seo.title} description={product.seo.description} />
      
      <div className="container mx-auto px-4">
        <Breadcrumbs items={[
          { label: 'Главная', path: '/' },
          { label: 'Экопродукты', path: '/eco' },
          { label: categoryName || '...', path: `/eco/${product.categoryId}` }, // just approximate link
          { label: product.name }
        ]} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 mt-8">
          {/* Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
              <BrandImage 
                assetPath={product.imageAssetKey} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                {product.requiresColdChain && (
                  <Badge className="bg-brand-blue text-white shadow-lg"><ThermometerSnowflake className="w-3 h-3 mr-1 inline" /> Cold Chain</Badge>
                )}
                {product.availableForPreorder && (
                  <Badge className="bg-zinc-800 border-zinc-700 text-white shadow-lg">Под заказ</Badge>
                )}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-brand-gold text-sm font-medium tracking-wider uppercase">{categoryName}</span>
                <h1 className="text-3xl md:text-4xl font-medium text-white mt-2 mb-4">
                  {product.name}
                </h1>
              </div>
              <button 
                onClick={handleShare}
                disabled={isSharing}
                className="p-3 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors shrink-0"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-8 p-6 bg-zinc-900/50 border border-zinc-800/50 rounded-2xl">
                <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5 text-brand-gold" />
                  Выберите фасовку
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.variants.map(variant => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-4 py-3 rounded-xl border text-left transition-colors ${
                        selectedVariant?.id === variant.id 
                          ? 'bg-zinc-800 border-brand-gold text-white shadow-inner' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600'
                      }`}
                    >
                      <div className="font-medium mb-1">{variant.name}</div>
                      <div className="text-sm opacity-80">{variant.price.toLocaleString()} ₽</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Price & Cart */}
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl mb-8">
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <div className="text-3xl font-medium text-white">
                    {selectedVariant ? selectedVariant.price.toLocaleString() : product.price.toLocaleString()} ₽
                  </div>
                  {selectedVariant?.stockStatus === 'in_stock' ? (
                    <div className="text-brand-green text-sm mt-1">В наличии</div>
                  ) : selectedVariant?.stockStatus === 'preorder' ? (
                    <div className="text-brand-gold text-sm mt-1">Под заказ</div>
                  ) : (
                    <div className="text-red-400 text-sm mt-1">Нет в наличии</div>
                  )}
                </div>
              </div>
              
              <Button 
                variant="primary" 
                size="lg" 
                className="w-full text-lg shadow-xl shadow-brand-gold/10"
                onClick={handleAddToCart}
                disabled={selectedVariant?.stockStatus === 'out_of_stock'}
              >
                {selectedVariant?.stockStatus === 'preorder' ? 'Оформить предзаказ' : 'В корзину'}
              </Button>
              
              {product.isDemoData && (
                <p className="text-xs text-zinc-500 text-center mt-4">
                  Демонстрационный товар. Оформление заказа недоступно.
                </p>
              )}
            </div>

            {/* Delivery constraints */}
            <div className="flex flex-col gap-3 text-sm text-zinc-400">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-zinc-500" />
                <span>
                  Доставка: {product.deliveryProfile === 'standard' ? 'Обычная' : 
                            product.deliveryProfile === 'chilled' ? 'Охлажденная (Cold Chain)' : 
                            product.deliveryProfile === 'frozen' ? 'Заморозка' : 
                            product.deliveryProfile === 'local-only' ? 'Только по городу' : 
                            'Только самовывоз'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Store className="w-5 h-5 text-zinc-500" />
                <span>Самовывоз: {product.availableForPickup ? 'Доступен' : 'Недоступен'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
          <div className="lg:col-span-2 prose prose-invert max-w-none">
            <h2 className="text-2xl font-medium text-white mb-6">О продукте</h2>
            <div className="markdown-body text-zinc-300 leading-relaxed space-y-4">
               <ReactMarkdown>{product.fullDescription}</ReactMarkdown>
            </div>
            
            {product.originText && (
              <div className="mt-8">
                <h3 className="text-lg font-medium text-white mb-2 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-brand-gold" />
                  Происхождение
                </h3>
                <p className="text-zinc-300">{product.originText}</p>
              </div>
            )}
            
            {product.composition && product.composition.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-medium text-white mb-2 flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-brand-gold" />
                  Состав
                </h3>
                <ul className="list-disc pl-5 text-zinc-300 space-y-1">
                  {product.composition.map((c, i) => (
                    <li key={i}>{c.name} {c.amount !== 'DEMO' ? `- ${c.amount} ${c.unit}` : ''}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <div>
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl sticky top-24">
              <h3 className="text-lg font-medium text-white mb-6">Хранение и сроки</h3>
              <div className="space-y-6">
                <div>
                  <div className="text-zinc-500 text-sm mb-1">Температура хранения</div>
                  <div className="text-zinc-300 font-medium">{product.storageTemperatureText || 'Не указана'} °C</div>
                </div>
                <div>
                  <div className="text-zinc-500 text-sm mb-1">Условия хранения</div>
                  <div className="text-zinc-300 font-medium">{product.storageConditionsText || 'Не указаны'}</div>
                </div>
                <div>
                  <div className="text-zinc-500 text-sm mb-1">Срок годности</div>
                  <div className="text-zinc-300 font-medium">{product.shelfLifeText || 'Не указан'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mb-24">
            <h2 className="text-2xl font-medium text-white mb-8">Вам также может понравиться</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  onOpen={() => navigate(`/eco/product/${p.slug}`)} 
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
