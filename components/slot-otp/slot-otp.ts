/*!
 * Slot OTP · Motionmart · Latch pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A one-time code field where every digit drops into its slot and bounces once. Paste fills the
 * slots in a cascade. A wrong code shakes the row and pops the digits out; a right code closes the
 * gaps so the slots fuse into one pill with a tick. One real input (autocomplete="one-time-code")
 * sits over the slots, so SMS autofill, paste and screen readers all work. No dependencies.
 */

export interface SlotOtpOptions {
  /** Number of digits (4–8). Default 6. */
  length?: number;
  title?: string;
  /** Line under the title. */
  hint?: string;
  /** Check a full code. Return or resolve true when it is right. Default: accepts 428913. */
  verify?: (code: string) => boolean | Promise<boolean>;
  /** Called once the code is verified. */
  onComplete?: (code: string) => void;
  theme?: 'dark' | 'light';
  /** Showcase mode: types a wrong code, then the right one, until touched. */
  autoplay?: boolean;
}
export interface SlotOtp {
  readonly value: string;
  clear(): void;
  destroy(): void;
}

const CSS = `
.mmlko{width:420px;max-width:100%;padding:24px;text-align:center}
.mmlko__ic{width:46px;height:46px;margin:0 auto 14px;border-radius:14px;display:grid;place-items:center;background:color-mix(in srgb,var(--mmlk-a) 16%,transparent);color:var(--mmlk-a)}
.mmlko p{margin:6px 0 0;font-size:14px;color:var(--mmlk-soft);text-wrap:balance}
.mmlko__row{position:relative;height:64px;margin:22px auto 0}
.mmlko__in{position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;padding:0;font-size:16px;cursor:text;z-index:2;caret-color:transparent}
.mmlko__s{position:absolute;top:0;height:64px;border-radius:14px;background:var(--mmlk-field);box-shadow:inset 0 0 0 1px var(--mmlk-line),inset 0 3px 6px rgb(0 0 0/.25);will-change:transform;transition:box-shadow .2s,background .3s,border-radius .3s}
.mmlko__s.is-cur{box-shadow:inset 0 0 0 1.5px var(--mmlk-a),0 0 0 4px color-mix(in srgb,var(--mmlk-a) 18%,transparent)}
.mmlko__s.is-cur::after{content:"";position:absolute;left:50%;top:20px;width:2px;height:24px;margin-left:-1px;border-radius:1px;background:var(--mmlk-a);animation:mmlko-blink 1s steps(2) infinite}
.mmlko__s.is-bad{box-shadow:inset 0 0 0 1.5px var(--mmlk-bad)}
.mmlko.is-done .mmlko__s{background:color-mix(in srgb,var(--mmlk-a) 14%,var(--mmlk-field));box-shadow:none}
.mmlko__d{position:absolute;left:0;right:0;top:0;height:64px;display:grid;place-items:center;font:400 30px/1 var(--mmlk-num);font-variant-numeric:tabular-nums;will-change:transform,opacity;pointer-events:none}
.mmlko__fly{position:absolute;top:0;width:20px;margin-left:-10px;height:64px;display:grid;place-items:center;font:400 30px/1 var(--mmlk-num);color:var(--mmlk-bad);pointer-events:none;will-change:transform,opacity}
.mmlko__tick{position:absolute;right:-14px;top:-14px;width:30px;height:30px;border-radius:50%;background:var(--mmlk-a);color:var(--mmlk-ink);display:grid;place-items:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.7,.5,1) .15s;z-index:1}
.mmlko.is-done .mmlko__tick{transform:scale(1)}
.mmlko__msg{min-height:20px;margin-top:16px;font-size:14px;color:var(--mmlk-soft);transition:color .2s}
.mmlko__msg.is-bad{color:var(--mmlk-bad)}
.mmlko.is-done .mmlko__msg{color:var(--mmlk-a)}
.mmlko__re{margin-top:6px;border:0;background:none;color:var(--mmlk-text);font-size:14px;text-decoration:underline;text-decoration-color:var(--mmlk-line);text-underline-offset:3px;cursor:pointer;padding:4px}
@keyframes mmlko-blink{0%{opacity:1}100%{opacity:0}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmlko-css')) return;
  const s = document.createElement('style');
  s.id = 'mmlko-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const MAIL = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>';
const TICK = '<svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.6-5.3"/></svg>';

// ---- Latch kit (field surfaces, iris accent, spring step, loop, theme) ----
const LATCH_CSS = `
.mmlk{--mmlk-a:var(--latch-accent,#6c5cff);--mmlk-ink:var(--latch-ink,#ffffff);--mmlk-bg:#15151c;--mmlk-field:#0d0d12;--mmlk-raise:#1f1f28;--mmlk-text:#ecebf3;--mmlk-soft:#8b8a9b;--mmlk-line:rgb(236 235 243/.09);--mmlk-ok:#3ccf8e;--mmlk-bad:#ff5d6c;--mmlk-num:'SF Pro Display','Segoe UI Variable Display','Segoe UI',Roboto,system-ui,sans-serif;
font:15px/1.45 var(--mm-font-body,system-ui,sans-serif);color:var(--mmlk-text);-webkit-tap-highlight-color:transparent}
.mmlk.is-light{--mmlk-bg:#ffffff;--mmlk-field:#f2f2f6;--mmlk-raise:#ffffff;--mmlk-text:#16161d;--mmlk-soft:#6d6c7c;--mmlk-line:rgb(22 22 29/.1)}
.mmlk,.mmlk *,.mmlk *::before,.mmlk *::after{box-sizing:border-box}
:where(.mmlk) button,:where(.mmlk) input{font:inherit;color:inherit}
.mmlk-card{background:var(--mmlk-bg);border-radius:22px;box-shadow:inset 0 0 0 1px var(--mmlk-line),0 24px 60px -28px rgb(0 0 0/.6)}
.mmlk-label{display:block;font-size:13px;font-weight:500;color:var(--mmlk-soft);margin:0 0 8px}
.mmlk-title{margin:0;font-size:19px;font-weight:500;letter-spacing:-.01em;text-wrap:balance}
.mmlk-input{width:100%;height:48px;padding:0 16px;border:0;border-radius:14px;background:var(--mmlk-field);box-shadow:inset 0 0 0 1px var(--mmlk-line);outline:0;font-size:15px;transition:box-shadow .2s}
.mmlk-input:focus{box-shadow:inset 0 0 0 1.5px var(--mmlk-a)}
.mmlk-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 20px;border:0;border-radius:14px;background:var(--mmlk-a);color:var(--mmlk-ink);font-weight:500;cursor:pointer;transition:transform .25s cubic-bezier(.3,1.5,.5,1),filter .2s}
.mmlk-btn:hover{filter:brightness(1.08)}
.mmlk-btn:active{transform:scale(.97)}
.mmlk-btn[hidden]{display:none}
.mmlk button:focus-visible,.mmlk [tabindex]:focus-visible,.mmlk input:focus-visible{outline:2px solid var(--mmlk-a);outline-offset:3px}
.mmlk-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.mmlk *{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`;
function latchInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmlk-css')) return;
  const s = document.createElement('style');
  s.id = 'mmlk-css';
  s.textContent = LATCH_CSS;
  document.head.appendChild(s);
}
/** One spring step for a {x, v} pair (stiffness k, damping c), sub-stepped so it is stable at any frame rate. */
export function latchSpring(s: { x: number; v: number }, to: number, k: number, c: number, dt: number) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
export const latchReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Visibility-aware animation loop (pauses off screen). Returns a stop function. */
export function latchLoop(el: Element, frame: (dt: number, t: number) => void) {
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
/** Reads the live accent colour (so swatches recolour canvases too). */
const latchAccents = new WeakMap<Element, { c: string; t: number }>();
export function latchAccent(el: Element) {
  const now = performance.now(), hit = latchAccents.get(el);
  if (hit && now - hit.t < 1000) return hit.c;
  const c = getComputedStyle(el).getPropertyValue('--mmlk-a').trim() || '#6c5cff';
  latchAccents.set(el, { c, t: now });
  return c;
}
export const latchEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
// ---- end Latch kit ----
export function createSlotOtp(host: HTMLElement, opts: SlotOtpOptions = {}): SlotOtp {
  latchInjectCss();
  injectCss();
  const N = Math.max(4, Math.min(8, opts.length ?? 6));
  const SW = N > 6 ? 44 : 52, GAP = 10, MID = N % 2 === 0 ? 10 : 0;
  const rowW = N * SW + (N - 1) * GAP + MID;
  const root = document.createElement('div');
  root.className = `mmlko mmlk mmlk-card${opts.theme === 'light' ? ' is-light' : ''}`;
  root.innerHTML = `<div class="mmlko__ic" aria-hidden="true">${MAIL}</div><h3 class="mmlk-title"></h3><p></p>
<div class="mmlko__row" style="width:${rowW}px;max-width:100%"><input class="mmlko__in" inputmode="numeric" autocomplete="one-time-code" maxlength="${N}" pattern="[0-9]*"><span class="mmlko__tick" aria-hidden="true">${TICK}</span></div>
<div class="mmlko__msg" aria-live="polite"></div><button type="button" class="mmlko__re">Send a new code</button>`;
  host.append(root);
  root.querySelector('.mmlk-title')!.textContent = opts.title ?? 'Check your email';
  root.querySelector('p')!.textContent = opts.hint ?? `Enter the ${N}-digit code we sent to sam@studio.co`;
  const row = root.querySelector('.mmlko__row') as HTMLElement;
  const input = root.querySelector('input')!;
  input.setAttribute('aria-label', `${N}-digit code`);
  const msg = root.querySelector('.mmlko__msg') as HTMLElement;
  const verify = opts.verify ?? ((c: string) => c === '428913'.slice(0, N).padEnd(N, '0'));
  const slots = Array.from({ length: N }, (_, i) => {
    const el = document.createElement('div');
    el.className = 'mmlko__s';
    el.style.width = `${SW}px`;
    const d = document.createElement('span');
    d.className = 'mmlko__d';
    d.setAttribute('aria-hidden', 'true');
    el.append(d);
    row.insertBefore(el, input);
    const base = i * (SW + GAP) + (i >= N / 2 ? MID : 0);
    return { el, d, base, ch: '', y: { x: 0, v: 0 }, sq: { x: 0, v: 0 }, due: 0 };
  });
  const shake = { x: 0, v: 0 };
  const fuse = { x: 0, v: 0 };
  const flies: { el: HTMLElement; x: number; y: number; vx: number; vy: number; r: number; vr: number; life: number }[] = [];
  let state: 'idle' | 'checking' | 'bad' | 'done' = 'idle';
  let now = 0;

  const render = () => {
    const v = input.value;
    const focused = document.activeElement === input;
    slots.forEach((s, i) => {
      const ch = v[i] ?? '';
      if (ch && ch !== s.ch) {
        s.ch = ch;
        s.d.textContent = ch;
        // paste cascades: each new digit waits for the one before it
        s.due = Math.max(now, (slots[i - 1]?.due ?? 0) + 0.05);
        s.y.x = -38;
        s.y.v = 0;
        s.d.style.opacity = '0';
      } else if (!ch && s.ch) {
        s.ch = '';
        s.d.textContent = '';
      }
      s.el.classList.toggle('is-cur', focused && state !== 'done' && v.length < N && i === v.length);
      s.el.classList.toggle('is-bad', state === 'bad');
    });
  };
  const popOut = () => {
    slots.forEach((s, i) => {
      if (!s.ch) return;
      const f = document.createElement('span');
      f.className = 'mmlko__fly';
      f.textContent = s.ch;
      f.setAttribute('aria-hidden', 'true');
      row.append(f);
      flies.push({ el: f, x: s.base + SW / 2, y: 0, vx: (i - (N - 1) / 2) * 40 + (Math.random() - 0.5) * 60, vy: -260 - Math.random() * 120, r: 0, vr: (Math.random() - 0.5) * 600, life: 0 });
      s.ch = '';
      s.d.textContent = '';
    });
  };
  const check = async () => {
    state = 'checking';
    msg.className = 'mmlko__msg';
    msg.textContent = 'Checking…';
    const code = input.value;
    const ok = await verify(code);
    if (ok) {
      state = 'done';
      root.classList.add('is-done');
      msg.textContent = 'Verified. You are in.';
      input.disabled = true;
      opts.onComplete?.(code);
    } else {
      state = 'bad';
      msg.className = 'mmlko__msg is-bad';
      msg.textContent = 'That code did not match. Try again.';
      shake.v = 900;
      setTimeout(() => {
        popOut();
        input.value = '';
        state = 'idle';
        render();
      }, 380);
    }
    render();
  };
  let user = false;
  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '').slice(0, N);
    if (state === 'bad') state = 'idle';
    render();
    if (input.value.length === N) setTimeout(check, 260);
  });
  input.addEventListener('pointerdown', () => (user = true));
  input.addEventListener('keydown', () => (user = true));
  input.addEventListener('focus', render);
  input.addEventListener('blur', render);
  const reset = () => {
    input.disabled = false;
    input.value = '';
    state = 'idle';
    root.classList.remove('is-done');
    msg.className = 'mmlko__msg';
    msg.textContent = '';
    render();
  };
  root.querySelector('.mmlko__re')!.addEventListener('click', () => {
    user = true;
    reset();
    msg.textContent = 'A new code is on its way.';
  });
  render();

  // demo: wrong code typed, rejected, then the right one pasted
  const script: [number, () => void][] = [];
  const typeCode = (c: string, t0: number, step: number) => [...c].forEach((_, i) => script.push([t0 + i * step, () => ((input.value = c.slice(0, i + 1)), render(), i === c.length - 1 && setTimeout(check, 260))]));
  typeCode('42871'.padEnd(N, '5').slice(0, N), 0.6, 0.22);
  script.push([3.6, () => ((input.value = '428913'.slice(0, N).padEnd(N, '0')), render(), setTimeout(check, 420))]);
  script.push([7.4, reset]);
  let ai = 0, at = 0;
  const stop = latchLoop(root, (dt) => {
    now += dt;
    const still = latchReduced();
    if (opts.autoplay && !user) {
      at += dt;
      while (ai < script.length && at >= script[ai]![0]) script[ai++]![1]();
      if (at > 8) (at = 0), (ai = 0);
    }
    if (still) (shake.x = 0), (fuse.x = state === 'done' ? 1 : 0);
    else {
      latchSpring(shake, 0, 1400, 16, dt);
      latchSpring(fuse, state === 'done' ? 1 : 0, 220, 20, dt);
    }
    const f = fuse.x, total = N * SW;
    slots.forEach((s, i) => {
      if (s.ch && now >= s.due) {
        if (still) s.y.x = 0;
        else {
          const was = s.y.x;
          latchSpring(s.y, 0, 700, 18, dt);
          if (was < -2 && s.y.x >= -2) s.sq.v = -14;
          latchSpring(s.sq, 0, 600, 14, dt);
        }
        s.d.style.opacity = String(Math.min(1, 1 + s.y.x / 30));
      }
      const packed = (rowW - total) / 2 + i * SW;
      const x = s.base + (packed - s.base) * f + shake.x * (i % 2 ? 1 : 0.85);
      s.el.style.transform = `translateX(${x.toFixed(2)}px)`;
      s.el.style.borderRadius = f > 0.5 ? (i === 0 ? '14px 0 0 14px' : i === N - 1 ? '0 14px 14px 0' : '0') : '14px';
      const q = s.sq.x * 0.02;
      s.d.style.transform = `translateY(${s.y.x.toFixed(2)}px) scale(${(1 - q).toFixed(3)},${(1 + q).toFixed(3)})`;
    });
    for (let i = flies.length - 1; i >= 0; i--) {
      const p = flies[i]!;
      p.life += dt;
      p.vy += 1500 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += p.vr * dt;
      p.el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) rotate(${p.r.toFixed(1)}deg)`;
      p.el.style.opacity = String(Math.max(0, 1 - p.life / 0.7));
      if (p.life > 0.7 || still) {
        p.el.remove();
        flies.splice(i, 1);
      }
    }
  });
  return {
    get value() {
      return input.value;
    },
    clear: reset,
    destroy() {
      stop();
      root.remove();
    },
  };
}


/** Recolor: Latch components read --latch-accent / --latch-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--latch-accent': accent, '--latch-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#12101f';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#12101f' : '#ffffff';
}
