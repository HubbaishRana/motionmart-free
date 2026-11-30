/*!
 * Voice Orb · Motionmart · Synapse pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * A living orb of light for voice assistants. It breathes when idle, ripples with the
 * microphone's real loudness while listening, swirls while thinking and pulses while speaking.
 * Canvas 2D, no dependencies. Mic access only starts when you call startMic().
 */

export type OrbState = 'idle' | 'listening' | 'thinking' | 'speaking';

export interface VoiceOrbOptions {
  /** Diameter in CSS px. Default 220. */
  size?: number;
  state?: OrbState;
  /** Accessible name. Default "Voice assistant". */
  label?: string;
  /** Showcase mode: cycles through the states with a simulated voice. */
  autoplay?: boolean;
}

export interface VoiceOrb {
  readonly state: OrbState;
  setState(state: OrbState): void;
  /** Feed your own audio level 0..1 (e.g. from a TTS stream). Ignored while the mic is on. */
  setLevel(level: number): void;
  /** Ask for the microphone and react to it. Resolves false if the user denies access. */
  startMic(): Promise<boolean>;
  stopMic(): void;
  destroy(): void;
}

const CSS = `
.mmvo,.mmvo *,.mmvo *::before,.mmvo *::after{box-sizing:border-box}
.mmvo{--mmvo-accent:var(--synapse-accent,#9d8cff);position:relative;display:inline-grid;place-items:center}
.mmvo canvas{display:block}
.mmvo__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmvo-css')) return;
  const s = document.createElement('style');
  s.id = 'mmvo-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

function rgb(color: string, el: Element): [number, number, number] {
  const probe = document.createElement('span');
  probe.style.color = color;
  probe.style.display = 'none';
  el.appendChild(probe);
  const m = getComputedStyle(probe).color.match(/[\d.]+/g)?.map(Number) ?? [157, 140, 255];
  probe.remove();
  return [m[0] ?? 157, m[1] ?? 140, m[2] ?? 255];
}
// rotate a color's hue a little to get the orb's second tone
function shift([r, g, b]: [number, number, number], deg: number): [number, number, number] {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const m = [
    0.299 + 0.701 * c + 0.168 * s, 0.587 - 0.587 * c + 0.33 * s, 0.114 - 0.114 * c - 0.497 * s,
    0.299 - 0.299 * c - 0.328 * s, 0.587 + 0.413 * c + 0.035 * s, 0.114 - 0.114 * c + 0.292 * s,
    0.299 - 0.3 * c + 1.25 * s, 0.587 - 0.588 * c - 1.05 * s, 0.114 + 0.886 * c - 0.203 * s,
  ];
  const cl = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return [cl(m[0]! * r + m[1]! * g + m[2]! * b), cl(m[3]! * r + m[4]! * g + m[5]! * b), cl(m[6]! * r + m[7]! * g + m[8]! * b)];
}

export function createVoiceOrb(host: HTMLElement, opts: VoiceOrbOptions = {}): VoiceOrb {
  injectCss();
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const size = opts.size ?? 220;
  let state: OrbState = opts.state ?? 'idle';

  const root = document.createElement('div');
  root.className = 'mmvo';
  root.setAttribute('role', 'img');
  const canvas = document.createElement('canvas');
  const live = document.createElement('span');
  live.className = 'mmvo__sr';
  live.setAttribute('aria-live', 'polite');
  root.append(canvas, live);
  host.append(root);
  const pad = size * 0.35; // room for the glow
  const css = size + pad * 2;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = canvas.height = Math.round(css * dpr);
  canvas.style.width = canvas.style.height = `${css}px`;
  root.style.margin = `${-pad}px`;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(dpr, dpr);

  let a1 = rgb('var(--mmvo-accent)', root);
  let a2 = shift(a1, 52);
  const label = opts.label ?? 'Voice assistant';
  const describe = () => {
    root.setAttribute('aria-label', `${label}, ${state}`);
    live.textContent = state === 'idle' ? '' : state;
  };
  describe();

  // smoothed values
  let level = 0, target = 0, extLevel = 0, energy = 0.2, swirl = 0, t = 0;
  let raf = 0, last = 0;
  let audio: { ctx: AudioContext; an: AnalyserNode; data: Uint8Array<ArrayBuffer>; stream: MediaStream } | null = null;

  function readMic() {
    if (!audio) return null;
    audio.an.getByteTimeDomainData(audio.data);
    let sum = 0;
    for (const v of audio.data) sum += ((v - 128) / 128) ** 2;
    return Math.min(1, Math.sqrt(sum / audio.data.length) * 4.2);
  }

  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    t += dt;
    const rm = reduced();
    // what drives the orb in each state
    const mic = readMic();
    if (state === 'listening') target = mic ?? extLevel;
    else if (state === 'speaking') target = audio ? (mic ?? 0) : extLevel || 0.35 + 0.3 * Math.abs(Math.sin(t * 7.3) * Math.sin(t * 2.1));
    else target = 0;
    level += (target - level) * Math.min(1, dt * (target > level ? 18 : 6));
    const wantEnergy = state === 'idle' ? 0.18 : state === 'thinking' ? 0.42 : 0.3 + level * 0.9;
    energy += (wantEnergy - energy) * Math.min(1, dt * 4);
    swirl += dt * (state === 'thinking' ? 2.6 : 0.5 + level * 1.5) * (rm ? 0.2 : 1);

    const c = css / 2;
    const R = (size / 2) * (state === 'thinking' ? 0.9 : 1) * (1 + (rm ? 0 : 0.04 * Math.sin(t * 1.6)) + level * 0.1);
    ctx.clearRect(0, 0, css, css);

    // outer glow
    const glow = ctx.createRadialGradient(c, c, R * 0.6, c, c, R * 1.55);
    glow.addColorStop(0, `rgba(${a1.join(',')},${0.35 + energy * 0.35})`);
    glow.addColorStop(1, `rgba(${a1.join(',')},0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, css, css);

    // wobbling blob body: radius modulated by a few drifting sine waves
    const amp = rm ? 0.01 : 0.025 + energy * 0.08;
    const blob = (rr: number, phase: number) => {
      ctx.beginPath();
      const N = 96;
      for (let i = 0; i <= N; i++) {
        const th = (i / N) * Math.PI * 2;
        const w =
          Math.sin(th * 2 + swirl * 1.3 + phase) * 0.5 +
          Math.sin(th * 3 - swirl * 1.7 + phase * 2) * 0.32 +
          Math.sin(th * 5 + swirl * 2.3 - phase) * 0.18 * (0.5 + level);
        const r = rr * (1 + amp * w);
        const x = c + Math.cos(th) * r, y = c + Math.sin(th) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
    };
    const body = ctx.createRadialGradient(c - R * 0.3, c - R * 0.35, R * 0.1, c, c, R * 1.05);
    body.addColorStop(0, `rgb(${a2.join(',')})`);
    body.addColorStop(0.55, `rgb(${a1.join(',')})`);
    body.addColorStop(1, `rgba(${Math.round(a1[0] * 0.35)},${Math.round(a1[1] * 0.3)},${Math.round(a1[2] * 0.55)},1)`);
    blob(R, 0);
    ctx.fillStyle = body;
    ctx.fill();

    // inner currents: lighter swirls that drift around the core
    ctx.save();
    blob(R, 0);
    ctx.clip();
    ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) {
      const ang = swirl * (0.8 + k * 0.35) + (k * Math.PI * 2) / 3;
      const rr = R * (0.32 + 0.22 * Math.sin(swirl * 0.7 + k));
      const x = c + Math.cos(ang) * rr, y = c + Math.sin(ang) * rr * 0.8;
      const g = ctx.createRadialGradient(x, y, 0, x, y, R * (0.55 + level * 0.25));
      const col = k === 1 ? a1 : a2;
      g.addColorStop(0, `rgba(${col.join(',')},${0.38 + level * 0.3})`);
      g.addColorStop(1, `rgba(${col.join(',')},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, css, css);
    }
    // white-hot core that swells with the voice
    const core = ctx.createRadialGradient(c, c, 0, c, c, R * (0.42 + level * 0.35));
    core.addColorStop(0, `rgba(255,255,255,${0.55 + level * 0.4})`);
    core.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, css, css);
    ctx.restore();

    // specular highlight
    const hl = ctx.createRadialGradient(c - R * 0.38, c - R * 0.45, 0, c - R * 0.38, c - R * 0.45, R * 0.4);
    hl.addColorStop(0, 'rgba(255,255,255,0.55)');
    hl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hl;
    ctx.beginPath();
    ctx.arc(c - R * 0.38, c - R * 0.45, R * 0.4, 0, Math.PI * 2);
    ctx.fill();

    raf = requestAnimationFrame(frame);
  }
  last = performance.now();
  raf = requestAnimationFrame(frame);

  // recolor when the accent variable changes (cheap check twice a second)
  const recolor = window.setInterval(() => {
    const n = rgb('var(--mmvo-accent)', root);
    if (n.join() !== a1.join()) {
      a1 = n;
      a2 = shift(n, 52);
    }
  }, 500);

  // showcase: idle → listening (simulated voice) → thinking → speaking
  let demo = 0;
  let fake = 0;
  if (opts.autoplay) {
    const seq: [OrbState, number][] = [['idle', 1400], ['listening', 2600], ['thinking', 1800], ['speaking', 2600]];
    let i = 0;
    const next = () => {
      const [s, ms] = seq[i++ % seq.length]!;
      state = s;
      describe();
      demo = window.setTimeout(next, ms);
    };
    next();
    fake = window.setInterval(() => {
      if (state === 'listening') extLevel = Math.max(0, Math.sin(performance.now() / 140) * 0.5 + Math.sin(performance.now() / 53) * 0.3 + 0.1);
    }, 50);
  }

  return {
    get state() {
      return state;
    },
    setState(s) {
      // taking control ends the showcase cycle
      clearTimeout(demo);
      clearInterval(fake);
      state = s;
      describe();
    },
    setLevel(v) {
      extLevel = Math.max(0, Math.min(1, v));
    },
    async startMic() {
      if (audio) return true;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const actx = new AudioContext();
        const an = actx.createAnalyser();
        an.fftSize = 512;
        actx.createMediaStreamSource(stream).connect(an);
        audio = { ctx: actx, an, data: new Uint8Array(new ArrayBuffer(an.fftSize)), stream };
        return true;
      } catch {
        return false;
      }
    },
    stopMic() {
      audio?.stream.getTracks().forEach((tr) => tr.stop());
      void audio?.ctx.close();
      audio = null;
    },
    destroy() {
      cancelAnimationFrame(raf);
      clearInterval(recolor);
      clearTimeout(demo);
      clearInterval(fake);
      audio?.stream.getTracks().forEach((tr) => tr.stop());
      void audio?.ctx.close();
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
