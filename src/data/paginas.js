// Título y descripción de cada página fija. Los usan la web (componente Seo) y el build
// (tools/generate-html.js, sitemap y llms.txt): se cambian solo aquí.
export const paginas = {
  '/': {
    title: 'Pablo Lucero - Transformación digital industrial',
    description: 'Ideas, análisis y visión sobre transformación digital industrial, Industria 4.0, IIoT e integración IT/OT, por Pablo Lucero.',
  },
  '/blog': {
    title: 'Blog - Pablo Lucero | Transformación Digital Industrial',
    description: 'Tu punto de apoyo en el viaje hacia la transformación digital. Artículos y noticias sobre transformación digital industrial, Industria 4.0, IoT y automatización.',
  },
  '/acerca-de': {
    title: 'Acerca de - Pablo Lucero | Experto en Transformación Digital',
    description: 'Tu punto de apoyo en el viaje hacia la transformación digital. Conoce mi trayectoria, experiencia y especialización en transformación digital industrial, IIoT, ciberseguridad y más.',
  },
  '/contacto': {
    title: 'Contacto - Pablo Lucero | Hablemos de Transformación Digital',
    description: '¿Tienes algún proyecto en mente o te interesa conversar sobre transformación digital e industria 4.0? Estaré encantado de conectar.',
  },
  '/privacidad': {
    title: 'Política de privacidad - Pablo Lucero',
    description: 'Cómo trata Pablo Lucero los datos personales de quienes visitan pablolucero.me o le escriben.',
  },
  '/terminos': {
    title: 'Términos y condiciones - Pablo Lucero',
    description: 'Condiciones de uso de pablolucero.me: contenido, propiedad intelectual y responsabilidad.',
  },
};

export const noEncontrada = {
  title: 'Página no encontrada - Pablo Lucero',
  description: 'La página que buscas no existe o ha cambiado de dirección.',
  noindex: true,
};

export const paginaDePost = (post) => ({
  path: `/blog/${post.slug}`,
  title: `${post.title} - Pablo Lucero | Blog`,
  ogTitle: post.title,
  description: post.excerpt,
  image: post.image,
  type: 'article',
  date: post.date,
});
