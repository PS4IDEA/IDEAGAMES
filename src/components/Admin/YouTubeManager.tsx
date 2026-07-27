import React, { useState } from 'react';
import { Plus, Trash2, Youtube, ExternalLink } from 'lucide-react';
import { YouTubeVideo, Language } from '../../types';
import { translations } from '../../data/translations';

interface YouTubeManagerProps {
  videos: YouTubeVideo[];
  lang: Language;
  onAddVideo: (vid: Omit<YouTubeVideo, 'id'>) => void;
  onDeleteVideo: (id: string) => void;
}

export const YouTubeManager: React.FC<YouTubeManagerProps> = ({
  videos,
  lang,
  onAddVideo,
  onDeleteVideo
}) => {
  const t = translations[lang];

  const [title, setTitle] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [views, setViews] = useState('100K');
  const [duration, setDuration] = useState('15:00');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !youtubeUrl) return;

    onAddVideo({
      title,
      youtubeUrl,
      thumbnailUrl: thumbnailUrl || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
      views,
      duration
    });

    setTitle('');
    setYoutubeUrl('');
    setThumbnailUrl('');
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      <div>
        <h1 className="font-sora text-xl font-bold text-white">
          {t.navYouTube}
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Manage YouTube gameplay videos, patch tutorials, and trailer highlights displayed on the homepage.
        </p>
      </div>

      {/* Add New Video Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900 rounded-xl p-5 flex flex-col gap-4 border border-slate-800 shadow-sm">
        <h2 className="font-sora text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2">
          <Youtube className="w-4 h-4 text-rose-500" /> Add Video Entry
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            required
            placeholder="Video Title (e.g. PS5 Patch Showcase)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors"
          />
          <input
            type="text"
            required
            placeholder="YouTube Video URL"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors"
          />
          <input
            type="text"
            placeholder="Custom Thumbnail URL (Optional)"
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors"
          />
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Views (e.g. 150K)"
              value={views}
              onChange={(e) => setViews(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors flex-1"
            />
            <input
              type="text"
              placeholder="Duration (e.g. 12:30)"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors flex-1"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-primary py-2 px-5 rounded-lg font-sora text-xs font-bold text-white flex items-center justify-center gap-2 self-end mt-1 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Video</span>
        </button>
      </form>

      {/* Videos List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {videos.map((vid) => (
          <div key={vid.id} className="bg-slate-900 rounded-xl p-4 flex gap-4 items-center border border-slate-800 shadow-sm">
            {vid.thumbnailUrl ? (
              <img
                src={vid.thumbnailUrl}
                alt={vid.title}
                className="w-24 h-16 object-cover rounded-lg shrink-0 border border-slate-800"
              />
            ) : (
              <div className="w-24 h-16 bg-slate-800 rounded-lg shrink-0 border border-slate-800 flex items-center justify-center text-slate-500 font-mono text-[10px]">
                No Image
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-sora text-xs font-bold text-white truncate">
                {vid.title}
              </h3>
              <p className="font-mono text-[10px] text-slate-400 mt-1">
                {vid.views} views • {vid.duration}
              </p>
              <a
                href={vid.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 font-mono text-[10px] flex items-center gap-1 mt-1 hover:underline"
              >
                <span>Watch Link</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <button
              onClick={() => onDeleteVideo(vid.id)}
              className="p-2 text-rose-400 hover:text-rose-300 hover:bg-slate-800 rounded-lg transition-colors"
              title="Delete Video"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
