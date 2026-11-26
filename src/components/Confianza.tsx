import Image from 'next/image';
import { BadgeCheck, Quote } from 'lucide-react';
import type { Lang } from '@/i18n/config';
import { CLIENTE } from '@/i18n/cliente';

/** Certificados reales. Si no hay ninguno en cliente.ts, la sección no se muestra. */
export function Certificados({ l }: { l: Lang }) {
  if (CLIENTE.certificados.length === 0) return null;
  return (
    <section className="pb-24">
      <div className="shell">
        <h2 className="titulo text-[clamp(2rem,4vw,3.2rem)] text-bosque">{l === 'es' ? 'Certificaciones' : 'Certifications'}</h2>
        <ul className="revela-hijos mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENTE.certificados.map((c) => (
            <li key={c.nombre} className="tarjeta flex items-center gap-4 p-5">
              {c.img ? (
                <Image src={c.img} alt="" width={64} height={64} className="size-16 shrink-0 object-contain" />
              ) : (
                <BadgeCheck className="size-10 shrink-0 text-bosque" strokeWidth={1.5} />
              )}
              <div>
                <p className="font-semibold text-bosque">{c.nombre}</p>
                <p className="text-sm text-piedra">{c.detalle[l]}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Opiniones reales de clientes en destino. Sin datos, la sección no se muestra. */
export function Testimonios({ l }: { l: Lang }) {
  if (CLIENTE.testimonios.length === 0) return null;
  return (
    <section className="py-24 lg:py-32">
      <div className="shell">
        <h2 className="titulo text-[clamp(2.3rem,5vw,4rem)] text-bosque">
          {l === 'es' ? 'Lo que dicen' : 'What our'} <span className="acento">{l === 'es' ? 'nuestros clientes.' : 'clients say.'}</span>
        </h2>
        <ul className="revela-hijos mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLIENTE.testimonios.map((t) => (
            <li key={t.nombre} className="tarjeta flex flex-col p-7">
              <Quote className="size-7 text-rosa/50" />
              <p className="mt-4 flex-1 leading-relaxed text-tinta/85">{t.texto[l]}</p>
              <p className="mt-6 border-t border-bosque/10 pt-4 text-sm">
                <span className="font-semibold text-bosque">{t.nombre}</span>
                {t.empresa && <span className="text-piedra"> · {t.empresa}</span>}
                <span className="block text-piedra">{t.pais[l]}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
