import type { Metadata, Viewport } from 'next';
import { Figtree, Fraunces } from 'next/font/google';
import type { ReactNode } from 'react';
import { alternos, type Lang, type Pagina } from '@/i18n/config';
import { META, UI } from '@/i18n/textos';
import { SITE, wa } from '@/lib/site';
import Footer from './Footer';
import Header from './Header';
import { IconoWhatsApp } from './Iconos';
import { PedidoProvider } from './Pedido';
import Cookies from './Cookies';
import { CLIENTE } from '@/i18n/cliente';
import '../app/globals.css';

const serif = Fraunces({
  subsets: ['latin'],
  axes: ['SOFT', 'WONK', 'opsz'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const body = Figtree({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#fbf6ef',
};

const SCRIPT_INTRO = `(function(){var d=document.documentElement;d.classList.add('js');try{var p=location.pathname;if((p==='/'||p==='/es/'||p==='/es')&&!sessionStorage.getItem('vf-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-intro','');sessionStorage.setItem('vf-intro','1');setTimeout(function(){d.removeAttribute('data-intro')},2200)}}catch(e){}})();`;

const LOCALE_OG: Record<Lang, string> = { en: 'en_US', es: 'es_CO' };

/** Metadata del sitio para el layout de cada idioma. */
export function metaSitio(l: Lang): Metadata {
  return {
    metadataBase: new URL(SITE.url),
    title: { default: META.sitio.titulo[l], template: '%s | Valkiria Flowers' },
    description: META.sitio.desc[l],
    openGraph: {
      type: 'website',
      locale: LOCALE_OG[l],
      siteName: 'Valkiria Flowers',
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Valkiria Flowers' }],
    },
    twitter: { card: 'summary_large_image' },
    ...(CLIENTE.googleVerificacion ? { verification: { google: CLIENTE.googleVerificacion } } : {}),
    ...(process.env.NEXT_PUBLIC_VISTA_PREVIA ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Metadata de una página con canonical y hreflang. */
export function metaPagina(p: Pagina, l: Lang): Metadata {
  const m = p === 'inicio' ? META.sitio : META[p];
  return {
    ...(p === 'inicio' ? { title: { absolute: META.sitio.titulo[l] } } : { title: m.titulo[l] }),
    description: m.desc[l],
    alternates: alternos(p, l),
    openGraph: { locale: LOCALE_OG[l], alternateLocale: Object.values(LOCALE_OG).filter((x) => x !== LOCALE_OG[l]) },
  };
}

export default function Raiz({ l, children }: { l: Lang; children: ReactNode }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Florist',
    '@id': `${SITE.url}/#negocio`,
    name: 'Valkiria Flowers',
    url: SITE.url,
    image: `${SITE.url}/og.jpg`,
    telephone: SITE.telefono,
    logo: `${SITE.url}/img/logo-valkiria.png`,
    contactPoint: { '@type': 'ContactPoint', telephone: SITE.telefono, contactType: 'sales', availableLanguage: ['English', 'Spanish'] },
    email: SITE.correo,
    description: META.sitio.desc[l],
    address: { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
    areaServed: ['CO', 'US', 'PA', 'AW', 'CW'],
    sameAs: [SITE.instagram],
  };

  return (
    <html lang={l} className={`${serif.variable} ${body.variable}`} suppressHydrationWarning>
      {/* App Router: el <head> del layout raíz es válido; la regla es de Pages Router. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Marca "js" (para efectos que dependen de JavaScript) y activa la intro solo la 1.ª vez en el inicio. */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_INTRO }} />
      </head>
      <body>
        <div className="intro" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/ramo-logo.webp" alt="" width={240} height={281} className="intro-ramo h-40 w-auto sm:h-52" />
          <span className="intro-nombre">
            {'VALKIRIA'.split('').map((c, i) => (
              <span key={i} style={{ ['--i' as string]: i }}>
                {c}
              </span>
            ))}
          </span>
        </div>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-bosque focus:px-4 focus:py-2 focus:text-crema"
        >
          {UI.saltar[l]}
        </a>
        <PedidoProvider l={l}>
          <Header l={l} />
          <main id="contenido">{children}</main>
          <Footer l={l} />
          <Cookies l={l} />
        </PedidoProvider>
        <a
          href={wa(UI.msgGeneral[l])}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={UI.escribenos[l]}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 grid size-14 place-items-center rounded-full bg-rosa text-white shadow-xl shadow-rosa/30 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
        >
          <IconoWhatsApp className="size-7" />
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
