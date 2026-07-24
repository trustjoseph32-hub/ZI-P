import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { services } from '../../app/providers/serviceContainer';
import { Product, ProductListResult, ProductTask, ProductState, ProductAudience } from '../../domain/product/types';
import { PageMeta } from '../../shared/ui/PageMeta';
import { PageTitle } from '../../shared/ui/PageTitle';
import { Breadcrumbs } from '../../shared/ui/Breadcrumbs';
import { BrandImage } from '../../shared/ui/BrandImage';
import { Button } from '../../shared/ui/Button';
import { Input } from '../../shared/ui/Input';
import { LoadingState } from '../../shared/ui/LoadingState';
import { ErrorState } from '../../shared/ui/ErrorState';
import { EmptyState } from '../../shared/ui/EmptyState';
import { ProductCard } from '../../features/catalog/components/ProductCard';
import { ComparisonBar } from '../../features/product-comparison/components/ComparisonBar';
import { useComparisonStore } from '../../features/product-comparison/store/comparisonStore';
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Dictionaries {
  tasks: ProductTask[];
  states: ProductState[];
  audiences: ProductAudience[];
}

export const SupplementsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  const [dictionaries, setDictionaries] = useState<Dictionaries | null>(null);
  const [result, setResult] = useState<ProductListResult | null>(null);
  
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const { hasProduct, addProduct } = useComparisonStore();

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const catalogService = services.catalog;
      
      if (!dictionaries) {
        const dicts = await catalogService.getFilterDictionaries();
        setDictionaries(dicts);
      }
      
      const rawFilters: Record<string, any> = Object.fromEntries(searchParams.entries());
      if (searchParams.getAll('tasks').length > 1) {
        rawFilters.tasks = searchParams.getAll('tasks');
      }
      if (searchParams.getAll('states').length > 1) {
        rawFilters.states = searchParams.getAll('states');
      }
      if (searchParams.getAll('audiences').length > 1) {
        rawFilters.audiences = searchParams.getAll('audiences');
      }

      const filters = catalogService.normalizeFilters(rawFilters);
      
      const res = await catalogService.getSupplementsList(filters);
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load catalog'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [searchParams]);

  const updateFilter = (key: string, values: string[] | string | null) => {
    const nextParams = new URLSearchParams(searchParams);
    if (values === null || (Array.isArray(values) && values.length === 0) || values === '') {
      nextParams.delete(key);
    } else if (Array.isArray(values)) {
      nextParams.delete(key);
      values.forEach(v => nextParams.append(key, v));
    } else {
      nextParams.set(key, values);
    }
    nextParams.delete('page'); // Reset to page 1 on filter change
    setSearchParams(nextParams, { replace: false });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateFilter('search', e.target.value);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateFilter('sort', e.target.value);
  };

  const toggleArrayFilter = (key: 'tasks' | 'states' | 'audiences', value: string) => {
    const current = searchParams.getAll(key);
    if (current.includes(value)) {
      updateFilter(key, current.filter(v => v !== value));
    } else {
      updateFilter(key, [...current, value]);
    }
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const { taskMap, audienceMap, productNamesMap } = useMemo(() => {
    const tMap: Record<string, string> = {};
    const aMap: Record<string, string> = {};
    const pMap: Record<string, string> = {};
    
    if (dictionaries) {
      dictionaries.tasks.forEach(t => tMap[t.id] = t.name);
      dictionaries.audiences.forEach(a => aMap[a.id] = a.name);
    }
    
    if (result) {
      result.items.forEach(p => pMap[p.id] = p.name);
    }
    
    return { taskMap: tMap, audienceMap: aMap, productNamesMap: pMap };
  }, [dictionaries, result]);

  const activeFiltersCount = Array.from(searchParams.keys()).filter(k => k !== 'sort' && k !== 'page').length;

  if (error) {
    return (
      <div className="pt-24 pb-12" data-page="supplements">
        <div className="container mx-auto px-4">
          <ErrorState 
             
            error={error.message}
            retry={loadData}
          />
        </div>
      </div>
    );
  }

  const FilterSidebar = () => (
    <div className="flex flex-col gap-8">
      {dictionaries && (
        <>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-white">Фильтры</h3>
            {activeFiltersCount > 0 && (
              <button 
                onClick={clearAllFilters}
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                Сбросить все
              </button>
            )}
          </div>

          <div>
            <h4 className="text-sm font-medium text-zinc-400 mb-4">По задаче</h4>
            <div className="flex flex-col gap-3">
              {dictionaries.tasks.map(task => (
                <label key={task.id} className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 bg-zinc-900 border border-zinc-700 rounded transition-colors group-hover:border-zinc-500">
                    <input 
                      type="checkbox" 
                      className="sr-only"
                      checked={searchParams.getAll('tasks').includes(task.id)}
                      onChange={() => toggleArrayFilter('tasks', task.id)}
                    />
                    {searchParams.getAll('tasks').includes(task.id) && (
                      <Check className="w-3.5 h-3.5 text-white" />
                    )}
                  </div>
                  <span className="text-zinc-300 group-hover:text-white transition-colors">{task.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-zinc-400 mb-4">По состоянию</h4>
            <div className="flex flex-col gap-3">
              {dictionaries.states.map(state => (
                <label key={state.id} className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 bg-zinc-900 border border-zinc-700 rounded transition-colors group-hover:border-zinc-500">
                    <input 
                      type="checkbox" 
                      className="sr-only"
                      checked={searchParams.getAll('states').includes(state.id)}
                      onChange={() => toggleArrayFilter('states', state.id)}
                    />
                    {searchParams.getAll('states').includes(state.id) && (
                      <Check className="w-3.5 h-3.5 text-white" />
                    )}
                  </div>
                  <span className="text-zinc-300 group-hover:text-white transition-colors">{state.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-zinc-400 mb-4">По аудитории</h4>
            <div className="flex flex-col gap-3">
              {dictionaries.audiences.map(aud => (
                <label key={aud.id} className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 bg-zinc-900 border border-zinc-700 rounded transition-colors group-hover:border-zinc-500">
                    <input 
                      type="checkbox" 
                      className="sr-only"
                      checked={searchParams.getAll('audiences').includes(aud.id)}
                      onChange={() => toggleArrayFilter('audiences', aud.id)}
                    />
                    {searchParams.getAll('audiences').includes(aud.id) && (
                      <Check className="w-3.5 h-3.5 text-white" />
                    )}
                  </div>
                  <span className="text-zinc-300 group-hover:text-white transition-colors">{aud.name}</span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="pt-24 pb-24" data-page="supplements">
      <PageMeta 
        title="БАДы - Золото Императора" 
        description="Каталог биологически активных добавок для поддержки вашего рациона." 
      />

      <div className="container mx-auto px-4">
        <Breadcrumbs items={[
          { label: 'Главная', path: '/' },
          { label: 'БАДы', path: '/supplements' }
        ]} />
        
        <div className="relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 mb-12">
          <div className="absolute inset-0 z-0 opacity-40">
            <BrandImage 
              assetPath="backgrounds.supplementsHero" 
              alt="БАДы" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-900/80 to-transparent" />
          </div>
          
          <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 max-w-3xl">
            <PageTitle>БАДы</PageTitle>
            <p className="text-xl text-zinc-300 mb-4">
              Демонстрационный каталог биологически активных добавок.
            </p>
            <p className="text-sm text-zinc-500 mb-8 max-w-xl">
              Биологически активная добавка. Не является лекарственным средством. Перед применением рекомендуется получить консультацию специалиста.
            </p>
            <Link to="/choose">
              <Button variant="outline">
                Подобрать курс
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <FilterSidebar />
          </aside>

          {/* Mobile Filter Drawer */}
          <AnimatePresence>
            {isMobileFiltersOpen && (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/60 z-50 lg:hidden"
                  onClick={() => setIsMobileFiltersOpen(false)}
                />
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="fixed inset-y-0 left-0 w-80 bg-zinc-950 border-r border-zinc-800 z-50 lg:hidden overflow-y-auto p-6"
                >
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-lg font-medium text-white">Фильтры</h3>
                    <button onClick={() => setIsMobileFiltersOpen(false)}>
                      <X className="w-6 h-6 text-zinc-400 hover:text-white transition-colors" />
                    </button>
                  </div>
                  <FilterSidebar />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Main Content */}
          <div className="flex-1 flex flex-col min-h-[500px]">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <Button 
                  variant="outline" 
                  className="lg:hidden flex items-center gap-2"
                  onClick={() => setIsMobileFiltersOpen(true)}
                  aria-expanded={isMobileFiltersOpen}
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Фильтры {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </Button>
                
                <div className="relative flex-1 md:w-64">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-zinc-500" />
                  </div>
                  <Input 
                    type="text" 
                    placeholder="Поиск..." 
                    className="pl-10 bg-zinc-900 border-zinc-800"
                    value={searchParams.get('search') || ''}
                    onChange={handleSearch}
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                {result && (
                  <p className="text-sm text-zinc-400" aria-live="polite">
                    Найдено: <span className="text-white">{result.total}</span>
                  </p>
                )}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-zinc-500 hidden sm:inline">Сортировка:</span>
                  <select 
                    className="bg-zinc-900 border border-zinc-800 text-white text-sm rounded-lg focus:ring-zinc-500 focus:border-zinc-500 block p-2"
                    value={searchParams.get('sort') || 'default'}
                    onChange={handleSortChange}
                  >
                    <option value="default">По умолчанию</option>
                    <option value="name">По алфавиту</option>
                    <option value="price_asc">Сначала дешевле</option>
                    <option value="price_desc">Сначала дороже</option>
                  </select>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <LoadingState  />
              </div>
            ) : result && result.items.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {result.items.map(product => (
                  <ProductCard 
                    key={product.id}
                    product={product}
                    taskMap={taskMap}
                    audienceMap={audienceMap}
                    isCompared={hasProduct(product.id)}
                    onCompare={(id) => addProduct(id)}
                    onAddToCart={(id) => alert(`Добавлено в корзину (ID: ${id})`)}
                    onOpen={(slug) => navigate(`/supplements/${slug}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <EmptyState 
                  title="Ничего не найдено" 
                  description="Попробуйте изменить параметры фильтрации или поисковый запрос."
                  ><Button onClick={clearAllFilters}>Сбросить фильтры</Button></EmptyState>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <ComparisonBar productsMap={productNamesMap} />
    </div>
  );
};

// Check icon component for filters
const Check: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
