/*!
 * Scan Results · Motionmart · Seek pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Search results that visibly re-rank. Change the query and every result slides to its new rank
 * (FLIP on springs), new ones fade in, dropped ones fold away, and a scanning light passes down the
 * list once, inking the matched words as it reaches each result. The count is announced. Bring
 * your own documents. No dependencies.
 */
const CSS = `
.mmses{width:520px;max-width:100%;padding:18px}
.mmses__meta{margin:10px 2px 8px;font-size:12px;color:var(--mmse-soft);font-variant-numeric:tabular-nums}
.mmses__list{position:relative;height:330px;overflow:hidden}
.mmses__r{position:absolute;left:0;right:0;top:0;padding:10px 12px;border-radius:12px;will-change:transform,opacity}
.mmses__r small{display:block;font:400 11px/1.3 var(--mmse-num);color:var(--mmse-soft)}
.mmses__r b{display:block;font-size:15px;font-weight:500}
.mmses__r p{margin:2px 0 0;font-size:13px;color:var(--mmse-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmses__r mark{background-size:var(--ink,0%) 2px;transition:background-size .35s cubic-bezier(.2,.9,.3,1)}
.mmses__r.is-lit mark{--ink:100%}
.mmses__scan{position:absolute;left:0;right:0;top:0;height:60px;background:linear-gradient(transparent,color-mix(in srgb,var(--mmse-a) 14%,transparent) 60%,transparent);pointer-events:none;opacity:0}
.mmses__none{position:absolute;inset:40px 0 0;text-align:center;font-size:14px;color:var(--mmse-soft)}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmses-css")) return;
  const s = document.createElement("style");
  s.id = "mmses-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const DOCS = [
  { title: "Refund policy", text: "How refunds work for annual and monthly plans.", path: "Help \xB7 Billing" },
  { title: "Invoices and receipts", text: "Download invoices, add a VAT number, change billing email.", path: "Help \xB7 Billing" },
  { title: "Invite your team", text: "Send invites, set roles and remove members.", path: "Guides \xB7 Teams" },
  { title: "Single sign-on", text: "Set up SSO with Okta, Google or Azure for your team.", path: "Guides \xB7 Security" },
  { title: "Export your data", text: "Export projects to CSV or JSON at any time.", path: "Guides \xB7 Data" },
  { title: "Change your plan", text: "Upgrade, downgrade or cancel. Billing is prorated.", path: "Help \xB7 Billing" },
  { title: "API keys", text: "Create and rotate keys for the REST API.", path: "Developers" },
  { title: "Two-factor login", text: "Protect your account with an authenticator app.", path: "Guides \xB7 Security" }
];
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
function createScanResults(host, opts = {}) {
  seekInjectCss();
  injectCss();
  const docs = opts.docs?.length ? opts.docs : DOCS;
  const root = document.createElement("div");
  root.className = `mmses mmse mmse-card${opts.theme === "light" ? " is-light" : ""}`;
  root.innerHTML = `<label class="mmse-input">${SEEK_ICON}<input type="search" aria-label="Search help" placeholder="Search help articles" spellcheck="false"></label><p class="mmses__meta" aria-live="polite"></p><div class="mmses__list" role="list"><span class="mmses__scan" aria-hidden="true"></span></div>`;
  host.append(root);
  const input = root.querySelector("input");
  const meta = root.querySelector(".mmses__meta");
  const list = root.querySelector(".mmses__list");
  const scanEl = root.querySelector(".mmses__scan");
  const views = docs.map((d) => {
    const el = document.createElement("article");
    el.className = "mmses__r";
    el.setAttribute("role", "listitem");
    list.append(el);
    return { d, el, y: { x: 0, v: 0 }, o: 0, on: false, rank: 0 };
  });
  const ROW = 66;
  let scan = -1, user = false;
  const search = (q) => {
    const scored = views.map((v) => {
      const mt = seekMatch(q, v.d.title, 2), mx = q.trim() ? seekMatch(q, v.d.text, 1) : null, mp = q.trim() ? seekMatch(q, v.d.path ?? "", 1) : null;
      const score = Math.max(mt ? mt.score + 20 : -1, mx ? mx.score : -1, mp ? mp.score - 10 : -1);
      return { v, mt, mx, mp, score };
    });
    const hits = q.trim() ? scored.filter((s) => s.score >= 0).sort((a, b) => b.score - a.score) : scored;
    scored.forEach((s) => s.v.on = hits.includes(s));
    hits.forEach((s, i) => {
      s.v.rank = i;
      s.v.el.innerHTML = `<small>${s.mp ? seekMark(s.v.d.path ?? "", s.mp.ranges) : seekEsc(s.v.d.path ?? "")}</small><b>${s.mt ? seekMark(s.v.d.title, s.mt.ranges) : seekEsc(s.v.d.title)}</b><p>${s.mx ? seekMark(s.v.d.text, s.mx.ranges) : seekEsc(s.v.d.text)}</p>`;
      s.v.el.classList.remove("is-lit");
    });
    meta.textContent = q.trim() ? `${hits.length} result${hits.length === 1 ? "" : "s"} for \u201C${q}\u201D` : `${docs.length} articles`;
    list.querySelector(".mmses__none")?.remove();
    if (!hits.length) list.insertAdjacentHTML("beforeend", `<p class="mmses__none">Nothing for \u201C${seekEsc(q)}\u201D. Try \u201Cbilling\u201D or \u201Cteam\u201D.</p>`);
    scan = seekReduced() ? 99 : 0;
  };
  input.addEventListener("input", () => (user = true, search(input.value)));
  search(opts.query ?? "");
  views.forEach((v) => v.y.x = v.rank * ROW);
  let t = 0, ai = 0, cancel = null;
  const typeIt = (s) => (cancel?.(), input.value = "", cancel = seekType(input, s, () => search(input.value), 100));
  const plan = [[0.6, () => typeIt("billing")], [3, () => typeIt("team")], [5.2, () => typeIt("sec")], [7.4, () => typeIt("")]];
  const stop = seekLoop(root, (dt) => {
    const still = seekReduced();
    if (opts.autoplay && !user) {
      t += dt;
      while (ai < plan.length && t >= plan[ai][0]) plan[ai++][1]();
      if (t > 8.6) t = 0, ai = 0;
    }
    views.forEach((v) => {
      const ty = v.rank * ROW;
      if (still) v.y.x = ty;
      else seekSpring(v.y, ty, 220, 22, dt);
      v.o = Math.max(0, Math.min(1, v.o + dt * (v.on ? 4 : -5)));
      v.el.style.transform = `translateY(${v.y.x.toFixed(1)}px) scale(${(0.96 + 0.04 * v.o).toFixed(3)})`;
      v.el.style.opacity = String(v.o);
      v.el.style.pointerEvents = v.on ? "" : "none";
    });
    if (scan >= 0) {
      scan += dt * 900;
      scanEl.style.opacity = scan < list.clientHeight ? "1" : "0";
      scanEl.style.transform = `translateY(${(scan - 30).toFixed(1)}px)`;
      views.forEach((v) => v.on && v.y.x < scan - 20 && v.el.classList.add("is-lit"));
      if (scan > list.clientHeight + 60) scan = -1;
    }
  });
  return {
    search: (q) => (user = true, input.value = q, search(q)),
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
  createScanResults,
  seekBox,
  seekEsc,
  seekLoop,
  seekMark,
  seekMatch,
  seekReduced,
  seekSpring,
  seekType
};
