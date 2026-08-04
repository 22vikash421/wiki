import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap { const base=process.env.NEXT_PUBLIC_SITE_URL||'https://wiki.example.com'; return ['','/articles','/write','/dashboard'].map(route=>({url:`${base}${route}`,lastModified:new Date(),changeFrequency:'daily',priority:route===''?1:.7})); }
