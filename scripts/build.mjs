import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, gzipSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(root, 'dist');
const docsDistDir = resolve(root, 'docs/dist');
const docsRegistryDir = resolve(root, 'docs/r');

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });
mkdirSync(docsDistDir, { recursive: true });
mkdirSync(docsRegistryDir, { recursive: true });

// 1. Emit TypeScript declarations
const tscBin = resolve(root, 'node_modules/.bin/tsc');
execFileSync(tscBin, ['-p', resolve(root, 'tsconfig.json')], { stdio: 'inherit' });

// 2. Build pure core engine (<5 KB gz)
await build({
  entryPoints: [resolve(root, 'src/core.ts')],
  outfile: resolve(distDir, 'core.mjs'),
  bundle: true,
  format: 'esm',
  target: 'es2020',
  minify: true
});

await build({
  entryPoints: [resolve(root, 'src/core.ts')],
  outfile: resolve(distDir, 'core.cjs'),
  bundle: true,
  format: 'cjs',
  target: 'es2020',
  minify: true
});

// 3. Build unified header module (Canvas + configurable 01/02/03 settings + How-To modal)
await build({
  entryPoints: [resolve(root, 'src/index.ts')],
  outfile: resolve(distDir, 'manifold-canvas.mjs'),
  bundle: true,
  format: 'esm',
  target: 'es2020',
  minify: true
});

await build({
  entryPoints: [resolve(root, 'src/index.ts')],
  outfile: resolve(distDir, 'manifold-canvas.cjs'),
  bundle: true,
  format: 'cjs',
  target: 'es2020',
  minify: true
});

await build({
  entryPoints: [resolve(root, 'src/global.ts')],
  outfile: resolve(distDir, 'manifold-canvas.min.js'),
  bundle: true,
  format: 'iife',
  globalName: 'ManifoldCanvas',
  target: 'es2020',
  minify: true
});

// 4. Build React wrapper (react external)
await build({
  entryPoints: [resolve(root, 'src/react.tsx')],
  outfile: resolve(distDir, 'react.mjs'),
  bundle: true,
  format: 'esm',
  target: 'es2020',
  external: ['react', 'react/jsx-runtime'],
  minify: true
});

await build({
  entryPoints: [resolve(root, 'src/react.tsx')],
  outfile: resolve(distDir, 'react.cjs'),
  bundle: true,
  format: 'cjs',
  target: 'es2020',
  external: ['react', 'react/jsx-runtime'],
  minify: true
});

// 5. Sync browser bundles into docs/dist for GitHub Pages playground
for (const file of ['core.mjs', 'manifold-canvas.mjs', 'manifold-canvas.min.js']) {
  copyFileSync(resolve(distDir, file), resolve(docsDistDir, file));
}

// 6. Generate static shadcn registry item JSONs in docs/r/
const shadcnCanvasComponent = `'use client';

export {
  ManifoldCanvas,
  SimulationExplainer,
  type ManifoldCanvasProps,
  type SimulationExplainerProps,
  type ManifoldInstance,
  type ManifoldMode,
  type ManifoldOptions
} from 'manifold-canvas/react';
`;

writeFileSync(
  resolve(docsRegistryDir, 'manifold-canvas.json'),
  JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      name: 'manifold-canvas',
      type: 'registry:component',
      title: 'Manifold Canvas Header Module',
      description:
        'Zero-dependency HTML5 Canvas header simulation with Marching-Squares SGD loss manifolds, staged DAG pipelines, consensus rings, configurable 01/02/03 switcher, How-To modal, and automatic DOM text protection.',
      dependencies: ['manifold-canvas'],
      files: [
        {
          path: 'components/ui/manifold-canvas.tsx',
          type: 'registry:component',
          content: shadcnCanvasComponent
        }
      ]
    },
    null,
    2
  ) + '\n'
);

// 7. Report sizes and enforce <5 KB gzipped budget on core engine
const targets = ['core.mjs', 'manifold-canvas.mjs', 'manifold-canvas.min.js', 'react.mjs'];
for (const name of targets) {
  const buf = readFileSync(resolve(distDir, name));
  const gz = gzipSync(buf, { level: 9 });
  const br = brotliCompressSync(buf);
  console.log(
    `[build] ${name.padEnd(24)} raw=${String(buf.length).padStart(5)} B | gzip=${String(gz.length).padStart(4)} B | brotli=${String(br.length).padStart(4)} B`
  );
  if (name === 'core.mjs' && gz.length >= 5120) {
    throw new Error(`Core engine ${name} exceeded 5120 B gzipped budget (${gz.length} B)`);
  }
}
