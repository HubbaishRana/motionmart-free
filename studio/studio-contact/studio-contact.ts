/*!
 * Studio Contact · Motionmart · Studio website kit
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * The contact page: a project brief form with chip pickers whose highlight springs between
 * options, inline validation, an email you can copy in one click, and a success state where the
 * form folds away and a check mark draws itself. No dependencies.
 */

export interface StudioBrief {
  name: string;
  email: string;
  services: string[];
  budget: string;
  message: string;
}

export interface StudioContactOptions {
  /** Called when a nav or footer link is used. */
  onNavigate?: (page: StudioPage) => void;
  /** Studio name in the nav and footer. */
  studio?: string;
  heading?: string;
  email?: string;
  services?: string[];
  budgets?: string[];
  onSubmit?: (brief: StudioBrief) => void;
}

export interface StudioContact {
  reset(): void;
  destroy(): void;
}

const CSS = `
.mmsck,.mmsck *,.mmsck *::before,.mmsck *::after{box-sizing:border-box}
.mmsck{--mmsck-accent:var(--studio-accent,#ff4d2e);--mmsck-ink:var(--studio-ink,#ffffff);width:100%;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:40px;
padding:48px 5%;border-radius:20px;background:#f3f0e8;color:#15130f;font:16px/1.5 var(--mm-font-body,system-ui,sans-serif)}
.mmsck h2{margin:0;font:500 clamp(36px,5vw,68px)/.95 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmsck h2 em{font-style:normal;color:var(--mmsck-accent)}
.mmsck__side p{margin:18px 0 0;color:#5d574d;max-width:34ch}
.mmsck__mail{display:inline-flex;align-items:center;gap:10px;margin-top:26px;height:48px;padding:0 18px;border:0;border-radius:99px;background:#15130f;color:#f3f0e8;
font:600 15px/1 inherit;font-family:inherit;cursor:pointer;overflow:hidden}
.mmsck__mail span{display:inline-block;transition:transform .45s cubic-bezier(.3,1.5,.5,1),opacity .3s}
.mmsck__mail[data-done] .a{transform:translateY(-140%);opacity:0}
.mmsck__mail .b{position:absolute;transform:translateY(140%);opacity:0}
.mmsck__mail[data-done] .b{transform:none;opacity:1}
.mmsck__mail{position:relative}
.mmsck form{display:grid;gap:22px}
.mmsck label,.mmsck legend{display:block;margin-bottom:8px;font-size:14px;font-weight:600}
.mmsck fieldset{margin:0;padding:0;border:0;min-width:0}
.mmsck input[type=text],.mmsck input[type=email],.mmsck textarea{width:100%;box-sizing:border-box;padding:12px 0;border:0;border-bottom:1.5px solid rgb(21 19 15/.25);
background:none;color:inherit;font:inherit;font-size:18px;outline:none;border-radius:0;transition:border-color .3s}
.mmsck textarea{resize:vertical;min-height:80px}
.mmsck input:focus,.mmsck textarea:focus{border-color:var(--mmsck-accent)}
.mmsck [aria-invalid=true]{border-color:#c62f1a}
.mmsck__err{margin-top:6px;font-size:13px;color:#c62f1a;min-height:18px}
.mmsck__two{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.mmsck__chips{position:relative;display:flex;flex-wrap:wrap;gap:8px}
.mmsck__chips input{position:absolute;opacity:0;pointer-events:none}
.mmsck__chips label{position:relative;z-index:1;margin:0;height:40px;padding:0 16px;border-radius:99px;display:inline-flex;align-items:center;cursor:pointer;
font-weight:500;box-shadow:inset 0 0 0 1.5px rgb(21 19 15/.2);transition:color .3s,box-shadow .3s}
.mmsck__chips input:checked+label{color:var(--mmsck-ink);box-shadow:inset 0 0 0 1.5px transparent}
.mmsck__chips input:focus-visible+label{outline:2px solid var(--mmsck-accent);outline-offset:3px}
.mmsck__multi input:checked+label{background:#15130f;color:#f3f0e8}
.mmsck__hl{position:absolute;left:0;top:0;height:40px;border-radius:99px;background:var(--mmsck-accent);will-change:transform,width;pointer-events:none}
.mmsck__send{justify-self:start;height:52px;padding:0 26px;border:0;border-radius:99px;background:var(--mmsck-accent);color:var(--mmsck-ink);font:600 16px/1 inherit;font-family:inherit;cursor:pointer;
transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.mmsck__send:hover{transform:scale(1.04)}
.mmsck__send:focus-visible,.mmsck__mail:focus-visible{outline:2px solid #15130f;outline-offset:3px}
.mmsck__main{position:relative}
.mmsck__main form{transition:opacity .4s,transform .6s cubic-bezier(.16,1,.3,1)}
.mmsck__main[data-sent] form{opacity:0;transform:translateY(-24px) scale(.97);pointer-events:none}
.mmsck__ok{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;text-align:center;gap:10px;opacity:0;pointer-events:none;transition:opacity .4s .2s}
.mmsck__main[data-sent] .mmsck__ok{opacity:1;pointer-events:auto}
.mmsck__ok svg{width:84px;height:84px}
.mmsck__ok circle{fill:var(--mmsck-accent)}
.mmsck__ok path{fill:none;stroke:var(--mmsck-ink);stroke-width:7;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:60;stroke-dashoffset:60}
.mmsck__main[data-sent] .mmsck__ok path{transition:stroke-dashoffset .6s .55s cubic-bezier(.65,0,.35,1);stroke-dashoffset:0}
.mmsck__ok b{font:500 26px/1.15 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.03em}
.mmsck__ok span{color:#5d574d}
.mmsck__ok button{margin-top:8px;border:0;background:none;color:inherit;text-decoration:underline;text-underline-offset:4px;font:inherit;cursor:pointer}
@media (max-width:760px){.mmsck{grid-template-columns:1fr}.mmsck__two{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.mmsck *{transition:none!important}}
.mmsk2{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;padding:0 5% 56px;background:#f3f0e8;color:#15130f;font:15px/1.5 var(--mm-font-body,system-ui,sans-serif)}
.mmsk2 article{padding:22px;border-radius:16px;background:#e9e4d8}
.mmsk2 small{font-weight:600;color:var(--studio-accent,#ff4d2e)}
.mmsk2 b{display:block;margin-top:6px;font:500 24px/1.1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.03em}
.mmsk2 time{display:block;margin-top:14px;font:500 34px/1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.mmsk2 time i{font-style:normal;animation:mmsk2-b 1s steps(1) infinite}
@keyframes mmsk2-b{50%{opacity:0}}
.mmsk2 p{margin:8px 0 0;color:#5d574d;font-size:14px}
@media (max-width:760px){.mmsk2{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.mmsk2 time i{animation:none}}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmsck-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsck-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

let uid = 0;

// ---- site chrome shared by every Studio page (nav + footer) ----
export type StudioPage = 'home' | 'work' | 'case' | 'about' | 'contact';

const CHROME_CSS = `
.mmsx{--mmsx-accent:var(--studio-accent,#ff4d2e);--mmsx-ink:var(--studio-ink,#ffffff);width:100%;background:#f3f0e8;color:#15130f;font:16px/1.5 var(--mm-font-body,system-ui,sans-serif)}
.mmsx > *{border-radius:0!important}
.mmsx ::selection{background:var(--mmsx-accent);color:#fff}
.mmsx__nav{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 5%;background:rgb(243 240 232/.86);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.mmsx__logo{border:0;padding:0;background:none;color:inherit;cursor:pointer;font:700 19px/1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.03em}
.mmsx__logo i{display:inline-block;width:9px;height:9px;margin-left:3px;border-radius:50%;background:var(--mmsx-accent)}
.mmsx__links{display:flex;gap:6px}
.mmsx__links button{position:relative;height:36px;padding:0 12px;border:0;background:none;color:inherit;font:500 15px/1 inherit;font-family:inherit;cursor:pointer}
.mmsx__links button::after{content:"";position:absolute;left:12px;right:12px;bottom:6px;height:1.5px;background:currentColor;transform:scaleX(0);transform-origin:100% 50%;transition:transform .45s cubic-bezier(.16,1,.3,1)}
.mmsx__links button:hover::after,.mmsx__links button[aria-current=page]::after{transform:scaleX(1);transform-origin:0 50%}
.mmsx__links button[aria-current=page]{color:var(--mmsx-accent)}
.mmsx__cta{height:40px;padding:0 16px;border:0;border-radius:99px;background:#15130f;color:#f3f0e8;font:600 14px/1 inherit;font-family:inherit;cursor:pointer;transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.mmsx__cta:hover{transform:scale(1.05)}
.mmsx button:focus-visible{outline:2px solid var(--mmsx-accent);outline-offset:3px}
.mmsx__foot{background:#15130f;color:#f3f0e8;padding:56px 5% 26px}
.mmsx__big{display:block;width:100%;border:0;padding:0;background:none;color:inherit;text-align:left;cursor:pointer;font:500 clamp(40px,8vw,112px)/.92 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmsx__big span{display:inline-block;transition:transform .6s cubic-bezier(.16,1,.3,1),color .3s}
.mmsx__big:hover span{transform:translateX(18px);color:var(--mmsx-accent)}
.mmsx__fcols{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:24px;margin-top:44px;padding-top:24px;border-top:1px solid rgb(243 240 232/.16);font-size:14px;color:rgb(243 240 232/.6)}
.mmsx__fcols b{display:block;margin-bottom:8px;color:#f3f0e8;font-weight:600}
.mmsx__fcols a{display:block;color:inherit;text-decoration:none;padding:2px 0}
.mmsx__fcols a:hover{color:#f3f0e8}
.mmsx__base{display:flex;justify-content:space-between;gap:16px;margin-top:34px;font-size:13px;color:rgb(243 240 232/.45)}
@media (max-width:720px){.mmsx__links{display:none}.mmsx__fcols{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.mmsx *{transition:none!important}}
`;

function injectChrome() {
  if (typeof document === 'undefined' || document.getElementById('mmsx-css')) return;
  const s = document.createElement('style');
  s.id = 'mmsx-css';
  s.textContent = CHROME_CSS;
  document.head.appendChild(s);
}

/** Wraps a page body with the studio nav and footer. Links call onNavigate(page). */
function studioPage(body: HTMLElement, active: StudioPage, studio: string, onNavigate?: (p: StudioPage) => void): HTMLElement {
  injectChrome();
  const page = document.createElement('div');
  page.className = 'mmsx';
  const go = (p: StudioPage) => onNavigate?.(p);
  const nav = document.createElement('header');
  nav.className = 'mmsx__nav';
  nav.innerHTML = '<button class="mmsx__logo" type="button"></button><nav class="mmsx__links" aria-label="Main"></nav><button class="mmsx__cta" type="button">Start a project</button>';
  const logo = nav.querySelector('.mmsx__logo') as HTMLButtonElement;
  logo.textContent = studio;
  logo.append(document.createElement('i'));
  logo.setAttribute('aria-label', `${studio}, home`);
  logo.addEventListener('click', () => go('home'));
  const links = nav.querySelector('nav')!;
  for (const [p, label] of [['work', 'Work'], ['about', 'About'], ['contact', 'Contact']] as const) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    if (p === active || (active === 'case' && p === 'work')) b.setAttribute('aria-current', 'page');
    b.addEventListener('click', () => go(p));
    links.append(b);
  }
  nav.querySelector('.mmsx__cta')!.addEventListener('click', () => go('contact'));
  const foot = document.createElement('footer');
  foot.className = 'mmsx__foot';
  foot.innerHTML = `<button class="mmsx__big" type="button"><span>Have an idea?</span><br><span>Let’s talk →</span></button>
    <div class="mmsx__fcols"><div><b></b>Independent design studio.<br>Lisbon · Toronto · remote</div>
    <div><b>Studio</b><a href="#">Work</a><a href="#">About</a><a href="#">Careers</a></div>
    <div><b>Follow</b><a href="#">Newsletter</a><a href="#">Journal</a><a href="#">Dribbble</a></div>
    <div><b>Say hello</b><a href="#">hello@foldstudio.co</a><a href="#">+351 210 000 000</a></div></div>
    <div class="mmsx__base"><span></span><span>Made with care, not templates.</span></div>`;
  foot.querySelector('.mmsx__fcols b')!.textContent = studio;
  foot.querySelector('.mmsx__base span')!.textContent = `© ${new Date().getFullYear()} ${studio}`;
  foot.querySelector('.mmsx__big')!.addEventListener('click', () => go('contact'));
  const [w, a] = Array.from(foot.querySelectorAll<HTMLAnchorElement>('.mmsx__fcols div:nth-child(2) a'));
  w!.addEventListener('click', (e) => (e.preventDefault(), go('work')));
  a!.addEventListener('click', (e) => (e.preventDefault(), go('about')));
  page.append(nav, body, foot);
  return page;
}
// ---- end site chrome ----

export function createStudioContact(host: HTMLElement, opts: StudioContactOptions = {}): StudioContact {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const id = `mmsck${++uid}`;
  const email = opts.email ?? 'hello@foldstudio.co';
  const services = opts.services ?? ['Brand identity', 'Website', 'Product', 'Motion'];
  const budgets = opts.budgets ?? ['Under $20k', '$20–50k', '$50–100k', '$100k+'];
  const root = document.createElement('section');
  root.className = 'mmsck';
  const chip = (type: string, name: string, v: string, i: number) =>
    `<input type="${type}" name="${name}" id="${id}-${name}-${i}" value="${v.replace(/"/g, '&quot;')}"${type === 'radio' && i === 1 ? ' checked' : ''}/><label for="${id}-${name}-${i}">${v.replace(/[<&]/g, '')}</label>`;
  root.innerHTML = `<div class="mmsck__side"><h2></h2><p>Tell us a little about the project. We reply to every message within two working days.</p>
      <button class="mmsck__mail" type="button"><span class="a"></span><span class="b">Copied to clipboard</span></button></div>
    <div class="mmsck__main"><form novalidate>
      <div class="mmsck__two"><div><label for="${id}-n">Your name</label><input type="text" id="${id}-n" autocomplete="name"/><div class="mmsck__err" id="${id}-ne"></div></div>
        <div><label for="${id}-e">Email</label><input type="email" id="${id}-e" autocomplete="email"/><div class="mmsck__err" id="${id}-ee"></div></div></div>
      <fieldset><legend>What do you need?</legend><div class="mmsck__chips mmsck__multi">${services.map((s, i) => chip('checkbox', 'svc', s, i)).join('')}</div></fieldset>
      <fieldset><legend>Budget</legend><div class="mmsck__chips mmsck__budget"><span class="mmsck__hl" aria-hidden="true"></span>${budgets.map((b, i) => chip('radio', 'budget', b, i)).join('')}</div></fieldset>
      <div><label for="${id}-m">About the project</label><textarea id="${id}-m" rows="3"></textarea></div>
      <button class="mmsck__send" type="submit">Send brief</button></form>
      <div class="mmsck__ok" role="status" aria-live="polite"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="42"/><path d="M25 43l11 11 23-24"/></svg><b></b><span>We’ll be in touch within two days.</span><button type="button">Send another</button></div></div>`;
  const h2 = root.querySelector('h2')!;
  const head = opts.heading ?? 'Let’s make *something good.*';
  head.split(/(\*[^*]+\*)/).forEach((part) => {
    if (!part) return;
    if (part.startsWith('*')) {
      const em = document.createElement('em');
      em.textContent = part.slice(1, -1);
      h2.append(em);
    } else h2.append(part);
  });
  const mail = root.querySelector('.mmsck__mail') as HTMLButtonElement;
  mail.querySelector('.a')!.textContent = email;
  mail.setAttribute('aria-label', `Copy ${email}`);
  let mailT = 0;
  mail.addEventListener('click', () => {
    navigator.clipboard?.writeText(email).catch(() => {});
    mail.setAttribute('data-done', '');
    clearTimeout(mailT);
    mailT = window.setTimeout(() => mail.removeAttribute('data-done'), 1800);
  });
  const offices = document.createElement('section');
  offices.className = 'mmsk2';
  offices.setAttribute('aria-label', 'Studios');
  const OFFICES = [
    { city: 'Lisbon', tz: 'Europe/Lisbon', addr: 'Rua da Boavista 84, 1200-066' },
    { city: 'Toronto', tz: 'America/Toronto', addr: '401 Richmond St W, M5V 3A8' },
    { city: 'Remote', tz: 'UTC', addr: 'Six people across four time zones' },
  ];
  const clocks = OFFICES.map((o) => {
    const a = document.createElement('article');
    a.innerHTML = '<small>Studio</small><b></b><time></time><p></p>';
    a.querySelector('b')!.textContent = o.city;
    a.querySelector('p')!.textContent = o.addr;
    offices.append(a);
    return { t: a.querySelector('time')!, tz: o.tz };
  });
  const tickClock = () =>
    clocks.forEach((c) => {
      const [h, m] = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: c.tz }).format(new Date()).split(':');
      c.t.innerHTML = `${h}<i>:</i>${m}`;
      c.t.setAttribute('aria-label', `Local time ${h}:${m}`);
    });
  tickClock();
  const clockT = window.setInterval(tickClock, 10000);
  const page = studioPage(root, 'contact', opts.studio ?? 'Fold Studio', (p) => opts.onNavigate?.(p));
  root.after(offices);
  host.append(page);

  // budget highlight springs to the checked chip
  const wrap = root.querySelector('.mmsck__budget') as HTMLElement;
  const hl = root.querySelector('.mmsck__hl') as HTMLElement;
  const B = { x: 0, y: 0, w: 0, vx: 0, vy: 0, vw: 0, tx: 0, ty: 0, tw: 0, init: false };
  const aim = () => {
    const inp = wrap.querySelector<HTMLInputElement>('input:checked');
    const lab = inp?.nextElementSibling as HTMLElement | null;
    if (!lab) return;
    B.tx = lab.offsetLeft;
    B.ty = lab.offsetTop;
    B.tw = lab.offsetWidth;
    if (!B.init || reduced()) {
      B.x = B.tx;
      B.y = B.ty;
      B.w = B.tw;
      B.init = lab.offsetWidth > 0;
    }
  };
  wrap.addEventListener('change', aim);
  let raf = 0, last = performance.now();
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    if (!B.init) aim();
    for (let s = 0; s < dt; s += 1 / 240) {
      const h = Math.min(1 / 240, dt - s);
      B.vx += (-280 * (B.x - B.tx) - 24 * B.vx) * h;
      B.vy += (-280 * (B.y - B.ty) - 24 * B.vy) * h;
      B.vw += (-280 * (B.w - B.tw) - 24 * B.vw) * h;
      B.x += B.vx * h;
      B.y += B.vy * h;
      B.w += B.vw * h;
    }
    // the highlight stretches a little while it travels
    const stretch = Math.min(0.25, Math.abs(B.vx) / 3000);
    hl.style.transform = `translate(${B.x.toFixed(1)}px, ${B.y.toFixed(1)}px) scaleY(${(1 - stretch * 0.4).toFixed(3)})`;
    hl.style.width = `${(B.w * (1 + stretch)).toFixed(1)}px`;
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  const ro = new ResizeObserver(() => {
    B.init = false;
  });
  ro.observe(wrap);

  const main = root.querySelector('.mmsck__main') as HTMLElement;
  const form = root.querySelector('form')!;
  const nameI = root.querySelector(`#${id}-n`) as HTMLInputElement;
  const mailI = root.querySelector(`#${id}-e`) as HTMLInputElement;
  const msgI = root.querySelector(`#${id}-m`) as HTMLTextAreaElement;
  const err = (inp: HTMLInputElement, el: string, text: string) => {
    inp.setAttribute('aria-invalid', String(!!text));
    inp.setAttribute('aria-describedby', el);
    root.querySelector(`#${el}`)!.textContent = text;
    return !text;
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const okN = err(nameI, `${id}-ne`, nameI.value.trim() ? '' : 'Add your name.');
    const okE = err(mailI, `${id}-ee`, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailI.value.trim()) ? '' : 'Add an email we can reply to.');
    if (!okN) return nameI.focus();
    if (!okE) return mailI.focus();
    const brief: StudioBrief = {
      name: nameI.value.trim(),
      email: mailI.value.trim(),
      services: Array.from(root.querySelectorAll<HTMLInputElement>('input[name=svc]:checked')).map((i) => i.value),
      budget: root.querySelector<HTMLInputElement>('input[name=budget]:checked')?.value ?? '',
      message: msgI.value.trim(),
    };
    root.querySelector('.mmsck__ok b')!.textContent = `Thanks, ${brief.name.split(' ')[0]}.`;
    main.setAttribute('data-sent', '');
    (root.querySelector('.mmsck__ok button') as HTMLElement).focus({ preventScroll: true });
    opts.onSubmit?.(brief);
  });
  const reset = () => {
    form.reset();
    main.removeAttribute('data-sent');
    B.init = false;
  };
  root.querySelector('.mmsck__ok button')!.addEventListener('click', reset);

  return {
    reset,
    destroy() {
      cancelAnimationFrame(raf);
      clearTimeout(mailT);
      clearInterval(clockT);
      ro.disconnect();
      page.remove();
    },
  };
}


/** Recolor: Studio components read --studio-accent / --studio-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--studio-accent': accent, '--studio-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#15130f';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#15130f' : '#ffffff';
}
