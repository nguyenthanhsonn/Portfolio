import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.articles, href: '#articles' },
    { label: t.nav.contacts, href: '#contacts' },
  ];

  return (
    <header className="flex items-center justify-between py-6 px-4 md:px-8 border-b border-white/10 relative z-20">
      {/* Brand Name (Son Nguyen / Sơn Nguyễn) */}
      <div className="flex items-baseline space-x-2">
        <span className="font-display font-semibold text-lg tracking-wide text-white">
          {t.brand.firstName}
        </span>
        <span className="font-display text-sm tracking-wider text-gray-400">
          {t.brand.lastName}
        </span>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-8 text-xs font-mono tracking-wider uppercase text-gray-400">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="relative hover:text-white py-1 transition-colors duration-300 group"
          >
            {item.label}
            <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left shadow-[0_0_8px_#c084fc]" />
          </a>
        ))}
      </nav>

      {/* Right Controls: Language switcher + Mobile Menu Button */}
      <div className="flex items-center space-x-4">
        {/* Language Switcher (Desktop and Tablet) */}
        <div className="hidden sm:flex items-center border border-white/20 rounded-full p-1 bg-white/5 backdrop-blur-md">
          <button
            onClick={() => setLang('en')}
            className={`px-3 py-1 text-xs font-mono rounded-full transition-all duration-200 cursor-pointer ${
              lang === 'en'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            En
          </button>
          <button
            onClick={() => setLang('vi')}
            className={`px-3 py-1 text-xs font-mono rounded-full transition-all duration-200 cursor-pointer ${
              lang === 'vi'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Vi
          </button>
        </div>

        {/* Mobile hamburger menu toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-[77px] z-50 bg-[#08080a]/95 backdrop-blur-md md:hidden flex flex-col p-6 border-t border-white/10">
          <nav className="flex flex-col space-y-6 text-sm font-mono tracking-wider uppercase text-gray-400 mt-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-white py-2 border-b border-white/5"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Language Switcher in Mobile Drawer */}
          <div className="flex items-center justify-between border-t border-white/10 pt-6 mt-auto mb-12">
            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Language / Ngôn ngữ</span>
            <div className="flex items-center border border-white/20 rounded-full p-1 bg-white/5">
              <button
                onClick={() => {
                  setLang('en');
                  setIsMenuOpen(false);
                }}
                className={`px-4 py-1.5 text-xs font-mono rounded-full transition-all duration-200 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-gray-400'
                }`}
              >
                En
              </button>
              <button
                onClick={() => {
                  setLang('vi');
                  setIsMenuOpen(false);
                }}
                className={`px-4 py-1.5 text-xs font-mono rounded-full transition-all duration-200 cursor-pointer ${
                  lang === 'vi'
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-gray-400'
                }`}
              >
                Vi
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
