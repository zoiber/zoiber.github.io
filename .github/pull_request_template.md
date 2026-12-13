## Qué cambia

<!-- Breve descripción del cambio. -->

## Checklist web de Kipudots

El CI comprueba automáticamente lo marcado con 🤖; el resto se revisa a mano. Detalle en `docs/CHECKLIST.md`.

- [ ] Política de privacidad actualizada
- [ ] Términos y condiciones
- [ ] 🤖 Sin claves, API keys ni secretos en el frontend
- [ ] Forzar HTTPS (Coolify/Traefik con certificado; HSTS en nginx)
- [ ] Banner de consentimiento de cookies (solo si el sitio usa cookies; Umami no las usa)
- [ ] Meta título y metadescripción en cada página
- [ ] Imagen Open Graph (1200×630)
- [ ] Favicon
- [ ] Sitemap y robots.txt con el dominio real
- [ ] Texto ALT en las imágenes
- [ ] 🤖 Imágenes comprimidas (máx. 300 KB)
- [ ] 🤖 Velocidad de carga comprobada (Lighthouse)
- [ ] 🤖 Contraste de colores correcto (Lighthouse accesibilidad)
- [ ] Funciona en móvil (probado en un teléfono real)
- [ ] 🤖 Página 404 personalizada
- [ ] 🤖 Sin enlaces rotos
- [ ] Validación de formularios
- [ ] Protección contra spam en formularios
- [ ] Analytics (Umami) configurado solo en producción
- [ ] Un único CTA claro por página
