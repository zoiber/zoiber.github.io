# Imágenes de los posts

Una carpeta por post, con el mismo nombre que su archivo en `src/data/posts/`.

| Carpeta | Post |
|---|---|
| `post-001-transformacion-digital/` | post-001-transformacion_digital_industrial_blog.md |
| `post-002-proyecto-transformacion-digital/` | post-002-proyecto-transformacion-digital.md |
| `post-003-modelo-purdue/` | post-003-modelo-purdue.md |
| `post-004-icc-2026-ignition-community-conference/` | post-004-icc-2026-ignition-community-conference.md |
| `post-005-mas-alla-de-los-pilotos-modelo-operativo-ia/` | post-005-mas-alla-de-los-pilotos-modelo-operativo-ia.md |
| `post-006-hablemos-sobre-ot/` | post-006-hablemos-sobre-ot.md |
| `post-007-unified-namespace/` | post-007-unified-namespace.md |
| `post-008-isa-95-explicado-con-una-fabrica/` | post-008-isa-95-explicado-con-una-fabrica.md |
| `post-009-convergencia-it-ot/` | post-009-convergencia-it-ot.md |
| `post-010-cuatro-presiones-digitalizacion/` | post-010-cuatro-presiones-digitalizacion.md |
| `post-011-tres-dominios-de-valor/` | post-011-tres-dominios-de-valor.md |
| `post-012-trazabilidad-automatizada/` | post-012-trazabilidad-automatizada.md |
| `post-013-irreversibilidad-en-planta/` | post-013-irreversibilidad-en-planta.md |
| `post-014-procesos-manufactura-infraestructura/` | post-014-procesos-manufactura-infraestructura.md |
| `post-015-cia-vs-siac/` | post-015-cia-vs-siac.md |
| `post-016-primero-no-explotar/` | post-016-primero-no-explotar.md |
| `post-017-roles-en-una-planta/` | post-017-roles-en-una-planta.md |
| `post-018-que-es-ot-perfiles/` | post-018-que-es-ot-perfiles.md |
| `post-019-it-no-es-google/` | post-019-it-no-es-google.md |
| `post-020-negocio-al-volante/` | post-020-negocio-al-volante.md |
| `post-021-it-en-la-sombra/` | post-021-it-en-la-sombra.md |
| `post-022-costo-parada-de-planta/` | post-022-costo-parada-de-planta.md |
| `post-023-primera-visita-a-planta/` | post-023-primera-visita-a-planta.md |
| `post-024-historia-it-ot/` | post-024-historia-it-ot.md |
| `post-025-integracion-vertical/` | post-025-integracion-vertical.md |
| `post-026-seguridad-por-oscuridad/` | post-026-seguridad-por-oscuridad.md |
| `post-027-wannacry-vs-stuxnet/` | post-027-wannacry-vs-stuxnet.md |
| `post-028-gemelo-fisico-y-digital/` | post-028-gemelo-fisico-y-digital.md |
| `post-029-limite-determinista/` | post-029-limite-determinista.md |

## Convenciones
- Nombres en minúsculas, sin espacios ni tildes: `01-portada.jpg`, `02-diagrama-purdue.png`.
- `00-portada.jpg` (o `.webp`): imagen del frontmatter (`image:`). Recomendado 1400 px de ancho.
- Formatos: `.webp` para fotos (con `sharp`, calidad ~78, máximo 1600 px de ancho), `.svg` o `.png` para diagramas. Idealmente < 150 KB por imagen; el CI rechaza las de más de 300 KB.
- Carpeta nueva para cada post: `post-00X-<slug>/`.

## Cómo usarlas
Vite sirve `public/` desde la raíz del sitio.

En el frontmatter:

```yaml
image: "/images/posts/post-004-icc-2026-ignition-community-conference/00-portada.jpg"
```

En el cuerpo, con su ancho y alto reales (en píxeles; en un SVG, los dos últimos números de `viewBox`). Así el navegador reserva el hueco y el texto no salta al cargar la imagen:

```html
<figure>
  <img width="1600" height="900" src="/images/posts/post-004-icc-2026-ignition-community-conference/01-ejemplo.webp" alt="Descripción de la imagen" />
  <figcaption>Pie de foto.</figcaption>
</figure>
```

## Título y descripción para Google
Google corta los títulos de más de ~60 caracteres y las descripciones de más de ~160. Si el título o el `excerpt` del artículo son más largos, añade en la cabecera una versión corta solo para buscadores; en la web y al compartir en redes se sigue viendo la completa:

```yaml
seoTitle: "Modelo Purdue explicado para ingenieros"
seoDescription: "Resumen de 160 caracteres como máximo."
```

El build avisa (`aviso post-…: título de N caracteres`) cuando falta alguno. La marca " | Pablo Lucero" se añade sola si cabe.
