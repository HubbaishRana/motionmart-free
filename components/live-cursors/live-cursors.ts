/*!
 * Live Cursors · Motionmart · Presence pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Other people's pointers over a shared document, named and in their own colours. They glide along curved,
 * slightly overshooting paths the way a hand moves a mouse, tap where they land, dim when someone goes idle and
 * fade out when they leave. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface LiveCursorsOptions {
  /** Follow the page's demo room. Default true. Set false and call move() with your own positions. */
  simulate?: boolean;
  title?: string;
  dark?: boolean;
}
export interface LiveCursors {
  /** Move a person's cursor (x, y from 0 to 1 over the document). */
  move(p: ZgPerson, x: number, y: number): void;
  remove(id: string): void;
  destroy(): void;
}

const CSS = `
.mmzgc .mmzgc__doc{position:relative;height:250px;padding:20px 22px;border-radius:14px;background:var(--mmzg-card);box-shadow:0 0 0 1px var(--mmzg-line);overflow:hidden}
.mmzgc .mmzgc__t{margin:0 0 10px;font:500 18px/1.25 var(--mm-font-body,system-ui,sans-serif)}
.mmzgc .mmzgc__p{margin:0 0 8px;font-size:13px;line-height:1.55;color:var(--mmzg-soft)}
.mmzgc .mmzgc__chips{display:flex;gap:6px;margin-top:12px}
.mmzgc .mmzgc__chips > span{padding:4px 9px;border-radius:7px;background:var(--mmzg-line);font-size:12px}
.mmzgc .mmzgc__cur{position:absolute;left:0;top:0;pointer-events:none;will-change:transform,opacity;transition:opacity .35s}
.mmzgc .mmzgc__cur > svg{display:block;width:18px;height:20px;filter:drop-shadow(0 1px 1.5px rgb(0 0 0/.35))}
.mmzgc .mmzgc__nm{position:absolute;left:14px;top:16px;padding:3px 7px;border-radius:6px 6px 6px 2px;color:#fff;font-size:11.5px;white-space:nowrap;text-shadow:0 1px 1px rgb(0 0 0/.2)}
.mmzgc .mmzgc__tap{position:absolute;left:-10px;top:-10px;width:20px;height:20px;border-radius:50%;border:2px solid currentColor;opacity:0;pointer-events:none}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmzgc-css')) return;
  const s = document.createElement('style');
  s.id = 'mmzgc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const ARROW = (c: string) => `<svg viewBox="0 0 18 20" aria-hidden="true"><path d="M2 1.5l13.5 8.2-6.3 1.4-3.4 5.9z" fill="${c}" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>`;

// ---- Presence kit (one simulated room for the whole page: people join and leave, move, type, select and comment; every Presence item shows the same room) ----
const PRESENCE_CSS = `
.mmzg,.mmzg *,.mmzg *::before,.mmzg *::after{box-sizing:border-box}
.mmzg{--mmzg-a:var(--presence-accent,#755de7);--mmzg-ink:var(--presence-ink,#ffffff);--mmzg-tx:#f1f1f3;--mmzg-soft:rgb(241 241 243/.62);--mmzg-line:rgb(255 255 255/.12);--mmzg-card:#1f2024;--mmzg-page:#17181b;--mmzg-ring:#111214;--mmzg-l:0;
--mmzg-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
position:relative;display:block;width:360px;max-width:100%;-webkit-tap-highlight-color:transparent;font:500 14px/1.3 var(--mm-font-body,system-ui,sans-serif);color:var(--mmzg-tx);text-wrap:pretty}
:where([data-theme=light]) .mmzg:not(.mmzg--dark):not(:where([data-theme=dark]) .mmzg),.mmzg.mmzg--light{--mmzg-tx:#17181c;--mmzg-soft:rgb(23 24 28/.62);--mmzg-line:rgb(20 20 30/.12);--mmzg-card:#ffffff;--mmzg-page:#f4f5f7;--mmzg-ring:#ffffff;--mmzg-l:1}
:where(.mmzg) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmzg [hidden]{display:none!important}
.mmzg .mmzg__hd{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 12px}
.mmzg .mmzg__lb{font-weight:500;font-size:14px}
.mmzg .mmzg__val{font:400 15px/1.2 var(--mmzg-num);font-variant-numeric:tabular-nums;color:var(--mmzg-soft);white-space:nowrap}
.mmzg .mmzg-av{--c:#888;position:relative;display:inline-grid;place-items:center;flex:none;width:32px;height:32px;border-radius:50%;background:var(--c);color:#fff;font:600 12px/1 var(--mmzg-num);letter-spacing:.02em;box-shadow:0 0 0 2px var(--mmzg-ring);text-shadow:0 1px 1px rgb(0 0 0/.25)}
.mmzg .mmzg-av.is-idle{filter:saturate(.35) brightness(.85)}
.mmzg :focus-visible{outline:2px solid var(--mmzg-a);outline-offset:3px}
.mmzg-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
export function presenceInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmzg-css')) return;
  const s = document.createElement('style');
  s.id = 'mmzg-css';
  s.textContent = PRESENCE_CSS;
  document.head.appendChild(s);
}
export const zgReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const zgClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export function zgRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296);
}
export interface ZgPerson {
  id: string;
  name: string;
  /** Hex colour for their cursor, ring and highlights. */
  color: string;
  online?: boolean;
  idle?: boolean;
}
/** The people in the demo room: initials on their own colour, as real collaboration tools show them. */
export const ZG_PEOPLE: ZgPerson[] = [
  { id: 'maya', name: 'Maya Okafor', color: '#e0703b' },
  { id: 'lukas', name: 'Lukas Brandt', color: '#2f9e8f' },
  { id: 'priya', name: 'Priya Raman', color: '#d14d82' },
  { id: 'tomas', name: 'Tomás Ruiz', color: '#3f7fe0' },
  { id: 'aiko', name: 'Aiko Sato', color: '#c49210' },
  { id: 'jonah', name: 'Jonah Webb', color: '#6f9e2c' },
  { id: 'selin', name: 'Selin Kaya', color: '#2a8fb8' },
  { id: 'omar', name: 'Omar Haddad', color: '#c2453a' },
];
export const zgShort = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0]!)
    .slice(0, 2)
    .join('')
    .toUpperCase();
export type ZgEvent =
  | { type: 'join' | 'leave' | 'idle' | 'back'; who: ZgPerson }
  | { type: 'move'; who: ZgPerson; x: number; y: number }
  | { type: 'typing'; who: ZgPerson; on: boolean }
  | { type: 'key'; who: ZgPerson }
  | { type: 'select'; who: ZgPerson; at: number; len: number }
  | { type: 'pin'; who: ZgPerson; x: number; y: number; text: string };
export interface ZgRoom {
  people: ZgPerson[];
  online(): ZgPerson[];
  sub(fn: (e: ZgEvent) => void): () => void;
}
const ZG_NOTES = ['Can this button be a bit wider?', 'Love this colour.', 'Is this the final price?', 'Swap for the new photo?', 'Typo in the second line.', 'Let us test this with users.'];
/**
 * The page's room. One simulation for every Presence item on the page (shared through globalThis), started by
 * the first subscriber and stopped when the last one leaves, so every item shows the same people doing the
 * same things at the same moment.
 */
export function zgRoom(): ZgRoom {
  const g = globalThis as unknown as { __mmzgRoom?: ZgRoom };
  if (g.__mmzgRoom) return g.__mmzgRoom;
  const people = ZG_PEOPLE.map((p, i) => ({ ...p, online: i < 5, idle: i === 3 }));
  const subs = new Set<(e: ZgEvent) => void>();
  const rnd = zgRand(7);
  let timer = 0;
  const typing = new Map<string, number>();
  const emit = (e: ZgEvent) => subs.forEach((f) => f(e));
  const online = () => people.filter((p) => p.online);
  const pick = (list: ZgPerson[]) => list[Math.floor(rnd() * list.length)];
  const typeBurst = (p: ZgPerson) => {
    emit({ type: 'typing', who: p, on: true });
    let n = 6 + Math.floor(rnd() * 16);
    const key = () => {
      if (!subs.size || !p.online) return;
      emit({ type: 'key', who: p });
      // real typing: quick runs, a longer gap between words, a pause now and then
      const gap = rnd() < 0.18 ? 260 + rnd() * 340 : 70 + rnd() * 120;
      if (--n > 0) typing.set(p.id, window.setTimeout(key, gap));
      else (typing.delete(p.id), emit({ type: 'typing', who: p, on: false }));
    };
    typing.set(p.id, window.setTimeout(key, 120));
  };
  let tick = 0;
  const step = () => {
    tick++;
    const on = online();
    for (const p of on) if (!p.idle && rnd() < 0.42) emit({ type: 'move', who: p, x: 0.08 + rnd() * 0.84, y: 0.1 + rnd() * 0.8 });
    if (tick % 3 === 0) {
      const p = pick(on.filter((x) => !x.idle && !typing.has(x.id)));
      if (p && typing.size < 2) typeBurst(p);
    }
    if (tick % 4 === 1) {
      const p = pick(on.filter((x) => !x.idle));
      if (p) emit({ type: 'select', who: p, at: Math.floor(rnd() * 34), len: 1 + Math.floor(rnd() * 4) });
    }
    if (tick % 9 === 4) {
      // someone joins or leaves; the room keeps between four and seven people
      const off = people.filter((x) => !x.online);
      if ((rnd() < 0.5 && off.length) || on.length < 4) {
        const p = pick(off);
        if (p) (p.online = true), (p.idle = false), emit({ type: 'join', who: p });
      } else if (on.length > 4) {
        const p = pick(on);
        if (p) (p.online = false), emit({ type: 'leave', who: p });
      }
    }
    if (tick % 7 === 3) {
      const p = pick(on);
      if (p) (p.idle = !p.idle), emit({ type: p.idle ? 'idle' : 'back', who: p });
    }
    if (tick % 12 === 6) {
      const p = pick(on.filter((x) => !x.idle));
      if (p) emit({ type: 'pin', who: p, x: 0.15 + rnd() * 0.7, y: 0.2 + rnd() * 0.6, text: ZG_NOTES[Math.floor(rnd() * ZG_NOTES.length)]! });
    }
  };
  const room: ZgRoom = {
    people,
    online,
    sub(fn) {
      subs.add(fn);
      if (!timer) timer = window.setInterval(step, 700);
      return () => {
        subs.delete(fn);
        if (!subs.size) (clearInterval(timer), (timer = 0), typing.forEach((t) => clearTimeout(t)), typing.clear());
      };
    },
  };
  g.__mmzgRoom = room;
  return room;
}
/** An initials avatar in the person's colour. */
export function zgAvatar(p: ZgPerson, size = 32) {
  const a = document.createElement('span');
  a.className = `mmzg-av${p.idle ? ' is-idle' : ''}`;
  a.style.setProperty('--c', p.color);
  if (size !== 32) (a.style.width = a.style.height = `${size}px`), (a.style.fontSize = `${Math.round(size * 0.38)}px`);
  a.textContent = zgShort(p.name);
  a.setAttribute('aria-hidden', 'true');
  return a;
}
export function zgRoot(cls: string, dark?: boolean) {
  const r = document.createElement('div');
  r.className = `mmzg ${cls}${dark === true ? ' mmzg--dark' : dark === false ? ' mmzg--light' : ''}`;
  return r;
}
export function zgHead(root: HTMLElement, label: string) {
  const hd = document.createElement('div');
  hd.className = 'mmzg__hd';
  hd.innerHTML = '<span class="mmzg__lb"></span><span class="mmzg__val" aria-hidden="true"></span>';
  (hd.firstChild as HTMLElement).textContent = label;
  root.appendChild(hd);
  return hd.lastChild as HTMLElement;
}
export interface ZgSpring {
  x: number;
  v: number;
}
export function zgSpring(s: ZgSpring, to: number, dt: number, k = 220, c = 24) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 1e-3 || Math.abs(s.v) > 1e-2;
}
export function zgLoop(el: Element, frame: (dt: number, now: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = zgClamp((now - last) / 1000, 0, 1 / 30);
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
/** Subscribes to the page room only while the element is on screen (or always when `always`). */
export function zgLive(el: Element, fn: (e: ZgEvent) => void, enabled = true) {
  if (!enabled || typeof window === 'undefined') return () => {};
  const room = zgRoom();
  let off: (() => void) | null = null;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => (e?.isIntersecting ? (off ??= room.sub(fn)) : (off?.(), (off = null)))) : null;
  if (io) io.observe(el);
  else off = room.sub(fn);
  return () => (io?.disconnect(), off?.(), (off = null));
}
/**
 * Recolor: every Presence component reads --presence-accent / --presence-ink, so set them on the component or any
 * parent (even :root). accentStyle('#4a7dff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--presence-accent': accent, '--presence-ink': zgInk(accent) };
}
export function zgInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#14102a' : '#ffffff';
}
// ---- end Presence kit ----
export function createLiveCursors(host: HTMLElement, opts: LiveCursorsOptions = {}): LiveCursors {
  presenceInjectCss();
  injectCss();
  const reduced = zgReduced();
  const root = zgRoot('mmzgc', opts.dark);
  root.style.width = '380px';
  const out = zgHead(root, 'In this document');
  const doc = document.createElement('div');
  doc.className = 'mmzgc__doc';
  doc.innerHTML = '<p class="mmzgc__t"></p><p class="mmzgc__p">Launch on 3 March with the spring range: twelve pieces in linen and washed cotton, shot outdoors in morning light.</p><p class="mmzgc__p">Email goes to the 18,400 people on the waiting list first, then the full list two days later. Paid social starts the same week.</p><div class="mmzgc__chips"><span>Email</span><span>Social</span><span>Stores</span></div>';
  (doc.firstChild as HTMLElement).textContent = opts.title ?? 'Spring campaign brief';
  root.appendChild(doc);
  host.appendChild(root);

  interface Cur {
    p: ZgPerson;
    el: HTMLElement;
    x: ZgSpring;
    y: ZgSpring;
    tx: number;
    ty: number;
    gone: boolean;
    mv: boolean;
  }
  const curs = new Map<string, Cur>();
  const size = () => ({ w: doc.clientWidth || 380, h: doc.clientHeight || 250 });
  const say = () => {
    const n = Array.from(curs.values()).filter((c) => !c.gone).length;
    out.textContent = n === 1 ? '1 other' : `${n} others`;
  };
  const mk = (p: ZgPerson, x: number, y: number) => {
    const el = document.createElement('div');
    el.className = 'mmzgc__cur';
    el.style.color = p.color;
    el.innerHTML = `${ARROW(p.color)}<span class="mmzgc__nm"></span><i class="mmzgc__tap"></i>`;
    const nm = el.querySelector('.mmzgc__nm') as HTMLElement;
    nm.textContent = p.name.split(' ')[0]!;
    nm.style.background = p.color;
    el.style.opacity = '0';
    doc.appendChild(el);
    const { w, h } = size();
    // newcomers come in from the nearest edge
    const sx = x < 0.5 ? -20 : w + 20;
    const c: Cur = { p, el, x: { x: reduced ? x * w : sx, v: 0 }, y: { x: y * h, v: 0 }, tx: x * w, ty: y * h, gone: false, mv: false };
    curs.set(p.id, c);
    requestAnimationFrame(() => (el.style.opacity = p.idle ? '.45' : '1'));
    return c;
  };
  const move = (p: ZgPerson, x: number, y: number) => {
    const { w, h } = size();
    const c = curs.get(p.id) ?? mk(p, x, y);
    c.gone = false;
    c.tx = zgClamp(x, 0, 0.92) * w;
    c.ty = zgClamp(y, 0, 0.95) * h;
    c.el.style.opacity = p.idle ? '.45' : '1';
    if (reduced) (c.x.x = c.tx), (c.y.x = c.ty);
    say();
    loop.kick();
  };
  const remove = (id: string) => {
    const c = curs.get(id);
    if (!c) return;
    c.gone = true;
    c.el.style.opacity = '0';
    setTimeout(() => c.gone && (c.el.remove(), curs.delete(id)), 400);
    say();
  };
  const tap = (c: Cur) => {
    if (reduced) return;
    const r = c.el.querySelector('.mmzgc__tap') as HTMLElement;
    r.animate([{ transform: 'scale(.4)', opacity: 0.7 }, { transform: 'scale(1.6)', opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.2,.7,.3,1)' });
  };
  const loop = zgLoop(root, (dt) => {
    let m = false;
    for (const c of curs.values()) {
      // x and y settle at different rates, so the path curves; a light overshoot like a real flick
      const a = zgSpring(c.x, c.tx, dt, 46, 9.5), b = zgSpring(c.y, c.ty, dt, 30, 8.2);
      if (!a && !b && c.mv) tap(c);
      c.mv = a || b;
      m = m || a || b;
      c.el.style.transform = `translate(${c.x.x.toFixed(1)}px,${c.y.x.toFixed(1)}px)`;
    }
    return m;
  });
  const room = opts.simulate === false ? null : zgRoom();
  if (room) {
    const r = zgRand(3);
    for (const p of room.online()) move(p, 0.1 + r() * 0.8, 0.15 + r() * 0.7);
    curs.forEach((c) => ((c.x.x = c.tx), (c.y.x = c.ty)));
  }
  const stopLive = room
    ? zgLive(root, (e) => {
        if (e.type === 'move') move(e.who, e.x, e.y);
        else if (e.type === 'join') move(e.who, Math.random(), 0.2 + Math.random() * 0.6);
        else if (e.type === 'leave') remove(e.who.id);
        else if (e.type === 'idle' || e.type === 'back') {
          const c = curs.get(e.who.id);
          if (c) c.el.style.opacity = e.who.idle ? '.45' : '1';
        }
      })
    : () => {};
  say();
  loop.kick();
  return {
    move,
    remove,
    destroy() {
      stopLive();
      loop.stop();
      root.remove();
    },
  };
}
