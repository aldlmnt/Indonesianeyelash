export type ProductCategory = 'cluster' | 'magnetic' | 'regular' | 'eyeliner-magnetic';

export type CategoryFilterType = 'all' | ProductCategory;

export interface Product {
  id: string;
  name: string;
  nameId?: string;
  code: string;
  codeId?: string;
  category: ProductCategory;
  categoryLabel: string;
  categoryLabelId?: string;
  description: string;
  descriptionId?: string;
  styleProfile: string;
  styleProfileId?: string;
  bandType?: string;
  bandTypeId?: string;
  density?: string;
  densityId?: string;
  shape?: string;
  shapeId?: string;
  format?: string;
  formatId?: string;
  imageUrl: string;
  galleryImages: string[];
  isFeatured?: boolean;
}

export interface InquiryFormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  productInterest: string;
  inquiryType: 'Sample Request' | 'Wholesale Order' | 'Distribution Inquiry' | 'General Business Inquiry';
  estimatedVolume: string;
  message: string;
}

export interface InquirySubmission {
  id: string;
  timestamp: string;
  data: InquiryFormData;
}
