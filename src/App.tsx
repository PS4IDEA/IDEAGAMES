import React, { useState, useEffect } from 'react';
import { 
  Game, 
  YouTubeVideo, 
  AppPortfolioItem, 
  Language, 
  ActivePage, 
  Platform 
} from './types';
import { INITIAL_GAMES, INITIAL_YOUTUBE_VIDEOS, INITIAL_APPS } from './data/initialData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CatalogPage } from './components/CatalogPage';
import { GameDetailPage } from './components/GameDetailPage';
import { PrivacyPage } from './components/PrivacyPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { VideoModal } from './components/VideoModal';
import { SearchModal } from './components/SearchModal';
import { AuthModal } from './components/AuthModal';
import { 
  auth, 
  onAuthStateChanged, 
  User, 
  db, 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  deleteDoc 
} from './lib/firebase';

// Helper to sanitize object for Firestore (removes undefined values)
function cleanForFirestore<T extends Record<string, any>>(obj: T): any {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) {
    return obj.map(item => (typeof item === 'object' && item !== null ? cleanForFirestore(item) : item));
  }
  const cleaned: Record<string, any> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value === undefined) continue;
    if (value && typeof value === 'object') {
      cleaned[key] = cleanForFirestore(value);
    } else {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export const App: React.FC = () => {
  // App state
  const [lang, setLang] = useState<Language>('ar'); // Default Arabic as requested in the context
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('ideagames_theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });
  const [activePage, setActivePage] = useState<ActivePage>(() => {
    const params = new URLSearchParams(window.location.search);
    return (params.get('page') as ActivePage) || 'home';
  });

  const handleToggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('ideagames_theme', next);
      return next;
    });
  };

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, [theme]);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'ALL'>(() => {
    const params = new URLSearchParams(window.location.search);
    return (params.get('platform') as Platform) || 'ALL';
  });
  const [selectedGame, setSelectedGame] = useState<Game | null>(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) {
       return INITIAL_GAMES.find(g => g.id === id) || null;
    }
    return null;
  });
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);

  // Data states
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [videos, setVideos] = useState<YouTubeVideo[]>(INITIAL_YOUTUBE_VIDEOS);
  const [apps, setApps] = useState<AppPortfolioItem[]>(INITIAL_APPS);

  // Modals & Auth state
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Verify if logged in user is admin
  const isAdmin = user?.email?.toLowerCase() === 'adhamyosf21@gmail.com';

  // Sync Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Create user document in Firestore users collection
        setDoc(doc(db, 'users', currentUser.uid), {
          uid: currentUser.uid,
          email: currentUser.email || '',
          displayName: currentUser.displayName || '',
          photoURL: currentUser.photoURL || '',
          createdAt: new Date().toISOString()
        }, { merge: true }).catch(console.error);

        // If logged in as admin email, automatically switch to admin mode
        if (currentUser.email?.toLowerCase() === 'adhamyosf21@gmail.com') {
          setIsAdminMode(true);
          showToast(lang === 'ar' ? 'مرحباً بك! تم دخول لوحة تحكم الأدمن' : 'Welcome! Entered Admin Panel');
        } else {
          setIsAdminMode(false);
        }
      } else {
        setIsAdminMode(false);
      }
    });
    return () => unsubscribe();
  }, [lang]);

  // Sync RTL / LTR document direction
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  // Sync data with Firestore & fallback to API
  useEffect(() => {
    // Listen to Firestore games collection in real-time
    const unsubscribeGames = onSnapshot(collection(db, 'games'), (snapshot) => {
      const firestoreGames: Game[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as Game;
        if (data && data.id) {
          firestoreGames.push(data);
        }
      });

      // Check if Firestore already has our real games
      const hasRealGames = firestoreGames.some(g => 
        g.id === 'game-ea-fc-25' || 
        g.id === 'game-pes-2024-patch' || 
        g.id === 'game-gta-v' ||
        g.title?.en === 'EA SPORTS FC 25' ||
        g.title?.ar === 'EA SPORTS FC 25'
      );

      if (firestoreGames.length > 0 && hasRealGames) {
        setGames(firestoreGames);
      } else {
        // Seed real games into Firestore if empty or stale
        setGames(INITIAL_GAMES);
        INITIAL_GAMES.forEach((g) => {
          setDoc(doc(db, 'games', g.id), cleanForFirestore(g)).catch(console.error);
        });
      }
    }, (err) => {
      console.log('Firestore listener error, using initial games data:', err);
      setGames(INITIAL_GAMES);
    });

    fetch('/api/youtube')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setVideos(data);
        } else {
          setVideos(INITIAL_YOUTUBE_VIDEOS);
        }
      })
      .catch(() => setVideos(INITIAL_YOUTUBE_VIDEOS));

    fetch('/api/apps')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setApps(data);
        } else {
          setApps(INITIAL_APPS);
        }
      })
      .catch(() => setApps(INITIAL_APPS));

    return () => unsubscribeGames();
  }, []);

  // Track explicit user navigation vs page refresh/reload
  const isExplicitNavRef = React.useRef(false);

  // Set manual scroll restoration on mount
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Save scroll position continuously as user scrolls or leaves/refreshes page
  useEffect(() => {
    const handleScroll = () => {
      const pageKey = `scroll_pos_${window.location.search || 'home'}`;
      if (window.scrollY > 0) {
        sessionStorage.setItem(pageKey, window.scrollY.toString());
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('beforeunload', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('beforeunload', handleScroll);
    };
  }, [activePage, selectedGame?.id, selectedPlatform]);

  // Restore scroll position after reload / refresh when content mounts
  useEffect(() => {
    if (isExplicitNavRef.current) {
      isExplicitNavRef.current = false;
      return;
    }

    const pageKey = `scroll_pos_${window.location.search || 'home'}`;
    const savedScroll = sessionStorage.getItem(pageKey);

    if (savedScroll) {
      const targetY = parseInt(savedScroll, 10);
      if (!isNaN(targetY) && targetY > 0) {
        const timer1 = setTimeout(() => window.scrollTo(0, targetY), 50);
        const timer2 = setTimeout(() => window.scrollTo(0, targetY), 200);
        const timer3 = setTimeout(() => window.scrollTo(0, targetY), 600);

        return () => {
          clearTimeout(timer1);
          clearTimeout(timer2);
          clearTimeout(timer3);
        };
      }
    }
  }, [activePage, selectedGame?.id, games.length]);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const page = (params.get('page') as ActivePage) || 'home';
      setActivePage(page);
      
      const platform = (params.get('platform') as Platform) || 'ALL';
      setSelectedPlatform(platform);
      
      const id = params.get('id');
      if (page === 'game-detail' && id) {
         const game = games.find(g => g.id === id);
         if (game) setSelectedGame(game);
      }
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [games]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('page') === 'game-detail' && params.get('id') && !selectedGame) {
      const id = params.get('id');
      const game = games.find(g => g.id === id);
      if (game) {
        setSelectedGame(game);
      }
    }
  }, [games, selectedGame]);

  // Handlers
  const handleToggleLanguage = () => {
    setLang(prev => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleNavigate = (page: ActivePage, platformFilter?: Platform | 'ALL') => {
    isExplicitNavRef.current = true;
    if (platformFilter) {
      setSelectedPlatform(platformFilter);
    }
    setActivePage(page);

    const url = new URL(window.location.href);
    url.searchParams.set('page', page);
    url.searchParams.delete('id');
    if (platformFilter && platformFilter !== 'ALL') {
      url.searchParams.set('platform', platformFilter);
    } else {
      url.searchParams.delete('platform');
    }
    window.history.pushState({}, '', url.toString());

    const newPageKey = `scroll_pos_${url.search || 'home'}`;
    sessionStorage.removeItem(newPageKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGame = (game: Game) => {
    isExplicitNavRef.current = true;
    setSelectedGame(game);
    setActivePage('game-detail');

    const url = new URL(window.location.href);
    url.searchParams.set('page', 'game-detail');
    url.searchParams.set('id', game.id);
    window.history.pushState({}, '', url.toString());

    const newPageKey = `scroll_pos_${url.search}`;
    sessionStorage.removeItem(newPageKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // CRUD Actions
  const handleSaveGame = async (gameData: Partial<Game>) => {
    if (gameData.id) {
      // Update
      const updatedGames = games.map(g => g.id === gameData.id ? { ...g, ...gameData } as Game : g);
      setGames(updatedGames);
      showToast(lang === 'ar' ? 'تم تحديث بيانات اللعبة بنجاح' : 'Game updated successfully');

      try {
        await setDoc(doc(db, 'games', gameData.id), cleanForFirestore(gameData), { merge: true });
        await fetch(`/api/games/${gameData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(gameData)
        });
      } catch (err) {
        console.error(err);
      }
    } else {
      // Create New
      const newGameId = `G-${Math.floor(10000 + Math.random() * 90000)}`;
      const newGame: Game = {
        id: newGameId,
        title: gameData.title || { en: 'New Game', ar: 'لعبة جديدة' },
        platform: gameData.platform || 'PS5',
        releaseDate: gameData.releaseDate || new Date().toISOString().split('T')[0],
        genre: gameData.genre || 'Action',
        developer: gameData.developer || 'Studio',
        rating: gameData.rating || 4.5,
        price: gameData.price || 49.99,
        originalPrice: gameData.originalPrice,
        status: gameData.status || 'LIVE',
        coverImage: gameData.coverImage || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
        screenshots: gameData.screenshots || [],
        description: gameData.description || { en: '', ar: '' },
        trailerUrl: gameData.trailerUrl || '',
        gameplayUrl: gameData.gameplayUrl || '',
        downloadUrl: gameData.downloadUrl || '',
        downloadLinks: gameData.downloadLinks || []
      };

      setGames([newGame, ...games]);
      showToast(lang === 'ar' ? 'تمت إضافة اللعبة الجديدة بنجاح' : 'New game added successfully');

      try {
        await setDoc(doc(db, 'games', newGameId), cleanForFirestore(newGame));
        await fetch('/api/games', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newGame)
        });
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleDeleteGame = async (gameId: string) => {
    if (confirm(lang === 'ar' ? 'هل أنت تأكد من حذف هذه اللعبة؟' : 'Are you sure you want to delete this game?')) {
      setGames(prev => prev.filter(g => g.id !== gameId));
      showToast(lang === 'ar' ? 'تم حذف اللعبة' : 'Game deleted');

      try {
        await deleteDoc(doc(db, 'games', gameId));
        await fetch(`/api/games/${gameId}`, { method: 'DELETE' });
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleToggleGameStatus = async (game: Game) => {
    const newStatus = game.status === 'LIVE' ? 'DRAFT' : 'LIVE';
    const updated = { ...game, status: newStatus as any };
    setGames(prev => prev.map(g => g.id === game.id ? updated : g));

    try {
      await setDoc(doc(db, 'games', game.id), { status: newStatus }, { merge: true });
      await fetch(`/api/games/${game.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleTopGame = async (game: Game) => {
    const nextIsTop = !game.isTop;
    const updated = { ...game, isTop: nextIsTop };
    setGames(prev => prev.map(g => g.id === game.id ? updated : g));

    showToast(
      lang === 'ar' 
        ? (nextIsTop ? 'تمت إضافة اللعبة إلى قائمة أفضل الألعاب' : 'تمت إزالة اللعبة من قائمة أفضل الألعاب') 
        : (nextIsTop ? 'Added to Top Games list' : 'Removed from Top Games list')
    );

    try {
      await setDoc(doc(db, 'games', game.id), { isTop: nextIsTop }, { merge: true });
      await fetch(`/api/games/${game.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Video CRUD
  const handleAddVideo = async (vid: Omit<YouTubeVideo, 'id'>) => {
    const newVid: YouTubeVideo = { id: `yt-${Date.now()}`, ...vid };
    setVideos([newVid, ...videos]);
    showToast('Video added to YouTube list');

    try {
      await fetch('/api/youtube', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newVid)
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteVideo = async (id: string) => {
    setVideos(prev => prev.filter(v => v.id !== id));

    try {
      await fetch(`/api/youtube/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.error(err);
    }
  };

  // App CRUD
  const handleAddApp = async (app: Omit<AppPortfolioItem, 'id'>) => {
    const newApp: AppPortfolioItem = { id: `app-${Date.now()}`, ...app };
    setApps([...apps, newApp]);
    showToast('App added to portfolio');

    try {
      await fetch('/api/apps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newApp)
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateApp = async (updatedApp: AppPortfolioItem) => {
    setApps(prev => prev.map(a => a.id === updatedApp.id ? updatedApp : a));
    showToast('App updated successfully');

    try {
      await fetch(`/api/apps/${updatedApp.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedApp)
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteApp = async (id: string) => {
    setApps(prev => prev.filter(a => a.id !== id));

    try {
      await fetch(`/api/apps/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={`min-h-screen font-inter flex flex-col justify-between selection:bg-blue-600 selection:text-white transition-colors duration-200 ${
      theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-slate-950 text-slate-100'
    }`}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-blue-600 text-white px-5 py-3 rounded-xl shadow-2xl font-sora text-xs font-bold border border-blue-400/40 animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Admin Mode View */}
      {isAdminMode && isAdmin ? (
        <AdminDashboard
          games={games}
          videos={videos}
          apps={apps}
          lang={lang}
          theme={theme}
          onToggleLanguage={handleToggleLanguage}
          onExitAdmin={() => setIsAdminMode(false)}
          onSaveGame={handleSaveGame}
          onDeleteGame={handleDeleteGame}
          onToggleGameStatus={handleToggleGameStatus}
          onToggleTopGame={handleToggleTopGame}
          onAddVideo={handleAddVideo}
          onDeleteVideo={handleDeleteVideo}
          onAddApp={handleAddApp}
          onDeleteApp={handleDeleteApp}
          onUpdateApp={handleUpdateApp}
          onPreviewGame={(g) => {
            setIsAdminMode(false);
            handleSelectGame(g);
          }}
        />
      ) : (
        /* Store Front View */
        <div className="flex flex-col min-h-screen justify-between">
          <Header
            lang={lang}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onToggleLanguage={handleToggleLanguage}
            activePage={activePage}
            onNavigate={handleNavigate}
            onOpenSearch={() => setSearchOpen(true)}
            isAdminMode={isAdminMode}
            onToggleAdminMode={() => {
              if (isAdmin) {
                setIsAdminMode(!isAdminMode);
              } else {
                showToast(lang === 'ar' ? 'عذراً، لوحة التحكم مخصصة فقط لـ adhamyosf21@gmail.com' : 'Admin panel is restricted to adhamyosf21@gmail.com');
                setAuthOpen(true);
              }
            }}
            selectedPlatform={selectedPlatform}
            user={user}
            onOpenAuth={() => setAuthOpen(true)}
          />

          <main className="flex-1">
            {activePage === 'home' && (
              <HomePage
                games={games}
                videos={videos}
                apps={apps}
                lang={lang}
                theme={theme}
                onSelectGame={handleSelectGame}
                onOpenVideoModal={(vid) => setActiveVideo(vid)}
              />
            )}

            {activePage === 'catalog' && (
              <CatalogPage
                games={games}
                platform={selectedPlatform}
                lang={lang}
                theme={theme}
                onSelectGame={handleSelectGame}
              />
            )}

            {activePage === 'game-detail' && selectedGame && (
              <GameDetailPage
                game={selectedGame}
                allGames={games}
                lang={lang}
                theme={theme}
                onBack={() => handleNavigate('catalog', selectedPlatform)}
                onSelectGame={handleSelectGame}
              />
            )}

            {activePage === 'privacy' && (
              <PrivacyPage lang={lang} theme={theme} />
            )}
            
            {activePage === 'about' && (
              <AboutPage lang={lang} theme={theme} />
            )}
            
            {activePage === 'contact' && (
              <ContactPage lang={lang} theme={theme} />
            )}
          </main>

          <Footer lang={lang} theme={theme} onNavigate={(page) => handleNavigate(page as ActivePage)} />
        </div>
      )}

      {/* Video Modal */}
      <VideoModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        games={games}
        lang={lang}
        theme={theme}
        onSelectGame={handleSelectGame}
      />

      {/* Firebase Auth Modal */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        user={user}
        lang={lang}
        theme={theme}
      />
    </div>
  );
};

export default App;
