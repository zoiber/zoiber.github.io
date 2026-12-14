import React from 'react';
import { ChevronDown } from 'lucide-react';
import { temas } from '@/utils/temas';
import { useFiltrosBlog } from '@/utils/useFiltrosBlog';

// El <select> nativo queda invisible sobre el texto: así el ancho se ajusta al tema elegido
// y siguen funcionando el teclado, el lector de pantalla y el selector propio del móvil.
const FiltroTema = ({ className = '' }) => {
  const { tema, cambiar } = useFiltrosBlog();

  return (
    <div className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded [&:has(:focus-visible)]:text-amber-800 [&:has(:focus-visible)]:underline font-medium text-gray-700 hover:text-gray-900 ${className}`}>
      <span aria-hidden="true">{tema ? tema.nombre : 'Todos'}</span>
      <ChevronDown size={16} aria-hidden="true" />
      <select
        aria-label="Filtrar por tema"
        value={tema ? tema.slug : ''}
        onChange={(e) => cambiar('tema', e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-base text-gray-900"
      >
        <option value="">Todos</option>
        {temas.map(({ slug, nombre }) => <option key={slug} value={slug}>{nombre}</option>)}
      </select>
    </div>
  );
};

export default FiltroTema;
