/*!
 * Snap Bottom Sheet · Motionmart · Threshold pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A bottom sheet with three resting heights: peek, half and full. It follows the finger 1:1, rubber-bands past the
 * top and bottom, and on release it projects your flick forward to pick the snap it would have reached. The page
 * behind dims only between half and full. The handle is a button: Enter cycles heights, arrow keys step them.
 */

export interface SnapSheetOptions {
  /** Starting snap: 0 peek, 1 half, 2 full. */
  snap?: 0 | 1 | 2;
  onSnap?: (snap: number) => void;
  theme?: "light" | "dark";
  /** Showcase mode: moves between heights every N ms while visible. */
  autoplay?: number | false;
}
export interface SnapSheet {
  readonly snap: number;
  setSnap(snap: 0 | 1 | 2): void;
  destroy(): void;
}

const CSS = `
.mmtoss .mmto-frame{width:340px;height:470px}
.mmtoss__bg{padding:18px 18px 0}
.mmtoss__bg .mmto-p{margin:2px 0 14px}
.mmtoss__ride{display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:var(--mmto-card);margin-bottom:10px;box-shadow:0 0 0 1px var(--mmto-line)}
.mmtoss__ride > i{width:40px;height:40px;border-radius:11px;background:var(--mmto-card2);flex:none}
.mmtoss__ride b{display:block;font-weight:500}
.mmtoss__ride span{font-size:13px;color:var(--mmto-soft)}
.mmtoss__dim{position:absolute;inset:0;background:var(--mmto-scrim);opacity:0;pointer-events:none}
.mmtoss__sh{position:absolute;left:0;right:0;top:0;height:100%;border-radius:20px 20px 0 0;background:var(--mmto-card);box-shadow:0 -1px 0 var(--mmto-line),0 -18px 40px -20px rgb(var(--mmto-sh)/.6);touch-action:none;will-change:transform}
.mmtoss__hd{display:block;width:100%;padding:10px 0 8px;cursor:grab;border-radius:20px 20px 0 0}
.mmtoss__hd::before{content:"";display:block;width:38px;height:5px;margin:0 auto;border-radius:3px;background:var(--mmto-soft);opacity:.55}
.mmtoss__in{padding:2px 18px 18px}
.mmtoss__row{display:flex;justify-content:space-between;padding:11px 0;border-top:1px solid var(--mmto-line)}
.mmtoss__row span{color:var(--mmto-soft)}
.mmtoss__row b{font-weight:500;font-variant-numeric:tabular-nums}
.mmtoss__cta{width:100%;margin-top:14px}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmtoss-css"))
    return;
  const s = document.createElement("style");
  s.id = "mmtoss-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}

// ---- Threshold kit (one surface engine: surfaces grow out of their trigger and fold back into it, springs, focus trap, drag with velocity) ----
const THRESHOLD_CSS = `
.mmto,.mmto *,.mmto *::before,.mmto *::after{box-sizing:border-box}
.mmto{--mmto-a:var(--threshold-accent,#06e05d);--mmto-ink:var(--threshold-ink,#002a10);--mmto-tx:#f1f1f3;--mmto-soft:rgb(241 241 243/.6);--mmto-line:rgb(255 255 255/.1);--mmto-bg:#101113;--mmto-card:#1b1c20;--mmto-card2:#24262b;--mmto-field:#121316;--mmto-scrim:rgb(0 0 0/.55);--mmto-sh:0 0 0;
position:relative;display:inline-block;vertical-align:middle;-webkit-tap-highlight-color:transparent;font:400 14px/1.45 var(--mm-font-body,system-ui,sans-serif);color:var(--mmto-tx);text-wrap:pretty;text-align:left}
:where([data-theme=light]) .mmto,.mmto.mmto--light{--mmto-tx:#18191c;--mmto-soft:rgb(24 25 28/.58);--mmto-line:rgb(20 20 30/.1);--mmto-bg:#f4f5f7;--mmto-card:#ffffff;--mmto-card2:#f1f2f4;--mmto-field:#f4f5f7;--mmto-scrim:rgb(20 22 28/.32);--mmto-sh:30 32 45}
.mmto.mmto--dark{--mmto-tx:#f1f1f3;--mmto-soft:rgb(241 241 243/.6);--mmto-line:rgb(255 255 255/.1);--mmto-bg:#101113;--mmto-card:#1b1c20;--mmto-card2:#24262b;--mmto-field:#121316;--mmto-scrim:rgb(0 0 0/.55);--mmto-sh:0 0 0}
:where(.mmto) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
:where(.mmto) input{font:inherit;color:inherit}
.mmto :focus-visible{outline:2px solid var(--mmto-a);outline-offset:2px}
.mmto-frame{position:relative;overflow:hidden;border-radius:18px;background:var(--mmto-bg);box-shadow:0 0 0 1px var(--mmto-line)}
.mmto-layer{position:absolute;inset:0;pointer-events:none;z-index:5}
.mmto-layer.is-fixed{position:fixed;z-index:1000}
.mmto-layer > *{pointer-events:auto}
.mmto-scrim{position:absolute;inset:0;background:var(--mmto-scrim);opacity:0}
.mmto-sf{position:absolute}
.mmto-bgd{position:absolute;inset:0;transform-origin:0 0;border-radius:16px;background:var(--mmto-card);box-shadow:0 0 0 1px var(--mmto-line),0 24px 48px -16px rgb(var(--mmto-sh)/.5)}
.mmto-bgd::after{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--mmto-morph,transparent);opacity:var(--mo,0)}
.mmto-ct{position:relative}
.mmto-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:36px;padding:0 14px;border-radius:10px;font-weight:500;font-size:14px;white-space:nowrap}
.mmto-btn--p{background:var(--mmto-a);color:var(--mmto-ink)}
.mmto-btn--g{background:var(--mmto-card2);color:var(--mmto-tx)}
.mmto-btn--q{color:var(--mmto-soft)}
.mmto-btn--q:hover{color:var(--mmto-tx)}
.mmto-h{font-size:16px;font-weight:500;margin:0}
.mmto-p{color:var(--mmto-soft);margin:0}
.mmto-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
export function thresholdInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmto-css"))
    return;
  const s = document.createElement("style");
  s.id = "mmto-css";
  s.textContent = THRESHOLD_CSS;
  document.head.appendChild(s);
}
export const toReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export function toEl<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  cls = "",
  attrs: Record<string, string> = {},
  text?: string,
) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}
let toN = 0;
export const toUid = (p: string) =>
  `${p}${(++toN).toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`;
/** Root wrapper; `theme` forces light or dark, otherwise it follows the nearest [data-theme]. */
export function toRoot(
  host: HTMLElement,
  cls: string,
  theme?: "light" | "dark",
) {
  thresholdInjectCss();
  const r = toEl("div", `mmto ${cls}${theme ? ` mmto--${theme}` : ""}`);
  host.appendChild(r);
  return r;
}
/** The overlay layer: inside the frame by default, or on the viewport when `fixed`. */
export function toLayer(frame: HTMLElement, fixed = false, theme?: string) {
  const l = toEl("div", `mmto-layer${fixed ? " is-fixed" : ""}`);
  if (fixed) {
    const w = toEl("div", `mmto${theme ? ` mmto--${theme}` : ""}`);
    w.style.cssText = "position:static;display:contents";
    w.append(l);
    document.body.append(w);
    return { layer: l, remove: () => w.remove() };
  }
  frame.append(l);
  return { layer: l, remove: () => l.remove() };
}
/** A rectangle relative to `to`, in its own unscaled pixels (works inside a scaled host). */
export function toRect(el: Element, to: Element) {
  const a = el.getBoundingClientRect(),
    b = to.getBoundingClientRect(),
    k = b.width / ((to as HTMLElement).offsetWidth || b.width || 1);
  return {
    x: (a.left - b.left) / k,
    y: (a.top - b.top) / k,
    w: a.width / k,
    h: a.height / k,
  };
}
export function toPt(el: Element, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect(),
    k = r.width / ((el as HTMLElement).offsetWidth || r.width || 1);
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
/** A damped spring. */
export interface ToSpring {
  x: number;
  v: number;
  t: number;
}
export const toSpring = (x: number): ToSpring => ({ x, v: 0, t: x });
export function toStep(s: ToSpring, dt: number, k = 320, c = 28) {
  for (let h = 0; h < dt - 1e-6; h += 1 / 240) {
    const q = Math.min(1 / 240, dt - h);
    s.v += (-(s.x - s.t) * k - s.v * c) * q;
    s.x += s.v * q;
  }
  return Math.abs(s.x - s.t) > 0.0005 || Math.abs(s.v) > 0.002;
}
export const toSnap = (s: ToSpring) => ((s.x = s.t), (s.v = 0));
/** A frame loop that sleeps while nothing moves. */
export function toLoop(frame: (dt: number) => boolean) {
  let raf = 0,
    last = 0;
  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    raf = frame(dt) ? requestAnimationFrame(tick) : 0;
  }
  return {
    kick() {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}
export function toAutoplay(
  el: Element,
  ms: number | false | undefined,
  fn: () => void,
) {
  if (!ms) return () => {};
  let seen = true;
  const io =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting))
      : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && fn(), ms);
  return () => (clearInterval(t), io?.disconnect());
}
const FOCUSABLE =
  'button:not([disabled]),[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
/** Keeps Tab inside `box` and calls `onEscape` on Escape. Returns the remover. */
export function toTrap(box: HTMLElement, onEscape: () => void) {
  const kd = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onEscape();
      return;
    }
    if (e.key !== "Tab") return;
    const f = [...box.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (x) => x.offsetParent !== null,
    );
    if (!f.length) return;
    const first = f[0]!,
      last = f[f.length - 1]!;
    if (e.shiftKey && document.activeElement === first)
      (e.preventDefault(), last.focus({ preventScroll: true }));
    else if (!e.shiftKey && document.activeElement === last)
      (e.preventDefault(), first.focus({ preventScroll: true }));
  };
  box.addEventListener("keydown", kd);
  return () => box.removeEventListener("keydown", kd);
}
/**
 * The morph: a surface (`sf` with a `.mmto-bgd` background and a `.mmto-ct` content child) sits at its final
 * place; at progress p = 0 its background is shrunk onto the trigger's rectangle, at p = 1 it fills the surface.
 * Content fades in over the last part, so nothing visibly stretches. Transform and opacity only.
 */
export function toMorphPose(
  sf: HTMLElement,
  from: { x: number; y: number; w: number; h: number },
  p: number,
  scrim?: HTMLElement,
  trig?: HTMLElement,
) {
  const bg = sf.querySelector(":scope > .mmto-bgd") as HTMLElement,
    ct = sf.querySelector(":scope > .mmto-ct") as HTMLElement;
  const tx = sf.offsetLeft,
    ty = sf.offsetTop,
    tw = sf.offsetWidth || 1,
    th = sf.offsetHeight || 1;
  const q = Math.max(0, p),
    sx = from.w / tw + (1 - from.w / tw) * q,
    sy = from.h / th + (1 - from.h / th) * q;
  bg.style.transform = `translate(${((from.x - tx) * (1 - q)).toFixed(2)}px,${((from.y - ty) * (1 - q)).toFixed(2)}px) scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
  bg.style.opacity = String(Math.min(1, q * 6));
  // starts in the trigger's colour (set --mmto-morph on the surface) and turns into the card
  bg.style.setProperty("--mo", String(Math.max(0, 1 - q * 2.2).toFixed(3)));
  const c = Math.max(0, Math.min(1, (p - 0.74) / 0.26));
  ct.style.opacity = String(c);
  ct.style.transform = `translateY(${((1 - c) * 6).toFixed(2)}px)`;
  sf.style.visibility = p > 0.001 ? "visible" : "hidden";
  if (scrim) scrim.style.opacity = String(Math.max(0, Math.min(1, p)));
  if (trig) trig.style.opacity = p > 0.04 ? "0" : "1";
}
/** A surface with its background and content layers. */
export function toSurface(cls: string, attrs: Record<string, string> = {}) {
  const sf = toEl("div", `mmto-sf ${cls}`, attrs);
  const bg = toEl("div", "mmto-bgd");
  const ct = toEl("div", "mmto-ct");
  sf.append(bg, ct);
  sf.style.visibility = "hidden";
  return { sf, bg, ct };
}
/**
 * Recolor: every Threshold component reads --threshold-accent / --threshold-ink, so set them on the component or any
 * parent (even :root). accentStyle('#4a7dff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { "--threshold-accent": accent, "--threshold-ink": toInk(accent) };
}
export function toInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#002a10";
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L =
    0.2126 * lin(((n >> 16) & 255) / 255) +
    0.7152 * lin(((n >> 8) & 255) / 255) +
    0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#002a10" : "#ffffff";
}
// ---- end Threshold kit ----
export function createSnapSheet(
  host: HTMLElement,
  opts: SnapSheetOptions = {},
): SnapSheet {
  const root = toRoot(host, "mmtoss", opts.theme);
  injectCss();
  const uid = toUid("toss");
  const H = 470;
  // translateY of the sheet for each snap: peek shows 132 px, half shows 290, full leaves 28 px of the page
  const SNAPS = [H - 132, H - 290, 28];
  let snap: number = opts.snap ?? 0;
  const frame = toEl("div", "mmto-frame");
  const bg = toEl("div", "mmtoss__bg", { "aria-hidden": "true" });
  bg.append(
    toEl("h3", "mmto-h", {}, "Rides near you"),
    toEl("p", "mmto-p", {}, "Pickup at Rua da Prata 112"),
  );
  [
    ["Comfort", "4 min away, 9.40 EUR"],
    ["Van", "7 min away, 14.10 EUR"],
    ["Electric", "5 min away, 10.20 EUR"],
  ].forEach(([a, b]) => {
    const r = toEl("div", "mmtoss__ride");
    const t = toEl("div");
    t.append(toEl("b", "", {}, a!), toEl("span", "", {}, b!));
    r.append(toEl("i"), t);
    bg.append(r);
  });
  const dim = toEl("div", "mmtoss__dim");
  const sh = toEl("section", "mmtoss__sh", { "aria-labelledby": `${uid}h` });
  const hd = toEl("button", "mmtoss__hd", {
    type: "button",
    "aria-label": "Sheet height",
    "aria-controls": `${uid}c`,
  });
  const inn = toEl("div", "mmtoss__in", { id: `${uid}c` });
  inn.append(
    toEl("h3", "mmto-h", { id: `${uid}h` }, "Your trip"),
    toEl("p", "mmto-p", {}, "Comfort, arriving in 4 min"),
  );
  [
    ["Driver", "Ana, Toyota Corolla"],
    ["Plate", "AX-41-PT"],
    ["Fare", "9.40 EUR"],
    ["Distance", "6.2 km"],
    ["Arrives", "18:42"],
  ].forEach(([a, b]) => {
    const r = toEl("div", "mmtoss__row");
    r.append(toEl("span", "", {}, a!), toEl("b", "", {}, b!));
    inn.append(r);
  });
  inn.append(
    toEl(
      "button",
      "mmto-btn mmto-btn--p mmtoss__cta",
      { type: "button" },
      "Share trip",
    ),
  );
  sh.append(hd, inn);
  frame.append(bg, dim, sh);
  root.append(frame);
  const y = toSpring(SNAPS[snap]!);
  let dragging = false;
  const pose = () => {
    sh.style.transform = `translateY(${y.x.toFixed(2)}px)`;
    // dim only between half and full
    const k = Math.max(
      0,
      Math.min(1, (SNAPS[1]! - y.x) / (SNAPS[1]! - SNAPS[2]!)),
    );
    dim.style.opacity = String(k * 0.9);
  };
  const loop = toLoop((dt) => {
    const b = dragging ? false : toStep(y, dt, 260, 26);
    pose();
    return b || dragging;
  });
  const names = ["peek", "half", "full"];
  const sync = () => {
    hd.setAttribute(
      "aria-label",
      `Sheet height: ${names[snap]}. Press to change`,
    );
    sh.setAttribute("data-snap", names[snap]!);
  };
  const go = (n: number, silent: boolean, v = 0) => {
    n = Math.max(0, Math.min(2, n));
    const changed = n !== snap;
    snap = n;
    y.t = SNAPS[n]!;
    if (v) y.v = v;
    sync();
    if (toReduced()) (toSnap(y), pose());
    else loop.kick();
    if (changed && !silent) opts.onSnap?.(n);
  };
  let y0 = 0,
    s0 = 0,
    ly = 0,
    lt = 0,
    vel = 0,
    moved = false;
  sh.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    dragging = true;
    moved = false;
    y0 = ly = toPt(frame, e).y;
    s0 = y.x;
    lt = performance.now();
    vel = 0;
  });
  sh.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const py = toPt(frame, e).y,
      now = performance.now();
    if (!moved && Math.abs(py - y0) > 4)
      ((moved = true), sh.setPointerCapture(e.pointerId));
    if (!moved) return;
    vel = (py - ly) / Math.max(1, now - lt);
    ly = py;
    lt = now;
    let t = s0 + py - y0;
    const top = SNAPS[2]!,
      bot = SNAPS[0]!;
    // rubber band past the ends
    if (t < top) t = top - (1 - Math.exp(-(top - t) / 80)) * 40;
    if (t > bot) t = bot + (1 - Math.exp(-(t - bot) / 80)) * 40;
    y.x = t;
    y.v = 0;
    pose();
    loop.kick();
  });
  const end = () => {
    if (!dragging) return;
    dragging = false;
    if (!moved) return loop.kick();
    // project the flick forward and take the nearest snap to where it would land
    const proj = y.x + vel * 220;
    let best = 0;
    SNAPS.forEach(
      (s, i) =>
        Math.abs(s - proj) < Math.abs(SNAPS[best]! - proj) && (best = i),
    );
    go(best, false, vel * 1000);
  };
  sh.addEventListener("pointerup", end);
  sh.addEventListener("pointercancel", end);
  hd.addEventListener("click", (e) => {
    if (moved) return e.preventDefault();
    go(snap === 2 ? 0 : snap + 1, false);
  });
  hd.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowUp" ? 1 : e.key === "ArrowDown" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    go(snap + d, false);
  });
  dim.addEventListener("click", () => go(1, false));
  const seq = [1, 2, 1, 0];
  let si = 0;
  const stopAuto = toAutoplay(
    root,
    opts.autoplay,
    () => !dragging && go(seq[si++ % seq.length]!, true),
  );
  sync();
  pose();
  return {
    get snap() {
      return snap;
    },
    setSnap: (n) => go(n, true),
    destroy() {
      stopAuto();
      loop.stop();
      root.remove();
    },
  };
}
