/*!
 * Prism How It Works · Motionmart · Prism pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * The "how it works" section: three steps beside a live diagram. One beam of light enters a
 * prism and, step by step, splits into the angles of your question, then folds back into one
 * brief. Every ray moves on a spring between steps. No dependencies.
 */

export interface PrismStep {
  title: string;
  text: string;
  /** Labels on the rays for this step (1 to 6). */
  rays: string[];
}

export interface PrismHowOptions {
  heading?: string;
  steps?: PrismStep[];
  /** Advance through the steps by itself. Default true. */
  autoplay?: boolean;
}

export interface PrismHow {
  go(step: number): void;
  destroy(): void;
}

const CSS = `
.mmpw2,.mmpw2 *,.mmpw2 *::before,.mmpw2 *::after{box-sizing:border-box}
.mmpw2{--mmpw2-accent:var(--prism-accent,#b9a6ff);width:100%;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:40px;align-items:center;padding:72px 6%;
background:#08080d;color:#fff;font:15.5px/1.55 var(--mm-font-body,system-ui,sans-serif)}
.mmpw2__k{font-size:13px;font-weight:600;color:var(--mmpw2-accent)}
.mmpw2 h2{margin:0 0 26px;font:500 clamp(28px,3.2vw,40px)/1.08 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.035em}
.mmpw2__s{display:grid;gap:8px}
.mmpw2__s button{position:relative;display:block;width:100%;padding:16px 18px 18px;border:0;border-radius:16px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;overflow:hidden;
transition:background .35s}
.mmpw2__s button[aria-selected=true]{background:rgb(255 255 255/.05)}
.mmpw2__s button:focus-visible{outline:2px solid var(--mmpw2-accent);outline-offset:2px}
.mmpw2__s b{display:block;font:600 18px/1.3 var(--mm-font-display,system-ui,sans-serif);color:rgb(255 255 255/.5);transition:color .35s}
.mmpw2__s [aria-selected=true] b{color:#fff}
.mmpw2__s span{display:block;margin-top:4px;color:rgb(255 255 255/.6);font-size:14.5px}
.mmpw2__s i{position:absolute;left:18px;right:18px;bottom:8px;height:2px;border-radius:1px;background:linear-gradient(90deg,#ff3b3b,#ffe14d,#4dff88,#3bd1ff,#a64dff);transform:scaleX(0);transform-origin:0 50%}
.mmpw2__d{position:relative;aspect-ratio:5/4;border-radius:22px;background:radial-gradient(80% 80% at 30% 50%,#141225,#07070c);box-shadow:inset 0 0 0 1px rgb(255 255 255/.08);overflow:hidden}
.mmpw2__d svg{position:absolute;inset:0;width:100%;height:100%}
.mmpw2__lbl{position:absolute;left:0;top:0;padding:6px 10px;border-radius:9px;background:rgb(255 255 255/.08);box-shadow:inset 0 0 0 1px rgb(255 255 255/.14);font-size:12.5px;white-space:nowrap;will-change:transform,opacity}
@media (max-width:760px){.mmpw2{grid-template-columns:1fr}}
.mmpw2 ::selection{background:var(--mmpw2-accent);color:#0b0820}
.mmpw2 *{scrollbar-color:rgb(255 255 255/.25) transparent}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmpw2-css')) return;
  const s = document.createElement('style');
  s.id = 'mmpw2-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const SPEC = ['#ff3b3b', '#ff8a2a', '#ffe14d', '#4dff88', '#3bd1ff', '#a64dff'];
const DEFAULT: PrismStep[] = [
  { title: 'Ask one question', text: 'Type it the way you would ask a smart colleague.', rays: ['Should we expand to Lisbon?'] },
  { title: 'Watch it split', text: 'Prism finds the angles: market, costs, hiring, risk, and the ones you did not think of.', rays: ['Market size', 'Office costs', 'Hiring pool', 'Tax rules', 'Risks'] },
  { title: 'Get one brief', text: 'Every angle comes back together as a two-minute read with sources.', rays: ['Brief · 4 sources each'] },
];

export function createPrismHow(host: HTMLElement, opts: PrismHowOptions = {}): PrismHow {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const steps = opts.steps ?? DEFAULT;
  const root = document.createElement('section');
  root.className = 'mmpw2';
  root.innerHTML = `<div><h2></h2><div class="mmpw2__s" role="tablist" aria-orientation="vertical"></div></div>
    <div class="mmpw2__d" role="tabpanel" aria-live="polite"><svg viewBox="0 0 500 400" aria-hidden="true"><defs><linearGradient id="mmpw2g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
    <path class="beam" d="M0 200 L190 200" stroke="url(#mmpw2g)" stroke-width="4" fill="none"/><g class="rays"></g>
    <path d="M190 140 L250 250 L130 250 Z" transform="translate(30 -25)" fill="rgb(255 255 255/.06)" stroke="rgb(255 255 255/.5)" stroke-width="1.5"/></svg></div>`;
  root.querySelector('h2')!.textContent = opts.heading ?? 'From one question to every answer, in three steps.';
  const list = root.querySelector('.mmpw2__s')!;
  const panel = root.querySelector('.mmpw2__d') as HTMLElement;
  const raysG = root.querySelector('.rays')!;
  const NS = 'http://www.w3.org/2000/svg';
  const MAXR = 6;
  // pooled rays + labels; each has a spring toward its target end point
  const rays = Array.from({ length: MAXR }, (_, i) => {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke-width', '3');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('stroke', SPEC[i]!);
    raysG.append(p);
    const l = document.createElement('span');
    l.className = 'mmpw2__lbl';
    panel.append(l);
    return { p, l, y: 200, vy: 0, ty: 200, o: 0, to: 0 };
  });
  const btns = steps.map((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.innerHTML = '<b></b><span></span><i aria-hidden="true"></i>';
    b.querySelector('b')!.textContent = `${i + 1}. ${s.title}`;
    b.querySelector('span')!.textContent = s.text;
    b.addEventListener('click', () => {
      hold = 8;
      go(i);
    });
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const n = (cur + (e.key === 'ArrowDown' ? 1 : steps.length - 1)) % steps.length;
        hold = 8;
        go(n);
        btns[n]!.focus();
      }
    });
    list.append(b);
    return b;
  });
  host.append(root);

  let cur = 0, prog = 0, hold = 0;
  function go(i: number) {
    cur = i;
    prog = 0;
    btns.forEach((b, k) => {
      b.setAttribute('aria-selected', String(k === i));
      b.tabIndex = k === i ? 0 : -1;
    });
    const labels = steps[i]!.rays.slice(0, MAXR);
    const n = labels.length;
    rays.forEach((r, k) => {
      const on = k < n;
      r.to = on ? 1 : 0;
      // fan the active rays evenly; a single ray goes straight through
      r.ty = n === 1 ? 200 : 70 + (k / (n - 1)) * 260;
      if (on) r.l.textContent = labels[k]!;
    });
  }
  go(0);

  let raf = 0, last = performance.now();
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    if (hold > 0) hold -= dt;
    else if (opts.autoplay !== false && !reduced()) {
      prog += dt / 3.6;
      if (prog >= 1) go((cur + 1) % steps.length);
    }
    btns.forEach((b, k) => ((b.lastElementChild as HTMLElement).style.transform = `scaleX(${k === cur ? Math.min(1, prog) : 0})`));
    const W = panel.clientWidth / 500, H = panel.clientHeight / 400;
    rays.forEach((r) => {
      if (reduced()) {
        r.y = r.ty;
        r.o = r.to;
      } else
        for (let s = 0; s < dt; s += 1 / 240) {
          const h = Math.min(1 / 240, dt - s);
          r.vy += (-120 * (r.y - r.ty) - 14 * r.vy) * h;
          r.y += r.vy * h;
        }
      r.o += (r.to - r.o) * Math.min(1, dt * 6);
      // ray leaves the prism face and curves to its label
      r.p.setAttribute('d', `M240 200 C 300 200, 320 ${r.y.toFixed(1)}, 380 ${r.y.toFixed(1)}`);
      r.p.style.opacity = r.o.toFixed(3);
      r.l.style.opacity = r.o.toFixed(3);
      r.l.style.transform = `translate(${(388 * W).toFixed(1)}px, ${(r.y * H - 14).toFixed(1)}px)`;
    });
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  return {
    go: (i) => {
      hold = 8;
      go(i);
    },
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
