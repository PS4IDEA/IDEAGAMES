export type Platform = 'PS5' | 'PS4' | 'PES' | 'PC';
export type GameStatus = 'LIVE' | 'DRAFT';
export type Language = 'en' | 'ar';

export interface LocalizedString {
  en: string;
  ar: string;
}

export interface DownloadLink {
  label?: string;
  url: string;
  notes?: string;
}

export interface Game {
  id: string;
  title: LocalizedString;
  platform: Platform;
  releaseDate: string;
  genre: string;
  developer: string;
  rating: number;
  price?: number;
  originalPrice?: number;
  status: GameStatus;
  isNew?: boolean;
  isTop?: boolean;
  coverImage: string;
  screenshots: string[];
  description: LocalizedString;
  trailerUrl: string;
  gameplayUrl: string;
  downloadUrl?: string;
  downloadLinks?: DownloadLink[];
  gameInfo?: LocalizedString;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnailUrl: string;
  youtubeUrl: string;
  views?: string;
  duration?: string;
}

export interface AppPortfolioItem {
  id: string;
  name: string;
  version: string;
  icon: string; // lucide or material symbol icon name
  description: LocalizedString;
  downloadUrl: string;
  accentColor?: string;
}

export interface CartItem {
  game: Game;
  quantity: number;
}

export type ActivePage = 
  | 'home' 
  | 'catalog' 
  | 'game-detail' 
  | 'admin' 
  | 'admin-add-edit'
  | 'privacy'
  | 'about'
  | 'contact';

export type AdminTab = 
  | 'overview' 
  | 'games' 
  | 'media' 
  | 'youtube' 
  | 'apps' 
  | 'settings';
