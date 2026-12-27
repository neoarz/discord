import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { globSync } from 'node:fs';
import path from 'node:path';
import { $ } from 'bun';

const OUT = 'dist';
const COMPILED = `${OUT}/.compiled`;
const HIGHLIGHTER = '@discord/arborium-rt-wasm';

/** A component of `components/buttons/button` is installed as `discord/button`, so its group is left out. */
function targetOf(source: string): string {
  const file = path.relative(COMPILED, source).replaceAll('\\', '/');
  return file.startsWith('components/') ? file.split('/').slice(2).join('/') : path.basename(file);
}

function resolveImports(code: string, target: string): string {
  const up = target.includes('/') ? '..' : '.';
  return code
    .replaceAll(/(from |import\()(['"])(\.\/[^'"]+)\2/g, '$1$2$3.js$2')
    .replaceAll(/(['"])#components\/([\w-]+)\1/g, `$1${up}/$2/index.js$1`)
    .replaceAll(/(['"])#utils\1/g, `$1${up}/utils.js$1`)
    .replaceAll(/(['"])#assets\/([^'"]+)\.\w+\1/g, `$1${up}/assets/$2.js$1`)
    .replaceAll(HIGHLIGHTER, `${up}/highlighter/index.js`);
}

async function write(file: string, content: string): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

async function buildComponents(): Promise<readonly string[]> {
  await $`bunx tsc -p tsconfig.package.json`;
  const files = globSync(`${COMPILED}/**/*.{js,d.ts}`);
  await Promise.all(files.map(async (source) => {
    const target = targetOf(source);
    const code = resolveImports(await readFile(source, 'utf8'), target);
    const isClient = target.endsWith('.js') && code.includes('react/jsx-runtime');
    await write(`${OUT}/${target}`, isClient ? `'use client';\n${code}` : code);
  }));
  await rm(COMPILED, { recursive: true });
  return globSync(`${OUT}/*/index.js`).map((file) => path.basename(path.dirname(file))).toSorted();
}

/** Bundlers give the URL of a picture as text, except Next.js, which gives an object. Each picture gets a module that always gives the text. */
async function buildAssets(): Promise<void> {
  await cp('assets', `${OUT}/assets`, { recursive: true });
  await Promise.all(globSync('assets/**/*.{png,svg,webp,gif}').flatMap((file) => {
    const { dir, name, base } = path.parse(file);
    return [
      write(`${OUT}/${dir}/${name}.js`, `import image from './${base}';\nexport default typeof image === 'string' ? image : image.src;\n`),
      write(`${OUT}/${dir}/${name}.d.ts`, 'declare const url: string;\nexport default url;\n'),
    ];
  }));
}

/** Discord's highlighter is not on npm, so the package brings it along. */
async function buildHighlighter(): Promise<void> {
  const target = `${OUT}/highlighter`;
  await cp(`node_modules/${HIGHLIGHTER}/dist`, target, { recursive: true, filter: (file) => !file.endsWith('.map') });
  const abi = await readFile(`${target}/abi.js`, 'utf8');
  await writeFile(`${target}/abi.js`, abi.replace('#wasm-loader', './wasm-loader.browser.js'));
}

/** Counts for nothing when rules compete, unlike `@scope`, so a class of the project can change a component. */
const SCOPE = ':where([data-discord-theme])';

/**
 * `tailwind.css` is for projects with Tailwind CSS, `styles.css` works in all others.
 * Its rules only reach elements with a theme, so the rest of the page stays as it is. The classes have no layer, so a reset of that page does not beat them.
 */
async function buildStyles(): Promise<void> {
  const files = await Promise.all(['fonts', 'images', 'theme'].map((name) => readFile(`styles/${name}.css`, 'utf8')));
  const styles = files.join('\n').replace("@import './images.css';\n", '').replaceAll('../assets/', './assets/');
  const preflight = await readFile('node_modules/tailwindcss/preflight.css', 'utf8');
  await write(`${OUT}/tailwind.css`, `@source './*/*.js';\n${styles}`);
  await write(`${OUT}/.input.css`, `@layer theme, base;
@import 'tailwindcss/theme.css' layer(theme);
@import './tailwind.css';
@layer base { ${SCOPE} { ${preflight} } }
${SCOPE} { @tailwind utilities source(none); }
`);
  await $`bunx @tailwindcss/cli --input ${OUT}/.input.css --output ${OUT}/styles.css`.quiet();
  await rm(`${OUT}/.input.css`);
}

async function buildManifest(components: readonly string[]): Promise<void> {
  const { version, dependencies } = JSON.parse(await readFile('package.json', 'utf8'));
  const manifest = {
    name: 'discord',
    version,
    description: "Discord's interface as React components",
    license: 'SEE LICENSE IN LICENSE',
    private: true,
    type: 'module',
    sideEffects: ['*.css'],
    exports: {
      './styles.css': './styles.css',
      './tailwind.css': './tailwind.css',
      './assets/*': { types: './assets/*.d.ts', default: './assets/*.js' },
      ...Object.fromEntries(components.map((name) => [`./${name}`, { types: `./${name}/index.d.ts`, default: `./${name}/index.js` }])),
    },
    dependencies: Object.fromEntries(['class-variance-authority', 'clsx', 'tailwind-merge'].map((name) => [name, dependencies[name]])),
    peerDependencies: { react: '>=19', 'react-dom': '>=19', tailwindcss: '>=4.1' },
    peerDependenciesMeta: { tailwindcss: { optional: true } },
  };
  await write(`${OUT}/package.json`, `${JSON.stringify(manifest, null, 2)}\n`);
}

await rm(OUT, { recursive: true, force: true });
const components = await buildComponents();
await Promise.all([buildAssets(), buildHighlighter()]);
await Promise.all([buildStyles(), buildManifest(components), ...['LICENSE', 'THIRD_PARTY_NOTICES.md', 'README.md'].map((file) => cp(file, `${OUT}/${file}`))]);
console.log(`Built the package in ${OUT}`);
