/*!
 * Facet Filters · Motionmart · Seek pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Faceted search with live counts. Every option shows how many results it would leave, and those
 * counts roll as you filter; options that would leave nothing dim. The results grid re-flows on
 * springs as items leave and return, and a price range slider narrows it all. Real checkboxes and
 * a two-thumb range with arrow keys. Bring your own items. No dependencies.
 */
const CSS = `
.mmsea{width:640px;max-width:100%;padding:16px;display:grid;grid-template-columns:170px 1fr;gap:16px}
.mmsea__side{display:flex;flex-direction:column;gap:14px}
.mmsea__g b{display:block;margin-bottom:6px;font-size:12px;font-weight:500;color:var(--mmse-soft)}
.mmsea__g label{display:flex;align-items:center;gap:8px;height:28px;font-size:13px;cursor:pointer;transition:opacity .25s}
.mmsea__g label.is-zero{opacity:.35}
.mmsea__g input{width:16px;height:16px;accent-color:var(--mmse-a)}
.mmsea__g label span{flex:1}
.mmsea__g label em{font-style:normal;font:400 12px/1 var(--mmse-num);color:var(--mmse-soft);font-variant-numeric:tabular-nums}
.mmsea__range{position:relative;height:28px;touch-action:none}
.mmsea__range::before{content:"";position:absolute;left:0;right:0;top:13px;height:3px;border-radius:2px;background:var(--mmse-line)}
.mmsea__fill{position:absolute;top:13px;height:3px;border-radius:2px;background:var(--mmse-a)}
.mmsea__th{position:absolute;top:5px;width:18px;height:18px;margin-left:-9px;border:0;border-radius:50%;background:var(--mmse-text);box-shadow:0 0 0 3px var(--mmse-bg);cursor:grab;padding:0}
.mmsea__rv{display:flex;justify-content:space-between;font:400 12px/1 var(--mmse-num);color:var(--mmse-soft);font-variant-numeric:tabular-nums}
.mmsea__main{min-width:0}
.mmsea__top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;font-size:13px;color:var(--mmse-soft)}
.mmsea__top b{color:var(--mmse-text);font-weight:500;font-variant-numeric:tabular-nums}
.mmsea__grid{position:relative;min-height:112px;transition:height .45s cubic-bezier(.2,.9,.3,1)}
.mmsea__card{position:absolute;left:0;top:0;padding:8px;border-radius:12px;background:var(--mmse-field);box-shadow:inset 0 0 0 1px var(--mmse-line);will-change:transform,opacity}
.mmsea__card i{display:block;height:58px;border-radius:8px;margin-bottom:6px}
.mmsea__card b{display:block;font-size:12px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmsea__card span{font:400 11px/1.2 var(--mmse-num);color:var(--mmse-soft)}
@media (max-width:560px){.mmsea{grid-template-columns:1fr}}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmsea-css")) return;
  const s = document.createElement("style");
  s.id = "mmsea-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const COLORS = { Black: "#2b2b30", Sand: "#d8c3a0", Olive: "#7d8a4e", Blue: "#4a6fa8", Red: "#c4513f" };
const BRANDS = ["Northpeak", "Fieldwork", "Halden"];
const DEMO = Array.from({ length: 12 }, (_, i) => ({ name: ["Trail jacket", "Rain shell", "Fleece", "Down vest", "Wind jacket"][i % 5], price: 40 + i * 37 % 160, brand: BRANDS[i % 3], color: Object.keys(COLORS)[i * 2 % 5] }));
const SEEK_CSS = `
.mmse{--mmse-a:var(--seek-accent,#ffd84a);--mmse-ink:var(--seek-ink,#231b00);--mmse-bg:#131315;--mmse-field:#0c0c0e;--mmse-raise:#1d1d21;--mmse-text:#f1f1f3;--mmse-soft:#8c8c96;--mmse-line:rgb(241 241 243/.09);--mmse-num:'SF Pro Display','Segoe UI Variable Display','Segoe UI',Roboto,system-ui,sans-serif;
font:15px/1.45 var(--mm-font-body,system-ui,sans-serif);color:var(--mmse-text);-webkit-tap-highlight-color:transparent}
.mmse.is-light{--mmse-bg:#ffffff;--mmse-field:#f4f4f6;--mmse-raise:#ffffff;--mmse-text:#151519;--mmse-soft:#6b6b76;--mmse-line:rgb(21 21 25/.1)}
.mmse,.mmse *,.mmse *::before,.mmse *::after{box-sizing:border-box}
:where(.mmse) button,:where(.mmse) input{font:inherit;color:inherit}
.mmse-card{background:var(--mmse-bg);border-radius:22px;box-shadow:inset 0 0 0 1px var(--mmse-line),0 24px 60px -28px rgb(0 0 0/.6)}
.mmse-title{margin:0;font-size:17px;font-weight:500;letter-spacing:-.01em}
.mmse-input{display:flex;align-items:center;gap:10px;height:46px;padding:0 14px;border-radius:14px;background:var(--mmse-field);box-shadow:inset 0 0 0 1px var(--mmse-line);transition:box-shadow .2s}
.mmse-input:focus-within{box-shadow:inset 0 0 0 1.5px var(--mmse-a)}
.mmse-input svg{flex:none;color:var(--mmse-soft)}
.mmse-input input{flex:1;min-width:0;height:100%;border:0;background:none;outline:0;font-size:15px}
.mmse-input input::placeholder{color:var(--mmse-soft)}
.mmse mark{background:none;color:var(--mmse-text);font-weight:500;background-image:linear-gradient(var(--mmse-a),var(--mmse-a));background-repeat:no-repeat;background-position:0 100%;background-size:100% 2px;border-radius:1px}
.mmse kbd{display:inline-block;min-width:20px;padding:1px 6px;border-radius:6px;background:var(--mmse-raise);box-shadow:inset 0 0 0 1px var(--mmse-line),0 1px 0 var(--mmse-line);font:500 11px/16px var(--mmse-num);color:var(--mmse-soft);text-align:center}
.mmse button:focus-visible,.mmse [tabindex]:focus-visible{outline:2px solid var(--mmse-a);outline-offset:2px}
.mmse-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.mmse *{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`;
function seekInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmse-css")) return;
  const s = document.createElement("style");
  s.id = "mmse-css";
  s.textContent = SEEK_CSS;
  document.head.appendChild(s);
}
function seekSpring(s, to, k, c, dt) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
const seekReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function seekLoop(el, frame) {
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
  function tick(now) {
    if (!on) return;
    const dt = Math.max(0, Math.min((now - last) / 1e3, 1 / 30));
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
const seekEsc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const SEEK_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
function seekMatch(query, text, maxRuns = 99) {
  const q = query.trim().toLowerCase();
  if (!q) return { score: 0, ranges: [] };
  const t = text.toLowerCase();
  const sub = t.indexOf(q);
  if (sub >= 0) return { score: 100 - sub + (sub === 0 || /\W/.test(t[sub - 1] ?? " ") ? 30 : 0), ranges: [[sub, sub + q.length]] };
  const ranges = [];
  let ti = 0, score = 0, prev = -2;
  for (const ch of q) {
    if (ch === " ") continue;
    const at = t.indexOf(ch, ti);
    if (at < 0) return null;
    const start = at === 0 || /[\s\-_/.]/.test(t[at - 1]);
    score += start ? 8 : 1;
    if (at === prev + 1) {
      score += 5;
      ranges[ranges.length - 1][1] = at + 1;
    } else ranges.push([at, at + 1]);
    prev = at;
    ti = at + 1;
  }
  if (ranges.length > maxRuns) return null;
  return { score: score - ranges.length * 2, ranges };
}
function seekMark(text, ranges) {
  let out = "", i = 0;
  for (const [a, b] of ranges) {
    out += seekEsc(text.slice(i, a)) + `<mark>${seekEsc(text.slice(a, b))}</mark>`;
    i = b;
  }
  return out + seekEsc(text.slice(i));
}
function seekBox(el, root) {
  const rr = root.getBoundingClientRect(), r = el.getBoundingClientRect();
  const k = rr.width / root.offsetWidth || 1;
  return { x: (r.left - rr.left) / k, y: (r.top - rr.top) / k, w: r.width / k, h: r.height / k };
}
function seekType(input, text, onStep, every = 70) {
  let i = 0;
  const iv = setInterval(() => {
    input.value = text.slice(0, ++i);
    onStep();
    if (i >= text.length) clearInterval(iv);
  }, every);
  return () => clearInterval(iv);
}
function createFacetFilters(host, opts = {}) {
  seekInjectCss();
  injectCss();
  const items = opts.items?.length ? opts.items : DEMO;
  const brands = [...new Set(items.map((i) => i.brand))], colors = [...new Set(items.map((i) => i.color))];
  const lo = Math.min(...items.map((i) => i.price)), hi = Math.max(...items.map((i) => i.price));
  let range = [lo, hi];
  const pick = { brand: /* @__PURE__ */ new Set(), color: /* @__PURE__ */ new Set() };
  const root = document.createElement("div");
  root.className = `mmsea mmse mmse-card${opts.theme === "light" ? " is-light" : ""}`;
  const group = (k, title, vals) => `<fieldset class="mmsea__g" style="border:0;margin:0;padding:0"><b>${title}</b>${vals.map((v) => `<label data-k="${k}" data-v="${seekEsc(v)}"><input type="checkbox"><span>${seekEsc(v)}</span><em></em></label>`).join("")}</fieldset>`;
  root.innerHTML = `<aside class="mmsea__side">${group("brand", "Brand", brands)}${group("color", "Colour", colors)}<div class="mmsea__g"><b>Price</b><div class="mmsea__range"><span class="mmsea__fill"></span><button type="button" class="mmsea__th" role="slider" aria-label="Lowest price"></button><button type="button" class="mmsea__th" role="slider" aria-label="Highest price"></button></div><div class="mmsea__rv"><span></span><span></span></div></div></aside>
<div class="mmsea__main"><div class="mmsea__top"><span aria-live="polite"><b></b> jackets</span><span>Sorted by price</span></div><div class="mmsea__grid" role="list"></div></div>`;
  host.append(root);
  const labels = [...root.querySelectorAll(".mmsea__g label")];
  const rangeEl = root.querySelector(".mmsea__range");
  const fill = root.querySelector(".mmsea__fill");
  const [th0, th1] = [...root.querySelectorAll(".mmsea__th")];
  const [rv0, rv1] = [...root.querySelectorAll(".mmsea__rv span")];
  const total = root.querySelector(".mmsea__top b");
  const grid = root.querySelector(".mmsea__grid");
  const cards = items.map((it) => {
    const el = document.createElement("div");
    el.className = "mmsea__card";
    el.setAttribute("role", "listitem");
    el.innerHTML = `<i style="background:linear-gradient(150deg,${COLORS[it.color] ?? "#888"},color-mix(in srgb,${COLORS[it.color] ?? "#888"} 60%,#000))" aria-hidden="true"></i><b>${seekEsc(it.name)}</b><span>${seekEsc(it.brand)} \xB7 $${it.price}</span>`;
    grid.append(el);
    return { it, el, x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, o: 0, on: true, init: false };
  });
  const counts = new Map(labels.map((l) => [l, { x: 0, v: 0 }]));
  const passes = (it, skip) => (skip === "brand" || !pick.brand.size || pick.brand.has(it.brand)) && (skip === "color" || !pick.color.size || pick.color.has(it.color)) && it.price >= range[0] && it.price <= range[1];
  let user = false;
  const sync = () => {
    cards.forEach((c) => c.on = passes(c.it));
    labels.forEach((l) => {
      const k = l.dataset.k, v = l.dataset.v;
      const n = items.filter((it) => passes(it, k) && (k === "brand" ? it.brand === v : it.color === v)).length;
      l.dataset.n = String(n);
      l.classList.toggle("is-zero", n === 0);
      l.querySelector("input").checked = pick[k].has(v);
    });
    opts.onChange?.(cards.filter((c) => c.on).map((c) => c.it));
  };
  labels.forEach((l) => l.querySelector("input").addEventListener("change", (e) => {
    user = true;
    const k = l.dataset.k, v = l.dataset.v;
    e.target.checked ? pick[k].add(v) : pick[k].delete(v);
    sync();
  }));
  const pct = (p) => (p - lo) / (hi - lo);
  let drag = -1;
  [th0, th1].forEach((th, i) => {
    th.addEventListener("pointerdown", (e) => (user = true, drag = i, th.setPointerCapture(e.pointerId)));
    th.addEventListener("pointermove", (e) => {
      if (drag !== i) return;
      const r = rangeEl.getBoundingClientRect();
      const p = Math.round(lo + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (hi - lo));
      range = i ? [range[0], Math.max(range[0] + 10, p)] : [Math.min(range[1] - 10, p), range[1]];
      sync();
    });
    th.addEventListener("pointerup", () => drag = -1);
    th.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 5 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -5 : 0;
      if (!d) return;
      e.preventDefault();
      user = true;
      range = i ? [range[0], Math.max(range[0] + 10, Math.min(hi, range[1] + d))] : [Math.max(lo, Math.min(range[1] - 10, range[0] + d)), range[1]];
      sync();
    });
  });
  sync();
  const cnt = { x: items.length, v: 0 };
  let t = 0, ai = 0;
  const tick = (k, v) => (pick[k].has(v) ? pick[k].delete(v) : pick[k].add(v), sync());
  const plan = [[0.8, () => tick("brand", brands[0])], [1.8, () => tick("color", colors[0])], [2.8, () => tick("brand", brands[1])], [3.8, () => (range = [lo, Math.round((lo + hi) / 2)], sync())], [5, () => tick("color", colors[0])], [6, () => (pick.brand.clear(), pick.color.clear(), range = [lo, hi], sync())]];
  const stop = seekLoop(root, (dt) => {
    const still = seekReduced();
    if (opts.autoplay && !user) {
      t += dt;
      while (ai < plan.length && t >= plan[ai][0]) plan[ai++][1]();
      if (t > 7) t = 0, ai = 0;
    }
    const W = grid.clientWidth, cols = W > 380 ? 3 : 2, gap = 8, cw = (W - gap * (cols - 1)) / cols, ch = 104;
    const shown = cards.filter((c) => c.on).sort((a2, b2) => a2.it.price - b2.it.price);
    grid.style.height = `${Math.max(1, Math.ceil(shown.length / cols)) * (ch + gap) - gap}px`;
    shown.forEach((c, i) => {
      const tx = i % cols * (cw + gap), ty = Math.floor(i / cols) * (ch + gap);
      if (!c.init || still) c.x.x = tx, c.y.x = ty, c.init = true;
      else {
        seekSpring(c.x, tx, 220, 22, dt);
        seekSpring(c.y, ty, 220, 22, dt);
      }
    });
    cards.forEach((c) => {
      c.o = Math.max(0, Math.min(1, c.o + dt * (c.on ? 5 : -6)));
      c.el.style.width = `${cw}px`;
      c.el.style.transform = `translate(${c.x.x.toFixed(1)}px,${c.y.x.toFixed(1)}px) scale(${(0.9 + 0.1 * c.o).toFixed(3)})`;
      c.el.style.opacity = String(c.o);
      c.el.style.visibility = c.o < 0.01 ? "hidden" : "";
    });
    labels.forEach((l) => {
      const s = counts.get(l), n = Number(l.dataset.n);
      still ? s.x = n : seekSpring(s, n, 160, 22, dt);
      l.querySelector("em").textContent = String(Math.round(s.x));
    });
    still ? cnt.x = shown.length : seekSpring(cnt, shown.length, 160, 22, dt);
    total.textContent = String(Math.round(cnt.x));
    const a = pct(range[0]) * 100, b = pct(range[1]) * 100;
    th0.style.left = `${a}%`;
    th1.style.left = `${b}%`;
    fill.style.left = `${a}%`;
    fill.style.width = `${b - a}%`;
    rv0.textContent = `$${range[0]}`;
    rv1.textContent = `$${range[1]}`;
    th0.setAttribute("aria-valuenow", String(range[0]));
    th1.setAttribute("aria-valuenow", String(range[1]));
  });
  return {
    destroy() {
      stop();
      root.remove();
    }
  };
}
function accentStyle(accent) {
  return { "--seek-accent": accent, "--seek-ink": inkFor(accent) };
}
function inkFor(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#231b00";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#231b00" : "#ffffff";
}
export {
  SEEK_ICON,
  accentStyle,
  createFacetFilters,
  seekBox,
  seekEsc,
  seekLoop,
  seekMark,
  seekMatch,
  seekReduced,
  seekSpring,
  seekType
};
