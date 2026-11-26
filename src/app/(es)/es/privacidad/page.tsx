import type { Metadata } from 'next';
import { metaPagina } from '@/components/Raiz';
import Privacidad from '@/vistas/Privacidad';

export const metadata: Metadata = metaPagina('privacidad', 'es');

export default function Pagina() {
  return <Privacidad l="es" />;
}
