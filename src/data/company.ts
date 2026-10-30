export interface CompanyInfo {
  name: string;
  legalEntity: string;
  tagline: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  location: string;
  businessFocus: {
    title: string;
    description: string;
  }[];
  companyValues: {
    title: string;
    description: string;
  }[];
}

export const COMPANY_INFO: CompanyInfo = {
  name: 'SENTRA DIGIMARKET',
  legalEntity: 'CV Sentra Digimarket',
  tagline: 'Beauty Product Development & Private Label Solutions',
  email: 'cv.sentradigimarketing@gmail.com',
  phone: '+62 878-2333-6560',
  whatsappUrl: 'https://wa.me/6287823336560',
  location: 'Semarang, Indonesia',
  businessFocus: [
    {
      title: 'No-Brand Eyelash Supply',
      description: 'Delivering unbranded eyelash collections designed for beauty labels, retailers, and distributors looking to curate or brand premium lash lines.',
    },
    {
      title: 'Versatile Product Catalog',
      description: 'Covering key eyelash segments including cluster lashes, magnetic strip lashes, and classic regular strip lashes.',
    },
    {
      title: 'Direct Client Inquiry Channel',
      description: 'Providing a streamlined inquiry workflow for bulk orders, trial sample batches, and business collaboration requests.',
    },
  ],
  companyValues: [
    {
      title: 'Product Consistency',
      description: 'Maintaining uniform curl retention, band flexibility, and fiber cleanliness across all catalog references.',
    },
    {
      title: 'Transparent Communication',
      description: 'Clear, straightforward correspondence regarding catalog references, sample availability, and packaging formats.',
    },
    {
      title: 'Reliable Collaboration',
      description: 'Building long-term supply relationships with international and domestic beauty businesses.',
    },
  ],
};
