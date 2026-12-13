import React, { useState, useEffect } from 'react';
import {
  FaGithub,
  FaHardHat,
  FaEnvelope,
  FaCode,
  FaBookOpen,
  FaLaptopCode,
  FaUserShield,
  FaPlug,
  FaDatabase,
  FaServer,
  FaCloud,
  FaGasPump,
  FaShieldAlt,
  FaLock,
  FaChevronDown,
  FaTelegram,
  FaRobot,
  FaRoute,
  FaEnvelopeOpenText,
} from 'react-icons/fa';
import {
  SiEthereum,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiMongodb,
  SiDocker,
  SiSolidity,
  SiGraphql,
  SiEthers,
  SiWeb3Dotjs,
  SiThirdweb,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiNodedotjs,
} from 'react-icons/si';
import SkillCard from '../components/SkillCard';
import ExperienceCard from '../components/ExperienceCard';
import ProjectCard from '../components/ProjectCard';
import WhyMeCard from '../components/WhymeCard';
import TechStackVisualization from '../components/TechStackVisualization';
import CodeSnippetsButton from '../components/CodeSnippetsButton';
import HeroPortraitScene from '../components/HeroPortraitScene';

const HardhatIcon: React.FC = () => (
  <span className="relative inline-flex items-center justify-center w-5 h-5 text-[color:var(--accent-ink)]">
    <FaHardHat className="w-4 h-4" aria-hidden="true" />
    <SiEthereum className="w-2.5 h-2.5 absolute -bottom-0.5 -right-0.5 text-[color:var(--fg-primary)]" aria-hidden="true" />
  </span>
);

const Home: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (!element) return;
    const navbar = document.querySelector('nav');
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    const offsetPosition = element.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
    window.scrollTo({
      top: Math.max(0, offsetPosition),
      behavior: 'smooth',
    });
  };

  return (
    <div className="overflow-x-hidden">
      <div className="grid-bg" aria-hidden="true" />

      <div id="home" className="relative z-10">
        <header className="pt-8 pb-6 md:pt-12 md:pb-8">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.06] text-[color:var(--fg-primary)]">
                  Faisal Alfarizi
                </h1>
                <p className="text-lg md:text-xl mt-3 text-[color:var(--fg-secondary)] font-normal max-w-[58ch]">
                  AI-Native Product Builder — Web &amp; AI Products, End to End
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-[color:var(--fg-muted)] font-mono">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    Remote
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Open for Contract &amp; Freelance</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="mailto:faisal.alfariziak@gmail.com"
                  aria-label="Email Faisal Alfarizi"
                  className="social-icon-link"
                >
                  <FaEnvelope className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/faisalfarizi22"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile faisalfarizi22"
                  className="social-icon-link"
                >
                  <FaGithub className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://t.me/beurchef"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram @beurchef"
                  className="social-icon-link"
                >
                  <FaTelegram className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </header>

        <section className="pb-16 pt-2 relative" aria-label="Introduction">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="surface-panel p-6 sm:p-8 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                <div className="lg:col-span-2 flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold tracking-tight text-[color:var(--fg-primary)] mb-5 flex items-center gap-3">
                      <span className="section-icon" aria-hidden="true">
                        <FaRobot />
                      </span>
                      <span>Building Working Web &amp; AI Products, End to End</span>
                    </h2>
                    <p className="text-[color:var(--fg-secondary)] leading-relaxed mb-4 max-w-[64ch]">
                      I am an <span className="text-highlight font-semibold">AI-native product builder</span> who ships complete web and AI products end to end: product design, full-stack development, AI features, deployment, and iteration. My path is honest and self-taught — a one-month full-stack bootcamp in 2021, then HTML and Next.js from YouTube, then AI-assisted development, and today a full AI-directed workflow where I design, direct, review, and verify everything that ships.
                    </p>
                    <p className="text-[color:var(--fg-secondary)] leading-relaxed mb-6 max-w-[64ch]">
                      My strongest proof is BinaHub, a business-diagnosis and development platform I built from zero and operate today — a 186-route API, consultant portal, and 90-day growth program — alongside WUUS, a full-stack studio platform for small businesses, and earlier Web3 products such as GannetX.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="btn-primary"
                    >
                      Get in Touch
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('projects')}
                      className="btn-secondary"
                    >
                      View Projects
                    </button>
                  </div>
                </div>

                <div className="w-full max-w-sm mx-auto lg:max-w-none">
                  <HeroPortraitScene />
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-8">
              <button
                type="button"
                onClick={() => scrollToSection('skills')}
                aria-label="Scroll to Technical Skills"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[color:var(--fg-muted)] hover:text-[color:var(--accent-ink)] hover:bg-[color:var(--bg-surface)] transition-colors"
              >
                <FaChevronDown className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="section-header">
              <div className="section-icon" aria-hidden="true">
                <FaLaptopCode />
              </div>
              <h2 className="section-title">Technical Skills</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkillCard
                icon={<FaRobot />}
                title="AI Engine & Integration"
                skills={[
                  <span key="llm-routing" className="flex items-center gap-2">
                    <FaRoute className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>OpenRouter / 9Router model routing</span>
                  </span>,
                  <span key="agent-framework" className="flex items-center gap-2">
                    <FaRobot className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Custom Agentic Architecture</span>
                  </span>,
                  <span key="sales-workflow" className="flex items-center gap-2">
                    <FaPlug className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Agentic sales workflows with Openclaw</span>
                  </span>,
                  <span key="proposal" className="flex items-center gap-2">
                    <FaCode className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>AI assessment and proposal generation</span>
                  </span>,
                ]}
              />

              <SkillCard
                icon={<SiReact />}
                title="Frontend Development"
                skills={[
                  <span key="react" className="flex items-center gap-2">
                    <SiReact className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>React</span>
                  </span>,
                  <span key="next" className="flex items-center gap-2">
                    <SiNextdotjs className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Next.js</span>
                  </span>,
                  <span key="typescript" className="flex items-center gap-2">
                    <SiTypescript className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>TypeScript</span>
                  </span>,
                  <span key="tailwind" className="flex items-center gap-2">
                    <SiTailwindcss className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Tailwind CSS</span>
                  </span>,
                  <span key="html" className="flex items-center gap-2">
                    <SiHtml5 className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>HTML5 &amp; Semantic Markup</span>
                  </span>,
                  <span key="css" className="flex items-center gap-2">
                    <SiCss3 className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>CSS3</span>
                  </span>,
                ]}
              />

              <SkillCard
                icon={<SiNodedotjs />}
                title="Backend & API"
                skills={[
                  <span key="node" className="flex items-center gap-2">
                    <SiNodedotjs className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Node.js</span>
                  </span>,
                  <span key="auth" className="flex items-center gap-2">
                    <FaUserShield className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Authentication &amp; Access Control</span>
                  </span>,
                  <span key="api" className="flex items-center gap-2">
                    <FaPlug className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>API Integration</span>
                  </span>,
                  <span key="rest" className="flex items-center gap-2">
                    <FaServer className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>RESTful APIs</span>
                  </span>,
                ]}
              />

              <SkillCard
                icon={<FaEnvelopeOpenText />}
                title="Automation Stack"
                skills={[
                  <span key="resend" className="flex items-center gap-2">
                    <FaEnvelopeOpenText className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Resend for emails and reporting</span>
                  </span>,
                  <span key="reporting" className="flex items-center gap-2">
                    <FaServer className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Automated business reporting workflows</span>
                  </span>,
                  <span key="composio" className="flex items-center gap-2">
                    <FaPlug className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Composio integration roadmap</span>
                  </span>,
                  <span key="lead-generation" className="flex items-center gap-2">
                    <FaUserShield className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>AI lead generation roadmap</span>
                  </span>,
                ]}
              />

              <SkillCard
                icon={<SiMongodb />}
                title="Databases & Indexing"
                skills={[
                  <span key="mongodb" className="flex items-center gap-2">
                    <SiMongodb className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>MongoDB &amp; Mongoose</span>
                  </span>,
                  <span key="atlas" className="flex items-center gap-2">
                    <FaCloud className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Supabase / Atlas Cloud</span>
                  </span>,
                  <span key="graphql" className="flex items-center gap-2">
                    <SiGraphql className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>GraphQL &amp; Subgraph</span>
                  </span>,
                  <span key="data" className="flex items-center gap-2">
                    <FaDatabase className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Data Indexing</span>
                  </span>,
                ]}
              />

              <SkillCard
                icon={<SiSolidity />}
                title="Web3 & Infrastructure"
                skills={[
                  <span key="solidity" className="flex items-center gap-2">
                    <SiSolidity className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Solidity, Ethers.js &amp; web3.js</span>
                  </span>,
                  <span key="hardhat" className="flex items-center gap-2">
                    <HardhatIcon />
                    <span>Hardhat &amp; Thirdweb</span>
                  </span>,
                  <span key="docker" className="flex items-center gap-2">
                    <SiDocker className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Docker, GitHub &amp; VPS</span>
                  </span>,
                  <span key="smartSecurity" className="flex items-center gap-2">
                    <FaShieldAlt className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Gas Optimization &amp; Contract Security</span>
                  </span>,
                  <span key="auditing" className="flex items-center gap-2">
                    <FaGasPump className="w-4 h-4 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <FaLock className="w-3.5 h-3.5 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                    <span>Auditing Principles</span>
                  </span>,
                ]}
              />
            </div>
          </div>
        </section>

        <TechStackVisualization />

        <section id="experience" className="section">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="section-header">
              <div className="section-icon" aria-hidden="true">
                <FaCode />
              </div>
              <h2 className="section-title">Related Experience</h2>
            </div>
            <div className="space-y-6">
              <ExperienceCard
                title="AI-Native Product Builder & Project Lead"
                period="2024 - Present"
                description="Building and operating production web and AI products with an AI-directed workflow: owning product decisions, architecture, review, and release quality end to end."
                achievements={[
                  'Built BinaHub from zero into an operating platform: 186 API routes, 107 database migrations, consultant portal, and automated assessment workflows.',
                  'Shipped full-stack products with Next.js, TypeScript, and Supabase, including WUUS, a small-business studio platform with inquiry pipelines, sales chat, and automated follow-ups.',
                  'Integrated LLM-powered automation into active business workflows: lead assessment, email report delivery, and automated proposal generation.',
                ]}
              />
              <ExperienceCard
                title="Blockchain Exploration & Foundational Learning"
                period="2017 - Present"
                description="Deepened understanding of blockchain technology through active participation in the crypto ecosystem, including trading (DEX/CEX), testnet contributions, and node management. This period laid the groundwork for practical Web3 development."
                achievements={[
                  'Gained practical experience with DeFi protocols and tokenomics through active trading and yield farming across multiple platforms.',
                  'Contributed to testnet projects by reporting edge cases and verifying dApp lifecycles.',
                  'Set up and maintained nodes across blockchain networks, strengthening infrastructure and operational reliability skills.',
                  'Bridged analytical infrastructure experience with modern AI-driven product delivery.',
                ]}
              />
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="section-header">
              <div className="section-icon" aria-hidden="true">
                <FaCode />
              </div>
              <h2 className="section-title">Portfolio Highlights</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ProjectCard
                title="BinaHub"
                status="Live"
                description="A business-diagnosis and development platform built from zero and operated today: 186-route API, 107 migrations, consultant portal, and a 90-day growth program with AI-assisted assessment."
                demoLink="https://binahub.id"
                repoLink="https://github.com/binahubid"
                tags={['AI Product', 'Full-Stack', 'Live Product']}
              />
              <ProjectCard
                title="WUUS"
                status="Live"
                description="A full-stack studio platform for small businesses: inquiry pipeline into Supabase with email and cron follow-ups, sales chat with admin, and a secured publishing flow, covered by around 60 automated tests."
                demoLink="https://webuntukusaha.com"
                repoLink="https://github.com/faisalfarizi22/wuus"
                tags={['Business Platform', 'Full-Stack', 'Automation']}
              />
              <ProjectCard
                title="Veloprome"
                status="Live"
                description="A prompt bank platform for collecting, organizing, and reusing high-value AI prompts across business, development, and automation workflows."
                demoLink="https://veloprome.com"
                tags={['Prompt Bank', 'AI Workflow', 'Live Product']}
              />
              <ProjectCard
                title="BinaHub Website (buhanib)"
                status="Staging"
                description="Process evidence from BinaHub: the bilingual staging website where releases are prepared and verified — program catalog and recommendation funnel in Indonesian and English, with CI quality gates and semantic-versioned changelogs — before promotion to production."
                repoLink="https://github.com/faisalfarizi22/buhanib"
                tags={['Next.js', 'Bilingual', 'CI']}
              />
              <ProjectCard
                title="GannetX (MultiChainGM)"
                status="Live Demo"
                description="A multi-chain Web3 utility product iterated for a year: 18-chain GM tracking, token factory UI, and an AI contract builder. Frontend and integration work; the original domain has expired, and the Vercel deployment remains live."
                demoLink="https://multichain-gm.vercel.app/"
                repoLink="https://github.com/faisalfarizi22/MultiChainGM"
                tags={['Web3', 'Frontend', 'Integration']}
              />
              <ProjectCard
                title="NGN - Nice Good News"
                status="In Progress"
                description="A news portal MVP designed for automated AI-assisted news generation and publishing, with a roadmap toward scalable editorial automation."
                tags={['Gen AI', 'News Automation', 'MVP']}
              />
            </div>
          </div>
        </section>

        <CodeSnippetsButton />

        <section id="selfTaught" className="section">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="border-y border-[color:var(--border-hairline)] py-10 md:py-12">
              <div className="section-header !mb-4">
                <div className="section-icon" aria-hidden="true">
                  <FaBookOpen />
                </div>
                <h2 className="section-title">Learning Philosophy &amp; Drive</h2>
              </div>
              <p className="text-[color:var(--fg-secondary)] leading-relaxed max-w-[64ch]">
                I am a <span className="text-highlight font-semibold">proactive, self-directed builder</span> focused on <span className="text-highlight font-semibold">full-stack product development and AI automation</span>. My learning process is driven by shipping real products: from a 2021 bootcamp and self-taught HTML and Next.js, through a year of Web3 products, to today&apos;s AI-directed workflow — designing, directing, and verifying everything that ships.
              </p>
            </div>
          </div>
        </section>

        <section id="why-me" className="section">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="section-header">
              <div className="section-icon" aria-hidden="true">
                <FaCode />
              </div>
              <h2 className="section-title">What I Bring to Your Project</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[color:var(--border-hairline)] border border-[color:var(--border-hairline)] rounded-xl overflow-hidden">
              <WhyMeCard
                indexLabel="01 / EXECUTION"
                title="Product-Focused Builder"
                description="I prioritize working software over demos: clear scope, honest status, and systems that real users can rely on every day."
              />
              <WhyMeCard
                indexLabel="02 / ADAPTABILITY"
                title="Pragmatic Problem-Solver"
                description="My self-directed path honed the habit of breaking down unfamiliar domains quickly, choosing practical trade-offs, and shipping cleanly."
              />
              <WhyMeCard
                indexLabel="03 / OWNERSHIP"
                title="End-to-End Delivery"
                description="From product design and APIs to AI features, deployment, and maintenance, I take products from idea to operating software — BinaHub and WUUS are the proof."
              />
            </div>
          </div>
        </section>

        <section id="contact" className="section pb-20">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="surface-panel p-6 sm:p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="section-header !mb-2">
                  <div className="section-icon" aria-hidden="true">
                    <FaEnvelope />
                  </div>
                  <h2 className="section-title">Get in Touch</h2>
                </div>
                <p className="text-[color:var(--fg-secondary)] max-w-[54ch] leading-relaxed">
                  Available for contract engagements, product builds, and AI workflow automation.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:faisal.alfariziak@gmail.com"
                  className="contact-button"
                >
                  <FaEnvelope className="text-[color:var(--accent-ink)]" aria-hidden="true" />
                  <span>Email</span>
                </a>
                <a
                  href="https://github.com/faisalfarizi22"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-button"
                >
                  <FaGithub className="text-[color:var(--accent-ink)]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://t.me/beurchef"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-button"
                >
                  <FaTelegram className="text-[color:var(--accent-ink)]" aria-hidden="true" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="back-to-top"
        >
          <FaChevronDown className="w-4 h-4 rotate-180" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export default Home;
