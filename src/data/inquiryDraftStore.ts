import { InquiryFormData } from '../types';

export const DEFAULT_INQUIRY_FORM: InquiryFormData = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  country: '',
  productInterest: 'General Catalog Inquiry',
  inquiryType: 'Sample Request',
  estimatedVolume: 'Small Batch Wholesale (100–500 units)',
  message: '',
};

const STORAGE_KEY = 'sentra_digimarket_inquiry_draft_v1';

// In-memory singleton state so unmounting never destroys draft data
let currentDraft: InquiryFormData = (() => {
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...DEFAULT_INQUIRY_FORM, ...parsed };
      }
    } catch {
      // Fallback to default
    }
  }
  return { ...DEFAULT_INQUIRY_FORM };
})();

type Listener = (data: InquiryFormData) => void;
const listeners = new Set<Listener>();

export const getInquiryDraft = (): InquiryFormData => {
  return { ...currentDraft };
};

export const updateInquiryDraft = (updates: Partial<InquiryFormData>): void => {
  currentDraft = { ...currentDraft, ...updates };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDraft));
    } catch {
      // ignore quota errors
    }
  }
  listeners.forEach((listener) => listener(currentDraft));
};

export const clearInquiryDraft = (): void => {
  currentDraft = { ...DEFAULT_INQUIRY_FORM };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  listeners.forEach((listener) => listener(currentDraft));
};

export const hasUnsavedDraft = (): boolean => {
  return (
    currentDraft.fullName.trim() !== '' ||
    currentDraft.companyName.trim() !== '' ||
    currentDraft.email.trim() !== '' ||
    currentDraft.phone.trim() !== '' ||
    (currentDraft.productInterest.trim() !== '' && currentDraft.productInterest !== 'General Catalog Inquiry') ||
    currentDraft.message.trim() !== ''
  );
};

export const subscribeInquiryDraft = (listener: Listener): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
