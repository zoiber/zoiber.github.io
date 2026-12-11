import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft, Linkedin, X, Facebook } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import MarkdownTable from '@/components/MarkdownTable';
import { getPostById } from '../utils/blogLoader';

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

const BlogPostPage = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadedPost = getPostById(postId);
    setPost(loadedPost);
    setLoading(false);
  }, [postId]);

  const handleShare = (platform) => {
    if (!post) return;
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

  if (loading) {
    return (
      <div className="section-padding pt-32 text-center h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="section-padding pt-32 text-center h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold">Post no encontrado</h1>
        <p className="mt-4">El artículo que buscas no existe o fue movido.</p>
        <Link to="/blog" className="btn-primary mt-8 inline-block">Volver al Blog</Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - Pablo Lucero | Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        <meta property="og:type" content="article" />
      </Helmet>
      <div className="section-padding pt-32">
        <div className="container-custom max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <button onClick={() => navigate('/blog')} className="inline-flex items-center text-amber-500 font-semibold mb-8 hover:underline">
              <ArrowLeft size={18} className="mr-2" />
              Volver al Blog
            </button>

            <span className="font-semibold text-amber-600 bg-amber-100 py-1 px-3 rounded-full text-sm mb-4 inline-block">{post.category}</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>

            <div className="flex items-center text-gray-500 space-x-6 mb-8">
              <div className="flex items-center"><Calendar size={16} className="mr-2" /><span>{post.date}</span></div>
              <div className="flex items-center"><User size={16} className="mr-2" /><span>{post.author}</span></div>
            </div>

            <div className="aspect-video rounded-xl overflow-hidden mb-8 shadow-lg">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>

            <div className="prose lg:prose-xl max-w-none text-gray-700">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw, [rehypeSanitize, esquemaPosts]]}
                components={{ table: MarkdownTable }}
              >
                {post.content}
              </ReactMarkdown>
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
