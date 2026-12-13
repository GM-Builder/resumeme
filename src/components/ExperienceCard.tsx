import React from 'react';
import { FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';

interface ExperienceCardProps {
  title: string;
  period: string;
  description: string;
  achievements: string[];
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  title,
  period,
  description,
  achievements,
}) => {
  return (
    <article className="surface-panel overflow-hidden">
      <div className="p-6 md:p-7 border-b border-[color:var(--border-hairline)]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <h3 className="text-xl font-bold text-[color:var(--fg-primary)] tracking-tight">{title}</h3>
          <div className="inline-flex items-center gap-2 text-xs font-mono numeric-data text-[color:var(--fg-muted)] bg-[color:var(--bg-subtle)] border border-[color:var(--border-hairline)] px-3 py-1 rounded-md self-start sm:self-auto">
            <FaCalendarAlt className="text-[color:var(--accent-ink)]" aria-hidden="true" />
            <span>{period}</span>
          </div>
        </div>
        <p className="text-[color:var(--fg-secondary)] leading-relaxed max-w-[64ch]">{description}</p>
      </div>
      <div className="p-6 md:p-7">
        <h4 className="text-xs font-mono uppercase tracking-wider text-[color:var(--fg-muted)] mb-4">
          Key Achievements
        </h4>
        <ul className="space-y-3">
          {achievements.map((achievement, index) => (
            <li key={index} className="flex items-start gap-3 text-[color:var(--fg-secondary)] leading-relaxed">
              <FaCheckCircle
                className="text-[color:var(--accent-ink)] mt-1 flex-shrink-0 w-4 h-4"
                aria-hidden="true"
              />
              <span className="max-w-[64ch]">{achievement}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default ExperienceCard;
