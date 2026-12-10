import React from 'react';
import {
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CLINIC_INFO } from '../data/clinicData';
import { Reveal } from './Reveal';

export const ContactSection: React.FC = () => {
  const { t } = useTranslation();
  const { socialLinks, email } = CLINIC_INFO;

  const workingHours = t('contact.hours', {
    returnObjects: true,
  }) as { label: string; value: string }[];

  return (
    <section
      id="iletisim"
      aria-labelledby="iletisim-baslik"
      className="bg-[#F8FAFB] py-20 md:py-28 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] rtl:tracking-normal uppercase text-[#0D9488] mb-3">
              {t('contact.kicker')}
            </p>
            <h2
              id="iletisim-baslik"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3B49] text-balance"
            >
              {t('contact.title')}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-6 divide-y divide-slate-100">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider rtl:tracking-normal text-slate-400">
                    {t('contact.clinicLabel')}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0B3B49]">
                    {CLINIC_INFO.fullName}
                  </h3>
                </div>

                <div className="pt-5">
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 text-slate-700 hover:text-[#0B3B49]"
                  >
                    <MapPin
                      className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold text-slate-500">
                        {t('contact.addressLabel')}
                      </span>
                      <span
                        dir="ltr"
                        className="mt-0.5 inline-block text-sm font-medium leading-relaxed group-hover:underline"
                      >
                        {CLINIC_INFO.fullAddress}
                      </span>
                    </div>
                  </a>
                </div>

                <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="group flex items-start gap-3 text-slate-700 hover:text-[#0B3B49]"
                  >
                    <Phone
                      className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold text-slate-500">
                        {t('contact.phoneLabel')}
                      </span>
                      <span
                        dir="ltr"
                        className="mt-0.5 inline-block text-sm font-semibold tabular-nums group-hover:underline"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={CLINIC_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 text-slate-700 hover:text-[#0B3B49]"
                  >
                    <MessageCircle
                      className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold text-slate-500">
                        {t('contact.whatsappLabel')}
                      </span>
                      <span
                        dir="ltr"
                        className="mt-0.5 inline-block text-sm font-semibold tabular-nums group-hover:underline"
                      >
                        {CLINIC_INFO.whatsappDisplay}
                      </span>
                    </div>
                  </a>
                </div>

                <div className="pt-5 flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <span className="block text-xs font-semibold text-slate-500 mb-2">
                      {t('contact.hoursLabel')}
                    </span>
                    <dl className="space-y-1.5 text-xs sm:text-sm">
                      {workingHours.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-4"
                        >
                          <dt className="font-medium text-slate-700">
                            {row.label}
                          </dt>
                          <dd className="text-slate-500 text-end">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold text-slate-500">
                        {t('contact.emailLabel')}
                      </span>
                      {email ? (
                        <a
                          href={`mailto:${email}`}
                          dir="ltr"
                          className="text-slate-700 hover:underline font-medium inline-block"
                        >
                          {email}
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500">
                          {t('contact.emailPlaceholder')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Instagram
                      className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold text-slate-500">
                        {t('contact.socialLabel')}
                      </span>
                      {socialLinks.instagram ? (
                        <a
                          href={socialLinks.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-700 hover:underline font-medium"
                        >
                          Instagram
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500">
                          {t('contact.socialPlaceholder')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B3B49] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0F4C5C] transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                  <span>{t('contact.directionsBtn')}</span>
                </a>
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0B3B49] hover:bg-slate-100 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
                  <span>{t('contact.whatsappBtn')}</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="h-full min-h-[380px] lg:min-h-[520px] rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col">
              <div className="relative flex-1 w-full bg-[#E6F4F8]">
                <iframe
                  title={t('contact.mapTitle')}
                  src={CLINIC_INFO.googleMapsEmbedUrl}
                  className="h-full w-full min-h-[340px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                <span dir="ltr" className="text-slate-600 font-medium">
                  {CLINIC_INFO.fullAddress}
                </span>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0D9488] hover:text-[#0B3B49]"
                >
                  <span>{t('contact.openInMaps')}</span>
                  <ExternalLink className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
