/*!
 * Autosize Textarea · Motionmart · Stanza pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A textarea that grows with what you write, smoothly: the frame eases to its new height and the row below
 * glides with it (transform only), up to a row limit after which it scrolls with soft edges. A ring fills
 * as you near the limit, counts down the last characters, and turns red past it, where the extra text is
 * marked in place so you can see what to cut. Characters are counted the way people see them (an emoji or
 * an accented letter is one). Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface AutosizeTextareaOptions {
  value?: string;
  label?: string;
  placeholder?: string;
  /** A line of help under the label. */
  hint?: string;
  /** Character limit. Default 280. 0 turns the ring off. */
  maxLength?: number;
  /** Remaining characters at which the count shows. Default 20. */
  warnAt?: number;
  /** Rows to start with. Default 2. */
  minRows?: number;
  /** Rows before it scrolls. Default 8. */
  maxRows?: number;
  /** Text of the submit button; leave empty for no button. Default "Post". */
  submitLabel?: string;
  onChange?: (text: string, count: number) => void;
  /** Ctrl/⌘ + Enter or the button. Not called while over the limit. */
  onSubmit?: (text: string) => void;
  width?: number;
  dark?: boolean;
  /** Showcase mode: writes, nears and passes the limit, then trims, every N ms until touched. */
  autoplay?: number | false;
}
export interface AutosizeTextarea {
  readonly value: string;
  /** Characters as people see them. */
  readonly count: number;
  setValue(text: string): void;
  focus(): void;
  destroy(): void;
}

const CSS = `
.mmaqt{width:500px}
.mmaqt .mmaqt__top{margin:0 2px 8px}
.mmaqt .mmaqt__lab{display:block;font-size:14px;font-weight:500}
.mmaqt .mmaqt__hint{display:block;margin-top:2px;font-size:12.5px;color:var(--mmaq-faint)}
.mmaqt .mmaqt__box{position:relative}
.mmaqt .mmaqt__frame{position:absolute;left:0;right:0;top:0;border-radius:12px;background:var(--mmaq-card);box-shadow:0 0 0 1px var(--mmaq-line2);transform-origin:50% 0;transition:box-shadow .15s;will-change:transform}
.mmaqt .mmaqt__box:focus-within .mmaqt__frame{box-shadow:0 0 0 1px var(--mmaq-a),inset 0 0 0 1px var(--mmaq-a)}
.mmaqt.is-over .mmaqt__box:focus-within .mmaqt__frame,.mmaqt.is-over .mmaqt__frame{box-shadow:0 0 0 1px var(--mmaq-bad),inset 0 0 0 1px var(--mmaq-bad)}
.mmaqt .mmaqt__clip{position:relative;overflow:hidden;border-radius:12px;will-change:transform}
.mmaqt .mmaqt__field{position:relative;will-change:transform}
.mmaqt .mmaq__ta,.mmaqt .mmaq__bdi{padding:12px 14px;font-size:15px;line-height:24px}
.mmaqt .mmaq__ta{overflow-y:hidden;scrollbar-width:thin}
.mmaqt .mmaqt__field.is-scroll .mmaq__ta{overflow-y:auto}
.mmaqt .mmaqt__field.is-scroll .mmaq__bd{mask-image:linear-gradient(#000 calc(100% - 22px),transparent)}
.mmaqt .mmaqt__field.is-scroll.is-down .mmaq__bd{mask-image:linear-gradient(transparent,#000 22px,#000 calc(100% - 22px),transparent)}
.mmaqt .mmaqt__field.is-scroll.is-end .mmaq__bd{mask-image:linear-gradient(transparent,#000 22px)}
.mmaqt .mmaq__bdi .x{background:var(--mmaq-badw);color:var(--mmaq-bad);border-radius:2px}
.mmaqt .mmaqt__row{display:flex;align-items:center;gap:12px;padding:10px 2px 0;will-change:transform}
.mmaqt .mmaqt__status{flex:1;min-width:0;font-size:12.5px;color:var(--mmaq-faint)}
.mmaqt.is-over .mmaqt__status{color:var(--mmaq-bad)}
.mmaqt .mmaqt__ring{position:relative;flex:none;display:grid;place-items:center;width:30px;height:30px}
.mmaqt .mmaqt__ring svg{position:absolute;inset:0;transform:rotate(-90deg);transition:transform .3s cubic-bezier(.2,.9,.3,1.4)}
.mmaqt .mmaqt__ring circle{fill:none;stroke-width:2.5}
.mmaqt .mmaqt__ring .bg{stroke:var(--mmaq-line2)}
.mmaqt .mmaqt__ring .fg{stroke:var(--mmaq-a);stroke-linecap:round;transition:stroke .2s}
.mmaqt.is-near .mmaqt__ring .fg{stroke:var(--mmaq-warn)}
.mmaqt.is-over .mmaqt__ring .fg{stroke:var(--mmaq-bad)}
.mmaqt.is-near .mmaqt__ring svg,.mmaqt.is-over .mmaqt__ring svg{transform:rotate(-90deg) scale(1.22)}
.mmaqt .mmaqt__n{position:relative;font:400 11.5px/1 var(--mmaq-num);font-variant-numeric:tabular-nums;color:var(--mmaq-warn);opacity:0;transform:scale(.6);transition:opacity .18s,transform .25s cubic-bezier(.2,.9,.3,1.4)}
.mmaqt.is-near .mmaqt__n,.mmaqt.is-over .mmaqt__n{opacity:1;transform:none}
.mmaqt.is-over .mmaqt__n{color:var(--mmaq-bad)}
.mmaqt .mmaqt__ring.is-bump{animation:mmaqt-bump .4s cubic-bezier(.36,.07,.19,.97)}
.mmaqt .mmaqt__go{flex:none;height:36px;padding:0 16px;border-radius:9px;background:var(--mmaq-a);color:var(--mmaq-ink);font-size:14px;font-weight:500;transition:opacity .15s,transform .12s}
.mmaqt .mmaqt__go:disabled{opacity:.35;cursor:default}
.mmaqt .mmaqt__go:not(:disabled):active,.mmaqt .mmaqt__go.is-press{transform:scale(.95)}
.mmaqt .mmaqt__div{width:1px;height:20px;background:var(--mmaq-line2)}
@keyframes mmaqt-bump{20%{transform:translateX(-3px)}40%{transform:translateX(3px)}60%{transform:translateX(-2px)}80%{transform:translateX(1px)}}
@media (prefers-reduced-motion:reduce){.mmaqt .mmaqt__ring svg,.mmaqt .mmaqt__n{transition:none}.mmaqt .mmaqt__ring.is-bump{animation:none}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmaqt-css')) return;
  const s = document.createElement('style');
  s.id = 'mmaqt-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
type Seg = { segment(s: string): Iterable<{ segment: string; index: number }> };
let SEG: Seg | null | undefined;
/** Splits text into the characters people see (grapheme clusters). */
export function graphemes(s: string): { segment: string; index: number }[] {
  if (SEG === undefined) {
    const S = (Intl as unknown as { Segmenter?: new (l?: string, o?: { granularity: string }) => Seg }).Segmenter;
    SEG = S ? new S(undefined, { granularity: 'grapheme' }) : null;
  }
  if (SEG) return [...SEG.segment(s)];
  let i = 0;
  return [...s].map((c) => ({ segment: c, index: (i += c.length) - c.length }));
}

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
export function createAutosizeTextarea(host: HTMLElement, opts: AutosizeTextareaOptions = {}): AutosizeTextarea {
  stanzaInjectCss();
  injectCss();
  const reduced = aqReduced();
  const max = opts.maxLength ?? 280, warnAt = opts.warnAt ?? 20;
  const minRows = Math.max(1, opts.minRows ?? 2), maxRows = Math.max(minRows, opts.maxRows ?? 8);
  const LH = 24, PAD = 24;
  const root = aqRoot('mmaqt', opts.dark, opts.width);
  const say = aqAnnouncer(root);
  const taId = aqId('mmaqt-ta'), stId = aqId('mmaqt-st'), hId = aqId('mmaqt-h');

  const top = aqEl('div', 'mmaqt__top');
  top.appendChild(aqEl('label', 'mmaqt__lab', { for: taId }, opts.label ?? 'Your review'));
  if (opts.hint !== '') top.appendChild(aqEl('span', 'mmaqt__hint', { id: hId }, opts.hint ?? 'What stood out, good or bad? Others read this before they book.'));
  const box = aqEl('div', 'mmaqt__box');
  const frame = aqEl('div', 'mmaqt__frame', { 'aria-hidden': 'true' });
  const field = aqEl('div', 'mmaqt__field');
  const ta = aqEl('textarea', 'mmaq__ta', { id: taId, rows: String(minRows), 'aria-describedby': `${opts.hint !== '' ? hId + ' ' : ''}${stId}`, placeholder: opts.placeholder ?? 'Write a few lines' });
  field.appendChild(ta);
  // the clip window grows with the frame, so a new line is revealed as the box arrives, never outside it
  const clip = aqEl('div', 'mmaqt__clip');
  clip.appendChild(field);
  box.append(frame, clip);
  const bd = aqBackdrop(ta, field);
  const row = aqEl('div', 'mmaqt__row');
  const status = aqEl('span', 'mmaqt__status', { id: stId });
  const ring = aqEl('span', 'mmaqt__ring', { 'aria-hidden': 'true' });
  const R = 12, C = 2 * Math.PI * R;
  ring.innerHTML = `<svg viewBox="0 0 30 30" width="30" height="30"><circle class="bg" cx="15" cy="15" r="${R}"/><circle class="fg" cx="15" cy="15" r="${R}" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${C.toFixed(2)}"/></svg>`;
  const num = aqEl('span', 'mmaqt__n');
  ring.appendChild(num);
  row.appendChild(status);
  if (max > 0) row.appendChild(ring);
  const go = aqEl('button', 'mmaqt__go', { type: 'button' }, opts.submitLabel ?? 'Post');
  if (opts.submitLabel !== '') {
    if (max > 0) row.appendChild(aqEl('span', 'mmaqt__div', { 'aria-hidden': 'true' }));
    row.appendChild(go);
  }
  root.append(top, box, row);
  host.appendChild(root);
  const fg = ring.querySelector<SVGCircleElement>('.fg')!;

  // ---- height: the frame eases from its old height to the new one (scaleY), the row below glides with it ----
  let shown = 0, measuring = false;
  function size() {
    const content = bd.height();
    const h = aqClamp(content, minRows * LH + PAD, maxRows * LH + PAD);
    const scroll = content > maxRows * LH + PAD + 1;
    field.classList.toggle('is-scroll', scroll);
    edges();
    if (Math.abs(h - shown) < 0.5) return;
    const old = shown;
    shown = h;
    ta.style.height = `${h}px`;
    frame.style.height = `${h}px`;
    bd.sync();
    if (!old || reduced || measuring) return;
    const ease = 'cubic-bezier(.2,.8,.2,1)', ms = 240;
    frame.animate([{ transform: `scaleY(${old / h})` }, { transform: 'none' }], { duration: ms, easing: ease });
    row.animate([{ transform: `translateY(${old - h}px)` }, { transform: 'none' }], { duration: ms, easing: ease });
    if (h > old) {
      // window up by the growth, content down by the same: the bottom edge travels, the text stays still
      clip.animate([{ transform: `translateY(${old - h}px)` }, { transform: 'none' }], { duration: ms, easing: ease });
      field.animate([{ transform: `translateY(${h - old}px)` }, { transform: 'none' }], { duration: ms, easing: ease });
    }
  }
  function edges() {
    const s = ta.scrollTop, end = ta.scrollHeight - ta.clientHeight - s < 2;
    field.classList.toggle('is-down', s > 2 && !end);
    field.classList.toggle('is-end', s > 2 && end);
  }
  ta.addEventListener('scroll', edges, { passive: true });

  // ---- counting and states ----
  let state: 'ok' | 'near' | 'over' = 'ok', lastSaid = '';
  function update(quiet = false) {
    const g = graphemes(ta.value), n = g.length;
    let h = aqEsc(ta.value);
    if (max > 0 && n > max) {
      const cut = g[max]!.index;
      h = `${aqEsc(ta.value.slice(0, cut))}<span class="x">${aqEsc(ta.value.slice(cut))}</span>`;
    }
    bd.set(h);
    size();
    if (max > 0) {
      const left = max - n;
      const ns: typeof state = left < 0 ? 'over' : left <= warnAt ? 'near' : 'ok';
      const p = Math.min(1, n / max);
      fg.style.strokeDashoffset = (C * (1 - p)).toFixed(2);
      num.textContent = left <= warnAt ? String(left) : '';
      if (ns !== state) {
        if (ns === 'over' && !reduced) ring.classList.remove('is-bump'), void ring.offsetWidth, ring.classList.add('is-bump');
        root.classList.toggle('is-near', ns === 'near');
        root.classList.toggle('is-over', ns === 'over');
        state = ns;
      }
      status.textContent =
        ns === 'over' ? `${(-left).toLocaleString()} ${-left === 1 ? 'character' : 'characters'} over the limit` : n ? `${left.toLocaleString()} ${left === 1 ? 'character' : 'characters'} left` : `Up to ${max.toLocaleString()} characters`;
      // announce only at the moments that matter, not on every key
      const say1 = ns === 'over' ? 'over' : ns === 'near' ? (left === warnAt || left === 10 || left === 0 ? `left${left}` : '') : 'ok';
      if (say1 && say1 !== lastSaid && !quiet) {
        if (say1 !== 'ok' || lastSaid) say(ns === 'over' ? 'Over the character limit' : ns === 'near' ? `${left} characters left` : 'Within the limit');
        lastSaid = say1;
      }
    } else status.textContent = `${n.toLocaleString()} ${n === 1 ? 'character' : 'characters'}`;
    go.disabled = !ta.value.trim() || state === 'over';
    ta.setAttribute('aria-invalid', String(state === 'over'));
    if (!quiet) opts.onChange?.(ta.value, n);
  }
  ta.addEventListener('input', () => update());
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) e.preventDefault(), submit();
  });
  go.addEventListener('click', () => submit());
  function submit() {
    if (go.disabled) return say(state === 'over' ? 'Shorten the text to post it' : 'Write something first');
    opts.onSubmit?.(ta.value);
    ta.value = '';
    update();
    say('Posted');
  }

  ta.value = opts.value ?? '';
  shown = 0;
  update(true);
  requestAnimationFrame(() => (bd.sync(), update(true)));

  // ---- showcase: write, grow, near the limit, pass it, trim back ----
  const T = aqTimers();
  const LINES = [
    'Stayed three nights in the garden room. A calm side street ten minutes on foot from the old harbour, and the owners left fresh bread at the door each morning.',
    ' The shower took a while to warm up, but the bed was the best we slept in all trip.',
    ' Would book again for a longer stay in spring, maybe with friends next time.',
  ];
  const hold = opts.autoplay ? aqHold(root) : () => {};
  // showcase only: lay the field out at its tallest (every demo line typed) once before the first paint and keep the
  // item that tall, so the demo never changes the page height; again when the width changes
  function reserve() {
    if (!opts.autoplay) return;
    const keep = ta.value;
    root.style.minHeight = '';
    measuring = true;
    ta.value = LINES.join('');
    update(true);
    const h = root.offsetHeight;
    ta.value = keep;
    update(true);
    measuring = false;
    root.style.minHeight = `${h}px`;
  }
  reserve();
  let reservedW = root.offsetWidth;
  const reserveRo = opts.autoplay && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => root.offsetWidth !== reservedW && ((reservedW = root.offsetWidth), reserve())) : null;
  reserveRo?.observe(root);
  const stopAuto = aqAutoplay(
    root,
    opts.autoplay,
    (n) => {
      T.clear();
      const step = n % 5;
      const type = (s: string, ms = 18) => {
        ta.setSelectionRange(ta.value.length, ta.value.length);
        aqType(ta, s, T.at, ms, hold);
      };
      if (step === 0) {
        ta.value = '';
        update(true);
        type(LINES[0]!, 14);
      } else if (step === 1) type(LINES[1]!, 22);
      else if (step === 2) type(LINES[2]!, 26);
      else if (step === 3) {
        // trim the last sentence back off, a few characters at a time
        const goal = ta.value.length - LINES[2]!.length;
        const steps = Math.ceil((ta.value.length - goal) / 3);
        for (let k = 1; k <= steps; k++)
          T.at(26 * k, () => {
            const to = Math.max(goal, ta.value.length - 3);
            aqReplace(ta, to, ta.value.length, '');
          });
      } else {
        aqPress(go);
        T.at(200, () => {
          if (go.disabled) return;
          ta.value = '';
          update();
        });
      }
    },
    () => T.clear(),
  );

  return {
    get value() {
      return ta.value;
    },
    get count() {
      return graphemes(ta.value).length;
    },
    setValue(t: string) {
      ta.value = t;
      update(true);
    },
    focus: () => ta.focus(),
    destroy() {
      stopAuto();
      T.clear();
      bd.destroy();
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
