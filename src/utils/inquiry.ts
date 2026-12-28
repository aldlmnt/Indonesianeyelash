import { COMPANY_INFO } from '../data/company';
import { InquiryFormData } from '../types';

/** WhatsApp link with the whole inquiry pre-filled, so nothing the visitor typed is lost. */
export function inquiryWhatsAppUrl(form: InquiryFormData, refId: string, volumeLabel: string): string {
  const text = [
    'Hello Sentra Digimarket, I would like to send an inquiry.',
    `Ref: ${refId}`,
    `Name: ${form.fullName}`,
    `Company: ${form.companyName}`,
    `Email: ${form.email}`,
    form.phone && `Phone: ${form.phone}`,
    form.country && `Country: ${form.country}`,
    `Product: ${form.productInterest}`,
    `Type: ${form.inquiryType}`,
    `Volume: ${volumeLabel}`,
    `Message: ${form.message}`,
  ]
    .filter(Boolean)
    .join('\n');
  return `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
