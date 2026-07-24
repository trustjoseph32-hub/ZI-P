import React from 'react';
import { useLocation } from 'react-router-dom';
import { PageMeta } from '../../shared/ui/PageMeta';
import { common } from '../../content/ru';

export const PlaceholderPage: React.FC = () => {
  const location = useLocation();
  const pathName = location.pathname.split('/').filter(Boolean).pop() || 'Страница';
  const title = pathName.charAt(0).toUpperCase() + pathName.slice(1);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
      <PageMeta title={`${title} — ${common.brandName}`} />
      
      <div className="text-center max-w-lg">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-900/20 text-emerald-500 mb-6 border border-emerald-900/50">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
        
        <h1 className="text-3xl font-medium text-zinc-50 mb-4 tracking-tight">
          Раздел в разработке
        </h1>
        
        <p className="text-zinc-400 leading-relaxed mb-8">
          Эта страница ({location.pathname}) является частью структуры платформы, но её детальная реализация запланирована на следующие этапы.
        </p>
        
        <div className="text-xs text-amber-500/80 bg-amber-500/10 p-4 rounded-lg border border-amber-500/20">
          Данные и контент для этого раздела: {common.unconfirmedDataNotice}
        </div>
      </div>
    </div>
  );
};
