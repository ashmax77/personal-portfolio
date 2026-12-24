<div align="center">

# Ashen's World

**Interactive 3D Game-Engine Inspired Developer Portfolio — by Ashen Imalsha**

<p>
  <a href="https://ashens-world.vercel.app">
    <img src="https://img.shields.io/badge/Live_Demo-ashens--world.vercel.app-0891B2?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://ashmax77.github.io/personal-portfolio/">
    <img src="https://img.shields.io/badge/GitHub_Pages-ashmax77.github.io-1F2937?style=for-the-badge&logo=githubpages&logoColor=white" alt="GitHub Pages" />
  </a>
  <a href="https://github.com/ashmax77/personal-portfolio/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/ashmax77/personal-portfolio/ci.yml?branch=main&style=for-the-badge&label=CI&logo=githubactions&logoColor=white" alt="CI Status" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-087EA4?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Three.js_%2F_R3F-WebGL-111827?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js / React Three Fiber" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
</p>

<p>
  <a href="https://ashens-world.vercel.app">Live Demo</a> ·
  <a href="https://ashmax77.github.io/personal-portfolio/">GitHub Pages</a> ·
  <a href="#features">Features</a> ·
  <a href="#world-map">World Map</a> ·
  <a href="#controls">Controls</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#getting-started">Getting Started</a> ·
  <a href="#contact">Contact</a>
</p>

</div>

```text
> ASHEN://CIPHER
> opening sealed channel...
> deriving session key  7F A2 19 C4
> verifying cipher hash...
> unlocking six sectors...
> CHANNEL OPEN.
> The cipher is decrypted. Walk it yourself.
```

<!--
  Tip: When you capture a screenshot or walkthrough GIF of the live campus,
  save it to public/images/preview.png (recommended 1280x640) or preview.gif
  and place a centered <img> tag right below this comment:

  <p align="center">
    <a href="https://ashens-world.vercel.app">
      <img src="./public/images/preview.png" alt="Ashen's World 3D campus preview" width="100%" />
    </a>
  </p>
-->

---

## Overview

**Ashen's World** turns a developer portfolio into a lightweight, explorable first-person 3D sci-fi campus—paired with a Dark Sci-Fi / Game-Engine Viewport HUD, accessible HTML overlay panels, and a complete conventional **Classic View** for recruiters or browsers without WebGL.

> **Core Principle:** A professional portfolio website that happens to use a 3D world as its interface—not a 3D game that happens to contain a CV.

---

## Features

- **First-Person 3D Campus Exploration:** Spawn on the arrival pad at eye level (`1.58m`) with exponential position and shortest-arc yaw damping, subtle `animate`-gated stride bob and turn roll, gentle stationary panel framing, auto-walk to landmarks, and a step-by-step **Guided Tour**.
- **Stylized Sci-Fi Workspaces & CV Mailbox:** Explore six eye-level interactive buildings fitted with entrance portals, glowing holo-desks, server racks, prototype benches, and proximity halos—plus a central plaza **CV Mailbox** serving tailored Software Engineering, AI Engineering, and ML Engineering CVs.
- **Living Atmosphere & Smooth Day/Night Transitions:** Custom GLSL water shader with animated coastal shoreline foam, outer surf ripples, and crest shimmer; smooth sky, fog, lighting, and exposure lerping when switching between Day and Night; hooded walkway bollards with additive ground light pools; drifting clouds, a patrolling drone, and flocking birds.
- **Zero-Rerender Spatial HUD:** Top-center `<canvas>` compass bar (`WorldCompass`) running on `requestAnimationFrame` with dirty-checked idle skips, tactile on-screen D-pad (`WalkControls`) mirroring pointer holds and keyboard input, `1`–`6` hotkeys, **Live / Eco** performance mode, optional synthesized Web Audio SFX, and accessible HTML panels rendered outside the WebGL `<Canvas>`.
- **Accessible Classic View & Specialist Role Filtering:** One-click switch to a non-3D **Classic View** with Software / ML / AI specialist role filters, alongside statically generated SEO routes (`/about`, `/projects`, `/projects/[slug]`, `/experience`, `/contact`, `/sitemap.xml`, and `/robots.txt`).
- **Performance & Resilience Safeguards:** Terminal `BootSequence` with parallel asset readiness and `prefers-reduced-motion` support, `<AdaptiveDpr pixelated />`, `<AdaptiveEvents />`, WebGL context-loss recovery, and automatic fallback to the procedural campus when no custom `.glb` model is present.

---

## World Map

| Hotkey | Code | Destination | Section | What's Inside |
| :---: | :---: | :--- | :--- | :--- |
| `1` | `HQ-01` | **Developer HQ** | About | Profile, engineering positioning, and interests |
| `2` | `LAB-02` | **Project Lab** | Projects | Featured builds, stacks, repos, and case-study links |
| `3` | `TECH-03` | **Technology Center** | Skills | Languages, frameworks, AI/ML tools, and architecture stack |
| `4` | `ACAD-04` | **Academy** | Education | University of Moratuwa degree, coursework, and foundation |
| `5` | `HALL-05` | **Achievement Hall** | Achievements | Competitions, leadership roles, and milestones |
| `6` | `COMM-06` | **Communication Hub** | Contact | Experience timeline, links, and contact channels |
| — | `MAIL` | **CV Mailbox** | Role CVs | Direct downloads for Software, AI, and ML Engineering CVs |

---

## Controls

| Input | Action |
| :--- | :--- |
| `W A S D` / `Arrow Keys` | Walk forward/back and turn left/right |
| On-screen D-Pad | Touch/pointer walking controls (illuminates on key or touch hold) |
| `1` – `6` or Dock Buttons | Auto-walk directly to the matching campus destination |
| Click Building / Mailbox | Open that landmark's HTML panel or CV download drawer |
| `Esc` | Close the currently open information panel |
| **Guided Tour** | Step sequentially through all 6 campus locations |
| **Day / Night** | Smoothly transition sky, fog, water, and bollard lighting |
| **Live / Eco** | Toggle ambient animations and camera motion for lower power use |
| **Sound** | Toggle optional synthesized Web Audio UI cues |
| **Classic View** | Switch to the full accessible non-3D portfolio layout |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js `16` (App Router, Turbopack), React `19`, TypeScript `5` |
| **3D Engine & Shaders** | Three.js, React Three Fiber, Drei, custom GLSL water shader |
| **UI, Styling & Motion** | Tailwind CSS `4`, Motion, Lucide Icons, Geist fonts |
| **3D Asset Pipeline** | Optional Blender `.glb` loader + `@gltf-transform/cli` (WebP compression) |
| **Testing & Quality** | Node built-in test runner (`node --test`), ESLint `9`, TypeScript strict checks |
| **Deployment & Telemetry** | Vercel, Vercel Analytics, GitHub Actions CI, GitHub Pages static workflow |

---

## Getting Started

### Prerequisites

- **Node.js `20+`** (`22` recommended to match CI)
- **npm**

### Local Setup

```bash
# Clone the repository
git clone https://github.com/ashmax77/personal-portfolio.git
cd personal-portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the optimized production bundle (20 static/SSG routes) |
| `npm run start` | Serve the production build locally |
| `npm test` | Run unit tests for roles, walking, mailbox collisions, and CVs |
| `npm run lint` | Run ESLint across the codebase |
| `npx tsc --noEmit` | Run TypeScript type checking without emitting files |
| `npm run model:inspect` | Inspect `public/models/world.glb` using `@gltf-transform/cli` |
| `npm run model:optimize` | Compress `world.glb` to `public/models/world.optimized.glb` (WebP textures) |

---

## Project Structure

<details>
<summary>Expand directory tree</summary>

```text
personal-portfolio/
├── .github/workflows/
│   ├── ci.yml               # Lint, typegen, typecheck & production build on main
│   └── pages.yml            # Static export workflow for GitHub Pages
├── public/
│   ├── cv/                  # Role-specific PDF CVs (Software, AI, ML)
│   ├── icons/
│   ├── images/projects/
│   ├── models/              # Optional custom optimized .glb world model
│   └── textures/
├── src/
│   ├── app/                 # App Router pages (/, /about, /projects, /experience, /contact, SEO)
│   ├── components/
│   │   ├── common/          # ClassicPortfolioView & shared UI primitives
│   │   ├── cv/              # Role CV download components
│   │   ├── navigation/      # WorldHUD, WorldCompass, WorldNavigation & WalkControls
│   │   ├── onboarding/      # Terminal BootSequence & WebGL fallback
│   │   ├── panels/          # Accessible HTML overlay panels (outside WebGL Canvas)
│   │   ├── projects/        # Case-study UI components
│   │   ├── roles/           # Specialist role filter controls
│   │   ├── site/            # Site layout & navigation primitives
│   │   ├── skills/          # Categorized skills display
│   │   └── world/           # R3F Canvas, camera, atmosphere, workspaces, landmarks & mailbox
│   ├── content/             # Typed portfolio data (profile, projects, skills, CVs, etc.)
│   ├── hooks/               # Custom React hooks (WebGL detection, etc.)
│   ├── lib/                 # Walk/collision math, destinations, mailbox, roles, audio & manifest
│   └── types/               # Shared TypeScript interfaces
├── package.json
├── tsconfig.json
└── vercel.json
```

</details>

---

## Deployment

- **CI Pipeline ([`.github/workflows/ci.yml`](./.github/workflows/ci.yml)):** Runs `npm ci`, `npm run lint`, `npx next typegen`, `npx tsc --noEmit`, and `npm run build` on every push and pull request to `main`.
- **Production Hosting ([`vercel.json`](./vercel.json)):** Deployed on [Vercel](https://ashens-world.vercel.app) with preview builds for pull requests and automatic production releases from `main`.
- **GitHub Pages Export ([`.github/workflows/pages.yml`](./.github/workflows/pages.yml)):** Supports static export builds hosted at [ashmax77.github.io/personal-portfolio](https://ashmax77.github.io/personal-portfolio/) under a GitHub Pages subpath.
- **Custom 3D Model Drop-in:** `WorldModel.tsx` probes for `/models/world.optimized.glb` on load. Dropping an optimized Blender export into `public/models/` switches to the custom scene automatically while keeping the built-in procedural sci-fi campus as a resilient fallback.

---

## Contact

Built by **Ashen Imalsha** — Software Engineering, ML Engineering & AI Engineering undergraduate at the University of Moratuwa.

- **Portfolio:** [ashens-world.vercel.app](https://ashens-world.vercel.app)
- **GitHub Pages Mirror:** [ashmax77.github.io/personal-portfolio](https://ashmax77.github.io/personal-portfolio/)
- **GitHub:** [@ashmax77](https://github.com/ashmax77)
- **LinkedIn:** [in/ashen-imalsha-46595a266](https://www.linkedin.com/in/ashen-imalsha-46595a266/)
- **Email:** [ashenimalsha7@gmail.com](mailto:ashenimalsha7@gmail.com)
