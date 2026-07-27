import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface FooterProps {
  lang: Language;
  theme?: 'dark' | 'light';
}

export const Footer: React.FC<FooterProps> = ({ lang, theme = 'dark' }) => {
  const t = translations[lang];
  const isLight = theme === 'light';

  return (
    <footer className={`border-t mt-20 transition-colors ${
      isLight ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-slate-900 border-slate-800 text-slate-400'
    }`}>
      <div className="w-full px-6 md:px-16 py-10 flex flex-col md:flex-row justify-between items-center gap-6 max-w-[1440px] mx-auto">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">
              I
            </div>
            <span className={`font-sora text-lg font-bold tracking-tight ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>
              {t.brand}
            </span>
          </div>
          <span className={`text-xs mt-1 ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>
            {t.rightsReserved}
          </span>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap justify-center gap-6 text-xs font-medium tracking-wide">
          <a href="#" className={`transition-colors ${isLight ? 'text-slate-600 hover:text-blue-600' : 'text-slate-400 hover:text-blue-400'}`}>
            {t.privacyPolicy}
          </a>
          <a href="#" className={`transition-colors ${isLight ? 'text-slate-600 hover:text-blue-600' : 'text-slate-400 hover:text-blue-400'}`}>
            {t.terms}
          </a>
          <a href="#" className={`transition-colors ${isLight ? 'text-slate-600 hover:text-blue-600' : 'text-slate-400 hover:text-blue-400'}`}>
            {t.support}
          </a>
          <a href="#" className={`transition-colors ${isLight ? 'text-slate-600 hover:text-blue-600' : 'text-slate-400 hover:text-blue-400'}`}>
            {t.contact}
          </a>
        </nav>
      </div>

    </footer>
  );
};
