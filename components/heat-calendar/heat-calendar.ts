/*!
 * Heat Calendar · Motionmart · Signal pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A contribution heatmap with a pulse: touch any day and a ripple spreads across the grid from
 * that cell, each square lifting by its distance from the touch. Arrow keys move a focus ring
 * day by day with the value read out. No dependencies.
 */

export interface HeatCalendarOptions {
  title?: string;
  /** Values per day, oldest first. Length is weeks × 7. */
  values?: number[];
  weeks?: number;
  /** Showcase mode: ripples start by themselves. */
  autoplay?: boolean;
}

export interface HeatCalendar {
  destroy(): void;
}

const CSS = `
.mmhc,.mmhc *,.mmhc *::before,.mmhc *::after{box-sizing:border-box}
.mmhc{--mmhc-a:var(--signal-accent,#12d6c8);width:480px;max-width:100%;padding:18px;border-radius:20px;box-sizing:border-box;background:var(--mm-surface-1,#0f1114);
box-shadow:inset 0 0 0 1px var(--mm-line,rgb(255 255 255/.08));color:var(--mm-text,#f2f4f1);font:13px/1.4 var(--mm-font-body,system-ui,sans-serif)}
.mmhc__hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px}
.mmhc__hd b{font-size:14px;font-weight:600}
.mmhc__hd span{color:var(--mm-text-2,#a3a9a6);font-variant-numeric:tabular-nums}
.mmhc__g{display:grid;grid-auto-flow:column;grid-template-rows:repeat(7,1fr);gap:3px;outline:none}
.mmhc__g:focus-visible{box-shadow:0 0 0 2px var(--mmhc-a);border-radius:6px}
.mmhc__g i{aspect-ratio:1;border-radius:3px;background:var(--mmhc-a);will-change:transform}
.mmhc__g i[data-f]{box-shadow:0 0 0 2px var(--mm-text,#fff)}
.mmhc__lg{display:flex;justify-content:flex-end;align-items:center;gap:3px;margin-top:10px;font-size:11px;color:var(--mm-text-3,rgb(255 255 255/.4))}
.mmhc__lg i{width:10px;height:10px;border-radius:2px;background:var(--mmhc-a)}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmhc-css')) return;
  const s = document.createElement('style');
  s.id = 'mmhc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

export function createHeatCalendar(host: HTMLElement, opts: HeatCalendarOptions = {}): HeatCalendar {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const weeks = opts.weeks ?? 26;
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const values = opts.values ?? Array.from({ length: weeks * 7 }, (_, i) => {
    const wk = (i % 7) < 5 ? 1 : 0.35; // quieter weekends
    return Math.max(0, Math.round((rnd() ** 1.6) * 12 * wk + (i / (weeks * 7)) * 4));
  });
  const max = Math.max(...values, 1);
  const root = document.createElement('div');
  root.className = 'mmhc';
  root.innerHTML = `<div class="mmhc__hd"><b></b><span aria-live="polite"></span></div><div class="mmhc__g" tabindex="0" role="grid" aria-label="Activity per day. Arrow keys move."></div>
    <div class="mmhc__lg" aria-hidden="true">Less <i style="opacity:.12"></i><i style="opacity:.35"></i><i style="opacity:.6"></i><i style="opacity:.85"></i><i></i> More</div>`;
  root.querySelector('.mmhc__hd b')!.textContent = opts.title ?? `${values.reduce((a, b) => a + b, 0).toLocaleString()} commits in ${weeks} weeks`;
  host.append(root);
  const grid = root.querySelector('.mmhc__g') as HTMLElement;
  const readout = root.querySelector('.mmhc__hd span')!;
  const cells = values.map((v, i) => {
    const el = document.createElement('i');
    el.style.opacity = String(v === 0 ? 0.08 : 0.15 + (v / max) * 0.85);
    el.setAttribute('aria-hidden', 'true');
    el.addEventListener('pointerenter', () => {
      user = true;
      ripple(i);
      focusCell(i);
    });
    grid.append(el);
    return el;
  });
  type R = { c: number; r: number; t: number };
  const ripples: R[] = [];
  const pos = (i: number) => ({ c: Math.floor(i / 7), r: i % 7 });
  const day = (i: number) => {
    const d = new Date();
    d.setDate(d.getDate() - (values.length - 1 - i));
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };
  let focusI = values.length - 1, user = false;
  function focusCell(i: number) {
    cells[focusI]?.removeAttribute('data-f');
    focusI = i;
    cells[i]!.setAttribute('data-f', '');
    readout.textContent = `${day(i)} · ${values[i]} commits`;
  }
  function ripple(i: number) {
    if (reduced()) return;
    const p = pos(i);
    ripples.push({ ...p, t: 0 });
    if (ripples.length > 4) ripples.shift();
  }
  grid.addEventListener('keydown', (e) => {
    const m: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };
    const d = m[e.key];
    if (d === undefined) return;
    e.preventDefault();
    user = true;
    const n = Math.max(0, Math.min(values.length - 1, focusI + d));
    focusCell(n);
    ripple(n);
  });
  focusCell(focusI);
  let raf = 0, last = performance.now(), t = 0;
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    if (opts.autoplay && !user && t > 1.6) {
      t = 0;
      const i = Math.floor(rnd() * values.length);
      ripple(i);
      focusCell(i);
    }
    for (const r of ripples) r.t += dt;
    while (ripples.length && ripples[0]!.t > 2.2) ripples.shift();
    cells.forEach((el, i) => {
      const p = pos(i);
      let lift = 0;
      for (const r of ripples) {
        const d = Math.hypot(p.c - r.c, (p.r - r.r) * 1.2);
        // a ring travelling outward at ~18 cells/s that fades as it goes
        const front = r.t * 18;
        lift += Math.exp(-((d - front) ** 2) / 4) * Math.max(0, 1 - r.t / 2.2);
      }
      el.style.transform = lift > 0.01 ? `translateY(${(-lift * 4).toFixed(2)}px) scale(${(1 + lift * 0.35).toFixed(3)})` : '';
    });
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return {
    destroy() {
      cancelAnimationFrame(raf);
      root.remove();
    },
  };
}


/** Recolor: Signal components read --signal-accent / --signal-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--signal-accent': accent, '--signal-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#00201d';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#00201d' : '#ffffff';
}
