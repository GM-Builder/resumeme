import React, { useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

interface DashboardMode {
  id: string;
  label: string;
  path: string;
  clipPolygon: string;
  peakX: number;
  peakY: number;
  metrics: [
    { label: string; value: string; fill: number; tone: 'emerald' },
    { label: string; value: string; fill: number; tone: 'amber' },
    { label: string; value: string; fill: number; tone: 'sky' },
  ];
}

const MODES: DashboardMode[] = [
  {
    id: 'overview',
    label: 'Overview',
    path: 'M 8 106 L 56 96 L 86 102 L 128 74 L 166 78 L 210 48 L 246 52 L 292 20',
    clipPolygon: 'polygon(3% 88%, 19% 80%, 29% 85%, 43% 62%, 55% 65%, 70% 40%, 82% 43%, 97% 17%, 97% 100%, 3% 100%)',
    peakX: 292,
    peakY: 20,
    metrics: [
      { label: 'API Routes', value: '186', fill: 88, tone: 'emerald' },
      { label: 'Migrations', value: '107', fill: 72, tone: 'amber' },
      { label: 'Uptime', value: '99.9%', fill: 94, tone: 'sky' },
    ],
  },
  {
    id: 'api',
    label: 'API Grid',
    path: 'M 8 98 L 52 84 L 94 88 L 138 58 L 176 62 L 222 36 L 258 38 L 292 16',
    clipPolygon: 'polygon(3% 82%, 17% 70%, 31% 73%, 46% 48%, 59% 52%, 74% 30%, 86% 32%, 97% 13%, 97% 100%, 3% 100%)',
    peakX: 292,
    peakY: 16,
    metrics: [
      { label: 'Endpoints', value: '186', fill: 92, tone: 'emerald' },
      { label: 'CI Gates', value: '60+', fill: 80, tone: 'amber' },
      { label: 'EVM Chains', value: '18', fill: 68, tone: 'sky' },
    ],
  },
  {
    id: 'agents',
    label: 'AI Flow',
    path: 'M 8 110 L 60 100 L 102 82 L 146 86 L 192 52 L 234 44 L 266 28 L 292 14',
    clipPolygon: 'polygon(3% 92%, 20% 83%, 34% 68%, 49% 72%, 64% 43%, 78% 37%, 89% 23%, 97% 12%, 97% 100%, 3% 100%)',
    peakX: 292,
    peakY: 14,
    metrics: [
      { label: 'Models', value: '9Router', fill: 84, tone: 'emerald' },
      { label: 'Program', value: '90-day', fill: 76, tone: 'amber' },
      { label: 'Delivery', value: 'Live', fill: 96, tone: 'sky' },
    ],
  },
  {
    id: 'deploy',
    label: 'Releases',
    path: 'M 8 102 L 48 92 L 96 78 L 136 82 L 184 56 L 226 58 L 260 32 L 292 22',
    clipPolygon: 'polygon(3% 85%, 16% 77%, 32% 65%, 45% 68%, 61% 47%, 75% 48%, 87% 27%, 97% 18%, 97% 100%, 3% 100%)',
    peakX: 292,
    peakY: 22,
    metrics: [
      { label: 'Products', value: '9 Live', fill: 90, tone: 'emerald' },
      { label: 'Schemas', value: '107', fill: 74, tone: 'amber' },
      { label: 'Status', value: 'Prod', fill: 95, tone: 'sky' },
    ],
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function NavIcon({ index }: { index: number }) {
  const paths = [
    'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    'M8 6l-5 6 5 6M16 6l5 6-5 6',
    'M12 3l8 4.5-8 4.5-8-4.5L12 3zM4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5',
    'M12 19V5M5 12l7-7 7 7',
  ];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[index] ?? paths[0]} />
    </svg>
  );
}

export function HeroAtmosphere() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { amount: 0.1 });
  const reduce = useReducedMotion();
  const active = inView && !reduce;

  return (
    <div ref={ref} className="hero-atmo" aria-hidden="true">
      <div className="hero-planet-arc">
        <motion.div
          className="hero-planet-flare"
          animate={active ? { rotate: [0, 26, 0], opacity: [0.65, 1, 0.65] } : { rotate: 8, opacity: 0.85 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="hero-horizon-wrap">
        <motion.div
          className="hero-horizon-beam"
          animate={active ? { opacity: [0.78, 1, 0.78], scaleX: [0.98, 1.02, 0.98] } : { opacity: 0.9, scaleX: 1 }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
}

export default function HeroDashboard() {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sceneRef, { amount: 0.15 });
  const reduce = useReducedMotion();
  const shouldAnimate = inView && !reduce;

  const [modeIndex, setModeIndex] = useState(0);
  const activeMode = MODES[modeIndex];

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.5 });

  const layer3X = useTransform(smoothX, [-1, 1], [10, -10]);
  const layer3Y = useTransform(smoothY, [-1, 1], [8, -8]);
  const layer2X = useTransform(smoothX, [-1, 1], [5, -5]);
  const layer2Y = useTransform(smoothY, [-1, 1], [4, -4]);
  const layer1X = useTransform(smoothX, [-1, 1], [-6, 6]);
  const layer1Y = useTransform(smoothY, [-1, 1], [-5, 5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={sceneRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="dash-scene"
      role="region"
      aria-label="Interactive animated 3D production telemetry dashboard"
    >
      <div className="dash-ambient-glow" aria-hidden="true" />

      {/* Back glass card (Layer 3) */}
      <motion.div
        className="dash-stack-layer dash-stack-back"
        aria-hidden="true"
        style={reduce ? undefined : { x: layer3X, y: layer3Y }}
        animate={shouldAnimate ? { y: [0, 5, 0] } : { y: 0 }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Mid glass card (Layer 2) */}
      <motion.div
        className="dash-stack-layer dash-stack-mid"
        aria-hidden="true"
        style={reduce ? undefined : { x: layer2X, y: layer2Y }}
        animate={shouldAnimate ? { y: [0, -4, 0] } : { y: 0 }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
      />

      {/* Front interactive glass dashboard (Layer 1) */}
      <motion.div
        className="dash-panel"
        style={reduce ? undefined : { x: layer1X, y: layer1Y }}
        animate={shouldAnimate ? { y: [0, -8, 0] } : { y: 0 }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="dash-specular" aria-hidden="true" />
        <div className="dash-rim-glow" aria-hidden="true" />

        <div className="dash-titlebar">
          <div className="dash-title-left">
            <motion.span
              className="dash-beacon-sky"
              aria-hidden="true"
              animate={shouldAnimate ? { opacity: [0.65, 1, 0.65], scale: [1, 1.18, 1] } : { opacity: 1, scale: 1 }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="dash-pill-bar" aria-hidden="true" />
          </div>
          <div className="dash-title-right">
            <span className="dash-pill-chip">{activeMode.label}</span>
          </div>
        </div>

        <div className="dash-body">
          <aside className="dash-side" aria-label="Dashboard view selector">
            <ul>
              {MODES.map((mode, index) => {
                const isActive = index === modeIndex;
                return (
                  <li key={mode.id}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setModeIndex(index)}
                      className={`dash-nav-btn ${isActive ? 'is-active' : ''}`}
                    >
                      <NavIcon index={index} />
                      <span>{mode.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className="dash-main">
            <div className="dash-chart-card">
              <div
                className="dash-area-glow"
                aria-hidden="true"
                style={{ clipPath: activeMode.clipPolygon }}
              />
              <svg
                className="dash-chart"
                viewBox="0 0 300 120"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <g className="dash-grid">
                  <line x1="0" y1="24" x2="300" y2="24" />
                  <line x1="0" y1="48" x2="300" y2="48" />
                  <line x1="0" y1="72" x2="300" y2="72" />
                  <line x1="0" y1="96" x2="300" y2="96" />
                  <line x1="50" y1="0" x2="50" y2="120" />
                  <line x1="100" y1="0" x2="100" y2="120" />
                  <line x1="150" y1="0" x2="150" y2="120" />
                  <line x1="200" y1="0" x2="200" y2="120" />
                  <line x1="250" y1="0" x2="250" y2="120" />
                </g>

                <motion.path
                  key={`glow-${activeMode.id}`}
                  d={activeMode.path}
                  className="dash-line-halo"
                  fill="none"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: EASE }}
                />

                <motion.path
                  key={`line-${activeMode.id}`}
                  d={activeMode.path}
                  className="dash-line"
                  fill="none"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: EASE }}
                />

                {shouldAnimate && (
                  <motion.path
                    d={activeMode.path}
                    className="dash-line-pulse"
                    fill="none"
                    strokeDasharray="28 360"
                    animate={{ strokeDashoffset: [388, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                  />
                )}

                <motion.circle
                  cx={activeMode.peakX}
                  cy={activeMode.peakY}
                  r="8"
                  className="dash-peak-ring"
                  animate={shouldAnimate ? { scale: [0.9, 1.45, 0.9], opacity: [0.65, 0.12, 0.65] } : { scale: 1, opacity: 0.4 }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: `${activeMode.peakX}px ${activeMode.peakY}px` }}
                />
                <circle cx={activeMode.peakX} cy={activeMode.peakY} r="3.6" className="dash-peak-dot" />
              </svg>
            </div>

            <div className="dash-cards">
              {activeMode.metrics.map((metric) => (
                <div key={metric.label} className={`dash-card dash-card-${metric.tone}`}>
                  <div className="dash-card-top">
                    <span className={`dash-card-dot dash-dot-${metric.tone}`} aria-hidden="true" />
                    <span className="dash-card-label">{metric.label}</span>
                  </div>
                  <strong className="dash-card-value">{metric.value}</strong>
                  <div className="dash-card-track" aria-hidden="true">
                    <motion.span
                      key={`${activeMode.id}-${metric.label}`}
                      className={`dash-card-fill dash-fill-${metric.tone}`}
                      initial={reduce ? false : { scaleX: 0 }}
                      animate={{ scaleX: metric.fill / 100 }}
                      transition={{ duration: 0.85, ease: EASE }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
