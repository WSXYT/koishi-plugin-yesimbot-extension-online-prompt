import { build } from 'esbuild';

await build({
  entryPoints: ['lib/index.js'],
  bundle: true,
  outfile: 'dist/index.js',
  format: 'cjs',
  platform: 'node',
  target: 'node14',
  external: ['koishi', 'koishi-plugin-yesimbot'],
  minify: true,
  sourcemap: true,
});

console.log('Build completed!');