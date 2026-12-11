import React, { useCallback, useEffect, useState } from 'react';
import { Calendar, MessageCircle, Play, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CLINIC_INFO, CLINIC_VIDEOS, VideoConfigItem } from '../data/clinicData';
import { Reveal } from './Reveal';

function getEmbedUrl(url: string): string | null {
  if (!url) return null;
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch && ytMatch[1]) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&mute=1&rel=0`;
  }
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&muted=1`;
  }
  return null;
}

function lockVideoMuted(el: HTMLVideoElement | null) {
  if (!el) return;
  el.defaultMuted = true;
  if (!el.muted) el.muted = true;
  if (el.volume !== 0) el.volume = 0;
}

export const VideoShowcaseSection: React.FC = () => {
  const { t } = useTranslation();
  const [activeVideo, setActiveVideo] = useState<VideoConfigItem | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
      }
    };
    if (activeVideo) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeVideo]);

  const handleVideoRef = useCallback((el: HTMLVideoElement | null) => {
    lockVideoMuted(el);
  }, []);

  const handleVolumeChange = useCallback(
    (e: React.SyntheticEvent<HTMLVideoElement>) => {
      lockVideoMuted(e.currentTarget);
    },
    []
  );

  const embedUrl = activeVideo ? getEmbedUrl(activeVideo.videoUrl) : null;
  const isDirectVideo = Boolean(activeVideo?.videoUrl && !embedUrl);

  return (
    <section
      aria-labelledby="video-galeri-baslik"
      className="bg-[#06222B] text-white py-16 md:py-24 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] rtl:tracking-normal uppercase text-[#5EEAD4] mb-2">
                {t('videos.kicker')}
              </p>
              <h2
                id="video-galeri-baslik"
                className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white text-balance"
              >
                {t('videos.title')}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
              {t('videos.subtitle')}
            </p>
          </div>
        </Reveal>

        <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0 -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0">
          {CLINIC_VIDEOS.map((video, index) => {
            const title = t(`videos.items.${video.id}.title`);
            const subtitle = t(`videos.items.${video.id}.subtitle`);
            const durationLabel = t(`videos.items.${video.id}.durationLabel`);
            const cardEmbedUrl = getEmbedUrl(video.videoUrl);
            const hasDirectPreview = Boolean(video.videoUrl && !cardEmbedUrl);

            return (
              <Reveal
                key={video.id}
                delayMs={index * 90}
                className="w-[78vw] sm:w-[54vw] md:w-auto shrink-0 snap-center"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={title}
                  className="group relative w-full text-start rounded-2xl overflow-hidden bg-[#0B3B49] border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#04181F]">
                    {hasDirectPreview ? (
                      <video
                        ref={handleVideoRef}
                        src={video.videoUrl}
                        poster={video.coverImage}
                        autoPlay={!prefersReducedMotion}
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        disablePictureInPicture
                        onLoadedMetadata={(e) => lockVideoMuted(e.currentTarget)}
                        onPlay={(e) => lockVideoMuted(e.currentTarget)}
                        onVolumeChange={handleVolumeChange}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src={video.coverImage}
                        alt={title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#04181F]/95 via-[#04181F]/25 to-[#04181F]/10 transition-opacity duration-300 group-hover:opacity-90"
                      aria-hidden="true"
                    />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#0B3B49] shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#14B8A6] group-hover:text-white">
                        <Play
                          className="w-5 h-5 ms-0.5 fill-current"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#5EEAD4] mb-1.5">
                        <span className="tabular-nums">{video.indexLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{durationLabel}</span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-300 line-clamp-2">
                        {subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className={`relative w-full rounded-2xl bg-[#072630] border border-white/15 overflow-hidden shadow-2xl ${
              isDirectVideo ? 'max-w-2xl' : 'max-w-4xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-[#5EEAD4]">
                  {activeVideo.indexLabel} ·{' '}
                  {t(`videos.items.${activeVideo.id}.durationLabel`)}
                </p>
                <h3
                  id="video-modal-title"
                  className="font-display text-lg font-bold text-white"
                >
                  {t(`videos.items.${activeVideo.id}.title`)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label={t('videos.closeModal')}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className={`w-full bg-[#04161C] relative ${
                isDirectVideo
                  ? 'h-[70vh] max-h-[680px] flex items-center justify-center'
                  : 'aspect-video'
              }`}
            >
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={t(`videos.items.${activeVideo.id}.title`)}
                  className="h-full w-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              ) : activeVideo.videoUrl ? (
                <video
                  ref={handleVideoRef}
                  src={activeVideo.videoUrl}
                  poster={activeVideo.coverImage}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  controlsList="nodownload noplaybackrate"
                  onLoadedMetadata={(e) => lockVideoMuted(e.currentTarget)}
                  onPlay={(e) => lockVideoMuted(e.currentTarget)}
                  onVolumeChange={handleVolumeChange}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="relative h-full w-full flex flex-col justify-end">
                  <img
                    src={activeVideo.coverImage}
                    alt={t(`videos.items.${activeVideo.id}.title`)}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04181F] via-[#04181F]/70 to-transparent" />
                  <div className="relative z-10 p-6 sm:p-10 max-w-xl">
                    <p className="text-xs font-semibold uppercase tracking-wider rtl:tracking-normal text-[#5EEAD4] mb-2">
                      {t('videos.previewBadge')}
                    </p>
                    <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {t(`videos.items.${activeVideo.id}.title`)}
                    </h4>
                    <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                      {t(`videos.items.${activeVideo.id}.subtitle`)}{' '}
                      {t('videos.previewText')}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href="#randevu"
                        onClick={() => setActiveVideo(null)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E] transition-colors"
                      >
                        <Calendar className="w-4 h-4 shrink-0" />
                        <span>{t('videos.bookBtn')}</span>
                      </a>
                      <a
                        href={CLINIC_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#5EEAD4] shrink-0" />
                        <span>{t('videos.askWhatsappBtn')}</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
