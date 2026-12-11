#!/usr/bin/env node
// Falla el build si alguna variable VITE_* (pública: acaba en el navegador) parece un secreto.
const PATRONES = [
  [/^sb_secret_/, 'clave secreta de Supabase'],
  [/sk_(live|test)_|rk_live_/, 'clave secreta de Stripe'],
  [/sk-(proj|ant)-/, 'clave de API de OpenAI/Anthropic'],
  [/AKIA[0-9A-Z]{16}/, 'clave de AWS'],
  [/ghp_|github_pat_/, 'token de GitHub'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY/, 'clave privada'],
];

function rolJwt(valor) {
  const partes = valor.split('.');
  if (partes.length !== 3) return null;
  try {
    return JSON.parse(Buffer.from(partes[1], 'base64url').toString('utf8')).role ?? null;
  } catch {
    return null;
  }
}

let fallos = 0;
for (const [nombre, valor] of Object.entries(process.env)) {
  if (!nombre.startsWith('VITE_') || !valor) continue;
  for (const [re, tipo] of PATRONES) {
    if (re.test(valor)) { console.error(`${nombre}: parece una ${tipo}. No la pongas en una variable VITE_*.`); fallos++; }
  }
  const rol = rolJwt(valor);
  if (rol && rol !== 'anon') { console.error(`${nombre}: JWT con rol "${rol}" (solo se admite "anon").`); fallos++; }
}
const ga = process.env.VITE_GA_ID;
if (ga && !/^G-[A-Z0-9]{4,12}$/.test(ga)) { console.error(`VITE_GA_ID no tiene formato G-XXXXXXX.`); fallos++; }
if (fallos) process.exit(1);
console.log('check-env: OK');
