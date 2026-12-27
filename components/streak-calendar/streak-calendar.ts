/*!
 * Streak Calendar · Motionmart · Questline pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A streak calendar where days you showed up are linked like a chain. Check in and a gem flies from the button
 * into today's square; the square fills, a link grows from yesterday to today and the streak count rolls on.
 * Missed days break the chain, so the shape of your month is visible at a glance. Framework-free: the React, Vue
 * and HTML exports all wrap this one file. No dependencies.
 */

export interface StreakCalendarOptions {
  /** Done days for the last 35 days, oldest first (the last one is today). */
  days?: boolean[];
  /** Day of the month today falls on, for the numbers. Default 26. */
  today?: number;
  onCheckIn?: (streak: number) => void;
  /** Showcase mode: checks in (and resets) every N ms while visible. */
  autoplay?: number | false;
}
export interface StreakCalendar {
  readonly streak: number;
  checkIn(): void;
  destroy(): void;
}

const CSS = `
.mmqus{width:340px;padding:18px;display:flex;flex-direction:column;gap:14px}
.mmqus > .mmqus__h{display:flex;align-items:baseline;justify-content:space-between}
.mmqus > .mmqus__h > b{font-weight:400;font-size:26px;line-height:1}
.mmqus > .mmqus__h > b > span{font-size:14px;color:var(--mmqu-soft);margin-left:6px}
.mmqus > .mmqus__g{position:relative;height:calc(6 * 36px + 5 * 6px)}
.mmqus > .mmqus__g > .mmqus__d,.mmqus > .mmqus__g > .mmqus__w{position:absolute;left:0;top:0;width:36px;height:36px;display:grid;place-items:center;border-radius:10px;font-size:12px}
.mmqus > .mmqus__g > .mmqus__w{color:var(--mmqu-soft)}
.mmqus > .mmqus__g > .mmqus__d{background:var(--mmqu-card2);color:var(--mmqu-soft);z-index:1}
.mmqus > .mmqus__g > .mmqus__d.on{background:linear-gradient(150deg,color-mix(in srgb,var(--mmqu-a) 60%,#fff),var(--mmqu-a));color:var(--mmqu-ink);box-shadow:inset 0 -2px 0 var(--mmqu-edge)}
.mmqus > .mmqus__g > .mmqus__d.now{box-shadow:inset 0 0 0 1.5px var(--mmqu-tx)}
.mmqus > .mmqus__g > .mmqus__d.on.now{box-shadow:inset 0 -2px 0 var(--mmqu-edge),0 0 0 2px var(--mmqu-card),0 0 0 3.5px var(--mmqu-tx)}
.mmqus > .mmqus__g > .mmqus__k{position:absolute;left:0;top:0;height:10px;width:14px;border-radius:5px;background:var(--mmqu-edge);transform-origin:0 50%;z-index:0}
.mmqus > .mmqu-btn{align-self:stretch}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmqus-css')) return;
  const s = document.createElement('style');
  s.id = 'mmqus-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const C = 36, G = 6;
const DEFAULT_DONE = [2, 3, 4, 5, 9, 10, 12, 13, 14, 15, 16, 19, 20];

// ---- Questline kit (one reward engine: XP tokens that fly from what earned them into what they fill) ----
const QUESTLINE_CSS = `
.mmqu,.mmqu *,.mmqu *::before,.mmqu *::after{box-sizing:border-box}
.mmqu{--mmqu-a:var(--questline-accent,#ffe770);--mmqu-ink:var(--questline-ink,#2a2200);--mmqu-tx:#f1f1f3;--mmqu-soft:rgb(241 241 243/.6);--mmqu-line:rgb(255 255 255/.1);--mmqu-card:#17181d;--mmqu-card2:#1f2027;--mmqu-track:rgb(255 255 255/.09);--mmqu-edge:color-mix(in srgb,var(--mmqu-a) 70%,#000);
position:relative;display:inline-block;vertical-align:middle;-webkit-tap-highlight-color:transparent;font:400 14px/1.35 var(--mm-font-body,system-ui,sans-serif);color:var(--mmqu-tx);text-wrap:pretty}
:where([data-theme=light]) .mmqu,.mmqu.mmqu--light{--mmqu-tx:#17171c;--mmqu-soft:rgb(23 23 28/.58);--mmqu-line:rgb(20 20 30/.1);--mmqu-card:#ffffff;--mmqu-card2:#f4f5f7;--mmqu-track:rgb(20 20 30/.08);--mmqu-edge:color-mix(in srgb,var(--mmqu-a) 55%,#000)}
:where(.mmqu) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmqu :focus-visible{outline:2px solid var(--mmqu-tx);outline-offset:3px}
.mmqu-card{position:relative;border-radius:18px;background:var(--mmqu-card);box-shadow:inset 0 0 0 1px var(--mmqu-line),0 10px 24px rgb(0 0 0/.18)}
.mmqu-num{font-variant-numeric:tabular-nums}
.mmqu-soft{color:var(--mmqu-soft)}
.mmqu-bar{position:relative;height:10px;border-radius:5px;background:var(--mmqu-track);overflow:hidden}
.mmqu-bar > i{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,color-mix(in srgb,var(--mmqu-a) 70%,#fff),var(--mmqu-a));box-shadow:inset 0 -1px 0 var(--mmqu-edge);transform-origin:0 50%}
.mmqu-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:38px;padding:0 16px;border-radius:11px;background:var(--mmqu-a);color:var(--mmqu-ink);font-weight:500;box-shadow:inset 0 -2px 0 var(--mmqu-edge);transition:transform .16s cubic-bezier(.3,.7,.4,1),filter .2s,opacity .25s;touch-action:manipulation}
@media (hover:hover){.mmqu-btn:hover{filter:brightness(1.05)}}
.mmqu-btn:active{transform:scale(.96)}
.mmqu-btn[aria-disabled=true]{opacity:.45;cursor:not-allowed}
.mmqu-chip{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 12px;border-radius:10px;background:var(--mmqu-card2);box-shadow:inset 0 0 0 1px var(--mmqu-line);transition:background-color .2s,opacity .3s,transform .16s;touch-action:manipulation}
.mmqu-chip:active{transform:scale(.96)}
.mmqu-chip[aria-pressed=true]{opacity:.5}
.mmqu-gem{display:inline-block;flex:none;width:14px;height:16px;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);background:linear-gradient(150deg,color-mix(in srgb,var(--mmqu-a) 55%,#fff) 0 30%,var(--mmqu-a) 31% 62%,var(--mmqu-edge) 63%)}
.mmqu-fly{position:absolute;left:0;top:0;z-index:5;pointer-events:none;will-change:transform}
.mmqu-plus{position:absolute;left:0;top:0;z-index:6;pointer-events:none;font-weight:500;font-size:13px;color:var(--mmqu-tx);white-space:nowrap}
.mmqu-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
export function questlineInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmqu-css')) return;
  const s = document.createElement('style');
  s.id = 'mmqu-css';
  s.textContent = QUESTLINE_CSS;
  document.head.appendChild(s);
}
export const quReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Centre of `el` in `root`'s own (unscaled) coordinates, so flights land right inside scaled hosts too. */
export function quAt(root: HTMLElement, el: Element) {
  const r = root.getBoundingClientRect(), e = el.getBoundingClientRect(), k = r.width / (root.offsetWidth || 1) || 1;
  return { x: (e.left + e.width / 2 - r.left) / k, y: (e.top + e.height / 2 - r.top) / k };
}
/**
 * Flies `n` XP gems from `from` to `to` inside `root`: each leaves on its own arc, a few frames after the last,
 * speeds up as it nears the target (it is pulled in) and calls `hit(i)` as it lands. Returns when all have landed.
 */
export function quFly(root: HTMLElement, from: Element, to: Element, n: number, hit: (i: number) => void, o: { spread?: number; dur?: number } = {}) {
  return new Promise<void>((done) => {
    if (quReduced() || n <= 0) {
      for (let i = 0; i < n; i++) hit(i);
      done();
      return;
    }
    const a = quAt(root, from), b = quAt(root, to), spread = o.spread ?? 18, dur = o.dur ?? 0.62;
    const gems = Array.from({ length: n }, (_, i) => {
      const g = document.createElement('i');
      g.className = 'mmqu-gem mmqu-fly';
      root.appendChild(g);
      const sx = a.x + (Math.random() - 0.5) * spread, sy = a.y + (Math.random() - 0.5) * spread * 0.6;
      // control point: up and to the side, so the arcs fan out and then converge on the target
      const cx = (sx + b.x) / 2 + (Math.random() - 0.5) * 80, cy = Math.min(sy, b.y) - 50 - Math.random() * 50;
      return { g, sx, sy, cx, cy, t0: i * 0.055, spin: (Math.random() - 0.5) * 720, done: false };
    });
    const start = performance.now();
    let left = n;
    const tick = (now: number) => {
      const el = (now - start) / 1000;
      for (let i = 0; i < n; i++) {
        const q = gems[i]!;
        if (q.done) continue;
        const u = Math.max(0, Math.min(1, (el - q.t0) / dur));
        const e = u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2;
        const p = e * e * 0.35 + e * 0.65, m = 1 - p;
        const x = m * m * q.sx + 2 * m * p * q.cx + p * p * b.x, y = m * m * q.sy + 2 * m * p * q.cy + p * p * b.y;
        const s = u === 0 ? 0 : u < 0.15 ? u / 0.15 : 1 - Math.max(0, u - 0.8) * 2;
        q.g.style.transform = `translate(${(x - 7).toFixed(1)}px,${(y - 8).toFixed(1)}px) rotate(${(q.spin * u).toFixed(1)}deg) scale(${s.toFixed(3)})`;
        if (u >= 1) {
          q.done = true;
          q.g.remove();
          hit(i);
          left--;
        }
      }
      if (left > 0) requestAnimationFrame(tick);
      else done();
    };
    requestAnimationFrame(tick);
  });
}
/** A small "+40 XP" that rises from `el` and fades. */
export function quPlus(root: HTMLElement, el: Element, text: string) {
  if (quReduced()) return;
  const p = quAt(root, el), s = document.createElement('span');
  s.className = 'mmqu-plus';
  s.textContent = text;
  root.appendChild(s);
  const w = s.offsetWidth;
  s.animate(
    [
      { transform: `translate(${p.x - w / 2}px,${p.y - 10}px) scale(.8)`, opacity: 0 },
      { transform: `translate(${p.x - w / 2}px,${p.y - 26}px) scale(1)`, opacity: 1, offset: 0.25 },
      { transform: `translate(${p.x - w / 2}px,${p.y - 44}px) scale(1)`, opacity: 0 },
    ],
    { duration: 900, easing: 'cubic-bezier(.2,.8,.2,1)' },
  ).onfinish = () => s.remove();
}
/** A short squash when something lands in `el`. */
export function quBump(el: Element, k = 1) {
  if (quReduced()) return;
  el.animate([{ transform: 'scale(1)' }, { transform: `scale(${1 + 0.08 * k},${1 - 0.05 * k})` }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
}
/** Counts the number in `el` from `a` to `b`. */
export function quCount(el: HTMLElement, a: number, b: number, ms = 500, fmt = (n: number) => Math.round(n).toLocaleString('en-US')) {
  if (quReduced() || a === b) {
    el.textContent = fmt(b);
    return;
  }
  const t0 = performance.now();
  const step = (now: number) => {
    const u = Math.min(1, (now - t0) / ms), e = 1 - (1 - u) ** 3;
    el.textContent = fmt(a + (b - a) * e);
    if (u < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
/** A spring: x moves toward `to`. */
export interface QuS {
  x: number;
  v: number;
  to: number;
}
export const quS = (x: number): QuS => ({ x, v: 0, to: x });
export function quStep(s: QuS, h: number, k = 170, c = 17) {
  s.v += ((s.to - s.x) * k - s.v * c) * h;
  s.x += s.v * h;
  return Math.abs(s.to - s.x) > 0.001 || Math.abs(s.v) > 0.01;
}
/** A frame loop that sleeps: `frame` returns true while anything still moves; `kick()` wakes it. */
export function quLoop(el: Element, frame: (dt: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    raf = seen && frame(dt) ? requestAnimationFrame(tick) : 0;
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
export function quSub(dt: number, f: (h: number) => void) {
  for (let t = 0; t < dt - 1e-6; t += 1 / 240) f(Math.min(1 / 240, dt - t));
}
export function quAutoplay(el: Element, ms: number | false | undefined, fn: () => void) {
  if (!ms) return () => {};
  let seen = true;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && fn(), ms);
  return () => (clearInterval(t), io?.disconnect());
}
export const quSay = (live: HTMLElement, msg: string) => {
  live.textContent = '';
  window.setTimeout(() => (live.textContent = msg), 60);
};
export const quEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
// ---- end Questline kit ----
export function createStreakCalendar(host: HTMLElement, opts: StreakCalendarOptions = {}): StreakCalendar {
  questlineInjectCss();
  injectCss();
  const days = (opts.days && opts.days.length === 35 ? opts.days : Array.from({ length: 35 }, (_, i) => (i >= 23 && i < 34) || DEFAULT_DONE.includes(i))).slice();
  const todayN = opts.today ?? 26;
  const root = document.createElement('div');
  root.className = 'mmqu mmqus mmqu-card';
  const h = document.createElement('div');
  h.className = 'mmqus__h';
  const big = document.createElement('b');
  big.className = 'mmqu-num';
  const n = document.createElement('i');
  n.style.fontStyle = 'normal';
  const lab = document.createElement('span');
  lab.textContent = 'day streak';
  big.append(n, lab);
  const best = document.createElement('span');
  best.className = 'mmqu-soft';
  h.append(big, best);
  const g = document.createElement('div');
  g.className = 'mmqus__g';
  g.setAttribute('role', 'group');
  g.setAttribute('aria-label', 'Last five weeks');
  'MTWTFSS'.split('').forEach((d, i) => {
    const w = document.createElement('span');
    w.className = 'mmqus__w';
    w.textContent = d;
    w.setAttribute('aria-hidden', 'true');
    w.style.transform = `translate(${i * (C + G)}px,0)`;
    g.appendChild(w);
  });
  const pos = (i: number) => [(i % 7) * (C + G), (Math.floor(i / 7) + 1) * (C + G)] as const;
  const links: (HTMLElement | null)[] = [];
  for (let i = 0; i < 35; i++) {
    if (i % 7 === 6) {
      links.push(null);
      continue;
    }
    const k = document.createElement('span');
    k.className = 'mmqus__k';
    g.appendChild(k);
    links.push(k);
  }
  const cells = days.map((_, i) => {
    const d = document.createElement('span');
    d.className = 'mmqus__d mmqu-num';
    const [x, y] = pos(i);
    d.style.transform = `translate(${x}px,${y}px)`;
    d.textContent = String(((todayN - (34 - i) - 1 + 31 * 3) % 31) + 1);
    g.appendChild(d);
    return d;
  });
  cells[34]!.classList.add('now');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mmqu-btn';
  const live = document.createElement('span');
  live.className = 'mmqu-sr';
  live.setAttribute('aria-live', 'polite');
  root.append(h, g, btn, live);
  host.appendChild(root);
  const streak = () => {
    let s = 0;
    for (let i = 34; i >= 0 && days[i]; i--) s++;
    if (!days[34]) for (let i = 33; i >= 0 && days[i]; i--) s++;
    return s;
  };
  const bestRun = () => {
    let b = 0, r = 0;
    for (const d of days) ((r = d ? r + 1 : 0), (b = Math.max(b, r)));
    return b;
  };
  // a link between day i and day i + 1 (same week only)
  const link = (i: number, on: boolean, grow: boolean) => {
    const k = links[i];
    if (!k) return;
    const [x, y] = pos(i), t = `translate(${x + C - 4}px,${y + C / 2 - 5}px)`;
    k.style.transform = `${t} scaleX(${on ? 1 : 0})`;
    if (grow && on && !quReduced()) k.animate([{ transform: `${t} scaleX(0)` }, { transform: `${t} scaleX(1)` }], { duration: 320, easing: 'cubic-bezier(.3,.7,.3,1)' });
  };
  const paint = () => {
    days.forEach((d, i) => {
      cells[i]!.classList.toggle('on', d);
      cells[i]!.setAttribute('aria-label', `Day ${cells[i]!.textContent}${d ? ', done' : ''}${i === 34 ? ', today' : ''}`);
      if (i < 34) link(i, d && days[i + 1]!, false);
    });
    n.textContent = String(streak());
    best.textContent = `Best ${bestRun()} days`;
    btn.textContent = days[34] ? 'Checked in today' : 'Check in';
    btn.setAttribute('aria-disabled', String(!!days[34]));
  };
  let flying = false;
  const checkIn = () => {
    if (days[34] || flying) return;
    flying = true;
    const before = streak();
    void quFly(root, btn, cells[34]!, 1, () => {
      flying = false;
      days[34] = true;
      cells[34]!.classList.add('on');
      cells[34]!.setAttribute('aria-label', `Day ${cells[34]!.textContent}, done, today`);
      quBump(cells[34]!, 1.6);
      if (days[33]) link(33, true, true);
      quCount(n, before, streak(), 450);
      best.textContent = `Best ${bestRun()} days`;
      btn.textContent = 'Checked in today';
      btn.setAttribute('aria-disabled', 'true');
      quSay(live, `Checked in, ${streak()} day streak`);
      opts.onCheckIn?.(streak());
    }, { dur: 0.7 });
  };
  btn.addEventListener('click', checkIn);
  const stopAuto = quAutoplay(root, opts.autoplay, () => {
    if (days[34]) ((days[34] = false), paint());
    else checkIn();
  });
  paint();
  return {
    get streak() {
      return streak();
    },
    checkIn,
    destroy() {
      stopAuto();
      root.remove();
    },
  };
}


/** Recolor: Questline components read --questline-accent / --questline-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--questline-accent': accent, '--questline-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#2a2200';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#2a2200' : '#ffffff';
}
