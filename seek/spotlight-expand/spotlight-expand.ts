/*!
 * Spotlight Expand · Motionmart · Seek pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * A search icon in the nav bar that becomes the nav. Press it and the button stretches into a
 * full-width field on one spring (width, radius and position), the nav links slide out of its way
 * one after another, and quick suggestions drop in below. Escape or the close button folds it all
 * back and returns focus. No dependencies.
 */

export interface SpotlightExpandOptions {
  links?: string[];
  suggestions?: string[];
  onSearch?: (q: string) => void;
  theme?: 'dark' | 'light';
  /** Showcase mode: opens, types and closes until touched. */
  autoplay?: boolean;
}
export interface SpotlightExpand {
  toggle(v?: boolean): void;
  destroy(): void;
}

const CSS = `
.mmsep{position:relative;width:640px;max-width:100%;padding:14px;min-height:300px}
.mmsep__nav{position:relative;display:flex;align-items:center;gap:6px;height:54px;padding:0 10px 0 16px;border-radius:16px;background:var(--mmse-field);box-shadow:inset 0 0 0 1px var(--mmse-line)}
.mmsep__logo{display:flex;align-items:center;gap:8px;margin-right:auto;font-weight:500;font-size:14px;white-space:nowrap}
.mmsep__logo i{width:22px;height:22px;border-radius:7px;background:var(--mmse-a)}
.mmsep__nav a{height:34px;padding:0 10px;border-radius:9px;display:flex;align-items:center;font-size:14px;color:var(--mmse-soft);text-decoration:none;white-space:nowrap;will-change:transform,opacity}
.mmsep__nav a:hover{color:var(--mmse-text)}
.mmsep__field{position:absolute;right:10px;top:9px;height:36px;display:flex;align-items:center;gap:8px;padding:0 9px;border-radius:18px;background:var(--mmse-raise);box-shadow:inset 0 0 0 1px var(--mmse-line);overflow:hidden;will-change:width,transform;cursor:pointer}
.mmsep__field svg{flex:none;color:var(--mmse-text)}
.mmsep__field input{flex:1;min-width:0;height:100%;border:0;background:none;outline:0;font-size:14px;opacity:0;pointer-events:none}
.mmsep.is-open .mmsep__field{cursor:text;box-shadow:inset 0 0 0 1.5px var(--mmse-a)}
.mmsep.is-open .mmsep__field input{opacity:1;pointer-events:auto;transition:opacity .2s .12s}
.mmsep__x{flex:none;width:26px;height:26px;border:0;border-radius:50%;background:var(--mmse-line);color:var(--mmse-soft);cursor:pointer;opacity:0;pointer-events:none}
.mmsep.is-open .mmsep__x{opacity:1;pointer-events:auto}
.mmsep__sug{margin:10px 0 0;padding:6px;border-radius:14px;background:var(--mmse-raise);box-shadow:0 18px 40px -18px rgb(0 0 0/.7),inset 0 0 0 1px var(--mmse-line);list-style:none}
.mmsep__sug li{display:flex;align-items:center;gap:10px;height:38px;padding:0 10px;border-radius:10px;font-size:14px;cursor:pointer;will-change:transform,opacity}
.mmsep__sug li:hover{background:var(--mmse-field)}
.mmsep__sug li::before{content:"↗";color:var(--mmse-a)}
.mmsep__hero{padding:40px 10px 0;color:var(--mmse-soft);font-size:14px;transition:opacity .3s}
.mmsep__hero b{display:block;font-size:24px;font-weight:400;color:var(--mmse-text);letter-spacing:-.02em;margin-bottom:6px}
.mmsep.is-open .mmsep__hero{opacity:.15}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsep-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsep-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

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
export function createSpotlightExpand(host: HTMLElement, opts: SpotlightExpandOptions = {}): SpotlightExpand {
  seekInjectCss();
  injectCss();
  const links = opts.links ?? ['Shop', 'Journal', 'Stores', 'Help'];
  const sugs = opts.suggestions ?? ['Linen shirts', 'Gift guide', 'Store opening hours', 'Returns'];
  const root = document.createElement('div');
  root.className = `mmsep mmse mmse-card${opts.theme === 'light' ? ' is-light' : ''}`;
  root.innerHTML = `<nav class="mmsep__nav" aria-label="Main"><span class="mmsep__logo"><i aria-hidden="true"></i>Atelier</span>${links.map((l) => `<a href="#">${seekEsc(l)}</a>`).join('')}<span style="width:40px"></span><form class="mmsep__field" role="search">${SEEK_ICON}<input type="search" aria-label="Search" placeholder="Search products, stories, stores"><button type="button" class="mmsep__x" aria-label="Close search">✕</button></form></nav><ul class="mmsep__sug" hidden></ul><div class="mmsep__hero"><b>New season, slow made.</b>Linen, wool and the odd surprise.</div>`;
  host.append(root);
  const nav = root.querySelector('.mmsep__nav') as HTMLElement;
  const field = root.querySelector('.mmsep__field') as HTMLFormElement;
  const input = field.querySelector('input')!;
  const xBtn = root.querySelector('.mmsep__x') as HTMLButtonElement;
  const as = [...root.querySelectorAll<HTMLElement>('.mmsep__nav a')];
  const sug = root.querySelector('.mmsep__sug') as HTMLElement;
  field.setAttribute('aria-expanded', 'false');
  let open = false, user = false, since = 0;
  const k = { x: 0, v: 0 };
  const renderSug = () => {
    const q = input.value;
    const list = sugs.map((s) => ({ s, m: seekMatch(q, s) })).filter((x) => x.m);
    sug.innerHTML = list.map((x, i) => `<li tabindex="0" style="--d:${i}">${seekMark(x.s, x.m!.ranges)}</li>`).join('');
    sug.querySelectorAll('li').forEach((li, i) => li.addEventListener('click', () => ((user = true), (input.value = list[i]!.s), go())));
    since = 0;
  };
  const toggle = (v = !open) => {
    open = v;
    root.classList.toggle('is-open', v);
    field.setAttribute('aria-expanded', String(v));
    sug.hidden = !v;
    if (v) {
      renderSug();
      if (user) setTimeout(() => input.focus(), 60);
    } else {
      input.value = '';
      if (user) field.querySelector('svg') && (field as HTMLElement).focus?.();
    }
  };
  const go = () => {
    const q = input.value.trim();
    if (q) opts.onSearch?.(q);
    toggle(false);
  };
  field.tabIndex = 0;
  field.addEventListener('click', (e) => !open && e.target !== xBtn && ((user = true), toggle(true)));
  field.addEventListener('keydown', (e) => {
    if (!open && (e.key === 'Enter' || e.key === ' ') && e.target === field) e.preventDefault(), (user = true), toggle(true);
    if (e.key === 'Escape' && open) (user = true), toggle(false);
  });
  field.addEventListener('submit', (e) => (e.preventDefault(), (user = true), go()));
  xBtn.addEventListener('click', () => ((user = true), toggle(false)));
  input.addEventListener('input', () => ((user = true), renderSug()));
  let t = 0, ai = 0, cancel: (() => void) | null = null;
  const plan: [number, () => void][] = [[0.6, () => toggle(true)], [1.4, () => (cancel?.(), (cancel = seekType(input, 'lin', renderSug, 140)))], [3.2, () => toggle(false)], [4.6, () => toggle(true)], [6, () => toggle(false)]];
  const stop = seekLoop(root, (dt) => {
    const still = seekReduced();
    if (opts.autoplay && !user) {
      t += dt;
      while (ai < plan.length && t >= plan[ai]![0]) plan[ai++]![1]();
      if (t > 7) (t = 0), (ai = 0);
    }
    since += dt;
    if (still) k.x = open ? 1 : 0;
    else seekSpring(k, open ? 1 : 0, 200, 20, dt);
    const p = Math.max(0, Math.min(1.02, k.x));
    // the field grows from a 36 px circle at the right to the width after the logo
    const W = nav.clientWidth, logoW = (nav.querySelector('.mmsep__logo') as HTMLElement).offsetWidth + 30;
    const full = W - logoW - 10;
    field.style.width = `${(36 + (full - 36) * p).toFixed(1)}px`;
    // links slide right and fade, nearest the field first
    as.forEach((a, i) => {
      const order = as.length - 1 - i;
      const lp = Math.max(0, Math.min(1, p * 1.6 - order * 0.15));
      a.style.transform = `translateX(${(lp * 24).toFixed(1)}px)`;
      a.style.opacity = String(1 - lp);
      a.style.visibility = lp > 0.98 ? 'hidden' : '';
    });
    sug.querySelectorAll<HTMLElement>('li').forEach((li, i) => {
      const lp = Math.max(0, Math.min(1, (since - i * 0.05) * 5));
      li.style.opacity = String(lp);
      li.style.transform = `translateY(${((1 - lp) * 8).toFixed(1)}px)`;
    });
  });
  return {
    toggle: (v?: boolean) => ((user = true), toggle(v)),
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
