import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const { lang, setLang, t } = useLanguage();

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

      {/* Navigation with sliding underline hover effects */}
      <nav className="hidden md:flex items-center space-x-8 text-xs font-mono tracking-wider uppercase text-gray-400">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="relative hover:text-white py-1 transition-colors duration-300 group"
          >
            {item.label}
            {/* Smooth animated underline */}
            <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left shadow-[0_0_8px_#c084fc]" />
          </a>
        ))}
      </nav>

      {/* Language Switcher */}
      <div className="flex items-center border border-white/20 rounded-full p-1 bg-white/5 backdrop-blur-md">
        <button
          onClick={() => setLang('en')}
          className={`px-3 py-1 text-xs font-mono rounded-full transition-all duration-200 ${
            lang === 'en'
              ? 'bg-white text-black font-semibold shadow-sm'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          En
        </button>
        <button
          onClick={() => setLang('vi')}
          className={`px-3 py-1 text-xs font-mono rounded-full transition-all duration-200 ${
            lang === 'vi'
              ? 'bg-white text-black font-semibold shadow-sm'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Vi
        </button>
      </div>
    </header>
  );
}
