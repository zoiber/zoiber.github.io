import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';
import { initCookieConsent } from '@/lib/cookies';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Aviso de cookies y Analytics (solo si VITE_GA_ID existe y el visitante acepta).
initCookieConsent();
