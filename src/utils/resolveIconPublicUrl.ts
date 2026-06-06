import type { Icon } from '../entities/Icon';

/**
 * Prefer `folder_path` + `file_name` (served from app webroot, e.g. Vite `public/`).
 * Fall back to legacy `image_url` when either part is missing.
 */
export function resolveIconPublicUrl(icon: Icon | null | undefined): string | null {
  if (icon == null) {
    return null;
  }
  const folderRaw = icon.folderPath;
  const fileRaw = icon.fileName;
  const folder = typeof folderRaw === 'string' ? folderRaw.trim() : '';
  const file = typeof fileRaw === 'string' ? fileRaw.trim() : '';
  if (folder.length > 0 && file.length > 0) {
    const dir = folder.endsWith('/') ? folder.slice(0, -1) : folder;
    const name = file.startsWith('/') ? file.slice(1) : file;
    const joined = dir.startsWith('/') ? `${dir}/${name}` : `/${dir}/${name}`;
    return joined.replace(/\/{2,}/g, '/');
  }
  const legacy = icon.imageUrl;
  if (typeof legacy !== 'string') {
    return null;
  }
  const t = legacy.trim();
  return t.length > 0 ? t : null;
}
