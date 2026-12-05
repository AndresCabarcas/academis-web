import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const port = Number(process.env.PORT || 3000);

const LINK_HEADER =
  '</llms.txt>; rel="alternate"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

const MARKDOWN_ROUTE_MAP = new Map([
  ['/', 'index.md'],
  ['/acerca', 'acerca.md'],
  ['/nosotros', 'acerca.md'],
  ['/manual', 'manual.md'],
  ['/privacidad', 'privacidad.md'],
  ['/terminos', 'terminos.md'],
]);

function sendFile(res, filePath, extraHeaders = {}) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, {
    'Content-Type': contentType,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    ...extraHeaders,
  });
  fs.createReadStream(filePath).pipe(res);
}

function handleMcpRequest(req, res) {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
    if (body.length > 65536) req.destroy();
  });
  req.on('end', () => {
    let payload = {};
    try {
      payload = body ? JSON.parse(body) : {};
    } catch {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32700, message: 'Parse error' }, id: null }));
      return;
    }

    const id = payload.id ?? null;
    const method = payload.method;
    let result = {};

    if (method === 'initialize') {
      result = {
        protocolVersion: '2025-06-18',
        capabilities: { resources: { listChanged: false }, tools: { listChanged: false } },
        serverInfo: { name: 'academis-mcp-server', version: '1.0.0' },
      };
    } else if (method === 'resources/list') {
      result = {
        resources: [
          {
            uri: 'https://academis.com.co/llms.txt',
            name: 'Academis Overview (llms.txt)',
            mimeType: 'text/plain',
          },
          {
            uri: 'https://academis.com.co/index.md',
            name: 'Academis Landing Markdown',
            mimeType: 'text/markdown',
          },
        ],
      };
    } else if (method === 'tools/list') {
      result = { tools: [] };
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32601, message: 'Method not found' }, id }));
      return;
    }

    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ jsonrpc: '2.0', id, result }));
  });
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

  if (req.method === 'POST' && urlPath === '/mcp') {
    handleMcpRequest(req, res);
    return;
  }

  const normalizedPath = urlPath.length > 1 && urlPath.endsWith('/') ? urlPath.slice(0, -1) : urlPath;
  const acceptHeader = (req.headers.accept || '').toLowerCase();
  const prefersMarkdown =
    acceptHeader.includes('text/markdown') || acceptHeader.includes('text/x-markdown');

  if (prefersMarkdown && MARKDOWN_ROUTE_MAP.has(normalizedPath)) {
    const mdFile = path.join(distDir, MARKDOWN_ROUTE_MAP.get(normalizedPath));
    if (fs.existsSync(mdFile)) {
      sendFile(res, mdFile, { Link: LINK_HEADER, Vary: 'Accept' });
      return;
    }
  }

  // Resolve requested static file inside dist/
  const safeRelative = path.normalize(normalizedPath).replace(/^(\.\.(\/|\\|$))+/, '').replace(/^[/\\]+/, '');
  let targetFile = path.join(distDir, safeRelative);

  if (normalizedPath === '/') {
    targetFile = path.join(distDir, 'index.html');
  } else if (fs.existsSync(targetFile) && fs.statSync(targetFile).isDirectory()) {
    targetFile = path.join(targetFile, 'index.html');
  } else if (!fs.existsSync(targetFile)) {
    const routeHtml = path.join(distDir, safeRelative, 'index.html');
    targetFile = fs.existsSync(routeHtml) ? routeHtml : path.join(distDir, 'index.html');
  }

  const isHtmlRoute = path.extname(targetFile).toLowerCase() === '.html';
  const extraHeaders = isHtmlRoute ? { Link: LINK_HEADER, Vary: 'Accept' } : {};
  sendFile(res, targetFile, extraHeaders);
});

server.listen(port, () => {
  console.log(`Academis web server listening on port ${port}`);
});
