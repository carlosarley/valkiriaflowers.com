'use client';

import { useEffect, useRef, useState } from 'react';

/** Número que cuenta hasta su valor la primera vez que aparece en pantalla. */
export default function Cifra({ valor, sufijo = '', duracion = 1400 }: { valor: number; sufijo?: string; duracion?: number }) {
  const [n, setN] = useState(valor);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !ref.current) return;
    const el = ref.current;
    let cuadro = 0;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        const inicio = performance.now();
        const paso = (t: number) => {
          const p = Math.min((t - inicio) / duracion, 1);
          setN(Math.round(valor * (1 - Math.pow(1 - p, 4))));
          if (p < 1) cuadro = requestAnimationFrame(paso);
        };
        setN(0);
        cuadro = requestAnimationFrame(paso);
      },
      { threshold: 0.6 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(cuadro);
    };
  }, [valor, duracion]);

  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {sufijo}
    </span>
  );
}
