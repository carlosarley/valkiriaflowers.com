'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sprout, X as Cerrar, ZoomIn } from 'lucide-react';
import type { Lang } from '@/i18n/config';
import { BOUQUETS_PAGINA as X, type Bouquet } from '@/i18n/textos';
import { wa } from '@/lib/site';
import { IconoWhatsApp } from './Iconos';
import { BotonAgregar } from './Pedido';
import { CLIENTE } from '@/i18n/cliente';

/**
 * Tarjeta de bouquet con profundidad: se inclina siguiendo el puntero (el ramo flota más cerca)
 * y gira como una etiqueta de capuchón para mostrar la receta.
 */
export default function TarjetaBouquet({ b, l }: { b: Bouquet; l: Lang }) {
  const [vuelta, setVuelta] = useState(false);
  const [zoom, setZoom] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const dialogo = useRef<HTMLDialogElement>(null);

  // Ventana de imagen ampliada (diálogo nativo: Esc y foco accesibles sin librerías).
  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (zoom && !d.open) d.showModal();
    if (!zoom && d.open) d.close();
  }, [zoom]);
  const total = b.receta.reduce((s, [n]) => s + n, 0);

  const mover = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !caja.current) return;
    const r = caja.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    caja.current.style.setProperty('--ry', `${x * 10}deg`);
    caja.current.style.setProperty('--rx', `${-y * 8}deg`);
    caja.current.style.setProperty('--luz-x', `${(x + 0.5) * 100}%`);
  };
  const soltar = () => {
    caja.current?.style.setProperty('--ry', '0deg');
    caja.current?.style.setProperty('--rx', '0deg');
  };

  const fondo = `color-mix(in oklab, ${b.tono} 16%, white)`;
  const ficha = CLIENTE.fichas[b.id];

  return (
    <div ref={caja} className="bq-escena h-full" onPointerMove={mover} onPointerLeave={soltar} id={b.id}>
      <div className={`bq-giro ${vuelta ? 'bq-vuelta' : ''}`}>
        {/* Frente */}
        <div className="bq-cara tarjeta flex flex-col overflow-hidden" aria-hidden={vuelta}>
          {/* Fondo blanco puro: las fotos del catálogo tienen huecos blancos entre las flores
              que sobre un fondo de color se veían como manchas. */}
          <div className="bq-foto relative grid aspect-[5/4] place-items-center overflow-hidden bg-white">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: b.tono }} />
            {/* Toda la foto entra completa (antes las fotos anchas se cortaban por los lados). */}
            <button
              type="button"
              onClick={() => setZoom(true)}
              tabIndex={vuelta ? -1 : 0}
              aria-label={`${l === 'es' ? 'Ampliar foto de' : 'Enlarge photo of'} ${b.nombre}`}
              className="group/zoom absolute inset-0 cursor-zoom-in"
            >
              <Image
                src={b.img}
                alt={b.nombre}
                fill
                sizes="(min-width: 1024px) 26vw, (min-width: 640px) 40vw, 80vw"
                className="bq-ramo object-contain p-[6%]"
              />
              <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/90 text-bosque shadow-sm ring-1 ring-bosque/10 transition-colors duration-200 group-hover/zoom:bg-bosque group-hover/zoom:text-crema">
                <ZoomIn className="size-[1.1rem]" />
              </span>
            </button>
          </div>
          <div className="flex flex-1 flex-wrap items-center justify-between gap-3 p-6">
            <div className="w-full">
              <h2 className="text-2xl text-bosque">{b.nombre}</h2>
              <p className="mt-1 text-sm text-piedra">
                {total} {X.tallos[l]} · {b.receta.length} {l === 'es' ? 'variedades' : 'varieties'}
              </p>
            </div>
            <div inert={vuelta}>
              <BotonAgregar id={b.id} l={l} />
            </div>
            <button
              type="button"
              onClick={() => setVuelta(true)}
              tabIndex={vuelta ? -1 : 0}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-salvia px-4 text-sm font-semibold text-bosque transition-colors duration-200 hover:bg-bosque hover:text-crema"
            >
              <Sprout className="size-4" /> {X.receta[l]}
            </button>
          </div>
        </div>

        {/* Reverso: la receta como etiqueta del capuchón */}
        <div className="bq-cara bq-reverso tarjeta flex flex-col p-6" style={{ background: fondo }} aria-hidden={!vuelta}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-musgo">{X.receta[l]}</p>
              <h3 className="mt-1 text-2xl text-bosque">{b.nombre}</h3>
            </div>
            <button
              type="button"
              onClick={() => setVuelta(false)}
              tabIndex={vuelta ? 0 : -1}
              aria-label={l === 'es' ? 'Volver a la foto' : 'Back to photo'}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-bosque shadow-sm transition-colors duration-200 hover:bg-bosque hover:text-crema"
            >
              <RotateCcw className="size-4" />
            </button>
          </div>
          <ul className="mt-5 flex-1 space-y-2">
            {b.receta.map(([n, f]) => (
              <li key={f.en} className="flex items-baseline gap-3 border-b border-bosque/10 pb-2 text-tinta">
                <span className="w-7 font-[family-name:var(--font-serif)] text-2xl leading-none text-rosa tabular-nums">{n}</span>
                <span>{f[l]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm font-semibold text-bosque">
            {total} {X.tallos[l]}
          </p>
          {ficha && (
            <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {ficha.tallo && <Dato k={l === 'es' ? 'Tallo' : 'Stem length'} v={ficha.tallo} />}
              {ficha.capuchon && <Dato k={l === 'es' ? 'Capuchón' : 'Sleeve'} v={ficha.capuchon[l]} />}
              {ficha.porCaja && <Dato k={l === 'es' ? 'Por caja' : 'Per box'} v={String(ficha.porCaja)} />}
              {ficha.cajasPallet && <Dato k={l === 'es' ? 'Cajas por pallet' : 'Boxes per pallet'} v={String(ficha.cajasPallet)} />}
            </dl>
          )}
          <a
            href={wa(`${X.msg[l]} ${b.nombre}`)}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={vuelta ? 0 : -1}
            className="btn btn-rosa mt-4 w-full"
          >
            <IconoWhatsApp /> {X.pedir[l]}
          </a>
          <div className="mt-2 flex justify-center" inert={!vuelta}>
            <BotonAgregar id={b.id} l={l} claro />
          </div>
        </div>
      </div>

      <dialog
        ref={dialogo}
        onClose={() => setZoom(false)}
        onClick={(e) => e.target === e.currentTarget && setZoom(false)}
        aria-label={b.nombre}
        className="bq-dialogo"
      >
        <div className="relative flex max-h-[90svh] w-[min(92vw,40rem)] flex-col overflow-hidden rounded-[2rem] bg-white">
          <div className="relative aspect-square w-full">
            <Image src={b.img} alt={b.nombre} fill sizes="(min-width: 640px) 40rem, 92vw" className="object-contain p-6" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-bosque/10 px-6 py-4">
            <div>
              <p className="font-[family-name:var(--font-serif)] text-2xl text-bosque">{b.nombre}</p>
              <p className="text-sm text-piedra">
                {total} {X.tallos[l]}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
            <BotonAgregar id={b.id} l={l} />
            <button
              type="button"
              onClick={() => {
                setZoom(false);
                setVuelta(true);
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-salvia px-4 text-sm font-semibold text-bosque transition-colors duration-200 hover:bg-bosque hover:text-crema"
            >
              <Sprout className="size-4" /> {X.receta[l]}
            </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setZoom(false)}
            aria-label={l === 'es' ? 'Cerrar' : 'Close'}
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-crema text-bosque shadow-sm transition-colors duration-200 hover:bg-bosque hover:text-crema"
          >
            <Cerrar className="size-5" />
          </button>
        </div>
      </dialog>
    </div>
  );
}

function Dato({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl bg-white/70 px-3 py-2">
      <dt className="text-xs text-piedra">{k}</dt>
      <dd className="font-semibold text-bosque">{v}</dd>
    </div>
  );
}
