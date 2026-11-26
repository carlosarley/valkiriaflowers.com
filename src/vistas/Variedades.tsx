import Image from 'next/image';
import Espectro from '@/components/Espectro';
import Rosas from '@/components/Rosas';
import { BotonWhatsApp, Brota } from '@/components/Bloques';
import Descargar from '@/components/Descargar';
import type { Lang } from '@/i18n/config';
import { FAMILIAS_VAR, TOTAL_VARIEDADES } from '@/i18n/variedades';

const T = {
  titulo: { en: `A library of ${TOTAL_VARIEDADES} varieties.`, es: `Una biblioteca de ${TOTAL_VARIEDADES} variedades.` },
  acento: { en: 'library', es: 'biblioteca' },
  bajada: {
    en: 'Roses, carnations, pompons, tropical flowers, fillers and foliage: every variety we can include in your boxes, bouquets and custom export arrangements.',
    es: 'Rosas, claveles, pompones, flores tropicales, rellenos y follajes: cada variedad que podemos incluir en tus cajas, bouquets y arreglos de exportación a la medida.',
  },
  familias: { en: 'Families', es: 'Familias' },
  variedades: { en: 'varieties', es: 'variedades' },
  preguntar: { en: 'Ask about', es: 'Cotizar' },
  msg: { en: 'Hi Valkiria Flowers, I would like a quote for', es: 'Hola Valkiria Flowers, quiero cotizar' },
};

export default function Variedades({ l }: { l: Lang }) {
  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-[calc(var(--header-h)+3rem)] lg:pt-[calc(var(--header-h)+4.5rem)]">
        <div className="shell">
          <div className="max-w-4xl">
            <h1 className="titulo text-[clamp(2.8rem,7vw,5.8rem)] text-bosque">
              <Brota texto={T.titulo[l]} acento={T.acento[l]} />
            </h1>
            <p className="entra mt-6 max-w-2xl text-lg leading-relaxed text-piedra">{T.bajada[l]}</p>
            <div className="entra mt-8">
              <Descargar l={l} />
            </div>
          </div>
        </div>
        <Espectro className="mt-14" />
      </section>

      {/* Índice de familias (fijo al bajar) */}
      <nav aria-label={T.familias[l]} className="sticky top-[var(--header-h)] z-30 border-y border-bosque/10 bg-crema/90 backdrop-blur">
        <ul className="shell flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {FAMILIAS_VAR.map((f) => (
            <li key={f.id} className="shrink-0">
              <a href={`#${f.id}`} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-bosque shadow-sm transition-colors duration-200 hover:bg-salvia">
                {f.nombre[l]} <span className="tabular-nums text-piedra">{f.items.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {FAMILIAS_VAR.map((f, k) => {
        const par = k % 2 === 1;
        return (
          <section key={f.id} id={f.id} className={`scroll-mt-36 py-20 lg:py-28 ${par ? 'bg-lino' : ''}`}>
            <div className={`shell grid gap-10 lg:gap-14 ${f.id === 'rosas' ? '' : 'lg:grid-cols-[0.42fr_0.58fr]'}`}>
              {f.id === 'rosas' ? (
                <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
                  <Cabecera f={f} l={l} />
                  <div className="foto florece hidden aspect-[3/2] w-[26rem] lg:block">
                    <Image src={f.portada.img} alt="" width={f.portada.w} height={f.portada.h} className="h-full w-full object-cover" />
                  </div>
                </div>
              ) : (
                <div className={`lg:sticky lg:top-[calc(var(--header-h)+5rem)] lg:self-start ${par ? 'lg:order-2' : ''}`}>
                  <Cabecera f={f} l={l} />
                  <div className="foto florece mt-8 aspect-[4/3] lg:aspect-[4/5]">
                    <Image src={f.portada.img} alt="" width={f.portada.w} height={f.portada.h} className="h-full w-full object-cover" />
                  </div>
                </div>
              )}

              {f.id === 'rosas' ? (
                <Rosas rosas={f.items} l={l} />
              ) : (
                <ul className={`revela-hijos grid content-start gap-3 self-start ${f.tira ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3'} ${par ? 'lg:order-1' : ''}`}>
                  {f.items.map((v) => (
                    <li key={v.img} className="tarjeta group overflow-hidden">
                      <div className={`relative bg-white ${f.tira ? 'aspect-[3/1]' : 'aspect-square'}`}>
                        <Image
                          src={v.img}
                          alt={v.nombre[l]}
                          fill
                          sizes={f.tira ? '(min-width: 1024px) 40vw, 90vw' : '(min-width: 1024px) 16vw, 45vw'}
                          className={`p-3 transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-105 ${f.id === 'hortensias' ? 'object-cover !p-0' : 'object-contain'}`}
                        />
                      </div>
                      {f.id !== 'gerberas' && <p className="border-t border-bosque/5 px-4 py-3 text-sm font-semibold text-bosque">{v.nombre[l]}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}

function Cabecera({ f, l }: { f: (typeof FAMILIAS_VAR)[number]; l: Lang }) {
  return (
    <div>
      <p className="font-[family-name:var(--font-serif)] text-lg italic text-rosa">
        {f.items.length} {T.variedades[l]}
      </p>
      <h2 className="titulo mt-1 text-[clamp(2.3rem,5vw,4rem)] text-bosque">{f.nombre[l]}</h2>
      <BotonWhatsApp texto={`${T.msg[l]} ${f.nombre[l].toLowerCase()}`} variante="linea" className="mt-6">
        {T.preguntar[l]} {f.nombre[l].toLowerCase()}
      </BotonWhatsApp>
    </div>
  );
}
