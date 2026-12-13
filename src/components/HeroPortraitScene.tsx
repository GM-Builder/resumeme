import React, { useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

type StudioMood = 'spotlight' | 'shadow';

const STUDIO_MOODS: Record<
  StudioMood,
  {
    label: string;
    code: string;
    shirtFill: string;
    shirtShade: string;
    collarHighlight: string;
    wallBgStart: string;
    wallBgEnd: string;
    beamOpacity: number;
    shadowOffsetX: number;
  }
> = {
  spotlight: {
    label: 'Pose 01 · Light',
    code: 'SVG · 01',
    shirtFill: '#dce4ef',
    shirtShade: '#b8c4d4',
    collarHighlight: '#eef3fa',
    wallBgStart: '#151f2e',
    wallBgEnd: '#0a0f18',
    beamOpacity: 0.36,
    shadowOffsetX: 28,
  },
  shadow: {
    label: 'Pose 02 · Noir',
    code: 'SVG · 02',
    shirtFill: '#1a2333',
    shirtShade: '#111826',
    collarHighlight: '#2b3950',
    wallBgStart: '#101622',
    wallBgEnd: '#080c14',
    beamOpacity: 0.22,
    shadowOffsetX: 40,
  },
};

const WATCH_TICKS = Array.from({ length: 12 }, (_, idx) => {
  const angle = (idx * 30 * Math.PI) / 180;
  return {
    x1: Math.cos(angle) * 7.2,
    y1: Math.sin(angle) * 7.2,
    x2: Math.cos(angle) * 9.2,
    y2: Math.sin(angle) * 9.2,
    major: idx % 3 === 0,
  };
});

const BEAM_MOTES = [
  { cx: 108, cy: 96, r: 1.5, dy: -12, duration: 6.2, delay: 0 },
  { cx: 136, cy: 162, r: 1.2, dy: -10, duration: 5.4, delay: 1.1 },
  { cx: 244, cy: 138, r: 1.6, dy: -14, duration: 7.0, delay: 0.6 },
  { cx: 268, cy: 202, r: 1.2, dy: -9, duration: 5.8, delay: 1.9 },
];

const HeroPortraitScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = isInView && !prefersReducedMotion;

  const [mood, setMood] = useState<StudioMood>('spotlight');
  const activeMood = STUDIO_MOODS[mood];

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20, mass: 0.5 });

  const shadowParallaxX = useTransform(smoothX, [-1, 1], [10, -10]);
  const shadowParallaxY = useTransform(smoothY, [-1, 1], [6, -6]);
  const torsoParallaxX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const torsoParallaxY = useTransform(smoothY, [-1, 1], [-3, 3]);
  const headParallaxX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const headParallaxY = useTransform(smoothY, [-1, 1], [-5, 5]);
  const foreParallaxX = useTransform(smoothX, [-1, 1], [-11, 11]);
  const foreParallaxY = useTransform(smoothY, [-1, 1], [-7, 7]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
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

  const toggleMood = () => {
    setMood((prev) => (prev === 'spotlight' ? 'shadow' : 'spotlight'));
  };

  return (
    <figure
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-full rounded-xl border border-neutral-700/60 bg-[#0a0f18] overflow-hidden select-none flex flex-col justify-between"
      aria-label="Code-built animated portrait of Faisal Alfarizi in a tailored suit, wire-frame glasses, and wristwatch"
    >
      <div className="relative w-full flex-1 aspect-[380/440] min-h-[280px]">
        <svg
          viewBox="0 0 380 440"
          className="w-full h-full block"
          role="img"
          aria-labelledby="hero-portrait-title hero-portrait-desc"
          preserveAspectRatio="xMidYMin slice"
        >
        <title id="hero-portrait-title">
          Code-recreated studio portrait of Faisal Alfarizi
        </title>
        <desc id="hero-portrait-desc">
          Editorial SVG studio portrait featuring a diagonal spotlight beam, cast wall shadow, tailored dark suit, round wire-frame glasses with animated lens reflection, lapel pose, and live ticking wristwatch.
        </desc>

        <defs>
          <linearGradient id="studioWallGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={activeMood.wallBgStart} />
            <stop offset="100%" stopColor={activeMood.wallBgEnd} />
          </linearGradient>

          <radialGradient id="studioSpotlight" cx="38%" cy="32%" r="60%">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity={activeMood.beamOpacity} />
            <stop offset="48%" stopColor="#14b8a6" stopOpacity={activeMood.beamOpacity * 0.25} />
            <stop offset="100%" stopColor="#0a0f18" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="beamConeGrad" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#2dd4bf" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0a0f18" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="suitBodyGrad" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#283346" />
            <stop offset="45%" stopColor="#171f2d" />
            <stop offset="100%" stopColor="#0d131d" />
          </linearGradient>

          <linearGradient id="suitLapelGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#324056" />
            <stop offset="100%" stopColor="#192232" />
          </linearGradient>

          <linearGradient id="skinToneGrad" x1="0.2" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#b8c2d0" />
            <stop offset="55%" stopColor="#818d9f" />
            <stop offset="100%" stopColor="#465163" />
          </linearGradient>

          <linearGradient id="hairGrad" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#1e2736" />
            <stop offset="55%" stopColor="#0e141f" />
            <stop offset="100%" stopColor="#070a10" />
          </linearGradient>

          <linearGradient id="glassesGlintGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="45%" stopColor="#e2f8f5" stopOpacity="0.6" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <pattern id="studioGridPattern" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(148, 163, 184, 0.06)"
              strokeWidth="0.8"
            />
          </pattern>

          <filter id="softShadowBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>

          <clipPath id="lensClipLeft">
            <circle cx="171" cy="126" r="14" />
          </clipPath>
          <clipPath id="lensClipRight">
            <circle cx="207" cy="126" r="14" />
          </clipPath>
        </defs>

        {/* Object 1: Studio Wall & Architectural Framing Grid */}
        <g aria-hidden="true">
          <rect x="0" y="0" width="380" height="440" fill="url(#studioWallGrad)" />
          <rect x="0" y="0" width="380" height="440" fill="url(#studioGridPattern)" />
          <rect x="0" y="382" width="380" height="58" fill="#070b12" opacity="0.65" />
          <line x1="0" y1="382" x2="380" y2="382" stroke="rgba(148, 163, 184, 0.14)" strokeWidth="1" />

          {/* Corner architectural registration ticks */}
          <path d="M 18 26 L 18 18 L 26 18" fill="none" stroke="rgba(45, 212, 191, 0.45)" strokeWidth="1.2" />
          <path d="M 354 18 L 362 18 L 362 26" fill="none" stroke="rgba(45, 212, 191, 0.45)" strokeWidth="1.2" />
          <path d="M 18 414 L 18 422 L 26 422" fill="none" stroke="rgba(148, 163, 184, 0.25)" strokeWidth="1.2" />
          <path d="M 354 422 L 362 422 L 362 414" fill="none" stroke="rgba(148, 163, 184, 0.25)" strokeWidth="1.2" />
        </g>

        {/* Object 2: Animated Studio Spotlight & Diagonal Light Cone */}
        <g transform="translate(164, 176)" aria-hidden="true">
          <motion.g
            animate={
              shouldAnimate
                ? {
                    opacity: [0.88, 1, 0.88],
                    scale: [1, 1.035, 1],
                  }
                : { opacity: 0.95, scale: 1 }
            }
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '0px 0px' }}
          >
            <circle cx="0" cy="0" r="190" fill="url(#studioSpotlight)" />
            <polygon points="-174,-186 -9,-186 166,184 -109,214" fill="url(#beamConeGrad)" />
          </motion.g>
        </g>

        {/* Subtle Light Motes Inside Spotlight Cone */}
        <g aria-hidden="true">
          {BEAM_MOTES.map((mote, index) => (
            <motion.circle
              key={index}
              cx={mote.cx}
              cy={mote.cy}
              r={mote.r}
              fill="#cbd5e1"
              animate={
                shouldAnimate
                  ? { y: [0, mote.dy, 0], opacity: [0.15, 0.48, 0.15] }
                  : { y: 0, opacity: 0.25 }
              }
              transition={{
                duration: mote.duration,
                repeat: Infinity,
                delay: mote.delay,
                ease: 'easeInOut',
              }}
            />
          ))}
        </g>

        {/* Object 3: Dynamic Cast Shadow on Studio Wall */}
        <motion.g aria-hidden="true" style={{ x: shadowParallaxX, y: shadowParallaxY }}>
          <motion.g
            animate={
              shouldAnimate
                ? {
                    x: [activeMood.shadowOffsetX, activeMood.shadowOffsetX + 5, activeMood.shadowOffsetX],
                    opacity: [0.46, 0.56, 0.46],
                  }
                : { x: activeMood.shadowOffsetX, opacity: 0.5 }
            }
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            filter="url(#softShadowBlur)"
          >
            <ellipse cx="195" cy="126" rx="34" ry="44" fill="#04060b" />
            <path
              d="M 122 204 C 138 188, 168 184, 196 184 C 228 184, 260 194, 276 218 L 296 392 L 106 392 Z"
              fill="#04060b"
            />
          </motion.g>
        </motion.g>

        {/* Object 4: Tailored Suit Jacket, Shirt & Torso */}
        <motion.g style={{ x: torsoParallaxX, y: torsoParallaxY }}>
          <motion.g
            animate={shouldAnimate ? { y: [0, -3, 0] } : { y: 0 }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Neck */}
            <path d="M 164 164 L 214 164 L 222 208 L 154 208 Z" fill="url(#skinToneGrad)" />
            <path
              d="M 164 164 C 176 176, 198 176, 212 164 L 214 176 C 194 186, 174 184, 163 175 Z"
              fill="#2b3444"
              opacity="0.65"
            />

            {/* Inner Crew-Neck Shirt */}
            <path
              d="M 152 198 C 172 188, 206 188, 224 198 L 212 318 L 172 326 L 150 250 Z"
              fill={activeMood.shirtFill}
            />
            <path
              d="M 160 196 C 176 208, 200 208, 218 196"
              fill="none"
              stroke={activeMood.collarHighlight}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 186 214 L 194 318 L 172 326 L 166 248 Z"
              fill={activeMood.shirtShade}
              opacity="0.55"
            />

            {/* Suit Jacket Body */}
            <path
              d="M 156 190 L 104 206 C 88 212, 82 228, 76 260 L 66 362 L 96 364 L 106 444 L 266 444 L 278 394 L 306 376 C 314 358, 304 300, 290 236 C 284 212, 272 202, 250 196 L 218 188 L 180 326 L 156 190 Z"
              fill="url(#suitBodyGrad)"
            />

            {/* Subtle Studio Rim Highlight on Suit Shoulders */}
            <path
              d="M 156 190 L 104 206 C 90 212, 83 226, 78 256"
              fill="none"
              stroke="#94a3b8"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M 222 190 L 254 198 C 272 204, 282 214, 288 238"
              fill="none"
              stroke="#14b8a6"
              strokeOpacity="0.38"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Left & Right Notched Lapels */}
            <path
              d="M 156 190 L 140 202 L 154 226 L 144 234 L 172 326 L 180 326 Z"
              fill="url(#suitLapelGrad)"
              stroke="rgba(148, 163, 184, 0.25)"
              strokeWidth="0.8"
            />
            <path
              d="M 218 188 L 236 202 L 222 226 L 232 234 L 184 328 L 180 326 Z"
              fill="url(#suitLapelGrad)"
              stroke="rgba(148, 163, 184, 0.3)"
              strokeWidth="0.8"
            />

            {/* Breast Pocket Welt & Waist Flap Pocket */}
            <path
              d="M 212 254 L 248 258 L 247 264 L 211 260 Z"
              fill="#283549"
              stroke="rgba(148, 163, 184, 0.25)"
              strokeWidth="0.7"
            />
            <path
              d="M 208 352 L 260 344 L 262 356 L 208 364 Z"
              fill="#131a26"
              stroke="rgba(148, 163, 184, 0.22)"
              strokeWidth="0.8"
            />

            {/* Suit Jacket Button & Center Seam */}
            <line x1="176" y1="326" x2="174" y2="442" stroke="#0a0e16" strokeWidth="1.5" />
            <circle cx="177" cy="340" r="4.8" fill="#0c111a" stroke="#64748b" strokeWidth="1" />
            <circle cx="177" cy="340" r="1.4" fill="#94a3b8" />

            {/* Left Arm tucked into pocket */}
            <path
              d="M 272 214 C 292 252, 304 316, 294 352 C 288 370, 268 386, 246 394 L 238 374 C 254 366, 264 352, 268 340 C 272 316, 264 274, 254 246"
              fill="#141b28"
              stroke="rgba(148, 163, 184, 0.16)"
              strokeWidth="1"
            />
            <path
              d="M 244 374 C 234 378, 228 388, 234 398 L 252 396 Z"
              fill="url(#skinToneGrad)"
              opacity="0.85"
            />
          </motion.g>
        </motion.g>

        {/* Object 5: Sculpted Portrait Head, Swept Hair & Facial Planes */}
        <motion.g style={{ x: headParallaxX, y: headParallaxY }}>
          <g transform="translate(188, 168)">
            <motion.g
              animate={
                shouldAnimate
                  ? {
                      y: [0, -2.5, 0],
                      rotate: [-0.8, 0.8, -0.8],
                    }
                  : { y: 0, rotate: 0 }
              }
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '0px 0px' }}
            >
              <g transform="translate(-188, -168)">
                {/* Left Ear */}
                <path
                  d="M 148 118 C 141 118, 140 136, 149 140 Z"
                  fill="#707c8e"
                  stroke="#364152"
                  strokeWidth="0.8"
                />

                {/* Face Base & Jawline */}
                <path
                  d="M 150 96 C 150 74, 224 72, 226 104 C 228 134, 222 158, 206 168 C 192 177, 174 176, 162 164 C 151 152, 148 130, 150 96 Z"
                  fill="url(#skinToneGrad)"
                />

                {/* Right Cheek & Jaw Shadow Plane */}
                <path
                  d="M 206 100 C 222 106, 224 146, 204 166 C 194 173, 182 174, 174 168 C 194 160, 208 138, 206 100 Z"
                  fill="#283140"
                  opacity="0.45"
                />

                {/* Swept Hair */}
                <path
                  d="M 146 118 C 142 96, 146 72, 166 62 C 188 52, 218 58, 228 80 C 234 94, 232 112, 226 122 C 223 108, 214 96, 198 95 C 180 94, 166 102, 156 106 C 152 112, 150 118, 146 118 Z"
                  fill="url(#hairGrad)"
                />
                <path
                  d="M 164 72 C 182 65, 204 68, 218 82"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.55"
                />
                <path
                  d="M 156 86 C 174 78, 198 80, 214 90"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.6"
                />

                {/* Calm Brows, Downcast Eyes & Nose/Mouth Contour */}
                <path d="M 160 116 Q 171 112 180 116" fill="none" stroke="#1e293b" strokeWidth="2.1" strokeLinecap="round" />
                <path d="M 198 116 Q 208 112 217 116" fill="none" stroke="#1e293b" strokeWidth="2.1" strokeLinecap="round" />

                <path d="M 163 125 Q 171 128 179 125" fill="none" stroke="#18202c" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M 199 125 Q 207 128 215 125" fill="none" stroke="#18202c" strokeWidth="1.8" strokeLinecap="round" />

                <path d="M 189 124 L 188 140 Q 190 144 195 141" fill="none" stroke="#364152" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M 178 152 Q 189 156 200 151" fill="none" stroke="#2c3647" strokeWidth="1.8" strokeLinecap="round" />

                {/* Object 6: Round Wire-Frame Glasses + Animated Specular Glint */}
                <g>
                  <circle
                    cx="171"
                    cy="126"
                    r="14"
                    fill="rgba(20, 184, 166, 0.08)"
                    stroke="#cbd5e1"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="207"
                    cy="126"
                    r="14"
                    fill="rgba(20, 184, 166, 0.08)"
                    stroke="#cbd5e1"
                    strokeWidth="1.5"
                  />
                  <path d="M 185 125 Q 189 122 193 125" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
                  <line x1="150" y1="122" x2="157" y2="124" stroke="#94a3b8" strokeWidth="1.3" />
                  <line x1="221" y1="124" x2="227" y2="121" stroke="#94a3b8" strokeWidth="1.3" />

                  {/* Glint on Left Lens */}
                  <g clipPath="url(#lensClipLeft)">
                    <g transform="rotate(24 171 126)">
                      <motion.rect
                        x="148"
                        y="102"
                        width="12"
                        height="48"
                        fill="url(#glassesGlintGrad)"
                        animate={
                          shouldAnimate
                            ? { x: [-16, 46, 46], opacity: [0, 0.9, 0] }
                            : { x: 14, opacity: 0.4 }
                        }
                        transition={{
                          duration: 4.5,
                          repeat: Infinity,
                          repeatDelay: 2.5,
                          ease: 'easeInOut',
                        }}
                      />
                    </g>
                  </g>

                  {/* Glint on Right Lens */}
                  <g clipPath="url(#lensClipRight)">
                    <g transform="rotate(24 207 126)">
                      <motion.rect
                        x="184"
                        y="102"
                        width="12"
                        height="48"
                        fill="url(#glassesGlintGrad)"
                        animate={
                          shouldAnimate
                            ? { x: [-16, 46, 46], opacity: [0, 0.9, 0] }
                            : { x: 14, opacity: 0.4 }
                        }
                        transition={{
                          duration: 4.5,
                          repeat: Infinity,
                          repeatDelay: 2.5,
                          delay: 0.14,
                          ease: 'easeInOut',
                        }}
                      />
                    </g>
                  </g>
                </g>
              </g>
            </motion.g>
          </g>
        </motion.g>

        {/* Object 7 & 8: Articulated Right Arm/Hand Adjusting Lapel + Live Wristwatch */}
        <motion.g style={{ x: foreParallaxX, y: foreParallaxY }}>
          <g transform="translate(86, 306)">
            <motion.g
              animate={
                shouldAnimate
                  ? {
                      rotate: [-1.1, 1.1, -1.1],
                      y: [0, -2, 0],
                    }
                  : { rotate: 0, y: 0 }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '0px 0px' }}
            >
              <g transform="translate(-86, -306)">
                {/* Right Forearm Sleeve */}
                <path
                  d="M 76 260 C 66 296, 66 318, 86 322 C 102 325, 118 312, 130 298 L 110 274 C 102 284, 94 286, 92 268"
                  fill="#141c29"
                  stroke="rgba(148, 163, 184, 0.25)"
                  strokeWidth="1"
                />

                {/* Shirt Cuff Peek */}
                <path
                  d="M 110 274 L 122 268 L 134 294 L 122 300 Z"
                  fill={activeMood.shirtFill}
                  opacity="0.9"
                />

                {/* Hand Adjusting Blazer Lapel */}
                <path
                  d="M 124 274 C 134 260, 152 246, 174 246 C 180 246, 184 252, 178 258 L 172 264 C 180 264, 184 270, 176 276 C 182 278, 182 284, 173 288 C 176 292, 172 298, 160 298 C 146 298, 134 296, 126 292 Z"
                  fill="url(#skinToneGrad)"
                  stroke="#364152"
                  strokeWidth="0.9"
                />
                <path d="M 156 260 L 176 259" stroke="#3d4758" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M 158 270 L 178 270" stroke="#3d4758" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M 158 280 L 175 280" stroke="#3d4758" strokeWidth="1.2" strokeLinecap="round" />

                {/* Object 8: Metallic Wristwatch centered at (122, 286) */}
                <g transform="translate(122, 286)">
                  <path d="M -8 -11 L 4 -16 L 12 9 L 0 15 Z" fill="#0b0f17" stroke="#475569" strokeWidth="0.7" />
                  <circle cx="0" cy="0" r="11.5" fill="#1e293b" stroke="#cbd5e1" strokeWidth="1.4" />
                  <circle cx="0" cy="0" r="9.6" fill="#090d14" />
                  <rect x="11" y="-1.5" width="2.2" height="3" rx="0.6" fill="#cbd5e1" />

                  {WATCH_TICKS.map((tick, i) => (
                    <line
                      key={i}
                      x1={tick.x1}
                      y1={tick.y1}
                      x2={tick.x2}
                      y2={tick.y2}
                      stroke={tick.major ? '#e2e8f0' : '#64748b'}
                      strokeWidth={tick.major ? 1.1 : 0.7}
                    />
                  ))}

                  <line x1="0" y1="0" x2="0" y2="-5.5" stroke="#e2e8f0" strokeWidth="1.3" strokeLinecap="round" />
                  <line x1="0" y1="0" x2="5.5" y2="1.5" stroke="#cbd5e1" strokeWidth="1.1" strokeLinecap="round" />

                  <motion.g
                    animate={shouldAnimate ? { rotate: [0, 360] } : { rotate: 45 }}
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: '0px 0px' }}
                  >
                    <circle cx="0" cy="0" r="9" fill="none" stroke="none" />
                    <line x1="0" y1="2" x2="0" y2="-8" stroke="#2dd4bf" strokeWidth="1" strokeLinecap="round" />
                  </motion.g>
                  <circle cx="0" cy="0" r="1.4" fill="#2dd4bf" />
                </g>
              </g>
            </motion.g>
          </g>
        </motion.g>
      </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 px-3 py-2 border-t border-neutral-800/80 bg-[#0a0f18]/90 text-xs font-mono">
        <span className="text-neutral-300 tracking-wider uppercase whitespace-nowrap">
          {activeMood.code}
        </span>
        <button
          type="button"
          onClick={toggleMood}
          aria-pressed={mood === 'shadow'}
          aria-label={`Switch hero studio lighting scene (current: ${activeMood.label})`}
          className="min-h-[44px] px-2.5 sm:px-3 py-2 rounded-lg border border-teal-400/40 bg-teal-400/10 text-teal-300 hover:bg-teal-400/20 hover:border-teal-300 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0f18]"
        >
          {activeMood.label}
        </button>
      </div>
    </figure>
  );
};

export default HeroPortraitScene;
