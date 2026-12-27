/*!
 * Home, Motionmart, Halo portfolio kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A personal portfolio home. The owner's name glows as a giant LED dot matrix BEHIND their portrait:
 * the portrait is cut out of its studio backdrop live in a canvas, so the head overlaps the type. Dots
 * swell under the cursor, a scan line sweeps the sign, the portrait drifts the other way. Below: a
 * statement that lights word by word as you scroll, selected work with a following "View case"
 * bubble, services, a client marquee, rolling numbers, kind words and the footer. No dependencies.
 */

export interface HaloHomeOptions {
  photos?: HaloPhotos;
  light?: boolean;
  /** First and last name. Default ['Leo', 'Marín']. */
  name?: [string, string];
  role?: string;
  autoplay?: boolean;
  onNavigate?: (page: string) => void;
}

export interface HaloHome {
  destroy(): void;
}

const CSS = `
.mmah__hero{position:relative;min-height:clamp(700px,60cqi,940px);overflow:hidden;background:radial-gradient(60% 55% at 50% 44%,color-mix(in srgb,var(--mmak-a) 78%,#3a1500) 0%,color-mix(in srgb,var(--mmak-a) 34%,#120804) 42%,var(--mmak-bg) 78%)}
.mmak--light .mmah__hero{background:radial-gradient(60% 55% at 50% 44%,color-mix(in srgb,var(--mmak-a) 70%,#fff) 0%,color-mix(in srgb,var(--mmak-a) 22%,#f2f2f1) 46%,var(--mmak-bg) 80%)}
.mmah__dots{position:absolute;inset:0;width:100%;height:100%;display:block}
.mmah__me{position:absolute;left:50%;bottom:0;height:88%;max-width:none;transform:translateX(-50%);will-change:transform;filter:drop-shadow(0 30px 60px rgb(0 0 0/.45))}
.mmah__me.fallback{-webkit-mask:radial-gradient(60% 62% at 50% 45%,#000 55%,transparent 72%);mask:radial-gradient(60% 62% at 50% 45%,#000 55%,transparent 72%)}
.mmah__shade{position:absolute;inset:auto 0 0;height:42%;background:linear-gradient(transparent,var(--mmak-bg));pointer-events:none}
.mmah__low{position:absolute;z-index:3;left:0;right:0;bottom:clamp(28px,4cqi,56px)}
.mmah__low .mmak__w{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;flex-wrap:wrap}
.mmah__pitch{max-width:440px}
.mmah__pitch p{margin:0 0 22px;font-size:clamp(17px,1.6cqi,22px);line-height:1.4;color:var(--mmak-text);text-shadow:0 1px 20px rgb(0 0 0/.35)}
.mmah__side{display:flex;flex-direction:column;align-items:flex-end;gap:10px;text-align:right}
.mmah__side small{font-size:12.5px;color:var(--mmak-soft)}
.mmah__state{font-size:clamp(28px,3.6cqi,52px);line-height:1.18;letter-spacing:-.03em}
.mmah__state span{opacity:.14;transition:opacity .25s}
.mmah__state span.on{opacity:1}
.mmah__state em{font-style:normal;color:var(--mmak-a)}
.mmah__work{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(18px,2.4cqi,32px)}
.mmah__p{display:block;text-align:left;cursor:none}
.mmah__p:nth-child(even){margin-top:clamp(40px,7cqi,110px)}
.mmah__pi{position:relative;aspect-ratio:4/3;border-radius:22px;overflow:hidden}
.mmah__pi .mmak__pic{position:absolute;inset:0}
.mmah__pi img{transition:transform 1.4s cubic-bezier(.2,1,.3,1)}
.mmah__p:hover .mmah__pi img{transform:scale(1.06)}
.mmah__pi::after{content:"";position:absolute;inset:0;background:var(--t);mix-blend-mode:color;opacity:0;transition:opacity .5s}
.mmah__p:hover .mmah__pi::after{opacity:.35}
.mmah__pm{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-top:16px}
.mmah__pm h3{font-size:clamp(22px,2.3cqi,32px)}
.mmah__pm span{font-size:13px;color:var(--mmak-soft);white-space:nowrap}
.mmah__p p{margin:6px 0 0;font-size:14.5px;color:var(--mmak-soft);max-width:46ch}
.mmah__tags{display:flex;gap:6px;margin-top:12px}
.mmah__tags span{height:26px;padding:0 10px;border-radius:13px;box-shadow:inset 0 0 0 1px var(--mmak-line);font-size:12px;line-height:26px;color:var(--mmak-soft)}
.mmah__svc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--mmak-line);border-radius:24px;overflow:hidden}
.mmah__s{padding:clamp(22px,2.6cqi,36px);background:var(--mmak-bg);transition:background-color .4s}
.mmah__s:hover{background:var(--mmak-bg2)}
.mmah__s .mmak__num{display:block;font-size:15px;color:var(--mmak-a)}
.mmah__s h3{margin:30px 0 12px;font-size:clamp(24px,2.4cqi,34px)}
.mmah__s ul{margin:0;padding:0;list-style:none;color:var(--mmak-soft);font-size:14.5px}
.mmah__s li{padding:7px 0;border-top:1px solid var(--mmak-line)}
.mmah__mq{overflow:hidden;padding:30px 0;border-top:1px solid var(--mmak-line);border-bottom:1px solid var(--mmak-line);-webkit-mask:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.mmah__mq > div{display:flex;gap:clamp(40px,6cqi,90px);width:max-content;animation:mmah-mq 32s linear infinite}
.mmah__mq:hover > div{animation-play-state:paused}
@keyframes mmah-mq{to{transform:translateX(-50%)}}
.mmah__mq span{display:inline-flex;align-items:center;gap:10px;font-size:clamp(22px,2.4cqi,32px);letter-spacing:-.02em;color:var(--mmak-soft);white-space:nowrap;transition:color .3s}
.mmah__mq span:hover{color:var(--mmak-text)}
.mmah__mq svg{width:26px;height:26px}
.mmah__nums{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:clamp(48px,6cqi,80px)}
.mmah__nums div{font-size:13.5px;color:var(--mmak-soft)}
.mmah__nums .mmak__num{display:block;font-size:clamp(44px,5.6cqi,86px);line-height:1;color:var(--mmak-text)}
.mmah__q{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:30px;align-items:end}
.mmah__qs{position:relative;min-height:clamp(220px,20cqi,280px)}
.mmah__qs figure{position:absolute;inset:0;margin:0;opacity:0;transform:translateY(16px);transition:opacity .7s,transform .8s cubic-bezier(.2,1,.3,1)}
.mmah__qs figure.on{opacity:1;transform:none}
.mmah__qs blockquote{margin:0;font-size:clamp(24px,2.8cqi,40px);line-height:1.25;letter-spacing:-.02em;text-wrap:balance}
.mmah__qs figcaption{display:flex;align-items:center;gap:12px;margin-top:24px;font-size:14px;color:var(--mmak-soft)}
.mmah__qs figcaption .mmak__pic{width:44px;height:44px;border-radius:50%}
.mmah__qs figcaption b{display:block;font-weight:500;color:var(--mmak-text)}
.mmah__qn{display:flex;gap:8px}
.mmah__qn button{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--mmak-line);transition:background-color .2s,color .2s}
.mmah__qn button:hover{background:var(--mmak-text);color:var(--mmak-bg)}
@container (max-width:900px){.mmah__svc{grid-template-columns:minmax(0,1fr)}.mmah__nums{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (max-width:680px){.mmah__hero{min-height:760px}.mmah__me{height:64%;bottom:150px}.mmah__shade{height:60%}.mmah__work{grid-template-columns:minmax(0,1fr)}.mmah__p:nth-child(even){margin-top:0}.mmah__side{display:none}.mmah__pitch{max-width:none;width:100%}.mmah__pitch .mmak__btn{width:100%;background:#fff;color:#1a1512}.mmah__q{grid-template-columns:minmax(0,1fr)}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmah-css')) return;
  const s = document.createElement('style');
  s.id = 'mmah-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const CLIENTS: [string, string][] = [['Tidewater', '<path d="M3 15c3-3 6-3 9 0s6 3 9 0M3 10c3-3 6-3 9 0s6 3 9 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'], ['Gridline', '<path d="M4 4h16v16H4zM4 12h16M12 4v16" fill="none" stroke="currentColor" stroke-width="1.8"/>'], ['Ora', '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="currentColor"/>'], ['Fernway', '<path d="M12 21V9M12 9c-4 0-6-3-6-6 4 0 6 2 6 6zm0 4c4 0 6-3 6-6-4 0-6 2-6 6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'], ['Loomwork', '<path d="M5 5v14M10 5v14M15 5v14M19 5v14M3 9h18M3 15h18" fill="none" stroke="currentColor" stroke-width="1.5"/>'], ['Kite', '<path d="M12 3 19 10 12 21 5 10z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'], ['Northbeam', '<path d="M12 3v18M5 8l7-5 7 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>']];
const QUOTES: [HaloPhotoKey, string, string, string][] = [
  ['c2', 'Leo rebuilt our onboarding in four weeks and our activation went from 31% to 54%. He also wrote half the front end.', 'Mei Tanaka', 'Head of product, Tidewater'],
  ['c1', 'The rare designer who ships. The dashboard he made is still the screen our customers screenshot and send us.', 'Jonas Brandt', 'CTO, Gridline Energy'],
  ['c3', 'He asked better questions about our business than our consultants did, then made the answers look obvious.', 'Andre Lewis', 'Founder, Kite'],
];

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
export function createHaloHome(host: HTMLElement, opts: HaloHomeOptions = {}): HaloHome {
  const ph = opts.photos;
  const name = opts.name ?? HALO_NAME;
  const root = haloRoot('mmah', `${name.join(' ')}, portfolio`, !!opts.light);
  injectCss();
  const state = 'I help fintech and climate teams turn *complicated systems* into products people actually *trust.* Design, prototypes and production front end, from one person.';
  root.innerHTML = `
    <section class="mmah__hero" aria-label="Introduction">
      <canvas class="mmah__dots" aria-hidden="true"></canvas>
      <img class="mmah__me fallback" src="${haloSrc(ph, 'me', 1000)}" alt="${name.join(' ')}" data-me>
      <div class="mmah__shade"></div>
      ${haloNav('home', false, name)}
      <h1 class="mmak-sr">${name.join(' ')}, ${opts.role ?? 'product designer and front-end engineer'}</h1>
      <div class="mmah__low"><div class="mmak__w">
        <div class="mmah__pitch"><p>I design and build interfaces for fintech and climate companies, from the first sketch to the code that ships.</p><button type="button" class="mmak__btn" data-nav="contact">Book a free call</button></div>
        <div class="mmah__side"><span class="mmak__avail"><i></i>Two slots open from January</span><small>Product designer in Lisbon since 2017</small></div>
      </div></div>
    </section>
    <section class="mmak__sec"><div class="mmak__w"><h2 class="mmak__sub">What I do</h2><p class="mmah__state" data-state>${state.split(' ').map((w) => (w.startsWith('*') || w.endsWith('*') ? `<span><em>${w.replace(/\*/g, '')}</em></span>` : `<span>${w}</span>`)).join(' ')}</p></div></section>
    <section class="mmak__sec" style="padding-top:0"><div class="mmak__w">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-bottom:clamp(28px,4cqi,56px)"><h2 class="mmak__h2"><span class="mmak__mask"><span>Selected work</span></span></h2><button type="button" class="mmak__btn mmak__btn--ghost" data-nav="work">All projects</button></div>
      <div class="mmah__work">${HALO_WORK.slice(0, 4).map((p, i) => `<button type="button" class="mmah__p" data-case style="--d:${(i % 2) * 0.1}s;--t:${p.tone}" data-cur="View case" aria-label="${p.title} case study"><div class="mmah__pi">${haloImg(ph, p.photo, p.title, 1100, 0, 30)}</div><div class="mmah__pm"><h3>${p.title}</h3><span>${p.year}</span></div><p>${p.line}</p><div class="mmah__tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div></button>`).join('')}</div>
    </div></section>
    <section class="mmak__sec" style="padding-top:0"><div class="mmak__w">
      <h2 class="mmak__sub">Services</h2>
      <div class="mmah__svc">${[['Product design', ['Research and journeys', 'Flows and prototypes', 'Design systems', 'Usability testing']], ['Front-end build', ['React and TypeScript', 'Motion and WebGL', 'Accessible components', 'Performance budgets']], ['Brand for product', ['Identity and naming', 'Marketing sites', 'Launch films', 'Pitch decks']]].map(([t, l]) => `<div class="mmah__s"><h3>${t}</h3><ul>${(l as string[]).map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    </div></section>
    <section style="padding-bottom:clamp(44px,4.6vw,66px)"><div class="mmah__mq" aria-label="Clients"><div>${[...CLIENTS, ...CLIENTS].map(([n, s]) => `<span><svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>${n}</span>`).join('')}</div></div>
      <div class="mmak__w"><div class="mmah__nums"><div><span class="mmak__num" data-n="9">0</span>years designing products</div><div><span class="mmak__num" data-n="34">00</span>products shipped</div><div><span class="mmak__num" data-n="6.2m">0.0m</span>people use them</div><div><span class="mmak__num" data-n="12">00</span>design awards</div></div></div></section>
    <section class="mmak__sec" style="padding-top:0"><div class="mmak__w mmah__q">
      <div><h2 class="mmak__sub">Kind words</h2><div class="mmah__qs" aria-live="polite">${QUOTES.map(([k, q, n, r], i) => `<figure class="${i ? '' : 'on'}"><blockquote>“${q}”</blockquote><figcaption>${haloImg(ph, k, n, 120, 120)}<div><b>${n}</b>${r}</div></figcaption></figure>`).join('')}</div></div>
      <div class="mmah__qn"><button type="button" aria-label="Previous quote" data-qp style="transform:scaleX(-1)">${haloIcon('arrow', 18)}</button><button type="button" aria-label="Next quote" data-qn>${haloIcon('arrow', 18)}</button></div>
    </div></section>
    ${haloFooter()}`;
  host.appendChild(root);
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
  const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll(s)) as T[];
  const timers = haloTimers();
  const toast = haloToast(root);
  haloNavWire(root, opts.onNavigate);
  const motionOff = haloMotion(root);
  const footOff = haloFootWire(root, toast);
  const curOff = haloCursor(root, '[data-case]');
  $$('[data-case]').forEach((b) => b.addEventListener('click', () => opts.onNavigate?.('case')));
  // ---- portrait: swap the photo for the live cut-out once it is ready ----
  const hero = $('.mmah__hero');
  let me: HTMLElement = $('[data-me]');
  haloCutout(haloSrc(ph, 'me', 1000), 760).then((cut) => {
    if (!cut || !root.isConnected) return;
    const cv = document.createElement('canvas');
    cv.width = cut.width;
    cv.height = cut.height;
    cv.getContext('2d')!.drawImage(cut, 0, 0);
    cv.className = 'mmah__me';
    cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', name.join(' '));
    cv.style.aspectRatio = `${cut.width} / ${cut.height}`;
    me.replaceWith(cv);
    me = cv;
    cv.animate([{ opacity: 0, transform: 'translateX(-50%) translateY(30px)' }, { opacity: 1, transform: 'translateX(-50%)' }], { duration: 900, easing: 'cubic-bezier(.2,1,.3,1)' });
  });
  // ---- statement lights word by word with scroll ----
  const words = $$('[data-state] > span');
  const onScroll = () => {
    const r = $('[data-state]').getBoundingClientRect(), vh = window.innerHeight;
    const f = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    const n = Math.round(f * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  };
  // ---- quotes ----
  const qs = $$('.mmah__qs figure');
  let qi = 0;
  const showQ = (i: number) => {
    qi = (i + qs.length) % qs.length;
    qs.forEach((q, n) => q.classList.toggle('on', n === qi));
  };
  $('[data-qp]').addEventListener('click', () => showQ(qi - 1));
  $('[data-qn]').addEventListener('click', () => showQ(qi + 1));
  const rot = () => (showQ(qi + 1), timers.after(5200, rot));
  timers.after(5200, rot);
  // ---- hero: dots + parallax ----
  const cv = $<HTMLCanvasElement>('.mmah__dots');
  const ctx = cv.getContext('2d')!;
  const dots = haloDots(name.join(' ').toUpperCase());
  const accent = haloVar(root);
  const text = haloVar(root, '--mmak-text', [244, 238, 231]);
  const mouse = { x: -1e4, y: -1e4 };
  const par = { x: 0, v: 0 };
  let aim = 0, auto = 0;
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect(), k = r.width / (hero.offsetWidth || 1) || 1;
    mouse.x = (e.clientX - r.left) / k;
    mouse.y = (e.clientY - r.top) / k;
    aim = (mouse.x / hero.offsetWidth - 0.5) * 2;
  });
  hero.addEventListener('pointerleave', () => ((mouse.x = mouse.y = -1e4), (aim = 0)));
  const stop = haloLoop(hero, (dt, t) => {
    onScroll();
    const W = hero.clientWidth, H = hero.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    let mx = mouse.x, my = mouse.y;
    if (opts.autoplay && mx < -9000 && !haloReduced()) {
      // a slow pass across the sign when nobody is pointing
      auto += dt;
      mx = W * (0.5 + 0.42 * Math.sin(auto * 0.5));
      my = H * (W < 680 ? 0.33 : 0.42) + Math.sin(auto * 0.9) * 30;
    }
    dots.draw(ctx, W, H, H * (W < 680 ? 0.33 : 0.42), t, dt, mx, my, text(), accent());
    haloSpring(par, aim, 40, 10, dt);
    me.style.transform = `translateX(calc(-50% + ${(-par.x * 14).toFixed(1)}px)) translateY(${(Math.max(0, -hero.getBoundingClientRect().top) * 0.15).toFixed(1)}px)`;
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
