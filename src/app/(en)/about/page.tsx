import type { Metadata } from 'next';
import { metaPagina } from '@/components/Raiz';
import Nosotros from '@/vistas/Nosotros';

export const metadata: Metadata = metaPagina('nosotros', 'en');

export default function Pagina() {
  return <Nosotros l="en" />;
}
