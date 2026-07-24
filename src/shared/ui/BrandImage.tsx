import React, { useState } from 'react';
import { cn } from '../lib/utils';
import { Image as ImageIcon } from 'lucide-react';

interface BrandImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  assetPath: string;
}

export const BrandImage = ({ assetPath, alt, className, ...props }: BrandImageProps) => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  if (error || !assetPath) {
    return (
      <div className={cn("bg-brand-disabled-bg/50 flex items-center justify-center text-brand-text-secondary rounded-sm", className)}>
        <ImageIcon className="w-8 h-8 opacity-20" />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {loading && (
        <div className="absolute inset-0 bg-brand-disabled-bg/50 animate-pulse" />
      )}
      <img
        src={assetPath}
        alt={alt}
        loading="lazy"
        className={cn("w-full h-full object-cover transition-opacity duration-300", loading ? "opacity-0" : "opacity-100", className)}
        onLoad={() => setLoading(false)}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
        {...props}
      />
    </div>
  );
};
