# neural-canvas

<p align="center">
  <a href="https://barqawiz.github.io/neural-canvas/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Barqawiz/neural-canvas/main/assets/media/header-story-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Barqawiz/neural-canvas/main/assets/media/header-story-light.png" />
      <img alt="neural-canvas: every line is a model learning" src="https://raw.githubusercontent.com/Barqawiz/neural-canvas/main/assets/media/header-story-light.png" width="100%" />
    </picture>
  </a>
</p>

[![npm version](https://img.shields.io/npm/v/neural-canvas?style=flat-square)](https://www.npmjs.com/package/neural-canvas)
[![jsDelivr](https://img.shields.io/badge/jsDelivr-CDN-e84d3d?style=flat-square&logo=jsdelivr&logoColor=white)](https://www.jsdelivr.com/package/npm/neural-canvas)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://github.com/Barqawiz/neural-canvas/blob/main/LICENSE)

Interactive AI and machine learning hero backgrounds for modern websites: **loss manifolds**, **multi-agent DAG flows**, and **agent consensus rings**.

`neural-canvas` runs in zero-dependency HTML5 Canvas, automatically softens background lines behind your headlines so text stays easy to read, and includes a configurable switcher plus a built-in "How It Works" popup.

| Try it | Link |
| --- | --- |
| Live Playground | [Open the playground](https://barqawiz.github.io/neural-canvas/) |
| 21st.dev Component | [View on 21st.dev](https://21st.dev/@iamspacecome/components/neural-canvas-hero) |

## HTML (CDN Script)

Drop into any static HTML page without a build step:

```html
<script src="https://cdn.jsdelivr.net/npm/neural-canvas@latest/dist/neural-canvas.min.js"></script>
<script>
  NeuralCanvas.create('#hero', {
    mode: 'manifold',
    modes: ['manifold', 'dag', 'ensemble'],
    showSettings: true,
    showHowTo: true,
    protectSelectors: ['h1', 'p']
  });
</script>
```

> Make sure your page has a matching container element such as `<div id="hero">` or `<section id="hero">`.

## JavaScript & TypeScript (npm)

```bash
npm install neural-canvas
```

```ts
import { createNeuralCanvas } from 'neural-canvas';

const sim = createNeuralCanvas('#hero', {
  mode: 'manifold',
  modes: ['manifold', 'dag', 'ensemble'], // keeps at least 1 mode visible
  showSettings: true,
  showHowTo: true,
  protectSelectors: ['h1', '.hero-subtitle']
});

// Optional runtime controls
sim.setMode('dag');
sim.openHowTo();
sim.pulse();
```

If you only want the lightweight canvas animation without the settings pill or popup (`<5 KB` gzipped):

```ts
import { createNeuralCore } from 'neural-canvas/core';
```

## React & Next.js

```tsx
import { NeuralCanvas } from 'neural-canvas/react';

export function Hero() {
  return (
    <NeuralCanvas
      mode="manifold"
      modes={['manifold', 'dag', 'ensemble']}
      showSettings={true}
      showHowTo={true}
      protectSelectors={['h1', 'p']}
    >
      <h1>Your Headline</h1>
      <p>Readable hero copy over live AI simulations.</p>
    </NeuralCanvas>
  );
}
```

> In Next.js App Router, add `'use client'` at the top of the file, and give `<NeuralCanvas>` a height via `className` or `style` (for example `min-h-[520px]`).

Or add directly with the `21st.dev` CLI ([view on 21st.dev](https://21st.dev/@iamspacecome/components/neural-canvas-hero)):

```bash
npx @21st-dev/cli add @iamspacecome/neural-canvas-hero
```

Or with the `shadcn` CLI, straight from this repo ([GitHub registry](https://ui.shadcn.com/docs/registry/github)):

```bash
npx shadcn@latest add Barqawiz/neural-canvas/neural-canvas
```

This installs the `neural-canvas` npm package and adds `components/ui/neural-canvas.tsx` to your project. To pin a version, add a tag or commit, for example `Barqawiz/neural-canvas/neural-canvas#main`.

## Under the Hood

Unlike generic particle backgrounds, each mode renders a real machine learning or multi-agent flow:

- **`01` Loss Manifold (`manifold`):** Draws a 2D loss surface `L(θ)` with momentum Stochastic Gradient Descent (SGD) particles stepping downhill into the lowest-error valley as your pointer moves.
- **`02` Multi-Agent DAG (`dag`):** Models a 5-stage Directed Acyclic Graph (DAG) pipeline where signals move forward from input through parallel specialist agents, evaluation checks, and output.
- **`03` Agent Consensus Ring (`ensemble`):** Connects six specialist agent groups around a central verification hub to cross-check signals, inspired by peer-reviewed IEEE clinical AI research.
- **Automatic Text Protection:** Detects your headline and text elements (`protectSelectors`) and lowers animation opacity right behind them so text stays sharp and readable.

## Configuration Options

| Option | Default | Description |
| :--- | :--- | :--- |
| `mode` | `'manifold'` | Initial active simulation: `'manifold'`, `'dag'`, or `'ensemble'`. |
| `modes` | `['manifold', 'dag', 'ensemble']` | Array or `{ manifold, dag, ensemble }` boolean map. Enforces at least 1 visible mode. |
| `showSettings` | `true` | Show or hide the floating `01/02/03` settings pill. |
| `showHowTo` | `true` | Show or hide the How-To menu item and explanation popup. |
| `theme` | `'auto'` | `'auto'`, `'paper'` (light), or `'lab'` (dark). |
| `colors` | Theme palette | Custom `{ primary, accent, line }` hex strings or `[r, g, b]` tuples. |
| `protectSelectors` | `['h1', '[data-manifold-protect]']` | Selectors inside the hero whose bounding box softens canvas opacity. |
| `protectStrength` | `0.44` | Minimum opacity multiplier (`0..1`) directly behind protected text. |
| `interactive` | `true` | Enable pointer attraction and click ripples. |
| `reducedMotion` | `'auto'` | Respects OS `prefers-reduced-motion: reduce` when set to `'auto'`. |
| `storageKey` | `undefined` | Optional `localStorage` key to remember the visitor's chosen mode. |

## Development

```bash
npm install
npm test
npm run build
```

## Showcase

Live websites using `neural-canvas`:

- **[ahmadai.com](https://ahmadai.com)** · Applied AI Architect & Multi-Agent Research Portfolio

Using `neural-canvas` on your site? Open a pull request editing `README.md` on `main` to add your showcase link here.

## License

MIT
