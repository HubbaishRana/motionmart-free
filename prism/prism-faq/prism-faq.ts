/*!
 * Prism FAQ · Motionmart · Prism pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * FAQ where opening a question splits a thin white rule into the spectrum, the plus turns into a
 * minus, and the answer slides open with its lines rising in one after another. Native buttons
 * with aria-expanded, so it works with keyboard and screen readers. No dependencies.
 */

export interface PrismQA {
  q: string;
  a: string;
}

export interface PrismFaqOptions {
  heading?: string;
  items?: PrismQA[];
  /** Allow several open at once. Default false. */
  multiple?: boolean;
  /** Index open at start. Default 0. Use -1 for none. */
  open?: number;
}

export interface PrismFaq {
  destroy(): void;
}

const CSS = `
.mmpq,.mmpq *,.mmpq *::before,.mmpq *::after{box-sizing:border-box}
.mmpq{--mmpq-accent:var(--prism-accent,#b9a6ff);width:100%;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:40px;padding:72px 6%;background:#06060b;color:#fff;
font:15.5px/1.55 var(--mm-font-body,system-ui,sans-serif)}
.mmpq h2{margin:0;font:500 clamp(28px,3.2vw,40px)/1.08 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.035em}
.mmpq__side p{margin:14px 0 0;color:rgb(255 255 255/.6)}
.mmpq__side a{color:var(--mmpq-accent)}
.mmpq__i{position:relative}
.mmpq__i::before,.mmpq__i::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px}
.mmpq__i::before{background:rgb(255 255 255/.14)}
.mmpq__i::after{height:2px;background:linear-gradient(90deg,#ff3b3b,#ffe14d,#4dff88,#3bd1ff,#a64dff);transform:scaleX(0);transform-origin:0 50%;transition:transform .7s cubic-bezier(.16,1,.3,1)}
.mmpq__i[data-open]::after{transform:none}
.mmpq__q{display:flex;align-items:center;justify-content:space-between;gap:18px;width:100%;padding:20px 0;border:0;background:none;color:inherit;font:600 17px/1.35 var(--mm-font-display,system-ui,sans-serif);text-align:left;cursor:pointer}
.mmpq__q:focus-visible{outline:2px solid var(--mmpq-accent);outline-offset:2px;border-radius:6px}
.mmpq__pm{position:relative;width:16px;height:16px;flex:none}
.mmpq__pm::before,.mmpq__pm::after{content:"";position:absolute;left:0;top:7px;width:16px;height:2px;border-radius:1px;background:currentColor;transition:transform .45s cubic-bezier(.3,1.5,.5,1)}
.mmpq__pm::after{transform:rotate(90deg)}
[data-open] .mmpq__pm::after{transform:rotate(180deg)}
.mmpq__a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.16,1,.3,1)}
[data-open] .mmpq__a{grid-template-rows:1fr}
.mmpq__a > div{overflow:hidden}
.mmpq__a p{margin:0;padding:0 40px 22px 0;color:rgb(255 255 255/.66);opacity:0;transform:translateY(10px);transition:opacity .3s,transform .5s cubic-bezier(.16,1,.3,1)}
[data-open] .mmpq__a p{opacity:1;transform:none;transition-delay:.12s}
@media (max-width:760px){.mmpq{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.mmpq *{transition:none!important}}
.mmpq ::selection{background:var(--prism-accent,#b9a6ff);color:#0b0820}
.mmpq *{scrollbar-color:rgb(255 255 255/.25) transparent}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmpq-css')) return;
  const s = document.createElement('style');
  s.id = 'mmpq-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const DEFAULT: PrismQA[] = [
  { q: 'Where do the answers come from?', a: 'Every claim links to its source: public research, filings, news and any documents you add. Nothing is shown without one.' },
  { q: 'Can I add my own files?', a: 'Yes. Drop in PDFs, sheets or notes and Prism treats them as sources, kept private to your workspace.' },
  { q: 'How is this different from a chat assistant?', a: 'A chat gives you one answer. Prism splits the question into angles, researches each one, and shows where they disagree.' },
  { q: 'Is my data used for training?', a: 'No. Your questions and files are never used to train models, and you can delete them at any time.' },
  { q: 'Can I cancel any time?', a: 'Yes, from settings, in two clicks. You keep access until the end of the period you paid for.' },
];

let uid = 0;

export function createPrismFaq(host: HTMLElement, opts: PrismFaqOptions = {}): PrismFaq {
  injectCss();
  const id = `mmpq${++uid}`;
  const root = document.createElement('section');
  root.className = 'mmpq';
  root.innerHTML = '<div class="mmpq__side"><h2></h2><p>Still curious? <a href="#">Ask the team</a>, we reply within a day.</p></div><div class="mmpq__l"></div>';
  root.querySelector('h2')!.textContent = opts.heading ?? 'Questions, answered.';
  const list = root.querySelector('.mmpq__l')!;
  const rows = (opts.items ?? DEFAULT).map((it, i) => {
    const d = document.createElement('div');
    d.className = 'mmpq__i';
    d.innerHTML = `<h3 style="margin:0"><button class="mmpq__q" type="button" aria-expanded="false" id="${id}-q${i}" aria-controls="${id}-a${i}"><span></span><i class="mmpq__pm" aria-hidden="true"></i></button></h3>
      <div class="mmpq__a" id="${id}-a${i}" role="region" aria-labelledby="${id}-q${i}"><div><p></p></div></div>`;
    d.querySelector('.mmpq__q span')!.textContent = it.q;
    d.querySelector('p')!.textContent = it.a;
    const b = d.querySelector('button')!;
    b.addEventListener('click', () => toggle(i));
    list.append(d);
    return { d, b, region: d.querySelector('.mmpq__a') as HTMLElement };
  });
  function set(i: number, open: boolean) {
    const r = rows[i]!;
    r.d.toggleAttribute('data-open', open);
    r.b.setAttribute('aria-expanded', String(open));
    r.region.inert = !open;
  }
  function toggle(i: number) {
    const open = !rows[i]!.d.hasAttribute('data-open');
    if (open && !opts.multiple) rows.forEach((_, k) => k !== i && set(k, false));
    set(i, open);
  }
  rows.forEach((_, i) => set(i, i === (opts.open ?? 0)));
  host.append(root);
  return { destroy: () => root.remove() };
}


/** Recolor: Prism components read --prism-accent / --prism-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--prism-accent': accent, '--prism-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#120a2a';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#120a2a' : '#ffffff';
}
