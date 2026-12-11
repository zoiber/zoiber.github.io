import React from 'react';
import { Helmet } from 'react-helmet';

// Contenedor común para las páginas legales.
const LegalPage = ({ title, description, path, children }) => (
  <>
    <Helmet>
      <title>{`${title} - Pablo Lucero`}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={`https://pablolucero.me${path}`} />
    </Helmet>
    <div className="section-padding pt-32">
      <div className="container-custom max-w-3xl legal-content">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">{title}</h1>
        {children}
      </div>
    </div>
  </>
);

export default LegalPage;
