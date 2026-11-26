import Image from 'next/image';
import { BotonWhatsApp, Brota, Encabezado } from '@/components/Bloques';
import type { Lang } from '@/i18n/config';
import { NOSOTROS as X } from '@/i18n/textos';

export default function Nosotros({ l }: { l: Lang }) {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-[calc(var(--header-h)+3rem)] lg:pb-28 lg:pt-[calc(var(--header-h)+4.5rem)]">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h1 className="titulo text-[clamp(2.8rem,6.6vw,5.4rem)] text-bosque">
              <Brota texto={X.titulo[l]} acento={X.acento[l]} />
            </h1>
            <p className="entra mt-6 max-w-xl text-lg leading-relaxed text-piedra">{X.bajada[l]}</p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="foto florece aspect-[2/3] bg-salvia">
              <Image src="/img/equipo-yolanda.webp" alt={X.fotoAlt[l]} width={800} height={1200} priority className="h-full w-full object-cover" />
            </div>
            <p className="absolute -left-2 bottom-10 rounded-[1.75rem] bg-bosque px-6 py-5 text-crema shadow-xl sm:-left-10">
              <span className="block font-[family-name:var(--font-serif)] text-5xl leading-none">10+</span>
              <span className="mt-1 block text-sm font-semibold">{X.anios[l]}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="bosque py-24 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Encabezado
            titulo={
              <>
                {X.historiaTitulo[l]} <span className="acento">{X.historiaAcento[l]}</span>
              </>
            }
          />
          <div className="revela space-y-5 text-lg leading-relaxed text-crema/85">
            <p>{X.historia1[l]}</p>
            <p>{X.historia2[l]}</p>
            <p>{X.historia3[l]}</p>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="shell">
          <Encabezado
            centro
            titulo={
              <>
                {X.genteTitulo[l]} <span className="acento">{X.genteAcento[l]}</span>
              </>
            }
          />
          <div className="mt-14 columns-2 gap-4 md:columns-4 [&>*]:mb-4">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="foto break-inside-avoid">
                <Image src={`/img/historia-${i + 1}.webp`} alt={X.genteAlt[l]} width={900} height={i === 0 ? 978 : 1200} className="florece w-full" />
              </div>
            ))}
          </div>
          <div className="revela mt-12 text-center">
            <BotonWhatsApp texto={X.ctaMsg[l]}>{X.cta[l]}</BotonWhatsApp>
          </div>
        </div>
      </section>
    </>
  );
}
