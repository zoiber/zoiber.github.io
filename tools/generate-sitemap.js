#!/usr/bin/env node
// Genera public/sitemap.xml en cada build: páginas fijas + artículos del blog.
import fs from 'node:fs';
import path from 'node:path';

const SITE = (process.env.VITE_SITE_URL || 'https://pablolucero.me').replace(/\/$/, '');
const raiz = process.cwd();

const fijas = ['/', '/blog', '/acerca-de', '/contacto', '/privacidad', '/terminos'];

const dirPosts = path.join(raiz, 'src/data/posts');
const posts = fs.readdirSync(dirPosts)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    // Solo se necesita el id del front matter; algunos títulos no son YAML estricto.
    const texto = fs.readFileSync(path.join(dirPosts, f), 'utf8');
    const id = texto.match(/^---[\s\S]*?^id:\s*["']?([^"'\r\n]+)["']?\s*$/m)?.[1]?.trim();
    return `/blog/${id || f.replace(/\.md$/, '')}`;
  });

const urls = [...fijas, ...posts];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(raiz, 'public/sitemap.xml'), xml);
console.log(`sitemap.xml: ${urls.length} URLs`);
