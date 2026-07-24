import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, ShoppingBag, User } from 'lucide-react';
import { Container } from '../ui/Container';
import { IconButton } from '../ui/IconButton';
import { Button } from '../ui/Button';

export const Header = ({ onMenuClick }: { onMenuClick: () => void }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-border bg-brand-bg-primary/95 backdrop-blur supports-[backdrop-filter]:bg-brand-bg-primary/80">
      <Container className="flex h-16 md:h-20 items-center justify-between">
        <div className="flex items-center gap-4">
          <IconButton className="md:hidden" onClick={onMenuClick} aria-label="Меню">
            <Menu className="h-6 w-6" />
          </IconButton>
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl md:text-2xl font-serif font-bold text-brand-gold tracking-wide uppercase">Золото Императора</span>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/about" className="text-body-small font-medium text-brand-text-primary hover:text-brand-gold transition-colors">О бренде</Link>
          <Link to="/supplements" className="text-body-small font-medium text-brand-text-primary hover:text-brand-gold transition-colors">БАДы</Link>
          <Link to="/eco" className="text-body-small font-medium text-brand-text-primary hover:text-brand-gold transition-colors">Экопродукты</Link>
          <Link to="/partner" className="text-body-small font-medium text-brand-text-primary hover:text-brand-gold transition-colors">Партнерство</Link>
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <Link to="/auth/login" className="hidden md:block">
            <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>Войти</span>
            </Button>
          </Link>
          <Link to="/cart">
            <IconButton aria-label="Корзина">
              <ShoppingBag className="h-5 w-5" />
            </IconButton>
          </Link>
        </div>
      </Container>
    </header>
  );
};
