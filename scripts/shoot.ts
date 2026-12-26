import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { createServer } from 'vite';
import { capture, parseTheme } from './capture';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    theme: { type: 'string', default: 'ash' },
    scale: { type: 'string', default: '2' },
    out: { type: 'string', default: 'shots' },
  },
});
const [example] = positionals;
const scale = Number(values.scale);
if (!example || !(scale > 0)) throw new Error('Usage: bun run shoot <component>/<example> [--theme light|ash|dark|onyx] [--scale 2] [--out shots]');
const theme = parseTheme(values.theme);

const server = await createServer({ logLevel: 'error', server: { port: 0 } });
try {
  await server.listen();
  const origin = server.resolvedUrls?.local[0];
  if (!origin) throw new Error('Vite did not report a local URL');
  const png = await capture({ origin, example, theme, scale });
  const file = path.join(values.out, `${example}-${theme}.png`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, png);
  console.log(file);
} finally {
  await server.close();
}
