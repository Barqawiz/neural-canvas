export type ManifoldMode = 'manifold' | 'dag' | 'ensemble';
export type ManifoldTheme = 'auto' | 'paper' | 'lab' | 'light' | 'dark';
export type RGBTuple = [number, number, number];
export type ColorInput = RGBTuple | string;

export interface ManifoldColors {
  primary?: ColorInput;
  accent?: ColorInput;
  line?: ColorInput;
}

export interface ManifoldCoreOptions {
  mode?: ManifoldMode;
  theme?: ManifoldTheme;
  colors?: ManifoldColors;
  protectSelectors?: string | string[] | false;
  protectStrength?: number;
  protectPadding?: number;
  protectMaxWidthRatio?: number;
  interactive?: boolean;
  ignoreClickSelector?: string;
  speed?: number;
  contourOpacity?: number;
  reducedMotion?: 'auto' | boolean;
  container?: HTMLElement | null;
  storageKey?: string | false;
  allowedModes?: readonly ManifoldMode[];
  onModeChange?: (mode: ManifoldMode) => void;
}

export interface TextShieldBounds {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  pad: number;
}

export interface ManifoldCoreInstance {
  readonly canvas: HTMLCanvasElement;
  readonly container: HTMLElement;
  getMode(): ManifoldMode;
  setMode(nextMode: ManifoldMode): void;
  setCoreOptions(next: Partial<ManifoldCoreOptions>): void;
  getTextShieldBounds(): TextShieldBounds | null;
  pulse(x?: number, y?: number): void;
  resize(): void;
  destroy(): void;
}

const { cos, sin, max, min, hypot, random, floor, abs, exp, atan2, round, PI } = Math;
const TAU = PI * 2;

export const VALID_MODES: readonly ManifoldMode[] = ['manifold', 'dag', 'ensemble'];

const PALETTES: RGBTuple[][] = [
  [
    [30, 67, 110],
    [194, 65, 12],
    [132, 126, 114]
  ],
  [
    [124, 168, 216],
    [232, 114, 70],
    [118, 122, 132]
  ]
];
const STAGES = [3, 4, 5, 4, 2];
const WELLS = [
  [0.6, 0.42, 1.08, 0.044, 0.115, 0.3],
  [0.32, 0.66, 0.78, 0.052, -0.095, 2.1],
  [0.76, 0.74, 0.72, 0.038, 0.088, 3.7],
  [0.22, 0.24, 0.62, 0.042, 0.102, 5.0]
];
const MS = [0, 0x41, 0x12, 0x42, 0x23, 0x4123, 0x13, 0x43, 0x43, 0x13, 0x1243, 0x23, 0x42, 0x12, 0x41, 0];
const IGNORE = 'a,button,input,select,textarea,video,label,[data-manifold-ignore],.hero-portrait-card,.mc-tuner';

const clamp = (v: number, lo: number, hi: number): number => max(lo, min(hi, v));
const rgba = (c: RGBTuple, a: number): string => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;

export function parseColor(input: ColorInput | undefined, fallback: RGBTuple): RGBTuple {
  if (!input) return fallback;
  if (Array.isArray(input)) return input.map(v => clamp(round(v), 0, 255)) as RGBTuple;
  const h = input.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(h)) {
    const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const m = input.match(/\d+/g);
  return m && m.length > 2 ? [+m[0] & 255, +m[1] & 255, +m[2] & 255] : fallback;
}

export function createManifoldCore(
  target: HTMLCanvasElement | HTMLElement | string,
  initial: ManifoldCoreOptions = {}
): ManifoldCoreInstance {
  if (typeof document === 'undefined') throw new Error('browser DOM required');
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) throw new Error(`Target not found: ${target}`);

  const isCvs = el instanceof HTMLCanvasElement;
  const container = isCvs ? initial.container || el.parentElement || document.body : el;
  const canvas = isCvs ? el : document.createElement('canvas');
  if (!isCvs) {
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
    container.prepend(canvas);
  }

  const ctx = canvas.getContext('2d')!;
  let o: ManifoldCoreOptions = { protectSelectors: ['h1', '[data-manifold-protect]'], ...initial };
  const allowed = (): readonly ManifoldMode[] =>
    o.allowedModes && o.allowedModes.length ? o.allowedModes : VALID_MODES;

  let mode: ManifoldMode =
    o.mode && allowed().includes(o.mode) ? o.mode : allowed()[0];
  if (o.storageKey) {
    try {
      const v = localStorage.getItem(o.storageKey) as ManifoldMode;
      if (allowed().includes(v)) mode = v;
    } catch {}
  }

  const isRed = (): boolean =>
    typeof o.reducedMotion === 'boolean'
      ? o.reducedMotion
      : !!matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  let W = 0,
    H = 0,
    vis = true,
    dead = false,
    raf = 0,
    lastMs = 0,
    simT = 0,
    cMix = mode === 'manifold' ? 1 : 0.35;
  let mx = -999,
    my = -999,
    mIn = false,
    smU = 0.72,
    smV = 0.44,
    smS = 0;
  let hasBox = false,
    bx1 = 0,
    by1 = 0,
    bx2 = 0,
    by2 = 0;

  const nodes: number[][] = [];
  const trails: number[][][] = [];
  STAGES.forEach((cnt, s) => {
    for (let k = 0; k < cnt; k++) {
      const dx = 0.08 + s * 0.21 + (random() - 0.5) * 0.02;
      const dy = 0.16 + ((k + 0.5) / cnt) * 0.68 + (random() - 0.5) * 0.025;
      nodes.push([dx, dy, 0, 0, dx, dy, nodes.length < 7 ? 2.6 : 1.9, random() * 0.25, random() * TAU, s]);
      trails.push([]);
    }
  });

  const dagE: number[][] = [];
  for (let s = 0; s < 4; s++) {
    const f: number[] = [],
      t: number[] = [];
    nodes.forEach((n, id) => (n[9] === s ? f.push(id) : n[9] === s + 1 && t.push(id)));
    f.forEach(fi =>
      t
        .slice()
        .sort((a, b) => abs(nodes[a][5] - nodes[fi][5]) - abs(nodes[b][5] - nodes[fi][5]))
        .slice(0, 2)
        .forEach(ti => dagE.push([fi, ti]))
    );
  }

  const ensE: number[][] = [];
  for (let h = 1; h <= 6; h++) ensE.push([h, 0], [h, (h % 6) + 1]);
  for (let m = 7; m < 18; m++) ensE.push([m, 1 + ((m - 7) % 6)]);

  const pkts = Array.from({ length: 10 }, (_, i) => [i, random(), 0.004 + random() * 0.0022, i % 3 ? 0 : 1]);
  const rips: number[][] = [];
  const grid = new Float32Array(1479);
  const hostRect = (): DOMRect => container.getBoundingClientRect();

  const basin = (u: number, v: number, t: number): number => {
    let z = smS > 0.01 ? 0.96 * smS * exp(-((u - smU) ** 2 + (v - smV) ** 2) / 0.056) : 0;
    for (const w of WELLS)
      z +=
        w[2] *
        exp(
          -((u - w[0] - cos(t * w[4] + w[5]) * 0.062) ** 2 + (v - w[1] - sin(t * w[4] * 1.12 + w[5]) * 0.062) ** 2) /
            (2 * w[3])
        );
    return z;
  };

  const stroke = (c: RGBTuple, a: number, lw: number, fn: () => void): void => {
    ctx.strokeStyle = rgba(c, a);
    ctx.lineWidth = lw;
    ctx.beginPath();
    fn();
    ctx.stroke();
  };

  const arc = (x: number, y: number, r: number, c: RGBTuple, a: number, lw?: number): void => {
    if (lw) stroke(c, a, lw, () => ctx.arc(x, y, r, 0, TAU));
    else {
      ctx.fillStyle = rgba(c, a);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
    }
  };

  const measure = (): void => {
    const dpr = min(devicePixelRatio || 1, 2);
    W = container.clientWidth || canvas.clientWidth || 0;
    H = container.clientHeight || canvas.clientHeight || 0;
    if (W > 0 && H > 0) {
      canvas.width = round(W * dpr);
      canvas.height = round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    hasBox = false;
    const s = o.protectSelectors;
    const q = s ? (Array.isArray(s) ? s.join(',') : s).trim() : '';
    if (!q || W <= 0 || H <= 0) return;
    const hr = hostRect();
    let x1 = 1e9,
      y1 = 1e9,
      x2 = -1e9,
      y2 = -1e9;
    try {
      container.querySelectorAll(q).forEach(it => {
        const r = it.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          x1 = min(x1, r.left - hr.left);
          y1 = min(y1, r.top - hr.top);
          x2 = max(x2, r.right - hr.left);
          y2 = max(y2, r.bottom - hr.top);
        }
      });
    } catch {}
    if (x1 < x2 && y1 < y2) {
      bx1 = max(0, x1);
      by1 = max(0, y1);
      bx2 = min(W > 760 ? W * (o.protectMaxWidthRatio ?? 0.62) : W, x2);
      by2 = min(H, y2);
      hasBox = bx2 > bx1 && by2 > by1;
    }
  };

  const ripple = (px: number, py: number): void => {
    rips.push([px, py, 4, max(W, H) * 0.46, 0.38]);
    for (const n of nodes) {
      const d = hypot(n[0] * W - px, n[1] * H - py);
      if (d < 240) n[7] = 0.9;
      if (mode === 'manifold') {
        const ang = atan2(n[1] * H - py, n[0] * W - px),
          p = max(0, 1 - d / 300) * 0.0045;
        n[2] += cos(ang) * p;
        n[3] += sin(ang) * p;
      }
    }
  };

  const draw = (tSec: number, step: number): void => {
    if (W <= 0 || H <= 0) return;
    const inter = o.interactive !== false;
    const fMin = clamp(o.protectStrength ?? 0.44, 0, 1);
    const pad = max(1, o.protectPadding ?? 28);
    const env = (px: number, py: number): number =>
      !hasBox || fMin > 0.999 || px < bx1 - pad || px > bx2 + pad || py < by1 - pad || py > by2 + pad
        ? 1
        : fMin + (1 - fMin) * min(1, hypot(max(0, bx1 - px, px - bx2), max(0, by1 - py, py - by2)) / pad);

    if (inter && mIn) {
      smU += (mx / W - smU) * 0.075;
      smV += (my / H - smV) * 0.075;
      smS += (1 - smS) * 0.065;
    } else smS *= 0.96;

    const th = o.theme || 'auto',
      rt = document.documentElement,
      sf = rt.dataset.surface || rt.dataset.theme || '';
    const base =
      PALETTES[
        th === 'lab' ||
        th === 'dark' ||
        (th === 'auto' &&
          (sf === 'lab' || sf === 'dark' || rt.classList.contains('dark') || document.body?.classList.contains('dark')))
          ? 1
          : 0
      ];
    const cPri = parseColor(o.colors?.primary, base[0]);
    const cAcc = parseColor(o.colors?.accent, base[1]);
    const cLin = parseColor(o.colors?.line, base[2]);

    ctx.clearRect(0, 0, W, H);

    cMix += ((mode === 'manifold' ? 1 : 0.35) - cMix) * 0.06;
    const cScale = cMix * max(0, o.contourOpacity ?? 1);
    if (cScale > 0.005) {
      for (let j = 0; j <= 28; j++)
        for (let i = 0; i <= 50; i++) grid[j * 51 + i] = basin(i / 50, j / 28, tSec);
      const lvls = mode === 'manifold' ? [0.24, 0.4, 0.57, 0.75, 0.95, 1.16] : [0.42, 0.78];
      const cw = W / 50,
        ch = H / 28;

      lvls.forEach((iso, li) => {
        const inner = li >= lvls.length - 2,
          mid = li >= lvls.length - 4 && !inner;
        const col = inner ? cAcc : mid ? cPri : cLin;
        const peak = (inner ? 0.33 : mid ? 0.25 : 0.18) * cScale;
        if (peak < 0.012) return;
        for (let j = 0; j < 28; j++) {
          const r0 = j * 51,
            y0 = j * ch,
            y1 = y0 + ch;
          for (let i = 0; i < 50; i++) {
            const v0 = grid[r0 + i],
              v1 = grid[r0 + i + 1],
              v2 = grid[r0 + 52 + i],
              v3 = grid[r0 + 51 + i];
            let code = MS[(v0 >= iso ? 1 : 0) | (v1 >= iso ? 2 : 0) | (v2 >= iso ? 4 : 0) | (v3 >= iso ? 8 : 0)];
            if (!code) continue;
            const x0 = i * cw,
              x1 = x0 + cw,
              a = peak * env((x0 + x1) * 0.5, (y0 + y1) * 0.5);
            if (a < 0.008) continue;
            const pts = [
              [x0 + ((iso - v0) / (v1 - v0 || 1e-5)) * cw, y0],
              [x1, y0 + ((iso - v1) / (v2 - v1 || 1e-5)) * ch],
              [x0 + ((iso - v3) / (v2 - v3 || 1e-5)) * cw, y1],
              [x0, y0 + ((iso - v0) / (v3 - v0 || 1e-5)) * ch]
            ];
            stroke(col, a, inner ? 1.35 : 1.08, () => {
              for (; code; code >>= 8) {
                const pA = pts[((code >> 4) & 15) - 1],
                  pB = pts[(code & 15) - 1];
                ctx.moveTo(pA[0], pA[1]);
                ctx.lineTo(pB[0], pB[1]);
              }
            });
          }
        }
      });
    }

    const red = isRed();
    if (mode === 'manifold') {
      for (let i = 0; i < 14; i++) {
        const n = nodes[i],
          tr = trails[i];
        if (!red) {
          const du = (basin(n[0] + 0.01, n[1], tSec) - basin(n[0] - 0.01, n[1], tSec)) * 50;
          const dv = (basin(n[0], n[1] + 0.01, tSec) - basin(n[0], n[1] - 0.01, tSec)) * 50;
          n[2] = n[2] * 0.915 + (du * 0.00024 + cos(tSec * 0.65 + n[8]) * 3e-5) * step;
          n[3] = n[3] * 0.915 + (dv * 0.00024 + sin(tSec * 0.65 + n[8]) * 3e-5) * step;
          n[0] += n[2];
          n[1] += n[3];
          if (
            (hypot(n[2], n[3]) < 1e-4 || n[0] < 0.03 || n[0] > 0.97 || n[1] < 0.05 || n[1] > 0.95) &&
            (random() < 0.022 || n[0] < 0.01 || n[0] > 0.99 || n[1] < 0.02 || n[1] > 0.98)
          ) {
            const ang = random() * TAU;
            n[0] = 0.54 + cos(ang) * (0.3 + random() * 0.14);
            n[1] = 0.48 + sin(ang) * (0.3 + random() * 0.12);
            n[2] = n[3] = 0;
            tr.length = 0;
          }
          tr.push([n[0] * W, n[1] * H]);
          if (tr.length > 16) tr.shift();
          n[7] *= 0.96;
        } else if (!tr.length) tr.push([n[0] * W, n[1] * H]);

        if (!tr.length) continue;
        const col = i % 3 ? cPri : cAcc;
        for (let k = 1; k < tr.length; k++) {
          const f = k / tr.length;
          stroke(col, f * 0.38 * env(tr[k][0], tr[k][1]), 1 + f * 1.1, () => {
            ctx.moveTo(tr[k - 1][0], tr[k - 1][1]);
            ctx.lineTo(tr[k][0], tr[k][1]);
          });
        }
        const hd = tr[tr.length - 1];
        arc(hd[0], hd[1], 2.35, col, 0.58 * env(hd[0], hd[1]));
      }
    } else {
      const cx0 = W > 860 ? 0.64 : 0.5,
        r1X = 0.23 / max(1.05, (W / H) * 0.62);
      const hubPos = (h: number): [number, number] => {
        const ang = ((h - 1) / 6) * TAU + tSec * 0.045;
        return [cx0 + cos(ang) * r1X, 0.45 + sin(ang) * 0.23];
      };

      nodes.forEach((n, i) => {
        let bx = n[4],
          by = n[5];
        if (mode === 'ensemble') {
          if (!i) {
            bx = cx0;
            by = 0.45;
          } else if (i <= 6) [bx, by] = hubPos(i);
          else {
            const hub = 1 + ((i - 7) % 6),
              [hx, hy] = hubPos(hub),
              sa = floor((i - 7) / 6) * PI - tSec * 0.09 + hub;
            bx = hx + cos(sa) * r1X * 0.38;
            by = hy + sin(sa) * 0.0874;
          }
        }
        let tx = bx + (red ? 0 : cos(tSec * 0.72 + n[8]) * 0.0055);
        let ty = by + (red ? 0 : sin(tSec * 0.65 + n[8]) * 0.0065);
        if (inter && mIn) {
          const dx = mx - n[0] * W,
            dy = my - n[1] * H,
            d = hypot(dx, dy);
          if (d < 200 && d > 1) {
            const p = (1 - d / 200) * 0.024;
            tx += (dx / W) * p;
            ty += (dy / H) * p;
          }
        }
        if (red) {
          n[0] = tx;
          n[1] = ty;
        } else {
          n[2] = (n[2] + (tx - n[0]) * 0.075) * 0.77;
          n[3] = (n[3] + (ty - n[1]) * 0.075) * 0.77;
          n[0] += n[2];
          n[1] += n[3];
          n[7] *= 0.95;
        }
      });

      const edges = mode === 'ensemble' ? ensE : dagE;
      if (mode === 'ensemble') {
        const cx = nodes[0][0] * W,
          cy = nodes[0][1] * H;
        ctx.save();
        ctx.setLineDash([4, 5]);
        arc(cx, cy, hypot(nodes[1][0] * W - cx, nodes[1][1] * H - cy), cPri, 0.16, 1.1);
        ctx.restore();
      }

      for (const [fi, ti] of edges) {
        const a = nodes[fi],
          b = nodes[ti],
          ax = a[0] * W,
          ay = a[1] * H,
          bx = b[0] * W,
          by = b[1] * H,
          midX = (ax + bx) * 0.5;
        stroke(cPri, (0.175 + max(a[7], b[7]) * 0.18) * env(midX, (ay + by) * 0.5), 1.15, () => {
          ctx.moveTo(ax, ay);
          if (mode === 'dag') ctx.bezierCurveTo(midX, ay, midX, by, bx, by);
          else ctx.lineTo(bx, by);
        });
      }

      if (!red) {
        for (const p of pkts) {
          const ed = edges[p[0] % edges.length];
          if ((p[1] += p[2] * step) >= 1) {
            p[1] = 0;
            nodes[ed[1]][7] = 0.85;
            const cands: number[] = [];
            edges.forEach((e, idx) => e[0] === ed[1] && cands.push(idx));
            p[0] = cands.length ? cands[floor(random() * cands.length)] : floor(random() * edges.length);
          }
          const cur = edges[p[0] % edges.length],
            a = nodes[cur[0]],
            b = nodes[cur[1]];
          const ax = a[0] * W,
            ay = a[1] * H,
            bx = b[0] * W,
            by = b[1] * H,
            t = p[1],
            mt = 1 - t;
          const px = mode === 'dag' ? mt ** 3 * ax + 3 * mt * t * ((ax + bx) * 0.5) + t ** 3 * bx : ax + (bx - ax) * t;
          const py = mode === 'dag' ? mt ** 3 * ay + 3 * mt * mt * t * ay + 3 * mt * t * t * by + t ** 3 * by : ay + (by - ay) * t;
          arc(px, py, 2.45, p[3] ? cAcc : cPri, 0.72 * env(px, py));
        }
      }

      nodes.forEach((n, i) => {
        const px = n[0] * W,
          py = n[1] * H,
          e = env(px, py),
          col = !i || n[7] > 0.45 ? cAcc : cPri;
        if (n[7] > 0.18) arc(px, py, n[6] + 2.5 + (1 - n[7]) * 4, col, n[7] * 0.28 * e, 1);
        arc(px, py, n[6], col, min(0.75, (0.4 + n[7] * 0.35) * e));
      });
    }

    for (let r = rips.length - 1; r >= 0; r--) {
      const rp = rips[r];
      rp[2] += 3.8 * step;
      rp[4] *= 0.96;
      if (rp[4] < 0.012 || rp[2] > rp[3]) rips.splice(r, 1);
      else arc(rp[0], rp[1], rp[2], cAcc, rp[4], 1.2);
    }
  };

  const refresh = (): void => {
    if (isRed()) draw(simT, 0);
  };

  const tick = (now: number): void => {
    if (dead) return;
    const sp = max(0, o.speed ?? 1);
    simT += (lastMs ? min(0.05, (now - lastMs) * 0.001) : 0.016) * sp;
    lastMs = now;
    if (vis && W > 0 && H > 0) draw(simT, sp);
    raf = isRed() ? 0 : requestAnimationFrame(tick);
  };

  const syncLoop = (): void => {
    if (dead) return;
    if (isRed()) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      draw(simT, 0);
    } else if (!raf) {
      lastMs = 0;
      raf = requestAnimationFrame(tick);
    }
  };

  const cleans: Array<() => void> = [];
  const on = (ev: string, fn: any, opt?: any): void => {
    container.addEventListener(ev, fn, opt);
    cleans.push(() => container.removeEventListener(ev, fn));
  };

  on(
    'mousemove',
    (e: MouseEvent) => {
      if (o.interactive === false) return;
      const r = hostRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      mIn = true;
    },
    { passive: true }
  );
  on('mouseleave', () => (mIn = false));
  on(
    'touchmove',
    (e: TouchEvent) => {
      if (o.interactive === false || !e.touches[0]) return;
      const r = hostRect();
      mx = e.touches[0].clientX - r.left;
      my = e.touches[0].clientY - r.top;
      mIn = true;
    },
    { passive: true }
  );
  on('touchend', () => (mIn = false), { passive: true });
  on('click', (e: MouseEvent) => {
    const ig = o.ignoreClickSelector ?? IGNORE;
    if (o.interactive === false || (ig && (e.target as Element)?.closest?.(ig))) return;
    const r = hostRect();
    ripple(e.clientX - r.left, e.clientY - r.top);
    refresh();
  });

  const onResize = (): void => {
    measure();
    refresh();
  };
  if (typeof ResizeObserver < 'u') {
    const ro = new ResizeObserver(onResize);
    ro.observe(container);
    cleans.push(() => ro.disconnect());
  }
  if (typeof IntersectionObserver < 'u') {
    const io = new IntersectionObserver(e => (vis = e[0]?.isIntersecting ?? true));
    io.observe(container);
    cleans.push(() => io.disconnect());
  }
  if (typeof MutationObserver < 'u') {
    const mo = new MutationObserver(refresh);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-surface', 'data-theme', 'class'] });
    cleans.push(() => mo.disconnect());
  }

  measure();
  syncLoop();

  return {
    canvas,
    container,
    getMode: () => mode,
    setMode(next: ManifoldMode) {
      if (!allowed().includes(next)) return;
      mode = next;
      if (o.storageKey) {
        try {
          localStorage.setItem(o.storageKey, next);
        } catch {}
      }
      if (next === 'manifold')
        nodes.forEach((n, idx) => {
          n[2] = n[3] = 0;
          trails[idx].length = 0;
        });
      o.onModeChange?.(next);
      refresh();
    },
    setCoreOptions(next: Partial<ManifoldCoreOptions>) {
      const rem = next.protectSelectors !== undefined || next.protectMaxWidthRatio !== undefined;
      o = { ...o, ...next };
      if (!allowed().includes(mode)) {
        this.setMode(allowed()[0]);
      } else if (next.mode && allowed().includes(next.mode) && next.mode !== mode) {
        this.setMode(next.mode);
      }
      if (rem) measure();
      syncLoop();
    },
    getTextShieldBounds: () =>
      hasBox ? { x1: bx1, y1: by1, x2: bx2, y2: by2, pad: max(1, o.protectPadding ?? 28) } : null,
    pulse(x?: number, y?: number) {
      ripple(x ?? W * 0.62, y ?? H * 0.45);
      refresh();
    },
    resize: onResize,
    destroy() {
      if (dead) return;
      dead = true;
      if (raf) cancelAnimationFrame(raf);
      cleans.forEach(fn => fn());
      if (!isCvs) canvas.remove();
    }
  };
}
