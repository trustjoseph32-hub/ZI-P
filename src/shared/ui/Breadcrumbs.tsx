import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex items-center text-xs font-medium text-zinc-500 overflow-x-auto whitespace-nowrap py-4">
      <Link to="/" className="hover:text-emerald-400 transition-colors">
        Главная
      </Link>
      
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-3 h-3 mx-2 shrink-0 opacity-50" />
          {item.path ? (
            <Link to={item.path} className="hover:text-emerald-400 transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-zinc-300 pointer-events-none">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
