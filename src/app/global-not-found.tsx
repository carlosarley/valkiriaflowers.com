import type { Metadata } from 'next';
import Link from 'next/link';
import { Figtree, Fraunces } from 'next/font/google';
import { RamoLogo } from '@/components/Marca';
import { NO_ENCONTRADA as X } from '@/i18n/textos';
import './globals.css';

// 404 global (el sitio tiene un layout raíz por idioma). Bilingüe: inglés primero.
const serif = Fraunces({ subsets: ['latin'], axes: ['SOFT', 'WONK'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  title: '404 · Valkiria Flowers',
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${serif.variable} ${body.variable}`}>
      <body>
        <main className="grid min-h-svh place-items-center px-4">
          <div className="entra text-center">
            <RamoLogo className="mx-auto h-28 w-auto" />
            <h1 className="titulo mt-6 text-[clamp(2.6rem,7vw,5rem)] text-bosque">
              {X.titulo.en} <span className="acento">{X.acento.en}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-lg text-piedra">{X.texto.en}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/" className="btn btn-bosque" hrefLang="en">
                {X.boton.en}
              </Link>
              <Link href="/es/" className="btn btn-linea" hrefLang="es" lang="es">
                {X.boton.es}
              </Link>
            </div>
            <p lang="es" className="mt-6 text-sm text-piedra">
              {X.texto.es}
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
