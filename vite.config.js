import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const LINK_HEADER =
  '</llms.txt>; rel="alternate"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"';

const MD_ROUTES = new Map([
  ['/', 'index.md'],
  ['/acerca', 'acerca.md'],
  ['/nosotros', 'acerca.md'],
  ['/manual', 'manual.md'],
  ['/privacidad', 'privacidad.md'],
  ['/terminos', 'terminos.md'],
]);

function agentReadyMiddleware(staticRoot) {
  return (req, res, next) => {
    const urlPath = (req.url || '/').split('?')[0];
    const normalized = urlPath.length > 1 && urlPath.endsWith('/') ? urlPath.slice(0, -1) : urlPath;
    const accept = (req.headers.accept || '').toLowerCase();

    if (MD_ROUTES.has(normalized)) {
      res.setHeader('Link', LINK_HEADER);
      res.setHeader('Vary', 'Accept');

      if (accept.includes('text/markdown') || accept.includes('text/x-markdown')) {
        const mdFile = path.join(staticRoot, MD_ROUTES.get(normalized));
        if (fs.existsSync(mdFile)) {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
          fs.createReadStream(mdFile).pipe(res);
          return;
        }
      }
    }

    next();
  };
}

function agentReadyPlugin() {
  return {
    name: 'academis-agent-ready',
    configureServer(server) {
      server.middlewares.use(agentReadyMiddleware(path.resolve(__dirname, 'public')));
    },
    configurePreviewServer(server) {
      server.middlewares.use(agentReadyMiddleware(path.resolve(__dirname, 'dist')));
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), agentReadyPlugin()],
});
