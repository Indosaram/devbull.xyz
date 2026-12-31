export interface OpenSourceProject {
  id: string
  name: string
  version?: string
  tagline: string
  summary: string
  stack: string[]
  stars?: number
  repoUrl: string
  packageUrl?: string
  packageLabel?: string
  docsUrl?: string
  featured?: boolean
  highlights: string[]
}

export interface PublishedBook {
  id: string
  titleEn: string
  titleKo?: string
  year: string
  publisher: string
  edition: string
  isbn?: string
  coverSrc: string
  summary: string
  topics: string[]
  bookUrl: string
  courseUrl?: string
}

export const flagshipProjects: OpenSourceProject[] = [
  {
    id: 'logxide',
    name: 'LogXide',
    version: 'v0.4.0',
    tagline: 'Rust-powered Python logging for CPython 3.12–3.15 & free-threaded 3.15t',
    summary:
      'Stdlib-compatible logging runtime written in Rust (PyO3 0.30, gil_used = false). Replaces CPython str.__mod__ and lock contention on the hot path with an atomic level gate, pure-Rust %-formatting, and native background File, HTTP, Sentry, and OTLP sinks.',
    stack: ['Rust', 'PyO3 0.30', 'Python 3.15t', 'OpenTelemetry', 'Sentry SDK 3.x'],
    stars: 42,
    repoUrl: 'https://github.com/Indosaram/logxide',
    packageUrl: 'https://pypi.org/project/logxide/',
    packageLabel: 'PyPI · logxide 0.4.0',
    docsUrl: '/blog/logxide/free-threaded-python-315t',
    featured: true,
    highlights: [
      '1.52M rec/s single-thread literal throughput (12.0x stdlib on CPython 3.15.2t)',
      '1.37M rec/s 2-thread %-formatted FileHandler throughput under no-GIL 3.15t (8.41x stdlib)',
      '43 prebuilt release artifacts including cp315 & cp315t wheels across Linux, macOS, and Windows',
    ],
  },
  {
    id: 'ferryx',
    name: 'Ferryx',
    tagline: 'Native terminal workspace for parallel AI coding agents',
    summary:
      'GPU-accelerated desktop workspace built on Rust, Tauri, libghostty, and wgpu. Isolates concurrent coding agents in dedicated Git worktrees with persistent PTY sessions, embedded browser inspection tabs, and authenticated mobile remote access.',
    stack: ['Rust', 'Tauri', 'Ghostty', 'wgpu', 'Git Worktrees'],
    stars: 23,
    repoUrl: 'https://github.com/Indosaram/ferryx',
    docsUrl: '/blog/ferryx-zero-cost-ci-optimization',
    featured: true,
    highlights: [
      'Zero-collision parallel agent execution via automatic Git worktree lifecycle management',
      'Native wgpu + Ghostty terminal rendering paired with side-by-side live preview tabs',
      'Persistent daemon sessions controllable locally or over encrypted mobile remote links',
    ],
  },
  {
    id: 'mhc',
    name: 'MHC',
    tagline: 'Native Rust coding-agent runtime & orchestration port',
    summary:
      'Compiled Rust implementation of the senpi coding agent architecture incorporating structured multi-agent planning, deterministic tool sandboxes, and verification loops.',
    stack: ['Rust', 'Tokio', 'LLM Harnesses'],
    stars: 12,
    repoUrl: 'https://github.com/Indosaram/mhc',
    highlights: [
      'Single static binary startup with predictable memory footprint across long agent sessions',
      'Explicit separation between plan execution and post-diff verification gates',
    ],
  },
  {
    id: 'openpeach',
    name: 'OpenPeach',
    tagline: 'Zero-VM mobile UI simulator in the browser & MCP',
    summary:
      'MIT-licensed browser and MCP simulator that runs unmodified React Native/Expo, SwiftUI (SwiftWasm), Capacitor, and Flutter apps with zero mobile OS VM, lowering UI into a deterministic SceneTree rendered by Skia / CanvasKit.',
    stack: ['TypeScript', 'SwiftWasm', 'Skia / CanvasKit', 'Bun', 'MCP'],
    stars: 50,
    repoUrl: 'https://github.com/Indosaram/openpeach',
    highlights: [
      '34/35 (97.1%) unmodified open-source apps passing across 4 mobile frameworks with 0-line app changes',
      '<0.5% RGBA pixel diff across 14/14 SwiftUI iOS 27.2 screens and <1.0% across 8/8 UIKit screens',
      'Built-in MCP server for coding agents and zero-backend static preview exports (bunx @openpeach/cli)',
    ],
  },
  {
    id: 'mahoquot',
    name: 'Mahoquot',
    tagline: 'Desktop quota & account router for AI coding providers',
    summary:
      'Tauri v2 desktop control plane paired with mahoquot-proxy for tracking token burn, rate-limit windows, and failover routing across multiple LLM coding subscriptions.',
    stack: ['TypeScript', 'Rust', 'Tauri v2'],
    stars: 7,
    repoUrl: 'https://github.com/Indosaram/mahoquot',
    highlights: [
      'Real-time window utilization tracking before autonomous loops hit provider rate caps',
    ],
  },
  {
    id: 'opengestalt',
    name: 'OpenGestalt',
    version: 'v4.2',
    tagline: 'Closed-loop RL visual craft & DOM verification harness for frontend agents',
    summary:
      'Zero-dependency Node 20 + headless Chromium CDP evaluation engine scoring generated interfaces against a 10D Human-Pro visual manifold, WCAG 2.2 AA computed DOM contrast, and 390px mobile ergonomics.',
    stack: ['Node.js', 'Chrome CDP', '10D Manifold', 'WCAG 2.2'],
    repoUrl: 'https://github.com/Indosaram/opengestalt',
    highlights: ['Used directly to audit and verify the visual & DOM craft floor of devbull.xyz'],
  },
]

export const publishedBooks: PublishedBook[] = [
  {
    id: 'beginning-axum-apress',
    titleEn: 'Beginning Axum: Learning Modern Web Development With Rust',
    year: '2026',
    publisher: 'Apress (Springer Nature)',
    edition: 'English edition',
    isbn: '979-8-8688-2630-6',
    coverSrc: '/static/images/2026/beginning-axum-apress.jpg',
    summary:
      'Hands-on guide to modern backend development in Rust with Axum — covering Tokio async runtimes, Tower middleware and JWT authentication, SeaORM with PostgreSQL, WebSockets, and deploying a real-time chat server.',
    topics: ['Rust', 'Axum', 'Tokio', 'Tower', 'SeaORM', 'WebSockets'],
    bookUrl: 'https://link.springer.com/book/10.1007/979-8-8688-2631-3',
  },
  {
    id: 'axum-rust-book',
    titleEn: 'Production Backend Rust with Axum',
    titleKo: '실전 백엔드 러스트 Axum 프로그래밍',
    year: '2025',
    publisher: 'LUVIT',
    edition: 'Korean edition',
    coverSrc: '/static/images/2025/axum_book.jpg',
    summary:
      'Project-driven guide to building high-concurrency Rust web services on Tokio and Axum — covering type-safe routing, Tower middleware, SQLx connection pooling, SSE/WebSockets, and cloud deployment.',
    topics: ['Rust', 'Axum', 'Tokio', 'SQLx', 'WebSockets'],
    bookUrl: '/blog/axum-book',
  },
  {
    id: 'rust-for-pythonistas',
    titleEn: 'Rust Programming for Python Developers',
    titleKo: '파이썬과 비교하며 배우는 러스트 프로그래밍',
    year: '2024',
    publisher: 'Yes24 / Inflearn',
    edition: 'Korean edition',
    coverSrc: '/static/images/2024/06/Capture-2024-06-10-215709.png',
    summary:
      'Side-by-side bridge from Python to Rust ownership, lifetimes, concurrency, async runtimes, and shipping native Python extension modules with PyO3.',
    topics: ['Rust', 'Python', 'PyO3', 'Ownership', 'Concurrency'],
    bookUrl: 'https://www.yes24.com/Product/Goods/126578252',
    courseUrl: 'https://inf.run/Gb1up',
  },
]
