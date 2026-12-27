/*!
 * Folder Tabs · Motionmart · Folio pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Tabs as a stack of kraft file folders with staggered cut tabs. Pick one and it rises out of the stack while the
 * folders in front dip to make room, then it drops in at the front; the others step back one place each, with a
 * shadow that grows while it is in the air. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface FolderTabsOptions {
  /** Tabs: label on the folder tab, title and rows ("Left\tRight") on the folder front. */
  tabs?: FoTab[];
  /** Selected tab. Default 0. */
  index?: number;
  /** Accessible name of the tab list. */
  label?: string;
  /** Width in px. Default 420. */
  width?: number;
  /** false forces the light look on a dark page. */
  dark?: boolean;
  onChange?: (index: number) => void;
  /** Showcase mode: moves to the next tab every N ms while visible. */
  autoplay?: number | false;
}
export interface FolderTabs {
  readonly index: number;
  select(index: number): void;
  destroy(): void;
}

const TABS: FoTab[] = [
  { label: 'Invoices', title: 'November invoices', lines: ['INV-2041 Halden Studio\t€1,240.00', 'INV-2042 Morrow & Pike\t€860.00', 'INV-2043 Okafor Dental\t€2,315.50', 'Unpaid, 3 invoices\t€4,415.50'] },
  { label: 'Contracts', title: 'Active contracts', lines: ['Halden Studio, retainer\tto 31 Mar 2027', 'Okafor Dental, site rebuild\tto 14 Jan 2027', 'Linden Co-op, support\trolling'] },
  { label: 'Receipts', title: 'Receipts to file', lines: ['Train, Lyon to Paris\t€84.20', 'Hotel, two nights\t€212.00', 'Lunch with Okafor Dental\t€46.80'] },
  { label: 'Tax 2026', title: 'Tax year 2026', lines: ['Income to date\t€61,880', 'Expenses claimed\t€9,412', 'Estimate due 31 January\t€12,904'] },
];

const CSS = `
.mmfoa{padding:66px 0 50px}
.mmfoa__st{position:relative}
.mmfoa__f{position:absolute;left:0;right:0;bottom:0;transform-origin:50% 100%;will-change:transform}
.mmfoa__sh{position:absolute;left:4%;right:4%;bottom:-6px;height:70%;border-radius:10px;background:rgb(0 0 0/.42);filter:blur(12px);will-change:transform,opacity}
.mmfoa__bk{position:absolute;inset:0;border-radius:3px 3px 5px 5px;background:var(--mmfo-kraft);box-shadow:inset 0 1px rgb(255 255 255/.35)}
.mmfoa__tab{position:absolute;bottom:100%;height:30px;margin-bottom:-2px;padding:5px 6px 0;border-radius:9px 9px 0 0;background:linear-gradient(180deg,#e6d1a2,#e0c893);box-shadow:inset 0 1px rgb(255 255 255/.45);display:flex;align-items:flex-start;justify-content:center}
.mmfoa__lb{display:block;max-width:100%;padding:3px 9px;border-radius:2px;background:#f6f7f8;color:#3a2d12;font-size:12.5px;font-weight:500;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 1px 1px rgb(60 40 0/.25);transition:background-color .25s,color .25s}
.mmfoa__tab[aria-selected=true] .mmfoa__lb{background:var(--mmfo-a);color:var(--mmfo-ink)}
.mmfoa__tab:hover .mmfoa__lb{box-shadow:0 2px 3px rgb(60 40 0/.3)}
.mmfoa__sheet{position:absolute;left:16px;right:26px;top:7px;height:44px;border-radius:2px;background:linear-gradient(180deg,#fdfdfd,#eef0f2);box-shadow:0 0 0 .5px rgb(0 0 0/.08)}
.mmfoa__sheet::before,.mmfoa__sheet::after{content:"";position:absolute;left:12px;height:2px;border-radius:1px;background:rgb(60 70 90/.16)}
.mmfoa__sheet::before{top:9px;width:46%}.mmfoa__sheet::after{top:16px;width:30%}
.mmfoa__fr{position:absolute;left:0;right:0;top:20px;bottom:0;border-radius:2px 2px 5px 5px;background:linear-gradient(176deg,#e4cd9b,#d2b77f 70%,#c9ad74);box-shadow:inset 0 1px rgb(255 255 255/.5),0 -1px 2px rgb(60 40 0/.2);padding:18px 20px 16px;--mmfo-pt:#2e230d;--mmfo-ps:#5d4a24}
.mmfoa__fr .mmfo-pl > li{border-bottom:1px solid rgb(90 66 20/.16);padding-bottom:4px}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmfoa-css')) return;
  const s = document.createElement('style');
  s.id = 'mmfoa-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

// ---- Folio kit (tabs as real stationery: one tablist engine, springs, a sleeping frame loop, paper materials) ----
const FOLIO_CSS = `
.mmfo,.mmfo *,.mmfo *::before,.mmfo *::after{box-sizing:border-box}
.mmfo{--mmfo-a:var(--folio-accent,#e312c0);--mmfo-ink:var(--folio-ink,#ffffff);--mmfo-tx:#f1f1f3;--mmfo-soft:rgb(241 241 243/.62);--mmfo-sh:rgb(0 0 0/.5);
--mmfo-paper:linear-gradient(160deg,#fbfbfc,#eceef1);--mmfo-pt:#24262b;--mmfo-ps:#5d616b;--mmfo-rule:rgb(70 110 170/.22);--mmfo-kraft:linear-gradient(170deg,#e2cb98,#cfb47c);--mmfo-kt:#3a2d12;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 14px/1.35 var(--mm-font-body,system-ui,sans-serif);color:var(--mmfo-tx);text-wrap:pretty}
:where([data-theme=light]) .mmfo,.mmfo.mmfo--light{--mmfo-tx:#1d1f24;--mmfo-soft:rgb(29 31 36/.62);--mmfo-sh:rgb(20 24 34/.28)}
:where(.mmfo) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;text-align:inherit}
.mmfo :focus-visible{outline:2px solid var(--mmfo-a);outline-offset:3px}
.mmfo [role=tabpanel]:focus-visible{outline-offset:-3px}
.mmfo-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmfo-pt{display:block;font-size:17px;font-weight:500;letter-spacing:-.01em;color:var(--mmfo-pt);margin:0 0 8px;text-wrap:balance}
.mmfo-pl{display:grid;gap:5px;margin:0;padding:0;list-style:none;font-size:13px;color:var(--mmfo-ps)}
.mmfo-pl > li{display:flex;justify-content:space-between;gap:12px;font-variant-numeric:tabular-nums}
.mmfo-pl > li > .mmfo-pv{color:var(--mmfo-pt);white-space:nowrap}
`;
export function folioInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmfo-css')) return;
  const s = document.createElement('style');
  s.id = 'mmfo-css';
  s.textContent = FOLIO_CSS;
  document.head.appendChild(s);
}
export const foReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const foClamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const foEase = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export function foEsc(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
}
/** One tab: a label, a panel title and panel rows ("Left\tRight" puts a value on the right). */
export interface FoTab {
  label: string;
  title?: string;
  lines?: string[];
}
/** The panel's inside: title and rows, as HTML. */
export function foPanelHtml(t: FoTab) {
  const rows = (t.lines ?? [])
    .map((l) => {
      const [a, b] = l.split('\t');
      return `<li><span>${foEsc(a!)}</span>${b ? `<span class="mmfo-pv">${foEsc(b)}</span>` : ''}</li>`;
    })
    .join('');
  return `<span class="mmfo-pt">${foEsc(t.title ?? t.label)}</span>${rows ? `<ul class="mmfo-pl">${rows}</ul>` : ''}`;
}
let foN = 0;
/** A unique id prefix per control, so tabs and panels can point at each other. */
export const foId = () => `mmfo${++foN}`;
/** The outer element every Folio control mounts in. `dark: false` forces the light look on a dark page. */
export function foRoot(host: HTMLElement, cls: string, width: number, dark?: boolean) {
  const el = document.createElement('div');
  el.className = `mmfo ${cls}`;
  if (dark === false) el.classList.add('mmfo--light');
  el.style.width = `${width}px`;
  host.appendChild(el);
  return el;
}
/**
 * The tablist engine: roving tabindex, arrow keys (left/right, or up/down when vertical), Home and End,
 * automatic activation, aria-selected / aria-controls / aria-labelledby, and `inert` on hidden panels.
 * `onSelect(i, prev, user)` runs the animation; `user` is false for autoplay and API calls.
 */
export function foTablist(o: {
  list: HTMLElement;
  tabs: HTMLElement[];
  panels: HTMLElement[];
  label: string;
  vertical?: boolean;
  index: number;
  onSelect: (i: number, prev: number, user: boolean) => void;
}) {
  const id = foId();
  let cur = foClamp(o.index, 0, o.tabs.length - 1);
  o.list.setAttribute('role', 'tablist');
  o.list.setAttribute('aria-label', o.label);
  if (o.vertical) o.list.setAttribute('aria-orientation', 'vertical');
  o.tabs.forEach((t, i) => {
    t.setAttribute('role', 'tab');
    t.id = `${id}t${i}`;
    const p = o.panels[i] ?? o.panels[0]!;
    if (!p.id) p.id = `${id}p${o.panels.length > 1 ? i : 0}`;
    t.setAttribute('aria-controls', p.id);
    t.addEventListener('click', () => set(i, true));
  });
  o.panels.forEach((p) => p.setAttribute('role', 'tabpanel'));
  const next = o.vertical ? 'ArrowDown' : 'ArrowRight', prevKey = o.vertical ? 'ArrowUp' : 'ArrowLeft';
  const onKey = (e: KeyboardEvent) => {
    const n = o.tabs.length;
    let to = -1;
    if (e.key === next) to = (cur + 1) % n;
    else if (e.key === prevKey) to = (cur - 1 + n) % n;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = n - 1;
    if (to < 0) return;
    e.preventDefault();
    set(to, true);
    o.tabs[to]!.focus();
  };
  o.list.addEventListener('keydown', onKey);
  function sync() {
    o.tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', String(i === cur));
      t.tabIndex = i === cur ? 0 : -1;
    });
    o.panels.forEach((p, i) => {
      const on = o.panels.length === 1 || i === cur;
      p.toggleAttribute('inert', !on);
      p.setAttribute('aria-hidden', String(!on));
      if (on) p.setAttribute('aria-labelledby', o.tabs[cur]!.id);
      // a visually hidden panel (read by screen readers only) never takes a Tab stop
      p.tabIndex = on && !p.classList.contains('mmfo-sr') ? 0 : -1;
    });
  }
  function set(i: number, user: boolean) {
    i = foClamp(i, 0, o.tabs.length - 1);
    if (i === cur) return;
    const prev = cur;
    cur = i;
    sync();
    o.onSelect(i, prev, user);
  }
  sync();
  return {
    get index() {
      return cur;
    },
    set,
    destroy: () => o.list.removeEventListener('keydown', onKey),
  };
}
/** A critically-damped-ish spring toward `to`. `step` returns true while it still moves. */
export function foSpring(x: number, k = 170, d = 20) {
  const s = {
    x,
    v: 0,
    to: x,
    step(dt: number) {
      for (let t = 0; t < dt; t += 1 / 240) {
        const h = Math.min(1 / 240, dt - t);
        s.v += (-(s.x - s.to) * k - s.v * d) * h;
        s.x += s.v * h;
      }
      const moving = Math.abs(s.x - s.to) > 0.0005 || Math.abs(s.v) > 0.002;
      if (!moving) (s.x = s.to), (s.v = 0);
      return moving;
    },
    snap(v: number) {
      s.x = s.to = v;
      s.v = 0;
    },
  };
  return s;
}
/**
 * A stack of sheets that turn over one by one around an edge (binder rings, a spiral). Sheet k is turned when k < index.
 * `t[k].x` runs 0 (unturned) to 1 (turned); sheets start one after another, the nearest first, like a thumb riffling.
 */
export function foTurner(n: number, index: number) {
  const t = Array.from({ length: n }, (_, k) => foSpring(k < index ? 1 : 0, 150, 24));
  const wait: number[] = new Array(n).fill(0), pend: (number | null)[] = new Array(n).fill(null);
  return {
    t,
    go(index: number, reduced: boolean) {
      const ks = t.map((_, k) => k).filter((k) => (pend[k] ?? t[k]!.to) !== (k < index ? 1 : 0));
      const fwd = ks.length && ks[0]! < index;
      (fwd ? ks : ks.reverse()).forEach((k, j) => {
        const want = k < index ? 1 : 0;
        if (reduced) (t[k]!.snap(want), (pend[k] = null));
        else (pend[k] = want), (wait[k] = j * Math.max(0.05, 0.16 - ks.length * 0.015));
      });
    },
    step(dt: number) {
      let moving = false;
      t.forEach((s, k) => {
        if (pend[k] !== null) {
          wait[k]! -= dt;
          moving = true;
          if (wait[k]! <= 0) (s.to = pend[k]!), (pend[k] = null);
        }
        moving = s.step(dt) || moving;
      });
      return moving;
    },
    /** Depth so unturned sheets stack in order and turned ones land on top of each other. */
    z: (k: number) => ((n - k) * (1 - t[k]!.x) - (k + 1) * t[k]!.x) * 0.8,
  };
}
/**
 * A frame loop that sleeps: `frame` returns true while anything is still moving; call `kick()` to wake it.
 * It also pauses while the control is off-screen.
 */
export function foLoop(el: Element, frame: (dt: number) => boolean) {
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
/** Calls `fn` every `ms` while the control is on screen and the pointer is not on it (showcase mode). */
export function foAutoplay(el: HTMLElement, ms: number | false | undefined, fn: () => void) {
  if (!ms) return () => {};
  let seen = true, held = false;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const on = () => (held = true), off = () => (held = false);
  el.addEventListener('pointerenter', on);
  el.addEventListener('pointerleave', off);
  el.addEventListener('focusin', on);
  el.addEventListener('focusout', off);
  const t = window.setInterval(() => seen && !held && fn(), ms);
  return () => {
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener('pointerenter', on);
    el.removeEventListener('pointerleave', off);
    el.removeEventListener('focusin', on);
    el.removeEventListener('focusout', off);
  };
}
/** Pointer position in the element's own (unscaled) pixels, so it works inside a scaled stage. */
export function foLocal(el: HTMLElement, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect(), k = r.width / (el.offsetWidth || 1);
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
// ---- end Folio kit ----
export function createFolderTabs(host: HTMLElement, opts: FolderTabsOptions = {}): FolderTabs {
  folioInjectCss();
  injectCss();
  const tabs = opts.tabs?.length ? opts.tabs : TABS;
  const N = tabs.length, W = opts.width ?? 420, FH = 188, STEP = 9;
  const root = foRoot(host, 'mmfoa', W, opts.dark);
  const st = document.createElement('div');
  st.className = 'mmfoa__st';
  st.style.height = `${FH + (N - 1) * STEP}px`;
  root.appendChild(st);
  const tabW = Math.min(132, Math.max(84, (W - 8) / N - 4));
  const folders = tabs.map((t, i) => {
    const f = document.createElement('div');
    f.className = 'mmfoa__f';
    f.style.height = `${FH}px`;
    f.innerHTML = `<div class="mmfoa__sh"></div><div class="mmfoa__bk"></div><div class="mmfoa__sheet"></div><div class="mmfoa__fr">${foPanelHtml(t)}</div>`;
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'mmfoa__tab';
    tab.style.width = `${tabW}px`;
    tab.style.left = `${N > 1 ? (i * (W - tabW)) / (N - 1) : 0}px`;
    tab.innerHTML = `<span class="mmfoa__lb">${foEsc(t.label)}</span>`;
    f.appendChild(tab);
    st.appendChild(f);
    return { f, tab, sh: f.firstElementChild as HTMLElement, fr: f.querySelector('.mmfoa__fr') as HTMLElement, slot: foSpring(0, 210, 24) };
  });
  // slot 0 is the front folder; the start order keeps the selected one in front and the rest in tab order behind it
  let order: number[] = [];
  const setOrder = (front: number) => (order = [front, ...order.filter((i) => i !== front), ...tabs.map((_, i) => i).filter((i) => i !== front && !order.includes(i))]);
  setOrder(foClamp(opts.index ?? 0, 0, N - 1));
  order.forEach((fi, s) => folders[fi]!.slot.snap(s));
  // the folder in the air: p runs 0 → 1; it rises, the ones in front dip, they cross at p = .5
  let mover = -1, from = 0, p = 1, dur = 0.62;
  const LIFT = FH * 0.56;
  const draw = () => {
    folders.forEach((F, i) => {
      let y = -F.slot.x * STEP, sc = 1 - F.slot.x * 0.022, z = 100 - Math.round(F.slot.to) * 2, lift = 0, rot = 0;
      if (mover >= 0) {
        const arc = Math.sin(Math.PI * foEase(p));
        if (i === mover) {
          const e = foEase(p);
          y = -from * (1 - e) * STEP;
          sc = 1 - from * (1 - e) * 0.022;
          lift = -LIFT * arc;
          rot = -1.4 * arc;
          z = p >= 0.5 ? 200 : 100 - from * 2 + 1;
        } else if (F.slot.to <= from) lift = LIFT * 0.92 * arc;
      }
      F.f.style.transform = `translateY(${(y + lift).toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      F.f.style.zIndex = String(z);
      const air = i === mover ? Math.sin(Math.PI * foEase(p)) : 0;
      F.sh.style.transform = `translateY(${(air * 26).toFixed(1)}px) scale(${(1 + air * 0.05).toFixed(3)})`;
      F.sh.style.opacity = String((0.55 + air * 0.25).toFixed(3));
    });
  };
  const loop = foLoop(root, (dt) => {
    let moving = false;
    for (const F of folders) moving = F.slot.step(dt) || moving;
    if (mover >= 0) {
      p = Math.min(1, p + dt / dur);
      if (p >= 1) mover = -1;
      else moving = true;
    }
    draw();
    return moving;
  });
  const tl = foTablist({
    list: st,
    tabs: folders.map((F) => F.tab),
    panels: folders.map((F) => F.fr),
    label: opts.label ?? 'Folders',
    index: order[0]!,
    onSelect(i, _prev, user) {
      from = order.indexOf(i);
      setOrder(i);
      order.forEach((fi, s) => (folders[fi]!.slot.to = s));
      if (foReduced()) {
        folders.forEach((F) => F.slot.snap(F.slot.to));
        mover = -1;
        draw();
      } else {
        // a folder already in the air lands first, so two never cross at once
        mover = i;
        p = 0;
        dur = 0.5 + Math.min(from, 4) * 0.04;
        folders[i]!.slot.snap(0);
        loop.kick();
      }
      if (user) opts.onChange?.(i);
    },
  });
  const stopAuto = foAutoplay(root, opts.autoplay, () => tl.set((tl.index + 1) % N, false));
  draw();
  return {
    get index() {
      return tl.index;
    },
    select: (i) => tl.set(i, false),
    destroy() {
      stopAuto();
      loop.stop();
      tl.destroy();
      root.remove();
    },
  };
}


/** Recolor: Folio components read --folio-accent / --folio-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--folio-accent': accent, '--folio-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#2a0022';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#2a0022' : '#ffffff';
}
