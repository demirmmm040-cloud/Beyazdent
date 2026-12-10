import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, Info, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  TREATMENTS,
  TREATMENT_CATEGORY_KEYS,
  TreatmentCategoryKey,
  TreatmentConfigItem,
} from '../data/clinicData';
import { Reveal } from './Reveal';
import { TreatmentVisual } from './TreatmentVisual';

interface TreatmentsSectionProps {
  onSelectTreatmentForAppointment: (treatmentId: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  onSelectTreatmentForAppointment,
}) => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] =
    useState<TreatmentCategoryKey>('all');
  const [activeTreatment, setActiveTreatment] =
    useState<TreatmentConfigItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredTreatments =
    selectedCategory === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.categoryKey === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveTreatment(null);
      }
    };
    if (activeTreatment) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeTreatment]);

  const handleBookTreatment = (treatmentId: string) => {
    setActiveTreatment(null);
    onSelectTreatmentForAppointment(treatmentId);
    const el = document.getElementById('randevu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="tedavilerimiz"
      aria-labelledby="tedavilerimiz-baslik"
      className="bg-[#F4F8FA] py-20 md:py-28 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] rtl:tracking-normal uppercase text-[#0D9488] mb-3">
                {t('treatments.kicker')}
              </p>
              <h2
                id="tedavilerimiz-baslik"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3B49] text-balance"
              >
                {t('treatments.title')}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={t('treatments.tabsAriaLabel')}
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white p-1.5 border border-slate-200/80 shadow-xs"
            >
              {TREATMENT_CATEGORY_KEYS.map((categoryKey) => {
                const isActive = selectedCategory === categoryKey;
                return (
                  <button
                    key={categoryKey}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(categoryKey)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
                      isActive
                        ? 'bg-[#0B3B49] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0B3B49] hover:bg-slate-50'
                    }`}
                  >
                    {t(`treatments.categories.${categoryKey}`)}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTreatments.map((treatment, idx) => {
            const showPhoto =
              Boolean(treatment.imageUrl) && !failedImages[treatment.id];
            const name = t(`treatments.items.${treatment.id}.name`);
            const shortDescription = t(
              `treatments.items.${treatment.id}.shortDescription`
            );
            const categoryLabel = t(
              `treatments.categories.${treatment.categoryKey}`
            );

            return (
              <Reveal key={treatment.id} delayMs={(idx % 3) * 70}>
                <article className="group h-full flex flex-col rounded-2xl bg-white border border-slate-200/90 overflow-hidden transition-all duration-300 hover:shadow-[0_18px_38px_rgba(11,59,73,0.08)] hover:-translate-y-0.5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100">
                    {showPhoto ? (
                      <img
                        src={treatment.imageUrl}
                        alt={name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [treatment.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <TreatmentVisual
                        type={treatment.visualType}
                        title={name}
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-[#0D9488]">
                        {categoryLabel}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#0B3B49] tracking-tight">
                        {name}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveTreatment(treatment)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3B49] group-hover:text-[#0D9488] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] rounded"
                      >
                        <span>{t('treatments.detailsLink')}</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </button>

                      <span className="text-xs text-slate-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Treatment Detail Modal */}
      {activeTreatment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tedavi-modal-baslik"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06222B]/70 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActiveTreatment(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-white/95 backdrop-blur-sm px-6 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#0D9488]">
                  {t(`treatments.categories.${activeTreatment.categoryKey}`)}
                </p>
                <h3
                  id="tedavi-modal-baslik"
                  className="font-display text-xl sm:text-2xl font-extrabold text-[#0B3B49]"
                >
                  {t(`treatments.items.${activeTreatment.id}.name`)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTreatment(null)}
                aria-label={t('treatments.modal.closeAria')}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0B3B49] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-200">
                {activeTreatment.imageUrl && !failedImages[activeTreatment.id] ? (
                  <img
                    src={activeTreatment.imageUrl}
                    alt={t(`treatments.items.${activeTreatment.id}.name`)}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <TreatmentVisual
                    type={activeTreatment.visualType}
                    title={t(`treatments.items.${activeTreatment.id}.name`)}
                  />
                )}
              </div>

              <div>
                <h4 className="font-display text-base font-bold text-[#0B3B49]">
                  {t('treatments.modal.aboutTitle')}
                </h4>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t(`treatments.items.${activeTreatment.id}.detailedDescription`)}
                </p>
              </div>

              <div>
                <h4 className="font-display text-base font-bold text-[#0B3B49]">
                  {t('treatments.modal.stepsTitle')}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {(
                    t(`treatments.items.${activeTreatment.id}.processSteps`, {
                      returnObjects: true,
                    }) as string[]
                  ).map((step, stepIndex) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#0D9488] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-[#0B3B49] tabular-nums me-1">
                          {stepIndex + 1}.
                        </strong>
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#F4F8FA] border border-slate-200 p-4 flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-[#0B3B49] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {t(`treatments.items.${activeTreatment.id}.consultationNote`)}
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setActiveTreatment(null)}
                  className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  {t('treatments.modal.closeBtn')}
                </button>
                <button
                  type="button"
                  onClick={() => handleBookTreatment(activeTreatment.id)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D9488] text-sm font-semibold text-white hover:bg-[#0F766E] transition-colors"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t('treatments.modal.bookThisBtn')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
