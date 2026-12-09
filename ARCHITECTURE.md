# Ashish N — Cinematic Cyber-Ops Portfolio (`ashish-cyber-ops`)

## 1. Overview & Tech Stack
- **Framework**: Next.js 14 (App Router, TypeScript, Tailwind CSS)
- **Animation & Scroll**: GSAP 3 + `ScrollTrigger` + `Lenis` (`lerp: 0.08`, synced via `gsap.ticker`, `lagSmoothing(0)`)
- **3D & Audio**: Three.js (`@react-three/fiber`, `@react-three/drei`) for the interactive 3D Arsenal keyboard + `react-sounds` / `howler` for tactile SFX
- **Fonts (`next/font/google`)**: `Space Grotesk` (display), `Inter` (body), `JetBrains Mono` (HUD/labels)
- **Deploy & CI/CD**: Vercel (`vercel.json`) + GitHub Actions (`.github/workflows/ci.yml`)

## 2. Design Tokens
- Background: `#05070D` | Surface: `#0B1020`
- Text: `#E6EAF2` | Muted: `#8A93A6`
- Accents: Cyan `#00E5FF`, Violet `#7C3AED`, Warning `#FF3B5C`
- Subtle 2% scanline overlay (`.scanlines`) and glassmorphism cards (`.cyber-card`)

## 3. Architecture & File Map
- `src/data/content.ts` — Single source of truth for Hero, About, Stats, Skills, Experience, 14 Projects, 14 Certifications (with `/certificates/*.jpg` paths), Leadership, and Contact.
- `src/components/Scene00Boot.tsx` — Minimal `ASHISH N.` monogram curtain preloader waiting for initial frames.
- `src/components/Navbar.tsx` — Fixed `72px` header with `AN.` badge, brand-colored social icons, `Resume` download pill, desktop Pill Navigation, and mobile Floating Capsule Menu.
- `src/components/SmoothScroll.tsx` — Lenis + `ScrollTrigger` sync + bidirectional `.scroll-reveal` fade-in/fade-out.
- `src/components/HudAndProgress.tsx` — Top `2px` cyan scroll progress bar, bottom-left live HUD (`0X // SCENE · XX%`), and custom diamond-reticle cursor.
- `src/components/scenes/Scene01Identity.tsx` — Pinned `600vh` (`end: '+=500%'`) `<canvas>` head sequence (`79` frames in `/public/frames/head/001.jpg–079.jpg`) decoded via `createImageBitmap`, `rAF` easing (`0.12`), 2D particle field, and 5 scroll-synced chapters (Hero → About → Stats → What I Do → Scale/Fade).
- `src/components/scenes/Scene02Arsenal.tsx` + `src/components/three/SkillsKeyboard3D.tsx` — Live HUD + 25-key Three.js `RoundedBox` 3D keyboard with `OrbitControls` and `react-sounds` SFX.
- `src/components/scenes/Scene03Missions.tsx` — Two-column editorial Experience ledger with `GridBeam` canvas background.
- `src/components/scenes/Scene04Projects.tsx` — 14-project Bento Grid linking to dedicated `/projects/[slug]` pages (`src/app/projects/[slug]/page.tsx`).
- `src/components/scenes/Scene05Credentials.tsx` — Certifications (with modal displaying each `/certificates/*.jpg` image) + Leadership cards.
- `src/components/ReelSlider.tsx` — `4:3` Fluid Dock Gallery showcasing all 29 campus/event photos (`/gallery/img-1.jpeg–img-29.jpeg`).
- `src/components/scenes/Scene06Contact.tsx` — Signal Form (`mailto:` fallback), `TextReveal` heading, `SocialHoverCards` (GitHub live contributions, LinkedIn, Instagram, X), and footer.

## 4. Routes
- `/` (Full landing experience), `/arsenal`, `/missions`, `/projects`, `/projects/[slug]`, `/credentials`, `/gallery`, `/contact`
- SEO: `src/app/layout.tsx` (JSON-LD `Person`, OpenGraph, Twitter), `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/icon.svg`.
