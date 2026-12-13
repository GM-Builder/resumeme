import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';
import Prism from 'prismjs';
import { FaCode, FaTimes } from 'react-icons/fa';
import { SiTypescript, SiSolidity } from 'react-icons/si';

interface CodeSnippet {
  id: string;
  language: 'typescript' | 'solidity';
  title: string;
  description: string;
  icon: React.ReactNode;
  code: string;
}

const CODE_SNIPPETS: CodeSnippet[] = [
  {
    id: 'model-routing',
    language: 'typescript',
    title: 'AI Model Routing',
    description: 'Fallback-aware OpenRouter client used for assessment & reporting tasks',
    icon: <SiTypescript aria-hidden="true" />,
    code: `interface RouteRequest {
  task: 'diagnosis' | 'proposal' | 'summary';
  prompt: string;
  models: string[];
}

export async function runWithFallback(req: RouteRequest): Promise<string> {
  for (const model of req.models) {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: \`Bearer \${process.env.OPENROUTER_API_KEY}\`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: req.prompt }],
      }),
    });

    if (res.ok) {
      const data = await res.json();
      const output = data.choices?.[0]?.message?.content;
      if (output) return output;
    }
  }
  throw new Error(\`All models failed for task: \${req.task}\`);
}`,
  },
  {
    id: 'diagnosis-api',
    language: 'typescript',
    title: 'Diagnosis API Route',
    description: 'Validated Next.js API handler pattern for business diagnosis submissions',
    icon: <SiTypescript aria-hidden="true" />,
    code: `import type { NextApiRequest, NextApiResponse } from 'next';

interface DiagnosisInput {
  companyName: string;
  stage: 'early' | 'growth' | 'scale';
  bottleneck: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body as Partial<DiagnosisInput>;
  if (!body.companyName?.trim() || !body.bottleneck?.trim()) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  return res.status(201).json({
    accepted: true,
    company: body.companyName.trim(),
    stage: body.stage ?? 'early',
  });
}`,
  },
  {
    id: 'followup-flow',
    language: 'typescript',
    title: 'Automated Follow-up Flow',
    description: 'Transactional report delivery & scheduled follow-up pipeline with Resend',
    icon: <SiTypescript aria-hidden="true" />,
    code: `interface FollowUpJob {
  leadEmail: string;
  reportTitle: string;
  summaryHtml: string;
}

export async function dispatchReportEmail(job: FollowUpJob) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: \`Bearer \${process.env.RESEND_API_KEY}\`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'reports@binahub.id',
      to: [job.leadEmail],
      subject: job.reportTitle,
      html: job.summaryHtml,
    }),
  });

  if (!response.ok) {
    throw new Error(\`Email dispatch failed (\${response.status})\`);
  }
  return response.json();
}`,
  },
  {
    id: 'erc721-royalty',
    language: 'solidity',
    title: 'ERC-721 Royalty Contract',
    description: 'Web3 heritage: NFT minting contract with bounded creator royalty info',
    icon: <SiSolidity aria-hidden="true" />,
    code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract PortfolioNFT is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;
    mapping(uint256 => uint256) private _royaltyBps;
    mapping(uint256 => address) private _royaltyReceiver;

    event NFTMinted(uint256 indexed tokenId, address indexed creator, string tokenURI);

    constructor() ERC721("PortfolioNFT", "PNFT") Ownable(msg.sender) {}

    function mintNFT(
        address recipient,
        string memory tokenURI,
        uint256 royaltyBps
    ) public returns (uint256) {
        require(royaltyBps <= 1000, "Royalty exceeds 10%");
        uint256 tokenId = ++_nextTokenId;
        _mint(recipient, tokenId);
        _setTokenURI(tokenId, tokenURI);
        _royaltyBps[tokenId] = royaltyBps;
        _royaltyReceiver[tokenId] = recipient;
        emit NFTMinted(tokenId, recipient, tokenURI);
        return tokenId;
    }
}`,
  },
];

const CodeSnippetsButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSnippet, setActiveSnippet] = useState<CodeSnippet>(CODE_SNIPPETS[0]);
  const [isTyping, setIsTyping] = useState(false);
  const [visibleCode, setVisibleCode] = useState('');
  const [typingSpeed, setTypingSpeed] = useState(8);

  const prefersReducedMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    if (prefersReducedMotion) {
      setVisibleCode(activeSnippet.code);
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    setVisibleCode('');
    let currentPosition = 0;
    const code = activeSnippet.code;

    const typingInterval = setInterval(() => {
      if (currentPosition < code.length) {
        const nextPos = Math.min(currentPosition + typingSpeed, code.length);
        setVisibleCode(code.slice(0, nextPos));
        currentPosition = nextPos;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 24);

    return () => clearInterval(typingInterval);
  }, [isOpen, activeSnippet, typingSpeed, prefersReducedMotion]);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closeDrawer = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const highlightedHtml = useMemo(() => {
    const grammar = Prism.languages[activeSnippet.language];
    if (!grammar) return null;
    return Prism.highlight(visibleCode, grammar, activeSnippet.language);
  }, [visibleCode, activeSnippet.language]);

  const lineCount = Math.max(1, visibleCode.split('\n').length);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close engineering code snippets' : 'Open engineering code snippets'}
        aria-expanded={isOpen}
        className="fixed bottom-6 left-5 sm:left-6 z-40 min-h-[44px] min-w-[44px] px-3.5 py-2.5 rounded-lg bg-[color:var(--bg-surface)] border border-[color:var(--border-strong)] text-[color:var(--fg-primary)] hover:bg-[color:var(--bg-subtle)] shadow-lg inline-flex items-center gap-2 text-sm font-medium transition-colors"
      >
        <FaCode className="w-4 h-4 text-[color:var(--accent-ink)]" aria-hidden="true" />
        <span className="hidden sm:inline">Code Snippets</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close code snippets backdrop"
            onClick={closeDrawer}
            className="fixed inset-0 w-full h-full bg-black/60 border-0 cursor-default"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="snippets-dialog-title"
            className="fixed inset-y-3 right-3 left-3 sm:left-auto sm:w-[min(44rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-1.5rem)] bg-[color:var(--bg-surface)] border border-[color:var(--border-hairline)] rounded-xl shadow-2xl flex flex-col overflow-hidden z-10"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[color:var(--border-hairline)]">
              <div className="flex items-center gap-2.5">
                <FaCode className="w-5 h-5 text-[color:var(--accent-ink)]" aria-hidden="true" />
                <h2 id="snippets-dialog-title" className="text-lg font-bold text-[color:var(--fg-primary)]">
                  Code Snippets
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close code snippets"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[color:var(--bg-subtle)] border border-[color:var(--border-hairline)] text-[color:var(--fg-secondary)] hover:text-[color:var(--fg-primary)] transition-colors"
              >
                <FaTimes className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1 space-y-5">
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                role="group"
                aria-label="Select code snippet"
              >
                {CODE_SNIPPETS.map((snippet) => {
                  const isActive = activeSnippet.id === snippet.id;
                  return (
                    <button
                      key={snippet.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveSnippet(snippet)}
                      className={`min-h-[52px] px-3.5 py-2.5 rounded-lg border text-left flex items-center gap-3 transition-colors ${
                        isActive
                          ? 'bg-[color:var(--bg-subtle)] border-[color:var(--border-strong)] text-[color:var(--fg-primary)]'
                          : 'bg-[color:var(--bg-canvas)] border-[color:var(--border-hairline)] text-[color:var(--fg-secondary)] hover:border-[color:var(--border-strong)]'
                      }`}
                    >
                      <span className="text-lg text-[color:var(--accent-ink)] flex-shrink-0">
                        {snippet.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold truncate">{snippet.title}</span>
                        <span className="block font-mono text-xs text-[color:var(--fg-muted)] uppercase">
                          {snippet.language}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-neutral-800 bg-[#0d131d] overflow-hidden">
                <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-neutral-800">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-100 truncate">
                      {activeSnippet.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">{activeSnippet.description}</p>
                  </div>
                  <span className="font-mono text-xs text-teal-300 uppercase flex-shrink-0">
                    {activeSnippet.language}
                  </span>
                </div>

                <div className="relative overflow-x-auto">
                  <div className="flex min-w-full">
                    <div
                      aria-hidden="true"
                      className="select-none py-4 px-3 text-right font-mono text-xs leading-6 text-slate-400 bg-[#0a0f18] border-r border-neutral-800/80 numeric-data"
                    >
                      {Array.from({ length: lineCount }, (_, idx) => (
                        <div key={idx}>{idx + 1}</div>
                      ))}
                    </div>
                    <pre className="!m-0 !bg-transparent p-4 text-xs sm:text-sm leading-6 text-slate-100 flex-1 overflow-x-auto">
                      {highlightedHtml ? (
                        <code
                          className={`language-${activeSnippet.language}`}
                          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
                        />
                      ) : (
                        <code className={`language-${activeSnippet.language}`}>{visibleCode}</code>
                      )}
                    </pre>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-t border-neutral-800 bg-[#0a0f18]">
                  <span className="font-mono text-xs text-slate-300">
                    {isTyping ? 'Typing snippet...' : `${lineCount} lines`}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTypingSpeed((s) => Math.max(2, s - 3))}
                      disabled={typingSpeed <= 2}
                      className="min-h-[44px] px-3 py-1.5 rounded-md text-xs font-mono text-slate-200 hover:text-teal-300 disabled:opacity-40 transition-colors"
                    >
                      Slower
                    </button>
                    <button
                      type="button"
                      onClick={() => setTypingSpeed((s) => Math.min(24, s + 3))}
                      className="min-h-[44px] px-3 py-1.5 rounded-md text-xs font-mono text-slate-200 hover:text-teal-300 transition-colors"
                    >
                      Faster
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsTyping(false);
                        setVisibleCode(activeSnippet.code);
                      }}
                      className="min-h-[44px] px-3 py-1.5 rounded-md text-xs font-mono text-teal-300 hover:text-teal-200 transition-colors"
                    >
                      Show all
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CodeSnippetsButton;
