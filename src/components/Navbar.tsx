import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, Menu, Phone, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ClinicLogo } from './ClinicLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { CLINIC_INFO } from '../data/clinicData';

export const Navbar: React.FC = () => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(72);
  const headerRef = useRef<HTMLElement>(null);

  const navLinks = [
    { label: t('nav.home'), href: '#ana-sayfa' },
    { label: t('nav.about'), href: '#hakkimizda' },
    { label: t('nav.doctors'), href: '#hekimlerimiz' },
    { label: t('nav.treatments'), href: '#tedavilerimiz' },
    { label: t('nav.gallery'), href: '#galeri' },
    { label: t('nav.contact'), href: '#iletisim' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateHeaderHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(Math.round(headerRef.current.getBoundingClientRect().height));
      }
    };

    const handleResize = () => {
      updateHeaderHeight();
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    updateHeaderHeight();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileOpen, isScrolled]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    if (mobileOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    setMobileOpen(false);

    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', href);
      }
    });
  };

  const showSolidBar = isScrolled || mobileOpen;

  const mobileDrawer =
    mobileOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.mobileAriaLabel')}
            style={{ paddingTop: `${headerHeight}px` }}
            className="lg:hidden fixed inset-0 z-40 bg-white flex flex-col justify-between overflow-y-auto overscroll-contain"
          >
            <div className="border-t border-slate-200 px-5 py-6 space-y-6">
              <nav
                className="flex flex-col divide-y divide-slate-100"
                aria-label={t('nav.mobileAriaLabel')}
              >
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="py-3.5 text-base font-semibold text-slate-800 hover:text-[#0D9488] transition-colors flex items-center justify-between touch-manipulation"
                  >
                    <span>{item.label}</span>
                    <span
                      className="text-slate-400 text-sm rtl:rotate-180 inline-block"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </a>
                ))}
              </nav>

              <div className="pt-2">
                <p className="text-xs font-semibold text-slate-500 mb-2.5">
                  {t('nav.languageLabel')}
                </p>
                <LanguageSwitcher
                  variant="inline"
                  onSelectComplete={() => setMobileOpen(false)}
                />
              </div>
            </div>

            <div className="mt-4 space-y-3 border-t border-slate-100 px-5 py-6">
              <a
                href="#randevu"
                onClick={(e) => handleLinkClick(e, '#randevu')}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B3B49] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#0F4C5C] transition-colors touch-manipulation"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>{t('nav.bookCtaMobile')}</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-[#0B3B49] hover:bg-slate-100 transition-colors touch-manipulation"
              >
                <Phone className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </span>
              </a>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 py-3 md:py-3.5 ${
          mobileOpen
            ? 'bg-white shadow-[0_4px_24px_rgba(11,59,73,0.08)] border-b border-slate-200/80'
            : isScrolled
              ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(11,59,73,0.08)] border-b border-slate-200/80'
              : 'bg-gradient-to-b from-[#06222B]/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 lg:px-8">
          <ClinicLogo inverted={!showSolidBar} />

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label={t('nav.ariaLabel')}
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left rtl:after:origin-right after:scale-x-0 after:bg-[#14B8A6] after:transition-transform after:duration-200 hover:after:scale-x-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] rounded ${
                  showSolidBar
                    ? 'text-slate-700 hover:text-[#0B3B49]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Language Switcher + CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <LanguageSwitcher inverted={!showSolidBar} variant="dropdown" />

            <a
              href="#randevu"
              className={`hidden sm:inline-flex items-center gap-2 rounded-lg px-4 lg:px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
                showSolidBar
                  ? 'bg-[#0B3B49] text-white hover:bg-[#0F4C5C] shadow-sm'
                  : 'bg-[#0D9488] text-white hover:bg-[#0F766E] shadow-md shadow-black/20'
              }`}
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t('nav.bookCta')}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
                showSolidBar
                  ? 'text-[#0B3B49] hover:bg-slate-100 active:bg-slate-200'
                  : 'text-white hover:bg-white/10 active:bg-white/20'
              }`}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>
      {mobileDrawer}
    </>
  );
};
