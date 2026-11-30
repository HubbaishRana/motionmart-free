/*!
 * Studio Home · Motionmart · Studio website kit
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * The home page of a design studio site: a headline that rises word by word, and a project
 * index where a preview card follows the cursor on a spring, leaning into the direction it moves.
 * Project art is generated (no stock images). No dependencies.
 */

export interface StudioProject {
  name: string;
  tags: string;
  year: string;
}

export interface StudioHomeOptions {
  studio?: string;
  headline?: string;
  intro?: string;
  projects?: StudioProject[];
  clients?: string[];
  /** Showcase mode: the preview walks through the projects by itself. */
  autoplay?: boolean;
  onNavigate?: (page: StudioPage) => void;
}

export interface StudioHome {
  destroy(): void;
}

const CSS = `
.mmsh,.mmsh *,.mmsh *::before,.mmsh *::after{box-sizing:border-box}
.mmsh{--mmsh-accent:var(--studio-accent,#ff4d2e);--mmsh-ink:var(--studio-ink,#ffffff);position:relative;width:100%;overflow:hidden;border-radius:20px;
background:#f3f0e8;color:#15130f;font:16px/1.5 var(--mm-font-body,system-ui,sans-serif)}
.mmsh nav{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 5%}
.mmsh__logo{font:700 19px/1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.03em}
.mmsh__logo i{display:inline-block;width:9px;height:9px;margin-left:3px;border-radius:50%;background:var(--mmsh-accent)}
.mmsh nav ul{display:flex;gap:26px;margin:0;padding:0;list-style:none}
.mmsh nav a{color:inherit;text-decoration:none;font-size:15px}
.mmsh nav a:hover{text-decoration:underline;text-underline-offset:4px}
.mmsh__cta{height:40px;padding:0 16px;border:0;border-radius:99px;background:#15130f;color:#f3f0e8;font:600 14px/1 inherit;font-family:inherit;cursor:pointer}
.mmsh__cta:focus-visible,.mmsh a:focus-visible{outline:2px solid var(--mmsh-accent);outline-offset:3px}
.mmsh h1{margin:34px 5% 0;max-width:15ch;font:500 clamp(40px,7vw,96px)/.95 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmsh h1 span{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.06em}
.mmsh h1 span b{display:inline-block;font-weight:inherit;transform:translateY(105%);animation:mmsh-up .9s cubic-bezier(.16,1,.3,1) forwards;animation-delay:calc(var(--i)*70ms + 100ms)}
.mmsh h1 em{font-style:normal;color:var(--mmsh-accent)}
@keyframes mmsh-up{to{transform:none}}
.mmsh__intro{display:flex;justify-content:space-between;align-items:end;gap:24px;margin:26px 5% 0;color:#5d574d}
.mmsh__intro p{margin:0;max-width:40ch}
.mmsh__intro span{font-size:14px;white-space:nowrap}
.mmsh__list{position:relative;margin:48px 5% 0;padding:0;list-style:none;border-top:1px solid #15130f}
.mmsh__list li{border-bottom:1px solid rgb(21 19 15/.18)}
.mmsh__list a{display:grid;grid-template-columns:44px 1fr auto 60px;align-items:center;gap:12px;padding:20px 0;color:inherit;text-decoration:none;transition:color .3s,padding .5s cubic-bezier(.16,1,.3,1)}
.mmsh__list a b{font:500 clamp(20px,2.6vw,30px)/1.1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.03em}
.mmsh__list small{font-size:13px;color:#8a8478}
.mmsh__list .t{font-size:14px;color:#5d574d}
.mmsh__list [data-on]{padding-left:14px;color:var(--mmsh-accent)}
.mmsh__prev{position:absolute;left:0;top:0;width:260px;height:180px;border-radius:14px;overflow:hidden;pointer-events:none;opacity:0;z-index:2;
box-shadow:0 30px 60px -24px rgb(21 19 15/.45);will-change:transform,opacity;transition:opacity .25s}
.mmsh__prev svg{width:100%;height:100%;display:block}
.mmsh__marq{contain:inline-size;margin-top:52px;padding:18px 0;background:#15130f;color:#f3f0e8;overflow:hidden;white-space:nowrap}
.mmsh__marq div{display:inline-flex;gap:48px;padding-right:48px;animation:mmsh-m 26s linear infinite;font:500 20px/1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.02em}
.mmsh__marq i{align-self:center;width:10px;height:10px;border-radius:50%;background:var(--mmsh-accent)}
@keyframes mmsh-m{to{transform:translateX(-100%)}}
@media (max-width:720px){.mmsh nav ul{display:none}.mmsh__list a{grid-template-columns:32px 1fr 44px}.mmsh__list .t{display:none}.mmsh__intro{flex-direction:column;align-items:start}}
@media (prefers-reduced-motion:reduce){.mmsh h1 span b{animation:none;transform:none}.mmsh__marq div{animation:none}}
.mmsh__svc{margin:64px 5% 0}
.mmsh__svc h2{margin:0 0 20px;font:500 clamp(28px,3.6vw,44px)/1.05 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmsh__q cite{font-size:14px;font-weight:600;color:#8a8478;font-style:normal}
.mmsh__svc ol{margin:0;padding:0;list-style:none;border-top:1px solid #15130f}
.mmsh__svc li{position:relative;display:grid;grid-template-columns:1fr 1fr 30px;align-items:center;gap:12px;padding:22px 14px;border-bottom:1px solid rgb(21 19 15/.18);overflow:hidden;isolation:isolate;transition:color .4s}
.mmsh__svc li::before{content:"";position:absolute;inset:0;z-index:-1;background:#15130f;transform:scaleY(0);transform-origin:50% 100%;transition:transform .5s cubic-bezier(.16,1,.3,1)}
.mmsh__svc li:hover{color:#f3f0e8}
.mmsh__svc li:hover::before{transform:none}
.mmsh__svc li b{font:500 clamp(22px,3vw,34px)/1.1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.03em}
.mmsh__svc li span{font-size:15px;opacity:.7}
.mmsh__svc li i{font-style:normal;font-size:22px;transform:translateX(-12px);opacity:0;transition:transform .5s cubic-bezier(.16,1,.3,1),opacity .3s}
.mmsh__svc li:hover i{transform:none;opacity:1}
.mmsh__q{margin:72px 5% 0;padding:0}
.mmsh__q p{margin:0;max-width:26ch;font:500 clamp(26px,3.6vw,46px)/1.15 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.035em}
.mmsh__q p em{font-style:normal;color:var(--mmsh-accent)}
.mmsh__q cite{display:block;margin-top:18px}
@media (max-width:720px){.mmsh__svc li{grid-template-columns:1fr}.mmsh__svc li span,.mmsh__svc li i{display:none}}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsh-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsh-css';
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

const DEFAULT: StudioProject[] = [
  { name: 'Harbor & Pine', tags: 'Identity, packaging', year: '2026' },
  { name: 'Lumen Health', tags: 'Product, design system', year: '2026' },
  { name: 'Northwind Atlas', tags: 'Website, motion', year: '2025' },
  { name: 'Okra Kitchen', tags: 'Identity, signage', year: '2025' },
  { name: 'Field Notes Radio', tags: 'Brand, campaign', year: '2024' },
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

export function createStudioHome(host: HTMLElement, opts: StudioHomeOptions = {}): StudioHome {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const projects = opts.projects ?? DEFAULT;
  const root = document.createElement('div');
  root.className = 'mmsh';
  root.innerHTML = `<h1></h1><div class="mmsh__intro"><p></p><span>Selected work, 2024–2026</span></div>
    <ul class="mmsh__list"></ul><div class="mmsh__prev" aria-hidden="true"></div>
    <section class="mmsh__svc"><h2>What we do</h2><ol>
      <li><b>Brand identity</b><span>Names, logos, type, voice and the system that holds them.</span><i aria-hidden="true">→</i></li>
      <li><b>Digital products</b><span>Apps and platforms people understand on the first try.</span><i aria-hidden="true">→</i></li>
      <li><b>Websites</b><span>Fast, accessible sites your team can update themselves.</span><i aria-hidden="true">→</i></li>
      <li><b>Motion</b><span>Launch films, product animation and living logos.</span><i aria-hidden="true">→</i></li></ol></section>
    <blockquote class="mmsh__q"><p>“They didn’t give us a logo. They gave us a way of <em>talking about ourselves.</em>”</p><cite>Maya Okafor · Founder, Harbor &amp; Pine</cite></blockquote>
    <div class="mmsh__marq" aria-hidden="true"></div>`;
  // headline: each word in a mask; *word* marks the accent word
  const h1 = root.querySelector('h1')!;
  const words = (opts.headline ?? 'We design brands people *remember.*').split(' ');
  h1.setAttribute('aria-label', words.join(' ').replace(/\*/g, ''));
  words.forEach((w, i) => {
    const span = document.createElement('span');
    span.setAttribute('aria-hidden', 'true');
    const b = document.createElement('b');
    b.style.setProperty('--i', String(i));
    if (/^\*.*\*$/.test(w)) {
      const em = document.createElement('em');
      em.textContent = w.replace(/\*/g, '');
      b.append(em);
    } else b.textContent = w;
    span.append(b);
    h1.append(span, ' ');
  });
  root.querySelector('.mmsh__intro p')!.textContent = opts.intro ?? 'An independent studio of twelve. We build identities, products and the stories that hold them together.';
  const marq = root.querySelector('.mmsh__marq')!;
  const clients = opts.clients ?? ['Harbor & Pine', 'Lumen', 'Northwind', 'Okra', 'Field Notes', 'Parcel', 'Mossgrove'];
  const strip = clients.map((c) => `<span>${c.replace(/[<&]/g, '')}</span><i aria-hidden="true"></i>`).join('');
  marq.innerHTML = `<div>${strip}</div><div>${strip}</div>`;
  const page = studioPage(root, 'home', opts.studio ?? 'Fold Studio', (p) => opts.onNavigate?.(p));
  host.append(page);

  const accent = getComputedStyle(root).getPropertyValue('--mmsh-accent').trim() || '#ff4d2e';
  const list = root.querySelector('.mmsh__list') as HTMLElement;
  const prev = root.querySelector('.mmsh__prev') as HTMLElement;
  const rows = projects.map((p, i) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#';
    a.innerHTML = '<small></small><b></b><span class="t"></span><small></small>';
    const [n, b, t, y] = Array.from(a.children) as HTMLElement[];
    n!.textContent = String(i + 1).padStart(2, '0');
    b!.textContent = p.name;
    t!.textContent = p.tags;
    y!.textContent = p.year;
    a.addEventListener('click', (e) => e.preventDefault());
    li.append(a);
    list.append(li);
    return a;
  });

  // spring-follow preview
  const P = { x: 0, y: 0, vx: 0, vy: 0 };
  let tx = 0, ty = 0, on = -1, raf = 0, last = performance.now(), userIn = false, autoT = 0;
  function show(i: number) {
    if (i === on) return;
    on = i;
    rows.forEach((r, k) => r.toggleAttribute('data-on', k === i));
    prev.style.opacity = i < 0 ? '0' : '1';
    if (i >= 0) prev.innerHTML = studioPoster(i + 3, accent);
  }
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    if (opts.autoplay && !userIn) {
      autoT += dt;
      const i = Math.floor(autoT / 1.4) % rows.length;
      const r = rows[i]!.getBoundingClientRect(), R = root.getBoundingClientRect();
      tx = r.left - R.left + r.width * (0.45 + 0.12 * Math.sin(autoT * 1.3));
      ty = r.top - R.top + r.height / 2;
      show(i);
    }
    if (reduced()) {
      P.x = tx;
      P.y = ty;
      P.vx = 0;
    } else
      for (let s = 0; s < dt; s += 1 / 240) {
        const h = Math.min(1 / 240, dt - s);
        P.vx += (-140 * (P.x - tx) - 20 * P.vx) * h;
        P.vy += (-140 * (P.y - ty) - 20 * P.vy) * h;
        P.x += P.vx * h;
        P.y += P.vy * h;
      }
    const lean = Math.max(-14, Math.min(14, P.vx * 0.012));
    prev.style.transform = `translate(${(P.x - 130).toFixed(1)}px, ${(P.y - 90).toFixed(1)}px) rotate(${lean.toFixed(2)}deg) skewX(${(-lean * 0.4).toFixed(2)}deg)`;
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  list.addEventListener('pointermove', (e) => {
    userIn = true;
    const R = root.getBoundingClientRect();
    tx = e.clientX - R.left;
    ty = e.clientY - R.top;
    const i = rows.findIndex((r) => r.contains(e.target as Node));
    if (i >= 0) show(i);
  });
  list.addEventListener('pointerleave', () => {
    userIn = false;
    if (!opts.autoplay) show(-1);
  });
  rows.forEach((r, i) => {
    r.addEventListener('focus', () => {
      const b = r.getBoundingClientRect(), R = root.getBoundingClientRect();
      tx = b.right - R.left - 200;
      ty = b.top - R.top + b.height / 2;
      show(i);
    });
    r.addEventListener('blur', () => show(-1));
  });

  return {
    destroy() {
      cancelAnimationFrame(raf);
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
