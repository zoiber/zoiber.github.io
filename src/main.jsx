import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
// Fuente Inter alojada en el propio sitio (sin peticiones a Google Fonts; solo alfabeto latino).
import '@fontsource/inter/latin-300.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import '@/index.css';
import { initCookieConsent } from '@/lib/cookies';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Aviso de cookies y Analytics (solo si VITE_GA_ID existe y el visitante acepta).
initCookieConsent();
