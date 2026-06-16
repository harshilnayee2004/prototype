export function getMediaUrl(path) {
  if (!path) return '';
  // If it's already an absolute HTTP URL, return as-is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  
  const r2Url = process.env.NEXT_PUBLIC_R2_URL || '';
  if (r2Url) {
    // Ensure trailing slash on CDN prefix and remove leading slash on path if present
    const prefix = r2Url.endsWith('/') ? r2Url : `${r2Url}/`;
    const cleanPath = path.startsWith('/') ? path.substring(1) : path;
    return `${prefix}${cleanPath}`;
  }
  
  return path;
}
