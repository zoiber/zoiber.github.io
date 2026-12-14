import React, { useMemo } from 'react';
import Seo from '@/components/Seo';
import { paginas } from '@/data/paginas';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import FiltroTema from '@/components/FiltroTema';
import { getAllPosts } from '../utils/blogLoader';
import { portada, SIZES_LISTA } from '../utils/portada';
import { useFiltrosBlog } from '../utils/useFiltrosBlog';

const posts = getAllPosts();

const BlogListPage = () => {
  const { busqueda, tema } = useFiltrosBlog();

  const filteredPosts = useMemo(() => {
    const texto = busqueda.toLowerCase();
    return posts.filter((post) => (
      (!tema || post.category === tema.categoria)
      && (post.title.toLowerCase().includes(texto) || post.excerpt.toLowerCase().includes(texto))
    ));
  }, [busqueda, tema]);

  return (
    <>
      <Seo path="/blog" {...paginas['/blog']} />
      <div className="section-padding pt-24 bg-white min-h-screen">
        <div className="container-custom">
          <h1 className="sr-only">Blog</h1>

          <div className="mb-12">
            {/* En pantallas grandes el filtro va dentro del buscador del menú. */}
            <FiltroTema etiqueta="Tema:" className="lg:hidden w-fit py-1 mb-2 z-20" />

            <div className="grid md:grid-cols-2 gap-10">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={index < 2 ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/blog/${post.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-3xl aspect-[16/10] shadow-lg mb-6">
                    <img
                      {...portada(post, SIZES_LISTA)}
                      alt=""
                      loading={index < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                    <div className="absolute top-6 right-6 z-10">
                      <span className="bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-white/30 shadow-inner opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                        {post.category}
                      </span>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight group-hover:text-amber-400 transition-colors duration-300">
                        {post.title}
                      </h2>
                      <p className="text-gray-300 line-clamp-2 text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  </Link>
                </motion.article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500">No se encontraron artículos con esos criterios.</p>
                <Link to="/blog" className="inline-block mt-4 text-amber-700 font-bold hover:underline">
                  Ver todos los artículos
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogListPage;
