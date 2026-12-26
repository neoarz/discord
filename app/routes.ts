import { route, type RouteConfig } from '@react-router/dev/routes';

export default [
  route('shot/:component/:example', 'routes/shot.tsx'),
  route('search.json', 'routes/search.ts'),
  route('*?', 'routes/docs.tsx'),
] satisfies RouteConfig;
