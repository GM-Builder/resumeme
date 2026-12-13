import React, { useState, useEffect, useRef } from 'react';
import type { IconType } from 'react-icons';
import {
  SiSolidity,
  SiEthers,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiGraphql,
  SiTailwindcss,
  SiGit,
  SiDocker,
  SiPostgresql,
} from 'react-icons/si';
import {
  FaCode,
  FaLayerGroup,
  FaNetworkWired,
  FaRobot,
  FaHardHat,
  FaRoute,
  FaEnvelopeOpenText,
  FaTimes,
  FaCube,
} from 'react-icons/fa';

interface TechStack {
  id: string;
  name: string;
  category: 'ai' | 'frontend' | 'backend' | 'web3';
  icon: IconType;
  role: string;
  description: string;
}

const TECH_STACK_DATA: TechStack[] = [
  {
    id: 'openrouter',
    name: 'OpenRouter / 9Router',
    category: 'ai',
    icon: FaRoute,
    role: 'AI Workflows',
    description:
      'Multi-model LLM routing, fallback selection, and structured prompt execution for business assessments and reporting.',
  },
  {
    id: 'agentic',
    name: 'Agentic Pipelines',
    category: 'ai',
    icon: FaRobot,
    role: 'Production Core',
    description:
      'Custom agentic sales and diagnosis workflows built around Openclaw, lead scoring, and automated proposal drafting.',
  },
  {
    id: 'resend',
    name: 'Resend',
    category: 'ai',
    icon: FaEnvelopeOpenText,
    role: 'Automation',
    description:
      'Transactional delivery for automated business reports, diagnostic summaries, and scheduled inquiry follow-ups.',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    icon: SiNextdotjs,
    role: 'Production Core',
    description:
      'Full-stack React framework powering BinaHub, WUUS, bilingual staging funnels, and API routes.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    icon: SiTypescript,
    role: 'Production Core',
    description:
      'End-to-end type safety across UI components, API contracts, database schemas, and automation scripts.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    icon: SiReact,
    role: 'Production Core',
    description:
      'Component architecture for consultant portals, interactive diagnostic workflows, and client dashboards.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    icon: SiTailwindcss,
    role: 'UI System',
    description:
      'Token-driven responsive interfaces engineered for clarity across desktop and mobile viewports.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    icon: SiNodedotjs,
    role: 'Production Core',
    description:
      'Backend runtime supporting multi-route APIs, cron follow-ups, webhook handlers, and service integrations.',
  },
  {
    id: 'supabase',
    name: 'Supabase / Postgres',
    category: 'backend',
    icon: SiPostgresql,
    role: 'Production Core',
    description:
      'Relational data modeling, schema migrations, row-level access control, and inquiry pipeline persistence.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'backend',
    icon: SiMongodb,
    role: 'Data Layer',
    description:
      'Document database modeling and Atlas deployments for earlier full-stack applications.',
  },
  {
    id: 'graphql',
    name: 'GraphQL',
    category: 'backend',
    icon: SiGraphql,
    role: 'Indexing',
    description:
      'Typed API querying and subgraph indexing pipelines for structured on-chain and off-chain reads.',
  },
  {
    id: 'solidity',
    name: 'Solidity',
    category: 'web3',
    icon: SiSolidity,
    role: 'Web3 Foundation',
    description:
      'Smart contract development for EVM chains including ERC-20/ERC-721 mechanics and token tooling.',
  },
  {
    id: 'ethers',
    name: 'Ethers.js',
    category: 'web3',
    icon: SiEthers,
    role: 'Web3 Foundation',
    description:
      'Wallet connection, contract ABI interactions, and multi-chain transaction flows.',
  },
  {
    id: 'hardhat',
    name: 'Hardhat',
    category: 'web3',
    icon: FaHardHat,
    role: 'Web3 Foundation',
    description:
      'Local EVM testing, contract verification, and deployment scripting.',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'web3',
    icon: SiDocker,
    role: 'Infrastructure',
    description:
      'Containerized workloads, VPS deployments, and reproducible production environments.',
  },
  {
    id: 'git',
    name: 'Git & CI',
    category: 'web3',
    icon: SiGit,
    role: 'Release Quality',
    description:
      'Branch workflows, CI quality gates, and semantic-versioned changelogs before production promotion.',
  },
];

const CATEGORIES: Array<{
  id: 'all' | TechStack['category'];
  label: string;
  icon: React.ReactNode;
}> = [
  { id: 'all', label: 'All Stack', icon: <FaCode aria-hidden="true" /> },
  { id: 'ai', label: 'AI & Automation', icon: <FaRobot aria-hidden="true" /> },
  { id: 'frontend', label: 'Frontend', icon: <FaLayerGroup aria-hidden="true" /> },
  { id: 'backend', label: 'Backend & Data', icon: <FaNetworkWired aria-hidden="true" /> },
  { id: 'web3', label: 'Web3 & Infra', icon: <FaCube aria-hidden="true" /> },
];

const CATEGORY_LABELS: Record<TechStack['category'], string> = {
  ai: 'AI & Automation',
  frontend: 'Frontend & UI',
  backend: 'Backend & Data',
  web3: 'Web3 & Infrastructure',
};

const TechStackVisualization: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | TechStack['category']>('all');
  const [selectedTech, setSelectedTech] = useState<TechStack | null>(null);
  const lastFocusedTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const filteredTechStack =
    activeCategory === 'all'
      ? TECH_STACK_DATA
      : TECH_STACK_DATA.filter((tech) => tech.category === activeCategory);

  useEffect(() => {
    if (
      selectedTech &&
      activeCategory !== 'all' &&
      selectedTech.category !== activeCategory
    ) {
      setSelectedTech(null);
    }
  }, [activeCategory, selectedTech]);

  useEffect(() => {
    if (!selectedTech) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTech(null);
        lastFocusedTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTech]);

  const closeDialog = () => {
    setSelectedTech(null);
    lastFocusedTriggerRef.current?.focus();
  };

  return (
    <section id="tech-stack" className="section">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <div className="section-header !mb-2">
              <div className="section-icon" aria-hidden="true">
                <FaCode />
              </div>
              <h2 className="section-title">Tech Stack</h2>
            </div>
            <p className="text-[color:var(--fg-secondary)] max-w-[60ch] leading-relaxed">
              Core stack across full-stack web products, AI workflows, automation, and earlier Web3 foundations. Select any item to inspect its role.
            </p>
          </div>
          <span className="font-mono text-xs numeric-data text-[color:var(--fg-muted)]">
            {filteredTechStack.length} technologies
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter tech stack by category">
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-2 border transition-colors ${
                  isSelected
                    ? 'bg-[color:var(--accent)] text-[color:var(--accent-fg)] border-transparent font-semibold'
                    : 'bg-[color:var(--bg-surface)] text-[color:var(--fg-secondary)] border-[color:var(--border-hairline)] hover:border-[color:var(--border-strong)] hover:text-[color:var(--fg-primary)]'
                }`}
              >
                {category.icon}
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {filteredTechStack.map((tech) => {
            const Icon = tech.icon;
            return (
              <button
                key={tech.id}
                type="button"
                onClick={(e) => {
                  lastFocusedTriggerRef.current = e.currentTarget;
                  setSelectedTech(tech);
                }}
                className="surface-panel min-h-[110px] p-4 text-left flex flex-col justify-between gap-3 cursor-pointer hover:bg-[color:var(--bg-subtle)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon className="w-6 h-6 text-[color:var(--accent-ink)] flex-shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs text-[color:var(--fg-muted)] truncate">
                    {tech.role}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-sm text-[color:var(--fg-primary)] leading-snug">
                    {tech.name}
                  </div>
                  <div className="text-xs text-[color:var(--fg-muted)] mt-0.5">
                    {CATEGORY_LABELS[tech.category]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {selectedTech && (
          <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
            <button
              type="button"
              tabIndex={-1}
              aria-label="Close technology details backdrop"
              onClick={closeDialog}
              className="fixed inset-0 w-full h-full bg-black/70 border-0 cursor-default"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="tech-dialog-title"
              className="relative z-10 surface-panel p-6 md:p-7 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-[color:var(--bg-subtle)] border border-[color:var(--border-hairline)] flex items-center justify-center text-[color:var(--accent-ink)]">
                    {React.createElement(selectedTech.icon, { className: 'w-6 h-6', 'aria-hidden': true })}
                  </div>
                  <div>
                    <h3 id="tech-dialog-title" className="text-xl font-bold text-[color:var(--fg-primary)] tracking-tight">
                      {selectedTech.name}
                    </h3>
                    <span className="inline-block font-mono text-xs text-[color:var(--accent-ink)] mt-0.5">
                      {CATEGORY_LABELS[selectedTech.category]} · {selectedTech.role}
                    </span>
                  </div>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeDialog}
                  aria-label="Close technology details"
                  className="min-w-[44px] min-h-[44px] -mt-1 -mr-1 inline-flex items-center justify-center rounded-lg bg-[color:var(--bg-subtle)] border border-[color:var(--border-hairline)] text-[color:var(--fg-secondary)] hover:text-[color:var(--fg-primary)] transition-colors"
                >
                  <FaTimes className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mb-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[color:var(--fg-muted)] mb-2">
                  Usage in Production
                </h4>
                <p className="text-sm text-[color:var(--fg-secondary)] leading-relaxed">
                  {selectedTech.description}
                </p>
              </div>

              <button type="button" className="btn-secondary w-full" onClick={closeDialog}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TechStackVisualization;
