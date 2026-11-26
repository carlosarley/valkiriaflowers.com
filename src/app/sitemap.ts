import type { MetadataRoute } from 'next';
import { IDIOMAS, RUTAS, type Pagina } from '@/i18n/config';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

const PRIORIDAD: Record<Pagina, number> = { inicio: 1, variedades: 0.9, bouquets: 0.9, productos: 0.9, nosotros: 0.7, privacidad: 0.2 };

// Cada URL declara sus versiones en los otros idiomas (hreflang) para Google.
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(RUTAS) as Pagina[]).flatMap((p) =>
    IDIOMAS.map((l) => ({
      url: `${SITE.url}${RUTAS[p][l]}`,
      lastModified: new Date(),
      priority: l === 'en' ? PRIORIDAD[p] : PRIORIDAD[p] - 0.1,
      alternates: { languages: Object.fromEntries(IDIOMAS.map((x) => [x, `${SITE.url}${RUTAS[p][x]}`])) },
    })),
  );
}
