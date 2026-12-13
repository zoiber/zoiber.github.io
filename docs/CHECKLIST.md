# Checklist web de Kipudots

Todo sitio debe cumplirlo antes de pasar de staging a producción. El subagente `auditor-web` lo revisa en el repositorio de operación.

| # | Requisito | Cómo se cumple en esta plantilla | Cómo se comprueba |
|---|---|---|---|
| 1 | Política de privacidad | `privacidad.html`: sustituir por el texto legal del cliente | Enlace en el pie de todas las páginas |
| 2 | Términos y condiciones | `terminos.html`: sustituir por el texto del cliente | Enlace en el pie de todas las páginas |
| 3 | Sin secretos en el frontend | Solo variables `VITE_*` públicas; los secretos van en Coolify | 🤖 CI: búsqueda de patrones de claves en `dist/` |
| 4 | Forzar HTTPS | Coolify/Traefik redirige http→https y emite el certificado; nginx envía HSTS | `curl -I http://dominio` → 301/302 a https |
| 5 | Banner de cookies | No hace falta con Umami, que no usa cookies. **Es obligatorio** si el sitio añade algo que sí las use (Google Analytics, píxeles, vídeos o mapas incrustados), y nada de eso se carga antes de «Aceptar» | Abrir en incógnito: sin cookies (DevTools → Application) ni peticiones a terceros (salvo `analytics.kipudots.com`) |
| 6 | Meta título y descripción | `<title>` y `<meta name="description">` únicos por página | 🤖 Lighthouse SEO |
| 7 | Imagen Open Graph | `public/og-image.png` 1200×630 y etiquetas `og:` | Probar con un validador de Open Graph |
| 8 | Favicon | `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | 🤖 Pruebas de humo |
| 9 | Sitemap y robots.txt | `public/sitemap.xml` y `public/robots.txt`: poner el dominio real | 🤖 Pruebas de humo (existen) |
| 10 | Texto ALT | `alt` descriptivo en cada `<img>` (vacío solo si es decorativa) | 🤖 Lighthouse accesibilidad |
| 11 | Imágenes comprimidas | WebP/AVIF, tamaño adecuado, `width`/`height` y `loading="lazy"` | 🤖 CI: ninguna imagen de más de 300 KB |
| 12 | Velocidad de carga | Build de Vite, caché larga en `/assets`, gzip | 🤖 Lighthouse rendimiento ≥ 90 (aviso) |
| 13 | Contraste de colores | Variables de color en `src/main.css` con contraste AA | 🤖 Lighthouse accesibilidad ≥ 90 |
| 14 | Funciona en móvil | Diseño fluido, `viewport` y tamaños táctiles | Probar en un teléfono real y en la vista móvil del navegador |
| 15 | Página 404 personalizada | `404.html` (modo static) o ruta 404 del router (modo spa) | 🤖 Pruebas de humo |
| 16 | Sin enlaces rotos | — | 🤖 CI con lychee |
| 17 | Validación de formularios | Atributos HTML (`required`, `type="email"`...) y validación en el servidor del formulario | Enviar el formulario vacío o con datos erróneos |
| 18 | Protección contra spam | Campo trampa (honeypot) y/o Cloudflare Turnstile en el servicio que recibe el formulario | Revisar la configuración del servicio de formularios |
| 19 | Analytics | Umami: `VITE_UMAMI_ID` como Build Variable en Coolify, **solo en producción** (en staging, vacía) | Entrar al sitio y ver la visita en el panel de Umami |
| 20 | Un único CTA claro | Un solo botón principal (`.cta`) por página | Revisión visual |
