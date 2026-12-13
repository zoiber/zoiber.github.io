import React from 'react';

// Pasa, por ejemplo, si se publica una versión nueva mientras alguien tiene la web abierta.
const LoadError = () => (
  <div className="section-padding pt-32 min-h-[70vh] flex flex-col items-center justify-center text-center">
    <h1 className="text-3xl font-bold mb-4">No se pudo cargar la página</h1>
    <p className="text-lg text-gray-600 mb-8">Revisa tu conexión y vuelve a intentarlo.</p>
    <button type="button" onClick={() => window.location.reload()} className="btn-primary">Volver a cargar</button>
  </div>
);

export default LoadError;
