import React from 'react';
import { Link } from 'react-router-dom';
import { VisualPlaceholder } from './VisualPlaceholder';

interface ProductPreviewCardProps {
  title: string;
  category: string;
  price: string;
  imageKey: string;
  path: string;
}

export const ProductPreviewCard: React.FC<ProductPreviewCardProps> = ({ title, category, price, imageKey, path }) => {
  return (
    <Link to={path} className="group block">
      <div className="mb-4 overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800">
        <VisualPlaceholder assetKey={imageKey} aspectRatio="portrait" className="w-full transform group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div>
        <div className="text-xs font-medium text-emerald-500 mb-2 uppercase tracking-wider">{category}</div>
        <h3 className="text-lg font-medium text-zinc-50 mb-2 group-hover:text-emerald-400 transition-colors">{title}</h3>
        <div className="text-zinc-400 font-medium">{price}</div>
      </div>
    </Link>
  );
};
