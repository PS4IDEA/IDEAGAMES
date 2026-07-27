import React, { useState } from 'react';
import { Search, Plus, Edit, Eye, Trash2, Filter, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Game, Platform, GameStatus, Language } from '../../types';
import { translations } from '../../data/translations';

interface GameTableProps {
  games: Game[];
  lang: Language;
  onAddNew: () => void;
  onEdit: (game: Game) => void;
  onPreview: (game: Game) => void;
  onDelete: (gameId: string) => void;
  onToggleStatus: (game: Game) => void;
  onToggleTopGame?: (game: Game) => void;
}

export const GameTable: React.FC<GameTableProps> = ({
  games,
  lang,
  onAddNew,
  onEdit,
  onPreview,
  onDelete,
  onToggleStatus,
  onToggleTopGame
}) => {
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<Platform | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<GameStatus | 'ALL'>('ALL');
  const [topFilter, setTopFilter] = useState<'ALL' | 'TOP_ONLY'>('ALL');

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [jumpPageInput, setJumpPageInput] = useState<string>('');

  let filtered = games;

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(g => 
      g.title.en.toLowerCase().includes(q) || 
      g.title.ar.toLowerCase().includes(q) ||
      g.id.toLowerCase().includes(q)
    );
  }

  if (platformFilter !== 'ALL') {
    filtered = filtered.filter(g => g.platform === platformFilter);
  }

  if (statusFilter !== 'ALL') {
    filtered = filtered.filter(g => g.status === statusFilter);
  }

  if (topFilter === 'TOP_ONLY') {
    filtered = filtered.filter(g => g.isTop === true);
  }

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const validCurrentPage = Math.min(Math.max(1, currentPage), totalPages);
  const pagedGames = filtered.slice((validCurrentPage - 1) * pageSize, validCurrentPage * pageSize);

  const handleJumpPageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseInt(jumpPageInput, 10);
    if (!isNaN(p) && p >= 1 && p <= totalPages) {
      setCurrentPage(p);
      setJumpPageInput('');
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Top Title & Subtitle */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-sora text-2xl md:text-3xl font-extrabold text-white">
            {t.gameManagementTitle}
          </h1>
          <p className="text-[#ccc3d8] text-sm mt-1 max-w-3xl">
            {t.gameManagementSubtitle}
          </p>
        </div>

        <button
          onClick={onAddNew}
          className="btn-primary px-5 py-3 rounded-lg font-sora text-xs font-bold text-white flex items-center gap-2 shadow-lg shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.addNewGame}</span>
        </button>
      </div>

      {/* Control Bar: Search & Filters */}
      <div className="bg-slate-900 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-4 border border-slate-800 shadow-sm">
        <div className="flex items-center bg-slate-950 rounded-lg px-3 py-2 border border-slate-800 text-sm w-full md:w-80">
          <Search className="w-4 h-4 text-slate-500 mr-2" />
          <input
            type="text"
            placeholder={t.filterByTitleOrId}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-white placeholder:text-slate-500 w-full text-xs font-inter"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Platform Filter */}
          <div className="flex items-center gap-2 bg-slate-950 rounded-lg px-3 py-1.5 border border-slate-800">
            <Filter className="w-3.5 h-3.5 text-blue-400" />
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value as any)}
              className="bg-transparent text-slate-300 text-xs font-sora outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-slate-900">{t.allPlatforms}</option>
              <option value="PS5" className="bg-slate-900">PS5</option>
              <option value="PS4" className="bg-slate-900">PS4</option>
              <option value="PES" className="bg-slate-900">PES</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2 bg-slate-950 rounded-lg px-3 py-1.5 border border-slate-800">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-transparent text-slate-300 text-xs font-sora outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-slate-900">{t.status}: All</option>
              <option value="LIVE" className="bg-slate-900">{t.live}</option>
              <option value="DRAFT" className="bg-slate-900">{t.draft}</option>
            </select>
          </div>

          {/* Top Games Filter */}
          <div className="flex items-center gap-2 bg-slate-950 rounded-lg px-3 py-1.5 border border-slate-800">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <select
              value={topFilter}
              onChange={(e) => setTopFilter(e.target.value as any)}
              className="bg-transparent text-slate-300 text-xs font-sora outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-slate-900">{(t as any).allGames || 'All Games'}</option>
              <option value="TOP_ONLY" className="bg-slate-900">{(t as any).topGamesOnly || 'Top Games Only'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-slate-900 rounded-xl overflow-x-auto border border-slate-800 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/60 font-mono text-[11px] text-slate-400 uppercase tracking-wider">
              <th className="p-4">{t.gameTitleCol}</th>
              <th className="p-4">{t.categoryCol}</th>
              <th className="p-4">{t.ratingLabel || 'Rating'}</th>
              <th className="p-4">{t.statusCol}</th>
              <th className="p-4">{(t as any).topGameCol || 'Top List'}</th>
              <th className="p-4 text-right">{t.actionsCol}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-sm">
            {pagedGames.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-500 font-sora text-xs">
                  {isRtl ? 'لا توجد ألعاب مطابقة لمعايير البحث.' : 'No games found matching filter criteria.'}
                </td>
              </tr>
            ) : (
              pagedGames.map((game) => {
                const title = isRtl && game.title.ar ? game.title.ar : game.title.en;

                return (
                  <tr key={game.id} className="hover:bg-slate-800/40 transition-colors">
                    {/* Title & Image */}
                    <td className="p-4 flex items-center gap-3">
                      {game.coverImage ? (
                        <img
                          src={game.coverImage}
                          alt={title}
                          className="w-10 h-12 object-cover rounded-lg border border-slate-800 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-12 bg-slate-800 rounded-lg border border-slate-800 shrink-0" />
                      )}
                      <div className="flex flex-col min-w-0">
                        <span className="font-sora font-semibold text-xs text-white truncate max-w-xs">
                          {title}
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">
                          ID: {game.id}
                        </span>
                      </div>
                    </td>

                    {/* Category / Platform */}
                    <td className="p-4">
                      <span className="font-mono text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-md">
                        {game.platform}
                      </span>
                    </td>

                    {/* Rating */}
                    <td className="p-4 font-mono text-xs text-amber-300 font-medium">
                      ★ {game.rating}
                    </td>

                    {/* Status Toggle */}
                    <td className="p-4">
                      <button
                        onClick={() => onToggleStatus(game)}
                        className={`font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider transition-all cursor-pointer ${
                          game.status === 'LIVE'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}
                        title="Click to toggle Status"
                      >
                        {game.status}
                      </button>
                    </td>

                    {/* Top Game Toggle */}
                    <td className="p-4">
                      <button
                        onClick={() => onToggleTopGame && onToggleTopGame(game)}
                        className={`flex items-center gap-1.5 font-mono text-[10px] font-semibold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                          game.isTop
                            ? 'bg-amber-500/15 text-amber-300 border-amber-500/30 hover:bg-amber-500/25'
                            : 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300 hover:border-slate-700'
                        }`}
                        title={isRtl ? 'انقر للتغيير في قائمة أفضل الألعاب' : 'Click to toggle Top Games status'}
                      >
                        <Star className={`w-3.5 h-3.5 ${game.isTop ? 'fill-amber-400 text-amber-400' : 'text-slate-500'}`} />
                        <span>{game.isTop ? (isRtl ? 'أفضل الألعاب' : 'Top Game') : (isRtl ? 'عادي' : 'Standard')}</span>
                      </button>
                    </td>

                    {/* Action Buttons */}
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onEdit(game)}
                          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-blue-400 transition-colors"
                          title="Edit Game"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onPreview(game)}
                          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                          title="Preview Game Detail"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(game.id)}
                          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
                          title="Delete Game"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>

        {/* Footer with Pagination, Page Size & Page Number Dropdown */}
        <div className="p-4 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              {t.showingEntries} {filtered.length} {t.entries}
            </span>
            <span className="text-slate-600">|</span>
            <span>
              {isRtl ? `صفحة ${validCurrentPage} من ${totalPages}` : `Page ${validCurrentPage} of ${totalPages}`}
            </span>

            {/* Page Size Dropdown */}
            <div className="flex items-center gap-1.5 border-l border-slate-800/80 pl-3">
              <span className="text-[11px] text-slate-400 font-sora">
                {isRtl ? 'عرض:' : 'Show:'}
              </span>
              <select
                value={pageSize}
                onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
                className="bg-slate-950 border border-slate-800 text-white rounded px-2 py-1 text-xs outline-none cursor-pointer"
              >
                <option value={10} className="bg-slate-900">10</option>
                <option value={20} className="bg-slate-900">20</option>
                <option value={50} className="bg-slate-900">50</option>
                <option value={100} className="bg-slate-900">100</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Page Buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={validCurrentPage === 1}
                className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
                title="Previous Page"
              >
                <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1)
                .filter(p => p === 1 || p === totalPages || Math.abs(p - validCurrentPage) <= 1)
                .map((p, idx, arr) => {
                  const showDots = idx > 0 && p - arr[idx - 1] > 1;
                  return (
                    <React.Fragment key={p}>
                      {showDots && <span className="px-1 text-slate-600">...</span>}
                      <button
                        onClick={() => setCurrentPage(p)}
                        className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                          validCurrentPage === p
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        {p}
                      </button>
                    </React.Fragment>
                  );
                })}

              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={validCurrentPage === totalPages}
                className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
                title="Next Page"
              >
                <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Direct Select Page Number Dropdown */}
            <div className="flex items-center gap-1.5 border-l border-slate-800 pl-3">
              <span className="text-[11px] text-slate-400 font-sora">
                {isRtl ? 'اختر صفحة:' : 'Select Page:'}
              </span>
              <select
                value={validCurrentPage}
                onChange={(e) => setCurrentPage(Number(e.target.value))}
                className="bg-slate-950 border border-slate-800 text-white rounded px-2 py-1 text-xs outline-none cursor-pointer font-sora"
              >
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <option key={p} value={p} className="bg-slate-900 text-white">
                    {isRtl ? `صفحة ${p}` : `Page ${p}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Jump to Page Number Input Box */}
            <form onSubmit={handleJumpPageSubmit} className="flex items-center gap-1">
              <input
                type="number"
                min="1"
                max={totalPages}
                placeholder="#"
                value={jumpPageInput}
                onChange={(e) => setJumpPageInput(e.target.value)}
                className="w-12 bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-center text-white outline-none focus:border-blue-500 font-mono"
              />
              <button
                type="submit"
                className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-sora font-semibold transition-colors"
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
