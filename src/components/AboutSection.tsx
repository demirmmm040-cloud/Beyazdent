import React, { useState } from 'react';
import { HeartHandshake, ShieldCheck, UserCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CLINIC_IMAGES } from '../data/clinicData';
import { Reveal } from './Reveal';

const PILLAR_ICONS = [UserCheck, HeartHandshake, ShieldCheck];

export const AboutSection: React.FC = () => {
  const { t } = useTranslation();
  const [imgError, setImgError] = useState(false);

  const pillars = t('about.pillars', {
    returnObjects: true,
  }) as { title: string; description: string }[];

  return (
    <section
      id="hakkimizda"
      aria-labelledby="hakkimizda-baslik"
      className="bg-[#F8FAFB] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left/Start: Real Clinic Interior Image */}
          <Reveal className="lg:col-span-6">
            <div className="relative h-full min-h-[380px] lg:min-h-[540px] rounded-2xl overflow-hidden bg-[#0B3B49] group">
              {!imgError ? (
                <img
                  src={CLINIC_IMAGES.lobbyEntrance}
                  alt={t('about.imageAlt')}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#0B3B49] to-[#0D9488]" />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#06222B]/80 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] rtl:tracking-normal text-[#5EEAD4]">
                    {t('about.locationTag')}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    {t('about.imageCaption')}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right/End: Editorial Copy & Three Pillars */}
          <Reveal delayMs={120} className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.14em] rtl:tracking-normal uppercase text-[#0D9488] mb-3">
              {t('about.kicker')}
            </p>
            <h2
              id="hakkimizda-baslik"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3B49] text-balance leading-[1.15]"
            >
              {t('about.title')}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              {t('about.description')}
            </p>

            <div className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200">
              {pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx] || UserCheck;
                return (
                  <div
                    key={pillar.title}
                    className="py-5 flex items-start gap-4 group"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F8] text-[#0B3B49] group-hover:bg-[#0D9488] group-hover:text-white transition-colors duration-200">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#0B3B49]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
