# AGENTS.md — most-agents-skill Workspace

## Overview

This repository (`most-agents-skill`) is a centralized, curated collection of custom Agent Skills created by Most ([@most-too](https://github.com/most-too)). It serves as a single source of truth for specialized agent capabilities.

All skills within this repository follow the **Pure Markdown (Zero-Dependency)** architecture.

---

## Repository Structure & Catalog

- **Skills Directory**: `.agents/skills/`
  - [`vscode-extension-creator/`](.agents/skills/vscode-extension-creator/SKILL.md): Comprehensive expert skill for architecting, building, testing, and publishing VS Code extensions.
  - [`find-or-create-skill/`](.agents/skills/find-or-create-skill/SKILL.md): Search, security-vet, and install Agent Skills using the best fallback method—or hand off to `skill-creator` when no match exists.
  - [`skill-creator/`](.agents/skills/skill-creator/SKILL.md): Create, improve, eval, and optimize Agent Skills (sourced from `anthropics/skills`).
  - [`unslop-ui/`](.agents/skills/unslop-ui/SKILL.md): Strip AI-generated UI copy, decorative chrome, and chart clutter (sourced from `felipebasurto/unslop-ui`).
  - [`deslop/`](.agents/skills/deslop/SKILL.md): Remove AI-generated code slop and clean up code style (sourced from `cursor/plugins`).
  - [`unslop/`](.agents/skills/unslop/SKILL.md): Cut AI tells from any writing (sourced from `cursor/plugins`).
  - [`design-library/`](.agents/skills/design-library/SKILL.md): Browse, select, apply, and add curated `DESIGN.md` files in `designs/`.
  - [`stitch-extract-design-md/`](.agents/skills/stitch-extract-design-md/SKILL.md): Extract `DESIGN.md` from a live reference website URL or frontend codebase (sourced from `google-labs-code/stitch-skills`).
  - [`ui-ux-pro-max/`](.agents/skills/ui-ux-pro-max/SKILL.md): Searchable UI/UX design intelligence — styles, palettes, font pairings, and UX guidelines (sourced from `nextlevelbuilder/ui-ux-pro-max-skill`).
  - [`slides/`](.agents/skills/slides/SKILL.md): Strategic HTML presentations with Chart.js, design tokens, responsive layouts, and copywriting formulas (sourced from `nextlevelbuilder/ui-ux-pro-max-skill`).
  - [`diagram-design/`](.agents/skills/diagram-design/SKILL.md): Editorial HTML + SVG diagrams across 54 types with brand onboarding (sourced from `cathrynlavery/diagram-design`).
  - [`gsap-core/`](.agents/skills/gsap-core/SKILL.md): GSAP core tweens, timelines, easing, and playback control (sourced from `greensock/gsap-skills`).
  - [`gsap-scrolltrigger/`](.agents/skills/gsap-scrolltrigger/SKILL.md): GSAP ScrollTrigger pinning, scrubbing, parallax, and scroll storytelling (sourced from `greensock/gsap-skills`).
  - [`animation-vocabulary/`](.agents/skills/animation-vocabulary/SKILL.md): UI motion craft — springs, easing, stagger, and micro-interactions (sourced from `emilkowalski/skills`).
  - [`threejs-fundamentals/`](.agents/skills/threejs-fundamentals/SKILL.md): Three.js scene, camera, renderer, and Object3D fundamentals (sourced from `cloudai-x/threejs-skills`).
  - [`threejs-animation/`](.agents/skills/threejs-animation/SKILL.md): Three.js keyframe animation, mixer, morph targets, and rigging (sourced from `cloudai-x/threejs-skills`).
  - [`threejs-shaders/`](.agents/skills/threejs-shaders/SKILL.md): Custom GLSL/TSL shaders and procedural material effects in Three.js (sourced from `cloudai-x/threejs-skills`).
  - [`build-threejs-scroll-worlds/`](.agents/skills/build-threejs-scroll-worlds/SKILL.md): Scroll-driven 3D storytelling worlds in Three.js (sourced from `mengto/skills`).
  - [`architecture-diagram/`](.agents/skills/architecture-diagram/SKILL.md): Interactive click-through flow diagrams with animated packets and mode toggles (sourced from `konraddzbik/architecture-diagram-skill`).
  - [`interactive-learning-router/`](.agents/skills/interactive-learning-router/SKILL.md): Router skill classifying interactive learning tasks to the right sub-skills, with 10 site cards and analysis playbook.
  - [`lesson-architecture/`](.agents/skills/lesson-architecture/SKILL.md): Unified lesson content schema, routing patterns, `localStorage` persistence, and lazy i18n.
  - [`viz-algorithm-and-data/`](.agents/skills/viz-algorithm-and-data/SKILL.md): Step-through trace, 2.5D isometric SVG, and hybrid DOM+SVG SQL/algorithm visualizers.
  - [`viz-3d-and-mechanical/`](.agents/skills/viz-3d-and-mechanical/SKILL.md): Procedural Three.js mechanical stages, exploded views, callouts, and dual viewports.
  - [`viz-circuits-and-hardware/`](.agents/skills/viz-circuits-and-hardware/SKILL.md): Circuit transient solvers, `InstancedMesh` current beads, SVG schematics, and Arduino tracers.
  - [`viz-network-and-systems/`](.agents/skills/viz-network-and-systems/SKILL.md): Isometric SVG packet flows, time-sloped sequence diagrams, and byte-level inspectors.
  - [`viz-outdoor-and-procedural/`](.agents/skills/viz-outdoor-and-procedural/SKILL.md): Dual-mode field guides (step-by-step + explore), Canvas2D terrain, and time-sliced thumbnails.
  - [`ui-elements-and-design-system/`](.agents/skills/ui-elements-and-design-system/SKILL.md): Interactive workbench layouts, playback bars, OKLCH/`light-dark()` tokens, and accessibility.
  - [`assets-and-resources/`](.agents/skills/assets-and-resources/SKILL.md): Pre-flight resource checklists, procedural fallbacks, browser gates, and bundle budgets.
  - [`thai-natural-writing/`](.agents/skills/thai-natural-writing/SKILL.md): Write and rewrite natural, idiomatic Thai across 7 contexts (client, close friend, formal, job application, email, report, and UI microcopy/localization) without AI translationese.
  - Future skills are added as peer directories under `.agents/skills/<skill-name>/`.
- **Designs Directory**: `designs/`
  - `designs/README.md`: Central index of curated `DESIGN.md` files (`designs/<design-name>/DESIGN.md`).
- **Analysis & Docs Directory**: `docs/interactive-learning-analysis/`
  - Evidence, 10 site reports (`sites/`), and 7 cross-site synthesis docs (`synthesis/`) backing the interactive-learning skill suite.
- **Global Documentation & Presets**:
  - `README.md`: Public catalog, installation instructions, and contributor guidelines.
  - `SKILL_SETS.md` & `scripts/use-skill-set.sh`: Curated lean Skill Sets (7 presets + add-ons) with copy and `--link` symlink installer.

---

## Agent Operational Rules

1. **Multi-Skill Coexistence**: Each skill inside `.agents/skills/` must be self-contained and isolated within its own folder.
2. **Pure Markdown Standard**: Never introduce `package.json`, `node_modules`, or build artifacts into skill directories. Always encapsulate runnable templates as Markdown blueprints inside `references/`.
3. **Strict Resource Management in Code**: When authoring VS Code extensions or code recipes, ensure all disposables are tracked in `context.subscriptions`.
4. **Webview Security**: All webviews must have a strict Content Security Policy (`script-src 'nonce-...'`) and restricted `localResourceRoots`.
5. **Language Policy**: Default response language is Thai (ตอบเป็นภาษาไทย), with code and canonical terms in English.
6. **Skill Catalog Sync**: Always update the Skill catalog in `README.md` and `AGENTS.md` whenever any skill is added or updated.
