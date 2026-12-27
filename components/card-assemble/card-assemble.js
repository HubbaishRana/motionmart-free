/*!
 * Card Assemble · Motionmart · Scaffold pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * An article card whose skeleton assembles into it. The cover block grows to the cover, the title and excerpt bars
 * land on the real wrapped lines, the avatar circle, name and button take their places, then each bar wipes off
 * to reveal what is underneath. Nothing fades in from nowhere. No dependencies.
 */
const CSS = `
.mmzeca .mmze-card{width:300px}
.mmzeca__cv{height:150px;background:radial-gradient(circle at 74% 34%,#f3f3f5 0 13%,transparent 13.5%),linear-gradient(170deg,transparent 58%,color-mix(in srgb,var(--mmze-a),#000 55%) 58.5%),linear-gradient(195deg,transparent 64%,color-mix(in srgb,var(--mmze-a),#000 30%) 64.5%),linear-gradient(#2c3550,#5a4a78 70%,color-mix(in srgb,var(--mmze-a),#fff 20%))}
.mmzeca__bd{padding:16px 18px 18px}
.mmzeca__t{font-size:17px;font-weight:500;line-height:1.3;margin:0 0 6px}
.mmzeca__x{margin:0 0 16px;color:var(--mmze-soft);font-size:13.5px}
.mmzeca__ft{display:flex;align-items:center;gap:10px}
.mmzeca__av{width:32px;height:32px;border-radius:50%;flex:none;display:grid;place-items:center;font-size:12px;font-weight:500;color:var(--mmze-ink);background:linear-gradient(135deg,var(--mmze-a),color-mix(in srgb,var(--mmze-a),#000 40%))}
.mmzeca__who{display:flex;flex-direction:column;line-height:1.3;min-width:0}
.mmzeca__who b{font-weight:500;font-size:13px}
.mmzeca__who span{font-size:12px;color:var(--mmze-soft)}
.mmzeca__btn{margin-left:auto;height:32px;padding:0 14px;border-radius:9px;background:var(--mmze-a);color:var(--mmze-ink);font-weight:500;font-size:13px}
.mmzeca__sk .mmzeca__bd{display:flex;flex-direction:column}
.mmzeca__sk .mmzeca__ft{display:flex}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmzeca-css"))
    return;
  const s = document.createElement("style");
  s.id = "mmzeca-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const SCAFFOLD_CSS = `
.mmze,.mmze *,.mmze *::before,.mmze *::after{box-sizing:border-box}
.mmze{--mmze-a:var(--scaffold-accent,#c084fc);--mmze-ink:var(--scaffold-ink,#22093a);--mmze-tx:#f1f1f3;--mmze-soft:rgb(241 241 243/.6);--mmze-line:rgb(255 255 255/.1);--mmze-card:#17181c;--mmze-card2:#202227;--mmze-sk:#2a2c32;--mmze-sk2:#34363d;--mmze-sh:0 0 0;
position:relative;display:inline-block;vertical-align:middle;font:400 14px/1.45 var(--mm-font-body,system-ui,sans-serif);color:var(--mmze-tx);text-wrap:pretty;text-align:left}
:where([data-theme=light]) .mmze,.mmze.mmze--light{--mmze-tx:#18191c;--mmze-soft:rgb(24 25 28/.58);--mmze-line:rgb(20 20 30/.1);--mmze-card:#ffffff;--mmze-card2:#f3f4f6;--mmze-sk:#e9eaee;--mmze-sk2:#f3f4f7;--mmze-sh:30 32 45}
.mmze.mmze--dark{--mmze-tx:#f1f1f3;--mmze-soft:rgb(241 241 243/.6);--mmze-line:rgb(255 255 255/.1);--mmze-card:#17181c;--mmze-card2:#202227;--mmze-sk:#2a2c32;--mmze-sk2:#34363d;--mmze-sh:0 0 0}
:where(.mmze) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmze :focus-visible{outline:2px solid var(--mmze-a);outline-offset:2px}
.mmze-card{position:relative;border-radius:16px;background:var(--mmze-card);box-shadow:0 0 0 1px var(--mmze-line),0 18px 36px -20px rgb(var(--mmze-sh)/.5);overflow:hidden}
.mmze-stack{display:grid}
.mmze-stack > *{grid-area:1/1;min-width:0}
.mmze-skel{position:relative;overflow:hidden}
.mmze-skel::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgb(255 255 255/.06) 50%,transparent 70%);transform:translateX(-100%);animation:mmze-sh 1.6s ease-in-out infinite}
:where([data-theme=light]) .mmze-skel::after,.mmze--light .mmze-skel::after{background:linear-gradient(100deg,transparent 30%,rgb(255 255 255/.7) 50%,transparent 70%)}
@keyframes mmze-sh{to{transform:translateX(100%)}}
.mmze-b{display:block;background:var(--mmze-sk);border-radius:6px}
.mmze-ov{position:absolute;inset:0;pointer-events:none;z-index:2}
.mmze-bar{position:absolute;left:0;top:0;transform-origin:0 0;background:var(--mmze-sk);border-radius:6px;will-change:transform}
.mmze-bar.is-wipe{background:linear-gradient(90deg,var(--mmze-a) 0 3px,var(--mmze-sk) 3px)}
.mmze .mmze-real:not(.is-on){opacity:0}
.mmze-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.mmze-skel::after{animation:none}}
`;
function scaffoldInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmze-css"))
    return;
  const s = document.createElement("style");
  s.id = "mmze-css";
  s.textContent = SCAFFOLD_CSS;
  document.head.appendChild(s);
}
const zeReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function zeEl(tag, cls = "", attrs = {}, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== void 0) e.textContent = text;
  return e;
}
function zeRoot(host, cls, theme) {
  scaffoldInjectCss();
  const r = zeEl("div", `mmze ${cls}${theme ? ` mmze--${theme}` : ""}`);
  host.appendChild(r);
  return r;
}
function zeBar(w, h = 12, r = 6, extra = "") {
  const b = zeEl("i", "mmze-b");
  b.style.cssText = `width:${typeof w === "number" ? w + "px" : w};height:${h}px;border-radius:${r}px;${extra}`;
  return b;
}
function rel(r, base, k) {
  return {
    x: (r.left - base.left) / k,
    y: (r.top - base.top) / k,
    w: r.width / k,
    h: r.height / k
  };
}
function zeLines(el, base) {
  const b = base.getBoundingClientRect(), k = b.width / (base.offsetWidth || b.width || 1);
  const range = document.createRange();
  range.selectNodeContents(el);
  const out = [];
  for (const r of Array.from(range.getClientRects())) {
    if (r.width < 1) continue;
    const q = rel(r, b, k), last = out[out.length - 1];
    if (last && Math.abs(last.y - q.y) < 3) {
      const x1 = Math.max(last.x + last.w, q.x + q.w);
      last.x = Math.min(last.x, q.x);
      last.w = x1 - last.x;
      last.h = Math.max(last.h, q.h);
    } else out.push(q);
  }
  return out.map((r) => ({
    x: r.x - 1,
    y: r.y + r.h * 0.12,
    w: r.w + 2,
    h: r.h * 0.76
  }));
}
function zeBox(el, base) {
  const b = base.getBoundingClientRect(), k = b.width / (base.offsetWidth || b.width || 1);
  return rel(el.getBoundingClientRect(), b, k);
}
function zeBuild(base, skelLayer, pieces, opts = {}) {
  const ov = zeEl("div", "mmze-ov");
  base.append(ov);
  const step = opts.step ?? 70;
  const reduced = zeReduced();
  const jobs = [];
  const bb = base.getBoundingClientRect(), k = bb.width / (base.offsetWidth || bb.width || 1);
  pieces.forEach((pc, i) => {
    const src = pc.skel.map((s) => rel(s.getBoundingClientRect(), bb, k));
    const dst = pc.mode === "text" ? zeLines(pc.real, base) : [zeBox(pc.real, base)];
    const n = Math.max(src.length, dst.length);
    const t0 = (opts.order?.[i] ?? i) * step;
    let arrived = 0;
    for (let j = 0; j < n; j++) {
      const a = src[Math.min(j, src.length - 1)] ?? dst[0], d = dst[Math.min(j, dst.length - 1)];
      const bar = zeEl("i", "mmze-bar");
      bar.style.width = `${a.w}px`;
      bar.style.height = `${a.h}px`;
      bar.style.borderRadius = pc.mode === "box" ? `${pc.radius ?? 8}px` : "6px";
      ov.append(bar);
      const from = `translate(${a.x}px,${a.y}px) scale(1,1)`;
      const to = `translate(${d.x}px,${d.y}px) scale(${d.w / (a.w || 1)},${d.h / (a.h || 1)})`;
      if (reduced) {
        bar.remove();
        continue;
      }
      const delay = t0 + j * 38;
      const mv = bar.animate([{ transform: from }, { transform: to }], {
        duration: 520,
        delay,
        easing: "cubic-bezier(.3,1.22,.45,1)",
        fill: "both"
      });
      jobs.push(
        mv.finished.then(() => {
          if (++arrived >= n) pc.real.classList.add("is-on");
          bar.classList.add("is-wipe");
          const out = pc.mode === "text" ? bar.animate(
            [
              { transform: to },
              {
                transform: `translate(${d.x + d.w}px,${d.y}px) scale(0,${d.h / (a.h || 1)})`
              }
            ],
            {
              duration: 360,
              delay: 60 + j * 34,
              easing: "cubic-bezier(.65,0,.35,1)",
              fill: "forwards"
            }
          ) : bar.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 300,
            delay: 60,
            easing: "ease-out",
            fill: "forwards"
          });
          return out.finished.then(() => bar.remove());
        })
      );
    }
  });
  skelLayer.style.visibility = "hidden";
  if (reduced) pieces.forEach((p) => p.real.classList.add("is-on"));
  return Promise.all(jobs).then(() => ov.remove());
}
function zeReset(base, skelLayer, pieces) {
  base.querySelectorAll(":scope > .mmze-ov").forEach((o) => o.remove());
  pieces.forEach((p) => p.real.classList.remove("is-on"));
  skelLayer.style.visibility = "";
}
const zeReal = (el) => (el.classList.add("mmze-real"), el);
function zeAutoplay(el, ms, fn) {
  if (!ms) return () => {
  };
  let seen = true;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => seen = !!e?.isIntersecting) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && fn(), ms);
  return () => (clearInterval(t), io?.disconnect());
}
function zeController(root, base, skel, pieces, o) {
  const sr = zeEl("span", "mmze-sr", { role: "status" });
  root.append(sr);
  skel.setAttribute("aria-hidden", "true");
  let loading = true, busy = false, t = 0;
  const done = () => {
    if (!loading || busy) return;
    loading = false;
    busy = true;
    base.setAttribute("aria-busy", "false");
    sr.textContent = `${o.label ?? "Content"} loaded`;
    zeBuild(base, skel, pieces(), { step: o.step, order: o.order?.() }).then(
      () => (busy = false, o.onLoaded?.())
    );
  };
  const reset = () => {
    clearTimeout(t);
    loading = true;
    busy = false;
    base.setAttribute("aria-busy", "true");
    sr.textContent = `Loading ${(o.label ?? "content").toLowerCase()}`;
    zeReset(base, skel, pieces());
  };
  reset();
  if (o.loading === false) {
    loading = false;
    skel.style.visibility = "hidden";
    pieces().forEach((p) => p.real.classList.add("is-on"));
  } else if (o.delay !== 0) t = window.setTimeout(done, o.delay ?? 900);
  return {
    get loading() {
      return loading;
    },
    get busy() {
      return busy;
    },
    done,
    reset,
    stop: () => clearTimeout(t)
  };
}
function accentStyle(accent) {
  return { "--scaffold-accent": accent, "--scaffold-ink": zeInk(accent) };
}
function zeInk(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#22093a";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#22093a" : "#ffffff";
}
function createCardAssemble(host, opts = {}) {
  const root = zeRoot(host, "mmzeca", opts.theme);
  injectCss();
  const card = zeEl("article", "mmze-card");
  const stack = zeEl("div", "mmze-stack");
  const real = zeEl("div");
  const cv = zeReal(
    zeEl("div", "mmzeca__cv", {
      role: "img",
      "aria-label": "Cover: hills under a pale sun"
    })
  );
  const bd = zeEl("div", "mmzeca__bd");
  const t = zeReal(
    zeEl(
      "h3",
      "mmzeca__t",
      {},
      opts.title ?? "A week walking the Rota Vicentina"
    )
  );
  const x = zeReal(
    zeEl(
      "p",
      "mmzeca__x",
      {},
      opts.excerpt ?? "Seven stages along the cliffs, where to sleep, and the one day you should take the bus."
    )
  );
  const ft = zeEl("div", "mmzeca__ft");
  const author = opts.author ?? "Joana Reis";
  const av = zeReal(
    zeEl(
      "div",
      "mmzeca__av",
      { "aria-hidden": "true" },
      author.split(" ").map((w) => w[0]).join("").slice(0, 2)
    )
  );
  const who = zeEl("div", "mmzeca__who");
  const nm = zeReal(zeEl("b", "", {}, author));
  const rt = zeReal(zeEl("span", "", {}, opts.readTime ?? "9 min read"));
  who.append(nm, rt);
  const btn = zeReal(zeEl("button", "mmzeca__btn", { type: "button" }, "Read"));
  btn.addEventListener("click", () => opts.onRead?.());
  ft.append(av, who, btn);
  bd.append(t, x, ft);
  real.append(cv, bd);
  const sk = zeEl("div", "mmze-skel mmzeca__sk");
  const scv = zeBar("100%", 150, 0);
  const sbd = zeEl("div", "mmzeca__bd");
  const st = [
    zeBar("88%", 16, 6, "margin:3px 0 7px"),
    zeBar("46%", 16, 6, "margin-bottom:12px")
  ];
  const sx = [
    zeBar("100%", 10, 5, "margin-bottom:8px"),
    zeBar("72%", 10, 5, "margin-bottom:22px")
  ];
  const sft = zeEl("div", "mmzeca__ft");
  const sav = zeBar(32, 32, 16, "flex:none");
  const swho = zeEl("div", "", {}, "");
  swho.style.cssText = "display:flex;flex-direction:column;gap:6px";
  const snm = zeBar(84, 10), srt = zeBar(56, 9);
  swho.append(snm, srt);
  const sbtn = zeBar(62, 32, 9, "margin-left:auto");
  sft.append(sav, swho, sbtn);
  sbd.append(...st, ...sx, sft);
  sk.append(scv, sbd);
  stack.append(real, sk);
  card.append(stack);
  root.append(card);
  const pieces = () => [
    { skel: [scv], real: cv, mode: "box", radius: 0 },
    { skel: st, real: t, mode: "text" },
    { skel: sx, real: x, mode: "text" },
    { skel: [sav], real: av, mode: "box", radius: 16 },
    { skel: [snm], real: nm, mode: "text" },
    { skel: [srt], real: rt, mode: "text" },
    { skel: [sbtn], real: btn, mode: "box", radius: 9 }
  ];
  const ctl = zeController(root, card, sk, pieces, {
    loading: opts.loading,
    delay: opts.delay,
    label: "Article card",
    step: 80,
    onLoaded: opts.onLoaded
  });
  const stopAuto = zeAutoplay(root, opts.autoplay, () => {
    if (ctl.busy || ctl.loading) return;
    ctl.reset();
    window.setTimeout(() => ctl.done(), 1100);
  });
  return {
    get loading() {
      return ctl.loading;
    },
    done: ctl.done,
    reset: ctl.reset,
    destroy() {
      ctl.stop();
      stopAuto();
      root.remove();
    }
  };
}
export {
  accentStyle,
  createCardAssemble,
  scaffoldInjectCss,
  zeAutoplay,
  zeBar,
  zeBox,
  zeBuild,
  zeController,
  zeEl,
  zeInk,
  zeLines,
  zeReal,
  zeReduced,
  zeReset,
  zeRoot
};
