import React from 'react';
import { 
  Search, 
  Menu, 
  X, 
  LayoutDashboard, 
  Store,
  Globe,
  User as UserIcon,
  LogIn,
  Sun,
  Moon
} from 'lucide-react';
import { Language, ActivePage, Platform } from '../types';
import { translations } from '../data/translations';
import { User } from '../lib/firebase';

import logoImg from '../assets/images/ideagames_logo_1785099036776.jpg';

interface HeaderProps {
  lang: Language;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
  onToggleLanguage: () => void;
  activePage: ActivePage;
  onNavigate: (page: ActivePage, platformFilter?: Platform | 'ALL') => void;
  onOpenSearch: () => void;
  isAdminMode: boolean;
  onToggleAdminMode: () => void;
  selectedPlatform: Platform | 'ALL';
  user: User | null;
  onOpenAuth: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  theme = 'dark',
  onToggleTheme,
  onToggleLanguage,
  activePage,
  onNavigate,
  onOpenSearch,
  isAdminMode,
  onToggleAdminMode,
  selectedPlatform,
  user,
  onOpenAuth
}) => {
  const t = translations[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const isLight = theme === 'light';

  return (
    <header className={`backdrop-blur-md border-b shadow-sm sticky top-0 z-50 transition-colors duration-200 ${
      isLight 
        ? 'bg-white/90 border-slate-200 text-slate-900' 
        : 'bg-slate-900/90 border-slate-800 text-slate-100'
    }`}>
      <div className="flex justify-between items-center w-full px-4 md:px-8 py-3.5 max-w-[1440px] mx-auto">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <div 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 cursor-pointer hover:opacity-90 active:scale-95 transition-all group"
          >
            <div className={`w-9 h-9 rounded-xl p-0.5 border shadow-lg overflow-hidden flex items-center justify-center transition-colors ${
              isLight ? 'bg-slate-100 border-amber-500/60 group-hover:border-amber-500' : 'bg-slate-950 border-amber-500/40 group-hover:border-amber-400'
            }`}>
              {logoImg ? (
                <img 
                  src={logoImg} 
                  alt="IDEAGAMES Logo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : null}
            </div>
            <span className={`font-sora text-xl font-extrabold tracking-tight transition-colors ${
              isLight ? 'text-slate-900 group-hover:text-amber-600' : 'text-white group-hover:text-amber-200'
            }`}>{t.brand}</span>
            {isAdminMode && (
              <span className="text-[10px] font-mono bg-blue-500/10 text-blue-500 border border-blue-500/20 px-2 py-0.5 rounded font-semibold uppercase">
                ADMIN
              </span>
            )}
          </div>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex gap-6 items-center">
            <button
              onClick={() => onNavigate('catalog', 'PS5')}
              className={`font-sora text-xs font-semibold transition-all duration-200 pb-1 border-b-2 ${
                activePage === 'catalog' && selectedPlatform === 'PS5'
                  ? 'text-blue-500 border-blue-500'
                  : isLight
                    ? 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-700'
              }`}
            >
              {t.ps5}
            </button>
            <button
              onClick={() => onNavigate('catalog', 'PS4')}
              className={`font-sora text-xs font-semibold transition-all duration-200 pb-1 border-b-2 ${
                activePage === 'catalog' && selectedPlatform === 'PS4'
                  ? 'text-blue-500 border-blue-500'
                  : isLight
                    ? 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-700'
              }`}
            >
              {t.ps4}
            </button>
            <button
              onClick={() => onNavigate('catalog', 'PES')}
              className={`font-sora text-xs font-semibold transition-all duration-200 pb-1 border-b-2 ${
                activePage === 'catalog' && selectedPlatform === 'PES'
                  ? 'text-blue-500 border-blue-500'
                  : isLight
                    ? 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-700'
              }`}
            >
              {t.pes}
            </button>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Button */}
          <button 
            onClick={onOpenSearch}
            className={`p-2 rounded-lg transition-all active:scale-95 ${
              isLight ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100' : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
            title={t.searchPlaceholder}
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Theme Switcher Toggle (Light / Dark) */}
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className={`p-2 rounded-lg border font-mono text-xs font-medium transition-all active:scale-95 flex items-center gap-1.5 ${
                isLight
                  ? 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100 shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800 border-slate-700'
              }`}
              title={isLight ? 'الوضع الداكن / Dark Mode' : 'الوضع المضيء / Light Mode'}
            >
              {isLight ? (
                <Sun className="w-4 h-4 text-amber-600 fill-amber-500" />
              ) : (
                <Moon className="w-4 h-4 text-amber-300 fill-amber-300/20" />
              )}
            </button>
          )}

          {/* Language Switcher */}
          <button 
            onClick={onToggleLanguage}
            className={`px-2.5 py-1.5 rounded-lg border font-mono text-xs font-medium transition-all active:scale-95 flex items-center gap-1.5 ${
              isLight 
                ? 'text-slate-700 hover:bg-slate-100 border-slate-300' 
                : 'text-slate-300 hover:text-white hover:bg-slate-800 border-slate-700'
            }`}
            title="Switch Language / تغيير اللغة"
          >
            <Globe className="w-3.5 h-3.5 text-blue-500" />
            <span>{t.language}</span>
          </button>

          {/* Firebase Auth Account Button */}
          <button
            onClick={onOpenAuth}
            className={`px-3 py-1.5 rounded-lg font-sora text-xs font-medium transition-all flex items-center gap-2 border active:scale-95 ${
              user 
                ? isLight
                  ? 'bg-blue-50 text-blue-700 border-blue-300 hover:bg-blue-100'
                  : 'bg-blue-950/60 text-blue-400 border-blue-500/40 hover:bg-blue-900/50'
                : isLight
                  ? 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
            }`}
            title={user ? user.email || 'Firebase Account' : 'Login / Firebase Auth'}
          >
            {user ? (
              <>
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-4 h-4 rounded-full" />
                ) : (
                  <UserIcon className="w-4 h-4 text-blue-500" />
                )}
                <span className="hidden sm:inline font-mono text-[11px] truncate max-w-[90px]">
                  {user.displayName?.split(' ')[0] || user.email?.split('@')[0]}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              </>
            ) : (
              <>
                <LogIn className="w-3.5 h-3.5 text-blue-500" />
                <span className="hidden sm:inline">{t.login || 'تسجيل الدخول'}</span>
              </>
            )}
          </button>

          {/* Mode Switcher: Store vs CMS Admin (Only for adhamyosf21@gmail.com) */}
          {user?.email?.toLowerCase() === 'adhamyosf21@gmail.com' && (
            <button 
              onClick={onToggleAdminMode}
              className={`px-3.5 py-1.5 rounded-lg font-sora text-xs font-medium transition-all flex items-center gap-2 shadow-sm ${
                isAdminMode 
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : isLight
                    ? 'bg-slate-100 text-slate-800 border border-slate-300 hover:bg-slate-200'
                    : 'bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700'
              }`}
            >
              {isAdminMode ? (
                <>
                  <Store className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.storeFront}</span>
                </>
              ) : (
                <>
                  <LayoutDashboard className="w-4 h-4 text-blue-500" />
                  <span className="hidden sm:inline">{t.adminConsole}</span>
                </>
              )}
            </button>
          )}

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg ${
              isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-t px-4 py-4 space-y-2 ${
          isLight ? 'border-slate-200 bg-white text-slate-900' : 'border-slate-800 bg-slate-900 text-slate-200'
        }`}>
          <button
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className={`w-full text-left font-sora text-xs font-medium py-2 px-3 rounded-lg ${
              isLight ? 'hover:bg-slate-100 text-slate-800' : 'hover:bg-slate-800 text-slate-200'
            }`}
          >
            Home / الرئيسية
          </button>
          <button
            onClick={() => { onNavigate('catalog', 'PS5'); setMobileMenuOpen(false); }}
            className="w-full text-left font-sora text-xs font-medium py-2 px-3 rounded-lg hover:bg-slate-800 text-blue-500"
          >
            {t.ps5}
          </button>
          <button
            onClick={() => { onNavigate('catalog', 'PS4'); setMobileMenuOpen(false); }}
            className={`w-full text-left font-sora text-xs font-medium py-2 px-3 rounded-lg ${
              isLight ? 'hover:bg-slate-100 text-slate-800' : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            {t.ps4}
          </button>
          <button
            onClick={() => { onNavigate('catalog', 'PES'); setMobileMenuOpen(false); }}
            className={`w-full text-left font-sora text-xs font-medium py-2 px-3 rounded-lg ${
              isLight ? 'hover:bg-slate-100 text-slate-800' : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            {t.pes}
          </button>
          {user?.email?.toLowerCase() === 'adhamyosf21@gmail.com' && (
            <button
              onClick={() => { onToggleAdminMode(); setMobileMenuOpen(false); }}
              className="w-full text-left font-sora text-xs font-medium py-2 px-3 rounded-lg bg-blue-600/20 text-blue-500 border border-blue-500/30"
            >
              {t.adminConsole}
            </button>
          )}
        </div>
      )}
    </header>
  );
};
