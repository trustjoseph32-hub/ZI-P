import React from 'react';
import { Link } from 'react-router-dom';
import { navigation, common, contacts } from '../../../content/ru';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block text-xl font-medium tracking-wide text-zinc-50 mb-4 hover:text-emerald-400 transition-colors">
              {navigation.footer.brand}
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6 max-w-sm">
              {common.brandShortDescription}
            </p>
            <p className="text-zinc-600 text-xs leading-relaxed max-w-sm italic">
              {common.disclaimer}
            </p>
          </div>

          {/* Nav Cols */}
          <div>
            <h3 className="text-zinc-50 font-medium mb-6">Навигация</h3>
            <ul className="space-y-4">
              {navigation.main.filter(item => item.path).slice(0, 5).map(item => (
                <li key={item.path}>
                  <Link to={item.path!} className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-zinc-50 font-medium mb-6">Покупателям</h3>
            <ul className="space-y-4">
              {navigation.footer.buyers.map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts Col */}
          <div>
            <h3 className="text-zinc-50 font-medium mb-6">Контакты</h3>
            <ul className="space-y-4">
              <li className="text-zinc-400 text-sm">
                <span className="block text-zinc-500 text-xs mb-1">Email</span>
                <span className="text-zinc-300">{contacts.info.email}</span>
              </li>
              <li className="text-zinc-400 text-sm">
                <span className="block text-zinc-500 text-xs mb-1">Телефон</span>
                <span className="text-zinc-300">{contacts.info.phone}</span>
              </li>
              <li className="text-zinc-400 text-sm">
                <span className="block text-zinc-500 text-xs mb-1">Режим работы</span>
                <span className="text-zinc-300">{contacts.info.schedule}</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-zinc-900 flex flex-col lg:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-sm text-center lg:text-left">
            © {currentYear} {navigation.footer.brand}. Все права защищены.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-end gap-x-6 gap-y-2">
             {navigation.footer.legal.map(item => (
                <Link key={item.path} to={item.path} className="text-zinc-500 hover:text-emerald-400 text-sm transition-colors">
                  {item.label}
                </Link>
             ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
