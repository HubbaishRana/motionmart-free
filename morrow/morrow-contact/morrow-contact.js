/*!
 * Morrow Contact · Motionmart · Morrow pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Start a project: the brief form is a liquid bento of its own (who you are, what you need, budget and
 * timeline chips, a message), its tiles joined by necks that stretch toward the field you are filling in.
 * It checks itself and answers with a success state that names the next step. Beside it the two studios,
 * each a real photo with the address. Photos are Unsplash demo slots (photos option). No dependencies.
 */
const CSS = `
.mmmoq__top{padding:clamp(28px,3.4cqi,52px) 0 clamp(22px,2.6cqi,36px);max-width:860px}
.mmmoq__top h1{font-size:clamp(40px,5cqi,72px)}
.mmmoq__top p{margin-top:14px;color:var(--mmmo-soft);font-size:clamp(15px,1.3cqi,17.5px)}
.mmmoq__grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:18px;align-items:start}
.mmmoq__form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.mmmoq__f{position:relative;z-index:1;display:flex;flex-direction:column;gap:10px;padding:20px 22px}
.mmmoq__f--wide{grid-column:1/-1}
.mmmoq__f > span{font-size:13px;color:var(--mmmo-soft)}
.mmmoq__f input,.mmmoq__f textarea{width:100%;padding:12px 14px;border:0;border-radius:12px;background:var(--mmmo-bg2);color:var(--mmmo-text);box-shadow:inset 0 0 0 1px var(--mmmo-line);font:inherit;font-size:14.5px;resize:vertical}
.mmmoq__f input:focus-visible,.mmmoq__f textarea:focus-visible{outline:2px solid var(--mmmo-a);outline-offset:1px}
.mmmoq__chips{display:flex;flex-wrap:wrap;gap:6px}
.mmmoq__chips button{height:36px;padding:0 14px;border-radius:999px;font-size:13.5px;color:var(--mmmo-soft);box-shadow:inset 0 0 0 1px var(--mmmo-line);transition:background-color .25s,color .25s}
.mmmoq__chips button[aria-checked="true"]{background:var(--mmmo-a);color:var(--mmmo-ink);box-shadow:none}
.mmmoq__send{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.mmmoq__msg{font-size:14px;color:var(--mmmo-a)}
.mmmoq__msg.err{color:#ff8a7a}
.mmmoq__studios{display:grid;gap:18px}
.mmmoq__s{border-radius:22px;overflow:hidden;background:var(--mmmo-card);box-shadow:inset 0 0 0 1px var(--mmmo-line)}
.mmmoq__s > span{display:block;aspect-ratio:16/10;overflow:hidden}
.mmmoq__s img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.2s cubic-bezier(.16,1,.3,1)}
.mmmoq__s:hover img{transform:scale(1.04)}
.mmmoq__s > div{display:flex;flex-direction:column;gap:2px;padding:16px 18px;font-size:14px;color:var(--mmmo-soft)}
.mmmoq__s b{color:var(--mmmo-text);font-weight:500;font-size:16px}
@container (max-width:900px){.mmmoq__grid{grid-template-columns:1fr}}
@container (max-width:560px){.mmmoq__form{grid-template-columns:1fr}}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmmoq-css")) return;
  const s = document.createElement("style");
  s.id = "mmmoq-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const MORROW_CSS = `
.mmmo{--mmmo-a:var(--morrow-accent,#3fd6a0);--mmmo-ink:var(--morrow-ink,#04261a);--mmmo-bg:#07080a;--mmmo-bg2:#0e1013;--mmmo-card:#121418;--mmmo-card2:#191c21;--mmmo-text:#f1f2f4;--mmmo-soft:#9aa0aa;--mmmo-line:rgb(255 255 255/.09);--mmmo-num:'SF Pro Display','Segoe UI Variable Display','Segoe UI',Roboto,system-ui,sans-serif;--gx:clamp(18px,4cqi,64px);
position:relative;display:block;width:100%;min-width:0;container-type:inline-size;background:var(--mmmo-bg);color:var(--mmmo-text);font:15px/1.55 var(--mm-font-body,system-ui,sans-serif);-webkit-font-smoothing:antialiased;overflow:hidden;overflow:clip;isolation:isolate;-webkit-tap-highlight-color:transparent}
.mmmo.mmmo--light{--mmmo-bg:#f3f2ee;--mmmo-bg2:#e8e7e5;--mmmo-card:#ffffff;--mmmo-card2:#f6f5f1;--mmmo-text:#141518;--mmmo-soft:#5c616b;--mmmo-line:rgb(20 21 24/.1)}
.mmmo,.mmmo *,.mmmo *::before,.mmmo *::after{box-sizing:border-box}
:where(.mmmo) button,:where(.mmmo) a{font:inherit;color:inherit}
:where(.mmmo) button{border:0;background:none;padding:0;margin:0;cursor:pointer}
:where(.mmmo) a{text-decoration:none}
:where(.mmmo) h1,:where(.mmmo) h2,:where(.mmmo) h3,:where(.mmmo) p,:where(.mmmo) ul,:where(.mmmo) ol,:where(.mmmo) figure,:where(.mmmo) blockquote,:where(.mmmo) dl,:where(.mmmo) dd{margin:0;padding:0}
:where(.mmmo) li{list-style:none}
.mmmo h1,.mmmo h2{font-family:var(--mm-font-display,system-ui,sans-serif);font-weight:450;letter-spacing:-.035em;line-height:1.02;text-wrap:balance}
.mmmo p{text-wrap:pretty}
.mmmo button:focus-visible,.mmmo a:focus-visible,.mmmo [tabindex]:focus-visible{outline:2px solid var(--mmmo-a);outline-offset:3px;border-radius:10px}
.mmmo__w{position:relative;z-index:2;width:100%;max-width:1280px;margin:0 auto;padding:0 var(--gx)}
.mmmo__nav{position:relative;z-index:6;display:flex;align-items:center;gap:20px;height:72px}
.mmmo__logo{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:500;letter-spacing:-.01em;white-space:nowrap}
.mmmo__logo svg{width:26px;height:26px;flex:none}
.mmmo__links{display:flex;gap:2px;margin:0 auto}
.mmmo__links a{display:inline-flex;align-items:center;height:34px;padding:0 12px;border-radius:9px;font-size:14px;color:var(--mmmo-soft);transition:color .2s,background-color .2s}
.mmmo__links a:hover{color:var(--mmmo-text);background:rgb(255 255 255/.06)}
.mmmo--light .mmmo__links a:hover{background:rgb(20 21 24/.05)}
.mmmo__navr{display:flex;align-items:center;gap:8px}
.mmmo__icon{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--mmmo-line);transition:background-color .2s}
.mmmo__icon:hover{background:rgb(255 255 255/.06)}
.mmmo--light .mmmo__icon:hover{background:rgb(20 21 24/.05)}
.mmmo__icon svg{width:17px;height:17px}
.mmmo__menu{display:none}
.mmmo__btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 20px;border-radius:999px;background:var(--mmmo-a);color:var(--mmmo-ink);font-size:14.5px;font-weight:500;white-space:nowrap;transition:transform .35s cubic-bezier(.3,1.5,.5,1),filter .2s,background-color .25s,color .25s}
.mmmo__btn:hover{filter:brightness(1.07)}
.mmmo__btn:active{transform:scale(.96)}
.mmmo__btn svg{width:16px;height:16px;flex:none}
.mmmo__btn--ghost{background:rgb(255 255 255/.05);color:var(--mmmo-text);box-shadow:inset 0 0 0 1px var(--mmmo-line)}
.mmmo--light .mmmo__btn--ghost{background:rgb(255 255 255/.72)}
.mmmo__btn--ink{background:var(--mmmo-text);color:var(--mmmo-bg)}
.mmmo__btn--sm{height:36px;padding:0 15px;font-size:13.5px}
.mmmo__eye{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 12px 0 10px;border-radius:999px;font-size:12.5px;color:var(--mmmo-soft);box-shadow:inset 0 0 0 1px var(--mmmo-line);white-space:nowrap;font-variant-numeric:tabular-nums}
.mmmo__eye > i{width:6px;height:6px;border-radius:50%;background:var(--mmmo-a);flex:none}
.mmmo__eye > b{font-weight:500;color:var(--mmmo-text)}
.mmmo__cv{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.mmmo__num{font-family:var(--mmmo-num);font-variant-numeric:tabular-nums}
.mmmo [data-rv]{opacity:0;transform:translateY(18px);transition:opacity .9s cubic-bezier(.16,1,.3,1),transform 1s cubic-bezier(.16,1,.3,1);transition-delay:var(--d,0s)}
.mmmo [data-rv].in{opacity:1;transform:none}
.mmmo-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@container (max-width:860px){.mmmo__links,.mmmo__navr > .mmmo__hide{display:none}.mmmo__navr{margin-left:auto}.mmmo__menu{display:grid}}
.mmmo__links a[aria-current="page"]{color:var(--mmmo-text);background:rgb(255 255 255/.07)}
.mmmo--light .mmmo__links a[aria-current="page"]{background:rgb(20 21 24/.06)}
.mmmo__cut{position:relative;overflow:hidden;background:var(--mmmo-card2);will-change:clip-path}
.mmmo__cut > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.mmmo__corner{position:absolute;right:0;bottom:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-end;text-align:right;padding:14px 16px;background:var(--mmmo-a);color:var(--mmmo-ink);pointer-events:none}
.mmmo__corner > b{font:300 clamp(20px,1.8cqi,26px)/1 var(--mmmo-num);letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.mmmo__corner > span{font-size:12px;margin-top:4px;max-width:14ch;text-wrap:balance}
.mmmo__foot{margin-top:clamp(36px,4cqi,56px);border-top:1px solid var(--mmmo-line)}
.mmmo__fcols{display:grid;grid-template-columns:minmax(0,1.6fr) repeat(3,minmax(0,1fr));gap:28px;padding:clamp(32px,4cqi,52px) 0 clamp(26px,3cqi,40px)}
.mmmo__fbrand{display:flex;flex-direction:column;gap:12px;font-size:14px;color:var(--mmmo-soft);max-width:340px}
.mmmo__fbrand > a{color:var(--mmmo-text)}
.mmmo__fcol{display:flex;flex-direction:column;gap:10px;font-size:14px}
.mmmo__fcol > b{font-weight:500;font-size:13px;margin-bottom:4px}
.mmmo__fcol > a{color:var(--mmmo-soft);transition:color .2s;width:max-content;max-width:100%}
.mmmo__fcol > a:hover{color:var(--mmmo-text)}
.mmmo__fbase{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;padding:20px 0 28px;border-top:1px solid var(--mmmo-line);font-size:13px;color:var(--mmmo-soft)}
.mmmo__fbase > span:first-child{margin-right:auto}
@container (max-width:900px){.mmmo__fcols{grid-template-columns:repeat(2,minmax(0,1fr))}.mmmo__fbrand{grid-column:1/-1}}
.mmmo.mmmo__sec{padding:clamp(44px,4.6vw,66px) 0}
.mmmo__head{display:flex;flex-direction:column;align-items:flex-start;gap:14px;max-width:760px}
.mmmo__head--c{align-items:center;text-align:center;margin:0 auto}
.mmmo__kick{display:inline-flex;align-items:center;gap:9px;font-size:13px;color:var(--mmmo-soft)}
.mmmo__kick > i{width:8px;height:8px;border-radius:2px;background:var(--mmmo-a);flex:none}
.mmmo .mmmo__h2{font-size:clamp(32px,4.4cqi,58px)}
.mmmo__h2 > em{font-style:normal;color:var(--mmmo-soft)}
.mmmo__lead{max-width:54ch;font-size:clamp(15px,1.25cqi,17.5px);color:var(--mmmo-soft)}
.mmmo__card{position:relative;background:var(--mmmo-card);border-radius:22px;box-shadow:inset 0 0 0 1px var(--mmmo-line);overflow:hidden;overflow:clip}
.mmmo__ph{position:relative;display:block;overflow:hidden;overflow:clip;background:var(--mmmo-card2)}
.mmmo__ph > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.mmmo__sheen{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgb(255 255 255/.16) 47%,rgb(255 255 255/.04) 53%,transparent 62%) 0 0/250% 100% no-repeat;background-position:var(--sx,140%) 0;mix-blend-mode:screen}
.mmmo__tag{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;font-size:12px;color:var(--mmmo-text);background:color-mix(in srgb,var(--mmmo-a) 16%,transparent);white-space:nowrap}
.mmmo__tag > i{width:6px;height:6px;border-radius:50%;background:var(--mmmo-a);flex:none}
.mmmo__num{font-family:var(--mmmo-num);font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.mmmo *{transition-duration:.01s!important;animation:none!important}}
`;
function morrowInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmmo-css")) return;
  const s = document.createElement("style");
  s.id = "mmmo-css";
  s.textContent = MORROW_CSS;
  document.head.appendChild(s);
}
const moReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const moEsc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const moClamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
function moSpring(s, to, k, c, dt) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
function moLoop(el, frame) {
  let raf = 0, last = performance.now(), t = 0, seen = false, stopped = false;
  const run = () => !stopped && seen && !document.hidden;
  const kick = () => {
    if (!run() || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(([e]) => {
    seen = !!e?.isIntersecting;
    kick();
  });
  io.observe(el);
  document.addEventListener("visibilitychange", kick);
  function tick(now) {
    raf = 0;
    if (!run()) return;
    const dt = Math.max(0, Math.min((now - last) / 1e3, 1 / 30));
    last = now;
    t += dt;
    frame(dt, t);
    raf = requestAnimationFrame(tick);
  }
  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
    io.disconnect();
    document.removeEventListener("visibilitychange", kick);
  };
}
function moTimers() {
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
function moCanvas(cv, onResize, maxDpr = 2) {
  const ctx = cv.getContext("2d");
  const st = { W: 1, H: 1, dpr: 1 };
  const size = () => {
    st.dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
    st.W = Math.max(1, cv.clientWidth);
    st.H = Math.max(1, cv.clientHeight);
    cv.width = Math.round(st.W * st.dpr);
    cv.height = Math.round(st.H * st.dpr);
    onResize?.();
  };
  const ro = new ResizeObserver(size);
  ro.observe(cv);
  size();
  return {
    ctx,
    st,
    begin() {
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
      ctx.clearRect(0, 0, st.W, st.H);
      return ctx;
    },
    destroy: () => ro.disconnect()
  };
}
let moProbe = null;
function moRgb(css, fb) {
  if (!moProbe) moProbe = document.createElement("canvas").getContext("2d");
  if (!moProbe || !css.trim()) return fb;
  moProbe.fillStyle = "#000";
  moProbe.fillStyle = css.trim();
  const m = /^#([0-9a-f]{6})$/i.exec(moProbe.fillStyle);
  if (!m) return fb;
  const n = parseInt(m[1], 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function moVar(el, name = "--mmmo-a", fb = [63, 214, 160]) {
  return moRgb(getComputedStyle(el).getPropertyValue(name), fb);
}
function moPoint(e, el) {
  const r = el.getBoundingClientRect();
  const k = r.width / (el.offsetWidth || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k, w: el.offsetWidth, h: el.offsetHeight };
}
function moReveal(root) {
  const els = root.querySelectorAll("[data-rv]");
  if (moReduced()) {
    els.forEach((el) => el.classList.add("in"));
    return () => {
    };
  }
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    })
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
function moRoot(cls, label, light = false) {
  morrowInjectCss();
  const r = document.createElement("section");
  r.className = `mmmo${light ? " mmmo--light" : ""} ${cls}`;
  r.setAttribute("aria-label", label);
  return r;
}
const MO_ICONS = {
  arrow: '<path d="M4 10h12M11 5l5 5-5 5"/>',
  play: '<path d="M7 4.5v11l9-5.5z" fill="currentColor" stroke="none"/>',
  bag: '<path d="M4.5 7h11l-.8 9.2a1 1 0 0 1-1 .8H6.3a1 1 0 0 1-1-.8z"/><path d="M7.5 7V6a2.5 2.5 0 0 1 5 0v1"/>',
  menu: '<path d="M4 7h12M4 13h12"/>',
  check: '<path d="M4.5 10.5 8 14l7.5-8"/>',
  search: '<circle cx="9" cy="9" r="5"/><path d="m13 13 3.5 3.5"/>',
  apple: '<path d="M12.6 4.2c.7-.8 1-1.8.9-2.7-.9.1-1.9.6-2.5 1.4-.6.7-1 1.7-.9 2.6 1 .1 1.9-.5 2.5-1.3zM15.7 13.6c-.4.9-.6 1.3-1.1 2.1-.7 1.1-1.7 2.5-3 2.5-1.1 0-1.4-.7-2.9-.7s-1.9.7-3 .7c-1.3 0-2.2-1.2-2.9-2.3-2-3-2.2-6.6-1-8.5.9-1.3 2.3-2.1 3.6-2.1 1.4 0 2.2.7 3.3.7 1.1 0 1.7-.7 3.3-.7 1.2 0 2.4.6 3.3 1.7-2.9 1.6-2.4 5.7.4 6.6z" fill="currentColor" stroke="none"/>'
};
function moIcon(name, size = 16) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MO_ICONS[name] ?? ""}</svg>`;
}
const MO_MARK = '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M3 20V8.5a4.5 4.5 0 0 1 9 0V20M12 20V8.5a4.5 4.5 0 0 1 9 0V20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="21" cy="20" r="2.4" fill="var(--mmmo-a)"/></svg>';
const MORROW_PHOTOS = {
  team: "1551434678-e076c223a692",
  crew: "1522071820081-009f0129c71c",
  office: "1556761175-b413da4baf72",
  flows: "1531403009284-440f080d1e12",
  meeting: "1542744173-8e7e53415bb0",
  stylus: "1558655146-9f40138edfeb",
  swatches: "1561070791-2526d30994b5",
  porto: "1555881400-74d7acaacd8b",
  hall: "1497366216548-37526070297c",
  lounge: "1524758631624-e2822e304c36",
  sketch: "1581291518857-4e27b48ff24e",
  tablet: "1586717791821-3f44a563fa4c"
};
function moPhoto(key, w = 1200, photos, h) {
  if (photos?.[key]) return photos[key];
  const id = MORROW_PHOTOS[key] ?? MORROW_PHOTOS.team;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=72`;
}
function moSection(cls, label, light = false) {
  return moRoot(`mmmo__sec ${cls}`, label, light);
}
function moHead(_kick, title, lead = "", centre = false) {
  const [a, b] = title.split("|");
  return `<div class="mmmo__head${centre ? " mmmo__head--c" : ""}"><h2 class="mmmo__h2"><span>${moEsc(a.trim())}</span>${b ? ` <em>${moEsc(b.trim())}</em>` : ""}</h2>${lead ? `<p class="mmmo__lead">${moEsc(lead)}</p>` : ""}</div>`;
}
function moSweep(card, ms = 1100) {
  const el = card.querySelector(".mmmo__sheen");
  if (!el || moReduced()) return;
  el.animate([{ backgroundPosition: "140% 0" }, { backgroundPosition: "-40% 0" }], { duration: ms, easing: "cubic-bezier(.45,0,.2,1)" });
}
function moRound(pts, r) {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const p = pts[i], a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n];
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const k = Math.min(r, la / 2, lb / 2);
    const s0 = [p[0] + (a[0] - p[0]) / (la || 1) * k, p[1] + (a[1] - p[1]) / (la || 1) * k];
    const e = [p[0] + (b[0] - p[0]) / (lb || 1) * k, p[1] + (b[1] - p[1]) / (lb || 1) * k];
    d += `${i ? "L" : "M"}${s0[0].toFixed(1)} ${s0[1].toFixed(1)}Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
  }
  return d + "Z";
}
function moCut(frame, corner, cut = 120, radius = 18) {
  const s = { x: cut, v: 0 };
  let aim = cut, hover = 0, raf = 0, last = 0;
  const reduced = moReduced();
  const paint = () => {
    const w = frame.offsetWidth, h = frame.offsetHeight;
    const c = Math.max(0, Math.min(s.x + hover, w * 0.55, h * 0.6));
    frame.style.clipPath = `path('${moRound([[0, 0], [w, 0], [w, h - c], [w - c, h], [0, h]], radius)}')`;
    if (corner) {
      const g = 14, T = c - g * 1.2;
      corner.style.width = corner.style.height = `${Math.max(0, c)}px`;
      corner.style.clipPath = T > 30 ? `path('${moRound([[c, c - T], [c, c], [c - T, c]], 12)}')` : "inset(50%)";
      corner.style.opacity = T > 64 ? "1" : "0";
    }
  };
  const tick = (now) => {
    const dt = Math.min(1 / 30, (now - (last || now)) / 1e3 || 1 / 60);
    last = now;
    moSpring(s, aim, 90, 13, dt);
    paint();
    raf = Math.abs(s.x - aim) + Math.abs(s.v) > 0.05 ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (reduced) {
      s.x = aim;
      return paint();
    }
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  };
  const ro = new ResizeObserver(paint);
  ro.observe(frame);
  const host = frame.parentElement ?? frame;
  const enter = () => (hover = 0, aim = cut * 1.18, kick());
  const leave = () => (aim = cut, kick());
  host.addEventListener("pointerenter", enter);
  host.addEventListener("pointerleave", leave);
  paint();
  return {
    to(c) {
      cut = c;
      aim = c;
      kick();
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointerleave", leave);
    }
  };
}
function moSiteNav(current) {
  const pages = [["home", "Studio"], ["work", "Work"], ["case", "Case study"], ["services", "Services"], ["contact", "Contact"]];
  return `<nav class="mmmo__nav" aria-label="Morrow">
    <a class="mmmo__logo" href="#" data-nav="home">${MO_MARK}<span>Morrow</span></a>
    <div class="mmmo__links">${pages.map(([k, l]) => `<a href="#" data-nav="${k}"${k === current ? ' aria-current="page"' : ""}>${moEsc(l)}</a>`).join("")}</div>
    <div class="mmmo__navr"><a class="mmmo__btn mmmo__btn--ghost mmmo__btn--sm mmmo__hide" href="#" data-act="email">hello@morrow.example</a><a class="mmmo__btn mmmo__btn--sm" href="#" data-nav="contact">Start a project</a><button type="button" class="mmmo__icon mmmo__menu" aria-label="Menu" data-act="menu">${moIcon("menu", 17)}</button></div>
  </nav>`;
}
function moFooter() {
  const cols = [
    ["Studio", [["Work", "work"], ["Services", "services"], ["Harbour Bank", "case"], ["Contact", "contact"]]],
    ["Porto", [["Rua das Malvas Altas 61", ""], ["4050-265 Porto", ""], ["+351 22 000 0840", ""]]],
    ["Leeds", [["14 Pellory Lane", ""], ["Leeds LS1 7DH", ""], ["+44 113 496 0716", ""]]]
  ];
  return `<footer class="mmmo__foot"><div class="mmmo__w"><div class="mmmo__fcols">
    <div class="mmmo__fbrand"><a class="mmmo__logo" href="#" data-nav="home">${MO_MARK}<span>Morrow</span></a><span>A design and build studio of fourteen, in Porto and Leeds. We make calm software for busy markets.</span></div>
    ${cols.map(([h, ls]) => `<nav class="mmmo__fcol" aria-label="${h}"><b>${h}</b>${ls.map(([l, k]) => k ? `<a href="#" data-nav="${k}">${moEsc(l)}</a>` : `<span style="color:var(--mmmo-soft)">${moEsc(l)}</span>`).join("")}</nav>`).join("")}
  </div><div class="mmmo__fbase"><span>\xA9 2026 Morrow Studio Lda.</span><a href="#" data-act="privacy">Privacy</a><a href="#" data-act="careers">Careers</a></div></div></footer>`;
}
function moLiquid(grid, r = 22) {
  const reduced = moReduced();
  grid.style.position = grid.style.position || "relative";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:0";
  const pathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
  pathEl.setAttribute("fill", "var(--mmmo-card)");
  pathEl.setAttribute("stroke", "var(--mmmo-line)");
  svg.append(pathEl);
  grid.prepend(svg);
  let tiles = [], boxes = [], pairs = [];
  let hot = -1, raf = 0, last = 0;
  const rr = ({ x, y, w, h }) => {
    const q = Math.min(r, w / 2, h / 2);
    return `M${x + q} ${y}H${x + w - q}Q${x + w} ${y} ${x + w} ${y + q}V${y + h - q}Q${x + w} ${y + h} ${x + w - q} ${y + h}H${x + q}Q${x} ${y + h} ${x} ${y + h - q}V${y + q}Q${x} ${y} ${x + q} ${y}Z`;
  };
  const neck = (a, b, ax, k) => {
    const f = 26;
    if (ax === "v") {
      const y0 = Math.max(a.y, b.y) + r, y1 = Math.min(a.y + a.h, b.y + b.h) - r, span2 = y1 - y0 - 2 * f;
      if (span2 < 8) return "";
      const L2 = Math.max(4, span2 / 2 * k), yc = (y0 + y1) / 2, xl = a.x + a.w - 1, xr = b.x + 1, xm = (xl + xr) / 2, gw = xr - xl, yt2 = yc - L2, yb2 = yc + L2;
      return `M${xl} ${yt2 - f}C${xl} ${yt2 - f * 0.4} ${xm - gw * 0.3} ${yt2} ${xm} ${yt2}C${xm + gw * 0.3} ${yt2} ${xr} ${yt2 - f * 0.4} ${xr} ${yt2 - f}V${yb2 + f}C${xr} ${yb2 + f * 0.4} ${xm + gw * 0.3} ${yb2} ${xm} ${yb2}C${xm - gw * 0.3} ${yb2} ${xl} ${yb2 + f * 0.4} ${xl} ${yb2 + f}Z`;
    }
    const x0 = Math.max(a.x, b.x) + r, x1 = Math.min(a.x + a.w, b.x + b.w) - r, span = x1 - x0 - 2 * f;
    if (span < 8) return "";
    const L = Math.max(4, span / 2 * k), xc = (x0 + x1) / 2, yt = a.y + a.h - 1, yb = b.y + 1, ym = (yt + yb) / 2, gh = yb - yt, xa = xc - L, xb = xc + L;
    return `M${xa - f} ${yt}C${xa - f * 0.4} ${yt} ${xa} ${ym - gh * 0.3} ${xa} ${ym}C${xa} ${ym + gh * 0.3} ${xa - f * 0.4} ${yb} ${xa - f} ${yb}H${xb + f}C${xb + f * 0.4} ${yb} ${xb} ${ym + gh * 0.3} ${xb} ${ym}C${xb} ${ym - gh * 0.3} ${xb + f * 0.4} ${yt} ${xb + f} ${yt}Z`;
  };
  const measure = () => {
    tiles = [...grid.querySelectorAll(":scope > [data-lq]")].filter((t) => t.offsetWidth > 0);
    boxes = tiles.map((t) => ({ x: t.offsetLeft, y: t.offsetTop, w: t.offsetWidth, h: t.offsetHeight }));
    const old = new Map(pairs.map((p) => [`${p.a}-${p.b}`, p.k]));
    pairs = [];
    boxes.forEach(
      (a, i) => boxes.forEach((b, j) => {
        if (j <= i) return;
        const gx = b.x - (a.x + a.w), gy = b.y - (a.y + a.h);
        const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y), ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
        if (gx >= 0 && gx <= 30 && oy > 2 * r + 60) pairs.push({ a: i, b: j, ax: "v", k: old.get(`${i}-${j}`) ?? { x: 0.18, v: 0 } });
        else if (gy >= 0 && gy <= 30 && ox > 2 * r + 60) pairs.push({ a: i, b: j, ax: "h", k: old.get(`${i}-${j}`) ?? { x: 0.18, v: 0 } });
      })
    );
  };
  const paint = () => pathEl.setAttribute("d", boxes.map(rr).join("") + pairs.map((p) => neck(boxes[p.a], boxes[p.b], p.ax, p.k.x)).join(""));
  const tick = (now) => {
    const dt = Math.min(1 / 30, (now - (last || now)) / 1e3 || 1 / 60);
    last = now;
    let busy = false;
    pairs.forEach((p) => {
      const aim = hot >= 0 && (p.a === hot || p.b === hot) ? 0.78 : 0.18;
      moSpring(p.k, aim, 70, 10, dt);
      if (Math.abs(p.k.x - aim) + Math.abs(p.k.v) > 2e-3) busy = true;
    });
    paint();
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (reduced) {
      pairs.forEach((p) => p.k.x = hot >= 0 && (p.a === hot || p.b === hot) ? 0.78 : 0.18);
      return paint();
    }
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  };
  const onOver = (e) => {
    const t = e.target.closest("[data-lq]");
    const i = t ? tiles.indexOf(t) : -1;
    if (i !== hot) {
      hot = i;
      kick();
    }
  };
  const onLeave = () => {
    hot = -1;
    kick();
  };
  grid.addEventListener("pointerover", onOver);
  grid.addEventListener("focusin", onOver);
  grid.addEventListener("pointerleave", onLeave);
  const ro = new ResizeObserver(() => {
    measure();
    paint();
  });
  ro.observe(grid);
  measure();
  paint();
  return {
    /** Re-measure after the tiles change (filtering, reflow). */
    refresh() {
      measure();
      paint();
    },
    /** Stretch the necks of one tile, as a hover does (-1 = none). */
    focus(i) {
      hot = i;
      kick();
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      grid.removeEventListener("pointerover", onOver);
      grid.removeEventListener("focusin", onOver);
      grid.removeEventListener("pointerleave", onLeave);
      svg.remove();
    }
  };
}
function moNavWire(root, onNavigate) {
  const fn = (e) => {
    const a = e.target.closest("[data-nav]");
    if (!a || !root.contains(a)) return;
    e.preventDefault();
    onNavigate?.(a.dataset.nav);
  };
  root.addEventListener("click", fn);
  return () => root.removeEventListener("click", fn);
}
function moNav(o) {
  return `<nav class="mmmo__nav" aria-label="${moEsc(o.name)}">
    <a class="mmmo__logo" href="#" data-act="home">${o.mark}<span>${moEsc(o.name)}</span></a>
    <div class="mmmo__links">${o.links.map((l) => `<a href="#" data-act="${moEsc(l.toLowerCase())}">${moEsc(l)}</a>`).join("")}</div>
    <div class="mmmo__navr">${o.ghost ? `<a class="mmmo__btn mmmo__btn--ghost mmmo__btn--sm mmmo__hide" href="#" data-act="${moEsc(o.ghost.toLowerCase())}">${moEsc(o.ghost)}</a>` : ""}${o.icon ? `<button type="button" class="mmmo__icon mmmo__hide" aria-label="${moEsc(o.icon)}" data-act="${moEsc(o.icon)}">${moIcon(o.icon === "Bag" ? "bag" : "search", 17)}</button>` : ""}<a class="mmmo__btn mmmo__btn--sm" href="#" data-act="cta">${moEsc(o.cta)}</a><button type="button" class="mmmo__icon mmmo__menu" aria-label="Menu" data-act="menu">${moIcon("menu", 17)}</button></div>
  </nav>`;
}
function moActions(root, onAction) {
  const fn = (e) => {
    const a = e.target.closest("[data-act]");
    if (!a || !root.contains(a)) return;
    if (a.tagName === "A") e.preventDefault();
    onAction?.(a.dataset.act);
  };
  root.addEventListener("click", fn);
  return () => root.removeEventListener("click", fn);
}
function createMorrowContact(host, opts = {}) {
  injectCss();
  const cur = opts.currency ?? "\xA3";
  const chips = (name, list) => `<div class="mmmoq__chips" role="radiogroup" aria-label="${name}">${list.map((x, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-g="${name}" data-v="${moEsc(x)}">${moEsc(x)}</button>`).join("")}</div>`;
  const root = moRoot("mmmoq", "Contact Morrow", !!opts.light);
  root.innerHTML = `<div class="mmmo__w">${moSiteNav("contact")}
    <div class="mmmoq__top"><h1>Tell us what you are making.</h1><p style="--d:.08s">A few lines are enough. One of the four people who would work on it replies within two working days, usually with questions.</p></div>
    <div class="mmmoq__grid">
      <form class="mmmoq__form" novalidate>
        <label class="mmmoq__f" data-lq><span>Your name</span><input name="name" autocomplete="name"></label>
        <label class="mmmoq__f" data-lq><span>Email</span><input name="email" type="email" autocomplete="email"></label>
        <div class="mmmoq__f mmmoq__f--wide" data-lq><span>What do you need?</span>${chips("need", ["A new product", "A redesign", "A discovery sprint", "Ongoing care"])}</div>
        <div class="mmmoq__f" data-lq><span>Budget</span>${chips("budget", [`Under ${cur}25k`, `${cur}25\u2013100k`, `${cur}100k+`])}</div>
        <div class="mmmoq__f" data-lq><span>Start</span>${chips("start", ["This month", "Next quarter", "Just looking"])}</div>
        <label class="mmmoq__f mmmoq__f--wide" data-lq><span>A few lines about it</span><textarea name="message" rows="4" placeholder="Who it is for, what is not working today, any dates we should know about."></textarea></label>
        <div class="mmmoq__send mmmoq__f--wide"><button type="submit" class="mmmo__btn">Send the brief</button><span class="mmmoq__msg" aria-live="polite"></span></div>
      </form>
      <div class="mmmoq__studios" style="--d:.08s">
        <div class="mmmoq__s"><span><img src="${moEsc(moPhoto("porto", 900, opts.photos))}" alt="Porto riverside" width="900" height="560" loading="lazy"></span><div><b>Porto</b>Rua das Malvas Altas 61, 4050-265<br>+351 22 000 0840</div></div>
        <div class="mmmoq__s"><span><img src="${moEsc(moPhoto("lounge", 900, opts.photos))}" alt="The Leeds studio" width="900" height="560" loading="lazy"></span><div><b>Leeds</b>14 Pellory Lane, LS1 7DH<br>+44 113 496 0716</div></div>
      </div>
    </div>
  </div>${moFooter()}`;
  host.appendChild(root);
  const $ = (s) => root.querySelector(s);
  const offActs = moActions(root, opts.onAction);
  const offNav = moNavWire(root, opts.onNavigate);
  const offReveal = moReveal(root);
  const form = $(".mmmoq__form");
  const liquid = moLiquid(form);
  const picks = {};
  root.querySelectorAll("[data-g]").forEach((b) => {
    if (b.getAttribute("aria-checked") === "true") picks[b.dataset.g] = b.dataset.v;
    b.addEventListener("click", () => {
      picks[b.dataset.g] = b.dataset.v;
      root.querySelectorAll(`[data-g="${b.dataset.g}"]`).forEach((x) => x.setAttribute("aria-checked", String(x === b)));
    });
  });
  const msg = $(".mmmoq__msg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const brief = { ...picks, name: String(fd.get("name") ?? "").trim(), email: String(fd.get("email") ?? "").trim(), message: String(fd.get("message") ?? "").trim() };
    msg.classList.remove("err");
    if (!brief.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email)) {
      msg.classList.add("err");
      msg.textContent = "Please add your name and a valid email.";
      return;
    }
    msg.textContent = `Thanks, ${brief.name.split(" ")[0]}. Expect a reply by ${new Date(Date.now() + 2 * 864e5).toLocaleDateString("en-GB", { weekday: "long" })}.`;
    form.reset();
    opts.onSend?.(brief);
  });
  return {
    destroy() {
      liquid.destroy();
      offActs();
      offNav();
      offReveal();
      root.remove();
    }
  };
}
function accentStyle(accent) {
  return { "--morrow-accent": accent, "--morrow-ink": inkFor(accent) };
}
function inkFor(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#04261a";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#04261a" : "#ffffff";
}
export {
  MORROW_PHOTOS,
  MO_MARK,
  accentStyle,
  createMorrowContact,
  moActions,
  moCanvas,
  moClamp,
  moCut,
  moEsc,
  moFooter,
  moHead,
  moIcon,
  moLiquid,
  moLoop,
  moNav,
  moNavWire,
  moPhoto,
  moPoint,
  moReduced,
  moReveal,
  moRgb,
  moRoot,
  moRound,
  moSection,
  moSiteNav,
  moSpring,
  moSweep,
  moTimers,
  moVar,
  morrowInjectCss
};
