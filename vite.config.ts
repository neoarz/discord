import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { readFile } from 'node:fs/promises';
import { toCodeText } from './app/color-code';
import { capture, parseTheme } from './scripts/capture';

const SHOT_SCALE = 2;

const base = process.env.BASE_PATH ?? '/';

/** Serves `/__shoot/<component>/<example>?theme=` as a PNG in development. */
function shootPlugin(): Plugin {
  return {
    name: 'discord-shoot',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__shoot', (request, response) => {
        const origin = server.resolvedUrls?.local[0] ?? 'http://localhost:5173';
        const url = new URL(request.url ?? '/', origin);
        const example = url.pathname.slice(1);
        Promise.resolve()
          .then(() => capture({ origin, example, theme: parseTheme(url.searchParams.get('theme') ?? 'ash'), scale: SHOT_SCALE }))
          .then((png) => response.setHeader('Content-Type', 'image/png').end(png))
          .catch((error: unknown) => {
            response.statusCode = 500;
            response.end(error instanceof Error ? error.message : String(error));
          });
      });
    },
  };
}

/** `example.tsx?colored` is the code of an example as a user of the package writes it, with colors. */
function coloredCodePlugin(): Plugin {
  const suffix = '?colored';
  return {
    name: 'discord-colored-code',
    enforce: 'pre',
    async load(id) {
      if (!id.endsWith(suffix)) return null;
      const file = id.slice(0, -suffix.length);
      this.addWatchFile(file);
      const source = (await readFile(file, 'utf8')).trim().replaceAll('#components/', 'discord/').replaceAll(/'#(assets\/[^']+)\.\w+'/g, "'discord/$1'");
      return { code: `export default ${JSON.stringify(await toCodeText(source, 'ts'))};` };
    },
  };
}

/** The site is below `/discord/` on GitHub Pages, so its pictures and fonts are too. The code that is shown keeps the short address. */
function publicPathPlugin(): Plugin {
  return {
    name: 'discord-public-path',
    enforce: 'pre',
    transform(source, id) {
      if (base === '/' || !/\/(app|components)\/.*\.tsx?$/.test(id) || id.includes('/node_modules/')) return null;
      return { code: source.replaceAll(/(?<=["'`(|])\/(?=(?:avatars|fonts|images)\/)/g, base), map: null };
    },
  };
}

export default defineConfig({
  base,
  plugins: [coloredCodePlugin(), publicPathPlugin(), shootPlugin(), tailwindcss(), reactRouter(), tsconfigPaths()],
  // Found only once a page loads, which would reload that page.
  // The highlighter finds its files next to itself, which Vite's bundling of dependencies breaks.
  optimizeDeps: { include: ['class-variance-authority', 'clsx', 'tailwind-merge'], exclude: ['@discord/arborium-rt-wasm'] },
});
