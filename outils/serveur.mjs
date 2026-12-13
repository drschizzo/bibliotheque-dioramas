// Sert _site/ en local comme GitHub Pages : en-tête Access-Control-Allow-Origin: * (les dioramas, dans leur
// iframe à origine opaque, chargent leurs modules en mode CORS), et dossier → index.html.
//   node outils/serveur.mjs [--port 8800]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const ici = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), racine = path.join(ici, '_site');
const port = +(process.argv[process.argv.indexOf('--port') + 1] || 8800) || 8800;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.css': 'text/css', '.mp4': 'video/mp4' };
http.createServer((req, res) => {
  let f = path.join(racine, decodeURIComponent(req.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!req.url.split('?')[0].endsWith('/')) { res.writeHead(301, { location: req.url.split('?')[0] + '/' }); return res.end(); } f = path.join(f, 'index.html'); }
  if (!f.startsWith(racine) || !fs.existsSync(f)) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream', 'access-control-allow-origin': '*', 'cache-control': 'no-cache' });
  fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log(`Bibliothèque : http://localhost:${port}/`));
