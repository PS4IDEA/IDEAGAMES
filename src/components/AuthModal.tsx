import React, { useState } from 'react';
import { X, LogIn, LogOut, User as UserIcon, Mail, Lock, ShieldCheck, AlertCircle } from 'lucide-react';
import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  User 
} from '../lib/firebase';
import { Language } from '../types';
import { translations } from '../data/translations';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  lang: Language;
  theme?: 'dark' | 'light';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  user,
  lang,
  theme = 'dark'
}) => {
  if (!isOpen) return null;

  const t = translations[lang];
  const isRtl = lang === 'ar';
  const isLight = theme === 'light';

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [unauthorizedDomain, setUnauthorizedDomain] = useState<boolean>(false);

  const handleAuthError = (err: any) => {
    console.error(err);
    if (err.code === 'auth/unauthorized-domain' || err.message?.includes('unauthorized-domain')) {
      setUnauthorizedDomain(true);
      setErrorMsg(
        isRtl 
          ? `النطاق الحالية غير مصرح بها في مشروع Firebase الخاص بك (ideagames-de707).`
          : `Current domain is not authorized in your Firebase Project (ideagames-de707).`
      );
    } else if (err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
      setErrorMsg(isRtl ? 'بيانات الدخول غير صحيحة' : 'Invalid email or password');
    } else if (err.code === 'auth/email-already-in-use') {
      setErrorMsg(isRtl ? 'البريد الإلكتروني مستخدم بالفعل' : 'Email is already in use');
    } else if (err.code === 'auth/weak-password') {
      setErrorMsg(isRtl ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'Password must be at least 6 characters');
    } else {
      setErrorMsg(err.message || 'Authentication error');
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      setErrorMsg(null);
      setUnauthorizedDomain(false);
      await signInWithPopup(auth, googleProvider);
      onClose();
    } catch (err: any) {
      handleAuthError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    try {
      setLoading(true);
      setErrorMsg(null);
      setUnauthorizedDomain(false);
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onClose();
    } catch (err: any) {
      handleAuthError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-fadeIn ${
      isLight ? 'bg-slate-900/40' : 'bg-slate-950/80'
    }`}>
      <div 
        className={`border w-full max-w-md rounded-2xl p-6 shadow-2xl relative flex flex-col gap-5 ${
          isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'
        }`}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className={`absolute top-4 left-4 rtl:left-auto rtl:right-4 p-1 rounded-lg transition-colors ${
            isLight ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-100' : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className={`flex items-center gap-3 border-b pb-4 ${
          isLight ? 'border-slate-200' : 'border-slate-800'
        }`}>
          <div className={`w-10 h-10 border rounded-xl flex items-center justify-center ${
            isLight ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-blue-600/20 border-blue-500/30 text-blue-400'
          }`}>
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className={`font-sora text-base font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
              {user ? (t.userProfile || 'الملف الشخصي') : (t.login || 'تسجيل الدخول')}
            </h2>
            <p className={`font-mono text-xs flex items-center gap-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
              <span>{t.firebaseDatabaseConnected || 'Firebase Database Connected'}</span>
            </p>
          </div>
        </div>

        {/* Logged in state */}
        {user ? (
          <div className="flex flex-col gap-5 py-2">
            <div className={`flex items-center gap-4 border rounded-xl p-4 ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'
            }`}>
              {user.photoURL ? (
                <img src={user.photoURL} alt="Avatar" className={`w-12 h-12 rounded-full border ${isLight ? 'border-blue-200' : 'border-blue-500/40'}`} />
              ) : (
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                  {user.email?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}
              <div className="flex flex-col overflow-hidden">
                <span className={`font-sora text-sm font-bold truncate ${isLight ? 'text-slate-900' : 'text-white'}`}>
                  {user.displayName || (isRtl ? 'مستخدم Firebase' : 'Firebase User')}
                </span>
                <span className={`font-mono text-xs truncate ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  {user.email}
                </span>
              </div>
            </div>

            <button
              onClick={handleSignOut}
              className={`w-full py-3 border rounded-xl font-sora text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                isLight ? 'bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200' : 'bg-rose-600/20 hover:bg-rose-600/30 text-rose-400 border-rose-500/30'
              }`}
            >
              <LogOut className="w-4 h-4" />
              <span>{t.logout || 'تسجيل الخروج'}</span>
            </button>
          </div>
        ) : (
          /* Auth Form */
          <div className="flex flex-col gap-4">
            {errorMsg && (
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-3 rounded-xl text-xs font-sora flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span>{errorMsg}</span>
                  {unauthorizedDomain && (
                    <div className="mt-2 p-2.5 bg-slate-950 border border-slate-800 rounded-lg text-[11px] text-slate-300 space-y-1.5 font-sans">
                      <p className="font-semibold text-amber-400">
                        {isRtl ? '💡 خطوات الحل في Firebase Console:' : '💡 Fix Steps in Firebase Console:'}
                      </p>
                      <ol className="list-decimal list-inside space-y-1 text-slate-400">
                        <li>{isRtl ? 'افتح Firebase Console ثم اختر مشروعك (ideagames-de707)' : 'Open Firebase Console and select ideagames-de707'}</li>
                        <li>{isRtl ? 'اذهب إلى Authentication ➔ Settings ➔ Authorized domains' : 'Go to Authentication ➔ Settings ➔ Authorized domains'}</li>
                        <li>{isRtl ? 'اضغط إضافة نطاق (Add domain) وأضف النطاقات التالية:' : 'Click Add domain and add:'}</li>
                      </ol>
                      <div className="bg-slate-900 p-2 rounded border border-slate-800 font-mono text-[10px] text-emerald-400 space-y-0.5">
                        <div>• run.app</div>
                        <div>• ideagames89.com</div>
                        <div>• www.ideagames89.com</div>
                        <div>• {typeof window !== 'undefined' ? window.location.hostname : ''}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Google Login Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full py-3 bg-white hover:bg-slate-100 text-slate-900 font-sora text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99]"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>{t.signInWithGoogle || 'تسجيل الدخول باستخدام جوجل'}</span>
            </button>

            <div className="flex items-center my-1 gap-3">
              <div className="flex-1 h-px bg-slate-800"></div>
              <span className="font-mono text-[11px] text-slate-500 uppercase">OR</span>
              <div className="flex-1 h-px bg-slate-800"></div>
            </div>

            {/* Email Form */}
            <form onSubmit={handleEmailAuth} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className={`font-mono text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  {t.email || 'البريد الإلكتروني'}
                </label>
                <div className="relative flex items-center">
                  <Mail className={`w-4 h-4 absolute left-3 rtl:left-auto rtl:right-3 ${isLight ? 'text-slate-400' : 'text-slate-500'}`} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@domain.com"
                    className={`w-full border rounded-xl pl-9 rtl:pl-3 rtl:pr-9 py-2.5 text-xs outline-none focus:border-blue-500 transition-colors ${
                      isLight 
                        ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400' 
                        : 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500'
                    }`}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className={`font-mono text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  {t.password || 'كلمة المرور'}
                </label>
                <div className="relative flex items-center">
                  <Lock className={`w-4 h-4 absolute left-3 rtl:left-auto rtl:right-3 ${isLight ? 'text-slate-400' : 'text-slate-500'}`} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full border rounded-xl pl-9 rtl:pl-3 rtl:pr-9 py-2.5 text-xs outline-none focus:border-blue-500 transition-colors ${
                      isLight 
                        ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400' 
                        : 'bg-slate-950 border-slate-800 text-white placeholder:text-slate-500'
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-sora text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md mt-2"
              >
                <LogIn className="w-4 h-4" />
                <span>
                  {isRegister 
                    ? (t.registerWithEmail || 'إنشاء حساب جديد') 
                    : (t.signInWithEmail || 'تسجيل الدخول بالبريد الإلكتروني')}
                </span>
              </button>
            </form>

            <div className="text-center mt-2">
              <button
                type="button"
                onClick={() => { setIsRegister(!isRegister); setErrorMsg(null); }}
                className={`font-sora text-xs hover:underline ${
                  isLight ? 'text-blue-600' : 'text-blue-400'
                }`}
              >
                {isRegister 
                  ? (isRtl ? 'لديك حساب بالفعل؟ سجل دخولك' : 'Already have an account? Sign in')
                  : (isRtl ? 'ليس لديك حساب؟ أنشئ حساباً جديداً' : 'Need an account? Register now')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
