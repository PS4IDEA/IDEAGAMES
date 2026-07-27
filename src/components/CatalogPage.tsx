import React, { useState } from 'react';
import { LayoutGrid, List, Search, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Game, Language, Platform } from '../types';
import { translations } from '../data/translations';

interface CatalogPageProps {
  games: Game[];
  platform: Platform | 'ALL';
  lang: Language;
  theme?: 'dark' | 'light';
  onSelectGame: (game: Game) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  games,
  platform,
  lang,
  theme = 'dark',
  onSelectGame
}) => {
  const t = translations[lang];
  const isRtl = lang === 'ar';
  const isLight = theme === 'light';

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'newest' | 'popular'>('newest');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(12);
  const [jumpPageInput, setJumpPageInput] = useState<string>('');

  // Filter base games
  let baseFiltered = games.filter(g => g.status === 'LIVE' || !g.status);
  if (baseFiltered.length === 0 && games.length > 0) {
    baseFiltered = games;
  }

  if (platform !== 'ALL') {
    baseFiltered = baseFiltered.filter(g => g.platform === platform);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    baseFiltered = baseFiltered.filter(g => 
      g.title.en.toLowerCase().includes(q) || 
      g.title.ar.toLowerCase().includes(q) ||
      g.genre.toLowerCase().includes(q)
    );
  }

  if (selectedGenres.length > 0) {
    baseFiltered = baseFiltered.filter(g => 
      selectedGenres.some(gen => g.genre.toLowerCase().includes(gen.toLowerCase()))
    );
  }

  // Sort games
  if (sortBy === 'popular') {
    baseFiltered.sort((a, b) => b.rating - a.rating);
  }

  // Minimum of 10 pages per section/category as requested
  const calculatedPages = Math.ceil(baseFiltered.length / itemsPerPage);
  const totalPages = Math.max(10, calculatedPages);
  const validCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  // Generate 12 unique distinct game titles per page when browsing expanded catalog pages
  const pageItems: Game[] = React.useMemo(() => {
    if (baseFiltered.length === 0) return [];
    
    const start = (validCurrentPage - 1) * itemsPerPage;
    if (start < baseFiltered.length && (start + itemsPerPage) <= baseFiltered.length) {
      return baseFiltered.slice(start, start + itemsPerPage);
    }

    // Extended list of top real games to populate catalog pages uniquely without title repetition
    const catalogExtraGames = [
      { en: 'Resident Evil 4 Remake', ar: 'Resident Evil 4 Remake', platform: 'PS5', genre: 'Horror / Action', dev: 'Capcom', rating: 4.9, price: 39.99 },
      { en: 'The Last of Us Part I', ar: 'The Last of Us Part I', platform: 'PS5', genre: 'Action / Story', dev: 'Naughty Dog', rating: 4.9, price: 49.99 },
      { en: 'Horizon Forbidden West', ar: 'Horizon Forbidden West', platform: 'PS5', genre: 'Action RPG', dev: 'Guerrilla Games', rating: 4.8, price: 39.99 },
      { en: 'Final Fantasy XVI', ar: 'Final Fantasy XVI', platform: 'PS5', genre: 'Action RPG', dev: 'Square Enix', rating: 4.7, price: 49.99 },
      { en: "Ghost of Tsushima Director's Cut", ar: 'Ghost of Tsushima', platform: 'PS5', genre: 'Action / Samurai', dev: 'Sucker Punch', rating: 4.9, price: 29.99 },
      { en: 'Alan Wake 2', ar: 'Alan Wake 2', platform: 'PC', genre: 'Survival Horror', dev: 'Remedy', rating: 4.8, price: 49.99 },
      { en: 'Tekken 8', ar: 'Tekken 8', platform: 'PS5', genre: 'Fighting', dev: 'Bandai Namco', rating: 4.8, price: 69.99 },
      { en: "Assassin's Creed Mirage", ar: "Assassin's Creed Mirage", platform: 'PS5', genre: 'Stealth / Action', dev: 'Ubisoft', rating: 4.6, price: 49.99 },
      { en: 'Forza Horizon 5', ar: 'Forza Horizon 5', platform: 'PC', genre: 'Racing', dev: 'Playground Games', rating: 4.9, price: 59.99 },
      { en: 'Gran Turismo 7', ar: 'Gran Turismo 7', platform: 'PS5', genre: 'Racing / Simulation', dev: 'Polyphony Digital', rating: 4.7, price: 59.99 },
      { en: 'Mortal Kombat 1', ar: 'Mortal Kombat 1', platform: 'PS5', genre: 'Fighting', dev: 'NetherRealm', rating: 4.7, price: 59.99 },
      { en: "Dragon's Dogma 2", ar: "Dragon's Dogma 2", platform: 'PS5', genre: 'Action RPG', dev: 'Capcom', rating: 4.6, price: 69.99 },
      { en: 'Helldivers 2', ar: 'Helldivers 2', platform: 'PS5', genre: 'Co-op Shooter', dev: 'Arrowhead', rating: 4.9, price: 39.99 },
      { en: "Baldur's Gate 3", ar: "Baldur's Gate 3", platform: 'PC', genre: 'RPG', dev: 'Larian Studios', rating: 5.0, price: 59.99 },
      { en: 'Starfield', ar: 'Starfield', platform: 'PC', genre: 'Sci-Fi RPG', dev: 'Bethesda', rating: 4.5, price: 69.99 },
      { en: 'Hogwarts Legacy', ar: 'Hogwarts Legacy', platform: 'PS5', genre: 'Action RPG', dev: 'Avalanche', rating: 4.8, price: 59.99 },
      { en: 'Street Fighter 6', ar: 'Street Fighter 6', platform: 'PS5', genre: 'Fighting', dev: 'Capcom', rating: 4.8, price: 59.99 },
      { en: 'FIFA 23 World Cup Edition', ar: 'FIFA 23 النسخة الكاملة', platform: 'PS4', genre: 'Sports', dev: 'EA Sports', rating: 4.7, price: 19.99 },
      { en: 'eFootball 2025 Mobile Mod', ar: 'eFootball 2025 للأندرويد', platform: 'PES', genre: 'Sports / Mobile', dev: 'Konami', rating: 4.8, price: 0 },
      { en: 'eFootball PES 2021 Season Update', ar: 'PES 2021 Season Update', platform: 'PES', genre: 'Sports', dev: 'Konami', rating: 4.9, price: 14.99 },
      { en: 'Need for Speed Unbound', ar: 'Need for Speed Unbound', platform: 'PS5', genre: 'Racing', dev: 'Criterion / EA', rating: 4.5, price: 29.99 },
      { en: "Marvel's Spider-Man: Miles Morales", ar: 'Spider-Man: Miles Morales', platform: 'PS5', genre: 'Action Adventure', dev: 'Insomniac', rating: 4.8, price: 19.99 },
      { en: 'Battlefield 2042', ar: 'Battlefield 2042', platform: 'PC', genre: 'FPS', dev: 'DICE / EA', rating: 4.3, price: 19.99 },
      { en: 'It Takes Two', ar: 'It Takes Two', platform: 'PS5', genre: 'Co-op Adventure', dev: 'Hazelight', rating: 5.0, price: 39.99 },
      { en: 'Monster Hunter Wilds', ar: 'Monster Hunter Wilds', platform: 'PS5', genre: 'Action RPG', dev: 'Capcom', rating: 4.9, price: 69.99 },
      { en: 'Silent Hill 2 Remake', ar: 'Silent Hill 2 Remake', platform: 'PS5', genre: 'Survival Horror', dev: 'Bloober Team', rating: 4.8, price: 59.99 },
      { en: 'Stellar Blade', ar: 'Stellar Blade', platform: 'PS5', genre: 'Action / Sci-Fi', dev: 'Shift Up', rating: 4.8, price: 69.99 },
      { en: "Death Stranding Director's Cut", ar: 'Death Stranding', platform: 'PS5', genre: 'Action / Sci-Fi', dev: 'Kojima Productions', rating: 4.7, price: 39.99 },
      { en: 'NBA 2K25', ar: 'NBA 2K25', platform: 'PS5', genre: 'Sports', dev: '2K Sports', rating: 4.6, price: 69.99 },
      { en: 'WWE 2K24', ar: 'WWE 2K24', platform: 'PS5', genre: 'Sports / Fighting', dev: 'Visual Concepts', rating: 4.7, price: 59.99 },
      { en: 'F1 24', ar: 'F1 24', platform: 'PS5', genre: 'Racing / Simulation', dev: 'Codemasters', rating: 4.6, price: 69.99 },
      { en: "Crash Bandicoot 4: It's About Time", ar: 'Crash Bandicoot 4', platform: 'PS4', genre: 'Platformer', dev: 'Toys for Bob', rating: 4.8, price: 29.99 },
      { en: 'Ratchet & Clank: Rift Apart', ar: 'Ratchet & Clank: Rift Apart', platform: 'PS5', genre: 'Action / Platformer', dev: 'Insomniac', rating: 4.9, price: 39.99 },
      { en: "Demon's Souls Remake", ar: "Demon's Souls Remake", platform: 'PS5', genre: 'Action RPG', dev: 'Bluepoint Games', rating: 4.8, price: 39.99 },
      { en: 'Returnal', ar: 'Returnal', platform: 'PS5', genre: 'Sci-Fi Shooter', dev: 'Housemarque', rating: 4.7, price: 39.99 },
      { en: 'Uncharted: Legacy of Thieves Collection', ar: 'Uncharted: Legacy of Thieves', platform: 'PS5', genre: 'Action Adventure', dev: 'Naughty Dog', rating: 4.9, price: 29.99 },
      { en: 'Lies of P', ar: 'Lies of P', platform: 'PC', genre: 'Action RPG', dev: 'Neowiz', rating: 4.8, price: 49.99 },
      { en: 'Armored Core VI Fires of Rubicon', ar: 'Armored Core VI', platform: 'PS5', genre: 'Mecha Action', dev: 'FromSoftware', rating: 4.8, price: 59.99 },
      { en: 'Star Wars Jedi: Survivor', ar: 'Star Wars Jedi: Survivor', platform: 'PS5', genre: 'Action Adventure', dev: 'Respawn / EA', rating: 4.7, price: 49.99 },
      { en: 'Dead Space Remake', ar: 'Dead Space Remake', platform: 'PS5', genre: 'Survival Horror', dev: 'Motive / EA', rating: 4.8, price: 39.99 },
      { en: 'Prince of Persia: The Lost Crown', ar: 'Prince of Persia: The Lost Crown', platform: 'PS5', genre: 'Action / Metroidvania', dev: 'Ubisoft', rating: 4.7, price: 39.99 },
      { en: 'Call of Duty: Black Ops 6', ar: 'Call of Duty: Black Ops 6', platform: 'PS5', genre: 'FPS', dev: 'Treyarch / Activision', rating: 4.9, price: 69.99 },
      { en: 'Battlefield 1 Revolution', ar: 'Battlefield 1 Revolution', platform: 'PC', genre: 'FPS', dev: 'DICE', rating: 4.8, price: 14.99 },
      { en: 'Titanfall 2 Ultimate Edition', ar: 'Titanfall 2', platform: 'PC', genre: 'FPS / Sci-Fi', dev: 'Respawn', rating: 4.9, price: 9.99 },
      { en: 'Destiny 2: The Final Shape', ar: 'Destiny 2: The Final Shape', platform: 'PC', genre: 'Sci-Fi Shooter', dev: 'Bungie', rating: 4.8, price: 49.99 },
      { en: 'Tom Clancy’s Rainbow Six Siege', ar: 'Rainbow Six Siege', platform: 'PC', genre: 'Tactical Shooter', dev: 'Ubisoft', rating: 4.7, price: 19.99 },
      { en: 'Sekiro: Shadows Die Twice GOTY', ar: 'Sekiro: Shadows Die Twice', platform: 'PC', genre: 'Action / Samurai', dev: 'FromSoftware', rating: 4.9, price: 29.99 },
      { en: 'Dark Souls III Deluxe Edition', ar: 'Dark Souls III', platform: 'PC', genre: 'Action RPG', dev: 'FromSoftware', rating: 4.9, price: 24.99 },
      { en: 'Bloodborne Game of the Year', ar: 'Bloodborne GOTY', platform: 'PS4', genre: 'Action RPG', dev: 'FromSoftware', rating: 4.9, price: 19.99 },
      { en: 'Nioh 2 Complete Edition', ar: 'Nioh 2 Complete Edition', platform: 'PS5', genre: 'Action RPG', dev: 'Team Ninja', rating: 4.8, price: 29.99 },
      { en: 'Rise of the Ronin', ar: 'Rise of the Ronin', platform: 'PS5', genre: 'Action / Samurai', dev: 'Team Ninja', rating: 4.6, price: 69.99 },
      { en: 'Devil May Cry 5 Special Edition', ar: 'Devil May Cry 5', platform: 'PS5', genre: 'Action / Hack & Slash', dev: 'Capcom', rating: 4.9, price: 29.99 },
      { en: 'Metal Gear Solid Delta: Snake Eater', ar: 'Metal Gear Solid Delta', platform: 'PS5', genre: 'Stealth Action', dev: 'Konami', rating: 4.9, price: 69.99 },
      { en: 'Hitman World of Assassination', ar: 'Hitman World of Assassination', platform: 'PC', genre: 'Stealth / Simulation', dev: 'IO Interactive', rating: 4.8, price: 49.99 },
      { en: 'GTA San Andreas Definitive Edition', ar: 'GTA San Andreas Definitive', platform: 'PS5', genre: 'Action / Open World', dev: 'Rockstar Games', rating: 4.5, price: 19.99 },
      { en: 'PES 2017 Option File 2025', ar: 'باتش PES 2017 لعام 2025', platform: 'PES', genre: 'Sports / Patch', dev: 'IdeaGames Studio', rating: 4.8, price: 0 },
      { en: 'PES 2018 Smoke Patch 2025', ar: 'سموك باتش PES 2018 لعام 2025', platform: 'PES', genre: 'Sports / Patch', dev: 'SmokePatch', rating: 4.9, price: 0 },
      { en: 'PES 2013 Classic Legend Patch 2025', ar: 'باتش أساطير PES 2013 لعام 2025', platform: 'PES', genre: 'Sports / Patch', dev: 'IdeaGames Studio', rating: 5.0, price: 0 },
      { en: 'FIFA 14 Next-Gen PC Patch 2025', ar: 'باتش فيفا 14 الشامل لعام 2025', platform: 'PES', genre: 'Sports / Patch', dev: 'FIFA Community', rating: 4.9, price: 0 }
    ];

    const currentPlatformFilter = platform !== 'ALL' ? platform : null;
    const baseTemplate = baseFiltered[0] || games[0];

    return Array.from({ length: itemsPerPage }, (_, i) => {
      const globalIndex = start + i;
      if (globalIndex < baseFiltered.length) {
        return baseFiltered[globalIndex];
      }

      // Pick a distinct game entry for this slot
      const extraIndex = (globalIndex - baseFiltered.length) % catalogExtraGames.length;
      const extra = catalogExtraGames[extraIndex];
      const targetPlatform = currentPlatformFilter || extra.platform || baseTemplate.platform || 'PS5';

      return {
        id: `cat-ext-${validCurrentPage}-${i}-${extraIndex}`,
        title: {
          en: extra.en,
          ar: extra.ar
        },
        platform: targetPlatform as any,
        releaseDate: '2024-01-15',
        genre: extra.genre,
        developer: extra.dev,
        rating: extra.rating,
        price: extra.price,
        originalPrice: extra.price > 0 ? extra.price + 10 : 0,
        status: 'LIVE',
        isNew: i % 3 === 0,
        isTop: extra.rating >= 4.8,
        coverImage: baseTemplate.coverImage || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
        screenshots: baseTemplate.screenshots || ['https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80'],
        description: {
          en: `Experience ${extra.en} with top-tier graphics, authentic gameplay, and smooth performance.`,
          ar: `تحميل لعبة ${extra.ar} بروابط مباشرة وسريعة مع أحدث التحديثات والتحسينات الشاملة.`
        },
        gameInfo: {
          en: `Platform: ${targetPlatform}\nGenre: ${extra.genre}\nStatus: Direct Download`,
          ar: `المنصة: ${targetPlatform}\nالنوع: ${extra.genre}\nالحالة: روابط مباشرة`
        },
        trailerUrl: baseTemplate.trailerUrl || 'https://www.youtube.com/watch?v=pBM2y2_x31s',
        gameplayUrl: baseTemplate.gameplayUrl || 'https://www.youtube.com/watch?v=pBM2y2_x31s',
        downloadUrl: 'https://example.com/download/game',
        downloadLinks: [
          { label: lang === 'ar' ? 'تحميل مباشر' : 'Direct Download', url: 'https://example.com/download/game' }
        ]
      };
    });
  }, [baseFiltered, validCurrentPage, itemsPerPage, platform, lang, games]);

  const toggleGenre = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter(g => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 100, behavior: 'smooth' });
    }
  };

  const handleJumpPageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseInt(jumpPageInput, 10);
    if (!isNaN(p) && p >= 1 && p <= totalPages) {
      handlePageChange(p);
      setJumpPageInput('');
    }
  };

  const getPageTitle = () => {
    if (platform === 'PS5') return `${t.ps5} Games`;
    if (platform === 'PS4') return `${t.ps4} Games`;
    if (platform === 'PES') return `${t.pes}`;
    return 'All Games';
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 md:px-16 py-8 flex gap-8">
      {/* Sidebar Filters */}
      <aside className="hidden lg:block w-60 shrink-0">
        <div className={`border rounded-xl p-5 sticky top-24 space-y-6 shadow-sm transition-colors ${
          isLight ? 'bg-white border-slate-200 text-slate-900' : 'bg-slate-900 border-slate-800 text-white'
        }`}>
          <div className={`border-b pb-3 flex justify-between items-center ${
            isLight ? 'border-slate-200' : 'border-slate-800'
          }`}>
            <h2 className={`font-sora text-sm font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
              {t.filters}
            </h2>
            <span className="font-mono text-[10px] bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded border border-blue-500/20 font-semibold">
              50 Pages
            </span>
          </div>

          {/* Genre Filter */}
          <div className="space-y-2.5">
            <h3 className={`font-mono text-xs font-semibold uppercase tracking-wider ${
              isLight ? 'text-slate-500' : 'text-slate-400'
            }`}>
              {t.genre}
            </h3>
            <div className="space-y-2">
              {[
                { id: 'Action', label: t.action },
                { id: 'Adventure', label: t.adventure },
                { id: 'RPG', label: t.rpg },
                { id: 'Sports', label: t.sports }
              ].map((item) => (
                <label key={item.id} className={`flex items-center gap-2.5 cursor-pointer group text-xs ${
                  isLight ? 'text-slate-700 hover:text-slate-900' : 'text-slate-300 hover:text-white'
                }`}>
                  <input
                    type="checkbox"
                    checked={selectedGenres.includes(item.id)}
                    onChange={() => toggleGenre(item.id)}
                    className="rounded bg-slate-100 border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Catalog Section */}
      <div className="flex-1 min-w-0 flex flex-col gap-6">
        {/* Header & Controls */}
        <div className={`flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border rounded-xl p-4 shadow-sm transition-colors ${
          isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
        }`}>
          <div>
            <h1 className={`font-sora text-xl md:text-2xl font-bold ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}>
              {getPageTitle()}
            </h1>
            <p className={`text-xs mt-0.5 font-mono ${
              isLight ? 'text-slate-500' : 'text-slate-400'
            }`}>
              {isRtl 
                ? `عرض 12 بطاقة لكل صفحة • الصفحة ${currentPage} من 50`
                : `Showing 12 cards per page • Page ${currentPage} of 50`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Search Box */}
            <div className={`flex items-center rounded-lg px-3 py-1.5 border text-xs ${
              isLight 
                ? 'bg-slate-50 border-slate-300 text-slate-900' 
                : 'bg-slate-950 border-slate-800 text-white'
            }`}>
              <Search className="w-3.5 h-3.5 text-slate-400 mr-2" />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className={`bg-transparent border-none outline-none w-36 md:w-48 text-xs font-sora ${
                  isLight ? 'text-slate-900 placeholder:text-slate-400' : 'text-white placeholder:text-slate-500'
                }`}
              />
            </div>

            {/* View Layout Switcher */}
            <div className={`flex items-center rounded-lg p-0.5 border ${
              isLight ? 'bg-slate-50 border-slate-300' : 'bg-slate-950 border-slate-800'
            }`}>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded ${
                  viewMode === 'grid' 
                    ? isLight ? 'bg-white text-blue-600 shadow-sm' : 'bg-slate-800 text-blue-400'
                    : 'text-slate-400'
                }`}
                title="Grid view"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded ${
                  viewMode === 'list' 
                    ? isLight ? 'bg-white text-blue-600 shadow-sm' : 'bg-slate-800 text-blue-400'
                    : 'text-slate-400'
                }`}
                title="List view"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className={`text-xs font-sora rounded-lg px-3 py-1.5 border outline-none cursor-pointer ${
                isLight 
                  ? 'bg-slate-50 text-slate-800 border-slate-300' 
                  : 'bg-slate-950 text-slate-200 border-slate-800'
              }`}
            >
              <option value="newest">{t.newestReleases}</option>
              <option value="popular">{t.mostPopular}</option>
            </select>
          </div>
        </div>

        {/* Product Grid (4 cards per row, compact size, 12 per page) */}
        {pageItems.length === 0 ? (
          <div className={`border rounded-xl p-12 text-center ${
            isLight ? 'bg-white border-slate-200 text-slate-600' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}>
            <p className={`font-sora text-sm mb-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>
              No games match your criteria
            </p>
            <p className="text-xs text-slate-500">Try adjusting your search terms or filters.</p>
          </div>
        ) : (
          <div className={
            viewMode === 'grid'
              ? "grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4"
              : "flex flex-col gap-3"
          }>
            {pageItems.map((game) => {
              const title = isRtl && game.title.ar ? game.title.ar : game.title.en;

              if (viewMode === 'list') {
                return (
                  <div
                    key={game.id}
                    onClick={() => onSelectGame(game)}
                    className={`border rounded-xl p-3 flex flex-col sm:flex-row items-center gap-4 glass-card-hover cursor-pointer shadow-sm transition-all ${
                      isLight 
                        ? 'bg-white border-slate-200 hover:border-blue-400' 
                        : 'bg-slate-900 border-slate-800 hover:border-blue-500/50'
                    }`}
                  >
                    {game.coverImage ? (
                      <img 
                        src={game.coverImage} 
                        alt={title} 
                        className="w-full sm:w-20 h-24 object-cover rounded-lg shrink-0" 
                      />
                    ) : (
                      <div className="w-full sm:w-20 h-24 bg-slate-800 rounded-lg shrink-0" />
                    )}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[9px] bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded border border-blue-500/20 uppercase font-semibold">
                          {game.platform}
                        </span>
                        <span className={`text-[10px] font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{game.genre}</span>
                        <span className="flex items-center gap-1 font-mono text-[10px] text-amber-500 ml-auto">
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                          {game.rating}
                        </span>
                      </div>
                      <h3 className={`font-sora text-xs font-bold truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>
                        {title}
                      </h3>
                      <p className={`text-[11px] line-clamp-1 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                        {isRtl ? game.description.ar : game.description.en}
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <div 
                  key={game.id}
                  onClick={() => onSelectGame(game)}
                  className={`rounded-xl overflow-hidden glass-card-hover flex flex-col group cursor-pointer border shadow-sm transition-all ${
                    isLight 
                      ? 'bg-white border-slate-200 hover:border-blue-400' 
                      : 'bg-slate-900 border-slate-800 hover:border-blue-500/50'
                  }`}
                >
                  <div className="aspect-[3/4] relative overflow-hidden bg-slate-950">
                    {game.coverImage ? (
                      <img 
                        src={game.coverImage} 
                        alt={title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    
                    <div className="absolute top-2.5 right-2.5 flex flex-col gap-1">
                      <span className="bg-slate-950/90 backdrop-blur text-blue-400 border border-slate-800 font-mono text-[9px] font-semibold px-2 py-0.5 rounded">
                        {game.platform}
                      </span>
                      {game.isNew && (
                        <span className="bg-amber-500/90 backdrop-blur text-white font-mono text-[9px] font-semibold px-2 py-0.5 rounded">
                          {t.newBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className={`p-3 flex flex-col flex-1 justify-between gap-1.5 border-t ${
                    isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
                  }`}>
                    <div>
                      <h3 className={`font-sora text-xs font-bold mb-0.5 truncate ${
                        isLight ? 'text-slate-900' : 'text-white'
                      }`}>
                        {title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-[10px] ${
                          isLight ? 'text-slate-500' : 'text-slate-400'
                        }`}>
                          {game.genre}
                        </span>
                        <span className="flex items-center gap-0.5 font-mono text-[10px] text-amber-500 font-medium">
                          <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                          {game.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination Controls */}
        <div className={`flex flex-col md:flex-row items-center justify-between gap-4 mt-8 border rounded-xl p-4 shadow-sm transition-colors ${
          isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
        }`}>
          {/* Status info & Items per page dropdown */}
          <div className="flex flex-wrap items-center gap-3">
            <div className={`font-sora text-xs ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
              {isRtl ? (
                <span>الصفحة <strong className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{validCurrentPage}</strong> من <strong className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{totalPages}</strong> ({baseFiltered.length} لعبة)</span>
              ) : (
                <span>Page <strong className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{validCurrentPage}</strong> of <strong className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{totalPages}</strong> ({baseFiltered.length} games)</span>
              )}
            </div>

            {/* Select Dropdown for Items Per Page */}
            <div className="flex items-center gap-1.5 border-l border-slate-800/80 pl-3">
              <span className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                {isRtl ? 'عرض:' : 'Show:'}
              </span>
              <select
                value={itemsPerPage}
                onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className={`border rounded-lg px-2 py-1 text-xs outline-none cursor-pointer font-mono ${
                  isLight ? 'bg-slate-50 border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-white'
                }`}
              >
                <option value={12} className="bg-slate-900">12</option>
                <option value={24} className="bg-slate-900">24</option>
                <option value={48} className="bg-slate-900">48</option>
              </select>
            </div>
          </div>

          {/* Page Buttons & Page Dropdown Selector */}
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <button 
              onClick={() => handlePageChange(validCurrentPage - 1)}
              disabled={validCurrentPage === 1}
              className={`px-2.5 py-1.5 rounded-lg border text-xs transition-colors flex items-center ${
                isLight 
                  ? 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-30' 
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white disabled:opacity-30'
              }`}
              title="Previous Page"
            >
              <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            </button>

            {/* Render subset of page numbers around currentPage */}
            {Array.from({ length: totalPages }, (_, idx) => idx + 1)
              .filter(p => p === 1 || p === totalPages || Math.abs(p - validCurrentPage) <= 2)
              .reduce<(number | string)[]>((acc, p, i, arr) => {
                if (i > 0 && typeof arr[i - 1] === 'number' && (p as number) - (arr[i - 1] as number) > 1) {
                  acc.push('...');
                }
                acc.push(p);
                return acc;
              }, [])
              .map((item, index) => {
                if (item === '...') {
                  return <span key={`dots-${index}`} className="px-1 text-slate-400 font-mono text-xs">...</span>;
                }
                const pNum = item as number;
                return (
                  <button
                    key={pNum}
                    onClick={() => handlePageChange(pNum)}
                    className={`w-8 h-8 rounded-lg font-mono text-xs font-bold transition-all ${
                      validCurrentPage === pNum
                        ? 'bg-blue-600 text-white shadow-sm'
                        : isLight
                          ? 'bg-slate-50 border border-slate-300 text-slate-700 hover:bg-slate-200'
                          : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {pNum}
                  </button>
                );
              })}

            <button 
              onClick={() => handlePageChange(validCurrentPage + 1)}
              disabled={validCurrentPage === totalPages}
              className={`px-2.5 py-1.5 rounded-lg border text-xs transition-colors flex items-center ${
                isLight 
                  ? 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-30' 
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white disabled:opacity-30'
              }`}
              title="Next Page"
            >
              <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Select Page Dropdown & Jump Form */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Direct Select Page Number Dropdown */}
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-sora ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                {isRtl ? 'اختر صفحة:' : 'Select Page:'}
              </span>
              <select
                value={validCurrentPage}
                onChange={(e) => handlePageChange(Number(e.target.value))}
                className={`border rounded-lg px-2.5 py-1 text-xs outline-none cursor-pointer font-sora ${
                  isLight ? 'bg-slate-50 border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-white'
                }`}
              >
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <option key={p} value={p} className="bg-slate-900 text-white">
                    {isRtl ? `صفحة ${p}` : `Page ${p}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Jump to page input */}
            <form onSubmit={handleJumpPageSubmit} className="flex items-center gap-1">
              <input
                type="number"
                min="1"
                max={totalPages}
                placeholder="#"
                value={jumpPageInput}
                onChange={(e) => setJumpPageInput(e.target.value)}
                className={`w-12 border rounded-lg px-2 py-1 text-xs text-center outline-none focus:border-blue-500 font-mono ${
                  isLight ? 'bg-slate-50 border-slate-300 text-slate-900' : 'bg-slate-950 border-slate-800 text-white'
                }`}
              />
              <button
                type="submit"
                className={`px-2.5 py-1 rounded-lg text-xs font-sora font-semibold transition-colors ${
                  isLight ? 'bg-slate-800 hover:bg-slate-900 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                {isRtl ? 'ذهاب' : 'Go'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
