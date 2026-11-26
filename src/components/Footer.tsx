import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { ruta, type Lang } from '@/i18n/config';
import { NAV, UI } from '@/i18n/textos';
import { SITE, wa } from '@/lib/site';
import { LogoCompleto, RamoLogo } from './Marca';
import Descargar from './Descargar';
import { IconoInstagram, IconoWhatsApp } from './Iconos';

export default function Footer({ l }: { l: Lang }) {
  return (
    <footer className="bosque relative overflow-hidden">
      <RamoLogo claro className="pointer-events-none absolute -right-16 -top-10 h-[34rem] w-auto opacity-[0.07]" />
      <div className="shell relative pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <LogoCompleto claro className="h-40 w-auto" />
            <p className="mt-6 max-w-sm text-crema/75">{UI.descPie[l]}</p>
            <Descargar l={l} variante="crema" className="mt-6" />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-[0.22em] text-rosa-claro">{UI.explora[l]}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV.map((n) => (
                <li key={n.label.en}>
                  <Link href={ruta(n.pagina, l)} className="text-sm text-crema/85 transition-colors duration-200 hover:text-white">
                    {n.label[l]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-[0.22em] text-rosa-claro">{UI.floreceAqui[l]}</h2>
            <ul className="mt-4 space-y-3 text-sm text-crema/85">
              <li>
                <a href={wa(UI.msgGeneral[l])} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-white">
                  <IconoWhatsApp className="size-4" /> {SITE.telefono}
                </a>
              </li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-white">
                  <IconoInstagram className="size-4" /> {SITE.instagramUsuario}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.correo}`} className="inline-flex items-center gap-2.5 break-all hover:text-white">
                  <Mail className="size-4 shrink-0" /> {SITE.correo}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="size-4" /> {UI.ciudad[l]}
              </li>
            </ul>
          </div>
        </div>

        <p aria-hidden="true" className="mt-16 select-none font-[family-name:var(--font-serif)] text-[clamp(2.4rem,10vw,9rem)] italic leading-none text-white/[0.07]">
          {UI.lemaPie[l]}
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-crema/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Valkiria Flowers. {UI.derechos[l]}{' '}
            <Link href={ruta('privacidad', l)} className="underline-offset-4 hover:text-white hover:underline">
              {l === 'es' ? 'Política de privacidad' : 'Privacy policy'}
            </Link>
          </p>
          <p>
            {UI.hechoPor[l]}{' '}
            <a href="https://ryukcat.click/es/" target="_blank" rel="noopener" className="text-crema/85 hover:text-white hover:underline">
              RyukCat.click
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
