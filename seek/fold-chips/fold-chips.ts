/*!
 * Fold Chips · Motionmart · Seek pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * Active search filters as chips that never overflow. When there are more than fit on one line,
 * the extras slide behind each other and fold into a "+3" counter; open it and they fan back
 * out. Removing a chip closes the gap on springs and the result count rolls. Real buttons with
 * labels; the count is announced. No dependencies.
 */

export interface FoldChipsOptions {
  /** Chips to start with. */
  value?: string[];
  /** Results for the demo count: base minus a little per filter. */
  base?: number;
  onChange?: (chips: string[]) => void;
  theme?: 'dark' | 'light';
  /** Showcase mode: adds and removes filters until touched. */
  autoplay?: boolean;
}
export interface FoldChips {
  readonly value: string[];
  add(chip: string): void;
  destroy(): void;
}

const CSS = `
.mmsef{width:520px;max-width:100%;padding:18px}
.mmsef__top{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.mmsef__top span{font-size:13px;color:var(--mmse-soft);font-variant-numeric:tabular-nums}
.mmsef__top b{font-weight:500;color:var(--mmse-text)}
.mmsef__row{position:relative;height:36px}
.mmsef__c,.mmsef__more{position:absolute;left:0;top:0;display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 6px 0 12px;border:0;border-radius:17px;background:var(--mmse-raise);box-shadow:inset 0 0 0 1px var(--mmse-line);font-size:13px;white-space:nowrap;will-change:transform,opacity}
.mmsef__c button{width:22px;height:22px;border:0;border-radius:50%;background:none;color:var(--mmse-soft);cursor:pointer}
.mmsef__c button:hover{background:var(--mmse-line);color:var(--mmse-text)}
.mmsef__more{padding:0 12px;background:var(--mmse-a);color:var(--mmse-ink);box-shadow:none;font-weight:500;cursor:pointer;z-index:2}
.mmsef__more[hidden]{display:none}
.mmsef__add{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}
.mmsef__add button{height:30px;padding:0 10px;border:0;border-radius:15px;background:var(--mmse-field);box-shadow:inset 0 0 0 1px var(--mmse-line);font-size:12px;color:var(--mmse-soft);cursor:pointer}
.mmsef__add button:hover{color:var(--mmse-text)}
.mmsef__clear{margin-left:auto;border:0;background:none;color:var(--mmse-soft);font-size:12px;text-decoration:underline;cursor:pointer}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsef-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsef-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const SUGGEST = ['Under $50', 'Free delivery', 'In stock', '4★ and up', 'Waterproof', 'New this week', 'Black', 'Size M'];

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
export function createFoldChips(host: HTMLElement, opts: FoldChipsOptions = {}): FoldChips {
  seekInjectCss();
  injectCss();
  let chips = [...(opts.value ?? ['Jackets', 'Under $50', 'Free delivery', 'In stock', 'Waterproof'])];
  const base = opts.base ?? 1284;
  const root = document.createElement('div');
  root.className = `mmsef mmse mmse-card${opts.theme === 'light' ? ' is-light' : ''}`;
  root.innerHTML = `<div class="mmsef__top"><h3 class="mmse-title">Filters</h3><span aria-live="polite"><b class="n"></b> results</span></div><div class="mmsef__row" role="group" aria-label="Active filters"><button type="button" class="mmsef__more" aria-expanded="false"></button></div><div class="mmsef__add"><span style="font-size:12px;color:var(--mmse-soft);align-self:center">Add:</span></div>`;
  host.append(root);
  const row = root.querySelector('.mmsef__row') as HTMLElement;
  const more = root.querySelector('.mmsef__more') as HTMLButtonElement;
  const count = root.querySelector('.mmsef__top .n')!;
  const addRow = root.querySelector('.mmsef__add') as HTMLElement;
  type C = { label: string; el: HTMLElement; x: { x: number; v: number }; o: number; gone: boolean; hidden: boolean };
  const views = new Map<string, C>();
  let expanded = false, user = false;
  const cnt = { x: base, v: 0 };
  const target = () => Math.max(3, Math.round(base * Math.pow(0.62, chips.length)));
  const make = (label: string) => {
    const el = document.createElement('span');
    el.className = 'mmsef__c';
    el.innerHTML = `${seekEsc(label)}<button type="button" aria-label="Remove ${seekEsc(label)}">✕</button>`;
    el.querySelector('button')!.addEventListener('click', () => ((user = true), remove(label)));
    row.insertBefore(el, more);
    const c: C = { label, el, x: { x: -20, v: 0 }, o: 0, gone: false, hidden: false };
    views.set(label, c);
    return c;
  };
  const sync = () => {
    chips.forEach((l) => (views.has(l) && !views.get(l)!.gone) || make(l));
    for (const [, c] of views) if (!chips.includes(c.label)) c.gone = true;
    addRow.querySelectorAll('button').forEach((b) => b.remove());
    SUGGEST.filter((s) => !chips.includes(s)).slice(0, 5).forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = `+ ${s}`;
      b.addEventListener('click', () => ((user = true), add(s)));
      addRow.append(b);
    });
    if (chips.length && !addRow.querySelector('.mmsef__clear')) {
      const c = document.createElement('button');
      c.type = 'button';
      c.className = 'mmsef__clear';
      c.textContent = 'Clear all';
      c.addEventListener('click', () => ((user = true), (chips = []), sync()));
      addRow.append(c);
    }
    opts.onChange?.([...chips]);
  };
  const add = (s: string) => {
    if (!chips.includes(s)) chips.push(s);
    sync();
  };
  const remove = (s: string) => {
    chips = chips.filter((c) => c !== s);
    sync();
  };
  more.addEventListener('click', () => {
    user = true;
    expanded = !expanded;
    more.setAttribute('aria-expanded', String(expanded));
  });
  sync();
  let t = 0, ai = 0;
  const plan: [number, () => void][] = [[0.8, () => add('4★ and up')], [1.6, () => add('New this week')], [2.6, () => ((expanded = true))], [3.8, () => ((expanded = false))], [4.6, () => remove('Under $50')], [5.4, () => remove('4★ and up')], [6.2, () => remove('New this week')]];
  const stop = seekLoop(root, (dt) => {
    const still = seekReduced();
    if (opts.autoplay && !user) {
      t += dt;
      while (ai < plan.length && t >= plan[ai]![0]) plan[ai++]![1]();
      if (t > 7) (t = 0), (ai = 0);
    }
    // lay chips out left to right; whatever does not fit folds behind the counter
    const W = row.clientWidth, gap = 6, live = chips.map((l) => views.get(l)!).filter(Boolean);
    let x = 0, fit = live.length;
    const widths = live.map((c) => c.el.offsetWidth);
    const moreW = 56;
    if (!expanded) {
      let acc = 0;
      for (let i = 0; i < live.length; i++) {
        const need = acc + widths[i]! + (i < live.length - 1 ? gap + moreW : 0);
        if (need > W) {
          fit = i;
          break;
        }
        acc += widths[i]! + gap;
      }
    }
    const hiddenN = live.length - fit;
    more.hidden = hiddenN <= 0 && !expanded;
    more.textContent = expanded ? 'Less' : `+${hiddenN}`;
    more.setAttribute('aria-label', expanded ? 'Show fewer filters' : `${hiddenN} more filters`);
    row.style.height = expanded ? `${Math.ceil((widths.reduce((a, b) => a + b + gap, 0) + moreW) / W) * 42}px` : '36px';
    let line = 0;
    live.forEach((c, i) => {
      let tx: number, ty = 0;
      if (expanded) {
        if (x + widths[i]! > W) (x = 0), line++;
        tx = x;
        ty = line * 42;
        x += widths[i]! + gap;
      } else if (i < fit) (tx = x), (x += widths[i]! + gap);
      else tx = x + 6; // tucked behind the counter
      c.hidden = !expanded && i >= fit;
      if (still) c.x.x = tx;
      else seekSpring(c.x, tx, 320, 26, dt);
      c.o = Math.max(0, Math.min(1, c.o + dt * (c.hidden ? -6 : 5)));
      c.el.style.transform = `translate(${c.x.x.toFixed(1)}px,${ty}px) scale(${c.hidden ? 0.85 : 1})`;
      c.el.style.opacity = String(c.o);
      c.el.style.pointerEvents = c.hidden ? 'none' : '';
      c.el.setAttribute('aria-hidden', String(c.hidden));
    });
    const mx = expanded ? (x + moreW > W ? 0 : x) : x;
    more.style.transform = `translate(${mx.toFixed(1)}px,${expanded ? (x + moreW > W ? line + 1 : line) * 42 : 0}px)`;
    for (const [k, c] of views) {
      if (!c.gone) continue;
      c.o -= dt * 6;
      c.el.style.opacity = String(Math.max(0, c.o));
      c.el.style.transform += ' scale(.8)';
      if (c.o <= 0 || still) c.el.remove(), views.delete(k);
    }
    // the result count rolls toward its new value
    const tgt = target();
    if (still) cnt.x = tgt;
    else seekSpring(cnt, tgt, 120, 22, dt);
    count.textContent = Math.round(cnt.x).toLocaleString();
  });
  return {
    get value() {
      return [...chips];
    },
    add: (s: string) => ((user = true), add(s)),
    destroy() {
      stop();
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
