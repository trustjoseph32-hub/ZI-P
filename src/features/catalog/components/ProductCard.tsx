import { isSupplementProduct } from '../../../domain/product/types';
import React from 'react';
import { Product } from '../../../domain/product/types';
import { BrandImage } from '../../../shared/ui/BrandImage';
import { Button } from '../../../shared/ui/Button';
import { Badge } from '../../../shared/ui/Badge';
import { Check, Info } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  taskMap?: Record<string, string>;
  audienceMap?: Record<string, string>;
  isCompared?: boolean;
  onCompare?: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
  onOpen?: (slug: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  taskMap = {},
  audienceMap = {},
  isCompared = false,
  onCompare,
  onAddToCart,
  onOpen
}) => {
  return (
    <div className="flex flex-col h-full bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors focus-within:ring-2 focus-within:ring-zinc-500">
      <div 
        className="relative aspect-[4/3] bg-zinc-950 cursor-pointer overflow-hidden group"
        onClick={() => onOpen?.(product.slug)}
      >
        <BrandImage 
          assetPath={product.imageAssetKey} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badges && product.badges.length > 0 && (
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.badges.map(badge => (
              <Badge key={badge.id} className={badge.type === 'highlight' ? 'bg-brand-gold text-white' : badge.type === 'accent' ? 'bg-brand-green text-white' : 'border border-brand-border text-brand-text-primary'}>
                {badge.text}
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-6">
        <h3 
          className="text-xl font-medium text-white mb-2 cursor-pointer hover:text-zinc-300 transition-colors"
          onClick={() => onOpen?.(product.slug)}
        >
          {product.name}
        </h3>
        
        <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
          {product.shortDescription}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {(isSupplementProduct(product) ? product.taskIds : []).slice(0, 2).map(taskId => (
            taskMap[taskId] && (
              <span key={taskId} className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-md">
                {taskMap[taskId]}
              </span>
            )
          ))}
          {(isSupplementProduct(product) ? product.audienceIds : []).slice(0, 1).map(audId => (
            audienceMap[audId] && (
              <span key={audId} className="text-xs bg-zinc-800/50 text-zinc-400 px-2 py-1 rounded-md border border-zinc-700/50">
                {audienceMap[audId]}
              </span>
            )
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-zinc-800/50 flex flex-col gap-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-medium text-white">{product.price.toLocaleString()} ₽</span>
            {product.oldPrice && (
              <span className="text-sm text-zinc-500 line-through">{product.oldPrice.toLocaleString()} ₽</span>
            )}
            {product.isDemoData && (
              <span className="ml-auto text-xs text-zinc-600 flex items-center gap-1" title="Демонстрационная цена">
                <Info className="w-3 h-3" /> DEMO
              </span>
            )}
          </div>
          
          <div className="flex flex-col gap-2">
            <Button 
              variant="primary" 
              className="w-full"
              onClick={() => onAddToCart?.(product.id)}
            >
              В корзину
            </Button>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => onOpen?.(product.slug)}
              >
                Подробнее
              </Button>
              <Button 
                variant="outline"
                className={`w-12 px-0 shrink-0 ${isCompared ? 'bg-zinc-800 border-zinc-700 text-white' : ''}`}
                title={isCompared ? "В сравнении" : "Сравнить"}
                onClick={() => onCompare?.(product.id)}
              >
                {isCompared ? <Check className="w-4 h-4" /> : <span className="text-lg leading-none">+</span>}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
