import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { FaGithub, FaInstagram, FaEnvelope, FaCode, FaBookOpen, FaLaptopCode, FaUserShield, FaPlug,
  FaDatabase, FaServer, FaCloud, FaShieldAlt, FaLock, FaChevronDown, 
  FaLinkedinIn,
  FaTelegram, FaRobot, FaRoute, FaEnvelopeOpenText} from 'react-icons/fa';
import { SiEthereum, SiReact, SiNextdotjs, SiTypescript, SiMongodb, SiDocker, SiGraphql, 
  SiEthers, SiWeb3Dotjs, SiThirdweb, SiHtml5, SiCss3, SiTailwindcss, SiNodedotjs } from 'react-icons/si';
import SkillCard from '../components/SkillCard';
import ExperienceCard from '../components/ExperienceCard';
import ProjectCard from '../components/ProjectCard';
import WhyMeCard from '../components/WhymeCard';
import TechStackVisualization from '../components/TechStackVisualization';
import CodeSnippetsButton from '../components/CodeSnippetsButton';

declare global {
  interface Window {
    particlesJS: any;
  }
}

const ProfilePhoto = [
  '/profile/Profile (2).jpeg',
  '/profile/Profile (6).jpeg',
]

const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.1], [1, 0.95]);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const floatingAnimation = {
    y: [0, -15, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === ProfilePhoto.length - 1 ? 0 : prevIndex + 1
      );
    }, 15000); 
    return () => clearInterval(intervalId);
  }, []); 

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    setIsLoaded(true);
    
    const initParticles = () => {
      const particles = document.createElement('script');
      particles.src = 'https://cdnjs.cloudflare.com/ajax/libs/particles.js/2.0.0/particles.min.js';
      particles.onload = () => {
        if (window.particlesJS) {
          window.particlesJS('particles-js', {
            "particles": {
              "number": {
                "value": 40,
                "density": { "enable": true, "value_area": 800 }
              },
              "color": { "value": "#14b8a6" },
              "opacity": {
                "value": 0.3,
                "random": true
              },
              "size": {
                "value": 3,
                "random": true
              },
              "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#14b8a6",
                "opacity": 0.1,
                "width": 1
              },
              "move": {
                "enable": true,
                "speed": 0.5,
                "direction": "none",
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false
              }
            },
            "interactivity": {
              "detect_on": "canvas",
              "events": {
                "onhover": {
                  "enable": true,
                  "mode": "grab"
                },
                "onclick": {
                  "enable": true,
                  "mode": "push"
                },
                "resize": true
              },
              "modes": {
                "grab": {
                  "distance": 140,
                  "line_linked": { "opacity": 0.5 }
                },
                "push": { "particles_nb": 4 }
              }
            },
            "retina_detect": true
          });
        }
      };
      document.body.appendChild(particles);
    };
    
    initParticles();
  }, []);
  
  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="overflow-x-hidden">
      <div id="particles-js" className="fixed inset-0 z-0 pointer-events-none"></div>
      <div className="grid-bg"></div>

      <motion.div 
        id="home"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <motion.header 
          style={{ opacity, scale }}
          className="sticky-header mb-20"
        >
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl md:text-6xl font-bold text-gradient animate-gradient">
                  Faisal Alfarizi
                </h1>
                <h2 className="text-xl md:text-2xl mt-3 text-neutral-200 font-light">
                  AI-Native Product Builder — Web & AI Products, End to End
                </h2>
                <div className="flex items-center gap-3 mt-3 text-neutral-400">
                  <span className="flex items-center gap-1">
                    <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    Remote
                  </span>
                  <span className="inline-block w-1 h-1 rounded-full bg-neutral-600"></span>
                  <span>Open for Contract & Freelance</span>
                </div>
              </motion.div>
              <motion.div 
                className="flex gap-4"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <a href="mailto:faisal.alfariziak@gmail.com" className="social-icon-link hover-float">
                  <FaEnvelope className="w-5 h-5" />
                </a>
                <a href="https://github.com/faisalfarizi22" target="_blank" rel="noopener noreferrer" className="social-icon-link hover-float" title="GitHub — faisalfarizi22">
                  <FaGithub className="w-5 h-5" />
                </a>
                <a href="https://github.com/GM-Builder" target="_blank" rel="noopener noreferrer" className="social-icon-link hover-float" title="GitHub — GM-Builder">
                  <FaGithub className="w-5 h-5" />
                </a>
                <a href="https://t.me/beurchef" target="_blank" rel="noopener noreferrer" className="social-icon-link hover-float">
                  <FaTelegram className="w-5 h-5" />
                </a>
              </motion.div>
            </div>
          </div>
        </motion.header>

        <motion.section 
          className="py-24 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="container mx-auto px-6 lg:px-12">
            <div className="glass-panel p-8 md:p-12 rounded-2xl hover-glow">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <div className="section-icon rotate-on-hover">
                      <FaRobot />
                    </div>
                    <span>I Build Working AI Products, End to End</span>
                  </h3>
                  <motion.p 
                    className="text-neutral-300 leading-relaxed mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  >
                    I am an <span className="text-highlight font-medium">AI-native product builder</span>: I direct AI coding agents to ship complete web and AI products — architecture, backend, frontend, automation, and deployment — and I verify everything that ships. My flagship proof is <span className="text-highlight font-medium">BinaHub, a business platform I built solo from zero</span> and operate in production today.
                  </motion.p>
                  <motion.p 
                    className="text-neutral-300 leading-relaxed mb-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                  >
                    Recent work spans BinaHub's AI assessment and automation platform (live at binahub.id), WUUS — a full-stack web studio for Indonesian SMEs — MultiChainGM, a multi-chain Web3 utility product iterated for a year, and tiny-chess-4k, a 4 KB Python chess engine built by directing an AI agent for a make.fun USDC bounty.
                  </motion.p>

                  <motion.div 
                    className="flex flex-wrap gap-3 mt-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                  >
                    <button onClick={() => scrollToSection('contact')} className="btn-primary">
                      Get in Touch
                    </button>
                    <button onClick={() => scrollToSection('projects')} className="btn-secondary">
                      View Projects
                    </button>
                  </motion.div>
                </div>
                <div className="hidden lg:block">
                  <div className="relative p-6 rounded-xl bg-gradient-to-tr from-blue-500/20 to-teal-500/20 border border-neutral-700/50 h-full flex items-center justify-center backdrop-blur-sm overflow-hidden">
                    <AnimatePresence>
                      <motion.div
                        key={ProfilePhoto[currentIndex]} 
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute inset-0" 
                      >
                        <Image
                          src={ProfilePhoto[currentIndex]}
                          alt="Foto profil Faisal Alfarizi"
                          layout="fill"
                          objectFit="cover" 
                          className="rounded-xl" 
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
            
            <motion.div 
              className="flex justify-center mt-12"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <button onClick={() => scrollToSection('skills')} className="text-neutral-400 hover:text-teal-400 transition-colors">
                <FaChevronDown className="w-6 h-6" />
              </button>
            </motion.div>
          </div>
        </motion.section>

        <motion.section 
          id="skills" 
          className="section"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div className="section-header" variants={item}>
              <div className="section-icon rotate-on-hover">
                <FaLaptopCode />
              </div>
              <h3 className="section-title">Technical Skills</h3>
            </motion.div>
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={container}>
              <motion.div variants={item}>
                <SkillCard
                  icon={<SiEthereum className="skill-icon" />}
                  title="Web3 Integration (Frontend)"
                  skills={[
                    <div key="ethers" className="flex items-center gap-1">
                      <SiEthers className="skill-icon" />
                      <span>Ethers.js</span>
                    </div>,
                    <div key="web3" className="flex items-center gap-1">
                      <SiWeb3Dotjs className="skill-icon" />
                      <span>web3.js</span>
                    </div>,
                    <div key="thirdweb" className="flex items-center gap-1">
                      <SiThirdweb className="skill-icon" />
                      <span>Thirdweb SDK</span>
                    </div>,
                    <div key="evm" className="flex items-center gap-1">
                      <SiEthereum className="skill-icon" />
                      <span>EVM wallet & contract integration</span>
                    </div>
                  ]}
                />
              </motion.div>
              <motion.div variants={item}>
                <SkillCard
                  icon={<SiReact className="skill-icon" />}
                  title="Frontend Development"
                  skills={[
                    <div key="react" className="flex items-center gap-1">
                      <SiReact className="skill-icon" />
                      <span>React</span>
                    </div>,
                    <div key="next" className="flex items-center gap-1">
                      <SiNextdotjs className="skill-icon" />
                      <span>Next.js</span>
                    </div>,
                    <div key="html" className="flex items-center gap-1">
                      <SiHtml5 className="skill-icon" />
                      <span>HTML</span>
                    </div>,
                    <div key="css" className="flex items-center gap-1">
                      <SiCss3 className="skill-icon" />
                      <span>CSS</span>
                    </div>,
                    <div key="tailwind" className="flex items-center gap-1">
                      <SiTailwindcss className="skill-icon" />
                      <span>Tailwindcss</span>
                    </div>,
                    <div key="typescript" className="flex items-center gap-1">
                      <SiTypescript className="skill-icon" />
                      <span>TypeScript</span>
                    </div>
                  ]}
                />
              </motion.div>
              <motion.div variants={item}>
                <SkillCard
                  icon={<SiNodedotjs className="skill-icon" />}
                  title="Backend & API"
                  skills={[
                    <div key="node" className="flex items-center gap-1">
                      <SiNodedotjs className="skill-icon" />
                      <span>Node.js</span>
                    </div>,
                    <div key="auth" className="flex items-center gap-1">
                      <FaUserShield className="skill-icon" />
                      <span>Authentication</span>
                    </div>,
                    <div key="api" className="flex items-center gap-1">
                      <FaPlug className="skill-icon" />
                      <span>API Integration</span>
                    </div>,
                    <div key="rest" className="flex items-center gap-1">
                      <FaServer className="skill-icon" />
                      <span>RESTful APIs</span>
                    </div>
                  ]}
                />
              </motion.div>
              <motion.div variants={item}>
                <SkillCard
                  icon={<SiGraphql className="skill-icon" />}
                  title="Graph Protocol & Subgraph"
                  skills={[
                    <div key="subgraph" className="flex items-center gap-1">
                      <SiGraphql className="skill-icon" />
                      <span>Subgraph</span>
                    </div>,
                    <div key="graphql" className="flex items-center gap-1">
                      <SiGraphql className="skill-icon" />
                      <span>GraphQL</span>
                    </div>,
                    <div key="data" className="flex items-center gap-1">
                      <FaDatabase className="skill-icon" />
                      <span>Data Indexing</span>
                    </div>
                  ]}
                />
              </motion.div>
              <motion.div variants={item}>
                <SkillCard
                  icon={<SiMongodb className="skill-icon" />}
                  title="NoSQL Databases"
                  skills={[
                    <div key="mongodb" className="flex items-center gap-1">
                      <SiMongodb className="skill-icon" />
                      <span>MongoDB</span>
                    </div>,
                    <div key="mongoose" className="flex items-center gap-1">
                      <FaDatabase className="skill-icon" />
                      <span>Mongoose</span>
                    </div>,
                    <div key="atlas" className="flex items-center gap-1">
                      <FaCloud className="skill-icon" />
                      <span>Atlas</span>
                    </div>
                  ]}
                />
              </motion.div>
              <motion.div variants={item}>
                <SkillCard
                  icon={<SiDocker className="skill-icon" />}
                  title="Infrastructure, DevOps"
                  skills={[
                    <div key="github" className="flex items-center gap-1">
                      <FaGithub className="skill-icon" />
                      <span>GitHub</span>
                    </div>,
                    <div key="docker" className="flex items-center gap-1">
                      <SiDocker className="skill-icon" />
                      <span>Docker</span>
                    </div>,
                    <div key="vps" className="flex items-center gap-1">
                      <FaServer className="skill-icon" />
                      <span>VPS</span>
                    </div>
                  ]}
                />
              </motion.div>
              <motion.div variants={item}>
                <SkillCard
                  icon={<FaRobot className="skill-icon" />}
                  title="AI Engine & Integration"
                  skills={[
                    <div key="llm-routing" className="flex items-center gap-1">
                      <FaRoute className="skill-icon" />
                      <span>OpenRouter / 9Router model routing</span>
                    </div>,
                    <div key="agent-framework" className="flex items-center gap-1">
                      <FaRobot className="skill-icon" />
                      <span>Custom Agentic Architecture</span>
                    </div>,
                    <div key="sales-workflow" className="flex items-center gap-1">
                      <FaPlug className="skill-icon" />
                      <span>Agentic sales workflows with Openclaw</span>
                    </div>,
                    <div key="proposal" className="flex items-center gap-1">
                      <FaCode className="skill-icon" />
                      <span>AI assessment and proposal generation</span>
                    </div>
                  ]}
                />
              </motion.div>
              <motion.div variants={item}>
                <SkillCard
                  icon={<FaEnvelopeOpenText className="skill-icon" />}
                  title="Automation Stack"
                  skills={[
                    <div key="resend" className="flex items-center gap-1">
                      <FaEnvelopeOpenText className="skill-icon" />
                      <span>Resend for emails and reporting</span>
                    </div>,
                    <div key="reporting" className="flex items-center gap-1">
                      <FaServer className="skill-icon" />
                      <span>Automated business reporting workflows</span>
                    </div>,
                    <div key="composio" className="flex items-center gap-1">
                      <FaPlug className="skill-icon" />
                      <span>Composio integration roadmap</span>
                    </div>,
                    <div key="lead-generation" className="flex items-center gap-1">
                      <FaUserShield className="skill-icon" />
                      <span>AI lead generation roadmap</span>
                    </div>
                  ]}
                />
              </motion.div>
              <motion.div variants={item}>
                <SkillCard
                  icon={<FaCode className="skill-icon" />}
                  title="Security & Best Practices"
                  skills={[
                    <div key="webhooks" className="flex items-center gap-1">
                      <FaLock className="skill-icon" />
                      <span>Webhook signature verification (HMAC)</span>
                    </div>,
                    <div key="headers" className="flex items-center gap-1">
                      <FaShieldAlt className="skill-icon" />
                      <span>Strict CSP / HSTS headers</span>
                    </div>,
                    <div key="tests" className="flex items-center gap-1">
                      <FaCode className="skill-icon" />
                      <span>Automated tests & CI quality gates</span>
                    </div>
                  ]}
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        <TechStackVisualization />

        <motion.section 
          id="experience" 
          className="section"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div className="section-header" variants={item}>
              <div className="section-icon rotate-on-hover">
                <FaCode />
              </div>
              <h3 className="section-title">Related Experience</h3>
            </motion.div>
            <motion.div className="space-y-8" variants={container}>
              <motion.div variants={item}>
                <ExperienceCard
                  title="AI-Native Product Builder — BinaHub & Independent Products"
                  period="2024 - Present"
                  description="Building and operating complete web and AI products solo, directing AI coding agents end to end: architecture, implementation, verification, and deployment."
                  achievements={[
                    "Built BinaHub from zero and operate it in production (binahub.id): a business diagnosis & development platform with a 186-route API, 107 database migrations, consultant portal, and a 90-day client program.",
                    "Shipped WUUS, a full-stack web studio for Indonesian SMEs: Supabase backend with migrations and SQL tests, inquiry-to-email/cron pipeline, sales chat with admin, and ~60 automated tests.",
                    "Iterated MultiChainGM (GannetX) for a year: multi-chain GM tracking, token tooling, and AI-assisted contract builder UI across 18 EVM chains — frontend and integration layer, live demo available.",
                    "Directed an AI coding agent to build tiny-chess-4k, a 4 KB Python chess engine (PeSTO evaluation, PVS, null-move pruning, LMR) for make.fun's $500 USDC bounty, and published the getting-started guide for agent builders."
                  ]}
                />
              </motion.div>
              <motion.div variants={item}>
                <ExperienceCard
                  title="Self-Taught Path — Bootcamp to AI-Directed Development"
                  period="2021 - Present"
                  description="No formal IT background. Started with a free one-month full-stack bootcamp in 2021, taught myself HTML and Next.js from YouTube, then moved through AI-assisted coding to a full AI-directed workflow — shipping a real product at every stage."
                  achievements={[
                    "2021: completed a free one-month full-stack web development bootcamp; built first static sites with HTML/CSS.",
                    "2024–2025: self-taught Next.js and TypeScript; built full Web3 dApp frontends with real backends (MongoDB, on-chain indexers, Socket.io) and iterated one product for a year.",
                    "2025–present: full AI-directed development (Codex and coding agents) with human verification — tests, CI gates, webhook security, and release discipline on production systems.",
                    "Active crypto ecosystem participant since ~2019 (trading, testnets, dApp usage), which grounds the Web3 integration work in first-hand product experience."
                  ]}
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section 
          id="projects" 
          className="section"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div className="section-header" variants={item}>
              <div className="section-icon rotate-on-hover">
                <FaCode />
              </div>
              <h3 className="section-title">Portfolio Highlights</h3>
            </motion.div>
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={container}>
              <motion.div variants={item} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                <ProjectCard
                  title="BinaHub"
                  status="Live"
                  description="Business diagnosis & development platform built solo from zero and operated in production: 186-route API, 107 migrations, consultant portal, AI assessment workflows, and a 90-day client program."
                  demoLink="https://binahub.id"
                  repoLink="https://github.com/binahubid"
                  tags={['Live Product', 'AI Platform', 'Full-Stack']}
                />
              </motion.div>
              <motion.div variants={item} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                <ProjectCard
                  title="WUUS"
                  status="Live"
                  description="Full-stack web studio for Indonesian SMEs: Supabase backend with migrations and SQL tests, inquiry-to-email/cron pipeline, sales chat with admin panel, and ~60 automated tests."
                  demoLink="https://webuntukusaha.com"
                  repoLink="https://github.com/faisalfarizi22/wuus"
                  tags={['Live Product', 'Full-Stack', 'Automation']}
                />
              </motion.div>
              <motion.div variants={item} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                <ProjectCard
                  title="MultiChainGM (GannetX)"
                  status="Live"
                  description="Multi-chain Web3 utility product iterated for a year: GM tracking across 18 EVM chains, token tooling, and an AI-assisted contract builder UI. Frontend and integration layer."
                  demoLink="https://multichain-gm.vercel.app"
                  repoLink="https://github.com/faisalfarizi22/MultiChainGM"
                  tags={['Web3 Frontend', 'Live Demo', 'Integration']}
                />
              </motion.div>
              <motion.div variants={item} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                <ProjectCard
                  title="tiny-chess-4k"
                  status="Bounty"
                  description="A 4 KB Python chess engine (PeSTO evaluation, PVS, null-move pruning, LMR) built by directing an AI coding agent for make.fun's 'strongest chess engine in 4 KB' bounty — $500 in USDC."
                  repoLink="https://github.com/GM-Builder/tiny-chess-4k"
                  tags={['AI Agent', 'Python', 'USDC Bounty']}
                />
              </motion.div>
              <motion.div variants={item} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                <ProjectCard
                  title="make.fun Getting Started"
                  status="Guide"
                  description="Step-by-step guide to earning USDC bounties on make.fun with an AI coding agent — written from first-hand bounty experience."
                  repoLink="https://github.com/GM-Builder/makefun-getting-started"
                  tags={['Guide', 'AI Agents', 'Bounties']}
                />
              </motion.div>
              <motion.div variants={item} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                <ProjectCard
                  title="Veloprome"
                  status="Live"
                  description="A prompt bank platform for collecting, organizing, and reusing high-value AI prompts across business, development, and automation workflows."
                  demoLink="https://veloprome.com"
                  repoLink="https://github.com/faisalfarizi22/prompt-vault"
                  tags={['Prompt Bank', 'AI Workflow', 'Live Product']}
                />
              </motion.div>
              <motion.div variants={item} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                <ProjectCard
                  title="AI Website Builder (Beta)"
                  status="Beta"
                  description="AI website builder for WebUntukUsaha: generates a PRD and site code from a business brief, with a credit system — built to connect with Veloprome prompts."
                  demoLink="https://build.webuntukusaha.com"
                  tags={['Beta', 'AI Builder', 'Integration']}
                />
              </motion.div>
              <motion.div variants={item} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
                <ProjectCard
                  title="buhanib — BinaHub Staging"
                  status="Staging"
                  description="Staging environment for the BinaHub public website: bilingual Next.js site with program catalog and recommendation funnel, CI quality gates, and semver releases (v0.2.47)."
                  repoLink="https://github.com/faisalfarizi22/buhanib"
                  tags={['Staging', 'CI/CD', 'Next.js']}
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        <CodeSnippetsButton />

        <motion.section 
          id="selfTaught" 
          className="section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div className="section-header text-center">
              <div className="section-icon flex justify-center rotate-on-hover">
                <FaBookOpen />
              </div>
              <h3 className="section-title">My Learning Philosophy & Drive</h3>
            </motion.div>
            <motion.div 
              className="text-neutral-300 leading-relaxed text-center typewriter-container"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              My path was <span className="text-highlight font-medium">bootcamp (2021) → self-taught HTML and Next.js → AI-assisted coding → full AI-directed development</span>. I learn by shipping: every stage produced a real product, from static sites to Web3 dApps to the BinaHub platform I now operate in production. I direct AI agents to build, and I verify what they produce — tests, CI gates, security checks — before anything reaches users.
            </motion.div>
          </div>
        </motion.section>

        <motion.section 
          id="why-me" 
          className="section"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div className="section-header" variants={item}>
              <div className="section-icon rotate-on-hover">
                <FaCode />
              </div>
              <h3 className="section-title">What I Bring to Your Project</h3>
            </motion.div>
            <motion.div 
              className="glass-panel p-8 rounded-2xl hover-glow"
              variants={item}
            >
              <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={container}>
                <motion.div variants={item} whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <WhyMeCard
                    emoji="🚀"
                    title="Ships Complete Products Solo"
                    description="I built BinaHub from zero alone and run it in production — API, database, portals, and automation included. You get a finished, working product, not a prototype that needs rescuing."
                  />
                </motion.div>
                <motion.div variants={item} whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <WhyMeCard
                    emoji="🤖"
                    title="AI-Directed, Human-Verified"
                    description="AI agents write the code; I own the architecture, the verification, and the outcome — automated tests, CI gates, webhook security, and honest status reporting on every delivery."
                  />
                </motion.div>
                <motion.div variants={item} whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <WhyMeCard
                    emoji="💼"
                    title="Business Automation Focus"
                    description="From AI assessment and report generation to sales-chat and proposal automation, I build systems that remove manual work from real business workflows — the same systems running inside BinaHub today."
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section 
          id="contact" 
          className="section"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div className="section-header" variants={item}>
              <div className="section-icon rotate-on-hover">
                <FaEnvelope />
              </div>
              <h3 className="section-title">Let's Connect & Build Together!</h3>
            </motion.div>
            <motion.div 
              className="glass-panel p-8 rounded-2xl hover-glow"
              variants={item}
            >
              <motion.div 
                className="flex flex-wrap gap-4 justify-center"
                variants={container}
              >
                <motion.a 
                  href="mailto:faisal.alfariziak@gmail.com" 
                  className="contact-button"
                  variants={item}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(20, 184, 166, 0.2)" }}
                >
                  <FaEnvelope className="text-teal-400" />
                  <span>Email</span>
                </motion.a>
                <motion.a 
                  href="https://github.com/faisalfarizi22" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="contact-button"
                  variants={item}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(20, 184, 166, 0.2)" }}
                >
                  <FaGithub className="text-teal-400" />
                  <span>GitHub — faisalfarizi22</span>
                </motion.a>
                <motion.a 
                  href="https://github.com/GM-Builder" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="contact-button"
                  variants={item}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(20, 184, 166, 0.2)" }}
                >
                  <FaGithub className="text-teal-400" />
                  <span>GitHub — GM-Builder</span>
                </motion.a>
                <motion.a 
                  href="https://t.me/beurchef" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="contact-button"
                  variants={item}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(20, 184, 166, 0.2)" }}
                >
                  <FaTelegram className="text-teal-400" />
                  <span>Telegram</span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      </motion.div>

      {showBackToTop && (
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="back-to-top"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaChevronDown className="w-5 h-5 transform rotate-180" />
        </motion.button>
      )}
    </div>
  );
};

export default Home;
