import React from 'react';
import { Link } from 'react-router-dom';
import LegalPage from '@/components/layout/LegalPage';

// BORRADOR preparado durante la adaptación a Kipudots: Pablo debe revisarlo antes de producción.
const PrivacyPage = () => (
  <LegalPage
    title="Política de privacidad"
    description="Cómo trata Pablo Lucero los datos personales de quienes visitan pablolucero.me, se suscriben al boletín o dejan comentarios."
    path="/privacidad"
  >
    <p className="text-sm text-gray-500 mb-8">Última actualización: diciembre de 2026.</p>

    <h2>Responsable</h2>
    <p>Pablo Lucero, titular de pablolucero.me. Contacto: <a href="mailto:info@pablolucero.me">info@pablolucero.me</a>.</p>

    <h2>Qué datos se recogen y para qué</h2>
    <ul>
      <li><strong>Boletín:</strong> tu correo electrónico, para enviarte las nuevas publicaciones. Base: tu consentimiento al suscribirte.</li>
      <li><strong>Comentarios del blog:</strong> nombre, correo y comentario. El correo no se publica; sirve para moderar y, si hace falta, responderte. Los comentarios se publican solo tras ser aprobados.</li>
      <li><strong>Contacto por correo:</strong> los datos que incluyas en tu mensaje, para responderte.</li>
      <li><strong>Analítica (solo si la aceptas):</strong> Google Analytics 4 recoge datos de uso anónimos o seudónimos (páginas vistas, dispositivo, país aproximado) para saber qué contenidos interesan.</li>
    </ul>

    <h2>Proveedores que tratan los datos</h2>
    <ul>
      <li><strong>Supabase</strong>: base de datos del boletín y los comentarios.</li>
      <li><strong>Google</strong>: Analytics, solo con tu consentimiento, y las fuentes tipográficas (Google Fonts), que reciben tu dirección IP al cargar la página.</li>
      <li><strong>Contabo</strong>: servidor donde se aloja el sitio.</li>
    </ul>
    <p>Algunos de estos proveedores pueden tratar datos fuera de Ecuador, con las garantías que ofrecen en sus condiciones.</p>

    <h2>Cookies y almacenamiento local</h2>
    <p>
      El sitio guarda en tu navegador tu elección sobre las cookies. Las cookies de Google Analytics (<code>_ga</code>, <code>_ga_*</code>)
      solo se crean si las aceptas en el aviso. Puedes cambiar de opinión en cualquier momento con «Preferencias de cookies», al pie de la página.
    </p>

    <h2>Cuánto tiempo se conservan</h2>
    <p>El correo del boletín, hasta que te des de baja. Los comentarios, mientras el artículo esté publicado o hasta que pidas su eliminación. Los datos de analítica, según la retención configurada en Google Analytics (14 meses como máximo).</p>

    <h2>Tus derechos</h2>
    <p>
      Puedes pedir acceso, rectificación, eliminación, oposición o portabilidad de tus datos, y retirar tu consentimiento, escribiendo a
      {' '}<a href="mailto:info@pablolucero.me">info@pablolucero.me</a>, conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador.
    </p>

    <p className="mt-8"><Link to="/terminos">Ver los términos y condiciones</Link></p>
  </LegalPage>
);

export default PrivacyPage;
