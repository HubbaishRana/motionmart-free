/*!
 * Mention Input · Motionmart · Stanza pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A comment field with @mentions and #topics. Type @ and a list of people opens right at the @ and stays
 * anchored there while you type; pick someone and the text becomes a token that settles in place. Tokens
 * survive edits around them, Backspace removes a whole token at once, and the value comes out as plain
 * text, as markup (@[Name](id)) and as lists of the people and topics mentioned. Framework-free: the React,
 * Vue and HTML exports all wrap this one file.
 */

export interface MentionPerson {
  id: string;
  name: string;
  /** Shown after the name in the list, e.g. "ayesha". */
  handle?: string;
  /** A short role or team, shown on the right. */
  role?: string;
}
export interface MentionValue {
  /** Plain text as typed. */
  text: string;
  /** Text with mentions as @[Name](id), ready to store. */
  markup: string;
  mentions: { id: string; name: string; start: number; end: number }[];
  /** Topics written as #word, without the #. */
  tags: string[];
}
export interface MentionInputOptions {
  people?: MentionPerson[];
  /** Topics offered after #. */
  tags?: string[];
  /** Starting text; mentions may be written as @[Name](id). */
  value?: string;
  label?: string;
  placeholder?: string;
  /** Rows before the field scrolls. Default 6. */
  maxRows?: number;
  submitLabel?: string;
  onChange?: (value: MentionValue) => void;
  /** Enter sends (Shift+Enter adds a line). The field clears after sending. */
  onSubmit?: (value: MentionValue) => void;
  /** Keeps room below the field for the list (store demos). */
  reserve?: number;
  width?: number;
  dark?: boolean;
  /** Showcase mode: types, mentions and sends on its own every N ms until the visitor touches it. */
  autoplay?: number | false;
}
export interface MentionInput {
  readonly value: MentionValue;
  setValue(text: string): void;
  clear(): void;
  focus(): void;
  destroy(): void;
}

const CSS = `
.mmaqn{width:500px}
.mmaqn .mmaqn__lab{display:block;margin:0 2px 8px;font-size:14px;font-weight:500}
.mmaqn .mmaqn__box{position:relative;border-radius:12px;background:var(--mmaq-card);box-shadow:0 0 0 1px var(--mmaq-line2);transition:box-shadow .15s}
.mmaqn .mmaqn__box:focus-within{box-shadow:0 0 0 1px var(--mmaq-a),inset 0 0 0 1px var(--mmaq-a)}
.mmaqn .mmaqn__field{position:relative}
.mmaqn .mmaq__ta,.mmaqn .mmaq__bdi{padding:13px 14px 6px;font-size:15px;line-height:24px}
.mmaqn .mmaq__ta{overflow-y:auto;scrollbar-width:thin}
.mmaqn .mmaq__bdi .tk{border-radius:4px;background:var(--mmaq-aw);box-shadow:0 0 0 2px var(--mmaq-aw);color:var(--mmaq-at)}
.mmaqn .mmaq__bdi .tk.is-new{animation:mmaqn-set .55s cubic-bezier(.2,.8,.2,1)}
.mmaqn .mmaq__bdi .tg{color:var(--mmaq-at)}
.mmaqn .mmaq__bdi .q{text-decoration:underline dotted;text-decoration-color:var(--mmaq-a);text-underline-offset:4px}
.mmaqn .mmaqn__bar{display:flex;align-items:center;gap:10px;padding:6px 8px 8px 14px}
.mmaqn .mmaqn__hint{flex:1;min-width:0;font-size:12.5px;color:var(--mmaq-faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmaqn .mmaqn__hint kbd{padding:0 5px;border-radius:4px;background:var(--mmaq-well);box-shadow:0 0 0 1px var(--mmaq-line);font:12px/1.5 var(--mmaq-mono);color:var(--mmaq-soft)}
.mmaqn .mmaqn__send{display:flex;align-items:center;gap:6px;height:34px;padding:0 16px;border-radius:9px;background:var(--mmaq-a);color:var(--mmaq-ink);font-size:14px;font-weight:500;transition:opacity .15s,transform .12s}
.mmaqn .mmaqn__send:disabled{opacity:.35;cursor:default}
.mmaqn .mmaqn__send:not(:disabled):active,.mmaqn .mmaqn__send.is-press{transform:scale(.95)}
.mmaqn .mmaqn__pop{width:290px;max-height:274px;overflow:auto;margin:0;list-style:none;--mmaq-o:0 0}
.mmaqn .mmaqn__pop.is-up{--mmaq-o:0 100%}
.mmaqn .mmaqn__av{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;font-size:12px;font-weight:500;letter-spacing:.02em;color:#fff}
.mmaqn .mmaqn__hash{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:var(--mmaq-well);color:var(--mmaq-at);font:400 15px/1 var(--mmaq-num)}
.mmaqn .mmaqn__who{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmaqn .mmaqn__h{color:var(--mmaq-faint);font-size:13px;margin-left:6px}
.mmaqn .mmaqn__role{flex:none;font-size:12px;color:var(--mmaq-faint)}
.mmaqn .mmaqn__none{padding:10px 12px;color:var(--mmaq-faint);font-size:13px}
.mmaqn .mmaqn__gone{position:absolute;left:0;right:0;top:0;pointer-events:none}
@keyframes mmaqn-set{from{background:color-mix(in srgb,var(--mmaq-a) 55%,transparent)}}
@media (prefers-reduced-motion:reduce){.mmaqn .mmaq__bdi .tk.is-new{animation:none}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmaqn-css')) return;
  const s = document.createElement('style');
  s.id = 'mmaqn-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const PEOPLE: MentionPerson[] = [
  { id: 'u-ayesha', name: 'Ayesha Khan', handle: 'ayesha', role: 'Design lead' },
  { id: 'u-mateo', name: 'Mateo Rossi', handle: 'mateo', role: 'Frontend' },
  { id: 'u-priya', name: 'Priya Nair', handle: 'priya', role: 'Product' },
  { id: 'u-jonas', name: 'Jonas Weber', handle: 'jonas', role: 'Backend' },
  { id: 'u-amara', name: 'Amara Okafor', handle: 'amara', role: 'Research' },
  { id: 'u-yuki', name: 'Yuki Tanaka', handle: 'yuki', role: 'QA' },
  { id: 'u-omar', name: 'Omar Haddad', handle: 'omar', role: 'Data' },
  { id: 'u-sofia', name: 'Sofia Lindqvist', handle: 'sofia', role: 'Support' },
  { id: 'u-aaron', name: 'Aaron Brooks', handle: 'aaron', role: 'Marketing' },
];
const TAGS = ['design-review', 'launch', 'release-notes', 'bug', 'roadmap', 'onboarding', 'performance', 'accessibility'];
const AV = ['#7c5cbf', '#2f8f83', '#c0583f', '#3f6fb5', '#9a6a2f', '#5f7f3a', '#b04a7a', '#4f5a6e'];
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]!.toUpperCase()).join('');

// ---- Stanza kit (writing and editing: theme, caret maths, a textarea backdrop, announcer, autoplay) ----
const STANZA_CSS = `
.mmaq,.mmaq *,.mmaq *::before,.mmaq *::after{box-sizing:border-box}
.mmaq{--mmaq-a:var(--stanza-accent,#f0a0f0);--mmaq-ink:var(--stanza-ink,#2a0f28);--mmaq-tx:#ececef;--mmaq-soft:rgb(236 236 239/.62);--mmaq-faint:rgb(236 236 239/.4);
--mmaq-line:rgb(255 255 255/.1);--mmaq-line2:rgb(255 255 255/.18);--mmaq-card:#1f2024;--mmaq-well:#17181b;--mmaq-hover:rgb(255 255 255/.06);
--mmaq-at:color-mix(in srgb,var(--mmaq-a) 86%,#fff);--mmaq-aw:color-mix(in srgb,var(--mmaq-a) 18%,transparent);--mmaq-bad:#ff7a6b;--mmaq-badw:rgb(255 122 107/.22);--mmaq-warn:#f2b45c;
--mmaq-lift:0 1px 2px rgb(0 0 0/.4),0 14px 32px -10px rgb(0 0 0/.65);
--mmaq-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
--mmaq-mono:ui-monospace,"SF Mono","Cascadia Mono","Segoe UI Mono",Consolas,"Roboto Mono",monospace;
--mmaq-emoji:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 14px/1.5 var(--mm-font-body,system-ui,sans-serif);color:var(--mmaq-tx);text-wrap:pretty}
:where([data-theme=light]) .mmaq:not(.mmaq--dark):not(:where([data-theme=dark]) .mmaq),.mmaq.mmaq--light{--mmaq-tx:#1a1b1f;--mmaq-soft:rgb(26 27 31/.64);--mmaq-faint:rgb(26 27 31/.42);
--mmaq-line:rgb(20 20 30/.1);--mmaq-line2:rgb(20 20 30/.17);--mmaq-card:#ffffff;--mmaq-well:#f4f4f6;--mmaq-hover:rgb(20 20 30/.05);
--mmaq-at:color-mix(in srgb,var(--mmaq-a) 46%,#3a0a36);--mmaq-aw:color-mix(in srgb,var(--mmaq-a) 30%,transparent);--mmaq-bad:#c8321f;--mmaq-badw:rgb(214 60 40/.16);--mmaq-warn:#a86410;
--mmaq-lift:0 1px 2px rgb(20 20 40/.1),0 14px 30px -12px rgb(20 20 40/.3)}
:where(.mmaq) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmaq [hidden]{display:none!important}
.mmaq :focus-visible{outline:2px solid var(--mmaq-a);outline-offset:2px}
.mmaq-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmaq .mmaq__tb{display:grid;place-items:center;min-width:32px;height:32px;padding:0 6px;border-radius:7px;color:var(--mmaq-soft);transition:background-color .12s,color .12s,transform .12s}
.mmaq .mmaq__tb:hover{background:var(--mmaq-hover);color:var(--mmaq-tx)}
.mmaq .mmaq__tb[aria-pressed=true]{background:var(--mmaq-aw);color:var(--mmaq-at)}
.mmaq .mmaq__tb:active,.mmaq .mmaq__tb.is-press{transform:scale(.9)}
.mmaq .mmaq__sep{width:1px;height:18px;margin:0 4px;background:var(--mmaq-line2);flex:none}
.mmaq .mmaq__pop{position:absolute;z-index:30;padding:5px;border-radius:11px;background:var(--mmaq-card);box-shadow:0 0 0 1px var(--mmaq-line2),var(--mmaq-lift);
transform-origin:var(--mmaq-o,0 0);animation:mmaq-pop .18s cubic-bezier(.2,.8,.2,1)}
.mmaq .mmaq__opt{display:flex;align-items:center;gap:10px;width:100%;min-height:40px;padding:6px 10px;border-radius:8px;text-align:left;color:var(--mmaq-tx);cursor:pointer}
.mmaq .mmaq__opt[aria-selected=true]{background:var(--mmaq-hover)}
.mmaq .mmaq__opt b{font-weight:500;color:var(--mmaq-at)}
.mmaq .mmaq__bd{position:absolute;overflow:hidden;pointer-events:none;color:var(--mmaq-tx)}
.mmaq .mmaq__bdi{white-space:pre-wrap;overflow-wrap:break-word;word-break:normal;will-change:transform}
.mmaq .mmaq__ta{position:relative;z-index:1;display:block;width:100%;margin:0;border:0;outline:0;resize:none;background:transparent;color:transparent;caret-color:var(--mmaq-tx);
-webkit-text-fill-color:transparent;font:inherit;white-space:pre-wrap;overflow-wrap:break-word}
.mmaq .mmaq__ta::placeholder{color:var(--mmaq-faint);-webkit-text-fill-color:var(--mmaq-faint)}
.mmaq .mmaq__ta::selection{background:var(--mmaq-aw);color:transparent}
@keyframes mmaq-pop{from{opacity:.0;transform:translateY(-4px) scale(.96)}30%{opacity:1}}
@media (prefers-reduced-motion:reduce){.mmaq .mmaq__pop{animation-duration:.01s}.mmaq .mmaq__tb{transition:none}}
`;
export function stanzaInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmaq-css')) return;
  const s = document.createElement('style');
  s.id = 'mmaq-css';
  s.textContent = STANZA_CSS;
  document.head.appendChild(s);
}
export const aqReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const aqClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
let aqN = 0;
/** A page-unique id for ARIA wiring. */
export const aqId = (p: string) => `${p}-${(++aqN).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export function aqRoot(cls: string, dark?: boolean, width?: number) {
  const r = document.createElement('div');
  r.className = `mmaq ${cls}${dark === true ? ' mmaq--dark' : dark === false ? ' mmaq--light' : ''}`;
  if (width) r.style.width = `${width}px`;
  return r;
}
/** Builds an element: aqEl('button', 'cls', { type: 'button' }, 'text'). */
export function aqEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}
/** HTML-escapes text. */
export const aqEsc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** A polite live region: say() announces a sentence to screen readers. */
export function aqAnnouncer(root: HTMLElement) {
  const r = aqEl('div', 'mmaq-sr', { 'aria-live': 'polite', 'aria-atomic': 'true' });
  root.appendChild(r);
  let t = 0;
  return (msg: string) => {
    r.textContent = '';
    clearTimeout(t);
    t = window.setTimeout(() => (r.textContent = msg), 40);
  };
}
/** Damped spring step (x toward `to`), 240 Hz substeps; returns true while still moving. */
export interface AqSpring {
  x: number;
  v: number;
}
export function aqSpring(s: AqSpring, to: number, dt: number, k = 380, c = 30) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 0.05 || Math.abs(s.v) > 0.5;
}
/** rAF loop that sleeps off screen; frame() returns false to stop until kick(). */
export function aqLoop(el: Element, frame: (dt: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = aqClamp((now - last) / 1000, 0, 1 / 30);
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
/** Box of `el` in `stage` coordinates (host scale divided out). Works for Ranges too. */
export function aqBox(stage: HTMLElement, el: Element | Range) {
  const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = s.width / (stage.offsetWidth || s.width || 1) || 1;
  return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k, k };
}
/** Showcase mode: runs fn(n) every `ms` while visible; pauses under a hovering mouse, a press or key stops it for good. */
export function aqAutoplay(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void, onStop?: () => void) {
  if (!ms) return () => {};
  let seen = true, over = false, n = 0, live = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && !over && fn(n++), ms);
  const enter = (e: PointerEvent) => e.pointerType === 'mouse' && (over = true);
  const leave = () => (over = false);
  const stop = () => {
    if (!live) return;
    live = false;
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener('pointerdown', stop, true);
    el.removeEventListener('keydown', stop, true);
    el.removeEventListener('focusin', stop, true);
    el.removeEventListener('pointerenter', enter);
    el.removeEventListener('pointerleave', leave);
    onStop?.();
  };
  el.addEventListener('pointerdown', stop, true);
  el.addEventListener('keydown', stop, true);
  el.addEventListener('focusin', stop, true);
  el.addEventListener('pointerenter', enter);
  el.addEventListener('pointerleave', leave);
  return stop;
}
/** Timers that a showcase can cancel all at once. */
export function aqTimers() {
  let ids: number[] = [];
  return {
    at: (ms: number, fn: () => void) => void ids.push(window.setTimeout(fn, ms)),
    clear: () => (ids.forEach(clearTimeout), (ids = [])),
  };
}
/** Grow-only height: call after each change in a showcase, so a demo never shifts the page below it. */
export function aqHold(el: HTMLElement) {
  let h = 0;
  return () => {
    const c = el.offsetHeight;
    if (c > h) (h = c), (el.style.minHeight = `${h}px`);
  };
}
/** Closes a popup on outside press or Escape; returns the remover. */
export function aqDismiss(root: HTMLElement, close: (byKey: boolean) => void) {
  const down = (e: PointerEvent) => !root.contains(e.target as Node) && close(false);
  const key = (e: KeyboardEvent) => e.key === 'Escape' && (e.stopPropagation(), close(true));
  document.addEventListener('pointerdown', down, true);
  root.addEventListener('keydown', key);
  return () => (document.removeEventListener('pointerdown', down, true), root.removeEventListener('keydown', key));
}
/** Flashes the pressed look on a toolbar button (showcase presses). */
export function aqPress(b: Element | null | undefined) {
  if (!b) return;
  b.classList.add('is-press');
  window.setTimeout(() => b.classList.remove('is-press'), 170);
}
const AQ_MIRROR = ['boxSizing', 'width', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
  'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'lineHeight', 'textTransform', 'wordSpacing', 'textIndent', 'tabSize'] as const;
/**
 * Caret position inside a textarea, in the textarea's own coordinates (scroll taken off):
 * a hidden mirror lays out the text up to `index` and measures a marker there.
 */
export function aqCaret(ta: HTMLTextAreaElement, index: number) {
  const m = document.createElement('div'), cs = getComputedStyle(ta);
  for (const p of AQ_MIRROR) (m.style as unknown as Record<string, string>)[p] = cs[p];
  m.style.cssText += ';position:absolute;visibility:hidden;left:-9999px;top:0;white-space:pre-wrap;overflow-wrap:break-word;height:auto;overflow:hidden';
  m.style.width = `${ta.clientWidth + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)}px`;
  m.textContent = ta.value.slice(0, index);
  const mark = document.createElement('span');
  mark.textContent = ta.value.slice(index, index + 1) || '​';
  m.appendChild(mark);
  document.body.appendChild(m);
  const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4;
  const out = { x: mark.offsetLeft, y: mark.offsetTop - ta.scrollTop, h: lh };
  m.remove();
  return out;
}
/**
 * A backdrop behind a transparent textarea: it draws the same text with colours and washes
 * (mentions, syntax, overflow). Only colour and box-shadow may differ, never width, so the two
 * layers stay aligned. Scroll is followed with a transform.
 */
export function aqBackdrop(ta: HTMLTextAreaElement, holder: HTMLElement) {
  const bd = document.createElement('div');
  bd.className = 'mmaq__bd';
  bd.setAttribute('aria-hidden', 'true');
  const inner = document.createElement('div');
  inner.className = 'mmaq__bdi';
  bd.appendChild(inner);
  holder.insertBefore(bd, ta);
  let html = '';
  function sync() {
    const cs = getComputedStyle(ta);
    for (const p of AQ_MIRROR) if (p !== 'width' && p !== 'boxSizing') (inner.style as unknown as Record<string, string>)[p] = cs[p];
    inner.style.borderStyle = 'solid';
    inner.style.borderColor = 'transparent';
    bd.style.left = `${ta.offsetLeft}px`;
    bd.style.top = `${ta.offsetTop}px`;
    bd.style.width = `${ta.clientWidth + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)}px`;
    bd.style.height = `${ta.offsetHeight}px`;
    inner.style.width = bd.style.width;
    inner.style.transform = `translateY(${-ta.scrollTop}px)`;
  }
  ta.addEventListener('scroll', () => (inner.style.transform = `translateY(${-ta.scrollTop}px)`), { passive: true });
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null;
  ro?.observe(ta);
  return {
    el: bd,
    inner,
    /** Sets the drawn HTML (escape text yourself); a trailing newline gets a space so the last line keeps its height. */
    set(h: string) {
      h = h.endsWith('\n') || h === '' ? h + ' ' : h;
      if (h !== html) inner.innerHTML = html = h;
      inner.style.transform = `translateY(${-ta.scrollTop}px)`;
    },
    /** Height of the drawn text (for autosize). */
    height: () => inner.offsetHeight,
    sync,
    destroy: () => (ro?.disconnect(), bd.remove()),
  };
}
/**
 * Replaces text in a textarea. While the field is focused it goes through insertText so native undo
 * keeps working; otherwise (showcase) it sets the text directly. Fires 'input' either way.
 */
export function aqReplace(ta: HTMLTextAreaElement, start: number, end: number, text: string, selStart?: number, selEnd?: number) {
  const focused = document.activeElement === ta;
  let done = false;
  if (focused) {
    ta.setSelectionRange(start, end);
    try {
      done = document.execCommand('insertText', false, text);
    } catch {
      done = false;
    }
  }
  if (!done) {
    ta.setRangeText(text, start, end, 'end');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if (selStart !== undefined) ta.setSelectionRange(selStart, selEnd ?? selStart);
}
/** Showcase typing: adds `text` at the caret one character at a time (fires input each time). */
export function aqType(ta: HTMLTextAreaElement, text: string, at: (ms: number, fn: () => void) => void, step = 55, then?: () => void) {
  const chars = [...text];
  chars.forEach((ch, i) =>
    at(step * (i + 1), () => {
      const p = ta.selectionEnd;
      aqReplace(ta, p, p, ch);
      ta.setSelectionRange(p + ch.length, p + ch.length);
    }),
  );
  if (then) at(step * (chars.length + 1) + 60, then);
}
/** Line icons drawn for this kit (24 grid, 1.7 stroke). */
export const AQ_ICON: Record<string, string> = {
  bold: '<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/>',
  italic: '<path d="M10 5h8M6 19h8M14 5l-4 14"/>',
  strike: '<path d="M5 12h14M16 7.5C15.3 6 13.8 5 12 5c-2.5 0-4 1.3-4 3 0 1.4.9 2.3 2.4 2.9M8 16.5c.7 1.5 2.2 2.5 4 2.5 2.5 0 4-1.3 4-3 0-.6-.2-1.1-.5-1.5"/>',
  code: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  ul: '<path d="M10 6h10M10 12h10M10 18h10M5 6h.01M5 12h.01M5 18h.01" />',
  ol: '<path d="M10 6h10M10 12h10M10 18h10M4.5 5L6 4v4M4.5 14.5c0-1 .7-1.5 1.5-1.5s1.4.6 1.2 1.4L4.5 17h3"/>',
  task: '<path d="M4 5h5v5H4zM5.5 15.5l1.5 1.5 3-3M13 7.5h7M13 16h7"/>',
  quote: '<path d="M7 7h4v4c0 3-1.5 5-4 6M15 7h4v4c0 3-1.5 5-4 6"/>',
  h: '<path d="M6 5v14M16 5v14M6 12h10"/>',
  undo: '<path d="M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10h-2"/>',
  redo: '<path d="M15 7l5 5-5 5M20 12H10a5 5 0 0 0 0 10h2"/>',
  x: '<path d="M7 7l10 10M17 7L7 17"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  send: '<path d="M5 12h12M12 6l6 6-6 6"/>',
  search: '<path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4"/>',
  clock: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 8v4l3 2"/>',
  smile: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM8.5 14c.9 1.2 2.1 1.8 3.5 1.8s2.6-.6 3.5-1.8M9 9.5h.01M15 9.5h.01"/>',
  hand: '<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11M11 10V5a1.5 1.5 0 0 1 3 0v5M14 10V6.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.5a5.5 5.5 0 0 1-4.4-2.2L4.4 15a1.5 1.5 0 0 1 2.3-1.9L8 14.5"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7"/>',
  cup: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c-.6.8-.6 1.7 0 2.5M12 3.5c-.6.8-.6 1.7 0 2.5"/>',
  ball: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM4.5 9.5c3 .5 5.5 2.5 6.5 10.3M19.5 9.5c-3 .5-5.5 2.5-6.5 10.3M8 4.9c1.6 2.6 6.4 2.6 8 0"/>',
  plane: '<path d="M10.5 13.5L4 11l1.5-1.5 7 1 4-4c.8-.8 2.2-.8 3 0s.8 2.2 0 3l-4 4 1 7L15 22l-2.5-6.5-3 3V21L8 22l-1-3-3-1 1.5-1.5h2.5z"/>',
  bulb: '<path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.9.8-1.5 1.8-1.5 3h-4c0-1.2-.6-2.2-1.5-3z"/>',
  heart: '<path d="M12 19.5s-7-4.3-7-9.5a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.2-7 9.5-7 9.5z"/>',
};
export const aqIcon = (name: string, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AQ_ICON[name] ?? ''}</svg>`;
// ---- end Stanza kit ----
export function createMentionInput(host: HTMLElement, opts: MentionInputOptions = {}): MentionInput {
  stanzaInjectCss();
  injectCss();
  const reduced = aqReduced();
  const people = opts.people ?? PEOPLE;
  const topics = opts.tags ?? TAGS;
  const maxRows = opts.maxRows ?? 6;
  const root = aqRoot('mmaqn', opts.dark, opts.width);
  if (opts.reserve) root.style.minHeight = `${opts.reserve}px`;
  const say = aqAnnouncer(root);
  const taId = aqId('mmaqn-ta'), popId = aqId('mmaqn-pop'), hintId = aqId('mmaqn-hint');

  const lab = aqEl('label', 'mmaqn__lab', { for: taId }, opts.label ?? 'Reply to the thread');
  const box = aqEl('div', 'mmaqn__box');
  const field = aqEl('div', 'mmaqn__field');
  const ta = aqEl('textarea', 'mmaq__ta', {
    id: taId, rows: '1', 'aria-autocomplete': 'list', 'aria-haspopup': 'listbox', 'aria-controls': popId, 'aria-describedby': hintId,
    placeholder: opts.placeholder ?? 'Write a reply', autocomplete: 'off',
  });
  field.appendChild(ta);
  const bd = aqBackdrop(ta, field);
  const bar = aqEl('div', 'mmaqn__bar');
  const hint = aqEl('span', 'mmaqn__hint', { id: hintId });
  hint.innerHTML = '<kbd>@</kbd> to mention someone, <kbd>#</kbd> for a topic';
  const send = aqEl('button', 'mmaqn__send', { type: 'button' });
  send.textContent = opts.submitLabel ?? 'Send';
  bar.append(hint, send);
  box.append(field, bar);
  const pop = aqEl('ul', 'mmaq__pop mmaqn__pop', { id: popId, role: 'listbox', 'aria-label': 'Suggestions' });
  pop.hidden = true;
  root.append(lab, box, pop);
  host.appendChild(root);

  // ---- tokens: mentions keep their place through edits ----
  type Tok = { start: number; end: number; id: string; name: string };
  let toks: Tok[] = [];
  let prevVal = '';
  let fresh: Tok | null = null;
  function track() {
    const a = prevVal, b = ta.value;
    if (a === b) return;
    let p = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) p++;
    let s = 0;
    while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
    const oldEnd = a.length - s, delta = b.length - a.length;
    toks = toks.flatMap((t) => {
      if (t.end <= p) return [t];
      if (t.start >= oldEnd) return [{ ...t, start: t.start + delta, end: t.end + delta }];
      return []; // edited inside: back to plain text
    });
    prevVal = b;
  }
  const value = (): MentionValue => {
    const text = ta.value;
    let markup = text;
    for (const t of [...toks].sort((x, y) => y.start - x.start)) markup = markup.slice(0, t.start) + `@[${t.name}](${t.id})` + markup.slice(t.end);
    const tags = [...new Set([...text.matchAll(/(^|[^\w#])#([\p{L}\p{N}_-]+)/gu)].map((m) => m[2]!))];
    return { text, markup, mentions: toks.map((t) => ({ ...t })), tags };
  };

  // ---- drawing: tokens, #topics and the query being typed ----
  let q: { at: number; kind: '@' | '#'; text: string } | null = null;
  function draw() {
    const v = ta.value;
    const cuts: { a: number; b: number; cls: string }[] = toks.map((t) => ({ a: t.start, b: t.end, cls: `tk${fresh === t ? ' is-new' : ''}` }));
    for (const m of v.matchAll(/(^|[^\w#])(#[\p{L}\p{N}_-]+)/gu)) {
      const a = m.index! + m[1]!.length;
      if (!cuts.some((c) => a < c.b && a + m[2]!.length > c.a)) cuts.push({ a, b: a + m[2]!.length, cls: 'tg' });
    }
    if (q && !pop.hidden) {
      const a = q.at, b = q.at + 1 + q.text.length;
      for (let k = cuts.length - 1; k >= 0; k--) if (cuts[k]!.cls === 'tg' && cuts[k]!.a === a) cuts.splice(k, 1);
      cuts.push({ a, b, cls: 'q' });
    }
    cuts.sort((x, y) => x.a - y.a);
    let h = '', last = 0;
    for (const c of cuts) {
      if (c.a < last) continue;
      h += aqEsc(v.slice(last, c.a)) + `<span class="${c.cls}">${aqEsc(v.slice(c.a, c.b))}</span>`;
      last = c.b;
    }
    bd.set(h + aqEsc(v.slice(last)));
    grow();
    send.disabled = !v.trim();
  }
  function grow() {
    const lh = 24, pad = 19;
    const h = Math.min(Math.max(bd.height(), lh + pad), lh * maxRows + pad);
    if (Math.abs(ta.offsetHeight - h) > 0.5) ta.style.height = `${h}px`;
    ta.style.overflowY = bd.height() > lh * maxRows + pad + 1 ? 'auto' : 'hidden';
  }

  // ---- the list: opens at the trigger character and stays there ----
  type Opt = { kind: '@'; p: MentionPerson } | { kind: '#'; t: string };
  let list: Opt[] = [], act = -1, anchorAt = -1;
  function detect() {
    const c = ta.selectionStart;
    if (c !== ta.selectionEnd) return null;
    const before = ta.value.slice(0, c);
    const m = /(^|[\s(])([@#])([^\s@#()]*(?: [^\s@#()]+)?)$/u.exec(before);
    if (!m) return null;
    const at = c - m[3]!.length - 1;
    if (toks.some((t) => at >= t.start && at < t.end)) return null;
    return { at, kind: m[2] as '@' | '#', text: m[3]! };
  }
  function score(name: string, s: string) {
    const n = name.toLowerCase();
    if (n.startsWith(s)) return 0;
    if (n.split(/[\s.-]+/).some((w) => w.startsWith(s))) return 1;
    return n.includes(s) ? 2 : -1;
  }
  function mark(text: string, s: string) {
    const i = s ? text.toLowerCase().indexOf(s) : -1;
    if (i < 0) return aqEsc(text);
    return `${aqEsc(text.slice(0, i))}<b>${aqEsc(text.slice(i, i + s.length))}</b>${aqEsc(text.slice(i + s.length))}`;
  }
  function suggest(force = false) {
    const d = detect();
    if (!d || (!force && document.activeElement !== ta && !autoplaying)) return close();
    const s = d.text.toLowerCase();
    if (d.kind === '@') {
      list = people
        .map((p) => ({ p, k: Math.min(...[score(p.name, s), p.handle ? score(p.handle, s) : -1].map((x) => (x < 0 ? 9 : x))) }))
        .filter((x) => x.k < 9)
        .sort((a, b) => a.k - b.k)
        .slice(0, 6)
        .map((x) => ({ kind: '@' as const, p: x.p }));
      // a space in the query only makes sense while someone still matches
      if (!list.length && s.includes(' ')) return close();
    } else {
      list = topics
        .filter((t) => score(t, s) >= 0)
        .sort((a, b) => score(a, s) - score(b, s))
        .slice(0, 6)
        .map((t) => ({ kind: '#' as const, t }));
      if (!list.length) return close();
    }
    q = d;
    pop.replaceChildren();
    list.forEach((o, i) => {
      const li = aqEl('li', 'mmaq__opt', { role: 'option', id: `${popId}-${i}`, 'aria-selected': 'false' });
      if (o.kind === '@') {
        const av = aqEl('span', 'mmaqn__av', { 'aria-hidden': 'true' }, initials(o.p.name));
        av.style.background = AV[hash(o.p.name) % AV.length]!;
        const who = aqEl('span', 'mmaqn__who');
        who.innerHTML = `${mark(o.p.name, s)}${o.p.handle ? `<span class="mmaqn__h">@${mark(o.p.handle, s)}</span>` : ''}`;
        li.append(av, who);
        if (o.p.role) li.appendChild(aqEl('span', 'mmaqn__role', {}, o.p.role));
      } else {
        li.append(aqEl('span', 'mmaqn__hash', { 'aria-hidden': 'true' }, '#'));
        const who = aqEl('span', 'mmaqn__who');
        who.innerHTML = mark(o.t, s);
        li.appendChild(who);
      }
      li.addEventListener('pointerdown', (e) => e.preventDefault());
      li.addEventListener('click', () => pick(i));
      li.addEventListener('pointermove', () => act !== i && setAct(i));
      pop.appendChild(li);
    });
    if (!list.length) pop.appendChild(aqEl('li', 'mmaqn__none', { role: 'option', 'aria-disabled': 'true' }, `No one matches “${d.text}”`));
    const opening = pop.hidden || anchorAt !== d.at;
    pop.hidden = false;
    ta.setAttribute('aria-expanded', 'true');
    if (opening) place(d.at);
    setAct(list.length ? 0 : -1);
    if (opening || list.length === 0) say(list.length ? `${list.length} ${d.kind === '@' ? (list.length === 1 ? 'person' : 'people') : list.length === 1 ? 'topic' : 'topics'}. Arrow keys to choose, Enter to pick.` : 'No matches');
    draw();
  }
  function place(at: number) {
    anchorAt = at;
    const c = aqCaret(ta, at), fb = aqBox(root, field);
    const pw = Math.min(290, root.clientWidth);
    pop.style.width = `${pw}px`;
    const x = aqClamp(fb.x + c.x - 12, 0, root.clientWidth - pw);
    const below = fb.y + c.y + c.h + 6;
    const ph = Math.min(274, pop.scrollHeight + 2);
    const roomBelow = (opts.reserve ? Math.max(root.clientHeight, opts.reserve) : root.clientHeight + 300) - below;
    const up = roomBelow < ph && fb.y + c.y - 6 > ph;
    pop.classList.toggle('is-up', up);
    pop.style.left = `${x}px`;
    pop.style.top = up ? `${fb.y + c.y - 6 - ph}px` : `${below}px`;
  }
  function setAct(i: number) {
    act = i;
    const items = [...pop.querySelectorAll<HTMLElement>('[role=option]:not([aria-disabled])')];
    items.forEach((el, n) => el.setAttribute('aria-selected', String(n === i)));
    const el = items[i];
    if (el) {
      ta.setAttribute('aria-activedescendant', el.id);
      const top = el.offsetTop, bottom = top + el.offsetHeight;
      if (top < pop.scrollTop) pop.scrollTop = top - 5;
      else if (bottom > pop.scrollTop + pop.clientHeight) pop.scrollTop = bottom - pop.clientHeight + 5;
    } else ta.removeAttribute('aria-activedescendant');
  }
  function close() {
    if (pop.hidden && !q) return;
    pop.hidden = true;
    q = null;
    anchorAt = -1;
    ta.setAttribute('aria-expanded', 'false');
    ta.removeAttribute('aria-activedescendant');
    draw();
  }
  function pick(i: number) {
    const o = list[i], d = q ?? detect();
    if (!o || !d) return;
    const end = d.at + 1 + d.text.length;
    const label = o.kind === '@' ? `@${o.p.name}` : `#${o.t}`;
    const space = ta.value[end] === ' ' ? '' : ' ';
    close();
    aqReplace(ta, d.at, end, label + space, d.at + label.length + space.length);
    if (o.kind === '@') {
      const t: Tok = { start: d.at, end: d.at + label.length, id: o.p.id, name: o.p.name };
      toks.push(t);
      toks.sort((x, y) => x.start - y.start);
      fresh = reduced ? null : t;
      window.setTimeout(() => fresh === t && ((fresh = null), draw()), 600);
      say(`Mentioned ${o.p.name}`);
    } else say(`Topic ${o.t} added`);
    draw();
    changed();
    if (!autoplaying) ta.focus();
  }
  const changed = () => opts.onChange?.(value());

  // ---- keys ----
  ta.addEventListener('keydown', (e) => {
    const open = !pop.hidden;
    const n = list.length;
    if (open && n && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      return setAct((act + (e.key === 'ArrowDown' ? 1 : -1) + n) % n);
    }
    if (open && n && (e.key === 'Enter' || e.key === 'Tab') && act >= 0) {
      e.preventDefault();
      return pick(act);
    }
    if (open && e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      return close();
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      return submit();
    }
    const a = ta.selectionStart, b = ta.selectionEnd;
    if (a === b && (e.key === 'Backspace' || e.key === 'Delete')) {
      // a whole token goes at once
      const t = toks.find((t) => (e.key === 'Backspace' ? a > t.start && a <= t.end : a >= t.start && a < t.end));
      if (t) {
        e.preventDefault();
        aqReplace(ta, t.start, t.end, '', t.start);
        say(`Removed ${t.name}`);
      }
    }
  });
  ta.addEventListener('input', () => {
    track();
    suggest();
    draw();
    changed();
  });
  const onSel = () => document.activeElement === ta && !pop.hidden && (detect()?.at !== anchorAt ? suggest() : null);
  document.addEventListener('selectionchange', onSel);
  ta.addEventListener('blur', () => window.setTimeout(() => document.activeElement !== ta && close(), 0));
  ta.addEventListener('click', () => suggest());
  send.addEventListener('click', () => submit());

  function submit() {
    const v = value();
    if (!v.text.trim()) return;
    close();
    opts.onSubmit?.(v);
    // the sent text lifts away, the field is ready again
    if (!reduced) {
      const ghost = bd.inner.cloneNode(true) as HTMLElement;
      ghost.classList.add('mmaqn__gone');
      bd.el.appendChild(ghost);
      ghost.animate([{ opacity: 1, transform: ghost.style.transform }, { opacity: 0, transform: `${ghost.style.transform} translateY(-14px)` }], { duration: 260, easing: 'ease-in' }).onfinish = () => ghost.remove();
    }
    clear();
    say('Sent');
  }
  function clear() {
    toks = [];
    ta.value = '';
    prevVal = '';
    draw();
    changed();
  }
  function setValue(text: string) {
    toks = [];
    let out = '';
    let last = 0;
    for (const m of text.matchAll(/@\[([^\]]+)\]\(([^)]+)\)/g)) {
      out += text.slice(last, m.index);
      const label = `@${m[1]}`;
      toks.push({ start: out.length, end: out.length + label.length, id: m[2]!, name: m[1]! });
      out += label;
      last = m.index! + m[0].length;
    }
    out += text.slice(last);
    ta.value = prevVal = out;
    draw();
  }

  let autoplaying = !!opts.autoplay;
  setValue(opts.value ?? '');
  requestAnimationFrame(() => (bd.sync(), draw()));

  // ---- showcase ----
  const T = aqTimers();
  const pickBy = (fn: (o: Opt) => boolean) => {
    const i = list.findIndex(fn);
    if (i < 0) return;
    setAct(i);
    aqPress(pop.querySelectorAll('[role=option]')[i]);
    T.at(260, () => pick(i));
  };
  const stopAuto = aqAutoplay(
    root,
    opts.autoplay,
    (n) => {
      T.clear();
      const step = n % 5;
      if (step === 0) {
        clear();
        ta.setSelectionRange(0, 0);
        aqType(ta, 'Looks good to me. @ay', T.at, 60);
      } else if (step === 1) {
        pickBy((o) => o.kind === '@' && o.p.handle === 'ayesha');
        T.at(700, () => aqType(ta, 'can you check the #des', T.at, 55));
      } else if (step === 2) {
        pickBy((o) => o.kind === '#' && o.t === 'design-review');
        T.at(700, () => aqType(ta, 'before Friday? @ma', T.at, 60));
      } else if (step === 3) {
        pickBy((o) => o.kind === '@' && o.p.handle === 'mateo');
      } else {
        aqPress(send);
        T.at(200, submit);
      }
    },
    () => (T.clear(), (autoplaying = false)),
  );

  return {
    get value() {
      return value();
    },
    setValue,
    clear,
    focus: () => ta.focus(),
    destroy() {
      stopAuto();
      T.clear();
      bd.destroy();
      document.removeEventListener('selectionchange', onSel);
      root.remove();
    },
  };
}


/** Recolor: Stanza components read --stanza-accent / --stanza-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--stanza-accent': accent, '--stanza-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#2a0f28';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#2a0f28' : '#ffffff';
}
