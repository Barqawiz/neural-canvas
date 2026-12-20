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
rmSync(docsDistDir, { recursive: true, force: true });
rmSync(docsRegistryDir, { recursive: true, force: true });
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
  outfile: resolve(distDir, 'neural-canvas.mjs'),
  bundle: true,
  format: 'esm',
  target: 'es2020',
  minify: true
});

await build({
  entryPoints: [resolve(root, 'src/index.ts')],
  outfile: resolve(distDir, 'neural-canvas.cjs'),
  bundle: true,
  format: 'cjs',
  target: 'es2020',
  minify: true
});

await build({
  entryPoints: [resolve(root, 'src/global.ts')],
  outfile: resolve(distDir, 'neural-canvas.min.js'),
  bundle: true,
  format: 'iife',
  globalName: 'NeuralCanvas',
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
for (const file of ['core.mjs', 'neural-canvas.mjs', 'neural-canvas.min.js']) {
  copyFileSync(resolve(distDir, file), resolve(docsDistDir, file));
}

// 6. Generate static shadcn registry item JSON in docs/r/
const shadcnCanvasComponent = `'use client';

export {
  NeuralCanvas,
  SimulationExplainer,
  type NeuralCanvasProps,
  type SimulationExplainerProps,
  type NeuralCanvasInstance,
  type ManifoldMode,
  type NeuralCanvasOptions
} from 'neural-canvas/react';
`;

writeFileSync(
  resolve(docsRegistryDir, 'neural-canvas.json'),
  JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      name: 'neural-canvas',
      type: 'registry:component',
      title: 'Neural Canvas Header Module',
      description:
        'Interactive AI & ML hero backgrounds for modern websites: loss manifolds, multi-agent DAG flows, and agent consensus rings with automatic text readability.',
      dependencies: ['neural-canvas'],
      files: [
        {
          path: 'components/ui/neural-canvas.tsx',
          type: 'registry:component',
          content: shadcnCanvasComponent
        }
      ]
    },
    null,
    2
  ) + '\n'
);

// Copy the flat registry index so shadcn can resolve registry.json next to the item
copyFileSync(resolve(root, 'registry.json'), resolve(docsRegistryDir, 'registry.json'));

// 7. Report sizes and enforce <5 KB gzipped budget on core engine
const targets = ['core.mjs', 'neural-canvas.mjs', 'neural-canvas.min.js', 'react.mjs'];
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
