'use client';

import { useEffect, useRef, useState } from 'react';

const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÇÁÉÍÓÚ';

/**
 * Tablero de aeropuerto (split-flap). Cada letra cambia pasando por letras al azar, una tras otra.
 * - Con `palabras`: rota solo entre ellas (se pausa fuera de pantalla o con la pestaña oculta).
 * - Con `palabra`: muestra esa palabra cuando cambia (controlado desde fuera).
 * Con "reducir movimiento" cambia sin voltear.
 */
export default function Tablero({
  palabras,
  palabra,
  intervalo = 2600,
  claro = false,
  className = '',
}: {
  palabras?: string[];
  palabra?: string;
  intervalo?: number;
  claro?: boolean;
  className?: string;
}) {
  const largo = Math.max(...(palabras ?? [palabra ?? '']).map((p) => p.length), palabra?.length ?? 0);
  const relleno = (p: string) => p.toUpperCase().padEnd(largo, ' ');
  const [indice, setIndice] = useState(0);
  const objetivo = relleno(palabra ?? palabras?.[indice] ?? '');
  const [celdas, setCeldas] = useState(objetivo.split(''));
  const [giro, setGiro] = useState<number[]>(() => objetivo.split('').map(() => 0));
  const caja = useRef<HTMLSpanElement>(null);

  // Rotación automática entre palabras, solo visible y con la pestaña activa.
  useEffect(() => {
    if (!palabras || palabras.length < 2) return;
    let visible = true;
    const obs = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (caja.current) obs.observe(caja.current);
    const t = window.setInterval(() => {
      if (visible && !document.hidden) setIndice((i) => (i + 1) % palabras.length);
    }, intervalo);
    return () => {
      window.clearInterval(t);
      obs.disconnect();
    };
  }, [palabras, intervalo]);

  // Animación de volteo hacia la palabra objetivo.
  useEffect(() => {
    const final = objetivo.split('');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t = window.setTimeout(() => setCeldas(final), 0);
      return () => window.clearTimeout(t);
    }
    let tick = 0;
    const id = window.setInterval(() => {
      tick++;
      // Se recorre la palabra final (no la anterior), así sobran o faltan celdas sin quedar girando.
      setCeldas((actual) =>
        final.map((_, i) => {
          const c = actual[i] ?? ' ';
          // Cada celda se asienta un poco después que la anterior.
          if (tick >= 3 + i * 1.3) return final[i];
          if (final[i] === ' ' && c === ' ') return ' ';
          return LETRAS[Math.floor(Math.random() * LETRAS.length)];
        }),
      );
      setGiro((g) => final.map((_, i) => (tick < 3 + i * 1.3 ? (g[i] ?? 0) + 1 : (g[i] ?? 0))));
      if (tick > 3 + final.length * 1.3) window.clearInterval(id);
    }, 55);
    return () => window.clearInterval(id);
  }, [objetivo]);

  return (
    <span ref={caja} className={`tablero ${claro ? 'tablero-claro' : ''} ${className}`}>
      <span className="sr-only" aria-live="polite">
        {objetivo.trim()}
      </span>
      <span aria-hidden="true" className="inline-flex gap-[0.12em]">
        {celdas.map((c, i) => (
          <span key={`${i}-${giro[i]}`} className="tablero-celda">
            {c === ' ' ? ' ' : c}
          </span>
        ))}
      </span>
    </span>
  );
}
