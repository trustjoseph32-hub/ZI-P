import React from 'react';
import { ImageIcon } from 'lucide-react';

interface VisualPlaceholderProps {
  assetKey: string;
  className?: string;
  aspectRatio?: 'square' | 'video' | 'portrait' | 'landscape';
}

export const VisualPlaceholder: React.FC<VisualPlaceholderProps> = ({ 
  assetKey, 
  className = '',
  aspectRatio = 'landscape'
}) => {
  
  const aspectClasses = {
    square: 'aspect-square',
    video: 'aspect-video',
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]'
  };

  return (
    <div 
      className={`relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col items-center justify-center text-zinc-600 ${aspectClasses[aspectRatio]} ${className}`}
      data-asset-slot={assetKey}
    >
      <ImageIcon className="w-8 h-8 mb-3 opacity-50" />
      <span className="text-xs font-mono px-4 text-center">
        {assetKey}
      </span>
      <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/20 to-transparent pointer-events-none" />
    </div>
  );
};
