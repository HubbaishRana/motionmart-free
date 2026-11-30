/*!
 * Usage Meter · Motionmart · Synapse pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * A usage bar filled with flowing light. The fill springs to new values while the number counts,
 * it warms to amber near the limit and turns red when the limit is reached.
 */

export interface UsageMeterOptions {
  used: number;
  total: number;
  /** e.g. "Monthly tokens". */
  label?: string;
  /** Small line under the bar, e.g. "Resets in 12 days". */
  note?: string;
  /** Formats the numbers. Default: 12,400 */
  format?: (n: number) => string;
  /** Showcase mode: fills up and resets on a loop. */
  autoplay?: boolean;
}

export interface UsageMeter {
  set(used: number, total?: number): void;
  destroy(): void;
}

const CSS = `
.mmum,.mmum *,.mmum *::before,.mmum *::after{box-sizing:border-box}
.mmum{--mmum-accent:var(--synapse-accent,#9d8cff);--tone:var(--mmum-accent);width:100%;max-width:420px;font:14px/1.3 var(--mm-font-body,system-ui,sans-serif);color:var(--mm-text,#f2f4f1)}
.mmum[data-level=warn]{--tone:var(--mm-warning,#ffb547)}
.mmum[data-level=full]{--tone:var(--mm-danger,#ff5c5c)}
.mmum__top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:10px}
.mmum__label{font-weight:600}
.mmum__num{font-variant-numeric:tabular-nums;color:var(--mm-text-2,#a3a9a6)}
.mmum__num b{color:var(--mm-text,#f2f4f1);font-weight:600}
.mmum__track{position:relative;height:10px;border-radius:99px;overflow:hidden;background:var(--mm-surface-3,#1e2227);box-shadow:inset 0 1px 2px rgb(0 0 0/.35)}
.mmum__fill{position:absolute;inset:0;border-radius:inherit;transform-origin:0 50%;transform:scaleX(0);
background:linear-gradient(90deg,color-mix(in oklab,var(--tone) 55%,transparent),var(--tone));box-shadow:0 0 16px color-mix(in oklab,var(--tone) 60%,transparent);
transition:background .4s,box-shadow .4s}
.mmum__fill::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 0 35%,rgb(255 255 255/.55) 50%,transparent 65% 100%) 0 0/50% 100%;
animation:mmum-flow 1.8s linear infinite;mix-blend-mode:overlay}
@keyframes mmum-flow{from{background-position:-50% 0}to{background-position:250% 0}}
.mmum[data-level=full] .mmum__track{animation:mmum-pulse 1.4s ease-in-out infinite}
@keyframes mmum-pulse{50%{box-shadow:inset 0 1px 2px rgb(0 0 0/.35),0 0 0 3px color-mix(in oklab,var(--tone) 25%,transparent)}}
.mmum__note{margin-top:8px;font-size:12.5px;color:var(--mm-text-3,#6b716e)}
.mmum[data-level=warn] .mmum__note,.mmum[data-level=full] .mmum__note{color:var(--tone)}
@media (prefers-reduced-motion:reduce){.mmum__fill::after,.mmum[data-level=full] .mmum__track{animation:none}}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmum-css')) return;
  const s = document.createElement('style');
  s.id = 'mmum-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

export function createUsageMeter(host: HTMLElement, opts: UsageMeterOptions): UsageMeter {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = opts.format ?? ((n: number) => Math.round(n).toLocaleString());
  let used = opts.used, total = Math.max(1, opts.total);
  const baseNote = opts.note ?? '';

  const root = document.createElement('div');
  root.className = 'mmum';
  root.innerHTML = `
    <div class="mmum__top"><span class="mmum__label"></span><span class="mmum__num"><b></b> / <span></span></span></div>
    <div class="mmum__track" role="meter" aria-valuemin="0"><span class="mmum__fill"></span></div>
    <div class="mmum__note"></div>`;
  host.append(root);
  (root.querySelector('.mmum__label') as HTMLElement).textContent = opts.label ?? 'Usage';
  const numUsed = root.querySelector('.mmum__num b') as HTMLElement;
  const numTotal = root.querySelector('.mmum__num span') as HTMLElement;
  const track = root.querySelector('.mmum__track') as HTMLElement;
  const fill = root.querySelector('.mmum__fill') as HTMLElement;
  const note = root.querySelector('.mmum__note') as HTMLElement;
  track.setAttribute('aria-label', opts.label ?? 'Usage');

  const s = { x: 0, v: 0 }; // fill fraction spring
  let shown = 0; // counted number
  let raf = 0, last = 0;

  function paint() {
    fill.style.transform = `scaleX(${Math.max(0, Math.min(1.02, s.x)).toFixed(4)})`;
    numUsed.textContent = fmt(shown);
  }
  function sync() {
    const p = used / total;
    root.dataset.level = p >= 1 ? 'full' : p >= 0.9 ? 'warn' : 'ok';
    numTotal.textContent = fmt(total);
    track.setAttribute('aria-valuemax', String(total));
    track.setAttribute('aria-valuenow', String(Math.min(used, total)));
    track.setAttribute('aria-valuetext', `${fmt(used)} of ${fmt(total)} used`);
    note.textContent = p >= 1 ? 'Limit reached. Upgrade or wait for the reset.' : p >= 0.9 ? `${Math.round((1 - p) * 100)}% left${baseNote ? ` · ${baseNote}` : ''}` : baseNote;
  }
  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    const target = Math.min(1, used / total);
    for (let t = 0; t < dt; t += 1 / 240) {
      const h = Math.min(1 / 240, dt - t);
      s.v += (-170 * (s.x - target) - 19 * s.v) * h;
      s.x += s.v * h;
    }
    shown += (used - shown) * Math.min(1, dt * 7);
    paint();
    const done = Math.abs(s.x - target) < 0.0005 && Math.abs(s.v) < 0.001 && Math.abs(shown - used) < 0.5;
    if (done) {
      shown = used;
      paint();
    }
    raf = done ? 0 : requestAnimationFrame(tick);
  }
  function kick() {
    if (reduced()) {
      s.x = Math.min(1, used / total);
      shown = used;
      paint();
      return;
    }
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  sync();
  kick();

  let timer = 0;
  if (opts.autoplay) {
    const step = () => {
      used = used >= total ? total * 0.38 : Math.min(total, used + total * (0.12 + Math.random() * 0.1));
      sync();
      kick();
      timer = window.setTimeout(step, used >= total ? 2200 : 1100);
    };
    timer = window.setTimeout(step, 900);
  }

  return {
    set(u, t) {
      used = Math.max(0, u);
      if (t) total = Math.max(1, t);
      sync();
      kick();
    },
    destroy() {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      root.remove();
    },
  };
}

/** Recolor: Synapse components read --synapse-accent / --synapse-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--synapse-accent': accent, '--synapse-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#0b0820';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#0b0820' : '#ffffff';
}
