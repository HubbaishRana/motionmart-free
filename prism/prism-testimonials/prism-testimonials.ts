/*!
 * Prism Testimonials · Motionmart · Prism pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * A wall of quotes in two rows drifting in opposite directions. Hover a card and the wall slows
 * to a stop while a spectrum edge lights the card from wherever your cursor is. No dependencies.
 */

export interface PrismQuote {
  quote: string;
  name: string;
  role: string;
}

export interface PrismTestimonialsOptions {
  heading?: string;
  quotes?: PrismQuote[];
}

export interface PrismTestimonials {
  destroy(): void;
}

const CSS = `
.mmpt,.mmpt *,.mmpt *::before,.mmpt *::after{box-sizing:border-box}
.mmpt{--mmpt-accent:var(--prism-accent,#b9a6ff);width:100%;padding:72px 0;background:#06060b;color:#fff;font:15px/1.55 var(--mm-font-body,system-ui,sans-serif);overflow:hidden;contain:inline-size}
.mmpt h2{margin:0 6% 34px;max-width:20ch;font:500 clamp(28px,3.2vw,40px)/1.08 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.035em}
.mmpt__row{display:flex;gap:14px;width:max-content;will-change:transform}
.mmpt__row + .mmpt__row{margin-top:14px}
.mmpt__c{position:relative;width:330px;flex:none;margin:0;padding:22px;border-radius:18px;background:#0e0e15;isolation:isolate}
.mmpt__c::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;z-index:-1;
background:radial-gradient(220px circle at var(--x,-300px) var(--y,-300px),#ff3b3b,#ffe14d 25%,#4dff88 45%,#3bd1ff 65%,#a64dff 85%,rgb(255 255 255/.1) 100%);
-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.mmpt__c q{display:block;quotes:"“" "”";color:rgb(255 255 255/.86)}
.mmpt__c figcaption{display:flex;align-items:center;gap:10px;margin-top:16px;font-size:13.5px;color:rgb(255 255 255/.55)}
.mmpt__c figcaption b{display:block;color:#fff;font-weight:600}
.mmpt__av{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;font-weight:700;color:#0b0820;background:var(--mmpt-accent)}
.mmpt ::selection{background:var(--prism-accent,#b9a6ff);color:#0b0820}
.mmpt *{scrollbar-color:rgb(255 255 255/.25) transparent}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmpt-css')) return;
  const s = document.createElement('style');
  s.id = 'mmpt-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const DEFAULT: PrismQuote[] = [
  { quote: 'It found the two risks our team had missed for a month. In an afternoon.', name: 'Maya Okafor', role: 'Strategy lead, Northwind' },
  { quote: 'I ask it the questions I used to send to an analyst. The brief is better.', name: 'Daniel Reyes', role: 'Founder, Arcway' },
  { quote: 'Sources next to every claim. That alone got legal to approve it.', name: 'Priya Natarajan', role: 'Head of research, Quill' },
  { quote: 'Our weekly market review went from a day to forty minutes.', name: 'Tomás Lindqvist', role: 'Analyst, Tidewater' },
  { quote: 'The split view changed how our team argues. We argue about the right things now.', name: 'Aiko Mori', role: 'Product, Lumen' },
  { quote: 'Feels like a research team that never gets tired of my questions.', name: 'Leah Adler', role: 'Investor, Parcel Ventures' },
];

export function createPrismTestimonials(host: HTMLElement, opts: PrismTestimonialsOptions = {}): PrismTestimonials {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const quotes = opts.quotes ?? DEFAULT;
  const root = document.createElement('section');
  root.className = 'mmpt';
  root.innerHTML = '<h2></h2><div class="mmpt__row"></div><div class="mmpt__row"></div>';
  root.querySelector('h2')!.textContent = opts.heading ?? 'Teams who stopped guessing.';
  const rows = Array.from(root.querySelectorAll<HTMLElement>('.mmpt__row'));
  const half = Math.ceil(quotes.length / 2);
  const make = (q: PrismQuote, dup: boolean) => {
    const f = document.createElement('figure');
    f.className = 'mmpt__c';
    if (dup) f.setAttribute('aria-hidden', 'true');
    f.innerHTML = '<q></q><figcaption><span class="mmpt__av" aria-hidden="true"></span><span><b></b><span></span></span></figcaption>';
    f.querySelector('q')!.textContent = q.quote;
    f.querySelector('b')!.textContent = q.name;
    f.querySelector('figcaption > span:last-child > span')!.textContent = q.role;
    f.querySelector('.mmpt__av')!.textContent = q.name[0] ?? '';
    return f;
  };
  [quotes.slice(0, half), quotes.slice(half)].forEach((set, r) => {
    // two copies so the loop is seamless
    for (const dup of [false, true]) for (const q of set) rows[r]!.append(make(q, dup));
  });
  host.append(root);

  const off = [0, 0];
  let speed = 1, target = 1, raf = 0, last = performance.now();
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    speed += (target - speed) * Math.min(1, dt * 4);
    if (!reduced())
      rows.forEach((row, i) => {
        const w = row.scrollWidth / 2;
        off[i] = (off[i]! + (i ? 1 : -1) * 34 * speed * dt) % w;
        const x = i ? off[i]! - w : off[i]!;
        row.style.transform = `translateX(${x.toFixed(1)}px)`;
      });
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  root.addEventListener('pointermove', (e) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>('.mmpt__c');
    target = card ? 0 : 1;
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - r.left}px`);
      card.style.setProperty('--y', `${e.clientY - r.top}px`);
    }
  });
  root.addEventListener('pointerout', (e) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>('.mmpt__c');
    if (card && !card.contains(e.relatedTarget as Node)) {
      card.style.removeProperty('--x');
      card.style.removeProperty('--y');
    }
  });
  root.addEventListener('pointerleave', () => (target = 1));

  return {
    destroy() {
      cancelAnimationFrame(raf);
      root.remove();
    },
  };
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
