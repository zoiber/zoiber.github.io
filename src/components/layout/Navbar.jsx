import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import FiltroTema from '@/components/FiltroTema';
import { useFiltrosBlog } from '@/utils/useFiltrosBlog';

const navLinks = [
  { id: 'inicio', label: 'Inicio', path: '/' },
  { id: 'blog', label: 'Blog', path: '/blog' },
  { id: 'acerca-de', label: 'Acerca de', path: '/acerca-de' },
  { id: 'contacto', label: 'Contacto', path: '/contacto' }
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activePath, setActivePath] = useState('/');
  const location = useLocation();
  const navigate = useNavigate();
  const { busqueda, cambiar } = useFiltrosBlog();
  const isBlog = location.pathname.startsWith('/blog');

  useEffect(() => {
    setActivePath(location.pathname);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleNavClick = (path) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-lg z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-gradient whitespace-nowrap">Pablo Lucero</Link>
            </motion.div>

            {/* El ancho mínimo va en este contenedor: framer-motion pone display en línea en el suyo
                y en el móvil el buscador empujaba el botón del menú fuera de la pantalla. */}
            <div className="hidden sm:block">
            <AnimatePresence>
              {isBlog && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="relative overflow-hidden"
                >
                  <div className="relative flex items-center bg-gray-100 rounded-full [&:has(:focus-visible)]:ring-2 ring-inset ring-amber-600">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} aria-hidden="true" />
                    <input
                      type="search"
                      aria-label="Buscar artículos"
                      placeholder="Buscar artículos..."
                      className="pl-10 pr-3 py-1.5 bg-transparent border-none rounded-full text-sm outline-none w-48 lg:w-52"
                      value={busqueda}
                      onChange={(e) => cambiar('q', e.target.value)}
                    />
                    <FiltroTema className="hidden lg:inline-flex text-sm border-l border-gray-300 pl-3 pr-4" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </div>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.path)}
                className={`nav-link ${activePath.startsWith(item.path) && item.path !== '/' || activePath === item.path ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="md:hidden"
            aria-label={isMenuOpen ? 'Cerrar el menú' : 'Abrir el menú'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="container-custom py-4">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.path)}
                  className="block w-full text-left py-2 nav-link"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
