import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, Copy, Check, Mail } from 'lucide-react';
import { InquiryFormData } from '../../types';
import { COMPANY_INFO } from '../../data/company';
import { useLanguage } from '../../i18n/LanguageContext';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProduct?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  preselectedProduct = '',
}) => {
  const { t } = useLanguage();

  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    productInterest: preselectedProduct || 'General Catalog Inquiry',
    inquiryType: 'Sample Request',
    estimatedVolume: 'Small Batch Wholesale (100–500 units)',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState('');
  const [copied, setCopied] = useState(false);

  // Animation states: isRendered keeps DOM in place, isVisible triggers smooth transitions
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);
  const closingTimeoutRef = useRef<number | null>(null);
  const isClosingRef = useRef(false);

  // Sync preselectedProduct when updated
  useEffect(() => {
    if (preselectedProduct) {
      setFormData((prev) => ({ ...prev, productInterest: preselectedProduct }));
    }
  }, [preselectedProduct]);

  // Handle smooth entrance and exit transitions
  useEffect(() => {
    if (isOpen) {
      if (closingTimeoutRef.current) {
        clearTimeout(closingTimeoutRef.current);
        closingTimeoutRef.current = null;
      }
      isClosingRef.current = false;
      setIsRendered(true);

      // Double requestAnimationFrame ensures initial paint before animating in
      const frame1 = requestAnimationFrame(() => {
        const frame2 = requestAnimationFrame(() => {
          setIsVisible(true);
        });
        return () => cancelAnimationFrame(frame2);
      });
      return () => cancelAnimationFrame(frame1);
    } else {
      setIsVisible(false);
      setIsRendered(false);
      isClosingRef.current = false;
    }
  }, [isOpen]);

  // Lock background scroll when modal is open and prevent scroll jump
  useEffect(() => {
    if (isRendered) {
      const originalOverflow = document.body.style.overflow;
      const originalPaddingRight = document.body.style.paddingRight;

      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
      document.body.style.overflow = 'hidden';

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
      };
    }
  }, [isRendered]);

  // Smooth close handler: fades out overlay & moves popup slightly downward, then notifies parent
  const handleClose = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    setIsVisible(false);

    closingTimeoutRef.current = window.setTimeout(() => {
      onClose();
      setIsRendered(false);
      isClosingRef.current = false;
    }, 300); // 300ms matches CSS transition duration
  };

  // Handle escape key to trigger smooth close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isRendered && !isClosingRef.current) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRendered]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (closingTimeoutRef.current) {
        clearTimeout(closingTimeoutRef.current);
      }
    };
  }, []);

  // Format volume label with internationalized support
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

  if (!isRendered) return null;

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof InquiryFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = t('form.err.fullName');
    }
    if (!formData.companyName.trim()) {
      newErrors.companyName = t('form.err.companyName');
    }
    if (!formData.email.trim()) {
      newErrors.email = t('form.err.email');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('form.err.emailValid');
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = t('form.err.message');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refId = `CSD-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmissionId(refId);
    setSubmitted(true);
  };

  const generateEmailDraftBody = () => {
    return encodeURIComponent(
      `Dear Sentra Digimarket Team,\n\n` +
      `I would like to submit a business inquiry regarding your eyelash manufacturing solutions.\n\n` +
      `Inquiry Reference: ${submissionId}\n` +
      `Full Name: ${formData.fullName}\n` +
      `Company: ${formData.companyName}\n` +
      `Country: ${formData.country || 'Not specified'}\n` +
      `Phone/WhatsApp: ${formData.phone || 'Not specified'}\n` +
      `Product of Interest: ${formData.productInterest}\n` +
      `Inquiry Type: ${formData.inquiryType}\n` +
      `Estimated Volume: ${getVolumeLabel(formData.estimatedVolume)}\n\n` +
      `Inquiry Message:\n${formData.message}\n\n` +
      `Looking forward to your reply.\n`
    );
  };

  const handleCopySummary = () => {
    const text =
      `SENTRA DIGIMARKET - PRODUCT & MANUFACTURING INQUIRY\n` +
      `Reference: ${submissionId}\n` +
      `Name: ${formData.fullName}\n` +
      `Company: ${formData.companyName}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Product Interest: ${formData.productInterest}\n` +
      `Inquiry Type: ${formData.inquiryType}\n` +
      `Estimated Volume: ${getVolumeLabel(formData.estimatedVolume)}\n` +
      `Message: ${formData.message}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmissionId('');
    setFormData({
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
    handleClose();
  };

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto transition-opacity duration-300 ease-linear motion-reduce:transition-none ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div
        className={`relative w-full max-w-xl bg-white border border-stone-200 rounded-lg shadow-2xl overflow-hidden my-auto max-h-[calc(100dvh-2rem)] flex flex-col transform transition-all duration-300 ease-linear motion-reduce:transition-none motion-reduce:transform-none ${
          isVisible
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-3 scale-[0.98]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-stone-200 bg-[#FAF8F5] shrink-0">
          <div>
            <h2 id="inquiry-modal-title" className="font-sans text-lg sm:text-xl font-semibold text-stone-900">
              {submitted ? t('confirm.recorded') : t('modal.title')}
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              {t('modal.subtitle')}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center p-1.5 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-md transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 stroke-[2.25]" />
          </button>
        </div>

        {/* Content (Scrollable) */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-grow">
          {submitted ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3.5 p-4 bg-stone-50 border border-stone-200 rounded-md">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-stone-900">
                    {t('confirm.title')}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {t('confirm.thankYou', {
                      name: formData.fullName,
                      company: formData.companyName,
                      id: submissionId,
                    })}
                  </p>
                </div>
              </div>

              {/* Inquiry Details Summary Box */}
              <div className="bg-stone-50 border border-stone-200 rounded-md p-4 text-xs space-y-2 font-mono text-stone-700">
                <div className="flex justify-between border-b border-stone-200 pb-1.5">
                  <span className="text-stone-500 font-sans">{t('confirm.refCode')}</span>
                  <span className="font-bold text-stone-900">{submissionId}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200 pb-1.5">
                  <span className="text-stone-500 font-sans">{t('confirm.productFocus')}</span>
                  <span className="font-sans font-medium text-stone-900">{formData.productInterest}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200 pb-1.5">
                  <span className="text-stone-500 font-sans">{t('confirm.inquiryType')}</span>
                  <span className="font-sans text-stone-800">{formData.inquiryType}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200 pb-1.5">
                  <span className="text-stone-500 font-sans">{t('confirm.estVolume')}</span>
                  <span className="font-sans text-stone-800">{getVolumeLabel(formData.estimatedVolume)}</span>
                </div>
                <div className="flex justify-between pt-0.5">
                  <span className="text-stone-500 font-sans">{t('confirm.contactEmail')}</span>
                  <span className="font-sans text-stone-800">{formData.email}</span>
                </div>
              </div>

              {/* Operational Status Note */}
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded text-xs text-amber-900 leading-relaxed">
                <span className="font-semibold block mb-0.5">{t('confirm.noticeTitle')}</span>
                {t('confirm.noticeDesc')}
              </div>

              {/* Action Buttons */}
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
                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                    `[Inquiry ${submissionId}] ${formData.inquiryType} - ${formData.companyName}`
                  )}&body=${generateEmailDraftBody()}`}
                  className="min-h-[44px] flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-stone-900 text-white hover:bg-stone-800 rounded-md transition-colors cursor-pointer text-center"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t('confirm.openEmail')}</span>
                </a>
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[40px] px-3 text-xs text-stone-500 hover:text-stone-800 underline underline-offset-2 cursor-pointer"
                >
                  {t('confirm.another')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.fullName')} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={t('form.fullNamePlaceholder')}
                    className={`w-full min-h-[40px] px-3 py-2 text-xs text-stone-900 bg-white border rounded-md focus:outline-none focus:ring-1 ${
                      errors.fullName
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-stone-200 focus:ring-stone-900'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-rose-500 mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.companyName')} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder={t('form.companyNamePlaceholder')}
                    className={`w-full min-h-[40px] px-3 py-2 text-xs text-stone-900 bg-white border rounded-md focus:outline-none focus:ring-1 ${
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
                {/* Business Email */}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.email')} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t('form.emailPlaceholder')}
                    className={`w-full min-h-[40px] px-3 py-2 text-xs text-stone-900 bg-white border rounded-md focus:outline-none focus:ring-1 ${
                      errors.email
                        ? 'border-rose-400 focus:ring-rose-400'
                        : 'border-stone-200 focus:ring-stone-900'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-rose-500 mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Phone / WhatsApp */}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.phone')}
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder={t('form.phonePlaceholder')}
                    className="w-full min-h-[40px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Product Focus */}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.productFocus')}
                  </label>
                  <input
                    type="text"
                    value={formData.productInterest}
                    onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                    placeholder={t('form.productFocusPlaceholder')}
                    className="w-full min-h-[40px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                  />
                </div>

                {/* Inquiry Objective (Preserved separately as required) */}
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
                    className="w-full min-h-[40px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 cursor-pointer"
                  >
                    <option value="Sample Request">{t('form.obj.sample')}</option>
                    <option value="Wholesale Order">{t('form.obj.wholesale')}</option>
                    <option value="Distribution Inquiry">{t('form.obj.distribution')}</option>
                    <option value="General Business Inquiry">{t('form.obj.general')}</option>
                  </select>
                </div>
              </div>

              {/* Estimated Order Volume / Scope (Strictly 4 options starting at 100 units) */}
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t('form.estimatedVolume')}
                </label>
                <select
                  value={formData.estimatedVolume}
                  onChange={(e) => setFormData({ ...formData, estimatedVolume: e.target.value })}
                  className="w-full min-h-[40px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 cursor-pointer"
                >
                  <option value="Small Batch Wholesale (100–500 units)">{t('form.vol.small')}</option>
                  <option value="Medium Wholesale (500–2,000 units)">{t('form.vol.medium')}</option>
                  <option value="Commercial Volume (2,000+ units)">{t('form.vol.large')}</option>
                  <option value="Scope to be discussed">{t('form.vol.discuss')}</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t('form.message')} <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={3}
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

              {/* Footer CTA */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="min-h-[44px] px-4 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 cursor-pointer"
                >
                  {t('form.cancel')}
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-950"
                >
                  {t('form.reviewSubmit')}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
