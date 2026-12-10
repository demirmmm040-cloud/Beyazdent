import React, { useState } from 'react';
import { Calendar, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';

export const HeroSection: React.FC = () => {
  const { t } = useTranslation();
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="ana-sayfa"
      className="relative min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-end overflow-hidden bg-[#06222B]"
    >
      {/* Full-bleed real clinic exterior photograph */}
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={CLINIC_IMAGES.exterior}
            alt={t('hero.imageAlt')}
            className="h-full w-full object-cover object-center scale-[1.02]"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#06222B] via-[#0B3B49] to-[#0D9488]/40" />
        )}

        {/* Measured multi-stop scrim aligned for both LTR and RTL */}
        <div
          className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[#051B22]/92 via-[#06222B]/76 to-[#06222B]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#051B22]/95 via-transparent to-[#051B22]/60"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] rtl:tracking-normal uppercase text-[#5EEAD4] mb-4">
            {t('hero.kicker')}
          </p>

          <h1
            className="font-display font-extrabold text-white tracking-tight leading-[1.12] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.85rem)' }}
          >
            {t('hero.headline')}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            {t('hero.description')}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href="#randevu"
              className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#0D9488] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-black/25 hover:bg-[#0F766E] transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t('hero.bookBtn')}</span>
            </a>

            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/25 bg-white/10 backdrop-blur-sm px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
            >
              <MessageCircle
                className="w-4 h-4 text-[#5EEAD4] shrink-0"
                aria-hidden="true"
              />
              <span>{t('hero.whatsappBtn')}</span>
            </a>
          </div>
        </div>

        {/* Bottom Architectural Quick-Contact Strip */}
        <div className="mt-12 md:mt-16 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 text-sm text-slate-200">
          <a
            href={CLINIC_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 hover:text-white transition-colors"
          >
            <MapPin
              className="w-4 h-4 text-[#5EEAD4] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span>
              <span className="block text-xs text-slate-400">
                {t('hero.addressLabel')}
              </span>
              <span className="font-medium group-hover:underline">
                {t('hero.addressShort')}
              </span>
            </span>
          </a>

          <a
            href={CLINIC_INFO.phoneHref}
            className="group flex items-start gap-3 hover:text-white transition-colors"
          >
            <Phone
              className="w-4 h-4 text-[#5EEAD4] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span>
              <span className="block text-xs text-slate-400">
                {t('hero.phoneLabel')}
              </span>
              <span
                dir="ltr"
                className="inline-block font-medium tabular-nums group-hover:underline"
              >
                {CLINIC_INFO.phoneDisplay}
              </span>
            </span>
          </a>

          <div className="flex items-start gap-3">
            <span
              className="w-4 h-4 mt-0.5 shrink-0 flex items-center justify-center text-[#5EEAD4] font-display font-bold text-xs tabular-nums"
              aria-hidden="true"
            >
              02
            </span>
            <span>
              <span className="block text-xs text-slate-400">
                {t('hero.doctorsLabel')}
              </span>
              <span className="font-medium">
                Dt. Hüseyin Beyazkaya · Dt. Emre Turan
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
