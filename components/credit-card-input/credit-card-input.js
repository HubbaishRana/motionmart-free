/*!
 * Credit Card Input · Motionmart · Intake pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A card form with a card that fills in as you type. The brand is read from the first digits (IIN ranges) and
 * sets the grouping (4-6-5 for American Express, 4-4-4-4 for most), the CVC length and the card's colour; the
 * number is checked with the Luhn algorithm, the expiry against today, and the caret never jumps while spaces
 * come and go. A focus marker glides across the card to the part you are filling, the card tilts toward the
 * pointer, and it turns over for the CVC (except American Express, whose code is on the front). Brands are
 * shown by name only. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */
const BRANDS = [
  { id: "amex", name: "American Express", re: /^3[47]/, lengths: [15], full: 15, groups: [4, 6, 5], cvc: 4, color: "#1f5f63" },
  { id: "diners", name: "Diners Club", re: /^3(0[0-5]|[689])/, lengths: [14, 16, 19], full: 14, groups: [4, 6, 4], cvc: 3, color: "#3d4452" },
  { id: "jcb", name: "JCB", re: /^35(2[89]|[3-8])/, lengths: [16, 17, 18, 19], full: 16, groups: [4, 4, 4, 4, 3], cvc: 3, color: "#2e4d38" },
  { id: "discover", name: "Discover", re: /^(6011|64[4-9]|65)/, lengths: [16, 17, 18, 19], full: 16, groups: [4, 4, 4, 4, 3], cvc: 3, color: "#6e3b17" },
  { id: "mastercard", name: "Mastercard", re: /^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/, lengths: [16], full: 16, groups: [4, 4, 4, 4], cvc: 3, color: "#3b2b2a" },
  { id: "visa", name: "Visa", re: /^4/, lengths: [13, 16, 19], full: 16, groups: [4, 4, 4, 4, 3], cvc: 3, color: "#24306a" },
  { id: "unionpay", name: "UnionPay", re: /^62/, lengths: [16, 17, 18, 19], full: 16, groups: [4, 4, 4, 4, 3], cvc: 3, color: "#5b2332" },
  { id: "maestro", name: "Maestro", re: /^(5[06-8]|6304|67)/, lengths: [12, 13, 14, 15, 16, 17, 18, 19], full: 16, groups: [4, 4, 4, 4, 3], cvc: 3, color: "#30364a" }
];
const UNKNOWN = { id: "unknown", name: "Card", re: /^/, lengths: [16], full: 16, groups: [4, 4, 4, 4], cvc: 3, color: "#2a2c33" };
const cardBrand = (digits) => digits ? BRANDS.find((b) => b.re.test(digits)) ?? UNKNOWN : UNKNOWN;
function luhn(digits) {
  let sum = 0, dbl = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = digits.charCodeAt(i) - 48;
    if (dbl) d = d * 2 > 9 ? d * 2 - 9 : d * 2;
    sum += d;
    dbl = !dbl;
  }
  return digits.length > 0 && sum % 10 === 0;
}
function group(digits, groups) {
  const out = [];
  let i = 0;
  for (const g of groups) {
    if (i >= digits.length) break;
    out.push(digits.slice(i, i + g));
    i += g;
  }
  if (i < digits.length) out.push(digits.slice(i));
  return out.join(" ");
}
const CSS = `
.mmapc{width:420px}
.mmapc .mmapc__scene{position:relative;width:340px;max-width:100%;aspect-ratio:85.6/53.98;margin:0 auto 22px;perspective:1100px}
.mmapc .mmapc__tilt{position:absolute;inset:0;transform-style:preserve-3d;will-change:transform}
.mmapc .mmapc__flip{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .7s cubic-bezier(.3,.7,.2,1)}
.mmapc.is-back .mmapc__flip{transform:rotateY(180deg)}
.mmapc .mmapc__face{position:absolute;inset:0;border-radius:15px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;color:#f4f2ee;
background:var(--mmapc-c,#2a2c33);transition:background-color .5s;box-shadow:0 1px 1px rgb(0 0 0/.25),0 18px 34px -14px rgb(0 0 0/.7);container-type:inline-size}
.mmapc .mmapc__face::before{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at var(--mmapc-lx,30%) var(--mmapc-ly,0%),rgb(255 255 255/.16),rgb(255 255 255/0) 55%);pointer-events:none}
.mmapc .mmapc__face::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgb(255 255 255/.12),inset 0 1px 0 rgb(255 255 255/.14);pointer-events:none}
.mmapc .mmapc__back{transform:rotateY(180deg)}
.mmapc .mmapc__chip{position:absolute;left:7.5%;top:33%;width:13.5%;aspect-ratio:1.3}
.mmapc .mmapc__brand{position:absolute;right:7%;top:9.5%;font-size:13px;font-weight:500;letter-spacing:.01em;opacity:.92;transition:opacity .2s}
.mmapc .mmapc__num{position:absolute;left:7.5%;right:7%;top:58%;display:flex;gap:4.2cqi;font:400 6.2cqi/1 var(--mmap-mono);letter-spacing:.04em;white-space:nowrap}
.mmapc .mmapc__grp{display:flex}
.mmapc .mmapc__dg{position:relative;display:inline-block;width:.62em;text-align:center}
.mmapc .mmapc__dg.is-ph{opacity:.42}
.mmapc .mmapc__dg.is-in{animation:mmapc-dg .3s cubic-bezier(.2,.9,.3,1.2)}
.mmapc .mmapc__lbl{display:block;font:400 2.7cqi/1.2 var(--mm-font-body,system-ui,sans-serif);text-transform:none;opacity:.62;margin-bottom:1.2cqi}
.mmapc .mmapc__name{position:absolute;left:7.5%;bottom:9%;max-width:62%;font:400 4cqi/1.15 var(--mm-font-body,system-ui,sans-serif);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmapc .mmapc__exp{position:absolute;right:7%;bottom:9%;font:400 4cqi/1.15 var(--mmap-mono)}
.mmapc .mmapc__fcvc{position:absolute;right:8%;top:43%;font:400 3.6cqi/1 var(--mmap-mono);opacity:0;transition:opacity .2s}
.mmapc.is-amex .mmapc__fcvc{opacity:.9}
.mmapc .mmapc__stripe{position:absolute;left:0;right:0;top:12%;height:19%;background:#111214}
.mmapc .mmapc__sig{position:absolute;left:7%;right:7%;top:42%;height:16%;display:flex;align-items:center;justify-content:flex-end;padding:0 4%;border-radius:4px;
background:repeating-linear-gradient(-12deg,#e7e8eb 0 6px,#dadce1 6px 12px);color:#1b1c1f;font:400 4.6cqi/1 var(--mmap-mono);font-style:italic}
.mmapc .mmapc__sig b{font-style:normal;font-weight:500;padding:3px 7px;border-radius:3px;background:#fff}
.mmapc .mmapc__bt{position:absolute;left:7%;right:7%;bottom:10%;font-size:2.7cqi;line-height:1.4;opacity:.55}
.mmapc .mmapc__ring{position:absolute;left:0;top:0;border-radius:8px;box-shadow:inset 0 0 0 1.5px rgb(255 255 255/.75);pointer-events:none;opacity:0;transition:opacity .2s;will-change:transform}
.mmapc .mmapc__ring.is-on{opacity:1}
.mmapc .mmapc__form{display:grid;grid-template-columns:1fr 1fr;gap:14px 12px}
.mmapc .mmapc__form .mmapc__full{grid-column:1/-1}
.mmapc .mmapc__bn{flex:none;font-size:12.5px;color:var(--mmap-soft);white-space:nowrap}
.mmapc .mmapc__st{flex:none;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;color:var(--mmap-ink);background:var(--mmap-a);transform:scale(0);transition:transform .25s cubic-bezier(.2,.9,.3,1.4)}
.mmapc .mmapc__st.is-ok{transform:none}
.mmapc .mmap__in input{font-variant-numeric:tabular-nums;letter-spacing:.02em}
.mmapc.is-show .mmapc__fnum .mmap__err{min-height:1.45em}
.mmapc.is-show .mmapc__fnum .mmap__err[hidden]{display:flex!important;visibility:hidden}
.mmapc .mmapc__go{grid-column:1/-1;width:100%;margin-top:4px}
.mmapc .mmapc__go.is-done{background:var(--mmap-aw);color:var(--mmap-at)}
.mmapc .mmapc__note{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:6px;margin-top:-4px;font-size:12.5px;color:var(--mmap-faint)}
@container (max-width:360px){.mmapc .mmapc__brand{font-size:11px}}
@keyframes mmapc-dg{from{transform:translateY(-45%);opacity:0}}
@media (prefers-reduced-motion:reduce){.mmapc .mmapc__flip{transition:none}.mmapc .mmapc__dg.is-in{animation:none}.mmapc .mmapc__st{transition:none}}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmapc-css")) return;
  const s = document.createElement("style");
  s.id = "mmapc-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const CHIP = `<svg viewBox="0 0 52 40" class="mmapc__chip" aria-hidden="true"><defs><linearGradient id="mmapc-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dfa6"/><stop offset=".45" stop-color="#c9a95e"/><stop offset=".7" stop-color="#e6cd86"/><stop offset="1" stop-color="#9c7c3c"/></linearGradient></defs>
<rect x=".5" y=".5" width="51" height="39" rx="7" fill="url(#mmapc-g)" stroke="#7d6331" stroke-opacity=".55"/>
<path d="M17 .5v13H.5M35 .5v13h16.5M17 39.5v-13H.5M35 39.5v-13h16.5M17 13.5c3 3 15 3 18 0M17 26.5c3-3 15-3 18 0M26 .5v7M26 39.5v-7" fill="none" stroke="#7d6331" stroke-opacity=".6" stroke-width="1"/>
<rect x="17" y="13.5" width="18" height="13" rx="3" fill="none" stroke="#7d6331" stroke-opacity=".5"/></svg>`;
const INTAKE_CSS = `
.mmap,.mmap *,.mmap *::before,.mmap *::after{box-sizing:border-box}
.mmap{--mmap-a:var(--intake-accent,#58b058);--mmap-ink:var(--intake-ink,#0b2410);--mmap-tx:#ececef;--mmap-soft:rgb(236 236 239/.64);--mmap-faint:rgb(236 236 239/.42);
--mmap-line:rgb(255 255 255/.1);--mmap-line2:rgb(255 255 255/.18);--mmap-card:#1f2024;--mmap-well:#17181b;--mmap-field:#26272c;--mmap-hover:rgb(255 255 255/.06);
--mmap-at:color-mix(in srgb,var(--mmap-a) 82%,#fff);--mmap-aw:color-mix(in srgb,var(--mmap-a) 18%,transparent);--mmap-bad:#ff7a6b;--mmap-badw:rgb(255 122 107/.2);
--mmap-lift:0 1px 2px rgb(0 0 0/.4),0 14px 32px -10px rgb(0 0 0/.65);
--mmap-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
--mmap-mono:ui-monospace,"SF Mono","Cascadia Mono","Segoe UI Mono",Consolas,"Roboto Mono",monospace;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 14px/1.45 var(--mm-font-body,system-ui,sans-serif);color:var(--mmap-tx);text-wrap:pretty}
:where([data-theme=light]) .mmap:not(.mmap--dark):not(:where([data-theme=dark]) .mmap),.mmap.mmap--light{--mmap-tx:#1a1b1f;--mmap-soft:rgb(26 27 31/.64);--mmap-faint:rgb(26 27 31/.44);
--mmap-line:rgb(20 20 30/.1);--mmap-line2:rgb(20 20 30/.17);--mmap-card:#ffffff;--mmap-well:#f4f4f6;--mmap-field:#ffffff;--mmap-hover:rgb(20 20 30/.05);
--mmap-at:color-mix(in srgb,var(--mmap-a) 62%,#0a2a0e);--mmap-aw:color-mix(in srgb,var(--mmap-a) 16%,transparent);--mmap-bad:#c8321f;--mmap-badw:rgb(214 60 40/.14);
--mmap-lift:0 1px 2px rgb(20 20 40/.1),0 14px 30px -12px rgb(20 20 40/.3)}
:where(.mmap) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmap [hidden]{display:none!important}
.mmap :focus-visible{outline:2px solid var(--mmap-a);outline-offset:2px}
.mmap-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmap .mmap__f{display:flex;flex-direction:column;gap:6px;min-width:0}
.mmap .mmap__lab{font-size:13.5px;font-weight:500;color:var(--mmap-tx)}
.mmap .mmap__lab small{margin-left:6px;font-size:12.5px;font-weight:400;color:var(--mmap-faint)}
.mmap .mmap__in{display:flex;align-items:center;gap:8px;min-height:42px;padding:0 12px;border-radius:10px;background:var(--mmap-field);box-shadow:0 0 0 1px var(--mmap-line2);transition:box-shadow .15s}
.mmap .mmap__in:focus-within{box-shadow:0 0 0 1px var(--mmap-a),inset 0 0 0 1px var(--mmap-a)}
.mmap .mmap__in.is-bad{box-shadow:0 0 0 1px var(--mmap-bad),inset 0 0 0 1px var(--mmap-bad)}
.mmap .mmap__in input,.mmap .mmap__in select,.mmap .mmap__in textarea{flex:1;min-width:0;height:40px;border:0;outline:0;padding:0;background:none;color:var(--mmap-tx);font:inherit;font-size:15px}
.mmap .mmap__in input::placeholder,.mmap .mmap__in textarea::placeholder{color:var(--mmap-faint)}
.mmap .mmap__pre{color:var(--mmap-faint);font-size:15px;white-space:nowrap}
.mmap .mmap__err{display:flex;gap:6px;align-items:flex-start;font-size:12.5px;color:var(--mmap-bad);animation:mmap-err .2s ease-out}
.mmap .mmap__help{font-size:12.5px;color:var(--mmap-faint)}
.mmap .mmap__btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:42px;padding:0 18px;border-radius:10px;background:var(--mmap-a);color:var(--mmap-ink);font-size:14.5px;font-weight:500;transition:transform .12s,opacity .15s,background-color .15s}
.mmap .mmap__btn:disabled{opacity:.4;cursor:default}
.mmap .mmap__btn:not(:disabled):active,.mmap .mmap__btn.is-press{transform:scale(.96)}
.mmap .mmap__btn--ghost{background:transparent;color:var(--mmap-tx);box-shadow:inset 0 0 0 1px var(--mmap-line2)}
.mmap .mmap__btn--ghost:hover{background:var(--mmap-hover)}
.mmap .mmap__shake{animation:mmap-shake .4s cubic-bezier(.36,.07,.19,.97)}
.mmap .mmap__pop{position:absolute;z-index:30;padding:5px;border-radius:12px;background:var(--mmap-card);box-shadow:0 0 0 1px var(--mmap-line2),var(--mmap-lift);
transform-origin:var(--mmap-o,50% 0);animation:mmap-pop .18s cubic-bezier(.2,.8,.2,1)}
.mmap .mmap__roll{display:inline-flex;font-variant-numeric:tabular-nums;white-space:pre}
.mmap .mmap__rd{position:relative;display:inline-block;overflow:hidden;height:1.2em;line-height:1.2em;vertical-align:bottom;mask-image:linear-gradient(transparent,#000 18%,#000 82%,transparent)}
.mmap .mmap__rd>span{display:block;will-change:transform}
.mmap .mmap__rs{display:inline-block;height:1.2em;line-height:1.2em;vertical-align:bottom}
@keyframes mmap-pop{from{opacity:0;transform:translateY(-4px) scale(.96)}30%{opacity:1}}
@keyframes mmap-err{from{opacity:0;transform:translateY(-3px)}}
@keyframes mmap-shake{20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}
@media (prefers-reduced-motion:reduce){.mmap .mmap__pop,.mmap .mmap__err,.mmap .mmap__shake{animation:none}.mmap .mmap__btn{transition:none}}
`;
function intakeInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmap-css")) return;
  const s = document.createElement("style");
  s.id = "mmap-css";
  s.textContent = INTAKE_CSS;
  document.head.appendChild(s);
}
const apReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const apClamp = (v, a, b) => v < a ? a : v > b ? b : v;
let apN = 0;
const apId = (p) => `${p}-${(++apN).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
function apRoot(cls, dark, width) {
  const r = document.createElement("div");
  r.className = `mmap ${cls}${dark === true ? " mmap--dark" : dark === false ? " mmap--light" : ""}`;
  if (width) r.style.width = `${width}px`;
  return r;
}
function apEl(tag, cls = "", attrs = {}, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== void 0) e.textContent = text;
  return e;
}
const apEsc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function apAnnouncer(root) {
  const r = apEl("div", "mmap-sr", { "aria-live": "polite", "aria-atomic": "true" });
  root.appendChild(r);
  let t = 0;
  return (msg) => {
    r.textContent = "";
    clearTimeout(t);
    t = window.setTimeout(() => r.textContent = msg, 40);
  };
}
function apSpring(s, to, dt, k = 380, c = 30) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 0.01 || Math.abs(s.v) > 0.05;
}
function apLoop(el, frame) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting, seen && kick())) : null;
  io?.observe(el);
  function tick(now) {
    const dt = apClamp((now - last) / 1e3, 0, 1 / 30);
    last = now;
    raf = seen && frame(dt) ? requestAnimationFrame(tick) : 0;
  }
  function kick() {
    if (raf || !seen) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return { kick, stop: () => (cancelAnimationFrame(raf), raf = 0, io?.disconnect()) };
}
function apBox(stage, el) {
  const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = s.width / (stage.offsetWidth || s.width || 1) || 1;
  return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k, k };
}
function apAutoplay(el, ms, fn, onStop) {
  if (!ms) return () => {
  };
  let seen = true, over = false, n = 0, live = true;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => seen = !!e?.isIntersecting) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && !over && fn(n++), ms);
  const enter = (e) => e.pointerType === "mouse" && (over = true);
  const leave = () => over = false;
  const stop = () => {
    if (!live) return;
    live = false;
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener("pointerdown", stop, true);
    el.removeEventListener("keydown", stop, true);
    el.removeEventListener("focusin", stop, true);
    el.removeEventListener("pointerenter", enter);
    el.removeEventListener("pointerleave", leave);
    onStop?.();
  };
  el.addEventListener("pointerdown", stop, true);
  el.addEventListener("keydown", stop, true);
  el.addEventListener("focusin", stop, true);
  el.addEventListener("pointerenter", enter);
  el.addEventListener("pointerleave", leave);
  return stop;
}
function apTimers() {
  let ids = [];
  return {
    at: (ms, fn) => void ids.push(window.setTimeout(fn, ms)),
    clear: () => (ids.forEach(clearTimeout), ids = [])
  };
}
function apHold(el) {
  let h = 0;
  return () => {
    const c = el.offsetHeight;
    if (c > h) h = c, el.style.minHeight = `${h}px`;
  };
}
function apDismiss(root, close) {
  const down = (e) => !root.contains(e.target) && close(false);
  const key = (e) => e.key === "Escape" && (e.stopPropagation(), close(true));
  document.addEventListener("pointerdown", down, true);
  root.addEventListener("keydown", key);
  return () => (document.removeEventListener("pointerdown", down, true), root.removeEventListener("keydown", key));
}
function apPress(b) {
  if (!b) return;
  b.classList.add("is-press");
  window.setTimeout(() => b.classList.remove("is-press"), 170);
}
function apKick(el, cls) {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}
function apType(input, text, at, step = 60, then, from = 0) {
  [...text].forEach(
    (_c, i) => at(from + step * (i + 1), () => {
      input.value = input.value + text[i];
      input.dispatchEvent(new Event("input", { bubbles: true }));
    })
  );
  if (then) at(from + step * (text.length + 1) + 60, then);
}
function apRoll(el, reduced = apReduced()) {
  el.classList.add("mmap__roll");
  el.setAttribute("aria-hidden", "true");
  let cur = "";
  function set(text, dirHint) {
    if (text === cur) return;
    const prev = cur, prevNum = parseFloat(prev.replace(/[^\d.-]/g, "")), nextNum = parseFloat(text.replace(/[^\d.-]/g, ""));
    const dir = dirHint ?? (isFinite(prevNum) && isFinite(nextNum) ? Math.sign(nextNum - prevNum) || 1 : 1);
    cur = text;
    const a = [...prev], b = [...text], off = b.length - a.length;
    el.replaceChildren(
      ...b.map((ch, i) => {
        const was = a[i - off];
        if (!/\d/.test(ch)) return apEl("span", "mmap__rs", {}, ch);
        const w = apEl("span", "mmap__rd");
        const now = apEl("span", "", {}, ch);
        w.appendChild(now);
        if (reduced || !prev) return w;
        if (was === void 0 || !/\d/.test(was)) {
          now.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease-out" });
          return w;
        }
        if (was === ch) return w;
        const old = apEl("span", "", {}, was);
        old.style.cssText = "position:absolute;left:0;top:0";
        w.appendChild(old);
        const d = dir >= 0 ? 1 : -1, ms = 380 + (b.length - i) * 18;
        const ease = "cubic-bezier(.2,.9,.25,1.05)";
        now.animate([{ transform: `translateY(${d * 100}%)` }, { transform: "none" }], { duration: ms, easing: ease });
        old.animate([{ transform: "none" }, { transform: `translateY(${-d * 100}%)` }], { duration: ms, easing: ease, fill: "forwards" }).onfinish = () => old.remove();
        return w;
      })
    );
  }
  return { set, get: () => cur };
}
const AP_ICON = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M7 7l10 10M17 7L7 17"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  left: '<path d="M15 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
  alert: '<path d="M12 8v5M12 16.5h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"/>',
  swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  swapv: '<path d="M8 3L4 7l4 4M4 7h12M16 21l4-4-4-4M20 17H8"/>',
  copy: '<path d="M9 9h10v10H9zM5 15V5h10"/>',
  share: '<path d="M12 4v11M7 9l5-5 5 5M5 14v5h14v-5"/>',
  lock: '<path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
  search: '<path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
  mail: '<path d="M4 6h16v12H4zM4.5 6.5L12 13l7.5-6.5"/>',
  user: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c.8-3.8 4-6 8-6s7.2 2.2 8 6"/>',
  card: '<path d="M3 6h18v12H3zM3 10h18M7 15h4"/>'
};
const apIcon = (name, size = 18) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AP_ICON[name] ?? ""}</svg>`;
function createCreditCardInput(host, opts = {}) {
  intakeInjectCss();
  injectCss();
  const reduced = apReduced();
  const askName = opts.name !== false;
  const root = apRoot("mmapc", opts.dark, opts.width);
  if (opts.autoplay) root.classList.add("is-show");
  const say = apAnnouncer(root);
  const uid = apId("mmapc");
  const scene = apEl("div", "mmapc__scene", { "aria-hidden": "true" });
  const tilt = apEl("div", "mmapc__tilt");
  const flip = apEl("div", "mmapc__flip");
  const front = apEl("div", "mmapc__face mmapc__front");
  front.innerHTML = CHIP;
  const brandEl = apEl("span", "mmapc__brand");
  const numEl = apEl("div", "mmapc__num");
  const nameEl = apEl("div", "mmapc__name");
  const expEl = apEl("div", "mmapc__exp");
  const fcvc = apEl("div", "mmapc__fcvc");
  front.append(brandEl, numEl, nameEl, expEl, fcvc);
  const backF = apEl("div", "mmapc__face mmapc__back");
  const sig = apEl("div", "mmapc__sig");
  backF.append(apEl("div", "mmapc__stripe"), sig, apEl("div", "mmapc__bt", {}, "This card stays the property of the issuer. If found, please return it to any branch."));
  const ring = apEl("div", "mmapc__ring");
  flip.append(front, backF);
  tilt.append(flip);
  front.appendChild(ring);
  scene.appendChild(tilt);
  const form = apEl("form", "mmapc__form", { novalidate: "", "aria-label": "Card details" });
  const mk = (key, label, attrs, cls = "") => {
    const f = apEl("div", `mmap__f ${cls}`);
    const id = `${uid}-${key}`, eid = `${id}-e`;
    f.appendChild(apEl("label", "mmap__lab", { for: id }, label));
    const box = apEl("div", "mmap__in");
    const input = apEl("input", "", { id, "aria-describedby": eid, spellcheck: "false", ...attrs });
    box.appendChild(input);
    const err = apEl("div", "mmap__err", { id: eid });
    err.hidden = true;
    f.append(box, err);
    form.appendChild(f);
    return { f, box, input, err };
  };
  const num = mk("num", "Card number", { inputmode: "numeric", autocomplete: "cc-number", placeholder: "1234 1234 1234 1234" }, "mmapc__full mmapc__fnum");
  const bn = apEl("span", "mmapc__bn");
  const st = apEl("span", "mmapc__st", { "aria-hidden": "true" });
  st.innerHTML = apIcon("check", 13);
  num.box.append(bn, st);
  const exp = mk("exp", "Expiry", { inputmode: "numeric", autocomplete: "cc-exp", placeholder: "MM / YY" });
  const cvc = mk("cvc", "Security code", { inputmode: "numeric", autocomplete: "cc-csc", placeholder: "123" });
  const cvcHelp = apEl("div", "mmap__help");
  cvc.f.insertBefore(cvcHelp, cvc.err);
  cvc.input.setAttribute("aria-describedby", `${cvc.input.getAttribute("aria-describedby")} ${uid}-ch`);
  cvcHelp.id = `${uid}-ch`;
  const nm = askName ? mk("name", "Name on card", { autocomplete: "cc-name", placeholder: "As it is printed", autocapitalize: "words", spellcheck: "false" }, "mmapc__full") : null;
  const go = apEl("button", "mmap__btn mmapc__go", { type: "submit" });
  const goLabel = (t, icon = "lock") => go.innerHTML = `${apIcon(icon, 16)}<span>${apEsc(t)}</span>`;
  if (opts.submitLabel !== "") form.appendChild(go);
  const note = apEl("div", "mmapc__note", {}, "Your card details are sent encrypted and never stored on this page.");
  if (opts.submitLabel !== "") form.appendChild(note);
  root.append(scene, form);
  host.appendChild(root);
  let digits = "", brand = UNKNOWN, expM = 0, expY = 0, saved = false;
  const errors = {};
  const touched = /* @__PURE__ */ new Set();
  const maxLen = () => Math.max(...brand.lengths);
  const numberState = (final = false) => {
    const n = digits.length;
    if (!n) return "empty";
    if (brand.lengths.includes(n) && luhn(digits)) return "ok";
    if (n >= brand.full) return "bad";
    return final && brand.lengths.includes(n) ? "bad" : "short";
  };
  function setErr(k, f, msg, shake = false) {
    const had = errors[k];
    if (msg) errors[k] = msg;
    else delete errors[k];
    f.err.hidden = !msg;
    if (msg && had !== msg) f.err.innerHTML = `${apIcon("alert", 15)}<span>${apEsc(msg)}</span>`;
    f.box.classList.toggle("is-bad", !!msg);
    f.input.setAttribute("aria-invalid", String(!!msg));
    if (msg && shake && !reduced) apKick(f.box, "mmap__shake");
    if (msg && had !== msg) say(msg);
  }
  function checkNumber(final) {
    const s = numberState(final);
    st.classList.toggle("is-ok", s === "ok");
    if (s === "bad") setErr("num", num, "This card number is not valid. Check the digits.", true);
    else if (s === "short" && final) setErr("num", num, "This card number is incomplete.");
    else if (s === "empty" && final && touched.has("num")) setErr("num", num, "Enter your card number.");
    else setErr("num", num, "");
    return s === "ok";
  }
  function checkExp(final) {
    const raw = exp.input.value.replace(/\D/g, "");
    if (!raw) return final && touched.has("exp") ? (setErr("exp", exp, "Enter the expiry date."), false) : (setErr("exp", exp, ""), false);
    const m = parseInt(raw.slice(0, 2), 10);
    if (raw.length >= 2 && (m < 1 || m > 12)) return setErr("exp", exp, "The month should be 01 to 12.", true), false;
    if (raw.length < 4) return final ? (setErr("exp", exp, "This date is incomplete."), false) : (setErr("exp", exp, ""), false);
    const y = 2e3 + parseInt(raw.slice(2, 4), 10);
    const now = /* @__PURE__ */ new Date();
    const end = new Date(y, m, 1);
    if (end <= now) return setErr("exp", exp, "This card has expired.", true), false;
    if (y > now.getFullYear() + 20) return setErr("exp", exp, "Check the year.", true), false;
    expM = m;
    expY = y;
    setErr("exp", exp, "");
    return true;
  }
  function checkCvc(final) {
    const v = cvc.input.value;
    if (v.length === brand.cvc) return setErr("cvc", cvc, ""), true;
    if (final && (v.length || touched.has("cvc"))) setErr("cvc", cvc, v.length ? `Enter all ${brand.cvc} digits.` : "Enter the security code.");
    else setErr("cvc", cvc, "");
    return false;
  }
  function checkName(final) {
    if (!nm) return true;
    const v = nm.input.value.trim();
    if (!v && final && touched.has("name")) return setErr("name", nm, "Enter the name on the card."), false;
    setErr("name", nm, "");
    return !!v;
  }
  const complete = () => numberState() === "ok" && !!exp.input.value && !errors.exp && cvc.input.value.length === brand.cvc && (!nm || !!nm.input.value.trim()) && checkExpSilently();
  function checkExpSilently() {
    const raw = exp.input.value.replace(/\D/g, "");
    if (raw.length < 4) return false;
    const m = +raw.slice(0, 2), y = 2e3 + +raw.slice(2, 4);
    return m >= 1 && m <= 12 && new Date(y, m, 1) > /* @__PURE__ */ new Date();
  }
  function changed() {
    if (!saved && go.classList.contains("is-done")) go.classList.remove("is-done"), goLabel(opts.submitLabel || "Save card");
    opts.onChange?.({ brand: brand.id, complete: complete(), errors: { ...errors } });
  }
  let shownDigits = "";
  function drawNumber() {
    const ph = Math.max(brand.full, digits.length);
    const groups = [];
    let left = ph;
    for (const g of brand.groups) {
      if (left <= 0) break;
      groups.push(Math.min(g, left));
      left -= g;
    }
    if (left > 0) groups.push(left);
    numEl.replaceChildren();
    let i = 0;
    for (const g of groups) {
      const ge = apEl("span", "mmapc__grp");
      for (let k = 0; k < g; k++, i++) {
        const d = digits[i];
        const s = apEl("span", `mmapc__dg${d ? "" : " is-ph"}`, {}, d ?? "\u2022");
        if (d && shownDigits[i] !== d && !reduced) s.classList.add("is-in");
        ge.appendChild(s);
      }
      numEl.appendChild(ge);
    }
    shownDigits = digits;
  }
  function setBrand(b) {
    if (b === brand) return;
    brand = b;
    root.style.setProperty("--mmapc-c", b.color);
    root.classList.toggle("is-amex", b.id === "amex");
    brandEl.textContent = b.id === "unknown" ? "" : b.name;
    bn.textContent = b.id === "unknown" ? "" : b.name;
    cvc.input.placeholder = b.cvc === 4 ? "1234" : "123";
    cvc.input.maxLength = b.cvc;
    if (cvc.input.value.length > b.cvc) cvc.input.value = cvc.input.value.slice(0, b.cvc);
    cvcHelp.textContent = b.id === "amex" ? "4 digits on the front" : "3 digits on the back";
    num.input.setAttribute("aria-label", b.id === "unknown" ? "Card number" : `Card number, ${b.name}`);
    if (b.id !== "unknown") say(b.name);
    drawCvc();
  }
  function drawExp() {
    const raw = exp.input.value.replace(/\D/g, "");
    expEl.innerHTML = `<span class="mmapc__lbl">Valid thru</span>${raw.length ? apEsc(raw.slice(0, 2).padEnd(2, "\u2022") + "/" + raw.slice(2, 4).padEnd(2, "\u2022")) : "MM/YY"}`;
  }
  function drawCvc() {
    const v = cvc.input.value;
    const t = v.padEnd(brand.cvc, "\u2022");
    sig.innerHTML = `<span>${apEsc(nm?.input.value.trim().split(/\s+/)[0] ?? "")}</span>&nbsp;&nbsp;<b>${apEsc(t)}</b>`;
    fcvc.textContent = t;
  }
  const drawName = () => nameEl.innerHTML = `<span class="mmapc__lbl">Card holder</span>${apEsc(nm?.input.value.trim() || "Your name")}`;
  const rp = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, w: { x: 0, v: 0 }, h: { x: 0, v: 0 } };
  let rt = { x: 0, y: 0, w: 0, h: 0 }, ringOn = false;
  const tp = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 } };
  let tx = 0, ty = 0;
  const loop = apLoop(root, (dt) => {
    let m = false;
    for (const k of ["x", "y", "w", "h"]) m = apSpring(rp[k], rt[k], dt, 320, 28) || m;
    ring.style.transform = `translate(${rp.x.x}px,${rp.y.x}px)`;
    ring.style.width = `${rp.w.x}px`;
    ring.style.height = `${rp.h.x}px`;
    m = apSpring(tp.x, tx, dt, 120, 14) || m;
    m = apSpring(tp.y, ty, dt, 120, 14) || m;
    tilt.style.transform = `rotateX(${tp.y.x.toFixed(2)}deg) rotateY(${tp.x.x.toFixed(2)}deg)`;
    front.style.setProperty("--mmapc-lx", `${30 - tp.x.x * 4}%`);
    front.style.setProperty("--mmapc-ly", `${tp.y.x * 5}%`);
    return m;
  });
  function mark(part) {
    const back = part === "cvc" && brand.id !== "amex";
    root.classList.toggle("is-back", back);
    if (!part || back) {
      ringOn = false;
      ring.classList.remove("is-on");
      return;
    }
    const el = part === "num" ? numEl : part === "exp" ? expEl : part === "name" ? nameEl : fcvc;
    const pad = 7;
    const next = { x: el.offsetLeft - pad, y: el.offsetTop - pad, w: el.offsetWidth + pad * 2, h: el.offsetHeight + pad * 2 };
    if (part === "name") next.w = Math.max(next.w, front.offsetWidth * 0.5);
    rt = next;
    if (!ringOn || reduced) for (const kk of ["x", "y", "w", "h"]) rp[kk].x = next[kk], rp[kk].v = 0;
    ringOn = true;
    ring.classList.add("is-on");
    loop.kick();
  }
  scene.addEventListener("pointermove", (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = scene.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 14;
    ty = -((e.clientY - r.top) / r.height - 0.5) * 12;
    loop.kick();
  });
  scene.addEventListener("pointerleave", () => (tx = 0, ty = 0, loop.kick()));
  function writeNumber(raw, caretDigits) {
    const b = cardBrand(raw.replace(/\D/g, ""));
    const d = raw.replace(/\D/g, "").slice(0, Math.max(...b.lengths));
    digits = d;
    setBrand(b);
    const text = group(d, b.groups);
    num.input.value = text;
    let pos = text.length;
    for (let i = 0, seen = 0; i < text.length; i++) {
      if (seen === caretDigits) {
        pos = i;
        break;
      }
      if (/\d/.test(text[i])) seen++;
    }
    if (document.activeElement === num.input) num.input.setSelectionRange(pos, pos);
    drawNumber();
  }
  num.input.addEventListener("input", () => {
    const v = num.input.value, c = num.input.selectionStart ?? v.length;
    writeNumber(v, v.slice(0, c).replace(/\D/g, "").length);
    saved = false;
    const ok = checkNumber(false);
    if (ok && document.activeElement === num.input && (digits.length === brand.full || digits.length === maxLen())) exp.input.focus();
    changed();
  });
  num.input.addEventListener("keydown", (e) => {
    const v = num.input.value, a = num.input.selectionStart ?? 0, b = num.input.selectionEnd ?? 0;
    if (e.key === "Backspace" && a === b && a > 0 && v[a - 1] === " ") {
      e.preventDefault();
      const before = v.slice(0, a - 2) + v.slice(a);
      writeNumber(before, v.slice(0, a - 2).replace(/\D/g, "").length);
      checkNumber(false);
      changed();
    }
  });
  num.input.addEventListener("paste", (e) => {
    const t = e.clipboardData?.getData("text") ?? "";
    if (!/\d/.test(t)) return;
    e.preventDefault();
    const v = num.input.value, a = num.input.selectionStart ?? 0, b = num.input.selectionEnd ?? 0;
    const next = v.slice(0, a) + t.replace(/\D/g, "") + v.slice(b);
    writeNumber(next, (v.slice(0, a) + t).replace(/\D/g, "").length);
    checkNumber(false);
    changed();
  });
  exp.input.addEventListener("input", () => {
    let raw = exp.input.value.replace(/\D/g, "").slice(0, 4);
    const del = (exp.input.dataset.prev ?? "").length > exp.input.value.length;
    if (raw.length === 1 && +raw > 1 && !del) raw = "0" + raw;
    exp.input.value = raw.length > 2 || raw.length === 2 && !del ? `${raw.slice(0, 2)} / ${raw.slice(2)}` : raw;
    exp.input.dataset.prev = exp.input.value;
    drawExp();
    saved = false;
    const ok = checkExp(false);
    if (ok && document.activeElement === exp.input) cvc.input.focus();
    changed();
  });
  cvc.input.addEventListener("input", () => {
    cvc.input.value = cvc.input.value.replace(/\D/g, "").slice(0, brand.cvc);
    drawCvc();
    saved = false;
    const ok = checkCvc(false);
    if (ok && nm && document.activeElement === cvc.input) nm.input.focus();
    changed();
  });
  nm?.input.addEventListener("input", () => (drawName(), drawCvc(), saved = false, checkName(false), changed()));
  const parts = [
    [num.input, "num", checkNumber],
    [exp.input, "exp", checkExp],
    [cvc.input, "cvc", checkCvc],
    ...nm ? [[nm.input, "name", checkName]] : []
  ];
  for (const [el, part, check] of parts) {
    el.addEventListener("focus", () => mark(part));
    el.addEventListener("blur", () => {
      touched.add(part);
      if (el.value) check(true);
      window.setTimeout(() => !form.contains(document.activeElement) && mark(null), 0);
    });
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    parts.forEach(([, p, c]) => (touched.add(p), c(true)));
    if (!complete()) {
      const first = parts.find(([, p]) => errors[p]);
      first?.[0].focus();
      return;
    }
    const card = { brand: brand.id, number: digits, last4: digits.slice(-4), expMonth: expM, expYear: expY, cvc: cvc.input.value, name: nm?.input.value.trim() ?? "" };
    go.disabled = true;
    goLabel("Saving");
    try {
      await opts.onSubmit?.(card);
      saved = true;
      go.classList.add("is-done");
      goLabel(`${brand.id === "unknown" ? "Card" : brand.name} ending ${card.last4} saved`, "check");
      say(`${brand.name} ending ${card.last4} saved`);
    } catch {
      goLabel(opts.submitLabel || "Save card");
      say("The card could not be saved. Try again.");
    }
    go.disabled = false;
  });
  function clear() {
    digits = "";
    shownDigits = "";
    saved = false;
    num.input.value = exp.input.value = cvc.input.value = "";
    exp.input.dataset.prev = "";
    if (nm) nm.input.value = "";
    for (const [, p] of parts) delete errors[p];
    [num, exp, cvc, ...nm ? [nm] : []].forEach((f) => (f.err.hidden = true, f.box.classList.remove("is-bad")));
    touched.clear();
    brand = BRANDS[0];
    setBrand(UNKNOWN);
    st.classList.remove("is-ok");
    go.classList.remove("is-done");
    goLabel(opts.submitLabel || "Save card");
    drawNumber();
    drawExp();
    drawName();
    drawCvc();
    changed();
  }
  clear();
  if (opts.prefill) {
    const p = opts.prefill;
    if (p.number) writeNumber(p.number, p.number.replace(/\D/g, "").length), checkNumber(false);
    if (p.expiry) exp.input.value = p.expiry, exp.input.dispatchEvent(new Event("input"));
    if (p.name && nm) nm.input.value = p.name, nm.input.dispatchEvent(new Event("input"));
    shownDigits = digits;
    drawNumber();
    changed();
  }
  const T = apTimers();
  const hold = opts.autoplay ? apHold(root) : () => {
  };
  const typeNum = (s, from = 0, step = 55) => [...s].forEach((ch, i) => T.at(from + step * (i + 1), () => (writeNumber(digits + ch, digits.length + 1), checkNumber(false), changed(), hold())));
  const typeTo = (input, s, from = 0, step = 70) => [...s].forEach((ch, i) => T.at(from + step * (i + 1), () => (input.value += ch, input.dispatchEvent(new Event("input")))));
  const script = [
    () => (clear(), mark("num"), typeNum("378282246310005", 100, 50)),
    () => {
    },
    () => (writeNumber("", 0), checkNumber(false), typeNum("4242424242424241", 0, 45)),
    () => {
      writeNumber(digits.slice(0, -1), digits.length - 1);
      checkNumber(false);
      T.at(260, () => (writeNumber(digits + "2", digits.length + 1), checkNumber(false), changed()));
    },
    () => (mark("exp"), typeTo(exp.input, "0829", 120, 120)),
    () => (mark("cvc"), typeTo(cvc.input, "314", 500, 140)),
    () => (mark("name"), nm && typeTo(nm.input, "Ayesha Khan", 400, 60)),
    () => (mark(null), apPress(go), T.at(160, () => form.requestSubmit())),
    () => {
    }
  ];
  const stopAuto = apAutoplay(
    root,
    opts.autoplay,
    (n) => {
      T.clear();
      script[n % script.length]();
    },
    () => (T.clear(), mark(null))
  );
  return {
    get brand() {
      return brand.id;
    },
    get complete() {
      return complete();
    },
    clear,
    focus: () => num.input.focus(),
    destroy() {
      stopAuto();
      T.clear();
      loop.stop();
      root.remove();
    }
  };
}
function accentStyle(accent) {
  return { "--intake-accent": accent, "--intake-ink": inkFor(accent) };
}
function inkFor(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#0b2410";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#0b2410" : "#ffffff";
}
export {
  AP_ICON,
  accentStyle,
  apAnnouncer,
  apAutoplay,
  apBox,
  apClamp,
  apDismiss,
  apEl,
  apEsc,
  apHold,
  apIcon,
  apId,
  apKick,
  apLoop,
  apPress,
  apReduced,
  apRoll,
  apRoot,
  apSpring,
  apTimers,
  apType,
  cardBrand,
  createCreditCardInput,
  intakeInjectCss,
  luhn
};
