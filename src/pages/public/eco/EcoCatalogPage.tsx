import { getAssetUrl } from '../../../config/assetRegistry';
import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { services } from '../../../app/providers/serviceContainer';
import { ProductListResult, ProductCategory } from '../../../domain/product/types';
import { PageMeta } from '../../../shared/ui/PageMeta';
import { PageTitle } from '../../../shared/ui/PageTitle';
import { Breadcrumbs } from '../../../shared/ui/Breadcrumbs';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { LoadingState } from '../../../shared/ui/LoadingState';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { ProductCard } from '../../../features/catalog/components/ProductCard';
import { Search, X, SlidersHorizontal, Leaf, Truck, ShieldCheck, ThermometerSnowflake } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const EcoCatalogPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<ProductListResult | null>(null);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [filterOptions, setFilterOptions] = useState<any>(null);
  
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        if (categories.length === 0) {
          const catData = await services.catalog.getCategories('eco');
          setCategories(catData);
          setFilterOptions(services.catalog.getEcoFilterOptions());
        }
        
        const rawFilters = Object.fromEntries(searchParams.entries()) as Record<string, any>;
        const filters = services.catalog.normalizeEcoFilters(rawFilters);
        
        const result = await services.catalog.getEcoList(filters);
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to load eco products'));
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilter('search', searchInput.trim());
  };

  const updateFilter = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    // reset page on filter change
    if (key !== 'page') newParams.delete('page');
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setSearchInput('');
    setSearchParams(new URLSearchParams());
  };

  const hasActiveFilters = Array.from(searchParams.keys()).some(k => k !== 'page' && k !== 'sort');

  return (
    <div className="pt-24 pb-24" data-page="eco-catalog">
      <PageMeta 
        title="Экопродукты - Золото Императора" 
        description="Натуральные экопродукты: мёд, яйца, мясо и птица от фермеров." 
      />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-zinc-900 border-b border-zinc-800 mb-12">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src={getAssetUrl('backgrounds.ecoHero')} 
            alt="Eco Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-900/80 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 py-16 md:py-24">
          <Breadcrumbs items={[
            { label: 'Главная', path: '/' },
            { label: 'Экопродукты' }
          ]} />
          
          <div className="mt-8 max-w-2xl">
            <PageTitle>Экопродукты</PageTitle>
            <p className="text-zinc-300 mt-4 text-lg">
              Натуральные продукты из экологически чистых регионов. Тщательный отбор поставщиков и строгий контроль качества на каждом этапе.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 max-w-3xl">
            <div className="flex items-center gap-3 text-zinc-300">
              <Leaf className="text-brand-green w-6 h-6" />
              <span className="text-sm font-medium">100% натурально</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-300">
              <ShieldCheck className="text-brand-green w-6 h-6" />
              <span className="text-sm font-medium">Контроль качества</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-300">
              <ThermometerSnowflake className="text-brand-green w-6 h-6" />
              <span className="text-sm font-medium">Соблюдение Cold Chain</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Categories Grid */}
        <div className="mb-16">
          <h2 className="text-2xl font-medium text-white mb-6">Категории</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {categories.map(cat => (
              <div 
                key={cat.id}
                onClick={() => navigate(`/eco/${cat.slug}`)}
                className="group cursor-pointer flex flex-col items-center gap-3"
              >
                <div className="w-full aspect-square rounded-full overflow-hidden border border-zinc-800 group-hover:border-brand-green transition-colors relative">
                  <img 
                    src={getAssetUrl(cat.imageAssetKey || 'backgrounds.ecoCategory')} 
                    alt={cat.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <span className="text-sm font-medium text-zinc-300 group-hover:text-white text-center">
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <Button 
            variant="outline" 
            className="lg:hidden flex items-center justify-center gap-2"
            onClick={() => setIsMobileFiltersOpen(true)}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Фильтры
          </Button>

          <form onSubmit={handleSearch} className="flex gap-2 flex-1 relative">
            <Input 
              placeholder="Поиск по экопродуктам..." 
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="pl-10 pr-10 bg-zinc-900 border-zinc-800"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
            {searchInput && (
              <button 
                type="button" 
                onClick={() => { setSearchInput(''); updateFilter('search', null); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          <div className="flex gap-4">
            <select 
              className="bg-zinc-900 border border-zinc-800 text-white text-sm rounded-lg focus:ring-brand-gold focus:border-brand-gold block w-full p-2.5"
              value={searchParams.get('sort') || 'default'}
              onChange={(e) => updateFilter('sort', e.target.value === 'default' ? null : e.target.value)}
            >
              <option value="default">Сортировка: По умолчанию</option>
              <option value="price_asc">Сначала дешевле</option>
              <option value="price_desc">Сначала дороже</option>
              <option value="name">По названию</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar Filters */}
          <div className="hidden lg:block w-64 shrink-0">
            {filterOptions && (
              <div className="flex flex-col gap-8 sticky top-24">
                <div>
                  <h3 className="text-lg font-medium text-white mb-4">Наличие</h3>
                  <div className="flex flex-col gap-3">
                    {filterOptions.availability.map((opt: any) => (
                      <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center w-5 h-5 border border-zinc-700 rounded bg-zinc-900 group-hover:border-zinc-500">
                          <input 
                            type="radio" 
                            name="availability"
                            className="sr-only"
                            checked={searchParams.get('availability') === opt.value}
                            onChange={() => updateFilter('availability', opt.value)}
                          />
                          {searchParams.get('availability') === opt.value && (
                            <div className="w-3 h-3 bg-brand-gold rounded-sm" />
                          )}
                        </div>
                        <span className="text-zinc-300 group-hover:text-white">{opt.label}</span>
                      </label>
                    ))}
                    <button 
                      onClick={() => updateFilter('availability', null)}
                      className="text-left text-sm text-zinc-500 hover:text-zinc-300 mt-2"
                    >
                      Сбросить
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-white mb-4">Доставка</h3>
                  <div className="flex flex-col gap-3">
                    {filterOptions.deliveryProfiles.map((opt: any) => (
                      <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center w-5 h-5 border border-zinc-700 rounded bg-zinc-900 group-hover:border-zinc-500">
                          <input 
                            type="radio" 
                            name="delivery"
                            className="sr-only"
                            checked={searchParams.get('delivery') === opt.value}
                            onChange={() => updateFilter('delivery', opt.value)}
                          />
                          {searchParams.get('delivery') === opt.value && (
                            <div className="w-3 h-3 bg-brand-gold rounded-sm" />
                          )}
                        </div>
                        <span className="text-zinc-300 group-hover:text-white">{opt.label}</span>
                      </label>
                    ))}
                    <button 
                      onClick={() => updateFilter('delivery', null)}
                      className="text-left text-sm text-zinc-500 hover:text-zinc-300 mt-2"
                    >
                      Сбросить
                    </button>
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center w-5 h-5 border border-zinc-700 rounded bg-zinc-900 group-hover:border-zinc-500">
                      <input 
                        type="checkbox" 
                        className="sr-only"
                        checked={searchParams.get('coldChain') === 'true'}
                        onChange={(e) => updateFilter('coldChain', e.target.checked ? 'true' : null)}
                      />
                      {searchParams.get('coldChain') === 'true' && (
                        <div className="w-3 h-3 bg-brand-blue rounded-sm" />
                      )}
                    </div>
                    <span className="text-zinc-300 group-hover:text-white">Только Cold Chain</span>
                  </label>
                </div>

                {hasActiveFilters && (
                  <Button variant="outline" className="w-full" onClick={clearAllFilters}>
                    Сбросить все фильтры
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Active Filters Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-6">
                {Array.from(searchParams.entries()).map(([key, value]) => {
                  if (key === 'page' || key === 'sort') return null;
                  return (
                    <span key={`${key}-${value}`} className="inline-flex items-center gap-1 text-sm bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded-full">
                      {key}: {value}
                      <button onClick={() => updateFilter(key, null)} className="hover:text-white ml-1">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })}
                <button onClick={clearAllFilters} className="text-sm text-brand-gold hover:text-brand-gold-light ml-2">
                  Очистить
                </button>
              </div>
            )}

            {error ? (
              <ErrorState 
                error={error.message}
                retry={() => window.location.reload()}
              />
            ) : loading && !data ? (
              <div className="min-h-[40vh] flex items-center justify-center">
                <LoadingState />
              </div>
            ) : data && data.items.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
                  {data.items.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onOpen={() => navigate(`/eco/product/${product.slug}`)} 
                    />
                  ))}
                </div>
                
                {data.totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-12">
                    <Button 
                      variant="outline" 
                      disabled={data.page === 1}
                      onClick={() => {
                        updateFilter('page', String(data.page - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      Назад
                    </Button>
                    <span className="text-zinc-400 text-sm">
                      Страница {data.page} из {data.totalPages}
                    </span>
                    <Button 
                      variant="outline" 
                      disabled={data.page === data.totalPages}
                      onClick={() => {
                        updateFilter('page', String(data.page + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      Вперед
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center min-h-[40vh]">
                <EmptyState 
                  title="Ничего не найдено" 
                  description="Попробуйте изменить параметры фильтрации."
                >
                  <Button onClick={clearAllFilters}>Сбросить фильтры</Button>
                </EmptyState>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-24 p-8 rounded-3xl bg-zinc-900 border border-zinc-800">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6 text-brand-gold" />
            </div>
            <div>
              <h3 className="text-xl font-medium text-white mb-3">Особые условия доставки (Cold Chain)</h3>
              <p className="text-zinc-400 mb-4 leading-relaxed">
                Для сохранения качества и свежести экопродуктов мы используем специализированную логистику. 
                Продукты, требующие температурного режима (мясо, ягоды, костный бульон), доставляются в термобоксах 
                с хладагентами или в машинах-рефрижераторах.
              </p>
              <ul className="text-zinc-400 text-sm space-y-2">
                <li className="flex gap-2"><span className="text-brand-gold">•</span> Охлажденные продукты (+2...+4°C)</li>
                <li className="flex gap-2"><span className="text-brand-gold">•</span> Замороженные продукты (-18°C)</li>
                <li className="flex gap-2"><span className="text-brand-gold">•</span> Бережная доставка (яйца, стекло)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setIsMobileFiltersOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-zinc-950 border-l border-zinc-800 z-50 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-zinc-800">
                <span className="font-medium text-white">Фильтры</span>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 text-zinc-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-8">
                {/* Mobile Filters Content - Same as desktop */}
                {filterOptions && (
                  <>
                    <div>
                      <h3 className="text-lg font-medium text-white mb-4">Наличие</h3>
                      <div className="flex flex-col gap-3">
                        {filterOptions.availability.map((opt: any) => (
                          <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative flex items-center justify-center w-5 h-5 border border-zinc-700 rounded bg-zinc-900">
                              <input 
                                type="radio" 
                                name="availability-mobile"
                                className="sr-only"
                                checked={searchParams.get('availability') === opt.value}
                                onChange={() => updateFilter('availability', opt.value)}
                              />
                              {searchParams.get('availability') === opt.value && (
                                <div className="w-3 h-3 bg-brand-gold rounded-sm" />
                              )}
                            </div>
                            <span className="text-zinc-300">{opt.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white mb-4">Доставка</h3>
                      <div className="flex flex-col gap-3">
                        {filterOptions.deliveryProfiles.map((opt: any) => (
                          <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative flex items-center justify-center w-5 h-5 border border-zinc-700 rounded bg-zinc-900">
                              <input 
                                type="radio" 
                                name="delivery-mobile"
                                className="sr-only"
                                checked={searchParams.get('delivery') === opt.value}
                                onChange={() => updateFilter('delivery', opt.value)}
                              />
                              {searchParams.get('delivery') === opt.value && (
                                <div className="w-3 h-3 bg-brand-gold rounded-sm" />
                              )}
                            </div>
                            <span className="text-zinc-300">{opt.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center w-5 h-5 border border-zinc-700 rounded bg-zinc-900">
                          <input 
                            type="checkbox" 
                            className="sr-only"
                            checked={searchParams.get('coldChain') === 'true'}
                            onChange={(e) => updateFilter('coldChain', e.target.checked ? 'true' : null)}
                          />
                          {searchParams.get('coldChain') === 'true' && (
                            <div className="w-3 h-3 bg-brand-blue rounded-sm" />
                          )}
                        </div>
                        <span className="text-zinc-300">Только Cold Chain</span>
                      </label>
                    </div>
                  </>
                )}
              </div>
              <div className="p-4 border-t border-zinc-800 flex gap-2">
                <Button variant="outline" className="flex-1" onClick={clearAllFilters}>
                  Сбросить
                </Button>
                <Button className="flex-1" onClick={() => setIsMobileFiltersOpen(false)}>
                  Применить
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
