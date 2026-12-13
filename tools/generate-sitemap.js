#!/usr/bin/env node
// Genera public/sitemap.xml y public/llms.txt en cada build: páginas fijas + artículos.
import fs from 'node:fs';
import { paginas } from '../src/data/paginas.js';
import { parseDate } from '../src/utils/frontmatter.js';
import { readPosts, SITIO } from './posts.js';

const posts = readPosts();
const url = (ruta) => new URL(ruta, SITIO).href;
const fecha = (p) => new Date(parseDate(p.date)).toISOString().slice(0, 10);

const entradas = [
  ...Object.keys(paginas).map((ruta) => `  <url><loc>${url(ruta)}</loc></url>`),
  ...posts.map((p) => `  <url><loc>${url(`/blog/${p.slug}`)}</loc>${parseDate(p.date) ? `<lastmod>${fecha(p)}</lastmod>` : ''}</url>`),
];
fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entradas.join('\n')}
</urlset>
`);

fs.writeFileSync('public/llms.txt', `# Pablo Lucero

> ${paginas['/'].description}

## Páginas
${Object.entries(paginas).map(([ruta, p]) => `- [${p.title}](${url(ruta)}): ${p.description}`).join('\n')}

## Artículos
${posts.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${p.excerpt}`).join('\n')}
`);
console.log(`sitemap.xml: ${entradas.length} URLs`);
