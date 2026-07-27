import React from 'react';
import { Play, ArrowRight, Star } from 'lucide-react';
import { Game, YouTubeVideo, AppPortfolioItem, Language } from '../types';
import { translations } from '../data/translations';

interface HomePageProps {
  games: Game[];
  videos: YouTubeVideo[];
  apps: AppPortfolioItem[];
  lang: Language;
  theme?: 'dark' | 'light';
  onSelectGame: (game: Game) => void;
  onOpenVideoModal: (video: YouTubeVideo) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  games,
  videos,
  apps,
  lang,
  theme = 'dark',
  onSelectGame,
  onOpenVideoModal
}) => {
  const t = translations[lang];
  const isRtl = lang === 'ar';
  const isLight = theme === 'light';

  // Prioritize games marked as Top Games (isTop === true)
  const topMarked = games.filter(g => (g.status === 'LIVE' || !g.status) && g.isTop);
  const otherLive = games.filter(g => (g.status === 'LIVE' || !g.status) && !g.isTop);
  const allLiveSorted = [...topMarked, ...otherLive];
  const liveGames = (allLiveSorted.length > 0 ? allLiveSorted : games).slice(0, 8);

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 md:px-16 py-10 flex flex-col gap-16">
      {/* 1. TOP GAMES SECTION */}
      <section className="flex flex-col gap-6">
        <div className="flex items-end justify-between">
          <div>
            <h1 className={`font-sora text-2xl md:text-4xl font-bold tracking-tight ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>
              {t.topGames}
            </h1>
            {t.topGamesDesc && (
              <p className={`mt-1 max-w-2xl text-sm leading-relaxed ${
                isLight ? 'text-slate-600' : 'text-slate-400'
              }`}>
                {t.topGamesDesc}
              </p>
            )}
          </div>
        </div>

        {/* Game Cards Grid - 8 items total, 4 per row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {liveGames.map((game) => {
            const title = isRtl && game.title.ar ? game.title.ar : game.title.en;

            return (
              <div 
                key={game.id}
                onClick={() => onSelectGame(game)}
                className={`border rounded-lg sm:rounded-xl overflow-hidden relative group glass-card-hover cursor-pointer aspect-[3/4] flex flex-col justify-end p-2.5 sm:p-3.5 shadow-sm transition-all ${
                  isLight 
                    ? 'bg-white border-slate-200 shadow hover:shadow-md' 
                    : 'bg-slate-900 border-slate-800'
                }`}
              >
                {/* Background Image */}
                {game.coverImage ? (
                  <img 
                    src={game.coverImage} 
                    alt={title} 
                    className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 group-hover:scale-105" 
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent z-10" />

                {/* Content Overlay */}
                <div className="relative z-20 flex flex-col gap-1">
                  <div className="flex items-center gap-1 mb-0.5 flex-wrap">
                    <span className="font-mono text-[8px] sm:text-[9px] font-semibold bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/30 uppercase">
                      {game.platform}
                    </span>
                    {game.isNew && (
                      <span className="font-mono text-[8px] sm:text-[9px] font-semibold bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/30 uppercase">
                        {t.newBadge}
                      </span>
                    )}
                    <span className="flex items-center gap-0.5 font-mono text-[9px] sm:text-[10px] text-amber-300 ml-auto font-medium">
                      <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-300 text-amber-300" />
                      {game.rating}
                    </span>
                  </div>

                  <h3 className="font-sora text-[11px] sm:text-xs md:text-sm font-bold text-white truncate leading-snug">
                    {title}
                  </h3>
                  <p className="font-mono text-[9px] sm:text-[10px] text-slate-400 truncate">
                    {game.genre}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. MY YOUTUBE CHANNEL SECTION */}
      <section className={`flex flex-col gap-6 relative overflow-hidden rounded-xl border p-6 md:p-8 shadow-sm transition-colors ${
        isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
      }`}>
        <div className="flex flex-col md:flex-row gap-8 items-center">
          {/* Left Text */}
          <div className="w-full md:w-1/3 flex flex-col gap-4">
            <h2 className={`font-sora text-2xl md:text-3xl font-bold tracking-tight ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>
              {t.youtubeSectionTitle}
            </h2>
            {t.youtubeSectionDesc && (
              <p className={`text-xs md:text-sm leading-relaxed ${
                isLight ? 'text-slate-600' : 'text-slate-400'
              }`}>
                {t.youtubeSectionDesc}
              </p>
            )}

            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-fit flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-sora text-xs px-5 py-2.5 rounded-lg font-bold uppercase tracking-wider transition-colors shadow-sm"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>{t.subscribeNow}</span>
            </a>
          </div>

          {/* Right Video Grid */}
          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {videos.map((vid) => (
              <div 
                key={vid.id}
                onClick={() => onOpenVideoModal(vid)}
                className={`rounded-lg overflow-hidden relative group cursor-pointer aspect-video flex items-center justify-center border transition-all shadow-sm ${
                  isLight 
                    ? 'bg-slate-100 border-slate-300 hover:border-blue-500' 
                    : 'bg-slate-950 border-slate-800 hover:border-blue-500/50'
                }`}
              >
                {vid.thumbnailUrl ? (
                  <img 
                    src={vid.thumbnailUrl} 
                    alt={vid.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-300" 
                  />
                ) : null}
                <div className="w-10 h-10 rounded-full bg-slate-900/90 border border-slate-700 flex items-center justify-center z-10 text-white group-hover:text-blue-400 group-hover:scale-110 transition-all shadow-md">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent z-10 flex flex-col gap-0.5">
                  <p className="font-sora text-xs text-white font-semibold truncate">
                    {vid.title}
                  </p>
                  <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400">
                    <span>{vid.views} views</span>
                    {vid.duration && <span>• {vid.duration}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MY APPS SECTION */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className={`font-sora text-2xl md:text-3xl font-bold ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            {t.myAppsTitle}
          </h2>
          {t.myAppsDesc && (
            <p className={`text-sm max-w-2xl leading-relaxed ${
              isLight ? 'text-slate-600' : 'text-slate-400'
            }`}>
              {t.myAppsDesc}
            </p>
          )}
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {apps.map((app) => {
            const desc = isRtl && app.description.ar ? app.description.ar : app.description.en;

            return (
              <div 
                key={app.id}
                className={`rounded-xl p-6 flex flex-col justify-between border transition-all duration-200 shadow-sm min-h-[200px] ${
                  isLight 
                    ? 'bg-white border-slate-200 hover:border-blue-400 shadow' 
                    : 'bg-slate-900 border-slate-800 hover:border-blue-500/50'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500 font-bold">
                    <span className="material-symbols-outlined text-xl">{app.icon}</span>
                  </div>
                  <span className={`font-mono text-xs font-semibold px-2.5 py-0.5 rounded border ${
                    isLight 
                      ? 'bg-slate-100 text-slate-700 border-slate-300' 
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}>
                    {app.version}
                  </span>
                </div>

                <div>
                  <h3 className={`font-sora text-base font-bold mb-1 ${
                    isLight ? 'text-slate-900' : 'text-white'
                  }`}>
                    {app.name}
                  </h3>
                  <p className={`text-xs leading-relaxed mb-4 line-clamp-2 ${
                    isLight ? 'text-slate-600' : 'text-slate-400'
                  }`}>
                    {desc}
                  </p>
                </div>

                <a 
                  href={app.downloadUrl || '#'}
                  target={app.downloadUrl && app.downloadUrl.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (!app.downloadUrl || app.downloadUrl === '#') {
                      e.preventDefault();
                      alert(isRtl ? `جارٍ التجهيز لتحميل ${app.name}...` : `Preparing download for ${app.name}...`);
                    }
                  }}
                  className="text-blue-500 hover:text-blue-600 font-sora text-xs font-semibold flex items-center gap-1.5 transition-all mt-auto"
                >
                  <span>{t.download}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                </a>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
