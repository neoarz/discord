import { existsSync, statSync } from 'node:fs';
import path from 'node:path';

/** Serves the built site the way a host does: compressed, and with files that browsers keep. */
const ROOT = path.resolve(import.meta.dir, '../build/client');
const port = Number(process.env.PORT ?? 5173);
const IS_TEXT = /\.(js|css|html|svg|json|data)$/;

const compressed = new Map<string, Uint8Array<ArrayBuffer>>();

function findFile(pathname: string): string | undefined {
  const file = path.join(ROOT, pathname);
  if (!file.startsWith(ROOT) || !existsSync(file)) return undefined;
  if (!statSync(file).isDirectory()) return file;
  const index = path.join(file, 'index.html');
  return existsSync(index) ? index : undefined;
}

async function read(file: string): Promise<Uint8Array<ArrayBuffer>> {
  const key = `${file}:${statSync(file).mtimeMs}`;
  const known = compressed.get(key);
  if (known) return known;
  const bytes = Bun.gzipSync(await Bun.file(file).bytes());
  compressed.set(key, bytes);
  return bytes;
}

const server = Bun.serve({
  port,
  hostname: '0.0.0.0',
  async fetch(request) {
    const pathname = decodeURIComponent(new URL(request.url).pathname);
    const found = findFile(pathname);
    const file = found ?? path.join(ROOT, '__spa-fallback.html');
    const isHashed = found !== undefined && pathname.startsWith('/assets/');
    const headers = {
      'Content-Type': file.endsWith('.data') ? 'text/x-script' : Bun.file(file).type,
      'Cache-Control': isHashed ? 'public, max-age=31536000, immutable' : 'public, max-age=5',
    };
    const status = found ? 200 : 404;
    if (!IS_TEXT.test(file)) return new Response(Bun.file(file), { status, headers });
    if (!/\bgzip\b(?!\s*;\s*q=0(?:\.0*)?\s*(?:,|$))/.test(request.headers.get('Accept-Encoding') ?? '')) return new Response(Bun.file(file), { status, headers: { ...headers, Vary: 'Accept-Encoding' } });
    return new Response(await read(file), { status, headers: { ...headers, 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' } });
  },
});

console.log(`http://localhost:${server.port}`);
