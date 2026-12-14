import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { buscarTema } from './temas';

// Búsqueda y tema viven en la dirección (/blog?tema=ia&q=...): los comparten el menú y la
// lista, y se conservan al volver atrás desde un artículo.
export const useFiltrosBlog = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const cambiar = (clave, valor) => {
    const nuevos = new URLSearchParams(params);
    if (valor) nuevos.set(clave, valor); else nuevos.delete(clave);
    // Desde un artículo lleva a la lista; en la lista no añade una entrada por cada letra.
    navigate({ pathname: '/blog', search: nuevos.toString() }, { replace: pathname === '/blog' });
    window.scrollTo(0, 0);
  };

  return { busqueda: params.get('q') || '', tema: buscarTema(params.get('tema')), cambiar };
};
