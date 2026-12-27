/*!
 * Goo Menu · Motionmart · Goo pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A floating action button made of liquid: opening it squeezes droplets out of the main blob
 * that stretch, separate and settle into action buttons along an arc; closing sucks them back
 * in. Arrow keys move between actions, Escape closes. No dependencies.
 */

export interface GooAction {
  label: string;
  icon: 'camera' | 'note' | 'mic' | 'link' | 'image';
}

export interface GooMenuOptions {
  actions?: GooAction[];
  /** Showcase mode: opens and closes by itself. */
  autoplay?: boolean;
  onAction?: (a: GooAction) => void;
}

export interface GooMenu {
  destroy(): void;
}

const CSS = `
.mmgm,.mmgm *,.mmgm *::before,.mmgm *::after{box-sizing:border-box}
.mmgm{--mmgm-a:var(--goo-accent,#b26bff);--mmgm-ink:var(--goo-ink,#ffffff);position:relative;width:300px;height:260px;max-width:100%}
.mmgm__goo{position:absolute;inset:0}
.mmgm__goo i{position:absolute;left:0;top:0;border-radius:50%;background:var(--mmgm-a);will-change:transform}
.mmgm__ui{position:absolute;inset:0}
.mmgm__ui button{position:absolute;left:0;top:0;display:grid;place-items:center;border:0;padding:0;border-radius:50%;background:transparent;color:var(--mmgm-ink);cursor:pointer;will-change:transform,opacity}
.mmgm__ui button:focus-visible{outline:2px solid #fff;outline-offset:3px}
.mmgm__ui svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mmgm__ui .main svg{width:28px;height:28px;will-change:transform}
.mmgm__ui .act svg{width:21px;height:21px}
.mmgm__tip{position:absolute;left:0;top:0;padding:4px 9px;border-radius:8px;background:#16121f;color:#fff;font:600 12px/1.2 var(--mm-font-body,system-ui,sans-serif);white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .2s}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmgm-css')) return;
  const s = document.createElement('style');
  s.id = 'mmgm-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const ICON: Record<string, string> = {
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  note: '<path d="M6 4h9l3 3v13H6z"/><path d="M9 11h6M9 15h4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  image: '<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m5 18 5-5 3 3 2-2 4 4"/>',
};
const ACTIONS: GooAction[] = [
  { label: 'Photo', icon: 'camera' },
  { label: 'Note', icon: 'note' },
  { label: 'Voice memo', icon: 'mic' },
  { label: 'Link', icon: 'link' },
];

// ---- Goo filter (metaballs from blur + alpha threshold) ----
let gooN = 0;
/** Adds a goo filter to the document once per call site and returns its url(). Strength = blur radius. */
export function gooFilter(strength = 10): string {
  const id = `mm-goo-${++gooN}`;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.innerHTML = `<defs><filter id="${id}" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceGraphic" stdDeviation="${strength}" result="b"/>
    <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="g"/>
    <feComposite in="SourceGraphic" in2="g" operator="atop"/></filter></defs>`;
  document.body.append(svg);
  gooSvgs.push(svg);
  return `url(#${id})`;
}
const gooSvgs: SVGSVGElement[] = [];
/** Removes filters added by this module (call on destroy). */
export function gooCleanup(url: string) {
  const id = url.slice(5, -1);
  const i = gooSvgs.findIndex((s) => s.querySelector(`#${id}`));
  if (i >= 0) gooSvgs.splice(i, 1)[0]!.remove();
}
// ---- end Goo filter ----

export function createGooMenu(host: HTMLElement, opts: GooMenuOptions = {}): GooMenu {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const actions = opts.actions ?? ACTIONS;
  const root = document.createElement('div');
  root.className = 'mmgm';
  root.innerHTML = '<div class="mmgm__goo" aria-hidden="true"></div><div class="mmgm__ui"></div><span class="mmgm__tip" aria-hidden="true"></span>';
  host.append(root);
  const goo = root.querySelector('.mmgm__goo') as HTMLElement;
  const ui = root.querySelector('.mmgm__ui') as HTMLElement;
  const tip = root.querySelector('.mmgm__tip') as HTMLElement;
  const filter = gooFilter(10);
  goo.style.filter = filter;
  const MAIN = 68, SMALL = 50;
  const cx = 40 + MAIN / 2, cy = 260 - 40 - MAIN / 2;
  const mainBlob = document.createElement('i');
  mainBlob.style.width = mainBlob.style.height = `${MAIN}px`;
  goo.append(mainBlob);
  const main = document.createElement('button');
  main.type = 'button';
  main.className = 'main';
  main.style.width = main.style.height = `${MAIN}px`;
  main.setAttribute('aria-label', 'Create');
  main.setAttribute('aria-expanded', 'false');
  main.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const mainIcon = main.querySelector('svg') as SVGElement;
  const items = actions.map((a, i) => {
    const blob = document.createElement('i');
    blob.style.width = blob.style.height = `${SMALL}px`;
    goo.append(blob);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'act';
    b.style.width = b.style.height = `${SMALL}px`;
    b.setAttribute('aria-label', a.label);
    b.tabIndex = -1;
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[a.icon]}</svg>`;
    b.addEventListener('click', () => {
      opts.onAction?.(a);
      setOpen(false);
      main.focus();
    });
    b.addEventListener('pointerenter', () => showTip(i));
    b.addEventListener('focus', () => showTip(i));
    b.addEventListener('pointerleave', () => (tip.style.opacity = '0'));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const n = (i + (e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 1 : actions.length - 1)) % actions.length;
        items[n]!.b.focus();
      }
      if (e.key === 'Escape') {
        setOpen(false);
        main.focus();
      }
    });
    ui.append(b);
    // fan the actions on a quarter arc up and to the right
    const ang = -Math.PI / 2 + (i / Math.max(1, actions.length - 1)) * (Math.PI / 2);
    return { a, blob, b, tx: Math.cos(ang) * 130, ty: Math.sin(ang) * 130, p: 0, v: 0, delay: i * 0.05 };
  });
  ui.append(main);
  function showTip(i: number) {
    const it = items[i]!;
    tip.textContent = it.a.label;
    tip.style.opacity = '1';
    tip.style.transform = `translate(${(cx + it.tx + SMALL / 2 + 8).toFixed(0)}px, ${(cy + it.ty - 12).toFixed(0)}px)`;
  }
  let open = false, user = false, openT = 0, spin = 0, sv = 0;
  function setOpen(v: boolean) {
    open = v;
    openT = 0;
    main.setAttribute('aria-expanded', String(v));
    items.forEach((it) => (it.b.tabIndex = v ? 0 : -1));
    if (!v) tip.style.opacity = '0';
  }
  main.addEventListener('click', () => {
    user = true;
    setOpen(!open);
    if (open) setTimeout(() => items[0]?.b.focus(), 200);
  });
  let raf = 0, last = performance.now(), t = 0;
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    openT += dt;
    if (opts.autoplay && !user && t > 2.2) {
      t = 0;
      setOpen(!open);
    }
    for (const it of items) {
      const target = open && openT > it.delay ? 1 : 0;
      if (reduced()) it.p = target;
      else
        for (let s = 0; s < dt; s += 1 / 240) {
          const h = Math.min(1 / 240, dt - s);
          it.v += (-140 * (it.p - target) - 12 * it.v) * h;
          it.p += it.v * h;
        }
      const x = cx + it.tx * it.p - SMALL / 2, y = cy + it.ty * it.p - SMALL / 2;
      // droplets stretch along their path while travelling fast
      const st = Math.min(0.35, Math.abs(it.v) * 0.05);
      const ang = (Math.atan2(it.ty, it.tx) * 180) / Math.PI;
      it.blob.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${ang.toFixed(0)}deg) scale(${(1 + st).toFixed(3)}, ${(1 - st * 0.5).toFixed(3)})`;
      it.b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      it.b.style.opacity = String(Math.max(0, Math.min(1, (it.p - 0.6) * 2.5)));
      it.b.style.pointerEvents = it.p > 0.8 ? 'auto' : 'none';
    }
    // main button: squash as droplets leave, icon turns into a close cross
    for (let s = 0; s < dt; s += 1 / 240) {
      const h = Math.min(1 / 240, dt - s);
      sv += (-200 * (spin - (open ? 1 : 0)) - 18 * sv) * h;
      spin += sv * h;
    }
    const sq = open && openT < 0.4 && !reduced() ? Math.sin((openT / 0.4) * Math.PI) * 0.12 : 0;
    const mt = `translate(${cx - MAIN / 2}px, ${cy - MAIN / 2}px)`;
    mainBlob.style.transform = `${mt} scale(${(1 + sq).toFixed(3)}, ${(1 - sq).toFixed(3)})`;
    main.style.transform = mt;
    mainIcon.style.transform = `rotate(${(spin * 135).toFixed(1)}deg)`;
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  root.addEventListener('keydown', (e) => e.key === 'Escape' && open && (setOpen(false), main.focus()));
  return {
    destroy() {
      cancelAnimationFrame(raf);
      gooCleanup(filter);
      root.remove();
    },
  };
}


/** Recolor: Goo components read --goo-accent / --goo-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--goo-accent': accent, '--goo-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#1a0b2e';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#1a0b2e' : '#ffffff';
}
