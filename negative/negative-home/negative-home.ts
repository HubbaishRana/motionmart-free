/*!
 * Home · Motionmart · Negative website kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * The home page of a documentary photographer, built around the contact sheet. The hero is a 6 x 6 medium-format camera
 * in three.js with its waist-level finder open: the ground glass shows the frame under the loupe, mirrored as a real
 * finder shows it, and Wind on turns the crank while the frame counter rolls. Below it the latest roll is a contact
 * sheet with a loupe: choose a frame and a china-marker circle draws round it before it opens full size from its place.
 * One pinned story follows a frame from the roll to the print. Then the series, who she works for, and the booking band.
 * Dark and light, keyboard ready, reduced motion and no-WebGL fallbacks.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export interface NegativeHomeOptions {
  dark?: boolean;
  /** Moves the loupe over the sheet by itself until the visitor touches the page (store covers). */
  autoplay?: boolean;
  /** Your own photos by key (see NZ_PHOTOS). */
  photos?: Record<string, string>;
  /** Folder that holds fonts/ and camera.webp (the no-WebGL poster). */
  assets?: string;
  onNavigate?: (page: string) => void;
}
export interface NegativeHome {
  /** Show a frame of the roll on the ground glass and under the loupe (0-based). */
  showFrame(i: number): void;
  destroy(): void;
}

const CSS = `
.mmnzh__hero{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,6fr);gap:clamp(20px,3cqi,48px);align-items:center;padding-block:clamp(28px,4cqi,56px) clamp(20px,2.6cqi,36px)}
.mmnzh__copy{display:flex;flex-direction:column;gap:22px;min-width:0}
.mmnzh__copy > h1{font-size:clamp(40px,5cqi,76px);line-height:1}
.mmnzh__acts{display:flex;flex-wrap:wrap;gap:10px}
.mmnzh__by{display:grid;grid-template-columns:repeat(3,minmax(0,max-content));gap:6px clamp(16px,2.4cqi,32px);padding-top:18px;border-top:1px solid var(--mmnz-line);font-size:14px;color:var(--mmnz-soft)}
.mmnzh__by > span{display:flex;flex-direction:column;gap:2px}
.mmnzh__by b{font:400 clamp(24px,2.2cqi,30px)/1.1 var(--mmnz-num);font-variant-numeric:tabular-nums;color:var(--mmnz-text);letter-spacing:-.02em}
.mmnzh__stagewrap{display:flex;flex-direction:column;gap:10px;min-width:0}
.mmnzh__stage{position:relative;aspect-ratio:7/5.4;min-height:300px}
.mmnzh__stage > canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .8s;touch-action:pan-y}
.mmnzh__stage > canvas.on{opacity:1}
.mmnzh__stage > .mmnzh__fb{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.mmnzh__stage > .mmnzh__fb > img{max-width:100%;max-height:100%;object-fit:contain}
.mmnzh__wind{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:14px;padding:10px 0 0;border-top:1px solid var(--mmnz-line)}
.mmnzh__wind > button{min-height:40px;padding:0 14px;border-radius:2px;font-size:14px;box-shadow:inset 0 0 0 1px var(--mmnz-line2);transition:box-shadow .2s,background-color .2s,transform .16s}
.mmnzh__wind > button:hover{box-shadow:inset 0 0 0 1px var(--mmnz-text)}
.mmnzh__wind > button:active{transform:scale(.97)}
.mmnzh__gg{display:flex;flex-direction:column;gap:2px;min-width:0}
.mmnzh__gg > span:last-child{font-size:14.5px;text-wrap:balance}
.mmnzh__cnt{font:400 13px/1 var(--mmnz-mono);color:var(--mmnz-mute)}
.mmnzh__cnt > b{font-weight:400;color:var(--mmnz-text)}
.mmnzh__roll{display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:clamp(20px,3cqi,44px);align-items:start}
.mmnzh__panel{position:sticky;top:20px;display:flex;flex-direction:column;gap:18px}
.mmnzh__under{display:flex;flex-direction:column;gap:6px;min-height:120px;padding-bottom:18px;border-bottom:1px solid var(--mmnz-line)}
.mmnzh__under > b{font:500 22px/1.2 var(--mmnz-head);letter-spacing:-.015em;text-wrap:balance}
.mmnzh__under > span{color:var(--mmnz-soft);font-size:14.5px}
.mmnzh__mk{display:flex;flex-direction:column}
.mmnzh__mk > li > button{display:grid;grid-template-columns:44px minmax(0,1fr);gap:12px;align-items:center;width:100%;padding:8px 0;border-bottom:1px solid var(--mmnz-line);text-align:left;transition:background-color .2s}
.mmnzh__mk > li > button:hover{background:var(--mmnz-hover)}
.mmnzh__mk > li > button > span:first-child{display:block;width:44px;height:44px;overflow:hidden;box-shadow:0 0 0 2px var(--mmnz-a)}
.mmnzh__mk > li > button > span:first-child > img{width:100%;height:100%;object-fit:cover}
.mmnzh__mk > li > button > span:last-child{display:flex;flex-direction:column;min-width:0;font-size:14.5px}
.mmnzh__mk > li > button > span:last-child > small{font:400 12px/1.4 var(--mmnz-mono);color:var(--mmnz-mute)}
.mmnzh__runway{position:relative}
.mmnzh__pin{position:sticky;top:0;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(20px,4cqi,64px);align-items:center;overflow:hidden}
.mmnzh__steps{display:flex;flex-direction:column}
.mmnzh__steps > h2{margin-bottom:22px}
.mmnzh__step{display:flex;flex-direction:column;gap:4px;padding:14px 0 14px 18px;border-top:1px solid var(--mmnz-line);position:relative;opacity:.4;transition:opacity .35s}
.mmnzh__step::before{content:"";position:absolute;left:0;top:20px;width:8px;height:8px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--mmnz-line2);transition:background-color .35s,box-shadow .35s}
.mmnzh__step.on{opacity:1}
.mmnzh__step.on::before,.mmnzh__step.done::before{background:var(--mmnz-a);box-shadow:none}
.mmnzh__step.done{opacity:.66}
.mmnzh__step > b{font-weight:500;font-size:18px}
.mmnzh__step > span{font-size:14.5px;color:var(--mmnz-soft)}
.mmnzh__lab{position:relative;height:min(72vh,620px);min-height:340px;overflow:hidden;background:#090909}
.mmnzh__light{position:absolute;inset:0;background:#eef1f3;transition:opacity .4s}
.mmnzh__light::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgb(255 255 255/.6),rgb(255 255 255/0) 40%,rgb(0 0 0/.05))}
.mmnzh__fs{position:absolute;left:50%;top:50%;width:min(86%,640px);transform:translate(-50%,-50%)}
.mmnzh__film{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3%;padding:7% 3%;background:rgb(176 92 44);box-shadow:0 10px 20px -12px rgb(0 0 0/.5)}
.mmnzh__film > span{position:relative;display:block;aspect-ratio:1;overflow:hidden}
.mmnzh__film > span > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.mmnzh__film > span > img.neg{filter:invert(1) contrast(.78) brightness(1.22)}
.mmnzh__film > span > i{position:absolute;inset:0;background:#d4813f;mix-blend-mode:multiply;opacity:.88}
.mmnzh__film > span > img.pos{z-index:1}
.mmnzh__film > em{position:absolute;left:3%;top:2%;font:400 10px/1 var(--mmnz-mono);letter-spacing:.12em;color:inherit;font-style:normal;white-space:pre}
.mmnzh__film > em + em{top:auto;bottom:2%}
.mmnzh__lab svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.mmnzh__lab svg path{fill:none;stroke:var(--mmnz-a);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.mmnzh__print{position:absolute;left:0;top:0;background:#f7f7f5;padding:6% 6% 12%;box-shadow:0 30px 50px -24px rgb(0 0 0/.75);transform-origin:0 0;opacity:0}
.mmnzh__print > img{display:block;width:100%;aspect-ratio:1;object-fit:cover}
.mmnzh__print > span{position:absolute;left:6%;right:6%;bottom:3.6%;display:flex;justify-content:space-between;font:400 clamp(9px,.9cqi,12px)/1 var(--mmnz-mono);color:#6b6a66}
.mmnzh__sers{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(16px,2.4cqi,32px)}
.mmnzh__sers > a{display:flex;flex-direction:column;gap:12px;min-width:0}
.mmnzh__sers > a:first-child{grid-row:span 2}
.mmnzh__sers > a > .mmnz__ph{flex:1;min-height:200px}
.mmnzh__sers > a:first-child > .mmnz__ph{aspect-ratio:4/5;flex:none}
.mmnzh__sers > a:not(:first-child) > .mmnz__ph{aspect-ratio:16/10;flex:none}
.mmnzh__sers > a > .mmnz__ph > img{transition:transform .9s cubic-bezier(.16,1,.3,1)}
.mmnzh__sers > a:hover > .mmnz__ph > img{transform:scale(1.03)}
.mmnzh__sn{display:flex;justify-content:space-between;align-items:baseline;gap:14px}
.mmnzh__sn > b{font:400 clamp(22px,2.2cqi,30px)/1.15 var(--mmnz-head);letter-spacing:-.02em}
.mmnzh__for{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(28px,5cqi,80px);align-items:start}
.mmnzh__q{display:flex;flex-direction:column;gap:22px}
.mmnzh__q > blockquote{font:400 clamp(24px,2.6cqi,36px)/1.25 var(--mmnz-head);letter-spacing:-.02em;text-wrap:pretty}
.mmnzh__q > footer{display:flex;align-items:center;gap:14px;font-size:14.5px;color:var(--mmnz-soft)}
.mmnzh__q > footer b{display:block;font-weight:500;color:var(--mmnz-text)}
.mmnzh__cl > li{grid-template-columns:64px minmax(0,1fr)}
.mmnzh__cl > li > span:first-child{font:400 13px/1.6 var(--mmnz-mono);color:var(--mmnz-mute)}
.mmnzh__cl > li > span:last-child{display:flex;flex-direction:column}
.mmnzh__cl > li > span:last-child > small{font-size:14px;color:var(--mmnz-soft)}
.mmnzh__book{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px 40px}
.mmnzh__book > div:first-child{display:flex;flex-direction:column;gap:12px;max-width:640px}
@container (max-width:1000px){.mmnzh__hero{grid-template-columns:minmax(0,1fr)}.mmnzh__stage{aspect-ratio:7/5}.mmnzh__roll,.mmnzh__for{grid-template-columns:minmax(0,1fr)}.mmnzh__panel{position:relative;top:0}.mmnzh__pin{grid-template-columns:minmax(0,1fr);align-content:center;gap:12px}.mmnzh__steps > h2{margin-bottom:8px}.mmnzh__step{padding:8px 0 8px 18px}.mmnzh__step > span{display:none}.mmnzh__step::before{top:15px}.mmnzh__lab{height:50vh;min-height:280px}}
@container (max-width:720px){.mmnzh__sers{grid-template-columns:minmax(0,1fr)}.mmnzh__sers > a:first-child > .mmnz__ph{aspect-ratio:4/4.4}.mmnzh__stage{min-height:0}.mmnzh__wind{grid-template-columns:minmax(0,1fr) auto}.mmnzh__wind > button:first-child{display:none}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmnzh-css')) return;
  const s = document.createElement('style');
  s.id = 'mmnzh-css';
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
// ---- Negative scene ----
/* The camera, in three.js: a 6 x 6 medium-format SLR with a waist-level finder, a film magazine, an 80 mm lens with a
   ribbed focus ring, a winding knob and a film crank. The ground glass in the open hood shows the frame you choose,
   upside right and mirrored left to right, as a real finder shows it; the frame counter on the magazine follows the roll.
   Real-world render: one key light, a room environment, a rim light, contact shadows, leatherette, satin chrome, coated glass. */
export interface NZGl {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  ready: Promise<void>;
  resize(): void;
  setDark(dark: boolean): void;
  render(): void;
  dispose(): void;
}
export function nzStage(cv: HTMLCanvasElement, fov = 30): NZGl | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();
  scene.environment = env;
  scene.environmentIntensity = 0.8;
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.05, 60);
  const hemi = new THREE.HemisphereLight('#ffffff', '#d9dbde', 0.55);
  scene.add(hemi);
  const key = new THREE.DirectionalLight('#ffffff', 2.8);
  key.position.set(-2.6, 6.2, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -2.4, right: 2.4, top: 2.4, bottom: -2.4, near: 0.5, far: 16 });
  key.shadow.bias = -0.0005;
  key.shadow.radius = 9;
  key.shadow.blurSamples = 16;
  scene.add(key);
  const rim = new THREE.DirectionalLight('#ffffff', 1.1);
  rim.position.set(3.2, 2.2, -3.4);
  scene.add(rim);
  const floorMat = new THREE.ShadowMaterial({ color: '#000000', opacity: 0.22 });
  const floorGeo = new THREE.PlaneGeometry(30, 30);
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const ready = renderer.compileAsync(scene, camera).then(() => undefined, () => undefined);
  const resize = () => {
    const w = Math.max(1, cv.clientWidth), h = Math.max(1, cv.clientHeight);
    renderer.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  return {
    renderer,
    scene,
    camera,
    ready,
    resize,
    setDark(dark) {
      hemi.intensity = dark ? 0.32 : 0.55;
      hemi.groundColor.set(dark ? '#050505' : '#d9dbde');
      floorMat.opacity = dark ? 0.6 : 0.22;
      key.intensity = dark ? 2.5 : 2.8;
      rim.intensity = dark ? 2.2 : 1.1;
      scene.environmentIntensity = dark ? 0.62 : 0.8;
    },
    render() {
      renderer.render(scene, camera);
    },
    dispose() {
      env.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
/** Reads a CSS colour (any syntax, color-mix included) through a probe element. */
export function nzCssColor(root: HTMLElement, v: string) {
  const p = document.createElement('i');
  p.style.cssText = `position:absolute;visibility:hidden;color:${v}`;
  root.appendChild(p);
  const c = getComputedStyle(p).color;
  p.remove();
  const m = c.match(/[\d.]+/g) ?? ['228', '68', '68'];
  return new THREE.Color(+m[0]! / 255, +m[1]! / 255, +m[2]! / 255).convertSRGBToLinear();
}
/** Pebble-grain leatherette: a small tiling height map read as a bump map. */
function nzGrain() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#808080';
  g.fillRect(0, 0, 256, 256);
  let s = 3;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 2600; i++) {
    const x = r() * 256, y = r() * 256, rad = 1.2 + r() * 2.6, v = 120 + Math.floor(r() * 120);
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgb(${v},${v},${v})`);
    gr.addColorStop(1, 'rgba(128,128,128,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(x, y, rad, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}
/** Engraved scale on a ring: white figures on black, wrapped round a cylinder. */
function nzScale(marks: string[], dark: boolean, w = 2048, h = 128) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = dark ? '#141414' : '#c9cbcd';
  g.fillRect(0, 0, w, h);
  g.fillStyle = dark ? '#f2f1ed' : '#141414';
  g.font = `500 ${Math.round(h * 0.42)}px "DM Mono",Consolas,monospace`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  // the figures sit on the half of the ring that faces the viewer
  const span = w * 0.42, x0 = w * 0.04;
  marks.forEach((m, i) => {
    const x = x0 + (span * i) / Math.max(1, marks.length - 1);
    g.fillText(m, x, h * 0.5);
    g.fillRect(x - 1.5, h * 0.08, 3, h * 0.14);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
export interface NZCamera {
  group: THREE.Group;
  /** Shows a photo on the ground glass (null: the empty screen). */
  setGlass(img: HTMLImageElement | null, bw?: boolean): void;
  /** Sets the frame counter. */
  setCount(n: number): void;
  /** Turns the film crank once (the frame counter changes as it turns). */
  wind(): void;
  /** Steps the crank; true while it is turning. */
  step(dt: number): boolean;
  dispose(): void;
}
export function nzCamera(): NZCamera {
  const group = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const G = <T extends THREE.BufferGeometry>(g: T) => (geos.push(g), g);
  const Mt = <T extends THREE.Material>(m: T) => (mats.push(m), m);
  const grain = nzGrain();
  texs.push(grain);
  const chrome = Mt(new THREE.MeshStandardMaterial({ color: '#c4c7ca', metalness: 1, roughness: 0.3 }));
  const darkChrome = Mt(new THREE.MeshStandardMaterial({ color: '#2a2b2d', metalness: 0.9, roughness: 0.38 }));
  const leather = Mt(new THREE.MeshStandardMaterial({ color: '#141414', metalness: 0, roughness: 0.82, bumpMap: grain, bumpScale: 1.4 }));
  const paint = Mt(new THREE.MeshStandardMaterial({ color: '#111112', metalness: 0.35, roughness: 0.48 }));
  const rubber = Mt(new THREE.MeshStandardMaterial({ color: '#0d0d0d', metalness: 0, roughness: 0.7 }));
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = group) => {
    const m = new THREE.Mesh(G(geo), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const B = 0.92, H = 0.92, D = 0.78, y0 = 0.02 + H / 2;
  // body: satin chrome shell, leatherette on the sides and round the lens mount
  add(new RoundedBoxGeometry(B, H, D, 4, 0.05), chrome, 0, y0, 0);
  add(new RoundedBoxGeometry(0.014, H - 0.12, D - 0.14, 2, 0.006), leather, -B / 2 - 0.004, y0, 0);
  add(new RoundedBoxGeometry(0.014, H - 0.12, D - 0.14, 2, 0.006), leather, B / 2 + 0.004, y0, 0);
  add(new RoundedBoxGeometry(B - 0.1, H - 0.1, 0.014, 2, 0.006), leather, 0, y0, D / 2 + 0.004);
  // the bayonet plate and shutter release
  const plate = add(new THREE.CylinderGeometry(0.43, 0.43, 0.018, 64), chrome, 0, y0, D / 2 + 0.014);
  plate.rotation.x = Math.PI / 2;
  const rel = add(new THREE.CylinderGeometry(0.042, 0.042, 0.06, 28), chrome, B / 2 - 0.13, 0.2, D / 2 + 0.03);
  rel.rotation.x = Math.PI / 2;
  // winding knob on the right of the body, knurled edge
  const knob = new THREE.CylinderGeometry(0.2, 0.2, 0.08, 120, 1);
  {
    const p = knob.attributes.position!;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
      if (r > 0.19) {
        const a = Math.atan2(z, x), k = 1 + 0.025 * (Math.cos(a * 60) > 0 ? 1 : -1);
        p.setX(i, x * k);
        p.setZ(i, z * k);
      }
    }
    knob.computeVertexNormals();
  }
  const kn = add(knob, chrome, B / 2 + 0.05, y0 + 0.04, 0.02);
  kn.rotation.z = Math.PI / 2;
  const cap = add(new THREE.CylinderGeometry(0.12, 0.12, 0.012, 48), darkChrome, B / 2 + 0.096, y0 + 0.04, 0.02);
  cap.rotation.z = Math.PI / 2;
  // strap lugs
  for (const sx of [-1, 1]) {
    const lug = add(new THREE.TorusGeometry(0.036, 0.011, 10, 24), chrome, sx * (B / 2 + 0.02), y0 + 0.34, 0.2);
    lug.rotation.y = Math.PI / 2;
  }
  // film magazine behind the body
  const MD = 0.42, mz = -D / 2 - MD / 2 - 0.012;
  add(new RoundedBoxGeometry(B, H, MD, 4, 0.045), chrome, 0, y0, mz);
  add(new RoundedBoxGeometry(0.014, H - 0.12, MD - 0.1, 2, 0.006), leather, -B / 2 - 0.004, y0, mz);
  add(new RoundedBoxGeometry(0.014, H - 0.12, MD - 0.1, 2, 0.006), leather, B / 2 + 0.004, y0, mz);
  add(new RoundedBoxGeometry(B - 0.1, H - 0.1, 0.014, 2, 0.006), leather, 0, y0, mz - MD / 2 - 0.004);
  // the seam and the dark slide between body and magazine
  add(new THREE.BoxGeometry(B + 0.004, H - 0.02, 0.012), darkChrome, 0, y0, -D / 2 - 0.006);
  add(new THREE.BoxGeometry(0.62, 0.05, 0.016), paint, 0, H + 0.035, -D / 2 - 0.006);
  // frame counter window (right of the magazine)
  const cc = document.createElement('canvas');
  cc.width = 128;
  cc.height = 96;
  const ctex = new THREE.CanvasTexture(cc);
  ctex.colorSpace = THREE.SRGBColorSpace;
  texs.push(ctex);
  const cmat = Mt(new THREE.MeshStandardMaterial({ map: ctex, emissiveMap: ctex, emissive: '#ffffff', emissiveIntensity: 0.35, roughness: 0.2 }));
  const cw = add(new THREE.PlaneGeometry(0.13, 0.095), cmat, B / 2 + 0.013, y0 + 0.26, mz + 0.04);
  cw.rotation.y = Math.PI / 2;
  cw.castShadow = false;
  const bezel = add(new THREE.BoxGeometry(0.01, 0.125, 0.16), darkChrome, B / 2 + 0.007, y0 + 0.26, mz + 0.04);
  bezel.castShadow = false;
  // film crank: a disc and a folding arm with a knob
  const crank = new THREE.Group();
  crank.position.set(B / 2 + 0.03, y0 - 0.13, mz);
  group.add(crank);
  const disc = add(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 48), chrome, 0, 0, 0, crank);
  disc.rotation.z = Math.PI / 2;
  // the folding key lies flat on the disc, with a small finger knob at its end
  add(new THREE.BoxGeometry(0.022, 0.17, 0.042), darkChrome, 0.03, 0.05, 0, crank);
  const handle = add(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 20), paint, 0.05, 0.12, 0, crank);
  handle.rotation.z = Math.PI / 2;
  // the lens: mount ring, shutter ring with its scale, ribbed focus ring, distance scale, front barrel, coated glass
  const lens = new THREE.Group();
  lens.position.set(0, y0, D / 2 + 0.02);
  group.add(lens);
  const ring = (r: number, len: number, z: number, mat: THREE.Material, seg = 72) => {
    const m = add(new THREE.CylinderGeometry(r, r, len, seg, 1), mat, 0, 0, z + len / 2, lens);
    m.rotation.x = Math.PI / 2;
    return m;
  };
  ring(0.36, 0.05, 0, chrome);
  const shutterTex = nzScale(['1', '2', '4', '8', '15', '30', '60', '125', '250', '500'], true);
  texs.push(shutterTex);
  const shutterMat = Mt(new THREE.MeshStandardMaterial({ map: shutterTex, metalness: 0.2, roughness: 0.45 }));
  // a cylinder's side UVs run round it: put the printed half toward the viewer
  shutterTex.offset.x = 0.62;
  shutterTex.wrapS = THREE.RepeatWrapping;
  const sh = new THREE.Mesh(G(new THREE.CylinderGeometry(0.372, 0.372, 0.12, 96, 1, true)), shutterMat);
  sh.position.z = 0.05 + 0.06;
  sh.rotation.x = Math.PI / 2;
  lens.add(sh);
  ring(0.376, 0.02, 0.17, chrome);
  const focus = new THREE.CylinderGeometry(0.395, 0.395, 0.2, 240, 1);
  {
    const p = focus.attributes.position!;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
      if (r > 0.3) {
        const a = Math.atan2(z, x), k = 1 + 0.02 * Math.max(0, Math.cos(a * 40)) ** 0.6;
        p.setX(i, x * k);
        p.setZ(i, z * k);
      }
    }
    focus.computeVertexNormals();
  }
  const fm = add(focus, rubber, 0, 0, 0.19 + 0.1, lens);
  fm.rotation.x = Math.PI / 2;
  const distTex = nzScale(['∞', '30', '15', '8', '5', '3', '2', '1.5', '1', '0.9 m'], false);
  texs.push(distTex);
  distTex.offset.x = 0.62;
  distTex.wrapS = THREE.RepeatWrapping;
  const distMat = Mt(new THREE.MeshStandardMaterial({ map: distTex, metalness: 0.85, roughness: 0.34 }));
  const ds = new THREE.Mesh(G(new THREE.CylinderGeometry(0.362, 0.362, 0.07, 96, 1, true)), distMat);
  ds.position.z = 0.39 + 0.035;
  ds.rotation.x = Math.PI / 2;
  lens.add(ds);
  ring(0.345, 0.1, 0.46, paint);
  // name ring on the front face
  const nc = document.createElement('canvas');
  nc.width = nc.height = 512;
  const ng = nc.getContext('2d')!;
  ng.fillStyle = '#121212';
  ng.fillRect(0, 0, 512, 512);
  ng.fillStyle = '#e8e8e6';
  ng.font = '500 30px "DM Mono",Consolas,monospace';
  ng.textAlign = 'center';
  ng.textBaseline = 'middle';
  const label = '1:2.8   f = 80 mm   No 4471062';
  for (let i = 0; i < label.length; i++) {
    const a = -Math.PI * 0.92 + (i / label.length) * Math.PI * 1.1;
    ng.save();
    ng.translate(256 + Math.cos(a) * 214, 256 + Math.sin(a) * 214);
    ng.rotate(a + Math.PI / 2);
    ng.fillText(label[i]!, 0, 0);
    ng.restore();
  }
  const ntex = new THREE.CanvasTexture(nc);
  ntex.colorSpace = THREE.SRGBColorSpace;
  texs.push(ntex);
  const face = add(new THREE.RingGeometry(0.235, 0.345, 96), Mt(new THREE.MeshStandardMaterial({ map: ntex, metalness: 0.3, roughness: 0.5 })), 0, 0, 0.561, lens);
  face.castShadow = false;
  // recessed black inner barrel and the coated front element
  ring(0.235, 0.05, 0.52, rubber);
  const glassMat = Mt(new THREE.MeshPhysicalMaterial({ color: '#05070a', metalness: 0, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [260, 520], envMapIntensity: 1.6 }));
  const g = add(new THREE.SphereGeometry(0.5, 64, 16, 0, Math.PI * 2, 0, 0.48), glassMat, 0, 0, 0.555 - 0.5 + 0.005, lens);
  g.rotation.x = Math.PI / 2;
  g.scale.set(1, 1, 0.6);
  g.castShadow = false;
  // waist-level finder: a frame on top, the hood standing open, the ground glass inside
  const fy = 0.02 + H;
  add(new THREE.BoxGeometry(0.86, 0.06, 0.74), paint, 0, fy + 0.03, -0.01);
  const gc = document.createElement('canvas');
  gc.width = gc.height = 768;
  const gtex = new THREE.CanvasTexture(gc);
  gtex.colorSpace = THREE.SRGBColorSpace;
  gtex.anisotropy = 8;
  texs.push(gtex);
  const gmat = Mt(new THREE.MeshStandardMaterial({ color: '#000000', emissive: '#ffffff', emissiveMap: gtex, emissiveIntensity: 0.95, roughness: 0.28, metalness: 0 }));
  const glass = add(new THREE.PlaneGeometry(0.64, 0.64), gmat, 0, fy + 0.062, -0.01);
  glass.rotation.x = -Math.PI / 2;
  glass.castShadow = false;
  const panel = (w: number, h: number, x: number, z: number, ry: number) => {
    const m = add(new THREE.BoxGeometry(w, h, 0.012), paint, x, fy + 0.06 + h / 2, z);
    m.rotation.y = ry;
    return m;
  };
  panel(0.8, 0.24, 0, -0.37, 0);
  panel(0.8, 0.16, 0, 0.35, 0);
  // the side panels slope from the tall back to the low front
  const sideShape = new THREE.Shape();
  sideShape.moveTo(-0.36, 0);
  sideShape.lineTo(0.36, 0);
  sideShape.lineTo(0.36, 0.16);
  sideShape.lineTo(-0.36, 0.24);
  sideShape.closePath();
  const sideGeo = G(new THREE.ExtrudeGeometry(sideShape, { depth: 0.012, bevelEnabled: false }));
  for (const sx of [-1, 1]) {
    const m = new THREE.Mesh(sideGeo, paint);
    m.rotation.y = Math.PI / 2;
    m.position.set(sx * 0.4 - 0.006, fy + 0.06, -0.01);
    m.castShadow = true;
    group.add(m);
  }
  // the magnifier, folded down in front of the screen
  group.position.set(0, 0, 0.12);
  // ground glass painting
  const paint2 = (img: HTMLImageElement | null, bw = false) => {
    const c = gc.getContext('2d')!;
    const S = 768;
    c.fillStyle = '#0d0d0c';
    c.fillRect(0, 0, S, S);
    if (img && img.naturalWidth) {
      const s = Math.min(img.naturalWidth, img.naturalHeight);
      c.save();
      // a waist-level finder shows the scene upright but mirrored left to right
      c.translate(S, 0);
      c.scale(-1, 1);
      c.filter = bw ? 'grayscale(1) contrast(1.06) brightness(.92)' : 'brightness(.94) saturate(.92)';
      c.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, S, S);
      c.restore();
    }
    // the screen's falloff toward its corners
    const v = c.createRadialGradient(S / 2, S / 2, S * 0.25, S / 2, S / 2, S * 0.74);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(0,0,0,.62)');
    c.fillStyle = v;
    c.fillRect(0, 0, S, S);
    // focusing grid and the centre spot
    c.strokeStyle = 'rgba(235,235,230,.32)';
    c.lineWidth = 2;
    for (const k of [1 / 3, 2 / 3]) {
      c.beginPath();
      c.moveTo(S * k, 0);
      c.lineTo(S * k, S);
      c.moveTo(0, S * k);
      c.lineTo(S, S * k);
      c.stroke();
    }
    c.beginPath();
    c.arc(S / 2, S / 2, S * 0.07, 0, Math.PI * 2);
    c.stroke();
    gtex.needsUpdate = true;
  };
  let count = 1, shownCount = 1;
  const paintCount = (n: number) => {
    const c = cc.getContext('2d')!;
    c.fillStyle = '#0a0a0a';
    c.fillRect(0, 0, 128, 96);
    c.fillStyle = '#f2f2f0';
    c.font = '500 62px "DM Mono",Consolas,monospace';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(String(n), 64, 52);
    ctex.needsUpdate = true;
  };
  paint2(null);
  paintCount(1);
  let turn = 0, target = 0;
  return {
    group,
    setGlass: paint2,
    setCount(n) {
      count = n;
      if (Math.abs(target - turn) < 0.01) {
        shownCount = n;
        paintCount(n);
      }
    },
    wind() {
      target += Math.PI * 2;
    },
    step(dt) {
      if (Math.abs(target - turn) < 0.001) return false;
      turn += Math.min(target - turn, dt * Math.PI * 3.2);
      crank.rotation.x = -turn;
      // the counter clicks over half way round
      if (shownCount !== count && (target - turn) < Math.PI) {
        shownCount = count;
        paintCount(count);
      }
      return true;
    },
    dispose() {
      geos.forEach((x) => x.dispose());
      mats.forEach((x) => x.dispose());
      texs.forEach((x) => x.dispose());
    },
  };
}
// ---- end Negative scene ----
const STEPS: [string, string][] = [
  ['Exposed', 'Twelve frames on a roll of 120, the old pier at Bunessan at 1/125 and f/8.'],
  ['Developed and contacted', 'Developed the same week and printed strip by strip on one sheet, every frame at its own size.'],
  ['Marked in china marker', 'The keeper circled, crop corners drawn a hair inside the top edge.'],
  ['Printed on fibre paper', '40 by 40 cm in the studio darkroom, signed and numbered in an edition of 15.'],
];

export function createNegativeHome(host: HTMLElement, opts: NegativeHomeOptions = {}): NegativeHome {
  injectCss();
  const P = opts.photos;
  const T = nzTimers();
  const reduced = nzReduced();
  const roll = nzSeriesBy('last-sailing');
  const root = nzRoot('mmnzh', `${NZ_ME.name}, photographer`, opts.dark, opts.assets);
  const assets = (opts.assets ?? NZ_ASSETS).replace(/\/?$/, '/');
  const m = NZ_ME;
  const years = 2026 - m.since;
  const shown = [nzSeriesBy('last-sailing'), nzSeriesBy('the-yard'), nzSeriesBy('after-rain')];
  const fl = roll.frames;
  root.innerHTML = `${nzNav('home')}
  <section class="mmnz__w mmnzh__hero">
    <div class="mmnzh__copy">
      <h1>${nzLines(['Photographs of', 'people at work,', 'made on 120 film'])}</h1>
      <p class="mmnz__lead">${m.name} is a documentary and portrait photographer in Glasgow. She has shot the island ferries, the Govan yards and the crews who fish for a living, and she develops and prints every roll herself.</p>
      <div class="mmnzh__acts"><a class="mmnz__btn" href="#" data-nav="commissions" data-magnet>Book a shoot</a><a class="mmnz__btn mmnz__btn--line" href="#" data-nav="work">See the work</a></div>
      <div class="mmnzh__by"><span><b>${years}</b>years on film</span><span><b>${NZ_SERIES.length}</b>published series</span><span><b>48 h</b>to contact sheets</span></div>
    </div>
    <div class="mmnzh__stagewrap">
      <div class="mmnzh__stage" data-stage><canvas aria-hidden="true"></canvas><div class="mmnzh__fb" data-fb hidden><img alt="A medium-format camera with its waist-level finder open" src="${assets}camera.webp" decoding="async"></div></div>
      <div class="mmnzh__wind"><button type="button" data-prev aria-label="Previous frame">Back</button><div class="mmnzh__gg" aria-live="polite"><span class="mmnzh__cnt">Frame <b data-cnt>1</b> of ${fl.length}, roll ${roll.roll}</span><span data-gg></span></div><button type="button" data-wind>Wind on</button></div>
    </div>
  </section>
  ${nzRebate(1, roll.stock)}
  <section class="mmnz__sec"><div class="mmnz__w">
    <div class="mmnz__head"><div><h2>Roll ${roll.roll}, straight from the darkroom</h2><p class="mmnz__lead">${roll.title}, ${roll.place}. Move the loupe over the strips. Choose a frame to circle it and open it full size; your marks stay on the sheet while you look round the site.</p></div></div>
    <div class="mmnzh__roll"><div data-sheet></div>
      <aside class="mmnzh__panel" aria-label="The sheet">
        <div class="mmnzh__under" aria-live="polite" data-under></div>
        <div><span class="mmnz__edge" data-mkh></span><ul class="mmnzh__mk" data-mk></ul></div>
        <a class="mmnz__btn mmnz__btn--line" href="#" data-nav="contact">Ask about a print</a>
      </aside></div>
  </div></section>
  <section class="mmnzh__runway mmnz__band" data-runway aria-label="From the roll to the print"><div class="mmnz__w mmnzh__pin" data-pin>
    <div class="mmnzh__steps"><h2>From the roll to the print</h2>${STEPS.map(([a, b], i) => `<div class="mmnzh__step" data-step="${i}"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
    <div class="mmnzh__lab" data-lab><div class="mmnzh__light" data-light></div>
      <div class="mmnzh__fs" data-fs><div class="mmnzh__film" data-film>${[4, 5, 6].map((i) => `<span data-sf="${i}"><img class="neg" src="${nzSrc(P, fl[i]!.key, 640, 640)}" alt="" loading="lazy" decoding="async" draggable="false"><i data-om></i><img class="pos" src="${nzSrc(P, fl[i]!.key, 640, 640)}" alt="" loading="lazy" decoding="async" draggable="false"></span>`).join('')}<em>▸ 5   ${roll.stock}   6   ▸ 6A</em><em>${roll.roll}  ▸ 7</em></div></div>
      <svg aria-hidden="true"><path data-ring/><path data-crop/></svg>
      <figure class="mmnzh__print" data-print><img src="${nzSrc(P, fl[5]!.key, 1100, 1100)}" alt="${nzEsc(fl[5]!.title)}, printed with a white border" loading="lazy" decoding="async"><span><span>6/15</span><span>${m.name}, ${roll.year}</span></span></figure>
    </div>
  </div></section>
  <section class="mmnz__sec"><div class="mmnz__w">
    <div class="mmnz__head"><div><h2>Series</h2><p class="mmnz__lead">Long projects shot over months, and commissions that turned into more.</p></div><a class="mmnz__btn mmnz__btn--line" href="#" data-nav="work">All ${NZ_SERIES.length} series</a></div>
    <div class="mmnzh__sers">${shown.map((s, i) => `<a href="#" data-nav="${i === 0 ? 'series' : 'work'}"><span class="mmnz__ph${s.tone === 'bw' ? ' bw' : ''}" data-mask>${nzImg(P, s.frames[i === 0 ? 5 : 0]!.key, i === 0 ? 1100 : 900, `${s.title}: ${s.frames[i === 0 ? 5 : 0]!.title}`)}</span><span class="mmnzh__sn"><b>${s.title}</b><span class="mmnz__edge">${s.year}, ${s.format}</span></span><span class="mmnz__soft">${s.place}${s.client ? `, for ${s.client}` : ''}</span></a>`).join('')}</div>
  </div></section>
  <section class="mmnz__sec mmnz__band"><div class="mmnz__w mmnzh__for">
    <figure class="mmnzh__q"><blockquote>“She sent the contact sheets the morning after the last shift, with eleven frames circled. We ran nine of them over twelve pages and changed the cover to fit.”</blockquote><footer><span><b>Eilidh Ross</b>Picture editor, The Clyde Quarterly, issue 18</span></footer></figure>
    <div><h3 style="margin-bottom:14px">Commissioned by</h3><ul class="mmnz__rows mmnzh__cl">${NZ_CLIENTS.slice(0, 5).map(([y, c, b]) => `<li><span>${y}</span><span>${c}<small>${b}</small></span></li>`).join('')}</ul></div>
  </div></section>
  <section class="mmnz__sec"><div class="mmnz__w mmnzh__book"><div><h2>Booking shoots from January 2027</h2><p class="mmnz__lead">Portrait sessions, editorial days and annual reports, on film or digital. The quote works itself out as you choose.</p></div><div class="mmnzh__acts"><a class="mmnz__btn" href="#" data-nav="commissions">Work out a quote</a><a class="mmnz__btn mmnz__btn--line" href="mailto:${m.email}">${m.email}</a></div></div></section>
  ${nzFoot()}`;
  host.appendChild(root);
  const offs: (() => void)[] = [nzWire(root, opts.onNavigate)];
  nzEnter(root);
  offs.push(nzMagnet(root.querySelector<HTMLElement>('[data-magnet]')));
  offs.push(nzMasks([...root.querySelectorAll<HTMLElement>('[data-mask]')]));
  // ---- frame state shared by the camera, the wind-on bar and the sheet ----
  let cur = 5;
  const cntEl = root.querySelector<HTMLElement>('[data-cnt]')!;
  const ggEl = root.querySelector<HTMLElement>('[data-gg]')!;
  const imgs = new Map<string, HTMLImageElement>();
  const photo = (key: string, then: () => void) => {
    let im = imgs.get(key);
    if (!im) {
      im = new Image();
      im.crossOrigin = 'anonymous';
      im.decoding = 'async';
      im.addEventListener('load', then, { once: true });
      im.src = nzSrc(P, key, 720, 720);
      imgs.set(key, im);
    } else if (!im.complete) im.addEventListener('load', then, { once: true });
    return im.complete && im.naturalWidth ? im : null;
  };
  // ---- the hero camera ----
  const stageEl = root.querySelector<HTMLElement>('[data-stage]')!;
  const cv = stageEl.querySelector<HTMLCanvasElement>(':scope > canvas')!;
  const fb = stageEl.querySelector<HTMLElement>('[data-fb]')!;
  type Scene = { st: NZGl; cam: NZCamera; frame(t: number): boolean; look(x: number, y: number): void; dispose(): void };
  let sc: Scene | null = null;
  const glass = () => {
    if (!sc) return;
    const f = fl[cur]!;
    sc.cam.setGlass(photo(f.key, glass), NZ_BW.has(f.key));
    kick();
  };
  const build = (): Scene | null => {
    const st = nzStage(cv, 26);
    if (!st) return null;
    st.setDark(root.classList.contains('mmnz--dark'));
    const cam = nzCamera();
    const world = new THREE.Group();
    world.add(cam.group);
    st.scene.add(world);
    let lx = 0, ly = 0, tlx = 0, tly = 0, last = 0;
    const place = () => {
      const narrow = cv.clientWidth < 520;
      st.camera.fov = narrow ? 30 : 26;
      st.camera.position.set(2.3 + lx * 0.25, 2.75 - ly * 0.2, narrow ? 3.6 : 3.1);
      st.camera.lookAt(0.05, 0.55, 0.05);
      st.camera.updateProjectionMatrix();
    };
    return {
      st,
      cam,
      look(x, y) {
        tlx = x;
        tly = y;
      },
      frame(t) {
        const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016);
        last = t;
        lx += (tlx - lx) * 0.08;
        ly += (tly - ly) * 0.08;
        world.rotation.y = -0.18 + lx * 0.12 + (reduced ? 0 : Math.sin(t / 2200) * 0.03);
        world.rotation.x = ly * 0.05;
        place();
        const turning = cam.step(dt);
        return turning || Math.abs(tlx - lx) + Math.abs(tly - ly) > 0.002;
      },
      dispose() {
        cam.dispose();
        st.dispose();
      },
    };
  };
  let raf = 0, heroOn = false, idleAt = 0;
  const loop = (t: number) => {
    raf = 0;
    if (!sc || !heroOn) return;
    const moving = sc.frame(t);
    if (moving || t - idleAt > 33) {
      idleAt = t;
      sc.st.render();
    }
    if (!reduced || moving) raf = requestAnimationFrame(loop);
  };
  function kick() {
    if (sc && heroOn && !raf) raf = requestAnimationFrame(loop);
  }
  const start = () => {
    if (sc || fb.dataset.on) return;
    sc = build();
    if (!sc) {
      fb.hidden = false;
      fb.dataset.on = '1';
      return;
    }
    const mine = sc;
    glass();
    mine.cam.setCount(cur + 1);
    mine.st.ready.then(() => {
      if (sc !== mine) return;
      cv.classList.add('on');
      mine.frame(performance.now());
      mine.st.render();
      kick();
    });
  };
  const setFrame = (i: number, wind = false) => {
    cur = (i + fl.length) % fl.length;
    nzShared({ glass: cur });
    nzRoll(cntEl, String(cur + 1));
    ggEl.textContent = `On the ground glass: ${fl[cur]!.title}`;
    if (sc) {
      sc.cam.setCount(cur + 1);
      if (wind) sc.cam.wind();
      glass();
    }
  };
  root.querySelector('[data-wind]')!.addEventListener('click', () => {
    sheet.stop();
    setFrame(cur + 1, true);
    sheet.look(cur);
  });
  root.querySelector('[data-prev]')!.addEventListener('click', () => {
    sheet.stop();
    setFrame(cur - 1);
    sheet.look(cur);
  });
  const pointer = (e: PointerEvent) => {
    if (!sc || e.pointerType !== 'mouse') return;
    const r = stageEl.getBoundingClientRect();
    if (e.clientY > r.bottom + 200) return;
    sc.look(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2)), Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2)));
    kick();
  };
  root.addEventListener('pointermove', pointer);
  offs.push(() => root.removeEventListener('pointermove', pointer));
  // ---- the contact sheet, the panel and the viewer ----
  const under = root.querySelector<HTMLElement>('[data-under]')!;
  const mkEl = root.querySelector<HTMLElement>('[data-mk]')!;
  const showUnder = (i: number | null) => {
    const f = fl[i ?? cur]!;
    under.innerHTML = `<span class="mmnz__edge">${i === null ? 'Last looked at' : 'Under the loupe'}: frame ${(i ?? cur) + 1}</span><b>${nzEsc(f.title)}</b><span>${nzEsc(f.place)}, ${f.date}. ${f.exp}.</span>`;
  };
  const viewer = nzViewer(root, P, {
    marked: (s, i) => sheet.marks().includes(i) && s.id === roll.id,
    onMark: (_s, i, on) => sheet.toggle(i, on),
    onShow: (_s, i) => setFrame(i),
  });
  const listMarks = (ms: number[]) => {
    root.querySelector('[data-mkh]')!.textContent = ms.length ? `Marked on this sheet: ${ms.length} of ${fl.length}` : 'No frames marked yet';
    mkEl.innerHTML = ms.map((i) => `<li><button type="button" data-open="${i}"><span>${nzImg(P, fl[i]!.key, 120, '')}</span><span>${nzEsc(fl[i]!.title)}<small>Frame ${i + 1}, ${nzEsc(fl[i]!.place)}</small></span></button></li>`).join('');
  };
  const sheet = nzSheet(root.querySelector<HTMLElement>('[data-sheet]')!, roll, {
    photos: P,
    marked: [5, 9],
    crossed: [3],
    autoplay: !!opts.autoplay,
    onLook: (i) => {
      showUnder(i);
      if (i !== null && i !== cur) setFrame(i);
    },
    onPick: (i) => viewer.open(roll, i, sheet.frameEl(i)),
    onMarks: listMarks,
  });
  mkEl.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-open]');
    if (b) viewer.open(roll, +b.dataset.open!, sheet.frameEl(+b.dataset.open!));
  });
  listMarks(sheet.marks());
  showUnder(null);
  setFrame(cur);
  // ---- the story: one frame from the roll to the print ----
  const runway = root.querySelector<HTMLElement>('[data-runway]')!;
  const pin = root.querySelector<HTMLElement>('[data-pin]')!;
  const lab = root.querySelector<HTMLElement>('[data-lab]')!;
  const light = root.querySelector<HTMLElement>('[data-light]')!;
  const fs = root.querySelector<HTMLElement>('[data-fs]')!;
  const film = root.querySelector<HTMLElement>('[data-film]')!;
  const negs = [...film.querySelectorAll<HTMLImageElement>('img.neg')];
  const oms = [...film.querySelectorAll<HTMLElement>('[data-om]')];
  const poss = [...film.querySelectorAll<HTMLImageElement>('img.pos')];
  const mid = film.querySelector<HTMLElement>('[data-sf="5"]')!;
  const ringP = lab.querySelector<SVGPathElement>('[data-ring]')!;
  const cropP = lab.querySelector<SVGPathElement>('[data-crop]')!;
  const print = lab.querySelector<HTMLElement>('[data-print]')!;
  const stepEls = [...root.querySelectorAll<HTMLElement>('[data-step]')];
  const svg = lab.querySelector('svg')!;
  let geo = { w: 0, h: 0, mx: 0, my: 0, ms: 0, pw: 0, px: 0, py: 0, rl: 1, cl: 1 };
  const layout = () => {
    const L = lab.getBoundingClientRect(), k = L.width / lab.offsetWidth || 1;
    const b = mid.getBoundingClientRect();
    const w = lab.offsetWidth, h = lab.offsetHeight;
    const mx = (b.left - L.left) / k, my = (b.top - L.top) / k, ms = b.width / k;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    ringP.setAttribute('d', nzRing(mx + ms / 2, my + ms / 2, ms * 0.62, ms * 0.62, 7));
    cropP.setAttribute('d', nzCrop(mx, my, ms, ms, 0.1));
    const pw = Math.min(w * 0.62, h * 0.72);
    print.style.width = `${pw}px`;
    geo = { w, h, mx, my, ms, pw, px: (w - pw) / 2, py: (h - pw * 1.2) / 2, rl: ringP.getTotalLength(), cl: cropP.getTotalLength() };
    ringP.style.strokeDasharray = `${geo.rl}`;
    cropP.style.strokeDasharray = `${geo.cl}`;
  };
  const cl = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const ez = (x: number) => x * x * (3 - 2 * x);
  const draw = (p: number) => {
    if (!geo.w) layout();
    const s = p * STEPS.length;
    const i = Math.min(STEPS.length - 1, Math.floor(s));
    stepEls.forEach((el, k) => {
      el.classList.toggle('on', k === i);
      el.classList.toggle('done', k < i);
    });
    // 0-1 negative on the lightbox; 1-2 the positive comes through; 2-3 the marks; 3-4 the print lifts off the sheet
    const pos = ez(cl(s - 1.05));
    poss.forEach((im) => (im.style.opacity = pos.toFixed(3)));
    negs.forEach((im) => (im.style.opacity = (1 - pos).toFixed(3)));
    oms.forEach((im) => (im.style.opacity = (0.88 * (1 - pos)).toFixed(3)));
    // colour negative base is orange on the lightbox; the contact print turns the rebate black
    film.style.background = `rgb(${Math.round(176 - 170 * pos)} ${Math.round(92 - 86 * pos)} ${Math.round(44 - 38 * pos)})`;
    film.style.color = pos > 0.5 ? '#bdb7ab' : '#3a1d0a';
    const mk = cl((s - 2.1) / 0.6), cr = cl((s - 2.5) / 0.45);
    ringP.style.strokeDashoffset = `${geo.rl * (1 - mk)}`;
    cropP.style.strokeDashoffset = `${geo.cl * (1 - cr)}`;
    const pr = ez(cl((s - 3.05) / 0.75));
    light.style.opacity = (1 - pr).toFixed(3);
    fs.style.opacity = (1 - pr * 0.92).toFixed(3);
    svg.style.opacity = (1 - pr).toFixed(3);
    // the print starts on the circled frame and grows to the middle of the stage
    const sx = geo.ms / geo.pw;
    const x = geo.mx - geo.pw * 0.06 * sx + (geo.px - (geo.mx - geo.pw * 0.06 * sx)) * pr;
    const y = geo.my - geo.pw * 0.06 * sx + (geo.py - (geo.my - geo.pw * 0.06 * sx)) * pr;
    const sc2 = sx + (1 - sx) * pr;
    print.style.opacity = cl(pr * 3).toFixed(3);
    print.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${sc2.toFixed(4)})`;
  };
  const sizeRun = () => {
    if (reduced) {
      pin.style.position = 'relative';
      runway.style.height = '';
      pin.style.height = '';
      return;
    }
    const scr = nzScroller(runway);
    const vh = Math.max(460, Math.min(900, scr ? scr.clientHeight : window.innerHeight));
    pin.style.height = `${vh}px`;
    runway.style.height = `${Math.round(vh * (runway.clientWidth < 700 ? 3.2 : 3.8))}px`;
  };
  sizeRun();
  let lastP = -1;
  offs.push(
    nzWhileSeen(runway, () => {
      if (reduced) return;
      const p = nzProgress(runway);
      if (Math.abs(p - lastP) > 0.0004) {
        lastP = p;
        draw(p);
      }
    }),
  );
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
    sc?.st.resize();
    sc?.st.render();
    geo.w = 0;
    sizeRun();
    draw(reduced ? 1 : Math.max(0, lastP));
  }) : null;
  ro?.observe(stageEl);
  ro?.observe(lab);
  draw(reduced ? 1 : 0);
  if (typeof IntersectionObserver !== 'undefined') {
    const io = new IntersectionObserver((es) => {
      heroOn = es.some((e) => e.isIntersecting);
      if (heroOn) {
        start();
        kick();
      }
    });
    io.observe(stageEl);
    offs.push(() => io.disconnect());
  } else {
    heroOn = true;
    start();
  }
  return {
    showFrame(i) {
      setFrame(i);
      sheet.look(cur);
    },
    destroy() {
      T.clear();
      cancelAnimationFrame(raf);
      ro?.disconnect();
      offs.forEach((f) => f());
      sheet.destroy();
      viewer.destroy();
      const a = sc;
      sc = null;
      if (a) a.st.ready.then(() => a.dispose());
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
