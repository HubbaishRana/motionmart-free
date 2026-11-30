/*!
 * Week · Motionmart · Fortnight app kit
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * The week on the same elastic grid as the day: the ISO week number set as the big numeral, three or seven days,
 * one now line across the week (strong in today's column). Drag an event to another day or time: it lifts, snaps
 * to 15 minutes and to the day columns, and shows a clash while it passes over something; drop it and Undo is one
 * tap away. Ctrl and scroll (or a pinch) zooms the hours. Keyboard: Enter on an event, then arrow keys move it.
 * No dependencies.
 */
export interface FortnightWeekOptions {
  dark?: boolean;
  autoplay?: boolean;
  photos?: FNPhotos;
  /** Any day in the week to show (default: today in the demo). */
  day?: string;
  /** 3 or 7 days (default 3; the 7-day grid is for a quick look). */
  days?: 3 | 7;
  onEvent?: (id: string) => void;
  onMove?: (m: { id: string; day: string; start: string; end: string }) => void;
  onTab?: (i: number) => void;
}
export interface FortnightWeek {
  setDays(n: 3 | 7): void;
  destroy(): void;
}
const CSS = `
.mmfnwk .mmfn__alm{min-height:74px}
.mmfnwk__seg{width:150px;margin-top:4px}
.mmfnwk__days{display:grid;grid-template-columns:40px repeat(var(--n),minmax(0,1fr));padding:12px 4px 6px 0;box-shadow:inset 0 -1px 0 var(--mmfn-rule)}
.mmfnwk__days > button{display:grid;justify-items:center;gap:2px;padding:2px 0;border-radius:8px}
.mmfnwk__days > button > small{font-size:11px;font-weight:500;color:var(--mmfn-faint)}
.mmfnwk__days > button > b{font:400 19px/1.2 var(--mmfn-num);font-variant-numeric:tabular-nums}
.mmfnwk__days > button.mmfnwk--today > b,.mmfnwk__days > button.mmfnwk--today > small{color:var(--mmfn-now)}
.mmfnwk__grid{position:relative;--hh:44px;height:calc(var(--hh) * 24 + 20px);margin-bottom:96px;touch-action:pan-y}
.mmfnwk__hr{position:absolute;left:40px;right:0;top:calc(var(--m) * var(--hh) / 60 + 10px);height:1px;background:var(--mmfn-rule)}
.mmfnwk__vr{position:absolute;top:10px;bottom:10px;width:1px;left:calc(40px + (100% - 44px) * var(--c) / var(--n));background:var(--mmfn-rule2)}
.mmfnwk__hl{position:absolute;left:0;width:34px;top:calc(var(--m) * var(--hh) / 60 + 10px);transform:translateY(-50%);text-align:right;font-size:11px;color:var(--mmfn-faint);font-variant-numeric:tabular-nums}
.mmfnwk__ev{position:absolute;z-index:2;top:calc(var(--m) * var(--hh) / 60 + 11px);height:calc(var(--d) * var(--hh) / 60 - 2px);left:calc(40px + (100% - 44px) * (var(--c) + var(--l)) / var(--n) + 1px);width:calc((100% - 44px) * var(--w) / var(--n) - 3px);min-height:12px;padding:3px 4px 0 5px;border-radius:5px;background:color-mix(in srgb,var(--c2) var(--mmfn-evk),var(--mmfn-paper));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c2) var(--mmfn-evl),transparent);overflow:hidden;text-align:left;font-size:10px;line-height:1.2;font-weight:500;overflow-wrap:normal;word-break:normal;touch-action:none;transition:transform .2s cubic-bezier(.3,1.3,.5,1),box-shadow .2s,opacity .2s}
.mmfnwk__ev > span{display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden}
.mmfnwk__ev > small{display:block;margin-top:1px;font-size:10px;font-weight:400;color:var(--mmfn-soft)}
.mmfnwk--three .mmfnwk__ev{font-size:12.5px;padding:4px 6px 0 7px}
.mmfnwk--three .mmfnwk__ev > small{font-size:11.5px}
.mmfnwk__ev.mmfn__ev--past{color:var(--mmfn-soft)}
.mmfnwk__ev--lift{opacity:.35}
.mmfnwk__ev--new{animation:mmfn-pop .5s cubic-bezier(.2,1.4,.4,1) both}
.mmfnwk__trv{position:absolute;z-index:1;top:calc(var(--m) * var(--hh) / 60 + 11px);height:calc(var(--d) * var(--hh) / 60 - 1px);left:calc(40px + (100% - 44px) * var(--c) / var(--n) + 1px);width:calc((100% - 44px) / var(--n) - 3px);border-radius:5px 5px 0 0;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--c2) 30%,transparent) 0 1px,transparent 1px 5px)}
.mmfnwk__now{position:absolute;z-index:4;left:40px;right:0;top:calc(var(--m) * var(--hh) / 60 + 10px);height:1px;background:color-mix(in srgb,var(--mmfn-now) 35%,transparent);pointer-events:none}
.mmfnwk__now > i{position:absolute;top:-.75px;height:2.5px;left:calc((100% - 4px) * var(--c) / var(--n));width:calc((100% - 4px) / var(--n));background:var(--mmfn-now);border-radius:2px}
.mmfnwk__now > i::before{content:"";position:absolute;left:-3px;top:-2.5px;width:7px;height:7px;border-radius:50%;background:var(--mmfn-now)}
.mmfnwk__now > b{position:absolute;right:calc(100% + 2px);top:50%;transform:translateY(-50%);padding:1px 3px;border-radius:4px;background:var(--mmfn-now);color:var(--mmfn-ink);font-size:10px;font-weight:600;font-variant-numeric:tabular-nums}
.mmfnwk__ghost{position:absolute;z-index:6;top:calc(var(--m) * var(--hh) / 60 + 11px);height:calc(var(--d) * var(--hh) / 60 - 2px);left:calc(40px + (100% - 44px) * var(--c) / var(--n) + 1px);width:calc((100% - 44px) / var(--n) - 3px);padding:3px 5px;border-radius:5px;background:color-mix(in srgb,var(--c2) calc(var(--mmfn-evk) + 8%),var(--mmfn-paper));box-shadow:inset 0 0 0 1.5px var(--mmfn-text),0 10px 24px -8px rgb(0 0 0/.35);font-size:10.5px;font-weight:600;line-height:1.2;pointer-events:none;transform:scale(1.04);transition:top .12s cubic-bezier(.3,1.2,.5,1),left .12s cubic-bezier(.3,1.2,.5,1);overflow:hidden}
.mmfnwk__ghost--clash{box-shadow:inset 0 0 0 1.5px var(--mmfn-warn),0 10px 24px -8px rgb(0 0 0/.35)}
.mmfnwk__tip{position:absolute;z-index:31;left:50%;top:50px;display:flex;align-items:center;gap:6px;max-width:calc(100% - 32px);padding:7px 12px;border-radius:10px;background:var(--mmfn-hud);color:var(--mmfn-hudx);font-size:13px;font-weight:500;white-space:nowrap;transform:translate(-50%,-6px);opacity:0;transition:opacity .2s,transform .3s cubic-bezier(.2,1.2,.4,1);pointer-events:none}
.mmfnwk__tip--on{opacity:1;transform:translate(-50%,0)}
.mmfnwk__tip > svg{flex:none;width:15px;height:15px;color:#ffb35c}
.mmfnwk__tip > span{overflow:hidden;text-overflow:ellipsis}
`;
// ---- Fortnight kit (one engine for every Fortnight screen: theme, platform chrome, lists, sheets, data) ----
// Built to the pro-app skill: standard navigation, labelled tab bar, grouped lists before cards, no splash.
const FN_CSS = `
.mmfn,.mmfn *,.mmfn *::before,.mmfn *::after{box-sizing:border-box}
.mmfn{--mmfn-a:var(--fortnight-accent,#cd3b1d);--mmfn-ink:var(--fortnight-ink,#ffffff);--mmfn-bg:#f2f2f6;--mmfn-card:#ffffff;--mmfn-fill:rgb(118 118 128/.12);--mmfn-fill2:rgb(118 118 128/.07);--mmfn-line:rgb(60 60 67/.14);--mmfn-text:#111114;--mmfn-soft:rgb(60 60 67/.66);--mmfn-faint:rgb(60 60 67/.38);--mmfn-tabx:#8e8e93;--mmfn-at:color-mix(in srgb,var(--mmfn-a) 80%,#000);--mmfn-tint:color-mix(in srgb,var(--mmfn-a) 11%,transparent);--mmfn-bar:rgb(249 249 251/.86);--mmfn-thumb:#ffffff;--mmfn-red:#d92d20;--mmfn-green:#1f8a3e;--mmfn-orange:#b85b00;--mmfn-hud:#1c1c1e;--mmfn-hudx:#ffffff;--mmfn-float:0 -1px 0 rgb(0 0 0/.04),0 -18px 40px -20px rgb(0 0 0/.28);--mmfn-num:"SF Pro Display",-apple-system,"Segoe UI Variable Display","Segoe UI",Roboto,"Helvetica Neue",system-ui,sans-serif;position:relative;width:360px;max-width:100%;height:720px;border-radius:38px;overflow:hidden;background:var(--mmfn-bg);color:var(--mmfn-text);font:15.5px/1.35 var(--mm-font-body,system-ui,sans-serif);font-variant-numeric:tabular-nums;text-wrap:pretty;box-shadow:inset 0 0 0 1px rgb(0 0 0/.06);isolation:isolate;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.mmfn.mmfn--dark{--mmfn-bg:#000000;--mmfn-card:#1c1c1e;--mmfn-fill:rgb(118 118 128/.26);--mmfn-fill2:rgb(118 118 128/.16);--mmfn-line:rgb(84 84 88/.6);--mmfn-text:#f5f5f7;--mmfn-soft:rgb(235 235 245/.62);--mmfn-faint:rgb(235 235 245/.34);--mmfn-tabx:#8a8a8f;--mmfn-at:color-mix(in srgb,var(--mmfn-a) 72%,#fff);--mmfn-tint:color-mix(in srgb,var(--mmfn-a) 20%,transparent);--mmfn-bar:rgb(20 20 22/.84);--mmfn-thumb:#636366;--mmfn-red:#ff6157;--mmfn-green:#40c463;--mmfn-orange:#ffa23a;--mmfn-hud:#3a3a3c;--mmfn-hudx:#ffffff;--mmfn-float:0 -18px 40px -20px rgb(0 0 0/.9);box-shadow:inset 0 0 0 1px rgb(255 255 255/.08)}
:where(.mmfn) button,:where(.mmfn) input,:where(.mmfn) textarea{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;text-align:inherit;letter-spacing:inherit}
:where(.mmfn) button{cursor:pointer}
:where(.mmfn) input::placeholder,:where(.mmfn) textarea::placeholder{color:var(--mmfn-faint)}
:where(.mmfn) h1,:where(.mmfn) h2,:where(.mmfn) h3,:where(.mmfn) p{margin:0}
.mmfn img{display:block;-webkit-user-drag:none}
.mmfn canvas{display:block}
.mmfn [hidden]{display:none!important}
.mmfn button:focus-visible,.mmfn [tabindex]:focus-visible,.mmfn input:focus-visible,.mmfn textarea:focus-visible{outline:2px solid var(--mmfn-at);outline-offset:2px}
.mmfn-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmfn__sb{position:absolute;z-index:40;left:0;right:0;top:0;height:46px;display:flex;align-items:center;justify-content:space-between;padding:6px 26px 0 34px;font-size:15px;font-weight:600;pointer-events:none}
.mmfn__sb--on{color:#fff}
.mmfn__sb > span:last-child{display:flex;align-items:center;gap:6px}
.mmfn__sb svg{display:block;height:11.5px;width:auto;fill:currentColor}
.mmfn__scroll{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;overscroll-behavior:contain;padding:46px 0 98px}
.mmfn__scroll::-webkit-scrollbar{display:none}
.mmfn__scroll--nav{padding-top:90px}
.mmfn__scroll--notab{padding-bottom:40px}
.mmfn__scroll--bottombar{padding-bottom:124px}
.mmfn__nav{position:absolute;z-index:20;left:0;right:0;top:0;height:90px;padding:46px 8px 0;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;transition:background-color .2s,box-shadow .2s}
.mmfn__nav--solid{background:var(--mmfn-bar);-webkit-backdrop-filter:blur(20px) saturate(1.8);backdrop-filter:blur(20px) saturate(1.8);box-shadow:inset 0 -1px 0 var(--mmfn-line)}
.mmfn__nav > b{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px;transition:opacity .2s}
.mmfn__nav--lt > b{opacity:0}
.mmfn__nav--lt.mmfn__nav--solid > b{opacity:1}
.mmfn__nav > div{display:flex;align-items:center;gap:2px;min-width:0}
.mmfn__nav > div:last-child{justify-content:flex-end}
.mmfn__back{display:flex;align-items:center;gap:1px;height:44px;padding:0 6px 0 0;color:var(--mmfn-at);font-size:16px;min-width:0}
.mmfn__back > svg{flex:none;width:24px;height:24px;stroke-width:2.2}
.mmfn__back > span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmfn__nbtn{display:grid;place-items:center;min-width:40px;height:44px;padding:0 8px;color:var(--mmfn-at);font-size:16px;font-weight:500}
.mmfn__nbtn svg{width:23px;height:23px}
.mmfn__nbtn--b{font-weight:600}
.mmfn__over{color:#fff}
.mmfn__over > b{opacity:0}
.mmfn__over .mmfn__back,.mmfn__over .mmfn__nbtn{color:#fff}
.mmfn__over .mmfn__back > svg,.mmfn__over .mmfn__nbtn > svg{filter:drop-shadow(0 1px 2px rgb(0 0 0/.35))}
.mmfn__lt{display:flex;align-items:flex-end;gap:12px;padding:4px 16px 0;min-height:52px}
.mmfn__lt > div{flex:1;min-width:0}
.mmfn__lt h1{font-size:31px;line-height:1.12;font-weight:500;letter-spacing:-.022em}
.mmfn__lt p{margin-top:2px;font-size:15px;color:var(--mmfn-soft)}
.mmfn__lt > button{flex:none;margin-bottom:4px}
.mmfn__tabs{position:absolute;z-index:22;left:0;right:0;bottom:0;height:80px;display:grid;grid-template-columns:repeat(var(--n,5),minmax(0,1fr));padding:0 4px;background:var(--mmfn-bar);-webkit-backdrop-filter:blur(20px) saturate(1.8);backdrop-filter:blur(20px) saturate(1.8);box-shadow:inset 0 1px 0 var(--mmfn-line)}
.mmfn__tabs > button{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding-top:7px;color:var(--mmfn-tabx);font-size:10.5px;font-weight:500;letter-spacing:.005em;transition:color .2s}
.mmfn__tabs > button > svg{width:25px;height:25px;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}
.mmfn__tabs > button:active > svg{transform:scale(.88)}
.mmfn__tabs > button[aria-current]{color:var(--mmfn-at)}
.mmfn__tabs > button[aria-current] > svg{fill:currentColor;fill-opacity:.14}
.mmfn__tabs > button > em{position:absolute;top:4px;left:calc(50% + 6px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--mmfn-red);color:#fff;font:600 11px/18px var(--mm-font-body,system-ui,sans-serif);font-style:normal;text-align:center;box-shadow:0 0 0 2px var(--mmfn-bg)}
.mmfn__hi{position:absolute;z-index:45;left:50%;bottom:7px;width:122px;height:5px;margin-left:-61px;border-radius:3px;background:var(--mmfn-text);pointer-events:none}
.mmfn__hi--on{background:#fff}
.mmfn__sh{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:22px 20px 7px;font-size:13px;font-weight:500;color:var(--mmfn-soft)}
.mmfn__sh > button{font-size:14.5px;font-weight:500;color:var(--mmfn-at)}
.mmfn__st{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:26px 16px 10px}
.mmfn__st > h2{font-size:20px;line-height:1.2;font-weight:500;letter-spacing:-.012em}
.mmfn__st > button{font-size:15px;font-weight:500;color:var(--mmfn-at)}
.mmfn__sf{margin:7px 20px 0;font-size:12.5px;line-height:1.4;color:var(--mmfn-soft)}
.mmfn__grp{margin:0 16px;border-radius:12px;background:var(--mmfn-card);overflow:hidden}
.mmfn__row{position:relative;display:flex;align-items:center;gap:12px;min-height:46px;padding:10px 16px;width:100%;text-align:left;transition:background-color .15s}
button.mmfn__row:active,a.mmfn__row:active{background:var(--mmfn-fill2)}
.mmfn__row + .mmfn__row::before,.mmfn__row + .mmfn__swipe::before,.mmfn__swipe + .mmfn__row::before,.mmfn__swipe + .mmfn__swipe::before{content:"";position:absolute;z-index:1;top:0;right:0;left:var(--sep,16px);height:1px;background:var(--mmfn-line)}
.mmfn__ri{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:8px;background:var(--mmfn-tint);color:var(--mmfn-at)}
.mmfn__ri > svg{width:18px;height:18px}
.mmfn__rm{flex:1;min-width:0}
.mmfn__rm > b{display:block;font-size:15.5px;font-weight:400;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmfn__rm > b.mmfn__wrap{white-space:normal}
.mmfn__rm > small{display:block;margin-top:1px;font-size:13px;line-height:1.35;color:var(--mmfn-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmfn__rm > small.mmfn__wrap{white-space:normal}
.mmfn__rv{flex:none;font-size:15px;color:var(--mmfn-soft);text-align:right;white-space:nowrap}
.mmfn__rv > small{display:block;font-size:12.5px}
.mmfn__chev{flex:none;width:15px;height:15px;margin-right:-4px;color:var(--mmfn-faint)}
.mmfn__swipe{position:relative;overflow:hidden}
.mmfn__swipe > .mmfn__row{position:relative;z-index:1;background:var(--mmfn-card);transition:transform .45s cubic-bezier(.3,1.1,.4,1)}
.mmfn__swipe > .mmfn__acts{position:absolute;top:0;right:0;bottom:0;display:flex}
.mmfn__swipe > .mmfn__acts > button{display:grid;place-items:center;align-content:center;gap:2px;width:78px;color:#fff;font-size:12.5px;font-weight:500}
.mmfn__swipe > .mmfn__acts > button > svg{width:20px;height:20px}
.mmfn__btn{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:50px;padding:0 20px;border-radius:14px;background:var(--mmfn-a);color:var(--mmfn-ink);font-size:16px;font-weight:600;white-space:nowrap;transition:transform .2s cubic-bezier(.3,1.4,.5,1),opacity .15s,background-color .2s}
.mmfn__btn:active,.mmfn__btn.mmfn--press{transform:scale(.97);opacity:.86}
.mmfn__btn > svg{width:19px;height:19px}
.mmfn__btn--tint{background:var(--mmfn-tint);color:var(--mmfn-at)}
.mmfn__btn--gray{background:var(--mmfn-fill);color:var(--mmfn-text)}
.mmfn__btn--sm{display:inline-flex;width:auto;height:32px;padding:0 14px;border-radius:16px;font-size:14px}
.mmfn__btn--md{height:42px;border-radius:12px;font-size:15px}
.mmfn__btn:disabled{opacity:.4;pointer-events:none}
.mmfn__lnk{color:var(--mmfn-at);font-weight:500}
.mmfn__bb{position:absolute;z-index:21;left:0;right:0;bottom:0;display:flex;align-items:center;gap:14px;padding:12px 16px 30px;background:var(--mmfn-bar);-webkit-backdrop-filter:blur(20px) saturate(1.8);backdrop-filter:blur(20px) saturate(1.8);box-shadow:inset 0 1px 0 var(--mmfn-line)}
.mmfn__bb > div{flex:1;min-width:0}
.mmfn__bb > div > b{display:block;font-size:17px;font-weight:600}
.mmfn__bb > div > small{display:block;font-size:12.5px;color:var(--mmfn-soft)}
.mmfn__bb > .mmfn__btn{width:auto;flex:none;min-width:150px}
.mmfn__search{display:flex;align-items:center;gap:7px;height:38px;padding:0 10px;border-radius:11px;background:var(--mmfn-fill);color:var(--mmfn-soft);font-size:15.5px}
.mmfn__search > svg{flex:none;width:18px;height:18px}
.mmfn__search > input{flex:1;min-width:0;height:100%;outline:none!important;color:var(--mmfn-text)}
.mmfn__search > span{color:var(--mmfn-faint)}
.mmfn__seg{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);height:32px;padding:2px;border-radius:9px;background:var(--mmfn-fill)}
.mmfn__seg > i{position:absolute;top:2px;bottom:2px;left:2px;border-radius:7px;background:var(--mmfn-thumb);box-shadow:0 2px 6px rgb(0 0 0/.12),0 0 0 .5px rgb(0 0 0/.04);transition:transform .35s cubic-bezier(.3,1.2,.5,1)}
.mmfn__seg > button{position:relative;font-size:13.5px;font-weight:500;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 6px}
.mmfn__seg > button[aria-pressed="true"]{font-weight:600}
.mmfn__sw{position:relative;flex:none;width:48px;height:29px;border-radius:15px;background:var(--mmfn-fill);transition:background-color .25s}
.mmfn__sw::after{content:"";position:absolute;left:2px;top:2px;width:25px;height:25px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgb(0 0 0/.18),0 0 0 .5px rgb(0 0 0/.04);transition:transform .35s cubic-bezier(.3,1.3,.5,1)}
.mmfn__sw[aria-checked="true"]{background:var(--mmfn-a)}
.mmfn__sw[aria-checked="true"]::after{transform:translateX(19px)}
.mmfn__chips{display:flex;gap:8px;padding:0 16px;overflow-x:auto;scrollbar-width:none;scroll-padding-inline:16px}
.mmfn__chips::-webkit-scrollbar{display:none}
.mmfn__chip{display:inline-flex;align-items:center;gap:6px;flex:none;height:32px;padding:0 13px;border-radius:16px;background:var(--mmfn-card);box-shadow:inset 0 0 0 1px var(--mmfn-line);font-size:14px;font-weight:500;white-space:nowrap;transition:background-color .2s,color .2s}
.mmfn__chip > svg{width:15px;height:15px}
.mmfn__chip[aria-pressed="true"]{background:var(--mmfn-text);color:var(--mmfn-bg);box-shadow:none}
.mmfn__tag{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border-radius:6px;background:var(--mmfn-fill);color:var(--mmfn-soft);font-size:12px;font-weight:600;white-space:nowrap;vertical-align:middle}
.mmfn__tag--good{background:color-mix(in srgb,var(--mmfn-green) 14%,transparent);color:var(--mmfn-green)}
.mmfn__tag--warn{background:color-mix(in srgb,var(--mmfn-orange) 14%,transparent);color:var(--mmfn-orange)}
.mmfn__tag--bad{background:color-mix(in srgb,var(--mmfn-red) 13%,transparent);color:var(--mmfn-red)}
.mmfn__tag--acc{background:var(--mmfn-tint);color:var(--mmfn-at)}
.mmfn__av{display:block;flex:none;border-radius:50%;object-fit:cover;background:var(--mmfn-fill)}
.mmfn__avs{display:flex;flex:none}
.mmfn__avs > img{box-shadow:0 0 0 2px var(--mmfn-card)}
.mmfn__avs > img + img{margin-left:-7px}
.mmfn__ini{display:grid;place-items:center;flex:none;border-radius:50%;background:var(--mmfn-tint);color:var(--mmfn-at);font-weight:600;letter-spacing:.01em}
.mmfn__pic{position:relative;display:block;overflow:hidden;background:var(--mmfn-fill)}
.mmfn__pic > img{width:100%;height:100%;object-fit:cover}
.mmfn__stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr))}
.mmfn__stats > div{min-width:0;padding:12px 14px 13px}
.mmfn__stats > div + div{box-shadow:inset 1px 0 0 var(--mmfn-line)}
.mmfn__stats span{display:block;font-size:13px;color:var(--mmfn-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmfn__stats b{display:block;margin:3px 0 1px;font-size:21px;font-weight:500;letter-spacing:-.012em;white-space:nowrap}
.mmfn__stats b > small{margin-left:2px;font-size:14px;font-weight:400;color:var(--mmfn-soft)}
.mmfn__stats em{display:block;font-style:normal;font-size:12.5px;color:var(--mmfn-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmfn__scrim{position:absolute;inset:0;z-index:50;background:rgb(0 0 0/.32);opacity:0;pointer-events:none;transition:opacity .3s}
.mmfn__scrim--on{opacity:1;pointer-events:auto}
.mmfn__sheet{position:absolute;z-index:51;left:0;right:0;bottom:0;max-height:94%;display:flex;flex-direction:column;border-radius:14px 14px 0 0;background:var(--mmfn-bg);box-shadow:var(--mmfn-float);transform:translateY(103%);transition:transform .5s cubic-bezier(.32,.72,0,1);touch-action:none}
.mmfn__sheet--card{background:var(--mmfn-card)}
.mmfn__sheet--on{transform:none}
.mmfn__grab{flex:none;display:block;width:36px;height:5px;margin:6px auto 0;border-radius:3px;background:var(--mmfn-faint)}
.mmfn__shead{flex:none;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;height:48px;padding:0 6px}
.mmfn__shead > b{font-size:16px;font-weight:600;white-space:nowrap}
.mmfn__shead > div{display:flex}
.mmfn__shead > div:last-child{justify-content:flex-end}
.mmfn__sbody{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;padding-bottom:34px}
.mmfn__sbody::-webkit-scrollbar{display:none}
.mmfn__toast{position:absolute;z-index:60;left:50%;bottom:96px;display:flex;align-items:center;gap:9px;max-width:calc(100% - 32px);padding:11px 16px;border-radius:14px;background:var(--mmfn-hud);color:var(--mmfn-hudx);font-size:14px;font-weight:500;white-space:nowrap;box-shadow:0 10px 30px -10px rgb(0 0 0/.45);transform:translate(-50%,16px);opacity:0;transition:transform .45s cubic-bezier(.2,1.2,.4,1),opacity .25s;pointer-events:none}
.mmfn__toast--on{transform:translate(-50%,0);opacity:1;pointer-events:auto}
.mmfn__toast > svg{flex:none;width:18px;height:18px}
.mmfn__toast > span{overflow:hidden;text-overflow:ellipsis}
.mmfn__toast > button{margin-left:4px;font-weight:600;color:var(--mmfn-a)}
.mmfn__sk{position:relative;overflow:hidden;border-radius:6px;background:var(--mmfn-fill2)}
.mmfn__sk::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgb(255 255 255/.35),transparent);transform:translateX(-100%);animation:mmfn-sk 1.3s ease-in-out infinite}
.mmfn--dark .mmfn__sk::after{background:linear-gradient(90deg,transparent,rgb(255 255 255/.06),transparent)}
@keyframes mmfn-sk{to{transform:translateX(100%)}}
.mmfn__empty{display:grid;justify-items:center;gap:6px;padding:30px 28px;text-align:center}
.mmfn__empty > svg{width:34px;height:34px;color:var(--mmfn-faint);margin-bottom:4px}
.mmfn__empty > b{font-size:16px;font-weight:600}
.mmfn__empty > small{font-size:13.5px;color:var(--mmfn-soft);text-wrap:balance}
.mmfn__field{display:grid;gap:6px}
.mmfn__field > label{font-size:13px;font-weight:500;color:var(--mmfn-soft)}
.mmfn__field > div{display:flex;align-items:center;gap:8px;height:50px;padding:0 14px;border-radius:12px;background:var(--mmfn-card);box-shadow:inset 0 0 0 1px var(--mmfn-line);transition:box-shadow .2s}
.mmfn__field > div:focus-within{box-shadow:inset 0 0 0 1.5px var(--mmfn-at)}
.mmfn__field--bad > div{box-shadow:inset 0 0 0 1.5px var(--mmfn-red)}
.mmfn__field input{flex:1;min-width:0;height:100%;font-size:16px;outline:none!important}
.mmfn__field > small{font-size:12.5px;color:var(--mmfn-soft)}
.mmfn__field--bad > small{color:var(--mmfn-red)}
.mmfn__step{display:inline-flex;align-items:center;height:34px;border-radius:9px;background:var(--mmfn-fill);flex:none}
.mmfn__step > button{display:grid;place-items:center;width:40px;height:34px;color:var(--mmfn-text)}
.mmfn__step > button:disabled{color:var(--mmfn-faint)}
.mmfn__step > button > svg{width:17px;height:17px}
.mmfn__step > b{min-width:26px;text-align:center;font-size:16px;font-weight:500}
.mmfn__step > button + button{box-shadow:inset 1px 0 0 var(--mmfn-line)}
.mmfn__spin{width:20px;height:20px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:mmfn-spin .7s linear infinite}
@keyframes mmfn-spin{to{transform:rotate(1turn)}}
.mmfn .mmfn__roll{display:inline-flex;align-items:flex-start;line-height:1.2em;white-space:nowrap}
.mmfn .mmfn__roll > span{line-height:1.2em}
.mmfn .mmfn__rd{display:inline-block;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:top}
.mmfn .mmfn__rd > span{display:flex;flex-direction:column;transition:transform .6s cubic-bezier(.2,1.2,.35,1)}
.mmfn .mmfn__rd > span > span{height:1.2em;line-height:1.2em}
.mmfn__in{animation:mmfn-in .35s cubic-bezier(.2,1,.4,1) both}
@keyframes mmfn-in{from{transform:translateY(8px);opacity:0}}
@media (prefers-reduced-motion:reduce){.mmfn *{transition-duration:.01s!important;animation:none!important}}
`;
/** Injects the kit CSS (plus the pack's own theme CSS) once per page. */
export function fnInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmfn-css')) return;
  const s = document.createElement('style');
  s.id = 'mmfn-css';
  s.textContent = FN_CSS + FN_THEME_CSS;
  document.head.appendChild(s);
}
/** Adds a screen's own CSS once per page under <style id>. */
export function fnCss(id: string, css: string) {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const s = document.createElement('style');
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
export const fnReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const fnClamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const fnLerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const fnOut = (t: number) => 1 - (1 - fnClamp(t)) ** 3;
export const fnEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Seeded random, so every frame and every screenshot shows the same thing. */
export function fnRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296);
}
/** Deterministic hash 0..1 for demo data. */
export function fnHash(str: string) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
/** A spring: s.to = target; s.step(dt) returns true while it is still moving. */
export function fnSpring(x = 0, k = 170, c = 20) {
  const s = {
    x, v: 0, to: x, k, c,
    step(dt: number) {
      for (let t = 0; t < dt; t += 1 / 240) {
        const h = Math.min(1 / 240, dt - t);
        s.v += (-(s.x - s.to) * s.k - s.v * s.c) * h;
        s.x += s.v * h;
      }
      const moving = Math.abs(s.x - s.to) > 0.0005 || Math.abs(s.v) > 0.002;
      if (!moving) (s.x = s.to), (s.v = 0);
      return moving;
    },
    snap(v: number) { s.x = s.to = v; s.v = 0; },
  };
  return s;
}
/** Frame loop that pauses off screen. frame(dt, t) returns false to sleep; kick() wakes it. */
export function fnLoop(el: Element, frame: (dt: number, t: number) => boolean | void) {
  let raf = 0, last = 0, seen = true, t = 0, dead = false;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    raf = 0;
    if (dead || !seen) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    if (frame(dt, t) !== false) raf = requestAnimationFrame(tick);
  }
  function kick() {
    if (raf || !seen || dead) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  kick();
  return { kick, stop() { dead = true; cancelAnimationFrame(raf); io?.disconnect(); } };
}
/** Timers that die with the screen. */
export function fnTimers() {
  const ids = new Set<number>();
  return {
    after(ms: number, fn: () => void) {
      const id = window.setTimeout(() => (ids.delete(id), fn()), ms);
      ids.add(id);
      return id;
    },
    clear() { ids.forEach((i) => clearTimeout(i)); ids.clear(); },
  };
}
export type FNTimers = ReturnType<typeof fnTimers>;
/** A scripted demo: steps of [delay ms, action], looped. It stops for good once a person touches the screen. */
export function fnScript(root: HTMLElement, timers: FNTimers, seq: [number, () => void][], loop = true) {
  let n = 0, live = true;
  const stop = () => (live = false);
  root.addEventListener('pointerdown', (e) => e.isTrusted && stop(), { once: true });
  root.addEventListener('keydown', (e) => e.isTrusted && stop(), { once: true });
  const next = () => {
    if (!live || (!loop && n >= seq.length)) return;
    const [ms, fn] = seq[n++ % seq.length]!;
    timers.after(ms, () => live && (fn(), next()));
  };
  next();
  return stop;
}
/** Status bar (9:41, signal, wifi, battery). `on` = white, over a photo. */
export function fnBar(on = false, time = '9:41'): string {
  return `<div class="mmfn__sb${on ? ' mmfn__sb--on' : ''}" aria-hidden="true"><span>${time}</span><span><svg viewBox="0 0 18 11"><rect x="0" y="7" width="3" height="4" rx=".8"/><rect x="5" y="5" width="3" height="6" rx=".8"/><rect x="10" y="2.5" width="3" height="8.5" rx=".8"/><rect x="15" y="0" width="3" height="11" rx=".8"/></svg><svg viewBox="0 0 16 11"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 8 .4 10.3 10.3 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.6 6.6 0 0 0 8 4a6.6 6.6 0 0 0-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3zM8 9.4l1.9-2a2.7 2.7 0 0 0-3.8 0z"/></svg><svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3.4" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="2"/><path d="M25 4v4c.8-.3 1.3-1 1.3-2s-.5-1.7-1.3-2z" opacity=".45"/></svg></span></div>`;
}
/**
 * Navigation bar. Pushed screens: back chevron with the previous screen's name, a centred title, right buttons.
 * `large`: a root screen whose large title sits in the content; the bar shows the small title once scrolled.
 * `over`: white controls over a photo header (the bar turns solid once scrolled past it).
 */
export function fnNav(title: string, o: { back?: string; right?: string; large?: boolean; over?: boolean } = {}): string {
  const back = o.back !== undefined ? `<button type="button" class="mmfn__back" data-back aria-label="Back${o.back ? ` to ${fnEsc(o.back)}` : ''}">${fnIcon('back', 24)}<span>${fnEsc(o.back)}</span></button>` : '';
  return `<div class="mmfn__nav${o.large ? ' mmfn__nav--lt' : ''}${o.over ? ' mmfn__over' : ''}" data-nav><div>${back}</div><b>${fnEsc(title)}</b><div>${o.right ?? ''}</div></div>`;
}
/** A text or icon button for the navigation bar. */
export const fnNavBtn = (label: string, icon = '', bold = false, attr = '') => `<button type="button" class="mmfn__nbtn${bold ? ' mmfn__nbtn--b' : ''}" aria-label="${fnEsc(label)}" ${attr}>${icon ? fnIcon(icon, 23) : fnEsc(label)}</button>`;
/** Large title block at the top of a root screen's content. */
export function fnLarge(title: string, sub = '', right = ''): string {
  return `<header class="mmfn__lt"><div><h1>${fnEsc(title)}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</header>`;
}
/** Labelled tab bar (icon and one-word label). Tabs come from the pack. */
export function fnTabs(active: number, badge: Record<number, string> = {}): string {
  return `<nav class="mmfn__tabs" style="--n:${FN_TABS.length}" aria-label="Sections">${FN_TABS.map(([n, ic], i) => `<button type="button"${i === active ? ' aria-current="page"' : ''}>${fnIcon(ic, 25)}<span>${fnEsc(n)}</span>${badge[i] ? `<em aria-label="${badge[i]} new">${badge[i]}</em>` : ''}</button>`).join('')}</nav><span class="mmfn__hi" aria-hidden="true"></span>`;
}
/** Home indicator only (screens without a tab bar). */
export const fnHi = (on = false) => `<span class="mmfn__hi${on ? ' mmfn__hi--on' : ''}" aria-hidden="true"></span>`;
/** Wires tabs, the back button and the nav bar (solid once content scrolls under it). */
export function fnChrome(root: HTMLElement, o: { onTab?: (i: number) => void; onBack?: () => void; solidAt?: number } = {}) {
  const nav = root.querySelector<HTMLElement>('[data-nav]');
  const sc = root.querySelector<HTMLElement>('.mmfn__scroll');
  const at = o.solidAt ?? (nav?.classList.contains('mmfn__nav--lt') ? 44 : 2);
  const over = nav?.classList.contains('mmfn__over');
  const sync = () => {
    if (!nav || !sc) return;
    const solid = sc.scrollTop > at;
    nav.classList.toggle('mmfn__nav--solid', solid);
    if (over) nav.classList.toggle('mmfn__over', !solid);
    const sb = root.querySelector('.mmfn__sb');
    if (over && sb) sb.classList.toggle('mmfn__sb--on', !solid);
  };
  sc?.addEventListener('scroll', sync, { passive: true });
  sync();
  const tabs = root.querySelector<HTMLElement>('.mmfn__tabs');
  tabs?.addEventListener('click', (e) => {
    const b = (e.target as Element).closest('button');
    if (!b) return;
    const bs = Array.from(tabs.querySelectorAll('button'));
    const i = bs.indexOf(b);
    bs.forEach((x, j) => (j === i ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
    o.onTab?.(i);
  });
  root.querySelector('[data-back]')?.addEventListener('click', () => o.onBack?.());
  return { sync };
}
/** Rolling digits for values that settle (counts, prices). Timers write plain text. */
export function fnRoll(el: HTMLElement, text: string) {
  if (el.dataset.t === text) return;
  const prev = el.dataset.t;
  el.dataset.t = text;
  el.setAttribute('aria-label', text);
  const cols = () => Array.from(el.children) as HTMLElement[];
  const sp = (ch: string) => (ch === ' ' ? '&nbsp;' : fnEsc(ch));
  if (fnReduced() || prev === undefined || prev.length !== text.length || cols().length !== text.length) {
    el.classList.add('mmfn__roll');
    el.innerHTML = [...text].map((ch) => (/\d/.test(ch) ? `<span class="mmfn__rd" aria-hidden="true"><span style="transform:translateY(-${+ch * 10}%)">${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>` : `<span aria-hidden="true">${sp(ch)}</span>`)).join('');
    return;
  }
  [...text].forEach((ch, i) => {
    const c = cols()[i]!;
    if (/\d/.test(ch) && c.classList.contains('mmfn__rd')) (c.firstElementChild as HTMLElement).style.transform = `translateY(-${+ch * 10}%)`;
    else if (c.textContent !== ch) c.innerHTML = sp(ch);
  });
}
/** Scale between screen pixels and the root's own pixels (store stage, covers and reels scale the phone). */
export const fnScale = (root: HTMLElement) => root.getBoundingClientRect().width / (root.offsetWidth || 1) || 1;
/** Pointer position in the element's own pixels, correct on a scaled host. */
export function fnPt(el: Element, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect();
  const k = r.width / ((el as HTMLElement).offsetWidth || r.width || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
/** Phone root with the kit class and theme. */
export function fnScreen(cls: string, label: string, dark?: boolean): HTMLElement {
  fnInjectCss();
  const r = document.createElement('div');
  r.className = `mmfn${(dark ?? FN_DARK) ? ' mmfn--dark' : ''} ${cls}`;
  r.setAttribute('role', 'region');
  r.setAttribute('aria-label', label);
  return r;
}
export const fnIsDark = (root: Element) => root.classList.contains('mmfn--dark');
/** Toast above the tab bar, with an optional action (Undo). */
export function fnToast(root: HTMLElement, bottom = 0) {
  const el = document.createElement('div');
  el.className = 'mmfn__toast';
  el.setAttribute('role', 'status');
  if (bottom) el.style.bottom = `${bottom}px`;
  root.appendChild(el);
  let id = 0;
  return (text: string, icon = 'check', action?: [string, () => void]) => {
    el.innerHTML = `${fnIcon(icon, 18)}<span>${fnEsc(text)}</span>${action ? `<button type="button">${fnEsc(action[0])}</button>` : ''}`;
    if (action) el.querySelector('button')!.addEventListener('click', () => (action[1](), el.classList.remove('mmfn__toast--on')));
    el.classList.add('mmfn__toast--on');
    clearTimeout(id);
    id = window.setTimeout(() => el.classList.remove('mmfn__toast--on'), action ? 3200 : 2200);
  };
}
/** Segmented control: moves the thumb under the pressed option. Markup: <div class="mmfn__seg"><i></i><button data-v>…</div> */
export function fnSeg(seg: HTMLElement, value: string) {
  const bs = Array.from(seg.querySelectorAll<HTMLElement>(':scope > button'));
  const i = Math.max(0, bs.findIndex((b) => b.dataset.v === value));
  bs.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
  const th = seg.querySelector<HTMLElement>(':scope > i');
  if (th) {
    th.style.width = `calc((100% - 4px) / ${bs.length})`;
    th.style.transform = `translateX(${i * 100}%)`;
  }
}
/** Segmented control markup. */
export const fnSegHtml = (opts: [string, string][], value: string, label: string, attr = '') => `<div class="mmfn__seg" role="group" aria-label="${fnEsc(label)}" ${attr}><i aria-hidden="true" style="width:calc((100% - 4px) / ${opts.length});transform:translateX(${Math.max(0, opts.findIndex(([v]) => v === value)) * 100}%)"></i>${opts.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === value}">${fnEsc(l)}</button>`).join('')}</div>`;
/** Switch markup (role=switch). */
export const fnSwitch = (on: boolean, label: string, attr = '') => `<button type="button" class="mmfn__sw" role="switch" aria-checked="${on}" aria-label="${fnEsc(label)}" ${attr}></button>`;
/** Stepper markup. */
export const fnStepper = (v: number, min: number, max: number, label: string) => `<div class="mmfn__step" role="group" aria-label="${fnEsc(label)}"><button type="button" data-dec aria-label="Fewer"${v <= min ? ' disabled' : ''}>${fnIcon('minus', 17)}</button><b aria-live="polite">${v}</b><button type="button" data-inc aria-label="More"${v >= max ? ' disabled' : ''}>${fnIcon('plus', 17)}</button></div>`;
/**
 * Bottom sheet with a dimmed background. Drag it down 1:1 to dismiss (past 90 px or a flick).
 * Markup inside: grabber, a head row (Cancel / title / Done) and a scrolling body.
 */
export function fnSheet(root: HTMLElement, sheet: HTMLElement, onClose?: () => void) {
  const scrim = document.createElement('div');
  scrim.className = 'mmfn__scrim';
  root.insertBefore(scrim, sheet);
  let open = false, y0 = 0, dy = 0, t0 = 0, drag = false;
  const set = (on: boolean) => {
    const was = open;
    open = on;
    sheet.style.transition = '';
    sheet.style.transform = '';
    sheet.classList.toggle('mmfn__sheet--on', on);
    scrim.classList.toggle('mmfn__scrim--on', on);
    sheet.setAttribute('aria-hidden', String(!on));
    sheet.inert = !on;
    if (!on && was) onClose?.();
  };
  scrim.addEventListener('click', () => set(false));
  sheet.addEventListener('pointerdown', (e) => {
    if ((e.target as Element).closest('button,input,textarea,[data-nodrag],.mmfn__sbody')) return;
    drag = true; y0 = e.clientY; dy = 0; t0 = performance.now();
    sheet.setPointerCapture(e.pointerId);
    sheet.style.transition = 'none';
  });
  sheet.addEventListener('pointermove', (e) => {
    if (!drag) return;
    dy = (e.clientY - y0) / fnScale(root);
    sheet.style.transform = `translateY(${dy > 0 ? dy : dy / 6}px)`;
  });
  const end = () => {
    if (!drag) return;
    drag = false;
    const v = dy / Math.max(1, performance.now() - t0);
    set(!(dy > 90 || v > 0.6));
  };
  sheet.addEventListener('pointerup', end);
  sheet.addEventListener('pointercancel', end);
  sheet.setAttribute('aria-hidden', 'true');
  sheet.inert = true;
  sheet.addEventListener('click', (e) => { if ((e.target as Element).closest('[data-close]')) set(false); });
  return { open: () => set(true), close: () => set(false), get isOpen() { return open; } };
}
/** Sheet head row: left button, title, right button (both optional). */
export const fnSheetHead = (title: string, left = 'Cancel', right = '', rightAttr = '') => `<span class="mmfn__grab" aria-hidden="true"></span><div class="mmfn__shead"><div>${left ? `<button type="button" class="mmfn__nbtn" data-close>${fnEsc(left)}</button>` : ''}</div><b>${fnEsc(title)}</b><div>${right ? `<button type="button" class="mmfn__nbtn mmfn__nbtn--b" ${rightAttr}>${fnEsc(right)}</button>` : ''}</div></div>`;
/** Swipe-to-reveal row actions. reveal(true) slides the row to show them (the demo does it once). */
export function fnSwipe(wrap: HTMLElement) {
  const row = wrap.querySelector<HTMLElement>(':scope > .mmfn__row')!;
  const acts = wrap.querySelector<HTMLElement>(':scope > .mmfn__acts')!;
  let x0 = 0, dx = 0, base = 0, drag = false;
  const W = () => acts.offsetWidth;
  const set = (x: number, anim = true) => { row.style.transition = anim ? '' : 'none'; row.style.transform = x ? `translateX(${x}px)` : ''; base = x; };
  row.addEventListener('pointerdown', (e) => { drag = true; x0 = e.clientX; dx = 0; row.setPointerCapture(e.pointerId); });
  row.addEventListener('pointermove', (e) => { if (!drag) return; dx = (e.clientX - x0) / fnScale(wrap.closest('.mmfn') as HTMLElement); if (Math.abs(dx) > 6) set(Math.min(0, Math.max(-W() * 1.15, base + dx)), false); });
  const end = () => { if (!drag) return; drag = false; if (Math.abs(dx) > 6) set(base < -W() / 2 ? -W() : 0); };
  row.addEventListener('pointerup', end);
  row.addEventListener('pointercancel', end);
  return { reveal: (on: boolean) => set(on ? -W() : 0) };
}
/**
 * An element's CSS size, kept current by one shared ResizeObserver (reading clientWidth every frame forces layout).
 */
const FN_SIZES = new WeakMap<Element, [number, number]>();
let FN_RO: ResizeObserver | null = null;
export function fnSize(el: Element): [number, number] {
  let s = FN_SIZES.get(el);
  if (!s) {
    s = [(el as HTMLElement).clientWidth || 300, (el as HTMLElement).clientHeight || 200];
    FN_SIZES.set(el, s);
    (FN_RO ??= new ResizeObserver((es) => es.forEach((e) => FN_SIZES.set(e.target, [Math.round(e.contentRect.width) || 300, Math.round(e.contentRect.height) || 200])))).observe(el);
  }
  return s;
}
/** A canvas sized to its box at the screen's density (at least 2x so it stays crisp when scaled). */
export function fnFit(cv: HTMLCanvasElement, w?: number, h?: number) {
  const sz = w == null || h == null ? fnSize(cv) : null;
  const W = w ?? sz![0], H = h ?? sz![1];
  const d = Math.min(3, Math.max(2, typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1));
  if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
  const ctx = cv.getContext('2d')!;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  return { ctx, w: W, h: H, d };
}
/** A CSS custom property of an element (computed style reused for 400 ms, since canvases ask often). */
const FN_VARS = new WeakMap<Element, { t: number; cs: CSSStyleDeclaration }>();
export function fnVar(el: Element, name: string, fb = '#888') {
  const now = typeof performance !== 'undefined' ? performance.now() : 0;
  let c = FN_VARS.get(el);
  if (!c || now - c.t > 400) { c = { t: now, cs: getComputedStyle(el) }; FN_VARS.set(el, c); }
  return c.cs.getPropertyValue(name).trim() || fb;
}
/** Line icons on a 24 px grid, one stroke width. Packs add their own with Object.assign. */
export const FN_IC: Record<string, string> = {
  back: '<path d="m14.5 5-7 7 7 7"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chev: '<path d="m9.5 6 6 6-6 6"/>',
  down: '<path d="m6 9.5 6 6 6-6"/>',
  up: '<path d="m6 14.5 6-6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M6 12h12"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  checkc: '<circle cx="12" cy="12" r="8.5"/><path d="m8.2 12.3 2.6 2.6 5-5.4"/>',
  circle: '<circle cx="12" cy="12" r="8.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  bell: '<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z"/><path d="M10 20.5h4"/>',
  you: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
  heart: '<path d="M12 19.5s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10z"/>',
  share: '<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8 10.5H6.5a1 1 0 0 0-1 1V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-7.5a1 1 0 0 0-1-1H16"/>',
  more: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
  morec: '<circle cx="12" cy="12" r="8.5"/><circle cx="8" cy="12" r=".9" fill="currentColor"/><circle cx="12" cy="12" r=".9" fill="currentColor"/><circle cx="16" cy="12" r=".9" fill="currentColor"/>',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  camera: '<path d="M4 8.5A2 2 0 0 1 6 6.5h2l1.5-2h5l1.5 2h2a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.5" r="3.5"/>',
  photo: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".9" fill="currentColor"/>',
  alert: '<path d="M12 4 21 19.5H3z"/><path d="M12 10v4.5"/><circle cx="12" cy="17" r=".9" fill="currentColor"/>',
  edit: '<path d="M5 19h4L19 9l-4-4L5 15z"/><path d="m13.5 6.5 4 4"/>',
  trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7"/>',
  filter: '<path d="M4 6.5h16M7 12h10M10 17.5h4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6"/>',
  chat: '<path d="M4.5 12a7.5 7 0 1 1 3.6 6l-3.6 1 1-3.3A6.8 6.8 0 0 1 4.5 12z"/>',
  send: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  star: '<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9 1 5.6-5.1-2.7-5 2.7.9-5.6-4-3.9 5.6-.8z"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 14.5h4"/>',
  doc: '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5z"/><path d="M14 3.5V8h4M9 12.5h6M9 16h6"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  clip: '<path d="m18.5 11.5-6.4 6.4a4.2 4.2 0 0 1-6-6l7-7a2.8 2.8 0 0 1 4 4l-7 7a1.4 1.4 0 0 1-2-2l6.4-6.4"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5S9.6 5.9 12 3.5z"/>',
  logout: '<path d="M14 4.5H6.5v15H14M10 12h10M16.5 8.5 20 12l-3.5 3.5"/>',
  sliders: '<path d="M5 7h9M18 7h1M5 17h1M10 17h9"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  phone: '<path d="M6.5 3.8h3l1.4 4-2 1.4a10.5 10.5 0 0 0 5.9 5.9l1.4-2 4 1.4v3a2 2 0 0 1-2.2 2A15.6 15.6 0 0 1 4.5 6a2 2 0 0 1 2-2.2z"/>',
  help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2-2.4 3.5"/><circle cx="12" cy="17" r=".9" fill="currentColor"/>',
  shield: '<path d="M12 3.5 19 6v5.5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6z"/>',
  moon: '<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z"/>',
  list: '<path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12"/><circle cx="4.5" cy="6.5" r=".9" fill="currentColor"/><circle cx="4.5" cy="12" r=".9" fill="currentColor"/><circle cx="4.5" cy="17.5" r=".9" fill="currentColor"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="m7.5 15 3.5-4 3 2.5L19 8"/>',
  bookmark: '<path d="M6.5 4h11v16.5L12 16.5 6.5 20.5z"/>',
  refresh: '<path d="M19 12a7 7 0 1 1-2.1-5M19 4.5V8h-3.5"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><rect x="4" y="8" width="16.5" height="11.5" rx="2.5"/><circle cx="16" cy="13.8" r="1.2" fill="currentColor"/>',
  bank: '<path d="M3.5 9.5 12 4.5l8.5 5zM5.5 10v7M10 10v7M14 10v7M18.5 10v7M3.5 19.5h17"/>',
  qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5z"/>',
  face: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 9v1.5M15 9v1.5M12 9.5v3.5h-1M9.5 16a4 4 0 0 0 5 0"/>',
};
export const fnIcon = (k: string, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${FN_IC[k] ?? ''}</svg>`;
/** Chevron for rows that push. */
export const fnChev = () => `<svg class="mmfn__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>`;
/** Unsplash demo photo URL for a key of the pack photo map; `photos` swaps in your own. */
export function fnSrc(photos: Partial<Record<string, string>> | undefined, key: string, w = 600, h = 0): string {
  const own = photos?.[key];
  if (own) return own;
  const id = (FN_PHOTOS as Record<string, string>)[key] ?? '';
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}${FN_FACES.has(key) ? '&crop=faces' : ''}&q=72`;
}
export function fnImg(photos: Partial<Record<string, string>> | undefined, key: string, alt: string, w = 600, h = 0, pos = ''): string {
  return `<img src="${fnSrc(photos, key, w, h)}" alt="${fnEsc(alt)}" loading="lazy" decoding="async" draggable="false"${pos ? ` style="object-position:${pos}"` : ''}>`;
}
export function fnAv(photos: Partial<Record<string, string>> | undefined, key: string, size = 40, alt = ''): string {
  return `<img class="mmfn__av" src="${fnSrc(photos, key, size * 3, size * 3)}" alt="${fnEsc(alt)}" width="${size}" height="${size}" style="width:${size}px;height:${size}px" loading="lazy" decoding="async" draggable="false">`;
}
/** Initials in a tinted circle, for organisations and accounts that are not a person. */
export const fnIni = (text: string, size = 40) => `<span class="mmfn__ini" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.36)}px" aria-hidden="true">${fnEsc(text)}</span>`;
/** Readable ink on the accent: whichever of white or the dark ink has more contrast. */
export function fnInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.06 ? '#ffffff' : '#ffffff';
}
/**
 * Recolor: every Fortnight screen reads --fortnight-accent / --fortnight-ink, so set them on the screen or any parent.
 * accentStyle('#4a7dff') gives both, with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--fortnight-accent': accent, '--fortnight-ink': fnInk(accent) };
}
const FN_DARK = false;
// ---- Fortnight: a calendar for one designer and parent in Lahore who works with Dubai and London (every screen reads this) ----
const FN_THEME_CSS = `
.mmfn{--mmfn-bg:#ffffff;--mmfn-paper:#ffffff;--mmfn-at:var(--mmfn-text);--mmfn-tint:rgb(118 118 128/.1);--mmfn-now:var(--mmfn-a);--mmfn-rule:rgb(60 60 67/.13);--mmfn-rule2:rgb(60 60 67/.055);--mmfn-warn:#a35200;--mmfn-c1:#2f6fc4;--mmfn-c2:#c48a00;--mmfn-c3:#c4477e;--mmfn-c4:#2e8b3e;--mmfn-c5:#6a55c9;--mmfn-c6:#0f9a80;--mmfn-evk:14%;--mmfn-evl:30%;--mmfn-night:#1d2433;--mmfn-dusk:#8b93a6;--mmfn-day:#e9edf3}
.mmfn.mmfn--dark{--mmfn-at:var(--mmfn-text);--mmfn-tint:rgb(118 118 128/.2);--mmfn-bg:#000000;--mmfn-paper:#000000;--mmfn-rule:rgb(84 84 88/.6);--mmfn-rule2:rgb(84 84 88/.26);--mmfn-warn:#ffa23a;--mmfn-c1:#4d8ae0;--mmfn-c2:#c99212;--mmfn-c3:#dc6497;--mmfn-c4:#3fa552;--mmfn-c5:#8a78e6;--mmfn-c6:#21b296;--mmfn-evk:24%;--mmfn-evl:38%;--mmfn-night:#141a26;--mmfn-dusk:#3a4354;--mmfn-day:#5f6a80}
.mmfn.mmfn--grouped{--mmfn-bg:#f2f2f7}
.mmfn.mmfn--dark.mmfn--grouped{--mmfn-bg:#000000}
.mmfn .mmfn__btn:not(.mmfn__btn--tint):not(.mmfn__btn--gray){background:var(--mmfn-text);color:var(--mmfn-paper)}
.mmfn .mmfn__sw[aria-checked="true"]{background:var(--mmfn-text)}
.mmfn--dark .mmfn__sw[aria-checked="true"]::after{background:#000}
.mmfn .mmfn__tabs > button[aria-current]{color:var(--mmfn-text)}
.mmfn .mmfn__tabs > button[aria-current] > svg{fill:currentColor;fill-opacity:.1}
.mmfn__num{font-family:var(--mmfn-num);font-variant-numeric:tabular-nums}
.mmfn__today{color:var(--mmfn-now)}
.mmfn__dot{display:inline-block;flex:none;width:9px;height:9px;border-radius:3px;background:var(--c)}
.mmfn__warnx{display:flex;align-items:center;gap:5px;color:var(--mmfn-warn);font-size:13px;font-weight:500}
.mmfn__warnx > svg{flex:none;width:15px;height:15px}
.mmfn__alm{display:flex;align-items:flex-end;gap:13px;padding:6px 16px 0;min-height:80px}
.mmfn__big{flex:none;font:300 78px/.8 var(--mmfn-num);letter-spacing:-.045em;margin-left:-3px;transform-origin:0 100%}
.mmfn__alm > div{flex:1;min-width:0;display:grid;gap:1px;padding-bottom:1px}
.mmfn__alm b{font-size:17px;font-weight:500;line-height:1.2;letter-spacing:-.008em}
.mmfn__alm small{font-size:14px;line-height:1.3;color:var(--mmfn-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmfn__alm > nav{display:flex;align-self:flex-start;margin:-4px -8px 0 0}
.mmfn__wk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));padding:10px 10px 0}
.mmfn__wk > button{display:grid;justify-items:center;gap:3px;padding:4px 0 7px;border-radius:10px;transition:background-color .15s}
.mmfn__wk > button:active{background:var(--mmfn-fill2)}
.mmfn__wk > button > small{font-size:11px;font-weight:500;color:var(--mmfn-faint);letter-spacing:.02em}
.mmfn__wk > button > b{position:relative;font:400 18px/1.25 var(--mmfn-num);font-variant-numeric:tabular-nums}
.mmfn__wk > button > b::after{content:"";position:absolute;left:-3px;right:-3px;bottom:-2px;height:2px;border-radius:1px;background:currentColor;transform:scaleX(0);transition:transform .3s cubic-bezier(.3,1.3,.5,1)}
.mmfn__wk > button[aria-pressed="true"] > b{font-weight:500}
.mmfn__wk > button[aria-pressed="true"] > b::after{transform:none}
.mmfn__wk > button.mmfn__wk--today > b{color:var(--mmfn-now)}
.mmfn__wk > button > svg{display:block;width:36px;height:5px;overflow:visible}
.mmfn__strip{display:block;overflow:visible}
.mmfn__col{position:absolute;inset:46px 0 0;display:flex;flex-direction:column}
.mmfn__col > header,.mmfn__col > div:not(.mmfn__tlw){flex:none}
.mmfn__tlw{position:relative;flex:1;min-height:0;outline:none;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;overscroll-behavior:contain;touch-action:pan-y;box-shadow:inset 0 1px 0 var(--mmfn-rule)}
.mmfn__tlw::-webkit-scrollbar{display:none}
.mmfn__tl{position:relative;--hh:56px;height:calc(var(--hh) * 24 + 20px);margin-bottom:96px}
.mmfn__hr{position:absolute;left:52px;right:0;top:calc(var(--m) * var(--hh) / 60 + 10px);height:1px;background:var(--mmfn-rule)}
.mmfn__hr--h{background:var(--mmfn-rule2)}
.mmfn__hr--q{left:auto;width:8px;background:var(--mmfn-rule)}
.mmfn__hl{position:absolute;left:0;width:46px;top:calc(var(--m) * var(--hh) / 60 + 10px);transform:translateY(-50%);text-align:right;font-size:11.5px;line-height:1;color:var(--mmfn-faint);font-variant-numeric:tabular-nums;transition:opacity .15s}
.mmfn__hl--q{font-size:10.5px}
.mmfn__tl[data-z="xs"] .mmfn__hl--odd,.mmfn__tl[data-z="xs"] .mmfn__hr--h,.mmfn__tl[data-z="s"] .mmfn__hr--h{opacity:0}
.mmfn__tl:not([data-z="l"]) .mmfn__hl--q,.mmfn__tl:not([data-z="l"]) .mmfn__hr--q{opacity:0}
.mmfn__hl--hide{opacity:0!important}
.mmfn__ev{position:absolute;z-index:2;top:calc(var(--m) * var(--hh) / 60 + 11px);height:calc(var(--d) * var(--hh) / 60 - 2px);left:calc(56px + (100% - 66px) * var(--l));width:calc((100% - 66px) * var(--w) - 3px);min-height:14px;display:flex;flex-direction:column;gap:1px;padding:4px 7px 0 8px;border-radius:6px;background:color-mix(in srgb,var(--c) var(--mmfn-evk),var(--mmfn-paper));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) var(--mmfn-evl),transparent);overflow:hidden;text-align:left;transition:transform .18s cubic-bezier(.3,1.3,.5,1),opacity .2s}
.mmfn__ev:active{transform:scale(.98)}
.mmfn__ev > b{font-size:13.5px;font-weight:500;line-height:1.22;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmfn__ev > small{font-size:12px;line-height:1.25;color:var(--mmfn-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmfn__ev--one{flex-direction:row;align-items:center;gap:6px;padding-top:0}
.mmfn__ev--one > b{flex:0 1 auto;min-width:0;font-size:12.5px}
.mmfn__ev--one > small{flex:1 1 0;min-width:30px;font-size:11.5px}
.mmfn__ev--past{--mmfn-evk:7%;--mmfn-evl:18%}
.mmfn--dark .mmfn__ev--past{--mmfn-evk:13%;--mmfn-evl:22%}
.mmfn__ev--past > b{color:var(--mmfn-soft)}
.mmfn__ev--new{animation:mmfn-pop .5s cubic-bezier(.2,1.4,.4,1) both}
@keyframes mmfn-pop{from{transform:scale(.92);opacity:0}}
.mmfn__ev > i{position:absolute;top:4px;right:5px;color:var(--mmfn-warn)}
.mmfn__ev:has(> i){padding-right:24px}
.mmfn__ev--one > i{top:50%;transform:translateY(-50%)}
.mmfn__ev > i > svg{display:block;width:14px;height:14px}
.mmfn__trv{position:absolute;z-index:1;align-items:flex-end!important;padding-bottom:1px!important;top:calc(var(--m) * var(--hh) / 60 + 11px);height:calc(var(--d) * var(--hh) / 60 - 1px);left:calc(56px + (100% - 66px) * var(--l));width:calc((100% - 66px) * var(--w) - 3px);border-radius:6px 6px 0 0;gap:4px;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--c) 30%,transparent) 0 1px,transparent 1px 6px);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 22%,transparent);display:flex;align-items:flex-start;padding:3px 8px;font-size:11.5px;color:var(--mmfn-soft);overflow:hidden;white-space:nowrap}
.mmfn__clash{position:absolute;z-index:3;top:calc(var(--m) * var(--hh) / 60 + 11px);height:max(4px,calc(var(--d) * var(--hh) / 60));left:49px;width:3px;border-radius:2px;background:var(--mmfn-warn);pointer-events:none}
.mmfn__trv--clash{color:var(--mmfn-warn)}
.mmfn__gap{position:absolute;z-index:1;left:58px;top:calc(var(--m) * var(--hh) / 60 + 10px);transform:translateY(-50%);display:flex;align-items:center;gap:4px;height:24px;padding:0 9px 0 6px;border-radius:12px;background:var(--mmfn-paper);font-size:12px;color:var(--mmfn-faint);transition:opacity .15s,background-color .15s}
.mmfn__gap > svg{width:14px;height:14px}
.mmfn__gap:hover,.mmfn__gap:focus-visible{background:var(--mmfn-fill2);color:var(--mmfn-soft)}
.mmfn__gap--hide{opacity:0;pointer-events:none}
.mmfn__nowl{position:absolute;z-index:4;left:50px;right:0;top:calc(var(--m) * var(--hh) / 60 + 10px);height:1.5px;margin-top:-.75px;background:var(--mmfn-now);pointer-events:none}
.mmfn__nowl::before{content:"";position:absolute;left:-1px;top:-3.25px;width:8px;height:8px;border-radius:50%;background:var(--mmfn-now)}
.mmfn__nowl > b{position:absolute;right:calc(100% + 3px);top:50%;transform:translateY(-50%);padding:2px 4px;border-radius:4px;background:var(--mmfn-now);color:var(--mmfn-ink);font-size:11px;font-weight:600;line-height:1.1;font-variant-numeric:tabular-nums}
.mmfn__ghost{position:absolute;z-index:5;top:calc(var(--m) * var(--hh) / 60 + 11px);height:calc(var(--d) * var(--hh) / 60 - 2px);left:56px;right:10px;border-radius:6px;background:color-mix(in srgb,var(--mmfn-text) 7%,var(--mmfn-paper));box-shadow:inset 0 0 0 1.5px var(--mmfn-text),0 8px 20px -10px rgb(0 0 0/.3);padding:4px 8px;pointer-events:none;touch-action:none}
.mmfn__ghost > b{display:block;font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.mmfn__ghost > small{display:flex;align-items:center;gap:4px;margin-top:1px;font-size:12px;color:var(--mmfn-soft);white-space:nowrap}
.mmfn__ghost--clash{box-shadow:inset 0 0 0 1.5px var(--mmfn-warn),0 8px 20px -10px rgb(0 0 0/.3);background:color-mix(in srgb,var(--mmfn-warn) 9%,var(--mmfn-paper))}
.mmfn__ghost--clash > small{color:var(--mmfn-warn)}
.mmfn__ghost > small > svg{width:13px;height:13px;flex:none}
.mmfn__zoomhud{position:absolute;z-index:30;left:50%;top:52px;transform:translate(-50%,-6px);padding:6px 11px;border-radius:9px;background:var(--mmfn-hud);color:var(--mmfn-hudx);font-size:12.5px;font-weight:500;font-variant-numeric:tabular-nums;white-space:nowrap;opacity:0;transition:opacity .2s,transform .3s cubic-bezier(.2,1.2,.4,1);pointer-events:none}
.mmfn__zoomhud--on{opacity:1;transform:translate(-50%,0)}
.mmfn__allday{display:flex;gap:6px;padding:8px 16px 0;overflow:hidden}
.mmfn__allday > span{display:block;min-width:0;line-height:24px;overflow:hidden;text-overflow:ellipsis;height:24px;padding:0 9px;border-radius:6px;background:color-mix(in srgb,var(--c) var(--mmfn-evk),var(--mmfn-paper));font-size:12.5px;font-weight:500;white-space:nowrap}
`;
const FN_TABS: [string, string][] = [['Day', 'day'], ['Week', 'week'], ['Month', 'month'], ['Schedule', 'list'], ['Inbox', 'tray']];
Object.assign(FN_IC, {
  day: '<rect x="4" y="4.5" width="16" height="16" rx="2.5"/><path d="M4 9h16M8 13h8M8 16.5h5"/>',
  week: '<rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M9.2 9v11.5M14.8 9v11.5"/>',
  month: '<rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17"/><circle cx="8" cy="12.8" r=".95" fill="currentColor" stroke="none"/><circle cx="12" cy="12.8" r=".95" fill="currentColor" stroke="none"/><circle cx="16" cy="12.8" r=".95" fill="currentColor" stroke="none"/><circle cx="8" cy="16.6" r=".95" fill="currentColor" stroke="none"/><circle cx="12" cy="16.6" r=".95" fill="currentColor" stroke="none"/><circle cx="16" cy="16.6" r=".95" fill="currentColor" stroke="none"/>',
  tray: '<path d="M3.5 13.5 6 5.5h12l2.5 8V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z"/><path d="M3.5 13.5H8l1.4 2.5h5.2l1.4-2.5h4.5"/>',
  car: '<path d="M5 16.5v-4.3l1.7-4A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.8 1.2l1.7 4v4.3"/><path d="M4 12.5h16v4.5a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1V16h-9v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><circle cx="7.6" cy="14.4" r=".9" fill="currentColor" stroke="none"/><circle cx="16.4" cy="14.4" r=".9" fill="currentColor" stroke="none"/>',
  video: '<rect x="3.5" y="6.5" width="12" height="11" rx="2.5"/><path d="m15.5 10.5 5-3v9l-5-3z"/>',
  repeat: '<path d="M4.5 11.5V10a3 3 0 0 1 3-3h11.5l-3-3M19.5 12.5V14a3 3 0 0 1-3 3H5l3 3"/>',
  users: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="16.5" cy="9.5" r="2.6"/><path d="M15.5 14.2A4.8 4.8 0 0 1 20.5 19"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  plane: '<path d="M10.2 20.5 12.4 15 6 16.6V15l6.4-4V5.8a1.6 1.6 0 0 1 3.2 0V11l6.4 4v1.6L15.6 15l2.2 5.5-3.8-1.2z" transform="translate(-2 0)"/>',
  question: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2-2.4 3.5"/><circle cx="12" cy="17" r=".9" fill="currentColor"/>',
  xc: '<circle cx="12" cy="12" r="8.5"/><path d="m9 9 6 6M15 9l-6 6"/>',
  swap: '<path d="M6 8.5h12l-3.5-3.5M18 15.5H6l3.5 3.5"/>',
  wand: '<path d="m5 19 9.5-9.5M13 6.5l1.5-1.5 4.5 4.5-1.5 1.5z"/>',
  layers: '<path d="m12 4 8.5 4.5L12 13 3.5 8.5z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  wifi0: '<path d="M2.5 8.5a14 14 0 0 1 19 0M5.5 12a9.5 9.5 0 0 1 13 0M8.6 15.4a5 5 0 0 1 6.8 0"/><circle cx="12" cy="18.6" r="1" fill="currentColor"/><path d="M4 4l16 16"/>',
  keyb: '<rect x="3" y="6.5" width="18" height="11" rx="2"/><path d="M6.5 10h1M10 10h1M13.5 10h1M17 10h.5M7 14h10"/>',
});
const FN_PHOTOS = {
  me: '1488426862026-3ee34a7d66df', hira: '1607746882042-944635dfe10e', omar: '1500648767791-00dcc994a43e', ellie: '1580489944761-15a19d654956',
  bilal: '1506794778202-cad84cf45f1d', saad: '1531427186611-ecfd6d936c79', sara: '1544725176-7c40e5a71c5e', saima: '1573496359142-b8d87734a5a2',
  wall: '1470071459604-3b5ec3a7fe05',
} as const;
export type FNPhotos = Partial<Record<keyof typeof FN_PHOTOS, string>>;
const FN_FACES = new Set(['me', 'hira', 'omar', 'ellie', 'bilal', 'saad', 'sara', 'saima']);

/* ---------- Dates. All demo dates are fixed, so every screen and every screenshot agree. ---------- */
export const FN_TODAY = '2026-12-03';
/** Now, in minutes after midnight in Lahore. */
export const FN_NOW = 9 * 60 + 41;
export const FN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const FN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const fnD = (iso: string) => new Date(iso + 'T00:00:00Z');
export const fnIso = (d: Date) => d.toISOString().slice(0, 10);
export const fnAdd = (iso: string, n: number) => fnIso(new Date(fnD(iso).getTime() + n * 864e5));
export const fnDow = (iso: string) => fnD(iso).getUTCDay();
export const fnDate = (iso: string) => fnD(iso).getUTCDate();
export const fnMonth = (iso: string) => fnD(iso).getUTCMonth();
/** Monday of the week holding iso (weeks start on Monday). */
export const fnMonday = (iso: string) => fnAdd(iso, -((fnDow(iso) + 6) % 7));
/** ISO week number. */
export function fnWeekNo(iso: string) {
  const d = fnD(iso);
  d.setUTCDate(d.getUTCDate() + 3 - ((d.getUTCDay() + 6) % 7));
  const y = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
  return 1 + Math.round(((d.getTime() - y.getTime()) / 864e5 - 3 + ((y.getUTCDay() + 6) % 7)) / 7);
}
/** "Thursday 3 December" */
export const fnLong = (iso: string) => `${FN_DAYS[fnDow(iso)]} ${fnDate(iso)} ${FN_MONTHS[fnMonth(iso)]}`;
/** "Thu 3 Dec" */
export const fnShort = (iso: string) => `${FN_DAYS[fnDow(iso)]!.slice(0, 3)} ${fnDate(iso)} ${FN_MONTHS[fnMonth(iso)]!.slice(0, 3)}`;
/** "Today", "Tomorrow", "Yesterday" or the weekday. */
export function fnRel(iso: string) {
  const n = Math.round((fnD(iso).getTime() - fnD(FN_TODAY).getTime()) / 864e5);
  return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n === -1 ? 'Yesterday' : FN_DAYS[fnDow(iso)]!;
}
const fnP2 = (n: number) => String(n).padStart(2, '0');
/** Minutes after midnight as 24-hour time: 14:32. */
export const fnHm = (m: number) => `${fnP2(Math.floor((((m % 1440) + 1440) % 1440) / 60))}:${fnP2((((m % 60) + 60) % 60))}`;
/** 45 min, 1 h, 2 h 15 min */
export const fnDur = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);
const fnT = (hm: string) => +hm.slice(0, 2) * 60 + +hm.slice(3);

/* ---------- Cities, people and calendars ---------- */
export interface FNZone { id: string; city: string; abbr: string; off: number; rise: number; set: number; work: [number, number] }
/** December offsets from UTC (hours), sunrise and sunset on 3 December, and working hours (local minutes). */
export const FN_ZONES: Record<string, FNZone> = {
  lahore: { id: 'lahore', city: 'Lahore', abbr: 'PKT', off: 5, rise: 6 * 60 + 51, set: 17 * 60 + 1, work: [540, 1080] },
  dubai: { id: 'dubai', city: 'Dubai', abbr: 'GST', off: 4, rise: 6 * 60 + 52, set: 17 * 60 + 30, work: [540, 1080] },
  london: { id: 'london', city: 'London', abbr: 'GMT', off: 0, rise: 7 * 60 + 51, set: 15 * 60 + 54, work: [540, 1050] },
  toronto: { id: 'toronto', city: 'Toronto', abbr: 'EST', off: -5, rise: 7 * 60 + 29, set: 16 * 60 + 42, work: [540, 1020] },
};
export const FN_HOME = FN_ZONES.lahore!;
export interface FNPerson { id: string; name: string; first: string; role: string; zone: string; photo?: keyof typeof FN_PHOTOS; ini?: string; email: string }
export const FN_PEOPLE: Record<string, FNPerson> = {
  me: { id: 'me', name: 'Mehr Qureshi', first: 'Mehr', role: 'Design lead, Kestrel Studio', zone: 'lahore', photo: 'me', email: 'mehr@kestrel.example' },
  omar: { id: 'omar', name: 'Omar Haddad', first: 'Omar', role: 'Client lead, Sablewood Properties', zone: 'dubai', photo: 'omar', email: 'omar.haddad@sablewood.example' },
  ellie: { id: 'ellie', name: 'Ellie Marsh', first: 'Ellie', role: 'Design director, London', zone: 'london', photo: 'ellie', email: 'ellie@kestrel.example' },
  hira: { id: 'hira', name: 'Hira Baig', first: 'Hira', role: 'Friend', zone: 'lahore', photo: 'hira', email: 'hira.baig@example.com' },
  bilal: { id: 'bilal', name: 'Bilal Anwar', first: 'Bilal', role: 'Product manager', zone: 'lahore', photo: 'bilal', email: 'bilal@kestrel.example' },
  saad: { id: 'saad', name: 'Saad Rehman', first: 'Saad', role: 'Engineer', zone: 'lahore', photo: 'saad', email: 'saad@kestrel.example' },
  saima: { id: 'saima', name: 'Ms Saima Iqbal', first: 'Saima', role: 'Class teacher, 3-B', zone: 'lahore', photo: 'saima', email: 'saima.iqbal@larkspur.example' },
  faris: { id: 'faris', name: 'Faris Qureshi', first: 'Faris', role: 'Family', zone: 'lahore', ini: 'FQ', email: 'faris.q@example.com' },
  sara: { id: 'sara', name: 'Sara Qureshi', first: 'Sara', role: 'Sister', zone: 'toronto', photo: 'sara', email: 'sara.q@example.com' },
};
export const fnWho = (id: string) => FN_PEOPLE[id] ?? FN_PEOPLE.me!;
/** A portrait, or initials for people without one. */
export const fnFace = (photos: FNPhotos | undefined, id: string, size = 36) => {
  const p = fnWho(id);
  return p.photo ? fnAv(photos, p.photo, size, p.name) : fnIni(p.ini ?? p.first.slice(0, 2), size);
};
export interface FNCal { id: string; name: string; c: number; acct: string }
/** Six calendars on a validated palette (dataviz: lightness band, chroma and CVD checked, light and dark). */
export const FN_CALS: FNCal[] = [
  { id: 'work', name: 'Work', c: 1, acct: 'mehr@kestrel.example' },
  { id: 'focus', name: 'Focus', c: 2, acct: 'mehr@kestrel.example' },
  { id: 'family', name: 'Family', c: 3, acct: 'Shared with Faris' },
  { id: 'personal', name: 'Personal', c: 4, acct: 'mehr.qureshi@example.com' },
  { id: 'travel', name: 'Travel', c: 5, acct: 'mehr.qureshi@example.com' },
  { id: 'holidays', name: 'Holidays in Pakistan', c: 6, acct: 'Subscribed' },
];
export const fnCal = (id: string) => FN_CALS.find((c) => c.id === id) ?? FN_CALS[0]!;
export const fnC = (cal: string) => `var(--mmfn-c${fnCal(cal).c})`;

/* ---------- One fortnight of events (30 November to 13 December), then the rest of December ---------- */
export interface FNEvent {
  id: string; day: string; s: number; e: number; cal: string; title: string;
  where?: string; who?: string[]; org?: string; travel?: number; video?: boolean; note?: string; all?: boolean; to?: string;
}
const fnE = (id: string, md: string, s: string, e: string, cal: string, title: string, x: Partial<FNEvent> = {}): FNEvent => ({ id, day: `2026-${md}`, s: fnT(s), e: fnT(e), cal, title, ...x });
const FN_SU = (md: string) => fnE(`su${md}`, md, '09:00', '09:15', 'work', 'Stand-up', { video: true, who: ['bilal', 'saad'], org: 'bilal' });
export const FN_EVENTS: FNEvent[] = [
  FN_SU('11-30'),
  fnE('fc30', '11-30', '10:00', '12:00', 'focus', 'Focus: checkout flows'),
  fnE('hp30', '11-30', '13:30', '14:15', 'work', 'Hiring panel, product designer', { where: 'Room 2', who: ['bilal', 'saad'] }),
  fnE('sw30', '11-30', '17:30', '18:15', 'family', 'Zayn, swimming', { where: 'Model Town pool' }),
  fnE('sr01', '12-01', '07:30', '08:00', 'family', 'School run', { where: 'Larkspur School' }),
  FN_SU('12-01'),
  fnE('rm01', '12-01', '11:00', '11:50', 'work', 'Roadmap with Bilal', { who: ['bilal'] }),
  fnE('ln01', '12-01', '14:00', '15:00', 'work', 'Sync with London', { video: true, who: ['ellie'], org: 'ellie' }),
  fnE('fb01', '12-01', '18:30', '19:30', 'family', 'Zayn, football', { where: 'Race Course Park' }),
  FN_SU('12-02'),
  fnE('fc02', '12-02', '09:30', '12:30', 'focus', 'Focus: booking flow'),
  fnE('lu02', '12-02', '13:00', '13:45', 'personal', 'Lunch'),
  fnE('cr02', '12-02', '15:00', '16:00', 'work', 'Client review, Dubai', { video: true, who: ['omar'], org: 'omar' }),
  fnE('am02', '12-02', '17:30', '18:00', 'personal', 'Call Amma'),
  fnE('sr03', '12-03', '07:30', '08:00', 'family', 'School run', { where: 'Larkspur School, Gulberg III' }),
  FN_SU('12-03'),
  fnE('dr03', '12-03', '10:00', '10:45', 'work', 'Design review: onboarding', { where: 'Room 3, Kestrel Studio', who: ['bilal', 'saad', 'ellie'], org: 'me' }),
  fnE('fc03', '12-03', '11:30', '12:45', 'focus', 'Focus: booking flow'),
  fnE('sd03', '12-03', '14:00', '14:45', 'work', 'Sync with Dubai', { video: true, who: ['omar'], org: 'omar' }),
  fnE('pt03', '12-03', '15:00', '15:30', 'family', 'Parent‑teacher meeting', { where: 'Larkspur School, Gulberg III', travel: 28, who: ['saima', 'faris'], org: 'saima', note: 'Bring Zayn’s maths folder and the reading log. Ms Iqbal has 15 minutes per family.' }),
  fnE('lc03', '12-03', '16:30', '17:30', 'work', 'London crit with Ellie', { video: true, who: ['ellie'], org: 'ellie' }),
  fnE('dn03', '12-03', '19:30', '21:30', 'family', 'Dinner at Amma’s', { where: 'Model Town' }),
  FN_SU('12-04'),
  fnE('qp04', '12-04', '10:00', '11:00', 'work', 'Quarterly planning', { where: 'Room 1', who: ['bilal', 'saad', 'ellie'], org: 'bilal' }),
  fnE('qa04', '12-04', '15:30', '16:30', 'work', 'Design QA', { who: ['saad'] }),
  fnE('fm04', '12-04', '20:00', '22:00', 'family', 'Film night'),
  fnE('ck05', '12-05', '10:00', '11:30', 'family', 'Zayn, cricket practice', { where: 'Gymkhana ground' }),
  fnE('hb05', '12-05', '13:00', '15:00', 'personal', 'Hira’s birthday lunch', { where: 'Tamarind House, MM Alam Road', who: ['hira'], org: 'hira' }),
  fnE('br06', '12-06', '11:00', '12:30', 'family', 'Brunch with Faris’s parents', { where: 'DHA Phase 6' }),
  fnE('pw06', '12-06', '18:00', '18:30', 'personal', 'Plan the week'),
  FN_SU('12-07'),
  fnE('us07', '12-07', '11:00', '12:30', 'work', 'Usability sessions', { where: 'Room 2' }),
  fnE('sw07', '12-07', '17:30', '18:15', 'family', 'Zayn, swimming', { where: 'Model Town pool' }),
  FN_SU('12-08'),
  fnE('fc08', '12-08', '10:00', '11:30', 'focus', 'Focus: design tokens'),
  fnE('dt08', '12-08', '15:30', '16:15', 'family', 'Zayn, dentist', { where: 'Gulberg dental clinic', travel: 20 }),
  FN_SU('12-09'),
  fnE('ws09', '12-09', '14:00', '15:00', 'work', 'Workshop: design tokens', { who: ['saad', 'bilal'] }),
  fnE('sr10', '12-10', '07:30', '08:00', 'family', 'School run', { where: 'Larkspur School' }),
  FN_SU('12-10'),
  fnE('oo10', '12-10', '11:00', '11:30', 'work', '1:1 with Bilal', { who: ['bilal'] }),
  fnE('gy10', '12-10', '17:00', '18:00', 'personal', 'Gym'),
  FN_SU('12-11'),
  fnE('sd11', '12-11', '10:00', '11:00', 'work', 'Sprint demo', { where: 'Room 1' }),
  fnE('ck12', '12-12', '10:00', '11:30', 'family', 'Zayn, cricket practice', { where: 'Gymkhana ground' }),
  fnE('pk13', '12-13', '20:00', '20:30', 'personal', 'Pack for Dubai'),
  fnE('dxb', '12-14', '00:00', '00:00', 'travel', 'Dubai', { all: true, to: '2026-12-17', where: 'Sablewood Properties' }),
  fnE('fl14', '12-14', '08:15', '11:25', 'travel', 'Flight to Dubai', { where: 'LHE to DXB, gate 4' }),
  fnE('sw15', '12-15', '10:00', '13:00', 'work', 'Site walk with Omar', { where: 'Sablewood, Dubai Hills', who: ['omar'], org: 'omar' }),
  fnE('ws16', '12-16', '10:00', '15:00', 'work', 'Workshop, Sablewood', { where: 'Sablewood, Dubai Hills', who: ['omar'] }),
  fnE('fl17', '12-17', '20:40', '23:55', 'travel', 'Flight home', { where: 'DXB to LHE' }),
  fnE('cc19', '12-19', '11:00', '12:30', 'family', 'Zayn’s school concert', { where: 'Larkspur School' }),
  fnE('qd25', '12-25', '00:00', '00:00', 'holidays', 'Quaid‑e‑Azam Day', { all: true }),
];
// the rest of December and the first days of January, seeded so the month view has believable busy days
{
  const pool: [string, string, number][] = [['Design crit', 'work', 45], ['Roadmap review', 'work', 60], ['1:1 with Saad', 'work', 30], ['Focus block', 'focus', 120], ['Hiring panel', 'work', 45], ['Research readout', 'work', 60], ['Focus block', 'focus', 90], ['Sync with London', 'work', 45]];
  const r = fnRand(31);
  for (let d = '2026-12-18'; d <= '2027-01-03'; d = fnAdd(d, 1)) {
    const w = fnDow(d);
    if (d === '2026-12-25' || d === '2027-01-01') continue;
    if (w === 0 || w === 6) {
      if (r() < 0.55) FN_EVENTS.push({ id: `g${d}`, day: d, s: 600 + Math.floor(r() * 6) * 30, e: 0, cal: 'family', title: ['Zayn, cricket practice', 'Lunch with the Baigs', 'Grocery run'][Math.floor(r() * 3)]! });
      continue;
    }
    if (d !== '2026-12-19') FN_EVENTS.push(FN_SU(d.slice(5)));
    const n = 1 + Math.floor(r() * 3);
    let t = 600;
    for (let i = 0; i < n; i++) {
      const [title, cal, len] = pool[Math.floor(r() * pool.length)]!;
      t += Math.floor(r() * 4) * 30;
      if (t + len > 1080) break;
      FN_EVENTS.push({ id: `g${d}${i}`, day: d, s: t, e: t + len, cal, title });
      t += len + 30;
    }
  }
  FN_EVENTS.forEach((e) => { if (!e.e && !e.all) e.e = e.s + 60; });
}
export const fnEv = (id: string) => FN_EVENTS.find((e) => e.id === id);
/** Timed events of a day, in order. */
export const fnDay = (iso: string, list = FN_EVENTS) => list.filter((e) => e.day === iso && !e.all).sort((a, b) => a.s - b.s || b.e - a.e);
/** All-day events covering a day. */
export const fnAllDay = (iso: string, list = FN_EVENTS) => list.filter((e) => e.all && iso >= e.day && iso <= (e.to ?? e.day));
/** Effective start: the moment you have to leave. */
export const fnFrom = (e: FNEvent) => e.s - (e.travel ?? 0);
/** Is the event over (relative to the demo's now)? */
export const fnPast = (e: FNEvent) => e.day < FN_TODAY || (e.day === FN_TODAY && e.e <= FN_NOW);

/** Side-by-side lanes for overlapping events: id -> [lane, lanes]. Travel time is drawn behind and does not take a lane. */
export function fnLanes(evs: FNEvent[]) {
  const xs = evs.filter((e) => !e.all).slice().sort((a, b) => a.s - b.s || b.e - a.e);
  const out = new Map<string, [number, number]>();
  let group: FNEvent[] = [], cols: number[] = [], end = -1;
  const flush = () => { const n = Math.max(1, cols.length); group.forEach((e) => out.set(e.id, [out.get(e.id)![0], n])); group = []; cols = []; };
  for (const e of xs) {
    if (e.s >= end) { flush(); end = -1; }
    let c = cols.findIndex((x) => x <= e.s);
    if (c < 0) { c = cols.length; cols.push(e.e); } else cols[c] = e.e;
    out.set(e.id, [c, 0]);
    group.push(e);
    end = Math.max(end, e.e);
  }
  flush();
  return out;
}
/** Where two events (or an event and someone's travel) overlap: [a, b, from, to]. */
export function fnClashes(evs: FNEvent[]) {
  const xs = evs.filter((e) => !e.all);
  const out: [FNEvent, FNEvent, number, number][] = [];
  xs.forEach((a, i) => xs.slice(i + 1).forEach((b) => {
    const f = Math.max(fnFrom(a), fnFrom(b)), t = Math.min(a.e, b.e);
    if (t > f) out.push([a, b, f, t]);
  }));
  return out;
}
/** Events that overlap a time on a day. */
export const fnAt = (iso: string, s: number, e: number, list = FN_EVENTS) => fnDay(iso, list).filter((x) => fnFrom(x) < e && x.e > s);
/** Busy intervals of a day, merged (travel counts). */
export function fnBusy(iso: string, list = FN_EVENTS, from = 0, to = 1440) {
  const xs = fnDay(iso, list).map((e) => [Math.max(from, fnFrom(e)), Math.min(to, e.e)] as [number, number]).filter(([a, b]) => b > a).sort((a, b) => a[0] - b[0]);
  const out: [number, number][] = [];
  for (const x of xs) { const l = out[out.length - 1]; if (l && x[0] <= l[1]) l[1] = Math.max(l[1], x[1]); else out.push([...x]); }
  return out;
}
/** Free gaps of at least `min` minutes inside working hours. */
export function fnGaps(iso: string, list = FN_EVENTS, min = 30, from = FN_HOME.work[0], to = FN_HOME.work[1]) {
  const out: [number, number][] = [];
  let t = from;
  for (const [a, b] of fnBusy(iso, list, from, to)) { if (a - t >= min) out.push([t, a]); t = Math.max(t, b); }
  if (to - t >= min) out.push([t, to]);
  return out;
}
/** Free minutes inside working hours. */
export const fnFree = (iso: string, list = FN_EVENTS) => (FN_HOME.work[1] - FN_HOME.work[0]) - fnBusy(iso, list, FN_HOME.work[0], FN_HOME.work[1]).reduce((n, [a, b]) => n + b - a, 0);
/** One line about a day: "7 events, 4 h 15 min free". */
export function fnSummary(iso: string, list = FN_EVENTS) {
  const n = fnDay(iso, list).length;
  const f = fnFree(iso, list);
  return `${n} ${n === 1 ? 'event' : 'events'}, ${f >= 540 ? 'free all day' : `${fnDur(f)} free`}`;
}

/**
 * The day strip: a whole day squeezed into a bar (07:00 to 22:00), busy time in calendar colours, now in red.
 * The same engine draws the week strip, the month cells, the invites, the widget and the event detail.
 */
export function fnStrip(iso: string, w: number, h: number, o: { from?: number; to?: number; list?: FNEvent[]; slot?: [number, number]; now?: boolean; vertical?: boolean; r?: number } = {}) {
  const from = o.from ?? 420, to = o.to ?? 1320, span = to - from, list = o.list ?? FN_EVENTS;
  const L = o.vertical ? h : w;
  const k = (m: number) => ((Math.min(to, Math.max(from, m)) - from) / span) * L;
  const r = o.r ?? Math.min(2, (o.vertical ? w : h) / 2);
  const rect = (a: number, b: number, style: string) => {
    const p = k(a), q = Math.max(k(b) - 0.8, p + 1.2);
    return o.vertical ? `<rect x="0" y="${p.toFixed(1)}" width="${w}" height="${(q - p).toFixed(1)}" rx="${r}" style="${style}"/>` : `<rect x="${p.toFixed(1)}" y="0" width="${(q - p).toFixed(1)}" height="${h}" rx="${r}" style="${style}"/>`;
  };
  let s = `<svg class="mmfn__strip" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${o.vertical ? `<rect x="0" y="0" width="${w}" height="${h}" rx="${r}" style="fill:var(--mmfn-fill2)"/>` : `<rect x="0" y="0" width="${w}" height="${h}" rx="${r}" style="fill:var(--mmfn-fill2)"/>`}`;
  for (const e of fnDay(iso, list)) if (e.e > from && e.s < to) s += rect(e.s, e.e, `fill:${fnC(e.cal)}${fnPast(e) ? ';opacity:.45' : ''}`);
  if (o.slot) s += rect(o.slot[0], o.slot[1], 'fill:none;stroke:var(--mmfn-text);stroke-width:1.5;stroke-dasharray:2.5 2');
  if (o.now && iso === FN_TODAY && FN_NOW > from && FN_NOW < to) {
    const p = k(FN_NOW);
    s += o.vertical ? `<rect x="-2" y="${(p - 0.75).toFixed(1)}" width="${w + 4}" height="1.5" style="fill:var(--mmfn-now)"/>` : `<rect x="${(p - 0.75).toFixed(1)}" y="-2" width="1.5" height="${h + 4}" style="fill:var(--mmfn-now)"/>`;
  }
  return s + '</svg>';
}

/** Big numeral header: "3" with the weekday and month beside it. */
export function fnAlmanac(iso: string, sub: string, right = '') {
  const today = iso === FN_TODAY;
  return `<header class="mmfn__alm"><span class="mmfn__big" aria-hidden="true" data-big>${fnDate(iso)}</span><div><b class="${today ? 'mmfn__today' : ''}" data-dow>${FN_DAYS[fnDow(iso)]}</b><small data-mon>${FN_MONTHS[fnMonth(iso)]} ${iso.slice(0, 4)}</small><small data-sum>${fnEsc(sub)}</small></div>${right ? `<nav>${right}</nav>` : ''}<h1 class="mmfn-sr" data-h1>${fnLong(iso)}${today ? ', today' : ''}</h1></header>`;
}
/** The week strip: weekday letter, date and a day strip under each day. */
export function fnWeekStrip(sel: string, list = FN_EVENTS) {
  const mon = fnMonday(sel);
  return `<div class="mmfn__wk" role="group" aria-label="Week of ${fnLong(mon)}">${Array.from({ length: 7 }, (_, i) => {
    const d = fnAdd(mon, i);
    return `<button type="button" data-day="${d}" class="${d === FN_TODAY ? 'mmfn__wk--today' : ''}" aria-pressed="${d === sel}" aria-label="${fnLong(d)}${d === FN_TODAY ? ', today' : ''}, ${fnSummary(d, list)}"><small>${FN_DAYS[fnDow(d)]!.slice(0, 1)}</small><b>${fnDate(d)}</b>${fnStrip(d, 36, 5, { list, now: true })}</button>`;
  }).join('')}</div>`;
}

/* ---------- The elastic day: one timeline you pinch to zoom and drag to create on ---------- */
export interface FNTimeline {
  el: HTMLElement;
  /** Hour height in px (32 to 120). */
  hh(): number;
  /** Zoom to an hour height, keeping the time under anchorY (px from the scroller top) still. */
  zoom(h: number, anchorY?: number, hud?: boolean): void;
  /** Animate the zoom (autoplay), around a time of day. */
  zoomTo(h: number, aroundMin: number, ms?: number): Promise<void>;
  setDay(iso: string, list?: FNEvent[]): void;
  /** Show a drag-to-create ghost (for the demo); null clears it. */
  ghost(s: number | null, e?: number): void;
  /** Scroll so a time sits at y px from the top. */
  scrollTo(min: number, y?: number, smooth?: boolean): void;
  destroy(): void;
}
export function fnTimeline(sc: HTMLElement, o: { day: string; list?: FNEvent[]; hh?: number; gaps?: boolean; onEvent?: (id: string) => void; onCreate?: (s: number, e: number, clash: FNEvent[]) => void; hudHost?: HTMLElement }): FNTimeline {
  let day = o.day, list = o.list ?? FN_EVENTS, hh = o.hh ?? 56, dead = false, raf = 0;
  const el = document.createElement('div');
  el.className = 'mmfn__tl';
  sc.appendChild(el);
  const hud = document.createElement('div');
  hud.className = 'mmfn__zoomhud';
  hud.setAttribute('aria-hidden', 'true');
  (o.hudHost ?? sc.parentElement ?? sc).appendChild(hud);
  let hudT = 0;
  const y = (m: number) => (m / 60) * hh + 10;
  const render = () => {
    const evs = fnDay(day, list);
    const lanes = fnLanes(evs);
    let s = '';
    for (let h = 0; h <= 24; h++) {
      s += `<i class="mmfn__hr" style="--m:${h * 60}"></i>`;
      if (h < 24) {
        s += `<i class="mmfn__hr mmfn__hr--h" style="--m:${h * 60 + 30}"></i>`;
        for (const q of [15, 30, 45]) s += `<i class="mmfn__hr mmfn__hr--q" style="--m:${h * 60 + q}"></i><span class="mmfn__hl mmfn__hl--q" style="--m:${h * 60 + q}" aria-hidden="true">:${q}</span>`;
      }
      if (h > 0 && h < 24) s += `<span class="mmfn__hl${h % 2 ? ' mmfn__hl--odd' : ''}" style="--m:${h * 60}" aria-hidden="true" data-h="${h}">${fnHm(h * 60)}</span>`;
    }
    const clash = fnClashes(evs);
    const clashIds = new Set(clash.flatMap(([a, b]) => [a.id, b.id]));
    for (const e of evs) {
      const [l, n] = lanes.get(e.id) ?? [0, 1];
      const st = `--c:${fnC(e.cal)};--l:${l / n};--w:${1 / n}`;
      if (e.travel) s += `<div class="mmfn__trv${clashIds.has(e.id) ? ' mmfn__trv--clash' : ''}" style="${st};--m:${fnFrom(e)};--d:${e.travel}" aria-hidden="true">${fnIcon('car', 13)}Leave ${fnHm(fnFrom(e))}</div>`;
      const when = `${fnHm(e.s)}–${fnHm(e.e)}`;
      const meta = [when, e.where ?? (e.video ? 'Video call' : '')].filter(Boolean).join(', ');
      s += `<button type="button" class="mmfn__ev${fnPast(e) ? ' mmfn__ev--past' : ''}" style="${st};--m:${e.s};--d:${e.e - e.s}" data-ev="${e.id}" data-len="${e.e - e.s}" aria-label="${fnEsc(e.title)}, ${when}${e.where ? `, ${fnEsc(e.where)}` : ''}${clashIds.has(e.id) ? ', overlaps another event' : ''}"><b dir="auto">${fnEsc(e.title)}</b><small>${fnEsc(meta)}</small>${clashIds.has(e.id) ? `<i>${fnIcon('alert', 14)}</i>` : ''}</button>`;
    }
    for (const [, , f, t] of clash) s += `<i class="mmfn__clash" style="--m:${f};--d:${t - f}" aria-hidden="true"></i>`;
    if (o.gaps !== false) for (const [a, b] of fnGaps(day, list)) if (day > FN_TODAY || (day === FN_TODAY && b > FN_NOW + 15)) {
      const a2 = day === FN_TODAY ? Math.max(a, Math.ceil((FN_NOW + 4) / 5) * 5) : a;
      if (b - a2 >= 30) s += `<button type="button" class="mmfn__gap" style="--m:${(a2 + b) / 2}" data-gap="${a2},${b}" data-glen="${b - a2}" aria-label="Free ${fnDur(b - a2)}, ${fnHm(a2)} to ${fnHm(b)}. Add an event">${fnIcon('plus', 14)}Free ${fnDur(b - a2)}</button>`;
    }
    if (day === FN_TODAY) s += `<div class="mmfn__nowl" style="--m:${FN_NOW}" data-now><b>${fnHm(FN_NOW)}</b></div>`;
    el.innerHTML = s + '<div class="mmfn__ghost" hidden data-ghost><b></b><small></small></div>';
    el.setAttribute('aria-label', `${fnLong(day)}, ${fnSummary(day, list)}`);
    el.setAttribute('role', 'group');
    sizes();
  };
  /** Density follows the zoom: labels every 2 h when tight, quarter hours when wide; events pick a one-line layout when short. */
  const sizes = () => {
    el.style.setProperty('--hh', `${hh}px`);
    el.dataset.z = hh < 40 ? 'xs' : hh < 62 ? 's' : hh < 96 ? 'm' : 'l';
    el.querySelectorAll<HTMLElement>('[data-ev]').forEach((b) => { const px = (+b.dataset.len! / 60) * hh; b.classList.toggle('mmfn__ev--one', px < 36); });
    el.querySelectorAll<HTMLElement>('[data-gap]').forEach((g) => g.classList.toggle('mmfn__gap--hide', (+g.dataset.glen! / 60) * hh < 30));
    if (day === FN_TODAY) {
      const ny = y(FN_NOW);
      el.querySelectorAll<HTMLElement>('.mmfn__hl').forEach((l) => { const m = +(l.style.getPropertyValue('--m') || 0); l.classList.toggle('mmfn__hl--hide', Math.abs(y(m) - ny) < 13); });
    }
  };
  const zoom = (h: number, anchorY?: number, showHud = true) => {
    const nh = fnClamp(h, 32, 120);
    const ay = anchorY ?? sc.clientHeight / 2;
    const min = ((sc.scrollTop + ay - 10) / hh) * 60;
    hh = nh;
    sizes();
    sc.scrollTop = (min / 60) * hh + 10 - ay;
    if (showHud) {
      hud.textContent = hh >= 96 ? 'Quarter hours' : hh < 40 ? 'Whole day' : `1 hour = ${Math.round(hh)} px`;
      hud.classList.add('mmfn__zoomhud--on');
      clearTimeout(hudT);
      hudT = window.setTimeout(() => hud.classList.remove('mmfn__zoomhud--on'), 900);
    }
  };
  const scrollTo = (min: number, at = 60, smooth = false) => sc.scrollTo({ top: Math.max(0, y(min) - at), behavior: smooth && !fnReduced() ? 'smooth' : 'auto' });
  // pinch: trackpad (ctrl + wheel), two fingers, or keys
  const onWheel = (e: WheelEvent) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    const r = sc.getBoundingClientRect();
    zoom(hh * Math.exp(-e.deltaY * 0.012), (e.clientY - r.top) / fnScale(sc));
  };
  sc.addEventListener('wheel', onWheel, { passive: false });
  const pts = new Map<number, { x: number; y: number }>();
  let pinch0 = 0, h0 = hh;
  // drag to create (mouse: press and drag; touch: hold, then drag)
  let mode: '' | 'wait' | 'make' = '', y0 = 0, m0 = 0, m1 = 0, hold = 0, pid = -1;
  const ghostEl = () => el.querySelector<HTMLElement>('[data-ghost]')!;
  const minAt = (clientY: number) => { const r = el.getBoundingClientRect(); return ((clientY - r.top) / fnScale(sc) - 10) / hh * 60; };
  const snap = (m: number) => fnClamp(Math.round(m / 5) * 5, 0, 1440);
  const setGhost = (s: number | null, e = 0) => {
    const g = ghostEl();
    if (s == null) { g.hidden = true; return []; }
    const a = Math.min(s, e), b = Math.max(s, e);
    const clash = fnAt(day, a, b, list);
    g.hidden = false;
    g.style.setProperty('--m', String(a));
    g.style.setProperty('--d', String(b - a));
    g.classList.toggle('mmfn__ghost--clash', clash.length > 0);
    g.querySelector('b')!.textContent = `${fnHm(a)}–${fnHm(b)}`;
    g.querySelector('small')!.innerHTML = clash.length ? `${fnIcon('alert', 13)}Overlaps ${fnEsc(clash[0]!.title)}` : fnDur(b - a);
    return clash;
  };
  const down = (e: PointerEvent) => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      pinch0 = Math.hypot(a!.x - b!.x, a!.y - b!.y);
      h0 = hh;
      clearTimeout(hold);
      if (mode === 'make') setGhost(null);
      mode = '';
      return;
    }
    if ((e.target as Element).closest('[data-ev],[data-gap]') || e.button > 0) return;
    pid = e.pointerId; y0 = e.clientY; m0 = snap(minAt(e.clientY)); m1 = m0 + 30;
    if (e.pointerType === 'mouse') mode = 'wait';
    else {
      mode = '';
      hold = window.setTimeout(() => { mode = 'make'; sc.style.overflowY = 'hidden'; setGhost(m0, m1); }, 380);
    }
  };
  const move = (e: PointerEvent) => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2 && pinch0) {
      const [a, b] = [...pts.values()];
      const r = sc.getBoundingClientRect();
      zoom(h0 * (Math.hypot(a!.x - b!.x, a!.y - b!.y) / pinch0), ((a!.y + b!.y) / 2 - r.top) / fnScale(sc));
      return;
    }
    if (e.pointerId !== pid) return;
    if (!mode && Math.abs(e.clientY - y0) > 8) clearTimeout(hold);
    if (mode === 'wait' && Math.abs(e.clientY - y0) > 6) { mode = 'make'; el.setPointerCapture(e.pointerId); }
    if (mode !== 'make') return;
    const m = snap(minAt(e.clientY));
    m1 = Math.abs(m - m0) < 15 ? m0 + (m >= m0 ? 15 : -15) : m;
    setGhost(m0, m1);
  };
  const up = (e: PointerEvent) => {
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch0 = 0;
    clearTimeout(hold);
    if (e.pointerId !== pid) return;
    pid = -1;
    sc.style.overflowY = '';
    if (mode === 'make') {
      const a = Math.min(m0, m1), b = Math.max(m0, m1);
      const clash = fnAt(day, a, b, list);
      if (o.onCreate) o.onCreate(a, b, clash); else setGhost(null);
    }
    mode = '';
  };
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', (e) => { pts.delete(e.pointerId); clearTimeout(hold); if (mode === 'make') setGhost(null); mode = ''; sc.style.overflowY = ''; });
  el.addEventListener('click', (e) => {
    const t = e.target as Element;
    const ev = t.closest<HTMLElement>('[data-ev]');
    if (ev) return o.onEvent?.(ev.dataset.ev!);
    const g = t.closest<HTMLElement>('[data-gap]');
    if (g) { const [a, b] = g.dataset.gap!.split(',').map(Number); const e2 = Math.min(b!, a! + 60); setGhost(a!, e2); o.onCreate?.(a!, e2, []); }
  });
  sc.addEventListener('keydown', (e) => {
    if (e.key === '+' || e.key === '=') { e.preventDefault(); zoom(hh * 1.25); }
    else if (e.key === '-' || e.key === '_') { e.preventDefault(); zoom(hh / 1.25); }
  });
  if (!sc.hasAttribute('tabindex')) sc.tabIndex = 0;
  sc.setAttribute('aria-label', 'Timeline. Press plus or minus to zoom.');
  render();
  return {
    el, hh: () => hh, zoom, scrollTo,
    zoomTo(h: number, around: number, ms = 900) {
      return new Promise<void>((res) => {
        const a = hh, t0 = performance.now();
        const ay = y(around) - sc.scrollTop;
        if (fnReduced()) { zoom(h, ay); return res(); }
        const step = (now: number) => {
          if (dead) return res();
          const k = fnClamp((now - t0) / ms);
          const ease = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
          zoom(a + (h - a) * ease, ay);
          if (k < 1) raf = requestAnimationFrame(step); else res();
        };
        raf = requestAnimationFrame(step);
      });
    },
    setDay(iso: string, l?: FNEvent[]) { day = iso; if (l) list = l; render(); },
    ghost: (s: number | null, e = 0) => { setGhost(s, e); },
    destroy() { dead = true; cancelAnimationFrame(raf); clearTimeout(hudT); clearTimeout(hold); sc.removeEventListener('wheel', onWheel); el.remove(); hud.remove(); },
  };
}

/* ---------- Natural language: "lunch with Hira fri 1pm" fills the form as you type ---------- */
export interface FNParsed { title: string; day: string; s: number; e: number; cal: string; who: string[]; where: string; toks: [number, number, string][]; hasDay: boolean; hasTime: boolean }
const FN_WD = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
export function fnParse(text: string, today = FN_TODAY): FNParsed {
  const low = text.toLowerCase();
  const toks: [number, number, string][] = [];
  let day = today, s = -1, dur = 0, hasDay = false, where = '', cal = '';
  const who: string[] = [];
  const take = (re: RegExp, kind: string, fn: (m: RegExpExecArray) => boolean | void) => {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(low))) {
      const a = m.index, b = a + m[0].length;
      if (toks.some(([x, y]) => a < y && b > x)) continue;
      if (fn(m) === false) continue;
      toks.push([a, b, kind]);
    }
  };
  take(/\b(\d{1,2})(?::([0-5]\d))?\s?(am|pm)\b/g, 'time', (m) => { let h = +m[1]! % 12; if (m[3] === 'pm') h += 12; s = h * 60 + (+(m[2] ?? 0)); });
  take(/\b([01]?\d|2[0-3]):([0-5]\d)\b/g, 'time', (m) => { s = +m[1]! * 60 + +m[2]!; });
  take(/\bnoon\b/g, 'time', () => { s = 720; });
  take(/\bfor\s+(\d+(?:\.\d)?)\s*(h|hr|hrs|hours?|m|min|mins|minutes?)\b/g, 'dur', (m) => { const v = +m[1]!; dur = /^h/.test(m[2]!) ? Math.round(v * 60) : v; });
  take(/\bfor\s+an?\s+hour\b/g, 'dur', () => { dur = 60; });
  take(/\b(today|tonight|tomorrow|tmrw|tmr)\b/g, 'day', (m) => { day = m[1] === 'today' || m[1] === 'tonight' ? today : fnAdd(today, 1); hasDay = true; if (m[1] === 'tonight' && s < 0) s = 1200; });
  take(/\b(next\s+)?(sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat)(?:day|nesday|sday|urday)?\b/g, 'day', (m) => {
    const w = FN_WD.indexOf(m[2]!.slice(0, 3));
    let n = (w - fnDow(today) + 7) % 7;
    if (m[1]) n += n === 0 ? 7 : 7;
    day = fnAdd(today, n); hasDay = true;
  });
  take(/\b(\d{1,2})\s(dec|december|jan|january|nov|november)\b/g, 'day', (m) => { const mo = m[2]!.startsWith('dec') ? 12 : m[2]!.startsWith('jan') ? 1 : 11; day = `${mo === 1 ? 2027 : 2026}-${String(mo).padStart(2, '0')}-${m[1]!.padStart(2, '0')}`; hasDay = true; });
  take(/#(work|focus|family|personal|travel)\b/g, 'cal', (m) => { cal = m[1]!; });
  take(/\bwith\s+([a-z]+)(?:\s+and\s+([a-z]+))?/g, 'who', (m) => {
    const ids = [m[1], m[2]].filter(Boolean).map((n) => Object.values(FN_PEOPLE).find((p) => p.id !== 'me' && p.first.toLowerCase() === n)?.id).filter(Boolean) as string[];
    if (!ids.length) return false;
    who.push(...ids);
  });
  take(/\b(?:at|in)\s+([a-z][a-z'’]+(?:\s+[a-z][a-z'’]+){0,2})$/g, 'where', (m) => { if (/^(the\s)?(morning|afternoon|evening|office)$/.test(m[1]!)) return false; where = text.slice(m.index + m[0].indexOf(m[1]!), m.index + m[0].length).replace(/\b\w/g, (c) => c.toUpperCase()); });
  const w0 = (re: RegExp) => re.test(low);
  if (!cal) cal = w0(/\b(lunch|dinner|coffee|birthday|gym|brunch)\b/) ? 'personal' : w0(/\b(school|zayn|dentist|doctor|parents?)\b/) ? 'family' : w0(/\b(flight|fly|train)\b/) ? 'travel' : w0(/\bfocus\b/) ? 'focus' : 'work';
  if (!dur) dur = w0(/\bcoffee|call\b/) ? 30 : w0(/\bstand-?up\b/) ? 15 : 60;
  const hasTime = s >= 0;
  // no time typed: the first free slot of that length (from now on today, from 09:00 on other days)
  if (!hasTime) { s = 600; for (let t = day === today ? Math.ceil((FN_NOW + 15) / 15) * 15 : FN_HOME.work[0]; t + dur <= FN_HOME.work[1]; t += 15) if (!fnAt(day, t, t + dur).length) { s = t; break; } }
  // the title is what is left once the day, time, length, place and calendar are taken out ("with Hira" stays)
  const cut = toks.filter(([, , k]) => k !== 'who').sort((a, b) => a[0] - b[0]);
  let t = '', at = 0;
  for (const [a, b] of cut) { t += text.slice(at, a) + ' '; at = b; }
  t += text.slice(at);
  t = t.replace(/\b(on|at|in|for)\s*$/i, '').replace(/\s+(on|at)\s+(?=\s)/gi, ' ').replace(/\s{2,}/g, ' ').trim().replace(/\s+(on|at|in|for)$/i, '');
  who.forEach((id) => { const p = fnWho(id); t = t.replace(new RegExp(`\\b${p.first}\\b`, 'i'), p.first); });
  const title = t ? t[0]!.toUpperCase() + t.slice(1) : '';
  return { title, day, s, e: s + dur, cal, who, where, toks: toks.sort((a, b) => a[0] - b[0]), hasDay, hasTime };
}

/* ---------- Find a time: three people across three time zones ---------- */
/** Busy blocks of the other people next week, in their own local time. */
const FN_OTHERS: Record<string, Record<string, [string, string][]>> = {
  omar: { '12-07': [['13:00', '14:30']], '12-08': [['15:00', '16:00']], '12-09': [['13:00', '14:00']], '12-10': [['14:00', '16:30']], '12-11': [['09:00', '13:00']] },
  ellie: { '12-07': [['09:00', '10:00'], ['11:00', '11:30']], '12-08': [['10:30', '11:30']], '12-09': [['11:00', '12:30']], '12-10': [['09:00', '11:00']], '12-11': [['12:00', '13:00']] },
};
/** Busy intervals of a person on a day, in Lahore minutes. */
export function fnBusyOf(id: string, iso: string): [number, number][] {
  if (id === 'me') return fnBusy(iso);
  const z = FN_ZONES[fnWho(id).zone]!, sh = (FN_HOME.off - z.off) * 60;
  return (FN_OTHERS[id]?.[iso.slice(5)] ?? []).map(([a, b]) => [fnT(a) + sh, fnT(b) + sh] as [number, number]);
}
/** A person's working hours on a day, in Lahore minutes. */
export const fnWorkOf = (id: string): [number, number] => { const z = FN_ZONES[fnWho(id).zone]!, sh = (FN_HOME.off - z.off) * 60; return [z.work[0] + sh, z.work[1] + sh]; };
/** Local time for a person at a Lahore minute: "09:15". */
export const fnLocal = (id: string, m: number) => fnHm(m - (FN_HOME.off - FN_ZONES[fnWho(id).zone]!.off) * 60);
export interface FNSlot { day: string; s: number; e: number; score: number; note: string; busy: string[] }
/** Who is busy for a slot. */
export const fnWhoBusy = (ids: string[], iso: string, s: number, e: number) => ids.filter((id) => fnBusyOf(id, iso).some(([a, b]) => a < e && b > s) || s < fnWorkOf(id)[0] || e > fnWorkOf(id)[1]);
/** The best time on each day for everyone, ranked: inside everyone's working hours, nobody busy, not first or last thing for anyone. */
export function fnSlots(ids: string[], dur: number, days: string[]): FNSlot[] {
  const best: FNSlot[] = [];
  days.forEach((d, di) => {
    let top: FNSlot | null = null;
    for (let s = 0; s + dur <= 1440; s += 15) {
      if (fnWhoBusy(ids, d, s, s + dur).length) continue;
      let score = 100 - di * 4, note = 'Everyone is free';
      for (const id of ids) {
        const [a, b] = fnWorkOf(id);
        if (s - a < 60) { score -= 9; note = `Early for ${fnWho(id).first} (${fnLocal(id, s)})`; }
        if (b - (s + dur) < 45) { score -= 9; note = `Late for ${fnWho(id).first} (${fnLocal(id, s)})`; }
      }
      if (s % 30 === 0) score += 2;
      if (!top || score > top.score) top = { day: d, s, e: s + dur, score, note, busy: [] };
    }
    if (top) best.push(top);
  });
  return best.sort((a, b) => b.score - a.score);
}
// ---- end Fortnight kit ----
export function createFortnightWeek(host: HTMLElement, opts: FortnightWeekOptions = {}): FortnightWeek {
  const root = fnScreen('mmfnwk', 'Week', opts.dark);
  fnCss('mmfnwk-css', CSS);
  const timers = fnTimers();
  const list = FN_EVENTS.map((e) => ({ ...e }));
  const anchor = opts.day ?? FN_TODAY;
  let n: 3 | 7 = opts.days ?? 3;
  let hh = n === 3 ? 50 : 44;
  const first = () => (n === 7 ? fnMonday(anchor) : anchor);
  const days = () => Array.from({ length: n }, (_, i) => fnAdd(first(), i));
  const weekSum = () => { const ds = Array.from({ length: 7 }, (_, i) => fnAdd(fnMonday(anchor), i)); const c = ds.reduce((a, d) => a + fnDay(d, list).length, 0); const f = ds.slice(0, 5).reduce((a, d) => a + fnFree(d, list), 0); return `${c} events, ${Math.round(f / 60)} h free`; };
  const mon = fnMonday(anchor), sun = fnAdd(mon, 6);
  root.innerHTML = `${fnBar()}
    <div class="mmfn__col">
      <header class="mmfn__alm"><span class="mmfn__big" aria-hidden="true">${fnWeekNo(anchor)}</span><div><b>Week</b><small>${fnDate(mon)} ${FN_MONTHS[fnMonth(mon)]!.slice(0, 3)} to ${fnDate(sun)} ${FN_MONTHS[fnMonth(sun)]!.slice(0, 3)}</small><small data-sum>${weekSum()}</small></div><nav>${fnNavBtn('New event', 'plus')}</nav><h1 class="mmfn-sr">Week ${fnWeekNo(anchor)}, ${fnLong(mon)} to ${fnLong(sun)}</h1></header>
      <div style="padding:10px 16px 0">${fnSegHtml([['3', '3 days'], ['7', 'Week']], String(n), 'Days shown', 'data-seg')}</div>
      <div class="mmfnwk__days" data-days></div>
      <div class="mmfn__tlw" data-sc><div class="mmfnwk__grid" data-grid></div></div>
    </div>
    <div class="mmfnwk__tip" data-tip role="status"></div>
    ${fnTabs(1, { 4: '3' })}`;
  host.appendChild(root);
  const sc = root.querySelector<HTMLElement>('[data-sc]')!;
  const grid = root.querySelector<HTMLElement>('[data-grid]')!;
  const tip = root.querySelector<HTMLElement>('[data-tip]')!;
  const toast = fnToast(root, 92);
  const render = () => {
    const ds = days();
    root.classList.toggle('mmfnwk--three', n === 3);
    root.querySelector<HTMLElement>('[data-days]')!.style.setProperty('--n', String(n));
    root.querySelector('[data-days]')!.innerHTML = '<span></span>' + ds.map((d) => `<button type="button" class="${d === FN_TODAY ? 'mmfnwk--today' : ''}" data-open="${d}" aria-label="${fnLong(d)}, ${fnSummary(d, list)}"><small>${FN_DAYS[fnDow(d)]!.slice(0, n === 7 ? 1 : 3)}</small><b>${fnDate(d)}</b></button>`).join('');
    let s = '';
    for (let h = 0; h <= 24; h++) { s += `<i class="mmfnwk__hr" style="--m:${h * 60}"></i>`; if (h % 2 === 0 && h > 0 && h < 24) s += `<span class="mmfnwk__hl" style="--m:${h * 60}" aria-hidden="true">${fnHm(h * 60)}</span>`; }
    for (let c = 0; c < n; c++) s += `<i class="mmfnwk__vr" style="--c:${c}"></i>`;
    ds.forEach((d, c) => {
      const evs = fnDay(d, list);
      const lanes = fnLanes(evs);
      for (const e of evs) {
        const [l, k] = lanes.get(e.id) ?? [0, 1];
        const st = `--c:${c};--l:${l / k};--w:${1 / k};--c2:${fnC(e.cal)}`;
        if (e.travel) s += `<i class="mmfnwk__trv" style="--c:${c};--c2:${fnC(e.cal)};--m:${fnFrom(e)};--d:${e.travel}" aria-hidden="true"></i>`;
        // as many title lines as the block holds (none on a sliver), then the start time if a line is left
        const px = ((e.e - e.s) * hh) / 60 - 5, lh = n === 3 ? 15 : 12, lines = Math.max(0, Math.floor(px / lh));
        const time = px - Math.min(lines, 3) * lh >= 13 && lines > 1;
        s += `<button type="button" class="mmfnwk__ev${fnPast(e) ? ' mmfn__ev--past' : ''}" style="${st};--m:${e.s};--d:${e.e - e.s}" data-ev="${e.id}" aria-label="${fnEsc(e.title)}, ${fnShort(d)}, ${fnHm(e.s)} to ${fnHm(e.e)}. Drag to move.">${lines ? `<span style="-webkit-line-clamp:${Math.min(3, time ? lines - 1 : lines)}">${fnEsc(e.title)}</span>` : ''}${time ? `<small>${fnHm(e.s)}</small>` : ''}</button>`;
      }
    });
    const tc = ds.indexOf(FN_TODAY);
    s += `<div class="mmfnwk__now" style="--m:${FN_NOW};--n:${n}"><b>${fnHm(FN_NOW)}</b>${tc >= 0 ? `<i style="--c:${tc}"></i>` : ''}</div>`;
    s += `<div class="mmfnwk__ghost" data-ghost hidden></div>`;
    grid.innerHTML = s;
    grid.style.setProperty('--n', String(n));
    grid.style.setProperty('--hh', `${hh}px`);
  };
  render();
  sc.scrollTop = (FN_NOW - 100) / 60 * hh;
  // ctrl + scroll (trackpad pinch) zooms the hours around the pointer
  sc.addEventListener('wheel', (e) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    const r = sc.getBoundingClientRect(), y = (e.clientY - r.top) / fnScale(sc);
    const m = ((sc.scrollTop + y - 10) / hh) * 60;
    hh = fnClamp(hh * Math.exp(-e.deltaY * 0.012), 28, 96);
    grid.style.setProperty('--hh', `${hh}px`);
    sc.scrollTop = (m / 60) * hh + 10 - y;
    clearTimeout(zt);
    zt = window.setTimeout(() => { const top = sc.scrollTop; render(); sc.scrollTop = top; }, 140);
  }, { passive: false });
  let zt = 0;
  // drag an event across days
  const ghost = () => grid.querySelector<HTMLElement>('[data-ghost]')!;
  let drag: { id: string; dm: number; len: number; day: string; s: number; el: HTMLElement; x0: number; y0: number; on: boolean } | null = null;
  const place = (d: string, s: number) => {
    if (!drag) return [];
    const c = days().indexOf(d);
    const g = ghost();
    const ev = list.find((x) => x.id === drag!.id)!;
    g.hidden = false;
    g.style.setProperty('--c', String(Math.max(0, c)));
    g.style.setProperty('--m', String(s));
    g.style.setProperty('--d', String(drag.len));
    g.style.setProperty('--c2', fnC(ev.cal));
    g.innerHTML = `${fnEsc(ev.title)}`;
    const clash = fnAt(d, s, s + drag.len, list).filter((x) => x.id !== drag!.id);
    g.classList.toggle('mmfnwk__ghost--clash', clash.length > 0);
    tip.innerHTML = clash.length ? `${fnIcon('alert', 15)}<span>${fnShort(d)}, ${fnHm(s)}. Overlaps ${fnEsc(clash[0]!.title)}</span>` : `<span>${fnShort(d)}, ${fnHm(s)}–${fnHm(s + drag.len)}</span>`;
    tip.classList.add('mmfnwk__tip--on');
    drag.day = d; drag.s = s;
    return clash;
  };
  const lift = (id: string, el: HTMLElement) => {
    const ev = list.find((x) => x.id === id)!;
    drag = { id, dm: 0, len: ev.e - ev.s, day: ev.day, s: ev.s, el, x0: 0, y0: 0, on: true };
    el.classList.add('mmfnwk__ev--lift');
    place(ev.day, ev.s);
  };
  const drop = () => {
    if (!drag) return;
    const d = drag;
    drag = null;
    tip.classList.remove('mmfnwk__tip--on');
    const ev = list.find((x) => x.id === d.id)!;
    const was = { day: ev.day, s: ev.s, e: ev.e };
    if (was.day === d.day && was.s === d.s) { ghost().hidden = true; d.el.classList.remove('mmfnwk__ev--lift'); return; }
    ev.day = d.day; ev.s = d.s; ev.e = d.s + d.len;
    render();
    grid.querySelector(`[data-ev="${ev.id}"]`)?.classList.add('mmfnwk__ev--new');
    root.querySelector('[data-sum]')!.textContent = weekSum();
    opts.onMove?.({ id: ev.id, day: ev.day, start: fnHm(ev.s), end: fnHm(ev.e) });
    toast(`Moved to ${fnShort(ev.day)}, ${fnHm(ev.s)}`, 'check', ['Undo', () => { ev.day = was.day; ev.s = was.s; ev.e = was.e; render(); root.querySelector('[data-sum]')!.textContent = weekSum(); }]);
  };
  const at = (cx: number, cy: number) => {
    const r = grid.getBoundingClientRect(), k = fnScale(grid);
    const x = (cx - r.left) / k, y = (cy - r.top) / k;
    const c = fnClamp(Math.floor(((x - 40) / (grid.offsetWidth - 44)) * n), 0, n - 1);
    return { day: days()[c]!, m: ((y - 10) / hh) * 60 };
  };
  grid.addEventListener('pointerdown', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-ev]');
    if (!b || e.button > 0) return;
    const ev = list.find((x) => x.id === b.dataset.ev)!;
    const p = at(e.clientX, e.clientY);
    drag = { id: ev.id, dm: p.m - ev.s, len: ev.e - ev.s, day: ev.day, s: ev.s, el: b, x0: e.clientX, y0: e.clientY, on: false };
    b.setPointerCapture(e.pointerId);
  });
  grid.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (!drag.on) { if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) return; drag.on = true; drag.el.classList.add('mmfnwk__ev--lift'); }
    const p = at(e.clientX, e.clientY);
    place(p.day, fnClamp(Math.round((p.m - drag.dm) / 15) * 15, 0, 1440 - drag.len));
  });
  grid.addEventListener('pointerup', () => { if (drag && !drag.on) { const id = drag.id; drag = null; opts.onEvent?.(id); return; } drop(); });
  grid.addEventListener('pointercancel', () => { if (drag) { drag.el.classList.remove('mmfnwk__ev--lift'); ghost().hidden = true; tip.classList.remove('mmfnwk__tip--on'); } drag = null; });
  grid.addEventListener('keydown', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-ev]');
    if (!b) return;
    if (!drag && e.key === 'Enter') { e.preventDefault(); lift(b.dataset.ev!, b); return; }
    if (!drag) return;
    const ds = days();
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); const c = fnClamp(ds.indexOf(drag.day) + (e.key === 'ArrowLeft' ? -1 : 1), 0, n - 1); place(ds[c]!, drag.s); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); place(drag.day, fnClamp(drag.s + (e.key === 'ArrowUp' ? -15 : 15), 0, 1440 - drag.len)); }
    if (e.key === 'Enter') { e.preventDefault(); drop(); }
    if (e.key === 'Escape') { drag.el.classList.remove('mmfnwk__ev--lift'); ghost().hidden = true; tip.classList.remove('mmfnwk__tip--on'); drag = null; }
  });
  const seg = root.querySelector<HTMLElement>('[data-seg]')!;
  const setDays = (k: 3 | 7) => { n = k; hh = k === 3 ? 50 : 44; fnSeg(seg, String(k)); render(); sc.scrollTop = (FN_NOW - 100) / 60 * hh; };
  seg.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-v]'); if (b) setDays(+b.dataset.v! as 3 | 7); });
  fnChrome(root, { onTab: (i) => opts.onTab?.(i) });
  let stop = () => {};
  if (opts.autoplay) {
    const id = 'qa04';
    const step = (d: string, s: number) => () => place(d, s);
    stop = fnScript(root, timers, [
      [1600, () => { const el = grid.querySelector<HTMLElement>(`[data-ev="${id}"]`); if (el) lift(id, el); }],
      [500, step('2026-12-04', 15 * 60)],
      [450, step('2026-12-03', 15 * 60)],
      [450, step('2026-12-03', 14 * 60 + 30)],
      [1500, step('2026-12-03', 15 * 60 + 15)],
      [450, step('2026-12-03', 15 * 60 + 30)],
      [1100, drop],
      [3400, () => { const ev = list.find((x) => x.id === id)!; ev.day = '2026-12-04'; ev.s = 15 * 60 + 30; ev.e = 16 * 60 + 30; render(); root.querySelector('[data-sum]')!.textContent = weekSum(); }],
    ]);
  }
  return { setDays, destroy() { stop(); timers.clear(); root.remove(); } };
}
