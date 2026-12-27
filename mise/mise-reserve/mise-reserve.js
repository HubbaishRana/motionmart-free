/*!
 * Reserve · Motionmart · Mise restaurant website kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * The reservation that knows the kitchen. Guests, night and sitting are checked against the room's 28 seats: five
 * tables for two by the windows and the door, three tables for four, six stools at the counter by the pass. The kitchen
 * seats you at the smallest table that fits and only pushes tables together when the party needs it; the lit plan shows
 * where you will sit, and you can pick another free table on it. The bill works out the menu, the pairing, the VAT
 * inside it and the deposit taken today, with the last moment it is refunded. The booking carries to Visit.
 */
const CSS = `
.mmmsers__ask{padding-top:clamp(30px,3.4cqi,52px)}
.mmmsers__h{margin-bottom:clamp(8px,1cqi,14px)}
.mmmsers__say{font:400 clamp(26px,2.6cqi,40px)/1.4 var(--m-serif);letter-spacing:-.01em;display:flex;flex-wrap:wrap;align-items:center;column-gap:.32em;row-gap:6px}
.mmmsers__say > span{white-space:nowrap;display:inline-flex;align-items:center;gap:.28em}
.mmmsers__say .mmmse-step > button{width:36px;height:36px}
.mmmsers__say output{color:var(--m-act);min-width:.7em;text-align:center}
.mmmsers__nv{color:var(--m-act);min-width:0}
.mmmsers__arrow{width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:var(--m-soft);box-shadow:inset 0 0 0 1px var(--m-line2);transition:color .3s var(--m-ease),box-shadow .3s var(--m-ease)}
.mmmsers__arrow:hover{color:var(--m-text);box-shadow:inset 0 0 0 1px var(--m-text)}
.mmmsers__arrow:disabled{opacity:.3;pointer-events:none}
.mmmsers__sits{display:inline-flex;gap:.25em}
.mmmsers__sits > button{position:relative;padding:0 .12em;color:var(--m-faint);transition:color .5s var(--m-ease)}
.mmmsers__sits > button:hover{color:var(--m-soft)}
.mmmsers__sits > button[aria-checked="true"]{color:var(--m-act)}
.mmmsers__sits > button[aria-checked="true"]::after{content:"";position:absolute;left:.12em;right:.12em;bottom:.12em;height:1px;background:currentColor}
.mmmsers__row{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:14px 32px;margin-top:18px}
.mmmsers__days{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin:0 -2px;padding:2px}
.mmmsers__days > button{display:grid;gap:1px;min-width:62px;flex:none;padding:8px 10px 9px;border-radius:2px;text-align:left;transition:background-color .4s var(--m-ease)}
.mmmsers__days > button > b{font:400 13.5px var(--m-sans);white-space:nowrap}
.mmmsers__days > button > span{font-size:11.5px;color:var(--m-faint)}
.mmmsers__days > button:hover{background:var(--m-bg2)}
.mmmsers__days > button[aria-checked="true"]{background:var(--m-text);color:var(--m-bg)}
.mmmsers__days > button[aria-checked="true"] > span{color:inherit;opacity:.7}
.mmmsers__pref{display:flex;gap:18px;font-size:14px;color:var(--m-soft)}
.mmmsers__pref > button{padding:6px 0;color:var(--m-faint);border-bottom:1px solid transparent;transition:color .4s var(--m-ease),border-color .4s var(--m-ease)}
.mmmsers__pref > button:hover{color:var(--m-text)}
.mmmsers__pref > button[aria-checked="true"]{color:var(--m-text);border-bottom-color:var(--m-text)}
.mmmsers__main{margin-top:clamp(26px,3cqi,44px);align-items:start}
.mmmsers__planc{grid-column:1/span 8;min-width:0}
.mmmsers__plan{position:relative;aspect-ratio:1000/600;overflow:hidden;border-radius:3px;background:var(--m-bg2)}
.mmmsers__legend{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;margin-top:12px;font-size:13px;color:var(--m-soft)}
.mmmsers__alt{margin-top:18px;font-size:14px;color:var(--m-soft)}
.mmmsers__alt > button{margin-right:14px;color:var(--m-text);text-decoration:underline;text-decoration-color:var(--m-line2);text-underline-offset:4px;transition:text-decoration-color .3s var(--m-ease)}
.mmmsers__alt > button:hover{text-decoration-color:currentColor}
.mmmsers__side{grid-column:9/span 4;min-width:0;display:grid;gap:22px;position:sticky;top:calc(var(--mse-nh,66px) + 20px)}
.mmmsers__you > h2{font:400 clamp(28px,2.6cqi,38px)/1.1 var(--m-serif);letter-spacing:-.01em;margin-top:4px}
.mmmsers__you > p:last-child{margin-top:8px;color:var(--m-soft);font-size:14.5px}
.mmmsers__bill{border-top:1px solid var(--m-line2)}
.mmmsers__line{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding:11px 0;border-bottom:1px solid var(--m-line);font-size:14.5px}
.mmmsers__line > span:first-child{color:var(--m-soft)}
.mmmsers__pair{display:flex;gap:14px;flex-wrap:wrap;padding:11px 0;border-bottom:1px solid var(--m-line);font-size:14px}
.mmmsers__pair > button{color:var(--m-faint);transition:color .4s var(--m-ease)}
.mmmsers__pair > button:hover{color:var(--m-text)}
.mmmsers__pair > button[aria-checked="true"]{color:var(--m-act)}
.mmmsers__tot{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding:14px 0 4px}
.mmmsers__tot > span{font-size:14.5px}
.mmmsers__tot > b{font:400 clamp(34px,3cqi,46px)/1 var(--m-serif);font-variant-numeric:lining-nums tabular-nums;--k-roll:.5s}
.mmmsers__small{font-size:13px;color:var(--m-soft);line-height:1.55}
.mmmsers__small > b{font-weight:400;color:var(--m-text)}
.mmmsers__form{display:grid;gap:12px}
.mmmsers__form .mmmse-btn{width:100%;margin-top:6px}
.mmmsers__err{font-size:13px;color:var(--m-act);min-height:1.2em}
.mmmsers__full > h2{font:400 clamp(26px,2.4cqi,34px)/1.15 var(--m-serif)}
.mmmsers__full > p{margin-top:10px;color:var(--m-soft);font-size:14.5px}
.mmmsers__full > div{display:grid;gap:8px;margin-top:16px;justify-items:start}
.mmmsers__done{display:grid;gap:14px;outline:0}.mmmse .mmmsers__done:focus-visible{outline:0}
.mmmsers__done > h2{font:400 clamp(30px,2.8cqi,42px)/1.1 var(--m-serif)}
.mmmsers__ref{font:400 clamp(44px,4.4cqi,64px)/1 var(--m-serif);letter-spacing:.01em;padding:10px 0;border-top:1px solid var(--m-line2);border-bottom:1px solid var(--m-line2)}
@container (max-width:1000px){.mmmsers__planc,.mmmsers__side{grid-column:1/-1}.mmmsers__side{position:static;margin-top:32px}}
@container (max-width:600px){.mmmsers__say{font-size:25px;line-height:1.55}.mmmsers__row{flex-direction:column;align-items:stretch}.mmmsers__legend{font-size:12px}}
`;
const MSE_CSS = `
.mmmse,.mmmse *,.mmmse *::before,.mmmse *::after{box-sizing:border-box}
.mmmse{--mmmse-a:var(--mise-accent,#9e2b3a);--mmmse-ink:var(--mise-ink,#ffffff);position:relative;width:100%;min-width:0;container-type:inline-size;isolation:isolate;overflow:clip;-webkit-tap-highlight-color:transparent;text-wrap:pretty}
:where(.mmmse) button,:where(.mmmse) input,:where(.mmmse) select,:where(.mmmse) textarea{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;text-align:inherit;letter-spacing:inherit}
:where(.mmmse) button{cursor:pointer}
:where(.mmmse) h1,:where(.mmmse) h2,:where(.mmmse) h3,:where(.mmmse) h4,:where(.mmmse) p,:where(.mmmse) figure,:where(.mmmse) ul,:where(.mmmse) ol,:where(.mmmse) dl,:where(.mmmse) dd,:where(.mmmse) blockquote{margin:0}
:where(.mmmse) h1,:where(.mmmse) h2,:where(.mmmse) h3,:where(.mmmse) h4{font-weight:400}
:where(.mmmse) ul,:where(.mmmse) ol{padding:0;list-style:none}
:where(.mmmse) a{color:inherit}
.mmmse img{display:block;-webkit-user-drag:none;max-width:100%}
.mmmse canvas{display:block}
.mmmse [hidden]{display:none!important}
.mmmse :focus-visible{outline:2px solid var(--k-focus,currentColor);outline-offset:3px}
.mmmse-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmmse .mmmse__roll{display:inline-flex;align-items:flex-start;line-height:1.1em;white-space:nowrap}
.mmmse .mmmse__rd{display:inline-block;height:1.1em;line-height:1.1em;overflow:hidden;vertical-align:top}
.mmmse .mmmse__rd > span{display:flex;flex-direction:column;transition:transform var(--k-roll,.5s) var(--k-roll-ease,ease-out)}
.mmmse .mmmse__rd > span > span{height:1.1em;line-height:1.1em;text-align:center}
@media (prefers-reduced-motion:reduce){.mmmse *{transition-duration:.01s!important;animation-duration:.01s!important;animation-iteration-count:1!important}}
`;
function mseInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmmse-css")) return;
  const s = document.createElement("style");
  s.id = "mmmse-css";
  s.textContent = MSE_CSS + MSE_THEME_CSS;
  document.head.appendChild(s);
}
function mseCss(id, css) {
  if (typeof document === "undefined" || document.getElementById(id)) return;
  const s = document.createElement("style");
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
const mseReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mseClamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mseLerp = (a, b, t) => a + (b - a) * t;
const mseOut = (t) => 1 - (1 - mseClamp(t)) ** 3;
const mseInOut = (t) => {
  const x = mseClamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
};
const mseEsc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function mseRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => (s = Math.imul(s ^ s >>> 15, 2246822507) ^ Math.imul(s ^ s >>> 13, 3266489909), ((s ^= s >>> 16) >>> 0) / 4294967296);
}
function mseHash(str) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function mseSpring(x = 0, k = 170, c = 20) {
  const s = {
    x,
    v: 0,
    to: x,
    k,
    c,
    step(dt) {
      for (let t = 0; t < dt; t += 1 / 240) {
        const h = Math.min(1 / 240, dt - t);
        s.v += (-(s.x - s.to) * s.k - s.v * s.c) * h;
        s.x += s.v * h;
      }
      const moving = Math.abs(s.x - s.to) > 5e-4 || Math.abs(s.v) > 2e-3;
      if (!moving) s.x = s.to, s.v = 0;
      return moving;
    },
    snap(v) {
      s.x = s.to = v;
      s.v = 0;
    }
  };
  return s;
}
function mseLoop(el, frame) {
  let raf = 0, last = 0, seen = true, t = 0, dead = false;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting, seen && kick())) : null;
  io?.observe(el);
  function tick(now) {
    raf = 0;
    if (dead || !seen) return;
    const dt = Math.max(0, Math.min((now - last) / 1e3, 1 / 30));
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
  return { kick, stop() {
    dead = true;
    cancelAnimationFrame(raf);
    io?.disconnect();
  } };
}
function mseTimers() {
  const ids = /* @__PURE__ */ new Set();
  return {
    after(ms, fn) {
      const id = window.setTimeout(() => (ids.delete(id), fn()), ms);
      ids.add(id);
      return id;
    },
    clear() {
      ids.forEach((i) => clearTimeout(i));
      ids.clear();
    }
  };
}
function mseScript(root, timers, seq, loop = true) {
  let n = 0, live = true;
  const stop = () => live = false;
  root.addEventListener("pointerdown", (e) => e.isTrusted && stop(), { once: true });
  root.addEventListener("keydown", (e) => e.isTrusted && stop(), { once: true });
  root.addEventListener("wheel", (e) => e.isTrusted && stop(), { once: true, passive: true });
  const next = () => {
    if (!live || !loop && n >= seq.length) return;
    const [ms, fn] = seq[n++ % seq.length];
    timers.after(ms, () => live && (fn(), next()));
  };
  next();
  return stop;
}
function mseRoll(el, text) {
  if (el.dataset.t === text) return;
  const prev = el.dataset.t;
  el.dataset.t = text;
  el.setAttribute("aria-label", text);
  const cols = () => Array.from(el.children);
  const sp = (ch) => ch === " " ? "&nbsp;" : mseEsc(ch);
  if (mseReduced() || prev === void 0 || prev.length !== text.length || cols().length !== text.length) {
    el.classList.add("mmmse__roll");
    el.innerHTML = [...text].map((ch) => /\d/.test(ch) ? `<span class="mmmse__rd" aria-hidden="true"><span style="transform:translateY(-${+ch * 10}%)">${"0123456789".split("").map((d) => `<span>${d}</span>`).join("")}</span></span>` : `<span aria-hidden="true">${sp(ch)}</span>`).join("");
    return;
  }
  [...text].forEach((ch, i) => {
    const c = cols()[i];
    if (/\d/.test(ch) && c.classList.contains("mmmse__rd")) c.firstElementChild.style.transform = `translateY(-${+ch * 10}%)`;
    else if (c.textContent !== ch) c.innerHTML = sp(ch);
  });
}
function msePt(el, e) {
  const r = el.getBoundingClientRect();
  const k = r.width / (el.offsetWidth || r.width || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
const MSE_SIZES = /* @__PURE__ */ new WeakMap();
let MSE_RO = null;
function mseSize(el) {
  let s = MSE_SIZES.get(el);
  if (!s) {
    s = [el.clientWidth || 300, el.clientHeight || 200];
    MSE_SIZES.set(el, s);
    (MSE_RO ?? (MSE_RO = new ResizeObserver((es) => es.forEach((e) => MSE_SIZES.set(e.target, [Math.round(e.contentRect.width) || 300, Math.round(e.contentRect.height) || 200]))))).observe(el);
  }
  return s;
}
function mseFit(cv, w, h) {
  const sz = w == null || h == null ? mseSize(cv) : null;
  const W = w ?? sz[0], H = h ?? sz[1];
  const d = Math.min(3, Math.max(2, typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1));
  if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) {
    cv.width = Math.round(W * d);
    cv.height = Math.round(H * d);
  }
  const ctx = cv.getContext("2d");
  ctx.setTransform(d, 0, 0, d, 0, 0);
  return { ctx, w: W, h: H, d };
}
const MSE_VARS = /* @__PURE__ */ new WeakMap();
function mseVar(el, name, fb = "#888") {
  const now = typeof performance !== "undefined" ? performance.now() : 0;
  let c = MSE_VARS.get(el);
  if (!c || now - c.t > 400) {
    c = { t: now, cs: getComputedStyle(el) };
    MSE_VARS.set(el, c);
  }
  return c.cs.getPropertyValue(name).trim() || fb;
}
const MSE_IC = {};
const mseIcon = (k, size = 20, sw = 1.6) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MSE_IC[k] ?? ""}</svg>`;
function mseSrc(photos, key, w = 600, h = 0) {
  const own = photos?.[key];
  if (own) return own;
  const id = MSE_PHOTOS[key] ?? "";
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}${MSE_FACES.has(key) ? "&crop=faces" : ""}&q=72`;
}
function mseImg(photos, key, alt, w = 600, h = 0, pos = "", cls = "") {
  return `<img${cls ? ` class="${cls}"` : ""} src="${mseSrc(photos, key, w, h)}" alt="${mseEsc(alt)}" loading="lazy" decoding="async" draggable="false"${pos ? ` style="object-position:${pos}"` : ""}>`;
}
function mseInk(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#ffffff";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.06 ? "#ffffff" : "#ffffff";
}
function accentStyle(accent) {
  return { "--mise-accent": accent, "--mise-ink": mseInk(accent) };
}
function mseFonts(assets) {
  if (typeof document === "undefined" || document.getElementById("mmmse-fonts")) return;
  const base = (assets ?? MSE_ASSETS).replace(/\/?$/, "/");
  const ur = {
    latin: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    "latin-ext": "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF"
  };
  const s = document.createElement("style");
  s.id = "mmmse-fonts";
  s.textContent = ["latin", "latin-ext"].flatMap((k) => MSE_FONTS.map(([fam, file, w, style]) => `@font-face{font-family:'${fam}';font-style:${style ?? "normal"};font-weight:${w};font-display:swap;src:url(${base}fonts/${file}-${k}.woff2) format('woff2');unicode-range:${ur[k]}}`)).join("\n");
  document.head.appendChild(s);
}
function mseRoot(host, cls, label, key, o, tag = "section") {
  mseInjectCss();
  mseFonts(o.assets);
  const root = document.createElement(tag);
  root.className = `mmmse${o.dark ?? MSE_DARK ? " mmmse--dark" : ""} ${cls}`;
  root.setAttribute("aria-label", label);
  root.dataset.mse = key;
  host.appendChild(root);
  return root;
}
function mseScroller(el) {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === "auto" || o === "scroll") && p.scrollHeight > p.clientHeight + 2) return p;
  }
  return null;
}
function mseGo(from, key) {
  if (typeof document === "undefined") return false;
  const all = [...document.querySelectorAll(`[data-mse="${key}"]`)];
  const t = all.find((e) => from.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) ?? all.find((e) => e !== from) ?? all[0];
  if (!t || t === from) return false;
  const sc = mseScroller(t);
  const top = t.getBoundingClientRect().top - (sc ? sc.getBoundingClientRect().top : 0);
  (sc ?? window).scrollBy({ top, behavior: mseReduced() ? "auto" : "smooth" });
  return true;
}
function mseLinks(root, onNavigate, leave) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (!b || !root.contains(b)) return;
    if (b.tagName === "A") e.preventDefault();
    const k = b.dataset.go;
    if (leave) {
      leave(k, b, () => onNavigate?.(k));
      return;
    }
    mseGo(root, k);
    onNavigate?.(k);
  });
}
let MSE_MENUS = 0;
function mseMenu(root, btn, panel, onToggle) {
  if (!btn || !panel) return;
  panel.id || (panel.id = `mmmse-menu-${++MSE_MENUS}`);
  btn.setAttribute("aria-controls", panel.id);
  btn.setAttribute("aria-expanded", "false");
  const set = (open, back = false) => {
    if (panel.hasAttribute("data-open") === open) return;
    panel.toggleAttribute("data-open", open);
    btn.setAttribute("aria-expanded", String(open));
    onToggle?.(open);
    if (open) panel.querySelector("button,a,[tabindex]")?.focus({ preventScroll: true });
    else if (back) btn.focus({ preventScroll: true });
  };
  btn.addEventListener("click", () => set(!panel.hasAttribute("data-open")));
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.hasAttribute("data-open")) {
      e.stopPropagation();
      set(false, true);
    }
  });
  root.addEventListener("click", (e) => {
    const t = e.target;
    if (panel.hasAttribute("data-open") && !panel.contains(t) && !btn.contains(t)) set(false);
    if (t.closest?.("[data-go]") && panel.contains(t)) set(false);
  });
}
function mseRadio(g, on, sel = '[role="radio"]') {
  const opts = () => [...g.querySelectorAll(sel)];
  const set = (v) => opts().forEach((o) => {
    const on2 = o.dataset.v === v;
    o.setAttribute("aria-checked", String(on2));
    o.tabIndex = on2 ? 0 : -1;
  });
  g.addEventListener("click", (e) => {
    const o = e.target.closest(sel);
    if (!o || !g.contains(o)) return;
    set(o.dataset.v);
    on(o.dataset.v);
  });
  g.addEventListener("keydown", (e) => {
    const list = opts(), i = list.findIndex((o) => o.getAttribute("aria-checked") === "true");
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = list[(i + d + list.length) % list.length];
    set(n.dataset.v);
    n.focus();
    on(n.dataset.v);
  });
  return { set };
}
const mseLogo = (size = 26) => `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">${MSE_Q.mark}</svg>`;
const MSE_DARK = false;
const MSE_THEME_CSS = `
.mmmse{--m-bg:#f2f2f0;--m-bg2:#e9e9e6;--m-paper:#fbfbfa;--m-text:#1d1c1a;--m-soft:rgba(29,28,26,.68);--m-faint:rgba(29,28,26,.46);--m-line:rgba(29,28,26,.12);--m-line2:rgba(29,28,26,.26);--m-act:var(--mmmse-a);--m-tint:color-mix(in oklab,var(--mmmse-a) 9%,var(--m-bg));--k-focus:var(--m-act);--m-serif:"Ibarra Real Nova",ui-serif,Georgia,"Times New Roman",serif;--m-sans:"Tenor Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--m-ease:cubic-bezier(.33,.0,.2,1);--k-roll:.6s;--k-roll-ease:cubic-bezier(.33,0,.2,1);background:var(--m-bg);color:var(--m-text);font:400 15px/1.62 var(--m-sans);font-variant-numeric:lining-nums;color-scheme:light}
.mmmse.mmmse--dark{--m-bg:#121110;--m-bg2:#1b1a18;--m-paper:#1d1c1a;--m-text:#e7e6e3;--m-soft:rgba(231,230,227,.68);--m-faint:rgba(231,230,227,.44);--m-line:rgba(231,230,227,.11);--m-line2:rgba(231,230,227,.24);--m-act:color-mix(in oklab,var(--mmmse-a) 58%,#fff);--m-tint:color-mix(in oklab,var(--mmmse-a) 16%,var(--m-bg));color-scheme:dark}
.mmmse-w{width:100%;max-width:1440px;margin-left:auto;margin-right:auto;padding-left:clamp(18px,3.4cqi,48px);padding-right:clamp(18px,3.4cqi,48px)}
.mmmse-g{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:clamp(12px,1.8cqi,28px)}
.mmmse-h1{font:400 clamp(44px,5.6cqi,88px)/1.02 var(--m-serif);letter-spacing:-.018em;text-wrap:balance}
.mmmse-h2{font:400 clamp(30px,3.3cqi,50px)/1.08 var(--m-serif);letter-spacing:-.012em;text-wrap:balance}
.mmmse-h3{font:400 clamp(20px,1.7cqi,25px)/1.25 var(--m-serif);letter-spacing:-.005em}
.mmmse-lab{font:400 12.5px/1.45 var(--m-sans);color:var(--m-faint);letter-spacing:.02em}
.mmmse-soft{color:var(--m-soft)}
.mmmse-lead{font:400 clamp(16px,1.25cqi,18px)/1.62 var(--m-sans);color:var(--m-soft);max-width:44ch}
.mmmse-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:46px;padding:0 22px;border-radius:2px;background:var(--mmmse-a);color:var(--mmmse-ink);font:400 14.5px/1 var(--m-sans);letter-spacing:.02em;white-space:nowrap;transition:background-color .4s var(--m-ease),opacity .4s var(--m-ease)}
.mmmse-btn:hover{background:color-mix(in oklab,var(--mmmse-a) 84%,#000)}
.mmmse-btn:active{background:color-mix(in oklab,var(--mmmse-a) 70%,#000)}
.mmmse-btn:disabled{background:var(--m-line2);color:var(--m-soft);pointer-events:none}
.mmmse-btn--line{background:none;color:var(--m-text);box-shadow:inset 0 0 0 1px var(--m-line2)}
.mmmse-btn--line:hover{background:var(--m-bg2)}
.mmmse-link{font:400 14.5px var(--m-sans);color:var(--m-text);text-decoration:underline;text-decoration-color:var(--m-line2);text-decoration-thickness:1px;text-underline-offset:5px;transition:text-decoration-color .4s var(--m-ease)}
.mmmse-link:hover{text-decoration-color:currentColor}
.mmmse-num{font-variant-numeric:tabular-nums lining-nums}
/* header: a fine line, the name set in the serif */
.mmmse-nav{position:sticky;top:0;z-index:20;background:var(--m-bg);border-bottom:1px solid var(--m-line)}
.mmmse-nav__in{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:20px;height:66px}
.mmmse-brand{justify-self:start;font:400 29px/1 var(--m-serif);letter-spacing:-.01em;padding:6px 0}
.mmmse-links{display:flex;gap:4px}
.mmmse-links > button{position:relative;height:66px;padding:0 15px;font:400 14.5px var(--m-sans);letter-spacing:.02em;color:var(--m-soft);transition:color .4s var(--m-ease)}
.mmmse-links > button:hover,.mmmse-links > button[aria-current="page"]{color:var(--m-text)}
.mmmse-links > button[aria-current="page"]::after{content:"";position:absolute;left:15px;right:15px;bottom:20px;height:1px;background:currentColor}
.mmmse-nav__end{justify-self:end;display:flex;align-items:center;gap:18px}
.mmmse-nav__end > p{font:400 13px var(--m-sans);color:var(--m-soft);white-space:nowrap}
.mmmse-nav__end > .mmmse-btn{height:40px;padding:0 18px}
.mmmse-menu{display:none;width:44px;height:44px;align-items:center;justify-content:center;margin-right:-10px}
.mmmse-drop{display:none}
@container (max-width:1120px){.mmmse-nav__end > p{display:none}}
@container (max-width:860px){.mmmse-nav__in{grid-template-columns:minmax(0,1fr) auto auto;height:58px}.mmmse-links{display:none}.mmmse-nav__end > .mmmse-btn{height:38px;padding:0 14px}.mmmse-menu{display:inline-flex}.mmmse-drop[data-open]{display:grid;padding:4px clamp(18px,3.4cqi,48px) 18px;border-top:1px solid var(--m-line)}.mmmse-drop > button{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:14px 0;border-bottom:1px solid var(--m-line);font:400 26px/1.1 var(--m-serif);text-align:left}.mmmse-drop > button > small{font:400 12.5px var(--m-sans);color:var(--m-faint)}}
/* footer */
.mmmse-foot{margin-top:clamp(88px,9cqi,140px);border-top:1px solid var(--m-line2);padding:clamp(36px,4cqi,56px) 0 28px;font-size:14px}
.mmmse-foot__g > div{grid-column:span 3;min-width:0}
.mmmse-foot__name{font:400 clamp(40px,4.4cqi,64px)/1 var(--m-serif);letter-spacing:-.015em;margin-bottom:14px}
.mmmse-foot h3{font:400 12.5px var(--m-sans);color:var(--m-faint);letter-spacing:.02em;margin-bottom:12px}
.mmmse-foot__list > li + li{margin-top:6px}
.mmmse-foot__list > li > button{color:var(--m-soft);transition:color .4s var(--m-ease)}
.mmmse-foot__list > li > button:hover{color:var(--m-text)}
.mmmse-foot__rows{display:grid;grid-template-columns:auto auto;justify-content:start;column-gap:22px;row-gap:4px;color:var(--m-soft)}
.mmmse-foot__legal{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:clamp(40px,5cqi,72px);padding-top:14px;border-top:1px solid var(--m-line);font-size:12.5px;color:var(--m-faint)}
@container (max-width:900px){.mmmse-foot__g > div{grid-column:span 6;margin-bottom:30px}}
@container (max-width:520px){.mmmse-foot__g > div{grid-column:1/-1}}
/* form fields: a line under the value, no boxes */
.mmmse-field{display:grid;gap:4px}
.mmmse-field > span{font:400 12.5px var(--m-sans);color:var(--m-faint);letter-spacing:.02em}
.mmmse-field > input,.mmmse-field > textarea{width:100%;min-height:44px;padding:8px 0;border-radius:0;background:none;box-shadow:inset 0 -1px 0 var(--m-line2);font:400 16px/1.4 var(--m-sans);color:var(--m-text);outline:0;resize:vertical;transition:box-shadow .3s var(--m-ease)}
.mmmse-field > input:focus,.mmmse-field > textarea:focus{box-shadow:inset 0 -2px 0 var(--m-act)}
.mmmse-field > small{font:400 12.5px var(--m-sans);color:var(--m-act);min-height:1.2em}
.mmmse-step{display:inline-flex;align-items:center;gap:2px}
.mmmse-step > button{width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:var(--m-soft);box-shadow:inset 0 0 0 1px var(--m-line2);transition:color .3s var(--m-ease),box-shadow .3s var(--m-ease)}
.mmmse-step > button:hover{color:var(--m-text);box-shadow:inset 0 0 0 1px var(--m-text)}
.mmmse-step > button:disabled{opacity:.3;pointer-events:none}
.mmmse-step > output{min-width:1.6em;text-align:center}
/* the page change: the old page fades, the new one slides up a line */
.mmmse-page > main{display:block}
`;
const MSE_PHOTOS = {
  langoustine: "1750943082231-0d84cfabc4dd",
  shrimp: "1669487775969-945e070a778c",
  beet: "1499715217757-2aa48ed7e593",
  cod: "1519233991914-26a44330ccd7",
  duck: "1657826181686-a1d28a11e3ae",
  venison: "1616669944447-d65d41a222bd",
  rye: "1797327946019-6d227c66cf6f",
  spring: "1593854989775-ae5e4d9e49e9",
  summer: "1675670715799-79fe208c6811",
  autumn: "1616669945251-3e8168f6f89a",
  room: "1602232037779-30b01ac3c457",
  counter: "1696454593555-6c5c1f3b8dcb",
  plating: "1775497950035-38677f62bb3e",
  sauce: "1663530761401-15eefb544889",
  wine: "1737904942495-8612f6b923a6",
  beets: "1551649001-7a2482d98d05",
  roots: "1687199126330-556bb3c85b2f",
  canal: "1659989355760-51da3cd9d301",
  chef: "1583394293214-28ded15ee548",
  host: "1496811425508-6d7ebb7ff32c"
};
const MSE_POS = { langoustine: "50% 82%", shrimp: "50% 40%", beet: "50% 55%", cod: "45% 50%", duck: "50% 50%", venison: "40% 55%", rye: "55% 55%", spring: "50% 55%", summer: "50% 50%", autumn: "50% 60%" };
const MSE_FACES = /* @__PURE__ */ new Set(["chef", "host"]);
const MSE_ASSETS = "https://motionmart.store/kits/mise/";
const MSE_FONTS = [["Ibarra Real Nova", "ibarra-real-nova-400-italic", "400", "italic"], ["Ibarra Real Nova", "ibarra-real-nova", "400 600"], ["Tenor Sans", "tenor-sans-400", "400"]];
const MSE_Q = {
  name: "Mise",
  mark: '<circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M9.5 19.5h13" stroke="var(--mmmse-a)" stroke-width="1.4"/>',
  pages: [["home", "Home", "Tonight\u2019s menu"], ["menu", "Menu", "Four seasons, seven courses"], ["reserve", "Reserve", "Two sittings, 28 seats"], ["room", "The room", "Where you sit, who cooks"], ["visit", "Visit", "Finding us, your evening"]],
  street: "Skibshandlerkaj 7",
  addr: ["Mise", "Skibshandlerkaj 7", "1414 K\xF8benhavn K"],
  phone: "+45 00 00 18 40",
  tz: "Europe/Copenhagen",
  /** Service nights (0 Sunday … 6 Saturday) and the two sittings. */
  days: [3, 4, 5, 6],
  sittings: ["17:30", "20:30"],
  /** Closed on these month-days every year. */
  closed: ["12-24", "12-25", "12-31", "01-01"],
  seats: 28,
  /** Prices in DKK per guest, 25% VAT and service included. */
  menu: 1950,
  wine: 1250,
  juice: 650,
  deposit: 600,
  vat: 0.25,
  /** Hours before the sitting when the deposit stops being refunded. */
  cancelHours: 48,
  /** The menu being served now (a restaurant changes it on its own date, so it is data, not the calendar). */
  current: "winter",
  closedText: "Closed on 24, 25 and 31 December and 1 January.",
  /** The people the kitchen buys from: what, who, where. */
  producers: [["Langoustine and lobster", "Karin Holm and her boat", "L\xE6s\xF8"], ["Roots, beetroot and asparagus", "Anne Kj\xE6r", "Lammefjord"], ["Cod, hake and turbot", "The line boats", "Hirtshals"], ["Duck", "Mads Vinther", "Lolland"], ["Venison and pheasant", "Peter Ravn and the hunts he works with", "Funen and Langeland"], ["Rye and spelt", "A stone mill", "Bornholm"], ["Hazelnuts", "An orchard on the island", "Bog\xF8"]],
  legal: "\xA9 2026 Mise, an invented restaurant. Demonstration content: names, prices and producers are for illustration."
};
const mseMin = (s) => +s.slice(0, 2) * 60 + +s.slice(3, 5);
const mseHm = (m) => {
  const x = (Math.round(m) % 1440 + 1440) % 1440;
  return `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`;
};
function mseClock(ms = Date.now()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: MSE_Q.tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short" }).formatToParts(ms).map((x) => [x.type, x.value]));
  const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  return { min: +p.hour * 60 + +p.minute, wd, date: `${p.year}-${p.month}-${p.day}` };
}
function mseAddDays(date, n) {
  const d = new Date(Date.parse(date + "T12:00:00Z") + n * 864e5);
  return { date: d.toISOString().slice(0, 10), wd: d.getUTCDay() };
}
const mseDay = (date, o = { weekday: "long", day: "numeric", month: "long" }) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }).format(Date.parse(date + "T12:00:00Z"));
const mseShort = (date) => mseDay(date, { weekday: "short", day: "numeric", month: "short" });
const mseKr = (n) => `${Math.round(n).toLocaleString("en-GB")}\xA0kr`;
const mseDiff = (a, b) => Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 864e5);
const mseOpen = (date, wd) => MSE_Q.days.includes(wd) && !MSE_Q.closed.includes(date.slice(5));
function mseNights(n = 10, ms = Date.now()) {
  const c = mseClock(ms), out = [];
  for (let i = c.min < mseMin(MSE_Q.sittings[0]) ? 0 : 1; out.length < n && i < 120; i++) {
    const d = mseAddDays(c.date, i);
    if (mseOpen(d.date, d.wd)) out.push(d);
  }
  return out;
}
const MSE_ALLERGENS = [["gluten", "Gluten"], ["dairy", "Dairy"], ["egg", "Egg"], ["fish", "Fish"], ["shellfish", "Shellfish"], ["nuts", "Nuts"], ["sulphites", "Sulphites"]];
const mseCourse = (id, dish, wth, from, contains, swap, wine, juice, photo) => ({ id, dish, with: wth, from, contains, swap, wine, juice, photo });
const MSE_SEASONS = [
  { id: "winter", name: "Winter", from: "2 December", months: [12, 1, 2], photo: "langoustine", note: "Shellfish from the cold water, roots from the cellar and game from the autumn hunt.", courses: [
    mseCourse("w1", "Langoustine, sea buckthorn, dill", "warmed in brown butter, in a broth of roasted shells and sea buckthorn", "Langoustine from Karin Holm\u2019s boat, L\xE6s\xF8", ["shellfish", "dairy"], { shellfish: "Celeriac baked in salt, in the same broth made with kelp", dairy: "Warmed in rapeseed oil instead of brown butter" }, "Riesling, Mosel 2021", "Sea buckthorn and apple", "langoustine"),
    mseCourse("w2", "Fjord shrimp, carrot, smoked yolk", "raw shrimp, carrot cooked in its own juice, an egg yolk smoked over hay", "Shrimp from the Limfjord, carrots from Anne Kj\xE6r, Lammefjord", ["shellfish", "egg"], { shellfish: "Carrot two ways with pickled kohlrabi", egg: "Smoked cream instead of the yolk" }, "Chenin blanc, Loire 2020", "Carrot and kombucha", "shrimp"),
    mseCourse("w3", "Beetroot, rye bun, lovage", "beetroot baked for six hours and pickled raw, a steamed rye bun, lovage and peas", "Beetroot from Anne Kj\xE6r, Lammefjord; rye milled on Bornholm", ["gluten", "dairy"], { gluten: "A potato flatbread in place of the bun", dairy: "Lovage pur\xE9e made with oil" }, "Sparkling cider, Bornholm", "Beetroot and blackcurrant", "beet"),
    mseCourse("w4", "Cod, roasted beets, brown butter", "line-caught cod, beets roasted in the embers, pickled onion, brown butter", "Cod from the line boats of Hirtshals", ["fish", "dairy"], { fish: "Grilled hispi cabbage with the same garnish", dairy: "A sauce of roasted onion instead of the butter" }, "Savagnin, Jura 2019", "Fermented pear", "cod"),
    mseCourse("w5", "Duck, onion, black garlic", "breast aged for ten days, roasted onions, black garlic, a ravioli of the leg", "Duck from Mads Vinther, Lolland", ["gluten", "egg"], { gluten: "The leg pressed and crisped, no ravioli", egg: "The leg pressed and crisped, no ravioli" }, "Pinot noir, Baden 2020", "Elderflower and lovage", "duck"),
    mseCourse("w6", "Venison, carrot, buckwheat", "saddle of venison, a carrot from the cellar, toasted buckwheat, prunes", "Venison from a hunt on Funen, through Peter Ravn", ["sulphites"], { sulphites: "Fresh pear in place of the prunes" }, "Syrah, Northern Rh\xF4ne 2018", "Plum and juniper", "venison"),
    mseCourse("w7", "Rye chocolate, hazelnut, rapeseed oil", "chocolate baked with rye flour, caramelised hazelnuts, cold-pressed rapeseed oil", "Hazelnuts from Bog\xF8, rapeseed oil pressed on Fyn", ["gluten", "nuts", "dairy", "egg"], { gluten: "A flourless chocolate cake", nuts: "Toasted sunflower seeds in place of hazelnuts", dairy: "Made with oat cream", egg: "A chocolate mousse set with agar" }, "Madeira, 10 years", "Roasted barley, cold brewed", "rye")
  ] },
  { id: "spring", name: "Spring", from: "3 March", months: [3, 4, 5], photo: "spring", note: "The first green from the garden, morels from the beech woods and lobster as the water warms.", courses: [
    mseCourse("s1", "Lobster, morels, chicken skin", "lobster tail, morels stuffed with chicken, a sauce of roasted skin", "Lobster from Hirtshals, morels picked in North Zealand", ["shellfish", "dairy"], { shellfish: "Morels and spring onion in the same sauce", dairy: "A sauce finished with oil" }, "Champagne, blanc de blancs", "Rhubarb and woodruff", "spring"),
    mseCourse("s2", "White asparagus, ramsons, egg yolk", "asparagus steamed in its peel, ramson oil, a cured yolk", "Asparagus from Anne Kj\xE6r, Lammefjord", ["egg"], { egg: "Grated hazelnut in place of the yolk" }, "Sylvaner, Franken 2021", "Asparagus and apple"),
    mseCourse("s3", "Mackerel, rhubarb, horseradish", "mackerel cured for an hour, raw rhubarb, horseradish snow", "Mackerel from the \xD8resund", ["fish", "dairy"], { fish: "Kohlrabi cured the same way", dairy: "Horseradish snow made with oat milk" }, "Gr\xFCner Veltliner, Wachau 2021", "Rhubarb and ginger"),
    mseCourse("s4", "New potatoes, smoked cheese, chives", "the first potatoes, a cheese smoked over straw, chive flowers", "Potatoes from Sams\xF8, cheese from a dairy on Mors", ["dairy"], { dairy: "A cream of smoked onion" }, "Chardonnay, Burgundy 2020", "Pea and mint"),
    mseCourse("s5", "Lamb, spring cabbage, ramson capers", "lamb loin and neck, spring cabbage, ramson capers", "Lamb from salt meadows on Fan\xF8", ["sulphites"], { sulphites: "Fresh ramson in place of the capers" }, "Gamay, Beaujolais 2020", "Blackcurrant leaf"),
    mseCourse("s6", "Sheep\u2019s yoghurt, sorrel, honey", "frozen sheep\u2019s yoghurt, sorrel granita, heather honey", "Honey from hives on Amager", ["dairy"], { dairy: "An oat yoghurt sorbet" }, "Moscato d\u2019Asti", "Sorrel and apple"),
    mseCourse("s7", "Woodruff ice, rhubarb, rye", "woodruff ice cream, baked rhubarb, rye crumble", "Rhubarb from our own pots on the quay", ["gluten", "dairy", "egg"], { gluten: "An oat crumble", dairy: "A woodruff sorbet", egg: "A woodruff sorbet" }, "Riesling auslese, Rheingau 2018", "Woodruff and lemon")
  ] },
  { id: "summer", name: "Summer", from: "2 June", months: [6, 7, 8], photo: "summer", note: "Raw fish, the whole garden at once and berries until the end of August.", courses: [
    mseCourse("u1", "Trout, radish, elderflower", "trout cured in elderflower, radishes from the garden, a breadstick", "Trout from a farm in the Guden\xE5 valley", ["fish", "gluten", "dairy"], { fish: "Tomatoes cured in elderflower", gluten: "Without the breadstick", dairy: "Elderflower cream made with oat" }, "Albari\xF1o, R\xEDas Baixas 2022", "Elderflower and gooseberry", "summer"),
    mseCourse("u2", "Tomatoes, gooseberry, basil", "six kinds of tomato, green gooseberries, basil oil", "Tomatoes from glasshouses on Lammefjord", [], {}, "Ros\xE9, Provence 2022", "Tomato water and basil"),
    mseCourse("u3", "Crab, peas, cream", "hand-picked crab, raw peas, cultured cream", "Crab from the Kattegat", ["shellfish", "dairy"], { shellfish: "Peas and broad beans with lovage", dairy: "A pea cream made with oil" }, "Sauvignon blanc, Sancerre 2021", "Pea and lemon verbena"),
    mseCourse("u4", "Turbot, courgette, mussel sauce", "turbot on the bone, courgette flowers, a sauce of mussels", "Turbot from the North Sea at Thorsminde", ["fish", "shellfish", "dairy"], { fish: "A whole courgette roasted on the bone of a cabbage", shellfish: "A sauce of roasted fennel", dairy: "Sauce finished with oil" }, "Chablis premier cru 2020", "Fennel and green apple"),
    mseCourse("u5", "Pork, cherries, lovage", "pork neck grilled over beech, sour cherries, lovage", "Pork from a free-range farm near Ringsted", ["sulphites"], { sulphites: "Fresh cherries only" }, "Pinot noir, Ahr 2019", "Cherry and black tea"),
    mseCourse("u6", "Strawberries, meadowsweet, milk", "the last strawberries, meadowsweet, milk ice", "Strawberries from Fej\xF8", ["dairy"], { dairy: "An oat milk ice" }, "Riesling sp\xE4tlese, Mosel 2019", "Strawberry and meadowsweet"),
    mseCourse("u7", "Raspberry, almond, brown butter", "raspberries, an almond cake, brown butter ice cream", "Raspberries from Fej\xF8", ["nuts", "gluten", "dairy", "egg"], { nuts: "A rye cake", gluten: "A meringue in place of the cake", dairy: "A raspberry sorbet", egg: "A raspberry sorbet" }, "Vin santo", "Raspberry and rose")
  ] },
  { id: "autumn", name: "Autumn", from: "1 September", months: [9, 10, 11], photo: "autumn", note: "Scallops and apples, mushrooms from the woods, the first game.", courses: [
    mseCourse("a1", "Scallop, apple, hazelnut", "a scallop seared on one side, raw apple, hazelnut milk", "Scallops dived off the Faroe Islands", ["shellfish", "nuts"], { shellfish: "Celeriac seared the same way", nuts: "Sunflower milk" }, "Champagne, extra brut", "Apple and sea buckthorn", "autumn"),
    mseCourse("a2", "Ceps, egg, rye", "ceps raw and roasted, a slow-cooked egg, toasted rye", "Ceps picked in Rold Skov", ["egg", "gluten"], { egg: "Celeriac cream in place of the egg", gluten: "Toasted buckwheat" }, "Chenin blanc, Savenni\xE8res 2019", "Mushroom tea"),
    mseCourse("a3", "Celeriac, truffle, cream", "celeriac baked whole for four hours, Danish truffle, cultured cream", "Truffles from Gotland, celeriac from Lammefjord", ["dairy"], { dairy: "Celeriac cooked in its own juice" }, "Chardonnay, Jura 2019", "Celeriac and pear"),
    mseCourse("a4", "Hake, mussels, kale", "hake from the line, mussels, black kale", "Hake from Hirtshals, mussels from the Limfjord", ["fish", "shellfish"], { fish: "Grilled pumpkin with the kale", shellfish: "A sauce of roasted kale stems" }, "Savagnin, Jura 2018", "Kale and green apple"),
    mseCourse("a5", "Pheasant, pumpkin, juniper", "pheasant roasted on the crown, pumpkin, juniper sauce", "Pheasant from a shoot on Langeland", ["sulphites"], { sulphites: "A juniper sauce made without wine" }, "Nebbiolo, Langhe 2018", "Plum and juniper"),
    mseCourse("a6", "Plum, beeswax, buttermilk", "baked plums, a beeswax ice, buttermilk", "Plums from an old orchard on Fyn", ["dairy"], { dairy: "An oat buttermilk" }, "Tokaji, 5 puttonyos", "Plum and chamomile"),
    mseCourse("a7", "Apple, caramel, oats", "apples baked in caramel, toasted oats, cream", "Apples from the same orchard on Fyn", ["dairy"], { dairy: "Apple caramel made with oil" }, "Ice cider, Quebec", "Apple and toasted oat")
  ] }
];
function mseSeason(id = MSE_Q.current) {
  return MSE_SEASONS.find((s) => s.id === id) ?? MSE_SEASONS[0];
}
const mseCourseAt = (k) => 15 + k * 22;
const MSE_UNITS = [
  { id: "T1", kind: "two", x: 293, y: 465, w: 72, h: 72, zone: "door", n: "1" },
  { id: "T2", kind: "two", x: 165, y: 128, w: 72, h: 72, zone: "window", n: "2" },
  { id: "T3", kind: "two", x: 267, y: 128, w: 72, h: 72, zone: "window", n: "3" },
  { id: "T4", kind: "two", x: 420, y: 128, w: 72, h: 72, zone: "window", n: "4" },
  { id: "T5", kind: "two", x: 522, y: 128, w: 72, h: 72, zone: "window", n: "5" },
  { id: "F1", kind: "four", x: 170, y: 465, w: 104, h: 80, zone: "door", n: "6" },
  { id: "F2", kind: "four", x: 250, y: 300, w: 104, h: 80, zone: "middle", n: "7" },
  { id: "F3", kind: "four", x: 384, y: 300, w: 104, h: 80, zone: "middle", n: "8" },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ id: `C${i + 1}`, kind: "stool", x: 668, y: 178 + i * 54, w: 28, h: 28, zone: "counter", n: `C${i + 1}` }))
];
const MSE_JOINS = [
  { id: "J23", units: ["T2", "T3"], seats: 4, to: [180, 252], name: "Tables 2 and 3, pushed together" },
  { id: "J45", units: ["T4", "T5"], seats: 4, to: [435, 507], name: "Tables 4 and 5, pushed together" },
  { id: "J61", units: ["F1", "T1"], seats: 6, to: [185, 273], name: "Tables 6 and 1, pushed together" },
  { id: "J78", units: ["F2", "F3"], seats: 8, to: [265, 369], name: "Tables 7 and 8, pushed together" }
];
const mseSeats = (u) => u.kind === "two" ? 2 : u.kind === "four" ? 4 : 1;
const mseSlot = () => globalThis;
function mseState() {
  const g = mseSlot();
  let s = g.mmmseState;
  if (!s) {
    const first = mseNights(1)[0];
    s = { date: first.date, sitting: MSE_Q.sittings[0], party: 2, pref: "any", pairing: "none", avoid: [] };
    g.mmmseState = s;
  }
  return s;
}
function mseSetState(p) {
  const s = Object.assign(mseState(), p);
  if (typeof document !== "undefined") document.dispatchEvent(new CustomEvent("mmmse-state", { detail: s }));
  return s;
}
function mseTaken(date, sitting) {
  const g = mseSlot();
  const own = (g.mmmseOwn ?? []).filter((b) => b.date === date && b.sitting === sitting).flatMap((b) => b.units);
  const c0 = mseClock(), ahead = Math.max(0, mseDiff(c0.date, date)), wd = mseAddDays(date, 0).wd;
  const p = 0.34 + (wd >= 5 ? 0.2 : 0) + (sitting === "20:30" ? 0.08 : 0) + (ahead < 3 ? 0.22 : ahead < 8 ? 0.08 : -0.06);
  const set = new Set(own);
  MSE_UNITS.forEach((u) => {
    if (u.kind !== "stool" && mseHash(date + sitting + u.id) < p) set.add(u.id);
  });
  for (let i = 0; i < 6; i += 2) if (mseHash(date + sitting + "C" + i) < p + 0.1) {
    set.add(`C${i + 1}`);
    set.add(`C${i + 2}`);
  }
  return set;
}
function mseOptions(date, sitting, party, pref = "any") {
  const taken = mseTaken(date, sitting), free = (id) => !taken.has(id);
  const out = [];
  const u = (id) => MSE_UNITS.find((x) => x.id === id);
  const zoneName = { window: "by the window", middle: "in the middle of the room", door: "near the door", counter: "at the counter by the pass" };
  if (pref !== "counter") {
    MSE_UNITS.filter((x) => x.kind !== "stool" && free(x.id)).forEach((x) => {
      const cap = mseSeats(x);
      if (party > cap || x.kind === "four" && party < 2 || x.kind === "two" && party < 1) return;
      out.push({ id: x.id, units: [x.id], seats: cap, name: `Table ${x.n}`, where: zoneName[x.zone], score: (cap - party) * 10 + (x.kind === "four" && party <= 2 ? 25 : 0) + (pref === "window" && x.zone !== "window" ? 30 : 0) + (x.zone === "window" ? 0 : 2) });
    });
    MSE_JOINS.forEach((j) => {
      if (!j.units.every(free) || party > j.seats || party <= Math.max(...j.units.map((id) => mseSeats(u(id))))) return;
      const win = j.units.every((id) => u(id).zone === "window");
      out.push({ id: j.id, units: [...j.units], join: j.id, seats: j.seats, name: j.name, where: zoneName[u(j.units[0]).zone], score: (j.seats - party) * 10 + 6 + (pref === "window" && !win ? 30 : 0) });
    });
  }
  if (party <= 3 && pref !== "window") {
    for (let i = 1; i + party - 1 <= 6; i++) {
      const ids = Array.from({ length: party }, (_, k) => `C${i + k}`);
      if (!ids.every(free)) continue;
      out.push({ id: "C" + ids.join(""), units: ids, seats: party, name: party === 1 ? `Counter seat ${i}` : `Counter seats ${i} to ${i + party - 1}`, where: zoneName.counter, score: (pref === "counter" ? -5 : party === 1 ? 1 : 12) + i * 0.1 });
    }
  }
  return out.sort((a, b) => a.score - b.score).map(({ score: _s, ...o }) => o);
}
function mseLeft(date, sitting) {
  const t = mseTaken(date, sitting);
  const free = MSE_UNITS.filter((u) => !t.has(u.id));
  return { tables: free.filter((u) => u.kind !== "stool").length, stools: free.filter((u) => u.kind === "stool").length, seats: free.reduce((s, u) => s + mseSeats(u), 0) };
}
function mseBill(b) {
  const Q = MSE_Q, pp = Q.menu + (b.pairing === "wine" ? Q.wine : b.pairing === "juice" ? Q.juice : 0);
  const total = pp * b.party;
  return { pp, total, vat: total - total / (1 + Q.vat), deposit: Q.deposit * b.party, rest: total - Q.deposit * b.party };
}
function mseCancelBy(date, sitting) {
  return { date: mseAddDays(date, -Math.round(MSE_Q.cancelHours / 24)).date, time: sitting };
}
function mseLeftText(date, sitting, party = 0) {
  const l = mseLeft(date, sitting);
  if (party && !mseOptions(date, sitting, party).length) return l.seats ? `Full for ${party}` : "Full";
  if (!l.tables && !l.stools) return "Full";
  const parts = [l.tables ? `${l.tables} ${l.tables === 1 ? "table" : "tables"}` : "", l.stools ? `${l.stools} at the counter` : ""].filter(Boolean);
  return parts.join(", ") + " left";
}
Object.assign(MSE_IC, {
  menu: '<path d="M4 9h16M4 15h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  plus: '<path d="M12 6v12M6 12h12"/>',
  minus: '<path d="M6 12h12"/>',
  next: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  back: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>'
});
function mseNav(cur) {
  const Q = MSE_Q, s = mseSeason();
  return `<header class="mmmse-nav"><div class="mmmse-w mmmse-nav__in"><button type="button" class="mmmse-brand" data-go="home" aria-label="${Q.name}, home">${Q.name}</button><nav class="mmmse-links" aria-label="Pages">${Q.pages.slice(1).map(([k, t]) => `<button type="button" data-go="${k}"${k === cur ? ' aria-current="page"' : ""}>${t}</button>`).join("")}</nav><div class="mmmse-nav__end"><p>${s.name} menu, from ${s.from}</p><button type="button" class="mmmse-btn" data-go="reserve">Book a table</button><button type="button" class="mmmse-menu" data-menu aria-label="Menu">${mseIcon("menu", 22)}</button></div></div><div class="mmmse-drop" data-drop>${Q.pages.map(([k, t, d]) => `<button type="button" data-go="${k}"${k === cur ? ' aria-current="page"' : ""}>${t}<small>${d}</small></button>`).join("")}</div></header>`;
}
function mseFoot() {
  const Q = MSE_Q;
  return `<footer class="mmmse-foot"><div class="mmmse-w"><div class="mmmse-g mmmse-foot__g"><div><p class="mmmse-foot__name">${Q.name}</p><p class="mmmse-soft">${Q.addr.slice(1).join("<br>")}<br>${Q.phone}</p></div><div><h3>Sittings</h3><p class="mmmse-foot__rows"><span>Wednesday to Saturday</span><span></span><span>First sitting</span><span>${Q.sittings[0]}</span><span>Second sitting</span><span>${Q.sittings[1]}</span></p><p class="mmmse-soft" style="margin-top:10px">${Q.closedText}</p></div><div><h3>Pages</h3><ul class="mmmse-foot__list">${Q.pages.map(([k, t]) => `<li><button type="button" data-go="${k}">${t}</button></li>`).join("")}</ul></div><div><h3>The menu</h3><p class="mmmse-soft">${mseKr(Q.menu)} a guest for seven courses. Wine pairing ${mseKr(Q.wine)}, juice pairing ${mseKr(Q.juice)}. Prices include 25% VAT and service.</p></div></div><div class="mmmse-foot__legal"><span>${Q.legal}</span><span>Photographs from Unsplash</span></div></div></footer>`;
}
function mseLeave(root) {
  return (_k, _b, go) => {
    if (mseReduced() || !root.animate) return go();
    const parts = [...root.querySelectorAll(":scope > main, :scope > footer")];
    let done = false;
    const fin = () => {
      if (done) return;
      done = true;
      mseSlot().mmmseEnter = Date.now();
      go();
    };
    parts.forEach((p) => p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 360, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }));
    setTimeout(fin, 380);
  };
}
function mseEnter(root) {
  const t = mseSlot().mmmseEnter;
  if (!t || Date.now() - t > 1500 || mseReduced() || !root.animate) return;
  mseSlot().mmmseEnter = 0;
  const main = root.querySelector(":scope > main");
  main?.animate([{ opacity: 0, transform: "translateY(1.6em)" }, { opacity: 1, transform: "none" }], { duration: 820, easing: "cubic-bezier(.33,0,.2,1)" });
  root.querySelectorAll("[data-mse-xfade]").forEach((p) => p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1100, easing: "cubic-bezier(.4,0,.2,1)" }));
}
function msePage(host, key, label, o, body) {
  const root = mseRoot(host, `mmmse-page mmmse-p-${key}`, label, key, o, "div");
  root.innerHTML = `${mseNav(key)}<main>${body}</main>${mseFoot()}`;
  mseLinks(root, o.onNavigate, mseLeave(root));
  mseMenu(root, root.querySelector("[data-menu]"), root.querySelector("[data-drop]"), (open) => {
    root.querySelector("[data-menu]").innerHTML = mseIcon(open ? "close" : "menu", 22);
  });
  mseEnter(root);
  return root;
}
function mseVh(root) {
  const sc = mseScroller(root);
  const h = sc ? sc.clientHeight : typeof window !== "undefined" ? window.innerHeight : 900;
  return Math.max(520, Math.min(h || 900, 1e3));
}
function msePlan(box, o) {
  const cv = document.createElement("canvas");
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "display:block;width:100%;height:100%";
  box.appendChild(cv);
  const RW = 1e3, RH = 600, U = MSE_UNITS, rm = mseReduced();
  const dark = o.dark;
  function acc(lift = dark) {
    const v = mseVar(box, "--mmmse-a", "#9e2b3a"), m = /^#?([0-9a-f]{6})$/i.exec(v) ?? /^#?([0-9a-f]{3})$/i.exec(v);
    let c = [158, 43, 58];
    if (m) {
      const hx = m[1].length === 3 ? m[1].split("").map((q) => q + q).join("") : m[1];
      const n = parseInt(hx, 16);
      c = [n >> 16 & 255, n >> 8 & 255, n & 255];
    } else {
      const r2 = /rgba?\(([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/.exec(v);
      if (r2) c = [+r2[1], +r2[2], +r2[3]];
    }
    return lift ? c.map((q) => Math.round(q * 0.58 + 255 * 0.42)) : c;
  }
  const accS = (a = 1) => {
    const c = acc();
    return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  };
  const accHex = () => "#" + acc(false).map((q) => q.toString(16).padStart(2, "0")).join("");
  const st = new Map(U.map((u) => [u.id, { x: mseSpring(u.x, 55, 13), set: mseSpring(0, 70, 16), you: mseSpring(0, 70, 16), pull: mseSpring(0, 90, 14), hov: mseSpring(0, 160, 22) }]));
  let view = { taken: /* @__PURE__ */ new Set(), yours: [] }, nums = false, hov = null, tagA = mseSpring(0, 80, 16), tagText = "";
  let bake = null, bakeKey = "";
  const C = dark ? { floor: [44, 33, 26], wall: "#2a2826", wallIn: "#1f1d1b", glass: "#4a5a63", tile: "#2f3031", grout: "#232425", steel: ["#5d6265", "#3f4447"], oakTop: [120, 92, 66], counter: [92, 68, 48], cord: [150, 128, 96], leather: ["#7a5f4c", "#4a3a2f"], plate: "#e9e8e5", linen: "#d9d8d4", light: 0.05, shade: 0.28, tagBg: "rgba(29,28,26,.92)", tagInk: "#e7e6e3" } : { floor: [214, 196, 168], wall: "#f7f7f5", wallIn: "#e2e1dd", glass: "#c3d0d7", tile: "#d9dad9", grout: "#c4c5c4", steel: ["#e4e6e7", "#a9aeb1"], oakTop: [196, 160, 118], counter: [150, 112, 76], cord: [214, 196, 160], leather: ["#5a4537", "#3a2c23"], plate: "#fcfcfb", linen: "#f6f6f4", light: 0.16, shade: 0.16, tagBg: "rgba(251,251,250,.96)", tagInk: "#1d1c1a" };
  const rgb = (c, k = 0) => `rgb(${c.map((v) => Math.round(mseClamp(v * (1 + k), 0, 255))).join(",")})`;
  function shadow(ctx, s, blur, a) {
    ctx.shadowColor = `rgba(20,14,8,${a})`;
    ctx.shadowBlur = blur * s;
    ctx.shadowOffsetX = 3.5 * s;
    ctx.shadowOffsetY = 4.5 * s;
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }
  function tag(ctx, x, y, text, fill, color, size = 12) {
    ctx.font = `400 ${size}px "Tenor Sans", ui-sans-serif, sans-serif`;
    const w = ctx.measureText(text).width + size * 1.4, h = size * 2;
    ctx.save();
    shadow(ctx, 1, 10, dark ? 0.5 : 0.18);
    rr(ctx, x - w / 2, y - h / 2, w, h, h / 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y + 0.5);
  }
  function bakeRoom(w, h, d) {
    const key = `${w}:${h}:${d}:${dark}`;
    if (bake && key === bakeKey) return bake;
    bakeKey = key;
    bake ?? (bake = document.createElement("canvas"));
    bake.width = Math.round(w * d);
    bake.height = Math.round(h * d);
    const ctx = bake.getContext("2d"), s = w / RW;
    ctx.setTransform(d * s, 0, 0, d * s, 0, 0);
    const r = mseRand(11);
    ctx.fillStyle = rgb(C.floor);
    ctx.fillRect(0, 0, RW, RH);
    for (let y = 0; y < RH; y += 15) {
      let x = -r() * 120;
      while (x < 770) {
        const len = 80 + r() * 90, k = (r() - 0.5) * 0.07;
        ctx.fillStyle = rgb(C.floor, k);
        ctx.fillRect(x, y, len, 15);
        ctx.strokeStyle = `rgba(60,40,20,${dark ? 0.12 : 0.07})`;
        ctx.lineWidth = 0.6;
        for (let g = 0; g < 3; g++) {
          const gy = y + 3 + g * 4 + r() * 2;
          ctx.beginPath();
          ctx.moveTo(x + 2, gy);
          ctx.bezierCurveTo(x + len * 0.3, gy + (r() - 0.5) * 3, x + len * 0.7, gy + (r() - 0.5) * 3, x + len - 2, gy + (r() - 0.5) * 2);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(40,26,14,${dark ? 0.5 : 0.22})`;
        ctx.fillRect(x + len - 0.7, y, 0.7, 15);
        x += len;
      }
      ctx.fillStyle = `rgba(40,26,14,${dark ? 0.45 : 0.18})`;
      ctx.fillRect(0, y + 14.3, 770, 0.7);
    }
    [[90, 210], [300, 420], [490, 610]].forEach(([a, b]) => {
      const g = ctx.createLinearGradient(0, 34, 0, 260);
      g.addColorStop(0, `rgba(255,255,255,${C.light * 1.6})`);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(a, 34);
      ctx.lineTo(b, 34);
      ctx.lineTo(b + 70, 260);
      ctx.lineTo(a + 70, 260);
      ctx.closePath();
      ctx.fill();
    });
    ctx.fillStyle = C.grout;
    ctx.fillRect(770, 0, RW - 770, RH);
    for (let ty = 34; ty < RH; ty += 22) for (let tx = 772; tx < RW; tx += 22) {
      ctx.fillStyle = rgb(dark ? [47, 48, 49] : [217, 218, 217], (r() - 0.5) * 0.03);
      ctx.fillRect(tx + 0.8, ty + 0.8, 20.4, 20.4);
    }
    const lg = ctx.createLinearGradient(0, 0, RW, RH);
    lg.addColorStop(0, `rgba(255,255,255,${C.light})`);
    lg.addColorStop(0.55, "rgba(255,255,255,0)");
    lg.addColorStop(1, `rgba(0,0,0,${C.shade})`);
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, RW, RH);
    const steel = (x, y, w2, h2) => {
      ctx.save();
      shadow(ctx, 1, 8, dark ? 0.5 : 0.22);
      const g = ctx.createLinearGradient(x, y, x + w2, y + h2);
      g.addColorStop(0, C.steel[0]);
      g.addColorStop(1, C.steel[1]);
      ctx.fillStyle = g;
      rr(ctx, x, y, w2, h2, 2);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,.35)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x + 1, y + 1);
      ctx.lineTo(x + w2 - 1, y + 1);
      ctx.stroke();
    };
    steel(918, 46, 52, 508);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const bx = 932 + j * 24, by = 120 + i * 34;
      ctx.strokeStyle = dark ? "#1b1d1e" : "#3a3e41";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(bx, by, 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = dark ? "#1b1d1e" : "#4a4f52";
    rr(ctx, 926, 300, 36, 70, 3);
    ctx.fill();
    steel(826, 196, 54, 210);
    ctx.save();
    shadow(ctx, 1, 4, 0.2);
    ctx.fillStyle = rgb([186, 146, 102], dark ? -0.35 : 0);
    rr(ctx, 834, 232, 38, 26, 2);
    ctx.fill();
    ctx.restore();
    [[846, 300, 9], [862, 330, 7], [844, 356, 8]].forEach(([x, y, rad]) => {
      ctx.save();
      shadow(ctx, 1, 4, 0.2);
      ctx.fillStyle = C.plate;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = "rgba(0,0,0,.08)";
      ctx.beginPath();
      ctx.arc(x, y, rad - 2.5, 0, Math.PI * 2);
      ctx.stroke();
    });
    steel(738, 146, 30, 330);
    [200, 236, 330].forEach((py) => {
      ctx.save();
      shadow(ctx, 1, 4, 0.22);
      ctx.fillStyle = C.plate;
      ctx.beginPath();
      ctx.arc(753, py, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = dark ? "rgba(160,90,40,.7)" : "rgba(190,110,50,.75)";
      ctx.beginPath();
      ctx.arc(753, py, 3.6, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.save();
    shadow(ctx, 1, 12, dark ? 0.55 : 0.28);
    const cg = ctx.createLinearGradient(696, 150, 738, 470);
    cg.addColorStop(0, rgb(C.counter, 0.1));
    cg.addColorStop(1, rgb(C.counter, -0.12));
    ctx.fillStyle = cg;
    rr(ctx, 696, 150, 42, 320, 3);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "rgba(255,255,255,.18)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(697, 151);
    ctx.lineTo(697, 469);
    ctx.stroke();
    ctx.save();
    shadow(ctx, 1, 10, dark ? 0.5 : 0.25);
    ctx.fillStyle = rgb([84, 60, 42], dark ? -0.2 : 0);
    rr(ctx, 34, 214, 34, 176, 2);
    ctx.fill();
    ctx.restore();
    for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) {
      const bx = 44 + j * 14, by = 226 + i * 18.5;
      ctx.fillStyle = (i + j) % 3 ? "#23331f" : "#3b1e22";
      ctx.beginPath();
      ctx.arc(bx, by, 5.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.22)";
      ctx.beginPath();
      ctx.arc(bx - 1.6, by - 1.6, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    const plant = (x, y, rad) => {
      ctx.save();
      shadow(ctx, 1, 10, dark ? 0.5 : 0.25);
      ctx.fillStyle = dark ? "#5b3e2c" : "#a8684a";
      ctx.beginPath();
      ctx.arc(x, y, rad * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      for (let k = 0; k < 26; k++) {
        const a = r() * Math.PI * 2, d2 = r() * rad;
        ctx.save();
        ctx.translate(x + Math.cos(a) * d2, y + Math.sin(a) * d2);
        ctx.rotate(a + r());
        ctx.fillStyle = k % 3 ? dark ? "#3f5a3c" : "#5f7f55" : dark ? "#2e4430" : "#45633f";
        ctx.beginPath();
        ctx.ellipse(0, 0, 6.5, 2.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.12)";
        ctx.beginPath();
        ctx.ellipse(-1, -0.8, 4, 1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };
    plant(58, 66, 22);
    plant(668, 540, 18);
    ctx.fillStyle = C.wall;
    ctx.fillRect(0, 0, RW, 34);
    ctx.fillRect(0, RH - 34, RW, 34);
    ctx.fillRect(0, 0, 34, RH);
    ctx.fillRect(RW - 14, 0, 14, RH);
    ctx.fillStyle = C.wallIn;
    ctx.fillRect(34, 32, 736, 2);
    ctx.fillRect(32, 34, 2, RH - 68);
    [[90, 210], [300, 420], [490, 610]].forEach(([a, b]) => {
      ctx.fillStyle = C.glass;
      ctx.fillRect(a, 8, b - a, 20);
      ctx.fillStyle = "rgba(255,255,255,.4)";
      ctx.fillRect(a, 8, b - a, 2);
      ctx.fillStyle = C.wallIn;
      for (let m = a + 40; m < b; m += 40) ctx.fillRect(m - 1, 8, 2, 20);
      ctx.fillStyle = dark ? "#3a3734" : "#e9e8e4";
      ctx.fillRect(a - 4, 28, b - a + 8, 6);
    });
    ctx.fillStyle = rgb(C.floor, -0.05);
    ctx.fillRect(560, RH - 34, 72, 34);
    ctx.fillStyle = dark ? "#3d3631" : "#8d7a63";
    ctx.fillRect(566, RH - 56, 60, 22);
    for (let k = 0; k < 30; k++) {
      ctx.fillStyle = `rgba(0,0,0,${0.06 + r() * 0.06})`;
      ctx.fillRect(567 + r() * 58, RH - 55 + r() * 20, 1, 1);
    }
    ctx.fillStyle = C.wall;
    ctx.fillRect(770, 34, 8, 104);
    ctx.fillRect(770, 484, 8, 82);
    tag(ctx, 875, 470, "Kitchen", C.tagBg, C.tagInk, 11);
    tag(ctx, 753, 128, "The pass", C.tagBg, C.tagInk, 11);
    tag(ctx, 596, 512, "Entrance", C.tagBg, C.tagInk, 11);
    tag(ctx, 350, 50, "Canal windows", C.tagBg, C.tagInk, 11);
    return bake;
  }
  const joinOf = (id) => view.join ? MSE_JOINS.find((j) => j.id === view.join && j.units.includes(id)) : void 0;
  function chairs(u, x) {
    if (u.kind === "two") return [[x, u.y - 50, Math.PI / 2], [x, u.y + 50, -Math.PI / 2]];
    if (u.kind === "four") return [[x - 26, u.y - 56, Math.PI / 2], [x + 26, u.y - 56, Math.PI / 2], [x - 26, u.y + 56, -Math.PI / 2], [x + 26, u.y + 56, -Math.PI / 2]];
    return [[x, u.y, 0]];
  }
  function chair(ctx, x, y, a, pull) {
    ctx.save();
    ctx.translate(x - Math.cos(a) * pull * 5, y - Math.sin(a) * pull * 5);
    ctx.rotate(a);
    ctx.save();
    shadow(ctx, 1, 6, dark ? 0.5 : 0.3);
    const g = ctx.createLinearGradient(-12, -12, 12, 12);
    g.addColorStop(0, rgb(C.cord, 0.08));
    g.addColorStop(1, rgb(C.cord, -0.14));
    ctx.fillStyle = g;
    rr(ctx, -12, -12, 22, 24, 5);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "rgba(80,60,30,.16)";
    ctx.lineWidth = 0.5;
    for (let k = -9; k < 9; k += 3) {
      ctx.beginPath();
      ctx.moveTo(-10, k);
      ctx.lineTo(8, k + 1);
      ctx.stroke();
    }
    ctx.strokeStyle = rgb(C.oakTop, dark ? -0.15 : -0.32);
    ctx.lineWidth = 4.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(2, 0, 15, Math.PI * 0.7, Math.PI * 1.3);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.28)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(2, 0, 16, Math.PI * 0.76, Math.PI * 1.08);
    ctx.stroke();
    ctx.restore();
  }
  function stool(ctx, x, y, pull) {
    x -= pull * 4;
    ctx.save();
    shadow(ctx, 1, 6, dark ? 0.5 : 0.32);
    ctx.fillStyle = dark ? "#0d0b0a" : "#2c241e";
    ctx.beginPath();
    ctx.arc(x, y, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    const g = ctx.createRadialGradient(x - 4, y - 4, 1, x, y, 11);
    g.addColorStop(0, C.leather[0]);
    g.addColorStop(1, C.leather[1]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.12)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(x, y, 7.5, Math.PI * 1.05, Math.PI * 1.6);
    ctx.stroke();
  }
  function setting(ctx, x, y, a, alpha) {
    if (alpha < 0.02) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.save();
    shadow(ctx, 0.5, 3, 0.16);
    ctx.fillStyle = C.plate;
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "rgba(0,0,0,.08)";
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = C.linen;
    ctx.fillRect(-4, -15, 8, 4.5);
    ctx.strokeStyle = dark ? "#c9c8c4" : "#9fa3a6";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-3, 11);
    ctx.lineTo(-3, 16);
    ctx.moveTo(3, 11);
    ctx.lineTo(3, 16);
    ctx.stroke();
    ctx.fillStyle = dark ? "rgba(210,225,235,.35)" : "rgba(190,210,222,.65)";
    ctx.beginPath();
    ctx.arc(9, -10, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.7)";
    ctx.beginPath();
    ctx.arc(8, -11, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function table(ctx, u, x) {
    ctx.save();
    shadow(ctx, 1, 12, dark ? 0.55 : 0.3);
    const g = ctx.createLinearGradient(x - u.w / 2, u.y - u.h / 2, x + u.w / 2, u.y + u.h / 2);
    g.addColorStop(0, rgb(C.oakTop, 0.1));
    g.addColorStop(1, rgb(C.oakTop, -0.12));
    ctx.fillStyle = g;
    rr(ctx, x - u.w / 2, u.y - u.h / 2, u.w, u.h, 3);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "rgba(60,36,14,.1)";
    ctx.lineWidth = 0.6;
    for (let k = 1; k < 5; k++) {
      const yy = u.y - u.h / 2 + u.h / 5 * k + Math.sin(k * 7 + u.x) * 2;
      ctx.beginPath();
      ctx.moveTo(x - u.w / 2 + 3, yy);
      ctx.quadraticCurveTo(x, yy + Math.cos(k + u.x) * 2.5, x + u.w / 2 - 3, yy);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,255,255,.24)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - u.w / 2 + 2, u.y - u.h / 2 + 1);
    ctx.lineTo(x + u.w / 2 - 2, u.y - u.h / 2 + 1);
    ctx.stroke();
  }
  function bounds(ids) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    ids.forEach((id) => {
      const u = U.find((v) => v.id === id), x = st.get(id).x.x;
      chairs(u, x).forEach(([cx, cy]) => {
        x0 = Math.min(x0, cx - 16);
        x1 = Math.max(x1, cx + 16);
        y0 = Math.min(y0, cy - 16);
        y1 = Math.max(y1, cy + 16);
      });
      x0 = Math.min(x0, x - u.w / 2);
      x1 = Math.max(x1, x + u.w / 2);
    });
    return { x0: x0 - 6, y0: y0 - 6, x1: x1 + 6, y1: y1 + 6 };
  }
  function draw() {
    const { ctx, w, h, d } = mseFit(cv);
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(bakeRoom(w, h, d), 0, 0, w, h);
    const s = w / RW;
    ctx.save();
    ctx.scale(s, s);
    const you = view.yours;
    const ya = you.length ? st.get(you[0]).you.x : 0;
    if (ya > 0.01) {
      const b = bounds(you);
      ctx.save();
      ctx.globalAlpha = Math.min(1, ya);
      ctx.fillStyle = accS(dark ? 0.14 : 0.1);
      rr(ctx, b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0, 14);
      ctx.fill();
      ctx.strokeStyle = accS();
      ctx.lineWidth = 1.6 / Math.max(0.6, s);
      ctx.stroke();
      ctx.restore();
    }
    if (hov) {
      const hv = st.get(hov).hov.x;
      if (hv > 0.02) {
        const j = view.pickable?.has(hov) ? [hov] : [];
        if (j.length) {
          const b = bounds(j);
          ctx.save();
          ctx.globalAlpha = hv;
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = accS();
          ctx.lineWidth = 1.2 / Math.max(0.6, s);
          rr(ctx, b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0, 14);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
    U.forEach((u) => {
      const S = st.get(u.id), x = S.x.x;
      if (u.kind === "stool") {
        stool(ctx, x, u.y, S.pull.x);
        setting(ctx, 717, u.y, 0, S.set.x);
        return;
      }
      chairs(u, x).forEach(([cx, cy, a]) => chair(ctx, cx, cy, a, S.pull.x));
      table(ctx, u, x);
      chairs(u, x).forEach(([cx, cy, a]) => setting(ctx, cx + Math.cos(a) * 28, cy + Math.sin(a) * 28, a - Math.PI / 2, S.set.x));
      if (nums) tag(ctx, x, u.y, u.n, C.tagBg, C.tagInk, 11);
    });
    if (nums) U.filter((u) => u.kind === "stool").forEach((u) => tag(ctx, u.x - 30, u.y, u.n, C.tagBg, C.tagInk, 10));
    if (tagA.x > 0.02 && you.length && tagText) {
      const b = bounds(you);
      ctx.save();
      ctx.globalAlpha = Math.min(1, tagA.x);
      const ty = b.y0 > 70 ? b.y0 - 16 : b.y1 + 16;
      tag(ctx, (b.x0 + b.x1) / 2, ty + (1 - tagA.x) * 6, tagText, accHex(), mseInk(accHex()), 12.5);
      ctx.restore();
    }
    ctx.restore();
  }
  const loop = mseLoop(box, (dt) => {
    let moving = false;
    st.forEach((S) => {
      for (const k of ["x", "set", "you", "pull", "hov"]) if (S[k].step(dt)) moving = true;
    });
    if (tagA.step(dt)) moving = true;
    draw();
    return moving;
  });
  function show(v) {
    view = v;
    const yours = new Set(v.yours);
    U.forEach((u) => {
      const S = st.get(u.id), j = joinOf(u.id);
      S.x.to = j ? j.to[j.units.indexOf(u.id)] : u.x;
      S.set.to = v.taken.has(u.id) || yours.has(u.id) ? 1 : 0;
      S.pull.to = v.taken.has(u.id) || yours.has(u.id) ? 1 : 0;
      S.you.to = yours.has(u.id) ? 1 : 0;
      if (rm) for (const k of ["x", "set", "you", "pull"]) S[k].snap(S[k].to);
    });
    tagText = v.tag ?? "";
    tagA.snap(0);
    tagA.to = 1;
    if (rm) tagA.snap(1);
    loop.kick();
  }
  function hit(e) {
    const p = msePt(cv, e), s = mseSize(cv)[0] / RW, x = p.x / s, y = p.y / s;
    const u = U.find((v) => {
      const S = st.get(v.id);
      if (v.kind === "stool") return Math.hypot(x - S.x.x, y - v.y) < 16;
      return Math.abs(x - S.x.x) < v.w / 2 + 14 && Math.abs(y - v.y) < v.h / 2 + 30;
    });
    return u?.id ?? null;
  }
  function hover(id) {
    if (hov && hov !== id) st.get(hov).hov.to = 0;
    hov = id;
    if (id) st.get(id).hov.to = 1;
    loop.kick();
  }
  cv.addEventListener("pointermove", (e) => {
    const id = hit(e), ok = !!id && !!view.pickable?.has(id);
    cv.style.cursor = ok ? "pointer" : "";
    if ((ok ? id : null) !== hov) {
      hover(ok ? id : null);
      o.onHover?.(ok ? id : null);
    }
  });
  cv.addEventListener("pointerleave", () => {
    hover(null);
    o.onHover?.(null);
  });
  cv.addEventListener("click", (e) => {
    const id = hit(e);
    if (id && view.pickable?.has(id)) o.onPick?.(id);
  });
  const ro = new ResizeObserver(() => loop.kick());
  ro.observe(cv);
  if (typeof document !== "undefined" && document.fonts) document.fonts.load('400 12px "Tenor Sans"').then(() => {
    bakeKey = "";
    loop.kick();
  }).catch(() => {
  });
  return { show, numbers(on) {
    nums = on;
    loop.kick();
  }, hover, destroy() {
    loop.stop();
    ro.disconnect();
    cv.remove();
  } };
}
function createMiseReserve(host, opts = {}) {
  mseCss("mmmsers-css", CSS);
  const Q = MSE_Q, st = mseState(), dark = opts.dark ?? MSE_DARK;
  if (opts.party) st.party = mseClamp(opts.party, 1, 8);
  const nights = mseNights(12);
  if (!nights.some((n) => n.date === st.date)) st.date = nights[0].date;
  const body = `<section class="mmmse-w mmmsers__ask" aria-labelledby="mmmsers-h"><h1 class="mmmse-lab mmmsers__h" id="mmmsers-h">Reserve a table: choose your evening and the kitchen seats you</h1><p class="mmmsers__say"><span>A table for</span><span class="mmmse-step"><button type="button" data-mse-pd="-1" aria-label="One guest fewer">${mseIcon("minus", 16)}</button><output data-mse-party aria-live="polite"></output><button type="button" data-mse-pd="1" aria-label="One guest more">${mseIcon("plus", 16)}</button></span><span data-mse-guests>guests,</span><span><button type="button" class="mmmsers__arrow" data-mse-nd="-1" aria-label="Earlier night">${mseIcon("back", 18)}</button><span class="mmmsers__nv" data-mse-nv aria-live="polite"></span><button type="button" class="mmmsers__arrow" data-mse-nd="1" aria-label="Later night">${mseIcon("next", 18)}</button></span><span>at</span><span class="mmmsers__sits" role="radiogroup" aria-label="Sitting">${Q.sittings.map((t) => `<button type="button" role="radio" data-v="${t}">${t}</button>`).join("")}</span></p>
<div class="mmmsers__row"><div class="mmmsers__days" role="radiogroup" aria-label="Night" data-mse-days></div><div class="mmmsers__pref" role="radiogroup" aria-label="Where to sit">${[["any", "Anywhere"], ["window", "By the window"], ["counter", "At the counter"]].map(([v, t]) => `<button type="button" role="radio" data-v="${v}">${t}</button>`).join("")}</div></div></section>
<section class="mmmse-w mmmse-g mmmsers__main"><div class="mmmsers__planc"><div class="mmmsers__plan" data-mse-plan role="img"></div><div class="mmmsers__legend"><span>Laid tables are booked for this sitting. Bare oak is free. Your table is outlined.</span><span data-mse-free></span></div><p class="mmmsers__alt" data-mse-alt></p></div><aside class="mmmsers__side" data-mse-side aria-live="polite"></aside></section>`;
  const root = msePage(host, "reserve", `${Q.name}, reserve a table`, opts, body);
  const $ = (s) => root.querySelector(s);
  root.style.setProperty("--mse-nh", $(".mmmse-nav").offsetHeight + "px");
  const plan = msePlan($("[data-mse-plan]"), { dark, onPick: (id) => pickUnit(id) });
  let done = null, err = "", name = "", email = "", phone = "", notes = st.avoid.length ? `No ${st.avoid.join(", ")}, please.` : "";
  const opt = () => {
    const all = mseOptions(st.date, st.sitting, st.party, st.pref);
    return { all, cur: all.find((o) => o.id === st.pick) ?? all[0] };
  };
  function pickUnit(id) {
    const o = opt().all.find((x) => x.units.includes(id));
    if (o) {
      mseSetState({ pick: o.id });
      draw();
    }
  }
  const sitR = mseRadio($(".mmmsers__sits"), (v) => {
    mseSetState({ sitting: v, pick: void 0 });
    draw();
  });
  const prefR = mseRadio($(".mmmsers__pref"), (v) => {
    mseSetState({ pref: v, pick: void 0 });
    draw();
  });
  const daysEl = $("[data-mse-days]");
  const dayR = mseRadio(daysEl, (v) => {
    mseSetState({ date: v, pick: void 0 });
    draw();
  });
  function daysDraw() {
    daysEl.innerHTML = nights.map((n) => {
      const ok = Q.sittings.some((t) => mseOptions(n.date, t, st.party, st.pref).length);
      return `<button type="button" role="radio" data-v="${n.date}"><b>${mseDay(n.date, { weekday: "short", day: "numeric" })}</b><span>${ok ? mseDay(n.date, { month: "short" }) : "Full"}</span></button>`;
    }).join("");
    dayR.set(st.date);
  }
  function sideDraw(cur, all) {
    const side2 = $("[data-mse-side]");
    if (done) return;
    const d = mseDay(st.date), arrive = mseHm(mseMin(st.sitting) - 10);
    if (!cur) {
      const other = Q.sittings.find((t) => t !== st.sitting && mseOptions(st.date, t, st.party, st.pref).length);
      const later = nights.find((n) => n.date > st.date && Q.sittings.some((t) => mseOptions(n.date, t, st.party, st.pref).length));
      side2.innerHTML = `<div class="mmmsers__full"><p class="mmmse-lab">${d}, ${st.sitting}</p><h2>${st.pref === "counter" && st.party > 3 ? "The counter seats one to three" : `This sitting is full for ${st.party}`}</h2><p>${st.pref !== "any" ? "Try anywhere in the room, or " : ""}${other ? `the ${other} sitting has room.` : later ? `${mseDay(later.date)} has room.` : "Write to us for the waiting list."}</p><div>${st.pref !== "any" ? `<button type="button" class="mmmse-link" data-mse-any>Seat us anywhere</button>` : ""}${other ? `<button type="button" class="mmmse-link" data-mse-sit="${other}">Take the ${other} sitting</button>` : ""}${later ? `<button type="button" class="mmmse-link" data-mse-day="${later.date}">${mseDay(later.date)}</button>` : ""}<button type="button" class="mmmse-btn mmmse-btn--line" data-mse-wait>Join the waiting list</button></div></div>`;
      return;
    }
    const b = mseBill(st), cb = mseCancelBy(st.date, st.sitting), J = MSE_JOINS.find((j) => j.id === cur.join);
    const what = J ? `Two tables pushed together for ${st.party}, ${cur.where}.` : cur.units.length > 1 || cur.units[0].startsWith("C") ? `${st.party === 1 ? "A stool" : `${st.party} stools side by side`} ${cur.where}, facing the kitchen.` : `A table for ${cur.seats} ${cur.where}.`;
    side2.innerHTML = `<div class="mmmsers__you"><p class="mmmse-lab">${d}, ${st.sitting}</p><h2>${cur.name}</h2><p>${what} Arrive from ${arrive}; the first course leaves the pass at ${mseHm(mseMin(st.sitting) + mseCourseAt(0))}.</p></div>
<div class="mmmsers__bill"><p class="mmmsers__line"><span>Tasting menu, ${st.party} \xD7 ${mseKr(Q.menu)}</span><span>${mseKr(Q.menu * st.party)}</span></p><div class="mmmsers__pair" role="radiogroup" aria-label="Pairing">${[["none", "No pairing"], ["wine", `Wine ${mseKr(Q.wine)}`], ["juice", `Juice ${mseKr(Q.juice)}`]].map(([v, t]) => `<button type="button" role="radio" data-v="${v}">${t}</button>`).join("")}</div>${st.pairing !== "none" ? `<p class="mmmsers__line"><span>${st.pairing === "wine" ? "Wine" : "Juice"} pairing, ${st.party} \xD7 ${mseKr(st.pairing === "wine" ? Q.wine : Q.juice)}</span><span>${mseKr((b.pp - Q.menu) * st.party)}</span></p>` : ""}<div class="mmmsers__tot"><span>On the night</span><b data-mse-tot></b></div><p class="mmmsers__small">Includes 25% VAT of ${mseKr(b.vat)} and service.</p></div>
<p class="mmmsers__small"><b>Deposit today ${mseKr(b.deposit)}</b> (${mseKr(Q.deposit)} a guest), taken off the bill, so ${mseKr(b.rest)} is left to pay on the night. Refunded in full if you cancel before ${mseDay(cb.date, { weekday: "long", day: "numeric", month: "long" })} at ${cb.time}; kept after that or if no one comes.</p>
<form class="mmmsers__form" novalidate><label class="mmmse-field"><span>Name</span><input name="n" autocomplete="name" value="${mseEsc(name)}"></label><label class="mmmse-field"><span>Email</span><input name="e" type="email" autocomplete="email" value="${mseEsc(email)}"></label><label class="mmmse-field"><span>Phone</span><input name="p" type="tel" autocomplete="tel" value="${mseEsc(phone)}"></label><label class="mmmse-field"><span>Allergies and anything we should know</span><textarea name="x" rows="2">${mseEsc(notes)}</textarea></label><p class="mmmsers__err" role="alert">${err}</p><button type="submit" class="mmmse-btn">Reserve and pay ${mseKr(b.deposit)}</button></form>`;
    const tEl = $("[data-mse-tot]"), tot = mseKr(b.total);
    if (lastTot && lastTot.length === tot.length && lastTot !== tot) {
      mseRoll(tEl, lastTot);
      requestAnimationFrame(() => requestAnimationFrame(() => mseRoll(tEl, tot)));
    } else mseRoll(tEl, tot);
    lastTot = tot;
    mseRadio($(".mmmsers__pair"), (v) => {
      mseSetState({ pairing: v });
      draw();
      root.querySelector(`.mmmsers__pair [data-v="${v}"]`)?.focus();
    }).set(st.pairing);
    void all;
  }
  let lastTot = "";
  function draw() {
    const { all, cur } = opt();
    $("[data-mse-party]").textContent = String(st.party);
    $("[data-mse-guests]").textContent = st.party === 1 ? "guest," : "guests,";
    root.querySelector('[data-mse-pd="-1"]').disabled = st.party <= 1;
    root.querySelector('[data-mse-pd="1"]').disabled = st.party >= 8;
    const ni = nights.findIndex((n) => n.date === st.date);
    $("[data-mse-nv]").textContent = mseDay(st.date);
    root.querySelector('[data-mse-nd="-1"]').disabled = ni <= 0;
    root.querySelector('[data-mse-nd="1"]').disabled = ni >= nights.length - 1;
    sitR.set(st.sitting);
    prefR.set(st.pref);
    daysDraw();
    const taken = mseTaken(st.date, st.sitting);
    const pickable = new Set(all.flatMap((o) => o.units));
    plan.show({ taken, yours: cur?.units ?? [], join: cur?.join, tag: cur ? cur.units[0].startsWith("C") ? st.party === 1 ? "Your seat" : "Your seats" : "Your table" : "", pickable });
    $("[data-mse-plan]").setAttribute("aria-label", cur ? `Plan of the room: ${cur.name}, ${cur.where}, is yours. ${taken.size} of ${MSE_UNITS.length} places are booked.` : "Plan of the room: no table for this party on this sitting.");
    $("[data-mse-free]").textContent = mseLeftText(st.date, st.sitting);
    const others = all.filter((o) => o !== cur).slice(0, 4);
    $("[data-mse-alt]").innerHTML = cur && others.length ? `Rather sit elsewhere? ${others.map((o) => `<button type="button" data-mse-opt="${o.id}">${o.units[0].startsWith("C") ? o.name : `${o.name}, ${o.where}`}</button>`).join("")}` : st.party >= 8 ? "For more than eight, the whole room can be booked: see The room." : "";
    if (!done) sideDraw(cur, all);
  }
  function party(n) {
    mseSetState({ party: mseClamp(n, 1, 8), pick: void 0 });
    draw();
  }
  function night(date) {
    if (nights.some((n) => n.date === date)) {
      mseSetState({ date, pick: void 0 });
      draw();
    }
  }
  function sitting(t) {
    mseSetState({ sitting: t, pick: void 0 });
    draw();
  }
  $(".mmmsers__say").addEventListener("click", (e) => {
    const t = e.target, pd = t.closest("[data-mse-pd]"), nd = t.closest("[data-mse-nd]");
    if (pd) party(st.party + +pd.dataset.msePd);
    if (nd) {
      const i = nights.findIndex((n) => n.date === st.date) + +nd.dataset.mseNd;
      if (nights[i]) night(nights[i].date);
    }
  });
  $("[data-mse-alt]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mse-opt]");
    if (b) {
      mseSetState({ pick: b.dataset.mseOpt });
      draw();
    }
  });
  const side = $("[data-mse-side]");
  side.addEventListener("input", (e) => {
    const i = e.target;
    if (i.name === "n") name = i.value;
    else if (i.name === "e") email = i.value;
    else if (i.name === "p") phone = i.value;
    else if (i.name === "x") notes = i.value;
  });
  side.addEventListener("click", (e) => {
    const t = e.target;
    const s = t.closest("[data-mse-sit]"), d = t.closest("[data-mse-day]");
    if (t.closest("[data-mse-any]")) {
      mseSetState({ pref: "any", pick: void 0 });
      draw();
    }
    if (s) sitting(s.dataset.mseSit);
    if (d) night(d.dataset.mseDay);
    if (t.closest("[data-mse-wait]")) {
      side.innerHTML = `<div class="mmmsers__full"><p class="mmmse-lab">Waiting list</p><h2>Call or write and we will hold your name</h2><p>Tables come free most weeks. Call ${Q.phone} or leave your number with the restaurant and we ring you the moment one opens for ${st.party} on ${mseDay(st.date)}.</p></div>`;
    }
    if (t.closest("[data-mse-again]")) {
      done = null;
      err = "";
      draw();
    }
  });
  side.addEventListener("submit", (e) => {
    e.preventDefault();
    const fm = e.target, val = (k) => fm.elements.namedItem(k)?.value ?? "";
    name = val("n");
    email = val("e");
    phone = val("p");
    notes = val("x");
    const { cur } = opt();
    if (!cur) return;
    err = name.trim().length < 2 ? "Add the name for the booking." : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? "Add an email for the confirmation." : phone.replace(/\D/g, "").length < 8 ? "Add a phone number with at least 8 digits." : "";
    if (err) {
      sideDraw(cur, []);
      side.querySelector(name.trim().length < 2 ? 'input[name="n"]' : phone.replace(/\D/g, "").length < 8 && /@/.test(email) ? 'input[name="p"]' : 'input[name="e"]')?.focus();
      return;
    }
    const ref = `MS-${String(Math.floor(mseHash(st.date + st.sitting + name + email) * 9e3) + 1e3)}`;
    const g = globalThis;
    (g.mmmseOwn ?? (g.mmmseOwn = [])).push({ date: st.date, sitting: st.sitting, units: cur.units });
    const b = mseBill(st);
    mseSetState({ ref, name: name.trim(), units: cur.units, table: `${cur.name}, ${cur.where}` });
    done = { ref };
    side.innerHTML = `<div class="mmmsers__done" tabindex="-1"><p class="mmmse-lab">Booked, see you on the night</p><h2>${mseEsc(name.trim())}, ${mseDay(st.date)} at ${st.sitting}</h2><p class="mmmsers__ref">${ref}</p><p class="mmmsers__small">${cur.name}, ${cur.where}, for ${st.party}. Deposit of <b>${mseKr(b.deposit)}</b> paid; ${mseKr(b.rest)} left to pay on the night. A confirmation is on its way to ${mseEsc(email.trim())}.</p><p><button type="button" class="mmmse-btn" data-go="visit">Your evening and how to find us</button></p><p><button type="button" class="mmmse-link" data-mse-again>Book another table</button></p></div>`;
    side.querySelector(".mmmsers__done").focus({ preventScroll: true });
    opts.onBook?.({ ref, date: st.date, sitting: st.sitting, party: st.party, table: cur.name, units: cur.units, pairing: st.pairing, total: b.total, deposit: b.deposit, name: name.trim(), email: email.trim(), phone, notes });
  });
  draw();
  const timers = mseTimers();
  let stop;
  if (opts.autoplay && !mseReduced()) {
    const p0 = st.party;
    stop = mseScript(root, timers, [[1800, () => party(4)], [2600, () => party(6)], [2600, () => {
      mseSetState({ pref: "counter" });
      party(2);
    }], [2600, () => {
      mseSetState({ pref: "any" });
      party(p0);
    }]]);
  }
  return { party, night, sitting, destroy() {
    timers.clear();
    stop?.();
    plan.destroy();
    root.remove();
  } };
}
export {
  MSE_ALLERGENS,
  MSE_ASSETS,
  MSE_IC,
  MSE_JOINS,
  MSE_POS,
  MSE_Q,
  MSE_SEASONS,
  MSE_UNITS,
  accentStyle,
  createMiseReserve,
  mseAddDays,
  mseBill,
  mseCancelBy,
  mseClamp,
  mseClock,
  mseCourseAt,
  mseCss,
  mseDay,
  mseDiff,
  mseEnter,
  mseEsc,
  mseFit,
  mseFonts,
  mseFoot,
  mseGo,
  mseHash,
  mseHm,
  mseIcon,
  mseImg,
  mseInOut,
  mseInjectCss,
  mseInk,
  mseKr,
  mseLeave,
  mseLeft,
  mseLeftText,
  mseLerp,
  mseLinks,
  mseLogo,
  mseLoop,
  mseMenu,
  mseMin,
  mseNav,
  mseNights,
  mseOpen,
  mseOptions,
  mseOut,
  msePage,
  msePlan,
  msePt,
  mseRadio,
  mseRand,
  mseReduced,
  mseRoll,
  mseRoot,
  mseScript,
  mseScroller,
  mseSeason,
  mseSeats,
  mseSetState,
  mseShort,
  mseSize,
  mseSpring,
  mseSrc,
  mseState,
  mseTaken,
  mseTimers,
  mseVar,
  mseVh
};
