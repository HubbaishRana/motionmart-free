/*!
 * Markdown Editor · Motionmart · Stanza pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Write Markdown on the left and read it on the right. The source is tinted as you type (markers fade back,
 * code and links stand apart), the preview is drawn by a small built-in parser (headings, emphasis, code,
 * links, quotes, nested and task lists, tables) and follows your caret: the block you are editing is marked
 * and kept in view. The toolbar toggles syntax instead of piling it up, Enter continues a list, Tab indents
 * it, and ticking a task in the preview writes [x] back into the source. Framework-free: the React, Vue and
 * HTML exports all wrap this one file.
 */

export type MarkdownMode = 'split' | 'write' | 'preview';
export interface MarkdownEditorOptions {
  /** Starting Markdown. */
  value?: string;
  /** Start in split view, the source only, or the preview only. Split falls back to tabs below 560 px. */
  mode?: MarkdownMode;
  /** Accessible name of the source field. Default "Markdown source". */
  label?: string;
  placeholder?: string;
  /** Height of the panes in px. Default 380. */
  height?: number;
  onChange?: (markdown: string, html: string) => void;
  width?: number;
  dark?: boolean;
  /** Showcase mode: types a task, ticks it, bolds a word and switches views every N ms until touched. */
  autoplay?: number | false;
}
export interface MarkdownEditor {
  readonly value: string;
  /** The rendered HTML of the current Markdown. */
  readonly html: string;
  setValue(md: string): void;
  setMode(mode: MarkdownMode): void;
  focus(): void;
  destroy(): void;
}

const CSS = `
.mmaqm{width:780px;border-radius:14px;background:var(--mmaq-card);box-shadow:0 0 0 1px var(--mmaq-line2),var(--mmaq-lift);container-type:inline-size}
.mmaqm .mmaqm__bar{display:flex;align-items:center;gap:8px;padding:6px 6px 6px 8px;border-bottom:1px solid var(--mmaq-line)}
.mmaqm .mmaqm__tools{display:flex;align-items:center;gap:2px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;mask-image:linear-gradient(90deg,#000 calc(100% - 18px),transparent)}
.mmaqm .mmaqm__tools::-webkit-scrollbar{display:none}
.mmaqm .mmaqm__tools .mmaq__tb{flex:none}
.mmaqm .mmaqm__modes{position:relative;display:flex;flex:none;padding:3px;border-radius:9px;background:var(--mmaq-well)}
.mmaqm .mmaqm__mode{position:relative;z-index:1;height:26px;padding:0 11px;border-radius:6px;font-size:13px;color:var(--mmaq-soft);transition:color .15s}
.mmaqm .mmaqm__mode[aria-pressed=true]{color:var(--mmaq-tx)}
.mmaqm .mmaqm__pill{position:absolute;left:0;top:3px;height:26px;border-radius:6px;background:var(--mmaq-card);box-shadow:0 0 0 1px var(--mmaq-line),0 1px 2px rgb(0 0 0/.2);transform-origin:0 0;will-change:transform}
.mmaqm .mmaqm__panes{position:relative;display:grid;grid-template-columns:1fr 1fr;height:var(--mmaqm-h,380px);overflow:hidden}
.mmaqm[data-mode=write] .mmaqm__panes,.mmaqm[data-mode=preview] .mmaqm__panes{grid-template-columns:1fr}
.mmaqm[data-mode=write] .mmaqm__prev,.mmaqm[data-mode=preview] .mmaqm__src{display:none}
.mmaqm .mmaqm__src{position:relative;min-width:0;height:100%;border-right:1px solid var(--mmaq-line);background:var(--mmaq-well)}
.mmaqm[data-mode=write] .mmaqm__src{border-right:0}
.mmaqm .mmaqm__src .mmaq__ta,.mmaqm .mmaqm__src .mmaq__bdi{font:13.5px/1.7 var(--mmaq-mono);padding:16px 18px 24px;tab-size:2}
.mmaqm .mmaqm__src .mmaq__ta{height:100%;overflow:auto;scrollbar-width:thin}
.mmaqm .mmaq__bdi .m{color:var(--mmaq-faint)}
.mmaqm .mmaq__bdi .k{color:var(--mmaq-at)}
.mmaqm .mmaq__bdi .h{color:var(--mmaq-tx)}
.mmaqm .mmaq__bdi .c{color:var(--mmaq-warn)}
.mmaqm .mmaq__bdi .u{color:var(--mmaq-faint);text-decoration:underline;text-decoration-color:var(--mmaq-line2)}
.mmaqm .mmaq__bdi .q{color:var(--mmaq-soft)}
.mmaqm .mmaq__bdi .s{background:var(--mmaq-aw);border-radius:2px;box-shadow:0 0 0 1px var(--mmaq-aw)}
.mmaqm .mmaq__bdi .f{animation:mmaqm-flash .9s ease-out}
.mmaqm .mmaqm__prev{position:relative;min-width:0;height:100%;overflow:auto;padding:18px 24px 28px;font-size:14.5px;line-height:1.62;scrollbar-width:thin;overflow-wrap:anywhere}
.mmaqm .mmaqm__prev>*{position:relative}
.mmaqm .mmaqm__prev>*::before{content:"";position:absolute;inset:-4px -12px;border-radius:8px;background:var(--mmaq-aw);opacity:0;transition:opacity .25s;pointer-events:none;z-index:-1}
.mmaqm .mmaqm__prev>.is-here::before{opacity:.55}
.mmaqm .mmaqm__prev{isolation:isolate}
.mmaqm .mmaqm__prev h1,.mmaqm .mmaqm__prev h2,.mmaqm .mmaqm__prev h3,.mmaqm .mmaqm__prev h4{font-weight:500;line-height:1.25;margin:1.1em 0 .45em;letter-spacing:-.01em}
.mmaqm .mmaqm__prev h1{font-size:26px}.mmaqm .mmaqm__prev h2{font-size:20px}.mmaqm .mmaqm__prev h3{font-size:16.5px}.mmaqm .mmaqm__prev h4{font-size:15px}
.mmaqm .mmaqm__prev>:first-child{margin-top:0}
.mmaqm .mmaqm__prev p{margin:0 0 .8em}
.mmaqm .mmaqm__prev strong{font-weight:600}
.mmaqm .mmaqm__prev a{color:var(--mmaq-at);text-underline-offset:3px;text-decoration-color:color-mix(in srgb,var(--mmaq-a) 55%,transparent)}
.mmaqm .mmaqm__prev code{padding:1px 5px;border-radius:5px;background:var(--mmaq-well);box-shadow:0 0 0 1px var(--mmaq-line);font:12.5px/1.4 var(--mmaq-mono)}
.mmaqm .mmaqm__prev pre{margin:0 0 .9em;padding:12px 14px;border-radius:9px;background:var(--mmaq-well);box-shadow:0 0 0 1px var(--mmaq-line);overflow:auto}
.mmaqm .mmaqm__prev pre code{padding:0;box-shadow:none;background:none;font-size:12.5px;line-height:1.6}
.mmaqm .mmaqm__prev ul,.mmaqm .mmaqm__prev ol{margin:0 0 .85em;padding-left:1.4em}
.mmaqm .mmaqm__prev li{margin:.2em 0}
.mmaqm .mmaqm__prev li::marker{color:var(--mmaq-at)}
.mmaqm .mmaqm__prev li.task{list-style:none;margin-left:-1.4em;display:flex;gap:9px;align-items:flex-start}
.mmaqm .mmaqm__prev li.task>div{min-width:0}
.mmaqm .mmaqm__prev input[type=checkbox]{appearance:none;flex:none;width:17px;height:17px;margin:3px 0 0;border-radius:5px;box-shadow:inset 0 0 0 1.5px var(--mmaq-line2);background:var(--mmaq-card);cursor:pointer;display:grid;place-items:center;transition:background-color .15s,box-shadow .15s}
.mmaqm .mmaqm__prev input[type=checkbox]:checked{background:var(--mmaq-a);box-shadow:none}
.mmaqm .mmaqm__prev input[type=checkbox]:checked::after{content:"";width:9px;height:5px;margin-top:-2px;border:2px solid var(--mmaq-ink);border-top:0;border-right:0;transform:rotate(-45deg)}
.mmaqm .mmaqm__prev input[type=checkbox].is-tick{animation:mmaqm-tick .32s cubic-bezier(.2,.9,.3,1.3)}
.mmaqm .mmaqm__prev li.task.is-done>div{color:var(--mmaq-faint);text-decoration:line-through;text-decoration-color:var(--mmaq-line2)}
.mmaqm .mmaqm__prev blockquote{margin:0 0 .9em;padding:0 0 0 24px;color:var(--mmaq-soft);position:relative}
.mmaqm .mmaqm__prev blockquote::after{content:"\\201C";position:absolute;left:0;top:-4px;font:400 30px/1 Georgia,serif;color:var(--mmaq-at)}
.mmaqm .mmaqm__prev hr{border:0;height:1px;background:var(--mmaq-line2);margin:1.2em 0}
.mmaqm .mmaqm__prev table{border-collapse:collapse;margin:0 0 1em;font-size:13.5px;width:100%}
.mmaqm .mmaqm__prev th,.mmaqm .mmaqm__prev td{padding:6px 10px;border-bottom:1px solid var(--mmaq-line);text-align:left}
.mmaqm .mmaqm__prev th{font-weight:500;color:var(--mmaq-soft);border-bottom-color:var(--mmaq-line2)}
.mmaqm .mmaqm__prev td.r,.mmaqm .mmaqm__prev th.r{text-align:right;font-variant-numeric:tabular-nums}
.mmaqm .mmaqm__prev img{max-width:100%;border-radius:8px}
.mmaqm .mmaqm__empty{color:var(--mmaq-faint)}
.mmaqm .mmaqm__foot{display:flex;align-items:center;gap:16px;padding:9px 16px 10px 18px;border-top:1px solid var(--mmaq-line);font-size:12.5px;color:var(--mmaq-faint)}
.mmaqm .mmaqm__foot b{font:300 13px/1 var(--mmaq-num);font-variant-numeric:tabular-nums;color:var(--mmaq-soft)}
.mmaqm .mmaqm__foot .mmaqm__sp{margin-left:auto}
.mmaqm .mmaqm__swap{animation:mmaqm-in .22s ease-out}
.mmaqm .mmaqm__split{display:inline-flex}
@container (max-width:559px){.mmaqm .mmaqm__split{display:none}.mmaqm .mmaqm__sp{display:none}}
@keyframes mmaqm-in{from{opacity:0;transform:translateY(6px)}}
@keyframes mmaqm-flash{from{background:var(--mmaq-aw)}}
@keyframes mmaqm-tick{40%{transform:scale(1.25)}}
@media (prefers-reduced-motion:reduce){.mmaqm .mmaqm__swap,.mmaqm .mmaq__bdi .f,.mmaqm .mmaqm__prev input.is-tick{animation:none}.mmaqm .mmaqm__prev>*::before{transition:none}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmaqm-css')) return;
  const s = document.createElement('style');
  s.id = 'mmaqm-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const DEFAULT_MD = `# Trail notes

A small app for logging **day hikes**: distance, climb and the weather at the top. Read the [setup guide](https://example.com/setup) first.

## Install

\`\`\`
npm install trail-notes
\`\`\`

## Before the release

- [x] Offline maps for saved routes
- [ ] Export a hike as GPX
- Share a route
  - with a link
  - as a \`.gpx\` file

> Leave no trace: pack out what you pack in.

| Trail | Distance | Climb |
| --- | ---: | ---: |
| Ridge loop | 8.4 km | 520 m |
| Lake path | 5.1 km | 140 m |
`;

// ---- a small Markdown parser: blocks carry the source lines they came from (data-l) ----
const escH = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function safeUrl(u: string) {
  const v = u.trim();
  if (/^(https?:|mailto:)/i.test(v) || /^[/#.?]/.test(v) || !/^[a-z][a-z0-9+.-]*:/i.test(v)) return v;
  return '';
}
/** Inline Markdown: code spans, images, links, autolinks, bold, italic, strikethrough, hard breaks. */
export function mdInline(src: string): string {
  const keep: string[] = [];
  const hold = (h: string) => `\u0000${keep.push(h) - 1}\u0000`;
  let s = src.replace(/(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/g, (_m, _t, c: string) => hold(`<code>${escH(c.trim() || c)}</code>`));
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (m, alt: string, u: string) => {
    const url = safeUrl(u);
    return url ? hold(`<img src="${escH(url)}" alt="${escH(alt)}" loading="lazy">`) : m;
  });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (m, t: string, u: string, title?: string) => {
    const url = safeUrl(u);
    return url ? hold(`<a href="${escH(url)}"${title ? ` title="${escH(title)}"` : ''} target="_blank" rel="noopener noreferrer">`) + t + hold('</a>') : m;
  });
  s = s.replace(/<(https?:\/\/[^\s>]+)>/g, (_m, u: string) => hold(`<a href="${escH(u)}" target="_blank" rel="noopener noreferrer">${escH(u)}</a>`));
  s = escH(s);
  s = s
    .replace(/(\*\*|__)(?=\S)([\s\S]*?\S)\1/g, '<strong>$2</strong>')
    .replace(/~~(?=\S)([\s\S]*?\S)~~/g, '<s>$1</s>')
    .replace(/(^|[^\w*])\*(?=[^\s*])([\s\S]*?[^\s*])\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/(^|[^\w])_(?=\S)([\s\S]*?\S)_(?!\w)/g, '$1<em>$2</em>')
    .replace(/(?: {2,}|\\)\n/g, '<br>')
    .replace(/\n/g, ' ');
  return s.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => keep[+i]!);
}
const RE = {
  fence: /^ {0,3}(`{3,}|~{3,})\s*([\w+-]*)/,
  head: /^ {0,3}(#{1,6})(?:\s+(.*?))?\s*#*\s*$/,
  hr: /^ {0,3}([-*_])(?: *\1){2,} *$/,
  quote: /^ {0,3}> ?/,
  item: /^( *)([-*+]|\d{1,9}[.)])(?: +|$)/,
  tsep: /^ *\|? *:?-+:? *(\| *:?-+:? *)*\|? *$/,
};
function cells(line: string) {
  return line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());
}
/** Renders Markdown to HTML. `base` is the line number of lines[0] (for nested blocks). */
export function renderMarkdown(src: string, base = 0, lines = src.replace(/\r\n?/g, '\n').split('\n')): string {
  const out: string[] = [];
  let i = 0;
  const L = (a: number, b: number) => ` data-l="${base + a}-${base + b}"`;
  const starts = (l: string) => RE.fence.test(l) || RE.head.test(l) || RE.hr.test(l) || RE.quote.test(l) || RE.item.test(l);
  while (i < lines.length) {
    const line = lines[i]!;
    if (!line.trim()) {
      i++;
      continue;
    }
    let m: RegExpExecArray | null;
    if ((m = RE.fence.exec(line))) {
      const a = i, close = m[1]!;
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i]!.trim().startsWith(close)) body.push(lines[i++]!);
      i++;
      out.push(`<pre${L(a, Math.min(i - 1, lines.length - 1))}><code${m[2] ? ` class="language-${escH(m[2])}"` : ''}>${escH(body.join('\n'))}</code></pre>`);
      continue;
    }
    if ((m = RE.head.exec(line)) && (m[2] !== undefined || /^ {0,3}#{1,6}\s*$/.test(line))) {
      const n = m[1]!.length;
      out.push(`<h${n}${L(i, i)}>${mdInline(m[2] ?? '')}</h${n}>`);
      i++;
      continue;
    }
    if (RE.hr.test(line)) {
      out.push(`<hr${L(i, i)}>`);
      i++;
      continue;
    }
    if (RE.quote.test(line)) {
      const a = i, inner: string[] = [];
      while (i < lines.length && lines[i]!.trim() && (RE.quote.test(lines[i]!) || (inner.length && !starts(lines[i]!)))) inner.push(lines[i++]!.replace(RE.quote, ''));
      out.push(`<blockquote${L(a, i - 1)}>${renderMarkdown('', base + a, inner)}</blockquote>`);
      continue;
    }
    if (line.includes('|') && i + 1 < lines.length && RE.tsep.test(lines[i + 1]!) && lines[i + 1]!.includes('-')) {
      const a = i, head = cells(line), al = cells(lines[i + 1]!).map((c) => (/^:?-+:$/.test(c) ? (c.startsWith(':') ? 'c' : 'r') : ''));
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i]!.includes('|') && lines[i]!.trim()) rows.push(cells(lines[i++]!));
      const cl = (k: number) => (al[k] === 'r' ? ' class="r"' : al[k] === 'c' ? ' style="text-align:center"' : '');
      out.push(
        `<table${L(a, i - 1)}><thead><tr>${head.map((h, k) => `<th${cl(k)}>${mdInline(h)}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${head.map((_h, k) => `<td${cl(k)}>${mdInline(r[k] ?? '')}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`,
      );
      continue;
    }
    if ((m = RE.item.exec(line))) {
      const a = i, ind = m[1]!.length, ordered = /\d/.test(m[2]!), first = ordered ? parseInt(m[2]!, 10) : 1;
      const items: string[] = [];
      while (i < lines.length) {
        const im = RE.item.exec(lines[i]!);
        if (!im || im[1]!.length !== ind || /\d/.test(im[2]!) !== ordered) break;
        const ia = i;
        let text = lines[i]!.slice(im[0].length);
        i++;
        const kids: string[] = [];
        while (i < lines.length) {
          const l = lines[i]!;
          if (!l.trim()) {
            // a blank line ends the item unless indented content follows
            const next = lines[i + 1];
            if (next !== undefined && next.length - next.trimStart().length > ind) {
              kids.push('');
              i++;
              continue;
            }
            break;
          }
          const lim = RE.item.exec(l);
          const lind = l.length - l.trimStart().length;
          if (lim && lind <= ind) break;
          if (lind > ind) kids.push(l.slice(Math.min(lind, ind + 2)));
          else if (!starts(l) && !kids.length) text += '\n' + l.trim();
          else break;
          i++;
        }
        const task = /^\[([ xX])\](?:\s+|$)/.exec(text);
        const body = mdInline(task ? text.slice(task[0].length) : text) + (kids.length ? renderMarkdown('', base + ia + 1, kids) : '');
        if (task) {
          const on = task[1] !== ' ';
          items.push(`<li class="task${on ? ' is-done' : ''}"${L(ia, i - 1)}><input type="checkbox" data-task="${base + ia}"${on ? ' checked' : ''} aria-label="${escH(text.slice(task[0].length).replace(/[*_`~[\]]/g, '')) || 'Task'}"><div>${body}</div></li>`);
        } else items.push(`<li${L(ia, i - 1)}>${body}</li>`);
        while (i < lines.length && !lines[i]!.trim() && RE.item.exec(lines[i + 1] ?? '')?.[1]!.length === ind) i++;
      }
      out.push(ordered ? `<ol${first !== 1 ? ` start="${first}"` : ''}${L(a, i - 1)}>${items.join('')}</ol>` : `<ul${L(a, i - 1)}>${items.join('')}</ul>`);
      continue;
    }
    const a = i, para: string[] = [];
    while (i < lines.length && lines[i]!.trim() && (para.length === 0 || !starts(lines[i]!))) {
      if (para.length && lines[i]!.includes('|') && RE.tsep.test(lines[i + 1] ?? '')) break;
      para.push(i === a ? lines[i]! : lines[i]!.trimStart()), i++;
    }
    out.push(`<p${L(a, i - 1)}>${mdInline(para.join('\n').trim())}</p>`);
  }
  return out.join('\n');
}

// ---- source tint: colour only, never a width change, so the backdrop stays aligned ----
const TINT_INLINE = /(`+)([^`]+?)\1|(!?\[)([^\]\n]*)(\]\()([^)\n]*)(\))|(\*\*|__|~~)|(<https?:\/\/[^\s>]+>)/g;
function tintInline(s: string) {
  let out = '', last = 0;
  TINT_INLINE.lastIndex = 0;
  for (let m = TINT_INLINE.exec(s); m; m = TINT_INLINE.exec(s)) {
    out += escH(s.slice(last, m.index));
    if (m[1]) out += `<span class="c">${escH(m[0])}</span>`;
    else if (m[3]) out += `<span class="m">${escH(m[3])}</span>${escH(m[4]!)}<span class="m">${escH(m[5]!)}</span><span class="u">${escH(m[6]!)}</span><span class="m">)</span>`;
    else if (m[8]) out += `<span class="m">${m[8]}</span>`;
    else out += `<span class="u">${escH(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + escH(s.slice(last));
}
function tintLines(lines: string[]) {
  let fence = '';
  return lines.map((l) => {
    const f = RE.fence.exec(l);
    if (fence) {
      if (l.trim().startsWith(fence)) fence = '';
      return `<span class="c">${escH(l)}</span>`;
    }
    if (f) {
      fence = f[1]!;
      return `<span class="m">${escH(l)}</span>`;
    }
    let m: RegExpExecArray | null;
    if ((m = /^( {0,3}#{1,6})(\s.*)?$/.exec(l))) return `<span class="m">${escH(m[1]!)}</span><span class="h">${tintInline(m[2] ?? '')}</span>`;
    if (RE.hr.test(l)) return `<span class="m">${escH(l)}</span>`;
    if ((m = /^( {0,3}>+ ?)(.*)$/.exec(l))) return `<span class="m">${escH(m[1]!)}</span><span class="q">${tintInline(m[2]!)}</span>`;
    if ((m = /^( *)([-*+]|\d{1,9}[.)])( +)(\[[ xX]\] ?)?(.*)$/.exec(l))) return `${m[1]}<span class="k">${escH(m[2]!)}</span>${m[3]}${m[4] ? `<span class="k">${escH(m[4])}</span>` : ''}${tintInline(m[5]!)}`;
    if (l.includes('|') && /^\s*\|/.test(l)) return tintInline(l).replace(/\|/g, '<span class="m">|</span>').replace(/(<span class="m">\|<\/span>\s*)(:?-{3,}:?)/g, '$1<span class="m">$2</span>');
    return tintInline(l);
  });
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
export function createMarkdownEditor(host: HTMLElement, opts: MarkdownEditorOptions = {}): MarkdownEditor {
  stanzaInjectCss();
  injectCss();
  const reduced = aqReduced();
  const root = aqRoot('mmaqm', opts.dark, opts.width);
  root.style.setProperty('--mmaqm-h', `${opts.height ?? 380}px`);
  const say = aqAnnouncer(root);
  const taId = aqId('mmaqm-src'), pvId = aqId('mmaqm-pv');
  let mode: MarkdownMode = opts.mode ?? 'split';
  let autoplaying = !!opts.autoplay, touched = false;

  // ---- toolbar ----
  type Cmd = 'h' | 'bold' | 'italic' | 'strike' | 'code' | 'link' | 'quote' | 'ul' | 'ol' | 'task';
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const mod = isMac ? '⌘' : 'Ctrl+';
  const NAMES: Record<Cmd, string> = { h: 'Heading', bold: `Bold (${mod}B)`, italic: `Italic (${mod}I)`, strike: 'Strikethrough', code: `Code (${mod}E)`, link: `Link (${mod}K)`, quote: 'Quote', ul: 'Bulleted list', ol: 'Numbered list', task: 'Task list' };
  const bar = aqEl('div', 'mmaqm__bar');
  const tools = aqEl('div', 'mmaqm__tools', { role: 'toolbar', 'aria-label': 'Markdown', 'aria-controls': taId });
  const btn: Partial<Record<Cmd, HTMLButtonElement>> = {};
  (['h', 'bold', 'italic', 'strike', 'code', '|', 'link', 'quote', '|', 'ul', 'ol', 'task'] as (Cmd | '|')[]).forEach((c, k) => {
    if (c === '|') return tools.appendChild(aqEl('span', 'mmaq__sep', { 'aria-hidden': 'true' }));
    const b = aqEl('button', 'mmaq__tb', { type: 'button', 'aria-label': NAMES[c].replace(/ \(.*\)$/, ''), title: NAMES[c], tabindex: k ? '-1' : '0' });
    b.innerHTML = aqIcon(c);
    b.addEventListener('pointerdown', (e) => e.preventDefault());
    b.addEventListener('click', () => run(c));
    btn[c] = b;
    tools.appendChild(b);
  });
  tools.addEventListener('keydown', (e) => {
    const all = [...tools.querySelectorAll<HTMLButtonElement>('button')], i = all.indexOf(document.activeElement as HTMLButtonElement);
    const go = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? all.length - 1 : -2;
    if (i < 0 || go === -2) return;
    e.preventDefault();
    const n = (go + all.length) % all.length;
    all.forEach((b, k) => (b.tabIndex = k === n ? 0 : -1));
    all[n]!.focus();
  });
  const modes = aqEl('div', 'mmaqm__modes', { role: 'group', 'aria-label': 'View' });
  const pill = aqEl('span', 'mmaqm__pill', { 'aria-hidden': 'true' });
  modes.appendChild(pill);
  const modeBtn: Record<MarkdownMode, HTMLButtonElement> = {} as Record<MarkdownMode, HTMLButtonElement>;
  (['write', 'split', 'preview'] as MarkdownMode[]).forEach((m) => {
    const b = aqEl('button', `mmaqm__mode${m === 'split' ? ' mmaqm__split' : ''}`, { type: 'button', 'aria-pressed': 'false' }, m[0]!.toUpperCase() + m.slice(1));
    b.addEventListener('click', () => setMode(m, true));
    modeBtn[m] = b;
    modes.appendChild(b);
  });
  bar.append(tools, modes);

  // ---- panes ----
  const panes = aqEl('div', 'mmaqm__panes');
  const srcPane = aqEl('div', 'mmaqm__src');
  const ta = aqEl('textarea', 'mmaq__ta', { id: taId, 'aria-label': opts.label ?? 'Markdown source', spellcheck: 'false', autocapitalize: 'off', placeholder: opts.placeholder ?? 'Write Markdown here' });
  srcPane.appendChild(ta);
  const bd = aqBackdrop(ta, srcPane);
  const prev = aqEl('div', 'mmaqm__prev', { id: pvId, role: 'region', 'aria-label': 'Preview', tabindex: '0' });
  panes.append(srcPane, prev);
  const foot = aqEl('div', 'mmaqm__foot');
  const pos = aqEl('span');
  const wc = aqEl('span');
  const hint = aqEl('span', 'mmaqm__sp', {}, 'Enter continues a list, Tab indents it');
  foot.append(pos, wc, hint);
  root.append(bar, panes, foot);
  host.appendChild(root);

  // ---- render ----
  let html = '', sel: [number, number] | null = null, flashLine = -1, raf = 0;
  function tint() {
    const lines = ta.value.split('\n');
    let t = tintLines(lines);
    if (flashLine >= 0 && t[flashLine] !== undefined) t[flashLine] = `<span class="f">${t[flashLine] || ' '}</span>`;
    let s = t.join('\n');
    if (sel && sel[1] > sel[0]) {
      // a showcase selection: wrap the matching text range (simple case: inside one line, no markup in it)
      const before = ta.value.slice(0, sel[0]), li = before.split('\n').length - 1, col = sel[0] - before.lastIndexOf('\n') - 1;
      const raw = lines[li]!, word = ta.value.slice(sel[0], sel[1]);
      if (!word.includes('\n') && raw.slice(col, col + word.length) === word) {
        const tl = t[li]!, at = tl.indexOf(escH(word));
        if (at >= 0) t[li] = tl.slice(0, at) + `<span class="s">${escH(word)}</span>` + tl.slice(at + escH(word).length);
        s = t.join('\n');
      }
    }
    bd.set(s);
  }
  function render() {
    raf = 0;
    html = renderMarkdown(ta.value);
    prev.innerHTML = html || '<p class="mmaqm__empty">Nothing to preview yet.</p>';
    tint();
    here(true);
    count();
  }
  const schedule = () => {
    tint();
    if (!raf) raf = requestAnimationFrame(render);
  };
  function lineAt(i: number) {
    return ta.value.slice(0, i).split('\n').length - 1;
  }
  let hereEl: Element | null = null;
  /** Marks the preview block that holds the caret's line and keeps it in view (the preview's own scroll only). */
  function here(keep = false) {
    const ln = lineAt(ta.selectionStart);
    let hit: HTMLElement | null = null;
    for (const el of prev.children) {
      const [a, b] = (el.getAttribute('data-l') ?? '-1--1').split('-').map(Number) as [number, number];
      if (ln >= a && ln <= b) {
        hit = el as HTMLElement;
        break;
      }
    }
    if (hereEl && hereEl !== hit) hereEl.classList.remove('is-here');
    const focused = document.activeElement === ta || autoplaying;
    if (hit && focused) hit.classList.add('is-here');
    if (autoplaying) {
      // the showcase types into an unfocused field, which does not scroll itself: keep its caret in view
      const c = aqCaret(ta, ta.selectionStart);
      if (c.y < 8 || c.y + c.h > ta.clientHeight - 8) ta.scrollTop = Math.max(0, ta.scrollTop + c.y - ta.clientHeight / 2);
    }
    hereEl = hit;
    if (!hit || (!keep && !focused) || mode !== 'split') return;
    const top = hit.offsetTop, bottom = top + hit.offsetHeight, view = prev.clientHeight;
    if (top < prev.scrollTop + 12) prev.scrollTo({ top: top - 24, behavior: reduced ? 'auto' : 'smooth' });
    else if (bottom > prev.scrollTop + view - 12) prev.scrollTo({ top: Math.min(top - 24, bottom - view + 24), behavior: reduced ? 'auto' : 'smooth' });
  }
  function count() {
    const before = ta.value.slice(0, ta.selectionStart), ln = before.split('\n').length, col = ta.selectionStart - before.lastIndexOf('\n');
    pos.innerHTML = `Ln <b>${ln}</b>, Col <b>${col}</b>`;
    const words = (ta.value.replace(/```[\s\S]*?```/g, ' ').replace(/[#>*_`~[\]()|-]/g, ' ').match(/\S+/g) ?? []).length;
    wc.innerHTML = `<b>${words.toLocaleString()}</b> ${words === 1 ? 'word' : 'words'}`;
  }

  // ---- editing helpers ----
  const lineBounds = (a: number, b: number) => {
    const v = ta.value, s = v.lastIndexOf('\n', a - 1) + 1;
    let e = v.indexOf('\n', b);
    if (e < 0) e = v.length;
    return [s, e] as const;
  };
  function wrap(mk: string) {
    let a = ta.selectionStart, b = ta.selectionEnd;
    const v = ta.value, n = mk.length;
    if (a === b) {
      // no selection: take the word under the caret
      const left = /[\w'-]*$/.exec(v.slice(0, a))![0].length, right = /^[\w'-]*/.exec(v.slice(a))![0].length;
      if (left + right) (a -= left), (b += right);
    }
    if (v.slice(a - n, a) === mk && v.slice(b, b + n) === mk) {
      aqReplace(ta, a - n, b + n, v.slice(a, b), a - n, b - n);
      return false;
    }
    const inner = v.slice(a, b);
    if (inner.length > 2 * n && inner.startsWith(mk) && inner.endsWith(mk)) {
      aqReplace(ta, a, b, inner.slice(n, -n), a, b - 2 * n);
      return false;
    }
    aqReplace(ta, a, b, mk + inner + mk, a + n, b + n);
    return true;
  }
  const PREFIX: Record<string, [RegExp, (k: number) => string]> = {
    h: [/^#{1,6} /, () => '## '],
    quote: [/^> ?/, () => '> '],
    ul: [/^[-*+] (?!\[[ xX]\])/, () => '- '],
    ol: [/^\d+[.)] /, (k) => `${k + 1}. `],
    task: [/^[-*+] \[[ xX]\] /, () => '- [ ] '],
  };
  function prefix(kind: keyof typeof PREFIX) {
    const [re, mk] = PREFIX[kind]!;
    const [s, e] = lineBounds(ta.selectionStart, ta.selectionEnd);
    const lines = ta.value.slice(s, e).split('\n');
    const all = lines.every((l) => re.test(l.trimStart()) || !l.trim());
    const any = /^(#{1,6} |> ?|[-*+] \[[ xX]\] |[-*+] |\d+[.)] )/;
    let k = 0;
    const next = lines.map((l) => {
      if (!l.trim()) return l;
      const ind = l.length - l.trimStart().length, body = l.trimStart();
      return all ? l.slice(0, ind) + body.replace(re, '') : l.slice(0, ind) + mk(k++) + body.replace(kind === 'h' || kind === 'quote' ? re : any, '');
    });
    const text = next.join('\n');
    aqReplace(ta, s, e, text, s + (lines.length === 1 ? text.length : 0), s + text.length);
    return !all;
  }
  function link() {
    const a = ta.selectionStart, b = ta.selectionEnd, t = ta.value.slice(a, b);
    if (t && /^https?:\/\/\S+$/.test(t)) return aqReplace(ta, a, b, `[link text](${t})`, a + 1, a + 10);
    const label = t || 'link text';
    aqReplace(ta, a, b, `[${label}](https://)`, a + label.length + 3, a + label.length + 11);
  }
  function run(c: Cmd) {
    if (mode === 'preview') setMode(narrow ? 'write' : 'split');
    if (!autoplaying) ta.focus({ preventScroll: true });
    let on: boolean | undefined;
    if (c === 'bold') on = wrap('**');
    else if (c === 'italic') on = wrap('_');
    else if (c === 'strike') on = wrap('~~');
    else if (c === 'code') on = wrap('`');
    else if (c === 'link') link();
    else on = prefix(c);
    const label = NAMES[c].replace(/ \(.*\)$/, '');
    say(on === undefined ? `${label} added` : `${label} ${on ? 'added' : 'removed'}`);
  }

  // ---- keys: shortcuts, list continuation, indent ----
  ta.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase(), m = isMac ? e.metaKey : e.ctrlKey;
    if (m && !e.shiftKey && !e.altKey && (k === 'b' || k === 'i' || k === 'e' || k === 'k')) {
      e.preventDefault();
      return run(k === 'b' ? 'bold' : k === 'i' ? 'italic' : k === 'e' ? 'code' : 'link');
    }
    const a = ta.selectionStart, b = ta.selectionEnd;
    const [s, e2] = lineBounds(a, a);
    const line = ta.value.slice(s, e2);
    const lm = /^(\s*)([-*+]|(\d+)([.)]))( +)(\[[ xX]\] +)?/.exec(line);
    if (e.key === 'Enter' && !e.shiftKey && !m && lm && a === b && a >= s + lm[0].length) {
      e.preventDefault();
      if (line.trim() === lm[0].trim()) {
        // an empty item ends the list
        aqReplace(ta, s, e2, '', s);
        return say('List ended');
      }
      const marker = lm[3] ? `${+lm[3] + 1}${lm[4]}` : lm[2]!;
      const ins = `\n${lm[1]}${marker}${lm[5]}${lm[6] ? '[ ] ' : ''}`;
      aqReplace(ta, a, b, ins, a + ins.length);
      return;
    }
    if (e.key === 'Tab' && lm && !m) {
      e.preventDefault();
      if (e.shiftKey) {
        const cut = Math.min(2, lm[1]!.length);
        if (cut) aqReplace(ta, s, s + cut, '', a - cut);
      } else aqReplace(ta, s, s, '  ', a + 2);
    }
  });
  ta.addEventListener('input', () => {
    schedule();
    opts.onChange?.(ta.value, renderMarkdown(ta.value));
  });
  const onSel = () => document.activeElement === ta && (here(), count());
  document.addEventListener('selectionchange', onSel);
  ta.addEventListener('blur', () => hereEl?.classList.remove('is-here'));
  ta.addEventListener('focus', () => here());
  ta.addEventListener('scroll', () => {
    if (mode !== 'split' || document.activeElement === ta || autoplaying) return;
    const r = ta.scrollTop / Math.max(1, ta.scrollHeight - ta.clientHeight);
    prev.scrollTop = r * (prev.scrollHeight - prev.clientHeight);
  });
  function tick(line: number, from: 'preview' | 'demo') {
    const lines = ta.value.split('\n');
    const l = lines[line];
    if (l === undefined) return;
    const m = /^(\s*[-*+] \[)([ xX])(\])/.exec(l);
    if (!m) return;
    const on = m[2] === ' ';
    let start = 0;
    for (let k = 0; k < line; k++) start += lines[k]!.length + 1;
    aqReplace(ta, start + m[1]!.length, start + m[1]!.length + 1, on ? 'x' : ' ');
    flashLine = line;
    window.setTimeout(() => ((flashLine = -1), tint()), 950);
    render();
    const box = prev.querySelector<HTMLInputElement>(`input[data-task="${line}"]`);
    if (box && !reduced) box.classList.add('is-tick');
    if (from === 'preview') box?.focus({ preventScroll: true });
    say(`${on ? 'Done' : 'Not done'}: ${box?.getAttribute('aria-label') ?? 'task'}. Source updated.`);
  }
  prev.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.matches('input[data-task]')) tick(+t.dataset.task!, 'preview');
  });

  // ---- modes: a pill slides between the buttons ----
  let narrow = false;
  const pillPos = { x: { x: 0, v: 0 }, w: { x: 0, v: 0 } };
  let px = 0, pw = 0;
  const loop = aqLoop(root, (dt) => {
    const a = aqSpring(pillPos.x, px, dt, 420, 32), b = aqSpring(pillPos.w, pw, dt, 420, 32);
    pill.style.transform = `translateX(${pillPos.x.x}px) scaleX(${pillPos.w.x / 100})`;
    return a || b;
  });
  function movePill(snap: boolean) {
    const b = modeBtn[mode];
    px = b.offsetLeft;
    pw = b.offsetWidth;
    pill.style.width = '100px';
    if (snap || reduced) {
      pillPos.x.x = px;
      pillPos.w.x = pw;
      pill.style.transform = `translateX(${px}px) scaleX(${pw / 100})`;
    } else loop.kick();
  }
  function setMode(m: MarkdownMode, user = false) {
    if (m === 'split' && narrow) m = 'write';
    const was = mode;
    mode = m;
    root.dataset.mode = m;
    for (const [k, b] of Object.entries(modeBtn)) b.setAttribute('aria-pressed', String(k === m));
    movePill(false);
    if (was !== m && !reduced) {
      const pane = m === 'preview' ? prev : m === 'write' ? srcPane : panes;
      pane.classList.remove('mmaqm__swap');
      void pane.offsetWidth;
      pane.classList.add('mmaqm__swap');
    }
    bd.sync();
    tint();
    if (user) say(`${m === 'split' ? 'Split' : m === 'write' ? 'Write' : 'Preview'} view`);
  }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
    const n = root.clientWidth < 560;
    if (n !== narrow) {
      narrow = n;
      if (narrow && mode === 'split') setMode('write');
      else if (!narrow && opts.mode !== 'write' && opts.mode !== 'preview' && mode === 'write' && !touched) setMode('split');
    }
    movePill(true);
  }) : null;
  root.addEventListener('pointerdown', () => (touched = true), { capture: true, once: true });
  ro?.observe(root);

  ta.value = opts.value ?? DEFAULT_MD;
  narrow = root.clientWidth > 0 && root.clientWidth < 560;
  setMode(mode);
  movePill(true);
  render();

  // ---- showcase ----
  const T = aqTimers();
  const start = ta.value;
  const hold = opts.autoplay ? aqHold(root) : () => {};
  const at = (needle: string) => ta.value.indexOf(needle);
  const stopAuto = aqAutoplay(
    root,
    opts.autoplay,
    (n) => {
      T.clear();
      sel = null;
      const step = n % 5;
      if (step === 0) {
        if (narrow) setMode('write');
        const p = at('- [ ] Export a hike as GPX');
        if (p < 0) return;
        const end = ta.value.indexOf('\n', p);
        ta.setSelectionRange(end, end);
        aqType(ta, '\n- [ ] Dark theme for night starts', T.at, 42, () => (here(true), hold()));
      } else if (step === 1) {
        if (narrow) setMode('preview');
        const lines = ta.value.split('\n');
        const li = lines.findIndex((l) => l.includes('Export a hike as GPX'));
        const box = prev.querySelector(`input[data-task="${li}"]`);
        aqPress(box);
        T.at(220, () => tick(li, 'demo'));
      } else if (step === 2) {
        if (narrow) setMode('write');
        const p = at('distance, climb');
        if (p < 0) return;
        sel = [p, p + 8];
        ta.setSelectionRange(p, p + 8);
        tint();
        T.at(700, () => {
          aqPress(btn.bold);
          sel = null;
          run('bold');
          sel = [p + 2, p + 10];
          tint();
          T.at(600, () => ((sel = null), tint()));
        });
      } else if (step === 3) setMode('preview');
      else {
        ta.value = start;
        ta.setSelectionRange(0, 0);
        setMode(narrow ? 'write' : 'split');
        render();
        prev.scrollTop = 0;
        ta.scrollTop = 0;
      }
    },
    () => {
      T.clear();
      autoplaying = false;
      sel = null;
      tint();
    },
  );

  return {
    get value() {
      return ta.value;
    },
    get html() {
      return renderMarkdown(ta.value);
    },
    setValue(md: string) {
      ta.value = md;
      render();
    },
    setMode: (m: MarkdownMode) => setMode(m),
    focus: () => ta.focus(),
    destroy() {
      stopAuto();
      T.clear();
      loop.stop();
      ro?.disconnect();
      bd.destroy();
      cancelAnimationFrame(raf);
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
