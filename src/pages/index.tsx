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

/* REMOVED v16: hero teardown scene replaced by the coded glass dashboard
   (HeroDashboard). Component file kept for restore.
const TeardownScene = dynamic(() => import('../components/TeardownScene'), {
  ssr: false,
  loading: () => (
    <img src="/art/flagship-hero.webp" alt="" className="teardown-img" loading="eager" />
  ),
});
*/
import HeroDashboard from '../components/HeroDashboard';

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
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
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
          {/* REMOVED v15: red square bullet removed from section tags. */}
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

const SKILLS: Array<{ title: string; note: string; items: string[] }> = [
  {
    title: 'AI Engine & Integration',
    note: 'Model routing and agentic workflows wired into real products.',
    items: [
      'OpenRouter / 9Router model routing',
      'Custom agentic architecture',
      'Agentic sales workflows with Openclaw',
      'AI assessment and proposal generation',
    ],
  },
  {
    title: 'Frontend Development',
    note: 'Interfaces that stay fast and readable under real content.',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Backend & API',
    note: 'APIs with auth, contracts, and room to grow.',
    items: ['Node.js', 'Authentication', 'API integration', 'RESTful APIs'],
  },
  {
    title: 'Automation Stack',
    note: 'Pipelines that remove manual work from operations.',
    items: [
      'Resend for emails and reporting',
      'Automated business reporting workflows',
      'Inquiry-to-email pipelines with cron follow-up',
    ],
  },
  {
    title: 'Security & Best Practices',
    note: 'Verification gates that decide what ships.',
    items: [
      'Webhook signature verification (HMAC)',
      'Strict CSP / HSTS headers',
      'Automated tests & CI quality gates',
    ],
  },
  {
    title: 'Web3 Integration (Frontend)',
    note: 'Wallet and contract integration, frontend and integration layer.',
    items: ['Ethers.js', 'web3.js', 'Thirdweb SDK', 'EVM wallet & contract integration'],
  },
  {
    title: 'Graph Protocol & Subgraph',
    note: 'Indexed on-chain data, queried cleanly.',
    items: ['Subgraph', 'GraphQL', 'Data indexing'],
  },
  {
    title: 'NoSQL Databases',
    note: 'Document stores for product data that changes shape.',
    items: ['MongoDB', 'Mongoose', 'Atlas'],
  },
  {
    title: 'Infrastructure & DevOps',
    note: 'Releases and hosting kept boring and reliable.',
    items: ['GitHub', 'Docker', 'VPS'],
  },
];

const PROJECTS: Array<{
  title: string;
  status: string;
  category: string;
  resultMain: string;
  resultSub: string;
  description: string;
  demoLink?: string;
  repoLink?: string;
  tags: string[];
  record?: boolean;
}> = [
  {
    title: 'BinaHub',
    status: 'Live',
    category: 'AI platform',
    resultMain: 'A business platform running in production.',
    resultSub: '186 API routes, 107 migrations, consultant portal, 90-day client program.',
    description:
      'Business diagnosis & development platform built solo from zero and operated in production: 186-route API, 107 migrations, consultant portal, AI assessment workflows, and a 90-day client program.',
    demoLink: 'https://binahub.id',
    repoLink: 'https://github.com/binahubid',
    tags: ['Live product', 'AI platform', 'Full-stack'],
    record: true,
  },
  {
    title: 'BinaHub AMS',
    status: 'Live',
    category: 'Platform',
    resultMain: 'Associate operations in one system.',
    resultSub: 'Profiles, capability scoring, assignments, and self-evaluation.',
    description:
      'Associate Management System for the BinaHub consultant network: professional profiles, capability scoring, assignment tracking, and self-evaluation, from registration to assignment in one platform.',
    demoLink: 'https://ams.binahub.id',
    tags: ['Live product', 'Platform', 'Full-stack'],
  },
  {
    title: 'Spiritual Leadership Journey (SLJ)',
    status: 'Live',
    category: 'Program platform',
    resultMain: 'A 90-day transformation program, online.',
    resultSub: '30/60/90-day stages with trial onboarding and session booking.',
    description:
      'A 90-day guided transformation program platform (30/60/90-day stages) with trial onboarding and discovery-session booking. It is the digital home of the SLJ program.',
    demoLink: 'https://journey.binahub.id',
    tags: ['Live product', 'Program platform', 'Full-stack'],
  },
  {
    title: 'WUUS',
    status: 'Live',
    category: 'Full-stack studio',
    resultMain: 'An SME web studio with a real backend.',
    resultSub: 'Supabase, inquiry-to-email pipeline, sales chat, 60+ tests.',
    description:
      'Full-stack web studio for Indonesian SMEs: Supabase backend with migrations and SQL tests, inquiry-to-email/cron pipeline, sales chat with admin panel, and 60+ automated tests.',
    demoLink: 'https://webuntukusaha.com',
    repoLink: 'https://github.com/faisalfarizi22/wuus',
    tags: ['Live product', 'Full-stack', 'Automation'],
  },
  {
    title: 'MultiChainGM (GannetX)',
    status: 'Live',
    category: 'Web3 frontend',
    resultMain: 'One product, iterated for a full year.',
    resultSub: 'GM tracking across 18 EVM chains with token tooling.',
    description:
      'Multi-chain Web3 utility product iterated for a year: GM tracking across 18 EVM chains, token tooling, and an AI-assisted contract builder UI. Frontend and integration layer.',
    demoLink: 'https://multichain-gm.vercel.app',
    repoLink: 'https://github.com/faisalfarizi22/MultiChainGM',
    tags: ['Web3 frontend', 'Live demo', 'Integration'],
  },
  {
    title: 'tiny-chess-4k',
    status: 'Bounty',
    category: 'AI agent bounty',
    resultMain: 'A 4 KB chess engine that won its bounty.',
    resultSub: 'Built by directing an AI agent; $500 USDC on make.fun.',
    description:
      "A 4 KB Python chess engine (PeSTO evaluation, PVS, null-move pruning, LMR) built by directing an AI coding agent for make.fun's 'strongest chess engine in 4 KB' bounty: $500 in USDC.",
    repoLink: 'https://github.com/GM-Builder/tiny-chess-4k',
    tags: ['AI agent', 'Python', 'USDC bounty'],
    record: true,
  },
  {
    title: 'make.fun Getting Started',
    status: 'Guide',
    category: 'Guide',
    resultMain: 'A field guide to agent bounties.',
    resultSub: 'Written from first-hand bounty experience.',
    description:
      'Step-by-step guide to earning USDC bounties on make.fun with an AI coding agent, written from first-hand bounty experience.',
    repoLink: 'https://github.com/GM-Builder/makefun-getting-started',
    tags: ['Guide', 'AI agents', 'Bounties'],
  },
  {
    title: 'Veloprome',
    status: 'Live',
    category: 'Live product',
    resultMain: 'A prompt bank people reuse daily.',
    resultSub: 'Collect, organize, and reuse high-value AI prompts.',
    description:
      'A prompt bank platform for collecting, organizing, and reusing high-value AI prompts across business, development, and automation workflows.',
    demoLink: 'https://veloprome.com',
    repoLink: 'https://github.com/faisalfarizi22/prompt-vault',
    tags: ['Prompt bank', 'AI workflow', 'Live product'],
  },
  {
    title: 'AI Website Builder (Beta)',
    status: 'Beta',
    category: 'AI builder',
    resultMain: 'From business brief to site code.',
    resultSub: 'PRD and code generation with a credit system.',
    description:
      'AI website builder for WebUntukUsaha: generates a PRD and site code from a business brief, with a credit system, built to connect with Veloprome prompts.',
    demoLink: 'https://build.webuntukusaha.com',
    tags: ['Beta', 'AI builder', 'Integration'],
  },
];

/* Real screenshots of the live products (desktop viewport, captured
   2026-12-10). AI Website Builder keeps a flagship crop for now: its live
   page is a "being prepared" notice, not the product itself. */
const EXHIBIT_VISUALS = [
  { src: '/art/shots/binahub.webp', pos: 'center top' },
  { src: '/art/shots/ams.webp', pos: 'center top' },
  { src: '/art/shots/slj.webp', pos: 'center top' },
  { src: '/art/shots/wuus.webp', pos: 'center top' },
  { src: '/art/shots/multichain.webp', pos: 'center top' },
  { src: '/art/shots/tiny-chess.webp', pos: 'center top' },
  { src: '/art/shots/makefun.webp', pos: 'center top' },
  { src: '/art/shots/veloprome.webp', pos: 'center top' },
  { src: '/art/flagship-hero.webp', pos: 'center 8%' },
] as const;

// REMOVED v15 ARCHIVE: slimmed elements are preserved below as comments so they can be restored later. Nothing in this archive is rendered.

// REMOVED v15: registration marks, decorative panel corners
// /* Registration crosses at panel corners (briefing-board / light-table grammar). */
// function RegMarks() {
//   return (
//     <>
//       <span className="reg reg-tl" aria-hidden="true" />
//       <span className="reg reg-tr" aria-hidden="true" />
//       <span className="reg reg-bl" aria-hidden="true" />
//       <span className="reg reg-br" aria-hidden="true" />
//     </>
//   );
// }

// REMOVED v15: 2021 trajectory data and findings with verdict stamps
// /* Trajectory as a slope chart. Y is a schematic "scope of shipped work":
//    labelled as such on the chart; the years and notes are the real record. */
// const PATH = [
//   { year: '2021', y: 12, what: 'Free bootcamp', note: 'One-month full-stack training, first static sites' },
//   { year: '2024', y: 38, what: 'Self-taught Next.js', note: 'TypeScript and full Web3 dApp frontends' },
//   { year: '2025', y: 64, what: 'AI-assisted coding', note: 'One product iterated for a full year' },
//   { year: 'Now', y: 92, what: 'AI-directed, human-verified', note: 'BinaHub in production, tests and CI gates' },
// ];
//
// const WHY = [
//   {
//     title: 'BinaHub runs in production, built solo from zero',
//     description:
//       'API, database, consultant portal, and automation included: a finished product operated daily, not a prototype that needs rescuing. WUUS and MultiChainGM shipped the same way.',
//     verdict: 'Verdict: finished systems, not prototypes',
//   },
//   {
//     title: 'Agents write the code; tests and CI decide what ships',
//     description:
//       'I own the architecture and the verification: 60+ automated tests on WUUS, CI quality gates, HMAC webhook checks, and strict CSP/HSTS headers on production systems.',
//     verdict: 'Verdict: verified before it ships',
//   },
//   {
//     title: 'Automation taken from real workflows, not demos',
//     description:
//       'AI assessment, report generation, sales chat, and proposal automation, built for BinaHub and WUUS operations first, then offered to clients as scoped, milestone-based work.',
//     verdict: 'Verdict: manual work removed',
//   },
// ];

// REMOVED v15: 2021 trajectory slope chart and unused exploded-layer data
// function SlopeChart() {
//   const reduce = useReducedMotion();
//   const W = 720;
//   const H = 300;
//   const PAD = { l: 46, r: 30, t: 34, b: 44 };
//   const xs = PATH.map((_, i) => PAD.l + (i * (W - PAD.l - PAD.r)) / (PATH.length - 1));
//   const ys = PATH.map((p) => PAD.t + (1 - p.y / 100) * (H - PAD.t - PAD.b));
//   const line = PATH.map((_, i) => `${i === 0 ? 'M' : 'L'}${xs[i]},${ys[i]}`).join(' ');
//   return (
//     <div className="slope" role="img" aria-label="Slope chart of career trajectory: 2021 free bootcamp, 2024 self-taught Next.js, 2025 AI-assisted coding, now AI-directed and human-verified with BinaHub in production.">
//       <svg viewBox={`0 0 ${W} ${H}`} className="slope-svg" aria-hidden="true">
//         {[0, 25, 50, 75, 100].map((g) => {
//           const y = PAD.t + (1 - g / 100) * (H - PAD.t - PAD.b);
//           return <line key={g} x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} className="slope-grid" />;
//         })}
//         <text x={PAD.l} y={16} className="slope-axis-label">
//           Scope of shipped work
//         </text>
//         <motion.path
//           d={line}
//           className="slope-line"
//           fill="none"
//           initial={reduce ? false : { pathLength: 0 }}
//           whileInView={{ pathLength: 1 }}
//           viewport={{ once: true, amount: 0.4 }}
//           transition={{ duration: 1.6, ease: EASE }}
//         />
//         {PATH.map((p, i) => (
//           <g key={p.year}>
//             {i === PATH.length - 1 && (
//               <circle cx={xs[i]} cy={ys[i]} r={13} className="slope-ring" aria-hidden="true" />
//             )}
//             <motion.circle
//               cx={xs[i]}
//               cy={ys[i]}
//               r={i === PATH.length - 1 ? 7 : 5.5}
//               className={i === PATH.length - 1 ? 'slope-dot record' : 'slope-dot'}
//               initial={reduce ? false : { scale: 0, opacity: 0 }}
//               whileInView={{ scale: 1, opacity: 1 }}
//               viewport={{ once: true, amount: 0.4 }}
//               transition={{ duration: 0.4, delay: 0.3 + i * 0.35, ease: EASE }}
//               style={{ transformOrigin: `${xs[i]}px ${ys[i]}px` }}
//             />
//             <text x={xs[i]} y={H - 18} className="slope-year" textAnchor="middle">
//               {p.year}
//             </text>
//           </g>
//         ))}
//       </svg>
//       <div className="slope-notes">
//         {PATH.map((p, i) => (
//           <motion.div
//             key={p.year}
//             className={`slope-note ${i === PATH.length - 1 ? 'record' : ''}`}
//             initial={reduce ? false : { opacity: 0, y: 10 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.4 }}
//             transition={{ duration: 0.5, delay: 0.5 + i * 0.35, ease: EASE }}
//           >
//             <span className="slope-note-year">{p.year}</span>
//             <strong>{p.what}</strong>
//             <span>{p.note}</span>
//           </motion.div>
//         ))}
//       </div>
//       <p className="chart-scale">
//         Vertical axis: scope of shipped work (schematic). The years, stages, and products are the
//         real record.
//       </p>
//     </div>
//   );
// }
//
// /* Exploded stack: four product layers that separate on scroll, like the
//    teardown drawing in the hero. Each layer carries its real instruments. */
// const LAYERS = [
//   {
//     no: 'Layer 01',
//     name: 'Interface',
//     note: 'What users touch',
//     items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
//     tone: 'blue',
//   },
//   {
//     no: 'Layer 02',
//     name: 'API & Backend',
//     note: 'What connects everything',
//     items: ['Node.js', 'RESTful APIs', 'Authentication', 'API integration', 'GraphQL'],
//     tone: 'ink',
//   },
//   {
//     no: 'Layer 03',
//     name: 'Data',
//     note: 'What remembers',
//     items: ['PostgreSQL', 'Supabase', 'MongoDB', 'Mongoose', 'Subgraph indexing'],
//     tone: 'ink',
//   },
//   {
//     no: 'Layer 04',
//     name: 'AI Core',
//     note: 'What thinks',
//     items: ['Model routing', 'Agentic architecture', 'AI assessment', 'Proposal generation'],
//     tone: 'red',
//   },
// ] as const;
//
// /* Exhibits as a stacked 3D carousel on a dark block: the active card sits
//    flat in front, its neighbours tilt away. Auto-rotates gently, pauses on
//    hover or focus, and stays still under reduced motion. */

// REMOVED v15: 2021 trajectory compressed as a four-line text timeline
// const TIMELINE = [
//   { year: '2021', text: 'Free full-stack bootcamp. First static sites.' },
//   { year: '2024', text: 'Self-taught Next.js and TypeScript. Full Web3 dApp frontends.' },
//   { year: '2025', text: 'AI-assisted coding. One product iterated for a full year.' },
//   { year: 'Now', text: 'AI-directed development, with human verification before release.' },
// ];
//
// <ol className="timeline">
//   {TIMELINE.map((item) => (
//     <li key={item.year}>
//       <span>{item.year}</span>
//       <p>{item.text}</p>
//     </li>
//   ))}
// </ol>

// REMOVED v15: Kretya full-width project strip, replaced by the stacked 3D carousel
// /* ---------- projects: full-width image strip (Kretya pattern) ---------- */
//
// function ProjectStrip() {
//   const reduce = useReducedMotion();
//   const [index, setIndex] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const n = PROJECTS.length;
//   const goTo = (i: number) => setIndex(((i % n) + n) % n);
//
//   useEffect(() => {
//     if (reduce || paused) return;
//     const t = setInterval(() => setIndex((v) => (v + 1) % n), 6000);
//     return () => clearInterval(t);
//   }, [reduce, paused, n]);
//
//   const cur = PROJECTS[index];
//   const link = cur.demoLink ?? cur.repoLink;
//
//   return (
//     <div
//       className="strip"
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//       onFocus={() => setPaused(true)}
//       onBlur={() => setPaused(false)}
//     >
//       <div className="strip-viewport">
//         <motion.div
//           className="strip-track"
//           style={{ width: `${n * 50}%` }}
//           animate={{ x: `-${Math.min(index, n - 2) * (100 / n)}%` }}
//           transition={reduce ? { duration: 0 } : { duration: 0.7, ease: EASE }}
//         >
//           {PROJECTS.map((pr, i) => (
//             <button
//               key={pr.title}
//               type="button"
//               className={`strip-slide ${i === index ? 'is-active' : ''}`}
//               aria-label={`Show project ${i + 1}: ${pr.title}`}
//               aria-current={i === index}
//               onClick={() => goTo(i)}
//             >
//               <LazyImg src={EXHIBIT_VISUALS[i].src} style={{ objectPosition: EXHIBIT_VISUALS[i].pos }} />
//             </button>
//           ))}
//         </motion.div>
//       </div>
//       <div className="wrap">
//         <div className="strip-meta">
//           <div className="strip-meta-left">
//             <h3>{cur.title}</h3>
//             <p className="strip-cat">{cur.category} · {cur.status}</p>
//           </div>
//           <div className="strip-meta-right">
//             <p className="strip-result">
//               <span className="tone-ink">{cur.resultMain}</span>{' '}
//               <span className="tone-gray">{cur.resultSub}</span>
//             </p>
//             {link && (
//               <a className="pill-link" href={link} target="_blank" rel="noopener noreferrer">
//                 Lihat proyek
//               </a>
//             )}
//           </div>
//         </div>
//         <div className="strip-controls">
//           <span className="strip-count">{String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
//           <div className="carousel-dots">
//             {PROJECTS.map((pr, i) => (
//               <button
//                 key={pr.title}
//                 type="button"
//                 className={`carousel-dot ${i === index ? 'active' : ''}`}
//                 aria-label={`Show project ${i + 1}: ${pr.title}`}
//                 aria-current={i === index}
//                 onClick={() => goTo(i)}
//               />
//             ))}
//           </div>
//           <div className="strip-arrows">
//             <button type="button" className="carousel-arrow" aria-label="Previous project" onClick={() => goTo(index - 1)}>
//               <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 L8 12 L15 19" fill="none" strokeWidth="1.8" /></svg>
//             </button>
//             <button type="button" className="carousel-arrow" aria-label="Next project" onClick={() => goTo(index + 1)}>
//               <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 L16 12 L9 19" fill="none" strokeWidth="1.8" /></svg>
//             </button>
//           </div>
//         </div>
//         <p className="carousel-live" aria-live="polite">
//           Project {index + 1} of {n}: {cur.title}
//         </p>
//       </div>
//     </div>
//   );
// }

// REMOVED v15: former About section with journey narrative, repeated record list, and verdict rows
//         {/* ---------- about: path, record, findings ---------- */}
//         <section className="section section-about" id="about">
//           <div className="wrap">
//             <SectionHead
//               no="04"
//               label="About"
//               title="Self-taught, shipping since 2021"
//               caption="No formal IT background. A free bootcamp, YouTube, then AI agents, with a real product at every stage."
//             />
//             <div className="about-grid">
//               <div className="about-left">
//                 <Reveal>
//                   <blockquote className="about-quote">
//                     “I learn by shipping. Every stage produced a real product, and everything
//                     that ships gets verified before it reaches users.”
//                   </blockquote>
//                   <p className="about-path">
//                     <strong>2021</strong> free full-stack bootcamp · <strong>2024</strong>{' '}
//                     self-taught Next.js &amp; TypeScript · <strong>2025</strong> AI-assisted
//                     coding · <strong>Now</strong> AI-directed development with human verification.
//                   </p>
//                 </Reveal>
//               </div>
//               <div className="about-right">
//                 <Reveal>
//                   <div className="chart-panel chart-panel-slim">
//                     <SlopeChart />
//                   </div>
//                 </Reveal>
//                 <Reveal delay={0.08}>
//                   <ul className="record-list">
//                     <li>
//                       <strong>BinaHub</strong>: built from zero, live in production: 186-route
//                       API, 107 migrations, consultant portal, 90-day client program.
//                     </li>
//                     <li>
//                       <strong>WUUS</strong>: full-stack SME studio: Supabase, inquiry-to-email
//                       pipeline, sales chat, 60+ automated tests.
//                     </li>
//                     <li>
//                       <strong>MultiChainGM</strong>: iterated for a year across 18 EVM chains;
//                       frontend and integration layer, live demo.
//                     </li>
//                     <li>
//                       <strong>tiny-chess-4k</strong>: a 4 KB Python chess engine built by
//                       directing an AI agent for make.fun&apos;s $500 USDC bounty.
//                     </li>
//                   </ul>
//                 </Reveal>
//                 <div className="why-list why-list-slim">
//                   {WHY.map((w, i) => (
//                     <Reveal key={w.title} delay={i * 0.06}>
//                       <article className="why-row">
//                         <div className="why-main">
//                           <h3>{w.title}</h3>
//                           <p>{w.description}</p>
//                         </div>
//                         <span className="verdict">{w.verdict}</span>
//                       </article>
//                     </Reveal>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

// REMOVED v15: standalone Process section, folded into About in v15
//         {/* ---------- process: how I work ---------- */}
//         <section className="section section-process" id="process">
//           <div className="wrap">
//             <SectionHead
//               no="05"
//               label="Process"
//               title="How I work"
//               caption="Three steps behind every project above: scoped, verified, operated."
//             />
//             <ol className="process-list">
//               {PROCESS.map((step, i) => (
//                 <Reveal key={step.title} delay={i * 0.05}>
//                   <li className="process-row">
//                     <span className="process-no">{String(i + 1).padStart(2, '0')}</span>
//                     <span className="process-icon">{step.icon}</span>
//                     <div className="process-main">
//                       <h3>{step.title}</h3>
//                       <p>{step.line}</p>
//                     </div>
//                   </li>
//                 </Reveal>
//               ))}
//             </ol>
//           </div>
//         </section>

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
      <p className="chart-scale">Scale: one shared axis, 0–200. Bars drawn to the true value: nothing stretched.</p>
    </div>
  );
}

/* ---------- projects: stacked 3D carousel ---------- */

function ProjectCarousel() {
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
        {PROJECTS.map((pr, i) => {
          const d = offset(i);
          const ad = Math.abs(d);
          return (
            <motion.article
              key={pr.title}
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
                <span className="exhibit-status">{pr.status}</span>
              </div>
              <h3>{pr.title}</h3>
              <p>{pr.description}</p>
              <div className="exhibit-links">
                {pr.demoLink && (
                  <a href={pr.demoLink} target="_blank" rel="noopener noreferrer" tabIndex={d === 0 ? 0 : -1}>
                    Live demo
                  </a>
                )}
                {pr.repoLink && (
                  <a href={pr.repoLink} target="_blank" rel="noopener noreferrer" tabIndex={d === 0 ? 0 : -1}>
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
          {PROJECTS.map((pr, i) => (
            <button
              key={pr.title}
              type="button"
              className={`carousel-dot ${i === index ? 'active' : ''}`}
              aria-label={`Show project ${i + 1}: ${pr.title}`}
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

/* ---------- skills: interactive list with preview panel ---------- */

function SkillsInteractive() {
  const [active, setActive] = useState(0);
  const s = SKILLS[active];
  return (
    <div className="skills-interactive">
      <ul className="skills-names" role="tablist" aria-label="Skill areas">
        {SKILLS.map((sk, i) => (
          <li key={sk.title}>
            <button
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`skill-name ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              {sk.title}
            </button>
          </li>
        ))}
      </ul>
      <div className="skills-preview" role="tabpanel">
        <p className="skills-note">{s.note}</p>
        <ul className="skills-items">
          {s.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- copy email ---------- */

function CopyEmail({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText('faisal.alfariziak@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = 'mailto:faisal.alfariziak@gmail.com';
    }
  };
  return (
    <button type="button" className={`copy-email ${className}`} onClick={copy} aria-live="polite">
      {copied ? 'Email copied' : 'Copy email'}
    </button>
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
    title: 'Direct the agents, verify the work',
    line: 'I own the architecture and direct AI coding agents through implementation. Then tests, CI gates, and security checks decide what ships.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 19 C 5 12, 12 12, 12 6" fill="none" strokeWidth="1.4" />
        <path d="M8.5 6.5 L12 3.5 L15.5 6.5" fill="none" strokeWidth="1.4" />
        <circle cx="5" cy="19" r="1.6" fill="none" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    title: 'Deploy, operate, iterate',
    line: 'Migrations and releases keep the system running after launch; production feedback becomes the next scoped milestone.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4.5" y="4.5" width="15" height="6" rx="1.5" fill="none" strokeWidth="1.4" />
        <rect x="4.5" y="13.5" width="15" height="6" rx="1.5" fill="none" strokeWidth="1.4" />
        <circle cx="8" cy="7.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="8" cy="16.5" r="1" fill="currentColor" stroke="none" />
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
          <a className="wordmark" href="#home" aria-label="Faisal Alfarizi, home" onClick={(e) => { e.preventDefault(); go('home'); }}>
            <span className="logo-fa">FA</span>
            {/* REMOVED v15: red square logo mark removed. */}
          </a>
          <nav className="topnav" aria-label="Sections">
            <a href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>Projects</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); go('skills'); }}>Skills</a>
            <a href="#evidence" onClick={(e) => { e.preventDefault(); go('evidence'); }}>Evidence</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); go('about'); }}>About</a>
            <button type="button" className="btn btn-ink btn-small" onClick={() => go('contact')}>
              Get in touch
            </button>
          </nav>
        </div>
      </header>

      <main id="home">
        {/* ---------- hero (v16) ---------- */}
        <section className="hero hero-dark hero-v16">
          <svg className="hero-arc" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="limbSky" x1="0.55" y1="0" x2="1" y2="0.55">
                <stop offset="0%" stopColor="#3a2c26" stopOpacity="0" />
                <stop offset="55%" stopColor="#6b4a38" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#a87a5c" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="rimGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f6c391" stopOpacity="0" />
                <stop offset="34%" stopColor="#f6c391" stopOpacity="0.25" />
                <stop offset="52%" stopColor="#ffd9ae" stopOpacity="0.95" />
                <stop offset="68%" stopColor="#f2b879" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#f2b879" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="surfaceGrad" x1="0" y1="0" x2="0.35" y2="1">
                <stop offset="0%" stopColor="#141d33" />
                <stop offset="38%" stopColor="#0d1425" />
                <stop offset="100%" stopColor="#05080f" />
              </linearGradient>
              <radialGradient id="vignette" cx="0.42" cy="0.42" r="0.95">
                <stop offset="55%" stopColor="#000000" stopOpacity="0" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.42" />
              </radialGradient>
              <filter id="blurRim" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.2" />
              </filter>
              <filter id="blurHalo" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="26" />
              </filter>
              <filter id="blurWide" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="52" />
              </filter>
            </defs>
            {/* warm atmosphere above the planet limb, top right */}
            <path d="M960 -40 C 1170 28, 1340 112, 1470 238 L1470 -40 Z" fill="url(#limbSky)" />
            <path d="M960 -40 C 1170 28, 1340 112, 1470 238" fill="none" stroke="#e8a06c" strokeWidth="110" opacity="0.24" filter="url(#blurWide)" />
            <path d="M960 -40 C 1170 28, 1340 112, 1470 238" fill="none" stroke="#f2b98a" strokeWidth="30" opacity="0.42" filter="url(#blurHalo)" />
            <path d="M960 -40 C 1170 28, 1340 112, 1470 238" fill="none" stroke="#ffdcae" strokeWidth="3.2" opacity="0.95" filter="url(#blurRim)" />
            {/* soft light pool where the glass panel floats */}
            <ellipse cx="1060" cy="430" rx="330" ry="210" fill="#f2b98a" opacity="0.07" filter="url(#blurWide)" />
            {/* dark curved surface along the bottom */}
            <ellipse cx="800" cy="692" rx="480" ry="92" fill="#e8a06c" opacity="0.1" filter="url(#blurWide)" />
            <path d="M-30 732 C 280 688, 540 684, 810 650 C 1070 618, 1280 578, 1470 518 L1470 930 L-30 930 Z" fill="url(#surfaceGrad)" />
            <path d="M-30 732 C 280 688, 540 684, 810 650 C 1070 618, 1280 578, 1470 518" fill="none" stroke="url(#rimGrad)" strokeWidth="24" opacity="0.4" filter="url(#blurHalo)" />
            <path d="M-30 732 C 280 688, 540 684, 810 650 C 1070 618, 1280 578, 1470 518" fill="none" stroke="url(#rimGrad)" strokeWidth="2.6" opacity="0.95" filter="url(#blurRim)" />
            <rect x="0" y="0" width="1440" height="900" fill="url(#vignette)" />
          </svg>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <Reveal>
                <p className="hero-badge">
                  <span className="hero-badge-dot" aria-hidden="true" />
                  AI-Native Product Builder
                  <span className="hero-badge-sep" aria-hidden="true" />
                  <span className="hero-badge-loc">Jakarta, Indonesia</span>
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="hero-title">
                  <span className="hero-line">I design, build, and</span>
                  <span className="hero-line">
                    ship{' '}
                    <span className="hero-underline hero-underline-serif">
                      <em className="accent-serif">real products.</em>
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
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="hero-sub">
                  Solo product builder with an AI-native workflow, turning ideas into
                  production-ready systems: from product, code, to release.
                </p>
              </Reveal>
              <Reveal delay={0.22}>
                <dl className="hero-stats">
                  <div>
                    <dt>186+</dt>
                    <dd>API routes</dd>
                  </div>
                  <div>
                    <dt>107+</dt>
                    <dd>Migrations</dd>
                  </div>
                  <div>
                    <dt>90-day</dt>
                    <dd>Client program</dd>
                  </div>
                </dl>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="hero-actions">
                  <button type="button" className="btn btn-ink" onClick={() => go('projects')}>
                    See the projects <span className="btn-arrow" aria-hidden="true">→</span>
                  </button>
                  <button type="button" className="btn btn-paper" onClick={() => go('contact')}>
                    Get in touch
                  </button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="hero-panel-wrap">
              <Parallax speed={0.32}>
                <HeroDashboard />
              </Parallax>
            </Reveal>
          </div>
        </section>

        {/* ---------- projects: stacked 3D carousel ---------- */}
        <section className="section section-dark section-exhibits" id="projects">
          <div className="wrap">
            <SectionHead
              no="01"
              label="Projects"
              title="Nine products, live and inspectable"
              caption="Real screenshots, real links. Start with the work, then check the claim."
            />
          </div>
          <Reveal>
            <ProjectCarousel />
          </Reveal>
        </section>

        {/* ---------- skills ---------- */}
        <section className="section section-skills" id="skills">
          <div className="wrap">
            <SectionHead
              no="02"
              label="Skills"
              title="Skills behind the products"
              caption="Nine areas, one workflow: agents write the code, I own the architecture and the verification."
            />
            <Reveal>
              <SkillsInteractive />
            </Reveal>
          </div>
        </section>

        {/* ---------- evidence: supporting numbers ---------- */}
        <section className="section section-evidence" id="evidence">
          <div className="wrap">
            <SectionHead
              no="03"
              label="Evidence"
              title="Production numbers"
              caption="Supporting proof from the systems above, drawn on one shared 0–200 axis."
            />
            <Reveal>
              <Parallax speed={0.3}>
              <div className="chart-panel chart-panel-contour">
                <StatChart />
              </div>
              </Parallax>
            </Reveal>
          </div>
        </section>

        {/* ---------- about: brief profile and working method ---------- */}
        <section className="section section-about" id="about">
          <div className="wrap">
            <SectionHead
              no="04"
              label="About"
              title="Builder, verifier, operator"
              caption="Production systems, checked before release."
            />
            <div className="about-brief">
              <Reveal>
                <p className="about-copy">
                  I build and operate AI products end to end, from architecture and implementation
                  to tests, deployment, and iteration. My work focuses on production systems for
                  business operations, including APIs, automation, and AI features.
                </p>
                <p className="about-copy">
                  I direct AI coding agents and verify every release before it ships.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <ol className="process-compact" aria-label="How I work">
                  {PROCESS.map((step, i) => (
                    <li key={step.title}>
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.line}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section className="section section-contact" id="contact">
          <div className="wrap">
            <Reveal>
              <div className="contact-panel contact-panel-blueprint">
                <div className="panel-head">
                  <span>Correspondence</span>
                  <span>Remote, Indonesia (UTC+7)</span>
                </div>
                <h2 className="contact-title">Have a product to ship? Start with the outcome.</h2>
                <p className="contact-sub">
                  Have an MVP to ship, a workflow to automate, or AI features to add? Tell me the
                  outcome you need. I reply with a scoped plan, fixed milestones, and honest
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
          <span className="colophon">Jakarta, Indonesia</span>
          <CopyEmail />
        </div>
        <Parallax speed={0.45}>
        <div className="footer-wordmark" aria-hidden="true">
          <span>
            {/* REMOVED v15: red square footer mark replaced with a normal period. */}
            FAISAL<span className="footer-period">.</span>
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
