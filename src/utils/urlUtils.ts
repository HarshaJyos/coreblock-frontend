// utils/urlUtils.ts
export const generateSlugUrl = (basePath: string, slug: string): string => {
  // Ensure slug is URL-safe
  const cleanSlug = slug
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
    
  return `${basePath}/${cleanSlug}`;
};

export const getCanonicalUrl = (path: string): string => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://yourblog.com';
  return `${baseUrl}${path}`;
};