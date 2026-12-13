import React, { ReactNode } from 'react';

interface SkillCardProps {
  icon: ReactNode;
  title: string;
  skills: ReactNode[];
}

const SkillCard: React.FC<SkillCardProps> = ({ icon, title, skills }) => {
  return (
    <div className="surface-panel overflow-hidden h-full flex flex-col">
      <div className="px-6 py-4 border-b border-[color:var(--border-hairline)] flex items-center gap-3">
        <div className="text-[color:var(--accent-ink)] text-lg flex-shrink-0" aria-hidden="true">
          {icon}
        </div>
        <h3 className="text-base font-semibold text-[color:var(--fg-primary)]">{title}</h3>
      </div>
      <div className="p-6 flex-grow">
        <ul className="space-y-3">
          {skills.map((skill, index) => (
            <li key={index} className="flex items-center gap-2.5 text-sm text-[color:var(--fg-secondary)]">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SkillCard;
