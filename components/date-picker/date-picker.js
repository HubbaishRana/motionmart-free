/*!
 * Date Picker · Motionmart · Daybook pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A date field that opens a calendar. The selected day is a disc that hops from day to day (a short squash and a
 * small overshoot), months slide in the direction you go, and today is marked. Month and weekday names, the first
 * day of the week and the day numerals come from the browser's Intl rules for the locale. Keyboard grid as in the
 * ARIA date picker pattern: arrows, Home/End, Page Up/Down for months, Shift+Page Up/Down for years.
 * Min, max and disabled days. Popover or inline. Framework-free, no dependencies.
 */
const CSS = `
.mmydp{width:320px}
.mmydp .mmydp__an{position:relative}
.mmydp .mmydp__fd > .mmydp__cv{width:16px;height:16px;color:var(--mmyd-faint)}
.mmydp .mmydp__ft{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid var(--mmyd-line)}
.mmydp .mmydp__in{padding:14px;border-radius:16px;background:var(--mmyd-card);box-shadow:inset 0 0 0 1px var(--mmyd-line);width:max-content;max-width:100%}
`;
function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmydp-css")) return;
  const s = document.createElement("style");
  s.id = "mmydp-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const asDate = (v) => v instanceof Date ? dbOnly(v) : typeof v === "string" ? dbFromKey(v) : null;
const DAYBOOK_CSS = `
.mmyd,.mmyd *,.mmyd *::before,.mmyd *::after{box-sizing:border-box}
.mmyd{--mmyd-a:var(--daybook-accent,#bb8ac7);--mmyd-ink:var(--daybook-ink,#1d0d26);--mmyd-tx:#f1f1f3;--mmyd-soft:rgb(241 241 243/.64);--mmyd-faint:rgb(241 241 243/.4);--mmyd-line:rgb(255 255 255/.12);
--mmyd-card:#1c1d21;--mmyd-field:#24252a;--mmyd-hov:rgb(255 255 255/.07);--mmyd-am:var(--mmyd-a);--mmyd-band:color-mix(in oklab,var(--mmyd-a) 24%,transparent);
--mmyd-sh:0 24px 48px -16px rgb(0 0 0/.62),0 0 0 1px rgb(255 255 255/.09);--mmyd-bad:#ff8a7a;--mmyd-l:0;--mmyd-c:38px;
--mmyd-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
position:relative;display:block;width:340px;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 14px/1.35 var(--mm-font-body,system-ui,sans-serif);color:var(--mmyd-tx);text-align:start}
:where([data-theme=light]) .mmyd:not(.mmyd--dark):not(:where([data-theme=dark]) .mmyd),.mmyd.mmyd--light{--mmyd-tx:#17181c;--mmyd-soft:rgb(23 24 28/.64);--mmyd-faint:rgb(23 24 28/.4);--mmyd-line:rgb(20 20 30/.13);--mmyd-card:#ffffff;--mmyd-field:#ffffff;
--mmyd-hov:rgb(20 20 30/.05);--mmyd-am:color-mix(in oklab,var(--mmyd-a) 58%,#1d0d26);--mmyd-band:color-mix(in oklab,var(--mmyd-a) 22%,transparent);--mmyd-sh:0 24px 48px -18px rgb(20 20 40/.26),0 0 0 1px rgb(20 20 30/.1);--mmyd-bad:#b93a26;--mmyd-l:1}
:where(.mmyd) button,:where(.mmyd) input{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0}
:where(.mmyd) button{cursor:pointer}
.mmyd [hidden]{display:none!important}
.mmyd :focus-visible{outline:2px solid var(--mmyd-am);outline-offset:2px}
.mmyd-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmyd .mmyd__lb{display:block;margin:0 0 7px;font-size:13px;font-weight:500;color:var(--mmyd-soft)}
.mmyd .mmyd__fd{position:relative;display:flex;align-items:center;gap:10px;width:100%;height:46px;padding:0 12px;border-radius:12px;background:var(--mmyd-field);box-shadow:inset 0 0 0 1px var(--mmyd-line);font-size:15px;text-align:start;transition:box-shadow .16s}
.mmyd .mmyd__fd > svg{flex:none;width:18px;height:18px;color:var(--mmyd-soft)}
.mmyd .mmyd__fd:focus-visible,.mmyd .mmyd__fd:focus-within,.mmyd .mmyd__fd.is-open{outline:none;box-shadow:inset 0 0 0 1.5px var(--mmyd-am),0 0 0 4px color-mix(in oklab,var(--mmyd-am) 18%,transparent)}
.mmyd .mmyd__fd.is-bad{box-shadow:inset 0 0 0 1.5px var(--mmyd-bad)}
.mmyd .mmyd__fv{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmyd .mmyd__fv.is-ph{color:var(--mmyd-faint)}
.mmyd .mmyd__pop{position:absolute;left:0;top:calc(100% + 8px);z-index:30;padding:12px;border-radius:16px;background:var(--mmyd-card);box-shadow:var(--mmyd-sh);transform-origin:20% 0;animation:mmyd-pop .22s cubic-bezier(.2,.8,.2,1)}
.mmyd .mmyd__pop.is-up{top:auto;bottom:calc(100% + 8px);transform-origin:20% 100%}
@keyframes mmyd-pop{0%{opacity:0;transform:translateY(-6px) scale(.97)}25%{opacity:1}100%{opacity:1;transform:none}}
.mmyd .mmyd__ib{flex:none;width:32px;height:32px;display:grid;place-items:center;border-radius:9px;color:var(--mmyd-soft)}
.mmyd .mmyd__ib:hover:not(:disabled){background:var(--mmyd-hov);color:var(--mmyd-tx)}
.mmyd .mmyd__ib:disabled{opacity:.3;cursor:default}
.mmyd .mmyd__ib > svg{width:17px;height:17px}
.mmyd .mmyd__btn{display:inline-flex;align-items:center;justify-content:center;height:36px;padding:0 14px;border-radius:10px;font-size:13.5px;font-weight:500}
.mmyd .mmyd__btn.is-main{background:var(--mmyd-a);color:var(--mmyd-ink)}
.mmyd .mmyd__btn.is-ghost{color:var(--mmyd-soft)}
.mmyd .mmyd__btn.is-ghost:hover{background:var(--mmyd-hov);color:var(--mmyd-tx)}
.mmyd .mmyd__btn:active{transform:scale(.97)}
.mmyd .mmyd__cal{width:calc(var(--mmyd-c) * 7)}
.mmyd .mmyd__ch{display:flex;align-items:center;justify-content:space-between;gap:6px;height:36px;margin-bottom:6px}
.mmyd .mmyd__cl{position:relative;flex:1;height:22px;overflow:hidden;text-align:center;font-size:14.5px;font-weight:500}
.mmyd .mmyd__cl > span{position:absolute;inset:0;white-space:nowrap}
.mmyd .mmyd__wk{display:flex}
.mmyd .mmyd__wk > span{width:var(--mmyd-c);height:28px;display:grid;place-items:center;font-size:12px;color:var(--mmyd-faint)}
.mmyd .mmyd__gw{position:relative;height:calc(var(--mmyd-c) * 6);overflow:hidden}
.mmyd .mmyd__g{position:absolute;inset:0}
.mmyd .mmyd__r{display:flex;position:relative;z-index:1}
.mmyd .mmyd__d{position:relative;width:var(--mmyd-c);height:var(--mmyd-c);display:grid;place-items:center;border-radius:50%;font:400 14px/1 var(--mmyd-num);font-variant-numeric:tabular-nums;cursor:pointer;user-select:none;outline:none;transition:color .18s}
.mmyd .mmyd__d:hover:not(.is-off):not(.is-sel):not(.is-end):not(.is-start){background:var(--mmyd-hov)}
.mmyd .mmyd__d.is-out{color:var(--mmyd-faint)}
.mmyd .mmyd__d.is-blank{visibility:hidden;pointer-events:none}
.mmyd .mmyd__d.is-off{color:var(--mmyd-faint);opacity:.45;cursor:default;text-decoration:line-through;text-decoration-color:var(--mmyd-faint)}
.mmyd .mmyd__d.is-today::after{content:"";position:absolute;left:50%;bottom:6px;width:12px;height:2px;margin-left:-6px;border-radius:1px;background:var(--mmyd-am)}
.mmyd .mmyd__d.is-sel,.mmyd .mmyd__d.is-start,.mmyd .mmyd__d.is-end{color:var(--mmyd-ink);font-weight:500}
.mmyd .mmyd__d.is-sel::after,.mmyd .mmyd__d.is-start::after,.mmyd .mmyd__d.is-end::after{background:var(--mmyd-ink)}
.mmyd .mmyd__d:focus-visible{box-shadow:inset 0 0 0 2px var(--mmyd-am)}
/* inside the disc: the grid clips anything drawn outside the cell (top and bottom rows) */
.mmyd .mmyd__d.is-sel:focus-visible,.mmyd .mmyd__d.is-start:focus-visible,.mmyd .mmyd__d.is-end:focus-visible{box-shadow:inset 0 0 0 2px var(--mmyd-ink),inset 0 0 0 4px var(--mmyd-a)}
.mmyd .mmyd__pk{position:absolute;left:0;top:0;z-index:0;width:var(--mmyd-c);height:var(--mmyd-c);border-radius:50%;background:var(--mmyd-a);pointer-events:none;opacity:0;transition:opacity .2s}
.mmyd .mmyd__pk.is-on{opacity:1}
.mmyd .mmyd__band{position:absolute;z-index:0;height:calc(var(--mmyd-c) - 6px);margin-top:3px;background:var(--mmyd-band);pointer-events:none;transform-origin:0 50%}
.mmyd .mmyd__band.is-l{border-top-left-radius:999px;border-bottom-left-radius:999px}
.mmyd .mmyd__band.is-r{border-top-right-radius:999px;border-bottom-right-radius:999px}
.mmyd .mmyd__band.is-pv{background:transparent;box-shadow:inset 0 0 0 1.5px color-mix(in oklab,var(--mmyd-am) 55%,transparent)}
.mmyd .mmyd__end{position:absolute;z-index:0;width:var(--mmyd-c);height:var(--mmyd-c);border-radius:50%;background:var(--mmyd-a);pointer-events:none}
@media (prefers-reduced-motion:reduce){.mmyd .mmyd__pop{animation:none}.mmyd .mmyd__pk{transition:none}}
`;
function daybookInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmyd-css")) return;
  const s = document.createElement("style");
  s.id = "mmyd-css";
  s.textContent = DAYBOOK_CSS;
  document.head.appendChild(s);
}
const dbReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const dbClamp = (v, a, b) => v < a ? a : v > b ? b : v;
let dbSeq = 0;
const dbUid = (p) => `${p}${(++dbSeq).toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
function dbEl(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== void 0) e.textContent = text;
  return e;
}
function dbRoot(cls, dark) {
  return dbEl("div", `mmyd ${cls}${dark === true ? " mmyd--dark" : dark === false ? " mmyd--light" : ""}`);
}
const DB_ICON = {
  prev: '<path d="M14.5 6 8.5 12l6 6"/>',
  next: '<path d="m9.5 6 6 6-6 6"/>',
  chev: '<path d="M6.5 9.5 12 15l5.5-5.5"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
};
function dbIcon(name, cls = "") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DB_ICON[name] ?? ""}</svg>`;
}
function dbIconBtn(name, label) {
  const b = dbEl("button", "mmyd__ib");
  b.type = "button";
  b.setAttribute("aria-label", label);
  b.innerHTML = dbIcon(name);
  return b;
}
function dbSpring(s, to, dt, k = 220, c = 24) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 1e-3 || Math.abs(s.v) > 0.01;
}
function dbLoop(el, frame) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting, seen && kick())) : null;
  io?.observe(el);
  function tick(now) {
    const dt = dbClamp((now - last) / 1e3, 0, 1 / 30);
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
function dbAutoplay(el, ms, fn) {
  if (!ms) return () => {
  };
  let seen = true, n = 0;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => seen = !!e?.isIntersecting) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && fn(n++), ms);
  const stop = () => {
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener("pointerdown", stop, true);
    el.removeEventListener("keydown", stop, true);
  };
  el.addEventListener("pointerdown", stop, true);
  el.addEventListener("keydown", stop, true);
  return stop;
}
const dbScale = (el) => {
  const r = el.getBoundingClientRect();
  return r.width / (el.offsetWidth || r.width || 1) || 1;
};
function accentStyle(accent) {
  return { "--daybook-accent": accent, "--daybook-ink": dbInk(accent) };
}
function dbInk(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#1d0d26";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.2 ? "#1d0d26" : "#ffffff";
}
const dbDay = (y, m, d) => new Date(y, m, d);
const dbToday = () => {
  const n = /* @__PURE__ */ new Date();
  return dbDay(n.getFullYear(), n.getMonth(), n.getDate());
};
const dbOnly = (d) => dbDay(d.getFullYear(), d.getMonth(), d.getDate());
const dbKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function dbFromKey(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
  if (!m) return null;
  const d = dbDay(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return d.getMonth() === Number(m[2]) - 1 ? d : null;
}
const dbSame = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const dbSameMonth = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
const dbCmp = (a, b) => dbSame(a, b) ? 0 : a < b ? -1 : 1;
const dbAdd = (d, n) => dbDay(d.getFullYear(), d.getMonth(), d.getDate() + n);
const dbDim = (y, m) => new Date(y, m + 1, 0).getDate();
function dbAddMonths(d, n) {
  const y = d.getFullYear(), m = d.getMonth() + n;
  return dbDay(y, m, Math.min(d.getDate(), dbDim(y, m)));
}
const dbMonthStart = (d) => dbDay(d.getFullYear(), d.getMonth(), 1);
const dbMonthEnd = (d) => dbDay(d.getFullYear(), d.getMonth() + 1, 0);
const dbDiff = (a, b) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
const dbWeekStart = (d, fdw) => dbAdd(d, -((d.getDay() - fdw + 7) % 7));
const dbMonthDiff = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();
function dbLocale(l) {
  if (l) return l;
  return typeof navigator !== "undefined" && navigator.language ? navigator.language : "en-US";
}
const DB_SUN = new Set("AG AS BD BR BS BT BW BZ CA CN CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW".split(" "));
const DB_SAT = new Set("AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY".split(" "));
function dbFirstDay(locale, override) {
  if (override !== void 0) return (override % 7 + 7) % 7;
  try {
    const L = new Intl.Locale(locale);
    const wi = L.getWeekInfo?.() ?? L.weekInfo;
    if (wi?.firstDay) return wi.firstDay % 7;
    const r = L.maximize().region ?? "";
    return DB_SUN.has(r) ? 0 : DB_SAT.has(r) ? 6 : 1;
  } catch {
    return 1;
  }
}
const dbFmtCache = /* @__PURE__ */ new Map();
function dbFmt(d, locale, o) {
  const k = locale + JSON.stringify(o);
  let f = dbFmtCache.get(k);
  if (!f) dbFmtCache.set(k, f = new Intl.DateTimeFormat(locale, o));
  return f.format(d);
}
function dbWeekdays(locale, fdw, style = "short") {
  const base = dbDay(2024, 0, 7);
  return Array.from({ length: 7 }, (_, i) => dbFmt(dbAdd(base, (fdw + i) % 7), locale, { weekday: style }));
}
const dbMonths = (locale, style = "long") => Array.from({ length: 12 }, (_, m) => dbFmt(dbDay(2024, m, 1), locale, { month: style }));
function dbHourCycle(locale) {
  try {
    const hc = new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hourCycle;
    return hc === "h11" || hc === "h12" ? 12 : 24;
  } catch {
    return 24;
  }
}
function dbFmtRange(a, b, locale, o = { day: "numeric", month: "short", year: "numeric" }) {
  const f = new Intl.DateTimeFormat(locale, o);
  return f.formatRange ? f.formatRange(a, b) : `${f.format(a)} \u2013 ${f.format(b)}`;
}
function dbPopover(o) {
  const { anchor, trigger, pop } = o;
  pop.classList.add("mmyd__pop");
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", o.label);
  pop.hidden = true;
  anchor.appendChild(pop);
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-expanded", "false");
  let open = false;
  const room = () => {
    pop.classList.remove("is-up");
    if (o.noFlip || typeof window === "undefined") return;
    let clip = anchor.parentElement;
    while (clip && clip !== document.body && getComputedStyle(clip).overflowY === "visible" && getComputedStyle(clip).overflowX === "visible") clip = clip.parentElement;
    const box = clip && clip !== document.body ? clip.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
    const a = anchor.getBoundingClientRect(), h = pop.getBoundingClientRect().height * dbScale(anchor) / (dbScale(anchor) || 1);
    const below = Math.min(box.bottom, window.innerHeight) - a.bottom, above = a.top - Math.max(box.top, 0);
    if (below < h + 8 && above > below) pop.classList.add("is-up");
  };
  const onDoc = (e) => {
    if (!anchor.contains(e.target)) api.close(false);
  };
  const onKey = (e) => {
    if (e.key === "Escape" && open) {
      e.preventDefault();
      e.stopPropagation();
      api.close(true);
    }
  };
  pop.addEventListener("keydown", onKey);
  trigger.addEventListener("keydown", onKey);
  const api = {
    open(focus = true) {
      if (open) return;
      open = true;
      pop.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      trigger.classList.add("is-open");
      room();
      document.addEventListener("pointerdown", onDoc, true);
      o.onOpen?.(focus);
    },
    close(focusBack = false) {
      if (!open) return;
      open = false;
      pop.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      trigger.classList.remove("is-open");
      document.removeEventListener("pointerdown", onDoc, true);
      o.onClose?.();
      if (focusBack) trigger.focus();
    },
    isOpen: () => open,
    destroy() {
      document.removeEventListener("pointerdown", onDoc, true);
      pop.remove();
    }
  };
  return api;
}
function dbCalendar(o) {
  const uid = dbUid("mmydc");
  const reduced = dbReduced();
  const el = dbEl("div", "mmyd__cal");
  const head = dbEl("div", "mmyd__ch");
  const prev = dbIconBtn("prev", "Previous month");
  const next = dbIconBtn("next", "Next month");
  const lab = dbEl("div", "mmyd__cl");
  lab.id = `${uid}-l`;
  lab.setAttribute("aria-live", "polite");
  const nav = o.nav ?? "both";
  prev.style.visibility = nav === "both" || nav === "prev" ? "" : "hidden";
  next.style.visibility = nav === "both" || nav === "next" ? "" : "hidden";
  if (nav === "next" || nav === "none") prev.tabIndex = -1;
  if (nav === "prev" || nav === "none") next.tabIndex = -1;
  head.append(prev, lab, next);
  const wk = dbEl("div", "mmyd__wk");
  wk.setAttribute("role", "row");
  const longW = dbWeekdays(o.locale, o.firstDay, "long");
  dbWeekdays(o.locale, o.firstDay, "narrow").forEach((w, i) => {
    const s = dbEl("span", "", w);
    s.setAttribute("role", "columnheader");
    s.setAttribute("aria-label", longW[i]);
    wk.appendChild(s);
  });
  const gw = dbEl("div", "mmyd__gw");
  const table = dbEl("div");
  table.setAttribute("role", "grid");
  table.setAttribute("aria-labelledby", lab.id);
  const headRow = dbEl("div");
  headRow.setAttribute("role", "rowgroup");
  headRow.appendChild(wk);
  table.append(headRow, gw);
  el.append(head, table);
  let month = dbMonthStart(o.month);
  let value = o.value ?? null;
  let range = o.range ?? { start: null, end: null };
  let hover = null;
  let cur = value && dbSameMonth(value, month) ? value : dbSameMonth(dbToday(), month) ? dbToday() : month;
  let grid = null;
  let cells = [];
  let puck = null;
  let puckAt = null;
  const today = dbToday();
  const off = (d) => o.min && dbCmp(d, o.min) < 0 || o.max && dbCmp(d, o.max) > 0 || !!o.disabled?.(d);
  const dayFmt = (d) => dbFmt(d, o.locale, { day: "numeric" });
  const build = () => {
    const g = dbEl("div", "mmyd__g");
    g.setAttribute("role", "rowgroup");
    const start = dbWeekStart(month, o.firstDay);
    cells = [];
    for (let r = 0; r < 6; r++) {
      const row = dbEl("div", "mmyd__r");
      row.setAttribute("role", "row");
      for (let c = 0; c < 7; c++) {
        const d = dbAdd(start, r * 7 + c);
        const cell = dbEl("div", "mmyd__d", dayFmt(d));
        cell.setAttribute("role", "gridcell");
        cell.dataset.k = dbKey(d);
        cell.tabIndex = -1;
        cell.setAttribute("aria-label", dbFmt(d, o.locale, { dateStyle: "full" }));
        if (!dbSameMonth(d, month)) cell.classList.add(o.mode === "range" ? "is-blank" : "is-out");
        if (dbSame(d, today)) cell.classList.add("is-today"), cell.setAttribute("aria-current", "date");
        if (off(d)) cell.classList.add("is-off"), cell.setAttribute("aria-disabled", "true");
        row.appendChild(cell);
        cells.push(cell);
      }
      g.appendChild(row);
    }
    if (o.mode !== "range") {
      puck = dbEl("span", "mmyd__pk");
      puck.setAttribute("aria-hidden", "true");
      g.prepend(puck);
      puckAt = null;
    }
    return g;
  };
  const cellOf = (d) => cells.find((c) => c.dataset.k === dbKey(d)) ?? null;
  const dateOf = (c) => dbFromKey(c.dataset.k);
  const paintLabel = (dir) => {
    const text = dbFmt(month, o.locale, { month: "long", year: "numeric" });
    const old = lab.firstElementChild;
    if (old?.textContent === text) return;
    const s = dbEl("span", "", text);
    lab.appendChild(s);
    if (old && dir && !reduced) {
      old.animate([{ transform: "none", opacity: 1 }, { transform: `translateX(${-dir * 24}px)`, opacity: 0 }], { duration: 240, easing: "cubic-bezier(.4,0,.2,1)" }).onfinish = () => old.remove();
      s.animate([{ transform: `translateX(${dir * 24}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" });
    } else old?.remove();
  };
  const paintNav = () => {
    const pm = dbAddMonths(month, -1), nm = dbAddMonths(month, 1);
    prev.disabled = !!o.min && dbCmp(dbMonthEnd(pm), o.min) < 0;
    next.disabled = !!o.max && dbCmp(nm, o.max) > 0;
  };
  const placePuck = (animate) => {
    if (!puck) return;
    const c = value ? cellOf(value) : null;
    if (!c || c.classList.contains("is-out")) return puck.classList.remove("is-on");
    const to = { x: c.offsetLeft, y: c.parentElement.offsetTop };
    const from = puckAt;
    puck.style.transform = `translate(${to.x}px,${to.y}px)`;
    if (animate && from && puck.classList.contains("is-on") && !reduced && (from.x !== to.x || from.y !== to.y)) {
      const dx = to.x - from.x, dy = to.y - from.y;
      puck.animate(
        [
          { transform: `translate(${from.x}px,${from.y}px)` },
          { transform: `translate(${from.x + dx * 0.55}px,${from.y + dy * 0.55}px) scale(${Math.abs(dy) > Math.abs(dx) ? "0.86,1.12" : "1.14,0.86"})`, offset: 0.45 },
          { transform: `translate(${to.x + Math.sign(dx) * 1.5}px,${to.y + Math.sign(dy) * 1.5}px)`, offset: 0.8 },
          { transform: `translate(${to.x}px,${to.y}px)` }
        ],
        { duration: 360, easing: "cubic-bezier(.3,.7,.3,1)" }
      );
    } else if (animate && !reduced && !puck.classList.contains("is-on")) puck.animate([{ transform: `translate(${to.x}px,${to.y}px) scale(.4)` }, { transform: `translate(${to.x}px,${to.y}px)` }], { duration: 280, easing: "cubic-bezier(.3,1.5,.5,1)" });
    puck.classList.add("is-on");
    puckAt = to;
  };
  const paintRange = () => {
    if (!grid) return;
    grid.querySelectorAll(".mmyd__band,.mmyd__end").forEach((b2) => b2.remove());
    const a = range.start, b = range.end ?? (range.start && hover ? hover : null);
    const preview = !range.end && !!hover && !!range.start;
    let lo = a, hi = b;
    if (lo && hi && dbCmp(lo, hi) > 0) [lo, hi] = [hi, lo];
    for (const c of cells) {
      const d = dateOf(c), inM = !c.classList.contains("is-blank");
      const isS = !!lo && dbSame(d, lo) && inM, isE = !!hi && dbSame(d, hi) && inM;
      c.classList.toggle("is-start", isS);
      c.classList.toggle("is-end", isE && !isS);
      const inR = !!lo && !!hi && dbCmp(d, lo) >= 0 && dbCmp(d, hi) <= 0 && inM;
      c.setAttribute("aria-selected", String(inR || isS));
    }
    if (!lo) return;
    const rows = [...grid.querySelectorAll(".mmyd__r")];
    rows.forEach((row) => {
      const inRow = [...row.children].filter((c) => {
        const d = dateOf(c);
        return !c.classList.contains("is-blank") && hi && dbCmp(d, lo) >= 0 && dbCmp(d, hi) <= 0;
      });
      if (inRow.length && hi && !dbSame(lo, hi)) {
        const f = inRow[0], l = inRow[inRow.length - 1];
        const band = dbEl("span", `mmyd__band${preview ? " is-pv" : ""}`);
        const isL = dbSame(dateOf(f), lo), isR = dbSame(dateOf(l), hi);
        band.classList.toggle("is-l", isL || f === row.firstElementChild);
        band.classList.toggle("is-r", isR || l === row.lastElementChild);
        const x0 = f.offsetLeft + (isL ? 0 : 0), x1 = l.offsetLeft + l.offsetWidth;
        band.style.left = `${x0}px`;
        band.style.width = `${x1 - x0}px`;
        band.style.top = `${row.offsetTop}px`;
        band.setAttribute("aria-hidden", "true");
        grid.prepend(band);
      }
      for (const c of row.children) {
        if (c.classList.contains("is-start") || c.classList.contains("is-end")) {
          const e = dbEl("span", "mmyd__end");
          e.style.left = `${c.offsetLeft}px`;
          e.style.top = `${row.offsetTop}px`;
          e.setAttribute("aria-hidden", "true");
          grid.prepend(e);
        }
      }
    });
  };
  const paint = (animate = false) => {
    for (const c of cells) {
      const d = dateOf(c);
      if (o.mode !== "range") {
        const sel = !!value && dbSame(d, value) && !c.classList.contains("is-out");
        c.classList.toggle("is-sel", sel);
        c.setAttribute("aria-selected", String(sel));
      }
      c.tabIndex = dbSame(d, cur) ? 0 : -1;
    }
    if (o.mode === "range") paintRange();
    else placePuck(animate);
  };
  const show = (dir) => {
    const old = grid;
    grid = build();
    gw.appendChild(grid);
    paintLabel(dir);
    paintNav();
    if (!dbSameMonth(cur, month)) cur = value && dbSameMonth(value, month) ? value : dbSameMonth(today, month) ? today : month;
    paint(false);
    if (old) {
      if (dir && !reduced) {
        old.animate([{ transform: "none", opacity: 1 }, { transform: `translateX(${-dir * 36}%)`, opacity: 0 }], { duration: 260, easing: "cubic-bezier(.4,0,.2,1)" }).onfinish = () => old.remove();
        grid.animate([{ transform: `translateX(${dir * 36}%)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
      } else old.remove();
    }
  };
  const go = (target, focus) => {
    if (off(target) && (o.min && dbCmp(target, o.min) < 0 || o.max && dbCmp(target, o.max) > 0)) return;
    if (!dbSameMonth(target, month)) {
      const dir = target > month ? 1 : -1;
      if (o.onNavigate?.(target, dir, focus)) return;
      month = dbMonthStart(target);
      cur = target;
      show(dir);
    } else cur = target;
    paint(false);
    if (focus) cellOf(cur)?.focus();
  };
  gw.addEventListener("keydown", (e) => {
    const c = e.target.closest(".mmyd__d");
    if (!c) return;
    const d = dateOf(c);
    let t = null;
    switch (e.key) {
      case "ArrowLeft":
        t = dbAdd(d, -1);
        break;
      case "ArrowRight":
        t = dbAdd(d, 1);
        break;
      case "ArrowUp":
        t = dbAdd(d, -7);
        break;
      case "ArrowDown":
        t = dbAdd(d, 7);
        break;
      case "Home":
        t = dbWeekStart(d, o.firstDay);
        break;
      case "End":
        t = dbAdd(dbWeekStart(d, o.firstDay), 6);
        break;
      case "PageUp":
        t = dbAddMonths(d, e.shiftKey ? -12 : -1);
        break;
      case "PageDown":
        t = dbAddMonths(d, e.shiftKey ? 12 : 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (!off(d)) o.onPick(d);
        return;
      default:
        return;
    }
    e.preventDefault();
    go(t, true);
  });
  gw.addEventListener("click", (e) => {
    const c = e.target.closest(".mmyd__d");
    if (!c || c.classList.contains("is-off") || c.classList.contains("is-blank")) return;
    const d = dateOf(c);
    cur = d;
    if (c.classList.contains("is-out")) go(d, false);
    o.onPick(d);
  });
  gw.addEventListener("pointerover", (e) => {
    const c = e.target.closest(".mmyd__d");
    o.onHover?.(c && !c.classList.contains("is-off") && !c.classList.contains("is-blank") ? dateOf(c) : null);
  });
  gw.addEventListener("pointerleave", () => o.onHover?.(null));
  gw.addEventListener("focusin", (e) => {
    const c = e.target.closest(".mmyd__d");
    if (c && o.mode === "range") o.onHover?.(dateOf(c));
  });
  const step = (dir) => {
    const t = dbAddMonths(month, dir);
    if (o.onNavigate?.(t, dir, false)) return;
    month = dbMonthStart(t);
    show(dir);
  };
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  show(0);
  return {
    el,
    month: () => month,
    setMonth(m, dir = 0) {
      if (dbSameMonth(m, month) && grid) return;
      month = dbMonthStart(m);
      show(dir || (m > month ? 1 : -1));
    },
    setValue(v) {
      value = v;
      if (v && !dbSameMonth(v, month)) {
        const dir = v > month ? 1 : -1;
        month = dbMonthStart(v);
        cur = v;
        show(dir);
        requestAnimationFrame(() => placePuck(true));
      } else {
        if (v) cur = v;
        paint(true);
      }
    },
    setRange(r, h = null) {
      range = r;
      hover = h;
      paint(false);
    },
    cursorTo(d, focus) {
      cur = d;
      paint(false);
      if (focus) cellOf(d)?.focus();
    },
    cursor: () => cur,
    paint: () => paint(false)
  };
}
function createDatePicker(host, opts = {}) {
  daybookInjectCss();
  injectCss();
  const uid = dbUid("mmydp");
  const locale = dbLocale(opts.locale);
  const firstDay = dbFirstDay(locale, opts.firstDay);
  const min = asDate(opts.min), max = asDate(opts.max);
  const dis = Array.isArray(opts.disabled) ? new Set(opts.disabled) : null;
  const disabled = (d) => dis ? dis.has(dbKey(d)) : typeof opts.disabled === "function" ? opts.disabled(d) : false;
  const fmt = opts.format ?? { dateStyle: "medium" };
  let value = asDate(opts.value);
  const root = dbRoot("mmydp", opts.dark);
  const hidden = opts.name ? dbEl("input") : null;
  if (hidden) hidden.type = "hidden", hidden.name = opts.name;
  const cal = dbCalendar({
    locale,
    month: value ?? dbToday(),
    firstDay,
    value,
    min,
    max,
    disabled,
    onPick: (d) => pick(d, true)
  });
  const foot = dbEl("div", "mmydp__ft");
  const todayB = dbEl("button", "mmyd__btn is-ghost", "Today");
  todayB.type = "button";
  const clearB = dbEl("button", "mmyd__btn is-ghost", "Clear");
  clearB.type = "button";
  foot.append(todayB, clearB);
  todayB.disabled = !!min && dbCmp(dbToday(), min) < 0 || !!max && dbCmp(dbToday(), max) > 0 || disabled(dbToday());
  let pop = null;
  let fd = null, fv = null;
  if (opts.inline) {
    const box = dbEl("div", "mmydp__in");
    box.append(cal.el, foot);
    root.appendChild(box);
  } else {
    const lab = dbEl("span", "mmyd__lb", opts.label ?? "Date");
    lab.id = `${uid}-lb`;
    const an = dbEl("div", "mmydp__an");
    fd = dbEl("button", "mmyd__fd mmydp__fd");
    fd.type = "button";
    fd.innerHTML = dbIcon("cal");
    fv = dbEl("span", "mmyd__fv");
    fd.appendChild(fv);
    fd.insertAdjacentHTML("beforeend", dbIcon("chev", "mmydp__cv"));
    an.appendChild(fd);
    root.append(lab, an);
    const panel = dbEl("div");
    panel.append(cal.el, foot);
    pop = dbPopover({
      anchor: an,
      trigger: fd,
      pop: panel,
      label: opts.label ? `Choose ${opts.label.toLowerCase()}` : "Choose a date",
      noFlip: !!opts.reserve,
      onOpen: (focus) => {
        cal.setMonth(value ?? dbToday(), 0);
        cal.cursorTo(value ?? dbToday(), focus);
      }
    });
    fd.addEventListener("click", () => pop.isOpen() ? pop.close(false) : pop.open(true));
    fd.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        pop.open(true);
      }
    });
  }
  if (opts.reserve) root.style.minHeight = `${opts.reserve}px`;
  if (hidden) root.appendChild(hidden);
  host.appendChild(root);
  const paintField = () => {
    if (hidden) hidden.value = value ? dbKey(value) : "";
    if (!fd || !fv) return;
    fv.textContent = value ? dbFmt(value, locale, fmt) : opts.placeholder ?? "Pick a date";
    fv.classList.toggle("is-ph", !value);
    fd.setAttribute("aria-label", `${opts.label ?? "Date"}: ${value ? dbFmt(value, locale, { dateStyle: "full" }) : "none"}. Choose a date`);
  };
  const pick = (d, user, closeAfter = true) => {
    const changed = !dbSame(d, value) && !(d === null && value === null);
    value = d;
    cal.setValue(d);
    paintField();
    if (changed && user) opts.onChange?.(d, d ? dbKey(d) : "");
    if (pop && user && closeAfter && d) window.setTimeout(() => pop.close(document.activeElement !== document.body), dbReduced() ? 0 : 220);
  };
  todayB.addEventListener("click", () => pick(dbToday(), true));
  clearB.addEventListener("click", () => {
    pick(null, true, false);
    pop?.close(true);
  });
  paintField();
  const t = dbToday();
  const steps = [
    () => pop?.open(false),
    () => pick(dbAdd(t, 2), false),
    () => pick(dbAdd(t, 9), false),
    () => pick(dbAdd(t, 11), false),
    () => cal.setMonth(dbAddMonths(t, 1), 1),
    () => pick(dbDay(dbAddMonths(t, 1).getFullYear(), dbAddMonths(t, 1).getMonth(), 14), false),
    () => {
    },
    () => cal.setMonth(t, -1),
    () => pick(t, false),
    () => pop?.close(false),
    () => {
    }
  ];
  const stopAuto = dbAutoplay(root, opts.autoplay, (n) => steps[n % steps.length]());
  return {
    get: () => value,
    set: (d) => pick(asDate(d), false),
    open: () => pop?.open(true),
    close: () => pop?.close(false),
    destroy() {
      stopAuto();
      pop?.destroy();
      root.remove();
    }
  };
}
export {
  DB_ICON,
  accentStyle,
  createDatePicker,
  daybookInjectCss,
  dbAdd,
  dbAddMonths,
  dbAutoplay,
  dbCalendar,
  dbClamp,
  dbCmp,
  dbDay,
  dbDiff,
  dbDim,
  dbEl,
  dbFirstDay,
  dbFmt,
  dbFmtRange,
  dbFromKey,
  dbHourCycle,
  dbIcon,
  dbIconBtn,
  dbInk,
  dbKey,
  dbLocale,
  dbLoop,
  dbMonthDiff,
  dbMonthEnd,
  dbMonthStart,
  dbMonths,
  dbOnly,
  dbPopover,
  dbReduced,
  dbRoot,
  dbSame,
  dbSameMonth,
  dbScale,
  dbSpring,
  dbToday,
  dbUid,
  dbWeekStart,
  dbWeekdays
};
