// Aviso de cookies: la analítica solo se carga si el visitante la acepta.
// La elección se guarda en localStorage (no se crean cookies propias).
import { loadAnalytics } from '@/lib/analytics';

const CLAVE = 'kipudots-consent-v1';

function leer() {
  try { return localStorage.getItem(CLAVE); } catch { return null; }
}

function guardar(valor) {
  try { localStorage.setItem(CLAVE, valor); } catch { /* modo privado: no se recuerda */ }
}

// Retirar el consentimiento debe ser tan efectivo como darlo: se desactiva GA
// y se borran sus cookies (_ga, _ga_*, _gid).
function revocar() {
  const id = import.meta.env.VITE_GA_ID;
  if (id) window[`ga-disable-${id}`] = true;
  const base = location.hostname.replace(/^www\./, '');
  for (const c of document.cookie.split(';')) {
    const n = c.split('=')[0].trim();
    if (n === '_ga' || n.startsWith('_ga_') || n === '_gid') {
      for (const d of ['', `; domain=${location.hostname}`, `; domain=.${base}`]) {
        document.cookie = `${n}=; Max-Age=0; path=/${d}`;
      }
    }
  }
  if (window.gtag) location.reload();
}

function mostrarAviso() {
  if (document.querySelector('.cookie-banner')) return;
  const aviso = document.createElement('div');
  aviso.className = 'cookie-banner';
  aviso.setAttribute('role', 'dialog');
  aviso.setAttribute('aria-live', 'polite');
  aviso.setAttribute('aria-label', 'Aviso de cookies');
  // Texto fijo: NUNCA interpolar aquí datos de la URL o del usuario (XSS).
  aviso.innerHTML = `
    <p>Usamos cookies de analítica para entender cómo se usa el sitio, solo si las aceptas.
       Más información en la <a href="/privacidad">política de privacidad</a>.</p>
    <div class="acciones">
      <button type="button" data-accept>Aceptar</button>
      <button type="button" data-reject>Rechazar</button>
    </div>`;
  aviso.querySelector('[data-accept]').addEventListener('click', () => {
    guardar('accepted');
    aviso.remove();
    loadAnalytics();
  });
  aviso.querySelector('[data-reject]').addEventListener('click', () => {
    guardar('rejected');
    aviso.remove();
    revocar();
  });
  document.body.append(aviso);
}

export function initCookieConsent() {
  // Sin analítica configurada no hace falta pedir consentimiento.
  if (!import.meta.env.VITE_GA_ID) return;

  const estado = leer();
  if (estado === 'accepted') loadAnalytics();
  else if (estado !== 'rejected') mostrarAviso();

  // Delegación: el botón del pie lo pinta React después de esta llamada.
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cookie-settings]')) mostrarAviso();
  });
}
