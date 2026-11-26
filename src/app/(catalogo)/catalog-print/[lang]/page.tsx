/* eslint-disable @next/next/no-img-element -- página solo para imprimir a PDF: <img> simple carga todo de una vez */
import { notFound } from 'next/navigation';
import { IDIOMAS, type Lang } from '@/i18n/config';
import { BOUQUETS, BOUQUETS_PAGINA, COMPROMISO, DESTINOS, MEDIDA, NOSOTROS, PLANTAS, PROCESO_INICIO, TEMPORADAS } from '@/i18n/textos';
import { SITE } from '@/lib/site';
import { FAMILIAS_VAR, TOTAL_VARIEDADES } from '@/i18n/variedades';

export const dynamicParams = false;
export function generateStaticParams() {
  return IDIOMAS.map((lang) => ({ lang }));
}

const T = {
  catalogo: { en: 'Catalog 2026', es: 'Catálogo 2026' },
  lema: { en: 'Flowers that inspire, quality that transcends borders.', es: 'Flores que inspiran, calidad que trasciende fronteras.' },
  nosotros: { en: 'About us', es: 'Quiénes somos' },
  destinos: { en: 'Destinations', es: 'Destinos' },
  compromiso: { en: 'Our commitment', es: 'Nuestro compromiso' },
  proceso: { en: 'How every shipment travels', es: 'Así viaja cada envío' },
  temporadas: { en: 'Seasonal collections', es: 'Colecciones de temporada' },
  bouquets: { en: 'Ready-to-display bouquets', es: 'Bouquets listos para exhibir' },
  medida: { en: 'Custom export arrangements', es: 'Arreglos de exportación a la medida' },
  plantas: { en: 'Seasonal plants for export', es: 'Plantas de temporada para exportación' },
  variedades: { en: 'Flower varieties', es: 'Variedades de flores' },
  rosas: { en: 'Roses by color', es: 'Rosas por color' },
  contacto: { en: 'Contact', es: 'Contacto' },
  cotiza: { en: 'Request your quote on WhatsApp', es: 'Pide tu cotización por WhatsApp' },
};

function Pie({ l, n }: { l: Lang; n: number }) {
  return (
    <div className="hoja-pie">
      <span>Valkiria Flowers · {T.catalogo[l]}</span>
      <span>{n}</span>
    </div>
  );
}

export default async function CatalogoPdf({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!IDIOMAS.includes(lang as Lang)) notFound();
  const l = lang as Lang;
  const grupos = [BOUQUETS.slice(0, 4), BOUQUETS.slice(4, 8), BOUQUETS.slice(8, 12)];
  let pagina = 1;

  return (
    <main lang={l}>
      {/* 1. Portada */}
      <section className="hoja hoja-bosque items-center justify-center text-center">
        <img src="/img/logo-valkiria-claro.webp" alt="Valkiria Flowers" className="h-[95mm] w-auto" />
        <p className="mt-10 font-[family-name:var(--font-serif)] text-[34pt] leading-none">{T.catalogo[l]}</p>
        <p className="mt-4 max-w-[120mm] text-[12pt] text-crema/80">{T.lema[l]}</p>
        <div className="mt-12 flex gap-3">
          {['/img/portada-amarillas.webp', '/img/medida-2.webp', '/img/temporada-orgullo.webp', '/img/medida-4.webp'].map((s) => (
            <img key={s} src={s} alt="" className="h-[52mm] w-[34mm] rounded-full rounded-b-2xl border-[3px] border-crema object-cover" />
          ))}
        </div>
        <p className="mt-auto text-[9pt] text-crema/60">valkiriaflowers.com</p>
      </section>

      {/* 2. Quiénes somos + destinos + compromiso */}
      <section className="hoja">
        <h2 className="hoja-titulo">{T.nosotros[l]}</h2>
        <p className="mt-4 text-[10.5pt] leading-relaxed text-tinta/85">{NOSOTROS.bajada[l]}</p>
        <p className="mt-3 text-[10.5pt] leading-relaxed text-tinta/85">{NOSOTROS.historia2[l]}</p>
        <h3 className="hoja-titulo mt-8 !text-[20pt]">{T.destinos[l]}</h3>
        <div className="mt-4 grid grid-cols-[1.25fr_1fr] gap-5">
          <div className="overflow-hidden rounded-3xl bg-bosque">
            <img src="/img/mapa-exportacion.svg" alt="" className="w-full" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {DESTINOS.map((d) => (
              <figure key={d.clave}>
                <img src={d.postal} alt="" className="aspect-[449/700] w-full rounded-2xl object-cover" />
                <figcaption className="mt-1 text-center text-[8.5pt] font-semibold text-bosque">{d.pais[l]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <h3 className="hoja-titulo mt-8 !text-[20pt]">{T.compromiso[l]}</h3>
        <ul className="mt-3 grid grid-cols-3 gap-3">
          {COMPROMISO.map((c) => (
            <li key={c.t.en} className="rounded-2xl bg-salvia/50 p-4">
              <p className="text-[10pt] font-bold text-bosque">{c.t[l]}</p>
              <p className="mt-1 text-[9pt] text-piedra">{c.d[l]}</p>
            </li>
          ))}
        </ul>
        <Pie l={l} n={++pagina} />
      </section>

      {/* 3. Proceso + temporadas */}
      <section className="hoja">
        <h2 className="hoja-titulo">{T.proceso[l]}</h2>
        <ol className="mt-5 grid grid-cols-3 gap-4">
          {PROCESO_INICIO.map((p, i) => (
            <li key={p.t.en}>
              <img src={p.img} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" />
              <p className="mt-2 text-[11pt] font-bold text-bosque">
                {i + 1}. {p.t[l]}
              </p>
              <p className="text-[9pt] text-piedra">{p.d[l]}</p>
            </li>
          ))}
        </ol>
        <h2 className="hoja-titulo mt-9">{T.temporadas[l]}</h2>
        <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
          {TEMPORADAS.map((t) => (
            <li key={t.nombre.en} className="flex gap-3">
              <img src={t.img} alt="" className="h-[24mm] w-[19mm] shrink-0 rounded-xl object-cover" />
              <div>
                <p className="text-[10pt] font-bold text-bosque">
                  {t.nombre[l]} <span className="font-normal text-piedra">· {t.mes[l]}</span>
                </p>
                <p className="text-[8.5pt] leading-snug text-piedra">{t.paleta[l]}</p>
                <div className="mt-1 flex gap-1">
                  {t.colores.map((c) => (
                    <span key={c} className="size-3 rounded-full" style={{ background: c }} />
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Pie l={l} n={++pagina} />
      </section>

      {/* 4-6. Bouquets, 4 por página */}
      {grupos.map((g, k) => (
        <section key={k} className="hoja">
          <h2 className="hoja-titulo">{T.bouquets[l]}</h2>
          {k === 0 && <p className="mt-2 text-[10pt] text-piedra">{BOUQUETS_PAGINA.bajada[l]}</p>}
          <ul className="mt-5 grid flex-1 grid-cols-2 gap-4">
            {g.map((b) => {
              const total = b.receta.reduce((s, [n]) => s + n, 0);
              return (
                <li key={b.id} className="flex flex-col overflow-hidden rounded-3xl bg-white">
                  <div className="flex h-[60mm] items-center justify-center p-3">
                    <img src={b.img} alt="" className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="h-1" style={{ background: b.tono }} />
                  <div className="flex-1 p-4">
                    <p className="font-[family-name:var(--font-serif)] text-[15pt] text-bosque">{b.nombre}</p>
                    <ul className="mt-1.5 space-y-0.5">
                      {b.receta.map(([n, f]) => (
                        <li key={f.en} className="text-[9pt] text-tinta">
                          <span className="inline-block w-5 font-bold text-rosa">{n}</span>
                          {f[l]}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-[8.5pt] font-semibold text-bosque">
                      {total} {BOUQUETS_PAGINA.tallos[l]}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <Pie l={l} n={++pagina} />
        </section>
      ))}

      {/* Variedades: rosas por color + resto de familias */}
      <section className="hoja">
        <h2 className="hoja-titulo">
          {T.variedades[l]} <span className="text-rosa">· {TOTAL_VARIEDADES}</span>
        </h2>
        <h3 className="mt-4 text-[12pt] font-bold text-bosque">{T.rosas[l]}</h3>
        <ul className="mt-2 grid grid-cols-9 gap-x-1.5 gap-y-2">
          {[...FAMILIAS_VAR[0].items]
            .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))
            .map((r) => (
              <li key={r.img} className="text-center">
                <img src={r.img} alt="" className="mx-auto h-[15mm] w-[15mm] object-contain" />
                <p className="mt-0.5 text-[6.5pt] leading-tight text-tinta">{r.nombre[l]}</p>
              </li>
            ))}
        </ul>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
          {FAMILIAS_VAR.slice(1).map((f) => (
            <li key={f.id} className="flex gap-3">
              <img src={f.portada.img} alt="" className="h-[17mm] w-[17mm] shrink-0 rounded-xl object-cover" />
              <div>
                <p className="text-[10pt] font-bold text-bosque">
                  {f.nombre[l]} <span className="font-normal text-piedra">· {f.items.length}</span>
                </p>
                <p className="text-[7.5pt] leading-snug text-piedra">
                  {f.id === 'gerberas' ? (l === 'es' ? 'Varios colores' : 'Assorted colors') : [...new Set(f.items.map((v) => v.nombre[l]))].join(', ')}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <Pie l={l} n={++pagina} />
      </section>

      {/* 7. A la medida + plantas */}
      <section className="hoja">
        <h2 className="hoja-titulo">{T.medida[l]}</h2>
        <p className="mt-2 text-[10pt] text-piedra">{BOUQUETS_PAGINA.medidaTexto[l]}</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {MEDIDA.map((m) => (
            <img key={m.src} src={m.src} alt="" className="aspect-square w-full rounded-2xl object-cover" />
          ))}
        </div>
        <h2 className="hoja-titulo mt-9">{T.plantas[l]}</h2>
        <div className="mt-4 grid grid-cols-2 gap-4">
          {PLANTAS.map((p) => (
            <figure key={p.src}>
              <img src={p.src} alt="" className="aspect-[16/9] w-full rounded-2xl object-cover" />
              <figcaption className="mt-1.5 text-[10pt] font-semibold text-bosque">{p.nombre?.[l]}</figcaption>
            </figure>
          ))}
        </div>
        <Pie l={l} n={++pagina} />
      </section>

      {/* 8. Contacto */}
      <section className="hoja hoja-bosque items-center justify-center text-center">
        <img src="/img/ramo-logo-claro.webp" alt="" className="h-[60mm] w-auto" />
        <h2 className="hoja-titulo mt-8">{T.contacto[l]}</h2>
        <p className="mt-3 text-[13pt] text-crema/85">{T.cotiza[l]}</p>
        <div className="mt-8 space-y-2 text-[13pt]">
          <p className="font-bold">WhatsApp {SITE.telefono}</p>
          <p>Instagram {SITE.instagramUsuario}</p>
          <p>{SITE.correo}</p>
          <p className="text-rosa-claro">valkiriaflowers.com</p>
        </div>
        <p className="mt-auto text-[9pt] text-crema/60">Bogotá, Colombia</p>
      </section>
    </main>
  );
}
