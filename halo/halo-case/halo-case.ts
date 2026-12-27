/*!
 * Case study, Motionmart, Halo portfolio kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * One project told properly. The title rises line by line over a parallax cover; the process line fills
 * as you read down the steps; drag the divider to compare the first sketch with what shipped; results
 * roll in; then a quote and a next-project link that stretches toward the cursor. No dependencies.
 */

export interface HaloCaseOptions {
  photos?: HaloPhotos;
  light?: boolean;
  /** Project id from HALO_WORK. Default "tide". */
  project?: string;
  autoplay?: boolean;
  onNavigate?: (page: string) => void;
}

export interface HaloCase {
  destroy(): void;
}

const CSS = `
.mmac__top{padding:clamp(130px,12cqi,190px) 0 clamp(30px,4cqi,50px)}
.mmac__top h1{font-size:clamp(54px,9cqi,150px);line-height:.92;letter-spacing:-.055em}
.mmac__meta{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:clamp(28px,4cqi,56px);padding-top:20px;border-top:1px solid var(--mmak-line);font-size:14px}
.mmac__meta small{display:block;margin-bottom:4px;font-size:12px;color:var(--mmak-soft)}
.mmac__cover{position:relative;height:clamp(360px,48cqi,760px);border-radius:clamp(18px,2cqi,28px);overflow:hidden}
.mmac__cover .mmak__pic{position:absolute;inset:0}
.mmac__two{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:clamp(24px,5cqi,90px)}
.mmac__two p{margin:0 0 18px;font-size:clamp(17px,1.5cqi,21px);line-height:1.55}
.mmac__steps{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;padding-top:34px}
.mmac__line{position:absolute;left:0;right:0;top:0;height:2px;background:var(--mmak-line)}
.mmac__line i{position:absolute;inset:0;background:var(--mmak-a);transform-origin:left;transform:scaleX(0)}
.mmac__step{position:relative;opacity:.4;transition:opacity .5s}
.mmac__step.on{opacity:1}
.mmac__step::before{content:"";position:absolute;left:0;top:-40px;width:14px;height:14px;border-radius:50%;background:var(--mmak-bg);box-shadow:inset 0 0 0 2px var(--mmak-line);transition:background-color .4s,box-shadow .4s}
.mmac__step.on::before{background:var(--mmak-a);box-shadow:0 0 0 5px color-mix(in srgb,var(--mmak-a) 22%,transparent)}
.mmac__step small{font-size:12.5px;color:var(--mmak-a)}
.mmac__step h3{margin:8px 0 8px;font-size:22px}
.mmac__step p{margin:0;font-size:14px;color:var(--mmak-soft)}
.mmac__cmp{position:relative;height:clamp(320px,40cqi,620px);border-radius:24px;overflow:hidden;touch-action:pan-y;cursor:ew-resize;user-select:none}
.mmac__cmp .mmak__pic{position:absolute;inset:0}
.mmac__cmp .mmac__after{clip-path:inset(0 0 0 var(--x,50%))}
.mmac__cmp .mmac__lab{position:absolute;z-index:2;top:16px;height:30px;padding:0 12px;border-radius:15px;background:rgb(13 11 10/.7);color:#fff;font-size:12.5px;line-height:30px}
.mmac__h{position:absolute;z-index:3;top:0;bottom:0;left:var(--x,50%);width:2px;margin-left:-1px;background:#fff}
.mmac__h span{position:absolute;top:50%;left:50%;display:grid;place-items:center;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:#fff;color:#1a1512;box-shadow:0 10px 30px rgb(0 0 0/.35);transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.mmac__cmp:active .mmac__h span{transform:scale(.9)}
.mmac__res{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--mmak-line);border-radius:24px;overflow:hidden}
.mmac__res div{padding:clamp(22px,3cqi,40px);background:var(--mmak-bg);font-size:14px;color:var(--mmak-soft)}
.mmac__res .mmak__num{display:block;margin-bottom:10px;font-size:clamp(48px,6.4cqi,96px);line-height:1;color:var(--mmak-text)}
.mmac__gal{display:grid;grid-template-columns:1.3fr 1fr;gap:16px}
.mmac__gal .mmak__pic{height:clamp(260px,30cqi,460px);border-radius:22px}
.mmac__quote{font-size:clamp(26px,3.4cqi,50px);line-height:1.2;letter-spacing:-.025em;text-wrap:balance;margin:0}
.mmac__next{display:block;width:100%;padding:clamp(40px,6cqi,90px) 0;border-top:1px solid var(--mmak-line);text-align:left;cursor:none}
.mmac__next small{display:block;font-size:13px;color:var(--mmak-soft)}
.mmac__next b{display:block;margin-top:8px;font-size:clamp(54px,10cqi,170px);font-weight:400;line-height:.9;letter-spacing:-.06em;transition:color .3s;transform-origin:left center}
.mmac__next:hover b{color:var(--mmak-a)}
@container (max-width:860px){.mmac__meta{grid-template-columns:repeat(2,minmax(0,1fr))}.mmac__two,.mmac__gal{grid-template-columns:minmax(0,1fr)}.mmac__steps{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:50px}.mmac__res{grid-template-columns:minmax(0,1fr)}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmac-css')) return;
  const s = document.createElement('style');
  s.id = 'mmac-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

// ---- Halo kit (portfolio site: tokens, nav, footer, photos, work, reveals, LED dot name, live portrait cut-out, cursor) ----
const HALO_CSS = `
.mmak{--mmak-a:var(--halo-accent,#ff7a1a);--mmak-ink:var(--halo-ink,#1a0b02);--mmak-bg:#0d0b0a;--mmak-bg2:#15110f;--mmak-card:#1a1614;--mmak-text:#f2f0ee;--mmak-soft:#a0968c;--mmak-line:rgb(255 240 225/.1);--mmak-num:"SF Pro Display",-apple-system,"Segoe UI Variable Display","Segoe UI",Roboto,"Helvetica Neue",system-ui,sans-serif;--gx:clamp(18px,3.4cqi,56px);--wmax:1360px;
position:relative;width:100%;container-type:inline-size;background:var(--mmak-bg);color:var(--mmak-text);font:15.5px/1.6 var(--mm-font-body,system-ui,sans-serif);-webkit-font-smoothing:antialiased;overflow-x:clip}
.mmak.mmak--light{--mmak-bg:#f2f2f1;--mmak-bg2:#e8e8e6;--mmak-card:#ffffff;--mmak-text:#1a1512;--mmak-soft:#6f665d;--mmak-line:rgb(26 21 18/.1)}
.mmak,.mmak *{box-sizing:border-box}
:where(.mmak) button,:where(.mmak) input,:where(.mmak) textarea{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0}
:where(.mmak) button{cursor:pointer}
.mmak img{display:block;-webkit-user-drag:none}
.mmak button:focus-visible,.mmak a:focus-visible,.mmak input:focus-visible,.mmak textarea:focus-visible,.mmak [tabindex]:focus-visible{outline:2px solid var(--mmak-a);outline-offset:3px;border-radius:8px}
.mmak h1,.mmak h2,.mmak h3{margin:0;font-weight:400;letter-spacing:-.035em;line-height:1.02;text-wrap:balance}
.mmak p{text-wrap:pretty}
.mmak__w{max-width:var(--wmax);margin:0 auto;padding:0 var(--gx)}
.mmak__sec{padding:clamp(44px,4.6vw,66px) 0}
.mmak__eye{display:inline-flex;align-items:center;gap:10px;margin-bottom:16px;font-size:12.5px;font-weight:500;letter-spacing:.02em;color:var(--mmak-soft)}
.mmak .mmak__sub{margin:0 0 20px;font-size:clamp(20px,2cqi,28px);font-weight:400;letter-spacing:-.01em;line-height:1.2;color:var(--mmak-text)}
.mmak__eye::before{content:"";width:18px;height:1px;background:var(--mmak-a)}
.mmak__h2{font-size:clamp(36px,5.2cqi,76px)}
.mmak__h2 em{font-style:normal;font-weight:400;color:var(--mmak-a)}
.mmak__lead{margin:18px 0 0;max-width:50ch;font-size:clamp(16px,1.35cqi,19px);color:var(--mmak-soft)}
.mmak__nav{position:absolute;z-index:20;left:0;right:0;top:0}
.mmak__nav--solid{position:sticky;background:color-mix(in srgb,var(--mmak-bg) 92%,transparent);box-shadow:0 1px 0 var(--mmak-line)}
.mmak__navin{display:flex;align-items:center;gap:20px;height:84px}
.mmak__logo{font-size:17px;font-weight:600;letter-spacing:-.01em;text-transform:uppercase;white-space:nowrap}
.mmak__logo em{font-style:italic;font-weight:600}
.mmak__links{display:flex;gap:4px;margin-left:auto}
.mmak__links button{height:40px;padding:0 14px;border-radius:20px;font-size:14px;color:var(--mmak-soft);transition:color .2s}
.mmak__links button:hover,.mmak__links button[aria-current="page"]{color:var(--mmak-text)}
.mmak__pill{display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 24px;border-radius:24px;box-shadow:inset 0 0 0 1px rgb(255 240 225/.28);font-size:14.5px;font-weight:500;white-space:nowrap;transition:background-color .25s,color .25s,box-shadow .25s}
.mmak--light .mmak__pill{box-shadow:inset 0 0 0 1px rgb(26 21 18/.25)}
.mmak__pill:hover{background:var(--mmak-text);color:var(--mmak-bg);box-shadow:none}
.mmak__btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:56px;padding:0 28px;border-radius:16px;background:var(--mmak-text);color:var(--mmak-bg);font-size:15.5px;font-weight:500;white-space:nowrap;transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
.mmak__btn:active{transform:scale(.97)}
.mmak__btn svg{width:18px;height:18px;transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
.mmak__btn:hover svg{transform:translateX(3px)}
.mmak__btn--a{background:var(--mmak-a);color:var(--mmak-ink)}
.mmak__btn--ghost{background:none;color:var(--mmak-text);box-shadow:inset 0 0 0 1px var(--mmak-line)}
.mmak__chip{display:inline-flex;align-items:center;height:36px;padding:0 15px;border-radius:18px;font-size:13.5px;box-shadow:inset 0 0 0 1px var(--mmak-line);white-space:nowrap;transition:background-color .2s,color .2s}
.mmak__chip[aria-pressed="true"]{background:var(--mmak-text);color:var(--mmak-bg);box-shadow:none}
.mmak__pic{position:relative;display:block;overflow:hidden;background:var(--mmak-bg2)}
.mmak__pic > img{width:100%;height:100%;object-fit:cover}
.mmak__num{font-family:var(--mmak-num);font-weight:300;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.mmak__cur{position:absolute;z-index:40;left:0;top:0;display:grid;place-items:center;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;background:var(--mmak-a);color:var(--mmak-ink);font-size:13.5px;font-weight:600;pointer-events:none;transform:scale(0);transition:transform .35s cubic-bezier(.2,1.4,.4,1);will-change:transform}
.mmak__cur.on{transform:scale(1)}
.mmak__foot{position:relative;overflow:hidden;padding:clamp(48px,5cqi,76px) 0 30px;background:var(--mmak-bg2)}
.mmak__fbig{display:block;font-size:clamp(44px,8.6cqi,140px);line-height:.95;letter-spacing:-.05em;text-align:left}
.mmak__fbig span{display:inline-block;transition:transform .45s cubic-bezier(.3,1.6,.5,1),color .3s}
.mmak__fbig:hover span{color:var(--mmak-a)}
.mmak__fgrid{display:grid;grid-template-columns:1.2fr repeat(3,1fr);gap:24px;margin-top:clamp(48px,6cqi,90px);padding-top:28px;border-top:1px solid var(--mmak-line);font-size:14px}
.mmak__fgrid h4{margin:0 0 10px;font-size:12.5px;font-weight:500;color:var(--mmak-soft)}
.mmak__fgrid button,.mmak__fgrid a{display:block;padding:3px 0;color:var(--mmak-text);text-decoration:none;text-align:left}
.mmak__fgrid button:hover,.mmak__fgrid a:hover{color:var(--mmak-a)}
.mmak__legal{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:40px;font-size:12.5px;color:var(--mmak-soft)}
.mmak__clock{font-variant-numeric:tabular-nums}
.mmak__avail{display:inline-flex;align-items:center;gap:10px;font-size:13.5px;color:var(--mmak-soft)}
.mmak__avail i{width:8px;height:8px;border-radius:50%;background:#58d68d}
.mmak__mask{display:block;overflow:hidden;padding-bottom:.06em}
.mmak__mask > span{display:block;transform:translateY(105%);transition:transform 1.1s cubic-bezier(.16,1,.3,1);transition-delay:var(--d,0s)}
.mmak__mask.in > span{transform:none}
.mmak__roll{display:inline-flex;white-space:nowrap;font-variant-numeric:tabular-nums}
.mmak__rd{display:inline-block;height:1.05em;line-height:1.05em;overflow:hidden;vertical-align:top}
.mmak__rd > span{display:flex;flex-direction:column;transition:transform 1.1s cubic-bezier(.2,1,.3,1)}
.mmak__rd > span > span{display:block;height:1.05em;line-height:1.05em}
.mmak__toast{position:absolute;z-index:60;left:50%;bottom:24px;display:flex;align-items:center;gap:8px;padding:12px 18px;border-radius:14px;background:var(--mmak-text);color:var(--mmak-bg);font-size:13.5px;font-weight:500;white-space:nowrap;transform:translate(-50%,160%);opacity:0;transition:transform .5s cubic-bezier(.2,1.3,.4,1),opacity .3s}
.mmak__toast.on{transform:translate(-50%,0);opacity:1}
.mmak__layer{position:sticky;top:0;z-index:50;height:0;pointer-events:none}
.mmak__layer > div{position:absolute;left:0;right:0;top:0;overflow:hidden}
:where(.mmak__layer > div > *){pointer-events:auto}
.mmak-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@container (max-width:820px){.mmak__links{display:none}.mmak__navin{justify-content:space-between}.mmak__fgrid{grid-template-columns:1fr 1fr}.mmak__fgrid > :first-child{grid-column:1/-1}}
@media (prefers-reduced-motion:reduce){.mmak *{transition-duration:.01s!important;animation:none!important}.mmak__mask > span{transform:none}}
`;
export function haloInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmak-css')) return;
  const s = document.createElement('style');
  s.id = 'mmak-css';
  s.textContent = HALO_CSS;
  document.head.appendChild(s);
}
export const haloReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export function haloSpring(s: { x: number; v: number }, to: number, k: number, c: number, dt: number) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
export function haloLoop(el: Element, frame: (dt: number, t: number) => void) {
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
export function haloTimers() {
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
export function haloVar(el: Element, name = '--mmak-a', fb: [number, number, number] = [255, 122, 26]) {
  let at = -1e9, c = fb;
  return (): [number, number, number] => {
    const n = performance.now();
    if (n - at > 1000) {
      at = n;
      const s = getComputedStyle(el).getPropertyValue(name).trim();
      const m = /^#([0-9a-f]{6})$/i.exec(s);
      if (m) {
        const v = parseInt(m[1]!, 16);
        c = [(v >> 16) & 255, (v >> 8) & 255, v & 255];
      } else {
        const r = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(s);
        if (r) c = [+r[1]!, +r[2]!, +r[3]!];
      }
    }
    return c;
  };
}
export const HALO_IC: Record<string, string> = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ne: '<path d="M7 17 17 7M9 7h8v8"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
  check: '<path d="M5 12.5 10 17l9-10"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  drag: '<path d="M9 6l-5 6 5 6M15 6l5 6-5 6"/>',
  pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
};
export const haloIcon = (k: string, size = 18) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HALO_IC[k] ?? ''}</svg>`;
export const HALO_PAGES: [string, string][] = [['home', 'Home'], ['work', 'Work'], ['case', 'Case study'], ['about', 'About'], ['contact', 'Contact']];
/** First and last name of the portfolio owner, used in the nav, the dot wordmark and the footer. */
export const HALO_NAME: [string, string] = ['Leo', 'Marín'];
export function haloNav(active: string, solid = false, name: [string, string] = HALO_NAME): string {
  return `<header class="mmak__nav${solid ? ' mmak__nav--solid' : ''}"><div class="mmak__w mmak__navin"><button type="button" class="mmak__logo" data-nav="home" aria-label="${name.join(' ')}, home">${name[0]} <em>${name[1]}</em></button>
    <nav class="mmak__links" aria-label="Main">${HALO_PAGES.slice(1).filter(([k]) => k !== 'case').map(([k, n]) => `<button type="button" data-nav="${k}"${k === active ? ' aria-current="page"' : ''}>${n}</button>`).join('')}</nav>
    <button type="button" class="mmak__pill" data-nav="contact">Get in touch</button></div></header>`;
}
export function haloNavWire(root: HTMLElement, onNavigate?: (k: string) => void) {
  root.querySelectorAll<HTMLElement>('[data-nav]').forEach((b) => b.addEventListener('click', () => onNavigate?.(b.dataset.nav!)));
}
/** Local time line for the footer and contact page. */
export function haloTime(tz = 'Europe/Lisbon') {
  try {
    return new Date().toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' });
  } catch {
    return '19:42';
  }
}
export function haloFooter(email = 'hello@leomarin.example'): string {
  return `<footer class="mmak__foot"><div class="mmak__w">
    <h2 class="mmak__sub">Have something in mind?</h2>
    <button type="button" class="mmak__fbig" data-copy="${email}" aria-label="Copy ${email}">${"Let’s talk".split('').map((c) => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('')}<span style="color:var(--mmak-a)">.</span></button>
    <p class="mmak__lead">${email}. I reply within a day.</p>
    <div class="mmak__fgrid"><div><span class="mmak__avail"><i></i>Taking two projects from January</span><p style="margin:10px 0 0;font-size:13px;color:var(--mmak-soft)">Lisbon, <span class="mmak__clock" data-clock>${haloTime()}</span> local time</p></div>
      <div><h4>Pages</h4><button type="button" data-nav="work">Work</button><button type="button" data-nav="about">About</button><button type="button" data-nav="contact">Contact</button></div>
      <div><h4>Elsewhere</h4><a href="#" onclick="return false">Dribbble</a><a href="#" onclick="return false">LinkedIn</a><a href="#" onclick="return false">GitHub</a><a href="#" onclick="return false">Read.cv</a></div>
      <div><h4>Notes</h4><a href="#" onclick="return false">Writing</a><a href="#" onclick="return false">Talks</a><a href="#" onclick="return false">Newsletter</a></div></div>
    <div class="mmak__legal"><span>© 2026 ${HALO_NAME.join(' ')}, Demo content</span><span>Designed and built by hand</span></div>
  </div></footer>`;
}
export const HALO_PHOTOS = {
  me: '1633332755192-727a05c4013d', meDesk: '1531427186611-ecfd6d936c79', sketch: '1586717791821-3f44a563fa4c', wire: '1581291518857-4e27b48ff24e', appPhone: '1551650975-87deedd944c3', webMon: '1559028012-481c04fa702d',
  appLap: '1545235617-9465d2a55698', dash: '1460925895917-afdab827c52f', dash2: '1551288049-bebda4e38f71', code: '1517694712202-14dd9538aa97', phoneUse: '1563986768609-322da13575f3', blueprint: '1600132806370-bf17e65e942f',
  waves: '1634017839464-5c339ebe3cb4', silk: '1618005182384-a83a8bd57fbe', marble: '1557672172-298e090bd0f1', glow: '1620641788421-7a1c342ea42e', pen: '1558655146-9f40138edfeb',
  c1: '1539571696357-5a69c17a67c6', c2: '1534751516642-a1af1ef26a56', c3: '1566492031773-4f4e44671857',
} as const;
export type HaloPhotoKey = keyof typeof HALO_PHOTOS;
export type HaloPhotos = Partial<Record<HaloPhotoKey, string>>;
export function haloSrc(photos: HaloPhotos | undefined, key: HaloPhotoKey, w = 1200, h = 0): string {
  return photos?.[key] ?? `https://images.unsplash.com/photo-${HALO_PHOTOS[key]}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}${/^c\d$/.test(key) ? '&crop=faces' : ''}&q=74`;
}
export function haloImg(photos: HaloPhotos | undefined, key: HaloPhotoKey, alt: string, w = 1200, h = 0, px = 0): string {
  return `<span class="mmak__pic"><img src="${haloSrc(photos, key, w, h)}" alt="${alt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" draggable="false"${px ? ` data-px="${px}"` : ''}></span>`;
}
export interface HaloProject {
  id: string;
  title: string;
  client: string;
  year: string;
  tags: string[];
  photo: HaloPhotoKey;
  tone: string;
  line: string;
}
export const HALO_WORK: HaloProject[] = [
  { id: 'tide', title: 'Tidewater Bank', client: 'Tidewater', year: '2026', tags: ['Product', 'App'], photo: 'appPhone', tone: '#1d4ed8', line: 'A banking app that explains every fee before you pay it. 4.8 stars, 1.2m users.' },
  { id: 'grid', title: 'Gridline Energy', client: 'Gridline', year: '2025', tags: ['Product', 'Web'], photo: 'dash', tone: '#0f766e', line: 'A live dashboard for home batteries that cut support calls by 38%.' },
  { id: 'ora', title: 'Ora Studio', client: 'Ora', year: '2025', tags: ['Brand', 'Web'], photo: 'silk', tone: '#7c3aed', line: 'Identity and site for a Lisbon sound studio. Awwwards site of the day.' },
  { id: 'fern', title: 'Fernway Health', client: 'Fernway', year: '2024', tags: ['App', 'Product'], photo: 'phoneUse', tone: '#15803d', line: 'Booking and reminders for 140 clinics, rebuilt from 19 screens to 6.' },
  { id: 'loom', title: 'Loomwork CMS', client: 'Loomwork', year: '2024', tags: ['Product', 'Web'], photo: 'webMon', tone: '#b45309', line: 'An editor that writers asked to keep after the trial. Shipped in React.' },
  { id: 'kite', title: 'Kite Payments', client: 'Kite', year: '2023', tags: ['Brand', 'App'], photo: 'glow', tone: '#be185d', line: 'A brand and checkout for a payments start-up, from logo to SDK.' },
];
export function haloRoll(el: HTMLElement, text: string) {
  if (el.dataset.t === text) return;
  const prev = el.dataset.t;
  el.dataset.t = text;
  el.setAttribute('aria-label', text);
  const cols = Array.from(el.children) as HTMLElement[];
  if (prev === undefined || prev.length !== text.length || cols.length !== text.length) {
    el.classList.add('mmak__roll');
    el.innerHTML = [...text].map((ch) => (/\d/.test(ch) ? `<span class="mmak__rd" aria-hidden="true"><span style="transform:translateY(-${+ch * 10}%)">${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>` : `<span aria-hidden="true">${ch}</span>`)).join('');
    return;
  }
  [...text].forEach((ch, i) => {
    const c = cols[i]!;
    if (/\d/.test(ch) && c.classList.contains('mmak__rd')) (c.firstElementChild as HTMLElement).style.transform = `translateY(-${+ch * 10}%)`;
    else if (c.textContent !== ch) c.textContent = ch;
  });
}
/** Reveals (fade up, masked lines), number rolls and photo parallax. Returns a cleanup. */
export function haloMotion(root: HTMLElement) {
  const io = new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      const el = e.target as HTMLElement;
      if (el.dataset.n) {
        const fin = el.dataset.n;
        haloRoll(el, fin.replace(/\d/g, '0'));
        setTimeout(() => haloRoll(el, fin), 90);
      }
    }),
  { threshold: 0.15 });
  root.querySelectorAll('.mmak__mask,[data-n]').forEach((el) => (haloReduced() ? el.classList.add('in') : io.observe(el)));
  const px = Array.from(root.querySelectorAll<HTMLElement>('[data-px]'));
  let raf = 0;
  const tick = () => {
    raf = requestAnimationFrame(tick);
    if (haloReduced()) return;
    const vh = window.innerHeight;
    for (const el of px) {
      const r = (el.parentElement as HTMLElement).getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      el.style.transform = `translateY(${(((r.top + r.height / 2 - vh / 2) / vh) * +el.dataset.px!).toFixed(1)}px) scale(1.14)`;
    }
  };
  if (px.length) raf = requestAnimationFrame(tick);
  return () => {
    io.disconnect();
    cancelAnimationFrame(raf);
  };
}
export function haloLayer(root: HTMLElement): HTMLElement {
  const have = root.querySelector(':scope > .mmak__layer > div') as HTMLElement | null;
  if (have) return have;
  const layer = document.createElement('div');
  layer.className = 'mmak__layer';
  const inner = document.createElement('div');
  layer.appendChild(inner);
  root.prepend(layer);
  const size = () => {
    let sc: HTMLElement | null = null;
    for (let p = root.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowY;
      if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) {
        sc = p;
        break;
      }
    }
    inner.style.height = `${sc ? sc.clientHeight : window.innerHeight}px`;
  };
  requestAnimationFrame(size);
  window.addEventListener('resize', size);
  new ResizeObserver(size).observe(root);
  return inner;
}
export function haloToast(root: HTMLElement) {
  const el = document.createElement('div');
  el.className = 'mmak__toast';
  el.setAttribute('role', 'status');
  haloLayer(root).appendChild(el);
  let id = 0;
  return (text: string, icon = 'check') => {
    el.innerHTML = `${haloIcon(icon, 16)}<span>${text}</span>`;
    el.classList.add('on');
    clearTimeout(id);
    id = window.setTimeout(() => el.classList.remove('on'), 2200);
  };
}
export function haloRoot(cls: string, label: string, light = false): HTMLElement {
  haloInjectCss();
  const r = document.createElement('div');
  r.className = `mmak${light ? ' mmak--light' : ''} ${cls}`;
  r.setAttribute('aria-label', label);
  return r;
}
/** Footer wiring: copy-the-email big link with a letter jiggle, and a live local clock. */
export function haloFootWire(root: HTMLElement, toast: (t: string, i?: string) => void) {
  const big = root.querySelector<HTMLElement>('.mmak__fbig');
  big?.addEventListener('click', () => {
    navigator.clipboard?.writeText(big.dataset.copy!).catch(() => {});
    toast('Email copied', 'copy');
  });
  big?.querySelectorAll('span').forEach((s, i) => {
    s.addEventListener('mouseenter', () => {
      if (haloReduced()) return;
      s.style.transform = `translateY(${-10 - (i % 3) * 4}px) rotate(${i % 2 ? 6 : -6}deg)`;
      setTimeout(() => (s.style.transform = ''), 260);
    });
  });
  const clk = root.querySelector<HTMLElement>('[data-clock]');
  const id = window.setInterval(() => clk && (clk.textContent = haloTime()), 20000);
  return () => clearInterval(id);
}
/** A cursor bubble ("View") that springs after the pointer over elements matching sel. */
export function haloCursor(root: HTMLElement, sel: string, label = 'View') {
  const c = document.createElement('div');
  c.className = 'mmak__cur';
  c.setAttribute('aria-hidden', 'true');
  c.textContent = label;
  root.appendChild(c);
  const p = { x: 0, y: 0 }, s = { x: 0, y: 0 };
  let raf = 0, on = false;
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = root.getBoundingClientRect(), k = r.width / (root.offsetWidth || 1) || 1;
    p.x = (e.clientX - r.left) / k;
    p.y = (e.clientY - r.top) / k;
    const hit = (e.target as Element).closest(sel) as HTMLElement | null;
    if (hit && !on) {
      s.x = p.x;
      s.y = p.y;
    }
    on = !!hit;
    if (hit?.dataset.cur) c.textContent = hit.dataset.cur;
    c.classList.toggle('on', on);
  };
  const tick = () => {
    s.x += (p.x - s.x) * 0.22;
    s.y += (p.y - s.y) * 0.22;
    c.style.left = `${s.x.toFixed(1)}px`;
    c.style.top = `${s.y.toFixed(1)}px`;
    raf = requestAnimationFrame(tick);
  };
  root.addEventListener('pointermove', move);
  root.addEventListener('pointerleave', () => ((on = false), c.classList.remove('on')));
  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    root.removeEventListener('pointermove', move);
    c.remove();
  };
}
/**
 * Cuts a studio portrait out of its plain backdrop, live in a canvas: the backdrop colour is read from the
 * top corners, every backdrop-coloured pixel connected to the image edge is flood-filled away (so a grey
 * shirt or white teeth inside the figure stay), edges are feathered and the bottom fades out.
 * Resolves null if the image cannot be read (no CORS); callers then fall back to the plain photo.
 */
export function haloCutout(src: string, width = 720): Promise<HTMLCanvasElement | null> {
  const g = globalThis as unknown as { __mmakCut?: Map<string, Promise<HTMLCanvasElement | null>> };
  g.__mmakCut ??= new Map();
  const key = `${src}@${width}`;
  if (g.__mmakCut.has(key)) return g.__mmakCut.get(key)!;
  const job = new Promise<HTMLCanvasElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onerror = () => resolve(null);
    img.onload = () => {
      try {
        const W = width, H = Math.round((img.naturalHeight / img.naturalWidth) * width);
        const cv = document.createElement('canvas');
        cv.width = W;
        cv.height = H;
        const c = cv.getContext('2d', { willReadFrequently: true })!;
        c.drawImage(img, 0, 0, W, H);
        const d = c.getImageData(0, 0, W, H), px = d.data;
        const avg = (x0: number, y0: number, w = 16, h = 16) => {
          let r = 0, gg = 0, b = 0, n = 0;
          for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
            const i = (y * W + x) * 4;
            r += px[i]!;
            gg += px[i + 1]!;
            b += px[i + 2]!;
            n++;
          }
          return [r / n, gg / n, b / n];
        };
        const near = (a: number[], b: number[], t: number) => Math.max(Math.abs(a[0]! - b[0]!), Math.abs(a[1]! - b[1]!), Math.abs(a[2]! - b[2]!)) < t;
        // backdrop model per row from the left and right edges, so gradients and vignettes key cleanly;
        // rows where the subject reaches the edge keep the last clean backdrop instead
        const top = avg(4, 2, W - 8, 6);
        let lastL = avg(2, 2, 8, 8), lastR = avg(W - 10, 2, 8, 8);
        const rowL: number[][] = [], rowR: number[][] = [];
        for (let y = 0; y < H; y++) {
          const y0 = Math.max(0, Math.min(H - 4, y - 2));
          const l = avg(2, y0, 8, 4), r = avg(W - 10, y0, 8, 4);
          if (near(l, lastL, 26) || (y < 12 && near(l, top, 60))) lastL = l.map((v, k) => lastL[k]! * 0.7 + v * 0.3);
          if (near(r, lastR, 26) || (y < 12 && near(r, top, 60))) lastR = r.map((v, k) => lastR[k]! * 0.7 + v * 0.3);
          rowL.push(lastL);
          rowR.push(lastR);
        }
        const dist = new Float32Array(W * H);
        for (let y = 0; y < H; y++) {
          const Lc = rowL[y]!, Rc = rowR[y]!;
          for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4, u = x / W;
            const b0 = Lc[0]! + (Rc[0]! - Lc[0]!) * u, b1 = Lc[1]! + (Rc[1]! - Lc[1]!) * u, b2 = Lc[2]! + (Rc[2]! - Lc[2]!) * u;
            dist[y * W + x] = Math.max(Math.abs(px[i]! - b0), Math.abs(px[i + 1]! - b1), Math.abs(px[i + 2]! - b2));
          }
        }
        // flood the backdrop from the top, left and right edges
        const T = 30;
        const bgm = new Uint8Array(W * H);
        const q = new Int32Array(W * H);
        let qh = 0, qt = 0;
        const push = (i: number) => {
          if (bgm[i] || dist[i]! > T) return;
          bgm[i] = 1;
          q[qt++] = i;
        };
        for (let x = 0; x < W; x++) push(x);
        for (let y = 0; y < H; y++) {
          push(y * W);
          push(y * W + W - 1);
        }
        while (qh < qt) {
          const i = q[qh++]!, x = i % W, y = (i / W) | 0;
          if (x > 0) push(i - 1);
          if (x < W - 1) push(i + 1);
          if (y > 0) push(i - W);
          if (y < H - 1) push(i + W);
        }
        // alpha: backdrop 0, figure 1, soft near the edge
        const a = new Float32Array(W * H);
        for (let i = 0; i < W * H; i++) a[i] = bgm[i] ? Math.max(0, Math.min(1, (dist[i]! - 12) / 30)) * 0.6 : 1;
        const b2 = new Float32Array(W * H);
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            let s = 0, n = 0;
            for (let dy = -1; dy <= 1; dy++)
              for (let dx = -1; dx <= 1; dx++) {
                const xx = x + dx, yy = y + dy;
                if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
                s += a[yy * W + xx]!;
                n++;
              }
            b2[y * W + x] = s / n;
          }
        for (let y = 0; y < H; y++) {
          const fade = Math.min(1, Math.max(0, (H - y) / (H * 0.22)));
          for (let x = 0; x < W; x++) px[(y * W + x) * 4 + 3] = Math.round(255 * b2[y * W + x]! * fade);
        }
        c.putImageData(d, 0, 0);
        resolve(cv);
      } catch {
        resolve(null);
      }
    };
    img.src = src;
  });
  g.__mmakCut.set(key, job);
  return job;
}
/**
 * The LED wordmark: a name sampled into a grid of dots. Dots near the pointer swell and brighten on
 * springs, a scan line sweeps now and then, and the whole field breathes. Draw it every frame.
 */
export function haloDots(text: string) {
  let grid: { x: number; y: number; c: number; s: number; v: number }[] = [];
  let gw = 0, gh = 0, step = 9;
  const build = (W: number, H: number, cy: number) => {
    gw = W;
    gh = H;
    step = Math.max(6, Math.round(W / 150));
    const off = document.createElement('canvas');
    off.width = Math.ceil(W / step);
    off.height = Math.ceil(H / step);
    const c = off.getContext('2d', { willReadFrequently: true })!;
    let fs = off.height;
    c.font = `600 ${fs}px "Arial Narrow","Helvetica Neue",Arial,sans-serif`;
    const tw = c.measureText(text).width;
    fs = Math.min(fs * 0.9, (fs * off.width * 0.94) / tw);
    c.font = `600 ${fs}px "Arial Narrow","Helvetica Neue",Arial,sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#fff';
    c.fillText(text, off.width / 2, cy / step);
    const d = c.getImageData(0, 0, off.width, off.height).data;
    grid = [];
    for (let y = 0; y < off.height; y++)
      for (let x = 0; x < off.width; x++) {
        const v = d[(y * off.width + x) * 4 + 3]! / 255;
        if (v > 0.08) grid.push({ x: (x + 0.5) * step, y: (y + 0.5) * step, c: v, s: 1, v: 0 });
      }
  };
  return {
    draw(ctx: CanvasRenderingContext2D, W: number, H: number, cy: number, t: number, dt: number, mx: number, my: number, col: [number, number, number], glow: [number, number, number]) {
      if (W !== gw || H !== gh || !grid.length) build(W, H, cy);
      const scan = ((t * 0.12) % 1.6) * W;
      const r0 = step * 0.36;
      for (const p of grid) {
        const dx = p.x - mx, dy = p.y - my, dd = Math.sqrt(dx * dx + dy * dy);
        const near = mx < -9000 ? 0 : Math.max(0, 1 - dd / 150);
        const sc = Math.max(0, 1 - Math.abs(p.x - scan) / 60);
        const to = 1 + near * 1.1 + sc * 0.35;
        p.v += (-160 * (p.s - to) - 13 * p.v) * dt;
        p.s += p.v * dt;
        const breathe = 0.82 + 0.18 * Math.sin(t * 1.3 + p.x * 0.012 + p.y * 0.02);
        const a = Math.min(1, p.c * breathe * (0.55 + near * 0.6 + sc * 0.4));
        const g = Math.max(0, 1 - Math.abs(p.x - W / 2) / (W * 0.5));
        ctx.fillStyle = `rgba(${Math.round(col[0] + (glow[0] - col[0]) * g * 0.35)},${Math.round(col[1] + (glow[1] - col[1]) * g * 0.35)},${Math.round(col[2] + (glow[2] - col[2]) * g * 0.35)},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r0 * Math.max(0.3, p.s), 0, Math.PI * 2);
        ctx.fill();
      }
    },
  };
}
// ---- end Halo kit ----
export function createHaloCase(host: HTMLElement, opts: HaloCaseOptions = {}): HaloCase {
  const ph = opts.photos;
  const p = HALO_WORK.find((w) => w.id === (opts.project ?? 'tide')) ?? HALO_WORK[0]!;
  const nxt = HALO_WORK[(HALO_WORK.indexOf(p) + 1) % HALO_WORK.length]!;
  const root = haloRoot('mmac', `${p.title} case study`, !!opts.light);
  injectCss();
  root.innerHTML = `
    ${haloNav('work')}
    <div class="mmak__w">
      <div class="mmac__top"><h1><span class="mmak__mask"><span>${p.title.split(' ')[0]}</span></span><span class="mmak__mask" style="--d:.12s"><span>${p.title.split(' ').slice(1).join(' ') || 'case study'}</span></span></h1>
        <div class="mmac__meta"><div><small>Client</small>${p.client}</div><div><small>Role</small>Lead designer, front end</div><div><small>Timeline</small>14 weeks, 2026</div><div><small>Team</small>2 engineers, 1 PM, me</div></div></div>
      <div class="mmac__cover">${haloImg(ph, p.photo, `${p.title} cover`, 2000, 0, 70)}</div>
    </div>
    <section class="mmak__sec"><div class="mmak__w mmac__two"><div><h2 class="mmak__h2" style="font-size:clamp(30px,3.6cqi,52px)">Fees people only saw after paying.</h2></div>
      <div><p>Tidewater's app was fast and well liked, until the statement arrived. Card fees, currency spreads and late charges showed up a week later, and complaints about "hidden fees" were a third of all support tickets.</p><p>The brief was to make every cost visible before the tap, without turning checkout into a legal document. We rebuilt payments, the statement and the fee settings, and shipped them in three releases.</p></div></div></section>
    <section class="mmak__sec" style="padding-top:0"><div class="mmak__w"><h2 class="mmak__sub">Process</h2>
      <div class="mmac__steps" data-steps><div class="mmac__line"><i></i></div>${[['Weeks 1–2', 'Listen', 'Read 600 support tickets and sat with six agents. Mapped every fee to the moment it appears.'], ['Weeks 3–5', 'Sketch', 'Forty paper flows, five prototypes, one rule: the price you see is the price you pay.'], ['Weeks 6–11', 'Build', 'A fee preview component in React Native, a new statement and a settings page, shipped weekly.'], ['Weeks 12–14', 'Measure', 'A/B tested with 80,000 people. Then rolled out to everyone in two days.']].map(([w, t, d]) => `<div class="mmac__step"><small>${w}</small><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
    <section class="mmak__sec" style="padding-top:0"><div class="mmak__w"><div style="display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:22px"><h2 class="mmak__h2" style="font-size:clamp(30px,3.6cqi,52px)">From sketch to shipped</h2><span class="mmak__lead" style="margin:0">Drag the line.</span></div>
      <div class="mmac__cmp" data-cmp role="slider" tabindex="0" aria-label="Compare the first sketch with the shipped screen" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">${haloImg(ph, 'wire', 'First paper sketch', 1800)}<div class="mmak__pic mmac__after" style="position:absolute;inset:0;background:none">${haloImg(ph, p.photo, 'Shipped screen', 1800).replace('<span class="mmak__pic">', '<span class="mmak__pic" style="position:absolute;inset:0">')}</div><span class="mmac__lab" style="left:16px">Sketch, week 3</span><span class="mmac__lab" style="right:16px">Shipped, week 11</span><div class="mmac__h"><span>${haloIcon('drag', 22)}</span></div></div></div></section>
    <section class="mmak__sec" style="padding-top:0"><div class="mmak__w"><h2 class="mmak__sub">Results</h2>
      <div class="mmac__res"><div><span class="mmak__num" data-n="-71%">-00%</span>fewer fee complaints in the first month</div><div><span class="mmak__num" data-n="4.8">0.0</span>App Store rating, up from 4.1</div><div><span class="mmak__num" data-n="+19%">+00%</span>more card payments abroad</div></div></div></section>
    <section class="mmak__sec" style="padding-top:0"><div class="mmak__w"><div class="mmac__gal">${haloImg(ph, 'appLap', 'Statement on desktop', 1300, 0, 30)}${haloImg(ph, 'sketch', 'Fee preview sketches', 900, 0, 30)}</div></div></section>
    <section class="mmak__sec" style="padding-top:0"><div class="mmak__w"><figure style="margin:0"><blockquote class="mmac__quote">“Leo made the fee screen the most trusted screen in our app. People screenshot it to show friends.”</blockquote><figcaption class="mmak__lead">Mei Tanaka, Head of product, Tidewater</figcaption></figure></div></section>
    <div class="mmak__w"><button type="button" class="mmac__next" data-next data-cur="Next"><small>Next project</small><b>${nxt.title}</b></button></div>
    ${haloFooter()}`;
  host.appendChild(root);
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
  const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll(s)) as T[];
  const timers = haloTimers();
  const toast = haloToast(root);
  haloNavWire(root, opts.onNavigate);
  const motionOff = haloMotion(root);
  const footOff = haloFootWire(root, toast);
  const curOff = haloCursor(root, '[data-next]');
  $('[data-next]').addEventListener('click', () => opts.onNavigate?.('work'));
  // ---- compare ----
  const cmp = $('[data-cmp]');
  const cx = { x: 50, v: 0 };
  let target = 50, drag = false;
  const at = (e: PointerEvent) => {
    const r = cmp.getBoundingClientRect();
    return Math.max(2, Math.min(98, ((e.clientX - r.left) / r.width) * 100));
  };
  cmp.addEventListener('pointerdown', (e) => {
    drag = true;
    cmp.setPointerCapture?.(e.pointerId);
    target = at(e);
  });
  cmp.addEventListener('pointermove', (e) => drag && (target = at(e)));
  const up = () => (drag = false);
  cmp.addEventListener('pointerup', up);
  cmp.addEventListener('pointercancel', up);
  cmp.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') target = Math.max(2, target - 5);
    if (e.key === 'ArrowRight') target = Math.min(98, target + 5);
  });
  // ---- next link stretches toward the cursor ----
  const nb = $('.mmac__next b');
  const st = { x: 0, v: 0 };
  let stTo = 0;
  $('[data-next]').addEventListener('pointermove', (e) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    stTo = (e.clientX - r.left) / r.width;
  });
  $('[data-next]').addEventListener('pointerleave', () => (stTo = 0));
  const steps = $$('.mmac__step'), lineI = $('.mmac__line i'), stepsBox = $('[data-steps]');
  let autoT = 0;
  const stop = haloLoop(root, (dt, t) => {
    if (opts.autoplay && !drag && !haloReduced()) {
      autoT += dt;
      target = 50 + Math.sin(autoT * 0.7) * 34;
    }
    haloSpring(cx, target, 160, 20, dt);
    cmp.style.setProperty('--x', `${cx.x.toFixed(2)}%`);
    cmp.setAttribute('aria-valuenow', String(Math.round(cx.x)));
    haloSpring(st, stTo, 90, 14, dt);
    nb.style.transform = `scaleX(${(1 + st.x * 0.06).toFixed(4)}) translateX(${(st.x * 20).toFixed(1)}px)`;
    // process line follows the reader
    const r = stepsBox.getBoundingClientRect(), vh = window.innerHeight;
    const f = Math.max(0, Math.min(1, (vh * 0.8 - r.top) / (r.height + vh * 0.3)));
    lineI.style.transform = `scaleX(${f.toFixed(3)})`;
    steps.forEach((s, i) => s.classList.toggle('on', f > i / steps.length + 0.02));
    void t;
  });
  return {
    destroy() {
      stop();
      timers.clear();
      motionOff();
      footOff();
      curOff();
      root.remove();
    },
  };
}


/** Recolor: Halo components read --halo-accent / --halo-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--halo-accent': accent, '--halo-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#1a0b02';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#1a0b02' : '#ffffff';
}
