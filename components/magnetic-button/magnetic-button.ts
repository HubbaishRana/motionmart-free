/*!
 * Magnetic Button · Motionmart · Hover FX pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A button that pulls toward the cursor before you even reach it. The label travels further
 * than the body (parallax), a soft light follows the pointer, and it snaps home with a wobble.
 */

export interface MagneticButtonOptions {
  label?: string;
  /** Pull radius around the button in px. Default 90. */
  radius?: number;
  onClick?: () => void;
  /** Showcase mode: an invisible cursor orbits it. */
  autoplay?: boolean;
}

export interface MagneticButton {
  destroy(): void;
}

const CSS = `
.mmmb,.mmmb *,.mmmb *::before,.mmmb *::after{box-sizing:border-box}
.mmmb{--mmmb-accent:var(--hover-accent,#ff5fa8);--mmmb-ink:var(--hover-ink,#1d0010);position:relative;display:inline-block;padding:var(--mmmb-r,90px);margin:calc(var(--mmmb-r,90px) * -1)}
.mmmb__btn{position:relative;appearance:none;border:0;cursor:pointer;height:56px;padding:0 30px;border-radius:999px;overflow:hidden;isolation:isolate;
background:var(--mmmb-accent);color:var(--mmmb-ink);font:600 16px/1 var(--mm-font-body,system-ui,sans-serif);will-change:transform;
box-shadow:0 14px 30px -12px color-mix(in oklab,var(--mmmb-accent) 70%,transparent)}
.mmmb__btn::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(90px circle at var(--mx,50%) var(--my,50%),rgb(255 255 255/.55),transparent 65%);
opacity:var(--glow,0);transition:opacity .25s}
.mmmb__label{display:inline-block;will-change:transform}
.mmmb__btn:focus-visible{outline:2px solid var(--mmmb-accent);outline-offset:4px}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmmb-css')) return;
  const s = document.createElement('style');
  s.id = 'mmmb-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

export function createMagneticButton(host: HTMLElement, opts: MagneticButtonOptions = {}): MagneticButton {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = opts.radius ?? 90;
  const zone = document.createElement('div');
  zone.className = 'mmmb';
  zone.style.setProperty('--mmmb-r', `${R}px`);
  zone.innerHTML = `<button class="mmmb__btn" type="button"><span class="mmmb__label"></span></button>`;
  const btn = zone.querySelector('button')!;
  const label = zone.querySelector('.mmmb__label') as HTMLElement;
  label.textContent = opts.label ?? 'Get started';
  btn.addEventListener('click', () => opts.onClick?.());
  host.append(zone);

  const b = { x: 0, y: 0, vx: 0, vy: 0 };
  let tx = 0, ty = 0, raf = 0, last = performance.now(), t = 0, inside = false;
  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    t += dt;
    if (opts.autoplay && !inside) {
      const a = t * 1.3;
      const px = Math.cos(a) * (60 + 30 * Math.sin(t * 0.7)), py = Math.sin(a) * 40;
      tx = px * 0.35;
      ty = py * 0.35;
      btn.style.setProperty('--glow', '1');
      btn.style.setProperty('--mx', `${50 + px * 0.6}%`);
      btn.style.setProperty('--my', `${50 + py * 0.8}%`);
    }
    for (let s = 0; s < dt; s += 1 / 240) {
      const h = Math.min(1 / 240, dt - s);
      b.vx += (-260 * (b.x - tx) - 14 * b.vx) * h;
      b.vy += (-260 * (b.y - ty) - 14 * b.vy) * h;
      b.x += b.vx * h;
      b.y += b.vy * h;
    }
    btn.style.transform = `translate(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px)`;
    label.style.transform = `translate(${(b.x * 0.45).toFixed(2)}px, ${(b.y * 0.45).toFixed(2)}px)`;
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  zone.addEventListener('pointermove', (e) => {
    if (reduced()) return;
    inside = true;
    const r = btn.getBoundingClientRect();
    const cx = r.left + r.width / 2 - b.x, cy = r.top + r.height / 2 - b.y;
    tx = (e.clientX - cx) * 0.35;
    ty = (e.clientY - cy) * 0.35;
    btn.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    btn.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    btn.style.setProperty('--glow', '1');
  });
  zone.addEventListener('pointerleave', () => {
    inside = false;
    tx = ty = 0;
    btn.style.setProperty('--glow', '0');
  });

  return {
    destroy() {
      cancelAnimationFrame(raf);
      zone.remove();
    },
  };
}


/** Recolor: Hover FX components read --hover-accent / --hover-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--hover-accent': accent, '--hover-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#1d0010';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#1d0010' : '#ffffff';
}
