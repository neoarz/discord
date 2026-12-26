import { route, type RouteConfig } from '@react-router/dev/routes';

export default [
  route('shot/:component/:example', 'routes/shot.tsx'),
  route('*?', 'routes/docs.tsx'),
] satisfies RouteConfig;
