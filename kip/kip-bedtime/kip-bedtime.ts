/*!
 * Bedtime · Motionmart · Kip app kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Plan tonight on a 24-hour dial: drag the bed and wake handles round the clock (5-minute detents) and the time in
 * bed, the sleep you will likely get (from your usual efficiency), what is left of your sleep debt and when wind-down
 * starts all update together. Your usual window is drawn behind it. Keyboard: arrows move the focused handle. No
 * dependencies.
 */
export interface KipBedtimeOptions {
  dark?: boolean;
  autoplay?: boolean;
  photos?: KZPhotos;
  onBack?: () => void;
  onSet?: (plan: { bed: string; wake: string; windDown: string }) => void;
}
export interface KipBedtime {
  destroy(): void;
}
const CSS = `
.mmkzbt__dial{position:relative;width:268px;height:268px;margin:10px auto 0;touch-action:none}
.mmkzbt__dial canvas{width:100%;height:100%}
.mmkzbt__mid{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;text-align:center;pointer-events:none}
.mmkzbt__mid span{font-size:12.5px;color:var(--mmkz-soft)}
.mmkzbt__mid b{font-size:30px;line-height:1.1;font-weight:300;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.mmkzbt__h{position:absolute;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;display:grid;place-items:center;cursor:grab;touch-action:none}
.mmkzbt__h i{width:30px;height:30px;border-radius:50%;background:var(--mmkz-card);box-shadow:0 0 0 2px var(--mmkz-at),0 4px 12px rgb(0 0 0/.35);display:grid;place-items:center;color:var(--mmkz-at)}
.mmkzbt__h i svg{width:16px;height:16px}
.mmkzbt__h:focus-visible i{box-shadow:0 0 0 2px var(--mmkz-at),0 0 0 5px var(--mmkz-tint)}
.mmkzbt__times{display:grid;grid-template-columns:1fr 1fr;margin:14px 16px 0;border-radius:12px;background:var(--mmkz-card)}
.mmkzbt__times > div{padding:12px 16px}
.mmkzbt__times > div + div{box-shadow:inset 1px 0 0 var(--mmkz-line)}
.mmkzbt__times span{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--mmkz-soft)}
.mmkzbt__times span svg{width:15px;height:15px}
.mmkzbt__times b{display:block;margin-top:3px;font-size:22px;font-weight:400;font-variant-numeric:tabular-nums}
`;
// ---- Kip kit (one engine for every Kip screen: theme, platform chrome, lists, sheets, data) ----
// Built to the pro-app skill: standard navigation, labelled tab bar, grouped lists before cards, no splash.
const KZ_CSS = `
.mmkz,.mmkz *,.mmkz *::before,.mmkz *::after{box-sizing:border-box}
.mmkz{--mmkz-a:var(--kip-accent,#e8a15a);--mmkz-ink:var(--kip-ink,#1a1206);--mmkz-bg:#f2f2f6;--mmkz-card:#ffffff;--mmkz-fill:rgb(118 118 128/.12);--mmkz-fill2:rgb(118 118 128/.07);--mmkz-line:rgb(60 60 67/.14);--mmkz-text:#111114;--mmkz-soft:rgb(60 60 67/.66);--mmkz-faint:rgb(60 60 67/.38);--mmkz-tabx:#8e8e93;--mmkz-at:color-mix(in srgb,var(--mmkz-a) 80%,#000);--mmkz-tint:color-mix(in srgb,var(--mmkz-a) 11%,transparent);--mmkz-bar:rgb(249 249 251/.86);--mmkz-thumb:#ffffff;--mmkz-red:#d92d20;--mmkz-green:#1f8a3e;--mmkz-orange:#b85b00;--mmkz-hud:#1c1c1e;--mmkz-hudx:#ffffff;--mmkz-float:0 -1px 0 rgb(0 0 0/.04),0 -18px 40px -20px rgb(0 0 0/.28);--mmkz-num:"SF Pro Display",-apple-system,"Segoe UI Variable Display","Segoe UI",Roboto,"Helvetica Neue",system-ui,sans-serif;position:relative;width:360px;max-width:100%;height:720px;border-radius:38px;overflow:hidden;background:var(--mmkz-bg);color:var(--mmkz-text);font:15.5px/1.35 var(--mm-font-body,system-ui,sans-serif);font-variant-numeric:tabular-nums;text-wrap:pretty;box-shadow:inset 0 0 0 1px rgb(0 0 0/.06);isolation:isolate;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.mmkz.mmkz--dark{--mmkz-bg:#000000;--mmkz-card:#1c1c1e;--mmkz-fill:rgb(118 118 128/.26);--mmkz-fill2:rgb(118 118 128/.16);--mmkz-line:rgb(84 84 88/.6);--mmkz-text:#f5f5f7;--mmkz-soft:rgb(235 235 245/.62);--mmkz-faint:rgb(235 235 245/.34);--mmkz-tabx:#8a8a8f;--mmkz-at:color-mix(in srgb,var(--mmkz-a) 72%,#fff);--mmkz-tint:color-mix(in srgb,var(--mmkz-a) 20%,transparent);--mmkz-bar:rgb(20 20 22/.84);--mmkz-thumb:#636366;--mmkz-red:#ff6157;--mmkz-green:#40c463;--mmkz-orange:#ffa23a;--mmkz-hud:#3a3a3c;--mmkz-hudx:#ffffff;--mmkz-float:0 -18px 40px -20px rgb(0 0 0/.9);box-shadow:inset 0 0 0 1px rgb(255 255 255/.08)}
:where(.mmkz) button,:where(.mmkz) input,:where(.mmkz) textarea{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;text-align:inherit;letter-spacing:inherit}
:where(.mmkz) button{cursor:pointer}
:where(.mmkz) input::placeholder,:where(.mmkz) textarea::placeholder{color:var(--mmkz-faint)}
:where(.mmkz) h1,:where(.mmkz) h2,:where(.mmkz) h3,:where(.mmkz) p{margin:0}
.mmkz img{display:block;-webkit-user-drag:none}
.mmkz canvas{display:block}
.mmkz [hidden]{display:none!important}
.mmkz button:focus-visible,.mmkz [tabindex]:focus-visible,.mmkz input:focus-visible,.mmkz textarea:focus-visible{outline:2px solid var(--mmkz-at);outline-offset:2px}
.mmkz-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmkz__sb{position:absolute;z-index:40;left:0;right:0;top:0;height:46px;display:flex;align-items:center;justify-content:space-between;padding:6px 26px 0 34px;font-size:15px;font-weight:600;pointer-events:none}
.mmkz__sb--on{color:#fff}
.mmkz__sb > span:last-child{display:flex;align-items:center;gap:6px}
.mmkz__sb svg{display:block;height:11.5px;width:auto;fill:currentColor}
.mmkz__scroll{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;overscroll-behavior:contain;padding:46px 0 98px}
.mmkz__scroll::-webkit-scrollbar{display:none}
.mmkz__scroll--nav{padding-top:90px}
.mmkz__scroll--notab{padding-bottom:40px}
.mmkz__scroll--bottombar{padding-bottom:124px}
.mmkz__nav{position:absolute;z-index:20;left:0;right:0;top:0;height:90px;padding:46px 8px 0;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;transition:background-color .2s,box-shadow .2s}
.mmkz__nav--solid{background:var(--mmkz-bar);-webkit-backdrop-filter:blur(20px) saturate(1.8);backdrop-filter:blur(20px) saturate(1.8);box-shadow:inset 0 -1px 0 var(--mmkz-line)}
.mmkz__nav > b{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px;transition:opacity .2s}
.mmkz__nav--lt > b{opacity:0}
.mmkz__nav--lt.mmkz__nav--solid > b{opacity:1}
.mmkz__nav > div{display:flex;align-items:center;gap:2px;min-width:0}
.mmkz__nav > div:last-child{justify-content:flex-end}
.mmkz__back{display:flex;align-items:center;gap:1px;height:44px;padding:0 6px 0 0;color:var(--mmkz-at);font-size:16px;min-width:0}
.mmkz__back > svg{flex:none;width:24px;height:24px;stroke-width:2.2}
.mmkz__back > span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmkz__nbtn{display:grid;place-items:center;min-width:40px;height:44px;padding:0 8px;color:var(--mmkz-at);font-size:16px;font-weight:500}
.mmkz__nbtn svg{width:23px;height:23px}
.mmkz__nbtn--b{font-weight:600}
.mmkz__over{color:#fff}
.mmkz__over > b{opacity:0}
.mmkz__over .mmkz__back,.mmkz__over .mmkz__nbtn{color:#fff}
.mmkz__over .mmkz__back > svg,.mmkz__over .mmkz__nbtn > svg{filter:drop-shadow(0 1px 2px rgb(0 0 0/.35))}
.mmkz__lt{display:flex;align-items:flex-end;gap:12px;padding:4px 16px 0;min-height:52px}
.mmkz__lt > div{flex:1;min-width:0}
.mmkz__lt h1{font-size:31px;line-height:1.12;font-weight:500;letter-spacing:-.022em}
.mmkz__lt p{margin-top:2px;font-size:15px;color:var(--mmkz-soft)}
.mmkz__lt > button{flex:none;margin-bottom:4px}
.mmkz__tabs{position:absolute;z-index:22;left:0;right:0;bottom:0;height:80px;display:grid;grid-template-columns:repeat(var(--n,5),minmax(0,1fr));padding:0 4px;background:var(--mmkz-bar);-webkit-backdrop-filter:blur(20px) saturate(1.8);backdrop-filter:blur(20px) saturate(1.8);box-shadow:inset 0 1px 0 var(--mmkz-line)}
.mmkz__tabs > button{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding-top:7px;color:var(--mmkz-tabx);font-size:10.5px;font-weight:500;letter-spacing:.005em;transition:color .2s}
.mmkz__tabs > button > svg{width:25px;height:25px;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}
.mmkz__tabs > button:active > svg{transform:scale(.88)}
.mmkz__tabs > button[aria-current]{color:var(--mmkz-at)}
.mmkz__tabs > button[aria-current] > svg{fill:currentColor;fill-opacity:.14}
.mmkz__tabs > button > em{position:absolute;top:4px;left:calc(50% + 6px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--mmkz-red);color:#fff;font:600 11px/18px var(--mm-font-body,system-ui,sans-serif);font-style:normal;text-align:center;box-shadow:0 0 0 2px var(--mmkz-bg)}
.mmkz__hi{position:absolute;z-index:45;left:50%;bottom:7px;width:122px;height:5px;margin-left:-61px;border-radius:3px;background:var(--mmkz-text);pointer-events:none}
.mmkz__hi--on{background:#fff}
.mmkz__sh{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:22px 20px 7px;font-size:13px;font-weight:500;color:var(--mmkz-soft)}
.mmkz__sh > button{font-size:14.5px;font-weight:500;color:var(--mmkz-at)}
.mmkz__st{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:26px 16px 10px}
.mmkz__st > h2{font-size:20px;line-height:1.2;font-weight:500;letter-spacing:-.012em}
.mmkz__st > button{font-size:15px;font-weight:500;color:var(--mmkz-at)}
.mmkz__sf{margin:7px 20px 0;font-size:12.5px;line-height:1.4;color:var(--mmkz-soft)}
.mmkz__grp{margin:0 16px;border-radius:12px;background:var(--mmkz-card);overflow:hidden}
.mmkz__row{position:relative;display:flex;align-items:center;gap:12px;min-height:46px;padding:10px 16px;width:100%;text-align:left;transition:background-color .15s}
button.mmkz__row:active,a.mmkz__row:active{background:var(--mmkz-fill2)}
.mmkz__row + .mmkz__row::before,.mmkz__row + .mmkz__swipe::before,.mmkz__swipe + .mmkz__row::before,.mmkz__swipe + .mmkz__swipe::before{content:"";position:absolute;z-index:1;top:0;right:0;left:var(--sep,16px);height:1px;background:var(--mmkz-line)}
.mmkz__ri{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:8px;background:var(--mmkz-tint);color:var(--mmkz-at)}
.mmkz__ri > svg{width:18px;height:18px}
.mmkz__rm{flex:1;min-width:0}
.mmkz__rm > b{display:block;font-size:15.5px;font-weight:400;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmkz__rm > b.mmkz__wrap{white-space:normal}
.mmkz__rm > small{display:block;margin-top:1px;font-size:13px;line-height:1.35;color:var(--mmkz-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmkz__rm > small.mmkz__wrap{white-space:normal}
.mmkz__rv{flex:none;font-size:15px;color:var(--mmkz-soft);text-align:right;white-space:nowrap}
.mmkz__rv > small{display:block;font-size:12.5px}
.mmkz__chev{flex:none;width:15px;height:15px;margin-right:-4px;color:var(--mmkz-faint)}
.mmkz__swipe{position:relative;overflow:hidden}
.mmkz__swipe > .mmkz__row{position:relative;z-index:1;background:var(--mmkz-card);transition:transform .45s cubic-bezier(.3,1.1,.4,1)}
.mmkz__swipe > .mmkz__acts{position:absolute;top:0;right:0;bottom:0;display:flex}
.mmkz__swipe > .mmkz__acts > button{display:grid;place-items:center;align-content:center;gap:2px;width:78px;color:#fff;font-size:12.5px;font-weight:500}
.mmkz__swipe > .mmkz__acts > button > svg{width:20px;height:20px}
.mmkz__btn{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:50px;padding:0 20px;border-radius:14px;background:var(--mmkz-a);color:var(--mmkz-ink);font-size:16px;font-weight:600;white-space:nowrap;transition:transform .2s cubic-bezier(.3,1.4,.5,1),opacity .15s,background-color .2s}
.mmkz__btn:active,.mmkz__btn.mmkz--press{transform:scale(.97);opacity:.86}
.mmkz__btn > svg{width:19px;height:19px}
.mmkz__btn--tint{background:var(--mmkz-tint);color:var(--mmkz-at)}
.mmkz__btn--gray{background:var(--mmkz-fill);color:var(--mmkz-text)}
.mmkz__btn--sm{display:inline-flex;width:auto;height:32px;padding:0 14px;border-radius:16px;font-size:14px}
.mmkz__btn--md{height:42px;border-radius:12px;font-size:15px}
.mmkz__btn:disabled{opacity:.4;pointer-events:none}
.mmkz__lnk{color:var(--mmkz-at);font-weight:500}
.mmkz__bb{position:absolute;z-index:21;left:0;right:0;bottom:0;display:flex;align-items:center;gap:14px;padding:12px 16px 30px;background:var(--mmkz-bar);-webkit-backdrop-filter:blur(20px) saturate(1.8);backdrop-filter:blur(20px) saturate(1.8);box-shadow:inset 0 1px 0 var(--mmkz-line)}
.mmkz__bb > div{flex:1;min-width:0}
.mmkz__bb > div > b{display:block;font-size:17px;font-weight:600}
.mmkz__bb > div > small{display:block;font-size:12.5px;color:var(--mmkz-soft)}
.mmkz__bb > .mmkz__btn{width:auto;flex:none;min-width:150px}
.mmkz__search{display:flex;align-items:center;gap:7px;height:38px;padding:0 10px;border-radius:11px;background:var(--mmkz-fill);color:var(--mmkz-soft);font-size:15.5px}
.mmkz__search > svg{flex:none;width:18px;height:18px}
.mmkz__search > input{flex:1;min-width:0;height:100%;outline:none!important;color:var(--mmkz-text)}
.mmkz__search > span{color:var(--mmkz-faint)}
.mmkz__seg{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);height:32px;padding:2px;border-radius:9px;background:var(--mmkz-fill)}
.mmkz__seg > i{position:absolute;top:2px;bottom:2px;left:2px;border-radius:7px;background:var(--mmkz-thumb);box-shadow:0 2px 6px rgb(0 0 0/.12),0 0 0 .5px rgb(0 0 0/.04);transition:transform .35s cubic-bezier(.3,1.2,.5,1)}
.mmkz__seg > button{position:relative;font-size:13.5px;font-weight:500;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 6px}
.mmkz__seg > button[aria-pressed="true"]{font-weight:600}
.mmkz__sw{position:relative;flex:none;width:48px;height:29px;border-radius:15px;background:var(--mmkz-fill);transition:background-color .25s}
.mmkz__sw::after{content:"";position:absolute;left:2px;top:2px;width:25px;height:25px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgb(0 0 0/.18),0 0 0 .5px rgb(0 0 0/.04);transition:transform .35s cubic-bezier(.3,1.3,.5,1)}
.mmkz__sw[aria-checked="true"]{background:var(--mmkz-a)}
.mmkz__sw[aria-checked="true"]::after{transform:translateX(19px)}
.mmkz__chips{display:flex;gap:8px;padding:0 16px;overflow-x:auto;scrollbar-width:none;scroll-padding-inline:16px}
.mmkz__chips::-webkit-scrollbar{display:none}
.mmkz__chip{display:inline-flex;align-items:center;gap:6px;flex:none;height:32px;padding:0 13px;border-radius:16px;background:var(--mmkz-card);box-shadow:inset 0 0 0 1px var(--mmkz-line);font-size:14px;font-weight:500;white-space:nowrap;transition:background-color .2s,color .2s}
.mmkz__chip > svg{width:15px;height:15px}
.mmkz__chip[aria-pressed="true"]{background:var(--mmkz-text);color:var(--mmkz-bg);box-shadow:none}
.mmkz__tag{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border-radius:6px;background:var(--mmkz-fill);color:var(--mmkz-soft);font-size:12px;font-weight:600;white-space:nowrap;vertical-align:middle}
.mmkz__tag--good{background:color-mix(in srgb,var(--mmkz-green) 14%,transparent);color:var(--mmkz-green)}
.mmkz__tag--warn{background:color-mix(in srgb,var(--mmkz-orange) 14%,transparent);color:var(--mmkz-orange)}
.mmkz__tag--bad{background:color-mix(in srgb,var(--mmkz-red) 13%,transparent);color:var(--mmkz-red)}
.mmkz__tag--acc{background:var(--mmkz-tint);color:var(--mmkz-at)}
.mmkz__av{display:block;flex:none;border-radius:50%;object-fit:cover;background:var(--mmkz-fill)}
.mmkz__avs{display:flex;flex:none}
.mmkz__avs > img{box-shadow:0 0 0 2px var(--mmkz-card)}
.mmkz__avs > img + img{margin-left:-7px}
.mmkz__ini{display:grid;place-items:center;flex:none;border-radius:50%;background:var(--mmkz-tint);color:var(--mmkz-at);font-weight:600;letter-spacing:.01em}
.mmkz__pic{position:relative;display:block;overflow:hidden;background:var(--mmkz-fill)}
.mmkz__pic > img{width:100%;height:100%;object-fit:cover}
.mmkz__stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr))}
.mmkz__stats > div{min-width:0;padding:12px 14px 13px}
.mmkz__stats > div + div{box-shadow:inset 1px 0 0 var(--mmkz-line)}
.mmkz__stats span{display:block;font-size:13px;color:var(--mmkz-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmkz__stats b{display:block;margin:3px 0 1px;font-size:21px;font-weight:500;letter-spacing:-.012em;white-space:nowrap}
.mmkz__stats b > small{margin-left:2px;font-size:14px;font-weight:400;color:var(--mmkz-soft)}
.mmkz__stats em{display:block;font-style:normal;font-size:12.5px;color:var(--mmkz-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmkz__scrim{position:absolute;inset:0;z-index:50;background:rgb(0 0 0/.32);opacity:0;pointer-events:none;transition:opacity .3s}
.mmkz__scrim--on{opacity:1;pointer-events:auto}
.mmkz__sheet{position:absolute;z-index:51;left:0;right:0;bottom:0;max-height:94%;display:flex;flex-direction:column;border-radius:14px 14px 0 0;background:var(--mmkz-bg);box-shadow:var(--mmkz-float);transform:translateY(103%);transition:transform .5s cubic-bezier(.32,.72,0,1);touch-action:none}
.mmkz__sheet--card{background:var(--mmkz-card)}
.mmkz__sheet--on{transform:none}
.mmkz__grab{flex:none;display:block;width:36px;height:5px;margin:6px auto 0;border-radius:3px;background:var(--mmkz-faint)}
.mmkz__shead{flex:none;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;height:48px;padding:0 6px}
.mmkz__shead > b{font-size:16px;font-weight:500;white-space:nowrap}
.mmkz__shead > div{display:flex}
.mmkz__shead > div:last-child{justify-content:flex-end}
.mmkz__sbody{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;padding-bottom:34px}
.mmkz__sbody::-webkit-scrollbar{display:none}
.mmkz__toast{position:absolute;z-index:60;left:50%;bottom:96px;display:flex;align-items:center;gap:9px;max-width:calc(100% - 32px);padding:11px 16px;border-radius:14px;background:var(--mmkz-hud);color:var(--mmkz-hudx);font-size:14px;font-weight:500;white-space:nowrap;box-shadow:0 10px 30px -10px rgb(0 0 0/.45);transform:translate(-50%,16px);opacity:0;transition:transform .45s cubic-bezier(.2,1.2,.4,1),opacity .25s;pointer-events:none}
.mmkz__toast--on{transform:translate(-50%,0);opacity:1;pointer-events:auto}
.mmkz__toast > svg{flex:none;width:18px;height:18px}
.mmkz__toast > span{overflow:hidden;text-overflow:ellipsis}
.mmkz__toast > button{margin-left:4px;font-weight:600;color:var(--mmkz-a)}
.mmkz__sk{position:relative;overflow:hidden;border-radius:6px;background:var(--mmkz-fill2)}
.mmkz__sk::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgb(255 255 255/.35),transparent);transform:translateX(-100%);animation:mmkz-sk 1.3s ease-in-out infinite}
.mmkz--dark .mmkz__sk::after{background:linear-gradient(90deg,transparent,rgb(255 255 255/.06),transparent)}
@keyframes mmkz-sk{to{transform:translateX(100%)}}
.mmkz__empty{display:grid;justify-items:center;gap:6px;padding:30px 28px;text-align:center}
.mmkz__empty > svg{width:34px;height:34px;color:var(--mmkz-faint);margin-bottom:4px}
.mmkz__empty > b{font-size:16px;font-weight:600}
.mmkz__empty > small{font-size:13.5px;color:var(--mmkz-soft);text-wrap:balance}
.mmkz__field{display:grid;gap:6px}
.mmkz__field > label{font-size:13px;font-weight:500;color:var(--mmkz-soft)}
.mmkz__field > div{display:flex;align-items:center;gap:8px;height:50px;padding:0 14px;border-radius:12px;background:var(--mmkz-card);box-shadow:inset 0 0 0 1px var(--mmkz-line);transition:box-shadow .2s}
.mmkz__field > div:focus-within{box-shadow:inset 0 0 0 1.5px var(--mmkz-at)}
.mmkz__field--bad > div{box-shadow:inset 0 0 0 1.5px var(--mmkz-red)}
.mmkz__field input{flex:1;min-width:0;height:100%;font-size:16px;outline:none!important}
.mmkz__field > small{font-size:12.5px;color:var(--mmkz-soft)}
.mmkz__field--bad > small{color:var(--mmkz-red)}
.mmkz__step{display:inline-flex;align-items:center;height:34px;border-radius:9px;background:var(--mmkz-fill);flex:none}
.mmkz__step > button{display:grid;place-items:center;width:40px;height:34px;color:var(--mmkz-text)}
.mmkz__step > button:disabled{color:var(--mmkz-faint)}
.mmkz__step > button > svg{width:17px;height:17px}
.mmkz__step > b{min-width:26px;text-align:center;font-size:16px;font-weight:500}
.mmkz__step > button + button{box-shadow:inset 1px 0 0 var(--mmkz-line)}
.mmkz__spin{width:20px;height:20px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:mmkz-spin .7s linear infinite}
@keyframes mmkz-spin{to{transform:rotate(1turn)}}
.mmkz .mmkz__roll{display:inline-flex;align-items:flex-start;line-height:1.2em;white-space:nowrap}
.mmkz .mmkz__roll > span{line-height:1.2em}
.mmkz .mmkz__rd{display:inline-block;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:top}
.mmkz .mmkz__rd > span{display:flex;flex-direction:column;transition:transform .6s cubic-bezier(.2,1.2,.35,1)}
.mmkz .mmkz__rd > span > span{height:1.2em;line-height:1.2em}
.mmkz__in{animation:mmkz-in .35s cubic-bezier(.2,1,.4,1) both}
@keyframes mmkz-in{from{transform:translateY(8px);opacity:0}}
@media (prefers-reduced-motion:reduce){.mmkz *{transition-duration:.01s!important;animation:none!important}}
`;
/** Injects the kit CSS (plus the pack's own theme CSS) once per page. */
export function kzInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmkz-css')) return;
  const s = document.createElement('style');
  s.id = 'mmkz-css';
  s.textContent = KZ_CSS + KZ_THEME_CSS;
  document.head.appendChild(s);
}
/** Adds a screen's own CSS once per page under <style id>. */
export function kzCss(id: string, css: string) {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const s = document.createElement('style');
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
export const kzReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const kzClamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const kzLerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const kzOut = (t: number) => 1 - (1 - kzClamp(t)) ** 3;
export const kzEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Seeded random, so every frame and every screenshot shows the same thing. */
export function kzRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296);
}
/** Deterministic hash 0..1 for demo data. */
export function kzHash(str: string) {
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
export function kzSpring(x = 0, k = 170, c = 20) {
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
export function kzLoop(el: Element, frame: (dt: number, t: number) => boolean | void) {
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
export function kzTimers() {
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
export type KZTimers = ReturnType<typeof kzTimers>;
/** A scripted demo: steps of [delay ms, action], looped. It stops for good once a person touches the screen. */
export function kzScript(root: HTMLElement, timers: KZTimers, seq: [number, () => void][], loop = true) {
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
export function kzBar(on = false, time = '9:41'): string {
  return `<div class="mmkz__sb${on ? ' mmkz__sb--on' : ''}" aria-hidden="true"><span>${time}</span><span><svg viewBox="0 0 18 11"><rect x="0" y="7" width="3" height="4" rx=".8"/><rect x="5" y="5" width="3" height="6" rx=".8"/><rect x="10" y="2.5" width="3" height="8.5" rx=".8"/><rect x="15" y="0" width="3" height="11" rx=".8"/></svg><svg viewBox="0 0 16 11"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 8 .4 10.3 10.3 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.6 6.6 0 0 0 8 4a6.6 6.6 0 0 0-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3zM8 9.4l1.9-2a2.7 2.7 0 0 0-3.8 0z"/></svg><svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3.4" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="2"/><path d="M25 4v4c.8-.3 1.3-1 1.3-2s-.5-1.7-1.3-2z" opacity=".45"/></svg></span></div>`;
}
/**
 * Navigation bar. Pushed screens: back chevron with the previous screen's name, a centred title, right buttons.
 * `large`: a root screen whose large title sits in the content; the bar shows the small title once scrolled.
 * `over`: white controls over a photo header (the bar turns solid once scrolled past it).
 */
export function kzNav(title: string, o: { back?: string; right?: string; large?: boolean; over?: boolean } = {}): string {
  const back = o.back !== undefined ? `<button type="button" class="mmkz__back" data-back aria-label="Back${o.back ? ` to ${kzEsc(o.back)}` : ''}">${kzIcon('back', 24)}<span>${kzEsc(o.back)}</span></button>` : '';
  return `<div class="mmkz__nav${o.large ? ' mmkz__nav--lt' : ''}${o.over ? ' mmkz__over' : ''}" data-nav><div>${back}</div><b>${kzEsc(title)}</b><div>${o.right ?? ''}</div></div>`;
}
/** A text or icon button for the navigation bar. */
export const kzNavBtn = (label: string, icon = '', bold = false, attr = '') => `<button type="button" class="mmkz__nbtn${bold ? ' mmkz__nbtn--b' : ''}" aria-label="${kzEsc(label)}" ${attr}>${icon ? kzIcon(icon, 23) : kzEsc(label)}</button>`;
/** Large title block at the top of a root screen's content. */
export function kzLarge(title: string, sub = '', right = ''): string {
  return `<header class="mmkz__lt"><div><h1>${kzEsc(title)}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</header>`;
}
/** Labelled tab bar (icon and one-word label). Tabs come from the pack. */
export function kzTabs(active: number, badge: Record<number, string> = {}): string {
  return `<nav class="mmkz__tabs" style="--n:${KZ_TABS.length}" aria-label="Sections">${KZ_TABS.map(([n, ic], i) => `<button type="button"${i === active ? ' aria-current="page"' : ''}>${kzIcon(ic, 25)}<span>${kzEsc(n)}</span>${badge[i] ? `<em aria-label="${badge[i]} new">${badge[i]}</em>` : ''}</button>`).join('')}</nav><span class="mmkz__hi" aria-hidden="true"></span>`;
}
/** Home indicator only (screens without a tab bar). */
export const kzHi = (on = false) => `<span class="mmkz__hi${on ? ' mmkz__hi--on' : ''}" aria-hidden="true"></span>`;
/** Wires tabs, the back button and the nav bar (solid once content scrolls under it). */
export function kzChrome(root: HTMLElement, o: { onTab?: (i: number) => void; onBack?: () => void; solidAt?: number } = {}) {
  const nav = root.querySelector<HTMLElement>('[data-nav]');
  const sc = root.querySelector<HTMLElement>('.mmkz__scroll');
  const at = o.solidAt ?? (nav?.classList.contains('mmkz__nav--lt') ? 44 : 2);
  const over = nav?.classList.contains('mmkz__over');
  const sync = () => {
    if (!nav || !sc) return;
    const solid = sc.scrollTop > at;
    nav.classList.toggle('mmkz__nav--solid', solid);
    if (over) nav.classList.toggle('mmkz__over', !solid);
    const sb = root.querySelector('.mmkz__sb');
    if (over && sb) sb.classList.toggle('mmkz__sb--on', !solid);
  };
  sc?.addEventListener('scroll', sync, { passive: true });
  sync();
  const tabs = root.querySelector<HTMLElement>('.mmkz__tabs');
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
export function kzRoll(el: HTMLElement, text: string) {
  if (el.dataset.t === text) return;
  const prev = el.dataset.t;
  el.dataset.t = text;
  el.setAttribute('aria-label', text);
  const cols = () => Array.from(el.children) as HTMLElement[];
  const sp = (ch: string) => (ch === ' ' ? '&nbsp;' : kzEsc(ch));
  if (kzReduced() || prev === undefined || prev.length !== text.length || cols().length !== text.length) {
    el.classList.add('mmkz__roll');
    el.innerHTML = [...text].map((ch) => (/\d/.test(ch) ? `<span class="mmkz__rd" aria-hidden="true"><span style="transform:translateY(-${+ch * 10}%)">${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>` : `<span aria-hidden="true">${sp(ch)}</span>`)).join('');
    return;
  }
  [...text].forEach((ch, i) => {
    const c = cols()[i]!;
    if (/\d/.test(ch) && c.classList.contains('mmkz__rd')) (c.firstElementChild as HTMLElement).style.transform = `translateY(-${+ch * 10}%)`;
    else if (c.textContent !== ch) c.innerHTML = sp(ch);
  });
}
/** Scale between screen pixels and the root's own pixels (store stage, covers and reels scale the phone). */
export const kzScale = (root: HTMLElement) => root.getBoundingClientRect().width / (root.offsetWidth || 1) || 1;
/** Pointer position in the element's own pixels, correct on a scaled host. */
export function kzPt(el: Element, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect();
  const k = r.width / ((el as HTMLElement).offsetWidth || r.width || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
/** Phone root with the kit class and theme. */
export function kzScreen(cls: string, label: string, dark?: boolean): HTMLElement {
  kzInjectCss();
  const r = document.createElement('div');
  r.className = `mmkz${(dark ?? KZ_DARK) ? ' mmkz--dark' : ''} ${cls}`;
  r.setAttribute('role', 'region');
  r.setAttribute('aria-label', label);
  return r;
}
export const kzIsDark = (root: Element) => root.classList.contains('mmkz--dark');
/** Toast above the tab bar, with an optional action (Undo). */
export function kzToast(root: HTMLElement, bottom = 0) {
  const el = document.createElement('div');
  el.className = 'mmkz__toast';
  el.setAttribute('role', 'status');
  if (bottom) el.style.bottom = `${bottom}px`;
  root.appendChild(el);
  let id = 0;
  return (text: string, icon = 'check', action?: [string, () => void]) => {
    el.innerHTML = `${kzIcon(icon, 18)}<span>${kzEsc(text)}</span>${action ? `<button type="button">${kzEsc(action[0])}</button>` : ''}`;
    if (action) el.querySelector('button')!.addEventListener('click', () => (action[1](), el.classList.remove('mmkz__toast--on')));
    el.classList.add('mmkz__toast--on');
    clearTimeout(id);
    id = window.setTimeout(() => el.classList.remove('mmkz__toast--on'), action ? 3200 : 2200);
  };
}
/** Segmented control: moves the thumb under the pressed option. Markup: <div class="mmkz__seg"><i></i><button data-v>…</div> */
export function kzSeg(seg: HTMLElement, value: string) {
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
export const kzSegHtml = (opts: [string, string][], value: string, label: string, attr = '') => `<div class="mmkz__seg" role="group" aria-label="${kzEsc(label)}" ${attr}><i aria-hidden="true" style="width:calc((100% - 4px) / ${opts.length});transform:translateX(${Math.max(0, opts.findIndex(([v]) => v === value)) * 100}%)"></i>${opts.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === value}">${kzEsc(l)}</button>`).join('')}</div>`;
/** Switch markup (role=switch). */
export const kzSwitch = (on: boolean, label: string, attr = '') => `<button type="button" class="mmkz__sw" role="switch" aria-checked="${on}" aria-label="${kzEsc(label)}" ${attr}></button>`;
/** Stepper markup. */
export const kzStepper = (v: number, min: number, max: number, label: string) => `<div class="mmkz__step" role="group" aria-label="${kzEsc(label)}"><button type="button" data-dec aria-label="Fewer"${v <= min ? ' disabled' : ''}>${kzIcon('minus', 17)}</button><b aria-live="polite">${v}</b><button type="button" data-inc aria-label="More"${v >= max ? ' disabled' : ''}>${kzIcon('plus', 17)}</button></div>`;
/**
 * Bottom sheet with a dimmed background. Drag it down 1:1 to dismiss (past 90 px or a flick).
 * Markup inside: grabber, a head row (Cancel / title / Done) and a scrolling body.
 */
export function kzSheet(root: HTMLElement, sheet: HTMLElement, onClose?: () => void) {
  const scrim = document.createElement('div');
  scrim.className = 'mmkz__scrim';
  root.insertBefore(scrim, sheet);
  let open = false, y0 = 0, dy = 0, t0 = 0, drag = false;
  const set = (on: boolean) => {
    const was = open;
    open = on;
    sheet.style.transition = '';
    sheet.style.transform = '';
    sheet.classList.toggle('mmkz__sheet--on', on);
    scrim.classList.toggle('mmkz__scrim--on', on);
    sheet.setAttribute('aria-hidden', String(!on));
    sheet.inert = !on;
    if (!on && was) onClose?.();
  };
  scrim.addEventListener('click', () => set(false));
  sheet.addEventListener('pointerdown', (e) => {
    if ((e.target as Element).closest('button,input,textarea,[data-nodrag],.mmkz__sbody')) return;
    drag = true; y0 = e.clientY; dy = 0; t0 = performance.now();
    sheet.setPointerCapture(e.pointerId);
    sheet.style.transition = 'none';
  });
  sheet.addEventListener('pointermove', (e) => {
    if (!drag) return;
    dy = (e.clientY - y0) / kzScale(root);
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
export const kzSheetHead = (title: string, left = 'Cancel', right = '', rightAttr = '') => `<span class="mmkz__grab" aria-hidden="true"></span><div class="mmkz__shead"><div>${left ? `<button type="button" class="mmkz__nbtn" data-close>${kzEsc(left)}</button>` : ''}</div><b>${kzEsc(title)}</b><div>${right ? `<button type="button" class="mmkz__nbtn mmkz__nbtn--b" ${rightAttr}>${kzEsc(right)}</button>` : ''}</div></div>`;
/** Swipe-to-reveal row actions. reveal(true) slides the row to show them (the demo does it once). */
export function kzSwipe(wrap: HTMLElement) {
  const row = wrap.querySelector<HTMLElement>(':scope > .mmkz__row')!;
  const acts = wrap.querySelector<HTMLElement>(':scope > .mmkz__acts')!;
  let x0 = 0, dx = 0, base = 0, drag = false;
  const W = () => acts.offsetWidth;
  const set = (x: number, anim = true) => { row.style.transition = anim ? '' : 'none'; row.style.transform = x ? `translateX(${x}px)` : ''; base = x; };
  row.addEventListener('pointerdown', (e) => { drag = true; x0 = e.clientX; dx = 0; row.setPointerCapture(e.pointerId); });
  row.addEventListener('pointermove', (e) => { if (!drag) return; dx = (e.clientX - x0) / kzScale(wrap.closest('.mmkz') as HTMLElement); if (Math.abs(dx) > 6) set(Math.min(0, Math.max(-W() * 1.15, base + dx)), false); });
  const end = () => { if (!drag) return; drag = false; if (Math.abs(dx) > 6) set(base < -W() / 2 ? -W() : 0); };
  row.addEventListener('pointerup', end);
  row.addEventListener('pointercancel', end);
  return { reveal: (on: boolean) => set(on ? -W() : 0) };
}
/**
 * An element's CSS size, kept current by one shared ResizeObserver (reading clientWidth every frame forces layout).
 */
const KZ_SIZES = new WeakMap<Element, [number, number]>();
let KZ_RO: ResizeObserver | null = null;
export function kzSize(el: Element): [number, number] {
  let s = KZ_SIZES.get(el);
  if (!s) {
    s = [(el as HTMLElement).clientWidth || 300, (el as HTMLElement).clientHeight || 200];
    KZ_SIZES.set(el, s);
    (KZ_RO ??= new ResizeObserver((es) => es.forEach((e) => KZ_SIZES.set(e.target, [Math.round(e.contentRect.width) || 300, Math.round(e.contentRect.height) || 200])))).observe(el);
  }
  return s;
}
/** A canvas sized to its box at the screen's density (at least 2x so it stays crisp when scaled). */
export function kzFit(cv: HTMLCanvasElement, w?: number, h?: number) {
  const sz = w == null || h == null ? kzSize(cv) : null;
  const W = w ?? sz![0], H = h ?? sz![1];
  const d = Math.min(3, Math.max(2, typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1));
  if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
  const ctx = cv.getContext('2d')!;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  return { ctx, w: W, h: H, d };
}
/** A CSS custom property of an element (computed style reused for 400 ms, since canvases ask often). */
const KZ_VARS = new WeakMap<Element, { t: number; cs: CSSStyleDeclaration }>();
export function kzVar(el: Element, name: string, fb = '#888') {
  const now = typeof performance !== 'undefined' ? performance.now() : 0;
  let c = KZ_VARS.get(el);
  if (!c || now - c.t > 400) { c = { t: now, cs: getComputedStyle(el) }; KZ_VARS.set(el, c); }
  const v = c.cs.getPropertyValue(name).trim();
  return v ? (/\(from |color-mix|calc\(/.test(v) ? kzResolve(el, v) : v) : fb;
}
/** Canvases cannot read color-mix() or relative colours: a hidden probe turns them into a plain computed colour. */
const KZ_RES = new Map<string, string>();
const KZ_PROBE = new WeakMap<Element, HTMLElement>();
function kzResolve(el: Element, v: string) {
  let r = KZ_RES.get(v);
  if (r) return r;
  let p = KZ_PROBE.get(el);
  if (!p || !p.isConnected) { p = document.createElement('i'); p.hidden = true; el.appendChild(p); KZ_PROBE.set(el, p); }
  p.style.color = v;
  r = getComputedStyle(p).color;
  if (!r) return v;
  if (KZ_RES.size > 200) KZ_RES.clear();
  KZ_RES.set(v, r);
  return r;
}
/** Calls `fn` when the accent changes (a swatch picked on a parent), so canvas drawings follow it. Ends with the screen. */
export function kzOnAccent(root: HTMLElement, fn: () => void) {
  if (typeof window === 'undefined') return;
  let last = '', seen = false, n = 0;
  const id = window.setInterval(() => {
    if (!root.isConnected) { if (seen || ++n > 60) clearInterval(id); return; }
    seen = true;
    const a = getComputedStyle(root).getPropertyValue('--mmkz-a').trim();
    if (last && a !== last) fn();
    last = a;
  }, 300);
}
/** Line icons on a 24 px grid, one stroke width. Packs add their own with Object.assign. */
export const KZ_IC: Record<string, string> = {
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
export const kzIcon = (k: string, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${KZ_IC[k] ?? ''}</svg>`;
/** Chevron for rows that push. */
export const kzChev = () => `<svg class="mmkz__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>`;
/** Unsplash demo photo URL for a key of the pack photo map; `photos` swaps in your own. */
export function kzSrc(photos: Partial<Record<string, string>> | undefined, key: string, w = 600, h = 0): string {
  const own = photos?.[key];
  if (own) return own;
  const id = (KZ_PHOTOS as Record<string, string>)[key] ?? '';
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}${KZ_FACES.has(key) ? '&crop=faces' : ''}&q=72`;
}
export function kzImg(photos: Partial<Record<string, string>> | undefined, key: string, alt: string, w = 600, h = 0, pos = ''): string {
  return `<img src="${kzSrc(photos, key, w, h)}" alt="${kzEsc(alt)}" loading="lazy" decoding="async" draggable="false"${pos ? ` style="object-position:${pos}"` : ''}>`;
}
export function kzAv(photos: Partial<Record<string, string>> | undefined, key: string, size = 40, alt = ''): string {
  return `<img class="mmkz__av" src="${kzSrc(photos, key, size * 3, size * 3)}" alt="${kzEsc(alt)}" width="${size}" height="${size}" style="width:${size}px;height:${size}px" loading="lazy" decoding="async" draggable="false">`;
}
/** Initials in a tinted circle, for organisations and accounts that are not a person. */
export const kzIni = (text: string, size = 40) => `<span class="mmkz__ini" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.36)}px" aria-hidden="true">${kzEsc(text)}</span>`;
/** Readable ink on the accent: whichever of white or the dark ink has more contrast. */
export function kzInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#1a1206';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.06 ? '#ffffff' : '#1a1206';
}
/**
 * Recolor: every Kip screen reads --kip-accent / --kip-ink, so set them on the screen or any parent.
 * accentStyle('#4a7dff') gives both, with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--kip-accent': accent, '--kip-ink': kzInk(accent) };
}
const KZ_DARK = true;
// ---- Kip: sleep and recovery for a smart ring. One sleeper in London, one night in detail, 14 nights of history. ----
// Today is Saturday 28 November 2026, 07:41. Every number on every screen is computed from KZ_NIGHT and KZ_NIGHTS, so
// the score, the ribbon, the heart charts, the trends and the widgets agree.
const KZ_THEME_CSS = `
.mmkz{--mmkz-awake:#e4e4e7;--mmkz-rem:#ad9ff2;--mmkz-light:#6f90e8;--mmkz-deep:#3a52c8;--mmkz-hr:#ff8a7a;--mmkz-hrv:#7fd6b0;--mmkz-temp:#e8c27a}
.mmkz:not(.mmkz--dark){--mmkz-at:color-mix(in srgb,var(--mmkz-a) 58%,#000);--mmkz-tint:color-mix(in srgb,var(--mmkz-a) 16%,transparent);--mmkz-awake:#c2c2c8;--mmkz-rem:#8b78e6;--mmkz-light:#5277de;--mmkz-deep:#2a3fa8;--mmkz-hr:#e0553f;--mmkz-hrv:#23946a;--mmkz-temp:#b8841f}
.mmkz.mmkz--dark{--mmkz-at:var(--mmkz-a);--mmkz-tint:color-mix(in srgb,var(--mmkz-a) 16%,transparent);--mmkz-bg:#000;--mmkz-card:#141414}
@supports (color:oklch(from red l c h)){.mmkz{--mmkz-rem:oklch(from var(--mmkz-a) 0.7462 calc(c * 0.9745) calc(h + 226.78));--mmkz-light:oklch(from var(--mmkz-a) 0.6675 calc(c * 1.1209) calc(h + 202.95));--mmkz-deep:oklch(from var(--mmkz-a) 0.4926 calc(c * 1.5206) calc(h + 205.35))}.mmkz:not(.mmkz--dark){--mmkz-rem:oklch(from var(--mmkz-a) 0.6402 calc(c * 1.3174) calc(h + 224.79));--mmkz-light:oklch(from var(--mmkz-a) 0.5941 calc(c * 1.3331) calc(h + 202.43));--mmkz-deep:oklch(from var(--mmkz-a) 0.4212 calc(c * 1.3947) calc(h + 204.79))}}
.mmkz__hero{display:flex;align-items:flex-end;gap:14px;margin:6px 16px 0}
.mmkz__num{font-size:64px;line-height:.92;font-weight:300;letter-spacing:-.045em;font-variant-numeric:tabular-nums;white-space:nowrap}
.mmkz__num small{font-size:20px;font-weight:400;letter-spacing:0;color:var(--mmkz-soft);margin-left:4px}
.mmkz__cv{display:block;width:100%;touch-action:pan-y}
.mmkz__key{display:flex;flex-wrap:wrap;gap:6px 14px;margin:10px 16px 0;font-size:12.5px;color:var(--mmkz-soft)}
.mmkz__key span{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.mmkz__key i{width:9px;height:9px;border-radius:2.5px}
.mmkz__key b{font-weight:500;color:var(--mmkz-text);font-variant-numeric:tabular-nums}
.mmkz__bar{position:relative;height:4px;border-radius:2px;background:var(--mmkz-fill)}
.mmkz__bar > i{position:absolute;left:0;top:0;bottom:0;border-radius:2px;background:var(--mmkz-text);opacity:.82}
.mmkz__bar > i.mmkz__low{background:var(--mmkz-orange);opacity:1}
.mmkz__delta{font-size:12.5px;font-weight:500;font-variant-numeric:tabular-nums}
.mmkz__up{color:var(--mmkz-green)}
.mmkz__down{color:var(--mmkz-orange)}
.mmkz__icon{display:block;flex:none;border-radius:22%;background:#0d0d0d;box-shadow:inset 0 0 0 1px rgb(255 255 255/.1)}
`;
const KZ_TABS: [string, string][] = [['Today', 'sun'], ['Sleep', 'moon'], ['Trends', 'chart'], ['You', 'you']];
Object.assign(KZ_IC, {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  ring: '<ellipse cx="12" cy="12" rx="8.5" ry="5.5"/><path d="M3.5 12v1.5c0 3 3.8 5.5 8.5 5.5s8.5-2.5 8.5-5.5V12"/>',
  heartp: '<path d="M12 19.5s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10z"/><path d="M6 12.5h3l1.5-2.5 2 4 1.5-2h4"/>',
  wave: '<path d="M3 12h2.5l2-5 3 10 3-12 2.5 9 1.5-2H21"/>',
  temp: '<path d="M14 14.5V5a2 2 0 0 0-4 0v9.5a4 4 0 1 0 4 0z"/><path d="M12 17.5V10"/>',
  lungs: '<path d="M12 4v8M12 10c-1.5 2-3 1.5-3 1.5M12 10c1.5 2 3 1.5 3 1.5"/><path d="M9 7c-3 0-4.5 5-4.5 9 0 2.5 1.5 3.5 3 3.5S9 18 9 16zM15 7c3 0 4.5 5 4.5 9 0 2.5-1.5 3.5-3 3.5S15 18 15 16z"/>',
  bed: '<path d="M3.5 18.5V7M3.5 14h17v4.5M20.5 14v-2.5a2.5 2.5 0 0 0-2.5-2.5h-7v5"/><circle cx="7.5" cy="11" r="1.8"/>',
  cup: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M9 3.5c0 1.5 1.5 1.5 1.5 3M12.5 3.5c0 1.5 1.5 1.5 1.5 3"/>',
  glass: '<path d="M7 3.5h10l-1 7a4 4 0 0 1-8 0zM12 14.5v6M8.5 20.5h7"/>',
  plate: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="4"/>',
  run: '<circle cx="14.5" cy="4.5" r="1.8"/><path d="M9 20.5l2.5-5 3 2.5V21M11.5 15.5 13 10l-3.5 1.5L8 14.5M13 10l3 3.5h3"/>',
  screen: '<rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M10.5 18h3"/>',
  battery: '<rect x="3" y="7.5" width="16" height="9" rx="2.5"/><path d="M21 10.5v3"/><rect x="5" y="9.5" width="8" height="5" rx="1" fill="currentColor"/>',
  sync: '<path d="M19 12a7 7 0 0 1-12.2 4.7M5 12a7 7 0 0 1 12.2-4.7M17.5 3.5v4h-4M6.5 20.5v-4h4"/>',
  spark: '<path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4"/><circle cx="12" cy="12" r="2.2"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  lamp: '<path d="M8 3.5h8l3 8H5zM12 11.5v7M8 20.5h8"/>',
  book: '<path d="M4.5 5.5c2.5-1 5-1 7.5.5 2.5-1.5 5-1.5 7.5-.5v13c-2.5-1-5-1-7.5.5-2.5-1.5-5-1.5-7.5-.5z"/><path d="M12 6v13"/>',
  shower: '<path d="M4 20.5V8a4 4 0 0 1 7.5-2M9.5 7.5h5"/><path d="M11 11v.01M14 11v.01M12.5 14v.01M15.5 14v.01M14 17v.01M17 17v.01"/>',
  thermo: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/>',
});
const KZ_PHOTOS = {
  ring: '1760088348194-a5ac70a8aa9f', room: '1642204525589-978a8117a6e5', bed: '1587023705100-8094f8d47e86',
  me: '1500648767791-00dcc994a43e',
} as const;
export type KZKey = keyof typeof KZ_PHOTOS;
export type KZPhotos = Partial<Record<KZKey, string>>;
const KZ_FACES = new Set<string>(['me']);

/* ---------- The sleeper ---------- */
export const KZ_ME = { name: 'Noor Rahman', first: 'Noor', email: 'noor.rahman@example.com', city: 'London', age: 34, photo: 'me' as const, ring: 'Kip Ring, black ceramic, size 9', need: 490 };

/* ---------- Last night, minute by minute. Times are minutes after 23:00 on Friday 27 November. ---------- */
export type KZStage = 0 | 1 | 2 | 3; // awake, REM, light, deep
export const KZ_STAGES = [
  { id: 0, name: 'Awake', v: '--mmkz-awake' },
  { id: 1, name: 'REM', v: '--mmkz-rem' },
  { id: 2, name: 'Light', v: '--mmkz-light' },
  { id: 3, name: 'Deep', v: '--mmkz-deep' },
] as const;
/** [start minute, stage] in order; each runs to the next start. Bed at 23:18, asleep 23:31, up at 07:12. */
const KZ_SEG: [number, KZStage][] = [
  [18, 0], [31, 2], [44, 3], [92, 2], [109, 1], [122, 2], [138, 3], [176, 2], [203, 1], [226, 2], [237, 0], [243, 2],
  [268, 3], [283, 2], [311, 1], [343, 2], [371, 0], [375, 2], [398, 1], [436, 2], [462, 0], [492, 0],
];
export const KZ_BED = 18, KZ_UP = 492;
export interface KZSpan { a: number; b: number; s: KZStage }
export const KZ_SPANS: KZSpan[] = KZ_SEG.slice(0, -1).map(([a, s], i) => ({ a, b: KZ_SEG[i + 1]![0], s }));
/** Minutes in each stage between falling asleep and getting up. */
export const KZ_TOT = [0, 1, 2, 3].map((st) => KZ_SPANS.filter((x) => x.s === st && x.a >= 31 && x.b <= 462).reduce((m, x) => m + x.b - x.a, 0));
export const KZ_ASLEEP = KZ_TOT[1]! + KZ_TOT[2]! + KZ_TOT[3]!;
export const KZ_INBED = KZ_UP - KZ_BED;
export const KZ_EFF = Math.round((KZ_ASLEEP / KZ_INBED) * 100);
/** Stage at a minute. */
export const kzStageAt = (m: number): KZStage => (KZ_SPANS.find((x) => m >= x.a && m < x.b)?.s ?? 0);
/** Overnight series every 2 minutes from bed to up: heart rate, HRV (rMSSD) and skin temperature deviation. */
function kzSeries() {
  const r = kzRand(1127);
  const hr: number[] = [], hrv: number[] = [], tmp: number[] = [];
  let h = 63, v = 36;
  for (let m = KZ_BED; m <= KZ_UP; m += 2) {
    const s = kzStageAt(m), p = (m - KZ_BED) / KZ_INBED;
    // resting heart rate falls to its low around 03:30, then lifts toward waking; deep sleep pulls it lower, REM and waking push it up
    const base = 62 - 14 * Math.sin(Math.min(1, p / 0.56) * Math.PI / 2) + 7 * Math.max(0, (p - 0.56) / 0.44) ** 1.6;
    const tgt = base + (s === 0 ? 9 : s === 1 ? 3.5 : s === 3 ? -2 : 0);
    h += (tgt - h) * 0.35 + (r() - 0.5) * 1.2;
    const vt = 40 + 30 * Math.sin(Math.min(1, p / 0.5) * Math.PI / 2) - 14 * Math.max(0, (p - 0.5) / 0.5) + (s === 3 ? 9 : s === 0 ? -14 : s === 1 ? -5 : 0);
    v += (vt - v) * 0.3 + (r() - 0.5) * 4;
    hr.push(Math.round(h * 10) / 10); hrv.push(Math.round(v)); tmp.push(Math.round((0.08 + 0.22 * Math.sin(p * Math.PI) + (r() - 0.5) * 0.04) * 100) / 100);
  }
  return { hr, hrv, tmp };
}
export const KZ_SER = kzSeries();
export const kzAt = (arr: number[], m: number) => arr[Math.max(0, Math.min(arr.length - 1, Math.round((m - KZ_BED) / 2)))]!;
const kzMinIdx = (a: number[]) => a.reduce((b, x, i) => (x < a[b]! ? i : b), 0);
export const KZ_LOW = { hr: Math.round(Math.min(...KZ_SER.hr)), at: KZ_BED + kzMinIdx(KZ_SER.hr) * 2 };
export const KZ_AVG = {
  hr: Math.round(KZ_SER.hr.reduce((a, x) => a + x, 0) / KZ_SER.hr.length),
  hrv: Math.round(KZ_SER.hrv.reduce((a, x) => a + x, 0) / KZ_SER.hrv.length),
  hrvMax: Math.max(...KZ_SER.hrv),
  temp: Math.round((KZ_SER.tmp.reduce((a, x) => a + x, 0) / KZ_SER.tmp.length) * 10) / 10,
  breath: 14.3,
};
/** "23:31" from minutes after 23:00. */
export const kzClock = (m: number) => { const t = ((23 * 60 + Math.round(m)) % 1440 + 1440) % 1440; return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
/** "7 h 41 m" */
export const kzDur = (m: number) => { const h = Math.floor(m / 60), mm = Math.round(m % 60); return h ? `${h} h ${mm} m` : `${mm} m`; };

/* ---------- 14 nights of history (the last is last night) ---------- */
export type KZTag = 'caffeine' | 'meal' | 'alcohol' | 'workout' | 'screen';
export const KZ_TAGS: Record<KZTag, { name: string; icon: string; note: string }> = {
  caffeine: { name: 'Caffeine after 14:00', icon: 'cup', note: 'Coffee, tea or cola in the afternoon' },
  meal: { name: 'Late meal', icon: 'plate', note: 'Ate within 2 hours of bed' },
  alcohol: { name: 'Alcohol', icon: 'glass', note: 'Any drink in the evening' },
  workout: { name: 'Evening workout', icon: 'run', note: 'Hard exercise after 19:00' },
  screen: { name: 'Screen in bed', icon: 'screen', note: 'Phone or tablet after lights out' },
};
export interface KZNight { day: string; date: string; bed: number; up: number; asleep: number; deep: number; rem: number; score: number; ready: number; hrv: number; rhr: number; tags: KZTag[] }
function kzHistory(): KZNight[] {
  const r = kzRand(2026);
  const tagPlan: KZTag[][] = [['alcohol', 'meal'], [], ['caffeine'], ['workout'], [], ['caffeine', 'screen'], [], ['alcohol'], [], ['caffeine'], ['meal'], [], ['caffeine', 'workout'], []];
  const out: KZNight[] = [];
  for (let i = 0; i < 14; i++) {
    const tags = tagPlan[i]!;
    const last = i === 13;
    const bed = last ? KZ_BED : Math.round(-25 + r() * 95 + (tags.includes('alcohol') ? 35 : 0) + (tags.includes('screen') ? 25 : 0));
    const asleep = last ? KZ_ASLEEP : Math.round(405 + r() * 80 - (tags.includes('alcohol') ? 38 : 0) - (tags.includes('caffeine') ? 22 : 0) - (bed > 40 ? 20 : 0));
    const up = last ? KZ_UP : bed + asleep + Math.round(18 + r() * 22);
    const hrv = last ? KZ_AVG.hrv : Math.round(52 + r() * 10 - (tags.includes('alcohol') ? 14 : 0) - (tags.includes('meal') ? 5 : 0) - (tags.includes('caffeine') ? 3 : 0) - (tags.includes('workout') ? 4 : 0));
    const rhr = last ? KZ_LOW.hr : Math.round(47 + r() * 4 + (tags.includes('alcohol') ? 6 : 0) + (tags.includes('meal') ? 2 : 0));
    const deep = last ? KZ_TOT[3]! : Math.round(asleep * (0.17 + r() * 0.06) - (tags.includes('alcohol') ? 18 : 0));
    const rem = last ? KZ_TOT[1]! : Math.round(asleep * (0.2 + r() * 0.06) - (tags.includes('alcohol') ? 22 : 0));
    const score = Math.round(Math.min(94, 31 + asleep / 10 + deep / 10 - (bed > 60 ? 6 : 0)));
    const d = new Date(Date.UTC(2026, 10, 15 + i));
    out.push({ day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getUTCDay()]!, date: `${15 + i} Nov`, bed, up, asleep, deep, rem, score, ready: 0, hrv, rhr, tags });
  }
  return out;
}
export const KZ_NIGHTS = kzHistory();
export const KZ_LAST = KZ_NIGHTS[13]!;
const kzMean = (a: number[]) => a.reduce((s, x) => s + x, 0) / Math.max(1, a.length);
export const KZ_BASE = { hrv: Math.round(kzMean(KZ_NIGHTS.slice(0, 13).map((n) => n.hrv))), rhr: Math.round(kzMean(KZ_NIGHTS.slice(0, 13).map((n) => n.rhr)) * 10) / 10, asleep: Math.round(kzMean(KZ_NIGHTS.slice(0, 13).map((n) => n.asleep))) };
/** Sleep debt over 14 nights against the need (minutes). */
export const KZ_DEBT = Math.max(0, Math.round(KZ_NIGHTS.reduce((s, n) => s + (KZ_ME.need - n.asleep), 0) / 4));

/* ---------- Scores: each a weighted list of contributors, all from the data above ---------- */
export interface KZPart { id: string; name: string; value: string; score: number; note: string; delta?: string; good?: boolean }
const clamp100 = (v: number) => Math.round(Math.max(0, Math.min(100, v)));
export const KZ_SLEEP_PARTS: KZPart[] = [
  { id: 'total', name: 'Total sleep', value: kzDur(KZ_ASLEEP), score: clamp100(100 - Math.max(0, KZ_ME.need - KZ_ASLEEP) * 0.9), note: `Your need is ${kzDur(KZ_ME.need)}` },
  { id: 'eff', name: 'Efficiency', value: `${KZ_EFF} %`, score: clamp100((KZ_EFF - 70) * 4), note: `${kzDur(KZ_INBED)} in bed` },
  { id: 'rest', name: 'Restfulness', value: '2 wake-ups', score: 78, note: `${kzClock(237)} and ${kzClock(371)}` },
  { id: 'rem', name: 'REM sleep', value: kzDur(KZ_TOT[1]!), score: clamp100((KZ_TOT[1]! / KZ_ASLEEP) * 400), note: `${Math.round((KZ_TOT[1]! / KZ_ASLEEP) * 100)} % of sleep` },
  { id: 'deep', name: 'Deep sleep', value: kzDur(KZ_TOT[3]!), score: clamp100((KZ_TOT[3]! / KZ_ASLEEP) * 480), note: `${Math.round((KZ_TOT[3]! / KZ_ASLEEP) * 100)} % of sleep` },
  { id: 'lat', name: 'Latency', value: '13 m', score: 92, note: 'Bed at 23:18, asleep at 23:31' },
  { id: 'time', name: 'Timing', value: 'On time', score: 88, note: 'Midpoint 03:15' },
];
export const KZ_SLEEP_SCORE = Math.round(kzMean(KZ_SLEEP_PARTS.map((p) => p.score)));
const hrvD = KZ_AVG.hrv - KZ_BASE.hrv, rhrD = Math.round((KZ_LOW.hr - KZ_BASE.rhr) * 10) / 10;
export const KZ_READY_PARTS: KZPart[] = [
  { id: 'hrv', name: 'HRV balance', value: `${KZ_AVG.hrv} ms`, score: clamp100(80 + hrvD * 2.5), note: `14-night average ${KZ_BASE.hrv} ms`, delta: `${hrvD >= 0 ? '+' : '−'}${Math.abs(hrvD)} ms`, good: hrvD >= 0 },
  { id: 'rhr', name: 'Resting heart rate', value: `${KZ_LOW.hr} bpm`, score: clamp100(82 - rhrD * 6), note: `Lowest at ${kzClock(KZ_LOW.at)}`, delta: `${rhrD > 0 ? '+' : '−'}${Math.abs(rhrD)} bpm`, good: rhrD <= 0 },
  { id: 'temp', name: 'Body temperature', value: `+${KZ_AVG.temp} °C`, score: 90, note: 'Within your usual range', delta: 'Normal', good: true },
  { id: 'rec', name: 'Recovery index', value: kzDur(KZ_LOW.at - 31), score: clamp100(100 - Math.max(0, (KZ_LOW.at - 31) / (462 - 31) - 0.5) * 120), note: 'Time for your heart rate to settle' },
  { id: 'sleep', name: 'Sleep', value: String(KZ_SLEEP_SCORE), score: KZ_SLEEP_SCORE, note: 'Last night' },
  { id: 'bal', name: 'Sleep balance', value: `${kzDur(KZ_DEBT)} short`, score: clamp100(92 - KZ_DEBT / 6), note: 'Over the last two weeks', good: KZ_DEBT < 90 },
  { id: 'act', name: 'Previous day', value: '9,840 steps', score: 84, note: '412 active kcal' },
];
export const KZ_READY = Math.round(kzMean(KZ_READY_PARTS.map((p) => p.score)));
KZ_LAST.ready = KZ_READY;
KZ_LAST.score = KZ_SLEEP_SCORE;
KZ_NIGHTS.forEach((n, i) => { if (i < 13) n.ready = Math.round(Math.max(48, Math.min(94, 62 + (n.hrv - 52) * 1.4 - (n.rhr - 48) * 2 + (n.asleep - 440) / 8))); });
export const kzWord = (s: number) => (s >= 85 ? 'Optimal' : s >= 70 ? 'Good' : s >= 60 ? 'Fair' : 'Pay attention');
/** Average effect of a tag on HRV against nights without it, from the 14 nights. */
export function kzTagEffect(t: KZTag) {
  const w = KZ_NIGHTS.filter((n) => n.tags.includes(t)), wo = KZ_NIGHTS.filter((n) => !n.tags.includes(t));
  return { n: w.length, hrv: Math.round(kzMean(w.map((n) => n.hrv)) - kzMean(wo.map((n) => n.hrv))), sleep: Math.round(kzMean(w.map((n) => n.asleep)) - kzMean(wo.map((n) => n.asleep))), rhr: Math.round((kzMean(w.map((n) => n.rhr)) - kzMean(wo.map((n) => n.rhr))) * 10) / 10 };
}

/* ---------- Drawing ---------- */
/** The night ribbon: a hypnogram (stage rows, rounded blocks joined by hairlines) with the hour axis; `now` marks a minute. */
export function kzRibbon(cv: HTMLCanvasElement, o: { from?: number; to?: number; mark?: number | null; axis?: boolean; rows?: boolean; spans?: KZSpan[] } = {}) {
  const { ctx, w, h } = kzFit(cv);
  ctx.clearRect(0, 0, w, h);
  const spans = o.spans ?? KZ_SPANS, from = o.from ?? KZ_BED, to = o.to ?? KZ_UP;
  const ax = o.axis === false ? 0 : 18, padL = o.rows ? 44 : 0;
  const H = h - ax, rowH = H / 4, X = (m: number) => padL + ((m - from) / (to - from)) * (w - padL);
  const col = (s: KZStage) => kzVar(cv, KZ_STAGES[s].v, '#888');
  const line = kzVar(cv, '--mmkz-line', 'rgb(255 255 255/.12)'), soft = kzVar(cv, '--mmkz-soft', '#999');
  ctx.font = `500 11px ${kzVar(cv, '--mm-font-body', 'system-ui')}`;
  if (o.rows) {
    ctx.fillStyle = soft; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    KZ_STAGES.forEach((s, i) => ctx.fillText(s.name, 0, rowH * i + rowH / 2));
    ctx.strokeStyle = line; ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(padL, Math.round(rowH * i) + 0.5); ctx.lineTo(w, Math.round(rowH * i) + 0.5); ctx.stroke(); }
  }
  // hairlines joining the blocks, then the blocks
  ctx.strokeStyle = kzVar(cv, '--mmkz-faint', 'rgb(255 255 255/.3)'); ctx.lineWidth = 1;
  spans.forEach((sp, i) => {
    const nx = spans[i + 1]; if (!nx) return;
    const x = Math.round(X(sp.b)) + 0.5;
    ctx.beginPath(); ctx.moveTo(x, rowH * sp.s + rowH / 2); ctx.lineTo(x, rowH * nx.s + rowH / 2); ctx.stroke();
  });
  spans.forEach((sp) => {
    const x0 = X(Math.max(from, sp.a)), x1 = X(Math.min(to, sp.b));
    if (x1 <= x0) return;
    const y = rowH * sp.s + rowH * 0.18, hh = rowH * 0.64;
    ctx.fillStyle = col(sp.s);
    ctx.beginPath(); ctx.roundRect(x0, y, Math.max(1.5, x1 - x0), hh, Math.min(3, hh / 2)); ctx.fill();
  });
  if (ax) {
    ctx.fillStyle = soft; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'center';
    for (let m = Math.ceil(from / 60) * 60; m <= to; m += 60) {
      const x = X(m);
      if ((m / 60) % 2 === 0 || to - from < 300) ctx.fillText(kzClock(m).replace(':00', ''), Math.min(w - 8, Math.max(padL + 8, x)), h - 3);
    }
  }
  if (o.mark != null) {
    const x = Math.round(X(o.mark)) + 0.5;
    ctx.strokeStyle = kzVar(cv, '--mmkz-at', '#e8a15a'); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  return { x: X, inv: (px: number) => from + ((px - padL) / (w - padL)) * (to - from), padL };
}
/** A line chart of an overnight series on the same time axis as the ribbon. */
export function kzLine(cv: HTMLCanvasElement, arr: number[], o: { color: string; mark?: number | null; low?: boolean; fill?: boolean; padL?: number; unit?: string } ) {
  const { ctx, w, h } = kzFit(cv);
  ctx.clearRect(0, 0, w, h);
  const padL = o.padL ?? 0, lo = Math.min(...arr), hi = Math.max(...arr), pad = (hi - lo) * 0.15 || 1;
  const X = (i: number) => padL + (i / (arr.length - 1)) * (w - padL), Y = (v: number) => 6 + (1 - (v - lo + pad) / (hi - lo + pad * 2)) * (h - 12);
  const c = kzVar(cv, o.color, '#f88');
  ctx.strokeStyle = kzVar(cv, '--mmkz-line', 'rgb(255 255 255/.12)'); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(padL, h - 0.5); ctx.lineTo(w, h - 0.5); ctx.stroke();
  ctx.beginPath();
  arr.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))));
  ctx.strokeStyle = c; ctx.lineWidth = 1.75; ctx.lineJoin = 'round'; ctx.stroke();
  if (o.low) { const i = kzMinIdx(arr); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(X(i), Y(arr[i]!), 3.5, 0, Math.PI * 2); ctx.fill(); }
  if (o.mark != null) {
    const i = Math.max(0, Math.min(arr.length - 1, Math.round((o.mark - KZ_BED) / 2)));
    ctx.strokeStyle = kzVar(cv, '--mmkz-at', '#e8a15a'); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(Math.round(X(i)) + 0.5, 0); ctx.lineTo(Math.round(X(i)) + 0.5, h); ctx.stroke();
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(X(i), Y(arr[i]!), 3.5, 0, Math.PI * 2); ctx.fill();
  }
}
/** Scrub across a set of canvases that share the night's time axis; calls back with the minute under the finger. */
export function kzScrub(el: HTMLElement, padL: number, onMin: (m: number | null) => void) {
  let on = false;
  const at = (e: PointerEvent) => { const p = kzPt(el, e); const w = el.offsetWidth; return Math.max(KZ_BED, Math.min(KZ_UP - 1, KZ_BED + ((p.x - padL) / (w - padL)) * KZ_INBED)); };
  el.addEventListener('pointerdown', (e) => { on = true; el.setPointerCapture(e.pointerId); onMin(at(e)); });
  el.addEventListener('pointermove', (e) => { if (on) onMin(at(e)); });
  const end = () => { on = false; };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.tabIndex = 0;
  el.setAttribute('role', 'slider');
  el.setAttribute('aria-valuemin', String(KZ_BED)); el.setAttribute('aria-valuemax', String(KZ_UP));
  let km = 240;
  el.addEventListener('keydown', (e) => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); km = Math.max(KZ_BED, Math.min(KZ_UP - 1, km + (e.key === 'ArrowLeft' ? -10 : 10))); onMin(km); });
}
/** The app icon: a crescent cut from a ring, in lamp amber on black. */
export const kzAppIcon = (size = 40) => `<svg class="mmkz__icon" width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="10" fill="none" stroke="#2b2b2b" stroke-width="3.2"/><path d="M20 10a10 10 0 0 1 9.2 13.9" fill="none" stroke="var(--mmkz-a)" stroke-width="3.2" stroke-linecap="round"/></svg>`;
/** Stage colour key with minutes. */
export const kzKey = () => `<div class="mmkz__key">${[3, 2, 1, 0].map((s) => `<span><i style="background:var(${KZ_STAGES[s]!.v})"></i>${KZ_STAGES[s]!.name} <b>${kzDur(KZ_TOT[s]!)}</b></span>`).join('')}</div>`;
// ---- end Kip kit ----
export function createKipBedtime(host: HTMLElement, opts: KipBedtimeOptions = {}): KipBedtime {
  const root = kzScreen('mmkzbt', 'Bedtime', opts.dark);
  kzCss('mmkzbt-css', CSS);
  // times in minutes after midnight
  const st = { bed: 23 * 60 + 15, wake: 7 * 60 + 30 };
  const usual = { bed: 23 * 60 + 24, wake: 7 * 60 + 18 };
  const fmt = (t: number) => { const m = ((Math.round(t) % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  const span = () => ((st.wake - st.bed) % 1440 + 1440) % 1440;
  root.innerHTML = `${kzBar()}
    <div class="mmkz__scroll mmkz__scroll--nav mmkz__scroll--bottombar">
      <div class="mmkzbt__dial" data-dial><canvas data-cv role="img" aria-label="24-hour clock with tonight's sleep window"></canvas>
        <div class="mmkzbt__mid" aria-live="polite"><span>In bed</span><b data-span></b><span data-likely></span></div>
        <button type="button" class="mmkzbt__h" data-h="bed" role="slider" aria-label="Bedtime"><i>${kzIcon('bed', 16)}</i></button>
        <button type="button" class="mmkzbt__h" data-h="wake" role="slider" aria-label="Wake time"><i>${kzIcon('sun', 16)}</i></button>
      </div>
      <div class="mmkzbt__times"><div><span>${kzIcon('bed', 15)}Bedtime</span><b data-bt></b></div><div><span>${kzIcon('sun', 15)}Wake up</span><b data-wt></b></div></div>
      <div class="mmkz__grp" style="margin-top:16px">
        <div class="mmkz__row"><span class="mmkz__rm"><b>Sleep need</b><small>From your last 60 nights</small></span><span class="mmkz__rv">${kzDur(KZ_ME.need)}</span></div>
        <div class="mmkz__row"><span class="mmkz__rm"><b>Sleep debt after tonight</b><small data-debtn></small></span><span class="mmkz__rv" data-debt></span></div>
        <div class="mmkz__row"><span class="mmkz__rm"><b>Wind down from</b><small>Dim lights, phone away</small></span><span class="mmkz__rv" data-wd></span></div>
      </div>
    </div>
    ${kzNav('Tonight', { back: 'Today' })}
    <div class="mmkz__bb"><div><b data-bbt></b><small data-bbs></small></div><button type="button" class="mmkz__btn" data-set>Set bedtime</button></div>
    ${kzHi()}`;
  host.appendChild(root);
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
  const dial = q('[data-dial]'), cv = q<HTMLCanvasElement>('[data-cv]');
  const toast = kzToast(root, 112);
  const SIZE = 268, R = 104, C = SIZE / 2;
  const ang = (t: number) => (t / 1440) * Math.PI * 2 - Math.PI / 2;
  const pos = (t: number) => [C + Math.cos(ang(t)) * R, C + Math.sin(ang(t)) * R] as const;
  const paint = () => {
    const { ctx, w } = kzFit(cv, SIZE, SIZE);
    ctx.clearRect(0, 0, w, w);
    ctx.lineCap = 'round';
    ctx.lineWidth = 26; ctx.strokeStyle = kzVar(cv, '--mmkz-fill2', 'rgb(255 255 255/.06)');
    ctx.beginPath(); ctx.arc(C, C, R, 0, Math.PI * 2); ctx.stroke();
    // usual window, faint
    ctx.lineWidth = 26; ctx.strokeStyle = kzVar(cv, '--mmkz-fill', 'rgb(255 255 255/.1)');
    ctx.beginPath(); ctx.arc(C, C, R, ang(usual.bed), ang(usual.wake + 1440)); ctx.stroke();
    // tonight
    ctx.lineWidth = 22; ctx.strokeStyle = kzVar(cv, '--mmkz-tint', 'rgb(232 161 90/.2)');
    ctx.beginPath(); ctx.arc(C, C, R, ang(st.bed), ang(st.bed + span())); ctx.stroke();
    ctx.lineWidth = 3; ctx.strokeStyle = kzVar(cv, '--mmkz-at', '#e8a15a');
    ctx.beginPath(); ctx.arc(C, C, R + 11, ang(st.bed), ang(st.bed + span())); ctx.stroke();
    // hour ticks and labels
    const soft = kzVar(cv, '--mmkz-soft', '#999');
    for (let hh = 0; hh < 24; hh++) {
      const a = (hh / 24) * Math.PI * 2 - Math.PI / 2, r0 = R - 22, r1 = hh % 6 === 0 ? R - 30 : R - 26;
      ctx.strokeStyle = soft; ctx.globalAlpha = hh % 6 === 0 ? 0.8 : 0.35; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(C + Math.cos(a) * r0, C + Math.sin(a) * r0); ctx.lineTo(C + Math.cos(a) * r1, C + Math.sin(a) * r1); ctx.stroke();
    }
    ctx.globalAlpha = 1; ctx.fillStyle = soft; ctx.font = `500 11px ${kzVar(cv, '--mm-font-body', 'system-ui')}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    [['00', 0], ['12', 12]].forEach(([t, hh]) => { const a = ((hh as number) / 24) * Math.PI * 2 - Math.PI / 2; ctx.fillText(String(t), C + Math.cos(a) * (R - 42), C + Math.sin(a) * (R - 42)); });
    (['bed', 'wake'] as const).forEach((k) => { const [x, y] = pos(st[k]); const h = q(`[data-h="${k}"]`); h.style.transform = `translate(${x}px,${y}px)`; h.setAttribute('aria-valuetext', fmt(st[k])); });
    const inBed = span(), likely = Math.round(inBed * (KZ_EFF / 100)), debt = Math.max(0, KZ_DEBT + KZ_ME.need - likely);
    q('[data-span]').textContent = kzDur(inBed);
    q('[data-likely]').textContent = `About ${kzDur(likely)} asleep`;
    q('[data-bt]').textContent = fmt(st.bed); q('[data-wt]').textContent = fmt(st.wake);
    q('[data-debt]').textContent = debt ? kzDur(debt) : 'None';
    q('[data-debtn]').textContent = `Now ${kzDur(KZ_DEBT)}, need ${kzDur(KZ_ME.need)}`;
    q('[data-wd]').textContent = fmt(st.bed - 35);
    q('[data-bbt]').textContent = `${fmt(st.bed)} to ${fmt(st.wake)}`;
    q('[data-bbs]').textContent = likely >= KZ_ME.need ? 'Covers your sleep need' : `${kzDur(KZ_ME.need - likely)} short of your need`;
  };
  // drag a handle round the dial; 5-minute detents
  let drag: 'bed' | 'wake' | null = null;
  dial.addEventListener('pointerdown', (e) => { const h = (e.target as Element).closest<HTMLElement>('[data-h]'); if (!h) return; drag = h.dataset.h as 'bed'; dial.setPointerCapture(e.pointerId); });
  dial.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const p = kzPt(dial, e);
    let t = ((Math.atan2(p.y - C, p.x - C) + Math.PI / 2) / (Math.PI * 2)) * 1440;
    t = ((Math.round(t / 5) * 5) % 1440 + 1440) % 1440;
    if (t !== st[drag]) { st[drag] = t; paint(); }
  });
  const end = () => (drag = null);
  dial.addEventListener('pointerup', end);
  dial.addEventListener('pointercancel', end);
  dial.addEventListener('keydown', (e) => {
    const h = (e.target as Element).closest<HTMLElement>('[data-h]');
    if (!h || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const k = h.dataset.h as 'bed';
    st[k] = (st[k] + (e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 5 : -5) + 1440) % 1440;
    paint();
  });
  root.addEventListener('click', (e) => { if ((e.target as Element).closest('[data-set]')) { opts.onSet?.({ bed: fmt(st.bed), wake: fmt(st.wake), windDown: fmt(st.bed - 35) }); toast(`Bedtime ${fmt(st.bed)}. Wind down from ${fmt(st.bed - 35)}`, 'moon'); } });
  paint();
  kzOnAccent(root, paint);
  kzChrome(root, { onBack: opts.onBack });
  const timers = kzTimers();
  let stop = () => {};
  if (opts.autoplay !== false && !kzReduced()) {
    const glide = (k: 'bed' | 'wake', to: number) => () => { const from = st[k], t0 = performance.now(); const step = () => { const f = Math.min(1, (performance.now() - t0) / 900); const v = from + (to - from) * (1 - (1 - f) ** 3); st[k] = Math.round(v / 5) * 5; paint(); if (f < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
    stop = kzScript(root, timers, [[1400, glide('bed', 22 * 60 + 50)], [1700, glide('wake', 7 * 60 + 5)], [1800, () => q('[data-set]').click()], [2600, () => { st.bed = 23 * 60 + 15; st.wake = 7 * 60 + 30; paint(); }]]);
  }
  return { destroy() { stop(); timers.clear(); root.remove(); } };
}
