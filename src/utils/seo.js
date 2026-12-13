import { parseDate } from './frontmatter.js';

// Etiquetas <head> de una página: [elemento, atributos]. Una sola definición para la web
// (componente Seo) y para el HTML que genera el build, que es el que leen LinkedIn,
// WhatsApp o X al compartir un enlace, porque no ejecutan JavaScript.
export const etiquetas = (sitio, { path, title, ogTitle, description, image, type, date, noindex }) => {
  const absoluta = (ruta) => new URL(ruta, sitio).href;
  const lista = [['meta', { name: 'description', content: description }]];

  if (noindex) {
    lista.push(['meta', { name: 'robots', content: 'noindex' }]);
  } else {
    lista.push(['link', { rel: 'canonical', href: absoluta(path) }]);
    lista.push(['meta', { property: 'og:url', content: absoluta(path) }]);
  }

  lista.push(['meta', { property: 'og:type', content: type || 'website' }]);
  lista.push(['meta', { property: 'og:title', content: ogTitle || title }]);
  lista.push(['meta', { property: 'og:description', content: description }]);
  lista.push(['meta', { property: 'og:image', content: absoluta(image || '/og-image.jpg') }]);
  if (image) {
    lista.push(['meta', { property: 'og:image:alt', content: ogTitle || title }]);
  } else {
    lista.push(['meta', { property: 'og:image:width', content: '1200' }]);
    lista.push(['meta', { property: 'og:image:height', content: '630' }]);
    lista.push(['meta', { property: 'og:image:alt', content: 'Pablo Lucero, transformación digital industrial' }]);
  }
  if (parseDate(date)) {
    lista.push(['meta', { property: 'article:published_time', content: new Date(parseDate(date)).toISOString().slice(0, 10) }]);
  }
  return lista;
};
