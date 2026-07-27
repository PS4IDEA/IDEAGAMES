import React, { useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { Game, Language } from '../types';
import { translations } from '../data/translations';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  games: Game[];
  lang: Language;
  theme?: 'dark' | 'light';
  onSelectGame: (game: Game) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  games,
  lang,
  theme = 'dark',
  onSelectGame
}) => {
  if (!isOpen) return null;

  const t = translations[lang];
  const isRtl = lang === 'ar';
  const isLight = theme === 'light';
  const [query, setQuery] = useState('');

  const results = query.trim()
    ? games.filter(g => 
        g.title.en.toLowerCase().includes(query.toLowerCase()) ||
        g.title.ar.toLowerCase().includes(query.toLowerCase()) ||
        g.genre.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className={`fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 backdrop-blur-md animate-fade-in ${
      isLight ? 'bg-slate-900/40' : 'bg-slate-950/80'
    }`}>
      <div className={`border rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col ${
        isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
      }`}>
        {/* Input Bar */}
        <div className={`p-4 border-b flex items-center gap-3 ${
          isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'
        }`}>
          <Search className="w-5 h-5 text-blue-500" />
          <input
            type="text"
            autoFocus
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`bg-transparent border-none outline-none text-sm font-inter w-full ${
              isLight ? 'text-slate-900 placeholder:text-slate-400' : 'text-white placeholder:text-slate-500'
            }`}
          />
          <button
            onClick={onClose}
            className={`p-1 rounded-lg ${
              isLight ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-200' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-2">
          {query.trim() && results.length === 0 && (
            <p className={`text-center py-8 text-xs font-sora ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>
              No matching games found for "{query}".
            </p>
          )}

          {!query.trim() && (
            <p className={`text-center py-8 text-xs font-mono ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>
              Type game title (English or Arabic) or genre to search...
            </p>
          )}

          {results.map((game) => {
            const title = isRtl && game.title.ar ? game.title.ar : game.title.en;

            return (
              <div
                key={game.id}
                onClick={() => { onSelectGame(game); onClose(); }}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all shadow-sm ${
                  isLight 
                    ? 'bg-slate-50 border-slate-200 hover:border-blue-400' 
                    : 'bg-slate-950 hover:border-blue-500/50 border-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  {game.coverImage ? (
                    <img src={game.coverImage} alt={title} className="w-10 h-12 object-cover rounded-lg" />
                  ) : (
                    <div className="w-10 h-12 bg-slate-800 rounded-lg" />
                  )}
                  <div>
                    <h4 className={`font-sora text-xs font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{title}</h4>
                    <span className="font-mono text-[10px] text-blue-500">{game.platform} • {game.genre}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <ArrowRight className={`w-4 h-4 text-blue-500 ${isRtl ? 'rotate-180' : ''}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
