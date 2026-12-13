import React from 'react';
import Seo from '@/components/Seo';
import { paginas } from '@/data/paginas';

// Contenedor común para las páginas legales.
const LegalPage = ({ title, path, children }) => (
  <>
    <Seo path={path} {...paginas[path]} />
    <div className="section-padding pt-32">
      <div className="container-custom max-w-3xl legal-content">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">{title}</h1>
        {children}
      </div>
    </div>
  </>
);

export default LegalPage;
