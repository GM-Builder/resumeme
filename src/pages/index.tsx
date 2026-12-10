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
  FaBriefcase,
  FaEnvelope,
  FaGithub,
  FaRobot,
  FaRocket,
  FaShieldHalved,
  FaTelegram,
  FaWandMagicSparkles,
} from 'react-icons/fa6';
import {
  SiDocker,
  SiEthereum,
  SiGraphql,
  SiMongodb,
  SiNodedotjs,
  SiReact,
} from 'react-icons/si';

const EASE = [0.22, 1, 0.36, 1] as const;

/* Keynote reveal: each line resolves from blur, like a slide coming into focus. */
function LineReveal({
  children,
  delay = 0,
  className,
  as = 'span',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'span' | 'div';
}) {
  const reduce = useReducedMotion();
  const Tag = as === 'div' ? motion.div : motion.span;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28, filter: 'blur(14px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/* Calm fade-up for body blocks. */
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
      initial={reduce ? false : { opacity: 0, y: 24 }}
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
      {suffix && <span className="suffix">{suffix}</span>}
    </span>
  );
}

const STATS = [
  { figure: 186, suffix: '', label: 'API routes in the BinaHub platform' },
  { figure: 107, suffix: '', label: 'Database migrations shipped' },
  { figure: 60, suffix: '+', label: 'Automated tests guarding WUUS' },
  { figure: 18, suffix: '', label: 'EVM chains integrated in MultiChainGM' },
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
  items: string[];
}> = [
  {
    icon: <FaRobot />,
    title: 'AI Engine & Integration',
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
    items: ['React', 'Next.js', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    icon: <SiNodedotjs />,
    title: 'Backend & API',
    items: ['Node.js', 'Authentication', 'API integration', 'RESTful APIs'],
  },
  {
    icon: <FaWandMagicSparkles />,
    title: 'Automation Stack',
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
    items: [
      'Webhook signature verification (HMAC)',
      'Strict CSP / HSTS headers',
      'Automated tests & CI quality gates',
    ],
  },
  {
    icon: <SiEthereum />,
    title: 'Web3 Integration (Frontend)',
    items: ['Ethers.js', 'web3.js', 'Thirdweb SDK', 'EVM wallet & contract integration'],
  },
  {
    icon: <SiGraphql />,
    title: 'Graph Protocol & Subgraph',
    items: ['Subgraph', 'GraphQL', 'Data indexing'],
  },
  {
    icon: <SiMongodb />,
    title: 'NoSQL Databases',
    items: ['MongoDB', 'Mongoose', 'Atlas'],
  },
  {
    icon: <SiDocker />,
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
}> = [
  {
    title: 'BinaHub',
    status: 'Live',
    description:
      'Business diagnosis & development platform built solo from zero and operated in production: 186-route API, 107 migrations, consultant portal, AI assessment workflows, and a 90-day client program.',
    demoLink: 'https://binahub.id',
    repoLink: 'https://github.com/binahubid',
    tags: ['Live product', 'AI platform', 'Full-stack'],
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

const PATH = [
  { year: '2021', what: 'Free bootcamp', note: 'One-month full-stack training, first static sites' },
  { year: '2024', what: 'Self-taught Next.js', note: 'TypeScript and full Web3 dApp frontends' },
  { year: '2025', what: 'AI-assisted coding', note: 'One product iterated for a full year' },
  { year: 'Now', what: 'AI-directed, human-verified', note: 'BinaHub in production, tests and CI gates' },
];

const WHY = [
  {
    icon: <FaRocket />,
    title: 'Ships Complete Products Solo',
    description:
      'I built BinaHub from zero alone and run it in production — API, database, portals, and automation included. You get a finished, working product, not a prototype that needs rescuing.',
  },
  {
    icon: <FaRobot />,
    title: 'AI-Directed, Human-Verified',
    description:
      'AI agents write the code; I own the architecture, the verification, and the outcome — automated tests, CI gates, webhook security, and honest status reporting on every delivery.',
  },
  {
    icon: <FaBriefcase />,
    title: 'Business Automation Focus',
    description:
      'From AI assessment and report generation to sales-chat and proposal automation, I build systems that remove manual work from real business workflows — the same systems running inside BinaHub today.',
  },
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
  const heroScale = useTransform(heroProgress, [0, 1], [1, reduce ? 1 : 0.94]);
  const heroOpacity = useTransform(heroProgress, [0, 0.85], [1, reduce ? 1 : 0.25]);
  const heroY = useTransform(heroProgress, [0, 1], [0, reduce ? 0 : 60]);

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
          <a className="wordmark" href="#home" onClick={(e) => { e.preventDefault(); go('home'); }}>
            Faisal Alfarizi
          </a>
          <nav className="topnav" aria-label="Sections">
            <a href="#skills" onClick={(e) => { e.preventDefault(); go('skills'); }}>Skills</a>
            <a href="#experience" onClick={(e) => { e.preventDefault(); go('experience'); }}>Experience</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>Projects</a>
            <a href="#why-me" onClick={(e) => { e.preventDefault(); go('why-me'); }}>Why me</a>
            <button type="button" className="btn btn-accent btn-small" onClick={() => go('contact')}>
              Get in touch
            </button>
          </nav>
        </div>
      </header>

      <main id="home">
        {/* ---------- hero: the keynote slide ---------- */}
        <section className="hero" ref={heroRef}>
          <div className="hero-ambient" aria-hidden="true" />
          <motion.div
            className="wrap hero-inner"
            style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          >
            <LineReveal as="div" className="hero-kicker" delay={0}>
              Faisal Alfarizi — AI-Native Product Builder
            </LineReveal>

            <h1 className="hero-title">
              <LineReveal className="hero-line" delay={0.12}>I build working</LineReveal>
              <LineReveal className="hero-line accent" delay={0.24}>AI products.</LineReveal>
              <LineReveal className="hero-line" delay={0.36}>End to end.</LineReveal>
            </h1>

            <LineReveal as="div" className="hero-sub" delay={0.5}>
              <p>
                I direct AI coding agents to ship complete web and AI products — architecture,
                backend, frontend, automation, deployment — and I verify everything that ships.
                My flagship proof is <strong>BinaHub</strong>, a business platform I built solo
                from zero and operate in production today.
              </p>
            </LineReveal>

            <LineReveal as="div" className="hero-actions" delay={0.62}>
              <button type="button" className="btn btn-accent" onClick={() => go('projects')}>
                View projects
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => go('contact')}>
                Get in touch
              </button>
            </LineReveal>

            <LineReveal as="div" className="hero-meta" delay={0.74}>
              <span className="avail">
                <span className="status-dot" aria-hidden="true" />
                Remote — open for contract &amp; freelance
              </span>
              <span className="hero-socials">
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
              </span>
            </LineReveal>
          </motion.div>
        </section>

        {/* ---------- stats: keynote numbers ---------- */}
        <section className="stats-section" aria-label="Key numbers">
          <div className="wrap">
            <div className="stats">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.1}>
                  <div className="stat">
                    <div className="figure">
                      <CountUp to={s.figure} suffix={s.suffix} />
                    </div>
                    <div className="label">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.15}>
              <p className="stack-line">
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

        {/* ---------- skills ---------- */}
        <section className="section" id="skills">
          <div className="wrap">
            <div className="section-head">
              <LineReveal as="div" className="section-kicker">Technical skills</LineReveal>
              <LineReveal as="div" delay={0.1}>
                <h2>The stack behind the products.</h2>
              </LineReveal>
              <Reveal delay={0.15}>
                <p className="section-sub">Chosen for shipping. Verified in production.</p>
              </Reveal>
            </div>
            <div className="skill-list">
              {SKILLS.map((s, i) => (
                <Reveal key={s.title} delay={Math.min(i, 4) * 0.05}>
                  <article className="skill-row">
                    <span className="skill-num">{String(i + 1).padStart(2, '0')}</span>
                    <h3>
                      <span className="skill-icon">{s.icon}</span>
                      {s.title}
                    </h3>
                    <p className="skill-items">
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
            <div className="section-head">
              <LineReveal as="div" className="section-kicker">Experience</LineReveal>
              <LineReveal as="div" delay={0.1}>
                <h2>Real products at every stage.</h2>
              </LineReveal>
              <Reveal delay={0.15}>
                <p className="section-sub">From a free bootcamp to a platform in production.</p>
              </Reveal>
            </div>
            <div className="exp-grid">
              <Reveal>
                <article className="exp-card">
                  <span className="period">2024 — Present</span>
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
                  <span className="period">2021 — Present</span>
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

        {/* ---------- projects ---------- */}
        <section className="section" id="projects">
          <div className="wrap">
            <div className="section-head">
              <LineReveal as="div" className="section-kicker">Portfolio highlights</LineReveal>
              <LineReveal as="div" delay={0.1}>
                <h2>Eight shipped products.</h2>
              </LineReveal>
              <Reveal delay={0.15}>
                <p className="section-sub">Every demo link below is live and clickable.</p>
              </Reveal>
            </div>
            <div className="project-grid">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.title} delay={(i % 2) * 0.08}>
                  <article className="project-card">
                    <span className="project-ghost" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="project-top">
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

        {/* ---------- philosophy ---------- */}
        <section className="section" id="philosophy">
          <div className="wrap">
            <div className="philosophy">
              <LineReveal as="div" className="section-kicker center">Learning philosophy</LineReveal>
              <LineReveal as="div" delay={0.1}>
                <p className="pull">
                  “I learn by shipping: every stage produced a real product, from static sites to
                  Web3 dApps to the platform I now operate in production.”
                </p>
              </LineReveal>
              <Reveal delay={0.2}>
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
              <div className="path-steps">
                {PATH.map((s, i) => (
                  <motion.div
                    className="path-step"
                    key={s.year}
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.65, delay: i * 0.14, ease: EASE }}
                  >
                    <span className="step-dot" aria-hidden="true" />
                    <div className="year">{s.year}</div>
                    <div className="what">{s.what}</div>
                    <div className="note">{s.note}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- why me ---------- */}
        <section className="section" id="why-me">
          <div className="wrap">
            <div className="section-head">
              <LineReveal as="div" className="section-kicker">Why me</LineReveal>
              <LineReveal as="div" delay={0.1}>
                <h2>What I bring to your project.</h2>
              </LineReveal>
            </div>
            <div className="why-grid">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.08}>
                  <article className="why-card">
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
        <section className="section contact-section" id="contact">
          <div className="contact-ambient" aria-hidden="true" />
          <div className="wrap">
            <div className="contact-panel">
              <LineReveal as="div" className="section-kicker center">Get in touch</LineReveal>
              <LineReveal as="div" delay={0.1}>
                <h2 className="contact-title">Let&apos;s build your product together.</h2>
              </LineReveal>
              <Reveal delay={0.2}>
                <p className="contact-sub">
                  Have an MVP to ship, a workflow to automate, or AI features to add? Tell me the
                  outcome you need — I reply with a scoped plan, fixed milestones, and honest
                  timelines.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="contact-actions">
                  <a className="btn btn-accent" href="mailto:faisal.alfariziak@gmail.com">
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
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>Faisal Alfarizi — AI-Native Product Builder</span>
          <span className="colophon">Tasikmalaya, Indonesia · Shipping since 2021</span>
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
