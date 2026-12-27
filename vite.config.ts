import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { readFile } from 'node:fs/promises';
import { toCodeText } from './app/color-code';

const base = process.env.BASE_PATH ?? '/';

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
  plugins: [coloredCodePlugin(), publicPathPlugin(), tailwindcss(), reactRouter(), tsconfigPaths()],
  // Found only once a page loads, which would reload that page.
  // The highlighter finds its files next to itself, which Vite's bundling of dependencies breaks.
  optimizeDeps: { include: ['class-variance-authority', 'clsx', 'tailwind-merge'], exclude: ['@discord/arborium-rt-wasm'] },
});
