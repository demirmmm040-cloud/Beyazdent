import React from 'react';
import { useTranslation } from 'react-i18next';

interface ClinicLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export const ClinicLogo: React.FC<ClinicLogoProps> = ({
  inverted = false,
  compact = false,
}) => {
  const { t } = useTranslation();

  return (
    <a
      href="#ana-sayfa"
      className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] rounded-lg"
      aria-label={t('brand.logoAria')}
    >
      <span
        className={`flex items-center justify-center w-9 h-9 rounded-lg border transition-colors duration-200 ${
          inverted
            ? 'bg-white/10 border-white/20 text-[#5EEAD4]'
            : 'bg-[#0B3B49] border-[#0B3B49] text-white group-hover:bg-[#0F4C5C]'
        }`}
        aria-hidden="true"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 4C4.8 4 3.5 5.8 3.5 8.2C3.5 11 5.2 13.5 5.8 16.5C6.2 18.8 7 20.5 8.3 20.5C9.5 20.5 10 18 10.6 15.8C10.9 14.7 11.4 14.2 12 14.2C12.6 14.2 13.1 14.7 13.4 15.8C14 18 14.5 20.5 15.7 20.5C17 20.5 17.8 18.8 18.2 16.5C18.8 13.5 20.5 11 20.5 8.2C20.5 5.8 19.2 4 17 4C15.1 4 13.7 5.2 12 5.2C10.3 5.2 8.9 4 7 4Z" />
        </svg>
      </span>
      <span className="flex flex-col leading-none text-start">
        <span
          className={`font-display text-lg font-extrabold tracking-tight transition-colors ${
            inverted ? 'text-white' : 'text-[#0B3B49]'
          }`}
        >
          BEYAZDENT
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[9px] font-semibold tracking-[0.12em] rtl:tracking-normal uppercase transition-colors ${
              inverted ? 'text-white/75' : 'text-[#475569]'
            }`}
          >
            {t('brand.subtitle')}
          </span>
        )}
      </span>
    </a>
  );
};
