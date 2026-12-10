import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GOOGLE_REVIEWS_CONFIG } from '../data/clinicData';
import { Reveal } from './Reveal';

export const GoogleReviewsSection: React.FC = () => {
  const { t } = useTranslation();
  const { verifiedReviews, googleBusinessProfileUrl } = GOOGLE_REVIEWS_CONFIG;

  return (
    <section
      aria-labelledby="google-yorumlari-baslik"
      className="bg-white py-16 md:py-20 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-slate-200 bg-[#F4F8FA] p-6 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.14em] rtl:tracking-normal uppercase text-[#0D9488] mb-2">
                  {t('reviews.kicker')}
                </p>
                <h2
                  id="google-yorumlari-baslik"
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B3B49] text-balance"
                >
                  {t('reviews.title')}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t('reviews.description')}
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#0B3B49] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#0F4C5C] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]"
                >
                  <MapPin className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                  <span>{t('reviews.ctaBtn')}</span>
                  <ExternalLink className="w-4 h-4 opacity-75 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </div>
            </div>

            {verifiedReviews.length > 0 && (
              <div className="mt-8 pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6">
                {verifiedReviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-xl bg-white p-5 border border-slate-200"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-[#0B3B49]">
                        {review.authorName}
                      </span>
                      <span>{review.relativeTime}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {review.text}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
