import React from 'react';

interface TrustItemProps {
  title: string;
  description: string;
}

export const TrustItem: React.FC<TrustItemProps> = ({ title, description }) => {
  return (
    <div className="border-l border-emerald-900/50 pl-6 py-2">
      <h3 className="text-lg font-medium text-zinc-50 mb-3">{title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
};
