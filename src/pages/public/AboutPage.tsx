import React from 'react';
import { PageMeta } from '../../shared/ui/PageMeta';
import { Breadcrumbs } from '../../shared/ui/Breadcrumbs';
import { about, common } from '../../content/ru';
import { HeroSection } from '../../features/public/components/HeroSection';
import { BrandStorySection } from '../../features/public/components/BrandStorySection';
import { TrustItem } from '../../features/public/components/TrustItem';
import { DirectionCard } from '../../features/public/components/DirectionCard';
import { Leaf, ShieldCheck } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="flex flex-col" data-page="about">
      <PageMeta title={about.meta.title} description={about.meta.description} />

      <HeroSection 
        title={about.hero.title}
        subtitle={about.hero.subtitle}
        imageKey="backgrounds.aboutHero"
        breadcrumbs={<Breadcrumbs items={[{ label: 'О бренде' }]} />}
      />

      <BrandStorySection
        title={about.philosophy.title}
        description={about.philosophy.description}
        imageKey="content.philosophy"
        reverse={true}
      />

      <section className="py-24 bg-zinc-900/30 border-y border-zinc-800/50" data-section="mission">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-50 mb-8">
            {about.mission.title}
          </h2>
          <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed font-light italic">
            "{about.mission.description}"
          </p>
        </div>
      </section>

      <section className="py-24 bg-zinc-950" data-section="ecosystem">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-50 mb-6">
              {about.ecosystem.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {about.ecosystem.items.map((item, index) => {
              const icons = [<ShieldCheck key="1"/>, <Leaf key="2"/>];
              return (
                <DirectionCard
                  key={index}
                  title={item.title}
                  description={item.description}
                  icon={icons[index]}
                  cta="Узнать больше"
                  path={index === 0 ? '/supplements' : '/eco'}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24" data-section="quality">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-medium tracking-tight text-zinc-50 mb-12">
                {about.quality.title}
              </h2>
              <div className="space-y-8">
                {about.quality.items.map((item, index) => (
                  <TrustItem key={index} title={item.title} description={item.description} />
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-medium tracking-tight text-zinc-50 mb-12">
                {about.science.title}
              </h2>
              <div className="space-y-8">
                {about.science.items.map((item, index) => (
                  <TrustItem key={index} title={item.title} description={item.description} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-24 bg-zinc-950" data-section="team">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium tracking-tight text-zinc-50 mb-6">
            {about.team.title}
          </h2>
          <div className="text-xs text-amber-500/80 bg-amber-500/10 p-4 rounded-lg border border-amber-500/20 max-w-lg mx-auto">
             Раздел команды будет заполнен после предоставления данных от клиента: {common.unconfirmedDataNotice}
          </div>
        </div>
      </section>
    </div>
  );
};
