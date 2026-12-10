import React from 'react';

/* v16 hero visual: glass production dashboard, built in code so every
   label and number stays sharp. Tilted in 3D like the reference. */

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const NAV = [
  { label: 'Overview', d: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', active: true },
  { label: 'Tasks', d: 'M5 6l2 2 4-4M5 12l2 2 4-4M13 6h6M13 12h6M13 18h6', active: false },
  { label: 'Modules', d: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5', active: false },
  { label: 'API', d: 'M8 6l-5 6 5 6M16 6l5 6-5 6', active: false },
  { label: 'Deploy', d: 'M12 19V5M5 12l7-7 7 7', active: false },
];

export default function HeroDashboard() {
  return (
    <div className="dash-scene" aria-hidden="true">
      <div className="dash-ghost" />
      <div className="dash-panel">
        <div className="dash-titlebar">
          <span className="dash-dot dash-dot-r" />
          <span className="dash-dot dash-dot-y" />
          <span className="dash-dot dash-dot-g" />
        </div>
        <div className="dash-body">
          <aside className="dash-side">
            <p className="dash-side-head">
              <Icon d="M15 5l-7 7 7 7" /> Project
            </p>
            <ul>
              {NAV.map((item) => (
                <li key={item.label} className={item.active ? 'is-active' : undefined}>
                  <Icon d={item.d} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </aside>
          <div className="dash-main">
            <div className="dash-chart-card">
              <div className="dash-chart-head">
                <span className="dash-live-dot" />
                <span>Production</span>
              </div>
              <svg className="dash-chart" viewBox="0 0 320 110" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="dashFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g className="dash-grid">
                  <line x1="0" y1="28" x2="320" y2="28" />
                  <line x1="0" y1="56" x2="320" y2="56" />
                  <line x1="0" y1="84" x2="320" y2="84" />
                </g>
                <path className="dash-area" fill="url(#dashFill)"
                  d="M0 96 C 40 92, 60 78, 92 80 C 124 82, 140 64, 172 66 C 204 68, 216 48, 248 40 C 276 33, 298 22, 320 12 L320 110 L0 110 Z" />
                <path className="dash-line" fill="none"
                  d="M0 96 C 40 92, 60 78, 92 80 C 124 82, 140 64, 172 66 C 204 68, 216 48, 248 40 C 276 33, 298 22, 320 12" />
              </svg>
              <div className="dash-uptime">
                <span>Uptime</span>
                <strong>99.9%</strong>
              </div>
            </div>
            <div className="dash-cards">
              <div className="dash-card">
                <span>API Routes</span>
                <strong>186</strong>
              </div>
              <div className="dash-card">
                <span>Migrations</span>
                <strong>107</strong>
              </div>
              <div className="dash-card">
                <span>Environment</span>
                <strong className="dash-env">
                  <span className="dash-live-dot" /> Production
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
