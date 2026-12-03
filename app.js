"use strict";

/* ============================================================================
 * 1. REPOSITORY CATALOG (Preserved schema for GitHub release automation)
 * ============================================================================ */
const LAB_PROJECTS = [
  { id: 4, title: "3D Raytracer & Rasterizer", lang: "JavaScript", url: "https://github.com/KhaledAlm-06/3d-raytracer-and-rasterizer-js", released: true },
  { id: 6, title: "GPT-2 Language Model (BPE + Autograd)", lang: "Python", url: "https://github.com/KhaledAlm-06/gpt-llm-from-scratch-python", released: true },
  { id: 7, title: "GRPO Reasoning LLM + Distillation", lang: "Python", url: "https://github.com/KhaledAlm-06/reasoning-llm-grpo-from-scratch", released: true },
  { id: 8, title: "DDPM Diffusion Image Generator", lang: "Python", url: "https://github.com/KhaledAlm-06/ddpm-diffusion-model-from-scratch", released: false },
  { id: 10, title: "Hybrid BM25 + Vector RAG Search", lang: "Python", url: "https://github.com/KhaledAlm-06/hybrid-rag-search-engine-python", released: false },
  { id: 11, title: "Sparse Autoencoders (Interpretability)", lang: "Python", url: "https://github.com/KhaledAlm-06/sparse-autoencoder-interpretability", released: false },
  { id: 15, title: "Asyncio BitTorrent Client", lang: "Python", url: "https://github.com/KhaledAlm-06/async-bittorrent-client-python", released: false },
  { id: 25, title: "secp256k1 ECDSA PoW Blockchain", lang: "Python", url: "https://github.com/KhaledAlm-06/secp256k1-pow-blockchain-python", released: false },
  { id: 41, title: "DBDB Copy-on-Write Storage Engine", lang: "Python", url: "https://github.com/KhaledAlm-06/cow-btree-storage-engine-python", released: false },
  { id: 42, title: "Multi-Threaded RESP2 Redis Server", lang: "Python", url: "https://github.com/KhaledAlm-06/redis-resp2-server-from-scratch", released: false },
  { id: 43, title: "Kafka Segmented Commit-Log Broker", lang: "Java", url: "https://github.com/KhaledAlm-06/distributed-kafka-broker-java", released: false },
  { id: 44, title: "Linux Container Runtime (OverlayFS)", lang: "Python", url: "https://github.com/KhaledAlm-06/linux-container-runtime-python", released: false },
  { id: 46, title: "GameBoy LR35902 CPU & Scanline PPU", lang: "JavaScript", url: "https://github.com/KhaledAlm-06/gameboy-emulator-js", released: false },
  { id: 60, title: "React Fiber Reconciler + Hooks", lang: "JavaScript", url: "https://github.com/KhaledAlm-06/react-fiber-reconciler-from-scratch", released: true },
  { id: 65, title: "Java 3D Game Engine & Barycentric Rasterizer", lang: "Java", url: "https://github.com/KhaledAlm-06/java-3d-game-engine-rasterizer", released: false },
  { id: 78, title: "Git VCS Internals (wyag)", lang: "Python", url: "https://github.com/KhaledAlm-06/git-vcs-from-scratch-python", released: false },
  { id: 80, title: "Virtual Layer-2 VPN Switch", lang: "Python", url: "https://github.com/KhaledAlm-06/virtual-l2-vpn-switch-python", released: false },
  { id: 84, title: "PyTorch-Style Strided Tensor Autograd", lang: "Python", url: "https://github.com/KhaledAlm-06/pytorch-autograd-engine-from-scratch", released: false },
  { id: 93, title: "2D Rigid-Body SAT Physics Engine", lang: "JavaScript", url: "https://github.com/KhaledAlm-06/2d-rigid-body-physics-engine-js", released: true },
  { id: 96, title: "Bolt OOP & Capability Compiler", lang: "OCaml", url: "https://github.com/KhaledAlm-06/bolt-llvm-compiler-ocaml", released: false },
  { id: 98, title: "Enkel JVM Bytecode Emitter", lang: "Java", url: "https://github.com/KhaledAlm-06/enkel-jvm-bytecode-compiler-java", released: true },
  { id: 104, title: "C-to-x86-64 Assembly Compiler", lang: "OCaml", url: "https://github.com/KhaledAlm-06/c-to-x86-64-compiler-ocaml", released: false },
  { id: 106, title: "Python 3.15 Bytecode VM", lang: "Python", url: "https://github.com/KhaledAlm-06/python-bytecode-vm-byterun", released: false },
  { id: 129, title: "Web Browser Layout & CSS Cascade Engine", lang: "Python", url: "https://github.com/KhaledAlm-06/web-browser-engine-from-scratch", released: false },
  { id: 147, title: "Incremental DAG Build System", lang: "Nim", url: "https://github.com/KhaledAlm-06/dag-incremental-build-system-nim", released: false },
  { id: 157, title: "YATA CRDT Sync Engine", lang: "Node.js", url: "https://github.com/KhaledAlm-06/yata-crdt-sync-engine-nodejs", released: false }
];

const REPO_META = {
  4: {
    desc: "Perspective projection matrices, backface culling, Z-sorted shading, and unit tests built on HTML5 2D Canvas without WebGL.",
    tags: ["Mat4 Math", "Rasterizer", "Unit Tests"]
  },
  6: {
    desc: "GPT-2 transformer trained from scratch in plain Python with custom BPE tokenization, reverse-mode autograd, and CLI sampling.",
    tags: ["BPE Tokenizer", "Autograd", "Transformers"]
  },
  7: {
    desc: "Group Relative Policy Optimization (GRPO) reinforcement learning loop and teacher-student distillation prototype.",
    tags: ["GRPO", "RL Fine-Tuning", "Distillation"]
  },
  60: {
    desc: "Incremental Fiber reconciliation loop, priority work queue, and hook state array written in vanilla JavaScript.",
    tags: ["Fiber Tree", "Scheduler", "Hooks"]
  },
  93: {
    desc: "Impulse-based rigid-body collision solver, separating axis geometry, and iterative pendulum distance constraints.",
    tags: ["SAT Collisions", "Impulses", "Constraints"]
  },
  98: {
    desc: "Lexer, parser, typed AST, and direct JVM 0xCAFEBABE classfile bytecode generator producing runnable .class files.",
    tags: ["Parser", "JVM Bytecode", "Compiler"]
  }
};

function isLightTheme() {
  return typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "light";
}

/* ============================================================================
 * 2. THEME TOGGLE & SCROLL SPY
 * ============================================================================ */
function initTheme() {
  const btn = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-label");
  const icon = document.getElementById("theme-icon");
  if (!btn || !label || !icon) return;

  const sunMarkup =
    '<circle cx="12" cy="12" r="5" />' +
    '<line x1="12" y1="1" x2="12" y2="3" />' +
    '<line x1="12" y1="21" x2="12" y2="23" />' +
    '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />' +
    '<line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />' +
    '<line x1="1" y1="12" x2="3" y2="12" />' +
    '<line x1="21" y1="12" x2="23" y2="12" />' +
    '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />' +
    '<line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />';
  const moonMarkup = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />';

  const sync = () => {
    const light = isLightTheme();
    label.textContent = light ? "Dark" : "Light";
    icon.innerHTML = light ? moonMarkup : sunMarkup;
    btn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
  };

  btn.addEventListener("click", () => {
    const nextLight = !isLightTheme();
    if (nextLight) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("theme", nextLight ? "light" : "dark");
    } catch {}
    sync();
  });

  sync();
}

function initScrollSpy() {
  const links = Array.from(document.querySelectorAll(".rail-link"));
  if (!links.length || typeof IntersectionObserver === "undefined") return;

  const setActive = (id) => {
    links.forEach((l) => l.classList.toggle("active", l.getAttribute("data-section") === id));
  };

  links.forEach((l) => {
    l.addEventListener("click", () => setActive(l.getAttribute("data-section")));
  });

  const sections = ["about", "demos", "projects", "experience"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (visible.length) {
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ============================================================================
 * 3. LIVE DEMO 1: 3D SOFTWARE RASTERIZER
 * ============================================================================ */
function init3DRasterizer() {
  const canvas = document.getElementById("canvas-3d");
  const hud = document.getElementById("hud-3d");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
  ].map(([x, y, z]) => {
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l];
  });

  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
  ];

  let renderMode = "gouraud";
  let yaw = 0.55;
  let pitch = 0.35;
  let dragging = false;
  let lx = 0;
  let ly = 0;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lx = e.clientX;
    ly = e.clientY;
  });
  window.addEventListener("pointerup", () => { dragging = false; });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    yaw += (e.clientX - lx) * 0.012;
    pitch += (e.clientY - ly) * 0.012;
    lx = e.clientX;
    ly = e.clientY;
  });

  document.querySelectorAll("[data-render]").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderMode = btn.getAttribute("data-render") || "gouraud";
      document.querySelectorAll("[data-render]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  function frame() {
    if (!dragging) yaw += 0.007;
    const light = isLightTheme();
    const w = canvas.width;
    const hPx = canvas.height;

    ctx.fillStyle = light ? "#f1f5f9" : "#0b1120";
    ctx.fillRect(0, 0, w, hPx);

    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    const projected = rawVerts.map(([x, y, z]) => {
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp + 3.1;
      const f = 235 / z2;
      return { x: x1, y: y2, z: z2, sx: w / 2 + x1 * f, sy: hPx / 2 + y2 * f };
    });

    const tris = [];
    for (const [ia, ib, ic] of faces) {
      const a = projected[ia];
      const b = projected[ib];
      const c = projected[ic];
      const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z;
      const vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z;
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      const nl = Math.hypot(nx, ny, nz) || 1;
      const cx = (a.x + b.x + c.x) / 3;
      const cyAvg = (a.y + b.y + c.y) / 3;
      const cz = (a.z + b.z + c.z) / 3;
      if (nx * cx + ny * cyAvg + nz * cz >= 0) continue;

      const ndotl = Math.max(0.14, (nx / nl) * -0.45 + (ny / nl) * -0.5 + (nz / nl) * -0.74);
      tris.push({ a, b, c, cz, ndotl, nx: nx / nl, ny: ny / nl, nz: nz / nl });
    }

    tris.sort((p, q) => q.cz - p.cz);
    for (const t of tris) {
      ctx.beginPath();
      ctx.moveTo(t.a.sx, t.a.sy);
      ctx.lineTo(t.b.sx, t.b.sy);
      ctx.lineTo(t.c.sx, t.c.sy);
      ctx.closePath();

      if (renderMode === "wire") {
        ctx.strokeStyle = light ? "#0f766e" : "#5eead4";
        ctx.lineWidth = 1.25;
        ctx.stroke();
      } else if (renderMode === "normal") {
        const r = Math.round((t.nx * 0.5 + 0.5) * 200);
        const g = Math.round((t.ny * 0.5 + 0.5) * 220);
        const b = Math.round((-t.nz * 0.5 + 0.5) * 215);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
      } else if (light) {
        const r = Math.round(14 + t.ndotl * 32);
        const g = Math.round(86 + t.ndotl * 98);
        const b = Math.round(82 + t.ndotl * 92);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      } else {
        const r = Math.round(20 + t.ndotl * 64);
        const g = Math.round(78 + t.ndotl * 145);
        const b = Math.round(86 + t.ndotl * 124);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.strokeStyle = "rgba(226, 232, 240, 0.22)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
    }

    if (hud) {
      hud.textContent = `Drag to rotate · ${tris.length} faces`;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ============================================================================
 * 4. LIVE DEMO 2: 2D RIGID-BODY PHYSICS ENGINE
 * ============================================================================ */
function init2DPhysics() {
  const canvas = document.getElementById("canvas-physics");
  const hud = document.getElementById("hud-physics");
  const gravBtn = document.getElementById("phys-gravity");
  const pulseBtn = document.getElementById("phys-impulse");
  const resetBtn = document.getElementById("phys-reset");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let gravityOn = true;
  let bodies = [];
  let pendBob = { x: 375, y: 105, vx: 65, vy: 0, r: 15, role: "pend" };
  const anchor = { x: 280, y: 22, len: 106 };

  const seed = () => {
    bodies = [
      { x: 145, y: 78, vx: 95, vy: 15, r: 16, role: "accent" },
      { x: 345, y: 64, vx: -85, vy: 20, r: 20, role: "bright" },
      { x: 235, y: 170, vx: 55, vy: -70, r: 14, role: "mid" }
    ];
    pendBob = { x: 386, y: 78, vx: 0, vy: 0, r: 15, role: "pend" };
  };
  seed();

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    if (bodies.length > 14) bodies.shift();
    bodies.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 210,
      vy: -85,
      r: 10 + Math.random() * 8,
      role: Math.random() > 0.45 ? "accent" : "mid"
    });
  });

  if (gravBtn) {
    gravBtn.addEventListener("click", () => {
      gravityOn = !gravityOn;
      gravBtn.textContent = gravityOn ? "Gravity: On" : "Gravity: Off";
      gravBtn.classList.toggle("active", gravityOn);
    });
  }

  if (pulseBtn) {
    pulseBtn.addEventListener("click", () => {
      bodies.forEach((b) => {
        b.vx += (Math.random() - 0.5) * 260;
        b.vy -= 180;
      });
      pendBob.vx += 165;
    });
  }

  if (resetBtn) resetBtn.addEventListener("click", seed);

  function stepPhysics() {
    const dt = 1 / 60;
    const g = gravityOn ? 430 : 0;
    const w = canvas.width;
    const hPx = canvas.height;
    const all = [...bodies, pendBob];
    const light = isLightTheme();

    for (const b of all) {
      b.vy += g * dt;
      b.vx *= 0.996;
      b.vy *= 0.996;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }

    for (let k = 0; k < 5; k++) {
      const dx = pendBob.x - anchor.x;
      const dy = pendBob.y - anchor.y;
      const dist = Math.hypot(dx, dy) || 1;
      const diff = (dist - anchor.len) / dist;
      pendBob.x -= dx * diff;
      pendBob.y -= dy * diff;
      pendBob.vx -= (dx * diff) * 0.8;
      pendBob.vy -= (dy * diff) * 0.8;
    }

    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) {
        const a = all[i];
        const b = all[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const minDist = a.r + b.r;
        const dist = Math.hypot(dx, dy);
        if (dist < minDist && dist > 0.001) {
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = (minDist - dist) * 0.5;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;
          const rvx = b.vx - a.vx;
          const rvy = b.vy - a.vy;
          const vn = rvx * nx + rvy * ny;
          if (vn < 0) {
            const jImp = -0.92 * vn;
            a.vx -= jImp * nx;
            a.vy -= jImp * ny;
            b.vx += jImp * nx;
            b.vy += jImp * ny;
          }
        }
      }
    }

    for (const b of all) {
      if (b.x - b.r < 0) { b.x = b.r; b.vx *= -0.86; }
      if (b.x + b.r > w) { b.x = w - b.r; b.vx *= -0.86; }
      if (b.y - b.r < 0) { b.y = b.r; b.vy *= -0.86; }
      if (b.y + b.r > hPx) { b.y = hPx - b.r; b.vy *= -0.86; }
    }

    ctx.fillStyle = light ? "#f1f5f9" : "#0b1120";
    ctx.fillRect(0, 0, w, hPx);

    ctx.strokeStyle = light ? "rgba(15, 23, 42, 0.3)" : "rgba(148, 163, 184, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(anchor.x, anchor.y);
    ctx.lineTo(pendBob.x, pendBob.y);
    ctx.stroke();

    ctx.fillStyle = "#64748b";
    ctx.beginPath();
    ctx.arc(anchor.x, anchor.y, 4, 0, Math.PI * 2);
    ctx.fill();

    const palette = light
      ? { accent: "#0f766e", bright: "#0f172a", mid: "#64748b", pend: "#14b8a6", stroke: "rgba(15,23,42,0.16)" }
      : { accent: "#5eead4", bright: "#e2e8f0", mid: "#64748b", pend: "#2dd4bf", stroke: "rgba(255,255,255,0.22)" };

    for (const b of all) {
      ctx.fillStyle = palette[b.role] || palette.mid;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = palette.stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    if (hud) {
      hud.textContent = `Click canvas to spawn · ${all.length} active`;
    }
    requestAnimationFrame(stepPhysics);
  }
  requestAnimationFrame(stepPhysics);
}

/* ============================================================================
 * 5. PUBLIC REPOSITORIES LIST
 * ============================================================================ */
function initProjects() {
  const listEl = document.getElementById("projects-list");
  if (!listEl) return;

  const released = LAB_PROJECTS.filter((p) => p.released).sort((a, b) => a.id - b.id);
  const arrowSvg =
    '<svg class="arrow-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
    '<path d="M5 11L11 5M6 5h5v5" stroke-linecap="round" stroke-linejoin="round" />' +
    "</svg>";

  released.forEach((p) => {
    const meta = REPO_META[p.id] || {
      desc: "Standalone implementation written from scratch with unit tests.",
      tags: [p.lang]
    };

    const card = document.createElement("a");
    card.className = "showcase-card";
    card.href = p.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    const tagsHtml = meta.tags.map((t) => `<span class="tag">${t}</span>`).join("");

    card.innerHTML =
      `<div class="card-aside">${p.lang}</div>` +
      `<div class="card-main">` +
      `  <div class="card-title"><span>${p.title}</span>${arrowSvg}</div>` +
      `  <p class="card-desc">${meta.desc}</p>` +
      `  <div class="tag-row">${tagsHtml}</div>` +
      `</div>`;

    listEl.appendChild(card);
  });
}

/* ============================================================================
 * 6. BOOTSTRAP
 * ============================================================================ */
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initScrollSpy();
    init3DRasterizer();
    init2DPhysics();
    initProjects();
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { LAB_PROJECTS, REPO_META };
}
