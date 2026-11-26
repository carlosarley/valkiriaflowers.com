import type { Lang } from '@/i18n/config';
import { SITE } from '@/lib/site';

// Política de privacidad: describe solo lo que el sitio realmente hace.
const SECCIONES = {
  en: [
    ['Who is responsible', `Valkiria Flowers, Bogotá, Colombia, is responsible for the personal data collected through this website. Contact: ${SITE.correo}.`],
    ['What data we collect', 'The site has no forms that store your data. When you request a quote, WhatsApp opens with the information you choose to send (for example, your order, company, destination and date). That conversation is handled by WhatsApp under its own policy.'],
    ['“My order”', 'The list of bouquets you build is saved only in your own browser (local storage) so you do not lose it. It is not sent to us until you decide to send it on WhatsApp, and you can clear it at any time.'],
    ['Analytics cookies', 'If you accept analytics cookies, we use Google Analytics to understand how the site is used (pages visited, country, device). We do not use them if you decline, and you can delete them from your browser at any time.'],
    ['Your rights', 'Under Colombian Law 1581 of 2012 and Decree 1377 of 2013, you can know, update, correct and request the deletion of your personal data, revoke your authorization and file complaints with the Superintendencia de Industria y Comercio (SIC).'],
    ['Contact', `To exercise your rights or ask about this policy, write to ${SITE.correo}.`],
  ],
  es: [
    ['Responsable', `Valkiria Flowers, Bogotá, Colombia, es responsable de los datos personales recopilados a través de este sitio. Contacto: ${SITE.correo}.`],
    ['Qué datos recopilamos', 'El sitio no tiene formularios que guarden tus datos. Cuando pides una cotización se abre WhatsApp con la información que decidas enviar (por ejemplo, tu pedido, empresa, destino y fecha). Esa conversación la maneja WhatsApp según su propia política.'],
    ['“Mi pedido”', 'La lista de bouquets que armas se guarda solo en tu navegador (almacenamiento local) para que no la pierdas. No nos llega hasta que decidas enviarla por WhatsApp, y puedes borrarla cuando quieras.'],
    ['Cookies de analítica', 'Si aceptas las cookies de analítica, usamos Google Analytics para entender cómo se usa el sitio (páginas visitadas, país, dispositivo). Si las rechazas no las usamos, y puedes borrarlas de tu navegador en cualquier momento.'],
    ['Tus derechos', 'Conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia, puedes conocer, actualizar, rectificar y pedir la supresión de tus datos, revocar tu autorización y presentar quejas ante la Superintendencia de Industria y Comercio (SIC).'],
    ['Contacto', `Para ejercer tus derechos o preguntar por esta política, escríbenos a ${SITE.correo}.`],
  ],
};

export default function Privacidad({ l }: { l: Lang }) {
  return (
    <section className="pb-24 pt-[calc(var(--header-h)+3rem)] lg:pt-[calc(var(--header-h)+4.5rem)]">
      <div className="shell max-w-3xl">
        <h1 className="titulo text-[clamp(2.5rem,6vw,4.4rem)] text-bosque">{l === 'es' ? 'Política de privacidad' : 'Privacy policy'}</h1>
        <p className="mt-3 text-piedra">{l === 'es' ? 'Última actualización: noviembre de 2026.' : 'Last updated: November 2026.'}</p>
        <div className="mt-10 space-y-8">
          {SECCIONES[l].map(([t, d]) => (
            <div key={t}>
              <h2 className="text-2xl text-bosque">{t}</h2>
              <p className="mt-2 leading-relaxed text-piedra">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
