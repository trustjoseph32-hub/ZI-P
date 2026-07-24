import React from 'react';
import { VisualPlaceholder } from './VisualPlaceholder';

interface BrandStorySectionProps {
  title: string;
  description: string;
  imageKey?: string;
  reverse?: boolean;
}

export const BrandStorySection: React.FC<BrandStorySectionProps> = ({ title, description, imageKey, reverse = false }) => {
  return (
    <section className="py-24" data-section="brand-story">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
          <div className={reverse ? 'lg:order-2' : ''}>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-50 mb-6">{title}</h2>
            <p className="text-lg text-zinc-400 leading-relaxed">{description}</p>
          </div>
          <div className={reverse ? 'lg:order-1' : ''}>
            {imageKey && <VisualPlaceholder assetKey={imageKey} aspectRatio="square" />}
          </div>
        </div>
      </div>
    </section>
  );
};
