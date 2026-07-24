import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { VisualPlaceholder } from './VisualPlaceholder';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaPrimary?: { label: string; path: string };
  ctaSecondary?: { label: string; path: string };
  imageKey?: any; // keyof typeof AssetRegistry
  breadcrumbs?: ReactNode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
  imageKey,
  breadcrumbs
}) => {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden" data-section="hero">
      <div className="absolute inset-0 z-0">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-900/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-900/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            {breadcrumbs && (
              <div className="mb-6">
                {breadcrumbs}
              </div>
            )}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-zinc-50 mb-6 leading-[1.15]">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed max-w-xl">
              {subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              {ctaPrimary && (
                <Link
                  to={ctaPrimary.path}
                  className="inline-flex items-center justify-center px-8 py-4 bg-emerald-900 hover:bg-emerald-800 text-emerald-50 rounded-full font-medium transition-colors"
                >
                  {ctaPrimary.label}
                </Link>
              )}
              {ctaSecondary && (
                <Link
                  to={ctaSecondary.path}
                  className="inline-flex items-center justify-center px-8 py-4 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 rounded-full font-medium transition-colors"
                >
                  {ctaSecondary.label}
                </Link>
              )}
            </div>
          </motion.div>

          {imageKey && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <VisualPlaceholder assetKey={imageKey} aspectRatio="portrait" className="w-full max-w-md ml-auto" />
            </motion.div>
          )}

        </div>
      </div>
    </section>
  );
};
