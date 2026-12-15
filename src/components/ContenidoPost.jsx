import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import MarkdownTable from '@/components/MarkdownTable';

// Texto de un artículo. Va en su propio archivo JS, que se carga aparte: las librerías de
// markdown pesan ~300 KB y así el título y la portada se pintan sin esperarlas.

// HTML permitido dentro del markdown de los posts: el por defecto (sin scripts ni
// manejadores) más <figure>/<figcaption> y la clase de <figure>.
const esquemaPosts = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames || []), 'figure', 'figcaption'],
  attributes: {
    ...defaultSchema.attributes,
    figure: [['className', 'diagrama']],
  },
};

const componentes = {
  table: MarkdownTable,
  img: ({ node, ...props }) => <img {...props} loading="lazy" decoding="async" />,
};

const ContenidoPost = ({ texto }) => (
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    rehypePlugins={[rehypeRaw, [rehypeSanitize, esquemaPosts]]}
    components={componentes}
  >
    {texto}
  </ReactMarkdown>
);

export default ContenidoPost;
