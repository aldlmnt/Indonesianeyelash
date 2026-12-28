import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Copy, Check, Mail, AlertTriangle } from 'lucide-react';
import { InquiryFormData } from '../../types';
import { COMPANY_INFO } from '../../data/company';
import { useLanguage } from '../../i18n/LanguageContext';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { inquiryWhatsAppUrl } from '../../utils/inquiry';
import {
  getInquiryDraft,
  updateInquiryDraft,
  clearInquiryDraft,
  hasUnsavedDraft,
  subscribeInquiryDraft,
} from '../../data/inquiryDraftStore';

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

  // Persistent form data from the application-level draft store
  const [formData, setFormData] = useState<InquiryFormData>(getInquiryDraft);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState('');
  const [copied, setCopied] = useState(false);
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);

  // Bottom-Sheet Expansion state: compact vs full-screen mode
  const [isExpanded, setIsExpanded] = useState(false);

  // Animation and mount lifecycle states
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isOpenState, setIsOpenState] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Swipe gesture touch tracking
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartYRef = useRef(0);
  const touchCurrentYRef = useRef(0);
  const touchStartTimeRef = useRef(0);
  const contentRef = useRef<HTMLDivElement>(null);

  // Subscribe to persistent draft store so data remains synchronized across renders
  useEffect(() => {
    return subscribeInquiryDraft((newDraft) => {
      setFormData(newDraft);
    });
  }, []);

  // Sync preselectedProduct if provided and not yet customized
  useEffect(() => {
    if (preselectedProduct) {
      updateInquiryDraft({ productInterest: preselectedProduct });
    }
  }, [preselectedProduct]);

  // Synchronize with parent isOpen prop
  useEffect(() => {
    if (isOpen) {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setIsRendered(true);
      setIsClosing(false);
      setShowDiscardConfirm(false);
      setDragY(0);
      setIsDragging(false);

      // Brief frame delay ensures initial render mounts below viewport at translateY(100%),
      // triggering a distinct upward slide into translateY(0)
      const openTimer = setTimeout(() => {
        setIsOpenState(true);
      }, 20);
      return () => clearTimeout(openTimer);
    } else {
      // Parent closed or initial closed state
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setIsRendered(false);
      setIsOpenState(false);
      setIsClosing(false);
      setIsExpanded(false);
      setDragY(0);
      setIsDragging(false);
    }
  }, [isOpen]);

  // Lock background body scroll when bottom sheet is open
  useEffect(() => {
    if (isRendered && !isClosing) {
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
  }, [isRendered, isClosing]);

  // Update input values in persistent draft store (never lost upon closing!)
  const handleFieldChange = (field: keyof InquiryFormData, value: string) => {
    updateInquiryDraft({ [field]: value });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  // Single, reliable close function shared by:
  // - X close button
  // - Swipe-down dismissal
  // - Save & Close button
  // - Escape key
  // - Backdrop click
  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    setIsOpenState(false);
    setIsDragging(false);
    setDragY(0);

    // Immediately restore body scroll
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';

    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }

    // Wait for the slide-down animation (260ms), then notify parent to unmount
    closeTimerRef.current = setTimeout(() => {
      setIsRendered(false);
      setIsClosing(false);
      setIsExpanded(false);
      onClose();
    }, 260);
  };

  // Keyboard navigation: Escape key closes sheet (preserving draft!)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isRendered && !isClosing) {
        if (showDiscardConfirm) {
          setShowDiscardConfirm(false);
        } else {
          handleClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRendered, isClosing, showDiscardConfirm]);

  // Swipe gesture handling for the designated top drag handle and header title
  const handleDragStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartYRef.current = e.touches[0].clientY;
    touchCurrentYRef.current = e.touches[0].clientY;
    touchStartTimeRef.current = Date.now();
    setIsDragging(true);
  };

  const handleDragMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentY = e.touches[0].clientY;
    const deltaY = currentY - touchStartYRef.current;
    touchCurrentYRef.current = currentY;

    if (deltaY > 0) {
      // Downward drag
      if (isExpanded) {
        setDragY(Math.min(deltaY * 0.35, 90));
      } else {
        setDragY(deltaY);
      }
    } else if (!isExpanded && deltaY < -25) {
      // Upward drag in compact mode: expand to full screen
      setIsExpanded(true);
      setIsDragging(false);
      setDragY(0);
    }
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const deltaY = touchCurrentYRef.current - touchStartYRef.current;
    const elapsed = Date.now() - touchStartTimeRef.current;
    const velocity = deltaY / Math.max(elapsed, 1);

    if (isExpanded) {
      // IN FULL-SCREEN MODE: Downward swipe collapses to compact mode first!
      if (deltaY > 40 || (deltaY > 20 && velocity > 0.3)) {
        setIsExpanded(false);
        setDragY(0);
        if (contentRef.current) {
          contentRef.current.scrollTop = 0;
        }
      } else {
        setDragY(0);
      }
    } else {
      // IN COMPACT MODE: Downward swipe closes the popup completely!
      if (deltaY > 75 || (deltaY > 25 && velocity > 0.35)) {
        handleClose();
      } else {
        setDragY(0);
      }
    }
  };

  // Automatically expand to full-screen when scrolling down inside the form on mobile
  const handleContentScroll = () => {
    if (!contentRef.current) return;
    if (contentRef.current.scrollTop > 8 && !isExpanded && window.innerWidth < 640) {
      setIsExpanded(true);
    }
  };

  // Content touch handlers: ONLY active when form is at top (scrollTop <= 2)
  const handleContentTouchStart = (e: React.TouchEvent) => {
    if (!contentRef.current || contentRef.current.scrollTop > 2) return;
    if (e.touches.length !== 1) return;
    touchStartYRef.current = e.touches[0].clientY;
    touchStartTimeRef.current = Date.now();
  };

  const handleContentTouchEnd = (e: React.TouchEvent) => {
    if (!contentRef.current || contentRef.current.scrollTop > 2) return;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
    const elapsed = Date.now() - touchStartTimeRef.current;
    const velocity = deltaY / Math.max(elapsed, 1);

    if (deltaY > 55 || (deltaY > 25 && velocity > 0.35)) {
      if (isExpanded) {
        setIsExpanded(false);
        setDragY(0);
        if (contentRef.current) {
          contentRef.current.scrollTop = 0;
        }
      } else {
        handleClose();
      }
    }
  };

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
    // Keep the draft: the WhatsApp, email, and copy buttons on the next screen still need it
  };

  const handleConfirmDiscard = () => {
    clearInquiryDraft();
    setShowDiscardConfirm(false);
    handleClose();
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

  const handleStartAnother = () => {
    setSubmitted(false);
    setSubmissionId('');
    clearInquiryDraft();
  };

  if (!isRendered) return null;

  const hasDraftContent = hasUnsavedDraft();

  return (
    <div
      className={`bottom-sheet-overlay fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-end sm:items-end justify-center select-none ${
        isOpenState && !isClosing ? 'is-open' : isClosing ? 'is-closing' : ''
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget && !showDiscardConfirm) {
          handleClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      {/* Bottom Sheet Card with visible translateY(100%) -> translateY(0) sliding animation */}
      <div
        style={
          isDragging && !isClosing
            ? {
                transform: `translate3d(0, ${Math.max(0, dragY)}px, 0)`,
                WebkitTransform: `translate3d(0, ${Math.max(0, dragY)}px, 0)`,
                transition: 'none',
              }
            : undefined
        }
        className={`bottom-sheet-card relative w-full max-w-2xl bg-white border-t sm:border border-stone-200/90 rounded-t-2xl sm:rounded-t-3xl sm:rounded-b-2xl shadow-2xl overflow-hidden flex flex-col sm:mb-4 select-text ${
          isExpanded
            ? 'h-[100dvh] max-h-[100dvh] rounded-t-none sm:rounded-2xl sm:h-[92dvh] sm:max-h-[92dvh]'
            : 'h-auto max-h-[84dvh] sm:max-h-[88dvh]'
        } ${isOpenState && !isClosing ? 'is-open' : isClosing ? 'is-closing' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Designated Drag Handle Bar (Top of sheet) */}
        <div
          onTouchStart={handleDragStart}
          onTouchMove={handleDragMove}
          onTouchEnd={handleDragEnd}
          className="w-full pt-3 pb-1.5 flex flex-col items-center justify-center cursor-grab active:cursor-grabbing select-none shrink-0 bg-[#FAF8F5]"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-label="Toggle compact and full-screen view"
        >
          <div className="w-12 h-1.5 bg-stone-300 hover:bg-stone-400 rounded-full transition-colors" />
        </div>

        {/* Sticky Header with Title and Close Button ONLY */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3 border-b border-stone-200 bg-[#FAF8F5] shrink-0 sticky top-0 z-20 select-none">
          {/* Header Title Area (drag-enabled) */}
          <div
            onTouchStart={handleDragStart}
            onTouchMove={handleDragMove}
            onTouchEnd={handleDragEnd}
            className="flex-1 min-w-0 pr-3 cursor-grab active:cursor-grabbing"
          >
            <div className="flex items-center gap-2">
              <h2 id="inquiry-modal-title" className="font-sans text-base sm:text-lg font-bold text-stone-900 truncate">
                {submitted ? t('confirm.recorded') : t('modal.title')}
              </h2>
            </div>
            <p className="text-xs text-stone-500 mt-0.5 truncate">
              {t('modal.subtitle')}
            </p>
          </div>

          {/* Close Button ONLY (Reliably accessible on touch and desktop, never blocked) */}
          <div className="flex items-center shrink-0 relative z-50 pointer-events-auto">
            <button
              type="button"
              onClick={handleClose}
              className="relative z-50 min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-stone-500 hover:text-stone-900 active:text-stone-950 hover:bg-stone-200/80 active:bg-stone-300 rounded-md transition-colors cursor-pointer pointer-events-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-800"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 stroke-[2.25]" />
            </button>
          </div>
        </div>

        {/* Scrollable Form Content */}
        <div
          ref={contentRef}
          onScroll={handleContentScroll}
          onTouchStart={handleContentTouchStart}
          onTouchEnd={handleContentTouchEnd}
          className="p-5 sm:p-6 overflow-y-auto flex-grow overscroll-contain pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]"
        >
          {/* Explicit Discard Draft Confirmation Prompt */}
          {showDiscardConfirm ? (
            <div className="p-5 bg-rose-50 border border-rose-200 rounded-xl space-y-3.5 my-2">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-rose-950">
                    {t('form.discardTitle')}
                  </h4>
                  <p className="text-xs text-rose-700 leading-relaxed font-normal">
                    {t('form.discardDesc')}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDiscardConfirm(false)}
                  className="min-h-[42px] px-4 py-2 text-xs font-medium text-stone-700 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors cursor-pointer"
                >
                  {t('form.keepEditing')}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDiscard}
                  className="min-h-[42px] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-rose-600 hover:bg-rose-700 rounded-md transition-colors cursor-pointer shadow-xs"
                >
                  {t('form.confirmDiscard')}
                </button>
              </div>
            </div>
          ) : submitted ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3.5 p-4 bg-stone-50 border border-stone-200 rounded-md">
                <Send className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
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
                  href={inquiryWhatsAppUrl(formData, submissionId, getVolumeLabel(formData.estimatedVolume))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-emerald-700 text-white hover:bg-emerald-800 rounded-md transition-colors cursor-pointer text-center"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                  <span>{t('confirm.chatWhatsapp')}</span>
                </a>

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
                  onClick={handleStartAnother}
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
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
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

                {/* Company Name */}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.companyName')} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => handleFieldChange('companyName', e.target.value)}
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
                {/* Business Email */}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.email')} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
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

                {/* Phone / WhatsApp */}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.phone')}
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder={t('form.phonePlaceholder')}
                    className="w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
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
                    onChange={(e) => handleFieldChange('productInterest', e.target.value)}
                    placeholder={t('form.productFocusPlaceholder')}
                    className="w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                  />
                </div>

                {/* Inquiry Objective */}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    {t('form.objective')}
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) =>
                      handleFieldChange('inquiryType', e.target.value as InquiryFormData['inquiryType'])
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

              {/* Estimated Order Volume / Scope */}
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t('form.estimatedVolume')}
                </label>
                <select
                  value={formData.estimatedVolume}
                  onChange={(e) => handleFieldChange('estimatedVolume', e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 cursor-pointer"
                >
                  <option value="Small Batch Wholesale (100–500 units)">{t('form.vol.small')}</option>
                  <option value="Medium Wholesale (500–2,000 units)">{t('form.vol.medium')}</option>
                  <option value="Commercial Volume (2,000+ units)">{t('form.vol.large')}</option>
                  <option value="Scope to be discussed">{t('form.vol.discuss')}</option>
                </select>
              </div>

              {/* Message / Additional Notes */}
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t('form.message')} <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={isExpanded ? 5 : 3}
                  value={formData.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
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

              {/* Action Buttons: Discard Draft option + Save & Close + Submit */}
              <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {hasDraftContent ? (
                  <button
                    type="button"
                    onClick={() => setShowDiscardConfirm(true)}
                    className="min-h-[44px] px-3 py-2 text-xs font-medium text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-md transition-colors cursor-pointer text-left sm:text-center"
                  >
                    {t('form.discardDraft')}
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="min-h-[44px] flex-1 sm:flex-initial px-4 py-2 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-md transition-colors cursor-pointer text-center"
                  >
                    {t('form.closeSave')}
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] flex-1 sm:flex-initial px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-950 text-center"
                  >
                    {t('form.reviewSubmit')}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
