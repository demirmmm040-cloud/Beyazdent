import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  CLINIC_INFO,
  TREATMENTS,
  WhatsAppTemplateLabels,
  buildWhatsAppAppointmentUrl,
} from '../data/clinicData';
import { Reveal } from './Reveal';
import type { LegalDocType } from './LegalModal';

interface AppointmentSectionProps {
  preselectedTreatmentId: string;
  onOpenLegalModal: (doc: LegalDocType) => void;
}

type FormErrorKey =
  | 'nameRequired'
  | 'phoneRequired'
  | 'dateRequired'
  | 'consentRequired'
  | null;

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  preselectedTreatmentId,
  onOpenLegalModal,
}) => {
  const { t } = useTranslation();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedTreatmentId, setSelectedTreatmentId] = useState('general');
  const [preferredDate, setPreferredDate] = useState('');
  const [selectedTimeIndex, setSelectedTimeIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [kvkkConsent, setKvkkConsent] = useState(false);

  const [errorKey, setErrorKey] = useState<FormErrorKey>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = t('appointment.timeSlots', {
    returnObjects: true,
  }) as string[];

  useEffect(() => {
    if (preselectedTreatmentId) {
      setSelectedTreatmentId(preselectedTreatmentId);
      setIsSubmitted(false);
    }
  }, [preselectedTreatmentId]);

  const todayIso = new Date().toISOString().split('T')[0];

  const resolvedTreatmentName = useMemo(() => {
    if (selectedTreatmentId === 'general') {
      return t('appointment.form.generalCheckup');
    }
    return t(`treatments.items.${selectedTreatmentId}.name`);
  }, [selectedTreatmentId, t]);

  const resolvedTimeLabel = timeSlots[selectedTimeIndex] || timeSlots[0] || '';

  const whatsappLabels = t('appointment.whatsappTemplate', {
    returnObjects: true,
  }) as WhatsAppTemplateLabels;

  const currentWhatsappUrl = useMemo(() => {
    if (!isSubmitted) return '';
    return buildWhatsAppAppointmentUrl(
      {
        fullName: fullName.trim(),
        phone: phone.trim(),
        treatment: resolvedTreatmentName,
        preferredDate,
        preferredTime: resolvedTimeLabel,
        message,
      },
      whatsappLabels
    );
  }, [
    isSubmitted,
    fullName,
    phone,
    resolvedTreatmentName,
    preferredDate,
    resolvedTimeLabel,
    message,
    whatsappLabels,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorKey(null);

    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 3) {
      setErrorKey('nameRequired');
      return;
    }

    if (digitsOnly.length < 10) {
      setErrorKey('phoneRequired');
      return;
    }

    if (!preferredDate) {
      setErrorKey('dateRequired');
      return;
    }

    if (!kvkkConsent) {
      setErrorKey('consentRequired');
      return;
    }

    const whatsappHref = buildWhatsAppAppointmentUrl(
      {
        fullName: trimmedName,
        phone: phone.trim(),
        treatment: resolvedTreatmentName,
        preferredDate,
        preferredTime: resolvedTimeLabel,
        message,
      },
      whatsappLabels
    );

    setIsSubmitted(true);

    const anchor = document.createElement('a');
    anchor.href = whatsappHref;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section
      id="randevu"
      aria-labelledby="randevu-baslik"
      className="bg-[#06222B] text-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Editorial Guidance */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] rtl:tracking-normal uppercase text-[#5EEAD4] mb-3">
              {t('appointment.kicker')}
            </p>
            <h2
              id="randevu-baslik"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance leading-[1.16]"
            >
              {t('appointment.title')}
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              {t('appointment.descriptionPrefix')}{' '}
              <strong className="text-white font-semibold">
                {CLINIC_INFO.fullName}
              </strong>{' '}
              {t('appointment.descriptionSuffix')}
            </p>

            <div className="mt-8 space-y-5 border-t border-white/15 pt-8">
              <div className="flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#5EEAD4] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    {t('appointment.confirmTitle')}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                    {t('appointment.confirmText')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#5EEAD4] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    {t('appointment.directPhoneTitle')}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    {t('appointment.directPhonePrefix')}{' '}
                    <a
                      href={CLINIC_INFO.phoneHref}
                      dir="ltr"
                      className="inline-block text-[#5EEAD4] font-semibold hover:underline tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>{' '}
                    {t('appointment.directPhoneSuffix')}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Interactive Form Card */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="rounded-2xl bg-white text-slate-900 p-6 sm:p-8 lg:p-10 shadow-2xl">
              {isSubmitted ? (
                <div className="py-6 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F8] text-[#0D9488]">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-[#0B3B49]">
                        {t('appointment.success.title')}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {t('appointment.success.description')}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F4F8FA] border border-slate-200 p-4 text-sm text-slate-700 space-y-1.5">
                    <p>
                      <span className="font-semibold text-[#0B3B49]">
                        {t('appointment.success.nameLabel')}
                      </span>{' '}
                      {fullName}
                    </p>
                    <p>
                      <span className="font-semibold text-[#0B3B49]">
                        {t('appointment.success.treatmentLabel')}
                      </span>{' '}
                      {resolvedTreatmentName}
                    </p>
                    <p>
                      <span className="font-semibold text-[#0B3B49]">
                        {t('appointment.success.dateTimeLabel')}
                      </span>{' '}
                      <span dir="ltr" className="inline-block tabular-nums">
                        {preferredDate}
                      </span>{' '}
                      ·{' '}
                      <span dir="ltr" className="inline-block tabular-nums">
                        {resolvedTimeLabel}
                      </span>
                    </p>
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
                    <ShieldAlert
                      className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p>{t('appointment.success.notice')}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={currentWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#0F766E] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t('appointment.success.sendWhatsappBtn')}</span>
                      <ExternalLink className="w-4 h-4 opacity-80 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="px-5 py-3.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      {t('appointment.success.editFormBtn')}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="randevu-ad"
                        className="block text-sm font-semibold text-[#0B3B49] mb-1.5"
                      >
                        {t('appointment.form.fullNameLabel')}{' '}
                        <span className="text-[#0D9488]">*</span>
                      </label>
                      <input
                        id="randevu-ad"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t('appointment.form.fullNamePlaceholder')}
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="randevu-telefon"
                        className="block text-sm font-semibold text-[#0B3B49] mb-1.5"
                      >
                        {t('appointment.form.phoneLabel')}{' '}
                        <span className="text-[#0D9488]">*</span>
                      </label>
                      <input
                        id="randevu-telefon"
                        type="tel"
                        dir="ltr"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t('appointment.form.phonePlaceholder')}
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 text-start rtl:text-end tabular-nums placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="randevu-tedavi"
                      className="block text-sm font-semibold text-[#0B3B49] mb-1.5"
                    >
                      {t('appointment.form.treatmentLabel')}
                    </label>
                    <select
                      id="randevu-tedavi"
                      value={selectedTreatmentId}
                      onChange={(e) => setSelectedTreatmentId(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                    >
                      <option value="general">
                        {t('appointment.form.generalCheckup')}
                      </option>
                      {TREATMENTS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {t(`treatments.items.${item.id}.name`)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="randevu-tarih"
                        className="block text-sm font-semibold text-[#0B3B49] mb-1.5"
                      >
                        {t('appointment.form.dateLabel')}{' '}
                        <span className="text-[#0D9488]">*</span>
                      </label>
                      <input
                        id="randevu-tarih"
                        type="date"
                        required
                        min={todayIso}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 tabular-nums focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="randevu-saat"
                        className="block text-sm font-semibold text-[#0B3B49] mb-1.5"
                      >
                        {t('appointment.form.timeLabel')}
                      </label>
                      <select
                        id="randevu-saat"
                        value={selectedTimeIndex}
                        onChange={(e) =>
                          setSelectedTimeIndex(Number(e.target.value))
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      >
                        {timeSlots.map((slot, index) => (
                          <option key={index} value={index}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="randevu-mesaj"
                      className="block text-sm font-semibold text-[#0B3B49] mb-1.5"
                    >
                      {t('appointment.form.messageLabel')}
                    </label>
                    <textarea
                      id="randevu-mesaj"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t('appointment.form.messagePlaceholder')}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 resize-y"
                    />
                  </div>

                  <div className="rounded-xl bg-[#F4F8FA] border border-slate-200 p-4 space-y-2.5">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {t('appointment.form.kvkkPrefix')}{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegalModal('kvkk')}
                        className="font-semibold text-[#0B3B49] underline hover:text-[#0D9488]"
                      >
                        {t('appointment.form.kvkkLink')}
                      </button>{' '}
                      {t('appointment.form.kvkkSuffix')}
                    </p>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={kvkkConsent}
                        onChange={(e) => setKvkkConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488]"
                      />
                      <span className="text-xs text-slate-700 leading-relaxed">
                        {t('appointment.form.consentText')}
                      </span>
                    </label>
                  </div>

                  {errorKey && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-800 flex items-start gap-2.5"
                    >
                      <AlertCircle
                        className="w-4 h-4 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{t(`appointment.errors.${errorKey}`)}</span>
                    </div>
                  )}

                  <div className="pt-1 flex flex-col gap-3">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#0D9488] px-6 py-4 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#0F766E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B49]"
                    >
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t('appointment.form.submitBtn')}</span>
                    </button>
                    <p className="text-center text-xs text-slate-500">
                      {t('appointment.form.footerNote')}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
