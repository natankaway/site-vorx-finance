import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Recursos', href: '#recursos' },
    { name: 'Como funciona', href: '#como-funciona' },
    { name: 'Privacidade', href: '#privacidade' },
    { name: 'Relatórios', href: '#relatorios' },
    { name: 'Projetos', href: '#projetos' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/70 border-b border-slate-900 backdrop-blur-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img 
              src="/vorx-icon.png" 
              alt="Vorx Finance Logo" 
              className="w-9 h-9 object-contain drop-shadow-[0_0_10px_rgba(0,245,212,0.2)]"
            />
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              Vorx <span className="text-brand-teal">Finance</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center gap-4">
            {/* Status indicator for Local-first */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-semibold text-brand-emerald">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-emerald opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-emerald"></span>
              </span>
              Modo Local Ativo
            </div>
            
            <a
              href="#comecar"
              className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-slate-900 rounded-lg group bg-gradient-to-br from-brand-emerald to-brand-teal group-hover:from-brand-emerald group-hover:to-brand-teal hover:text-slate-950 dark:text-white focus:ring-4 focus:outline-none focus:ring-green-800"
            >
              <span className="relative px-5 py-2 transition-all ease-in duration-75 bg-slate-950 text-brand-teal group-hover:bg-opacity-0 group-hover:text-slate-950 rounded-md font-semibold flex items-center gap-1.5">
                Começar agora
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-[10px] font-semibold text-brand-emerald">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-emerald"></span>
              Local
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-950 border-b border-slate-900 backdrop-blur-lg px-4 pt-4 pb-6 space-y-3 shadow-xl">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-900">
            <a
              href="#comecar"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-emerald to-brand-teal text-slate-950 font-bold py-3 px-4 rounded-lg hover:brightness-110 transition-all shadow-lg shadow-brand-teal/20"
            >
              Começar agora
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
