/**
 * ─────────────────────────────────────────────────────────────
 *  PHOTO GALLERY
 * ─────────────────────────────────────────────────────────────
 *  To use your own photos, replace the files in public/images/
 *  using the SAME file names (girl-1.jpg … memory-2.jpg).
 *  Portrait photos (4:5) look best; others are cropped to fit.
 *
 *  Want more photos? Add the file to public/images/ and add an
 *  entry below. Captions are short Tanglish lines.
 */
export type GalleryPhoto = {
  src: string;
  alt: string;
  /** Optional — leave it out for a photo with no caption. */
  caption?: string;
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/images/1.jpeg",
    alt: "My favourite smile"
  },
  {
    src: "/images/2.jpeg",
    alt: "Her looking beautiful"
  },
  {
    src: "/images/3.jpeg",
    alt: "A memory together"
  },
  {
    src: "/images/4.jpeg",
    alt: "Her candid moment"
  }
];
