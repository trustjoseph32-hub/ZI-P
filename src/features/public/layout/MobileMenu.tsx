import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronDown, User, ShoppingBag } from 'lucide-react';
import { navigation, common } from '../../../content/ru';
import { useAuthStore } from '../../../app/store/authStore';

interface MobileMenuProps {
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ onClose }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const location = useLocation();
  const { session } = useAuthStore();

  const toggleSection = (label: string) => {
    setExpandedSection(expandedSection === label ? null : label);
  };

  const accountPath = session ? `/account${session.activeRole !== 'customer' ? `/${session.activeRole}` : ''}` : '/auth/login';

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-xl lg:hidden pt-24 pb-8 px-4 overflow-y-auto"
    >
      <div className="flex flex-col gap-6">
        <nav className="flex flex-col gap-2">
          {navigation.main.map((item) => (
            <div key={item.label} className="border-b border-zinc-800/50 last:border-0 pb-2">
              {item.path ? (
                <Link
                  to={item.path}
                  onClick={onClose}
                  className={`block py-3 text-lg font-medium transition-colors ${
                    location.pathname === item.path ? 'text-emerald-400' : 'text-zinc-300 hover:text-emerald-400'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <div>
                  <button
                    onClick={() => toggleSection(item.label)}
                    className="w-full flex justify-between items-center py-3 text-lg font-medium text-zinc-300 hover:text-emerald-400 transition-colors"
                  >
                    {item.label}
                    <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${expandedSection === item.label ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {expandedSection === item.label && item.items && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="pl-4 pb-2 flex flex-col gap-2"
                    >
                      {item.items.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          onClick={onClose}
                          className={`block py-2 transition-colors ${
                            location.pathname === subItem.path ? 'text-emerald-400' : 'text-zinc-400 hover:text-emerald-400'
                          }`}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex gap-4 pt-4 border-t border-zinc-800/50">
          <Link
            to={accountPath}
            onClick={onClose}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-zinc-900 rounded-lg text-zinc-300 hover:text-emerald-400 hover:bg-zinc-800 transition-colors"
          >
            <User className="w-5 h-5" />
            <span>{common.buttons.account}</span>
          </Link>
          <Link
            to="/cart"
            onClick={onClose}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-zinc-900 rounded-lg text-zinc-300 hover:text-emerald-400 hover:bg-zinc-800 transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>{common.buttons.cart}</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
