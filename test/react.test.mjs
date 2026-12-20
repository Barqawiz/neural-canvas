import assert from 'node:assert/strict';
import Module from 'node:module';
import { dirname, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function createMockDom() {
  const createEl = tag => {
    const el = {
      tagName: String(tag).toUpperCase(),
      style: { cssText: '' },
      dataset: {},
      children: [],
      attributes: {},
      clientWidth: 800,
      clientHeight: 600,
      width: 0,
      height: 0,
      classList: { contains: () => false, add() {}, remove() {} },
      setAttribute(k, v) {
        this.attributes[k] = String(v);
      },
      prepend(child) {
        this.children.unshift(child);
      },
      appendChild(child) {
        this.children.push(child);
        return child;
      },
      insertBefore(child, ref) {
        const idx = ref ? this.children.indexOf(ref) : -1;
        if (idx >= 0) this.children.splice(idx, 0, child);
        else this.children.unshift(child);
        return child;
      },
      get firstChild() {
        return this.children[0] || null;
      },
      querySelector: () => null,
      contains: () => false,
      remove() {},
      addEventListener() {},
      removeEventListener() {},
      querySelectorAll: () => [],
      getBoundingClientRect: () => ({ left: 0, top: 0, right: 800, bottom: 600, width: 800, height: 600 }),
      getContext: () => ({
        setTransform() {},
        clearRect() {},
        beginPath() {},
        stroke() {},
        fill() {},
        arc() {},
        moveTo() {},
        lineTo() {},
        bezierCurveTo() {},
        save() {},
        restore() {},
        setLineDash() {}
      })
    };
    return el;
  };

  class MockHTMLCanvasElement {}
  const docEl = createEl('html');
  const head = createEl('head');
  const body = createEl('body');

  const doc = {
    documentElement: docEl,
    head,
    body,
    createElement: tag => createEl(tag),
    getElementById: () => null,
    querySelector: () => null,
    addEventListener() {},
    removeEventListener() {}
  };

  return {
    doc,
    createHost: () => createEl('div'),
    HTMLCanvasElement: MockHTMLCanvasElement
  };
}

function createMiniReactHarness() {
  let cursor = 0;
  const hooks = [];
  let pendingEffects = [];
  const cleanups = [];

  const depsChanged = (prev, next) => {
    if (!prev || !next) return true;
    if (prev.length !== next.length) return true;
    for (let i = 0; i < prev.length; i++) {
      if (!Object.is(prev[i], next[i])) return true;
    }
    return false;
  };

  const reactMock = {
    useRef(initial) {
      const idx = cursor++;
      if (!(idx in hooks)) hooks[idx] = { current: initial };
      return hooks[idx];
    },
    useEffect(fn, deps) {
      const idx = cursor++;
      const prev = hooks[idx];
      if (!prev || depsChanged(prev.deps, deps)) {
        hooks[idx] = { deps, cleanup: prev?.cleanup };
        pendingEffects.push({ idx, fn });
      }
    }
  };

  const jsxRuntimeMock = {
    jsx(type, props) {
      return { type, props };
    },
    jsxs(type, props) {
      return { type, props };
    }
  };

  return {
    reactMock,
    jsxRuntimeMock,
    render(Component, props, hostEl) {
      cursor = 0;
      pendingEffects = [];
      const tree = Component(props);
      if (tree?.props?.ref && typeof tree.props.ref === 'object') {
        tree.props.ref.current = hostEl;
      }
      for (const eff of pendingEffects) {
        if (typeof hooks[eff.idx]?.cleanup === 'function') {
          hooks[eff.idx].cleanup();
        }
        const cleanup = eff.fn();
        hooks[eff.idx].cleanup = cleanup;
        if (typeof cleanup === 'function') cleanups[eff.idx] = cleanup;
      }
      return tree;
    },
    unmount() {
      for (const fn of cleanups) {
        if (typeof fn === 'function') fn();
      }
    }
  };
}

test('NeuralCanvas preserves user-selected mode across React re-renders with fresh prop identities', () => {
  const { doc, createHost, HTMLCanvasElement } = createMockDom();
  const harness = createMiniReactHarness();

  const prevGlobals = {
    document: globalThis.document,
    window: globalThis.window,
    HTMLCanvasElement: globalThis.HTMLCanvasElement,
    getComputedStyle: globalThis.getComputedStyle,
    requestAnimationFrame: globalThis.requestAnimationFrame,
    cancelAnimationFrame: globalThis.cancelAnimationFrame,
    devicePixelRatio: globalThis.devicePixelRatio,
    matchMedia: globalThis.matchMedia
  };

  globalThis.document = doc;
  globalThis.window = globalThis;
  globalThis.HTMLCanvasElement = HTMLCanvasElement;
  globalThis.getComputedStyle = () => ({ position: 'relative' });
  globalThis.requestAnimationFrame = () => 1;
  globalThis.cancelAnimationFrame = () => {};
  globalThis.devicePixelRatio = 1;
  globalThis.matchMedia = () => ({ matches: true });

  const origLoad = Module._load;
  Module._load = function patchedLoad(request, parent, isMain) {
    if (request === 'react') return harness.reactMock;
    if (request === 'react/jsx-runtime') return harness.jsxRuntimeMock;
    return origLoad.apply(this, arguments);
  };

  try {
    const req = Module.createRequire(import.meta.url);
    const reactDistPath = resolve(root, 'dist/react.cjs');
    delete req.cache[reactDistPath];
    const { NeuralCanvas } = req(reactDistPath);

    const hostEl = createHost();
    let instance = null;

    // Initial mount with mode="manifold"
    harness.render(
      NeuralCanvas,
      {
        mode: 'manifold',
        modes: ['manifold', 'dag', 'ensemble'],
        protectSelectors: ['h1', 'p'],
        colors: { primary: '#1E436E' },
        showSettings: false,
        showHowTo: false,
        onReady: inst => {
          instance = inst;
        }
      },
      hostEl
    );

    assert.ok(instance, 'onReady should receive the NeuralCanvas instance');
    assert.equal(instance.getMode(), 'manifold');

    // Visitor switches mode via setMode('dag')
    instance.setMode('dag');
    assert.equal(instance.getMode(), 'dag');

    // Parent re-renders with the same prop values (new array/object identities)
    harness.render(
      NeuralCanvas,
      {
        mode: 'manifold',
        modes: ['manifold', 'dag', 'ensemble'],
        protectSelectors: ['h1', 'p'],
        colors: { primary: '#1E436E' },
        showSettings: false,
        showHowTo: false
      },
      hostEl
    );

    assert.equal(instance.getMode(), 'dag', 're-rendering with unchanged props must keep user-selected mode');

    // Parent re-renders changing a non-mode option while mode prop stays unchanged
    harness.render(
      NeuralCanvas,
      {
        mode: 'manifold',
        theme: 'lab',
        modes: ['manifold', 'dag', 'ensemble'],
        protectSelectors: ['h1', 'p'],
        colors: { primary: '#1E436E' },
        showSettings: false,
        showHowTo: false
      },
      hostEl
    );

    assert.equal(instance.getMode(), 'dag', 'updating non-mode options must not reset user-selected mode');

    // Parent explicitly changes the controlled mode prop
    harness.render(
      NeuralCanvas,
      {
        mode: 'ensemble',
        theme: 'lab',
        modes: ['manifold', 'dag', 'ensemble'],
        protectSelectors: ['h1', 'p'],
        colors: { primary: '#1E436E' },
        showSettings: false,
        showHowTo: false
      },
      hostEl
    );

    assert.equal(instance.getMode(), 'ensemble', 'explicitly changing the mode prop should update the active mode');

    harness.unmount();
  } finally {
    Module._load = origLoad;
    for (const [k, v] of Object.entries(prevGlobals)) {
      if (v === undefined) delete globalThis[k];
      else globalThis[k] = v;
    }
  }
});
