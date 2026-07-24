import React from 'react';
import { PageMeta } from '../../shared/ui/PageMeta';
import { Breadcrumbs } from '../../shared/ui/Breadcrumbs';
import { legal, common } from '../../content/ru';
import { HeroSection } from '../../features/public/components/HeroSection';
import { useParams, useLocation } from 'react-router-dom';

type LegalKey = keyof Omit<typeof legal, 'placeholderNotice'>;

export const LegalPage: React.FC = () => {
  const location = useLocation();
  const pathPart = location.pathname.split('/').pop() || '';
  
  // Map path to legal key
  const legalKeys: Record<string, LegalKey> = {
    privacy: 'privacy',
    terms: 'terms',
    offer: 'offer',
    consent: 'consent'
  };

  const key = legalKeys[pathPart] || 'privacy';
  const content = legal[key as LegalKey];

  return (
    <div className="flex flex-col" data-page={`legal-${key}`}>
      <PageMeta title={content.meta.title} description={content.meta.description} noindex={true} />
      
      <HeroSection 
        title={content.title}
        subtitle="Юридическая информация"
        breadcrumbs={<Breadcrumbs items={[{ label: 'Юридическая информация' }, { label: content.title }]} />}
      />

      <section className="py-24" data-section="legal-content">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-xl text-amber-500 text-sm leading-relaxed mb-8">
            <h3 className="font-medium mb-2">Обратите внимание:</h3>
            <p>{legal.placeholderNotice}</p>
            <p className="mt-2 text-amber-500/70 text-xs">{common.unconfirmedDataNotice}</p>
          </div>
          
          <div className="prose prose-invert prose-zinc max-w-none">
            <p>
              Текст документа будет размещен здесь после его окончательного утверждения юридическим отделом и руководством компании.
            </p>
            <p>
              В случае возникновения срочных вопросов, касающихся юридической информации, пожалуйста, обратитесь в нашу службу поддержки через форму обратной связи на странице Контакты.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
