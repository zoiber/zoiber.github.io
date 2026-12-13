import React from 'react';
import { Link } from 'react-router-dom';
import LegalPage from '@/components/layout/LegalPage';

const PrivacyPage = () => (
  <LegalPage
    title="Política de privacidad"
    path="/privacidad"
  >
    <p className="text-sm text-gray-500 mb-8">Última actualización: diciembre de 2026.</p>

    <h2>Responsable</h2>
    <p>Pablo Lucero, titular de pablolucero.me. Contacto: <a href="mailto:info@pablolucero.me">info@pablolucero.me</a>.</p>

    <h2>Qué datos se recogen y para qué</h2>
    <ul>
      <li><strong>Contacto por correo:</strong> los datos que incluyas en tu mensaje, para responderte.</li>
      <li><strong>Estadísticas de visitas:</strong> dirección de las páginas que visitas, fecha y hora, sitio desde el que llegas, tipo de dispositivo, sistema operativo, navegador, tamaño de pantalla, idioma y ubicación aproximada (país, región y ciudad). Sirven para saber qué contenidos interesan y mejorar el sitio.</li>
      <li><strong>Registros técnicos del servidor:</strong> dirección IP, página solicitada y navegador, para mantener el sitio seguro y resolver fallos.</li>
    </ul>
    <p>Las estadísticas y los registros técnicos se basan en el interés legítimo de conocer el uso del sitio, mejorarlo y protegerlo.</p>

    <h2>Cómo funcionan las estadísticas</h2>
    <p>
      Usamos un programa de estadísticas instalado en nuestro propio servidor: los datos no se envían a redes publicitarias ni a servicios de analítica de terceros.
      Tu dirección IP se usa en el momento de la visita para estimar la ubicación y calcular un identificador que cambia cada mes,
      pero no se guarda en las estadísticas. Ese identificador no contiene tu nombre ni tu correo.
    </p>

    <h2>Proveedores que tratan los datos</h2>
    <ul>
      <li><strong>Proveedor de alojamiento:</strong> servidor, en Estados Unidos, donde se alojan el sitio y sus estadísticas.</li>
      <li><strong>Proveedor de correo:</strong> buzón de info@pablolucero.me.</li>
    </ul>
    <p>Estos proveedores pueden tratar los datos fuera de Ecuador, con las garantías que ofrecen en sus condiciones. Si quieres saber quiénes son, escríbenos y te lo diremos.</p>

    <h2>Cookies</h2>
    <p>Este sitio no usa cookies ni guarda información en tu navegador para seguirte. Por eso no verás un aviso de cookies.</p>

    <h2>Cuánto tiempo se conservan</h2>
    <ul>
      <li><strong>Correos:</strong> el tiempo necesario para atender tu consulta.</li>
      <li><strong>Estadísticas:</strong> sin límite de tiempo, para poder comparar la evolución del sitio a lo largo de los años.</li>
      <li><strong>Registros técnicos:</strong> no tienen un plazo fijo; los más antiguos se borran de forma automática a medida que se generan otros nuevos.</li>
    </ul>

    <h2>Tus derechos</h2>
    <p>
      Puedes pedir acceso, rectificación, eliminación, oposición o portabilidad de tus datos escribiendo a
      {' '}<a href="mailto:info@pablolucero.me">info@pablolucero.me</a>, conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador.
    </p>
    <p>
      Las estadísticas no nos permiten saber qué visitas son tuyas, así que normalmente no podremos localizarlas.
      Si tu navegador ofrece «No rastrear» (Do Not Track) o «Global Privacy Control» y lo activas, tu visita no se contará en las estadísticas.
    </p>
    <p>También puedes presentar un reclamo ante la Superintendencia de Protección de Datos Personales.</p>

    <p className="mt-8"><Link to="/terminos">Ver los términos y condiciones</Link></p>
  </LegalPage>
);

export default PrivacyPage;
