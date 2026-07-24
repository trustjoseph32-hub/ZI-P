import React from 'react';
import { Link } from 'react-router-dom';

interface CtaSectionProps {
  title: string;
  description: string;
  primaryAction: { label: string; path: string };
  secondaryAction?: { label: string; path: string };
}

export const CtaSection: React.FC<CtaSectionProps> = ({ title, description, primaryAction, secondaryAction }) => {
  return (
    <section className="py-24 relative overflow-hidden" data-section="cta">
      <div className="absolute inset-0 bg-emerald-950/20" />
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-50 mb-6">{title}</h2>
        <p className="text-lg text-zinc-400 mb-10">{description}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to={primaryAction.path}
            className="inline-flex items-center justify-center px-8 py-4 bg-emerald-900 hover:bg-emerald-800 text-emerald-50 rounded-full font-medium transition-colors"
          >
            {primaryAction.label}
          </Link>
          {secondaryAction && (
            <Link
              to={secondaryAction.path}
              className="inline-flex items-center justify-center px-8 py-4 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 rounded-full font-medium transition-colors"
            >
              {secondaryAction.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
