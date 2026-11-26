import Image from 'next/image';
import { BotonWhatsApp, Brota, Encabezado, Galeria } from '@/components/Bloques';
import TarjetaBouquet from '@/components/TarjetaBouquet';
import Descargar from '@/components/Descargar';
import type { Lang } from '@/i18n/config';
import { BOUQUETS, BOUQUETS_PAGINA as X, MEDIDA, TEMPORADAS } from '@/i18n/textos';

export default function Bouquets({ l }: { l: Lang }) {
  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-[calc(var(--header-h)+3rem)] lg:pt-[calc(var(--header-h)+4.5rem)]">
        <div className="shell">
          <div className="max-w-4xl">
            <h1 className="titulo text-[clamp(2.8rem,7vw,5.8rem)] text-bosque">
              <Brota texto={X.titulo[l]} acento={X.acento[l]} />
            </h1>
            <p className="entra mt-6 max-w-2xl text-lg leading-relaxed text-piedra">{X.bajada[l]}</p>
            <div className="entra mt-8">
              <Descargar l={l} />
            </div>
          </div>
        </div>
      </section>

      {/* Colección: cada bouquet flota sobre un disco de su color, con su receta */}
      <section className="pb-24 lg:pb-32">
        <ul className="shell revela-hijos grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BOUQUETS.map((b) => (
            <li key={b.id} className="h-full scroll-mt-28">
              <TarjetaBouquet b={b} l={l} />
            </li>
          ))}
        </ul>
      </section>

      {/* Guía de color por temporada */}
      <section className="bosque py-24 lg:py-32">
        <div className="shell">
          <Encabezado
            titulo={
              <>
                {X.tempTitulo[l]} <span className="acento">{X.tempAcento[l]}</span>
              </>
            }
          />
          <ol className="revela-hijos mt-14 grid gap-4 md:grid-cols-2">
            {TEMPORADAS.map((t) => (
              <li key={t.nombre.en} className="flex gap-5 rounded-[2rem] bg-white/[0.06] p-4 sm:p-5">
                <div className="foto relative aspect-[4/5] w-24 shrink-0 !rounded-3xl sm:w-28">
                  <Image src={t.img} alt={t.nombre[l]} fill sizes="112px" className="object-cover" />
                </div>
                <div className="min-w-0 py-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rosa-claro">{t.mes[l]}</p>
                  <h3 className="mt-1 text-2xl">{t.nombre[l]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-crema/75">{t.paleta[l]}</p>
                  <div className="mt-3 flex gap-1.5" aria-hidden="true">
                    {t.colores.map((c) => (
                      <span key={c} className="size-5 rounded-full ring-2 ring-white/20" style={{ background: c }} />
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* A la medida */}
      <section className="py-24 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <Encabezado
              titulo={
                <>
                  {X.medidaTitulo[l]} <span className="acento">{X.medidaAcento[l]}</span>
                </>
              }
              texto={X.medidaTexto[l]}
            />
            <div className="revela mt-8">
              <BotonWhatsApp texto={X.medidaMsg[l]}>{X.medidaCta[l]}</BotonWhatsApp>
            </div>
          </div>
          <Galeria fotos={MEDIDA} l={l} columnas="columns-2 sm:columns-3" />
        </div>
      </section>
    </>
  );
}
