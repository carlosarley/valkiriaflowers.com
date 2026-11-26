import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_VISTA_PREVIA) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: 'https://valkiriaflowers.com/sitemap.xml' };
}
