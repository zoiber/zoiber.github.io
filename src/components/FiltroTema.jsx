import React, { useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { temas, totalArticulos } from '@/utils/temas';
import { useFiltrosBlog } from '@/utils/useFiltrosBlog';

const opciones = [{ slug: '', nombre: 'Todos', cantidad: totalArticulos }, ...temas];

// Lista propia en vez de <select>, cuyo desplegable dibuja el navegador y no admite estilos.
// Sigue el patrón "select-only combobox" de WAI-ARIA: el foco se queda siempre en el botón.
const FiltroTema = ({ className = '', etiqueta }) => {
  const { tema, cambiar } = useFiltrosBlog();
  const [abierto, setAbierto] = useState(false);
  const [activa, setActiva] = useState(0);
  const boton = useRef(null);
  const id = useId();
  const elegida = tema ? opciones.indexOf(tema) : 0;

  const abrir = () => {
    setActiva(elegida);
    setAbierto(true);
    boton.current.focus(); // Safari no da el foco al pulsar un botón
  };

  const elegir = (indice) => {
    setAbierto(false);
    if (indice !== elegida) cambiar('tema', opciones[indice].slug);
  };

  const alPulsarTecla = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const ultima = opciones.length - 1;
    const mover = {
      ArrowDown: Math.min(activa + 1, ultima), ArrowUp: Math.max(activa - 1, 0), Home: 0, End: ultima,
    }[e.key];

    if (!abierto) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); abrir(); }
    } else if (mover !== undefined) {
      e.preventDefault();
      setActiva(mover);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      elegir(activa);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setAbierto(false);
    } else if (e.key.length === 1) {
      const letra = e.key.toLowerCase();
      const orden = [...opciones.keys()].map((i) => (activa + 1 + i) % opciones.length);
      const hallada = orden.find((i) => opciones[i].nombre.toLowerCase().startsWith(letra));
      if (hallada !== undefined) setActiva(hallada);
    }
  };

  return (
    <div className={`relative text-gray-700 ${className}`}>
      <button
        ref={boton}
        type="button"
        role="combobox"
        aria-label={`Filtrar por tema: ${opciones[elegida].nombre}`}
        aria-haspopup="listbox"
        aria-expanded={abierto}
        aria-controls={`${id}-lista`}
        aria-activedescendant={abierto ? `${id}-${activa}` : undefined}
        onClick={() => (abierto ? setAbierto(false) : abrir())}
        onKeyDown={alPulsarTecla}
        onBlur={() => setAbierto(false)}
        className="inline-flex items-center gap-1 whitespace-nowrap rounded py-1 outline-none hover:text-gray-900 focus-visible:underline underline-offset-4"
      >
        {etiqueta && <span className="text-gray-500">{etiqueta}</span>}
        <span className={etiqueta ? 'font-bold text-gray-900' : 'font-medium'}>{opciones[elegida].nombre}</span>
        <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${abierto ? 'rotate-180' : ''}`} />
      </button>

      <ul
        id={`${id}-lista`}
        role="listbox"
        aria-label="Temas"
        hidden={!abierto}
        className="absolute left-0 top-full z-20 mt-2 w-60 rounded-xl border border-gray-200 bg-white p-1.5 text-[15px] shadow-xl"
      >
        {opciones.map(({ slug, nombre, cantidad }, i) => (
          <li
            key={slug}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === elegida}
            aria-label={`${nombre}, ${cantidad} ${cantidad === 1 ? 'artículo' : 'artículos'}`}
            onMouseDown={(e) => e.preventDefault()}
            onMouseEnter={() => setActiva(i)}
            onClick={() => elegir(i)}
            className={`flex cursor-pointer items-center justify-between rounded-[8px] px-3 py-2 ${i === elegida ? 'bg-amber-100 font-bold text-gray-900' : ''} ${i === activa && i !== elegida ? 'bg-gray-100' : ''}`}
          >
            <span>{nombre}</span>
            <span className="text-[13px] font-medium text-gray-600">{cantidad}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FiltroTema;
