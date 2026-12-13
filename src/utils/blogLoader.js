// La lista lleva solo los datos de cada artículo; el texto se descarga al abrirlo.
import posts from 'virtual:posts';
import { parsePost } from './frontmatter';

const contenidos = import.meta.glob('../data/posts/*.md', { as: 'raw' });

export const getAllPosts = () => posts;

export const getPostBySlug = (slug) => posts.find((post) => post.slug === slug);

export const loadPostContent = async (post) => {
  const raw = await contenidos[`../data/posts/${post.filename}.md`]();
  return parsePost(raw, post.filename).content;
};
