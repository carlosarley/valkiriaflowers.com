import Image from 'next/image';
import { Fragment, type ReactNode } from 'react';
import type { Lang, T } from '@/i18n/config';
import { wa } from '@/lib/site';
import { IconoWhatsApp } from './Iconos';

/** Frase cuyas palabras brotan una tras otra, como tallos. */
export function Brota({ texto, acento }: { texto: string; acento?: string }) {
  const palabras = texto.split(' ');
  const resaltar = acento?.split(' ') ?? [];
  return (
    <span className="brota">
      {palabras.map((p, i) => (
        <Fragment key={i}>
          <span style={{ ['--i' as string]: i }} className={resaltar.includes(p.replace(/[.,]/g, '')) ? 'acento' : undefined}>
            {p}
          </span>
          {i < palabras.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </span>
  );
}

export function BotonWhatsApp({
  texto,
  children,
  variante = 'rosa',
  className = '',
}: {
  texto: string;
  children: ReactNode;
  variante?: 'rosa' | 'bosque' | 'linea' | 'crema';
  className?: string;
}) {
  return (
    <a href={wa(texto)} target="_blank" rel="noopener noreferrer" className={`btn btn-${variante} ${className}`}>
      <IconoWhatsApp />
      {children}
    </a>
  );
}

export function Encabezado({ titulo, texto, centro = false }: { titulo: ReactNode; texto?: ReactNode; centro?: boolean }) {
  return (
    <div className={`${centro ? 'mx-auto text-center' : ''} max-w-3xl`}>
      <h2 className="titulo text-[clamp(2.3rem,5vw,4.2rem)]">{titulo}</h2>
      {texto && <div className={`mt-5 text-lg leading-relaxed opacity-80 ${centro ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{texto}</div>}
    </div>
  );
}

/** Pasos con una línea punteada que se dibuja entre ellos. */
export function Pasos({ pasos, l, claro = false }: { pasos: { t: T; d: T }[]; l: Lang; claro?: boolean }) {
  return (
    <div className="relative mt-12">
      <div className="linea-proceso dibuja absolute left-[16%] right-[16%] top-7 hidden md:block" aria-hidden="true" />
      <ol className="revela-hijos relative grid gap-8 md:grid-cols-3">
        {pasos.map((p, i) => (
          <li key={p.t.en} className="text-center">
            <span
              className={`mx-auto grid size-14 place-items-center rounded-full font-[family-name:var(--font-serif)] text-2xl italic ${
                claro ? 'bg-crema text-bosque' : 'bg-bosque text-crema'
              }`}
            >
              {i + 1}
            </span>
            <h3 className="mt-4 text-2xl">{p.t[l]}</h3>
            <p className="mx-auto mt-1.5 max-w-xs opacity-75">{p.d[l]}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Galería en columnas (masonry) con fotos que florecen al entrar. */
export function Galeria({
  fotos,
  l,
  columnas = 'columns-2 md:columns-3',
}: {
  fotos: { src: string; alt: T; w: number; h: number; nombre?: T }[];
  l: Lang;
  columnas?: string;
}) {
  return (
    <div className={`${columnas} gap-4 [&>*]:mb-4`}>
      {fotos.map((f) => (
        <figure key={f.src} className="foto group relative break-inside-avoid">
          <Image src={f.src} alt={f.alt[l]} width={f.w} height={f.h} className="florece w-full" />
          {f.nombre && (
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-crema/90 px-3.5 py-1.5 text-sm font-semibold text-bosque backdrop-blur">
              {f.nombre[l]}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
