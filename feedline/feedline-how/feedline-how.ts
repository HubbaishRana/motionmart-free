/*!
 * How we work · Motionmart · Feedline website kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * The content calendar, working. Pick a client, how many posts a week and the mix of post types, and December
 * fills itself: each post drops into its day with its type and topic, closed days stay empty, and under the
 * month a reach line is drawn from the plan (each type reaches a different number of people and fades over
 * three days). Figures are labelled as examples. Then the weekly rhythm and the approval rule. No dependencies.
 */

export interface FeedlineHowOptions {
  dark?: boolean;
  autoplay?: boolean;
  photos?: Record<string, string>;
  onNavigate?: (page: string) => void;
}
export interface FeedlineHow {
  destroy(): void;
}

const CSS = `
.mmfek__head{padding-block:clamp(12px,2cqi,28px) 0}
.mmfek__head h1{max-width:18ch;font-size:clamp(40px,5.6cqi,82px)}
.mmfek__ctl{display:flex;gap:clamp(16px,2.4cqi,36px);flex-wrap:wrap;align-items:end;margin-top:28px}
.mmfek__ctl > div > small{display:block;margin-bottom:8px;font-size:13px;font-weight:500;color:var(--mmfe-soft)}
.mmfek__seg{display:inline-flex;gap:4px;max-width:100%;padding:4px;border-radius:999px;background:var(--mmfe-bg2);overflow-x:auto;scrollbar-width:none}
.mmfek__seg > button{height:36px;padding:0 14px;border-radius:999px;font-size:14px;color:var(--mmfe-soft);white-space:nowrap}
.mmfek__seg > button[aria-pressed="true"]{background:var(--mmfe-card);color:var(--mmfe-text);box-shadow:0 1px 3px rgb(0 0 0/.12)}
.mmfek__mix > button{display:inline-flex;align-items:center;gap:7px}
.mmfek__mix > button > i{width:9px;height:9px;border-radius:3px}
.mmfek__mix > button[aria-pressed="false"]{opacity:.55}
.mmfek__cal{margin-top:20px;border-radius:20px;background:var(--mmfe-card);box-shadow:inset 0 0 0 1px var(--mmfe-line);padding:clamp(12px,1.6cqi,20px)}
.mmfek__grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
.mmfek__grid > span{padding:0 6px 6px;font-size:12.5px;color:var(--mmfe-soft)}
.mmfek__day{position:relative;min-height:clamp(78px,8cqi,108px);padding:7px;border-radius:12px;background:var(--mmfe-bg2);overflow:hidden}
.mmfek__day > b{display:block;font-size:12.5px;font-weight:500;font-variant-numeric:tabular-nums}
.mmfek__day.off{background:transparent;box-shadow:inset 0 0 0 1px var(--mmfe-line)}
.mmfek__day.off > b{color:var(--mmfe-soft)}
.mmfek__day.off > small{display:block;font-size:11px;color:var(--mmfe-soft)}
.mmfek__day.blank{background:transparent}
.mmfek__post{display:grid;grid-template-columns:auto 1fr;gap:6px;align-items:center;margin-top:6px;padding:5px 6px;border-radius:8px;background:var(--mmfe-card);font-size:11.5px;line-height:1.25;box-shadow:0 1px 2px rgb(0 0 0/.06);animation:mmfek-in .5s cubic-bezier(.3,1.4,.5,1) both;animation-delay:var(--d,0s)}
.mmfek__post > img{width:26px;height:26px;border-radius:6px;object-fit:cover}
.mmfek__post > span{min-width:0}
.mmfek__post > span > b{display:block;font-weight:500;font-size:10.5px;color:var(--c)}
.mmfek__post > span > em{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-style:normal}
@keyframes mmfek-in{from{opacity:0;transform:translateY(-10px) scale(.9)}}
@container (max-width:760px){.mmfek__post > span > em{display:none}.mmfek__post > span > b{font-size:0;height:3px;border-radius:2px;background:var(--c);margin-top:3px}.mmfek__post{grid-template-columns:1fr}.mmfek__post > img{width:100%;height:auto;aspect-ratio:1}.mmfek__day{min-height:64px;padding:4px}}
.mmfek__reach{position:relative;margin-top:14px;padding-top:14px;border-top:1px solid var(--mmfe-line)}
.mmfek__reach > svg{display:block;width:100%;height:120px;overflow:visible}
.mmfek__sum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:16px}
.mmfek__sum > div > b{display:block;font-family:var(--mmfe-num);font-size:clamp(24px,2.4cqi,32px);font-weight:300;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.mmfek__sum > div > span{display:block;font-size:13px;color:var(--mmfe-soft)}
@container (max-width:760px){.mmfek__sum{grid-template-columns:1fr 1fr}}
.mmfek__rule{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:clamp(24px,4cqi,64px);align-items:center}
.mmfek__rule > .mmfe__pic{aspect-ratio:4/3;border-radius:18px}
.mmfek__rule ol{display:grid;margin-top:20px;border-top:1px solid var(--mmfe-line)}
.mmfek__rule li{display:grid;grid-template-columns:96px 1fr;gap:14px;padding:13px 0;border-bottom:1px solid var(--mmfe-line);font-size:15px}
.mmfek__rule li > b{font-weight:500}
.mmfek__rule li > span{color:var(--mmfe-soft)}
@container (max-width:860px){.mmfek__rule{grid-template-columns:1fr}}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmfek-css"))
    return;
  const s = document.createElement("style");
  s.id = "mmfek-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}

const TYPES = [
  {
    id: "reel",
    name: "Reel",
    c: "var(--mmfe-at)",
    bg: "var(--mmfe-a)",
    w: 1.7,
  },
  { id: "car", name: "Carousel", c: "#2f6fd6", bg: "#2f6fd6", w: 1.25 },
  { id: "photo", name: "Photo", c: "#b25e00", bg: "#d98a2b", w: 1 },
];
const DAYS: Record<number, number[]> = {
  3: [1, 3, 5],
  4: [1, 2, 4, 5],
  5: [1, 2, 3, 4, 5],
  7: [0, 1, 2, 3, 4, 5, 6],
};
const BASE: Record<string, number> = { marlow: 1400, fennel: 1100, kiln: 900 };
const CLOSED: Record<string, number[]> = {
  marlow: [25, 26],
  fennel: [25, 26, 27],
  kiln: [24, 25, 26, 27, 28, 29, 30, 31],
};

// ---- Feedline kit (social media agency website: tokens, nav, footer, clients, photos, phone feed, old grid) ----
const FEEDLINE_CSS = `
.mmfe,.mmfe *,.mmfe *::before,.mmfe *::after{box-sizing:border-box}
.mmfe{--mmfe-a:var(--feedline-accent,#e60aa8);--mmfe-ink:var(--feedline-ink,#ffffff);--mmfe-bg:#ffffff;--mmfe-bg2:#f3f3f5;--mmfe-card:#ffffff;--mmfe-text:#121116;--mmfe-soft:#5e5b66;--mmfe-line:rgb(18 17 22/.11);--mmfe-at:color-mix(in srgb,var(--mmfe-a) 82%,#3a0028);--mmfe-tint:color-mix(in srgb,var(--mmfe-a) 9%,#fff);--mmfe-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;--mmfe-disp:var(--mm-font-display,"Helvetica Neue",Arial,system-ui,sans-serif);--gx:clamp(18px,4.4cqi,64px);
position:relative;display:block;width:100%;min-width:0;container-type:inline-size;background:var(--mmfe-bg);color:var(--mmfe-text);font:16px/1.6 var(--mm-font-body,system-ui,sans-serif);-webkit-font-smoothing:antialiased;overflow:hidden;overflow:clip;isolation:isolate;text-wrap:pretty;-webkit-tap-highlight-color:transparent}
.mmfe.mmfe--dark{--mmfe-bg:#0f0e12;--mmfe-bg2:#18171c;--mmfe-card:#1c1b21;--mmfe-text:#f2f0f5;--mmfe-soft:#a29fab;--mmfe-line:rgb(240 235 250/.12);--mmfe-at:color-mix(in srgb,var(--mmfe-a) 60%,#ffffff);--mmfe-tint:color-mix(in srgb,var(--mmfe-a) 14%,#0f0e12)}
:where(.mmfe) button,:where(.mmfe) a,:where(.mmfe) input,:where(.mmfe) select,:where(.mmfe) textarea{font:inherit;color:inherit}
:where(.mmfe) button{border:0;background:none;padding:0;margin:0;cursor:pointer}
:where(.mmfe) a{text-decoration:none}
:where(.mmfe) h1,:where(.mmfe) h2,:where(.mmfe) h3,:where(.mmfe) p,:where(.mmfe) ul,:where(.mmfe) ol,:where(.mmfe) figure,:where(.mmfe) blockquote,:where(.mmfe) dl,:where(.mmfe) dd{margin:0;padding:0}
:where(.mmfe) li{list-style:none}
.mmfe img{display:block;max-width:100%}
.mmfe :focus-visible{outline:2px solid var(--mmfe-at);outline-offset:3px;border-radius:6px}
.mmfe h1,.mmfe h2{font-family:var(--mmfe-disp);font-weight:500;letter-spacing:-.035em;line-height:1;text-wrap:balance}
.mmfe h3{font-weight:500;letter-spacing:-.01em;line-height:1.2}
.mmfe__w{width:100%;max-width:1320px;margin:0 auto;padding-inline:var(--gx)}
.mmfe__sec{padding-block:clamp(44px,4.6vw,66px)}
.mmfe__h2{font-size:clamp(34px,5cqi,64px)}
.mmfe__lead{max-width:54ch;margin-top:14px;font-size:clamp(16px,1.5cqi,18px);color:var(--mmfe-soft)}
.mmfe__pic{position:relative;display:block;overflow:hidden;background:var(--mmfe-bg2)}
.mmfe__pic > img{width:100%;height:100%;object-fit:cover}
.mmfe__btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 22px;border-radius:999px;background:var(--mmfe-a);color:var(--mmfe-ink);font-size:15px;font-weight:600;white-space:nowrap;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}
.mmfe__btn:active{transform:scale(.97)}
.mmfe__btn--sm{height:40px;padding:0 18px;font-size:14px}
.mmfe__btn--ghost{background:transparent;color:var(--mmfe-text);box-shadow:inset 0 0 0 1.5px var(--mmfe-line)}
.mmfe__num{font-family:var(--mmfe-num);font-weight:300;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.mmfe__ex{display:inline-block;padding:2px 8px;border-radius:999px;background:var(--mmfe-bg2);font-size:12px;font-weight:500;color:var(--mmfe-soft);vertical-align:2px;white-space:nowrap}
.mmfe__field{display:grid;gap:6px;min-width:0;font-size:13.5px;font-weight:500;color:var(--mmfe-soft)}
.mmfe__field > input,.mmfe__field > select,.mmfe__field > textarea{width:100%;min-width:0;height:50px;padding:0 16px;border:1px solid var(--mmfe-line);border-radius:14px;background:var(--mmfe-card);font-size:15.5px;font-weight:400;color:var(--mmfe-text)}
.mmfe__field > textarea{height:120px;padding:12px 16px;resize:vertical}
.mmfe__field > small{min-height:1.2em;font-size:13px;font-weight:400;color:#b42318}
.mmfe--dark .mmfe__field > small{color:#ff8a7a}
.mmfe__field.bad > input{border-color:#b42318}
.mmfe__navbar{position:relative;z-index:30}
.mmfe__nav{display:flex;align-items:center;gap:20px;height:74px}
.mmfe__logo{display:flex;align-items:center;gap:9px;font-family:var(--mmfe-disp);font-size:21px;font-weight:500;letter-spacing:-.03em}
.mmfe__logo > svg{width:28px;height:28px;flex:none}
.mmfe__links{display:flex;gap:2px;margin:0 auto}
.mmfe__links > a{padding:8px 14px;border-radius:999px;font-size:15px;color:var(--mmfe-soft);transition:color .2s,background-color .2s}
.mmfe__links > a:hover{color:var(--mmfe-text)}
.mmfe__links > a[aria-current="page"]{color:var(--mmfe-text);background:var(--mmfe-bg2)}
.mmfe__menu{display:none}
.mmfe__drawer{display:none}
@container (max-width:900px){.mmfe__links{display:none}.mmfe__menu{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--mmfe-line);margin-left:auto}.mmfe__nav > .mmfe__btn{display:none}
.mmfe__drawer{position:absolute;left:var(--gx);right:var(--gx);top:70px;display:grid;gap:2px;padding:10px;border-radius:18px;background:var(--mmfe-card);box-shadow:0 0 0 1px var(--mmfe-line),0 20px 40px -20px rgb(0 0 0/.3);opacity:0;transform:translateY(-8px);pointer-events:none;transition:opacity .2s,transform .3s cubic-bezier(.2,1,.3,1)}
.mmfe__drawer.on{opacity:1;transform:none;pointer-events:auto}
.mmfe__drawer > a{padding:12px 14px;border-radius:10px;font-size:16px}
.mmfe__drawer > a[aria-current="page"]{background:var(--mmfe-bg2)}}
.mmfe__foot{padding:clamp(44px,4.6vw,66px) 0 28px;background:var(--mmfe-bg2)}
.mmfe__fcols{display:grid;grid-template-columns:1.6fr repeat(3,1fr);gap:32px}
.mmfe__fbrand > p{margin-top:12px;max-width:34ch;font-size:14px;color:var(--mmfe-soft)}
.mmfe__fcol{display:flex;flex-direction:column;gap:9px;font-size:14px}
.mmfe__fcol > b{font-weight:500;margin-bottom:4px}
.mmfe__fcol > a,.mmfe__fcol > span{color:var(--mmfe-soft)}
.mmfe__fcol > a:hover{color:var(--mmfe-text)}
.mmfe__fbase{display:flex;flex-wrap:wrap;gap:18px;margin-top:40px;padding-top:20px;border-top:1px solid var(--mmfe-line);font-size:13px;color:var(--mmfe-soft)}
.mmfe__fbase > span{margin-right:auto}
@container (max-width:760px){.mmfe__fcols{grid-template-columns:1fr 1fr}.mmfe__fbrand{grid-column:1/-1}}
.mmfe-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
/* phone with a scrolling feed */
.mmfe__phone{position:relative;width:var(--pw,300px);aspect-ratio:9/19;padding:10px;border-radius:46px;background:#0e0d11;box-shadow:inset 0 0 0 1.5px #2b2a31,0 40px 70px -30px rgb(20 0 30/.55),0 12px 24px -12px rgb(0 0 0/.35)}
.mmfe__screen{position:relative;height:100%;border-radius:36px;overflow:hidden;background:#fff;color:#111;font-family:var(--mm-font-body,system-ui,sans-serif);touch-action:pan-x;cursor:grab}
.mmfe__screen:active{cursor:grabbing}
.mmfe__notch{position:absolute;top:9px;left:50%;width:88px;height:24px;margin-left:-44px;border-radius:14px;background:#0e0d11;z-index:3}
.mmfe__bar{position:absolute;inset:0 0 auto 0;z-index:2;display:flex;align-items:center;gap:9px;height:96px;padding:44px 14px 10px;background:linear-gradient(#fff 72%,rgb(255 255 255/0));font-size:12.5px}
.mmfe__bar > img{width:30px;height:30px;border-radius:50%;object-fit:cover}
.mmfe__bar > span > b{display:block;font-size:13px;font-weight:600}
.mmfe__bar > span > small{display:block;font-size:11px;color:#6b6872}
.mmfe__feed{position:absolute;left:0;right:0;top:0;padding:96px 0 20px;will-change:transform}
.mmfe__post{padding-bottom:16px}
.mmfe__post > img{width:100%;aspect-ratio:4/5;object-fit:cover;background:#eee}
.mmfe__post > p{padding:9px 14px 0;font-size:12px;line-height:1.45}
.mmfe__post > p > b{font-weight:600}
.mmfe__post > small{display:block;padding:4px 14px 0;font-size:10.5px;color:#7a7781}
.mmfe__post > span{display:flex;gap:12px;padding:8px 14px 0;font-size:11px;color:#55525c}
@media (prefers-reduced-motion:reduce){.mmfe *{transition-duration:.01s!important;animation:none!important}}
`;
export function feedlineInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmfe-css"))
    return;
  const s = document.createElement("style");
  s.id = "mmfe-css";
  s.textContent = FEEDLINE_CSS;
  document.head.appendChild(s);
}
export const feReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const feEsc = (s: string) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!,
  );
export function feLoop(el: Element, frame: (dt: number, t: number) => void) {
  let raf = 0,
    last = performance.now(),
    t = 0,
    on = true;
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
export function feTimers() {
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
export function fePoint(
  e: { clientX: number; clientY: number },
  el: HTMLElement,
) {
  const r = el.getBoundingClientRect();
  const k = r.width / (el.offsetWidth || 1) || 1;
  return {
    x: (e.clientX - r.left) / k,
    y: (e.clientY - r.top) / k,
    w: el.offsetWidth,
    h: el.offsetHeight,
    k,
  };
}
const FE_IC: Record<string, string> = {
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  drag: '<path d="M8 7 4 12l4 5M16 7l4 5-4 5"/>',
  heart:
    '<path d="M12 19.5s-7-4.3-7-9.5a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.2-7 9.5-7 9.5z"/>',
  save: '<path d="M7 4.5h10v15l-5-3.5-5 3.5z"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>',
  pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
};
export const feIcon = (k: string, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${FE_IC[k] ?? ""}</svg>`;
/** Our own mark: three stacked posts, the top one lit. */
export const FE_MARK =
  '<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3" y="3" width="22" height="7" rx="3.5" fill="var(--mmfe-a)"/><rect x="3" y="12" width="22" height="5" rx="2.5" fill="currentColor" opacity=".55"/><rect x="3" y="19" width="14" height="5" rx="2.5" fill="currentColor" opacity=".3"/></svg>';
export const FE_PHOTOS: Record<string, string> = {
  b1: "1623334044303-241021148842",
  b2: "1555507036-ab1f4038808a",
  b3: "1483695028939-5bb13f8648b0",
  b4: "1747459707229-7b1b7c8367e0",
  b5: "1597528662465-55ece5734101",
  b6: "1613929231151-d7571591259e",
  c1: "1541167760496-1628856ab772",
  c2: "1760163178873-7644a924519e",
  c3: "1529892485617-25f63cd7b1e9",
  c4: "1512568400610-62da28bc8a13",
  c5: "1775203291807-c086b69cba1a",
  f1: "1587317996237-eddd7e834d84",
  f2: "1780892057871-a58ab617718f",
  f3: "1642751652611-bb9a7cad58a3",
  f4: "1608656218680-e8be81ce71d7",
  f5: "1586973698216-0c4c285d7afd",
  f6: "1778330453223-e4d30934e0ab",
  f7: "1709294728779-6be509d45255",
  f8: "1775743093104-d8e53e5ed250",
  f9: "1777138203981-8513ee875cd4",
  k1: "1595351298020-038700609878",
  k2: "1771523350488-32af5ba560e6",
  k3: "1610206349499-c932c3b3aacb",
  k4: "1771523351104-03d9c2cc347c",
  k5: "1764507768733-667e135d8cb9",
  k6: "1762628727567-250080e7e9a3",
  k7: "1771523350533-a831d1f703a7",
  k8: "1739467516257-20c1d7f1949a",
  k9: "1771523350747-638a89667c8f",
  shoot: "1664277497095-424e085175e8",
  kitchen: "1695408247109-3bf125ad0538",
  set: "1632187981988-40f3cbaeef5e",
  board: "1532622785990-d2c36a76f5a6",
  mel: "1573497161161-c3e73707e25c",
  pl: "1604904612715-47bf9d9bc670",
  ama: "1531123897727-8f129e1688ce",
  jo: "1534528741775-53994a69daeb",
  sami: "1507003211169-0a1dd7228f2d",
  lena: "1438761681033-6461ffad8d80",
  tom: "1500648767791-00dcc994a43e",
};
const FE_FACES = new Set(["ama", "jo", "sami", "lena", "tom", "mel", "pl"]);
export function fePhoto(
  key: string,
  w = 900,
  photos?: Record<string, string>,
  h?: number,
) {
  if (photos?.[key]) return photos[key]!;
  return `https://images.unsplash.com/photo-${FE_PHOTOS[key] ?? key}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}${FE_FACES.has(key) ? "&crop=faces" : ""}&q=72`;
}
export interface FePost {
  p: string;
  cap: string;
  when: string;
  saves: number;
}
export interface FeClient {
  id: string;
  name: string;
  handle: string;
  kind: string;
  avatar: string;
  since: string;
  posts: FePost[];
  /** Our grid for them: nine photos in posting order. */
  grid: string[];
  /** The grid before us: photo keys, filters on mismatched shots and the promo tiles they used to post. */
  old: (string | { tile: string; bg: string; fg: string })[];
  oldFx: string[];
  result: [string, string][];
}
export const FE_CLIENTS: FeClient[] = [
  {
    id: "marlow",
    name: "Marlow Bakehouse",
    handle: "marlowbakehouse",
    kind: "Bakery and café, Leeds",
    avatar: "b6",
    since: "March 2026",
    grid: ["b4", "c1", "b3", "c3", "b5", "b1", "c2", "b6", "c4"],
    posts: [
      {
        p: "b4",
        cap: "Out of the oven at 6:40. The first tray never makes it past the counter.",
        when: "2 hours ago",
        saves: 214,
      },
      {
        p: "c1",
        cap: "Oat flat white, poured by Hana. Ask for the single origin this week: Huila, Colombia.",
        when: "Yesterday",
        saves: 96,
      },
      {
        p: "b3",
        cap: "Saturday’s bake, before the doors open. Pain au chocolat on the left, almond on the right.",
        when: "2 days ago",
        saves: 308,
      },
      {
        p: "c3",
        cap: "Four orders for table six. Guess which one is the decaf.",
        when: "3 days ago",
        saves: 77,
      },
      {
        p: "b5",
        cap: "Laminating for tomorrow: 27 layers, 36 hours, one very cold room.",
        when: "4 days ago",
        saves: 412,
      },
    ],
    old: [
      { tile: "OPEN 7AM–4PM!!", bg: "#ffde3b", fg: "#d0021b" },
      "b2",
      "c5",
      "b1",
      { tile: "Happy Monday ☕", bg: "#7ed6ff", fg: "#1a1a1a" },
      "c4",
      { tile: "2 FOR £5*\n*selected items", bg: "#ff4fa3", fg: "#ffffff" },
      "b6",
      "c2",
    ],
    oldFx: [
      "saturate(1.8) contrast(1.2)",
      "brightness(.7) hue-rotate(-20deg)",
      "saturate(.4) sepia(.5)",
      "contrast(1.4) brightness(1.15)",
      "hue-rotate(25deg)",
      "brightness(.6)",
    ],
    result: [
      ["Average saves per post", "18 to 196"],
      ["Weekend pre-orders from posts", "0 to 41 a week"],
      ["Posts a week", "7 to 4"],
    ],
  },
  {
    id: "fennel",
    name: "Fennel and Fig",
    handle: "fennelandfig.flowers",
    kind: "Florist, Harrogate",
    avatar: "f5",
    since: "June 2026",
    grid: ["f2", "f3", "f1", "f6", "f8", "f4", "f7", "f9", "f5"],
    posts: [
      {
        p: "f2",
        cap: "A wedding bouquet for Saturday: garden roses, ranunculus and sweet pea from our own field.",
        when: "1 hour ago",
        saves: 188,
      },
      {
        p: "f3",
        cap: "Making up the Thursday subscriptions. This week: blush and white.",
        when: "Yesterday",
        saves: 120,
      },
      {
        p: "f1",
        cap: "Iceland poppies last three days in a vase. Worth every one of them.",
        when: "2 days ago",
        saves: 264,
      },
      {
        p: "f6",
        cap: "What £45 gets you this week. Order by noon for same-day delivery in Harrogate.",
        when: "3 days ago",
        saves: 151,
      },
      {
        p: "f4",
        cap: "Leftover stems from the shop go home with the team on Friday.",
        when: "5 days ago",
        saves: 89,
      },
    ],
    old: [
      "f7",
      { tile: "MOTHERS DAY\nPRE-ORDER NOW", bg: "#c9f", fg: "#3b0066" },
      "f5",
      { tile: "10% OFF\nCODE: FLOWERS10", bg: "#00c853", fg: "#fff" },
      "f1",
      "f6",
      { tile: "We are hiring!!", bg: "#fff176", fg: "#333" },
      "f3",
      "f4",
    ],
    oldFx: [
      "saturate(2) contrast(1.1)",
      "brightness(1.3) contrast(.8)",
      "hue-rotate(-30deg)",
      "sepia(.6)",
      "saturate(.5)",
      "brightness(.75)",
    ],
    result: [
      ["Subscription sign-ups from posts", "3 to 22 a month"],
      ["Average reach per post", "640 to 4,900"],
      ["Hours the owner spends on posts", "6 to 1 a week"],
    ],
  },
  {
    id: "kiln",
    name: "Kiln Lane Ceramics",
    handle: "kilnlane.studio",
    kind: "Pottery studio and classes, Sheffield",
    avatar: "k7",
    since: "August 2026",
    grid: ["k2", "k3", "k4", "k5", "k8", "k1", "k9", "k7", "k6"],
    posts: [
      {
        p: "k2",
        cap: "Centring, the bit nobody films. Six weeks of Tuesday evenings and you will get there.",
        when: "3 hours ago",
        saves: 233,
      },
      {
        p: "k3",
        cap: "The finished shelf before the Christmas market. Prices on the cards, two of each.",
        when: "Yesterday",
        saves: 140,
      },
      {
        p: "k4",
        cap: "Glaze tests for the winter range. The green one is staying.",
        when: "2 days ago",
        saves: 317,
      },
      {
        p: "k5",
        cap: "Saturday taster class: three hours, two pots, one cup of tea. Two spaces left for 12 December.",
        when: "4 days ago",
        saves: 98,
      },
      {
        p: "k1",
        cap: "Trimming the bases. This is where a pot gets its weight right.",
        when: "6 days ago",
        saves: 175,
      },
    ],
    old: [
      { tile: "CLASSES!!!\nBOOK NOW", bg: "#ff6d00", fg: "#fff" },
      "k6",
      "k1",
      "k7",
      { tile: "Throwback Thursday", bg: "#90caf9", fg: "#0d47a1" },
      "k5",
      "k3",
      { tile: "Link in bio ⬆", bg: "#000", fg: "#ffeb3b" },
      "k4",
    ],
    oldFx: [
      "contrast(1.5) saturate(1.4)",
      "brightness(.65)",
      "sepia(.7)",
      "hue-rotate(40deg)",
      "saturate(.3) brightness(1.2)",
      "contrast(.7)",
    ],
    result: [
      ["Taster classes sold out", "1 in 4 to 4 in 4"],
      ["Messages asking about classes", "5 to 34 a month"],
      ["Followers who live within 20 miles", "31% to 58%"],
    ],
  },
];
export const feClient = (id: string) =>
  FE_CLIENTS.find((c) => c.id === id) ?? FE_CLIENTS[0]!;
/** A phone that scrolls a client's feed on its own; drag to scroll it yourself. */
export function fePhone(
  host: HTMLElement,
  client: FeClient,
  photos?: Record<string, string>,
  o: { speed?: number } = {},
) {
  host.classList.add("mmfe__phone");
  const reduced = feReduced();
  let feed: HTMLElement,
    y = 0,
    v = o.speed ?? 22,
    held = false,
    lastY = 0,
    idle = 0;
  const fill = (c: FeClient) => {
    const posts = [...c.posts, ...c.posts];
    host.innerHTML = `<div class="mmfe__screen" data-fe-screen><span class="mmfe__notch"></span><div class="mmfe__bar"><img src="${fePhoto(c.avatar, 120, photos, 120)}" alt=""><span><b>${c.handle}</b><small>${c.kind}</small></span></div>
      <div class="mmfe__feed" data-fe-feed>${posts.map((p) => `<article class="mmfe__post"><img src="${fePhoto(p.p, 600, photos, 750)}" alt=""><span>${feIcon("heart", 15)}${feIcon("save", 15)}<b style="margin-left:auto;font-weight:500">${p.saves} saves</b></span><p><b>${c.handle}</b> ${feEsc(p.cap)}</p><small>${p.when}</small></article>`).join("")}</div></div>`;
    host.setAttribute("role", "img");
    host.setAttribute(
      "aria-label",
      `${c.name}’s feed: ${c.posts.map((p) => p.cap).join(" ")}`,
    );
    feed = host.querySelector("[data-fe-feed]")!;
    y = 0;
  };
  fill(client);
  const screen = () => host.querySelector<HTMLElement>("[data-fe-screen]")!;
  const onDown = (e: PointerEvent) => {
    held = true;
    lastY = fePoint(e, host).y;
    screen().setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!held) return;
    const p = fePoint(e, host);
    y -= p.y - lastY;
    lastY = p.y;
    idle = 0;
  };
  const onUp = () => (held = false);
  host.addEventListener("pointerdown", onDown);
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerup", onUp);
  host.addEventListener("pointercancel", onUp);
  const stop = feLoop(host, (dt) => {
    if (!feed) return;
    const half = feed.scrollHeight / 2;
    idle += dt;
    if (!held && !reduced && idle > 0.6) y += v * dt;
    if (half > 0) y = ((y % half) + half) % half;
    feed.style.transform = `translate3d(0,${(-y).toFixed(1)}px,0)`;
  });
  return {
    set(c: FeClient) {
      fill(c);
    },
    speed(s: number) {
      v = s;
    },
    destroy() {
      stop();
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      host.innerHTML = "";
    },
  };
}
/** A 3 x 3 profile grid: the client's old one (mismatched filters, promo tiles) or ours (their posts, one light). */
export function feGrid(
  c: FeClient,
  which: "old" | "new",
  photos?: Record<string, string>,
) {
  if (which === "new") {
    return c.grid
      .map(
        (k) =>
          `<span class="mmfe-g"><img src="${fePhoto(k, 400, photos, 400)}" alt="" loading="lazy"></span>`,
      )
      .join("");
  }
  let fx = 0;
  return c.old
    .map((x) =>
      typeof x === "string"
        ? `<span class="mmfe-g"><img src="${fePhoto(x, 400, photos, 400)}" alt="" loading="lazy" style="filter:${c.oldFx[fx++ % c.oldFx.length]}"></span>`
        : `<span class="mmfe-g mmfe-g--tile" style="background:${x.bg};color:${x.fg}"><i>${feEsc(x.tile).replace(/\n/g, "<br>")}</i></span>`,
    )
    .join("");
}
export function feNav(current: string) {
  const pages: [string, string][] = [
    ["home", "Agency"],
    ["work", "Work"],
    ["services", "Services"],
    ["how", "How we work"],
  ];
  return `<div class="mmfe__navbar"><div class="mmfe__w"><nav class="mmfe__nav" aria-label="Feedline">
    <a class="mmfe__logo" href="#" data-nav="home">${FE_MARK}<span>Feedline</span></a>
    <div class="mmfe__links">${pages.map(([k, l]) => `<a href="#" data-nav="${k}"${k === current ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</div>
    <a class="mmfe__btn mmfe__btn--sm" href="#" data-nav="contact">Talk to us</a><button type="button" class="mmfe__menu" aria-label="Menu" aria-expanded="false" data-fe-menu>${feIcon("menu", 18)}</button>
  </nav><div class="mmfe__drawer" data-fe-drawer>${[...pages, ["contact", "Talk to us"] as [string, string]].map(([k, l]) => `<a href="#" data-nav="${k}"${k === current ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</div></div></div>`;
}
export function feFooter() {
  return `<footer class="mmfe__foot"><div class="mmfe__w"><div class="mmfe__fcols">
    <div class="mmfe__fbrand"><a class="mmfe__logo" href="#" data-nav="home">${FE_MARK}<span>Feedline</span></a><p>A seven-person social media studio for independent shops, cafés and makers in the north of England.</p></div>
    <nav class="mmfe__fcol" aria-label="Agency"><b>Agency</b><a href="#" data-nav="work">Work</a><a href="#" data-nav="services">Services and prices</a><a href="#" data-nav="how">How we work</a><a href="#" data-nav="contact">Contact</a></nav>
    <div class="mmfe__fcol"><b>Studio</b><span>18 Mabgate, Leeds LS9 7DZ</span><span>Mon–Fri, 9:00–17:30</span></div>
    <div class="mmfe__fcol"><b>Say hello</b><span>hello@feedline.example</span><span>0113 496 0288</span></div>
  </div><div class="mmfe__fbase"><span>© 2026 Feedline Studio Ltd</span><a href="#" data-act="privacy">Privacy</a><a href="#" data-act="terms">Terms</a></div></div></footer>`;
}
export function feNavWire(root: HTMLElement, onNavigate?: (k: string) => void) {
  const fn = (e: Event) => {
    const m = (e.target as Element).closest<HTMLElement>("[data-fe-menu]");
    const dr = root.querySelector<HTMLElement>("[data-fe-drawer]");
    if (m && dr) {
      const on = !dr.classList.contains("on");
      dr.classList.toggle("on", on);
      m.setAttribute("aria-expanded", String(on));
      m.innerHTML = feIcon(on ? "close" : "menu", 18);
      return;
    }
    const a = (e.target as Element).closest<HTMLElement>("[data-nav]");
    if (!a || !root.contains(a)) return;
    e.preventDefault();
    dr?.classList.remove("on");
    onNavigate?.(a.dataset.nav!);
  };
  root.addEventListener("click", fn);
  return () => root.removeEventListener("click", fn);
}
export function feRoot(cls: string, label: string, dark = false): HTMLElement {
  feedlineInjectCss();
  const r = document.createElement("div");
  r.className = `mmfe${dark ? " mmfe--dark" : ""} ${cls}`;
  r.setAttribute("role", "region");
  r.setAttribute("aria-label", label);
  return r;
}
/** Grid tile styles, appended once to the kit's own style element. */
export function feGridCss() {
  const el = document.getElementById("mmfe-css");
  if (!el || el.dataset.g) return;
  el.dataset.g = "1";
  el.textContent += `.mmfe .mmfe-g{position:relative;display:block;aspect-ratio:1;overflow:hidden;background:var(--mmfe-bg2)}.mmfe .mmfe-g > img{width:100%;height:100%;object-fit:cover}.mmfe .mmfe-g--tile{display:grid;place-items:center;padding:8%;text-align:center;container-type:inline-size}.mmfe .mmfe-g--tile > i{font:500 13cqi/1.12 Arial,Helvetica,sans-serif;font-style:normal;overflow-wrap:anywhere}`;
}
// ---- end Feedline kit ----
export function createFeedlineHow(
  host: HTMLElement,
  opts: FeedlineHowOptions = {},
): FeedlineHow {
  const P = opts.photos;
  const reduced = feReduced();
  let client = FE_CLIENTS[0]!,
    per = 4;
  const mix = new Set(["reel", "car", "photo"]);
  const root = feRoot("mmfek", "How we work", !!opts.dark);
  injectCss();
  root.innerHTML = `
    ${feNav("how")}
    <div class="mmfe__w">
      <section class="mmfek__head"><h1>One calendar you approve before anything goes out.</h1><p class="mmfe__lead">This is the plan we would send for December. Change the client, the posts a week or the mix, and watch the month and the reach line redraw.</p>
        <div class="mmfek__ctl">
          <div><small>Client</small><div class="mmfek__seg" role="group" aria-label="Client" data-cl>${FE_CLIENTS.map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-c="${c.id}">${c.name}</button>`).join("")}</div></div>
          <div><small>Posts a week</small><div class="mmfek__seg" role="group" aria-label="Posts a week" data-per>${[3, 4, 5, 7].map((n) => `<button type="button" aria-pressed="${n === per}" data-n="${n}">${n}</button>`).join("")}</div></div>
          <div><small>Mix</small><div class="mmfek__seg mmfek__mix" role="group" aria-label="Post types" data-mix>${TYPES.map((t) => `<button type="button" aria-pressed="true" data-t="${t.id}"><i style="background:${t.bg}"></i>${t.name}s</button>`).join("")}</div></div>
        </div></section>
      <div class="mmfek__cal"><div class="mmfek__grid" data-grid></div>
        <div class="mmfek__reach"><svg viewBox="0 0 700 120" preserveAspectRatio="none" data-svg aria-hidden="true"></svg></div>
        <div class="mmfek__sum" aria-live="polite"><div><b data-posts></b><span>Posts in December</span></div><div><b data-reach></b><span>People reached, estimated</span></div><div><b data-best></b><span>Best day for reach</span></div><div><b data-hours></b><span>Hours of our time</span></div></div>
        <p style="margin-top:12px"><span class="mmfe__ex">Example figures</span> <span style="font-size:13px;color:var(--mmfe-soft)">Reach is estimated from this client’s last three months; reels reach about 1.7 times a photo here.</span></p></div>
      <section class="mmfe__sec mmfek__rule"><div><h2 class="mmfe__h2">Nothing posts without your yes.</h2><p class="mmfe__lead">You get the calendar every Monday. Comment on any post, move it, or kill it. We post only what you have approved, at the time you approved.</p>
        <ol>${[
          ["Monday", "Next week’s plan lands in the shared calendar"],
          ["Tuesday", "Your comments, our changes, same day"],
          ["Thursday", "Final captions and edits to approve"],
          ["Friday", "What people saved, asked and bought"],
        ]
          .map(([d, t]) => `<li><b>${d}</b><span>${t}</span></li>`)
          .join("")}</ol></div>
        <span class="mmfe__pic"><img src="${fePhoto("kitchen", 1200, P, 900)}" alt="Jo photographing a recipe for a client in their own kitchen" loading="lazy"></span></section>
    </div>
    ${feFooter()}`;
  host.appendChild(root);
  const $ = <T extends Element = HTMLElement>(s: string) =>
    root.querySelector(s) as T;
  const timers = feTimers();
  const offNav = feNavWire(root, opts.onNavigate);
  const plan = () => {
    const types = TYPES.filter((t) => mix.has(t.id));
    const out: { day: number; type: (typeof TYPES)[number]; post: FePost }[] =
      [];
    let k = 0;
    for (let d = 1; d <= 31; d++) {
      const dow = (new Date(2026, 11, d).getDay() + 6) % 7; // Monday 0
      if (CLOSED[client.id]!.includes(d) || !DAYS[per]!.includes(dow)) continue;
      out.push({
        day: d,
        type: types[k % types.length]!,
        post: client.posts[k % client.posts.length]!,
      });
      k++;
    }
    return out;
  };
  const draw = () => {
    const posts = plan();
    const lead = (new Date(2026, 11, 1).getDay() + 6) % 7;
    let html =
      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        .map((d) => `<span>${d}</span>`)
        .join("") + '<div class="mmfek__day blank"></div>'.repeat(lead);
    let n = 0;
    for (let d = 1; d <= 31; d++) {
      const off = CLOSED[client.id]!.includes(d);
      const ps = posts.filter((p) => p.day === d);
      html += `<div class="mmfek__day${off ? " off" : ""}"><b>${d}</b>${off ? "<small>Closed</small>" : ""}${ps.map((p) => `<div class="mmfek__post" style="--c:${p.type.c};--d:${reduced ? 0 : n++ * 0.035}s"><img src="${fePhoto(p.post.p, 120, P, 120)}" alt=""><span><b>${p.type.name}</b><em>${feEsc(p.post.cap.split(".")[0]!)}</em></span></div>`).join("")}</div>`;
    }
    $("[data-grid]").innerHTML = html;
    // reach: each post reaches base × weight on its day, then half, then a quarter
    const reach = new Array(32).fill(0);
    for (const p of posts)
      [1, 0.5, 0.22].forEach(
        (f, i) =>
          p.day + i <= 31 &&
          (reach[p.day + i] += BASE[client.id]! * p.type.w * f),
      );
    const max = Math.max(...reach, 1);
    const X = (d: number) => ((d - 0.5) / 31) * 700,
      Y = (v: number) => 112 - (v / max) * 100;
    const pts = reach
      .slice(1)
      .map((v, i) => `${X(i + 1).toFixed(1)} ${Y(v).toFixed(1)}`);
    $("[data-svg]").innerHTML =
      `<path d="M${X(1)} 112L${pts.join("L")}L${X(31)} 112Z" style="fill:color-mix(in srgb,var(--mmfe-a) 14%,transparent)"/><path d="M${pts.join("L")}" fill="none" style="stroke:var(--mmfe-a)" stroke-width="2" vector-effect="non-scaling-stroke" pathLength="100" class="mmfek-line"/>`;
    const line = $("[data-svg]").querySelector<SVGPathElement>(".mmfek-line")!;
    if (!reduced)
      line.animate(
        [{ strokeDasharray: "0 100" }, { strokeDasharray: "100 0" }],
        { duration: 1100, easing: "cubic-bezier(.3,.7,.2,1)" },
      );
    const total = Math.round(reach.reduce((a, b) => a + b, 0) / 10) * 10;
    let best = 1;
    reach.forEach((v, i) => i && v > reach[best] && (best = i));
    $("[data-posts]").textContent = String(posts.length);
    $("[data-reach]").textContent = total.toLocaleString("en-GB");
    $("[data-best]").textContent = new Date(2026, 11, best).toLocaleDateString(
      "en-GB",
      { weekday: "short", day: "numeric" },
    );
    $("[data-hours]").textContent = String(Math.round(posts.length * 1.5 + 6));
  };
  const press = (wrap: string, attr: string, v: string) =>
    root
      .querySelectorAll<HTMLElement>(`${wrap} [${attr}]`)
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.getAttribute(attr) === v)),
      );
  $("[data-cl]").addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLElement>("[data-c]");
    if (!b) return;
    client = feClient(b.dataset.c!);
    press("[data-cl]", "data-c", client.id);
    draw();
  });
  $("[data-per]").addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLElement>("[data-n]");
    if (!b) return;
    per = Number(b.dataset.n);
    press("[data-per]", "data-n", String(per));
    draw();
  });
  $("[data-mix]").addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLElement>("[data-t]");
    if (!b) return;
    const id = b.dataset.t!;
    if (mix.has(id) && mix.size > 1) mix.delete(id);
    else mix.add(id);
    root
      .querySelectorAll<HTMLElement>("[data-mix] [data-t]")
      .forEach((x) =>
        x.setAttribute("aria-pressed", String(mix.has(x.dataset.t!))),
      );
    draw();
  });
  draw();
  if (opts.autoplay && !reduced) {
    const seq: (() => void)[] = [
      () => ((per = 5), press("[data-per]", "data-n", "5")),
      () => (
        mix.delete("photo"),
        root
          .querySelector('[data-mix] [data-t="photo"]')!
          .setAttribute("aria-pressed", "false")
      ),
      () => (
        (client = FE_CLIENTS[2]!),
        press("[data-cl]", "data-c", client.id)
      ),
      () => (
        (per = 3),
        press("[data-per]", "data-n", "3"),
        mix.add("photo"),
        root
          .querySelector('[data-mix] [data-t="photo"]')!
          .setAttribute("aria-pressed", "true")
      ),
      () => (
        (client = FE_CLIENTS[0]!),
        (per = 4),
        press("[data-cl]", "data-c", client.id),
        press("[data-per]", "data-n", "4")
      ),
    ];
    let n = 0;
    const next = () =>
      timers.after(3600, () => (seq[n++ % seq.length]!(), draw(), next()));
    next();
  }
  return {
    destroy() {
      timers.clear();
      offNav();
      root.remove();
    },
  };
}

/** Recolor: Feedline components read --feedline-accent / --feedline-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { "--feedline-accent": accent, "--feedline-ink": inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#ffffff";
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L =
    0.2126 * lin(((n >> 16) & 255) / 255) +
    0.7152 * lin(((n >> 8) & 255) / 255) +
    0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#ffffff" : "#ffffff";
}
