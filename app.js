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

const REPO_NOTES = {
  4: "Perspective projection, backface culling, depth sorting, and rotation matrices on a 2D canvas without WebGL.",
  6: "GPT-2 style transformer with byte-pair encoding, reverse-mode autograd, and CLI sampling tests.",
  7: "Group Relative Policy Optimization (GRPO) reasoning loop and distillation prototype.",
  60: "Minimal Fiber reconciliation loop, task scheduling, and hook state management.",
  93: "Impulse collision solver, separating axis geometry, and iterative pendulum distance constraints.",
  98: "Lexer, parser, AST, and JVM classfile bytecode emitter producing runnable .class binaries."
};

/* ============================================================================
 * 2. INLINE DEMO 1: 3D SOFTWARE RASTERIZER
 * ============================================================================ */
function create3DRasterizer(drawer) {
  const canvas = document.createElement("canvas");
  canvas.width = 560;
  canvas.height = 260;

  const bar = document.createElement("div");
  bar.className = "demo-bar";

  const hint = document.createElement("span");
  hint.className = "demo-hint";
  hint.textContent = "Drag to rotate";

  const controls = document.createElement("div");
  controls.className = "demo-controls";

  let mode = "gouraud";
  const modeButtons = [
    ["gouraud", "Shaded"],
    ["wire", "Wireframe"],
    ["normal", "Normals"]
  ].map(([key, label]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ctrl-btn" + (key === mode ? " active" : "");
    btn.textContent = label;
    btn.addEventListener("click", () => {
      mode = key;
      modeButtons.forEach((b) => b.classList.toggle("active", b === btn));
    });
    controls.appendChild(btn);
    return btn;
  });

  bar.appendChild(hint);
  bar.appendChild(controls);
  drawer.appendChild(canvas);
  drawer.appendChild(bar);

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

  let yaw = 0.5;
  let pitch = 0.35;
  let dragging = false;
  let lx = 0;
  let ly = 0;
  let rafId = null;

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

  function frame() {
    if (!dragging) yaw += 0.007;
    const w = canvas.width;
    const hPx = canvas.height;
    ctx.fillStyle = "#171717";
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
      const f = 225 / z2;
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

      if (mode === "wire") {
        ctx.strokeStyle = "#e5e5e5";
        ctx.lineWidth = 1.15;
        ctx.stroke();
      } else if (mode === "normal") {
        const r = Math.round((t.nx * 0.5 + 0.5) * 220);
        const g = Math.round((t.ny * 0.5 + 0.5) * 220);
        const b = Math.round((-t.nz * 0.5 + 0.5) * 220);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
      } else {
        const shade = Math.round(52 + t.ndotl * 175);
        ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    hint.textContent = `Drag to rotate · ${tris.length} visible faces`;
    rafId = requestAnimationFrame(frame);
  }

  return {
    start() {
      if (rafId === null) rafId = requestAnimationFrame(frame);
    },
    stop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };
}

/* ============================================================================
 * 3. INLINE DEMO 2: 2D RIGID-BODY PHYSICS ENGINE
 * ============================================================================ */
function create2DPhysics(drawer) {
  const canvas = document.createElement("canvas");
  canvas.width = 560;
  canvas.height = 260;

  const bar = document.createElement("div");
  bar.className = "demo-bar";

  const hint = document.createElement("span");
  hint.className = "demo-hint";
  hint.textContent = "Click canvas to add a body";

  const controls = document.createElement("div");
  controls.className = "demo-controls";

  let gravityOn = true;
  const gravBtn = document.createElement("button");
  gravBtn.type = "button";
  gravBtn.className = "ctrl-btn active";
  gravBtn.textContent = "Gravity: On";

  const pulseBtn = document.createElement("button");
  pulseBtn.type = "button";
  pulseBtn.className = "ctrl-btn";
  pulseBtn.textContent = "Pulse";

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "ctrl-btn";
  resetBtn.textContent = "Reset";

  controls.appendChild(gravBtn);
  controls.appendChild(pulseBtn);
  controls.appendChild(resetBtn);
  bar.appendChild(hint);
  bar.appendChild(controls);
  drawer.appendChild(canvas);
  drawer.appendChild(bar);

  const ctx = canvas.getContext("2d");
  let bodies = [];
  let pendBob = { x: 370, y: 100, vx: 65, vy: 0, r: 14 };
  const anchor = { x: 280, y: 22, len: 104 };
  let rafId = null;

  const seed = () => {
    bodies = [
      { x: 145, y: 74, vx: 95, vy: 15, r: 15, color: "#f5f5f5" },
      { x: 345, y: 60, vx: -85, vy: 20, r: 19, color: "#a3a3a3" },
      { x: 235, y: 165, vx: 55, vy: -70, r: 13, color: "#737373" }
    ];
    pendBob = { x: 382, y: 76, vx: 0, vy: 0, r: 14 };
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
      color: Math.random() > 0.45 ? "#e5e5e5" : "#a3a3a3"
    });
  });

  gravBtn.addEventListener("click", () => {
    gravityOn = !gravityOn;
    gravBtn.textContent = gravityOn ? "Gravity: On" : "Gravity: Off";
    gravBtn.classList.toggle("active", gravityOn);
  });

  pulseBtn.addEventListener("click", () => {
    bodies.forEach((b) => {
      b.vx += (Math.random() - 0.5) * 260;
      b.vy -= 180;
    });
    pendBob.vx += 165;
  });

  resetBtn.addEventListener("click", seed);

  function step() {
    const dt = 1 / 60;
    const g = gravityOn ? 430 : 0;
    const w = canvas.width;
    const hPx = canvas.height;
    const all = [...bodies, pendBob];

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

    ctx.fillStyle = "#171717";
    ctx.fillRect(0, 0, w, hPx);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(anchor.x, anchor.y);
    ctx.lineTo(pendBob.x, pendBob.y);
    ctx.stroke();

    ctx.fillStyle = "#a3a3a3";
    ctx.beginPath();
    ctx.arc(anchor.x, anchor.y, 3.5, 0, Math.PI * 2);
    ctx.fill();

    for (const b of all) {
      ctx.fillStyle = b === pendBob ? "#ffffff" : b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    hint.textContent = `Click canvas to add a body · ${all.length} active`;
    rafId = requestAnimationFrame(step);
  }

  return {
    start() {
      if (rafId === null) rafId = requestAnimationFrame(step);
    },
    stop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };
}

/* ============================================================================
 * 4. PROJECT LIST & BOOTSTRAP
 * ============================================================================ */
function initProjects() {
  const listEl = document.getElementById("projects-list");
  if (!listEl) return;

  const released = LAB_PROJECTS.filter((p) => p.released).sort((a, b) => a.id - b.id);
  const demoIdParam = new URLSearchParams(window.location.search).get("demo");
  const demoFactories = {
    4: create3DRasterizer,
    93: create2DPhysics
  };

  released.forEach((p) => {
    const item = document.createElement("div");
    item.className = "project-item";

    const head = document.createElement("div");
    head.className = "project-head";

    const left = document.createElement("div");
    left.className = "project-left";

    const link = document.createElement("a");
    link.className = "project-title";
    link.href = p.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = p.title;
    left.appendChild(link);

    let drawer = null;
    let demoCtrl = null;
    let toggleBtn = null;

    if (demoFactories[p.id]) {
      toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "demo-toggle";
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.textContent = "Try demo";
      left.appendChild(toggleBtn);

      drawer = document.createElement("div");
      drawer.className = "demo-drawer";
      drawer.hidden = true;
      demoCtrl = demoFactories[p.id](drawer);

      const setOpen = (open) => {
        drawer.hidden = !open;
        toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
        toggleBtn.textContent = open ? "Hide demo" : "Try demo";
        if (open) demoCtrl.start();
        else demoCtrl.stop();
      };

      toggleBtn.addEventListener("click", () => {
        setOpen(drawer.hidden);
      });

      if (demoIdParam === String(p.id)) {
        setOpen(true);
      }
    }

    const lang = document.createElement("span");
    lang.className = "project-lang";
    lang.textContent = p.lang;

    head.appendChild(left);
    head.appendChild(lang);
    item.appendChild(head);

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = REPO_NOTES[p.id] || "Standalone implementation written from scratch.";
    item.appendChild(desc);

    if (drawer) item.appendChild(drawer);
    listEl.appendChild(item);
  });
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", initProjects);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { LAB_PROJECTS, REPO_NOTES };
}
