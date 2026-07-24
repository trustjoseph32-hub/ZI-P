import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, User, ShoppingBag } from 'lucide-react';
import { navigation, common } from '../../../content/ru';
import { MobileMenu } from './MobileMenu';
import { useAuthStore } from '../../../app/store/authStore';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { session } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const accountPath = session ? `/account${session.activeRole !== 'customer' ? `/${session.activeRole}` : ''}` : '/auth/login';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50 py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <span className="text-xl font-medium tracking-wide text-zinc-50 group-hover:text-emerald-400 transition-colors duration-300">
                {common.brandName}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navigation.main.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.items && setActiveDropdown(item.label)}
                  onMouseLeave={() => item.items && setActiveDropdown(null)}
                >
                  {item.path ? (
                    <Link
                      to={item.path}
                      className={`text-sm font-medium transition-colors duration-200 ${
                        location.pathname === item.path ? 'text-emerald-400' : 'text-zinc-300 hover:text-emerald-400'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button className="flex items-center gap-1 text-sm font-medium text-zinc-300 hover:text-emerald-400 transition-colors duration-200 cursor-pointer">
                      {item.label}
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                    </button>
                  )}

                  {/* Dropdown Menu */}
                  {item.items && (
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 pt-4"
                        >
                          <div className="bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl p-2 min-w-[200px]">
                            {item.items.map((subItem) => (
                              <Link
                                key={subItem.path}
                                to={subItem.path}
                                className={`block px-4 py-2 text-sm rounded-md transition-colors ${
                                  location.pathname === subItem.path ? 'text-emerald-400 bg-zinc-800/50' : 'text-zinc-400 hover:text-emerald-400 hover:bg-zinc-800/50'
                                }`}
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to={accountPath} className="p-2 text-zinc-400 hover:text-emerald-400 transition-colors">
                <User className="w-5 h-5" />
              </Link>
              <Link to="/cart" className="p-2 text-zinc-400 hover:text-emerald-400 transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 lg:hidden text-zinc-400 hover:text-emerald-400 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu onClose={() => setMobileMenuOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
};
