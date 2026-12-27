/*!
 * Morph Cursor · Motionmart · Caret pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A pointer that becomes the thing you point at. Off a control it is a small dot; over a button, a pill or
 * a card it springs into that element's exact shape and corner radius as a soft highlight behind it, and the
 * element leans a few pixels toward your hand. Keyboard focus moves it too. Wrap any area: give its controls
 * data-morph. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */
const CSS = `
.mmcamc{width:380px;max-width:100%;align-items:stretch}
.mmcamc__hl{position:absolute;left:0;top:0;z-index:0;pointer-events:none;background:var(--mmca-a);transition:background-color .2s}
.mmcamc__hl[data-on]{background:color-mix(in srgb,var(--mmca-a) 18%,transparent)}
.mmcamc__ui{position:relative;z-index:1;height:100%;display:flex;flex-direction:column;gap:14px;padding:18px}
.mmcamc__bar{display:flex;align-items:center;gap:6px}
.mmcamc__ic{width:38px;height:38px;border-radius:10px;display:grid;place-items:center;color:var(--mmca-tx)}
.mmcamc__ic > svg{width:18px;height:18px}
.mmcamc__sp{flex:1}
.mmcamc__pub{height:36px;padding:0 16px;border-radius:999px;background:var(--mmca-a);color:var(--mmca-ink);font-weight:500;font-size:13.5px}
.mmcamc__card{display:flex;flex-direction:column;gap:4px;padding:14px 16px;border-radius:14px;background:var(--mmca-surf2);box-shadow:inset 0 0 0 1px var(--mmca-line)}
.mmcamc__card > b{font-size:15px;font-weight:500}
.mmcamc__card > span{font-size:12.5px;color:var(--mmca-soft)}
.mmcamc__row{display:flex;gap:8px}
.mmcamc__chip{height:30px;padding:0 12px;border-radius:8px;font-size:12.5px;color:var(--mmca-soft);box-shadow:inset 0 0 0 1px var(--mmca-line)}
.mmcamc [data-morph]{transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
`;
const I = (d) => `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const DEMO = `<div class="mmcamc__bar"><button class="mmcamc__ic" type="button" data-morph aria-label="Bold">${I('<path d="M6 4h5a3 3 0 0 1 0 6H6zM6 10h6a3 3 0 0 1 0 6H6z"/>')}</button><button class="mmcamc__ic" type="button" data-morph aria-label="Link">${I('<path d="M8.5 11.5l3-3M7 9.5l-1.5 1.5a2.5 2.5 0 0 0 3.5 3.5L10.5 13M13 10.5l1.5-1.5a2.5 2.5 0 0 0-3.5-3.5L9.5 7"/>')}</button><button class="mmcamc__ic" type="button" data-morph aria-label="Image">${I('<rect x="3.5" y="4.5" width="13" height="11" rx="2"/><path d="M3.5 13l3.5-3.5 3 3 2-2 4.5 4"/>')}</button><span class="mmcamc__sp"></span><button class="mmcamc__pub" type="button" data-morph>Publish</button></div>
<div class="mmcamc__card" data-morph tabindex="0"><b>Spring launch notes</b><span>Draft, saved 2 minutes ago</span></div><div class="mmcamc__row"><button class="mmcamc__chip" type="button" data-morph>Preview</button><button class="mmcamc__chip" type="button" data-morph>Share draft</button></div>`;
const caKitCss = `
.mmca,.mmca *,.mmca *::before,.mmca *::after{box-sizing:border-box}
.mmca{--mmca-a:var(--caret-accent,#f54c00);--mmca-ink:var(--caret-ink,#ffffff);--mmca-at:var(--mmca-a);--mmca-tx:#f1f1f3;--mmca-soft:rgb(241 241 243/.62);--mmca-line:rgb(255 255 255/.13);--mmca-surf:#1b1b1f;--mmca-surf2:#26262b;--mmca-sh:0 1px 2px rgb(0 0 0/.4),0 8px 24px -8px rgb(0 0 0/.6);
position:relative;display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;-webkit-tap-highlight-color:transparent;font:400 14px/1.35 var(--mm-font-body,system-ui,sans-serif);color:var(--mmca-tx);text-wrap:pretty}
.mmca.mmca--light{--mmca-at:color-mix(in srgb,var(--mmca-a) 68%,#000);--mmca-tx:#1c1c21;--mmca-soft:rgb(28 28 33/.62);--mmca-line:rgb(20 20 30/.13);--mmca-surf:#ffffff;--mmca-surf2:#f1f1f4;--mmca-sh:0 1px 2px rgb(20 20 30/.08),0 8px 24px -10px rgb(20 20 30/.22)}
:where(.mmca) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
:where(.mmca) input,:where(.mmca) textarea,:where(.mmca) select{font:inherit;color:inherit}
.mmca canvas{display:block}
.mmca :focus-visible{outline:2px solid var(--mmca-at);outline-offset:3px}
.mmca [hidden]{display:none!important}
.mmca-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmca-num{font-family:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;font-variant-numeric:tabular-nums}
.mmca-area{position:relative;overflow:hidden;border-radius:16px;background:var(--mmca-surf);box-shadow:inset 0 0 0 1px var(--mmca-line);touch-action:none}
.mmca-area[data-fine],.mmca-area[data-fine] *{cursor:none!important}
.mmca-cur{position:absolute;left:0;top:0;z-index:30;pointer-events:none;will-change:transform}
.mmca-dot{position:absolute;left:0;top:0;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--mmca-a);box-shadow:0 0 0 2px var(--mmca-surf)}
`;
function caKit() {
  if (typeof document === "undefined" || document.getElementById("mmca-css")) return;
  const s = document.createElement("style");
  s.id = "mmca-css";
  s.textContent = caKitCss;
  document.head.appendChild(s);
}
function caCss(id, css) {
  if (typeof document === "undefined" || document.getElementById(id)) return;
  const s = document.createElement("style");
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
const caReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function caRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => (s = Math.imul(s ^ s >>> 15, 2246822507) ^ Math.imul(s ^ s >>> 13, 3266489909), (s = (s ^ s >>> 16) >>> 0) / 4294967296);
}
function caEl(tag, cls = "", html = "") {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}
function caIsLight(el, dark) {
  if (dark !== void 0) return !dark;
  const t = el.closest("[data-theme]")?.getAttribute("data-theme");
  if (t) return t === "light";
  for (let n = el.parentElement; n; n = n.parentElement) {
    const m = /rgba?\(([\d.]+)\D+([\d.]+)\D+([\d.]+)(?:\D+([\d.]+))?/.exec(getComputedStyle(n).backgroundColor);
    if (m && (m[4] === void 0 || Number(m[4]) > 0.5)) return 0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3]) > 140;
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches;
}
function caTheme(root, dark, on) {
  const apply = () => {
    root.classList.toggle("mmca--light", caIsLight(root, dark));
    on();
  };
  const mo = new MutationObserver(apply);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class", "style"] });
  const near = root.parentElement?.closest("[data-theme]");
  if (near) mo.observe(near, { attributes: true, attributeFilter: ["data-theme", "style", "class"] });
  if (root.parentElement) mo.observe(root.parentElement, { attributes: true, attributeFilter: ["style", "class"] });
  apply();
  return () => mo.disconnect();
}
function caRgb(el, css) {
  const probe = document.createElement("i");
  probe.style.cssText = `position:absolute;width:0;height:0;color:${css}`;
  el.appendChild(probe);
  const m = /(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/.exec(getComputedStyle(probe).color);
  probe.remove();
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [128, 128, 128];
}
function caCol(c, a = 1, k = 1) {
  const f = (v) => Math.round(k <= 1 ? v * k : v + (255 - v) * Math.min(1, k - 1));
  return `rgb(${f(c[0])} ${f(c[1])} ${f(c[2])} / ${a})`;
}
const caMix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const caClamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const caEase = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
function caSpring(s, target, dt, k = 170, c = 18) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - target) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - target) > 1e-3 || Math.abs(s.v) > 1e-3;
}
function caLoop(el, frame) {
  let raf = 0, last = 0, seen = true;
  const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting, seen && kick())) : null;
  io?.observe(el);
  function tick(now) {
    const dt = Math.max(0, Math.min((now - last) / 1e3, 1 / 30));
    last = now;
    raf = seen && frame(dt, now) ? requestAnimationFrame(tick) : 0;
  }
  function kick() {
    if (raf || !seen) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return {
    kick,
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
      io?.disconnect();
    }
  };
}
function caAuto(el, ms, fn) {
  if (!ms) return () => {
  };
  let seen = true, n = 0;
  const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => seen = !!e?.isIntersecting) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && fn(n++), ms);
  const stop = () => (clearInterval(t), io?.disconnect(), el.removeEventListener("pointerdown", user, true), el.removeEventListener("keydown", user, true));
  const user = (e) => e.isTrusted && stop();
  el.addEventListener("pointerdown", user, true);
  el.addEventListener("keydown", user, true);
  return stop;
}
function caCanvas(w, h) {
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d");
  const size = (nw, nh) => {
    const d = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(nw * d);
    c.height = Math.round(nh * d);
    c.style.width = nw + "px";
    c.style.height = nh + "px";
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  size(w, h);
  return { c, ctx, size };
}
function caXY(el, e) {
  const r = el.getBoundingClientRect(), k = r.width / (el.offsetWidth || r.width) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
function caShadow(ctx, x, y, rx, ry, a) {
  if (rx <= 0 || ry <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgb(0 0 0 / ${a})`);
  g.addColorStop(0.55, `rgb(0 0 0 / ${a * 0.45})`);
  g.addColorStop(1, "rgb(0 0 0 / 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
function caBall(ctx, x, y, r, c, gloss = 1) {
  const g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.02);
  g.addColorStop(0, caCol(c, 1, 1 + 0.75 * gloss));
  g.addColorStop(0.22, caCol(c, 1, 1.12));
  g.addColorStop(0.7, caCol(c, 1, 0.78));
  g.addColorStop(1, caCol(c, 1, 0.42));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
function caMetal(ctx, x0, y0, x1, y1, c) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, caCol(c, 1, 0.62));
  g.addColorStop(0.3, caCol(c, 1, 1.35));
  g.addColorStop(0.5, caCol(c, 1, 1.05));
  g.addColorStop(1, caCol(c, 1, 0.5));
  return g;
}
function accentStyle(accent) {
  return { "--caret-accent": accent, "--caret-ink": caInk(accent) };
}
function caInk(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#ffffff";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#ffffff" : "#ffffff";
}
function caBox(area, el) {
  const ar = area.getBoundingClientRect(), r = el.getBoundingClientRect(), k = ar.width / (area.offsetWidth || ar.width) || 1;
  return { x: (r.left - ar.left) / k, y: (r.top - ar.top) / k, w: r.width / k, h: r.height / k };
}
function caArea(area, o = {}) {
  area.classList.add("mmca-area");
  const fine = typeof matchMedia !== "undefined" && matchMedia("(pointer: fine)").matches;
  if (o.hide !== false && fine) area.setAttribute("data-fine", "");
  const p = { x: -60, y: -60, vx: 0, vy: 0, inside: false, down: false, real: false };
  const subs = /* @__PURE__ */ new Set();
  const emit = () => subs.forEach((f) => f());
  let last = performance.now();
  const put = (x, y) => {
    const now = performance.now(), dt = Math.max(8, now - last);
    p.vx = (x - p.x) / dt * 1e3;
    p.vy = (y - p.y) / dt * 1e3;
    p.x = x;
    p.y = y;
    last = now;
  };
  const targets = () => o.targets ? [...area.querySelectorAll(o.targets)] : [];
  const hit = () => {
    if (!p.inside) return null;
    for (const el of targets()) {
      const b = caBox(area, el);
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) return el;
    }
    return null;
  };
  const real = (e) => {
    if (!p.real) p.real = true, stopDemo();
    const { x, y } = caXY(area, e);
    put(x, y);
    p.inside = true;
    emit();
  };
  const onDown = (e) => (real(e), p.down = true, emit());
  const onUp = () => (p.down = false, emit());
  const onLeave = () => (p.inside = false, p.down = false, emit());
  area.addEventListener("pointermove", real);
  area.addEventListener("pointerdown", onDown);
  area.addEventListener("pointerup", onUp);
  area.addEventListener("pointerleave", onLeave);
  const onFocus = (e) => {
    const t = e.target.closest?.(o.targets ?? "#none");
    if (!t || !area.contains(t)) return;
    const b = caBox(area, t);
    put(b.x + b.w / 2, b.y + b.h / 2);
    p.inside = true;
    emit();
  };
  area.addEventListener("focusin", onFocus);
  let demoRaf = 0, demoT = 0, step = 0;
  const stopDemo = () => (cancelAnimationFrame(demoRaf), clearTimeout(demoT), demoRaf = 0);
  const tour = () => {
    const ts = targets();
    if (!ts.length || p.real) return;
    const t = ts[step++ % ts.length], b = caBox(area, t);
    const x0 = p.inside ? p.x : area.offsetWidth * 0.5, y0 = p.inside ? p.y : area.offsetHeight + 10;
    const x1 = b.x + b.w * (0.35 + step * 37 % 30 / 100), y1 = b.y + b.h * (0.4 + step * 53 % 20 / 100);
    const cx = (x0 + x1) / 2 + (y1 - y0) * 0.25, cy = (y0 + y1) / 2 - (x1 - x0) * 0.25;
    const t0 = performance.now(), dur = 650 + Math.hypot(x1 - x0, y1 - y0) * 0.6;
    p.inside = true;
    const tick = (now) => {
      const u = Math.min(1, (now - t0) / dur), e = u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2, m = 1 - e;
      put(m * m * x0 + 2 * m * e * cx + e * e * x1, m * m * y0 + 2 * m * e * cy + e * e * y1);
      emit();
      if (u < 1) demoRaf = requestAnimationFrame(tick);
      else if (o.press) {
        p.down = true;
        emit();
        demoT = window.setTimeout(() => (p.down = false, emit()), 260);
      }
    };
    demoRaf = requestAnimationFrame(tick);
  };
  const stopAuto = caAuto(area, o.autoplay, tour);
  if (o.autoplay) demoT = window.setTimeout(tour, 300);
  return {
    p,
    hit,
    fine,
    on(f) {
      subs.add(f);
      return () => subs.delete(f);
    },
    /** Move the pointer yourself (in area px). */
    move(x, y, down = p.down) {
      put(x, y);
      p.inside = true;
      p.down = down;
      emit();
    },
    destroy() {
      stopDemo();
      stopAuto();
      area.removeEventListener("pointermove", real);
      area.removeEventListener("pointerdown", onDown);
      area.removeEventListener("pointerup", onUp);
      area.removeEventListener("pointerleave", onLeave);
      area.removeEventListener("focusin", onFocus);
    }
  };
}
const caV = (x = 0, y = 0) => ({ x: { x, v: 0 }, y: { x: y, v: 0 } });
const caEsc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function createMorphCursor(host, opts = {}) {
  caKit();
  caCss("mmcamc-css", CSS);
  const root = caEl("div", "mmca mmcamc");
  const area = caEl("div", "", `<span class="mmcamc__hl" aria-hidden="true"></span><div class="mmcamc__ui">${opts.html ?? DEMO}</div>`);
  area.style.height = `${opts.height ?? 240}px`;
  root.appendChild(area);
  host.appendChild(root);
  const hl = area.querySelector(".mmcamc__hl");
  const eng = caArea(area, { targets: "[data-morph]", autoplay: opts.autoplay, press: true });
  const s = { x: { x: -40, v: 0 }, y: { x: -40, v: 0 }, w: { x: 12, v: 0 }, h: { x: 12, v: 0 }, r: { x: 6, v: 0 }, o: { x: 0, v: 0 } };
  let cur = null;
  const lean = (el, dx = 0, dy = 0) => el && (el.style.transform = dx || dy ? `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)` : "");
  const loop = caLoop(area, (dt) => {
    const t = eng.hit(), p = eng.p;
    if (t !== cur) lean(cur), cur = t;
    let tx = p.x - 6, ty = p.y - 6, tw = 12, th = 12, tr = 6;
    if (t) {
      const b = caBox(area, t), cs = getComputedStyle(t), rad = parseFloat(cs.borderTopLeftRadius) || 0;
      const ox = (p.x - (b.x + b.w / 2)) / b.w, oy = (p.y - (b.y + b.h / 2)) / b.h;
      lean(t, ox * 4, oy * 3);
      tx = b.x - 4 + ox * 7;
      ty = b.y - 4 + oy * 5;
      tw = b.w + 8;
      th = b.h + 8;
      tr = Math.min(rad + 4, th / 2);
    }
    const press = p.down ? 0.94 : 1;
    let m = false;
    for (const [k, v, st] of [["x", tx, 300], ["y", ty, 300], ["w", tw * press, 260], ["h", th * press, 260], ["r", tr, 260], ["o", p.inside ? 1 : 0, 200]]) m = caSpring(s[k], v, dt, st, 26) || m;
    if (caReduced()) for (const [k, v] of [["x", tx], ["y", ty], ["w", tw], ["h", th], ["r", tr]]) s[k].x = v, s[k].v = 0;
    const dw = s.w.x - tw * press, dh = s.h.x - th * press;
    hl.style.transform = `translate(${(s.x.x - dw / 2).toFixed(2)}px,${(s.y.x - dh / 2).toFixed(2)}px)`;
    hl.style.width = `${s.w.x.toFixed(2)}px`;
    hl.style.height = `${s.h.x.toFixed(2)}px`;
    hl.style.borderRadius = `${s.r.x.toFixed(2)}px`;
    hl.style.opacity = String(caClamp(s.o.x));
    hl.toggleAttribute("data-on", !!t);
    return m || p.inside;
  });
  const off = eng.on(() => loop.kick());
  const stopTheme = caTheme(root, opts.dark, () => {
  });
  return {
    area,
    destroy() {
      off();
      eng.destroy();
      loop.stop();
      stopTheme();
      root.remove();
    }
  };
}
export {
  accentStyle,
  caArea,
  caAuto,
  caBall,
  caBox,
  caCanvas,
  caClamp,
  caCol,
  caCss,
  caEase,
  caEl,
  caEsc,
  caInk,
  caIsLight,
  caKit,
  caLoop,
  caMetal,
  caMix,
  caRand,
  caReduced,
  caRgb,
  caShadow,
  caSpring,
  caTheme,
  caV,
  caXY,
  createMorphCursor
};
