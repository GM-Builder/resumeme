import React from 'react';

interface WhyMeCardProps {
  indexLabel: string;
  title: string;
  description: string;
}

const WhyMeCard: React.FC<WhyMeCardProps> = ({ indexLabel, title, description }) => {
  return (
    <div className="p-6 md:p-8 flex flex-col gap-3 bg-[color:var(--bg-surface)]">
      <span className="font-mono text-xs tracking-wider text-[color:var(--accent-ink)] numeric-data">
        {indexLabel}
      </span>
      <h3 className="text-lg font-bold text-[color:var(--fg-primary)] tracking-tight leading-snug">
        {title}
      </h3>
      <p className="text-sm text-[color:var(--fg-secondary)] leading-relaxed">{description}</p>
    </div>
  );
};

export default WhyMeCard;
