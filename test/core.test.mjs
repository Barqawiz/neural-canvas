import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

import {
  createManifoldCanvas,
  DEFAULT_MODE_CONFIG,
  DEFAULT_REPO_URL,
  parseColor,
  renderTopologyDiagramSvg,
  resolveEnabledModes,
  VALID_MODES
} from '../dist/manifold-canvas.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('VALID_MODES exposes all three simulation topologies', () => {
  assert.deepEqual(VALID_MODES, ['manifold', 'dag', 'ensemble']);
});

test('resolveEnabledModes supports subsets and enforces minimum 1 visible mode', () => {
  assert.deepEqual(resolveEnabledModes(), ['manifold', 'dag', 'ensemble']);
  assert.deepEqual(resolveEnabledModes(['manifold', 'ensemble']), ['manifold', 'ensemble']);
  assert.deepEqual(resolveEnabledModes({ manifold: false, dag: true, ensemble: false }), ['dag']);
  // Minimum 1 visible mode enforced even when empty array or all-false map is passed
  assert.deepEqual(resolveEnabledModes([]), ['manifold']);
  assert.deepEqual(resolveEnabledModes([], 'ensemble'), ['ensemble']);
  assert.deepEqual(
    resolveEnabledModes({ manifold: false, dag: false, ensemble: false }, 'dag'),
    ['dag']
  );
});

test('parseColor parses hex strings, RGB tuples, and falls back cleanly', () => {
  assert.deepEqual(parseColor('#1E436E', [0, 0, 0]), [30, 67, 110]);
  assert.deepEqual(parseColor('#f80', [0, 0, 0]), [255, 136, 0]);
  assert.deepEqual(parseColor([124, 168, 216], [0, 0, 0]), [124, 168, 216]);
  assert.deepEqual(parseColor('rgb(194, 65, 12)', [0, 0, 0]), [194, 65, 12]);
  assert.deepEqual(parseColor(undefined, [10, 20, 30]), [10, 20, 30]);
});

test('core engine bundle stays below 5 KB gzipped', () => {
  const raw = readFileSync(resolve(root, 'dist/core.mjs'));
  const gz = gzipSync(raw, { level: 9 });
  assert.ok(gz.length < 5120, `core.mjs gzipped size ${gz.length} B must be < 5120 B`);
});

test('How-To modal defaults include SVG diagrams and footer repository link', () => {
  assert.equal(DEFAULT_REPO_URL, 'https://github.com/Barqawiz/manifold-canvas');
  for (const mode of VALID_MODES) {
    assert.ok(DEFAULT_MODE_CONFIG[mode].code);
    const svg = renderTopologyDiagramSvg(mode);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'));
  }
});

test('shadcn registry item and TypeScript declarations are emitted', () => {
  for (const rel of [
    'dist/index.d.ts',
    'dist/core.d.ts',
    'dist/ui.d.ts',
    'dist/react.d.ts',
    'docs/r/manifold-canvas.json'
  ]) {
    assert.ok(existsSync(resolve(root, rel)), `Expected ${rel} to exist`);
  }
  const regItem = JSON.parse(readFileSync(resolve(root, 'docs/r/manifold-canvas.json'), 'utf8'));
  assert.equal(regItem.name, 'manifold-canvas');
});

test('createManifoldCanvas throws outside browser DOM', () => {
  assert.throws(() => createManifoldCanvas('#hero'), /browser DOM/);
});
