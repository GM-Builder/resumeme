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
              <div className="dash-chart-row">
                <svg className="dash-chart" viewBox="0 0 300 122" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="dashFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <g className="dash-grid">
                    <line x1="0" y1="30" x2="300" y2="30" />
                    <line x1="0" y1="61" x2="300" y2="61" />
                    <line x1="0" y1="92" x2="300" y2="92" />
                    <line x1="60" y1="0" x2="60" y2="122" />
                    <line x1="120" y1="0" x2="120" y2="122" />
                    <line x1="180" y1="0" x2="180" y2="122" />
                    <line x1="240" y1="0" x2="240" y2="122" />
                  </g>
                  <path className="dash-area" fill="url(#dashFill)"
                    d="M2 104 C 28 100, 46 84, 72 86 C 98 88, 110 68, 136 70 C 162 72, 176 52, 204 46 C 230 40, 262 30, 298 20 L298 122 L2 122 Z" />
                  <path className="dash-line" fill="none"
                    d="M2 104 C 28 100, 46 84, 72 86 C 98 88, 110 68, 136 70 C 162 72, 176 52, 204 46 C 230 40, 262 30, 298 20" />
                </svg>
                <div className="dash-uptime">
                  <span>Uptime</span>
                  <strong>99.9%</strong>
                </div>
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
