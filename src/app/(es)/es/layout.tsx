import type { Metadata, Viewport } from 'next';
import Raiz, { metaSitio, viewport as base } from '@/components/Raiz';

export const metadata: Metadata = metaSitio('es');
export const viewport: Viewport = base;

export default function LayoutEs({ children }: { children: React.ReactNode }) {
  return <Raiz l="es">{children}</Raiz>;
}
