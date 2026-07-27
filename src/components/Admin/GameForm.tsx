import React, { useState } from 'react';
import { ArrowLeft, Save, X, Image as ImageIcon, Plus, Trash2, Link, Download, Upload, FolderOpen, Info, Sparkles, Star } from 'lucide-react';
import { Game, Platform, GameStatus, Language, DownloadLink } from '../../types';
import { translations } from '../../data/translations';

interface GameFormProps {
  initialGame?: Game | null;
  lang: Language;
  onSave: (gameData: Partial<Game>) => void;
  onCancel: () => void;
}

export const GameForm: React.FC<GameFormProps> = ({
  initialGame,
  lang,
  onSave,
  onCancel
}) => {
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const [title, setTitle] = useState(initialGame?.title.ar || initialGame?.title.en || '');
  const [platform, setPlatform] = useState<Platform>(initialGame?.platform || 'PS5');
  const [releaseDate, setReleaseDate] = useState(initialGame?.releaseDate || new Date().toISOString().split('T')[0]);
  const [genre, setGenre] = useState(initialGame?.genre || 'Action RPG');
  const [developer, setDeveloper] = useState(initialGame?.developer || 'Studio');
  const [rating, setRating] = useState(initialGame?.rating || 4.8);
  const [status, setStatus] = useState<GameStatus>(initialGame?.status || 'LIVE');
  const [isTop, setIsTop] = useState<boolean>(initialGame?.isTop ?? true);
  const [isNew, setIsNew] = useState<boolean>(initialGame?.isNew ?? false);
  const [descEn, setDescEn] = useState(initialGame?.description.en || '');
  const [descAr, setDescAr] = useState(initialGame?.description.ar || '');
  const [coverImage, setCoverImage] = useState(initialGame?.coverImage || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800');
  const [screenshots, setScreenshots] = useState<string[]>(initialGame?.screenshots || [
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800'
  ]);
  const [newScreenshotUrl, setNewScreenshotUrl] = useState('');
  const [trailerUrl, setTrailerUrl] = useState(initialGame?.trailerUrl || '');
  const [gameplayUrl, setGameplayUrl] = useState(initialGame?.gameplayUrl || '');
  const [gameInfoEn, setGameInfoEn] = useState(initialGame?.gameInfo?.en || '');
  const [gameInfoAr, setGameInfoAr] = useState(initialGame?.gameInfo?.ar || '');

  // Download links state
  const [downloadLinks, setDownloadLinks] = useState<DownloadLink[]>(
    initialGame?.downloadLinks || 
    (initialGame?.downloadUrl ? [{ label: 'Direct Download', url: initialGame.downloadUrl }] : [])
  );
  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newLinkNotes, setNewLinkNotes] = useState('');

  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);

  const handleGenerateDescription = async () => {
    if (!title) {
      alert(isRtl ? 'يرجى إدخال اسم اللعبة أولاً' : 'Please enter a game title first.');
      return;
    }
    
    setIsGeneratingDesc(true);
    try {
      const response = await fetch('/api/generate-description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          genre
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate description');
      }

      const data = await response.json();
      if (data.en) setDescEn(data.en);
      if (data.ar) setDescAr(data.ar);
      if (!gameInfoEn && data.en) setGameInfoEn(data.en);
      if (!gameInfoAr && data.ar) setGameInfoAr(data.ar);
    } catch (error) {
      console.error(error);
      alert('Error generating description.');
    } finally {
      setIsGeneratingDesc(false);
    }
  };

  const handleAddScreenshot = () => {
    if (newScreenshotUrl.trim()) {
      setScreenshots([...screenshots, newScreenshotUrl.trim()]);
      setNewScreenshotUrl('');
    }
  };

  const handleRemoveScreenshot = (idx: number) => {
    setScreenshots(screenshots.filter((_, i) => i !== idx));
  };

  // Local file upload for cover image
  const handleCoverFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCoverImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCoverImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Local file upload for screenshots
  const handleScreenshotFilesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach((file: File) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setScreenshots((prev) => [...prev, event.target!.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleScreenshotDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      Array.from(files).forEach((file: File) => {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (event) => {
            if (event.target?.result) {
              setScreenshots((prev) => [...prev, event.target!.result as string]);
            }
          };
          reader.readAsDataURL(file);
        }
      });
    }
  };

  const handleAddDownloadLink = () => {
    if (newLinkUrl.trim()) {
      setDownloadLinks([
        ...downloadLinks,
        {
          label: newLinkLabel.trim() || (isRtl ? `رابط تحميل ${downloadLinks.length + 1}` : `Download Link ${downloadLinks.length + 1}`),
          url: newLinkUrl.trim(),
          notes: newLinkNotes.trim() || undefined
        }
      ]);
      setNewLinkLabel('');
      setNewLinkUrl('');
      setNewLinkNotes('');
    }
  };

  const handleRemoveDownloadLink = (idx: number) => {
    setDownloadLinks(downloadLinks.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: initialGame?.id,
      title: { en: title, ar: title },
      platform,
      releaseDate,
      genre,
      developer,
      rating: Number(rating),
      status,
      isTop,
      isNew,
      description: { en: descEn, ar: descAr },
      coverImage,
      screenshots,
      trailerUrl,
      gameplayUrl,
      gameInfo: { en: gameInfoEn || descEn, ar: gameInfoAr || descAr },
      downloadUrl: downloadLinks.length > 0 ? downloadLinks[0].url : '',
      downloadLinks
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      {/* Header Bar */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-2 text-slate-400 hover:text-white font-sora text-xs transition-colors"
        >
          <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          <span>Back to Management</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-sora font-bold transition-all"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            className="btn-primary px-6 py-2 rounded-lg text-white text-xs font-sora font-bold flex items-center gap-2 shadow-sm"
          >
            <Save className="w-4 h-4" />
            <span>{t.saveChanges}</span>
          </button>
        </div>
      </div>

      {/* 1. Core Details */}
      <section className="bg-slate-900 rounded-xl p-6 flex flex-col gap-6 border border-slate-800 shadow-sm">
        <h2 className="font-sora text-sm font-bold text-white border-b border-slate-800 pb-3">
          {t.coreDetails}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Single Game Title */}
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label className="font-mono text-xs text-slate-400">
              {isRtl ? 'اسم اللعبة' : 'Game Title'} *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={isRtl ? 'أدخل اسم اللعبة هنا (مثال: Pro Evolution 2024)' : 'e.g. Cyber Neon 2088'}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white outline-none focus:border-blue-500 transition-colors font-sora font-semibold"
            />
          </div>

          {/* Platform */}
          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-xs text-slate-400">
              {t.primaryCategory} *
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value as Platform)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors cursor-pointer"
            >
              <option value="PS5">PS5</option>
              <option value="PS4">PS4</option>
              <option value="PES">PES Patches</option>
              <option value="PC">PC</option>
            </select>
          </div>

          {/* Status */}
          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-xs text-slate-400">
              {t.status} *
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as GameStatus)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors cursor-pointer"
            >
              <option value="LIVE">{t.live}</option>
              <option value="DRAFT">{t.draft}</option>
            </select>
          </div>
        </div>
      </section>

      {/* 2. Top Games & Flags Settings */}
      <section className="bg-slate-900 rounded-xl p-6 flex flex-col gap-5 border border-slate-800 shadow-sm">
        <h2 className="font-sora text-sm font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span>{(t as any).featuredSettings || 'Featured & Top Games Settings'}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Top Games Toggle */}
          <label className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
            isTop 
              ? 'bg-amber-500/10 border-amber-500/40 shadow-sm' 
              : 'bg-slate-950 border-slate-800 hover:border-slate-700'
          }`}>
            <input
              type="checkbox"
              checked={isTop}
              onChange={(e) => setIsTop(e.target.checked)}
              className="mt-1 w-4 h-4 rounded text-amber-500 focus:ring-amber-500 bg-slate-900 border-slate-700 cursor-pointer"
            />
            <div className="flex flex-col">
              <span className="font-sora text-xs font-bold text-white flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                {(t as any).isTopGameLabel || 'إضافة إلى قائمة أفضل الألعاب (Top Games)'}
              </span>
              <span className="font-inter text-[11px] text-slate-400 mt-1 leading-relaxed">
                {(t as any).topGameDesc || 'إظهار هذه اللعبة بشكل بارز في قسم "أفضل الألعاب" على الصفحة الرئيسية.'}
              </span>
            </div>
          </label>

          {/* New Release Toggle */}
          <label className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
            isNew 
              ? 'bg-blue-500/10 border-blue-500/40 shadow-sm' 
              : 'bg-slate-950 border-slate-800 hover:border-slate-700'
          }`}>
            <input
              type="checkbox"
              checked={isNew}
              onChange={(e) => setIsNew(e.target.checked)}
              className="mt-1 w-4 h-4 rounded text-blue-500 focus:ring-blue-500 bg-slate-900 border-slate-700 cursor-pointer"
            />
            <div className="flex flex-col">
              <span className="font-sora text-xs font-bold text-white flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-300 rounded text-[9px] font-mono border border-amber-500/30 font-bold">NEW</span>
                {(t as any).isNewGameLabel || 'تمييز كـ لعبة جديدة'}
              </span>
              <span className="font-inter text-[11px] text-slate-400 mt-1 leading-relaxed">
                {(t as any).isNewGameDesc || 'إظهار شارة (جديد) على بطاقة اللعبة.'}
              </span>
            </div>
          </label>
        </div>
      </section>

      {/* 2. Descriptions */}
      <section className="bg-slate-900 rounded-xl p-6 flex flex-col gap-6 border border-slate-800 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-3 gap-3">
          <h2 className="font-sora text-sm font-bold text-white">
            {t.descriptions}
          </h2>
          <button
            type="button"
            onClick={handleGenerateDescription}
            disabled={isGeneratingDesc || !title}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 rounded-lg text-xs font-sora font-semibold transition-colors disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isGeneratingDesc ? (isRtl ? 'جاري التوليد...' : 'Generating...') : (isRtl ? 'توليد بالذكاء الاصطناعي' : 'Generate with AI')}</span>
          </button>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-xs font-mono text-slate-400">
              <span>{t.descEn}</span>
              <span>{descEn.length} characters</span>
            </div>
            <textarea
              rows={4}
              value={descEn}
              onChange={(e) => setDescEn(e.target.value)}
              placeholder="English description..."
              className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 text-xs text-white outline-none focus:border-blue-500 transition-colors resize-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-xs font-mono text-slate-400">
              <span>{t.descAr}</span>
              <span>{descAr.length} حروف</span>
            </div>
            <textarea
              rows={4}
              dir="rtl"
              value={descAr}
              onChange={(e) => setDescAr(e.target.value)}
              placeholder="الوصف بالعربية..."
              className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 text-xs text-white outline-none focus:border-blue-500 transition-colors resize-none font-tajawal"
            />
          </div>
        </div>
      </section>

      {/* 3. Media Assets */}
      <section className="bg-slate-900 rounded-xl p-6 flex flex-col gap-6 border border-slate-800 shadow-sm">
        <h2 className="font-sora text-sm font-bold text-white border-b border-slate-800 pb-3">
          {t.mediaAssets}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {/* Cover Image Preview & Local / URL Upload */}
          <div className="flex flex-col gap-3">
            <label className="font-mono text-xs text-slate-400">
              {t.coverImageRatio}
            </label>
            <div 
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleCoverDrop}
              className="aspect-[3/4] rounded-xl overflow-hidden border border-dashed border-slate-700 relative bg-slate-950 group cursor-pointer flex flex-col items-center justify-center shadow-inner"
            >
              {coverImage ? <img src={coverImage} alt="Cover" className="w-full h-full object-cover absolute inset-0" /> : null}
              <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center gap-2">
                <Upload className="w-6 h-6 text-blue-400" />
                <span className="text-xs font-sora font-semibold text-white">{t.orDragDrop}</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder={t.pasteImageUrl + " (https://...)"}
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors"
              />
              <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg px-3 py-2 text-xs font-sora font-semibold flex items-center justify-center gap-2 transition-colors">
                <FolderOpen className="w-3.5 h-3.5 text-blue-400" />
                <span>{t.uploadFromDevice}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Screenshots List */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <label className="font-mono text-xs text-slate-400">
              {t.screenshots}
            </label>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex flex-1 gap-2">
                <input
                  type="text"
                  value={newScreenshotUrl}
                  onChange={(e) => setNewScreenshotUrl(e.target.value)}
                  placeholder={t.pasteImageUrl + " (https://...)"}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors flex-1"
                />
                <button
                  type="button"
                  onClick={handleAddScreenshot}
                  className="btn-primary px-4 py-2 text-white rounded-lg font-sora text-xs font-bold flex items-center gap-1 shadow-sm shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.addScreenshot}</span>
                </button>
              </div>

              <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg px-4 py-2 text-xs font-sora font-semibold flex items-center justify-center gap-2 transition-colors shrink-0">
                <FolderOpen className="w-3.5 h-3.5 text-blue-400" />
                <span>{t.uploadFromDevice}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleScreenshotFilesUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Drag & drop dropzone for screenshots */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleScreenshotDrop}
              className="border border-dashed border-slate-800 rounded-lg p-3 text-center bg-slate-950/50 hover:bg-slate-950 transition-colors cursor-pointer"
            >
              <p className="font-mono text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-blue-400" />
                <span>{t.orDragDrop}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-1">
              {screenshots.map((url, idx) => (
                <div key={idx} className="relative aspect-video rounded-lg overflow-hidden border border-slate-800 group">
                  {url ? <img src={url} alt={`Screenshot ${idx}`} className="w-full h-full object-cover" /> : null}
                  <button
                    type="button"
                    onClick={() => handleRemoveScreenshot(idx)}
                    className="absolute top-1 right-1 bg-slate-950/80 text-rose-400 p-1 rounded hover:bg-rose-600 hover:text-white transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. External Links & Download Links */}
      <section className="bg-slate-900 rounded-xl p-6 flex flex-col gap-6 border border-slate-800 shadow-sm">
        <h2 className="font-sora text-sm font-bold text-white border-b border-slate-800 pb-3 flex items-center justify-between">
          <span>{t.externalLinks}</span>
          <Download className="w-4 h-4 text-emerald-400" />
        </h2>

        {/* Videos Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-xs text-slate-400">
              {t.trailerUrl}
            </label>
            <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg px-3 py-2">
              <Link className="w-4 h-4 text-blue-400 mr-2 shrink-0" />
              <input
                type="text"
                value={trailerUrl}
                onChange={(e) => setTrailerUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
                className="bg-transparent border-none outline-none text-xs text-white w-full"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-xs text-slate-400">
              {t.gameplayVideoUrl}
            </label>
            <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg px-3 py-2">
              <Link className="w-4 h-4 text-blue-400 mr-2 shrink-0" />
              <input
                type="text"
                value={gameplayUrl}
                onChange={(e) => setGameplayUrl(e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
                className="bg-transparent border-none outline-none text-xs text-white w-full"
              />
            </div>
          </div>
        </div>

        {/* Game Information / Specs Section (معلومات وتفاصيل اللعبة) */}
        <div className="pt-4 border-t border-slate-800 flex flex-col gap-4">
          <label className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-wider flex items-center gap-2">
            <Info className="w-3.5 h-3.5" />
            <span>{t.gameInfoSection || 'معلومات وتفاصيل اللعبة'}</span>
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-xs text-slate-400">
                {t.gameInfoArLabel || 'معلومات اللعبة (بالعربي)'}
              </label>
              <textarea
                rows={3}
                dir="rtl"
                value={gameInfoAr}
                onChange={(e) => setGameInfoAr(e.target.value)}
                placeholder={t.gameInfoPlaceholderAr || 'أدخل معلومات إضافية عن اللعبة، متطلبات التشغيل، الحجم، طريقة التثبيت...'}
                className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white outline-none focus:border-blue-500 transition-colors resize-none font-tajawal"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-xs text-slate-400">
                {t.gameInfoEnLabel || 'Game Information (EN)'}
              </label>
              <textarea
                rows={3}
                value={gameInfoEn}
                onChange={(e) => setGameInfoEn(e.target.value)}
                placeholder={t.gameInfoPlaceholderEn || 'Enter additional game specs, system requirements, file size, installation instructions...'}
                className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white outline-none focus:border-blue-500 transition-colors resize-none"
              />
            </div>
          </div>
        </div>

        {/* Download Links Section */}
        <div className="pt-4 border-t border-slate-800 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <label className="font-mono text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <Download className="w-3.5 h-3.5" />
              <span>{t.downloadLinksSection}</span>
            </label>
            <span className="text-[10px] text-slate-400 font-mono">
              {downloadLinks.length} {isRtl ? 'روابط مضافة' : 'link(s) added'}
            </span>
          </div>

          {/* Form to add a download link with 3 fields */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div className="md:col-span-3">
              <label className="block text-[10px] text-slate-400 font-mono mb-1">{isRtl ? 'اسم الرابط' : 'Link Label'}</label>
              <input
                type="text"
                value={newLinkLabel}
                onChange={(e) => setNewLinkLabel(e.target.value)}
                placeholder={t.downloadLinkLabel}
                className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-emerald-500 w-full"
              />
            </div>
            <div className="md:col-span-4">
              <label className="block text-[10px] text-slate-400 font-mono mb-1">{isRtl ? 'الرابط' : 'URL'}</label>
              <input
                type="url"
                value={newLinkUrl}
                onChange={(e) => setNewLinkUrl(e.target.value)}
                placeholder={t.downloadLinkUrl + " (https://...)"}
                className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-emerald-500 w-full"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-[10px] text-slate-400 font-mono mb-1">{isRtl ? 'ملاحظات' : 'Notes'}</label>
              <input
                type="text"
                value={newLinkNotes}
                onChange={(e) => setNewLinkNotes(e.target.value)}
                placeholder={t.downloadLinkNotes}
                className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-emerald-500 w-full"
              />
            </div>
            <div className="md:col-span-2 flex items-end">
              <button
                type="button"
                onClick={handleAddDownloadLink}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-sora text-xs font-bold rounded-lg py-2 flex items-center justify-center gap-1 transition-colors h-[34px]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addDownloadLink}</span>
              </button>
            </div>
          </div>

          {/* List of added download links */}
          {downloadLinks.length > 0 && (
            <div className="flex flex-col gap-2 mt-1">
              {downloadLinks.map((link, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-950 border border-slate-800/80 rounded-lg p-2.5 text-xs gap-2">
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-[10px] shrink-0 font-bold">
                      {idx + 1}
                    </span>
                    <span className="font-sora font-semibold text-white truncate max-w-[150px]">
                      {link.label || `Download Link ${idx + 1}`}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 truncate max-w-xs underline">
                      {link.url}
                    </span>
                    {link.notes && (
                      <span className="text-[10px] font-sans bg-slate-900 border border-slate-800 text-amber-300 px-2 py-0.5 rounded">
                        📝 {link.notes}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveDownloadLink(idx)}
                    className="text-slate-500 hover:text-rose-400 p-1 transition-colors self-end sm:self-center"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Action Footer */}
      <div className="flex justify-end items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 font-sora text-xs font-bold transition-all"
        >
          {t.cancel}
        </button>
        <button
          type="submit"
          className="btn-primary px-7 py-2.5 rounded-lg text-white font-sora text-xs font-bold flex items-center gap-2 shadow-sm"
        >
          <Save className="w-4 h-4" />
          <span>{t.saveChanges}</span>
        </button>
      </div>
    </form>
  );
};

