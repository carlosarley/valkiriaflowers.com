import Image from 'next/image';
import { FAMILIAS_VAR } from '@/i18n/variedades';

/**
 * Cinta de rosas ordenadas por color (del rojo al blanco y al rosado). Dos filas que se
 * deslizan en sentidos opuestos con el scroll; sin movimiento reducido quedan quietas.
 */
export default function Espectro({ className = '' }: { className?: string }) {
  const rosas = [...FAMILIAS_VAR[0].items].sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));
  const mitad = Math.ceil(rosas.length / 2);
  const filas = [rosas.slice(0, mitad), rosas.slice(mitad)];
  return (
    <div className={`espectro relative overflow-hidden ${className}`} aria-hidden="true">
      {filas.map((fila, k) => (
        <div key={k} className={`espectro-fila flex w-max gap-4 ${k ? 'espectro-inversa mt-3 pl-16' : ''}`}>
          {[...fila, ...fila].map((r, i) => (
            <div key={i} className="relative size-24 shrink-0 sm:size-32">
              <Image src={r.img} alt="" fill sizes="128px" className="object-contain drop-shadow-[0_10px_14px_rgba(15,58,46,0.18)]" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
