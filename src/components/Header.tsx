'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { IDIOMAS, NOMBRE_IDIOMA, RUTAS, ruta, type Lang, type Pagina } from '@/i18n/config';
import { NAV, UI } from '@/i18n/textos';
import { wa } from '@/lib/site';
import Marca from './Marca';
import { IconoWhatsApp } from './Iconos';

/** Página actual a partir de la URL (para resaltar el menú y cambiar de idioma sin perder la página). */
function paginaActual(path: string): Pagina {
  const limpio = path.endsWith('/') ? path : `${path}/`;
  for (const [p, porIdioma] of Object.entries(RUTAS) as [Pagina, Record<Lang, string>][]) {
    if (Object.values(porIdioma).includes(limpio)) return p;
  }
  return 'inicio';
}

function SelectorIdioma({ l, pagina, grande = false }: { l: Lang; pagina: Pagina; grande?: boolean }) {
  return (
    <div role="group" aria-label={UI.idioma[l]} className={`flex items-center gap-1 rounded-full bg-white p-1 shadow-sm ${grande ? 'self-start' : ''}`}>
      <Globe className="ml-2 size-4 text-musgo" aria-hidden="true" />
      {IDIOMAS.map((x) => (
        <Link
          key={x}
          href={RUTAS[pagina][x]}
          hrefLang={x}
          lang={x}
          aria-current={x === l ? 'true' : undefined}
          title={NOMBRE_IDIOMA[x]}
          className={`grid h-9 min-w-10 place-items-center rounded-full px-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${
            x === l ? 'bg-bosque text-crema' : 'text-bosque hover:bg-salvia/70'
          }`}
        >
          {x}
        </Link>
      ))}
    </div>
  );
}

export default function Header({ l }: { l: Lang }) {
  const [abierto, setAbierto] = useState(false);
  const pagina = paginaActual(usePathname());

  useEffect(() => {
    document.documentElement.style.overflow = abierto ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [abierto]);

  return (
    <header className="cabecera cabecera-scroll fixed inset-x-0 top-0 z-50">
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href={ruta('inicio', l)} aria-label={`Valkiria Flowers — ${UI.inicio[l]}`} onClick={() => setAbierto(false)}>
          <Marca />
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-1 rounded-full bg-white/70 p-1.5 shadow-[0_1px_0_rgb(15_58_46/0.06),0_10px_30px_-18px_rgb(15_58_46/0.35)]">
            {NAV.map((item) => {
              const activo = item.pagina === pagina;
              return (
                <li key={item.label.en}>
                  <Link
                    href={ruta(item.pagina, l)}
                    className={`block rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors duration-200 ${
                      activo ? 'bg-bosque text-crema' : 'text-tinta/80 hover:bg-salvia/60 hover:text-bosque'
                    }`}
                  >
                    {item.label[l]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <SelectorIdioma l={l} pagina={pagina} />
          </div>
          <a href={wa(UI.msgGeneral[l])} target="_blank" rel="noopener noreferrer" className="btn btn-rosa hidden !min-h-11 !px-5 !text-sm lg:inline-flex">
            <IconoWhatsApp />
            {UI.pedirWhatsApp[l]}
          </a>
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? UI.cerrarMenu[l] : UI.abrirMenu[l]}
            className="grid size-11 place-items-center rounded-full bg-white text-bosque shadow-sm xl:hidden"
          >
            {abierto ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div id="menu-movil" hidden={!abierto} className="fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-crema px-4 pb-10 pt-4 xl:hidden">
        <nav aria-label="Móvil" className="flex flex-col">
          <SelectorIdioma l={l} pagina={pagina} grande />
          <ul className="entra mt-4 space-y-2">
            {NAV.map((item) => (
              <li key={item.label.en}>
                <Link
                  href={ruta(item.pagina, l)}
                  onClick={() => setAbierto(false)}
                  className="flex min-h-14 items-center rounded-3xl bg-white px-6 font-[family-name:var(--font-serif)] text-2xl text-bosque"
                >
                  {item.label[l]}
                </Link>
              </li>
            ))}
          </ul>
          <a href={wa(UI.msgGeneral[l])} target="_blank" rel="noopener noreferrer" className="btn btn-rosa mt-6 w-full">
            <IconoWhatsApp />
            {UI.pedirWhatsApp[l]}
          </a>
        </nav>
      </div>
    </header>
  );
}
