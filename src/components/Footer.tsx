import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CLINIC_INFO } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';
import type { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegalModal: (doc: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegalModal }) => {
  const { t } = useTranslation();
  const { socialLinks } = CLINIC_INFO;

  const quickLinks = [
    { label: t('nav.home'), href: '#ana-sayfa' },
    { label: t('nav.about'), href: '#hakkimizda' },
    { label: t('nav.doctors'), href: '#hekimlerimiz' },
    { label: t('nav.treatments'), href: '#tedavilerimiz' },
    { label: t('nav.gallery'), href: '#galeri' },
    { label: t('nav.contact'), href: '#iletisim' },
  ];

  return (
    <footer className="bg-[#051B22] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <ClinicLogo inverted />
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              {t('footer.quickLinksTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#5EEAD4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              {t('footer.contactTitle')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-[#5EEAD4] transition-colors"
                >
                  <MapPin
                    className="w-4 h-4 text-[#5EEAD4] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span dir="ltr" className="inline-block">
                    {CLINIC_INFO.fullAddress}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center gap-2.5 hover:text-[#5EEAD4] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="inline-block tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#5EEAD4] transition-colors"
                >
                  <MessageCircle
                    className="w-4 h-4 text-[#5EEAD4] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {t('contact.whatsappBtn')}:{' '}
                    <span dir="ltr" className="inline-block tabular-nums">
                      {CLINIC_INFO.whatsappDisplay}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Maps */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              {t('footer.linksTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5EEAD4] transition-colors"
                >
                  {t('footer.googleMaps')}
                </a>
              </li>
              {socialLinks.instagram ? (
                <li>
                  <a
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#5EEAD4] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              ) : (
                <li className="text-xs text-slate-400">
                  {t('footer.instagramPlaceholder')}
                </li>
              )}
              {socialLinks.facebook && (
                <li>
                  <a
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#5EEAD4] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © <span dir="ltr" className="tabular-nums">{new Date().getFullYear()}</span>{' '}
            {CLINIC_INFO.fullName}. {t('footer.copyright')}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegalModal('kvkk')}
              className="hover:text-white transition-colors"
            >
              {t('footer.legal.kvkk')}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-white transition-colors"
            >
              {t('footer.legal.privacy')}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('cookies')}
              className="hover:text-white transition-colors"
            >
              {t('footer.legal.cookies')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
