import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  FaArrowUp,
  FaArrowUpRightFromSquare,
  FaEnvelope,
  FaGithub,
  FaTelegram,
} from 'react-icons/fa6';

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- primitives ---------- */

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setValue(to);
      return;
    }
    const start = performance.now();
    const duration = 1500;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

function SectionHead({
  eyebrow,
  title,
  caption,
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  caption: string;
  dark?: boolean;
}) {
  return (
    <div className={`section-head ${dark ? 'on-dark' : ''}`}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="section-caption">{caption}</p>
      </Reveal>
    </div>
  );
}

/* ---------- data (unchanged, honest) ---------- */

const STATS = [
  { figure: 186, suffix: '', label: 'API routes in the BinaHub platform', note: 'Largest single system' },
  { figure: 107, suffix: '', label: 'Database migrations shipped', note: 'Schema kept in lockstep' },
  { figure: 60, suffix: '+', label: 'Automated tests guarding WUUS', note: 'Run on every change' },
  { figure: 18, suffix: '', label: 'EVM chains integrated in MultiChainGM', note: 'One integration layer' },
] as const;

const STAT_MAX = 200;
const TICKS = [0, 50, 100, 150, 200];

const STACK = [
  'Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Node.js',
  'AI agents', 'Codex', 'Tailwind CSS', 'Resend', 'Vercel', 'Docker',
  'Ethers.js', 'GraphQL', 'MongoDB', 'GitHub Actions',
];

const SKILLS: Array<{ title: string; items: string[] }> = [
  {
    title: 'AI Engine & Integration',
    items: [
      'OpenRouter / 9Router model routing',
      'Custom agentic architecture',
      'Agentic sales workflows with Openclaw',
      'AI assessment and proposal generation',
    ],
  },
  {
    title: 'Frontend Development',
    items: ['React', 'Next.js', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'Backend & API',
    items: ['Node.js', 'Authentication', 'API integration', 'RESTful APIs'],
  },
  {
    title: 'Automation Stack',
    items: [
      'Resend for emails and reporting',
      'Automated business reporting workflows',
      'Composio integration roadmap',
      'AI lead generation roadmap',
    ],
  },
  {
    title: 'Security & Best Practices',
    items: [
      'Webhook signature verification (HMAC)',
      'Strict CSP / HSTS headers',
      'Automated tests & CI quality gates',
    ],
  },
  {
    title: 'Web3 Integration (Frontend)',
    items: ['Ethers.js', 'web3.js', 'Thirdweb SDK', 'EVM wallet & contract integration'],
  },
  {
    title: 'Graph Protocol & Subgraph',
    items: ['Subgraph', 'GraphQL', 'Data indexing'],
  },
  {
    title: 'NoSQL Databases',
    items: ['MongoDB', 'Mongoose', 'Atlas'],
  },
  {
    title: 'Infrastructure & DevOps',
    items: ['GitHub', 'Docker', 'VPS'],
  },
];

const PROJECTS: Array<{
  title: string;
  status: string;
  description: string;
  demoLink?: string;
  repoLink?: string;
  tags: string[];
  live?: boolean;
}> = [
  {
    title: 'BinaHub',
    status: 'Live',
    description:
      'Business diagnosis & development platform built solo from zero and operated in production: 186-route API, 107 migrations, consultant portal, AI assessment workflows, and a 90-day client program.',
    demoLink: 'https://binahub.id',
    repoLink: 'https://github.com/binahubid',
    tags: ['Live product', 'AI platform', 'Full-stack'],
    live: true,
  },
  {
    title: 'WUUS',
    status: 'Live',
    description:
      'Full-stack web studio for Indonesian SMEs: Supabase backend with migrations and SQL tests, inquiry-to-email/cron pipeline, sales chat with admin panel, and ~60 automated tests.',
    demoLink: 'https://webuntukusaha.com',
    repoLink: 'https://github.com/faisalfarizi22/wuus',
    tags: ['Live product', 'Full-stack', 'Automation'],
    live: true,
  },
  {
    title: 'MultiChainGM (GannetX)',
    status: 'Live',
    description:
      'Multi-chain Web3 utility product iterated for a year: GM tracking across 18 EVM chains, token tooling, and an AI-assisted contract builder UI. Frontend and integration layer.',
    demoLink: 'https://multichain-gm.vercel.app',
    repoLink: 'https://github.com/faisalfarizi22/MultiChainGM',
    tags: ['Web3 frontend', 'Live demo', 'Integration'],
    live: true,
  },
  {
    title: 'tiny-chess-4k',
    status: 'Bounty',
    description:
      "A 4 KB Python chess engine (PeSTO evaluation, PVS, null-move pruning, LMR) built by directing an AI coding agent for make.fun's 'strongest chess engine in 4 KB' bounty — $500 in USDC.",
    repoLink: 'https://github.com/GM-Builder/tiny-chess-4k',
    tags: ['AI agent', 'Python', 'USDC bounty'],
  },
  {
    title: 'make.fun Getting Started',
    status: 'Guide',
    description:
      'Step-by-step guide to earning USDC bounties on make.fun with an AI coding agent — written from first-hand bounty experience.',
    repoLink: 'https://github.com/GM-Builder/makefun-getting-started',
    tags: ['Guide', 'AI agents', 'Bounties'],
  },
  {
    title: 'Veloprome',
    status: 'Live',
    description:
      'A prompt bank platform for collecting, organizing, and reusing high-value AI prompts across business, development, and automation workflows.',
    demoLink: 'https://veloprome.com',
    repoLink: 'https://github.com/faisalfarizi22/prompt-vault',
    tags: ['Prompt bank', 'AI workflow', 'Live product'],
    live: true,
  },
  {
    title: 'AI Website Builder (Beta)',
    status: 'Beta',
    description:
      'AI website builder for WebUntukUsaha: generates a PRD and site code from a business brief, with a credit system — built to connect with Veloprome prompts.',
    demoLink: 'https://build.webuntukusaha.com',
    tags: ['Beta', 'AI builder', 'Integration'],
  },
  {
    title: 'buhanib — BinaHub Staging',
    status: 'Staging',
    description:
      'Staging environment for the BinaHub public website: bilingual Next.js site with program catalog and recommendation funnel, CI quality gates, and semver releases (v0.2.47).',
    repoLink: 'https://github.com/faisalfarizi22/buhanib',
    tags: ['Staging', 'CI/CD', 'Next.js'],
  },
];

/* Trajectory as a smooth line chart. Y is a schematic "scope of shipped work" —
   labelled as such on the chart; the years and notes are the real record. */
const PATH = [
  { year: '2021', y: 12, what: 'Free bootcamp', note: 'One-month full-stack training, first static sites' },
  { year: '2024', y: 38, what: 'Self-taught Next.js', note: 'TypeScript and full Web3 dApp frontends' },
  { year: '2025', y: 64, what: 'AI-assisted coding', note: 'One product iterated for a full year' },
  { year: 'Now', y: 92, what: 'AI-directed, human-verified', note: 'BinaHub in production, tests and CI gates' },
];

const WHY = [
  {
    title: 'Ships Complete Products Solo',
    description:
      'I built BinaHub from zero alone and run it in production — API, database, portals, and automation included. You get a finished, working product, not a prototype that needs rescuing.',
    verdict: 'Finished systems, not prototypes',
  },
  {
    title: 'AI-Directed, Human-Verified',
    description:
      'AI agents write the code; I own the architecture, the verification, and the outcome — automated tests, CI gates, webhook security, and honest status reporting on every delivery.',
    verdict: 'Verified before it ships',
  },
  {
    title: 'Business Automation Focus',
    description:
      'From AI assessment and report generation to sales-chat and proposal automation, I build systems that remove manual work from real business workflows — the same systems running inside BinaHub today.',
    verdict: 'Manual work removed',
  },
];

/* ---------- charts ---------- */

function StatChart() {
  const reduce = useReducedMotion();
  return (
    <div
      className="chart"
      role="img"
      aria-label="Bar chart: 186 API routes, 107 database migrations, over 60 automated tests, 18 EVM chains integrated."
    >
      <div className="chart-plot">
        {STATS.map((s, i) => (
          <div className="chart-row" key={s.label}>
            <div className="chart-label">
              <span className="chart-value">
                <CountUp to={s.figure} suffix={s.suffix} />
              </span>
              <span className="chart-name">{s.label}</span>
            </div>
            <div className="chart-track">
              {TICKS.slice(1).map((t) => (
                <span
                  key={t}
                  className="chart-gridline"
                  style={{ left: `${(t / STAT_MAX) * 100}%` }}
                  aria-hidden="true"
                />
              ))}
              <motion.span
                className="chart-bar"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: s.figure / STAT_MAX }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.2, delay: i * 0.15, ease: EASE }}
              />
              <motion.span
                className="chart-dot"
                style={{ left: `${(s.figure / STAT_MAX) * 100}%` }}
                initial={reduce ? false : { scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: 0.6 + i * 0.15, ease: EASE }}
                aria-hidden="true"
              />
              <motion.span
                className={`chart-chip ${s.figure / STAT_MAX > 0.68 ? 'flip' : ''}`}
                style={{ left: `${(s.figure / STAT_MAX) * 100}%` }}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.9 + i * 0.15, ease: EASE }}
              >
                {s.note}
              </motion.span>
            </div>
          </div>
        ))}
        <div className="chart-axis" aria-hidden="true">
          {TICKS.map((t) => (
            <span key={t} style={{ left: `${(t / STAT_MAX) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <p className="chart-scale">
        One shared axis, 0–200. Every bar drawn to its true value — nothing stretched.
      </p>
    </div>
  );
}

/* Smooth cubic curve through the trajectory points (Catmull-Rom → Bézier). */
function smoothPath(xs: number[], ys: number[]): string {
  if (xs.length < 2) return '';
  let d = `M${xs[0]},${ys[0]}`;
  for (let i = 0; i < xs.length - 1; i++) {
    const x0 = xs[Math.max(0, i - 1)];
    const y0 = ys[Math.max(0, i - 1)];
    const x1 = xs[i];
    const y1 = ys[i];
    const x2 = xs[i + 1];
    const y2 = ys[i + 1];
    const x3 = xs[Math.min(xs.length - 1, i + 2)];
    const y3 = ys[Math.min(ys.length - 1, i + 2)];
    const c1x = x1 + (x2 - x0) / 6;
    const c1y = y1 + (y2 - y0) / 6;
    const c2x = x2 - (x3 - x1) / 6;
    const c2y = y2 - (y3 - y1) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${x2},${y2}`;
  }
  return d;
}

function TrajectoryChart() {
  const reduce = useReducedMotion();
  const W = 760;
  const H = 320;
  const PAD = { l: 48, r: 36, t: 36, b: 46 };
  const xs = PATH.map((_, i) => PAD.l + (i * (W - PAD.l - PAD.r)) / (PATH.length - 1));
  const ys = PATH.map((p) => PAD.t + (1 - p.y / 100) * (H - PAD.t - PAD.b));
  const line = smoothPath(xs, ys);
  const area = `${line} L${xs[xs.length - 1]},${H - PAD.b} L${xs[0]},${H - PAD.b} Z`;
  return (
    <div
      className="traj"
      role="img"
      aria-label="Line chart of career trajectory: 2021 free bootcamp, 2024 self-taught Next.js, 2025 AI-assisted coding, now AI-directed and human-verified with BinaHub in production."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="traj-svg" aria-hidden="true">
        <defs>
          <linearGradient id="trajFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2997ff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2997ff" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[0, 25, 50, 75, 100].map((g) => {
          const y = PAD.t + (1 - g / 100) * (H - PAD.t - PAD.b);
          return (
            <g key={g}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} className="traj-grid" />
              <text x={PAD.l - 10} y={y + 4} className="traj-tick" textAnchor="end">
                {g}
              </text>
            </g>
          );
        })}
        <motion.path
          d={area}
          fill="url(#trajFill)"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, delay: 0.9, ease: EASE }}
        />
        <motion.path
          d={line}
          className="traj-line"
          fill="none"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.7, ease: EASE }}
        />
        {PATH.map((p, i) => (
          <g key={p.year}>
            {i === PATH.length - 1 && (
              <>
                <circle cx={xs[i]} cy={ys[i]} r={16} className="traj-halo" aria-hidden="true" />
                <circle cx={xs[i]} cy={ys[i]} r={8} className="traj-pulse" aria-hidden="true" />
              </>
            )}
            <motion.circle
              cx={xs[i]}
              cy={ys[i]}
              r={i === PATH.length - 1 ? 7.5 : 5.5}
              className={i === PATH.length - 1 ? 'traj-dot now' : 'traj-dot'}
              initial={reduce ? false : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.35, ease: EASE }}
              style={{ transformOrigin: `${xs[i]}px ${ys[i]}px` }}
            />
            <text x={xs[i]} y={H - 18} className="traj-year" textAnchor="middle">
              {p.year}
            </text>
          </g>
        ))}
      </svg>
      <div className="traj-notes">
        {PATH.map((p, i) => (
          <motion.div
            key={p.year}
            className={`traj-note ${i === PATH.length - 1 ? 'now' : ''}`}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.35, ease: EASE }}
          >
            <span className="traj-note-year">{p.year}</span>
            <strong>{p.what}</strong>
            <span>{p.note}</span>
          </motion.div>
        ))}
      </div>
      <p className="chart-scale">
        Vertical axis: scope of shipped work (schematic). The years, stages, and products are the
        real record.
      </p>
    </div>
  );
}

/* Glass stack: four product layers that separate on scroll, echoing the hero
   render. Each layer carries its real instruments. */
const LAYERS = [
  {
    no: '01',
    name: 'Interface',
    note: 'What users touch',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    accent: 'blue',
  },
  {
    no: '02',
    name: 'API & Backend',
    note: 'What connects everything',
    items: ['Node.js', 'RESTful APIs', 'Authentication', 'API integration', 'GraphQL'],
    accent: 'graphite',
  },
  {
    no: '03',
    name: 'Data',
    note: 'What remembers',
    items: ['PostgreSQL', 'Supabase', 'MongoDB', 'Mongoose', 'Subgraph indexing'],
    accent: 'graphite',
  },
  {
    no: '04',
    name: 'AI Core',
    note: 'What thinks',
    items: ['Model routing', 'Agentic architecture', 'AI assessment', 'Proposal generation'],
    accent: 'gold',
  },
] as const;

function GlassStack() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  return (
    <div
      className="glass-stack"
      role="group"
      aria-label="Exploded view of the product stack: interface, API and backend, data, and AI core layers."
    >
      {LAYERS.map((layer, i) => (
        <motion.article
          key={layer.name}
          className={`stack-layer accent-${layer.accent} ${active === i ? 'active' : ''}`}
          initial={reduce ? false : { y: -i * 34, opacity: 0.75, scale: 0.985 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, delay: i * 0.13, ease: EASE }}
          onMouseEnter={() => setActive(i)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(i)}
          onBlur={() => setActive(null)}
          tabIndex={0}
          style={{ zIndex: LAYERS.length - i }}
        >
          <span className="stack-layer-no">{layer.no}</span>
          <div className="stack-layer-main">
            <h3>{layer.name}</h3>
            <p className="stack-layer-note">{layer.note}</p>
          </div>
          <p className="stack-layer-items">
            {layer.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
          <span className="stack-shine" aria-hidden="true" />
        </motion.article>
      ))}
      <p className="chart-scale">
        The same four layers as the hero render — hover or focus a layer to lift it out of the
        stack. Full skill list below.
      </p>
    </div>
  );
}

/* ---------- page ---------- */

const CARD_ART = [
  '/art/flagship-hero.webp',
  '/art/flagship-studio.webp',
  '/art/flagship-texture.webp',
  '/art/flagship-dark.webp',
];

const Home: React.FC = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const renderY = useTransform(heroProgress, [0, 1], [0, 90]);
  const renderScale = useTransform(heroProgress, [0, 1], [1, 0.94]);
  const glowY = useTransform(heroProgress, [0, 1], [0, 140]);

  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });

  return (
    <>
      <motion.div className="progress-line" style={{ scaleX: progress }} aria-hidden="true" />

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a
            className="wordmark"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go('home');
            }}
          >
            <span className="wordmark-mark" aria-hidden="true">
              FA
            </span>
            <span className="wordmark-text">
              Faisal Alfarizi
              <span className="wordmark-sub">AI-Native Product Builder</span>
            </span>
          </a>
          <nav className="topnav" aria-label="Sections">
            <a href="#evidence" onClick={(e) => { e.preventDefault(); go('evidence'); }}>Evidence</a>
            <a href="#builder" onClick={(e) => { e.preventDefault(); go('builder'); }}>Builder</a>
            <a href="#stack" onClick={(e) => { e.preventDefault(); go('stack'); }}>Stack</a>
            <a href="#experience" onClick={(e) => { e.preventDefault(); go('experience'); }}>Experience</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>Products</a>
            <button type="button" className="btn btn-primary btn-small" onClick={() => go('contact')}>
              Get in touch
            </button>
          </nav>
        </div>
      </header>

      <main id="home">
        {/* ---------- hero ---------- */}
        <section className="hero" ref={heroRef}>
          <motion.div className="hero-glow glow-blue" style={{ y: glowY }} aria-hidden="true" />
          <motion.div className="hero-glow glow-gold" style={{ y: glowY }} aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <Reveal>
                <p className="hero-chip">
                  <span className="status-dot" aria-hidden="true" />
                  AI-Native Product Builder · Tasikmalaya, Indonesia
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="hero-title">
                  I build working <span className="accent">AI products</span>.
                  <br />
                  End to end.
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="hero-sub">
                  I direct AI coding agents to ship complete web and AI products — architecture,
                  backend, frontend, automation, deployment — and I verify everything that ships.
                  My flagship proof is <strong>BinaHub</strong>, a business platform I built solo
                  from zero and operate in production today. Every number below is measured.
                  Every product is live.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="hero-actions">
                  <button type="button" className="btn btn-primary" onClick={() => go('projects')}>
                    See the products
                  </button>
                  <button type="button" className="btn btn-glass" onClick={() => go('contact')}>
                    Get in touch
                  </button>
                </div>
              </Reveal>
              <Reveal delay={0.32}>
                <div className="hero-meta">
                  <span className="avail">Remote — open for contract &amp; freelance</span>
                  <span className="hero-socials">
                    <a className="icon-link" href="mailto:faisal.alfariziak@gmail.com" aria-label="Email">
                      <FaEnvelope />
                    </a>
                    <a className="icon-link" href="https://github.com/faisalfarizi22" target="_blank" rel="noopener noreferrer" aria-label="GitHub — faisalfarizi22">
                      <FaGithub />
                    </a>
                    <a className="icon-link" href="https://github.com/GM-Builder" target="_blank" rel="noopener noreferrer" aria-label="GitHub — GM-Builder">
                      <FaGithub />
                    </a>
                    <a className="icon-link" href="https://t.me/beurchef" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                      <FaTelegram />
                    </a>
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="hero-render-wrap">
              <motion.figure
                className="hero-render"
                style={reduce ? undefined : { y: renderY, scale: renderScale }}
              >
                <motion.div
                  className="hero-render-float"
                  animate={reduce ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/art/flagship-hero.webp"
                    alt="Exploded render of a product stack: a frosted glass interface panel, a glowing circuit board, a glass data core, and a gold AI chip, floating in layers on a white studio background."
                    className="hero-render-img"
                    loading="eager"
                  />
                </motion.div>
                <span className="render-chip chip-a" aria-hidden="true">
                  <strong>186</strong> API routes
                </span>
                <span className="render-chip chip-b" aria-hidden="true">
                  <span className="status-dot" /> BinaHub — live
                </span>
                <span className="render-chip chip-c" aria-hidden="true">
                  <strong>60+</strong> tests passing
                </span>
                <figcaption className="hero-render-caption">
                  One product, four layers: interface, API, data, AI core — built and verified as
                  a single system.
                </figcaption>
              </motion.figure>
            </Reveal>
          </div>
        </section>

        {/* ---------- stack marquee ---------- */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <span className="marquee-group" key={copy}>
                {STACK.map((name) => (
                  <span className="marquee-item" key={`${copy}-${name}`}>
                    {name}
                    <span className="marquee-dot" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ---------- evidence: measured output ---------- */}
        <section className="section" id="evidence">
          <div className="wrap">
            <SectionHead
              eyebrow="Evidence"
              title={
                <>
                  Measured output. <span className="accent">Drawn to scale.</span>
                </>
              }
              caption="Four numbers from systems in production today — one shared axis, true values, notes pinned where the record turns."
            />
            <Reveal>
              <div className="glass-panel chart-panel">
                <StatChart />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- builder ---------- */}
        <section className="section" id="builder">
          <div className="wrap">
            <SectionHead
              eyebrow="The Builder"
              title={
                <>
                  One studio. <span className="accent">Three disciplines.</span>
                </>
              }
              caption="The bench where products are built, the systems that keep them running, and the judgment that decides what to build next."
            />
            <div className="builder-grid">
              <Reveal className="builder-render-wrap">
                <figure className="builder-render">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/art/flagship-studio.webp"
                    alt="Isometric render of a modern creator studio: a desk with a curved analytics display, a glass server tower, and warm studio lighting."
                    className="builder-render-img"
                    loading="lazy"
                  />
                  <span className="render-chip chip-studio" aria-hidden="true">
                    Solo studio — shipping since 2021
                  </span>
                </figure>
              </Reveal>
              <div className="builder-cards">
                <Reveal delay={0.05}>
                  <article className="glass-card builder-card">
                    <span className="builder-no">01</span>
                    <h3>Build</h3>
                    <p>
                      Where products are made. I direct AI coding agents — Next.js, TypeScript,
                      full-stack implementation — and ship a real product at every stage, from the
                      first static sites in 2021 to production platforms today.
                    </p>
                  </article>
                </Reveal>
                <Reveal delay={0.12}>
                  <article className="glass-card builder-card">
                    <span className="builder-no">02</span>
                    <h3>Systems</h3>
                    <p>
                      Where products stay alive. APIs, databases, migrations, automation
                      pipelines, and the verification layer — 60+ automated tests, CI gates, and
                      webhook security — that keeps BinaHub and WUUS running in production.
                    </p>
                  </article>
                </Reveal>
                <Reveal delay={0.19}>
                  <article className="glass-card builder-card">
                    <span className="builder-no">03</span>
                    <h3>Vision</h3>
                    <p>
                      Where the next product is chosen. Five years of shipping taught me to read
                      the market like a chart: business diagnosis, AI assessment, and
                      outcome-first scoping — so what gets built is what the business actually
                      needs.
                    </p>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- stack & skills ---------- */}
        <section className="section" id="stack">
          <div className="wrap">
            <SectionHead
              eyebrow="The Stack"
              title={
                <>
                  Four layers. <span className="accent">One system.</span>
                </>
              }
              caption="Chosen for shipping, verified in production. First the exploded stack — then the full skill set, card by card."
            />
            <Reveal>
              <GlassStack />
            </Reveal>
            <div className="skill-grid">
              {SKILLS.map((s, i) => (
                <Reveal key={s.title} delay={(i % 3) * 0.06}>
                  <article className="glass-card skill-card">
                    <span className="skill-index">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{s.title}</h3>
                    <p className="skill-items">
                      {s.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </p>
                    <span className="card-shine" aria-hidden="true" />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- experience ---------- */}
        <section className="section" id="experience">
          <div className="wrap">
            <SectionHead
              eyebrow="Experience"
              title={
                <>
                  Real products <span className="accent">at every stage.</span>
                </>
              }
              caption="Two records side by side: the production work, and the self-taught path that produced it."
            />
            <div className="exp-grid">
              <Reveal>
                <article className="glass-panel exp-card">
                  <div className="exp-head">
                    <span className="period-pill">2024 — Present</span>
                    <span className="exp-tag">Production work</span>
                  </div>
                  <h3>AI-Native Product Builder — BinaHub &amp; Independent Products</h3>
                  <p className="exp-intro">
                    Building and operating complete web and AI products solo, directing AI coding
                    agents end to end: architecture, implementation, verification, and deployment.
                  </p>
                  <ul className="exp-list">
                    <li>
                      <strong>BinaHub, built from zero, live in production</strong> (binahub.id): a
                      business diagnosis &amp; development platform with a 186-route API, 107
                      database migrations, consultant portal, and a 90-day client program.
                    </li>
                    <li>
                      <strong>WUUS</strong>, a full-stack web studio for Indonesian SMEs: Supabase
                      backend with migrations and SQL tests, inquiry-to-email/cron pipeline, sales
                      chat with admin, and ~60 automated tests.
                    </li>
                    <li>
                      <strong>MultiChainGM (GannetX)</strong>, iterated for a year: multi-chain GM
                      tracking, token tooling, and AI-assisted contract builder UI across 18 EVM
                      chains — frontend and integration layer, live demo available.
                    </li>
                    <li>
                      <strong>tiny-chess-4k</strong>: directed an AI coding agent to build a 4 KB
                      Python chess engine (PeSTO evaluation, PVS, null-move pruning, LMR) for
                      make.fun&apos;s $500 USDC bounty, and published the getting-started guide for
                      agent builders.
                    </li>
                  </ul>
                </article>
              </Reveal>
              <Reveal delay={0.1}>
                <article className="glass-panel exp-card">
                  <div className="exp-head">
                    <span className="period-pill">2021 — Present</span>
                    <span className="exp-tag">Self-taught path</span>
                  </div>
                  <h3>Self-Taught Path — Bootcamp to AI-Directed Development</h3>
                  <p className="exp-intro">
                    No formal IT background. Started with a free one-month full-stack bootcamp in
                    2021, taught myself HTML and Next.js from YouTube, then moved through
                    AI-assisted coding to a full AI-directed workflow — shipping a real product at
                    every stage.
                  </p>
                  <ul className="exp-list">
                    <li>
                      <strong>2021:</strong> completed a free one-month full-stack web development
                      bootcamp; built first static sites with HTML/CSS.
                    </li>
                    <li>
                      <strong>2024–2025:</strong> self-taught Next.js and TypeScript; built full
                      Web3 dApp frontends with real backends (MongoDB, on-chain indexers,
                      Socket.io) and iterated one product for a year.
                    </li>
                    <li>
                      <strong>2025–present:</strong> full AI-directed development (Codex and coding
                      agents) with human verification — tests, CI gates, webhook security, and
                      release discipline on production systems.
                    </li>
                    <li>
                      Active crypto ecosystem participant since ~2019 (trading, testnets, dApp
                      usage), which grounds the Web3 integration work in first-hand product
                      experience.
                    </li>
                  </ul>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- products ---------- */}
        <section className="section" id="projects">
          <div className="wrap">
            <SectionHead
              eyebrow="Products"
              title={
                <>
                  Eight shipped products. <span className="accent">All verifiable.</span>
                </>
              }
              caption="Every card carries its status and the links that let you check it yourself. Every demo below is live."
            />
            <div className="project-grid">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.title} delay={(i % 2) * 0.08}>
                  <article className="glass-card project-card">
                    <div className="project-visual" aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={CARD_ART[i % 4]} alt="" loading="lazy" />
                      <span className="project-visual-shade" />
                      <span className="project-visual-no">{String(i + 1).padStart(2, '0')}</span>
                      <span className={`status-pill ${p.live ? 'is-live' : ''}`}>
                        {p.live && <span className="status-dot" aria-hidden="true" />}
                        {p.status}
                      </span>
                    </div>
                    <div className="project-body">
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                      <div className="project-tags">
                        {p.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="project-links">
                        {p.demoLink && (
                          <a href={p.demoLink} target="_blank" rel="noopener noreferrer">
                            Live demo <FaArrowUpRightFromSquare className="link-arrow" />
                          </a>
                        )}
                        {p.repoLink && (
                          <a href={p.repoLink} target="_blank" rel="noopener noreferrer">
                            <FaGithub /> Code
                          </a>
                        )}
                      </div>
                    </div>
                    <span className="card-shine" aria-hidden="true" />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- trajectory ---------- */}
        <section className="section" id="trajectory">
          <div className="wrap">
            <SectionHead
              eyebrow="Trajectory"
              title={
                <>
                  Five years, <span className="accent">one rising line.</span>
                </>
              }
              caption="“I learn by shipping: every stage produced a real product, from static sites to Web3 dApps to the platform I now operate in production.”"
            />
            <Reveal>
              <div className="glass-panel chart-panel">
                <TrajectoryChart />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body-copy">
                My path was{' '}
                <strong>
                  bootcamp (2021) → self-taught HTML and Next.js → AI-assisted coding → full
                  AI-directed development
                </strong>
                . I direct AI agents to build, and I verify what they produce — tests, CI gates,
                security checks — before anything reaches users.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---------- why me: cinematic dark ---------- */}
        <section className="section section-dark" id="why-me">
          <div className="dark-bg" aria-hidden="true" />
          <div className="wrap dark-content">
            <SectionHead
              dark
              eyebrow="Why Me"
              title={
                <>
                  Built to ship. <span className="accent-light">Verified to last.</span>
                </>
              }
              caption="Three reasons clients hand me the whole product — each one earned in production, not promised in a pitch."
            />
            <Reveal>
              <blockquote className="dark-quote">
                “I learn by shipping. Every stage produced a real product — and everything that
                ships gets verified before it reaches users.”
              </blockquote>
            </Reveal>
            <div className="why-grid">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.08}>
                  <article className="why-card">
                    <span className="why-index">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{w.title}</h3>
                    <p>{w.description}</p>
                    <span className="verdict-pill">{w.verdict}</span>
                    <span className="card-shine" aria-hidden="true" />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section className="section" id="contact">
          <div className="wrap">
            <Reveal>
              <div className="glass-panel contact-panel">
                <p className="eyebrow">Contact</p>
                <h2 className="contact-title">
                  Let&apos;s build your product <span className="accent">together.</span>
                </h2>
                <p className="contact-sub">
                  Have an MVP to ship, a workflow to automate, or AI features to add? Tell me the
                  outcome you need — I reply with a scoped plan, fixed milestones, and honest
                  timelines.
                </p>
                <div className="contact-rows">
                  <a className="contact-row" href="mailto:faisal.alfariziak@gmail.com">
                    <span className="contact-channel"><FaEnvelope /> Email</span>
                    <span className="contact-value">faisal.alfariziak@gmail.com</span>
                    <span className="contact-note">Fastest reply</span>
                  </a>
                  <a className="contact-row" href="https://github.com/faisalfarizi22" target="_blank" rel="noopener noreferrer">
                    <span className="contact-channel"><FaGithub /> GitHub</span>
                    <span className="contact-value">faisalfarizi22</span>
                    <span className="contact-note">Main account</span>
                  </a>
                  <a className="contact-row" href="https://github.com/GM-Builder" target="_blank" rel="noopener noreferrer">
                    <span className="contact-channel"><FaGithub /> GitHub</span>
                    <span className="contact-value">GM-Builder</span>
                    <span className="contact-note">Agent lab</span>
                  </a>
                  <a className="contact-row" href="https://t.me/beurchef" target="_blank" rel="noopener noreferrer">
                    <span className="contact-channel"><FaTelegram /> Telegram</span>
                    <span className="contact-value">@beurchef</span>
                    <span className="contact-note">Direct message</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span className="footer-brand">Faisal Alfarizi — AI-Native Product Builder</span>
          <span className="footer-meta">
            Tasikmalaya, Indonesia · Shipping since 2021 · Portfolio 2027
          </span>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            className="back-top"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default Home;
