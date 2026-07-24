import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useComparisonStore } from '../store/comparisonStore';
import { Button } from '../../../shared/ui/Button';

interface ComparisonBarProps {
  productsMap?: Record<string, string>;
}

export const ComparisonBar: React.FC<ComparisonBarProps> = ({ productsMap = {} }) => {
  const { productIds, removeProduct, clearComparison } = useComparisonStore();
  
  if (productIds.length === 0) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-24 md:bottom-8 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-auto z-40"
      >
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center gap-4 md:gap-8 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="bg-zinc-800 p-2 rounded-lg">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">В сравнении: {productIds.length} / 4</p>
              <button 
                onClick={clearComparison}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                Очистить все
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-2 flex-1 w-full overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            {productIds.map(id => (
              <div key={id} className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 rounded-lg pl-3 pr-1 py-1 shrink-0">
                <span className="text-sm text-zinc-300 max-w-[120px] truncate">
                  {productsMap[id] || 'Продукт...'}
                </span>
                <button 
                  onClick={() => removeProduct(id)}
                  className="p-1 hover:bg-zinc-800 rounded-md transition-colors"
                >
                  <X className="w-3 h-3 text-zinc-500 hover:text-white" />
                </button>
              </div>
            ))}
          </div>
          
          <div className="w-full md:w-auto">
            <Link to="/supplements/compare">
              <Button variant="primary" className="w-full md:w-auto">
                Сравнить
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
