'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { CalendarClock } from 'lucide-react';
import type { Lang } from '@/i18n/config';
import { CLIENTE } from '@/i18n/cliente';
import { TEMPORADAS } from '@/i18n/textos';

// Fecha de cada temporada en un año dado (mismo orden que TEMPORADAS).
function nEsimoDia(anio: number, mes: number, diaSemana: number, n: number) {
  const d = new Date(anio, mes, 1);
  const desfase = (diaSemana - d.getDay() + 7) % 7;
  return new Date(anio, mes, 1 + desfase + (n - 1) * 7);
}
const FECHAS: ((a: number) => Date)[] = [
  (a) => new Date(a, 1, 14), // San Valentín
  (a) => new Date(a, 2, 8), // Día de la Mujer
  (a) => nEsimoDia(a, 4, 0, 2), // Día de la Madre: 2.º domingo de mayo (EE. UU. y Colombia)
  (a) => new Date(a, 5, 28), // Día del Orgullo
  (a) => new Date(a, 9, 31), // Halloween
  (a) => nEsimoDia(a, 10, 4, 4), // Acción de Gracias: 4.º jueves de noviembre (EE. UU.)
  (a) => new Date(a, 11, 25), // Navidad
];
const DIA = 86400000;

type Fila = { i: number; fecha: Date; dias: number; pedirAntes?: Date };

/**
 * Calendario de temporadas con cuenta regresiva. Las fechas son reales; la fecha límite para
 * pedir solo aparece cuando el cliente define los días de anticipación (cliente.ts).
 */
export default function Calendario({ l }: { l: Lang }) {
  const [filas, setFilas] = useState<Fila[] | null>(null);

  useEffect(() => {
    // Se calcula en el navegador: el sitio es estático y la fecha de hoy cambia.
    const t = window.setTimeout(() => {
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      const lista = FECHAS.map((f, i) => {
        let fecha = f(hoy.getFullYear());
        if (fecha < hoy) fecha = f(hoy.getFullYear() + 1);
        const ant = CLIENTE.anticipacionDias[i];
        return { i, fecha, dias: Math.round((fecha.getTime() - hoy.getTime()) / DIA), pedirAntes: ant ? new Date(fecha.getTime() - ant * DIA) : undefined };
      }).sort((a, b) => a.dias - b.dias);
      setFilas(lista);
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  const fmt = (d: Date) => d.toLocaleDateString(l === 'es' ? 'es-CO' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const orden = filas ?? TEMPORADAS.map((_, i) => ({ i, fecha: null, dias: null, pedirAntes: undefined }));

  return (
    <ol className="revela-hijos mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {orden.map((f, k) => {
        const t = TEMPORADAS[f.i];
        const proxima = filas && k === 0;
        return (
          <li
            key={t.nombre.en}
            className={`flex items-center gap-4 rounded-[1.75rem] p-4 ${proxima ? 'bg-bosque text-crema sm:col-span-2 lg:row-span-2 lg:flex-col lg:items-start lg:p-6' : 'bg-white'}`}
          >
            <div className={`foto relative shrink-0 !rounded-2xl ${proxima ? 'aspect-square w-20 lg:aspect-[4/3] lg:w-full' : 'aspect-square w-16'}`}>
              <Image src={t.img} alt="" fill sizes={proxima ? '(min-width: 1024px) 40vw, 80px' : '64px'} className="object-cover" />
            </div>
            <div className="min-w-0">
              {proxima && <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rosa-claro">{l === 'es' ? 'Próxima temporada' : 'Next season'}</p>}
              <p className={`font-[family-name:var(--font-serif)] ${proxima ? 'text-3xl' : 'text-xl text-bosque'}`}>{t.nombre[l]}</p>
              <p className={`text-sm ${proxima ? 'text-crema/80' : 'text-piedra'}`}>{f.fecha ? fmt(f.fecha) : t.mes[l]}</p>
              {f.dias !== null && f.dias !== undefined && (
                <p className={`mt-1 text-sm font-semibold tabular-nums ${proxima ? 'text-crema' : 'text-bosque'}`}>
                  {f.dias === 0 ? (l === 'es' ? '¡Es hoy!' : 'Today!') : l === 'es' ? `Faltan ${f.dias} días` : `In ${f.dias} days`}
                </p>
              )}
              {f.pedirAntes && (
                <p className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${proxima ? 'bg-white/15' : 'bg-rosa-claro text-rosa'}`}>
                  <CalendarClock className="size-3.5" /> {l === 'es' ? 'Pide antes del' : 'Order by'} {fmt(f.pedirAntes)}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
