/*!
 * Studio About · Motionmart · Studio website kit
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * The about page: a statement whose words light up one by one as it scrolls into view, a team
 * grid where portraits tilt toward the cursor, and a services strip that speeds up and leans
 * when the pointer moves fast. Portraits are generated (no stock photos). No dependencies.
 */

export interface StudioPerson {
  name: string;
  role: string;
}

export interface StudioAboutOptions {
  /** Called when a nav or footer link is used. */
  onNavigate?: (page: StudioPage) => void;
  /** Studio name in the nav and footer. */
  studio?: string;
  statement?: string;
  team?: StudioPerson[];
  services?: string[];
  /** Showcase mode: the statement replays and the strip pulses. */
  autoplay?: boolean;
}

export interface StudioAbout {
  destroy(): void;
}

const CSS = `
.mmsa,.mmsa *,.mmsa *::before,.mmsa *::after{box-sizing:border-box}
.mmsa{--mmsa-accent:var(--studio-accent,#ff4d2e);--mmsa-ink:var(--studio-ink,#ffffff);width:100%;padding:48px 0 0;border-radius:20px;overflow:hidden;background:#f3f0e8;color:#15130f;
font:16px/1.55 var(--mm-font-body,system-ui,sans-serif)}
.mmsa__k{margin:0 5%;font-size:14px;font-weight:600;color:var(--mmsa-accent)}
.mmsa__st{margin:0 5%;max-width:24ch;font:500 clamp(28px,4.2vw,54px)/1.06 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.045em}
.mmsa__st span{opacity:.16;transition:opacity .5s}
.mmsa__st span[data-on]{opacity:1}
.mmsa__team{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:46px 5% 0;perspective:900px}
.mmsa__p{margin:0}
.mmsa__ph{aspect-ratio:3/4;border-radius:14px;overflow:hidden;will-change:transform;transform-style:preserve-3d}
.mmsa__ph svg{width:100%;height:100%;display:block}
.mmsa__p figcaption{padding-top:10px}
.mmsa__p b{display:block;font-weight:600}
.mmsa__p span{font-size:14px;color:#8a8478}
.mmsa__strip{contain:inline-size;margin-top:52px;padding:22px 0;background:var(--mmsa-accent);color:var(--mmsa-ink);overflow:hidden;white-space:nowrap}
.mmsa__track{display:inline-flex;will-change:transform}
.mmsa__track span{padding:0 28px;font:500 clamp(26px,3.4vw,44px)/1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmsa__track span:nth-child(even){font-style:italic;font-weight:400}
@media (max-width:760px){.mmsa__team{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mmsa__h{margin:72px 5% 20px;font:500 clamp(26px,3.2vw,40px)/1.05 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmsa__proc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:0 5%;padding:0;list-style:none;counter-reset:p}
.mmsa__proc li{padding:20px;border-radius:16px;background:#e9e4d8;transition:transform .5s cubic-bezier(.3,1.5,.5,1),background .3s,color .3s}
.mmsa__proc li:hover{transform:translateY(-6px);background:#15130f;color:#f3f0e8}
.mmsa__proc li::before{counter-increment:p;content:"0" counter(p);display:block;margin-bottom:22px;font-weight:600;color:var(--mmsa-accent)}
.mmsa__proc b{display:block;font:600 19px/1.2 var(--mm-font-display,system-ui,sans-serif)}
.mmsa__proc span{display:block;margin-top:6px;font-size:14px;opacity:.7}
.mmsa__aw{margin:0 5%;padding:0;list-style:none;border-top:1px solid #15130f}
.mmsa__aw li{display:grid;grid-template-columns:80px 1fr 1fr;gap:12px;padding:16px 0;border-bottom:1px solid rgb(21 19 15/.18);transition:padding .5s cubic-bezier(.16,1,.3,1),color .3s}
.mmsa__aw li:hover{padding-left:12px;color:var(--mmsa-accent)}
.mmsa__aw span{color:#8a8478}
@media (max-width:760px){.mmsa__proc{grid-template-columns:1fr 1fr}.mmsa__aw li{grid-template-columns:60px 1fr}.mmsa__aw li span:last-child{display:none}}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsa-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsa-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** A generated portrait: an illustrated face and shoulders, no stock photos. */
function portrait(i: number, accent: string): string {
  // the same illustrated faces as the avatars, cropped to a 3:4 portrait on the studio palette
  const bg = ['#e7e1d3', '#2f5d50', '#f2c14e', accent][i % 4]!;
  return paAvatar(i * 4 + 2, bg)
    .replace('viewBox="0 0 100 100"', 'viewBox="13 2 74 98" preserveAspectRatio="xMidYMid slice"')
    .replace(/<circle cx="50" cy="50" r="50" fill="[^"]+"\/>/, `<rect x="0" y="0" width="100" height="110" fill="${bg}"/>`);
}

const TEAM: StudioPerson[] = [
  { name: 'Ana Ruiz', role: 'Founder, design' },
  { name: 'Theo Marsh', role: 'Creative director' },
  { name: 'Ife Adeyemi', role: 'Product design' },
  { name: 'Jonah Park', role: 'Motion, 3D' },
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

// ---- Pulse art kit (generated illustrations: avatars, rider, runner, scenery) ----
const PA_NS = 'http://www.w3.org/2000/svg';

/** An illustrated avatar (bust in a circle). Same seed, same person. */
export function paAvatar(seed: number, bg?: string): string {
  const r = (n: number) => ((seed * 9301 + 49297 * (n + 1)) % 233280) / 233280;
  const bgs = ['#ffb547', '#4fd8ff', '#b6ff5c', '#ff8fb8', '#a99bff', '#ff4f6d'];
  const skins = ['#f6d0b1', '#e8b48f', '#c98b62', '#9a603f', '#6b4128', '#f1c7a0'];
  const hairs = ['#1b1410', '#4a2a17', '#8a5a2b', '#d8a657', '#2b2b38', '#b23a2e'];
  const shirts = ['#ff4f6d', '#2a2552', '#ffffff', '#4fd8ff', '#ffb547', '#1d1936'];
  const b = bg ?? bgs[Math.floor(r(0) * bgs.length)]!;
  const skin = skins[Math.floor(r(1) * skins.length)]!;
  const hair = hairs[Math.floor(r(2) * hairs.length)]!;
  const shirt = shirts[Math.floor(r(3) * shirts.length)]!;
  const style = Math.floor(r(4) * 5);
  const back = [
    '',
    `<path d="M26 34c-4 14-2 30 4 38h40c6-8 8-24 4-38z" fill="${hair}"/>`,
    '',
    `<circle cx="50" cy="20" r="11" fill="${hair}"/>`,
    `<path d="M24 40c-2 12 0 22 6 28l6-30zM76 40c2 12 0 22-6 28l-6-30z" fill="${hair}"/>`,
  ][style];
  const front = [
    `<path d="M31 40c0-12 8-20 19-20s19 8 19 20c-4-6-10-9-19-9s-15 3-19 9z" fill="${hair}"/>`,
    `<path d="M30 42c0-14 9-22 20-22s20 8 20 22c-6-8-12-10-20-10-6 0-12 3-17 9z" fill="${hair}"/>`,
    `<path d="M32 38c2-10 9-15 18-15 10 0 16 6 18 13-6-2-11-6-14-10-5 6-13 9-22 12z" fill="${hair}"/>`,
    `<path d="M31 40c0-12 8-19 19-19s19 7 19 19c-5-5-11-8-19-8s-14 3-19 8z" fill="${hair}"/>`,
    `<path d="M30 44c0-15 9-24 20-24s20 9 20 24l-4-6c-4-5-9-8-16-8s-12 3-16 8z" fill="${hair}"/>`,
  ][style];
  const beard = r(5) > 0.8 && style !== 1 && style !== 4 ? `<path d="M37 52c2 10 7 14 13 14s11-4 13-14c-4 4-8 5-13 5s-9-1-13-5z" fill="${hair}" opacity=".9"/>` : '';
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="${b}"/>
    <g>${back}
    <path d="M18 100c2-18 15-28 32-28s30 10 32 28z" fill="${shirt}"/><rect x="43" y="58" width="14" height="16" rx="6" fill="${skin}"/>
    <ellipse cx="50" cy="44" rx="18" ry="20" fill="${skin}"/>${front}${beard}
    <ellipse cx="43" cy="46" rx="2" ry="2.4" fill="#1b1410"/><ellipse cx="57" cy="46" rx="2" ry="2.4" fill="#1b1410"/>
    <path d="M43 54c4 4 10 4 14 0" fill="none" stroke="#1b1410" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="38" cy="52" r="3" fill="#ff8fb8" opacity=".35"/><circle cx="62" cy="52" r="3" fill="#ff8fb8" opacity=".35"/></g></svg>`;
}

/** 2-bone IK: joint position for a limb from a to b with segment lengths l1, l2 (bend side +1/-1). */
function paIK(ax: number, ay: number, bx: number, by: number, l1: number, l2: number, side: number) {
  const dx = bx - ax, dy = by - ay;
  const d = Math.min(l1 + l2 - 0.01, Math.max(0.01, Math.hypot(dx, dy)));
  const a = Math.atan2(dy, dx);
  const k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  return [ax + Math.cos(a - k * side) * l1, ay + Math.sin(a - k * side) * l1] as const;
}

/** A cyclist on a road bike. Call the returned update(t, speed) every frame to pedal. */
export function paRider(color: string, jersey = '#ffffff') {
  const g = document.createElementNS(PA_NS, 'g');
  g.innerHTML = `
    <g class="pa-w" transform="translate(24 62)"><circle r="17" fill="none" stroke="#14112b" stroke-width="4"/><circle r="17" fill="none" stroke="#ffffff" stroke-opacity=".25" stroke-width="1.2"/>
      <g class="pa-sp" stroke="#ffffff" stroke-opacity=".45" stroke-width="1">${[0, 30, 60, 90, 120, 150].map((a) => `<line x1="-16" y1="0" x2="16" y2="0" transform="rotate(${a})"/>`).join('')}</g><circle r="2.5" fill="#14112b"/></g>
    <g class="pa-w" transform="translate(96 62)"><circle r="17" fill="none" stroke="#14112b" stroke-width="4"/><circle r="17" fill="none" stroke="#ffffff" stroke-opacity=".25" stroke-width="1.2"/>
      <g class="pa-sp" stroke="#ffffff" stroke-opacity=".45" stroke-width="1">${[0, 30, 60, 90, 120, 150].map((a) => `<line x1="-16" y1="0" x2="16" y2="0" transform="rotate(${a})"/>`).join('')}</g><circle r="2.5" fill="#14112b"/></g>
    <path d="M24 62 L54 60 L46 33 Z M54 60 L84 35 L46 33 M84 35 L96 62" fill="none" stroke="${color}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M42 31 L52 31" stroke="#14112b" stroke-width="4" stroke-linecap="round"/><path d="M84 35 L86 27 Q92 26 92 31" fill="none" stroke="#14112b" stroke-width="3" stroke-linecap="round"/>
    <path class="pa-lb" fill="none" stroke="#2a2552" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="pa-crank" transform="translate(54 60)"><line class="pa-c1" x1="0" y1="0" x2="9" y2="0" stroke="#14112b" stroke-width="3" stroke-linecap="round"/><circle r="4" fill="none" stroke="#14112b" stroke-width="2"/></g>
    <path d="M47 29 L76 15" stroke="${jersey}" stroke-width="10" stroke-linecap="round"/>
    <path class="pa-arm" d="M76 16 L84 24 L89 28" fill="none" stroke="#e8b48f" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="82" cy="8" r="6" fill="#e8b48f"/><path d="M75 7 Q82 -2 90 6 L88 8 Q82 3 76 9Z" fill="${color}"/>
    <path class="pa-lf" fill="none" stroke="#14112b" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const wheels = g.querySelectorAll('.pa-sp');
  const lf = g.querySelector('.pa-lf')!, lb = g.querySelector('.pa-lb')!, c1 = g.querySelector('.pa-c1')!;
  let ang = 0;
  const update = (dt: number, speed = 1) => {
    ang += dt * speed * 6;
    wheels.forEach((w) => w.setAttribute('transform', `rotate(${((ang * 180) / Math.PI) * 1.6})`));
    const hx = 48, hy = 29, bx = 54, by = 60, L = 9;
    const leg = (a: number) => {
      const px = bx + Math.cos(a) * L, py = by + Math.sin(a) * L;
      const [kx, ky] = paIK(hx, hy, px, py, 19, 19, -1);
      return `M${hx} ${hy} L${kx.toFixed(1)} ${ky.toFixed(1)} L${px.toFixed(1)} ${py.toFixed(1)} l4 0`;
    };
    lf.setAttribute('d', leg(ang));
    lb.setAttribute('d', leg(ang + Math.PI));
    c1.setAttribute('x2', (Math.cos(ang) * 9).toFixed(1));
    c1.setAttribute('y2', (Math.sin(ang) * 9).toFixed(1));
    g.setAttribute('data-bob', String(Math.sin(ang * 2) * 0.6));
  };
  update(0);
  return { g, update };
}

/** A runner. update(dt, speed) swings the limbs through a running cycle. */
export function paRunner(color: string, skin = '#c98b62') {
  const g = document.createElementNS(PA_NS, 'g');
  g.innerHTML = `<path class="pa-ab" fill="none" stroke="${skin}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
    <path class="pa-gb" fill="none" stroke="#2a2552" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M30 40 L33 20" stroke="${color}" stroke-width="10" stroke-linecap="round"/><circle cx="35" cy="11" r="6.5" fill="${skin}"/>
    <path d="M28 9 Q35 1 42 8" fill="none" stroke="#1b1410" stroke-width="4" stroke-linecap="round"/>
    <path class="pa-gf" fill="none" stroke="#14112b" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="pa-af" fill="none" stroke="${skin}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const gf = g.querySelector('.pa-gf')!, gb = g.querySelector('.pa-gb')!, af = g.querySelector('.pa-af')!, ab = g.querySelector('.pa-ab')!;
  let p = 0;
  const limb = (ox: number, oy: number, a1: number, l1: number, a2: number, l2: number) => {
    const kx = ox + Math.sin(a1) * l1, ky = oy + Math.cos(a1) * l1;
    return `M${ox} ${oy} L${kx.toFixed(1)} ${ky.toFixed(1)} L${(kx + Math.sin(a2) * l2).toFixed(1)} ${(ky + Math.cos(a2) * l2).toFixed(1)}`;
  };
  const update = (dt: number, speed = 1) => {
    p += dt * speed * 9;
    const s = Math.sin(p), c = Math.cos(p);
    // thigh swing, knee bends most on the back swing
    const th = (x: number) => x * 0.75;
    const sh = (x: number, cc: number) => x * 0.75 - (0.3 + Math.max(0, cc) * 1.4);
    gf.setAttribute('d', limb(30, 40, th(s), 17, sh(s, c), 17));
    gb.setAttribute('d', limb(30, 40, th(-s), 17, sh(-s, -c), 17));
    af.setAttribute('d', limb(33, 22, -s * 0.9, 11, -s * 0.9 + 1.6, 10));
    ab.setAttribute('d', limb(33, 22, s * 0.9, 11, s * 0.9 + 1.6, 10));
    g.setAttribute('data-bob', String(Math.abs(c) * -2.5 + 9)); // +9: feet never fully straighten, keep them on the ground
  };
  update(0);
  return { g, update };
}

/** A weightlifter doing squats with a barbell. update(dt, speed) runs the rep cycle. */
export function paLifter(color: string, skin = '#e8b48f') {
  const g = document.createElementNS(PA_NS, 'g');
  g.innerHTML = `<path class="pa-ll" fill="none" stroke="#14112b" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="pa-tr" stroke="${color}" stroke-width="11" stroke-linecap="round"/><circle class="pa-hd" r="6.5" fill="${skin}"/>
    <path class="pa-am" fill="none" stroke="${skin}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="pa-bb"><line x1="-24" y1="0" x2="24" y2="0" stroke="#d9dbe6" stroke-width="3" stroke-linecap="round"/><rect x="-28" y="-9" width="6" height="18" rx="2" fill="#14112b"/><rect x="22" y="-9" width="6" height="18" rx="2" fill="#14112b"/></g>`;
  const ll = g.querySelector('.pa-ll')!, tr = g.querySelector('.pa-tr')!, hd = g.querySelector('.pa-hd')!, am = g.querySelector('.pa-am')!, bb = g.querySelector('.pa-bb')!;
  let p = 0;
  const update = (dt: number, speed = 1) => {
    p += dt * speed * 2.6;
    const sq = (1 - Math.cos(p)) / 2; // 0 standing .. 1 deep squat
    const hx = 30 - sq * 7, hy = 44 + sq * 15;
    const [k1x, k1y] = paIK(hx, hy, 24, 78, 18, 18, 1);
    const [k2x, k2y] = paIK(hx, hy, 38, 78, 18, 18, 1);
    ll.setAttribute('d', `M24 78 L${k1x.toFixed(1)} ${k1y.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)} L${k2x.toFixed(1)} ${k2y.toFixed(1)} L38 78`);
    const lean = sq * 0.55;
    const sx = hx + Math.sin(lean) * 22, sy = hy - Math.cos(lean) * 22;
    tr.setAttribute('d', `M${hx.toFixed(1)} ${hy.toFixed(1)} L${sx.toFixed(1)} ${sy.toFixed(1)}`);
    hd.setAttribute('cx', (sx + 2).toFixed(1));
    hd.setAttribute('cy', (sy - 9).toFixed(1));
    bb.setAttribute('transform', `translate(${sx.toFixed(1)} ${(sy + 1).toFixed(1)})`);
    am.setAttribute('d', `M${(sx - 2).toFixed(1)} ${(sy + 2).toFixed(1)} L${(sx - 10).toFixed(1)} ${(sy + 6).toFixed(1)} L${(sx - 13).toFixed(1)} ${(sy + 1).toFixed(1)}`);
    g.setAttribute('data-bob', '0');
  };
  update(0);
  return { g, update };
}

/** A seated yoga figure breathing: arms rise on the in-breath while a soft halo grows. */
export function paYogi(color: string, skin = '#c98b62') {
  const g = document.createElementNS(PA_NS, 'g');
  g.innerHTML = `<circle class="pa-halo" cx="30" cy="44" r="26" fill="${color}" opacity=".18"/>
    <path d="M10 74 Q30 60 50 74 Q30 80 10 74Z" fill="#14112b"/><path d="M30 66 L30 40" stroke="${color}" stroke-width="11" stroke-linecap="round"/>
    <circle cx="30" cy="30" r="6.5" fill="${skin}"/><path class="pa-ya" fill="none" stroke="${skin}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const halo = g.querySelector('.pa-halo')!, ya = g.querySelector('.pa-ya')!;
  let p = 0;
  const update = (dt: number, speed = 1) => {
    p += dt * speed * 1.1;
    const br = (1 - Math.cos(p)) / 2;
    const a = 0.5 + br * 2.3; // arm angle from the side, up to overhead
    const arm = (side: number) => {
      const ex = 30 + side * Math.sin(a) * 11, ey = 42 - Math.cos(a) * 11 + 11;
      const hx = ex + side * Math.sin(a + 0.25) * 10, hy = ey - Math.cos(a + 0.25) * 10;
      return `M30 42 L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}`;
    };
    ya.setAttribute('d', arm(-1) + ' ' + arm(1));
    halo.setAttribute('r', (22 + br * 10).toFixed(1));
    halo.setAttribute('opacity', (0.12 + br * 0.14).toFixed(3));
    g.setAttribute('data-bob', '0');
  };
  update(0);
  return { g, update };
}

/** Ridge height at x for a hills layer (seamless every w px). */
export function paHillY(seed: number, w: number, top: number, amp: number, x: number) {
  const n = 6;
  const yAt = (i: number) => {
    const k = ((i % n) + n) % n;
    return top + Math.sin(seed * 3.1 + k * 1.7) * amp * (0.6 + ((seed * 7 + k * 13) % 5) / 10);
  };
  const xx = ((x % w) + w) % w;
  const i = Math.floor((xx / w) * n);
  const f = (xx / w) * n - i;
  const e = f * f * (3 - 2 * f);
  return yAt(i) + (yAt(i + 1) - yAt(i)) * e;
}

/** Rolling hills as a closed path two tiles wide (2w) so it can scroll seamlessly. */
export function paHills(seed: number, w: number, h: number, top: number, amp: number) {
  let d = `M0 ${h}`;
  for (let x = 0; x <= w * 2; x += w / 48) d += ` L${x.toFixed(1)} ${paHillY(seed, w, top, amp, x).toFixed(1)}`;
  return `${d} L${w * 2} ${h} Z`;
}

/** Shared moving backdrop CSS for Pulse screens: two soft light pools drifting slowly. */
const PA_CSS = `
.pa-host{isolation:isolate}
.pa-bg{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:-1}
.pa-bg i{position:absolute;border-radius:50%;filter:blur(40px);opacity:.55;will-change:transform}
.pa-bg i:nth-child(1){width:260px;height:260px;left:-80px;top:-60px;background:var(--pa-c1,#ff4f6d);animation:pa-d1 14s ease-in-out infinite alternate}
.pa-bg i:nth-child(2){width:300px;height:300px;right:-120px;top:240px;background:var(--pa-c2,#6a4cff);animation:pa-d2 18s ease-in-out infinite alternate}
.pa-bg i:nth-child(3){width:220px;height:220px;left:40px;bottom:-110px;background:var(--pa-c3,#ffb547);opacity:.3;animation:pa-d1 16s ease-in-out infinite alternate-reverse}
@keyframes pa-d1{to{transform:translate(70px,60px) scale(1.15)}}
@keyframes pa-d2{to{transform:translate(-80px,-50px) scale(.9)}}
@media (prefers-reduced-motion:reduce){.pa-bg i{animation:none}}
`;
function paInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('pa-css')) return;
  const s = document.createElement('style');
  s.id = 'pa-css';
  s.textContent = PA_CSS;
  document.head.appendChild(s);
}
/** Adds the drifting light backdrop to a screen root (call once). */
export function paBackdrop(root: HTMLElement, c1?: string, c2?: string, c3?: string) {
  paInjectCss();
  root.classList.add('pa-host');
  const bg = document.createElement('div');
  bg.className = 'pa-bg';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i></i><i></i><i></i>';
  if (c1) bg.style.setProperty('--pa-c1', c1);
  if (c2) bg.style.setProperty('--pa-c2', c2);
  if (c3) bg.style.setProperty('--pa-c3', c3);
  root.prepend(bg);
  return bg;
}
// ---- end Pulse art kit ----

export function createStudioAbout(host: HTMLElement, opts: StudioAboutOptions = {}): StudioAbout {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.createElement('section');
  root.className = 'mmsa';
  root.innerHTML = '<p class="mmsa__st"></p><div class="mmsa__team"></div><h2 class="mmsa__h">How we work</h2><ol class="mmsa__proc"><li><b>Listen</b><span>Two weeks with your team and your customers.</span></li><li><b>Frame</b><span>One clear idea, written down before anything is drawn.</span></li><li><b>Make</b><span>Weekly reviews, real files, no big reveal.</span></li><li><b>Hand over</b><span>Guidelines and source files your team can run with.</span></li></ol><h2 class="mmsa__h">Recognition</h2><ul class="mmsa__aw"><li><b>2026</b><span>Type Directors Club · Certificate</span><span>Harbor &amp; Pine</span></li><li><b>2025</b><span>Brand Impact Awards · Gold</span><span>Northwind Atlas</span></li><li><b>2025</b><span>Awwwards · Site of the Day</span><span>Lumen Health</span></li><li><b>2024</b><span>European Design Awards · Silver</span><span>Field Notes Radio</span></li></ul><div class="mmsa__strip" aria-hidden="true"><div class="mmsa__track"></div></div>';
  const st = root.querySelector('.mmsa__st') as HTMLElement;
  const text = opts.statement ?? 'We are twelve people who think good design should be calm, honest and a little bit surprising.';
  st.setAttribute('aria-label', text);
  const words = text.split(' ').map((w) => {
    const s = document.createElement('span');
    s.setAttribute('aria-hidden', 'true');
    s.textContent = w;
    st.append(s, ' ');
    return s;
  });
  const page = studioPage(root, 'about', opts.studio ?? 'Fold Studio', (p) => opts.onNavigate?.(p));
  host.append(page);
  const accent = getComputedStyle(root).getPropertyValue('--mmsa-accent').trim() || '#ff4d2e';

  const team = root.querySelector('.mmsa__team')!;
  const people = (opts.team ?? TEAM).map((p, i) => {
    const f = document.createElement('figure');
    f.className = 'mmsa__p';
    f.innerHTML = `<div class="mmsa__ph">${portrait(i, accent)}</div><figcaption><b></b><span></span></figcaption>`;
    f.querySelector('b')!.textContent = p.name;
    f.querySelector('figcaption span')!.textContent = p.role;
    team.append(f);
    return { ph: f.querySelector('.mmsa__ph') as HTMLElement, rx: 0, ry: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  });

  const track = root.querySelector('.mmsa__track') as HTMLElement;
  const services = opts.services ?? ['Brand identity', 'Product design', 'Websites', 'Motion', 'Packaging', 'Design systems'];
  const html = services.map((s) => `<span>${s.replace(/[<&]/g, '')}</span>`).join('');
  track.innerHTML = html + html;

  // statement lights up word by word once visible
  let lit = 0, seen = false, litT = 0;
  const io = new IntersectionObserver(([e]) => {
    if (e?.isIntersecting) seen = true;
  });
  io.observe(st);

  let raf = 0, last = performance.now(), off = 0, speed = 60, boost = 0, skew = 0, lastPX = 0, t = 0;
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    if (seen) {
      litT += dt;
      const want = reduced() ? words.length : Math.floor(litT / 0.09);
      if (want !== lit) {
        lit = Math.min(words.length, want);
        words.forEach((w, i) => w.toggleAttribute('data-on', i < lit));
      }
      if (opts.autoplay && litT > words.length * 0.09 + 2.5) litT = 0;
    }
    for (const p of people)
      for (let s = 0; s < dt; s += 1 / 240) {
        const h = Math.min(1 / 240, dt - s);
        p.vx += (-120 * (p.rx - p.tx) - 14 * p.vx) * h;
        p.vy += (-120 * (p.ry - p.ty) - 14 * p.vy) * h;
        p.rx += p.vx * h;
        p.ry += p.vy * h;
      }
    for (const p of people) p.ph.style.transform = `rotateX(${p.rx.toFixed(2)}deg) rotateY(${p.ry.toFixed(2)}deg)`;
    if (!reduced()) {
      if (opts.autoplay) boost = Math.max(boost, Math.sin(t * 0.9) > 0.85 ? 500 : 0);
      boost *= 1 - Math.min(1, dt * 2.2);
      off -= (speed + boost) * dt;
      const w = track.scrollWidth / 2;
      if (w > 0 && -off > w) off += w;
      skew += (-boost * 0.02 - skew) * Math.min(1, dt * 8);
      track.style.transform = `translateX(${off.toFixed(1)}px) skewX(${skew.toFixed(2)}deg)`;
    }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  root.addEventListener('pointermove', (e) => {
    boost = Math.min(900, boost + Math.abs(e.clientX - lastPX) * 4);
    lastPX = e.clientX;
    for (const p of people) {
      const r = p.ph.getBoundingClientRect();
      const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      p.tx = inside ? -((e.clientY - r.top) / r.height - 0.5) * 16 : 0;
      p.ty = inside ? ((e.clientX - r.left) / r.width - 0.5) * 16 : 0;
    }
  });
  root.addEventListener('pointerleave', () => people.forEach((p) => (p.tx = p.ty = 0)));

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
