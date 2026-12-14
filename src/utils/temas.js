// Temas del filtro del blog, del que tiene más artículos al que menos. Salen solos de los
// artículos: una categoría nueva aparece con su nombre completo si no tiene uno corto aquí.
import { getAllPosts } from './blogLoader';

const NOMBRES_CORTOS = {
  'Transformación Digital Industrial': 'Transformación',
  'Arquitectura Industrial': 'Arquitectura',
  'Inteligencia Artificial': 'IA',
  'Ciberseguridad Industrial': 'Ciberseguridad',
  'Gestión de Proyectos': 'Proyectos',
  'Eventos e Industria 4.0': 'Eventos',
};

const aSlug = (texto) => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const cuenta = new Map();
getAllPosts().forEach(({ category }) => cuenta.set(category, (cuenta.get(category) || 0) + 1));

export const temas = [...cuenta]
  .sort((a, b) => b[1] - a[1])
  .map(([categoria]) => {
    const nombre = NOMBRES_CORTOS[categoria] || categoria;
    return { categoria, nombre, slug: aSlug(nombre) };
  });

export const buscarTema = (slug) => temas.find((tema) => tema.slug === slug);
