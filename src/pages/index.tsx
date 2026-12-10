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
import { FaArrowUp, FaEnvelope, FaGithub, FaTelegram } from 'react-icons/fa6';
import dynamic from 'next/dynamic';
import CutawayStudio from '../components/CutawayStudio';

const TeardownScene = dynamic(() => import('../components/TeardownScene'), {
  ssr: false,
  loading: () => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/art/flagship-hero.webp" alt="" className="teardown-img" loading="eager" />
  ),
});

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
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* Multi-layer parallax: the wrapped layer drifts at its own speed while it
   crosses the viewport. Speed ~0.3 = background, ~1 = foreground. */
function Parallax({
  children,
  speed = 0.5,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const range = 46 * speed;
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/* Image that fades in once loaded (lazy by default). */
function LazyImg({
  src,
  alt = '',
  style,
  eager = false,
}: {
  src: string;
  alt?: string;
  style?: React.CSSProperties;
  eager?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={style}
      className={`lazy-img ${loaded ? 'loaded' : ''}`}
      onLoad={() => setLoaded(true)}
    />
  );
}

/* Mounts children only when the placeholder nears the viewport, so heavy
   sections (the Three.js scene) cost nothing until they are close. */
function LazyMount({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '700px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      {near ? children : null}
    </div>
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

function SectionHead({
  no,
  label,
  title,
  caption,
  split = false,
}: {
  no: string;
  label: string;
  title: string;
  caption: string;
  split?: boolean;
}) {
  return (
    <div className={`sec-head ${split ? 'sec-head-split' : ''}`}>
      <Reveal>
        <div className="sec-kicker">
          <span className="sq" aria-hidden="true" />
          <span className="sec-no">{no}</span>
          <span className="sec-label">{label}</span>
          <span className="sec-rule" aria-hidden="true" />
        </div>
        <div className="sec-head-body">
          <h2>{title}</h2>
          <p className="sec-caption">{caption}</p>
        </div>
      </Reveal>
    </div>
  );
}

/* ---------- data (unchanged, honest) ---------- */

const STATS = [
  { figure: 186, suffix: '', label: 'API routes in the BinaHub platform', note: 'BinaHub API, in production', tone: 'red' },
  { figure: 107, suffix: '', label: 'Database migrations shipped', note: 'BinaHub schema history', tone: 'blue' },
  { figure: 60, suffix: '+', label: 'Automated tests guarding WUUS', note: 'WUUS test suite, runs in CI', tone: 'blue' },
  { figure: 18, suffix: '', label: 'EVM chains integrated in MultiChainGM', note: 'one shared integration layer', tone: 'blue' },
] as const;

const STAT_MAX = 200;
const TICKS = [0, 50, 100, 150, 200];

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
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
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
      'Inquiry-to-email pipelines with cron follow-up',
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
      'Full-stack web studio for Indonesian SMEs: Supabase backend with migrations and SQL tests, inquiry-to-email/cron pipeline, sales chat with admin panel, and 60+ automated tests.',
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

/* Real screenshots of the live products (desktop viewport, captured
   2026-12-10). AI Website Builder keeps a flagship crop for now: its live
   page is a "being prepared" notice, not the product itself. */
const EXHIBIT_VISUALS = [
  { src: '/art/shots/binahub.webp', pos: 'center top' },
  { src: '/art/shots/wuus.webp', pos: 'center top' },
  { src: '/art/shots/multichain.webp', pos: 'center top' },
  { src: '/art/shots/tiny-chess.webp', pos: 'center top' },
  { src: '/art/shots/makefun.webp', pos: 'center top' },
  { src: '/art/shots/veloprome.webp', pos: 'center top' },
  { src: '/art/flagship-hero.webp', pos: 'center 8%' },
  { src: '/art/shots/buhanib.webp', pos: 'center top' },
] as const;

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
    title: 'BinaHub runs in production, built solo from zero',
    description:
      'API, database, consultant portal, and automation included — a finished product operated daily, not a prototype that needs rescuing. WUUS and MultiChainGM shipped the same way.',
    verdict: 'Verdict: finished systems, not prototypes',
  },
  {
    title: 'Agents write the code; tests and CI decide what ships',
    description:
      'I own the architecture and the verification: 60+ automated tests on WUUS, CI quality gates, HMAC webhook checks, and strict CSP/HSTS headers on production systems.',
    verdict: 'Verdict: verified before it ships',
  },
  {
    title: 'Automation taken from real workflows, not demos',
    description:
      'AI assessment, report generation, sales chat, and proposal automation — built for BinaHub and WUUS operations first, then offered to clients as scoped, milestone-based work.',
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
          return <line key={g} x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} className="slope-grid" />;
        })}
        <text x={PAD.l} y={16} className="slope-axis-label">
          Scope of shipped work
        </text>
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
              <circle cx={xs[i]} cy={ys[i]} r={13} className="slope-ring" aria-hidden="true" />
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
          <p className="stack-layer-items">{layer.items.join(', ')}</p>
        </motion.article>
      ))}
      <p className="chart-scale">
        Exploded view: the same four layers as the hero teardown. Hover or focus a layer to lift it out of
        the stack. Full instrument list below.
      </p>
    </div>
  );
}

/* Exhibits as a stacked 3D carousel on a dark block: the active card sits
   flat in front, its neighbours tilt away. Auto-rotates gently, pauses on
   hover or focus, and stays still under reduced motion. */
function ExhibitCarousel() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = PROJECTS.length;

  const goTo = (i: number) => setIndex(((i % n) + n) % n);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => setIndex((v) => (v + 1) % n), 5600);
    return () => clearInterval(t);
  }, [reduce, paused, n]);

  const offset = (i: number) => {
    let d = i - index;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="carousel-stage">
        {PROJECTS.map((p, i) => {
          const d = offset(i);
          const ad = Math.abs(d);
          return (
            <motion.article
              key={p.title}
              className={`exhibit exhibit-card ${d === 0 ? 'is-front' : ''}`}
              aria-hidden={d !== 0}
              animate={{
                x: `${d * 54}%`,
                scale: 1 - ad * 0.13,
                rotateY: d * -17,
                opacity: ad > 2 ? 0 : 1 - ad * 0.34,
                zIndex: 10 - ad,
              }}
              transition={reduce ? { duration: 0 } : { duration: 0.65, ease: EASE }}
              style={{ pointerEvents: d === 0 ? 'auto' : 'none', visibility: ad > 2 ? 'hidden' : 'visible' }}
            >
              <div className="exhibit-visual" aria-hidden="true">
                <LazyImg src={EXHIBIT_VISUALS[i].src} style={{ objectPosition: EXHIBIT_VISUALS[i].pos }} />
              </div>
              <div className="exhibit-strip">
                <span className="exhibit-no">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
                <span className={`exhibit-stamp ${p.record ? 'record' : ''}`}>{p.status}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="exhibit-links">
                {p.demoLink && (
                  <a href={p.demoLink} target="_blank" rel="noopener noreferrer" tabIndex={d === 0 ? 0 : -1}>
                    Live demo
                  </a>
                )}
                {p.repoLink && (
                  <a href={p.repoLink} target="_blank" rel="noopener noreferrer" tabIndex={d === 0 ? 0 : -1}>
                    <FaGithub /> Code
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
      <p className="carousel-live" aria-live="polite">
        Project {index + 1} of {n}: {PROJECTS[index].title}
      </p>
      <div className="carousel-controls">
        <button type="button" className="carousel-arrow" aria-label="Previous project" onClick={() => goTo(index - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 L8 12 L15 19" fill="none" strokeWidth="1.8" /></svg>
        </button>
        <div className="carousel-dots">
          {PROJECTS.map((p, i) => (
            <button
              key={p.title}
              type="button"
              className={`carousel-dot ${i === index ? 'active' : ''}`}
              aria-label={`Show project ${i + 1}: ${p.title}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button type="button" className="carousel-arrow" aria-label="Next project" onClick={() => goTo(index + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 L16 12 L9 19" fill="none" strokeWidth="1.8" /></svg>
        </button>
      </div>
    </div>
  );
}

/* ---------- process: how I work ---------- */

const PROCESS: Array<{ title: string; line: string; icon: React.ReactNode }> = [
  {
    title: 'Scope from the outcome',
    line: 'Diagnosis before code: the business result is defined first, then the smallest system that delivers it.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" strokeWidth="1.4" />
        <circle cx="12" cy="12" r="4.5" fill="none" strokeWidth="1.4" />
        <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: 'Direct the agents',
    line: 'I own the architecture and direct AI coding agents through implementation, product by product.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 19 C 5 12, 12 12, 12 6" fill="none" strokeWidth="1.4" />
        <path d="M8.5 6.5 L12 3.5 L15.5 6.5" fill="none" strokeWidth="1.4" />
        <circle cx="5" cy="19" r="1.6" fill="none" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    title: 'Verify before it ships',
    line: 'Tests, CI gates, and security checks decide what reaches users — nothing ships on the agent’s word alone.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3.5 L19 6 V11 C19 16, 15.8 19, 12 20.5 C8.2 19, 5 16, 5 11 V6 Z" fill="none" strokeWidth="1.4" />
        <path d="M8.8 12 L11.2 14.4 L15.4 9.6" fill="none" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    title: 'Deploy and operate',
    line: 'Migrations, releases, and production care — the system keeps running after launch day.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4.5" y="4.5" width="15" height="6" rx="1.5" fill="none" strokeWidth="1.4" />
        <rect x="4.5" y="13.5" width="15" height="6" rx="1.5" fill="none" strokeWidth="1.4" />
        <circle cx="8" cy="7.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="8" cy="16.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: 'Iterate from real use',
    line: 'Feedback from production becomes the next scoped milestone, with honest timelines.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19.5 12 A7.5 7.5 0 1 1 17 6.2" fill="none" strokeWidth="1.4" />
        <path d="M17.2 2.8 L17.1 6.4 L13.6 6.2" fill="none" strokeWidth="1.4" />
      </svg>
    ),
  },
];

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
            <span className="wordmark-sub">Portfolio record, 2027 edition</span>
          </a>
          <nav className="topnav" aria-label="Sections">
            <a href="#evidence" onClick={(e) => { e.preventDefault(); go('evidence'); }}>Evidence</a>
            <a href="#builder" onClick={(e) => { e.preventDefault(); go('builder'); }}>Builder</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); go('skills'); }}>Instruments</a>
            <a href="#experience" onClick={(e) => { e.preventDefault(); go('experience'); }}>Experience</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>Projects</a>
            <a href="#process" onClick={(e) => { e.preventDefault(); go('process'); }}>Process</a>
            <button type="button" className="btn btn-ink btn-small" onClick={() => go('contact')}>
              Get in touch
            </button>
          </nav>
        </div>
      </header>

      <main id="home">
        {/* ---------- hero ---------- */}
        <section className="hero hero-dark">
          <div className="hero-glow hero-glow-blue" aria-hidden="true" />
          <div className="hero-glow hero-glow-red" aria-hidden="true" />
          <Parallax speed={0.35} className="hero-bg-parallax">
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
          </Parallax>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <Reveal>
                <p className="hero-kicker">
                  <span className="sq" aria-hidden="true" />
                  AI-Native Product Builder, Tasikmalaya, Indonesia
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="hero-title">
                  I built{' '}
                  <span className="hero-underline">
                    BinaHub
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
                  </span>{' '}
                  end to end. Solo. <span className="accent-phrase">AI-directed.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="hero-sub">
                  BinaHub is a business diagnosis platform running in production: a 186-route
                  API, 107 database migrations, a consultant portal, and a 90-day client
                  program. I direct AI coding agents to build, and I verify everything before
                  it reaches users.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="hero-actions">
                  <button type="button" className="btn btn-ink" onClick={() => go('projects')}>
                    See the projects
                  </button>
                  <button type="button" className="btn btn-paper" onClick={() => go('contact')}>
                    Get in touch
                  </button>
                </div>
              </Reveal>
              <Reveal delay={0.32}>
                <p className="hero-meta">
                  <span className="status-dot" aria-hidden="true" />
                  Remote, open for contract and freelance work. Contact details at the end of this page.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="hero-panel-wrap">
              <Parallax speed={0.75}>
              <div className="hero-teardown">
                <div className="teardown-stage">
                  <LazyMount className="teardown-lazy">
                    <TeardownScene />
                  </LazyMount>
                  <span className="teardown-tag tag-ui" aria-hidden="true">01 — Interface</span>
                  <span className="teardown-tag tag-api" aria-hidden="true">02 — API</span>
                  <span className="teardown-tag tag-data" aria-hidden="true">03 — Data</span>
                  <span className="teardown-tag tag-ai" aria-hidden="true">04 — AI core</span>
                </div>
                <p className="teardown-caption">
                  <span>Every product, taken apart</span>
                  <span className="caption-hint">Drag to rotate, scroll to separate</span>
                </p>
                <dl className="record-list record-compact">
                  <div>
                    <dt>Flagship</dt>
                    <dd>BinaHub, live in production</dd>
                  </div>
                  <div>
                    <dt>Projects</dt>
                    <dd>8 shipped products, each with a live demo or code link</dd>
                  </div>
                </dl>
              </div>
              </Parallax>
            </Reveal>
          </div>
        </section>

        {/* ---------- fig 01: measured output ---------- */}
        <section className="section section-evidence" id="evidence">
          <div className="wrap">
            <SectionHead
              no="01"
              label="Evidence"
              title="Measured output, drawn to scale"
              caption="Four numbers from systems in production today, on one shared 0–200 axis. Each note names the system the number comes from."
            />
            <Reveal>
              <Parallax speed={0.3}>
              <div className="chart-panel chart-panel-contour">
                <RegMarks />
                <StatChart />
              </div>
              </Parallax>
            </Reveal>
          </div>
        </section>

        {/* ---------- fig 02: the builder, in cutaway ---------- */}
        <section className="section section-builder" id="builder">
          <div className="wrap">
            <SectionHead
              no="02"
              label="The builder"
              title="The builder, in cutaway"
              caption="One studio in section: where products are built, where they are kept running, and where the next one is chosen."
              split
            />
            <div className="builder-grid">
              <Reveal className="builder-figure-wrap">
                <figure className="cutaway-figure">
                  <RegMarks />
                  <div className="cutaway-frame">
                    <CutawayStudio />
                  </div>
                  <figcaption className="teardown-caption">
                    <span>Section A–A′ — the studio, cut open</span>
                    <span className="caption-hint">Hover a floor to lift it</span>
                  </figcaption>
                </figure>
              </Reveal>
              <div className="builder-floors">
                <Reveal delay={0.05}>
                  <article className="floor-card">
                    <span className="floor-no">Floor 01, ground</span>
                    <h3>Build</h3>
                    <p>
                      Where products are made. I direct AI coding agents through Next.js,
                      TypeScript, and full-stack implementation, shipping a real product at every
                      stage, from the first static sites in 2021 to production platforms today.
                    </p>
                  </article>
                </Reveal>
                <Reveal delay={0.12}>
                  <article className="floor-card">
                    <span className="floor-no">Floor 02, middle</span>
                    <h3>Systems</h3>
                    <p>
                      Where products stay alive: APIs, databases, migrations, and automation
                      pipelines, held up by 60+ automated tests, CI gates, and webhook security on
                      BinaHub and WUUS.
                    </p>
                  </article>
                </Reveal>
                <Reveal delay={0.19}>
                  <article className="floor-card">
                    <span className="floor-no">Floor 03, observatory</span>
                    <h3>Vision</h3>
                    <p>
                      Where the next product is chosen. Five years of shipping taught me to scope
                      from the business outcome first: diagnosis and AI assessment before code, so
                      what gets built is what the business needs.
                    </p>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- fig 03: instruments ---------- */}
        <section className="section section-skills" id="skills">
          <div className="wrap">
            <SectionHead
              no="03"
              label="Skills"
              title="The stack, layer by layer"
              caption="The same four layers as the hero teardown, taken apart. The full tool list follows as a spec sheet."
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
                    <p className="spec-items">{s.items.join(', ')}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- experience ---------- */}
        <section className="section section-experience" id="experience">
          <div className="wrap">
            <SectionHead
              no="04"
              label="Experience"
              title="Production work and the path to it"
              caption="Record A is the work now running in production. Record B is the self-taught path that produced it."
              split
            />
            <div className="exp-grid">
              <Reveal>
                <article className="exp-card">
                  <RegMarks />
                  <div className="exp-head">
                    <span className="period">2024 — Present</span>
                    <span className="panel-stamp">Record A</span>
                  </div>
                  <h3>AI-native product builder: BinaHub and independent products</h3>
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
                      chat with admin, and 60+ automated tests.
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
                  <h3>Self-taught path: bootcamp to AI-directed development</h3>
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

        {/* ---------- exhibits: dark block, stacked carousel ---------- */}
        <section className="section section-dark section-exhibits" id="projects">
          <div className="wrap">
            <SectionHead
              no="05"
              label="Projects"
              title="Eight shipped products"
              caption="BinaHub leads as the flagship. Every card shows the live product itself and links to its demo or code, so each claim on this page can be checked."
            />
            <Reveal>
              <ExhibitCarousel />
            </Reveal>
          </div>
        </section>

        {/* ---------- process: how I work ---------- */}
        <section className="section section-process" id="process">
          <div className="wrap">
            <SectionHead
              no="06"
              label="Process"
              title="How I work"
              caption="The same five steps behind BinaHub, WUUS, and every project above."
            />
            <ol className="process-list">
              {PROCESS.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.05}>
                  <li className="process-row">
                    <span className="process-no">{String(i + 1).padStart(2, '0')}</span>
                    <span className="process-icon">{step.icon}</span>
                    <div className="process-main">
                      <h3>{step.title}</h3>
                      <p>{step.line}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- fig 05: trajectory ---------- */}
        <section className="section section-trajectory" id="philosophy">
          <div className="wrap">
            <SectionHead
              no="07"
              label="Trajectory"
              title="The trajectory, plotted"
              caption="2021 to now: bootcamp, self-taught Next.js, AI-assisted coding, then AI-directed development with human verification."
            />
            <Reveal>
              <Parallax speed={0.3}>
              <div className="chart-panel">
                <RegMarks />
                <SlopeChart />
              </div>
              </Parallax>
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
            <SectionHead
              no="08"
              label="Why me"
              title="Three findings from the record"
              caption="Each finding ends with the verdict the evidence supports."
            />
            <div className="manifesto-grid">
              <div className="manifesto-sticky">
                <Reveal>
                  <blockquote className="dark-quote">
                    “I learn by shipping. Every stage produced a real product — and everything
                    that ships gets verified before it reaches users.”
                  </blockquote>
                  <p className="manifesto-note">
                    <span className="sq" aria-hidden="true" />
                    Three findings, each ending with the verdict the evidence supports.
                  </p>
                </Reveal>
              </div>
              <div className="why-list">
                {WHY.map((w, i) => (
                  <Reveal key={w.title} delay={i * 0.06}>
                    <article className="why-row">
                      <span className="why-index">Finding {String(i + 1).padStart(2, '0')}</span>
                      <div className="why-main">
                        <h3>{w.title}</h3>
                        <p>{w.description}</p>
                      </div>
                      <span className="verdict">{w.verdict}</span>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section className="section section-contact" id="contact">
          <div className="wrap">
            <Reveal>
              <div className="contact-panel contact-panel-blueprint">
                <RegMarks />
                <div className="panel-head">
                  <span>Correspondence</span>
                  <span>Remote, Indonesia (UTC+7)</span>
                </div>
                <h2 className="contact-title">Have a product to ship? Start with the outcome.</h2>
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
          <span>Faisal Alfarizi, AI-Native Product Builder</span>
          <span className="colophon">Tasikmalaya, Indonesia. Shipping since 2021.</span>
        </div>
        <Parallax speed={0.45}>
        <div className="footer-wordmark" aria-hidden="true">
          <span>
            FAISAL<span className="sq sq-big" />
          </span>
        </div>
        </Parallax>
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
