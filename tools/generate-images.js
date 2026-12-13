#!/usr/bin/env node
// Crea public/images/portadas/*.webp a partir de la portada de cada artículo. No toca los
// originales, que se siguen usando al compartir en redes. Solo rehace lo que cambió.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { ANCHOS, rutaPortada } from '../src/utils/portada.js';
import { readPosts } from './posts.js';

const PUBLIC = path.resolve('public');
fs.mkdirSync(path.join(PUBLIC, 'images/portadas'), { recursive: true });

let nuevas = 0;
for (const post of readPosts()) {
  const origen = path.join(PUBLIC, post.image);
  if (!fs.existsSync(origen)) throw new Error(`${post.filename}: no existe la imagen ${post.image}`);
  for (const ancho of ANCHOS) {
    const destino = path.join(PUBLIC, rutaPortada(post.slug, ancho));
    if (fs.existsSync(destino) && fs.statSync(destino).mtimeMs >= fs.statSync(origen).mtimeMs) continue;
    await sharp(origen).resize({ width: ancho, withoutEnlargement: true }).webp({ quality: 74 }).toFile(destino);
    nuevas += 1;
  }
}
console.log(`portadas WebP: ${nuevas} creadas`);
