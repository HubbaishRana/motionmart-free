/*!
 * Recent Searches · Motionmart · Seek pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * The panel that opens before you type: recent searches and what is trending. Recents drop in one
 * after another; removing one collapses its row so the rest close up; picking one types itself into
 * the box letter by letter and runs. New searches join the top of the list. Kept in memory, or
 * pass `storageKey` to keep them in localStorage. No dependencies.
 */
const CSS = `
.mmser{width:440px;max-width:100%;padding:18px}
.mmser__panel{margin-top:8px;padding:6px;border-radius:16px;background:var(--mmse-raise);box-shadow:0 18px 40px -18px rgb(0 0 0/.7),inset 0 0 0 1px var(--mmse-line);transform-origin:50% 0;transition:opacity .2s,transform .3s cubic-bezier(.2,.9,.3,1.2)}
.mmser__panel.is-closed{opacity:0;transform:translateY(-6px) scale(.98);pointer-events:none}
.mmser__h{display:flex;justify-content:space-between;align-items:center;padding:8px 10px 4px;font-size:11px;color:var(--mmse-soft)}
.mmser__h button{border:0;background:none;color:var(--mmse-soft);font-size:11px;cursor:pointer;text-decoration:underline}
.mmser__list{list-style:none;margin:0;padding:0}
.mmser__list li{display:grid;grid-template-rows:1fr;transition:grid-template-rows .3s cubic-bezier(.2,.9,.3,1),opacity .25s}
.mmser__list li.is-gone{grid-template-rows:0fr;opacity:0}
.mmser__list li > div{overflow:hidden}
.mmser__row{display:flex;align-items:center;gap:10px;height:40px;padding:0 6px 0 10px;border-radius:10px;cursor:pointer;animation:mmser-in .35s cubic-bezier(.2,.9,.3,1) both}
.mmser__row:hover{background:var(--mmse-field)}
.mmser__row svg{flex:none;color:var(--mmse-soft)}
.mmser__row > span{flex:1;min-width:0;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmser__row > button{width:28px;height:28px;border:0;border-radius:8px;background:none;color:var(--mmse-soft);cursor:pointer;opacity:.6}
.mmser__row > button:hover{opacity:1;background:var(--mmse-line)}
@keyframes mmser-in{from{opacity:0;transform:translateY(8px)}}
.mmser__trend{display:flex;flex-wrap:wrap;gap:6px;padding:4px 10px 10px}
.mmser__trend button{height:30px;padding:0 12px;border:0;border-radius:15px;background:var(--mmse-field);box-shadow:inset 0 0 0 1px var(--mmse-line);font-size:13px;cursor:pointer}
.mmser__trend button::before{content:"\u2197 ";color:var(--mmse-a)}
.mmser__out{margin-top:12px;min-height:20px;font-size:13px;color:var(--mmse-soft)}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmser-css")) return;
  const s = document.createElement("style");
  s.id = "mmser-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const CLOCK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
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
function createRecentSearches(host, opts = {}) {
  seekInjectCss();
  injectCss();
  const read = () => {
    try {
      return opts.storageKey ? JSON.parse(localStorage.getItem(opts.storageKey) ?? "null") : null;
    } catch {
      return null;
    }
  };
  let recent = read() ?? opts.recent ?? ["running shoes", "linen shirt", "rain jacket women", "wireless earbuds"];
  const trending = opts.trending ?? ["gift cards", "winter boots", "desk lamp", "yoga mat"];
  const root = document.createElement("div");
  root.className = `mmser mmse mmse-card${opts.theme === "light" ? " is-light" : ""}`;
  root.innerHTML = `<form><label class="mmse-input">${SEEK_ICON}<input type="search" aria-label="Search the shop" placeholder="Search the shop" autocomplete="off"></label></form><div class="mmser__panel is-closed"><div class="mmser__h"><span>Recent</span><button type="button">Clear</button></div><ul class="mmser__list"></ul><div class="mmser__h"><span>Trending</span></div><div class="mmser__trend">${trending.map((t2) => `<button type="button">${seekEsc(t2)}</button>`).join("")}</div></div><p class="mmser__out" aria-live="polite"></p>`;
  host.append(root);
  const input = root.querySelector("input");
  const panel = root.querySelector(".mmser__panel");
  const list = root.querySelector(".mmser__list");
  const out = root.querySelector(".mmser__out");
  let user = false, cancel = null;
  const save = () => {
    try {
      if (opts.storageKey) localStorage.setItem(opts.storageKey, JSON.stringify(recent));
    } catch {
    }
  };
  const render = () => {
    list.innerHTML = recent.slice(0, 6).map((r, i) => `<li><div><div class="mmser__row" style="animation-delay:${i * 0.04}s" tabindex="0" role="button">${CLOCK}<span>${seekEsc(r)}</span><button type="button" aria-label="Remove ${seekEsc(r)}">\u2715</button></div></div></li>`).join("");
    [...list.querySelectorAll("li")].forEach((li, i) => {
      const r = recent[i];
      const row = li.querySelector(".mmser__row");
      row.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        user = true;
        pick(r);
      });
      row.addEventListener("keydown", (e) => e.key === "Enter" && (user = true, pick(r)));
      li.querySelector("button").addEventListener("click", () => (user = true, remove(li, r)));
    });
  };
  const remove = (li, r) => {
    li.classList.add("is-gone");
    setTimeout(() => (recent = recent.filter((x) => x !== r), save(), render()), seekReduced() ? 0 : 300);
  };
  const run = (q) => {
    q = q.trim();
    if (!q) return;
    recent = [q, ...recent.filter((x) => x !== q)].slice(0, 8);
    save();
    out.textContent = `Showing results for \u201C${q}\u201D`;
    panel.classList.add("is-closed");
    opts.onSearch?.(q);
  };
  const pick = (q) => {
    cancel?.();
    input.value = "";
    cancel = seekType(input, q, () => input.value === q && setTimeout(() => run(q), 200), seekReduced() ? 1 : 35);
  };
  input.addEventListener("focus", () => (render(), panel.classList.remove("is-closed")));
  input.addEventListener("blur", () => setTimeout(() => !root.contains(document.activeElement) && panel.classList.add("is-closed"), 150));
  root.querySelector("form").addEventListener("submit", (e) => (e.preventDefault(), user = true, run(input.value)));
  root.querySelector(".mmser__h button").addEventListener("click", () => (user = true, list.querySelectorAll("li").forEach((li) => li.classList.add("is-gone")), setTimeout(() => (recent = [], save(), render()), 300)));
  root.querySelectorAll(".mmser__trend button").forEach((b) => b.addEventListener("click", () => (user = true, pick(b.textContent))));
  input.addEventListener("keydown", () => user = true);
  render();
  let t = 0, ai = 0;
  const base = [...recent];
  const plan = [[0.6, () => (render(), panel.classList.remove("is-closed"))], [1.8, () => list.querySelectorAll("li")[2] && remove(list.querySelectorAll("li")[2], recent[2])], [3, () => pick(recent[1] ?? "linen shirt")], [5, () => (input.value = "", render(), panel.classList.remove("is-closed"), out.textContent = "")], [6.2, () => pick("winter boots")], [8, () => (recent = [...base], input.value = "", out.textContent = "", render())]];
  const stop = seekLoop(root, (dt) => {
    if (opts.autoplay && !user) {
      t += dt;
      while (ai < plan.length && t >= plan[ai][0]) plan[ai++][1]();
      if (t > 8.4) t = 0, ai = 0;
    }
  });
  return {
    destroy() {
      stop();
      cancel?.();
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
  createRecentSearches,
  seekBox,
  seekEsc,
  seekLoop,
  seekMark,
  seekMatch,
  seekReduced,
  seekSpring,
  seekType
};
