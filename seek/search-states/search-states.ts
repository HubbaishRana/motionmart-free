/*!
 * Search States · Motionmart · Seek pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * Every state a search box goes through, designed and connected: the skeleton shimmers while it
 * loads and each placeholder morphs into its real result; no results offers "Did you mean" with a
 * correction you can take; an error keeps the query and offers a retry. A live region tells screen
 * readers which state it is in. Plug in `search(q)`; the demo fakes latency. No dependencies.
 */

export interface SearchStatesOptions {
  search?: (q: string) => Promise<string[]>;
  theme?: 'dark' | 'light';
  /** Showcase mode: runs through loading, results, empty and error until touched. */
  autoplay?: boolean;
}
export interface SearchStates {
  destroy(): void;
}

const CSS = `
.mmset{width:460px;max-width:100%;padding:18px}
.mmset__body{position:relative;min-height:250px;margin-top:12px}
.mmset__row{display:flex;align-items:center;gap:12px;height:52px;padding:0 8px;border-radius:12px;will-change:opacity}
.mmset__row i{flex:none;width:36px;height:36px;border-radius:10px;background:var(--mmse-field)}
.mmset__row div{flex:1;min-width:0}
.mmset__row b{display:block;font-size:14px;font-weight:500}
.mmset__row small{display:block;font-size:12px;color:var(--mmse-soft)}
.mmset__sk i,.mmset__sk .l{background:linear-gradient(90deg,var(--mmse-field) 0 40%,var(--mmse-raise) 50%,var(--mmse-field) 60% 100%);background-size:300% 100%;animation:mmset-sh 1.2s linear infinite}
.mmset__sk .l{display:block;height:10px;border-radius:5px;margin:5px 0}
@keyframes mmset-sh{from{background-position:100% 0}to{background-position:-50% 0}}
.mmset__msg{padding:30px 10px;text-align:center}
.mmset__msg svg{color:var(--mmse-soft)}
.mmset__msg b{display:block;margin:10px 0 4px;font-size:15px;font-weight:500}
.mmset__msg p{margin:0 auto 14px;max-width:30ch;font-size:13px;color:var(--mmse-soft)}
.mmset__msg button{height:34px;padding:0 14px;border:0;border-radius:10px;background:var(--mmse-a);color:var(--mmse-ink);font-weight:500;cursor:pointer}
.mmset__msg button.ghost{background:var(--mmse-field);color:var(--mmse-text);box-shadow:inset 0 0 0 1px var(--mmse-line)}
.mmset__fade{animation:mmset-in .35s cubic-bezier(.2,.9,.3,1) both}
@keyframes mmset-in{from{opacity:0;transform:translateY(6px)}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmset-css')) return;
  const s = document.createElement('style');
  s.id = 'mmset-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const LIB = ['Design tokens guide', 'Design review checklist', 'Designing for dark mode', 'Desktop app release notes', 'Deploying to production'];
const OOPS = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16v.5"/></svg>';
const NONE = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8.5 11h5"/></svg>';
// the closest library word to a misspelling (edit distance), for "Did you mean"
const dist = (a: string, b: string) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0]![j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length]![b.length]!;
};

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
export function createSearchStates(host: HTMLElement, opts: SearchStatesOptions = {}): SearchStates {
  seekInjectCss();
  injectCss();
  let failNext = false;
  const search = opts.search ?? ((q: string) => new Promise<string[]>((res, rej) => setTimeout(() => (failNext ? ((failNext = false), rej(new Error('offline'))) : res(LIB.filter((l) => seekMatch(q, l, 1)))), 900)));
  const root = document.createElement('div');
  root.className = `mmset mmse mmse-card${opts.theme === 'light' ? ' is-light' : ''}`;
  root.innerHTML = `<form><label class="mmse-input">${SEEK_ICON}<input type="search" aria-label="Search the docs" placeholder="Search the docs" autocomplete="off"></label></form><div class="mmset__body" aria-busy="false"></div><p class="mmse-sr" aria-live="polite"></p>`;
  host.append(root);
  const input = root.querySelector('input')!;
  const body = root.querySelector('.mmset__body') as HTMLElement;
  const live = root.querySelector('.mmse-sr')!;
  let req = 0, user = false;
  const words = [...new Set(LIB.join(' ').toLowerCase().split(/\W+/).filter((w) => w.length > 3))];
  const run = async (q: string) => {
    q = q.trim();
    if (!q) return void (body.innerHTML = '');
    const my = ++req;
    body.setAttribute('aria-busy', 'true');
    live.textContent = 'Searching';
    body.innerHTML = Array.from({ length: 4 }, () => '<div class="mmset__row mmset__sk"><i></i><div><span class="l" style="width:62%"></span><span class="l" style="width:38%"></span></div></div>').join('');
    try {
      const res = await search(q);
      if (my !== req) return;
      body.setAttribute('aria-busy', 'false');
      if (!res.length) {
        const fix = words.map((w) => [w, dist(q.toLowerCase(), w)] as const).sort((a, b) => a[1] - b[1])[0];
        const sug = fix && fix[1] <= 3 ? fix[0] : '';
        body.innerHTML = `<div class="mmset__msg mmset__fade">${NONE}<b>No results for “${seekEsc(q)}”</b><p>${sug ? 'Check the spelling, or try the word below.' : 'Try a shorter word or a different term.'}</p>${sug ? `<button type="button">Search “${seekEsc(sug)}”</button>` : ''}</div>`;
        body.querySelector('button')?.addEventListener('click', () => ((user = true), (input.value = sug), void run(sug)));
        live.textContent = `No results.${sug ? ` Did you mean ${sug}?` : ''}`;
        return;
      }
      // each skeleton row turns into a result, top to bottom
      const rows = [...body.querySelectorAll<HTMLElement>('.mmset__row')];
      res.slice(0, 4).forEach((r, i) => {
        const m = seekMatch(q, r);
        setTimeout(() => {
          if (my !== req) return;
          const el = rows[i] ?? body.appendChild(document.createElement('div'));
          el.className = 'mmset__row mmset__fade';
          el.innerHTML = `<i aria-hidden="true" style="background:color-mix(in srgb,var(--mmse-a) 18%,var(--mmse-field))"></i><div><b>${seekMark(r, m?.ranges ?? [])}</b><small>Docs · updated this week</small></div>`;
        }, seekReduced() ? 0 : i * 70);
      });
      setTimeout(() => my === req && rows.slice(res.length).forEach((r) => r.remove()), res.length * 70);
      live.textContent = `${res.length} results`;
    } catch {
      if (my !== req) return;
      body.setAttribute('aria-busy', 'false');
      body.innerHTML = `<div class="mmset__msg mmset__fade">${OOPS}<b>We could not reach the search</b><p>Your query is safe. Check the connection and try again.</p><button type="button" class="ghost">Retry</button></div>`;
      body.querySelector('button')!.addEventListener('click', () => ((user = true), void run(q)));
      live.textContent = 'Search failed. Retry available.';
    }
  };
  let deb = 0;
  input.addEventListener('input', () => {
    user = true;
    clearTimeout(deb);
    deb = window.setTimeout(() => void run(input.value), 250);
  });
  root.querySelector('form')!.addEventListener('submit', (e) => (e.preventDefault(), void run(input.value)));
  let t = 0, ai = 0;
  const plan: [number, () => void][] = [[0.5, () => ((input.value = 'design'), void run('design'))], [2.8, () => ((input.value = 'desgin'), void run('desgin'))], [4.6, () => (body.querySelector('button') as HTMLButtonElement | null)?.click()], [6.6, () => ((failNext = true), (input.value = 'deploy'), void run('deploy'))], [8.2, () => (body.querySelector('button') as HTMLButtonElement | null)?.click()]];
  const stop = seekLoop(root, (dt) => {
    if (opts.autoplay && !user) {
      t += dt;
      while (ai < plan.length && t >= plan[ai]![0]) (plan[ai++]![1](), (user = false));
      if (t > 10) (t = 0), (ai = 0);
    }
  });
  return {
    destroy() {
      stop();
      clearTimeout(deb);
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
