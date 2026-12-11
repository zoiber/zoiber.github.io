#!/usr/bin/env node
// Falla el build si una variable VITE_* (pública) contiene una clave secreta.
// Caso principal: confundir la clave "service_role" de Supabase con la "anon".
const clave = process.env.VITE_SUPABASE_ANON_KEY || '';
if (clave) {
  let rol = '';
  try {
    const carga = JSON.parse(Buffer.from(clave.split('.')[1], 'base64url').toString('utf8'));
    rol = carga.role || '';
  } catch {
    // Las claves nuevas (sb_publishable_...) no son JWT.
    if (clave.startsWith('sb_secret_')) rol = 'secret';
    else if (clave.startsWith('sb_publishable_')) rol = 'anon';
  }
  if (rol !== 'anon') {
    console.error(`VITE_SUPABASE_ANON_KEY no es una clave pública (rol: "${rol || 'desconocido'}"). Usa la clave anon/publishable.`);
    process.exit(1);
  }
}
console.log('check-env: OK');
