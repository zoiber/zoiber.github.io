// Google Analytics 4, solo tras el consentimiento. El ID es público (VITE_GA_ID).
// Si se activa, añadir en nginx/snippets/security-headers.conf (CSP):
//   script-src  https://www.googletagmanager.com
//   connect-src https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com
//   img-src     https://*.google-analytics.com https://www.googletagmanager.com
let cargada = false;

export function loadAnalytics() {
  const id = import.meta.env.VITE_GA_ID;
  if (!id || cargada) return;
  cargada = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id);
}
