import React, { useEffect, useState } from 'react';
import { PageMeta } from '../../shared/ui/PageMeta';
import { home, common } from '../../content/ru';
import { HeroSection } from '../../features/public/components/HeroSection';
import { DirectionCard } from '../../features/public/components/DirectionCard';
import { BrandStorySection } from '../../features/public/components/BrandStorySection';
import { TrustItem } from '../../features/public/components/TrustItem';
import { RolePreviewCard } from '../../features/public/components/RolePreviewCard';
import { CtaSection } from '../../features/public/components/CtaSection';
import { ProductPreviewCard } from '../../features/public/components/ProductPreviewCard';
import { EcoCategoryPreview } from '../../features/public/components/EcoCategoryPreview';
import { Leaf, Sprout, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';
import { services } from '../../app/providers/serviceContainer';
import { Product, ProductCategory } from '../../domain/product/types';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  const [supplements, setSupplements] = useState<Product[]>([]);
  const [ecoCategories, setEcoCategories] = useState<ProductCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          services.catalog.getProducts({ type: 'supplement' }),
          services.catalog.getCategories('eco')
        ]);
        // Limit to 4 products and 7 categories as per requirements
        setSupplements(productsData.slice(0, 4));
        setEcoCategories(categoriesData.slice(0, 7));
      } catch (err) {
        console.error('Failed to load homepage data', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="flex flex-col" data-page="home">
      <PageMeta title={home.meta.title} description={home.meta.description} />

      <HeroSection 
        title={home.hero.title}
        subtitle={home.hero.subtitle}
        ctaPrimary={{ label: home.hero.ctaPrimary, path: '/choose' }}
        ctaSecondary={{ label: home.hero.ctaSecondary, path: '/about' }}
        imageKey="backgrounds.homeHero"
      />

      <section className="py-24 bg-zinc-950" data-section="directions">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-50 mb-6">
              {home.directions.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {home.directions.items.map((item, index) => {
              const icons = [<ShieldCheck key="1"/>, <Leaf key="2"/>, <HeartHandshake key="3"/>];
              return (
                <DirectionCard
                  key={item.id}
                  title={item.title}
                  description={item.description}
                  cta={item.cta}
                  path={item.path}
                  icon={icons[index]}
                />
              );
            })}
          </div>
        </div>
      </section>

      <BrandStorySection
        title={home.brandBrief.title}
        description={home.brandBrief.description}
        imageKey="content.philosophy"
      />

      {/* Supplements Preview */}
      <section className="py-24 bg-zinc-950" data-section="supplements">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-50">
              Бады
            </h2>
            <Link to="/supplements" className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors">
              Смотреть все <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          {loading ? (
             <div className="h-64 flex items-center justify-center text-zinc-500">Загрузка...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {supplements.map(product => (
                <ProductPreviewCard 
                  key={product.id} 
                  title={product.name}
                  category={product.categoryId}
                  price={product.variants?.[0] ? `${product.variants[0].price} ₽` : 'Цена по запросу'}
                  imageKey={`products.${product.slug}`}
                  path={`/supplements/${product.slug}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Eco Categories Preview */}
      <section className="py-24 bg-zinc-900 border-y border-zinc-800/50" data-section="eco">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-50">
              Эко
            </h2>
            <Link to="/eco" className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors">
              Все категории <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          {loading ? (
             <div className="h-64 flex items-center justify-center text-zinc-500">Загрузка...</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {ecoCategories.map(category => (
                <EcoCategoryPreview 
                  key={category.id} 
                  title={category.name}
                  description={category.description || ''}
                  imageKey={`categories.${category.slug}`}
                  path={`/eco/${category.slug}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-24 bg-zinc-950 border-y border-zinc-800/50" data-section="principles">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-50 mb-12">
                {home.principles.title}
              </h2>
              <div className="space-y-8">
                {home.principles.items.map((item, index) => (
                  <TrustItem key={index} title={item.title} description={item.description} />
                ))}
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="absolute inset-0 bg-emerald-900/5 rounded-3xl border border-emerald-900/20" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24" data-section="roles">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-50 mb-6">
              {home.roles.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {home.roles.items.map((item, index) => (
              <RolePreviewCard
                key={index}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title={home.finalCta.title}
        description={home.finalCta.description}
        primaryAction={{ label: common.buttons.toCatalog, path: '/supplements' }}
        secondaryAction={{ label: common.buttons.toPartner, path: '/partner' }}
      />
    </div>
  );
};
