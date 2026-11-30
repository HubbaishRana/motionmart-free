/*!
 * Model Picker · Motionmart · Synapse pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * A model switcher: the menu unfolds option by option and a soft highlight glides between them
 * on a spring, following the pointer or the arrow keys. Accessible listbox, Esc to close.
 */

export interface ModelOption {
  id: string;
  name: string;
  /** One short line under the name, e.g. "Fast answers". */
  hint?: string;
}

export interface ModelPickerOptions {
  models: ModelOption[];
  value?: string;
  label?: string;
  onChange?: (id: string) => void;
  /** Showcase mode: opens and picks on a loop. */
  autoplay?: boolean;
}

export interface ModelPicker {
  readonly value: string;
  setValue(id: string): void;
  open(): void;
  close(): void;
  destroy(): void;
}

const CSS = `
.mmmp,.mmmp *,.mmmp *::before,.mmmp *::after{box-sizing:border-box}
.mmmp{--mmmp-accent:var(--synapse-accent,#9d8cff);position:relative;display:inline-block;font:14px/1.3 var(--mm-font-body,system-ui,sans-serif)}
.mmmp__btn{display:inline-flex;align-items:center;gap:10px;height:40px;padding:0 12px 0 14px;border:0;border-radius:12px;cursor:pointer;
background:var(--mm-surface-2,#16191d);color:var(--mm-text,#f2f4f1);box-shadow:inset 0 0 0 1px var(--mm-line,rgb(255 255 255/.08));font:inherit;font-weight:600}
.mmmp__btn:focus-visible{outline:2px solid var(--mmmp-accent);outline-offset:2px}
.mmmp__dot{width:8px;height:8px;border-radius:50%;background:var(--mmmp-accent);box-shadow:0 0 10px var(--mmmp-accent)}
.mmmp__chev{width:16px;height:16px;color:var(--mm-text-3,#6b716e);transition:transform .35s cubic-bezier(.2,1.4,.4,1)}
.mmmp[data-open=true] .mmmp__chev{transform:rotate(180deg)}
.mmmp__menu{position:absolute;left:0;top:calc(100% + 8px);z-index:30;min-width:260px;margin:0;padding:6px;list-style:none;border-radius:14px;
background:var(--mm-surface-1,#0f1114);box-shadow:inset 0 0 0 1px var(--mm-line-strong,rgb(255 255 255/.16)),0 24px 48px -12px rgb(0 0 0/.6);
transform-origin:20% 0;opacity:0;transform:translateY(-6px) scale(.97);pointer-events:none;transition:opacity .18s,transform .3s cubic-bezier(.2,1.3,.4,1)}
.mmmp[data-open=true] .mmmp__menu{opacity:1;transform:none;pointer-events:auto}
.mmmp__hl{position:absolute;left:6px;right:6px;top:0;height:0;border-radius:10px;background:color-mix(in oklab,var(--mmmp-accent) 16%,transparent);
box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--mmmp-accent) 35%,transparent);pointer-events:none}
.mmmp__opt{position:relative;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;cursor:pointer;color:var(--mm-text,#f2f4f1);
opacity:0;transform:translateY(-4px);transition:opacity .2s,transform .35s cubic-bezier(.2,1.3,.4,1)}
.mmmp[data-open=true] .mmmp__opt{opacity:1;transform:none}
.mmmp__opt b{display:block;font-weight:600}
.mmmp__opt small{display:block;color:var(--mm-text-3,#6b716e);font-size:12.5px}
.mmmp__opt .ck{margin-left:auto;width:16px;height:16px;color:var(--mmmp-accent);opacity:0}
.mmmp__opt[aria-selected=true] .ck{opacity:1}
@media (prefers-reduced-motion:reduce){.mmmp__menu,.mmmp__opt,.mmmp__chev{transition:none}}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmmp-css')) return;
  const s = document.createElement('style');
  s.id = 'mmmp-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
let uid = 0;

export function createModelPicker(host: HTMLElement, opts: ModelPickerOptions): ModelPicker {
  injectCss();
  const id = `mmmp${++uid}`;
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let value = opts.value ?? opts.models[0]?.id ?? '';
  let active = 0;
  let isOpen = false;

  const root = document.createElement('div');
  root.className = 'mmmp';
  root.innerHTML = `
    <button class="mmmp__btn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}">
      <span class="mmmp__dot" aria-hidden="true"></span><span class="mmmp__name"></span>
      <svg class="mmmp__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <ul class="mmmp__menu" id="${id}" role="listbox" tabindex="-1"><li class="mmmp__hl" aria-hidden="true"></li></ul>`;
  host.append(root);
  const btn = root.querySelector('.mmmp__btn') as HTMLButtonElement;
  const name = root.querySelector('.mmmp__name') as HTMLSpanElement;
  const menu = root.querySelector('.mmmp__menu') as HTMLUListElement;
  const hl = root.querySelector('.mmmp__hl') as HTMLLIElement;
  btn.setAttribute('aria-label', opts.label ?? 'Model');
  const items = opts.models.map((m, i) => {
    const li = document.createElement('li');
    li.className = 'mmmp__opt';
    li.id = `${id}-${i}`;
    li.setAttribute('role', 'option');
    li.style.transitionDelay = `${40 + i * 35}ms`;
    li.innerHTML = `<span><b></b><small></small></span><svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
    li.querySelector('b')!.textContent = m.name;
    li.querySelector('small')!.textContent = m.hint ?? '';
    li.addEventListener('pointerenter', () => move(i));
    li.addEventListener('click', () => pick(i));
    menu.append(li);
    return li;
  });

  // highlight spring (position + height)
  const y = { x: 0, v: 0 }, h = { x: 0, v: 0 };
  let raf = 0, last = 0;
  const target = () => ({ y: items[active]!.offsetTop, h: items[active]!.offsetHeight });
  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    const t = target();
    for (let s = 0; s < dt; s += 1 / 240) {
      const k = Math.min(1 / 240, dt - s);
      y.v += (-380 * (y.x - t.y) - 26 * y.v) * k;
      y.x += y.v * k;
    }
    hl.style.transform = `translateY(${y.x.toFixed(2)}px)`;
    if (h.x !== t.h) hl.style.height = `${(h.x = t.h)}px`; // height snaps; only transform animates
    const done = Math.abs(y.x - t.y) < 0.1 && Math.abs(y.v) < 1;
    raf = done ? 0 : requestAnimationFrame(tick);
  }
  function kick(snap = false) {
    if (snap || reduced()) {
      const t = target();
      y.x = t.y;
      h.x = t.h;
      y.v = h.v = 0;
      hl.style.transform = `translateY(${t.y}px)`;
      hl.style.height = `${t.h}px`;
      return;
    }
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  function move(i: number) {
    active = Math.max(0, Math.min(items.length - 1, i));
    menu.setAttribute('aria-activedescendant', items[active]!.id);
    kick();
  }
  function sync() {
    const m = opts.models.find((x) => x.id === value);
    name.textContent = m?.name ?? '';
    items.forEach((li, i) => li.setAttribute('aria-selected', String(opts.models[i]!.id === value)));
  }
  function pick(i: number, user = true) {
    value = opts.models[i]!.id;
    sync();
    close();
    btn.focus();
    if (user) opts.onChange?.(value);
  }
  function open() {
    if (isOpen) return;
    isOpen = true;
    root.dataset.open = 'true';
    btn.setAttribute('aria-expanded', 'true');
    active = Math.max(0, opts.models.findIndex((m) => m.id === value));
    menu.setAttribute('aria-activedescendant', items[active]!.id);
    kick(true);
    menu.focus();
  }
  function close() {
    isOpen = false;
    root.dataset.open = 'false';
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', () => (isOpen ? close() : open()));
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      open();
    }
  });
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') move(active + 1);
    else if (e.key === 'ArrowUp') move(active - 1);
    else if (e.key === 'Home') move(0);
    else if (e.key === 'End') move(items.length - 1);
    else if (e.key === 'Enter' || e.key === ' ') pick(active);
    else if (e.key === 'Escape' || e.key === 'Tab') {
      close();
      if (e.key === 'Escape') btn.focus();
      return;
    } else return;
    e.preventDefault();
  });
  const outside = (e: PointerEvent) => isOpen && !root.contains(e.target as Node) && close();
  document.addEventListener('pointerdown', outside);
  sync();
  close();

  let timer = 0;
  if (opts.autoplay) {
    const loop = (step = 0) => {
      const seq = [() => open(), () => move(active + 1), () => move(active + 1), () => pick(active, false), () => {}];
      seq[step % seq.length]!();
      if (step % seq.length === 3 && active >= items.length - 1) value = opts.models[0]!.id;
      timer = window.setTimeout(() => loop(step + 1), step % seq.length === 4 ? 1400 : 650);
    };
    timer = window.setTimeout(() => loop(), 600);
  }

  return {
    get value() {
      return value;
    },
    setValue(v) {
      value = v;
      sync();
    },
    open,
    close,
    destroy() {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      document.removeEventListener('pointerdown', outside);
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
