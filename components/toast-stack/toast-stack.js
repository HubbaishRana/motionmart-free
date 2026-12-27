/*!
 * Toast Stack · Motionmart · Herald pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Toasts with weight. A new one drops onto the stack and lands with a small bounce, pushing the others back into a
 * neat pile; hover or focus fans the pile out; flick any toast sideways and it is thrown off with the speed you gave
 * it, turning as it falls, while the rest slide up to close the gap.
 * Framework-free: the React, Vue and HTML exports all wrap this one file. No dependencies.
 */
const W = 340, TOP = 34, GAP = 10;
const CSS = `
.mmhjt{width:${W}px;height:300px;max-width:100%}
.mmhjt > .mmhj-card{position:absolute;left:0;top:0;width:100%;touch-action:pan-y;cursor:grab;will-change:transform;transform-origin:50% 0}
.mmhjt > .mmhj-card:active{cursor:grabbing}
`;
const Hj_CSS = `
.mmhj,.mmhj *,.mmhj *::before,.mmhj *::after{box-sizing:border-box}
.mmhj{--mmhj-a:var(--herald-accent,#e6065d);--mmhj-ink:var(--herald-ink,#2a0010);
--mmhj-bg:#1b1c20;--mmhj-bg2:#24252b;--mmhj-line:rgb(255 255 255/.1);--mmhj-tx:#f1f1f3;--mmhj-soft:rgb(241 241 243/.6);
--mmhj-sh:rgb(0 0 0/.5);--mmhj-hi:rgb(255 255 255/.07);
position:relative;display:inline-block;vertical-align:middle;-webkit-tap-highlight-color:transparent;
font:500 14px/1.25 var(--mm-font-body,system-ui,sans-serif);color:var(--mmhj-tx);text-wrap:pretty}
.mmhj.mmhj--light{--mmhj-bg:#f4f4f6;--mmhj-bg2:#ffffff;--mmhj-line:rgb(20 20 30/.12);--mmhj-tx:#16161b;--mmhj-soft:rgb(22 22 27/.6);
--mmhj-sh:rgb(30 30 50/.2);--mmhj-hi:rgb(255 255 255/.85)}
:where(.mmhj) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;-webkit-user-select:none;user-select:none;touch-action:manipulation}
:where(.mmhj) button:disabled,:where(.mmhj) [aria-disabled="true"]{cursor:not-allowed}
.mmhj :focus-visible{outline:2px solid var(--mmhj-a);outline-offset:3px}
.mmhj [hidden]{display:none!important}
.mmhj-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmhj-num{font-family:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;font-variant-numeric:tabular-nums}
`;
function hjKit() {
  if (typeof document === "undefined" || document.getElementById("mmhj-css")) return;
  const s = document.createElement("style");
  s.id = "mmhj-css";
  s.textContent = Hj_CSS;
  document.head.appendChild(s);
}
function hjStyle(id, css) {
  if (typeof document === "undefined" || document.getElementById(id)) return;
  const s = document.createElement("style");
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
const hjReduced = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const hjClamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const hjLerp = (a, b, t) => a + (b - a) * t;
function hjEl(tag, cls = "", html = "") {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}
const hjUid = (p = "hj") => p + Math.random().toString(36).slice(2, 9);
const hjEsc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function hjPageLight(el) {
  for (let n = el.parentElement; n; n = n.parentElement) {
    const t = n.getAttribute("data-theme");
    if (t === "light") return true;
    if (t === "dark") return false;
    const m = /rgba?\(([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+))?/.exec(getComputedStyle(n).backgroundColor);
    if (m && (m[4] === void 0 || Number(m[4]) > 0.5)) return (0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3])) / 255 > 0.5;
  }
  return !window.matchMedia?.("(prefers-color-scheme: dark)").matches;
}
function hjTheme(root, mode, onChange) {
  const apply = (force = false) => {
    const light = mode === "light" ? true : mode === "dark" ? false : hjPageLight(root);
    const flip = root.classList.contains("mmhj--light") !== light;
    if (flip) root.classList.toggle("mmhj--light", light);
    if (flip || force) onChange?.(light);
  };
  apply();
  const raf = requestAnimationFrame(() => apply());
  const mo = new MutationObserver(() => apply(true));
  const near = root.parentElement?.closest("[data-theme]");
  for (const t of new Set([document.documentElement, document.body, near].filter(Boolean))) mo.observe(t, { attributes: true, attributeFilter: ["data-theme", "class", "style"] });
  return () => (cancelAnimationFrame(raf), mo.disconnect());
}
function hjSpring(x = 0, k = 180, c = 16, eps = 1e-3) {
  return {
    x,
    v: 0,
    t: x,
    k,
    c,
    step(dt) {
      for (let s = 0; s < dt; s += 1 / 240) {
        const h = Math.min(1 / 240, dt - s);
        this.v += (-(this.x - this.t) * this.k - this.v * this.c) * h;
        this.x += this.v * h;
      }
      const moving = Math.abs(this.x - this.t) > eps || Math.abs(this.v) > eps;
      if (!moving) this.x = this.t, this.v = 0;
      return moving;
    }
  };
}
function hjLoop(el, frame) {
  let raf = 0, last = 0, seen = true;
  const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting, seen && kick())) : null;
  io?.observe(el);
  function tick(now) {
    const dt = Math.max(0, Math.min((now - last) / 1e3, 1 / 30));
    last = now;
    raf = seen && frame(dt) ? requestAnimationFrame(tick) : 0;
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
function hjAuto(el, ms, fn) {
  if (!ms) return () => {
  };
  let seen = true, quiet = 0;
  const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => seen = !!e?.isIntersecting) : null;
  io?.observe(el);
  const hush = (e) => e.isTrusted && (quiet = performance.now() + (e.type === "pointermove" ? 2500 : 9e3));
  const evs = ["pointerdown", "keydown", "pointermove"];
  for (const t of evs) el.addEventListener(t, hush, true);
  const id = window.setInterval(() => seen && performance.now() > quiet && fn(), ms);
  return () => {
    clearInterval(id);
    io?.disconnect();
    for (const t of evs) el.removeEventListener(t, hush, true);
  };
}
function hjPt(el, e) {
  const r = el.getBoundingClientRect();
  const k = r.width / (el.offsetWidth || r.width || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k, k };
}
function hjRgb(el, css = "var(--mmhj-a)") {
  const probe = document.createElement("i");
  probe.style.cssText = `position:absolute;width:0;height:0;color:${css}`;
  el.appendChild(probe);
  const m = /(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/.exec(getComputedStyle(probe).color);
  probe.remove();
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [128, 128, 128];
}
const hjCss = (c, a = 1, k = 1) => `rgb(${Math.min(255, c[0] * k) | 0} ${Math.min(255, c[1] * k) | 0} ${Math.min(255, c[2] * k) | 0} / ${a})`;
function hjCanvas(cls) {
  const c = document.createElement("canvas");
  c.className = cls;
  const ctx = c.getContext("2d");
  let w = 0, h = 0;
  return {
    c,
    ctx,
    get w() {
      return w;
    },
    get h() {
      return h;
    },
    size(W2, H) {
      const d = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      if (W2 === w && H === h && c.width === Math.round(W2 * d)) return;
      w = W2, h = H;
      c.width = Math.round(W2 * d);
      c.height = Math.round(H * d);
      c.style.width = W2 + "px";
      c.style.height = H + "px";
      ctx.setTransform(d, 0, 0, d, 0, 0);
    },
    clear() {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.restore();
    }
  };
}
function accentStyle(accent) {
  return { "--herald-accent": accent, "--herald-ink": hjInk(accent) };
}
function hjInk(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#2a0010";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#2a0010" : "#ffffff";
}
const HJ_HW = `
.mmhj-card{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:start;gap:12px;padding:12px 10px 12px 14px;border-radius:14px;background:var(--mmhj-bg2);color:var(--mmhj-tx);
box-shadow:0 0 0 1px var(--mmhj-line),0 12px 28px -14px rgb(0 0 0/.65),0 2px 6px -3px rgb(0 0 0/.35)}
.mmhj.mmhj--light .mmhj-card{box-shadow:0 0 0 1px var(--mmhj-line),0 12px 28px -16px rgb(30 30 50/.35),0 2px 6px -4px rgb(30 30 50/.18)}
.mmhj-ic{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--mmhj-a) 16%,transparent);color:var(--mmhj-a)}
.mmhj.mmhj--light .mmhj-ic{color:color-mix(in srgb,var(--mmhj-a) 80%,#000)}
.mmhj-ic > svg{width:17px;height:17px}
.mmhj-tt{min-width:0}
.mmhj-tt > b{display:block;font-size:13.5px;font-weight:500;line-height:1.3}
.mmhj-tt > span{display:block;margin-top:2px;font-size:12.5px;line-height:1.4;color:var(--mmhj-soft)}
.mmhj-x{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:var(--mmhj-soft)}
.mmhj-x:hover{background:var(--mmhj-hi);color:var(--mmhj-tx)}
.mmhj-x > svg{width:12px;height:12px}
.mmhj-roll{display:inline-flex;overflow:hidden;height:1.2em;line-height:1.2em;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
.mmhj .mmhj-roll > span{display:block;height:1.2em;line-height:1.2em}
.mmhj .mmhj-roll > span > i{display:block;height:1.2em;font-style:normal;transition:transform .45s cubic-bezier(.3,1.3,.5,1)}
.mmhj-btn{height:32px;padding:0 12px;border-radius:9px;font-size:13px;background:color-mix(in srgb,var(--mmhj-a) 14%,transparent)}
.mmhj-btn--fill{background:var(--mmhj-a);color:var(--mmhj-ink)}
`;
function hjBase() {
  hjKit();
  hjStyle("mmhj-hw-css", HJ_HW);
}
function hjMount(host, o, cls, html) {
  hjBase();
  const root = hjEl("div", `mmhj ${cls}`, html);
  host.appendChild(root);
  const untheme = hjTheme(root, o.theme);
  return { root, untheme };
}
const HJ_X = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const HJ_ICON = {
  done: '<svg viewBox="0 0 17 17" aria-hidden="true"><path d="M3.5 9 7 12.2 13.5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chat: '<svg viewBox="0 0 17 17" aria-hidden="true"><path d="M3 4h11v7.4H7.6L4.6 14v-2.6H3z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  file: '<svg viewBox="0 0 17 17" aria-hidden="true"><path d="M4.5 2.5h5.2l3 3v9h-8.2zM9.5 2.5v3.2h3.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  alert: '<svg viewBox="0 0 17 17" aria-hidden="true"><path d="M8.5 2.5 15 14H2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8.5 7v3.2M8.5 12.2v.1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  bell: '<svg viewBox="0 0 17 17" aria-hidden="true"><path d="M4.2 12V8a4.3 4.3 0 0 1 8.6 0v4l1.2 1.4H3zM7 15h3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>'
};
function hjCard(n, close = "Dismiss") {
  return `<span class="mmhj-ic">${HJ_ICON[n.kind ?? "done"] ?? HJ_ICON.done}</span><span class="mmhj-tt"><b>${hjEsc(n.title)}</b>${n.text ? `<span>${hjEsc(n.text)}</span>` : ""}</span><button type="button" class="mmhj-x" aria-label="${hjEsc(close)}">${HJ_X}</button>`;
}
function hjPendulum(len = 1, damp = 1.6, g = 30) {
  const s = { a: 0, w: 0 };
  return {
    get a() {
      return s.a;
    },
    set a(v) {
      s.a = v;
    },
    get w() {
      return s.w;
    },
    set w(v) {
      s.w = v;
    },
    kick(w) {
      s.w += w;
    },
    step(dt, drive = 0) {
      for (let t = 0; t < dt; t += 1 / 240) {
        const h = Math.min(1 / 240, dt - t);
        s.w += (-(g / len) * Math.sin(s.a) - damp * s.w + drive) * h;
        s.a += s.w * h;
      }
      return Math.abs(s.a) > 2e-3 || Math.abs(s.w) > 0.01;
    }
  };
}
function hjRoll(el, n) {
  const s = String(Math.max(0, Math.round(n)));
  if (!el.classList.contains("mmhj-roll")) el.classList.add("mmhj-roll");
  el.setAttribute("aria-label", s);
  while (el.children.length < s.length) {
    const col = hjEl("span", "", Array.from({ length: 10 }, (_, d) => `<i>${d}</i>`).join(""));
    col.setAttribute("aria-hidden", "true");
    el.prepend(col);
  }
  while (el.children.length > s.length) el.firstElementChild.remove();
  [...el.children].forEach((col, i) => {
    const d = Number(s[i]);
    for (const it of col.children) it.style.transform = `translateY(${-d * 100}%)`;
  });
}
function hjBellSvg(cls = "") {
  const id = hjUid("hjb");
  return `<svg class="${cls}" viewBox="0 0 40 44" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:color-mix(in srgb,var(--mmhj-a) 60%,#000)"/><stop offset=".35" style="stop-color:color-mix(in srgb,var(--mmhj-a) 65%,#fff)"/><stop offset=".6" style="stop-color:var(--mmhj-a)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--mmhj-a) 55%,#000)"/></linearGradient></defs>
<g data-hj="clap"><path d="M20 6V33" stroke="#8f949c" stroke-width="1.4"/><circle cx="20" cy="35" r="3.4" fill="#c9ccd3" stroke="#6c7079" stroke-width=".8"/></g>
<g data-hj="body"><circle cx="20" cy="4" r="2.6" fill="none" stroke="#9aa0a8" stroke-width="1.6"/><path d="M20 6.5c-7 0-10.5 5.4-10.5 12.2v7.6c0 2.2-1.6 3.8-4 5.2h29c-2.4-1.4-4-3-4-5.2v-7.6C30.5 11.9 27 6.5 20 6.5z" fill="url(#${id})"/>
<path d="M4.5 31.5h31" stroke="color-mix(in srgb,var(--mmhj-a) 50%,#000)" stroke-width="1.6" stroke-linecap="round" style="stroke:color-mix(in srgb,var(--mmhj-a) 50%,#000)"/><path d="M13.6 13.5c1-2.3 2.8-3.6 4.8-3.9" fill="none" stroke="rgb(255 255 255/.55)" stroke-width="1.5" stroke-linecap="round"/></g></svg>`;
}
function hjBell(svg, onStrike) {
  const body = svg.querySelector('[data-hj="body"]'), clap = svg.querySelector('[data-hj="clap"]');
  const B = hjPendulum(1, 2.2, 42), C = hjPendulum(1.25, 0.9, 42);
  const LIM = 0.32;
  let shiver = 0;
  const draw = () => {
    const sh = shiver > 0 ? Math.sin(shiver * 90) * shiver * 0.035 : 0;
    body.setAttribute("transform", `rotate(${(B.a * 180 / Math.PI).toFixed(2)} 20 4) translate(20 20) scale(${(1 + sh).toFixed(4)}) translate(-20 -20)`);
    clap.setAttribute("transform", `rotate(${(C.a * 180 / Math.PI).toFixed(2)} 20 4)`);
  };
  return {
    ring(strength = 1) {
      if (hjReduced()) return;
      B.kick(9 * strength);
      C.kick(-3 * strength);
    },
    step(dt) {
      const a = B.step(dt), b = C.step(dt);
      const rel = C.a - B.a;
      if (Math.abs(rel) > LIM) {
        C.a = B.a + Math.sign(rel) * LIM;
        const w = C.w;
        C.w = B.w + (B.w - w) * 0.55;
        B.w += (w - B.w) * 0.25;
        if (Math.abs(w - B.w) > 1.2) shiver = 0.35, onStrike?.();
      }
      shiver = Math.max(0, shiver - dt);
      draw();
      return a || b || shiver > 0;
    },
    draw
  };
}
function createToastStack(host, opts = {}) {
  hjBase();
  if (!document.getElementById("mmhjt-css")) hjStyle("mmhjt-css", CSS);
  const { root, untheme } = hjMount(host, opts, "mmhjt", "");
  root.setAttribute("role", "region");
  root.setAttribute("aria-label", "Notifications");
  root.setAttribute("aria-live", "polite");
  const max = opts.max ?? 3;
  const list = [];
  let fan = false;
  const loop = hjLoop(root, (dt) => {
    let moving = false;
    const live = list.filter((t) => !t.fly);
    let yy = TOP;
    live.forEach((t, k) => {
      const rev = live.length - 1 - k, h = t.el.offsetHeight;
      if (fan) {
        t.y.t = yy;
        yy += h + GAP;
      } else t.y.t = TOP - Math.min(rev, 2) * 10;
      t.s.t = fan ? 1 : Math.pow(0.95, Math.min(rev, 3));
      t.o = rev >= max ? Math.max(0, t.o - dt * 4) : Math.min(1, t.o + dt * 5);
      t.el.style.zIndex = String(100 - rev);
      t.el.inert = !fan && rev > 0;
    });
    for (const t of [...list]) {
      if (t.fly) {
        t.fly.vy += 1500 * dt;
        t.x.x += t.fly.vx * dt;
        t.y.x += t.fly.vy * dt;
        t.r += t.fly.vr * dt;
        t.o = Math.max(0, t.o - dt * 2.2);
        if (t.o <= 0) {
          t.el.remove();
          list.splice(list.indexOf(t), 1);
          continue;
        }
        moving = true;
      } else {
        const a = t.y.step(dt), b = t.s.step(dt), c = t.x.step(dt);
        t.r += (t.x.x * 0.03 - t.r) * Math.min(1, dt * 12);
        moving || (moving = a || b || c || Math.abs(t.r) > 0.01 || t.o > 0 && t.o < 1);
      }
      t.el.style.transform = `translate(${t.x.x.toFixed(2)}px,${t.y.x.toFixed(2)}px) rotate(${t.r.toFixed(2)}deg) scale(${t.s.x.toFixed(4)})`;
      t.el.style.opacity = t.o.toFixed(3);
    }
    return moving;
  });
  const fling = (t, vx) => {
    if (t.fly) return;
    t.fly = { vx, vy: -180, vr: vx * 0.05 };
    opts.onDismiss?.(t.item);
    loop.kick();
  };
  const push = (item) => {
    const el = hjEl("div", "mmhj-card", hjCard(item));
    el.setAttribute("role", "status");
    root.appendChild(el);
    const t = { el, item, y: hjSpring(TOP - 70, 260, 15, 0.05), s: hjSpring(1, 300, 22), x: hjSpring(0, 260, 22, 0.05), r: 0, o: 0, fly: null };
    if (hjReduced()) t.y.x = TOP, t.o = 1;
    t.y.v = 200;
    list.push(t);
    el.querySelector(".mmhj-x").addEventListener("click", () => fling(t, 900));
    let d = null;
    el.addEventListener("pointerdown", (e) => {
      if (e.button || e.target.closest(".mmhj-x")) return;
      d = { x: hjPt(root, e).x, t: performance.now(), vx: 0, lx: hjPt(root, e).x };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!d) return;
      const x = hjPt(root, e).x, now = performance.now();
      d.vx = (x - d.lx) / Math.max(1, now - d.t) * 1e3;
      d.lx = x;
      d.t = now;
      t.x.t = t.x.x = x - d.x;
      loop.kick();
    });
    const end = () => {
      if (!d) return;
      const dx = t.x.x, vx = d.vx;
      d = null;
      if (Math.abs(dx) > 110 || Math.abs(vx) > 650) fling(t, (Math.sign(vx || dx) || 1) * Math.max(600, Math.abs(vx)));
      else t.x.t = 0, loop.kick();
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    loop.kick();
  };
  const dismiss = () => {
    const live = list.filter((t) => !t.fly);
    if (live.length) fling(live[live.length - 1], 900);
  };
  const setFan = (v) => {
    if (v === fan) return;
    fan = v;
    loop.kick();
  };
  root.addEventListener("pointerenter", () => setFan(true));
  root.addEventListener("pointerleave", () => setFan(false));
  root.addEventListener("focusin", () => setFan(true));
  root.addEventListener("focusout", (e) => !root.contains(e.relatedTarget) && setFan(false));
  const seed = opts.toasts ?? [
    { kind: "file", title: "Export finished", text: "Halden brief.pdf, 14 pages" },
    { kind: "chat", title: "Mira replied", text: "Looks good, ship it after lunch." },
    { kind: "done", title: "Invoice 2041 paid", text: "\xA31,280.00 from Orchard & Vale" }
  ];
  seed.forEach((s) => push(s));
  const more = [
    { kind: "alert", title: "Storage almost full", text: "9.4 of 10 GB used" },
    { kind: "chat", title: "Tom\xE1s mentioned you", text: "Can you check the March numbers?" },
    { kind: "done", title: "Backup complete", text: "2,318 files, 1.2 GB" }
  ];
  let step = 0;
  const stopAuto = hjAuto(root, opts.autoplay, () => {
    const s = step++ % 4;
    if (s === 3) setFan(false);
    else if (s === 2) setFan(true);
    else if (s === 1) dismiss();
    else push(more[(step >> 2) % more.length]);
  });
  return {
    push,
    dismiss,
    destroy() {
      stopAuto();
      loop.stop();
      untheme();
      root.remove();
    }
  };
}
export {
  HJ_ICON,
  HJ_X,
  accentStyle,
  createToastStack,
  hjAuto,
  hjBase,
  hjBell,
  hjBellSvg,
  hjCanvas,
  hjCard,
  hjClamp,
  hjCss,
  hjEl,
  hjEsc,
  hjInk,
  hjKit,
  hjLerp,
  hjLoop,
  hjMount,
  hjPageLight,
  hjPendulum,
  hjPt,
  hjReduced,
  hjRgb,
  hjRoll,
  hjSpring,
  hjStyle,
  hjTheme,
  hjUid
};
