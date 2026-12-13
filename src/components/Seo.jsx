import React from 'react';
import { Helmet } from 'react-helmet';
import { etiquetas } from '@/utils/seo';

const SITIO = import.meta.env.VITE_SITE_URL || 'https://pablolucero.me';

// Recibe los datos de src/data/paginas.js (más `path` en las páginas fijas).
const Seo = (pagina) => (
  <Helmet>
    <title>{pagina.title}</title>
    {etiquetas(SITIO, pagina).map(([Etiqueta, atributos]) => (
      <Etiqueta key={atributos.property || atributos.name || atributos.rel} {...atributos} />
    ))}
  </Helmet>
);

export default Seo;
