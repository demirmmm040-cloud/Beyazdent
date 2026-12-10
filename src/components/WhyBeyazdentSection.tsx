import React from 'react';
import { useTranslation } from 'react-i18next';
import { Reveal } from './Reveal';

export const WhyBeyazdentSection: React.FC = () => {
  const { t } = useTranslation();

  const items = t('why.items', {
    returnObjects: true,
  }) as { title: string; description: string }[];

  return (
    <section
      aria-labelledby="neden-beyazdent-baslik"
      className="bg-white py-20 md:py-28 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.14em] rtl:tracking-normal uppercase text-[#0D9488] mb-3">
              {t('why.kicker')}
            </p>
            <h2
              id="neden-beyazdent-baslik"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3B49] text-balance leading-[1.15]"
            >
              {t('why.title')}
            </h2>
            <p className="mt-5 text-base text-slate-600 leading-relaxed">
              {t('why.subtitle')}
            </p>
            <div className="mt-8 pt-6 border-t border-slate-200 flex items-center gap-6 text-sm text-slate-600">
              <div>
                <span className="block font-display text-2xl font-extrabold text-[#0B3B49] tabular-nums">
                  {t('why.stats.treatmentsCount')}
                </span>
                <span>{t('why.stats.treatmentsLabel')}</span>
              </div>
              <div className="h-10 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <span className="block font-display text-2xl font-extrabold text-[#0B3B49] tabular-nums">
                  {t('why.stats.doctorsCount')}
                </span>
                <span>{t('why.stats.doctorsLabel')}</span>
              </div>
              <div className="h-10 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <span className="block font-display text-2xl font-extrabold text-[#0B3B49]">
                  {t('why.stats.locationTitle')}
                </span>
                <span>{t('why.stats.locationLabel')}</span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {items.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-[#F8FAFB] p-6 sm:p-7 transition-colors duration-200 hover:border-[#0D9488]/40 hover:bg-white">
                  <span className="inline-block font-display text-sm font-bold text-[#0D9488] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#0B3B49] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
