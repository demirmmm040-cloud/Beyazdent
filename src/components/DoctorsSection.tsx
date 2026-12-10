import React, { useState } from 'react';
import { Calendar, Camera } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { DOCTORS } from '../data/clinicData';
import { Reveal } from './Reveal';

export const DoctorsSection: React.FC = () => {
  const { t } = useTranslation();
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  return (
    <section
      id="hekimlerimiz"
      aria-labelledby="hekimlerimiz-baslik"
      className="bg-white py-20 md:py-28 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] rtl:tracking-normal uppercase text-[#0D9488] mb-3">
                {t('doctors.kicker')}
              </p>
              <h2
                id="hekimlerimiz-baslik"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3B49] text-balance"
              >
                {t('doctors.title')}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              {t('doctors.subtitle')}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {DOCTORS.map((doctor, index) => {
            const hasPhoto = Boolean(doctor.photoUrl) && !failedPhotos[doctor.id];
            const docTitle = t(`doctors.items.${doctor.id}.title`);
            const docBio = t(`doctors.items.${doctor.id}.bio`);

            return (
              <Reveal key={doctor.id} delayMs={index * 120}>
                <article className="group flex flex-col sm:flex-row gap-7 lg:gap-8 items-stretch rounded-2xl border border-slate-200/90 bg-[#F8FAFB] p-5 sm:p-7 transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(11,59,73,0.08)]">
                  {/* Large Portrait Area */}
                  <div className="relative w-full sm:w-[44%] shrink-0 aspect-[4/5] rounded-xl overflow-hidden bg-gradient-to-br from-[#0B3B49] via-[#0F4C5C] to-[#082B36]">
                    {hasPhoto ? (
                      <img
                        src={doctor.photoUrl}
                        alt={`${doctor.name} - ${docTitle}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedPhotos((prev) => ({
                            ...prev,
                            [doctor.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="relative h-full w-full flex flex-col justify-between p-6 text-white">
                        <div
                          className="absolute inset-0 opacity-15"
                          style={{
                            backgroundImage:
                              'radial-gradient(circle at 80% 20%, rgba(94,234,212,0.45), transparent 55%)',
                          }}
                          aria-hidden="true"
                        />
                        <div className="relative z-10 flex items-center justify-between text-xs text-white/65">
                          <span>BEYAZDENT</span>
                          <span className="tabular-nums">0{index + 1}</span>
                        </div>

                        <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center">
                          <div
                            dir="ltr"
                            className="flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm font-display text-3xl font-bold tracking-tight text-white"
                          >
                            {doctor.initials}
                          </div>
                          <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#5EEAD4]">
                            <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t('doctors.portraitLabel')}</span>
                          </p>
                        </div>

                        <div className="relative z-10 border-t border-white/15 pt-3">
                          <p className="text-xs text-white/75">{docTitle}</p>
                          <p className="font-display text-sm font-bold text-white">
                            {doctor.name}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Structured Editable Profile Info */}
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] rtl:tracking-normal text-[#0D9488]">
                        {docTitle}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-extrabold text-[#0B3B49] tracking-tight">
                        {doctor.name}
                      </h3>

                      <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {docBio}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                      <a
                        href="#randevu"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3B49] hover:text-[#0D9488] transition-colors"
                      >
                        <Calendar className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
                        <span>{t('doctors.bookBtn')}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
