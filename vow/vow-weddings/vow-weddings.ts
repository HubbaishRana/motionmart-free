/*!
 * Weddings · Motionmart · Vow website kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Every wedding is an album. The pages are real prints on cream paper: grab the corner and the
 * page lifts and follows your finger around the spine, shading as it turns; let go past halfway
 * and it lands, otherwise it falls back. Arrows and the keyboard turn pages too, and the chips
 * swap between couples. The day's details sit underneath. No dependencies.
 */

export interface VowWeddingsOptions {
  dark?: boolean;
  photos?: VwPhotos;
  weddings?: VwWedding[];
  autoplay?: boolean;
  onNavigate?: (page: string) => void;
  onAction?: (id: string) => void;
}

export interface VowWeddings {
  next(): void;
  prev(): void;
  destroy(): void;
}

const CSS = `
.mmvvw__head{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;flex-wrap:wrap;padding:clamp(36px,4.4cqi,68px) 0 clamp(20px,2.6cqi,36px)}
.mmvvw__head h1{margin-top:14px;font-size:clamp(44px,6cqi,92px)}
.mmvvw__chips{display:flex;gap:8px;flex-wrap:wrap}
.mmvvw__chips > button{height:40px;padding:0 18px;border-radius:20px;box-shadow:inset 0 0 0 1px var(--mmvv-line2);font:italic 400 17px/1 var(--mmvv-serif);transition:background-color .2s,color .2s,box-shadow .2s}
.mmvvw__chips > button[aria-pressed="true"]{background:var(--mmvv-text);color:var(--mmvv-bg);box-shadow:none}
.mmvvw__desk{position:relative;padding:clamp(24px,3cqi,48px) 0;display:grid;place-items:center}
.mmvvw__book{position:relative;width:min(100%,940px);aspect-ratio:1.6;perspective:2200px;outline:none}
.mmvvw__book:focus-visible{outline:2px solid var(--mmvv-at);outline-offset:8px}
.mmvvw__book::before{content:"";position:absolute;inset:-10px -12px -14px;border-radius:6px;background:color-mix(in srgb,var(--mmvv-a) 40%,#3b2a33);box-shadow:0 30px 60px -30px rgb(40 20 30/.6)}
.mmvvw__pg{position:absolute;top:0;bottom:0;width:50%;padding:clamp(12px,2cqi,28px) clamp(12px,2cqi,28px) clamp(34px,4cqi,56px);background:#f9f7f5;overflow:hidden}
.mmvvw__pg.l{left:0;box-shadow:inset -18px 0 24px -18px rgb(60 40 30/.35)}
.mmvvw__pg.r{left:50%;box-shadow:inset 18px 0 24px -18px rgb(60 40 30/.35)}
.mmvvw__pg > img{width:100%;height:100%;object-fit:cover;border-radius:2px}
.mmvvw__pg > span{position:absolute;left:clamp(12px,2cqi,28px);right:clamp(12px,2cqi,28px);bottom:clamp(10px,1.4cqi,20px);font:italic 400 clamp(12px,1.25cqi,16px)/1.2 var(--mmvv-serif);color:#6b5a62;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmvvw__pg > small{position:absolute;right:clamp(12px,2cqi,28px);bottom:clamp(10px,1.4cqi,20px);font-size:11px;color:#9a8a90;font-variant-numeric:tabular-nums}
.mmvvw__pg.l > small{left:clamp(12px,2cqi,28px);right:auto}
.mmvvw__pg.l > span{left:auto;text-align:right;padding-left:40px}
.mmvvw__leaf{position:absolute;top:0;bottom:0;width:50%;transform-style:preserve-3d;z-index:4;visibility:hidden}
.mmvvw__leaf > .mmvvw__pg{left:0;width:100%;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.mmvvw__leaf > .mmvvw__pg.b{transform:rotateY(180deg)}
.mmvvw__leaf i{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgb(40 25 20/.35),transparent 60%);opacity:0}
.mmvvw__corner{position:absolute;z-index:6;bottom:0;width:22%;height:40%;touch-action:none;cursor:grab}
.mmvvw__corner.r{right:0}
.mmvvw__corner.l{left:0}
.mmvvw__ctl{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:22px}
.mmvvw__ctl > button{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--mmvv-line2);transition:background-color .2s,opacity .2s}
.mmvvw__ctl > button:disabled{opacity:.35;cursor:default}
.mmvvw__ctl > button svg{width:18px;height:18px}
.mmvvw__ctl > span{min-width:110px;text-align:center;font-size:13.5px;color:var(--mmvv-soft);font-variant-numeric:tabular-nums}
.mmvvw__facts{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:22px 0;border-top:1px solid var(--mmvv-line);border-bottom:1px solid var(--mmvv-line)}
.mmvvw__facts dt{font-size:11.5px;letter-spacing:.01em;color:var(--mmvv-soft)}
.mmvvw__facts dd{margin-top:6px;font:400 20px/1.2 var(--mmvv-serif)}
.mmvvw__story{display:grid;grid-template-columns:1fr 1fr;gap:clamp(20px,4cqi,64px);padding:clamp(36px,4cqi,64px) 0}
.mmvvw__story > p:first-child{font:400 clamp(22px,2.4cqi,32px)/1.3 var(--mmvv-serif)}
.mmvvw__story ul{display:grid;gap:10px;font-size:14.5px}
.mmvvw__story li{display:flex;justify-content:space-between;gap:12px;padding-bottom:10px;border-bottom:1px solid var(--mmvv-line)}
.mmvvw__story li > span:first-child{color:var(--mmvv-soft)}
@container (max-width:820px){
.mmvvw__book{aspect-ratio:1.25}
.mmvvw__facts{grid-template-columns:1fr 1fr}
.mmvvw__story{grid-template-columns:1fr}
.mmvvw__pg > span{display:none}
}
`;
function injectCss() {
  if (document.getElementById('mmvvw-css')) return;
  const s = document.createElement('style');
  s.id = 'mmvvw-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const STORY: Record<string, [string, [string, string][]]> = {
  ines: ['Sixty-four people, one beach and a dinner that ran until the tide came back in.', [['Venue', 'Sublime Comporta, by the dunes'], ['Flowers', 'Garden roses, astrantia, olive'], ['Dinner', 'Grilled fish, long tables on the sand'], ['Music', 'A fado trio, then a DJ until two']]],
  maya: ['A farmhouse in the Val d’Orcia, a ceremony among the cypresses and one table for a hundred and twenty.', [['Venue', 'Podere San Lorenzo, Pienza'], ['Flowers', 'Peonies from the next farm'], ['Dinner', 'Seven courses, no speeches'], ['Music', 'String quartet, then a jazz band']]],
  clara: ['Two people, a sunrise walk and a carved wooden sign. We hiked up at four in the morning.', [['Place', 'Seceda ridge, Val Gardena'], ['Flowers', 'Meadow flowers picked on the way'], ['Dinner', 'A mountain hut, just the two of them'], ['Guests', 'None, then a party at home in May']]],
};

// ---- Vow kit (wedding studio site: tokens, nav, footer, reveals, springs, photos, scroller, rolls) ----
const VOW_CSS = `
.mmvv,.mmvv *,.mmvv *::before,.mmvv *::after{box-sizing:border-box}
.mmvv{--mmvv-a:var(--vow-accent,#9c6b8f);--mmvv-ink:var(--vow-ink,#ffffff);--mmvv-bg:#f6f4f2;--mmvv-bg2:#eae9e7;--mmvv-card:#fffdfa;--mmvv-text:#2a2226;--mmvv-soft:#6e6267;--mmvv-line:rgb(42 34 38/.1);--mmvv-line2:rgb(42 34 38/.2);--mmvv-at:color-mix(in srgb,var(--mmvv-a) 80%,#2a1424);--mmvv-serif:"Iowan Old Style","Palatino Linotype","Book Antiqua",Palatino,Georgia,serif;--mmvv-num:'SF Pro Display','Segoe UI Variable Display','Segoe UI',Roboto,system-ui,sans-serif;--gx:clamp(18px,4.2cqi,72px);position:relative;display:block;width:100%;min-width:0;container-type:inline-size;background:var(--mmvv-bg);color:var(--mmvv-text);font:15.5px/1.6 var(--mm-font-body,system-ui,sans-serif);-webkit-font-smoothing:antialiased;overflow:clip;isolation:isolate;-webkit-tap-highlight-color:transparent}
.mmvv.mmvv--dark{--mmvv-bg:#151214;--mmvv-bg2:#1e1a1d;--mmvv-card:#221d21;--mmvv-text:#f3ece9;--mmvv-soft:#aa9fa4;--mmvv-line:rgb(243 236 233/.1);--mmvv-line2:rgb(243 236 233/.18);--mmvv-at:color-mix(in srgb,var(--mmvv-a) 55%,#fff)}
:where(.mmvv) button,:where(.mmvv) a,:where(.mmvv) input,:where(.mmvv) textarea{font:inherit;color:inherit}
:where(.mmvv) button{border:0;background:none;padding:0;margin:0;cursor:pointer}
:where(.mmvv) a{text-decoration:none}
:where(.mmvv) h1,:where(.mmvv) h2,:where(.mmvv) h3,:where(.mmvv) p,:where(.mmvv) ul,:where(.mmvv) ol,:where(.mmvv) figure,:where(.mmvv) dl,:where(.mmvv) dd{margin:0;padding:0}
:where(.mmvv) li{list-style:none}
.mmvv img{display:block;max-width:100%}
.mmvv h1,.mmvv h2{font-family:var(--mmvv-serif);font-weight:400;letter-spacing:-.02em;line-height:1.02;text-wrap:balance}
.mmvv em{font-style:normal;color:var(--mmvv-at)}
.mmvv p{text-wrap:pretty}
.mmvv button:focus-visible,.mmvv a:focus-visible,.mmvv [tabindex]:focus-visible,.mmvv input:focus-visible,.mmvv textarea:focus-visible{outline:2px solid var(--mmvv-at);outline-offset:3px;border-radius:4px}
.mmvv__w{position:relative;z-index:2;width:100%;max-width:1320px;margin:0 auto;padding:0 var(--gx)}
.mmvv__nav{position:relative;z-index:8;display:flex;align-items:center;gap:24px;height:76px;border-bottom:1px solid var(--mmvv-line)}
.mmvv__logo{display:flex;align-items:center;gap:10px;font:400 24px/1 var(--mmvv-serif);letter-spacing:-.01em;white-space:nowrap}
.mmvv__logo svg{width:22px;height:22px;flex:none;color:var(--mmvv-a)}
.mmvv__links{display:flex;gap:4px;margin-left:auto}
.mmvv__links a{position:relative;display:inline-flex;align-items:center;height:36px;padding:0 12px;font-size:14px;color:var(--mmvv-soft);transition:color .2s}
.mmvv__links a::after{content:"";position:absolute;left:12px;right:12px;bottom:6px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:0 50%;transition:transform .35s cubic-bezier(.3,1,.4,1)}
.mmvv__links a:hover,.mmvv__links a[aria-current]{color:var(--mmvv-text)}
.mmvv__links a:hover::after,.mmvv__links a[aria-current]::after{transform:scaleX(1)}
.mmvv__menu{display:none;width:40px;height:40px;place-items:center;border-radius:50%;box-shadow:inset 0 0 0 1px var(--mmvv-line2);margin-left:auto}
.mmvv__menu svg{width:18px;height:18px}
.mmvv__btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:48px;padding:0 22px;border-radius:999px;background:var(--mmvv-a);color:var(--mmvv-ink);font-size:14.5px;font-weight:500;white-space:nowrap;transition:transform .35s cubic-bezier(.3,1.5,.5,1),background-color .25s,color .25s}
.mmvv__btn:active{transform:scale(.97)}
.mmvv__btn svg{width:16px;height:16px;flex:none;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.mmvv__btn:hover svg{transform:translateX(3px)}
.mmvv__btn--line{background:none;color:var(--mmvv-text);box-shadow:inset 0 0 0 1px var(--mmvv-line2)}
.mmvv__btn--line:hover{box-shadow:inset 0 0 0 1px var(--mmvv-text)}
.mmvv__btn--sm{height:38px;padding:0 16px;font-size:13.5px}
.mmvv__kick{display:flex;align-items:center;gap:10px;font-size:12px;letter-spacing:.01em;color:var(--mmvv-soft)}
.mmvv__kick::before{content:"";width:18px;height:1px;background:var(--mmvv-a)}
.mmvv__sec{position:relative;padding:clamp(48px,5.4cqi,84px) 0}
.mmvv__sec--line{border-top:1px solid var(--mmvv-line)}
.mmvv__h2{margin-top:14px;font-size:clamp(32px,4.6cqi,64px)}
.mmvv__lead{max-width:56ch;margin-top:18px;font-size:clamp(16px,1.35cqi,19px);line-height:1.6;color:var(--mmvv-soft)}
.mmvv__num{font-family:var(--mmvv-num);font-weight:300;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.mmvv__pic{position:relative;display:block;overflow:hidden;background:var(--mmvv-bg2)}
.mmvv__pic > img{width:100%;height:100%;object-fit:cover}
.mmvv [data-rv]{opacity:0;transform:translateY(22px);transition:opacity .9s cubic-bezier(.2,.8,.2,1),transform 1s cubic-bezier(.2,.8,.2,1)}
.mmvv [data-rv].in{opacity:1;transform:none}
.mmvv .mmvv__roll{display:inline-flex;font-variant-numeric:tabular-nums;white-space:nowrap}
.mmvv .mmvv__roll > span{line-height:1.1em}
.mmvv .mmvv__rd{display:inline-block;height:1.1em;line-height:1.1em;overflow:hidden;vertical-align:top}
.mmvv .mmvv__rd > span{display:flex;flex-direction:column;transition:transform 1.2s cubic-bezier(.2,1,.3,1)}
.mmvv .mmvv__rd > span > span{height:1.1em;line-height:1.1em}
.mmvv__foot{border-top:1px solid var(--mmvv-line);padding:clamp(44px,5cqi,72px) 0 28px}
.mmvv__fbig{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;flex-wrap:wrap}
.mmvv__fbig > a:not(.mmvv__btn){font:400 clamp(34px,5.6cqi,84px)/1.05 var(--mmvv-serif);letter-spacing:-.02em;transition:color .25s}
.mmvv__fbig > a:not(.mmvv__btn):hover{color:var(--mmvv-at)}
.mmvv__fcols{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:clamp(36px,4cqi,56px);font-size:14px}
.mmvv__fcols b{display:block;margin-bottom:10px;font-size:12px;font-weight:500;letter-spacing:.01em;color:var(--mmvv-soft)}
.mmvv__fcols a,.mmvv__fcols span{display:block;padding:3px 0;color:var(--mmvv-text)}
.mmvv__fcols a:hover{color:var(--mmvv-at)}
.mmvv__fbase{display:flex;flex-wrap:wrap;gap:8px 24px;margin-top:40px;padding-top:20px;border-top:1px solid var(--mmvv-line);font-size:12.5px;color:var(--mmvv-soft)}
.mmvv__fbase > span:first-child{margin-right:auto}
@container (max-width:820px){
.mmvv__links,.mmvv__navcta{display:none}
.mmvv__menu{display:grid}
.mmvv__fcols{grid-template-columns:1fr 1fr}
}
@media (prefers-reduced-motion:reduce){.mmvv *,.mmvv *::before,.mmvv *::after{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`;
export function vowInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmvv-css')) return;
  const s = document.createElement('style');
  s.id = 'mmvv-css';
  s.textContent = VOW_CSS;
  document.head.appendChild(s);
}
export const vwReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const vwEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const vwClamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export function vwSpring(s: { x: number; v: number }, to: number, k: number, c: number, dt: number) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
/** Visibility-aware animation loop. */
export function vwLoop(el: Element, frame: (dt: number, t: number) => void) {
  let raf = 0, last = performance.now(), t = 0, on = true;
  const io = new IntersectionObserver(([e]) => {
    const was = on;
    on = !!e?.isIntersecting;
    if (on && !was) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  });
  io.observe(el);
  function tick(now: number) {
    if (!on) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    frame(dt, t);
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => {
    on = false;
    cancelAnimationFrame(raf);
    io.disconnect();
  };
}
export function vwTimers() {
  const ids = new Set<number>();
  return {
    after(ms: number, fn: () => void) {
      const id = window.setTimeout(() => (ids.delete(id), fn()), ms);
      ids.add(id);
      return id;
    },
    clear() {
      ids.forEach((i) => clearTimeout(i));
      ids.clear();
    },
  };
}
/** Reveal [data-rv] children as they enter. */
export function vwReveal(root: HTMLElement) {
  const els = root.querySelectorAll<HTMLElement>('[data-rv]');
  if (vwReduced()) {
    els.forEach((el) => el.classList.add('in'));
    return () => {};
  }
  const io = new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }),
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
/** The element that scrolls this page: the first scrolling ancestor, or the window. */
export function vwScroller(el: HTMLElement): HTMLElement | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 4) return p;
  }
  return null;
}
/** Progress 0–1 of a tall section scrolling through its viewport. */
export function vwProgress(section: HTMLElement, scroller: HTMLElement | null) {
  const r = section.getBoundingClientRect();
  const top = scroller ? scroller.getBoundingClientRect().top : 0;
  const vh = scroller ? scroller.clientHeight : window.innerHeight;
  const k = r.height / (section.offsetHeight || 1) || 1;
  return vwClamp((top - r.top) / (r.height - vh * k));
}
export function vwRoot(cls: string, label: string, dark = false): HTMLElement {
  vowInjectCss();
  const r = document.createElement('div');
  r.className = `mmvv${dark ? ' mmvv--dark' : ''} ${cls}`;
  r.setAttribute('role', 'region');
  r.setAttribute('aria-label', label);
  return r;
}
const VW_IC: Record<string, string> = {
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  grid: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.2 12 21 12 21Z"/><circle cx="12" cy="10" r="2.4"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="1"/><path d="m4 7 8 6 8-6"/>',
  phone: '<path d="M6.5 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  prev: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  next: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/>',
  camera: '<path d="M4 8.5h3l1.5-2.5h7L17 8.5h3v10H4v-10Z"/><circle cx="12" cy="13.5" r="3.5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  ring: '<circle cx="12" cy="14" r="6"/><path d="m9.5 4.5 2.5 3 2.5-3"/>',
};
export const vwIcon = (k: string, size = 16) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VW_IC[k] ?? ''}</svg>`;
/** The studio mark: a block on a base. */
export const VW_MARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="13" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="15" cy="13" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
export const VOW_PHOTOS = {
  veil: '1537633552985-df8429e8048b', kiss: '1460978812857-470ed1c77af0', blacksand: '1544078751-58fee2d8a03b', aisle: '1469371670807-013ccf25f16a', table: '1519225421980-715cb0215aed', chairs: '1522673607200-164d1b6ce486',
  lake: '1591604466107-ec97de577aff', hills: '1532712938310-34cb3982ef74', hands: '1520854221256-17451cc331bf', rings: '1606800052052-a08af7148866', peony: '1515934751635-c81c6bc9a2d8', bouquet: '1525258946800-98cfd641d0de',
  bouquet2: '1494955870715-979ca4f13bf0', party: '1583939003579-730e3918a45a', balloons: '1511285560929-80b456fea0bc', loft: '1513278974582-3e1b4a4fa21e', dinner: '1530023367847-a683933f4172', dusk: '1519741497674-611481863552', sign: '1507504031003-b417219a0fde', tent: '1464366400600-7168b8af9bc3',
  rosa: '1573497019940-1c28c88b4f3e', june: '1580489944761-15a19d654956', tom: '1472099645785-5658abf4ff4e', ana: '1573496359142-b8d87734a5a2', mia: '1534528741775-53994a69daeb', will: '1500648767791-00dcc994a43e',
} as const;
export type VwPhotoKey = keyof typeof VOW_PHOTOS;
export type VwPhotos = Partial<Record<VwPhotoKey, string>>;
const VW_FACES = new Set(['rosa', 'june', 'tom', 'ana', 'mia', 'will']);
export function vwSrc(photos: VwPhotos | undefined, key: VwPhotoKey, w = 1200, h = 0) {
  const own = photos?.[key];
  if (own) return own;
  return `https://images.unsplash.com/photo-${VOW_PHOTOS[key]}?auto=format&fit=crop${VW_FACES.has(key) ? '&crop=faces' : ''}&w=${w}${h ? `&h=${h}` : ''}&q=72`;
}
export const vwImg = (photos: VwPhotos | undefined, key: VwPhotoKey, w: number, h = 0, alt = '', eager = false) => `<img src="${vwSrc(photos, key, w, h)}" alt="${vwEsc(alt)}" ${eager ? '' : 'loading="lazy" '}decoding="async" draggable="false">`;
export interface VwWedding {
  id: string;
  couple: string;
  place: string;
  date: string;
  guests: number;
  cover: VwPhotoKey;
  pics: [VwPhotoKey, string][];
}
/** Demo weddings (a function so it never runs before the kit is defined). */
export const vwWeddings = (): VwWedding[] => [
  { id: 'ines', couple: 'Inês & Tom', place: 'Comporta, Portugal', date: 'September 2026', guests: 64, cover: 'veil', pics: [['veil', 'The walk down to the water after the vows'], ['kiss', 'One quiet minute before dinner'], ['rings', 'Her grandmother’s ring, remade'], ['blacksand', 'Last light on the beach'], ['bouquet', 'Garden roses and astrantia'], ['party', 'The girls caught them on the way out']] },
  { id: 'maya', couple: 'Maya & Leo', place: 'Val d’Orcia, Tuscany', date: 'June 2026', guests: 120, cover: 'aisle', pics: [['aisle', 'Ceremony in the cypress garden'], ['table', 'One long table under the pergola'], ['chairs', 'Their two chairs, after everyone left'], ['lake', 'Portraits by the lake'], ['peony', 'Peonies from the farm next door'], ['dinner', 'Dinner, seven courses, no speeches']] },
  { id: 'clara', couple: 'Clara & Sam', place: 'Dolomites, Italy', date: 'August 2026', guests: 2, cover: 'hills', pics: [['hills', 'An elopement for two at sunrise'], ['hands', 'Walking back down'], ['dusk', 'The bouquet she picked on the way'], ['bouquet2', 'A posy of meadow flowers'], ['sign', 'The sign Sam carved'], ['loft', 'Dinner in the hut, just them']] },
];
/** Rolling digits for whole numbers. */
export function vwRoll(el: HTMLElement, text: string) {
  const prev = el.dataset.v ?? '';
  el.dataset.v = text;
  el.setAttribute('aria-label', text);
  if (!el.classList.contains('mmvv__roll') || prev.length !== text.length) {
    el.classList.add('mmvv__roll');
    el.innerHTML = [...text].map((ch) => (/\d/.test(ch) ? `<span class="mmvv__rd" aria-hidden="true"><span>${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>` : `<span aria-hidden="true">${ch === ' ' ? '&nbsp;' : ch}</span>`)).join('');
    void el.offsetWidth;
  }
  [...text].forEach((ch, i) => {
    const c = el.children[i] as HTMLElement | undefined;
    if (c && /\d/.test(ch)) (c.firstElementChild as HTMLElement).style.transform = `translateY(${-Number(ch) * 1.1}em)`;
  });
}
const VW_PAGES: [string, string][] = [['home', 'Home'], ['weddings', 'Weddings'], ['services', 'Services'], ['journal', 'Journal'], ['enquire', 'Enquire']];
export function vwNav(current: string) {
  return `<div class="mmvv__w"><nav class="mmvv__nav" aria-label="Vow">
    <a class="mmvv__logo" href="#" data-nav="home">${VW_MARK}<span>Vow</span></a>
    <div class="mmvv__links">${VW_PAGES.slice(1, 4).map(([k, l]) => `<a href="#" data-nav="${k}"${k === current ? ' aria-current="page"' : ''}>${vwEsc(l)}</a>`).join('')}</div>
    <a class="mmvv__btn mmvv__btn--sm mmvv__navcta" href="#" data-nav="enquire">Check your date</a>
    <button type="button" class="mmvv__menu" aria-label="Menu" data-act="menu">${vwIcon('menu', 18)}</button>
  </nav></div>`;
}
export function vwFooter() {
  return `<footer class="mmvv__foot"><div class="mmvv__w">
    <div class="mmvv__fbig"><a href="#" data-nav="enquire">Tell us about your day.</a><a class="mmvv__btn" href="#" data-nav="enquire">Check your date ${vwIcon('arrow')}</a></div>
    <div class="mmvv__fcols">
      <div><b>Vow</b><span>Wedding planning and photography</span><span>Lisbon and Florence</span></div>
      <div><b>Weddings</b><a href="#" data-nav="weddings">Inês & Tom</a><a href="#" data-nav="weddings">Maya & Leo</a><a href="#" data-nav="weddings">Clara & Sam</a></div>
      <div><b>Studio</b><a href="#" data-nav="services">Services</a><a href="#" data-nav="journal">Journal</a><a href="#" data-nav="enquire">2027 dates</a></div>
      <div><b>Contact</b><a href="#" data-act="mail">hello@vow.example</a><a href="#" data-act="call">+351 910 000 210</a><a href="#" data-act="instagram">Instagram</a></div>
    </div>
    <div class="mmvv__fbase"><span>© 2026 Vow Studio</span><a href="#" data-act="privacy">Privacy</a><a href="#" data-act="terms">Terms</a></div>
  </div></footer>`;
}
/** Wires [data-nav] links to onNavigate and [data-act] to onAction; links never leave a showcase. */
export function vwWire(root: HTMLElement, onNavigate?: (k: string) => void, onAction?: (k: string) => void) {
  const fn = (e: Event) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-nav],[data-act]');
    if (!a || !root.contains(a)) return;
    if (a.tagName === 'A') e.preventDefault();
    if (a.dataset.nav) onNavigate?.(a.dataset.nav);
    else onAction?.(a.dataset.act!);
  };
  root.addEventListener('click', fn);
  return () => root.removeEventListener('click', fn);
}
// ---- end Vow kit ----
export function createVowWeddings(host: HTMLElement, opts: VowWeddingsOptions = {}): VowWeddings {
  const weddings = opts.weddings ?? vwWeddings();
  const root = vwRoot('mmvvw', 'Vow, weddings', !!opts.dark);
  injectCss();
  root.innerHTML = `
    ${vwNav('weddings')}
    <div class="mmvv__w">
      <header class="mmvvw__head"><div><h1>Weddings</h1></div><div class="mmvvw__chips" role="tablist" aria-label="Couples">${weddings.map((w, i) => `<button type="button" role="tab" aria-pressed="${i === 0}" aria-selected="${i === 0}" data-w="${i}">${w.couple}</button>`).join('')}</div></header>
      <div class="mmvvw__desk"><div class="mmvvw__book" data-book tabindex="0" role="group" aria-roledescription="album" aria-label="Album. Arrow keys turn the pages.">
        <div class="mmvvw__pg l" data-l></div><div class="mmvvw__pg r" data-r></div>
        <div class="mmvvw__leaf" data-leaf><div class="mmvvw__pg f" data-lf></div><div class="mmvvw__pg b" data-lb></div></div>
        <span class="mmvvw__corner r" data-cr aria-hidden="true"></span><span class="mmvvw__corner l" data-cl aria-hidden="true"></span>
      </div>
      <div class="mmvvw__ctl"><button type="button" data-prev aria-label="Previous page">${vwIcon('prev', 18)}</button><span data-pn aria-live="polite"></span><button type="button" data-next aria-label="Next page">${vwIcon('next', 18)}</button></div></div>
      <dl class="mmvvw__facts" data-facts></dl>
      <div class="mmvvw__story" data-story></div>
    </div>
    ${vwFooter()}`;
  host.appendChild(root);
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
  const offWire = vwWire(root, opts.onNavigate, opts.onAction);
  const offRv = vwReveal(root);
  const timers = vwTimers();
  const reduced = vwReduced();
  const book = $('[data-book]'), L = $('[data-l]'), R = $('[data-r]'), leaf = $('[data-leaf]'), LF = $('[data-lf]'), LB = $('[data-lb]');
  let w = weddings[0]!, spread = 0;
  const pages = () => w.pics.length / 2;
  const page = (i: number) => {
    const p = w.pics[i];
    return p ? `${vwImg(opts.photos, p[0], 600, 720, p[1], true)}<span>${p[1]}</span><small>${i + 1}</small><i></i>` : '';
  };
  const paint = () => {
    L.innerHTML = page(spread * 2);
    R.innerHTML = page(spread * 2 + 1);
    $('[data-pn]').textContent = `Pages ${spread * 2 + 1}–${spread * 2 + 2} of ${w.pics.length}`;
    ($('[data-prev]') as HTMLButtonElement).disabled = spread === 0;
    ($('[data-next]') as HTMLButtonElement).disabled = spread >= pages() - 1;
  };
  const details = () => {
    const [line, list] = STORY[w.id] ?? ['', []];
    $('[data-facts]').innerHTML = [['Couple', w.couple], ['Where', w.place], ['When', w.date], ['Guests', String(w.guests)]].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
    $('[data-story]').innerHTML = `<p>${line}</p><ul>${list.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul>`;
  };
  paint();
  details();
  // ---- the turning leaf: angle 0 = flat on the right, -180 = flat on the left ----
  const ang = { x: 0, v: 0 };
  let dir = 0, target = 0, held = false;
  const shade = () => leaf.querySelectorAll<HTMLElement>('i').forEach((i) => (i.style.opacity = String(Math.sin((Math.abs(ang.x) / 180) * Math.PI) * 0.9)));
  const begin = (d: 1 | -1) => {
    if (dir) return false;
    if (d > 0 && spread >= pages() - 1) return false;
    if (d < 0 && spread === 0) return false;
    dir = d;
    if (d > 0) {
      leaf.style.left = '50%';
      leaf.style.transformOrigin = '0 50%';
      LF.innerHTML = page(spread * 2 + 1);
      LB.innerHTML = page(spread * 2 + 2);
      R.innerHTML = page(spread * 2 + 3);
      ang.x = 0;
    } else {
      leaf.style.left = '0';
      leaf.style.transformOrigin = '100% 50%';
      LF.innerHTML = page(spread * 2);
      LB.innerHTML = page(spread * 2 - 1);
      L.innerHTML = page(spread * 2 - 2);
      ang.x = 0;
    }
    ang.v = 0;
    leaf.style.visibility = 'visible';
    return true;
  };
  const land = () => {
    spread += dir;
    dir = 0;
    leaf.style.visibility = 'hidden';
    paint();
  };
  const cancel = () => {
    dir = 0;
    leaf.style.visibility = 'hidden';
    paint();
  };
  const turn = (d: 1 | -1) => {
    if (!begin(d)) return;
    target = d > 0 ? -180 : 180;
    if (reduced) return void land();
  };
  const drag = (side: 'r' | 'l') => {
    const el = $(side === 'r' ? '[data-cr]' : '[data-cl]');
    let w0 = 1;
    vwDragLite(el, {
      start: () => {
        if (!begin(side === 'r' ? 1 : -1)) return false;
        held = true;
        w0 = book.getBoundingClientRect().width / 2;
      },
      move: (dx) => {
        const f = Math.max(0, Math.min(1, (side === 'r' ? -dx : dx) / (w0 * 1.6)));
        ang.x = (side === 'r' ? -1 : 1) * f * 180;
      },
      end: (vx) => {
        held = false;
        const done = Math.abs(ang.x) > 90 || (side === 'r' ? vx < -600 : vx > 600);
        target = done ? (side === 'r' ? -180 : 180) : 0;
      },
    });
  };
  drag('r');
  drag('l');
  $('[data-next]').addEventListener('click', () => turn(1));
  $('[data-prev]').addEventListener('click', () => turn(-1));
  book.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') (e.preventDefault(), turn(1));
    if (e.key === 'ArrowLeft') (e.preventDefault(), turn(-1));
  });
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-w]')];
  const pick = (i: number) => {
    if (dir) return;
    w = weddings[i]!;
    spread = 0;
    chips.forEach((c, j) => (c.setAttribute('aria-pressed', String(i === j)), c.setAttribute('aria-selected', String(i === j))));
    if (!reduced) book.animate([{ opacity: 0.2, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' });
    paint();
    details();
  };
  chips.forEach((c, i) => c.addEventListener('click', () => pick(i)));
  const stop = vwLoop(root, (dt) => {
    if (!dir) return;
    if (!held) {
      vwSpring(ang, target, 70, 13, dt);
      if (Math.abs(ang.x - target) < 0.6 && Math.abs(ang.v) < 4) {
        ang.x = target;
        if (target === 0) cancel();
        else land();
        target = 0;
        return;
      }
    }
    leaf.style.transform = `rotateY(${ang.x}deg)`;
    shade();
  });
  if (opts.autoplay) {
    let n = 0;
    const tick = () =>
      timers.after(2600, () => {
        if (!dir) {
          if (spread < pages() - 1) turn(1);
          else pick((weddings.indexOf(w) + 1) % weddings.length);
        }
        n++;
        tick();
      });
    tick();
    void n;
  }
  return {
    next: () => turn(1),
    prev: () => turn(-1),
    destroy() {
      stop();
      offWire();
      offRv();
      timers.clear();
      root.remove();
    },
  };
}
/** Minimal pointer drag (px are screen px; the book reads its own rect). */
function vwDragLite(el: HTMLElement, h: { start: () => boolean | void; move: (dx: number) => void; end: (vx: number) => void }) {
  let on = false, sx = 0, lx = 0, lt = 0, vx = 0;
  el.addEventListener('pointerdown', (e) => {
    if (h.start() === false) return;
    on = true;
    sx = lx = e.clientX;
    lt = performance.now();
    vx = 0;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove', (e) => {
    if (!on) return;
    const now = performance.now();
    vx = vx * 0.6 + ((e.clientX - lx) / Math.max(1, now - lt)) * 1000 * 0.4;
    lx = e.clientX;
    lt = now;
    h.move(e.clientX - sx);
  });
  const up = () => {
    if (!on) return;
    on = false;
    h.end(vx);
  };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
}


/** Recolor: Vow components read --vow-accent / --vow-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--vow-accent': accent, '--vow-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#2a1424';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#2a1424' : '#ffffff';
}
