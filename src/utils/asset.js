/**
 * Resolves public/ asset paths (like "/photos/story-1.svg" or "/music/our-song.mp3")
 * so they work both at domain roots (/) and inside subfolders (./) when built.
 */
export function resolveAssetPath(assetPath) {
  if (!assetPath) return '';
  if (/^(https?:)?\/\//i.test(assetPath) || assetPath.startsWith('data:')) {
    return assetPath;
  }
  const clean = assetPath.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}
