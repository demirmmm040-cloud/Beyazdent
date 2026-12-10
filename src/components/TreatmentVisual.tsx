import React from 'react';
import { TreatmentVisualType } from '../data/clinicData';

interface TreatmentVisualProps {
  type: TreatmentVisualType;
  title: string;
}

export const TreatmentVisual: React.FC<TreatmentVisualProps> = ({ type, title }) => {
  const renderArtwork = () => {
    switch (type) {
      case 'implant':
        return (
          <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#0B3B49]" fill="none" aria-hidden="true">
            <path d="M46 16C40 16 36 21 37 28C38 35 42 40 46 42H74C78 40 82 35 83 28C84 21 80 16 74 16C69 16 65 19 60 19C55 19 51 16 46 16Z" stroke="currentColor" strokeWidth="2.2" fill="#FFFFFF" />
            <path d="M51 42H69L66 76C65.5 79 63 81 60 81C57 81 54.5 79 54 76L51 42Z" stroke="#0D9488" strokeWidth="2.2" fill="#E6F4F8" />
            <path d="M51 50H69M52 58H68M53 66H67" stroke="#0D9488" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'zirconium':
        return (
          <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#0B3B49]" fill="none" aria-hidden="true">
            <path d="M35 24C35 16 43 13 60 13C77 13 85 16 85 24C85 40 77 56 71 68C68 74 63 72 60 63C57 72 52 74 49 68C43 56 35 40 35 24Z" stroke="currentColor" strokeWidth="2.2" fill="#FFFFFF" />
            <path d="M45 25C49 22 55 21 60 21C65 21 71 22 75 25" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
            <circle cx="88" cy="22" r="9" fill="#E6F4F8" stroke="#0D9488" strokeWidth="1.6" />
            <path d="M84 22H92M88 18V26" stroke="#0D9488" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        );
      case 'whitening':
        return (
          <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#0B3B49]" fill="none" aria-hidden="true">
            <path d="M40 24C35 24 31 29 32 37C33 46 39 58 43 69C45 74 49 74 52 67C54 61 57 59 60 59C63 59 66 61 68 67C71 74 75 74 77 69C81 58 87 46 88 37C89 29 85 24 80 24C73 24 67 28 60 28C53 28 47 24 40 24Z" stroke="currentColor" strokeWidth="2.2" fill="#FFFFFF" />
            <path d="M90 15L92 21L98 23L92 25L90 31L88 25L82 23L88 21L90 15Z" fill="#0D9488" />
            <path d="M27 19L28.5 23L32.5 24.5L28.5 26L27 30L25.5 26L21.5 24.5L25.5 23L27 19Z" fill="#14B8A6" />
          </svg>
        );
      case 'smile':
        return (
          <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#0B3B49]" fill="none" aria-hidden="true">
            <path d="M24 38C36 58 84 58 96 38" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M31 44C45 50 75 50 89 44" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
            <path d="M44 46V52M60 47V54M76 46V52" stroke="#0D9488" strokeWidth="1.6" strokeLinecap="round" />
            <rect x="28" y="20" width="64" height="50" rx="12" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.45" />
          </svg>
        );
      case 'orthodontics':
        return (
          <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#0B3B49]" fill="none" aria-hidden="true">
            <rect x="22" y="30" width="22" height="30" rx="7" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
            <rect x="49" y="28" width="22" height="34" rx="7" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
            <rect x="76" y="30" width="22" height="30" rx="7" fill="#FFFFFF" stroke="currentColor" strokeWidth="2" />
            <path d="M16 45H104" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="29" y="41" width="8" height="8" rx="1.5" fill="#0D9488" />
            <rect x="56" y="41" width="8" height="8" rx="1.5" fill="#0D9488" />
            <rect x="83" y="41" width="8" height="8" rx="1.5" fill="#0D9488" />
          </svg>
        );
      case 'rootcanal':
        return (
          <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#0B3B49]" fill="none" aria-hidden="true">
            <path d="M40 18C34 18 30 24 31 33C32 42 39 54 44 74C46 78 50 77 52 68L57 48C58 44 62 44 63 48L68 68C70 77 74 78 76 74C81 54 88 42 89 33C90 24 86 18 80 18C72 18 66 22 60 22C54 22 48 18 40 18Z" stroke="currentColor" strokeWidth="2.2" fill="#FFFFFF" />
            <path d="M51 35C50 48 48 61 46 71M69 35C70 48 72 61 74 71" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="33" r="5" fill="#E6F4F8" stroke="#0D9488" strokeWidth="1.8" />
          </svg>
        );
      case 'gum':
        return (
          <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#0B3B49]" fill="none" aria-hidden="true">
            <path d="M22 52C32 42 44 42 54 52C64 60 76 60 86 52C92 47 97 46 102 48" stroke="#0D9488" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M35 50V26C35 21 40 18 47 18C54 18 59 21 59 26V53" stroke="currentColor" strokeWidth="2.2" fill="#FFFFFF" />
            <path d="M62 54V26C62 21 67 18 74 18C81 18 86 21 86 26V51" stroke="currentColor" strokeWidth="2.2" fill="#FFFFFF" />
          </svg>
        );
      case 'filling':
        return (
          <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#0B3B49]" fill="none" aria-hidden="true">
            <path d="M37 22C32 22 29 28 30 36C31 46 37 59 42 70C44 75 49 75 52 67C55 60 57 58 60 58C63 58 65 60 68 67C71 75 76 75 78 70C83 59 89 46 90 36C91 28 88 22 83 22C75 22 69 26 60 26C51 26 45 22 37 22Z" stroke="currentColor" strokeWidth="2.2" fill="#FFFFFF" />
            <path d="M49 25C53 28 67 28 71 25C71 33 66 39 60 39C54 39 49 33 49 25Z" fill="#E6F4F8" stroke="#0D9488" strokeWidth="2" />
          </svg>
        );
      case 'extraction':
      case 'pediatric':
      default:
        return (
          <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#0B3B49]" fill="none" aria-hidden="true">
            <path d="M40 24C35 24 31 29 32 37C33 46 39 58 43 69C45 74 49 74 52 67C54 61 57 59 60 59C63 59 66 61 68 67C71 74 75 74 77 69C81 58 87 46 88 37C89 29 85 24 80 24C73 24 67 28 60 28C53 28 47 24 40 24Z" stroke="currentColor" strokeWidth="2.2" fill="#FFFFFF" />
            <path d="M60 12V19M48 15L51 20M72 15L69 20" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
    }
  };

  return (
    <div
      aria-label={title}
      className="relative h-full w-full flex items-center justify-center bg-gradient-to-br from-[#EDF6F9] via-[#F8FAFB] to-[#E0F2F1] overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(#0D9488 0.75px, transparent 0.75px)',
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 transition-transform duration-500 ease-out group-hover:scale-105">
        {renderArtwork()}
      </div>
    </div>
  );
};
