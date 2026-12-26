import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { capture, parseTheme } from './scripts/capture';

const SHOT_SCALE = 2;

/** Serves `/__shoot/<component>/<example>?theme=` as a PNG in development. */
function shootPlugin(): Plugin {
  return {
    name: 'discord-ui-shoot',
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

export default defineConfig({
  plugins: [shootPlugin(), tailwindcss(), reactRouter(), tsconfigPaths()],
  // Found only once a page loads, which would reload that page.
  // The highlighter finds its files next to itself, which Vite's bundling of dependencies breaks.
  optimizeDeps: { include: ['class-variance-authority', 'clsx', 'tailwind-merge'], exclude: ['@discord/arborium-rt-wasm'] },
});
