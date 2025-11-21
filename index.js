// This is a minimal server.js file for Vercel
const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { join } = require('path');
const { readFile } = require('fs/promises');
const { createReadStream } = require('fs');
const { createServer: createHttpsServer } = require('https');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const PORT = process.env.PORT || 3000;

app.prepare().then(() => {
  const server = createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    const { pathname } = parsedUrl;
    
    // Serve static files directly
    if (pathname.match(/\.(js|css|jpg|jpeg|png|gif|ico|svg|woff|woff2|ttf|eot)$/)) {
      const path = join(__dirname, pathname);
      return createReadStream(path).pipe(res);
    }
    
    // Handle HTML files
    if (pathname.endsWith('.html') || pathname === '/') {
      const filePath = pathname === '/' ? 'home.html' : pathname;
      return readFile(join(__dirname, filePath), 'utf8')
        .then(html => {
          res.setHeader('Content-Type', 'text/html');
          res.end(html);
        })
        .catch(() => {
          // If file not found, serve 404.html or fallback
          res.statusCode = 404;
          res.end('Page not found');
        });
    }
    
    // Default Next.js handler
    return handle(req, res, parsedUrl);
  });

  server.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://localhost:${PORT}`);
  });
});
