import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  GALLERY_CATEGORY_KEYS,
  GALLERY_PHOTOS,
  GalleryCategoryKey,
} from '../data/clinicData';
import { Reveal } from './Reveal';

export const GallerySection: React.FC = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategoryKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos =
    selectedCategory === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.categoryKey === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section
      id="galeri"
      aria-labelledby="galeri-baslik"
      className="bg-[#F8FAFB] py-20 md:py-28 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] rtl:tracking-normal uppercase text-[#0D9488] mb-3">
                {t('gallery.kicker')}
              </p>
              <h2
                id="galeri-baslik"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3B49] text-balance"
              >
                {t('gallery.title')}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={t('gallery.tabsAriaLabel')}
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white p-1.5 border border-slate-200/80 shadow-xs"
            >
              {GALLERY_CATEGORY_KEYS.map((categoryKey) => {
                const isActive = selectedCategory === categoryKey;
                return (
                  <button
                    key={categoryKey}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedCategory(categoryKey);
                      setLightboxIndex(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
                      isActive
                        ? 'bg-[#0B3B49] text-white'
                        : 'text-slate-600 hover:text-[#0B3B49] hover:bg-slate-50'
                    }`}
                  >
                    {t(`gallery.categories.${categoryKey}`)}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[250px] sm:auto-rows-[280px] gap-5">
          {filteredPhotos.map((photo, index) => {
            const title = t(`gallery.items.${photo.id}.title`);
            const caption = t(`gallery.items.${photo.id}.caption`);
            const categoryLabel = t(`gallery.categories.${photo.categoryKey}`);

            return (
              <Reveal
                key={photo.id}
                delayMs={index * 60}
                className={
                  selectedCategory === 'all'
                    ? photo.spanClass
                    : 'md:col-span-6 md:row-span-1'
                }
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative h-full w-full rounded-2xl overflow-hidden bg-[#0B3B49] text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]"
                >
                  <img
                    src={photo.imageUrl}
                    alt={title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#051B22]/88 via-[#051B22]/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                    aria-hidden="true"
                  />

                  <span
                    className="absolute top-4 end-4 flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-xs font-medium text-[#5EEAD4]">
                      {categoryLabel}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white leading-snug">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-200 line-clamp-2">
                      {caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(`gallery.items.${activePhoto.id}.title`)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white mb-4">
              <div>
                <p className="text-xs font-medium text-[#5EEAD4]">
                  {t(`gallery.categories.${activePhoto.categoryKey}`)} ·{' '}
                  <span dir="ltr" className="inline-block tabular-nums">
                    {lightboxIndex + 1} / {filteredPhotos.length}
                  </span>
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold">
                  {t(`gallery.items.${activePhoto.id}.title`)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t('gallery.closeLightbox')}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-h-[75vh] flex items-center justify-center rounded-2xl overflow-hidden bg-[#06222B]">
              <img
                src={activePhoto.imageUrl}
                alt={t(`gallery.items.${activePhoto.id}.title`)}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    aria-label={t('gallery.prevPhoto')}
                    className="absolute start-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % filteredPhotos.length
                      )
                    }
                    aria-label={t('gallery.nextPhoto')}
                    className="absolute end-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 transition-colors"
                  >
                    <ChevronRight className="w-6 h-6 rtl:rotate-180" />
                  </button>
                </>
              )}
            </div>

            <p className="mt-4 text-sm text-slate-300 text-center max-w-2xl">
              {t(`gallery.items.${activePhoto.id}.caption`)}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
