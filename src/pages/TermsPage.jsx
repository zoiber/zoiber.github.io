import React from 'react';
import { Link } from 'react-router-dom';
import LegalPage from '@/components/layout/LegalPage';

// BORRADOR preparado durante la adaptación a Kipudots: Pablo debe revisarlo antes de producción.
const TermsPage = () => (
  <LegalPage
    title="Términos y condiciones"
    description="Condiciones de uso de pablolucero.me: contenido, propiedad intelectual, comentarios y responsabilidad."
    path="/terminos"
  >
    <p className="text-sm text-gray-500 mb-8">Última actualización: diciembre de 2026.</p>

    <h2>Titular</h2>
    <p>Este sitio pertenece a Pablo Lucero. Contacto: <a href="mailto:info@pablolucero.me">info@pablolucero.me</a>.</p>

    <h2>Contenido</h2>
    <p>Los artículos y recursos tienen carácter informativo y reflejan la opinión del autor. No sustituyen el asesoramiento profesional para un caso concreto.</p>

    <h2>Propiedad intelectual</h2>
    <p>Los textos y materiales propios pertenecen a Pablo Lucero. Puedes citarlos con enlace a la fuente. Las imágenes de terceros pertenecen a sus autores, indicados cuando corresponde.</p>

    <h2>Comentarios</h2>
    <p>Los comentarios se moderan antes de publicarse. No se publicarán mensajes ofensivos, publicitarios o ajenos al tema. Al comentar, aceptas que tu nombre y tu comentario se muestren públicamente.</p>

    <h2>Enlaces externos</h2>
    <p>El sitio enlaza a páginas de terceros, sobre cuyo contenido el titular no tiene control.</p>

    <h2>Ley aplicable</h2>
    <p>Estas condiciones se rigen por la legislación de la República del Ecuador.</p>

    <p className="mt-8"><Link to="/privacidad">Ver la política de privacidad</Link></p>
  </LegalPage>
);

export default TermsPage;
