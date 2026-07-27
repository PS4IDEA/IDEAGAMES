import React from 'react';
import { Language } from '../types';

interface ContactPageProps {
  lang: Language;
  theme: 'dark' | 'light';
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang, theme }) => {
  const isLight = theme === 'light';

  const content = {
    en: {
      title: 'Contact Us',
      subtitle: 'Get in touch with the IDEAGAMES team',
      form: {
        name: 'Full Name',
        email: 'Email Address',
        subject: 'Subject',
        message: 'Your Message',
        submit: 'Send Message'
      },
      info: {
        title: 'Contact Information',
        email: 'support@ideagames.com',
        address: '123 Gaming Street, Digital City',
        social: 'Follow us on social media'
      }
    },
    ar: {
      title: 'اتصل بنا',
      subtitle: 'تواصل مع فريق IDEAGAMES',
      form: {
        name: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        subject: 'الموضوع',
        message: 'رسالتك',
        submit: 'إرسال الرسالة'
      },
      info: {
        title: 'معلومات الاتصال',
        email: 'support@ideagames.com',
        address: '123 شارع الألعاب، المدينة الرقمية',
        social: 'تابعنا على وسائل التواصل الاجتماعي'
      }
    }
  };

  const t = content[lang];

  return (
    <div className={`min-h-screen py-32 px-6 md:px-16 flex justify-center ${isLight ? 'bg-slate-50 text-slate-900' : 'bg-[#0f172a] text-slate-200'}`}>
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-sora mb-4">{t.title}</h1>
          <p className={`text-xl font-medium ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{t.subtitle}</p>
        </div>

        {/* Contact Form */}
        <div className={`p-8 rounded-2xl ${isLight ? 'bg-white shadow-sm border border-slate-200' : 'bg-slate-900 border border-slate-800'}`}>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className={`block mb-2 text-sm font-medium ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>{t.form.name}</label>
              <input 
                type="text" 
                className={`w-full px-4 py-3 rounded-xl border outline-none transition-colors ${
                  isLight 
                    ? 'bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500' 
                    : 'bg-slate-800 border-slate-700 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                }`}
                placeholder={t.form.name}
              />
            </div>
            
            <div>
              <label className={`block mb-2 text-sm font-medium ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>{t.form.email}</label>
              <input 
                type="email" 
                className={`w-full px-4 py-3 rounded-xl border outline-none transition-colors ${
                  isLight 
                    ? 'bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500' 
                    : 'bg-slate-800 border-slate-700 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                }`}
                placeholder="name@example.com"
              />
            </div>

            <div>
              <label className={`block mb-2 text-sm font-medium ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>{t.form.subject}</label>
              <input 
                type="text" 
                className={`w-full px-4 py-3 rounded-xl border outline-none transition-colors ${
                  isLight 
                    ? 'bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500' 
                    : 'bg-slate-800 border-slate-700 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                }`}
                placeholder={t.form.subject}
              />
            </div>

            <div>
              <label className={`block mb-2 text-sm font-medium ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>{t.form.message}</label>
              <textarea 
                rows={5}
                className={`w-full px-4 py-3 rounded-xl border outline-none transition-colors resize-none ${
                  isLight 
                    ? 'bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500' 
                    : 'bg-slate-800 border-slate-700 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                }`}
                placeholder={t.form.message}
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors cursor-pointer"
            >
              {t.form.submit}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
