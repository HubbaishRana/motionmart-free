/*!
 * Prompt Box · Motionmart · Synapse pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * A chat input whose border breathes with light while the assistant is thinking. The send
 * button morphs into stop, the textarea grows with the text, Enter sends, Shift+Enter adds a line.
 */

export interface PromptBoxOptions {
  placeholder?: string;
  /** Accessible name. Default "Message". */
  label?: string;
  /** Return a promise to keep the box in its thinking state until it settles. */
  onSubmit?: (text: string) => unknown | Promise<unknown>;
  onStop?: () => void;
  /** Showcase mode: types, sends and thinks on a loop. */
  autoplay?: boolean;
}

export interface PromptBox {
  readonly value: string;
  setThinking(thinking: boolean): void;
  focus(): void;
  clear(): void;
  destroy(): void;
}

const CSS = `
.mmpb,.mmpb *,.mmpb *::before,.mmpb *::after{box-sizing:border-box}
.mmpb{--mmpb-accent:var(--synapse-accent,#9d8cff);--mmpb-ink:var(--synapse-ink,#0b0820);position:relative;width:100%;max-width:640px;
border-radius:18px;padding:1.5px;isolation:isolate;overflow:hidden;background:var(--mm-line-strong,rgb(255 255 255/.16))}
.mmpb__light{position:absolute;left:50%;top:50%;width:200%;aspect-ratio:1;margin:-100% 0 0 -100%;z-index:-1;opacity:0;
background:conic-gradient(from 0deg,transparent 0 55%,color-mix(in oklab,var(--mmpb-accent) 60%,transparent) 70%,#fff 76%,var(--mmpb-accent) 82%,transparent 95%);
transition:opacity .4s cubic-bezier(.16,1,.3,1)}
.mmpb:focus-within{background:color-mix(in oklab,var(--mmpb-accent) 45%,var(--mm-line-strong,rgb(255 255 255/.16)))}
.mmpb[data-thinking=true] .mmpb__light{opacity:1;animation:mmpb-spin 2.2s linear infinite,mmpb-breathe 2.2s ease-in-out infinite}
@keyframes mmpb-spin{to{transform:rotate(1turn)}}
@keyframes mmpb-breathe{50%{opacity:.55}}
.mmpb__inner{position:relative;border-radius:16.5px;background:var(--mm-surface-1,#0f1114);padding:14px 14px 10px 16px}
.mmpb textarea{display:block;width:100%;min-height:26px;max-height:200px;resize:none;border:0;outline:0;background:none;padding:0;
font:16px/1.5 var(--mm-font-body,system-ui,sans-serif);color:var(--mm-text,#f2f4f1)}
.mmpb textarea::placeholder{color:var(--mm-text-3,#6b716e)}
.mmpb__row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px}
.mmpb__hint{font:13px/1.3 var(--mm-font-body,system-ui,sans-serif);color:var(--mm-text-3,#6b716e)}
.mmpb[data-thinking=true] .mmpb__hint{color:transparent;background:linear-gradient(90deg,var(--mm-text-3,#6b716e) 30%,#fff 50%,var(--mm-text-3,#6b716e) 70%) 0 0/200% 100%;
-webkit-background-clip:text;background-clip:text;animation:mmpb-shine 1.6s linear infinite}
@keyframes mmpb-shine{to{background-position:-200% 0}}
.mmpb__send{position:relative;flex:none;width:36px;height:36px;border-radius:50%;border:0;cursor:pointer;display:grid;place-items:center;
background:var(--mmpb-accent);color:var(--mmpb-ink);transition:transform .3s cubic-bezier(.2,1.4,.4,1),opacity .2s}
.mmpb__send:active{transform:scale(.9)}
.mmpb__send:disabled{opacity:.35;cursor:default}
.mmpb__send:focus-visible{outline:2px solid var(--mmpb-accent);outline-offset:3px}
.mmpb__send svg{position:absolute;width:18px;height:18px;transition:opacity .2s,transform .35s cubic-bezier(.2,1.4,.4,1)}
.mmpb__send .stop{opacity:0;transform:scale(.4) rotate(-45deg)}
.mmpb[data-thinking=true] .mmpb__send .go{opacity:0;transform:scale(.4) rotate(45deg)}
.mmpb[data-thinking=true] .mmpb__send .stop{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.mmpb[data-thinking=true] .mmpb__light{animation:none;opacity:.8}.mmpb[data-thinking=true] .mmpb__hint{animation:none;color:var(--mm-text-2,#a3a9a6)}}
`;

function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmpb-css')) return;
  const s = document.createElement('style');
  s.id = 'mmpb-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

export function createPromptBox(host: HTMLElement, opts: PromptBoxOptions = {}): PromptBox {
  injectCss();
  const root = document.createElement('form');
  root.className = 'mmpb';
  root.innerHTML = `
    <span class="mmpb__light" aria-hidden="true"></span>
    <div class="mmpb__inner">
      <textarea rows="1"></textarea>
      <div class="mmpb__row">
        <span class="mmpb__hint" aria-live="polite">Shift + Enter for a new line</span>
        <button class="mmpb__send" type="submit" aria-label="Send message">
          <svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>
          <svg class="stop" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor"/></svg>
        </button>
      </div>
    </div>`;
  host.append(root);
  const ta = root.querySelector('textarea')!;
  const hint = root.querySelector('.mmpb__hint') as HTMLSpanElement;
  const send = root.querySelector('.mmpb__send') as HTMLButtonElement;
  ta.placeholder = opts.placeholder ?? 'Ask anything';
  ta.setAttribute('aria-label', opts.label ?? 'Message');
  let thinking = false;

  const grow = () => {
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(ta.scrollHeight, 200)}px`;
    send.disabled = !thinking && !ta.value.trim();
  };
  const setThinking = (v: boolean) => {
    thinking = v;
    root.dataset.thinking = String(v);
    hint.textContent = v ? 'Thinking…' : 'Shift + Enter for a new line';
    send.setAttribute('aria-label', v ? 'Stop' : 'Send message');
    grow();
  };

  async function submit() {
    if (thinking) {
      opts.onStop?.();
      setThinking(false);
      return;
    }
    const text = ta.value.trim();
    if (!text) return;
    ta.value = '';
    grow();
    const r = opts.onSubmit?.(text);
    if (r instanceof Promise) {
      setThinking(true);
      try {
        await r;
      } finally {
        setThinking(false);
      }
    }
  }
  const onSubmit = (e: Event) => {
    e.preventDefault();
    void submit();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      void submit();
    }
  };
  root.addEventListener('submit', onSubmit);
  ta.addEventListener('keydown', onKey);
  ta.addEventListener('input', grow);
  setThinking(false);

  let timer = 0;
  if (opts.autoplay) {
    const lines = ['Summarize this week’s sales calls', 'Draft a reply to the design review', 'Which plan fits a team of 12?'];
    let n = 0;
    const type = (text: string, i = 0) => {
      ta.value = text.slice(0, i);
      grow();
      if (i < text.length) timer = window.setTimeout(() => type(text, i + 1), 38);
      else timer = window.setTimeout(() => {
        ta.value = '';
        grow();
        setThinking(true);
        timer = window.setTimeout(() => {
          setThinking(false);
          timer = window.setTimeout(() => type(lines[n++ % lines.length]!), 900);
        }, 2400);
      }, 500);
    };
    type(lines[n++]!);
  }

  return {
    get value() {
      return ta.value;
    },
    setThinking,
    focus: () => ta.focus(),
    clear() {
      ta.value = '';
      grow();
    },
    destroy() {
      clearTimeout(timer);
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
