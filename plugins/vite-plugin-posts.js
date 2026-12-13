// Módulo virtual:posts = datos de los artículos sin su texto, para no cargarlos todos.
import { DIR_POSTS, readPosts } from '../tools/posts.js';

const ID = 'virtual:posts';
const RESUELTO = `\0${ID}`;

export default function postsPlugin() {
  return {
    name: 'posts-index',
    resolveId: (id) => (id === ID ? RESUELTO : null),
    load: (id) => (id === RESUELTO
      ? `export default ${JSON.stringify(readPosts().map(({ content, ...datos }) => datos))}`
      : null),
    configureServer(server) {
      server.watcher.on('all', (_evento, archivo) => {
        if (!archivo.startsWith(DIR_POSTS)) return;
        const modulo = server.moduleGraph.getModuleById(RESUELTO);
        if (modulo) server.moduleGraph.invalidateModule(modulo);
        server.ws.send({ type: 'full-reload' });
      });
    },
  };
}
