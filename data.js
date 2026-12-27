/* Verified public portfolio data (FINAL_PROFILE_FILTERED.md). Zero secrets or excluded items. */
(function () {
  "use strict";

  const AVATAR_SRC = "assets/adarsh-portrait.jpg";

  function getAcademicStatus(now) {
    const date = now && typeof now.getFullYear === "function" ? now : new Date();
    const year = date.getFullYear();
    const onOrAfterMarch31 =
      date.getMonth() > 2 || (date.getMonth() === 2 && date.getDate() >= 31);
    const transitions = Math.max(0, year - 2027 + (onOrAfterMarch31 ? 1 : 0));
    const grade = 10 + transitions;

    if (grade <= 12) {
      return {
        gradeLabel: `Class ${grade}th`,
        stream: "PCM, English & CS",
        note: "Auto-updates every year on 31 March · Roadmap: NDA",
        isGraduated: false,
      };
    }

    return {
      gradeLabel: "Class 12 Graduate",
      stream: "PCM, English & CS",
      note: "Updated automatically on 31 March · Roadmap: NDA",
      isGraduated: true,
    };
  }

  const data = {
    avatarSrc: AVATAR_SRC,
    bio: "I am Adarsh Giri, a student developer building practical software across cloud infrastructure, Android tooling, local-first AI assistants, computer vision, and from-scratch machine learning. My flagship project is InCoder by OvaLab, a browser-based Android IDE and remote build pipeline. I learn by designing, prototyping, and stress-testing systems under real hardware and cost constraints — and I keep published claims grounded in what is actually built and verified.",

    stats: [
      { value: "Most worked", label: "InCoder · GitHub" },
      { value: "250.6M", label: "Devil-250M params" },
      { value: "39", label: "Agent skills" },
      { value: "21.6 MB", label: "neural_AI RSS" },
    ],

    guideLines: {
      top: "One dream, built in phases. Scroll to reveal my bio and full portrait.",
      "about-reveal": "Watch the bio highlight word by word as the ink portrait unfolds.",
      "case-stack": "Every card is a real system — click any tab strip above to pull it to the front.",
      statement: "Build first, verify under real constraints, keep every claim honest.",
      reel: "Four actual InCoder screens: editor, workspace, build config, and live compile.",
      dial: "Scroll step-by-step to rotate all 10 experiments.",
      explore: "Core stack, engineering standards, and verified public links.",
    },

    statementWords: [
      "Most", "students", "wait", "to", "graduate", "before", "building", "real", "systems.",
      "I", "build", "first", "—", "and", "document", "every", "constraint", "honestly.",
    ],

    reelFrames: [
      {
        src: "assets/incoder-editor.png",
        alt: "InCoder Monaco editor showing source control snapshots, file tree, and real-time team chat",
        title: "Editor, Version Snapshots & Team Chat",
        desc: "Monaco editor paired with GitHub/R2 snapshots, visual diffs, and real-time collaborator chat.",
      },
      {
        src: "assets/incoder-dashboard.png",
        alt: "InCoder workspace overview dashboard showing projects, build usage, and drag-and-drop upload",
        title: "Workspace Overview",
        desc: "Project list, daily/monthly build allowance, compute cores, and background folder/.zip upload.",
      },
      {
        src: "assets/incoder-build-modal.png",
        alt: "InCoder build type selector modal for Test APK, Release APK, and App Bundle with incremental cache toggle",
        title: "APK & AAB Build Configuration",
        desc: "Switch between Test APK, signed Release APK, and Play Store AAB with incremental build caching.",
      },
      {
        src: "assets/incoder-live-build.png",
        alt: "InCoder live Android compilation progress modal at 47 percent elapsed 0m 57s",
        title: "Live Cloud Compilation",
        desc: "Isolated non-root Ubuntu 22.04 Android SDK/NDK/Gradle build containers on Cloud Run (asia-south1).",
      },
    ],

    flagships: [
      {
        id: "incoder",
        num: "01",
        name: "InCoder by OvaLab",
        categoryLabel: "Cloud Android IDE",
        status: "Live site",
        tone: "active",
        summary: "Browser-based cloud Android IDE letting developers write Kotlin, Java, and NDK C++ and compile signed APKs/AABs without a heavy local Android Studio setup.",
        highlight: "Pyodide WASM · WebUSB ADB + scrcpy · Cloud Run builds",
        stack: ["React 18", "TypeScript", "Monaco", "Pyodide", "WebUSB ADB", "Cloud Run", "Docker", "Supabase", "Cloudflare R2"],
        primaryLink: { label: "Visit incoder.in ↗", url: "https://incoder.in" },
        visual: { type: "shots" },
        details: {
          problem: "Local Android Studio builds demand high RAM and heavy SDK installs — shutting out students on modest laptops or Chromebooks.",
          architecture: "Split two-service architecture: React/Vite/SSG frontend with Monaco Editor, Pyodide v0.26.1 WASM Python worker, and WebUSB ADB/scrcpy live phone mirroring paired with a scale-to-zero Express API gateway talking to isolated non-root Ubuntu 22.04 Android SDK/NDK/Gradle containers on Google Cloud Run (asia-south1).",
          highlights: [
            "Dual-mode version control: GitHub REST API commits/tags plus R2 cloud snapshots with Monaco visual diffs and Semver pre-rollback checkpoints.",
            "Real-time collaborative editor chat via Supabase Realtime and RLS.",
            "Hardened signup/auth (Zod, Turnstile, disposable-domain blocking, rate limits, signed URLs, CSP/HSTS) and PAYG + wallet + FIFO 180-day refund ledger.",
            "Key risks analyzed: Gradle CPU saturation, JVM OOM pressure, R8/ProGuard & NDK latency, cold starts, keystore security, and predictable per-build cost.",
          ],
          constraints: "AI token packs are listed in pricing.html, though no AI generation SDK is wired in the inspected frontend/backend repos yet.",
          pricing: [
            { tier: "Free", price: "₹0", builds: "2/day · 10/mo", compute: "2 CPU · 5 GB RAM", storage: "2 GB" },
            { tier: "Advance", price: "₹599", builds: "3/day · 30/mo", compute: "4 CPU · 8 GB RAM", storage: "6 GB" },
            { tier: "Pro", price: "₹1,799", builds: "5/day · 50/mo", compute: "6 CPU · 12 GB RAM", storage: "12 GB" },
            { tier: "Researcher", price: "₹5,999", builds: "10/day · 100/mo", compute: "8 CPU · 16 GB RAM", storage: "30 GB" },
          ],
          pricingNote: "Verified from InCoder pricing.html. Add-ons: extra builds (base ₹5 / 10-pack ₹45 / 100-pack ₹399, dynamic by tier), 24h Hackathon Pass (₹499), storage (₹5/GB/mo), CPU boost (+2 cores ₹10/day), team seat (₹299/mo), Web Pack (₹5/mo on Free).",
        },
      },
      {
        id: "neural-ai",
        num: "02",
        name: "Developmental AI (neural_AI)",
        categoryLabel: "AI / ML R&D",
        status: "Active R&D",
        tone: "wip",
        summary: "From-scratch Transformer and hybrid neuro-symbolic memory system starting from zero pretrained weights, separating neural growth from editable SQLite knowledge.",
        highlight: "M5c: 7,498,248 params · BPB 1.1465 · +3.2pp McNemar (p = 0.0328)",
        stack: ["Python 3.13 stdlib", "SQLite FTS5", "PyTorch", "Byte-level BPE"],
        visual: {
          type: "schematic",
          dark: true,
          rows: [
            ["Stage 0 · Zero Pretrained", "463,106 params · 2L"],
            ["M5c · Zero-Gate Growth", "7,498,248 params · 8L"],
            ["M5d · Engram N-Gram", "4 prime buckets"],
            ["M5e · Recurrent Loop", "Deep supervision + EMA"],
            ["Phase 6 · Core Runtime", "21.62 MB RSS · FTS5"],
          ],
        },
        details: {
          problem: "Static pretrained models cannot cleanly separate durable, auditable user facts from learned weights on tight hardware.",
          architecture: "Stage 0 starts with 463,106 params (2L, vocab 262). Function-preserving zero-gated depth expansion grows to promoted M5c (8L, 7.50M params, custom 4,096-vocab BPE). M5d adds Engram hashed N-gram memory; M5e adds recurrent looping.",
          highlights: [
            "Pure Python stdlib + SQLite WAL/FTS5 core runtime measured at 21.62 MB peak RSS (<30 MB cap).",
            "Phase 6 adds EvidenceGraph, SecondBrainGraph, AST MathVerifier, 4-layer AST CodeFirewall + python -I SandboxREPL, and web_chat.py.",
            "Documented 4-tier E2E test infrastructure (115 E2E tests in docs/TEST_INFRA.md).",
          ],
          constraints: "Experimental R&D — not claimed as human-like AGI.",
        },
      },
      {
        id: "friday",
        num: "03",
        name: "Friday",
        categoryLabel: "Local Assistant",
        status: "Active",
        tone: "active",
        summary: "Air-gapped, ~4 GB RAM dual-persona desktop and multi-agent assistant (Jarvis → Atlas → Friday) with multi-stage routing, local voice, and MCP tools.",
        highlight: "25 commits · Needle 2 45M → MiniLM ONNX → Phi-4-mini · MCP",
        stack: ["Python 3.13", "cactus-needle", "Phi-4-mini", "faster-whisper", "Kokoro ONNX", "MCP"],
        primaryLink: { label: "Download on GitHub ↗", url: "https://github.com/ovalab224/friday-for-all" },
        visual: {
          type: "schematic",
          dark: true,
          rows: [
            ["Lineage", "Jarvis → Atlas → Friday"],
            ["Tier 1 · Reflex", "Needle 2 (45M)"],
            ["Tier 2 · Semantic", "16-anchor MiniLM ONNX"],
            ["Tier 3 · Reasoning", "Phi-4-mini / cascade"],
            ["Phase 13 · Actions", "Playwright/CDP + MCP"],
          ],
        },
        details: {
          problem: "Run a responsive, tool-capable personal assistant on modest ~4 GB RAM Windows hardware without calling hosted APIs for every turn.",
          architecture: "3-stage reflex routing (Needle 2 45M → learned pattern store → MiniLM ONNX → Phi-4-mini/cloud cascade), paired with faster-whisper STT, Piper/Kokoro ONNX TTS, SQLite WAL + vector memory, and FastAPI/WebSocket telemetry UI.",
          highlights: [
            "Development progression: Jarvis → Atlas → Friday.",
            "ReAct multi-agent loop with self-healing coder sub-agent, knowledge_core/, and security_core/.",
            "Phase 13 adds a Playwright/CDP browser agent and thread-safe MCP client.",
          ],
          constraints: "Download link points to github.com/ovalab224/friday-for-all — confirm public repo visibility before sharing widely.",
        },
      },
      {
        id: "devil-250m",
        num: "04",
        name: "Devil-250M",
        categoryLabel: "LLM Pretraining",
        status: "Paused",
        tone: "paused",
        summary: "From-scratch 250.6M-parameter causal language model pretraining pipeline for math, science, code, and STEM with multi-shift Kaggle DDP checkpointing.",
        highlight: "250,647,552 params · 18L SwiGLU/RoPE/RMSNorm · HF: Ovalab",
        stack: ["PyTorch DDP", "FP16 AMP", "SwiGLU", "RoPE", "RMSNorm", "ByteLevel BPE"],
        visual: {
          type: "mix",
          segments: [
            { label: "Math 25%", pct: 25, color: "#161615" },
            { label: "Science 25%", pct: 25, color: "#52524f" },
            { label: "Code 25%", pct: 25, color: "#0284c7" },
            { label: "STEM 10%", pct: 10, color: "#a1a19b" },
            { label: "Gen 15%", pct: 15, color: "#d4d4d0" },
          ],
          rows: [
            ["Parameters", "250,647,552 (tied)"],
            ["Context / Vocab", "2,054 / 32,768 BPE"],
            ["Hardware", "2× Tesla T4 · DDP FP16"],
            ["Resume Check", "Verified >5.26M tokens"],
          ],
        },
        details: {
          problem: "Train a 250M-class STEM Transformer reliably across time-limited Kaggle 2× T4 shifts without losing stream state.",
          architecture: "Weight-tied 18-layer decoder (d_model 1024, 16 heads, SwiGLU 2560, max_seq_len 2054). Effective batch 64 (131,456 tokens/step) targeting 5B tokens across interleaved Parquet streams.",
          highlights: [
            "Deterministic PackedTokenStream rank-level serialization verified past step 75 (>5.26M tokens).",
            "model.no_sync() gradient accumulation and fail-closed REQUIRE_RESUME=1 guard.",
          ],
          constraints: "Training is paused for now. Predecessor experiment: neural-200 (248.2M params).",
        },
      },
      {
        id: "ovalab",
        num: "05",
        name: "OvaLab Portal & SSO",
        categoryLabel: "Ecosystem Hub",
        status: "Active MVP",
        tone: "active",
        summary: "Unified ecosystem portal and server-side SSO bridge issuing short-lived custom JWTs across OvaLab products.",
        highlight: "Next.js 16 · Firebase Admin ID-token check · 5-min custom JWTs",
        stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Firebase Admin", "JWT"],
        primaryLink: { label: "Visit ovalab.vercel.app ↗", url: "https://ovalab.vercel.app" },
        visual: { type: "logo", src: "assets/ovalab-logo.png", alt: "OvaLab infinity-diamond emblem" },
        details: {
          problem: "Avoid duplicating Google sign-in and session logic independently across InCoder and TraceX.",
          architecture: "/sso UI and POST /api/auth/sso verify Firebase Google ID tokens server-side and mint 5-minute custom JWTs scoped to aud: [\"incoder\", \"tracex\"].",
          highlights: [
            "Next.js 16.3.6 + React 19.2.8 + Tailwind CSS v4.",
            "Centralizes sign-in with short-lived custom tokens.",
          ],
          constraints: "Active MVP (2 commits). Verify live uptime as additional products connect.",
        },
      },
      {
        id: "tracex",
        num: "06",
        name: "TraceX",
        categoryLabel: "AI Video Memory",
        status: "Active WIP",
        tone: "wip",
        summary: "Semantic video memory and search platform. Phase 1 web app, auth/OTP, onboarding, Razorpay UI, and dashboard shell are built; media pipeline is planned.",
        highlight: "Phase 1 shipped · Phase 2–5: chunked ingest → GPU → Qdrant",
        stack: ["React 18", "TypeScript", "Vite", "Supabase", "Razorpay", "Cloud Run"],
        primaryLink: { label: "Visit TraceX ↗", url: "https://trace224.vercel.app" },
        visual: {
          type: "timeline",
          rows: [
            ["Phase 1 (Built)", "SEO, Auth/OTP, Billing UI"],
            ["Phase 2–5 (Planned)", "1-min chunks → S3 / R2"],
            ["GPU Indexing", "CLIP · Whisper · PaddleOCR"],
            ["Vector Search", "Qdrant moment jumping"],
          ],
        },
        details: {
          problem: "Finding a specific spoken or visual moment inside long recordings is slow and manual.",
          architecture: "Phase 1 ships React + Supabase Auth/OTP + onboarding + Razorpay UI plus a lightweight Express webhook gateway. Phases 2–5 specify 1-minute chunking → S3/R2 → RunPod GPU workers → Qdrant.",
          highlights: [
            "Raw-body webhook HMAC verification on backend routes.",
            "Clear boundary between shipped Phase 1 and planned Phase 2–5 indexing.",
          ],
          constraints: "Media upload and vector indexing are planned for Phase 2+, not yet live.",
        },
      },
      {
        id: "eva",
        num: "07",
        name: "EVA",
        categoryLabel: "Android Offline AI",
        status: "Waiting to start",
        tone: "paused",
        summary: "Privacy-first native Android offline voice AI architecture combining llama.cpp (Vulkan JNI), Vosk STT, Piper TTS, and on-device MiniLM memory.",
        highlight: "Kotlin 2.0 · Jetpack Compose · 3-layer inference · EN / Hinglish",
        stack: ["Kotlin 2.0", "Jetpack Compose", "Hilt", "Room", "llama.cpp JNI", "Vosk", "Piper"],
        visual: {
          type: "schematic",
          dark: false,
          rows: [
            ["UI Layer", "Jetpack Compose · Material 3"],
            ["Orchestrator", "Qwen 2.5 0.5B + MiniLM"],
            ["Inference", "llama.cpp JNI (Vulkan)"],
            ["Voice I/O", "Vosk STT · Piper TTS"],
          ],
        },
        details: {
          problem: "Bring multilingual offline voice AI and local memory directly onto Android devices without cloud round-trips.",
          architecture: "Multi-module Android codebase with 3-layer inference (GGUF Q4_K_M main + 0.5B orchestrator + ONNX MiniLM memory), SHA256-verified WorkManager downloads, and Play Asset Delivery packs.",
          highlights: [
            "Material 3 Compose UI with ABI-split APKs (minSdk 26 / targetSdk 34).",
            "Designed for 10 personalities across English and Hinglish packs.",
          ],
          constraints: "Currently waiting for the right time to start active rollout.",
        },
      },
    ],

    lab: [
      {
        name: "Face Brightener",
        status: "Prototype",
        tone: "proto",
        summary: "Enhances dark-room faces naturally on video without washing out the background or adding harsh halos.",
        detail: "OpenCV YuNet ONNX · gamma+CLAHE · Zero-DCE/YCrCb · 88.3% detect (1080p) · Stage 2B ~625.9 ms/frame",
        tech: "OpenCV · YuNet ONNX · LiteRT",
      },
      {
        name: "SafeSense & Smart Study Monitor",
        status: "Prototype",
        tone: "proto",
        summary: "Watches for drowsiness, face coverage, and phone distraction in real time, triggering instant alerts.",
        detail: "Evolved from Python YOLOv8n + cvzone to native Kotlin CameraX + MediaPipe (Study / Driver / Fleet modes)",
        tech: "Kotlin · CameraX · MediaPipe · YOLOv8n",
      },
      {
        name: "Skills-for-all",
        status: "Published",
        tone: "active",
        summary: "Open library of reusable AI agent instructions so coding assistants follow consistent engineering rules.",
        detail: "39 skills across engineering discipline, security, UI/UX catalogs, SEO, SQL, MCP, docs & testing",
        tech: "Markdown · Python · JSON/CSV",
        url: "https://github.com/ovalab224/skills-for-all",
      },
      {
        name: "Universal Headphone Remapper",
        status: "Development phase",
        tone: "proto",
        summary: "Turns ordinary Bluetooth headphone media buttons into custom 1×–5× shortcut gestures on Windows without firmware edits.",
        detail: "Win32 WH_KEYBOARD_LL hook · loop protection · profiles · Safe Mode · 6 unittest modules",
        tech: "Python 3.13 · pywin32",
      },
      {
        name: "GestureOS",
        status: "Prototype",
        tone: "proto",
        summary: "Lets you move a virtual cursor and trigger device actions using webcam hand gestures — no mouse or touch needed.",
        detail: "100-gesture catalog · MediaPipe Hands → WebSocket → ADB/Termux + Kotlin AccessibilityService archive",
        tech: "MediaPipe · WebSocket · ADB",
      },
      {
        name: "Memory Graph",
        status: "Working",
        tone: "active",
        summary: "Stores personal topics and links in a local SQLite graph you can inspect visually as a connected map.",
        detail: "Zero-dependency Python stdlib · WAL SQLite · offline Canvas radial viewer + staged human approval",
        tech: "Python stdlib · SQLite · Canvas",
      },
      {
        name: "Quantum & Randomness Scripts",
        status: "Scripts",
        tone: "wip",
        summary: "Hands-on math scripts exploring quantum entanglement and testing how random hash outputs really behave.",
        detail: "Qiskit 10-qubit GHZ/superposition/phase inversion · HMAC-SHA512 entropy, runs & autocorrelation tests",
        tech: "Python · Qiskit · NumPy",
      },
      {
        name: "Stealth AI Arena",
        status: "Complete",
        tone: "active",
        summary: "Top-down 2D stealth game where you evade an autonomous sensory hunter using sightlines, smoke, and sound.",
        detail: "Exact O(N log N) raycaster · wall-attenuated acoustics · Minkowski A* string-pulling · 4-state AI FSM",
        tech: "TypeScript · Vite · Canvas · Vitest",
      },
      {
        name: "Samurai SVG Video",
        status: "Demo",
        tone: "active",
        summary: "Animated 8-keyframe samurai duel delivered in one tiny browser file with generated sound effects.",
        detail: "Zero-dependency 97 KB HTML/SVG · procedural Web Audio katana/taiko synthesis · Web Speech narration",
        tech: "SVG · Web Audio API · JS",
      },
      {
        name: "Daily Ritual",
        status: "Offline PWA",
        tone: "active",
        summary: "Offline-first habit tracker designed around consistency and recovery rather than punishing broken streaks.",
        detail: "IndexedDB (Dexie) · focus timer · mood reflections · BYOK multi-provider AI coach",
        tech: "React 18 · Vite 6 · Dexie",
      },
    ],

    stackChips: [
      "TypeScript", "JavaScript", "Python", "Kotlin", "SQL",
      "React 18/19", "Next.js 16", "Vite", "Tailwind CSS", "Monaco",
      "Jetpack Compose", "CameraX", "Pyodide WASM", "WebUSB / WebCodecs",
      "Node.js 22", "Express", "FastAPI", "Docker", "Cloud Run",
      "Supabase", "Firebase Admin", "Cloudflare R2", "Redis", "Razorpay & Stripe",
      "PyTorch DDP", "ByteLevel BPE", "llama.cpp JNI", "ONNX Runtime", "LiteRT",
      "OpenCV", "MediaPipe", "YOLOv8n", "faster-whisper", "Vosk / Piper / Kokoro", "MCP", "Qiskit",
    ],

    learningList: [
      "Learns by building real systems under hardware, RAM, and cost limits.",
      "Prefers worked examples, step-by-step breakdowns, tables, and cheat sheets.",
      "Values strict fundamentals, zero fake metrics, and candid technical feedback.",
    ],

    links: [
      { label: "GitHub", sub: "ovalab224", url: "https://github.com/ovalab224" },
      { label: "InCoder", sub: "incoder.in", url: "https://incoder.in" },
      { label: "OvaLab", sub: "ovalab.vercel.app", url: "https://ovalab.vercel.app" },
      { label: "TraceX", sub: "trace224.vercel.app", url: "https://trace224.vercel.app" },
      { label: "Friday (Download)", sub: "friday-for-all", url: "https://github.com/ovalab224/friday-for-all" },
      { label: "Skills-for-all", sub: "39 agent skills", url: "https://github.com/ovalab224/skills-for-all" },
      { label: "Hugging Face", sub: "huggingface.co/Ovalab", url: "https://huggingface.co/Ovalab" },
    ],
  };

  window.PORTFOLIO_DATA = Object.freeze(data);
  window.getAcademicStatus = getAcademicStatus;
})();
