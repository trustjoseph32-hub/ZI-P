import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';

export const Footer = () => {
  return (
    <footer className="bg-brand-bg-secondary border-t border-brand-border py-12 md:py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          <div className="md:col-span-1">
            <span className="text-xl font-serif font-bold text-brand-gold tracking-wide uppercase block mb-4">Золото Императора</span>
            <p className="text-body-small text-brand-text-secondary">
              Научный и системный подход к здоровью, вдохновленный философией Востока.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-brand-text-primary">Каталог</h4>
            <ul className="space-y-3">
              <li><Link to="/supplements" className="text-body-small text-brand-text-secondary hover:text-brand-gold transition-colors">БАДы</Link></li>
              <li><Link to="/eco" className="text-body-small text-brand-text-secondary hover:text-brand-gold transition-colors">Экопродукты</Link></li>
              <li><Link to="/choose" className="text-body-small text-brand-text-secondary hover:text-brand-gold transition-colors">Подобрать продукт</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-brand-text-primary">Бренд</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-body-small text-brand-text-secondary hover:text-brand-gold transition-colors">О нас</Link></li>
              <li><Link to="/loyalty" className="text-body-small text-brand-text-secondary hover:text-brand-gold transition-colors">Программа лояльности</Link></li>
              <li><Link to="/partner" className="text-body-small text-brand-text-secondary hover:text-brand-gold transition-colors">Партнерская программа</Link></li>
              <li><Link to="/faq" className="text-body-small text-brand-text-secondary hover:text-brand-gold transition-colors">Частые вопросы</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-brand-text-primary">Контакты</h4>
            <ul className="space-y-3">
              <li className="text-body-small text-brand-text-secondary">TO_BE_CONFIRMED_BY_CLIENT</li>
              <li><Link to="/contacts" className="text-body-small text-brand-text-secondary hover:text-brand-gold transition-colors">Связаться с нами</Link></li>
              <li><Link to="/where-to-buy" className="text-body-small text-brand-text-secondary hover:text-brand-gold transition-colors">Где купить</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-4 text-caption text-brand-text-secondary">
          <p>© {new Date().getFullYear()} Золото Императора. Все права защищены.</p>
          <div className="flex gap-4">
            <Link to="/placeholder" className="hover:text-brand-gold transition-colors">Политика конфиденциальности</Link>
            <Link to="/placeholder" className="hover:text-brand-gold transition-colors">Пользовательское соглашение</Link>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t border-brand-border text-center">
          <p className="text-[10px] text-brand-text-secondary/70 max-w-4xl mx-auto uppercase">
            ВНИМАНИЕ! ИНФОРМАЦИЯ НА САЙТЕ НЕ ЗАМЕНЯЕТ КОНСУЛЬТАЦИЮ СПЕЦИАЛИСТА. ПЕРЕД ПРИМЕНЕНИЕМ ПРОДУКЦИИ ПРОКОНСУЛЬТИРУЙТЕСЬ С ВРАЧОМ.
          </p>
        </div>
      </Container>
    </footer>
  );
};
