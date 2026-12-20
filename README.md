# manifold-canvas

[![npm version](https://img.shields.io/npm/v/manifold-canvas?style=flat-square)](https://www.npmjs.com/package/manifold-canvas)
[![jsDelivr](https://data.jsdelivr.com/v1/package/npm/manifold-canvas/badge)](https://www.jsdelivr.com/package/npm/manifold-canvas)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)

Zero-dependency HTML5 Canvas header module rendering three interactive mathematical topologies (`01` Marching-Squares SGD Loss Manifold, `02` Staged DAG, `03` Consensus Ring) with automatic DOM text readability protection, a collapsible `01/02/03` settings pill, and an optional How-To popup modal.

**Live Playground:** [https://barqawiz.github.io/manifold-canvas/](https://barqawiz.github.io/manifold-canvas/)

## Install

```bash
npm install manifold-canvas
```

Or include directly via CDN (`<script>`):

```html
<script src="https://cdn.jsdelivr.net/npm/manifold-canvas@latest/dist/manifold-canvas.min.js"></script>
<script>
  ManifoldCanvas.create('#hero', {
    mode: 'manifold',
    modes: ['manifold', 'dag', 'ensemble'],
    showSettings: true,
    showHowTo: true,
    protectSelectors: ['h1', 'p']
  });
</script>
```

## ESM / TypeScript

```ts
import { createManifoldCanvas } from 'manifold-canvas';

const sim = createManifoldCanvas('#hero', {
  mode: 'manifold',
  modes: ['manifold', 'dag', 'ensemble'], // min 1 visible mode enforced
  showSettings: true,
  showHowTo: true,
  protectSelectors: ['h1', '.hero-subtitle']
});

// Runtime controls
sim.setMode('dag');
sim.openHowTo();
sim.pulse();
```

If you only need the raw canvas engine without the settings UI or modal (`<5 KB` gzipped):

```ts
import { createManifoldCore } from 'manifold-canvas/core';
```

## React & shadcn

```tsx
import { ManifoldCanvas } from 'manifold-canvas/react';

export function Hero() {
  return (
    <ManifoldCanvas
      mode="manifold"
      modes={['manifold', 'dag', 'ensemble']}
      showSettings={true}
      showHowTo={true}
      protectSelectors={['h1', 'p']}
    >
      <h1>Your Headline</h1>
      <p>Readable copy with automatic contour softening behind text.</p>
    </ManifoldCanvas>
  );
}
```

Install into a `shadcn/ui` project:

```bash
npx shadcn@latest add https://barqawiz.github.io/manifold-canvas/r/manifold-canvas.json
```

## Key Options

| Option | Default | Description |
| :--- | :--- | :--- |
| `mode` | `'manifold'` | Initial active topology: `'manifold'`, `'dag'`, or `'ensemble'`. |
| `modes` | `['manifold', 'dag', 'ensemble']` | Subset array or `{ manifold, dag, ensemble }` boolean map. At least 1 mode always stays active. |
| `showSettings` | `true` | Show or hide the floating `01/02/03` settings pill. |
| `showHowTo` | `true` | Show or hide the How-To menu item and explanation modal. |
| `theme` | `'auto'` | `'auto'`, `'paper'` (light), or `'lab'` (dark). |
| `colors` | Theme palette | Custom `{ primary, accent, line }` hex strings or `[r, g, b]` tuples. |
| `protectSelectors` | `['h1', '[data-manifold-protect]']` | Child selectors whose bounding box softens canvas opacity for clear text contrast. |
| `protectStrength` | `0.44` | Minimum opacity factor (`0..1`) directly behind protected text. |
| `interactive` | `true` | Pointer attraction and click shockwave ripples. |
| `reducedMotion` | `'auto'` | Respects `prefers-reduced-motion: reduce` when `'auto'`. |
| `storageKey` | `undefined` | Optional `localStorage` key to persist the user's selected mode. |

## Development

```bash
npm install
npm test
npm run build
```

## License

MIT
