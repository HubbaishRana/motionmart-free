/*!
 * Commissions · Motionmart · Negative website kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Rates and a quote that works itself out: the kind of shoot, film or digital, rolls, finished pictures, the licence and
 * travel. Every figure rolls into place, the frames you will get are drawn as a contact strip with the finished ones
 * circled, and a side sheet holds a date with the deposit worked out.
 */
export interface NegativeCommissionsOptions {
  dark?: boolean;
  autoplay?: boolean;
  photos?: Record<string, string>;
  assets?: string;
  /** The day the calendar counts from (defaults to today). */
  now?: Date;
  onNavigate?: (page: string) => void;
  /** A date was held: the quote, the date and who asked. */
  onHold?: (q: { quote: NegativeQuote; date: string; name: string; email: string }) => void;
}
export interface NegativeQuote {
  kind: string;
  medium: string;
  rolls: number;
  finals: number;
  licence: string;
  travel: string;
  fee: number;
  processing: number;
  extras: number;
  travelCost: number;
  net: number;
  vat: number;
  total: number;
  deposit: number;
}
export interface NegativeCommissions {
  quote(): NegativeQuote;
  destroy(): void;
}

const CSS = `
.mmnzc__top{display:flex;flex-direction:column;gap:18px;padding-block:clamp(36px,5cqi,72px) clamp(24px,3cqi,40px)}
.mmnzc__top > h1{font-size:clamp(40px,5.6cqi,84px)}
.mmnzc__kinds{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,1.4cqi,18px)}
.mmnzc__kind{position:relative;display:flex;flex-direction:column;gap:10px;padding:0 0 18px;background:var(--mmnz-card);box-shadow:var(--mmnz-sh);text-align:left;overflow:hidden;overflow:clip}
.mmnzc__kind > .mmnz__ph{aspect-ratio:4/3}
.mmnzc__kind > b,.mmnzc__kind > span:not(.mmnz__ph),.mmnzc__kind > em{padding-inline:18px}
.mmnzc__kind > b{font:400 22px/1.15 var(--mmnz-head);letter-spacing:-.015em}
.mmnzc__kind > span:not(.mmnz__ph){font-size:14.5px;color:var(--mmnz-soft)}
.mmnzc__kind > em{font:500 15px/1 var(--mmnz-num);font-style:normal;color:var(--mmnz-text)}
.mmnzc__kind[aria-checked="true"]{box-shadow:inset 0 0 0 2px var(--mmnz-a),var(--mmnz-sh)}
.mmnzc__tool{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(24px,4cqi,64px);align-items:start}
.mmnzc__ctl{display:flex;flex-direction:column}
.mmnzc__ctl > div{display:grid;grid-template-columns:150px minmax(0,1fr);gap:12px 18px;align-items:center;padding:18px 0;border-bottom:1px solid var(--mmnz-line)}
.mmnzc__ctl > div:first-child{border-top:1px solid var(--mmnz-line)}
.mmnzc__ctl > div > span:first-child{display:flex;flex-direction:column;gap:2px;font-weight:500}
.mmnzc__ctl > div > span:first-child > small{font-weight:400;font-size:13px;color:var(--mmnz-soft)}
.mmnzc__step{display:inline-flex;align-items:center;gap:0;box-shadow:inset 0 0 0 1px var(--mmnz-line2);border-radius:2px;width:max-content}
.mmnzc__step > button{width:44px;height:42px;display:grid;place-items:center;font-size:20px;transition:background-color .2s}
.mmnzc__step > button:hover{background:var(--mmnz-hover)}
.mmnzc__step > button:active{transform:scale(.94)}
.mmnzc__step > output{min-width:64px;text-align:center;font:400 19px/1 var(--mmnz-num);font-variant-numeric:tabular-nums}
.mmnzc__rcpt{position:sticky;top:20px;display:flex;flex-direction:column;gap:14px;padding:clamp(20px,2.4cqi,30px);background:var(--mmnz-card);box-shadow:var(--mmnz-sh)}
.mmnzc__lines{display:flex;flex-direction:column}
.mmnzc__lines > div{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding:9px 0;border-bottom:1px solid var(--mmnz-line);font-size:14.5px}
.mmnzc__lines > div > span:first-child{color:var(--mmnz-soft);min-width:0}
.mmnzc__lines > div > b{font:400 15.5px/1.15 var(--mmnz-num);font-variant-numeric:tabular-nums;white-space:nowrap}
.mmnzc__tot{display:flex;justify-content:space-between;align-items:baseline;gap:14px}
.mmnzc__tot > b{font:400 clamp(36px,3.8cqi,52px)/1.1 var(--mmnz-num);font-variant-numeric:tabular-nums;letter-spacing:-.03em}
.mmnzc__cells{display:grid;grid-template-columns:repeat(24,minmax(0,1fr));gap:2px;padding:8px;background:var(--mmnz-film)}
.mmnzc__cells > i{display:block;aspect-ratio:1;background:#3b3a37;transition:background-color .3s,box-shadow .3s}
.mmnzc__cells > i.k{background:#d9d6cf;box-shadow:0 0 0 1.5px var(--mmnz-a)}
.mmnzc__cells > i.d{background:#262624}
.mmnzc__acts{display:flex;flex-wrap:wrap;gap:10px}
.mmnzc__acts > *{flex:1}
.mmnzc__cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
.mmnzc__cal > span{font:400 11px/1 var(--mmnz-mono);color:var(--mmnz-mute);text-align:center;padding-bottom:4px}
.mmnzc__cal > button{display:grid;place-items:center;aspect-ratio:1;border-radius:2px;font:400 14px/1 var(--mmnz-num);font-variant-numeric:tabular-nums;box-shadow:inset 0 0 0 1px var(--mmnz-line);transition:background-color .2s,box-shadow .2s}
.mmnzc__cal > button:hover:not([disabled]){box-shadow:inset 0 0 0 1px var(--mmnz-text)}
.mmnzc__cal > button[disabled]{color:var(--mmnz-mute);text-decoration:line-through;box-shadow:none;background:var(--mmnz-hover);cursor:not-allowed}
.mmnzc__cal > button[aria-pressed="true"]{background:var(--mmnz-a);color:var(--mmnz-ink);box-shadow:none}
.mmnzc__mh{display:flex;align-items:center;justify-content:space-between;gap:10px}
.mmnzc__mh > div{display:flex;gap:6px}
.mmnzc__mh button{width:38px;height:38px;border-radius:2px;box-shadow:inset 0 0 0 1px var(--mmnz-line2);display:grid;place-items:center}
.mmnzc__mh button[disabled]{opacity:.35}
.mmnzc__faq{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:clamp(24px,4cqi,64px)}
.mmnzc__sum{display:flex;flex-direction:column;gap:4px;padding:14px;background:var(--mmnz-bg2);font-size:14.5px}
.mmnzc__sum > b{font-weight:500}
@container (max-width:1000px){.mmnzc__faq{grid-template-columns:minmax(0,1fr)}.mmnzc__kinds{grid-template-columns:repeat(2,minmax(0,1fr))}.mmnzc__tool{grid-template-columns:minmax(0,1fr)}.mmnzc__rcpt{position:relative;top:0}}
@container (max-width:560px){.mmnzc__ctl > div{grid-template-columns:minmax(0,1fr)}.mmnzc__kinds{grid-template-columns:minmax(0,1fr)}.mmnzc__kind{display:grid;grid-template-columns:110px minmax(0,1fr);grid-template-rows:auto auto auto;gap:4px 14px;padding:0}.mmnzc__kind > .mmnz__ph{grid-row:1/4;aspect-ratio:1}.mmnzc__kind > b,.mmnzc__kind > span:not(.mmnz__ph),.mmnzc__kind > em{padding:0}.mmnzc__kind > b{padding-top:12px}.mmnzc__cells{grid-template-columns:repeat(16,minmax(0,1fr))}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmnzc-css')) return;
  const s = document.createElement('style');
  s.id = 'mmnzc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

// ---- Negative kit (website chrome: tokens, nav, buttons, fields, photos, footer, film-leader curtain, shared state) ----
// Batch 22 website kit, forked from the Whisker chrome. Contact-sheet black first, a lightbox-white light theme;
// one page = one core; every class starts with mmnz. Fonts: Schibsted Grotesk + DM Mono (SIL OFL), served beside the kit.
const NZ_BASE_CSS = `
.mmnz,.mmnz *,.mmnz *::before,.mmnz *::after{box-sizing:border-box}
.mmnz{--mmnz-a:var(--negative-accent,#e44444);--mmnz-ink:var(--negative-ink,#170707);--gx:clamp(18px,4.4cqi,64px);
position:relative;display:block;width:100%;min-width:0;container-type:inline-size;background:var(--mmnz-bg);color:var(--mmnz-text);font:16px/1.6 var(--mmnz-body);-webkit-font-smoothing:antialiased;overflow:hidden;overflow:clip;isolation:isolate;text-wrap:pretty;-webkit-tap-highlight-color:transparent}
:where(.mmnz) button,:where(.mmnz) a,:where(.mmnz) input,:where(.mmnz) select,:where(.mmnz) textarea{font:inherit;color:inherit}
:where(.mmnz) button{border:0;background:none;padding:0;margin:0;cursor:pointer;text-align:inherit}
:where(.mmnz) a{text-decoration:none}
:where(.mmnz) h1,:where(.mmnz) h2,:where(.mmnz) h3,:where(.mmnz) h4,:where(.mmnz) p,:where(.mmnz) ul,:where(.mmnz) ol,:where(.mmnz) dl,:where(.mmnz) dd,:where(.mmnz) figure,:where(.mmnz) blockquote,:where(.mmnz) fieldset,:where(.mmnz) table{margin:0;padding:0;border:0}
:where(.mmnz) li{list-style:none}
:where(.mmnz) table{border-collapse:collapse;width:100%}
.mmnz img{display:block;max-width:100%}
.mmnz [hidden]{display:none!important}
.mmnz :focus-visible{outline:2px solid var(--mmnz-at);outline-offset:3px;border-radius:2px}
.mmnz :where(h1,h2){font-family:var(--mmnz-head);font-weight:400;letter-spacing:-.035em;line-height:1.02;text-wrap:balance}
.mmnz :where(h1){font-size:clamp(40px,6.2cqi,92px)}
.mmnz :where(h2){font-size:clamp(30px,3.8cqi,52px)}
.mmnz :where(h3){font-family:var(--mmnz-head);font-weight:500;font-size:clamp(18px,1.6cqi,21px);letter-spacing:-.015em;line-height:1.25;text-wrap:balance}
.mmnz__w{width:100%;max-width:1320px;margin:0 auto;padding-inline:var(--gx)}
.mmnz > .mmnz__sec,.mmnz__sec{padding-block:clamp(44px,5.4cqi,80px)}
.mmnz__band{background:var(--mmnz-bg2)}
.mmnz__head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:14px 40px;margin-bottom:clamp(24px,3cqi,40px)}
.mmnz__head > div{display:flex;flex-direction:column;gap:12px;max-width:62ch}
.mmnz__lead{font-size:clamp(16px,1.35cqi,18.5px);color:var(--mmnz-soft);max-width:58ch}
.mmnz__soft{color:var(--mmnz-soft)}
.mmnz__num{font-family:var(--mmnz-mono);font-variant-numeric:tabular-nums}
.mmnz__link{color:var(--mmnz-text)}
/* film edge print: frame numbers and stock code, the kit's small type */
.mmnz__edge{font:400 11.5px/1.2 var(--mmnz-mono);letter-spacing:.06em;color:var(--mmnz-edge);font-variant-numeric:tabular-nums;white-space:nowrap}
/* nav */
.mmnz__nav{position:relative;z-index:20;display:flex;align-items:center;gap:18px;height:68px;border-bottom:1px solid var(--mmnz-line)}
.mmnz__logo{display:flex;align-items:baseline;gap:12px;font-family:var(--mmnz-head);font-size:19px;font-weight:500;letter-spacing:-.02em;white-space:nowrap}
.mmnz__logo > small{font:400 11.5px/1 var(--mmnz-mono);letter-spacing:.06em;color:var(--mmnz-mute)}
.mmnz__links{display:flex;gap:4px;margin-left:auto}
.mmnz__links > a{position:relative;display:inline-flex;align-items:center;height:36px;padding:0 12px;font-size:14.5px;color:var(--mmnz-soft);white-space:nowrap;transition:color .2s}
.mmnz__links > a:hover{color:var(--mmnz-text)}
.mmnz__links > a[aria-current="page"]{color:var(--mmnz-text)}
.mmnz__links > a[aria-current="page"]::after{content:"";position:absolute;left:8px;right:8px;bottom:2px;height:8px;border:2px solid var(--mmnz-a);border-top:0;border-radius:0 0 50% 50%/0 0 100% 100%;transform:rotate(-1.5deg)}
.mmnz__menu{display:none;width:42px;height:42px;border-radius:2px;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px var(--mmnz-line2)}
.mmnz__drawer{position:absolute;left:0;right:0;top:100%;display:none;flex-direction:column;padding:8px var(--gx) 18px;background:var(--mmnz-bg);border-bottom:1px solid var(--mmnz-line)}
.mmnz__drawer.open{display:flex}
.mmnz__drawer > a{padding:13px 0;border-bottom:1px solid var(--mmnz-line);font-size:16px}
.mmnz__drawer > a:last-child{border-bottom:0}
/* buttons */
.mmnz__btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 20px;border-radius:2px;background:var(--mmnz-a);color:var(--mmnz-ink);font-size:15px;font-weight:500;white-space:nowrap;transition:transform .16s cubic-bezier(.3,.7,.4,1),background-color .2s,box-shadow .2s}
.mmnz__btn:hover{background:color-mix(in srgb,var(--mmnz-a) 86%,#fff)}
.mmnz__btn:active{transform:scale(.97)}
.mmnz__btn--line{background:transparent;color:var(--mmnz-text);box-shadow:inset 0 0 0 1px var(--mmnz-line2)}
.mmnz__btn--line:hover{background:var(--mmnz-hover);box-shadow:inset 0 0 0 1px var(--mmnz-text)}
.mmnz__btn--sm{min-height:38px;padding:0 14px;font-size:14px}
.mmnz__btn--wide{width:100%}
.mmnz__btn[disabled]{opacity:.45;pointer-events:none}
.mmnz__btn[hidden]{display:none}
/* photos */
.mmnz__ph{position:relative;display:block;overflow:hidden;background:var(--mmnz-bg2)}
.mmnz__ph > img{width:100%;height:100%;object-fit:cover}
.mmnz .bw > img,.mmnz img.bw{filter:grayscale(1) contrast(1.06)}
/* fields */
.mmnz__f{display:flex;flex-direction:column;gap:6px;min-width:0;font-size:14px;font-weight:500}
.mmnz__f > input,.mmnz__f > select,.mmnz__f > textarea{width:100%;min-height:46px;padding:10px 13px;border-radius:2px;border:1px solid var(--mmnz-line2);background:var(--mmnz-card);font-size:15.5px;font-weight:400;transition:border-color .2s,box-shadow .2s}
.mmnz__f > textarea{min-height:110px;resize:vertical}
.mmnz__f > input:focus,.mmnz__f > select:focus,.mmnz__f > textarea:focus{outline:none;border-color:var(--mmnz-at);box-shadow:0 0 0 3px color-mix(in srgb,var(--mmnz-a) 24%,transparent)}
.mmnz__f > small{font-weight:400;font-size:13px;color:var(--mmnz-soft)}
.mmnz__f.bad > input,.mmnz__f.bad > select,.mmnz__f.bad > textarea{border-color:var(--mmnz-bad)}
.mmnz__f.bad > small{color:var(--mmnz-bad)}
/* radio group made of buttons */
.mmnz__seg{display:inline-flex;flex-wrap:wrap;gap:6px}
.mmnz__seg > button{min-height:40px;padding:0 15px;border-radius:2px;font-size:14.5px;box-shadow:inset 0 0 0 1px var(--mmnz-line2);transition:background-color .2s,color .2s,box-shadow .2s}
.mmnz__seg > button:hover{box-shadow:inset 0 0 0 1px var(--mmnz-text)}
.mmnz__seg > button[aria-checked="true"]{background:var(--mmnz-text);color:var(--mmnz-bg);box-shadow:none}
/* footer: the end of the roll */
.mmnz__foot{padding:clamp(40px,4.6cqi,64px) 0 26px;background:var(--mmnz-foot);color:var(--mmnz-ft);font-size:14.5px}
.mmnz__fbig{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px 40px;padding-bottom:clamp(28px,3.4cqi,48px);margin-bottom:clamp(28px,3.4cqi,44px);border-bottom:1px solid var(--mmnz-fl)}
.mmnz__fbig > a{font:400 clamp(30px,5cqi,68px)/1 var(--mmnz-head);letter-spacing:-.035em;color:var(--mmnz-fh)}
.mmnz__fcols{display:grid;grid-template-columns:minmax(0,1.5fr) repeat(3,minmax(0,1fr));gap:32px}
.mmnz__fcols > div,.mmnz__fcols > nav{display:flex;flex-direction:column;gap:9px;min-width:0}
.mmnz__fcols b{font-weight:500;color:var(--mmnz-fh);margin-bottom:4px}
.mmnz__fcols a{transition:color .2s}
.mmnz__fcols a:hover{color:var(--mmnz-fh)}
.mmnz__fbase{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:40px;padding-top:20px;border-top:1px solid var(--mmnz-fl);font-size:13px}
.mmnz__fbase > span:first-child{margin-right:auto}
/* toast */
.mmnz__toastdock{position:sticky;bottom:0;height:0;z-index:40}
.mmnz__toast{position:absolute;left:50%;bottom:20px;transform:translate(-50%,12px);opacity:0;padding:12px 18px;border-radius:2px;background:var(--mmnz-text);color:var(--mmnz-bg);font-size:14.5px;white-space:nowrap;pointer-events:none;transition:opacity .25s,transform .35s cubic-bezier(.3,.7,.4,1)}
.mmnz__toast.on{opacity:1;transform:translate(-50%,0)}
@container (max-width:1000px){.mmnz__links{display:none}.mmnz__menu{display:inline-flex;margin-left:auto}.mmnz__nav > .mmnz__btn{display:none}}
@container (max-width:760px){.mmnz__fcols{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.mmnz__fcols > div:first-child{grid-column:1/-1}}
@container (max-width:480px){.mmnz__logo > small{display:none}}
@media (prefers-reduced-motion:reduce){.mmnz *,.mmnz *::before,.mmnz *::after{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`;
export function nzInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmnz-css')) return;
  const s = document.createElement('style');
  s.id = 'mmnz-css';
  s.textContent = NZ_BASE_CSS + NZ_THEME_CSS;
  document.head.appendChild(s);
}
/* Fonts: Schibsted Grotesk (titles and text) and DM Mono (edge print, frame numbers, figures). SIL Open Font License 1.1,
   files and licences in /kits/negative/fonts/. Pass `assets` to serve them from your own folder. */
export const NZ_ASSETS = 'https://motionmart.store/kits/negative/';
const NZ_UR = {
  latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+25B6, U+25B8, U+FEFF, U+FFFD',
  'latin-ext': 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF',
};
export function nzFonts(assets?: string) {
  if (typeof document === 'undefined' || document.getElementById('mmnz-fonts')) return;
  const base = (assets ?? NZ_ASSETS).replace(/\/?$/, '/');
  const face = (fam: string, file: string, w: number) => (Object.keys(NZ_UR) as (keyof typeof NZ_UR)[]).map((k) => `@font-face{font-family:"${fam}";font-style:normal;font-weight:${w};font-display:swap;src:url("${base}fonts/${file}-${k}-${w}-normal.woff2") format("woff2");unicode-range:${NZ_UR[k]}}`).join('\n');
  const s = document.createElement('style');
  s.id = 'mmnz-fonts';
  s.textContent = [face('Schibsted Grotesk', 'schibsted-grotesk', 400), face('Schibsted Grotesk', 'schibsted-grotesk', 500), face('DM Mono', 'dm-mono', 400), face('DM Mono', 'dm-mono', 500)].join('\n');
  document.head.appendChild(s);
}
export const nzReduced = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const nzEsc = (s: string) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Money in the kit's currency: whole amounts without pence, others with two places. */
export const nzMoney = (n: number, pence = false) => {
  const v = Math.round(n * 100) / 100;
  const whole = Math.abs(v % 1) < 0.001 && !pence;
  return '£' + v.toLocaleString('en-GB', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 });
};
export function nzTimers() {
  const ts = new Set<ReturnType<typeof setTimeout>>();
  const rs = new Set<number>();
  return {
    after(ms: number, fn: () => void) {
      const t = setTimeout(() => {
        ts.delete(t);
        fn();
      }, ms);
      ts.add(t);
      return t;
    },
    frame(fn: (t: number) => void) {
      const r = requestAnimationFrame((t) => {
        rs.delete(r);
        fn(t);
      });
      rs.add(r);
      return r;
    },
    clear() {
      ts.forEach(clearTimeout);
      rs.forEach(cancelAnimationFrame);
      ts.clear();
      rs.clear();
    },
  };
}
export function nzSrc(photos: Partial<Record<string, string>> | undefined, key: string, w = 1200, h = 0): string {
  const own = photos?.[key];
  if (own) return own;
  const id = (NZ_PHOTOS as Record<string, string>)[key] ?? '';
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}${NZ_FACES.has(key) ? '&crop=faces' : ''}&q=72`;
}
/** An <img> for a photo key; black-and-white series get the `bw` grade (grayscale, a touch of contrast). */
export const nzImg = (photos: Partial<Record<string, string>> | undefined, key: string, w: number, alt: string, eager = false, h = 0) =>
  `<img src="${nzSrc(photos, key, w, h)}" alt="${nzEsc(alt)}"${NZ_BW.has(key) ? ' class="bw"' : ''} ${eager ? '' : 'loading="lazy" '}decoding="async" draggable="false">`;
export function nzRoot(cls: string, label: string, dark?: boolean, assets?: string): HTMLElement {
  nzInjectCss();
  nzFonts(assets);
  const r = document.createElement('div');
  r.className = `mmnz${(dark ?? NZ_DARK) ? ' mmnz--dark' : ''} ${cls}`;
  r.setAttribute('role', 'region');
  r.setAttribute('aria-label', label);
  return r;
}
/** Shared nav behaviour: the menu drawer, and every [data-nav] link runs the film-leader curtain across the page and calls
 *  onNavigate at its midpoint, so the next page (in the store, the whole-site file or your router) opens under it. */
export function nzWire(root: HTMLElement, onNavigate?: (page: string) => void) {
  nzFxCss();
  let dock = root.querySelector<HTMLElement>(':scope > .mmnz__cdock');
  if (!dock) {
    dock = document.createElement('div');
    dock.className = 'mmnz__cdock';
    dock.innerHTML = `<div class="mmnz__curtain" aria-hidden="true"><i></i><em></em><span></span><em></em><i></i></div>`;
    root.prepend(dock);
  }
  const cur = dock.firstElementChild as HTMLElement;
  const ease = 'cubic-bezier(.65,0,.35,1)';
  let timer: ReturnType<typeof setTimeout> | undefined;
  let safety: ReturnType<typeof setTimeout> | undefined;
  const fn = (e: Event) => {
    const t = e.target as Element;
    const m = t.closest<HTMLElement>('[data-act="menu"]');
    if (m && root.contains(m)) {
      const dr = root.querySelector<HTMLElement>('.mmnz__drawer');
      const open = !dr?.classList.contains('open');
      dr?.classList.toggle('open', open);
      m.setAttribute('aria-expanded', String(open));
      return;
    }
    const a = t.closest<HTMLElement>('[data-nav]');
    if (!a || !root.contains(a)) return;
    e.preventDefault();
    const dr = root.querySelector<HTMLElement>('.mmnz__drawer');
    dr?.classList.remove('open');
    root.querySelector('[data-act="menu"]')?.setAttribute('aria-expanded', 'false');
    const page = a.dataset.nav!;
    if (nzReduced() || !e.isTrusted) return onNavigate?.(page);
    const label = NZ_PAGES.find((p) => p[0] === page)?.[1] ?? 'Home';
    const n = Math.max(0, NZ_PAGES.findIndex((p) => p[0] === page)) + 1;
    nzLeader(cur, label, n);
    cur.style.transition = 'none';
    cur.style.transformOrigin = '0 50%';
    cur.style.transform = 'scaleX(0)';
    void cur.offsetWidth;
    cur.style.transition = `transform .34s ${ease}`;
    cur.style.transform = 'scaleX(1)';
    cur.classList.add('on');
    clearTimeout(timer);
    clearTimeout(safety);
    timer = setTimeout(() => {
      nzShared<{ curtain: number; curtainLabel: string; curtainN: number }>({ curtain: Date.now(), curtainLabel: label, curtainN: n });
      onNavigate?.(page);
      // still here (same page, or no router): pull the leader through
      timer = setTimeout(() => root.isConnected && nzLift(cur), 120);
    }, 350);
    // whatever the host does, the leader never stays over the page
    safety = setTimeout(() => root.isConnected && cur.classList.contains('on') && nzLift(cur), 1100);
  };
  root.addEventListener('click', fn);
  return () => {
    clearTimeout(timer);
    clearTimeout(safety);
    root.removeEventListener('click', fn);
  };
}
/** Prints the leader's edge: the page name, and frame numbers along the rebate like a real roll. */
function nzLeader(cur: HTMLElement, label: string, n: number, still = false) {
  // on the way out the page name rises letter by letter on the leader; on arrival it is already there
  const sp = cur.querySelector<HTMLElement>(':scope > span')!;
  if (still) sp.textContent = label;
  else nzLetters(sp, label);
  const [a, b] = cur.querySelectorAll('em');
  a!.textContent = `${n}   ▸ ${n}A   NH-400`;
  b!.textContent = `${n + 1}   ▸ ${n + 1}A`;
  // the leader covers what is visible of the page, inside a scroller too
  const sc = nzScroller(cur.closest<HTMLElement>('.mmnz') ?? cur);
  cur.style.height = `${sc ? sc.clientHeight : window.innerHeight}px`;
}
function nzLift(cur: HTMLElement) {
  cur.style.transition = 'transform .52s cubic-bezier(.65,0,.35,1) .06s';
  cur.style.transformOrigin = '100% 50%';
  cur.style.transform = 'scaleX(0)';
  cur.classList.remove('on');
}
/** Every page calls this once mounted: pulls the leader off if we arrived through one, and raises the hero lines. */
export function nzEnter(root: HTMLElement) {
  nzFxCss();
  const s = nzShared<{ curtain: number; curtainLabel: string; curtainN: number }>();
  const cur = root.querySelector<HTMLElement>(':scope > .mmnz__cdock > .mmnz__curtain');
  if (cur && s.curtain && Date.now() - s.curtain < 1600 && !nzReduced()) {
    nzLeader(cur, s.curtainLabel ?? '', s.curtainN ?? 1, true);
    cur.style.transition = 'none';
    cur.style.transformOrigin = '100% 50%';
    cur.style.transform = 'scaleX(1)';
    cur.classList.add('on');
    nzShared({ curtain: 0 });
    requestAnimationFrame(() => requestAnimationFrame(() => nzLift(cur)));
    setTimeout(() => root.classList.add('mmnz__rise'), 260);
  } else requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('mmnz__rise')));
}
/** A radio group made of buttons: roving tabindex, arrow keys, aria-checked. Returns a setter. */
export function nzRadio(group: HTMLElement, onPick: (value: string, byUser: boolean) => void) {
  const btns = () => [...group.querySelectorAll<HTMLButtonElement>(':scope > button')];
  group.setAttribute('role', 'radiogroup');
  for (const b of btns()) {
    b.setAttribute('role', 'radio');
    if (!b.hasAttribute('aria-checked')) b.setAttribute('aria-checked', 'false');
  }
  const set = (v: string, byUser = false, focus = false) => {
    for (const b of btns()) {
      const on = b.dataset.v === v;
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    }
    onPick(v, byUser);
  };
  group.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button[data-v]');
    if (b && group.contains(b) && !b.disabled) set(b.dataset.v!, true);
  });
  group.addEventListener('keydown', (e) => {
    const k = e.key;
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(k)) return;
    e.preventDefault();
    const list = btns().filter((b) => !b.disabled);
    const i = list.findIndex((b) => b.getAttribute('aria-checked') === 'true');
    const n = k === 'Home' ? 0 : k === 'End' ? list.length - 1 : (i + (k === 'ArrowRight' || k === 'ArrowDown' ? 1 : -1) + list.length) % list.length;
    set(list[n]!.dataset.v!, true, true);
  });
  return set;
}
export function nzToast(root: HTMLElement) {
  let dock = root.querySelector<HTMLElement>('.mmnz__toastdock');
  if (!dock) {
    dock = document.createElement('div');
    dock.className = 'mmnz__toastdock';
    dock.innerHTML = '<div class="mmnz__toast" role="status" aria-live="polite"></div>';
    root.appendChild(dock);
  }
  const el = dock.firstElementChild as HTMLElement;
  let t: ReturnType<typeof setTimeout> | undefined;
  return (msg: string) => {
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(t);
    t = setTimeout(() => el.classList.remove('on'), 2600);
  };
}
/** Values shared between pages of the kit (the store keeps pages apart, so they meet here). */
export function nzShared<T extends object>(patch?: Partial<T>): Partial<T> {
  const g = globalThis as unknown as Record<string, Partial<T>>;
  const k = '__mmnzShared';
  g[k] = { ...(g[k] ?? {}), ...(patch ?? {}) };
  return g[k]!;
}
/** Stops a demo loop on the visitor's first pointer or key inside the root. */
export function nzOnFirstTouch(root: HTMLElement, fn: () => void) {
  const h = (e: Event) => {
    if (!e.isTrusted) return;
    fn();
    root.removeEventListener('pointerdown', h);
    root.removeEventListener('keydown', h);
  };
  root.addEventListener('pointerdown', h);
  root.addEventListener('keydown', h);
  return () => {
    root.removeEventListener('pointerdown', h);
    root.removeEventListener('keydown', h);
  };
}
/** The element that scrolls this page: the nearest overflow-y auto/scroll ancestor, else the window. */
export function nzScroller(el: HTMLElement): HTMLElement | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p;
  }
  return null;
}
/** Scrolls only the page's own scroller so el sits `pad` px below its top (never scrollIntoView, ui-qa §1). */
export function nzScrollTo(el: HTMLElement, pad = 16) {
  const sc = nzScroller(el);
  const behavior: ScrollBehavior = nzReduced() ? 'auto' : 'smooth';
  if (sc) {
    const k = sc.getBoundingClientRect().height / sc.clientHeight || 1;
    sc.scrollTo({ top: sc.scrollTop + (el.getBoundingClientRect().top - sc.getBoundingClientRect().top) / k - pad, behavior });
  } else window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - pad, behavior });
}
/** FLIP: call before a layout change, then call the returned function after it; boxes glide to their new place. */
export function nzFlip(els: HTMLElement[]) {
  const first = new Map(els.map((e) => [e, e.getBoundingClientRect()]));
  return () => {
    if (nzReduced()) return;
    for (const e of els) {
      const a = first.get(e)!;
      if (e.hidden || !a.width) continue;
      const b = e.getBoundingClientRect();
      const dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
      e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  };
}
/* ---- the premium layer (pro-website skill): curtain, rising lines, rolling digits, links, magnet, reveals, preview, tilt ---- */
const NZ_FX_CSS = `
.mmnz__cdock{position:sticky;top:0;height:0;z-index:90;pointer-events:none}
.mmnz__curtain{position:absolute;left:0;top:0;width:100%;height:100vh;max-height:1400px;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;background:#070707;color:#d8d6d0;transform:scaleX(0);transform-origin:0 50%}
.mmnz__curtain > i{display:block;height:44px;background:repeating-linear-gradient(90deg,transparent 0 18px,#34322e 18px 32px);-webkit-mask:linear-gradient(#000,#000) center/100% 16px no-repeat;mask:linear-gradient(#000,#000) center/100% 16px no-repeat}
.mmnz__curtain > span{align-self:center;margin-block:auto;font:400 clamp(30px,5cqi,64px)/1 var(--mmnz-head);letter-spacing:-.035em;color:#efefed}
.mmnz__curtain > em{align-self:flex-start;margin:2px 0;padding-inline:var(--gx);font:400 12px/1 var(--mmnz-mono);letter-spacing:.1em;font-style:normal;color:#b9a27a;white-space:pre}
.mmnz__curtain > em:nth-of-type(2){align-self:flex-end}
.mmnz__curtain > *{opacity:0;transition:opacity .18s}
.mmnz__curtain.on > *{opacity:1;transition-delay:.16s}
.mmnz__ln{display:block;overflow:clip;padding-bottom:.06em;margin-bottom:-.06em}
.mmnz__ln > span{display:block;transform:translateY(105%);transition:transform .9s cubic-bezier(.16,1,.3,1)}
.mmnz__rise .mmnz__ln > span{transform:none}
.mmnz__roll{display:inline-flex;align-items:baseline;font-variant-numeric:tabular-nums;white-space:nowrap}
.mmnz .mmnz__roll > .mmnz__rd{display:inline-block;height:1.15em;line-height:1.15em;overflow:hidden;vertical-align:baseline}
.mmnz .mmnz__roll > .mmnz__rd > span{display:flex;flex-direction:column;transition:transform .7s cubic-bezier(.16,1,.3,1)}
.mmnz .mmnz__roll > .mmnz__rd > span > span{display:block;height:1.15em;line-height:1.15em}
.mmnz .mmnz__roll > .mmnz__rc{line-height:1.15em}
.mmnz .mmnz__link{text-decoration:none;background:linear-gradient(currentColor,currentColor) 0 100%/0 1.5px no-repeat,linear-gradient(var(--mmnz-line2),var(--mmnz-line2)) 0 100%/100% 1px no-repeat;padding-bottom:2px;transition:background-size .38s cubic-bezier(.16,1,.3,1)}
.mmnz .mmnz__link:hover,.mmnz .mmnz__link:focus-visible{background-size:100% 1.5px,100% 1px}
.mmnz__mag{transition:transform .35s cubic-bezier(.16,1,.3,1),background-color .2s,box-shadow .2s}
.mmnz__mask{overflow:hidden}
.mmnz__mask > img{clip-path:inset(100% 0 0 0);transform:scale(1.08);transition:clip-path 1s cubic-bezier(.16,1,.3,1),transform 1.4s cubic-bezier(.16,1,.3,1)}
.mmnz__mask.in > img{clip-path:inset(0 0 0 0);transform:none}
.mmnz__pv{position:absolute;left:0;top:0;z-index:30;width:260px;aspect-ratio:4/5;border-radius:2px;overflow:hidden;pointer-events:none;opacity:0;transform:translate3d(0,0,0) scale(.9);transition:opacity .25s,scale .3s;box-shadow:var(--mmnz-sh)}
.mmnz__pv.on{opacity:1;scale:1}
.mmnz__pv > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.mmnz__tilt{transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .5s cubic-bezier(.16,1,.3,1)}
.mmnz__tilt.live{transition:transform .12s linear}
.mmnz__tilt > .mmnz__band{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;background:linear-gradient(105deg,transparent calc(var(--hx,50%) - 18%),rgb(255 255 255/.22) var(--hx,50%),transparent calc(var(--hx,50%) + 18%));transition:opacity .3s}
.mmnz__tilt.live > .mmnz__band{opacity:1}
.mmnz__mq{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.mmnz__mq > div{display:flex;width:max-content;animation:mmnz-mq 48s linear infinite}
.mmnz__mq:hover > div{animation-play-state:paused}
@keyframes mmnz-mq{to{transform:translateX(-50%)}}
@media (hover:none){.mmnz__pv{display:none}}
@media (prefers-reduced-motion:reduce){.mmnz__ln > span{transform:none}.mmnz__mask > img{clip-path:none;transform:none}.mmnz__mq > div{animation:none}.mmnz__tilt{transform:none}}
`;
/** Adds the premium-layer CSS once (into the kit's own style element, so there is one style id per kit). */
export function nzFxCss() {
  const st = typeof document !== 'undefined' ? document.getElementById('mmnz-css') : null;
  if (st && !st.dataset.fx) {
    st.dataset.fx = '1';
    st.textContent += NZ_FX_CSS;
  }
}
/** A headline whose lines rise from a mask, one after another. */
export const nzLines = (lines: string[]) => lines.map((l, i) => `<span class="mmnz__ln"><span style="transition-delay:${120 + i * 80}ms">${l}</span></span>`).join('');
/** Rolling digits: digits roll in columns, everything else is plain text. Whole numbers roll; pence stay plain. */
export function nzRoll(el: HTMLElement, text: string) {
  const chars = [...text];
  const shape = chars.map((c) => (/\d/.test(c) ? 'd' : c)).join('');
  if (el.dataset.shape !== shape) {
    el.dataset.shape = shape;
    el.classList.add('mmnz__roll');
    el.innerHTML = chars.map((c) => (/\d/.test(c) ? `<span class="mmnz__rd" aria-hidden="true"><span>${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>` : `<span class="mmnz__rc" aria-hidden="true">${c === ' ' ? '&nbsp;' : nzEsc(c)}</span>`)).join('') + `<span class="mmnz__sr">${nzEsc(text)}</span>`;
    const sr = el.querySelector<HTMLElement>('.mmnz__sr')!;
    sr.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
    el.style.position = el.style.position || 'relative';
  }
  const cols = el.querySelectorAll<HTMLElement>('.mmnz__rd > span');
  let i = 0;
  for (const c of chars) if (/\d/.test(c)) cols[i++]!.style.transform = `translateY(-${+c * 10}%)`;
  el.querySelector('.mmnz__sr')!.textContent = text;
}
/** Money that rolls: pounds roll, pence are plain text (ui-qa §1). */
export function nzRollMoney(el: HTMLElement, n: number, pence = false) {
  const s = nzMoney(n, pence);
  const [w, p] = s.split('.');
  let pe = el.querySelector<HTMLElement>(':scope > .mmnz__pp');
  let we = el.querySelector<HTMLElement>(':scope > .mmnz__pw');
  if (!we) {
    el.innerHTML = '<span class="mmnz__pw"></span><span class="mmnz__pp"></span>';
    we = el.querySelector<HTMLElement>('.mmnz__pw')!;
    pe = el.querySelector<HTMLElement>('.mmnz__pp')!;
  }
  nzRoll(we, w!);
  pe!.textContent = p ? `.${p}` : '';
}
/** The main button leans toward the pointer. */
export function nzMagnet(el: HTMLElement | null) {
  if (!el || nzReduced()) return () => {};
  el.classList.add('mmnz__mag');
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const k = r.width / el.offsetWidth || 1;
    const x = ((e.clientX - r.left) / r.width - 0.5) * 10, y = ((e.clientY - r.top) / r.height - 0.5) * 8;
    el.style.transform = `translate(${(x / k).toFixed(1)}px,${(y / k).toFixed(1)}px)`;
  };
  const out = () => (el.style.transform = '');
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', out);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', out);
  };
}
/** Photos open from a line as they enter (at most three per page: a reveal, ai-tells #19). */
export function nzMasks(els: HTMLElement[]) {
  els.slice(0, 3).forEach((e) => e.classList.add('mmnz__mask'));
  if (nzReduced() || typeof IntersectionObserver === 'undefined') {
    els.forEach((e) => e.classList.add('in'));
    return () => {};
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.2 });
  els.slice(0, 3).forEach((e) => io.observe(e));
  return () => io.disconnect();
}
/** Hover a row and its photo follows the pointer on a spring (lists of people, services). */
export function nzPreview(list: HTMLElement, rowSel: string, src: (row: HTMLElement) => string | null) {
  if (nzReduced()) return () => {};
  list.style.position = 'relative';
  const fig = document.createElement('figure');
  fig.className = 'mmnz__pv';
  fig.setAttribute('aria-hidden', 'true');
  list.appendChild(fig);
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0, shown = '';
  const tick = () => {
    x += (tx - x) * 0.16;
    y += (ty - y) * 0.16;
    fig.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const row = (e.target as Element).closest<HTMLElement>(rowSel);
    const s = row && list.contains(row) ? src(row) : null;
    if (!s) return fig.classList.remove('on');
    if (s !== shown) {
      shown = s;
      fig.innerHTML = `<img src="${s}" alt="" decoding="async">`;
    }
    const r = list.getBoundingClientRect();
    const k = r.width / list.offsetWidth || 1;
    tx = (e.clientX - r.left) / k + 24;
    ty = (e.clientY - r.top) / k - 150;
    if (!fig.classList.contains('on')) {
      x = tx;
      y = ty;
    }
    fig.classList.add('on');
    if (!raf) raf = requestAnimationFrame(tick);
  };
  const out = () => fig.classList.remove('on');
  list.addEventListener('pointermove', move);
  list.addEventListener('pointerleave', out);
  return () => {
    cancelAnimationFrame(raf);
    list.removeEventListener('pointermove', move);
    list.removeEventListener('pointerleave', out);
    fig.remove();
  };
}
/** A card tilts toward the pointer with a moving highlight band (not a glow). */
export function nzTilt(el: HTMLElement, max = 5) {
  if (nzReduced()) return () => {};
  el.classList.add('mmnz__tilt');
  if (!el.querySelector(':scope > .mmnz__band')) el.insertAdjacentHTML('beforeend', '<i class="mmnz__band" aria-hidden="true"></i>');
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.classList.add('live');
    el.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - py) * 2 * max * 0.7).toFixed(2)}deg`);
    el.style.setProperty('--hx', `${(px * 100).toFixed(1)}%`);
  };
  const out = () => {
    el.classList.remove('live');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', out);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', out);
  };
}
/** Progress (0..1) of a tall runway through its scroller's viewport, from rects (works in the store frame). */
export function nzProgress(runway: HTMLElement) {
  const sc = nzScroller(runway);
  const vh = sc ? sc.getBoundingClientRect().height : window.innerHeight;
  const top = sc ? sc.getBoundingClientRect().top : 0;
  const r = runway.getBoundingClientRect();
  const span = r.height - vh;
  return span <= 0 ? 0 : Math.min(1, Math.max(0, (top - r.top) / span));
}
/** Runs fn every frame while el is on screen (for pinned stories, parallax and stacks). */
export function nzWhileSeen(el: HTMLElement, fn: () => void) {
  let raf = 0, on = false;
  const loop = () => {
    fn();
    raf = on ? requestAnimationFrame(loop) : 0;
  };
  if (typeof IntersectionObserver === 'undefined') {
    fn();
    return () => {};
  }
  const io = new IntersectionObserver((es) => {
    on = es.some((e) => e.isIntersecting);
    if (on && !raf) raf = requestAnimationFrame(loop);
  });
  io.observe(el);
  return () => {
    on = false;
    io.disconnect();
    cancelAnimationFrame(raf);
  };
}
const NZ_DARK = true;
// Negative: the portfolio of Noor Halden, a documentary and portrait photographer in Glasgow (made up).
// Art direction: the contact sheet. Film-rebate black, edge print and frame numbers as the small type, a china-marker red
// for every mark a photographer makes on a sheet (circle, cross, crop), and a loupe.
// Signature: the loupe over a contact sheet. Move it over the frames and the frame under it magnifies; choose a frame and
// the china marker circles it, then the frame opens full size from its place on the sheet.
const NZ_THEME_CSS = `
.mmnz{--mmnz-bg:#f5f6f7;--mmnz-bg2:#e9ebee;--mmnz-card:#ffffff;--mmnz-text:#121314;--mmnz-soft:#4e5157;--mmnz-mute:#6a6d74;--mmnz-line:rgb(18 19 20/.12);--mmnz-line2:rgb(18 19 20/.26);--mmnz-hover:rgb(18 19 20/.05);--mmnz-at:color-mix(in srgb,var(--mmnz-a) 78%,#000);--mmnz-film:#0a0a0a;--mmnz-edge:#a8a49b;--mmnz-bad:#b3261e;--mmnz-ok:#2b6b3f;--mmnz-sh:0 1px 2px rgb(18 19 20/.08),0 24px 44px -26px rgb(18 19 20/.42);--mmnz-foot:#0b0b0a;--mmnz-ft:#a29f99;--mmnz-fh:#eeeeec;--mmnz-fl:rgb(255 255 255/.12);--mmnz-head:"Schibsted Grotesk","Segoe UI Variable Display","SF Pro Display",system-ui,sans-serif;--mmnz-body:"Schibsted Grotesk","Segoe UI",system-ui,sans-serif;--mmnz-mono:"DM Mono",ui-monospace,"SF Mono","Cascadia Mono",Menlo,Consolas,monospace;--mmnz-num:var(--mmnz-head);color-scheme:light}
.mmnz.mmnz--dark{--mmnz-bg:#0b0b0a;--mmnz-bg2:#131312;--mmnz-card:#181817;--mmnz-text:#edece8;--mmnz-soft:#a7a59f;--mmnz-mute:#85837d;--mmnz-line:rgb(237 236 232/.1);--mmnz-line2:rgb(237 236 232/.22);--mmnz-hover:rgb(237 236 232/.06);--mmnz-at:color-mix(in srgb,var(--mmnz-a) 84%,#fff);--mmnz-film:#050505;color-scheme:dark;--mmnz-bad:#ff8a7a;--mmnz-ok:#86cf9a;--mmnz-sh:0 0 0 1px rgb(237 236 232/.08),0 30px 60px -30px rgb(0 0 0/.8);--mmnz-foot:#050505}
/* the film rebate as a rule between sections: frame numbers and the stock code */
.mmnz__rebate{display:flex;align-items:center;gap:18px;height:26px;padding-inline:var(--gx);background:var(--mmnz-film);overflow:hidden}
.mmnz__rebate > span{font:400 11px/1 var(--mmnz-mono);letter-spacing:.08em;color:var(--mmnz-edge);white-space:nowrap;flex:none}
.mmnz__rebate > i{flex:none;width:9px;height:9px;border-radius:1.5px;background:var(--mmnz-bg)}
/* the contact sheet */
.mmnz__sheet{position:relative;padding:clamp(14px,2.2cqi,28px);background:var(--mmnz-film);touch-action:pan-y;user-select:none;-webkit-user-select:none}
.mmnz__strips{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(8px,1.4cqi,18px)}
.mmnz__strip{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 6px;padding:6px 0 6px 6px;background:#000;box-shadow:inset 0 0 0 1px rgb(255 255 255/.05)}
.mmnz__strip > .mmnz__frames{display:flex;flex-direction:column;gap:clamp(5px,.8cqi,10px)}
.mmnz__strip > .mmnz__ep{display:flex;flex-direction:row;justify-content:space-between;align-items:center;padding:4px 0;writing-mode:vertical-rl;font:400 clamp(8px,.78cqi,10.5px)/1 var(--mmnz-mono);letter-spacing:.12em;color:var(--mmnz-edge);white-space:nowrap;opacity:.88}
.mmnz__fr{position:relative;display:block;width:100%;aspect-ratio:1;padding:0;background:#111;cursor:zoom-in;outline-offset:4px}
.mmnz__fr > img{width:100%;height:100%;object-fit:cover}
.mmnz__fr > .mmnz__fn{position:absolute;left:-1px;bottom:-1px;padding:2px 4px;font:400 clamp(8px,.74cqi,10px)/1 var(--mmnz-mono);color:var(--mmnz-edge);background:#000;letter-spacing:.06em}
.mmnz__marks{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.mmnz__marks path{fill:none;stroke:var(--mmnz-a);stroke-linecap:round;stroke-linejoin:round}
.mmnz__marks path.w{stroke-width:3.4}
.mmnz__marks path.t{stroke-width:1.3;opacity:.55}
.mmnz__marks path.draw{transition:stroke-dashoffset .42s cubic-bezier(.45,0,.2,1)}
/* the loupe: a black barrel seen from above, the sheet magnified inside it */
.mmnz__loupe{position:absolute;left:0;top:0;z-index:5;width:var(--ls,200px);height:var(--ls,200px);margin:calc(var(--ls,200px) / -2) 0 0 calc(var(--ls,200px) / -2);border-radius:50%;pointer-events:none;opacity:0;transition:opacity .25s;background:radial-gradient(circle at 50% 50%,#1b1b1a 62%,#2c2b29 66%,#121211 70%,#0a0a0a 100%);box-shadow:0 22px 34px -10px rgb(0 0 0/.7),0 6px 10px rgb(0 0 0/.45),inset 0 1px 0 rgb(255 255 255/.14)}
.mmnz__loupe.on{opacity:1}
.mmnz__lens{position:absolute;inset:12px;border-radius:50%;overflow:hidden;background:#000}
.mmnz__lens > .mmnz__strips{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}
.mmnz__lens::after{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 0 1px rgb(255 255 255/.1),inset 0 0 22px 6px rgb(0 0 0/.55);background:linear-gradient(140deg,rgb(255 255 255/.13),rgb(255 255 255/0) 30%)}
.mmnz__lens .mmnz__fr{cursor:inherit}
.mmnz__sheetcap{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 18px;margin-top:12px}
/* the full frame, opened from the sheet */
.mmnz__vdock{position:sticky;top:0;height:0;z-index:80}
.mmnz__viewer{position:absolute;left:0;top:0;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(250px,320px);gap:clamp(18px,3cqi,44px);align-items:center;padding:clamp(16px,3cqi,44px) var(--gx);background:#050505;color:#edece8;opacity:0;pointer-events:none;transition:opacity .3s}
.mmnz__viewer.on{opacity:1;pointer-events:auto}
.mmnz__vimg{position:relative;justify-self:center;height:100%;max-height:100%;aspect-ratio:1;max-width:100%;background:#000}
.mmnz__vimg > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:0 0}
.mmnz__vside{display:flex;flex-direction:column;gap:14px;min-width:0}
.mmnz__vside h2{font-size:clamp(24px,2.4cqi,34px);color:#f3f2ee}
.mmnz__vside dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px 16px;font-size:14.5px;border-top:1px solid rgb(255 255 255/.14);padding-top:14px}
.mmnz__vside dt{font:400 12px/1.6 var(--mmnz-mono);color:#8e8b85;letter-spacing:.04em}
.mmnz__vside dd{color:#d9d7d1}
.mmnz__vbar{display:flex;flex-wrap:wrap;gap:8px}
.mmnz__vbar > button{min-height:42px;padding:0 14px;border-radius:2px;font-size:14px;box-shadow:inset 0 0 0 1px rgb(255 255 255/.24);transition:background-color .2s,box-shadow .2s}
.mmnz__vbar > button:hover{background:rgb(255 255 255/.07);box-shadow:inset 0 0 0 1px rgb(255 255 255/.6)}
.mmnz__vbar > button[aria-pressed="true"]{box-shadow:inset 0 0 0 2px var(--mmnz-a)}
.mmnz__vx{position:absolute;right:var(--gx);top:14px;z-index:2;width:44px;height:44px;display:grid;place-items:center;border-radius:2px;color:#edece8;box-shadow:inset 0 0 0 1px rgb(255 255 255/.24)}
.mmnz__vx:hover{box-shadow:inset 0 0 0 1px rgb(255 255 255/.7)}
/* accordion with height */
.mmnz__acc{border-top:1px solid var(--mmnz-line)}
.mmnz__acc > div{border-bottom:1px solid var(--mmnz-line)}
.mmnz__acc button{display:flex;width:100%;align-items:center;justify-content:space-between;gap:16px;padding:18px 0;font-size:17px;font-weight:500;text-align:left}
.mmnz__acc button > svg{flex:none;transition:transform .3s cubic-bezier(.16,1,.3,1)}
.mmnz__acc button[aria-expanded="true"] > svg{transform:rotate(45deg)}
.mmnz__acc button + div{display:grid;grid-template-rows:0fr;transition:grid-template-rows .38s cubic-bezier(.16,1,.3,1)}
.mmnz__acc button[aria-expanded="true"] + div{grid-template-rows:1fr}
.mmnz__acc button + div > p{overflow:hidden;color:var(--mmnz-soft);max-width:66ch}
.mmnz__acc button[aria-expanded="true"] + div > p{padding-bottom:18px}
/* a side sheet for booking */
.mmnz__sdock{position:sticky;top:0;height:0;z-index:70}
.mmnz__scrim{position:absolute;left:0;top:0;width:100%;background:rgb(0 0 0/.32);opacity:0;pointer-events:none;transition:opacity .3s}
.mmnz__side{position:absolute;right:0;top:0;width:min(460px,100%);overflow:auto;padding:clamp(20px,2.6cqi,32px);background:var(--mmnz-bg);border-left:1px solid var(--mmnz-line);transform:translateX(102%);transition:transform .42s cubic-bezier(.16,1,.3,1);display:flex;flex-direction:column;gap:18px}
.mmnz__side:focus{outline:none}
/* per-letter masked type: letters rise out of their word, at most six steps of stagger */
.mmnz__lt{display:inline}
.mmnz__lw{display:inline-block;overflow:clip;vertical-align:bottom;padding-bottom:.1em;margin-bottom:-.1em}
.mmnz__lw > span{display:inline-block;transform:translateY(108%);transition:transform .62s cubic-bezier(.16,1,.3,1)}
.mmnz__lt.in .mmnz__lw > span{transform:none}
@media (prefers-reduced-motion:reduce){.mmnz__lw > span{transform:none;transition:none}}
.mmnz__sdock.on > .mmnz__scrim{opacity:1;pointer-events:auto}
.mmnz__sdock.on > .mmnz__side{transform:none}
/* small rows and tags */
.mmnz__rows{display:flex;flex-direction:column;border-top:1px solid var(--mmnz-line)}
.mmnz__rows > :where(li){display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 24px;align-items:baseline;padding:16px 0;border-bottom:1px solid var(--mmnz-line)}
.mmnz__tag{display:inline-flex;align-items:center;min-height:22px;padding:0 7px;border-radius:2px;box-shadow:inset 0 0 0 1px var(--mmnz-line2);font:400 11.5px/1 var(--mmnz-mono);letter-spacing:.04em;color:var(--mmnz-soft);white-space:nowrap}
@container (max-width:900px){.mmnz__viewer{grid-template-columns:minmax(0,1fr);align-content:start;overflow:auto}.mmnz__vimg{height:auto;width:100%;max-width:560px}.mmnz__vside{padding-bottom:20px}}
@container (max-width:560px){.mmnz__strips{gap:6px}.mmnz__strip{padding:4px 0 4px 4px;gap:0 3px}.mmnz__fr > .mmnz__fn{display:none}.mmnz__rebate{gap:12px}}
`;
export const NZ_PHOTOS = {
  ferry: '1785684404377-62713e1ea9a0',
  board: '1759888107470-00fc72a15dbf',
  deck: '1759888107269-76eada4bd332',
  wake: '1759888107327-94c0952ab158',
  mist: '1762695526768-541d45b7efa6',
  pier: '1533404534591-c466dbe67f4a',
  harbour: '1702411206191-965b4633cf2a',
  portree: '1790370486998-ca9084fdd62c',
  shore: '1781626584774-9a5a22f327a2',
  dusk: '1781626584804-9583a0f96a49',
  croft: '1593373692001-a0f8fc8d8035',
  dunes: '1634487474562-941d085053c6',
  light: '1720885409238-5ab2a47b1274',
  welder: '1758574697274-ebbbd08ec0d9',
  prop: '1737391726794-45f1bcd7c6a2',
  vest: '1681812508281-7589b75b2e46',
  mesh: '1664902286834-c9c7b9895a6b',
  pole: '1690473768476-44b5cebb7d80',
  plans: '1759272548449-7b689a81c8fb',
  load: '1785671366896-8aeeeac2554d',
  dock: '1775379995812-c69504f45293',
  rain: '1644667266034-cc214e69d38f',
  stair: '1582757557282-c206146b6e3e',
  umbrella: '1580941675434-e950d3d8a341',
  windows: '1693515141360-5680563cbf7f',
  booth: '1693515141333-51a23009fa12',
  bench: '1693515141377-2e06879e119d',
  smile: '1672054054164-b3764997e419',
  elder: '1707581596812-10018cfc9fa0',
  cap: '1526230097950-5bb7398ce4ba',
  hat: '1592620839827-aa8310a33e81',
  smoker: '1698180686671-69e808c9ac4b',
  boatman: '1581414203366-5ab19517e4ff',
  rope: '1635048831405-daec7c3753d9',
  boats: '1636552202144-41ebb3d04c11',
  noor: '1628657485319-5865d0f2791d',
  darkroom: '1698899114629-16b156bfba04',
  sitter: '1684607776189-24a70a10a804',
};
export type NZKey = keyof typeof NZ_PHOTOS;
export const NZ_FACES = new Set<string>(['sitter']);
/** Photos from black-and-white rolls: shown with the same grade everywhere. */
export const NZ_BW = new Set<string>(['welder', 'prop', 'vest', 'mesh', 'pole', 'plans', 'load', 'dock', 'smile', 'elder', 'cap', 'hat', 'smoker', 'boatman', 'rope', 'boats', 'noor']);
export const NZ_ME = {
  name: 'Noor Halden',
  role: 'Photographer, Glasgow',
  street: 'Studio 6, 18 Dunmorrow Lane',
  town: 'Glasgow',
  postcode: 'G3 8LF',
  phone: '0141 496 0732',
  email: 'studio@noorhalden.example',
  since: 2014,
};
export const nzTel = (n: string) => `tel:${n.replace(/\s/g, '')}`;
export const NZ_PAGES: [string, string][] = [
  ['work', 'Work'],
  ['series', 'Last sailing'],
  ['about', 'About'],
  ['commissions', 'Commissions'],
  ['contact', 'Contact'],
];
/* ---- the work: series, rolls and frames ---- */
export interface NZFrame {
  key: NZKey;
  title: string;
  place: string;
  date: string;
  exp: string;
}
export interface NZSeries {
  id: string;
  title: string;
  year: string;
  place: string;
  format: string;
  kind: 'personal' | 'editorial' | 'commission';
  tone: 'colour' | 'bw';
  client?: string;
  roll: number;
  stock: string;
  intro: string;
  frames: NZFrame[];
}
const nzF = (key: NZKey, title: string, place: string, date: string, exp: string): NZFrame => ({ key, title, place, date, exp });
export const NZ_SERIES: NZSeries[] = [
  {
    id: 'last-sailing', title: 'Last sailing', year: '2025', place: 'Islay, Mull and Skye', format: '120 colour negative', kind: 'personal', tone: 'colour', roll: 41, stock: 'C-400',
    intro: 'The last ferry of the day, once a week for a winter. The crews, the people who travel after dark, and the islands arriving out of the weather.',
    frames: [
      nzF('ferry', 'The afternoon boat clears the point', 'Sound of Islay', '14 Jan 2025', '1/250 at f/8'),
      nzF('board', 'Boarding the last sailing', 'Kennacraig', '14 Jan 2025', '1/30 at f/2.8'),
      nzF('deck', 'A forecast checked twice', 'Upper deck, Port Askaig crossing', '14 Jan 2025', '1/15 at f/2.8'),
      nzF('wake', 'Wake under the deck lights', 'West Loch Tarbert', '14 Jan 2025', '1/8 at f/2.8'),
      nzF('mist', 'Cloud on the hills, slack tide', 'Sound of Mull', '3 Feb 2025', '1/125 at f/11'),
      nzF('pier', 'Waiting on the old pier', 'Bunessan, Mull', '3 Feb 2025', '1/125 at f/8'),
      nzF('harbour', 'The breakwater at low water', 'Portnahaven, Islay', '21 Feb 2025', '1/60 at f/8'),
      nzF('portree', 'The harbour front from the ferry road', 'Portree, Skye', '7 Mar 2025', '1/250 at f/8'),
      nzF('shore', 'Low tide below the machair', 'Machir Bay, Islay', '21 Feb 2025', '1/250 at f/11'),
      nzF('dusk', 'A new moon over the last crossing', 'Loch Indaal', '21 Feb 2025', '1/4 at f/4'),
      nzF('croft', 'A croft above the slipway', 'Fionnphort, Mull', '3 Feb 2025', '1/125 at f/11'),
      nzF('dunes', 'Marram grass on the walk to the boat', 'Uig, Skye', '7 Mar 2025', '1/250 at f/11'),
    ],
  },
  {
    id: 'the-yard', title: 'The yard', year: '2024', place: 'Govan, Glasgow', format: '35 mm black and white', kind: 'editorial', tone: 'bw', client: 'The Clyde Quarterly', roll: 33, stock: 'BW-400',
    intro: 'Three weeks inside a working shipyard for the Quarterly’s shipbuilding issue: welders on the hull, the propeller shop and the loading dock.',
    frames: [
      nzF('welder', 'Welding the hull seam', 'Dry dock 2', '9 Apr 2024', '1/60 at f/5.6'),
      nzF('prop', 'Fitting the propeller hub', 'Propeller shop', '11 Apr 2024', '1/60 at f/4'),
      nzF('vest', 'Rail inspection before the lift', 'Fitting-out quay', '12 Apr 2024', '1/250 at f/8'),
      nzF('mesh', 'Walking the reinforcement deck', 'Slipway', '16 Apr 2024', '1/500 at f/8'),
      nzF('pole', 'Steadying the gauge', 'Fitting-out quay', '16 Apr 2024', '1/250 at f/5.6'),
      nzF('plans', 'Plans at the crane', 'Container yard', '18 Apr 2024', '1/250 at f/8'),
      nzF('load', 'Loading out', 'Outfitting berth', '23 Apr 2024', '1/500 at f/11'),
      nzF('dock', 'Line handler on the quay', 'Outfitting berth', '23 Apr 2024', '1/500 at f/8'),
    ],
  },
  {
    id: 'after-rain', title: 'After rain', year: '2023 to 2025', place: 'Glasgow city centre', format: '35 mm colour negative', kind: 'personal', tone: 'colour', roll: 27, stock: 'C-800',
    intro: 'Walks home through the centre on wet nights, when the street lights do the work and the pavements hold every sign twice.',
    frames: [
      nzF('rain', 'Wet tramlines of light', 'Argyle Street', 'Nov 2023', '1/30 at f/2'),
      nzF('stair', 'Going down to the river', 'Clyde Walkway', 'Dec 2023', '1/15 at f/2'),
      nzF('umbrella', 'The 23:10 bus, late', 'Union Street', 'Jan 2024', '1/60 at f/2'),
      nzF('windows', 'Lit windows, the old exchange', 'Merchant City', 'Feb 2024', '1/30 at f/2.8'),
      nzF('booth', 'A phone box nobody uses', 'Ingram Street', 'Oct 2024', '1/30 at f/2'),
      nzF('bench', 'A bench under the gas lamp', 'Glasgow Green', 'Jan 2025', '1/8 at f/2'),
    ],
  },
  {
    id: 'hauling-in', title: 'Hauling in', year: '2022', place: 'Small-boat fishing crews', format: '120 black and white', kind: 'commission', tone: 'bw', client: 'Open Water Trust', roll: 12, stock: 'BW-400',
    intro: 'Portraits for a charity that pays small-boat crews a fair price for their catch. Every sitter chose where to stand and saw the contact sheet first.',
    frames: [
      nzF('smile', 'Skipper, eleven years on the same boat', 'On the beach', 'Jun 2022', '1/250 at f/8'),
      nzF('elder', 'Net mender', 'At the net shed', 'Jun 2022', '1/125 at f/5.6'),
      nzF('cap', 'Deckhand after the morning haul', 'On the beach', 'Jun 2022', '1/250 at f/5.6'),
      nzF('hat', 'The boat’s owner', 'Salt pans', 'Jun 2022', '1/250 at f/8'),
      nzF('smoker', 'Mending the line', 'Harbour wall', 'Jul 2022', '1/250 at f/8'),
      nzF('boatman', 'Before the tide', 'Harbour', 'Jul 2022', '1/250 at f/11'),
      nzF('rope', 'Six hands on the rope', 'Shoreline', 'Jul 2022', '1/500 at f/8'),
      nzF('boats', 'Boats drawn up for the night', 'From the sea wall', 'Jul 2022', '1/250 at f/11'),
    ],
  },
];
export const nzSeriesBy = (id: string) => NZ_SERIES.find((s) => s.id === id) ?? NZ_SERIES[0]!;
export const NZ_KIND: Record<NZSeries['kind'], string> = { personal: 'Personal', editorial: 'Editorial', commission: 'Commission' };
/** The photo id behind a key (or your own URL), for comparing what an <img> shows. */
export const nzPhotoId = (photos: Partial<Record<string, string>> | undefined, key: string) => photos?.[key] ?? (NZ_PHOTOS as Record<string, string>)[key] ?? '';
/** "Editorial for The Clyde Quarterly", "Personal". */
export const nzKind = (s: NZSeries) => (s.client ? `${NZ_KIND[s.kind]} for ${s.client}` : NZ_KIND[s.kind]);
/** Commissions list: year, client, the brief, the photo shown on hover. */
export const NZ_CLIENTS: [string, string, string, NZKey][] = [
  ['2025', 'Island Crossings Forum', 'Report on winter timetables, crossings and crews', 'board'],
  ['2025', 'Northlight Housing', 'Annual report: tenants at home in eleven homes', 'croft'],
  ['2024', 'The Clyde Quarterly', 'The yard: three weeks in a Govan shipyard, issue 18', 'welder'],
  ['2024', 'Riverside Night Shelter', 'Fundraising campaign, staff and volunteers', 'umbrella'],
  ['2023', 'Kelvin Bank Distillers', 'Editorial portraits of the still team', 'sitter'],
  ['2022', 'Open Water Trust', 'Portraits of small-boat crews for the price campaign', 'rope'],
];
export const NZ_PRESS: [string, string, string][] = [
  ['2025', 'Last sailing', 'Saltmarket Photoworks, Glasgow'],
  ['2024', 'The yard', 'The Clyde Quarterly, issue 18, twelve pages'],
  ['2023', 'After rain', 'Group show, Harbour Arts Centre, Stornoway'],
  ['2022', 'Hauling in', 'Open Water Trust campaign, print and street posters'],
];
/* ---- nav and footer ---- */
export function nzNav(current: string) {
  const m = NZ_ME;
  return `<div class="mmnz__w"><nav class="mmnz__nav" aria-label="${m.name}">
    <a class="mmnz__logo" href="#" data-nav="home"${current === 'home' ? ' aria-current="page"' : ''}>${m.name}<small>${m.role}</small></a>
    <div class="mmnz__links">${NZ_PAGES.map(([k, l]) => `<a href="#" data-nav="${k}"${k === current ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</div>
    <a class="mmnz__btn mmnz__btn--sm" href="#" data-nav="commissions">Book a shoot</a>
    <button type="button" class="mmnz__menu" aria-label="Menu" aria-expanded="false" data-act="menu"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
    <div class="mmnz__drawer"><a href="#" data-nav="home"${current === 'home' ? ' aria-current="page"' : ''}>Home</a>${NZ_PAGES.map(([k, l]) => `<a href="#" data-nav="${k}"${k === current ? ' aria-current="page"' : ''}>${l}</a>`).join('')}<a href="mailto:${m.email}">${m.email}</a></div>
  </nav></div>`;
}
/** A strip of film rebate between sections: sprocket holes, frame numbers and the stock code, as on a real roll. */
export function nzRebate(from: number, stock = 'C-400', n = 14) {
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    const f = from + i;
    parts.push(`<i></i><span>${f}</span><i></i><span>▸ ${f}A</span>`);
    if (i % 4 === 1) parts.push(`<i></i><span>${stock}</span>`);
  }
  return `<div class="mmnz__rebate" aria-hidden="true">${parts.join('')}</div>`;
}
export function nzFoot() {
  const m = NZ_ME;
  const col = (h: string, ls: [string, string][]) => `<nav aria-label="${h}"><b>${h}</b>${ls.map(([l, k]) => `<a href="#" data-nav="${k}">${l}</a>`).join('')}</nav>`;
  return `<footer class="mmnz__foot"><div class="mmnz__w">
    <div class="mmnz__fbig"><a href="mailto:${m.email}">${m.email}</a><span class="mmnz__edge" style="color:var(--mmnz-ft)">Replies within one working day</span></div>
    <div class="mmnz__fcols">
    <div><b>${m.name}</b><p style="max-width:38ch">Documentary and portrait photographer in Glasgow since ${m.since}. Shoots on 120 and 35 mm film, develops and prints every roll in her own darkroom.</p></div>
    ${col('Work', [['All series', 'work'], ['Last sailing', 'series'], ['Commissions and rates', 'commissions']])}
    ${col('Studio', [['About', 'about'], ['Book a shoot', 'commissions'], ['Contact', 'contact']])}
    <div><b>Studio</b><span>${m.street}</span><span>${m.town} ${m.postcode}</span><a href="${nzTel(m.phone)}">${m.phone}</a></div>
  </div><div class="mmnz__fbase"><span>© 2026 ${m.name}. Photographs may not be used without a licence.</span><a href="#" data-nav="commissions">Licensing</a><a href="#" data-nav="contact">Print sales</a><a href="#" data-nav="contact">Privacy</a></div></div></footer>`;
}
/* ---- china-marker marks: a circle that overlaps its own start, a cross, crop corners ---- */
const nzRnd = (seed: number) => {
  let s = (seed * 9301 + 49297) % 233280 || 7;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
};
/** A hand-drawn loop around a box (cx, cy, rx, ry): goes round once and a little past its start, wobbling. */
export function nzRing(cx: number, cy: number, rx: number, ry: number, seed: number) {
  const r = nzRnd(seed);
  const a0 = -2.2 + r() * 0.6, sweep = Math.PI * 2 + 0.45 + r() * 0.3, tilt = (r() - 0.5) * 0.12;
  const p1 = r() * 6, p2 = r() * 6;
  const pts: string[] = [];
  const N = 44;
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = a0 + sweep * t;
    const k = 1 + 0.035 * Math.sin(a * 2 + p1) + 0.025 * Math.sin(a * 3 + p2) + (t > 0.9 ? (t - 0.9) * 0.5 : 0);
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    pts.push(`${(cx + x * Math.cos(tilt) - y * Math.sin(tilt)).toFixed(1)},${(cy + x * Math.sin(tilt) + y * Math.cos(tilt)).toFixed(1)}`);
  }
  return 'M' + pts.join('L');
}
export function nzCross(x: number, y: number, w: number, h: number, seed: number) {
  const r = nzRnd(seed);
  const j = () => (r() - 0.5) * w * 0.06;
  return `M${(x + w * 0.12 + j()).toFixed(1)},${(y + h * 0.14 + j()).toFixed(1)}Q${(x + w * 0.52).toFixed(1)},${(y + h * 0.47 + j()).toFixed(1)} ${(x + w * 0.88 + j()).toFixed(1)},${(y + h * 0.86).toFixed(1)}M${(x + w * 0.86 + j()).toFixed(1)},${(y + h * 0.12).toFixed(1)}Q${(x + w * 0.48 + j()).toFixed(1)},${(y + h * 0.5).toFixed(1)} ${(x + w * 0.14).toFixed(1)},${(y + h * 0.88 + j()).toFixed(1)}`;
}
/** Crop corners just inside a frame (the part to print). */
export function nzCrop(x: number, y: number, w: number, h: number, inset = 0.08) {
  const l = x + w * inset, t = y + h * inset, rr = x + w * (1 - inset), b = y + h * (1 - inset), s = Math.min(w, h) * 0.16;
  return `M${l},${t + s}V${t}H${l + s}M${rr - s},${t}H${rr}V${t + s}M${rr},${b - s}V${b}H${rr - s}M${l + s},${b}H${l}V${b - s}`;
}
/** Draws a path in like a pen stroke (dash offset), or instantly with reduced motion. */
export function nzDrawIn(p: SVGPathElement, delay = 0) {
  if (nzReduced()) return;
  const len = p.getTotalLength();
  p.style.strokeDasharray = `${len}`;
  p.style.strokeDashoffset = `${len}`;
  void p.getBoundingClientRect();
  p.classList.add('draw');
  p.style.transitionDelay = `${delay}ms`;
  requestAnimationFrame(() => (p.style.strokeDashoffset = '0'));
}
/* ---- shared state: the frames you marked, across pages ---- */
export function nzMarks(series: string, initial: number[]): Set<number> {
  const s = nzShared<{ marks: Record<string, number[]> }>();
  const all = { ...(s.marks ?? {}) };
  if (!all[series]) all[series] = initial;
  nzShared({ marks: all });
  return new Set(all[series]);
}
export function nzSaveMarks(series: string, m: Set<number>) {
  const s = nzShared<{ marks: Record<string, number[]> }>();
  nzShared({ marks: { ...(s.marks ?? {}), [series]: [...m].sort((a, b) => a - b) } });
}
/* ---- the contact sheet with the loupe (the signature) ---- */
export interface NZSheetOpts {
  photos?: Partial<Record<string, string>>;
  /** Frames marked when the sheet first opens (0-based). */
  marked?: number[];
  /** Frames crossed out by the photographer. */
  crossed?: number[];
  /** Strips across the sheet (120 roll: 4 strips of 3). */
  strips?: number;
  /** Plays the loupe over the sheet until the visitor touches it. */
  autoplay?: boolean;
  /** The frame under the loupe changes (null when it leaves the sheet). */
  onLook?: (i: number | null) => void;
  /** A frame was chosen and circled; return false to stop it opening. */
  onPick?: (i: number) => void;
  /** Marks changed. */
  onMarks?: (m: number[]) => void;
}
export interface NZSheet {
  el: HTMLElement;
  look(i: number | null): void;
  toggle(i: number, on?: boolean): void;
  marks(): number[];
  frameEl(i: number): HTMLElement | null;
  /** Stops the autoplay loupe. */
  stop(): void;
  destroy(): void;
}
export function nzSheet(host: HTMLElement, s: NZSeries, o: NZSheetOpts = {}): NZSheet {
  const reduced = nzReduced();
  const n = s.frames.length;
  const cols = o.strips ?? 4;
  const per = Math.ceil(n / cols);
  const crossed = new Set(o.crossed ?? []);
  const marks = nzMarks(s.id, o.marked ?? []);
  const fid = (i: number) => `${i + 1}`;
  const strip = (c: number) => {
    const fr: string[] = [];
    for (let k = 0; k < per; k++) {
      const i = c * per + k;
      if (i >= n) break;
      const f = s.frames[i]!;
      fr.push(`<button type="button" class="mmnz__fr" data-fr="${i}" aria-label="Frame ${fid(i)}: ${nzEsc(f.title)}"><img src="${nzSrc(o.photos, f.key, 520, 520)}" alt=""${NZ_BW.has(f.key) ? ' class="bw"' : ''} loading="lazy" decoding="async" draggable="false"><span class="mmnz__fn">${fid(i)}</span></button>`);
    }
    const a = c * per + 1;
    return `<div class="mmnz__strip"><div class="mmnz__frames">${fr.join('')}</div><div class="mmnz__ep" aria-hidden="true"><span>▸ ${a}</span><span>${s.stock}</span><span>${a + 1}</span><span>▸ ${a + 2}A</span></div></div>`;
  };
  const wrap = document.createElement('div');
  wrap.className = 'mmnz__sheet';
  wrap.setAttribute('role', 'group');
  wrap.setAttribute('aria-label', `Contact sheet, roll ${s.roll}, ${s.title}. Use the arrow keys to move the loupe and Enter to mark and open a frame.`);
  wrap.innerHTML = `<div class="mmnz__strips">${Array.from({ length: cols }, (_, c) => strip(c)).join('')}<svg class="mmnz__marks" aria-hidden="true"></svg></div><div class="mmnz__loupe" aria-hidden="true"><div class="mmnz__lens"></div></div>`;
  host.appendChild(wrap);
  const strips = wrap.querySelector<HTMLElement>(':scope > .mmnz__strips')!;
  const svg = strips.querySelector<SVGSVGElement>(':scope > .mmnz__marks')!;
  const loupe = wrap.querySelector<HTMLElement>(':scope > .mmnz__loupe')!;
  const lens = loupe.querySelector<HTMLElement>(':scope > .mmnz__lens')!;
  const frames = [...strips.querySelectorAll<HTMLElement>('[data-fr]')];
  frames.forEach((f, i) => (f.tabIndex = i === 0 ? 0 : -1));
  // marks, drawn in sheet pixels (redrawn on resize)
  const NS = 'http://www.w3.org/2000/svg';
  const box = (i: number) => {
    const a = strips.getBoundingClientRect(), b = frames[i]!.getBoundingClientRect();
    const k = a.width / strips.offsetWidth || 1;
    return { x: (b.left - a.left) / k, y: (b.top - a.top) / k, w: b.width / k, h: b.height / k };
  };
  const pathFor = (i: number, kind: 'ring' | 'cross') => {
    const b = box(i);
    return kind === 'ring' ? nzRing(b.x + b.w / 2, b.y + b.h / 2, b.w * 0.6, b.h * 0.6, i * 31 + s.roll) : nzCross(b.x, b.y, b.w, b.h, i * 17 + s.roll);
  };
  const add = (i: number, kind: 'ring' | 'cross', anim: boolean) => {
    const g = document.createElementNS(NS, 'g');
    g.dataset.m = `${kind}${i}`;
    const d = pathFor(i, kind);
    for (const c of ['w', 't']) {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('class', c);
      p.setAttribute('d', d);
      if (c === 't') p.setAttribute('transform', 'translate(1.2 .8)');
      g.appendChild(p);
    }
    svg.appendChild(g);
    if (anim) g.querySelectorAll('path').forEach((p, k) => nzDrawIn(p, k * 40));
  };
  const drawAll = () => {
    svg.replaceChildren();
    svg.setAttribute('viewBox', `0 0 ${strips.offsetWidth} ${strips.offsetHeight}`);
    crossed.forEach((i) => add(i, 'cross', false));
    marks.forEach((i) => add(i, 'ring', false));
    frames.forEach((f, i) => f.setAttribute('aria-pressed', String(marks.has(i))));
    syncLens();
  };
  // the loupe: a copy of the strips at higher resolution, moved under a round lens
  let copy: HTMLElement | null = null;
  const M = 2.4;
  const syncLens = () => {
    if (!copy) return;
    const c = strips.cloneNode(true) as HTMLElement;
    c.querySelectorAll('button').forEach((b) => {
      b.removeAttribute('data-fr');
      b.tabIndex = -1;
      b.setAttribute('aria-hidden', 'true');
    });
    c.querySelectorAll<HTMLImageElement>('img').forEach((im, i) => {
      im.loading = 'eager';
      im.src = nzSrc(o.photos, s.frames[i]!.key, 1100, 1100);
    });
    c.style.width = `${strips.offsetWidth}px`;
    copy.replaceWith(c);
    copy = c;
  };
  const ensureLens = () => {
    if (copy) return;
    copy = document.createElement('div');
    lens.appendChild(copy);
    syncLens();
  };
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0, shown = false, look: number | null = null;
  const ls = () => loupe.offsetWidth || 200;
  const place = () => {
    loupe.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
    if (copy) {
      const r = (ls() - 24) / 2;
      const ox = strips.offsetLeft, oy = strips.offsetTop;
      copy.style.transform = `translate3d(${(r - (x - ox) * M).toFixed(1)}px,${(r - (y - oy) * M).toFixed(1)}px,0) scale(${M})`;
    }
  };
  const tick = () => {
    const k = reduced ? 1 : 0.2;
    x += (tx - x) * k;
    y += (ty - y) * k;
    place();
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
  };
  const sizeLoupe = () => wrap.style.setProperty('--ls', `${Math.round(Math.max(120, Math.min(230, strips.offsetWidth * 0.24)))}px`);
  const setLook = (i: number | null) => {
    if (i === look) return;
    look = i;
    frames.forEach((f, k) => f.classList.toggle('lk', k === i));
    o.onLook?.(i);
  };
  const under = (px: number, py: number) => {
    const ox = strips.offsetLeft, oy = strips.offsetTop;
    for (let i = 0; i < n; i++) {
      const b = box(i);
      if (px - ox >= b.x - 4 && px - ox <= b.x + b.w + 4 && py - oy >= b.y - 4 && py - oy <= b.y + b.h + 4) return i;
    }
    return null;
  };
  const moveTo = (px: number, py: number, snap = false) => {
    ensureLens();
    tx = px;
    ty = py;
    if (!shown || snap) {
      if (!shown) {
        x = tx;
        y = ty;
      }
      shown = true;
      loupe.classList.add('on');
    }
    setLook(under(px, py));
    if (!raf) raf = requestAnimationFrame(tick);
  };
  const centreOf = (i: number) => {
    const b = box(i);
    return [strips.offsetLeft + b.x + b.w / 2, strips.offsetTop + b.y + b.h / 2] as const;
  };
  const hide = () => {
    shown = false;
    loupe.classList.remove('on');
    setLook(null);
  };
  const local = (e: PointerEvent) => {
    const r = wrap.getBoundingClientRect();
    const k = r.width / wrap.offsetWidth || 1;
    return [(e.clientX - r.left) / k, (e.clientY - r.top) / k] as const;
  };
  let demo = !!o.autoplay && !reduced;
  let demoT: ReturnType<typeof setTimeout> | undefined;
  const stopDemo = () => {
    demo = false;
    clearTimeout(demoT);
  };
  // touch: press and drag shows the loupe above the finger; a tap without moving chooses the frame
  let down: { x: number; y: number; id: number; moved: boolean; touch: boolean } | null = null;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') {
      const [px, py] = local(e);
      moveTo(px, py);
      return;
    }
    if (!down || e.pointerId !== down.id) return;
    const [px, py] = local(e);
    if (Math.hypot(px - down.x, py - down.y) > 8) down.moved = true;
    if (down.moved) {
      e.preventDefault();
      moveTo(px, py - ls() * 0.62);
    }
  };
  const onDown = (e: PointerEvent) => {
    if (e.isTrusted) stopDemo();
    if (e.pointerType === 'mouse') return;
    const [px, py] = local(e);
    down = { x: px, y: py, id: e.pointerId, moved: false, touch: true };
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' || !down) return;
    if (down.moved && look !== null) choose(look);
    if (down.moved) hide();
    down = null;
  };
  const onLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hide();
  };
  const onClick = (e: MouseEvent) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-fr]');
    if (!b || !strips.contains(b)) return;
    if (e.isTrusted) stopDemo();
    choose(+b.dataset.fr!);
  };
  const focusFrame = (i: number, move = true) => {
    frames.forEach((f, k) => (f.tabIndex = k === i ? 0 : -1));
    if (move) frames[i]!.focus({ preventScroll: true });
    const [cx, cy] = centreOf(i);
    moveTo(cx, cy, true);
  };
  const onKey = (e: KeyboardEvent) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-fr]');
    if (!b) return;
    const i = +b.dataset.fr!;
    // strips are columns: up/down within a strip, left/right to the next strip
    const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : e.key === 'ArrowRight' ? per : e.key === 'ArrowLeft' ? -per : 0;
    if (d) {
      e.preventDefault();
      stopDemo();
      focusFrame(Math.max(0, Math.min(n - 1, i + d)));
    }
  };
  const onFocus = (e: FocusEvent) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-fr]');
    if (b && b.matches(':focus-visible')) focusFrame(+b.dataset.fr!, false);
  };
  const onBlur = (e: FocusEvent) => {
    if (!wrap.contains(e.relatedTarget as Node)) hide();
  };
  function choose(i: number) {
    if (!marks.has(i)) {
      marks.add(i);
      nzSaveMarks(s.id, marks);
      add(i, 'ring', true);
      frames[i]!.setAttribute('aria-pressed', 'true');
      syncLens();
      o.onMarks?.([...marks]);
      setTimeout(() => o.onPick?.(i), reduced ? 0 : 420);
    } else o.onPick?.(i);
  }
  wrap.addEventListener('pointermove', onMove);
  wrap.addEventListener('pointerdown', onDown);
  wrap.addEventListener('pointerup', onUp);
  wrap.addEventListener('pointercancel', onUp);
  wrap.addEventListener('pointerleave', onLeave);
  wrap.addEventListener('click', onClick);
  wrap.addEventListener('keydown', onKey);
  wrap.addEventListener('focusin', onFocus);
  wrap.addEventListener('focusout', onBlur);
  let lastW = 0;
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
    if (strips.offsetWidth === lastW) return;
    lastW = strips.offsetWidth;
    sizeLoupe();
    drawAll();
    if (look !== null) {
      const [cx, cy] = centreOf(look);
      tx = x = cx;
      ty = y = cy;
      place();
    }
  }) : null;
  ro?.observe(strips);
  sizeLoupe();
  requestAnimationFrame(drawAll);
  // the demo: the loupe drifts from frame to frame like a hand looking for the good one
  if (demo) {
    const tour = [0, 4, 5, 9, 6, 1, 10, 7].filter((i) => i < n);
    let k = 0;
    const step = () => {
      if (!demo || !wrap.isConnected) return;
      const [cx, cy] = centreOf(tour[k++ % tour.length]!);
      moveTo(cx + (Math.random() - 0.5) * 20, cy + (Math.random() - 0.5) * 20);
      demoT = setTimeout(step, 1500);
    };
    demoT = setTimeout(step, 900);
  }
  return {
    el: wrap,
    look(i) {
      if (i === null) return hide();
      const [cx, cy] = centreOf(i);
      moveTo(cx, cy, true);
    },
    toggle(i, on) {
      const want = on ?? !marks.has(i);
      if (want === marks.has(i)) return;
      if (want) marks.add(i);
      else marks.delete(i);
      nzSaveMarks(s.id, marks);
      if (want) add(i, 'ring', true);
      else svg.querySelector(`[data-m="ring${i}"]`)?.remove();
      frames[i]!.setAttribute('aria-pressed', String(want));
      syncLens();
      o.onMarks?.([...marks]);
    },
    marks: () => [...marks].sort((a, b) => a - b),
    frameEl: (i) => frames[i] ?? null,
    stop: stopDemo,
    destroy() {
      stopDemo();
      cancelAnimationFrame(raf);
      ro?.disconnect();
      wrap.remove();
    },
  };
}
/* ---- the full frame viewer: opens from the frame's place on the sheet (shared element) ---- */
export interface NZViewer {
  open(s: NZSeries, i: number, from: HTMLElement | null): void;
  close(): void;
  destroy(): void;
}
export function nzViewer(root: HTMLElement, photos: Partial<Record<string, string>> | undefined, hooks: { marked?: (s: NZSeries, i: number) => boolean; onMark?: (s: NZSeries, i: number, on: boolean) => void; onShow?: (s: NZSeries, i: number) => void } = {}): NZViewer {
  const dock = document.createElement('div');
  dock.className = 'mmnz__vdock';
  dock.innerHTML = `<div class="mmnz__viewer" role="dialog" aria-modal="true" aria-label="Full frame" hidden><button type="button" class="mmnz__vx" data-vx aria-label="Close"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><figure class="mmnz__vimg"><img alt="" draggable="false"></figure><div class="mmnz__vside"><span class="mmnz__edge" data-vn></span><h2 data-vt></h2><dl data-vd></dl><div class="mmnz__vbar"><button type="button" data-vp aria-label="Previous frame">Previous</button><button type="button" data-vnx aria-label="Next frame">Next</button><button type="button" data-vm aria-pressed="false">Marked</button></div></div></div>`;
  root.prepend(dock);
  const v = dock.firstElementChild as HTMLElement;
  const fig = v.querySelector<HTMLElement>('.mmnz__vimg')!;
  const img = fig.querySelector('img')!;
  let cur: { s: NZSeries; i: number; from: HTMLElement | null } | null = null;
  let back: Element | null = null;
  const vh = () => {
    const sc = nzScroller(root);
    return sc ? sc.clientHeight : window.innerHeight;
  };
  const setImg = (f: NZFrame) => {
    img.src = nzSrc(photos, f.key, 1600, 1600);
    img.className = NZ_BW.has(f.key) ? 'bw' : '';
    img.alt = `${f.title}, ${f.place}`;
  };
  // the neighbours load while you look, so a wipe never reveals the old picture
  const warm = () => {
    if (!cur) return;
    const n = cur.s.frames.length;
    for (const k of [1, -1]) new Image().src = nzSrc(photos, cur.s.frames[(cur.i + k + n) % n]!.key, 1600, 1600);
  };
  const fill = (withImg = true) => {
    if (!cur) return;
    const { s, i } = cur;
    const f = s.frames[i]!;
    if (withImg) setImg(f);
    v.querySelector('[data-vn]')!.textContent = `Roll ${s.roll}, frame ${i + 1} of ${s.frames.length}`;
    nzLetters(v.querySelector<HTMLElement>('[data-vt]')!, f.title);
    v.querySelector('[data-vd]')!.innerHTML = `<dt>Series</dt><dd>${nzEsc(s.title)}, ${s.year}</dd><dt>Place</dt><dd>${nzEsc(f.place)}</dd><dt>Date</dt><dd>${f.date}</dd><dt>Film</dt><dd>${s.format}</dd><dt>Exposure</dt><dd>${f.exp}</dd>`;
    const on = !!hooks.marked?.(s, i);
    const mb = v.querySelector<HTMLElement>('[data-vm]')!;
    mb.setAttribute('aria-pressed', String(on));
    mb.textContent = on ? 'Marked for print' : 'Mark for print';
    hooks.onShow?.(s, i);
  };
  // FLIP from the thumbnail's rectangle to the big frame
  const flip = (from: HTMLElement | null, reverse = false) => {
    if (!from || nzReduced()) return Promise.resolve();
    const a = from.getBoundingClientRect(), b = fig.getBoundingClientRect();
    if (!a.width || !b.width) return Promise.resolve();
    const k = b.width / fig.offsetWidth || 1;
    const t = `translate(${(a.left - b.left) / k}px,${(a.top - b.top) / k}px) scale(${a.width / b.width})`;
    const kf = reverse ? [{ transform: 'none' }, { transform: t }] : [{ transform: t }, { transform: 'none' }];
    return img.animate(kf, { duration: reverse ? 420 : 560, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }).finished.then(() => undefined, () => undefined);
  };
  const open = (s: NZSeries, i: number, from: HTMLElement | null) => {
    back = document.activeElement;
    cur = { s, i, from };
    v.hidden = false;
    v.style.height = `${vh()}px`;
    // show the sheet's own (already loaded) picture first, the big one replaces it when it arrives
    const small = from?.querySelector('img')?.currentSrc;
    fill();
    if (small) {
      const big = img.src;
      img.src = small;
      const pre = new Image();
      pre.onload = () => cur && cur.s === s && cur.i === i && (img.src = big);
      pre.src = big;
    }
    warm();
    requestAnimationFrame(() => {
      v.classList.add('on');
      flip(from);
      if (root.contains(back as Node) || back === document.body) v.querySelector<HTMLElement>('[data-vx]')!.focus({ preventScroll: true });
    });
  };
  const close = () => {
    if (!cur) return;
    const from = cur.from && cur.from.isConnected && cur.i === +(cur.from.dataset.fr ?? -1) ? cur.from : null;
    cur = null;
    v.classList.remove('on');
    flip(from, true).then(() => {
      if (!cur) {
        v.hidden = true;
        img.getAnimations().forEach((a) => a.cancel());
      }
    });
    if (back instanceof HTMLElement && root.contains(back)) back.focus({ preventScroll: true });
  };
  const go = (d: number) => {
    if (!cur) return;
    const n = cur.s.frames.length;
    cur = { ...cur, i: (cur.i + d + n) % n, from: null };
    img.getAnimations().forEach((a) => a.cancel());
    fill(false);
    const want = cur;
    const f = cur.s.frames[cur.i]!;
    const pre = new Image();
    pre.src = nzSrc(photos, f.key, 1600, 1600);
    const show = () => {
      if (cur !== want) return;
      setImg(f);
      // the next frame wipes in from the side you are travelling to, like a print sliding under the enlarger
      nzDevelop(img, d > 0 ? 'right' : 'left');
      warm();
    };
    pre.decode().then(show, show);
  };
  const onClick = (e: Event) => {
    const t = e.target as Element;
    if (t.closest('[data-vx]')) close();
    else if (t.closest('[data-vp]')) go(-1);
    else if (t.closest('[data-vnx]')) go(1);
    else if (t.closest('[data-vm]') && cur) {
      const on = !hooks.marked?.(cur.s, cur.i);
      hooks.onMark?.(cur.s, cur.i, on);
      fill();
    } else if (t === v) close();
  };
  const onKey = (e: KeyboardEvent) => {
    if (!cur) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'Tab') {
      const f = [...v.querySelectorAll<HTMLElement>('button')];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) (e.preventDefault(), f[f.length - 1]!.focus());
      else if (!e.shiftKey && i === f.length - 1) (e.preventDefault(), f[0]!.focus());
    }
  };
  v.addEventListener('click', onClick);
  v.addEventListener('keydown', onKey);
  return {
    open,
    close,
    destroy() {
      v.removeEventListener('click', onClick);
      v.removeEventListener('keydown', onKey);
      dock.remove();
    },
  };
}
/* ---- new motion (batch 22): per-letter masked type, and the clip-path "developing" wipe ---- */
/** Sets a heading's text so its letters rise out of a mask (real text stays in aria-label; spans are hidden from readers). */
export function nzLetters(el: HTMLElement, text: string) {
  el.setAttribute('aria-label', text);
  const words = text.split(' ');
  const n = text.replace(/ /g, '').length || 1;
  let i = 0;
  el.innerHTML = `<span class="mmnz__lt" aria-hidden="true">${words.map((w) => `<span class="mmnz__lw">${[...w].map((c) => `<span style="transition-delay:${Math.min(5, Math.floor((i++ * 6) / n)) * 45}ms">${nzEsc(c)}</span>`).join('')}</span>`).join(' ')}</span>`;
  const t = el.firstElementChild as HTMLElement;
  if (nzReduced()) return t.classList.add('in');
  requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('in')));
}
/** A print "develops" into view: a clip-path wipe from one edge (clip-path and opacity only; instant with reduced motion). */
export function nzDevelop(el: HTMLElement, from: 'top' | 'left' | 'right' = 'top', ms = 620) {
  if (nzReduced() || typeof el.animate !== 'function') return;
  const start = from === 'top' ? 'inset(0 0 100% 0)' : from === 'left' ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)';
  el.animate([{ clipPath: start, opacity: 0.55 }, { clipPath: 'inset(0 0 0 0)', opacity: 1 }], { duration: ms, easing: 'cubic-bezier(.65,0,.35,1)' });
}
/* ---- small shared pieces ---- */
export const NZ_PLUS = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
/** Accordion with height: buttons toggle aria-expanded; the answer opens on grid-template-rows. */
export function nzAccordion(items: [string, string][], open = 0) {
  return `<div class="mmnz__acc">${items.map(([q, a], i) => `<div><button type="button" aria-expanded="${i === open}" data-acc>${nzEsc(q)}${NZ_PLUS}</button><div><p>${a}</p></div></div>`).join('')}</div>`;
}
export function nzWireAccordion(root: HTMLElement) {
  const fn = (e: Event) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-acc]');
    if (b && root.contains(b)) b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'));
  };
  root.addEventListener('click', fn);
  return () => root.removeEventListener('click', fn);
}
/** Days already booked in the studio diary (Sundays, and a fixed pattern of shoots), shared by Commissions and Contact. */
export const nzBooked = (d: Date) => d.getDay() === 0 || ((d.getDate() + d.getMonth() * 31) * 7) % 11 < 3;
/** Glasgow's clock, for "now" lines on any visitor's machine. */
export function nzGlasgow(now: Date) {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const p = Object.fromEntries(f.formatToParts(now).map((x) => [x.type, x.value]));
  return { wd: p.weekday ?? '', day: +(p.day ?? 1), mon: p.month ?? '', h: +(p.hour ?? 0), m: +(p.minute ?? 0), hm: `${p.hour}:${p.minute}` };
}
// ---- end Negative kit ----
// kind: label, what it is, fee, finished pictures included, rolls a day, photo
const KINDS: [string, string, string, number, number, number, NZKey][] = [
  ['portrait', 'Portrait session', 'Up to three hours in one place, for a person or a small team.', 420, 6, 4, 'sitter'],
  ['half', 'Editorial half day', 'Up to four hours, for a story or a feature.', 650, 10, 6, 'deck'],
  ['day', 'Editorial or report day', 'Up to nine hours across sites, for an issue or an annual report.', 1100, 20, 12, 'welder'],
  ['campaign', 'Campaign day', 'Up to nine hours with a producer, for a brand or a charity campaign.', 1600, 25, 14, 'rope'],
];
const MEDIA: [string, string, number, number][] = [
  ['120', '120 film', 34, 12],
  ['35', '35 mm film', 28, 36],
  ['digital', 'Digital', 0, 0],
  ['both', 'Film and digital', 34, 12],
];
const LICENCES: [string, string, number][] = [['editorial', 'Editorial, one use', 1], ['web', 'Web and social, 2 years', 1.25], ['all', 'All media, 5 years', 1.6]];
const TRAVEL: [string, string, number][] = [['glasgow', 'Glasgow', 0], ['scotland', 'Elsewhere in Scotland', 140], ['uk', 'Rest of the UK', 380]];
const EXTRA = 45;
const MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function createNegativeCommissions(host: HTMLElement, opts: NegativeCommissionsOptions = {}): NegativeCommissions {
  injectCss();
  const P = opts.photos;
  const T = nzTimers();
  const reduced = nzReduced();
  const now = opts.now ?? new Date();
  const root = nzRoot('mmnzc', `Commissions, ${NZ_ME.name}`, opts.dark, opts.assets);
  const st = { kind: 'day', medium: '120', rolls: 12, finals: 20, licence: 'editorial', travel: 'glasgow' };
  const seg = (k: string, items: [string, string, ...unknown[]][]) => `<div class="mmnz__seg" data-${k}>${items.map(([v, l]) => `<button type="button" data-v="${v}">${l}</button>`).join('')}</div>`;
  root.innerHTML = `${nzNav('commissions')}
  <section class="mmnz__w mmnzc__top"><h1>${nzLines(['Commissions and', 'what they cost'])}</h1><p class="mmnz__lead">Four kinds of shoot, priced the same way every time: the day, the film, the finished pictures, the licence and the travel. Choose below and the quote works itself out; nothing is booked until you hold a date.</p></section>
  <section class="mmnz__w"><div class="mmnzc__kinds" data-kinds aria-label="Kind of shoot">${KINDS.map(([v, l, d, fee, inc, , ph]) => `<button type="button" class="mmnzc__kind" data-v="${v}"><span class="mmnz__ph${NZ_BW.has(ph) ? ' bw' : ''}">${nzImg(P, ph, 600, '')}</span><b>${l}</b><span>${d} ${inc} finished pictures.</span><em>from ${nzMoney(fee)}</em></button>`).join('')}</div></section>
  <section class="mmnz__sec"><div class="mmnz__w mmnzc__tool">
    <div class="mmnzc__ctl">
      <div><span>Shot on<small>Film is developed and contacted in the studio</small></span>${seg('md', MEDIA)}</div>
      <div data-rollrow><span>Rolls<small data-rollh></small></span><div class="mmnzc__step"><button type="button" data-r="-1" aria-label="One roll fewer">−</button><output data-rolls aria-live="polite"></output><button type="button" data-r="1" aria-label="One roll more">+</button></div></div>
      <div><span>Finished pictures<small data-finh></small></span><div class="mmnzc__step"><button type="button" data-fn="-1" aria-label="One picture fewer">−</button><output data-finals aria-live="polite"></output><button type="button" data-fn="1" aria-label="One picture more">+</button></div></div>
      <div><span>Licence<small>Where the pictures will run</small></span>${seg('lc', LICENCES)}</div>
      <div><span>Travel<small>From the studio in Glasgow</small></span>${seg('tr', TRAVEL)}</div>
    </div>
    <aside class="mmnzc__rcpt" aria-label="Your quote">
      <span class="mmnz__edge" data-qh></span>
      <div class="mmnzc__cells" data-cells aria-hidden="true"></div>
      <p class="mmnz__soft" style="font-size:14px" data-cellp></p>
      <div class="mmnzc__lines"><div><span data-l1></span><b data-fee></b></div><div><span data-l2></span><b data-proc></b></div><div><span data-l3></span><b data-ext></b></div><div><span data-l4></span><b data-trv></b></div><div><span>VAT at 20%</span><b data-vat></b></div></div>
      <div class="mmnzc__tot"><span>Total</span><b data-total></b></div>
      <p class="mmnz__soft" style="font-size:14px" data-dep></p>
      <div class="mmnzc__acts"><button type="button" class="mmnz__btn" data-hold data-magnet>Hold a date</button><a class="mmnz__btn mmnz__btn--line" href="#" data-nav="contact" data-send>Send me this quote</a></div>
    </aside>
  </div></section>
  <section class="mmnz__sec mmnz__band"><div class="mmnz__w mmnzc__faq"><div><h2>Before you book</h2></div>${nzAccordion([
    ['What does the licence cover?', 'The licence names where the pictures may run and for how long. Editorial covers one publication of one story, in print and online. Web and social covers your own channels for two years. All media adds print, outdoor and paid advertising for five years. Extending a licence later costs the difference.'],
    ['Why film, and is it slower?', 'Film is how most of this portfolio was made and it changes how people sit for a camera. It is not slower for you: contact sheets reach you in 48 hours and finished pictures in seven days, the same as digital.'],
    ['How do deposits and cancellations work?', 'Holding a date takes a 30% deposit. Move the date once at no charge with seven days’ notice; cancel with more than fourteen days’ notice and the deposit comes back less £60.'],
    ['Do you work outside Scotland?', 'Yes, anywhere in the UK. Travel outside Scotland is a flat £380 for a travel day plus the cost of a room if the shoot starts early.'],
  ])}</div></section>
  ${nzFoot()}
  <div class="mmnz__sdock" data-sdock><div class="mmnz__scrim" data-close></div><div class="mmnz__side" role="dialog" aria-modal="true" aria-label="Hold a date" tabindex="-1" data-side>
    <div class="mmnzc__mh"><h3>Hold a date</h3><button type="button" data-close aria-label="Close"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button></div>
    <div class="mmnzc__mh"><b data-mon></b><div><button type="button" data-m="-1" aria-label="Previous month"><svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M12 4 6 10l6 6" stroke="currentColor" stroke-width="1.6" fill="none"/></svg></button><button type="button" data-m="1" aria-label="Next month"><svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="m8 4 6 6-6 6" stroke="currentColor" stroke-width="1.6" fill="none"/></svg></button></div></div>
    <div class="mmnzc__cal" data-cal></div>
    <div class="mmnzc__sum" data-sum></div>
    <label class="mmnz__f">Your name<input data-nm autocomplete="name"><small hidden>Tell us who to hold it for.</small></label>
    <label class="mmnz__f">Email<input data-em type="email" autocomplete="email"><small hidden>An email address, so the quote reaches you.</small></label>
    <button type="button" class="mmnz__btn mmnz__btn--wide" data-confirm>Hold this date</button>
    <p class="mmnz__soft" style="font-size:13.5px">Held for five days while you pay the deposit. Nothing is charged here.</p>
  </div></div>`;
  host.appendChild(root);
  const offs: (() => void)[] = [nzWire(root, opts.onNavigate), nzWireAccordion(root)];
  nzEnter(root);
  const toast = nzToast(root);
  offs.push(nzMagnet(root.querySelector<HTMLElement>('[data-magnet]')));
  root.querySelectorAll<HTMLElement>('.mmnzc__kind').forEach((c) => offs.push(nzTilt(c, 4)));
  const $ = <E extends HTMLElement = HTMLElement>(s: string) => root.querySelector<E>(s)!;
  const kindOf = () => KINDS.find((k) => k[0] === st.kind)!;
  const mediumOf = () => MEDIA.find((m) => m[0] === st.medium)!;
  const quote = (): NegativeQuote => {
    const k = kindOf(), md = mediumOf(), lc = LICENCES.find((l) => l[0] === st.licence)!, tr = TRAVEL.find((t) => t[0] === st.travel)!;
    const fee = Math.round(k[3] * lc[2]);
    const processing = (md[2] ? st.rolls * md[2] : 0) + (st.medium === 'both' ? 120 : st.medium === 'digital' ? 90 : 0);
    const extras = Math.max(0, st.finals - k[4]) * EXTRA;
    const net = fee + processing + extras + tr[2];
    const vat = Math.round(net * 0.2 * 100) / 100;
    return { kind: k[1], medium: md[1], rolls: md[2] ? st.rolls : 0, finals: st.finals, licence: lc[1], travel: tr[1], fee, processing, extras, travelCost: tr[2], net, vat, total: net + vat, deposit: Math.round((net + vat) * 0.3) };
  };
  const cells = $('[data-cells]');
  const draw = () => {
    const q = quote(), k = kindOf(), md = mediumOf();
    const film = md[2] > 0;
    $('[data-rollrow]').hidden = !film;
    $('[data-rollh]').textContent = `${md[3]} frames a roll, ${nzMoney(md[2])} each to develop, contact and scan`;
    nzRoll($('[data-rolls]'), String(st.rolls));
    nzRoll($('[data-finals]'), String(st.finals));
    $('[data-finh]').textContent = `${k[4]} included, then ${nzMoney(EXTRA)} each`;
    $('[data-qh]').textContent = `${q.kind}, ${q.medium.toLowerCase()}`;
    const frames = film ? st.rolls * md[3] : Math.round((k[5] / 12) * 360);
    const shown = Math.min(frames, 288);
    const html: string[] = [];
    // the finished pictures are circled across the whole shoot, not the first frames
    const keep = new Set<number>();
    const nk = Math.min(st.finals, shown);
    const rnd = nzRnd(shown * 7 + nk);
    for (let j = 0; j < nk; j++) {
      let x = Math.floor(rnd() * shown);
      while (keep.has(x)) x = (x + 1) % shown;
      keep.add(x);
    }
    const cls = (i: number) => (keep.has(i) ? 'k' : film && (i + 1) % md[3] === 0 ? 'd' : '');
    for (let i = 0; i < shown; i++) html.push(`<i class="${cls(i)}"></i>`);
    if (cells.childElementCount !== shown) cells.innerHTML = html.join('');
    else [...cells.children].forEach((c, i) => (c.className = cls(i)));
    $('[data-cellp]').textContent = `${film ? `${st.rolls} rolls, ${frames} frames` : `About ${frames} frames`} on the contact sheets, ${st.finals} of them finished${frames > shown ? ` (the first ${shown} shown)` : ''}.`;
    $('[data-l1]').textContent = `${q.kind}, ${q.licence.toLowerCase()}`;
    $('[data-l2]').textContent = film ? `${st.rolls} rolls developed and contacted${st.medium === 'both' ? ', plus digital' : ''}` : 'Digital edit and contact sheets';
    $('[data-l3]').textContent = q.extras ? `${st.finals - k[4]} extra finished pictures` : `${k[4]} finished pictures included`;
    $('[data-l4]').textContent = q.travelCost ? `Travel: ${q.travel}` : 'Travel: none, in Glasgow';
    nzRollMoney($('[data-fee]'), q.fee);
    nzRollMoney($('[data-proc]'), q.processing);
    nzRollMoney($('[data-ext]'), q.extras);
    nzRollMoney($('[data-trv]'), q.travelCost);
    $('[data-vat]').textContent = nzMoney(q.vat, true);
    nzRollMoney($('[data-total]'), Math.round(q.total));
    $('[data-dep]').textContent = `A deposit of ${nzMoney(q.deposit)} holds the date. Quote valid for 30 days.`;
    nzShared({ quote: `${q.kind}, ${q.medium.toLowerCase()}, ${st.finals} finished pictures, ${q.licence.toLowerCase()}, ${q.travel}: ${nzMoney(Math.round(q.total))} with VAT`, quoteAt: Date.now() });
  };
  let demo = !!opts.autoplay && !reduced;
  const stop = () => (demo = false);
  const setKind = nzRadio($('[data-kinds]'), (v, u) => {
    if (u) stop();
    st.kind = v;
    if (u || demo) {
      st.rolls = KINDS.find((k) => k[0] === v)![5];
      st.finals = KINDS.find((k) => k[0] === v)![4];
    }
    draw();
  });
  nzRadio($('[data-md]'), (v, u) => {
    if (u) stop();
    st.medium = v;
    draw();
  })(st.medium);
  nzRadio($('[data-lc]'), (v, u) => {
    if (u) stop();
    st.licence = v;
    draw();
  })(st.licence);
  nzRadio($('[data-tr]'), (v, u) => {
    if (u) stop();
    st.travel = v;
    draw();
  })(st.travel);
  setKind(st.kind);
  const stepper = (e: Event) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-r],[data-fn]');
    if (!b) return;
    stop();
    if (b.dataset.r) st.rolls = Math.max(1, Math.min(30, st.rolls + +b.dataset.r));
    else st.finals = Math.max(1, Math.min(60, st.finals + +b.dataset.fn!));
    draw();
  };
  root.addEventListener('click', stepper);
  offs.push(() => root.removeEventListener('click', stepper));
  // ---- the side sheet: a calendar with booked days, then a name and an email ----
  const dock = $('[data-sdock]');
  // the sheet's dock sticks to the top of the visible page, so it sits first in the root
  root.prepend(dock);
  const side = $('[data-side]');
  const scrim = dock.querySelector<HTMLElement>('.mmnz__scrim')!;
  const cal = $('[data-cal]');
  const first = new Date(Math.max(now.getTime(), new Date(2027, 0, 1).getTime()));
  let view = new Date(first.getFullYear(), first.getMonth(), 1);
  let pick: Date | null = null;
  let back: Element | null = null;
  const booked = nzBooked;
  const fmt = (d: Date) => `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]} ${d.getFullYear()}`;
  const drawCal = () => {
    $('[data-mon]').textContent = `${MO[view.getMonth()]} ${view.getFullYear()}`;
    root.querySelector<HTMLButtonElement>('[data-m="-1"]')!.disabled = view <= new Date(first.getFullYear(), first.getMonth(), 1);
    const lead = (view.getDay() + 6) % 7;
    const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const out = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => `<span>${d}</span>`);
    for (let i = 0; i < lead; i++) out.push('<i></i>');
    for (let d = 1; d <= days; d++) {
      const dt = new Date(view.getFullYear(), view.getMonth(), d);
      const off = dt < first || booked(dt);
      const on = !!pick && pick.getTime() === dt.getTime();
      out.push(`<button type="button" data-d="${d}"${off ? ' disabled' : ''} aria-pressed="${on}" aria-label="${fmt(dt)}${off ? ', not free' : ''}">${d}</button>`);
    }
    cal.innerHTML = out.join('');
    const q = quote();
    $('[data-sum]').innerHTML = `<b>${pick ? fmt(pick) : 'Choose a free day'}</b><span>${nzEsc(q.kind)}, ${nzEsc(q.medium.toLowerCase())}. ${nzMoney(Math.round(q.total))} with VAT, deposit ${nzMoney(q.deposit)}.</span>`;
  };
  const vh = () => {
    const sc = nzScroller(root);
    return sc ? sc.clientHeight : window.innerHeight;
  };
  const openSide = () => {
    back = document.activeElement;
    const h = `${vh()}px`;
    scrim.style.height = h;
    side.style.height = h;
    drawCal();
    dock.classList.add('on');
    side.focus({ preventScroll: true });
  };
  const closeSide = () => {
    dock.classList.remove('on');
    if (back instanceof HTMLElement && root.contains(back)) back.focus({ preventScroll: true });
  };
  $('[data-hold]').addEventListener('click', () => {
    stop();
    openSide();
  });
  dock.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (t.closest('[data-close]')) return closeSide();
    const m = t.closest<HTMLElement>('[data-m]');
    if (m) {
      view = new Date(view.getFullYear(), view.getMonth() + +m.dataset.m!, 1);
      return drawCal();
    }
    const d = t.closest<HTMLButtonElement>('[data-d]');
    if (d && !d.disabled) {
      pick = new Date(view.getFullYear(), view.getMonth(), +d.dataset.d!);
      drawCal();
      cal.querySelector<HTMLElement>(`[data-d="${d.dataset.d}"]`)?.focus({ preventScroll: true });
      return;
    }
    if (t.closest('[data-confirm]')) {
      const nm = $<HTMLInputElement>('[data-nm]'), em = $<HTMLInputElement>('[data-em]');
      const okN = nm.value.trim().length > 1, okE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim());
      nm.parentElement!.classList.toggle('bad', !okN);
      nm.nextElementSibling!.toggleAttribute('hidden', okN);
      em.parentElement!.classList.toggle('bad', !okE);
      em.nextElementSibling!.toggleAttribute('hidden', okE);
      if (!pick) {
        $('[data-sum]').querySelector('b')!.textContent = 'Choose a free day first';
        return;
      }
      if (!okN || !okE) return (okN ? em : nm).focus();
      opts.onHold?.({ quote: quote(), date: pick.toISOString().slice(0, 10), name: nm.value.trim(), email: em.value.trim() });
      closeSide();
      toast(`${fmt(pick)} held for five days. The deposit link is on its way to ${em.value.trim()}.`);
    }
  });
  side.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSide();
  });
  offs.push(nzOnFirstTouch(root, stop));
  if (demo) {
    const tour = ['portrait', 'campaign', 'half', 'day'];
    let i = 0;
    const step = () => {
      if (!demo) return;
      setKind(tour[i++ % tour.length]!);
      T.after(2600, step);
    };
    T.after(2400, step);
  }
  return {
    quote,
    destroy() {
      T.clear();
      offs.forEach((f) => f());
      root.remove();
    },
  };
}


/** Recolor: Negative components read --negative-accent / --negative-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--negative-accent': accent, '--negative-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#170707';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#170707' : '#ffffff';
}
