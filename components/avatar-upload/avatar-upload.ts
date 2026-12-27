/*!
 * Avatar Upload · Motionmart · Hoist pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A profile photo picker. Choose or drop a photo and it lands as a print on the desk; a hook comes down, lifts it up
 * into the round frame, swinging, and it is punched into a circle as it docks while the old print drops out below.
 * Remove lets the photo fall away and leaves an empty frame. Real file input, drag and drop, keyboard and screen
 * reader ready. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface AvatarUploadOptions {
  /** Current photo URL. Default: a sample portrait. Pass "" to start empty. */
  src?: string;
  name?: string;
  /** Width in px. Default 300. */
  width?: number;
  dark?: boolean;
  onChange?: (file: File | null) => void;
  /** Showcase mode: swaps between sample portraits every N ms while visible. */
  autoplay?: number | false;
}
export interface AvatarUpload {
  set(file: File | string | null): void;
  destroy(): void;
}

const CSS = `
.mmzlc{padding:0 0 16px;text-align:center}
.mmzlc__bay{position:relative;height:220px;border-radius:16px 16px 0 0;overflow:hidden;background:radial-gradient(70% 60% at 50% 40%,rgb(255 255 255/.06),transparent 70%),linear-gradient(180deg,#191b22,#111318)}
.mmzlc__bay.is-over{box-shadow:inset 0 0 0 2px var(--mmzl-a)}
.mmzlc__ring{position:absolute;left:50%;top:44px;width:132px;height:132px;margin-left:-66px;border-radius:50%;background:conic-gradient(from 210deg,#6d747e,#eef1f4,#8d949e,#e0e4e9,#5e656f,#c9ced5,#6d747e);box-shadow:0 8px 18px rgb(0 0 0/.5)}
.mmzlc__ring::after{content:"";position:absolute;inset:6px;border-radius:50%;background:#0b0c10;box-shadow:inset 0 3px 8px rgb(0 0 0/.9)}
.mmzlc__empty{position:absolute;left:50%;top:92px;transform:translateX(-50%);font-size:12.5px;color:rgb(233 236 241/.6);z-index:1;transition:opacity .3s;pointer-events:none}
.mmzlc__ph{position:absolute;left:50%;top:50px;width:120px;height:120px;margin-left:-60px;z-index:2;will-change:transform}
.mmzlc__ph > img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%}
.mmzlc__desk{position:absolute;left:0;right:0;bottom:0;height:16px;background:linear-gradient(180deg,#3b4048,#23262c);box-shadow:0 -1px 0 rgb(255 255 255/.1)}
.mmzlc__nm{display:block;margin:14px 0 2px;font-size:16px;font-weight:500}
.mmzlc__hint{display:block;font-size:12.5px;color:var(--mmzl-soft);margin:0 auto 12px;padding:0 20px;text-wrap:balance}
.mmzlc__btns{display:flex;justify-content:center;gap:8px}
.mmzlc__btns > button{padding:8px 14px;border-radius:999px;font-size:13.5px}
.mmzlc__up{background:var(--mmzl-a);color:var(--mmzl-ink);font-weight:500}
.mmzlc__rm{box-shadow:inset 0 0 0 1px var(--mmzl-line)}
.mmzlc__rm:disabled{opacity:.4;cursor:not-allowed}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmzlc-css')) return;
  const s = document.createElement('style');
  s.id = 'mmzlc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const PORTRAITS = [zlPhoto('1438761681033-6461ffad8d80', 400)];

// ---- Hoist kit (files as paper sheets hung on steel cables under a gantry: hanger, pendulum, file picking, drop, upload) ----
const HOIST_CSS = `
.mmzl,.mmzl *,.mmzl *::before,.mmzl *::after{box-sizing:border-box}
.mmzl{--mmzl-a:var(--hoist-accent,#6cd147);--mmzl-ink:var(--hoist-ink,#0c1f04);--mmzl-tx:#f1f1f3;--mmzl-soft:rgb(241 241 243/.62);--mmzl-line:rgb(255 255 255/.12);--mmzl-sh:rgb(0 0 0/.5);--mmzl-bg:#15171c;--mmzl-bg2:#1c1f26;--mmzl-bad:#ff6b5e;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 14px/1.35 var(--mm-font-body,system-ui,sans-serif);color:var(--mmzl-tx);text-wrap:pretty}
:where([data-theme=light]) .mmzl,.mmzl.mmzl--light{--mmzl-tx:#1d1f24;--mmzl-soft:rgb(29 31 36/.62);--mmzl-line:rgb(20 24 34/.12);--mmzl-sh:rgb(20 24 34/.22);--mmzl-bg:#ffffff;--mmzl-bg2:#f3f4f6;--mmzl-bad:#d6342a}
:where(.mmzl) button,:where(.mmzl) input{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0}
:where(.mmzl) button{cursor:pointer}
.mmzl :focus-visible{outline:2px solid var(--mmzl-a);outline-offset:3px}
.mmzl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmzl-card{border-radius:16px;background:var(--mmzl-bg);box-shadow:0 0 0 1px var(--mmzl-line),0 16px 28px -14px var(--mmzl-sh)}
.mmzl-rail{position:absolute;left:0;right:0;top:0;height:12px;background:linear-gradient(180deg,#8c939d,#d9dde2 30%,#6f7680 55%,#3d424a);box-shadow:0 3px 6px rgb(0 0 0/.35)}
.mmzl-rail::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:3px;background:linear-gradient(180deg,#2a2e35,transparent)}
.mmzl-hang{position:absolute;top:0;width:0;transform-origin:0 0;will-change:transform}
.mmzl-cab{position:absolute;left:-0.75px;top:0;width:1.5px;height:100px;background:linear-gradient(90deg,#5c636c,#d7dbe0,#5c636c);transform-origin:50% 0;will-change:transform}
.mmzl-load{position:absolute;left:0;top:0;will-change:transform}
.mmzl-hook{position:absolute;left:-7px;top:-2px;width:14px;height:18px}
.mmzl-sheet{position:relative;display:block;border-radius:2px;background:linear-gradient(165deg,#fdfdfd,#e9ebee);box-shadow:0 1px 1px rgb(0 0 0/.18),0 10px 16px -8px rgb(0 0 0/.45);clip-path:polygon(0 0,calc(100% - 9px) 0,100% 9px,100% 100%,0 100%);overflow:hidden}
.mmzl-sheet::after{content:"";position:absolute;right:0;top:0;width:9px;height:9px;background:linear-gradient(225deg,transparent 50%,#cfd3d9 50%,#b9bec5)}
.mmzl-sheet > img{display:block;width:100%;height:100%;object-fit:cover}
.mmzl-kind{position:absolute;left:4px;bottom:5px;padding:1px 4px;border-radius:2px;font-size:9.5px;font-weight:500;letter-spacing:.02em;color:#fff;background:#59606b}
.mmzl-lines{position:absolute;left:5px;right:7px;top:8px;height:16px;background:repeating-linear-gradient(180deg,rgb(60 70 90/.25) 0 1.5px,transparent 1.5px 5px)}
`;
export function hoistInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmzl-css')) return;
  const s = document.createElement('style');
  s.id = 'mmzl-css';
  s.textContent = HOIST_CSS;
  document.head.appendChild(s);
}
export const zlReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const zlClamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export function zlEsc(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
}
export function zlPhoto(id: string, w = 640) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
}
/** "2.4 MB", "640 KB". */
export function zlSize(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
/** Short type label from a file name or MIME type. */
export function zlKind(name: string, type = '') {
  const ext = (/\.([a-z0-9]{2,5})$/i.exec(name)?.[1] ?? type.split('/')[1] ?? 'file').toUpperCase();
  return ext === 'JPEG' ? 'JPG' : ext.slice(0, 4);
}
const KIND_COLOR: Record<string, string> = { PDF: '#c8372d', JPG: '#2f6fb3', PNG: '#2f6fb3', WEBP: '#2f6fb3', HEIC: '#2f6fb3', DOCX: '#2b5aa8', XLSX: '#1f7a45', CSV: '#1f7a45', ZIP: '#7a5a1f', MP4: '#6a3fa8', MOV: '#6a3fa8' };
/** A paper sheet for a file: an image thumbnail when there is one, ruled lines and a type label when not. */
export function zlSheet(w: number, h: number, o: { kind?: string; src?: string } = {}) {
  const s = document.createElement('span');
  s.className = 'mmzl-sheet';
  s.style.width = `${w}px`;
  s.style.height = `${h}px`;
  if (o.src) {
    const img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    img.src = o.src;
    s.appendChild(img);
  } else s.innerHTML = '<span class="mmzl-lines"></span>';
  if (o.kind) s.insertAdjacentHTML('beforeend', `<span class="mmzl-kind" style="background:${KIND_COLOR[o.kind] ?? '#59606b'}">${zlEsc(o.kind)}</span>`);
  return s;
}
const HOOK = `<svg class="mmzl-hook" viewBox="0 0 14 18" aria-hidden="true"><path d="M7 0v6.5a4.5 4.5 0 1 1-4.5 4.5" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/><path d="M7 0v6.5a4.5 4.5 0 1 1-4.5 4.5" fill="none" stroke="#5c636c" stroke-width=".7" stroke-linecap="round" transform="translate(.6 .6)"/></svg>`;
/**
 * A load hanging on a cable from a trolley at (x, 0): set `len` (cable length) and `ang` (swing, radians) every
 * frame; only transforms change. The load hangs from its top centre.
 */
export function zlHanger(parent: HTMLElement, x: number, load: HTMLElement) {
  const el = document.createElement('div');
  el.className = 'mmzl-hang';
  el.style.left = `${x}px`;
  el.innerHTML = `<span class="mmzl-cab"></span>`;
  const cab = el.firstElementChild as HTMLElement;
  const box = document.createElement('div');
  box.className = 'mmzl-load';
  box.innerHTML = HOOK;
  load.style.position = 'absolute';
  load.style.top = '14px';
  box.appendChild(load);
  el.appendChild(box);
  parent.appendChild(el);
  const lw = () => load.offsetWidth || parseFloat(load.style.width) || 0;
  return {
    el,
    load,
    set(len: number, ang: number, x2 = x) {
      el.style.transform = `translateX(${(x2 - x).toFixed(2)}px) rotate(${ang.toFixed(4)}rad)`;
      cab.style.transform = `scaleY(${(Math.max(0, len) / 100).toFixed(4)})`;
      box.style.transform = `translate(0,${len.toFixed(2)}px) rotate(${(-ang * 0.35).toFixed(4)}rad)`;
      load.style.left = `${(-lw() / 2).toFixed(1)}px`;
    },
  };
}
/** A swing: an angle that falls back to hanging straight like a pendulum of `len` px (slightly damped). */
export function zlSwing() {
  return {
    a: 0,
    w: 0,
    step(dt: number, len: number) {
      const g = 2400, L = Math.max(30, len);
      for (let t = 0; t < dt; t += 1 / 240) {
        const h = Math.min(1 / 240, dt - t);
        this.w += (-(g / L) * Math.sin(this.a) - this.w * 1.6) * h;
        this.a += this.w * h;
      }
      return Math.abs(this.a) > 0.002 || Math.abs(this.w) > 0.01;
    },
  };
}
/** A spring toward `to`; `step` returns true while it still moves. */
export function zlSpring(x: number, k = 170, d = 20) {
  const s = {
    x,
    v: 0,
    to: x,
    step(dt: number) {
      for (let t = 0; t < dt; t += 1 / 240) {
        const h = Math.min(1 / 240, dt - t);
        s.v += (-(s.x - s.to) * k - s.v * d) * h;
        s.x += s.v * h;
      }
      const moving = Math.abs(s.x - s.to) > 0.0005 || Math.abs(s.v) > 0.002;
      if (!moving) (s.x = s.to), (s.v = 0);
      return moving;
    },
    snap(v: number) {
      s.x = s.to = v;
      s.v = 0;
    },
  };
  return s;
}
/** A frame loop that sleeps when `frame` returns false, and pauses off-screen. `kick()` wakes it. */
export function zlLoop(el: Element, frame: (dt: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    raf = seen && frame(dt) ? requestAnimationFrame(tick) : 0;
  }
  function kick() {
    if (raf || !seen) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return {
    kick,
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
      io?.disconnect();
    },
  };
}
/** Calls `fn` every `ms` while on screen and not under the pointer or focus (showcase mode). */
export function zlAutoplay(el: HTMLElement, ms: number | false | undefined, fn: () => void) {
  if (!ms) return () => {};
  let seen = true, held = false;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const on = () => (held = true), off = () => (held = false);
  el.addEventListener('pointerenter', on);
  el.addEventListener('pointerleave', off);
  el.addEventListener('focusin', on);
  el.addEventListener('focusout', off);
  const t = window.setInterval(() => seen && !held && fn(), ms);
  return () => {
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener('pointerenter', on);
    el.removeEventListener('pointerleave', off);
    el.removeEventListener('focusin', on);
    el.removeEventListener('focusout', off);
  };
}
/** Pointer position in the element's own (unscaled) pixels, so it works inside a scaled stage. */
export function zlLocal(el: HTMLElement, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect(), k = r.width / (el.offsetWidth || 1);
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
/** The outer element every Hoist control mounts in. `dark: false` forces the light look on a dark page. */
export function zlRoot(host: HTMLElement, cls: string, width: number | null, dark?: boolean) {
  const el = document.createElement('div');
  el.className = `mmzl ${cls}`;
  if (dark === false) el.classList.add('mmzl--light');
  if (width) el.style.width = `${width}px`;
  host.appendChild(el);
  return el;
}
/** Opens the system file picker. */
export function zlPick(accept = '', multiple = false): Promise<File[]> {
  return new Promise((res) => {
    const i = document.createElement('input');
    i.type = 'file';
    i.accept = accept;
    i.multiple = multiple;
    i.style.display = 'none';
    document.body.appendChild(i);
    i.addEventListener('change', () => (res([...(i.files ?? [])]), i.remove()));
    i.addEventListener('cancel', () => (res([]), i.remove()));
    i.click();
  });
}
/** Drag-and-drop of files onto `el`; adds `is-over` while files hover. Returns a remover. */
export function zlDrop(el: HTMLElement, onFiles: (f: File[]) => void) {
  const over = (e: DragEvent) => {
    if (!e.dataTransfer?.types.includes('Files')) return;
    e.preventDefault();
    el.classList.add('is-over');
  };
  const leave = () => el.classList.remove('is-over');
  const drop = (e: DragEvent) => {
    e.preventDefault();
    leave();
    const f = [...(e.dataTransfer?.files ?? [])];
    if (f.length) onFiles(f);
  };
  el.addEventListener('dragover', over);
  el.addEventListener('dragleave', leave);
  el.addEventListener('drop', drop);
  return () => (el.removeEventListener('dragover', over), el.removeEventListener('dragleave', leave), el.removeEventListener('drop', drop));
}
/** Your upload: report progress 0 to 1 and resolve when done (reject to fail). */
export type ZlUploader = (file: File | { name: string; size: number; type?: string }, progress: (p: number) => void) => Promise<unknown>;
/** Stand-in uploader for demos: a believable progress curve; a file object with `fail: true` stops at 60% and fails. */
export const zlFakeUpload: ZlUploader = (file, progress) =>
  new Promise((res, rej) => {
    const total = 900 + Math.min(2200, file.size / 2400), t0 = performance.now(), fail = !!(file as { fail?: boolean }).fail;
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / total);
      const eased = p < 0.15 ? p * 0.6 : 0.09 + (p - 0.15) * (0.91 / 0.85);
      if (fail && eased > 0.6) return rej(new Error('Connection lost'));
      progress(eased);
      if (p < 1) setTimeout(tick, 60);
      else res(undefined);
    };
    tick();
  });
// ---- end Hoist kit ----
export function createAvatarUpload(host: HTMLElement, opts: AvatarUploadOptions = {}): AvatarUpload {
  hoistInjectCss();
  injectCss();
  const W = opts.width ?? 300, X = W / 2, DOCK = 110 - 43 - 14, DESK = 220 - 16 - 86 - 14;
  const root = zlRoot(host, 'mmzlc mmzl-card', W, opts.dark);
  root.innerHTML = `<div class="mmzlc__bay"><span class="mmzl-rail"></span><span class="mmzlc__ring"></span><span class="mmzlc__empty">Add a photo</span><span class="mmzlc__desk"></span></div>
<span class="mmzlc__nm">${zlEsc(opts.name ?? 'Elin Sørensen')}</span><span class="mmzlc__hint">JPG or PNG. Drop a photo on the frame or choose one.</span>
<div class="mmzlc__btns"><button type="button" class="mmzlc__up">Change photo</button><button type="button" class="mmzlc__rm">Remove</button></div><span class="mmzl-sr" role="status" aria-live="polite"></span>`;
  const bay = root.querySelector('.mmzlc__bay') as HTMLElement, empty = root.querySelector('.mmzlc__empty') as HTMLElement;
  const rm = root.querySelector('.mmzlc__rm') as HTMLButtonElement, live = root.querySelector('.mmzl-sr') as HTMLElement;
  let cur: HTMLElement | null = null, url = '', busy = false, objUrl = '';
  const photo = (src: string) => {
    const el = document.createElement('span');
    el.className = 'mmzlc__ph';
    el.innerHTML = `<img alt="Profile photo" decoding="async">`;
    (el.firstElementChild as HTMLImageElement).src = src;
    bay.appendChild(el);
    return el;
  };
  const sync = () => {
    rm.disabled = !cur;
    empty.style.opacity = cur ? '0' : '1';
  };
  const dropOut = (el: HTMLElement) => {
    if (zlReduced()) return el.remove();
    el.animate(
      [{ transform: 'none' }, { transform: 'translate(-6px,30px) rotate(-6deg)', offset: 0.3 }, { transform: 'translate(-20px,240px) rotate(-28deg)' }],
      { duration: 720, easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'forwards' },
    ).finished.then(() => el.remove(), () => el.remove());
  };
  function set(next: File | string | null, user = false) {
    if (busy) return;
    if (objUrl) URL.revokeObjectURL(objUrl), (objUrl = '');
    if (!next) {
      if (cur) dropOut(cur), (cur = null), (url = '');
      sync();
      live.textContent = 'Photo removed';
      if (user) opts.onChange?.(null);
      return;
    }
    const src = typeof next === 'string' ? next : (objUrl = URL.createObjectURL(next));
    url = src;
    // the new print arrives on the desk as a square sheet; the hook lifts it into the frame
    const sheet = zlSheet(86, 86, { src });
    sheet.style.clipPath = 'inset(0 round 2px)';
    const hang = zlHanger(bay, X, sheet);
    const sw = zlSwing();
    const old = cur;
    const reduced = zlReduced();
    busy = true;
    let len = DESK, t = 0, phase: 'lower' | 'lift' | 'punch' = 'lower';
    hang.set(reduced ? DOCK : 0, 0);
    const loop = zlLoop(root, (dt) => {
      t += dt;
      if (phase === 'lower') {
        len = Math.min(DESK, t * 520);
        if (len >= DESK) (phase = 'lift'), (t = 0), (sw.w = 0.9);
      } else if (phase === 'lift') {
        len += (DOCK - len) * Math.min(1, dt * 4.2);
        if (Math.abs(len - DOCK) < 1.5 && t > 0.6) {
          phase = 'punch';
          t = 0;
          if (old) dropOut(old);
        }
      } else {
        // punched: square to circle, grown to fill the frame
        const k = Math.min(1, t / 0.32);
        sheet.style.clipPath = `inset(0 round ${(2 + k * 41).toFixed(1)}px)`;
        sheet.style.transform = `scale(${(1 + k * 0.395).toFixed(3)})`;
        sw.a *= 0.8;
        if (k >= 1) {
          loop.stop();
          hang.el.remove();
          cur = photo(src);
          busy = false;
          sync();
          return false;
        }
      }
      sw.step(dt, len + 40);
      hang.set(len, sw.a);
      return true;
    });
    if (reduced) {
      loop.stop();
      hang.el.remove();
      if (old) old.remove();
      cur = photo(src);
      busy = false;
      sync();
    } else loop.kick();
    live.textContent = 'Photo updated';
    if (user && typeof next !== 'string') opts.onChange?.(next);
  }
  (root.querySelector('.mmzlc__up') as HTMLButtonElement).addEventListener('click', async () => {
    const f = await zlPick('image/*');
    if (f[0]) set(f[0], true);
  });
  rm.addEventListener('click', () => set(null, true));
  const stopDrop = zlDrop(bay, (f) => f[0]?.type.startsWith('image/') && set(f[0], true));
  const first = opts.src ?? PORTRAITS[0]!;
  if (first) (cur = photo(first)), (url = first);
  sync();
  // the showcase takes the photo away and puts the same one back, so the name always matches the face
  const stopAuto = zlAutoplay(root, opts.autoplay, () => set(cur ? null : first || PORTRAITS[0]!));
  void url;
  return {
    set: (f) => set(f),
    destroy() {
      stopAuto();
      stopDrop();
      if (objUrl) URL.revokeObjectURL(objUrl);
      root.remove();
    },
  };
}


/** Recolor: Hoist components read --hoist-accent / --hoist-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--hoist-accent': accent, '--hoist-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#0c1f04';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#0c1f04' : '#ffffff';
}
