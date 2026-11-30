/*!
 * Studio Work · Motionmart · Studio website kit
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * The work index page: filter the projects and every card glides to its new place on a spring
 * (FLIP layout animation) while the filter pill slides under the active label.
 * Project art is generated (no stock images). No dependencies.
 */

export interface StudioWorkItem {
  name: string;
  client: string;
  category: string;
  /** Wide cards span two columns. */
  wide?: boolean;
}

export interface StudioWorkOptions {
  /** Called when a nav or footer link is used. */
  onNavigate?: (page: StudioPage) => void;
  /** Studio name in the nav and footer. */
  studio?: string;
  heading?: string;
  items?: StudioWorkItem[];
  /** Showcase mode: cycles through the filters. */
  autoplay?: boolean;
  onOpen?: (item: StudioWorkItem) => void;
}

export interface StudioWork {
  filter(category: string): void;
  destroy(): void;
}

const CSS = `
.mmsw,.mmsw *,.mmsw *::before,.mmsw *::after{box-sizing:border-box}
.mmsw{--mmsw-accent:var(--studio-accent,#ff4d2e);--mmsw-ink:var(--studio-ink,#ffffff);width:100%;padding:44px 5% 52px;border-radius:20px;background:#f3f0e8;color:#15130f;
font:16px/1.5 var(--mm-font-body,system-ui,sans-serif)}
.mmsw__top{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:20px}
.mmsw h2{margin:0;font:500 clamp(36px,5.4vw,72px)/.95 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmsw h2 sup{font-size:.32em;vertical-align:top;margin-left:6px;color:var(--mmsw-accent);letter-spacing:0}
.mmsw__f{position:relative;display:flex;gap:2px;padding:4px;border-radius:99px;background:#e6e1d5}
.mmsw__f button{position:relative;z-index:1;height:36px;padding:0 15px;border:0;border-radius:99px;background:none;color:#5d574d;font:500 14px/1 inherit;font-family:inherit;cursor:pointer;transition:color .3s}
.mmsw__f button[aria-pressed=true]{color:#f3f0e8}
.mmsw__f button:focus-visible{outline:2px solid var(--mmsw-accent);outline-offset:2px}
.mmsw__pill{position:absolute;left:0;top:4px;height:36px;border-radius:99px;background:#15130f;will-change:transform,width}
.mmsw__g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:34px}
.mmsw__c{display:block;padding:0;border:0;background:none;text-align:left;color:inherit;font:inherit;cursor:pointer;will-change:transform}
.mmsw__c[data-wide]{grid-column:span 2}
.mmsw__c[hidden]{display:none}
.mmsw__art{position:relative;aspect-ratio:4/3;border-radius:14px;overflow:hidden}
.mmsw__c[data-wide] .mmsw__art{aspect-ratio:auto;height:calc(100% - 52px);min-height:200px}
.mmsw__art svg{width:100%;height:100%;display:block;transition:transform .8s cubic-bezier(.16,1,.3,1)}
.mmsw__c:hover svg,.mmsw__c:focus-visible svg{transform:scale(1.05)}
.mmsw__c:focus-visible{outline:2px solid var(--mmsw-accent);outline-offset:4px;border-radius:14px}
.mmsw__m{display:flex;justify-content:space-between;gap:12px;padding-top:12px}
.mmsw__m b{font-weight:600}
.mmsw__m span{color:#8a8478;font-size:14px}
@media (max-width:820px){.mmsw__g{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:520px){.mmsw__g{grid-template-columns:1fr}.mmsw__c[data-wide]{grid-column:auto}.mmsw__c[data-wide] .mmsw__art{aspect-ratio:4/3;height:auto}}
.mmsw__stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-top:56px;padding-top:26px;border-top:1px solid rgb(21 19 15/.18)}
.mmsw__stats b{display:block;font:500 clamp(32px,4.4vw,56px)/1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.mmsw__stats span{color:#5d574d;font-size:14px}
@media (max-width:720px){.mmsw__stats{grid-template-columns:1fr 1fr}}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsw-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsw-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Generated project art: a seeded geometric poster in the studio palette. */
export function studioPoster(seed: number, accent: string): string {
  let s = seed * 9301 + 49297;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pal = ['#15130f', '#e7e1d3', accent, '#2f5d50', '#f2c14e', '#c9c1b0'];
  const bg = pal[Math.floor(r() * pal.length)]!;
  const pick = () => {
    let c = bg;
    while (c === bg) c = pal[Math.floor(r() * pal.length)]!;
    return c;
  };
  const a = pick(), b = pick(), c = pick();
  const kind = seed % 4;
  let shapes = '';
  if (kind === 0) shapes = `<circle cx="${120 + r() * 160}" cy="150" r="${80 + r() * 40}" fill="${a}"/><rect x="0" y="${190 + r() * 40}" width="400" height="22" fill="${b}"/><circle cx="${60 + r() * 60}" cy="70" r="22" fill="${c}"/>`;
  if (kind === 1) shapes = Array.from({ length: 6 }, (_, i) => `<rect x="${30 + i * 58}" y="${40 + r() * 60}" width="34" height="${120 + r() * 100}" rx="17" fill="${i % 2 ? a : b}"/>`).join('');
  if (kind === 2) shapes = `<path d="M0 300 A200 200 0 0 1 400 300Z" fill="${a}"/><path d="M80 300 A120 120 0 0 1 320 300Z" fill="${b}"/><circle cx="${280 + r() * 60}" cy="70" r="30" fill="${c}"/>`;
  if (kind === 3) shapes = `<rect x="60" y="40" width="160" height="220" rx="80" fill="${a}"/><rect x="190" y="70" width="150" height="150" fill="${b}"/><circle cx="265" cy="145" r="40" fill="${c}"/>`;
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="${bg}"/>${shapes}</svg>`;
}

const DEFAULT: StudioWorkItem[] = [
  { name: 'A harbor-town identity', client: 'Harbor & Pine', category: 'Branding', wide: true },
  { name: 'Calm care, on any screen', client: 'Lumen Health', category: 'Digital' },
  { name: 'Maps that move', client: 'Northwind Atlas', category: 'Motion' },
  { name: 'Signage for a busy kitchen', client: 'Okra Kitchen', category: 'Branding' },
  { name: 'A radio station on paper', client: 'Field Notes Radio', category: 'Branding' },
  { name: 'Checkout in three taps', client: 'Parcel', category: 'Digital', wide: true },
  { name: 'Titles for a forest series', client: 'Mossgrove', category: 'Motion' },
];

// ---- site chrome shared by every Studio page (nav + footer) ----
export type StudioPage = 'home' | 'work' | 'case' | 'about' | 'contact';

const CHROME_CSS = `
.mmsx{--mmsx-accent:var(--studio-accent,#ff4d2e);--mmsx-ink:var(--studio-ink,#ffffff);width:100%;background:#f3f0e8;color:#15130f;font:16px/1.5 var(--mm-font-body,system-ui,sans-serif)}
.mmsx > *{border-radius:0!important}
.mmsx ::selection{background:var(--mmsx-accent);color:#fff}
.mmsx__nav{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 5%;background:rgb(243 240 232/.86);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.mmsx__logo{border:0;padding:0;background:none;color:inherit;cursor:pointer;font:700 19px/1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.03em}
.mmsx__logo i{display:inline-block;width:9px;height:9px;margin-left:3px;border-radius:50%;background:var(--mmsx-accent)}
.mmsx__links{display:flex;gap:6px}
.mmsx__links button{position:relative;height:36px;padding:0 12px;border:0;background:none;color:inherit;font:500 15px/1 inherit;font-family:inherit;cursor:pointer}
.mmsx__links button::after{content:"";position:absolute;left:12px;right:12px;bottom:6px;height:1.5px;background:currentColor;transform:scaleX(0);transform-origin:100% 50%;transition:transform .45s cubic-bezier(.16,1,.3,1)}
.mmsx__links button:hover::after,.mmsx__links button[aria-current=page]::after{transform:scaleX(1);transform-origin:0 50%}
.mmsx__links button[aria-current=page]{color:var(--mmsx-accent)}
.mmsx__cta{height:40px;padding:0 16px;border:0;border-radius:99px;background:#15130f;color:#f3f0e8;font:600 14px/1 inherit;font-family:inherit;cursor:pointer;transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.mmsx__cta:hover{transform:scale(1.05)}
.mmsx button:focus-visible{outline:2px solid var(--mmsx-accent);outline-offset:3px}
.mmsx__foot{background:#15130f;color:#f3f0e8;padding:56px 5% 26px}
.mmsx__big{display:block;width:100%;border:0;padding:0;background:none;color:inherit;text-align:left;cursor:pointer;font:500 clamp(40px,8vw,112px)/.92 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmsx__big span{display:inline-block;transition:transform .6s cubic-bezier(.16,1,.3,1),color .3s}
.mmsx__big:hover span{transform:translateX(18px);color:var(--mmsx-accent)}
.mmsx__fcols{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:24px;margin-top:44px;padding-top:24px;border-top:1px solid rgb(243 240 232/.16);font-size:14px;color:rgb(243 240 232/.6)}
.mmsx__fcols b{display:block;margin-bottom:8px;color:#f3f0e8;font-weight:600}
.mmsx__fcols a{display:block;color:inherit;text-decoration:none;padding:2px 0}
.mmsx__fcols a:hover{color:#f3f0e8}
.mmsx__base{display:flex;justify-content:space-between;gap:16px;margin-top:34px;font-size:13px;color:rgb(243 240 232/.45)}
@media (max-width:720px){.mmsx__links{display:none}.mmsx__fcols{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.mmsx *{transition:none!important}}
`;

function injectChrome() {
  if (typeof document === 'undefined' || document.getElementById('mmsx-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsx-css';
  s.textContent = CHROME_CSS;
  document.head.appendChild(s);
}

/** Wraps a page body with the studio nav and footer. Links call onNavigate(page). */
function studioPage(body: HTMLElement, active: StudioPage, studio: string, onNavigate?: (p: StudioPage) => void): HTMLElement {
  injectChrome();
  const page = document.createElement('div');
  page.className = 'mmsx';
  const go = (p: StudioPage) => onNavigate?.(p);
  const nav = document.createElement('header');
  nav.className = 'mmsx__nav';
  nav.innerHTML = '<button class="mmsx__logo" type="button"></button><nav class="mmsx__links" aria-label="Main"></nav><button class="mmsx__cta" type="button">Start a project</button>';
  const logo = nav.querySelector('.mmsx__logo') as HTMLButtonElement;
  logo.textContent = studio;
  logo.append(document.createElement('i'));
  logo.setAttribute('aria-label', `${studio}, home`);
  logo.addEventListener('click', () => go('home'));
  const links = nav.querySelector('nav')!;
  for (const [p, label] of [['work', 'Work'], ['about', 'About'], ['contact', 'Contact']] as const) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    if (p === active || (active === 'case' && p === 'work')) b.setAttribute('aria-current', 'page');
    b.addEventListener('click', () => go(p));
    links.append(b);
  }
  nav.querySelector('.mmsx__cta')!.addEventListener('click', () => go('contact'));
  const foot = document.createElement('footer');
  foot.className = 'mmsx__foot';
  foot.innerHTML = `<button class="mmsx__big" type="button"><span>Have an idea?</span><br><span>Let’s talk →</span></button>
    <div class="mmsx__fcols"><div><b></b>Independent design studio.<br>Lisbon · Toronto · remote</div>
    <div><b>Studio</b><a href="#">Work</a><a href="#">About</a><a href="#">Careers</a></div>
    <div><b>Follow</b><a href="#">Newsletter</a><a href="#">Journal</a><a href="#">Dribbble</a></div>
    <div><b>Say hello</b><a href="#">hello@foldstudio.co</a><a href="#">+351 210 000 000</a></div></div>
    <div class="mmsx__base"><span></span><span>Made with care, not templates.</span></div>`;
  foot.querySelector('.mmsx__fcols b')!.textContent = studio;
  foot.querySelector('.mmsx__base span')!.textContent = `© ${new Date().getFullYear()} ${studio}`;
  foot.querySelector('.mmsx__big')!.addEventListener('click', () => go('contact'));
  const [w, a] = Array.from(foot.querySelectorAll<HTMLAnchorElement>('.mmsx__fcols div:nth-child(2) a'));
  w!.addEventListener('click', (e) => (e.preventDefault(), go('work')));
  a!.addEventListener('click', (e) => (e.preventDefault(), go('about')));
  page.append(nav, body, foot);
  return page;
}
// ---- end site chrome ----

export function createStudioWork(host: HTMLElement, opts: StudioWorkOptions = {}): StudioWork {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = opts.items ?? DEFAULT;
  const cats = ['All', ...Array.from(new Set(items.map((i) => i.category)))];
  const root = document.createElement('section');
  root.className = 'mmsw';
  root.innerHTML = '<div class="mmsw__top"><h2></h2><div class="mmsw__f" role="group" aria-label="Filter projects"><span class="mmsw__pill" aria-hidden="true"></span></div></div><div class="mmsw__g"></div>';
  const h2 = root.querySelector('h2')!;
  h2.textContent = opts.heading ?? 'Selected work';
  const sup = document.createElement('sup');
  h2.append(sup);
  const bar = root.querySelector('.mmsw__f') as HTMLElement;
  const pill = root.querySelector('.mmsw__pill') as HTMLElement;
  const grid = root.querySelector('.mmsw__g') as HTMLElement;
  const page = studioPage(root, 'work', opts.studio ?? 'Fold Studio', (p) => opts.onNavigate?.(p));
  host.append(page);
  const accent = getComputedStyle(root).getPropertyValue('--mmsw-accent').trim() || '#ff4d2e';

  const btns = cats.map((c) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = c;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      stopAuto();
      filter(c);
    });
    bar.append(b);
    return b;
  });
  const cards = items.map((it, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'mmsw__c';
    if (it.wide) el.setAttribute('data-wide', '');
    el.innerHTML = `<div class="mmsw__art">${studioPoster(i + 11, accent)}</div><div class="mmsw__m"><b></b><span></span></div>`;
    el.querySelector('b')!.textContent = it.name;
    el.querySelector('.mmsw__m span')!.textContent = it.client;
    el.setAttribute('aria-label', `${it.name}, ${it.client}`);
    el.addEventListener('click', () => opts.onOpen?.(it));
    grid.append(el);
    return { el, it, x: 0, y: 0, s: 1, vx: 0, vy: 0, vs: 0, o: 1 };
  });

  // pill spring
  const pp = { x: 0, w: 0, vx: 0, vw: 0, tx: 0, tw: 0, init: false };

  function filter(cat: string) {
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === cat)));
    const ab = btns.find((b) => b.textContent === cat)!;
    pp.tx = ab.offsetLeft;
    pp.tw = ab.offsetWidth;
    if (!pp.init) {
      pp.x = pp.tx;
      pp.w = pp.tw;
      pp.init = true;
    }
    // FLIP: first
    const first = new Map(cards.map((c) => [c, c.el.getBoundingClientRect()]));
    for (const c of cards) c.el.hidden = !(cat === 'All' || c.it.category === cat);
    sup.textContent = String(cards.filter((c) => !c.el.hidden).length);
    if (reduced()) return;
    // last + invert
    for (const c of cards) {
      if (c.el.hidden) continue;
      const a = first.get(c)!, b = c.el.getBoundingClientRect();
      if (a.width === 0) {
        // entering card: grow in from slightly smaller
        c.x = 0;
        c.y = 24;
        c.s = 0.9;
        c.o = 0;
      } else {
        c.x += a.left - b.left;
        c.y += a.top - b.top;
      }
    }
  }
  let raf = 0, last = performance.now();
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    for (let s = 0; s < dt; s += 1 / 240) {
      const h = Math.min(1 / 240, dt - s);
      pp.vx += (-260 * (pp.x - pp.tx) - 26 * pp.vx) * h;
      pp.vw += (-260 * (pp.w - pp.tw) - 26 * pp.vw) * h;
      pp.x += pp.vx * h;
      pp.w += pp.vw * h;
      for (const c of cards) {
        c.vx += (-150 * c.x - 19 * c.vx) * h;
        c.vy += (-150 * c.y - 19 * c.vy) * h;
        c.vs += (-150 * (c.s - 1) - 19 * c.vs) * h;
        c.x += c.vx * h;
        c.y += c.vy * h;
        c.s += c.vs * h;
      }
    }
    pill.style.transform = `translateX(${pp.x.toFixed(1)}px)`;
    pill.style.width = `${pp.w.toFixed(1)}px`;
    for (const c of cards) {
      c.o = Math.min(1, c.o + dt * 3);
      if (c.el.hidden) continue;
      c.el.style.transform = `translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px) scale(${c.s.toFixed(3)})`;
      c.el.style.opacity = c.o.toFixed(2);
    }
    raf = requestAnimationFrame(tick);
  }
  requestAnimationFrame(() => filter('All'));
  raf = requestAnimationFrame(tick);
  let loop = 0;
  if (opts.autoplay) {
    let k = 0;
    loop = window.setInterval(() => filter(cats[(k = (k + 1) % cats.length)]!), 2200);
  }
  function stopAuto() {
    clearInterval(loop);
    loop = 0;
  }

  return {
    filter: (c) => {
      stopAuto();
      filter(c);
    },
    destroy() {
      cancelAnimationFrame(raf);
      stopAuto();
      page.remove();
    },
  };
}


/** Recolor: Studio components read --studio-accent / --studio-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--studio-accent': accent, '--studio-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#15130f';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#15130f' : '#ffffff';
}
