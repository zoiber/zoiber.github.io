// Lectura de los artículos (cabecera + Markdown). Sin dependencias del navegador ni de
// Vite: la usan tanto la web como las herramientas del build (tools/).

const MONTHS = { jan: 0, ene: 0, feb: 1, mar: 2, apr: 3, abr: 3, may: 4, jun: 5, jul: 6, aug: 7, ago: 7, sep: 8, set: 8, oct: 9, nov: 10, dec: 11, dic: 11 };

// Interpreta "DD-Mon-AAAA" (p. ej. 14-Sep-2026) y "AAAA-MM-DD". Devuelve milisegundos UTC, o 0.
export const parseDate = (value) => {
  if (!value) return 0;
  const text = String(value).trim();
  let m = text.match(/^(\d{1,2})[-\s/]([A-Za-zÁÉÍÓÚáéíóú]{3})[A-Za-z.]*[-\s/](\d{4})$/);
  if (m) {
    const month = MONTHS[m[2].toLowerCase()];
    if (month !== undefined) return Date.UTC(Number(m[3]), month, Number(m[1]));
  }
  m = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const parsed = Date.parse(text);
  return Number.isNaN(parsed) ? 0 : parsed;
};

// Separa la cabecera (clave: valor) del contenido.
export const parsePost = (raw, filename) => {
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data = {};
  let content = raw;

  if (fm) {
    content = raw.slice(fm[0].length).trim();
    fm[1].split('\n').forEach((line) => {
      const [key, ...valueParts] = line.split(':');
      if (key && valueParts.length > 0) {
        data[key.trim()] = valueParts.join(':').trim().replace(/^"(.*)"$/, '$1');
      }
    });
  }

  const slug = data.id || filename;
  return { ...data, content, filename, id: slug, slug };
};

// Fecha descendente; a igual fecha, primero el artículo con mayor numeración de archivo.
export const sortPosts = (posts) => [...posts].sort((a, b) => {
  const diff = parseDate(b.date) - parseDate(a.date);
  return diff !== 0 ? diff : b.filename.localeCompare(a.filename);
});
