/**
 * Visual Results & Gallery Data for CV Sentra Digimarket
 * 
 * ============================================================================
 * HOW TO MANAGE GALLERY IMAGES:
 * 1. Add your image files or Cloudinary URLs below.
 * 2. To replace an image: change the 'imageUrl' string below.
 * 3. To add a new image: copy and add a new item into the GALLERY_IMAGES array.
 * 4. To reorder images: cut and paste the items in your desired order.
 * 5. To remove an image: delete the object from the array.
 * ============================================================================
 */

export interface GalleryImage {
  id: string;
  imageUrl: string;
  alt: string;
  aspectRatioClass?: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'img-01',
    imageUrl: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263540/WhatsApp_Image_2026-10-29_at_15.44.44_5.jpg',
    alt: 'Eyelash look reference 01',
    aspectRatioClass: 'aspect-[4/5]',
  },
  {
    id: 'img-02',
    imageUrl: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263539/WhatsApp_Image_2026-10-29_at_15.44.44.jpg',
    alt: 'Eyelash look reference 02',
    aspectRatioClass: 'aspect-[4/5]',
  },
  {
    id: 'img-03',
    imageUrl: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263539/WhatsApp_Image_2026-10-29_at_15.44.44_4.jpg',
    alt: 'Eyelash look reference 03',
    aspectRatioClass: 'aspect-[4/5]',
  },
  {
    id: 'img-04',
    imageUrl: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263538/WhatsApp_Image_2026-10-29_at_15.44.44_2.jpg',
    alt: 'Eyelash look reference 04',
    aspectRatioClass: 'aspect-[4/5]',
  },
  {
    id: 'img-05',
    imageUrl: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263539/WhatsApp_Image_2026-10-29_at_15.44.44_3.jpg',
    alt: 'Eyelash look reference 05',
    aspectRatioClass: 'aspect-[4/5]',
  },
  {
    id: 'img-06',
    imageUrl: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263538/WhatsApp_Image_2026-10-29_at_15.44.44_1.jpg',
    alt: 'Eyelash look reference 06',
    aspectRatioClass: 'aspect-[4/5]',
  },
];

// Backwards-compatible alias
export const RESULTS_ITEMS = GALLERY_IMAGES;
