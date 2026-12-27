/*!
 * Code Block · Motionmart · Mono pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A highlighted code block that walks you through the code. Each step has a note and a range of lines; going to
 * the next step slides the highlight band down to its lines and stretches it to fit, while the note changes
 * under it. Copy takes the whole file. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface CodeStep {
  /** First and last line (1-based). */
  lines: [number, number];
  note: string;
}
export interface CodeBlockOptions {
  code?: string;
  lang?: MzLang;
  filename?: string;
  steps?: CodeStep[];
  label?: string;
  dark?: boolean;
  onStep?: (i: number) => void;
  /** Showcase mode: moves to the next step every N ms while visible. */
  autoplay?: number | false;
}
export interface CodeBlock {
  readonly step: number;
  go(i: number): void;
  destroy(): void;
}

const CODE = `import { createClient } from './api';

const client = createClient({
  baseUrl: 'https://api.example.com',
  retries: 3,
});

export async function getOrder(id: string) {
  const res = await client.get(\`/orders/\${id}\`);
  if (!res.ok) throw new Error('Order not found');
  return res.json() as Promise<Order>;
}`;
const STEPS: CodeStep[] = [
  { lines: [1, 1], note: 'Import the client factory from your API module.' },
  { lines: [3, 6], note: 'One client for the app: a base URL and three retries on network errors.' },
  { lines: [8, 12], note: 'Each call is a small typed function; a missing order throws a clear error.' },
  { lines: [10, 10], note: 'Fail loudly: the caller decides whether to show a message or retry.' },
];
const CSS = `
.mmmzc .mmmzc__band{position:absolute;left:0;right:0;top:0;height:20px;background:color-mix(in srgb,var(--mmmz-a) 13%,transparent);pointer-events:none;will-change:transform}
.mmmzc .mmmzc__ln.is-dim{opacity:.45;transition:opacity .35s}
.mmmzc .mmmzc__ln{transition:opacity .35s}
.mmmzc .mmmzc__ln:not(.is-dim) > .mmmz__no{color:var(--mmmz-a);opacity:1}
.mmmzc .mmmzc__foot{display:flex;align-items:center;gap:10px;padding:10px 10px 10px 14px;border-top:1px solid var(--mmmz-line);background:var(--mmmz-bar)}
.mmmzc .mmmzc__note{flex:1;min-width:0;font-size:13px;line-height:1.4;color:var(--mmmz-tx)}
.mmmzc .mmmzc__note > small{display:block;font-size:11.5px;color:var(--mmmz-soft);margin-bottom:2px}
.mmmzc .mmmzc__nav{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:8px;background:var(--mmmz-line);color:var(--mmmz-tx)}
.mmmzc .mmmzc__nav:disabled{opacity:.35;cursor:default}
.mmmzc .mmmzc__nav > svg{width:14px;height:14px}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmmzc-css')) return;
  const s = document.createElement('style');
  s.id = 'mmmzc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const CHEV = (d: string) => `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

// ---- Mono kit (code UI: one highlighter, one code surface, copy, and FLIP motion so every change to code is a movement) ----
const MONO_CSS = `
.mmmz,.mmmz *,.mmmz *::before,.mmmz *::after{box-sizing:border-box}
.mmmz{--mmmz-a:var(--mono-accent,#db9336);--mmmz-ink:var(--mono-ink,#241500);--mmmz-tx:#f1f1f3;--mmmz-soft:rgb(241 241 243/.62);--mmmz-line:rgb(255 255 255/.1);--mmmz-bg:#141518;--mmmz-bar:#1c1d21;--mmmz-l:0;
--mmmz-c:#e4e5e8;--mmmz-cm:#80848c;--mmmz-st:#a5c98f;--mmmz-kw:color-mix(in srgb,var(--mmmz-a) 88%,#fff);--mmmz-nu:#e8957f;--mmmz-fn:#93b9ee;--mmmz-ty:#7cc6bd;--mmmz-pu:#9da1a9;
--mmmz-add:rgb(87 171 90/.16);--mmmz-del:rgb(229 83 75/.16);--mmmz-addt:#7fcf83;--mmmz-delt:#f08a82;
--mmmz-mono:ui-monospace,"SF Mono","Cascadia Mono","Segoe UI Mono",Menlo,Consolas,monospace;
position:relative;display:block;width:440px;max-width:100%;-webkit-tap-highlight-color:transparent;font:500 14px/1.3 var(--mm-font-body,system-ui,sans-serif);color:var(--mmmz-tx);text-wrap:pretty}
:where([data-theme=light]) .mmmz:not(.mmmz--dark):not(:where([data-theme=dark]) .mmmz),.mmmz.mmmz--light{--mmmz-tx:#17181c;--mmmz-soft:rgb(23 24 28/.62);--mmmz-line:rgb(20 20 30/.1);--mmmz-bg:#fbfbfc;--mmmz-bar:#f0f1f3;--mmmz-l:1;
--mmmz-c:#1f2328;--mmmz-cm:#6e7781;--mmmz-st:#2f7d32;--mmmz-kw:color-mix(in srgb,var(--mmmz-a) 62%,#000);--mmmz-nu:#b3401f;--mmmz-fn:#2557b3;--mmmz-ty:#0f7a72;--mmmz-pu:#57606a;
--mmmz-add:rgb(46 160 67/.12);--mmmz-del:rgb(207 34 46/.1);--mmmz-addt:#1a7f37;--mmmz-delt:#cf222e}
:where(.mmmz) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmmz [hidden]{display:none!important}
.mmmz .mmmz__hd{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 12px}
.mmmz .mmmz__lb{font-weight:500;font-size:14px}
.mmmz .mmmz__val{font:400 13px/1.2 var(--mmmz-mono);color:var(--mmmz-soft);white-space:nowrap}
.mmmz .mmmz__win{position:relative;border-radius:12px;background:var(--mmmz-bg);box-shadow:0 0 0 1px var(--mmmz-line),0 14px 30px -18px rgb(0 0 0/.6);overflow:hidden}
.mmmz .mmmz__bar{display:flex;align-items:center;gap:10px;height:38px;padding:0 6px 0 14px;background:var(--mmmz-bar);border-bottom:1px solid var(--mmmz-line);font:400 12.5px/1 var(--mmmz-mono);color:var(--mmmz-soft)}
.mmmz .mmmz__bar > .mmmz__grow{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mmmz .mmmz__copy{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:7px;font:500 12px/1 var(--mm-font-body,system-ui,sans-serif);color:var(--mmmz-soft)}
.mmmz .mmmz__copy:hover{background:var(--mmmz-line);color:var(--mmmz-tx)}
.mmmz .mmmz__copy > svg{width:14px;height:14px}
.mmmz .mmmz__copy.is-done{color:var(--mmmz-addt)}
.mmmz .mmmz__code{position:relative;margin:0;padding:12px 0;font:400 13px/20px var(--mmmz-mono);color:var(--mmmz-c);tab-size:2;overflow-x:auto;-webkit-user-select:text;user-select:text}
.mmmz .mmmz__ln{position:relative;display:flex;min-height:20px;padding:0 16px 0 0;white-space:pre}
.mmmz .mmmz__no{flex:none;width:42px;padding-right:14px;text-align:right;color:var(--mmmz-cm);opacity:.7;-webkit-user-select:none;user-select:none;font-variant-numeric:tabular-nums}
.mmmz .mmmz-cm{color:var(--mmmz-cm)}.mmmz .mmmz-st{color:var(--mmmz-st)}.mmmz .mmmz-kw{color:var(--mmmz-kw)}.mmmz .mmmz-nu{color:var(--mmmz-nu)}
.mmmz .mmmz-fn{color:var(--mmmz-fn)}.mmmz .mmmz-ty{color:var(--mmmz-ty)}.mmmz .mmmz-pu{color:var(--mmmz-pu)}.mmmz .mmmz-tg{color:var(--mmmz-fn)}.mmmz .mmmz-at{color:var(--mmmz-ty)}
.mmmz :focus-visible{outline:2px solid var(--mmmz-a);outline-offset:2px}
.mmmz-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
export function monoInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmmz-css')) return;
  const s = document.createElement('style');
  s.id = 'mmmz-css';
  s.textContent = MONO_CSS;
  document.head.appendChild(s);
}
export const mzReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const mzClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const mzEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export type MzLang = 'ts' | 'tsx' | 'js' | 'sh' | 'json' | 'text';
const MZ_KW = new Set('import export from default const let var function return if else for while of in new class extends await async type interface as typeof keyof true false null undefined try catch throw this'.split(' '));
const MZ_SH = new Set('npm npx pnpm yarn bun cd git node export'.split(' '));
/** Highlights one line of code into spans (keywords, strings, comments, numbers, calls, types, JSX tags). */
export function mzHighlight(line: string, lang: MzLang = 'ts'): string {
  if (lang === 'text') return mzEsc(line);
  if (lang === 'sh') {
    if (/^\s*#/.test(line)) return `<span class="mmmz-cm">${mzEsc(line)}</span>`;
    return line
      .split(/(\s+)/)
      .map((w, i) => (i === 0 && MZ_SH.has(w) ? `<span class="mmmz-kw">${mzEsc(w)}</span>` : /^--?[\w-]+/.test(w) ? `<span class="mmmz-ty">${mzEsc(w)}</span>` : /^["'].*["']$/.test(w) ? `<span class="mmmz-st">${mzEsc(w)}</span>` : mzEsc(w)))
      .join('');
  }
  const re = /(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*|\/?>)|(\b\d[\d_.]*\b)|([A-Za-z_$][\w$]*)|([{}()[\];,.:=+\-*/<>!?&|]+)/g;
  let out = '', last = 0, m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    out += mzEsc(line.slice(last, m.index));
    const [tok, cm, st, tg, nu, id, pu] = m;
    if (cm) out += `<span class="mmmz-cm">${mzEsc(cm)}</span>`;
    else if (st) out += `<span class="mmmz-st">${mzEsc(st)}</span>`;
    else if (tg && (lang === 'tsx' || lang === 'js')) out += `<span class="mmmz-tg">${mzEsc(tg)}</span>`;
    else if (nu) out += `<span class="mmmz-nu">${nu}</span>`;
    else if (id) {
      const next = line.slice(m.index + id.length).trimStart()[0];
      const prev = line.slice(0, m.index).trimEnd().slice(-1);
      if (lang === 'json') out += mzEsc(id) === 'true' || id === 'false' || id === 'null' ? `<span class="mmmz-kw">${id}</span>` : mzEsc(id);
      else if (MZ_KW.has(id)) out += `<span class="mmmz-kw">${id}</span>`;
      else if (next === '(') out += `<span class="mmmz-fn">${id}</span>`;
      else if (/^[A-Z]/.test(id) || prev === ':') out += `<span class="mmmz-ty">${id}</span>`;
      else if (next === '=' && (lang === 'tsx' || lang === 'js') && /<[A-Za-z][^>]*$/.test(line.slice(0, m.index))) out += `<span class="mmmz-at">${id}</span>`;
      else out += mzEsc(id);
    } else if (pu) out += `<span class="mmmz-pu">${mzEsc(pu)}</span>`;
    else out += mzEsc(tok);
    last = m.index + tok.length;
  }
  return out + mzEsc(line.slice(last));
}
/** A code line element with an optional line number. */
export function mzLine(text: string, lang: MzLang, no?: number) {
  const ln = document.createElement('div');
  ln.className = 'mmmz__ln';
  ln.innerHTML = `${no !== undefined ? `<span class="mmmz__no" aria-hidden="true">${no}</span>` : ''}<span class="mmmz__tx">${mzHighlight(text, lang) || ' '}</span>`;
  return ln;
}
const MZ_COPY = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8.5" rx="1.6"/><path d="M10.5 5.5V3.6A1.6 1.6 0 0 0 8.9 2H3.6A1.6 1.6 0 0 0 2 3.6v5.3a1.6 1.6 0 0 0 1.6 1.6h1.9"/></svg>';
const MZ_TICK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>';
/** A copy button: writes `get()` to the clipboard and says so for 1.6 s. */
export function mzCopy(get: () => string, label = 'Copy') {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'mmmz__copy';
  const set = (done: boolean) => {
    b.classList.toggle('is-done', done);
    b.innerHTML = `${done ? MZ_TICK : MZ_COPY}<span>${done ? 'Copied' : label}</span>`;
  };
  set(false);
  let t = 0;
  b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(get());
    } catch {
      const ta = document.createElement('textarea');
      ta.value = get();
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    set(true);
    clearTimeout(t);
    t = window.setTimeout(() => set(false), 1600);
  });
  return b;
}
/**
 * FLIP: call `first()` before you change the DOM and `play()` after; every keyed element slides from where it
 * was to where it is now, new ones come in from `enter`, and keys that vanished are animated out by you.
 */
export function mzFlip(els: () => HTMLElement[], key: (el: HTMLElement) => string) {
  let before = new Map<string, DOMRect>();
  return {
    first() {
      before = new Map(els().map((e) => [key(e), e.getBoundingClientRect()]));
    },
    play(ms = 420, enter?: (el: HTMLElement) => Keyframe[]) {
      if (mzReduced()) return;
      for (const e of els()) {
        const b = before.get(key(e)), a = e.getBoundingClientRect();
        if (b) {
          const k = a.width ? (e.offsetWidth ? a.width / e.offsetWidth : 1) : 1;
          const dx = (b.left - a.left) / k, dy = (b.top - a.top) / k;
          if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.2,.8,.2,1)' });
        } else if (enter) e.animate(enter(e), { duration: ms, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      }
    },
  };
}
export interface MzSpring {
  x: number;
  v: number;
}
export function mzSpring(s: MzSpring, to: number, dt: number, k = 220, c = 24) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 1e-2 || Math.abs(s.v) > 1e-2;
}
export function mzLoop(el: Element, frame: (dt: number, now: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = mzClamp((now - last) / 1000, 0, 1 / 30);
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
    },
  };
}
export function mzAutoplay(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void) {
  if (!ms) return () => {};
  let seen = true, n = 0;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && fn(n++), ms);
  const stop = () => {
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener('pointerdown', stop, true);
    el.removeEventListener('keydown', stop, true);
  };
  el.addEventListener('pointerdown', stop, true);
  el.addEventListener('keydown', stop, true);
  return stop;
}
export function mzRoot(cls: string, dark?: boolean) {
  const r = document.createElement('div');
  r.className = `mmmz ${cls}${dark === true ? ' mmmz--dark' : dark === false ? ' mmmz--light' : ''}`;
  return r;
}
export function mzHead(root: HTMLElement, label: string) {
  const hd = document.createElement('div');
  hd.className = 'mmmz__hd';
  hd.innerHTML = '<span class="mmmz__lb"></span><span class="mmmz__val" aria-hidden="true"></span>';
  (hd.firstChild as HTMLElement).textContent = label;
  root.appendChild(hd);
  return hd.lastChild as HTMLElement;
}
/**
 * Recolor: every Mono component reads --mono-accent / --mono-ink, so set them on the component or any parent
 * (even :root). accentStyle('#4a7dff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--mono-accent': accent, '--mono-ink': mzInk(accent) };
}
export function mzInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#241500';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#241500' : '#ffffff';
}
// ---- end Mono kit ----
export function createCodeBlock(host: HTMLElement, opts: CodeBlockOptions = {}): CodeBlock {
  monoInjectCss();
  injectCss();
  const code = opts.code ?? CODE, lang = opts.lang ?? 'ts', steps = opts.steps ?? STEPS;
  const reduced = mzReduced();
  const root = mzRoot('mmmzc', opts.dark);
  const out = mzHead(root, opts.label ?? 'Walkthrough');
  const win = document.createElement('div');
  win.className = 'mmmz__win';
  const bar = document.createElement('div');
  bar.className = 'mmmz__bar';
  bar.innerHTML = '<span class="mmmz__grow"></span>';
  (bar.firstChild as HTMLElement).textContent = opts.filename ?? 'orders.ts';
  bar.appendChild(mzCopy(() => code));
  const pre = document.createElement('pre');
  pre.className = 'mmmz__code';
  const band = document.createElement('i');
  band.className = 'mmmzc__band';
  band.setAttribute('aria-hidden', 'true');
  pre.appendChild(band);
  const lines = code.split('\n').map((l, i) => {
    const ln = mzLine(l, lang, i + 1);
    ln.classList.add('mmmzc__ln');
    pre.appendChild(ln);
    return ln;
  });
  const foot = document.createElement('div');
  foot.className = 'mmmzc__foot';
  foot.innerHTML = `<button type="button" class="mmmzc__nav" aria-label="Previous step">${CHEV('M8.5 3L4.5 7l4 4')}</button><p class="mmmzc__note" aria-live="polite" style="margin:0"></p><button type="button" class="mmmzc__nav" aria-label="Next step">${CHEV('M5.5 3l4 4-4 4')}</button>`;
  win.append(bar, pre, foot);
  root.appendChild(win);
  host.appendChild(root);
  const [prev, next] = Array.from(foot.querySelectorAll<HTMLButtonElement>('.mmmzc__nav'));
  const note = foot.querySelector('.mmmzc__note') as HTMLElement;

  let step = 0;
  const Y = { x: 0, v: 0 }, Hh = { x: 20, v: 0 };
  const target = () => {
    const [a, b] = steps[step]!.lines;
    const la = lines[a - 1], lb = lines[b - 1];
    return la && lb ? { y: la.offsetTop, h: lb.offsetTop + lb.offsetHeight - la.offsetTop } : { y: 0, h: 20 };
  };
  const loop = mzLoop(root, (dt) => {
    const t = target();
    const m1 = mzSpring(Y, t.y, dt, 160, 21), m2 = mzSpring(Hh, t.h, dt, 160, 21);
    band.style.transform = `translateY(${Y.x.toFixed(2)}px)`;
    band.style.height = `${Math.max(16, Hh.x).toFixed(2)}px`;
    return m1 || m2;
  });
  const go = (i: number, user = true) => {
    step = mzClamp(i, 0, steps.length - 1);
    const s = steps[step]!;
    lines.forEach((ln, k) => ln.classList.toggle('is-dim', k + 1 < s.lines[0] || k + 1 > s.lines[1]));
    note.innerHTML = `<small>Step ${step + 1} of ${steps.length}</small><span></span>`;
    (note.lastChild as HTMLElement).textContent = s.note;
    if (!reduced) note.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
    prev!.disabled = step === 0;
    next!.disabled = step === steps.length - 1;
    out.textContent = `Lines ${s.lines[0]}${s.lines[1] !== s.lines[0] ? `–${s.lines[1]}` : ''}`;
    if (reduced) {
      const t = target();
      Y.x = t.y;
      Hh.x = t.h;
      band.style.transform = `translateY(${t.y}px)`;
      band.style.height = `${t.h}px`;
    } else loop.kick();
    if (user) opts.onStep?.(step);
  };
  prev!.addEventListener('click', () => go(step - 1));
  next!.addEventListener('click', () => go(step + 1));
  const stopAuto = mzAutoplay(root, opts.autoplay, () => go((step + 1) % steps.length, false));
  go(0, false);
  requestAnimationFrame(() => {
    const t = target();
    Y.x = t.y;
    Hh.x = t.h;
    loop.kick();
  });
  return {
    get step() {
      return step;
    },
    go: (i) => go(i, false),
    destroy() {
      stopAuto();
      loop.stop();
      root.remove();
    },
  };
}
