#!/usr/bin/env node
// Después de `vite build`: crea un HTML por página con su propio título, descripción e
// imagen (dist/blog.html, dist/blog/<artículo>.html...) y dist/404.html. nginx sirve esos
// archivos y responde 404 a lo demás (nginx/spa.conf).
import fs from 'node:fs';
import path from 'node:path';
import { noEncontrada, paginaDePost, paginas } from '../src/data/paginas.js';
import { portada, SIZES_ARTICULO, SIZES_LISTA } from '../src/utils/portada.js';
import { etiquetas } from '../src/utils/seo.js';
import { readPosts, SITIO } from './posts.js';

const DIST = path.resolve('dist');
const BLOQUE = /<!-- seo -->[\s\S]*?<!-- \/seo -->/;
const plantilla = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
if (!BLOQUE.test(plantilla)) throw new Error('index.html no tiene el bloque <!-- seo --> ... <!-- /seo -->');

const escapar = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Adelanta la descarga de la primera imagen visible, sin esperar al JavaScript.
const precarga = (post, sizes) => {
  const p = portada(post, sizes);
  return `<link rel="preload" as="image" type="image/webp" imagesrcset="${p.srcSet}" imagesizes="${p.sizes}" fetchpriority="high" />`;
};
// JS de la página de artículo y del texto (markdown): se descargan a la vez que el principal.
const trozo = (nombre) => {
  const archivo = fs.readdirSync(path.join(DIST, 'assets')).find((f) => new RegExp(`^${nombre}-.*\\.js$`).test(f));
  if (!archivo) throw new Error(`No se encuentra ${nombre}-*.js en dist/assets`);
  return `<link rel="modulepreload" crossorigin href="/assets/${archivo}" />`;
};
const lectores = [trozo('BlogPostPage'), trozo('ContenidoPost')];

function escribir(archivo, pagina, extra = []) {
  // data-react-helmet: así la web sustituye estas etiquetas al navegar, en vez de duplicarlas.
  const lineas = [
    `<title>${escapar(pagina.title)}</title>`,
    ...etiquetas(SITIO, pagina).map(([tag, atributos]) => `<${tag} data-react-helmet="true" ${Object.entries(atributos).map(([k, v]) => `${k}="${escapar(v)}"`).join(' ')} />`),
    ...extra,
  ];
  const destino = path.join(DIST, archivo);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, plantilla.replace(BLOQUE, () => lineas.join('\n\t')));
}

const posts = readPosts();
for (const [ruta, pagina] of Object.entries(paginas)) {
  escribir(ruta === '/' ? 'index.html' : `${ruta.slice(1)}.html`, { ...pagina, path: ruta }, ruta === '/blog' ? [precarga(posts[0], SIZES_LISTA)] : []);
}
for (const post of posts) {
  const pagina = paginaDePost(post);
  escribir(`${pagina.path.slice(1)}.html`, pagina, [
    precarga(post, SIZES_ARTICULO),
    ...lectores,
  ]);
}
escribir('404.html', noEncontrada);
console.log(`HTML: ${Object.keys(paginas).length} páginas, ${posts.length} artículos y 404`);
