
import React, { useState } from 'react';
import { Menu, X, ShoppingBag, HeartPulse } from 'lucide-react';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onNavigate: (view: 'landing' | 'dashboard' | 'all-products') => void;
  onOpenAppointment: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartItemCount, onCartClick, onNavigate, onOpenAppointment }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Accueil', href: '#home', action: 'landing' },
    { name: 'Services', href: '#services', action: 'landing' },
    { name: 'À propos', href: '#about', action: 'landing' },
    { name: 'Blog', href: '#blog', action: 'landing' },
    { name: 'Produits', href: '#', action: 'all-products' }, // Changed to special action
    { name: 'Contact', href: '#contact', action: 'landing' },
  ];

  const handleNavClick = (link: { href: string; action: string }) => {
    setIsMenuOpen(false);
    
    if (link.action === 'all-products') {
        onNavigate('all-products');
        window.scrollTo(0, 0);
    } else {
        onNavigate('landing');
        if (link.href !== '#') {
            setTimeout(() => {
                const element = document.querySelector(link.href);
                if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={() => handleNavClick({ href: '#home', action: 'landing' })}>
            <div className="bg-emerald-100 p-2 rounded-lg mr-2 group-hover:bg-emerald-200 transition-colors">
              <HeartPulse className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight group-hover:text-emerald-700 transition-colors">CHATRAMET</h1>
              <p className="text-xs text-emerald-600 font-medium">Dr. Maxo Noel</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link)}
                className="text-gray-600 hover:text-emerald-600 font-medium transition-colors text-sm relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-emerald-500 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-600 hover:text-emerald-600 transition-colors bg-gray-50 hover:bg-emerald-50 rounded-full hover:scale-110 transform duration-200"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full animate-bounce">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenAppointment}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-bold rounded-lg text-white bg-emerald-600 hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              Prendre Rendez-vous
            </button>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-gray-600 hover:text-emerald-600 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg animate-fade-in-up">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link)}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
              >
                {link.name}
              </button>
            ))}
            <button
               onClick={() => {
                   setIsMenuOpen(false);
                   onOpenAppointment();
               }}
               className="block w-full text-center mt-4 px-5 py-3 rounded-md font-medium text-white bg-emerald-600 hover:bg-emerald-700 shadow-md"
            >
              Prendre Rendez-vous
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
