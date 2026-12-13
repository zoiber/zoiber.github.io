// Versiones ligeras (WebP) de las portadas. Las crea tools/generate-images.js en cada build.
export const ANCHOS = [720, 1200];

export const rutaPortada = (slug, ancho) => `/images/portadas/${slug}-${ancho}.webp`;

export const portada = (post, sizes) => ({
  src: rutaPortada(post.slug, 1200),
  srcSet: ANCHOS.map((ancho) => `${rutaPortada(post.slug, ancho)} ${ancho}w`).join(', '),
  sizes,
});

export const SIZES_LISTA = '(min-width: 1280px) 588px, (min-width: 768px) 46vw, 94vw';
export const SIZES_ARTICULO = '(min-width: 896px) 832px, 94vw';
