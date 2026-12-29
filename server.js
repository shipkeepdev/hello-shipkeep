import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/ship.webp': ['ship.webp', 'image/webp'],
  '/geist.woff2': ['geist.woff2', 'font/woff2'],
};

createServer(async (request, response) => {
  const file = files[new URL(request.url, 'http://localhost').pathname];
  if (!file) return response.writeHead(404).end('Not found');
  response.writeHead(200, { 'content-type': file[1] });
  response.end(await readFile(new URL(`public/${file[0]}`, import.meta.url)));
}).listen(process.env.PORT ?? 3000);
