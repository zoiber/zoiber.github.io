import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <>
    <Helmet>
      <title>Página no encontrada - Pablo Lucero</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <div className="section-padding pt-32 min-h-[70vh] flex items-center">
      <div className="container-custom max-w-3xl text-center">
        <p className="text-6xl font-bold text-gradient mb-4">404</p>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Página no encontrada</h1>
        <p className="text-lg text-gray-600 mb-8">La página que buscas no existe o ha cambiado de dirección.</p>
        <Link to="/" className="btn-primary inline-block">Volver al inicio</Link>
      </div>
    </div>
  </>
);

export default NotFoundPage;
