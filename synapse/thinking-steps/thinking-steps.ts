/*!
 * Thinking Steps · Motionmart · Synapse pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * Shows an assistant's progress as a list of steps. The current step shimmers and spins; when it
 * finishes, its check draws itself and the line to the next step fills with light.
 */

export interface ThinkingStepsOptions {
  steps: string[];
  /** Index of the current step. -1 = not started, steps.length = all done. Default 0. */
  current?: number;
  /** Accessible name. Default "Progress". */
  label?: string;
  /** Showcase mode: runs through the steps on a loop. */
  autoplay?: boolean;
}

export interface ThinkingSteps {
  setCurrent(index: number): void;
  next(): void;
  complete(): void;
  reset(): void;
  destroy(): void;
}

const CSS = `
.mmts,.mmts *,.mmts *::before,.mmts *::after{box-sizing:border-box}
.mmts{--mmts-accent:var(--synapse-accent,#9d8cff);margin:0;padding:0;list-style:none;font:15px/1.4 var(--mm-font-body,system-ui,sans-serif);color:var(--mm-text-3,#6b716e)}
.mmts__s{position:relative;display:grid;grid-template-columns:22px 1fr;gap:12px;align-items:start;padding-bottom:18px}
.mmts__s:last-child{padding-bottom:0}
.mmts__dot{position:relative;width:22px;height:22px;display:grid;place-items:center}
.mmts__dot::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--mm-line-strong,rgb(255 255 255/.2));transition:opacity .2s}
.mmts__ring{position:absolute;inset:0;opacity:0}
.mmts__ring circle{fill:none;stroke:var(--mmts-accent);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:14 50}
.mmts__ck{position:absolute;inset:0;fill:none;stroke:var(--mmts-accent);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.mmts__ck path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .45s cubic-bezier(.16,1,.3,1)}
.mmts__line{position:absolute;left:10px;top:24px;bottom:2px;width:2px;border-radius:2px;background:var(--mm-line,rgb(255 255 255/.08));overflow:hidden}
.mmts__s:last-child .mmts__line{display:none}
.mmts__line::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,var(--mmts-accent),color-mix(in oklab,var(--mmts-accent) 30%,transparent));
transform-origin:50% 0;transform:scaleY(0);transition:transform .6s .15s cubic-bezier(.16,1,.3,1)}
.mmts__label{padding-top:1px;transition:color .3s}
.mmts__s[data-state=done] .mmts__label{color:var(--mm-text-2,#a3a9a6)}
.mmts__s[data-state=done] .mmts__dot::before,.mmts__s[data-state=active] .mmts__dot::before{opacity:0}
.mmts__s[data-state=done] .mmts__ck path{stroke-dashoffset:0}
.mmts__s[data-state=done] .mmts__line::after{transform:scaleY(1)}
.mmts__s[data-state=active] .mmts__ring{opacity:1;animation:mmts-spin .9s linear infinite}
.mmts__s[data-state=active] .mmts__label{color:transparent;font-weight:600;
background:linear-gradient(90deg,var(--mm-text,#f2f4f1) 30%,var(--mmts-accent) 50%,var(--mm-text,#f2f4f1) 70%) 0 0/200% 100%;
-webkit-background-clip:text;background-clip:text;animation:mmts-shine 1.6s linear infinite}
@keyframes mmts-spin{to{transform:rotate(1turn)}}
@keyframes mmts-shine{to{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.mmts__s[data-state=active] .mmts__ring,.mmts__s[data-state=active] .mmts__label{animation:none}
.mmts__s[data-state=active] .mmts__label{color:var(--mm-text,#f2f4f1);background:none}}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmts-css')) return;
  const s = document.createElement('style');
  s.id = 'mmts-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

export function createThinkingSteps(host: HTMLElement, opts: ThinkingStepsOptions): ThinkingSteps {
  injectCss();
  let current = opts.current ?? 0;
  const root = document.createElement('ol');
  root.className = 'mmts';
  root.setAttribute('aria-label', opts.label ?? 'Progress');
  const rows = opts.steps.map((label) => {
    const li = document.createElement('li');
    li.className = 'mmts__s';
    li.innerHTML = `
      <span class="mmts__dot" aria-hidden="true">
        <svg class="mmts__ring" viewBox="0 0 22 22"><circle cx="11" cy="11" r="8.5"/></svg>
        <svg class="mmts__ck" viewBox="0 0 22 22"><path pathLength="1" d="m6 11.5 3.2 3.2L16 7.8"/></svg>
      </span>
      <span class="mmts__label"></span><span class="mmts__line" aria-hidden="true"></span>`;
    li.querySelector('.mmts__label')!.textContent = label;
    root.append(li);
    return li;
  });
  host.append(root);

  function sync() {
    rows.forEach((li, i) => {
      const s = i < current ? 'done' : i === current ? 'active' : 'pending';
      li.dataset.state = s;
      li.setAttribute('aria-current', s === 'active' ? 'step' : 'false');
      const lab = li.querySelector('.mmts__label')!;
      lab.setAttribute('aria-label', `${lab.textContent}, ${s === 'done' ? 'done' : s === 'active' ? 'in progress' : 'waiting'}`);
    });
  }
  sync();

  let timer = 0;
  if (opts.autoplay) {
    const step = () => {
      current = current >= rows.length ? 0 : current + 1;
      sync();
      timer = window.setTimeout(step, current >= rows.length ? 2000 : 1300);
    };
    timer = window.setTimeout(step, 1300);
  }

  return {
    setCurrent(i) {
      current = Math.max(-1, Math.min(rows.length, i));
      sync();
    },
    next() {
      current = Math.min(rows.length, current + 1);
      sync();
    },
    complete() {
      current = rows.length;
      sync();
    },
    reset() {
      current = 0;
      sync();
    },
    destroy() {
      clearTimeout(timer);
      root.remove();
    },
  };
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
