import type { Metadata } from 'next';
import { metaPagina } from '@/components/Raiz';
import Bouquets from '@/vistas/Bouquets';

export const metadata: Metadata = metaPagina('bouquets', 'en');

export default function Pagina() {
  return <Bouquets l="en" />;
}
