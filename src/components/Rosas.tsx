'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Lang, T } from '@/i18n/config';
import type { Tono, Variedad } from '@/i18n/variedades';

const TONOS: { id: Tono | 'todos'; nombre: T; muestra: string }[] = [
  { id: 'todos', nombre: { en: 'All', es: 'Todas' }, muestra: 'conic-gradient(#b3122e, #f08a24, #f6e3a1, #f3a6b8, #b3122e)' },
  { id: 'rojos', nombre: { en: 'Reds', es: 'Rojas' }, muestra: '#9b1b30' },
  { id: 'calidos', nombre: { en: 'Warm', es: 'Cálidas' }, muestra: '#f0a030' },
  { id: 'claros', nombre: { en: 'Light', es: 'Claras' }, muestra: '#efe6d2' },
  { id: 'rosados', nombre: { en: 'Pinks', es: 'Rosadas' }, muestra: '#e46a96' },
];

/** Rosas con filtro por tono. Las que no coinciden se apagan en lugar de desaparecer (no salta la grilla). */
export default function Rosas({ rosas, l }: { rosas: Variedad[]; l: Lang }) {
  const [filtro, setFiltro] = useState<Tono | 'todos'>('todos');
  const ordenadas = [...rosas].sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));
  const cuenta = (t: Tono | 'todos') => (t === 'todos' ? rosas.length : rosas.filter((r) => r.tono === t).length);

  return (
    <div>
      <div role="group" aria-label={l === 'es' ? 'Filtrar por tono' : 'Filter by tone'} className="flex flex-wrap gap-2">
        {TONOS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={filtro === t.id}
            onClick={() => setFiltro(t.id)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-200 ${
              filtro === t.id ? 'bg-bosque text-crema' : 'bg-white text-bosque hover:bg-salvia/70'
            }`}
          >
            <span aria-hidden="true" className="size-4 rounded-full ring-1 ring-black/10" style={{ background: t.muestra }} />
            {t.nombre[l]} <span className="tabular-nums opacity-60">{cuenta(t.id)}</span>
          </button>
        ))}
      </div>
      <ul className="mt-8 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 md:grid-cols-6">
        {ordenadas.map((r) => {
          const activa = filtro === 'todos' || r.tono === filtro;
          return (
            <li
              key={r.img}
              className={`group text-center transition-[opacity,filter,transform] duration-500 ease-[var(--ease-out)] ${activa ? '' : 'pointer-events-none scale-90 opacity-20 grayscale'}`}
              aria-hidden={!activa}
            >
              <div className="relative mx-auto aspect-square w-full max-w-36 rounded-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-1.5 group-hover:rotate-6">
                <Image src={r.img} alt={r.nombre[l]} fill sizes="(min-width: 768px) 14vw, 30vw" className="object-contain drop-shadow-[0_10px_14px_rgba(15,58,46,0.18)]" />
              </div>
              <p className="mt-2 font-[family-name:var(--font-serif)] text-base text-bosque">{r.nombre[l]}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
