/*!
 * Split Flap · Motionmart · Kinetic Type pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A headline word that rotates like an airport departures board: every letter flips through
 * the alphabet on its own hinge until it lands, with a staggered, mechanical rhythm.
 */

export interface SplitFlapOptions {
  /** Words to cycle through. */
  words?: string[];
  /** Text before the flapping word, e.g. "Ship". */
  prefix?: string;
  /** ms each word stays fully shown, counted from when its last flap lands. Default 2600. */
  interval?: number;
  /** Font size in px. Default 56. */
  size?: number;
}

export interface SplitFlap {
  show(word: string): void;
  destroy(): void;
}

const GLYPHS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,!?-&';
const CSS = `
.mmsf,.mmsf *,.mmsf *::before,.mmsf *::after{box-sizing:border-box}
.mmsf{--mmsf-accent:var(--kinetic-accent,#ffcf5c);display:flex;flex-wrap:wrap;align-items:center;gap:.3em;font:500 var(--mmsf-size,56px)/1 var(--mm-font-display,system-ui,sans-serif);
letter-spacing:-.02em;color:var(--mm-text,#f2f4f1)}
.mmsf__word{display:inline-flex;gap:.06em;perspective:400px}
.mmsf__c{position:relative;width:.72em;height:1.1em;font-family:var(--mm-font-mono,ui-monospace,monospace);font-weight:500;font-size:.82em;color:var(--mmsf-accent)}
.mmsf__h{position:absolute;left:0;right:0;height:50%;overflow:hidden;background:linear-gradient(#1d2128,#15181d);display:flex;justify-content:center}
.mmsf__h span{position:absolute;line-height:1.1em}
.mmsf__t{top:0;border-radius:.12em .12em 0 0;box-shadow:inset 0 -1px 0 rgb(0 0 0/.6)}
.mmsf__t span{top:0}
.mmsf__b{bottom:0;border-radius:0 0 .12em .12em}
.mmsf__b span{bottom:0}
.mmsf__flap{z-index:2;transform-origin:50% 100%;backface-visibility:hidden}
:where([data-theme=light]) .mmsf__h{background:linear-gradient(#2a2f37,#1e2228)}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsf-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsf-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

export function createSplitFlap(host: HTMLElement, opts: SplitFlapOptions = {}): SplitFlap {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const words = (opts.words ?? ['FASTER', 'BOLDER', 'SMOOTHER', 'TODAY']).map((w) => w.toUpperCase());
  const len = Math.max(...words.map((w) => w.length));
  const root = document.createElement('div');
  root.className = 'mmsf';
  root.style.setProperty('--mmsf-size', `${opts.size ?? 56}px`);
  const sr = document.createElement('span');
  sr.className = 'mm-sr';
  sr.setAttribute('aria-live', 'polite');
  sr.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
  if (opts.prefix) {
    const p = document.createElement('span');
    p.textContent = opts.prefix;
    p.setAttribute('aria-hidden', 'true');
    root.append(p);
  }
  const word = document.createElement('span');
  word.className = 'mmsf__word';
  word.setAttribute('aria-hidden', 'true');
  root.append(word, sr);
  host.append(root);

  const cells = Array.from({ length: len }, () => {
    const c = document.createElement('span');
    c.className = 'mmsf__c';
    c.innerHTML = `<span class="mmsf__h mmsf__t"><span></span></span><span class="mmsf__h mmsf__b"><span></span></span>`;
    word.append(c);
    return { el: c, ch: ' ', timer: 0 };
  });
  const setFace = (cell: (typeof cells)[number], ch: string) => {
    cell.el.querySelectorAll('.mmsf__h > span').forEach((s) => (s.textContent = ch));
    cell.ch = ch;
  };

  function flip(cell: (typeof cells)[number], next: string) {
    const top = cell.el.querySelector('.mmsf__t')!;
    const flap = top.cloneNode(true) as HTMLElement;
    flap.classList.add('mmsf__flap');
    (cell.el.querySelector('.mmsf__t > span') as HTMLElement).textContent = next; // new top behind the flap
    cell.el.append(flap);
    flap.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(-90deg)' }], { duration: 70, easing: 'ease-in' }).onfinish = () => {
      flap.remove();
      (cell.el.querySelector('.mmsf__b > span') as HTMLElement).textContent = next;
      cell.ch = next;
    };
  }

  // The hold starts when the LAST flap has landed, so every word stays fully readable for `interval` ms.
  // (A fixed setInterval restarted the board while letters were still walking the alphabet, so a word was
  // readable for well under a second and a still frame always caught it mid-flip.)
  let n = 0;
  let loop = 0;
  const next = () => show(words[n++ % words.length]!);
  function show(target: string) {
    clearTimeout(loop);
    const t = target.toUpperCase().padEnd(len).slice(0, len);
    sr.textContent = `${opts.prefix ? `${opts.prefix} ` : ''}${target}`;
    let pending = cells.length;
    const landed = () => {
      if (--pending === 0) loop = window.setTimeout(next, opts.interval ?? 2600);
    };
    cells.forEach((cell, i) => {
      clearTimeout(cell.timer);
      const goal = GLYPHS.includes(t[i]!) ? t[i]! : ' ';
      if (reduced()) return (setFace(cell, goal), landed());
      // walk forward through the alphabet to the goal letter, one flap at a time
      let k = GLYPHS.indexOf(cell.ch);
      const step = () => {
        if (GLYPHS[k] === goal) return landed();
        k = (k + 1) % GLYPHS.length;
        flip(cell, GLYPHS[k]!);
        cell.timer = window.setTimeout(step, 78);
      };
      cell.timer = window.setTimeout(step, i * 55);
    });
  }

  next();

  return {
    show,
    destroy() {
      clearTimeout(loop);
      cells.forEach((c) => clearTimeout(c.timer));
      root.remove();
    },
  };
}


/** Recolor: Kinetic Type components read --kinetic-accent / --kinetic-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--kinetic-accent': accent, '--kinetic-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#1a1200';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#1a1200' : '#ffffff';
}
