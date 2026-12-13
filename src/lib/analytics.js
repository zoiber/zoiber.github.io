// Umami, la analítica propia de Kipudots. No usa cookies, así que no necesita aviso.
// VITE_UMAMI_ID es el identificador público de la web en Umami. Vacío = sin analítica
// (así debe quedar en staging).
// El script es una copia local (public/umami.js): así un problema en el servidor de Umami
// no puede inyectar código en el sitio. Las visitas se envían a Umami, y esa dirección
// también está en la CSP (connect-src en nginx/snippets/security-headers.conf).
const UMAMI = 'https://analytics.kipudots.com';

export function initAnalytics() {
  const id = import.meta.env.VITE_UMAMI_ID;
  const sitio = import.meta.env.VITE_SITE_URL;
  // Respeta a quien pide no ser rastreado (Global Privacy Control; «No rastrear», más abajo).
  if (!id || !sitio || navigator.globalPrivacyControl) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = '/umami.js';
  script.dataset.hostUrl = UMAMI;
  script.dataset.websiteId = id;
  // Solo cuenta visitas en el dominio de VITE_SITE_URL.
  script.dataset.domains = new URL(sitio).hostname;
  script.dataset.doNotTrack = 'true';
  document.head.append(script);
}
