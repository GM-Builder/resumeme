import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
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
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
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
    const duration = 1400;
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

/* Registration crosses at panel corners (briefing-board / light-table grammar). */
function RegMarks() {
  return (
    <>
      <span className="reg reg-tl" aria-hidden="true" />
      <span className="reg reg-tr" aria-hidden="true" />
      <span className="reg reg-bl" aria-hidden="true" />
      <span className="reg reg-br" aria-hidden="true" />
    </>
  );
}

function FigHead({
  fig,
  title,
  caption,
}: {
  fig: string;
  title: string;
  caption: string;
}) {
  return (
    <div className="fig-head">
      <Reveal>
        <div className="fig-kicker">
          <span className="fig-no">{fig}</span>
          <span className="fig-rule" aria-hidden="true" />
        </div>
        <h2>{title}</h2>
        <p className="fig-caption">{caption}</p>
      </Reveal>
    </div>
  );
}

/* ---------- data (unchanged, honest) ---------- */

const STATS = [
  { figure: 186, suffix: '', label: 'API routes in the BinaHub platform', note: 'largest single system', tone: 'red' },
  { figure: 107, suffix: '', label: 'Database migrations shipped', note: 'schema kept in lockstep', tone: 'blue' },
  { figure: 60, suffix: '+', label: 'Automated tests guarding WUUS', note: 'run on every change', tone: 'blue' },
  { figure: 18, suffix: '', label: 'EVM chains integrated in MultiChainGM', note: 'one integration layer', tone: 'blue' },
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
  record?: boolean;
}> = [
  {
    title: 'BinaHub',
    status: 'Live',
    description:
      'Business diagnosis & development platform built solo from zero and operated in production: 186-route API, 107 migrations, consultant portal, AI assessment workflows, and a 90-day client program.',
    demoLink: 'https://binahub.id',
    repoLink: 'https://github.com/binahubid',
    tags: ['Live product', 'AI platform', 'Full-stack'],
    record: true,
  },
  {
    title: 'WUUS',
    status: 'Live',
    description:
      'Full-stack web studio for Indonesian SMEs: Supabase backend with migrations and SQL tests, inquiry-to-email/cron pipeline, sales chat with admin panel, and ~60 automated tests.',
    demoLink: 'https://webuntukusaha.com',
    repoLink: 'https://github.com/faisalfarizi22/wuus',
    tags: ['Live product', 'Full-stack', 'Automation'],
  },
  {
    title: 'MultiChainGM (GannetX)',
    status: 'Live',
    description:
      'Multi-chain Web3 utility product iterated for a year: GM tracking across 18 EVM chains, token tooling, and an AI-assisted contract builder UI. Frontend and integration layer.',
    demoLink: 'https://multichain-gm.vercel.app',
    repoLink: 'https://github.com/faisalfarizi22/MultiChainGM',
    tags: ['Web3 frontend', 'Live demo', 'Integration'],
  },
  {
    title: 'tiny-chess-4k',
    status: 'Bounty',
    description:
      "A 4 KB Python chess engine (PeSTO evaluation, PVS, null-move pruning, LMR) built by directing an AI coding agent for make.fun's 'strongest chess engine in 4 KB' bounty — $500 in USDC.",
    repoLink: 'https://github.com/GM-Builder/tiny-chess-4k',
    tags: ['AI agent', 'Python', 'USDC bounty'],
    record: true,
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

/* Trajectory as a slope chart. Y is a schematic "scope of shipped work" —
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
    verdict: 'Verdict: finished systems, not prototypes',
  },
  {
    title: 'AI-Directed, Human-Verified',
    description:
      'AI agents write the code; I own the architecture, the verification, and the outcome — automated tests, CI gates, webhook security, and honest status reporting on every delivery.',
    verdict: 'Verdict: verified before it ships',
  },
  {
    title: 'Business Automation Focus',
    description:
      'From AI assessment and report generation to sales-chat and proposal automation, I build systems that remove manual work from real business workflows — the same systems running inside BinaHub today.',
    verdict: 'Verdict: manual work removed',
  },
];

/* ---------- charts ---------- */

function StatChart() {
  const reduce = useReducedMotion();
  return (
    <div className="chart" role="img" aria-label="Bar chart: 186 API routes, 107 database migrations, over 60 automated tests, 18 EVM chains integrated.">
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
                className={`chart-bar ${s.tone}`}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: s.figure / STAT_MAX }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.1, delay: i * 0.15, ease: EASE }}
              />
              <motion.span
                className={`chart-mark ${s.tone}`}
                style={{ left: `${(s.figure / STAT_MAX) * 100}%` }}
                initial={reduce ? false : { scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: 0.55 + i * 0.15, ease: EASE }}
                aria-hidden="true"
              >
                <span className="chart-ripple" />
              </motion.span>
              <motion.span
                className={`chart-note ${s.tone} ${s.figure / STAT_MAX > 0.68 ? 'flip' : ''}`}
                style={{ left: `${(s.figure / STAT_MAX) * 100}%` }}
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.85 + i * 0.15, ease: EASE }}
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
      <p className="chart-scale">Scale: one shared axis, 0–200. Bars drawn to the true value — nothing stretched.</p>
    </div>
  );
}

function SlopeChart() {
  const reduce = useReducedMotion();
  const W = 720;
  const H = 300;
  const PAD = { l: 46, r: 30, t: 34, b: 44 };
  const xs = PATH.map((_, i) => PAD.l + (i * (W - PAD.l - PAD.r)) / (PATH.length - 1));
  const ys = PATH.map((p) => PAD.t + (1 - p.y / 100) * (H - PAD.t - PAD.b));
  const line = PATH.map((_, i) => `${i === 0 ? 'M' : 'L'}${xs[i]},${ys[i]}`).join(' ');
  return (
    <div className="slope" role="img" aria-label="Slope chart of career trajectory: 2021 free bootcamp, 2024 self-taught Next.js, 2025 AI-assisted coding, now AI-directed and human-verified with BinaHub in production.">
      <svg viewBox={`0 0 ${W} ${H}`} className="slope-svg" aria-hidden="true">
        {[0, 25, 50, 75, 100].map((g) => {
          const y = PAD.t + (1 - g / 100) * (H - PAD.t - PAD.b);
          return (
            <g key={g}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} className="slope-grid" />
              <text x={PAD.l - 8} y={y + 4} className="slope-tick" textAnchor="end">
                {g}
              </text>
            </g>
          );
        })}
        <motion.path
          d={line}
          className="slope-line"
          fill="none"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        {PATH.map((p, i) => (
          <g key={p.year}>
            {i === PATH.length - 1 && (
              <circle cx={xs[i]} cy={ys[i]} r={7} className="slope-pulse" aria-hidden="true" />
            )}
            <motion.circle
              cx={xs[i]}
              cy={ys[i]}
              r={i === PATH.length - 1 ? 7 : 5.5}
              className={i === PATH.length - 1 ? 'slope-dot record' : 'slope-dot'}
              initial={reduce ? false : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.35, ease: EASE }}
              style={{ transformOrigin: `${xs[i]}px ${ys[i]}px` }}
            />
            <text x={xs[i]} y={H - 18} className="slope-year" textAnchor="middle">
              {p.year}
            </text>
          </g>
        ))}
      </svg>
      <div className="slope-notes">
        {PATH.map((p, i) => (
          <motion.div
            key={p.year}
            className={`slope-note ${i === PATH.length - 1 ? 'record' : ''}`}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.35, ease: EASE }}
          >
            <span className="slope-note-year">{p.year}</span>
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

/* Exploded stack: four product layers that separate on scroll, like the
   teardown drawing in the hero. Each layer carries its real instruments. */
const LAYERS = [
  {
    no: 'Layer 01',
    name: 'Interface',
    note: 'What users touch',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    tone: 'blue',
  },
  {
    no: 'Layer 02',
    name: 'API & Backend',
    note: 'What connects everything',
    items: ['Node.js', 'RESTful APIs', 'Authentication', 'API integration', 'GraphQL'],
    tone: 'ink',
  },
  {
    no: 'Layer 03',
    name: 'Data',
    note: 'What remembers',
    items: ['PostgreSQL', 'Supabase', 'MongoDB', 'Mongoose', 'Subgraph indexing'],
    tone: 'ink',
  },
  {
    no: 'Layer 04',
    name: 'AI Core',
    note: 'What thinks',
    items: ['Model routing', 'Agentic architecture', 'AI assessment', 'Proposal generation'],
    tone: 'red',
  },
] as const;

function StackTeardown() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="stack-teardown" role="group" aria-label="Exploded view of the product stack: interface, API and backend, data, and AI core layers.">
      <div className="stack-axis" aria-hidden="true" />
      {LAYERS.map((layer, i) => (
        <motion.article
          key={layer.name}
          className={`stack-layer ${layer.tone} ${active === i ? 'active' : ''}`}
          initial={reduce ? false : { y: -i * 26, opacity: 0.85 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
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
        </motion.article>
      ))}
      <p className="chart-scale">
        Exploded view: the same four layers as Fig. 00. Hover or focus a layer to lift it out of
        the stack. Full instrument list below.
      </p>
    </div>
  );
}

/* ---------- page ---------- */

const Home: React.FC = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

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
      <div className="paper-grain" aria-hidden="true" />

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="wordmark" href="#home" onClick={(e) => { e.preventDefault(); go('home'); }}>
            Faisal Alfarizi
            <span className="wordmark-sub">Portfolio record · 2027</span>
          </a>
          <nav className="topnav" aria-label="Sections">
            <a href="#evidence" onClick={(e) => { e.preventDefault(); go('evidence'); }}>Evidence</a>
            <a href="#builder" onClick={(e) => { e.preventDefault(); go('builder'); }}>Builder</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); go('skills'); }}>Instruments</a>
            <a href="#experience" onClick={(e) => { e.preventDefault(); go('experience'); }}>Experience</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>Exhibits</a>
            <button type="button" className="btn btn-ink btn-small" onClick={() => go('contact')}>
              Get in touch
            </button>
          </nav>
        </div>
      </header>

      <main id="home">
        {/* ---------- hero ---------- */}
        <section className="hero">
          <svg className="contours" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g fill="none">
              <path d="M-40 520 C 220 430, 380 560, 640 470 S 1060 380, 1260 450" />
              <path d="M-40 470 C 240 390, 400 510, 660 425 S 1080 340, 1260 405" />
              <path d="M-40 420 C 260 350, 430 460, 680 380 S 1100 300, 1260 360" />
              <path d="M-40 370 C 280 310, 460 415, 700 340 S 1120 265, 1260 320" />
              <path d="M-40 320 C 300 270, 490 370, 720 300 S 1140 230, 1260 280" />
              <path d="M-40 270 C 320 235, 520 325, 740 265 S 1160 200, 1260 240" />
              <path d="M-40 220 C 340 200, 550 285, 760 230 S 1180 170, 1260 205" />
              <path d="M-40 170 C 360 165, 580 245, 780 200 S 1200 140, 1260 170" />
            </g>
          </svg>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <Reveal>
                <p className="hero-kicker">
                  <span className="kicker-dot" aria-hidden="true" />
                  AI-Native Product Builder — Tasikmalaya, Indonesia
                  <span className="kicker-coord">07°19′S 108°13′E</span>
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="hero-title">
                  I build working{' '}
                  <span className="hero-underline">
                    AI products
                    <svg viewBox="0 0 320 14" preserveAspectRatio="none" aria-hidden="true">
                      <motion.path
                        d="M4 9 C 90 3, 210 4, 316 7"
                        fill="none"
                        initial={reduce ? false : { pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
                      />
                    </svg>
                  </span>
                  . End to end.
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="hero-sub">
                  I direct AI coding agents to ship complete web and AI products — architecture,
                  backend, frontend, automation, deployment — and I verify everything that ships.
                  My flagship proof is <strong>BinaHub</strong>, a business platform I built solo
                  from zero and operate in production today. This page is the record: every number
                  below is measured, every exhibit is live.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="hero-actions">
                  <button type="button" className="btn btn-ink" onClick={() => go('projects')}>
                    Inspect the exhibits
                  </button>
                  <button type="button" className="btn btn-paper" onClick={() => go('contact')}>
                    Get in touch
                  </button>
                </div>
              </Reveal>
              <Reveal delay={0.32}>
                <div className="hero-meta">
                  <span className="avail">
                    <span className="status-dot" aria-hidden="true" />
                    Remote — open for contract &amp; freelance
                  </span>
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

            <Reveal delay={0.2} className="hero-panel-wrap">
              <figure className="teardown-figure">
                <RegMarks />
                <div className="teardown-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/art/hero-teardown.webp"
                    alt="Exploded teardown drawing of a product stack: interface layer, API layer, database cylinder, and AI chip, drawn in ink with red and blue pencil on dotted paper."
                    className="teardown-img"
                    loading="eager"
                  />
                  <span className="teardown-tag tag-ui" aria-hidden="true">01 · Interface</span>
                  <span className="teardown-tag tag-api" aria-hidden="true">02 · API</span>
                  <span className="teardown-tag tag-data" aria-hidden="true">03 · Data</span>
                  <span className="teardown-tag tag-ai" aria-hidden="true">04 · AI core</span>
                </div>
                <figcaption className="teardown-caption">
                  <span>Fig. 00 — Every product, taken apart</span>
                  <span className="panel-stamp">Verified</span>
                </figcaption>
                <dl className="record-list record-compact">
                  <div>
                    <dt>Flagship</dt>
                    <dd>BinaHub — live in production</dd>
                  </div>
                  <div>
                    <dt>Measured</dt>
                    <dd>186 routes · 107 migrations · 60+ tests</dd>
                  </div>
                  <div>
                    <dt>Exhibits</dt>
                    <dd>8 shipped products, demos clickable</dd>
                  </div>
                </dl>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* ---------- fig 01: measured output ---------- */}
        <section className="section" id="evidence">
          <div className="wrap">
            <FigHead
              fig="Fig. 01"
              title="Measured output, drawn to scale."
              caption="Four numbers from systems in production today. One shared axis, true values, notes pinned where the record turns."
            />
            <Reveal>
              <div className="chart-panel chart-panel-contour">
                <RegMarks />
                <StatChart />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="stack-line">
                <span className="stack-label">Instruments in use</span>
                {STACK.map((name, i) => (
                  <React.Fragment key={name}>
                    {i > 0 && <span className="sep" aria-hidden="true">·</span>}
                    {name}
                  </React.Fragment>
                ))}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---------- fig 02: the builder, in cutaway ---------- */}
        <section className="section section-builder" id="builder">
          <div className="wrap">
            <FigHead
              fig="Fig. 02"
              title="The builder, in cutaway."
              caption="One studio, three floors: the bench where products are built, the systems that keep them running, and the observatory that decides what to build next."
            />
            <div className="builder-grid">
              <Reveal className="builder-figure-wrap">
                <figure className="cutaway-figure">
                  <RegMarks />
                  <div className="cutaway-frame">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/art/cutaway-builder.webp"
                      alt="Line-art cutaway of a three-storey studio: a workshop bench on the ground floor, server racks on the middle floor, and a telescope observatory under a dome on top."
                      className="cutaway-img"
                      loading="lazy"
                    />
                    <span className="floor-tag floor-top" aria-hidden="true">03 · Vision</span>
                    <span className="floor-tag floor-mid" aria-hidden="true">02 · Systems</span>
                    <span className="floor-tag floor-ground" aria-hidden="true">01 · Build</span>
                  </div>
                  <figcaption className="teardown-caption">
                    <span>Section A–A′ — the studio, cut open</span>
                    <span className="panel-stamp blue">Cutaway</span>
                  </figcaption>
                </figure>
              </Reveal>
              <div className="builder-floors">
                <Reveal delay={0.05}>
                  <article className="floor-card">
                    <span className="floor-no">Floor 01 — Ground</span>
                    <h3>The bench: build</h3>
                    <p>
                      Where products are made. I direct AI coding agents at the bench — Next.js,
                      TypeScript, and full-stack implementation — and ship a real product at every
                      stage, from the first static sites in 2021 to production platforms today.
                    </p>
                  </article>
                </Reveal>
                <Reveal delay={0.12}>
                  <article className="floor-card">
                    <span className="floor-no">Floor 02 — Middle</span>
                    <h3>The racks: systems</h3>
                    <p>
                      Where products stay alive. APIs, databases, migrations, automation pipelines,
                      and the verification layer — 60+ automated tests, CI gates, and webhook
                      security — that keeps BinaHub and WUUS running in production.
                    </p>
                  </article>
                </Reveal>
                <Reveal delay={0.19}>
                  <article className="floor-card">
                    <span className="floor-no">Floor 03 — Observatory</span>
                    <h3>The dome: vision</h3>
                    <p>
                      Where the next product is chosen. Five years of shipping taught me to read
                      the market like a chart: business diagnosis, AI assessment, and outcome-first
                      scoping — so what gets built is what the business actually needs.
                    </p>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- fig 03: instruments ---------- */}
        <section className="section" id="skills">
          <div className="wrap">
            <FigHead
              fig="Fig. 03"
              title="The instruments behind the products."
              caption="Chosen for shipping. Verified in production. First the exploded stack — then the full spec sheet, row by row."
            />
            <Reveal>
              <StackTeardown />
            </Reveal>
            <div className="spec-sheet">
              <div className="spec-ruler" aria-hidden="true">
                {Array.from({ length: 41 }).map((_, i) => (
                  <span key={i} className={i % 5 === 0 ? 'tick major' : 'tick'} />
                ))}
              </div>
              {SKILLS.map((s, i) => (
                <Reveal key={s.title} delay={Math.min(i, 4) * 0.04}>
                  <article className="spec-row">
                    <span className="spec-index">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{s.title}</h3>
                    <p className="spec-items">
                      {s.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- experience ---------- */}
        <section className="section" id="experience">
          <div className="wrap">
            <FigHead
              fig="Fig. 04"
              title="Real products at every stage."
              caption="Two records, held side by side: the production work, and the self-taught path that produced it."
            />
            <div className="exp-grid">
              <Reveal>
                <article className="exp-card">
                  <RegMarks />
                  <div className="exp-head">
                    <span className="period">2024 — Present</span>
                    <span className="panel-stamp">Record A</span>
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
                <article className="exp-card">
                  <RegMarks />
                  <div className="exp-head">
                    <span className="period">2021 — Present</span>
                    <span className="panel-stamp blue">Record B</span>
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

        {/* ---------- exhibits ---------- */}
        <section className="section" id="projects">
          <div className="wrap">
            <FigHead
              fig="Fig. 05"
              title="Exhibits 01–08: eight shipped products."
              caption="Each exhibit is catalogued like evidence: number, status stamp, and the links that let you verify it yourself. Every demo below is live."
            />
            <div className="project-grid">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.title} delay={(i % 2) * 0.08}>
                  <article className="exhibit">
                    <div className={`exhibit-visual visual-${i % 4}`} aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          i % 4 === 0
                            ? '/art/texture-contour.webp'
                            : i % 4 === 1
                              ? '/art/hero-teardown.webp'
                              : i % 4 === 2
                                ? '/art/texture-blueprint.webp'
                                : '/art/cutaway-builder.webp'
                        }
                        alt=""
                        loading="lazy"
                      />
                      <span className="exhibit-visual-no">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="exhibit-strip">
                      <span className="exhibit-no">Exhibit {String(i + 1).padStart(2, '0')}</span>
                      <span className={`exhibit-stamp ${p.record ? 'record' : ''}`}>{p.status}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <div className="exhibit-tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="exhibit-links">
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
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- fig 05: trajectory ---------- */}
        <section className="section" id="philosophy">
          <div className="wrap">
            <FigHead
              fig="Fig. 06"
              title="The trajectory, plotted."
              caption="“I learn by shipping: every stage produced a real product, from static sites to Web3 dApps to the platform I now operate in production.”"
            />
            <Reveal>
              <div className="chart-panel">
                <RegMarks />
                <SlopeChart />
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

        {/* ---------- why me: the dark interlude ---------- */}
        <section className="section section-dark" id="why-me">
          <div className="wrap">
            <FigHead
              fig="Fig. 07"
              title="What I bring to your project."
              caption="Three findings, each with its verdict stamped after the evidence — not before it."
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
                    <span className="why-index">Finding {String(i + 1).padStart(2, '0')}</span>
                    <h3>{w.title}</h3>
                    <p>{w.description}</p>
                    <span className="verdict">{w.verdict}</span>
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
              <div className="contact-panel contact-panel-blueprint">
                <RegMarks />
                <div className="panel-head">
                  <span>Fig. 08 — Correspondence</span>
                  <span className="panel-stamp">Open</span>
                </div>
                <h2 className="contact-title">Let&apos;s build your product together.</h2>
                <p className="contact-sub">
                  Have an MVP to ship, a workflow to automate, or AI features to add? Tell me the
                  outcome you need — I reply with a scoped plan, fixed milestones, and honest
                  timelines.
                </p>
                <div className="ledger">
                  <a className="ledger-row" href="mailto:faisal.alfariziak@gmail.com">
                    <span className="ledger-channel"><FaEnvelope /> Email</span>
                    <span className="ledger-value">faisal.alfariziak@gmail.com</span>
                    <span className="ledger-status">Fastest reply</span>
                  </a>
                  <a className="ledger-row" href="https://github.com/faisalfarizi22" target="_blank" rel="noopener noreferrer">
                    <span className="ledger-channel"><FaGithub /> GitHub</span>
                    <span className="ledger-value">faisalfarizi22</span>
                    <span className="ledger-status">Main account</span>
                  </a>
                  <a className="ledger-row" href="https://github.com/GM-Builder" target="_blank" rel="noopener noreferrer">
                    <span className="ledger-channel"><FaGithub /> GitHub</span>
                    <span className="ledger-value">GM-Builder</span>
                    <span className="ledger-status">Agent lab</span>
                  </a>
                  <a className="ledger-row" href="https://t.me/beurchef" target="_blank" rel="noopener noreferrer">
                    <span className="ledger-channel"><FaTelegram /> Telegram</span>
                    <span className="ledger-value">@beurchef</span>
                    <span className="ledger-status">Direct message</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>Faisal Alfarizi — AI-Native Product Builder</span>
          <span className="colophon">
            Tasikmalaya, Indonesia · Shipping since 2021 · Record compiled 2027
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
