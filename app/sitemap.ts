import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap { return ['es','en'].map(lang => ({url:`https://galvz.com.mx/${lang}`})); }
