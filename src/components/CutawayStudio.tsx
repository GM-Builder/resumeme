// REMOVED v15: retained supporting component. It is not imported or rendered by the current page.
import { useEffect, useRef, useState } from 'react';

/**
 * Coded cutaway studio: three isometric CSS-3D floor slabs with SVG floor
 * plans (Build / Systems / Vision). Floors spread apart when scrolled into
 * view and lift on hover. No images. Pure code.
 */

function BuildPlan() {
  return (
    <svg viewBox="0 0 200 140" aria-hidden="true">
      <rect x="18" y="86" width="120" height="34" rx="3" fill="#efe7d3" stroke="#221d16" strokeWidth="2" />
      <rect x="30" y="52" width="64" height="40" rx="3" fill="#fdfaf2" stroke="#221d16" strokeWidth="2" />
      <rect x="37" y="60" width="34" height="4" fill="#2f6db3" />
      <rect x="37" y="69" width="48" height="4" fill="#c9bfa5" />
      <rect x="37" y="78" width="26" height="4" fill="#c9bfa5" />
      <rect x="56" y="92" width="14" height="6" fill="#221d16" />
      <circle cx="118" cy="100" r="10" fill="none" stroke="#221d16" strokeWidth="2" />
      <rect x="150" y="30" width="34" height="70" rx="3" fill="#efe7d3" stroke="#221d16" strokeWidth="2" />
      <rect x="157" y="38" width="20" height="6" fill="#c94f38" />
      <rect x="157" y="50" width="20" height="6" fill="#c9bfa5" />
      <rect x="157" y="62" width="20" height="6" fill="#c9bfa5" />
      <rect x="24" y="18" width="52" height="22" rx="3" fill="none" stroke="#2f6db3" strokeWidth="2" strokeDasharray="4 3" />
    </svg>
  );
}

function SystemsPlan() {
  return (
    <svg viewBox="0 0 200 140" aria-hidden="true">
      {[22, 66, 110].map((x) => (
        <g key={x}>
          <rect x={x} y="26" width="36" height="88" rx="3" fill="#e9eef4" stroke="#221d16" strokeWidth="2" />
          {[38, 54, 70, 86].map((y, i) => (
            <g key={y}>
              <rect x={x + 6} y={y} width="24" height="9" fill="#fdfaf2" stroke="#221d16" strokeWidth="1.4" />
              <circle cx={x + 26} cy={y + 4.5} r="2.2" fill={i % 2 ? '#2f6db3' : '#c94f38'} className="rack-led" />
            </g>
          ))}
        </g>
      ))}
      <path d="M40 114 C 60 128, 120 128, 140 114" fill="none" stroke="#2f6db3" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="158" y="52" width="28" height="40" rx="3" fill="#efe7d3" stroke="#221d16" strokeWidth="2" />
      <path d="M164 82 L172 66 L178 74 L184 60" fill="none" stroke="#c94f38" strokeWidth="2.4" />
    </svg>
  );
}

function VisionPlan() {
  return (
    <svg viewBox="0 0 200 140" aria-hidden="true">
      <path d="M52 96 A 52 52 0 0 1 148 96" fill="none" stroke="#221d16" strokeWidth="2.4" />
      <path d="M64 96 A 40 40 0 0 1 136 96" fill="none" stroke="#c9bfa5" strokeWidth="1.6" strokeDasharray="4 3" />
      <g transform="rotate(-32 100 92)">
        <rect x="92" y="34" width="16" height="52" rx="4" fill="#fdfaf2" stroke="#221d16" strokeWidth="2" />
        <rect x="89" y="28" width="22" height="10" rx="3" fill="#2f6db3" />
      </g>
      <path d="M100 92 L84 116 M100 92 L116 116" stroke="#221d16" strokeWidth="2.4" />
      <circle cx="100" cy="92" r="5" fill="#c94f38" />
      <circle cx="152" cy="34" r="9" fill="none" stroke="#2f6db3" strokeWidth="2" />
      <circle cx="152" cy="34" r="3" fill="#2f6db3" />
      <path d="M20 118 L52 100 L78 110 L110 88 L140 98 L180 76" fill="none" stroke="#c94f38" strokeWidth="2.4" />
      <circle cx="180" cy="76" r="3.4" fill="#c94f38" />
    </svg>
  );
}

const FLOORS = [
  { id: 'vision', label: '03 · Vision', plan: <VisionPlan />, tagClass: 'floor-top' },
  { id: 'systems', label: '02 · Systems', plan: <SystemsPlan />, tagClass: 'floor-mid' },
  { id: 'build', label: '01 · Build', plan: <BuildPlan />, tagClass: 'floor-ground' },
];

export default function CutawayStudio() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setOpen(entries[0].isIntersecting),
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`cutaway3d${open ? ' is-open' : ''}`}
      role="img"
      aria-label="Coded isometric cutaway of a three-floor studio: a build bench on the ground floor, server systems in the middle, and a vision observatory on top."
    >
      <div className="cutaway3d-stage">
        {FLOORS.map((f, i) => (
          <div key={f.id} className={`slab slab-${f.id}`} style={{ zIndex: 3 - i }}>
            <div className="slab-top">{f.plan}</div>
            <div className="slab-front" aria-hidden="true" />
            <div className="slab-side" aria-hidden="true" />
          </div>
        ))}
        <span className="cutaway-axis" aria-hidden="true" />
      </div>
      {FLOORS.map((f) => (
        <span key={f.id} className={`floor-tag ${f.tagClass}`} aria-hidden="true">{f.label}</span>
      ))}
    </div>
  );
}
