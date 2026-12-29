/**
 * Serve an image compressed and no wider than needed. Cloudinary resizes on the fly;
 * the cluster type photos in public/assets/cluster have a ready-made 600px WebP copy.
 */
export function optimizedImage(url: string, width = 800): string {
  if (url.startsWith('/assets/cluster/')) {
    return width <= 600 ? url.replace(/\.jpg$/, '-600.webp') : url;
  }
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);
}
