/*!
 * Ink Autocomplete · Motionmart · Seek pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * An autocomplete that shows its working. As you type, suggestions rise in and the letters that
 * matched get inked with a sweep; the best match appears as a ghost completion right in the
 * field (Tab or → accepts it). Arrow keys move a spring highlight. ARIA combobox with listbox.
 * Bring your own `items` or an async `source(query)`. No dependencies.
 */

export interface InkAutocompleteOptions {
  label?: string;
  placeholder?: string;
  items?: string[];
  /** Async suggestions instead of `items`. */
  source?: (query: string) => Promise<string[]>;
  onSelect?: (value: string) => void;
  theme?: 'dark' | 'light';
  /** Showcase mode: types queries and accepts suggestions until touched. */
  autoplay?: boolean;
}
export interface InkAutocomplete {
  readonly value: string;
  destroy(): void;
}

const CSS = `
.mmsei{width:420px;max-width:100%;padding:20px}
.mmsei label{display:block;margin-bottom:8px;font-size:13px;color:var(--mmse-soft)}
.mmsei__field{position:relative}
.mmsei__ghost{position:absolute;left:42px;top:0;height:46px;line-height:46px;font-size:15px;color:var(--mmse-soft);opacity:.55;pointer-events:none;white-space:pre;overflow:hidden}
.mmsei__ghost b{visibility:hidden;font-weight:400}
.mmsei__tab{position:absolute;right:12px;top:12px;opacity:0;transition:opacity .2s}
.mmsei__field.has-ghost .mmsei__tab{opacity:1}
.mmsei__list{position:relative;margin:8px 0 0;padding:6px;border-radius:14px;background:var(--mmse-raise);box-shadow:0 18px 40px -18px rgb(0 0 0/.7),inset 0 0 0 1px var(--mmse-line);list-style:none;min-height:52px}
.mmsei__list[hidden]{display:none}
.mmsei__list li{position:relative;z-index:1;display:flex;align-items:center;gap:10px;height:40px;padding:0 10px;border-radius:10px;font-size:14px;cursor:pointer;will-change:transform,opacity}
.mmsei__list li svg{flex:none;color:var(--mmse-soft)}
.mmsei__list mark{background-size:var(--ink,0%) 2px}
.mmsei__hl{position:absolute;left:6px;right:6px;top:0;height:40px;border-radius:10px;background:var(--mmse-field);pointer-events:none;will-change:transform}
.mmsei__none{padding:10px;font-size:13px;color:var(--mmse-soft)}
.mmsei__picked{margin-top:12px;min-height:20px;font-size:13px;color:var(--mmse-soft)}
.mmsei__picked b{color:var(--mmse-text);font-weight:500}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsei-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsei-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const CITIES = ['Amsterdam', 'Athens', 'Austin', 'Barcelona', 'Berlin', 'Bogotá', 'Boston', 'Brussels', 'Buenos Aires', 'Cairo', 'Cape Town', 'Copenhagen', 'Dubai', 'Dublin', 'Istanbul', 'Karachi', 'Kyoto', 'Lagos', 'Lahore', 'Lisbon', 'London', 'Los Angeles', 'Madrid', 'Melbourne', 'Mexico City', 'Milan', 'Montréal', 'Mumbai', 'Nairobi', 'New York', 'Oslo', 'Paris', 'Prague', 'Rome', 'San Francisco', 'Seoul', 'Singapore', 'Stockholm', 'Sydney', 'Tokyo', 'Toronto', 'Vienna', 'Zürich'];
const PIN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';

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
export function createInkAutocomplete(host: HTMLElement, opts: InkAutocompleteOptions = {}): InkAutocomplete {
  seekInjectCss();
  injectCss();
  const items = opts.items ?? CITIES;
  const uid = `mmsei${Math.random().toString(36).slice(2, 7)}`;
  const root = document.createElement('div');
  root.className = `mmsei mmse mmse-card${opts.theme === 'light' ? ' is-light' : ''}`;
  root.innerHTML = `<label for="${uid}"></label><div class="mmsei__field"><div class="mmse-input">${SEEK_ICON}<input id="${uid}" role="combobox" aria-autocomplete="both" aria-expanded="false" aria-controls="${uid}-l" autocomplete="off" spellcheck="false"></div><span class="mmsei__ghost" aria-hidden="true"></span><kbd class="mmsei__tab" aria-hidden="true">Tab</kbd></div><ul class="mmsei__list" id="${uid}-l" role="listbox" hidden></ul><p class="mmsei__picked" aria-live="polite"></p>`;
  host.append(root);
  root.querySelector('label')!.textContent = opts.label ?? 'Destination';
  const input = root.querySelector('input')!;
  input.placeholder = opts.placeholder ?? 'Where to?';
  const field = root.querySelector('.mmsei__field') as HTMLElement;
  const ghost = root.querySelector('.mmsei__ghost') as HTMLElement;
  const list = root.querySelector('.mmsei__list') as HTMLElement;
  const picked = root.querySelector('.mmsei__picked')!;
  let res: string[] = [], sel = 0, user = false, req = 0;
  const hy = { x: 0, v: 0 };
  type L = { el: HTMLElement; y: { x: number; v: number }; ink: number; delay: number };
  let lis: L[] = [];
  const show = async () => {
    const q = input.value;
    const my = ++req;
    const pool = opts.source ? await opts.source(q) : items;
    if (my !== req) return;
    const scored = pool.map((s) => ({ s, m: seekMatch(q, s) })).filter((x) => x.m && q.trim()) as { s: string; m: NonNullable<ReturnType<typeof seekMatch>> }[];
    scored.sort((a, b) => b.m.score - a.m.score);
    const top = scored.slice(0, 6);
    res = top.map((x) => x.s);
    sel = 0;
    list.hidden = !q.trim();
    input.setAttribute('aria-expanded', String(!list.hidden));
    list.innerHTML = `<span class="mmsei__hl" aria-hidden="true"></span>${top.map((x, i) => `<li role="option" id="${uid}-o${i}">${PIN}<span>${seekMark(x.s, x.m.ranges)}</span></li>`).join('')}${top.length ? '' : `<li class="mmsei__none" role="presentation">No places match “${seekEsc(q)}”</li>`}`;
    lis = [...list.querySelectorAll<HTMLElement>('li[role=option]')].map((el, i) => ({ el, y: { x: seekReduced() ? 0 : 10, v: 0 }, ink: seekReduced() ? 1 : 0, delay: i * 0.03 }));
    lis.forEach((l, i) => {
      l.el.addEventListener('pointermove', () => setSel(i));
      l.el.addEventListener('click', () => ((user = true), choose(res[i]!)));
    });
    setSel(0, true);
  };
  const setSel = (i: number, snap = false) => {
    sel = Math.max(0, Math.min(res.length - 1, i));
    lis.forEach((l, j) => l.el.setAttribute('aria-selected', String(j === sel)));
    if (lis[sel]) input.setAttribute('aria-activedescendant', lis[sel]!.el.id);
    if (snap && lis[sel]) hy.x = lis[sel]!.el.offsetTop;
    // ghost completion: only when the best match starts with what you typed
    const best = res[sel] ?? '', q = input.value;
    const ok = q && best.toLowerCase().startsWith(q.toLowerCase());
    ghost.innerHTML = ok ? `<b>${seekEsc(q)}</b>${seekEsc(best.slice(q.length))}` : '';
    field.classList.toggle('has-ghost', !!ok);
  };
  const choose = (v: string) => {
    input.value = v;
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    ghost.innerHTML = '';
    field.classList.remove('has-ghost');
    picked.innerHTML = `Going to <b>${seekEsc(v)}</b>`;
    opts.onSelect?.(v);
  };
  input.addEventListener('input', () => ((user = true), void show()));
  input.addEventListener('keydown', (e) => {
    user = true;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') e.preventDefault(), setSel(sel + (e.key === 'ArrowDown' ? 1 : -1));
    else if (e.key === 'Enter' && res[sel] && !list.hidden) e.preventDefault(), choose(res[sel]!);
    else if ((e.key === 'Tab' || e.key === 'ArrowRight') && field.classList.contains('has-ghost') && input.selectionStart === input.value.length) e.preventDefault(), choose(res[sel]!);
    else if (e.key === 'Escape') (list.hidden = true), input.setAttribute('aria-expanded', 'false');
  });
  input.addEventListener('blur', () => setTimeout(() => (list.hidden = true), 150));
  let t = 0, ai = 0, cancel: (() => void) | null = null;
  const typeIt = (s: string) => (cancel?.(), (input.value = ''), (cancel = seekType(input, s, () => void show(), 110)));
  const plan: [number, () => void][] = [[0.5, () => typeIt('lis')], [1.8, () => setSel(0)], [2.4, () => choose(res[0] ?? 'Lisbon')], [3.4, () => typeIt('sf')], [4.6, () => setSel(1)], [5.2, () => setSel(0)], [5.8, () => choose(res[0] ?? 'San Francisco')], [7.2, () => ((input.value = ''), (picked.textContent = ''))]];
  const stop = seekLoop(root, (dt) => {
    const still = seekReduced();
    if (opts.autoplay && !user) {
      t += dt;
      while (ai < plan.length && t >= plan[ai]![0]) plan[ai++]![1]();
      if (t > 7.6) (t = 0), (ai = 0);
    }
    lis.forEach((l) => {
      if (l.delay > 0) return void (l.delay -= dt);
      if (still) (l.y.x = 0), (l.ink = 1);
      else {
        seekSpring(l.y, 0, 300, 22, dt);
        l.ink = Math.min(1, l.ink + dt * 4);
      }
      l.el.style.transform = `translateY(${l.y.x.toFixed(1)}px)`;
      l.el.style.opacity = String(Math.max(0, 1 - l.y.x / 10));
      l.el.style.setProperty('--ink', `${(l.ink * 100).toFixed(0)}%`);
    });
    const hl = list.querySelector('.mmsei__hl') as HTMLElement | null;
    if (hl && lis[sel]) {
      if (still) hy.x = lis[sel]!.el.offsetTop;
      else seekSpring(hy, lis[sel]!.el.offsetTop, 500, 34, dt);
      hl.style.transform = `translateY(${hy.x.toFixed(1)}px)`;
      hl.style.opacity = '1';
    } else if (hl) hl.style.opacity = '0';
  });
  return {
    get value() {
      return input.value;
    },
    destroy() {
      stop();
      cancel?.();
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
