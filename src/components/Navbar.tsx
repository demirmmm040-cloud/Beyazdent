import React, { useEffect, useState } from 'react';
import { Calendar, Menu, Phone, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ClinicLogo } from './ClinicLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { CLINIC_INFO } from '../data/clinicData';

export const Navbar: React.FC = () => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(11,59,73,0.08)] border-b border-slate-200/80 py-3'
          : 'bg-gradient-to-b from-[#06222B]/80 to-transparent py-4 md:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 lg:px-8">
        <ClinicLogo inverted={!isScrolled} />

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
                isScrolled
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
          <LanguageSwitcher inverted={!isScrolled} variant="dropdown" />

          <a
            href="#randevu"
            className={`hidden sm:inline-flex items-center gap-2 rounded-lg px-4 lg:px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
              isScrolled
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
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
              isScrolled
                ? 'text-[#0B3B49] hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-white border-t border-slate-200 z-40 flex flex-col justify-between overflow-y-auto px-5 py-6">
          <div className="space-y-6">
            <nav
              className="flex flex-col divide-y divide-slate-100"
              aria-label={t('nav.mobileAriaLabel')}
            >
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="py-3.5 text-base font-semibold text-slate-800 hover:text-[#0D9488] transition-colors flex items-center justify-between"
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

          <div className="mt-8 space-y-3 border-t border-slate-100 pt-6">
            <a
              href="#randevu"
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B3B49] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#0F4C5C] transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>{t('nav.bookCtaMobile')}</span>
            </a>

            <a
              href={CLINIC_INFO.phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-[#0B3B49] hover:bg-slate-100 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
              <span dir="ltr" className="tabular-nums">
                {CLINIC_INFO.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
