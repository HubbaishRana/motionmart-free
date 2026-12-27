/*!
 * Gyroscope Loader · Motionmart · Interlude pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A toy gyroscope balanced on the tip of a steel tower. The rotor spins inside its cage while the whole
 * gyroscope leans and precesses around the tower with a slight nod (nutation), its shadow sweeping round
 * the floor. Every ring is a true 3D circle, drawn back to front. complete() slows the rotor and stands
 * the gyroscope upright. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */
const itKitCss = `
.mmit,.mmit *,.mmit *::before,.mmit *::after{box-sizing:border-box}
.mmit{--mmit-a:var(--interlude-accent,#e0c306);--mmit-ink:var(--interlude-ink,#241d00);--mmit-at:var(--mmit-a);--mmit-tx:#f1f1f3;--mmit-soft:rgb(241 241 243/.62);--mmit-line:rgb(255 255 255/.13);--mmit-surf:#1b1b1f;--mmit-surf2:#26262b;--mmit-sh:0 1px 2px rgb(0 0 0/.4),0 8px 24px -8px rgb(0 0 0/.6);
position:relative;display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;-webkit-tap-highlight-color:transparent;font:400 14px/1.35 var(--mm-font-body,system-ui,sans-serif);color:var(--mmit-tx);text-wrap:pretty}
.mmit.mmit--light{--mmit-at:color-mix(in srgb,var(--mmit-a) 68%,#000);--mmit-tx:#1c1c21;--mmit-soft:rgb(28 28 33/.62);--mmit-line:rgb(20 20 30/.13);--mmit-surf:#ffffff;--mmit-surf2:#f1f1f4;--mmit-sh:0 1px 2px rgb(20 20 30/.08),0 8px 24px -10px rgb(20 20 30/.22)}
:where(.mmit) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
:where(.mmit) input,:where(.mmit) textarea,:where(.mmit) select{font:inherit;color:inherit}
.mmit canvas{display:block}
.mmit :focus-visible{outline:2px solid var(--mmit-at);outline-offset:3px}
.mmit [hidden]{display:none!important}
.mmit-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmit-num{font-family:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;font-variant-numeric:tabular-nums}
.mmit{gap:8px}
.mmit-cap{display:inline-flex;align-items:center;gap:6px;min-height:18px;font-size:13px;color:var(--mmit-soft);transition:color .3s}
.mmit-cap > svg{width:13px;height:13px;flex:none;stroke:var(--mmit-at);opacity:0;transform:scale(.5);transition:opacity .25s,transform .45s cubic-bezier(.3,1.7,.5,1)}
.mmit-cap.is-done{color:var(--mmit-tx)}
.mmit-cap.is-done > svg{opacity:1;transform:none}
`;
function itKit() {
  if (typeof document === "undefined" || document.getElementById("mmit-css")) return;
  const s = document.createElement("style");
  s.id = "mmit-css";
  s.textContent = itKitCss;
  document.head.appendChild(s);
}
function itCss(id, css) {
  if (typeof document === "undefined" || document.getElementById(id)) return;
  const s = document.createElement("style");
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
const itReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function itRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => (s = Math.imul(s ^ s >>> 15, 2246822507) ^ Math.imul(s ^ s >>> 13, 3266489909), (s = (s ^ s >>> 16) >>> 0) / 4294967296);
}
function itEl(tag, cls = "", html = "") {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}
function itIsLight(el, dark) {
  if (dark !== void 0) return !dark;
  const t = el.closest("[data-theme]")?.getAttribute("data-theme");
  if (t) return t === "light";
  for (let n = el.parentElement; n; n = n.parentElement) {
    const m = /rgba?\(([\d.]+)\D+([\d.]+)\D+([\d.]+)(?:\D+([\d.]+))?/.exec(getComputedStyle(n).backgroundColor);
    if (m && (m[4] === void 0 || Number(m[4]) > 0.5)) return 0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3]) > 140;
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches;
}
function itTheme(root, dark, on) {
  const apply = () => {
    root.classList.toggle("mmit--light", itIsLight(root, dark));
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
function itRgb(el, css) {
  const probe = document.createElement("i");
  probe.style.cssText = `position:absolute;width:0;height:0;color:${css}`;
  el.appendChild(probe);
  const m = /(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/.exec(getComputedStyle(probe).color);
  probe.remove();
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [128, 128, 128];
}
function itCol(c, a = 1, k = 1) {
  const f = (v) => Math.round(k <= 1 ? v * k : v + (255 - v) * Math.min(1, k - 1));
  return `rgb(${f(c[0])} ${f(c[1])} ${f(c[2])} / ${a})`;
}
const itMix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const itClamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const itEase = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
function itSpring(s, target, dt, k = 170, c = 18) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - target) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - target) > 1e-3 || Math.abs(s.v) > 1e-3;
}
function itLoop(el, frame) {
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
function itAuto(el, ms, fn) {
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
function itCanvas(w, h) {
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
function itXY(el, e) {
  const r = el.getBoundingClientRect(), k = r.width / (el.offsetWidth || r.width) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
function itShadow(ctx, x, y, rx, ry, a) {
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
function itBall(ctx, x, y, r, c, gloss = 1) {
  const g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.02);
  g.addColorStop(0, itCol(c, 1, 1 + 0.75 * gloss));
  g.addColorStop(0.22, itCol(c, 1, 1.12));
  g.addColorStop(0.7, itCol(c, 1, 0.78));
  g.addColorStop(1, itCol(c, 1, 0.42));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
function itMetal(ctx, x0, y0, x1, y1, c) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, itCol(c, 1, 0.62));
  g.addColorStop(0.3, itCol(c, 1, 1.35));
  g.addColorStop(0.5, itCol(c, 1, 1.05));
  g.addColorStop(1, itCol(c, 1, 0.5));
  return g;
}
function accentStyle(accent) {
  return { "--interlude-accent": accent, "--interlude-ink": itInk(accent) };
}
function itInk(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#241d00";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#241d00" : "#ffffff";
}
function itLoader(host, opts, cls, w, h, draw, stillT = 1.3, onReset) {
  itKit();
  const size = opts.size ?? 1;
  const root = itEl("div", `mmit ${cls}`);
  root.setAttribute("role", "status");
  root.setAttribute("aria-live", "polite");
  const { c, ctx } = itCanvas(w * size, h * size);
  c.setAttribute("aria-hidden", "true");
  const cap = itEl("span", "mmit-cap", '<svg viewBox="0 0 16 16" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg><span></span>');
  const capText = cap.lastElementChild;
  if (opts.caption === false) cap.classList.add("mmit-sr");
  root.append(c, cap);
  host.appendChild(root);
  const reduced = itReduced();
  const s = { t: reduced ? stillT : 0, dt: 0, k: 0, done: false, light: false, A: [224, 195, 6], fg: [241, 241, 243], shadow: 0.5, still: reduced };
  let p = 0, idle = 0, acc = 0;
  const label = () => {
    capText.textContent = s.done ? opts.doneLabel ?? "Done" : opts.label ?? "Loading";
    cap.classList.toggle("is-done", s.done);
    root.setAttribute("aria-busy", String(!s.done));
  };
  const paint = () => {
    ctx.clearRect(0, 0, w * size, h * size);
    ctx.save();
    ctx.scale(size, size);
    draw(ctx, s);
    ctx.restore();
  };
  const readTheme = () => {
    s.light = root.classList.contains("mmit--light");
    s.A = itRgb(root, "var(--mmit-a)");
    s.fg = s.light ? [28, 28, 33] : [236, 236, 240];
    s.shadow = s.light ? 0.24 : 0.55;
  };
  const stopTheme = itTheme(root, opts.dark, () => (readTheme(), reduced && paint()));
  const loop = itLoop(root, (dt) => {
    s.dt = dt * (opts.speed ?? 1);
    s.t += s.dt;
    p = itClamp(p + (s.done ? dt : -dt) / 1.1);
    s.k = itEase(p);
    if ((acc += dt) > 1) acc = 0, s.A = itRgb(root, "var(--mmit-a)");
    paint();
    idle = s.done && p >= 1 ? idle + dt : 0;
    return idle < 3;
  });
  const api = {
    get isDone() {
      return s.done;
    },
    complete() {
      if (s.done) return;
      s.done = true;
      label();
      if (reduced) p = 1, s.k = 1, paint();
      else loop.kick();
      opts.onDone?.();
    },
    reset() {
      if (!s.done) return;
      s.done = false;
      idle = 0;
      onReset?.();
      label();
      if (reduced) p = 0, s.k = 0, paint();
      else loop.kick();
    },
    destroy() {
      stopAuto();
      loop.stop();
      stopTheme();
      root.remove();
    }
  };
  const stopAuto = itAuto(root, opts.autoplay, () => s.done ? api.reset() : api.complete());
  label();
  readTheme();
  paint();
  if (!reduced) loop.kick();
  else loop.stop();
  return api;
}
const itRx = (p, a) => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)];
const itRy = (p, a) => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)];
const itRz = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a), p[2]];
function itRaxis(p, u, a) {
  const c = Math.cos(a), s = Math.sin(a), d = (p[0] * u[0] + p[1] * u[1] + p[2] * u[2]) * (1 - c);
  return [p[0] * c + (u[1] * p[2] - u[2] * p[1]) * s + u[0] * d, p[1] * c + (u[2] * p[0] - u[0] * p[2]) * s + u[1] * d, p[2] * c + (u[0] * p[1] - u[1] * p[0]) * s + u[2] * d];
}
function itCam(cx, cy, yaw, pitch, dist = 420) {
  return (p) => {
    const q = itRx(itRy(p, yaw), pitch), f = dist / (dist + q[2]);
    return [cx + q[0] * f, cy + q[1] * f, q[2], f];
  };
}
const itSteel = (s) => s.light ? [150, 154, 162] : [128, 132, 142];
const itWood = () => [112, 66, 38];
function createGyroscopeLoader(host, opts = {}) {
  const lean = itClamp(opts.lean ?? 24, 0, 35) * Math.PI / 180;
  const R = 32, RR = 25, FLOOR = 56;
  const cam = itCam(85, 98, 0, 0.3, 480);
  let spin = 0;
  return itLoader(host, opts, "mmitgy", 170, 170, (ctx, s) => {
    spin += s.dt * 22 * (1 - 0.85 * s.k);
    const tilt = lean * (1 - s.k) + 0.035 * Math.sin(s.t * 7.5) * (1 - s.k);
    const phi = s.t * 1.5;
    const steel = itSteel(s);
    const W = (p) => itRy(itRz(p, tilt), phi);
    const C = W([0, -R, 0]);
    const sh = cam([C[0], FLOOR, C[2]]);
    itShadow(ctx, sh[0], sh[1], R * 1.15 * sh[3], R * 0.34 * sh[3], s.shadow * 0.85);
    const base = cam([0, FLOOR, 0]);
    itShadow(ctx, base[0], base[1], 18, 5, s.shadow);
    const top = cam([0, 0, 0]);
    ctx.fillStyle = itMetal(ctx, base[0] - 10, 0, base[0] + 10, 0, steel);
    ctx.beginPath();
    ctx.moveTo(top[0] - 2.2, top[1] + 2);
    ctx.lineTo(top[0] + 2.2, top[1] + 2);
    ctx.lineTo(base[0] + 7, base[1] - 7);
    ctx.lineTo(base[0] + 14, base[1] - 1);
    ctx.lineTo(base[0] - 14, base[1] - 1);
    ctx.lineTo(base[0] - 7, base[1] - 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = itCol(steel, 1, 0.5);
    ctx.beginPath();
    ctx.ellipse(base[0], base[1] - 1, 14, 3, 0, 0, Math.PI);
    ctx.fill();
    const segs = [];
    const ring = (pt, wdt, col, N = 56) => {
      for (let i = 0; i < N; i++) {
        const a0 = i / N * Math.PI * 2, a1 = (i + 1) / N * Math.PI * 2;
        const p = cam(W(pt(a0))), q = cam(W(pt(a1)));
        const z = (p[2] + q[2]) / 2;
        segs.push({
          z,
          draw: () => {
            ctx.strokeStyle = col(a0, z);
            ctx.lineWidth = wdt * p[3];
            ctx.beginPath();
            ctx.moveTo(p[0], p[1]);
            ctx.lineTo(q[0], q[1]);
            ctx.stroke();
          }
        });
      }
    };
    const shade = (z) => 1.18 - itClamp((z + R) / (2 * R), 0, 1) * 0.55;
    const cage = (_a, z) => itCol(steel, 1, shade(z));
    ring((a) => [R * Math.cos(a), -R + R * Math.sin(a), 0], 2.4, cage);
    ring((a) => [0, -R + R * Math.sin(a), R * Math.cos(a)], 2.4, cage);
    ring((a) => [R * Math.cos(a), -R, R * Math.sin(a)], 3, cage);
    ring((a) => [RR * Math.cos(a), -R, RR * Math.sin(a)], 4.2, (a, z) => itCol(s.A, 1, shade(z) * (0.85 + 0.35 * Math.max(0, Math.cos(a - 2.4)))));
    for (let k = 0; k < 3; k++) {
      for (let b = 0; b < 3; b++) {
        const ang = spin + k * Math.PI * 2 / 3 - b * 0.09;
        const p = cam(W([0, -R, 0])), q = cam(W([RR * Math.cos(ang), -R, RR * Math.sin(ang)]));
        segs.push({
          z: (p[2] + q[2]) / 2 + 0.01,
          draw: () => {
            ctx.strokeStyle = itCol(s.A, b ? 0.22 : 0.9, 0.7);
            ctx.lineWidth = 2.2 * p[3];
            ctx.beginPath();
            ctx.moveTo(p[0], p[1]);
            ctx.lineTo(q[0], q[1]);
            ctx.stroke();
          }
        });
      }
    }
    const disc = Array.from({ length: 40 }, (_, i) => cam(W([RR * Math.cos(i / 40 * Math.PI * 2), -R, RR * Math.sin(i / 40 * Math.PI * 2)])));
    segs.push({
      z: cam(C)[2] + 0.02,
      draw: () => {
        ctx.fillStyle = itCol(s.A, s.light ? 0.2 : 0.16, 0.8);
        ctx.beginPath();
        disc.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
        ctx.fill();
      }
    });
    for (let i = 0; i < 8; i++) {
      const p = cam(W([0, -i * (2 * R + 12) / 8, 0])), q = cam(W([0, -(i + 1) * (2 * R + 12) / 8, 0]));
      segs.push({
        z: (p[2] + q[2]) / 2,
        draw: () => {
          ctx.strokeStyle = itCol(steel, 1, 1.15);
          ctx.lineWidth = 2.6 * p[3];
          ctx.beginPath();
          ctx.moveTo(p[0], p[1]);
          ctx.lineTo(q[0], q[1]);
          ctx.stroke();
        }
      });
    }
    ctx.lineCap = "round";
    segs.sort((a, b) => b.z - a.z).forEach((g) => g.draw());
    const knob = cam(W([0, -2 * R - 12, 0]));
    itBall(ctx, knob[0], knob[1], 3.6 * knob[3], steel);
  });
}
export {
  accentStyle,
  createGyroscopeLoader,
  itAuto,
  itBall,
  itCam,
  itCanvas,
  itClamp,
  itCol,
  itCss,
  itEase,
  itEl,
  itInk,
  itIsLight,
  itKit,
  itLoader,
  itLoop,
  itMetal,
  itMix,
  itRand,
  itRaxis,
  itReduced,
  itRgb,
  itRx,
  itRy,
  itRz,
  itShadow,
  itSpring,
  itSteel,
  itTheme,
  itWood,
  itXY
};
