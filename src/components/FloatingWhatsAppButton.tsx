import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CLINIC_INFO } from '../data/clinicData';

export const FloatingWhatsAppButton: React.FC = () => {
  const { t } = useTranslation();

  return (
    <a
      href={CLINIC_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('floatingWhatsapp.ariaLabel')}
      className="fixed bottom-5 end-5 z-30 group inline-flex items-center gap-2.5 rounded-full bg-[#0D9488] text-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_10px_28px_rgba(11,59,73,0.32)] hover:bg-[#0F766E] hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="text-sm font-semibold whitespace-nowrap">
        {t('floatingWhatsapp.label')}
      </span>
    </a>
  );
};
