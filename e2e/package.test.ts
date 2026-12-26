import { afterAll, beforeAll, expect, test } from 'bun:test';
import { mkdir, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { chromium, type Browser } from 'playwright';
import { serve } from './serve';

const ROOT = path.resolve(import.meta.dir, '..');
const SLOW_MS = 180_000;

let folder: string;
let tarball: string;
let components: readonly string[];
let browser: Browser;

async function run(command: string[], cwd: string): Promise<string> {
  const child = Bun.spawn(command, { cwd, stdout: 'pipe', stderr: 'pipe' });
  const [output, errors, code] = await Promise.all([new Response(child.stdout).text(), new Response(child.stderr).text(), child.exited]);
  if (code !== 0) throw new Error(`${command.join(' ')} exited with ${code}\n${output}\n${errors}`);
  return output;
}

const main = (styles: string) => `import { createRoot } from 'react-dom/client';
import '${styles}';
import './host.css';
${components.map((name, index) => `import * as c${index} from 'discord-ui/${name}';`).join('\n')}
import nitro from 'discord-ui/assets/badges/nitro';
import { Button } from 'discord-ui/button';
import { CodeBlock } from 'discord-ui/code-block';
import { ImageUpload } from 'discord-ui/image-upload';
import { Message } from 'discord-ui/message';

console.log([${components.map((_, index) => `c${index}`).join(', ')}].length);
createRoot(document.getElementById('root')!).render(
  <>
  <h1>Host page</h1>
  <div data-discord-theme="dark" style={{ background: 'var(--dc-background-base-lower)' }}>
    <Message user={{ name: 'bored', avatar: nitro }} time="now" content="**hi**">
      <Button variant="primary" className="mt-13 wide">OK</Button>
      <CodeBlock language="ts">const x = 1;</CodeBlock>
      <ImageUpload />
    </Message>
  </div>
  </>,
);
`;

async function createProject(name: string, { tailwind }: { tailwind: boolean }): Promise<string> {
  const project = path.join(folder, name);
  await mkdir(project);
  const files = {
    'package.json': JSON.stringify({ name, private: true, type: 'module' }),
    'index.html': '<div id="root"></div><script type="module" src="/src/main.tsx"></script>',
    'tsconfig.json': JSON.stringify({
      compilerOptions: { strict: true, noEmit: true, jsx: 'react-jsx', module: 'esnext', target: 'es2024', moduleResolution: 'bundler', types: ['vite/client'] },
      include: ['src'],
    }),
    'vite.config.js': `import react from '@vitejs/plugin-react';
${tailwind ? "import tailwindcss from '@tailwindcss/vite';" : ''}
export default { plugins: [react()${tailwind ? ', tailwindcss()' : ''}] };`,
    'src/host.css': tailwind ? '' : '* { margin: 0; padding: 0; }\nh1 { font: 700 40px serif; }\n.wide { padding-inline: 50px; }\n',
    'src/index.css': "@import 'tailwindcss';\n@import 'discord-ui/tailwind.css';\n",
    'src/main.tsx': main(tailwind ? './index.css' : 'discord-ui/styles.css'),
  };
  await Promise.all(Object.entries(files).map(([file, content]) => Bun.write(path.join(project, file), content)));
  await run(['bun', 'add', 'react', 'react-dom', 'vite@8', '@vitejs/plugin-react', 'typescript@5', '@types/react', '@types/react-dom', ...(tailwind ? ['tailwindcss', '@tailwindcss/vite'] : []), tarball], project);
  return project;
}

async function look(project: string, command: readonly string[], picture?: string) {
  const server = await serve(['vite', ...command], project);
  const page = await browser.newPage();
  const failures: string[] = [];
  page.on('pageerror', ({ message }) => failures.push(message));
  page.on('response', (response) => response.status() >= 400 && failures.push(`${response.status()} ${response.url()}`));
  try {
    await page.goto(server.origin);
    const keyword = page.locator('a-k', { hasText: 'const' });
    await keyword.waitFor();
    const button = page.getByRole('button', { name: 'OK' });
    if (picture) await page.screenshot({ path: path.join(ROOT, picture) });
    return {
      failures,
      button: await button.evaluate((element) => getComputedStyle(element).backgroundColor),
      margin: await button.evaluate((element) => getComputedStyle(element).marginTop),
      padding: await button.evaluate((element) => getComputedStyle(element).paddingLeft),
      heading: await page.getByRole('heading', { name: 'Host page' }).evaluate((element) => getComputedStyle(element).font),
      upload: await page.evaluate(async () => {
        const urls = [...document.querySelectorAll('*')].flatMap((element) => [...getComputedStyle(element).backgroundImage.matchAll(/url\("([^"]+)"\)/g)].map(([, url = '']) => url));
        await Promise.all(urls.map((url) => Object.assign(new Image(), { src: url }).decode()));
        return urls.length > 0;
      }),
      keyword: await keyword.evaluate((element) => getComputedStyle(element).color),
      font: await page.evaluate(() => [...document.fonts].some(({ family, status }) => family.includes('gg sans') && status === 'loaded')),
      picture: await page.locator('img').first().evaluate((image) => image instanceof HTMLImageElement && image.naturalWidth > 0),
    };
  } finally {
    await page.close();
    server.stop();
  }
}

const DRAWN = { failures: [], button: 'rgb(88, 101, 242)', keyword: 'rgb(255, 150, 145)', font: true, picture: true, upload: true };

beforeAll(async () => {
  folder = await mkdtemp(path.join(tmpdir(), 'discord-ui-'));
  await run(['bun', 'run', 'package'], ROOT);
  const manifest: { exports: Record<string, unknown> } = JSON.parse(await readFile(path.join(ROOT, 'dist/package.json'), 'utf8'));
  components = Object.keys(manifest.exports).filter((name) => !/\.css$|\*/.test(name)).map((name) => name.slice(2));
  tarball = path.join(folder, (await run(['npm', 'pack', '--silent', '--pack-destination', folder], path.join(ROOT, 'dist'))).trim());
  browser = await chromium.launch();
}, SLOW_MS);

afterAll(async () => {
  await browser.close();
  await rm(folder, { recursive: true });
});

const HOST = { heading: '700 40px serif', padding: '50px' };

test.concurrent('works in a project without Tailwind, in development and built', async () => {
  const project = await createProject('plain', { tailwind: false });
  await run(['bunx', 'tsc'], project);
  await run(['bunx', 'vite', 'build'], project);
  const [built, developed] = await Promise.all([look(project, ['preview'], 'shots/e2e-package.png'), look(project, [])]);
  expect(built).toMatchObject({ ...DRAWN, ...HOST });
  expect(developed).toMatchObject({ ...DRAWN, ...HOST });
}, SLOW_MS);

test.concurrent('works in a project with Tailwind, whose classes change a component', async () => {
  const project = await createProject('tailwind', { tailwind: true });
  await run(['bunx', 'vite', 'build'], project);
  expect(await look(project, ['preview'])).toMatchObject({ ...DRAWN, margin: '52px' });
}, SLOW_MS);
