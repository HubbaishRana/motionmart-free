/*!
 * Prism Hero · Motionmart · Prism pack
 * © 2026 Motionmart. Licensed for unlimited personal and commercial projects.
 * Redistribution or resale as components, templates or UI kits is not permitted.
 *
 * A landing-page hero with a real-time glass prism (Three.js physical glass with dispersion).
 * A beam of white light enters it and fans out into a spectrum you steer with the mouse.
 * Requires: three (npm i three).
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface PrismHeroOptions {
  title?: string;
  subtitle?: string;
  cta?: string;
  secondary?: string;
  /** Brand name in the nav bar. */
  brand?: string;
  /** Nav links. Pass [] to hide the nav. */
  links?: { label: string; href: string }[];
  /** Height in px. Default 640. */
  height?: number;
  onCta?: () => void;
  /** Showcase mode: the light sweeps by itself until the pointer arrives. */
  autoplay?: boolean;
}

export interface PrismHero {
  destroy(): void;
}

const CSS = `
.mmph,.mmph *,.mmph *::before,.mmph *::after{box-sizing:border-box}
.mmph{--mmph-accent:var(--prism-accent,#b9a6ff);--mmph-ink:var(--prism-ink,#120a2a);position:relative;width:100%;overflow:hidden;
background:radial-gradient(70% 90% at 70% 50%,#151226,#06060b 70%);color:#fff;font:16px/1.5 var(--mm-font-body,system-ui,sans-serif)}
.mmph canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.mmph__nav{position:absolute;z-index:2;left:0;right:0;top:0;display:flex;align-items:center;gap:28px;padding:20px 6%}
.mmph__brand{display:flex;align-items:center;gap:9px;font:650 18px/1 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.02em}
.mmph__brand i{width:18px;height:16px;background:linear-gradient(135deg,#fff,var(--mmph-accent));clip-path:polygon(50% 0,100% 100%,0 100%)}
.mmph__nav nav{display:flex;gap:24px;margin-right:auto}
.mmph__nav a{color:rgb(255 255 255/.72);text-decoration:none;font-size:14.5px}
.mmph__nav a:hover{color:#fff}
.mmph__nav button{appearance:none;border:0;cursor:pointer;height:38px;padding:0 16px;border-radius:10px;background:rgb(255 255 255/.1);color:#fff;font:600 14px/1 var(--mm-font-body,system-ui,sans-serif);box-shadow:inset 0 0 0 1px rgb(255 255 255/.16)}
.mmph__nav :focus-visible{outline:2px solid var(--mmph-accent);outline-offset:3px}
.mmph__copy{position:relative;z-index:1;display:flex;flex-direction:column;justify-content:center;height:100%;max-width:520px;padding:0 6%}
.mmph h1{margin:0;font:500 clamp(34px,4.6vw,58px)/1.02 var(--mm-font-display,system-ui,sans-serif);letter-spacing:-.04em}
.mmph p{margin:18px 0 0;max-width:40ch;color:rgb(255 255 255/.7);font-size:17px}
.mmph__row{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}
.mmph__row a,.mmph__row button{appearance:none;border:0;cursor:pointer;height:46px;padding:0 20px;border-radius:12px;display:inline-flex;align-items:center;
font:600 15px/1 var(--mm-font-body,system-ui,sans-serif);text-decoration:none}
.mmph__go{background:#fff;color:#0b0820}
.mmph__alt{background:rgb(255 255 255/.08);color:#fff;box-shadow:inset 0 0 0 1px rgb(255 255 255/.18)}
.mmph__row :focus-visible{outline:2px solid var(--mmph-accent);outline-offset:3px}
@media (max-width:700px){.mmph__copy{justify-content:flex-end;padding-bottom:34px}.mmph__nav nav{display:none}.mmph__nav{justify-content:space-between}}
.mmph ::selection{background:var(--mmph-accent);color:#0b0820}
.mmph *{scrollbar-color:rgb(255 255 255/.25) transparent}
`;

function injectCss() {
  if (typeof document === "undefined" || document.getElementById("mmph-css"))
    return;
  const s = document.createElement("style");
  s.id = "mmph-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}

const SPECTRUM = [
  "#ff3b3b",
  "#ff8a2a",
  "#ffe14d",
  "#4dff88",
  "#3bd1ff",
  "#4d6bff",
  "#a64dff",
];

function glowTexture() {
  // a soft horizontal beam: bright core, feathered edges, fading tail
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 32;
  const x = c.getContext("2d")!;
  const v = x.createLinearGradient(0, 0, 0, 32);
  v.addColorStop(0, "rgba(255,255,255,0)");
  v.addColorStop(0.5, "rgba(255,255,255,1)");
  v.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = v;
  x.fillRect(0, 0, 256, 32);
  x.globalCompositeOperation = "destination-in";
  const h = x.createLinearGradient(0, 0, 256, 0);
  h.addColorStop(0, "rgba(0,0,0,1)");
  h.addColorStop(0.75, "rgba(0,0,0,.6)");
  h.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = h;
  x.fillRect(0, 0, 256, 32);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function backdropTexture(accent: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const x = c.getContext("2d")!;
  x.fillStyle = "#07070d";
  x.fillRect(0, 0, 512, 512);
  const g = x.createRadialGradient(256, 300, 20, 256, 300, 360);
  g.addColorStop(0, accent);
  g.addColorStop(1, "#07070d");
  x.globalAlpha = 0.16;
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 512);
  x.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createPrismHero(
  host: HTMLElement,
  opts: PrismHeroOptions = {},
): PrismHero {
  injectCss();
  const reduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.createElement("section");
  root.className = "mmph";
  root.style.height = `${opts.height ?? 640}px`;
  root.innerHTML = `<header class="mmph__nav"><span class="mmph__brand"><i aria-hidden="true"></i><span></span></span><nav aria-label="Main"></nav><button type="button">Sign in</button></header><div class="mmph__copy"><h1></h1><p></p><div class="mmph__row"><button class="mmph__go" type="button"></button><button class="mmph__alt" type="button"></button></div></div>`;
  root.querySelector(".mmph__brand span")!.textContent = opts.brand ?? "Prism";
  const links = opts.links ?? [
    { label: "Product", href: "#" },
    { label: "How it works", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Docs", href: "#" },
  ];
  if (!links.length) root.querySelector(".mmph__nav")!.remove();
  for (const l of links) {
    const a = document.createElement("a");
    a.href = l.href;
    a.textContent = l.label;
    root.querySelector(".mmph__nav nav")?.append(a);
  }
  root.querySelector("h1")!.textContent =
    opts.title ?? "Every idea, split into light.";
  root.querySelector("p")!.textContent =
    opts.subtitle ??
    "The research workspace that turns one question into every angle worth knowing.";
  const go = root.querySelector(".mmph__go") as HTMLButtonElement;
  go.textContent = opts.cta ?? "Start free";
  go.addEventListener("click", () => opts.onCta?.());
  (root.querySelector(".mmph__alt") as HTMLElement).textContent =
    opts.secondary ?? "See how it works";
  host.append(root);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  root.prepend(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  // striped backdrop so the glass has something to bend
  const accent =
    getComputedStyle(root).getPropertyValue("--mmph-accent").trim() ||
    "#b9a6ff";
  const backTex = backdropTexture(accent);
  const back = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 14),
    new THREE.MeshBasicMaterial({ map: backTex }),
  );
  back.position.z = -4;
  scene.add(back);

  const group = new THREE.Group();
  group.position.x = 2.2;
  scene.add(group);
  const prismGeo = new THREE.CylinderGeometry(1.15, 1.15, 2.6, 3, 1);
  prismGeo.rotateX(Math.PI / 2);
  const prismMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0,
    transmission: 1,
    thickness: 1.4,
    ior: 1.5,
    dispersion: 6,
    envMapIntensity: 0.3,
    attenuationColor: new THREE.Color(accent),
    attenuationDistance: 4,
    iridescence: 0.35,
    iridescenceIOR: 1.3,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    specularIntensity: 1,
  });
  const prism = new THREE.Mesh(prismGeo, prismMat);
  prism.rotation.z = Math.PI / 2;
  group.add(prism);
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(prismGeo),
    new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.35,
    }),
  );
  prism.add(edges);

  const glow = glowTexture();
  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(6.5, 0.2),
    new THREE.MeshBasicMaterial({
      map: glow,
      color: 0xffffff,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  beam.geometry.rotateZ(Math.PI); // bright end toward the prism
  beam.geometry.translate(-3.25, 0, 0); // pivot at the right end (where it hits the prism)
  beam.position.x = -0.55;
  group.add(beam);
  const fan = new THREE.Group();
  fan.position.x = 0.5;
  group.add(fan);
  const rays = SPECTRUM.map((col) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 0.3),
      new THREE.MeshBasicMaterial({
        map: glow,
        color: col,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    m.geometry.translate(5, 0, 0); // pivot at the left end (prism exit), fades toward the far end
    fan.add(m);
    return m;
  });

  function resize() {
    const w = root.clientWidth,
      h = root.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    group.position.x = w < 700 ? 0 : 2.2;
    group.position.y = w < 700 ? 1.2 : 0;
  }
  const ro = new ResizeObserver(resize);
  ro.observe(root);
  resize();

  const aim = { x: 0, v: 0 };
  let target = 0,
    inside = false,
    raf = 0,
    visible = true;
  const t0 = performance.now();
  let last = t0;
  const io = new IntersectionObserver(([e]) => {
    const was = visible;
    visible = !!e?.isIntersecting;
    if (visible && !was) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  });
  io.observe(root);
  function frame(now: number) {
    if (!visible) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    const t = (now - t0) / 1000;
    if (!inside && opts.autoplay !== false) target = Math.sin(t * 0.5) * 0.7;
    for (let s = 0; s < dt; s += 1 / 240) {
      const h = Math.min(1 / 240, dt - s);
      aim.v += (-40 * (aim.x - target) - 9 * aim.v) * h;
      aim.x += aim.v * h;
    }
    const a = reduced() ? 0.25 : aim.x;
    beam.rotation.z = -0.18 + a * 0.35;
    fan.rotation.z = -0.05 - a * 0.55;
    rays.forEach((r, i) => {
      r.rotation.z = (i - 3) * (0.05 + Math.abs(a) * 0.035);
      (r.material as THREE.MeshBasicMaterial).opacity =
        0.55 + 0.35 * Math.sin(t * 2 + i * 0.6) ** 2;
    });
    prism.rotation.x = reduced() ? 0.2 : Math.sin(t * 0.35) * 0.25 + a * 0.3;
    prism.rotation.y = reduced() ? 0 : Math.sin(t * 0.27) * 0.15;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  // compile every shader in the background before the first frame (KHR_parallel_shader_compile where
  // available): a first render() would compile them synchronously and freeze the page for ~0.5 s
  let gone = false;
  const compiled = renderer.compileAsync(scene, camera).catch(() => undefined);
  compiled.then(() => {
    if (!gone && visible) raf = requestAnimationFrame(frame);
  });
  root.addEventListener("pointermove", (e) => {
    const r = root.getBoundingClientRect();
    inside = true;
    target = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  root.addEventListener("pointerleave", () => (inside = false));

  return {
    destroy() {
      gone = true;
      cancelAnimationFrame(raf);
      visible = false;
      ro.disconnect();
      io.disconnect();
      root.remove();
      // free GPU memory once shader compilation has settled (disposing mid-compile throws inside three)
      compiled.then(() => {
        scene.traverse((o) => {
          const m = o as THREE.Mesh;
          m.geometry?.dispose();
          const mat = m.material as THREE.Material | undefined;
          mat?.dispose();
        });
        glow.dispose();
        backTex.dispose();
        env.dispose();
        pmrem.dispose();
        renderer.dispose();
      });
    },
  };
}

/** Recolor: Prism components read --prism-accent / --prism-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { "--prism-accent": accent, "--prism-ink": inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return "#120a2a";
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const L =
    0.2126 * lin(((n >> 16) & 255) / 255) +
    0.7152 * lin(((n >> 8) & 255) / 255) +
    0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? "#120a2a" : "#ffffff";
}
