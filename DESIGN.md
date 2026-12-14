# DESIGN.md — Faisal Alfarizi Portfolio

## 1. Aesthetic Point of View
- **Archetype**: Obsidian Editorial Instrument (`v17` Midnight Slate & Warm Amber)
- **Domain Fit**: Solo AI-Native Product Builder portfolio showcasing live shipped products (BinaHub, AMS, SLJ, WUUS, MultiChainGM, Veloprome, tiny-chess-4k)
- **Reference World**: Anodized dark aerospace instrument console paired with warm amber drafting hairlines and luminous emerald production telemetry
- **Surface Polarity**: Architectural Dark (`#070b13` canvas, `#0d1425` elevated surface)
- **Density**: Balanced Editorial Technical

## 2. Color Tokens (90% Neutral / 10% Accent)
- `--bg-canvas`: `#070b13` — Primary midnight obsidian canvas
- `--bg-surface`: `#0d1425` — Elevated cards, panels, and navigation surfaces
- `--bg-subtle`: `#141d33` — Interactive wells, hover rows, and pill badges
- `--fg-primary`: `#f5efe2` — Warm bone primary ink (`17.19:1` AAA contrast on canvas)
- `--fg-secondary`: `#c9c2b2` — Secondary prose and descriptions (`10.35:1` AAA contrast on surface)
- `--fg-muted`: `#a5a194` — Index numbers, captions, and metadata (`7.10:1` AAA contrast on surface)
- `--border-hairline`: `rgba(245, 239, 226, 0.12)` — 1px structural dividers
- `--border-strong`: `rgba(242, 184, 121, 0.42)` — Interactive focus/hover borders
- `--accent`: `#f2b879` — Warm amber signal accent (`<= 10%` viewport)
- `--accent-fg`: `#070b13` — High-contrast ink on `--accent` (`11.17:1` AAA contrast)
- `--signal-live`: `#34d399` — Emerald production status telemetry

## 3. Typography & Optical Rules
- **Display & UI Font**: `system-ui, -apple-system, 'Segoe UI', sans-serif` — zero external blocking font requests, `tracking: -0.025em`, `leading: 1.06` on display, `max-width: 64ch` on prose
- **Editorial Accent**: `'Georgia', serif` italic reserved solely for the single hero emphasis phrase
- **Monospace Font**: `ui-monospace, 'Cascadia Code', Consolas, monospace` — `tabular-nums` on figures, route counts, axis ticks, and numbered indices
- **Scale Budget**: Six calibrated fluid sizes (`xs` 12px, `sm` 14px, `base` 16px, `lg` 20px, `2xl` 32–44px, `display` 40–60px) and 4 weights (`400`, `500`, `600`, `700`)

## 4. Spatial Grid & Geometry
- **Max Container**: `72rem` (`1152px`) with `clamp(1.125rem, 3vw, 2rem)` horizontal gutter
- **Primary Layout Motif**: Split hero combining builder proof + stats with a 3-layer code-built animated 3D glass dashboard (`HeroDashboard`), followed by 3D product carousel, 12-col skills bento, 0–200 evidence chart, compact process list, and correspondence ledger
- **Corner Radius Scale**: `8px` controls, `12px` inner chart/stat frames, `18px–24px` outer showcase cards
- **Blur Budget**: Maximum 1 `backdrop-blur-md` surface (`header.topbar`) with solid `#070b13` fallback; panels rely on tonal steps and 1px hairline borders

## 5. Motion & Affordances
- **Curve & Timing**: `cubic-bezier(0.22, 1, 0.36, 1)` — `180ms` explicit property transitions, calm offscreen-paused object motion in `HeroDashboard`, full `@media (prefers-reduced-motion: reduce)` pause
- **Interactive States**: Minimum `44x44px` tap targets on all links, arrows, dots, and buttons; `2px` `--accent` `:focus-visible` ring with `3px` offset

## 6. Anti-Patterns Specific to This Portfolio
- Never rely on raster hero backdrops when interactive code-crafted telemetry objects can represent live systems directly.
- Never hide navigation controls on mobile viewports without providing an accessible menu toggle.
- Never load external blocking webfont chains or leave unused 3D library code that breaks offline builds.
