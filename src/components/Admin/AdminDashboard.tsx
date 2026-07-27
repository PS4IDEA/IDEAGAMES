import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Gamepad2, 
  Image as ImageIcon, 
  Youtube, 
  AppWindow, 
  Settings, 
  LogOut,
  Store,
  Globe,
  Bell,
  Search,
  Users,
  Activity,
  DollarSign
} from 'lucide-react';
import { Game, YouTubeVideo, AppPortfolioItem, AdminTab, Language } from '../../types';
import { GameTable } from './GameTable';
import { GameForm } from './GameForm';
import { YouTubeManager } from './YouTubeManager';
import { AppsManager } from './AppsManager';
import { translations } from '../../data/translations';

interface AdminDashboardProps {
  games: Game[];
  videos: YouTubeVideo[];
  apps: AppPortfolioItem[];
  lang: Language;
  onToggleLanguage: () => void;
  onExitAdmin: () => void;
  onSaveGame: (gameData: Partial<Game>) => void;
  onDeleteGame: (gameId: string) => void;
  onToggleGameStatus: (game: Game) => void;
  onToggleTopGame?: (game: Game) => void;
  onAddVideo: (vid: Omit<YouTubeVideo, 'id'>) => void;
  onDeleteVideo: (id: string) => void;
  onAddApp: (app: Omit<AppPortfolioItem, 'id'>) => void;
  onDeleteApp: (id: string) => void;
  onUpdateApp?: (app: AppPortfolioItem) => void;
  onPreviewGame: (game: Game) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  games,
  videos,
  apps,
  lang,
  onToggleLanguage,
  onExitAdmin,
  onSaveGame,
  onDeleteGame,
  onToggleGameStatus,
  onToggleTopGame,
  onAddVideo,
  onDeleteVideo,
  onAddApp,
  onDeleteApp,
  onUpdateApp,
  onPreviewGame
}) => {
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const [activeTab, setActiveTab] = useState<AdminTab>('games');
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleAddNewGame = () => {
    setEditingGame(null);
    setIsFormOpen(true);
  };

  const handleEditGame = (game: Game) => {
    setEditingGame(game);
    setIsFormOpen(true);
  };

  const handleFormSave = (gameData: Partial<Game>) => {
    onSaveGame(gameData);
    setIsFormOpen(false);
    setEditingGame(null);
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 shrink-0 flex flex-col justify-between p-5">
        <div className="flex flex-col gap-6">
          {/* Brand Logo Box */}
          <div className="flex items-center gap-3 px-1 py-1">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold font-sora shadow-sm">
              C
            </div>
            <div className="flex flex-col">
              <span className="font-sora text-sm font-bold text-white tracking-tight">
                {t.brand} CMS
              </span>
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                Management Studio
              </span>
            </div>
          </div>

          {/* Nav List */}
          <nav className="flex flex-col gap-1 font-sora text-xs font-medium">
            <button
              onClick={() => { setActiveTab('overview'); setIsFormOpen(false); }}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-all ${
                activeTab === 'overview' && !isFormOpen
                  ? 'bg-slate-800 text-white font-semibold border-l-2 border-blue-500 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-blue-400" />
              <span>{t.navDashboard}</span>
            </button>

            <button
              onClick={() => { setActiveTab('games'); setIsFormOpen(false); }}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-all ${
                activeTab === 'games' || isFormOpen
                  ? 'bg-slate-800 text-white font-semibold border-l-2 border-blue-500 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <Gamepad2 className="w-4 h-4 text-blue-400" />
              <span>{t.navGameMgmt}</span>
            </button>

            <button
              onClick={() => { setActiveTab('youtube'); setIsFormOpen(false); }}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-all ${
                activeTab === 'youtube' && !isFormOpen
                  ? 'bg-slate-800 text-white font-semibold border-l-2 border-blue-500 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <Youtube className="w-4 h-4 text-rose-400" />
              <span>{t.navYouTube}</span>
            </button>

            <button
              onClick={() => { setActiveTab('apps'); setIsFormOpen(false); }}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-all ${
                activeTab === 'apps' && !isFormOpen
                  ? 'bg-slate-800 text-white font-semibold border-l-2 border-blue-500 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <AppWindow className="w-4 h-4 text-emerald-400" />
              <span>{t.navApps}</span>
            </button>
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-3 border-t border-slate-800 pt-4">
          <button
            onClick={onExitAdmin}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-sora font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-all"
          >
            <Store className="w-4 h-4 text-blue-400" />
            <span>{t.storeFront}</span>
          </button>

          <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-950 border border-slate-800">
            <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center font-mono font-bold text-white text-xs">
              IG
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <span className="font-sora text-xs font-bold text-white truncate">IDEAGAMES</span>
              <span className="font-mono text-[9px] text-slate-400">Administrator</span>
            </div>
            <button
              onClick={onExitAdmin}
              className="text-slate-500 hover:text-slate-200 p-1"
              title={t.navLogout}
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Admin View Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header className="h-14 border-b border-slate-800 bg-slate-900/90 backdrop-blur px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="font-mono text-xs text-slate-400">
            IDEAGAMES CMS / <span className="text-blue-400 font-semibold uppercase">{isFormOpen ? 'Add-Edit Game' : activeTab}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleLanguage}
              className="px-2.5 py-1 rounded-lg border border-slate-700 text-xs font-mono font-medium text-slate-300 hover:bg-slate-800 transition-all flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>{t.language}</span>
            </button>

            <button className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-8 flex-1 overflow-y-auto">
          {isFormOpen ? (
            <GameForm
              initialGame={editingGame}
              lang={lang}
              onSave={handleFormSave}
              onCancel={() => { setIsFormOpen(false); setEditingGame(null); }}
            />
          ) : activeTab === 'overview' ? (
            <div className="flex flex-col gap-8">
              <h1 className="font-sora text-xl font-bold text-white">Dashboard Overview</h1>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center">
                    <Gamepad2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-sora text-2xl font-bold text-white">{games.length}</span>
                    <p className="font-mono text-[11px] text-slate-400">Total Catalog Games</p>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center justify-center">
                    <Youtube className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-sora text-2xl font-bold text-white">{videos.length}</span>
                    <p className="font-mono text-[11px] text-slate-400">YouTube Features</p>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-sora text-2xl font-bold text-white">{games.filter(g => g.status === 'LIVE').length}</span>
                    <p className="font-mono text-[11px] text-slate-400">Active Live Titles</p>
                  </div>
                </div>
              </div>

              <GameTable
                games={games}
                lang={lang}
                onAddNew={handleAddNewGame}
                onEdit={handleEditGame}
                onPreview={onPreviewGame}
                onDelete={onDeleteGame}
                onToggleStatus={onToggleGameStatus}
                onToggleTopGame={onToggleTopGame}
              />
            </div>
          ) : activeTab === 'games' ? (
            <GameTable
              games={games}
              lang={lang}
              onAddNew={handleAddNewGame}
              onEdit={handleEditGame}
              onPreview={onPreviewGame}
              onDelete={onDeleteGame}
              onToggleStatus={onToggleGameStatus}
              onToggleTopGame={onToggleTopGame}
            />
          ) : activeTab === 'youtube' ? (
            <YouTubeManager
              videos={videos}
              lang={lang}
              onAddVideo={onAddVideo}
              onDeleteVideo={onDeleteVideo}
            />
          ) : activeTab === 'apps' ? (
            <AppsManager
              apps={apps}
              lang={lang}
              onAddApp={onAddApp}
              onDeleteApp={onDeleteApp}
              onUpdateApp={onUpdateApp}
            />
          ) : null}
        </main>
      </div>
    </div>
  );
};
