/*!
 * Prism CTA + Footer · Motionmart · Prism pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * The closing section for the Prism landing page: a call to action with a slow spectrum glow
 * drifting behind dark glass, an email capture with inline validation, and a quiet footer.
 */

export interface PrismCtaOptions {
  heading?: string;
  text?: string;
  button?: string;
  /** Footer links. */
  links?: { label: string; href: string }[];
  company?: string;
  onSubmit?: (email: string) => void;
}

export interface PrismCta {
  destroy(): void;
}

const CSS = `
.mmpc,.mmpc *,.mmpc *::before,.mmpc *::after{box-sizing:border-box}
.mmpc{--mmpc-accent:var(--prism-accent,#b9a6ff);width:100%;overflow:hidden;background:#06060b;color:#fff;font:15.5px/1.5 var(--mm-font-body,system-ui,sans-serif)}
.mmpc__band{position:relative;padding:70px 6% 64px;text-align:center;isolation:isolate;overflow:hidden}
.mmpc__glow{position:absolute;left:50%;top:50%;width:900px;height:900px;margin:-450px 0 0 -450px;z-index:-1;border-radius:50%;filter:blur(90px);opacity:.42;
background:conic-gradient(#ff3b3b,#ff8a2a,#ffe14d,#4dff88,#3bd1ff,#4d6bff,#a64dff,#ff3b3b);animation:mmpc-spin 24s linear infinite}
@keyframes mmpc-spin{to{transform:rotate(1turn)}}
.mmpc__band::after{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(60% 70% at 50% 50%,rgb(6 6 11/.35),#06060b 75%)}
.mmpc h2{margin:0 auto;max-width:20ch;font:500 clamp(28px,3.6vw,46px)/1.05 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmpc__band > p{margin:14px auto 30px;max-width:46ch;color:rgb(255 255 255/.7)}
.mmpc form{display:flex;gap:8px;max-width:440px;margin:0 auto}
.mmpc input{flex:1;min-width:0;height:48px;padding:0 16px;border:0;border-radius:12px;background:rgb(255 255 255/.08);color:#fff;font:inherit;
box-shadow:inset 0 0 0 1px rgb(255 255 255/.16);outline:none}
.mmpc input:focus{box-shadow:inset 0 0 0 1.5px var(--mmpc-accent)}
.mmpc input[aria-invalid=true]{box-shadow:inset 0 0 0 1.5px #ff6b6b}
.mmpc button{height:48px;padding:0 20px;border:0;border-radius:12px;cursor:pointer;background:#fff;color:#0b0820;font:600 15px/1 var(--mm-font-body,system-ui,sans-serif)}
.mmpc button:focus-visible{outline:2px solid var(--mmpc-accent);outline-offset:3px}
.mmpc__msg{min-height:22px;margin-top:10px;font-size:14px;color:rgb(255 255 255/.7)}
.mmpc footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding:22px 6%;border-top:1px solid rgb(255 255 255/.08);font-size:14px;color:rgb(255 255 255/.5)}
.mmpc footer nav{display:flex;flex-wrap:wrap;gap:20px}
.mmpc footer a{color:rgb(255 255 255/.66);text-decoration:none}
.mmpc footer a:hover{color:#fff}
@media (prefers-reduced-motion:reduce){.mmpc__glow{animation:none}}
@media (max-width:520px){.mmpc form{flex-direction:column}}
.mmpc ::selection{background:var(--prism-accent,#b9a6ff);color:#0b0820}
.mmpc *{scrollbar-color:rgb(255 255 255/.25) transparent}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmpc-css')) return;
  const s = document.createElement('style');
  s.id = 'mmpc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

export function createPrismCta(host: HTMLElement, opts: PrismCtaOptions = {}): PrismCta {
  injectCss();
  const root = document.createElement('section');
  root.className = 'mmpc';
  root.innerHTML = `
    <div class="mmpc__band"><div class="mmpc__glow" aria-hidden="true"></div><h2></h2><p></p>
      <form novalidate><label class="mmpc__sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)" for="mmpc-e">Work email</label>
        <input id="mmpc-e" type="email" placeholder="you@company.com" autocomplete="email"/><button type="submit"></button></form>
      <div class="mmpc__msg" role="status" aria-live="polite"></div></div>
    <footer><span></span><nav aria-label="Footer"></nav></footer>`;
  root.querySelector('h2')!.textContent = opts.heading ?? 'See your next question in full color.';
  root.querySelector('.mmpc__band > p')!.textContent = opts.text ?? 'Free for your first 50 questions. No card needed.';
  root.querySelector('button')!.textContent = opts.button ?? 'Get early access';
  root.querySelector('footer > span')!.textContent = `© ${new Date().getFullYear()} ${opts.company ?? 'Prism Labs'}`;
  const nav = root.querySelector('footer nav')!;
  for (const l of opts.links ?? [{ label: 'Product', href: '#' }, { label: 'Pricing', href: '#' }, { label: 'Privacy', href: '#' }, { label: 'Contact', href: '#' }]) {
    const a = document.createElement('a');
    a.href = l.href;
    a.textContent = l.label;
    nav.append(a);
  }
  const form = root.querySelector('form')!;
  const input = root.querySelector('input')!;
  const msg = root.querySelector('.mmpc__msg') as HTMLElement;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    input.setAttribute('aria-invalid', String(!ok));
    if (!ok) {
      msg.textContent = 'Enter an email like you@company.com.';
      input.focus();
      return;
    }
    msg.textContent = 'You’re on the list. We’ll email you within a day.';
    opts.onSubmit?.(input.value.trim());
    input.value = '';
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
