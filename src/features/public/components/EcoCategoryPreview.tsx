import React from 'react';
import { Link } from 'react-router-dom';
import { VisualPlaceholder } from './VisualPlaceholder';

interface EcoCategoryPreviewProps {
  title: string;
  description: string;
  imageKey: string;
  path: string;
}

export const EcoCategoryPreview: React.FC<EcoCategoryPreviewProps> = ({ title, description, imageKey, path }) => {
  return (
    <Link to={path} className="group relative block overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 aspect-square sm:aspect-[4/3]">
      <VisualPlaceholder assetKey={imageKey} aspectRatio="square" className="w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent flex flex-col justify-end p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-medium text-zinc-50 mb-2 group-hover:text-emerald-400 transition-colors">{title}</h3>
        <p className="text-zinc-300 text-sm md:text-base leading-relaxed opacity-90">{description}</p>
      </div>
    </Link>
  );
};
