/*!
 * Work · Motionmart · Feedline website kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Client feeds, before and after. Pick a client and drag the divider across their profile grid: on the left
 * the grid the month before (clashing filters, shouty promo tiles), on the right the grid now (their own
 * photos, one light, a rhythm). Beside it a phone scrolls their current feed, with what changed and the
 * results, labelled as example figures. No dependencies.
 */

export interface FeedlineWorkOptions {
  dark?: boolean;
  autoplay?: boolean;
  photos?: Record<string, string>;
  client?: string;
  onNavigate?: (page: string) => void;
}
export interface FeedlineWork {
  destroy(): void;
}

const CSS = `
.mmfew__head{padding-block:clamp(12px,2cqi,28px) 0}
.mmfew__head h1{font-size:clamp(40px,5.6cqi,82px)}
.mmfew__tabs{display:flex;gap:6px;flex-wrap:wrap;margin-top:24px}
.mmfew__tabs > button{height:44px;padding:0 18px;border-radius:999px;box-shadow:inset 0 0 0 1.5px var(--mmfe-line);font-size:15px;color:var(--mmfe-soft)}
.mmfew__tabs > button[aria-selected="true"]{background:var(--mmfe-text);color:var(--mmfe-bg);box-shadow:none}
.mmfew__main{display:grid;grid-template-columns:minmax(0,1.25fr) auto;gap:clamp(24px,4cqi,60px);align-items:start;margin-top:26px}
.mmfew__cmp{position:relative;aspect-ratio:1;border-radius:18px;overflow:hidden;background:var(--mmfe-bg2);touch-action:pan-y;user-select:none;cursor:ew-resize}
.mmfew__cmp > div{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
.mmfew__cmp > .new{clip-path:inset(0 0 0 var(--x,50%))}
.mmfew__knob{position:absolute;top:0;bottom:0;left:var(--x,50%);width:3px;margin-left:-1.5px;background:#fff;pointer-events:none;box-shadow:0 0 0 1px rgb(0 0 0/.1)}
.mmfew__knob > b{position:absolute;top:50%;left:50%;display:grid;place-items:center;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:50%;background:var(--mmfe-a);color:var(--mmfe-ink);box-shadow:0 8px 20px -6px rgb(0 0 0/.4)}
.mmfew__lab{position:absolute;top:12px;z-index:2;padding:6px 11px;border-radius:999px;background:rgb(18 17 22/.78);color:#fff;font-size:13px;font-weight:500}
.mmfew__lab.l{left:12px}
.mmfew__lab.r{right:12px}
.mmfew__side{display:grid;justify-items:center;gap:14px;--pw:clamp(240px,22cqi,290px)}
.mmfew__side > small{font-size:13px;color:var(--mmfe-soft)}
@container (max-width:900px){.mmfew__main{grid-template-columns:1fr}}
.mmfew__story{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:clamp(24px,4cqi,64px);margin-top:clamp(30px,3cqi,48px)}
.mmfew__story h2{font-size:clamp(28px,3.4cqi,44px)}
.mmfew__story > div > p{margin-top:10px;color:var(--mmfe-soft)}
.mmfew__did{display:grid;gap:0;border-top:1px solid var(--mmfe-line)}
.mmfew__did > li{display:grid;grid-template-columns:22px 1fr;gap:10px;padding:14px 0;border-bottom:1px solid var(--mmfe-line);font-size:15.5px}
.mmfew__did > li > svg{margin-top:4px;color:var(--mmfe-at)}
.mmfew__res{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:20px}
.mmfew__res > div > b{display:block;font-family:var(--mmfe-num);font-size:clamp(24px,2.4cqi,32px);font-weight:300;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.mmfew__res > div > span{display:block;margin-top:2px;font-size:13.5px;color:var(--mmfe-soft)}
@container (max-width:760px){.mmfew__story{grid-template-columns:1fr}.mmfew__res{grid-template-columns:1fr}}
.mmfew__quote{display:grid;grid-template-columns:72px 1fr;gap:20px;align-items:start;margin-top:clamp(30px,3cqi,48px);padding:clamp(20px,2.6cqi,32px);border-radius:20px;background:var(--mmfe-tint)}
.mmfew__quote > img{width:72px;height:72px;border-radius:50%;object-fit:cover}
.mmfew__quote blockquote{font-size:clamp(19px,1.9cqi,24px);line-height:1.4}
.mmfew__quote figcaption{margin-top:10px;font-size:14px;color:var(--mmfe-soft)}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmfew-css"))
    return;
  const s = document.createElement("style");
  s.id = "mmfew-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}

const DID: Record<string, [string[], [string, string, string]]> = {
  marlow: [
    [
      "Shot the bake at 6:30 every Monday in the window light, so every post shares one light",
      "Dropped the promo tiles; prices and opening times moved to the highlights",
      "Captions tell you what came out of the oven and when, so people come for it",
      "Posts went from seven a week to four, all with the team in them",
    ],
    [
      "lena",
      "Hana Marlow, owner",
      "People walk in holding their phone up to the counter to show us which croissant. That never happened with the sale posts.",
    ],
  ],
  fennel: [
    [
      "A shoot day in the flower field each month, then nothing posted that was not shot there or in the shop",
      "Subscriptions shown as the actual Thursday bunch, with the price in the caption",
      "Comments answered in Mel’s voice within a working day",
      "One colour story per month, chosen from what is in season",
    ],
    [
      "mel",
      "Mel Fennel, florist and owner",
      "I used to spend Sunday evenings making sale graphics. Now I spend them in the field, and the subscriptions sell themselves.",
    ],
  ],
  kiln: [
    [
      "Short clips of the wheel instead of class posters, filmed in the evening class itself",
      "Every class post says the date, the spaces left and the price",
      "Finished pieces shot on the same shelf in the same light",
      "Local hashtags and the Sheffield market dates, so posts reach people nearby",
    ],
    [
      "pl",
      "Priya Lane, potter",
      "The taster classes used to have one or two people. Since October they sell out within a day of the post.",
    ],
  ],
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
export function createFeedlineWork(
  host: HTMLElement,
  opts: FeedlineWorkOptions = {},
): FeedlineWork {
  const P = opts.photos;
  const reduced = feReduced();
  let cur = feClient(opts.client ?? "marlow"),
    pos = 50,
    user = false;
  const root = feRoot("mmfew", "Client work", !!opts.dark);
  injectCss();
  feGridCss();
  root.innerHTML = `
    ${feNav("work")}
    <div class="mmfe__w">
      <section class="mmfew__head"><h1>Their feed before us, and now.</h1><p class="mmfe__lead">Drag the line across the grid. Left: the month before they hired us. Right: the last nine posts.</p>
        <div class="mmfew__tabs" role="tablist" aria-label="Client" data-tabs>${FE_CLIENTS.map((c) => `<button type="button" role="tab" aria-selected="${c === cur}" data-c="${c.id}">${c.name}</button>`).join("")}</div></section>
      <div class="mmfew__main">
        <div class="mmfew__cmp" data-cmp role="slider" tabindex="0" aria-label="Compare the old grid with the new one" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><div class="old" data-old></div><div class="new" data-new></div><span class="mmfew__lab l">Before</span><span class="mmfew__lab r">With Feedline</span><div class="mmfew__knob"><b>${feIcon("drag", 20)}</b></div></div>
        <div class="mmfew__side"><div data-phone></div><small data-since></small></div>
      </div>
      <section class="mmfew__story" aria-live="polite" data-story></section>
      <figure class="mmfew__quote" data-quote></figure>
      <div class="mmfe__sec"></div>
    </div>
    ${feFooter()}`;
  host.appendChild(root);
  const $ = <T extends Element = HTMLElement>(s: string) =>
    root.querySelector(s) as T;
  const timers = feTimers();
  const offNav = feNavWire(root, opts.onNavigate);
  const phone = fePhone($("[data-phone]"), cur, P);
  const fill = () => {
    $("[data-old]").innerHTML = feGrid(cur, "old", P);
    $("[data-new]").innerHTML = feGrid(cur, "new", P);
    $("[data-since]").textContent = `${cur.handle}, with us since ${cur.since}`;
    const [did, [face, who, q]] = DID[cur.id]!;
    $("[data-story]").innerHTML =
      `<div><h2>${cur.name}</h2><p>${cur.kind}. What we changed in the first month:</p></div><div><ul class="mmfew__did">${did.map((d) => `<li>${feIcon("check", 16)}<span>${d}</span></li>`).join("")}</ul><div class="mmfew__res">${cur.result.map(([a, b]) => `<div><b>${b}</b><span>${a}</span></div>`).join("")}</div><p style="margin-top:12px"><span class="mmfe__ex">Example figures</span></p></div>`;
    $("[data-quote]").innerHTML =
      `<img src="${fePhoto(face, 200, P, 200)}" alt=""><div><blockquote>“${q}”</blockquote><figcaption>${who}, ${cur.name}</figcaption></div>`;
    phone.set(cur);
  };
  const setTab = (id: string) => {
    cur = feClient(id);
    root
      .querySelectorAll<HTMLElement>("[data-c]")
      .forEach((b) =>
        b.setAttribute("aria-selected", String(b.dataset.c === id)),
      );
    fill();
  };
  $("[data-tabs]").addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLElement>("[data-c]");
    if (b) ((user = true), setTab(b.dataset.c!));
  });
  const cmp = $("[data-cmp]");
  const setX = (v: number) => {
    pos = Math.max(2, Math.min(98, v));
    cmp.style.setProperty("--x", pos + "%");
    cmp.setAttribute("aria-valuenow", String(Math.round(pos)));
  };
  let drag = false;
  const fromEv = (e: PointerEvent) => {
    const p = fePoint(e, cmp);
    setX((p.x / p.w) * 100);
  };
  cmp.addEventListener(
    "pointerdown",
    (e) => (
      (drag = user = true),
      cmp.setPointerCapture(e.pointerId),
      fromEv(e)
    ),
  );
  cmp.addEventListener("pointermove", (e) => drag && fromEv(e));
  cmp.addEventListener("pointerup", () => (drag = false));
  cmp.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight")
      (e.preventDefault(),
        (user = true),
        setX(pos + (e.key === "ArrowLeft" ? -5 : 5)));
  });
  fill();
  setX(50);
  let stop = () => {};
  if (opts.autoplay && !reduced) {
    let t = 0;
    stop = feLoop(cmp, (dt) => {
      if (user) return;
      t += dt;
      setX(50 + Math.sin(t * 0.7) * 38);
    });
    let n = 0;
    const next = () =>
      timers.after(
        8000,
        () => (user || setTab(FE_CLIENTS[++n % FE_CLIENTS.length]!.id), next()),
      );
    next();
  }
  return {
    destroy() {
      stop();
      timers.clear();
      phone.destroy();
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
