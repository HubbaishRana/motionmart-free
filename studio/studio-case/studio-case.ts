/*!
 * Studio Case Study · Motionmart · Studio website kit
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * A case study page: project header and facts, a before/after comparison you drag (or use the
 * arrow keys) with a springy handle, results that count up, and a next-project link whose art
 * wipes in on hover. Project art is generated (no stock images). No dependencies.
 */

export interface StudioCaseOptions {
  /** Called when a nav or footer link is used. */
  onNavigate?: (page: StudioPage) => void;
  /** Studio name in the nav and footer. */
  studio?: string;
  client?: string;
  title?: string;
  summary?: string;
  facts?: { label: string; value: string }[];
  results?: { value: number; suffix?: string; label: string }[];
  next?: string;
  /** Showcase mode: the comparison handle sweeps by itself. */
  autoplay?: boolean;
  onNext?: () => void;
}

export interface StudioCase {
  destroy(): void;
}

const CSS = `
.mmsc,.mmsc *,.mmsc *::before,.mmsc *::after{box-sizing:border-box}
.mmsc{--mmsc-accent:var(--studio-accent,#ff4d2e);--mmsc-ink:var(--studio-ink,#ffffff);width:100%;padding:44px 5% 0;border-radius:20px;overflow:hidden;background:#f3f0e8;color:#15130f;
font:16px/1.55 var(--mm-font-body,system-ui,sans-serif)}
.mmsc__k{font-size:14px;color:var(--mmsc-accent);font-weight:600}
.mmsc h2{margin:0;max-width:18ch;font:500 clamp(34px,5vw,64px)/.98 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmsc__row{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:32px;margin-top:26px}
.mmsc__row p{margin:0;color:#5d574d;max-width:52ch}
.mmsc dl{display:grid;grid-template-columns:1fr 1fr;gap:14px 20px;margin:0}
.mmsc dt{font-size:13px;color:#8a8478}
.mmsc dd{margin:0;font-weight:600}
.mmsc__cmp{position:relative;margin-top:40px;aspect-ratio:16/8;border-radius:16px;overflow:hidden;touch-action:none;cursor:ew-resize;user-select:none}
.mmsc__cmp svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.mmsc__after{position:absolute;inset:0;will-change:clip-path}
.mmsc__lbl{position:absolute;top:14px;height:28px;padding:0 10px;border-radius:99px;display:flex;align-items:center;font-size:13px;font-weight:600;background:rgb(21 19 15/.7);color:#fff}
.mmsc__h{position:absolute;top:0;bottom:0;left:0;width:0;will-change:transform}
.mmsc__h::before{content:"";position:absolute;top:0;bottom:0;left:-1px;width:2px;background:#fff}
.mmsc__h span{position:absolute;top:50%;left:-24px;width:48px;height:48px;margin-top:-24px;border-radius:50%;background:#fff;display:grid;place-items:center;
box-shadow:0 10px 30px -10px rgb(0 0 0/.5);color:#15130f;font-weight:700;letter-spacing:-.1em}
.mmsc__cmp:focus-visible{outline:3px solid var(--mmsc-accent);outline-offset:4px}
.mmsc__res{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:40px;padding-top:26px;border-top:1px solid rgb(21 19 15/.18)}
.mmsc__res b{display:block;font:500 clamp(34px,4.4vw,56px)/1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.mmsc__res span{color:#5d574d;font-size:14px}
.mmsc__next{position:relative;display:flex;justify-content:space-between;align-items:center;margin:48px -5.3% 0;padding:34px 5%;background:#15130f;color:#f3f0e8;text-decoration:none;overflow:hidden;isolation:isolate}
.mmsc__next small{display:block;color:rgb(243 240 232/.55);font-size:13px}
.mmsc__next b{font:500 clamp(24px,3vw,38px)/1.1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.03em}
.mmsc__next i{font-style:normal;font-size:28px;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}
.mmsc__next .bg{position:absolute;inset:0;z-index:-1;transform:translateY(101%);transition:transform .7s cubic-bezier(.16,1,.3,1)}
.mmsc__next .bg svg{width:100%;height:100%;display:block;opacity:.55}
.mmsc__next:hover .bg,.mmsc__next:focus-visible .bg{transform:none}
.mmsc__next:hover i{transform:translateX(8px) rotate(-45deg)}
.mmsc__next:focus-visible{outline:2px solid var(--mmsc-accent);outline-offset:-4px}
@media (max-width:720px){.mmsc__row{grid-template-columns:1fr}.mmsc__res{grid-template-columns:1fr}.mmsc__cmp{aspect-ratio:4/3}}
.mmsc__gal{display:grid;grid-template-columns:1.3fr 1fr;gap:16px;margin-top:40px}
.mmsc__gal > div{border-radius:16px;overflow:hidden;aspect-ratio:4/3}
.mmsc__gal svg{width:100%;height:100%;display:block;transition:transform 1.2s cubic-bezier(.16,1,.3,1)}
.mmsc__gal > div:hover svg{transform:scale(1.06)}
.mmsc__q{margin:48px 0 0;padding:0 0 0 22px;border-left:3px solid var(--mmsc-accent)}
.mmsc__q p{margin:0;max-width:34ch;font:500 clamp(22px,2.8vw,34px)/1.2 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.03em}
.mmsc__q cite{display:block;margin-top:12px;font-style:normal;font-size:14px;color:#8a8478}
@media (max-width:720px){.mmsc__gal{grid-template-columns:1fr}}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsc-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

function before(): string {
  // the old identity: busy, dated, low contrast
  return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="800" height="400" fill="#bdb7aa"/>
  <rect x="80" y="90" width="300" height="220" rx="6" fill="#a39d90"/><text x="230" y="215" text-anchor="middle" font-family="Georgia,serif" font-size="44" font-style="italic" fill="#6e695f">Harbour</text>
  <text x="230" y="255" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#6e695f">&amp; pine co. est 1998</text>
  <circle cx="560" cy="200" r="110" fill="none" stroke="#8d877a" stroke-width="10" stroke-dasharray="6 10"/><text x="560" y="210" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="#8d877a">since 98</text></svg>`;
}
function after(accent: string): string {
  return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="800" height="400" fill="#15130f"/>
  <circle cx="230" cy="200" r="120" fill="${accent}"/><rect x="110" y="260" width="240" height="26" fill="#15130f"/><rect x="110" y="300" width="240" height="14" fill="#15130f"/>
  <text x="470" y="190" font-family="system-ui,sans-serif" font-weight="700" font-size="60" letter-spacing="-3" fill="#f3f0e8">Harbor</text>
  <text x="470" y="250" font-family="system-ui,sans-serif" font-weight="700" font-size="60" letter-spacing="-3" fill="#f3f0e8">&amp; Pine</text>
  <rect x="470" y="282" width="70" height="8" fill="${accent}"/></svg>`;
}
function nextArt(accent: string): string {
  return `<svg viewBox="0 0 800 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="800" height="160" fill="#2f5d50"/>
  ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 92}" y="${30 + (i % 3) * 20}" width="44" height="160" rx="22" fill="${i % 2 ? accent : '#f2c14e'}"/>`).join('')}</svg>`;
}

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

function jars(accent: string): string {
  // packaging shot: three jars with the new labels
  const jar = (x: number, h: number, c: string) =>
    `<rect x="${x}" y="${300 - h}" width="90" height="${h}" rx="14" fill="#e7e1d3"/><rect x="${x}" y="${300 - h - 26}" width="90" height="30" rx="8" fill="#15130f"/><rect x="${x + 12}" y="${300 - h + 34}" width="66" height="${h * 0.45}" rx="6" fill="${c}"/><circle cx="${x + 45}" cy="${300 - h + 34 + h * 0.22}" r="14" fill="#15130f"/>`;
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="#2f5d50"/><rect y="262" width="400" height="38" fill="#244a40"/>${jar(50, 150, accent)}${jar(155, 190, '#f2c14e')}${jar(260, 130, accent)}</svg>`;
}

export function createStudioCase(host: HTMLElement, opts: StudioCaseOptions = {}): StudioCase {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.createElement('article');
  root.className = 'mmsc';
  root.innerHTML = `<h2></h2><div class="mmsc__row"><p></p><dl></dl></div>
    <div class="mmsc__cmp" tabindex="0" role="slider" aria-label="Compare before and after" aria-valuemin="0" aria-valuemax="100">
      <div class="mmsc__before"></div><span class="mmsc__lbl" style="left:14px">Before</span>
      <div class="mmsc__after"><span class="mmsc__lbl" style="right:14px">After</span></div><div class="mmsc__h"><span aria-hidden="true">‹ ›</span></div></div>
    <div class="mmsc__res"></div><div class="mmsc__gal"><div class="a"></div><div class="b"></div></div>
    <blockquote class="mmsc__q"><p>“Sales asked for new packaging on Monday. With the new system it was on shelves by Friday.”</p><cite>Jonas Pereira · Brand lead, Harbor &amp; Pine</cite></blockquote>
    <a class="mmsc__next" href="#"><span class="bg"></span><span><small>Next project</small><b></b></span><i aria-hidden="true">→</i></a>`;
  root.querySelector('h2')!.textContent = opts.title ?? 'A 25-year-old brand, rebuilt for the next 25.';
  root.querySelector('.mmsc__row p')!.textContent =
    opts.summary ??
    'Harbor & Pine had outgrown a logo drawn for a single shop. We kept the warmth, cut everything else, and built a system that works on a jar lid and a delivery van.';
  const dl = root.querySelector('dl')!;
  for (const f of opts.facts ?? [{ label: 'Client', value: 'Harbor & Pine' }, { label: 'Year', value: '2026' }, { label: 'Role', value: 'Identity, packaging' }, { label: 'Team', value: '4 people, 10 weeks' }]) {
    const dt = document.createElement('dt');
    dt.textContent = f.label;
    const dd = document.createElement('dd');
    dd.textContent = f.value;
    const d = document.createElement('div');
    d.append(dt, dd);
    dl.append(d);
  }
  const page = studioPage(root, 'case', opts.studio ?? 'Fold Studio', (p) => opts.onNavigate?.(p));
  host.append(page);
  const accent = getComputedStyle(root).getPropertyValue('--mmsc-accent').trim() || '#ff4d2e';
  root.querySelector('.mmsc__before')!.innerHTML = before();
  const afterEl = root.querySelector('.mmsc__after') as HTMLElement;
  afterEl.insertAdjacentHTML('afterbegin', after(accent));
  const next = root.querySelector('.mmsc__next') as HTMLAnchorElement;
  next.querySelector('.bg')!.innerHTML = nextArt(accent);
  root.querySelector('.mmsc__gal .a')!.innerHTML = after(accent);
  root.querySelector('.mmsc__gal .b')!.innerHTML = jars(accent);
  next.querySelector('b')!.textContent = opts.next ?? 'Lumen Health';
  next.addEventListener('click', (e) => {
    e.preventDefault();
    opts.onNext?.();
  });

  // comparison handle on a spring
  const cmp = root.querySelector('.mmsc__cmp') as HTMLElement;
  const handle = root.querySelector('.mmsc__h') as HTMLElement;
  const H = { x: 0.5, v: 0, t: 0.5 };
  let drag = false, user = false, raf = 0, last = performance.now(), auto = 0;
  const setT = (v: number) => {
    H.t = Math.max(0, Math.min(1, v));
    cmp.setAttribute('aria-valuenow', String(Math.round(H.t * 100)));
  };
  setT(0.5);
  const fromEvent = (e: PointerEvent) => {
    const r = cmp.getBoundingClientRect();
    setT((e.clientX - r.left) / r.width);
  };
  cmp.addEventListener('pointerdown', (e) => {
    drag = user = true;
    cmp.setPointerCapture?.(e.pointerId);
    fromEvent(e);
  });
  cmp.addEventListener('pointermove', (e) => drag && fromEvent(e));
  cmp.addEventListener('pointerup', () => (drag = false));
  cmp.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 0.1 : 0.04;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      user = true;
      setT(H.t + (e.key === 'ArrowRight' ? step : -step));
    }
    if (e.key === 'Home') setT(0);
    if (e.key === 'End') setT(1);
  });

  // results count up when visible
  const res = root.querySelector('.mmsc__res')!;
  const results = (opts.results ?? [{ value: 38, suffix: '%', label: 'more repeat orders in six months' }, { value: 212, label: 'touchpoints redesigned' }, { value: 4, suffix: '×', label: 'faster to make new packaging' }]).map((r) => {
    const d = document.createElement('div');
    d.innerHTML = '<b>0</b><span></span>';
    d.querySelector('span')!.textContent = r.label;
    res.append(d);
    return { r, b: d.querySelector('b')!, p: 0 };
  });
  let counting = false;
  const io = new IntersectionObserver(([e]) => {
    if (e?.isIntersecting) counting = true;
  });
  io.observe(res);

  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    if (opts.autoplay && !user) {
      auto += dt;
      setT(0.5 + Math.sin(auto * 1.1) * 0.32);
    }
    if (reduced()) H.x = H.t;
    else
      for (let s = 0; s < dt; s += 1 / 240) {
        const h = Math.min(1 / 240, dt - s);
        H.v += (-300 * (H.x - H.t) - 28 * H.v) * h;
        H.x += H.v * h;
      }
    const w = cmp.clientWidth;
    afterEl.style.clipPath = `inset(0 0 0 ${(H.x * 100).toFixed(2)}%)`;
    handle.style.transform = `translateX(${(H.x * w).toFixed(1)}px)`;
    if (counting)
      for (const c of results) {
        c.p = reduced() ? 1 : Math.min(1, c.p + dt / 1.6);
        const e = 1 - (1 - c.p) ** 3;
        c.b.textContent = `${Math.round(c.r.value * e).toLocaleString()}${c.r.suffix ?? ''}`;
      }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  return {
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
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
