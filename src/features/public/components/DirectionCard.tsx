import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface DirectionCardProps {
  title: string;
  description: string;
  cta: string;
  path: string;
  icon?: React.ReactNode;
}

export const DirectionCard: React.FC<DirectionCardProps> = ({ title, description, cta, path, icon }) => {
  return (
    <Link 
      to={path}
      className="group block p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-emerald-900/50 hover:bg-zinc-800/50 transition-all duration-300"
    >
      {icon && <div className="mb-6 text-emerald-500">{icon}</div>}
      <h3 className="text-xl font-medium text-zinc-50 mb-3 group-hover:text-emerald-400 transition-colors">
        {title}
      </h3>
      <p className="text-zinc-400 text-sm leading-relaxed mb-8">
        {description}
      </p>
      <div className="flex items-center text-sm font-medium text-emerald-500 group-hover:text-emerald-400 transition-colors">
        {cta}
        <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
};
