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
  4: "4x4 matrix math, backface culling, depth sorting, and unit tests without WebGL.",
  6: "Byte-pair encoding tokenizer, reverse-mode autograd, causal self-attention, and CLI sampling.",
  7: "Group Relative Policy Optimization (GRPO) reasoning loop and distillation prototype in Python.",
  60: "Minimal Fiber reconciliation loop, task scheduling, and hook state array in plain JavaScript.",
  93: "Impulse collision solver, separating axis geometry, and iterative constraint relaxation.",
  98: "Lexer, parser, AST, and JVM classfile bytecode generator emitting runnable .class files."
};

/* ============================================================================
 * 2. DEMO 01: 3D SOFTWARE RASTERIZER (HTML5 2D Canvas)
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
  let yaw = 0.5;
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
    const w = canvas.width;
    const hPx = canvas.height;

    ctx.fillStyle = "#1B1A18";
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
      const f = 275 / z2;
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

      const ndotl = Math.max(0.12, (nx / nl) * -0.45 + (ny / nl) * -0.5 + (nz / nl) * -0.74);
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
        ctx.strokeStyle = "#E6DFD1";
        ctx.lineWidth = 1.25;
        ctx.stroke();
      } else if (renderMode === "normal") {
        const r = Math.round((t.nx * 0.5 + 0.5) * 215);
        const g = Math.round((t.ny * 0.5 + 0.5) * 195);
        const b = Math.round((-t.nz * 0.5 + 0.5) * 185);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
      } else {
        const r = Math.round(58 + t.ndotl * 155);
        const g = Math.round(28 + t.ndotl * 42);
        const b = Math.round(26 + t.ndotl * 34);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.strokeStyle = "rgba(245, 242, 235, 0.22)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
    }

    if (hud) {
      const label = renderMode === "gouraud" ? "Shaded" : renderMode === "wire" ? "Wireframe" : "Normals";
      hud.textContent = `Drag to rotate · ${label} · ${tris.length} visible faces`;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ============================================================================
 * 3. DEMO 02: 2D RIGID-BODY PHYSICS ENGINE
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
  let pendBob = { x: 375, y: 120, vx: 65, vy: 0, r: 15 };
  const anchor = { x: 280, y: 26, len: 122 };

  const seed = () => {
    bodies = [
      { x: 145, y: 88, vx: 95, vy: 15, r: 17, color: "#9E2A2B" },
      { x: 345, y: 72, vx: -85, vy: 20, r: 21, color: "#E6DFD1" },
      { x: 235, y: 195, vx: 55, vy: -70, r: 14, color: "#A99F8D" }
    ];
    pendBob = { x: 392, y: 84, vx: 0, vy: 0, r: 15 };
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
      r: 11 + Math.random() * 9,
      color: Math.random() > 0.45 ? "#9E2A2B" : "#E6DFD1"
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
        b.vx += (Math.random() - 0.5) * 270;
        b.vy -= 190;
      });
      pendBob.vx += 170;
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", seed);
  }

  function stepPhysics() {
    const dt = 1 / 60;
    const g = gravityOn ? 440 : 0;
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

    ctx.fillStyle = "#1B1A18";
    ctx.fillRect(0, 0, w, hPx);

    ctx.strokeStyle = "rgba(230, 223, 209, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(anchor.x, anchor.y);
    ctx.lineTo(pendBob.x, pendBob.y);
    ctx.stroke();

    ctx.fillStyle = "#A99F8D";
    ctx.beginPath();
    ctx.arc(anchor.x, anchor.y, 4, 0, Math.PI * 2);
    ctx.fill();

    for (const b of all) {
      ctx.fillStyle = b === pendBob ? "#C44536" : b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    if (hud) {
      hud.textContent = `Click canvas to spawn · ${all.length} active bodies`;
    }
    requestAnimationFrame(stepPhysics);
  }
  requestAnimationFrame(stepPhysics);
}

/* ============================================================================
 * 4. WALKTHROUGH 03: HONEST ATTENTION & JVM BYTECODE TRACE
 * ============================================================================ */
function initWalkthroughWidget() {
  const box = document.getElementById("walkthrough-box");
  if (!box) return;

  const tokens = ["the", "cat", "sat", "on", "mat"];
  const weights = [
    [1.0, 0, 0, 0, 0],
    [0.34, 0.66, 0, 0, 0],
    [0.14, 0.52, 0.34, 0, 0],
    [0.09, 0.18, 0.44, 0.29, 0],
    [0.08, 0.22, 0.19, 0.35, 0.16]
  ];

  const jvmSteps = [
    { op: "00: iload_0", stack: "[n=6] · push argument" },
    { op: "01: iconst_1 ; if_icmple", stack: "6 > 1 · fall through" },
    { op: "08: iload_0 ; iconst_1 ; isub", stack: "[6, 5]" },
    { op: "12: invokestatic fact(I)I", stack: "[6, 120]" },
    { op: "15: imul ; ireturn", stack: "return 720" }
  ];

  let activeTab = "attention";
  let selectedToken = 2;
  let jvmStep = 0;

  const repoLink = document.getElementById("engine3-repo-link");
  const noteEl = document.getElementById("walkthrough-note");
  const modeLabel = document.getElementById("walkthrough-mode-label");

  const render = () => {
    if (repoLink) {
      if (activeTab === "attention") {
        repoLink.href = "https://github.com/KhaledAlm-06/gpt-llm-from-scratch-python";
        repoLink.textContent = "Inspect gpt-llm-from-scratch-python \u2197";
      } else {
        repoLink.href = "https://github.com/KhaledAlm-06/enkel-jvm-bytecode-compiler-java";
        repoLink.textContent = "Inspect enkel-jvm-bytecode-compiler-java \u2197";
      }
    }

    if (noteEl) {
      noteEl.textContent = activeTab === "attention"
        ? "Showing an illustrative causal-mask attention example (future tokens strictly masked to 0)."
        : "Showing the compiled JVM operand stack trace emitted for fact(6) = 720.";
    }

    if (modeLabel) {
      modeLabel.textContent = activeTab === "attention"
        ? "Illustrative causal self-attention weights"
        : "Compiled JVM 0xCAFEBABE trace";
    }

    box.innerHTML = "";
    if (activeTab === "attention") {
      const cap = document.createElement("p");
      cap.className = "walkthrough-caption";
      cap.textContent = "Select a query token to inspect earlier visible context:";
      box.appendChild(cap);

      const tokRow = document.createElement("div");
      tokRow.className = "token-row";
      tokens.forEach((tok, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tok-btn" + (idx === selectedToken ? " active" : "");
        b.textContent = tok;
        b.addEventListener("click", () => {
          selectedToken = idx;
          render();
        });
        tokRow.appendChild(b);
      });
      box.appendChild(tokRow);

      const bars = document.createElement("div");
      bars.className = "attn-bars";
      const rowW = weights[selectedToken];
      tokens.forEach((tok, idx) => {
        const pct = Math.round(rowW[idx] * 100);
        const r = document.createElement("div");
        r.className = "attn-row";
        r.innerHTML = `<span>${tok}</span><div class="attn-track"><div class="attn-fill" style="width:${pct}%"></div></div><span>${idx > selectedToken ? "MASK" : pct + "%"}</span>`;
        bars.appendChild(r);
      });
      box.appendChild(bars);
    } else {
      const cap = document.createElement("p");
      cap.className = "walkthrough-caption";
      cap.textContent = "Click any emitted bytecode instruction to step the operand stack:";
      box.appendChild(cap);

      const list = document.createElement("div");
      list.className = "jvm-list";
      jvmSteps.forEach((st, idx) => {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "jvm-step" + (idx === jvmStep ? " active" : "");
        row.innerHTML = `<span>${st.op}</span><span>${st.stack}</span>`;
        row.addEventListener("click", () => {
          jvmStep = idx;
          render();
        });
        list.appendChild(row);
      });
      box.appendChild(list);
    }
  };

  document.querySelectorAll("[data-inspector]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.getAttribute("data-inspector") || "attention";
      document.querySelectorAll("[data-inspector]").forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });
  });

  render();
}

/* ============================================================================
 * 5. ON-PAGE PUBLIC REPOSITORY DIRECTORY
 * ============================================================================ */
function initRepoDirectory() {
  const filterBar = document.getElementById("repos-filter-bar");
  const listEl = document.getElementById("repos-list");
  const countEl = document.getElementById("live-repo-count");
  const releasedPool = LAB_PROJECTS.filter((p) => p.released).sort((a, b) => a.id - b.id);

  if (countEl) {
    countEl.textContent = `${releasedPool.length} public repos`;
  }

  if (!listEl) return;
  let activeLang = "All";

  const draw = () => {
    listEl.innerHTML = "";
    const filtered = activeLang === "All"
      ? releasedPool
      : releasedPool.filter((p) => p.lang === activeLang);

    filtered.forEach((p) => {
      const row = document.createElement("div");
      row.className = "repo-row";
      const desc = REPO_NOTES[p.id] || "Standalone from-scratch implementation.";
      row.innerHTML =
        `<span class="repo-id">#${String(p.id).padStart(3, "0")}</span>` +
        `<span class="repo-title">${p.title}</span>` +
        `<span class="repo-desc">${desc}</span>` +
        `<span class="repo-lang">${p.lang}</span>` +
        `<span class="repo-action"><a class="text-link" href="${p.url}" target="_blank" rel="noopener noreferrer">GitHub &nearr;</a></span>`;
      listEl.appendChild(row);
    });
  };

  if (filterBar) {
    const langs = ["All", ...new Set(releasedPool.map((p) => p.lang))];
    langs.forEach((lang) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ctrl-btn" + (lang === "All" ? " active" : "");
      b.textContent = lang === "All" ? `All (${releasedPool.length})` : lang;
      b.addEventListener("click", () => {
        activeLang = lang;
        filterBar.querySelectorAll(".ctrl-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        draw();
      });
      filterBar.appendChild(b);
    });
  }

  draw();
}

/* ============================================================================
 * 6. CV MODAL & CLIPBOARD COPY
 * ============================================================================ */
function initUI() {
  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toast.hidden = true; }, 2200);
  };

  document.querySelectorAll(".copy-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      if (!val) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(val);
        }
      } catch {}
      showToast(`Copied ${val}`);
    });
  });

  const cvModal = document.getElementById("cv-modal");
  const cvClose = document.getElementById("close-cv-btn");
  const cvPrint = document.getElementById("print-cv-btn");
  ["open-cv-btn", "open-cv-hero", "open-cv-footer"].forEach((id) => {
    const el = document.getElementById(id);
    if (el && cvModal) el.addEventListener("click", () => { cvModal.hidden = false; });
  });
  if (cvClose && cvModal) cvClose.addEventListener("click", () => { cvModal.hidden = true; });
  if (cvPrint) cvPrint.addEventListener("click", () => window.print());
  if (cvModal) {
    cvModal.addEventListener("click", (e) => {
      if (e.target === cvModal) cvModal.hidden = true;
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !cvModal.hidden) cvModal.hidden = true;
    });
  }
}

/* ============================================================================
 * 7. BOOTSTRAP
 * ============================================================================ */
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    init3DRasterizer();
    init2DPhysics();
    initWalkthroughWidget();
    initRepoDirectory();
    initUI();
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { LAB_PROJECTS, REPO_NOTES };
}
