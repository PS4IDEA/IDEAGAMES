import React from 'react';
import { Star, ArrowLeft, Play, Download, Info, Gamepad2, CheckCircle2 } from 'lucide-react';
import { Game, Language } from '../types';
import { translations } from '../data/translations';

interface GameDetailPageProps {
  game: Game;
  allGames: Game[];
  lang: Language;
  theme?: 'dark' | 'light';
  onBack: () => void;
  onSelectGame: (game: Game) => void;
}

export const GameDetailPage: React.FC<GameDetailPageProps> = ({
  game,
  allGames,
  lang,
  theme = 'dark',
  onBack,
  onSelectGame
}) => {
  const t = translations[lang];
  const isRtl = lang === 'ar';
  const isLight = theme === 'light';

  const title = isRtl && game.title.ar ? game.title.ar : game.title.en;
  const subtitle = isRtl ? game.title.en : game.title.ar;

  const similarGames = allGames
    .filter(g => g.id !== game.id && g.status === 'LIVE')
    .slice(0, 4);

  // Helper to convert YouTube watch URLs to embed URLs
  const getEmbedUrl = (url?: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}`;
    }
    if (url.includes('embed')) return url;
    return null;
  };

  const trailerEmbed = getEmbedUrl(game.trailerUrl);
  const gameplayEmbed = getEmbedUrl(game.gameplayUrl);

  return (
    <div className="w-full pb-20">
      {/* Back Button */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-16 pt-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-blue-400 font-sora text-xs transition-colors cursor-pointer"
        >
          <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          <span>{isRtl ? 'العودة إلى الكتالوج' : 'Back to Catalog'}</span>
        </button>
      </div>

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] w-full flex items-end justify-start px-4 md:px-16 pb-8 mt-4">
        <div className="absolute inset-0 z-0 overflow-hidden">
          {game.coverImage ? (
            <img
              src={game.coverImage}
              alt={title}
              className="w-full h-full object-cover blur-sm opacity-40 scale-105"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/40" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full flex flex-col md:flex-row items-start md:items-end gap-6">
          {game.coverImage ? (
            <img
              src={game.coverImage}
              alt={title}
              className="w-28 md:w-36 aspect-[3/4] object-cover rounded-xl border-2 border-slate-700 shadow-2xl shrink-0"
            />
          ) : (
            <div className="w-28 md:w-36 aspect-[3/4] bg-slate-800 rounded-xl border-2 border-slate-700 shadow-2xl shrink-0" />
          )}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 bg-blue-500/20 rounded-md border border-blue-500/30 font-mono text-xs font-semibold text-blue-400 uppercase">
                {game.platform}
              </span>
              <span className="flex items-center gap-1 font-mono text-xs text-amber-300 font-medium bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                <Star className="w-3.5 h-3.5 fill-amber-300" /> {game.rating} / 5
              </span>
            </div>

            <h1 className="font-sora text-2xl md:text-4xl font-extrabold text-white drop-shadow-md">
              {title}
            </h1>
            {subtitle && (
              <p className="text-slate-400 text-sm font-sora">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-[1440px] mx-auto w-full px-4 md:px-16 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Details & Video Player */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {/* About Game */}
          <section className="flex flex-col gap-3">
            <h2 className="font-sora text-lg font-bold text-white flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-400" />
              <span>{t.aboutTheGame}</span>
            </h2>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col gap-4 leading-relaxed text-slate-300 text-sm shadow-sm">
              {game.description.en && (
                <p dir="ltr" className="text-left">
                  {game.description.en}
                </p>
              )}
              {game.description.ar && (
                <p dir="rtl" className="text-right border-t border-slate-800 pt-4 font-tajawal text-slate-300">
                  {game.description.ar}
                </p>
              )}
            </div>
          </section>

          {/* Official Embedded Video Trailer */}
          {(trailerEmbed || gameplayEmbed) && (
            <section className="flex flex-col gap-3">
              <h2 className="font-sora text-lg font-bold text-white flex items-center gap-2">
                <Play className="w-5 h-5 text-rose-500 fill-rose-500" />
                <span>{t.officialTrailer || 'العرض الترويجي الرسمي'}</span>
              </h2>
              
              <div className="flex flex-col gap-6">
                {trailerEmbed && (
                  <div className="w-full aspect-video rounded-xl overflow-hidden border border-slate-800 shadow-md bg-slate-950 relative">
                    <iframe
                      src={trailerEmbed}
                      title={`${title} Trailer`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                )}

                {gameplayEmbed && gameplayEmbed !== trailerEmbed && (
                  <div className="flex flex-col gap-2">
                    <h3 className="font-sora text-xs font-semibold text-slate-400">
                      {isRtl ? 'فيديو أسلوب اللعب' : 'Gameplay Video'}
                    </h3>
                    <div className="w-full aspect-video rounded-xl overflow-hidden border border-slate-800 shadow-md bg-slate-950">
                      <iframe
                        src={gameplayEmbed}
                        title={`${title} Gameplay`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Gameplay Screenshots */}
          {game.screenshots && game.screenshots.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="font-sora text-lg font-bold text-white">
                {t.gameplay}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {game.screenshots.map((img, idx) => (
                  <div
                    key={idx}
                    className="w-full aspect-video rounded-xl overflow-hidden border border-slate-800 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer shadow-sm bg-slate-950"
                  >
                    {img ? (
                      <img
                        src={img}
                        alt={`Screenshot ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Game Info & Download Links */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col gap-6 shadow-sm">
            
            {/* 1. Game Information Box (مربع معلومات اللعبة) */}
            <div className="flex flex-col gap-3.5 bg-slate-950 border border-slate-800/80 rounded-xl p-4">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
                <Gamepad2 className="w-4 h-4 text-blue-400" />
                <h3 className="font-sora text-xs font-bold text-white uppercase tracking-wider">
                  {t.gameInfo || 'معلومات اللعبة'}
                </h3>
              </div>

              <div className="flex flex-col gap-2.5 font-mono text-xs text-slate-300">
                {/* Platform */}
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-sora text-[11px]">
                    {t.platformLabel || 'المنصة'}
                  </span>
                  <span className="bg-blue-500/20 text-blue-400 font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-blue-500/30 uppercase">
                    {game.platform}
                  </span>
                </div>

                {/* Genre */}
                {game.genre && (
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-sora text-[11px]">
                      {isRtl ? 'النوع / التصنيف' : 'Genre'}
                    </span>
                    <span className="text-slate-200 font-sora text-[11px] font-semibold">
                      {game.genre}
                    </span>
                  </div>
                )}

                {/* Developer */}
                {game.developer && (
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-sora text-[11px]">
                      {isRtl ? 'المطور' : 'Developer'}
                    </span>
                    <span className="text-slate-200 font-sora text-[11px] font-semibold">
                      {game.developer}
                    </span>
                  </div>
                )}

                {/* Release Date */}
                {game.releaseDate && (
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-sora text-[11px]">
                      {isRtl ? 'تاريخ الإصدار' : 'Release Date'}
                    </span>
                    <span className="text-slate-200 font-mono text-[11px]">
                      {game.releaseDate}
                    </span>
                  </div>
                )}

                {/* Size */}
                {game.size && (
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-sora text-[11px]">
                      {isRtl ? 'الحجم' : 'Size'}
                    </span>
                    <span className="text-emerald-400 font-mono text-[11px] font-bold">
                      {game.size}
                    </span>
                  </div>
                )}

                {/* Rating */}
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-sora text-[11px]">
                    {t.ratingLabel || 'التقييم'}
                  </span>
                  <span className="flex items-center gap-1 text-amber-300 font-bold font-mono">
                    <Star className="w-3 h-3 fill-amber-300" />
                    {game.rating} / 5
                  </span>
                </div>

                {/* Status */}
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-sora text-[11px]">
                    {t.statusLabel || 'الحالة'}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400 font-bold text-[11px]">
                    <CheckCircle2 className="w-3 h-3" />
                    {isRtl ? 'جاهزة للتحميل' : 'Ready to Download'}
                  </span>
                </div>

                {/* Detailed Game Information section */}
                {((game.gameInfo && (game.gameInfo.ar || game.gameInfo.en)) || (game.description && (game.description.ar || game.description.en))) && (
                  <div className="border-t border-slate-800/80 pt-2.5 mt-1 text-slate-300 font-sora text-xs leading-relaxed flex flex-col gap-1.5 whitespace-pre-line">
                    <span className="text-[10px] font-mono text-blue-400 uppercase font-semibold">
                      {t.gameInfoSection || 'تفاصيل ومعلومات اللعبة'}
                    </span>
                    <p className={isRtl ? 'font-tajawal text-right' : 'text-left'}>
                      {isRtl
                        ? (game.gameInfo?.ar || game.gameInfo?.en || game.description?.ar || game.description?.en)
                        : (game.gameInfo?.en || game.gameInfo?.ar || game.description?.en || game.description?.ar)}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* 2. Download Links Section (روابط التحميل) */}
            {((game.downloadLinks && game.downloadLinks.length > 0) || game.downloadUrl) && (
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Download className="w-4 h-4 text-emerald-400" />
                  {t.downloadLinksSection || 'روابط التحميل'}
                </span>

                <div className="flex flex-col gap-2.5">
                  {game.downloadLinks && game.downloadLinks.length > 0 ? (
                    game.downloadLinks.map((link, idx) => (
                      <div key={idx} className="flex flex-col gap-1 w-full">
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-sora text-xs font-bold text-white flex justify-between items-center transition-all shadow-md group border border-emerald-500/30"
                        >
                          <span className="truncate">{link.label || `رابط تحميل ${idx + 1}`}</span>
                          <Download className="w-4 h-4 shrink-0 group-hover:translate-y-0.5 transition-transform" />
                        </a>
                        {link.notes && (
                          <div className={`text-[11px] px-3 py-1.5 rounded-lg border flex items-center gap-1.5 leading-relaxed ${
                            isLight 
                              ? 'bg-amber-50 border-amber-200 text-amber-900' 
                              : 'bg-amber-950/40 border-amber-800/50 text-amber-300'
                          }`}>
                            <span className="font-semibold shrink-0">📌 {isRtl ? 'ملاحظة:' : 'Note:'}</span>
                            <span>{link.notes}</span>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <a
                      href={game.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-sora text-xs font-bold text-white flex justify-between items-center transition-all shadow-md group border border-emerald-500/30"
                    >
                      <span>{t.downloadNow || 'تحميل الآن'}</span>
                      <Download className="w-4 h-4 shrink-0 group-hover:translate-y-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* External watch trailer link fallback if video embed is not available */}
            {!trailerEmbed && game.trailerUrl && (
              <a
                href={game.trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full py-3 rounded-xl font-sora text-xs font-bold text-white flex justify-center items-center gap-2 shadow-sm"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{t.watchTrailer}</span>
              </a>
            )}

          </div>
        </div>
      </div>

      {/* Similar Titles */}
      {similarGames.length > 0 && (
        <section className="max-w-[1440px] mx-auto w-full px-4 md:px-16 py-8 flex flex-col gap-6">
          <h2 className="font-sora text-2xl font-bold text-[#d2bbff]">
            {t.similarTitles}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
            {similarGames.map((sim) => {
              const simTitle = isRtl && sim.title.ar ? sim.title.ar : sim.title.en;

              return (
                <div
                  key={sim.id}
                  onClick={() => onSelectGame(sim)}
                  className="bg-slate-900 rounded-xl overflow-hidden group cursor-pointer glass-card-hover border border-slate-800 shadow-sm"
                >
                  <div className="w-full aspect-[3/4] overflow-hidden relative bg-slate-950">
                    {sim.coverImage ? (
                      <img
                        src={sim.coverImage}
                        alt={simTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  </div>
                  <div className="p-3 bg-slate-900 flex justify-between items-center border-t border-slate-800">
                    <span className="font-sora text-xs font-bold text-white truncate">
                      {simTitle}
                    </span>
                    <span className="font-mono text-[10px] text-blue-400">
                      {sim.platform}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
