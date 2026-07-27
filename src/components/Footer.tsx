import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface FooterProps {
  lang: Language;
  theme?: 'dark' | 'light';
  onNavigate?: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, theme = 'dark', onNavigate }) => {
  const t = translations[lang];
  const isLight = theme === 'light';

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, page: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
    }
  };

  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/share/g/1Dtq22hMCT/',
      hoverColor: 'hover:text-[#1877F2] hover:bg-[#1877F2]/10 border-[#1877F2]/20',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    },
    {
      name: 'YouTube',
      url: 'https://youtube.com/@ps4idea?si=JLvuCY1b0cAsUDpK',
      hoverColor: 'hover:text-[#FF0000] hover:bg-[#FF0000]/10 border-[#FF0000]/20',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      )
    },
    {
      name: 'Telegram',
      url: 'https://t.me/PS4IDEA2',
      hoverColor: 'hover:text-[#229ED9] hover:bg-[#229ED9]/10 border-[#229ED9]/20',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm5.228 8.163c-.102.668-.788 4.721-1.144 6.634-.15.811-.448 1.083-.736 1.109-.627.057-1.102-.416-1.71-.814-.951-.622-1.488-1.01-2.411-1.618-1.066-.702-.375-1.088.233-1.72.159-.165 2.928-2.684 2.981-2.911.006-.028.012-.132-.05-.188-.063-.056-.156-.037-.224-.022-.096.022-1.63 1.037-4.6 3.044-.435.299-.829.445-1.182.437-.389-.008-1.137-.22-1.693-.401-.683-.223-1.226-.341-1.178-.718.025-.196.299-.398.822-.605 3.226-1.405 5.378-2.332 6.458-2.78 3.072-1.277 3.71-1.5 4.123-1.508.091-.002.296.022.428.129.112.09.143.213.158.298.016.084.037.283.021.439z" />
        </svg>
      )
    },
    {
      name: 'X (Twitter)',
      url: 'https://twitter.com/ps4idea89?t=aT-ilDHJo3HGJy71MSW3Rg&s=09',
      hoverColor: 'hover:text-blue-400 hover:bg-slate-800 border-slate-700',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    }
  ];

  return (
    <footer className={`border-t mt-20 transition-colors ${
      isLight ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-slate-900 border-slate-800 text-slate-400'
    }`}>
      <div className="w-full px-6 md:px-16 py-10 flex flex-col gap-8 max-w-[1440px] mx-auto">
        {/* Top Row: Brand + Social Links + Nav Links */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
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

          {/* Social Media Links */}
          <div className="flex flex-col items-center gap-2">
            <span className={`text-xs font-semibold ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              {lang === 'ar' ? 'تابعنا على وسائل التواصل الاجتماعي' : 'Follow Us On Social Media'}
            </span>
            <div className="flex items-center gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.name}
                  aria-label={item.name}
                  className={`p-2.5 rounded-full border transition-all duration-200 ${
                    isLight 
                      ? 'bg-white border-slate-200 text-slate-600 shadow-sm' 
                      : 'bg-slate-950 border-slate-800 text-slate-300'
                  } ${item.hoverColor}`}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-xs font-medium tracking-wide">
            <a href="?page=privacy" onClick={(e) => handleNav(e, 'privacy')} className={`transition-colors ${isLight ? 'text-slate-600 hover:text-blue-600' : 'text-slate-400 hover:text-blue-400'}`}>
              {t.privacyPolicy}
            </a>
            <a href="?page=about" onClick={(e) => handleNav(e, 'about')} className={`transition-colors ${isLight ? 'text-slate-600 hover:text-blue-600' : 'text-slate-400 hover:text-blue-400'}`}>
              {t.aboutUs}
            </a>
            <a href="?page=contact" onClick={(e) => handleNav(e, 'contact')} className={`transition-colors ${isLight ? 'text-slate-600 hover:text-blue-600' : 'text-slate-400 hover:text-blue-400'}`}>
              {t.contact}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

