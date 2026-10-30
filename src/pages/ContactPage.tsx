import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send, CheckCircle } from 'lucide-react';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { COMPANY_INFO } from '../data/company';
import { InquiryFormData } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    productInterest: 'General Catalog Inquiry',
    inquiryType: 'Sample Request',
    estimatedVolume: 'Small Batch Wholesale (100–500 units)',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState('');
  const [copied, setCopied] = useState(false);

  const headerRevealRef = useScrollReveal<HTMLDivElement>();
  const contentRevealRef = useScrollReveal<HTMLDivElement>();

  const getVolumeLabel = (vol: string) => {
    switch (vol) {
      case 'Small Batch Wholesale (100–500 units)':
      case 'Small Batch Wholesale (100 - 500 units)':
      case 'Small Batch (100 - 500 units)':
        return t('form.vol.small');
      case 'Medium Wholesale (500–2,000 units)':
      case 'Medium Wholesale (500 - 2,000 units)':
      case 'Medium Volume (500 - 2,000 units)':
        return t('form.vol.medium');
      case 'Commercial Volume (2,000+ units)':
      case 'High Volume (2,000+ units)':
        return t('form.vol.large');
      case 'Scope to be discussed':
      case 'To be discussed':
        return t('form.vol.discuss');
      default:
        return vol;
    }
  };

  const validate = (): boolean => {
    const errs: Partial<Record<keyof InquiryFormData, string>> = {};
    if (!formData.fullName.trim()) errs.fullName = t('form.err.fullName');
    if (!formData.companyName.trim()) errs.companyName = t('form.err.companyName');
    if (!formData.email.trim()) {
      errs.email = t('form.err.email');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = t('form.err.emailValid');
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = t('form.err.message');
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const ref = `CSD-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmissionId(ref);
    setSubmitted(true);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const generateMailtoLink = () => {
    const subject = encodeURIComponent(`[Inquiry ${submissionId}] ${formData.inquiryType} - ${formData.companyName}`);
    const body = encodeURIComponent(
      `Dear Sentra Digimarket Team,\n\n` +
      `Here is my business inquiry:\n\n` +
      `Reference: ${submissionId}\n` +
      `Name: ${formData.fullName}\n` +
      `Company: ${formData.companyName}\n` +
      `Country: ${formData.country || 'N/A'}\n` +
      `Phone/WhatsApp: ${formData.phone || 'N/A'}\n` +
      `Product Interest: ${formData.productInterest}\n` +
      `Inquiry Type: ${formData.inquiryType}\n` +
      `Estimated Volume: ${getVolumeLabel(formData.estimatedVolume)}\n\n` +
      `Message:\n${formData.message}\n`
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopySummary = () => {
    const text =
      `SENTRA DIGIMARKET - INQUIRY SUMMARY\n` +
      `Ref: ${submissionId}\n` +
      `Name: ${formData.fullName}\n` +
      `Company: ${formData.companyName}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Category Interest: ${formData.productInterest}\n` +
      `Type: ${formData.inquiryType}\n` +
      `Volume: ${getVolumeLabel(formData.estimatedVolume)}\n` +
      `Message: ${formData.message}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-12 sm:space-y-16 overflow-x-hidden">
      {/* Header */}
      <div ref={headerRevealRef} className="reveal-linear max-w-3xl space-y-3">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500 font-medium">
          <span>{t('contact.kicker')}</span>
        </div>

        <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-bold">
          {t('contact.title')}
        </h1>

        <p className="text-sm sm:text-lg text-stone-600 leading-relaxed">
          {t('contact.subtitle')}
        </p>
      </div>

      <div
        ref={contentRevealRef}
        className="reveal-linear grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-t border-stone-200 pt-10 sm:pt-12 items-start"
      >
        {/* Left Column: Three Clean Contact Items */}
        <div className="lg:col-span-5 space-y-6 sm:space-y-8">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">
              {t('contact.direct.kicker')}
            </span>
            <h2 className="font-sans text-2xl text-stone-900 font-bold">
              {t('contact.direct.title')}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {t('contact.direct.desc')}
            </p>
          </div>

          {/* Cards for Contact Items */}
          <div className="space-y-3.5">
            {/* Location: Semarang, Indonesia */}
            <div className="p-4 sm:p-5 bg-white border border-stone-200 rounded-lg flex items-start gap-3.5 sm:gap-4">
              <div className="p-2 sm:p-2.5 rounded-md bg-stone-100 text-stone-700 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-0.5 text-xs">
                <span className="font-medium text-stone-500 uppercase tracking-wider text-[11px] block">
                  {t('contact.location.title')}
                </span>
                <span className="font-semibold text-stone-900 block text-sm sm:text-base">
                  {COMPANY_INFO.location}
                </span>
              </div>
            </div>

            {/* WhatsApp: +62 878-2333-6560 */}
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 sm:p-5 bg-white border border-stone-200 hover:border-emerald-500/60 rounded-lg flex items-start gap-3.5 sm:gap-4 transition-colors group cursor-pointer"
            >
              <div className="p-2 sm:p-2.5 rounded-md bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100 transition-colors shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-0.5 text-xs">
                <span className="font-medium text-stone-500 uppercase tracking-wider text-[11px] block">
                  {t('contact.whatsapp.title')}
                </span>
                <span className="font-mono font-semibold text-stone-900 group-hover:text-emerald-700 transition-colors block text-sm sm:text-base">
                  {COMPANY_INFO.phone}
                </span>
                <span className="text-emerald-600 font-medium block text-[11px]">
                  {t('contact.cta.chatWhatsapp')} →
                </span>
              </div>
            </a>

            {/* Email: cv.sentradigimarketing@gmail.com */}
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="p-4 sm:p-5 bg-white border border-stone-200 hover:border-stone-400 rounded-lg flex items-start gap-3.5 sm:gap-4 transition-colors group cursor-pointer"
            >
              <div className="p-2 sm:p-2.5 rounded-md bg-stone-100 text-stone-700 group-hover:bg-stone-200 transition-colors shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-0.5 text-xs">
                <span className="font-medium text-stone-500 uppercase tracking-wider text-[11px] block">
                  {t('contact.email.title')}
                </span>
                <span className="font-mono font-semibold text-stone-900 group-hover:text-stone-700 transition-colors block text-sm sm:text-base break-all">
                  {COMPANY_INFO.email}
                </span>
              </div>
            </a>
          </div>

          {/* Action Buttons: Contact Us & Chat on WhatsApp */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] flex-1 flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-emerald-700 hover:bg-emerald-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-emerald-900"
            >
              <WhatsAppIcon className="w-[19px] h-[19px]" />
              <span>{t('contact.cta.chatWhatsapp')}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('contact-inquiry-form');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="min-h-[44px] flex-1 flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-stone-900 bg-white hover:bg-stone-100 border border-stone-300 rounded-md transition-colors cursor-pointer active:bg-stone-200"
            >
              <Mail className="w-4 h-4" />
              <span>{t('contact.cta.contactUs')}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Inquiry Form */}
        <div id="contact-inquiry-form" className="lg:col-span-7 bg-white border border-stone-200 rounded-lg p-5 sm:p-8 shadow-xs">
          {submitted ? (
            <div className="space-y-5 sm:space-y-6">
              <div className="flex items-start gap-3.5 p-4 bg-stone-50 border border-stone-200 rounded-md">
                <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-sans text-lg font-semibold text-stone-900">
                    {t('confirm.recorded')}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {t('confirm.thankYou', {
                      name: formData.fullName,
                      company: formData.companyName,
                      id: submissionId,
                    })}
                  </p>
                </div>
              </div>

              {/* Summary Details */}
              <div className="p-4 bg-stone-50 border border-stone-200 rounded-md space-y-2 text-xs font-mono text-stone-700">
                <div className="flex justify-between border-b border-stone-200 pb-2">
                  <span className="text-stone-500 font-sans">{t('confirm.refCode')}</span>
                  <span className="font-bold text-stone-900">{submissionId}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200 pb-2">
                  <span className="text-stone-500 font-sans">{t('confirm.productFocus')}</span>
                  <span className="font-sans font-medium text-stone-900">{formData.productInterest}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200 pb-2">
                  <span className="text-stone-500 font-sans">{t('confirm.inquiryType')}</span>
                  <span className="font-sans text-stone-800">{formData.inquiryType}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200 pb-2">
                  <span className="text-stone-500 font-sans">{t('confirm.estVolume')}</span>
                  <span className="font-sans text-stone-800">{getVolumeLabel(formData.estimatedVolume)}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-stone-500 font-sans">{t('form.message')}:</span>
                  <span className="font-sans text-stone-800 text-right truncate max-w-xs">{formData.message}</span>
                </div>
              </div>

              {/* Honest Feedback Notice */}
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded text-xs text-amber-900 leading-relaxed">
                <span className="font-semibold block mb-0.5">{t('confirm.noticeTitle')}</span>
                {t('confirm.noticeDesc')}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="min-h-[44px] flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-stone-300 text-stone-700 hover:bg-stone-50 rounded-md transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>{t('confirm.copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-stone-500" />
                      <span>{t('confirm.copy')}</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://wa.me/6287823336560?text=${encodeURIComponent(
                    `Hello Indonesianeyelash, I have submitted an inquiry.\nRef: ${submissionId}\nName: ${formData.fullName}\nCompany: ${formData.companyName}\nProduct: ${formData.productInterest}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-emerald-700 text-white hover:bg-emerald-800 rounded-md transition-colors cursor-pointer text-center"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                  <span>{t('confirm.chatWhatsapp')}</span>
                </a>

                <a
                  href={generateMailtoLink()}
                  className="min-h-[44px] flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-stone-900 text-white hover:bg-stone-800 rounded-md transition-colors cursor-pointer text-center"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t('confirm.openEmail')}</span>
                </a>
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-[40px] px-3 text-xs text-stone-500 hover:text-stone-800 underline underline-offset-2 cursor-pointer"
                >
                  {t('confirm.another')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1 mb-4">
                <h3 className="font-sans text-lg sm:text-xl text-stone-900 font-semibold">
                  {t('contact.form.title')}
                </h3>
                <p className="text-xs text-stone-500">
                  {t('contact.form.subtitle')}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.fullName')} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={t('form.fullNamePlaceholder')}
                    className={`w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border rounded-md focus:outline-none focus:ring-1 ${
                      errors.fullName
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-stone-200 focus:ring-stone-900'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-rose-500 mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.companyName')} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder={t('form.companyNamePlaceholder')}
                    className={`w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border rounded-md focus:outline-none focus:ring-1 ${
                      errors.companyName
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-stone-200 focus:ring-stone-900'
                    }`}
                  />
                  {errors.companyName && (
                    <p className="text-[11px] text-rose-500 mt-1">{errors.companyName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.email')} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t('form.emailPlaceholder')}
                    className={`w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border rounded-md focus:outline-none focus:ring-1 ${
                      errors.email
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-stone-200 focus:ring-stone-900'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-rose-500 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.phone')}
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder={t('form.phonePlaceholder')}
                    className="w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.country')}
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder={t('form.countryPlaceholder')}
                    className="w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.objective')}
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        inquiryType: e.target.value as InquiryFormData['inquiryType'],
                      })
                    }
                    className="w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 cursor-pointer"
                  >
                    <option value="Sample Request">{t('form.obj.sample')}</option>
                    <option value="Wholesale Order">{t('form.obj.wholesale')}</option>
                    <option value="Distribution Inquiry">{t('form.obj.distribution')}</option>
                    <option value="General Business Inquiry">{t('form.obj.general')}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.productFocus')}
                  </label>
                  <input
                    type="text"
                    value={formData.productInterest}
                    onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                    placeholder={t('form.productFocusPlaceholder')}
                    className="w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.estimatedVolume')}
                  </label>
                  <select
                    value={formData.estimatedVolume}
                    onChange={(e) => setFormData({ ...formData, estimatedVolume: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 cursor-pointer"
                  >
                    <option value="Small Batch Wholesale (100–500 units)">{t('form.vol.small')}</option>
                    <option value="Medium Wholesale (500–2,000 units)">{t('form.vol.medium')}</option>
                    <option value="Commercial Volume (2,000+ units)">{t('form.vol.large')}</option>
                    <option value="Scope to be discussed">{t('form.vol.discuss')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t('form.message')} <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t('form.messagePlaceholder')}
                  className={`w-full px-3 py-2 text-xs text-stone-900 bg-white border rounded-md focus:outline-none focus:ring-1 ${
                    errors.message
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-stone-200 focus:ring-stone-900'
                  }`}
                />
                {errors.message && (
                  <p className="text-[11px] text-rose-500 mt-1">{errors.message}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-950"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t('form.submit')}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
