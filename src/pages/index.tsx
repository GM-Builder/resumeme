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
import { FaArrowUp, FaBars, FaEnvelope, FaGithub, FaTelegram, FaTimes } from 'react-icons/fa';
import HeroDashboard, { HeroAtmosphere } from '../components/HeroDashboard';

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
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: '0px 0px -32px 0px' }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Parallax({
  children,
  speed = 0.3,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const range = 40 * speed;
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

function LazyImg({
  src,
  alt = '',
  width,
  height,
  style,
  eager = false,
}: {
  src: string;
  alt?: string;
  width: number;
  height: number;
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
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={style}
      className={`lazy-img ${loaded ? 'loaded' : ''}`}
      onLoad={() => setLoaded(true)}
    />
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
    const duration = 1200;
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
  { figure: 186, suffix: '', label: 'API routes in BinaHub', note: 'BinaHub API, production', tone: 'red' },
  { figure: 107, suffix: '', label: 'Database migrations shipped', note: 'BinaHub schema history', tone: 'blue' },
  { figure: 60, suffix: '+', label: 'Automated tests guarding WUUS', note: 'WUUS CI test suite', tone: 'blue' },
  { figure: 18, suffix: '', label: 'EVM chains integrated', note: 'MultiChainGM shared layer', tone: 'blue' },
] as const;

const STAT_MAX = 200;
const TICKS = [0, 50, 100, 150, 200];

const PROJECTS: Array<{
  title: string;
  status: string;
  description: string;
  demoLink?: string;
  repoLink?: string;
}> = [
  {
    title: 'BinaHub',
    status: 'Live',
    description:
      'Business diagnosis & development platform built solo from zero and operated in production: 186-route API, 107 migrations, consultant portal, AI assessment workflows, and a 90-day client program.',
    demoLink: 'https://binahub.id',
    repoLink: 'https://github.com/binahubid',
  },
  {
    title: 'BinaHub AMS',
    status: 'Live',
    description:
      'Associate Management System for the BinaHub consultant network: professional profiles, capability scoring, assignment tracking, and self-evaluation in one platform.',
    demoLink: 'https://ams.binahub.id',
  },
  {
    title: 'Spiritual Leadership Journey (SLJ)',
    status: 'Live',
    description:
      'A 90-day guided transformation program platform (30/60/90-day stages) with trial onboarding and discovery-session booking.',
    demoLink: 'https://journey.binahub.id',
  },
  {
    title: 'WUUS',
    status: 'Live',
    description:
      'Full-stack web studio for Indonesian SMEs: Supabase backend with migrations and SQL tests, inquiry-to-email/cron pipeline, sales chat with admin panel, and 60+ automated tests.',
    demoLink: 'https://webuntukusaha.com',
    repoLink: 'https://github.com/faisalfarizi22/wuus',
  },
  {
    title: 'MultiChainGM (GannetX)',
    status: 'Live',
    description:
      'Multi-chain Web3 utility product iterated for a year: GM tracking across 18 EVM chains, token tooling, and an AI-assisted contract builder UI.',
    demoLink: 'https://multichain-gm.vercel.app',
    repoLink: 'https://github.com/faisalfarizi22/MultiChainGM',
  },
  {
    title: 'tiny-chess-4k',
    status: 'Bounty',
    description:
      "A 4 KB Python chess engine (PeSTO evaluation, PVS, null-move pruning, LMR) built by directing an AI coding agent for make.fun's 'strongest chess engine in 4 KB' bounty: $500 in USDC.",
    repoLink: 'https://github.com/GM-Builder/tiny-chess-4k',
  },
  {
    title: 'make.fun Getting Started',
    status: 'Guide',
    description:
      'Step-by-step guide to earning USDC bounties on make.fun with an AI coding agent, written from first-hand bounty experience.',
    repoLink: 'https://github.com/GM-Builder/makefun-getting-started',
  },
  {
    title: 'Veloprome',
    status: 'Live',
    description:
      'A prompt bank platform for collecting, organizing, and reusing high-value AI prompts across business, development, and automation workflows.',
    demoLink: 'https://veloprome.com',
    repoLink: 'https://github.com/faisalfarizi22/prompt-vault',
  },
  {
    title: 'AI Website Builder (Beta)',
    status: 'Beta',
    description:
      'AI website builder for WebUntukUsaha: generates a PRD and site code from a business brief, with a credit system, built to connect with Veloprome prompts.',
    demoLink: 'https://build.webuntukusaha.com',
  },
];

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

const PROCESS = [
  {
    title: 'Scope from the outcome',
    line: 'Diagnosis before code: the business result is defined first, then the smallest system that delivers it.',
  },
  {
    title: 'Direct the agents, verify the work',
    line: 'I own the architecture and direct AI coding agents through implementation. Then tests, CI gates, and security checks decide what ships.',
  },
  {
    title: 'Deploy, operate, iterate',
    line: 'Migrations and releases keep the system running after launch; production feedback becomes the next scoped milestone.',
  },
];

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
                className={`chart-bar ${s.tone}`}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: s.figure / STAT_MAX }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.0, delay: i * 0.12, ease: EASE }}
              />
              <motion.span
                className={`chart-mark ${s.tone}`}
                style={{ left: `${(s.figure / STAT_MAX) * 100}%` }}
                initial={reduce ? false : { scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.4, delay: 0.45 + i * 0.12, ease: EASE }}
                aria-hidden="true"
              />
              <motion.span
                className={`chart-note ${s.tone} ${s.figure / STAT_MAX > 0.68 ? 'flip' : ''}`}
                style={{ left: `${(s.figure / STAT_MAX) * 100}%` }}
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: 0.7 + i * 0.12, ease: EASE }}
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
        Scale: one shared axis, 0–200. Bars drawn to true values.
      </p>
    </div>
  );
}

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
              className={`exhibit-card ${d === 0 ? 'is-front' : ''}`}
              aria-hidden={d !== 0}
              animate={{
                x: `${d * 54}%`,
                scale: 1 - ad * 0.13,
                rotateY: d * -16,
                opacity: ad > 2 ? 0 : 1 - ad * 0.34,
                zIndex: 10 - ad,
              }}
              transition={reduce ? { duration: 0 } : { duration: 0.6, ease: EASE }}
              style={{
                pointerEvents: d === 0 ? 'auto' : 'none',
                visibility: ad > 2 ? 'hidden' : 'visible',
              }}
            >
              <div className="exhibit-visual" aria-hidden="true">
                <LazyImg
                  src={EXHIBIT_VISUALS[i].src}
                  width={1200}
                  height={750}
                  style={{ objectPosition: EXHIBIT_VISUALS[i].pos }}
                />
              </div>
              <div className="exhibit-strip">
                <span className="exhibit-no">
                  {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                </span>
                <span className="exhibit-status">{pr.status}</span>
              </div>
              <h3>{pr.title}</h3>
              <p>{pr.description}</p>
              <div className="exhibit-links">
                {pr.demoLink && (
                  <a
                    href={pr.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={d === 0 ? 0 : -1}
                  >
                    Live demo
                  </a>
                )}
                {pr.repoLink && (
                  <a
                    href={pr.repoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={d === 0 ? 0 : -1}
                  >
                    <FaGithub aria-hidden="true" /> Code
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
        <button
          type="button"
          className="carousel-arrow"
          aria-label="Previous project"
          onClick={() => goTo(index - 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5 L8 12 L15 19" fill="none" strokeWidth="1.8" />
          </svg>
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
        <button
          type="button"
          className="carousel-arrow"
          aria-label="Next project"
          onClick={() => goTo(index + 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5 L16 12 L9 19" fill="none" strokeWidth="1.8" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function CopyEmail() {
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
    <button type="button" className="copy-email" onClick={copy} aria-live="polite">
      {copied ? 'Email copied' : 'Copy email'}
    </button>
  );
}

const Home: React.FC = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  const [showTop, setShowTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const go = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <motion.div className="progress-line" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="paper-grain" aria-hidden="true" />

      <header className="topbar">
        <div className="wrap">
          <div className="topbar-inner">
            <a
              className="wordmark"
              href="#home"
              aria-label="Faisal Alfarizi, home"
              onClick={(e) => {
                e.preventDefault();
                go('home');
              }}
            >
              <span className="logo-fa">FA</span>
            </a>

            <nav className="topnav" aria-label="Sections">
              <a href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>
                Projects
              </a>
              <a href="#skills" onClick={(e) => { e.preventDefault(); go('skills'); }}>
                Skills
              </a>
              <a href="#evidence" onClick={(e) => { e.preventDefault(); go('evidence'); }}>
                Evidence
              </a>
              <a href="#about" onClick={(e) => { e.preventDefault(); go('about'); }}>
                About
              </a>
              <button
                type="button"
                className="btn btn-ink btn-small"
                onClick={() => go('contact')}
              >
                Get in touch
              </button>
              <button
                ref={menuBtnRef}
                type="button"
                className="mobile-menu-btn"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav"
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                {mobileMenuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
              </button>
            </nav>
          </div>

          {mobileMenuOpen && (
            <div id="mobile-nav" className="mobile-nav-drawer">
              <ul>
                <li>
                  <a href="#projects" onClick={(e) => { e.preventDefault(); go('projects'); }}>
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#skills" onClick={(e) => { e.preventDefault(); go('skills'); }}>
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#evidence" onClick={(e) => { e.preventDefault(); go('evidence'); }}>
                    Evidence
                  </a>
                </li>
                <li>
                  <a href="#about" onClick={(e) => { e.preventDefault(); go('about'); }}>
                    About
                  </a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </header>

      <main id="main-content">
        <section id="home" className="hero">
          <HeroAtmosphere />

          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-badge">
                <span className="hero-badge-dot" aria-hidden="true" />
                <span>AI-Native Product Builder</span>
                <span className="hero-badge-sep" aria-hidden="true" />
                <span className="hero-badge-loc">Jakarta, Indonesia</span>
              </p>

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
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
                      />
                    </svg>
                  </span>
                </span>
              </h1>

              <p className="hero-sub">
                Solo product builder with an AI-native workflow, turning ideas into
                production-ready systems: from product, code, to release.
              </p>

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

              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-ink"
                  onClick={() => go('projects')}
                >
                  See the projects <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  className="btn btn-paper"
                  onClick={() => go('contact')}
                >
                  Get in touch
                </button>
              </div>
            </div>

            <HeroDashboard />
          </div>
        </section>

        <section className="section" id="projects">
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

        <section className="section" id="skills">
          <div className="wrap">
            <SectionHead
              no="02"
              label="What I Build"
              title="Skills behind the products"
              caption="Nine areas, one workflow: agents write the code, I own the architecture and verification."
            />
            <Reveal>
              <div className="build-bento">
                <article className="build-card build-wide">
                  <img
                    src="/skills/ai-product.jpg"
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="build-text">
                    <h3>AI Product Building</h3>
                    <p>Model routing and agentic workflows wired into real products.</p>
                    <span>OpenRouter routing · Agentic architecture · AI assessment</span>
                  </div>
                </article>
                <article className="build-card build-narrow">
                  <img
                    src="/skills/mvp-web.jpg"
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="build-text">
                    <h3>MVP &amp; Web App</h3>
                    <p>Interfaces that stay fast and readable under real content.</p>
                    <span>React · Next.js · TypeScript · Tailwind CSS</span>
                  </div>
                </article>
                <article className="build-card build-narrow">
                  <img
                    src="/skills/automation.jpg"
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="build-text">
                    <h3>Workflow Automation</h3>
                    <p>Pipelines that remove manual work from operations.</p>
                    <span>Email pipelines · Reporting · Cron follow-up</span>
                  </div>
                </article>
                <article className="build-card build-wide">
                  <img
                    src="/skills/api-integration.jpg"
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="build-text">
                    <h3>API &amp; Integration</h3>
                    <p>APIs with auth, contracts, and room to grow.</p>
                    <span>Node.js · RESTful APIs · Webhook HMAC · Web3 integration</span>
                  </div>
                </article>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="evidence">
          <div className="wrap">
            <SectionHead
              no="03"
              label="Evidence"
              title="Production numbers"
              caption="Supporting proof from the systems above, drawn on one shared 0–200 axis."
            />
            <Reveal>
              <Parallax speed={0.25}>
                <div className="chart-panel">
                  <StatChart />
                </div>
              </Parallax>
            </Reveal>
          </div>
        </section>

        <section className="section" id="about">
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

        <section className="section" id="contact">
          <div className="wrap">
            <Reveal>
              <div className="contact-panel">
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
                    <span className="ledger-channel">
                      <FaEnvelope aria-hidden="true" /> Email
                    </span>
                    <span className="ledger-value">faisal.alfariziak@gmail.com</span>
                    <span className="ledger-status">Fastest reply</span>
                  </a>
                  <a
                    className="ledger-row"
                    href="https://github.com/faisalfarizi22"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="ledger-channel">
                      <FaGithub aria-hidden="true" /> GitHub
                    </span>
                    <span className="ledger-value">faisalfarizi22</span>
                    <span className="ledger-status">Main account</span>
                  </a>
                  <a
                    className="ledger-row"
                    href="https://github.com/GM-Builder"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="ledger-channel">
                      <FaGithub aria-hidden="true" /> GitHub
                    </span>
                    <span className="ledger-value">GM-Builder</span>
                    <span className="ledger-status">Agent lab</span>
                  </a>
                  <a
                    className="ledger-row"
                    href="https://t.me/beurchef"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="ledger-channel">
                      <FaTelegram aria-hidden="true" /> Telegram
                    </span>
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
          <span>Jakarta, Indonesia</span>
          <CopyEmail />
        </div>
        <Parallax speed={0.35}>
          <div className="footer-wordmark" aria-hidden="true">
            <span>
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
            transition={{ duration: 0.2, ease: EASE }}
          >
            <FaArrowUp aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

function SectionHead({
  no,
  label,
  title,
  caption,
}: {
  no: string;
  label: string;
  title: string;
  caption: string;
}) {
  return (
    <div className="sec-head">
      <Reveal>
        <div className="sec-kicker">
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

export default Home;
