import React from 'react';
import { FaCodeBranch, FaExternalLinkAlt } from 'react-icons/fa';

interface ProjectCardProps {
  title: string;
  description: string;
  repoLink?: string;
  demoLink?: string;
  status?: string;
  tags?: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  repoLink,
  demoLink,
  status,
  tags = [],
}) => {
  const isLive = status === 'Live' || status === 'Live Demo';

  return (
    <article className="surface-panel overflow-hidden h-full flex flex-col">
      <div className="p-6 pb-4 border-b border-[color:var(--border-hairline)]">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-[color:var(--fg-primary)] tracking-tight leading-snug">
            {title}
          </h3>
          {status && (
            <span
              className={`text-xs font-mono py-1 px-2.5 rounded-md whitespace-nowrap border ${
                isLive
                  ? 'bg-[color:var(--bg-subtle)] text-[color:var(--accent-ink)] border-[color:var(--border-strong)]'
                  : 'bg-[color:var(--bg-subtle)] text-[color:var(--fg-secondary)] border-[color:var(--border-hairline)]'
              }`}
            >
              {status}
            </span>
          )}
        </div>
      </div>

      <div className="p-6 pb-4 flex-grow">
        <p className="text-sm text-[color:var(--fg-secondary)] leading-relaxed">{description}</p>
      </div>

      <div className="px-6 pb-6 mt-auto space-y-4">
        {(repoLink || demoLink) && (
          <div className="flex flex-wrap items-center gap-3">
            {repoLink && (
              <a
                href={repoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 py-2 -ml-3 rounded-lg inline-flex items-center gap-2 text-sm font-medium text-[color:var(--fg-secondary)] hover:text-[color:var(--accent-ink)] hover:bg-[color:var(--bg-subtle)] transition-colors"
              >
                <FaCodeBranch aria-hidden="true" />
                <span>Repository</span>
              </a>
            )}
            {demoLink && (
              <a
                href={demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 py-2 rounded-lg inline-flex items-center gap-2 text-sm font-medium text-[color:var(--accent-ink)] hover:bg-[color:var(--bg-subtle)] transition-colors"
              >
                <FaExternalLinkAlt aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        )}

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono py-1 px-2.5 rounded-md bg-[color:var(--bg-subtle)] text-[color:var(--fg-secondary)] border border-[color:var(--border-hairline)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
