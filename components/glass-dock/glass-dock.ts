/*!
 * Glass Dock · Motionmart · Liquid Glass pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A frosted tab bar whose active indicator is a drop of liquid: it stretches toward the tapped
 * tab, a trailing drop follows and merges back in (goo), then it wobbles into place.
 */

export interface DockItem {
  label: string;
  /** SVG path data on a 24px grid (stroke icons). */
  icon: string;
}

export interface GlassDockOptions {
  items?: DockItem[];
  value?: number;
  label?: string;
  onChange?: (index: number) => void;
  /** Showcase mode: taps through the tabs on a loop. */
  autoplay?: number | false;
}

export interface GlassDock {
  readonly value: number;
  setValue(index: number): void;
  destroy(): void;
}

const DEFAULT_ITEMS: DockItem[] = [
  { label: 'Home', icon: 'M4 11.5 12 5l8 6.5M6.5 10v9.5h11V10' },
  { label: 'Search', icon: 'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm4.5 10.5L20 20' },
  { label: 'Library', icon: 'M5.5 4.5v15M9.5 4.5v15m3.7-14.3 4.6 14.1' },
  { label: 'Profile', icon: 'M12 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM5 19.5c1.2-3.4 3.9-5 7-5s5.8 1.6 7 5' },
];

const CSS = `
.mmgd,.mmgd *,.mmgd *::before,.mmgd *::after{box-sizing:border-box}
.mmgd{--mmgd-accent:var(--glass-accent,#7fe7ff);--mmgd-ink:var(--glass-ink,#04161c);position:relative;display:inline-flex;gap:4px;padding:8px;border-radius:30px;
background:linear-gradient(180deg,rgb(255 255 255/.14),rgb(255 255 255/.05));backdrop-filter:blur(22px) saturate(170%);-webkit-backdrop-filter:blur(22px) saturate(170%);
box-shadow:inset 0 1px 0 rgb(255 255 255/.35),inset 0 0 0 1px rgb(255 255 255/.12),0 24px 50px -18px rgb(0 0 0/.7);isolation:isolate}
.mmgd svg.mmgd__goo{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:-1;pointer-events:none}
.mmgd__tab{appearance:none;border:0;background:none;cursor:pointer;width:64px;height:56px;border-radius:22px;display:grid;place-items:center;gap:2px;
color:rgb(255 255 255/.7);font:600 10.5px/1 var(--mm-font-body,system-ui,sans-serif);transition:color .25s;-webkit-tap-highlight-color:transparent}
.mmgd__tab svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .4s cubic-bezier(.2,1.5,.4,1)}
.mmgd__tab[aria-current=page]{color:var(--mmgd-ink)}
.mmgd__tab[aria-current=page] svg{transform:translateY(-1px) scale(1.08)}
.mmgd__tab:focus-visible{outline:2px solid var(--mmgd-accent);outline-offset:2px}
:where([data-theme=light]) .mmgd__tab{color:rgb(0 0 0/.6)}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmgd-css')) return;
  const s = document.createElement('style');
  s.id = 'mmgd-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
let uid = 0;
const NS = 'http://www.w3.org/2000/svg';

export function createGlassDock(host: HTMLElement, opts: GlassDockOptions = {}): GlassDock {
  injectCss();
  const id = `mmgd${++uid}`;
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = opts.items ?? DEFAULT_ITEMS;
  let value = Math.max(0, Math.min(items.length - 1, opts.value ?? 0));

  const root = document.createElement('nav');
  root.className = 'mmgd';
  root.setAttribute('aria-label', opts.label ?? 'Main');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'mmgd__goo');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<defs><filter id="${id}g" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="7"/>
    <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -11"/></filter>
    <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="var(--mmgd-accent)"/><stop offset="1" stop-color="var(--mmgd-accent)"/></linearGradient></defs>
    <g filter="url(#${id}g)" fill="url(#${id}f)"><ellipse class="l"/><circle class="t"/></g>`;
  root.append(svg);
  const lead = svg.querySelector('.l') as SVGEllipseElement;
  const trail = svg.querySelector('.t') as SVGCircleElement;
  const tabs = items.map((it, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mmgd__tab';
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${it.icon}"/></svg><span>${it.label.replace(/</g, '&lt;')}</span>`;
    b.addEventListener('click', () => select(i, true));
    root.append(b);
    return b;
  });
  host.append(root);

  const L = { x: 0, v: 0 }, T = { x: 0, v: 0 };
  let raf = 0, last = 0;
  const cx = (i: number) => tabs[i]!.offsetLeft + tabs[i]!.offsetWidth / 2;
  const cy = () => tabs[0]!.offsetTop + tabs[0]!.offsetHeight / 2;

  function paint() {
    const s = Math.min(Math.abs(L.v) / 900, 0.6);
    lead.setAttribute('cx', L.x.toFixed(2));
    lead.setAttribute('cy', String(cy()));
    lead.setAttribute('rx', (27 * (1 + s)).toFixed(2));
    lead.setAttribute('ry', (25 / (1 + s * 0.6)).toFixed(2));
    trail.setAttribute('cx', T.x.toFixed(2));
    trail.setAttribute('cy', String(cy()));
    trail.setAttribute('r', Math.max(10, 22 - Math.abs(L.x - T.x) * 0.08).toFixed(2));
  }
  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    const x = cx(value);
    for (let s = 0; s < dt; s += 1 / 240) {
      const h = Math.min(1 / 240, dt - s);
      L.v += (-480 * (L.x - x) - 22 * L.v) * h;
      L.x += L.v * h;
      T.v += (-150 * (T.x - x) - 14 * T.v) * h;
      T.x += T.v * h;
    }
    paint();
    const done = Math.abs(L.x - x) < 0.05 && Math.abs(T.x - x) < 0.05 && Math.abs(L.v) + Math.abs(T.v) < 1;
    raf = done ? 0 : requestAnimationFrame(tick);
  }
  function kick() {
    if (reduced()) {
      L.x = T.x = cx(value);
      L.v = T.v = 0;
      paint();
      return;
    }
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }
  function sync() {
    tabs.forEach((b, i) => (i === value ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  }
  function select(i: number, user: boolean) {
    if (i === value) return;
    value = i;
    sync();
    kick();
    if (user) opts.onChange?.(i);
  }
  root.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const n = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : -1;
    if (n >= 0) {
      e.preventDefault();
      tabs[n]!.focus();
    }
  });
  sync();
  const place = () => {
    L.x = T.x = cx(value);
    paint();
  };
  place();
  document.fonts?.ready.then(place);

  let timer = 0;
  if (opts.autoplay) timer = window.setInterval(() => document.visibilityState === 'visible' && select((value + 1 + Math.floor(Math.random() * (items.length - 1))) % items.length, false), opts.autoplay);

  return {
    get value() {
      return value;
    },
    setValue: (i) => select(Math.max(0, Math.min(items.length - 1, i)), false),
    destroy() {
      cancelAnimationFrame(raf);
      clearInterval(timer);
      root.remove();
    },
  };
}


/** Recolor: Liquid Glass components read --glass-accent / --glass-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--glass-accent': accent, '--glass-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#04161c';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#04161c' : '#ffffff';
}
