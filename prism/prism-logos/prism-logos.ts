/*!
 * Prism Logos · Motionmart · Prism pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * The social-proof strip: customer wordmarks sit in quiet grey until a band of spectrum light
 * passes over them, following the cursor (or sweeping by itself). Plain text logos, so you swap
 * in your own names or SVGs. No dependencies.
 */

export interface PrismLogosOptions {
  label?: string;
  /** Wordmarks shown in the strip. */
  names?: string[];
  /** Showcase mode: the light sweeps by itself until the pointer arrives. Default true. */
  autoplay?: boolean;
}

export interface PrismLogos {
  destroy(): void;
}

const CSS = `
.mmpl,.mmpl *,.mmpl *::before,.mmpl *::after{box-sizing:border-box}
.mmpl{--mmpl-accent:var(--prism-accent,#b9a6ff);width:100%;padding:40px 6% 46px;background:#06060b;color:#fff;font:15px/1.5 var(--mm-font-body,system-ui,sans-serif);text-align:center}
.mmpl p{margin:0 0 22px;font-size:14px;color:rgb(255 255 255/.5)}
.mmpl__row{position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:18px 52px}
.mmpl__l{font:700 24px/1.2 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.03em;color:transparent;-webkit-background-clip:text;background-clip:text;
background-repeat:no-repeat;background-image:linear-gradient(90deg,transparent,#ff3b3b 18%,#ffe14d 34%,#4dff88 50%,#3bd1ff 66%,#a64dff 82%,transparent),linear-gradient(#4f4f5c,#4f4f5c);
background-size:240px 100%,100% 100%;user-select:none}
.mmpl__l:nth-child(3n+2){font-family:Georgia,serif;font-style:italic;font-weight:600}
.mmpl__l:nth-child(3n){text-transform:uppercase;letter-spacing:.12em;font-size:17px;line-height:1.75}
@media (prefers-reduced-motion:reduce){.mmpl__l{background-size:0 0,100% 100%}}
.mmpl ::selection{background:var(--prism-accent,#b9a6ff);color:#0b0820}
.mmpl *{scrollbar-color:rgb(255 255 255/.25) transparent}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmpl-css')) return;
  const s = document.createElement('style');
  s.id = 'mmpl-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

export function createPrismLogos(host: HTMLElement, opts: PrismLogosOptions = {}): PrismLogos {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.createElement('section');
  root.className = 'mmpl';
  root.innerHTML = '<p></p><div class="mmpl__row" role="list"></div>';
  root.querySelector('p')!.textContent = opts.label ?? 'Research teams at 2,000+ companies think in Prism';
  const row = root.querySelector('.mmpl__row') as HTMLElement;
  const logos = (opts.names ?? ['Northwind', 'Lumen', 'ARCWAY', 'Quill', 'Mossgrove', 'PARCEL', 'Tidewater']).map((n) => {
    const s = document.createElement('span');
    s.className = 'mmpl__l';
    s.setAttribute('role', 'listitem');
    s.textContent = n;
    row.append(s);
    return s;
  });
  host.append(root);

  let x = -400, tx = -400, inside = false, raf = 0, last = performance.now(), t = 0;
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    const w = row.clientWidth;
    if (!inside && opts.autoplay !== false) tx = ((t * 260) % (w + 700)) - 350;
    x += (tx - x) * Math.min(1, dt * (inside ? 10 : 30));
    if (!reduced())
      for (const l of logos) {
        // every logo samples the same band, so the light reads as one beam crossing the row
        l.style.backgroundPosition = `${(x - l.offsetLeft - 120).toFixed(1)}px 0, 0 0`;
      }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  row.addEventListener('pointermove', (e) => {
    inside = true;
    tx = e.clientX - row.getBoundingClientRect().left;
  });
  row.addEventListener('pointerleave', () => (inside = false));

  return {
    destroy() {
      cancelAnimationFrame(raf);
      root.remove();
    },
  };
}


/** Recolor: Prism components read --prism-accent / --prism-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--prism-accent': accent, '--prism-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#120a2a';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#120a2a' : '#ffffff';
}
