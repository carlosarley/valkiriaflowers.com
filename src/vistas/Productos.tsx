import Image from 'next/image';
import { BadgeCheck, HeartHandshake, Plane } from 'lucide-react';
import RutaVuelo from '@/components/RutaVuelo';
import Calendario from '@/components/Calendario';
import Preguntas from '@/components/Preguntas';
import { Certificados } from '@/components/Confianza';
import { BotonWhatsApp, Brota, Encabezado, Galeria } from '@/components/Bloques';
import { ANCLAS, type Lang } from '@/i18n/config';
import { COMPROMISO, PLANTAS, PROCESO_INICIO, PRODUCTOS as X, TEMPORADAS } from '@/i18n/textos';

const ICONOS_COMPROMISO = [BadgeCheck, Plane, HeartHandshake];

/** Página de exportación (el sitio se enfoca solo en exportación, por pedido del cliente). */
export default function Productos({ l }: { l: Lang }) {
  return (
    <>
      {/* Portada */}
      <section className="relative overflow-hidden pb-16 pt-[calc(var(--header-h)+3rem)] lg:pb-24 lg:pt-[calc(var(--header-h)+4.5rem)]">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <h1 className="titulo text-[clamp(2.8rem,6.6vw,5.6rem)] text-bosque">
              <Brota texto={X.titulo[l]} acento={X.acento[l]} />
            </h1>
            <p className="entra mt-6 max-w-xl text-lg leading-relaxed text-piedra">{X.bajada[l]}</p>
            <div className="entra mt-8">
              <BotonWhatsApp texto={X.expMsg[l]}>{X.expCta[l]}</BotonWhatsApp>
            </div>
          </div>
          <div className="foto florece aspect-square">
            <Image src="/img/export-aeropuerto.webp" alt={PROCESO_INICIO[2].alt[l]} width={692} height={691} priority className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Mapa de destinos */}
      <section id={ANCLAS.exportacion[l]} className="bosque scroll-mt-16 py-24 lg:py-32">
        <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="vuelo-texto">
            <Encabezado
              titulo={
                <>
                  {X.mapaTitulo[l]} <span className="acento">{X.mapaAcento[l]}</span>
                </>
              }
              texto={X.mapaTexto[l]}
            />
          </div>
          <div className="vuelo-pista">
            <div className="vuelo-fijo">
              <RutaVuelo l={l} />
            </div>
          </div>
        </div>
      </section>

      {/* Proceso con fotos */}
      <section className="py-24 lg:py-32">
        <div className="shell">
          <Encabezado
            titulo={
              <>
                {X.procesoTitulo[l]} <span className="acento">{X.procesoAcento[l]}</span>
              </>
            }
          />
          <ol className="revela-hijos mt-14 grid gap-5 md:grid-cols-3">
            {PROCESO_INICIO.map((p, i) => (
              <li key={p.t.en} className="tarjeta overflow-hidden">
                <div className="foto relative aspect-[4/3] !rounded-none">
                  <Image src={p.img} alt={p.alt[l]} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-full bg-crema font-[family-name:var(--font-serif)] text-xl italic text-bosque">
                    {i + 1}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl text-bosque">{p.t[l]}</h3>
                  <p className="mt-1.5 text-piedra">{p.d[l]}</p>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="mt-20 text-[clamp(1.7rem,3vw,2.3rem)] text-bosque">{X.compromiso[l]}</h3>
          <ul className="revela-hijos mt-8 grid gap-4 md:grid-cols-3">
            {COMPROMISO.map((c, i) => {
              const I = ICONOS_COMPROMISO[i];
              return (
                <li key={c.t.en} className="flex gap-4 rounded-[2rem] bg-salvia/45 p-6">
                  <I className="mt-0.5 size-7 shrink-0 text-bosque" strokeWidth={1.6} />
                  <div>
                    <h4 className="text-xl text-bosque">{c.t[l]}</h4>
                    <p className="mt-1 text-piedra">{c.d[l]}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Colecciones de temporada para exportación */}
      <section className="bg-lino py-24 lg:py-32">
        <div className="shell">
          <Encabezado titulo={X.expBouquets[l]} texto={X.expBouquetsTexto[l]} />
          <ul className="revela-hijos mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
            {TEMPORADAS.map((t) => (
              <li key={t.nombre.en}>
                <div className="foto relative aspect-[4/5]">
                  <Image src={t.img} alt={t.nombre[l]} fill sizes="(min-width: 1024px) 14vw, (min-width: 768px) 25vw, 50vw" className="object-cover" />
                </div>
                <p className="mt-2 text-center text-sm font-semibold text-bosque">{t.nombre[l]}</p>
                <p className="text-center text-xs text-piedra">{t.mes[l]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Calendario de temporadas con cuenta regresiva */}
      <section className="py-24 lg:py-32">
        <div className="shell">
          <Encabezado
            titulo={
              <>
                {l === 'es' ? 'Calendario de' : 'Season'} <span className="acento">{l === 'es' ? 'temporadas.' : 'calendar.'}</span>
              </>
            }
            texto={
              l === 'es'
                ? 'Las próximas fechas que se celebran en nuestros mercados de destino, en orden.'
                : 'The upcoming dates celebrated in our destination markets, in order.'
            }
          />
          <Calendario l={l} />
        </div>
      </section>

      {/* Plantas de exportación */}
      <section id={ANCLAS.plantas[l]} className="scroll-mt-16 py-24 lg:py-32">
        <div className="shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Encabezado
              titulo={
                <>
                  {X.plaTitulo[l]} <span className="acento">{X.plaAcento[l]}</span>
                </>
              }
              texto={X.plaTexto[l]}
            />
            <div className="revela mt-8">
              <BotonWhatsApp texto={X.expMsg[l]} variante="bosque">
                {X.expCta[l]}
              </BotonWhatsApp>
            </div>
          </div>
          <Galeria fotos={PLANTAS} l={l} columnas="columns-2" />
        </div>
      </section>
      <Certificados l={l} />
      <Preguntas l={l} />
    </>
  );
}
