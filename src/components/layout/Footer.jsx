import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, X, Rss } from 'lucide-react';

const Footer = () => {
  const gaActivo = Boolean(import.meta.env.VITE_GA_ID);

  return (
    <footer className="bg-gray-900 text-white section-padding">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-8 mb-8 text-center md:text-left">
          <div>
            <h2 className="text-2xl font-bold text-gradient mb-4">Pablo Lucero</h2>
            <p className="text-gray-400 mb-4">
              Conectando tecnología e industria: ideas, análisis y visión.
            </p>
          </div>

          <nav aria-label="Navegación del pie">
            <h2 className="text-lg font-semibold mb-4">Navegación</h2>
            <ul className="space-y-2">
              <li><Link to="/" className="footer-link">Inicio</Link></li>
              <li><Link to="/blog" className="footer-link">Blog</Link></li>
              <li><Link to="/acerca-de" className="footer-link">Acerca de</Link></li>
              <li><Link to="/contacto" className="footer-link">Contacto</Link></li>
            </ul>
          </nav>

          <div>
            <h2 className="text-lg font-semibold mb-4">Conecta</h2>
            <div className="flex space-x-4 justify-center md:justify-start">
              <a href="https://www.linkedin.com/in/pablo-lucero-ec/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn de Pablo Lucero"><Linkedin size={20} aria-hidden="true" /></a>
              <a href="https://x.com/PabloLuceroEC" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Perfil de Pablo Lucero en X"><X size={20} aria-hidden="true" /></a>
              <Link to="/blog" className="social-icon" aria-label="Últimas publicaciones del blog"><Rss size={20} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 space-y-3">
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link to="/privacidad" className="footer-link">Política de privacidad</Link>
            <Link to="/terminos" className="footer-link">Términos y condiciones</Link>
            {gaActivo && (
              <button type="button" data-cookie-settings className="footer-link">Preferencias de cookies</button>
            )}
          </nav>
          <p>&copy; {new Date().getFullYear()} Pablo Lucero. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
