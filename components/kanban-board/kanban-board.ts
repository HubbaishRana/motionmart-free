/*!
 * Kanban Board · Motionmart · Docket pack
 *
 * Columns of cards you drag between: the card you pick up tilts with the swing of your hand, the cards below
 * part to make room, and it settles into its slot on a spring. Every move also works from the keyboard
 * (Space to pick up, arrows to move, Space to drop, Escape to cancel) and is announced to screen readers.
 * Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface KanbanCard {
  id: string;
  title: string;
  /** Short label shown above the title, e.g. "Design". */
  label?: string;
  /** Label dot color (any CSS color). */
  tone?: string;
  /** Small text at the bottom left, e.g. a due date. */
  meta?: string;
  /** Initials in the bottom right badge. */
  who?: string;
}
export interface KanbanColumn {
  id: string;
  title: string;
  /** Work-in-progress limit: the count turns into a warning when the column holds more. */
  limit?: number;
  cards: KanbanCard[];
}
export interface KanbanBoardOptions {
  columns?: KanbanColumn[];
  /** Called after a card is dropped somewhere new. */
  onMove?: (card: KanbanCard, from: string, to: string, index: number) => void;
  dark?: boolean;
  /** Showcase mode: moves a card on its own every N ms until the visitor touches the board. */
  autoplay?: number | false;
}
export interface KanbanBoard {
  /** The current columns and their cards, in order. */
  readonly columns: KanbanColumn[];
  /** Moves a card (animated) to column `to` at `index` (default: the end). */
  move(cardId: string, to: string, index?: number): void;
  destroy(): void;
}

const CSS = `
.mmvzk{width:720px}
.mmvzk .mmvzk__board{display:grid;grid-template-columns:repeat(var(--mmvzk-n,3),minmax(196px,1fr));gap:12px;overflow-x:auto;padding:2px 2px 6px;scroll-snap-type:x proximity}
.mmvzk .mmvzk__col{display:flex;flex-direction:column;min-width:0;border-radius:12px;background:var(--mmvz-well);box-shadow:inset 0 0 0 1px var(--mmvz-line);scroll-snap-align:start;transition:box-shadow .2s}
.mmvzk .mmvzk__col.is-over{box-shadow:inset 0 0 0 1px var(--mmvz-a)}
.mmvzk .mmvzk__hd{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:12px 14px 8px}
.mmvzk .mmvzk__h{margin:0;font-size:14px;font-weight:500}
.mmvzk .mmvzk__n{font:300 14px/1 var(--mmvz-num);font-variant-numeric:tabular-nums;color:var(--mmvz-soft);transition:color .2s}
.mmvzk .mmvzk__col.is-full .mmvzk__n{color:#e0614a}
.mmvzk .mmvzk__list{display:flex;flex-direction:column;gap:8px;min-height:72px;margin:0;padding:0 8px 10px;list-style:none;flex:1}
.mmvzk .mmvzk__card{position:relative;display:grid;gap:6px;padding:11px 12px;border-radius:9px;background:var(--mmvz-card);box-shadow:0 0 0 1px var(--mmvz-line),0 1px 2px rgb(0 0 0/.12);
cursor:grab;user-select:none;-webkit-user-select:none;touch-action:manipulation;transition:box-shadow .2s,background-color .2s}
.mmvzk .mmvzk__card:hover{box-shadow:0 0 0 1px var(--mmvz-line2),0 1px 2px rgb(0 0 0/.12)}
.mmvzk .mmvzk__card.is-slot{background:var(--mmvz-aw);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mmvz-a) 55%,transparent)}
.mmvzk .mmvzk__card.is-slot>*{visibility:hidden}
.mmvzk .mmvzk__card.is-held{box-shadow:0 0 0 2px var(--mmvz-a),var(--mmvz-lift);z-index:2}
.mmvzk .mmvzk__card.is-fly{z-index:3;box-shadow:0 0 0 1px var(--mmvz-line2),var(--mmvz-lift)}
.mmvzk .mmvzk__ghost{position:absolute;left:0;top:0;z-index:30;margin:0;pointer-events:none;cursor:grabbing;box-shadow:0 0 0 1px var(--mmvz-line2),var(--mmvz-lift);will-change:transform}
.mmvzk .mmvzk__lbl{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mmvz-soft)}
.mmvzk .mmvzk__lbl i{width:7px;height:7px;border-radius:50%;background:var(--mmvzk-tone,var(--mmvz-a))}
.mmvzk .mmvzk__t{margin:0;font-size:14px;line-height:1.35}
.mmvzk .mmvzk__ft{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--mmvz-soft)}
.mmvzk .mmvzk__who{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;font-size:10px;font-weight:500;background:var(--mmvz-aw);color:var(--mmvz-at)}
.mmvzk .mmvzk__empty{padding:14px 6px;font-size:13px;color:var(--mmvz-faint);text-align:center}
.mmvzk .mmvzk__help{margin:10px 2px 0;font-size:12px;color:var(--mmvz-faint)}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmvzk-css')) return;
  const s = document.createElement('style');
  s.id = 'mmvzk-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const DEFAULT_COLUMNS: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To do',
    cards: [
      { id: 'c1', title: 'Write the onboarding email copy', label: 'Content', tone: '#d08b3e', meta: 'Dec 9', who: 'AL' },
      { id: 'c2', title: 'Audit the pricing page on mobile', label: 'Design', tone: '#9a72ca', meta: 'Dec 11', who: 'JK' },
      { id: 'c3', title: 'Export invoices as CSV', label: 'Feature', tone: '#3f9e6a', meta: 'Dec 12', who: 'RM' },
    ],
  },
  {
    id: 'doing',
    title: 'In progress',
    limit: 3,
    cards: [
      { id: 'c4', title: 'Fix the date picker on Safari', label: 'Bug', tone: '#e0614a', meta: 'Today', who: 'SO' },
      { id: 'c5', title: 'Team settings: roles and invites', label: 'Feature', tone: '#3f9e6a', meta: 'Dec 6', who: 'AL' },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [{ id: 'c6', title: 'Dark mode for the dashboard', label: 'Design', tone: '#9a72ca', meta: 'Dec 2', who: 'JK' }],
  },
];

// ---- Docket kit (productivity pieces: theme, springs, FLIP moves, a live announcer, menus and autoplay) ----
const DOCKET_CSS = `
.mmvz,.mmvz *,.mmvz *::before,.mmvz *::after{box-sizing:border-box}
.mmvz{--mmvz-a:var(--docket-accent,#9a72ca);--mmvz-ink:var(--docket-ink,#ffffff);--mmvz-tx:#ececef;--mmvz-soft:rgb(236 236 239/.6);--mmvz-faint:rgb(236 236 239/.38);
--mmvz-line:rgb(255 255 255/.1);--mmvz-line2:rgb(255 255 255/.18);--mmvz-card:#202125;--mmvz-well:#17181b;--mmvz-hover:rgb(255 255 255/.05);
--mmvz-at:color-mix(in srgb,var(--mmvz-a) 78%,#fff);--mmvz-aw:color-mix(in srgb,var(--mmvz-a) 16%,transparent);--mmvz-lift:0 1px 2px rgb(0 0 0/.4),0 12px 28px -10px rgb(0 0 0/.6);
--mmvz-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 14px/1.4 var(--mm-font-body,system-ui,sans-serif);color:var(--mmvz-tx);text-wrap:pretty}
:where([data-theme=light]) .mmvz:not(.mmvz--dark):not(:where([data-theme=dark]) .mmvz),.mmvz.mmvz--light{--mmvz-tx:#1a1b1f;--mmvz-soft:rgb(26 27 31/.62);--mmvz-faint:rgb(26 27 31/.4);--mmvz-line:rgb(20 20 30/.1);--mmvz-line2:rgb(20 20 30/.18);
--mmvz-card:#ffffff;--mmvz-well:#f3f3f5;--mmvz-hover:rgb(20 20 30/.045);--mmvz-at:color-mix(in srgb,var(--mmvz-a) 72%,#000);--mmvz-aw:color-mix(in srgb,var(--mmvz-a) 13%,transparent);
--mmvz-lift:0 1px 2px rgb(20 20 40/.1),0 14px 30px -12px rgb(20 20 40/.28)}
:where(.mmvz) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmvz [hidden]{display:none!important}
.mmvz :focus-visible{outline:2px solid var(--mmvz-a);outline-offset:2px}
.mmvz-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmvz .mmvz__pop{position:absolute;z-index:20;min-width:180px;padding:5px;border-radius:10px;background:var(--mmvz-card);box-shadow:0 0 0 1px var(--mmvz-line2),var(--mmvz-lift);
transform-origin:var(--mmvz-o,50% 0);animation:mmvz-pop .16s cubic-bezier(.2,.8,.2,1)}
.mmvz .mmvz__opt{display:flex;align-items:center;gap:8px;width:100%;min-height:34px;padding:6px 10px;border-radius:7px;text-align:left;color:var(--mmvz-tx);text-decoration:none;cursor:pointer}
.mmvz .mmvz__opt:hover,.mmvz .mmvz__opt[aria-selected=true],.mmvz .mmvz__opt.is-act{background:var(--mmvz-hover)}
@keyframes mmvz-pop{from{opacity:0;transform:translateY(-4px) scale(.97)}}
@media (prefers-reduced-motion:reduce){.mmvz .mmvz__pop{animation-duration:.01s}}
`;
export function docketInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmvz-css')) return;
  const s = document.createElement('style');
  s.id = 'mmvz-css';
  s.textContent = DOCKET_CSS;
  document.head.appendChild(s);
}
export const vzReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const vzClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
let vzN = 0;
/** A page-unique id for ARIA wiring. */
export const vzId = (p: string) => `${p}-${(++vzN).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export function vzRoot(cls: string, dark?: boolean) {
  const r = document.createElement('div');
  r.className = `mmvz ${cls}${dark === true ? ' mmvz--dark' : dark === false ? ' mmvz--light' : ''}`;
  return r;
}
/** Builds an element: vzEl('button', 'cls', { type: 'button' }, 'text'). */
export function vzEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}
/** A polite live region: say() announces a sentence to screen readers. */
export function vzAnnouncer(root: HTMLElement) {
  const r = vzEl('div', 'mmvz-sr', { 'aria-live': 'polite', 'aria-atomic': 'true' });
  root.appendChild(r);
  let t = 0;
  return (msg: string) => {
    r.textContent = '';
    clearTimeout(t);
    t = window.setTimeout(() => (r.textContent = msg), 40);
  };
}
/** Damped spring step (x toward `to`), 240 Hz substeps; returns true while still moving. */
export interface VzSpring {
  x: number;
  v: number;
}
export function vzSpring(s: VzSpring, to: number, dt: number, k = 320, c = 28) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 1e-3 || Math.abs(s.v) > 1e-2;
}
/** rAF loop that sleeps off screen; frame() returns false to stop until kick(). */
export function vzLoop(el: Element, frame: (dt: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = vzClamp((now - last) / 1000, 0, 1 / 30);
    last = now;
    raf = seen && frame(dt) ? requestAnimationFrame(tick) : 0;
  }
  function kick() {
    if (raf || !seen) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return { kick, stop: () => (cancelAnimationFrame(raf), (raf = 0), io?.disconnect()) };
}
/**
 * FLIP: records where `els` are, runs `change`, then animates each from its old place to its new one
 * (transform only, a spring-like curve). Scale is divided out so it works inside a scaled preview.
 */
export function vzFlip(els: HTMLElement[], change: () => void, ms = 320) {
  const before = new Map(els.map((e) => [e, e.getBoundingClientRect()]));
  change();
  if (vzReduced()) return;
  for (const [e, a] of before) {
    if (!e.isConnected) continue;
    const b = e.getBoundingClientRect(), k = b.width / (e.offsetWidth || b.width || 1) || 1;
    const dx = (a.left - b.left) / k, dy = (a.top - b.top) / k;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;
    e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.2,.9,.25,1.12)' });
  }
}
/** Box of `el` in `stage` coordinates (host scale divided out). */
export function vzBox(stage: HTMLElement, el: Element) {
  const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = s.width / (stage.offsetWidth || s.width || 1) || 1;
  return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k, k };
}
/** Showcase mode: runs fn(n) every `ms` while visible; it pauses under a hovering mouse, and a press or key stops it for good. */
export function vzAutoplay(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void) {
  if (!ms) return () => {};
  let seen = true, over = false, n = 0;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && !over && fn(n++), ms);
  const enter = (e: PointerEvent) => e.pointerType === 'mouse' && (over = true);
  const leave = () => (over = false);
  const stop = () => {
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener('pointerdown', stop, true);
    el.removeEventListener('keydown', stop, true);
    el.removeEventListener('pointerenter', enter);
    el.removeEventListener('pointerleave', leave);
  };
  el.addEventListener('pointerdown', stop, true);
  el.addEventListener('keydown', stop, true);
  el.addEventListener('pointerenter', enter);
  el.addEventListener('pointerleave', leave);
  return stop;
}
/** Grow-only height: call after each change in a showcase, so a demo never shifts the page below it. */
export function vzHold(el: HTMLElement) {
  let h = 0;
  return () => {
    const c = el.offsetHeight;
    if (c > h) (h = c), (el.style.minHeight = `${h}px`);
  };
}
/** Closes a popup on outside press or Escape; returns the remover. */
export function vzDismiss(root: HTMLElement, close: (byKey: boolean) => void) {
  const down = (e: PointerEvent) => !root.contains(e.target as Node) && close(false);
  const key = (e: KeyboardEvent) => e.key === 'Escape' && (e.stopPropagation(), close(true));
  document.addEventListener('pointerdown', down, true);
  root.addEventListener('keydown', key);
  return () => (document.removeEventListener('pointerdown', down, true), root.removeEventListener('keydown', key));
}
/** Small line icons drawn for this kit (24 grid, 1.6 stroke). */
export const VZ_ICON: Record<string, string> = {
  chev: '<path d="M9 6l6 6-6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  x: '<path d="M7 7l10 10M17 7L7 17"/>',
  plus: '<path d="M12 6v12M6 12h12"/>',
  grip: '<path d="M9 7h.01M15 7h.01M9 12h.01M15 12h.01M9 17h.01M15 17h.01" stroke-width="2.6"/>',
  home: '<path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
  dots: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="2.6"/>',
  lr: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
  ud: '<path d="M7 9l5-5 5 5M7 15l5 5 5-5"/>',
};
export const vzIcon = (name: string, size = 16) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VZ_ICON[name] ?? ''}</svg>`;
// ---- end Docket kit ----
export function createKanbanBoard(host: HTMLElement, opts: KanbanBoardOptions = {}): KanbanBoard {
  docketInjectCss();
  injectCss();
  const reduced = vzReduced();
  const cols: KanbanColumn[] = (opts.columns ?? DEFAULT_COLUMNS).map((c) => ({ ...c, cards: c.cards.map((k) => ({ ...k })) }));
  const root = vzRoot('mmvzk', opts.dark);
  const say = vzAnnouncer(root);
  const helpId = vzId('mmvzk-help');
  const board = vzEl('div', 'mmvzk__board');
  board.style.setProperty('--mmvzk-n', String(cols.length));
  root.appendChild(board);
  const help = vzEl('p', 'mmvzk__help', { id: helpId }, 'Drag a card, or focus it and press Space, then use the arrow keys.');
  root.appendChild(help);
  host.appendChild(root);

  const cardEl = new Map<string, HTMLLIElement>();
  const colEl = new Map<string, { col: HTMLElement; list: HTMLUListElement; n: HTMLElement }>();
  const findCol = (id: string) => cols.find((c) => c.cards.some((k) => k.id === id))!;
  const cardOf = (id: string) => findCol(id).cards.find((k) => k.id === id)!;

  function makeCard(k: KanbanCard) {
    const li = vzEl('li', 'mmvzk__card', { tabindex: '0', 'data-id': k.id, 'aria-describedby': helpId, 'aria-roledescription': 'card' });
    if (k.label) {
      const l = vzEl('span', 'mmvzk__lbl');
      if (k.tone) l.style.setProperty('--mmvzk-tone', k.tone);
      l.append(vzEl('i'), document.createTextNode(k.label));
      li.appendChild(l);
    }
    li.appendChild(vzEl('p', 'mmvzk__t', {}, k.title));
    if (k.meta || k.who) {
      const ft = vzEl('div', 'mmvzk__ft');
      ft.appendChild(vzEl('span', '', {}, k.meta ?? ''));
      if (k.who) ft.appendChild(vzEl('span', 'mmvzk__who', { 'aria-hidden': 'true' }, k.who));
      li.appendChild(ft);
    }
    li.addEventListener('pointerdown', onDown);
    li.addEventListener('keydown', onKey);
    li.addEventListener('touchmove', (e) => drag && e.cancelable && e.preventDefault(), { passive: false });
    cardEl.set(k.id, li);
    return li;
  }
  for (const c of cols) {
    const col = vzEl('section', 'mmvzk__col', { 'aria-label': c.title });
    const hd = vzEl('div', 'mmvzk__hd');
    hd.appendChild(vzEl('h3', 'mmvzk__h', {}, c.title));
    const n = vzEl('span', 'mmvzk__n');
    hd.appendChild(n);
    const list = vzEl('ul', 'mmvzk__list', { 'aria-label': c.title });
    for (const k of c.cards) list.appendChild(makeCard(k));
    col.append(hd, list);
    board.appendChild(col);
    colEl.set(c.id, { col, list, n });
  }
  function counts() {
    for (const c of cols) {
      const e = colEl.get(c.id)!;
      const full = c.limit !== undefined && c.cards.length > c.limit;
      e.n.textContent = c.limit !== undefined ? `${c.cards.length} / ${c.limit}` : String(c.cards.length);
      e.n.setAttribute('aria-label', c.limit !== undefined ? `${c.cards.length} cards, limit ${c.limit}${full ? ', over the limit' : ''}` : `${c.cards.length} cards`);
      e.col.classList.toggle('is-full', full);
      e.list.setAttribute('aria-label', `${c.title}, ${c.cards.length} ${c.cards.length === 1 ? 'card' : 'cards'}`);
      let empty = e.list.querySelector('.mmvzk__empty');
      if (!c.cards.length && !empty) e.list.appendChild((empty = vzEl('li', 'mmvzk__empty', {}, 'No cards')));
      if (c.cards.length && empty) empty.remove();
    }
  }
  counts();
  const hold = opts.autoplay ? vzHold(board) : () => {};
  hold();

  /** Moves the data and the element to column `to`, position `index`, animating everything that shifts. */
  function place(id: string, to: string, index: number) {
    const from = findCol(id), dest = cols.find((c) => c.id === to)!;
    const k = from.cards.splice(from.cards.findIndex((c) => c.id === id), 1)[0]!;
    index = vzClamp(index, 0, dest.cards.length);
    dest.cards.splice(index, 0, k);
    const all = [...board.querySelectorAll<HTMLElement>('.mmvzk__card')];
    vzFlip(all, () => {
      const list = colEl.get(to)!.list, before = dest.cards[index + 1];
      list.insertBefore(cardEl.get(id)!, before ? cardEl.get(before.id)! : null);
      counts();
      hold();
    }, 300);
  }
  const where = (id: string) => {
    const c = findCol(id);
    return { col: c, i: c.cards.findIndex((k) => k.id === id) };
  };
  const spot = (id: string) => {
    const { col, i } = where(id);
    return `${col.title}, position ${i + 1} of ${col.cards.length}`;
  };

  // ---- pointer drag: a floating copy follows the hand, the card itself becomes the slot ----
  interface Drag {
    id: string;
    el: HTMLLIElement;
    ghost: HTMLElement | null;
    ox: number;
    oy: number;
    x: number;
    y: number;
    sx: number;
    sy: number;
    lastX: number;
    lastT: number;
    from: string;
    fromI: number;
    rot: VzSpring;
    tilt: number;
    timer: number;
  }
  let drag: Drag | null = null;
  const local = (e: PointerEvent) => {
    const r = root.getBoundingClientRect(), k = r.width / (root.offsetWidth || r.width || 1) || 1;
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
  };
  function onDown(e: PointerEvent) {
    if (e.button !== 0 || held) return;
    const el = e.currentTarget as HTMLLIElement, id = el.dataset.id!;
    const p = local(e), b = vzBox(root, el), w = where(id);
    drag = { id, el, ghost: null, ox: p.x - b.x, oy: p.y - b.y, x: p.x, y: p.y, sx: p.x, sy: p.y, lastX: e.clientX, lastT: performance.now(), from: w.col.id, fromI: w.i, rot: { x: 0, v: 0 }, tilt: 0, timer: 0 };
    // touch: a short hold starts the drag, so a swipe still scrolls the page
    if (e.pointerType !== 'mouse') drag.timer = window.setTimeout(() => drag && !drag.ghost && lift(), 220);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
  }
  function lift() {
    if (!drag) return;
    const b = vzBox(root, drag.el);
    const g = drag.el.cloneNode(true) as HTMLElement;
    g.className = 'mmvzk__card mmvzk__ghost';
    g.removeAttribute('tabindex');
    g.removeAttribute('data-id');
    g.setAttribute('aria-hidden', 'true');
    g.style.width = `${b.w}px`;
    root.appendChild(g);
    drag.ghost = g;
    drag.el.classList.add('is-slot');
    position();
    loop.kick();
  }
  function position() {
    if (!drag?.ghost) return;
    const s = reduced ? 1 : 1.03;
    drag.ghost.style.transform = `translate(${drag.x - drag.ox}px,${drag.y - drag.oy}px) rotate(${drag.rot.x.toFixed(2)}deg) scale(${s})`;
  }
  function onMove(e: PointerEvent) {
    if (!drag) return;
    const p = local(e);
    drag.x = p.x;
    drag.y = p.y;
    if (!drag.ghost) {
      if (Math.hypot(p.x - drag.sx, p.y - drag.sy) < 6) return;
      if (e.pointerType !== 'mouse') return cancelPress(); // moved before the hold: it was a scroll
      lift();
    }
    const now = performance.now(), dt = Math.max(8, now - drag.lastT);
    drag.tilt = reduced ? 0 : vzClamp(((e.clientX - drag.lastX) / dt) * 9, -7, 7);
    drag.lastX = e.clientX;
    drag.lastT = now;
    position();
    retarget();
    loop.kick();
  }
  function retarget() {
    if (!drag) return;
    const cx = drag.x - drag.ox + drag.el.offsetWidth / 2;
    let best: KanbanColumn | null = null, bd = 1e9;
    for (const c of cols) {
      const b = vzBox(root, colEl.get(c.id)!.col), d = cx < b.x ? b.x - cx : cx > b.x + b.w ? cx - b.x - b.w : 0;
      if (d < bd) (bd = d), (best = c);
    }
    if (!best) return;
    for (const c of cols) colEl.get(c.id)!.col.classList.toggle('is-over', c === best);
    const others = best.cards.filter((k) => k.id !== drag!.id);
    const cy = drag.y - drag.oy + drag.el.offsetHeight / 2;
    let i = others.findIndex((k) => {
      const b = vzBox(root, cardEl.get(k.id)!);
      return cy < b.y + b.h / 2;
    });
    if (i < 0) i = others.length;
    const now = where(drag.id);
    if (now.col !== best || now.i !== i) place(drag.id, best.id, i);
  }
  function cancelPress() {
    if (!drag) return;
    clearTimeout(drag.timer);
    drag = null;
    off();
  }
  function off() {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onCancel);
  }
  function settle(d: Drag) {
    for (const c of cols) colEl.get(c.id)!.col.classList.remove('is-over');
    const g = d.ghost!, b = vzBox(root, d.el);
    const done = () => {
      g.remove();
      d.el.classList.remove('is-slot');
    };
    if (reduced) return done();
    g.animate([{ transform: g.style.transform }, { transform: `translate(${b.x}px,${b.y}px) rotate(0deg) scale(1)` }], { duration: 260, easing: 'cubic-bezier(.2,.9,.25,1.15)' }).onfinish = done;
  }
  function onUp() {
    const d = drag;
    if (!d) return;
    clearTimeout(d.timer);
    drag = null;
    off();
    if (!d.ghost) return;
    settle(d);
    const w = where(d.id);
    say(`Dropped ${cardOf(d.id).title} in ${spot(d.id)}.`);
    if (w.col.id !== d.from || w.i !== d.fromI) opts.onMove?.(cardOf(d.id), d.from, w.col.id, w.i);
  }
  function onCancel() {
    const d = drag;
    if (!d) return;
    clearTimeout(d.timer);
    drag = null;
    off();
    if (!d.ghost) return;
    place(d.id, d.from, d.fromI);
    settle(d);
  }
  const loop = vzLoop(root, (dt) => {
    if (!drag?.ghost) return false;
    drag.tilt *= Math.pow(0.002, dt); // the swing dies away when the hand stops
    const moving = vzSpring(drag.rot, drag.tilt, dt, 180, 16);
    position();
    return moving || Math.abs(drag.tilt) > 0.05;
  });

  // ---- keyboard: Space picks up, arrows move, Space drops, Escape puts it back ----
  let held: { id: string; from: string; fromI: number } | null = null;
  function onKey(e: KeyboardEvent) {
    const el = e.currentTarget as HTMLLIElement, id = el.dataset.id!;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (!held) {
        const w = where(id);
        held = { id, from: w.col.id, fromI: w.i };
        el.classList.add('is-held');
        say(`Picked up ${cardOf(id).title}, ${spot(id)}. Arrow keys move it, Space drops it, Escape cancels.`);
      } else drop(true);
      return;
    }
    if (e.key === 'Escape' && held) {
      e.preventDefault();
      const h = held;
      place(h.id, h.from, h.fromI);
      drop(false);
      say(`Cancelled. ${cardOf(h.id).title} is back in ${spot(h.id)}.`);
      return;
    }
    const w = where(id), ci = cols.indexOf(w.col);
    if (!held) {
      // without a held card the arrows walk between cards
      let next: KanbanCard | undefined;
      if (e.key === 'ArrowDown') next = w.col.cards[w.i + 1];
      if (e.key === 'ArrowUp') next = w.col.cards[w.i - 1];
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const c = cols[ci + (e.key === 'ArrowRight' ? 1 : -1)];
        next = c?.cards[Math.min(w.i, c.cards.length - 1)];
      }
      if (next) e.preventDefault(), cardEl.get(next.id)!.focus();
      return;
    }
    let to = w.col, i = w.i;
    if (e.key === 'ArrowDown') i = Math.min(w.i + 1, w.col.cards.length - 1);
    else if (e.key === 'ArrowUp') i = Math.max(w.i - 1, 0);
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const c = cols[ci + (e.key === 'ArrowRight' ? 1 : -1)];
      if (!c) return;
      to = c;
      i = Math.min(w.i, c.cards.length);
    } else return;
    e.preventDefault();
    if (to === w.col && i === w.i) return;
    place(id, to.id, i);
    el.focus();
    say(`${spot(id)}.`);
  }
  function drop(commit: boolean) {
    if (!held) return;
    const h = held;
    held = null;
    cardEl.get(h.id)!.classList.remove('is-held');
    if (!commit) return;
    const w = where(h.id);
    say(`Dropped ${cardOf(h.id).title} in ${spot(h.id)}.`);
    if (w.col.id !== h.from || w.i !== h.fromI) opts.onMove?.(cardOf(h.id), h.from, w.col.id, w.i);
  }

  // ---- showcase: a card travels across the board on its own ----
  const move = (cardId: string, to: string, index?: number) => {
    const el = cardEl.get(cardId), dest = cols.find((c) => c.id === to);
    if (!el || !dest) return;
    el.classList.add('is-fly');
    place(cardId, to, index ?? dest.cards.length);
    window.setTimeout(() => el.classList.remove('is-fly'), 340);
  };
  // four steps that bring the board back to where it started: a card starts, another finishes, then both return
  const steps: [string, string, number][] = [];
  {
    const a0 = cols[0]?.cards[0], b0 = cols[1]?.cards[0], last = cols[cols.length - 1];
    if (a0 && cols[1]) steps.push([a0.id, cols[1].id, cols[1].cards.length]);
    if (b0 && last && last !== cols[1]) steps.push([b0.id, last.id, 0], [b0.id, cols[1]!.id, 0]);
    if (a0) steps.push([a0.id, cols[0]!.id, 0]);
  }
  const stopAuto = vzAutoplay(root, steps.length ? opts.autoplay : false, (n) => {
    const [id, to, i] = steps[n % steps.length]!;
    move(id, to, i);
  });

  return {
    get columns() {
      return cols.map((c) => ({ ...c, cards: c.cards.map((k) => ({ ...k })) }));
    },
    move,
    destroy() {
      stopAuto();
      loop.stop();
      off();
      root.remove();
    },
  };
}


/** Recolor: Docket components read --docket-accent / --docket-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--docket-accent': accent, '--docket-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#ffffff' : '#ffffff';
}
