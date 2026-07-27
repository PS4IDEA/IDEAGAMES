import React, { useState } from 'react';
import { Plus, Trash2, AppWindow, ExternalLink, Edit2, Link as LinkIcon, Check, Copy } from 'lucide-react';
import { AppPortfolioItem, Language } from '../../types';
import { translations } from '../../data/translations';

interface AppsManagerProps {
  apps: AppPortfolioItem[];
  lang: Language;
  onAddApp: (app: Omit<AppPortfolioItem, 'id'>) => void;
  onDeleteApp: (id: string) => void;
  onUpdateApp?: (app: AppPortfolioItem) => void;
}

export const AppsManager: React.FC<AppsManagerProps> = ({
  apps,
  lang,
  onAddApp,
  onDeleteApp,
  onUpdateApp
}) => {
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [version, setVersion] = useState('V 1.0');
  const [icon, setIcon] = useState('download');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [descEn, setDescEn] = useState('');
  const [descAr, setDescAr] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setVersion('V 1.0');
    setIcon('download');
    setDownloadUrl('');
    setDescEn('');
    setDescAr('');
  };

  const handleStartEdit = (app: AppPortfolioItem) => {
    setEditingId(app.id);
    setName(app.name);
    setVersion(app.version || 'V 1.0');
    setIcon(app.icon || 'download');
    setDownloadUrl(app.downloadUrl || '');
    setDescEn(app.description.en || '');
    setDescAr(app.description.ar || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const finalUrl = downloadUrl.trim() || '#';

    if (editingId && onUpdateApp) {
      onUpdateApp({
        id: editingId,
        name: name.trim(),
        version: version.trim() || 'V 1.0',
        icon: icon.trim() || 'download',
        description: { en: descEn, ar: descAr },
        downloadUrl: finalUrl
      });
    } else {
      onAddApp({
        name: name.trim(),
        version: version.trim() || 'V 1.0',
        icon: icon.trim() || 'download',
        description: { en: descEn, ar: descAr },
        downloadUrl: finalUrl
      });
    }

    resetForm();
  };

  const handleCopyLink = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      <div>
        <h1 className="font-sora text-xl font-bold text-white flex items-center gap-2">
          <AppWindow className="w-5 h-5 text-blue-400" />
          <span>{isRtl ? 'إدارة التطبيقات والأدوات' : 'Apps & Tools Manager'}</span>
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          {isRtl 
            ? 'قم بإضافة وتعديل أدوات الألعاب، برامج التسريع، وروابط التحميل المباشرة التي تظهر في الواجهة الرئيسية.'
            : 'Add and manage custom gaming tools, boosters, and direct download links featured on the home page.'}
        </p>
      </div>

      {/* App Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900 rounded-xl p-5 flex flex-col gap-4 border border-slate-800 shadow-sm">
        <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
          <h2 className="font-sora text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2">
            <AppWindow className="w-4 h-4 text-emerald-400" />
            <span>{editingId ? (isRtl ? 'تعديل التطبيق' : 'Edit App') : (isRtl ? 'إضافة تطبيق جديد' : 'Add New App')}</span>
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-slate-400 hover:text-white underline font-mono"
            >
              {isRtl ? 'إلغاء التعديل' : 'Cancel Edit'}
            </button>
          )}
        </div>

        {/* Row 1: Name, Version, Icon */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-sora text-slate-400 mb-1">
              {isRtl ? 'اسم التطبيق:' : 'App Name:'}
            </label>
            <input
              type="text"
              required
              placeholder={isRtl ? 'مثال: IdeaGames Patch Installer' : 'e.g. IdeaGames Patch Installer'}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-sora text-slate-400 mb-1">
              {isRtl ? 'الإصدار:' : 'Version:'}
            </label>
            <input
              type="text"
              placeholder="e.g. V 2.1.0"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors font-mono"
            />
          </div>

          <div>
            <label className="block text-[11px] font-sora text-slate-400 mb-1">
              {isRtl ? 'اسم الأيقونة (Material Icon):' : 'Material Icon Name:'}
            </label>
            <input
              type="text"
              placeholder="e.g. download, speed, layers, terminal"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Row 2: Direct Download Link */}
        <div>
          <label className="block text-[11px] font-sora text-blue-400 font-semibold mb-1 flex items-center gap-1.5">
            <LinkIcon className="w-3.5 h-3.5" />
            <span>{isRtl ? 'رابط التحميل المباشر للتطبيق (Download Link):' : 'Direct App Download Link:'}</span>
          </label>
          <input
            type="url"
            placeholder={isRtl ? 'https://mega.nz/file/...' : 'https://example.com/download/app.exe'}
            value={downloadUrl}
            onChange={(e) => setDownloadUrl(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500 transition-colors font-mono dir-ltr"
          />
          <p className="text-[10px] text-slate-500 mt-1">
            {isRtl ? 'أدخل رابط ميجا أو ميديافاير أو غوغل درايف ليتيح للمستخدمين التحميل مباشرة.' : 'Provide a direct link (Mega, MediaFire, Google Drive, etc.) for user downloads.'}
          </p>
        </div>

        {/* Row 3: Descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-sora text-slate-400 mb-1">
              {isRtl ? 'الوصف بالإنجليزية:' : 'English Description:'}
            </label>
            <textarea
              rows={2}
              placeholder="Automated installer tool for gaming patches..."
              value={descEn}
              onChange={(e) => setDescEn(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white outline-none focus:border-blue-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-sora text-slate-400 mb-1">
              {isRtl ? 'الوصف بالعربية:' : 'Arabic Description:'}
            </label>
            <textarea
              rows={2}
              dir="rtl"
              placeholder="الأداة الرسمية لتثبيت باتشات الألعاب تلقائياً..."
              value={descAr}
              onChange={(e) => setDescAr(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white outline-none focus:border-blue-500 transition-colors resize-none font-tajawal"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-primary py-2 px-5 rounded-lg font-sora text-xs font-bold text-white flex items-center justify-center gap-2 self-end shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>{editingId ? (isRtl ? 'تحديث التطبيق' : 'Update App') : (isRtl ? 'إضافة التطبيق' : 'Add App')}</span>
        </button>
      </form>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {apps.map((app) => (
          <div key={app.id} className="bg-slate-900 rounded-xl p-5 flex flex-col justify-between border border-slate-800 shadow-sm relative group hover:border-slate-700 transition-colors">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <span className="material-symbols-outlined text-2xl">{app.icon || 'download'}</span>
              </div>
              <span className="font-mono text-[10px] text-slate-300 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-md">
                {app.version}
              </span>
            </div>

            <div className="my-3">
              <h3 className="font-sora text-sm font-bold text-white">{app.name}</h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                {isRtl && app.description.ar ? app.description.ar : app.description.en}
              </p>
            </div>

            {/* Download Link Preview */}
            <div className="bg-slate-950 p-2 rounded-lg border border-slate-800/80 my-2 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="truncate max-w-[180px] text-blue-400">
                {app.downloadUrl && app.downloadUrl !== '#' ? app.downloadUrl : (isRtl ? 'بدون رابط' : 'No link set')}
              </span>
              {app.downloadUrl && app.downloadUrl !== '#' && (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleCopyLink(app.id, app.downloadUrl)}
                    title={isRtl ? 'نسخ الرابط' : 'Copy link'}
                    className="p-1 hover:text-white transition-colors"
                  >
                    {copiedId === app.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <a
                    href={app.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 hover:text-white transition-colors text-blue-400"
                    title={isRtl ? 'فتح الرابط' : 'Open link'}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-800/80">
              <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                {isRtl ? 'نشط' : 'Active'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleStartEdit(app)}
                  className="text-slate-400 hover:text-blue-400 p-1.5 rounded hover:bg-slate-800 transition-colors flex items-center gap-1 text-[11px] font-sora"
                  title={isRtl ? 'تعديل' : 'Edit'}
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onDeleteApp(app.id)}
                  className="text-rose-400 hover:text-rose-300 p-1.5 rounded hover:bg-slate-800 transition-colors"
                  title={isRtl ? 'حذف' : 'Delete'}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

