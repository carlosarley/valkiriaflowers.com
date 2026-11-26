'use client';

import Image from 'next/image';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X as Cerrar } from 'lucide-react';
import type { Lang, T } from '@/i18n/config';
import { BOUQUETS, DESTINOS } from '@/i18n/textos';
import { wa } from '@/lib/site';
import { IconoWhatsApp } from './Iconos';

// Cotizador mayorista: el comprador arma su lista de bouquets y la envía por WhatsApp.
// Sin servidor ni base de datos: la lista vive en el navegador del visitante.

const LLAVE = 'vf-pedido';
const PASO = 10;

const TXT = {
  agregar: { en: 'Add to order', es: 'Agregar al pedido' },
  miPedido: { en: 'My order', es: 'Mi pedido' },
  vacio: {
    en: 'Your order is empty. Add bouquets from the collection to request a wholesale quote.',
    es: 'Tu pedido está vacío. Agrega bouquets de la colección para pedir una cotización mayorista.',
  },
  bouquets: { en: 'bouquets', es: 'bouquets' },
  cantidad: { en: 'Quantity', es: 'Cantidad' },
  quitar: { en: 'Remove', es: 'Quitar' },
  destino: { en: 'Destination', es: 'Destino' },
  otro: { en: 'Other', es: 'Otro' },
  fecha: { en: 'Estimated delivery date', es: 'Fecha estimada de entrega' },
  empresa: { en: 'Company (optional)', es: 'Empresa (opcional)' },
  notas: { en: 'Notes (optional)', es: 'Notas (opcional)' },
  notasEj: { en: 'Sleeve, colors, packing…', es: 'Capuchón, colores, empaque…' },
  enviar: { en: 'Send quote request', es: 'Enviar cotización' },
  ayuda: {
    en: 'WhatsApp opens with your order ready to send. Prices are confirmed by our team.',
    es: 'Se abre WhatsApp con tu pedido listo para enviar. Los precios los confirma nuestro equipo.',
  },
  cerrar: { en: 'Close', es: 'Cerrar' },
  total: { en: 'Total', es: 'Total' },
  hola: { en: 'Hi Valkiria Flowers, I would like a wholesale quote:', es: 'Hola Valkiria Flowers, quiero una cotización mayorista:' },
  vaciar: { en: 'Clear order', es: 'Vaciar pedido' },
} satisfies Record<string, T>;

type Ctx = {
  items: Record<string, number>;
  poner: (id: string, n: number) => void;
  abrir: () => void;
};
const PedidoCtx = createContext<Ctx | null>(null);

export function usePedido() {
  const c = useContext(PedidoCtx);
  if (!c) throw new Error('usePedido fuera de PedidoProvider');
  return c;
}

function leer(): Record<string, number> {
  try {
    const v = JSON.parse(localStorage.getItem(LLAVE) ?? '{}');
    return v && typeof v === 'object' ? v : {};
  } catch {
    return {};
  }
}

export function PedidoProvider({ l, children }: { l: Lang; children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    // Recuperar el pedido guardado después del primer render (evita diferencias con el HTML estático).
    const t = window.setTimeout(() => setItems(leer()), 0);
    return () => window.clearTimeout(t);
  }, []);

  const poner = useCallback((id: string, n: number) => {
    setItems((prev) => {
      const sig = { ...prev };
      if (n <= 0) delete sig[id];
      else sig[id] = Math.min(n, 99999);
      try {
        localStorage.setItem(LLAVE, JSON.stringify(sig));
      } catch {
        /* sin almacenamiento: el pedido dura mientras la página esté abierta */
      }
      return sig;
    });
  }, []);

  const valor = useMemo(() => ({ items, poner, abrir: () => setAbierto(true) }), [items, poner]);

  return (
    <PedidoCtx.Provider value={valor}>
      {children}
      <PanelPedido l={l} abierto={abierto} cerrar={() => setAbierto(false)} />
    </PedidoCtx.Provider>
  );
}

/** Botón "Agregar al pedido" que se convierte en selector de cantidad. */
export function BotonAgregar({ id, l, claro = false }: { id: string; l: Lang; claro?: boolean }) {
  const { items, poner } = usePedido();
  const n = items[id] ?? 0;
  if (!n) {
    return (
      <button
        type="button"
        onClick={() => poner(id, PASO * 5)}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-200 ${
          claro ? 'bg-white text-bosque hover:bg-bosque hover:text-crema' : 'bg-bosque text-crema hover:bg-bosque-2'
        }`}
      >
        <ShoppingBag className="size-4" /> {TXT.agregar[l]}
      </button>
    );
  }
  return <Cantidad id={id} n={n} l={l} />;
}

function Cantidad({ id, n, l }: { id: string; n: number; l: Lang }) {
  const { poner } = usePedido();
  return (
    <div className="inline-flex min-h-11 items-center rounded-full bg-bosque text-crema" role="group" aria-label={TXT.cantidad[l]}>
      <button type="button" onClick={() => poner(id, n - PASO)} aria-label="−" className="grid size-11 place-items-center rounded-full hover:bg-white/10">
        <Minus className="size-4" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        value={n}
        onChange={(e) => poner(id, Math.max(0, Math.floor(Number(e.target.value) || 0)))}
        aria-label={TXT.cantidad[l]}
        className="w-14 bg-transparent text-center text-sm font-bold tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" onClick={() => poner(id, n + PASO)} aria-label="+" className="grid size-11 place-items-center rounded-full hover:bg-white/10">
        <Plus className="size-4" />
      </button>
    </div>
  );
}

function PanelPedido({ l, abierto, cerrar }: { l: Lang; abierto: boolean; cerrar: () => void }) {
  const { items, poner, abrir } = usePedido();
  const dialogo = useRef<HTMLDialogElement>(null);
  const [destino, setDestino] = useState('');
  const [fecha, setFecha] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [notas, setNotas] = useState('');

  const lineas = BOUQUETS.filter((b) => items[b.id]).map((b) => ({ b, n: items[b.id] }));
  const total = lineas.reduce((s, x) => s + x.n, 0);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);

  const mensaje = [
    TXT.hola[l],
    ...lineas.map(({ b, n }) => `• ${b.nombre} × ${n}`),
    `${TXT.total[l]}: ${total} ${TXT.bouquets[l]}`,
    destino && `${TXT.destino[l]}: ${destino}`,
    fecha && `${TXT.fecha[l]}: ${fecha}`,
    empresa && `${TXT.empresa[l].replace(/ \(.*\)/, '')}: ${empresa}`,
    notas && `${TXT.notas[l].replace(/ \(.*\)/, '')}: ${notas}`,
  ]
    .filter(Boolean)
    .join('\n');

  const campo = 'mt-1.5 block w-full rounded-2xl border border-bosque/15 bg-white px-4 py-3 text-tinta outline-none transition-colors focus:border-bosque';

  return (
    <>
      {/* Pastilla flotante: aparece cuando hay algo en el pedido */}
      {total > 0 && (
        <button
          type="button"
          onClick={abrir}
          className="pedido-pastilla fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-5 z-40 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-bosque pl-5 pr-2 text-crema shadow-xl shadow-bosque/30"
        >
          <ShoppingBag className="size-5" />
          <span className="font-semibold">{TXT.miPedido[l]}</span>
          <span className="grid h-10 min-w-10 place-items-center rounded-full bg-rosa px-2 text-sm font-bold tabular-nums">{total}</span>
        </button>
      )}

      <dialog ref={dialogo} onClose={cerrar} onClick={(e) => e.target === e.currentTarget && cerrar()} className="pedido-panel" aria-label={TXT.miPedido[l]}>
        <div className="flex h-full flex-col bg-crema">
          <div className="flex items-center justify-between border-b border-bosque/10 px-6 py-5">
            <h2 className="titulo text-3xl text-bosque">{TXT.miPedido[l]}</h2>
            <button type="button" onClick={cerrar} aria-label={TXT.cerrar[l]} className="grid size-11 place-items-center rounded-full bg-white text-bosque shadow-sm hover:bg-bosque hover:text-crema">
              <Cerrar className="size-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5">
            {lineas.length === 0 ? (
              <p className="text-piedra">{TXT.vacio[l]}</p>
            ) : (
              <>
                <ul className="space-y-3">
                  {lineas.map(({ b, n }) => (
                    <li key={b.id} className="flex items-center gap-3 rounded-3xl bg-white p-3">
                      <div className="relative size-16 shrink-0">
                        <Image src={b.img} alt="" fill sizes="64px" className="object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-[family-name:var(--font-serif)] text-lg text-bosque">{b.nombre}</p>
                        <Cantidad id={b.id} n={n} l={l} />
                      </div>
                      <button type="button" onClick={() => poner(b.id, 0)} aria-label={`${TXT.quitar[l]} ${b.nombre}`} className="grid size-11 place-items-center rounded-full text-piedra hover:bg-rosa-claro hover:text-rosa">
                        <Trash2 className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-right font-semibold text-bosque">
                  {TXT.total[l]}: <span className="tabular-nums">{total}</span> {TXT.bouquets[l]}
                </p>

                <div className="mt-6 grid gap-4">
                  <label className="text-sm font-semibold text-bosque">
                    {TXT.destino[l]}
                    <select value={destino} onChange={(e) => setDestino(e.target.value)} className={campo}>
                      <option value="">—</option>
                      {DESTINOS.map((d) => (
                        <option key={d.clave} value={d.pais[l]}>
                          {d.pais[l]}
                        </option>
                      ))}
                      <option value={TXT.otro[l]}>{TXT.otro[l]}</option>
                    </select>
                  </label>
                  <label className="text-sm font-semibold text-bosque">
                    {TXT.fecha[l]}
                    <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className={campo} />
                  </label>
                  <label className="text-sm font-semibold text-bosque">
                    {TXT.empresa[l]}
                    <input value={empresa} onChange={(e) => setEmpresa(e.target.value)} autoComplete="organization" maxLength={80} className={campo} />
                  </label>
                  <label className="text-sm font-semibold text-bosque">
                    {TXT.notas[l]}
                    <textarea value={notas} onChange={(e) => setNotas(e.target.value)} rows={3} maxLength={500} placeholder={TXT.notasEj[l]} className={`${campo} resize-y`} />
                  </label>
                </div>
              </>
            )}
          </div>

          {lineas.length > 0 && (
            <div className="border-t border-bosque/10 px-6 py-5">
              <a href={wa(mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-rosa w-full">
                <IconoWhatsApp /> {TXT.enviar[l]}
              </a>
              <p className="mt-2 text-center text-xs text-piedra">{TXT.ayuda[l]}</p>
              <button type="button" onClick={() => lineas.forEach(({ b }) => poner(b.id, 0))} className="mx-auto mt-3 block text-xs font-semibold text-piedra underline underline-offset-4 hover:text-rosa">
                {TXT.vaciar[l]}
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
