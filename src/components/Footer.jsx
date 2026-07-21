import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ onOpenContact }) {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contacts" className="pt-16 pb-12 border-t border-white/10 relative overflow-hidden bg-black/40">
      {/* Decorative background curve */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] border border-white/10 rounded-t-full pointer-events-none opacity-20" />

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 box-border relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">
              {t.footer.tag}
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              {t.footer.heading}
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenContact}
              className="px-8 py-3.5 rounded-full bg-white text-black font-mono text-xs font-semibold flex items-center space-x-2.5 hover:bg-gray-200 transition-all shadow-lg hover:scale-105 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-purple-600" />
              <span>{t.footer.sendEmail}</span>
            </button>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-8 gap-4 font-mono text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
          >
            <span>{t.footer.backToTop}</span>
            <span className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center">
              <ArrowUp className="w-3 h-3" />
            </span>
          </button>
        </div>
      </div>

    </footer>
  );
}
