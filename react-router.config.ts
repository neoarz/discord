import type { Config } from '@react-router/dev/config';
import { componentNames } from './scripts/components';

export default {
  ssr: false,
  basename: process.env.BASE_PATH ?? '/',
  prerender: ['/', '/search.json', '/installation', '/building-a-message', '/themes', '/screenshots', '/components', ...componentNames.map((name) => `/components/${name}`)],
} satisfies Config;
