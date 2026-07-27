import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Shield } from 'lucide-react';
import logoImg from '../assets/images/ideagames_logo_1785099036776.jpg';

interface SplashScreenProps {
  onFinish: () => void;
  lang?: 'ar' | 'en';
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish, lang = 'ar' }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Progress counter animation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        onFinish();
      }, 700);
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onFinish]);

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(() => {
      onFinish();
    }, 400);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="splash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onClick={handleSkip}
          className="fixed inset-0 z-[9999] bg-[#030712] flex flex-col items-center justify-between p-8 select-none overflow-hidden cursor-pointer"
        >
          {/* Ambient Luxurious Background Lights */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/20 via-amber-500/10 to-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] bg-blue-500/15 rounded-full blur-[90px]" />
            <div className="absolute bottom-1/4 right-1/3 w-[350px] h-[350px] bg-amber-500/15 rounded-full blur-[100px]" />
            {/* Geometric Grid Texture */}
            <div 
              className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]" 
            />
          </div>

          {/* Top Tagline */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-amber-500/30 backdrop-blur-md shadow-2xl z-10"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="text-[11px] font-mono tracking-widest text-amber-300 font-semibold uppercase">
              {lang === 'ar' ? 'منصة الألعاب الفاخرة المعتمدة' : 'ULTIMATE GAMING EXPERIENCE'}
            </span>
          </motion.div>

          {/* Center Logo & Branding */}
          <div className="flex flex-col items-center justify-center gap-6 z-10 my-auto text-center">
            {/* Logo Frame */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0, rotate: -5 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              {/* Outer Golden/Cyan Glowing Ring */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-amber-500 via-blue-500 to-amber-400 opacity-75 blur-xl group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt" />
              
              <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-3xl p-1 bg-slate-950 border border-amber-500/40 shadow-2xl overflow-hidden flex items-center justify-center">
                {logoImg ? (
                  <img 
                    src={logoImg} 
                    alt="IDEAGAMES Logo" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-2xl shadow-inner transform transition-transform duration-700 hover:scale-105"
                  />
                ) : null}
              </div>
            </motion.div>

            {/* Brand Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col items-center gap-2"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-wider font-sora text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-blue-400 drop-shadow-lg">
                IDEAGAMES
              </h1>
            </motion.div>
          </div>

          {/* Bottom Loading Progress & Footer */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="w-full max-w-xs flex flex-col items-center gap-3 z-10"
          >
            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-slate-900 rounded-full border border-slate-800 overflow-hidden relative shadow-inner">
              <motion.div 
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-amber-400 rounded-full shadow-[0_0_12px_rgba(245,158,11,0.8)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>

            <div className="w-full flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-amber-500" />
                <span>{lang === 'ar' ? 'جاري تحميل النظام' : 'LOADING SYSTEM'}</span>
              </span>
              <span className="text-amber-400 font-bold">{progress}%</span>
            </div>

            <p className="text-[10px] text-slate-600 font-mono mt-1">
              {lang === 'ar' ? 'انقر في أي مكان للتخطي' : 'Click anywhere to skip'}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
