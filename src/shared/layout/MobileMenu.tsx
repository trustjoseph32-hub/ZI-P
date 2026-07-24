import React from 'react';
import { Link } from 'react-router-dom';
import { X, User } from 'lucide-react';
import { cn } from '../lib/utils';
import { IconButton } from '../ui/IconButton';
import { Button } from '../ui/Button';

export const MobileMenu = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <>
      <div 
        className={cn('fixed inset-0 z-50 bg-brand-text-primary/40 backdrop-blur-sm transition-opacity', isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none')} 
        onClick={onClose} 
      />
      <div className={cn('fixed inset-y-0 left-0 z-50 w-full max-w-sm bg-brand-bg-primary p-6 shadow-brand-lg transition-transform duration-300 ease-in-out', isOpen ? 'translate-x-0' : '-translate-x-full')}>
        <div className="flex items-center justify-between mb-8">
          <span className="text-xl font-serif font-bold text-brand-gold tracking-wide uppercase">Золото Императора</span>
          <IconButton onClick={onClose}>
            <X className="h-6 w-6" />
          </IconButton>
        </div>
        <nav className="flex flex-col gap-4">
          <Link to="/" onClick={onClose} className="text-h4 hover:text-brand-gold transition-colors">Главная</Link>
          <Link to="/about" onClick={onClose} className="text-h4 hover:text-brand-gold transition-colors">О бренде</Link>
          <Link to="/supplements" onClick={onClose} className="text-h4 hover:text-brand-gold transition-colors">БАДы</Link>
          <Link to="/eco" onClick={onClose} className="text-h4 hover:text-brand-gold transition-colors">Экопродукты</Link>
          <Link to="/partner" onClick={onClose} className="text-h4 hover:text-brand-gold transition-colors">Партнерство</Link>
          <Link to="/experts/all" onClick={onClose} className="text-h4 hover:text-brand-gold transition-colors">Эксперты</Link>
          <Link to="/news" onClick={onClose} className="text-h4 hover:text-brand-gold transition-colors">Новости</Link>
          <Link to="/contacts" onClick={onClose} className="text-h4 hover:text-brand-gold transition-colors">Контакты</Link>
        </nav>
        <div className="mt-auto pt-8 flex flex-col gap-4">
          <Link to="/auth/login" onClick={onClose}>
            <Button variant="outline" className="w-full justify-center gap-2">
              <User className="h-5 w-5" />
              Войти в личный кабинет
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
};
