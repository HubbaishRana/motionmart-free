/*!
 * Stream Text · Motionmart · Synapse pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * Streams an answer word by word: each word resolves out of a soft blur while a glowing caret
 * leads the line. Works with real token streams (append) or a full string (stream).
 */

export interface StreamTextOptions {
  /** Words per second for stream(). Default 18. */
  speed?: number;
  /** Showcase mode: streams sample answers on a loop. */
  autoplay?: boolean;
}

export interface StreamText {
  /** Animate a whole string in, word by word. */
  stream(text: string): Promise<void>;
  /** Append a chunk from a live token stream. */
  append(chunk: string): void;
  /** Mark the stream finished (hides the caret). */
  done(): void;
  clear(): void;
  destroy(): void;
}

const CSS = `
.mmst,.mmst *,.mmst *::before,.mmst *::after{box-sizing:border-box}
.mmst{--mmst-accent:var(--synapse-accent,#9d8cff);position:relative;max-width:62ch;
font:17px/1.65 var(--mm-font-body,system-ui,sans-serif);color:var(--mm-text,#f2f4f1)}
.mmst p{margin:0 0 .8em}
.mmst p:last-child{margin-bottom:0}
.mmst__w{display:inline;animation:mmst-in .55s cubic-bezier(.16,1,.3,1) both}
@keyframes mmst-in{from{opacity:0;filter:blur(6px)}}
.mmst__caret{display:inline-block;width:.5em;height:1.05em;margin-left:.12em;vertical-align:-.16em;border-radius:3px;
background:linear-gradient(180deg,#fff,var(--mmst-accent));box-shadow:0 0 14px var(--mmst-accent),0 0 32px color-mix(in oklab,var(--mmst-accent) 60%,transparent);
animation:mmst-pulse 1s ease-in-out infinite}
.mmst[data-done=true] .mmst__caret{display:none}
@keyframes mmst-pulse{50%{opacity:.55}}
@media (prefers-reduced-motion:reduce){.mmst__w{animation:none}.mmst__caret{animation:none}}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmst-css')) return;
  const s = document.createElement('style');
  s.id = 'mmst-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const SAMPLES = [
  'Here’s the short version. Revenue grew 18% this week, mostly from two enterprise renewals.\nThe main risk is the onboarding drop-off on day three. I’d start there.',
  'Three things changed in the design review. The empty states now explain what to do next, the pricing toggle remembers your choice, and the mobile nav moved to the bottom.',
];

export function createStreamText(host: HTMLElement, opts: StreamTextOptions = {}): StreamText {
  injectCss();
  const root = document.createElement('div');
  root.className = 'mmst';
  root.setAttribute('aria-live', 'polite');
  // nothing streamed yet: no caret floating on its own
  root.dataset.done = 'true';
  host.append(root);
  let para = document.createElement('p');
  const caret = document.createElement('span');
  caret.className = 'mmst__caret';
  caret.setAttribute('aria-hidden', 'true');
  root.append(para);
  para.append(caret);
  let timer = 0;
  let cancel: (() => void) | null = null;

  function addWord(word: string) {
    if (word === '\n') {
      para = document.createElement('p');
      root.append(para);
      para.append(caret);
      return;
    }
    const w = document.createElement('span');
    w.className = 'mmst__w';
    w.textContent = word;
    para.insertBefore(w, caret);
  }
  const tokens = (text: string) => text.split(/(\n|\s+)/).filter((s) => s.length).map((s) => (s.includes('\n') ? '\n' : s));

  const api: StreamText = {
    stream(text) {
      cancel?.();
      root.dataset.done = 'false';
      root.setAttribute('aria-busy', 'true');
      const list = tokens(text);
      const step = 1000 / (opts.speed ?? 18);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return new Promise<void>((resolve) => {
        let i = 0;
        cancel = () => {
          clearTimeout(timer);
          resolve();
        };
        if (reduced) {
          list.forEach(addWord);
          api.done();
          return resolve();
        }
        const tick = () => {
          // spaces ride along with the next word
          while (i < list.length && /^\s+$/.test(list[i]!) && list[i] !== '\n') addWord(list[i++]!);
          if (i >= list.length) {
            api.done();
            return resolve();
          }
          addWord(list[i++]!);
          timer = window.setTimeout(tick, step * (0.6 + Math.random() * 0.8));
        };
        tick();
      });
    },
    append(chunk) {
      root.dataset.done = 'false';
      root.setAttribute('aria-busy', 'true');
      tokens(chunk).forEach(addWord);
    },
    done() {
      root.dataset.done = 'true';
      root.setAttribute('aria-busy', 'false');
    },
    clear() {
      cancel?.();
      root.dataset.done = 'true';
      root.innerHTML = '';
      para = document.createElement('p');
      root.append(para);
      para.append(caret);
    },
    destroy() {
      cancel?.();
      clearTimeout(loop);
      root.remove();
    },
  };

  let loop = 0;
  if (opts.autoplay) {
    let n = 0;
    const run = async () => {
      api.clear();
      await api.stream(SAMPLES[n++ % SAMPLES.length]!);
      loop = window.setTimeout(run, 2200);
    };
    void run();
  }
  return api;
}

/** Recolor: Synapse components read --synapse-accent / --synapse-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--synapse-accent': accent, '--synapse-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#0b0820';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#0b0820' : '#ffffff';
}
