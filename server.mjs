import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
createServer(async (req, res) => {
  const name = req.url === '/' ? 'index.html' : req.url.slice(1);
  if (!/^[\w.-]+$/.test(name)) return res.writeHead(400).end('Bad request');
  try { const file = await readFile(join(root, name)); res.writeHead(200, { 'content-type': mime[extname(name)] || 'application/octet-stream' }).end(file); }
  catch { res.writeHead(404).end('Not found'); }
}).listen(process.env.PORT || 4173, () => console.log('Booking demo: http://localhost:4173'));
