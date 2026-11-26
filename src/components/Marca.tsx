import Image from 'next/image';

/**
 * Logo de Valkiria Flowers (ramo en línea fina). En la cabecera se usa el ramo + el nombre en
 * mayúsculas espaciadas, porque el logo completo con el texto en arco no se lee a 50 px.
 * Archivos en public/img: logo-valkiria(.webp/-claro), ramo-logo(-claro).
 */
export default function Marca({ claro = false, className = '' }: { claro?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Image
        src={claro ? '/img/ramo-logo-claro.webp' : '/img/ramo-logo.webp'}
        alt=""
        width={240}
        height={281}
        priority
        className="h-14 w-auto"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-serif)] text-[1.32rem] font-normal uppercase tracking-[0.16em] ${claro ? 'text-crema' : 'text-tinta'}`}
          style={{ fontVariationSettings: '"SOFT" 0, "WONK" 0' }}
        >
          Valkiria
        </span>
        <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.52em] ${claro ? 'text-crema/75' : 'text-tinta/70'}`}>Flowers</span>
      </span>
    </span>
  );
}

/** Logo completo (con el texto en arco), para el pie de página y piezas grandes. */
export function LogoCompleto({ claro = false, className = '' }: { claro?: boolean; className?: string }) {
  return (
    <Image
      src={claro ? '/img/logo-valkiria-claro.webp' : '/img/logo-valkiria.webp'}
      alt="Valkiria Flowers"
      width={520}
      height={848}
      className={className}
    />
  );
}

/** Ramo del logo como elemento decorativo. */
export function RamoLogo({ claro = false, className = '' }: { claro?: boolean; className?: string }) {
  return (
    <Image
      src={claro ? '/img/ramo-logo-claro.webp' : '/img/ramo-logo.webp'}
      alt=""
      aria-hidden="true"
      width={claro ? 400 : 240}
      height={claro ? 468 : 281}
      className={className}
    />
  );
}
