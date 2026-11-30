/*!
 * Prism Pricing · Motionmart · Prism pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * Pricing with a prism twist: the recommended plan is framed by a slowly turning ring of
 * spectrum light, and switching monthly / yearly sends a refracted shimmer across every price
 * as it changes. No dependencies.
 */

export interface PrismPlan {
  name: string;
  monthly: number;
  yearly: number;
  text: string;
  features: string[];
  cta: string;
}

export interface PrismPricingOptions {
  heading?: string;
  plans?: PrismPlan[];
  /** Recommended plan index. Default 1. */
  featured?: number;
  onChoose?: (plan: PrismPlan, period: 'monthly' | 'yearly') => void;
}

export interface PrismPricing {
  destroy(): void;
}

const CSS = `
.mmpp2,.mmpp2 *,.mmpp2 *::before,.mmpp2 *::after{box-sizing:border-box}
.mmpp2{--mmpp2-accent:var(--prism-accent,#b9a6ff);--mmpp2-ink:var(--prism-ink,#120a2a);width:100%;padding:72px 6%;background:#08080d;color:#fff;font:15px/1.55 var(--mm-font-body,system-ui,sans-serif)}
.mmpp2__top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:18px;margin-bottom:30px}
.mmpp2 h2{margin:0;max-width:18ch;font:500 clamp(28px,3.2vw,40px)/1.08 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.035em}
.mmpp2__sw{display:flex;align-items:center;gap:12px;font-size:14px;color:rgb(255 255 255/.7)}
.mmpp2__sw button{position:relative;width:52px;height:30px;padding:0;border:0;border-radius:15px;cursor:pointer;background:rgb(255 255 255/.14);transition:background .3s}
.mmpp2__sw button[aria-checked=true]{background:var(--mmpp2-accent)}
.mmpp2__sw button::after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:transform .4s cubic-bezier(.3,1.5,.5,1)}
.mmpp2__sw button[aria-checked=true]::after{transform:translateX(22px)}
.mmpp2__sw button:focus-visible{outline:2px solid var(--mmpp2-accent);outline-offset:3px}
.mmpp2__sw em{font-style:normal;color:var(--mmpp2-accent);font-weight:600}
.mmpp2__g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:stretch}
.mmpp2__c{position:relative;display:flex;flex-direction:column;padding:26px 22px;border-radius:20px;background:#0f0f17;box-shadow:inset 0 0 0 1px rgb(255 255 255/.08);isolation:isolate;overflow:hidden}
.mmpp2__c[data-f]{box-shadow:none}
.mmpp2__ring{position:absolute;inset:0;z-index:-2;border-radius:inherit;overflow:hidden}
.mmpp2__ring::before{content:"";position:absolute;left:50%;top:50%;width:200%;aspect-ratio:1;margin:-100% 0 0 -100%;
background:conic-gradient(#ff3b3b,#ffe14d,#4dff88,#3bd1ff,#a64dff,#ff3b3b);animation:mmpp2-spin 7s linear infinite}
.mmpp2__ring::after{content:"";position:absolute;inset:1.5px;border-radius:19px;background:#0f0f17}
@keyframes mmpp2-spin{to{transform:rotate(1turn)}}
.mmpp2__c h3{margin:0;font:600 17px/1.2 var(--mm-font-display,system-ui,sans-serif)}
.mmpp2__c > p{margin:6px 0 0;color:rgb(255 255 255/.6);font-size:14px;min-height:44px}
.mmpp2__pr{position:relative;display:flex;align-items:baseline;gap:6px;margin:18px 0 6px;overflow:hidden}
.mmpp2__pr b{font:500 46px/1.05 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em;font-variant-numeric:tabular-nums;transition:opacity .2s,transform .5s cubic-bezier(.2,1.3,.4,1)}
.mmpp2__pr[data-swap] b{opacity:0;transform:translateY(-30%)}
.mmpp2__pr span{color:rgb(255 255 255/.55);font-size:13px}
.mmpp2__sh{position:absolute;top:0;bottom:0;left:0;width:60%;pointer-events:none;transform:translateX(-120%);
background:linear-gradient(100deg,transparent,rgb(255 59 59/.0) 20%,rgb(255 225 77/.35) 40%,rgb(77 255 136/.35) 55%,rgb(59 209 255/.35) 70%,transparent)}
.mmpp2__sh[data-go]{transition:transform .9s cubic-bezier(.4,0,.2,1);transform:translateX(220%)}
.mmpp2 ul{margin:14px 0 24px;padding:0;list-style:none;display:grid;gap:8px;font-size:14px;color:rgb(255 255 255/.82)}
.mmpp2 li{display:flex;gap:10px}
.mmpp2 li::before{content:"";flex:none;width:16px;height:16px;margin-top:2px;background:var(--mmpp2-accent);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3 3L13 4.5' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 8.5l3 3L13 4.5' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
.mmpp2__go{margin-top:auto;height:46px;border:0;border-radius:12px;cursor:pointer;font:600 14.5px/1 var(--mm-font-body,system-ui,sans-serif);background:rgb(255 255 255/.08);color:#fff;
box-shadow:inset 0 0 0 1px rgb(255 255 255/.16)}
.mmpp2__c[data-f] .mmpp2__go{background:#fff;color:#0b0820;box-shadow:none}
.mmpp2__go:focus-visible{outline:2px solid var(--mmpp2-accent);outline-offset:3px}
.mmpp2__tag{position:absolute;right:18px;top:22px;padding:3px 9px;border-radius:99px;background:var(--mmpp2-accent);color:var(--mmpp2-ink);font-size:12px;font-weight:600}
@media (max-width:820px){.mmpp2__g{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.mmpp2__ring::before{animation:none}.mmpp2__sh{display:none}}
.mmpp2 ::selection{background:var(--mmpp2-accent);color:#0b0820}
.mmpp2 *{scrollbar-color:rgb(255 255 255/.25) transparent}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmpp2-css')) return;
  const s = document.createElement('style');
  s.id = 'mmpp2-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const DEFAULT: PrismPlan[] = [
  { name: 'Curious', monthly: 0, yearly: 0, text: 'For trying Prism on your own questions.', features: ['50 questions a month', '3 angles per question', 'Shareable briefs'], cta: 'Start free' },
  { name: 'Researcher', monthly: 24, yearly: 19, text: 'For people who make decisions every day.', features: ['Unlimited questions', 'Up to 12 angles', 'Source export', 'Priority models'], cta: 'Start 14-day trial' },
  { name: 'Team', monthly: 64, yearly: 52, text: 'For research and strategy teams.', features: ['Everything in Researcher', 'Shared workspaces', 'SSO and audit log', 'Admin controls'], cta: 'Talk to us' },
];

export function createPrismPricing(host: HTMLElement, opts: PrismPricingOptions = {}): PrismPricing {
  injectCss();
  const plans = opts.plans ?? DEFAULT;
  const featured = opts.featured ?? 1;
  let period: 'monthly' | 'yearly' = 'monthly';
  const root = document.createElement('section');
  root.className = 'mmpp2';
  root.innerHTML = `<div class="mmpp2__top"><h2></h2><div class="mmpp2__sw"><span>Monthly</span><button type="button" role="switch" aria-checked="false" aria-label="Bill yearly"></button><span>Yearly <em>save 20%</em></span></div></div><div class="mmpp2__g"></div>`;
  root.querySelector('h2')!.textContent = opts.heading ?? 'Simple pricing. Every angle included.';
  const grid = root.querySelector('.mmpp2__g')!;
  const cards = plans.map((p, i) => {
    const c = document.createElement('article');
    c.className = 'mmpp2__c';
    c.innerHTML = `${i === featured ? '<span class="mmpp2__ring" aria-hidden="true"></span><span class="mmpp2__tag">Most chosen</span>' : ''}<h3></h3><p></p>
      <div class="mmpp2__pr" aria-live="polite"><b></b><span></span><i class="mmpp2__sh" aria-hidden="true"></i></div><ul></ul><button class="mmpp2__go" type="button"></button>`;
    if (i === featured) c.setAttribute('data-f', '');
    c.querySelector('h3')!.textContent = p.name;
    c.querySelector('p')!.textContent = p.text;
    const ul = c.querySelector('ul')!;
    for (const f of p.features) {
      const li = document.createElement('li');
      li.textContent = f;
      ul.append(li);
    }
    const go = c.querySelector('.mmpp2__go') as HTMLButtonElement;
    go.textContent = p.cta;
    go.addEventListener('click', () => opts.onChoose?.(p, period));
    grid.append(c);
    return { p, pr: c.querySelector('.mmpp2__pr') as HTMLElement, b: c.querySelector('.mmpp2__pr b')!, s: c.querySelector('.mmpp2__pr span')!, sh: c.querySelector('.mmpp2__sh') as HTMLElement };
  });
  const timers: number[] = [];
  const paint = () =>
    cards.forEach((k) => {
      const v = period === 'monthly' ? k.p.monthly : k.p.yearly;
      k.b.textContent = `$${v}`;
      k.s.textContent = v === 0 ? 'free forever' : period === 'monthly' ? 'per month' : 'per month, billed yearly';
    });
  paint();
  const sw = root.querySelector('.mmpp2__sw button') as HTMLButtonElement;
  sw.addEventListener('click', () => {
    period = period === 'monthly' ? 'yearly' : 'monthly';
    sw.setAttribute('aria-checked', String(period === 'yearly'));
    cards.forEach((k, i) => {
      // shimmer sweeps through, the number swaps at its brightest point
      timers.push(
        window.setTimeout(() => {
          k.sh.removeAttribute('data-go');
          void k.sh.offsetWidth;
          k.sh.setAttribute('data-go', '');
          k.pr.setAttribute('data-swap', '');
        }, i * 90),
        window.setTimeout(() => {
          paint();
          k.pr.removeAttribute('data-swap');
        }, i * 90 + 260),
      );
    });
  });
  host.append(root);
  return {
    destroy() {
      timers.forEach(clearTimeout);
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
