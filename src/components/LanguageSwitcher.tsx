import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  SUPPORTED_LANGUAGES,
  SupportedLang,
  changeAppLanguage,
} from '../i18n';

interface LanguageSwitcherProps {
  inverted?: boolean;
  variant?: 'dropdown' | 'inline';
  onSelectComplete?: () => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  inverted = false,
  variant = 'dropdown',
  onSelectComplete,
}) => {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLang = (
    SUPPORTED_LANGUAGES.some((l) => l.code === i18n.language)
      ? i18n.language
      : 'tr'
  ) as SupportedLang;

  const activeMeta =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) ||
    SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (code: SupportedLang) => {
    changeAppLanguage(code);
    setOpen(false);
    onSelectComplete?.();
  };

  if (variant === 'inline') {
    return (
      <div
        role="group"
        aria-label={t('nav.languageLabel')}
        className="grid grid-cols-3 gap-2"
      >
        {SUPPORTED_LANGUAGES.map((lang) => {
          const isActive = lang.code === currentLang;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => handleSelect(lang.code)}
              dir={lang.dir}
              lang={lang.code}
              className={`flex flex-col items-center justify-center rounded-lg border px-2 py-2.5 text-center transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
                isActive
                  ? 'border-[#0D9488] bg-[#E6F4F8] text-[#0B3B49]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="text-[11px] font-bold tracking-wider uppercase text-[#0D9488]">
                {lang.shortLabel}
              </span>
              <span className="mt-0.5 text-xs font-semibold">
                {lang.nativeName}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t('nav.languageLabel')}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
          inverted
            ? 'border-white/25 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
            : 'border-slate-200 bg-white text-[#0B3B49] hover:bg-slate-50'
        }`}
      >
        <Globe className="w-4 h-4 shrink-0 text-[#14B8A6]" aria-hidden="true" />
        <span>{activeMeta.shortLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t('nav.languageLabel')}
          className="absolute end-0 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl z-50"
        >
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = lang.code === currentLang;
            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(lang.code)}
                dir={lang.dir}
                lang={lang.code}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                  isSelected
                    ? 'bg-[#E6F4F8] text-[#0B3B49] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50 font-medium'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    dir="ltr"
                    className="text-[11px] font-bold tracking-wider text-[#0D9488]"
                  >
                    {lang.shortLabel}
                  </span>
                  <span>{lang.nativeName}</span>
                </span>
                {isSelected && (
                  <Check
                    className="w-4 h-4 text-[#0D9488] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
