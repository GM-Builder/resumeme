import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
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
  FaBriefcase,
  FaDatabase,
  FaEnvelope,
  FaGithub,
  FaRobot,
  FaRocket,
  FaServer,
  FaShieldHalved,
  FaTelegram,
  FaWandMagicSparkles,
} from 'react-icons/fa6';
import {
  SiDocker,
  SiEthereum,
  SiGraphql,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
} from 'react-icons/si';

const PHOTOS = ['/profile/Profile (2).jpeg', '/profile/Profile (6).jpeg'];

const EASE = [0.22, 1, 0.36, 1] as const;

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
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.56, delay, ease: EASE }}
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
    const duration = 1100;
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

const STATS = [
  { figure: 186, suffix: '', label: 'API routes in the BinaHub platform', color: 'var(--coral)' },
  { figure: 107, suffix: '', label: 'Database migrations shipped', color: 'var(--teal)' },
  { figure: 60, suffix: '+', label: 'Automated tests guarding WUUS', color: 'var(--violet)' },
  { figure: 18, suffix: '', label: 'EVM chains integrated in MultiChainGM', color: 'var(--amber)' },
];

const STACK = [
  'Next.js',
  'React',
  'TypeScript',
  'Supabase',
  'PostgreSQL',
  'Node.js',
  'AI agents',
  'Codex',
  'Tailwind CSS',
  'Resend',
  'Vercel',
  'Docker',
  'Ethers.js',
  'GraphQL',
  'MongoDB',
  'GitHub Actions',
];

const SKILLS: Array<{
  icon: React.ReactNode;
  title: string;
  color: string;
  soft: string;
  items: string[];
}> = [
  {
    icon: <FaRobot />,
    title: 'AI Engine & Integration',
    color: 'var(--coral)',
    soft: 'var(--coral-soft)',
    items: [
      'OpenRouter / 9Router model routing',
      'Custom agentic architecture',
      'Agentic sales workflows with Openclaw',
      'AI assessment and proposal generation',
    ],
  },
  {
    icon: <SiReact />,
    title: 'Frontend Development',
    color: 'var(--blue)',
    soft: 'var(--blue-soft)',
    items: ['React', 'Next.js', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    icon: <SiNodedotjs />,
    title: 'Backend & API',
    color: 'var(--green)',
    soft: 'var(--green-soft)',
    items: ['Node.js', 'Authentication', 'API integration', 'RESTful APIs'],
  },
  {
    icon: <FaWandMagicSparkles />,
    title: 'Automation Stack',
    color: 'var(--amber)',
    soft: 'var(--amber-soft)',
    items: [
      'Resend for emails and reporting',
      'Automated business reporting workflows',
      'Composio integration roadmap',
      'AI lead generation roadmap',
    ],
  },
  {
    icon: <FaShieldHalved />,
    title: 'Security & Best Practices',
    color: 'var(--teal)',
    soft: 'var(--teal-soft)',
    items: [
      'Webhook signature verification (HMAC)',
      'Strict CSP / HSTS headers',
      'Automated tests & CI quality gates',
    ],
  },
  {
    icon: <SiEthereum />,
    title: 'Web3 Integration (Frontend)',
    color: 'var(--violet)',
    soft: 'var(--violet-soft)',
    items: ['Ethers.js', 'web3.js', 'Thirdweb SDK', 'EVM wallet & contract integration'],
  },
  {
    icon: <SiGraphql />,
    title: 'Graph Protocol & Subgraph',
    color: 'var(--pink)',
    soft: 'var(--pink-soft)',
    items: ['Subgraph', 'GraphQL', 'Data indexing'],
  },
  {
    icon: <SiMongodb />,
    title: 'NoSQL Databases',
    color: 'var(--green)',
    soft: 'var(--green-soft)',
    items: ['MongoDB', 'Mongoose', 'Atlas'],
  },
  {
    icon: <SiDocker />,
    title: 'Infrastructure & DevOps',
    color: 'var(--blue)',
    soft: 'var(--blue-soft)',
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
  accent: string;
  soft: string;
}> = [
  {
    title: 'BinaHub',
    status: 'Live',
    description:
      'Business diagnosis & development platform built solo from zero and operated in production: 186-route API, 107 migrations, consultant portal, AI assessment workflows, and a 90-day client program.',
    demoLink: 'https://binahub.id',
    repoLink: 'https://github.com/binahubid',
    tags: ['Live product', 'AI platform', 'Full-stack'],
    accent: 'var(--coral)',
    soft: 'var(--coral-soft)',
  },
  {
    title: 'WUUS',
    status: 'Live',
    description:
      'Full-stack web studio for Indonesian SMEs: Supabase backend with migrations and SQL tests, inquiry-to-email/cron pipeline, sales chat with admin panel, and ~60 automated tests.',
    demoLink: 'https://webuntukusaha.com',
    repoLink: 'https://github.com/faisalfarizi22/wuus',
    tags: ['Live product', 'Full-stack', 'Automation'],
    accent: 'var(--teal)',
    soft: 'var(--teal-soft)',
  },
  {
    title: 'MultiChainGM (GannetX)',
    status: 'Live',
    description:
      'Multi-chain Web3 utility product iterated for a year: GM tracking across 18 EVM chains, token tooling, and an AI-assisted contract builder UI. Frontend and integration layer.',
    demoLink: 'https://multichain-gm.vercel.app',
    repoLink: 'https://github.com/faisalfarizi22/MultiChainGM',
    tags: ['Web3 frontend', 'Live demo', 'Integration'],
    accent: 'var(--violet)',
    soft: 'var(--violet-soft)',
  },
  {
    title: 'tiny-chess-4k',
    status: 'Bounty',
    description:
      "A 4 KB Python chess engine (PeSTO evaluation, PVS, null-move pruning, LMR) built by directing an AI coding agent for make.fun's 'strongest chess engine in 4 KB' bounty — $500 in USDC.",
    repoLink: 'https://github.com/GM-Builder/tiny-chess-4k',
    tags: ['AI agent', 'Python', 'USDC bounty'],
    accent: 'var(--amber)',
    soft: 'var(--amber-soft)',
  },
  {
    title: 'make.fun Getting Started',
    status: 'Guide',
    description:
      'Step-by-step guide to earning USDC bounties on make.fun with an AI coding agent — written from first-hand bounty experience.',
    repoLink: 'https://github.com/GM-Builder/makefun-getting-started',
    tags: ['Guide', 'AI agents', 'Bounties'],
    accent: 'var(--blue)',
    soft: 'var(--blue-soft)',
  },
  {
    title: 'Veloprome',
    status: 'Live',
    description:
      'A prompt bank platform for collecting, organizing, and reusing high-value AI prompts across business, development, and automation workflows.',
    demoLink: 'https://veloprome.com',
    repoLink: 'https://github.com/faisalfarizi22/prompt-vault',
    tags: ['Prompt bank', 'AI workflow', 'Live product'],
    accent: 'var(--pink)',
    soft: 'var(--pink-soft)',
  },
  {
    title: 'AI Website Builder (Beta)',
    status: 'Beta',
    description:
      'AI website builder for WebUntukUsaha: generates a PRD and site code from a business brief, with a credit system — built to connect with Veloprome prompts.',
    demoLink: 'https://build.webuntukusaha.com',
    tags: ['Beta', 'AI builder', 'Integration'],
    accent: 'var(--green)',
    soft: 'var(--green-soft)',
  },
  {
    title: 'buhanib — BinaHub Staging',
    status: 'Staging',
    description:
      'Staging environment for the BinaHub public website: bilingual Next.js site with program catalog and recommendation funnel, CI quality gates, and semver releases (v0.2.47).',
    repoLink: 'https://github.com/faisalfarizi22/buhanib',
    tags: ['Staging', 'CI/CD', 'Next.js'],
    accent: 'var(--teal)',
    soft: 'var(--teal-soft)',
  },
];

const PATH = [
  { year: '2021', what: 'Free bootcamp', note: 'One-month full-stack training, first static sites', step: '#f5a524' },
  { year: '2024', what: 'Self-taught Next.js', note: 'TypeScript and full Web3 dApp frontends', step: '#38bdf8' },
  { year: '2025', what: 'AI-assisted coding', note: 'One product iterated for a full year', step: '#a78bfa' },
  { year: 'Now', what: 'AI-directed, human-verified', note: 'BinaHub in production, tests and CI gates', step: '#34d399' },
];

const WHY = [
  {
    icon: <FaRocket />,
    title: 'Ships Complete Products Solo',
    description:
      'I built BinaHub from zero alone and run it in production — API, database, portals, and automation included. You get a finished, working product, not a prototype that needs rescuing.',
    accent: 'var(--coral)',
    soft: 'var(--coral-soft)',
  },
  {
    icon: <FaRobot />,
    title: 'AI-Directed, Human-Verified',
    description:
      'AI agents write the code; I own the architecture, the verification, and the outcome — automated tests, CI gates, webhook security, and honest status reporting on every delivery.',
    accent: 'var(--teal)',
    soft: 'var(--teal-soft)',
  },
  {
    icon: <FaBriefcase />,
    title: 'Business Automation Focus',
    description:
      'From AI assessment and report generation to sales-chat and proposal automation, I build systems that remove manual work from real business workflows — the same systems running inside BinaHub today.',
    accent: 'var(--violet)',
    soft: 'var(--violet-soft)',
  },
];

const Home: React.FC = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(
      () => setPhotoIndex((i) => (i === PHOTOS.length - 1 ? 0 : i + 1)),
      6000,
    );
    return () => clearInterval(id);
  }, [reduce]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });

  const heroIn = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: EASE },
  });

  return (
    <>
      <motion.div className="progress-bar" style={{ scaleX: progress }} aria-hidden="true" />

      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="wordmark" href="#home" onClick={(e) => { e.preventDefault(); go('home'); }}>
            Faisal Alfarizi<span className="dot">.</span>
          </a>
          <nav className="topnav" aria-label="Sections">
            <a href="#skills" onClick={(e) => { e.preventDefault(); go('skills'); }}>Skills</a>
            <a href="#experience" onClick={(e) => { e.preventDefault(); go('experience'); }}>Experience</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>Projects</a>
            <a href="#why-me" onClick={(e) => { e.preventDefault(); go('why-me'); }}>Why me</a>
            <button type="button" className="btn btn-ink btn-small" onClick={() => go('contact')}>
              Get in touch
            </button>
          </nav>
        </div>
      </header>

      <main id="home">
        {/* ---------- hero ---------- */}
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <motion.span className="availability" {...heroIn(0)}>
                  <span className="status-dot" aria-hidden="true" />
                  Remote · Open for contract &amp; freelance
                </motion.span>

                <motion.h1 {...heroIn(0.08)}>
                  I build working <span className="accent-word">AI products</span>, end to end.
                </motion.h1>

                <motion.p className="hero-role" {...heroIn(0.16)}>
                  Faisal Alfarizi — AI-Native Product Builder
                </motion.p>

                <motion.p className="hero-lede" {...heroIn(0.24)}>
                  I direct AI coding agents to ship complete web and AI products — architecture,
                  backend, frontend, automation, and deployment — and I verify everything that
                  ships. My flagship proof is{' '}
                  <strong>BinaHub, a business platform I built solo from zero</strong> and operate
                  in production today.
                </motion.p>

                <motion.div className="hero-actions" {...heroIn(0.32)}>
                  <button type="button" className="btn btn-ink" onClick={() => go('projects')}>
                    View projects
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={() => go('contact')}>
                    Get in touch
                  </button>
                </motion.div>

                <motion.div className="hero-socials" {...heroIn(0.4)}>
                  <a className="icon-link" href="mailto:faisal.alfariziak@gmail.com" aria-label="Email">
                    <FaEnvelope />
                  </a>
                  <a
                    className="icon-link"
                    href="https://github.com/faisalfarizi22"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub — faisalfarizi22"
                  >
                    <FaGithub />
                  </a>
                  <a
                    className="icon-link"
                    href="https://github.com/GM-Builder"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub — GM-Builder"
                  >
                    <FaGithub />
                  </a>
                  <a
                    className="icon-link"
                    href="https://t.me/beurchef"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Telegram"
                  >
                    <FaTelegram />
                  </a>
                </motion.div>
              </div>

              <motion.div
                className="photo-stage"
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
              >
                <div className="photo-block-b" aria-hidden="true" />
                <div className="photo-block-a" aria-hidden="true" />
                <div className="photo-card">
                  <AnimatePresence mode="sync">
                    <motion.div
                      key={PHOTOS[photoIndex]}
                      initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE }}
                      style={{ position: 'absolute', inset: 0 }}
                    >
                      <Image
                        src={PHOTOS[photoIndex]}
                        alt="Portrait of Faisal Alfarizi"
                        fill
                        sizes="(max-width: 1024px) 90vw, 460px"
                        priority={photoIndex === 0}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="photo-caption">
                  <span>Tasikmalaya, Indonesia</span>
                  <span className="ship">shipping since 2021</span>
                </div>
              </motion.div>
            </div>

            <div className="stats">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.07}>
                  <div className="stat">
                    <div className="figure" style={{ color: s.color }}>
                      <CountUp to={s.figure} suffix={s.suffix} />
                    </div>
                    <div className="label">{s.label}</div>
                    <motion.div
                      className="bar"
                      style={{ background: s.color }}
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease: EASE }}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[...STACK, ...STACK].map((name, i) => (
                <span className="marquee-item" key={`${name}-${i}`}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- skills ---------- */}
        <section className="section" id="skills">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <span className="section-index">01</span>
                <div>
                  <h2>Technical skills</h2>
                  <p>The stack behind the products below — chosen for shipping, verified in production.</p>
                </div>
              </div>
            </Reveal>
            <div className="skill-grid">
              {SKILLS.map((s, i) => (
                <Reveal key={s.title} delay={(i % 3) * 0.06}>
                  <article className="skill-card">
                    <div className="skill-top">
                      <span className="skill-glyph" style={{ background: s.soft, color: s.color }}>
                        {s.icon}
                      </span>
                      <h3>{s.title}</h3>
                    </div>
                    <div className="chip-row">
                      {s.items.map((item) => (
                        <span className="chip" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- experience ---------- */}
        <section className="section" id="experience">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <span className="section-index">02</span>
                <div>
                  <h2>Experience</h2>
                  <p>Real products at every stage — from a free bootcamp to a platform in production.</p>
                </div>
              </div>
            </Reveal>
            <div className="timeline">
              <Reveal>
                <article className="exp-card">
                  <div className="exp-meta">
                    <span className="period">2024 — Present</span>
                    <h3>AI-Native Product Builder — BinaHub &amp; Independent Products</h3>
                    <p>
                      Building and operating complete web and AI products solo, directing AI coding
                      agents end to end: architecture, implementation, verification, and deployment.
                    </p>
                  </div>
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
              <Reveal>
                <article className="exp-card">
                  <div className="exp-meta">
                    <span className="period">2021 — Present</span>
                    <h3>Self-Taught Path — Bootcamp to AI-Directed Development</h3>
                    <p>
                      No formal IT background. Started with a free one-month full-stack bootcamp in
                      2021, taught myself HTML and Next.js from YouTube, then moved through
                      AI-assisted coding to a full AI-directed workflow — shipping a real product at
                      every stage.
                    </p>
                  </div>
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

        {/* ---------- projects ---------- */}
        <section className="section" id="projects">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <span className="section-index">03</span>
                <div>
                  <h2>Portfolio highlights</h2>
                  <p>Eight shipped products. Every demo link below is live and clickable.</p>
                </div>
              </div>
            </Reveal>
            <div className="project-grid">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.title} delay={(i % 3) * 0.06}>
                  <article
                    className="project-card"
                    style={{ '--accent': p.accent, '--accent-soft': p.soft } as React.CSSProperties}
                  >
                    <div className="project-top">
                      <span className="project-index">{String(i + 1).padStart(2, '0')}</span>
                      <span className="project-status">{p.status}</span>
                    </div>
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
                          Live demo <FaArrowUpRightFromSquare />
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

        {/* ---------- philosophy ---------- */}
        <section className="section" id="philosophy">
          <div className="wrap">
            <Reveal>
              <div className="philosophy">
                <span className="section-index">04</span>
                <h2 style={{ marginTop: 8 }}>My learning philosophy &amp; drive</h2>
                <p>
                  My path was{' '}
                  <strong>
                    bootcamp (2021) → self-taught HTML and Next.js → AI-assisted coding → full
                    AI-directed development
                  </strong>
                  . I learn by shipping: every stage produced a real product, from static sites to
                  Web3 dApps to the BinaHub platform I now operate in production. I direct AI
                  agents to build, and I verify what they produce — tests, CI gates, security
                  checks — before anything reaches users.
                </p>
                <div className="path-steps">
                  {PATH.map((s, i) => (
                    <motion.div
                      className="path-step"
                      key={s.year}
                      style={{ '--step': s.step } as React.CSSProperties}
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
                    >
                      <div className="year">{s.year}</div>
                      <div className="what">{s.what}</div>
                      <div className="note">{s.note}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- why me ---------- */}
        <section className="section" id="why-me">
          <div className="wrap">
            <Reveal>
              <div className="section-head">
                <span className="section-index">05</span>
                <div>
                  <h2>What I bring to your project</h2>
                </div>
              </div>
            </Reveal>
            <div className="why-grid">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.07}>
                  <article
                    className="why-card"
                    style={{ '--accent': w.accent, '--soft': w.soft } as React.CSSProperties}
                  >
                    <span className="why-glyph">{w.icon}</span>
                    <h3>{w.title}</h3>
                    <p>{w.description}</p>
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
              <div className="contact-panel">
                <span className="section-index">06</span>
                <h2 style={{ marginTop: 8 }}>Let&apos;s build your product together</h2>
                <p>
                  Have an MVP to ship, a workflow to automate, or AI features to add? Tell me the
                  outcome you need — I reply with a scoped plan, fixed milestones, and honest
                  timelines.
                </p>
                <div className="contact-actions">
                  <a className="btn btn-ink" href="mailto:faisal.alfariziak@gmail.com">
                    <FaEnvelope /> Email me
                  </a>
                  <a
                    className="btn btn-ghost"
                    href="https://github.com/faisalfarizi22"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub /> GitHub — faisalfarizi22
                  </a>
                  <a
                    className="btn btn-ghost"
                    href="https://github.com/GM-Builder"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub /> GitHub — GM-Builder
                  </a>
                  <a
                    className="btn btn-ghost"
                    href="https://t.me/beurchef"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaTelegram /> Telegram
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
          <span className="mono">built with Next.js · verified in production</span>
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
