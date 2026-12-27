/*!
 * Typing Dots · Motionmart · Chatter pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A typing indicator that moves to a real rhythm. Every keystroke sends a little wave through the
 * dots, so quick bursts make them dance and pauses let them settle; a long pause fades the bubble
 * to "thinking". Type in the box and the dots follow your own fingers, or call `key()` from your
 * socket events. No dependencies.
 */

export interface TypingDotsOptions {
  name?: string;
  theme?: 'dark' | 'light';
  /** Showcase mode: plays a recorded typing rhythm until touched. */
  autoplay?: boolean;
}
export interface TypingDots {
  /** Call on every keystroke you receive. */
  key(): void;
  destroy(): void;
}

const CSS = `
.mmcht{width:360px;max-width:100%;padding:0 0 12px}
.mmcht .mmch-thread{min-height:190px;justify-content:flex-end}
.mmcht__dots{align-self:flex-start;width:max-content;display:flex;align-items:center;gap:5px;height:36px;padding:0 14px;border-radius:18px 18px 18px 4px;background:var(--mmch-in);transform-origin:0 100%;will-change:transform,opacity}
.mmcht__dots i{width:8px;height:8px;border-radius:50%;background:var(--mmch-soft);will-change:transform}
.mmcht__who{margin:6px 0 0 4px;font-size:12px;color:var(--mmch-soft);min-height:16px}
.mmcht__try{margin:0 12px;display:flex;flex-direction:column;gap:6px}
.mmcht__try label{font-size:12px;color:var(--mmch-soft)}
.mmcht__try input{height:40px;padding:0 14px;border:0;border-radius:20px;background:var(--mmch-field);box-shadow:inset 0 0 0 1px var(--mmch-line);outline:0}
.mmcht__try input:focus{box-shadow:inset 0 0 0 1.5px var(--mmch-a)}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmcht-css')) return;
  const s = document.createElement('style');
  s.id = 'mmcht-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
// a recorded rhythm: gaps in seconds between keys (bursts, a pause, a correction)
const RHYTHM = [0.09, 0.07, 0.11, 0.08, 0.06, 0.32, 0.1, 0.07, 0.09, 0.12, 0.08, 1.1, 0.14, 0.09, 0.07, 0.25, 0.08, 0.06, 0.1, 0.09, 1.8];

// ---- Chatter kit (chat surfaces, bubblegum accent, bubbles with morphing tails, springs, loop) ----
const CHATTER_CSS = `
.mmch{--mmch-a:var(--chatter-accent,#ff6fb5);--mmch-ink:var(--chatter-ink,#2a0718);--mmch-bg:#131215;--mmch-field:#0c0b0e;--mmch-raise:#1e1c21;--mmch-in:#25232a;--mmch-text:#f2f0f4;--mmch-soft:#8f8a97;--mmch-line:rgb(242 240 244/.09);--mmch-num:'SF Pro Display','Segoe UI Variable Display','Segoe UI',Roboto,system-ui,sans-serif;
font:15px/1.45 var(--mm-font-body,system-ui,sans-serif);color:var(--mmch-text);-webkit-tap-highlight-color:transparent}
.mmch.is-light{--mmch-bg:#ffffff;--mmch-field:#f4f3f6;--mmch-raise:#ffffff;--mmch-in:#eceaf0;--mmch-text:#17151b;--mmch-soft:#6d6976;--mmch-line:rgb(23 21 27/.1)}
.mmch,.mmch *,.mmch *::before,.mmch *::after{box-sizing:border-box}
:where(.mmch) button,:where(.mmch) input,:where(.mmch) textarea{font:inherit;color:inherit}
.mmch-card{background:var(--mmch-bg);border-radius:22px;box-shadow:inset 0 0 0 1px var(--mmch-line),0 24px 60px -28px rgb(0 0 0/.6)}
.mmch-head{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--mmch-line)}
.mmch-head b{display:block;font-size:14px;font-weight:500}
.mmch-head small{display:block;font-size:12px;color:var(--mmch-soft)}
.mmch-av{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:500;color:#fff}
.mmch-thread{display:flex;flex-direction:column;gap:2px;padding:12px}
.mmch-row{display:flex;flex-direction:column}
.mmch-row.out{align-items:flex-end}
.mmch-b{position:relative;max-width:78%;padding:8px 12px;border-radius:18px;font-size:14px;line-height:1.4;transform-origin:0 100%;will-change:transform;transition:border-radius .3s cubic-bezier(.2,.9,.3,1)}
.mmch-row.in .mmch-b{background:var(--mmch-in)}
.mmch-row.out .mmch-b{background:var(--mmch-a);color:var(--mmch-ink);transform-origin:100% 100%}
.mmch-row.in:not(.is-grouped) .mmch-b{border-bottom-left-radius:4px}
.mmch-row.out:not(.is-grouped) .mmch-b{border-bottom-right-radius:4px}
.mmch-row.in.is-grouped .mmch-b{border-bottom-left-radius:7px}
.mmch-row.out.is-grouped .mmch-b{border-bottom-right-radius:7px}
.mmch-row.in.is-cont .mmch-b{border-top-left-radius:7px}
.mmch-row.out.is-cont .mmch-b{border-top-right-radius:7px}
.mmch-row + .mmch-row:not(.is-cont){margin-top:8px}
.mmch-time{align-self:center;margin:8px 0 4px;font-size:11px;color:var(--mmch-soft)}
.mmch-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:38px;padding:0 14px;border:0;border-radius:12px;background:var(--mmch-a);color:var(--mmch-ink);font-weight:500;cursor:pointer}
.mmch-icon{flex:none;width:38px;height:38px;border:0;border-radius:50%;background:var(--mmch-field);box-shadow:inset 0 0 0 1px var(--mmch-line);color:var(--mmch-soft);display:grid;place-items:center;cursor:pointer}
.mmch-icon:hover{color:var(--mmch-text)}
.mmch button:focus-visible,.mmch [tabindex]:focus-visible,.mmch textarea:focus-visible,.mmch input:focus-visible{outline:2px solid var(--mmch-a);outline-offset:2px}
.mmch-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.mmch *{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`;
function chatterInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmch-css')) return;
  const s = document.createElement('style');
  s.id = 'mmch-css';
  s.textContent = CHATTER_CSS;
  document.head.appendChild(s);
}
/** One spring step for a {x, v} pair (stiffness k, damping c), sub-stepped so it is stable at any frame rate. */
export function chatterSpring(s: { x: number; v: number }, to: number, k: number, c: number, dt: number) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
export const chatterReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Visibility-aware animation loop (pauses off screen). Returns a stop function. */
export function chatterLoop(el: Element, frame: (dt: number, t: number) => void) {
  let raf = 0, last = performance.now(), t = 0, on = true;
  const io = new IntersectionObserver(([e]) => {
    const was = on;
    on = !!e?.isIntersecting;
    if (on && !was) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  });
  io.observe(el);
  function tick(now: number) {
    if (!on) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    frame(dt, t);
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => {
    on = false;
    cancelAnimationFrame(raf);
    io.disconnect();
  };
}
export const chatterEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Element box relative to an ancestor, in the ancestor's own CSS px (divides out any scale). */
export function chatterBox(el: Element, root: HTMLElement) {
  const rr = root.getBoundingClientRect(), r = el.getBoundingClientRect();
  const k = rr.width / root.offsetWidth || 1;
  return { x: (r.left - rr.left) / k, y: (r.top - rr.top) / k, w: r.width / k, h: r.height / k };
}
/** A steady colour per name. */
export function chatterHue(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return `hsl(${h} 55% 48%)`;
}
export const chatterAvatar = (name: string, size = 32) => `<span class="mmch-av" style="width:${size}px;height:${size}px;background:${chatterHue(name)}" aria-hidden="true">${chatterEsc(name[0] ?? '?')}</span>`;
/**
 * Appends a bubble to a thread. Consecutive bubbles from the same side group: the earlier one
 * loses its tail (its corner rounds off) while the new one gets it. Returns the row and a pop
 * spring the caller animates from 0.4 to 1.
 */
export function chatterAppend(thread: HTMLElement, side: 'in' | 'out', html: string) {
  const prev = thread.lastElementChild as HTMLElement | null;
  const row = document.createElement('div');
  row.className = `mmch-row ${side}`;
  if (prev?.classList.contains(side)) {
    row.classList.add('is-cont');
    prev.classList.add('is-grouped');
  }
  row.innerHTML = `<div class="mmch-b">${html}</div>`;
  thread.append(row);
  return { row, b: row.firstElementChild as HTMLElement, pop: { x: chatterReduced() ? 1 : 0.4, v: 0 } };
}
// ---- end Chatter kit ----
export function createTypingDots(host: HTMLElement, opts: TypingDotsOptions = {}): TypingDots {
  chatterInjectCss();
  injectCss();
  const name = opts.name ?? 'Ana';
  const root = document.createElement('div');
  root.className = `mmcht mmch mmch-card${opts.theme === 'light' ? ' is-light' : ''}`;
  root.innerHTML = `<div class="mmch-head">${chatterAvatar(name)}<div><b></b><small>Design team</small></div></div><div class="mmch-thread"><div class="mmch-row in"><div class="mmch-b">Did you see the new mockups?</div></div><div class="mmch-row out" style="margin-top:8px"><div class="mmch-b">Just opened them</div></div><div class="mmch-row in" style="margin-top:8px"><div class="mmcht__dots" role="status" aria-label="${chatterEsc(name)} is typing"><i></i><i></i><i></i></div><span class="mmcht__who"></span></div></div>
<div class="mmcht__try"><label>Type here and the dots follow your rhythm</label><input type="text" placeholder="Start typing…" aria-label="Try typing"></div>`;
  host.append(root);
  root.querySelector('.mmch-head b')!.textContent = name;
  const box = root.querySelector('.mmcht__dots') as HTMLElement;
  const dots = [...box.querySelectorAll<HTMLElement>('i')];
  const who = root.querySelector('.mmcht__who')!;
  const input = root.querySelector('input')!;
  const dy = dots.map(() => ({ x: 0, v: 0 }));
  // pending kicks: [time, dot index]
  const queue: [number, number][] = [];
  let idle = 9, user = false, energy = 0;
  // a keystroke kicks the dots one after another, like a wave
  const key = () => {
    idle = 0;
    energy = Math.min(1.6, energy + 0.35);
    dots.forEach((_, i) => queue.push([performance.now() + i * 70, i]));
  };
  input.addEventListener('keydown', () => ((user = true), key()));
  let t = 0, ri = 0, nextAt = 0.6;
  const shown = { x: 0, v: 0 };
  const stop = chatterLoop(root, (dt) => {
    const still = chatterReduced();
    if (opts.autoplay && !user) {
      t += dt;
      if (t >= nextAt) {
        key();
        nextAt = t + RHYTHM[ri++ % RHYTHM.length]!;
      }
    }
    idle += dt;
    energy *= Math.pow(0.25, dt);
    const now = performance.now();
    queue.sort((a, b) => a[0] - b[0]);
    while (queue.length && queue[0]![0] <= now) {
      const [, i] = queue.shift()!;
      // a kick, not a launch: velocity is capped so fast typing dances instead of flying off
      dy[i]!.v = Math.max(-160, dy[i]!.v - (still ? 0 : 70 + energy * 30));
    }
    dy.forEach((d, i) => {
      chatterSpring(d, 0, 300, 14, dt);
      d.x = Math.max(-9, Math.min(3, d.x));
      dots[i]!.style.transform = `translateY(${d.x.toFixed(2)}px) scale(${(1 - d.x / 60).toFixed(3)})`;
      dots[i]!.style.background = d.x < -2 ? 'var(--mmch-a)' : '';
    });
    // bubble shows while typing, fades to a softer "thinking" on a pause, hides after a long one
    const vis = idle < 3 ? 1 : 0;
    if (still) shown.x = vis;
    else chatterSpring(shown, vis, 200, 18, dt);
    box.style.transform = `scale(${(0.6 + 0.4 * Math.max(0, shown.x)).toFixed(3)})`;
    box.style.opacity = String(Math.max(0, Math.min(1, shown.x)) * (idle > 1.2 ? 0.6 : 1));
    who.textContent = idle < 1.2 ? `${name} is typing…` : idle < 3 ? `${name} is thinking…` : '';
  });
  return {
    key,
    destroy() {
      stop();
      root.remove();
    },
  };
}


/** Recolor: Chatter components read --chatter-accent / --chatter-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--chatter-accent': accent, '--chatter-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#2a0718';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#2a0718' : '#ffffff';
}
