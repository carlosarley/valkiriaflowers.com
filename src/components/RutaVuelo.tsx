'use client';

import { useEffect, useRef, useState } from 'react';
import { Plane } from 'lucide-react';
import type { Lang } from '@/i18n/config';
import { DESTINOS, ORIGEN } from '@/i18n/textos';
import { MAPA } from '@/lib/mapa';
import Tablero from './Tablero';

/** Curva de Bogotá a cada destino: arco hacia el lado del destino, como una ruta de vuelo. */
const O = MAPA.origen;

function curva(x: number, y: number) {
  const dx = x - O.x;
  const dy = y - O.y;
  const largo = Math.hypot(dx, dy);
  const lado = x < O.x ? -1 : 1;
  const nx = (-dy / largo) * lado;
  const ny = (dx / largo) * lado;
  const k = Math.max(largo * 0.3, 22);
  const cx = O.x + dx / 2 + nx * k * (lado === 1 ? -1 : 1);
  const cy = O.y + dy / 2 + ny * k * (lado === 1 ? -1 : 1);
  return `M${O.x} ${O.y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x} ${y}`;
}

const TXT = {
  vuelo: { en: 'Now flying to', es: 'Volando a' },
  listo: { en: 'All flights landed', es: 'Todos los vuelos aterrizaron' },
  aria: {
    en: 'Export routes from Bogotá to Panama, Aruba, Curaçao and the USA',
    es: 'Rutas de exportación desde Bogotá hacia Panamá, Aruba, Curazao y Estados Unidos',
  },
};

/**
 * Mapa abstracto (no a escala). Con el scroll cada ruta se dibuja en orden, un pétalo vuela por ella,
 * el destino aterriza con un pulso y el tablero anuncia el vuelo en curso. Al completar todas,
 * marca la sección con data-aterrizado para que las postales se repartan.
 */
export default function RutaVuelo({ l }: { l: Lang }) {
  const caja = useRef<HTMLDivElement>(null);
  const rutas = useRef<(SVGPathElement | null)[]>([]);
  const destinos = useRef<(SVGGElement | null)[]>([]);
  const petalo = useRef<SVGGElement>(null);
  const [activo, setActivo] = useState(-1);
  const [aterrizados, setAterrizados] = useState(0);

  useEffect(() => {
    const paths = rutas.current.filter(Boolean) as SVGPathElement[];
    const largos = paths.map((p) => p.getTotalLength());
    paths.forEach((p, i) => (p.style.strokeDasharray = `${largos[i]}`));
    const seccion = caja.current?.closest('section');
    let ultimoActivo = -2;
    let ultimosAterrizados = -1;

    const pintar = (avance: number) => {
      const tramo = 1 / paths.length;
      let enVuelo = -1;
      let listos = 0;
      paths.forEach((p, i) => {
        const t = Math.min(Math.max((avance - i * tramo) / tramo, 0), 1);
        p.style.strokeDashoffset = `${largos[i] * (1 - t)}`;
        const llego = t > 0.97;
        destinos.current[i]?.classList.toggle('aterrizo', llego);
        if (llego) listos++;
        if (t > 0 && t < 1) {
          enVuelo = i;
          if (petalo.current) {
            const punto = p.getPointAtLength(largos[i] * t);
            const delante = p.getPointAtLength(Math.min(largos[i], largos[i] * t + 1));
            const ang = (Math.atan2(delante.y - punto.y, delante.x - punto.x) * 180) / Math.PI;
            petalo.current.setAttribute('transform', `translate(${punto.x} ${punto.y}) rotate(${ang + 90})`);
          }
        }
      });
      if (petalo.current) petalo.current.style.opacity = enVuelo >= 0 ? '1' : '0';
      if (enVuelo !== ultimoActivo) {
        ultimoActivo = enVuelo;
        setActivo(enVuelo);
      }
      if (listos !== ultimosAterrizados) {
        ultimosAterrizados = listos;
        setAterrizados(listos);
        if (seccion) seccion.dataset.aterrizado = listos === paths.length ? 'true' : 'false';
      }
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pintar(1);
      return;
    }

    let cuadro = 0;
    const alMover = () => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(() => {
        const el = caja.current;
        if (!el) return;
        // El mapa queda fijo (sticky) dentro de una "pista" alta: los vuelos avanzan mientras el
        // mapa está completo en pantalla. 0 = el mapa acaba de fijarse; 1 = aterrizó el último
        // vuelo (al 80 % del recorrido, para que se alcance a ver el final con calma).
        const pista = el.closest('.vuelo-pista');
        const fijo = el.closest('.vuelo-fijo');
        let avance: number;
        if (pista && fijo && pista.getBoundingClientRect().height > fijo.getBoundingClientRect().height + 50) {
          const rp = pista.getBoundingClientRect();
          const tope = parseFloat(getComputedStyle(fijo).top) || 0;
          const recorrido = rp.height - fijo.getBoundingClientRect().height;
          avance = (tope - rp.top) / (recorrido * 0.8);
        } else {
          const r = el.getBoundingClientRect();
          const vh = window.innerHeight;
          avance = (vh * 0.7 - r.top) / (r.height * 0.6);
        }
        pintar(Math.min(Math.max(avance, 0), 1.0001));
      });
    };
    alMover();
    window.addEventListener('scroll', alMover, { passive: true });
    window.addEventListener('resize', alMover);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener('scroll', alMover);
      window.removeEventListener('resize', alMover);
    };
  }, []);

  const todos = aterrizados === DESTINOS.length && activo < 0;
  const palabra = activo >= 0 ? DESTINOS[activo].pais[l] : todos ? 'OK' : ORIGEN.ciudad[l];

  return (
    <div ref={caja} className="relative">
      <svg viewBox={`0 0 ${MAPA.ancho} ${MAPA.alto}`} className="h-auto w-full overflow-hidden rounded-[2rem]" role="img" aria-label={TXT.aria[l]}>
        {/* Mapa ilustrado (Natural Earth, generado por scripts/generar-mapa.mjs) */}
        <image href="/img/mapa-exportacion.svg" width={MAPA.ancho} height={MAPA.alto} />

        {DESTINOS.map((d, i) => {
          const p = MAPA.destinos[d.clave];
          return (
            <g key={d.pais.en}>
              <path d={curva(p.x, p.y)} fill="none" stroke="rgb(251 246 239 / 0.22)" strokeWidth="1.6" strokeDasharray="2 6" strokeLinecap="round" />
              <path
                ref={(el) => {
                  rutas.current[i] = el;
                }}
                d={curva(p.x, p.y)}
                fill="none"
                stroke="var(--rosa-claro)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
          );
        })}

        {DESTINOS.map((d, i) => {
          const p = MAPA.destinos[d.clave];
          const izq = d.lado === 'izq';
          return (
            <g
              key={d.pais.en}
              ref={(el) => {
                destinos.current[i] = el;
              }}
              className="destino"
            >
              <circle className="destino-pulso" cx={p.x} cy={p.y} r="8" fill="none" stroke="var(--rosa-claro)" strokeWidth="2" />
              <circle cx={p.x} cy={p.y} r="5.5" fill="var(--rosa-claro)" stroke="var(--bosque)" strokeWidth="2" />
              <text
                x={p.x + (izq ? -12 : 12)}
                y={p.y - 8}
                textAnchor={izq ? 'end' : 'start'}
                fill="var(--crema)"
                stroke="var(--bosque)"
                strokeWidth="4"
                paintOrder="stroke"
                className="mapa-pais"
              >
                {d.pais[l]}
              </text>
              <text
                x={p.x + (izq ? -12 : 12)}
                y={p.y + 9}
                textAnchor={izq ? 'end' : 'start'}
                fill="var(--rosa-claro)"
                stroke="var(--bosque)"
                strokeWidth="4"
                paintOrder="stroke"
                className="mapa-ciudad"
              >
                {d.ciudad[l]}
              </text>
            </g>
          );
        })}

        <circle className="origen-pulso" cx={O.x} cy={O.y} r="16" fill="rgb(200 36 59 / 0.35)" />
        <circle cx={O.x} cy={O.y} r="7.5" fill="var(--rosa)" stroke="var(--crema)" strokeWidth="2.5" />
        <text x={O.x + 14} y={O.y + 20} fill="var(--crema)" stroke="var(--bosque)" strokeWidth="4" paintOrder="stroke" className="mapa-origen">
          {ORIGEN.ciudad[l]}
        </text>

        <g ref={petalo} style={{ opacity: 0 }}>
          <path d="M0 9 C -5 3, -5 -5, 0 -11 C 5 -5, 5 3, 0 9 Z" fill="var(--rosa)" stroke="var(--crema)" strokeWidth="1.5" />
        </g>
      </svg>

      {/* Tablero de salidas */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] bg-black/25 px-5 py-3">
        <span className="inline-flex items-center gap-2.5 text-sm text-crema/80">
          <Plane className="size-4 text-rosa-claro" aria-hidden="true" />
          {todos ? TXT.listo[l] : TXT.vuelo[l]}
        </span>
        <Tablero palabra={palabra} claro className="text-sm" />
        <span className="font-[family-name:var(--font-serif)] text-xl tabular-nums text-crema">
          {aterrizados}
          <span className="text-crema/50">/{DESTINOS.length}</span>
        </span>
      </div>
    </div>
  );
}
