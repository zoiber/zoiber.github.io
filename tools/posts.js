// Lee los artículos del disco para las herramientas del build y el plugin de Vite.
import fs from 'node:fs';
import path from 'node:path';
import { parsePost, sortPosts } from '../src/utils/frontmatter.js';

export const DIR_POSTS = path.resolve('src/data/posts');
export const SITIO = process.env.VITE_SITE_URL || 'https://pablolucero.me';

export function readPosts() {
  const posts = fs.readdirSync(DIR_POSTS)
    .filter((f) => f.endsWith('.md'))
    .map((f) => parsePost(fs.readFileSync(path.join(DIR_POSTS, f), 'utf8'), f.replace(/\.md$/, '')));

  const vistos = new Set();
  for (const p of posts) {
    // El slug acaba siendo un nombre de archivo y una URL.
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) throw new Error(`${p.filename}: id no válido "${p.slug}"`);
    if (vistos.has(p.slug)) throw new Error(`${p.filename}: id repetido "${p.slug}"`);
    for (const campo of ['title', 'date', 'excerpt', 'image']) {
      if (!p[campo]) throw new Error(`${p.filename}: falta "${campo}" en la cabecera`);
    }
    if (!/^\/images\/(?:[\w-]+\/)*[\w-]+\.(?:jpe?g|png|webp)$/.test(p.image)) throw new Error(`${p.filename}: imagen no válida "${p.image}"`);
    vistos.add(p.slug);
  }
  return sortPosts(posts);
}
