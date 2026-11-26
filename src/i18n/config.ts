// Idiomas del sitio. Inglés es el principal (va en la raíz "/").
// Para agregar otro idioma: sumarlo aquí, crear su diccionario en ./dic y sus rutas en app/(xx)/xx/.
export const IDIOMAS = ['en', 'es'] as const;
export type Lang = (typeof IDIOMAS)[number];
export const PRINCIPAL: Lang = 'en';

export const NOMBRE_IDIOMA: Record<Lang, string> = { en: 'English', es: 'Español' };

export type Pagina = 'inicio' | 'variedades' | 'bouquets' | 'productos' | 'nosotros' | 'privacidad';

/** URL de cada página en cada idioma (slugs traducidos para SEO). */
export const RUTAS: Record<Pagina, Record<Lang, string>> = {
  inicio: { en: '/', es: '/es/' },
  variedades: { en: '/varieties/', es: '/es/variedades/' },
  bouquets: { en: '/bouquets/', es: '/es/bouquets/' },
  // Clave interna 'productos' = página de exportación (el cliente pidió enfocar el sitio solo en exportación).
  productos: { en: '/export/', es: '/es/exportacion/' },
  nosotros: { en: '/about/', es: '/es/quienes-somos/' },
  privacidad: { en: '/privacy/', es: '/es/privacidad/' },
};

/** Ancla de cada sección de productos por idioma. */
export const ANCLAS = {
  exportacion: { en: 'export', es: 'exportacion' },
  plantas: { en: 'plants', es: 'plantas' },
} as const;
export type Ancla = keyof typeof ANCLAS;

export function ruta(p: Pagina, l: Lang, ancla?: Ancla) {
  return RUTAS[p][l] + (ancla ? `#${ANCLAS[ancla][l]}` : '');
}

/** Para metadata: canonical + hreflang de una página. */
export function alternos(p: Pagina, l: Lang) {
  return {
    canonical: RUTAS[p][l],
    languages: { ...Object.fromEntries(IDIOMAS.map((x) => [x, RUTAS[p][x]])), 'x-default': RUTAS[p][PRINCIPAL] },
  };
}

/** Texto en varios idiomas. */
export type T = Record<Lang, string>;
