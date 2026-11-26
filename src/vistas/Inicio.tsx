import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Building2, Flower2, Plane, ShoppingBasket } from 'lucide-react';
import RutaVuelo from '@/components/RutaVuelo';
import Tablero from '@/components/Tablero';
import Cifra from '@/components/Cifra';
import { Testimonios } from '@/components/Confianza';
import Descargar from '@/components/Descargar';
import Espectro from '@/components/Espectro';
import { FAMILIAS_VAR, TOTAL_VARIEDADES } from '@/i18n/variedades';
import { BotonWhatsApp, Brota, Encabezado } from '@/components/Bloques';
import { ruta, type Lang } from '@/i18n/config';
import { BOUQUETS, DESTINOS, INICIO as X, PROCESO_INICIO, TEMPORADAS } from '@/i18n/textos';
import { wa } from '@/lib/site';

const PLUMAS = [
  { src: '/img/medida-2.webp', w: 316, h: 504 },
  { src: '/img/temporada-san-valentin.webp', w: 760, h: 950 },
  { src: '/img/portada-amarillas.webp', w: 960, h: 1280 },
  { src: '/img/temporada-orgullo.webp', w: 760, h: 950 },
  { src: '/img/medida-4.webp', w: 316, h: 504 },
];
const ALT_PLUMA = {
  en: ['Export bouquets with red roses and yellow chrysanthemums', 'Valentine’s Day bouquets', 'Yellow roses with blue flowers', 'Rainbow roses for Pride Day', 'Pink and coral export bouquets'],
  es: ['Bouquets de exportación con rosas rojas y crisantemos amarillos', 'Bouquets de San Valentín', 'Rosas amarillas con flores azules', 'Rosas arcoíris para el Día del Orgullo', 'Bouquets de exportación en tonos rosa y coral'],
};
const ICONOS_CLIENTE = [ShoppingBasket, Building2, Flower2];
const MUESTRA = ['premium', 'romance', 'blue', 'all-day'].map((id) => BOUQUETS.find((b) => b.id === id)!);

// El fondo de "cada temporada" toma la paleta de cada fecha mientras pasan las tarjetas.
const PASOS = TEMPORADAS.map(
  (t, i) => `${((i / (TEMPORADAS.length - 1)) * 100).toFixed(1)}%{--fondo-temp:color-mix(in oklab, ${t.colores[0]} 26%, #f7efe4)}`,
).join('');
const CSS_TEMPORADAS = `@keyframes fondo-temporada{${PASOS}}
@media (prefers-reduced-motion: no-preference){@supports (animation-timeline: view()){
@media (min-width:1024px){.temporadas{animation:fondo-temporada linear both;animation-timeline:--temporadas;animation-range:contain 0% contain 100%}}
@media (max-width:1023px){.temporadas{timeline-scope:--pista;animation:fondo-temporada linear both;animation-timeline:--pista}.temporadas-pista{scroll-timeline:--pista inline}}
}}`;

export default function Inicio({ l }: { l: Lang }) {
  return (
    <>
      {/* ---------- Portada: el ala se despliega ---------- */}
      <section className="relative overflow-hidden pb-16 pt-[calc(var(--header-h)+2.5rem)] lg:pb-24 lg:pt-[calc(var(--header-h)+4rem)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 size-[52rem] rounded-full bg-[radial-gradient(circle,rgb(207_224_210/0.9),transparent_62%)]"
        />
        <div className="shell relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-8">
          <div>
            <h1 className="titulo text-[clamp(2.9rem,7vw,6rem)] text-bosque">
              <Brota texto={X.titulo[l]} acento={X.tituloAcento[l]} />
            </h1>
            <div className="entra">
              <p className="mt-6 inline-flex flex-wrap items-center gap-3 text-sm font-semibold text-bosque">
                <Plane className="size-4 text-rosa" aria-hidden="true" />
                {X.salidas[l]}
                <Tablero palabras={DESTINOS.map((d) => d.pais[l])} />
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-piedra">{X.bajada[l]}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <BotonWhatsApp texto={X.cta1Msg[l]}>{X.cta1[l]}</BotonWhatsApp>
                <Link href={ruta('bouquets', l)} className="btn btn-linea">
                  {X.cta2[l]} <ArrowRight />
                </Link>
              </div>
            </div>
          </div>

          <div className="ala-vuelo mx-auto w-full max-w-[36rem]">
            <div className="ala">
              {PLUMAS.map((p, i) => (
                <div key={p.src} className="pluma">
                  <Image src={p.src} alt={ALT_PLUMA[l][i]} width={p.w} height={p.h} priority={i === 2} sizes="(min-width: 1024px) 220px, 38vw" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Ruta de vuelo ---------- */}
      <section id="ruta" className="bosque relative overflow-x-clip py-24 lg:py-32">
        <div className="shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="vuelo-texto">
            <Encabezado
              titulo={
                <>
                  {X.rutaTitulo[l]} <span className="acento">{X.rutaAcento[l]}</span>
                </>
              }
              texto={X.rutaTexto[l]}
            />
            <div className="revela mt-9 flex flex-wrap gap-3">
              <Link href={ruta('productos', l)} className="btn btn-crema">
                {X.rutaCta[l]} <ArrowRight />
              </Link>
              <BotonWhatsApp texto={X.rutaMsg[l]} variante="linea">
                {X.rutaCta2[l]}
              </BotonWhatsApp>
            </div>
          </div>
          <div className="vuelo-pista">
            <div className="vuelo-fijo">
              <RutaVuelo l={l} />
            </div>
          </div>
        </div>
        {/* Postales de cada destino */}
        <ul className="postales shell mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {DESTINOS.map((d, i) => (
            <li key={d.pais.en} style={{ ['--i' as string]: i }} className={i % 2 ? 'sm:mt-6' : ''}>
              <figure className="foto relative aspect-[449/700] shadow-2xl shadow-black/40">
                <Image src={d.postal} alt={d.pais[l]} fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover" />
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Proceso de exportación ---------- */}
      <section className="py-24 lg:py-32">
        <div className="shell">
          <Encabezado
            titulo={
              <>
                {X.procesoTitulo[l]} <span className="acento">{X.procesoAcento[l]}</span>
              </>
            }
            texto={X.procesoTexto[l]}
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
        </div>
      </section>

      {/* ---------- Variedades: espectro de rosas ---------- */}
      <section className="overflow-hidden pb-24 lg:pb-32">
        <div className="shell flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Encabezado
            titulo={
              <>
                <span className="tabular-nums"><Cifra valor={TOTAL_VARIEDADES} /></span> {l === 'es' ? 'variedades,' : 'varieties,'}{' '}
                <span className="acento">{l === 'es' ? 'todos los colores.' : 'every color.'}</span>
              </>
            }
            texto={
              l === 'es'
                ? `${FAMILIAS_VAR.length} familias, de las rosas a los follajes tropicales, para armar exactamente lo que pide tu mercado.`
                : `${FAMILIAS_VAR.length} families, from roses to tropical foliage, to build exactly what your market asks for.`
            }
          />
          <Link href={ruta('variedades', l)} className="btn btn-bosque shrink-0">
            {l === 'es' ? 'Ver variedades' : 'Explore varieties'} <ArrowRight />
          </Link>
        </div>
        <Espectro className="mt-12" />
      </section>

      {/* ---------- Muestra de bouquets ---------- */}
      <section className="pb-24 lg:pb-32">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Encabezado
              titulo={
                <>
                  {X.bqTitulo[l]} <span className="acento">{X.bqAcento[l]}</span>
                </>
              }
              texto={X.bqTexto[l]}
            />
            <div className="flex shrink-0 flex-wrap gap-3">
              <Descargar l={l} />
              <Link href={ruta('bouquets', l)} className="btn btn-bosque">
                {X.bqCta[l]} <ArrowRight />
              </Link>
            </div>
          </div>
          <ul className="revela-hijos mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {MUESTRA.map((b) => (
              <li key={b.id}>
                <Link href={`${ruta('bouquets', l)}#${b.id}`} className="tarjeta levita group block overflow-hidden">
                  <div className="relative aspect-square bg-white">
                    <Image
                      src={b.img}
                      alt={b.nombre}
                      fill
                      sizes="(min-width: 1024px) 22vw, 45vw"
                      className="object-contain p-4 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-1.5 group-hover:rotate-[-3deg]"
                    />
                  </div>
                  <p className="border-t border-bosque/5 px-5 py-4 font-[family-name:var(--font-serif)] text-xl text-bosque">{b.nombre}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- El año en flores (avanza de lado) ---------- */}
      <style dangerouslySetInnerHTML={{ __html: CSS_TEMPORADAS }} />
      <section className="temporadas relative">
        <div className="temporadas-fijo py-20 lg:py-0">
          <div className="shell">
            <Encabezado
              titulo={
                <>
                  {X.tempTitulo[l]} <span className="acento">{X.tempAcento[l]}</span>
                </>
              }
              texto={X.tempTexto[l]}
            />
          </div>
          <div className="mt-10">
            <ol className="temporadas-pista">
              {TEMPORADAS.map((t) => (
                <li key={t.nombre.en} className="w-[72vw] max-w-[19rem] sm:w-72">
                  <figure className="tarjeta overflow-hidden">
                    <div className="foto relative aspect-[4/5] !rounded-none">
                      <Image src={t.img} alt={t.nombre[l]} fill sizes="(min-width: 640px) 288px, 72vw" className="object-cover" />
                      <span className="absolute left-4 top-4 rounded-full bg-crema/90 px-3 py-1 text-xs font-semibold text-bosque backdrop-blur">
                        {t.mes[l]}
                      </span>
                    </div>
                    <figcaption className="flex items-center justify-between gap-3 p-5">
                      <span className="font-[family-name:var(--font-serif)] text-2xl text-bosque">{t.nombre[l]}</span>
                      <a
                        href={wa(`${X.cta1Msg[l]} — ${t.nombre[l]}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${X.tempPedir[l]}: ${t.nombre[l]}`}
                        className="grid size-11 shrink-0 place-items-center rounded-full bg-salvia text-bosque transition-colors duration-200 hover:bg-rosa hover:text-white"
                      >
                        <ArrowUpRight className="size-4" />
                      </a>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ol>
            <div className="shell mt-8 hidden lg:block" aria-hidden="true">
              <div className="h-1 overflow-hidden rounded-full bg-bosque/10">
                <div className="temporadas-barra h-full origin-left rounded-full bg-rosa" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Una década ---------- */}
      <section className="py-24 lg:py-32">
        <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="foto florece aspect-[4/5]">
              <Image src="/img/historia-1.webp" alt="" width={900} height={978} className="h-full w-full object-cover" />
            </div>
            <p className="absolute -bottom-6 right-4 rounded-[1.75rem] bg-rosa px-6 py-5 text-white shadow-xl sm:-right-6">
              <span className="block font-[family-name:var(--font-serif)] text-5xl leading-none">
                <Cifra valor={10} sufijo="+" />
              </span>
              <span className="mt-1 block text-sm font-semibold">{X.anios[l]}</span>
            </p>
          </div>
          <div>
            <Encabezado
              titulo={
                <>
                  {X.decadaTitulo[l]} <span className="acento">{X.decadaAcento[l]}</span>
                </>
              }
              texto={X.decadaTexto[l]}
            />
            <ul className="revela-hijos mt-9 grid gap-3 sm:grid-cols-3">
              {X.clientes.map((c, i) => {
                const I = ICONOS_CLIENTE[i];
                return (
                  <li key={c.en} className="tarjeta flex items-center gap-3 p-4 sm:flex-col sm:items-start sm:p-5">
                    <span className="grid size-11 place-items-center rounded-full bg-salvia text-bosque">
                      <I className="size-5" />
                    </span>
                    <span className="font-semibold text-bosque">{c[l]}</span>
                  </li>
                );
              })}
            </ul>
            <Link href={ruta('nosotros', l)} className="btn btn-bosque mt-9">
              {X.historia[l]} <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <Testimonios l={l} />

      {/* ---------- Cierre ---------- */}
      <section className="px-3 pb-24 sm:px-6">
        <div className="bosque revela relative mx-auto max-w-[78rem] overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-12 lg:py-24">
          <Image src="/img/invernadero.webp" alt="" fill sizes="100vw" className="object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/80 to-bosque/50" aria-hidden="true" />
          <div className="relative">
            <h2 className="titulo mx-auto mt-5 max-w-3xl text-[clamp(2.3rem,5vw,4.4rem)]">
              {X.cierreTitulo[l]} <span className="acento">{X.cierreAcento[l]}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-crema/80">{X.cierreTexto[l]}</p>
            <BotonWhatsApp texto={X.cierreMsg[l]} variante="crema" className="mt-9">
              {l === 'es' ? 'Escríbenos por WhatsApp' : 'Message us on WhatsApp'}
            </BotonWhatsApp>
          </div>
        </div>
      </section>
    </>
  );
}
