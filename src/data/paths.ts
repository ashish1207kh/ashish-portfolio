export function asset(path: string) {
  if (process.env.NEXT_PUBLIC_FILE_PREVIEW === 'yes') {
    const offline = window as Window & { portfolioAssets?: Record<string, string> };
    return offline.portfolioAssets?.[path] || './public' + path;
  }
  return path;
}
export const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
export const projectPath = (name: string) => '/projects/' + slug(name);
export const number = (i: number) => String(i).padStart(2, '0');
