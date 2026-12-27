/*!
 * Rich Text Editor · Motionmart · Stanza pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A contenteditable editor with a fixed toolbar and a floating toolbar that glides to every selection on a
 * spring instead of jumping. Headings, bold, italic, strikethrough, inline code, lists, quotes and links, with
 * Markdown shortcuts (type "## " or "- ") and the usual keyboard shortcuts. Paste is cleaned, and the HTML tab
 * shows the clean HTML the editor gives you: only semantic tags, no styles, safe links. Framework-free: the
 * React, Vue and HTML exports all wrap this one file.
 */

export interface RichTextEditorOptions {
  /** Starting HTML (cleaned on load). */
  value?: string;
  /** Accessible name of the editing area. Default "Document". */
  label?: string;
  placeholder?: string;
  /** Called with clean HTML after every change. */
  onChange?: (html: string) => void;
  /** Show the HTML tab with the clean output. Default true. */
  output?: boolean;
  /** Minimum height of the editing area in px. Default 220. */
  minHeight?: number;
  width?: number;
  dark?: boolean;
  /** Showcase mode: selects, formats, links and types on its own every N ms until the visitor touches it. */
  autoplay?: number | false;
}
export interface RichTextEditor {
  /** Clean HTML of the current content. */
  readonly html: string;
  /** Plain text of the current content. */
  readonly text: string;
  setHtml(html: string): void;
  focus(): void;
  destroy(): void;
}

const CSS = `
.mmaqr{width:640px;border-radius:14px;background:var(--mmaq-card);box-shadow:0 0 0 1px var(--mmaq-line2),var(--mmaq-lift)}
.mmaqr .mmaqr__bar{display:flex;align-items:center;gap:8px;padding:6px 6px 6px 8px;border-bottom:1px solid var(--mmaq-line)}
.mmaqr .mmaqr__tools{display:flex;align-items:center;gap:2px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;mask-image:linear-gradient(90deg,#000 calc(100% - 18px),transparent)}
.mmaqr .mmaqr__tools::-webkit-scrollbar{display:none}
.mmaqr .mmaqr__tools .mmaq__tb{flex:none}
.mmaqr .mmaqr__hx{font:500 13px/1 var(--mmaq-num);letter-spacing:.01em}
.mmaqr .mmaqr__tabs{display:flex;flex:none;padding:3px;border-radius:9px;background:var(--mmaq-well)}
.mmaqr .mmaqr__tab{height:26px;padding:0 11px;border-radius:6px;font-size:13px;color:var(--mmaq-soft);transition:background-color .15s,color .15s}
.mmaqr .mmaqr__tab[aria-selected=true]{background:var(--mmaq-card);color:var(--mmaq-tx);box-shadow:0 0 0 1px var(--mmaq-line),0 1px 2px rgb(0 0 0/.2)}
.mmaqr .mmaqr__body{position:relative}
.mmaqr .mmaqr__ed{min-height:var(--mmaqr-min,220px);padding:18px 22px 20px;outline:0;font-size:15px;line-height:1.6;color:var(--mmaq-tx);overflow-wrap:anywhere;caret-color:var(--mmaq-a)}
.mmaqr .mmaqr__ed>*:first-child{margin-top:0}
.mmaqr .mmaqr__ed p{margin:0 0 .7em}
.mmaqr .mmaqr__ed h2{margin:.9em 0 .4em;font-size:22px;line-height:1.25;font-weight:500;letter-spacing:-.01em}
.mmaqr .mmaqr__ed h3{margin:.9em 0 .35em;font-size:17px;line-height:1.3;font-weight:500}
.mmaqr .mmaqr__ed ul,.mmaqr .mmaqr__ed ol{margin:0 0 .8em;padding-left:1.4em}
.mmaqr .mmaqr__ed li{margin:.15em 0;padding-left:.2em}
.mmaqr .mmaqr__ed li::marker{color:var(--mmaq-at)}
.mmaqr .mmaqr__ed blockquote{position:relative;margin:0 0 .8em;padding:2px 0 2px 26px;color:var(--mmaq-soft);font-size:16px}
.mmaqr .mmaqr__ed blockquote::before{content:"\\201C";position:absolute;left:0;top:-6px;font:400 34px/1 Georgia,serif;color:var(--mmaq-at)}
.mmaqr .mmaqr__ed strong,.mmaqr .mmaqr__ed b{font-weight:600}
.mmaqr .mmaqr__ed code{padding:1px 5px;border-radius:5px;background:var(--mmaq-well);box-shadow:0 0 0 1px var(--mmaq-line);font:13px/1.4 var(--mmaq-mono)}
.mmaqr .mmaqr__ed a{color:var(--mmaq-at);text-decoration:underline;text-decoration-color:color-mix(in srgb,var(--mmaq-a) 55%,transparent);text-underline-offset:3px}
.mmaqr .mmaqr__ed .is-born{animation:mmaqr-born .5s cubic-bezier(.2,.8,.2,1)}
.mmaqr .mmaqr__ph{position:absolute;left:22px;top:18px;font-size:15px;line-height:1.6;color:var(--mmaq-faint);pointer-events:none}
.mmaqr .mmaqr__fake{position:absolute;inset:0;pointer-events:none;z-index:2}
.mmaqr .mmaqr__fake i{position:absolute;left:0;top:0;border-radius:3px;background:var(--mmaq-aw)}
.mmaqr .mmaqr__fake b{position:absolute;left:0;top:0;width:2px;border-radius:1px;background:var(--mmaq-a);animation:mmaqr-caret 1s steps(1) infinite}
.mmaqr .mmaqr__bub{position:absolute;left:0;top:0;z-index:6;display:flex;align-items:center;gap:1px;padding:4px;border-radius:11px;background:var(--mmaq-card);
box-shadow:0 0 0 1px var(--mmaq-line2),var(--mmaq-lift);opacity:0;pointer-events:none;will-change:transform}
.mmaqr .mmaqr__bub.is-on{opacity:1;pointer-events:auto;transition:opacity .12s}
.mmaqr .mmaqr__bub.is-off{transition:opacity .16s}
.mmaqr .mmaqr__bub .mmaq__tb{min-width:30px;height:30px}
.mmaqr .mmaqr__lf{display:flex;align-items:center;gap:4px}
.mmaqr .mmaqr__lf input{width:220px;height:30px;padding:0 10px;border:0;border-radius:7px;outline:0;background:var(--mmaq-well);color:var(--mmaq-tx);font:inherit;font-size:13px}
.mmaqr .mmaqr__lf input:focus{box-shadow:0 0 0 1px var(--mmaq-a)}
.mmaqr .mmaqr__out{position:relative;margin:0;min-height:var(--mmaqr-min,220px);padding:16px 20px 18px;overflow:auto;font:12.5px/1.65 var(--mmaq-mono);color:var(--mmaq-tx);white-space:pre-wrap;overflow-wrap:anywhere;tab-size:2}
.mmaqr .mmaqr__out .t{color:var(--mmaq-at)}
.mmaqr .mmaqr__out .p{color:var(--mmaq-faint)}
.mmaqr .mmaqr__out .n{color:var(--mmaq-soft)}
.mmaqr .mmaqr__out .v{color:var(--mmaq-warn)}
.mmaqr .mmaqr__copy{position:absolute;right:12px;top:10px;display:flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:7px;background:var(--mmaq-well);
box-shadow:0 0 0 1px var(--mmaq-line);font:13px/1 var(--mm-font-body,system-ui,sans-serif);color:var(--mmaq-soft)}
.mmaqr .mmaqr__copy:hover{color:var(--mmaq-tx)}
.mmaqr .mmaqr__pane{animation:mmaqr-in .2s ease-out}
.mmaqr .mmaqr__foot{display:flex;align-items:center;gap:14px;padding:9px 14px 10px 22px;border-top:1px solid var(--mmaq-line);font-size:12.5px;color:var(--mmaq-faint)}
.mmaqr .mmaqr__foot .mmaqr__num{font:300 13px/1 var(--mmaq-num);font-variant-numeric:tabular-nums;color:var(--mmaq-soft)}
.mmaqr .mmaqr__hint{margin-left:auto;text-align:right}
.mmaqr .mmaqr__hint kbd{padding:1px 5px;border-radius:4px;background:var(--mmaq-well);box-shadow:0 0 0 1px var(--mmaq-line);font:11.5px/1.4 var(--mmaq-mono);color:var(--mmaq-soft)}
@container (max-width:520px){.mmaqr .mmaqr__hint{display:none}}
.mmaqr{container-type:inline-size}
@media (max-width:520px){.mmaqr .mmaqr__ed{padding:16px 16px 18px}.mmaqr .mmaqr__ph{left:16px;top:16px}.mmaqr .mmaqr__lf input{width:160px}}
@keyframes mmaqr-caret{50%{opacity:0}}
@keyframes mmaqr-in{from{opacity:0}}
@keyframes mmaqr-born{from{background:var(--mmaq-aw)}}
@media (prefers-reduced-motion:reduce){.mmaqr .mmaqr__pane,.mmaqr .mmaqr__ed .is-born{animation:none}.mmaqr .mmaqr__fake b{animation:none}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmaqr-css')) return;
  const s = document.createElement('style');
  s.id = 'mmaqr-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const DEFAULT_HTML =
  '<h2>Release notes for the spring update</h2><p>Exports are much faster now, and the editor finally has a <em>dark theme</em>. Shared folders keep their order when you move them.</p>' +
  '<ul><li>Faster PDF export for long documents</li><li>Keyboard shortcuts for every toolbar action</li><li>Comments stay attached when text moves</li></ul><p>Read the full changelog for every fix in this release.</p>';

// ---- clean HTML: semantic tags only, no styles or classes, safe links ----
const BLOCKS: Record<string, string> = { P: 'p', DIV: 'p', H1: 'h2', H2: 'h2', H3: 'h3', H4: 'h3', H5: 'h3', H6: 'h3', BLOCKQUOTE: 'blockquote', UL: 'ul', OL: 'ol', LI: 'li', PRE: 'p' };
const INLINES: Record<string, string> = { STRONG: 'strong', B: 'strong', EM: 'em', I: 'em', S: 's', STRIKE: 's', DEL: 's', CODE: 'code', A: 'a' };
const DROP = new Set(['SCRIPT', 'STYLE', 'META', 'LINK', 'TITLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG', 'IMG', 'VIDEO', 'AUDIO', 'TEMPLATE', 'NOSCRIPT', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA']);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ /g, ' ');
/** Only http(s), mailto, tel and relative links survive. */
export function safeHref(h: string | null | undefined) {
  const v = (h ?? '').trim();
  if (!v) return '';
  if (/^(https?:|mailto:|tel:)/i.test(v) || /^[/#?]/.test(v)) return v;
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return '';
  return /^[\w-]+(\.[\w-]+)+/.test(v) ? `https://${v}` : v;
}
function inlineTag(el: Element) {
  const t = el.tagName;
  const st = (el as HTMLElement).style;
  // Google Docs wraps a whole paste in <b style="font-weight:normal">
  if (t === 'B' && st && /normal|400/.test(st.fontWeight)) return '';
  if (INLINES[t]) return INLINES[t]!;
  if (t === 'SPAN' && st) {
    if (/bold|[6-9]00/.test(st.fontWeight)) return 'strong';
    if (st.fontStyle === 'italic') return 'em';
    if (/line-through/.test(st.textDecoration || st.textDecorationLine || '')) return 's';
  }
  return '';
}
function serInline(n: Node): string {
  if (n.nodeType === 3) return esc(n.nodeValue ?? '');
  if (n.nodeType !== 1) return '';
  const el = n as Element;
  if (DROP.has(el.tagName)) return '';
  if (el.tagName === 'BR') return '<br>';
  const inner = [...el.childNodes].map((c) => (c.nodeType === 1 && BLOCKS[(c as Element).tagName] && !/^(UL|OL)$/.test((c as Element).tagName) ? serInline(c) + ' ' : c.nodeType === 1 && /^(UL|OL)$/.test((c as Element).tagName) ? serBlock(c as Element, 1) : serInline(c))).join('');
  const t = inlineTag(el);
  if (!t) return inner;
  if (!inner.replace(/<br>/g, '').trim()) return inner;
  if (t === 'a') {
    const href = safeHref(el.getAttribute('href'));
    return href ? `<a href="${esc(href).replace(/"/g, '&quot;')}">${inner}</a>` : inner;
  }
  return `<${t}>${inner}</${t}>`;
}
function serBlock(el: Element, depth = 0): string {
  const pad = '  '.repeat(depth);
  const t = BLOCKS[el.tagName]!;
  if (t === 'ul' || t === 'ol') {
    const items = [...el.children].filter((c) => c.tagName === 'LI' || BLOCKS[c.tagName] === 'ul' || BLOCKS[c.tagName] === 'ol');
    const body = items.map((li) => (li.tagName === 'LI' ? `${pad}  <li>${tidy(serInline(li))}</li>` : serBlock(li, depth + 1))).filter((s) => !/<li><\/li>$/.test(s));
    return body.length ? `${depth ? '\n' : ''}${pad}<${t}>\n${body.join('\n')}\n${pad}</${t}>${depth ? '\n' + '  '.repeat(depth) : ''}` : '';
  }
  const inner = tidy(serInline(el));
  return inner ? `${pad}<${t}>${inner}</${t}>` : '';
}
const tidy = (s: string) => s.replace(/(<br>)+$/, '').replace(/^\s+|\s+$/g, '').replace(/ {2,}/g, ' ');
/** Clean HTML for a container's children (stray inline content becomes paragraphs). */
export function cleanHtml(container: Node): string {
  const out: string[] = [];
  let run: Node[] = [];
  const flush = () => {
    const s = tidy(run.map(serInline).join(''));
    if (s) out.push(`<p>${s}</p>`);
    run = [];
  };
  for (const c of [...container.childNodes]) {
    if (c.nodeType === 1 && BLOCKS[(c as Element).tagName]) {
      flush();
      const el = c as Element;
      // a div that only wraps blocks (pasted pages) is opened up
      if (el.tagName === 'DIV' && [...el.children].some((k) => BLOCKS[k.tagName])) {
        const s = cleanHtml(el);
        if (s) out.push(s);
      } else {
        const s = serBlock(el);
        if (s) out.push(s);
      }
    } else if (c.nodeType === 1 && DROP.has((c as Element).tagName)) continue;
    else run.push(c);
  }
  flush();
  return out.join('\n');
}
function colorHtml(src: string) {
  return src
    .split(/(<[^>]+>)/)
    .map((part) => {
      const m = /^<(\/?)([a-z0-9]+)((?:\s+[a-z-]+="[^"]*")*)\s*(\/?)>$/.exec(part);
      if (!m) return esc(part.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')).replace(/&amp;(lt|gt|amp|quot);/g, '<span class="n">&amp;$1;</span>');
      const attrs = m[3]!.replace(/\s+([a-z-]+)="([^"]*)"/g, (_x, n: string, v: string) => ` <span class="n">${n}</span><span class="p">="</span><span class="v">${v}</span><span class="p">"</span>`);
      return `<span class="p">&lt;${m[1]}</span><span class="t">${m[2]}</span>${attrs}<span class="p">${m[4]}&gt;</span>`;
    })
    .join('');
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
export function createRichTextEditor(host: HTMLElement, opts: RichTextEditorOptions = {}): RichTextEditor {
  stanzaInjectCss();
  injectCss();
  const reduced = aqReduced();
  const root = aqRoot('mmaqr', opts.dark, opts.width);
  root.style.setProperty('--mmaqr-min', `${opts.minHeight ?? 220}px`);
  const say = aqAnnouncer(root);
  const edId = aqId('mmaqr-ed'), outId = aqId('mmaqr-out');
  const showOut = opts.output !== false;

  // ---- toolbar ----
  const bar = aqEl('div', 'mmaqr__bar');
  const tools = aqEl('div', 'mmaqr__tools', { role: 'toolbar', 'aria-label': 'Formatting', 'aria-controls': edId });
  type Cmd = 'h2' | 'h3' | 'bold' | 'italic' | 'strike' | 'code' | 'ul' | 'ol' | 'quote' | 'link' | 'undo' | 'redo';
  const TOOLS: (Cmd | '|')[] = ['h2', 'h3', '|', 'bold', 'italic', 'strike', 'code', '|', 'ul', 'ol', 'quote', '|', 'link', '|', 'undo', 'redo'];
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const mod = isMac ? '⌘' : 'Ctrl+';
  const NAMES: Record<Cmd, string> = {
    h2: `Heading (${mod}Alt+2)`, h3: `Subheading (${mod}Alt+3)`, bold: `Bold (${mod}B)`, italic: `Italic (${mod}I)`, strike: `Strikethrough (${mod}Shift+X)`, code: `Inline code (${mod}E)`,
    ul: `Bulleted list (${mod}Shift+8)`, ol: `Numbered list (${mod}Shift+7)`, quote: 'Quote', link: `Link (${mod}K)`, undo: `Undo (${mod}Z)`, redo: `Redo (${mod}Shift+Z)`,
  };
  const ICON: Record<Cmd, string> = { h2: '', h3: '', bold: 'bold', italic: 'italic', strike: 'strike', code: 'code', ul: 'ul', ol: 'ol', quote: 'quote', link: 'link', undo: 'undo', redo: 'redo' };
  const btns = new Map<Cmd, HTMLButtonElement[]>();
  function tb(c: Cmd, into: HTMLElement) {
    const b = aqEl('button', 'mmaq__tb', { type: 'button', 'aria-label': NAMES[c].replace(/ \(.*\)$/, ''), title: NAMES[c], tabindex: '-1' });
    if (c !== 'undo' && c !== 'redo') b.setAttribute('aria-pressed', 'false');
    if (c === 'h2' || c === 'h3') b.innerHTML = `<span class="mmaqr__hx" aria-hidden="true">${c.toUpperCase()}</span>`;
    else b.innerHTML = aqIcon(ICON[c]);
    b.addEventListener('pointerdown', (e) => e.preventDefault()); // keep the editor's selection
    b.addEventListener('click', () => run(c));
    into.appendChild(b);
    btns.set(c, [...(btns.get(c) ?? []), b]);
    return b;
  }
  for (const c of TOOLS) c === '|' ? tools.appendChild(aqEl('span', 'mmaq__sep', { 'aria-hidden': 'true' })) : tb(c, tools);
  const toolBtns = () => [...tools.querySelectorAll<HTMLButtonElement>('button')];
  toolBtns()[0]!.tabIndex = 0;
  tools.addEventListener('keydown', (e) => {
    const all = toolBtns(), i = all.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const go = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? all.length - 1 : -2;
    if (go === -2) return;
    e.preventDefault();
    const n = (go + all.length) % all.length;
    all.forEach((b, k) => (b.tabIndex = k === n ? 0 : -1));
    all[n]!.focus();
  });
  bar.appendChild(tools);
  let tab: 'write' | 'html' = 'write';
  const tabs = aqEl('div', 'mmaqr__tabs', { role: 'tablist', 'aria-label': 'View' });
  const tWrite = aqEl('button', 'mmaqr__tab', { type: 'button', role: 'tab', 'aria-selected': 'true', 'aria-controls': edId }, 'Write');
  const tHtml = aqEl('button', 'mmaqr__tab', { type: 'button', role: 'tab', 'aria-selected': 'false', 'aria-controls': outId, tabindex: '-1' }, 'HTML');
  tabs.append(tWrite, tHtml);
  if (showOut) bar.appendChild(tabs);

  // ---- editing area, floating toolbar, output ----
  const body = aqEl('div', 'mmaqr__body');
  const ed = aqEl('div', 'mmaqr__ed mmaqr__pane', { id: edId, contenteditable: 'true', role: 'textbox', 'aria-multiline': 'true', 'aria-label': opts.label ?? 'Document', spellcheck: 'true' });
  const ph = aqEl('div', 'mmaqr__ph', { 'aria-hidden': 'true' }, opts.placeholder ?? 'Start writing, or type ## for a heading');
  const fake = aqEl('div', 'mmaqr__fake', { 'aria-hidden': 'true' });
  const out = aqEl('pre', 'mmaqr__out mmaqr__pane', { id: outId, role: 'tabpanel', 'aria-label': 'Clean HTML', tabindex: '0' });
  out.hidden = true;
  const code = aqEl('code');
  const copy = aqEl('button', 'mmaqr__copy', { type: 'button' });
  const copyLabel = (done: boolean) => (copy.innerHTML = `${aqIcon(done ? 'check' : 'code', 15)}<span>${done ? 'Copied' : 'Copy HTML'}</span>`);
  copyLabel(false);
  out.append(code, copy);
  body.append(ed, ph, fake, out);

  const bub = aqEl('div', 'mmaqr__bub is-off', { role: 'toolbar', 'aria-label': 'Format selection' });
  const bubTools = aqEl('div', 'mmaqr__lf');
  (['bold', 'italic', 'strike', 'code', 'link', 'h2'] as Cmd[]).forEach((c) => tb(c, bubTools).setAttribute('tabindex', '0'));
  const lform = aqEl('form', 'mmaqr__lf');
  lform.hidden = true;
  const linput = aqEl('input', '', { type: 'url', 'aria-label': 'Link address', placeholder: 'Paste or type a link', autocomplete: 'off', spellcheck: 'false' });
  const lok = aqEl('button', 'mmaq__tb', { type: 'submit', 'aria-label': 'Apply link', title: 'Apply link' });
  lok.innerHTML = aqIcon('check');
  const lrm = aqEl('button', 'mmaq__tb', { type: 'button', 'aria-label': 'Remove link', title: 'Remove link' });
  lrm.innerHTML = aqIcon('x');
  lform.append(linput, lok, lrm);
  bub.append(bubTools, lform);

  const foot = aqEl('div', 'mmaqr__foot');
  const words = aqEl('span', 'mmaqr__wc');
  const read = aqEl('span');
  const hint = aqEl('span', 'mmaqr__hint');
  hint.innerHTML = 'Type <kbd>##</kbd> for a heading, <kbd>-</kbd> for a list';
  foot.append(words, read, hint);
  root.append(bar, body, bub, foot);
  host.appendChild(root);
  try {
    document.execCommand('defaultParagraphSeparator', false, 'p');
  } catch {
    /* older engines */
  }

  function setHtml(h: string) {
    const t = document.createElement('template');
    t.innerHTML = h;
    ed.innerHTML = cleanHtml(t.content) || '<p><br></p>';
    changed(true);
  }
  // ---- state: counts, placeholder, toolbar states ----
  let lastHtml = '';
  function changed(quiet = false) {
    const text = ed.innerText.replace(/​/g, '');
    const empty = !text.trim() && !ed.querySelector('li,blockquote,h2,h3');
    ph.hidden = !empty;
    let n = 0;
    const Seg = (Intl as unknown as { Segmenter?: new (l?: string, o?: { granularity: string }) => { segment(s: string): Iterable<{ isWordLike?: boolean }> } }).Segmenter;
    if (Seg) for (const s of new Seg(undefined, { granularity: 'word' }).segment(text)) n += s.isWordLike ? 1 : 0;
    else n = (text.match(/\S+/g) ?? []).length;
    words.innerHTML = `<span class="mmaqr__num">${n.toLocaleString()}</span> ${n === 1 ? 'word' : 'words'}`;
    // 238 words a minute: average silent reading speed for non-fiction (Brysbaert, 2019)
    read.innerHTML = `<span class="mmaqr__num">${Math.max(1, Math.round(n / 238))}</span> min read`;
    const h = cleanHtml(ed);
    if (!out.hidden) code.innerHTML = colorHtml(h);
    if (h !== lastHtml) {
      lastHtml = h;
      if (!quiet) opts.onChange?.(h);
    }
  }
  const within = (n: Node | null) => !!n && (n === ed || ed.contains(n));
  const up = (n: Node | null, sel: string) => {
    const el = n && (n.nodeType === 1 ? (n as Element) : n.parentElement);
    const hit = el?.closest(sel);
    return hit && ed.contains(hit) ? hit : null;
  };
  function block(n: Node | null) {
    return up(n, 'p,h2,h3,li,blockquote,div:not(.mmaqr__ed)') as HTMLElement | null;
  }
  function states(anchor: Node | null) {
    const on: Partial<Record<Cmd, boolean>> = {
      bold: !!up(anchor, 'strong,b'), italic: !!up(anchor, 'em,i'), strike: !!up(anchor, 's,strike,del'), code: !!up(anchor, 'code'), link: !!up(anchor, 'a'),
      h2: !!up(anchor, 'h2'), h3: !!up(anchor, 'h3'), ul: !!up(anchor, 'ul'), ol: !!up(anchor, 'ol'), quote: !!up(anchor, 'blockquote'),
    };
    for (const [c, list] of btns) if (c !== 'undo' && c !== 'redo') list.forEach((b) => b.setAttribute('aria-pressed', String(!!on[c])));
  }

  // ---- commands ----
  let saved: Range | null = null;
  const sel = () => window.getSelection();
  function rangeIn() {
    const s = sel();
    if (!s || !s.rangeCount) return null;
    const r = s.getRangeAt(0);
    return within(r.commonAncestorContainer) ? r : null;
  }
  function restore() {
    if (!saved) return;
    ed.focus({ preventScroll: true });
    const s = sel()!;
    s.removeAllRanges();
    s.addRange(saved);
  }
  const ex = (c: string, v?: string) => {
    try {
      document.execCommand(c, false, v);
    } catch {
      /* ignore */
    }
  };
  function toggleBlock(tag: 'h2' | 'h3' | 'blockquote') {
    const r = rangeIn();
    const inside = r && up(r.startContainer, tag);
    ex('formatBlock', inside ? '<p>' : `<${tag}>`);
  }
  function toggleCode() {
    const r = rangeIn();
    if (!r) return;
    const c = up(r.startContainer, 'code');
    if (c) {
      const rr = document.createRange();
      rr.selectNode(c);
      const s = sel()!;
      s.removeAllRanges();
      s.addRange(rr);
      ex('insertHTML', esc(c.textContent ?? ''));
      return;
    }
    if (r.collapsed) return say('Select text to mark it as code.');
    ex('insertHTML', `<code>${esc(r.toString())}</code>`);
  }
  function run(c: Cmd) {
    if (c === 'link') return openLink();
    if (!rangeIn()) ed.focus({ preventScroll: true });
    const label = NAMES[c].replace(/ \(.*\)$/, '');
    if (c === 'bold') ex('bold');
    else if (c === 'italic') ex('italic');
    else if (c === 'strike') ex('strikeThrough');
    else if (c === 'code') toggleCode();
    else if (c === 'h2' || c === 'h3') toggleBlock(c);
    else if (c === 'quote') toggleBlock('blockquote');
    else if (c === 'ul') ex('insertUnorderedList');
    else if (c === 'ol') ex('insertOrderedList');
    else if (c === 'undo') ex('undo');
    else if (c === 'redo') ex('redo');
    changed();
    const r = rangeIn();
    states(r ? r.startContainer : null);
    const on = btns.get(c)?.[0]?.getAttribute('aria-pressed');
    say(on === null || on === undefined ? label : `${label} ${on === 'true' ? 'on' : 'off'}`);
    place();
  }
  function openLink() {
    const r = rangeIn();
    if (!r) return say('Select text to add a link.');
    const a = up(r.startContainer, 'a') as HTMLAnchorElement | null;
    if (r.collapsed && !a) return say('Select text to add a link.');
    if (a && r.collapsed) {
      r.selectNodeContents(a);
      const s = sel()!;
      s.removeAllRanges();
      s.addRange(r);
    }
    saved = r.cloneRange();
    bubTools.hidden = true;
    lform.hidden = false;
    lrm.hidden = !a;
    linput.value = a?.getAttribute('href') ?? '';
    show(true);
    place(true);
    linput.focus();
    linput.select();
  }
  function closeLink(back: boolean) {
    if (lform.hidden) return;
    lform.hidden = true;
    bubTools.hidden = false;
    if (back) restore();
    place(true);
  }
  lform.addEventListener('submit', (e) => {
    e.preventDefault();
    const href = safeHref(linput.value);
    restore();
    if (!href) ex('unlink');
    else {
      ex('createLink', href);
      say(`Linked to ${href}`);
    }
    closeLink(false);
    changed();
  });
  lrm.addEventListener('click', () => {
    restore();
    const r = rangeIn();
    const a = r && (up(r.startContainer, 'a') as HTMLElement | null);
    if (a) {
      r.selectNodeContents(a);
      const s = sel()!;
      s.removeAllRanges();
      s.addRange(r);
    }
    ex('unlink');
    say('Link removed');
    closeLink(false);
    changed();
  });
  linput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') e.preventDefault(), e.stopPropagation(), closeLink(true);
  });

  // ---- floating toolbar: glides on a spring between selections ----
  const pos = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 } };
  let tx = 0, ty = 0, visible = false, hideT = 0;
  const loop = aqLoop(root, (dt) => {
    const a = aqSpring(pos.x, tx, dt), b = aqSpring(pos.y, ty, dt);
    bub.style.transform = `translate(${pos.x.x.toFixed(1)}px,${pos.y.x.toFixed(1)}px)`;
    return a || b;
  });
  function show(on: boolean) {
    clearTimeout(hideT);
    if (on === visible) return;
    if (!on) {
      hideT = window.setTimeout(() => {
        visible = false;
        bub.classList.remove('is-on');
        bub.classList.add('is-off');
        closeLink(false);
      }, 90);
      return;
    }
    visible = true;
    bub.classList.add('is-on');
    bub.classList.remove('is-off');
    if (!reduced) bub.animate([{ scale: '.94' }, { scale: '1' }], { duration: 180, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
  }
  /** Puts the bubble above a range (or the saved/fake one); jumps on first show, glides after. */
  function place(snap = false, range?: Range | null) {
    const r = range ?? (lform.hidden ? rangeIn() : saved);
    if (!r || (r.collapsed && lform.hidden)) return;
    const rects = r.getClientRects();
    const first = rects[0] ? aqBox(root, { getBoundingClientRect: () => rects[0]! } as unknown as Element) : aqBox(root, r);
    const all = aqBox(root, r);
    const bw = bub.offsetWidth, bh = bub.offsetHeight, W = root.clientWidth;
    let x = all.x + all.w / 2 - bw / 2;
    if (rects.length > 1) x = first.x + Math.min(first.w, 220) / 2 - bw / 2;
    x = aqClamp(x, 6, W - bw - 6);
    let y = first.y - bh - 8;
    if (y < bar.offsetHeight - 4) y = all.y + all.h + 8;
    const jump = snap || reduced || !bub.classList.contains('is-on') || bub.dataset.fresh === '1';
    tx = x;
    ty = y;
    if (jump && !visible) (pos.x.x = x), (pos.y.x = y), (pos.x.v = pos.y.v = 0), (bub.style.transform = `translate(${x}px,${y}px)`);
    if (reduced) (pos.x.x = x), (pos.y.x = y), (bub.style.transform = `translate(${x}px,${y}px)`);
    else loop.kick();
  }
  let faking = false;
  function onSel() {
    if (faking) return;
    const r = rangeIn();
    if (!r) {
      if (!root.contains(document.activeElement)) show(false);
      return;
    }
    states(r.startContainer);
    if (!lform.hidden) return;
    if (r.collapsed || !r.toString().trim()) return show(false);
    const was = visible;
    if (!was) {
      // first show: measure in place, then appear
      bub.classList.add('is-on');
      place(true);
      bub.classList.remove('is-on');
    }
    show(true);
    place();
  }
  document.addEventListener('selectionchange', onSel);

  // ---- typing: Markdown shortcuts, keyboard shortcuts, clean paste ----
  const SHORT: [RegExp, () => void, string][] = [
    [/^#{1,2}$/, () => ex('formatBlock', '<h2>'), 'Heading'],
    [/^###$/, () => ex('formatBlock', '<h3>'), 'Subheading'],
    [/^[-*+]$/, () => ex('insertUnorderedList'), 'Bulleted list'],
    [/^1[.)]$/, () => ex('insertOrderedList'), 'Numbered list'],
    [/^>$/, () => ex('formatBlock', '<blockquote>'), 'Quote'],
  ];
  ed.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase(), m = isMac ? e.metaKey : e.ctrlKey;
    if (m && !e.altKey && !e.shiftKey && (k === 'b' || k === 'i' || k === 'e' || k === 'k')) {
      e.preventDefault();
      return run(k === 'b' ? 'bold' : k === 'i' ? 'italic' : k === 'e' ? 'code' : 'link');
    }
    if (m && e.shiftKey && (k === 'x' || e.code === 'Digit8' || e.code === 'Digit7')) {
      e.preventDefault();
      return run(k === 'x' ? 'strike' : e.code === 'Digit8' ? 'ul' : 'ol');
    }
    if (m && e.altKey && (e.code === 'Digit2' || e.code === 'Digit3')) {
      e.preventDefault();
      return run(e.code === 'Digit2' ? 'h2' : 'h3');
    }
    if (e.key === ' ' && !m) {
      const r = rangeIn();
      if (!r || !r.collapsed) return;
      const b = block(r.startContainer);
      if (!b || b.tagName === 'LI' || /^H[23]$/.test(b.tagName)) return;
      const pre = document.createRange();
      pre.setStart(b, 0);
      pre.setEnd(r.startContainer, r.startOffset);
      const typed = pre.toString();
      const hit = SHORT.find(([re]) => re.test(typed));
      if (!hit) return;
      e.preventDefault();
      const s = sel()!;
      s.removeAllRanges();
      s.addRange(pre);
      ex('delete');
      hit[1]();
      const nb = block(rangeIn()?.startContainer ?? null);
      if (nb && !reduced) nb.classList.add('is-born'), window.setTimeout(() => nb.classList.remove('is-born'), 520);
      say(hit[2]);
      changed();
    }
  });
  ed.addEventListener('input', () => changed());
  ed.addEventListener('paste', (e) => {
    const dt = e.clipboardData;
    if (!dt) return;
    e.preventDefault();
    const html = dt.getData('text/html');
    if (html) {
      const t = document.createElement('template');
      t.innerHTML = html;
      ex('insertHTML', cleanHtml(t.content));
    } else {
      const text = dt.getData('text/plain');
      const paras = text.split(/\r?\n\s*\r?\n/);
      if (paras.length < 2) ex('insertText', text);
      else ex('insertHTML', paras.map((p) => `<p>${esc(p).replace(/\r?\n/g, '<br>')}</p>`).join(''));
    }
    changed();
  });
  ed.addEventListener('blur', () => window.setTimeout(() => !root.contains(document.activeElement) && show(false), 0));
  ed.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.('a');
    if (a && (e.metaKey || e.ctrlKey)) window.open((a as HTMLAnchorElement).href, '_blank', 'noopener');
  });
  bub.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') e.preventDefault(), e.stopPropagation(), show(false), restore();
  });

  // ---- tabs and copy ----
  function setTab(t: 'write' | 'html', focus = false) {
    tab = t;
    tWrite.setAttribute('aria-selected', String(t === 'write'));
    tHtml.setAttribute('aria-selected', String(t === 'html'));
    tWrite.tabIndex = t === 'write' ? 0 : -1;
    tHtml.tabIndex = t === 'html' ? 0 : -1;
    ed.hidden = t !== 'write';
    out.hidden = t !== 'html';
    ph.hidden = t !== 'write' || !!ed.innerText.trim();
    if (t === 'html') (code.innerHTML = colorHtml(cleanHtml(ed))), show(false);
    else changed(true);
    tools.style.visibility = t === 'html' ? 'hidden' : '';
    if (focus) (t === 'write' ? tWrite : tHtml).focus();
  }
  tWrite.addEventListener('click', () => setTab('write'));
  tHtml.addEventListener('click', () => setTab('html'));
  tabs.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') e.preventDefault(), setTab(tab === 'write' ? 'html' : 'write', true);
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(cleanHtml(ed));
      copyLabel(true);
      say('HTML copied');
      window.setTimeout(() => copyLabel(false), 1500);
    } catch {
      say('Copy is not allowed here');
    }
  });

  setHtml(opts.value ?? DEFAULT_HTML);
  lastHtml = cleanHtml(ed);

  // ---- showcase: a fake selection (the page selection is never touched), bold, link, a typed shortcut, the HTML ----
  const T = aqTimers();
  const hold = opts.autoplay ? aqHold(body) : () => {};
  function findText(word: string): Range | null {
    const w = document.createTreeWalker(ed, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const i = (n.nodeValue ?? '').indexOf(word);
      if (i >= 0) {
        const r = document.createRange();
        r.setStart(n, i);
        r.setEnd(n, i + word.length);
        return r;
      }
    }
    return null;
  }
  function drawFake(r: Range | null, caret = false) {
    fake.replaceChildren();
    if (!r) return;
    const s = aqBox(root, body);
    if (caret) {
      const rr = r.getClientRects();
      const last = rr[rr.length - 1];
      const b = last ? aqBox(root, { getBoundingClientRect: () => last } as unknown as Element) : aqBox(root, r);
      const c = aqEl('b');
      c.style.cssText = `transform:translate(${b.x + b.w - s.x}px,${b.y - s.y}px);height:${b.h}px`;
      fake.appendChild(c);
      return;
    }
    for (const q of r.getClientRects()) {
      const b = aqBox(root, { getBoundingClientRect: () => q } as unknown as Element);
      const i = aqEl('i');
      i.style.cssText = `transform:translate(${b.x - s.x}px,${b.y - s.y}px);width:${b.w}px;height:${b.h}px`;
      fake.appendChild(i);
    }
  }
  function fakeSelect(word: string) {
    const r = findText(word);
    if (!r) return null;
    drawFake(r);
    states(r.startContainer);
    if (!visible) {
      bub.classList.add('is-on');
      place(true, r);
      bub.classList.remove('is-on');
    }
    show(true);
    place(false, r);
    return r;
  }
  function wrapRange(r: Range, tag: string, attrs: Record<string, string> = {}) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    r.surroundContents(el);
    const rr = document.createRange();
    rr.selectNodeContents(el);
    return rr;
  }
  const start = cleanHtml(ed);
  /**
   * Showcase only: lay out the demo's tallest moments once before the first paint (the text with the bold, the link
   * and the typed heading, in both tabs) and keep the editor that tall, so the demo never changes the page height.
   */
  function reserve() {
    if (!opts.autoplay) return;
    const keep = ed.innerHTML, wasHtml = !out.hidden;
    body.style.minHeight = '';
    const b = findText('much faster');
    if (b) wrapRange(b, 'strong');
    const l = findText('full changelog');
    if (l) wrapRange(l, 'a', { href: 'https://motionmart.store/changelog' });
    const h2 = document.createElement('h2');
    h2.textContent = 'Known issues';
    ed.appendChild(h2);
    ed.hidden = false;
    out.hidden = true;
    let max = body.offsetHeight;
    code.innerHTML = colorHtml(cleanHtml(ed));
    ed.hidden = true;
    out.hidden = false;
    max = Math.max(max, body.offsetHeight);
    ed.innerHTML = keep;
    ed.hidden = wasHtml;
    out.hidden = !wasHtml;
    if (wasHtml) code.innerHTML = colorHtml(cleanHtml(ed));
    body.style.minHeight = `${max}px`;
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
      faking = true;
      const step = n % 6;
      if (step === 0) {
        setTab('write');
        fakeSelect('much faster');
      } else if (step === 1) {
        const r = findText('much faster');
        if (!r) return;
        aqPress(btns.get('bold')![1]);
        const rr = wrapRange(r, 'strong');
        drawFake(rr);
        states(rr.startContainer);
        changed(true);
        say('Bold on');
      } else if (step === 2) {
        const r = fakeSelect('full changelog');
        if (!r) return;
        T.at(320, () => {
          aqPress(btns.get('link')![1]);
          bubTools.hidden = true;
          lform.hidden = false;
          lrm.hidden = true;
          linput.value = '';
          place(true, r);
          const url = 'motionmart.store/changelog';
          [...url].forEach((_, i) => T.at(26 * (i + 1), () => (linput.value = url.slice(0, i + 1))));
          T.at(26 * url.length + 220, () => {
            aqPress(lok);
            const rr = wrapRange(r, 'a', { href: safeHref(url) });
            lform.hidden = true;
            bubTools.hidden = false;
            drawFake(rr);
            states(rr.startContainer);
            place(false, rr);
            changed(true);
          });
        });
      } else if (step === 3) {
        show(false);
        const p = document.createElement('p');
        p.appendChild(document.createTextNode(''));
        ed.appendChild(p);
        const tn = p.firstChild as Text;
        const caretAt = () => {
          const r = document.createRange();
          r.setStart(tn, tn.length);
          r.setEnd(tn, tn.length);
          if (!tn.length) r.selectNodeContents(p);
          drawFake(r, true);
        };
        caretAt();
        const type = (s: string, from: number, done?: () => void) => {
          [...s].forEach((ch, i) => T.at(from + 70 * (i + 1), () => ((tn.nodeValue += ch), caretAt(), hold())));
          if (done) T.at(from + 70 * (s.length + 1), done);
        };
        type('## ', 0, () => {
          tn.nodeValue = '';
          const h = document.createElement('h2');
          p.replaceWith(h);
          h.appendChild(tn);
          if (!reduced) h.classList.add('is-born');
          caretAt();
          type('Known issues', 160, () => (changed(true), hold()));
        });
      } else if (step === 4) {
        fake.replaceChildren();
        setTab('html');
        hold();
      } else {
        setTab('write');
        ed.innerHTML = start;
        changed(true);
        fake.replaceChildren();
        states(null);
        show(false);
      }
      hold();
    },
    () => {
      T.clear();
      faking = false;
      fake.replaceChildren();
      if (lform.hidden === false) closeLink(false);
      show(false);
    },
  );

  return {
    get html() {
      return cleanHtml(ed);
    },
    get text() {
      return ed.innerText;
    },
    setHtml,
    focus: () => ed.focus(),
    destroy() {
      stopAuto();
      T.clear();
      loop.stop();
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
