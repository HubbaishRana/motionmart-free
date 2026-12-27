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
  if (typeof document === "undefined" || document.getElementById("mmzlc-css")) return;
  const s = document.createElement("style");
  s.id = "mmzlc-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}
const PORTRAITS = [zlPhoto("1438761681033-6461ffad8d80", 400)];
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
function hoistInjectCss() {
  if (typeof document === "undefined" || document.getElementById("mmzl-css")) return;
  const s = document.createElement("style");
  s.id = "mmzl-css";
  s.textContent = HOIST_CSS;
  document.head.appendChild(s);
}
const zlReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const zlClamp = (v, a, b) => Math.max(a, Math.min(b, v));
function zlEsc(s) {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}
function zlPhoto(id, w = 640) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
}
function zlSize(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
function zlKind(name, type = "") {
  const ext = (/\.([a-z0-9]{2,5})$/i.exec(name)?.[1] ?? type.split("/")[1] ?? "file").toUpperCase();
  return ext === "JPEG" ? "JPG" : ext.slice(0, 4);
}
const KIND_COLOR = { PDF: "#c8372d", JPG: "#2f6fb3", PNG: "#2f6fb3", WEBP: "#2f6fb3", HEIC: "#2f6fb3", DOCX: "#2b5aa8", XLSX: "#1f7a45", CSV: "#1f7a45", ZIP: "#7a5a1f", MP4: "#6a3fa8", MOV: "#6a3fa8" };
function zlSheet(w, h, o = {}) {
  const s = document.createElement("span");
  s.className = "mmzl-sheet";
  s.style.width = `${w}px`;
  s.style.height = `${h}px`;
  if (o.src) {
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    img.src = o.src;
    s.appendChild(img);
  } else s.innerHTML = '<span class="mmzl-lines"></span>';
  if (o.kind) s.insertAdjacentHTML("beforeend", `<span class="mmzl-kind" style="background:${KIND_COLOR[o.kind] ?? "#59606b"}">${zlEsc(o.kind)}</span>`);
  return s;
}
const HOOK = `<svg class="mmzl-hook" viewBox="0 0 14 18" aria-hidden="true"><path d="M7 0v6.5a4.5 4.5 0 1 1-4.5 4.5" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/><path d="M7 0v6.5a4.5 4.5 0 1 1-4.5 4.5" fill="none" stroke="#5c636c" stroke-width=".7" stroke-linecap="round" transform="translate(.6 .6)"/></svg>`;
function zlHanger(parent, x, load) {
  const el = document.createElement("div");
  el.className = "mmzl-hang";
  el.style.left = `${x}px`;
  el.innerHTML = `<span class="mmzl-cab"></span>`;
  const cab = el.firstElementChild;
  const box = document.createElement("div");
  box.className = "mmzl-load";
  box.innerHTML = HOOK;
  load.style.position = "absolute";
  load.style.top = "14px";
  box.appendChild(load);
  el.appendChild(box);
  parent.appendChild(el);
  const lw = () => load.offsetWidth || parseFloat(load.style.width) || 0;
  return {
    el,
    load,
    set(len, ang, x2 = x) {
      el.style.transform = `translateX(${(x2 - x).toFixed(2)}px) rotate(${ang.toFixed(4)}rad)`;
      cab.style.transform = `scaleY(${(Math.max(0, len) / 100).toFixed(4)})`;
      box.style.transform = `translate(0,${len.toFixed(2)}px) rotate(${(-ang * 0.35).toFixed(4)}rad)`;
      load.style.left = `${(-lw() / 2).toFixed(1)}px`;
    }
  };
}
function zlSwing() {
  return {
    a: 0,
    w: 0,
    step(dt, len) {
      const g = 2400, L = Math.max(30, len);
      for (let t = 0; t < dt; t += 1 / 240) {
        const h = Math.min(1 / 240, dt - t);
        this.w += (-(g / L) * Math.sin(this.a) - this.w * 1.6) * h;
        this.a += this.w * h;
      }
      return Math.abs(this.a) > 2e-3 || Math.abs(this.w) > 0.01;
    }
  };
}
function zlSpring(x, k = 170, d = 20) {
  const s = {
    x,
    v: 0,
    to: x,
    step(dt) {
      for (let t = 0; t < dt; t += 1 / 240) {
        const h = Math.min(1 / 240, dt - t);
        s.v += (-(s.x - s.to) * k - s.v * d) * h;
        s.x += s.v * h;
      }
      const moving = Math.abs(s.x - s.to) > 5e-4 || Math.abs(s.v) > 2e-3;
      if (!moving) s.x = s.to, s.v = 0;
      return moving;
    },
    snap(v) {
      s.x = s.to = v;
      s.v = 0;
    }
  };
  return s;
}
function zlLoop(el, frame) {
  let raf = 0, last = 0, seen = true;
  const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting, seen && kick())) : null;
  io?.observe(el);
  function tick(now) {
    const dt = Math.min((now - last) / 1e3, 1 / 30);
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
    }
  };
}
function zlAutoplay(el, ms, fn) {
  if (!ms) return () => {
  };
  let seen = true, held = false;
  const io = "IntersectionObserver" in window ? new IntersectionObserver(([e]) => seen = !!e?.isIntersecting) : null;
  io?.observe(el);
  const on = () => held = true, off = () => held = false;
  el.addEventListener("pointerenter", on);
  el.addEventListener("pointerleave", off);
  el.addEventListener("focusin", on);
  el.addEventListener("focusout", off);
  const t = window.setInterval(() => seen && !held && fn(), ms);
  return () => {
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener("pointerenter", on);
    el.removeEventListener("pointerleave", off);
    el.removeEventListener("focusin", on);
    el.removeEventListener("focusout", off);
  };
}
function zlLocal(el, e) {
  const r = el.getBoundingClientRect(), k = r.width / (el.offsetWidth || 1);
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
function zlRoot(host, cls, width, dark) {
  const el = document.createElement("div");
  el.className = `mmzl ${cls}`;
  if (dark === false) el.classList.add("mmzl--light");
  if (width) el.style.width = `${width}px`;
  host.appendChild(el);
  return el;
}
function zlPick(accept = "", multiple = false) {
  return new Promise((res) => {
    const i = document.createElement("input");
    i.type = "file";
    i.accept = accept;
    i.multiple = multiple;
    i.style.display = "none";
    document.body.appendChild(i);
    i.addEventListener("change", () => (res([...i.files ?? []]), i.remove()));
    i.addEventListener("cancel", () => (res([]), i.remove()));
    i.click();
  });
}
function zlDrop(el, onFiles) {
  const over = (e) => {
    if (!e.dataTransfer?.types.includes("Files")) return;
    e.preventDefault();
    el.classList.add("is-over");
  };
  const leave = () => el.classList.remove("is-over");
  const drop = (e) => {
    e.preventDefault();
    leave();
    const f = [...e.dataTransfer?.files ?? []];
    if (f.length) onFiles(f);
  };
  el.addEventListener("dragover", over);
  el.addEventListener("dragleave", leave);
  el.addEventListener("drop", drop);
  return () => (el.removeEventListener("dragover", over), el.removeEventListener("dragleave", leave), el.removeEventListener("drop", drop));
}
const zlFakeUpload = (file, progress) => new Promise((res, rej) => {
  const total = 900 + Math.min(2200, file.size / 2400), t0 = performance.now(), fail = !!file.fail;
  const tick = () => {
    const p = Math.min(1, (performance.now() - t0) / total);
    const eased = p < 0.15 ? p * 0.6 : 0.09 + (p - 0.15) * (0.91 / 0.85);
    if (fail && eased > 0.6) return rej(new Error("Connection lost"));
    progress(eased);
    if (p < 1) setTimeout(tick, 60);
    else res(void 0);
  };
  tick();
});
function createAvatarUpload(host, opts = {}) {
  hoistInjectCss();
  injectCss();
  const W = opts.width ?? 300, X = W / 2, DOCK = 110 - 43 - 14, DESK = 220 - 16 - 86 - 14;
  const root = zlRoot(host, "mmzlc mmzl-card", W, opts.dark);
  root.innerHTML = `<div class="mmzlc__bay"><span class="mmzl-rail"></span><span class="mmzlc__ring"></span><span class="mmzlc__empty">Add a photo</span><span class="mmzlc__desk"></span></div>
<span class="mmzlc__nm">${zlEsc(opts.name ?? "Elin S\xF8rensen")}</span><span class="mmzlc__hint">JPG or PNG. Drop a photo on the frame or choose one.</span>
<div class="mmzlc__btns"><button type="button" class="mmzlc__up">Change photo</button><button type="button" class="mmzlc__rm">Remove</button></div><span class="mmzl-sr" role="status" aria-live="polite"></span>`;
  const bay = root.querySelector(".mmzlc__bay"), empty = root.querySelector(".mmzlc__empty");
  const rm = root.querySelector(".mmzlc__rm"), live = root.querySelector(".mmzl-sr");
  let cur = null, url = "", busy = false, objUrl = "";
  const photo = (src) => {
    const el = document.createElement("span");
    el.className = "mmzlc__ph";
    el.innerHTML = `<img alt="Profile photo" decoding="async">`;
    el.firstElementChild.src = src;
    bay.appendChild(el);
    return el;
  };
  const sync = () => {
    rm.disabled = !cur;
    empty.style.opacity = cur ? "0" : "1";
  };
  const dropOut = (el) => {
    if (zlReduced()) return el.remove();
    el.animate(
      [{ transform: "none" }, { transform: "translate(-6px,30px) rotate(-6deg)", offset: 0.3 }, { transform: "translate(-20px,240px) rotate(-28deg)" }],
      { duration: 720, easing: "cubic-bezier(.5,0,.9,.5)", fill: "forwards" }
    ).finished.then(() => el.remove(), () => el.remove());
  };
  function set(next, user = false) {
    if (busy) return;
    if (objUrl) URL.revokeObjectURL(objUrl), objUrl = "";
    if (!next) {
      if (cur) dropOut(cur), cur = null, url = "";
      sync();
      live.textContent = "Photo removed";
      if (user) opts.onChange?.(null);
      return;
    }
    const src = typeof next === "string" ? next : objUrl = URL.createObjectURL(next);
    url = src;
    const sheet = zlSheet(86, 86, { src });
    sheet.style.clipPath = "inset(0 round 2px)";
    const hang = zlHanger(bay, X, sheet);
    const sw = zlSwing();
    const old = cur;
    const reduced = zlReduced();
    busy = true;
    let len = DESK, t = 0, phase = "lower";
    hang.set(reduced ? DOCK : 0, 0);
    const loop = zlLoop(root, (dt) => {
      t += dt;
      if (phase === "lower") {
        len = Math.min(DESK, t * 520);
        if (len >= DESK) phase = "lift", t = 0, sw.w = 0.9;
      } else if (phase === "lift") {
        len += (DOCK - len) * Math.min(1, dt * 4.2);
        if (Math.abs(len - DOCK) < 1.5 && t > 0.6) {
          phase = "punch";
          t = 0;
          if (old) dropOut(old);
        }
      } else {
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
    live.textContent = "Photo updated";
    if (user && typeof next !== "string") opts.onChange?.(next);
  }
  root.querySelector(".mmzlc__up").addEventListener("click", async () => {
    const f = await zlPick("image/*");
    if (f[0]) set(f[0], true);
  });
  rm.addEventListener("click", () => set(null, true));
  const stopDrop = zlDrop(bay, (f) => f[0]?.type.startsWith("image/") && set(f[0], true));
  const first = opts.src ?? PORTRAITS[0];
  if (first) cur = photo(first), url = first;
  sync();
  const stopAuto = zlAutoplay(root, opts.autoplay, () => set(cur ? null : first || PORTRAITS[0]));
  void url;
  return {
    set: (f) => set(f),
    destroy() {
      stopAuto();
      stopDrop();
      if (objUrl) URL.revokeObjectURL(objUrl);
      root.remove();
    }
  };
}
function accentStyle(accent) {
  return { "--hoist-accent": accent, "--hoist-ink": inkFor(accent) };
}
function inkFor(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#0c1f04";
  const n = parseInt(m[1], 16);
  const lin = (v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L = 0.2126 * lin((n >> 16 & 255) / 255) + 0.7152 * lin((n >> 8 & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#0c1f04" : "#ffffff";
}
export {
  accentStyle,
  createAvatarUpload,
  hoistInjectCss,
  zlAutoplay,
  zlClamp,
  zlDrop,
  zlEsc,
  zlFakeUpload,
  zlHanger,
  zlKind,
  zlLocal,
  zlLoop,
  zlPhoto,
  zlPick,
  zlReduced,
  zlRoot,
  zlSheet,
  zlSize,
  zlSpring,
  zlSwing
};
