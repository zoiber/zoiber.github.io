import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft, Linkedin, X, Facebook } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import LoadError from '@/components/LoadError';
import MarkdownTable from '@/components/MarkdownTable';
import Seo from '@/components/Seo';
import { paginaDePost } from '@/data/paginas';
import NotFoundPage from '@/pages/NotFoundPage';
import { getPostBySlug, loadPostContent } from '../utils/blogLoader';
import { portada, SIZES_ARTICULO } from '../utils/portada';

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

const BlogPostPage = () => {
  const { postId } = useParams();
  const post = getPostBySlug(postId);
  const [content, setContent] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!post) return undefined;
    let vigente = true;
    setContent(null);
    setError(false);
    loadPostContent(post)
      .then((texto) => { if (vigente) setContent(texto); })
      .catch(() => { if (vigente) setError(true); });
    return () => { vigente = false; };
  }, [post]);

  const handleShare = (platform) => {
    const postUrl = window.location.href;
    const postTitle = post.title;
    const postExcerpt = post.excerpt;
    let shareUrl = '';

    switch (platform) {
      case 'X':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(postUrl)}&text=${encodeURIComponent(postTitle)}`;
        break;
      case 'LinkedIn':
        shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(postUrl)}&title=${encodeURIComponent(postTitle)}&summary=${encodeURIComponent(postExcerpt)}`;
        break;
      case 'Facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`;
        break;
      default:
        return;
    }

    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  if (!post) return <NotFoundPage />;
  if (error) return <LoadError />;

  return (
    <>
      <Seo {...paginaDePost(post)} />
      <div className="section-padding pt-32">
        <div className="container-custom max-w-4xl mx-auto">
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/blog" className="inline-flex items-center text-amber-700 font-semibold mb-8 hover:underline">
              <ArrowLeft size={18} className="mr-2" aria-hidden="true" />
              Volver al Blog
            </Link>

            <span className="font-semibold text-amber-800 bg-amber-100 py-1 px-3 rounded-full text-sm mb-4 inline-block">{post.category}</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>

            <div className="flex items-center text-gray-500 space-x-6 mb-8">
              <div className="flex items-center"><Calendar size={16} className="mr-2" /><span>{post.date}</span></div>
              <div className="flex items-center"><User size={16} className="mr-2" /><span>{post.author}</span></div>
            </div>

            <div className="aspect-video rounded-xl overflow-hidden mb-8 shadow-lg">
              <img {...portada(post, SIZES_ARTICULO)} alt="" className="w-full h-full object-cover" />
            </div>

            <div className="prose lg:prose-xl max-w-none text-gray-700">
              {content === null ? (
                <p role="status" className="py-12 text-center text-gray-500">Cargando el artículo…</p>
              ) : (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={[rehypeRaw, [rehypeSanitize, esquemaPosts]]}
                  components={componentes}
                >
                  {content}
                </ReactMarkdown>
              )}
            </div>

            <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="font-semibold">Compartir este artículo:</span>
              <div className="flex space-x-2">
                <button type="button" onClick={() => handleShare('X')} className="social-icon" aria-label="Compartir en X"><X size={20} aria-hidden="true" /></button>
                <button type="button" onClick={() => handleShare('LinkedIn')} className="social-icon" aria-label="Compartir en LinkedIn"><Linkedin size={20} aria-hidden="true" /></button>
                <button type="button" onClick={() => handleShare('Facebook')} className="social-icon" aria-label="Compartir en Facebook"><Facebook size={20} aria-hidden="true" /></button>
              </div>
            </div>


          </motion.div>
        </div>
      </div>
    </>
  );
};

export default BlogPostPage;
