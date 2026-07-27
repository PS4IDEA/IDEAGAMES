import React from 'react';
import { Language } from '../types';

interface PrivacyPageProps {
  lang: Language;
  theme: 'dark' | 'light';
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ lang, theme }) => {
  const isLight = theme === 'light';

  const content = {
    en: {
      title: 'Privacy Policy',
      lastUpdated: 'Last Updated: August 2024',
      sections: [
        {
          title: '1. Introduction',
          body: 'Welcome to IDEAGAMES. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.'
        },
        {
          title: '2. Data We Collect',
          body: 'We may collect, use, store and transfer different kinds of personal data about you, including Identity Data (first name, last name), Contact Data (email address), and Usage Data (information about how you use our website, products and services).'
        },
        {
          title: '3. How We Use Your Data',
          body: 'We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances: Where we need to perform the contract we are about to enter into or have entered into with you, and where it is necessary for our legitimate interests.'
        },
        {
          title: '4. Third-Party Services and Ads',
          body: 'We may use third-party advertising companies, such as Google AdSense, to serve ads when you visit our website. These companies may use information (not including your name, address, email address, or telephone number) about your visits to this and other websites in order to provide advertisements about goods and services of interest to you. Google uses the DoubleClick cookie to serve interest-based advertising.'
        },
        {
          title: '5. Data Security',
          body: 'We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.'
        }
      ]
    },
    ar: {
      title: 'سياسة الخصوصية',
      lastUpdated: 'آخر تحديث: أغسطس 2024',
      sections: [
        {
          title: '1. مقدمة',
          body: 'مرحباً بكم في IDEAGAMES. نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. ستعلمك سياسة الخصوصية هذه بكيفية تعاملنا مع بياناتك الشخصية عند زيارتك لموقعنا وتخبرك بحقوق الخصوصية الخاصة بك وكيف يحميك القانون.'
        },
        {
          title: '2. البيانات التي نجمعها',
          body: 'قد نقوم بجمع واستخدام وتخزين ونقل أنواع مختلفة من البيانات الشخصية عنك، بما في ذلك بيانات الهوية (الاسم الأول، اسم العائلة)، وبيانات الاتصال (عنوان البريد الإلكتروني)، وبيانات الاستخدام (معلومات حول كيفية استخدامك لموقعنا ومنتجاتنا وخدماتنا).'
        },
        {
          title: '3. كيف نستخدم بياناتك',
          body: 'سنستخدم بياناتك الشخصية فقط عندما يسمح لنا القانون بذلك. في أغلب الأحيان، سنستخدم بياناتك الشخصية في الظروف التالية: حيث نحتاج إلى تنفيذ العقد الذي نحن على وشك إبرامه أو أبرمناه معك، وحيث يكون ذلك ضروريًا لمصالحنا المشروعة.'
        },
        {
          title: '4. خدمات الطرف الثالث والإعلانات',
          body: 'قد نستخدم شركات إعلانات خارجية، مثل Google AdSense، لتقديم إعلانات عند زيارتك لموقعنا. قد تستخدم هذه الشركات معلومات (لا تشمل اسمك أو عنوانك أو عنوان بريدك الإلكتروني أو رقم هاتفك) حول زياراتك لهذا الموقع ومواقع الويب الأخرى من أجل تقديم إعلانات حول السلع والخدمات التي تهمك. تستخدم جوجل ملفات تعريف الارتباط DoubleClick لتقديم إعلانات قائمة على الاهتمامات.'
        },
        {
          title: '5. أمن البيانات',
          body: 'لقد وضعنا تدابير أمنية مناسبة لمنع فقدان بياناتك الشخصية عن طريق الخطأ أو استخدامها أو الوصول إليها بطريقة غير مصرح بها أو تغييرها أو الكشف عنها.'
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <div className={`min-h-screen py-32 px-6 md:px-16 flex justify-center ${isLight ? 'bg-slate-50 text-slate-900' : 'bg-[#0f172a] text-slate-200'}`}>
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl md:text-5xl font-bold font-sora mb-4">{t.title}</h1>
        <p className={`text-sm mb-12 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{t.lastUpdated}</p>

        <div className="space-y-10">
          {t.sections.map((section, index) => (
            <section key={index}>
              <h2 className="text-2xl font-bold font-sora mb-4 text-blue-600">{section.title}</h2>
              <p className={`leading-relaxed text-lg ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
