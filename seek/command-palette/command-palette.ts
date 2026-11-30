/*!
 * Command Palette · Motionmart · Seek pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * A ⌘K command menu. It opens with a short drop, results are fuzzy-matched with the exact letters
 * inked, the highlight glides between rows on a spring, and commands with a › open a second page
 * that slides in (Backspace on an empty box goes back). Full combobox + listbox semantics, arrows,
 * Enter, Escape. Bring your own commands. No dependencies.
 */

export interface PaletteCommand {
  id: string;
  label: string;
  group?: string;
  hint?: string;
  /** Opens a second page of commands. */
  children?: PaletteCommand[];
}
export interface CommandPaletteOptions {
  commands?: PaletteCommand[];
  open?: boolean;
  onRun?: (cmd: PaletteCommand) => void;
  theme?: 'dark' | 'light';
  /** Showcase mode: opens, types and runs commands until touched. */
  autoplay?: boolean;
}
export interface CommandPalette {
  toggle(v?: boolean): void;
  destroy(): void;
}

const CSS = `
.mmsec{position:relative;width:560px;max-width:100%;height:440px;padding:18px;overflow:hidden}
.mmsec__bg{display:grid;gap:10px}
.mmsec__bg span{height:12px;border-radius:6px;background:var(--mmse-line)}
.mmsec__hint{position:absolute;left:18px;bottom:16px;font-size:13px;color:var(--mmse-soft)}
.mmsec__open{position:absolute;right:18px;bottom:12px;height:34px;padding:0 12px;border:0;border-radius:10px;background:var(--mmse-field);box-shadow:inset 0 0 0 1px var(--mmse-line);cursor:pointer;font-size:13px;display:flex;align-items:center;gap:8px}
.mmsec__scrim{position:absolute;inset:0;background:rgb(0 0 0/.5);opacity:0;pointer-events:none;transition:opacity .2s}
.mmsec.is-open .mmsec__scrim{opacity:1;pointer-events:auto}
.mmsec__box{position:absolute;left:50%;top:30px;width:480px;max-width:calc(100% - 24px);border-radius:18px;background:var(--mmse-raise);box-shadow:0 30px 60px -20px rgb(0 0 0/.8),inset 0 0 0 1px var(--mmse-line);overflow:hidden;opacity:0;transform:translateX(-50%) translateY(-10px) scale(.97);pointer-events:none;transition:opacity .18s,transform .3s cubic-bezier(.2,.9,.3,1.2)}
.mmsec.is-open .mmsec__box{opacity:1;transform:translateX(-50%);pointer-events:auto}
.mmsec__box .mmse-input{margin:10px;background:transparent;box-shadow:none;border-radius:10px}
.mmsec__crumb{display:none;align-items:center;gap:4px;height:24px;padding:0 8px;border-radius:7px;background:color-mix(in srgb,var(--mmse-a) 20%,transparent);color:var(--mmse-a);font-size:12px;white-space:nowrap}
.mmsec.is-sub .mmsec__crumb{display:inline-flex}
.mmsec__pages{position:relative;height:262px;overflow:hidden;border-top:1px solid var(--mmse-line)}
.mmsec__list{position:absolute;inset:0;overflow:hidden;padding:6px;will-change:transform,opacity}
.mmsec__grp{padding:8px 10px 4px;font-size:11px;color:var(--mmse-soft)}
.mmsec__it{position:relative;display:flex;align-items:center;gap:10px;height:38px;padding:0 10px;border-radius:10px;font-size:14px;cursor:pointer;z-index:1}
.mmsec__it > span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmsec__it > i{font-style:normal;color:var(--mmse-soft);font-size:16px}
.mmsec__sel{position:absolute;left:6px;right:6px;top:0;height:38px;border-radius:10px;background:var(--mmse-field);box-shadow:inset 2px 0 0 var(--mmse-a);pointer-events:none;will-change:transform}
.mmsec__empty{padding:30px;text-align:center;color:var(--mmse-soft);font-size:14px}
.mmsec__ft{display:flex;gap:14px;padding:8px 14px;border-top:1px solid var(--mmse-line);font-size:12px;color:var(--mmse-soft)}
.mmsec__toast{position:absolute;left:50%;bottom:58px;height:34px;padding:0 14px;border-radius:10px;background:var(--mmse-a);color:var(--mmse-ink);font-size:13px;font-weight:500;display:flex;align-items:center;opacity:0;transform:translate(-50%,10px);transition:opacity .25s,transform .35s cubic-bezier(.3,1.5,.5,1);pointer-events:none}
.mmsec__toast.is-on{opacity:1;transform:translate(-50%,0)}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsec-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsec-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const DEFAULTS: PaletteCommand[] = [
  { id: 'new', label: 'New project', group: 'Actions', hint: 'N' },
  { id: 'invite', label: 'Invite teammates', group: 'Actions' },
  { id: 'theme', label: 'Change theme', group: 'Actions', children: [{ id: 'dark', label: 'Dark' }, { id: 'light', label: 'Light' }, { id: 'system', label: 'Match system' }] },
  { id: 'dash', label: 'Go to dashboard', group: 'Navigate', hint: 'G D' },
  { id: 'billing', label: 'Go to billing', group: 'Navigate', hint: 'G B' },
  { id: 'settings', label: 'Open settings', group: 'Navigate', hint: ',' },
  { id: 'docs', label: 'Search the docs', group: 'Help' },
  { id: 'short', label: 'Keyboard shortcuts', group: 'Help', hint: '?' },
];

// ---- Seek kit (search surfaces, lemon accent, fuzzy matcher with ranges, springs, loop) ----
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
  if (typeof document === 'undefined' || document.getElementById('mmse-css')) return;
  const s = document.createElement('style');
  s.id = 'mmse-css';
  s.textContent = SEEK_CSS;
  document.head.appendChild(s);
}
/** One spring step for a {x, v} pair (stiffness k, damping c), sub-stepped so it is stable at any frame rate. */
export function seekSpring(s: { x: number; v: number }, to: number, k: number, c: number, dt: number) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
export const seekReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Visibility-aware animation loop (pauses off screen). Returns a stop function. */
export function seekLoop(el: Element, frame: (dt: number, t: number) => void) {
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
  function tick(now: number) {
    if (!on) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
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
export const seekEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const SEEK_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
/**
 * Fuzzy match: every query letter must appear in order. Scores consecutive runs and word starts
 * higher, and returns the exact [start, end) ranges that matched so they can be drawn.
 * maxRuns limits how many separate pieces a match may use (1 = substring only).
 */
export function seekMatch(query: string, text: string, maxRuns = 99): { score: number; ranges: [number, number][] } | null {
  const q = query.trim().toLowerCase();
  if (!q) return { score: 0, ranges: [] };
  const t = text.toLowerCase();
  // try a plain substring first: it is what people expect to see lit
  const sub = t.indexOf(q);
  if (sub >= 0) return { score: 100 - sub + (sub === 0 || /\W/.test(t[sub - 1] ?? ' ') ? 30 : 0), ranges: [[sub, sub + q.length]] };
  const ranges: [number, number][] = [];
  let ti = 0, score = 0, prev = -2;
  for (const ch of q) {
    if (ch === ' ') continue;
    const at = t.indexOf(ch, ti);
    if (at < 0) return null;
    const start = at === 0 || /[\s\-_/.]/.test(t[at - 1]!);
    score += start ? 8 : 1;
    if (at === prev + 1) {
      score += 5;
      ranges[ranges.length - 1]![1] = at + 1;
    } else ranges.push([at, at + 1]);
    prev = at;
    ti = at + 1;
  }
  // too scattered to be what anyone meant (long text needs a tight match)
  if (ranges.length > maxRuns) return null;
  return { score: score - ranges.length * 2, ranges };
}
/** Text with the matched ranges wrapped in <mark>, safely escaped. */
export function seekMark(text: string, ranges: [number, number][]) {
  let out = '', i = 0;
  for (const [a, b] of ranges) {
    out += seekEsc(text.slice(i, a)) + `<mark>${seekEsc(text.slice(a, b))}</mark>`;
    i = b;
  }
  return out + seekEsc(text.slice(i));
}
/** Element box relative to an ancestor, in the ancestor's own CSS px (divides out any scale). */
export function seekBox(el: Element, root: HTMLElement) {
  const rr = root.getBoundingClientRect(), r = el.getBoundingClientRect();
  const k = rr.width / root.offsetWidth || 1;
  return { x: (r.left - rr.left) / k, y: (r.top - rr.top) / k, w: r.width / k, h: r.height / k };
}
/** Types text into an input one letter at a time (for showcases); returns a cancel function. */
export function seekType(input: HTMLInputElement, text: string, onStep: () => void, every = 70) {
  let i = 0;
  const iv = setInterval(() => {
    input.value = text.slice(0, ++i);
    onStep();
    if (i >= text.length) clearInterval(iv);
  }, every);
  return () => clearInterval(iv);
}
// ---- end Seek kit ----
export function createCommandPalette(host: HTMLElement, opts: CommandPaletteOptions = {}): CommandPalette {
  seekInjectCss();
  injectCss();
  const all = opts.commands?.length ? opts.commands : DEFAULTS;
  const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const uid = `mmsec${Math.random().toString(36).slice(2, 7)}`;
  const root = document.createElement('div');
  root.className = `mmsec mmse mmse-card${opts.theme === 'light' ? ' is-light' : ''}`;
  root.innerHTML = `<div class="mmsec__bg" aria-hidden="true"><span style="width:40%;height:22px"></span><span></span><span style="width:86%"></span><span style="width:70%"></span><span></span><span style="width:60%"></span></div>
<span class="mmsec__hint">Press <kbd>${mac ? '⌘' : 'Ctrl'}</kbd> <kbd>K</kbd></span><button type="button" class="mmsec__open">${SEEK_ICON} Search commands</button><div class="mmsec__scrim"></div>
<div class="mmsec__box" role="dialog" aria-label="Command menu"><label class="mmse-input">${SEEK_ICON}<span class="mmsec__crumb"></span><input role="combobox" aria-expanded="true" aria-controls="${uid}-l" aria-autocomplete="list" placeholder="Type a command or search…" spellcheck="false"></label><div class="mmsec__pages"></div><div class="mmsec__ft"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>↵</kbd> run</span><span><kbd>esc</kbd> close</span></div></div><div class="mmsec__toast" role="status"></div>`;
  host.append(root);
  const input = root.querySelector('.mmsec__box input') as HTMLInputElement;
  const pages = root.querySelector('.mmsec__pages') as HTMLElement;
  const crumb = root.querySelector('.mmsec__crumb') as HTMLElement;
  const toast = root.querySelector('.mmsec__toast') as HTMLElement;
  let open = false, sel = 0, user = false, stack: PaletteCommand[] = [], items: PaletteCommand[] = [];
  let list: HTMLElement | null = null, rows: HTMLElement[] = [], selEl: HTMLElement | null = null;
  const sy = { x: 0, v: 0 };
  const leaving: { el: HTMLElement; x: { x: number; v: number }; dir: number }[] = [];
  let entering: { el: HTMLElement; x: { x: number; v: number } } | null = null;
  const source = () => (stack.length ? stack[stack.length - 1]!.children ?? [] : all);
  const render = (slide = 0) => {
    const q = input.value;
    const scored = source().map((c) => ({ c, m: seekMatch(q, c.label) })).filter((x) => x.m) as { c: PaletteCommand; m: NonNullable<ReturnType<typeof seekMatch>> }[];
    if (q) scored.sort((a, b) => b.m.score - a.m.score);
    items = scored.map((s) => s.c);
    sel = Math.min(sel, Math.max(0, items.length - 1));
    const el = slide && list ? document.createElement('div') : list ?? document.createElement('div');
    el.className = 'mmsec__list';
    el.id = `${uid}-l`;
    el.setAttribute('role', 'listbox');
    let html = '<span class="mmsec__sel" aria-hidden="true"></span>', grp = '';
    scored.forEach(({ c, m }, i) => {
      if (!q && c.group && c.group !== grp) (grp = c.group), (html += `<div class="mmsec__grp" role="presentation">${seekEsc(grp)}</div>`);
      html += `<div class="mmsec__it" role="option" id="${uid}-o${i}" data-i="${i}"><span>${seekMark(c.label, m.ranges)}</span>${c.children ? '<i aria-hidden="true">›</i>' : c.hint ? `<kbd>${seekEsc(c.hint)}</kbd>` : ''}</div>`;
    });
    if (!scored.length) html += `<div class="mmsec__empty">No commands match “${seekEsc(q)}”</div>`;
    el.innerHTML = html;
    if (slide && list) {
      leaving.push({ el: list, x: { x: 0, v: 0 }, dir: -slide });
      pages.append(el);
      entering = { el, x: { x: seekReduced() ? 0 : slide * 60, v: 0 } };
    } else if (!list) pages.append(el);
    list = el;
    rows = [...el.querySelectorAll<HTMLElement>('.mmsec__it')];
    selEl = el.querySelector('.mmsec__sel');
    rows.forEach((r) => {
      r.addEventListener('pointermove', () => setSel(Number(r.dataset.i)));
      r.addEventListener('click', () => ((user = true), run(Number(r.dataset.i))));
    });
    crumb.textContent = stack.map((s) => s.label).join(' › ');
    root.classList.toggle('is-sub', !!stack.length);
    setSel(sel, true);
  };
  const setSel = (i: number, snap = false) => {
    sel = Math.max(0, Math.min(items.length - 1, i));
    rows.forEach((r, j) => r.setAttribute('aria-selected', String(j === sel)));
    if (rows[sel]) input.setAttribute('aria-activedescendant', rows[sel]!.id);
    if (snap && rows[sel]) sy.x = rows[sel]!.offsetTop;
  };
  const showToast = (s: string) => {
    toast.textContent = s;
    toast.classList.add('is-on');
    setTimeout(() => toast.classList.remove('is-on'), 1300);
  };
  const run = (i: number) => {
    const c = items[i];
    if (!c) return;
    if (c.children) {
      stack.push(c);
      input.value = '';
      sel = 0;
      render(1);
      return;
    }
    opts.onRun?.(c);
    showToast(`${stack.length ? `${stack[stack.length - 1]!.label}: ` : ''}${c.label}`);
    toggle(false);
  };
  const toggle = (v = !open) => {
    open = v;
    root.classList.toggle('is-open', v);
    if (v) {
      stack = [];
      input.value = '';
      sel = 0;
      render();
      if (user) setTimeout(() => input.focus(), 30);
    }
  };
  root.querySelector('.mmsec__open')!.addEventListener('click', () => ((user = true), toggle(true)));
  root.querySelector('.mmsec__scrim')!.addEventListener('click', () => ((user = true), toggle(false)));
  input.addEventListener('input', () => ((user = true), (sel = 0), render()));
  input.addEventListener('keydown', (e) => {
    user = true;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') e.preventDefault(), setSel(sel + (e.key === 'ArrowDown' ? 1 : -1));
    else if (e.key === 'Enter') e.preventDefault(), run(sel);
    else if (e.key === 'Escape') stack.length ? (stack.pop(), render(-1)) : toggle(false);
    else if (e.key === 'Backspace' && !input.value && stack.length) e.preventDefault(), stack.pop(), render(-1);
  });
  const hot = (e: KeyboardEvent) => {
    if ((mac ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === 'k' && root.isConnected) {
      e.preventDefault();
      user = true;
      toggle();
    }
  };
  window.addEventListener('keydown', hot);
  if (opts.open) toggle(true);
  let t = 0, ai = 0, cancel: (() => void) | null = null;
  const typeIt = (s: string) => (cancel?.(), (input.value = ''), (cancel = seekType(input, s, () => ((sel = 0), render()), 90)));
  const plan: [number, () => void][] = opts.open
    ? [[0.8, () => setSel(1)], [1.6, () => setSel(3)], [2.4, () => setSel(5)], [3.2, () => setSel(6)], [4, () => setSel(0)], [9, () => setSel(0)]]
    : [[0.5, () => toggle(true)], [1.2, () => setSel(1)], [1.6, () => setSel(3)], [2.2, () => typeIt('gobil')], [3.6, () => run(0)], [4.8, () => toggle(true)], [5.4, () => typeIt('theme')], [6.6, () => run(0)], [7.4, () => setSel(1)], [8, () => run(1)]];
  const stop = seekLoop(root, (dt) => {
    const still = seekReduced();
    if (opts.autoplay && !user) {
      t += dt;
      while (ai < plan.length && t >= plan[ai]![0]) plan[ai++]![1]();
      if (t > 9.4) (t = 0), (ai = 0);
    }
    if (selEl && rows[sel]) {
      if (still) sy.x = rows[sel]!.offsetTop;
      else seekSpring(sy, rows[sel]!.offsetTop, 520, 34, dt);
      selEl.style.transform = `translateY(${sy.x.toFixed(1)}px)`;
      selEl.style.opacity = '1';
    } else if (selEl) selEl.style.opacity = '0';
    for (let i = leaving.length - 1; i >= 0; i--) {
      const l = leaving[i]!;
      l.x.x += l.dir * dt * 400;
      l.el.style.transform = `translateX(${l.x.x.toFixed(1)}px)`;
      l.el.style.opacity = String(Math.max(0, 1 - Math.abs(l.x.x) / 60));
      if (Math.abs(l.x.x) > 60 || still) l.el.remove(), leaving.splice(i, 1);
    }
    if (entering) {
      seekSpring(entering.x, 0, 300, 26, dt);
      entering.el.style.transform = `translateX(${entering.x.x.toFixed(1)}px)`;
      entering.el.style.opacity = String(Math.max(0, 1 - Math.abs(entering.x.x) / 60));
      if (Math.abs(entering.x.x) < 0.2) (entering.el.style.transform = ''), (entering = null);
    }
  });
  return {
    toggle: (v?: boolean) => ((user = true), toggle(v)),
    destroy() {
      stop();
      cancel?.();
      window.removeEventListener('keydown', hot);
      root.remove();
    },
  };
}


/** Recolor: Seek components read --seek-accent / --seek-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--seek-accent': accent, '--seek-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#231b00';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#231b00' : '#ffffff';
}
