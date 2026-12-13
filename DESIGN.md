# DESIGN.md — Faisal Alfarizi Portfolio

## 1. Aesthetic Point of View
- **Archetype**: Obsidian Technical Studio (derived from `instrument`)
- **Domain Fit**: Personal engineering portfolio for an AI-Native Product Builder shipping full-stack web applications and AI automation workflows end to end
- **Reference World**: Anodized dark studio drafting board with calibrated teal telemetry ink and architectural hairlines
- **Surface Polarity**: Dual theme with Architectural Obsidian Dark default (`#0a0f18`) and Mineral Daylight Light toggle (`#f6f8fa`)
- **Density**: Balanced Editorial Technical

## 2. Color Tokens (90% Neutral / 10% Accent)
- `--bg-canvas`: `#0a0f18` — Primary page background (Light: `#f6f8fa`)
- `--bg-surface`: `#111827` — Elevated cards and panels (Light: `#ffffff`)
- `--bg-subtle`: `#182234` — Interactive wells, tags, and hover surfaces (Light: `#eaeff5`)
- `--fg-primary`: `#f4f6f8` — Primary display and heading ink (>= 16:1 contrast on canvas/surface; Light: `#0f172a`)
- `--fg-secondary`: `#cbd5e1` — Body prose and descriptions (>= 11:1 contrast; Light: `#334155`)
- `--fg-muted`: `#96a5b9` — Metadata, captions, and timestamps (>= 7:1 contrast on surface; Light: `#475569`)
- `--border-hairline`: `rgba(244, 246, 248, 0.12)` — 1px structural dividers (Light: `rgba(15, 23, 42, 0.12)`)
- `--border-strong`: `rgba(45, 212, 191, 0.38)` — Active and interactive hover borders (Light: `rgba(13, 110, 102, 0.38)`)
- `--accent`: `#2dd4bf` — Single deliberate primary action and signal hue <= 10% viewport (Light: `#0d6e66`)
- `--accent-fg`: `#071318` — Foreground ink on `--accent` (>= 10:1 contrast; Light: `#ffffff` at 6.11:1)
- `--accent-ink`: `#2dd4bf` — High-contrast accent text on dark canvas/surface (Light: `#0d6e66`)

## 3. Typography & Optical Rules
- **Display & UI Font**: `system-ui, -apple-system, 'Segoe UI', sans-serif` — zero external font network chain, zero FOIT/CLS, up to 4 weights (`400`, `500`, `600`, `700`), `tracking: -0.03em`, `leading: 1.06` on display, `max-width: 64ch` and `leading: 1.65` on prose
- **Monospace Font**: `ui-monospace, 'Cascadia Code', Consolas, monospace` — `tabular-nums` on metrics, indices, dates, and code snippets
- **Scale Budget**: At most 6 rendered sizes per view (`xs` 12px, `sm` 14px, `base` 16px, `lg` 18px, `2xl` 24-28px, `display` 36-56px)

## 4. Spatial Grid & Geometry
- **Max Container**: `72rem` (`1152px`) with `clamp(1.25rem, 3.5vw, 3rem)` horizontal padding
- **Primary Layout Motif**: Hero 2fr/1fr split pairing builder narrative with code-recreated animated studio portrait; alternating tonal panels, 1px hairline specification columns, and clean multi-column grids
- **Corner Radius Scale**: `8px` controls (`0.5rem`), `12px` inner frames (`0.75rem`), `16px` outer hero/section containers (`1rem`, `R_outer = R_inner + padding`)
- **Blur Budget**: Maximum 1 active `backdrop-blur-md` surface per view (scrolled sticky navbar, with solid `rgba` non-blur fallback). Cards and panels rely on solid tonal steps (`--bg-surface` / `--bg-subtle`) and 1px hairlines.

## 5. Motion & Affordances
- **Curve & Timing**: `cubic-bezier(0.22, 1, 0.36, 1)` — `150ms` explicit property transitions (`color`, `background-color`, `border-color`, `transform`), never `transition-all`
- **Motion Discipline**: One cohesive studio motion language (pointer parallax + calm ambient loops in `HeroPortraitScene` that pause offscreen and under `@media (prefers-reduced-motion: reduce)`)
- **Interactive States**: Minimum `44x44px` tap targets, `translateY(1px)` active press, crisp border contrast hover (no rubbery card scaling), and `2px` `--accent-ink` `:focus-visible` ring with `2px` offset

## 6. Anti-Patterns Specific to This Portfolio
- Never wrap headings in rainbow gradient text clips or introduce indigo/purple/pink decorative gradients or floating `blur-3xl` orbs.
- Never hide above-the-fold hero content behind artificial splash delays, `opacity: 0` traps, or `hidden lg:block` breakpoints.
- Never use decorative emojis as section/card markers, unverified placeholder metrics, or unattributed `John Doe` stubs.
