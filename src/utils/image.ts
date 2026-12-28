/** Serve a Cloudinary image compressed, in a modern format, and no wider than needed. */
export function optimizedImage(url: string, width = 800): string {
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);
}
