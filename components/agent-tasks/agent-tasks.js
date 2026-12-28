/*!
 * Agent Task List · Motionmart · Muse pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * The steps an AI agent takes, shown as work you can check. Each step fills a thin progress line while it runs,
 * then writes what it did in plain words; steps that changed text open to show their edits as struck and inserted
 * lines; any finished step can be undone, and the whole run paused. Framework-free: the React, Vue and HTML
 * exports all wrap this one file. No dependencies.
 */
const CSS = `
.mmmea{width:420px;padding:18px;display:flex;flex-direction:column;gap:12px}
.mmmea > .mmmea__h{display:flex;align-items:center;gap:10px}
.mmmea > .mmmea__h > div{flex:1;min-width:0}
.mmmea > .mmmea__h > div > b{display:block;font-weight:500}
.mmmea > .mmmea__h > div > span{font-size:13px}
.mmmea > ol{margin:0;padding:0;list-style:none;display:flex;flex-direction:column}
.mmmea > ol > li{position:relative;display:grid;grid-template-columns:22px 1fr auto;gap:2px 10px;padding:9px 0;border-top:1px solid var(--mmme-line)}
.mmmea > ol > li:first-child{border-top:0}
.mmmea > ol > li > svg{grid-row:span 2;width:20px;height:20px;margin-top:1px;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.mmmea > ol > li > svg > circle{stroke:var(--mmme-line)}
.mmmea > ol > li > svg > path{stroke:var(--mmme-ink);stroke-dasharray:16;stroke-dashoffset:16;transition:stroke-dashoffset .3s ease-out .05s}
.mmmea > ol > li.is-done > svg > circle{fill:var(--mmme-a);stroke:var(--mmme-a)}
.mmmea > ol > li.is-done > svg > path{stroke-dashoffset:0}
.mmmea > ol > li.is-run > svg > circle{stroke:var(--mmme-mark)}
.mmmea > ol > li > .mmmea__l{min-width:0}
.mmmea > ol > li.is-wait > .mmmea__l{color:var(--mmme-soft)}
.mmmea > ol > li > .mmmea__x{display:flex;gap:6px}
.mmmea > ol > li > .mmmea__x > button{height:24px;padding:0 8px;border-radius:7px;font-size:12px;color:var(--mmme-soft);box-shadow:inset 0 0 0 1px var(--mmme-line)}
.mmmea > ol > li > .mmmea__log{grid-column:2 / 4;font-size:13px;color:var(--mmme-soft);min-height:0}
.mmmea > ol > li > .mmmea__pr{position:absolute;left:32px;right:0;bottom:-1px;height:2px;background:var(--mmme-mark);transform-origin:0 50%;transform:scaleX(0)}
.mmmea > ol > li > .mmmea__ed{grid-column:2 / 4;display:flex;flex-direction:column;gap:4px;margin-top:6px;padding:10px;border-radius:10px;background:var(--mmme-card2);font-size:13px}
.mmmea > ol > li.is-undone > .mmmea__l{text-decoration:line-through;color:var(--mmme-soft)}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmmea-css")) return;
  const s = document.createElement("style");
  s.id = "mmmea-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const STEPS = [
  { label: "Read invoices.csv and payments.csv", log: "Read 214 invoices and 198 payments." },
  { label: "Match payments to invoices", log: "Matched 191 payments by amount and reference." },
  { label: "Flag what does not match", log: "7 payments have no invoice; 23 invoices are unpaid." },
  { label: "Draft reminder emails", log: "Drafted 23 reminders. 2 edits to the template:", edits: [["Dear customer,", "Hi Marta,"], ["Please pay immediately.", "Could you settle invoice 1042 by Friday?"]] },
  { label: "Update the ledger", log: "Marked 191 invoices as paid." }
];
const ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.4"/><path d="M6.2 10.2l2.6 2.6 5-5"/></svg>';
const MUSE_CSS = `
.mmme,.mmme *,.mmme *::before,.mmme *::after{box-sizing:border-box}
.mmme{--mmme-a:var(--muse-accent,#72ff47);--mmme-ink:var(--muse-ink,#0d2a00);--mmme-tx:#ececef;--mmme-soft:rgb(236 236 239/.58);--mmme-line:rgb(255 255 255/.1);--mmme-card:#16171b;--mmme-card2:#1e1f25;--mmme-mark:var(--mmme-a);
position:relative;display:inline-block;vertical-align:middle;-webkit-tap-highlight-color:transparent;font:400 15px/1.6 var(--mm-font-body,system-ui,sans-serif);color:var(--mmme-tx);text-wrap:pretty}
:where([data-theme=light]) .mmme,.mmme.mmme--light{--mmme-tx:#18181d;--mmme-soft:rgb(24 24 29/.56);--mmme-line:rgb(20 20 30/.11);--mmme-card:#ffffff;--mmme-card2:#f4f5f7;--mmme-mark:color-mix(in srgb,var(--mmme-a) 58%,#000)}
:where(.mmme) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmme :focus-visible{outline:2px solid var(--mmme-tx);outline-offset:3px;border-radius:4px}
.mmme-card{max-width:100%;border-radius:16px;background:var(--mmme-card);box-shadow:inset 0 0 0 1px var(--mmme-line),0 10px 24px rgb(0 0 0/.16)}
.mmme-soft{color:var(--mmme-soft)}
.mmme-btn{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:9px;background:var(--mmme-card2);box-shadow:inset 0 0 0 1px var(--mmme-line);font-size:13px;transition:background-color .2s,transform .15s;touch-action:manipulation}
.mmme-btn:active{transform:scale(.96)}
.mmme-btn[aria-disabled=true]{opacity:.45;cursor:not-allowed}
.mmme-btn.is-main{background:var(--mmme-a);color:var(--mmme-ink);box-shadow:none;font-weight:500}
.mmme-del{position:relative;display:inline;color:var(--mmme-soft);transition:opacity .25s}
.mmme-del::after{content:"";position:absolute;left:-1px;right:-1px;top:54%;height:1.6px;border-radius:1px;background:currentColor;transform-origin:0 50%;transform:scaleX(var(--s,1));transition:transform .28s cubic-bezier(.3,.7,.3,1)}
.mmme-ins{color:var(--mmme-tx);text-decoration:underline 2px var(--mmme-mark);text-underline-offset:3px;text-decoration-skip-ink:none}
.mmme-dels + .mmme-ins,.mmme-ins + .mmme-dels{margin-left:.28em}
.mmme-caret{display:inline-block;width:2px;height:1.15em;margin:0 -1px;vertical-align:-.18em;background:var(--mmme-mark);border-radius:1px}
.mmme-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
function museInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmme-css")) return;
  const s = document.createElement("style");
  s.id = "mmme-css";
  s.textContent = MUSE_CSS;
  document.head.appendChild(s);
}
const meReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const meTokens = (s) => s.match(/[\p{L}\p{N}'’-]+\s*|[^\s\p{L}\p{N}]+\s*|\s+/gu) ?? [];
function meDiff(a, b) {
  const A = meTokens(a), B = meTokens(b), n = A.length, m = B.length;
  const key = (s) => s.trim().toLowerCase();
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i2 = n - 1; i2 >= 0; i2--) for (let j2 = m - 1; j2 >= 0; j2--) L[i2][j2] = key(A[i2]) === key(B[j2]) ? L[i2 + 1][j2 + 1] + 1 : Math.max(L[i2 + 1][j2], L[i2][j2 + 1]);
  const ops = [];
  const push = (t, w) => {
    const last = ops[ops.length - 1];
    if (last && last.t === t) last.w += w;
    else ops.push({ t, w });
  };
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (key(A[i]) === key(B[j])) push("eq", B[j]), i++, j++;
    else if (L[i + 1][j] >= L[i][j + 1]) push("del", A[i++]);
    else push("ins", B[j++]);
  }
  while (i < n) push("del", A[i++]);
  while (j < m) push("ins", B[j++]);
  let prev = "";
  for (const o of ops) {
    if (o.t === "del" && prev && !/\s$/.test(prev) && !/^\s/.test(o.w) && /^[\p{L}\p{N}]/u.test(o.w)) o.w = " " + o.w;
    if (o.t !== "del") prev = o.w;
  }
  return ops;
}
const meWait = (ms) => new Promise((r) => window.setTimeout(r, meReduced() ? 0 : ms));
async function meType(el, text, cps = 38, alive = () => true) {
  if (meReduced()) {
    el.textContent += text;
    return;
  }
  for (const ch of text) {
    if (!alive()) return;
    el.textContent += ch;
    const base = 1e3 / cps;
    await meWait(/[,;:]/.test(ch) ? base * 5 : /[.!?]/.test(ch) ? base * 8 : ch === " " ? base * 1.6 : base * (0.6 + Math.random() * 0.8));
  }
}
async function mePlay(el, ops, o = {}) {
  el.textContent = "";
  const alive = o.alive ?? (() => true);
  const spans = [];
  for (const op of ops) {
    const s = document.createElement("span");
    if (op.t === "ins") s.className = "mmme-ins";
    if (op.t === "del") s.className = "mmme-dels";
    if (op.t === "del")
      for (const w of meTokens(op.w)) {
        const d = document.createElement("span");
        d.className = "mmme-del";
        d.style.setProperty("--s", "0");
        d.textContent = w;
        s.appendChild(d);
      }
    else s.textContent = op.t === "ins" ? "" : op.w;
    el.appendChild(s);
    spans.push({ op, el: s });
  }
  const caret = document.createElement("i");
  caret.className = "mmme-caret";
  caret.setAttribute("aria-hidden", "true");
  for (const { op, el: s } of spans) {
    if (!alive()) break;
    if (op.t === "del") {
      for (const w of Array.from(s.children)) {
        w.style.setProperty("--s", "1");
        await meWait(Math.min(90, 30 + (w.textContent ?? "").length * 8));
      }
      await meWait(140);
    } else if (op.t === "ins") {
      if (o.caret !== false) s.after(caret);
      await meType(s, op.w, o.cps ?? 42, alive);
      await meWait(120);
    }
  }
  caret.remove();
  if (meReduced()) el.querySelectorAll(".mmme-del").forEach((w) => w.style.setProperty("--s", "1"));
  return spans;
}
async function meSettle(el) {
  el.querySelectorAll(".mmme-del").forEach((s) => s.style.opacity = "0");
  await meWait(260);
  el.querySelectorAll(".mmme-dels,.mmme-del").forEach((s) => s.remove());
  el.querySelectorAll(".mmme-ins").forEach((s) => s.classList.remove("mmme-ins"));
  el.normalize();
}
function meAutoplay(el, ms, fn) {
  if (!ms) return () => {
  };
  let seen = true;
  const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => seen = !!e?.isIntersecting) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && fn(), ms);
  return () => (clearInterval(t), io?.disconnect());
}
const meSay = (live, msg) => {
  live.textContent = "";
  window.setTimeout(() => live.textContent = msg, 60);
};
function createAgentTasks(host, opts = {}) {
  museInjectCss();
  injectCss();
  const steps = opts.steps && opts.steps.length ? opts.steps : STEPS;
  let at = 0, paused = !(opts.running ?? true), token = 0, finished = false;
  const root = document.createElement("div");
  root.className = "mmme mmmea mmme-card";
  const h = document.createElement("div");
  h.className = "mmmea__h";
  h.innerHTML = '<div><b></b><span class="mmme-soft" aria-live="polite"></span></div>';
  h.querySelector("b").textContent = opts.title ?? "Reconcile March invoices";
  const status = h.querySelector("span");
  const pb = document.createElement("button");
  pb.type = "button";
  pb.className = "mmme-btn";
  h.appendChild(pb);
  const ol = document.createElement("ol");
  root.append(h, ol);
  host.appendChild(root);
  const rows = steps.map((s) => {
    const li = document.createElement("li");
    li.className = "is-wait";
    li.innerHTML = `${ICON}<span class="mmmea__l"></span><span class="mmmea__x"></span><span class="mmmea__log"></span><i class="mmmea__pr" aria-hidden="true"></i>`;
    li.querySelector(".mmmea__l").textContent = s.label;
    const x = li.querySelector(".mmmea__x");
    let ed = null;
    if (s.edits) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = `${s.edits.length} edits`;
      b.setAttribute("aria-expanded", "false");
      b.hidden = true;
      b.addEventListener("click", () => {
        const open = b.getAttribute("aria-expanded") !== "true";
        b.setAttribute("aria-expanded", String(open));
        if (open) {
          ed = document.createElement("div");
          ed.className = "mmmea__ed";
          for (const [o, n] of s.edits) {
            const line = document.createElement("div");
            line.innerHTML = '<span class="mmme-del"></span> <span class="mmme-ins"></span>';
            line.firstElementChild.textContent = o;
            line.lastElementChild.textContent = n;
            ed.appendChild(line);
          }
          li.appendChild(ed);
        } else ed?.remove();
      });
      x.appendChild(b);
    }
    const u = document.createElement("button");
    u.type = "button";
    u.textContent = "Undo";
    u.hidden = true;
    u.setAttribute("aria-label", `Undo: ${s.label}`);
    u.addEventListener("click", () => {
      li.classList.add("is-undone");
      li.classList.remove("is-done");
      u.hidden = true;
      li.querySelector(".mmmea__log").textContent = "Undone";
    });
    x.appendChild(u);
    ol.appendChild(li);
    return { li, log: li.querySelector(".mmmea__log"), pr: li.querySelector(".mmmea__pr"), x };
  });
  const sync = () => {
    pb.textContent = finished ? "Run again" : paused ? "Resume" : "Pause";
    status.textContent = finished ? `Done, ${steps.length} steps` : paused ? `Paused at step ${at + 1} of ${steps.length}` : `Running step ${at + 1} of ${steps.length}`;
  };
  const run = async () => {
    const my = ++token;
    while (at < steps.length && my === token) {
      if (paused) return;
      const s = steps[at], r = rows[at];
      r.li.className = "is-run";
      sync();
      const ms = meReduced() ? 0 : s.ms ?? 1100;
      r.pr.style.transition = `transform ${ms}ms linear`;
      void r.pr.offsetWidth;
      r.pr.style.transform = "scaleX(1)";
      await meWait(ms);
      if (my !== token || paused) {
        r.pr.style.transition = "";
        r.pr.style.transform = "scaleX(0)";
        return;
      }
      r.pr.style.transition = "opacity .3s";
      r.pr.style.opacity = "0";
      r.li.className = "is-done";
      await meType(r.log, s.log, 70, () => my === token);
      r.x.querySelectorAll("button").forEach((b) => b.hidden = false);
      at++;
    }
    if (my === token && at >= steps.length) {
      finished = true;
      sync();
      opts.onDone?.();
    }
  };
  const reset = () => {
    token++;
    at = 0;
    finished = false;
    rows.forEach((r) => {
      r.li.className = "is-wait";
      r.li.querySelector(".mmmea__ed")?.remove();
      r.log.textContent = "";
      r.pr.style.transition = "";
      r.pr.style.transform = "scaleX(0)";
      r.pr.style.opacity = "1";
      r.x.querySelectorAll("button").forEach((b) => (b.hidden = true, b.setAttribute("aria-expanded", "false")));
    });
  };
  const pause = () => (paused = true, token++, sync());
  const resume = () => {
    if (finished) return;
    paused = false;
    sync();
    void run();
  };
  const restart = () => {
    reset();
    paused = false;
    sync();
    void run();
  };
  pb.addEventListener("click", () => finished ? restart() : paused ? resume() : pause());
  const stopAuto = meAutoplay(root, opts.autoplay, () => finished && restart());
  sync();
  if (!paused) void run();
  return {
    pause,
    resume,
    restart,
    destroy() {
      token++;
      stopAuto();
      root.remove();
    }
  };
}
function accentStyle(accent) {
  return { "--muse-accent": accent, "--muse-ink": inkFor(accent) };
}
function inkFor(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#0d2a00";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#0d2a00" : "#ffffff";
}
export {
  accentStyle,
  createAgentTasks,
  meAutoplay,
  meDiff,
  mePlay,
  meReduced,
  meSay,
  meSettle,
  meTokens,
  meType,
  meWait,
  museInjectCss
};
