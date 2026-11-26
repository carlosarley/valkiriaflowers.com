'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ruta, type Lang } from '@/i18n/config';
import { CLIENTE } from '@/i18n/cliente';

const LLAVE = 'vf-cookies';
type Decision = 'si' | 'no';

const TXT = {
  texto: {
    en: 'We use analytics cookies to understand how the site is used and improve it. You can accept or decline them.',
    es: 'Usamos cookies de analítica para entender cómo se usa el sitio y mejorarlo. Puedes aceptarlas o rechazarlas.',
  },
  politica: { en: 'Privacy policy', es: 'Política de privacidad' },
  aceptar: { en: 'Accept', es: 'Aceptar' },
  rechazar: { en: 'Decline', es: 'Rechazar' },
};

function leer(): Decision | null {
  try {
    const v = localStorage.getItem(LLAVE);
    return v === 'si' || v === 'no' ? v : null;
  } catch {
    return null;
  }
}

function cargarAnalytics(id: string) {
  if (!id || document.getElementById('ga-script')) return;
  const s = document.createElement('script');
  s.id = 'ga-script';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', id, { anonymize_ip: true });
}

/**
 * Aviso de cookies (Ley 1581 de 2012). Google Analytics solo se carga si el visitante acepta y si
 * hay un ID en cliente.ts. Sin ID (o en la vista previa) el aviso ni siquiera aparece.
 */
export default function Cookies({ l }: { l: Lang }) {
  const [visible, setVisible] = useState(false);
  const id = CLIENTE.googleAnalyticsId;

  useEffect(() => {
    if (!id || process.env.NEXT_PUBLIC_VISTA_PREVIA) return;
    const d = leer();
    if (d === 'si') cargarAnalytics(id);
    else if (d === null) {
      const t = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(t);
    }
  }, [id]);

  const decidir = (v: Decision) => {
    try {
      localStorage.setItem(LLAVE, v);
    } catch {
      /* sin almacenamiento: se volverá a preguntar */
    }
    if (v === 'si') cargarAnalytics(id);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={TXT.politica[l]}
      className="fixed inset-x-3 bottom-[max(5.5rem,calc(env(safe-area-inset-bottom)+5rem))] z-50 mx-auto max-w-xl rounded-[1.75rem] bg-bosque p-5 text-crema shadow-2xl shadow-bosque/40 sm:p-6"
    >
      <p className="text-sm leading-relaxed text-crema/90">
        {TXT.texto[l]}{' '}
        <Link href={ruta('privacidad', l)} className="text-rosa-claro underline underline-offset-4">
          {TXT.politica[l]}
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => decidir('si')} className="btn btn-crema !min-h-11 !px-5 !text-sm">
          {TXT.aceptar[l]}
        </button>
        <button type="button" onClick={() => decidir('no')} className="btn btn-linea !min-h-11 !px-5 !text-sm">
          {TXT.rechazar[l]}
        </button>
      </div>
    </div>
  );
}
