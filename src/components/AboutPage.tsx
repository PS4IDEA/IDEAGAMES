import React from 'react';
import { Language } from '../types';

interface AboutPageProps {
  lang: Language;
  theme: 'dark' | 'light';
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, theme }) => {
  const isLight = theme === 'light';

  const content = {
    en: {
      title: 'About IDEAGAMES',
      subtitle: 'Your Ultimate Destination for Gaming Excellence',
      sections: [
        {
          title: 'Our Mission',
          body: 'At IDEAGAMES, our mission is to provide gamers worldwide with the highest quality gaming experiences, updates, and patches. We strive to create a community where passion for gaming meets technical excellence.'
        },
        {
          title: 'Who We Are',
          body: 'We are a team of dedicated gamers, developers, and creators who understand what makes a game truly great. With years of experience in the gaming industry, we curate, review, and offer the best content for platforms ranging from PS5 to PC.'
        },
        {
          title: 'What We Offer',
          body: 'From the latest next-gen releases to comprehensive PES patches, IDEAGAMES is your one-stop hub. We not only provide direct downloads and reviews but also host a vibrant YouTube channel with over 150K subscribers where we share gameplay, tutorials, and gaming news.'
        },
        {
          title: 'Our Vision',
          body: 'We envision a future where gaming is accessible, immersive, and community-driven. Through IDEAGAMES, we aim to bridge the gap between developers and players, fostering a trusted platform for all your gaming needs.'
        }
      ]
    },
    ar: {
      title: 'من نحن - IDEAGAMES',
      subtitle: 'وجهتك الأولى للتميز في عالم الألعاب',
      sections: [
        {
          title: 'مهمتنا',
          body: 'في IDEAGAMES، مهمتنا هي تزويد اللاعبين حول العالم بأعلى جودة من تجارب الألعاب والتحديثات والباتشات. نسعى جاهدين لإنشاء مجتمع يلتقي فيه الشغف بالألعاب بالتميز التقني.'
        },
        {
          title: 'من نحن',
          body: 'نحن فريق من اللاعبين والمطورين والمبدعين المتفانين الذين يدركون ما يجعل اللعبة رائعة حقًا. مع سنوات من الخبرة في صناعة الألعاب، نقوم برعاية ومراجعة وتقديم أفضل محتوى للمنصات التي تتراوح من PS5 إلى أجهزة الكمبيوتر.'
        },
        {
          title: 'ماذا نقدم',
          body: 'من أحدث إصدارات الجيل الجديد إلى باتشات ألعاب كرة القدم (PES) الشاملة، تعتبر IDEAGAMES مركزك الشامل. نحن لا نقدم فقط تنزيلات مباشرة ومراجعات، بل ندير أيضًا قناة نابضة بالحياة على يوتيوب تضم أكثر من 150 ألف مشترك حيث نشارك أسلوب اللعب والبرامج التعليمية وأخبار الألعاب.'
        },
        {
          title: 'رؤيتنا',
          body: 'نتصور مستقبلاً تكون فيه الألعاب سهلة الوصول وغامرة وموجهة نحو المجتمع. من خلال IDEAGAMES، نهدف إلى سد الفجوة بين المطورين واللاعبين، وتعزيز منصة موثوقة لجميع احتياجات الألعاب الخاصة بك.'
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <div className={`min-h-screen py-32 px-6 md:px-16 flex justify-center ${isLight ? 'bg-slate-50 text-slate-900' : 'bg-[#0f172a] text-slate-200'}`}>
      <div className="max-w-4xl w-full text-center md:text-start">
        <h1 className="text-4xl md:text-5xl font-bold font-sora mb-4">{t.title}</h1>
        <p className={`text-xl mb-12 font-medium ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{t.subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-start">
          {t.sections.map((section, index) => (
            <section key={index} className={`p-8 rounded-2xl ${isLight ? 'bg-white shadow-sm border border-slate-200' : 'bg-slate-900 border border-slate-800'}`}>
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
