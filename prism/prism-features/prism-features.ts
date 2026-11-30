/*!
 * Prism Features · Motionmart · Prism pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * The features section for the Prism landing page: three cards whose top edge carries a thin
 * band of light. Hover a card and the band splits into its spectrum and slides across.
 */

export interface PrismFeature {
  title: string;
  text: string;
}

export interface PrismFeaturesOptions {
  heading?: string;
  intro?: string;
  features?: PrismFeature[];
}

export interface PrismFeatures {
  destroy(): void;
}

const CSS = `
.mmpf,.mmpf *,.mmpf *::before,.mmpf *::after{box-sizing:border-box}
.mmpf{--mmpf-accent:var(--prism-accent,#b9a6ff);width:100%;padding:64px 6%;background:#08080d;color:#fff;font:15.5px/1.55 var(--mm-font-body,system-ui,sans-serif)}
.mmpf h2{margin:0;max-width:22ch;font:500 clamp(28px,3.2vw,40px)/1.08 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.035em}
.mmpf > p{margin:14px 0 40px;max-width:56ch;color:rgb(255 255 255/.66)}
.mmpf__grid{display:grid;grid-template-columns:minmax(0,1fr);border-top:1px solid rgb(255 255 255/.12)}
.mmpf__c{position:relative;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:24px;align-items:baseline;padding:26px 0;border-bottom:1px solid rgb(255 255 255/.12);outline:none}
.mmpf__c::before{content:none}
.mmpf__c::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;transform:scaleX(0);transform-origin:0 50%;
background:linear-gradient(90deg,#ff3b3b,#ff8a2a,#ffe14d,#4dff88,#3bd1ff,#4d6bff,#a64dff);transition:transform .9s cubic-bezier(.16,1,.3,1)}
.mmpf__c:hover::after,.mmpf__c:focus-visible::after{transform:none}
.mmpf__c:focus-visible h3{color:var(--mmpf-accent)}
.mmpf__c:hover::before{opacity:0}
.mmpf__c h3{margin:0;font:500 clamp(20px,2.2vw,26px)/1.2 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.02em}
.mmpf__c p{margin:0;max-width:52ch;color:rgb(255 255 255/.66)}

@media (max-width:760px){.mmpf__c{grid-template-columns:1fr;gap:6px}}
@media (prefers-reduced-motion:reduce){.mmpf__c::after{transition:none}}
.mmpf ::selection{background:var(--mmpf-accent);color:#0b0820}
.mmpf *{scrollbar-color:rgb(255 255 255/.25) transparent}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmpf-css')) return;
  const s = document.createElement('style');
  s.id = 'mmpf-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const DEFAULT: PrismFeature[] = [
  { title: 'Ask once', text: 'Write one question. Prism breaks it into the sub-questions an expert would ask.' },
  { title: 'See every angle', text: 'Sources, counter-arguments and numbers come back side by side, never buried.' },
  { title: 'Share the answer', text: 'Turn the result into a brief your team can read in two minutes.' },
];

export function createPrismFeatures(host: HTMLElement, opts: PrismFeaturesOptions = {}): PrismFeatures {
  injectCss();
  const root = document.createElement('section');
  root.className = 'mmpf';
  root.innerHTML = '<h2></h2><p></p><div class="mmpf__grid"></div>';
  root.querySelector('h2')!.textContent = opts.heading ?? 'One question in. A full spectrum of answers out.';
  root.querySelector('p')!.textContent = opts.intro ?? 'Prism does the slow part of research for you, and shows its work.';
  const grid = root.querySelector('.mmpf__grid')!;
  (opts.features ?? DEFAULT).forEach((f) => {
    const c = document.createElement('article');
    c.className = 'mmpf__c';
    c.tabIndex = 0;
    c.innerHTML = '<h3></h3><p></p>';
    c.querySelector('h3')!.textContent = f.title;
    c.querySelector('p')!.textContent = f.text;
    grid.append(c);
  });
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
